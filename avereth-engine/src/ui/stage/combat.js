import {partyControls} from '../../v4/party_actions.js';
import {markerHtml} from './battlefield.js';
import {perception} from './awareness.js';
import {activeWard,glint} from './combat-aegis.js';
// The tactical stage is a second input surface for the installed composer. No send
// handler, target fallback, saved choice or combat simulation lives in this module.
import {combatCast,combatView,combatSkillInfo,preview} from '../model/combat_view.js';
import {skillOf} from '../../content.js';
import {bandRank} from '../model/combat_line.js';
import {openingWarning} from '../model/area_aim.js';
import {bridge,breathe,camera} from './continuity.js';
import {actorLayer} from './actor-layer.js';
import {portrait} from './portraits.js';
export {playResult,combatResult} from './combat-motion.js';

const sessions=new WeakMap();
const esc=value=>String(value??'').replace(/[<>"'&]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const signed=x=>x>0?'+'+x:x<0?'−'+Math.abs(x):'0';
const roles={pc:'You',companion:'Companion',helper:'Temporary ally',hostile:'Enemy',spectator:'Bystander',ally:'Allied',neutral:'Neutral'};
const states={escaped:'Fled',surrendered:'Surrendered',agreed:'Agreement',defeated:'Defeated',withdrawn:'Withdrawn'};
const covers={partial:'Partial cover',full:'Full cover'};
const category=a=>a.skill?'skills':['use','switch_weapon','refill'].includes(a.kind)?'items':['hold','sidestep','move','sprint'].includes(a.kind)?'steps':'other';
const groups={skills:'Skills',steps:'Move',items:'Items',other:'Retreat & negotiation'};
const names={hold:'Hold position / Wait',sidestep:'Dodge',flee:'Flee','sprint:closer':'Sprint closer','sprint:away':'Sprint away'};
const icons={
    fire:'M12 2C14 9 23 10 18 19Q12 25 6 19Q3 14 8 9L9 12Q12 8 12 2ZM12 14L10 18Q12 22 14 18Z',
    wave:'M8 3Q18 7 11 12T16 21M4 13Q11 11 6 7M16 5Q24 12 16 15M3 17Q7 16 9 20',
    defense:'M12 3L21 6Q21 17 12 22Q3 17 3 6ZM12 7V17M8 11H16',
    other:'M12 2L22 12L12 22L2 12ZM12 8L16 12L12 16L8 12Z',
    steps:'M3 6L10 12L3 18M12 6L19 12L12 18',
    items:'M9 2H15M10 3V8L5 17Q4 21 9 21H15Q20 21 19 17L14 8V3M8 13H16',
    attack:'M12 2L14 10L22 12L14 14L12 22L10 14L2 12L10 10ZM4 5L6 7M18 17L20 19'
};
function icon(a) {
    const k=!a.skill?category(a):/fire|flame/.test(a.skill)?'fire':a.anyArea?'wave':a.kind==='attack'?'attack':'defense';
    return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><path d="${icons[k]}"/></svg>`;
}
const button=(attrs,body,pressed,disabled=false)=>`<button type="button" ${attrs}${pressed==null?'':` aria-pressed="${!!pressed}"`}${disabled?' disabled':''}>${body}</button>`;

function health(hp) {
    if(!hp)return '';
    const {value,max}=hp;
    const pct=max?Math.min(100,Math.max(0,100*value/max)):0;
    return `<span class="ac-pool" style="--pct:${pct}%">HP ${esc(value)}${max!=null?'/'+esc(max):''}</span>`;
}
function header(v,panel) {
    const title=v.phase==='negotiation'?'Negotiation':v.encounter?'Round '+v.round:v.phase==='pending'?'Encounter':'Preparation';
    const order=v.order.map(id=>v.figures.find(f=>f.id===id)).filter(f=>f && f.status==='active');
    const orderList=order.map(f=>`<span data-role="${f.role}" ${v.current===f.id?'aria-current="step"':''}>${v.current===f.id?'▸ ':''}${esc(f.label)} <b>${esc(f.initiative)}</b></span>`).join('');
    const origins=v.line?v.figures.filter(f=>f.x!=null && ['companion','helper','ally'].includes(f.role) && f.status==='active'):[];
    const perspective=origins.length?`<label>Distance to <select data-avs-origin aria-label="Distance to">${[v.figures.find(f=>f.id==='pc'),...origins].map(f=>`<option value="${esc(f.id)}" ${f.id===v.origin?'selected':''}>${esc(f.label)}</option>`).join('')}</select></label>`:'';
    return `<div class="ac-head"><strong>${title}</strong>${perspective}${button('data-avs-list',panel.list?'Figures':(v.encounter || v.menu.tactical) && v.figures.some(f=>f.role==='spectator')?'List · including bystanders':'List',panel.list)}</div>
        ${v.patterns.map(p=>'<div class="ac-signal" role="status">'+esc(v.figures.find(f=>f.id===p.actor)?.label)+' · '+esc(p.cue)+'</div>').join('')}
        ${orderList?`<div class="ac-order" tabindex="0" aria-label="Initiative"><b>Initiative</b>${orderList}</div>`:''}`;
}

function combatStrip(m){
    if(!m || m.creation)return '';
    const meters=['HP','MP','STA','XP'].map(key=>{
        const pool=m[key.toLowerCase()];
        return pool?`<span data-pool="${key}">${key} <b>${esc(pool.v)}/${esc(pool.max)}</b></span>`:'';
    }).join('');
    return `<div class="ac-strip">${button('data-avs-open="character"',esc(m.name)+' · '+esc(m.level))}
        ${button('data-avs-open="growth"',meters)}
        ${m.party?.length?button('data-avs-open="party"','Party · '+m.party.length):''}</div>`;
}

// A pencilled name and target are not a draft. The presenter can forget
// them at any time. Only an explicit second click on a fresh panel may
// ask the one existing composer to build a draft.
function usable(api,id){
    const detail=id && combatSkillInfo(api.state,api.content,id);
    if(!detail || detail.short || !api.state.encounter.combatants.pc.fixed.actions?.[id])return false;
    // .318: any sort in the quiver will do (the arrow row picks which)
    return !detail.arrows || Object.values(api.state.encounter.combatants.pc.current.ammo || {}).some(n=>n>=detail.arrows);
}
function planningBar(api,cs,v){
    const note=api.pencil?.note;
    const action=note && cs.options.find(o=>o.key===note.action && o.skill);
    const target=note?.target && v.figures.find(f=>f.id===note.target && f.status==='active' && f.target && f.cover!=='full' &&
        cs.targets.some(t=>t.id===f.id));
    if(note && (!action || action.skill!==api.pencil.skill || !usable(api,action.skill) ||
        (note.target && (!target || target.label!==api.pencil.label || target.role!==api.pencil.role))))api.pencil.note=null;
    if(!api.planning && !api.pencil?.note)return '';
    const text=api.pencil.note?[action.label,target?.label].filter(Boolean).join(' → '):'Queue a skill and target if needed';
    return `<div class="ac-notes"><span role="status"><b>${api.planning?'World update':'Queued'}</b> · ${esc(text)}</span>
        ${!api.planning?button('data-avs-prepare','Review draft',null,cs.busy || api.blocked):''}
        ${api.pencil.note?button('data-avs-forget','Discard'):''}</div>`;
}

function toolbar(menu,cs,panel,api) {
    const tabs=Object.keys(groups).filter(g=>menu.some(a=>a.kind!=='secure' && category(a)===g));
    const here=tabs.includes(panel.group)?panel.group:tabs[0];
    // A one-turn paid follow-up must never take over an ordinary skill's hotkey.
    const skills=menu.filter(a=>a.skill && !a.link);
    const actions=menu.filter(a=>a.kind==='secure' || category(a)===here).map(a=>{
        const key=skills.indexOf(a)+1;
        const hot=key && key<10;
        const skill=a.skill && combatSkillInfo(api.state,api.content,a.skill);
        const info=[skill?.range,skill?.amount && skill.amount+' '+skill.resource.toUpperCase(),
            skill?.short && 'insufficient',skill?.arrows && skill.arrows+' × arrow'].filter(Boolean).join(' · ');
        return button(`data-avs-action="${esc(a.key)}" title="${esc(a.label)}"${hot?` data-avs-skill="${key}" aria-keyshortcuts="${key}"`:''}`,
            `${hot?'<kbd>'+key+'</kbd>':''}${icon(a)}<span>${esc(a.kind==='sprint' && a.label.includes(' STA') ? a.label : names[a.key]||a.label)}${info?'<small>'+esc(info)+'</small>':''}</span>`,
            cs.choice.action===a.key,api.planning ? !usable(api,a.skill) : api.blocked || cs.busy);
    }).join('');
    if (api.state.encounter?.negotiation) return `<div class="ac-actions ac-negotiation">${actions}</div>`;
    return `<div class="ac-tabs">${tabs.map(g=>button(`data-avs-group="${g}"`,groups[g],g===here)).join('')}</div>
        <div class="ac-actions">${actions || 'No actions available'}</div>`;
}
function choices(a,cs,panel,label,busy) {
    const moving=cs.minorMoves;
    const c=cs.choice;
    const canAim=!a || a.needsTarget || a.optionalTarget;
    const step=cs.draft?.selection?.steps?.find(s=>s.kind==='move' || s.dir);
    const focus=c.way?c.way==='left'?'left':'right':step?.target || c.moveTarget?label(step?.target || c.moveTarget):'all';
    const aim=a?.area?'Anchor':'Target';
    const aimLabel=c.aim==='band'?aim:c.target?aim+' · '+label(c.target):'Choose '+aim.toLowerCase();
    // G2: an attack out of reach whose step closer makes it possible: that step as one button (the composer joins them)
    const approach=c.approach && !cs.draft?button('data-avs-action="move:closer" data-avs-approach',c.approach==='only'?'Move closer (attack later)':'Move closer + attack',false,busy):'';
    return `<div class="ac-aim">
        ${approach}${moving?button('data-avs-aim="move"','Step · '+esc(focus),panel.move,busy):''}
        ${canAim?button('data-avs-aim="target"',esc(aimLabel),!panel.move && c.aim!=='band',busy):''}
        ${a?.area?cs.bands.map(b=>button(`data-avs-band="${esc(b.band)}" data-avs-reference="${esc(b.target)}" title="${esc(b.targets.map(label).join(', '))}" aria-label="Fixed range ${esc(b.band)} · Reference ${esc(label(b.target))}"`,
            'Fixed · '+esc(b.band),c.aim==='band' && c.band===b.band && c.reference===b.target,busy)).join(''):''}
    </div>${arrowRow(cs,busy)}`;
}

// .318 (Munition): the arrows in his quiver for a bow attack – count, bonus, effect; the pressed one is the sort the
// shot takes (his last choice stays active). Picking another is free and keeps the rest of the draft.
function arrowRow(cs,busy) {
    if(!cs.arrows?.length)return '';
    return `<div class="ac-aim ac-arrows" role="group" aria-label="Arrows">${cs.arrows.map(x=>button(`data-avs-ammo="${esc(x.key)}" title="${esc(x.name+' · '+x.text)}"`,
        `${esc(x.name)} ×${x.n}<small>${esc(x.text)}</small>`,x.on,busy)).join('')}</div>`;
}

const threatText=(risk,label)=>{
    const how={step:'can reach you in one step',now:'in reach',outside:'outside melee reach',unknown:'reach unknown'};
    return label(risk.id)+' · '+(risk.cue || how[risk.reach]);
};

function planDetails(p,label) {
    const next=p.followUp;
    const lines=[];
    if (p.ahead?.length) lines.push('If they go first, they can act before your move and again next round before you choose. Your action must still be legal on your turn.');
    for (const entry of p.ledger || []) {
        const {step,slot,resource,name,before,after,condition,effect}=entry;
        const unit=resource==='reserve'?'Reserve · '+name:name || resource.toUpperCase();
        const value=resource==='weapon'?name:unit+' '+before+' → '+after;
        lines.push([step+' · '+slot,condition,value,entry.cap && 'capped by equipment',effect,
            entry.mayKeep && 'before possible conservation',entry.link?.mode].filter(Boolean).join(' · '));
    }
    if (next?.blocker) lines.push(next.blocker);
    if (next?.ammo) lines.push('Afterwards · loaded '+next.ammo.loaded+' · reserve '+next.ammo.reserve+
        ' · '+next.ammo.perUse+' per use');
    if (next?.afterRefill) lines.push('With one minor refill · +'+next.afterRefill.amount+' '+next.afterRefill.name+
        ' · '+next.afterRefill.uses+'× affordable');
    if (next?.refillBlocked) lines.push(next.refillBlocked);
    for (const a of p.alternatives || []) lines.push('Instead next turn · '+a.name+' · '+
        (a.uses==null?'no resource cost':a.price+' '+a.resource.toUpperCase()+' × '+a.uses));
    for (const hit of p.strikes || []) lines.push(['#'+hit.ordinal,label(hit.id),hit.band,hit.condition,
        hit.fieldImpact?.spent && 'uses one dose',hit.cover==='partial' && 'partial cover',hit.cover==='bypass' && 'ignores cover',
        hit.protected && 'up to '+hit.barrier+' barrier'].filter(Boolean).join(' · '));
    for (const guard of p.protection || []) lines.push([guard.condition,label(guard.recipient),(guard.kind==='temp_def'?'DEF':'Barrier')+' +'+guard.value,'until your next turn',guard.rest!=null && 'replaces '+guard.rest].filter(Boolean).join(' · '));
    for (const delta of p.objectiveDelta || []) if (delta.kind!=='raid') lines.push([delta.condition,delta.text].filter(Boolean).join(' · '));
    lines.push(...(p.notes || []));
    if (p.end?.condition) lines.push(p.end.condition);
    for (const r of p.risks || []) lines.push('If still active · '+threatText(r,label)+' · '+r.band);
    return lines;
}

// A draft trace is a static line, never a recorded movement or a hit cue.
function draftTrace(paths) {
    const steps=(paths || []).flatMap(m=>[m.from,m.via,m.to]).filter(Number.isFinite);
    if (steps.length<2) return '';
    const lo=Math.min(...steps), span=Math.max(...steps)-lo;
    if (!span) return '';
    const point=(x,i)=>[4+Math.round((x-lo)*48/span),4+Math.round(9*i/(steps.length-1))];
    const [x,y]=point(steps.at(-1),steps.length-1);
    return '<svg class="ac-trace" aria-hidden="true" viewBox="0 0 56 18"><polyline points="'+
        steps.map(point).join(' ')+'"/><circle cx="'+x+'" cy="'+y+'" r="2"/></svg>';
}

// Preview paths are the engine's ordered projection, never a subtraction of scene bands.
function plan(a,cs,panel,projected,label) {
    const p=projected || {},impact=p.impact;
    const path=m=>[m.from,m.via,m.to].filter(x=>x!=null).map(x=>Number.isFinite(x)?signed(x):x).join(' → ');
    const before=(p.paths||[]).filter(m=>m.when!=='after').map(path);
    const after=(p.paths||[]).filter(m=>m.when==='after').map(path);
    const costs=(p.ledger||[]).filter(x=>x.cost && ['sta','mp','hp'].includes(x.resource))
        .map(row=>(row.condition?'up to ':'')+row.cost+' '+row.resource.toUpperCase());
    const next=p.followUp;
    const times=next && (next.uses==null?'no resource cost':next.uses+(p.link?'× ordinary skill afterwards':'× more at this price'));
    const threats=(p.risks || []).filter(r=>r.branch!=='secured');
    const risk=threats.find(r=>r.cue) || threats.find(r=>['now','step'].includes(r.reach));
    const details=planDetails(p,label);
    const ref=impact?.aim==='band'?'Reference '+label(impact.reference):a?.area && impact?'Anchor '+label(impact.reference):null;
    const warning=p.status==='approach_only'?'Approach only · no attack':cs.choice.hint||p.reason;
    const action=p.status==='legal' && a?.label;
    // The sprint button includes its armor charge. Only elide the exact
    // same single debit here, never a conditional or second phase cost.
    if(a?.kind==='sprint' && costs.length===1 && action && action.endsWith(' · '+costs[0])) costs.pop();
    const changes=p.paths?.length?[]:(p.steps||[]).map(s=>label(s.id)+' '+path(s));
    const dose=p.restore && p.restore.resource.toUpperCase()+' '+p.restore.before+' → '+p.restore.after+' / '+p.restore.max;
    const text=[...before,action,a?.kind==='switch_weapon' && !cs.minor && 'Add an attack under Skills or end your turn',dose,...costs,times,p.objectiveDelta?.find(d=>d.kind!=='raid')?.text,risk && 'If active · '+threatText(risk,label),ref,action && impact?.reach && 'Range '+impact.reach,
        action && impact && [impact.band,...impact.targets.map(label)].filter(Boolean).join(' · '),
        ...after,...changes,warning,
        panel.move && 'Choose movement target',!a && 'Choose a figure or skill'].filter(Boolean);
    const opening=openingWarning(p,label);
    const summary='<b>Draft</b> '+(opening?'<strong>'+esc(opening)+'</strong> · ':'')+draftTrace(p.paths)+esc(text.join('  ·  '));
    const body=details.length?'<details><summary>'+summary+'</summary>'+details.map(x=>'<div>'+esc(x)+'</div>').join('')+'</details>':summary;
    return `<div class="ac-plan" role="status"${warning || opening?' data-warning':''}>${body}</div>`;
}
function field(v,panel,api,cs,a,p,cast) {
    const c=cs.choice;
    const current=c.aim==='band'?c.reference:c.target;
    const impact=p?.status==='legal'?p.impact:null;
    const reach=impact?.reach || (a?.skill && skillOf(api.content,a.skill,api.state)?.range?.band);
    const list=panel.list;
    const terrain=v.line?.field || p?.openingField;
    const visible=combatCast(v,{list,selected:current,affected:impact?.targets}).map(f=>
        terrain?.positions?.[f.id]!=null?{...f,x:terrain.positions[f.id]}:f);
    const active=visible.filter(f=>!states[f.status]);
    const inactive=visible.filter(f=>states[f.status]);
    function figure(f) {
        const {id,label,role}=f;
        const actor=api.state.entities[id];
        const target=v.menu.targets.find(t=>t.id===id);
        const selectable=panel.move || a?.optionalTarget ? target?.hostile || target?.quarry :
            f.target && (!a || a.needsTarget) && f.cover!=='full';
        const protectedHere=p?.protection?.some(e=>e.recipient===id);
        const affected=protectedHere || impact?.targets.includes(id);
        const chosen=current===id && (!a || a.needsTarget || a.optionalTarget);
        const step=cs.draft?.selection?.steps?.find(s=>s.kind==='move' || s.dir);
        const move=(cs.minorMoves && (step?.target || c.moveTarget)===id) || (a?.optionalTarget && chosen);
        const band=f.band && (id!=='pc' || v.origin!=='pc')?f.band:'';
        const place=[f.x!=null?'x '+signed(f.x):'',band,f.steps!=null && id!==v.origin?signed(f.dx):''].filter(Boolean).join(' · ');
        const run=api.state.rescues?.[id]?.phase==='agreed' && role==='helper';
        const tag=[roles[role],run?(api.state.encounter.combatants[id].current.departure?'Breakaway next turn':'Preparing to escape'):'',f.wary?'Wary':'',states[f.status],covers[f.cover],f.sidestep?'Dodge':''].filter(Boolean).join(' · ');
        const flag=[target?.linked?'Link':'',protectedHere?'Protected':'',move?'Step':'',chosen && !a?.optionalTarget?c.aim==='band'?'Reference':a?.area?'Anchor':'Target':'',affected?'Effect':''].filter(Boolean).join(' · ');
        const art={id,label,kind:id==='pc'?'pc':actor?.kind==='creature'?'monster':'npc',side:role==='hostile'?'hostile':'ally'};
        if(id==='pc')art.role=actor.sheet?.class;
        const design=portrait(api.state,api.chat || [],art,api.content);
        const {basis}=cast.add(design);
        const reference=role==='hostile'?active.find(x=>x.id==='pc'):active.find(x=>x.role==='hostile');
        const left=f.x!=null && reference?.x!=null && reference.x!==f.x?f.x>reference.x:role==='hostile' || art.kind==='monster';
        const flip=!list && (left?-1:1)!==basis;
        const cue=v.patterns.find(p=>p.actor===id);
        const attrs=`${cue?'data-telegraph="'+esc(cue.patternRef)+'" ':''}data-avs-figure="${esc(id)}" data-continuity="${esc(id)}" data-role="${role}"${affected?' data-impact':''}${chosen?' data-chosen':''}${move?' data-step':''}`;
        return button(attrs,`<span class="ac-art" aria-hidden="true"${flip?' data-flip':''}></span><span class="ac-caption"><b>${esc(label)}</b>
            ${f.awareness?perception(f.awareness):''}<small>${esc(tag)}</small>${list || !v.line || f.x==null?`<small>${esc(place)}</small>`:''}${health(f.pools?.hp)}${f.swarm?'<strong>'+esc(f.swarm)+'</strong>':''}
            ${flag?`<strong>${flag}</strong>`:''}</span>`,selectable?panel.move?move:chosen:null,!selectable || (api.planning ? !a?.skill || !cs.targets.some(t=>t.id===id) : api.blocked || cs.busy));
    }
    const grid=new Map();
    for(const f of active) {
        const col=f.x!=null?f.x:f.id==='pc'?'pc':f.band;
        if(!grid.has(col))grid.set(col,[]);
        grid.get(col).push(f);
    }
    const lanes=[...grid].sort(([x],[y])=>typeof x==='number'?typeof y==='number'?x-y:-1:typeof y==='number'?1:bandRank(x)-bandRank(y));
    const marker=markerHtml(terrain,p,list);
    let last=null,tracks=0,placed=false;
    const slots=list?[]:lanes.map(([x,people])=>{
        const f=people[0],exact=f.x!=null;
        const gap=exact && last!=null && x-last>1?`<span class="ac-gap" title="${x-last} Steps between positions">↔${x-last}</span>`:'';
        const empty=exact && last!=null?Math.min(3,Math.max(0,x-last-1)):0;
        const insert=marker && !placed && exact && x>terrain.edge;
        if(exact)last=x;
        // A marker can occupy an existing visual spacer. It never counts as a step.
        const cell=tracks+1+(insert && empty && terrain.edge>x-1 ? empty-1 : 0);
        if(insert)placed=true;
        tracks+=insert?Math.max(1,empty):empty;
        const start=tracks+1;
        tracks+=people.length;
        const position=exact?'x '+signed(x):f.id==='pc'?f.label:'';
        const text=exact?f.band+(f.steps?' ('+signed(f.dx)+')':''):f.id==='pc'?'':f.band || 'Unknown';
        const inReach=reach && !(p?.paths||[]).some(m=>m.when==='before') && v.origin==='pc' && f.band && bandRank(f.band)<=bandRank(reach);
        const destination=exact && p?.paths?.some(m=>m.to===x);
        return (insert?`<div class="ac-gap-slot" style="grid-column:${cell}">${marker}</div>`:'')+`<div class="ac-lane" style="--ac-start:${start};--ac-span:${people.length}"${inReach?' data-reach':''}${destination?' data-destination':''}${people.length>1?' data-stack':''}>
            <div class="ac-distance">${gap}${destination?'◆ ':''}<b>${esc(position)}</b> ${esc(text)}</div>
            <div class="ac-stack">${people.map(figure).join('')}</div></div>`;
    });
    if(!list && marker && !placed)slots.push(`<div class="ac-gap-slot" style="grid-column:${++tracks}">${marker}</div>`);
    const main=list?`<div class="ac-roster">${marker}${lanes.flatMap(([,people])=>people.map(figure)).join('')}</div>`:
        `<div class="ac-field" style="--columns:${Math.max(lanes.length,1)};--ac-cells:${tracks};--ac-width:${Math.min(100,30+17*tracks+7*lanes.length)}%">${slots.join('')}</div>`;
    const past=inactive.map(f=>esc(f.label)+' · '+states[f.status]).join('　');
    return `<div class="ac-board" tabindex="0" aria-label="${list?'Figure list':'Combat positions'}">${main}${past?`<div class="ac-past">${past}</div>`:''}</div>`;
}

export function renderCombat(container,api,controls,prior=api.motion==='full'?camera(container):null) {
    const {state,content,revision,composer}=api;
    let cs=controls || composer.stageState();
    const previous=sessions.get(container);
    const panel=previous?.revision===revision?previous:{revision,origin:'pc',list:false};
    sessions.set(container,panel);
    const v=combatView(state,revision,content,{relativeTo:panel.origin,menu:cs.view?.menu});
    const label=id=>v.figures.find(f=>f.id===id)?.label || 'Unknown';
    const notes=v.phase==='negotiation'
        ? '<div class="ac-plan" role="status" data-warning>Your main action is spent. Ending negotiations resumes combat. Enemies may strike immediately.</div>'
        : planningBar(api,cs,v);
    if(api.planning)cs={...cs,minor:null,minorMoves:false,choice:{...api.pencil.note,aim:'target'},draft:null,bands:[]};
    const a=cs.options.find(o=>o.key===cs.choice.action);
    if(panel.action!==a?.key) {
        panel.action=a?.key;
        if(a)panel.group=category(a);
        panel.move=false;
    }
    if(!cs.minorMoves)panel.move=false;
    const p=a && cs.draft?.selection?preview(state,revision,content,{encounter:v.encounter,...cs.draft}):null;
    const root=document.createElement('section');
    root.className='avs-combat';
    root.setAttribute('aria-label','Combat stage');
    const cast=actorLayer(container,['selection',api.motion,panel.list,activeWard(state)],api.look);
    const offer=v.figures.find(f=>f.role==='spectator' && state.entities[f.id]?.courier &&
        !state.helpers?.[f.id] && !state.rescues?.[f.id] && !state.pending_combat?.length &&
        partyControls(state,content).some(a=>a.act==='help' && a.ref===f.id+' -> '+state.entities[f.id].courier.goalRef));
    root.innerHTML=header(v,panel)+(state.encounter?combatStrip(api.status):'')+
        (offer?'<div class="ac-notes">'+button('data-avs-open="party"','Invites &amp; help · cover '+esc(offer.label)+'’s escape')+'</div>':'')+field(v,panel,api,cs,a,p,cast)+
        (p?.protection || []).map(e=>'<div class="ac-notes"><b>'+esc(label(e.recipient))+'</b> · '+
            (e.kind==='barrier'?'Barrier '+esc(e.value)+' HP':'Physical DEF +'+esc(e.value))+
            ' until your next turn'+(e.recipient!=='pc'?' · no self-protection from this cast':'')+
            (e.rest!=null?' · replaces '+esc(e.rest)+(e.longer?' for longer':''):'')+'</div>').join('')+
        (notes || choices(a,cs,panel,label,api.blocked || cs.busy)+plan(a,cs,panel,p,label))+
        toolbar(cs.options,cs,panel,api);
    const classes=['.ac-board','.ac-order','.ac-aim','.ac-tabs','.ac-actions'];
    const offsets=classes.map(s=>container.querySelector(s)).map(e=>[e?.scrollLeft || 0,e?.scrollTop || 0]);
    const focused=container.contains(document.activeElement)?document.activeElement:null;
    cast.mount(root,'.ac-art');
    container.replaceChildren(root);
    if(activeWard(state))glint(root.querySelector('[data-avs-figure="pc"]'),api.motion);
    breathe(root,api);
    // New scrollports already start at zero. Restore actual offsets only,
    // after starting the tracks so bridge reads the same layout.
    offsets.forEach(([x,y],i)=>{
        if(x || y)root.querySelector(classes[i])?.scrollTo(x,y);
    });
    bridge(root,prior,api);
    if(focused) {
        const attr=focused.getAttributeNames().find(k=>k.startsWith('data-avs-'));
        const next=attr && [...root.querySelectorAll('['+attr+']')].find(e=>e.getAttribute(attr)===focused.getAttribute(attr));
        next?.focus({preventScroll:true});
    }
    root.addEventListener('change',e=>{
        if(e.target.matches('[data-avs-origin]')){panel.origin=e.target.value;renderCombat(container,api);}
    });
    root.addEventListener('click',e=>{
        const el=e.target.closest('button');
        if(!el || el.disabled || e.detail>1)return;
        const d=el.dataset;
        let command;
        if(d.avsForget!=null)api.pencil.note=null;
        else if(d.avsPrepare!=null && !api.planning && api.pencil.note)command=api.pencil.note;
        else if(d.avsList!=null)panel.list=!panel.list;
        else if(d.avsAim)panel.move=d.avsAim==='move';
        else if(d.avsGroup)panel.group=d.avsGroup;
        else if(d.avsAction)command={action:d.avsAction};
        else if(d.avsBand)command={band:d.avsBand,reference:d.avsReference};
        else if(d.avsAmmo)command={ammo:d.avsAmmo};
        else if(d.avsFigure)command=panel.move?{moveTarget:d.avsFigure}:{target:d.avsFigure};
        if(command && api.planning){
            if(command.action){
                api.pencil.skill=cs.options.find(o=>o.key===command.action)?.skill;
                api.pencil.note=command;
            }else if(command.target && api.pencil.note){
                const target=v.figures.find(f=>f.id===command.target);
                api.pencil.label=target?.label;
                api.pencil.role=target?.role;
                api.pencil.note={...api.pencil.note,...command};
            }
            renderCombat(container,api);
            return;
        }
        if(command) {
            if(api.blocked || cs.busy)return;
            if(api.pencil)api.pencil.note=null;
            panel.move=false;
            if(!composer.stageChoice(command,revision))api.notify('Selection locked or out of date. Review your draft.');
        }
        if(command)api.update();
        else renderCombat(container,api);
    });
}
