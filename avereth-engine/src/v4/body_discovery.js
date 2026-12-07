import { deniesOrRefuses } from '../knowledge.js';
import { LOCATIVE } from './place_book.js';
import { bodyState } from './firewall.js';
import { narratedEvent } from './narration_evidence.js';
import { normText } from '../util.js';

// A role may be shorter in the story ("the clerk" for a toll clerk). This identifies a
// source observation, never an entity id. Identity still goes through World at the actual step.
function labels(d) {
    const kind = normText(d.role || d.species || '');
    return [...new Set([normText(d.name || ''), kind, kind.split(' ').at(-1)].filter(Boolean))];
}
const words = text => String(text || '').toLowerCase().match(/[\p{L}\p{N}]+/gu) || [];

// The body noun or state must describe this individual, not a dead animal carried by the
// individual, dead leaves, or a death someone mentions. Reuse the firewall's state vocabulary.
function directObservation(prose, quote, names) {
    const source = narratedEvent(prose, quote);
    if (!source.ok) return false;
    const text = source.quote;
    const context = [...text, ...source.rest];
    return names.some(name => {
        const parts = words(name);
        return text.some((_, i) => parts.every((part, j) => part === text[i + j]) && (
            ['dead','lifeless'].includes(text[i - 1]) || ['corpse','carcass'].includes(text[i + parts.length]) ||
            (['was','is','lay','lies'].includes(text[i + parts.length]) && bodyState(text[i + parts.length + 1])
                && (context[i + parts.length + 2] == null || context[i + parts.length + 2] === ','
                    || LOCATIVE.test(context.slice(i + parts.length + 2).join(' ')))) ||
            (text[i - 1] === 'of' && ['corpse','carcass'].includes(text[i - 2])) ||
            (text[i - 2] === 'of' && text[i - 1] === 'the' && ['corpse','carcass'].includes(text[i - 3]))
        ));
    });
}

// A legacy local introduction and its immediately adjacent fact may agree about the
// status, but both come from the same extractor. Ground it in an actual narrated
// observation; a copied description or a wound alone cannot establish death.
export function bodyDiscoveries(deltas, prose) {
    const result = new Map();
    for (let i = 0; i < deltas.length; i++) {
        const d = deltas[i];
        if (!['person.new', 'creature.new'].includes(d.type)) continue;
        if (typeof d.found_dead === 'string') {
            result.set(d, directObservation(prose, d.found_dead, labels(d)));
            continue;
        }
        const fact = deltas[i + 1];
        if (fact?.type === 'fact' && fact.seq === d.seq + 1 && fact.s === d.ref && fact.p === 'dead'
            && (!fact.scene || fact.scene === 'here' || fact.scene === (d.at || d.scene))
            && bodyState(fact.o) && !deniesOrRefuses(fact.o) && d.desc?.some(bodyState)) {
            const names = labels(d);
            const sentences = String(prose || '').split(/[.!?;\n]+/);
            result.set(d, sentences.some(sentence => directObservation(prose, sentence, names)));
        }
    }
    return result;
}
