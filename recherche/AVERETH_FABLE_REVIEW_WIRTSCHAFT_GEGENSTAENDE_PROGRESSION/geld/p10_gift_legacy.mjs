// world.js:2175-2216: after `if (free) { giftFree(d, from); break; }` every later `free ? … : …` is dead. What the remaining
// (legacy private-quest) path does with the same report. NOTE: state = product fixture with meta.private_quests removed by
// hand (that is how a historical campaign is recognised, content.js:101).
import { hall, TAM, content, world, brief } from './lib.mjs';
const G = (seq, said) => ({ seq, type: 'coin.gift', from: TAM, cp: 5, why: 'thanks', said, repeat_of: null, phase: 'transferred', relation: 'independent', money: { quote: 'five copper', currency_quote: null } });
const prose = 'Tam presses five copper into his hand. "For the nest."';
for (const legacy of [false, true]) {
    const s = hall();
    if (legacy) delete s.meta.private_quests;
    const r = world(s, [G(1, 'Tam presses five copper into his hand.'), G(2, 'presses five copper into his hand')], prose);
    console.log(legacy ? '=== legacy path (private quests on)' : '=== free path (product default)');
    console.log(brief(r.events, ['coin.changed', 'transaction.completed', 'delta.rejected']).join('\n'));
    console.log('purse 200 ->', r.state.entities.pc.sheet.coin_cp, '| credits:', (r.state.credits || []).filter(c => c.gift).length);
}
