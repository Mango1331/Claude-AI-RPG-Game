// E7 (UI masterplan §6.6, F2, GPR5): a system action in plain German: before sending, the very handler on a private copy
// (src/v4/commands.js previewCommand) says whether it would do anything, so a refusal is shown at once and no turn is
// spent on it; after the turn the turn card reads the booked resolution the same way. Display only.
import { previewCommand } from '../../v4/commands.js';
import { adminBlocked } from '../../v4/native_actions.js';

export const VERB = { take: 'Nicht aufgenommen', drop: 'Nicht fallen gelassen', use: 'Nicht benutzt', equip: 'Nicht ausgerüstet', unequip: 'Nicht abgelegt', give: 'Übergabe nicht erfolgt' };
const REASON = {
    'unknown object': 'Das ist nicht (mehr) hier.',
    'he holds it already': 'Er trägt es schon.',
    'someone holds it': 'Jemand anderes hält es.',
    'it is not here': 'Das ist nicht (mehr) hier.',
    'shut in': 'Es liegt in einem verschlossenen Behälter.',
    'for sale': 'Das ist Ware zum Verkauf: kaufen statt nehmen.',
    'invalid coin quantity': 'Diese Menge Münzen liegt nicht hier.',
    'he does not hold it': 'Er trägt das nicht bei sich.',
    'no effect': 'Es hätte jetzt keine Wirkung.',
    'in a fight': 'Im Kampf nur über die Kampfsteuerung.',
    'an attack item': 'Das ist ein Angriffsgegenstand für den Kampf.',
    stone: 'Dieser Stein lehrt nichts.',
    'passive stone': 'Dieser Stein weckt nichts.',
    'ordinary merchandise': 'Das hat keine Ausrüstungswerte.',
    'no gear values': 'Das hat keine Ausrüstungswerte.',
    rank: 'Sein Rang reicht dafür nicht.',
    'wrong equipment slot': 'Das passt nicht in diesen Platz.',
    'not equipped': 'Das ist nicht ausgerüstet.',
    'nobody to give it to': 'Diese Person ist nicht hier.',
};
/** .276 (review C4): why the silent path is closed with a foe at hand, and what is open instead. */
export const FOES = 'Gegner in der Nähe: jetzt nur im eigenen Text oder als Spielzug („Benutzen…“, Kampfsteuerung).';
/** The German reason of a refused handler result (its reason code; else a neutral sentence). */
export const refusalText = (r) => REASON[r?.reason] || 'Die Engine hat das abgelehnt.';

/**
 * Would this system command do anything? {ok} or {ok:false, reason} in German, from the handler itself on a copy.
 * `command` is what the native parser makes of the text (#take <id> → {type:'take', object}).
 */
export function systemPreview(state, content, command) {
    if (state?.entities?.pc?.status === 'dead') return { ok: false, reason: 'Alaric ist tot; die Kampagne ist beendet.' };
    if (state?.encounter || state?.pending_combat?.length) return { ok: false, reason: 'Nicht während eines Kampfes.' };
    // .276 (review C4): the same check as #command itself (src/v4/native_actions.js adminBlocked)
    if (adminBlocked(state)) return { ok: false, reason: FOES };
    let r;
    try { r = previewCommand(state, content, command); } catch { return { ok: false, reason: 'Die Engine hat das abgelehnt.' }; }
    if (r.status === 'resolved' && !r.done) return { ok: true, line: r.line };
    return { ok: false, reason: r.status === 'resolved' ? 'Da ist nichts zu tun.' : refusalText(r) };
}
