// Focused paired sensitivity test. Character creation, items, checks and combat
// are engine paths. Starting XP, kit, STA and opponents are controlled fixtures.
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';
import { character, load } from './combat.mjs';
import { applyEvent } from '../../src/state.js';
import { Dice } from '../../src/rng.js';
import { scaleCreature } from '../../src/npcgen.js';
import { gearOfferProfile, wornPiece } from '../../src/v4/items.js';
import { mintGear } from '../../src/gear.js';
import { armorClass, sheetSneakPct } from '../../src/derived.js';
import { stealthEvents } from '../../src/checks.js';
import { initEncounter, runCombat, terminal, combatTargets } from '../../src/combat.js';

// For each five-point bin, the first seed opening at its midpoint. Deliberately
// stratified on the check only, no selection on damage, survival or initiative.
export function seeds() {
    const bins=new Map();
    for(let i=9101;bins.size<20;i++) {
        const die=new Dice(i).d100('probe');
        if (die%5===3 && !bins.has(die)) bins.set(die,i);
    }
    return [...bins.values()];
}

export const cases=[
    ['trail',10,'rogue','wolf',3,'normal','SHORT'],
    ['den',10,'rogue','wolf',1,'boss','SHORT'],
    ['gorge',10,'warrior','boar',2,'normal','SHORT'],
    ['tower',18,'rogue','goblin_shaman',1,'boss','SHORT'],
    ['bridge',18,'warrior','boar',1,'elite','SHORT'],
    ['arch',18,'rogue','goblin_shaman',2,'normal','MEDIUM'],
    ['flight',10,'rogue','boar',3,'normal','SHORT'],
    ['pass',10,'rogue','wolf',3,'normal','SHORT'],
    ['wound',18,'warrior','boar',1,'elite','SHORT'],
];
const variants=['none','moderate','loaded'];
const bases=['light_armor','medium_armor','heavy_armor'];

export function fixture(c,scenario,base) {
    const [label,level,role,anchor,count,type,band]=scenario;
    const archer=role==='rogue', rank=level<15?'F':'E';
    const build=archer ? {skills:['ranger.twin_shot','ranger.power_shot'],stats:{AGI:3,PER:1,VIT:2}} :
        {skills:['warrior.heavy_slash','warrior.guard'],stats:{STR:3,AGI:1,VIT:2}};
    const s=character(c,{class:role,level,...build});
    const sh=s.entities.pc.sheet;
    const gear=gearOfferProfile(c,{rank,base,quality:'common'});
    // Same budget ceiling for all three candidates. No extra consumables from change.
    assert.ok(gear.value_gold<=(level<15?64:196));
    const armor=mintGear(c,s,gear,{kind:'simulation',key:base});
    sh.equipment.armor=wornPiece(armor,{id:armor.piece_id,name:armor.title});
    const weapon=mintGear(c,s,gearOfferProfile(c,{rank,base:archer?'shortbow':'sword',quality:'common'}),{kind:'simulation',key:'weapon'});
    sh.equipment.weapon=wornPiece(weapon,{id:weapon.piece_id,name:weapon.title});
    sh.sta=35;
    if (['flight','pass','wound'].includes(label)) sh.hp=Math.floor(sh.hp/3);
    const ids=[];
    for (let i=0;i<count;i++) {
        const id='foe'+i,a=c.anchors.get(anchor);
        s.entities[id]={id,kind:'creature',name:a.name,anchor,profile:scaleCreature(a,level,type,c),status:'alive',location:s.scene.location};
        s.scene.present.push(id);
        s.scene.positions[id]={band,cover:'none'};
        ids.push(id);
    }
    return {s,ids,level,archer,label};
}

export function probe(c,g,variant,seed) {
    const {ids,archer,label}=g, state=structuredClone(g.s), dice=new Dice(seed), sh=state.entities.pc.sheet;
    const category=armorClass(sh.equipment.armor), strong=sh.stats.STR>=15;
    const mods=variant==='none'?0:category==='Heavy'?(variant==='loaded'?(strong?-20:-35):(strong?-10:-20)):
        category==='Medium'?-10:0;
    // Real rule in the loaded series. Counterparts replace only this modifier
    // using the standard additive situational input of the same opposed check.
    const delta=mods-sheetSneakPct(sh,c);
    if (variant==='loaded') assert.equal(delta,0);
    const stealth=stealthEvents(state,c,dice,{mods:delta?[delta]:[]});
    for(const ev of stealth.events) applyEvent(state,ev);
    const action=(target,sta,band)=>{
        if (!archer && ['MEDIUM','LONG'].includes(band)) return {kind:'move',dir:'closer',target};
        const skill=archer ? (sta>=12?'ranger.power_shot':'weapon.bow_shot'):
            sta>=7?'warrior.heavy_slash':'warrior.basic_attack';
        return {kind:'attack',target,skill,...(!archer && band==='SHORT'?{move:'closer'}:{})};
    };
    const first=action(ids[0],sh.sta,state.scene.positions[ids[0]].band);
    const enc=initEncounter(state,c,dice,{actor:'pc',...first},ids.map(id=>({id,side:'hostile'})),'armor.'+seed,{c:true});
    const ctx={state,enc,content:c,dice,c:true};
    state.encounter=enc;
    const pc=enc.combatants.pc.current;
    let turns=0,sprints=0;
    while (!terminal(enc)) {
        const foe=combatTargets(enc)[0];
        const intent=!turns?first:label==='flight'?{kind:'flee'}:action(foe.id,pc.sta,foe.band);
        const r=runCombat(ctx,intent);
        assert.ok(!r.illegal,JSON.stringify([label,r.illegal,intent]));
        assert.ok(!r.records.some(x=>x.illegal),JSON.stringify(r.records.filter(x=>x.illegal)));
        sprints+=r.records.filter(x=>x.actor==='pc' && x.kind==='sprint').length;
        assert.ok(++turns<40);
    }
    const result=pc.defeated?'dead':pc.escaped?'escaped':'won';
    return {label,seed,variant,category,roll:stealth.check.roll,chance:stealth.check.chance,
        hidden:stealth.check.success,result,hp:pc.hp,sta:pc.sta,turns,sprints};
}

async function main() {
    const c=await load(), sample=seeds();
    const counts=(batch,key)=>batch.reduce((n,x)=>n+Number(x[key]),0);
    const count=(batch,key)=>batch.filter(x=>x.result===key).length;
    console.log('case,variant,armor,chance,sneaks,wins,escapes,deaths,winnerHP,turns,sprints,exclusiveVsHeavy,exclusiveHeavy');
    for (const scene of cases) for(const variant of variants) {
        const sets=bases.map(base=>{
            const g=fixture(c,scene,base);
            return sample.map(seed=>probe(c,g,variant,seed));
        });
        const exclusive=(a,b)=>a.filter((x,i)=>x.result!=='dead' && b[i].result==='dead').length;
        for (const batch of sets) {
            const {label,category,chance}=batch[0];
            const wins=batch.filter(x=>x.result==='won');
            console.log([label,variant,category,chance,counts(batch,'hidden'),wins.length,
                count(batch,'escaped'),count(batch,'dead'),counts(wins,'hp'),counts(batch,'turns'),
                counts(batch,'sprints'),exclusive(batch,sets[2]),exclusive(sets[2],batch)].join(','));
        }
    }
}
if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) await main();
