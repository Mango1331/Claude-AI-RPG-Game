// L2 over the archive (deduplicated as f5_scan_cards.mjs): turns whose card tells a slot change and, for the same thing,
// a pack change ("− X" beside "Ausgerüstet (slot): X", "+ Y" for the piece that went back to the pack, "+ X" beside
// "Abgelegt (slot): X").
import crypto from 'node:crypto'; import path from 'node:path'; import fs from 'node:fs'; import { gunzipSync } from 'node:zlib';
import { listChatFiles, loadChat } from './lib_chats.mjs';
const ENGINE = process.env.ENGINE || new URL('../engine/', import.meta.url).pathname;
const imp = (p) => import(path.join(ENGINE, p));
const { foldChat } = await imp('src/host.js');
const { turnChanges } = await imp('src/ui/model/turn_changes.js');
const { loadProductContent } = await imp('tests/helpers.js');
const content = await loadProductContent();
const fx = JSON.parse(gunzipSync(fs.readFileSync(path.join(ENGINE, 'tests/v4/fixtures/user20_270.json.gz'))));
const SC = JSON.parse(gunzipSync(fs.readFileSync(path.join(ENGINE, 'tests/ui/fixtures/scenarios.json.gz')))).scenarios;
const sources = [['fx:user20', () => fx.chat], ...Object.entries(SC).map(([k, v]) => [`fx:${k}`, () => v.chat]), ...listChatFiles().map((f) => [f.replace('/home/user/Claude-AI-RPG-Game/testrun_10b/', ''), () => loadChat(f)])];
const seen = new Set();
const T = { uniqueTurns: 0, slotTurns: 0, slotTurnsWithDouble: 0, equipWithMinus: 0, equipWithoutMinus: 0, unequipWithPlus: 0, unequipWithoutPlus: 0, swapOldWithPlus: 0, examples: [] };
for (const [name, load] of sources) {
  let chat; try { chat = load(); } catch { continue; }
  if (!chat?.length || !chat.some((m) => m.extra?.avereth?.events?.length)) continue;
  const st = [], hashes = []; let prev = null, h = '';
  for (let i = 0; i < chat.length; i++) {
    h = crypto.createHash('sha1').update(h).update(String(chat[i].mes)).update(JSON.stringify(chat[i].extra?.avereth || null)).update(String(!!chat[i].avereth_inactive)).digest('hex'); hashes[i] = h;
    let f; try { f = prev ? foldChat(chat, i + 1, prev) : foldChat(chat, i + 1); } catch { break; }
    if (f.failures.length || f.errors.length) break;
    st[i + 1] = f.state; prev = { state: f.state, index: i + 1 };
  }
  for (let u = 0; u < chat.length - 1; u++) {
    const m = chat[u]; if (!m?.is_user || m.avereth_inactive) continue;
    const r = chat.findIndex((x, i) => i > u && !x.is_user && !x.avereth_inactive);
    if (r < 0 || chat.slice(u + 1, r).some((x) => x.is_user)) continue;
    const p = m.extra?.avereth; if (!p || (!p.events?.length && !p.action_error) || !st[u] || !st[r + 1]) continue;
    if (seen.has(hashes[r])) continue; seen.add(hashes[r]); T.uniqueTurns++;
    let model; try { model = turnChanges(st[u], st[r + 1], p, chat[r].extra?.avereth || null, content); } catch { continue; }
    const texts = model.items.map((x) => x.text);
    const slot = texts.filter((t) => /^(Ausgerüstet|Abgelegt) \(/.test(t)); if (!slot.length) continue;
    T.slotTurns++;
    let dbl = false;
    for (const t of slot) {
      const [, kind, x] = /^(Ausgerüstet|Abgelegt) \([^)]*\): (.*)$/.exec(t);
      const has = (sign) => texts.some((y) => y === `${sign} ${x}` || y.startsWith(`${sign} ${x} ×`));
      if (kind === 'Ausgerüstet') { if (has('−')) { T.equipWithMinus++; dbl = true; } else T.equipWithoutMinus++; }
      else { if (has('+')) { T.unequipWithPlus++; dbl = true; } else T.unequipWithoutPlus++; }
    }
    // a swap: the piece that left the slot now shows as "+ <old>"
    const b = st[u].entities.pc.sheet.equipment || {}, a = st[r + 1].entities.pc.sheet.equipment || {};
    const nm = (v) => (typeof v === 'string' ? content.items.get(v)?.name || v : v?.name || null);
    for (const k of Object.keys(b)) if (nm(b[k]) && nm(a[k]) && nm(b[k]) !== nm(a[k]) && texts.includes(`+ ${nm(b[k])}`)) { T.swapOldWithPlus++; dbl = true; }
    if (dbl) { T.slotTurnsWithDouble++; if (T.examples.length < 5) T.examples.push({ name, u, input: String(m.mes).slice(0, 90), items: texts.filter((t) => /^[+−] |^(Ausgerüstet|Abgelegt)/.test(t)) }); }
  }
}
console.log(JSON.stringify(T, null, 1));
