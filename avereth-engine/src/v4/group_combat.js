// Patch 8.1 (§7, live 21.10.2026 10:17): who of a group fights when one of it is fought. Two glass beetles of the same
// Dungeon encounter (one entity.group, one slot) stood in one gallery; the attack on B opened a fight of B alone, A
// watched it die and was fought in a second encounter later. Members of a group that is established as hostile, present
// with him, enter the same encounter, each with its own HP, Initiative, Turn and fate; a single-target attack still
// strikes only its target. Bystanders stay out (engine.js combatants): a member of an established hostile group is no
// bystander.
//
// One determination for every start of a fight on the planner path (engine.js combatTurn and its legality trial,
// engagementTurn, openCommitted) and for an attack on a group's member during a fight. It is no group AI: it decides
// who is in the fight, never how anyone fights (src/combat.js npcDecide on the planner path: the fight as it stands, the
// story's intents). What counts, from state only:
//   - the group: entity.group, the members present in his scene, alive, not surrendered, not already fighting;
//   - hostile: a Living Dungeon's own foe (entity.slot), a threat the story marked (scene.threats), a hostile side in
//     the fight, an outlaw's role (actorTraits). A member's own fresh commitment to attack puts that member in the fight
//     (engine.js combatants), never its kin: the story chose who attacks (four wolves, two attack: Patch 5);
//   - a beast whose pack-mate he attacks defends it (a wolf pack), even if initially passive (threat: false:
//     grazing deer, livestock, a pet); a person joins only a group established as hostile (no faction makes a
//     peaceful person a foe); flight and surrender stand. Waiting is reconsidered on provocation;
//   - awareness: one unaware of him while he is hidden (his stealth: scene.concealed holds him) does not know where he
//     is when the fight opens; it enters only if the fight goes on past its opening (later), never when the opening
//     ended it. Patch 8.4 (live 22.10.2026 03:42: four glass beetles of one encounter, unaware of him and none hidden
//     from; each Flame Lance was a new Ambush that killed its one target, the other three stayed out and unaware, four
//     times): his open attack on one of them is no unnoticed one. The members not yet aware of him are in the fight from
//     its start (now): the unaware target keeps its Ambush Opening Action, the others act on their own Turns after it
//     (Initiative, src/combat.js npcDecide), and the fight goes on past a first target the opening killed.
import { actorTraits } from './envelope.js';
import { tacticalHere } from './scene_handles.js';

const PASSIVE = new Set(['hold','parley','take_cover']);
const STAYS_OUT = new Set(['flee','surrender',...PASSIVE]);
const stance = (s,id) => s.encounter?.intents?.[id] ?? s.pending_intents?.[id];
// U38-03: the bands at which one that has not noticed him yet still notices a fight opening in its place
const NEAR = new Set(['ENGAGED', 'SHORT', 'MEDIUM']);

// A slot identifies engine opposition, even if a sighting described it as not yet threatening.
export function exposedSlotFoe(s, id) {
    const e = s.entities[id];
    return e?.kind === 'creature' && !!e.slot && !['dead', 'expired'].includes(e.status) && !e.expired && !e.fled && !e.surrendered_to &&
        !e.custody && !STAYS_OUT.has(stance(s,id)) && !s.scene.concealed?.includes(id) &&
        s.scene.positions?.[id]?.cover !== 'full';
}

function sameSlot(a, b) {
    return a && b && ['dungeon', 'instance', 'floor', 'cycle', 'id'].every(k => a[k] === b[k]);
}

// A declaration against this company can supersede an earlier wait, never
// a withdrawal. The ordinary alert of unrelated nearby foes stays separate.
function company(s,lead,id) {
    const a=s.entities[lead], b=s.entities[id];
    return a?.kind==='creature' && b?.kind==='creature' && a.group && a.group===b.group &&
        ((!a.slot && !b.slot) || sameSlot(a.slot,b.slot));
}

// A confrontation or an autonomous opening can precede the first
// player attack. Only reconsider waiting bystanders of that exact group.
export function waitingCompany(s,target) {
    return !!s.encounter?.combatants?.[target] && s.scene.present.some(id=>
        !s.encounter.combatants[id] && PASSIVE.has(stance(s,id)) && company(s,target,id));
}

// Work on the encounter copy only, after validating entry. The player
// might be slower than the defenders, so do not wait for damage in the log.
export function reconsiderCompany(s,enc,attacked,entrants) {
    for (const id of entrants) {
        if (PASSIVE.has(enc.intents[id]) && attacked.some(lead=>company(s,lead,id)))
            delete enc.intents[id];
    }
}

/** Is a member of a group established as hostile here (the engine's state, never kinship or a label alone)? */
function hostileSign(s, content, id) {
    const e = s.entities[id];
    if (!e) return false;
    return !!e.slot
        || (s.scene.threats || []).includes(id)
        || s.encounter?.combatants?.[id]?.side === 'hostile'
        || (e.kind === 'npc' && !!actorTraits(s, content, id, { c: true }).hostileRole);
}

/**
 * The members of the leads' groups who enter the fight with them.
 * @param {string[]} leads who is fought (his target) or fights (a committed attacker)
 * @param {{c?: boolean, pcAttacks?: boolean, attacked?: string[], exclude?: string[]}} opts pcAttacks: he attacks a lead (a beast defends its
 *   pack-mate); attacked: targets among mixed leads; exclude: already in the fight
 * @returns {{now: string[], later: string[]}} now: in from the start; later: unaware of him while he is hidden, in once
 *   the fight goes on
 */
export function groupJoiners(s, content, leads, { c = false, pcAttacks = false, attacked = pcAttacks ? leads : [], exclude = [] } = {}) {
    const out = { now: [], later: [] };
    if (!c) return out;
    const taken = new Set([...leads, ...exclude, ...Object.keys(s.encounter?.combatants || {})]);
    // Patch 8.4: only his stealth keeps an unaware member out of the opening; the story's "had not noticed him" does not
    const hidden = (s.scene.concealed || []).includes('pc');
    for (const lead of leads) {
        const group = s.entities[lead]?.group;
        if (!group) continue;
        const mates = (s.scene.present || []).filter((id) => {
            const e = s.entities[id];
            return id !== 'pc' && !taken.has(id) && e?.group === group && ['npc', 'creature'].includes(e.kind) && !['dead', 'expired'].includes(e.status) && !e.expired && !e.custody && !e.surrendered_to;
        });
        if (!mates.length) continue;
        const hostile = [lead, ...mates].some((id) => hostileSign(s, content, id));
        for (const id of mates) {
            const e = s.entities[id];
            // Provocation is local to the attacked company. A mere sighting
            // or an autonomous opening gives no licence to enlist neutrals.
            const reacts = attacked.includes(lead) && company(s,lead,id);
            const knot = who => s.scene.positions?.[who]?.cluster;
            if (knot(lead) && knot(id) && knot(lead) !== knot(id)) continue;
            if (s.scene.concealed?.includes(id) || s.scene.positions?.[id]?.cover === 'full') continue;
            const intent=stance(s,id);
            if (s.encounter?.combatants?.[lead] && !(reacts && PASSIVE.has(intent))) continue;
            if (e.fled || (!reacts && (e.threat===false || !hostile))) continue;
            if (STAYS_OUT.has(intent)) {
                if (!reacts || !PASSIVE.has(intent)) continue;
                if (s.scene.awareness?.[id]==='unaware' && !NEAR.has(s.scene.positions?.[id]?.band)) continue;
            }
            (hidden && s.scene.awareness?.[id] === 'unaware' ? out.later : out.now).push(id);
            taken.add(id);
        }
    }
    // U38-03 (.321): his first noticeable attack alerts the other foes at hand in the same place, with or without a
    // group (the original: three mill rats of one group fought, the fourth, a bulkier one at MEDIUM without the group,
    // stayed unaware; the victory, the arrows' offer and "foes at hand" no longer fitted). One rule for who is a foe at
    // hand: tacticalHere's hostile field, the same that holds back his system actions and the arrows' gathering
    // (native_actions.js adminBlocked). Who stays out: a creature the story marked as no foe, a person not marked as a
    // threat (both outside that field), one hidden from him, one fleeing, holding, parleying or giving up, and one that
    // has not noticed him in another knot of the scene or far off (LONG). While he is hidden (his stealth), one unaware
    // of him enters only once the fight goes on past its opening (later), as a group member does: a true Ambush stays.
    if (pcAttacks) {
        const knots = new Set(leads.map((id) => s.scene.positions?.[id]?.cluster).filter(Boolean));
        for (const id of tacticalHere(s, { friendly: false })) {
            const e = s.entities[id];
            if (taken.has(id) || e.fled || e.surrendered_to || STAYS_OUT.has(stance(s,id)) || (s.scene.concealed || []).includes(id)) continue;
            const unaware = s.scene.awareness?.[id] === 'unaware', at = s.scene.positions?.[id] || {};
            if (at.cover === 'full' || (unaware && ((knots.size && at.cluster && !knots.has(at.cluster)) || !NEAR.has(at.band)))) continue;
            (hidden && unaware ? out.later : out.now).push(id);
            taken.add(id);
        }
    }
    return out;
}
