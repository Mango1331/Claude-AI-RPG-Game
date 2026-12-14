import { esc } from '../view/components.js';
import { knownHandle, visiblePeople, knownRole } from '../model/visibility.js';
import { rulesetOf, startClasses, starterPool, skillOf } from '../../content.js';
import { statusOf } from '../../knowledge.js';
import { icon } from './figures.js';
import { gearSummary } from './rewards-model.js';

export const titles={atlas:'Atlas',quests:'Aufträge',character:'Charakter',inventory:'Inventar',people:'Personen',trade:'Handel',chronicle:'Chronik',fight:'Kampf',party:'Gruppe',growth:'Entwicklung',options:'Bühnenbild'};
export const nav=(keys)=>keys.map(k=>`<button type="button" data-avs-open="${k}" title="${titles[k]}" aria-label="${titles[k]}">${icon(k)}<span>${titles[k]}</span></button>`).join('');
export function pools(m, state, content) {
    if(!m || m.creation)return '';
    const meter=(key,p)=>`<span class="avs-pool" data-pool="${key}"><span>${key}</span><i><b style="width:${Math.max(0,Math.min(100,100*p.v/p.max))||0}%"></b></i>${p.v}/${p.max}</span>`;
    const pool=(k,v,max)=>`<span>${k} ${v??'–'}/${max??'–'}</span>`;
    const kit = gearSummary(state, content);
    const gear = kit.length ? `<button type="button" class="avr-kit" data-avs-open="inventory" data-avs-focus="worn">${kit.map(g =>
        `<span title="${esc([g.name, g.effects].filter(Boolean).join(' · '))}"><i class="avr-art avr-${g.icon}" aria-hidden="true"></i>
            <span><span>${esc(g.name)}</span><b>${esc(g.effects)}</b></span></span>`).join('')}</button>` : '';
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
export function tableau(host,api,m){
    const s=api.state;
    const people=visiblePeople(s).filter(id=>statusOf(s,id)!=='dead' && s.entities[id].status!=='expired');
    const actors=[{id:'pc',label:m.name,kind:'pc',role:m.cls},...people.slice(0,4).map(id=>({
        id,label:knownHandle(s,api.content,id),kind:s.entities[id].kind,role:knownRole(s,id)}))];
    host.innerHTML=`<div class="avs-troupe">${actors.map((a,i)=>`<button data-actor="${i}" ${!i && m.dead?'class="avs-fallen"':''}><span>${api.art(a)}</span><strong>${esc(a.label)}${a.role && String(a.label).toLowerCase()!==String(a.role).toLowerCase()?`<small>${esc(a.role)}</small>`:''}</strong></button>`).join('')}</div>
        <div class="avs-context">${m.dead?'<strong>Gefallen · Verlauf in ST prüfen</strong>':''}
        ${people.length?`<button data-avs-open="people">Anwesend · ${people.length}</button>`:''}
        <button data-avs-open="party">Gruppe</button><button data-avs-open="growth">Entwicklung</button>
        <button data-avs-rest>Rasten</button></div>`;
    host.querySelectorAll('[data-actor]').forEach((el,i)=>el.onclick=()=>i?api.open('people',actors[i].id):api.open('character'));
    host.querySelector('[data-avs-rest]').onclick=()=>api.hub('rest');
}
export function creation(host,api){
    const {state:s,content:c}=api;
    const first=s.creation?.step===1;
    const choices=first?startClasses(c,rulesetOf(s)):starterPool(c,s.creation.class,s).map(id=>skillOf(c,id,s));
    const max=first?1:c.start.creation.choose_skills;
    const selected=new Set();
    function detail(a) {
        if(first)return [skillOf(c,a.basic_attack,s)?.name,...(Array.isArray(a.favored)?a.favored:[])].filter(Boolean).join(' · ');
        return [a.cost?.amount!=null?a.cost.amount+' '+a.cost.resource.toUpperCase():null,a.range?.band,
            a.type_text || a.category,a.range?.area?'Fläche':null].filter(Boolean).join(' · ');
    }
    host.innerHTML=`<div class="avs-create"><h2>${first?'Wähle deine Klasse':'Wähle '+max+' Fähigkeiten'}</h2>
      <div>${choices.map((a,i)=>`<button data-start="${i}" aria-pressed="false">${first?`<span>${api.art({label:a.name})}</span>`:''}<strong>${esc(a.name)}</strong>
      <small>${esc(detail(a))}</small></button>`).join('')}</div>
      <button disabled type="button" data-begin>Auswahl senden</button></div>`;
    const submit=host.querySelector('[data-begin]');
    const buttons=host.querySelectorAll('[data-start]');
    buttons.forEach((b,i)=>b.onclick=()=>{
        if(selected.has(i))selected.delete(i);
        else if(first){selected.clear();selected.add(i);}
        else if(selected.size<max)selected.add(i);
        else api.notify('Löse zuerst eine der markierten Fähigkeiten.');
        buttons.forEach((e,j)=>e.setAttribute('aria-pressed',String(selected.has(j))));
        submit.disabled=api.blocked || selected.size!==max;
    });
    submit.onclick=e=>{if(e.detail<=1 && selected.size===max)api.command([...selected].map(i=>choices[i].name).join(' + '));};
}
