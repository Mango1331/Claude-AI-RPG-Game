// Atlas II. Read-only travel estimates in game units. Geometry uses the fixed
// coordinates of the published plates, never the size/zoom of a rendered map.
import {anchors,roads} from './routes_data.js';
import {navigationAddress, fixedAddress, atlasPlaces, parentOf} from './geography.js';
import {knownPlace} from './place_book.js';
import {settlementOf} from './domain.js';
import {dungeonOf} from './dungeon.js';
import {habitatOf} from './population.js';

export const scales={
    road:{unitsPerKm:15,kph:5,min:10}, // one typical link (75 units) ≈ one hour
    wild:{unitsPerKm:15,kph:3,min:15},
    town:{unitsPerKm:900,kph:4,min:5}, // independent 1500 × 1100 street plans
};
const distance=([x,y],[a,b])=>Math.hypot(x-a,y-b);
function measure(kind,length){
    const scale=scales[kind],km=length/scale.unitsPerKm;
    return {kind,km,minutes:Math.max(scale.min,5*Math.round(12*km/scale.kph))};
}
// Relative exposure is public road character, never a hidden local danger
// rating. Speeds are km/h. An absent speed explicitly excludes that mode.
export const ways={
    highway:{label:'Trade route',foot:5,horse:10,coach:8,exposure:.7},
    country:{label:'Highway',foot:5,horse:8,coach:6,exposure:1},
    forest:{label:'Forest road',foot:4,horse:6,exposure:1.3},
    trail:{label:'Narrow trail',foot:3.5,exposure:1.45},
    pass:{label:'Mountain pass',foot:3,horse:4,exposure:1.6},
    wild:{label:'Wilderness',foot:3,exposure:1.5},
    overland:{label:'Estimated overland route',foot:3,exposure:1.25},
    town:{label:'City route',foot:4,exposure:.35},
    local:{label:'Local way',foot:4,exposure:1},
};
function roadType(name,spans){
    if(/straße|markt|Postweg|Salzzug/i.test(name))return 'highway';
    if(/pass|treppe|grat|stufen|kamm|Kalkhöhen|Fjordhang/i.test(name))return 'pass';
    if(/pfad|steig|steg|tritt/i.test(name))return 'trail';
    if(/tann|hain/i.test(name) || spans.every(([,id])=>['w','p'].includes(atlasPlaces.get(id)?.biome)))return 'forest';
    return 'country';
}
const gate=id=>atlasPlaces.get(id)?.type==='D';
const graph=new Map();
for(const [index,[a,b,land,name,points,spans]] of roads.entries()){
    const length=points.slice(1).reduce((d,p,i)=>d+distance(points[i],p),0);
    const type=roadType(name,spans),km=length/scales.road.unitsPerKm;
    for(const reverse of [false,true]){
        const [from,to]=reverse?[b,a]:[a,b];
        if(!graph.has(from))graph.set(from,[]);
        graph.get(from).push({kind:'road',type,km,minutes:duration(type,km,'foot'),from,to,land,name,index,reverse});
    }
}
// Fractions refer to the full printed arc in the direction of travel.
// A second turn can therefore reverse a fragment without rounding it to a node.
function fragment(edge,lo,hi,minutes){
    return {...edge,lo,hi,km:edge.km*(hi-lo),minutes};
}
function full(index,reverse){
    const row=roads[index];
    return row && graph.get(row[reverse?1:0])?.find(e=>e.index===index);
}
export function geometry(leg){
    if(leg.kind!=='road')return null;
    const points=roads[leg.index][4];
    const line=leg.reverse?[...points].reverse():points;
    if(leg.lo==null)return line;
    const length=line.slice(1).reduce((d,p,i)=>d+distance(line[i],p),0);
    const out=[];
    let walked=0;
    for(let i=1;i<line.length;i++){
        const a=line[i-1],b=line[i],size=distance(a,b);
        const point=t=>a.map((x,j)=>x+(b[j]-x)*t);
        const lo=Math.max(0,(leg.lo*length-walked)/size);
        const hi=Math.min(1,(leg.hi*length-walked)/size);
        if(hi>lo){
            if(!out.length)out.push(point(lo));
            out.push(point(hi));
        }
        walked+=size;
    }
    return out;
}

// Dijkstra on published links only. The pass junctions are geometry,
// never player-visible places. A hidden stop cannot unlock a shortcut.
function duration(type,km,mode){
    const speed=ways[type][mode];
    return speed?Math.max(scales.road.min,5*Math.round(12*km/speed)):null;
}
function paths(start,allowed,mode,prefer){
    const cost=leg=>prefer==='sheltered'?leg.minutes*ways[leg.type].exposure:leg.minutes;
    const best=new Map([[start,{score:0,legs:[]}]]),queue=new Set([start]);
    while(queue.size){
        let key;
        for(const id of queue)if(!key || best.get(id).score<best.get(key).score)key=id;
        queue.delete(key);
        const path=best.get(key);
        if(key!==start && gate(key))continue; // a gate is never a through road
        for(const edge of graph.get(key)||[]){
            const minutes=duration(edge.type,edge.km,mode);
            if(!minutes)continue;
            const leg=mode==='foot'?edge:{...edge,minutes};
            if(!leg.to.startsWith('@') && !allowed.has(leg.to))continue;
            const score=path.score+cost(leg);
            if((best.get(leg.to)?.score??Infinity)<=score)continue;
            best.set(leg.to,{score,legs:[...path.legs,leg]});
            queue.add(leg.to);
        }
    }
    return best;
}
export function baseMinutes(s,content,from,to){
    const t=content.rules.time.engine_clock;
    if(s.scene?.approaching && s.scene.approaching===to)return 0;
    const sf=settlementOf(s,from),hf=sf?null:habitatOf(s,from);
    const local=sf?sf===settlementOf(s,to):!settlementOf(s,to)&&hf&&hf===habitatOf(s,to);
    return local?t.go_min_same_settlement:t.go_min_elsewhere;
}

// MV-01: a place the story made inside a charted area (a willow stand in the
// Fringe) has no plate address of its own. It lies at its nearest charted
// ancestor, one local stretch away. Never above a realm or past a settlement.
function chartedAncestor(s,id){
    for(let n=0,at=s.places[id]?.parent;at && at!==id && n<10;n++,at=s.places[at]?.parent){
        const p=s.places[at];
        if(!p || p.kind==='realm' || p.kind==='settlement')return;
        const row=navigationAddress(s,at);
        if(row)return row.type==='realm'?undefined:row;
    }
}
function end(s,id){
    const town=settlementOf(s,id),city=town && fixedAddress(s,town)?.id;
    const own=navigationAddress(s,id);
    const inner=!own && !town && !dungeonOf(s,id) ? chartedAncestor(s,id) : null;
    const address=own || inner;
    const street=address && ['ward','service'].includes(address.type);
    const local=street?anchors[address.id]:null;
    const main=gate(address?.id)?address.id:city || address?.id;
    // The start is outside the wall. Loose addresses use only the town
    // anchor on departure, never an invented street on a city plan.
    const area=city?atlasPlaces.get(atlasPlaces.get(city)?.detail):address;
    const terrain=parentOf(area,'wilderness')?.biome;
    return {town,city,local,main,terrain,inner:!!inner,p:anchors[main],centre:id===town || id===town+'.verge'};
}
// Estimate a detour from known endpoints only. No hidden road search,
// unnamed straight-line geometry or invented intermediate biomes.
function crossCountry(a,b){
    const drag=t=>t && 'hrivco'.includes(t)?1.45:t && 'pwml'.includes(t)?1.2:1;
    const factor=1.3*(drag(a.terrain)+drag(b.terrain))/2;
    const leg=measure('wild',distance(a.p,b.p)*factor);
    if(a.city && b.city)leg.kind='overland';
    return leg;
}
const access=a=>a.local?[measure('town',distance(a.local,[750,550]))]:[];
// The local stretch between a charted area and a place inside it (MV-01).
const nearby=(a,content)=>a.inner?[{kind:'local',minutes:content.rules.time.engine_clock.go_min_same_settlement}]:[];
const sum=legs=>legs.reduce((n,l)=>n+l.minutes,0);
function itinerary(from,to,legs,paid=0){
    const total=sum(legs);
    const km=legs.every(l=>l.km!=null)?legs.reduce((n,l)=>n+l.km,0):null;
    return {from,to,legs,total,paid,minutes:total-paid,km};
}

// One short-lived search per origin for a menu. No cache across a fold,
// a changed discovery, a swipe, or another campaign.
export function routePlanner(s,content,{mode='foot',prefer='fast'}={}){
    let allowed;
    const trees=new Map();
    const crossings=new Map();
    if(mode==='foot')for(const q of Object.values(s.quests||{})){
        const p=q.passage;
        if(!p || !q.history?.some(h=>h.status==='active') ||
            !['disabled','destroyed'].includes(s.features?.[p.requiresDisabled]?.status))continue;
        crossings.set(JSON.stringify(p.ends),p);
    }
    function road(a,b){
        if(!allowed){
            allowed=new Set();
            for(const p of Object.values(s.places))if(knownPlace(s,p.id) && (p.kind==='settlement'||gate(p.atlas)||p.dungeon?.real)){
                const key=fixedAddress(s,p.id)?.id;
                if(key)allowed.add(key);
            }
        }
        if((!a.startsWith('@')&&!allowed.has(a))||(!b.startsWith('@')&&!allowed.has(b)))return;
        if(!trees.has(a))trees.set(a,paths(a,allowed,mode,prefer));
        return trees.get(a).get(b)?.legs;
    }
    function plan(from,to){
        if(!knownPlace(s,from)||!knownPlace(s,to))return null;
        const base=baseMinutes(s,content,from,to);
        const fallback=kind=>itinerary(from,to,[{kind,minutes:base}]);
        const start=dungeonOf(s,from),goal=dungeonOf(s,to);
        if(!base || (start && start===goal))return fallback('dungeon');
        const a=end(s,start||from),b=end(s,goal||to);
        if((start && (!gate(a.main)||!knownPlace(s,start))) ||
           (goal && (!gate(b.main)||!knownPlace(s,goal))))return fallback('dungeon');
        if(a.town && a.town===b.town){
            if(!a.city || !(a.local||a.centre) || !(b.local||b.centre))return fallback('estimate');
            const length=distance(a.local||[750,550],b.local||[750,550]);
            return itinerary(from,to,[measure('town',length)]);
        }
        // A loose roadside site has no coordinates. For a foreign destination
        // estimate from the last charted point on this side, never a local hop.
        if(!a.p && b.p && mode==='foot' && s.places[from].realm!==s.places[to].realm){
            for(const id of [...(s.scene.history||[])].reverse()){
                if(!knownPlace(s,id) || s.places[id].realm!==s.places[from].realm)continue;
                const origin=end(s,id);
                if(origin.p)return itinerary(from,to,[crossCountry(origin,b)]);
            }
        }
        if(!a.p||!b.p||a.main===b.main)return fallback('estimate');
        const route=road(a.main,b.main);
        if(!route && mode!=='foot')return null;
        // No path can be drawn from two anchors alone. An overland
        // estimate carries time and distance, never a line or a stop.
        const legs=route || [crossCountry(a,b)];
        // Only the measured wild approach to this exact destination. No road arcs,
        // other sites, dungeon entrances or new knowledge are inferred.
        const link=!route && !start && !goal && crossings.get(JSON.stringify(a.town?[a.town,to]:[b.town,from]));
        if(link && legs[0].kind==='wild' && link.detour===legs[0].minutes && link.minutes<legs[0].minutes)
            legs[0]={kind:'wild',minutes:link.minutes,km:link.km,crossing:link.source,saved:link.detour-link.minutes};
        return itinerary(from,to,[...nearby(a,content),...access(a),...legs,...access(b),...nearby(b,content)]);
    }
    function restore(saved){
        if(!knownPlace(s,saved.from))return;
        if(!saved.steps)return plan(saved.from,saved.to); // Atlas II
        const legs=[];
        for(const [key,back,lo,hi,minutes] of saved.steps){
            if(key==='town'){
                legs.push({kind:'town',km:back,minutes});
                continue;
            }
            const edge=full(key,back);
            if(!edge || !road(edge.from,edge.to) || !(0<=lo && lo<hi && hi<=1) || !(minutes>0))return;
            legs.push(fragment(edge,lo,hi,minutes));
        }
        return itinerary(saved.from,saved.to,legs);
    }
    function turn(saved,original,to){
        const b=end(s,to);
        if(!b.city && !gate(b.main))return;
        let spent=saved.paid;
        for(const leg of original.legs){
            if(spent>leg.minutes){spent-=leg.minutes;continue;}
            if(leg.kind!=='road')return;
            const edge=full(leg.index,leg.reverse),back=full(leg.index,!leg.reverse);
            const first=leg.lo??0,last=leg.hi??1;
            const pos=first+(last-first)*spent/leg.minutes;
            // Both exits of the physical edge, even if the previous trip
            // itself started halfway along it. Preserve paid integer minutes.
            const exits=[
                fragment(back,1-pos,1,Math.round(first*edge.minutes)+spent),
                fragment(edge,pos,1,leg.minutes-spent+Math.round((1-last)*edge.minutes)),
            ];
            let best;
            for(const exit of exits){
                const tail=road(exit.to,b.main);
                if(!tail)continue;
                const route=itinerary(saved.at,to,[...(exit.minutes?[exit]:[]),...tail,...access(b),...nearby(b,content)]);
                if(!best || route.minutes<best.minutes)best=route;
            }
            return best;
        }
    }
    return (at,to)=>{
        const saved=s.scene?.passage;
        if(saved && mode!=='foot')return null;
        if(saved && saved.at===at && at===s.scene.at && knownPlace(s,to) && knownPlace(s,saved.to)){
            // No arc to project. Keep the two distances in minutes on
            // this same track. A second reversal adds the unwalked tail
            // of the previous direction, never a new quote from the halt.
            const kind=saved.path?.split('/').find(k=>['wild','overland','estimate'].includes(k));
            if(kind && knownPlace(s,saved.from)){
                const origin=end(s,saved.from);
                const back=saved.from===to || (origin.centre && origin.town===to);
                if(back && to!==saved.to){
                    const minutes=(saved.tail??0)+saved.paid;
                    return {...itinerary(saved.to,to,[{kind,minutes}]),tail:saved.total-saved.paid};
                }
                if(to===saved.to && saved.tail!=null){
                    return {...itinerary(saved.from,to,[{kind,minutes:saved.total}],saved.paid),tail:saved.tail};
                }
            }
            // An uncharted trip to an address can end at its town gate.
            // Credit the same outstanding approach, even without an arc.
            if(saved.path==='estimate' && settlementOf(s,saved.to)===to)
                return itinerary(at,to,[{kind:'estimate',minutes:saved.total}],saved.paid);
            const original=restore(saved);
            if(original && original.total===saved.total && signature(original)===saved.path){
                if(saved.to===to)return {...original,paid:saved.paid,minutes:saved.total-saved.paid};
                const changed=turn(saved,original,to);
                if(changed)return changed;
            }
            // No safe geometry after an incompatible map or knowledge change.
            if(saved.to===to)return itinerary(at,to,[{kind:'estimate',minutes:saved.total}],saved.paid);
        }
        return plan(at,to);
    };
}
export const travelPlan=(s,content,from,to,options)=>routePlanner(s,content,options)(from,to);
const signature=plan=>plan.legs.map(l=>l.index??l.kind).join('/');
export function passageAt(plan,at,minutes){
    if(!plan || !minutes || !plan.legs.length || plan.legs[0].kind==='dungeon')return null;
    // Keep references, never map coordinates or a copy of the atlas.
    const steps=plan.legs.every(l=>l.kind==='road'||l.kind==='town') && plan.legs.map(l=>
        l.kind==='town'?['town',l.km,0,1,l.minutes]:[l.index,l.reverse,l.lo??0,l.hi??1,l.minutes]);
    return {at,from:plan.from,to:plan.to,total:plan.total,path:signature(plan),paid:Math.min(plan.total,plan.paid+minutes),
        ...(steps?{steps}:{}),...(plan.tail!=null?{tail:plan.tail}:{})};
}
