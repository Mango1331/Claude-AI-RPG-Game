// A deliberate expedition uses the existing search and ACTIVITY turn. Ordinary
// searches, tracks and contract quarry keep their existing meaning.
import {rangeAt} from './ranges.js';
import {wildBusy, wildCampId, wildEncounter} from './wild_encounters.js';
import {discoverDungeon} from './wild_dungeons.js';
import {skirmishSite} from './local_danger.js';
import {standing} from './wild_arrival.js';
import {hash32} from '../util.js';

const span = ([low,high]) => low===high ? low : low+'–'+high;
const difficulty = p => 'Lv '+span(p.levels)+' · '+span(p.group)+' possible';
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
            survivors ? 'Pick up the trail · '+survivors+' still at large'
                : difficulty(p)+(p.sign?' · '+p.sign:''),45,p);
        if (!survivors && p.group[0]===1 && p.group[1]>1 && !s.places[r.area].umland_of)
            add('pack.'+hash32(p.key),'Track a group of '+p.species,
                'Lv '+span(p.levels)+' · '+span([2,p.group[1]])+' together · wait for crossing trails',90,p);
    }
    if (r.camp && !s.places[wildCampId(r)]) add('camp','Scout the watchfires',
        r.camp.sign+' · '+difficulty(r.camp),30);
    if (r.ruin && !Object.values(s.places).some(p=>p.ruin?.range===r.atlas))
        add('ruin','Trace the old masonry',r.ruin.sign+' · look for an entrance',45);
    if (skirmishSite(s,r,r.area)) add('voices','Follow the clash of weapons','Cries for help carry through the wind',15);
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
    const option=options(s,r).find(o=>o.label===c.what && (!c.wildRef || c.wildRef===o.key));
    if (!option) return null;
    const {key,pop,minutes,label}=option;
    if (key==='ruin') {
        const d=discoverDungeon(s,content,r);
        return d && {events:d.events,at:d.id,kind:'ruin',ids:[],note:d.name+' · '+d.detail,label,minutes};
    }
    const mode=key.startsWith('pack.')?'pack':pop?'hunt':key==='voices'?'adventurers':key;
    const result=wildEncounter(s,content,mode,r,pop?.key);
    return result && {...result,minutes,label,pop};
}
