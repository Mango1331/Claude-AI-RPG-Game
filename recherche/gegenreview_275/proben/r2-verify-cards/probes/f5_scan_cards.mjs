// F5 (secrecy-cards F5 = quest-pay-travel F5 = soll-e0-e5 §6.5 'fehlerhaft') and L2 over the whole archive, deduplicated:
// a turn is counted once per distinct chat prefix (rolling hash over the messages up to its answer), so copies and
// shared prefixes of the testrun_10b exports count once. The card is the product's own: turnChanges(state before the
// player message, state after the answer, player record, answer record) as projection.turns builds it.
import crypto from 'node:crypto';
import path from 'node:path';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { listChatFiles, loadChat } from './lib_chats.mjs';
const ENGINE = process.env.ENGINE || new URL('../engine/', import.meta.url).pathname;
const imp = (p) => import(path.join(ENGINE, p));
const { foldChat, rec, activeMessage } = await imp('src/host.js');
const { turnChanges } = await imp('src/ui/model/turn_changes.js');
const { loadProductContent } = await imp('tests/helpers.js');
const content = await loadProductContent();
const fx = JSON.parse(gunzipSync(fs.readFileSync(path.join(ENGINE, 'tests/v4/fixtures/user20_270.json.gz'))));
const SC = JSON.parse(gunzipSync(fs.readFileSync(path.join(ENGINE, 'tests/ui/fixtures/scenarios.json.gz')))).scenarios;
const sources = [['fx:user20', () => fx.chat], ...Object.entries(SC).map(([k, v]) => [`fx:${k}`, () => v.chat]), ...listChatFiles().map((f) => [f.replace('/home/user/Claude-AI-RPG-Game/testrun_10b/', ''), () => loadChat(f)])];
const seen = new Set();
const T = { chats: 0, foldStopped: 0, pairsAll: 0, pairsUnique: 0, applied: 0, appliedWithGo: 0,
  chipTurns: 0, chipCount: 0, chipTurnsApplied: 0, chipAppliedAllGosReached: 0, chipAppliedWithOrtNoInterrupted: 0, chipAppliedNotArrived: 0, chipAppliedNoStringGo: 0, chipDuplicateTurns: 0,
  byType: {}, equipPairs: 0, unequipPairs: 0, equipTurns: 0, examples: [], equipExamples: [] };
for (const [name, load] of sources) {
  let chat; try { chat = load(); } catch { continue; }
  if (!chat?.length || !chat.some((m) => m.extra?.avereth?.events?.length)) continue;
  T.chats++;
  const st = [], hashes = [];
  let prev = null, h = '';
  for (let i = 0; i < chat.length; i++) {
    h = crypto.createHash('sha1').update(h).update(String(chat[i].mes)).update(JSON.stringify(chat[i].extra?.avereth || null)).update(String(!!chat[i].avereth_inactive)).digest('hex');
    hashes[i] = h;
    let f; try { f = prev ? foldChat(chat, i + 1, { state: prev.state, index: prev.index }) : foldChat(chat, i + 1); } catch { break; }
    if (f.failures.length || f.errors.length) { T.foldStopped++; break; }
    st[i + 1] = f.state; prev = { state: f.state, index: i + 1 };
  }
  st[0] = foldChat(chat, 0).state;
  for (let u = 0; u < chat.length - 1; u++) {
    const m = chat[u];
    if (!m?.is_user || m.avereth_inactive) continue;
    const r = chat.findIndex((x, i) => i > u && !x.is_user && !x.avereth_inactive);
    if (r < 0 || chat.slice(u + 1, r).some((x) => x.is_user)) continue;
    const p = m.extra?.avereth;
    if (!p || (!p.events?.length && !p.action_error)) continue;
    if (!st[u] || !st[r + 1]) continue;
    T.pairsAll++;
    if (seen.has(hashes[r])) continue; seen.add(hashes[r]); T.pairsUnique++;
    const a = chat[r].extra?.avereth || null;
    let model; try { model = turnChanges(st[u], st[r + 1], p, a, content); } catch (e) { continue; }
    const texts = model.items.map((x) => x.text);
    const applied = a?.extraction?.status === 'applied' || (!a?.extraction && !!a);
    const o = (p.events || []).findLast((e) => e.t === 'outcome.recorded')?.d?.outcome;
    const gos = (o?.auth?.gos || []).filter((g) => typeof g.to === 'string');
    if (applied) { T.applied++; if (gos.length) T.appliedWithGo++; }
    // L2: the same thing told twice, once as a pack change and once as a slot change
    for (const t of texts) {
      const eq = /^Ausgerüstet \([^)]*\): (.*)$/.exec(t), un = /^Abgelegt \([^)]*\): (.*)$/.exec(t);
      if (eq && texts.some((x) => x === `− ${eq[1]}` || x.startsWith(`− ${eq[1]} ×`))) { T.equipPairs++; if (T.equipExamples.length < 4) T.equipExamples.push({ name, u, input: String(m.mes).slice(0, 80), card: texts }); }
      if (un && texts.some((x) => x === `+ ${un[1]}` || x.startsWith(`+ ${un[1]} ×`))) T.unequipPairs++;
    }
    if (texts.some((t) => /^(Ausgerüstet|Abgelegt) \(/.test(t))) T.equipTurns++;
    const chips = texts.filter((t) => /die Ankunft steht noch aus$/.test(t));
    if (!chips.length) continue;
    T.chipTurns++; T.chipCount += chips.length;
    if (new Set(chips).size < chips.length) T.chipDuplicateTurns++;
    for (const r2 of (o?.resolutions || []).filter((x) => x.status === 'refused' && x.reason === 'arrival pending')) T.byType[r2.type] = (T.byType[r2.type] || 0) + 1;
    if (!applied) continue;
    T.chipTurnsApplied++;
    const moved = (a?.events || []).filter((e) => e.t === 'scene.moved').map((e) => e.d.at);
    const reached = gos.length > 0 && gos.every((g) => moved.includes(g.to) || st[r + 1].scene.at === g.to);
    if (!gos.length) T.chipAppliedNoStringGo++;
    else if (reached) { T.chipAppliedAllGosReached++; if (T.examples.length < 6) T.examples.push({ name, u, r, input: String(m.mes).slice(0, 100), card: texts }); }
    else T.chipAppliedNotArrived++;
    if (texts.some((t) => /^Ort: /.test(t)) && !texts.some((t) => /^Reise unterbrochen/.test(t))) T.chipAppliedWithOrtNoInterrupted++;
  }
}
console.log(JSON.stringify({ ...T, examples: undefined, equipExamples: undefined }, null, 1));
console.log('EXAMPLES', JSON.stringify(T.examples, null, 1));
console.log('EQUIP EXAMPLES', JSON.stringify(T.equipExamples, null, 1));
