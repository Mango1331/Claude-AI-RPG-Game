// The same chat (made on .275 by probe_r1_gate.mjs) folded by the .270 engine: would .270 draw "Weitere Aktionen / Ziele"?
import fs from 'node:fs';
import path from 'node:path';
const E = path.resolve(process.argv[2]);
const imp = (p) => import(path.join(E, p));
const { loadProductContent } = await imp('tests/helpers.js');
const { foldChat } = await imp('src/host.js');
const { availableActions } = await imp('src/action_input.js');
const content = await loadProductContent();
const chat = JSON.parse(fs.readFileSync(process.argv[3], 'utf8'));
const f = foldChat(chat), s = f.state, a = availableActions(s, content);
console.log('.270 fold: errors', f.errors.length, 'failures', f.failures.length, 'at', s.scene.at, 'present', JSON.stringify(s.scene.present), 'targets', a.targets.length, 'tactical', a.tactical);
console.log('.270 action_composer.js:182 draws "Weitere Aktionen / Ziele" only if !tactical && targets.length:', !a.tactical && a.targets.length > 0);
