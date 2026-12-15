// A persistent glint is restricted to Alaric's *own* current protection.
// No knowledge of another actor's equipment or remaining effect is needed.
export function activeWard(state) {
    const enc=state?.encounter, pc=enc?.combatants?.pc?.current;
    if(!enc?.id || !(pc?.hp>0) || pc.defeated || pc.escaped || !Array.isArray(pc.effects))return false;
    return pc.effects.some(e=>e?.kind==='barrier' && e.source==='pc' &&
        Number.isFinite(e.hp) && e.hp>0);
}

// A receipt need not record every expiration. Only light up at an unambiguous
// issue that survives in the final snapshot. An existing or consumed shield
// can still play a booked absorption even when we omit the longer glint.
export function survivingWard(result,after) {
    if(!activeWard(after) || result.encounter!==after.encounter.id || result.phase!=='active')return null;
    const wards=after.encounter.combatants.pc.current.effects.filter(e=>e?.kind==='barrier' && e.source==='pc' && e.hp>0);
    if(wards.length!==1)return null;
    const candidates=result.timeline.filter(e=>e.kind==='skill' && e.actor==='pc' &&
        ['mage.arcane_ward','mage.focused_ward'].includes(e.skill) &&
        e.skillName && e.skillName===wards[0].name && e.round!=null && e.round===wards[0].round);
    return candidates.length===1 ? candidates[0] : null;
}

let serial=0;
export function glint(host,motion){
    const svg=host?.querySelector('.avs-rig');
    if(!svg || motion==='off' || svg.hasAttribute('data-aegis'))return;
    const id='av-aegis-'+(++serial);
    // Tint only the actual moving silhouette, including bent limbs. The CSS
    // cycle changes the light, never its lifetime. Removal disposes the filter.
    svg.insertAdjacentHTML('afterbegin','<defs><filter id="'+id+'" x="-60%" y="-60%" width="220%" height="220%">'+
        '<feFlood flood-color="#36bbff" flood-opacity=".2"/><feComposite in2="SourceGraphic" operator="in"/>'+
        '<feMerge><feMergeNode in="SourceGraphic"/><feMergeNode/></feMerge></filter></defs>');
    svg.dataset.aegis=motion==='full'?'moving':'still';
    svg.style.filter='url(#'+id+') drop-shadow(0 0 3px #68cfffbf) drop-shadow(0 0 8px #1769e59c)';
}
