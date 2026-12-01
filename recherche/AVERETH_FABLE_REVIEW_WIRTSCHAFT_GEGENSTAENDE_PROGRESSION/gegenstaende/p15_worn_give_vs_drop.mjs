// The weapon he wields (catalog id item.obj.…): laid down, handed over, offered for sale. State: recorded run batch26.
import { fixture, loadProductContent, say, st, resolutions, itemEvents } from './lib.mjs';
const content = await loadProductContent();
const f = fixture('batch26_gear_alias.json.gz');
const W = 'item.obj.t331.fine_f_rank_longsword';
for (const [text, cmd] of [
    ['I lay my sword on the anvil.', { type: 'drop', object: W, qty: null }],
    ['I hand the smith my sword so he can put an edge on it.', { type: 'give', object: W, qty: null, to: 'npc.npcalderwatch_smith' }],
    ['I offer the smith my sword for sale.', { type: 'sell', object: W, to: 'npc.npcalderwatch_smith', qty: null, min_cp: null, price_evidence: null }],
    ['I put my sword away in my pack.', { type: 'unequip', object: W }],
]) {
    const chat = structuredClone(f.prefix);
    const a = await say(chat, content, text, [cmd]);
    console.log(`${cmd.type.padEnd(8)} -> ${resolutions(a.record).join(' | ')}`);
    console.log('           events:', itemEvents(a.record).map(x => x.slice(0, 110)).join(' ; ') || 'none');
}
