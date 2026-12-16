// Run from the data directory after exporting the machine-readable input records.
// The deliberately corrupted objects are disposable in-memory copies.
import fs from 'node:fs';
import assert from 'node:assert/strict';
const result=[];
function probe(n,step,predicate,mutate,description){
 const rows=JSON.parse(fs.readFileSync(n+'.inputs.json'));
 const row=rows.find(x=>x.step===step);
 assert.ok(row);
 assert.ok(predicate(row),description);
 const copy=structuredClone(row);mutate(copy);
 assert.ok(!predicate(copy),'undetected: '+description);
 result.push({n,step,description,original:true,mutationRejected:true});
}
probe('pilot',11,t=>t.before.gold-t.after.gold===20 && t.events.filter(x=>x==='guild.registered').length===1,t=>t.after.gold-=20,'Doppelte Gebühr');
probe('pilot',22,t=>t.before.mp-t.after.mp===14 && t.events.includes('encounter.started'),t=>t.after.mp=t.before.mp,'Fehlende MP-Kosten');
probe('pilot',41,t=>t.after.gold-t.before.gold===30 && t.after.xp-t.before.xp===115 && t.quests.some(q=>q.to==='completed') && t.events.filter(e=>e==='transaction.completed').length===1,t=>t.events.push('transaction.completed'),'Zweite Abrechnung bei gleichem Saldo');
probe('mara',30,t=>t.before.hp===12 && t.after.hp===0 && t.events.includes('encounter.ended') && t.before.xp===t.after.xp,t=>t.after.xp++,'XP beim Tod');
probe('linn',59,t=>t.after.gold===t.before.gold && JSON.stringify(t.after.inventory)===JSON.stringify(t.before.inventory),t=>t.after.gold+=7,'Umsatz bei der Preisanfrage');
const f='obj.loot.slate_crow.feather.f',k='obj.loot.slate_crow.talon.f';
probe('linn',61,t=>t.after.gold-t.before.gold===7 && t.before.inventory[f]===3 && t.after.inventory[f]===1 && t.before.inventory[k]===1 && !t.after.inventory[k],t=>delete t.after.inventory[f],'Verlust der letzten Feder');
probe('ivo',104,t=>t.before.gold-t.after.gold===80 && t.events.includes('object.created'),t=>t.after.gold-=1,'Abweichender Buchpreis');
probe('ivo',117,t=>t.after.time.minute-t.before.time.minute===720 && t.after.hp===105 && t.after.mp===140,t=>t.after.time.minute-=60,'Falsche Nachtlänge');
probe('ivo',123,t=>['skill.learned','growth.closed'].every(e=>t.events.includes(e)),t=>t.events=t.events.filter(e=>e!=='skill.learned'),'Abschluss ohne erlernte Fähigkeit');
probe('ivo',187,t=>t.events.includes('encounter.ended')&&!t.events.includes('quest.objective'),t=>t.events.push('quest.objective'),'Zielerfüllung durch den falschen Gegner');
probe('ivo',209,t=>t.before.mp-t.after.mp===6&&t.events.includes('encounter.updated'),t=>t.after.mp=t.before.mp,'Kostenloser Schutzzauber');
probe('ivo',262,t=>t.before.mp-t.after.mp===16&&['quest.party_work','quest.objective','dungeon.cleared'].every(k=>t.events.includes(k)),t=>t.events=t.events.filter(k=>k!=='quest.party_work'),'Fehlender Gruppenbeleg');
probe('ivo',265,t=>t.after.gold-t.before.gold===73&&t.money.some(m=>m.id==='npc.lisbet_keeling'&&m.delta===72)&&t.quests.filter(q=>q.to==='completed').length===1,t=>t.money[2].id='pc','Falscher Empfänger bei gleichem Gesamtbetrag');
console.log(JSON.stringify(result,null,2))
