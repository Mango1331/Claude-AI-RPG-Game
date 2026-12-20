// The validator builds a private, ordered set of snapshots for just the chosen
// draft. Publish facts about the player and visible actors, never the snapshots.
// No initiative, AI search, damage sample, arrow-conservation draw or chase.
import { alive, arrowFor, attackAction, distance, orderedPhase, partialCoverAt, refillQuiver, strikeOrder } from '../combat.js';
import { itemEffectOf, skillOf } from '../content.js';
import { sheetSprintCost, weaponNeed } from '../derived.js';
import { skillCostAmount } from '../passives.js';
import { placeActor, relation, visibleToPc } from '../party_line.js';
import { clone } from '../util.js';
import { shotBonus, sortText } from './ammo.js';
import { tradeObject } from './trade.js';
import { projectFieldImpact, spendField } from './battlefield.js';
import { patternBranch, visiblePatterns } from './monster_patterns.js';

function stepRow(index, slot, kind, condition, resource, before, cost, after, data={}) {
    return {step:index+1,slot,kind,condition,resource,before,cost,change:after-before,after,...data};
}

function projectStep(state, content, frame, condition) {
    const {index,act,before,enc,record:r}=frame;
    const pc=enc.combatants.pc;
    const row=(...args)=>{
        const entry=stepRow(index,r.phase_slot,act.kind,condition,...args);
        return condition ? {...entry,minCost:0,maxCost:entry.cost} : entry;
    };
    const ledger=[];
    const values={...before};
    for (const charge of [r.cost,r.bonusCost]) {
        if (!charge) continue;
        const {resource,amount}=charge;
        ledger.push(row(resource,values[resource],amount,values[resource]-amount,
            charge===r.bonusCost ? {link:r.link} : {}));
        values[resource]-=amount;
    }
    if (r.restore) {
        const {resource,after}=r.restore;
        ledger.push(row(resource,values[resource],0,after));
        values[resource]=after;
    }
    if (act.item) {
        const item=tradeObject(state,content,act.item);
        const qty=item.qty ?? 1;
        ledger.push(row('item',qty,1,qty-1,{item:act.item,name:item.name}));
    }
    if (act.kind==='switch_weapon') {
        ledger.push(row('weapon',1,1,0,{name:r.skill_name}));
        // Changing the active outfit may lower a maximum.
        for (const k of ['hp','mp','sta']) if (values[k]!==pc.current[k])
            ledger.push(row(k,values[k],0,pc.current[k],{cap:true}));
    }
    const key=r.ammo?.item || r.refill?.item;
    if (key) {
        const {info,bonus}=shotBonus(content,pc,key);
        const n=before.ammo?.[key] || 0;
        const after=pc.current.ammo?.[key] || 0;
        const reserve=pc.current.reserve?.[key] || 0;
        ledger.push(row('ammo',n,r.ammo?.used || 0,after,{
            item:key,name:info.name,reserve,effect:sortText({...info,bonus}),
            ...(r.ammo && before.quiver?.conserve ? {mayKeep:true,minCost:0,maxCost:r.ammo.used} : {}),
        }));
        if (r.refill) ledger.push(row('reserve',before.reserve[key],r.refill.n,reserve,{name:info.name,item:key}));
    }
    return ledger;
}

// Count cycles at the actual locked price. No assumed recovery, refund,
// equipment change, future proficiencies or reclaiming a spent arrow.
export function followUp(content, pc, skill, ammo) {
    const known=pc.fixed.actions[skill.id];
    const blocker=weaponNeed(skill,pc.fixed.weapon_family,pc.fixed.offhand);
    if (blocker || !known) return {skill:skill.id,uses:0,blocker:blocker?'Needs '+blocker:'Unavailable with current weapon'};
    const price=skillCostAmount(content,skill,known.prof,pc.fixed.passive?.cost,true);
    const resource=skill.cost?.resource;
    const limit=price>0 ? Math.floor(pc.current[resource]/price) : Infinity;
    const out={skill:skill.id,name:skill.name,price,resource,uses:Number.isFinite(limit)?limit:null};
    if (ammo) {
        const {item,used}=ammo;
        const loaded=pc.current.ammo[item] || 0;
        out.ammo={item,loaded,perUse:used,reserve:pc.current.reserve?.[item] || 0};
        out.uses=Math.min(limit,Math.floor(loaded/used));
        const test=clone(pc);
        const check=refillQuiver({content,enc:{combatants:{pc:test}}},{ammo:item});
        if (!check.illegal) {
            out.afterRefill={slot:'minor',amount:check.refill.n,name:check.refill.name,
                uses:Math.min(limit,Math.floor(test.current.ammo[item]/used))};
        } else out.refillBlocked=check.illegal;
    }
    return out;
}

function position(state,enc) {
    const distances=[];
    for (const [id,c] of Object.entries(enc?.combatants || {})) {
        if (id==='pc' || !visibleToPc(state,id) || !alive(c)) continue;
        if (enc.line && !Number.isFinite(enc.line.x[id])) continue;
        distances.push({id,...(enc.line ? relation(enc.line,'pc',id) : {band:c.current.band})});
    }
    return {x:enc?.line?.x.pc ?? null,distances};
}

function knownThreats(state,content,enc,end,plans,objectives) {
    const risks=[];
    if (!enc) return risks;
    for (const {id,band} of end.distances) {
        const c=enc.combatants[id];
        if (c.side!=='hostile' || c.current.surrendered || c.current.peace || c.current.fleeing) continue;
        // A visible creature's natural attack can be checked without choosing
        // a technique for an NPC or enumerating their private abilities.
        let reach='unknown';
        if (c.model==='creature') {
            const check=attackAction({state,content,enc,c:true},id,'pc',null,{autoNormalMove:true,validateOnly:true});
            reach=check.illegal?'outside':check.move || check.moved?'step':'now';
        }
        const risk={id,band,reach,initiative:c.fixed.init};
        const plan=plans.find(x=>x.actor===id && (x.targetRef==='pc' || x.patternRef==='raid'));
        if (plan) {
            const branch=patternBranch(plan,band);
            const secured=branch.kind==='steal' && objectives.some(d=>d.kind==='secure' && d.intentId===plan.id);
            risk.pattern=plan.patternRef;
            risk.branch=secured?'stop':branch.kind;
            risk.pct=secured?0:branch.pct;
            risk.cue=secured?'Rope secured · grab fails':({
                miss:'announced strike misses',stop:'rush jammed',steal:'exposed cargo',
                attack:'announced strike',leap:'announced leap',
            })[risk.branch];
            if (risk.pct) risk.cue+=' · '+risk.pct+'%';
        }
        risks.push(risk);
    }
    return risks;
}

function contacts(state,frame,profile) {
    const {record,enc}=frame;
    const targets=record.targets.filter(id=>visibleToPc(state,id));
    if (!targets.length || !profile?.attack) return [];
    const struck=new Set();
    // Isolate cargo state as well. If the second arrow is never released,
    // the first crossing still counts. Independent AoE targets have no such gate.
    const lane={...enc,field:enc.field && {...enc.field}};
    return strikeOrder(profile,targets).map((id,i)=>{
        const foe=enc.combatants[id], band=distance(enc,'pc',id);
        const conditional=struck.has(id);
        struck.add(id);
        const effects=foe.current.effects || [];
        const barrier=effects.reduce((n,e)=>n+(e.kind==='barrier'?e.hp:0),0);
        const fieldImpact=projectFieldImpact(lane,'pc',id,profile.attack);
        if (fieldImpact) spendField(lane,fieldImpact.spent);
        const cover=fieldImpact || partialCoverAt(foe,band) ? profile.attack.ignores_partial_cover?'bypass':'partial' : 'none';
        return {id,ordinal:i+1,band,cover,fieldImpact,protected:barrier>0,barrier,conditional,
            condition:conditional?'Only if still standing':null};
    });
}

export function projectAction(state,content,sel,validated,projection) {
    const intent=validated.mapped?.intent;
    const p=validated.preview || {};
    const initial=projection.enc || state.encounter;
    const {frames}=projection;
    let enc=initial, follow=null, strikes=[], condition=null;
    const ledger=[], protection=[], objectiveDelta=[], notes=[];
    if (p.approach_only) {
        frames.length=0;
        if (enc?.line && Number.isFinite(p.move?.to)) {
            enc=clone(enc);
            placeActor(enc,'pc',p.move.to);
        }
    } else if (initial && intent && !frames.length && !['hold','flee','surrender'].includes(intent.kind)) {
        // A single selection uses the very same staged slot and cost handlers.
        const ctx={state:state.encounter?state:{...state,encounter:initial},content,enc:initial,c:true};
        const attempt=orderedPhase(ctx,intent.phase || [intent],{preview:true,projection});
        if (attempt.illegal) frames.length=0;
    }
    if (!initial && sel.kind==='sprint') {
        const sh=state.entities.pc.sheet;
        const cost=sheetSprintCost(sh,content);
        ledger.push(stepRow(0,'whole','sprint',null,'sta',sh.sta,cost,sh.sta-cost));
    }
    if (!initial && p.restore && sel.kind==='use') {
        const {resource,before,after}=p.restore;
        const o=tradeObject(state,content,sel.object);
        ledger.push(stepRow(0,'whole','use',null,resource,before,0,after),
            stepRow(0,'whole','use',null,'item',o.qty,1,o.qty-1,{item:o.id,name:o.name}));
    }
    let priorAttack=false;
    for (const frame of frames) {
        enc=frame.enc;
        const {act,record:r}=frame;
        condition=priorAttack && act.kind!=='switch_weapon'?'If combat continues':null;
        ledger.push(...projectStep(state,content,frame,condition));
        if (r.protection && visibleToPc(state,r.protection.recipient)) {
            const {source,recipient,skillRef,kind,value,family,expires,replaces}=r.protection;
            protection.push({source,recipient,skillRef,kind,value,family,expires,condition,
                ...(replaces?{rest:replaces.rest,longer:replaces.longer}:{})});
        }
        if (r.kind==='sidestep' && r.change) notes.push(r.change);
        if (r.objectiveDelta) objectiveDelta.push({...r.objectiveDelta,condition});
        if (r.effects?.length && !r.protection) notes.push(...r.effects);
        if (r.kind==='attack') {
            priorAttack=true;
            const skill=act.item?itemEffectOf(content,tradeObject(state,content,act.item)):skillOf(content,act.skill,state);
            strikes=contacts(state,frame,skill);
            const cargo=strikes.filter(h=>h.fieldImpact?.spent);
            if (cargo.length) {
                const {anchorRef,before}=cargo[0].fieldImpact;
                const min=cargo.filter(h=>!h.conditional).length, max=cargo.length;
                const remainder=before-max===before-min ? String(before-min) : (before-max)+'–'+(before-min);
                const loss=min===max ? String(min) : min+'–'+max;
                objectiveDelta.push({kind:'cargo',anchorRef,before,min,max,remainingMin:before-max,remainingMax:before-min,
                    text:'Cargo at risk · −'+loss+' doses · '+remainder+' left if the attack lands'});
            }
            follow=act.item?{item:act.item}: {skill,ammo:r.ammo};
        } else if (!follow && act.skill) follow={skill:skillOf(content,act.skill,state)};
        else if (!follow && act.item) follow={item:act.item};
    }
    const pc=enc?.combatants.pc;
    const item=follow?.item && ledger.find(x=>x.resource==='item' && x.item===follow.item);
    const next=item?{item:item.item,name:item.name,uses:item.after}:
        follow?.skill ? followUp(content,pc,follow.skill,follow.ammo) : null;
    // Always use the actual stance and hand left by the last selected step.
    // These are resource comparisons, not promises of a target or another turn.
    const alternatives=[];
    if (pc && !p.approach_only && (next || ['sprint','switch_weapon','refill','move'].includes(sel.kind))) {
        for (const id of Object.keys(pc.fixed.actions)) {
            const skill=skillOf(content,id,state);
            if (!skill?.attack || skill.id===next?.skill || skill.basic || skill.weapon_attack) continue;
            const arrow=arrowFor(content,pc,skill,null,true);
            if (arrow?.illegal) continue;
            const other=followUp(content,pc,skill,arrow && {item:arrow.key,used:skill.ammo.qty});
            if (!other.blocker) alternatives.push({id,name:other.name,uses:other.uses,resource:other.resource,price:other.price});
        }
    }
    const end={...position(state,enc),condition};
    if (!enc && p.steps) end.distances=p.steps.filter(x=>visibleToPc(state,x.id)).map(x=>({id:x.id,band:x.to}));
    if (p.chase || intent?.kind==='flee') end.condition='Depends on the escape roll';
    const risks=knownThreats(state,content,enc,end,visiblePatterns(state,initial),objectiveDelta);
    return {ledger,followUp:next,alternatives,end,risks,objectiveDelta,protection,strikes,notes};
}
