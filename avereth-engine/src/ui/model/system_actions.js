// E7 (UI masterplan §6.6, F2, GPR5): a system action in plain German: before sending, the very handler on a private copy
// (src/v4/commands.js previewCommand) says whether it would do anything, so a refusal is shown at once and no turn is
// spent on it; after the turn the turn card reads the booked resolution the same way. Display only.
import { previewCommand } from '../../v4/commands.js';
import { adminBlocked } from '../../v4/native_actions.js';

export const VERB = { take: 'Not picked up', drop: 'Not dropped', use: 'Not used', equip: 'Not equipped', unequip: 'Not unequipped', give: 'Handover failed' };
const REASON = {
    'unknown object': 'No longer here.',
    'he holds it already': 'Already in your pack.',
    'someone holds it': 'Someone else has it.',
    'it is not here': 'No longer here.',
    'shut in': 'Inside a locked container.',
    'for sale': 'For sale. Buy it instead.',
    'invalid coin quantity': 'Not enough coins here.',
    'he does not hold it': 'You are not carrying that.',
    'no effect': 'No effect right now.',
    'in a fight': 'Use combat controls in battle.',
    'an attack item': 'Use this attack item in combat.',
    stone: 'This stone teaches no skill.',
    'passive stone': 'This stone awakens no power.',
    'ordinary merchandise': 'No equipment stats.',
    'no gear values': 'No equipment stats.',
    rank: 'Rank too low.',
    'wrong equipment slot': 'Wrong slot.',
    'not equipped': 'That item is not equipped.',
    'nobody to give it to': 'That person is not here.',
};
/** .276 (review C4): why the silent path is closed with a foe at hand, and what is open instead. */
export const FOES = 'Enemies nearby. Use chat or combat controls.';
/** The German reason of a refused handler result (its reason code; else a neutral sentence). */
export const refusalText = (r) => REASON[r?.reason] || 'Action unavailable.';

/**
 * Would this system command do anything? {ok} or {ok:false, reason} in German, from the handler itself on a copy.
 * `command` is what the native parser makes of the text (#take <id> → {type:'take', object}).
 */
export function systemPreview(state, content, command) {
    if (state?.entities?.pc?.status === 'dead') return { ok: false, reason: 'Alaric is dead. Campaign over.' };
    if (state?.encounter || state?.pending_combat?.length) return { ok: false, reason: 'Unavailable during combat.' };
    // .276 (review C4): the same check as #command itself (src/v4/native_actions.js adminBlocked)
    if (adminBlocked(state)) return { ok: false, reason: FOES };
    let r;
    try { r = previewCommand(state, content, command); } catch { return { ok: false, reason: 'Action unavailable.' }; }
    if (r.status === 'resolved' && !r.done) return { ok: true, line: r.line };
    return { ok: false, reason: r.status === 'resolved' ? 'Nothing to do.' : refusalText(r) };
}
