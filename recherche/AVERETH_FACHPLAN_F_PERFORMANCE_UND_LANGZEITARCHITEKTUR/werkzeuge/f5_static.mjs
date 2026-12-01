// F5: Groesse der statischen Systemprompts von Planner und Extractor fuer zwei Engine-Staende (nur lesend).
//   node f5_static.mjs <checkout .277>/avereth-engine <checkout .279>/avereth-engine
import fs from 'node:fs'; import path from 'node:path';
for (const dir of process.argv.slice(2)) {
  const E = path.resolve(dir);
  const { loadContentPack } = await import(path.join(E, 'src/content.js'));
  const { plannerSystem } = await import(path.join(E, 'src/v4/planner.js'));
  const { extractorSystem, worldVocab } = await import(path.join(E, 'src/v4/extract.js'));
  const content = await loadContentPack(async (n) => JSON.parse(fs.readFileSync(path.join(E, 'content', n), 'utf8')));
  const p = plannerSystem(content.commandVocab, { privateQuests: false });
  const x = extractorSystem(worldVocab(content.deltaVocab, { meta: { ruleset: 2, private_quests: false }, quests: {} }));
  console.log(dir, 'planner system', p.length, 'chars; extractor system', x.length, 'chars');
}
