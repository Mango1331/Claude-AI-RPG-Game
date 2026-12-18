import { mapLabel } from './labels.js';
import {stageClock} from '../animation-clock.js';
import {geometry} from '../../../v4/routes.js';
// The animation consumes a route. It never writes to the game clock.
const clamp=x=>Math.max(0,Math.min(1,x));
const smooth=x=>x*x*(3-2*x);
const mix=(a,b,t)=>a+(b-a)*t;
const delta=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const point=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)];

// Map paid minutes back to the arc length of the corresponding leg.
// Access walks have no street geometry and never get an invented line.
export function printedRoad(index,model,plan){
    const route=plan?.route;
    if(!route || route.to!==plan.to || model.coarse || model.here!==plan.from || !model.entries.has(plan.to))return null;
    const points=[],names=new Set(),lands=new Set(),sections=[];
    let elapsed=0,walked=0,length=0;
    for(const leg of route.legs){
        const paid=clamp((route.paid-elapsed)/leg.minutes);
        elapsed+=leg.minutes;
        if(leg.kind==='town')continue;
        const path=geometry(leg);
        if(!path || !model.db[leg.land] ||
            [leg.from,leg.to].some(k=>!k.startsWith('@') && !model.db[k]) ||
            !index.roads.some(r=>r.land===leg.land && r.name===leg.name))return null;
        if(points.length && delta(points.at(-1),path[0])>.1)return null;
        sections.push({path,type:leg.type});
        names.add(mapLabel(leg.name));
        lands.add(leg.land);
        const size=path.slice(1).reduce((d,p,i)=>d+delta(path[i],p),0);
        length+=size;
        walked+=paid*size;
        points.push(...path.slice(points.length?1:0));
    }
    if(!length || walked>=length)return null;
    return {points,sections,name:[...names].join(' · '),start:walked/length,
        land:model.db[lands.size===1?[...lands][0]:'world'],lands:[...lands]};
}

// A way vignette with no geographic anchors or extra locations, for trips
// without a known atlas segment. Never draw this line on a geographic sheet.
export function vignette(mode='road'){
    const points=Array.from({length:101},(_,i)=>[i,4*Math.sin(i*.14)-.28*i]);
    return {points,name:'Route sketch',outdoors:['road','return'].includes(mode)};
}

function terrain(route,model){
    if(!route.land){
        if(!route.outdoors)return `<defs><pattern id="ap-blocks" width="12" height="10" patternUnits="userSpaceOnUse">
            <rect width="12" height="10" fill="#827560"/><path d="M0 0H12M0 5H12M3 0V5M9 5V10" stroke="#483e31" fill="none" stroke-width=".4"/>
            <path d="M0 .6H12M0 5.6H12" stroke="#ac9a7f" stroke-width=".5"/></pattern></defs>
            <rect x="-200" y="-200" width="500" height="500" fill="url(#ap-blocks)"/>`;
        let trees='';
        for(let i=0;i<140;i++){
            const x=(i*73%149)-23,y=(i*47%85)-54;
            if(Math.abs(y+.28*x-4*Math.sin(x*.14))<4)continue;
            trees+=`<path transform="translate(${x} ${y}) scale(${.6+i%4*.18})" d="M0 -3 1 -1H.6L1.7 1H.4V2H-.4V1H-1.6L-.6 -1H-1Z" fill="${i%2?'#376050':'#597456'}" stroke="#283e37" stroke-width=".2"/>`;
        }
        return `<rect x="-200" y="-200" width="500" height="500" fill="#c8b881"/>
            <path d="M-50 13Q10 -17 29 -6T120 -35L160 70H-60Z" fill="#b0af73"/>
            <path d="M-40 20Q11 -12 47 2T160 -41" fill="none" stroke="#769f9a" stroke-width="2"/>${trees}`;
    }
    const {land,points}=route;
    const [x,y,w,h]=land.box;
    const image=(id,[a,b,c,d])=>`<image href="${new URL('./plates/'+id+'.webp',import.meta.url).href}" x="${a}" y="${b}" width="${c}" height="${d}" preserveAspectRatio="none"/>`;
    const base=land.t==='world'?image('world-geo',land.box):image(land.id+'-geo',[x-w*.1,y-h*.1,w*1.2,h*1.2]);
    // Use detail illustrations only where the public atlas already has them.
    const areas=route.lands.filter(id=>model.visited.has(id)).flatMap(id=>model.children[id]||[]).map(id=>model.db[id]).filter(o=>o?.t==='scene' && o.d && o.box &&
        points.some(([a,b])=>a>=o.box[0] && a<=o.box[0]+o.box[2] && b>=o.box[1] && b<=o.box[1]+o.box[3]));
    return base+areas.slice(0,4).map((o,i)=>`<clipPath id="ap-area-${i}"><path d="${o.d}"/></clipPath>
        <g clip-path="url(#ap-area-${i})">${image(o.id,o.box)}</g>`).join('');
}

export function travelCamera(points,start=0,stopped=false,preview=false,panSeconds=21){
    const lens=[0];
    for(let i=1;i<points.length;i++)lens.push(lens[i-1]+delta(points[i-1],points[i]));
    const length=lens.at(-1);
    function at(t){
        const d=clamp(t)*length;
        let i=1;
        while(i<points.length-1 && lens[i]<d)i++;
        return {i,pos:point(points[i-1],points[i],(d-lens[i-1])/(lens[i]-lens[i-1]||1))};
    }
    const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]);
    const width=Math.max(1,Math.max(...xs)-Math.min(...xs));
    const height=Math.max(1,Math.max(...ys)-Math.min(...ys));
    const centre=[Math.min(...xs)+width/2,Math.min(...ys)+height/2];
    const overview=Math.min(160/width,78/height);
    return seconds=>{
        const zoom=preview?0:stopped?1:smooth(clamp((seconds-.25)/1.65));
        // Slow the pan gracefully on long waits. The flag is never reached
        // by the clock. Only the existing voyage result can end the journey.
        const t=stopped?start:preview?mix(start,1,smooth(clamp((seconds-.4)/7))):
            mix(start,1,.94*(1-Math.exp(-3*Math.max(0,seconds-.48)/panSeconds)));
        const {pos,i}=at(t),next=at(t+.035).pos,prev=at(t-.035).pos;
        const angle=Math.atan2(next[1]-prev[1],next[0]-prev[0]);
        const scale=overview*Math.max(5.2,Math.min(18,2.4/overview))**zoom;
        const eye=point(centre,pos,zoom);
        const lead=stopped?0:zoom*mix(39,-7,smooth(clamp(seconds/16)));
        // Ease the pan independently of the arrow, even at a switchback.
        const span=Math.max(.001,length*(clamp(t+.035)-clamp(t-.035)));
        const dx=120-eye[0]*scale-lead*(next[0]-prev[0])/span;
        const dy=74-eye[1]*scale-lead*(next[1]-prev[1])/span;
        return {scale,dx,dy,x:dx+pos[0]*scale,y:dy+pos[1]*scale,angle,t,i};
    };
}

export function followRoad(svg,route,model,started,{preview=false,still=false,panSeconds}={}){
    const {points}=route;
    const camera=travelCamera(points,route.start,route.stopped,preview,panSeconds);
    const path='M'+points.join(' ');
    const colors={pass:'#714563',forest:'#33673e',trail:'#6f5426',country:'#945c39',highway:'#985323'};
    const strokes=route.sections?.map(({path,type})=>`<path d="M${path.join(' ')}" vector-effect="non-scaling-stroke" stroke="${colors[type]}" stroke-width="2" stroke-dasharray="${type==='trail'?'1 6':'3 6'}"/>`).join('');
    svg.innerHTML=`<g class="ap-land">${terrain(route,model)}
        <g stroke-linecap="round" stroke-linejoin="round" fill="none">
            <path d="${path}" vector-effect="non-scaling-stroke" stroke="#482913" stroke-width="8"/>
            <path d="${path}" vector-effect="non-scaling-stroke" stroke="#ffdfa1" stroke-width="5.2"/>
            ${strokes||`<path d="${path}" vector-effect="non-scaling-stroke" stroke="#985323" stroke-width="1.7" stroke-dasharray="3 6"/>`}
            <path class="ap-wake" vector-effect="non-scaling-stroke" stroke="#098a9d" stroke-width="4"/>
        </g></g>
        <defs><radialGradient id="wayGlow"><stop stop-color="#fffddd"/><stop offset=".35" stop-color="#fec664" stop-opacity=".85"/><stop offset="1" stop-color="#f89225" stop-opacity="0"/></radialGradient></defs>
        <g class="ap-nodes">${(route.sections||[]).slice(1).map(()=>'<path d="M0 -5L5 0L0 5L-5 0Z" fill="#ffdb80" stroke="#603530" stroke-width="1.5"/>').join('')}</g>
        <g class="ap-flag" stroke="#4e2617" stroke-width="2.3" stroke-linejoin="round">
            <path fill="#f36432" d="M0 0V-21L15 -15 0 -11Z"/><circle r="3" fill="#ffe1a0"/>
        </g>
        <g class="ap-arrow">
            <circle r="27" fill="url(#wayGlow)"/>
            <circle r="13" fill="#174051" stroke="#fff3ac" stroke-width="2.5"/>
            ${route.stopped?'<circle r="18" stroke="#ffcd75" stroke-width="3" fill="none"/><circle r="6" fill="#fff6d2"/>':'<path d="M11 0-7 -8-4 0-7 8Z" fill="#edfcff" stroke="#99dfff"/>'}
        </g>${preview?'<rect x="3" y="126" width="100" height="19" fill="#10192be8" rx="3"/><text x="53" y="139" fill="#ffeca5" text-anchor="middle" font-size="10">Route preview</text>':''}`;
    const land=svg.querySelector('.ap-land'),arrow=svg.querySelector('.ap-arrow');
    const wake=svg.querySelector('.ap-wake'),flag=svg.querySelector('.ap-flag');
    const end=points.at(-1);
    const nodes=svg.querySelectorAll('.ap-nodes path');
    let frame,last=started,seconds=0,visible=true,observer,closed=false;
    function tick(now){
        if(closed||!visible||!svg.isConnected)return;
        const moving=!route.stopped&&!still;
        if(moving&&(!preview||seconds<7.5))frame=stageClock.request(tick);
        if(moving && seconds>0 && now-last<32)return;
        seconds+=Math.min(.1,Math.max(0,now-last)/1000);
        last=now;
        const {scale,dx,dy,x,y,angle,i}=camera(still?0:seconds);
        land.setAttribute('transform',`translate(${dx} ${dy}) scale(${scale})`);
        arrow.setAttribute('transform',`translate(${x} ${y}) rotate(${angle*180/Math.PI})`);
        flag.setAttribute('transform',`translate(${dx+end[0]*scale} ${dy+end[1]*scale})`);
        nodes.forEach((node,j)=>{
            const [a,b]=route.sections[j+1].path[0];
            node.setAttribute('transform',`translate(${dx+a*scale} ${dy+b*scale})`);
        });
        const through=points.slice(0,i);
        wake.setAttribute('d','M'+through.join(' ')+' '+[(x-dx)/scale,(y-dy)/scale]);
    }
    tick(performance.now());
    if(!still&&!route.stopped){
        observer=new IntersectionObserver(([entry])=>{
            if(closed||visible===entry.isIntersecting)return;
            visible=entry.isIntersecting;
            stageClock.cancel(frame);
            if(visible){last=performance.now();tick(last)}
        });
        observer.observe(svg);
    }
    return ()=>{closed=true;observer?.disconnect();stageClock.cancel(frame)};
}
