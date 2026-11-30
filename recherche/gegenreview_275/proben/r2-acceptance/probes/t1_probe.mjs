// T1: why does the mutation "pane lists hidden features" survive e8_growth? U20 at 31/35/53.
import fs from 'node:fs'; import path from 'node:path'; import { gunzipSync } from 'node:zlib';
const E = path.resolve(process.argv[2]); const imp = (p) => import(path.join(E, p));
const { loadProductContent } = await imp('tests/helpers.js'); const { foldChat } = await imp('src/host.js');
const { featuresAt } = await imp('src/v4/features.js');
const { presentModel } = await imp('src/ui/model/panes.js'); const { presentHtml } = await imp('src/ui/view/hub.js');
const content = await loadProductContent();
const U20 = JSON.parse(gunzipSync(fs.readFileSync(path.join(E, 'tests/v4/fixtures/user20_270.json.gz')))).chat;
for (const n of [31, 35, 53]) {
  const s = foldChat(U20, n).state;
  const all = Object.values(s.features || {}).filter((f) => f.at === s.scene.at).map((f) => ({ id: f.id, name: f.name, hidden: f.hidden, status: f.status }));
  const fa = featuresAt(s, s.scene.at).map((f) => ({ id: f.id, name: f.name, hidden: f.hidden }));
  const m = presentModel(s, content);
  console.log(n, 'at', s.scene.at, '\n  s.features here:', JSON.stringify(all), '\n  featuresAt:', JSON.stringify(fa), '\n  model.features:', JSON.stringify(m.features));
}
