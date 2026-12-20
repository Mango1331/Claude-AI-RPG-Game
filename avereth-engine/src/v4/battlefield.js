// A feature occupies a gap on the existing line, never a new combatant or a movement barrier.
// edge2 and origin are world coordinates (doubled for the gap only). All clients use fieldEdge.
const sites = {
    'vale-09b': {kind:'stone',anchorRef:'anchor.w.vale.pippin_stone',edge2:1,reverse:['vale-08a','town.pippin']},
};

export function fieldEdge(enc) {
    const f=enc?.field;
    return f ? (f.edge2/2-f.origin)*f.orientation : null;
}

export function startField(s,enc) {
    const at=s.scene.at, site=sites[s.places?.[at]?.atlas];
    if (!site || !enc.line || s.scene.passage || s.scene.place?.startsWith('On the way to ')) return;
    const previous=s.places[s.scene.history?.at(-1)]?.atlas;
    const last=s.scene.fieldAccess;
    const near=last?.at===at && last.anchorRef===site.anchorRef && s.clock.minute-last.minute<30;
    const orientation=near ? last.orientation : site.reverse.includes(previous) ? -1 : 1;
    const origin=near ? last.origin : orientation===1 ? 0 : 1;
    enc.field={anchorRef:site.anchorRef,kind:site.kind,edge2:site.edge2,origin,orientation,interactions:[]};
    // Keep an immediately continuing fight on its actual side. New bands, departures and
    // newly arrived actors keep their ordinary placement. No history of distant locations.
    if (near) for (const [id,x] of Object.entries(last.positions)) {
        const rel=(x-origin)*orientation;
        if (Number.isInteger(enc.line.x[id]) && Math.min(3,Math.abs(rel))===Math.abs(enc.line.x[id]))
            enc.line.x[id]=rel;
    }
}

export function rememberField(s) {
    const enc=s.encounter,f=enc?.field;
    if (!f) return;
    const worldX=id=>f.origin+f.orientation*enc.line.x[id];
    const positions={};
    for (const [id,c] of Object.entries(enc.combatants))
        if (id!=='pc' && s.scene.present.includes(id) && !c.current.escaped && !c.current.defeated)
            positions[id]=worldX(id);
    s.scene.fieldAccess={at:s.scene.at,anchorRef:f.anchorRef,minute:s.clock.minute,
        origin:worldX('pc'),orientation:f.orientation,positions};
}

// Read-only. Call once per actual strike or per projected strike on a disposable projection.
export function projectFieldImpact(enc,actorId,targetId,attack) {
    const f=enc?.field;
    if (!f || f.stock===0) return null;
    const edge=fieldEdge(enc), x=enc.line.x;
    if (!((x[actorId]-edge)*(x[targetId]-edge)<0)) return null;
    const bypass=!!attack?.ignores_partial_cover;
    const spent=Number.isInteger(f.stock) && !bypass ? 1 : 0;
    return {anchorRef:f.anchorRef,actorId,targetId,crossed:true,bypass,spent,
        ...(Number.isInteger(f.stock) ? {before:f.stock,after:f.stock-spent} : {})};
}

export function spendField(enc,qty) {
    const f=enc?.field;
    if (!Number.isSafeInteger(qty) || qty<=0 || !Number.isSafeInteger(f?.stock) || f.stock<=0) return 0;
    const spent=Math.min(qty,f.stock);
    f.stock-=spent;
    return spent;
}
