import {perception} from './awareness.js';
import { chooseHero } from './look-panel.js';
import { actorLayer } from './actor-layer.js';
import { portrait } from './portraits.js';
import { breathe } from './continuity.js';
import { esc } from '../view/components.js';
import { peopleModel } from '../model/people.js';
import { bindPeople, localActions } from './encounters.js';
import { rulesetOf, startClasses, starterPool, skillOf } from '../../content.js';
import { icon } from './figures.js';
import { gearSummary } from './rewards-model.js';

export const titles={atlas:'Atlas',quests:'Aufträge',character:'Charakter',spellbook:'Spellbook',inventory:'Inventar',people:'Personen',trade:'Handel',chronicle:'Archiv',fight:'Kampf',party:'Gruppe',growth:'Entwicklung',options:'Bühnenbild'};
export const nav=(keys)=>keys.map(k=>{
    const label=k==='chronicle'?'Archiv · Erzählungen und Wissen':titles[k];
    return `<button type="button" data-avs-open="${k}" title="${label}" aria-label="${label}">${icon(k)}<span>${titles[k]}</span></button>`;
}).join('');
export function pools(m, state, content) {
    if(!m || m.creation)return '';
    const meter=(key,p)=>`<span class="avs-pool" data-pool="${key}"><span>${key}</span><i><b style="width:${Math.max(0,Math.min(100,100*p.v/p.max))||0}%"></b></i>${p.v}/${p.max}</span>`;
    const pool=(k,v,max)=>`<span>${k} ${v??'–'}/${max??'–'}</span>`;
    const kit = gearSummary(state, content);
    const gear = kit.length ? `<div class="avr-kit">${kit.map(g =>
        `<button type="button" data-avs-open="inventory" data-avs-focus="${esc(g.slot)}" title="${esc([g.name, g.effects].filter(Boolean).join(' · '))}"><i class="avr-art avr-${g.icon}" aria-hidden="true"></i>
            <span><span>${esc(g.name)}</span><b>${esc(g.effects)}</b></span></button>`).join('')}</div>` : '';
    const badge = (count, label, focus) => count ? `<button type="button" data-avs-open="character" data-avs-focus="${focus}"><b>${esc(count)}</b> ${label}</button>` : '';
    const growth = m.offers || m.freePoints ? `<span class="avr-badges">
        ${badge(m.freePoints, m.freePoints === 1 ? 'Punkt' : 'Punkte', 'points')}
        ${badge(m.offers, m.offers === 1 ? 'Angebot' : 'Angebote', 'offers')}</span>` : '';
    return `<button class="avs-char" data-avs-open="character"><strong>${esc(m.name)} · ${m.level}</strong><span>${esc(m.cls)} · ${esc(m.coin)}</span></button>
      <button class="avs-meters" data-avs-open="growth" aria-label="Werte und Entwicklung">
      ${meter('HP',m.hp)}${meter('MP',m.mp)}${meter('STA',m.sta)}${meter('XP',m.xp)}
      </button>${growth}${gear}
      ${m.party.map(p=>`<button data-avs-open="party" class="avs-companion"><strong>${esc(p.label)}${p.here?'':' · zuletzt bekannt'}</strong>
      <span>${pool('HP',p.hp,p.max)}${pool('MP',p.mp,p.maxMp)}${pool('STA',p.sta,p.maxSta)}</span></button>`).join('')}`;
}
const layouts=new WeakMap();
export function tableau(host,api,m){
    const s=api.state;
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
    const layout=`<div class="avs-troupe">${actors.map((a,i)=>`<button data-actor="${i}" ${!i && m.dead?'class="avs-fallen"':''}>${standing(a)}<strong>${esc(a.label)}${a.role && String(a.label).toLowerCase()!==String(a.role).toLowerCase()?`<small>${esc(a.role)}</small>`:''}${a.hostile || a.kind==='creature' && a.actions?.attack ? perception(a.awareness):''}</strong></button>`).join('')}</div>
        <div class="avs-interact" role="group" hidden></div><div class="avs-doors"></div>
        <div class="avs-context">${m.dead?`<section class="avs-farewell" aria-label="Kampagnenende">
            <strong>${esc(m.name)} ist gefallen</strong>
            <p>Die Reise ist zu Ende. Im Chat kannst du einen früheren Stand öffnen oder ein neues Spiel beginnen.</p>
            <button type="button" data-avs-open="character" data-avs-focus="history">Chronik lesen</button>
            <button type="button" data-avs-history>Zum ST-Chat</button></section>`:`
        ${people.length?`<button data-avs-open="people">Anwesend · ${people.length}</button>`:''}
        <button data-avs-open="party">Gruppe</button><button data-avs-open="growth">Entwicklung</button>
        <button data-avs-rest>Rasten</button>`}</div>`;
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
    localActions(host,api,people);
    host.querySelector('[data-avs-rest]').onclick=()=>api.hub('rest');
    return bindPeople(host,api,people);
}
export function creation(host,api){
    const {state:s,content:c}=api;
    if(s.creation?.step===1)return chooseHero(host,api,startClasses(c,rulesetOf(s)),a=>
        [skillOf(c,a.basic_attack,s)?.name,...(Array.isArray(a.favored)?a.favored:[])].filter(Boolean).join(' · '));
    const choices=starterPool(c,s.creation.class,s).map(id=>skillOf(c,id,s));
    const max=c.start.creation.choose_skills;
    const selected=new Set();
    function detail(a) {
        return [a.cost?.amount!=null?a.cost.amount+' '+a.cost.resource.toUpperCase():null,a.range?.band,
            a.type_text || a.category,a.range?.area?'Fläche':null].filter(Boolean).join(' · ');
    }
    host.innerHTML=`<div class="avs-create"><h2>Wähle ${max} Fähigkeiten</h2>
      <div>${choices.map((a,i)=>`<button data-start="${i}" aria-pressed="false"><strong>${esc(a.name)}</strong>
      <small>${esc(detail(a))}</small></button>`).join('')}</div>
      <button disabled type="button" data-begin>Auswahl senden</button></div>`;
    const submit=host.querySelector('[data-begin]');
    const buttons=host.querySelectorAll('[data-start]');
    buttons.forEach((b,i)=>b.onclick=()=>{
        if(selected.has(i))selected.delete(i);
        else if(selected.size<max)selected.add(i);
        else api.notify('Löse zuerst eine der markierten Fähigkeiten.');
        buttons.forEach((e,j)=>e.setAttribute('aria-pressed',String(selected.has(j))));
        submit.disabled=api.blocked || selected.size!==max;
    });
    submit.onclick=e=>{if(e.detail<=1 && selected.size===max)api.command([...selected].map(i=>choices[i].name).join(' + '));};
}
