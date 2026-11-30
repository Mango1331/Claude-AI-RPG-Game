// Question 3 (GPR2): with the trap's roll FAILED (fixed stop in part 2), which later steps of the message are refused and
// is anything of them booked before narration? Compared with the same message with the roll PASSED.
import { content, FX, S4, S3, S2, S1, CATA, HALL, TOWN, VERGE, NEVER, SURE, QUEST, upTo, player, plan, outcomeOf, springs, lines, foldChat, scores, rec } from './lib.mjs';
const KNIFE = 'obj.t48.antler_handled_knife', BONE = 'obj.loot.restless_skeleton.bone.f', CLERK = 'npc.counter_woman';
const GO = (seq = 1) => ({ seq, type: 'go', to: HALL, quote: 'make my way back to the guild hall' });
const later = {
    'quest.turn_in': [{ type: 'quest.turn_in', quest: QUEST, quote: 'turn the quest in' }],
    'go verge': [{ type: 'go', to: VERGE, quote: 'walk on to the verge' }],
    'buy max_cp': [{ type: 'buy', what: 'a healing potion', from: null, qty: 1, max_cp: 50, any_price: false, price_evidence: null, quote: 'buy a healing potion for at most 50 copper' }],
    'give': [{ type: 'give', object: BONE, qty: 1, to: { new: 'the clerk' }, quote: 'give the clerk a bone' }],
    'pay': [{ type: 'pay', to: { new: 'the clerk' }, amount_cp: 10, for: 'a drink', money: null, recipient_quote: null, quote: 'pay the clerk 10 copper' }],
    'sell': [{ type: 'sell', object: BONE, qty: 5, to: null, min_cp: null, price_evidence: null, quote: 'sell the bones' }],
    'drop': [{ type: 'drop', object: KNIFE, qty: 1, quote: 'drop the knife' }],
    'use': [{ type: 'use', object: KNIFE, qty: 1, quote: 'use the knife' }],
    'equip': [{ type: 'equip', object: KNIFE, slot: 'offhand', quote: 'equip the knife' }],
    'activity rest': [{ type: 'activity', kind: 'rest', what: null, minutes: 60, until: null, quote: 'rest for an hour' }],
    'activity search': [{ type: 'activity', kind: 'search', what: 'the notice board', minutes: null, until: null, quote: 'look over the notice board' }],
    'board.read': [{ type: 'board.read', rank: null, quote: 'read the board' }],
    'quest.accept': [{ type: 'quest.accept', quest: 'quest.slay_the_weirside_pike', quote: 'accept the pike contract' }],
    'quest.abandon': [{ type: 'quest.abandon', quest: QUEST, quote: 'abandon the contract' }],
    'intent.set': [{ type: 'intent.set', goal: 'find a smith', to: null, quote: 'I will find a smith later' }],
    'party invite': [{ type: 'party', act: 'invite', who: { new: 'the clerk' }, quote: 'ask the clerk to join me' }],
    'journey.continue': [{ type: 'journey.continue', quote: 'continue my journey' }],
    'guild.promote': [{ type: 'guild.promote', quote: 'ask for promotion' }],
};
const BOOKKEEPING = new Set(['turn.begun', 'cmd.interpreted', 'cmd.resolved', 'outcome.recorded']);
async function run(name, steps, fail) {
    const chat = upTo(49);
    const cmds = [GO(1), ...steps.map((c, i) => ({ seq: i + 2, ...c }))];
    const mes = cmds.map((c) => c.quote).join(', then ');
    let out = null;
    await scores({ moderate: fail ? NEVER : SURE }, async () => {
        const r = await player(chat, 49, mes, plan(cmds));
        const o = outcomeOf(chat, 49);
        if (!o) { out = { error: JSON.stringify(r).slice(0, 300) }; return; }
        const booked = rec(chat[49]).events.filter((e) => !BOOKKEEPING.has(e.t)).map((e) => e.t + (e.t === 'intent.set' ? `(${e.d.intent.goal})` : e.t === 'decision.opened' ? `(${e.d.decision.kind})` : ''));
        out = { res: o.resolutions.slice(1).map((r) => `${r.type}:${r.status}${r.reason ? `(${r.reason})` : ''}${r.condition ? `[${r.condition}]` : ''}`), conds: (o.conditionals || []).filter((k) => k.kind !== 'spring').map((k) => k.kind), booked, expected: o.expected_keys, stop: o.auth.gos[0]?.stop?.split('.').at(-1), gos: o.auth.gos.length, lines: lines(o) };
    });
    return out;
}
for (const [name, steps] of Object.entries(later)) {
    const f = await run(name, steps, true), p = await run(name, steps, false);
    if (f.error || p.error) { console.log(`${name.padEnd(18)} ERROR fail=${f.error} pass=${p.error}`); continue; }
    console.log(`${name.padEnd(18)} FAIL: ${f.res.join(' ')} conds=${JSON.stringify(f.conds)} booked=${JSON.stringify(f.booked)} gos=${f.gos}`);
    console.log(`${''.padEnd(18)} PASS: ${p.res.join(' ')} conds=${JSON.stringify(p.conds)} booked=${JSON.stringify(p.booked)} gos=${p.gos}`);
}
// a step BEFORE the GO in sequence
console.log('\n# steps before the GO');
for (const fail of [true, false]) {
    const chat = upTo(49);
    const cmds = [{ seq: 1, type: 'drop', object: KNIFE, qty: 1, quote: 'drop the knife' }, { seq: 2, type: 'go', to: HALL, quote: 'make my way back to the guild hall' }, { seq: 3, type: 'quest.turn_in', quest: QUEST, quote: 'turn the quest in' }];
    await scores({ moderate: fail ? NEVER : SURE }, async () => {
        await player(chat, 49, cmds.map((c) => c.quote).join(', then '), plan(cmds));
        const o = outcomeOf(chat, 49);
        console.log(fail ? 'FAIL' : 'PASS', o.resolutions.map((r) => `${r.seq}.${r.type}:${r.status}${r.reason ? `(${r.reason})` : ''}`).join(' '), 'booked', rec(chat[49]).events.filter((e) => !BOOKKEEPING.has(e.t)).map((e) => e.t).join(','));
    });
}
