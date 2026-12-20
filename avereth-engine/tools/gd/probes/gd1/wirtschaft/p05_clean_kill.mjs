// Experiment "Sauberer Fang": would a material-quality rule read from the existing combat records create a real choice?
// Rule tested (prototype, not product): a creature killed by a single-target strike after at most 2 strikes from Alaric
// v3 (area = strikes on more than one distinct target in one action): killed by an area attack (a record with >1 strike): CRUDE; killed by a single-target strike and never caught in an
// area attack: FINE; single-target kill after area damage: COMMON.
const ROOT='/home/user/Claude-AI-RPG-Game/avereth-engine';
const sim=await import(ROOT+'/tools/sim/combat.mjs');
const c=await sim.load();
const builds={
  'Warrior Longsword (Quick Slash+Cleave)':{class:'warrior',skills:['warrior.quick_slash','warrior.cleave'],level:8},
  'Warrior Longsword (Cleave+Wake Cut)':{class:'warrior',skills:['warrior.cleave','warrior.wake_cut'],level:8},
  'Rogue Dagger (Long Lunge+Piercing Thrust)':{class:'rogue',skills:['rogue.long_lunge','rogue.piercing_thrust'],level:8},
  'Rogue Dagger (Fan of Blades+Twin Fang)':{class:'rogue',skills:['rogue.fan_of_blades','rogue.twin_fang'],level:8},
  'Rogue Bow (Reedline+Power Shot)':{class:'rogue',skills:['rogue.reedline_shot','ranger.power_shot'],level:8},
  'Mage Staff (Forked Ember+Arcane Ward)':{class:'mage',skills:['mage.forked_ember','mage.arcane_ward'],level:8},
};
const foes=[{anchor:'wolf',level:8,count:3},{anchor:'boar',level:8,count:1},{anchor:'bear',level:9,count:1}];
const N=80;
for (const [name,b] of Object.entries(builds)){
  const row=[];
  for (const f of foes){
    let fine=0,crude=0,common=0,kills=0,wins=0,rounds=0;
    for(let i=0;i<N;i++){
      let r; try { r=sim.simulate(c,{id:'x',pc:b,opponent:f,band:f.anchor==='wolf'?'SHORT':'MEDIUM',tactic:'skill'},300+i,{detail:true}); } catch(e){ row.push(f.anchor+': '+e.message.slice(0,60)); break; }
      wins+=r.outcome==='pc'; rounds+=r.rounds;
      const burnt={};
      for (const rec of r.records.filter(x=>x.actor==='pc')){
        const area=new Set((rec.strikes||[]).map(t=>t.target)).size>1;
        for (const s of rec.strikes||[]){ if(area) burnt[s.target]=true;
          if (s.hp_after===0 && s.hp_before>0){ kills++;
            if (area) crude++; else if (!burnt[s.target]) fine++; else common++; } }
      }
    }
    if (kills) row.push(`${f.count}x ${f.anchor} L${f.level}: win ${(wins/N*100).toFixed(0)}%, fine ${(fine/kills*100).toFixed(0)}% / common ${(common/kills*100).toFixed(0)}% / crude ${(crude/kills*100).toFixed(0)}%`);
  }
  console.log('== '+name+'\n   '+row.join('\n   '));
}
