// Run from the engine root. Derive compact geometry from the published sheets.
// Coordinates belong to the continent except for the local town plans.
import fs from 'node:fs';
import assert from 'node:assert/strict';
const read=k=>JSON.parse(fs.readFileSync('src/ui/stage/world/plates/'+k+'.json','utf8'));
const blocks=read('world').filter(o=>o.realm).map(o=>({...read(o.id),land:o.id}));
const all=blocks.flatMap(b=>b.items);
const anchors=Object.fromEntries(all.filter(o=>o.p && ['service','ward','city','village','scene','wild','site','F','H','R'].includes(o.t)).map(o=>[o.id,o.p]));
const edges=[],passes=new Map();
for(const {roads,land} of blocks)for(const {name,stops,points} of roads){
    assert.equal(stops.length,points.length);
    let last;
    stops.forEach((n,i)=>{
        if(!n)return; // retain unlabelled bends inside the printed leg
        const hits=all.filter(o=>o.n===n && o.p && Math.hypot(o.p[0]-points[i][0],o.p[1]-points[i][1])<.1);
        assert.ok(hits.length<=1);
        const place=hits[0];
        // Unnamed in the place book. Only identical published border
        // endpoints are joined. They do not create selectable destinations.
        const id=place?.id || '@'+points[i].join(',');
        if(!place){
            assert.ok(!passes.has(id) || passes.get(id)===n);
            passes.set(id,n);
        }
        if(last && place?.t!=='D')edges.push([last.id,id,land,name,points.slice(last.i,i+1)]);
        last=place?.t==='D'?null:{id,i};
    });
}
for(const id of passes.keys())assert.ok(new Set(edges.filter(e=>e[0]===id||e[1]===id).map(e=>e[2])).size>=2,id);
// The icon is decorative (a shop can be a tent or a tree). Prefer the
// explicit service category; older plates carry only a symbol.
const categories=new Set(['Ankauf','Alchemie','Schmiede','Ausrüstung','Heilung','Unterkunft','Versorgung','Kult','Markt','Gilde','Magie']);
const directory=all.filter(o=>o.t==='service' && categories.has(o.tag)).map(o=>o.id);
const text='// Generated from the canonical plates by tools/atlas/routes.mjs.\n'+
    'export const directory=new Set('+JSON.stringify(directory)+');\n'+
    'export const anchors='+JSON.stringify(anchors)+';\nexport const roads=[\n'+edges.map(e=>JSON.stringify(e)).join(',\n')+'\n];\n';
fs.writeFileSync('src/v4/routes_data.js',text);
console.log(Object.keys(anchors).length,'anchors,',edges.length,'legs,',passes.size,'connections');
