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
    const heavy=variant==='power',reed=variant==='reed',quick=variant==='snap'||variant==='return';
    const high=variant==='highBow'||heavy;
    // The nock changes parent exactly once. Reach over the shoulder, clear
    // the quiver mouth then align the loose shaft with the far hand.
    const nock=[
        posture(.035,78,111,-6,39,42,-19,[132,105],-4,-6,platform,16),
        {...posture(.046,77,112,-7,34,40,-23,[133,102],-3,-8,platform,17),carry:1,fetch:88},
        {...posture(.074,78,111,-3,58,21,-24,[134,98],-7,-3,platform,11),carry:1,fetch:74},
        {...posture(.098,80,112,2,97,62,-18,[136,96],-2,0,platform,8),carry:1,fetch:41},
    ];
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
    windup.splice(0,1,...nock);
    if(quick||reed||heavy||variant==='aim'){
        // Keep the entire chain solved at each key, including at a low release.
        const low=variant==='return'||reed;
        const level=low?84:heavy?57:quick?71:59;
        windup.splice(nock.length+1,windup.length,
            draw(.19,80,low?121:111,low?9:0,142,high?55:82,high?-15:-5,34,.97,-5,9),
            draw(.27,78,low?124:108,low?7:-3,147,high?42:level,high?-13:0,quick?46:43,.88,-6,17),
            draw(.35,77,low?124:109,low?6:-1,149,level,0,quick?52:56,.59,-4,12),
            draw(.41,78,low?124:109,low?5:0,150,level,0,quick?54:60,.49,-4,11));
    }
    const anchor=quick||reed||heavy||variant==='aim'?
        draw(.45,78,reed||variant==='return'?124:109,reed||variant==='return'?5:0,150,
            reed||variant==='return'?84:heavy?57:quick?71:59,0,quick?55:heavy?65:62,.45,-3,heavy?18:6):high?draw(.45,79,117,4,153,67,0,62,.45,-1,11):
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
    return [...windup,anchor,recoil(.48,8+72*anchor.bowstring,0),recoil(.491,quick?44:52,22,.12),recoil(.5,9.44,45,.4),
        recoil(.515,heavy?18:13,57,.83),recoil(.53,9.44,58,1),recoil(.544,11,54,.96),recoil(.556,9.44,51,.93),
        {...posture(.59,78,high?117:110,1,86,high?80:73,-31,[150,high?70:60],-3,13,platform,2),fingers:49},
        high?posture(.69,78,120,7,92,95,-21,[145,97],5,5,platform,17):
            posture(.69,79,112,3,92,81,-21,[148,76],1,8,platform,8),
        high?posture(.81,82,117,8,98,107,-8,[134,116],9,-4,platform,27):
            posture(.81,82,114,6,98,98,-11,[139,101],6,0,platform,13),
        posture(.92,81,109,2,99,95,-14,[139,86],2,-2,platform,1)];
}
