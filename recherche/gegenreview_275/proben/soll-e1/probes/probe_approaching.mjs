// Where does scene.approaching occur in archived play, what does it name, and is it ever set inside a Dungeon
// (source 1 of the combined way out, Fachplan §3.2)? Also case 8 (detour and "Zurück zum Weg").
import fs from 'node:fs'; import { gunzipSync } from 'node:zlib';
import { content, FX, SC, foldChat } from './lib.mjs';
import { dungeonOf, trueDungeonOf } from '../engine/src/v4/dungeon.js';
import { travelOptions } from '../engine/src/v4/travel_options.js';
const chats = { user20: FX.chat, ...Object.fromEntries(Object.entries(SC).map(([k, v]) => [k, v.chat])) };
// two long natural chats as well
for (const f of ['archiv/batch-20261103-171839Z/originals/001-guild-warrior.chat.jsonl.gz', 'archiv/batch-20261103-103117Z/originals/002-guild-mage.chat.jsonl.gz']) {
    try { const raw = gunzipSync(fs.readFileSync('/home/user/Claude-AI-RPG-Game/testrun_10b/' + f)).toString('utf8').split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l)); chats[f.split('/').at(-1).slice(0, 18)] = raw; } catch (e) { console.log('skip', f, e.message); }
}
let states = 0, set = 0, inside = 0, kinds = {}, detour = [];
for (const [name, chat] of Object.entries(chats)) {
    let prev = null;
    for (let n = 1; n <= chat.length; n++) {
        if (chat[n - 1].is_user) continue;
        let s; try { s = foldChat(chat, n).state; } catch { continue; }
        if (!s?.scene?.at) continue;
        states++;
        const g = s.scene.approaching;
        if (!g) continue;
        set++;
        const k = trueDungeonOf(s, g) === g ? 'true Dungeon root' : s.places[g]?.kind || '?';
        kinds[k] = (kinds[k] || 0) + 1;
        if (dungeonOf(s, s.scene.at) && dungeonOf(s, s.scene.at) !== s.scene.at) inside++;
        if (s.scene.approaching_at && s.scene.approaching_at !== s.scene.at && detour.length < 3) detour.push({ name, n: n - 1, s });
    }
}
console.log(`states ${states}; scene.approaching set in ${set}; what it names: ${JSON.stringify(kinds)}; set while standing inside a Dungeon: ${inside}; detour states (approaching_at != at): ${detour.length}`);
for (const d of detour) {
    const t = travelOptions(d.s, content);
    console.log(`  detour ${d.name}#${d.n}: at=${d.s.scene.at} approaching=${d.s.scene.approaching} approaching_at=${d.s.scene.approaching_at}`);
    for (const o of t.options.filter((o) => o.group === 'underway')) console.log(`     [Unterwegs] ${o.label} | to=${o.to} ${o.gate ? 'gate' : ''} sub="${o.sub}"`);
}
