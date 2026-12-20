import {content as c,registered} from './tests/v4/chain_lib.js';
import {atlasPlaces} from './src/v4/geography.js';
import {regionalProfiles} from './src/v4/habitats.js';
import {trailProfile} from './src/v4/trails.js';
import {fieldSites} from './src/v4/battlefield.js';
import {linkRole,linkBook} from './src/v4/links.js';
import {worldView,planBoard,familiesOf} from './src/v4/quests/index.js';
import crossroads from './src/v4/quests/families/crossroads.js';
import {today} from './src/v4/domain.js';
import {recruit,train} from './tools/sim/k5/fixtures.mjs';
import {classPaths} from './src/v4/class_growth.js';
import {rankOf} from './src/derived.js';
let sites={};
for(const [id,p] of atlasPlaces) {
 if(regionalProfiles(id).length)sites[p.type]=(sites[p.type]||0)+1;
 const t=trailProfile(id);
 if(!t)continue;
 const profile=regionalProfiles(id).find(q=>q.species===t.species),level=profile.levels[1];
 console.log([t.name,p.name,p.type,level,rankOf(level,c)]);
}
console.log(sites);
console.log(['rogue.reedline_shot','ranger.twin_shot','mage.arcane_ward','mage.arcane_bolt'].map(k=>[k,linkRole(c.skills.get(k))]));
const populated=[...atlasPlaces.keys()].filter(k=>regionalProfiles(k).length);
console.log('Atlas entries',atlasPlaces.size,'with regional profiles',populated.length);
for (let [id,place] of atlasPlaces) {
 let t=trailProfile(id), f=fieldSites[id];
 if(t||f)console.log(id,place.name,t?.name,t?.tactic,f?.kind,regionalProfiles(id).map(k=>[k.species,k.levels]));
}
for (const k of c.classes.values()) if (['rogue','warrior','mage'].includes(k.id)) console.log(k.name,k.skill_pool?.map(id=>[id,linkRole(c.skills.get(id))]),k.styles?.map(o=>o.skill_pool));
const {g}=await registered({board:null,seed:21});
const s=structuredClone(g.state());
for(const [id,q] of Object.entries(s.quests))if(q.status==='listed')delete s.quests[id];
for (const [level,rank] of [[4,'Novice'],[5,'Novice'],[7,'Novice'],[15,'Proven']]) {
 s.entities.pc.sheet.level=level;
 const n={branch:'loc.alderwatch',rank,day:today(s),missing:5,have:[]};
 const board=planBoard(s,c,n,familiesOf(c));
 console.log(level,rank, 'candidates after rank+level gates',crossroads.ranks.includes(rank)?crossroads.offers(worldView(s,c,n)).length:0, 'pool',board.pool,'on board',board.offers.map(a=>a.family));
}
const setup=recruit(c,false);
for(let i=0;i<4;i++){
 if(i)train(c,setup,i);
 const state=setup.s, path=classPaths(state).find(p=>p.id==='hybrid');
 console.log('k5 fixture',i,path.n,path.earned,linkBook(state,c).map(p=>p.note));
}
