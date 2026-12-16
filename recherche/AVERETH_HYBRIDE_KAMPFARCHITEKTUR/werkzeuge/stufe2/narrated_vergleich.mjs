// Kampfregie, Stufe 2 (Kapitel 09): narrated auf .302 (/home/user/a0) gegen den Kandidaten (/home/user/hc), s07 und s09, mit und ohne Einstellung.
// Zeitfelder im Record ändern den Präfix-Hash (base_revision) auch zwischen zwei Läufen desselben Stands: dieses Feld ist Rauschen.
// narrated (product path) on .302 (/home/user/a0) and on the candidate (/home/user/hc): same chats, same scripted
// replies; compare the narrator context, the player record, the reply record and the fight memory, round by round.
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
const ENGINES = { base: '/home/user/a0/avereth-engine', cand: '/home/user/hc/avereth-engine' };
const PROSE = 'Fire crossed the low hall and the dark answered with claws; Alaric held his ground and drew breath for the next cast.';
async function play(E, scen, cut, skill, settings) {
  const { foldChat, rec } = await import(E + '/src/host.js');
  const { prepareGenerationAsync, processReplyAny, runExtraction } = await import(E + '/src/v4/runtime.js');
  const { actionPrefix, availableActions } = await import(E + '/src/action_input.js');
  const { naturalText } = await import(E + '/src/action_text.js');
  const { loadProductContent } = await import(E + '/tests/helpers.js');
  const content = await loadProductContent();
  const sc = JSON.parse(gunzipSync(readFileSync(E + '/tests/ui/fixtures/scenarios.json.gz'))).scenarios;
  const chat = structuredClone(sc[scen].chat.slice(0, cut));
  const rows = [];
  for (let n = 0; n < 10; n++) {
    const s = foldChat(chat).state;
    if (n > 0 && !s.encounter) break;
    const foes = availableActions(s, content).targets.filter((t) => t.hostile); if (!foes.length) break;
    const sel = { id: 'h' + n, kind: 'attack', skill, target: foes[0].id, approach: true };
    const text = naturalText(sel, s, content);
    chat.push({ is_user: true, mes: text, extra: { avereth_action_input: { v: 1, id: 'i' + n, revision: 1, selection: sel, mode: 'hud_roleplay', base_revision: actionPrefix(chat), text, label: 'L', generated: true } } });
    const r = await prepareGenerationAsync(chat, content, { settings, llm: async () => null });
    const u = chat.length - 1;
    chat.push({ is_user: false, mes: PROSE, extra: {} });
    processReplyAny(chat, u + 1, content, {});
    await runExtraction(chat, u + 1, content, async ({ purpose }) => (purpose.startsWith('extract') ? '{"type":"nothing"}' : null));
    const st = foldChat(chat).state;
    rows.push({ action: r.action, context: r.context?.text ?? null, user: rec(chat[u]), reply: rec(chat[u + 1]), memories: st.memories.filter((m) => m.kind === 'combat').map((m) => m.text), errors: foldChat(chat).errors.length });
  }
  return rows;
}
const strip = (o) => JSON.parse(JSON.stringify(o, (k, v) => (/(^|_)ms$|^at$|durationMs|^started$|^finished$/.test(k) ? undefined : v)));
for (const [scen, cut, skill] of [['s07_kampf', 75, 'mage.flame_lance'], ['s09_party', 31, 'mage.arcane_wave']]) for (const settings of [{ planner: true }, { planner: true, combatNarration: 'narrated', combatStage: true }]) {
  const a = strip(await play(ENGINES.base, scen, cut, skill, settings)), b = strip(await play(ENGINES.cand, scen, cut, skill, settings));
  const diffs = [];
  for (let i = 0; i < Math.max(a.length, b.length); i++) for (const k of ['action', 'context', 'user', 'reply', 'memories', 'errors']) if (JSON.stringify(a[i]?.[k]) !== JSON.stringify(b[i]?.[k])) diffs.push(`R${i + 1}.${k}`);
  console.log(scen, JSON.stringify(settings), 'rounds', a.length, b.length, 'differ:', diffs.join(' ') || 'none');
  for (const d of diffs) { const [r, k] = d.split('.'); const i = Number(r.slice(1)) - 1; const A = JSON.stringify(a[i]?.[k]), B = JSON.stringify(b[i]?.[k]); let p = 0; while (A[p] === B[p]) p++; console.log('  ', d, '|', A.slice(Math.max(0, p - 120), p + 160), '\n   =>', B.slice(Math.max(0, p - 120), p + 160)); }
}
