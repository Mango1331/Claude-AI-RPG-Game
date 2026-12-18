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

const weave = {...craft,passives:{...craft.passives,cadence:true},economy:{...craft.economy,masterpiece:true}};
const r3 = candidate('weave',weave);
// Fixed post-career challenge, not a population rule. New characters pay for every item and earn all their PP.
const tower={foes:[{anchor:'ogre',level:27,type:'elite'},{anchor:'goblin_shaman',level:26}],opening:'foe',band:'MEDIUM'};
const paths = (choices,extra={})=>classes.flatMap(cls=>choices.map(v=>({
  ...extra,id:v+'-'+cls,label:v,cls,market:'master',follow_up:tower,
  ...(v==='starter'?{}:{kit:arsenal[cls]}),
  strategy_overrides:['starter','normal'].includes(v)?{}:{investment:v},
})));
plans.R3_paths=career(3070,5,[r3],paths(['starter','normal','patron','scholar']),{},['label','strategy_overrides','kit']);
const spending = ['STR','VIT','AGI','INT','WIL','PER'];
const trials = [
  {cls:'warrior',foe:'spirit',gap:2},{cls:'mage',foe:'ogre',gap:2},{cls:'rogue',foe:'goblin',type:'elite',gap:2},
];
plans.R3_stats=fight(3071,20,[r3],trials.flatMap(x=>spending.map(k=>({
  ...x,level:13,id:x.cls+'-'+k,kit:arsenal[x.cls],stats:{STR:1,VIT:1,AGI:1,INT:1,WIL:1,PER:1,[k]:5},
}))),{},['stats']);
plans.R3_gap=fight(3072,10,[candidate('noGap',{...weave,combat:{...weave.combat,gap:0}}),r3],
  [5,11,17,26].map(level=>({id:'fixed'+level,level,foes:[{anchor:'goblin',level:11,count:2}]})),{cls:classes},['level']);
const toll=[
  {id:'club',level:10,foe:'ogre',gap:1},
  {id:'elite',level:12,foe:'ogre',type:'elite',gap:-3},
  {id:'two',level:22,foes:[{anchor:'goblin_shaman',level:19},{anchor:'armored_beast',level:18}]},
];
const counter = {warrior:['warrior.stormstep','warrior.heavy_slash'],mage:['mage.thunderstone','mage.flame_lance'],rogue:['rogue.twin_fang','rogue.evasive_step']};
plans.R3_toll=fight(3073,10,[candidate('shortClub',{...weave,foes:{...weave.foes,reach:false}}),r3],classes.flatMap(cls=>toll.flatMap(row=>[arsenal[cls],counter[cls]].map((kit,i)=>({...row,id:row.id+cls+i,kit,cls})))),{},['kit']);

// Candidate as an ordinary rules.json property, shared with the host acceptance fixture.
const proposed = JSON.parse(fs.readFileSync(new URL('./candidate.json', import.meta.url)));
const r4 = candidate('frontier',proposed);
const field = {foes:[{anchor:'armored_beast',level:27},{anchor:'wolf',level:24}],band:'SHORT',opening:'foe'};
const patrol = (cls,label,kit='aoe',extra={})=>({id:label+'-'+cls,label,cls,kit,market:'master',follow_up:field,...extra});
plans.R4_board=career(4081,6,[r3,r4],classes.flatMap(cls=>[
  patrol(cls,'base'),patrol(cls,'specialist',cls==='warrior'?counter[cls]:arsenal[cls],{strategy_overrides:{investment:'patron'}}),
]),{},['label','strategy_overrides','kit']);
// Reuse an optimization cell to distinguish the cap remedy from different jobs and different play.
plans.R4_cap=career(3070,5,[r3,candidate('alternative',{...weave,passives:proposed.passives})],
  paths(['normal']).filter(x=>x.cls==='mage'),{},['label','strategy_overrides','kit']);

// Holdout. No calibration from these seeds. Report failures, party, policy and payment separately.
const comparisons=[null,classic.combo_a,classic.a_crit,classic.a_crit_mage,r4];
const hold=[
  {id:'twins',level:5,npc:'bandit',gap:-1,count:2,band:'SHORT'},
  {id:'caster',level:9,foes:[{anchor:'spirit',level:9},{anchor:'goblin',level:6}],band:'LONG'},
  {id:'cloud',level:11,foe:'raptor',count:3,gap:-3,opening:'pc'},
  {id:'stalker',level:14,foe:'bear',gap:1,type:'elite',kit:'single',opening:'foe_ambush'},
  {id:'return',level:16,foes:[{npc:'bandit',level:8},{anchor:'wolf',level:9}],band:'SHORT'},
  {id:'ruin',level:20,foe:'armored_beast',type:'boss',gap:-4,kit:'single',opening:'ambush',band:'SHORT'},
  {id:'crossing',level:25,foes:[{anchor:'ogre',level:22},{anchor:'goblin_shaman',level:20}],band:'MEDIUM'},
  {id:'ridge',level:28,foe:'raptor',gap:1,count:2,band:'SHORT'},
];
plans.V_fight=fight(90411,28,comparisons,hold,{cls:classes});
// Check actual careers against historical candidates at a fresh seed; old starter sets for every arm.
plans.V_path=career(90412,8,comparisons,[{id:'common',follow_up:{foes:[{anchor:'bear',level:28,type:'elite'}],opening:'foe',band:'MEDIUM'}}]);
const styles=[
  {id:'newcomer',profile:'anfänger',profile_overrides:{},strategy:'beobachtet',death_policy:'end'},
  {id:'cautious',profile:'vorsichtig',profile_overrides:{},strategy:'vorsichtig',build:'defensive',danger_choice:'judge',home:'loc.asterhall'},
  {id:'duo',strategy:'gruppe1',market:'master',home:'loc.asterhall'},
  {id:'risk',strategy:'draufgaenger',build:'offensive',death_policy:'end',market:'master'},
  {id:'substitute',strategy:'zielsparer',fallback:'lab',build:{passives:'decline'}},
];
plans.V_styles=career(90413,4,[null,r4],styles,{cls:classes},['profile','profile_overrides','strategy','build','market','danger_choice','home','death_policy','fallback']);
plans.V_earned=career(90414,6,[r4],classes.flatMap(cls=>[
  patrol(cls,'standard','aoe',{home:'loc.asterhall'}),
  patrol(cls,'magecraft',arsenal[cls],{home:'loc.asterhall',strategy_overrides:{investment:'manual'}}),
  patrol(cls,'choice',counter[cls],{home:'loc.asterhall',strategy_overrides:{investment:'patron'}}),
]),{},['label','strategy_overrides','kit']);
