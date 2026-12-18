import {readFileSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
import {load} from '../combat.mjs';
import {travelPlan} from '../../../src/v4/routes.js';
import {atlasPlaces} from '../../../src/v4/geography.js';
import {roadWindows,roadEvidence} from '../../../src/v4/road_exposure.js';
import {pulseWindow,roadPulse} from '../../../src/v4/pulse.js';
import {dayPart} from '../../../src/v4/settlement.js';
import {ENGINE_VERSION} from '../../../src/util.js';
import {create,fixtureState} from './atlas.mjs';
import {integer,positive,resolve} from './profiles.mjs';

const content = await load();
const round = n => Number(n.toFixed(4));
const typeOf = leg => leg.type ?? leg.kind;

// Only until the FIRST opening. On the all-misses path the count is known.
// Never turn a candidate into a guaranteed encounter, halt or reward.
function exposure(state, plan, {seed,startMinute,misses}) {
    const proxy = plan.legs.some(l=>l.kind==='fixture');
    if (!proxy && !plan.legs.some(l=>['road','wild','overland'].includes(l.kind))) return null;
    if (!Number.isSafeInteger(startMinute+plan.minutes) || plan.minutes > 45*100000)
        throw Error('Trip exceeds lab window budget or clock precision');
    const windows = [...roadWindows(seed,startMinute,plan.minutes)];
    const evidence = roadEvidence(state,plan);
    const decision = proxy ? null : roadPulse(
        {...state, meta:{seed}, pulse:{counts:{outdoor:misses},recent:[]}, turn:1},
        content, {type:'travel',leg:{seq:1,go:{to:plan.to},minute:startMinute}}, plan);
    const checks = decision?.road.checks ?? [];
    let quiet = 1;
    if (!proxy) for (const [i,{after}] of windows.entries()) {
        const phase = dayPart({clock:{minute:startMinute+after}});
        const chance = pulseWindow(content,'travel',phase,null,misses+i);
        const p = Math.min(content.rules.pulse.additive.cap, Math.max(0,chance.p+evidence(after).modifier));
        quiet *= 1-p/100;
    }
    return {proxy, expectedCandidates:round(plan.minutes/45), candidates:windows.map(w=>w.after),
        anyOpenEstimate:proxy ? null : round(1-quiet), checks:proxy ? null : checks,
        haltMinute:decision?.halt ? decision.road.site.after : null};
}

function summary(state,plan,context) {
    if (!plan) return null;
    return {minutes:plan.minutes,km:plan.km == null ? null : round(plan.km),
        legs:plan.legs.map(l=>({type:typeOf(l),index:l.index,from:l.from,to:l.to,
            name:l.name,km:l.km == null ? null : round(l.km),minutes:l.minutes})),
        pulse:exposure(state,plan,context)};
}

function linksFor(mode, links=[]) {
    if (!Array.isArray(links)) throw Error('Expected links array');
    return links.filter(l=>l.mode===mode).map(({from,to,km})=>{
        if (from===to || [from,to].some(id=>atlasPlaces.get(id)?.kind!=='settlement'))
            throw Error('Fixture terminals must be distinct Atlas settlements');
        return {from,to,km:positive(km,'fixture km'),type:mode};
    });
}

// One stop, serialized and read back. The frozen planner retains the
// original profile. No new trip from a fictitious coordinate or second fare.
function interrupt(engine,state,plan,atMinute,prefer) {
    integer(atMinute,'interruptAt',1);
    if (atMinute>plan.minutes) throw Error('Stop exceeds route time');
    const at = 'lab.halt';
    const passage = JSON.parse(JSON.stringify(engine.passageAt(plan,at,atMinute)));
    const stopped = {scene:{at,passage},places:{...state.places,[at]:{id:at,kind:'site',known:'visited'}}};
    const onward = engine.travelPlan(stopped,content,at,plan.to,{prefer});
    // A scheduled line has no automatic return right. Do not model a
    // mid-town turn as an exit from the last road.
    const back = plan.legs.every(l=>['road','wild','overland'].includes(l.kind)) ?
        engine.travelPlan(stopped,content,at,plan.from,{prefer}) : null;
    return {paidMinutes:passage.paid, path:passage.path, resumeMinutes:onward.minutes,
        returnMinutes:back?.minutes ?? null, elapsedReturning:back ? passage.paid+back.minutes : null};
}

export function simulate(input) {
    const {id,from,to,known,prefer='fast',seed=7,startMinute=480,misses=0,
        fareGold=null,interruptAt,deadlineMinute} = input;
    if (typeof from!=='string' || typeof to!=='string' || from===to ||
        !['fast','sheltered'].includes(prefer) || (known!=null && !Array.isArray(known)))
        throw Error('Check endpoints, known and prefer');
    if (fareGold!=null) integer(fareGold,'fareGold');
    if (deadlineMinute!=null) integer(deadlineMinute,'deadlineMinute');
    const context = {seed:integer(seed,'seed'),startMinute:integer(startMinute,'startMinute'),
        misses:integer(misses,'misses')};
    const profile = resolve(content,input);
    const state = fixtureState(from,to,known);
    const links = profile.network==='land' ? [] : linksFor(profile.mode,input.links);
    const engine = create({...profile,links});
    const foot = travelPlan(state,content,from,to);
    const result = {id,scenario:input,engine:ENGINE_VERSION,experimental:true,from,to,prefer,context,profile,
        reference:summary(state,foot,context)};
    const plan = engine.travelPlan(state,content,from,to,{prefer});
    if (!plan || (!profile.canWalk && !plan.legs.some(l=>['road','fixture'].includes(l.kind))))
        return {...result,reachable:false,reason:'no-compatible-known-route',
            trip:null,savedMinutes:null,economy:null,progression:null};
    const arrivalMinute = startMinute+plan.minutes;
    const price = fareGold ?? (profile.canWalk ? 0 : null);
    const trip = summary(state,plan,context);
    if (interruptAt === plan.minutes) throw Error('Manual stop must be before arrival');
    const stopAt = interruptAt==='pulse' ? trip.pulse?.haltMinute : interruptAt;
    return {...result,reachable:true,trip,
        savedMinutes:foot ? foot.minutes-plan.minutes : null,
        economy:{fareGold:price,goldDelta:price==null ? null : -price,quotedOnly:true},
        progression:{plannedMinutes:plan.minutes,arrivalMinute,
            minutesToDecision:Math.min(stopAt ?? plan.minutes,trip.pulse?.haltMinute ?? plan.minutes),
            slackMinutes:deadlineMinute==null ? null : deadlineMinute-arrivalMinute},
        stop:stopAt==null ? null : interrupt(engine,state,plan,stopAt,prefer)};
}

if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
    const config = JSON.parse(readFileSync(process.argv[2] ?? new URL('samples.json',import.meta.url),'utf8'));
    for (const sample of config.cases ?? [config])
        console.log(JSON.stringify(simulate({...config.defaults,...sample})));
}
