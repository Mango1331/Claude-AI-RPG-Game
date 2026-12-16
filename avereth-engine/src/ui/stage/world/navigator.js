// The arrow belongs only to the narrated interlude. Never expose a position,
// distance, duration or arrival to the journal, atlas, composer or engine.
const clamp=x=>Math.max(0,Math.min(1,x));
const smooth=x=>x*x*(3-2*x);
const mix=(a,b,t)=>a+(b-a)*t;
const delta=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
const point=(a,b,t)=>[mix(a[0],b[0],t),mix(a[1],b[1],t)];

// Use a single printed road, in either direction. A town is an area anchor
// for a gate or address. Do not solve a route or reveal intermediate stops.
export function printedRoad(index,model,plan){
    if(!plan?.to || model.coarse || model.here!==plan.from)return null;
    const {db,links,chain}=model;
    const anchor=id=>id && db[id] && chain(id).map(k=>db[k]).find(o=>db[o?.up]?.t==='realm' && o.p);
    const from=anchor(model.at),to=anchor(links.get(plan.to));
    if(!from || !to || from===to || from.up!==to.up)return null;
    const routes=[];
    for(const road of index.roads){
        if(road.land!==from.up)continue;
        const a=road.stops.indexOf(from.n),b=road.stops.indexOf(to.n);
        if(a<0 || b<0 || a===b)continue;
        const lo=Math.min(a,b),hi=Math.max(a,b);
        const points=road.points.slice(lo,hi+1);
        // Keep only direct sections (unlabelled bends are fine).
        if(road.stops.slice(lo+1,hi).some(Boolean) || points.length<2)continue;
        if(a>b)points.reverse();
        if(delta(points[0],from.p)>.1 || delta(points.at(-1),to.p)>.1)continue;
        routes.push({points,name:road.name,land:db[road.land]});
    }
    return routes.length===1?routes[0]:null;
}

// A way vignette with no geographic anchors or extra locations, for trips
// without a known atlas segment. Never draw this line on a geographic sheet.
export function vignette(mode='road'){
    const points=Array.from({length:101},(_,i)=>[i,4*Math.sin(i*.14)-.28*i]);
    return {points,name:'Wegskizze',outdoors:['road','return'].includes(mode)};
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
    const base=image(land.id+'-geo',[x-w*.1,y-h*.1,w*1.2,h*1.2]);
    // Use detail illustrations only where the public atlas already has them.
    const areas=(model.children[land.id]||[]).map(id=>model.db[id]).filter(o=>o?.t==='scene' && o.d && o.box &&
        points.some(([a,b])=>a>=o.box[0] && a<=o.box[0]+o.box[2] && b>=o.box[1] && b<=o.box[1]+o.box[3]));
    return base+areas.slice(0,4).map((o,i)=>`<clipPath id="ap-area-${i}"><path d="${o.d}"/></clipPath>
        <g clip-path="url(#ap-area-${i})">${image(o.id,o.box)}</g>`).join('');
}

export function travelCamera(points){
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
        const zoom=smooth(clamp((seconds-.25)/1.65));
        // Slow the pan gracefully on long waits. The flag is never reached
        // by the clock. Only the existing voyage result can end the journey.
        const t=.94*(1-Math.exp(-Math.max(0,seconds-.48)/31));
        const {pos,i}=at(t),next=at(t+.035).pos,prev=at(t-.035).pos;
        const angle=Math.atan2(next[1]-prev[1],next[0]-prev[0]);
        const scale=overview*5.2**zoom;
        const eye=point(centre,pos,zoom);
        const lead=zoom*mix(39,-7,smooth(clamp(seconds/16)));
        // Ease the pan independently of the arrow, even at a switchback.
        const span=Math.max(.001,length*(clamp(t+.035)-clamp(t-.035)));
        const dx=120-eye[0]*scale-lead*(next[0]-prev[0])/span;
        const dy=74-eye[1]*scale-lead*(next[1]-prev[1])/span;
        return {scale,dx,dy,x:dx+pos[0]*scale,y:dy+pos[1]*scale,angle,t,i};
    };
}

export function followRoad(svg,route,model,started){
    const {points}=route;
    const camera=travelCamera(points);
    const path='M'+points.join(' ');
    svg.innerHTML=`<g class="ap-land">${terrain(route,model)}
        <g stroke-linecap="round" stroke-linejoin="round" fill="none">
            <path d="${path}" vector-effect="non-scaling-stroke" stroke="#482913" stroke-width="8"/>
            <path d="${path}" vector-effect="non-scaling-stroke" stroke="#ffdfa1" stroke-width="5.2"/>
            <path d="${path}" vector-effect="non-scaling-stroke" stroke="#985323" stroke-width="1.7" stroke-dasharray="3 6"/>
            <path class="ap-wake" vector-effect="non-scaling-stroke" stroke="#2087ff" stroke-width="5"/>
        </g></g>
        <g class="ap-flag" stroke="#4e2617" stroke-width="2.3" stroke-linejoin="round">
            <path fill="#f36432" d="M0 0V-21L15 -15 0 -11Z"/><circle r="3" fill="#ffe1a0"/>
        </g>
        <g class="ap-arrow">
            <circle r="21" fill="#128dff44" stroke="#77eaff" stroke-width="1"/>
            <circle r="14" fill="#0956b6" stroke="#fff9da" stroke-width="2.5"/>
            <path d="M11 0-7 -8-4 0-7 8Z" fill="#edfcff" stroke="#99dfff"/>
        </g>`;
    const land=svg.querySelector('.ap-land'),arrow=svg.querySelector('.ap-arrow');
    const wake=svg.querySelector('.ap-wake'),flag=svg.querySelector('.ap-flag');
    const end=points.at(-1);
    let frame,last=-Infinity;
    function tick(now){
        if(!svg.isConnected)return;
        frame=requestAnimationFrame(tick);
        if(now-last<32 || document.hidden)return;
        last=now;
        const {scale,dx,dy,x,y,angle,i}=camera((now-started)/1000);
        land.setAttribute('transform',`translate(${dx} ${dy}) scale(${scale})`);
        arrow.setAttribute('transform',`translate(${x} ${y}) rotate(${angle*180/Math.PI})`);
        flag.setAttribute('transform',`translate(${dx+end[0]*scale} ${dy+end[1]*scale})`);
        const through=points.slice(0,i);
        wake.setAttribute('d','M'+through.join(' ')+' '+[(x-dx)/scale,(y-dy)/scale]);
    }
    tick(performance.now());
    return ()=>cancelAnimationFrame(frame);
}
