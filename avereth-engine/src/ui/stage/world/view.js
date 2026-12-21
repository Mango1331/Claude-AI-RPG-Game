import {groundsPanel} from './grounds.js';
import {rangeRumour, searchDraft} from '../wild.js';
import {chartedTrip} from '../../../v4/atlas_access.js';
import {stageClock} from '../animation-clock.js';
import { sidePanel, esc } from './panel.js';
import { floorPlan } from './dungeon.js';
import { neighboringPlates, edgeLabel } from './spatial.js';
import { atlasTrail } from '../atlas-model.js';
import { itineraries } from './itinerary.js';
import { atlasMarks } from '../atlas-marks.js';
import { layout } from './layout.js';
import { icon, emblem } from './icons.js';
import { relief } from './relief.js';
import { showStreet } from './street.js';
import { printedRoad, followRoad } from './navigator.js';
import { indexSheets, projectAtlas, bordering } from './projection.js';

// Only requested on first open. Hold immutable geography and at most three
// recently decoded backgrounds. Failed requests can be retried on reopen.
let sheets;
async function json(key) {
    const response = await fetch(new URL('./plates/' + key + '.json', import.meta.url));
    if (!response.ok) throw Error('Atlas · ' + key + ' · ' + response.status);
    return response.json();
}
export function loadSheets() {
    return sheets ??= json('world').then(async world => indexSheets(world,
        await Promise.all(world.filter(o => o.realm).map(o => json(o.id)))
    )).catch(error => { sheets = null; throw error; });
}
const pictures = new Map();
function picture(key) {
    let promise = pictures.get(key);
    if (!promise) {
        // ST may serve the extension with revalidation. Both the decoder
        // and the SVG layer use one blob and need just one server request.
        promise = fetch(new URL('./plates/' + key + '.webp', import.meta.url)).then(async response => {
            if (!response.ok) throw Error(key);
            const image = new Image();
            image.src = URL.createObjectURL(await response.blob());
            try {
                await image.decode();
                return image;
            } catch (error) {
                URL.revokeObjectURL(image.src);
                throw error;
            }
        }).catch(error => {
            if (pictures.get(key) === promise) pictures.delete(key);
            throw error;
        });
    }
    pictures.delete(key);
    pictures.set(key, promise);
    if (pictures.size > 3) {
        const first = pictures.keys().next().value;
        pictures.get(first).then(img => URL.revokeObjectURL(img.src), () => {});
        pictures.delete(first);
    }
    return promise;
}

// The current location or remembered focus decides which plate to load.
export function prepare() {
    return loadSheets();
}

export function show(host, api, index) {
 const model = projectAtlas(api.state, api.content, index)
 const itinerary=itineraries(api.state,api.content)
 const {db,at,jobs,targets,chain,project,isMap,visited,children:byParent} = model
 const marks=atlasMarks(api,model.entries)
 const panelBook=sidePanel(api,model,marks,waylist)
 const memory=api.memory||{}
 const request=api.placeId
 const quick=panelBook.shortcuts
 const quietDefault=request?.quiet ?? document.querySelector('.avs-doors .avs-sneak input')?.checked ?? api.composer?.selected()?.selection?.stealth
 const prev=[]
 let place=null,near=[],vault=null
 const root=host.attachShadow({mode:'open'})
 root.innerHTML=layout
 root.host.dataset.motion=api.motion||'full'
 const known=id=>!!db[id]
 const quests=()=>Object.keys(jobs)
 const holder=id=>chain(id).findLast(k=>isMap(k))
 const level=id=>({world:1,realm:2,scene:3})[db[id].t]||4
 function crumbs(){
   const path=chain(page),town=path.find(id=>db[id].landscape)
   const area=db[db[town]?.landscape]?.up
   if(area && db[area]&&!path.includes(area))path.splice(path.indexOf(town),0,area)
   return path
 }
 const routes=()=>flags.goals?jobs.map(j=>j.route).filter(r=>r?.land===page):[]

const types={world:'Continent',realm:'Realm',scene:'Region',city:'City',village:'Village',wild:'Region',ward:'District',D:'Dungeon',R:'Ruin',F:'Forest',H:'Hunting grounds',site:'Discovery',service:'Service',guest:'Discovery'}
function label(id){
 const o=db[id]
 if(o.t==='realm')return ['sued','nord'].includes(id)?'Frontier':'Realm'
 if(o.t==='service'&&o.tag!=='Map 3/3B')return o.tag||types.service
 return o.art||types[o.t]
}
const map=el('map'),board=el('board'),labels=el('labels')
const colors=['#d9b469','#66bb9e','#bc7141','#64a3b8','#d08b88','#99b669','#ccc18d']
let token=0,cached='',frame,view,z=1,cx=0,cy=0,painting=0
let street,art,artPage,flight,shift
const routesPlaying=new Map()
function stopRoutes(){
 for(const stop of routesPlaying.values())stop()
 routesPlaying.clear()
}
// Only load a moving overview when the player opens this itinerary.
root.addEventListener('toggle',event=>{
 const details=event.target
 if(!details.matches('.waylist'))return
 routesPlaying.get(details)?.();routesPlaying.delete(details)
 if(!details.open||!details.isConnected)return
 const to=details.dataset.destination
 const route=printedRoad(index,model,{from:model.here,to,route:itinerary(to)?.plan})
 if(!route)return
 const svg=details.querySelector('svg')
 svg.removeAttribute('hidden')
 routesPlaying.set(details,followRoad(svg,route,model,performance.now(),{
   preview:true,still:api.motion!=='full'||matchMedia('(prefers-reduced-motion: reduce)').matches
 }))
},true)
function bbox(o){
 const [x,y,w,h]=o.box||[0,0,1500,1100]
 const pad={realm:.05,scene:.27,wild:.29,ward:.23}[o.t]||0
 return [x-w*pad,y-h*pad,w*(1+2*pad),h*(1+2*pad)]
}
function baseKey(id){
 const o=db[id]
 if(o.t==='world'||o.t==='realm')return id+'-'+(mode==='pol'?'pol':'geo')
 if(o.t==='wild')return o.up
 return o.t==='ward'?o.up:id
}
function contour(d,fill='none',stroke='none',width=1,attr=''){
 return `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" vector-effect="non-scaling-stroke" ${attr}/>`
}
function riverLine(){
 return routes().map(r=>{
   const d='M'+r.points.join(' ')
   return '<g class="roadLine">'+contour(d,'none','#392318',7)+contour(d,'none','#ffda65',4)+contour(d,'none','#773f15',1.8,'stroke-dasharray="3 9"')+'</g>'
 }).join('')
}
function regionHit(id,i){
 const o=db[id],t=o.t
 const amount={realm:0,scene:.018,ward:.14,wild:.14}[t]
 const stroke={realm:'transparent',scene:'#493723',ward:'#ffe4a0',wild:'#463424'}[t]
 let color=colors[i%colors.length],alpha=amount

 return contour(o.d,color,stroke,t==='ward'?1.5:1,`class="hit" data-id="${id}" fill-opacity="${alpha}" stroke-opacity=".8"${t==='wild'?' stroke-dasharray="4 3"':''}`)
}
function decorate(){
 const o=db[page],land=['scene','wild'].includes(o.t)
 const list=targets(page).filter(id=>db[id].d)
 const focus=o.t==='ward'||land
 const clip=focus?`<clipPath id="focusClip"><path d="${o.d}"/></clipPath>`:''
 const trim=focus?' clip-path="url(#focusClip)"':''
 const boundaries=list.map(regionHit).join('')
 const line=riverLine()
 const highlight=flags.goals&&tracking&&project(jobs[tracking].target,page)
 let mark=''
 if(highlight&&db[highlight].d)mark=contour(db[highlight].d,'none','#634124',3.3)+contour(db[highlight].d,'none','#ffe070',2.1,'stroke-dasharray="5 6"')

 const halo=land?contour(o.d,'none','#d4ac66',6)+contour(o.d,'none','#382f24',3):''
 const scene=map.querySelector('#drawing')
 scene.removeAttribute('clip-path')
 if(land)scene.setAttribute('clip-path','url(#focusClip)')
 // In der Stadt bleibt der angrenzende Häuserzug als abgedunkelter Kontext.
 const shade=o.t==='ward'?contour('M-3000 -3000h9000v9000h-9000Z'+o.d,'#071b24','#ffe2a1',2,'fill-rule="evenodd" fill-opacity=".72"'):''
 const surround=neighboringPlates(db,near)
 if(artPage!==page){art=null;artPage=page}
 if(mode==='relief'&&!art)art=relief(model,page,frame)
 const raised=mode==='relief'&&art
 map.querySelector('#below').innerHTML=clip+halo+(raised?raised.depth:'')
 const decor=map.querySelector('#landmarks')
 if(decor.dataset.page!==(raised?page:'')){
   decor.innerHTML=raised?raised.top:''
   decor.dataset.page=raised?page:''
 }
 map.querySelector('#above').innerHTML=shade+surround+'<g'+trim+'>'+line+boundaries+mark+'</g>'
}
// Descend from the selected point on the old sheet. When going up, look
// up the sheet we left on its new parent, never mixing coordinate frames.
function anchor(target,sheet){
 if(!view||target===sheet)return
 const key=near.includes(target)?target:project(target,sheet),p=db[key]?.p
 if(!p||key===sheet||db[key].loose)return
 const [x,y]=pixel(p)
 return [Math.max(0,Math.min(x,view.W)),Math.max(0,Math.min(y,view.H))]
}
function stopFlight(){flight?.cancel();shift?.cancel()}
function reveal(from){
 stopFlight()
 if(!from||vault||document.hidden||api.motion!=='full'||matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const p=from.point||anchor(from.page,page)||[view.W/2,view.H/2]
 const origin=p.map(v=>v+'px').join(' ')
 const shade=el('unfold')
 shade.style.setProperty('--focus',origin)
 flight=shade.animate([{opacity:.95,transform:'scale(.16)'},{opacity:.66,offset:.32},{opacity:0,transform:'scale(1.4)'}],
    {duration:485,easing:'cubic-bezier(.15,.55,.3,1)'})
 shift=map.animate([{opacity:.52,transformOrigin:origin,transform:'scale('+(from.point ? .93 : 1.06)+')'},
    {opacity:1,transformOrigin:origin,transform:'scale(1)'}],{duration:285,easing:'ease-out'})
}
async function paint(reset=true,from){
 const stamp=++token,key=baseKey(page)
 el('tip').hidden=true
 if(key!==cached){
   board.classList.add('busy')
   delete board.dataset.ready
   labels.replaceChildren()
   el('loose').replaceChildren();lastRail=''
   el('leaders').replaceChildren()
   let img
   try { img=await picture(key) }
   catch {
     if(stamp!==token)return
     board.classList.remove('busy')
     map.replaceChildren()
     frame=null;cached=''
     el('caption').textContent='Map missing. Select it again or check your installation.'
     return
   }
   if(stamp!==token)return
   const o=db[key]||db[page]
   let [x,y,w,h]=o.box||[0,0,1500,1100]
   if(o.t==='realm'){x-=w*.1;y-=h*.1;w*=1.2;h*=1.2}
   map.innerHTML=`<g id="below"/><image id="drawing" preserveAspectRatio="none" x="${x}" y="${y}" width="${w}" height="${h}"/><g id="landmarks"/><g id="above"/>`
   map.querySelector('#drawing').setAttribute('href',img.src)
   cached=key
 }
 if(stamp!==token)return
 frame=bbox(db[page])
 if(reset){z=1;cx=frame[0]+frame[2]/2;cy=frame[1]+frame[3]/2}
 decorate()
 board.classList.remove('busy')
 position()
 board.dataset.ready=page;board.dataset.mode=mode
 if(reset&&view)reveal(from)
}
function position(){
 if(!frame||board.classList.contains('busy'))return
 const W=board.clientWidth,H=board.clientHeight,[x,y,w,h]=frame
 if(!W||!H)return
 const factor=z*Math.min(W/w,H/h)
 const vw=W/factor,vh=H/factor
 cx=vw>=w?x+w/2:Math.min(x+w-vw/2,Math.max(x+vw/2,cx))
 cy=vh>=h?y+h/2:Math.min(y+h-vh/2,Math.max(y+vh/2,cy))
 view={W,H,left:cx-vw/2,top:cy-vh/2,factor}
 map.setAttribute('viewBox',[view.left,view.top,vw,vh].join(' '))
 el('scale').textContent=Math.round(100*z)+' %'
 el('minus').disabled=z===1;el('plus').disabled=z===6
 pins()
}
function repaint(){
 if(!painting)painting=stageClock.request(()=>{painting=0;position()})
}
function zoom(f,x,y){
 if(!view||board.classList.contains('busy'))return
 const before=z
 z=Math.min(6,Math.max(1,z*f))
 if(z===before)return
 if(x!==undefined){
  cx+=(x-view.W/2)*(1-before/z)/view.factor
  cy+=(y-view.H/2)*(1-before/z)/view.factor
 }
 position()
}
function pixel([x,y]){return [(x-view.left)*view.factor,(y-view.top)*view.factor]}
const roleColors={city:'#8c3c2a',village:'#725535',D:'#5d2d50',H:'#782f22',F:'#285341',guest:'#345d64',site:'#335664',R:'#66435a'}
function roles(){
 const now=project(model.pin||at,page),qmap={}
 if(flags.goals)for(const job of quests()){
   const id=project(jobs[job].target,page)
   if(id)(qmap[id]??=[]).push(job)
 }
 return {now,qmap}
}
function visible(id,now,qmap){
 if(id===now||qmap[id])return true
 if(db[id].t==='service')return flags.services
 if(['site','R','D','guest'].includes(db[id].t))return flags.finds
 return true
}
function pins(){
 const {W,H}=view,o=db[page],{now,qmap}=roles()
 const used=page==='world'?[]:[[44,44,31,31]],all=[],stems=[]
 const inFrame=(x,y,w,h)=>x-w>5&&x+w<W-5&&y-h>5&&y+h<H-5
 function free(x,y,w,h,pad=3){return inFrame(x,y,w,h)&&used.every(([a,b,c,d])=>Math.abs(a-x)>=c+w+pad||Math.abs(b-y)>=d+h+pad)}
 const score=id=>id===now?100:qmap[id]?.includes(tracking)?96:qmap[id]?89:db[id].t==='city'?72:db[id].t==='village'?60:db[id].d?10:50
 const ids=targets(page).filter(id=>visible(id,now,qmap))
 if(qmap[page]||now===page)ids.unshift(page)
 const queue=[],tray=[]
 const ctx=measure
 if(flags.names)for(const id of near){
   const a=db[id]
   ctx.font='bold 14px Georgia, Liberation Serif, serif'
   const w=Math.min(W*.18,ctx.measureText(a.n).width/2+21)
   const pt=edgeLabel(a,pixel,view,free,used,w)
   if(!pt)continue
   const angle=Math.atan2(pt.y-H/2,pt.x-W/2)
   all.push(`<button class="tag edge" data-id="${id}" aria-label="${esc(a.n)}" style="left:${pt.x}px;top:${pt.y}px;max-width:${w*2}px"><i style="transform:rotate(${angle}rad)">➤</i><span>${esc(a.n)}</span></button>`)
 }
 for(const id of ids.sort((a,b)=>score(b)-score(a))){
   const obj=db[id],area=!!obj.d,me=now===id,qs=qmap[id],urgent=me||qs
   if(page==='world'&&!urgent)continue
   if(obj.loose||id===page&&!['ward','wild','scene'].includes(obj.t)){
     const caption=me&&model.coarse?model.location:obj.n
     tray.push(`<button class="tag" data-id="${id}" title="${esc(caption)}"><span class="pin ${me?'player':''}" style="width:24px;height:24px">${icon(me?'here':emblem(obj))}</span>${esc(caption.slice(0,32))}${qs?'<span class="hot">'+icon('quest')+'</span>':''}</button>`)
     continue
   }
   const [u,v]=pixel(obj.p),main=area&&page!=='world'
   if(!inFrame(u,v,-15,-15))continue
   const small=obj.t==='village'&&o.t==='realm'
   const r=me?15:qs?12:main?0:small?7:obj.t==='city'&&o.t==='realm'?11:14
   const off=qs?5:1
   let x=u,y=v
   if(r){
     const space=r+off
     if(!free(u,v,space,space)){
       let found=false
       for(let turn=1;turn<=5&&!found;turn++){
         for(let j=0;j<12;j++){
           const a=j*Math.PI/6,dx=u+turn*22*Math.cos(a),dy=v+turn*22*Math.sin(a)
           if(free(dx,dy,space,space)){x=dx;y=dy;found=true;break}
         }
       }
       if(found)stems.push(`<path d="M${u} ${v}L${x} ${y}" stroke="#382414" stroke-width="3"/><path d="M${u} ${v}L${x} ${y}" stroke="#ffdfa1" stroke-width="1.5"/><circle cx="${u}" cy="${v}" r="3" fill="#ffefb4" stroke="#291f13"/>`)
     }
     used.push([x,y,space,space])
   }
   queue.push({x,y,id,main,r,me,qs,obj,urgent})
 }
 function word(name,x,y,r,bare,large,force){
   const f=large?15:bare?13:14
   ctx.font=(bare?'italic ':'')+'bold '+f+'px Georgia, Liberation Serif, serif'
   const k=f+'|'+bare+'|'+name
   if(!widths.has(k))widths.set(k,Math.ceil(ctx.measureText(name).width/2))
   const w=widths.get(k)+(bare?3:12),h=bare?9:14
   const dy=r+h+4,dx=w+r+4
   const offsets=r?[[0,dy],[0,-dy],[dx,0],[-dx,0]]:[[0,0],[0,-22],[0,22],[0,-42],[0,42],[-24,0],[24,0]]
   if(force)offsets.push([dx*.77,dy+5],[-dx*.77,dy+5],[dx*.77,-dy-5],[-dx*.77,-dy-5],[0,-dy-30],[0,dy+30])
   if(force&&bare)offsets.push([dx*.75,-dy*1.6],[-dx*.75,-dy*1.6],[dx*.7,dy*1.8],[-dx*.7,dy*1.8],[0,-dy*2],[0,dy*2])
   for(const [a,b] of offsets){
     if(!free(x+a,y+b,w,h))continue
     if(bare&&r&&Math.hypot(a,b)>45)stems.push('<line x1="'+x+'" y1="'+y+'" x2="'+(x+a)+'" y2="'+(y+b)+'" stroke="#483623" stroke-width="1.25"/>')
     used.push([x+a,y+b,w,h])
     return `<span class="word ${bare?'bare':'sign'}" style="left:calc(50% + ${a}px);top:calc(50% + ${b}px);transform:translate(-50%,-50%);font-size:${f}px">${esc(name)}</span>`
   }
   return ''
 }
 for(const {x,y,id,main,r,me,qs,obj,urgent} of queue){
   const capital=obj.art==='Seat of power',isLand=o.t==='realm'
   const detail=['wild','village','ward','city','scene'].includes(o.t)
   const bare=isLand&&obj.t==='scene'
   const name=me && model.pin!==at && id===model.pin?'Outside '+obj.n:obj.role==='market'?obj.n:obj.title||obj.n
   const showName=page!=='world'&&(urgent||flags.names&&(main||capital||detail||z>=1.55||obj.t==='city'))
   const txt=showName?word(name,x,y,r,bare,detail,detail||urgent):''
   if(!txt&&!r)continue
   const color=capital?'#762524':roleColors[obj.t]||({herbs:'#295846',arcane:'#65467b',smith:'#813733',goods:'#755326',game:'#384628'})[obj.role]||'#1b3439'
   const pin=r?`<span class="pin ${me?'player':''}" style="width:${2*r}px;height:${2*r}px;background:${color}">${icon(me&&isMap(id)?'here':emblem(obj))}</span>`:''
   const quest=qs?`<span class="quest ${qs.includes(tracking)?'tracked':''}"><b>${qs.length===1?'!':qs.length}</b></span>`:''
   all.push(`<button class="tag ${selected===id?'chosen':''}" aria-label="${esc(name)}" data-id="${id}" style="left:${x}px;top:${y}px;z-index:${urgent?4:r?2:1}">${pin}${quest}${txt}</button>`)
 }
 if(o.waters&&flags.names)for(const [n,x,y] of o.waters){
    const [u,v]=pixel([x,y])
    if(z<1.6&&!['Greywater','Crownwash','Alder','Mereflow','Glassmere','Sandlark'].includes(n))continue
    if(!free(u,v,n.length*4,10))continue
    used.push([u,v,n.length*4,10])
    all.push(`<i class="water" style="left:${u}px;top:${v}px">${esc(n)}</i>`)
 }
 if(page!=='world')all.push('<svg style="position:absolute;top:16px;left:16px" width="56" height="56" viewBox="-35 -35 70 70"><use href="#rose"/></svg>')
 if(tab==='history'){
   const pins=new Map(queue.map(p=>[p.id,p]))
   const anchors=new Map()
   for(const id of model.recent){
     const key=project(model.links.get(id),page)
     if(pins.has(key) && pins.get(key).id!==page)anchors.set(id,key)
   }
   for (const [a,b] of atlasTrail(model,anchors)){
     const x=pins.get(anchors.get(a)),y=pins.get(anchors.get(b))
     if(x!==y)stems.push(`<path d="M${x.x} ${x.y} L${y.x} ${y.y}" stroke="#fff1ba" stroke-width="3" stroke-dasharray="3 7"/>`)
   }
 }
 const rail=tray.length?(now===page&&!model.coarse?'<small>Location</small>':'<small>Unmapped</small>')+tray.join(''):''
 if(rail!==lastRail){el('loose').innerHTML=rail;lastRail=rail}
 labels.innerHTML=all.join('')
 el('leaders').innerHTML=stems.join('')
}
let lastRail=''
const widths=new Map()
const measure=document.createElement('canvas').getContext('2d')
function el(id){return root.getElementById(id)}
let page='world',mode='geo',tab='places',selected=null,tracking=null
const huntFilters={rank:null,sign:null,count:8}
const country=()=>chain(page==='world'?at:page)[1]
const tabs=['places','tree','routes','history','quests']
const flags={goals:true,services:true,finds:true,names:true}
const filters={goals:'Quests and routes',services:'Services',finds:'Discoveries',names:'Place names'}
const intros={world:'Five realms and two frontiers. Select a region.',ward:'Choose a symbol for details.',city:'Select a district.',village:'See the village map for services.'}
const levels=['','I','II','III','IV']
const button=(id,n)=>`<button data-id="${id}">${esc(n)}</button>`
const state=(id,on)=>el(id).setAttribute('aria-pressed',String(!!on))
function panel(){
 const o=db[page],world=page==='world',region=o.t==='realm'
 const views=vault?[]:[['geo',region||world?'Geographic':'Map','geo'],...(region||world?[['pol','Political','pol']]:[]),['relief','Relief','town']]
 el('modes').innerHTML=views.map(([key,n,s])=>`<button aria-pressed="${mode===key}" data-mode="${key}">${icon(s)}${n}</button>`).join('')
 el('modes').hidden=!views.length
 el('crumbs').innerHTML=crumbs().map(id=>id===page?'<strong>'+esc(o.n)+'</strong>':button(id,db[id].n)+icon('next')).join('')
 el('back').disabled=world && !vault
 el('previous').disabled=!prev.length
 el('shortcuts').innerHTML=panelBook.shortcutsBar()
 el('level').textContent=vault?'IV · Dungeon':levels[level(page)]+'  ·  '+label(page)
 el('caption').textContent=routes().length?'Agreed route · no required stops':region&&mode==='pol'?'Colors show territories':world?'Choose a region · Scroll to zoom · Drag to pan':'Select regions or symbols · Use the path to go back'
 el('locate').title=model.location || 'Unknown location'
 el('locate').disabled=!model.here
 el('quests').textContent='Objectives · '+quests().length
 for(const t of tabs)state(t,tab===t)
 let sub=o.sub||intros[o.t]||''
 if(o.t==='wild'){
   sub=[o.sub,...o.water,...o.roads].join(' · ')
 }
 const head=vault?model.entries.get(vault)?.name:o.n
 const current=model.entries.get(place)
 const status=current && !selected && !vault && place===model.reverse.get(page)?' · '+panelBook.status(current):''
 el('title').innerHTML=`<small>${vault?'Dungeon':esc(label(page))+status}</small><h1>${esc(head)}</h1>`
 if(!vault && tab==='places' && !selected && !query()){
   if(sub && !o.n.includes(sub))el('title').insertAdjacentHTML('beforeend','<p>'+esc(sub)+'</p>')
   if(!o.guide && place && place===model.reverse.get(page))el('title').insertAdjacentHTML('beforeend',panelBook.travel(place))
 }
 if(!vault && near.length)el('title').insertAdjacentHTML('beforeend',`<details id="nearby"><summary>Nearby · ${near.length}</summary>${near.map(k=>button(k,db[k].n)).join('')}</details>`)
 let q=flags.goals&&tracking&&jobs[tracking]
 el('follow').innerHTML=q?`<button data-track="${tracking}">${icon(q.symbol)}<span><small>Tracking · ${q.type}</small>${esc(q.n)}<em>${esc(db[q.target].n)}</em></span>${icon('next')}</button>`:`<button id="homeHint">${icon('here')}<span><small>Alaric</small>${esc(model.location||'Unknown location')}</span></button>`
 contents()
}
function waylist(place){
 const route=itinerary(place)
 if(!route)return ''
 const {rows,comparison,heading,paid}=route
 const lines=items=>items.map(r=>`<div><span>${esc(r.title)}</span><b>${r.minutes} Min.</b></div>`).join('')
 const summary=paid?paid+' min travelled':rows.length===1?rows[0].title:rows.length+' Sections'
 const other=comparison?`<p>Compare · safer route · ${comparison.minutes} Min.</p>${lines(comparison.rows)}`:''
 return `<details class="waylist" data-destination="${esc(place)}"><summary>${heading} · ${esc(summary)}</summary><svg hidden role="img" aria-label="Route preview only" viewBox="0 0 240 148"></svg>${lines(rows)}${other}</details>`
}
function contents(){
 stopRoutes()
 street?.();street=null
 const read=el('book')
 const land=country()
 el('grounds').hidden=!!vault || !visited.has(land) || !['places','grounds'].includes(tab)
 el('grounds').setAttribute('aria-expanded',String(tab==='grounds'))
 el('search').placeholder=tab==='grounds'?'Find a region or sign…':'Find a place, district or shop…'
 if(tab==='grounds' && visited.has(land))read.innerHTML=groundsPanel(model,api.content,land,huntFilters,query(),api.state)
 else if(tab==='routes')read.innerHTML=panelBook.routes(query())
 else if(query())read.innerHTML=panelBook.search(query())
 else if(tab==='tree')read.innerHTML=panelBook.tree()
 else if(tab==='history')read.innerHTML=panelBook.history()
 else if(tab==='quests')jobList()
 else list()
 if(selected&&place&&model.links.get(place)===selected&&model.entries.has(place)&&!vault)
    street=showStreet(read.querySelector('.detail'),db[selected],api)
 const sending=root.querySelector('button[data-travel],button[data-terrain]')
 el('confirm').hidden=!sending
 if(tab==='history')el('caption').textContent='Recent stops · dots connect consecutive visits.'
}
function query(){return el('search').value.trim().toLocaleLowerCase()}
function jobList(){
 const rows=quests().map(id=>{
   const job=jobs[id],active=id===tracking
   return `<article class="target ${active?'focus':''}"><small>${job.type}${active?' · tracked':''}</small><h3>${esc(job.n)}</h3><em>${esc(db[job.target].n)}</em><p>${esc(job.text)}</p><div class="pair"><button data-toggle="${id}">${active?'Stop tracking':'Track'}</button><button data-track="${id}">${job.route?'Show route':'Show objective'}</button></div><button class="toQuest" data-quest="${esc(job.quest)}">Open quest ›</button>${panelBook.travel(job.place)}</article>`
 })
 for(const p of model.entries.values())for(const q of p.quests){
   if(!jobs.some(j=>j.place===p.id && j.quest===q.id))rows.push('<article class="target">'+panelBook.station(p.id,'✦',q.label+' · '+q.title)+panelBook.travel(p.id)+'</article>')
 }
 el('book').innerHTML=(rows.length?(flags.goals?'':'<p class="empty">Quest markers hidden.</p>')+rows.join(''):'<p class="empty">No known active quest targets.</p>')+'<button class="toQuest" data-quest="">Open quest log ›</button>'
}
function list(){
 const o=db[page],{now,qmap}=roles()
 let groups={},text=''
 const ids=targets(page).filter(id=>visible(id,now,qmap))
 const p=model.entries.get(place)
 if(p && (selected || vault || place!==model.reverse.get(page)))text+=panelBook.detail(place)
 else if(p){
   const star=marks.marked(p)
   text+=`<button id="star" aria-pressed="${star}">${star?'★':'☆'} Favorite</button>`
   if(o.guide)text+=`<p class="note">${esc(o.guide)}</p>`+panelBook.travel(place)
   text+=panelBook.info(p)
 } else if(selected && db[selected]) {
    const a=db[selected]
    text+=`<div class="detail"><small>${esc(label(selected))}</small><h3>${esc(a.n)}</h3><p>${esc(a.sub)}</p></div>`
 }
 const terrain=db[selected || page]
 if(selected && terrain.t==='realm' && !visited.has(selected))text+=panelBook.border(terrain.realm)
 if(!p && !vault && ['scene','wild'].includes(terrain?.t)){
    if(terrain.guide)text+=`<p class="note">${esc(terrain.guide)}</p>`
    const rumour=rangeRumour(terrain.id)
    if(rumour)text+=`<p class="note">${esc(rumour)}</p>`
    const trip=chartedTrip(api.state,api.content,terrain.n)
    if(trip)text+=`<div class="trip"><button data-terrain="${esc(terrain.id)}" ${model.blocked||api.blocked?'disabled':''}>Plan journey · ${esc(terrain.n)} · ${trip.option.minutes} min</button></div>`
 }
 if(selected||vault||place&&place!==model.reverse.get(page))text+='<button id="dismiss">Map overview</button>'
 const favorites=marks.list()
 if(favorites.length){
   text+='<small>Favorites</small>'+favorites.map(p=>`<button class="row" data-favorite="${esc(p.id)}"><span class="badge">★</span><span class="name">${esc(p.name)}</span></button>`).join('')
 }
 if(vault){el('book').innerHTML=text;return}
 const order=['Realms','Frontiers','Cities and seats','Regions','District','Services','Discoveries','Settlements','Adventure sites','Landscapes','Villages']
 for(const id of ids){
   const t=db[id].t
   const section=({realm:['sued','nord'].includes(id)?order[1]:order[0],city:order[2],village:order[10],wild:order[3],ward:order[4],guest:order[6],site:order[6],service:order[5],scene:order[9]})[t]||order[8]
   ;(groups[section]??=[]).push(id)
 }
 function row(id){
   const a=db[id],qs=qmap[id],me=now===id,area=a.t==='wild'
   let sub=['service','site','realm','guest'].includes(a.t)?a.sub:area?a.sub:''
   if(a.t==='ward')sub=a.sub
   if(a.title)sub=a.n
   if(a.role==='market')sub=a.title
   const status=model.entries.get(model.reverse.get(id))
   if(status?.visited && !me)sub=[sub,'Visited'].filter(Boolean).join(' · ')
   if(qs?.includes(tracking)&&a.t==='wild')sub='Search area · '+a.sub
   if(a.art==='Seat of power')sub='Seat of power'
   if(['D','R','H','F'].includes(a.t))sub=label(id)
   if(mode==='pol'&&a.rule)sub=a.rule
   if(a.guide)sub=[a.guide,!me&&rangeRumour(a.id),status?.visited&&!me&&'Visited'].filter(Boolean).join(' · ')
   if(a.t==='realm'&&!visited.has(id))sub='Visit to unlock map'
   return `<button class="row ${selected===id?'chosen':''}" data-id="${id}"><span class="badge ${me?'here':''}" style="${a.color?'color:#fff2c4;background:'+a.color:''}">${icon(emblem(a))}</span><span class="name">${esc(a.role==='market'?a.n:a.title||a.n)}${sub?'<em>'+esc(sub)+'</em>':''}</span>${me?'<span class="here" title="My location">'+icon('here')+'</span>':''}${qs?'<span class="hot" title="Quests">'+icon('quest')+'</span>':''}${isMap(id)?icon('next'):''}</button>`
 }
 for(const section of order)if(groups[section]){
   const ids0=groups[section]
   text+='<small>'+section+'</small>'+ids0.map(row).join('')
 }
 if(o.landscape)text+=`<div class="pair"><button data-id="${db[o.landscape].up}">${icon('geo')}Outskirts · ${esc(db[db[o.landscape].up].n)}</button></div>`
 if(!ids.length)text+='<p class="empty">'+(['city','village'].includes(o.t)&&!visited.has(page)?'Public services are added on entry.':'No other destinations listed.')+'</p>'
 if(o.t==='scene'){
    const related=(byParent[page]||[]).map(i=>db[i])
    const links=[...new Set(related.flatMap(a=>[...(a.water||[]),...(a.roads||[])]))]
    if(links.length)text+='<small>Water and roads</small><p class="empty">'+esc(links.join(' · '))+'</p>'
 }
 if(p && !selected && place===model.reverse.get(page))text+=panelBook.visits(place)
 el('book').innerHTML=text
}
function change(id,focus=null,keepTab=false,exact,remember=true){
 if(!id||!known(id))return
 if(db[id].t==='realm'&&!visited.has(id)){
   if(!panelBook.border(db[id].realm)){
     el('caption').textContent='Visit to unlock the regional map.'
     return
   }
   // Select the public approach on the world sheet. Keep the plate locked.
   focus=id
   id='world'
 }
 if(!isMap(id)){focus=id;id=holder(id)}
 const next=exact!==undefined?exact:model.reverse.get(focus||id)
 if(remember && (page!==id || selected!==focus || place!==next || tab!=='places')){
   prev.push({id:page,focus:selected,place,tab,z,cx,cy,mode})
   if(prev.length>32)prev.shift()
 }
 selected=focus&&known(focus)?focus:null
 place=next
 const reset=id!==page
 const from=reset&&view?{page,point:anchor(selected||id,page)}:null
 if(reset&&mode==='pol'&&!['realm','world'].includes(db[id].t))mode='geo'
 page=id
 near=bordering(model,page)
 if(!keepTab)tab='places'
 el('search').value=''
 el('book').scrollTop=0
 if(selected&&!visible(selected,null,{})){
   if(db[selected].t==='service')flags.services=true
   else flags.finds=true
   filterUI()
 }
 if(reset)delete board.dataset.ready
 const target=model.entries.get(place)
 vault=target?.room?.vault||null
 board.classList.toggle('inside',!!vault)
 labels.inert=el('loose').inert=!!vault
 el('zoom').hidden=!!vault
 el('filter').hidden=!!vault
 panel()
 floorPlan(el('vault'),model,place)
 return paint(reset,from)
}
function choose(id,remember=true){
 const p=model.entries.get(id)
 if(!p)return
 let key=model.links.get(id)
 if(!db[key])key=page
 // Unmapped addresses, including room and site names without a pin,
 // are reachable through this same panel. Never invent coordinates.
 if(db[key].t==='realm'&&!visited.has(key))key='world'
 return change(key,null,false,id,remember)
}
function jump(){
 if(model.here)choose(model.here)
 if(z!==1)zoom(1/z)
}
function previous(){
 const saved=prev.pop()
 if(!saved)return
 ;({tab,z,cx,cy,mode}=saved)
 const ready=change(saved.id,saved.focus,true,saved.place,false)
 ready?.then(()=>{
   if(page!==saved.id)return
   ;({z,cx,cy}=saved)
   position()
 })
}
function closeDetail(){
 const key=vault?model.links.get(vault):null
 if(vault)change(db[key]?holder(key):page,null,false,null)
 else change(page)
}
function track(id,open){
 if(!quests().includes(id))return
 tracking=tracking===id&&!open?null:id
 if(tracking)flags.goals=true
 filterUI()
 if(open){
   if(jobs[id].route)change(jobs[id].route.land)
   else if(jobs[id].place)choose(jobs[id].place)
   else change(jobs[id].target)
   zoom(1/z)
 }else{panel();paint(false)}
}
function filterUI(){
 el('options').innerHTML=Object.entries(filters).map(([id,name])=>`<label><input type="checkbox" data-flag="${id}" ${flags[id]?'checked':''}>${name}</label>`).join('')+'<p class="empty">Location and active quests take priority.</p>'
}
function menu(on){
 el('filter').setAttribute('aria-expanded',String(on))
 el('options').hidden=!on
}
function bar(){
 el('back').innerHTML=icon('back')
 el('locate').insertAdjacentHTML('afterbegin',icon('here'))
 el('filter').insertAdjacentHTML('afterbegin',icon('filter'))
 el('previous').innerHTML=icon('back')
 el('expand').innerHTML=icon('expand')
 el('previous').onclick=previous
 el('back').onclick=()=>vault?closeDetail():change(crumbs().at(-2))
 el('locate').onclick=jump
 el('quiet').checked=memory.atlas?.revision===api.revision && memory.atlas?memory.atlas.quiet:!!quietDefault
 el('quiet').disabled=!!(model.blocked||api.blocked)
 el('grounds').insertAdjacentHTML('afterbegin',icon('hunt'))
 el('grounds').onclick=()=>{
   tab=tab==='grounds'?'places':'grounds'
   el('search').value='';panel();el('book').scrollTop=0
 }
 el('search').oninput=()=>{huntFilters.count=8;panel();el('book').scrollTop=0}
 el('search').onkeydown=e=>{
   if(e.key==='Enter'){
     e.preventDefault()
     el('book').querySelector('[data-place],[data-id]')?.click()
   }
 }
 el('filter').onclick=()=>menu(el('options').hidden)
 el('options').onchange=e=>{
   flags[e.target.dataset.flag]=e.target.checked
   panel();paint(false)
 }
 for(const n of tabs)el(n).onclick=()=>{
   el('search').value='';tab=n;panel();el('book').scrollTop=0;repaint()
 }
 el('help').onclick=()=>el('guide').showModal()
 el('expand').onclick=()=>{const a=root.querySelector('aside');a.hidden=!a.hidden;state('expand',a.hidden)}
 el('minus').onclick=()=>zoom(.75)
 el('plus').onclick=()=>zoom(4/3)
 el('scale').onclick=()=>zoom(1/z)
 filterUI()
}
bar()
root.addEventListener('click',e=>{
 if(!e.target.closest('#display'))menu(false)
 const b=e.target.closest('button')
 if(!b)return
 if(b.dataset.place)return choose(b.dataset.place)
 if(board.contains(b))return
 if(tab==='grounds' && b.closest('.grounds-filter')){
   const k=b.dataset.rank?'rank':'sign'
   huntFilters[k]=huntFilters[k]===b.dataset[k]?null:b.dataset[k]
   huntFilters.count=8;contents();el('book').scrollTop=0
   el('book').querySelector('[data-'+k+'="'+b.dataset[k]+'"]')?.focus({preventScroll:true})
   return
 }
 if(b.id==='more-grounds'){
   const n=huntFilters.count
   huntFilters.count+=8;contents()
   el('book').querySelectorAll('.ground')[n]?.focus()
   return
 }
 if(b.dataset.terrain && !b.disabled && e.detail<=1) {
   const o=chartedTrip(api.state,api.content,db[b.dataset.terrain]?.n)?.option
   if(o && !api.blocked && !model.blocked)api.typed({kind:'go',move:'go',to:o.to,label:o.label,stealth:el('quiet').checked},'Travel to '+o.label)
   return
 }
 if(b.dataset.scout!==undefined && !b.disabled && e.detail<=1) {
   if(!model.blocked)searchDraft(api,model.here,model.entries.get(model.here)?.searches?.[b.dataset.scout])
   return
 }
 if(b.dataset.explore!==undefined && !b.disabled && e.detail<=1) {
   if(!api.blocked && !model.blocked)api.typed({kind:'area.explore',at:model.here,tracks:b.dataset.explore==='1',...(b.dataset.trail?{trailRef:b.dataset.trail,label:b.textContent}:{})},b.textContent)
   return
 }
 if(b.dataset.dropGoal&&!b.disabled && e.detail<=1){
   if(!api.blocked)api.command('#goal drop '+b.dataset.dropGoal)
   return
 }
 if(b.dataset.travel&&!b.disabled && e.detail<=1){
   const opt=panelBook.options.get(b.dataset.travel)
   if(opt&&!opt.disabled&&!model.blocked&&!api.blocked)api.go(opt.key,el('quiet').checked)
   return
 }
 if(b.dataset.quest!==undefined)return api.open('quests',b.dataset.quest||undefined)
 if(b.dataset.history){
   el('history').click()
   const stop=el('book').querySelectorAll('[data-place]')[Number(b.dataset.history)-1]
   stop?.scrollIntoView({block:'nearest'})
   stop?.focus({preventScroll:true})
   return
 }
 if(b.dataset.favorite!==undefined)return choose(b.dataset.favorite)
 if(b.id==='star' && model.entries.has(place)){marks.toggle(model.entries.get(place));contents()}
 if(b.dataset.id)change(b.dataset.id)
 if(b.dataset.track)track(b.dataset.track,true)
 if(b.dataset.toggle)track(b.dataset.toggle,false)
 if(b.dataset.mode){mode=b.dataset.mode;panel();paint(false)}
 if(b.id==='homeHint')jump()
 if(b.id==='dismiss')closeDetail()
})
root.addEventListener('keydown',e=>{
 if(el('guide').open||vault||e.target.matches('select,input')||e.ctrlKey||e.altKey||e.metaKey)return
 if(e.target===board && view && z>1 && !board.classList.contains('busy')){
   const dir={ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[e.key]
   if(dir){
     e.preventDefault()
     cx+=dir[0]*view.W*.18/view.factor
     cy+=dir[1]*view.H*.18/view.factor
     repaint()
   }
 }
 if(e.key.toLowerCase()==='l')el('expand').click()
 if(e.key==='0')zoom(1/z)
 if(e.key==='+'||e.key==='-')zoom(e.key==='+'?4/3:.75)
})
let wheel=0,scroll=0,drag=null,over=null
function hot(id){
 if(over===id)return
 for(const e of root.querySelectorAll('.over'))e.classList.remove('over')
 over=id
 if(id)for(const e of root.querySelectorAll('[data-id="'+CSS.escape(id)+'"]'))e.classList.add('over')
}
el('book').onpointermove=e=>hot(e.target.closest('[data-id]')?.dataset.id)
el('book').onpointerleave=()=>hot(null)
board.onpointerleave=()=>{hot(null);el('tip').hidden=true}
board.onwheel=e=>{
 if(vault||e.ctrlKey||e.metaKey)return
 e.preventDefault()
 const b=board.getBoundingClientRect()
 wheel+=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?b.height:1)
 if(!scroll)scroll=stageClock.request(()=>{
    scroll=0;zoom(Math.exp(-wheel*.0019),e.clientX-b.left,e.clientY-b.top);wheel=0
 })
}
board.onpointerdown=e=>{
 stopFlight()
 if(vault||e.button||!view||board.classList.contains('busy'))return
 board.setPointerCapture(e.pointerId)
 drag={x:e.clientX,y:e.clientY,cx,cy,id:e.target.closest('[data-id]')?.dataset.id}
 el('tip').hidden=true
}
board.onpointermove=e=>{
 if(vault)return
 if(drag){
   const x=e.clientX-drag.x,y=e.clientY-drag.y
   if(drag.moved||Math.hypot(x,y)>5){
     board.classList.add('drag');drag.moved=true
     cx=drag.cx-x/view.factor;cy=drag.cy-y/view.factor;repaint()
   }
   return
 }
 const id=e.target.closest('[data-id]')?.dataset.id
 hot(id)
 const tip=el('tip')
 tip.hidden=!id
 if(!id)return
 const b=board.getBoundingClientRect()
 const {now,qmap}=roles()
 const notes=[label(id),id===now?'My location':'',...(qmap[id]||[]).map(k=>jobs[k].n)].filter(Boolean)
 tip.innerHTML=esc(db[id].n)+'<span>'+esc(notes.join(' · '))+'</span>'
 tip.style.left=Math.max(2,Math.min(e.clientX-b.left+16,b.width-tip.offsetWidth-12))+'px'
 tip.style.top=Math.max(2,Math.min(e.clientY-b.top+20,b.height-tip.offsetHeight-12))+'px'
}
board.onpointerup=e=>{
 const a=drag;drag=null
 board.classList.remove('drag')
 if(a?.id&&!a.moved&&Math.hypot(e.clientX-a.x,e.clientY-a.y)<=5)change(a.id)
}
board.onlostpointercapture=board.onpointercancel=()=>{drag=null;board.classList.remove('drag')}
board.addEventListener('click',e=>{if(e.detail===0){const id=e.target.closest('[data-id]')?.dataset.id;if(id)change(id)}})
const resize=new ResizeObserver(()=>{repaint();if(vault)floorPlan(el('vault'),model,place)})
resize.observe(board)
const saved=memory.atlas||marks.camera()
const restore=!request && saved?.here===model.here &&
   typeof saved.page==='string' && isMap(saved.page) &&
   (db[saved.page].t!=='realm'||visited.has(saved.page)) &&
   [saved.z,saved.cx,saved.cy].every(Number.isFinite) && saved.z>=1 && saved.z<=6
if(restore){
 page=saved.page
 if(saved.mode==='relief'||saved.mode==='pol'&&['realm','world'].includes(db[page].t))mode=saved.mode
 z=saved.z;cx=saved.cx;cy=saved.cy
 if(tabs.includes(saved.tab))tab=saved.tab
 const savedId=model.entries.has(saved.place)?saved.place:undefined
 change(page,savedId?model.links.get(savedId)===page?null:model.links.get(savedId):null,true,savedId,false)
}else{
 const id=typeof request==='string'?request:request?.target==='guild'?quick.guild:request?.id
 if(request?.target==='world')change('world',null,false,undefined,false)
 else if(model.entries.has(id))choose(id,false)
 else if(model.here)choose(model.here,false)
 else change('world',null,false,undefined,false)
 if(['quests','routes'].includes(request?.target))el(request.target).click()
}
return ()=>{
 if(board.dataset.ready===page){
    const camera={page,mode,z,cx,cy,here:model.here}
    marks.store(camera)
    memory.atlas={...camera,tab,place,quiet:el('quiet').checked,revision:api.revision}
 }
 ++token
 street?.();stopFlight();stopRoutes()
 resize.disconnect()
 stageClock.cancel(painting)
 stageClock.cancel(scroll)
 if(el('guide').open)el('guide').close()
}
}
