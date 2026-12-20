// Probe 7: what mercy costs at each rank (defeat XP of a sapient human foe of the PC's own band, normal and elite)
const E = '/home/user/Claude-AI-RPG-Game/avereth-engine';
const { loadProductContent } = await import(E + '/tests/helpers.js');
const { defeatXp } = await import(E + '/src/progression.js');
const { rankOf } = await import(E + '/src/derived.js');
const c = await loadProductContent();
for (const lv of [3, 10, 20, 35, 50, 65, 80, 95]) {
  const r = rankOf(lv, c);
  const normal = defeatXp(lv, 'normal', r, c), elite = defeatXp(lv, 'elite', r, c);
  const need = lv * 100;
  console.log(`foe L${lv} (${r}) vs PC rank ${r}: kill ${normal} XP (elite ${elite}); spared 0 XP; executed after yielding ${normal} XP · PC at L${lv} needs ${need} XP → mercy forgoes ${(100 * normal / need).toFixed(0)}% of a level`);
}
