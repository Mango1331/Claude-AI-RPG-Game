// The same option keys and stealth scopes as the composer. Only the composer
// makes a draft. The toggle itself cannot send a command or change the world.
export function sneakControl(checked, blocked) {
    const label = document.createElement('label');
    label.className = 'avs-sneak';
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.checked = !!checked;
    input.disabled = !!blocked;
    label.append(input, 'Stealth');
    label.title = 'Move quietly on short routes or arrive quietly after a journey.';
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
            glyph = 'door'; label = 'Enter'; priority = 0;
            detail = o.sub || detail;
        } else if (o.group==='far' && o.to?.new) {
            glyph='atlas'; label='Border'; priority=6;
            detail=o.label+' · '+o.minutes+' min';
        } else if (o.kind === 'continue' || o.to?.new) {
            glyph = 'steps'; label = o.to?.new === 'down' ? 'Descend' : 'Continue'; priority = 1;
            detail = o.label.replace(/^[^:]+: /,'');
        } else if (o.group === 'exits' && o.to === (site.root || site.complex)) {
            glyph = 'exit'; label = 'To the exit'; priority = 2;
        } else if (o.group === 'exits' && Number.isInteger(here?.section) && Number.isInteger(dest?.section)) {
            const floors = dest.level - here.level;
            const back = (floors || dest.section - here.section) < 0;
            glyph = 'steps'; route = back ? 'back' : glyph; priority = back ? 3 : 1;
            label = floors > 0 ? 'Descend' : floors < 0 ? 'Ascend' : back ? 'Back' : 'Continue';
        } else if (o.group === 'exits' && o.to === previous) {
            glyph = 'steps'; route = 'back'; label = 'Back'; priority = 3;
        } else if (o.kind==='go' && (dest?.wildCamp || dest?.ruin) && dest.parent===site.at) {
            glyph='steps'; route='discovery'; priority=3;
            label=dest.ruin?'Dungeon · Rank '+dest.dungeon.rank.min:'Camp';
            detail=dest.name+(o.minutes!=null?' · '+o.minutes+' min':'');
        } else if (o.group === 'out' && o.tags.includes('Guild') && !o.more) {
            glyph = 'atlas'; label = 'Exit to guild'; priority = 3;
        } else if (o.group === 'underway') {
            glyph = 'steps'; label = o.label; priority = 4;
        } else if (o.group === 'here' && here?.parent === o.to && here.kind === 'interior') {
            glyph = 'exit'; label = 'Leave'; priority = 4;
        } else if (o.scope === 'action' && o.group === 'here' && dest?.kind === 'interior' && dest.parent === here?.id) {
            glyph = 'door'; label = dest.name; priority = 5;
        } else if (o.kind==='go' && o.to===previous && o.group==='here' && !site.complex) {
            glyph='steps'; route='back'; label='Back'; priority=3;
            detail=o.label+(o.minutes!=null?' · '+o.minutes+' min':'');
        } else continue;
        ways.push({key:o.key,glyph,route:route || glyph,label,priority,detail,title:[o.label,o.sub].filter(Boolean).join(' · ')});
    }
    return ways.sort((a,b)=>a.priority-b.priority).slice(0,4);
}
