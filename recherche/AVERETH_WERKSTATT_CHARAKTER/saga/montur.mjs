// The archive contains only single pieces approved by the native equip/unequip
// probes. A fitting holds their stable anchors, never commands or mutable items.
export const slots = ['weapon','armor','offhand','clothing'];
const shape = {weapon:'weapon',armor:'armor',offhand:'shield'};
const valid = ok => { if (!ok) throw new Error('Bestand oder Ausrüstungsplatz stimmt nicht mehr.'); };

export function fitting(view, calculate) {
    const {worn, pack, avatar, thin} = view;
    const all = [...worn,...pack];
    const byId = new Map(all.map(x=>[x.anchor,x]));
    valid(byId.size===all.length && all.every(x=>x.anchor));
    const original = Object.fromEntries(worn.map(x=>[x.slot,x.anchor]));
    valid(worn.length===Object.keys(original).length && worn.every(x=>slots.includes(x.slot)));
    const empty = {...avatar};
    const profiles = new Map();
    const images = new Map();
    for (const x of worn) {
        profiles.set(x.anchor,thin.equipment[x.slot]);
        const key=shape[x.slot];
        if (key && x.off) empty[key]=x.off.figure[key];
        images.set(x.anchor,avatar);
    }
    for (const x of pack) {
        if (!x.on) continue;
        const {slot,rank,family,quality,atk,matk,def,mdef}=x;
        profiles.set(x.anchor,{slot,rank,family,quality,atk,matk,def,mdef});
        images.set(x.anchor,x.on.figure);
    }

    function project(changes) {
        const ids={...original};
        for (const [slot,id] of Object.entries(changes)) {
            valid(slots.includes(slot));
            const former=byId.get(original[slot]);
            const next=byId.get(id);
            if (former) valid(former.off);
            if (id===null) valid(former);
            else valid(next && next.slot===slot && next.units===1 && next.on && pack.includes(next));
            ids[slot]=id;
        }
        return resolve(ids);
    }

    function resolve(ids) {
        const equipment={},figure={...empty},items={};
        for (const slot of slots) {
            const id=ids[slot];
            if (!id) continue;
            const piece=profiles.get(id);
            valid(piece && piece.slot===slot);
            equipment[slot]=piece;
            items[slot]=byId.get(id);
            const key=shape[slot];
            if (key) figure[key]=images.get(id)[key];
        }
        const sheet={...thin,equipment};
        return {...calculate(sheet),figure,sheet,items,ids};
    }

    // Construct the complete next example before publishing it. The comparison
    // and sorting data for every remaining item must start from the new sheet.
    function confirm(current, changes) {
        valid(current===view && current.pack===pack && current.worn===worn && current.thin===thin);
        valid(Object.keys(changes).length);
        const result=project(changes);
        const nextWorn=Object.values(result.items);
        const nextPack=all.filter(x=>!nextWorn.includes(x));
        valid(nextPack.length+nextWorn.length===all.length);
        function single(slot,id){
            const {values,figure}=resolve({...result.ids,[slot]:id});
            return {values,figure};
        }
        const move=x=>({...profiles.get(x.anchor),...x,units:1,category:'Ausrüstung',on:null,off:null});
        const carried=nextPack.map(x=>profiles.has(x.anchor)
            ? {...move(x),on:single(x.slot,x.anchor)} : x);
        const equipped=nextWorn.map(x=>({...move(x),off:x.off||x.on?single(x.slot,null):null}));
        return {...view,pack:carried,worn:equipped,thin:result.sheet,avatar:result.figure,
            values:result.values,effective:result.effective};
    }
    return {project,confirm};
}
