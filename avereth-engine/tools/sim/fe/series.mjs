// Fixed cells, not a balance score. New variants must use the same cases/seeds as their reference.
import fs from 'node:fs';
const classic = JSON.parse(fs.readFileSync(new URL('../configs/balancing3/variants.json', import.meta.url)));
const classes = ['warrior','mage','rogue'];
const tactical = {tactics:{policy:'tactical'}};
const foes = { apprentice:8, carapace:8, roads:classic.road_region.patches[0].set.road_human_levels };
const economy = { reward:true, market:true, potion:2, tuition:true };
const policy = { profile_overrides:tactical };
const arsenal = { warrior:['warrior.stormstep','warrior.cleave'], mage:['mage.thunderstone','mage.arcane_wave'], rogue:['rogue.twin_fang','rogue.fan_of_blades'] };
const all = {belt:true, foes, combat:{}, arsenal:{}, economy, passives:{}};
const candidate = (id,fe,patches=[]) => ({id,patches:[{target:'rules.json:fe',set:fe},...patches]});
const r1 = {
  split: candidate('distance',{foes,combat:{crit:false,gap:3,resolve:1}}),
  pressure: candidate('tempo',{belt:true,combat:{gap:0}}),
  hybrid: candidate('forge',all),
  education: candidate('training',{belt:true,combat:{gap:0},passives:{},economy}),
};
const fight = (seed_base,reps,variants,cases,grid={},ignore=[]) => ({
  task:'tactics.fight',reps,seed_base,workers:4,pair_ignore:ignore,defaults:{...policy,level:6,band:'MEDIUM',opening:'foe',trace:'none',kit:'aoe',potions:{hp:1}},cases,grid,variants,
});
const career = (seed_base,reps,variants,cases,grid={cls:classes},ignore=[]) => ({
  task:'adventure.run',reps,seed_base,workers:4,pair_ignore:ignore,
  defaults:{...policy,level:1,kit:'aoe',max_contracts:80,stop_level:29,death_policy:'reload',encounter:'groups',kinds:['hunt','catch','drive'],fallback:'wait',strategy:'sofortkaeufer'},
  cases,grid,variants,
});
const gate = [
  {id:'pack',level:4,foe:'wolf',count:3},{id:'cutpurse',npc:'bandit',level:7},
  {id:'wisp',level:8,foe:'spirit',gap:2},{id:'wall',level:11,foe:'ogre',gap:1},
  {id:'chief',level:12,foe:'goblin',type:'elite',kit:'single'},
  {id:'duo',level:17,foes:[{anchor:'goblin_shaman',level:16},{anchor:'armored_beast',level:15}]},
  {id:'hunt',level:19,foe:'goblin',count:3,gap:-4},{id:'ruin',level:24,foe:'skeleton',type:'boss',gap:-2,kit:'single'},
];
const techniques = (level,cls) => [ {foe:'spirit',gap:2},{foe:'ogre',gap:1},{foe:'goblin',type:'elite',opening:'ambush',band:'SHORT'} ].flatMap((cs,i) =>
  ['aoe','new'].map(k=>({...cs,id:cls+i+k+level,level,cls,kit:k==='new'?arsenal[cls]:k})));
export const plans = {
  R1_gate:fight(1047,14,[null,classic.combo_a,classic.a_crit,r1.split,r1.pressure,r1.hybrid],gate,{cls:classes}),
  R1_choices:fight(1048,14,[r1.hybrid],classes.flatMap(c=>techniques(8,c)),{},['kit']),
  R1_path:career(1049,5,[null,r1.pressure,r1.education,r1.hybrid],[{id:'early',stop_level:15}]),
};

const craft = {...all,passives:{mastery:true},economy:{...economy,maul:true},foes:{...foes,reach:true},combat:{gap:2,resolve:1}};
const r2 = candidate('craft',craft);
const investment = values => values.map(v=>({id:v,label:v,strategy_overrides:v==='normal'?{}:{investment:v}}));
plans.R2_path=career(2051,5,[null,classic.combo_a,classic.a_crit,r1.hybrid,r2],[{id:'standard'}]);
plans.R2_invest=career(2052,5,[r2],investment(['normal','study','manual','effect','supply']),{cls:classes},['label','strategy_overrides']);
const pressure=[
  {id:'club',foe:'ogre',level:10,gap:1,band:'SHORT'},
  {id:'witch',level:13,foes:[{anchor:'goblin_shaman',level:14},{anchor:'wolf',level:11}]},
  {id:'watch',level:16,npc:'guard',opening:'foe_ambush',band:'SHORT'},
  {id:'chief',level:12,foe:'goblin',type:'elite',opening:'ambush',band:'SHORT'},
  {id:'pack',level:9,foe:'wolf',count:3,band:'SHORT',behaviour:'product'},
  {id:'packMorale',level:9,foe:'wolf',count:3,band:'SHORT',behaviour:'morale'},
];
plans.R2_pressure=fight(2053,12,[r1.hybrid,r2],classes.flatMap(cls=>pressure.flatMap(row=>['single','new'].map(k=>({...row,id:row.id+'-'+cls+'-'+k,cls,kit:k==='new'?arsenal[cls]:k})))),{},['kit','behaviour']);
const delves = [
  {id:'keep',level:12,sequence:[{npc:'bandit',gap:-2},{foe:'goblin',gap:-3,count:3},{foe:'spirit',gap:-1},{foe:'ogre',type:'elite',gap:-3}]},
  {id:'hollow',level:22,sequence:[{foe:'skeleton',count:2,gap:-4},{foes:[{anchor:'goblin_shaman',level:19},{anchor:'armored_beast',level:18}]},{foe:'spirit',gap:-3,type:'boss'}]},
];
plans.R2_dungeon={task:'tactics.chain',reps:9,seed_base:2054,workers:4,pair_ignore:['companions','rest'],
 defaults:{...policy,kit:'aoe',potions:{hp:2},band:'MEDIUM',opening:'foe'},
 cases:delves.flatMap(row=>[{rest:'none'},{rest:'profile'},{rest:'profile',companions:[{cls:'warrior'}]}].map((x,i)=>({...row,...x,id:row.id+i}))),
 grid:{cls:classes},variants:[null,r2]};
