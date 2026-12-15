import {playRig} from './rig.js';

// Preserve the last visible foot position, even halfway through another
// change of camera. No image, actor or position is added to the next view.
function each(root,fn) {
    for(const frame of root?.querySelectorAll?.('[data-continuity]') || []){
        const svg=frame.querySelector('svg');
        if(!svg || frame.closest('[hidden],.ac-fallen,.ac-roster'))continue;
        const r=svg.getBoundingClientRect();
        if(!r.width || !r.height)continue;
        fn(svg,frame.dataset.continuity,{x:r.left+r.width/2,y:r.bottom,height:r.height});
    }
}
export function camera(root){
    const map=new Map();
    each(root,(_,id,p)=>map.set(id,p));
    return map;
}
const turns=new WeakMap();
export function bridge(root,prior,api,ms=530){
    if(!prior?.size || api.motion!=='full')return;
    for(const svg of root.querySelectorAll('[data-continuity] svg'))turns.get(svg)?.cancel();
    each(root,(svg,id,p)=>{
        const was=prior.get(id);
        if(!was || !svg.animate)return;
        const scale=was.height/p.height;
        const dx=(was.x-p.x)*(svg.getScreenCTM()?.a<0?-1:1),dy=was.y-p.y;
        if(Math.abs(dx)+Math.abs(dy)<2 && Math.abs(1-scale)<.02)return;
        svg.style.transformOrigin='50% 100%';
        turns.set(svg,svg.animate([{transform:'translate('+dx+'px,'+dy+'px) scale('+scale+')'},{transform:'none'}],
            {duration:ms/Math.sqrt(api.pace || 1),easing:'cubic-bezier(.33,.03,.18,1)'}));
    });
}
export function breathe(root,api){
    if(api.motion!=='full')return;
    let offset=0;
    for(const el of root.querySelectorAll('[data-continuity] .avs-rig')){
        if(el.closest('.avs-fallen,.ac-roster'))continue;
        const period=3450+(offset%4)*287;
        const phase=(performance.now()+offset*827)%period;
        for(const a of playRig(el,'idle',period))a.currentTime=phase;
        offset++;
    }
}
