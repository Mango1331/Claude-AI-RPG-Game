// Player strategies as parameter sets. One generic decision procedure (adventurer.mjs) reads them; a new strategy is a
// new entry, not new code. Values are assumptions to compare behaviours, not recommendations.
// party_power_le is a provisional strength bonus of the companions in level equivalents until Tactical Lab rows with
// a party field replace it (WIRT-GPT-07). work_offset is the PREFERENCE by which the PC picks among the board's offers;
// the offers themselves come from the area's danger, not from the PC's level (WIRT-GPT-04).
// profile: the COMBAT profile of the shared list (Tactical Lab 05_FACHPLAN §2.2: anfänger, natürlich, vorsichtig, erfahren,
// draufgänger); a purchase strategy is not a combat profile, it only names which one it uses (default natürlich).
export const STRATEGIES = {
    beobachtet: {
        label: 'Beobachtet: kauft keine Ausrüstung, Handbuch F, wenig Dienste (Ist-Verhalten der Aufnahmen)',
        gear: 'none', potion_stock: 0, comfort: 0.35, sell: 0.6, manuals: ['F'], reserve: 20, work_offset: [-1, 1, 3], dungeon_share: 0,
    },
    sofortkaeufer: {
        label: 'Sofortkäufer: kauft vor Ort das beste bezahlbare Upgrade, sobald Gold reicht',
        gear: 'instant', potion_stock: 2, comfort: 0.5, sell: 1, manuals: ['F', 'E'], reserve: 30, min_gain: 0.05, work_offset: [-1, 1, 3], dungeon_share: 0.1,
    },
    zielsparer: {
        label: 'Zielsparer: wählt ein Ziel im Horizont von 60 Eingaben, spart, reist dafür',
        gear: 'target', horizon_inputs: 60, travel: true, potion_stock: 2, comfort: 0.5, sell: 1, manuals: ['F', 'E'], reserve: 30, min_gain: 0.2, work_offset: [-1, 1, 3], dungeon_share: 0.1,
    },
    vorsichtig: {
        label: 'Vorsichtig: Vorrat 4 Tränke, Herberge jede Nacht, Quests eher unter dem eigenen Level, kauft sofort',
        profile: 'vorsichtig', gear: 'instant', potion_stock: 4, comfort: 1, sell: 1, manuals: ['F', 'E'], reserve: 60, min_gain: 0.05, work_offset: [-2, -1, 1], dungeon_share: 0,
    },
    auftraggeber: {
        label: 'Auftraggeber: lässt Grundart, Qualität und Effekt anfertigen (nur wo Auftrag existiert), sonst Sofortkauf',
        gear: 'commission', potion_stock: 2, comfort: 0.5, sell: 1, manuals: ['F', 'E'], reserve: 30, min_gain: 0.2, horizon_inputs: 60, work_offset: [-1, 1, 3], dungeon_share: 0.1,
    },
    auktionsjaeger: {
        label: 'Auktionsjäger: liest den Wochenkatalog, reist zum Markttag, bietet bis zum eigenen Nutzwert; sonst Sofortkauf',
        gear: 'auction', potion_stock: 2, comfort: 0.5, sell: 1, manuals: ['F', 'E'], reserve: 30, min_gain: 0.2, bid_premium: 0.25, work_offset: [-1, 1, 3], dungeon_share: 0.1,
    },
    gruppe1: {
        label: 'Gruppe mit einem Begleiter: Lohn, Quest-XP, Kampf-XP und Münzbeute werden wie in der Engine gleich geteilt (splitPool, PC zuerst); Verkaufserlös nach Vereinbarung gleich geteilt; sonst wie Sofortkäufer',
        gear: 'instant', potion_stock: 2, comfort: 0.5, sell: 1, manuals: ['F', 'E'], reserve: 30, min_gain: 0.05, work_offset: [0, 1, 3], dungeon_share: 0.15,
        companions: 1, party_power_le: 1.5,
    },
    gruppe2: {
        label: 'Gruppe mit zwei Begleitern: Teilung wie gruppe1 auf drei Beteiligte; Kampfkraftzuschlag vorläufig',
        gear: 'instant', potion_stock: 2, comfort: 0.5, sell: 1, manuals: ['F', 'E'], reserve: 30, min_gain: 0.05, work_offset: [0, 2, 4], dungeon_share: 0.15,
        companions: 2, party_power_le: 2.5,
    },
    draufgaenger: {
        label: 'Draufgänger: Quests deutlich über dem eigenen Level, Dungeons, kauft sofort',
        profile: 'draufgänger', gear: 'instant', potion_stock: 3, comfort: 0.3, sell: 1, manuals: ['F', 'E'], reserve: 30, min_gain: 0.05, work_offset: [0, 2, 5], dungeon_share: 0.3,
    },
};
