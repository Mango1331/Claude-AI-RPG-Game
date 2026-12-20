// Questarchitektur (research 09 §3.3, 11_CODEX_ANLEITUNG): the register of quest families and of objective blocks.
// A family is a small object
//   { id, weight, ranks?, offers(w) }
// whose offers(w) returns candidates made by the block builders of the world view w (./core.js: w.hunt, w.clear,
// w.head, w.reach, w.recover, w.combine, or w.offer(parts, frame) for any registered block). The engine checks, picks,
// books, counts and pays; a family only chooses among the world's targets and writes the frame.
// A block is the engine's judge of one kind of work (./blocks.js defineBlock): a new kind of work is one block
// definition (a file of its own imported here), a new kind of notice of known work is one family.
// Add a family: a file in ./families, one line here, its weight in rules guild.board.weights. A content pack may add
// its own (content.quest_families). The board skips a family that breaks the interface (core.js familyWhy) or throws,
// with its reason in the plan's refused list. The how-to: research 11_CODEX_ANLEITUNG_QUESTFAMILIEN.md.
import hunt from './families/hunt.js';
import clear from './families/clear.js';
import head from './families/head.js';
import recover from './families/recover.js';
import composite from './families/composite.js';

import crossroads from './families/crossroads.js';
import field from './families/field.js';

export const FAMILIES = [hunt, clear, head, recover, ...field, composite, crossroads];

/** The families a board draws from: the registered ones and those the content adds (same id: the content's wins). */
export function familiesOf(content) {
    const extra = Array.isArray(content?.quest_families) ? content.quest_families : [];
    const ids = new Set(extra.map((f) => f?.id));
    return [...FAMILIES.filter((f) => !ids.has(f.id)), ...extra];
}

export { BLOCKS, defineBlock, blockOf, blockWhy } from './blocks.js';
export { familyWhy, planBoard, bookOffer, contractId, worldView, contractReward, contractKeys, boundKeys, boundConflict, offerWhy, BOARD_PROFILE } from './core.js';
