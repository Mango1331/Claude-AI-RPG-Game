import { content, HALL, QUEST, upTo, player, plan, rec } from './lib.mjs';
const BONE = 'obj.loot.restless_skeleton.bone.f', CLERK = 'npc.counter_woman';
for (const step of [
    { seq: 2, type: 'give', object: BONE, qty: 1, to: CLERK, quote: 'give the clerk a bone' },
    { seq: 2, type: 'pay', to: CLERK, amount_cp: 10, for: 'a drink', money: null, recipient_quote: null, quote: 'pay the clerk 10 copper' },
    { seq: 2, type: 'sell', object: BONE, qty: 5, to: CLERK, min_cp: null, price_evidence: null, quote: 'sell the bones' },
    { seq: 2, type: 'party', act: 'invite', who: CLERK, quote: 'ask the clerk to join me' },
]) {
    const chat = upTo(49);
    const cmds = [{ seq: 1, type: 'go', to: HALL, quote: 'make my way back to the guild hall' }, step];
    const r = await player(chat, 49, cmds.map((c) => c.quote).join(', then '), plan(cmds));
    const record = rec(chat[49]);
    console.log(step.type, JSON.stringify(record).slice(0, 1200));
}
