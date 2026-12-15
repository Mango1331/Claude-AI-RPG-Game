import {pathToFileURL} from 'node:url';
import {writeFileSync} from 'node:fs';
import {resolve} from 'node:path';
import assert from 'node:assert/strict';
const mod=p=>import(pathToFileURL(resolve(process.argv[2],'src/v4',p+'.js')).href);
const {atlasPlaces:db,atlasChildren:children,riskLabels}=await mod('geography');
const {regionalProfiles}=await mod('habitats');
const {designs}=await mod('regional_dungeons');
const {atlasVersion}=await mod('geography_data');
const out=[];
const emit=(...lines)=>out.push(...lines);
const saved=name=>{writeFileSync(new URL('../'+name+'.md',import.meta.url),out.join('\n').trimEnd()+'\n');out.length=0;};
emit('# Jagdgründe und Warnzeichen','',
'**Autorenansicht mit Spoilern.** Aus dem Produktindex '+atlasVersion+'. Die englischen Arten und Spuren entsprechen dem Erzählkontext. Die Landschaft liefert eine übergreifende Art, jedes Teilgebiet ein lokales Profil. Wo beide dieselbe Art beschreiben, gilt nur das gemeinsame Profil. Die angegebenen Tiere beleben die Umgebung. Sie werden dadurch keine Kampfteilnehmer.','',
'Die erste Spanne nennt das gewöhnliche Erwachsenenlevel, die zweite die typische Gruppe eines neuen gezielten Fundes. Die Einschätzung der Gegend fasst auch Geländegefahren zusammen. Sie ist kein Mindestlevel.','');
let areas=0,wilds=0;
for(const country of children.get('world')){
 emit('## '+country.name,'');
 for(const scene of children.get(country.id).filter(r=>r.type==='scene')){
  const [p]=regionalProfiles(scene.id);
  areas++;
  emit('### '+scene.name,'',scene.description+' '+scene.animals+' prägen die Landschaft.','',
   '**'+p.species+'** · '+p.anchor+' · L '+p.levels.join('–')+' · Gruppe '+p.group.join('–')+' · '+p.sign+'.','',
   '| Teilgebiet | Lage und Gelände | Tiere | Gefahr | Lokale Familie und Körperprofil | Level / Gruppe | Spur |',
   '|---|---|---|---|---|---|---|');
  for(const w of children.get(scene.id).filter(r=>r.type==='wild')){
   wilds++;
   const [q]=regionalProfiles(w.id);
   emit('| '+w.name+' | '+w.direction+' · '+w.description+' | '+w.animals+' | '+riskLabels[w.risk]+' | '+w.family+' · '+q.species+' ('+q.anchor+') | '+q.levels.join('–')+' / '+q.group.join('–')+' | '+q.sign+' |');
  }
  emit('');
 }
}
assert.deepEqual([areas,wilds],[98,392]);
saved('07_JAGDGRUENDE');
emit('# Die 33 Dungeonziele','',
'**Autorenansicht mit Spoilern.** Drei eingeführte Wurzeln bleiben bestehen. Zehn erhalten eigene neue Besetzungen. Die weiteren Ziele haben einen festen Ort. Sie erhalten aus ihrem Kartensymbol allein keine Instanz.','',
'| Ziel | Gebiet | Stand |','|---|---|---|');
let n=0;
for(const r of db.values())if(r.type==='D'){
 const w=db.get(r.up);
 n++;
 const status=designs[r.id]?Object.values(designs[r.id].floors).map(f=>f.rank).join(' → '):['Old Crown Catacombs','Glimmerdeep Grotto','Mossback Warrens'].includes(r.name)?'bestehende Wurzel':'feste Adresse';
 emit('| '+r.name+' | '+db.get(w.up).name+' · '+w.name+' | '+status+' |');
}
assert.equal(n,33);
emit('','## Besetzung der zehn neuen Wurzeln','',
'Jede Tabellenzeile entspricht einer Begegnung. Alternativen wechseln mit dem Zyklus. Überlebende behalten ihre individuelle Identität innerhalb der laufenden Etageninstanz. Nur die erste Figur einer Wache oder eines Endkampfs erhält die Sonderrolle. Der Abstand beschreibt die Ausgangslage beim Betreten.','');
for(const [id,d] of Object.entries(designs)){
 emit('### '+db.get(id).name,'','*'+d.gate.text+'* · '+d.theme,'');
 for(const [k,f] of Object.entries(d.floors)){
  emit('**Etage '+k+' · '+f.rank+'**. Mögliche ruhige Abschnitte zwischen Kontakten '+f.pace.join(' oder ')+'. Abschlussbild „'+f.manifest+'“.','',
  '| Begegnung | Besetzung |','|---|---|');
  for(const sl of f.slots){
   const parts=sl.formations.map(roster=>{
    const groups=new Map();
    for(const m of roster){
     const key=m.species+' · '+m.anchor+' · '+(m.range?'Fernwirkung':m.band==='MEDIUM'?'hinten':'vorne');
     groups.set(key,(groups.get(key)||0)+1);
    }
    return [...groups].map(([label,count])=>count+' × '+label).join(' + ');
   });
   emit('| '+({minion:'Gruppe',guard:'Wache',boss:'Endgegner'}[sl.role])+(sl.name?' · '+sl.name:'')+' | '+parts.join(' **oder** ')+' |');
  }
  emit('');
 }
}
saved('08_DUNGEONS');
