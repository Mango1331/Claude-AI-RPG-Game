import {atlasPlaces} from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/v4/geography.js';
import {roads} from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/v4/routes_data.js';
import {regionalProfiles} from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/v4/habitats.js';
const byType={}, risk={}, biome={};
for(const r of atlasPlaces.values()){byType[r.type]=(byType[r.type]||0)+1; if(r.risk!=null){risk[r.type+':'+r.risk]=(risk[r.type+':'+r.risk]||0)+1;} if(r.biome) biome[r.biome]=(biome[r.biome]||0)+1;}
console.log('types',byType);console.log('risk',risk);console.log('biome',biome);
const realms=[...atlasPlaces.values()].filter(r=>r.type==='realm').map(r=>[r.id,r.name,r.detail]);
console.log('realms',realms);
console.log('roads',roads.length);
// level windows of regional profiles
const lv={};
for(const r of atlasPlaces.values()) if(['scene','wild'].includes(r.type)) for(const p of regionalProfiles(r.id)) {const k=p.levels.join('-'); lv[k]=(lv[k]||0)+1;}
console.log('population level windows (count of area x profile)',lv);
// sample rows
console.log([...atlasPlaces.values()].filter(r=>r.type==='scene').slice(0,3));
console.log([...atlasPlaces.values()].filter(r=>r.type==='wild').slice(0,3));
console.log([...atlasPlaces.values()].filter(r=>r.type==='D').slice(0,5));
console.log('D count', [...atlasPlaces.values()].filter(r=>r.type==='D').length);
