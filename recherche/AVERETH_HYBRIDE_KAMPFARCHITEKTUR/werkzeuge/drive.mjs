// Drive a real fight of a fixture through the product prepare path with HUD inputs, in each Kampfregie mode.
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
const E = process.env.E || '/home/user/hc/avereth-engine';
const { foldChat, rec } = await import(E + '/src/host.js');
const { prepareGenerationAsync, processReplyAny, runExtraction } = await import(E + '/src/v4/runtime.js');
const { actionPrefix, availableActions, validateActionSelection } = await import(E + '/src/action_input.js');
const { naturalText } = await import(E + '/src/action_text.js');
const { loadProductContent } = await import(E + '/tests/helpers.js');
const content = await loadProductContent();
const j = JSON.parse(gunzipSync(readFileSync(E + '/tests/ui/fixtures/scenarios.json.gz')));
const [scen, cut, skill] = (process.argv[3] || 's07_kampf:75:mage.flame_lance').split(':');
const mode = process.argv[2] || 'hybrid';
const chat = structuredClone(j.scenarios[scen].chat.slice(0, Number(cut)));
const calls = [];
const llm = async ({ purpose, messages }) => { calls.push(purpose); if (purpose === 'extract' || purpose === 'extract_emergency') return '{"type":"nothing"}'; return '{}'; };
const log = [];
for (let n = 0; n < 14; n++) {
  const s = foldChat(chat).state;
  if (n > 0 && !s.encounter) break;
  const av = availableActions(s, content);
  const foes = av.targets.filter((t) => t.hostile);
  if (!foes.length) break;
  const target = foes[0].id;
  const sel = { id: 'h' + n, kind: 'attack', skill, target, approach: true };
  const v = validateActionSelection(sel, s, content);
  if (!v.ok) { log.push({ n, refused: v.reason }); break; }
  const text = naturalText(sel, s, content) || 'attack';
  const input = { v: 1, id: 'i' + n, revision: 1, selection: sel, mode: 'hud_roleplay', base_revision: actionPrefix(chat), text, label: 'L', generated: true };
  chat.push({ is_user: true, mes: text, extra: { avereth_action_input: input } });
  const c0 = calls.length, t0 = performance.now();
  const r = await prepareGenerationAsync(chat, content, { settings: { planner: true, combatNarration: mode }, llm });
  const ms = performance.now() - t0;
  const u = chat.length - 1, rr = rec(chat[u]);
  const o = rr?.events?.findLast((e) => e.t === 'outcome.recorded')?.d?.outcome;
  const entry = { n, action: r.action, ms: +ms.toFixed(1), calls: calls.slice(c0), records: o?.records?.length, ended: !!o?.ended, local: rr?.combat_local?.reason, cue: rr?.combat_cue?.beats?.map((b) => b.id) };
  if (r.action === 'panels') {
    chat[u].is_system = true;
    chat.push({ name: 'Avereth System', is_user: false, is_system: true, mes: '```\n' + r.panels.join('\n\n') + '\n```', extra: { type: 'comment', avereth_panel: true } });
    entry.panel = r.panels[0].split('\n').slice(0, 3).join(' | ');
  } else if (r.action === 'context') {
    const since = r.context.sections?.find((x) => x.name === 'combat_since');
    entry.sinceKeys = since ? Object.keys(since) : null; {const t=String(r.context.text);const a=t.indexOf('COMBAT SINCE')>=0?t.indexOf('COMBAT SINCE'):t.indexOf('COMBAT BEAT');entry.since=a>=0?t.slice(a,a+1800).split('\n').filter((l,i,arr)=>i<arr.length).slice(0,12).join('\n'):null;} entry.sinceTok = since?.tokens; entry.ctxHasSince = String(r.context.text).includes('COMBAT SINCE') || String(r.context.text).includes('COMBAT BEAT');
    entry.ctxTok = r.context.tokens ?? r.context.diagnostics?.tokens;
    chat.push({ is_user: false, is_system: false, mes: 'The fight goes on, blow for blow.', extra: {} });
    const id = chat.length - 1;
    const p = processReplyAny(chat, id, content, {});
    if (p.extract) { const x = await runExtraction(chat, id, content, llm); entry.x = x.applied ? 'applied' : JSON.stringify(x).slice(0, 80); }
    entry.calls = calls.slice(c0);
  } else entry.notice = r.notice;
  log.push(entry);
}
const { state, errors } = foldChat(chat);
console.log(JSON.stringify({ mode, scen, log, errors: errors.length, encounter: !!state.encounter, xp: state.entities.pc.sheet.xp, totalCalls: calls.length, byPurpose: calls.reduce((a, p) => ((a[p] = (a[p] || 0) + 1), a), {}) }, null, 1));
