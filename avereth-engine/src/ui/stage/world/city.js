import { atlasPlaces } from '../../../v4/geography.js';
import { facilities } from '../../../v4/towns.js';

// The address plan is shared with the engine. Resolve added and moved
// storefronts once on the actual local plate, never on a travel polyline.
export function citySheets(printed) {
    const sheets = new Map(printed.map(o=>[o.id,o]));
    const pinned = new Map();
    const waiting = [];
    for (const row of atlasPlaces.values()) {
        const old = sheets.get(row.id);
        if (row.type==='ward' && old) {
            // The Cinder Throne ward lines share a vertex rounded
            // to 449.24 on one side and 449.25 on the other.
            const d = old.id==='town.cinder.1' ? old.d.replace('719.11,449.24','719.11,449.25') : old.d;
            sheets.set(row.id,{...old,d, n:row.district, alias:row.alias,
                sub:old.sub||row.alias});
        }
        if (!row.role || (!old && !row.added) || !sheets.has(row.up)) continue;
        const [title,tag] = facilities[row.role];
        const pin = {...old, id:row.id, n:row.name, t:'service', up:row.up, title, tag,
            sym:row.detail, added:row.added, role:row.role, primary:row.primary};
        sheets.set(row.id,pin);
        if (!pinned.has(row.up)) pinned.set(row.up,[]);
        const placed = pinned.get(row.up);
        if (row.added || row.relocated || !pin.p || placed.some(p=>dist(p,pin.p)<45))
            waiting.push(pin);
        else placed.push(pin.p);
    }
    const grids = new Map();
    for (const pin of waiting) {
        const ward = sheets.get(pin.up);
        if (!grids.has(pin.up)) grids.set(pin.up,slots(ward));
        const placed = pinned.get(pin.up);
        let best=-Infinity;
        for (const {p,margin} of grids.get(pin.up)) {
            const score = Math.min(margin*1.6,...placed.map(q=>dist(p,q)));
            if (score>best) { best=score; pin.p=p; }
        }
        placed.push(pin.p);
    }
    return [...sheets.values()];
}

const dist = ([x,y],[u,v])=>Math.hypot(x-u,y-v);
function slots(o) {
    const [l,t,w,h]=o.box||[190,160,1120,780];
    const points=o.d?.match(/-?[\d.]+,-?[\d.]+/g).map(s=>s.split(',').map(Number))
        || [[l,t],[l+w,t],[l+w,t+h],[l,t+h]];
    const cells=[];
    for (let i=1;i<16;i++) for (let j=1;j<16;j++) {
        const x=l+i*w/16, y=t+j*h/16;
        let inside=false,margin=Infinity;
        for (let a=0,b=points.length-1;a<points.length;b=a++) {
            const [u,v]=points[a], dx=points[b][0]-u, dy=points[b][1]-v;
            if (!dx&&!dy) continue;
            if ((v>y)!==(points[b][1]>y) && x<u+(y-v)*dx/dy) inside=!inside;
            const f=Math.max(0,Math.min(1,((x-u)*dx+(y-v)*dy)/(dx*dx+dy*dy)));
            margin=Math.min(margin,Math.hypot(x-u-f*dx,y-v-f*dy));
        }
        if (inside) cells.push({p:[x,y],margin});
    }
    return cells;
}
