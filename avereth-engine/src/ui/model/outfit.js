// Shared by the fitting room and the receipt. A proposal is never a source of worn gear.
export const slotText = { weapon:'Waffe', armor:'Rüstung', offhand:'Nebenhand', clothing:'Kleidung' };

export function outfitSummary(events, content) {
    const changes = [];
    for (const { t, d } of events) {
        if (t !== 'item.equipped' || d.id !== 'pc' || !Object.hasOwn(slotText, d.slot)) continue;
        const label = slotText[d.slot];
        const item = typeof d.item === 'string' ? content.items.get(d.item) : d.item;
        changes.push(d.item === null ? label + ' abgelegt' : label + ' → ' + (item?.name || 'angelegt'));
    }
    return changes.join(' · ') || 'Ausrüstung unverändert';
}
