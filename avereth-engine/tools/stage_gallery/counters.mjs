// Display-only scale studies. Copy the presentation, never a transaction,
// receipt, selection, scene state or player message.
export function counterSamples(sale) {
    const { counter, plate, scene } = sale;
    if (!counter?.sale || !plate?.gold) throw new Error('Expected a sale with a gold plate');
    return [[5,'Kleingeld'], [25,'Ein Stapel'], [75,'Mehrere Stapel'], [125,'Goldberg']].map(([gold,label]) => ({
        group:'Handel', name:`Labor · ${label} · ${gold} Gold`, source:'Labor · Symbolische Betragsprobe ohne Buchung',
        scene, counter:{ ...structuredClone(counter), change:gold }, plate:{ ...structuredClone(plate), gold },
    }));
}
