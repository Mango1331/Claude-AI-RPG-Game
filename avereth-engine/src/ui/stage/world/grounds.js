// Browse only the public terrain already projected for the open country.
// A row changes the viewed plate. Travel still needs its usual route draft.
import {chartedTrip} from '../../../v4/atlas_access.js';
import {rangeSigns,signLabels} from '../wild.js';
import {terrainEstimate} from './projection.js';
import {esc} from './panel.js';
import {icon} from './icons.js';

export function huntingGrounds(model,content,land,{rank,sign}={},query=''){
    if (!model.visited.has(land)) return [];
    const band=content.rules.ranks.bands.find(r=>r.rank===rank);
    const rows=[];
    for (const {id,n,guide} of Object.values(model.db)) {
        if (!guide || model.chain(id)[1]!==land) continue;
        const {bands,levels,danger,risk}=terrainEstimate(id);
        const ranks=content.rules.ranks.bands.filter(r=>bands.some(([lo,hi])=>lo<=r.max && hi>=r.min)).map(r=>r.rank);
        const high=bands.at(-1)[1];
        if (rank==='start' ? high>3 || risk>2 : rank && !ranks.includes(rank)) continue;
        const signs=rangeSigns(id,band);
        if (sign && !signs.includes(sign)) continue;
        const notes=signs.map(k=>signLabels[k]).join(' · ');
        if (query && !(n+' '+notes).toLocaleLowerCase().includes(query)) continue;
        rows.push({id,name:n,rank:ranks.join('/'),levels,notes,danger,risk,high});
    }
    return rows.sort((a,b)=>a.high-b.high || a.risk-b.risk || a.name.localeCompare(b.name));
}

export function groundsPanel(model,content,land,filters,query,state){
    const rows=huntingGrounds(model,content,land,filters,query);
    const buttons=(kind,choices)=>Object.entries(choices).map(([v,label])=>
        `<button data-${kind}="${v}" aria-pressed="${filters[kind]===v}">${label}</button>`).join('');
    const filter=`<div class="grounds-filter" role="group" aria-label="Rank">
        ${buttons('rank',{start:'Beginner',F:'Rank F',E:'Rank E'})}</div>
        <div class="grounds-filter" role="group" aria-label="Reported signs">
        ${buttons('sign',{pack:'Packs',stone:'Old stone',smoke:'Smoke',hunters:'Hunters'})}</div>`;
    // The same route as the detail panel. Only preview rows on this page.
    // Avoid a second estimate for a known destination without an active route.
    const journey=r=>{
        const entry=model.entries.get(model.reverse.get(r.id));
        if(entry?.here) return ' · Here';
        const minutes=entry ? entry.travel.find(o=>o.minutes!=null)?.minutes
            : chartedTrip(state,content,r.name)?.option.minutes;
        return minutes==null ? '' : ' · '+minutes+' min';
    };
    const list=rows.slice(0,filters.count).map(r=>
        `<button class="row ground" data-id="${esc(r.id)}"><span class="badge">${esc(r.rank)}</span>
        <span class="name">${esc(r.name)}<em>Lv ${esc(r.levels)} · ${esc(r.danger)} danger${journey(r)}</em>
        ${r.notes?'<em>'+esc(r.notes)+'</em>':''}</span>${icon('next')}</button>`).join('');
    const more=rows.length-filters.count;
    return filter+`<p class="note" role="status">${esc(model.db[land].n)} · ${rows.length} grounds · estimates only</p>`
        +(list||'<p class="empty">No matches. Tap an active filter to clear it.</p>')
        +(more>0?`<button id="more-grounds">More grounds · ${more}</button>`:'');
}
