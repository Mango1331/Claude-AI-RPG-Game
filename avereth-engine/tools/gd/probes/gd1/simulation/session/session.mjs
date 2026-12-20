// Probe (read-only, scratch): a scripted 'session' on the A0 .324 host path (src/v4/runtime.js) with mock planner and
// mock extractor from tests/v4/chain_lib.js: hall -> register -> board -> accept hunt -> walk -> fight -> walk back + turn in -> repeat.
// Usage: node session.mjs [seed] [contracts]
const T='/home/user/Claude-AI-RPG-Game/avereth-engine/tests/v4/';
const L=await import(T+'chain_lib.js');
const {GO}=await import(T+'patch8_lib.js');
const {say}=await import(T+'patch8_lib.js');const {NOTHING_LINE}=await import('/home/user/Claude-AI-RPG-Game/avereth-engine/src/v4/extract.js');
const act=(g,t,...c)=>say(g,t,...c);const ans=(g,p,l=NOTHING_LINE)=>g.reply(p,l);
const seed=Number(process.argv[2]||11), N=Number(process.argv[3]||4);
const t0=Date.now();
const rows=[];
await L.withForce(L.QUIET, async()=>{
 const {g}=await L.registered({board:null,seed});
 let inputs=3;
 const pcs=()=>g.state().entities.pc.sheet;
 const snap=()=>{const s=g.state(),p=s.entities.pc.sheet;return {min:s.clock.minute,gold:p.gold,xp:p.xp,level:p.level,hp:p.hp,mp:p.mp,free:p.free_points,decisions:(s.decisions||[]).filter(d=>d.status!=='closed').length};};
 for(let k=0;k<N;k++){
  const s=g.state();
  const ls=L.listed(g);
  const hunts=ls.filter(q=>q.hunt&&q.hunt.at);
  const lvl=pcs().level;
  const pick=hunts.filter(q=>(q.level||1)<=lvl+2).sort((a,b)=>(b.payout_gold||0)-(a.payout_gold||0))[0];
  const board={listings:ls.length,families:ls.map(q=>q.family+'@'+q.level+':'+q.payout_gold).join(' '),hunts:hunts.length};
  if(!pick){rows.push({k,board,note:'no playable hunt; sleep a day'});await act(g,'I sleep until morning.',L.SLEEP());inputs++;await ans(g,'He sleeps.');await act(g,'I read the Guild board.',{type:'board.read',rank:null});inputs++;await ans(g,'He reads the board.');continue;}
  const before=snap();
  await act(g,'I take the hunt.',{type:'quest.accept',quest:pick.id,quote:'I take the hunt'});inputs++;
  await ans(g,'The clerk logs it.');
  const area=pick.hunt.at,name=g.state().places[area].name;
  await act(g,`I walk out to ${name}.`,GO(area,`I walk out to ${name}`));inputs++;
  const {species,anchor}=pick.hunt;
  const need=pick.objectives?.[0]?.qty||1;
  let rounds=0,turns=0;const hpStart=pcs().hp;
  for(let i=0;i<need;i++){
   await ans(g,`A ${species} appears.`,L.CREATURE({ref:species+i,species,anchor,desc:[species]}));
   for(let j=0;j<20&&L.foes(g).length;j++){
     const st=g.state();
     const mp=st.encounter?.combatants?.pc?.current?.mp ?? pcs().mp;
     const sk=mp>=12?'mage.flame_lance':'mage.basic_attack';
     await act(g,'I attack.',{type:'use_skill',skill:sk,target:L.foes(g)[0],quote:'I attack'});inputs++;turns++;
     if(g.state().entities.pc.status==='dead'){break;}
     await ans(g,'The fight goes on.');
   }
   rounds+=0;
   if(g.state().entities.pc.status==='dead')break;
  }
  const mid=snap();
  const dead=g.state().entities.pc.status==='dead';
  if(!dead){await act(g,'I walk back to the Guild hall and turn in the hunt.',GO(L.HALL,'I walk back to the Guild hall'),{type:'quest.turn_in',quest:pick.id,quote:'turn in the hunt'});inputs++;
   await ans(g,'The clerk pays him.');
   await act(g,'I read the Guild board.',{type:'board.read',rank:null});inputs++;await ans(g,'He reads the board.');}
  const after=snap();
  rows.push({k,board,pick:{title:pick.title,family:pick.family,level:pick.level,pay:pick.payout_gold,need,anchor,window:[pick.hunt.min_level,pick.hunt.max_level]},turns,hpLostFight:hpStart-mid.hp,dead,status:g.state().quests[pick.id].status,dMin:after.min-before.min,dGold:after.gold-before.gold,dXp:{before:before.xp,after:after.xp},level:[before.level,after.level],free:after.free,decisions:after.decisions});
  if(dead)break;
 }
 const f=snap();
 console.log(JSON.stringify({seed,final:f,inputs,modelCalls:g.log.length,chatMessages:g.chat.length,ms:Date.now()-t0},null,0));
 for(const r of rows)console.log(JSON.stringify(r));
});
