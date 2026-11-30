import { engine, rootOf, SC, show } from './lib.mjs';
const E = await engine(rootOf('275'));
const { gateState } = await E.imp('src/v4/living.js');
const s = E.foldChat(SC.s01_stadt.chat).state;
show('s01 guild', s.guild?.membership);
show('s01 dungeons', Object.fromEntries(Object.entries(s.dungeons || {}).map(([k, v]) => [k, Object.keys(v)])));
show('gate mossback', gateState(s, E.content, 'loc.mossback_warrens', { group: 1 }));
show('contracts', Object.values(s.quests).filter((q) => q.kind === 'guild_contract' && ['active', 'listed'].includes(q.status)).map((q) => [q.id, q.status, q.clear, q.hunt?.at]));
show('coin', s.entities.pc.sheet.coin_cp);
