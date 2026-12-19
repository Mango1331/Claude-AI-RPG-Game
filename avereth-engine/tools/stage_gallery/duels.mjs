// Test and gallery only. Fresh synthetic encounters with the actual starter
// selection, ordered combat phase and receipts. No playback-only attacks.
import assert from 'node:assert/strict';
import {Game} from '../../tests/helpers.js';
import {demoDefinitions} from '../../tests/ui/stage_recipes_fixtures.js';
import {skillOf,startClasses,startStyles} from '../../src/content.js';
import {defineSkill,learnSkill} from '../../src/skills.js';
import {applyEvent} from '../../src/state.js';
import {scaleCreature} from '../../src/npcgen.js';
import {ammoProfile,gainEvents,sortOf} from '../../src/v4/ammo.js';
import {itemTraits} from '../../src/v4/items.js';
import {Dice} from '../../src/rng.js';
import {initEncounter,orderedPhase,attackAction} from '../../src/combat.js';
import {combatResult} from '../../src/ui/stage/combat-timeline.js';

const sets={
    forest:'wolf',quarry:'ogre',road:'goblin',warrens:'goblin',sanctum:'skeleton',crypt:'skeleton'
};

// The gallery compares the 24 individually authored gestures across builds, including Razor Cut (now a manual).
export function galleryMoves(content,cls) {
    const names={
        warrior:'basic_attack heavy_slash guard cleave quick_slash charge deflect stormstep',
        mage:'basic_attack arcane_bolt arcane_ward flame_lance arcane_wave blink focused_ward thunderstone',
        rogue:'basic_attack razor_cut piercing_thrust long_lunge evasive_step fan_of_blades guarded_cut twin_fang',
    };
    return names[cls].split(' ').map(k=>cls+'.'+k).filter(id=>content.skills.has(id));
}

export function duel(content,id,{definition,weapon,armor,offhand,action,reply,engaged,bystander,scene='warrens',hero,study=false,arrow,styleId}={}) {
    const cls=hero || (definition ? definition.tags.includes('Precision')?'rogue':'mage' :
        startClasses(content,content.start.ruleset).find(k=>startStyles(content,k.id).some(st=>st.pool.includes(id)))?.id || id.split('.')[0]);
    const g=new Game(content);
    g.input(cls);
    const styles=startStyles(content,cls);
    const style=styles.find(x=>x.id===styleId) || styles.find(x=>x.pool.includes(id)) || styles[0];
    const pool=style.pool;
    const choice=pool.includes(id)?[id,pool.find(k=>k!==id)]:pool.slice(0,2);
    g.input(style.name+': '+choice.map(k=>skillOf(content,k).name).join(' + '));
    const book=events=>events.forEach(e=>applyEvent(g.state,e));
    if (content.rules.growth.sources.manual_skills.includes(id) && !g.state.entities.pc.sheet.skills[id]) {
        const grant=learnSkill(g.state,content,'pc',id);
        assert.deepEqual(grant.errors,[]);
        book(grant.events);
    }
    if (definition) {
        if(definition.rank==='E')g.state.entities.pc.sheet.level=content.rules.ranks.bands.find(b=>b.rank==='E').min;
        const d=defineSkill(g.state,content,definition);
        assert.deepEqual(d.errors,[]);
        book(d.events);
        const l=learnSkill(g.state,content,'pc',id);
        assert.deepEqual(l.errors,[]);
        book(l.events);
    }
    for(const [slot,item] of Object.entries({weapon,armor,offhand})){
        if(item!==undefined)book([{t:'item.equipped',d:{id:'pc',slot,item}}]);
    }
    if (weapon==='starter_shortbow') book([{t:'item.changed',d:{id:'pc',item:'standard_arrow',qty:1}}]);
    const skill=skillOf(content,id,g.state);
    let ammo,item;
    if(study && !skill.item && id!=='weapon.strike'&&id!=='weapon.bow_shot' && !g.state.entities.pc.sheet.skills[id]){
        // An isolated test sheet for retired class techniques. The live
        // origin, hands, range and costs are still checked by orderedPhase.
        book([{t:'skill.learned',d:{id:'pc',skill:id,prof:1}}]);
    }
    if(arrow){
        const p=ammoProfile(content,{rank:'F',quality:'fine',effect:arrow});
        ammo=sortOf(content,p);
        book(gainEvents(g.state,content,'pc',ammo,p,4,{how:'test'}));
        book([{t:'ammo.loaded',d:{id:'pc',load:{[ammo]:4},active:ammo}}]);
    }
    if(study && skill.item){
        item='obj.figure';
        const name=skill.name;
        const object={id:item,name,kind:'item',qty:1,...itemTraits(content,{name},g.state.clock.minute),
            effect:id,holder:{entity:'pc'},marks:[],for_quests:[]};
        book([{t:'object.created',d:{object}}]);
    }
    const band=reply || engaged ? 'ENGAGED' : action ? 'MEDIUM' : skill.range?.extra_band ? 'SHORT' : skill.range?.band || 'SHORT';
    const ids=skill?.effects?.some(e=>e.kind==='area') ? ['mon.a','mon.b'] : ['mon.a'];
    if(bystander)ids.push('mon.c');
    const anchor=sets[scene];
    for(const who of ids) {
        const profile=scaleCreature(content.anchors.get(anchor),2,'normal',content);
        book([
            {t:'entity.created',d:{entity:{id:who,kind:'creature',name:null,descriptors:[anchor],anchor,
                species:anchor,status:'alive',location:g.state.scene.location,profile}}},
            {t:'scene.entered',d:{id:who,band:who==='mon.c'?'SHORT':band,cover:'none'}},
            {t:'scene.awareness',d:{id:who,level:'aware'}}
        ]);
    }
    const dice=new Dice(20261215);
    const target=ids[0];
    const enc=initEncounter(g.state,content,dice,{actor:'pc',target},
        ids.map(id=>({id,side:'hostile'})),'enc.stage',{c:true});
    if(item&&!skill.attack)Object.assign(enc.combatants.pc.current,{hp:25,mp:6,sta:10});
    const before={...g.state,encounter:structuredClone(enc)};
    const ctx={content,enc,state:g.state,dice,c:true};
    const reposition=skill?.effects?.some(e=>e.kind==='reposition');
    const act=action ? action.kind==='sidestep' ? action : {...action,target} :
        skill.attack ? {kind:'attack',skill:id,target,...(ammo?{ammo}:{}),...(item?{item}:{})} :
        item ? {kind:'item',item} : reposition ?
            {kind:'skill',skill:id,target,dir:'closer'} : {kind:'skill',skill:id};
    const phase=orderedPhase(ctx,[act]);
    assert.equal(phase.illegal,undefined,id+' '+phase.illegal);
    const {records}=phase;
    if(reply) {
        const response=attackAction(ctx,target,'pc');
        assert.equal(response.illegal,undefined);
        records.push(response);
    }
    const events=[{t:'encounter.updated',d:{encounter:enc}},
        {t:'outcome.recorded',d:{outcome:{kind:'combat',records}}}];
    const api={content,revision:1,state:{...g.state,encounter:enc},receipt:{events,before}};
    const original=structuredClone(events);
    const result=combatResult(api);
    assert.deepEqual(events,original);
    return {api,record:records[0],skill,result};
}

// Only these four projected properties cross into the gallery.
export function duels(content) {
    const out=[];
    const add=(group,scene,id,options={},name)=>{
        const {result,skill}=duel(content,id,{...options,scene});
        out.push({group,name:name || skill.name,scene,result});
    };
    const ruleset=content.start.ruleset;
    for(const c of startClasses(content,ruleset)) {
        const scenes={
            warrior:['road','quarry','warrens','crypt','forest','quarry','road','sanctum'],
            mage:['road','warrens','sanctum','forest','crypt','quarry','sanctum','quarry'],
            rogue:['warrens','road','quarry','forest','warrens','crypt','road','forest']
        }[c.id];
        const skills=galleryMoves(content,c.id);
        skills.forEach((id,i)=>add(c.name,scenes[i],id));
    }
    add('Waffen','forest','weapon.bow_shot',{hero:'rogue',weapon:'starter_shortbow'});
    for (const [family,name,caption,scene] of [
        ['heavy_melee','Iron Axe','Axt','quarry'],['melee','Ash Spear','Speer','road']
    ]) add('Waffen',scene,'weapon.strike',{hero:'mage',weapon:{slot:'weapon',family,name}},'Weapon Strike · '+caption);
    for(const [kind,name,hero,scene] of [
        ['move','Schritt','warrior','road'],['sprint','Sprint','rogue','warrens'],['sidestep','Ausweichen','mage','sanctum']
    ]) add('Aktionen',scene,null,{hero,action:{kind,dir:'closer'}},name);
    add('Aktionen','crypt','mage.arcane_ward',{reply:true},'Barriere absorbiert');
    demoDefinitions.forEach((definition,i)=>
        add('Baukasten',['forest','warrens','road','sanctum'][i],definition.id,{definition}));
    return out;
}
