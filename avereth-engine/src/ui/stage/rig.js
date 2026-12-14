// Pure, local illustrations. The caller supplies public motifs and the event clock.
// World positions, direction, who was hit and when to stop all belong to the stage.
import {drawActor} from './rig-drawing.js';
import {poses} from './rig-motion.js';

const motifs=['mage','warrior','skeleton','warden','wolf','rogue','ranger','traveller','unknown'];
export function rigType({archetype,role,kind,label,species}={}) {
    if(motifs.includes(archetype))return archetype;
    const hint=[archetype,role,kind==='monster'||kind==='creature'?species:null,label].join(' ').toLowerCase();
    if(/\b(skeleton|skelett|undead|wight)\b/.test(hint))
        return /armou?red|gerüstet|gepanzert|warden/.test(hint)?'warden':'skeleton';
    if(/\b(wolf|wolves|warg)\b/.test(hint))return 'wolf';
    if(/\b(mage|magier|wizard|sorcerer|sorceress|witch|druid|scholar)\b/.test(hint))return 'mage';
    if(/\b(rogue|thief|dieb|schurke|bandit|assassin)\b/.test(hint))return 'rogue';
    if(/\b(ranger|scout|archer|schütze|hunter|jäger)\b/.test(hint))return 'ranger';
    if(/\b(warrior|soldier|knight|ritter|krieger|guard|swordsman|wache)\b/.test(hint))return 'warrior';
    return kind==='monster'||kind==='creature'?'unknown':'traveller';
}

// The static pose and every action share the exact same pivots, including with motion off.
export function rig(f) {
    const type=rigType(f);
    return drawActor(type,poses(type,'rest')[0]);
}

const round=v=>Math.round(v*100)/100;
export function playRig(el,action,duration=1000) {
    const svg=el?.matches('.avs-rig')?el:el?.querySelector('.avs-rig');
    if(!svg)return [];
    if(action==='fall')action='death';
    const samples=poses(svg.dataset.rig,action);
    const animations=[];
    for(const node of svg.querySelectorAll('[data-joint]')) {
        const name=node.dataset.joint;
        if(!node.animate)continue;
        if(name==='eyes' && action==='death') {
            animations.push(node.animate([{opacity:1},{opacity:1,offset:.46},{opacity:0,offset:.8},{opacity:0}],
                {duration,iterations:1,fill:'forwards'}));
        }
        if(samples[0][name]==null)continue;
        let prior;
        const frames=samples.map(p=>{
            // A joint crossing the vertical must never spin through the long arc.
            let a=p[name];
            if(prior!=null)a+=360*Math.round((prior-a)/360);
            prior=a;
            const move=name==='root'?`translate(${round(p.x)}px,${round(p.y)}px) `:'';
            const fold=(name==='cape'||name==='skirt') && action==='death'?' scale('+(p.fold||[1,1]).join(',')+')':'';
            return {offset:p.at,transform:move+`rotate(${round(a)}deg)`+fold,easing:p.ease||'ease-in-out'};
        });
        if(frames.every(k=>k.transform===frames[0].transform))continue;
        animations.push(node.animate(frames,{duration,iterations:action==='idle'?Infinity:1,fill:action==='death'?'forwards':'none'}));
    }
    return animations;
}
