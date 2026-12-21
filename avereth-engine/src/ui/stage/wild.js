import {rangePreview} from '../../v4/ranges.js';

// Public terrain of a charted country only. Do not copy the profile itself
// (identities, precise signs, rarity, secret addresses) into the atlas.
export const signLabels={pack:'pack trails',smoke:'smoke beyond the road',stone:'old stonework',hunters:'other hunters'};
export function rangeSigns(atlas,band) {
    const p=rangePreview(atlas);
    if (!p) return [];
    return [
        p.populations.some(({group,levels:[lo,hi]})=>group?.[1]>1 &&
            (!band || lo<=band.max && hi>=band.min)) && 'pack',
        p.camp && 'smoke',
        p.ruin && 'stone',
        p.adventurers && 'hunters',
    ].filter(Boolean);
}
export function rangeRumour(atlas) {
    const signs=rangeSigns(atlas);
    return signs.length ? 'Reports of '+signs.map(k=>signLabels[k]).join(' · ') : '';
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
