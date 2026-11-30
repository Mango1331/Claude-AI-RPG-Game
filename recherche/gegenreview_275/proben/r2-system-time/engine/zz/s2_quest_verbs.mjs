// Survey S2: the contracts of the archived chats: objective verbs, proof kinds, how they became ready (engine count,
// goods carried, story outcome quest.ready) -- which contracts need the world reading (quest.ready) to be turned in.
import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
import { loadProductContent } from '../tests/helpers.js';
import { foldChat, rec } from '../src/host.js';
const content = await loadProductContent();
const ROOT = '/home/user/Claude-AI-RPG-Game/testrun_10b';
function* walk(dir) { for (const e of fs.readdirSync(dir, { withFileTypes: true })) { const p = path.join(dir, e.name); if (e.isDirectory()) yield* walk(p); else if (e.isFile()) yield p; } }
function parse(text) { const msgs = []; for (const line of text.split('\n')) { if (!line.trim()) continue; let o; try { o = JSON.parse(line); } catch { return null; } if (o && typeof o === 'object' && 'mes' in o) msgs.push(o); } return msgs; }
const files = [...walk(ROOT)].filter((f) => /(^|\/)(chat|[^/]*\.chat)\.jsonl(\.gz)?$/.test(f)).sort();
const verbs = {}, readyBy = {}, examples = [];
let quests = 0, readyEvents = 0, readyAfterTake = 0;
for (const file of files) {
    const chat = parse(/\.gz$/.test(file) ? zlib.gunzipSync(fs.readFileSync(file)).toString('utf8') : fs.readFileSync(file, 'utf8'));
    if (!chat || !chat.some((m) => m.extra?.avereth?.events?.length)) continue;
    let s; try { s = foldChat(chat).state; } catch { continue; }
    if (s.meta?.runtime !== 'v4') continue;
    for (const q of Object.values(s.quests || {})) {
        if (q.kind !== 'guild_contract' || !['active', 'completed'].includes(q.status)) continue;
        quests++;
        const v = (q.objectives || []).map((o) => o.verb).join('+') || '-';
        verbs[v] = (verbs[v] || 0) + 1;
    }
    // where did quest.ready come from: which turn type preceded it (the player's commands of that turn)
    for (let i = 0; i < chat.length; i++) {
        const ev = rec(chat[i])?.events || [];
        for (const e of ev.filter((e) => e.t === 'quest.ready' || (e.t === 'quest.updated' && e.d?.ready))) {
            readyEvents++;
            const u = (() => { for (let j = i; j >= 0; j--) if (chat[j].is_user) return j; return -1; })();
            const cmds = (rec(chat[u])?.events || []).find((x) => x.t === 'cmd.interpreted')?.d.commands?.map((c) => c.type) || [];
            const key = cmds.join('+') || '-';
            readyBy[key] = (readyBy[key] || 0) + 1;
            if (cmds.includes('take')) { readyAfterTake++; if (examples.length < 10) examples.push({ file: path.relative(ROOT, file), msg: i, cmds: key, quest: e.d?.quest || e.d?.id, player: String(chat[u].mes).slice(0, 100) }); }
        }
    }
}
console.log('contracts', quests, 'verbs', JSON.stringify(Object.entries(verbs).sort((a, b) => b[1] - a[1]).slice(0, 25)));
console.log('quest.ready events', readyEvents, 'by the commands of the turn', JSON.stringify(Object.entries(readyBy).sort((a, b) => b[1] - a[1]).slice(0, 20)));
console.log('ready in a turn with a take', readyAfterTake, JSON.stringify(examples, null, 0));
