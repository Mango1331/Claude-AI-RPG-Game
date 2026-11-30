// Survey S3: what the inventory pane offers as "Benutzen" (system, instant, no story) at the archive's story decision
// points: the distinct names, how many are spoiled food (the handler leaves "how it sits" to the story), how many are
// restoratives with an effect; and loot meat (monster parts named as food).
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
import { loadProductContent } from '../tests/helpers.js';
import { foldChat } from '../src/host.js';
import { inventoryModel } from '../src/ui/model/panes.js';
import { restoreOf, spoiled, useOf } from '../src/v4/items.js';
const content = await loadProductContent();
const ROOT = '/home/user/Claude-AI-RPG-Game/testrun_10b';
function* walk(dir) { for (const e of fs.readdirSync(dir, { withFileTypes: true })) { const p = path.join(dir, e.name); if (e.isDirectory()) yield* walk(p); else if (e.isFile()) yield p; } }
function parse(text) { const msgs = []; for (const line of text.split('\n')) { if (!line.trim()) continue; let o; try { o = JSON.parse(line); } catch { return null; } if (o && typeof o === 'object' && 'mes' in o) msgs.push(o); } return msgs; }
const files = [...walk(ROOT)].filter((f) => /(^|\/)(chat|[^/]*\.chat)\.jsonl(\.gz)?$/.test(f)).sort();
let points = 0, withSystem = 0, withSpoiled = 0, withRestore = 0, withRestoreEffect = 0;
const names = {}, spoiledNames = {}, loot = {}, chatsSpoiled = new Set();
for (const file of files) {
    const chat = parse(/\.gz$/.test(file) ? zlib.gunzipSync(fs.readFileSync(file)).toString('utf8') : fs.readFileSync(file, 'utf8'));
    if (!chat || !chat.some((m) => m.extra?.avereth?.events?.length)) continue;
    let st = null;
    for (let i = 0; i < chat.length; i++) {
        let f; try { f = foldChat(chat, i + 1, st ? { state: st, index: i } : null); } catch { break; }
        if (f.failures.length) break;
        st = f.state; const s = st;
        if (!s.meta?.started || s.meta?.runtime !== 'v4' || !s.scene?.at || !s.entities?.pc?.sheet || s.mode !== 'story' || s.encounter || s.pending_combat?.length || s.entities.pc.status === 'dead') continue;
        if (!chat[i + 1]?.is_user) continue;
        points++;
        const items = inventoryModel(s, content).groups.flatMap((g) => g.items).filter((x) => x.useAs === 'system');
        if (!items.length) continue;
        withSystem++;
        let sp = false, re = false;
        for (const x of items) {
            const o = s.objects[x.id] || { name: x.name };
            names[x.name] = (names[x.name] || 0) + 1;
            if (useOf(content, o) === 'food' && spoiled(s, o)) { sp = true; spoiledNames[x.name] = (spoiledNames[x.name] || 0) + 1; }
            if (restoreOf(content, o)) re = true;
            if (/^(?:obj\.loot\.|obj\.reward\.)/.test(x.id)) loot[x.name] = (loot[x.name] || 0) + 1;
        }
        if (sp) { withSpoiled++; chatsSpoiled.add(file); }
        if (re) withRestore++;
    }
}
const top = (o) => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, 30).map(([k, v]) => `${k} ${v}`).join(' | ');
console.log(`decision points ${points}; with a "Benutzen" (system) offer ${withSystem}; with spoiled food among it ${withSpoiled} (in ${chatsSpoiled.size} chats); with a restorative ${withRestore}`);
console.log('names:', top(names));
console.log('spoiled:', top(spoiledNames));
console.log('loot/reward parts offered as food:', top(loot));
