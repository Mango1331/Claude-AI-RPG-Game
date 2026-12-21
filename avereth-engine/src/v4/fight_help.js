// User29 P06 (Fachplan §6 P06, §10 F4/F5, §16.5; GPT-FP02): a present person's help in one fight, outside his party.
// Two ways in, both typed and both events of the turn record (helper.agreement, src/state.js): his explicit request and
// their own answer to it through the existing NPC decision call (party_decision: accept, decline, a condition), or their
// own stance shown in the reply against a foe of this very conflict (a deed against that foe, or a pledge naming it).
// Kindness, presence, a high attitude or an older ally note alone never bring anyone in. No party, no share, no claim.
import { statusOf } from '../knowledge.js';
import { sceneHandle, tacticalHere } from './scene_handles.js';
import { STANCE } from '../policy.js';

const living = (s, id) => !!s.entities?.[id] && s.entities[id].status !== 'dead' && !['dead', 'unconscious'].includes(statusOf(s, id));
const inParty = (s, id) => !!s.party?.members?.[id] && s.party.members[id].mode !== 'left';
const hostileStance = (s, id) => (s.relations?.[`rel.${id}.attitude.pc`]?.value ?? 0) <= -STANCE;

/** the foes of the conflict here: the fight's living foes, else the hostile tactical field he could fight */
export function conflictFoes(s) {
    const enc = s.encounter;
    if (enc) return Object.values(enc.combatants).filter((c) => c.side === 'hostile' && !c.current.defeated && !c.current.escaped && !c.current.surrendered).map((c) => c.id);
    return tacticalHere(s, { friendly: false }).filter((id) => s.scene.positions?.[id]?.cover !== 'full' && !(s.scene.concealed || []).includes(id));
}

/**
 * May this person come in as his helper now? A living person here who has noticed him, not unconscious, not of his party,
 * not already in the fight, not his foe (a hostile stance booked), and a conflict here to help in.
 * @returns {string|null} why not, or null
 */
export function helperRefusal(s, id) {
    return refusal(s,id,false);
}

function refusal(s,id,alreadyFighting) {
    const e = s.entities?.[id];
    if (!e || e.kind !== 'npc') return 'only a person can stand with him';
    if (!living(s, id)) return 'they cannot fight (dead or unconscious)';
    if (!s.scene.present.includes(id) || s.scene.concealed?.includes(id) || (!alreadyFighting && s.scene.awareness?.[id] === 'unaware')) return 'they are not here, or have not noticed him';
    if (inParty(s, id)) return 'they are in his party: the party decides';
    if (s.encounter?.combatants?.[id]) return 'they are in this fight already';
    if (hostileStance(s, id)) return 'they stand against him';
    // A named visible territorial threat can be a courier's reason to seek
    // cover before it attacks. Do not mark neutral quarry hostile or let it
    // supply a reason to recruit any spectator for an unrelated fight.
    const threat=e.courier?.dangerRef;
    const exposed=threat && e.courier.at===s.scene.at && !s.encounter && s.scene.present.includes(threat)
        && s.entities[threat]?.special && living(s,threat) && !s.scene.concealed?.includes(threat)
        && s.scene.positions?.[threat]?.band && s.scene.positions[threat].cover!=='full';
    if (!exposed && !conflictFoes(s).length) return 'there is no fight here to help in';
    return null;
}

/** the accepted help agreements that bring someone into a fight here now (spent with the fight's end, src/engine.js) */
export function joinableHelpers(s, exclude = []) {
    // A skirmisher is already fighting their own quarry. They need not
    // notice a hidden PC to continue that fight. Never relax a request
    // for help, a bystander's stance or an unrelated target.
    const engaged=h=>h.deed && h.via==='stance' && s.entities[h.who]?.source?.why==='skirmish'
        && h.against?.some(id=>exclude.includes(id) && conflictFoes(s).includes(id));
    return Object.values(s.helpers || {}).filter((h) => h.phase === 'accepted' && h.at === s.scene.at && !exclude.includes(h.who) && !refusal(s,h.who,engaged(h))
        && (!h.against || h.against.some(id=>exclude.includes(id) && conflictFoes(s).includes(id)))
        && (!s.entities[h.who].courier?.dangerRef || exclude.includes(s.entities[h.who].courier.dangerRef)))
        .map((h) => ({ id: h.who, via: h.via, ...(h.deed?{deed:true}:{}), evidence: h.evidence || h.quote || null, ...(h.foe && conflictFoes(s).includes(h.foe) ? { foe: h.foe } : {}) }));
}

const words = (t) => ` ${String(t || '').toLowerCase().replace(/[’']/g, "'").replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim()} `;
/** the labels a reply may call a foe by: name, known name, the scene's handle, its descriptors */
function labelsOf(s, content, id) {
    const e = s.entities[id] || {};
    // a fight's label ("Goblin Lookout A") is named without its letter too ("the goblin lookout")
    const all = [e.name, e.known_name, sceneHandle(s, content, id), s.encounter?.combatants?.[id]?.label, ...(e.descriptors || [])].filter((x) => typeof x === 'string' && x.trim());
    return [...new Set(all.flatMap((x) => [x, x.replace(/\s+[A-Z]$/, '')]).map((x) => words(x.replace(/^(?:the|a|an)\s+/i, '')).trim()).filter((x) => x.length > 2))];
}
/**
 * The conflict reference of an ally stance (GPT-FP02): the words around the evidence name a foe of this conflict. Their
 * deed against that foe, or their pledge that names it ("I won't let these goblins take you"); a pledge in general
 * ("I will always stand with you") names none. The one foe named is the foe their deed was against.
 * @returns {{ok: boolean, foe?: string, why?: string}}
 */
export function conflictReference(s, content, around) {
    const foes = conflictFoes(s);
    if (!foes.length) return { ok: false, why: 'no conflict here' };
    const text = words(around);
    const named = foes.filter((id) => labelsOf(s, content, id).some((l) => text.includes(` ${l} `) || text.includes(` ${l}s `)));
    if (!named.length) return { ok: false, why: 'their words name no foe of this conflict' };
    return { ok: true, ...(named.length === 1 ? { foe: named[0] } : {}) };
}

/** the system message of the decision call for a help request (party_decision: the existing call, one per request) */
export const HELP_DECISION = 'Decide for the named NPC alone whether they help Alaric in this one fight here, using the supplied situation. Return one JSON object with request, who, decision (accept, decline or condition); with condition only, add condition (their condition in at most 12 words). Accept means they fight at his side in this fight only: no party, no share of reward or loot, nothing promised. A condition (pay first, only if they attack first) means they do not fight until it is met. The choice is always yours; fear, friendship or self-interest may weigh either way.';
