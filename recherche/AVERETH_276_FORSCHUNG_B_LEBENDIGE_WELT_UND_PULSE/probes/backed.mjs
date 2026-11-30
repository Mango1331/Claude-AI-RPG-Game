const ENG = process.env.ENG; const imp = (p) => import(`${ENG}/${p}`);
const { loadProductContent } = await imp('tests/helpers.js');
const L = await imp('tests/v4/patch8_lib.js');
const { lineage } = await imp('src/v4/domain.js');
const content = await loadProductContent();
const g = await L.campaign(content);
const s = g.state();
for (const at of ['loc.alderwatch.verge', 'loc.alderwatch', 'loc.alderwatch.guild_hall', 'loc.old_crown_catacombs']) {
  const line = s.places[at] ? lineage(s, at) : [];
  console.log(at, line.map((id) => `${id}[${s.places[id]?.kind}${s.places[id]?.population ? ',pop' : ''}${Array.isArray(s.places[id]?.encounter_levels) ? ',lv' + s.places[id].encounter_levels.join('-') : ''}]`).join(' > '));
}
