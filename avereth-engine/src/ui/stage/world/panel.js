import { ancestry, atlasShortcuts } from '../atlas-model.js';
import { icon } from './icons.js';
import { OUT_SHOWN } from '../../../v4/travel_options.js';
import { tradeOpenNow } from '../../../v4/settlement.js';

export const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const small=s=>'<small>'+esc(s)+'</small>';
const note=s=>'<p class="note">'+esc(s)+'</p>';
const status=p=>p.here?'Hier':p.visited?'Besucht':p.reported?'Bekannt · unbesucht':'Bekannt';
const includes=(words,query)=>words.join(' ').toLocaleLowerCase().includes(query);

// A single panel for mapped and unmapped places. Only options returned
// by the current composer can be handed back to it.
export function sidePanel(api,model,marks,waylist) {
    const {entries,links,db,charts,recent,here,groups,party}=model;
    const get=id=>entries.get(id);
    const title=id=>get(id)?.name||'';
    const mapped=id=>db[links.get(id)];
    const shortcuts=atlasShortcuts(model);
    const kind=p=>mapped(p.id)?.title||p.type;
    const path=id=>ancestry(model,id).slice(0,-1).map(title).join(' › ');
    const options=new Map(groups.flatMap(g=>g.options.map(o=>[o.key,o])));
    const blocked=model.blocked || (api.blocked?'Zug läuft':'');
    const station=(id,prefix='',sub='')=>{
        const p=get(id);
        if(!p)return '';
        return `<button class="row" data-place="${esc(id)}"><span class="badge ${p.here?'here':''}">${prefix||icon(p.here?'here':'geo')}</span><span class="name">${esc(p.name)}<em>${esc(sub||[kind(p),status(p)].join(' · '))}</em></span>${icon('next')}</button>`;
    };
    const shortcutsBar=()=>{
        const html=[[shortcuts.town,'Stadt'],[shortcuts.region,'Umland'],[shortcuts.guild,'Gilde'],[model.goal,'Reiseziel']]
            .filter(([id])=>id).map(([id,label])=>`<button data-place="${esc(id)}" title="${esc(title(id))}">${label}</button>`);
        if(shortcuts.targets.length===1)html.push(`<button data-place="${esc(shortcuts.targets[0])}">✦ Ziel</button>`);
        return html.join('');
    };
    function trip(o,compact=false) {
        const lock=blocked||o.disabled;
        const label=compact && o.kind==='go' && !o.enter && !o.gate && !o.more && !['out','underway','exits'].includes(o.group) ? 'Reise planen' : o.label;
        const info=[o.sub,...o.tags||[]].filter(Boolean).join(' · ');
        return `<div class="trip"><button data-travel="${esc(o.key)}" ${lock?'disabled':''}>${icon('route')}<span>${esc(label)}</span>${o.minutes!=null?'<b>'+o.minutes+' Min.</b>':''}</button>${lock?note(lock):''}${!compact&&info?note(info):''}${o.detail?'<details><summary>Details</summary>'+note(o.detail)+'</details>':''}</div>`;
    }
    function travel(id) {
        const p=get(id);
        if(!p)return '';
        const choices=[...(p.here?model.ongoing:[]),...p.travel,...(p.here&&p.room?model.dungeon?.stubs||[]:[])]
            .map(o=>options.get(o.key)).filter(Boolean);
        if(!choices.length)return '';
        return (choices.some(o=>o.minutes!=null)?waylist(p.id):'')+
            choices.map(o=>trip(o,choices.length===1)).join('');
    }
    function info(p) {
        return p.quests.map(q=>`<button class="hot" data-quest="${esc(q.id)}">✦ ${esc(q.label+' · '+q.title)}</button>`).join('')+
            p.hints.map(note).join('');
    }
    function visits(id) {
        const stays=recent.flatMap((p,i)=>p===id?[i+1]:[]);
        if(!stays.length)return '';
        const step=stays.at(-1);
        const previous=step>1 && !get(id)?.room?station(recent[step-2],'‹','Vorherige Station'):'';
        return previous+`<button class="toQuest" data-history="${step}">Im Verlauf · ${stays.join(', ')} ›</button>`;
    }
    function detail(id) {
        const p=get(id);
        if(!p)return '';
        const row=mapped(id),star=marks.marked(p);
        let text=`<div class="detail"><button id="star" title="Favorit" aria-pressed="${star}">${star?'★':'☆'}</button>`;
        text+=small(kind(p)+' · '+status(p))+'<h3>'+esc(p.name)+'</h3>';
        if(row?.t==='service' && row.sub)text+=note(row.sub);
        if(['smith','herbs','arcane','game','goods','armor'].includes(row?.role))
            text+=note((row.role==='game'?'Bögen und Trophäen · ':'')+(tradeOpenNow(api.state)?'Geöffnet':'Geschlossen')+' · 6–19 Uhr');
        if(p.room?.level>0){
            const rooms=[...entries.values()].filter(o=>o.room?.vault===p.room.vault && o.room.level===p.room.level);
            text+=note('Ebene '+p.room.level+' · '+rooms.filter(o=>o.visited||o.here).length+' von '+rooms.length+' bekannten Räumen besucht');
        }
        if(p.room?.danger)text+=note('Zurückgelassene Gegner · '+p.room.danger);
        if(p.room?.dropped.length)text+=small('▣ Selbst zurückgelassen')+p.room.dropped.map(o=>note(o.qty+' × '+o.name)).join('');
        text+=travel(p.id);
        if(!p.here&&!p.travel.length)text+=note(blocked||'Kein direkter Weg von hier.');
        text+=info(p);
        if(p.room){
            for(const item of p.room.notes||[])text+=note(item.name);
            const chart=charts.get(p.room.vault);
            for(const edge of chart.edges.filter(e=>e.from===id||e.to===id)){
                const out=edge.from===id;
                text+=station(out?edge.to:edge.from,edge.oneWay?(out?'→':'←'):'↔',
                    edge.blocked?'Versperrt · '+edge.blocked:edge.oneWay?(out?'Nur hin':'Nur von dort'):'Beidseitig');
            }
            if(chart.back.length>1)text+=small('Bekannter Rückweg')+note(chart.back.map(title).join(' › '));
        }
        if(p.parent)text+=station(p.parent,'↑','Übergeordneter Ort');
        if(p.children.length && !p.room)text+='<details><summary>Unterorte · '+p.children.length+'</summary>'+p.children.map(i=>station(i)).join('')+'</details>';
        text+=visits(id);
        return text+'</div>';
    }
    function tree() {
        const seen=new Set(),show=new Set([here,shortcuts.guild].flatMap(id=>ancestry(model,id)));
        function branch(id){
            const p=get(id);
            if(!p||seen.has(id))return '';
            seen.add(id);
            if(!p.children.length)return station(id);
            return `<details class="branch" ${show.has(id)?'open':''}><summary>${esc(p.name)}</summary>${station(id,'⌖')}${p.children.map(branch).join('')}</details>`;
        }
        const fav=marks.list();
        return (fav.length?small('Favoriten')+fav.map(p=>station(p.id,'★')).join(''):'')+small('Ortsbaum')+model.roots.map(branch).join('');
    }
    function search(query) {
        const found=[...entries.values()].filter(p=>includes([p.name,p.type,kind(p),mapped(p.id)?.tag,mapped(p.id)?.n,path(p.id)],query));
        const other=Object.values(db).filter(o=>!model.reverse.has(o.id)&&includes([o.n,o.alias,o.tag],query));
        return small((found.length+other.length)+' Treffer')+
            found.map(p=>station(p.id,'⌖',[kind(p),path(p.id)].filter(Boolean).join(' · '))).join('')+
            other.map(o=>`<button class="row" data-id="${esc(o.id)}">${icon('geo')}${esc(o.n)}</button>`).join('');
    }
    function routes(query) {
        if(blocked)return note(blocked);
        let text='';
        if(party.follow.length)text+=note('Reist mit · '+party.follow.map(m=>m.label).join(', '));
        if(party.wait.length)text+=note('Wartet · '+party.wait.map(m=>m.label+(get(m.at)?' ('+title(m.at)+')':'')).join(', '));
        let count=0;
        for(const g of groups){
            const list=g.options.filter(o=>includes([o.label,o.sub,...o.tags||[],get(o.to)?.type,mapped(o.to)?.title],query));
            if(!list.length)continue;
            count+=list.length;
            const shown=query?list:g.key==='archive'?[]:list.filter(o=>!o.more).slice(0,g.key==='out'?OUT_SHOWN:6);
            const extra=list.filter(o=>!shown.includes(o));
            if(shown.length)text+=small(g.label)+shown.map(o=>trip(o)).join('');
            if(extra.length)text+='<details><summary>'+esc(shown.length?'Mehr':g.label)+' ('+extra.length+')</summary>'+extra.map(o=>trip(o)).join('')+'</details>';
        }
        return text+(count?'':note('Keine passenden Wege.'));
    }
    const history=()=>small('Letzte Stationen')+(recent.map((id,i)=>station(id,String(i+1).padStart(2,'0'),path(id))).join('')||note('Noch keine Stationen vermerkt.'));
    return {options,shortcuts,shortcutsBar,station,detail,info,status,visits,tree,search,routes,history,travel};
}
