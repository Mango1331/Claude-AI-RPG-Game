import { reach } from './rig-arms.js';

// Angles in degrees, clockwise from down for limbs and up for props. All coordinates
// are local to the illustration. The combat line is never consulted or changed.
const rad=Math.PI/180;
const acos=x=>Math.acos(Math.max(-1,Math.min(x,1)))/rad;
const sin=a=>Math.sin(a*rad),cos=a=>Math.cos(a*rad);

// Two-bone inverse kinematics. Target a planted ankle or a grip in stage-local
// coordinates. At full extension reach stops at the limb length, without stretching.
export function limb(p,parent,base,hinge,tip,x,y,tx,ty,tilt,length,bend) {
    const a=p[parent],dx=tx-(p.x+x*cos(a)-y*sin(a)),dy=ty-(p.y+x*sin(a)+y*cos(a));
    const flex=bend*acos(Math.hypot(dx,dy)/(2*length));
    p[base]=Math.atan2(-dx,dy)/rad+flex-a;
    p[hinge]=-2*flex;
    p[tip]=tilt-p[hinge]-p[base]-a;
}

export const stride=t=>Math.sin(t*Math.PI*2);
export const platform=[48,187,0,110,187,0];
export const pole=w=>w==='spear'||w==='staff'||w==='focus';

// A local pose specifies the hip, spine, near grip / angle, free hand,
// gaze and fabric. Ankles and wrists are solved from these same targets
// in the still illustration, the first and last frame, and the action.
export function posture(at,x,y,body,hx,hy,prop,[fx,fy],neck=0,cloth=0,feet=platform,bowTilt=-4) {
    const p={at,x,y,root:0,body,chest:body,head:neck-body*.72,
        cape:cloth-body*.52,skirt:cloth*.45-body*.6,plume:cloth*.67+neck*.4,
        scarf:cloth*.72-body*.6,hair:cloth*.31-neck*.38,
        jaw:0,crystal:0,brace:0,bowstring:.02,arrow:0,drawSleeve:1,drawReach:0,fingers:0,weaponScale:1,chestScale:1};
    limb(p,'root','hip','knee','foot',-10,0,...feet.slice(0,3),42,-1);
    limb(p,'root','farHip','farKnee','farFoot',9,0,...feet.slice(3),42,-1);
    reach(p,false,hx,hy,prop);
    reach(p,true,fx,fy,bowTilt);
    return p;
}

const leanByType={
    scout:15,goblin:12,warband:7,brute:9,ogre:8,ghast:21,ghoul:17,lord:8,chief:4,
    shaman:-3,gravekeeper:7,bones:8,rogue:9,skeleton:4,warden:-3
};
const beastFloor={crow:148,beetle:133,queen:133,slime:162,wisp:112};
export function rest(type,weapon) {
    if(beastFloor[type])return {at:0,root:0,x:80,y:beastFloor[type],head:0,body:0};
    if(type==='traveller'&&!weapon)return posture(0,80,108,2,85,115,-12,[112,106]);
    const lean=leanByType[type]||0;
    const [x,y,a]=({
        bow:[96,94,-18],staff:[115,109,42],focus:[115,108,44],spear:[114,103,30],
        sword:[104,97,37],knife:[107,103,51],club:[112,95,37],axe:[112,98,31]
    })[weapon]||[102,114,-30];
    const off=weapon==='bow'?[140,80]:!weapon?[139,72]:type==='mage'?[135,86]:[127,105];
    return posture(0,80,108,lean,x,y,a,off);
}
