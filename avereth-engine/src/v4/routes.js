// Atlas II. Read-only travel estimates in game units. Geometry uses the fixed
// coordinates of the published plates, never the size/zoom of a rendered map.
import {anchors,roads} from './routes_data.js';
import {navigationAddress, fixedAddress} from './geography.js';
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
const graph=new Map();
for(const [index,[a,b,land,name,points]] of roads.entries()){
    const length=points.slice(1).reduce((d,p,i)=>d+distance(points[i],p),0);
    for(const reverse of [false,true]){
        const [from,to]=reverse?[b,a]:[a,b];
        if(!graph.has(from))graph.set(from,[]);
        graph.get(from).push({...measure('road',length),from,to,land,name,index,reverse});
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
function paths(start,allowed){
    const best=new Map([[start,{minutes:0,legs:[]}]]),queue=new Set([start]);
    while(queue.size){
        let key;
        for(const id of queue)if(!key || best.get(id).minutes<best.get(key).minutes)key=id;
        queue.delete(key);
        const path=best.get(key);
        for(const leg of graph.get(key)||[]){
            if(!leg.to.startsWith('@') && !allowed.has(leg.to))continue;
            const minutes=path.minutes+leg.minutes;
            if((best.get(leg.to)?.minutes??Infinity)<=minutes)continue;
            best.set(leg.to,{minutes,legs:[...path.legs,leg]});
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

function end(s,id){
    const town=settlementOf(s,id),city=town && fixedAddress(s,town)?.id;
    const address=navigationAddress(s,id);
    const street=address && ['ward','service'].includes(address.type);
    const local=street?anchors[address.id]:null;
    const main=city || address?.id;
    // The start is outside the wall. Loose addresses use only the town
    // anchor on departure, never an invented street on a city plan.
    return {town,city,local,main,p:anchors[main],centre:id===town || id===town+'.verge'};
}
const access=a=>a.local?[measure('town',distance(a.local,[750,550]))]:[];
const sum=legs=>legs.reduce((n,l)=>n+l.minutes,0);
function itinerary(from,to,legs,paid=0){
    const total=sum(legs);
    const km=legs.every(l=>l.km!=null)?legs.reduce((n,l)=>n+l.km,0):null;
    return {from,to,legs,total,paid,minutes:total-paid,km};
}

// One short-lived search per origin for a menu. No cache across a fold,
// a changed discovery, a swipe, or another campaign.
export function routePlanner(s,content){
    let allowed;
    const trees=new Map();
    function road(a,b){
        if(!allowed){
            allowed=new Set();
            for(const p of Object.values(s.places))if(p.kind==='settlement' && knownPlace(s,p.id)){
                const key=fixedAddress(s,p.id)?.id;
                if(key)allowed.add(key);
            }
        }
        if((!a.startsWith('@')&&!allowed.has(a))||(!b.startsWith('@')&&!allowed.has(b)))return;
        if(!trees.has(a))trees.set(a,paths(a,allowed));
        return trees.get(a).get(b)?.legs;
    }
    function plan(from,to){
        if(!knownPlace(s,from)||!knownPlace(s,to))return null;
        const base=baseMinutes(s,content,from,to);
        const fallback=kind=>itinerary(from,to,[{kind,minutes:base}]);
        if(dungeonOf(s,from)||dungeonOf(s,to)||!base)return fallback('dungeon');
        const a=end(s,from),b=end(s,to);
        if(a.town && a.town===b.town){
            if(!a.city || !(a.local||a.centre) || !(b.local||b.centre))return fallback('estimate');
            const length=distance(a.local||[750,550],b.local||[750,550]);
            return itinerary(from,to,[measure('town',length)]);
        }
        if(!a.p||!b.p||a.main===b.main)return fallback('estimate');
        const route=a.city && b.city && road(a.city,b.city);
        // No path can be drawn from two anchors alone. An overland
        // estimate carries time and distance, never a line or a stop.
        const legs=route || [measure(a.city&&b.city?'road':'wild',distance(a.p,b.p))];
        if(!route && legs[0].kind==='road')legs[0].kind='overland';
        return itinerary(from,to,[...access(a),...legs,...access(b)]);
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
        if(!b.city)return;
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
                const tail=road(exit.to,b.city);
                if(!tail)continue;
                const route=itinerary(saved.at,to,[...(exit.minutes?[exit]:[]),...tail,...access(b)]);
                if(!best || route.minutes<best.minutes)best=route;
            }
            return best;
        }
    }
    return (at,to)=>{
        const saved=s.scene?.passage;
        if(saved && saved.at===at && at===s.scene.at && knownPlace(s,to) && knownPlace(s,saved.to)){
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
export const travelPlan=(s,content,from,to)=>routePlanner(s,content)(from,to);
const signature=plan=>plan.legs.map(l=>l.index??l.kind).join('/');
export function passageAt(plan,at,minutes){
    if(!plan || !minutes || !plan.legs.length || plan.legs[0].kind==='dungeon')return null;
    // Keep references, never map coordinates or a copy of the atlas.
    const steps=plan.legs.every(l=>l.kind==='road'||l.kind==='town') && plan.legs.map(l=>
        l.kind==='town'?['town',l.km,0,1,l.minutes]:[l.index,l.reverse,l.lo??0,l.hi??1,l.minutes]);
    return {at,from:plan.from,to:plan.to,total:plan.total,path:signature(plan),paid:Math.min(plan.total,plan.paid+minutes),
        ...(steps?{steps}:{})};
}
