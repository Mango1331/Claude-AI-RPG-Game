const map=el('map'),board=el('board'),labels=el('labels')
const colors=['#d9b469','#66bb9e','#bc7141','#64a3b8','#d08b88','#99b669','#ccc18d']
let token=0,cached='',frame,view,z=1,cx=0,cy=0,painting=0
async function unpack(bin){
 const buf=Uint8Array.from(atob(bin),ch=>ch.charCodeAt(0))
 return new Response(new Blob([buf]).stream().pipeThrough(new DecompressionStream('gzip'))).text()
}
const grain=unpack(korn)
function bbox(o){
 const [x,y,w,h]=o.box||[0,0,1500,1100]
 const pad={realm:.05,scene:.08,wild:.105,ward:.09}[o.t]||0
 return [x-w*pad,y-h*pad,w*(1+2*pad),h*(1+2*pad)]
}
function baseKey(id){
 const o=db[id]
 if(o.t==='world'||o.t==='realm')return id+'-'+mode
 if(o.t==='wild'||o.t==='scene')return groupOf(id)+'-geo'
 return o.t==='ward'?o.up:id
}
function contour(d,fill='none',stroke='none',width=1,attr=''){
 return `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${width}" vector-effect="non-scaling-stroke" ${attr}/>`
}
function riverLine(){
 const r=route()
 if(!r)return ''
 const d='M'+r.join(' ')
 return '<g id="roadLine">'+contour(d,'none','#392318',7)+contour(d,'none','#ffda65',4)+contour(d,'none','#773f15',1.8,'stroke-dasharray="3 9"')+'</g>'
}
// Feste, rein grafische Geländezeichen. Keine Begegnungs- oder Ortsdaten.
function biome(key){
 const {d,box,bio}=db[key]
 const [x,y,w,h]=box
 const spr={a:'hill',e:'leaf0',u:'hill',w:'leaf2',p:'pine1',r:'slate0',h:'snow1',b:'leaf0',m:'fen',l:'fen',o:'',c:'slate0',i:'snow0',s:'hill',v:'fire0'}[bio]
 if(!spr)return ''
 let seed=1
 for(const c of key)seed=(seed*31+c.charCodeAt(0))>>>0
 const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 let points=[]
 for(let j=0;j<20;j++){
   const a=x+w*rand(),b=y+h*rand()
   for(let i=0;i<('ewpb'.includes(bio)?10:4);i++){
     const px=a+(rand()-.5)*w/6,py=b+(rand()-.5)*h/6
     const m=(.09+.18*rand())*Math.min(1,Math.max(w,h)/80)
     points.push([py,`<use href="#${spr}" transform="translate(${px} ${py}) scale(${m})"/>`])
   }
 }
 return `<clipPath id="grove-${key}"><path d="${d}"/></clipPath><g clip-path="url(#grove-${key})" opacity=".8">${points.sort((a,b)=>a[0]-b[0]).map(v=>v[1]).join('')}</g>`
}
function regionHit(id,i){
 const o=db[id],t=o.t
 const amount={realm:0,scene:.018,ward:.14,wild:.14}[t]
 const stroke={realm:'transparent',scene:'#493723',ward:'#ffe4a0',wild:'#463424'}[t]
 let color=colors[i%colors.length],alpha=amount
 if(t==='wild'&&mode==='risk'){
   const risk=grade(id)[0]
   color=risk?riskColors[risk]:'#1d343c'
   alpha=risk?.58:.48
 }
 return contour(o.d,color,stroke,t==='ward'?1.5:1,`class="hit" data-id="${id}" fill-opacity="${alpha}" stroke-opacity=".8"${t==='wild'?' stroke-dasharray="4 3"':''}`)
}
function decorate(){
 const o=db[page],land=['scene','wild'].includes(o.t)
 const list=targets(page).filter(id=>db[id].d)
 const focus=o.t==='ward'||land
 const clip=focus?`<clipPath id="focusClip"><path d="${o.d}"/></clipPath>`:''
 const trim=focus?' clip-path="url(#focusClip)"':''
 const extra=land?(o.t==='scene'?list:[page]).map(biome).join(''):''
 const boundaries=list.map(regionHit).join('')
 const line=riverLine()
 const highlight=flags.goals&&tracking&&project(jobs[tracking].target,page)
 let mark=''
 if(highlight&&db[highlight].d)mark=contour(db[highlight].d,'none','#634124',3.3)+contour(db[highlight].d,'none','#ffe070',2.1,'stroke-dasharray="5 6"')
 if(o.t==='wild'&&mode==='risk'){
   const risk=grade(page)[0]
   mark+=contour(o.d,risk?riskColors[risk]:'#22313c','none',0,'fill-opacity=".36"')
 }
 const halo=land?contour(o.d,'none','#d4ac66',6)+contour(o.d,'none','#382f24',3):''
 const backdrop=`<rect x="-5000" y="-5000" width="12000" height="12000" fill="url(#grain)" opacity=".34"/>`
 const scene=map.querySelector('#drawing')
 scene.removeAttribute('clip-path')
 if(land)scene.setAttribute('clip-path','url(#focusClip)')
 // In der Stadt bleibt der angrenzende Häuserzug als abgedunkelter Kontext.
 const shade=o.t==='ward'?contour('M-3000 -3000h9000v9000h-9000Z'+o.d,'#071b24','#ffe2a1',2,'fill-rule="evenodd" fill-opacity=".72"'):''
 map.querySelector('#below').innerHTML=backdrop+clip+halo
 map.querySelector('#above').innerHTML=shade+'<g'+trim+'>'+line+boundaries+mark+'</g>'
 const detail=map.querySelector('#fine')
 if(detail)detail.innerHTML=extra
 // Fernwege und Flüsse werden in Nahansichten zurückgenommen.
 const water=map.querySelector('#rivers')
 if(water){
   const ratio=o.t==='wild'?.24:o.t==='scene'?.44:1
   for(const a of water.querySelectorAll('path')){
     a.dataset.pen??=a.getAttribute('stroke-width')
     a.setAttribute('stroke-width',ratio*Number(a.dataset.pen))
     if(a.dataset.name&&a.hasAttribute('stroke-dasharray'))a.setAttribute('stroke-dasharray',[3*ratio,2*ratio].join(' '))
   }
 }

}
async function paint(reset=true){
 const stamp=++token,key=baseKey(page)
 el('tip').hidden=true
 if(key!==cached){
   board.classList.add('busy')
   labels.replaceChildren()
   el('leaders').replaceChildren()
   const [raw,texture]=await Promise.all([unpack(library[key]),grain])
   if(stamp!==token)return
   const payload=raw.replace('__GRAIN__',()=>texture)
   const doc=new DOMParser().parseFromString(`<svg xmlns="http://www.w3.org/2000/svg" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" xmlns:xlink="http://www.w3.org/1999/xlink"><g id="below"/><g id="drawing">${payload}</g><g id="above"/></svg>`,'image/svg+xml')
   if(doc.querySelector('parsererror'))throw Error(key+' · SVG')
   map.replaceChildren(...Array.from(doc.documentElement.children,x=>document.importNode(x,true)))
   const rivers=map.querySelector('#rivers')
   if(rivers)rivers.insertAdjacentHTML('beforebegin','<g id="fine"></g>')
   cached=key
 }
 if(stamp!==token)return
 frame=bbox(db[page])
 if(reset){z=1;cx=frame[0]+frame[2]/2;cy=frame[1]+frame[3]/2}
 decorate()
 board.classList.remove('busy')
 position()
 board.dataset.ready=page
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
 if(!painting)painting=requestAnimationFrame(()=>{painting=0;position()})
}
function zoom(f,x,y){
 if(!view||board.classList.contains('busy'))return
 const before=z
 z=Math.min(6,Math.max(1,z*f))
 if(x!==undefined){
  cx+=(x-view.W/2)*(1-before/z)/view.factor
  cy+=(y-view.H/2)*(1-before/z)/view.factor
 }
 position()
}
function pixel([x,y]){return [(x-view.left)*view.factor,(y-view.top)*view.factor]}
const roleColors={city:'#8c3c2a',village:'#725535',D:'#5d2d50',H:'#782f22',F:'#285341',guest:'#345d64',site:'#335664',R:'#66435a'}
function roles(){
 const now=project(sample.at,page),qmap={}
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
 const queue=[]
 for(const id of ids.sort((a,b)=>score(b)-score(a))){
   const obj=db[id],area=!!obj.d,me=now===id,qs=qmap[id],urgent=me||qs
   if(page==='world'&&!urgent)continue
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
 const ctx=measure
 function word(name,x,y,r,bare,large,force){
   const f=large?15:bare?13:14
   ctx.font=(bare?'italic ':'')+'bold '+f+'px Georgia, Liberation Serif, serif'
   const w=Math.ceil(ctx.measureText(name).width/2)+(bare?3:12),h=bare?9:14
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
   const capital=obj.art==='Herrschaftssitz',isLand=o.t==='realm'
   const detail=['wild','village','ward','city','scene'].includes(o.t)
   const bare=isLand&&obj.t==='scene'
   const risk=obj.t==='wild'&&mode==='risk'
   let name=obj.n
   if(qs?.includes('hunt')&&obj.t==='wild'&&!risk)name+=' · Suche'
   if(risk)name+=' · '+(grades[grade(id)[0]]||'unbekannt')
   const showName=page!=='world'&&(urgent||risk||flags.names&&(main||capital||detail||z>=1.55||obj.t==='city'))
   const txt=showName?word(name,x,y,r,bare,detail,detail||urgent):''
   if(!txt&&!r)continue
   const color=capital?'#762524':roleColors[obj.t]||'#1b3439'
   const pin=r?`<span class="pin ${me?'player':''}" style="width:${2*r}px;height:${2*r}px;background:${color}">${icon(me&&isMap(id)?'here':emblem(obj))}</span>`:''
   const quest=qs?`<span class="quest ${qs.includes(tracking)?'tracked':''}"><b>${qs.length===1?'!':qs.length}</b></span>`:''
   all.push(`<button class="tag ${selected===id?'chosen':''}" aria-label="${esc(obj.n)}" data-id="${id}" style="left:${x}px;top:${y}px;z-index:${urgent?4:r?2:1}">${pin}${quest}${txt}</button>`)
 }
 if(o.waters&&flags.names)for(const [n,x,y] of o.waters){
    const [u,v]=pixel([x,y])
    if(z<1.6&&!['Greywater','Crownwash','Alder','Mereflow','Glassmere','Sandlark'].includes(n))continue
    if(!free(u,v,n.length*4,10))continue
    used.push([u,v,n.length*4,10])
    all.push(`<i class="water" style="left:${u}px;top:${v}px">${esc(n)}</i>`)
 }
 if(page!=='world')all.push('<svg style="position:absolute;top:16px;left:16px" width="56" height="56" viewBox="-35 -35 70 70"><use href="#rose"/></svg>')
 labels.innerHTML=all.join('')
 el('leaders').innerHTML=stems.join('')
}
const measure=document.createElement('canvas').getContext('2d')
