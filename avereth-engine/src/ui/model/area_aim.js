// .281 (GPT-280-05; Kanon §5 "Kein First Strike", FV4, ENT-308): what an area attack of the action draft aims at. A foe he
// chose stays his target, a band he chose stays his band; the one never stands in for the other. The rows are the engine's
// own band choices (action_input.js actionBands, or the composer's rows of a combination); nothing is measured here.

/**
 * @param {{band: string, target: string, targets: string[]}[]} rows the bands this attack can be aimed at now
 * @param {{aim?: 'target'|'band', target?: string|null, band?: string|null}} choice what he chose last in the draft
 * @returns {{aim: 'target'|'band', target: string, band: string} | {missing: 'target'|'band'}}
 */
export function areaAim(rows, choice) {
    if (choice.aim === 'target' && choice.target) {
        // a chosen foe that no band of this attack reaches is no choice of a band (no fallback to an earlier band click)
        const row = rows.find((b) => b.targets.includes(choice.target));
        return row ? { aim: 'target', target: choice.target, band: row.band } : { missing: 'target' };
    }
    const row = rows.find((b) => b.band === choice.band && (!choice.reference || choice.reference===b.target));
    return row ? { aim: 'band', target: row.target, band: row.band } : { missing: 'band' };
}

/** The draft label's aim: "Ziel <name>" for a chosen foe, "Band <band>" for a chosen band, else the plain target. */
export function aimLabel(selection, name) {
    if (selection.band && selection.aim === 'target') return ` → Target ${name(selection.target)}`;
    if (selection.band) return ` → Band ${selection.band}`;
    return selection.target ? ` → ${name(selection.target)}` : '';
}

// Shared by the selected draft and the combat stage. Describe possible turns,
// never a guaranteed hit, target or tie result.
export function openingWarning(p, name) {
    const group=p?.responders>1?p.responders+' enemies may act':'';
    if(!p?.ahead?.length)return group && group+' before your next choice';
    const twice=p.ahead.map(name).join(', ')+' may act twice before your next choice';
    return group?group+' · '+twice:twice;
}
