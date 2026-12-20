// Probe P8: is choosing among the notices a real choice? Accept every notice of the first board at once; then abandon them.
import { registered } from '/home/user/Claude-AI-RPG-Game/avereth-engine/tests/v4/chain_lib.js';
import { applyEvent } from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/state.js';
import { acceptContract, abandonContract, promotion } from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/v4/guild.js';
const { g } = await registered({ board: null });
const content = g.content, s = structuredClone(g.state());
const emit = (e) => applyEvent(s, e);
const listed = Object.values(s.quests).filter(q => q.status === 'listed');
const res = listed.map(q => [q.title, acceptContract(s, content, s.quests[q.id], emit).ok]);
console.log('accepted at once:', JSON.stringify(res));
console.log('active now', Object.values(s.quests).filter(q => q.status === 'active').length, 'gold', s.entities.pc.sheet.gold);
for (const q of Object.values(s.quests).filter(q => q.status === 'active')) abandonContract(s, q, emit, { desk: true });
console.log('after abandoning all: statuses', JSON.stringify(Object.values(s.quests).map(q => q.status)), 'gold', s.entities.pc.sheet.gold, 'promotion', promotion(s, content).text);
console.log('facts about pc', Object.values(s.facts).filter(f => f.s === 'pc').map(f => f.p + '=' + f.o).join(' | '));
