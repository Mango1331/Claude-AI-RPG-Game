// The same chart is used for the current rooms and for remembered
// dungeons. Layout never grants a passage or a remote room action.
export function dungeonLayout(items, width, minimum, compact) {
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


function connections(dungeon, { pos, width, compact }) {
    const svg = name => document.createElementNS('http://www.w3.org/2000/svg',name);
    const layer = svg('svg');
    layer.setAttribute('aria-hidden','true');
    for (const edge of dungeon.edges) {
        if (!pos.has(edge.from) || !pos.has(edge.to)) continue;
        const [x,y] = pos.get(edge.from), [u,v] = pos.get(edge.to);
        const step = dungeon.back.indexOf(edge.from);
        const back = step >= 0 && Math.abs(step - dungeon.back.indexOf(edge.to)) === 1 && dungeon.back.includes(edge.to);
        const g = svg('g');
        g.setAttribute('class',edge.blocked ? 'is-barred' : back ? 'is-return' : '');
        // Elbows stay outside the room label. Only observed links get strokes.
        const reach = compact ? 70 : 99;
        let d = `M${x} ${y}L${u} ${v}`;
        let mx = (x+u)/2, my = (y+v)/2;
        let angle = Math.atan2(v-y,u-x)*180/Math.PI;
        if (x===u) {
            mx = x + (x<width/2 ? -1 : 1) * reach;
            d = `M${x} ${y}H${mx}V${v}H${u}`;
        } else if (y!==v) {
            // Level change after an incomplete row. Pass through the gap
            // under the last chamber rather than crossing its name.
            const elbow = (y<v ? x : u) + (y<v ? 1 : -1)*Math.sign(u-x)*reach;
            my = Math.max(y,v) - (compact ? 62 : 83);
            mx = ((y<v ? u : x)+elbow)/2;
            angle = u>x ? 0 : 180;
            d = y<v ? `M${x} ${y}H${elbow}V${my}H${u}V${v}` : `M${x} ${y}V${my}H${elbow}V${v}H${u}`;
        }
        for (const cls of ['bed','floor','pavers','trace']) {
            const line = svg('path');
            line.setAttribute('class',cls);
            line.setAttribute('d',d);
            g.append(line);
        }
        if (edge.blocked || edge.oneWay) {
            const sigil = svg('path');
            sigil.setAttribute('d',edge.blocked ? 'M-4 -9V9M4 -9V9' : 'M-6 -9L5 0 -6 9');
            sigil.setAttribute('transform',`translate(${mx} ${my}) rotate(${angle})`);
            g.append(sigil);
        }
        layer.append(g);
    }
    return layer;
}



export function floorPlan(node,model,id) {
    const room=model.entries.get(id)?.room;
    const chart=model.charts.get(room?.vault);
    node.hidden=!chart;
    node.replaceChildren();
    if (!chart) return;
    const rooms=[...model.entries.values()].filter(p=>p.room?.vault===chart.id);
    const width=Math.max(482,node.clientWidth-16);
    const grid=dungeonLayout(rooms,width,Math.max(node.clientHeight,350),width<740);
    const floor=document.createElement('div');
    floor.style.cssText='position:relative;width:'+grid.width+'px;height:'+grid.height+'px';
    floor.append(connections(chart,grid));
    for (const {y,level} of grid.bands) {
        const name=document.createElement('small');
        name.style.top=y+'px';
        name.textContent='Floor '+level;
        floor.append(name);
    }
    for (const p of rooms) {
        const [x,y]=grid.pos.get(p.id);
        const b=document.createElement('button');
        b.dataset.place=p.id;
        b.className=(id===p.id?'chosen ':'')+(p.here?'here':'');
        b.style.left=x+'px';
        b.style.top=y+'px';
        b.textContent=(p.here?'◆ ':'')+(p.room.gate?'Gate · ':'')+p.name+(p.room.dropped.length?' ▣':'');
        b.title=p.name;
        floor.append(b);
    }
    node.append(floor);
    node.scrollTop=grid.pos.get(id)[1]-node.clientHeight/2;
}
