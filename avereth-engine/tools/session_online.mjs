#!/usr/bin/env node
// Online check of the standalone host (GameSession) against a real model. PAID: every turn calls the endpoint.
//
//   node tools/session_online.mjs --endpoint http://127.0.0.1:8598/v1/chat/completions --out <dir> [--model z-ai/glm-5.3-flash]
//        [--reasoning low] [--seed 5] [--town Glassmere] [--only after|before]
//
// There is no default endpoint and no key handling: point it at a metering proxy (or the local server's /api/llm) that
// adds the key and enforces a budget. The route is the one of tools/session_perf.mjs (guild hall -> register -> accept a
// hunt -> travel -> search -> fight -> back -> turn in -> walk back and forth), played twice:
//   after:  the standalone defaults (travelNarration 'visited', local fight rounds), plus free text, talk, "Narrate
//           again", a stopped narration, a rewind and a save -> load round trip
//   before: as the SillyTavern host plays the same GUI route today (every walk told, every GUI round told)
// Written to <dir>: <run>.chat.jsonl (the transcript), <run>.turns.json (per input: action, calls by role, times,
// notices), summary.json.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadContentPack } from '../src/content.js';
import { createSession, stateFingerprint } from '../src/session/session.js';
import { openAiGateway } from '../src/session/gateway.js';
import { catalog, inputFor } from '../src/ui/model/action_catalog.js';
import { rec } from '../src/host.js';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const arg = (k, d = null) => { const i = process.argv.indexOf(k); return i > 0 ? process.argv[i + 1] : d; };
const endpoint = arg('--endpoint');
if (!endpoint) { console.error('--endpoint is required (a metering proxy or the local server); this tool makes paid calls'); process.exit(2); }
const OUT = path.resolve(arg('--out', 'online_out'));
const MODEL = arg('--model', 'z-ai/glm-5.3-flash');
const REASONING = arg('--reasoning', 'low');
const SEED = Number(arg('--seed', 5));
const TOWN = arg('--town', 'Glassmere');
const ONLY = arg('--only');
fs.mkdirSync(OUT, { recursive: true });

const read = (rel) => fs.readFileSync(path.join(ROOT, rel), 'utf8');
const content = await loadContentPack((name) => JSON.parse(read(`content/${name}`)));
const narrator = { preset: JSON.parse(read('presets/Avereth Narrator V4.json')), contract: read('content/narrator/Avereth_Narrator_Contract_v4.txt'), lorebook: JSON.parse(read('lorebook/Avereth_World_Lore_v0.15.json')) };
const gateway = () => openAiGateway({ endpoint, models: { default: MODEL }, extraBody: REASONING ? { reasoning: { effort: REASONING } } : {} });
const median = (xs) => { const a = xs.filter(Number.isFinite).sort((x, y) => x - y); return a.length ? a[Math.floor(a.length / 2)] : null; };
const sum = (xs) => xs.filter(Number.isFinite).reduce((a, b) => a + b, 0);

async function play({ name, settings, stage, extras }) {
    const s = createSession({ content, gateway: gateway(), narrator, settings, stageActive: () => stage });
    const notices = [], errors = [];
    s.on('notice', (n) => { if (!n.dismissed) notices.push({ at: s.chat.length, kind: n.kind, text: n.text }); });
    s.on('error', (e) => errors.push({ at: s.chat.length, message: e.message }));
    const turns = [];
    const step = async (label, fn) => {
        const n0 = notices.length, t0 = performance.now(), k = s.telemetry.length;
        let result = null, error = null;
        try { result = await fn(); await s.idle(); } catch (e) { error = String(e?.stack || e); }
        const t = s.telemetry.slice(k);
        const last = t.at(-1) || {};
        const player = [...s.chat].reverse().find((m) => m.is_user);
        const reply = Number.isInteger(last.reply) ? s.chat[last.reply] : null;
        const ex = reply ? rec(reply)?.extraction : null;
        const row = {
            step: label, action: last.action ?? result?.action ?? null, wall_ms: Math.round(performance.now() - t0),
            resolved_ms: last.resolved ?? null, first_text_ms: last.first_text_ms ?? null, narration_ms: last.narration_ms ?? null,
            calls_by_role: t.reduce((o, x) => { for (const [r, v] of Object.entries(x.calls_by_role || {})) o[r] = (o[r] || 0) + v; return o; }, {}),
            prompt_chars: last.prompt_chars ?? null, prefix_reused: last.prefix_reused ?? null, usage: last.usage ?? null,
            travel_told: rec(player)?.travel_told ?? null, at: s.state().scene?.at ?? null,
            extraction: ex ? {
                status: ex.status ?? null, ms: ex.ms ?? null, deltas: Number.isFinite(ex.deltas) ? ex.deltas : null, rejected: rec(reply)?.rejected?.length ?? 0,
                partial: !!ex.partial, emergency: !!ex.emergency, error: ex.error ?? null,
                calls: (ex.llm || []).map((c) => `${c.purpose}:${c.finish}:${c.completion}/${c.reasoning}`),
            } : null,
            reply_chars: reply ? String(reply.mes || '').length : null,
            notices: notices.slice(n0).map((x) => `${x.kind}: ${x.text}`.slice(0, 240)), error,
        };
        turns.push(row);
        console.log(`[${name}] ${label.padEnd(34).slice(0, 34)} ${String(row.action).padEnd(16)} ${String(row.wall_ms).padStart(6)} ms ${JSON.stringify(row.calls_by_role)}${row.travel_told ? ' travel=' + row.travel_told : ''}${row.notices.length ? ' !' + row.notices.join(' | ').slice(0, 160) : ''}${error ? ' ERROR ' + error.slice(0, 200) : ''}`);
        return row;
    };
    const entries = () => catalog(s.state(), s.content, { offline: false });
    const gui = (label, pred) => step(label, async () => {
        const e = entries().find((x) => !x.disabled && pred(x));
        if (!e) return { action: 'no_entry' };
        const x = inputFor(e, s.state(), s.content, s.chat);
        return s.submit(x.text, x.actionInput ? { actionInput: x.actionInput } : {});
    });
    const has = (pred) => entries().some((x) => !x.disabled && pred(x));
    const attackable = () => has((e) => e.group === 'combat' && e.play.selection.kind === 'attack');

    await step('start', () => s.start({ town: TOWN, seed: SEED }));
    await step('class Warrior', () => s.submit('Warrior'));
    await step('style', () => s.submit('Bell Ward: Heavy Slash + Guard'));
    if (extras) await step('free text: look around', () => s.submit('I look around the square and listen to what the people nearby are talking about.'));
    await gui('go guild hall', (e) => e.play?.selection?.kind === 'go' && /guild/i.test(e.label));
    await gui('register', (e) => e.id === 'guild:register');
    if (!has((e) => e.id.startsWith('guild:accept'))) await gui('board', (e) => e.id === 'guild:board');
    await gui('accept hunt', (e) => e.id.startsWith('guild:accept') && /hunt/i.test(e.label));
    for (let i = 0; i < 6 && !has((e) => e.group === 'hunt') && !attackable(); i++) if ((await gui(`quest step ${i + 1}`, (e) => e.group === 'quest')).action === 'no_entry') break;
    for (let i = 0; i < 5 && !attackable(); i++) if ((await gui(`hunt ${i + 1}`, (e) => e.group === 'hunt')).action === 'no_entry') break;
    for (let i = 0; i < 16 && (s.state().encounter || attackable()); i++) if ((await gui(`attack ${i + 1}`, (e) => e.group === 'combat' && e.play.selection.kind === 'attack')).action === 'no_entry') break;
    for (let i = 0; i < 6 && !has((e) => e.id.startsWith('guild:turnin')); i++) if ((await gui(`back ${i + 1}`, (e) => e.group === 'quest' || (e.play?.selection?.kind === 'go' && /guild/i.test(e.label)))).action === 'no_entry') break;
    await gui('turn in', (e) => e.id.startsWith('guild:turnin'));
    await gui('go town square', (e) => e.play?.selection?.kind === 'go' && new RegExp(`^Go to ${TOWN}$`).test(e.label));
    await gui('go guild hall again', (e) => e.play?.selection?.kind === 'go' && /guild/i.test(e.label));
    const extra = {};
    if (extras) {
        await step('free text: talk', () => s.submit('I ask the clerk at the desk whether there is other work for someone like me.'));
        await step('narrate again', () => s.renarrate());
        // stop a narration as soon as its first words arrive: the booked results stay, no reply is left behind
        const off = s.on('stream', () => { off(); s.stop(); });
        const stopped = await step('free text: stopped', () => s.submit('I take a seat on a bench and watch who comes and goes.'));
        off();
        extra.stop = { action: stopped.action, last_is_user_or_panel: !!(s.chat.at(-1)?.is_user || s.chat.at(-1)?.is_system), notices: stopped.notices };
        await step('free text: after stop', () => s.submit('I get up, stretch and walk over to the notice board.'));
        // rewind to before the last input, then play it again
        const lastUser = s.chat.map((m, i) => (m.is_user ? i : -1)).filter((i) => i >= 0).at(-1);
        await step('rewind', () => s.rewind(lastUser));
        extra.rewind = { length_after: s.chat.length, last_is_user: !!s.chat.at(-1)?.is_user };
        // save -> load into a fresh session: same fingerprint
        const snap = s.snapshot();
        const s2 = createSession({ content, gateway: gateway(), narrator, settings, stageActive: () => stage });
        const loaded = await s2.load(structuredClone(snap));
        extra.reload = { fingerprint_saved: snap.meta.fingerprint, fingerprint_loaded: stateFingerprint(s2.state()), same: snap.meta.fingerprint === stateFingerprint(s2.state()), warnings: loaded?.warnings ?? null, bytes: JSON.stringify(snap).length };
    }
    const st = s.state();
    fs.writeFileSync(path.join(OUT, `${name}.chat.jsonl`), s.chat.map((m) => JSON.stringify(m)).join('\n') + '\n');
    fs.writeFileSync(path.join(OUT, `${name}.turns.json`), JSON.stringify({ turns, notices, errors, extra }, null, 1));
    const byRole = {};
    for (const t of turns) for (const [k, v] of Object.entries(t.calls_by_role)) byRole[k] = (byRole[k] || 0) + v;
    const route = turns.filter((t) => !/^(start|class|style|free text|narrate again|rewind)/.test(t.step));
    return {
        name, inputs: turns.length, route_inputs: route.length, calls_by_role: byRole, calls: sum(Object.values(byRole)),
        route_calls: sum(route.flatMap((t) => Object.values(t.calls_by_role))), route_wall_s: Math.round(sum(route.map((t) => t.wall_ms)) / 100) / 10,
        told: turns.filter((t) => t.action === 'narrated').length, wall_s: Math.round(sum(turns.map((t) => t.wall_ms)) / 100) / 10,
        narrated_wall_ms_median: median(turns.filter((t) => t.action === 'narrated').map((t) => t.wall_ms)),
        first_text_ms_median: median(turns.map((t) => t.first_text_ms)), local_wall_ms_median: median(turns.filter((t) => t.action === 'receipt').map((t) => t.wall_ms)),
        errors: errors.length, notices: notices.map((n) => n.kind).reduce((o, k) => ((o[k] = (o[k] || 0) + 1), o), {}),
        world: worldTotals(turns),
        end: { at: st.scene?.at, level: st.entities.pc.sheet.level, gold: st.entities.pc.sheet.gold, xp: st.entities.pc.sheet.xp, quests: Object.keys(st.quests || {}).length },
        extra,
    };
}

/** World readings of the told turns; 'exhausted' = a structured call whose reasoning used the whole answer budget (the
 *  signature of a missing reasoning effort, BERICHT.md 5.7), which fails the run. */
function worldTotals(turns) {
    const ex = turns.map((t) => t.extraction).filter(Boolean);
    const calls = ex.flatMap((e) => e.calls);
    const exhausted = calls.filter((c) => { const [, finish, used] = c.split(':'); const [completion, reasoning] = used.split('/').map(Number); return finish === 'length' && reasoning >= completion * 0.98; }).length;
    return { read: ex.length, applied: ex.filter((e) => e.status === 'applied').length, failed: ex.filter((e) => e.status === 'failed').length, partial: ex.filter((e) => e.partial).length, emergency: ex.filter((e) => e.emergency).length, exhausted };
}

const out = { when: new Date().toISOString(), model: MODEL, reasoning: REASONING, seed: SEED, town: TOWN, runs: {} };
if (ONLY !== 'before') out.runs.after = await play({ name: 'after', settings: { travelNarration: 'visited' }, stage: true, extras: true });
if (ONLY !== 'after') out.runs.before = await play({ name: 'before', settings: { travelNarration: 'always' }, stage: false, extras: false });
fs.writeFileSync(path.join(OUT, 'summary.json'), JSON.stringify(out, null, 2));
console.log(JSON.stringify(out, null, 2));
if (Object.values(out.runs).some((r) => r.world.exhausted > 0)) { console.error('FAIL: a world reading spent its whole budget on reasoning (no reasoning effort reached the model?)'); process.exitCode = 1; }
