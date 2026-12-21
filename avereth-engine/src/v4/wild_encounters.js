// An active search may expose a living group. No combat starts and no reward is
// decided here. Group identity and actual survivors live on the normal entities.
// The marker on a campsite fixes its original garrison, never a respawn timer.
import {hash32, slug} from '../util.js';
import {materialise} from '../engine.js';
import {Dice} from '../rng.js';
import {standing,approachGroup} from './wild_arrival.js';
export {wildArrival} from './wild_arrival.js';
import {placeLabel} from './place_book.js';
import {newNameChoices} from './new_names.js';
import {huntPack, rangeAt} from './ranges.js';

import {preyOnly} from './local_danger.js';
const stamp = s => ({turn:s.turn,minute:s.clock.minute});
const draw = (s,key,lo,hi) => lo + parseInt(hash32(s.rng.seed+'|'+key),16) % (hi-lo+1);

export const wildCampId = profile => profile?.camp ? 'loc.camp.'+slug(profile.camp.id) : null;
export const wildBusy = s => !!(s.encounter || s.pending_combat?.length || s.scene.approaching ||
    s.scene.present.some(id=>{
        const e=s.entities[id];
        return standing(s,e) && (s.scene.threats?.includes(id) ||
            e.source?.why==='wild hunt' || e.source?.why==='encampment');
    }));

function discover(s,content,profile) {
    const {camp,area}=profile, at=wildCampId(profile);
    if (!camp || !at || s.places[at]) return null;
    const count=draw(s,at+'|guards',...camp.group);
    const occupied=name=>Object.values(s.places).some(p=>p.parent===area && placeLabel(p.name)===placeLabel(name));
    // Don't turn a similarly named organic site into a hostile camp.
    const name=occupied(camp.name) ? camp.name+' Watchfires' : camp.name;
    if (occupied(name)) return null;
    const report={...stamp(s),by:null,how:'seen',where:camp.sign};
    const place={id:at,name,kind:'site',parent:area,realm:s.places[area].realm,tags:[],by:'engine',
        known:'reported',created:stamp(s),reports:[report],
        wildCamp:{kind:camp.kind,leader:camp.leader,levels:[...camp.levels],count}};
    const guards=garrison(s,place);
    if (guards.some(e=>s.entities[e.id])) return null;
    const projected={...s,places:{...s.places,[at]:place}};
    const events=[{t:'place.created',d:{place}},...roster(projected,content,guards)];
    return {events,at,ids:[],kind:'camp',
        note:`${camp.sign}. Spotted ${name} from outside. ${count} ${camp.kind} raiders under ${camp.leader}. Choose the camp in the Atlas to approach.`};
}

// The band's strongest member leads it. Orc raiders use the heavy humanoid
// body plan (ogre). Bandits are ordinary people subject to NPC combat and loot.
function garrison(s,place) {
    const {kind,leader,levels:[low,high],count}=place.wildCamp;
    const first=(kind==='bandit'?'npc.':'mon.')+place.id.slice(4);
    return Array.from({length:count},(_,i)=>{
        const id=i===0?first:first+'_'+(i+1), name=i===0?leader:null;
        const level=i===0?high:draw(s,id+'|level',low,Math.max(low,high-1));
        const base={id,name,level,at:place.id,group:first,dangerBirth:first,created:stamp(s),status:'alive',
            card:{},location:place.realm,source:{kind:'engine',why:'encampment',site:place.id}};
        if (kind==='bandit') {
            const role=i===0?'bandit leader':i===1?'bandit lookout':'bandit cutthroat';
            return {...base,kind:'npc',template:'bandit',role,descriptors:[role],traits:role,home:place.id};
        }
        const shaman=kind==='goblin' && i===2 && high>=4;
        return {...base,kind:'creature',species:shaman?'goblin shaman':kind+' raider',
            anchor:kind==='orc'?'ogre':shaman?'goblin_shaman':'goblin',
            type:i===0 && high>=4?'elite':'normal',habitat:place.parent,met_at:place.id,
            life_stage:'adult',descriptors:[i===0?kind+' chieftain':shaman?'shaman':'raider'],traits:''};
    });
}

// Fix each visible monster's profile immediately. Explicit world levels, so
// materialise needs no level draw. NPC sheets remain the combat engine's work.
function roster(s,content,actors) {
    const events=[];
    for (const actor of actors) {
        const {id}=actor;
        const old=s.entities[id];
        if (!old) events.push({t:'entity.created',d:{entity:actor}});
        if (actor.kind==='creature' && !actor.profile) {
            materialise({...s,entities:{...s.entities,[id]:actor}},content,Dice.from(s),e=>events.push(e),id);
        }
    }
    return events;
}

// Public props of the witnessed skirmish. Keep the written evidence and
// the stage in agreement even on a reload before the helper has a sheet.
export const skirmishProp = role => ({archer:'bow',mage:'rune book',swordsman:'sword',swordswoman:'sword'})[role];

// Someone else is already holding off this particular pack. Their deed
// grants neither party membership nor assistance in unrelated fights.
function skirmish(s,content,found,foes) {
    const first=foes[0], id='npc.'+first.dangerBirth.slice(4);
    if (s.entities[id]) return; // a second search for this pack cannot create another hunter
    const names=newNameChoices(s,content), female=draw(s,id,0,1);
    const name=names?.[female?'female':'male']?.[0] || null;
    const role=['archer',female?'swordswoman':'swordsman','mage'][draw(s,id+'|class',0,2)];
    const who=name || 'An adventurer';
    const evidence=`${who} is holding off the ${first.species} with a ${skirmishProp(role)}.`;
    const entity={id,kind:'npc',template:first.level>=15?'experienced_adventurer':'adventurer',name,role:'adventurer',created:stamp(s),
        level:first.level,status:'alive',at:s.scene.at,location:s.scene.location,
        descriptors:['adventurer',role],traits:role,card:{},source:{kind:'engine',why:'skirmish',area:first.habitat}};
    found.events.push({t:'entity.created',d:{entity}},{t:'scene.entered',d:{id,band:'SHORT'}},
        {t:'scene.tactical',d:{id,relevant:true,threat:false}},
        {t:'helper.agreement',d:{who:id,phase:'accepted',via:'stance',at:s.scene.at,turn:s.turn,
            evidence,deed:true,foe:first.id,against:foes.map(e=>e.id)}});
    found.note+=' '+evidence+' Intervene or keep your distance.';
}

export function wildEncounter(s,content,mode,profile,key) {
    if (!profile || wildBusy(s) || s.places[s.scene.at]?.wildCamp) return null;
    // Read the current world, never a cached or player-supplied list of levels.
    const here=rangeAt(s,content);
    if (!here || here.area!==profile.area) return null;
    if (mode==='camp') return discover(s,content,here);
    const other=mode==='adventurers';
    if (other ? !here.adventurers : mode!=='hunt' && mode!=='pack') return null;
    const prey=here.populations.filter(p=>!preyOnly(p.anchor));
    // No reroll when reopening a menu. Pick among all suitable inhabitants
    // using the same stable seed as the hunter, never a new combat roll.
    const pop=other && !key && prey.length ? prey[draw(s,here.area+'|clash',0,prey.length-1)]
        : (other ? prey : here.populations).find(p=>p.key===key);
    if (!pop) return null;
    const previous=Object.values(s.entities).filter(e=>e.source?.why==='wild hunt' &&
        e.source.population===pop.key && standing(s,e));
    // A longer stakeout selects tracks from a social group. Surviving prey
    // are never replaced with a fresh, more profitable group.
    const seekGroup=mode==='pack';
    if (seekGroup && (pop.group[1]<2 || previous.length)) return null;
    const target=seekGroup ? {...pop,group:[Math.max(2,pop.group[0]),pop.group[1]]} : pop;
    const first='mon.foray.'+s.turn;
    if (!previous.length && s.entities[first]) return null;
    const pack=previous.length?previous:huntPack(s,target).map((m,i)=>({
        id:i===0?first:first+'_'+(i+1),kind:'creature',name:null,species:m.species,anchor:m.anchor,level:m.level,
        type:m.special==='elite'?'elite':'normal',habitat:here.area,life_stage:'adult',
        group:first,dangerBirth:first,descriptors:[],traits:'',status:'alive',card:{},
        ...(preyOnly(m.anchor)?{threat:false}:{}),
        location:s.scene.location,at:s.scene.at,met_at:s.scene.at,created:stamp(s),
        source:{kind:'engine',why:'wild hunt',population:pop.key}
    }));
    if (!pack.length) return null;
    const elite=pack.some(e=>e.type==='elite');
    const found={...approachGroup(s,pack,s.scene.at,mode),
        note:`${previous.length?'The same quarry':'In sight'} · ${pack.length} × ${pop.species}${elite?' including an elite':''} · medium range.`};
    found.events.unshift(...roster(s,content,pack));
    if (other) skirmish(s,content,found,pack);
    return found;
}
