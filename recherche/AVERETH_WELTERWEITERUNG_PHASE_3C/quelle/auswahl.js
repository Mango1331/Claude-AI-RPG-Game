// Redaktionelle Querverweise. Die Auswahl verändert ausschließlich den Bildausschnitt.
const field=el('field')
const realms=Object.fromEntries(Object.values(groups).map(names=>[books[names[0]][0][0],names[0]]))
const safe=t=>String(t).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const list=s=>s.map(safe).join(' · ')
const heading=s=>'<small>'+safe(s)+'</small>'
let area=null,preferred=null
function go(name){
 if(!books[name])return
 el('directory').close()
 shelf.value=name
 move(0)
}
function townButton(node,name,label){
 const a=document.createElement('button')
 a.textContent=label||name
 a.onclick=()=>go(name)
 node.append(a)
}
el('ledger').onclick=()=>{
 const panel=el('directory'),body=panel.querySelector('section'),t=towns[group]
 const line=([num,name,note,m,tag])=>'<tr><td>'+(m==='bei'?'bei ':'')+safe(num)+'</td><td><strong>'+safe(name)+'</strong></td><td>'+safe(note)+'</td></tr>'
 body.innerHTML='<h2>'+safe(group)+'</h2>'+list([t.art,t.landschaft,t.vorlage])+'<p>'+safe(t.umfeld)+'</p><table>'+t.anker.map(line).join('')+'</table>'+
 (t.form==='A'?'<p>„bei“ ergänzt einen Dienst an einer bestehenden Bildnummer.</p>':'')+
 '<p>Die Adressen sind Vorschläge. Warenbestand, Öffnung und Zugänglichkeit bleiben offen.</p>'+heading('Fernrichtungen')
 for(const w of t.wege){
   const label=w.weg+' · '+w.ziel
   if(towns[w.ziel])townButton(body,w.ziel,label)
   else {const v=document.createElement('p');v.textContent=label;body.append(v)}
 }
 panel.showModal()
 panel.scrollTop=0
}
el('plan').onclick=()=>{
 const t=towns[group],id='wild-'+t.land
 const opts=Object.values(zones[id]).filter(p=>p.bezug.includes(group))
 preferred=(opts.find(p=>p.block===t.landschaft)||opts[0]).zeichen
 legend(true)
 go(realms[id])
}
function focusPart(){
 const path=svg.querySelector('#f'+field.value)
 const b=path.getBBox(),matrix=svg.getScreenCTM().inverse().multiply(path.getScreenCTM())
 const center=new DOMPoint(b.x+b.width/2,b.y+b.height/2).matrixTransform(matrix)
 cx=center.x;cy=center.y
 scale=Math.min(6,Math.max(1.6,.72*Math.min(1510/b.width,1110/b.height)/matrix.a))
 position()
}
el('detail').onclick=focusPart
el('full').onclick=()=>zoom(.1)
function turn(step){
 field.selectedIndex=(field.selectedIndex+field.options.length+step)%field.options.length
 field.onchange()
}
el('backward').onclick=()=>turn(-1)
el('forward').onclick=()=>turn(1)
field.onchange=()=>{selectZone(field.value);if(scale>1.3)focusPart()}
const reports=[
 'Gestern, eigene Beobachtung · Beim letzten Licht kamen wir ohne Zwischenfall bis zur Anhöhe. Über die andere Seite weiß ich nichts.',
 'Vor neun Tagen, aus zweiter Hand · Eine Botin will nachts etwas sehr Großes gehört haben. Niemand hat es gesehen.'
]
function selectZone(code){
 field.value=code
 const p=area[code],stats=el('stats')
 for(const m of svg.querySelectorAll('.sel'))m.classList.remove('sel')
 for(const m of svg.querySelectorAll('[data-mark="'+code+'"],[data-zone="'+code+'"]'))m.classList.add('sel')
 const line=(headingText,value)=>heading(headingText)+'<p>'+value+'</p>'
 let out=heading(p.block)+'<h2>'+safe(p.name)+'</h2>'+list([code,p.lage,p.km2.toLocaleString('de-DE')+' km²'])+
 '<br>'+p.breite+' × '+p.hoehe+' km · W–O und N–S'
 if(index===2){
   const report=reports[Object.keys(area).indexOf(code)]
   out+=line('Reisewissen',report||'Keine Auskunft über dieses Gebiet.')+
   line('Zwei Berichte','Die türkis umrandeten Schilder tragen Nachrichten. Alter und Quelle zählen. Fehlende Berichte bedeuten keine Sicherheit.')
   stats.innerHTML=out
   for(const code of Object.keys(area).slice(0,2)){
     const b=document.createElement('button');b.textContent=code+' · '+area[code].name
     b.onclick=()=>{field.value=code;field.onchange()};stats.append(b)
   }
 }else{
   out+=line('Lebensraum',safe(p.habitat))
   if(index===1)out+=line('Übliche Gefahr',p.gefahr+' · '+safe(p.eindruck)+'<br>Einzelne Begegnungen können stark abweichen.')
   out+=line('Tiere',safe(p.tiere))+line('Mögliche Kreaturen',safe(p.familie))
   const features=[...p.fluesse,...Object.keys(p.seen),...p.wege]
   if(features.length)out+=line('Wasser und Wege',list(features))
   const known=p.bezug.filter(n=>!towns[n])
   if(known.length)out+=line('Weitere Landesziele',list(known))
   const near=p.bezug.filter(n=>towns[n])
   stats.innerHTML=out
   if(near.length){
     stats.insertAdjacentHTML('beforeend',heading('Ortsblätter')+'<div class="group" style="margin:9px 0"></div>')
     for(const n of near)townButton(stats.lastElementChild,n)
   }
 }
 key.scrollTop=0
}
function prepare(id,reset){
 area=zones[id]
 const city=towns[group]
 const author=city&&(city.karte===id||id===city.karte+'_plan'||id==='stadt_plan')
 el('ledger').hidden=el('plan').hidden=!author
 el('terrain').hidden=!area
 el('legend').textContent=area?'Gebietsbuch':'Legende'
 key.firstElementChild.hidden=!!area
 down.hidden=!!area&&index===2
 if(!area)return
 const selected=preferred||(!reset&&field.value)
 preferred=null
 svg.classList.add('zone')
 const risk=index===1
 for(const layer of ['tint','degrees']){
   const item=svg.querySelector('#'+layer)
   if(index===2)item.remove()
   else item.style.display=risk?'inline':'none'
 }
 svg.querySelector('#flurnamen').style.display=risk?'none':'inline'
 el('stripes').hidden=!risk
 field.replaceChildren()
 let prev
 for(const p of Object.values(area)){
   if(!prev||prev.label!==p.block){
     prev=document.createElement('optgroup')
     prev.label=p.block
     field.append(prev)
   }
   prev.append(new Option(p.zeichen+' · '+p.name,p.zeichen))
 }
 if(index===2)for(const code of Object.keys(area).slice(0,2))svg.querySelector('[data-mark="'+code+'"]').classList.add('report')
 selectZone(selected||field.value)
}
