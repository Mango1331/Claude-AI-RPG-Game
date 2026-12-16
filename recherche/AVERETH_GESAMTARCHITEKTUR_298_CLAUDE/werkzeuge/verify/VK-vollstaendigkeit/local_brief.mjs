// Prints the narrator's LOCAL SETTING line for a few atlas places (read-only use of A0 modules)
const root = '/home/user/a0/avereth-engine/src/v4/';
const { localBrief } = await import(root + 'local_context.js');
const { atlasPlaces } = await import(root + 'geography.js');
for (const atlas of ['town.alderwatch', 'vale-09c', 'vale-01a', 'dusk-02']) {
  const row = atlasPlaces.get(atlas);
  if (!row) { console.log('no row', atlas); continue; }
  const s = { places: { 'loc.x': { id: 'loc.x', name: row.name, kind: row.kind, atlas } }, scene: { at: 'loc.x' }, quests: {} };
  try { console.log(atlas, '=>', localBrief(s, [], 'look around')); } catch (e) { console.log(atlas, 'ERR', e.message); }
}
