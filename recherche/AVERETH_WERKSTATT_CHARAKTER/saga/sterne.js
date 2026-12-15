import {zodiac} from '../quelle/sternbild.js';
import {icon,art} from '../quelle/zeichen.js';

export function heavens(props) {
    const {state,action,pressed,badge,mode,family,escape,group,hint}=props;
    const tabs=[['stats','Attribute'],['family','Familien'],['line','Evolutionen']].map(([key,title])=>
        action('sky:'+key,title,'outline',pressed(mode===key))).join('');
    const nav=`<div class="starTabs">${tabs}</div>`;
    if(mode==='stats')return nav+(props.axis?zodiac(props):'<p>Keine belegte Attributabhängigkeit in diesem Stand.</p>');
    if(mode==='line'){
        const evolved=state.book.flatMap(c=>c.rows).filter(e=>e.from&&state.skills.some(s=>s.id===e.skill&&s.was===e.from));
        return nav+`<div class="lineSky">${evolved.map(e=>{
            const i=state.skills.findIndex(s=>s.id===e.skill);
            const sk=state.skills[i];
            return `<div class="ancestry">
                <span>${art('lance',57,31)} ${escape(e.from)}<small>Frühere Form</small></span>
                <div>${icon('arrow',35)}<small>Zug ${e.turn}${e.n?' · M'+e.n:''}</small></div>
                ${action('skill:'+i,badge(sk,64)+escape(sk.name)+'<small>Zur heutigen Kunst · P'+sk.prof+'</small>')}
            </div>`;
        }).join('')||'<div class="noEvolution">'+icon('star',42)+'<h3>Noch keine belegte Evolution</h3><p>Hier erscheinen nur vollzogene Verwandlungen bekannter Künste.</p></div>'}</div>
        <p>${state.other?'Erfundene Saga mit der Entwicklungsfolge der Mastery-Probe.':'Grundlage ist der aktive Verlauf dieses Stands.'} Angebote und Übungsstufen zählen nicht als Evolution.</p>`;
    }
    const groups=new Map();
    for(const [i,s] of state.skills.entries()){
        const k=s.attack?(s.attack.damage_type==='physical'?'Physisch':'Magisch'):group(s);
        if(!groups.has(k))groups.set(k,[]);
        groups.get(k).push(i);
    }
    const chosen=groups.has(family)?family:groups.keys().next().value;
    const selected=groups.get(chosen);
    const order=[...groups.values()].flat();
    const stars=order.map((i,n)=>{
        const angle=2*Math.PI*n/order.length;
        const x=50+39*Math.sin(angle),y=50-39*Math.cos(angle),s=state.skills[i];
        return `<div class="aster ${selected.includes(i)?'bound':''}" style="left:${x}%;top:${y}%">${action('skill:'+i,badge(s,42),'',hint(s.name))}<i>P${s.prof}</i></div>`;
    });
    let pos=-.5;
    const rings=[...groups.entries()].map(([key,arr])=>{
        const offset=pos/order.length*100;pos+=arr.length;
        const l=arr.length/order.length*100-1;
        return `<circle cx="50" cy="50" r="48" stroke="${key===chosen?'#f8ce81':'#739596'}" pathLength="100" stroke-width="${key===chosen?1.4:.4}" stroke-dasharray="${l} ${100-l}" stroke-dashoffset="${-offset-.5}" transform="rotate(-90 50 50)"/>`;
    }).join('');
    return nav+`<div class="starBody"><div class="skyMap">
        <svg viewBox="0 0 100 100" fill="none" aria-hidden="true">${rings}<circle cx="50" cy="50" r="39" stroke="#dcbe76" stroke-width=".25"/></svg>
        <div class="axis familyAxis">${icon('star',23)}${chosen}</div>${stars.join('')}</div>
        <section><div class="row wrap">${[...groups.keys()].map(k=>action('family:'+k,k,'outline',pressed(k===chosen))).join('')}</div>
        <p>${selected.length} von ${order.length} · ${chosen}</p>
        <div class="starList">${selected.map(i=>{const s=state.skills[i];return action('skill:'+i,badge(s,38)+'<span>'+escape(s.name)+'</span><b>P'+s.prof+'</b>','impact')}).join('')}</div>
        </section></div><p class="finePrint">Die Bögen ordnen die bekannten Künste nach Schadensart oder Funktion. Die Gruppierung gewährt keine Boni.</p>`;
}
