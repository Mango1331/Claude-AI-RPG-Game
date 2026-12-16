// Kampfregie, Stufe 2 (Kapitel 09): Suche nach einer Fixture-Lage, in der hybrid_strict eine Runde lokal ließe (keine gefunden).
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
const E = '/home/user/hc/avereth-engine';
const { loadProductContent } = await import(E + '/tests/helpers.js');
const { foldChat, rec } = await import(E + '/src/host.js');
const { prepareGenerationAsync } = await import(E + '/src/v4/runtime.js');
const { actionPrefix, availableActions } = await import(E + '/src/action_input.js');
const { naturalText } = await import(E + '/src/action_text.js');
const content = await loadProductContent();
const sc = JSON.parse(gunzipSync(readFileSync(E + '/tests/ui/fixtures/scenarios.json.gz'))).scenarios;
for (const [k, n, skill] of [['s01_stadt', 21, 'mage.arcane_wave'], ['s01_stadt', 37, 'mage.arcane_wave'], ['s01_stadt', 49, 'mage.arcane_wave'], ['s01_stadt', 96, 'mage.arcane_wave'], ['s01_stadt', 96, 'mage.basic_attack'], ['s01_stadt', 97, 'mage.arcane_wave'], ['s01_stadt', 97, 'mage.flame_lance'], ['s01_stadt', 97, 'mage.basic_attack']]) {
  const chat = structuredClone(sc[k].chat.slice(0, n));
  const s = foldChat(chat).state;
  if (!s.encounter) { console.log(k, n, 'no encounter'); continue; }
  const target = availableActions(s, content).targets.find((t) => t.hostile)?.id;
  const selection = { id: `h${chat.length}`, kind: 'attack', skill, target, approach: true };
  const mes = naturalText(selection, s, content);
  chat.push({ is_user: true, mes, extra: { avereth_action_input: { v: 1, id: `i${chat.length}`, revision: 1, selection, mode: 'hud_roleplay', base_revision: actionPrefix(chat), text: mes, label: 'Angriff', generated: true } } });
  const r = await prepareGenerationAsync(chat, content, { settings: { planner: true, combatNarration: 'hybrid_strict', combatStage: true }, llm: async () => null });
  const R = rec(chat.at(-1));
  console.log(k, n, target, r.action, JSON.stringify(R?.combat_local ? { local: R.combat_local.reason } : R?.combat_cue ? { reason: R.combat_cue.reason, beats: R.combat_cue.beats.map(b => b.id) } : null));
}
