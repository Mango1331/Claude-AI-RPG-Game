import { stride } from './rig-form.js';

const restFeet=[35,178,61,178,111,178,133,178];

// One paw anchors the stance. The cubic return stroke has the same tangent
// at lift-off and touchdown as the moving ground. The pastern folds in
// flight, uncurls for landing and comes to rest flat on the baseline.
function step(t,stance,reach,lift,front) {
    t-=Math.floor(t);
    if(t<stance)return [reach*(1-2*t/stance),0,0];
    const u=(t-stance)/(1-stance),up=Math.sin(u*Math.PI)**2;
    const travel=2*u*u*(3-2*u)-1-2*(1-stance)/stance*u*(1-u)*(1-2*u);
    return [reach*travel,-lift*up,(front?39:28)*up*(1-1.6*u)];
}

export function paws(pose,action,loop,variant) {
    const fast=action==='run',quiet=action==='sneak',bound=fast&&variant==='bound';
    const cycle=24,n=fast&&!loop?cycle*2:cycle;
    // The walk has four separate contacts. A trot pairs opposite feet.
    // In the bound the hind feet push off together behind the shoulders.
    const phases=bound?[.53,.44,0,-.09]:fast?[.5,.025,0,.525]:[.73,.23,0,.5];
    const stance=bound?.31:fast?.415:quiet?.69:.61;
    const length=bound?26:fast?24:quiet?12:18;
    return Array.from({length:n+1},(_,i)=>{
        if(!loop&&(i===0||i===n))return pose(i/n);
        const t=i%cycle/cycle;
        const u=loop?1:Math.min(1,i/5,(n-i)/5);
        const weight=u*u*(3-2*u);
        const sway=stride(t+.095),pulse=stride(2*t-.135);
        const body=(bound?6:fast?1.9:quiet?1.2:2.6)*sway*weight;
        const y=135+weight*((quiet?4:fast?-4:-1)+(bound?5:fast?3:2)*pulse);
        const head=weight*((quiet?10:4)-body*.9+(fast?3:1.8)*stride(2*t-.23));
        const tail=weight*((bound?52:fast?42:quiet?8:21)+11*stride(t-.16)-body*.6);
        const feet=[],tilts=[],shoulders=[];
        for(const [k,origin] of [41,52,110,119].entries()){
            const front=k>1;
            const [dx,dy,angle]=step(t+phases[k],stance,length,quiet?8:fast?17:12,front);
            feet.push(restFeet[2*k]+weight*(origin+dx-restFeet[2*k]),178+dy*weight);
            tilts.push(angle*weight);
            // The shoulder blade glides along the ribs. It follows the paw
            // forward, yields at touchdown, then lifts in the recovery.
            if(front)shoulders.push([weight*dx*.24,weight*(1.9+dy*.2)]);
        }
        const p=pose(i/n,80,y,body,head,weight*((fast?9:4)+3*stride(t)),tail,feet,...shoulders);
        if(bound)p.stretch=[1+.062*weight*stride(t+.32),1];
        p.ear+=weight*(fast?-16:6)*stride(2*t-.28);
        for(const [k,joint] of ['foot','farFoot','hand','farHand'].entries())p[joint]+=tilts[k];
        return p;
    });
}
