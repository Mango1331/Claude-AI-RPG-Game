import {lastDose,hud} from './tests/v4/k_last_dose_lib.js';
import {content as c,HALL,withForce,QUIET,whole} from './tests/v4/chain_lib.js';
import {preview} from './src/ui/model/combat_view.js';
import {cargoStatus} from './src/v4/battlefield.js';
import {say,walk} from './tests/v4/patch8_lib.js';
import {secureChoice} from './src/v4/monster_patterns.js';
const {g,q,foe,person}=await lastDose({style:'bow',seed:21});
await g.player('#party help '+person+' -> '+HALL);
const snapshot=structuredClone(g.chat);
const draft=a=>preview(g.state(),1,c,{base_revision:1,encounter:g.state().encounter?.id,selection:{id:'probe',...a}});
import {cargoReceiver} from './src/v4/field_cargo.js';
import {goalState} from './src/v4/objectives.js';
const exchange=async type=>{
 const s=g.state(), {cargoRef:object}=cargoStatus(s);
 const to=type==='give'?cargoReceiver(s,s.objects[object]):null;
 const r=await say(g,type==='give'?'I give the sealed medicine case to Maren.':'I pick up the case.',{type,object,qty:1,...to?{to}:{}})
 if(r.action==='context')await g.reply('He reaches for the case.');
};
for(const approach of [false,true])for(const rope of [false,true]) await withForce(QUIET,async()=>{
 g.chat=structuredClone(snapshot);
 const a={kind:'attack',target:foe,skill:'ranger.twin_shot',approach};
 const d=draft(a);
 await hud(g,a);
 const open=g.state().encounter;
 if(rope)await hud(g,secureChoice(g.state()));
 await hud(g,{...a,approach:false});
 whole(g,'battle');
 const end=g.state(), pc=end.entities.pc.sheet;
 await exchange('take');
 await walk(g,HALL,{text:'I return to the Alderwatch Guild hall.'});
 const readyBefore=goalState(g.state(),c,g.state().quests[q.id]).ready;
 await exchange('give');
 await hud(g,{kind:'quest.turn_in',quest:q.id});
 g.chat=JSON.parse(JSON.stringify(g.chat)); whole(g,'return');
 const s=g.state(),rr=s.rescues[person],r=s.quests[q.id].receipt;
 console.log(JSON.stringify({approach,rope,risks:d.risks,delta:d.objectiveDelta.map(x=>x.text),first:[open.combatants.pc.current.hp,open.combatants[foe].current.hp],end:[pc.hp,pc.sta,pc.inventory.standard_arrow,end.clock.minute],doses:cargoStatus(s).stock,delivered:cargoStatus(s).phase,readyBefore,arrival:rr.arrivedAt,deadline:rr.deadline,paths:r.metPaths,path:r.chosenPath,xp:r.xpRefs.xp,gold:s.entities.pc.sheet.gold}));
});
