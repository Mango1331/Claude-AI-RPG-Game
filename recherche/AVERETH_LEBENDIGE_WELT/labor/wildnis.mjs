// Regionaler Entwurf. Keine Engine-Aktivierung und kein zusätzlicher PULSE-Wurf.
import {readFileSync as file} from 'node:fs';
import {resolve,join} from 'node:path';
import {pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const root=resolve(process.argv[2]),mod=p=>import(pathToFileURL(join(root,p)).href);
const {load}=await mod('tools/sim/combat.mjs'), c=await load();
const {huntGroupSize}=await mod('src/v4/quarry.js');
const {pulseWindow}=await mod('src/v4/pulse.js');
const src=new URL('../../AVERETH_WELTERWEITERUNG_PHASE_3C/gebiete/',import.meta.url);
const atlas=new Map();
for(const land of ['ash','cael','dusk','fang','nord','sued','vale']){
 for(const row of JSON.parse(file(new URL(land+'.json',src))))for(const p of row.teile){
  atlas.set(land+'-'+p.zeichen,{region:row.landschaft,name:p.name,risk:p.gefahr,habitat:p.habitat,animals:p.tiere,family:p.familie});
 }
}
assert.equal(atlas.size,392);
// Anteile innerhalb einer bereits passenden feindlichen Kreaturenbegegnung.
// Name, Körperkandidat, individuelles Fenster, Gewicht. Der letzte Eintrag ist die seltene Begegnungsart.
const profiles=[
 ['dusk-04c','Plover Reach','Zwischen Lerchen und Hasen sammeln Kinder nach der Ernte liegen gebliebene Ähren.',
 'Ein Streifen Stoppeln glänzt, als hätte jemand mit heißem Glas darübergestrichen.',
 'Dem Wassergraben folgen oder das verlorene Saatgut vor dem Regen bergen.',
 [['Ährenschleim','slime',1,1,77],['Wildschwein','boar',1,3,21],['verirrter Keiler','boar',4,7,2]]],
 ['vale-07b','Timber Mile','Ein Dachs schiebt Laub aus einem hohlen Stamm. Zwei Holzleute warten geduldig, bis er fertig ist.',
 'Ein Wolf folgt den Holzschlitten. Im Schlamm überlagern sich frische und alte Pfotenabdrücke.',
 'Die Schleifspur zum Holzlager lesen oder dem Wildwechsel gegen den Wind nachgehen.',
 [['Grauwolf','wolf',1,3,63],['Wildschwein','boar',4,7,32],['Honigbär','bear',8,11,5]]],
 ['cael-08a','Silken Arch','Ein Baummarder zieht einen Faden aus einem zurückgelassenen Webrahmen.',
 'An einem Stamm wächst eine zweite, versetzte Silhouette. Sie schält sich mit der Dämmerung ab.',
 'Die abgeworfene Rinde suchen oder die Spiegelung beobachten, bevor man den Hain betritt.',
 [['Seidenspinne','arthropod',4,7,55],['Waldkatze','feline',8,11,38],['Rindenwandler','armored_beast',12,14,7]]],
 ['dusk-09a','Red Rind','Eine Goblinfamilie tauscht Salz gegen getrocknete Pilze. Die Kinder zeichnen einen Dachs in den Staub.',
 'Auf den Stämmen zeigen schwarze Handabdrücke zum Wasser. Jemand führt eine Herde in die Gegenrichtung.',
 'Die Händler nach dem Zeichen fragen oder unterhalb der Furt die Fährten vergleichen.',
 [['Wolf','wolf',4,7,48],['plündernde Goblins','goblin',4,7,47],['alter Bär','bear',12,14,5]]],
 ['fang-07b','Night Root','Ein Waldkauz wendet den Kopf. Erst die Antwort aus der Erde lässt den wartenden Lehrmeister weitergehen.',
 'Eine Wurzel hebt sich beim Ausatmen. Ein Streifen frischer Kratzspuren endet an einer leeren Astgabel.',
 'Den fremden Atemrhythmus erlernen oder den noch warmen Abdruck im Moos verfolgen.',
 [['Kronenkatze','feline',8,11,55],['Waldgeist','spirit',12,14,37],['Nachtgeist','spirit',18,21,8]]],
 ['nord-06d','The Cold Ribs','Schneehasen ducken sich hinter einen Schlitten. Die Alpendohlen suchen weiter im Schnee.',
 'Ein Reißen im Wind. Hoch über der Kante hängt ein zweiter Schatten am ersten.',
 'Unter dem Fels die alte Expedition suchen oder am offenen Grat den Horst beobachten.',
 [['Gratwolf','wolf',8,11,50],['Eisgreif','raptor',15,17,40],['Firnbär','bear',22,25,10]]],
 ['ash-03a','Long Exhale','Motten drängen sich an den kalten Eisenrand einer Atemglocke. Ein Schuppenpfleger zählt ihre Flügelschläge.',
 'Zwischen zwei Dampfstößen rollen glühende Käfer aus den Ritzen. Die vordersten schirmen die kleineren ab.',
 'Das nächste kalte Intervall abwarten oder den abgekühlten Häutungen folgen.',
 [['Glutkäfer','arthropod',4,7,68],['Schlackenpanzer','armored_beast',12,14,26],['Dampfgeist','spirit',18,21,6]]],
 ['sued-09c','Pincer Coast','Ein Kormoran hat den Messingring einer alten Tauchleine im Schnabel.',
 'Ein Schaumkranz bleibt bei ablaufendem Wasser am selben Fleck stehen.',
 'Einen Taucher nach der Leine fragen oder das freigelegte Wrack vom Ufer aus betrachten.',
 [['Scherenläufer','arthropod',4,7,44],['Riffjäger','aquatic',8,11,52],['Gischtgeist','spirit',15,17,4]]]
];
const n=10000;
const rows=profiles.map(([id,name,quiet,trace,choice,types])=>{
 const source=atlas.get(id);
 assert.equal(source.name,name);
 assert.equal(types.reduce((s,t)=>s+t[4],0),100);
 const candidates=types.map(([kind,anchor,lo,hi,share])=>{
  assert(c.anchors.has(anchor));
  assert(Object.values(c.monsters.outdoor).some(x=>x.windows.some(([l,h])=>lo===l&&hi===h)));
  const bins=[0,0,0,0];
  for(let i=1;i<=n;i++){
   const k=huntGroupSize({rng:{seed:Math.imul(i,2654435761)>>>0}},c,{anchor},id+'#'+kind+'|17');
   assert(k>=1&&k<=4);
   bins[k-1]++;
  }
  return {kind,anchor,lo,hi,share,bins};
 });
 const mean=candidates.reduce((s,x)=>s+x.share*x.bins.reduce((a,b,i)=>a+(i+1)*b,0)/n/100,0);
 const large=candidates.reduce((s,x)=>s+x.share*(x.bins[2]+x.bins[3])/n,0);
 return {id,...source,quiet,trace,choice,candidates,mean,large};
});
const windows={};
for(const [i,phase] of ['day','evening','night'].entries()){
 const weights=Object.fromEntries(Object.entries(c.rules.pulse.kinds.wild).map(([k,a])=>[k,a[i]]));
 assert.equal(Object.values(weights).reduce((a,b)=>a+b),100);
 windows[phase]={weights,p:Array.from({length:11},(_,streak)=>pulseWindow(c,'wild',phase,0,streak).p)};
}
if(process.argv[3]==='html'){
 const template=file(new URL('wildnis.vorlage',import.meta.url),'utf8');
 process.stdout.write(template.replace('/*DATEN*/',JSON.stringify({rows,windows}).replaceAll('<','\\u003c')));
}else{
 console.log('id,gebiet,gefahr,individuen_mittel,ab_drei_pct,seltene_art_pct,gefahr_tag_A_pct,gefahr_tag_B_pct');
 for(const r of rows){
  const day=windows.day;
  const delta=[0,-10,-4,4,10][r.risk];
  console.log([r.id,r.name,r.risk,r.mean.toFixed(3),r.large.toFixed(2),r.candidates.at(-1).share,
   (day.p[0]*day.weights.danger/100).toFixed(2),(day.p[0]*(day.weights.danger+delta)/100).toFixed(2)].join(','));
 }
}
