// Player strategies as parameter sets. One generic decision procedure (adventurer.mjs) reads them; a new strategy is a
// new entry, not new code. Values are assumptions to compare behaviours, not recommendations.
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
        gear: 'instant', potion_stock: 4, comfort: 1, sell: 1, manuals: ['F', 'E'], reserve: 60, min_gain: 0.05, work_offset: [-2, -1, 1], dungeon_share: 0,
    },
    auftraggeber: {
        label: 'Auftraggeber: lässt Grundart, Qualität und Effekt anfertigen (nur wo Auftrag existiert), sonst Sofortkauf',
        gear: 'commission', potion_stock: 2, comfort: 0.5, sell: 1, manuals: ['F', 'E'], reserve: 30, min_gain: 0.2, horizon_inputs: 60, work_offset: [-1, 1, 3], dungeon_share: 0.1,
    },
    auktionsjaeger: {
        label: 'Auktionsjäger: liest den Wochenkatalog, reist zum Markttag, bietet bis zum eigenen Nutzwert; sonst Sofortkauf',
        gear: 'auction', potion_stock: 2, comfort: 0.5, sell: 1, manuals: ['F', 'E'], reserve: 30, min_gain: 0.2, bid_premium: 0.25, work_offset: [-1, 1, 3], dungeon_share: 0.1,
    },
    gruppe: {
        label: 'Gruppe: ein Begleiter erhält einen Lohnanteil und stärkt die Kampfkraft; sonst wie Sofortkäufer',
        gear: 'instant', potion_stock: 2, comfort: 0.5, sell: 1, manuals: ['F', 'E'], reserve: 30, min_gain: 0.05, work_offset: [0, 1, 3], dungeon_share: 0.15,
        party_share: 0.33, party_power_le: 1.5,
    },
    draufgaenger: {
        label: 'Draufgänger: Quests deutlich über dem eigenen Level, Dungeons, kauft sofort',
        gear: 'instant', potion_stock: 3, comfort: 0.3, sell: 1, manuals: ['F', 'E'], reserve: 30, min_gain: 0.05, work_offset: [0, 2, 5], dungeon_share: 0.3,
    },
};
