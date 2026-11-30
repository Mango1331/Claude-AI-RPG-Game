// Q8: the payment card: #pay as one atomic command; what happens to an open card when another control is used first
import { load, scenarios, scripted } from './lib.mjs';
const root = process.argv[2] || process.cwd();
const { content, foldChat, rec, prepareGenerationAsync, processReplyAny, runExtraction } = await load(root);
let paymentsModel = null;
try { ({ paymentsModel } = await import(`${root}/src/ui/model/panes.js`)); } catch { /* .270 has no pane model */ }
const SC = scenarios('/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275/agents/typed-actions/engine');
const cards = (s) => (s.decisions || []).filter((d) => d.kind === 'payment').map((d) => `${d.id}:${d.state}:${d.amount_cp}cp:turn${d.turn}`).join(',') || '-';
async function withCard() {
    const chat = structuredClone(SC.s07_kampf.chat.slice(0, 25)), s = foldChat(chat).state;
    const seller = s.scene.present.find((id) => id !== 'pc' && s.entities[id]?.kind === 'npc' && s.entities[id]?.name);
    const name = s.entities[seller].name, m = `I leave five copper on the counter for ${name}.`;
    chat.push({ mes: m, is_user: true, is_system: false, extra: {} });
    await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([{ purpose: 'plan', content: JSON.stringify({ commands: [{ seq: 1, type: 'pay', to: seller, amount_cp: 5, for: null, money: { quote: 'five copper', currency_quote: null }, recipient_quote: name, quote: m }] }) }], [], { strict: false }) });
    chat.push({ mes: `${name} looks at the coins.`, is_user: false, is_system: false, extra: {} });
    const i = chat.length - 1;
    if (processReplyAny(chat, i, content, {})?.extract) await runExtraction(chat, i, content, scripted([{ purpose: 'extract', content: JSON.stringify({ scene: 'here', expected: {}, deltas: [], memory: null }) }], [], { strict: false }));
    return chat;
}
const base = await withCard();
const s0 = foldChat(base).state;
const id = s0.decisions.find((d) => d.kind === 'payment')?.id;
console.log(`build root ${root.split('/').slice(-1)[0]}: card ${cards(s0)} | turn ${s0.turn} coin ${s0.entities.pc.sheet.coin_cp}${paymentsModel ? ' | pane shows ' + paymentsModel(s0, content).length : ''}`);
const sys = async (chat, text) => { chat.push({ mes: text, is_user: true, is_system: false, extra: {} }); const calls = []; const r = await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([], calls, { strict: false }) }); if (r.action === 'panels') chat.push({ mes: r.panels.join('\n'), is_user: false, is_system: true, extra: {} }); return { r, calls }; };
for (const first of [null, '#status', '#assign INT 1', '#equip item.small_pouch', '#rest 30', '#use obj.t23.trail_ration', '#unequip weapon', '#drop obj.t23.trail_ration', `#pay ${id}`]) {
    const chat = structuredClone(base);
    let note = '';
    if (first) { const t = await sys(chat, first); const s = foldChat(chat).state; note = `after "${first}": action=${t.r.action} turn ${s.turn} card ${cards(s)}${paymentsModel ? ' pane=' + paymentsModel(s, content).length : ''} | ${String(t.r.panels?.[0] || '').replace(/\n/g, ' ').slice(0, 110)}`; }
    const t2 = await sys(chat, `#pay ${id}`);
    const s2 = foldChat(chat).state;
    console.log(`  ${note || 'directly'}\n     then #pay: coin ${s0.entities.pc.sheet.coin_cp}->${s2.entities.pc.sheet.coin_cp} card ${cards(s2)} calls=[${t2.calls}] | ${String(t2.r.panels?.[0] || t2.r.notice || '').replace(/\n/g, ' ').slice(0, 200)}`);
}
