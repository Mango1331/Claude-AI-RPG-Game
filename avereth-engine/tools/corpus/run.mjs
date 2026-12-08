// Zielkorpus (Fachplan §13.9 Paket 1, §13.10.3 Stufe 1): replay each corpus case on a build, chained with its follow-up
// input on the state the replayed turn produced, and measure the context the build sends.
//
//   node tools/corpus/run.mjs [--engine <avereth-engine dir>] [--case <id>]… [--out <file>] [--prompts <file>] [--gold]
//
// The recorded answers (planner, board, narrator, extractor) are fed in call order; nothing is sent to a provider. A
// case is the original input (`input`) on its recorded prefix and the original next input (`follow`) on the new state.
// --gold reads the money words of the bisheriges Münzsystem in the recorded texts and answers value-equally as Gold
// (1 cp = 1 Gold, tools/gold/convert.mjs); the originals are never changed. Without --engine the build of this
// checkout runs.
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
const only = new Set(many('--case'));
const load = (p) => import(pathToFileURL(path.join(engine, p)));

const { prepareGenerationAsync, processReplyAny, runExtraction } = await load('src/v4/runtime.js');
const { foldChat } = await load('src/host.js');
const { capacityError } = await load('src/v4/request_control.js');
const { assertOwnership } = await load('src/v4/world.js');
const { loadProductContent } = await load('tests/helpers.js');
const { bare } = await load('tests/helpers/movement_chain.js');
const goldText = gold ? (await import(pathToFileURL(path.join(HERE, '..', 'gold', 'convert.mjs')))) : null;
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

// ---------------------------------------------------------------------------------------- one replayed input
async function replay(chat, u, calls, record) {
    const queue = calls.filter((c) => c.role !== 'narrator');
    const used = [], gaps = [];
    const llm = async (spec) => {
        const want = String(spec.purpose).replace(/_(?:repair|recovery)$/, '');
        const c = queue[0], role = c?.role?.replace(/_(?:repair|recovery)$/, '');
        if (record) record.push({ purpose: spec.purpose, messages: spec.messages });
        if (!c || role !== want) { gaps.push({ wanted: spec.purpose, next: role ?? null }); throw new Error(`original missing for ${spec.purpose}`); }
        queue.shift();
        const choice = c.response?.choices?.[0];
        used.push(spec.purpose);
        if (!choice) throw capacityError();
        return { content: choice.message.content ?? '', finish_reason: choice.finish_reason, usage: c.response.usage };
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
    return { chat: c, u, x, out, used, gaps, unused: queue.length };
}

const results = [];
const prompts = [];
for (const kase of manifest.cases) {
    if (only.size && !only.has(kase.id)) continue;
    const doc = original(kase.run);
    const chat = doc.chat.filter((m) => !m.chat_metadata);
    const users = chat.map((m, i) => (m.is_user ? i : -1)).filter((i) => i >= 0);
    const u = users[kase.input - 1];
    const res = { id: kase.id, run: kase.run, input: kase.input, follow: kase.follow, klasse: kase.klasse, pdvs: kase.pdvs, gold, text: chat[u].mes };
    try {
        const prefixErrors = foldChat(chat.slice(0, u)).errors;
        res.prefix_errors = prefixErrors.slice(0, 5);
        const recorded = project(chat, u, chat[u + 1] && !chat[u + 1].is_user ? u + 1 : null);
        const record = [];
        const t = await replay(chat, u, doc.calls.filter((c) => c.turn === kase.input), record);
        const replayed = project(t.chat, t.u, t.x);
        res.recorded = recorded; res.replay = replayed;
        res.exact = hash(recorded) === hash(replayed) && !t.gaps.length;
        res.differences = Object.keys(recorded).filter((k) => hash(recorded[k]) !== hash(replayed[k]));
        res.gate = t.out.gate; res.notice = t.out.notice; res.gaps = t.gaps; res.unused_calls = t.unused;
        const plan = record.find((r) => r.purpose === 'plan'), extract = record.find((r) => r.purpose === 'extract');
        prompts.push({ id: kase.id, input: kase.input,
            planner: plan ? geoShare(plan.messages.filter((m) => m.role === 'user')[0]?.content) : null,
            narrator: t.out.sections ? narratorShare(t.out.sections) : null,
            extractor: extract ? geoShare(extract.messages.filter((m) => m.role === 'user')[0]?.content) : null,
            planner_rules: plan ? ruleShare(plan.messages[0]?.content) : null, extractor_rules: extract ? ruleShare(extract.messages[0]?.content) : null });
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
            }
        }
    } catch (e) { res.error = String(e?.stack || e).split('\n').slice(0, 3).join(' | '); }
    results.push(res);
    process.stderr.write(`${kase.id}: ${res.error ? 'ERROR ' + res.error : `exact=${res.exact} diff=${(res.differences || []).join(',')}`}\n`);
}

const summary = { engine, gold, cases: results.length, exact: results.filter((r) => r.exact).length, errors: results.filter((r) => r.error).length };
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
const out = opt('--out');
if (out) fs.writeFileSync(out, JSON.stringify({ summary, results }, null, 1));
const promptsOut = opt('--prompts');
if (promptsOut) fs.writeFileSync(promptsOut, JSON.stringify(prompts, null, 1));
console.log(JSON.stringify(summary, null, 1));
