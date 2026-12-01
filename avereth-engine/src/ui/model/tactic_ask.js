// .279 (K4.2, User22 R4): "Taktik anfragen" in the action draft. The same request as the party tab (tacticOptions, the
// command "#party tactic <who> <kind> [target]", the companion's own decision); no free text, no free action: in a
// fight the request is Alaric's turn (the engine books it as his hold), so a drafted attack is not carried out with it.
// Nothing here says the companion agreed: only the engine's answer in the report does.
import { tacticOptions, tacticalLead } from '../../v4/party_actions.js';
import { membersOf } from '../../party.js';
import { sceneHandle } from '../../v4/scene_handles.js';

/**
 * @param {object} state
 * @param {object} content
 * @param {{draft?: boolean}} opts draft: an action is drafted for this turn
 * @returns {null | {summary: string, options: {value: string, label: string}[], note: string, button: string}}
 */
export function tacticAsk(state, content, { draft = false } = {}) {
    // .280 (Fable §6.2): only in a fight; outside it the party tab holds the same requests
    if (!state?.party || !state.encounter) return null;
    const asked = membersOf(state).filter((m) => m.mode === 'follow').map((m) => ({ who: m.who, options: tacticOptions(state, m.who, content) })).filter((m) => m.options.length);
    if (!asked.length) return null;
    const name = (id) => sceneHandle(state, content, id);
    const options = asked.flatMap((m) => m.options.map((o) => ({ value: [m.who, o.kind, o.target].filter(Boolean).join(' '), label: asked.length > 1 ? `${name(m.who)} · ${o.label}` : o.label })));
    const who = asked.length === 1 ? name(asked[0].who) : 'Gefährten';
    // .280 (Fable §6.2): what protecting means, once, under the choice
    const protect = options.some((o) => / protect /.test(` ${o.value} `)) ? ' „Person schützen“: greift an, wer diese Person trifft; fängt keine Angriffe ab.' : '';
    // .280 (FV2, ENT-306): with the tactical lead agreed, an instruction holds at once and costs him nothing of his turn
    if (asked.every((m) => tacticalLead(state, m.who))) {
        return { summary: asked.length === 1 ? `Anweisung an ${who} …` : 'Anweisung …', options, lead: true,
            note: `Führung vereinbart: Die Anweisung gilt sofort und kostet keinen Zug${draft ? '; die gewählte Aktion bleibt und wird danach gesendet' : ''}. ${asked.length === 1 ? who : 'Jede Person'} handelt in der eigenen Initiative.${protect}`,
            button: 'Anweisen' };
    }
    const note = `Fragen ist Alarics Zug: Er wartet ab${draft ? ', die gewählte Aktion wird nicht ausgeführt' : ''}. Ob ${who} zustimmt, entscheidet ${asked.length === 1 ? who : 'jede Person'} selbst; es gilt erst die Antwort im Kampfbericht.${protect}`;
    return { summary: asked.length === 1 ? `Taktik an ${who} …` : 'Taktik anfragen …', options, note, button: draft ? 'Statt der Aktion fragen' : 'Fragen und Zug abwarten' };
}
