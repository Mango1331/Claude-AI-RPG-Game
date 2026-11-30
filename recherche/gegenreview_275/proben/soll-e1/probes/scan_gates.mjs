// Is there an archived state at a Dungeon gate whose fee is due (to play "Eintreten" there)? And states with a party
// inside a Dungeon (case 41), with waiting members (case 15).
import fs from 'node:fs'; import { gunzipSync } from 'node:zlib';
import { content, FX, SC, foldChat } from './lib.mjs';
import { travelOptions } from '../engine/src/v4/travel_options.js';
import { gateState } from '../engine/src/v4/living.js';
import { following } from '../engine/src/party.js';
const chats = { user20: FX.chat, ...Object.fromEntries(Object.entries(SC).map(([k, v]) => [k, v.chat])) };
for (const f of ['archiv/batch-20261103-171839Z/originals/001-guild-warrior.chat.jsonl.gz', 'archiv/batch-20261103-103117Z/originals/002-guild-mage.chat.jsonl.gz']) {
    const raw = gunzipSync(fs.readFileSync('/home/user/Claude-AI-RPG-Game/testrun_10b/' + f)).toString('utf8').split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l)); chats[f.split('/').at(-1).slice(0, 18)] = raw;
}
const hits = { fee: [], insideParty: [], waiting: [], gate: 0 };
for (const [name, chat] of Object.entries(chats)) {
    for (let n = 1; n <= chat.length; n++) {
        if (chat[n - 1].is_user) continue;
        let s; try { s = foldChat(chat, n).state; } catch { continue; }
        if (!s?.scene?.at || s.mode !== 'story') continue;
        const t = travelOptions(s, content);
        if (t.situation?.kind === 'gate') { hits.gate++; const g = gateState(s, content, s.scene.at, { group: 1 + following(s).length }); if (g?.fee || g?.pass || g?.waived || g?.refuse) hits.fee.push(`${name}#${n - 1} ${JSON.stringify({ fee: g.fee, pass: !!g.pass, waived: !!g.waived, refuse: g.refuse })}`.slice(0, 160)); }
        if (t.situation?.kind === 'inside' && (t.party.follow.length || t.party.wait.length)) hits.insideParty.push(`${name}#${n - 1} follow=${t.party.follow.map((x) => x.label)} wait=${t.party.wait.map((x) => x.label)} out=${t.options.filter((o) => o.group === 'out').map((o) => o.to)}`);
        if (t.party.wait.length) hits.waiting.push(`${name}#${n - 1} at=${s.scene.at} wait=${t.party.wait.map((x) => x.label + '@' + x.at)}`);
    }
}
console.log('states at a gate:', hits.gate, '| with fee/pass/waiver/refusal:', hits.fee.length); for (const x of hits.fee.slice(0, 6)) console.log('   ', x);
console.log('inside a Dungeon with a party:', hits.insideParty.length); for (const x of hits.insideParty.slice(0, 4)) console.log('   ', x);
console.log('states with a waiting member:', hits.waiting.length); for (const x of hits.waiting.slice(0, 4)) console.log('   ', x);
