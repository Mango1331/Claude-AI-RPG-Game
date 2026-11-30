// Survey 3: decision points with living foes at hand but no fight (the rest tab is open there), with a beginning fight,
// with an open negotiation; and where a restorative is in the pack while foes are at hand.
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
import { content, foldChat } from './lib.mjs';
import { tacticalHere } from '../src/v4/scene_handles.js';
import { heldThreats } from '../src/v4/pulse.js';
import { carriedObjects } from '../src/v4/trade.js';
import { restoreOf } from '../src/v4/items.js';
const ROOT = '/home/user/Claude-AI-RPG-Game/testrun_10b';
function* walk(dir) { for (const e of fs.readdirSync(dir, { withFileTypes: true })) { const p = path.join(dir, e.name); if (e.isDirectory()) yield* walk(p); else if (e.isFile()) yield p; } }
function parse(text) { const msgs = []; for (const line of text.split('\n')) { if (!line.trim()) continue; let o; try { o = JSON.parse(line); } catch { return null; } if (o && typeof o === 'object' && 'mes' in o) msgs.push(o); } return msgs; }
const files = [...walk(ROOT)].filter((f) => /(^|\/)(chat|[^/]*\.chat)\.jsonl(\.gz)?$/.test(f)).sort();
const out = { states: 0, story: 0, foesNoFight: 0, heldNoFight: 0, foesFiles: new Set(), restorativeWithFoes: 0, pending: [], negotiation: [], examples: [] };
for (const file of files) {
    const chat = parse(/\.gz$/.test(file) ? zlib.gunzipSync(fs.readFileSync(file)).toString('utf8') : fs.readFileSync(file, 'utf8'));
    if (!chat || !chat.some((m) => m.extra?.avereth?.events?.length)) continue;
    const rel = path.relative(ROOT, file);
    let st = null;
    for (let i = 0; i < chat.length; i++) {
        const f = foldChat(chat, i + 1, st ? { state: st, index: i } : null);
        if (f.failures.length) break;
        st = f.state; const s = st;
        if (!s.meta?.started || s.meta?.runtime !== 'v4' || !s.scene?.at || !s.entities?.pc?.sheet) continue;
        if (!(chat[i + 1]?.is_user || i === chat.length - 1)) continue;
        out.states++;
        if (s.encounter?.negotiation && out.negotiation.length < 3) out.negotiation.push(`${rel}@${i}`);
        if (s.pending_combat?.length && !s.encounter && out.pending.length < 4) out.pending.push(`${rel}@${i}`);
        if (s.mode !== 'story' || s.encounter || s.pending_combat?.length || s.entities.pc.status === 'dead') continue;
        out.story++;
        const foes = tacticalHere(s, { friendly: false }), held = heldThreats(s);
        if (held.length) out.heldNoFight++;
        if (foes.length) {
            out.foesNoFight++; out.foesFiles.add(rel);
            if (carriedObjects(s, content).some((o) => restoreOf(content, o))) out.restorativeWithFoes++;
            if (out.examples.length < 8) out.examples.push(`${rel.replace(/\/chat.*|\/originals.*/, '')}@${i}: ${foes.slice(0, 3).map((id) => `${s.entities[id].name || s.entities[id].species || id}/${s.scene.positions?.[id]?.band}/${s.scene.awareness?.[id] || '?'}`).join(', ')} | next: ${JSON.stringify(String(chat[i + 1]?.mes || '').slice(0, 70))}`);
        }
    }
}
console.log(JSON.stringify({ ...out, foesFiles: out.foesFiles.size }, null, 1));
