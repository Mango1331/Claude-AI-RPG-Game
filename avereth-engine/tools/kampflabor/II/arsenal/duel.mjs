import assert from 'node:assert/strict';
import {character} from '../../../sim/combat.mjs';
import {applyEvent} from '../../../../src/state.js';
import {validateState} from '../../../../src/validate.js';
import {scaleCreature} from '../../../../src/npcgen.js';
import {gearOfferProfile, wornPiece} from '../../../../src/v4/items.js';
import {mintGear} from '../../../../src/gear.js';
import {ammoProfile, gainEvents, plainSort, recoverable, sortInfo, sortOf} from '../../../../src/v4/ammo.js';
import {learnSkill} from '../../../../src/skills.js';
import {fightFeats} from '../../../../src/v4/feats.js';
import {initEncounter, runCombat, terminal, combatTargets, attackAction} from '../../../../src/combat.js';
import {Dice} from '../../../../src/rng.js';

// All foes are already part of the encounter. Only the lead can be hidden.
export const scenes = {
    hide: [10, 'SHORT', ['armored_beast',10,'elite']],
    road: [10, 'SHORT', ['wolf',10], ['wolf',10], ['wolf',10]],
    cave: [10, 'SHORT', ['bear',11,'boss']],
    pass: [18, 'SHORT', ['ogre',18], ['goblin',16]],
    veil: [18, 'SHORT', ['goblin_shaman',18], ['goblin_shaman',17]],
    reeds:[18, 'SHORT', ['serpent',18,'elite'], ['serpent',18]],
    tower:[18, 'MEDIUM',['armored_beast',18,'boss']],
    ford: [10, 'MEDIUM',['boar',10,'elite'], ['boar',10]]
};
export const builds = {swift:{AGI:3,PER:1,VIT:2}, keen:{AGI:1,PER:3,VIT:2}};
export const armors = ['light_armor','heavy_armor'];
export const sorts = ['plain','superior','piercing','frost','barbed'];
export const policies = ['reload','draw','twin','retreat'];
export const openers = band => band==='SHORT' ? ['open','ambush','surprised'] : ['open','ambush'];
export const draw = {kind:'switch_weapon',object:'kit.dagger'};
const attack = (skill,target,ammo) => ({kind:'attack',target,skill,...ammo && {ammo}});
const total = a => Object.values(a).reduce((x,y)=>x+y,0);

export function kit(c, cell) {
    const {scene,build,armor,sort,reserve=5,sta=35}=cell;
    const [level,band,...foes]=scenes[scene], rank=level<15?'F':'E';
    const s=character(c,{class:'rogue',level,stats:builds[build],skills:['ranger.twin_shot','ranger.power_shot']});
    const sh=s.entities.pc.sheet;
    const learn=learnSkill(s,c,'pc','rogue.twin_fang','arsenal');
    assert.deepEqual(learn.errors,[]);
    const book=e=>applyEvent(s,e);
    learn.events.forEach(book);
    for(const base of ['shortbow',armor,'dagger']) {
        const profile=mintGear(c,s,gearOfferProfile(c,{base,quality:'common',rank}),{kind:'labor',key:base});
        if(base==='dagger') book({t:'object.created',d:{object:{id:draw.object,kind:'item',profile,name:'Dagger',
            use:'equipment',qty:1,holder:{entity:'pc'},source:{how:'loot'}}}});
        else sh.equipment[profile.slot]=wornPiece(profile,{id:profile.piece_id,name:profile.title});
    }
    sh.sta=sta;
    const plain=plainSort(c);
    const p=sort==='plain'?null:ammoProfile(c,{rank,quality:'superior',effect:sort==='superior'?null:sort});
    const key=sortOf(c,p);
    if(p) gainEvents(s,c,'pc',key,p,2,{how:'loot'}).forEach(book);
    const plainCount=reserve+(p?0:2);
    if(plainCount) sh.inventory[plain]=plainCount;
    else delete sh.inventory[plain];
    book({t:'ammo.loaded',d:{id:'pc',load:{[key]:2},active:key}});
    const opponents=foes.map(([anchor,n,type='normal'],i)=>{
        const id='foe'+i, a=c.anchors.get(anchor);
        s.entities[id]={id,kind:'creature',name:a.name,anchor,profile:scaleCreature(a,n,type,c),status:'alive',location:s.scene.location};
        s.scene.present.push(id);
        s.scene.positions[id]={band,cover:'none'};
        s.scene.awareness[id]=cell.opening==='ambush'&&i===0?'unaware':'aware';
        return {id,side:'hostile'};
    });
    if(cell.opening==='surprised') s.scene.concealed=['foe0'];
    assert.deepEqual(validateState(s,c),[]);
    return {s,key,c,cell,opponents};
}

export function start({s,key,c,cell,opponents},seed,policy) {
    const dice=new Dice(seed), {opening}=cell;
    const first=attack(policy==='twin'?'ranger.twin_shot':'ranger.power_shot','foe0',key);
    const trigger=opening==='surprised'?{actor:'foe0',target:'pc'}:{actor:'pc',...first};
    const enc=initEncounter(s,c,dice,trigger,opponents,'enc.t'+seed,{c:true});
    assert.equal(enc.ambush,opening!=='open');
    return {ctx:{state:{...s,encounter:enc},content:c,enc,dice,c:true},key,policy};
}

const cut = target => attack('rogue.twin_fang',target);
const swap = (target,cur) => ({phase:[draw,cur.sta>=12?cut(target):attack('rogue.basic_attack',target)]});

// Every policy has the same emergency weapon if all arrows run out.
// The visible initiative stop, not the pre-combat band, determines when drawing is possible.
export function choose({ctx,key,policy}) {
    const {enc,content:c}=ctx;
    const {fixed,current:cur}=enc.combatants.pc;
    const [{id:target,band}]=combatTargets(enc);
    if(fixed.weapon_family==='precision') {
        if(band!=='ENGAGED' && band!=='SHORT') return {kind:'move',dir:'closer',target};
        return {...(cur.sta>=12?cut(target):attack('rogue.basic_attack',target)),...band==='SHORT'&&{move:'closer'}};
    }
    const empty=!total(cur.ammo), reserve=total(cur.reserve);
    if((empty&&!reserve) || (policy==='draw' && enc.shots?.length && band==='ENGAGED'))
        return band==='ENGAGED'?swap(target,cur):draw;
    const ammo=cur.ammo[key]?key:plainSort(c);
    const skill=policy==='twin'&&!enc.shots?.length?'ranger.twin_shot':
        cur.sta>=12?'ranger.power_shot':'weapon.bow_shot';
    const shot=attack(skill,target,ammo);
    if(empty) return {phase:[{kind:'refill',ammo},shot]};
    if(policy==='retreat' && attackAction(ctx,'pc',target,skill,{ammo,validateOnly:true,move:'away',moveTarget:target}).legal)
        return {...shot,move:'away',move_target:target};
    return shot;
}

export function step(run,act) {
    const {ctx}=run;
    const r=runCombat(ctx,act);
    assert.ok(!r.illegal,JSON.stringify([r.illegal,act]));
    // Mirror engine.js reveal on a real hostile attack. Keep the current encounter
    // available to weaponChange, including after a committed equipment transaction.
    ctx.state={...ctx.state,encounter:ctx.enc};
    if(ctx.state.scene.concealed.length && r.records.some(x=>x.actor==='foe0'&&x.kind==='attack'))
        ctx.state.scene={...ctx.state.scene,concealed:[]};
    return r.records;
}

export function battle(fixture,seed,policy,log) {
    const run=start(fixture,seed,policy), {enc,content:c}=run.ctx;
    const {cell}=fixture;
    let act=null,turns=0;
    do {
        const records=step(run,act);
        if(log) log.push({act,events:records.map(r=>[r.round,r.actor,r.skill||r.kind,r.ammo?.item,
            r.strikes?.map(s=>[s.target,s.hp_before,s.hp_after,s.reduced])])});
        if(terminal(enc)) break;
        assert.equal(enc.current,'pc');
        assert.ok(++turns<40);
        act=choose(run);
    } while (true);
    const cur=enc.combatants.pc.current;
    const foes=Object.values(enc.combatants).filter(x=>x.side==='hostile');
    const outcome=cur.defeated?'death':cur.escaped?'flight':foes.some(f=>f.current.surrendered)?'surrender':
        foes.some(f=>f.current.escaped)?'escape':foes.every(f=>f.current.defeated)?'win':'other';
    assert.notEqual(outcome,'other');
    const mine=enc.log.filter(r=>r.actor==='pc');
    const spent=(enc.shots||[]).reduce((n,r)=>n+r.used,0);
    const gross=(enc.shots||[]).reduce((n,r)=>n+r.used*sortInfo(c,r.item).value_gold,0);
    const recovered=recoverable(run.ctx.state,c,enc);
    const salvage=recovered.reduce((n,r)=>n+r.qty*sortInfo(c,r.key).value_gold,0);
    const left=total(cur.ammo),spare=total(cur.reserve);
    assert.equal(spent+left+spare,2+(cell.reserve??5));
    const costs=mine.reduce((n,r)=>n+(r.cost?.amount??0),0);
    assert.equal(cur.sta+costs,cell.sta??35);
    const proofs=fightFeats(run.ctx.state,c,enc)[0]?.d?.proofs||{};
    return {outcome,rounds:enc.log.at(-1).round,attacks:mine.filter(r=>r.kind==='attack').length,
        hp:cur.hp,staLeft:cur.sta,left,spare,spent,gross,salvage,net:gross-salvage,
        reloads:mine.filter(r=>r.kind==='refill').length,swaps:mine.filter(r=>r.kind==='switch_weapon').length,
        cuts:mine.filter(r=>r.skill==='rogue.twin_fang').length,
        barbCuts:mine.filter(r=>r.skill==='rogue.twin_fang').flatMap(r=>r.strikes).filter(h=>h.reduced?.some(s=>s.includes('Barbed Arrow'))).length,
        shortVolley:mine.filter(r=>r.skill==='ranger.twin_shot'&&r.strikes.length===1).length,
        defense:Number(!!proofs.defense),precision:Number(!!proofs.precision)};
}
