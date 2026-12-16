// Kampfregie, Stufe 2 (Kapitel 09): Zeilen der lokalen Quittung mit Bühne (kompakt) und ohne (vollständig), Zeit des Antwortendes (end_ms), Kampfzeit.
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
const E = '/home/user/hc/avereth-engine';
const { foldChat, rec } = await import(E + '/src/host.js');
const { prepareGenerationAsync } = await import(E + '/src/v4/runtime.js');
const { actionPrefix, availableActions } = await import(E + '/src/action_input.js');
const { naturalText } = await import(E + '/src/action_text.js');
const { loadProductContent } = await import(E + '/tests/helpers.js');
const content = await loadProductContent();
const j = JSON.parse(gunzipSync(readFileSync(E + '/tests/ui/fixtures/scenarios.json.gz')));
for (const [scen, cut, skill, mode] of [['s07_kampf', 75, 'mage.flame_lance', 'mechanical'], ['s09_party', 31, 'mage.arcane_wave', 'mechanical']]) for (const stage of [true, false]) {
  const chat = structuredClone(j.scenarios[scen].chat.slice(0, cut));
  const out = [];
  for (let n = 0; n < 14; n++) {
    const s = foldChat(chat).state;
    if (n > 0 && !s.encounter) break;
    const foes = availableActions(s, content).targets.filter((t) => t.hostile); if (!foes.length) break;
    const sel = { id: 'h' + n, kind: 'attack', skill, target: foes[0].id, approach: true };
    const text = naturalText(sel, s, content);
    chat.push({ is_user: true, mes: text, extra: { avereth_action_input: { v: 1, id: 'i' + n, revision: 1, selection: sel, mode: 'hud_roleplay', base_revision: actionPrefix(chat), text, label: 'L', generated: true } } });
    const r = await prepareGenerationAsync(chat, content, { settings: { planner: true, combatNarration: mode, combatStage: stage }, llm: async () => null });
    const u = chat.length - 1; const L = rec(chat[u]).combat_local;
    if (r.action !== 'panels') { out.push('told'); break; }
    out.push(`${r.panels.join('\n').split('\n').filter(l => !l.startsWith('```')).length}L/${L.end_ms}ms${L.minutes ? '/' + L.minutes + 'min' : ''}`);
    chat[u].is_system = true;
    chat.push({ name: 'Avereth System', is_user: false, is_system: true, mes: r.panels.join('\n'), extra: { type: 'comment', avereth_panel: true } });
  }
  console.log(scen, mode, 'stage', stage, out.join(' '));
}
