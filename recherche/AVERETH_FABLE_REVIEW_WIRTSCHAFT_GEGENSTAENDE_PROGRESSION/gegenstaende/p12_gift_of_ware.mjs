// A seller GIVES Alaric a thing of a kind he also has on open offer ("on the house"). State: recorded run batch26 (open offer offer.t332.25: the smith's "belt", 1 cp).
import { fixture, loadProductContent, say, reply, st, resolutions, itemEvents, rejected } from './lib.mjs';
const content = await loadProductContent();
const f = fixture('batch26_gear_alias.json.gz');
for (const [title, name] of [['a thing named like his open ware', 'belt'], ['control: a thing he does not offer', 'whetstone']]) {
    const chat = structuredClone(f.prefix);
    const a = await say(chat, content, 'Thank you for the fitting.', []);
    const r = await reply(chat, content, `"Here. No charge." The smith takes a spare ${name} from the peg and presses it into Alaric's hand as a gift.`, { expected: {}, deltas: [
        { seq: 1, type: 'object.new', name, kind: 'item', qty: 1, unit: null, holder: 'npc.npcalderwatch_smith', for_quest: null, in: null, effect: null, equipment: null, teaches: null },
        { seq: 2, type: 'object.move', object: { new: name }, qty: null, to: 'pc' },
    ] });
    console.log(`\n=== ${title}: "${name}"`); console.log('booked:', itemEvents(r.record)); console.log('refused:', rejected(r.record));
    const o = Object.values(st(chat).objects).find(x => x.name === name);
    console.log('holder now:', JSON.stringify(o?.holder), '| coin', st(chat).entities.pc.sheet.coin_cp);
}
