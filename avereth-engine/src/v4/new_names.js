// User29 P18 (Fachplan §6 P18, E7; GPT-FP06): a few unused ordinary names for new people, from the curated pool
// (content/names/npc_names.json), for the narrator's engine block (NEW NAMES). Without it the narrator model gave new
// people the same few names again and again (User29: Tam, Bren, Marta), and a second "Tam" became the known one (P17).
//   deterministic  hash32(campaign seed, turn, category, i): the campaign's seed and the turn, separate from the fight's
//                  dice (no dice.n, no state.rng.n): a swipe, an edit or a regeneration of the same turn sees the same
//                  names; no stored state (fold, save and load neutral)
//   unused         no name, known_name, call name or part of a name of any entity of the state (normalized: case,
//                  diacritics, hyphen), the dead included, never Alaric; family names may repeat (families)
//   no reservation a name is bound only when a person line establishes it; several new people of one reply take
//                  different names of the line (they are distinct); a collision is P17's
import { hash32 } from '../util.js';

export const NEW_NAMES_PER_CATEGORY = 5;
const CATEGORIES = ['male', 'female', 'family'];
export const normName = (n) => String(n || '').normalize('NFD').replace(/\p{M}+/gu, '').toLowerCase().replace(/[-’'_.]/g, ' ').replace(/\s+/g, ' ').trim();

/** Every word of a name the state holds (names, known names, call names, refs of named people): the used words. */
export function usedNameWords(state) {
    const used = new Set();
    const add = (v) => { for (const w of normName(v).split(' ')) if (w) used.add(w); };
    for (const e of Object.values(state?.entities || {})) {
        if (!e) continue;
        add(e.name); add(e.full_name); add(e.known_name);
        for (const d of e.descriptors || []) if (/^\p{Lu}/u.test(String(d)) || normName(d) === normName(e.name)) add(d);
    }
    add(state?.entities?.pc?.name || 'Alaric');
    return used;
}

/**
 * The names offered this turn: {male, female, family}, each up to NEW_NAMES_PER_CATEGORY distinct names, or null
 * without a pool. Pure: reads the state, draws nothing.
 */
export function newNameChoices(state, content, k = NEW_NAMES_PER_CATEGORY) {
    const pool = content?.npcNames;
    if (!pool) return null;
    const used = usedNameWords(state);
    const seed = state?.rng?.seed ?? 0;
    const turn = state?.turn ?? 0;
    const out = {};
    for (const cat of CATEGORIES) {
        const list = (pool[cat] || []).filter((n) => cat === 'family' ? normName(n) !== 'alaric' : !used.has(normName(n)));
        const picked = [];
        for (let i = 0; picked.length < Math.min(k, list.length) && i < k * 8; i++) {
            const name = list[parseInt(hash32(`${seed}|${turn}|${cat}|${i}`), 16) % list.length];
            if (!picked.includes(name)) picked.push(name);
        }
        out[cat] = picked;
    }
    return out;
}

/** The NEW NAMES line of the engine block (priority rule, GPT-FP06), or '' without a pool. */
export function newNamesLine(state, content) {
    const c = newNameChoices(state, content);
    if (!c || !c.male.length || !c.female.length) return '';
    return `NEW NAMES — a new person who needs an ordinary name takes one of these: men ${c.male.join(', ')}; women ${c.female.join(', ')}; families ${c.family.join(', ')}. Another name only if none fits the person or the name is already established in the story; never the name of a person already known.`;
}
