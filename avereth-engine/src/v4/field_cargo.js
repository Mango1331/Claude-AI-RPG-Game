import {bindAnchorEvents, establishAnchorEvents} from './anchors.js';
import {fieldSites} from './battlefield.js';

// Only an actual, visible solitary quarry opens this site. No catalog, map or ordinary
// arrival can bind a delivery. One natural attack before a free choice cannot empty it.
export function placeWagon(s,trail,guard,emit) {
    const at=s.scene.at, site=fieldSites[s.places[at]?.atlas], e=s.entities[guard];
    if (site?.kind!=='wagon' || site.guard!==trail || site.capacity<2 ||
        s.anchors?.[site.anchorRef]?.bound?.self || s.anchors?.[trail]?.bound?.self?.ref!==guard ||
        e?.special!==trail || e.status!=='alive' || e.threat!==false || e.group || !e.profile ||
        s.encounter || s.scene.passage || s.pending_combat?.length || s.scene.threats?.length ||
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
