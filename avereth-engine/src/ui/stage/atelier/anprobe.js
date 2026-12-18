import {slots} from './model.js';
import {rig} from '../rig.js';
import {icon} from './zeichen.js';

export function atelier({dialog,current,publish,part,grade,power,badge,metric,vals,slotText,
    escape,action,hint,pressed,disable,de,delta,search}) {
    let draft;
    const name=x=>escape(x?.name||'Leer');
    const changed=k=>Object.hasOwn(draft.changes,k);
    const previous=k=>draft.base.worn.find(x=>x.slot===k);
    const headline=(t,n='')=>`<div class="sectionHead"><h3>${t}</h3><small>${n}</small></div>`;

    function start(slot='weapon',candidate) {
        const base=current();
        draft={base,slot,session:base,changes:{},query:'',sort:'',expanded:new Set()};
        if(candidate) draft.changes[slot]=candidate.anchor;
        dialog.setAttribute('aria-labelledby','outfitHeading');
        render();
        dialog.showModal();
    }
    function close(){
        draft=null;
        dialog.close();
        dialog.replaceChildren();
    }
    dialog.addEventListener('cancel',e=>{if(draft){e.preventDefault();close()}});


    function places(result) {
        const {base,slot}=draft;
        const figure=(f,t)=>`<div>${rig(f)}<small>${t}</small></div>`;
        return `<section class="fittingPlaces scroll">
          <div class="mirror">${figure(base.avatar,'Getragen')}${figure(result.figure,'Vorschau')}</div>
          <div class="socketList">${slots.map(k=>{
            const old=previous(k),next=result.items[k],dirty=changed(k);
            const feature=next?.feature?`<small>${escape(next.feature)}</small>`:'';
            const summary=dirty?`<span class="replaced">${name(old)}</span><strong>→ ${next?name(next):'Ablegen'}</strong>`:
                `<strong>${name(old)}</strong>`;
            return `<div class="place ${dirty?'modified':''}" data-slot="${k}">
              ${action('place:'+k,(next?part(next,39):`<i>${icon('shield',21)}</i>`)+
                `<span><small>${slotText[k]}</small>${summary}${feature}</span>`,'choosePlace',pressed(k===slot))}
              ${dirty?action('undo:'+k,icon('reset',19),'undo',hint(slotText[k]+' rückgängig machen')):''}
            </div>`;
          }).join('')}</div>
        </section>`;
    }
    function choiceList(){
        const {base,slot,changes,query,sort}=draft;
        const term=query.trim().toLocaleLowerCase('de');
        const matches=base.pack.filter(x=>x.slot===slot && x.on && [x.name,grade(x),x.source,x.feature]
          .join(' ').toLocaleLowerCase('de').includes(term));
        if(sort==='name')matches.sort((a,b)=>a.name.localeCompare(b.name,'de'));
        else if(sort)matches.sort((a,b)=>(b[sort]||0)-(a[sort]||0));
        const rows=matches.map(x=>{
            const bonus=['atk','matk','def','mdef'].filter(k=>x[k]).map(k=>vals[k]+' '+de(x[k])).join(' · ');
            return action('try:'+x.anchor,part(x,38)+
                `<span><strong>${name(x)}</strong><small>${escape(grade(x)||'Ohne Rangangabe')}${x.mark?' · '+escape(x.mark):''}</small></span>
                <span class="pieceStats">${bonus}</span>`,'tryPiece',pressed(changes[slot]===x.anchor));
        });
        return rows.join('')||`<div class="empty">${term?'Keine Treffer. '+action('clearSearch','Suche löschen','link'):'Keine passenden Stücke im Gepäck.'}</div>`;
    }
    function choices(){
        const {base,slot,sort,query}=draft;
        const fields=slot==='weapon'?['atk','matk']:['def','mdef'];
        const sorts={'':'Bestand',name:'Name A–Z',...Object.fromEntries(fields.map(k=>[k,vals[k]+' ↓']))};
        const old=previous(slot),count=base.pack.filter(x=>x.slot===slot&&x.on).length;
        return `<section class="fittingBag">
          ${headline(slotText[slot],count+' im Gepäck')}
          ${count>1?`<div class="findRow">${search('piece',query,'Stück suchen')}
          <select aria-label="Stücke sortieren">${Object.entries(sorts).map(([v,t])=>`<option value="${v}" ${sort===v?'selected':''}>${t}</option>`).join('')}</select></div>`:''}
          ${old?.off?action('remove:'+slot,icon('swap',16)+' Ablegen','takeOff',pressed(draft.changes[slot]===null)):''}
          <div class="pieceList scroll">${choiceList()}</div>
        </section>`;
    }
    function effects(next){
        const {base}=draft;
        const row=k=>`<div class="valueLine" data-value="${k}"><span>${vals[k]}</span>
            <b>${de(base.values[k])}${base.values[k]===next.values[k]?'':' → '+de(next.values[k])}</b>${delta(base.values[k],next.values[k])}</div>`;
        const keys=Object.keys(vals),updated=keys.filter(k=>base.values[k]!==next.values[k]);
        const prominent=updated.length?updated:['atk','matk','def','mdef'];
        const abilities=base.skills.flatMap(s=>{
            const a=power(s,base.values,base.effective),b=power(s,next.values,next.effective);
            if(a==null||a===b)return [];
            return [`<div class="impact">${badge(s,30)}<span>${name(s)}<small>${metric(s)}</small></span>
                <b class="${b<a?'weaker':'stronger'}">${de(a)} → ${de(b)}</b></div>`];
        });
        if(base.weaponSkill?.id!==next.weaponSkill?.id){
            for(const [skill,change] of [[base.weaponSkill,'entfällt'],[next.weaponSkill,'verfügbar']]){
                if(skill)abilities.push(`<div class="impact">${badge(skill,30)}<span>${name(skill)}<small>Waffenangriff</small></span><b>${change}</b></div>`);
            }
        }
        const passive=base.passives;
        const details=(key,title,body)=>`<details data-info="${key}" ${draft.expanded.has(key)?'open':''}>
            <summary>${title}</summary>${body}</details>`;
        return `<section class="fittingEffects scroll">
          ${headline('Gesamtwirkung')}
          ${base.calm?'':'<p>Ein Wechsel ist in Gefahr gesperrt.</p>'}
          ${next.notes.map(n=>'<p class="gearLine">'+escape(n)+'</p>').join('')}
          ${prominent.map(row).join('')}
          ${prominent.length<keys.length?details('values','Weitere Werte',keys.filter(k=>!prominent.includes(k)).map(row).join('')):''}
          ${passive.length?details('passives',`${passive.length} passive Effekte · unverändert`,passive.map(p=>
            `<div class="passiveLine">${name(p)}<small>${escape(p.description)} · ${escape(p.when)}</small></div>`).join('')):''}
          ${headline('Fähigkeiten',abilities.length?abilities.length+' verändert':'')}
          ${abilities.join('')||'<small>Keine veränderten Fähigkeiten</small>'}
        </section>`;
    }
    function render(focus='',preserve=false){
        const old=dialog.querySelector('.outfit');
        const before=old?.querySelector('.pieceList')?.scrollTop||0;
        const top=old?.querySelector('.outfitBody')?.scrollTop||0;
        if(old)draft.expanded=new Set([...old.querySelectorAll('details[open]')].map(e=>e.dataset.info));
        const n=Object.keys(draft.changes).length;
        const result=draft.session.project(draft.changes);
        dialog.innerHTML=`<div class="outfit">
          <div class="fittingTitle">${icon('crest',25)}<h2 id="outfitHeading">Ausrüstung</h2><span class="eyebrow">${name(draft.base.pc)} · Anprobe</span>
            ${action('discard',icon('close',21),'leave',hint('Schließen und Änderungen verwerfen'))}</div>
          <div class="outfitBody">${places(result)}${choices()}${effects(result)}</div>
          <div class="fittingBar">
            <span role="status">${n?n===1?'1 Änderung geplant':n+' Änderungen geplant':'Wie getragen'}</span>
            ${action('jump','Wirkung ↓','jump link')}
            ${action('discard','Verwerfen','link')}
            ${action('apply','Änderungen übernehmen','gold',disable(!n||!draft.base.calm))}
          </div></div>`;
        if(preserve)dialog.querySelector('.pieceList').scrollTop=before;
        dialog.querySelector('.outfitBody').scrollTop=top;
        if(focus)dialog.querySelector('[data-a="'+focus+'"]')?.focus({preventScroll:true});
    }
    dialog.addEventListener('scroll',e=>{
        if(!draft||!e.target.matches('.outfitBody'))return;
        const body=e.target;
        const effects=dialog.querySelector('.fittingEffects');
        const end=body.scrollTop+body.clientHeight>=body.scrollHeight-4 || body.scrollTop>=effects.offsetTop-body.offsetTop-15;
        dialog.querySelector('.jump').textContent=end?'Plätze ↑':'Wirkung ↓';
    },true);
    function refreshList(){
        dialog.querySelector('.pieceList').innerHTML=choiceList();
        dialog.querySelector('.pieceList').scrollTop=0;
    }
    dialog.addEventListener('input',e=>{
        if(!draft||e.target.dataset.search!=='piece')return;
        draft.query=e.target.value;refreshList();
    });
    dialog.addEventListener('change',e=>{
        if(!draft||!e.target.matches('select'))return;
        draft.sort=e.target.value;refreshList();
    });
    dialog.addEventListener('click',e=>{
        if(!draft)return;
        e.stopPropagation();
        const key=e.target.closest('button')?.dataset.a;
        if(e.target===dialog||key==='discard')return close();
        if(!key)return;
        if(key==='jump'){
            const body=dialog.querySelector('.outfitBody');
            const bottom=dialog.querySelector('.fittingEffects');
            body.scrollTop=body.scrollTop<bottom.offsetTop-body.offsetTop-15 && body.scrollTop+body.clientHeight<body.scrollHeight-4
                ? bottom.offsetTop-body.offsetTop : 0;
            return;
        }
        const [op,v]=key.split(':');
        const {slot,changes,session}=draft;
        try{
            if(op==='apply'){
                const next=session.project(changes);
                if(publish(next.command))close();
                return;
            }
            if(op==='clearSearch'){
                draft.query='';const input=dialog.querySelector('input');input.value='';input.focus();
                return refreshList();
            }
            if(op==='place'){draft.slot=v; draft.query=draft.sort=''}
            else if(op==='undo')delete changes[v];
            else if(op==='remove'||op==='try'){
                const proposed={...changes,[slot]:op==='remove'?null:v};

                draft.changes=proposed;
            }
            render(op==='undo'?'place:'+v:key,op!=='place');
        }catch(error){
            if(!draft)throw error;
            dialog.querySelector('[role=status]').textContent='Wechsel ungültig. Bitte neu öffnen.';
            dialog.querySelector('[data-a=apply]').disabled=true;
        }
    });
    return {start,close};
}
