// Fixed cells and policy contrasts. Reuse the exact historical rule objects for the controls.
import {plans as previous} from '../fe/series.mjs';
export const [product,A,K1,,frontier] = previous.V_path.variants;
export const controls=[product,A,K1,frontier];
export const alter=(arm,id,{combat,economy,passives,board,...other})=>{
  const p=arm.patches[0].set;
  return {id,patches:[{target:'rules.json:fe',set:{
    ...p, ...other, combat:{...p.combat,...combat}, economy:{...p.economy,...economy},
    passives:{...p.passives,...passives}, board:{...p.board,...board}
  }}]};
};
export const common=alter(frontier,'common',{
  passives:{priority:true,styles:1}, economy:{keepE:true,lessons:true}, board:{danger:true},
});
export const classes=['warrior','mage','rogue'];
export const policy={profile_overrides:{tactics:{policy:'tactical',mobile:true}}};
export const kitOptions={
  area:{warrior:['warrior.stormstep','warrior.cleave'],mage:['mage.thunderstone','mage.arcane_wave'],rogue:['rogue.twin_fang','rogue.fan_of_blades']},
  duel:{warrior:['warrior.stormstep','warrior.heavy_slash'],mage:['mage.thunderstone','mage.flame_lance'],rogue:['rogue.twin_fang','rogue.evasive_step']},
  ward:{warrior:['warrior.stormstep','warrior.guard'],mage:['mage.thunderstone','mage.arcane_ward'],rogue:['rogue.twin_fang','rogue.piercing_thrust']},
};
export const sets=(cases,choices=Object.keys(kitOptions))=>classes.flatMap(cls=>cases.flatMap(row=>choices.map(label=>({
  ...row,id:row.id+'-'+cls+'-'+label,cls,kit:kitOptions[label]?.[cls]??label,label
}))));
export const fight=(seed_base,reps,variants,cases,grid={cls:classes},pair_ignore=['kit','label','band'])=>({
  task:'tactics.fight',reps,seed_base,workers:4,pair_ignore,defaults:{...policy,level:6,band:'MEDIUM',opening:'foe',trace:'none',kit:'aoe',potions:{hp:1}},cases,grid,variants,
});
export const paths=(seed_base,reps,variants,cases,grid={cls:classes},pair_ignore=['label','strategy_overrides','kit','market','strategy','build','follow_up','danger_choice'])=>({
  task:'adventure.run',reps,seed_base,workers:4,pair_ignore,
  defaults:{...policy,level:1,kit:'aoe',max_contracts:80,stop_level:29,death_policy:'reload',encounter:'groups',kinds:['hunt','catch','drive'],fallback:'wait',strategy:'sofortkaeufer'},
  cases,grid,variants,
});
// PB12: 11 cyclic shifts plus all negative. Blocked 3-way levels are exploratory.
const generator='++-+++---+-';
export const screen=Array.from({length:12},(_,i)=>{
 const sign=j=>i!==11&&generator[(i+j)%11]==='+';
 const level=(j,a,b,c)=>[a,b,c][(i+j)%3];
 return alter(common,'P'+String(i+1).padStart(2,'0'),{
   belt:sign(0),combat:{
     guardMinor:sign(1),guardCost:sign(2)?5:10,guardScale:sign(2)?0.5:0.375,
     basicBase:sign(3)?6:4,basicCost:level(0,0,2,5),stepPct:level(1,25,35,45),approach:sign(4),
     cap:sign(5)?45:30,maxMult:sign(5)?2.4:2.1,critScale:level(2,75,100,125),
     twinScale:sign(6)?100:65,precision:sign(6)?2:1,ambushRoll:sign(7),elite:sign(7)?8:4,boss:sign(7)?11:7,
     gap:sign(8)?2:0,resolve:sign(8)?1:0
   },
   passives:{styles:sign(9)?2:1,rareGap:sign(9)?8:6,earlyPct:sign(10)?100:50,cadenceLevel:sign(10)?15:18},
   economy:{potion:level(2,1,1.5,2),...(sign(2)?{healPct:0.2}:{}),gearPrices:sign(8)?{F:0.9,E:1.15,exceptional:1.1,effect:0.75}:{}},
   board:{entry:sign(4)?2:1,pay:sign(3)?'trail':'guild'},
 });
});
export const roles=[
 {id:'road1',level:1,npc:'bandit',band:'SHORT'},
 {id:'road2',level:4,npc:'bandit',count:2,gap:-1},
 {id:'road3',level:7,npc:'bandit',count:3,gap:-3,band:'SHORT'},
 {id:'wolves',level:4,foe:'wolf',count:3},
 {id:'lake',level:6,foe:'aquatic',count:3,gap:-2,band:'SHORT'},
 {id:'camp',level:7,foe:'goblin',count:2,gap:1,opening:'pc'},
 {id:'magic',level:9,foe:'spirit',gap:2,band:'LONG'},
 {id:'arch',level:11,foe:'goblin_shaman',gap:2,band:'LONG'},
 {id:'maul',level:12,foe:'ogre',gap:1,band:'SHORT'},
 {id:'risk',level:14,foe:'bear',type:'elite',gap:-2,opening:'foe_ambush'},
 {id:'group',level:18,foes:[{anchor:'goblin_shaman',level:16},{anchor:'armored_beast',level:15}]},
 {id:'normal',level:21,foe:'wolf',gap:-9,count:3},
 {id:'boss',level:23,foe:'armored_beast',type:'boss',gap:-5,opening:'ambush',band:'SHORT'},
 {id:'ridge',level:27,foe:'raptor',count:2,gap:1,band:'SHORT'},
];
const prices=[1,1.5,2].flatMap(potion=>[true,false].map(belt=>alter(common,'t'+potion+(belt?'B':'M'),{
  economy:{potion},belt,board:{entry:1,pay:'trail'}
})));
export const plans={
 S_path:paths(201101,10,[...controls,...screen],[{id:'early',stop_level:15}]),
 S_fight:fight(201102,20,[...controls,...screen],roles,{cls:classes,kit:['aoe','single']}),
 S_kit:fight(201103,18,[frontier,...screen],sets([1,4,6,7,8,9,10,12].map(i=>roles[i])),{}),
 S_price:paths(201104,10,prices,['sofortkaeufer','draufgaenger'].flatMap(strategy=>['normal','supply'].map(label=>({
   id:strategy+'-'+label,strategy,label,strategy_overrides:label==='supply'?{investment:'supply'}:{},stop_level:10
 })))),
};
// Three hybrid variants from the screen. Additional single removals follow separately.
export const spur=alter(screen[0],'Spur',{
  board:{entry:3,pay:'track'},
  combat:{basicCost:2,guardCost:8,guardScale:0.375,gap:2,resolve:1,cap:35,maxMult:2.2,critScale:100,twinScale:100,elite:8,boss:11},
  passives:{earlyPct:100},economy:{potion:1},
});
export const watch=alter(screen[3],'Wacht',{
  board:{entry:1,pay:'guild'},combat:{approach:false,critScale:100,ambushRoll:true},
  economy:{potion:1.5},
});
export const tide=alter(screen[1],'Flut',{
  board:{entry:3,pay:'trail'},combat:{twinScale:100,elite:8,boss:11},
});
export const contenders=[spur,watch,tide];
const mainRoles=roles.map(r=>r.id==='risk'?{...r,band:'SHORT'}:r);
const heavy=[
 {id:'cave',level:12,foe:'goblin',type:'elite',opening:'foe',band:'SHORT'},
 {id:'cut',level:20,foe:'armored_beast',type:'boss',gap:-4,opening:'ambush',band:'SHORT'},
 {id:'open',level:20,foe:'armored_beast',type:'boss',gap:-4,opening:'pc',band:'SHORT'},
 {id:'rush',level:26,foe:'ogre',type:'elite',gap:-2,opening:'foe_ambush',band:'SHORT'},
];
const preload={foes:[{anchor:'raptor',level:23,count:2}],opening:'foe',band:'MEDIUM'};
const trials=[
 {id:'pack',foes:[{anchor:'spirit',level:25,count:2}],band:'LONG',opening:'foe',preload},
 {id:'council',foes:[{anchor:'goblin_shaman',level:27},{anchor:'armored_beast',level:27},{anchor:'wolf',level:24}],band:'MEDIUM',opening:'foe'},
 {id:'tower',foes:[{anchor:'ogre',level:27,type:'elite'},{anchor:'goblin_shaman',level:26}],opening:'foe',band:'MEDIUM',preload},
];
function profiles(trials){
 return [
  {id:'regular',trials},
  {id:'cautious',profile:'vorsichtig',strategy:'vorsichtig',build:'defensive',danger_choice:'judge',home:'loc.ashbridge',trials},
  {id:'risk',profile:'draufgänger',strategy:'draufgaenger',build:'offensive',death_policy:'end',market:'master',trials},
  {id:'study',strategy:'zielsparer',strategy_overrides:{investment:'manual',lesson:'adaptive'},home:'loc.alderwatch',market:'master',trials},
 ];
}
const chronicle=(prefix,seed,variants,cases)=>Object.fromEntries(cases.map((row,i)=>[prefix+'_'+row.id,paths(seed+i,i?32:64,variants,[row])]));
// Fixed party, stock and time constraints. Fractional design in H, complementary/rest-arm controls in V.
function chainPlan(seed_base,variants,sequence,confirm=false) {
 const cases=sequence.flatMap((row,i)=>['none','profile'].flatMap(rest=>[0,1].flatMap(p=>['aoe','single'].map(kit=>{
   const hp=(+confirm+i+Number(rest==='none')+p+Number(kit==='aoe'))%2 ? 2:0;
   return {...row,id:[row.id,rest,p,kit,hp].join('-'),rest,companions:p?[{cls:'warrior'}]:[],kit,potions:{hp}};
 }))));
 return {task:'tactics.chain',seed_base,reps:32,workers:4,pair_ignore:['companions','rest','kit','potions'],
   defaults:{...policy,band:'MEDIUM',opening:'foe'},cases,grid:{cls:classes},variants};
}
const routes=[
 {id:'ford',level:7,sequence:[{npc:'bandit',gap:-3},{foe:'aquatic',gap:-2,count:2}]},
 {id:'tomb',level:22,sequence:[{foe:'skeleton',count:2,gap:-8},{foe:'spirit',gap:-4},{foes:[{anchor:'goblin_shaman',level:18},{anchor:'armored_beast',level:16}]},{foe:'bear',gap:-5,type:'elite'}]},
];
function delve(seed_base,variants,cases,grid){
 return {task:'f2/delve.mjs#delveTask',reps:32,workers:4,seed_base,variants,cases,grid,
  defaults:{...policy,kit:'aoe',home:'loc.glassmere',prelude:1,shop:true,rest:true},
  pair_ignore:['kit','shop','rest','companions','label']};
}
const focus=['STR','VIT','AGI','INT','WIL','PER'];
const attribute=[{id:'arc',level:13,foe:'spirit',gap:2},{id:'shell',level:13,foe:'armored_beast',gap:1},{id:'team',level:19,foes:[{anchor:'goblin_shaman',level:17},{anchor:'wolf',level:16}]}];
const historic=[product,A,K1,frontier];
const main=[product,frontier,...contenders];
const playable=[frontier,...contenders];
Object.assign(plans,{
 ...chronicle('H',202201,main,profiles(trials)),
 H_roles:fight(202210,40,[...historic,...contenders],mainRoles,{cls:classes,kit:['aoe','single']}),
 H_open:fight(202211,80,[...historic,...contenders],heavy,{cls:classes,kit:['aoe','single']},['label','kit','opening']),
 H_sets:fight(202212,40,playable,sets([1,4,6,7,8,9,10,12].map(i=>mainRoles[i]),['aoe','single','area','duel','ward']),{}),
 H_budget:fight(202213,40,contenders,sets(attribute,['area']).flatMap(row=>focus.map(k=>({...row,id:row.id+'-'+k,stats:{STR:1,VIT:1,AGI:1,INT:1,WIL:1,PER:1,[k]:5}}))),{},['stats']),
 H_chain:chainPlan(202214,contenders,routes),
 H_critical:{...fight(202215,60,playable,
  ['warrior','rogue'].flatMap(cls=>['single','duel'].flatMap(label=>['armored_beast','spirit'].map(foe=>({
   id:[cls,label,foe].join('-'),cls,label,level:18,foe,kit:kitOptions[label]?.[cls]??label,type:'elite',gap:-1,band:'SHORT'
  })))),{opening:['pc','ambush'],passive:[false,true],weaponFx:[false,true]},['label','kit','opening','passive','weaponFx']),
  task:'f2/critical.mjs#criticalTask'},
});
plans.H_dodge=fight(202216,60,playable,
  [mainRoles[1],mainRoles[4],mainRoles[8],mainRoles[12],heavy[3]].flatMap(row=>[true,false].map(mobile=>({
    ...row,id:row.id+(mobile?'-step':'-hold'),cls:'rogue',kit:kitOptions.duel.rogue,profile_overrides:{tactics:{policy:'tactical',mobile}}
  }))),{},['profile_overrides']);
