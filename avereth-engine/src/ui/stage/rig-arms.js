// The shoulder girdle turns and lifts under the costume. Both the grip and
// the prop angle are world-space targets in the 160 × 200 illustration.
const rad=Math.PI/180;
const limit=(v,min,max)=>Math.max(min,Math.min(v,max));
const axes=(x,y,a)=>[x*Math.cos(a)-y*Math.sin(a),x*Math.sin(a)+y*Math.cos(a)];

export function reach(p,far,hx,hy,tilt,roll,length=28) {
    const a=rad*p.chest,ox=far?15:-14;
    const [u,v]=axes(hx-p.x,hy-p.y,-a);
    const dx=u-ox,dy=v+42,d=Math.hypot(dx,dy);
    // Slide into extension before the elbow locks. Lifting a hand lifts the
    // shoulder. If a gesture comes close to the face, pull the shoulder back.
    const slide=limit((d-43)*.49,0,8);
    const [sx,sy]=roll||[
        slide*dx/(d||1)-limit((27-d)*.37,0,6),
        limit(dy*.16,-5,1.5)-slide*.24
    ];
    const x=dx-sx,y=dy-sy;
    const dist=Math.hypot(x,y);
    const flex=Math.acos(limit(dist/56,.288,.995))/rad;
    // Keep an underarm swing on its natural side of the spine. At the
    // near-vertical singularity favour the elbow-down silhouette.
    const aim=Math.atan2(-x,y)/rad;
    let upper=limit((aim>137?aim-360:aim)+flex,-161,108),elbow=-2*flex;
    if(length!==28) {
        const c=length*length,r=dist*dist;
        upper=aim+Math.acos(limit((c+r-784)/(2*length*dist),-1,1))/rad;
        elbow=-Math.acos(limit((r-c-784)/(56*length),-1,1))/rad;
    }
    p[far?'farShoulder':'shoulder']=[sx,sy];
    p[far?'farArm':'arm']=upper;
    p[far?'farElbow':'elbow']=elbow;
    p[far?'farHand':'hand']=tilt-p.chest-upper-elbow;
}

export const jointTransform=(p,key)=>{
    if(key==='shoulder'||key==='farShoulder')return 'translate('+p[key].join(' ')+')';
    return (key==='root'?`translate(${p.x} ${p.y}) `:'')+`rotate(${p[key]||0})`;
};

// Keep the palm over the handle. Only the visible length of a turning
// blade changes when the stroke passes through the plane of the screen.
export const propLayer=(prop,weapon)=>!prop||weapon==='bow'?prop:
    '<g data-joint="weaponScale">'+prop+'</g>';

// The drawing arm passes in front of its shoulder when the archer turns.
// Shorten only the sleeve. The elbow translates with its lower edge.
export const sleeve=(upper,cap,lower,bow)=>bow?
    '<g data-joint="drawSleeve">'+upper+'</g>'+cap+'<g data-joint="drawReach">'+lower+'</g>':
    upper+cap+lower;
