// Display-only projection. No scene positions, actor ids, hidden profiles,
// combat decisions or replacement timers are needed to draw a pose.
import { paintResident, resident } from './rig-resident.js';
import { paintLook } from './look.js';
import { drawActor } from './rig-drawing.js';
import { limb } from './rig-form.js';
import { poses } from './rig-motion.js';
import { creatureType, anatomy, publicCostume } from './cast-types.js';

const costumes=['crow','mage','warrior','wolf','rogue','ranger','traveller','unknown'];

const props=['axe','club','knife','sword','spear','staff','focus','bow'];
const defaults={mage:'staff',warrior:'sword',rogue:'knife',ranger:'bow'};
const equipment=(type,weapon)=>weapon==null?defaults[type]||'':props.includes(weapon)?weapon:'';

export function rigType({archetype,role,kind,label,species,grade}={}) {
    if(kind==='monster'||kind==='creature') {
        return creatureType(publicCostume({species,label,grade}));
    }
    if(kind==='npc')return 'traveller';
    if(costumes.includes(archetype)||anatomy(archetype)!=='human')return archetype;
    const hint=[role,label].join(' ').toLowerCase();
    if(/\b(mage|magier|wizard|sorcerer|sorceress|witch|druid)\b/.test(hint))return 'mage';
    if(/\b(rogue|thief|dieb|schurke|bandit|assassin)\b/.test(hint))return 'rogue';
    if(/\b(ranger|archer|schütze|hunter|jäger)\b/.test(hint))return 'ranger';
    if(/\b(warrior|soldier|knight|ritter|krieger|guard|swordsman|wache)\b/.test(hint))return 'warrior';
    return 'traveller';
}

export function rig(f) {
    const type=rigType(f),weapon=equipment(type,f.weapon);
    if((f.resident || f.kind==='npc') && type==='traveller'){
        const paint=paintResident(f.resident||resident(17,f.role||f.label,f.dress,'',f.older,f.stout));
        if(weapon==='focus' && f.book===true)paint.book='open';
        return drawActor(type,poses(type,'rest',weapon,{book:paint.book})[0],weapon,false,paint);
    }
    const paint=f.kind==='pc'||f.kind==='shopkeeper'?paintLook(type,f.look):null;
    if(paint){
        const initial={warrior:'heavy',rogue:'light',mage:'robe'}[type];
        paint.armorForm=['heavy','medium','light','robe','cloth'].includes(f.armor)?f.armor:initial;
        if(weapon==='focus'&&f.book===true)paint.book=f.stowed?'belt':f.carryBook?'carry':'open';
        paint.stowed=f.stowed===true;
        if(f.shield===true)paint.shield=paint.stowed || ['bow','spear','staff','focus'].includes(weapon)?'back':'hand';
    }
    return drawActor(type,poses(type,'rest',paint?.stowed?'':weapon,{book:paint?.book})[0],weapon,anatomy(type)!=='human',paint,f);
}

const round=v=>Math.round(v*100)/100;
function rotations(samples,name,chain=[]) {
    let prior;
    return samples.map(p=>{
        let a=chain.reduce((sum,key)=>sum+p[key],p[name]);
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

// A blade, staff or empty hand has a single orientation in the illustration.
// Interpolating three parent angles and an independent wrist angle can turn
// the prop a full revolution as the hand crosses the shoulder. Instead solve
// the wrist against the sampled orientation of the entire chain.
function rotation(name,samples,loop) {
    let chain=[];
    if(samples[0].shoulder) {
        if(name==='hand')chain=['chest','arm','elbow'];
        if(name==='farHand')chain=['chest','farArm','farElbow'];
    }
    const total=curve(samples,rotations(samples,name,chain),loop);
    const parents=chain.map(k=>curve(samples,rotations(samples,k),loop));
    if(!parents.length)return total;
    return (i,t)=>parents.reduce((a,f)=>a-f(i,t),total(i,t));
}

// Secondary motion only. At clip build time, let a damped spring lag
// behind the authored cloth angle and the acceleration of its attachment.
// The fixed sample step and periodic warm-up make seeking and tempo changes
// deterministic. No integration during playback and no feedback into IK.
const drape={cape:[.52,10],scarf:[1,19],skirt:[.36,7],hair:[.42,8],plume:[.7,13]};
function followThrough(name,samples,loop,angle){
    const [drag,limit]=drape[name];
    const n=48, x=curve(samples,samples.map(p=>p.x),loop);
    const y=curve(samples,samples.map(p=>p.y),loop);
    const spine=curve(samples,rotations(samples,'body'),loop);
    const drive=[];
    const last=samples.length-1;
    for(let k=0,i=0;k<=n;k++){
        const at=k/n;
        while(i+1<last && samples[i+1].at<at)i++;
        const t=(at-samples[i].at)/(samples[i+1].at-samples[i].at);
        const horizontal=name==='scarf'||name==='hair'||name==='plume';
        const motion=horizontal?-.67*y(i,t):-.5*x(i,t);
        drive.push(angle(i,t)+spine(i,t)+motion);
    }
    const lag=[0];
    let position=drive[0],velocity=0;
    for(let pass=loop?3:1;pass;pass--){
        lag[0]=position-drive[0];
        for(let i=1;i<=n;i++){
            velocity=velocity*.59+(drive[i]-position)*.12;
            position+=velocity;
            lag[i]=position-drive[i];
        }
    }
    if(loop)lag[n]=lag[0];
    return (i,t,at)=>{
        const k=Math.min(n-1,Math.floor(at*n)), f=at*n-k;
        // Settle exactly on the terminal pose, even for an interrupted fall.
        const ease=loop?1:Math.min(1,at*12,(1-at)*8);
        const delta=drag*(lag[k]+(lag[k+1]-lag[k])*f);
        return angle(i,t)+ease*Math.max(-limit,Math.min(limit,delta));
    };
}


// Two adjacent poses must show the same flat, grounded ankle. Re-solve
// only *between* those keys, at the clip's existing interpolation points.
// No extra tracks, no camera or gameplay coordinates, no work at playback.
function plantedFeet(type,action,samples,loop) {
    if(type==='wolf' || !samples[0].shoulder ||
        ['walk','run','sneak','death'].includes(action))return null;
    const legs=new Map(),rad=Math.PI/180;
    for(const [hip,knee,foot,offset] of [['hip','knee','foot',-10],['farHip','farKnee','farFoot',9]]){
        const ankles=samples.map(p=>{
            if(p.root!==0 || Math.abs(p[hip]+p[knee]+p[foot])>1e-6)return null;
            const a=p[hip]*rad,b=(p[hip]+p[knee])*rad;
            if(Math.abs(p.y+42*(Math.cos(a)+Math.cos(b))-187)>1e-6)return null;
            return p.x+offset-42*(Math.sin(a)+Math.sin(b));
        });
        const fixed=ankles.map((x,i)=>x!=null && ankles[i+1]!=null && Math.abs(ankles[i+1]-x)<1e-6 ? x : null);
        if(!fixed.some(x=>x!=null))continue;
        const leg={hip,knee,foot,offset,fixed};
        for(const name of [hip,knee,foot])legs.set(name,leg);
    }
    if(!legs.size)return null;
    const x=curve(samples,samples.map(p=>p.x),loop),y=curve(samples,samples.map(p=>p.y),loop);
    return (name,i,t)=>{
        const leg=legs.get(name);
        if(!t || leg?.fixed[i]==null)return;
        const p={root:0,x:round(x(i,t)),y:round(y(i,t))};
        limb(p,'root',leg.hip,leg.knee,leg.foot,leg.offset,0,leg.fixed[i],187,0,42,-1);
        return p[name];
    };
}

function framesOf(name,samples,loop,action,planted) {
    const shoulder=Array.isArray(samples[0][name]),root=name==='root';
    const landing=(name==='cape'||name==='skirt')&&action==='death';
    const values=get=>curve(samples,samples.map(get),loop);
    const raw=!shoulder&&rotation(name,samples,loop);
    const angle=samples.length>1 && samples[0].shoulder && Object.hasOwn(drape,name)
        ?followThrough(name,samples,loop,raw):raw;
    const x=(root||shoulder)&&values(p=>root?p.x:p[name][0]);
    const y=(root||shoulder)&&values(p=>root?p.y:p[name][1]);
    const width=name==='chest'&&values(p=>p.chestScale??1);
    const string=name==='bowstring'||name==='arrow';
    const pull=string&&values(p=>p.bowstring);
    const frames=[];
    for(const [i,p] of samples.entries()){
        const next=samples[i+1];
        const count=next?Math.max(2,Math.ceil((next.at-p.at)*32)):1;
        for(let k=0;k<count;k++){
            const t=k/count,offset=t?p.at+t*(next.at-p.at):p.at;
            const position=(root||shoulder)?`translate(${round(x(i,t))}px,${round(y(i,t))}px)`:'';
            if(shoulder){
                frames.push({offset,transform:position});
                continue;
            }
            if(name==='fetch'){
                frames.push({offset,transform:'rotate('+round(angle(i,t))+'deg)',opacity:p.carry||0});
                continue;
            }
            if(string) {
                const draw=Math.max(.02,pull(i,t));
                // Arrow and strand share the same translated bow-tip group.
                if(name==='arrow')frames.push({offset,transform:`translateX(${round(-72*draw)}px)`,opacity:p.arrow});
                else frames.push({offset,transform:`scaleX(${draw.toFixed(5)})`});
                continue;
            }
            const a=round(planted?.(name,i,t)??angle(i,t,offset));
            const scale=landing?'fold':name==='body'&&p.stretch?'stretch':null;
            let transform=(root?position+' ':'')+`rotate(${a}deg)`;
            if(name==='brace')transform=`scale(${a})`;
            if(name==='drawSleeve')transform=`scaleY(${angle(i,t).toFixed(4)})`;
            if(name==='drawReach')transform=`translateY(${a}px)`;
            if(name==='weaponScale')transform=`scaleY(${Math.min(1.2,Math.max(.1,a))})`;
            if(width)transform+=` scaleX(${Math.min(1.2,Math.max(.65,width(i,t))).toFixed(4)})`;
            if(scale) {
                const from=p[scale]||[1,1],to=next?.[scale]||[1,1];
                transform+=' scale('+from.map((v,k)=>round(v+(to[k]-v)*t)).join(',')+')';
            }
            frames.push({offset,transform});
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

// Clips contain only local transforms. Never retain nodes, actors, a receipt
// or a start pose. Different skins can expose different joints, even for the
// same skeleton, so compile a missing track lazily. Bound the working set.
const clips=new Map();
function clipFor(type,action,weapon,recipe,loop) {
    const key=JSON.stringify([type,action,weapon,recipe.book,recipe.grade,!!recipe.ready,!!recipe.loop,recipe.variant,recipe.peak]);
    let clip=clips.get(key);
    if(clip)clips.delete(key);
    else {
        const samples=poses(type,action,weapon,recipe), joints=new Map();
        const planted=plantedFeet(type,action,samples,loop);
        clip={samples,frames(name){
            if(samples[0][name]==null)return null;
            if(!joints.has(name))joints.set(name,framesOf(name,samples,loop,action,planted));
            return joints.get(name);
        }};
        if(clips.size>=48)clips.delete(clips.keys().next().value);
    }
    clips.set(key,clip);
    return clip;
}

// Reuse the browser's parsed transforms as well as our sampled values.
// Templates have no target or timeline. Their lifetime follows the clip.
const idleEffects=new WeakMap();
function startIdle(node,frames,options){
    if(!node.ownerDocument?.timeline || typeof KeyframeEffect!=='function' || typeof Animation!=='function')
        return node.animate(frames,options);
    let template=idleEffects.get(frames);
    if(!template){
        template=new KeyframeEffect(null,frames);
        idleEffects.set(frames,template);
    }
    const effect=new KeyframeEffect(template);
    effect.updateTiming(options);
    effect.target=node;
    const animation=new Animation(effect,node.ownerDocument.timeline);
    animation.play();
    return animation;
}

export function playRig(el,action,duration=1000,recipe={},start) {
    const svg=el?.matches('.avs-rig')?el:el?.querySelector('.avs-rig');
    if(!svg||!Number.isFinite(duration)||duration<=0)return [];
    recipe=recipe||{};
    if(action==='fall')action='death';
    if((action==='attack'||action==='run')&&recipe.pose)action=recipe.pose;
    if(action==='rest')return [];
    const type=svg.dataset.rig,weapon=svg.dataset.stowed?'':equipment(type,svg.dataset.weapon);
    const loop=action==='idle'||!!recipe.loop&&['walk','run','sneak'].includes(action);
    if(svg.dataset.runebook)recipe={...recipe,book:svg.dataset.runebook};
    if(svg.dataset.grade)recipe={...recipe,grade:svg.dataset.grade};
    const clip=clipFor(type,action,weapon,recipe,loop);
    const options={duration,iterations:loop?Infinity:1,fill:action==='death'?'forwards':'none'};
    if(loop&&start?.phase)options.iterationStart=start.phase;
    const animations=[];
    for(const node of svg.querySelectorAll('[data-joint]')) {
        const name=node.dataset.joint;
        if(!node.animate)continue;
        if(name==='eyes') {
            if(action==='death')animations.push(node.animate([{opacity:1},{opacity:1,offset:.46},{opacity:0,offset:.8},{opacity:0}],options));
            if(action==='idle'&&['mage','wolf','rogue','warrior','traveller'].includes(type))animations.push(node.animate(
                [{opacity:1},{opacity:1,offset:.66},{opacity:0,offset:.68},{opacity:1,offset:.706},{opacity:1}],options));
            continue;
        }
        let frames=clip.frames(name);
        if(!frames)continue;
        const initial=!loop && start?.transforms?.get(node);
        if(initial) {
            // Enter the next gesture from the actual in-flight pose (e.g. a
            // stagger interrupted by collapse), leaving its accent untouched.
            // A hit already recoiled. Go straight into buckling knees
            // rather than playing a second recoil on a fatal blow.
            const blend=action==='death'&&start.recoil?clip.samples[2].at:
                Math.min(115/duration,.10,(recipe.peak || .5)*.5);
            frames=[{...frames[0],transform:initial},...frames.filter(f=>f.offset>=blend)];
        }
        if(!(name==='brace'&&clip.samples[0].brace)&&frames.every(k=>k.transform===frames[0].transform&&k.opacity===frames[0].opacity))continue;
        const animation=action==='idle'?startIdle(node,frames,options):node.animate(frames,options);
        tracks.set(animation,{node,frames,options,action});
        animations.push(animation);
    }
    return animations;
}
