// "nicht übernommen" (b): with an attack about to begin (pending_combat) a card offers "Angreifen…"; is "Kampf beginnen"
// then the one fight control (drawn: no encounter, targets, attack actions) and does the engine take the attack?
import fs from 'node:fs'; import path from 'node:path'; import { gunzipSync } from 'node:zlib';
const E = path.resolve(process.argv[2]); const imp = (p) => import(path.join(E, p));
const { loadProductContent } = await imp('tests/helpers.js'); const { foldChat } = await imp('src/host.js');
const { peopleModel } = await imp('src/ui/model/people.js');
const { availableActions, validateActionSelection } = await imp('src/action_input.js');
const content = await loadProductContent();
const SC = JSON.parse(gunzipSync(fs.readFileSync(path.join(E, 'tests/ui/fixtures/scenarios.json.gz')))).scenarios;
const U20 = JSON.parse(gunzipSync(fs.readFileSync(path.join(E, 'tests/v4/fixtures/user20_270.json.gz')))).chat;
let found = 0;
for (const [name, chat] of [...Object.entries(SC).map(([k, v]) => [k, v.chat]), ['u20', U20]]) {
  for (let n = 2; n <= chat.length; n++) {
    if (!chat[n - 1] || chat[n - 1].is_user) continue;
    const s = foldChat(chat, n).state;
    if (!s.pending_combat?.length || s.encounter) continue;
    found++;
    const cards = peopleModel(s, content).filter((c) => c.actions.attack);
    const a = availableActions(s, content);
    const atk = a.actions.find((x) => x.kind === 'attack');
    const target = cards[0]?.id;
    const v = atk && target ? validateActionSelection({ id: 'x', kind: 'attack', skill: atk.skill, target, approach: false }, s, content) : null;
    console.log(name, n, 'pending', JSON.stringify(s.pending_combat.map((p) => p.by)), 'cards with Angreifen', cards.length, 'targets', a.targets.length, 'attack actions', a.actions.filter((x) => x.kind === 'attack').length, 'attack valid', v ? v.ok || v.reason : '-');
    if (found >= 6) break;
  }
  if (found >= 6) break;
}
console.log('states with pending_combat found:', found);
