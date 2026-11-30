// Q4b: the planner request of a free-text message with and without a typed selection (mixed mode "hud_free").
// Usage: node q4b_mixed.mjs <p270|p275> <out.json>
import fs from 'node:fs';
import { ROOTS, mod, productContent, fixtures } from './lib.mjs';
const [build, outFile] = process.argv.slice(2);
const root = ROOTS[build];
const host = await mod(root, 'src/host.js'), runtime = await mod(root, 'src/v4/runtime.js'), ai = await mod(root, 'src/action_input.js');
const content = await productContent(root);
const fx = fixtures();
const out = {};
async function turn(name, chat0, mes, { selection = null, mode = 'hud_free', answer }) {
    const chat = structuredClone(chat0);
    const msg = { mes, is_user: true, is_system: false, extra: {} };
    if (selection) msg.extra.avereth_action_input = { v: 1, id: 'in-1', revision: 1, base_revision: ai.actionPrefix(chat), encounter: null, mode, selection, text: mes, label: mes };
    chat.push(msg);
    const calls = [];
    let r, threw = null;
    try { r = await runtime.prepareGenerationAsync(chat, content, { type: 'normal', settings: { planner: true, budget: 1400, rulesBudget: 800, recentTurns: 4 }, llm: async (c) => { calls.push({ purpose: c.purpose, messages: c.messages }); if (c.purpose !== 'plan') throw new Error('unscripted ' + c.purpose); return answer; } }); } catch (e) { threw = String(e.message); }
    const rec = host.rec(msg), o = rec?.events?.findLast?.((e) => e.t === 'outcome.recorded')?.d.outcome;
    out[name] = { action: r?.action || null, notice: r?.notice || null, threw, error: rec?.action_error || null, requests: calls, resolutions: (o?.resolutions || []).map((x) => [x.seq, x.type, x.status, x.reason || null]),
        commands: rec?.events?.find((e) => e.t === 'cmd.interpreted')?.d.commands || null, context: r?.context ? (typeof r.context === 'string' ? r.context : r.context.text) : null };
}
const HALL = 'loc.alderwatch.guild_hall';
const u20 = fx.user20.chat, hall = fx.s02_gildenbrett.chat;
const T = 'I walk out, glancing over my shoulder.';
// 1 free text alone
await turn('u20 free', u20, T, { answer: '{"commands":[]}' });
// 2 an old selection kind in mixed mode, in a state where it exists on both builds: quest.accept of a listed contract at the hall
const sHall = host.foldChat(hall).state;
const listed = Object.values(sHall.quests || {}).find((q) => q.status === 'listed' || q.status === 'offered');
out.meta = { listed: listed?.id || null };
if (listed) await turn('hall quest.accept (old kind, hud_free)', hall, 'I take that one, thanks.', { selection: { id: 'sel-1', kind: 'quest.accept', quest: listed.id }, answer: JSON.stringify({ commands: [{ seq: 1, type: 'quest.accept', quest: listed.id }], hud_binding: { id: 'sel-1', decision: 'use', seqs: [1] } }) });
await turn('hall free', hall, 'I take that one, thanks.', { answer: '{"commands":[]}' });
if (build === 'p275') {
    // 3 the travel choice in mixed mode: the planner even tries to add a stealth manner and a gate; the host's command stands
    await turn('u20 go (hud_free)', u20, T, { selection: { id: 'sel-1', kind: 'go', move: 'go', to: HALL, label: "Hinaus und weiter: Adventurers' Guild hall, Alderwatch" },
        answer: JSON.stringify({ commands: [{ seq: 1, type: 'go', to: HALL, manner: { kind: 'stealth', scope: 'action' } }], hud_binding: { id: 'sel-1', decision: 'use', seqs: [1] } }) });
    // 4 a new kind of E6 in mixed mode: no sentence of its own
    await turn('hall board.read (hud_free)', hall, 'I look over the postings again.', { selection: { id: 'sel-1', kind: 'board.read' }, answer: JSON.stringify({ commands: [{ seq: 1, type: 'board.read', rank: null }], hud_binding: { id: 'sel-1', decision: 'use', seqs: [1] } }) });
    await turn('hall free 2', hall, 'I look over the postings again.', { answer: '{"commands":[]}' });
}
fs.writeFileSync(outFile, JSON.stringify(out));
for (const [k, v] of Object.entries(out)) if (v.requests) console.log(`${build} ${k}: ${v.action}${v.error ? ' REFUSED ' + v.error : ''}${v.threw ? ' THREW ' + v.threw : ''} · requests ${v.requests.map((c) => `${c.purpose}[${c.messages.map((m) => m.content.length).join(',')}]`).join(' ')} · ${JSON.stringify(v.resolutions)}`);
