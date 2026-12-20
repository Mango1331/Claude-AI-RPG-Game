// A danger is a real generation of a roster, never a combat, a moving social group or a species.
// Group births store only the first member's permanent entity ID. No registry or allocation on lookup.
import {rankOf} from '../derived.js';

export function dangerRef(state, enc, id) {
    const e = state?.entities?.[id];
    if (!e || !id || e.id !== id) return null;
    const slot = e.slot;
    if (slot) {
        const {dungeon, floor, id: key, instance, cycle} = slot;
        if (!dungeon || floor == null || key == null || instance == null || cycle == null) return null;
        return {sourceKind:'slot', sourceId:JSON.stringify([dungeon, floor, key]), generation:JSON.stringify([cycle, instance])};
    }
    // A group label alone is ambiguous. For old unmarked packs we cannot reconstruct the birth.
    if (e.dangerBirth) return {sourceKind:'group', sourceId:e.dangerBirth, generation:1};
    if (e.group && !e.dangerSolo) return null;
    // entity.created rejects reuse of an ID for the entire world lifetime.
    return {sourceKind:'individual', sourceId:id, generation:1};
}

export function dangerKey(ref) {
    if (!ref?.sourceKind || !ref.sourceId || ref.generation == null) return null;
    return JSON.stringify([ref.sourceKind, ref.sourceId, ref.generation]);
}

// The wider F/F window belongs to direct offensive hits only. PP keeps its own rules.
export function qualifiedHit(content, pc, foe, skill = null) {
    const level = pc?.fixed?.level, other = foe?.fixed?.level;
    if (!Number.isFinite(level) || !Number.isFinite(other)) return false;
    const rule = content.rules.proficiency.award.challenge;
    const f = skill?.rank === 'F' && rankOf(level, content) === 'F';
    return other >= level - (f ? rule.offensive_f_levels_below ?? 4 : rule.levels_below ?? 2);
}
