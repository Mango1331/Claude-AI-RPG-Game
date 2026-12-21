import fs from 'node:fs';
import assert from 'node:assert/strict';
import {gunzipSync} from 'node:zlib';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
// Run: node GRUPPENPROBE.mjs /path/to/avereth-engine (exact .336 checkout)
const src = path.resolve(process.argv[2] || '.')+'/src/';
const code= fs.readFileSync(src+'v4/group_combat.js','utf8');
const scenes= fs.readFileSync(src+'v4/scene_handles.js','utf8');
const tactical=scenes.slice(scenes.indexOf('export function tacticalHere('),scenes.indexOf('\nconst BANDS',scenes.indexOf('export function tacticalHere('))).replace('export function','function');
const body=code.replace(/^import .*;\s*$/gm,'').replace(/export function/g,'function');
const groupJoiners=new Function('actorTraits',tactical+'\n'+body+'\nreturn groupJoiners;')(()=>{throw Error('NPC branch not exercised');});
const chat=fileURLToPath(new URL('./originale/chat.original.jsonl.gz',import.meta.url));
const m=gunzipSync(fs.readFileSync(chat)).toString('utf8').trim().split('\n').map(JSON.parse).slice(1);
const S={entities:{},scene:{present:['pc'],positions:{},awareness:{},concealed:[],threats:[]},pending_intents:{}};
for(const {t,d} of m[10].extra.avereth.events){
 if(t==='entity.created') S.entities[d.entity.id]=structuredClone(d.entity);
 if(t==='scene.entered'){ S.scene.present.push(d.id); S.scene.positions[d.id]={band:d.band};}
 if(t==='entity.updated') Object.assign(S.entities[d.id],d.set);
 if(t==='scene.position') S.scene.positions[d.id]={band:d.band,cover:d.cover};
 if(t==='scene.awareness')S.scene.awareness[d.id]=d.level;
 if(t==='combat.intent')S.pending_intents[d.who]=d.intent;
}
const A='mon.grain_imp', B='mon.grain_imps_others_1', C='mon.grain_imps_others_2';
const run=(s,leads=[A])=>groupJoiners(s,{},leads,{c:true,pcAttacks:true});
const same=structuredClone(S);same.entities[A].group=S.entities[B].group;
const threats=structuredClone(S);threats.entities[B].threat=threats.entities[C].threat=true;
const slot=structuredClone(same); for(const id of [A,B,C]) slot.entities[id].slot={dungeon:'test',instance:'i',floor:1,cycle:1,id:'same'};
const unrelated=structuredClone(S);unrelated.entities[B].species='deer';unrelated.entities[C].species='deer';
const outputs={
 original:run(S),sameGroupOnly:run(same),threatTrueOnly:run(threats),sameDungeonSlot:run(slot),unrelatedPassive:run(unrelated), B_original:run(S,[B])
};
assert.deepEqual(outputs.original,{now:[],later:[]});
assert.deepEqual(outputs.sameGroupOnly,{now:[],later:[]});
assert.deepEqual(outputs.threatTrueOnly.now,[B,C]);
assert.deepEqual(outputs.sameDungeonSlot.now,[B,C]);
assert.deepEqual(outputs.unrelatedPassive.now,[]);
assert.deepEqual(outputs.B_original.now,[]);
console.log(JSON.stringify({scope:'Isolated actual groupJoiners+tacticalHere function bodies, exact relevant M10 emitted entities/scene, NPC actorTraits unreachable; not full fold/replay',A:{group:S.entities[A].group??null,threat:S.entities[A].threat},B:{group:S.entities[B].group,threat:S.entities[B].threat},C:{group:S.entities[C].group,threat:S.entities[C].threat},outputs},null,2));
