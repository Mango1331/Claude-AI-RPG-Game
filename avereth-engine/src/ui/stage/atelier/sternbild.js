// A read-only view over the known skill formulae. No guessed prerequisites.
import {icon} from './zeichen.js';

export function scales(s) {
    return [...new Set([...(s.attack?.scaling||[]).filter(t=>t.coef).map(t=>t.stat),
        ...(s.effects||[]).filter(e=>['barrier','heal','temp_def','temp_mdef'].includes(e.kind)&&e.coef).map(e=>e.stat)])];
}
export function zodiac({state,axis,action,hint,badge,pressed,escape,de,power,metric,plus}){
    const axes=state.attributes.filter(a=>state.skills.some(s=>scales(s).includes(a.key)));
    const focus=axes.find(a=>a.key===axis)||axes[0];
    const branch=focus.key;
    const points=state.skills.map((s,i)=>{
        const angle=i*Math.PI*2/state.skills.length;
        return {s,i,x:50+39*Math.sin(angle),y:50-39*Math.cos(angle),on:scales(s).includes(branch)};
    });
    const lit=points.filter(p=>p.on);
    const lines=lit.map(p=>`<path d="M50 50 L${p.x} ${p.y}" />`).join('');
    const stars=points.map(({s,i,x,y,on})=>`<div style="left:${x}%;top:${y}%" class="aster ${on?'bound':''}">
        ${action('skill:'+i,badge(s,42),'',hint(s.name+' · P'+s.prof))}<i>P${s.prof}</i></div>`).join('');
    const steps=lit.map(({s,i})=>{
        const current=power(s,state.values,state.effective);
        const after=plus?power(s,plus.now,plus.attrs):null;
        return action('skill:'+i,`${badge(s,34)}<span>${escape(s.name)}<small>${metric(s)}</small></span><b>${de(current)}${after==null?'':' → '+de(after)}</b>`,'impact');
    }).join('');
    return `<div class="starBody">
      <div class="skyMap"><svg viewBox="0 0 100 100" fill="none" stroke="currentColor" stroke-width=".34" aria-hidden="true">
        <circle cx="50" cy="50" r="48" stroke-dasharray=".3 1"/><circle cx="50" cy="50" r="46"/>
        <circle cx="50" cy="50" r="39" opacity=".66"/><circle cx="50" cy="50" r="24" stroke-dasharray="1 3"/>
        <path d="M50 2L98 50 50 98 2 50Z" opacity=".33"/>${lines}</svg>
        <div class="axis">${icon(branch,32)}${branch} · ${state.effective[branch]}</div>${stars}</div>
      <section><div class="row wrap">${axes.map(x=>action('axis:'+x.key,icon(x.key,16)+x.label,'outline',pressed(branch===x.key))).join('')}</div>
      <p>${lit.length} von ${points.length} Künsten nutzen ${focus.label} direkt. ${plus?'Die Werte rechts zeigen die Probe mit einem freien Punkt mehr in '+branch+'.':'Die Zeilen zeigen den Istwert.'}</p>
      <div class="starList">${steps}</div></section>
      </div>
      <p class="finePrint">Nur erlernte Techniken. Linien zeigen eine gemeinsame Berechnungsgrundlage. Sie geben weder Lernwege noch Synergieboni vor. Die Ein-Punkt-Probe beginnt beim getragenen Stand.</p>`;
}
