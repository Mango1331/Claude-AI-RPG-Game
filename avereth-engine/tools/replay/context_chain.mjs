// Architekturtransformation Paket 5 (§8): the context a build sends, measured on world states it made itself.
//
// The batch corpus (tests/replay/corpus) is played from each run's campaign start as one chain: every player turn and
// reply is processed by the build at --engine on the chat as the build itself recorded it so far (its own records of
// the earlier messages, never the historic ones), with the recorded model answers in call order. So each build's
// places, people and memories are its own (Paket 2: no rooms or sub-places, PEOPLE OF; Paket 3: areas), from the same
// player inputs and the same answers; the target corpus (tools/corpus/run.mjs) measures the fixed states instead.
//
//   node tools/replay/context_chain.mjs --engine <avereth-engine root> [--runs <label,label>] [--json <out.json>]
//
// Measured per model request, in characters (exactly) and tokens (estimated as the build's packer does, chars / 4;
// no tokenizer of the models is available offline):
//   planner, extractor   the whole request (system message with its fixed rules and the dynamic catalog, and the
//                        state context), its system and its dynamic part, the geographic share of the state context
//                        (sections by header, tools/corpus/context_metrics.mjs) and the people of a GO's place
//   narrator             the engine block (packed sections, their tokens, the geographic ones, PEOPLE OF / arrival cards);
//                        the host's own texts (card, history) are not in the batch corpus: tools/replay/modern.mjs
//                        measures the whole narrator request with them (AVERETH_MEASURES)
// The planner is reported as a whole and by its two system texts (planner_normal, planner_fight). A chain is the build's
// own: one that gets further than another (fewer planner failures) can run a fight the recording did not and end in his
// death (forced, deaths: the player turns routed without the planner); the means per request stay comparable, the
// number of requests does not.
// A recorded answer the build asks for out of order is a replay error of that message (counted; the message then stays
// without a record in the chain). The adapters are the ones replay.mjs uses (ADAPTED MOCK: Gold 1 cp = 1 Gold for a
// gold build, JSON Lines for an engine of extract-6 or later, the finance and board-slot contract translations). No
// provider is called; nothing is written but --json.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { engineAt, loadCorpus, goldEngine, DEFAULT_CORPUS } from './replay.mjs';
import { recordedBoardSlot } from './contract_board_slot.mjs';
import { hasContract, contractText } from './contract_c.mjs';
import { hasFinanceContract, financeText } from './contract_f.mjs';
import { hasTradeContract, tradeText } from './contract_s3.mjs';
import { toJsonLines } from '../extract_adapter.mjs';
import { geoShare, narratorShare, peopleShare, sections, GEO } from '../corpus/context_metrics.mjs';

const args = process.argv.slice(2);
const opt = (f) => (args.includes(f) ? args[args.indexOf(f) + 1] : null);
const root = path.resolve(opt('--engine') || path.join(path.dirname(new URL(import.meta.url).pathname), '../..'));
const labels = opt('--runs') ? opt('--runs').split(',') : null;
const E = await engineAt(root);
const { host, runtime, content } = E;
const { EXTRACTOR_VERSION } = await import(pathToFileURL(path.join(root, 'src/v4/extract.js')).href);
const linesEngine = Number(/^extract-(\d+)/.exec(EXTRACTOR_VERSION || '')?.[1] || 0) >= 6;
const gold = goldEngine(content);
const finance = hasFinanceContract(content.deltaVocab);
const contractC = hasContract(content.deltaVocab);
const tokens = (chars) => Math.ceil(chars / 4);

function scripted(answers = [], convert, requests) {
    const queue = [...answers];
    const role = (p) => String(p).replace(/_(?:repair|recovery|emergency)$/, '');
    const llm = async ({ purpose, messages }) => {
        requests.push({ purpose, messages });
        const next = queue.shift();
        if (!next || next.missing || role(next.purpose) !== role(purpose)) throw Object.assign(new Error(`chain: no recorded answer for ${purpose}`), { code: 'REPLAY_UNSCRIPTED' });
        if (next.error) {
            const code = { timeout: 'LLM_TIMEOUT', cancelled: 'LLM_CANCELLED', provider: 'LLM_PROVIDER' }[next.error.kind];
            throw Object.assign(new Error(`replayed ${next.error.kind} error`), code ? { code } : {});
        }
        let text = convert ? convert(next.content, purpose) : next.content;
        if (linesEngine && /^extract/.test(purpose)) text = toJsonLines(text); // ADAPTED MOCK (as replay.mjs)
        return recordedBoardSlot(text, purpose, messages);
    };
    return llm;
}

// one request: its messages measured (system = the first system message: fixed rules and catalog)
function measureRequest({ purpose, messages }) {
    const sys = messages.filter((m) => m.role === 'system').reduce((n, m) => n + String(m.content || '').length, 0);
    const all = messages.reduce((n, m) => n + String(m.content || '').length, 0);
    const user = messages.filter((m) => m.role === 'user').map((m) => String(m.content || '')).join('\n');
    const state = messages.filter((m) => m.role === 'user')[0]?.content;
    const g = geoShare(state);
    // the geographic sections one by one (characters per header), for geo_by_section below
    const heads = {};
    for (const x of sections(state)) if (GEO.test(x.head)) { const h = x.head.replace(/\s*\(.*$/, ''); heads[h] = (heads[h] || 0) + x.chars; }
    // the planner has two system texts: the ordinary one and the shorter one of a fight (src/v4/planner.js plannerSystem);
    // which one a build sends depends on how often its own chain is in a fight, so both are measured on their own
    const first = String(messages.find((m) => m.role === 'system')?.content || '');
    const variant = /^plan/.test(purpose) ? (/^You are the intent planner/.test(first) ? 'fight' : 'normal') : null;
    return { purpose, variant, chars: all, system: sys, dynamic: all - sys, state: g.chars, geo: g.geo_chars, heads, people: peopleShare(user) };
}

const rows = { planner: [], extractor: [], narrator: [] };
const perRun = {};
for (const run of loadCorpus(DEFAULT_CORPUS, { gold })) {
    const label = run.source.label;
    if (labels && !labels.includes(label)) continue;
    const chat = run.chat;
    const chain = [];
    // forced: the player turns the build itself routed without the planner because Alaric was dead or in a fight
    // (src/ir.js readTurn): a chain that runs a fight the recording did not, or ends in his death, asks the planner less
    const tally = { player: 0, reply: 0, errors: 0, planner_failed: 0, forced: { dead: 0, fight: 0, committed: 0 }, first_death: null };
    for (let i = 0; i < chat.length; i++) {
        const m = chat[i];
        const r = m.extra?.avereth;
        const own = structuredClone(m);
        if (own.extra) delete own.extra.avereth;
        // the campaign start (character, world) is the same for every build: kept as recorded; a system answer has no world
        if (!r || (!m.is_user && (m.is_system || r.system_answer || (!r.extraction && r.events?.some((e) => e.t === 'campaign.started'))))) { chain.push(m); continue; }
        const copy = [...chain, own];
        const requests = [];
        try {
            if (m.is_user) {
                if (!r.input_hash) { chain.push(own); continue; }
                if (m.is_system && r.command) own.is_system = false;
                // Handel Stufe 3: ein Plan aus der Zeit vor cmd-2.0 auf das Angebotsbuch übersetzt (contract_s3.mjs)
                const trade3 = hasTradeContract(content.commandVocab);
                const prior = finance || trade3 ? host.foldChat(copy, i).state : null;
                const llm = scripted(run.answers[i], prior ? (t, p) => {
                    const x = finance ? financeText(t, p, prior, content, { message: own.mes ?? null }) : t;
                    return trade3 && /^(?:plan|interpret)/.test(p) ? tradeText(x, prior, content) : x;
                } : null, requests);
                const res = await runtime.prepareGenerationAsync(copy, content, { type: 'normal', settings: {}, llm });
                tally.player += 1;
                if (own.extra?.avereth?.interp?.failed || own.extra?.avereth?.plan?.failed) tally.planner_failed += 1;
                const forced = own.extra?.avereth?.ir?.reason;
                if (Object.hasOwn(tally.forced, forced)) tally.forced[forced] += 1;
                if (forced === 'dead' && tally.first_death === null) tally.first_death = i;
                const ctx = res?.context;
                const text = ctx?.text ?? (typeof ctx === 'string' ? ctx : null);
                if (res?.action === 'context' && text) {
                    const n = ctx.sections ? narratorShare(ctx.sections) : null;
                    rows.narrator.push({ run: label, i, chars: text.length, tokens: n?.tokens ?? tokens(text.length), geo_tokens: n?.geo_tokens ?? null, people: peopleShare(text) });
                }
            } else {
                if (r.text_hash !== E.util.hash32(m.mes)) { chain.push(own); continue; } // a stale swipe's record: none
                const before = contractC || finance ? host.foldChat(copy, i).state : null;
                const llm = scripted(run.answers[i], before ? (t, p) => {
                    let x = /^extract/.test(p) && contractC ? contractText(t, before, content, { prose: own.mes ?? null }) : t;
                    if (finance) x = financeText(x, p, before, content, { prose: own.mes ?? null });
                    return x;
                } : null, requests);
                const p = runtime.processReplyAny(copy, i, content, {});
                if (p.extract) await runtime.runExtraction(copy, i, content, llm);
                tally.reply += 1;
            }
        } catch {
            tally.errors += 1;
            if (copy[i]?.extra) delete copy[i].extra.avereth;
        }
        for (const q of requests) {
            const k = /^plan/.test(q.purpose) ? 'planner' : /^extract/.test(q.purpose) ? 'extractor' : null;
            if (k) rows[k].push({ run: label, i, ...measureRequest(q) });
        }
        chain.push(copy[i]);
    }
    const end = host.foldChat(chain).state;
    const places = Object.values(end.places || {});
    perRun[label] = { ...tally, messages: chat.length,
        end_state: { places: places.length, interiors: places.filter((p) => p.kind === 'interior' || p.kind === 'room').length,
            people: Object.values(end.entities || {}).filter((e) => e.kind === 'npc').length,
            memories: Object.keys(end.memories || {}).length, facts: Object.keys(end.facts || {}).length } };
    process.stderr.write(`${label}: ${JSON.stringify(perRun[label])}\n`);
}

const mean = (xs, f) => (xs.length ? Math.round(xs.reduce((n, x) => n + f(x), 0) / xs.length) : null);
const share = (xs, a, b) => { const t = xs.reduce((n, x) => n + (x[b] || 0), 0); return t ? Math.round((xs.reduce((n, x) => n + (x[a] || 0), 0) / t) * 1000) / 10 : null; };
const req = (xs) => ({ requests: xs.length, mean_chars: mean(xs, (x) => x.chars), mean_system: mean(xs, (x) => x.system), mean_dynamic: mean(xs, (x) => x.dynamic),
    est_tokens_mean: tokens(mean(xs, (x) => x.chars) || 0), state_geo_share: share(xs, 'geo', 'state'), mean_state: mean(xs, (x) => x.state), mean_geo: mean(xs, (x) => x.geo),
    people_blocks: xs.filter((x) => x.people.blocks).length, people_mean_chars: mean(xs.filter((x) => x.people.blocks), (x) => x.people.chars),
    // per geographic header: in how many requests it stands and its mean characters per request (all requests)
    geo_by_section: Object.fromEntries([...new Set(xs.flatMap((x) => Object.keys(x.heads || {})))].sort()
        .map((h) => [h, { requests: xs.filter((x) => x.heads?.[h]).length, mean_chars: mean(xs, (x) => x.heads?.[h] || 0) }])) });
const nar = rows.narrator;
const summary = {
    engine: E.version, root: path.basename(root), gold, lines_engine: linesEngine, extractor_version: EXTRACTOR_VERSION || null,
    runs: Object.keys(perRun).length, player_turns: Object.values(perRun).reduce((n, r) => n + r.player, 0), replies: Object.values(perRun).reduce((n, r) => n + r.reply, 0),
    errors: Object.values(perRun).reduce((n, r) => n + r.errors, 0),
    forced: Object.fromEntries(['dead', 'fight', 'committed'].map((k) => [k, Object.values(perRun).reduce((n, r) => n + r.forced[k], 0)])),
    deaths: Object.entries(perRun).filter(([, r]) => r.first_death !== null).map(([label, r]) => `${label}#${r.first_death}`),
    planner: req(rows.planner.filter((x) => x.purpose === 'plan')), planner_all: req(rows.planner),
    planner_normal: req(rows.planner.filter((x) => x.purpose === 'plan' && x.variant === 'normal')),
    planner_fight: req(rows.planner.filter((x) => x.purpose === 'plan' && x.variant === 'fight')),
    extractor: req(rows.extractor.filter((x) => x.purpose === 'extract')), extractor_all: req(rows.extractor),
    narrator: { blocks: nar.length, mean_chars: mean(nar, (x) => x.chars), mean_tokens: mean(nar, (x) => x.tokens), geo_share_tokens: share(nar, 'geo_tokens', 'tokens'),
        people_blocks: nar.filter((x) => x.people.blocks).length, people_mean_chars: mean(nar.filter((x) => x.people.blocks), (x) => x.people.chars) },
    end_state: Object.fromEntries(['places', 'interiors', 'people', 'memories', 'facts'].map((k) => [k, Object.values(perRun).reduce((n, r) => n + r.end_state[k], 0)])),
};
console.log(JSON.stringify(summary, null, 1));
if (opt('--json')) fs.writeFileSync(opt('--json'), `${JSON.stringify({ format: 'avereth-context-chain-1', summary, runs: perRun }, null, 1)}\n`);
