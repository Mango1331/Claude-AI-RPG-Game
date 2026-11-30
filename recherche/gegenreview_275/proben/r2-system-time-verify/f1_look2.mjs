import { foldChat, clone, content, loadJsonl, rec } from './vlib.mjs';
const chat = loadJsonl('/home/user/Claude-AI-RPG-Game/testrun_10b/archiv/batch-20261103-103117Z/originals/001-guild-warrior.chat.jsonl.gz');
for (const i of [436, 437, 438]) for (const e of rec(chat[i]).events.filter((e) => /intent|encounter.ended|awareness|pending/.test(e.t))) console.log(i, JSON.stringify(e).slice(0, 300));
const s = foldChat(clone(chat.slice(0, 439))).state;
console.log('wary', JSON.stringify(s.entities['mon.wolfsecond'].wary), 'intent?', JSON.stringify(s.entities['mon.wolfsecond'].intent || null));
console.log(String(chat[438].mes).slice(-700));
