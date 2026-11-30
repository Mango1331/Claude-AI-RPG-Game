// P2b: the same archived state (warrior@438, an aware wolf at SHORT range) on the engine ENGINE_DIR points at: which
// system commands answer how (.270 knows only #equip and #rest natively).
import { content, loadChat, clone, system, foldChat, minutes, clock, pulseText, ROOT } from './lib2.mjs';
const FILE = '/home/user/Claude-AI-RPG-Game/testrun_10b/archiv/batch-20261103-103117Z/originals/001-guild-warrior.chat.jsonl.gz';
const chat = loadChat(FILE);
const base = () => clone(chat.slice(0, 439));
console.log('engine', ROOT.split('/').slice(-2).join('/'));
for (const cmd of ['#use obj.t392.wedge_of_cheese', '#unequip clothing', '#drop obj.t392.wedge_of_cheese', '#equip obj.t173.fine_f_rank_longsword', '#rest 480', '#rest until dawn']) {
    const c = base();
    const r = await system(c, cmd);
    const s = foldChat(c).state;
    console.log(`${cmd.padEnd(40)} -> ${r.action} | calls ${r.calls.length} | +${minutes(r.events)} min -> ${clock(s.clock.minute)} | PULSE ${pulseText(r.events)} | HP ${s.entities.pc.sheet.hp} | panel: ${(r.panels || []).join(' / ').replace(/\n/g, ' ⏎ ').slice(0, 150)}`);
}
