import {travelPlan} from '../../../v4/routes.js';
import {projectAtlas} from './projection.js';
import {loadSheets} from './view.js';
import {printedRoad,vignette,followRoad} from './navigator.js';
import {esc} from '../../view/components.js';

// Use one of the atlas's actual printed sheets, projected at its own level.
// Geographic pins stay fixed. Only the separate voyage illustration moves.
export function pocketModel(m,plan) {
    const {at,chain,db,links,project,entries,jobs}=m;
    if(!at || !m.here)return null;
    const goal=plan?.to && entries.get(plan.to);
    const target=goal && links.get(goal.id);
    const path=chain(at);
    const sheet=path.findLast(k=>['world','realm','city','village','scene'].includes(db[k].t) &&
        (!target || chain(target).includes(k)));
    if(!sheet)return null;
    const page=db[sheet];
    const [x,y,w,h]=page.box||[0,0,1500,1100];
    const extra=page.t==='realm' ? .1 : 0;
    const bounds=[x-w*extra,y-h*extra,w*(1+2*extra),h*(1+2*extra)];
    const pins=[];
    function add(id,kind){
        if(!id)return;
        const key=project(id,sheet),o=db[key];
        if(!o || key===sheet || o.loose || !o.p?.every(Number.isFinite))return;
        const pin=pins.find(p=>p.key===key);
        if(pin){pin[kind]=true;return;}
        pins.push({key,p:o.p,name:o.n,[kind]:true});
    }
    if(!m.coarse)add(m.pin||at,'here');
    add(target,'destination');
    for(const job of jobs)if(pins.length<5)add(job.target,'quest');
    const key=sheet+(['realm','world'].includes(page.t)?'-geo':'');
    const here=m.pin && m.pin!==at?'Vor '+db[m.pin].n:pins.find(p=>p.here)?.name || page.n;
    const quest=jobs.find(j=>db[j.target]);
    const task=quest && quest.type+' · '+db[quest.target].n;
    return {key,bounds,pins,here,task,goal:goal?.name,area:page.n,coarse:!!(m.coarse || db[at].loose),
        lines:(m.children[sheet]||[]).map(id=>db[id]?.d).filter(Boolean)};
}

function drawing({key,bounds,pins,lines}) {
    const [x,y,w,h]=bounds;
    const center=i=>pins.map(a=>a.p[i]);
    const xs=center(0),ys=center(1);
    const span=a=>a.length?Math.max(...a)-Math.min(...a):0;
    const size=Math.max(w*.6,h*.68,span(xs)*1.48,span(ys)*2.1);
    const start=(a,first,total,len)=>first+Math.max(0,Math.min(total-len,(a.length?
        (Math.min(...a)+Math.max(...a))/2:first+total/2)-len/2-first));
    const width=Math.min(w,size),height=Math.min(h,Math.max(width*.63,span(ys)*1.25));
    const left=start(xs,x,w,width),top=start(ys,y,h,height);
    const u=width/180,v=height/112;
    const marks=pins.map(({p:[a,b],here,destination,quest})=>{
        const gold='<path d="M0 -9 7 0 0 9 -7 0Z" fill="#ffcb42" stroke="#432017" stroke-width="2"/>';
        return `<g transform="translate(${a} ${b}) scale(${u} ${v})">
        ${destination?'<path d="M0 0V-21L15 -16 0 -11Z" fill="#f06442" stroke="#341821" stroke-width="2.4"/>':''}
        ${here?'<circle r="10" stroke="#123739" fill="#95ffff" stroke-width="2"/><circle r="6" fill="#165057"/><circle r="3" fill="white"/>':''}
        ${quest?'<g transform="translate('+(here||destination?-12:0)+' 0)">'+gold+'</g>':''}</g>`;
    }).join('');
    const url=new URL('./plates/'+key+'.webp',import.meta.url);
    return `<svg viewBox="${left} ${top} ${width} ${height}" preserveAspectRatio="none" aria-hidden="true">
        <image x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none" href="${esc(url.href)}"/>
        <path d="${lines.join(' ')}" fill="none" stroke="#43270999" stroke-width=".8" vector-effect="non-scaling-stroke"/>
        ${marks}</svg>`;
}

// One owner per stage. Changing chats or closing the map invalidates even a
// delayed first sheet load. No timer, polling, or model rebuild per frame.
export function pocket(){
    let last;
    const departures=new WeakMap();
    const clear=()=>{last?.stop?.();last?.el.remove();last=null;};
    function draw(host,api,size,plan,hide){
        if(!host || !api.state.scene?.at)return clear();
        const moving=!!plan && api.motion==='full' && !matchMedia('(prefers-reduced-motion: reduce)').matches;
        if(moving && !departures.has(plan))departures.set(plan,performance.now());
        if(last?.moving===moving && last.el.parentNode===host && (plan || last.revision===api.revision) && last.chat===api.chat &&
            last.plan===plan && last.size===size)return;
        clear();
        const el=document.createElement('div');
        el.className='ap-map ap-'+size;
        last={el,chat:api.chat,revision:api.revision,plan,size,moving};
        host.append(el);
        loadSheets().then(index=>{
            if(last?.el!==el || !el.isConnected)return;
            const model=projectAtlas(api.state,api.content,index);
            const pause=!plan && api.state.scene.passage;
            const from=api.state.scene.at;
            const trip=pause?{from,to:pause.to,route:travelPlan(api.state,api.content,from,pause.to)}:plan;
            const m=pocketModel(model,trip);
            if(!m && !moving)return clear();
            const ride=moving?(printedRoad(index,model,plan) || vignette(plan.mode)):pause && printedRoad(index,model,trip);
            if(ride && pause)ride.stopped=true;
            const caption=pause?`Halt · ${pause.paid} / ${pause.total} Min.`:'Simulierte Reise ohne Positionsmessung';
            const title=ride?[ride.name,m?.goal,caption].filter(Boolean).join(' · '):[m.area,m.coarse?'Nur Gebiet bekannt':'Standort · '+m.here,m.goal && 'Ziel · '+m.goal,m.task].filter(Boolean).join(' · ');
            const face=ride?`<svg viewBox="0 0 240 148" aria-hidden="true" class="ap-nav"></svg>
                <span>${pause?caption:esc(ride.name)+' · simuliert'}</span>
                ${m?.goal?'<span class="ap-goal">⚑ '+esc(m.goal)+'</span>':''}`:`
                ${drawing(m)}
                <span>${m.coarse?'Gebiet':'◉'} ${esc(m.here)}</span>
                ${m.goal?'<span class="ap-goal">⚑ '+esc(m.goal)+'</span>':''}
                ${m.task?'<span class="ap-task">◆ '+esc(m.task)+'</span>':''}`;
            el.innerHTML=`<button type="button" class="ap-chart" data-avs-open="atlas" title="${esc(title)}" aria-label="Atlas öffnen · ${esc(title)}">
                ${face}
            </button><button type="button" class="ap-hide" aria-label="Minimap ausblenden" title="Ausblenden · über ⚙ wieder einblenden">×</button>`;
            el.lastElementChild.onclick=hide;
            if(ride)last.stop=followRoad(el.querySelector('.ap-nav'),ride,model,departures.get(plan)??performance.now());
        }).catch(()=>{if(last?.el===el)clear();});
    }
    return {draw,clear};
}
