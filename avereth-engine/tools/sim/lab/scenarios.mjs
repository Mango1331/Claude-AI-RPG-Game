// Tactical Simulation Lab · T1 scenario set (paired seeds 9000+). Mid-difficulty cells from a greedy/klite sweep,
// plus two hopeless fights. Potions: 2 healing, 1 mana/stamina.
export const SCENARIOS = [
  { id: 'F-W8-goblin+shaman', cls: 'warrior', level: 8, foes: [{ anchor: 'goblin_shaman', level: 8, count: 2 }], band: 'MEDIUM' },
  { id: 'F-R8-shaman2', cls: 'rogue', level: 8, foes: [{ anchor: 'goblin_shaman', level: 8, count: 2 }], band: 'MEDIUM' },
  { id: 'F-M8-shaman2', cls: 'mage', level: 8, foes: [{ anchor: 'goblin_shaman', level: 8, count: 2 }], band: 'MEDIUM' },
  { id: 'F-W12-shaman2', cls: 'warrior', level: 12, foes: [{ anchor: 'goblin_shaman', level: 12, count: 2 }], band: 'MEDIUM' },
  { id: 'F-M12-boar-elite', cls: 'mage', level: 12, foes: [{ anchor: 'boar', level: 13, type: 'elite', count: 1 }], band: 'SHORT' },
  { id: 'F-M5-goblin2', cls: 'mage', level: 5, foes: [{ anchor: 'goblin', level: 6, count: 2 }], band: 'MEDIUM' },
  { id: 'F-R6-wolfpack4', cls: 'rogue', level: 6, foes: [{ anchor: 'wolf', level: 7, count: 4 }], band: 'SHORT' },
  { id: 'E-W17-shaman2', cls: 'warrior', level: 17, foes: [{ anchor: 'goblin_shaman', level: 17, count: 2 }], band: 'MEDIUM' },
  { id: 'F-R8-bear-elite (hopeless)', cls: 'rogue', level: 8, foes: [{ anchor: 'bear', level: 9, type: 'elite', count: 1 }], band: 'SHORT' },
  { id: 'F-W5-bear-boss (hopeless)', cls: 'warrior', level: 5, foes: [{ anchor: 'bear', level: 8, type: 'boss', count: 1 }], band: 'SHORT' },
].map((s) => ({ ...s, potions: { hp: 2, res: 1 } }));
