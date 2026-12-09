// Architekturtransformation Paket 5 (§6): der maschinenlesbare Abgleich des Batch-Replays. Jede Abweichung des
// Arbeitsstands gegen die aktive Referenz (tests/replay/reference/batch.json.gz, b4abc8ab) wird am echten Vorzustand
// eingeordnet (replay.mjs classifyDiff), mit ihren Zustandspfaden, den verlorenen und gewonnenen Ereignistypen, dem
// Vergleich der P-Größen (Besitz, Geld, Aufträge, Gilde, Angebote) gegen den Stand nach den GPT-Restkorrekturen von
// Paket 2 (ca87eeba) und einer Ursache aus dem Fachplan. Er schreibt nichts an der Referenz; die Abnahme der Fälle steht
// in accepted.json (je Fall Fingerabdruck, Kategorie, Begründung), die neue Referenz schreibt erst replay.mjs --rebase.
//
//   node tools/replay/arch5_reconcile.mjs --p2 <Wurzel eines Exports von ca87eeba> --out <datei.json>
//        [--reference tests/replay/reference/batch.json.gz] [--accepted <accepted.json schreiben>]
//
// Ursachen (Fachplan §13, Pakete 1–5): eine Ursache gilt nur, wenn ihr Beleg im Fall selbst steht (Ereignis, Feld,
// Zustandspfad); ein Fall ohne belegte Ursache heißt "ungeklärt" und wird einzeln geprüft.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { engineAt, replayCorpus, replayRun, referenceFor, goldEngine, compareToBaseline, classifyDiff, loadCorpus, recordFingerprint, priorState, statePaths, DEFAULT_CORPUS } from './replay.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const args = process.argv.slice(2);
const opt = (k) => (args.includes(k) ? args[args.indexOf(k) + 1] : null);
const p2root = opt('--p2');
const out = opt('--out');
if (!p2root || !out) { console.error('usage: --p2 <root of ca87eeba> --out <file> [--reference <batch.json.gz>] [--accepted <file>]'); process.exit(2); }
const refFile = opt('--reference') || path.join(ROOT, 'tests/replay/reference/batch.json.gz');

// ---- the P quantities of one output: the resolutions of his P steps and the P events in order
const P_TYPES = new Set(['pay', 'buy', 'sell', 'offer.accept', 'take', 'give', 'quest.accept', 'quest.turn_in', 'quest.abandon', 'board.read', 'guild.register', 'guild.promote', 'trade']);
const P_EVENTS = new Set(['coin.changed', 'transaction.completed', 'object.moved', 'object.added', 'object.created', 'object.consumed', 'object.removed', 'quest.status', 'quest.created', 'quest.progressed', 'quest.ready', 'guild.registered', 'guild.promoted', 'service.granted', 'service.fulfilled', 'offer.created', 'offer.closed', 'offer.accepted', 'claim.created', 'claim.paid', 'payment.card']);
const pSig = (c) => (c?.events || []).filter((e) => (e.t === 'cmd.resolved' && P_TYPES.has(e.d?.type)) || P_EVENTS.has(e.t))
    .map((e) => (e.t === 'cmd.resolved' ? `${e.t}:${e.d.seq}:${e.d.type}:${e.d.status}${e.d.reason ? `/${e.d.reason}` : ''}` : `${e.t}:${JSON.stringify(e.d)}`));
const types = (c) => (c?.events || []).map((e) => e.t);
function multisetDiff(a, b) {
    const n = new Map();
    for (const x of a) n.set(x, (n.get(x) || 0) + 1);
    for (const x of b) n.set(x, (n.get(x) || 0) - 1);
    const lost = [], gained = [];
    for (const [k, v] of n) { if (v > 0) lost.push(v > 1 ? `${k}×${v}` : k); if (v < 0) gained.push(-v > 1 ? `${k}×${-v}` : k); }
    return { lost: lost.sort(), gained: gained.sort() };
}

// ---- causes: each with the evidence that names it (event types, record fields, state paths)
const CAUSES = [
    { key: 'extract_lines', where: 'Paket 4, §13.7.1–13.7.3: JSON-Lines-Vertrag; die aufgezeichnete Extractorantwort ist über tools/extract_adapter.mjs übertragen (ADAPTED), Zeilen werden einzeln übernommen',
        test: (x) => x.adapted || x.events.some((t) => /^(extract\.|delta\.rejected)/.test(t)) || x.fields.some((f) => ['rejected', 'extraction', 'corrections'].includes(f)) },
    { key: 'coupled_travel', where: 'Paket 3, §13.4.2: ein Weg mit abhängigen P-Schritten bucht die Ankunft mit der Nachricht; eine offene Reise wartet auf die Antwort',
        test: (x) => x.events.some((t) => /^(scene\.moved|travel\.|arrival\.|go\.)/.test(t)) || x.paths.some((p) => /^scene\.(at|location|place)$/.test(p)) },
    { key: 'flat_world_people', where: 'Paket 2, §13.3/§13.5: flaches Weltmodell, NPC-Heimat und away, PEOPLE OF; Anwesenheit aus der Szene',
        test: (x) => x.events.some((t) => /^(scene\.(entered|left|present)|entity\.(created|updated|moved|left)|person\.)/.test(t)) || x.paths.some((p) => /^entities\.npc|^scene\.present/.test(p)) },
    { key: 'area_model', where: 'Paket 2/3, §13.3.1–13.3.3: Orte als Siedlung, Umland und Gebiet; Populationen am Gebiet; Gebietsjagd',
        test: (x) => x.events.some((t) => /^(place\.|population\.|area\.)/.test(t)) || x.paths.some((p) => /^(places|anchors)\b/.test(p)) },
    { key: 'trade_offers', where: 'Paket 1D/4, §13.2: ein gemeinsames Angebotssystem; Standardware zum Marktpreis, kreative Ware und Leistungen; Preis braucht Worte',
        test: (x) => x.events.some((t) => /^(offer\.|transaction\.|service\.|bid\.)/.test(t)) || x.paths.some((p) => /^(offers|services|credits|claims)\b/.test(p)) },
    { key: 'p_ownership', where: 'Paket 1B/5, §13.2.2: Besitz nur durch seine Wahl oder eine Übergabe; Münze ist nie ein Gegenstand (isLooseCoin); Gebühr an den Empfänger',
        test: (x) => x.events.some((t) => /^(object\.|coin\.)/.test(t)) || x.paths.some((p) => /^objects\b|^entities\.pc/.test(p)) },
    { key: 'quests_guild', where: 'Paket 3, §13.3.4/§13.4.2: Auftrag, Abgabe, Brett und Gilde (Abgabe gekoppelt an die Ankunft; implizite Filiale entfallen, Paket 5)',
        test: (x) => x.events.some((t) => /^(quest\.|guild\.|board\.|listing\.)/.test(t)) || x.paths.some((p) => /^(quests|guild)\b/.test(p)) },
    { key: 'time_activity', where: 'Paket 3/4, §13.4.3/§13.2.3: Zeit aus den eigenen Schritten; Schlaf im gebuchten Zimmer; Aktivität nach offener Reise wartet',
        test: (x) => x.events.some((t) => /^(time\.|clock\.|activity\.|lodging\.|rest\.)/.test(t)) || x.paths.some((p) => /^clock\b|^lodging\b/.test(p)) },
    { key: 'combat_scene', where: 'Paket 2, §13.5.3: Kampfausgangslage nur aus der aktuellen Szene; Kreaturen per Zeile (creature)',
        test: (x) => x.events.some((t) => /^(encounter\.|combat\.|creature\.|position\.|awareness\.)/.test(t)) || x.paths.some((p) => /^(encounter|pending_combat|dungeons)\b/.test(p)) },
    { key: 'turn_record', where: 'Paket 4 (§13.7.2): der Zugdatensatz hält Ort und Anwesende zu Zugbeginn fest (last.outcome.present_at_start, scene_at); die zeilenweise Übernahme ordnet Personen daran zu (world.js presentAtStart). Nur die Diagnoseaufzeichnung des Zugs',
        test: (x) => x.paths.some((p) => /^last\.outcome\.(present_at_start|scene_at)$|^inputs|^last\.input$/.test(p)) },
    { key: 'step_lines', where: 'Pakete 3–5 (§13.4.1–13.4.3): die Schrittzeilen an den Narrator (GOES mit gebuchter Ankunft, Fund in der Nähe, NOT DONE nach Halt; der Block NOT ARRIVED entfällt in Paket 5) und die Wegautorisierung (auth.gos, auth.go.nearby, auth.local, timeCap)',
        test: (x) => x.paths.some((p) => /^last\.outcome\.(actions|extra|engine_lines|occasions|resolutions|auth\.(gos|go|local|timeCap))/.test(p)) },
    { key: 'pulse_area', where: 'Paket 3 (§13.4.5): PULSE nennt Jagd und Gesuchtes nach der Population des Gebiets statt nach dem Ort des alten Modells (auth.pulse.hunts/sought/held/anchor)',
        test: (x) => x.paths.some((p) => /^last\.outcome\.auth\.pulse/.test(p)) },
    { key: 'people_of', where: 'Paket 2 (§13.5.2): PEOPLE OF ersetzt KNOWN AT; der Zug hält keine known_at-Liste mehr',
        test: (x) => x.paths.some((p) => /^last\.outcome\.known_at/.test(p)) },
    { key: 'answer_keys', where: 'Paket 3/4 (§13.4.1, §13.7.3): Antwortzeilen nur für Schritte, die eine Antwort brauchen; ein Weg fragt keine Ankunft mehr (expected_keys)',
        test: (x) => x.paths.some((p) => /^last\.outcome\.expected_keys/.test(p)) },
    { key: 'local_search', where: 'Paket 3 (§13.4.4): Suche und lokale Bewegung im Gebiet; die Suchprobe gilt nur dort, wo gesucht wird (check.recorded, searches)',
        test: (x) => x.events.includes('check.recorded') || x.paths.some((p) => /^(searches|last\.check)\b/.test(p)) },
    { key: 'recording_unused', where: 'Paket 4 (§13.7.4): eine aufgezeichnete Antwort, die der neue Ablauf nicht mehr anfragt (Reparatur- oder Wiederholungsaufruf entfallen); offene Entscheidung entfällt',
        test: (x) => x.fields.includes('unused_answers') || x.paths.some((p) => /^decisions\b/.test(p)) },
    { key: 'narrative', where: 'Erzählgedächtnis (Erinnerung, Fakten, Wissen, Fäden, Beziehungen, PULSE): folgt den übernommenen Zeilen',
        test: (x) => x.events.some((t) => /^(memory\.|fact\.|knowledge\.|thread\.|relation\.|pulse\.|attitude\.|learn)/.test(t)) || x.paths.some((p) => /^(memories|facts|knowledge|threads|relations|pulse)\b/.test(p)) },
    { key: 'planner_contract', where: 'Paket 1–4: Planervertrag (plan-c0.8-exp-arch4): Zahlung/Preis mit Beleg, unlisted (§13.6), narrowConsent',
        test: (x) => x.events.some((t) => /^(cmd\.|intent\.|decision\.|outcome\.)/.test(t)) || x.fields.includes('system') },
];
const causesOf = (x) => CAUSES.filter((c) => c.test(x)).map((c) => c.key);

// ---- replay: the working tree, the reference as gold reads it, the export of ca87eeba
const E = await engineAt(ROOT);
const gold = goldEngine(E.content);
const now = await replayCorpus(ROOT);
const reference = referenceFor(JSON.parse(zlib.gunzipSync(fs.readFileSync(refFile)).toString('utf8')), gold);
const R2 = await import(pathToFileURL(path.join(p2root, 'tools/replay/replay.mjs')).href);
const p2 = await R2.replayCorpus(p2root);
const runs = Object.fromEntries(loadCorpus(DEFAULT_CORPUS, { gold }).map((r) => [r.source.label, r]));
const { compared, diffs } = compareToBaseline(reference, now);

const caseOf = (result, id) => result.runs[id.split('#')[0]]?.cases?.[id];
const rows = [];
for (const d of diffs) {
    const id = d.id;
    const a = caseOf(reference, id), b = caseOf(now, id), c = caseOf(p2, id);
    const cls = classifyDiff(E, runs, reference, now, d);
    const ev = multisetDiff(types(a), types(b));
    const fields = [...new Set([...Object.keys(a || {}), ...Object.keys(b || {})])].filter((k) => k !== 'events' && JSON.stringify(a?.[k]) !== JSON.stringify(b?.[k]));
    // the turn's own record (last, inputs): its parts one level deeper, from the same prior state as classifyDiff
    let deep = [];
    if ((cls.paths || []).some((p) => /^(last|inputs)\b/.test(p)) && a && b && !a.error && !b.error) {
        const label = id.split('#')[0];
        const prior = priorState(E, runs[label], Number(id.split('#')[1]));
        const ap = (evs) => { const st = structuredClone(prior); try { for (const e of evs || []) E.state.applyEvent(st, e); } catch { return null; } return st; };
        const sa = ap(a.events), sb = ap(b.events);
        if (sa && sb) deep = statePaths(sa.last?.outcome, sb.last?.outcome, 3).map((p) => `last.outcome.${p}`);
    }
    const x = { events: [...ev.lost, ...ev.gained].map((t) => t.replace(/×\d+$/, '')), fields, paths: [...(cls.paths || []), ...deep], adapted: !!b?.adapted };
    const pRef = JSON.stringify(pSig(a)) !== JSON.stringify(pSig(b));
    const pP2 = c ? JSON.stringify(pSig(c)) !== JSON.stringify(pSig(b)) : null;
    const p2diff = c && pP2 ? multisetDiff(pSig(c), pSig(b)) : null;
    const causes = causesOf(x);
    const kind = cls.class === 'state' ? (cls.mechanical ? 'state:mechanical' : 'state:narrative') : cls.class;
    rows.push({ id, class: kind, paths: cls.paths || [], ...(deep.length ? { outcome_paths: deep.slice(0, 12) } : {}), fields, events: ev, adapted: x.adapted, p_changed_vs_reference: pRef, p_changed_vs_p2: pP2,
        ...(p2diff ? { p_vs_p2: { lost: p2diff.lost.slice(0, 8), gained: p2diff.gained.slice(0, 8) } } : {}), causes: causes.length ? causes : ['ungeklaert'],
        fingerprint: recordFingerprint(b) });
}
const count = (f) => rows.filter(f).length;
const byClass = rows.reduce((n, r) => ({ ...n, [r.class]: (n[r.class] || 0) + 1 }), {});
const byCause = rows.reduce((n, r) => { for (const k of r.causes) n[k] = (n[k] || 0) + 1; return n; }, {});
// every case with another P outcome than ca87eeba, whether or not it differs from the reference
const pAll = [];
for (const [label, run] of Object.entries(now.runs)) for (const [id, b] of Object.entries(run.cases)) {
    const c = p2.runs[label]?.cases?.[id];
    if (c && JSON.stringify(pSig(c)) !== JSON.stringify(pSig(b))) pAll.push(id);
}
// the counter-check of the cases with another P outcome: the same case on its recorded state carried over to the area
// model (tests/helpers/area_model.js areaChat, ADAPTED, a check only): is its P outcome then that of ca87eeba?
const { areaChat } = await import(pathToFileURL(path.join(ROOT, 'tests/helpers/area_model.js')).href);
const areaCheck = {};
for (const run of Object.values(runs)) {
    const ids = new Set(pAll.filter((id) => id.startsWith(`${run.source.label}#`)));
    if (!ids.size) continue;
    const { cases } = await replayRun(E, run, { only: ids, convert: (c, i) => areaChat(c, (x) => E.host.foldChat(x), i) });
    for (const id of ids) {
        const c = caseOf(p2, id), y = cases[id];
        const same = !!y && JSON.stringify(pSig(c)) === JSON.stringify(pSig(y));
        const d = same || !y ? null : multisetDiff(pSig(c), pSig(y));
        areaCheck[id] = { p_equal_p2: same, ...(d ? { lost: d.lost.slice(0, 6), gained: d.gained.slice(0, 6) } : {}), ...(y?.error ? { error: y.error } : {}) };
    }
}
const doc = {
    format: 'avereth-replay-reconciliation-1', engine: now.engine, reference: { sha: reference.sha, engine: reference.engine }, p2: { root: path.basename(path.resolve(p2root)), engine: p2.engine },
    causes: Object.fromEntries(CAUSES.map((c) => [c.key, c.where])),
    summary: { compared, differing: rows.length, by_class: byClass, by_cause: byCause, mechanical: count((r) => r.class === 'state:mechanical'),
        p_changed_vs_reference: count((r) => r.p_changed_vs_reference), p_changed_vs_p2: pAll.length, unexplained: count((r) => r.causes.includes('ungeklaert')),
        area_check: { cases: Object.keys(areaCheck).length, p_equal_p2: Object.values(areaCheck).filter((x) => x.p_equal_p2).length } },
    p_changed_vs_p2: pAll,
    area_check: areaCheck,
    cases: rows,
};
fs.writeFileSync(out, `${JSON.stringify(doc, null, 1)}\n`);
console.log(JSON.stringify(doc.summary));

// --accepted <file> [--notes a.json,b.json]: the reasoned list of every differing case, each with its exact fingerprint,
// its category and its reason, built from the evidence above; a case with another P outcome than ca87eeba needs its note
// (Anhang B des Berichts Pakete 3/4, Paket-5-Einzelprüfung), else it is listed as "unexplained" and the check stays red
const acceptedOut = opt('--accepted');
if (acceptedOut) {
    const prev = JSON.parse(fs.readFileSync(path.join(ROOT, 'tests/replay/reference/accepted.json'), 'utf8'));
    const notes = Object.assign({}, ...(opt('--notes') || '').split(',').filter(Boolean).map((f) => JSON.parse(fs.readFileSync(f, 'utf8'))));
    const category = (k) => (k === 'state:mechanical' ? 'mechanical' : k === 'state:narrative' ? 'semantic' : 'protocol');
    const short = (xs, n = 6) => (xs.length > n ? [...xs.slice(0, n), `… (${xs.length - n} weitere)`] : xs).join(', ');
    const cases = {};
    for (const r of rows) {
        if (!r.id.includes('#')) continue; // run-level findings are never accepted
        // the causes by their key; their text stands once in the list's `causes` (the full evidence: the reconciliation)
        const why = r.causes.filter((k) => k !== 'ungeklaert' && doc.causes[k]);
        const parts = [`Ursache: ${why.length ? why.join(', ') : 'ungeklärt'}`,
            `Beleg (${r.class}): Zustandspfade [${short(r.paths)}]${r.outcome_paths ? `; im Zugdatensatz [${short(r.outcome_paths, 4)}]` : ''}; Ereignisse −[${short(r.events.lost)}] +[${short(r.events.gained)}]${r.fields.length ? `; Recordfelder [${r.fields.join(', ')}]` : ''}${r.adapted ? '; Extractorantwort über den Adapter (ADAPTED)' : ''}`];
        let open = !why.length;
        if (r.p_changed_vs_p2) {
            const n = notes[r.id];
            const a = areaCheck[r.id];
            const area = a ? (a.p_equal_p2 ? 'Gebietsgegenprobe: P-Ergebnis wie ca87eeba' : `Gebietsgegenprobe: weiter anders (−[${short(a.lost || [], 4)}] +[${short(a.gained || [], 4)}])`) : '';
            if (!n) open = true;
            parts.push(`P gegenüber ca87eeba geändert: ${n ? (typeof n === 'string' ? n : `Bericht Pakete 3/4, Anhang B, Klasse ${n.klasse} (${n.titel}): ${n.zeile}`) : 'ohne Einzelbegründung'}${area ? `; ${area}` : ''}`);
        } else if (r.p_changed_vs_reference) parts.push('P gegenüber b4abc8ab geändert, gleich ca87eeba (Pakete 1–2, dort abgenommen)');
        else parts.push('P-Größen unverändert');
        if (prev.cases?.[r.id]?.reason) parts.push('vorher abgenommen in den Paketen 1–2 (accepted.json am Commit 5f70921e)');
        cases[r.id] = { fingerprint: r.fingerprint, category: open ? 'unexplained' : category(r.class), reason: parts.join('. ') };
    }
    const list = { format: 'avereth-replay-accepted-2', reference_sha: reference.sha,
        note: 'Architekturtransformation Paket 5 (§6): jede Abweichung gegen b4abc8ab mit exaktem Fingerabdruck, Kategorie und Begründung aus tools/replay/arch5_reconcile.mjs (Beleg je Fall in arch5/reconciliation.json.gz); P-Änderungen gegen ca87eeba einzeln begründet. Die Ursachen eines Falls stehen als Schlüssel von `causes`.',
        causes: doc.causes, rules: [], cases, engine: now.engine };
    fs.writeFileSync(acceptedOut, `${JSON.stringify(list, null, 1)}\n`);
    const cats = Object.values(cases).reduce((n, c) => ({ ...n, [c.category]: (n[c.category] || 0) + 1 }), {});
    console.log(`accepted written: ${acceptedOut} ${JSON.stringify(cats)}`);
}
