// Shared by the fitting room and the receipt. A proposal is never a source of worn gear.
export const slotText = { weapon:'Weapon', armor:'Armor', offhand:'Off hand', clothing:'Clothing', quiver:'Quiver' };

export function outfitSummary(events, content) {
    const changes = [];
    for (const { t, d } of events) {
        if (t !== 'item.equipped' || d.id !== 'pc' || !Object.hasOwn(slotText, d.slot)) continue;
        const label = slotText[d.slot];
        const item = typeof d.item === 'string' ? content.items.get(d.item) : d.item;
        changes.push(d.item === null ? label + ' unequipped' : label + ' → ' + (item?.name || 'equipped'));
    }
    return changes.join(' · ') || 'Equipment unchanged';
}
