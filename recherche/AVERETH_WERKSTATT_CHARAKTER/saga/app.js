import {rig,playRig} from 'engine/ui/stage/rig.js';
import {deriveCharacter,rawPower,rawPowerText} from 'engine/derived.js';
import {effectValue} from 'engine/skills.js';
import {effectiveStats} from 'engine/passives.js';
import {icon,art} from '../quelle/zeichen.js';
import {scales} from '../quelle/sternbild.js';
import {heavens} from './sterne.js';
import {scribe} from './buch.js';
import {animate,pause,stop} from '../quelle/vorschau.js';

const $=q=>document.querySelector(q);
const {rules,ranks,states}=JSON.parse($('#data').textContent);
const content={rules:{...rules,ranks}};
const panels=[['hero','Charakter'],['book','Fähigkeiten'],['bag','Inventar'],['history','Werdegang'],['tree','Bühne']];
const slotText={weapon:'Waffe',armor:'Rüstung',offhand:'Nebenhand',clothing:'Kleidung'};
const vals={atk:'ATK',matk:'MATK',def:'DEF',mdef:'MDEF',maxHp:'Max. HP',maxMp:'Max. MP',maxSta:'Max. STA',init:'Initiative'};
const qual={crude:'Grob',common:'Gewöhnlich',fine:'Fein',superior:'Überlegen',exceptional:'Exzellent'};
const ranges={ENGAGED:'Kontakt',SHORT:'Kurz',MEDIUM:'Mittel',LONG:'Lang'};
const $lab=$('#lab'),dialog=$('#detail');
const escape=v=>String(v??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const de=n=>Number(n).toLocaleString('de-DE',{maximumFractionDigits:3});
const action=(a,b,cls='',attrs='')=>`<button type="button" class="${cls}" data-a="${a}" ${attrs}>${b}</button>`;
const hint=s=>`title="${escape(s)}" aria-label="${escape(s)}"`;
const disable=b=>b?'disabled':'';
const pressed=b=>'aria-pressed="'+!!b+'"';
const pair=(a,b)=>`<div class="pair"><span>${a}</span><strong>${b}</strong></div>`;
const delta=(before,after)=>after==null||before===after?'':` <b class="change ${after<before?'loss':''}">${after>before?'+':''}${de(after-before)}</b>`;
const meter=(v,max,kind='')=>`<span class="meter ${kind}"><i style="width:${Math.max(0,Math.min(v/max,1))*100}%"></i></span>`;
const options=(o,v)=>Object.entries(o).map(([k,t])=>`<option value="${k}" ${k===v?'selected':''}>${escape(t)}</option>`).join('');
const select=(key,o,v,t)=>`<select data-select="${key}" ${hint(t)}>${options(o,v)}</select>`;
const sig=(title,body='')=>`<div class="eyebrow">${title}</div>${body}`;
const focusArt=s=>s.name.match(/Lance/)?'lance':s.name.includes('Ember')?'flame':s.name==='Twin Needles'?'knife':
    s.name==='Deflect'?'shield':s.name==='Cleave'?'axe':s.name==='Long Lunge'?'spear':s.name==='Razor Cut'?'knife':
    s.motion?.shape==='wave'?'wave':s.name.includes('Ward')||s.name==='Storm Shell'?'ward':s.name==='Blink'?'blink':s.attack?.damage_type==='physical'?'sword':'spark';
const badge=(s,size)=>art(focusArt(s),size,s.name.includes('Frost')||s.name.includes('Rimed')?193:
    s.name==='Arcane Wave'?255:s.name==='Arcane Ward'?220:s.name==='Arcane Bolt'?208:s.name==='Focused Ward'?37:s.name==='Storm Shell'?281:undefined);
const thing=(s,fig)=>{
    const f=s.on?.figure||fig;
    if(s.slot==='offhand')return 'shield';
    if(s.slot==='weapon')return f?.weapon||'sword';
    if(s.slot==='armor')return f?.armor||'light';
    if(s.slot==='clothing')return 'cloth';
    return s.category==='Trophäen'?'prize':s.category==='Dokumente'?'paper':s.name.match(/Dust|Stone/i)?'gem':
        s.category==='Material'?'bone':'pack';
};
const quality=x=>x?.quality?qual[x.quality]||x.quality:'ohne Angabe';
const grade=x=>[x?.rank?'Rang '+x.rank:null,x?.quality?quality(x):null].filter(Boolean).join(' · ');
const part=(x,n=46)=>art(thing(x,state.avatar),n);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const book=scribe({action,escape,hint,pressed,select,search,modal,rig,badge,part});
let reading=[],tab=3,state,paused=reduce,draft='',slot='',sort='',category='',rank='',qualityPick='',query='',
    bagView='',source='',skillKind='',skillSearch='',known,pin,preview,plan={},pick,asWorn=false;
function resetBag(){
    category=rank=qualityPick=query=slot=source='';
}
function load(id){
    state=states.find(x=>x.id===id)||states[4];
    book.init(state);
    plan={};resetBag();draft='';sort=skillKind=skillSearch='';
    pin=null;known=state.skills.find(s=>s.id==='mage.arcane_wave')||state.skills[1];
    pick=state.pack.find(i=>i.sample)||state.pack.findLast(i=>i.on)||state.pack[0];
    asWorn=false;
}
const spent=()=>Object.values(plan).reduce((a,b)=>a+b,0);
function trial(picks=plan){
    const h=state.thin;
    const test=structuredClone(h);
    for(const [k,v] of Object.entries(picks))test.stats[k]+=v;
    return {now:deriveCharacter(test,content),attrs:effectiveStats(test,content)};
}
function bar(){
    const statesById=Object.fromEntries(states.map(a=>[a.id,a.title+(a.id==='mira'?' · Test':' · Stufe '+a.pc.level+(a.label.startsWith('Test')?' · Test':''))]));
    return `<header><div class="logo">${icon('crest',35)}<div>Avereth<small>Heldenatelier</small></div></div>
        ${tabs()}
        <div class="choose">${select('state',statesById,state.id,'Beispielstand wählen')}
        ${action('motion',icon(paused?'play':'pause'),'',hint(paused?'Animation einschalten':'Animation anhalten'))}
        ${action('help',icon('help'),'',hint('Was kann ich ausprobieren?'))}</div></header>`;
}
function tabs(){
    return `<nav aria-label="Held">${[4,0,1,2,3].map(i=>{const [k,t]=panels[i];return action('tab:'+i,icon(k,19)+t+(i===3&&state.offers.length?'<em>'+state.offers.length+'</em>':''),'',pressed(i===tab))}).join('')}</nav>`;
}
function pools(){
    return `<div class="pools">${['hp','mp','sta','xp'].map((k,i)=>{
        const {v,max}=state.pc[k];
        return `<div>${icon(['VIT','INT','AGI','xp'][i],15)}<span>${k.toUpperCase()}</span>${meter(v,max,k)}<b>${v} / ${max}</b></div>`;
    }).join('')}</div>`;
}
function slots(){
    return `<div class="slots">${Object.entries(slotText).map(([k,t])=>{
        const w=state.worn.find(w=>w.slot===k);
        const item=preview&&pick?.slot===k?(pick.on?pick:null):w;
        return action('slot:'+k,(item?part(item):icon('shield',26))+`<small>${t}</small>`,'socket',hint(t+' · '+(item?.name||'Leer'))+' '+pressed(preview&&k===pick?.slot));
    }).join('')}</div>`;
}
function halo(){
    const ticks=Array.from({length:48},(_,i)=>`<path transform="rotate(${i*7.5} 150 150)" d="M150 8V${i%4?13:19}"/>`).join('');
    return `<svg class="halo" viewBox="0 0 300 300" aria-hidden="true" fill="none" stroke="currentColor">
      <circle cx="150" cy="150" r="141"/><circle cx="150" cy="150" r="134" stroke-dasharray="2 6"/>
      <circle cx="150" cy="150" r="119"/><path d="M150 14L267 218H33ZM150 286L267 82H33Z" opacity=".58"/>
      ${ticks}<path d="M150 1L156 15 150 29 144 15Z" fill="currentColor"/></svg>`;
}
function stage(){
    const {pc,avatar,label}=state;
    const figure=preview?.figure||avatar;
    const spell=tab===1;
    const multi=spell&&known.range?.area;
    const practice=spell&&known.attack,melee=practice&&known.range?.band==='ENGAGED';
    return `<aside class="stage">
    <div class="vista ${spell?'demo':''} ${melee?'near':''} ${practice?'aim':''}">
        <div class="back"></div>${halo()}<div class="orbit"></div>
        <div class="motes">${Array.from({length:22},(_,i)=>`<i style="left:${(i*67+11)%100}%;top:${(i*37+7)%96}%;animation-delay:-${i*.39}s"></i>`).join('')}</div>
        <div class="actor">${rig(figure)}</div>
        <span class="mark ${multi?'multi':''}" aria-hidden="true">${multi?'<i></i>':''}${practice?icon('star',36):''}</span><canvas aria-hidden="true"></canvas>
        <div class="identity">${sig(`${label}　·　Stufe ${pc.level}`)}
        <h1>${pc.name}</h1>
        <div class="class">${escape(pc.cls)}</div><div class="ranks"><span>Macht ${pc.power}</span>${icon('star',11)}<span>Gilde ${pc.guild||'–'}</span></div></div>
        ${spell?'':tab===4?shortcuts():slots()}
        <div class="stageLabel">${spell?action('play',icon('reset',16)+' Übungsbild · '+escape(known.name),'playback'):
        preview?action('wear',icon('swap',16)+' Anprobe · Original zeigen','playback glow'):
        tab===2&&pick?.on?action('wear','Anprobe zeigen','playback'):''}</div>
    </div>
    ${spell?library():pools()}
    ${tab===4?`<div class="belt">${state.skills.map((s,i)=>action('skill:'+i,badge(s,39)+(i<9?'<small>'+(i+1)+'</small>':''),'',hint(s.name)+' '+pressed(known===s&&tab===1))).join('')}</div>`:''}</aside>`;
}
function shortcuts(){
    return `<div class="quick">
      ${action('tab:0',icon('hero',25)+'<span>Charakter<small>'+escape(state.pc.cls)+'</small></span>')}
      ${action('zodiac',icon('star',25)+'<span>Sternbild<small>'+state.skills.length+' Künste</small></span>')}
      ${action('tab:2',icon('bag',25)+'<span>Inventar<small>'+state.pack.length+' Positionen</small></span>')}
      ${action('tab:3',icon('history',25)+'<span>Werdegang<small>'+escape(book.title())+'</small></span>')}
    </div>`;
}
function heading(name,extra=''){
    return `<div class="heading"><h2>${name}</h2>${extra}</div>`;
}
function power(s,vals,attrs){
    if(s.attack)return rawPower(s,attrs,vals);
    const effect=s.effects?.find(e=>e.kind==='barrier'&&e.stat);
    if(effect)return effectValue(content,effect,attrs,s.prof,2);
}
function influence(values,attrs=state.effective){
    const changed=state.skills.flatMap((s,i)=>{
        const a=power(s,state.values,state.effective),b=power(s,values,attrs);
        if(a==null||a===b)return [];
        return [action('skill:'+i,`${badge(s,30)}<span>${escape(s.name)}<small>${s.attack?'Rohkraft':'Barriere'}</small></span><b class="${b<a?'weaker':'stronger'}">${de(a)} → ${de(b)}</b>`,'impact')];
    });
    return changed.length?`<div class="links">${changed.join('')}</div>`:'';
}
function effectLine(s){
    const w=power(s,state.values,state.effective);
    if(s.attack){
        const aim=s.range?.area==='target_band'?'Gegner im gewählten Band':s.range?.area?'Gegner in Kontakt':'Ein Ziel';
        return `${aim} · ${s.attack.damage_type==='magical'?'magisch':'physisch'}${s.strikes>1?' · '+s.strikes+' Treffer':''}${s.range?.extra_band?' · ein zusätzliches Band Bewegung möglich, endet in Kontakt':''}.`;
    }
    if(w!=null)return 'Barriere mit '+de(w)+' HP bis zum nächsten eigenen Zug oder bis sie bricht.';
    if(s.name==='Blink')return 'Um bis zu ein Band an eine sichtbare freie Stelle versetzen.';
    const guard=s.effects?.find(e=>e.kind==='incoming_damage_reduction');
    if(guard)return 'Eingehender Schaden bis zum nächsten eigenen Zug −'+de(guard.pct)+' %.';
    return escape(s.effect_text);
}
function valuesGrid(now){
    return `<div class="values">${Object.entries(vals).map(([k,t])=>action('value:'+k,
        `<span>${t}</span><strong>${now[k]}${delta(state.values[k],now[k])}</strong>`,'',hint(t+' aufschlüsseln'))).join('')}</div>`;
}
function character(){
    const {pc,attributes,thin}=state;
    const {now,attrs}=trial(),left=pc.freePoints-spent();
    const rows=attributes.map(({key:k,label,value})=>{
        const extra=state.effective[k]-value;
        const btn=(b,t)=>action((b?'inc:':'dec:')+k,b?'+':'−','step',disable(b?!left:!plan[k])+' '+hint(label+' '+t));
        return `<div class="attr ${plan[k]?'active':''}">${icon(k,24)}
          <div class="attrName">${label}<small>${k}${extra?' · '+value+' + '+extra+' passiv':''}</small></div>
          ${pc.freePoints?btn(false,'verringern'):''}<strong>${attrs[k]}</strong>${pc.freePoints?btn(true,'erhöhen'):''}</div>`;
    }).join('');
    const tags=Object.values(thin.passives||{});
    const upgrades=thin.evolution?`<div class="feature">${badge({name:'Arcane Ward'},38)}
        <span>${escape(thin.evolution.name)}<small>Klassenmerkmal · ${thin.evolution.id==='class.e.arcane'?'MATK +8 · Arkane MP-Kosten −8 %':escape(thin.evolution.description)}</small></span></div>`:'';
    return `<div class="growth">${heading('Eigenschaften',pc.freePoints?`<span class="pill" aria-live="polite">${icon('xp',14)} ${left} / ${pc.freePoints} frei</span>`:'')}
        <div class="attrs">${rows}</div>
        ${pc.freePoints?`<div class="row assign">${action('clearPoints',icon('reset',15)+' Zurück','link',disable(!spent()))}<small>${spent()?'Entwurf · keine Auffüllung':'Mit + einen Punkt erproben'}</small>${action('assign','Entwurf prüfen '+icon('arrow',15),'gold',disable(!spent()))}</div>`:''}</div>
        <div class="battle">${heading('Kampfwerte',action('zodiac',icon('star',15)+' Sternbild','link')+action('value:matk','Herkunft '+icon('help',15),'link'))}
        ${valuesGrid(now)}
        ${spent()?influence(now,attrs):''}</div>
        <div class="talents">${heading('Prägungen',`<small>Passiv ${tags.length} / ${state.slots}</small>`)}
        ${upgrades}
        <div class="passives">${tags.map((x,i)=>action('passive:'+i,art(['wave','flame','spark'][i],32)+escape(x.name))).join('')}</div>
        ${!tags.length?'<p>Keine passiven Fähigkeiten belegt.</p>':''}
        ${state.offers.length?action('tab:3','Offene Entscheidungen '+icon('arrow'),'gold'):''}
        </div>`;
}
const group=s=>s.attack?'Angriff':s.name==='Blink'?'Bewegung':'Schutz';
const price=s=>s.paid?s.paid+' '+s.cost.resource.toUpperCase():'Kostenfrei';
const range=s=>ranges[s.range?.band]||'Selbst';
const origin=s=>s.was?'Evolution':s.origin==='stone'?'Fähigkeitsstein':s.origin==='self_development'?'Eigenentwicklung':s.basic?'Basis':'Klassenkunst';
const trail=s=>`<div class="trail">${[1,2,3,4,5].map(i=>`<span class="${i<=s.prof?'earned':''}">P${i}</span>`).join('')}</div>
    ${s.prof===5?'<strong>Gemeistert · P5</strong>':`<div class="row">${meter(s.pp,s.need,'pp')}<small>${s.pp} / ${s.need} PP</small></div>`}`;
function skillDetail(s,full=false){
    const val=power(s,state.values,state.effective);
    const prof=rules.proficiency.levels[s.prof];
    const powerUp=Math.round((prof.power-1)*100);
    return `<section class="skillDetail">
        <div class="cardTop">${badge(s,full?64:50)}
        <div>${sig(`${s.example?'Test · ':''}${origin(s)} · ${s.rank} · C${s.complexity||1}`)}
        <h3>${escape(s.name)}</h3></div></div>
        <div class="fractions">${pair('Kosten',price(s))}${pair('Reichweite',range(s))}${pair(s.attack?'Rohkraft':val?'Barriere':'Bereich',val==null?group(s):de(val))}</div>
        <p>${effectLine(s)}</p>
        ${trail(s)}
        ${s.was?`<div class="lineage">${escape(s.was)}　→　${escape(s.name)}</div>`:''}
        ${full?`<hr>${s.attack?`<details class="math"><summary>Rohkraft je Treffer · Berechnung</summary><p>${escape(rawPowerText(s,state.effective,state.values))}</p>
          <small>Vor Übungsfaktor, Abwehr und weiteren Kampfeinflüssen.</small></details>`:''}
          ${s.range?.area?'<p>Die Ringe stehen für eine Gruppe. '+(s.range.area==='target_band'?'Nur das gewählte Band zählt, nach der Bewegung.':'Die Betroffenen müssen in Kontakt mit der Figur sein.')+' Unbeteiligte bleiben verschont.</p>':''}
          <p>${escape(s.tags.join(' · '))}${s.aspects?.length?' · '+escape(s.aspects.join(' · ')):''}</p>
          <p>${s.cost?.amount?'Grundkosten '+s.cost.amount+' '+s.cost.resource.toUpperCase()+' · effektiv '+price(s)+'. ':''}
          ${s.prof>1?'P'+s.prof+' · Kostenfaktor −'+de((1-prof.cost)*100)+' % · '+(s.attack?'Kraft +'+powerUp:'Effektfaktor +'+Math.round((prof.effect-1)*100))+' %.':''}</p>
          <h4>Spuren dieser Kunst</h4>
          ${s.history.length?s.history.map(h=>pair('M'+h.n,escape(h.title))).join(''):'<p>Keine einzelnen Fortschrittsbelege in dieser Probe.</p>'}
          <p>${state.training.includes(s.id)?'Im Spiel als Trainingsziel verfügbar. ':''}PP hängen vom qualifizierenden Einsatz ab. P5 allein verspricht keine Evolution.</p>`:''}
        </section>`;
}
function visibleSkills(){
    return state.skills.filter(s=>(!skillKind||group(s)===skillKind||skillKind==='Organisch'&&s.dynamic)&&
        [s.name,origin(s),...s.tags,...s.aspects||[]].join(' ').toLowerCase().includes(skillSearch.toLowerCase()));
    }
function library(){
    const available=visibleSkills();
    const menu=available.map(s=>action('skill:'+state.skills.indexOf(s),`${badge(s,42)}<span>${escape(s.name)}<small>${price(s)} · P${s.prof}${s.example?' · Test':''}</small></span>`,
        'skillItem',pressed(s===known))).join('');
    return `<div class="library">${heading('Künste',action('zodiac',icon('star',15)+' Sternbild','outline'))}
    <div class="filters">${search('skill',skillSearch,'Name oder Aspekt')}
    ${select('kind',{'':'Alle Künste',Angriff:'Angriff',Schutz:'Schutz',Bewegung:'Bewegung',Organisch:'Organisch'},skillKind,'Art der Fähigkeit')}</div>
    <div class="techs scroll" data-scroll="techs">${menu||empty('skillReset')}</div></div>
    `;
}
function skills(){
    return `<div class="examine">
    ${heading('Studienblatt',action('pin',icon('swap')+(pin?'Lösen':'Vergleichen'),'outline',pressed(!!pin)))}
    ${!visibleSkills().length?'<small>Letzte Auswahl vor der Suche</small>':''}
    ${skillDetail(known,!pin)}
    ${pin?(pin===known?'<p class="guide">Zweite Kunst aus der Liste wählen.</p>':`<div class="versus">${sig('Gemerkte Kunst')}${skillDetail(pin)}</div>`):''}
    </div>`;
}
function search(k,v,text){
    return `<label class="find">${icon('search',16)}<input type="search" autocomplete="off" aria-label="${text}" placeholder="${text}" data-search="${k}" value="${escape(v)}"></label>`;
}
const empty=key=>`<div class="empty">Kein Treffer. ${action(key,'Filter löschen','link')}</div>`;
function matches(){
    const term=query.trim().toLowerCase();
    const set=state.pack.filter(x=>(!category||x.category===category)&&(!slot||x.slot===slot)&&(!rank||x.rank===rank)&&
        (!qualityPick||x.quality===qualityPick)&&(!source||x.source===source)&&
        (!term||[x.name,x.category,slotText[x.slot],x.source,x.family,quality(x),x.quality].join(' ').toLowerCase().includes(term)));
    const gradeOrder=x=>Object.keys(qual).indexOf(x.quality);
    if(sort==='name')set.sort((a,b)=>a.name.localeCompare(b.name,'de'));
    if(sort==='quality')set.sort((a,b)=>gradeOrder(b)-gradeOrder(a));
    if(sort==='count')set.sort((a,b)=>b.units-a.units);
    if(sort==='new')set.sort((a,b)=>(b.turn||0)-(a.turn||0));
    if(sort==='matk'||sort==='atk')set.sort((a,b)=>(b.on?.values[sort]??-1)-(a.on?.values[sort]??-1));
    return set;
}
const itemInfo=x=>[slotText[x.slot]||x.category,grade(x)].filter(Boolean).join(' · ');
const resultLabel=x=>x.on&&['atk','matk'].includes(sort)?sort.toUpperCase()+' '+x.on.values[sort]:'';
function seals(x) {
    return `<span class="rankSeal">${icon('crest',15)} Rang ${escape(x.rank||'–')}</span><span class="qualitySeal">${icon('INT',14)} Qualität · ${escape(quality(x))}</span>`;
}
function inspectItem(){
    if(!pick)return `<div class="empty">${slot&&!state.worn.some(w=>w.slot===slot)?slotText[slot]+' · Platz leer.':'Kein Gegenstand ausgewählt.'}</div>`;
    const worn=state.worn.includes(pick),other=state.worn.find(w=>w.slot===pick.slot);
    const change=worn?pick.off:pick.on;
    const desc=`<div class="cardTop">${part(pick,52)}<div><div class="kindLine">${worn?'Getragen · ':''}${escape(slotText[pick.slot]||pick.category)}${pick.slot||pick.rank||pick.quality?seals(pick):''}</div>
        <h3>${escape(pick.name)}</h3></div>${book.mark(pick.anchor)}</div>`;
    const tagline=[pick.source,pick.turn?'Zug '+pick.turn:null,pick.quest?'Auftragsbezug':null].filter(Boolean).join(' · ');
    if(!change)return `<div class="inspect">${desc}<p>${[tagline,pick.units+' im Gepäck'].filter(Boolean).join(' · ')}</p>
        ${pick.source==='Sonderbeute'?action('loot','Fund ansehen '+icon('star'),'outline'):''}</div>`;
    const before=state.values,after=change.values;
    return `<div class="inspect">
        ${desc}
        <p class="swapline">${tagline?tagline+'　·　':''}${worn?'Ablegeprobe':other?'Ersetzt '+escape(other.name):'Freier Platz'}</p>
        <div class="deltas" aria-live="polite">${['atk','matk','def','mdef'].map(k=>`<div class="${before[k]!==after[k]?'different':''}"><small>${vals[k]}</small>
            <b>${before[k]} → ${after[k]}</b>${delta(before[k],after[k])}</div>`).join('')}</div>
        <div class="row actions">${action('wear',icon('swap',16)+(asWorn?(worn?'Ohne zeigen':'Anprobe'):'Original'),'outline',pressed(!asWorn))}
        ${action('check',worn?'Ablegen prüfen':'Wechsel prüfen','gold')}</div>
        </div>`;
}
function bag(){
    const mode=bagView||'grid',items=matches();
    const groups=['Ausrüstung','Material','Trophäen','Lernen','Verbrauch','Dokumente','Sonstiges'].filter(g=>state.pack.some(x=>x.category===g));
    const showSlots=category==='Ausrüstung'||slot;
    const labels=Object.fromEntries(groups.map(g=>[g,g]));
    const allSources=[...new Set(state.pack.map(x=>x.source).filter(Boolean))];
    return `<div class="inventory">
        ${heading('Gepäck',`<div class="row">${icon('coins',17)}<b>${state.pc.gold} Gold</b>
          ${action('layout:grid',icon('grid'),'mini',hint('Raster')+' '+pressed(mode==='grid'))}
          ${action('layout:tiles',icon('bag'),'mini',hint('Karten')+' '+pressed(mode==='tiles'))}
          ${action('layout:list',icon('list'),'mini',hint('Liste')+' '+pressed(mode==='list'))}</div>`)}
        <div class="filters">${search('bag',query,'Gepäck durchsuchen')}
        ${select('category',{'':'Alle Arten',...labels},category,'Art')}
        ${select('sort',{'':'Bestand',new:'Zug ↓',name:'Name A–Z',quality:'Qualität ↓',count:'Menge ↓',matk:'MATK danach ↓',atk:'ATK danach ↓'},sort,'Sortierung')}</div>
        <div class="filters minor">
          ${select('rank',{'':'Rang',F:'F',E:'E'},rank,'Rang')}
          ${select('quality',{'':'Qualität',...qual},qualityPick,'Qualität')}
          ${showSlots?select('slot',{'':'Platz',...slotText},slot,'Ausrüstungsplatz'):select('source',{'':'Herkunft',...Object.fromEntries(allSources.map(k=>[k,k]))},source,'Herkunft')}
          ${action('bagReset',icon('reset',16),'mini',hint('Alle Filter zurücksetzen'))}</div>
        <div class="listTitle"><span>${items.length} / ${state.pack.length} Positionen</span><small>${slot?slotText[slot]:source||'Im Gepäck'}</small></div>
        <div class="items scroll ${mode}" data-scroll="items">
        ${items.map(x=>action('item:'+state.pack.indexOf(x),`${part(x,mode==='list'?32:45)}
          <span class="itemName">${escape(x.name)}<small>${mode==='list'&&x.slot?'<span class="kindLine">'+slotText[x.slot]+seals(x)+'</span>':itemInfo(x)}</small></span>
          ${resultLabel(x)?'<b class="score">'+resultLabel(x)+'</b>':''}
          ${x.units>1?'<b class="qty">×'+x.units+'</b>':''}${x.rank?'<small class="grade">'+icon('crest',11)+escape(x.rank)+'</small>':''}
          ${mode==='grid'&&x.quality?'<small class="gemGrade" '+hint('Qualität · '+quality(x))+'>'+icon('INT',12)+'<span>'+quality(x)+'</span></small>':''}`,'item',
          hint(x.name+' · '+itemInfo(x)+' · '+x.units)+' '+pressed(pick===x))).join('')||empty('bagReset')}</div>
        </div><div class="inspection">${inspectItem()}</div>`;
}
function offers(){
    const choices=state.offers.map(x=>{
        if(x.kind==='class')return `<div class="decision">${sig('Angebot · eine Klasse oder Aufschub')}
            ${x.options.map(o=>`<p>${escape(o.text)}</p>`).join('')}</div>`;
        return `<div class="decision">${sig('Evolution angeboten')}<p>${escape(x.name)} · ${escape(x.text)}</p></div>`;
    }).join('');
    modal('Offene Entscheidungen',choices+'<p>Der spätere Archivstand zeigt die damals gewählte Entwicklung. Hier wird keine Entscheidung getroffen.</p>'+action('time:m89','Neue Klasse · Archiv öffnen','gold'),'Mastery · M83');
}
function spread(){
    if(tab===3)return book.left()+book.right();
    return stage()+(tab===4?'':`<article class="leaf" data-scroll="leaf">${[character,skills,bag][tab]()}</article>`);
}
function draw(keep=false){
    const focus=document.activeElement?.dataset;
    const mark=focus?.a||focus?.select||null;
    const scroll=Object.fromEntries([...document.querySelectorAll('[data-scroll]')].map(e=>[e.dataset.scroll,e.scrollTop]));
    const active=document.activeElement,wasText=active?.dataset?.search,pos=active?.selectionStart;
    const y=window.scrollY;
    const change=tab===2&&(pick?.on||pick?.off);
    preview=change&&!asWorn?change:null;
    $lab.className=['sky','journal','sky','journal','field'][tab]+' panel'+tab+(paused?' paused':'');
    $lab.innerHTML=bar()+`<div class="shell"><div class="folio">
        ${spread()}</div><footer><div class="stamp">${icon('star',16)}Probestand · keine Buchung</div>
        <label class="draft">${icon('book',16)}<input placeholder="Freier Text · Entwurf bleibt beim Blättern" aria-label="Freier Entwurf" id="draft" value="${escape(draft)}"></label>
        ${action('reset','Entwurf verwerfen','link')}</footer></div>`;
    if(keep)for(const e of document.querySelectorAll('[data-scroll]'))e.scrollTop=scroll[e.dataset.scroll]||0;
    if(wasText){
        const e=$('[data-search="'+wasText+'"]');e?.focus({preventScroll:true});e?.setSelectionRange(pos,pos);
    }else if(mark&&keep){
        const e=[...$lab.querySelectorAll('button,select')].find(el=>(el.dataset.a||el.dataset.select)===mark);
        e?.focus({preventScroll:true});
    }
    if(keep)scrollTo(0,y);else scrollTo(0,0);
    for(const a of reading)a.cancel();
    reading=[];
    if(tab===3){
        stop();
        reading=playRig($('.actor'),'idle',3400);
        if(paused)for(const a of reading)a.pause();
    }else animate(preview?.figure||state.avatar,tab===1?known:null,paused);
}
function modal(title,html,top='Heldenatelier'){
    dialog.innerHTML=`<div class="modalBody">${action('close',icon('close',20),'close',hint('Schließen'))}
        ${sig(top)}<h2 id="modalHeading">${title}</h2>${html}</div>`;
    dialog.setAttribute('aria-labelledby','modalHeading');
    if(!dialog.open)dialog.showModal();
    dialog.scrollTop=0;
}
function showSources(key){
    const h=state.thin;
    const base={...h,passives:{},evolution:null,bonuses:{},equipment:{}};
    const steps=[['Grundwerte',base],['Getragenes',{...base,equipment:h.equipment}],
        ['Klassenmerkmal',{...base,equipment:h.equipment,evolution:h.evolution}],
        ['Passive',{...h,bonuses:{}}],['Sonstige Boni',h]];
    let last=0;
    const rows=steps.map(([text,model],i)=>{
        const cur=deriveCharacter(model,content)[key],diff=cur-last;last=cur;
        return pair(text,i?(diff>0?'+':'')+diff:cur);
    }).join('');
    const planVal=trial().now[key];
    modal(vals[key]+' · '+last,rows+`<hr>${pair('Mit Punkteentwurf',planVal+delta(last,planVal))}
        <p>In dieser Reihenfolge jeweils neu berechnet. Rundungen und Obergrenzen können bestimmen, welcher Zeile ein Punkt zugerechnet wird. Werte des Bogens ohne zeitweilige Kampfzustände.</p>
        <div class="row wrap">${Object.entries(vals).map(([k,t])=>action('value:'+k,t,'outline',pressed(key===k))).join('')}</div>`,'Herkunft des Werts');
}
function showLoot(x){
    modal(escape(x.name),`<div class="honour">${part(x,88)}<div>${x.source||'Fund'} ${x.turn?'· Zug '+x.turn:''}</div></div>
    <p>${itemInfo(x)} · ${x.units} im Gepäck</p>${action('find:'+state.pack.indexOf(x),'Im Inventar ansehen '+icon('arrow'),'gold')}`,'Erinnerung an den Fund');
}
function check(){
    const change=pick.off||pick.on;
    const next=change.values;
    modal(escape(pick.name),`<div class="mirror"><div>${rig(state.avatar)}<small>Getragen</small></div>
      <div>${rig(change.figure)}<small>${pick.on?'Anprobe':'Ohne dieses Stück'}</small></div></div>
      <p class="kindLine">${seals(pick)}${pick.source||'Bestand'}</p>
      ${Object.keys(vals).filter(k=>next[k]!==state.values[k]).map(k=>pair(vals[k],state.values[k]+' → '+next[k]+delta(state.values[k],next[k]))).join('')||'<p>Die angezeigten Werte bleiben gleich.</p>'}
      ${influence(next)}
      <p>Diese Probe endet vor dem Senden. Ein Klick auf eine Kunst öffnet wieder den getragenen Zustand.</p>
      ${action('close','Zurück zur Auswahl','gold')}`,pick.on?'Ausrüsten prüfen':'Ablegen prüfen');
}
function showSky(axis,mode='stats',family){
    const req=axis||scales(known)[0];
    const branch=state.attributes.find(a=>a.key===req&&state.skills.some(s=>scales(s).includes(a.key)))||
        state.attributes.find(a=>state.skills.some(s=>scales(s).includes(a.key)));
    const plus=branch&&state.pc.freePoints?trial({[branch.key]:1}):null;
    modal('Sternbild der Künste',heavens({state,mode,family,group,axis:branch?.key,action,hint,badge,pressed,escape,de,power,plus}),'Erlernte Techniken · '+state.label);
}
function booksHelp(){
    modal('Das Heldenatelier',`<p>Diese Studie verwendet acht Beispiele. Der Stand oben rechts wechselt die Figur und verwirft freie Eingaben und Punkteentwürfe. Der Stern merkt sich Momente und Gegenstände je Kampagne in diesem Browser.</p>
    <p><b>Werdegang</b> · Blättere durch die Bilder unter dem Kapitel. Die Suche erfasst alle Kapitel. M bezeichnet die Nachricht im Archiv. Mira und die beiden Startproben sind erfunden. „Volles Gepäck“ ergänzt Mastery um Testdaten. Die Optik ist eine Kostümprobe.</p>
    <p><b>Miras Saga</b> · Merke dir die letzte Überfahrt. Unter den Kapitelbildern kannst du mit „Fassung A“ den letzten Zug ersetzen. Beim Verwerfen einer Wegmarke wird auch ihr Stern gelöscht.</p>
    <p><b>Bühne</b> · Ziffern 1–9 öffnen die Künste in der Leiste. Die Lichtmarke und die Ringe zeigen eine Übung. Esc schließt Fenster.</p>
    <p><b>Anprobe</b> · Wähle einen Platz und vergleiche die Silhouetten. Attributentwurf und Anprobe beginnen beide mit dem getragenen Zustand. Es gibt keine Buchung oder Modellverbindung.</p>
    ${action('close','Weiter','gold')}`,'Designstudie · offline');
}
function pickFromFilter(){
    pick=matches()[0];asWorn=false;
}
function click(e){
    const button=e.target.closest('button[data-a]');
    if(!button)return;
    const [act,v]=button.dataset.a.split(':');
    const fromDialog=dialog.open;
    if(fromDialog)dialog.close();
    const response=book.command(act,v);
    if(response){
        if(response==='modal')return;
        draw(response==='stay');
        if(fromDialog&&act==='keep')book.details(v);
        if(act==='locate')book.locate(v);
        if(['prev','next','chapter','replace'].includes(act))document.querySelector('.sagaStage')?.scrollIntoView({block:'nearest'});
        if(act==='page'||act==='clearHistory')document.querySelector('.sagaPage')?.scrollIntoView({block:'nearest'});
        return;
    }
    let keep=true;
    switch(act){
        case 'close':return;
        case 'zodiac':return showSky();
        case 'axis':return showSky(v);
        case 'help':return booksHelp();
        case 'sky':return showSky(null,v);
        case 'family':return showSky(null,'family',v);
        case 'offers':return offers();
        case 'tab':tab=+v;keep=false;break;
        case 'motion':{
            paused=!paused;
            if(tab===3)for(const a of reading)paused?a.pause():a.play();
            else pause(paused);
            $lab.classList.toggle('paused',paused);
            button.innerHTML=icon(paused?'play':'pause');
            button.title=paused?'Animation einschalten':'Animation anhalten';
            button.setAttribute('aria-label',button.title);
            return;
        }
        case 'play':paused=false;break;
        case 'reset':draft='';plan={};resetBag();bagView=skillKind=skillSearch=sort='';pin=null;pickFromFilter();asWorn=true;keep=false;break;
        case 'time':load(v);keep=false;break;
        case 'value':return showSources(v);
        case 'inc':if(state.pc.freePoints>spent())plan[v]=(plan[v]||0)+1;break;
        case 'dec':plan[v]=Math.max(0,(plan[v]||0)-1);break;
        case 'clearPoints':plan={};break;
        case 'assign':return modal('Punkteentwurf',Object.entries(plan).filter(([,n])=>n).map(([k,n])=>pair(k,'+'+n)).join('')+
            `<hr>${pair('Verbleibend',state.pc.freePoints-spent())}${valuesGrid(trial().now)}
            <p>Im Spiel wäre die bestätigte Verteilung dauerhaft. Der Entwurf hier ändert den Stand nicht.</p>${action('close','Weiter planen','gold')}`,'Vorschau');
        case 'slot':
            resetBag();slot=v;tab=2;category='Ausrüstung';
            pick=state.worn.find(w=>w.slot===v)||matches()[0];asWorn=true;keep=false;break;
        case 'passive':{
            const p=Object.values(state.thin.passives)[+v];
            return modal(p.name,`<div class="honour">${art(['wave','flame','spark'][+v],88)}</div>
            ${pair('Wirkung',p.description)}${pair('Gültigkeit','Immer')}${pair('Qualität',p.quality)}
            <p>Belegt einen der vier Plätze. Ein späterer Austausch braucht ein geeignetes Angebot und eine ausdrückliche Entscheidung.</p>`,'Passiv · Testbeispiel · Rang '+p.rank);
        }
        case 'skill':{
            const from=tab;known=state.skills[+v];tab=1;
            if(from!==1||fromDialog){skillKind=skillSearch='';keep=false}break;
        }
        case 'skillReset':skillKind=skillSearch='';break;
        case 'pin':pin=pin?null:known;break;
        case 'check':return check();
        case 'layout':bagView=v;keep=false;break;
        case 'item':pick=state.pack[+v];asWorn=false;break;
        case 'find':resetBag();category=state.pack[+v].category;tab=2;pick=state.pack[+v];asWorn=true;keep=false;break;
        case 'wear':asWorn=!asWorn;break;
        case 'bagReset':resetBag();sort='';pickFromFilter();keep=false;break;
                case 'loot':return showLoot(pick);
    }
    draw(keep);
}
document.addEventListener('click',click);
dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
$lab.addEventListener('change',e=>{
    const f=e.target.dataset.select,v=e.target.value;
    if(!f)return;
    if(f==='state'){load(v);draw(false);return}
    if(f==='theme')book.filter(f,v);
    if(f==='kind'){skillKind=v;known=visibleSkills()[0]||known}
    if(f==='category'){category=v;slot=source=''}
    if(f==='slot')slot=v;
    if(f==='rank')rank=v;
    if(f==='quality')qualityPick=v;
    if(f==='source')source=v;
    if(f==='sort')sort=v;
    if(tab===2)pickFromFilter();
    draw(true);
    $('.scroll')?.scrollTo(0,0);
});
$lab.addEventListener('input',e=>{
    if(e.target.id==='draft'){draft=e.target.value;return}
    if(e.isComposing||!e.target.dataset.search)return;
    if(e.target.dataset.search==='bag'){query=e.target.value;pickFromFilter()}
    else if(e.target.dataset.search==='history')book.filter('history',e.target.value);
    else {skillSearch=e.target.value;known=visibleSkills()[0]||known}
    draw(true);$('.scroll')?.scrollTo(0,0);
});
window.addEventListener('pagehide',stop);
window.addEventListener('pageshow',e=>{if(e.persisted)draw()});
document.addEventListener('keydown',e=>{
    if(dialog.open||tab!==4||e.altKey||e.ctrlKey||e.metaKey||e.repeat||
        e.target.closest('input,select,textarea,[contenteditable]')||!/^[1-9]$/.test(e.key))return;
    document.querySelectorAll('.belt button')[Number(e.key)-1]?.click();
});
load('mira');draw();
