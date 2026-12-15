function el(id){return document.getElementById(id)}
function esc(s){return String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')}
let page='world',mode='geo',tab='places',profile='market',sample=samples.market,selected=null,tracking='hunt'
const flags={goals:true,services:true,finds:true,names:true}
const filters={goals:'Aufträge und Weglinie',services:'Einrichtungen',finds:'Entdeckungen',names:'Ortsnamen'}
const intros={world:'Fünf Reiche und zwei freie Randgebiete. Wähle ein Land auf der Karte.',ward:'Wähle ein Zeichen für Einzelheiten.',city:'Wähle ein Viertel.',village:'Die Anlaufstellen liegen auf dem Dorfblatt.'}
const levels=['','I','II','III','IV']
const button=(id,n)=>`<button data-id="${id}">${esc(n)}</button>`
const state=(id,on)=>el(id).setAttribute('aria-pressed',String(!!on))
function panel(){
 const o=db[page],world=page==='world',region=o.t==='realm'
 const risk=mode==='risk',field=['scene','wild'].includes(o.t)
 const views=region||world?[['geo','Geografisch','geo'],['pol','Politisch','pol']]:field?[['geo','Gelände','geo'],['risk',profile==='author'?'Übliche Gefahr':'Gefahrenberichte','risk']]:[]
 el('modes').innerHTML=views.map(([key,n,s])=>`<button aria-pressed="${mode===key}" data-mode="${key}">${icon(s)}${n}</button>`).join('')
 el('modes').hidden=!views.length
 el('crumbs').innerHTML=chain(page).map(id=>id===page?'<strong>'+esc(o.n)+'</strong>':button(id,db[id].n)+icon('next')).join('')
 el('back').disabled=world
 el('level').textContent=levels[level(page)]+'  ·  '+label(page)
 el('caption').textContent=risk?(profile==='author'?'Autorenurteil · ruhig bis sehr gefährlich · keine Ranggrenze':'Nur überlieferte Hinweise · Grau bedeutet unbekannt'):region&&mode==='pol'?'Farben zeigen politische Räume · Details im Buch':route()?'Vereinbarte Strecke auf der Königsstraße · keine Pflichtstopps':world?'Land wählen  ·  Mausrad zum Zoomen  ·  Ziehen zum Verschieben':o.t==='city'?'Viertel wählen · Über den Pfad zurück':isMap(page)?'Flächen und Zeichen auswählen · Esc führt zurück':''
 const current=sample.at
 el('locate').title='Alaric · '+db[current].n
 el('quests').innerHTML=icon('quest')+'Aufträge · '+quests().length
 state('quests',tab==='quests');state('places',tab==='places')
 let sub=o.sub||intros[o.t]||''
 if(o.t==='wild'){
   if(risk)sub=grade(page)[1]
   else sub=[o.sub,...o.water,...o.roads].join(' · ')
 }
 if(o.t==='scene'&&risk)sub=profile==='author'?'Übliche Gefahr im ungeschützten Gelände.':'Überlieferte Berichte können veraltet sein.'
 if(o.t==='ward'&&o.sub)sub+=' · Westufer des Greywater'
 el('title').innerHTML=`<small>${world?'Der Kontinent':esc(label(page))}</small><h1>${esc(o.n)}</h1><p>${esc(sub)}</p>`
 let q=flags.goals&&tracking&&jobs[tracking]
 el('follow').innerHTML=q?`<button data-track="${tracking}">${icon(q.symbol)}<span><small>Verfolgt · ${q.type}</small>${esc(q.n)}<em>${esc(db[q.target].n)}</em></span>${icon('next')}</button>`:`<button id="homeHint">${icon('here')}<span><small>Alaric</small>${esc(db[current].n)}</span></button>`
 if(tab==='quests')jobList()
 else list()
}
function jobList(){
 const rows=quests().map(id=>{
   const job=jobs[id],active=id===tracking
   return `<article class="target ${active?'focus':''}"><small>${job.type}${active?' · verfolgt':''}</small><h3>${esc(job.n)}</h3><em>${esc(db[job.target].n)}</em><p>${esc(id==='road'&&profile==='early'?'Ziel ist Blackgate. Die genaue Strecke ist noch offen.':job.text)}</p><div class="pair"><button data-toggle="${id}">${active?'Nicht verfolgen':'Verfolgen'}</button><button data-track="${id}">${id==='road'&&profile!=='early'?'Strecke zeigen':'Ziel zeigen'}</button></div></article>`
 })
 el('book').innerHTML=rows.length?(flags.goals?'':'<p class="empty">Auftragszeichen sind ausgeblendet.</p>')+rows.join(''):'<p class="empty">Im Autorenblick sind keine Aufträge aktiv.</p>'
}
function list(){
 const o=db[page],{now,qmap}=roles(),risk=mode==='risk'
 let groups={},text=''
 const ids=targets(page).filter(id=>visible(id,now,qmap))
 if(selected&&ids.includes(selected)){
   const a=db[selected]
   text+=`<div class="detail"><small>${esc(label(selected))}${selected===now?' · Hier bist du':''}</small><h3>${esc(a.n)}</h3><p>${esc(a.sub||'Bekanntes Ziel auf der Karte.')}</p>${(qmap[selected]||[]).map(q=>'<em>'+esc(jobs[q].n)+'</em>').join('')}<div class="pair"><button id="dismiss">Schließen</button></div></div>`
 }
 if(o.t==='wild'&&risk)text+=`<div class="detail"><small>${profile==='author'?'Übliche Gefahr':'Letzte Auskunft'}</small><h3>${grades[grade(page)[0]]||'Unbekannt'}</h3>${profile==='author'?'<p>Typische Tiere · '+esc(o.life)+'</p>':''}</div>`
 const order=['Reiche','Freie Randgebiete','Städte und Sitze','Teilgebiete','Viertel','Anlaufstellen','Entdeckungen','Siedlungen','Abenteuerziele','Landschaften','Dörfer']
 for(const id of ids){
   const t=db[id].t
   const section=({realm:['sued','nord'].includes(id)?order[1]:order[0],city:order[2],village:order[10],wild:order[3],ward:order[4],guest:order[6],site:order[6],service:order[5],scene:order[9]})[t]||order[8]
   ;(groups[section]??=[]).push(id)
 }
 function row(id){
   const a=db[id],qs=qmap[id],me=now===id,area=a.t==='wild'
   let sub=['service','site','realm','guest'].includes(a.t)?a.sub:area?a.sub:''
   if(a.t==='ward'&&a.sub)sub=a.sub
   if(a.t==='guest')sub=(id==='memory.A'?'Händlerin · ':'')+a.sub
   if(qs?.includes(tracking)&&a.t==='wild'&&!risk)sub='Suchgebiet · '+a.sub
   if(a.art==='Herrschaftssitz')sub='Herrschaftssitz'
   if(['D','R','H','F'].includes(a.t))sub=label(id)
   if(mode==='pol'&&a.rule)sub=a.rule
   if(area&&risk){const [n,msg]=grade(id);sub=(grades[n]||'unbekannt')+(n&&profile!=='author'?' · '+msg:'')}
   return `<button class="row ${selected===id?'chosen':''}" data-id="${id}"><span class="badge ${me?'here':''}" style="${area&&risk?'background:'+(riskColors[grade(id)[0]]||'#253537'):a.color?'color:#fff2c4;background:'+a.color:''}">${icon(emblem(a))}</span><span class="name">${esc(a.n)}${sub?'<em>'+esc(sub)+'</em>':''}</span>${me?'<span class="here" title="Mein Standort">'+icon('here')+'</span>':''}${qs?'<span class="hot" title="Aufträge">'+icon('quest')+'</span>':''}${isMap(id)?icon('next'):''}</button>`
 }
 for(const section of order)if(groups[section]){
   const ids0=groups[section]
   text+='<small>'+section+'</small>'+ids0.map(row).join('')
 }
 if(o.landscape)text+=`<div class="pair"><button data-id="${db[o.landscape].up}">${icon('geo')}Umland · ${esc(db[db[o.landscape].up].n)}</button></div>`
 if(!ids.length)text+='<p class="empty">Hier sind derzeit keine weiteren Ziele verzeichnet.</p>'
 if(o.t==='scene'&&mode!=='risk'){
    const related=(o.t==='scene'?byParent[page]:[page]).map(i=>db[i])
    const links=[...new Set(related.flatMap(a=>[...a.water,...a.roads]))]
    if(links.length)text+='<small>Wasser und Wege</small><p class="empty">'+esc(links.join(' · '))+'</p>'
 }
 if([market,'dusk-04b'].includes(page)&&profile!=='author'){
   const city=page===market
   const other=city?(sample.phase===0?'market':'early'):(sample.phase<2?'hunt':'market')
   const example=city?(other==='early'?'Vor der Händlerin':'Händlerin entdecken'):(other==='hunt'?'Lager entdecken':'Vor dem Lagerfund')
   text+='<small>Beispielstand wechseln</small><div class="pair"><button data-sample="'+other+'">'+example+'</button></div>'
 }
 el('book').innerHTML=text
}
function change(id,focus=null,keepTab=false){
 if(!id||!known(id))return
 selected=focus
 if(!isMap(id)){selected=id;id=holder(id)}
 const reset=id!==page
 if(reset&&!(mode==='pol'&&['realm','world'].includes(db[id].t))&&!(mode==='risk'&&['wild','scene'].includes(db[id].t)))mode='geo'
 page=id
 if(!keepTab)tab='places'
 el('book').scrollTop=0
 if(selected&&!known(selected))selected=null
 if(selected&&!visible(selected,null,{})){
   if(db[selected].t==='service')flags.services=true
   else flags.finds=true
   filterUI()
 }
 if(reset)delete board.dataset.ready
 panel()
 return paint(reset)
}
function jump(){
 const dest=sample.at
 change(dest)
 if(z!==1)zoom(1/z)
}
function track(id,open){
 if(!quests().includes(id))return
 tracking=tracking===id&&!open?null:id
 if(tracking)flags.goals=true
 filterUI()
 if(open){
   change(id==='road'?'dusk':jobs[id].target)
   zoom(1/z)
 }else{panel();paint(false)}
}
function filterUI(){
 el('options').innerHTML=Object.entries(filters).map(([id,name])=>`<label><input type="checkbox" data-flag="${id}" ${flags[id]?'checked':''}>${name}</label>`).join('')+'<p class="empty">Standort und aktive Zielzeichen haben Vorrang.</p>'
}
function menu(on){
 el('filter').setAttribute('aria-expanded',String(on))
 el('options').hidden=!on
}
function profileChange(){
 profile=el('save').value;sample=samples[profile]
 tracking=quests()[0]||null
 selected=null
 tab='places'
 el('book').scrollTop=0
 panel();paint(false)
}
function bar(){
 el('back').innerHTML=icon('back')
 el('locate').insertAdjacentHTML('afterbegin',icon('here'))
 el('filter').insertAdjacentHTML('afterbegin',icon('filter'))
 el('places').insertAdjacentHTML('afterbegin',icon('book'))
 el('expand').innerHTML=icon('expand')
 el('back').onclick=()=>change(db[page].up)
 el('locate').onclick=jump
 el('filter').onclick=()=>menu(el('options').hidden)
 el('options').onchange=e=>{
   flags[e.target.dataset.flag]=e.target.checked;selected=null
   panel();paint(false)
 }
 el('save').value=profile
 el('save').onchange=profileChange
 for(const n of ['quests','places'])el(n).onclick=()=>{tab=n;panel();el('book').scrollTop=0}
 el('help').onclick=()=>el('guide').showModal()
 el('expand').onclick=()=>{const a=document.querySelector('aside');a.hidden=!a.hidden;state('expand',a.hidden)}
 el('minus').onclick=()=>zoom(.75)
 el('plus').onclick=()=>zoom(4/3)
 el('scale').onclick=()=>zoom(1/z)
 filterUI()
}
bar()
document.addEventListener('click',e=>{
 if(!e.target.closest('#display'))menu(false)
 const b=e.target.closest('button')
 if(!b||board.contains(b))return
 if(b.dataset.id)change(b.dataset.id)
 if(b.dataset.sample){el('save').value=b.dataset.sample;profileChange()}
 if(b.dataset.track)track(b.dataset.track,true)
 if(b.dataset.toggle)track(b.dataset.toggle,false)
 if(b.dataset.mode){mode=b.dataset.mode;panel();paint(false)}
 if(b.id==='homeHint')jump()
 if(b.id==='dismiss'){selected=null;panel();pins()}
})
document.addEventListener('keydown',e=>{
 if(el('guide').open||e.target.matches('select,input')||e.ctrlKey||e.altKey||e.metaKey)return
 if(e.key==='Escape'){
   if(!el('options').hidden)menu(false)
   else if(selected){selected=null;panel();pins()}
   else if(db[page].up)change(db[page].up)
 }
 if(e.key.toLowerCase()==='l')el('expand').click()
 if(e.key==='0')zoom(1/z)
 if(e.key==='+'||e.key==='-')zoom(e.key==='+'?4/3:.75)
})
let drag=null,over=null
function hot(id){
 if(over===id)return
 for(const e of document.querySelectorAll('.over'))e.classList.remove('over')
 over=id
 if(id)for(const e of document.querySelectorAll('[data-id="'+CSS.escape(id)+'"]'))e.classList.add('over')
}
el('book').onpointermove=e=>hot(e.target.closest('[data-id]')?.dataset.id)
el('book').onpointerleave=()=>hot(null)
board.onpointerleave=()=>{hot(null);el('tip').hidden=true}
board.onwheel=e=>{
 e.preventDefault()
 const b=board.getBoundingClientRect()
 zoom(Math.exp(-e.deltaY*.0019),e.clientX-b.left,e.clientY-b.top)
}
board.onpointerdown=e=>{
 if(e.button||board.classList.contains('busy'))return
 board.setPointerCapture(e.pointerId)
 drag={x:e.clientX,y:e.clientY,cx,cy,id:e.target.closest('[data-id]')?.dataset.id}
 el('tip').hidden=true
}
board.onpointermove=e=>{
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
 const notes=[label(id),id===now?'Mein Standort':'',...(qmap[id]||[]).map(k=>jobs[k].n)].filter(Boolean)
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
new ResizeObserver(repaint).observe(board)
change('world')
