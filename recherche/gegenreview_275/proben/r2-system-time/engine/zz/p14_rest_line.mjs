// P14: what the rest pane tells next to foes at hand (rest.js restPlaceLine) and whether a rest there can be cut short at
// all (PULSE 'held': no draw, so never interrupted); forced open window to show the held reason wins.
import { content, loadChat, SC, clone, system, foldChat, pulseText } from './lib2.mjs';
import { restPlaceLine } from '../src/ui/model/rest.js';
const W = loadChat('/home/user/Claude-AI-RPG-Game/testrun_10b/archiv/batch-20261103-103117Z/originals/001-guild-warrior.chat.jsonl.gz');
for (const [label, mk] of [['warrior@438 (wolf SHORT, aware)', () => clone(W.slice(0, 439))], ['s06_dungeon end (two risen bones)', () => clone(SC.s06_dungeon.chat)]]) {
    const s = foldChat(mk()).state;
    content.rules.pulse.force = { open: true, kind: 'danger' };
    const c = mk(); const r = await system(c, '#rest 120');
    content.rules.pulse.force = null;
    console.log(`${label}: rest pane line "${restPlaceLine(s, content)}" | #rest 120 with the window forced open -> ${r.action}, PULSE ${pulseText(r.events)}`);
}
