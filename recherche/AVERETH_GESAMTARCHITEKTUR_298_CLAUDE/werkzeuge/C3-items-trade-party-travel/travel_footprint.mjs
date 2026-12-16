import { analyse } from './fnmap.mjs';
const re = /^(go|journey\.continue|road|way|travel|arriv|move|place|dungeon|living|room|gate|desk|leg|step|section|frame|mark|guide|reach|enter|exit|approach|madeDestination|opensEnd|resolvePlace|bookArrival|passed|near|scene|halt|admitPresence|settle|town|journey|location|coupled|waiting|known|named|explicitTravel|searchThere)/i;
for (const file of ['src/v4/commands.js','src/v4/world.js','src/v4/runtime.js','src/context.js','src/v4/extract.js','src/v4/firewall.js','src/v4/planner.js']) {
  const a = analyse(file);
  const top = a.fns.filter(f => re.test(f.name));
  const outer = top.filter(f => !top.some(g => g !== f && g.start <= f.start && g.end >= f.end && (g.end-g.start) > (f.end-f.start)));
  // exclude applyWorld itself
  const o2 = outer.filter(f => f.name !== 'applyWorld');
  const total = o2.reduce((n, f) => n + f.end - f.start + 1, 0);
  console.log(`${file}: ${o2.length} Reise-/Ortsfunktionen, ${total} Z.; größte: ` + o2.sort((x,y)=>(y.end-y.start)-(x.end-x.start)).slice(0,12).map(f => `${f.name}(${f.end-f.start+1})`).join(', '));
}
for (const f of ['src/v4/movement.js','src/v4/arrival.js','src/v4/travel_options.js','src/v4/travel_continuation.js','src/v4/known_routes.js','src/v4/camp.js','src/v4/field.js','src/v4/field_action.js','src/v4/geography.js','src/v4/geography_data.js','src/v4/place_book.js','src/v4/place_refs.js','src/v4/settlement.js','src/v4/domain.js','src/v4/local_context.js','src/v4/habitats.js','src/v4/dungeon.js','src/v4/living.js','src/v4/sections.js','src/v4/continuation.js','src/v4/delivery.js','src/v4/quarry.js']) {
  try { const a = analyse(f); console.log(`${f}: ${a.lines} Z., ${a.regexes.length} Regex, ${a.tagged}/${a.comments} Kommentare mit Herkunftsmarke`); } catch (e) { console.log(f, e.message); }
}
