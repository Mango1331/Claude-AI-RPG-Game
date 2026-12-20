import {bindAnchorEvents, establishAnchorEvents} from './anchors.js';
import {cargoStatus,fieldSites} from './battlefield.js';
import {adminBlocked,sideOf} from './scene_handles.js';
import {deskRecipients} from './shop_staff.js';
import {cargoProvenance} from './delivery.js';

// Only an actual, visible solitary quarry opens this site. No catalog, map or ordinary
// arrival can bind a delivery. One natural attack before a free choice cannot empty it.
export function placeWagon(s,trail,guard,emit) {
    const at=s.scene.at, site=fieldSites[s.places[at]?.atlas], e=s.entities[guard];
    if (site?.kind!=='wagon' || site.guard!==trail || site.capacity<2 ||
        s.anchors?.[site.anchorRef]?.bound?.self || s.anchors?.[trail]?.bound?.self?.ref!==guard ||
        e?.special!==trail || e.status!=='alive' || e.threat!==false || e.group || !e.profile ||
        s.encounter || s.scene.passage || s.pending_combat?.length || s.scene.threats?.length || adminBlocked(s) ||
        !s.scene.present.includes(guard) || s.scene.concealed?.includes(guard)) return;
    const id=site.anchorRef;
    const anchor=establishAnchorEvents(s,{id,kind:'object',origin:'content',owner:{kind:'world'},place:at,
        spec:{kind:'item',name:site.name,desc:site.desc,version:1}});
    if (anchor.error || anchor.id!==id) return;
    anchor.events.forEach(emit);
    const bound=bindAnchorEvents(s,id,{at,how:'search',evidence:trail});
    if (bound.error) throw Error(bound.error);
    for (const event of bound.events) {
        if (event.t==='object.created') event.d.object.fieldCargo={guard,doses:site.capacity};
        emit(event);
    }
}

export function recoveryBlocked(s,o) {
    const cargo=cargoStatus(s,o.source.anchor);
    if (!cargo || o.id!==cargo.cargoRef || cargo.phase!=='site' || cargo.at!==s.scene.at ||
        s.scene.passage || s.scene.place?.startsWith('On the way to ')) return 'kept';
    if (s.entities.pc?.status!=='alive' || !(s.entities.pc.sheet?.hp>0)) return 'kept';
    if (!cargo.secured || s.encounter || s.pending_combat?.length || adminBlocked(s)) return 'foes';
    return null;
}

export function cargoReceivers(s,o) {
    const cargo=cargoStatus(s,o.source.anchor);
    if (cargo?.phase!=='carried' || o.id!==cargo.cargoRef || cargo.destination!==s.scene.at ||
        s.encounter || s.pending_combat?.length || adminBlocked(s)) return [];
    return deskRecipients(s).filter(id=>sideOf(s,id)!=='hostile');
}

// Auto-resolution is valid only for a unique receiver. Explicit choices
// remain available if more than one eligible clerk is present.
export function cargoReceiver(s,o) {
    const people=cargoReceivers(s,o);
    return people.length===1 ? people[0] : null;
}

export const sealedCase={status:'refused',reason:'sealed shipment',
    line:'SEALED — only the clerk on duty at the Alderwatch Guild hall can receive this case. It cannot be split, sold or used.'};

// One physical transfer, one reserved identity. Ordinary deliveries must not match this
// case by a substring of its name. Guild credit is evaluated separately from the receipt.
export function transferCase(s,o,command,emit) {
    if (s.entities.pc.status==='dead' || (command.qty!=null && command.qty!==1)) return {...sealedCase};
    const n=o.fieldCargo.doses;
    const doses=n+' dose'+(n===1?'':'s');
    if (command.type==='take') {
        const blocked=recoveryBlocked(s,o);
        if (blocked) return {status:'refused',reason:blocked,
            line:blocked==='foes' ? 'WAGON — the case is still guarded. Get clear of the danger here first.' : 'WAGON — no recoverable case here.'};
        emit({t:'object.moved',d:{id:o.id,to:{entity:'pc'},fieldTransfer:'carried'}});
        return {status:'resolved',line:'RECOVERED — '+doses+' sealed together. Give the case to the clerk at the Alderwatch Guild hall.'};
    }
    const to=command.to;
    if (command.type!=='give' || !to || !cargoReceivers(s,o).includes(to)) return {...sealedCase};
    emit({t:'object.moved',d:{id:o.id,to:{entity:to},fieldTransfer:'received',...cargoProvenance(s,o)}});
    return {status:'resolved',line:'RECEIVED — the Alderwatch Guild clerk took the sealed case with '+doses+'. No fee or reward paid by this handover.'};
}
