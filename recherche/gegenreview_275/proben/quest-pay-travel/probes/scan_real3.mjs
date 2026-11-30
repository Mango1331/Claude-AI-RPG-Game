// Archived chats: how often is journey.continue authorized, and how often from inside a Dungeon toward a place outside it?
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
import { engine, rootOf } from './lib.mjs';
const E = await engine(rootOf('275'));
const { dungeonOf, trueDungeonOf } = await E.imp('src/v4/dungeon.js');
const ROOT = '/home/user/Claude-AI-RPG-Game/testrun_10b';
function* walk(dir) { for (const e of fs.readdirSync(dir, { withFileTypes: true })) { const p = path.join(dir, e.name); if (e.isDirectory()) yield* walk(p); else if (e.isFile()) yield p; } }
const parse = (text) => { const msgs = []; for (const line of text.split('\n')) { if (!line.trim()) continue; let o; try { o = JSON.parse(line); } catch { return null; } if (o && typeof o === 'object' && 'mes' in o) msgs.push(o); } return msgs; };
const seen = new Set();
const out = { chats: 0, continueAuthorized: 0, continueRefused: 0, insideToOutside: [], insideAny: 0, goInsideToOutside: 0, hiddenTrapsStates: 0 };
for (const file of [...walk(ROOT)].filter((f) => /\.jsonl(\.gz)?$/.test(f))) {
    let chat; try { chat = parse(/\.gz$/.test(file) ? zlib.gunzipSync(fs.readFileSync(file)).toString('utf8') : fs.readFileSync(file, 'utf8')); } catch { continue; }
    if (!chat?.length || !chat.some((m) => m.extra?.avereth?.events?.length)) continue;
    const key = chat.length + '|' + String(chat.at(-1).mes).slice(0, 80) + '|' + String(chat[1]?.mes).slice(0, 40);
    if (seen.has(key)) continue; seen.add(key);
    out.chats++;
    let st = null;
    for (let i = 0; i < chat.length; i++) {
        const m = chat[i];
        const o = m.is_user ? (m.extra?.avereth?.events || []).findLast?.((e) => e.t === 'outcome.recorded')?.d?.outcome : null;
        if (o?.resolutions && st) {
            const inside = (() => { try { const d = dungeonOf(st, st.scene.at); return !!d && st.scene.at !== (trueDungeonOf(st, st.scene.at) || d); } catch { return false; } })();
            for (const r of o.resolutions) {
                if (r.type === 'journey.continue') {
                    if (r.status === 'authorized') {
                        out.continueAuthorized++;
                        const g = (o.auth?.gos || []).find((x) => x.seq === r.seq);
                        if (inside) { out.insideAny++; let outside = false; try { outside = !g?.to || dungeonOf(st, g.to) !== dungeonOf(st, st.scene.at); } catch { /* */ } if (outside) out.insideToOutside.push({ file: path.relative(ROOT, file), i, text: String(m.mes).slice(0, 120), at: st.scene.at, to: g?.to || g?.name }); }
                    } else out.continueRefused++;
                }
                if (r.type === 'go' && r.status === 'authorized' && inside) { const g = (o.auth?.gos || []).find((x) => x.seq === r.seq); try { if (g?.to && dungeonOf(st, g.to) !== dungeonOf(st, st.scene.at)) out.goInsideToOutside++; } catch { /* */ } }
            }
        }
        let f; try { f = E.foldChat(chat, i + 1, st ? { state: st, index: i } : null); } catch { break; }
        if (f.failures.length) break;
        st = f.state;
    }
}
console.log(JSON.stringify({ ...out, insideToOutside: out.insideToOutside.length }, null, 1));
console.log(JSON.stringify(out.insideToOutside.slice(0, 12), null, 1));
