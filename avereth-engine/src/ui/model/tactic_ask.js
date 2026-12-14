// .279 (K4.2, User22 R4): "Taktik anfragen" in the action draft. The same request as the party tab (tacticOptions, the
// command "#party tactic <who> <kind> [target]", the companion's own decision); no free text, no free action: in a
// fight the request is Alaric's turn (the engine books it as his hold), so a drafted attack is not carried out with it.
// Nothing here says the companion agreed: only the engine's answer in the report does.
import { tacticOptions } from './party_visible.js';
import { tacticalLead, tacticRequest } from '../../v4/party_actions.js';
import { membersOf } from '../../party.js';
import { knownHandle } from './visibility.js';
import { actionPrefix } from '../../action_input.js';
import { rec } from '../../host.js';

/**
 * @param {object} state
 * @param {object} content
 * @param {{draft?: boolean}} opts draft: an action is drafted for this turn
 * @returns {null | {summary: string, options: {value: string, label: string, lead: boolean, note?: string, button?: string}[], note: string, button: string, lead?: boolean, mixed?: boolean}}
 */
export function tacticAsk(state, content, { draft = false } = {}) {
    // .280 (Fable §6.2): only in a fight; outside it the party tab holds the same requests
    if (!state?.party || !state.encounter) return null;
    // .281 (GPT-280-06, ENT-306): the lead is each companion's own agreement, decided per companion as the engine does
    // (party_actions.js partyControl), never for all of them by the one with the least
    const asked = membersOf(state).filter((m) => m.mode === 'follow').map((m) => ({ who: m.who, lead: tacticalLead(state, m.who), options: tacticOptions(state, m.who, content) })).filter((m) => m.options.length);
    if (!asked.length) return null;
    const name = (id) => knownHandle(state, content, id);
    const options = asked.flatMap((m) => m.options.map((o) => ({ value: [m.who, o.kind, o.target].filter(Boolean).join(' '), label: asked.length > 1 ? `${name(m.who)} · ${o.label}` : o.label, lead: m.lead })));
    // .280 (Fable §6.2): what protecting means, once, under the choice
    const protect = options.some((o) => / protect /.test(` ${o.value} `)) ? ' „Person schützen“: greift an, wer diese Person trifft; fängt keine Angriffe ab.' : '';
    // .280 (FV2, ENT-306): with the tactical lead agreed, an instruction holds at once and costs him nothing of his turn
    const leadNote = (who) => `Führung vereinbart: Die Anweisung gilt sofort und kostet keinen Zug${draft ? '; die gewählte Aktion bleibt und wird danach gesendet' : ''}. ${who} handelt in der eigenen Initiative.${protect}`;
    const askNote = (who, each) => `Fragen ist Alarics Zug: Er wartet ab${draft ? ', die gewählte Aktion wird nicht ausgeführt' : ''}. Ob ${who} zustimmt, entscheidet ${each} selbst; es gilt erst die Antwort im Kampfbericht.${protect}`;
    const askButton = draft ? 'Statt der Aktion fragen' : 'Fragen und Zug abwarten';
    const one = asked.length === 1 ? name(asked[0].who) : null;
    if (asked.every((m) => m.lead))
        return { summary: one ? `Anweisung an ${one} …` : 'Anweisung …', options, lead: true, note: leadNote(one || 'Jede Person'), button: 'Anweisen' };
    if (asked.every((m) => !m.lead))
        return { summary: one ? `Taktik an ${one} …` : 'Taktik anfragen …', options, note: askNote(one || 'Gefährten', one || 'jede Person'), button: askButton };
    // .281 (GPT-280-06): A within the lead, B without: an instruction to A holds at once and costs no turn, a request to B
    // stays his turn and B's own decision; the note and the button follow the chosen option
    for (const o of options) {
        const who = name(o.value.split(' ')[0]);
        Object.assign(o, o.lead ? { note: leadNote(who), button: 'Anweisen' } : { note: askNote(who, who), button: askButton });
    }
    return { summary: 'Anweisung oder Taktik anfragen …', options, mixed: true, note: options[0].note, button: options[0].button };
}

/**
 * .281 (GPT-280-06, ENT-306): the instruction a kept draft is sent past, as the engine will book it: its request (the same
 * id, party_actions.js tacticRequest), the revision it is sent from (the draft's base), its text and companion.
 */
export const leadInstruction = (revision, value) => ({ request: tacticRequest(revision, value), revision, text: `#party tactic ${value}`, who: value.split(' ')[0] });

/**
 * .281 (GPT-280-06): whether exactly this instruction is booked as one within the lead, and nothing else since: it is the
 * last input, on the very revision it was sent from (no edit or swipe before it), only System panels after it, its record
 * books party.member with source.decision 'lead' and this request, and the fold holds it (a failed send, a refused or
 * stale record, a request outside the lead or another input since is none). Only then may a kept draft take the world
 * after it as its base.
 */
export function leadBooked(chat, state, sent) {
    if (!sent?.request) return false;
    const u = chat.findLastIndex((m) => m.is_user);
    const m = chat[u];
    if (!m || m.mes?.trim() !== sent.text || actionPrefix(chat, u) !== sent.revision) return false;
    if (chat.slice(u + 1).some((x) => x.is_user || !x.is_system || rec(x)?.events?.length)) return false;
    const booked = (rec(m)?.events || []).some((e) => e.t === 'party.member' && e.d.who === sent.who && e.d.source?.decision === 'lead' && e.d.source.request === sent.request);
    const source = state?.party?.members?.[sent.who]?.source;
    return booked && source?.decision === 'lead' && source.request === sent.request;
}
