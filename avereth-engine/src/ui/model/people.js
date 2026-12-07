// E10 (UI masterplan §6.9, F9): the people and creatures of the scene as cards, with only what the player knows, as the
// HUD and #npc show it: the scene's label (sceneHandle), the work the HUD shows, the distance, the awareness, the party
// standing, the open agreements and debts between Alaric and them (agreementsWith), the last shared moments (as Alaric
// remembers them). Never their values, possessions, attitude, secret facts or anchors. The actions are the existing
// ones: a draft to speak to them, the trade pane with them, handing something over, marking them in "Kampf beginnen"
// (no attack), the party's invitation (a request: the person decides). No click creates consent, knowledge or a bond.
import { sceneHandle, sideOf, attackTargetHere } from '../../v4/scene_handles.js';
import { statusOf, truth, momentsWith, sharedHistory, historyText, playerLabel } from '../../knowledge.js';
import { agreementsWith } from '../../context.js';
import { tradePartners } from '../../trade_input.js';
import { partyControls } from '../../v4/party_actions.js';
import { carriedObjects, heldUnits } from '../../v4/trade.js';
import { formatClock } from '../../util.js';

/** The awareness the HUD shows (one of the three the engine records, else unknown). */
const awarenessOf = (s, id) => (['aware', 'unaware', 'suspicious'].includes(s.scene.awareness?.[id]) ? s.scene.awareness[id] : 'unknown');
export const PERSON_FIELDS = ['id', 'label', 'kind', 'role', 'band', 'awareness', 'dead', 'hostile', 'party', 'agreements', 'history', 'moments', 'actions'];

export function peopleModel(s, content) {
    const calm = !s.encounter && !s.pending_combat?.length;
    const partners = new Set(s.entities?.pc?.sheet ? tradePartners(s) : []);
    const invites = new Set(partyControls(s, content).filter((a) => a.act === 'invite').map((a) => a.ref));
    const carries = s.entities?.pc?.sheet ? carriedObjects(s, content).some((o) => heldUnits(s, o.id) > 0) : false;
    // A body found here has a physical place, but never enters the roster of witnesses and actors.
    const bodies = Object.values(s.entities || {}).filter(e => e.source?.found_dead && e.at === s.scene?.at);
    const visible = new Set([...(s.scene?.present || []), ...bodies.map(e => e.id)]);
    return [...visible].filter((id) => id !== 'pc' && s.entities[id]).map((id) => {
        const e = s.entities[id];
        const dead = statusOf(s, id) === 'dead';
        const hostile = !dead && sideOf(s, id) === 'hostile';
        const member = s.party?.members?.[id];
        const between = e.kind === 'npc' ? agreementsWith(s, id) : { open: [] };
        // .277 (User21 R2-07): the last three moments they shared, their memories and the turn-ins this person saw
        const moments = momentsWith(s, id).slice(-3).map((m) => ({ when: formatClock(m.minute).split(' (')[0], text: m.text }));
        // .278 C-0 (Fachplan C §4.2, §6): what they lived through together, as Alaric lived it (#npc says the same)
        const history = e.kind === 'npc' ? historyText(s, id, sharedHistory(s, id, { viewer: 'pc' }), { form: 'player', name: (x) => playerLabel(s, x) }) || null : null;
        const npc = e.kind === 'npc' && !dead;
        return {
            id, label: sceneHandle(s, content, id), kind: e.kind,
            role: e.kind === 'npc' ? truth(s, id, 'occupation')[0]?.o || null : null,
            band: dead ? null : s.scene.positions?.[id]?.band || null, awareness: dead ? null : awarenessOf(s, id), dead, hostile,
            party: member && member.mode !== 'left' ? member.mode : null,
            agreements: between.open.map((t) => t.text), history, moments,
            actions: {
                talk: npc, trade: calm && npc && partners.has(id), give: calm && npc && !hostile && carries,
                // not offered against his own companions (free text stays open for anything); in a running fight the fight's
                // own controls choose the target (F3: no second combat control; review of .275). With an attack about to
                // begin there is no combat message yet: "Kampf beginnen" is the only fight control, and the mark stays
                attack: !s.encounter && !dead && !(member && member.mode !== 'left') && !!attackTargetHere(s, id), invite: calm && npc && invites.has(id),
            },
        };
    });
}

/** "Ansprechen": his own words with the one person named (the pattern "(Target: label, id.)" the planner reads). */
export function talkDraft(label, id, existing = '') {
    const target = `(Target: ${label}, ${id}.)`;
    return String(existing || '').trim() ? `${String(existing).trim()} ${target}` : `I speak to ${label}. ${target}`;
}

/** E8 (review of .275): a teacher here, as his own words asking for a lesson; what he learns is his to name (free text). */
export function teachDraft(label, id, existing = '') {
    const target = `(Target: ${label}, ${id}.)`;
    return String(existing || '').trim() ? `${String(existing).trim()} ${target}` : `I ask ${label} to teach me. ${target}`;
}
