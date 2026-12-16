import {travelPlan} from '../../v4/routes.js';
import {travelChoice} from '../../v4/travel_options.js';
import {dayPart} from '../../v4/settlement.js';
import {placeClass} from '../model/atmosphere.js';

// Typed drafts name an actual option. Free prose becomes a walk only after
// interpretation and resolution. A quote, diagnostic or naked place ID is never a label.
function confirmedWalk(events) {
    const commands=events.find(e=>e.t==='cmd.interpreted' && !e.d?.failed)?.d?.commands || [];
    return commands.find(c=>['go','journey.continue'].includes(c.type) && events.some(e=>
        e.t==='cmd.resolved' && e.d?.seq===c.seq && e.d?.type===c.type &&
        ['authorized','resolved'].includes(e.d.status)));
}

function route(o,from,to,s) {
    if(o.enter) return 'gate';
    if(from.frame==='dungeon'){
        if(o.group==='out') return 'return';
        if(to?.frame==='gate') return 'exit';
        const level=s.places[o.to]?.level;
        if(o.to?.new==='down' || (level && level!==s.places[from.place]?.level)) return 'stairs';
        return 'corridor';
    }
    if(o.scope==='action' || o.group==='here'){
        if(to?.frame==='inside') return 'entry';
        if(from.frame==='inside') return 'leave';
        if(from.frame==='street') return 'city';
    }
    if(o.to && s.scene.passage?.to===o.to)return 'road';
    if(to?.town && !from.town) return 'return';
    return 'road';
}

export function voyagePlan(api,selection) {
    const {state:s,content,events=[]}=api;
    if(!s?.scene?.at || !content || (selection && selection.kind!=='go')) return null;
    const c=selection ? null : confirmedWalk(events);
    if(!selection && !c) return null;
    const move=selection?.move ?? (c?.type==='journey.continue'?'continue':'go');
    const leg=events.findLast(e=>e.t==='outcome.recorded')?.d?.outcome?.auth?.go;
    const target=selection?.to ?? c?.to ?? leg?.to;
    let o=travelChoice(s,content,{kind:move,to:target,gate:selection?.gate ?? c?.relation==='approach',
        enter:selection?.enter ?? (c?.relation==='enter' && target===s.scene.at)});
    if(move==='continue' && typeof leg?.to==='string')
        o=travelChoice(s,content,{kind:'go',to:leg.to}) || o;
    const from=placeClass(s,content);
    if(!from || (!o && !c)) return null;
    // A narrated journey can be an open search for a place not known yet.
    // Use no target detail or destination-derived illustration in that case.
    if(!o) o={scope:from.town?'action':'destination'};
    const to=typeof o.to==='string' ? placeClass(s,content,o.to) : null;
    const mode=route(o,from,to,s);
    const descent=o.to?.new==='down' || s.places[o.to]?.level>s.places[from.place]?.level;
    // Older road rolls (e.g. s05) predate the halt flag. Retain only whether
    // the same travel step actually set off towards this declared place.
    const roll=events.findLast(e=>e.t==='pulse.rolled')?.d;
    const legacyLeg=roll?.v===1 && roll.exposure==='travel' && typeof o.to==='string' &&
        events.some(e=>e.t==='intent.set' && e.d.intent?.status==='active' && e.d.intent.place===o.to);
    return {
        mode, from:from.place, root:from.dungeon?.root,
        route:typeof o.to==='string'?travelPlan(s,content,from.place,o.to):null,
        legacyLeg, otherExposure:!!roll?.exposure && roll.exposure!=='travel',
        to:typeof o.to==='string'?o.to:null, destination:o.label || '',
        indoors:to?.frame==='inside', gate:!!o.gate,
        quiet:!!selection?.stealth || c?.manner?.kind==='stealth', descent,
        part:dayPart(s), terrain:from.motif || to?.motif,
    };
}

// A PULSE window can accompany a successful arrival (User33 M17/18).
// Only public evidence on the confirmed branch decides how the curtain opens.
export function voyageResult(plan,{state,events=[]}={}) {
    const at=state?.scene?.at;
    const moved=!!at && at!==plan.from && events.some(e=>e.t==='scene.moved' && e.d?.at===at);
    const pulse=events.findLast(e=>e.t==='pulse.outcome')?.d;
    const halt=(!!plan.to && state?.scene?.passage?.to===plan.to && events.some(e=>e.d?.passage)) ||
        (pulse || events.findLast(e=>e.t==='pulse.rolled')?.d)?.halt===true;
    const reached=plan.mode==='gate' ? state?.places?.[at]?.parent===plan.root : !plan.to || at===plan.to;
    const arrived=moved && reached && (plan.to || plan.mode==='gate');
    const status=!arrived && (halt || (moved && !reached)) ? 'halt' : moved ? 'moved' : 'still';
    return {status,pulse:!!pulse?.open,location:state?.places?.[at]?.name || ''};
}

// An open event may simply pass by. A different endpoint can also be the
// result of a trap. Only the confirmed outcome can trigger the PULSE signal.
export function pulseStop(plan,after,result=voyageResult(plan,after)) {
    if(result.status!=='halt' || !result.pulse || plan.otherExposure)return false;
    const outcome=after.events.findLast(e=>e.t==='pulse.outcome').d;
    return outcome.halt===true || (outcome.halt==null && !!plan.legacyLeg);
}
