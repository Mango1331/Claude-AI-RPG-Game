// The same option keys and stealth scopes as the composer. Only the composer
// makes a draft. The toggle itself cannot send a command or change the world.
export function sneakControl(checked, blocked) {
    const label = document.createElement('label');
    label.className = 'avs-sneak';
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.checked = !!checked;
    input.disabled = !!blocked;
    label.append(input, 'Schleichen');
    label.title = 'Auf kurzen Wegen leise gehen, auf Reisen leise ankommen.';
    return { label, input };
}

export function shortcuts(state, travel) {
    if (travel.blocked) return [];
    const site = travel.situation, here = state.places[site.at];
    const previous = state.scene.history?.findLast(id => id !== site.at);
    const ways = [];
    for (const o of travel.options) {
        if (o.disabled) continue;
        const dest = state.places[o.to];
        let glyph, route, label, priority, detail = dest?.name || o.label;
        if (o.enter) {
            glyph = 'door'; label = 'Eintreten'; priority = 0;
            detail = o.sub || detail;
        } else if (o.kind === 'continue' || o.to?.new) {
            glyph = 'steps'; label = o.to?.new === 'down' ? 'Hinab' : 'Weitergehen'; priority = 1;
            detail = o.label.replace(/^[^:]+: /,'');
        } else if (o.group === 'exits' && o.to === (site.root || site.complex)) {
            glyph = 'exit'; label = 'Zum Ausgang'; priority = 2;
        } else if (o.group === 'exits' && o.to === previous) {
            glyph = 'steps'; route = 'back'; label = 'Zurück'; priority = 3;
        } else if (o.group === 'out' && o.tags.includes('Gilde') && !o.more) {
            glyph = 'atlas'; label = 'Hinaus zur Gilde'; priority = 3;
        } else if (o.group === 'underway') {
            glyph = 'steps'; label = o.label; priority = 4;
        } else if (o.group === 'here' && here?.parent === o.to && here.kind === 'interior') {
            glyph = 'exit'; label = 'Hinaus'; priority = 4;
        } else if (o.scope === 'action' && o.group === 'here' && dest?.kind === 'interior' && dest.parent === here?.id) {
            glyph = 'door'; label = dest.name; priority = 5;
        } else continue;
        ways.push({key:o.key,glyph,route:route || glyph,label,priority,detail,title:[o.label,o.sub].filter(Boolean).join(' · ')});
    }
    return ways.sort((a,b)=>a.priority-b.priority).slice(0,4);
}
