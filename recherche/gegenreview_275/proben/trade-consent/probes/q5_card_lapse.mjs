// Q5: which messages between the card and #pay let it lapse (system actions of E7 count as acting messages?).
import { load, scenarios, root } from './lib.mjs';
import { makeTurns } from './turn.mjs';
const rootName = process.argv[2] || 'p275';
const E = await load(rootName); const T = makeTurns(E); const SC = scenarios();
const { processReplyAny, runExtraction } = E.runtime;
async function card() {
    const c = structuredClone(SC.s07_kampf.chat.slice(0, 25)), m = 'I leave five copper on the counter for the merchant.';
    await T.planned(c, [{ seq: 1, type: 'pay', to: 'npc.npcstallholder', amount_cp: 5, for: null, money: { quote: 'five copper', currency_quote: null }, recipient_quote: 'the merchant', quote: m }], m);
    c.push({ mes: 'The merchant looks at the coins.', is_user: false, is_system: false, extra: {} });
    const i = c.length - 1; if (processReplyAny(c, i, E.content, {})?.extract) await runExtraction(c, i, E.content, T.scripted([{ purpose: 'extract', content: JSON.stringify({ scene: 'here', expected: {}, deltas: [], memory: null }) }]));
    return c;
}
const open = (c) => T.state(c).decisions.filter((d) => d.kind === 'payment').map((d) => d.id);
for (const cmd of ['#status', '#bag', '#equip item.small_pouch', '#use obj.t23.trail_ration', '#drop obj.t23.trail_ration', '#unequip weapon', '#rest 30', '#party wait npc.ossen', '#assign INT 1']) {
    const c = await card(); const id = open(c)[0], turn0 = T.state(c).turn;
    const r = await T.system(c, cmd, async ({ purpose }) => JSON.stringify({ commands: [] }));
    const s = T.state(c);
    const panel = (T.record(c)?.command?.panels || []).join(' ').replace(/\n/g, ' ⏎ ').slice(0, 90);
    c.push({ mes: 'panel', is_user: false, is_system: true, extra: {} });
    const p = await T.system(c, `#pay ${id}`);
    console.log(`${cmd.padEnd(28)} -> ${String(r.action || r.thrown).padEnd(8)} turn ${turn0}->${s.turn} card open after: ${open(s === T.state(c) ? c : c).length ? 'yes' : (s.decisions.some((d) => d.id === id) ? 'yes' : 'NO')} | then #pay: ${(T.record(c)?.command?.panels || []).join(' ').replace(/\n/g, ' ').slice(15, 95)} | [${panel}]`);
}
