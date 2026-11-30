// r2-page (C): how often a closed travel card (its reason drawn INSIDE the 45 %-opaque button) is shown in archived states
import { load, scenarios, user20, loadJsonl, prefixStates } from './lib.mjs';
const L = await load();
const SC = scenarios();
const chats = [...Object.entries(SC).map(([k, v]) => [k, v.chat]), ['user20', user20().chat], ['guild-warrior-843', loadJsonl('testrun_10b/archiv/batch-20261103-171839Z/originals/001-guild-warrior.chat.jsonl.gz')]];
let states = 0, withDisabled = 0; const reasons = new Map();
for (const [label, chat] of chats) for (const { state } of prefixStates(L.host, chat)) {
  if (!state.meta?.started || !state.entities?.pc?.sheet) continue;
  states++;
  const t = L.travel.travelOptions(state, L.content);
  if (t.blocked) continue;
  const d = t.options.filter((o) => o.disabled);
  if (d.length) withDisabled++;
  for (const o of d) reasons.set(o.disabled, (reasons.get(o.disabled) || 0) + 1);
}
console.log(`states ${states}; states whose travel pane shows at least one closed card: ${withDisabled}`);
for (const [r, n] of [...reasons.entries()].sort((a, b) => b[1] - a[1]).slice(0, 12)) console.log(String(n).padStart(6), r);
