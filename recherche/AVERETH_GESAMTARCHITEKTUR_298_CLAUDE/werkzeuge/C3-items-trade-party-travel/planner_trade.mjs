import { analyse } from './fnmap.mjs';
for (const file of ['src/v4/planner.js','src/v4/extract.js','src/v4/firewall.js','src/context.js','src/v4/catalog.js','src/knowledge.js','src/party.js','src/v4/agency.js','src/v4/surrender.js']) {
  const a = analyse(file);
  const re = /offer|bid|sale|sell|buy|purchase|pay|price|gold|coin|trade|money|seller|buyer|receipt|card|consent|fee|shop|wares?|goods/i;
  const top = a.fns.filter(f => re.test(f.name));
  // dedupe nested: keep outermost
  const outer = top.filter(f => !top.some(g => g !== f && g.start <= f.start && g.end >= f.end && (g.end-g.start) > (f.end-f.start)));
  const total = outer.reduce((n, f) => n + f.end - f.start + 1, 0);
  console.log(`${file}: ${outer.length} handelsbezogene Funktionen, ${total} Zeilen: ` + outer.map(f => `${f.name}(${f.end-f.start+1})`).join(', ').slice(0, 900));
}
