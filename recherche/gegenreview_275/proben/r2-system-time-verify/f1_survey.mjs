// Own survey (F1): story decision points with hostile creatures at hand (tacticalHere friendly:false, the #take test),
// no fight, no pending fight, PC alive; characterize the foes (awareness, flee intent, band) and the archive's next move.
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
import { foldChat, rec, imp, content } from './vlib.mjs';
const { tacticalHere } = await imp('src/v4/scene_handles.js');
const { heldThreats } = await imp('src/v4/pulse.js');
const ROOT = '/home/user/Claude-AI-RPG-Game/testrun_10b';
function* walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) yield* walk(p); else yield p; } }
const parse = (t) => { const m = []; for (const l of t.split('\n')) { if (!l.trim()) continue; let o; try { o = JSON.parse(l); } catch { return null; } if (o && 'mes' in o) m.push(o); } return m; };
const files = [...walk(ROOT)].filter((f) => /(^|\/)(chat|[^/]*\.chat)\.jsonl(\.gz)?$/.test(f)).sort();
const REST = /\b(rest|sleep|camp|nap|lie down|bed down|wait (?:for|until|till)|settle (?:in|down))\b/i;
const ADMIN = /\b(eat|drink|quaff|equip|unequip|take off|put on|drop|bandage|potion|swap)\b/i;
const out = { files: 0, points: 0, foes: 0, chats: new Set(), allFlee: 0, anyAwareNotFlee: 0, unawareOnly: 0, fightNext: 0, fightNextAwareNotFlee: 0, nextRest: [], nextAdmin: [], examplesReal: [] };
for (const file of files) {
  let chat; try { chat = parse(/\.gz$/.test(file) ? zlib.gunzipSync(fs.readFileSync(file)).toString('utf8') : fs.readFileSync(file, 'utf8')); } catch { continue; }
  if (!chat || !chat.some((m) => m.extra?.avereth?.events?.length)) continue;
  out.files++; const rel = path.relative(ROOT, file); let st = null;
  for (let i = 0; i < chat.length; i++) {
    let f; try { f = foldChat(chat, i + 1, st ? { state: st, index: i } : null); } catch { break; }
    if (f.failures.length) break; st = f.state; const s = st;
    if (!s.meta?.started || s.meta?.runtime !== 'v4' || !s.scene?.at || !s.entities?.pc?.sheet || s.mode !== 'story') continue;
    if (s.encounter || s.pending_combat?.length || s.entities.pc.status === 'dead') continue;
    if (!chat[i + 1]?.is_user) continue;
    out.points++;
    const T = tacticalHere(s, { friendly: false });
    if (!T.length) continue;
    out.foes++; out.chats.add(rel);
    const info = T.map((id) => ({ id, aw: s.scene.awareness?.[id] || '?', band: s.scene.positions?.[id]?.band, flee: s.pending_intents?.[id] === 'flee', intent: s.pending_intents?.[id] || null, wary: !!s.entities[id]?.wary }));
    const allFlee = info.every((x) => x.flee); if (allFlee) out.allFlee++;
    const awareNotFlee = info.some((x) => x.aw === 'aware' && !x.flee); if (awareNotFlee) { out.anyAwareNotFlee++; (out.awareChats ||= new Set()).add(rel); }
    if (info.every((x) => x.aw !== 'aware')) out.unawareOnly++;
    const evU = rec(chat[i + 1])?.events || [], evR = rec(chat[i + 2])?.events || [];
    const fight = [...evU, ...evR].some((e) => ['encounter.started', 'combat.pending'].includes(e.t));
    if (fight) { out.fightNext++; if (awareNotFlee) out.fightNextAwareNotFlee++; }
    const said = String(chat[i + 1].mes);
    const tm = evU.filter((e) => e.t === 'time.advanced').reduce((n, e) => n + e.d.minutes, 0);
    const pulse = [...evU].findLast((e) => e.t === 'outcome.recorded')?.d.outcome?.auth?.pulse;
    const row = { file: rel, at: i, foes: info.map((x) => `${x.id}[${x.band},${x.aw}${x.flee ? ',flee' : ''}${x.intent && !x.flee ? ',' + x.intent : ''}]`).join(' '), said: said.slice(0, 120), min: tm, pulse: pulse ? (pulse.rolled ? `rolled open=${pulse.open}` : `no draw ${pulse.reason}`) : null, fight };
    if (REST.test(said) || /^#rest\b/i.test(said)) out.nextRest.push(row);
    else if (ADMIN.test(said) || /^#(equip|use|unequip|drop|take)\b/i.test(said)) out.nextAdmin.push(row);
    if (awareNotFlee && out.examplesReal.length < 30) out.examplesReal.push(row);
  }
}
out.chats = out.chats.size; out.awareChats = out.awareChats ? out.awareChats.size : 0;
fs.writeFileSync('out/f1_survey.json', JSON.stringify(out, null, 1));
console.log(`files ${out.files}; decision points ${out.points}; with hostile creatures at hand (no fight) ${out.foes} in ${out.chats} chats; all foes fleeing ${out.allFlee}; some foe aware and not fleeing ${out.anyAwareNotFlee} in ${out.awareChats} chats; all foes unaware ${out.unawareOnly}; fight began in next player turn/reply ${out.fightNext} (of these with an aware non-fleeing foe ${out.fightNextAwareNotFlee}); next message a rest ${out.nextRest.length}; next message other admin ${out.nextAdmin.length}`);
console.log('--- next message was a rest:'); for (const r of out.nextRest) console.log(JSON.stringify(r).slice(0, 420));
console.log('--- next message was admin:'); for (const r of out.nextAdmin.slice(0, 25)) console.log(JSON.stringify(r).slice(0, 420));
