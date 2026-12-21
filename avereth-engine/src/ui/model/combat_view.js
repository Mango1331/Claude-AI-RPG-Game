import {visiblePatterns,swarmCue} from '../../v4/monster_patterns.js';
import {fieldView} from '../../v4/battlefield.js';
// Read-only hand-offs for the combat HUD and its successor. A result is derived from one
// committed message, never from a preview, the rolling log or a replay of the dice.
import {availableActions,actionLabel,actionBands,validateActionSelection} from '../../action_input.js';
import {recentlyAlert,relation,visibleToPc,projectMove} from '../../party_line.js';
import {skillOf} from '../../content.js';
import {deriveCharacter} from '../../derived.js';
import {skillCostAmount,passiveTotals} from '../../passives.js';
import {clone} from '../../util.js';
import {combatLine} from './combat_line.js';
import {knownHandle,awarenessOf} from './visibility.js';
import {projectAction} from '../../v4/action_projection.js';
import {attackTargetHere} from '../../v4/scene_handles.js';

function resources(current,fixed) {
    return Object.fromEntries(['hp','mp','sta'].filter(k=>Number.isFinite(current[k]))
        .map(k=>[k,{value:current[k],max:fixed['max_'+k]}]));
}
function knownParty(state,content) {
    return Object.values(state.party?.members || {}).filter(m=>m.mode!=='left' && visibleToPc(state,m.who)).map(m=>{
        const id=m.who, here=state.scene.present.includes(id), e=state.entities[id];
        const c=here && state.encounter?.combatants[id];
        const sh=here ? e?.sheet : m.lastSeen?.sheet;
        const d=sh && deriveCharacter(sh,content);
        const pools=c ? resources(c.current,c.fixed) : sh ? resources(sh,{max_hp:d.maxHp,max_mp:d.maxMp,max_sta:d.maxSta}) : {};
        return {id,label:knownHandle(state,content,id),here,pools,...here?{}:{lastSeen:m.lastSeen?.minute??null}};
    });
}
export function combatView(state,revision,content,{relativeTo='pc',menu=availableActions(state,content)}={}) {
    const enc=state.encounter, seen=id=>visibleToPc(state,id);
    const targets=new Set(menu.targets.map(t=>t.id));
    const label=id=>id==='pc'?(state.entities?.pc?.name || 'You'):actionLabel(state,content,id);
    const line=enc?.line, origin=seen(relativeTo) && Number.isFinite(line?.x[relativeTo])?relativeTo:'pc';
    // As in the original combat HUD, an individual can be addressed directly
    // even if the tactical shortlist excludes them. This grants no band or
    // movement option and never makes a bystander automatically hostile.
    const spectators=enc?state.scene.present.filter(id=>!enc.combatants[id] &&
        state.entities[id]?.status!=='expired' && attackTargetHere(state,id)):[];
    const ids=new Set(['pc',...Object.keys(enc?.combatants||{}),...targets,...Object.keys(line?.x||{}),...spectators]);
    const figures=[...ids].filter(seen).map(id=>{
        const c=enc?.combatants[id], cur=c?.current, pos=state.scene.positions[id];
        const member=state.party?.members?.[id]?.mode!=='left' && state.party?.members?.[id];
        const threat=state.scene.threats?.includes(id) || state.pending_combat?.some(p=>p.by===id) ||
            (!enc && menu.targets.some(t=>t.id===id && t.hostile));
        const role=id==='pc'?'pc':!c?(member?'companion':threat?'hostile':'spectator'):
            c.side==='hostile'?'hostile':enc.helpers?.[id]?'helper':member?'companion':c.side;
        const status=cur?.surrendered?'surrendered':cur?.defeated?'defeated':cur?.escaped?'escaped':
            cur?.peace?'agreed':enc?.helpers?.[id]?.stood_down?'withdrawn':c?'active':'present';
        const x=line?.x[id]??null;
        const where=x==null?{dx:null,steps:null,band:cur?.band??pos?.band??null}:relation(line,origin,id);
        return {id,label:label(id),role,status,x,swarm:swarmCue(c),...where,cover:cur?.cover || pos?.cover || 'none',
            ...((role==='hostile' || role==='spectator' && targets.has(id)) &&
                (status==='active' || status==='present') ? {awareness:awarenessOf(state,id,content),wary:recentlyAlert(state,id,content)} : {}),
            sidestep:!!cur?.effects?.some(e=>e.kind==='sidestep'),
            target:!member && (targets.has(id) || spectators.includes(id)),
            movement:targets.has(id) && (!line || ['closer','away'].some(dir=>!projectMove(enc,'pc',dir,id,{state}).illegal)),
            ...(c?{pools:resources(cur,c.fixed),initiative:c.fixed.init}:{})};
    });
    const phase=enc?.negotiation?'negotiation':enc?'active':state.pending_combat?.length?'pending':state.last?.outcome?.ended?'ended':'scene';
    const patterns=visiblePatterns(state);
    return clone({revision,phase,patterns,encounter:enc?.id??null,scene:state.scene.at,round:enc?.round??null,
        current:seen(enc?.current)?enc?.current??null:null,order:(enc?.order||[]).filter(seen),
        rush:patterns.some(p=>p.patternRef==='rush'),origin,figures,party:knownParty(state,content),line:combatLine(state,label),menu});
}

// Position and eligibility belong to the simulation. Only the default drawing
// omits spectators. The complete list remains available for direct targeting.
export function combatCast(view,{list=false,selected,affected=[]}={}) {
    if(list || (!view.encounter && !view.menu.tactical))return view.figures;
    return view.figures.filter(f=>f.role!=='spectator' || f.id===selected || affected.includes(f.id));
}

const refuse=reason=>({status:'refused',reason});
/** Match combat.js's current proficiency, mastery and passive modifiers. The
 * static skill definition alone only gives a rank-one price. */
export function combatSkillInfo(state,content,id) {
    const skill=skillOf(content,id,state);
    if(!skill)return null;
    const pc=state.encounter?.combatants.pc,sheet=state.entities.pc.sheet;
    const prof=(pc?pc.fixed.actions?.[id]:sheet.skills?.[id])?.prof || 1;
    const mods=pc?pc.fixed.passive?.cost:passiveTotals(sheet,content).cost;
    const amount=skillCostAmount(content,skill,prof,mods,true);
    const resource=skill.cost?.resource;
    return {range:skill.range?.band,amount,resource,short:amount>0 && (pc?.current || sheet)[resource]<amount,
        arrows:pc?.fixed.weapon_family==='bow'?skill.ammo?.qty:null};
}
export function preview(state,revision,content,draft) {
    if(!draft || revision!==draft.base_revision || (state.encounter?.id??null)!==(draft.encounter??null) ||
        draft.scene && draft.scene!==state.scene.at) return refuse('The world has changed. Select your action again.');
    const sel=draft.selection;
    if(!sel) return {status:'choose',options:clone(availableActions(state,content))};
    const steps=sel.kind==='phase'?sel.steps:[sel];
    if(!Array.isArray(steps) || steps.some(s=>!s || !visibleToPc(state,s.target) || !visibleToPc(state,s.move_target)))
        return refuse('No known target.');
    const strike=steps.find(s=>s.kind==='attack');
    const skill=skillOf(content,(strike || sel).skill,state);
    const cast=action=>sel.kind==='phase'?{...sel,steps:steps.map(s=>s===strike?action:s)}:action;
    // The composer owns the choices. Once a target has been picked, the
    // stage needs only that projection, not a second pass over every foe.
    const choosing=strike && !strike.target;
    const bands=choosing && skill?.effects?.some(e=>e.shape==='target_band')?actionBands(strike,state,content,cast):[];
    const options=choosing?availableActions(state,content).targets.flatMap(t=>{
        const {band,...base}=strike;
        const check=validateActionSelection(cast({...base,target:t.id}),state,content);
        return check.ok?[{id:t.id,band:check.preview.area_band??check.preview.band??null,targets:check.preview.targets||[],approachOnly:!!check.preview.approach_only}]:[];
    }):[];
    if(choosing) return {status:'choose',bands,options};
    const projection={frames:[]};
    const v=validateActionSelection(sel,state,content,{projection});
    if(!v.ok) {
        if(/Choose a direction|Choose which side/.test(v.reason)) return {status:'choose',reason:v.reason,directions:['left','right'],bands,options};
        return {...refuse(v.reason),bands,options};
    }
    const p=v.preview || {}, enc=state.encounter;
    const paths=p.paths || [p.move && {...p.move,when:'before'},p.after_move && {...p.after_move,when:'after'}].filter(Boolean);
    const x=paths.findLast(m=>m.when==='before')?.to ?? enc?.line?.x.pc ?? null;
    const extra=projectAction(state,content,sel,v,projection);
    // On selection before initiative there is no committed encounter yet.
    // Reuse the opening projection, exposing neither bystanders nor their stats.
    if (!enc && projection.enc?.field && strike) {
        const ids=['pc',...new Set([strike.target,...(p.targets || [])])];
        const positions=Object.fromEntries(ids.filter(id=>visibleToPc(state,id) &&
            Number.isFinite(projection.enc.line.x[id])).map(id=>[id,projection.enc.line.x[id]]));
        extra.openingField={...fieldView(projection.enc),positions};
    }
    const costs=extra.ledger.filter(row=>['sta','mp','hp'].includes(row.resource) && row.cost>0)
        .map(row=>({amount:row.cost,resource:row.resource}));
    return clone({status:p.approach_only?'approach_only':'legal',reason:p.attack_not_made??null,paths,steps:p.steps||[],
        impact:strike?{x,band:p.area_band??p.band??null,reach:skill?.range?.band??null,targets:p.targets||[],
            reference:strike.target,aim:strike.aim || (strike.band?'band':'target')}:null,
        bands,options,costs,...extra,...(p.restore?{restore:p.restore}:{}),ahead:p.ahead||[],responders:p.responders,revision});
}

export function resultView(state,revision,{events=[],opened=null,previousRevision,before}={}) {
    const receipt=events.findLast(e=>e.t==='outcome.recorded')?.d.outcome;
    const outcome=opened || (receipt?.kind==='combat'?receipt:null);
    if(!outcome || outcome.not_started && !outcome.approach || !events.length) return null;
    const snapshot=events.findLast(e=>e.t==='encounter.started' || e.t==='encounter.updated')?.d.encounter;
    const encounter=events.findLast(e=>e.t==='encounter.ended')?.d.id || snapshot?.id || state.encounter?.id;
    const seen=id=>visibleToPc(state,id);
    const deaths=new Set(events.filter(e=>e.t==='entity.status' && e.d.status==='dead').map(e=>e.d.id));
    if(outcome.ended?.pc_dead)deaths.add('pc');
    const timeline=[];
    function add(kind,data) {
        timeline.push({key:JSON.stringify([revision,encounter,timeline.length]),kind,...data});
    }
    // A newly attacked outsider and a following party member may enter without started.joined.
    // Compare the committed snapshot (even on the terminal turn) only to this message's
    // input for the same encounter. Never infer entry from targets or the rolling log.
    const late=new Set(outcome.started?.joined_after || []);
    const opening=events.some(e=>e.t==='encounter.started' && e.d.encounter.id===encounter);
    const prior=before?.encounter?.id===encounter ? before?.encounter : null;
    const joined=new Set(opening?outcome.board?.order?.map(x=>x.id):null);
    for(const id of opened?.ids || outcome.started?.joined || []) joined.add(id);
    if(snapshot && (opening || prior)) for(const id of Object.keys(snapshot.combatants))
        if(!prior?.combatants[id]) joined.add(id);
    for(const id of joined) if(!late.has(id) && seen(id)) add('enter',{actor:id});
    if(prior) for(const [id,h] of Object.entries(snapshot?.helpers||{})) {
        if(!seen(id) || !prior.helpers?.[id])continue;
        if(h.stood_down && !prior.helpers[id].stood_down)add('withdraw',{actor:id});
        if(h.turned && !prior.helpers[id].turned)add('turn_hostile',{actor:id});
    }
    for(const r of (outcome.records||[]).slice(outcome.shown||0)) {
        if(!seen(r.actor))continue;
        const actor={actor:r.actor,
            ...(r.departure?{signal:r.why}:{}),
            ...(r.anchorRef?{anchorRef:r.anchorRef,intentId:r.intentId,signal:r.why}:{}),
            ...(r.branch==='steal'?{stolen:r.stolen,healed:r.healed,before:r.before,after:r.after,fieldImpact:r.fieldImpact}:{}),
            ...(r.pattern ? {pattern:r.pattern,branch:r.branch,signal:r.why} : {}),
            ...(r.rush ? {rush:r.rush,signal:r.why} : {}),round:r.round,slot:r.phase_slot??null};
        const walk=(path,when)=>{
            if(!Number.isFinite(path?.from) || !Number.isFinite(path.to) || !seen(path.actor))return;
            add('path',{...actor,actor:path.actor||r.actor,from:path.from,to:path.to,via:path.via??null,when,
                step:path===r ? r.kind : null,
                focus:seen(path.focus)?path.focus??null:null});
        };
        walk(r.move || r,'before');
        add(r.kind,{...actor,target:seen(r.target)?r.target??null:null,skill:r.skill??null,skillName:r.skill_name??null,band:r.area_band??r.band??null,
            ...(r.protection && r.target===r.protection.recipient && seen(r.target) ?
                {protection:{family:r.protection.family,value:r.protection.value}} : {}),
            ...(r.link ? {link:r.link,bonusCost:r.bonusCost} : {}),
            cost:r.cost??null,ammo:r.ammo??null,restore:r.restore??null,item:r.item??null,used_up:r.used_up??null,
            ...(r.actor==='pc' && (r.siphon_change || r.refund) ? {recovery:[r.siphon_change,r.refund].filter(Boolean)} : {}),
            escaped:!!r.escaped,opening:!!r.opening,
            // MV-10: a flight and a chase are told as what they are, not as an ordinary step
            ...(r.fleeing?{fleeing:true}:{}),...(r.chase?{chase:true,caught:!!r.caught}:{})});
        for(const hit of r.strikes||[]) if(seen(hit.target)) add('hit',{...actor,...(hit.index!=null?{index:hit.index}:{}),target:hit.target,before:hit.hp_before,after:hit.hp_after,
            ...(hit.fieldImpact?{fieldImpact:{before:hit.fieldImpact.before,after:hit.fieldImpact.after,spent:hit.fieldImpact.spent,bypass:hit.fieldImpact.bypass}}:{}),
            damage:hit.final??null,absorbed:hit.absorbed??0,critical:hit.crit?.ambush===true || !!(hit.crit && hit.crit_roll),
            ...(hit.crit && hit.crit_roll && !hit.crit.ambush ? {regularCritical:true} : {}),defeated:!!hit.defeated,dead:!!hit.defeated && deaths.has(hit.target)});
        walk(r.displacement,'chase');
        walk(r.after_move,'after');
    }
    for(const id of late) if(seen(id)) add('enter',{actor:id});
    if(outcome.not_started && outcome.approach && seen(outcome.approach.target)) {
        const {target,from,to}=outcome.approach;
        add('approach',{actor:'pc',target,from,to});
    }
    const end=outcome.ended;
    if(end)add('end',{reason:end.reason,pcDead:!!end.pc_dead,pcEscaped:!!end.pc_escaped,xp:end.xp_awarded??0,
        escaped:(end.escaped||[]).filter(seen),defeated:(end.defeated||[]).filter(seen)});
    if(!timeline.length && !outcome.approach)return null;
    // A one-turn encounter can already be gone from state. Use its last committed
    // snapshot for the cast, but rewind each changing quantity to its first
    // recorded value. Never borrow paths, actors or HP from the next message.
    const cast=[];
    for(const [id,c] of Object.entries(snapshot?.combatants||{})) {
        if(!seen(id))continue;
        const was=prior?.combatants[id],cur=was?.current || c.current;
        const involved=timeline.some(e=>e.actor===id || e.target===id);
        if(!involved && (cur.defeated || cur.escaped || cur.surrendered || cur.peace || snapshot.helpers?.[id]?.stood_down))continue;
        const path=timeline.find(e=>e.kind==='path' && e.actor===id);
        const pools=resources(cur,c.fixed);
        const companion=!!state.party?.members?.[id] && state.party.members[id].mode!=='left';
        for(const resource of Object.keys(pools)) {
            if(resource!=='hp' && id!=='pc' && !companion){delete pools[resource];continue;}
            for(const e of timeline) {
                const change=resource==='hp' && (e.kind==='hit' && e.target===id || e.kind==='steal' && e.actor===id)?e:
                    e.actor===id && (e.cost?.resource===resource?e.cost:e.bonusCost?.resource===resource?e.bonusCost:e.restore?.resource===resource?e.restore:e.recovery?.find(x=>x.resource===resource));
                if(Number.isFinite(change?.before)){pools[resource].value=change.before;break;}
            }
        }
        cast.push({id,side:was?.side || c.side,companion,pools,
            x:path?.from ?? prior?.line?.x[id] ?? snapshot.line?.x[id] ?? null,
            band:cur.band??null,initiative:c.fixed.init});
    }
    // A terminal receipt already contains the depleted snapshot. Play from the
    // first visible contact in this receipt, never from an old rolling log.
    const impact=timeline.find(e=>e.fieldImpact?.before!=null)?.fieldImpact;
    const field=fieldView(snapshot || prior,impact?.before);
    return clone({previousRevision,revision,encounter,cast,...(field?{field}:{}),phase:end?'ended':state.encounter?.negotiation?'negotiation':state.encounter?'active':'scene',
        initiative:(outcome.board?.order||[]).filter(x=>seen(x.id)).map(({id,init})=>({id,init})),timeline});
}
