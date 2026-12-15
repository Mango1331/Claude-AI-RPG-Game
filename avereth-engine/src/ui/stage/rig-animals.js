import { limb, rest, stride } from './rig-form.js';

const travels=a=>['walk','run','sneak'].includes(a);
const strikes=a=>['attack','strike','fist','cut','slash','heavy','charge','thrust'].includes(a);

export function wolf(action,loop) {
    const pose=(at,x=80,y=135,body=0,head=0,jaw=0,tail=0,feet=[35,178,61,178,111,178,133,178])=>{
        const p={at,x,y,body,root:0,head,jaw,tail,ear:-head*.5-jaw*.33};
        limb(p,'body','hip','knee','foot',-35,3,feet[0],feet[1],0,31,-1);
        limb(p,'body','farHip','farKnee','farFoot',-28,3,feet[2],feet[3],0,31,-1);
        limb(p,'body','arm','elbow','hand',29,-3,feet[4],feet[5],0,31,1);
        limb(p,'body','farArm','farElbow','farHand',35,-3,feet[6],feet[7],0,31,1);
        return p;
    };
    const start=pose(0),end=pose(1);
    if(travels(action)){
        const fast=action==='run',n=fast&&!loop?32:16;
        const paw=(x,t)=>[x+stride(t)*(fast?34:22),178-24*Math.max(0,Math.cos(t*Math.PI*2))];
        return Array.from({length:n+1},(_,i)=>{
            if(!loop&&(i===0||i===n))return pose(i/n);
            const t=i%16/16;
            return pose(i/n,80,133-(fast?11:4)*stride(t+.1),(fast?8:4)*stride(t),6-10*stride(t),8,43+15*stride(t),
                [...paw(39,t),...paw(49,t+(fast?.2:.5)),...paw(114,t+(fast?.52:.5)),...paw(122,t+(fast?.68:0))]);
        });
    }
    switch(action){
        case 'rest':return [start];
        case 'hit':case 'stagger':return [start,pose(.18,68,134,-13,-18,18,32),pose(.46,69,148,11,12,5,12),end];
        case 'death':return [start,pose(.17,72,136,-9,-18,12,-27),
            pose(.46,74,151,12,2,0,17,[12,174,38,172,137,176,154,176]),
            pose(.76,72,172,3,14,0,13,[-18,178,-11,178,152,178,162,178]),
            pose(.85,72,168,2,5,0,8,[-19,178,-12,178,154,178,163,178]),
            pose(1,72,172,3,14,0,13,[-19,178,-12,178,154,178,163,178])];
        case 'guard':case 'block':return [start,pose(.35,70,141,7,-14,12,21),pose(.5,70,143,6,-13,15,14),pose(.76,72,143,6,-13,13,16),end];
        case 'victory':return [start,pose(.42,80,132,-10,-42,17,-16),pose(.75,80,131,-11,-46,19,-9),end];
        case 'dodge':case 'sidestep':return [start,pose(.5,58,150,9,-23,10,-16,[14,178,53,178,98,173,140,171]),end];
        default:if(!strikes(action))return [start,pose(.26,80,133,-1,-3,7,16),{...pose(.54,80,135,0,3,2,1),ear:19},
            pose(.8,80,133,-2,-6,9,12),end];
        return [start,pose(.24,63,148,10,-16,18,23),
            pose(.41,95,119,-12,-12,28,40,[47,171,62,177,151,131,164,141]),
            pose(.5,111,124,-4,3,0,33,[57,175,69,175,152,146,173,149]),
            pose(.71,92,139,8,7,6,12),end];
    }
}

// Alternating tripod gait. Both ends of the tarsus turn in opposite
// directions; the near rear leg is mirrored inside its drawing.
function legs(stride,fold=0) {
    const p={};
    for(const [key,side] of [['arm',1],['mid',-1],['hip',-1],['farArm',-1],['farMid',1],['farHip',-1]]) {
        const a=stride*side;
        p[key]=a+fold;
        p[key+'Tip']=-2*a-.52*fold;
    }
    return p;
}
export function other(type,action,loop) {
    const origin=rest(type,''),winged=type==='beetle'||type==='queen',slime=type==='slime';
    const pose=(at,x=80,dy=0,body=0,head=0,jaw=0,shell=0,step=0,squash=1,fold=0)=>({
        ...origin,at,x,y:origin.y+dy,body,head,jaw,shell,cape:body*-1.5,...legs(step,fold),
        ...(slime?{stretch:[1+(1-squash)*.58,squash]}:{})
    });
    const first=pose(0),last=pose(1);
    if(travels(action)){
        const count=action==='run'&&!loop?2:1, n=count*16;
        return Array.from({length:n+1},(_,i)=>{
            if(!loop&&(i===0||i===n))return pose(i/n);
            const t=(i%16)/16,s=stride(t),lift=stride(2*t);
            if(winged)return pose(i/n,80,-3*lift,2*lift,4*s,4,3*s,18*s);
            if(slime)return pose(i/n,80,-25*Math.max(0,lift)+4,10*s,-14*s,0,0,0,1+.18*lift);
            return pose(i/n,80,10*s,-11+8*s,9*lift);
        });
    }
    switch(action){
        case 'rest':return [first];
        case 'death':if(slime)return [first,pose(.2,72,-9,-6,-2,0,0,0,1.22),
            pose(.5,76,15,2,6,0,0,0,.49),pose(.65,74,9,-1,-5,0,0,0,.69),
            pose(.81,72,19,0,0,0,0,0,.38),pose(1,72,23,0,0,0,0,0,.28)];
        return [first,pose(.17,68,-7,-13,8,24,-12,4,.86),
            pose(.45,75,8,15,24,17,-10,5,.65,19),
            pose(.72,72,winged?29:47,winged?-12:-31,34,8,15,-9,.45,46),
            pose(.84,72,winged?24:40,winged?-8:-22,27,6,12,-9,.52,39),
            pose(1,72,winged?29:51,winged?-13:-34,37,8,17,-9,.4,48)];
        case 'hit':case 'stagger':return [first,pose(.16,62,7,-12,-16,19,10,6,.68,9),
            pose(.35,69,-4,-7,-8,6,-5,2,1.19),pose(.64,84,4,6,4,0,3,-4,.93),last];
        case 'guard':case 'block':return [first,pose(.5,74,9,7,-9,4,9,-4,.77,12),last];
        case 'victory':return [first,pose(.5,80,-13,-12,-29,24,9,12,1.22),last];
        default:if(strikes(action)||action==='cast'||action==='bolt'||action==='wave')return [
            first,pose(.23,65,10,9,-16,24,10,-11,.7),pose(.42,88,-16,-16,1,29,-5,16,1.2),
            pose(.5,111,-11,-5,-9,-6,-12,19,1.13),pose(.68,93,9,8,3,12,5,5,.77),last];
        return [first,pose(.3,81,winged?-2:-8,-2,4,6,-2,1,1.09),
            pose(.6,79,2,1,-2,1,0,-1,.95),pose(.8,80,-3,0,-6,8,2,1,1.05),last];
    }
}
