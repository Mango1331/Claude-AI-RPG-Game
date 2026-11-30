import { U20, foldChat, rec, clone, content } from './vlib.mjs';
const s = foldChat(clone(U20.slice(0, 25))).state;
const o = s.objects['obj.t20.rusted_old_sword']; console.log('sword holder', JSON.stringify(o.holder), 'at', o.at, o.location);
console.log('pack', Object.values(s.objects).filter((x) => x.holder?.entity === 'pc').map((x) => `${x.id} x${x.qty}`).join(' | '));
console.log('inventory sheet', JSON.stringify(s.entities.pc.sheet.inventory || s.entities.pc.inventory || null).slice(0, 400));
console.log('hp', s.entities.pc.sheet.hp, s.entities.pc.sheet.hp_max, 'mp', s.entities.pc.sheet.mp, 'clock', s.clock.minute);
const st = (id) => s.truths?.[id]; 
const { truth } = await import(process.env.ENGINE ? process.env.ENGINE + '/src/v4/truth.js' : '/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275/p275/avereth-engine/src/v4/truth.js').catch(e => ({ truth: null }));
for (const id of s.scene.present.filter((x) => x !== 'pc')) console.log(id, truth ? JSON.stringify(truth(s, id, 'status')[0]) : 'no truth fn');
