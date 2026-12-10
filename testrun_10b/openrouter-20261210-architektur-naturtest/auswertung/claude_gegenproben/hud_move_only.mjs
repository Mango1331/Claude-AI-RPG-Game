// TEMPORÄRE GEGENPROBE (Claude-Gegenreview, kein Produktcode): HUD-Annäherung allein vor Kampfbeginn.
import fs from 'node:fs';
const R = process.env.ROOT;
const { foldChat } = await import(R + '/src/host.js');
const { loadProductContent } = await import(R + '/tests/helpers.js');
const { validateActionSelection } = await import(R + '/src/action_input.js');
const content = await loadProductContent();
const chat = fs.readFileSync(process.argv[2],'utf8').trim().split('\n').map(l => JSON.parse(l)).slice(1);
const s = foldChat(chat, Number(process.argv[3])).state;
const t = process.argv[4];
for (const sel of [{id:'m',kind:'move',dir:'closer',target:t},{id:'s',kind:'sprint',dir:'closer',target:t}]) {
  const v = validateActionSelection(sel, s, content);
  console.log(sel.kind, v.ok ? 'OK' : 'REFUSED: ' + v.reason);
}
