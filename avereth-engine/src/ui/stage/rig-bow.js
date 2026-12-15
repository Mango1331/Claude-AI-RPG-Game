import { posture, platform } from './rig-form.js';
import { reach } from './rig-arms.js';

// x,y are the bow hand, not the arrow tip. As the chest turns towards the
// viewer the drawing upper arm foreshortens in projection. The forearm does
// not shrink. Bow, string and fingertips stay on the same line of aim.
function draw(at,hip,height,lean,x,y,tilt,span,depth,look,cloth) {
    const a=tilt*Math.PI/180;
    const hx=x-span*Math.cos(a),hy=y-span*Math.sin(a);
    const p=posture(at,hip,height,lean,hx,hy,tilt-8,[x,y],look,cloth,platform,tilt);
    reach(p,false,hx,hy,tilt-8,[-4*(1-depth),-4],depth*28);
    reach(p,true,x,y,tilt,[span>60?1:3,-4]);
    return {...p,bowstring:(span-8)/72,arrow:1,drawSleeve:depth,drawReach:28*(depth-1)};
}

export function bowDraw(variant) {
    const high=variant==='highBow';
    const windup=high?[
        posture(.06,81,114,6,109,99,-13,[137,93],8,-4,platform,9),
        draw(.12,83,115,8,141,82,-11,28,1,1,2),
        draw(.16,82,113,7,143,73,-14,31,1,-4,6),
        draw(.2,80,110,4,144,61,-17,35,.95,-10,11),
        draw(.27,78,106,0,145,45,-15,43,.83,-13,15),
        draw(.34,77,107,-1,148,48,-10,51,.71,-9,12),
        draw(.4,78,113,2,151,60,-4,57,.56,-5,9)
    ]:[
        posture(.06,81,112,4,109,100,-12,[137,95],6,-3,platform,7),
        draw(.12,82,114,6,138,93,3,26,1,5,0),
        draw(.16,83,114,6,141,88,2,28,1,4,3),
        draw(.2,83,113,6,144,80,1,31,1,2,6),
        draw(.27,82,111,4,149,68,0,38,.96,-1,9),
        draw(.34,80,109,1,150,61,0,47,.81,-3,10),
        draw(.4,79,109,0,150,59,0,56,.58,-3,8)
    ];
    const anchor=high?draw(.45,79,117,4,153,67,0,62,.45,-1,11):
        draw(.45,79,109,0,150,59,0,62,.45,-3,6);
    // String returns in the last instant before the booked launch. The
    // drawing hand opens and trails while the bow hand holds the sightline.
    const recoil=(at,span,angle,follow=0)=>{
        const p={...anchor,at,bowstring:(span-8)/72,arrow:at<.5?1:0,fingers:angle};
        // The elbow carries on as the fingers open. Keep the bent wrist
        // close to the jaw, then let it unwind as the sleeve comes forward.
        const tilt=anchor.chest+anchor.arm+anchor.elbow+anchor.hand;
        p.arm+=follow*39;
        p.elbow-=follow*17;
        p.hand=tilt-p.chest-p.arm-p.elbow-follow*14;
        p.scarf+=follow*10;
        return p;
    };
    return [...windup,anchor,recoil(.48,62,0),recoil(.491,52,22,.12),recoil(.5,9.44,45,.4),
        recoil(.517,13,57,.83),recoil(.536,9.44,58,1),
        {...posture(.59,78,high?117:110,1,86,high?80:73,-31,[150,high?70:60],-3,13,platform,2),fingers:49},
        high?posture(.69,78,120,7,92,95,-21,[145,97],5,5,platform,17):
            posture(.69,79,112,3,92,81,-21,[148,76],1,8,platform,8),
        high?posture(.81,82,117,8,98,107,-8,[134,116],9,-4,platform,27):
            posture(.81,82,114,6,98,98,-11,[139,101],6,0,platform,13),
        posture(.92,81,109,2,99,95,-14,[139,86],2,-2,platform,1)];
}
