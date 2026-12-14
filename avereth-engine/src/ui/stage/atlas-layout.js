// UI II. Anchors are positions on illustrations, never coordinates in the world.
// A slot depends only on the visible prefix. Adding entries at the end cannot
// move earlier ones. Neither the zoom nor the art edition is a layout input.
const plates = {
    world: [[.49,.28],[.17,.30],[.79,.70],[.83,.24],[.19,.74],[.49,.72]],
    city: [[.54,.26],[.16,.71],[.18,.25],[.52,.68],[.82,.27],[.83,.71]],
    land: [[.48,.69],[.18,.29],[.82,.26],[.50,.25],[.18,.73],[.81,.68]],
    region: [[.48,.69],[.20,.26],[.81,.28],[.50,.25],[.17,.72],[.81,.73]],
};
export const realms = ['realm.valedorn_crown','realm.caelreth','realm.duskreach','realm.ashen_scale_dominion','realm.verdant_fang_court'];

export function mapGenre(parent, inside) {
    if (inside) return 'vault';
    if (!parent) return 'world';
    if (parent.kind === 'realm') return 'land';
    return ['settlement','district'].includes(parent.kind) || ['guild','house','stall'].includes(parent.art) ? 'city' : 'region';
}

function preferred(p, genre) {
    if (genre === 'world') return realms.indexOf(p.id);
    if (genre === 'land') return p.kind === 'settlement' ? 0 : p.umlandFor ? 1 : p.art === 'gate' ? 2 : -1;
    if (genre === 'city') {
        if (p.art === 'guild') return 0;
        if (p.art === 'house') return 2;
        if (p.art === 'stall') return 3;
        if (/\b(verge|gate)\b/i.test(p.name)) return 1;
    }
    return -1;
}

export function markerArt(p) {
    if (p.kind === 'settlement') return /Dorf|Weiler/.test(p.type) ? 'village' : 'city';
    if (p.art === 'stone' || p.art === 'forest') {
        if (/\b(ford|stream|river|bridge|leat|brook|mill)\b/i.test(p.name)) return 'river';
        if (/\b(pastures?|grazing|farm|sheep|meadows?)\b/i.test(p.name)) return 'meadow';
        if (/\b(orchards?|forest|grove|woods?|timber)\b/i.test(p.name)) return 'forest';
        if (/\b(cottage|hut|inn|house)\b/i.test(p.name)) return 'house';
        if (/\b(trader|merchant|dealer|shop|market)\b/i.test(p.name)) return 'stall';
        if (/\b(verge|roadside|outskirts)\b/i.test(p.name)) return 'meadow';
    }
    return p.art;
}

function dungeonLayout(items, width, minimum, compact) {
    const lanes = new Map(), pos = new Map();
    const gate = items.find(p => p.room.gate);
    for (const p of items) {
        if (p === gate) continue;
        const level = p.room.level ?? null;
        if (!lanes.has(level)) lanes.set(level,[]);
        lanes.get(level).push(p);
    }
    if (!lanes.size) lanes.set(null,[]);
    const rows = [];
    for (const [level,places] of [...lanes].sort(([a],[b]) => (a ?? Infinity)-(b ?? Infinity))) {
        places.sort((a,b) => (a.room.section ?? Infinity)-(b.room.section ?? Infinity));
        if (!rows.length && gate) places.unshift(gate);
        for (let i=0; i<places.length; i+=3) rows.push({ level, places:places.slice(i,i+3), first:i===0 });
    }
    // Keep row positions when another chamber or floor is revealed.
    const pitch = Math.max(minimum/2,compact ? 208 : 264);
    const height = Math.max(minimum,rows.length*pitch);
    const bands = [];
    rows.forEach(({ level, places, first },i) => {
        const y = pitch*(i+.48);
        if (first && level != null) bands.push({ y:pitch*i, level });
        places.forEach((p,j) => pos.set(p.id,[width*(i%2 ? 2.5-j : .5+j)/3,y]));
    });
    return { width, height, pos, bands, pages:1, compact };
}

export function atlasLayout(items, genre, w, h, sheet=0) {
    const compact = w < 740;
    // Leave room for subpixel rounding at fractional device scales.
    const width = Math.max(482, Math.floor(w)-2);
    const height = Math.max(compact ? 392 : 448, Math.floor(h)-2);
    if (genre === 'vault') return dungeonLayout(items,width,height,compact);
    const points = plates[genre], pages = Math.max(1,Math.ceil(items.length/points.length));
    const page = Math.min(Math.max(0,sheet),pages-1);
    const used = new Set(), pos = new Map();
    for (const p of items.slice(page*points.length,(page+1)*points.length)) {
        const want = preferred(p,genre);
        const slot = want >= 0 && !used.has(want) ? want : points.findIndex((_,i) => !used.has(i));
        used.add(slot);
        const [u,v] = points[slot];
        pos.set(p.id,[u*width,v*height]);
    }
    return { width, height, pos, pages, page, compact };
}

export function atlasPage(items, id) {
    return Math.max(0, Math.floor(items.findIndex(p => p.id===id) / 6));
}
