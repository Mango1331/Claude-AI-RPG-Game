// Eingefrorene Leseproben. Kein eigener Spielstand, kein Fortschritt durch Kartenaufruf.
const town='town.stadt_bild',market=town+'.2',march='dusk-04',rise=march+'d'
const samples={
 early:{at:town+'.at3',phase:0,quests:['hunt','road']},
 market:{at:'stand',phase:1,quests:['hunt','den','road','mail','talk']},
 hunt:{at:'dusk.thread-camp',phase:2,quests:['hunt','den','mail']},
 late:{at:town+'.at5',phase:3,quests:['talk']},
 author:{at:'stand',phase:4,quests:[]}
}
const jobs={
 hunt:{n:'Spuren im Kalk',type:'Jagd',symbol:'hunt',target:rise,text:'Im Gebiet Mossback Rise nach Spuren suchen. Ein genauer Aufenthaltsort ist unbekannt.'},
 den:{n:'Am Mooshügel',type:'Dungeon',symbol:'cave',target:'dusk.mossback-warrens',text:'Den bekannten Eingang von Mossback Warrens aufsuchen.'},
 road:{n:'Wagen nach Blackgate',type:'Eskorte',symbol:'route',target:'town.blackgate',text:'Von Ashbridge nach Blackgate. Die vereinbarte Königsstraße ist auf dem Landesblatt markiert.'},
 mail:{n:'Eine Kiste Beschläge',type:'Lieferung',symbol:'store',target:town+'.at9',text:'Am Schmiedehof von Flint & Bell am Osttor abgeben.'},
 talk:{n:'Der blaue Faden',type:'Gespräch',symbol:'talk',target:'memory.A',text:'Die Händlerin wurde zuletzt bei Moth & Needle im Marktviertel gesehen.'}
}
const reports={
 'dusk-04a':['ruhig','Gestern am Fluss · Ein Fuhrmann berichtet von einer ruhigen Überfahrt.'],
 'dusk-04d':['erhöht','Vor drei Tagen · Die Hirtin fand frische Spuren im Kalk.'],
 'dusk-04b':['gefährlich','Vorgestern am Steig · Die Fährtenleserin rät zur Vorsicht.']
}
const grades=['','ruhig','erhöht','gefährlich','sehr gefährlich']
const riskColors=['','#276f63','#b8841c','#b54921','#782459']
const types={world:'Kontinent',realm:'Land',scene:'Landschaft',city:'Stadt',village:'Dorf',wild:'Teilgebiet',ward:'Stadtviertel',D:'Dungeon',R:'Ruine',F:'Wald',H:'Jagdgebiet',site:'Entdeckung',service:'Anlaufstelle',guest:'Entdeckung'}
const byParent={},villages=[],maps=['world','realm','scene','city','village','wild','ward']
for(const [id,o] of Object.entries(db)){
 o.id=id
 if(o.up)(byParent[o.up]??=[]).push(id)
 if(o.landscape)villages.push(id)
}
function chain(id){const path=[];while(id){path.unshift(id);id=db[id].up}return path}
function groupOf(id){return chain(id)[1]}
function isMap(id){return id&&maps.includes(db[id].t)}
function level(id){return chain(id).length}
function holder(id){return isMap(id)?id:db[id].up}
function label(id){
 const o=db[id]
 if(o.t==='realm')return ['sued','nord'].includes(id)?'Freies Randgebiet':'Reich'
 if(o.t==='service'&&o.tag!=='Bestand 3/3B')return o.tag
 return o.art||types[o.t]
}
function grade(id){
 if(profile==='author')return [db[id].risk,'Übliche Gefahr laut Autorenentwurf.']
 const r=reports[id]
 return !r||sample.phase===0||id==='dusk-04b'&&sample.phase<2?[0,'Keine Auskunft.']:[grades.indexOf(r[0]),r[1]]
}
function known(id){
 const o=db[id],p=sample.phase
 if(o.t==='guest')return p>0&&(id!=='memory.C'||p>=3)
 if(profile==='author')return true
 if(o.t==='D'||o.t==='R')return p>=1&&id==='dusk.mossback-warrens'
 if(o.t==='site'){
   if(o.visibility==='extra')return p>=2&&id==='dusk.thread-camp'
   return o.visibility==='first'||o.visibility==='later'&&p>0
 }
 if(o.t==='service'&&o.up.startsWith(town+'.')&&p===0)return ['1','2','3','4','5'].some(i=>id===town+'.at'+i)
 return true
}
function quests(){
 return sample.quests.filter(q=>known(jobs[q].target))
}
function targets(id){
 const kids=byParent[id]||[],t=db[id].t
 if(!['scene','wild'].includes(t))return kids.filter(known)
 const extra=t==='scene'?kids.flatMap(i=>(byParent[i]||[]).filter(k=>['F','H','D','R'].includes(db[k].t))):[]
 return [...kids,...extra,...villages.filter(key=>chain(db[key].landscape).includes(id))].filter(known)
}
// Auf der feinsten bekannten Ebene bleibt das Ziel eine Fläche oder ein Symbol.
function project(goal,id){
 const o=db[goal],parent=db[id]
 if(!known(goal))return null
 if(id===goal)return id
 const city=chain(goal).find(key=>db[key].landscape)
 if(['scene','wild'].includes(parent.t)&&city&&chain(db[city].landscape).includes(id))return city
 if(parent.t==='scene'&&['D','H','R','F'].includes(o.t)&&chain(goal).includes(id))return goal
 const path=chain(goal),i=path.indexOf(id)
 return i<0?null:path[i+1]
}
function route(){
 if(profile==='early'||!flags.goals||!quests().includes('road')||groupOf(page)!=='dusk')return null
 if(page!=='dusk'&&!db[page].via)return null
 return db.dusk.escort
}
