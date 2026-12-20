import {atlasPlaces} from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/v4/geography.js';
for (const t of ['R','F','H','site']) {
  const rows=[...atlasPlaces.values()].filter(r=>r.type===t);
  console.log('==',t,rows.length);
  for (const r of rows.slice(0,6)) console.log(' ',r.id,'|',r.name,'|',r.detail,'|',r.description,'| up',r.up);
}
