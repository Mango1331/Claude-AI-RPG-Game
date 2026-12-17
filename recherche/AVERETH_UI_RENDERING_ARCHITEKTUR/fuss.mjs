// node fuss.mjs /pfad/zu/avereth-engine  · JS-Gelenkspuren ohne Browser und Engine.
import {pathToFileURL} from 'node:url';
import {resolve} from 'node:path';
const {playRig}=await import(pathToFileURL(resolve(process.argv[2],'src/ui/stage/rig.js')));
const cases=[
    ['idle',{ready:true},0,1,48],
    ['guard',{variant:'roof'},.5,.68,124],
    ['slash',{variant:'level'},.46,.655,117],
    ['heavy',{variant:'overhead'},.48,.67,131],
    ['cleave',{variant:'falling'},.445,.67,131]
];
function sample(track,t){
    const b=track.findIndex(k=>k[0]>=t);
    if(b===0)return track[0].slice(1);
    const p=track[b-1],q=track[b],u=(t-p[0])/(q[0]-p[0]);
    return p.slice(1).map((v,i)=>v+(q[i+1]-v)*u);
}
for(const [action,recipe,start,end,tx] of cases){
    const far=action!=='idle';
    const tracks=[];
    const joints=['root',...(far?['farHip','farKnee']:['hip','knee'])].map(joint=>({
        dataset:{joint},animate(frames){
            tracks.push(frames.map(f=>[f.offset,...f.transform.match(/-?[.\d]+/g).map(Number)]));
            return {};
        }
    }));
    playRig({matches:()=>true,dataset:{rig:'warrior',weapon:'sword'},querySelectorAll:()=>joints},action,1000,recipe);
    const rad=Math.PI/180;
    let max=0;
    for(let i=0;i<=1000;i++){
        const t=start+(end-start)*i/1000;
        const [[x,y,a],[b],[c]]=tracks.map(f=>sample(f,t));
        if(a!==0)throw Error('rotating root');
        const dx=x+(far?9:-10)-42*(Math.sin(b*rad)+Math.sin((b+c)*rad))-tx;
        const dy=y+42*(Math.cos(b*rad)+Math.cos((b+c)*rad))-187;
        max=Math.max(max,Math.hypot(dx,dy));
    }
    console.log(action,recipe.variant || 'ready',max.toFixed(5));
}
