// F5: the three cited turns, card as projection.turns builds it, and the System panel line of the same turn.
import path from 'node:path'; import fs from 'node:fs'; import { gunzipSync } from 'node:zlib';
const ENGINE = process.env.ENGINE || new URL('../engine/', import.meta.url).pathname;
const imp = (p) => import(path.join(ENGINE, p));
const { foldChat, rec } = await imp('src/host.js');
const { turnChanges } = await imp('src/ui/model/turn_changes.js');
const { turnCardHtml } = await imp('src/ui/view/turncard.js');
const { loadProductContent } = await imp('tests/helpers.js');
const content = await loadProductContent();
const SC = JSON.parse(gunzipSync(fs.readFileSync(path.join(ENGINE, 'tests/ui/fixtures/scenarios.json.gz')))).scenarios;
for (const [k, u, r] of [['s07_kampf', 19, 20], ['s08_handel', 51, 52], ['s01_stadt', 109, 110]]) {
  const chat = SC[k].chat;
  const before = foldChat(chat, u).state, after = foldChat(chat, r + 1).state;
  const p = rec(chat[u]), a = rec(chat[r]);
  const o = p.events.findLast((e) => e.t === 'outcome.recorded')?.d?.outcome;
  const m = turnChanges(before, after, p, a, content);
  console.log(`\n${k} ${u}/${r}: "${String(chat[u].mes).slice(0, 110)}"`);
  console.log('  GOs:', JSON.stringify((o?.auth?.gos || []).map((g) => g.to || g.newName)), '| scene.moved in the answer:', JSON.stringify((a.events || []).filter((e) => e.t === 'scene.moved').map((e) => e.d.at)), '| at after:', after.scene.at, '| extraction:', a.extraction?.status);
  console.log('  refused steps:', JSON.stringify((o?.resolutions || []).filter((x) => x.status === 'refused').map((x) => `${x.seq}:${x.type}:${x.reason}`)));
  console.log('  card:', JSON.stringify(m.items.map((i) => i.text)));
  console.log('  card HTML present:', !!turnCardHtml(m));
  const panel = String(a.panel || chat[r].extra?.avereth?.panel || '').split('\n').filter((l) => /arrival pending|NOT DONE|NOT POSSIBLE/.test(l));
  console.log('  stored System panel lines:', JSON.stringify(panel).slice(0, 400));
}
