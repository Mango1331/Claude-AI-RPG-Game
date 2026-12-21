import {rangePreview} from '../../v4/ranges.js';

// Public terrain of a charted country only. Do not copy the profile itself
// (identities, precise signs, rarity, secret addresses) into the atlas.
export function rangeRumour(atlas) {
    const p=rangePreview(atlas);
    if (!p) return '';
    const signs=[
        p.populations.some(o=>o.group?.[1]>1) && 'pack trails',
        p.camp && 'smoke beyond the road',
        p.ruin && 'old stonework',
        p.adventurers && 'other hunters',
    ].filter(Boolean);
    return signs.length ? 'Reports of '+signs.join(' · ') : '';
}

// Both controls create a normal, cancellable draft bound to the displayed
// place. The action validator rechecks this offer again on send.
export function searchDraft(api,at,o) {
    if (o && !api.blocked && at===api.state.scene.at)
        api.typed({kind:'wild.search',at,key:o.key,label:o.label},o.label);
}

export function fieldGlyph(key) {
    return key.startsWith('camp')?'tent':key.startsWith('ruin')?'ruin':
        key.startsWith('voices')?'talk':'hunt';
}
