// Run from the engine root. Derive compact geometry from the published sheets.
// Coordinates belong to the continent except for the local town plans.
import fs from 'node:fs';
import assert from 'node:assert/strict';
const read=k=>JSON.parse(fs.readFileSync('src/ui/stage/world/plates/'+k+'.json','utf8'));
const blocks=read('world').filter(o=>o.realm).map(o=>({...read(o.id),land:o.id}));
const all=blocks.flatMap(b=>b.items);
const anchors=Object.fromEntries(all.filter(o=>o.p && ['service','ward','city','village','scene','wild','site','F','H','R','D'].includes(o.t)).map(o=>[o.id,o.p]));
const edges=[],gates=[],passes=new Map();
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
        // Append entrances after Atlas II's indices (part of interrupted saves).
        if(last)(last.gate || place?.t==='D'?gates:edges).push([last.id,id,land,name,points.slice(last.i,i+1)]);
        last={id,i,gate:place?.t==='D'};
    });
}
edges.push(...gates);
// The sheets supply polygons, not biome transitions along roads. Sample
// the printed arcs offline at <= 1 unit and store only changes of area.
const zones=all.filter(o=>o.t==='wild').map(o=>{
    const xy=o.d.match(/-?\d+(?:\.\d+)?/g).map(Number);
    assert.ok(/^M[\d., L-]+Z$/i.test(o.d) && xy.length%2===0);
    return {...o,xy};
});
function region(x,y){
    return zones.find(({box:[a,b,w,h],xy})=>{
        if(x<a || y<b || x>a+w || y>b+h)return false;
        let inside=false;
        for(let i=0,j=xy.length-2;i<xy.length;j=i,i+=2){
            const u=xy[i+1],v=xy[j+1];
            if((u>y)!==(v>y) && x<(xy[j]-xy[i])*(y-u)/(v-u)+xy[i])inside=!inside;
        }
        return inside;
    })?.id??null;
}
for(const edge of edges){
    const line=edge[4],spans=[];
    const lengths=line.slice(1).map(([x,y],i)=>Math.hypot(x-line[i][0],y-line[i][1]));
    const total=lengths.reduce((a,b)=>a+b,0);
    let at=0;
    for(const [i,d] of lengths.entries()){
        const [x,y]=line[i],[a,b]=line[i+1],n=Math.ceil(d);
        for(let k=0;k<n;k++){
            const t=(k+.5)/n,id=region(x+(a-x)*t,y+(b-y)*t);
            if(spans.at(-1)?.[1]!==id)spans.push([Math.round(10000*(at+d*k/n)/total),id]);
        }
        at+=d;
    }
    edge.push(spans);
}
for(const id of passes.keys())assert.ok(new Set(edges.filter(e=>e[0]===id||e[1]===id).map(e=>e[2])).size>=2,id);
// The icon is decorative (a shop can be a tent or a tree). Prefer the
// explicit service category; older plates carry only a symbol.
const categories=new Set(['Ankauf','Alchemie','Schmiede','Ausrüstung','Heilung','Unterkunft','Versorgung','Kult','Markt','Gilde','Magie']);
const directory=all.filter(o=>o.t==='service' && categories.has(o.tag)).map(o=>[o.id,o.tag]);
const text='// Generated from the canonical plates by tools/atlas/routes.mjs.\n'+
    'export const serviceTags='+JSON.stringify(Object.fromEntries(directory))+';\n'+
    'export const anchors='+JSON.stringify(anchors)+';\nexport const roads=[\n'+edges.map(e=>JSON.stringify(e)).join(',\n')+'\n];\n';
fs.writeFileSync('src/v4/routes_data.js',text);
console.log(Object.keys(anchors).length,'anchors,',edges.length,'legs,',passes.size,'connections');
