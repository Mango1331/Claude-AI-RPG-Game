// A deliberate expedition uses the existing search and ACTIVITY turn. Ordinary
// searches, tracks and contract quarry keep their existing meaning.
import {marksOf} from './movement.js';
import {rangeAt} from './ranges.js';
import {wildBusy, wildCampId, wildEncounter} from './wild_encounters.js';
import {discoverDungeon} from './wild_dungeons.js';
import {skirmishSite} from './local_danger.js';
import {standing} from './wild_arrival.js';
import {hash32} from '../util.js';

function options(s,r) {
    if (!r || s.places[s.scene.at]?.wildCamp || wildBusy(s)) return [];
    const choices=[];
    function add(key,label,sign,minutes,pop=null) {
        choices.push({key,label,hint:minutes+' min · '+sign,minutes,pop});
    }
    const remaining=new Map();
    for (const e of Object.values(s.entities)) {
        if (e.source?.why!=='wild hunt' || !standing(s,e)) continue;
        const key=e.source.population;
        remaining.set(key,(remaining.get(key)||0)+1);
    }
    for (const p of r.populations) {
        const survivors=remaining.get(p.key);
        add('hunt.'+hash32(p.key),'Hunt '+p.species,
            survivors ? 'Pick up the trail' : p.sign || 'Search the habitat',45,p);
    }
    return choices;
}

export function wildChoices(s,content) {
    if (!s?.scene?.at || !content) return [];
    return options(s,rangeAt(s,content)).map(({key,label,hint})=>({key,label,hint}));
}

// A bound menu selection is re-read against the current scene. The planner
// may refer to a public choice by its label only for a dedicated search.
// Never pass a model-supplied species, list of actors or level to generation.
export function expedition(s,content,c,ctx) {
    if (c.kind!=='search' || c.until || c.minutes || c.trailRef || c.via || c.after ||
        ctx.searchAt || ctx.env.commands.length!==1) return null;
    const r=rangeAt(s,content);
    if (!r || wildBusy(s) || s.places[s.scene.at]?.wildCamp) return null;
    const option=!c.mark && options(s,r).find(o=>o.label===c.what && (!c.wildRef || c.wildRef===o.key));
    if (!option) {
        if (c.wildRef || s.scene.at!==r.area) return null;
        const marks=marksOf(s,content);
        const mark=marks.find(t=>t.id===c.mark);
        if (c.mark && !mark) return null;
        const focus=String(mark?.text || c.what||'').trim().toLowerCase();
        const survey=!mark && focus==='local landmarks';
        const follows=sign=>sign && focus.includes(sign.toLowerCase());
        function connect(site,sign) {
            const matches=marks.filter(t=>t.text?.toLowerCase().includes(sign.toLowerCase()));
            const link=mark || (matches.length===1 && matches[0]);
            const place=site.events.find(e=>e.t==='place.created')?.d.place;
            if (link && place) place.realizes=link.id;
            return site;
        }
        if (r.camp && !s.places[wildCampId(r)] && (survey || follows(r.camp.sign))) {
            const camp=wildEncounter(s,content,'camp',r);
            if (camp) return connect({...camp,minutes:30,label:c.what},r.camp.sign);
        }
        if (r.ruin && (survey || follows(r.ruin.sign))) {
            const d=discoverDungeon(s,content,r);
            if (d) return connect({events:d.events,at:d.id,kind:'ruin',ids:[],note:d.name+' · '+d.detail,label:c.what,minutes:45},r.ruin.sign);
        }
        if (survey && skirmishSite(s,r,r.area)) {
            const help=wildEncounter(s,content,'adventurers',r);
            if (help) return {...help,minutes:15,label:c.what};
        }
        return null;
    }
    const {pop,minutes,label}=option;
    const mode='hunt';
    const result=wildEncounter(s,content,mode,r,pop?.key);
    return result && {...result,minutes,label,pop};
}
