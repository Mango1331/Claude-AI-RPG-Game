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
    reach(p,true,x,y,tilt,[3,-4]);
    return {...p,bowstring:(span-8)/72,arrow:1,drawSleeve:depth,drawReach:28*(depth-1)};
}

export function bowDraw(variant) {
    const high=variant==='highBow';
    const windup=high?[
        posture(.06,81,114,6,109,99,-13,[137,93],8,-4,platform,9),
        draw(.12,83,115,8,141,82,-11,28,1,1,2),
        draw(.2,80,110,4,144,61,-17,35,.95,-10,11),
        draw(.27,78,106,0,145,45,-15,43,.83,-13,15),
        draw(.34,77,107,-1,148,48,-10,51,.71,-9,12),
        draw(.4,78,108,-1,149,55,-4,57,.56,-5,9)
    ]:[
        posture(.06,81,112,4,109,100,-12,[137,95],6,-3,platform,7),
        draw(.12,82,114,6,138,93,3,26,1,5,0),
        draw(.2,83,113,6,144,80,1,31,1,2,6),
        draw(.27,82,111,4,149,68,0,38,.96,-1,9),
        draw(.34,80,109,1,150,61,0,47,.81,-3,10),
        draw(.4,79,109,0,150,59,0,56,.58,-3,8)
    ];
    const anchor=draw(.45,79,109,0,150,59,0,62,.45,-3,6);
    // String returns in the last instant before the booked launch. The
    // drawing hand opens and trails while the bow hand holds the sightline.
    const recoil=(at,span,angle)=>{
        const p={...anchor,at,bowstring:(span-8)/72,arrow:at<.5?1:0,fingers:angle};
        return p;
    };
    return [...windup,anchor,recoil(.48,62,0),recoil(.491,52,16),recoil(.5,9.44,34),
        {...recoil(.517,13,39),hand:anchor.hand-14,scarf:15},
        {...recoil(.536,9.44,41),hand:anchor.hand-19,scarf:18},
        {...posture(.59,78,110,-1,85,66,-31,[150,60],-3,13,platform,2),fingers:30},
        posture(.69,79,112,3,92,81,-21,[148,76],1,8,platform,8),
        posture(.81,82,114,6,98,98,-11,[139,101],6,0,platform,13),
        posture(.92,81,109,2,99,95,-14,[139,86],2,-2,platform,1)];
}
