// Questarchitektur (research 09 §3.3): the register of quest families. A family is a small object
//   { id, weight, ranks?, offers(w) }
// whose offers(w) returns candidates made by the block builders of the world view w (./core.js). The engine checks,
// picks, books, counts and pays; a family only chooses among the world's targets and writes the frame.
// Add a family: a file in ./families, one line here. A content pack may add its own (content.quest_families).
import hunt from './families/hunt.js';
import clear from './families/clear.js';
import head from './families/head.js';
import recover from './families/recover.js';
import composite from './families/composite.js';

export const FAMILIES = [hunt, clear, head, recover, composite];

/** The families a board draws from: the registered ones and those the content adds (same id: the content's wins). */
export function familiesOf(content) {
    const extra = Array.isArray(content?.quest_families) ? content.quest_families : [];
    const ids = new Set(extra.map((f) => f.id));
    return [...FAMILIES.filter((f) => !ids.has(f.id)), ...extra];
}

/** Why a family object cannot be registered, or null (the interface's only rules). */
export function familyWhy(f) {
    if (!f || typeof f !== 'object') return 'a family is an object';
    if (typeof f.id !== 'string' || !/^[a-z][a-z0-9_-]*$/.test(f.id)) return 'a family needs an id of lower-case letters';
    if (typeof f.offers !== 'function') return `family ${f.id} needs offers(w)`;
    if (f.weight !== undefined && !(Number.isFinite(f.weight) && f.weight >= 0)) return `family ${f.id}: weight is a number ≥ 0`;
    if (f.ranks !== undefined && !(Array.isArray(f.ranks) && f.ranks.every((r) => typeof r === 'string'))) return `family ${f.id}: ranks is a list of Guild ranks`;
    return null;
}

export { planBoard, bookOffer, contractId, worldView, contractReward, contractKeys, boundKeys, boundConflict, offerWhy, BOARD_PROFILE } from './core.js';
