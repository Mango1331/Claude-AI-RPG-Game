// A score is a view of already committed records. Keep its timebase independent
// of recording, the ST reply, the active draft and the browser's frame rate.
import {resultView} from '../model/combat_view.js';
import {knownHandle} from '../model/visibility.js';
import {bandRank} from '../model/combat_line.js';
import {portrait} from './portraits.js';

const actionNames={
    enter:'tritt in den Kampf ein',move:'Schritt',sprint:'Sprint',sidestep:'Ausweichen',withdraw:'zieht sich zurück',
    turn_hostile:'wechselt die Seite',hold:'wartet',attack:'Angriff',surrender:'Kapitulation',skill:'Fähigkeit',
    flee:'Rückzug',item:'Gegenstand benutzt',negotiation:'Verhandlung',negotiation_answer:'Verhandlungsantwort'
};
const signed=n=>n>0?'+'+n:String(n).replace('-','−');
const summary=e=>e.pcDead?'Alaric ist tot':e.pcEscaped?'Alaric ist entkommen':e.reason==='negotiated'?'Einigung':
    e.escaped?.length?'Kampf beendet':e.defeated?.length?'Sieg':'Kampf beendet';

function describe(e,name,item) {
    const prefix=e.actor?name(e.actor)+' · ':'';
    if(e.kind==='end')return summary(e)+(e.xp?' · +'+e.xp+' EP':'');
    if(e.kind==='path' || e.kind==='approach') {
        const path=[e.from,e.via,e.to].filter(n=>n!=null).map(n=>Number.isFinite(n)?signed(n):n);
        return prefix+path.join(' → ')+(e.focus?' · Bezug '+name(e.focus):'');
    }
    if(e.kind==='hit') {
        const hp=Number.isFinite(e.before) && Number.isFinite(e.after)?' · HP '+e.before+' → '+e.after:'';
        const amount=Number.isFinite(e.damage)?' · '+e.damage+' Schaden':'';
        const barrier=e.absorbed?' · '+e.absorbed+' absorbiert':'';
        return name(e.target)+amount+barrier+hp+(e.dead?' · tot':e.defeated?' · besiegt':'');
    }
    const label=e.escaped?'entkommen':e.skillName || (e.item && item(e.item)) || actionNames[e.kind] || 'Aktion';
    return prefix+[label,e.target && name(e.target),e.band,
        e.cost?.amount && '−'+e.cost.amount+' '+e.cost.resource.toUpperCase(),
        e.restore && '+'+e.restore.amount+' '+e.restore.resource.toUpperCase(),
        e.ammo?.used && 'Munition −'+e.ammo.used].filter(Boolean).join(' · ');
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
    const cast=result.cast.map(f=>{
        const actor=state.entities[f.id],pc=f.id==='pc';
        return portrait(state,api.chat || [],{...f,label:name(f.id),kind:pc?'pc':actor?.kind==='creature'?'monster':'npc',
            role:pc?actor?.sheet?.class:null},api.content);
    });
    return {...result,cast,timeline:result.timeline.map(e=>({...e,text:describe(e,name,item)}))};
}

// The engine's strikes for one cast share an impact instant. A nominal aim
// alone is never a hit. Alerted late arrivals stay where the receipt put them.
export function battleScore(result) {
    const {timeline}=result,score=[];
    for(let i=0;i<timeline.length;i++) {
        const e=timeline[i],hits=[],enter=[];
        let pose='guard',duration=1130,contact=570;
        if(e.kind==='enter') {
            enter.push(e);
            while(timeline[i+1]?.kind==='enter')enter.push(timeline[++i]);
            duration=1070;
        }else if(e.kind==='path') {
            const next=timeline[i+1];
            if(next?.actor===e.actor && ['sprint','move'].includes(next.kind))i++;
            pose=e.via!=null?'run':'walk';
            duration=e.via!=null?1450:940;
        }else if(e.kind==='end') {
            pose=summary(e)==='Sieg'?'victory':'idle';
            duration=1350;
        }else if(e.kind==='attack') {
            while(timeline[i+1]?.kind==='hit' && timeline[i+1].actor===e.actor)hits.push(timeline[++i]);
            pose=e.skill==='mage.arcane_wave'?'wave':e.skill?.startsWith('mage.')?'cast':'attack';
            contact=pose==='wave'?1250:pose==='cast'?1170:595;
            // Multi-hit skills book successive HP values for one victim. An
            // area spell instead hits distinct victims together. Never replay
            // costs or fill omitted strikes after the victim has fallen.
            if(hits.length>1 && hits.every(h=>h.target===hits[0].target)) {
                for(const [index,hit] of hits.entries()) {
                    const event=index?{...e,cost:null,ammo:null,restore:null,
                        text:(e.skillName || 'Angriff')+' · Treffer '+(index+1)+'/'+hits.length}:e;
                    score.push({e:event,enter,hits:[hit],pose,contact,
                        duration:contact+(hit.defeated?1780:index===hits.length-1?1050:565)});
                }
                continue;
            }
            duration=contact+(hits.some(h=>h.defeated)?1780:1050);
        }
        score.push({e,enter,hits,pose,duration,contact});
    }
    return score;
}

// Allocate slots for the largest simultaneous stack at each *visible* coordinate.
// Slots persist for the scene, so a charge moves the attacker, never its target.
// The presentation compresses long empty gaps without creating intermediate moves.
export function stageSlots(cast,score) {
    const peak=new Map(),occupants=new Map(),position=new Map(),initial=new Map();
    const point=(x,slot)=>({x,slot});
    function arrive(id,x) {
        const old=position.get(id);
        if(old)occupants.get(old.x).delete(old.slot);
        if(!occupants.has(x))occupants.set(x,new Set());
        const taken=occupants.get(x);
        let slot=0;
        while(taken.has(slot))slot++;
        taken.add(slot);
        peak.set(x,Math.max(peak.get(x)||0,slot+1));
        const place=point(x,slot);
        position.set(id,place);
        return place;
    }
    // At a shared coordinate put the first mover on the edge they leave by.
    // This avoids drawing them across every stationary nameplate in the group.
    const departure=new Map();
    for(const [i,{e}] of score.entries()) {
        if(e.kind==='path' && !departure.has(e.actor))
            departure.set(e.actor,Math.sign(e.to-e.from)*(score.length-i));
    }
    const order=f=>departure.get(f.id) || 0;
    for(const f of [...cast].sort((a,b)=>order(a)-order(b))) {
        const col=f.x??(f.id==='pc'?0:Math.max(0,bandRank(f.band)));
        initial.set(f.id,arrive(f.id,col));
    }
    const trips=new Map();
    for(const beat of score) {
        const {e}=beat;
        if(e.kind!=='path' || !position.has(e.actor))continue;
        const path=[position.get(e.actor)];
        if(Number.isFinite(e.via))path.push(arrive(e.actor,e.via));
        path.push(arrive(e.actor,e.to));
        trips.set(beat,path);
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
    return {initial,trips,at,step,span:Math.max(0,size-1)};
}
