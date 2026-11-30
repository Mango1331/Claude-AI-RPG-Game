// Archived chats: GOs from inside a Dungeon to a place outside it. How often does the reply end still inside the
// Dungeon (walk narrated in part), is a goal journey then open (continueOptions), and what does the next player
// message's planner issue (journey.continue or go)?
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
import { engine, rootOf } from './lib.mjs';
const E = await engine(rootOf('275'));
const { dungeonOf, trueDungeonOf } = await E.imp('src/v4/dungeon.js');
const { continueOptions } = await E.imp('src/v4/intents.js');
const ROOT = '/home/user/Claude-AI-RPG-Game/testrun_10b';
function* walk(dir) { for (const e of fs.readdirSync(dir, { withFileTypes: true })) { const p = path.join(dir, e.name); if (e.isDirectory()) yield* walk(p); else if (e.isFile()) yield p; } }
const parse = (text) => { const msgs = []; for (const line of text.split('\n')) { if (!line.trim()) continue; let o; try { o = JSON.parse(line); } catch { return null; } if (o && typeof o === 'object' && 'mes' in o) msgs.push(o); } return msgs; };
const insideOf = (st) => { try { const d = dungeonOf(st, st.scene.at); return d && st.scene.at !== (trueDungeonOf(st, st.scene.at) || d) ? d : null; } catch { return null; } };
const seen = new Set();
const out = { chats: 0, goInsideToOutside: 0, endedInside: 0, endedInsideWithGoalOpen: 0, next: {}, statesInsideWithGoalOutside: 0, playerTurnsInside: 0 };
const ex = [];
for (const file of [...walk(ROOT)].filter((f) => /\.jsonl(\.gz)?$/.test(f))) {
    let chat; try { chat = parse(/\.gz$/.test(file) ? zlib.gunzipSync(fs.readFileSync(file)).toString('utf8') : fs.readFileSync(file, 'utf8')); } catch { continue; }
    if (!chat?.length || !chat.some((m) => m.extra?.avereth?.events?.length)) continue;
    const key = chat.length + '|' + String(chat.at(-1).mes).slice(0, 80) + '|' + String(chat[1]?.mes).slice(0, 40);
    if (seen.has(key)) continue; seen.add(key);
    out.chats++;
    let st = null, watch = null;
    for (let i = 0; i < chat.length; i++) {
        const m = chat[i];
        const o = m.is_user ? (m.extra?.avereth?.events || []).findLast?.((e) => e.t === 'outcome.recorded')?.d?.outcome : null;
        if (o?.resolutions && st) {
            const d = insideOf(st);
            if (d) {
                out.playerTurnsInside++;
                let opts = []; try { opts = continueOptions(st, { c: true }); } catch { /* */ }
                const goalOut = opts.some((x) => x.kind === 'intent' && x.place && (() => { try { return dungeonOf(st, x.place) !== d; } catch { return false; } })());
                if (goalOut) out.statesInsideWithGoalOutside++;
                if (watch && watch.file === file) {
                    const types = o.resolutions.filter((r) => ['go', 'journey.continue'].includes(r.type)).map((r) => `${r.type}:${r.status}`);
                    const k = types.join(',') || 'no travel';
                    out.next[k] = (out.next[k] || 0) + 1;
                    if (ex.length < 10) ex.push({ file: path.relative(ROOT, file).slice(-60), i, goalOpen: goalOut, text: String(m.mes).slice(0, 100), next: k });
                }
            }
            watch = null;
            if (d) for (const r of o.resolutions) {
                if (r.type === 'go' && r.status === 'authorized') { const g = (o.auth?.gos || []).find((x) => x.seq === r.seq); try { if (g?.to && dungeonOf(st, g.to) !== d) { out.goInsideToOutside++; watch = { file, d, pending: true }; } } catch { /* */ } }
            }
        }
        let f; try { f = E.foldChat(chat, i + 1, st ? { state: st, index: i } : null); } catch { break; }
        if (f.failures.length) break;
        st = f.state;
        if (!m.is_user && watch?.pending) {
            watch.pending = false;
            if (insideOf(st) === watch.d) { out.endedInside++; let opts = []; try { opts = continueOptions(st, { c: true }); } catch { /* */ } if (opts.some((x) => x.kind === 'intent')) out.endedInsideWithGoalOpen++; }
            else watch = null;
        }
    }
}
console.log(JSON.stringify(out, null, 1));
console.log(JSON.stringify(ex, null, 1));
