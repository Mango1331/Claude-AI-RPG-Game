import {slots} from './model.js';
import {rig} from '../rig.js';
import {icon} from './zeichen.js';

export function atelier({dialog,current,publish,part,grade,power,badge,metric,vals,slotText,
    escape,action,hint,pressed,disable,de,delta,search}) {
    let draft;
    const name=x=>escape(x?.name||'Empty');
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
          <div class="mirror">${figure(base.avatar,'Equipped')}${figure(result.figure,'Preview')}</div>
          <div class="socketList">${slots.map(k=>{
            const old=previous(k),next=result.items[k],dirty=changed(k);
            const feature=next?.feature?`<small>${escape(next.feature)}</small>`:'';
            const summary=dirty?`<span class="replaced">${name(old)}</span><strong>→ ${next?name(next):'Unequip'}</strong>`:
                `<strong>${name(old)}</strong>`;
            return `<div class="place ${dirty?'modified':''}" data-slot="${k}">
              ${action('place:'+k,(next?part(next,39):`<i>${icon('empty',21)}</i>`)+
                `<span><small>${slotText[k]}</small>${summary}${feature}</span>`,'choosePlace',pressed(k===slot))}
              ${dirty?action('undo:'+k,icon('reset',19),'undo',hint(slotText[k]+' Undo')):''}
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
            // U38-02 (.321): a quiver is measured by what it holds
            const bonus=x.capacity!=null?'Capacity '+x.capacity:['atk','matk','def','mdef'].filter(k=>x[k]).map(k=>vals[k]+' '+de(x[k])).join(' · ');
            return action('try:'+x.anchor,part(x,38)+
                `<span><strong>${name(x)}</strong><small>${escape(grade(x)||'Unranked')}${x.mark?' · '+escape(x.mark):''}</small></span>
                <span class="pieceStats">${bonus}</span>`,'tryPiece',pressed(changes[slot]===x.anchor));
        });
        return rows.join('')||`<div class="empty">${term?'No results. '+action('clearSearch','Clear search','link'):'No matching items in your pack.'}</div>`;
    }
    function choices(){
        const {base,slot,sort,query}=draft;
        const fields=slot==='weapon'?['atk','matk']:slot==='quiver'?['capacity']:['def','mdef'];
        const sorts={'':'Stock',name:'Name A–Z',...Object.fromEntries(fields.map(k=>[k,(vals[k]||'Capacity')+' ↓']))};
        const old=previous(slot),count=base.pack.filter(x=>x.slot===slot&&x.on).length;
        return `<section class="fittingBag">
          ${headline(slotText[slot],count+' in pack')}
          ${count>1?`<div class="findRow">${search('piece',query,'Find item')}
          <select aria-label="Sort items">${Object.entries(sorts).map(([v,t])=>`<option value="${v}" ${sort===v?'selected':''}>${t}</option>`).join('')}</select></div>`:''}
          ${old?.off?action('remove:'+slot,icon('swap',16)+' Unequip','takeOff',pressed(draft.changes[slot]===null)):''}
          <div class="pieceList scroll">${choiceList()}</div>
        </section>`;
    }
    // U38-02 (.321): what a quiver change does to the arrows at hand ("Arrows at hand 5 / 5 → 8 / 20")
    function quiverLine(a,b){
        if(!a&&!b||a?.capacity===b?.capacity&&a?.total===b?.total)return '';
        const v=q=>q?q.total+' / '+q.capacity:'0 / 5';
        return `<p class="gearLine" data-value="quiver">Arrows at hand ${v(a)} → ${v(b)}${b&&b.total<a?.total?' · the rest go into the pouch':''}</p>`;
    }
    function effects(next){
        const {base}=draft;
        const row=k=>`<div class="valueLine" data-value="${k}"><span>${vals[k]}</span>
            <b>${de(base.values[k])}${base.values[k]===next.values[k]?'':' → '+de(next.values[k])}</b>${delta(base.values[k],next.values[k])}</div>`;
        const keys=Object.keys(vals),updated=keys.filter(k=>base.values[k]!==next.values[k]);
        const prominent=updated.length?updated:['atk','matk','def','mdef'];
        const abilities=base.skills.flatMap(s=>{
            const need=next.requirements[s.id];
            if (s.needs!==need) return [`<div class="impact">${badge(s,30)}<span>${name(s)}</span><b>${need?'Needs '+escape(need):'Available'}</b></div>`];
            const a=power(s,base.values,base.effective),b=power(s,next.values,next.effective);
            if(a==null||a===b)return [];
            return [`<div class="impact">${badge(s,30)}<span>${name(s)}<small>${metric(s)}</small></span>
                <b class="${b<a?'weaker':'stronger'}">${de(a)} → ${de(b)}</b></div>`];
        });
        if(base.weaponSkill?.id!==next.weaponSkill?.id){
            for(const [skill,change] of [[base.weaponSkill,'removed'],[next.weaponSkill,'available']]){
                if(skill)abilities.push(`<div class="impact">${badge(skill,30)}<span>${name(skill)}<small>Weapon attack</small></span><b>${change}</b></div>`);
            }
        }
        const passive=base.passives;
        const details=(key,title,body)=>`<details data-info="${key}" ${draft.expanded.has(key)?'open':''}>
            <summary>${title}</summary>${body}</details>`;
        return `<section class="fittingEffects scroll">
          ${headline('Combined effect')}
          ${base.calm?'':'<p>Cannot change gear in danger.</p>'}
          ${next.notes.map(n=>'<p class="gearLine">'+escape(n)+'</p>').join('')}
          ${quiverLine(base.quiver,next.quiver)}
          ${prominent.map(row).join('')}
          ${prominent.length<keys.length?details('values','More stats',keys.filter(k=>!prominent.includes(k)).map(row).join('')):''}
          ${passive.length?details('passives',`${passive.length} passives · unchanged`,passive.map(p=>
            `<div class="passiveLine">${name(p)}<small>${escape(p.description)} · ${escape(p.when)}</small></div>`).join('')):''}
          ${headline('Skills',abilities.length?abilities.length+' changed':'')}
          ${abilities.join('')||'<small>No skills changed</small>'}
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
          <div class="fittingTitle">${icon('crest',25)}<h2 id="outfitHeading">Equipment</h2><span class="eyebrow">${name(draft.base.pc)} · Try on</span>
            ${action('discard',icon('close',21),'leave',hint('Close and discard changes'))}</div>
          <div class="outfitBody">${places(result)}${choices()}${effects(result)}</div>
          <div class="fittingBar">
            <span role="status">${n?n===1?'1 pending change':n+' pending changes':'As equipped'}</span>
            ${action('jump','Effect ↓','jump link')}
            ${action('discard','Discard','link')}
            ${action('apply','Apply changes','gold',disable(!n||!draft.base.calm))}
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
        dialog.querySelector('.jump').textContent=end?'Slots ↑':'Effect ↓';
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
            dialog.querySelector('[role=status]').textContent='Invalid change. Please reopen.';
            dialog.querySelector('[data-a=apply]').disabled=true;
        }
    });
    return {start,close};
}
