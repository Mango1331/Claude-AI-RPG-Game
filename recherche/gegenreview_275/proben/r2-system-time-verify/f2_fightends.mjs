// Survey: fight ends with dead present; inside a Dungeon or not; what the next player messages were (crude admin regex).
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
import { foldChat, rec, imp } from './vlib.mjs';
const { insideDungeon } = await imp('src/v4/pulse.js');
const ROOT = '/home/user/Claude-AI-RPG-Game/testrun_10b';
function* walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) yield* walk(p); else yield p; } }
const parse = (t) => { const m = []; for (const l of t.split('\n')) { if (!l.trim()) continue; let o; try { o = JSON.parse(l); } catch { return null; } if (o && 'mes' in o) m.push(o); } return m; };
const files = [...walk(ROOT)].filter((f) => /(^|\/)(chat|[^/]*\.chat)\.jsonl(\.gz)?$/.test(f)).sort();
const ADMIN = /\b(pick(?:s|ed)? up|take|takes|grab|loot|equip|wield|draw (?:my|his)|drink|quaff|eat|drop|unequip|swap|put on|take off|stow|pocket|bandage|potion)\b/i;
const out = { ends: 0, dungeon: 0, overland: 0, examples: [], next3admin: 0, nextAdmin: { 0: 0, 1: 0, 2: 0, 3: 0 } };
for (const file of files) {
  let chat; try { chat = parse(/\.gz$/.test(file) ? zlib.gunzipSync(fs.readFileSync(file)).toString('utf8') : fs.readFileSync(file, 'utf8')); } catch { continue; }
  if (!chat || !chat.some((m) => m.extra?.avereth?.events?.length)) continue;
  const rel = path.relative(ROOT, file);
  let st = null;
  for (let i = 0; i < chat.length; i++) {
    let f; try { f = foldChat(chat, i + 1, st ? { state: st, index: i } : null); } catch { break; }
    if (f.failures.length) break; st = f.state;
    const ev = rec(chat[i])?.events || [];
    if (!ev.some((e) => e.t === 'encounter.ended')) continue;
    if (!st.meta?.started || st.meta?.runtime !== 'v4' || st.entities.pc?.status === 'dead') continue;
    const dead = (st.scene.present || []).filter((id) => st.entities[id]?.status === 'dead');
    if (!dead.length) continue;
    out.ends++;
    const inD = insideDungeon(st); inD ? out.dungeon++ : out.overland++;
    // the next three player messages while still at this place (crude)
    const nexts = []; for (let j = i + 1; j < chat.length && nexts.length < 3; j++) if (chat[j].is_user) nexts.push(String(chat[j].mes).slice(0, 90));
    const adminRun = (() => { let n = 0; for (const t of nexts) { if (ADMIN.test(t) || /^#(equip|rest|use|take|drop|unequip)\b/i.test(t)) n++; else break; } return n; })();
    out.nextAdmin[adminRun]++;
    if (out.examples.length < 400) out.examples.push({ file: rel, at: i, dungeon: inD, place: st.scene.at, dead: dead.length, turn: st.turn, adminRun, nexts });
  }
}
fs.writeFileSync('out/f2_fightends.json', JSON.stringify(out, null, 1));
console.log(`fight ends with dead present: ${out.ends} (in a Dungeon ${out.dungeon}, outside ${out.overland}); leading run of admin-like player messages after the end: ${JSON.stringify(out.nextAdmin)}`);
for (const e of out.examples.filter((x) => !x.dungeon).slice(0, 12)) console.log(JSON.stringify(e).slice(0, 400));
