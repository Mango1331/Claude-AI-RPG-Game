// secrecy-cards F4: "Angreifen…" on a person card. What the click leads to, computed with the product's own functions
// and a literal Node replica of the two composer expressions it depends on (src/action_composer.js:301-303, :329-335,
// :382-383): is "Kampf beginnen" drawn at all, which target buttons it shows after the mark, and what choosing each
// attack skill then gives (selectChoice -> validateActionSelection -> explain(reason) = the hint line).
import path from 'node:path'; import fs from 'node:fs'; import { gunzipSync } from 'node:zlib';
const ENGINE = process.env.ENGINE || new URL('../engine/', import.meta.url).pathname;
const imp = (p) => import(path.join(ENGINE, p));
const { foldChat } = await imp('src/host.js');
const { peopleModel } = await imp('src/ui/model/people.js');
const ai = await imp('src/action_input.js');
const { loadProductContent } = await imp('tests/helpers.js');
const content = await loadProductContent();
const SC = JSON.parse(gunzipSync(fs.readFileSync(path.join(ENGINE, 'tests/ui/fixtures/scenarios.json.gz')))).scenarios;
const U20 = JSON.parse(gunzipSync(fs.readFileSync(path.join(ENGINE, 'tests/v4/fixtures/user20_270.json.gz')))).chat;
export function afterMark(s, id) {
  const projected = ai.availableActions(s, content), options = projected.actions, targets = projected.targets;
  const actions = options.filter((a) => a.kind !== 'use' && (s.encounter || a.kind === 'attack')); // no active combat panel outside a fight
  const startFight = !s.encounter && targets.length && actions.length;                        // :333
  const choice = { target: id, openFight: true };                                                  // :301
  const aims = targets.filter((t) => (projected.tactical ? t.hostile || t.id === choice.target : true)).map((t) => t.label + (t.id === id ? ' [pressed]' : ''));  // :383
  const skills = actions.filter((a) => a.kind === 'attack').map((a) => {
    const sel = { id: 'x', kind: 'attack', skill: a.skill, target: id, approach: false };
    const v = ai.validateActionSelection(sel, s, content);
    return `${a.label}: ${v.ok ? 'draft made' : 'hint "' + v.reason + '"'}`;
  });
  return { fightControlDrawn: !!startFight, open: !!startFight, targetsInList: targets.map((t) => t.label), aimButtons: aims, markedIsInList: targets.some((t) => t.id === id), skillsAfterChoosing: startFight ? skills : '(no skill buttons: the control is not drawn)' };
}
const cases = [['s08_handel', SC.s08_handel.chat, 55], ['s01_stadt', SC.s01_stadt.chat, 67], ['s02_gildenbrett', SC.s02_gildenbrett.chat, 15], ['s07_kampf', SC.s07_kampf.chat, 25], ['s09_party', SC.s09_party.chat, 41], ['user20', U20, 13], ['user20', U20, 53]];
for (const [k, chat, n] of cases) {
  const s = foldChat(chat, n).state;
  console.log(`\n${k}@${n} at ${s.scene.place} (encounter ${!!s.encounter})`);
  for (const p of peopleModel(s, content)) {
    if (!p.actions.attack) { console.log(`  card ${p.label}: no Angreifen…`); continue; }
    console.log(`  card ${p.label} (${p.hostile ? 'feindlich' : 'nicht feindlich'}): Angreifen… ->`, JSON.stringify(afterMark(s, p.id)));
  }
}
