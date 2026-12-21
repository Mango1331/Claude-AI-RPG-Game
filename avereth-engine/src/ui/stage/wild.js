// Both controls create a normal, cancellable draft bound to the displayed
// place. The action validator rechecks this offer again on send.
export function searchDraft(api,at,o) {
    if (o && !api.blocked && at===api.state.scene.at)
        api.typed({kind:'wild.search',at,key:o.key,label:o.label},o.label);
}

export function fieldGlyph(key) {
    return 'hunt';
}
