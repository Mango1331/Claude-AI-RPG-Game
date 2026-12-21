import { arrowsHere } from '../../v4/ammo.js';
import { adminBlocked } from '../../v4/scene_handles.js';
import {skillSummary} from '../../context.js';
import {combatSlot} from '../../combat.js';
import {perception} from './awareness.js';
import { chooseHero } from './look-panel.js';
import { actorLayer } from './actor-layer.js';
import { portrait } from './portraits.js';
import { breathe } from './continuity.js';
import { esc } from '../view/components.js';
import { peopleModel } from '../model/people.js';
import { bindPeople, localActions } from './encounters.js';
import { rulesetOf, startClasses, startStyles, skillOf } from '../../content.js';
import { icon } from './figures.js';
import { gearSummary } from './rewards-model.js';

export const titles={atlas:'Atlas',quests:'Quests',character:'Character',spellbook:'Spellbook',inventory:'Inventory',people:'People',trade:'Trade',chronicle:'Archive',fight:'Combat',party:'Party',growth:'Growth',options:'Scenery'};
export const nav=(keys)=>keys.map(k=>{
    const label=k==='chronicle'?'Archive · stories and lore':titles[k];
    return `<button type="button" data-avs-open="${k}" title="${label}" aria-label="${label}">${icon(k)}<span>${titles[k]}</span></button>`;
}).join('');
export function pools(m, state, content) {
    if(!m || m.creation)return '';
    const meter=(key,p)=>`<span class="avs-pool" data-pool="${key}"><span>${key}</span><i><b style="width:${Math.max(0,Math.min(100,100*p.v/p.max))||0}%"></b></i>${p.v}/${p.max}</span>`;
    const pool=(k,v,max)=>`<span>${k} ${v??'–'}/${max??'–'}</span>`;
    const kit = gearSummary(state, content);
    const gear = kit.length ? `<div class="avr-kit">${kit.map(g =>
        `<button type="button" data-avs-open="inventory" data-avs-focus="${esc(g.slot)}" title="${esc([g.name, g.effects].filter(Boolean).join(' · '))}"><i class="avr-art avr-${g.icon}" aria-hidden="true"></i>
            <span><span>${esc(g.name)}</span><b>${esc(g.brief || g.effects)}</b></span></button>`).join('')}</div>` : '';
    const badge = (count, label, focus) => count ? `<button type="button" data-avs-open="character" data-avs-focus="${focus}"><b>${esc(count)}</b> ${label}</button>` : '';
    const growth = m.offers || m.freePoints ? `<span class="avr-badges">
        ${badge(m.freePoints, m.freePoints === 1 ? 'Point' : 'Points', 'points')}
        ${badge(m.offers, m.offers === 1 ? 'Offer' : 'Offers', 'offers')}</span>` : '';
    return `<button class="avs-char" data-avs-open="character"><strong>${esc(m.name)} · ${m.level}</strong><span>${esc(m.cls)} · ${esc(m.coin)}</span></button>
      <button class="avs-meters" data-avs-open="growth" aria-label="Stats and growth">
      ${meter('HP',m.hp)}${meter('MP',m.mp)}${meter('STA',m.sta)}${meter('XP',m.xp)}
      </button>${growth}${gear}
      ${m.party.map(p=>`<button data-avs-open="party" data-avs-focus="${esc(p.id)}" class="avs-companion" title="${esc(p.separated || p.label)}"><strong>${esc(p.label)}${p.here?'':p.separated?' · left behind':' · last known'}</strong>
      <span>${pool('HP',p.hp,p.max)}${pool('MP',p.mp,p.maxMp)}${pool('STA',p.sta,p.maxSta)}</span></button>`).join('')}`;
}
const layouts=new WeakMap();
export function tableau(host,api,m){
    const s=api.state;
    const gather=!s.encounter && !s.pending_combat?.length && arrowsHere(s).length && !adminBlocked(s)
        ? arrowsHere(s).reduce((n,a)=>n+a.qty,0) : 0;
    const people=peopleModel(s,api.content).filter(p=>!p.dead && s.entities[p.id].status!=='expired')
        .sort((a,b)=>Number(b.hostile)-Number(a.hostile));
    const cast=actorLayer(host,['tableau',api.motion,!!m.dead],api.look);
    function standing(a){
        const f=portrait(s,api.chat,a,api.content);
        if(a.kind==='pc' && api.gesture)f.stowed=true;
        const {jointed}=cast.add(f);
        const face=jointed && a.kind!=='pc'?' data-flip':'';
        return `<span data-continuity="${esc(a.id)}"${face}></span>`;
    }
    const actors=[{id:'pc',label:m.name,kind:'pc',role:m.cls},...people.slice(0,4)];
    const layout=`<div class="avs-troupe">${actors.map((a,i)=>`<button data-actor="${i}" ${!i && m.dead?'class="avs-fallen"':''}>${standing(a)}<strong>${esc(a.label)}${a.role && String(a.label).toLowerCase()!==String(a.role).toLowerCase()?`<small>${esc(a.role)}</small>`:''}${a.hostile || a.kind==='creature' && a.actions?.attack ? perception(a.awareness):a.kind==='creature' && !a.dead && !a.band?'<small>No clear target yet</small>':''}</strong></button>`).join('')}</div>
        <div class="avs-interact" role="group" hidden></div><div class="avs-doors"></div>
        <div class="avs-context">${m.dead?`<section class="avs-farewell" aria-label="Campaign over">
            <strong>${esc(m.name)} has fallen</strong>
            <p>Your journey ends here. Open an earlier save in chat or start a new game.</p>
            <button type="button" data-avs-open="character" data-avs-focus="history">Read journal</button>
            <button type="button" data-avs-history>Back to chat</button></section>`:`
        ${people.length?`<button data-avs-open="people">Present · ${people.length}</button>`:''}
        <button data-avs-open="party">Party</button>
        ${gather?`<button data-avs-gather ${api.blocked?'disabled':''}>Gather arrows · ${gather}</button>`:''}
        <button data-avs-open="growth">Growth</button>
        <button data-avs-rest>Rest</button>`}</div>`;
    if(layouts.get(host.firstElementChild)!==layout){
        host.innerHTML=layout;
        layouts.set(host.firstElementChild,layout);
    }else{
        const doors=host.querySelector('.avs-doors');
        doors.replaceChildren();
        doors.hidden=false;
    }
    cast.mount(host,'.avs-troupe [data-continuity]');
    // Narrow columns should compress the drawing against the floor, not float it halfway up.
    for(const svg of host.querySelectorAll('.avs-troupe .avs-rig'))svg.setAttribute('preserveAspectRatio','xMidYMax meet');
    if(m.dead){
        host.querySelector('[data-avs-history]').onclick=api.returnToChat;
        host.querySelectorAll('[data-actor]').forEach((el,i)=>{
            if(i===0)el.onclick=()=>api.open('character');
            else el.disabled=true;
        });
        return;
    }
    breathe(host,api);
    const field=localActions(host,api,people);
    const pickup=host.querySelector('[data-avs-gather]');
    if(pickup)pickup.onclick=()=>api.command('#quiver recover');
    host.querySelector('[data-avs-rest]').onclick=()=>api.hub('rest');
    return bindPeople(host,api,people,field);
}
export function creation(host,api){
    const {state:s,content:c}=api;
    if(s.creation?.step===1)return chooseHero(host,api,startClasses(c,rulesetOf(s)),a=>
        [skillOf(c,a.basic_attack,s)?.name,...(Array.isArray(a.favored)?a.favored:[])].filter(Boolean).join(' · '));
    // U38 (.321): the class's starting styles (src/content.js startStyles, the engine's own reading): the style's kit
    // and its pool; a Skill of two pools stays chosen when the style changes. One style: its pool, as before.
    const styles=startStyles(c,s.creation.class,rulesetOf(s));
    const max=c.start.creation.choose_skills;
    let style=0, inspected=null;
    const selected=new Set();
    function detail(a) {
        return [a.cost?.amount!=null?a.cost.amount+' '+a.cost.resource.toUpperCase():null,a.range?.band,
            a.type_text || a.category,a.range?.area?'Area':null,a.ammo?.qty?a.ammo.qty+(a.ammo.qty>1?' arrows':' arrow'):null].filter(Boolean).join(' · ');
    }
    const gear=x=>[...x.kit.map(id=>c.items.get(id)?.name || id),...Object.entries(x.carry || {}).map(([k,q])=>(c.items.get(k)?.name || k)+' ×'+q)];
    const contains=x=>x.kit.map(id=>c.items.get(id)).filter(it=>it?.slot==='quiver' && it.contains)
        .flatMap(it=>Object.entries(it.contains).map(([k,q])=>q+' '+(c.items.get(k)?.name || k)+(q>1?'s':'')+' in the quiver'));
    host.innerHTML=`<div class="avs-create" data-avs-styles="${styles.length}"><h2>${styles.length>1?'Choose your style and '+max+' Skills':'Choose '+max+' Skills'}</h2>
      ${styles.length>1?`<section class="avs-styles" role="radiogroup" aria-label="Starting style">${styles.map((x,i)=>`<button type="button" role="radio" data-style="${i}" aria-checked="false">
        <strong>${esc(x.name)}</strong><small>${esc(x.text || '')}</small></button>`).join('')}</section>`:''}
      <p class="avs-kit" data-avs-kit></p>
      <div data-avs-pool></div>
      <p class="avs-technique" aria-live="polite"></p>
      <button disabled type="button" data-begin>Send selection</button></div>`;
    const submit=host.querySelector('[data-begin]');
    const pool=host.querySelector('[data-avs-pool]');
    const kit=host.querySelector('[data-avs-kit]');
    const ids=()=>styles[style].pool;
    function paint(){
        host.querySelectorAll('[data-style]').forEach((b,i)=>b.setAttribute('aria-checked',String(i===style)));
        kit.textContent='Starter gear: '+[...gear(styles[style]),...contains(styles[style])].join(' · ');
        const current=skillOf(c,inspected || ids()[0],s);
        const slot=combatSlot({kind:current.attack?'attack':'skill',skill:current.id},c,s);
        host.querySelector('.avs-technique').textContent=slot.toUpperCase()+' · '+skillSummary(current).replaceAll(' | ',' · ');
        pool.innerHTML=ids().map(id=>{
            const a=skillOf(c,id,s);
            return `<button type="button" data-start="${esc(id)}" aria-pressed="${selected.has(id)}"><strong>${esc(a.name)}</strong>
            <small>${esc(detail(a))}</small></button>`;
        }).join('');
        pool.querySelectorAll('[data-start]').forEach(b=>b.onclick=()=>{
            const id=b.dataset.start;
            inspected=id;
            if(selected.has(id))selected.delete(id);
            else if(selected.size<max)selected.add(id);
            else api.notify('Unpin a highlighted skill first.');
            paint();
        });
        submit.disabled=api.blocked || selected.size!==max;
    }
    host.querySelectorAll('[data-style]').forEach(b=>b.onclick=()=>{
        style=Number(b.dataset.style); inspected=null;
        for(const id of [...selected]) if(!ids().includes(id))selected.delete(id);
        paint();
    });
    paint();
    submit.onclick=e=>{
        if(e.detail>1 || selected.size!==max)return;
        const names=[...selected].map(id=>skillOf(c,id,s).name).join(' + ');
        api.command(styles.length>1 ? styles[style].name+': '+names : names);
    };
}
