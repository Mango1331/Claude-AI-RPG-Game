import { content, foldChat } from './lib.mjs';
import { CHATS, loadChat } from './chats.mjs';
import { rulesetOf } from '../src/content.js';
import fs from 'node:fs';
for (const c of CHATS) {
    try {
        if (!fs.existsSync('/home/user/Claude-AI-RPG-Game/testrun_10b/' + c)) { console.log('MISSING', c); continue; }
        const chat = loadChat(c);
        const t = Date.now();
        const f = foldChat(chat);
        const s = f.state;
        console.log(c, 'msgs', chat.length, 'fold ms', Date.now() - t, 'failures', f.failures?.length, 'ruleset', rulesetOf(s), 'mode', s.mode, 'at', s.scene?.at, 'places', Object.keys(s.places || {}).length, 'links', Object.keys(s.links || {}).length);
    } catch (e) { console.log('ERR', c, e.message); }
}
