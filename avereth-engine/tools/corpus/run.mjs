// Zielkorpus (Fachplan §13.9 Paket 1, §13.10.3 Stufe 1): replay each corpus case on a build, chained with its follow-up
// input on the state the replayed turn produced, and measure the context the build sends.
//
//   node tools/corpus/run.mjs [--engine <avereth-engine dir>] [--case <id>]… [--out <file>] [--prompts <file>] [--gold] [--areas]
//
// The recorded answers (planner, board, narrator, extractor) are fed in call order; nothing is sent to a provider. A
// case is the original input (`input`) on its recorded prefix and the original next input (`follow`) on the new state.
// Arch-Paket 2 (GPT-P1-05): `exact` says only that the projection equals the recorded one. Each case is also judged by
// the counting rules of Fachplan §13.10.1 (`assessment`, summary `assessment`) as far as the data carries them: legitimate
// action (the manifest's `legit`), immediate success, correct or false rejection, P misbooking (by the case's machine
// `check`, P consequences only), recovery (the chained follow-up, `check.chain_coin`), continuity (the follow-up runs on
// the new state) and recordings missing or no longer matching (a call the build makes that the original lacks; recorded
// answers it no longer asks for). What the data does not carry is marked not measurable with its reason; no rate is
// given whose denominator is not measured.
// --gold reads the money words of the bisheriges Münzsystem in the recorded texts and answers value-equally as Gold
// (1 cp = 1 Gold, tools/gold/convert.mjs); the originals are never changed. Without --engine the build of this
// checkout runs.
// Arch-P5: --areas carries each recorded prefix over to the area model of Arch-Paket 3 first (ADAPTED MOCK,
// tests/helpers/area_model.js areaChat: Umland, hunting area, habitat; no kill, death or flight added), so that a result
// owed only to a prefix recorded before the area model (a hunt without its area) is told from one of the build. The result
// says so (`areas`); without the flag the recorded prefix is played as it is.
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import crypto from 'node:crypto';
import { pathToFileURL, fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf(name); return i >= 0 ? args[i + 1] : null; };
const many = (name) => args.flatMap((a, i) => (a === name ? [args[i + 1]] : []));
const engine = path.resolve(opt('--engine') || path.join(HERE, '..', '..'));
const gold = args.includes('--gold');
const areas = args.includes('--areas');
const only = new Set(many('--case'));
const load = (p) => import(pathToFileURL(path.join(engine, p)));

const { prepareGenerationAsync, processReplyAny, runExtraction } = await load('src/v4/runtime.js');
const { foldChat } = await load('src/host.js');
const { capacityError } = await load('src/v4/request_control.js');
const { assertOwnership } = await load('src/v4/world.js');
const { loadProductContent } = await load('tests/helpers.js');
const { bare } = await load('tests/helpers/movement_chain.js');
const { areaChat } = areas ? await load('tests/helpers/area_model.js') : {};
const goldText = gold ? (await import(pathToFileURL(path.join(HERE, '..', 'gold', 'convert.mjs')))) : null;
// Arch-P4 (§13.7.1): the engine reads only JSON Lines; a recorded extractor answer of the old contract is converted on load
const { toJsonLines } = await import(pathToFileURL(path.join(HERE, '..', 'extract_adapter.mjs')));
assertOwnership(false);
const content = await loadProductContent();

const corpusDir = path.join(HERE, '..', '..', 'tests', 'corpus', 'target');
const manifest = JSON.parse(fs.readFileSync(path.join(corpusDir, 'cases.json'), 'utf8'));
const originals = new Map();
const original = (run) => {
    if (!originals.has(run)) {
        const doc = JSON.parse(zlib.gunzipSync(fs.readFileSync(path.join(corpusDir, 'originals', `${run}.json.gz`))));
        // --gold: the whole recording at once (messages, their events, the answers), value-equal and exactly once
        if (gold) { doc.chat = goldText.recording(doc.chat); doc.calls = doc.calls.map(goldText.call); }
        originals.set(run, doc);
    }
    return originals.get(run);
};
const events = (m) => m?.extra?.avereth?.events || [];
const EFFECTS = new Set(['scene.moved', 'scene.entered', 'scene.left', 'entity.created', 'object.created', 'object.moved', 'delta.rejected',
    'coin.changed', 'party.joined', 'quest.accepted', 'quest.completed', 'membership.granted', 'offer.made', 'decision.opened', 'decision.closed',
    'combat.started', 'entity.died', 'world.not_applied']);

/** What a turn left: the folded state after it and the records of its two messages. */
function project(chat, u, x) {
    const s = foldChat(chat.slice(0, (x ?? u) + 1)).state;
    const r = chat[u]?.extra?.avereth || {}, rx = x != null ? chat[x]?.extra?.avereth || {} : {};
    const sheet = s.entities?.pc?.sheet || {};
    return {
        scene: s.scene?.at ?? null, present: [...(s.scene?.present || [])].sort(),
        coin: sheet.gold ?? sheet.coin_cp ?? null, minute: s.clock?.minute ?? null,
        inventory: Object.values(s.objects || {}).filter((o) => o.holder?.entity === 'pc').map((o) => [o.id, o.qty ?? 1]).sort(),
        party: Object.keys(s.party?.members || {}).sort(),
        quests: Object.values(s.quests || {}).map((q) => [q.id, q.status]).sort(),
        membership: !!(s.guild?.membership || s.membership),
        resolutions: events(chat[u]).filter((e) => e.t === 'cmd.resolved').map((e) => [e.d.seq, e.d.type, e.d.status, e.d.reason ?? null]),
        planFailed: !!r.plan?.failed, gate: r.plan?.failed ? 'not_executed' : null,
        extraction: rx.extraction?.status || null,
        effects: [...events(chat[u]), ...events(chat[x])].filter((e) => EFFECTS.has(e.t)).map((e) => [e.t, e.t === 'delta.rejected' ? { type: e.d.item?.type, rule: e.d.rule } : e.t === 'coin.changed' ? { id: e.d.id, delta: e.d.delta } : e.t === 'object.created' ? { name: e.d.object?.name, holder: e.d.object?.holder?.entity ?? null } : e.t === 'entity.created' ? { id: e.d.entity?.id ?? e.d.id ?? null } : e.t === 'scene.moved' || e.t === 'scene.entered' ? { to: e.d.to ?? e.d.at ?? null } : null]),
    };
}
const sorted = (v) => Array.isArray(v) ? v.map(sorted) : v && typeof v === 'object' ? Object.fromEntries(Object.keys(v).sort().map((k) => [k, sorted(v[k])])) : v;
const hash = (v) => crypto.createHash('sha256').update(JSON.stringify(sorted(v))).digest('hex').slice(0, 16);

// ---------------------------------------------------------------------------------------- context measurement
// A section starts at a line of capitals ("PLACES", "RECENT ROUTE (3)", "WHERE — …") and runs to the next one. The
// geographic sections are the ones about places, routes and where he is; the rest is people, goods, rules, story.
const GEO = /^(?:PLACES|HERE|WHERE|RECENT ROUTE|ROUTES?|KNOWN ROUTES|PLACE ANCESTRY|KNOWN PLACES|TRAVEL THIS TURN|NEARBY|WAYS?|AREA|SURROUNDINGS|JOURNEY|DESTINATIONS?|SCENE PLACES|STANDPOINTS?|EXITS?|PATHS?|PLACE CONTINUITY|LOCAL PLACES)\b/;
function sections(text) {
    const out = [];
    let cur = { head: '(start)', chars: 0 };
    for (const line of String(text || '').split('\n')) {
        const m = line.match(/^([A-Z][A-Z0-9 /'’&.-]{2,}?)(?=$|:| \(| —| -|\s*\[)/);
        if (m && line.length < 400) { out.push(cur); cur = { head: m[1].trim(), chars: 0 }; }
        cur.chars += line.length + 1;
    }
    out.push(cur);
    return out.filter((x) => x.chars > 0);
}
function geoShare(text) {
    const parts = sections(text);
    const total = parts.reduce((n, p) => n + p.chars, 0);
    const geo = parts.filter((p) => GEO.test(p.head));
    return { chars: total, geo_chars: geo.reduce((n, p) => n + p.chars, 0), geo_sections: [...new Set(geo.map((p) => p.head))] };
}

// the static rules of a request (its system message): a line about places, routes, arrival or standpoints counts as
// geographic (a heuristic by words, reported as such; the state sections above are counted by their headers)
const GEO_RULE = /\b(?:go(?:es)?|place[sd]?|route|travel\w*|arriv\w*|standpoint|journey|destination|leg|passage|area|enter\w*|interior|sub-?place|parent|ancestry|settlement|scene\.at|move[sd]?|movement)\b/i;
function ruleShare(text) {
    const lines = String(text || '').split('\n');
    const chars = lines.reduce((n, l) => n + l.length + 1, 0);
    return { chars, geo_chars: lines.filter((l) => GEO_RULE.test(l)).reduce((n, l) => n + l.length + 1, 0) };
}

// the narrator's engine block is packed in named sections (src/context.js); its geographic ones
const NARRATOR_GEO = new Set(['where', 'world_area', 'world_populations', 'dungeons_near', 'routes', 'places', 'travel']);
function narratorShare(packed) {
    const tokens = packed.reduce((n, p) => n + p.tokens, 0);
    const geo = packed.filter((p) => NARRATOR_GEO.has(p.name));
    return { tokens, geo_tokens: geo.reduce((n, p) => n + p.tokens, 0), geo_sections: geo.map((p) => p.name), packed };
}

// Arch-Paket 2 (§13.5): the people of the place a GO goes to, as each role reads them: the PEOPLE OF block (its head
// and its "- npc…" lines), until Paket 2 the KNOWN AT line and the narrator's arrival cards (ARRIVING AT, npc_arrival).
// Characters of those lines; the narrator's also in tokens (estimated as the packer does: chars / 4, rounded up)
const ARRIVAL_HEAD = /^(?:PEOPLE OF |KNOWN AT |ARRIVING AT )/;
function peopleShare(text) {
    const lines = String(text || '').split('\n');
    let on = false, chars = 0, heads = 0;
    for (const l of lines) {
        if (ARRIVAL_HEAD.test(l)) { on = true; heads++; chars += l.length + 1; continue; }
        if (on && (/^- npc\./.test(l) || /^(?:• |  )/.test(l))) { chars += l.length + 1; continue; }
        on = false;
    }
    return { chars, blocks: heads };
}

// ---------------------------------------------------------------------------------------- assessment (§13.10.1)
// a case's machine check (cases.json `check`), written from its `expect` only where that expectation is unambiguous:
//   coin: his coin's exact change in the turn · membership: Guild membership after it · keeps: an object of his whose
//   name holds the word stays his · not_gains: no object with the word in its name becomes his · chain_coin: the exact
//   change over the turn and its follow-up on the new state (exactly once across both). `not_measurable` (text) says why
//   a case's own turn cannot be judged on its recorded prefix
const coinOf = (s) => { const sh = s?.entities?.pc?.sheet || {}; return sh.gold ?? sh.coin_cp ?? 0; };
const his = (s) => Object.values(s?.objects || {}).filter((o) => o.holder?.entity === 'pc' && (o.qty ?? 1) > 0);
const named = (s, word) => his(s).filter((o) => String(o.name || '').toLowerCase().includes(word));
function pChecks(check, before, after) {
    const out = [];
    if (Number.isFinite(check.coin)) out.push(['coin', coinOf(after) - coinOf(before) === check.coin, `${coinOf(after) - coinOf(before)} (expected ${check.coin})`]);
    if (typeof check.membership === 'boolean') { const m = !!(after.guild?.membership || after.membership); out.push(['membership', m === check.membership, String(m)]); }
    if (check.keeps) out.push(named(before, check.keeps).length ? ['keeps', named(after, check.keeps).length > 0, `${named(after, check.keeps).length} of ${check.keeps}`] : ['keeps', null, `he held no ${check.keeps} before the turn`]);
    if (check.not_gains) { const had = new Set(his(before).map((o) => o.id)); const got = named(after, check.not_gains).filter((o) => !had.has(o.id)); out.push(['not_gains', got.length === 0, got.map((o) => o.name).join(', ') || 'none']); }
    return out;
}
const pEffect = (before, after) => coinOf(after) !== coinOf(before) || !!(after.guild?.membership || after.membership) !== !!(before.guild?.membership || before.membership)
    || JSON.stringify(his(before).map((o) => [o.id, o.qty ?? 1]).sort()) !== JSON.stringify(his(after).map((o) => [o.id, o.qty ?? 1]).sort());
function assess(kase, res, before, after, followAfter) {
    const a = { legit: typeof kase.legit === 'boolean' ? kase.legit : null,
        recordings: { missing: (res.gaps || []).map((g) => g.wanted), unmatched: res.unused_calls ?? null, follow_missing: (res.follow_gaps || []).map((g) => g.wanted) } };
    const not = (why) => ({ measurable: false, why });
    if (res.error) a.outcome = not('replay error');
    else if (res.recorded?.planFailed && res.replay?.planFailed) a.outcome = not('the recorded planner answer failed: the engine is not reached with it');
    else if (a.recordings.missing.length) a.outcome = not(`recording missing for ${a.recordings.missing.join(', ')}`);
    else if (a.legit === null) a.outcome = not('legitimacy not annotated');
    else if (kase.not_measurable) a.outcome = not(kase.not_measurable);
    else if (!kase.check || !pChecks(kase.check, before, after).length) a.outcome = not('no machine check: its expectation is prose or conditional (`expect`)');
    else {
        const checks = pChecks(kase.check, before, after);
        const open = checks.filter((c) => c[1] === null);
        if (open.length) a.outcome = not(open.map((c) => `${c[0]}: ${c[2]}`).join('; '));
        else {
            const ok = checks.every((c) => c[1]), effect = pEffect(before, after);
            const kind = a.legit ? (ok ? 'immediate_success' : effect ? 'misbooking' : 'false_rejection') : (ok ? 'correct_rejection' : 'misbooking');
            a.outcome = { measurable: true, kind, checks: checks.map(([k, pass, seen]) => ({ check: k, pass, seen })), scope: 'P consequences only; D and V are not judged here' };
        }
    }
    // §13.10.1: a recovery opportunity is a turn whose legitimate action did not succeed at once, or with a notice of an
    // incomplete takeover; recovered if the follow-up (one more message of his) completes it, as chain_coin states
    const failed = a.outcome.measurable && a.legit && a.outcome.kind !== 'immediate_success';
    const opportunity = failed || !!res.notice;
    a.recovery = !opportunity ? { opportunity: false }
        : !Number.isFinite(kase.check?.chain_coin) || !followAfter ? { opportunity: true, measurable: false, why: !kase.follow ? 'no follow-up' : !followAfter ? 'follow-up not replayed' : 'no chain check' }
            : { opportunity: true, measurable: true, recovered: coinOf(followAfter) - coinOf(before) === kase.check.chain_coin };
    // chained continuity: the follow-up input runs on the state this turn left, with its own recorded answers
    a.continuity = !kase.follow ? { measurable: false, why: 'no follow-up' }
        : a.recordings.follow_missing.length ? { measurable: false, why: `follow-up recording missing for ${a.recordings.follow_missing.join(', ')}` }
            : !res.follow_replay ? { measurable: false, why: res.error ? 'replay error' : 'follow-up not reached' }
                : { measurable: true, continues: !!res.follow_gate && !(res.follow_fold_errors || []).length, gate: res.follow_gate ?? null };
    if (Number.isFinite(kase.check?.chain_coin) && followAfter) a.chain = { coin: coinOf(followAfter) - coinOf(before), expected: kase.check.chain_coin, pass: coinOf(followAfter) - coinOf(before) === kase.check.chain_coin };
    return a;
}

// ---------------------------------------------------------------------------------------- one replayed input
async function replay(chat, u, calls, record) {
    const queue = calls.filter((c) => c.role !== 'narrator');
    const used = [], gaps = [];
    let adapted = 0;
    const llm = async (spec) => {
        const want = String(spec.purpose).replace(/_(?:repair|recovery)$/, '');
        const c = queue[0], role = c?.role?.replace(/_(?:repair|recovery)$/, '');
        if (record) record.push({ purpose: spec.purpose, messages: spec.messages });
        if (!c || role !== want) { gaps.push({ wanted: spec.purpose, next: role ?? null }); throw new Error(`original missing for ${spec.purpose}`); }
        queue.shift();
        const choice = c.response?.choices?.[0];
        used.push(spec.purpose);
        if (!choice) throw capacityError();
        let text = choice.message.content ?? '';
        // ADAPTED MOCK (Arch-P4): converted from the recorded JSON envelope (tools/extract_adapter.mjs); the result says so
        if (/^extract/.test(want)) { const lines = toJsonLines(text); if (lines !== text) adapted += 1; text = lines; }
        return { content: text, finish_reason: choice.finish_reason, usage: c.response.usage };
    };
    const input = bare(chat[u]); input.is_system = false;
    const c = chat.slice(0, u); c.push(input);
    const prepared = await prepareGenerationAsync(c, content, { llm });
    const out = { gate: prepared?.action ?? null, notice: prepared?.block?.notice ?? prepared?.notice ?? null, context: prepared?.context?.text ?? (typeof prepared?.context === 'string' ? prepared.context : null), sections: prepared?.context?.sections ?? null };
    let x = null;
    const reply = chat[u + 1];
    if (out.gate === 'context' && reply && !reply.is_user && !reply.is_system) {
        const r = bare(reply);
        c.push(r); x = c.length - 1;
        processReplyAny(c, x, content, {});
        await runExtraction(c, x, content, llm);
    }
    return { chat: c, u, x, out, used, gaps, unused: queue.length, adapted };
}

const results = [];
const prompts = [];
for (const kase of manifest.cases) {
    if (only.size && !only.has(kase.id)) continue;
    const doc = original(kase.run);
    const recordedChat = doc.chat.filter((m) => !m.chat_metadata);
    const users = recordedChat.map((m, i) => (m.is_user ? i : -1)).filter((i) => i >= 0);
    const u = users[kase.input - 1];
    // --areas: the prefix before this input carried over (ADAPTED MOCK); the input, its reply and what follows stay recorded
    const chat = areas ? areaChat(recordedChat, (c) => foldChat(c), u) : recordedChat;
    const res = { id: kase.id, run: kase.run, input: kase.input, follow: kase.follow, klasse: kase.klasse, pdvs: kase.pdvs, gold, ...(areas ? { areas } : {}), text: chat[u].mes };
    let before = null, after = null, followAfter = null;
    try {
        const prefix = foldChat(chat.slice(0, u));
        res.prefix_errors = prefix.errors.slice(0, 5);
        before = prefix.state;
        const recorded = project(chat, u, chat[u + 1] && !chat[u + 1].is_user ? u + 1 : null);
        const record = [];
        const t = await replay(chat, u, doc.calls.filter((c) => c.turn === kase.input), record);
        const replayed = project(t.chat, t.u, t.x);
        after = foldChat(t.chat.slice(0, (t.x ?? t.u) + 1)).state;
        res.recorded = recorded; res.replay = replayed;
        if (t.adapted) res.adapted = t.adapted;
        res.exact = hash(recorded) === hash(replayed) && !t.gaps.length;
        res.differences = Object.keys(recorded).filter((k) => hash(recorded[k]) !== hash(replayed[k]));
        res.gate = t.out.gate; res.notice = t.out.notice; res.gaps = t.gaps; res.unused_calls = t.unused;
        const plan = record.find((r) => r.purpose === 'plan'), extract = record.find((r) => r.purpose === 'extract');
        prompts.push({ id: kase.id, input: kase.input,
            planner: plan ? geoShare(plan.messages.filter((m) => m.role === 'user')[0]?.content) : null,
            narrator: t.out.sections ? narratorShare(t.out.sections) : null,
            extractor: extract ? geoShare(extract.messages.filter((m) => m.role === 'user')[0]?.content) : null,
            planner_rules: plan ? ruleShare(plan.messages[0]?.content) : null, extractor_rules: extract ? ruleShare(extract.messages[0]?.content) : null,
            people: { narrator: t.out.context ? peopleShare(t.out.context) : null, extractor: extract ? peopleShare(extract.messages.filter((m) => m.role === 'user').map((m) => m.content).join('\n')) : null } });
        if (kase.follow) {
            const f = users[kase.follow - 1];
            if (f !== undefined) {
                // the follow-up input on the state the replayed turn left (its own reply appended), never the recorded one
                const base = t.chat.slice(0, (t.x ?? t.u) + 1);
                const shifted = [...base, ...chat.slice(f, f + 2)];
                const ft = await replay(shifted, base.length, doc.calls.filter((c) => c.turn === kase.follow), null);
                res.follow_text = chat[f].mes;
                res.follow_replay = project(ft.chat, ft.u, ft.x);
                res.follow_gate = ft.out.gate; res.follow_notice = ft.out.notice; res.follow_gaps = ft.gaps;
                const folded = foldChat(ft.chat.slice(0, (ft.x ?? ft.u) + 1));
                followAfter = folded.state; res.follow_fold_errors = folded.errors.slice(0, 5);
            }
        }
    } catch (e) { res.error = String(e?.stack || e).split('\n').slice(0, 3).join(' | '); }
    res.assessment = assess(kase, res, before, after, followAfter);
    results.push(res);
    process.stderr.write(`${kase.id}: ${res.error ? 'ERROR ' + res.error : `exact=${res.exact} diff=${(res.differences || []).join(',')}`}\n`);
}

const summary = { engine, gold, ...(areas ? { areas } : {}), cases: results.length, exact: results.filter((r) => r.exact).length, errors: results.filter((r) => r.error).length };
const geo = (role) => {
    const rows = prompts.map((p) => p[role]).filter(Boolean);
    const unit = role === 'narrator' ? 'tokens' : 'chars';
    const all = rows.reduce((n, r) => n + r[unit], 0), g = rows.reduce((n, r) => n + r[`geo_${unit}`], 0);
    return { states: rows.length, unit, total: all, geo: g, share: all ? Math.round((g / all) * 1000) / 10 : null, mean_total: rows.length ? Math.round(all / rows.length) : null, mean_geo: rows.length ? Math.round(g / rows.length) : null, sections: [...new Set(rows.flatMap((r) => r.geo_sections))].sort() };
};
summary.context = { planner: geo('planner'), narrator: geo('narrator'), extractor: geo('extractor') };
const rules = (role) => {
    const rows = prompts.map((p) => p[role]).filter(Boolean);
    const all = rows.reduce((n, r) => n + r.chars, 0), g = rows.reduce((n, r) => n + r.geo_chars, 0);
    return { states: rows.length, mean_chars: rows.length ? Math.round(all / rows.length) : null, heuristic_geo_share: all ? Math.round((g / all) * 1000) / 10 : null };
};
summary.rules = { planner: rules('planner_rules'), extractor: rules('extractor_rules') };
// Arch-Paket 2: the people of a GO's place per role (states with such a block, their characters in all)
const people = (role) => {
    const rows = prompts.map((p) => p.people?.[role]).filter(Boolean);
    const withBlock = rows.filter((r) => r.blocks);
    const chars = withBlock.reduce((n, r) => n + r.chars, 0);
    return { states: rows.length, with_block: withBlock.length, chars, mean_chars_with_block: withBlock.length ? Math.round(chars / withBlock.length) : null, est_tokens: Math.ceil(chars / 4) };
};
summary.people_of_place = { narrator: people('narrator'), extractor: people('extractor') };
{
    // §13.10.1 counts: each with the cases it counts; a measured count beside its measured denominator, never a rate of
    // cases nobody could judge
    const A = results.map((r) => [r.id, r.assessment]);
    const ids = (f) => A.filter(([, a]) => f(a)).map(([id]) => id);
    const kind = (k) => ids((a) => a.outcome?.measurable && a.outcome.kind === k);
    const whys = {};
    for (const [id, a] of A) if (!a.outcome?.measurable) (whys[a.outcome?.why || '?'] ||= []).push(id);
    summary.assessment = {
        scope: 'P consequences by machine checks written from each case\'s expect; D and V are not judged; counts, not rates',
        legitimate: { annotated: ids((a) => a.legit !== null).length, legit: ids((a) => a.legit === true).length, not_legit: ids((a) => a.legit === false).length },
        measured: ids((a) => a.outcome?.measurable).length,
        immediate_success: { cases: kind('immediate_success'), of_measured_legit: ids((a) => a.outcome?.measurable && a.legit).length },
        false_rejection: kind('false_rejection'),
        correct_rejection: { cases: kind('correct_rejection'), of_measured_not_legit: ids((a) => a.outcome?.measurable && a.legit === false).length },
        p_misbooking: kind('misbooking'),
        not_measurable: whys,
        recovery: { opportunities: ids((a) => a.recovery?.opportunity), recovered: ids((a) => a.recovery?.measurable && a.recovery.recovered), not_recovered: ids((a) => a.recovery?.measurable && !a.recovery.recovered), not_measurable: ids((a) => a.recovery?.opportunity && !a.recovery.measurable) },
        chain: { pass: ids((a) => a.chain?.pass === true), fail: ids((a) => a.chain?.pass === false) },
        continuity: { continues: ids((a) => a.continuity?.measurable && a.continuity.continues), broken: ids((a) => a.continuity?.measurable && !a.continuity.continues), not_measurable: ids((a) => !a.continuity?.measurable) },
        recordings: { missing: A.filter(([, a]) => a.recordings.missing.length).map(([id, a]) => `${id}: ${a.recordings.missing.join(', ')}`),
            follow_missing: A.filter(([, a]) => a.recordings.follow_missing.length).map(([id, a]) => `${id}: ${a.recordings.follow_missing.join(', ')}`),
            unmatched: A.filter(([, a]) => a.recordings.unmatched > 0).map(([id, a]) => `${id}: ${a.recordings.unmatched}`) },
    };
}
const out = opt('--out');
if (out) fs.writeFileSync(out, JSON.stringify({ summary, results }, null, 1));
const promptsOut = opt('--prompts');
if (promptsOut) fs.writeFileSync(promptsOut, JSON.stringify(prompts, null, 1));
console.log(JSON.stringify(summary, null, 1));
