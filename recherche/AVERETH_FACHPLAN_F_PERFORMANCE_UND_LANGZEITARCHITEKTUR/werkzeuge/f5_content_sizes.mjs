// F5: Groessen inhaltlicher Festtexte (.279), nur lesend.
//   node f5_content_sizes.mjs <checkout>/avereth-engine
import fs from 'node:fs'; import path from 'node:path';
const E = path.resolve(process.argv[2]);
const { loadContentPack } = await import(path.join(E, 'src/content.js'));
const { gearMarketText } = await import(path.join(E, 'src/v4/items.js'));
const { V4_OUTPUT_LINE } = await import(path.join(E, 'src/context.js'));
const content = await loadContentPack(async (n) => JSON.parse(fs.readFileSync(path.join(E, 'content', n), 'utf8')));
const t = (x) => `${x.length} chars ~${Math.ceil(x.length / 4.3)} tok(/4.3)`;
console.log('world_area outdoor danger texts:', t(Object.values(content.monsters.outdoor).map(p => p.danger).join(' ')));
console.log('gear_market (narrator, balance):', t(gearMarketText(content, true)));
console.log('GEAR MARKET (catalog):', t(gearMarketText(content, false, 'catalog')));
for (const [k, v] of Object.entries(content.narrator.situational_rules || {})) console.log('situational rule', k, t(v));
console.log('lore entries', content.lore.length, 'avg', Math.round(content.lore.reduce((a, l) => a + l.text.length, 0) / content.lore.length), 'chars');
console.log('V4_OUTPUT_LINE', t(V4_OUTPUT_LINE));
