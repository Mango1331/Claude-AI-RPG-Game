// secrecy-cards F4 over the archive, deduplicated by chat prefix: calm reply states (no fight, no fight about to begin,
// hero alive), person cards with "Angreifen…", and where that jump leads (product functions; composer replica of
// action_composer.js:333 for "is 'Kampf beginnen' drawn at all").
import crypto from 'node:crypto'; import path from 'node:path'; import fs from 'node:fs'; import { gunzipSync } from 'node:zlib';
import { listChatFiles, loadChat } from './lib_chats.mjs';
const ENGINE = process.env.ENGINE || new URL('../engine/', import.meta.url).pathname;
const imp = (p) => import(path.join(ENGINE, p));
const { foldChat } = await imp('src/host.js');
const { peopleModel } = await imp('src/ui/model/people.js');
const ai = await imp('src/action_input.js');
const { loadProductContent } = await imp('tests/helpers.js');
const content = await loadProductContent();
const fx = JSON.parse(gunzipSync(fs.readFileSync(path.join(ENGINE, 'tests/v4/fixtures/user20_270.json.gz'))));
const SC = JSON.parse(gunzipSync(fs.readFileSync(path.join(ENGINE, 'tests/ui/fixtures/scenarios.json.gz')))).scenarios;
const sources = [['fx:user20', () => fx.chat], ...Object.entries(SC).map(([k, v]) => [`fx:${k}`, () => v.chat]), ...listChatFiles().map((f) => [f.replace('/home/user/Claude-AI-RPG-Game/testrun_10b/', ''), () => loadChat(f)])];
const seen = new Set();
const T = { calmStatesUnique: 0, statesWithAnyAttackOffer: 0, offers: 0, offersNotInTargetList: 0, statesWithSuchAnOffer: 0, ofThemNoFightControlAtAll: 0, ofThemControlWithOtherTargets: 0, engineRefusesDraft: {}, kinds: {}, labels: {} };
for (const [name, load] of sources) {
  let chat; try { chat = load(); } catch { continue; }
  if (!chat?.length || !chat.some((m) => m.extra?.avereth?.events?.length)) continue;
  let prev = null, h = '';
  for (let i = 0; i < chat.length; i++) {
    h = crypto.createHash('sha1').update(h).update(String(chat[i].mes)).update(JSON.stringify(chat[i].extra?.avereth || null)).update(String(!!chat[i].avereth_inactive)).digest('hex');
    let f; try { f = prev ? foldChat(chat, i + 1, prev) : foldChat(chat, i + 1); } catch { break; }
    if (f.failures.length || f.errors.length) break;
    prev = { state: f.state, index: i + 1 }; const s = f.state;
    if (chat[i].is_user || !s?.meta?.started || !s.entities?.pc?.sheet || s.mode === 'creation' || s.encounter || s.pending_combat?.length || s.entities.pc.status === 'dead') continue;
    if (seen.has(h)) continue; seen.add(h); T.calmStatesUnique++;
    const a = ai.availableActions(s, content), listed = new Set(a.targets.map((t) => t.id));
    const cards = peopleModel(s, content).filter((p) => p.actions.attack);
    if (cards.length) T.statesWithAnyAttackOffer++;
    T.offers += cards.length;
    const miss = cards.filter((p) => !listed.has(p.id));
    T.offersNotInTargetList += miss.length;
    if (!miss.length) continue;
    T.statesWithSuchAnOffer++;
    const drawn = !s.encounter && a.targets.length && a.actions.some((x) => x.kind === 'attack');
    if (!drawn) T.ofThemNoFightControlAtAll++; else T.ofThemControlWithOtherTargets++;
    const basic = a.actions.find((x) => x.kind === 'attack');
    for (const p of miss) {
      T.kinds[p.kind] = (T.kinds[p.kind] || 0) + 1;
      const l = String(p.role || p.label).toLowerCase(); T.labels[l] = (T.labels[l] || 0) + 1;
      if (!basic) continue;
      const v = ai.validateActionSelection({ id: 'probe', kind: 'attack', skill: basic.skill, target: p.id, approach: false }, s, content);
      const k = v.ok ? 'ok' : v.reason; T.engineRefusesDraft[k] = (T.engineRefusesDraft[k] || 0) + 1;
    }
  }
}
T.labels = Object.fromEntries(Object.entries(T.labels).sort((x, y) => y[1] - x[1]).slice(0, 12));
console.log(JSON.stringify(T, null, 1));
