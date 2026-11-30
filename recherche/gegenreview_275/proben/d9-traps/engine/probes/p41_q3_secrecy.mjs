// Question 3 (secrecy): the reply ends in part 3, SHORT of the trap room. Can the player tell a failed roll from a passed
// roll or from "no trap" on any surface: turn card (items AND details), System panel, HUD, #audit, #journal, #quests, #log,
// #map, the travel options of the next turn, the player message's own display?
import { content, FX, S4, S3, S2, S1, CATA, HALL, TOWN, VERGE, NEVER, SURE, QUEST, upTo, player, reply, plan, extract, outcomeOf, springs, lines, foldChat, scores, rec } from './lib.mjs';
import { turnChanges } from '../src/ui/model/turn_changes.js';
import { runCommands } from '../src/commands.js';
import { travelOptions } from '../src/v4/travel_options.js';
const KNIFE = 'obj.t48.antler_handled_knife', BONE = 'obj.loot.restless_skeleton.bone.f';
const thirds = {
    '(only the GO)': null,
    'quest.turn_in': { type: 'quest.turn_in', quest: QUEST, quote: 'turn the quest in' },
    'go verge': { type: 'go', to: VERGE, quote: 'walk on to the verge' },
    'buy max_cp': { type: 'buy', what: 'a healing potion', from: null, qty: 1, max_cp: 50, any_price: false, price_evidence: null, quote: 'buy a healing potion for at most 50 copper' },
    'give': { type: 'give', object: BONE, qty: 1, to: { new: 'the clerk' }, quote: 'give the clerk a bone' },
    'pay': { type: 'pay', to: { new: 'the clerk' }, amount_cp: 10, for: 'a drink', money: null, recipient_quote: null, quote: 'pay the clerk 10 copper' },
    'drop': { type: 'drop', object: KNIFE, qty: 1, quote: 'drop the knife' },
    'equip': { type: 'equip', object: KNIFE, slot: 'offhand', quote: 'equip the knife' },
    'activity rest': { type: 'activity', kind: 'rest', what: null, minutes: 60, until: null, quote: 'rest for an hour' },
    'board.read': { type: 'board.read', rank: null, quote: 'read the board' },
    'quest.accept': { type: 'quest.accept', quest: 'quest.slay_the_weirside_pike', quote: 'accept the pike contract' },
    'quest.abandon': { type: 'quest.abandon', quest: QUEST, quote: 'abandon the contract' },
    'intent.set': { type: 'intent.set', goal: 'find a smith', to: null, quote: 'I will find a smith later' },
    'party invite': { type: 'party', act: 'invite', who: { new: 'the clerk' }, quote: 'ask the clerk to join me' },
    'journey.continue': { type: 'journey.continue', quote: 'continue my journey' },
    'guild.promote': { type: 'guild.promote', quote: 'ask for promotion' },
};
const strip = (html) => String(html || '').replace(/<\/div>|<br>|<\/summary>|<\/li>|<\/tr>/g, '\n').replace(/<[^>]+>/g, '').split('\n').map((l) => l.trim()).filter(Boolean);
async function surface(variant, third) {
    const run = async () => {
        const chat = upTo(50);
        if (variant === 'none') { const r = chat[30].extra.avereth; r.events = r.events.filter((e) => !(e.t === 'feature.set' && e.d.feature.id === 'feat.1')); }
        const cmds = [{ seq: 1, type: 'go', to: HALL, quote: 'make my way back to the guild hall' }, ...(third ? [{ seq: 2, ...third }] : [])];
        await player(chat, 49, cmds.map((c) => c.quote).join(', then '), plan(cmds));
        const o = outcomeOf(chat, 49);
        const PROSE = 'He climbs back through the dark to part 3 of the level and stops to listen.';
        const expected = { 1: { arrived: false, at: S3, with: null } };
        await reply(chat, 50, PROSE, extract({ expected, deltas: [{ seq: 1, type: 'arrive', at: S3, with: null, forced_by: null }] }));
        const before = foldChat(chat, 49).state, after = foldChat(chat).state;
        const card = turnChanges(before, after, rec(chat[49]), rec(chat[50]), content);
        const cmd = (t) => runCommands(after, content, t).panels.join('\n').split('\n');
        const opts = travelOptions(after, content);
        return {
            springs: springs(o).map((k) => k.success), trapHidden: after.features['feat.1']?.hidden ?? null,
            'card.items': card.items.map((i) => `${i.tone}|${i.text}`), 'card.details': card.details,
            'panel(shown)': strip(String(chat[50].extra?.display_text || '').split(PROSE.slice(0, 20))[0]),
            'hud': strip(rec(chat[50]).hud),
            'playerMsg.display': strip(chat[49].extra?.display_text || ''),
            '#audit': cmd('#audit').map((l) => l.replace(/draws \d+/, 'draws N')), '#audit.draws': cmd('#audit').filter((l) => /draws/.test(l)),
            '#journal': cmd('#journal'), '#quests': cmd('#quests'), '#log': cmd('#log'), '#map': cmd('#map'), '#bag': cmd('#bag'),
            'travel': opts.options.map((x) => `${x.key}|${x.label}|${x.disabled || ''}|${(x.tags || []).join(',')}`),
            'clock': [after.clock.minute], 'hp': [after.entities.pc.sheet.hp],
        };
    };
    return variant === 'fail' ? scores({ moderate: NEVER }, run) : variant === 'pass' ? scores({ moderate: SURE }, run) : run();
}
const diff = (a, b) => { const x = JSON.stringify(a), y = JSON.stringify(b); return x === y ? null : { a: (a || []).filter((l) => !(b || []).includes(l)), b: (b || []).filter((l) => !(a || []).includes(l)) }; };
for (const [name, third] of Object.entries(thirds)) {
    const [fail, pass, none] = [await surface('fail', third), await surface('pass', third), await surface('none', third)];
    const out = [];
    for (const k of Object.keys(fail)) {
        if (k === 'springs' || k === 'trapHidden') continue;
        const fp = diff(fail[k], pass[k]), pn = diff(pass[k], none[k]);
        if (fp) out.push(`   ${k}: FAIL≠PASS  fail-only=${JSON.stringify(fp.a).slice(0, 330)} pass-only=${JSON.stringify(fp.b).slice(0, 330)}`);
        if (pn) out.push(`   ${k}: PASS≠NONE  pass-only=${JSON.stringify(pn.a).slice(0, 330)} none-only=${JSON.stringify(pn.b).slice(0, 330)}`);
    }
    console.log(`${name.padEnd(18)} springs fail/pass/none=${JSON.stringify([fail.springs, pass.springs, none.springs])} trapHidden(fail)=${fail.trapHidden} → ${out.length ? 'DIFFERENCES' : 'identical on all surfaces'}`);
    for (const l of out) console.log(l);
}
