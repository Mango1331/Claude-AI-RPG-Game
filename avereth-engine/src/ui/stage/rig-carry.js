import { reach, supportSpan } from './rig-arms.js';
import { pole, stride } from './rig-form.js';

// Walking is a pendulum, not a series of independent attempts to catch a
// moving hand target. The shoulder starts the swing. The elbow, then the
// wrist, continue briefly past the upper arm's change of direction.
const rad=Math.PI/180;
function swing(p,far,turn,lift,upper,bend,tilt) {
    p[far?'farShoulder':'shoulder']=[turn,lift];
    p[far?'farArm':'arm']=upper-p.chest;
    p[far?'farElbow':'elbow']=-bend;
    p[far?'farHand':'hand']=tilt-upper+bend;
}

// The back hand leads a long shaft, the other hand follows a fixed point
// along it. Each shoulder can still yield to the weight of the prop.
function longGrip(p,weapon,low,quiet,fast,drive,lag,bob) {
    const staff=weapon!=='spear';
    const tilt=(staff?(low?68:quiet?53:38):(low?99:quiet?81:68))+5*lag;
    const x=(quiet?117:fast?111:107)+5*drive+(low?-5:staff?4:0);
    const y=p.y+(low?2:quiet?-7:-9)-4*drive-2*bob;
    const spacing=supportSpan(weapon);
    reach(p,false,x,y,tilt);
    reach(p,true,x+spacing*Math.sin(tilt*rad),y-spacing*Math.cos(tilt*rad),tilt);
    p.farHand=118+8*lag;
    p.brace=1;
}

export function carry(p,weapon,action,t,variant) {
    const fast=action==='run',quiet=action==='sneak',low=variant==='lowCarry';
    const drive=stride(t+.22),lag=stride(t+.14),roll=stride(t+.07),bob=stride(2*t-.09);
    const turn=(fast?4:quiet?2:3)*stride(t+.26),lift=-1-1.6*lag-.8*bob;
    const pump=quiet?14:fast?41:25;
    p.chest+=(quiet?1.2:fast?3:2)*lag;
    p.head-=1.5*lag;
    if(pole(weapon)){
        longGrip(p,weapon,low,quiet,fast,drive,lag,bob);
        return;
    }
    const free=far=>{
        const dir=far?-1:1;
        const upper=(quiet?-8:fast?4:5)-dir*pump*drive;
        const bend=(quiet?74:fast?79:44)+dir*(fast?15:11)*lag;
        swing(p,far,dir*turn,far?-2-lift:lift,upper,bend,upper-bend+54+dir*6*roll);
    };
    if(weapon==='bow'){
        free(false);
        swing(p,true,-turn*.55,-2-lift,-22+9*drive,low?27:58+6*lag,(low?53:16)+8*roll);
        return;
    }
    free(true);
    if(!weapon){free(false);return;}
    const short=weapon==='knife',heavy=weapon==='axe'||weapon==='club';
    const swingArc=low?(fast?19:16):heavy?9:short?18:13;
    const upper=(low?16:fast?2:quiet?0:6)-swingArc*drive;
    const bend=(low?36:short?57:fast?75:quiet?70:69)+(low?5:6)*lag;
    const tilt=(low?(short?125:109):short?83:quiet?72:fast?54:51)+
        (heavy?4:6)*roll-2*bob+(low?0:10*drive);
    swing(p,false,turn,lift,upper,bend,Math.min(tilt,upper-bend+150));
}

// A single, booked movement starts and ends in the same stance. Looped
// travel uses the undamped cycle, including on the loop boundary.
export function settle(p,start,weight) {
    const blend=(v,s)=>s+(v-s)*weight;
    for(const k of ['shoulder','farShoulder'])
        p[k]=p[k].map((v,i)=>blend(v,start[k][i]));
    for(const k of ['brace','arm','elbow','hand','farArm','farElbow','farHand','chest','body','cape','skirt','head','plume','scarf'])
        p[k]=blend(p[k],start[k]);
}

// During the straight spear gesture the spare arm follows the same drawn
// shaft as in the run. Solve before the chest's perspective scale, which
// belongs to both arms. Leave the extension and the contact pose untouched.
export function braceSpear(p) {
    if(p.at>.4&&p.at<.75)return;
    const a=rad*p.chest,b=a+rad*p.arm,c=b+rad*p.elbow;
    const tilt=c+rad*p.hand;
    const [dx,dy]=p.shoulder;
    const x=p.x+(dx-14)*Math.cos(a)-(dy-42)*Math.sin(a)-28*(Math.sin(b)+Math.sin(c));
    const y=p.y+(dx-14)*Math.sin(a)+(dy-42)*Math.cos(a)+28*(Math.cos(b)+Math.cos(c));
    const gap=supportSpan('spear')*p.weaponScale;
    reach(p,true,x+gap*Math.sin(tilt),y-gap*Math.cos(tilt),0);
    p.farHand=116;
    p.brace=1;
}

// A belt loop leaves both hands free. On the road the near arm cradles
// the closed volume. In combat its palm supports the spine while the far
// hand traces the rune. All targets follow the same clock as the torso.
export function holdBook(p,mode,action,loop) {
    const gait=['walk','run','sneak'].includes(action);
    const t=p.at, beat=action==='run'&&!loop?2*t:t;
    const weight=gait?(action==='run'?1.5:1):.28;
    const sway=weight*stride(beat),lag=weight*(stride(beat-.12)-stride(-.12));
    p.ribbon=13*lag-7*sway;
    if(mode==='belt'){
        p.binding=6*sway+2*lag-.35*p.chest;
        return;
    }
    if(action==='death'&&t>0)return;
    const {x,y}=p;
    p.brace=0;
    if(mode==='carry'){
        // Keep the spine tucked against the ribs as the opposite arm swings.
        reach(p,false,x+17+2*sway,y-4-1.6*lag,-12+2*lag);
        if(!gait)reach(p,true,x+44,y-5+2*sway,-18);
        return;
    }
    const casting=['spark','bolt','cast','stone','wave','flame','ward','focus','blink'].includes(action);
    const draw=casting?Math.sin(Math.PI*t)**2:0;
    const ward=action==='ward'||action==='focus';
    const tilt=9+2*lag+draw*(ward?-5:10);
    const lift=draw*(ward?14:9);
    const hx=x+32+draw*(ward?0:8)+sway,hy=y-6-lift-lag;
    reach(p,false,hx,hy,tilt);
    // Brush the edge of the page, then lift the fingertips clear of the seal.
    const trace=casting?Math.sin(Math.PI*2*t):0;
    reach(p,true,hx+25+5*draw-7*trace,hy-13-28*draw-7*trace,-35-42*draw);
    p.head+=6+4*trace-8*draw;
    p.ribbon+=16*trace;
}
