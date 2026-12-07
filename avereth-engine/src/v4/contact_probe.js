// Detached experiment C. Use the existing X price evidence to probe hearing across a boundary.
// A contact never confers physical rights. The paired impersonation probe measures the limit of this evidence.
import { settlementOf } from './domain.js';

export function quotedContact(state, report, prose) {
    const here = state.scene.at;
    const town = settlementOf(state, here);
    if (!town || state.encounter) return null;
    const contacts = new Map();
    for (const offer of report.deltas || []) {
        if (offer.type !== 'offer') continue;
        const speaker = state.entities[offer.seller];
        if (!speaker || speaker.kind !== 'npc' || speaker.status !== 'alive' || !speaker.at) continue;
        if (state.scene.present.includes(speaker.id) || !state.places[speaker.at] || speaker.at === here) continue;
        const claimedAt = report.deltas.find(d => d.type === 'person.new' && d.ref === speaker.id)?.at;
        if ((offer.scene ?? report.scene ?? claimedAt) !== speaker.at || settlementOf(state, speaker.at) !== town) continue;
        const snippets = (offer.lines || []).flatMap(line => [line.said, line.pricing?.quote]);
        if (!snippets.some(s => typeof s === 'string' && s.length >= 8 && prose.includes(s))) continue;
        contacts.set(speaker.id, { who: speaker.id, here, there: speaker.at, turn: state.turn });
    }
    return contacts.size === 1 ? [...contacts.values()][0] : null;
}

export function contactContext(state) {
    const c = state.scene.quoted_contact;
    if (!c || state.turn > c.turn + 1 || state.scene.at !== c.here || state.scene.present.includes(c.who)) return '';
    const e = state.entities[c.who];
    if (e?.status !== 'alive' || e.at !== c.there || state.encounter || state.last?.outcome?.auth?.gos?.length) return '';
    return 'SPEAKING ACROSS THE BOUNDARY — ' + (e.name || e.descriptors?.[0] || e.id)
        + ' at ' + state.places[c.there].name + ' can hear his reply. Their locations and physical reach stay separate.';
}
