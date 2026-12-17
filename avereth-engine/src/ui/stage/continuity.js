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
function stopTurn(svg){
    const transition=turns.get(svg);
    if(!transition)return;
    turns.delete(svg);
    transition.cancel();
    // A replacement may need native scrolling before the cancel event runs.
    svg.classList.remove('av-crossing');
}
export function bridge(root,prior,api,ms=530){
    if(!prior?.size || api.motion!=='full')return;
    for(const svg of root.querySelectorAll('[data-continuity] svg'))stopTurn(svg);
    const board=root.querySelector('.ac-board');
    const fight=board?.closest('.avs-combat');
    // Keep an intentionally scrolled formation intact. On a fitted board
    // the last result pose may start outside the narrower selection area.
    const fitted=fight && ![board,fight].some(el=>el.scrollLeft || el.scrollTop ||
        el.scrollWidth>el.clientWidth+1 || el.scrollHeight>el.clientHeight+1);
    // Complete all geometry reads before starting any WAAPI transitions.
    const moves=[];
    each(root,(svg,id,p)=>{
        const was=prior.get(id);
        if(!was || !svg.animate)return;
        const scale=was.height/p.height;
        const dx=(was.x-p.x)*(svg.getScreenCTM()?.a<0?-1:1),dy=was.y-p.y;
        if(Math.abs(dx)+Math.abs(dy)<2 && Math.abs(1-scale)<.02)return;
        moves.push({svg,dx,dy,scale});
    });
    for(const {svg,dx,dy,scale} of moves){
        svg.style.transformOrigin='50% 100%';
        const animation=svg.animate([{transform:'translate('+dx+'px,'+dy+'px) scale('+scale+')'},{transform:'none'}],
            {duration:ms/Math.sqrt(api.pace || 1),easing:'cubic-bezier(.33,.03,.18,1)'});
        turns.set(svg,animation);
        if(fitted && board.contains(svg)){
            svg.classList.add('av-crossing');
            animation.onfinish=animation.oncancel=()=>{
                if(turns.get(svg)===animation)svg.classList.remove('av-crossing');
            };
        }
    }
}
// Limit ambient motion only. All booked actions retain their full tracks.
export const idleEnsembleLimit=6;
const idle=new WeakMap();
export function retireActor(el){
    stopTurn(el);
    for(const a of idle.get(el)?.animations || [])a.cancel();
    idle.delete(el);
}

// Covering the live board with a result or journey must not run a second
// set of joint animations. Keep the pose for a seamless return.
export function restActors(root,covered){
    for(const el of root.querySelectorAll('[data-continuity] .avs-rig')){
        const tracks=idle.get(el);
        if(!tracks || tracks.covered===covered)continue;
        tracks.covered=covered;
        for(const a of tracks.animations)covered?a.pause():a.play();
    }
}

export function breathe(root,api){
    if(api.motion!=='full')return;
    let offset=0;
    const rigs=root.querySelectorAll('[data-continuity] .avs-rig');
    for(const el of rigs){
        if(el.closest('.avs-fallen,.ac-roster') || (rigs.length>idleEnsembleLimit &&
            el.closest('.ac-board') && !el.closest('[data-avs-figure="pc"],[data-chosen]'))){
            retireActor(el);
            continue;
        }
        const period=3450+(offset%4)*287;
        const phase=(performance.now()+offset*827)%period;
        if(!idle.has(el)){
            const animations=playRig(el,'idle',period,{ready:!!el.closest('.ac-board')});
            for(const a of animations)a.currentTime=phase;
            idle.set(el,{animations,covered:false});
        }
        offset++;
    }
}
