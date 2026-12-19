#!/usr/bin/env node
// Measurements of the open-architecture experiment, without any paid model call.
//
//   node tools/session_perf.mjs [--json out.json]
//
// A. Route: the fixed GUI route of the offline loop (guild hall -> register -> accept a hunt -> travel -> search ->
//    fight -> back -> turn in), played twice through GameSession with a call-logging scripted "online" gateway whose
//    extractor answers like a well-behaved model (the offline author's lines):
//      before: as the SillyTavern host plays it today (every walk told, no stage: every GUI fight round told)
//      after:  the standalone defaults (travelNarration 'visited', the client shows local rounds: stageActive true)
//    Reported: model calls by role, simulated model wait with the U38 per-role medians, engine ms per turn.
// B. U38 (tests/v4/fixtures/u38_chat.jsonl.gz, the last personal playtest): the 18 HUD walks; how many go to a place
//    he had stood at before (the local path's precondition) and how many seconds of narrator + extractor time those
//    turns cost in the recording.
// C. Saves: bytes and main-thread ms (structuredClone + JSON.stringify) per save for the route, for U38's size and for a
//    synthetic long campaign; the session saves once per settled step (SillyTavern: >= 3 verified whole-chat round trips).
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import { fileURLToPath } from 'node:url';
import { loadContentPack } from '../src/content.js';
import { createSession } from '../src/session/session.js';
import { scriptedGateway } from '../src/session/gateway.js';
import { offlineAuthor, offlineGateway } from '../src/session/offline.js';
import { catalog, inputFor } from '../src/ui/model/action_catalog.js';
import { foldChat, rec } from '../src/host.js';
import { localDestination } from '../src/v4/local_travel.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const content = await loadContentPack((name) => JSON.parse(read(`content/${name}`)));
const narrator = { preset: JSON.parse(read('presets/Avereth Narrator V4.json')), contract: read('content/narrator/Avereth_Narrator_Contract_v4.txt'), lorebook: JSON.parse(read('lorebook/Avereth_World_Lore_v0.15.json')) };
const median = (xs) => { const a = [...xs].sort((x, y) => x - y); return a.length ? a[Math.floor(a.length / 2)] : null; };
const round = (x, d = 1) => (x == null ? null : Math.round(x * 10 ** d) / 10 ** d);

// ------------------------------------------------------------------------------------------------ B. U38
const u38 = zlib.gunzipSync(fs.readFileSync(path.join(ROOT, 'tests/v4/fixtures/u38_chat.jsonl.gz'))).toString('utf8').trim().split('\n').map((l) => JSON.parse(l));
const u38chat = u38.slice(1);
const replyAfter = (chat, u) => chat.slice(u + 1).find((m) => !m.is_user && !m.is_system);
const roleMs = { narrator: [], extractor: [], planner: [] };
for (const m of u38chat) {
    const r = rec(m);
    if (!r || m.is_user || m.is_system) continue;
    if (Number.isFinite(r.narration?.ms)) roleMs.narrator.push(r.narration.ms);
    for (const c of r.extraction?.llm || []) if (Number.isFinite(c.ms)) roleMs.extractor.push(c.ms);
}
for (const m of u38chat) for (const c of rec(m)?.llm || rec(m)?.planner?.llm || []) if (Number.isFinite(c?.ms)) roleMs.planner.push(c.ms);
const MED = { narrator: median(roleMs.narrator) || 22000, extractor: median(roleMs.extractor) || 12000, planner: median(roleMs.planner) || 2800, forge: 3000, comment: 4000 };
const walks = [];
for (let u = 0; u < u38chat.length; u++) {
    const m = u38chat[u];
    const input = m.extra?.avereth_action_input;
    if (!m.is_user || input?.selection?.kind !== 'go') continue;
    const before = foldChat(u38chat, u).state;
    const reply = replyAfter(u38chat, u);
    const r = rec(reply);
    const told = !!reply && u38chat.indexOf(reply) <= u + 2;
    const ms = told ? (r?.narration?.ms || 0) + (r?.extraction?.ms || 0) : 0;
    walks.push({ u, to: input.selection.to, visited: !!before && localDestination(before, input.selection.to, 'visited'), plain: input.generated === true && input.text === m.mes, told, ms });
}
const local = walks.filter((w) => w.visited && w.plain);
const u38report = {
    messages: u38chat.length, hud_walks: walks.length, told_walks: walks.filter((w) => w.told).length,
    walks_to_visited_places: local.length, model_seconds_of_those: round(local.reduce((n, w) => n + w.ms, 0) / 1000),
    model_seconds_of_all_told_walks: round(walks.reduce((n, w) => n + w.ms, 0) / 1000),
    role_median_ms: MED,
};

// ------------------------------------------------------------------------------------------------ A. route
function loggingGateway(log) {
    return scriptedGateway({
        name: 'perf', offline: false,
        structured: (req) => { log.push(req.purpose); return req.world ? offlineAuthor({ ...req.world }) : '{"type":"nothing"}'; },
        narrator: () => { log.push('narrate'); return 'The way goes on under a pale sky.'; },
    });
}
async function route({ settings, stage, offline = false }) {
    const log = [];
    const s = createSession({ content, gateway: offline ? offlineGateway() : loggingGateway(log), narrator, settings, stageActive: () => stage });
    const turns = [];
    await s.start({ town: 'Glassmere', seed: 5 });
    await s.submit('Warrior');
    await s.submit('Bell Ward: Heavy Slash + Guard');
    const saves = [];
    const entries = () => catalog(s.state(), s.content, { offline });
    async function play(pred) {
        const e = entries().find((x) => !x.disabled && pred(x));
        if (!e) return null;
        const x = inputFor(e, s.state(), s.content, s.chat);
        const t0 = performance.now();
        await s.submit(x.text, x.actionInput ? { actionInput: x.actionInput } : {});
        await s.idle();
        const t = s.telemetry.at(-1);
        const player = [...s.chat].reverse().find((m) => m.is_user);
        const why = rec(player)?.travel_told;
        turns.push({ id: e.id, action: t.action, engine_ms: round(performance.now() - t0), calls: { ...t.calls_by_role }, ...(why ? { travel_told: why } : {}) });
        const c0 = performance.now(); const snap = structuredClone(s.snapshot()); const json = JSON.stringify(snap); saves.push({ bytes: json.length, ms: performance.now() - c0 });
        return e;
    }
    const attackable = () => entries().some((e) => e.group === 'combat' && !e.disabled && e.play.selection.kind === 'attack');
    await play((e) => e.play?.selection?.kind === 'go' && /guild/i.test(e.label));
    await play((e) => e.id === 'guild:register');
    if (!entries().some((e) => e.id.startsWith('guild:accept'))) await play((e) => e.id === 'guild:board');
    await play((e) => e.id.startsWith('guild:accept') && /hunt/i.test(e.label));
    for (let i = 0; i < 6 && !entries().some((e) => e.group === 'hunt') && !attackable(); i++) if (!await play((e) => e.group === 'quest')) break;
    for (let i = 0; i < 5 && !attackable(); i++) if (!await play((e) => e.group === 'hunt')) break;
    for (let i = 0; i < 16 && (s.state().encounter || attackable()); i++) if (!await play((e) => e.group === 'combat' && e.play.selection.kind === 'attack')) break;
    for (let i = 0; i < 6 && !entries().some((e) => e.id.startsWith('guild:turnin')); i++) if (!await play((e) => e.group === 'quest' || (e.play?.selection?.kind === 'go' && /guild/i.test(e.label)))) break;
    await play((e) => e.id.startsWith('guild:turnin'));
    // the walk back and forth once more (the U38 pattern: back to the hall for the next contract)
    await play((e) => e.play?.selection?.kind === 'go' && /^Go to Glassmere$/.test(e.label));
    await play((e) => e.play?.selection?.kind === 'go' && /guild/i.test(e.label));
    const byRole = {};
    for (const t of turns) for (const [k, v] of Object.entries(t.calls)) byRole[k] = (byRole[k] || 0) + v;
    const calls = Object.values(byRole).reduce((a, b) => a + b, 0);
    const waitS = Object.entries(byRole).reduce((n, [k, v]) => n + v * (MED[k] || 3000), 0) / 1000;
    return { inputs: turns.length, model_calls: calls, calls_by_role: byRole, told_turns: turns.filter((t) => t.action === 'narrated').length,
        simulated_model_wait_s: round(waitS), engine_ms_median: median(turns.map((t) => t.engine_ms)), saves_per_input: 1,
        save_bytes_last: saves.at(-1)?.bytes, save_ms_median: round(median(saves.map((x) => x.ms)), 2), turns, state: s.state() };
}
const before = await route({ settings: { travelNarration: 'always' }, stage: false });
const after = await route({ settings: { travelNarration: 'visited' }, stage: true });
const offline = await route({ settings: { travelNarration: 'visited' }, stage: true, offline: true });

// ------------------------------------------------------------------------------------------------ C. save cost by size
function saveCost(chat) {
    const ms = [];
    let bytes = 0;
    for (let i = 0; i < 5; i++) { const t0 = performance.now(); const j = JSON.stringify(structuredClone({ format: 'avereth-session', version: 1, meta: {}, chat })); ms.push(performance.now() - t0); bytes = j.length; }
    return { messages: chat.length, bytes, ms_median: round(median(ms), 2) };
}
async function longCampaign(n) {
    const s = createSession({ content, gateway: offlineGateway(), narrator, stageActive: () => true });
    await s.start({ town: 'Glassmere', seed: 9 });
    await s.submit('Warrior'); await s.submit('Bell Ward: Heavy Slash + Guard');
    const t0 = performance.now();
    for (let i = 0; i < n; i++) {
        const e = catalog(s.state(), s.content, { offline: true }).find((x) => !x.disabled && x.play?.selection?.kind === 'go' && (i % 2 ? /^Go to Glassmere$/ : /guild/i).test(x.label));
        if (!e) break;
        const x = inputFor(e, s.state(), s.content, s.chat);
        await s.submit(x.text, { actionInput: x.actionInput });
        await s.idle();
    }
    const per = (performance.now() - t0) / n;
    const f0 = performance.now(); foldChat(s.chat); const fold = performance.now() - f0;
    return { turns: n, turn_ms_mean: round(per), full_fold_ms: round(fold), save: saveCost(s.chat) };
}
const long = await longCampaign(Number(process.env.PERF_LONG || 200));

const report = {
    when: new Date().toISOString(), node: process.version,
    route: { before: { ...before, turns: undefined, state: undefined }, after: { ...after, turns: undefined, state: undefined }, offline: { ...offline, turns: undefined, state: undefined },
        same_outcome: before.state.entities.pc.sheet.level === after.state.entities.pc.sheet.level && before.state.entities.pc.sheet.gold === after.state.entities.pc.sheet.gold },
    route_turns: { before: before.turns, after: after.turns },
    u38: u38report,
    saves: { u38: saveCost(u38chat), long },
};
const out = process.argv.includes('--json') ? process.argv[process.argv.indexOf('--json') + 1] : null;
if (out) fs.writeFileSync(out, JSON.stringify(report, null, 2));
const r = report.route;
console.log(`Route (${r.before.inputs} GUI inputs, same outcome: ${r.same_outcome})`);
for (const k of ['before', 'after', 'offline']) console.log(`  ${k.padEnd(8)} model calls ${String(r[k].model_calls).padStart(3)} ${JSON.stringify(r[k].calls_by_role)} · told ${r[k].told_turns} · simulated model wait ${r[k].simulated_model_wait_s} s · engine median ${r[k].engine_ms_median} ms · save ${r[k].save_bytes_last} B in ${r[k].save_ms_median} ms`);
console.log(`U38: ${u38report.hud_walks} HUD walks, ${u38report.walks_to_visited_places} to places he had stood at (${u38report.model_seconds_of_those} s of ${u38report.model_seconds_of_all_told_walks} s narrator+extractor for walks)`);
console.log(`Saves: U38 ${report.saves.u38.messages} msgs ${report.saves.u38.bytes} B ${report.saves.u38.ms_median} ms · long ${long.turns} turns ${long.save.bytes} B ${long.save.ms_median} ms, turn ${long.turn_ms_mean} ms, fold ${long.full_fold_ms} ms`);
