import {fieldContactText} from '../../v4/battlefield.js';
import {survivingWard} from './combat-aegis.js';
// A score is a view of already committed records. Keep its timebase independent
// of recording, the ST reply, the active draft and the browser's frame rate.
import {motionOf,recipeFor} from './combat-recipes.js';
import {skillOf} from '../../content.js';
import {resultView} from '../model/combat_view.js';
import {knownHandle} from '../model/visibility.js';
import {bandRank} from '../model/combat_line.js';
import {portrait} from './portraits.js';

const actionNames={
    enter:'joins combat',move:'Step',sprint:'Sprint',sidestep:'Dodge',withdraw:'withdraws',
    turn_hostile:'changes sides',hold:'waits',attack:'Attack',surrender:'Surrender',skill:'Skill',
    flee:'Escape failed',item:'Item used',negotiation:'Negotiation',negotiation_answer:'Response'
};
const signed=n=>n>0?'+'+n:String(n).replace('-','−');
const summary=(e,hero)=>e.pcDead?hero+' is dead':e.pcEscaped?hero+' escaped':e.reason==='negotiated'?'Agreement':
    e.escaped?.length?'Combat over':e.defeated?.length?'Victory':'Combat over';

function describe(e,name,item) {
    const prefix=e.actor?name(e.actor)+' · ':'';
    if(e.kind==='end')return summary(e,name('pc'))+(e.xp?' · +'+e.xp+' XP':'');
    if(e.kind==='path' || e.kind==='approach') {
        const path=[e.from,e.via,e.to].filter(n=>n!=null).map(n=>Number.isFinite(n)?signed(n):n);
        return prefix+(e.signal?e.signal+' · ':'')+path.join(' → ')+(e.focus?' · Reference '+name(e.focus):'');
    }
    if(e.kind==='hit') {
        const hp=Number.isFinite(e.before) && Number.isFinite(e.after)?' · HP '+e.before+' → '+e.after:'';
        const amount=Number.isFinite(e.damage)?' · '+e.damage+' Damage':'';
        const critical=e.regularCritical?' · Critical':e.critical?' · Ambush · Critical':'';
        const barrier=e.absorbed?' · '+e.absorbed+' absorbed':'';
        return name(e.target)+amount+critical+barrier+hp+(e.fieldImpact?' · '+fieldContactText(e.fieldImpact):'')+(e.dead?' · dead':e.defeated?' · defeated':'');
    }
    const label=e.signal || (e.chase?(e.caught?'Chase · caught':'Chase · it got away'):e.escaped?'escaped':e.fleeing?'flees':e.skillName || (e.item && item(e.item)) || actionNames[e.kind] || 'Action');
    return prefix+[label,e.target && name(e.target),e.band,
        e.protection && '+'+e.protection.value+(e.protection.family==='ward'?' barrier':' DEF')+' until the source acts again',
        e.link && (e.link.mode==='ward'?'Linked Ward '+e.link.cap+' HP':'Linked Pierce'),
        e.bonusCost && '−'+e.bonusCost.amount+' '+e.bonusCost.resource.toUpperCase(),
        e.cost?.amount && '−'+e.cost.amount+' '+e.cost.resource.toUpperCase(),
        e.restore && '+'+e.restore.amount+' '+e.restore.resource.toUpperCase(),
        ...(e.recovery || []).map(x=>'+'+x.amount+' '+x.resource.toUpperCase()),
        e.ammo?.used && (e.ammo.name?e.ammo.name+' −'+e.ammo.used:'Arrows −'+e.ammo.used)].filter(Boolean).join(' · ');
}

export function combatResult(api) {
    if(!api.receipt)return null;
    const before=api.receipt.before || api.before;
    const after=api.receipt.after || api.state;
    const state={...after,scene:{...after.scene,concealed:[...new Set([...(after.scene.concealed||[]),...(api.state.scene.concealed||[])])]}};
    const result=resultView(state,api.revision,{...api.receipt,before});
    if(!result)return null;
    const names=new Map();
    const name=id=>{
        if(!names.has(id))names.set(id,knownHandle(state,api.content,id));
        return names.get(id);
    };
    const item=id=>before?.objects?.[id]?.holder?.entity==='pc'?before.objects[id].name:null;
    // The attack pose uses the weapon at impact. A trailing draw already belongs to the next board.
    const draw=result.timeline.findIndex(e=>e.actor==='pc' && e.kind==='switch_weapon');
    const struckFirst=draw>0 && result.timeline.slice(0,draw).some(e=>e.actor==='pc' && e.kind==='attack');
    const cast=result.cast.map(f=>{
        const actor=state.entities[f.id],pc=f.id==='pc';
        const fallen=actor?.kind==='creature' && result.timeline.some(h=>h.kind==='hit' && h.target===f.id && h.defeated);
        // The receipt depicts the participant before departure, when still visible.
        const departed=!pc && before?.scene.present.includes(f.id) && !state.scene.present.includes(f.id);
        const usePrior=before && ((pc && struckFirst) || ((fallen || departed) && !state.scene.concealed.includes(f.id)));
        return portrait(usePrior ? before : state,api.chat || [],{...f,label:name(f.id),kind:pc?'pc':actor?.kind==='creature'?'monster':'npc',
            role:pc?actor?.sheet?.class:null},api.content);
    });
    const timeline=result.timeline.map(e=>{
        // An observed action may use a catalogue definition. Only Alaric's
        // executed technique may consult his own campaign definitions.
        const skill=e.skill && !e.item && api.content?.skills && ['attack','skill'].includes(e.kind)
            ? skillOf(api.content,e.skill,e.actor==='pc' ? before || state : null) : null;
        const motion=motionOf(skill);
        // Keep the material on the gesture, not the cost. A second paid
        // contact retains the fletching without spending the stack twice.
        const head=e.ammo?.info?.effect?.id;
        if(motion?.shape==='bow' && ['piercing','barbed','frost'].includes(head))motion.fletching=head;
        const barrier=e.actor==='pc' && (!e.protection || e.target===e.actor) && skill?.effects?.some(x=>x.kind==='barrier');
        return {...e,text:describe(e,name,item),...(barrier ? {barrier:true} : {}),...(motion ? {motion} : {})};
    });
    const ward=survivingWard({...result,timeline},after);
    if(ward)ward.shimmer=true;
    return {...result,cast,timeline};
}

// The engine's strikes for one cast share an impact instant. A nominal aim
// alone is never a hit. Alerted late arrivals stay where the receipt put them.
export function battleScore(result) {
    const {timeline}=result,score=[];
    const actors=new Map((result.cast || []).map(f=>[f.id,f]));
    function emit(e,hits=[],enter=[],strike=0,count=1,prior) {
        const recipe=recipeFor(e,actors.get(e.actor),hits,strike,count,prior);
        const {contact,duration}=recipe;
        // Keep the original coarse poses available to the fallback renderer.
        let pose='guard';
        if (e.kind==='path') pose=e.via!=null || recipe.pose==='run' ? 'run' : 'walk';
        if (e.rush==='prepare') pose='guard';
        if (e.rush==='charge' || e.rush==='miss') pose='run';
        if (e.kind==='end') pose=recipe.pose;
        if (e.kind==='attack') pose=recipe.fx==='wave' ? 'wave' :
            ['spark','bolt','flame','stone'].includes(recipe.fx) ? 'cast' : 'attack';
        score.push({e,enter,hits,pose,recipe,duration,contact});
    }
    for(let i=0;i<timeline.length;i++) {
        const e=timeline[i],prior=timeline[i-1],hits=[],enter=[];
        if(e.kind==='enter') {
            enter.push(e);
            while(timeline[i+1]?.kind==='enter')enter.push(timeline[++i]);
        } else if(e.kind==='path') {
            const next=timeline[i+1];
            // A movement skill emits a path AND its skill record. Treat them
            // as one action, keeping the booked resource change at contact.
            // Never merge an independent step, pursuit or post-attack retreat.
            if(next?.actor===e.actor && e.when!=='chase' && e.when!=='after' &&
                (e.step===next.kind || e.step===undefined && ['sprint','move'].includes(next.kind)) &&
                ['sprint','move','skill','flee'].includes(next.kind)) {
                i++;
                const text=next.skillName ? [next.text,e.text].filter(Boolean).join(' · ') : e.text;
                emit({...next,...e,text});
                continue;
            }
        } else if(e.kind==='attack') {
            while(timeline[i+1]?.kind==='hit' && timeline[i+1].actor===e.actor)hits.push(timeline[++i]);
            if(hits.length>1 && hits.every(h=>h.target===hits[0].target)) {
                for(const [index,hit] of hits.entries()) {
                    const event=index?{...e,cost:null,ammo:null,restore:null,bonusCost:null,link:null,
                        text:(e.skillName || 'Attack')+' · Hit '+(index+1)+'/'+hits.length}:e;
                    // The engine pays once after the last strike. Keep earlier impacts at their paid cost.
                    const beat=e.recovery && index<hits.length-1 ? {...event,recovery:undefined} : event;
                    emit(beat,[hit],[],index,hits.length,prior);
                }
                continue;
            }
        }
        emit(e,hits,enter,0,1,prior);
    }
    return score;
}

// Keep the cast order of the selection scene at each shared coordinate.
// Assign a slot to each *stay*, not each arrival: C can sprint before A
// and B while retaining its position to their right on both ends. Two
// nonconcurrent stays (e.g. transient waypoints) can reuse the same slot.
export function stageSlots(cast,score) {
    const peak=new Map(),stays=new Map(),current=new Map(),initial=new Map();
    const order=new Map(cast.map((f,i)=>[f.id,i]));
    let instant=0;
    function arrive(id,x) {
        const old=current.get(id);
        if(old)old.end=++instant;
        const place={x,slot:0};
        const stay={place,start:instant,end:Infinity,rank:order.get(id)};
        current.set(id,stay);
        if(!stays.has(x))stays.set(x,[]);
        stays.get(x).push(stay);
        return place;
    }
    for(const f of cast) {
        const col=f.x??(f.id==='pc'?0:Math.max(0,bandRank(f.band)));
        initial.set(f.id,arrive(f.id,col));
    }
    const trips=new Map();
    for(const beat of score) {
        const {e}=beat;
        if(e.kind!=='path' || !current.has(e.actor))continue;
        const path=[current.get(e.actor).place];
        if(Number.isFinite(e.via))path.push(arrive(e.actor,e.via));
        path.push(arrive(e.actor,e.to));
        trips.set(beat,path);
    }
    for(const [x,visits] of stays) {
        visits.sort((a,b)=>a.rank-b.rank);
        for(const [i,s] of visits.entries()) {
            for(let j=0;j<i;j++) {
                const earlier=visits[j];
                if(earlier.end>s.start && s.end>earlier.start)
                    s.place.slot=Math.max(s.place.slot,earlier.place.slot+1);
            }
            peak.set(x,Math.max(peak.get(x)||0,s.place.slot+1));
        }
    }
    const cells=[...peak.keys()].sort((a,b)=>a-b);
    const base=new Map();
    let size=0;
    for(const [i,x] of cells.entries()) {
        if(i)size+=Math.min(3,x-cells[i-1]-1)+.14;
        base.set(x,size);
        size+=peak.get(x);
    }
    // Keep melee clusters compact even when no other position is occupied.
    const limit=cells.length===1 && size>2 ? .23 : .40;
    const step=Math.min(limit,.81/Math.max(1,size-1));
    const at=p=>.5+(base.get(p.x)+p.slot-(size-1)/2)*step;
    // Locate the gap between the last slot of its left bank and the first
    // slot of its right bank, including compressed distances and late arrivals.
    function atEdge(edge) {
        const lo=cells.findLast(x=>x<edge), hi=cells.find(x=>x>edge);
        if (lo==null) return at({x:hi,slot:-.7});
        if (hi==null) return at({x:lo,slot:peak.get(lo)-.3});
        const a=at({x:lo,slot:peak.get(lo)-1}), b=at({x:hi,slot:0});
        return a+(b-a)*Math.max(.15,Math.min(.85,(edge-lo)/(hi-lo)));
    }
    return {initial,trips,at,atEdge,step,span:Math.max(0,size-1)};
}
