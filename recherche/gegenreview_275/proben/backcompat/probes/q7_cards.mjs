// The turn cards .275 shows under the stored turns of an older chat (records untouched), as index.js builds them.
import { ROOTS, mod, productContent, fixtures } from './lib.mjs';
const root = ROOTS.p275;
const proj = await mod(root, 'src/ui/projection.js'), tc = await mod(root, 'src/ui/model/turn_changes.js'), card = await mod(root, 'src/ui/view/turncard.js');
const content = await productContent(root);
const [name, n = '4'] = process.argv.slice(2);
const chat = fixtures()[name].chat;
const p = proj.createProjection({ verify: true });
const pairs = card.turnPairs(chat);
const models = p.turns(chat, pairs, (before, after, u, r) => tc.turnChanges(before, after, chat[u].extra?.avereth || null, chat[r].extra?.avereth || null, content));
console.log(`${name}: ${chat.length} messages, cards due for ${pairs.length} turns (the last ${card.TURN_CARDS}); with content: ${pairs.filter(([, r]) => card.turnCardHtml(models.get(r))).length}`);
for (const [u, r] of pairs.slice(-Number(n))) {
    const m = models.get(r);
    console.log(`\n[${u}→${r}] build ${chat[u].extra.avereth.build} :: ${String(chat[u].mes).replace(/\s+/g, ' ').slice(0, 90)}`);
    if (!m) { console.log('   (no model)'); continue; }
    for (const i of m.items) console.log(`   ${i.group.padEnd(6)} ${i.tone.padEnd(5)} ${i.text}`);
    for (const d of m.details) console.log(`   detail: ${d}`);
    if (!m.items.length) console.log('   (nothing to show: no card)');
}
