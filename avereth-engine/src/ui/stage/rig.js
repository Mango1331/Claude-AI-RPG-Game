// Display-only projection. No scene positions, actor ids, hidden profiles,
// combat decisions or replacement timers are needed to draw a pose.
import { drawActor } from './rig-drawing.js';
import { poses } from './rig-motion.js';
import { creatureIndex, castType } from './cast-types.js';

const costumes=['mage','warrior','wolf','rogue','ranger','traveller','unknown'];
const creatures=new Set([7,21,...Array.from({length:16},(_,i)=>48+i)].map(castType));
const props=['axe','club','knife','sword','spear','staff','focus','bow'];
const defaults={mage:'staff',warrior:'sword',rogue:'knife',ranger:'bow'};
const equipment=(type,weapon)=>weapon==null?defaults[type]||'':props.includes(weapon)?weapon:'';

export function rigType({archetype,role,kind,label,species}={}) {
    if(kind==='monster'||kind==='creature') {
        // Species outranks a combat role and an ambiguous caption, even if it
        // has no animated equivalent. An unknown Scout is never a ranger.
        const words=String(species||label||'');
        return castType(creatureIndex(words))||(/\b(wolf|wolves|warg)\b/i.test(words)?'wolf':'unknown');
    }
    if(kind==='npc')return 'traveller';
    if(costumes.includes(archetype)||creatures.has(archetype))return archetype;
    const hint=[role,label].join(' ').toLowerCase();
    if(/\b(mage|magier|wizard|sorcerer|sorceress|witch|druid)\b/.test(hint))return 'mage';
    if(/\b(rogue|thief|dieb|schurke|bandit|assassin)\b/.test(hint))return 'rogue';
    if(/\b(ranger|archer|schütze|hunter|jäger)\b/.test(hint))return 'ranger';
    if(/\b(warrior|soldier|knight|ritter|krieger|guard|swordsman|wache)\b/.test(hint))return 'warrior';
    return 'traveller';
}

export function rig(f) {
    const type=rigType(f),weapon=equipment(type,f.weapon);
    return drawActor(type,poses(type,'rest',weapon)[0],weapon,creatures.has(type));
}

const round=v=>Math.round(v*100)/100;
function rotations(samples,name) {
    let prior;
    return samples.map(p=>{
        let a=p[name];
        if(prior!=null)a+=360*Math.round((prior-a)/360);
        prior=a;
        return a;
    });
}

// A monotone Hermite curve blends through intermediate poses instead of
// halting at each drawn key. A local extremum has zero tangent so neither
// a heel nor a grip overshoots a planted position. Release keys stay exact.
function curve(samples,values,loop) {
    const last=values.length-1,delta=[];
    for(let i=0;i<last;i++)delta.push((values[i+1]-values[i])/(samples[i+1].at-samples[i].at));
    const tangent=values.map((_,i)=>{
        const left=i?delta[i-1]:loop?delta[last-1]:0,right=i<last?delta[i]:loop?delta[0]:0;
        return left*right>0?2*left*right/(left+right):0;
    });
    return (i,u)=>{
        if(u===0)return values[i];
        const d=samples[i+1].at-samples[i].at;
        return values[i]+(values[i+1]-values[i])*u*u*(3-2*u)+
            d*u*(1-u)*((1-u)*tangent[i]-u*tangent[i+1]);
    };
}

function framesOf(name,samples,loop,action) {
    const angle=curve(samples,rotations(samples,name),loop);
    const root=name==='root',landing=(name==='cape'||name==='skirt')&&action==='death';
    const x=root&&curve(samples,samples.map(p=>p.x),loop);
    const y=root&&curve(samples,samples.map(p=>p.y),loop);
    const frames=[];
    for(const [i,p] of samples.entries()){
        const next=samples[i+1];
        const count=next?Math.max(2,Math.ceil((next.at-p.at)*24)):1;
        for(let k=0;k<count;k++){
            const t=k/count,offset=t?p.at+t*(next.at-p.at):p.at;
            const a=round(angle(i,t));
            const position=root?`translate(${round(x(i,t))}px,${round(y(i,t))}px) `:'';
            const scale=landing?'fold':name==='body'&&p.stretch?'stretch':null;
            let transform=position+`rotate(${a}deg)`;
            if(scale) {
                const from=p[scale]||[1,1],to=next?.[scale]||[1,1];
                transform+=' scale('+from.map((v,k)=>round(v+(to[k]-v)*t)).join(',')+')';
            }
            if(name==='bowstring')transform=`scaleX(${Math.max(.02,a)})`;
            if(name==='arrow') {
                const draw=p.bowstring+(next?next.bowstring-p.bowstring:0)*t;
                frames.push({offset,transform:`translateX(${round(-72*draw)}px)`,opacity:p.arrow});
            } else frames.push({offset,transform});
        }
    }
    return frames;
}

// Keep each local track only for as long as its WAAPI animation exists.
// Sampling our own linear segments avoids repeated layout and style flushes
// while an entire group changes gestures. The time belongs to the stage.
const tracks=new WeakMap();
function currentTransform(frames,at) {
    const next=frames.findIndex(k=>k.offset>=at);
    if(next<0)return frames.at(-1).transform;
    if(!next)return frames[0].transform;
    const a=frames[next-1],b=frames[next];
    const fraction=(at-a.offset)/(b.offset-a.offset);
    const numbers=/-?[.\d]+/g,values=b.transform.match(numbers).map(Number);
    let i=0;
    return a.transform.replace(numbers,v=>String(+v+(values[i++]-v)*fraction));
}

export function rigStart(animations=[]) {
    const transforms=new Map();
    let phase=0,recoil=false;
    for(const animation of animations) {
        const track=tracks.get(animation),now=animation.currentTime;
        if(!track || now==null)continue;
        const {node,frames,options,action}=track;
        const time=now/options.duration+(options.iterationStart||0);
        const loop=options.iterations===Infinity;
        if(time<0 || !loop && time>=1)continue;
        if(loop)phase=time%1;
        if(action==='hit'||action==='stagger')recoil=true;
        transforms.set(node,currentTransform(frames,loop?phase:time));
    }
    return {transforms,phase,recoil};
}

export function playRig(el,action,duration=1000,recipe={},start) {
    const svg=el?.matches('.avs-rig')?el:el?.querySelector('.avs-rig');
    if(!svg||!Number.isFinite(duration)||duration<=0)return [];
    recipe=recipe||{};
    if(action==='fall')action='death';
    if((action==='attack'||action==='run')&&recipe.pose)action=recipe.pose;
    if(action==='rest')return [];
    const type=svg.dataset.rig,weapon=equipment(type,svg.dataset.weapon);
    const loop=action==='idle'||!!recipe.loop&&['walk','run','sneak'].includes(action);
    const samples=poses(type,action,weapon,recipe);
    const options={duration,iterations:loop?Infinity:1,fill:action==='death'?'forwards':'none'};
    if(loop&&start?.phase)options.iterationStart=start.phase;
    const animations=[];
    for(const node of svg.querySelectorAll('[data-joint]')) {
        const name=node.dataset.joint;
        if(!node.animate)continue;
        if(name==='eyes') {
            if(action==='death')animations.push(node.animate([{opacity:1},{opacity:1,offset:.46},{opacity:0,offset:.8},{opacity:0}],options));
            if(action==='idle'&&['mage','wolf','rogue'].includes(type))animations.push(node.animate(
                [{opacity:1},{opacity:1,offset:.66},{opacity:0,offset:.68},{opacity:1,offset:.706},{opacity:1}],options));
            continue;
        }
        if(samples[0][name]==null)continue;
        let frames=framesOf(name,samples,loop,action);
        const initial=!loop && start?.transforms?.get(node);
        if(initial) {
            // Enter the next gesture from the actual in-flight pose (e.g. a
            // stagger interrupted by collapse), leaving its accent untouched.
            // A hit already recoiled. Go straight into buckling knees
            // rather than playing a second recoil on a fatal blow.
            const blend=action==='death'&&start.recoil?samples[2].at:
                Math.min(115/duration,.10,(recipe.peak || .5)*.5);
            frames=[{...frames[0],transform:initial},...frames.filter(f=>f.offset>=blend)];
        }
        if(frames.every(k=>k.transform===frames[0].transform&&k.opacity===frames[0].opacity))continue;
        const animation=node.animate(frames,options);
        tracks.set(animation,{node,frames,options,action});
        animations.push(animation);
    }
    return animations;
}
