// A feature occupies a gap on the existing line, never a new combatant or a movement barrier.
// edge2 and origin are world coordinates (doubled for the gap only). All clients use fieldEdge.
export const wagonRef='anchor.w.vale.bell_wagon';
export const fieldSites = {
    'vale-09c': {kind:'wagon',anchorRef:wagonRef,edge2:1,reverse:['vale-10b','town.crownheart'],
        capacity:3,guard:'anchor.w.vale.thorn',destination:'loc.alderwatch.guild_hall',interactions:['secure'],
        noticeLevel:7,courier:{name:'Ise Vale',appearance:'woman with a braid',descriptors:['wounded road courier','torn blue sash'],
            template:'guard',role:'warrior',level:5,healthShare:.45},
        name:'Sealed Bell Vale medicine case',desc:'Recover the surviving doses for the clerk at the Alderwatch Guild hall.'},
    'vale-09b': {kind:'stone',anchorRef:'anchor.w.vale.pippin_stone',edge2:1,reverse:['vale-08a','town.pippin']},
};

export function fieldEdge(enc) {
    const f=enc?.field;
    return f ? (f.edge2/2-f.origin)*f.orientation : null;
}

export function startField(s,enc) {
    const at=s.scene.at, site=fieldSites[s.places?.[at]?.atlas];
    if (!site || !enc.line || s.scene.passage || s.scene.place?.startsWith('On the way to ')) return;
    const cargo=site.kind==='wagon' ? cargoStatus(s,site.anchorRef) : null;
    if (site.kind==='wagon' && (!cargo || cargo.at!==at)) return;
    const previous=s.places[s.scene.history?.at(-1)]?.atlas;
    const last=s.scene.fieldAccess;
    const near=last?.at===at && last.anchorRef===site.anchorRef && s.clock.minute-last.minute<30;
    const orientation=near ? last.orientation : site.reverse.includes(previous) ? -1 : 1;
    const origin=near ? last.origin : orientation===1 ? 0 : 1;
    enc.field={anchorRef:site.anchorRef,kind:site.kind,edge2:site.edge2,origin,orientation,interactions:[...(site.interactions || [])],
        ...(cargo ? {stock:cargo.phase==='site'?cargo.stock:0,capacity:cargo.capacity,cargoRef:cargo.cargoRef} : {})};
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
    // The guard's fate survives withdrawal. Only successful control of the
    // site can settle a living guard or preserve local positions.
    const left=enc.combatants.pc.current.escaped || enc.combatants.pc.current.defeated;
    if (f.cargoRef) {
        const cargo=s.objects[f.cargoRef].fieldCargo;
        const guard=enc.combatants[cargo.guard]?.current;
        if (guard && (guard.defeated || (!left && (guard.surrendered || guard.escaped || guard.peace)))) cargo.secured=true;
    }
    if (left) {
        delete s.scene.fieldAccess;
        return;
    }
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

// One sealed object with a changing number of doses. Its inventory quantity is always one.
// Carrying or delivering it can never reactivate cover at its former position.
export function cargoStatus(s,ref=wagonRef) {
    const a=s.anchors?.[ref], id=a?.bound?.self?.ref;
    if (!id) return null;
    const o=s.objects[id], lot=o?.fieldCargo, site=fieldSites[s.places[a.place]?.atlas];
    if (!lot || site?.kind!=='wagon' || site.anchorRef!==ref || a.reserved!==id || o.source?.anchor!==ref ||
        o.qty!==1 || !Number.isSafeInteger(lot.doses) || lot.doses<0 || lot.doses>site.capacity ||
        !lot.guard || s.anchors?.[site.guard]?.bound?.self?.ref!==lot.guard)
        throw Error('Inconsistent field cargo '+ref);
    const receipt=lot.receipt;
    const phase=o.holder.loc===a.place && lot.doses ? 'site' :
        o.holder.consumed==='broken' && !lot.doses ? 'empty' :
        lot.doses && !receipt && o.holder.entity==='pc' ? 'carried' :
        lot.doses && receipt && receipt.recipientRef===o.holder.entity && receipt.receivedAt===site.destination ? 'received' : null;
    if (!phase || (!!receipt)!==(phase==='received') ||
        (receipt && (receipt.recipientRef==='pc' || !s.entities[receipt.recipientRef] ||
            !Number.isSafeInteger(receipt.minute) || !Number.isSafeInteger(receipt.turn)))) throw Error('Inconsistent field cargo holder '+id);
    return {anchorRef:ref,at:a.place,cargoRef:id,capacity:site.capacity,stock:lot.doses,phase,
        guard:lot.guard,secured:!!lot.secured,destination:site.destination,...receipt};
}

// The encounter snapshot is a transaction. orderedPhase and preview never write the world.
// A repeated snapshot sets the same remaining number. Only a refold can restore earlier stock.
export function foldField(s,enc) {
    const f=enc.field;
    if (!f?.cargoRef) return;
    const cargo=cargoStatus(s,f.anchorRef);
    if (!cargo || cargo.cargoRef!==f.cargoRef || cargo.at!==s.scene.at || cargo.capacity!==f.capacity ||
        !Number.isSafeInteger(f.stock) || f.stock<0 || f.stock>(cargo.phase==='site'?cargo.stock:0))
        throw Error('Inconsistent wagon projection '+f.anchorRef);
    if (cargo.phase!=='site') return;
    const o=s.objects[cargo.cargoRef];
    o.fieldCargo.doses=f.stock;
    if (!f.stock) o.holder={consumed:'broken'};
}

export function fieldProblems(s) {
    const errors=[];
    const field=s.encounter?.field;
    if (field) {
        const site=fieldSites[s.places?.[s.scene.at]?.atlas];
        if (!site || site.kind!==field.kind || site.anchorRef!==field.anchorRef || site.edge2!==field.edge2 ||
            !Number.isSafeInteger(field.origin) || ![-1,1].includes(field.orientation) || !s.encounter.line ||
            (field.kind==='stone' && (field.cargoRef || field.stock!=null)))
            errors.push('Inconsistent battlefield location');
    }
    for (const o of Object.values(s.objects || {})) if (o.fieldCargo &&
        (!o.source?.anchor || s.anchors?.[o.source.anchor]?.bound?.self?.ref!==o.id))
        errors.push('Unbound field cargo '+o.id);
    for (const site of Object.values(fieldSites)) if (site.kind==='wagon') {
        try {
            const cargo=cargoStatus(s,site.anchorRef), f=s.encounter?.field;
            if (f?.anchorRef===site.anchorRef && (!cargo || f.cargoRef!==cargo.cargoRef || f.capacity!==cargo.capacity ||
                f.stock!==(cargo.phase==='site'?cargo.stock:0))) errors.push('Inconsistent wagon stock '+site.anchorRef);
        } catch (e) { errors.push(e.message); }
    }
    return errors;
}

// Views deliberately omit site, guard and object references. A visible wagon never
// discloses a private actor, an unseen trail or the outcome of an alternative path.
export function fieldView(enc, stock=enc?.field?.stock) {
    const f=enc?.field;
    if (!f) return null;
    const edge=fieldEdge(enc), active=stock!==0;
    const label=f.kind==='stone' ? 'Stone' : 'Wagon · '+stock+' of '+f.capacity;
    const hint=!active ? 'Empty · no cover' : 'Partial cover both ways'+
        (f.kind==='stone' ? '' : ' · one dose per intercepted hit, including yours')+'. Crossing on foot costs no cargo.';
    return {edge,kind:f.kind,active,label,hint,...(f.kind==='wagon'?{stock,capacity:f.capacity}:{})};
}

export function cargoNote(s,ref=wagonRef) {
    const cargo=cargoStatus(s,ref);
    if (!cargo) return '';
    const n=cargo.stock+' of '+cargo.capacity+' doses';
    switch(cargo.phase) {
    case 'empty': return 'Empty wagon · no medicine left';
    case 'site': return 'Wagon · '+n+' on site · '+(cargo.secured?'recover the sealed case when safe':'still guarded');
    case 'carried': return 'Carrying '+n+' · give the whole case to the clerk at the Alderwatch Guild hall';
    case 'received': return 'Alderwatch Guild clerk received '+n;
    }
}

export function fieldContactText(hit) {
    if (!hit) return '';
    const what=hit.before==null?'Stone':'Wagon';
    if (hit.bypass) return what+' bypassed';
    return hit.spent ? what+' · '+hit.before+' → '+hit.after+(hit.after===1?' dose':' doses') : what+' · partial cover';
}

// Public, authored description shared by the renderer and both language roles.
// Existing receipts may predate the optional appearance on the person.
export function publicAppearance(s,e) {
    if(e?.kind!=='npc')return '';
    const site=e.courier && fieldSites[s.places?.[e.courier.at]?.atlas];
    return e.appearance || site?.courier?.appearance || '';
}

export function fieldContinuity(s) {
    const lines=[];
    for(const id of s.scene.present || []) {
        const e=s.entities[id], look=publicAppearance(s,e);
        if(!look || s.scene.concealed?.includes(id) || e.status!=='alive')continue;
        lines.push([e.known_name||e.name,look,...(e.descriptors||[]),
            s.rescues?.[id]?.phase==='arrived'?'already here after escape, no second entrance':'present'].join(' · '));
    }
    for(const trip of Object.values(s.rescues || {})) {
        const id=trip.personRef, e=s.entities[id];
        if(trip.phase!=='travelling' || trip.sourceRef!==s.scene.at ||
            s.scene.present.includes(id) || s.scene.concealed?.includes(id))continue;
        const look=publicAppearance(s,e);
        if(look)lines.push([e.name,look,'already left, travelling independently'].join(' · '));
    }
    for(const a of Object.values(fieldSites)) {
        if(a.kind!=='wagon')continue;
        const lot=cargoStatus(s,a.anchorRef);
        if(!lot || (lot.phase!=='carried' && (lot.phase==='received'?lot.destination:lot.at)!==s.scene.at))continue;
        const stock=lot.stock;
        lines.push(cargoNote(s,a.anchorRef));
        if(stock<lot.capacity)lines.push('Missing doses are lost. An intact seal does not mean a full shipment.');
    }
    return lines.join('\n');
}
