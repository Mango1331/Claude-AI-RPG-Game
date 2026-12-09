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
//
// Erweiterte P-Größen (Paket 5, Einzelprüfung): Zeit, Würfe, Kampf/XP, HP, Skills, Dungeon und Abreden jedes Falls gegen
// ca87eeba (extOf); jede Abweichung braucht eine Regel aus EXT_CAUSES, deren Beleg im Fall steht (Gebietsgegenprobe, gekoppelte
// Ankunft mit Pauschalzeit je Ankunft, Schritt nach "arrival pending", gleiche Ankünfte mit Pauschalzeit, Suchwurf am Ziel,
// Bereichsablehnung von ca87eeba, Angriffsbeleg nicht wörtlich), sonst eine Einzelnotiz `ext:<Fall>` in den --notes-Dateien.
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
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

// ---- the extended P quantities (Fachplan §13.1 P: Zeit, Würfe, Kampf/HP/XP, Skills, Dungeon, Abreden) of one output, which
// pSig above leaves out (Paket 5: found in the Einzelprüfung); each case whose values differ from ca87eeba is put to the rules
// below, each with the evidence that names it in the case itself, else it needs its note (notes key `ext:<case>`)
function extOf(c) {
    const ev = c?.events || [];
    const time = {};
    let tsum = 0;
    for (const e of ev) if (e.t === 'time.advanced') { const k = e.d.why || '?'; time[k] = (time[k] || 0) + (e.d.minutes || 0); tsum += e.d.minutes || 0; }
    const sig = (re, f) => ev.filter((e) => re.test(e.t)).map(f).sort();
    return {
        tsum, time,
        dice: sig(/^check\.recorded$/, (e) => `${e.d.skill || e.d.stat || e.d.kind || '?'}:${e.d.success}:${e.d.roll ?? ''}`),
        combat: sig(/^(encounter\.(started|ended)|combat\.(pending|intent)|entity\.status|level\.up|xp\.changed)$/, (e) => (e.t === 'encounter.ended' ? `${e.t}:${(e.d.summary?.defeated || []).length}:${!!e.d.summary?.pc_dead}`
            : e.t === 'xp.changed' ? `${e.t}:${e.d.id}:${e.d.xp}` : e.t === 'entity.status' ? `${e.t}:${e.d.id}:${e.d.status}` : e.t)),
        hp: ev.filter((e) => e.t === 'entity.updated' && e.d?.set && ('hp' in e.d.set || 'sheet' in e.d.set)).map((e) => `${e.d.id}:${JSON.stringify(e.d.set.hp ?? e.d.set.sheet?.hp ?? null)}`).sort(),
        skills: sig(/^(skill\.(learned|progress|evolved)|passive\.(gained|lost)|growth\.(decided|progress))$/, (e) => `${e.t}:${e.d.id || e.d.skill || ''}`),
        dungeon: sig(/^dungeon\.(part|slot|cleared|pass|resource|established|ahead|reset)$/, (e) => `${e.t}:${e.d.id || ''}:${e.d.floor ?? ''}:${e.d.part ?? e.d.section ?? ''}`),
        agreements: sig(/^party\.(agreement|claim|member)$/, (e) => `${e.t}:${e.d.id || e.d.who || ''}:${e.d.status || e.d.act || ''}`),
        res: ev.filter((e) => e.t === 'cmd.resolved').map((e) => `${e.d.seq}:${e.d.type}:${e.d.status}${e.d.reason ? `/${e.d.reason}` : ''}`),
        moves: ev.filter((e) => e.t === 'scene.moved').map((e) => e.d.at || '?'),
        rejected: ev.filter((e) => e.t === 'delta.rejected').map((e) => `${e.d.item?.type || '?'}:${e.d.rule || ''}`),
    };
}
const EXT_DIMS = ['tsum', 'dice', 'combat', 'hp', 'skills', 'dungeon', 'agreements'];
const extDiff = (a, b) => EXT_DIMS.filter((k) => JSON.stringify(a[k]) !== JSON.stringify(b[k]));
const EXT_CAUSES = {
    ext_area: 'Gebietsgegenprobe (tests/helpers/area_model.js areaChat, nur Prüfung): auf dem ins Gebietsmodell übertragenen Vorzustand ist jede abweichende Größe wie bei ca87eeba – ein Artefakt der Aufzeichnung vor dem Gebietsmodell (Paket 3, §13.3.1–13.3.3; keine Migration alter Spielstände)',
    ext_coupled: 'Paket 3 + Paket-5-Fix (§13.4.2, §13.4.4, §12.6): ein Weg zu einem bekannten Ort mit abhängigem Schritt kommt mit dem Spielerzug an; je Ankunft die Pauschalzeit (15 in Siedlung/Gebiet, sonst 60), bei ca87eeba erst mit der Antwort',
    ext_after_travel: 'Paket-5-Fix (Kategorie A, §13.4.2, §13.8): der Schritt nach seinem Weg (Rast, Schlaf, Warten, Suche) wartete bei ca87eeba als "arrival pending" (Rest der Ankunftschronologie); jetzt läuft er am Ziel – der Weg gekoppelt (Pauschalzeit je Ankunft) oder ein Fund in der Nähe (§13.4.3, ohne Vorabbuchung)',
    ext_flat_arrival: 'Paket 3 (§13.4.4): dieselben Ankünfte wie bei ca87eeba, je Ankunft die Pauschalzeit; erzählte Wegzeit wird dagegen angerechnet, nichts doppelt',
    ext_dice_after_travel: 'Paket-5-Fix (§13.4.2, §12.6): seine Suche nach dem Weg wurde bei ca87eeba als "arrival pending" abgelehnt (kein Wurf); jetzt wird sie am Ziel gewürfelt',
    ext_dice_scope: 'Paket 3 (§13.4.3, §13.4.5): ca87eeba lehnte seinen Weg mit "invalid local habitat scope" ab und würfelte die Suche am Standort; jetzt ist der Weg ein gewöhnlicher Schritt und die Suche gilt dem Ziel (bis zur Ankunft dort gehalten, .286 D2)',
    ext_attack_evidence: 'Paket 4 (§13.7.1): die hostile-/intent-Zeile des JSON-Lines-Vertrags trägt keinen Beleg; der aufgezeichnete, mit "…" zusammengesetzte Beleg stand nicht wörtlich im Text (bei ca87eeba attack_commitment) – jetzt entscheidet die unveränderte Prosaprüfung (envelope.js attackCommitted), dass der Angriff in der Antwort begangen ist',
};
const floorsOf = (content) => [content.rules.time.engine_clock.go_min_same_settlement, content.rules.time.engine_clock.go_min_elsewhere];
const flatSum = (fl, x, n) => n > 0 && Array.from({ length: n + 1 }, (_, a) => a * fl[0] + (n - a) * fl[1]).includes(x);
const subset = (keys, allowed) => keys.every((k) => allowed.includes(k));
/** The rule (EXT_CAUSES key) the evidence of a case names for its extended P difference, or null. */
function extRule(r, fl, attackEvidence) {
    const { now: n, p2: p, area, diff, kind } = r;
    if (area && diff.every((k) => JSON.stringify(area[k]) === JSON.stringify(p[k]))) return 'ext_area';
    const pending = p.res.filter((x) => x.endsWith('/arrival pending')).map((x) => x.split(':')[0]);
    const ranNow = pending.length && pending.every((q) => n.res.some((x) => x.startsWith(`${q}:`) && !/:refused/.test(x)));
    const travelOk = !n.time.travel || flatSum(fl, n.time.travel, n.moves.length);
    if (subset(diff, ['tsum', 'dice']) && kind === 'player' && ranNow && travelOk) return diff.includes('dice') && !diff.includes('tsum') ? 'ext_dice_after_travel' : 'ext_after_travel';
    if (subset(diff, ['tsum']) && kind === 'player' && p.tsum === 0 && n.moves.length && subset(Object.keys(n.time), ['travel']) && flatSum(fl, n.time.travel, n.moves.length)) return 'ext_coupled';
    if (subset(diff, ['tsum']) && kind === 'reply' && n.moves.length && JSON.stringify(n.moves) === JSON.stringify(p.moves)
        && flatSum(fl, n.time.travel || 0, n.moves.length) && (n.time.narration || 0) <= (p.time.narration || 0)) return 'ext_flat_arrival';
    if (subset(diff, ['dice']) && kind === 'player' && p.res.some((x) => /:go:refused\/invalid local habitat scope$/.test(x)) && n.res.some((x) => /:go:authorized$/.test(x)) && p.dice.length > n.dice.length) return 'ext_dice_scope';
    if (subset(diff, ['combat']) && p.rejected.some((x) => /^(hostile|intent):attack_commitment$/.test(x)) && !n.rejected.some((x) => /attack_commitment$/.test(x))
        && n.combat.some((x) => /^(combat\.pending|encounter\.started|combat\.intent)/.test(x)) && attackEvidence) return 'ext_attack_evidence';
    return null;
}
/** Whether the recorded extractor answer of a reply holds a hostile/intent evidence not found word for word in its prose. */
function pastedEvidence(run, k) {
    const prose = String(run.chat[Number(k)]?.mes || '');
    const ex = (run.answers?.[k] || []).find((c) => /extract/.test(c.purpose || ''));
    let v = null;
    try { v = ex ? JSON.parse(String(ex.content).slice(String(ex.content).indexOf('{'), String(ex.content).lastIndexOf('}') + 1)) : null; } catch { v = null; }
    const norm = (x) => String(x || '').toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, ' ').trim();
    return (v?.deltas || []).some((d) => /^(hostile|intent)$/.test(d?.type || '') && d.evidence && !norm(prose).includes(norm(d.evidence)));
}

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
// the extended P quantities of every case against ca87eeba (extOf above), and their counter-check under the area model
const extRows = {};
for (const [label, run] of Object.entries(now.runs)) for (const [id, b] of Object.entries(run.cases)) {
    const c = p2.runs[label]?.cases?.[id];
    if (!c) continue;
    const n = extOf(b), q = extOf(c);
    const diff = extDiff(n, q);
    if (diff.length) extRows[id] = { kind: runs[label]?.chat?.[Number(id.split('#')[1])]?.is_user ? 'player' : 'reply', diff, now: n, p2: q };
}
const areaCheck = {};
for (const run of Object.values(runs)) {
    const pIds = new Set(pAll.filter((id) => id.startsWith(`${run.source.label}#`)));
    const ids = new Set([...pIds, ...Object.keys(extRows).filter((id) => id.startsWith(`${run.source.label}#`))]);
    if (!ids.size) continue;
    const { cases } = await replayRun(E, run, { only: ids, convert: (c, i) => areaChat(c, (x) => E.host.foldChat(x), i) });
    for (const id of ids) if (extRows[id]) extRows[id].area = extOf(cases[id]);
    for (const id of pIds) {
        const c = caseOf(p2, id), y = cases[id];
        const same = !!y && JSON.stringify(pSig(c)) === JSON.stringify(pSig(y));
        const d = same || !y ? null : multisetDiff(pSig(c), pSig(y));
        areaCheck[id] = { p_equal_p2: same, ...(d ? { lost: d.lost.slice(0, 6), gained: d.gained.slice(0, 6) } : {}), ...(y?.error ? { error: y.error } : {}) };
    }
}
const fl = floorsOf(E.content);
for (const [id, r] of Object.entries(extRows)) {
    const [label, k] = id.split('#');
    r.rule = extRule(r, fl, r.diff.includes('combat') && runs[label] ? pastedEvidence(runs[label], k) : false);
}
const extNotes = Object.assign({}, ...(opt('--notes') || '').split(',').filter(Boolean).map((f) => JSON.parse(fs.readFileSync(f, 'utf8'))));
const extSummary = { cases: Object.keys(extRows).length,
    by_dim: Object.values(extRows).reduce((n, r) => { for (const k of r.diff) n[k] = (n[k] || 0) + 1; return n; }, {}),
    by_rule: Object.values(extRows).reduce((n, r) => ({ ...n, [r.rule || 'note']: (n[r.rule || 'note'] || 0) + 1 }), {}),
    noted: Object.entries(extRows).filter(([id, r]) => !r.rule && extNotes[`ext:${id}`]).length,
    unexplained: Object.entries(extRows).filter(([id, r]) => !r.rule && !extNotes[`ext:${id}`]).map(([id]) => id) };
const doc = {
    format: 'avereth-replay-reconciliation-1', engine: now.engine, reference: { sha: reference.sha, engine: reference.engine }, p2: { root: path.basename(path.resolve(p2root)), engine: p2.engine },
    causes: Object.fromEntries(CAUSES.map((c) => [c.key, c.where])),
    ext_causes: EXT_CAUSES,
    summary: { compared, differing: rows.length, by_class: byClass, by_cause: byCause, mechanical: count((r) => r.class === 'state:mechanical'),
        p_changed_vs_reference: count((r) => r.p_changed_vs_reference), p_changed_vs_p2: pAll.length, unexplained: count((r) => r.causes.includes('ungeklaert')),
        area_check: { cases: Object.keys(areaCheck).length, p_equal_p2: Object.values(areaCheck).filter((x) => x.p_equal_p2).length },
        ext_vs_p2: extSummary },
    p_changed_vs_p2: pAll,
    area_check: areaCheck,
    ext_vs_p2: Object.fromEntries(Object.entries(extRows).map(([id, r]) => [id, { kind: r.kind, diff: r.diff, rule: r.rule || null,
        now: { time: r.now.time, dice: r.now.dice, combat: r.now.combat, moves: r.now.moves, res: r.now.res },
        p2: { time: r.p2.time, dice: r.p2.dice, combat: r.p2.combat, moves: r.p2.moves, res: r.p2.res, rejected: r.p2.rejected.slice(0, 6) },
        ...(r.area ? { area: { time: r.area.time, dice: r.area.dice, combat: r.area.combat } } : {}) }])),
    cases: rows,
};
fs.writeFileSync(out, `${JSON.stringify(doc, null, 1)}\n`);
console.log(JSON.stringify(doc.summary));

// --accepted <file> [--notes a.json,b.json]: the reasoned list of every differing case, each with its exact fingerprint,
// its category and its reason, built from the evidence above; a case with another P outcome than ca87eeba needs its note
// (Anhang B des Berichts Pakete 3/4, Paket-5-Einzelprüfung), else it is listed as "unexplained" and the check stays red
const acceptedOut = opt('--accepted');
if (acceptedOut) {
    // the list as Pakete 1–2 left it (5f70921e), not the working file: a rerun over the list written here must not
    // count its own cases as accepted before (--prev <file> names another source)
    const prev = JSON.parse(opt('--prev') ? fs.readFileSync(opt('--prev'), 'utf8')
        : execFileSync('git', ['show', '5f70921e:./tests/replay/reference/accepted.json'], { cwd: ROOT, encoding: 'utf8', maxBuffer: 1 << 28 }));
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
        // Paket 5: the extended P quantities (time, dice, combat/XP, HP, skills, Dungeon, agreements) against ca87eeba
        const x = extRows[r.id];
        if (x) {
            const n = notes[`ext:${r.id}`];
            if (!x.rule && !n) open = true;
            parts.push(`Erweiterte P-Größen gegenüber ca87eeba anders [${x.diff.join(', ')}]: ${x.rule ? `Regel ${x.rule}` : n || 'ohne Einzelbegründung'}`);
        } else parts.push('erweiterte P-Größen (Zeit, Würfe, Kampf/XP, HP, Skills, Dungeon, Abreden) wie ca87eeba');
        if (prev.cases?.[r.id]?.reason) parts.push('vorher abgenommen in den Paketen 1–2 (accepted.json am Commit 5f70921e)');
        cases[r.id] = { fingerprint: r.fingerprint, category: open ? 'unexplained' : category(r.class), reason: parts.join('. ') };
    }
    const list = { format: 'avereth-replay-accepted-2', reference_sha: reference.sha,
        note: 'Architekturtransformation Paket 5 (§6): jede Abweichung gegen b4abc8ab mit exaktem Fingerabdruck, Kategorie und Begründung aus tools/replay/arch5_reconcile.mjs (Beleg je Fall in arch5/reconciliation.json.gz); P-Änderungen gegen ca87eeba einzeln begründet. Die Ursachen eines Falls stehen als Schlüssel von `causes`.',
        causes: doc.causes, ext_causes: EXT_CAUSES, rules: [], cases, engine: now.engine };
    fs.writeFileSync(acceptedOut, `${JSON.stringify(list, null, 1)}\n`);
    const cats = Object.values(cases).reduce((n, c) => ({ ...n, [c.category]: (n[c.category] || 0) + 1 }), {});
    console.log(`accepted written: ${acceptedOut} ${JSON.stringify(cats)}`);
}
