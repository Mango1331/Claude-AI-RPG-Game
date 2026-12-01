// F3/V2: "#party tactic" (Party-Reiter und seit .279 der Aktionsentwurf) fragt immer das Hilfsmodell, auch wenn die
// angenommene Abrede dem Spieler die taktische Führung gibt (terms.tactics); die Anfrage enthält keine Kampflage; die
// Antwortzeile für den Erzählerblock (outcome.party_answer) trägt das deutsche UI-Etikett.
import { mod, user22 } from './_engine.mjs';
const { loadProductContent } = await mod('tests/helpers.js');
const { foldChat } = await mod('src/host.js');
const { partyControl } = await mod('src/v4/party_actions.js');

const content = await loadProductContent();
const s = structuredClone(foldChat(user22(), 44).state); // User22 M43: Kampf mit Dole, Alaric am Zug
const DOLE = 'npc.dole', m = s.party.members[DOLE];
s.party.agreements[m.agreement].terms.tactics = true; // wie termsFrom es für "follow your lead" bucht
let asked = 0, payload = null;
const r = await partyControl(s, content, { act: 'tactic', ref: `${DOLE} protect pc`, source: `#party tactic ${DOLE} protect pc`, revision: 'r' }, async (messages) => {
    asked += 1; payload = JSON.parse(messages.at(-1).content);
    return { content: JSON.stringify({ invitation: payload.invitation, who: payload.who, decision: 'accept' }), call: {} };
});
console.log('Hilfsmodell gefragt:', asked, '| taktische Führung vereinbart:', s.party.agreements[m.agreement].terms.tactics === true);
console.log('Felder der Anfrage:', Object.keys(payload).join(', '));
console.log('Zeile für den Erzählerblock:', r.combatRequest);
