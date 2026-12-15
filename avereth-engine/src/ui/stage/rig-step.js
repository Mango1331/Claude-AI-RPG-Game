import { posture, pole, stride } from './rig-form.js';

// Heel strike → planted sole → toe off → trailing heel → lifted knee.
// Each row is a point in one leg's cycle (ankle x/y relative to its hip,
// foot angle). The stance interval shortens at speed.
const walks={
    walk:[[25,-3,-12],[19,0,-1],[9,0,0],[0,0,0],[-10,0,0],[-19,0,2],
        [-25,-5,13],[-24,-12,28],[-16,-16,29],[-3,-15,14],[12,-12,0],[22,-8,-9]],
    run:[[32,-6,-10],[18,0,0],[0,0,0],[-19,-1,6],[-37,-11,28],[-45,-25,54],
        [-43,-41,65],[-29,-49,55],[-9,-45,33],[14,-33,17],[32,-22,-4],[38,-14,-13]],
    sneak:[[16,-2,-4],[13,0,0],[7,0,0],[1,0,0],[-4,0,0],[-9,0,0],
        [-14,0,0],[-18,-4,12],[-13,-11,23],[-1,-13,15],[9,-11,7],[15,-7,4]]
};
export function steps(type,action,weapon,start,loop) {
    const run=action==='run',low=action==='sneak',small=type==='scout'||type==='goblin';
    const frames=walks[action],n=frames.length;
    const cycles=loop?1:run?2:1, total=cycles*n;
    const leg=(center,i)=>{
        const [x,y,a]=frames[(i+n/2)%n];
        return [center+x,187+y,a];
    };
    return Array.from({length:total+1},(_,i)=>{
        if(!loop && (i===0||i===total))return {...start,at:i/total};
        const t=i%n/n,d=stride(t+.25),bounce=stride(2*t-.09),sway=stride(t+.21);
        const lean=(low?26:run?20:9)+(small?5:0)+3*bounce;
        const x=80,y=(low?125:run?109:109)+(low?2:run?7:4)*bounce;
        const feet=[...leg(70,i),...leg(89,i+n/2)];
        const h=low?117:run?91:110;
        const angle=weapon==='staff'?34:weapon==='spear'?55:weapon==='knife'?76:weapon?48:-27;
        const near=pole(weapon)?[119+8*sway,h+5*d,angle+7*d]:
            [89+(run?36:24)*sway,h-15*sway,angle+(run?12:19)*d];
        const far=weapon==='bow'?[139-6*d,82+5*sway]:[117-(run?29:18)*sway,h+17*sway];
        const p=posture(i/total,x,y,lean,...near,far,low?1:3,
            (low?9:run?31:14)+(run?7:4)*stride(2*t+.06),feet,weapon==='bow'?18:-12);
        p.scarf+=8*stride(t-.2);
        p.plume+=11*stride(t+.1);
        p.jaw=run?4+3*bounce:0;
        return p;
    });
}

export function collapse(weapon) {
    const fall=(at,x,y,spine,grip,hand,head,feet,fold)=>{
        const p=posture(at,x,y,spine,...grip,hand,head,0,feet,weapon==='bow'?87:-20);
        p.cape=(y<150?-9:y<168?-54:-91)-spine;
        p.skirt=(y<150?-12:y<168?-70:-104)-spine;
        p.scarf=24-spine;
        p.fold=fold;
        p.jaw=at>.8?8:17;
        return p;
    };
    return [
        posture(.12,69,116,-16,75,85,12,[112,66],-18,-10),
        posture(.24,65,123,-6,101,110,62,[118,93],13,12),
        fall(.4,69,146,12,[114,148,62],[125,157],29,[51,187,9,119,187,0],[.82,.67]),
        fall(.58,70,164,-24,[83,166,81],[107,155],15,[91,187,0,135,187,-18],[.6,.59]),
        fall(.77,76,170,-79,[74,176,91],[80,161],-17,[127,187,-31,160,187,-39],[.34,.83]),
        fall(.85,76,164,-71,[78,165,82],[78,159],-10,[133,187,-32,163,187,-45],[.34,.83]),
        fall(1,76,170,-79,[78,176,91],[82,165],-17,[138,187,-32,165,187,-47],[.34,.83])
    ];
}

export function gestures(action,weapon) {
    const a=weapon==='spear'?29:weapon==='staff'?11:weapon?41:-33;
    switch(action) {
        case 'hit':return [
            posture(.13,68,113,-19,95,89,a-6,[107,54],-23,-13),
            posture(.31,67,116,-16,90,90,a-8,[117,73],-10,-9),
            posture(.58,77,119,12,108,116,a+13,[125,106],19,11)];
        case 'stagger':return [
            posture(.12,72,114,-16,91,92,a+5,[105,63],-20,-10),
            posture(.27,63,124,-20,75,97,a-11,[92,78],-10,-17,[26,184,9,107,187,0]),
            posture(.5,68,137,19,108,145,a+24,[128,143],29,21,[29,187,0,94,187,0]),
            posture(.76,77,122,16,104,121,a+8,[118,113],16,8)];
        case 'block':case 'guard':return [
            posture(.19,74,114,-2,99,88,24,[124,76],1,4),
            posture(.36,74,119,7,111,75,11,[140,74],11,12),
            posture(.5,72,122,7,112,77,10,[140,75],9,14),
            posture(.78,75,117,6,110,73,9,[137,73],7,8)];
        case 'deflect':return [
            posture(.17,77,117,6,106,108,51,[129,77],3,7),
            posture(.36,71,120,1,104,98,68,[118,85],8,3),
            posture(.5,82,113,8,121,63,34,[120,95],-3,19),
            posture(.61,84,108,5,111,46,3,[128,98],-13,24),
            posture(.76,82,108,-1,103,54,10,[131,92],-10,13)];
        case 'sidestep':case 'dodge':case 'evade':return [
            posture(.24,85,117,16,123,107,55,[145,78],1,8),
            posture(.38,73,121,-4,85,97,46,[132,65],-8,-10),
            posture(.5,60,125,-29,63,97,25,[99,64],-8,-18,[33,187,0,116,176,-10]),
            posture(.66,64,129,-18,71,112,36,[110,79],7,7,[35,187,0,105,187,0]),
            posture(.83,72,119,8,113,108,58,[131,93],8,14)];
        case 'victory':if(weapon==='staff'||weapon==='focus')return [
            posture(.17,77,115,8,121,113,73,[126,86],15,7),
            posture(.33,81,111,12,120,105,66,[137,64],6,13),
            posture(.5,78,105,-9,109,77,57,[116,23],-21,23),
            posture(.65,78,106,-7,109,78,59,[119,29],-19,9),
            posture(.8,80,107,-5,114,84,54,[126,58],-13,5)];
        return [
            posture(.19,80,116,10,107,114,a,[112,112],15,7),
            posture(.37,79,106,-3,99,67,19,[122,71],-10,14),
            posture(.5,79,105,-8,75,28,17,[124,40],-21,23),
            posture(.66,78,106,-6,77,33,19,[123,47],-19,9),
            posture(.79,80,106,-4,89,44,22,[122,76],-13,5)];
        case 'enter':return [
            posture(.27,74,116,-4,101,113,a+11,[124,94],4,3),
            posture(.5,84,113,10,119,99,a+6,[143,79],-2,14),
            posture(.71,82,110,5,114,94,a-3,[132,86],-6,9)];
        case 'trade':return [
            posture(.2,77,109,3,80,105,22,[113,108],12,1),
            posture(.38,81,109,6,116,93,13,[120,105],8,5),
            posture(.5,86,111,13,137,82,16,[122,99],4,9),
            posture(.68,86,111,12,137,84,17,[123,97],0,6)];
        case 'nod':return [
            posture(.22,80,108,-4,101,98,15,[123,83],-6,-3),
            posture(.5,81,114,19,121,93,16,[136,103],26,10),
            posture(.66,81,113,16,121,94,17,[134,102],21,4)];
        case 'inspect':return [
            posture(.24,78,110,5,108,92,5,[122,81],9,2),
            posture(.5,79,110,7,118,69,11,[128,73],17,3),
            posture(.72,79,111,7,114,71,13,[129,74],12,1)];
        default:return null;
    }
}
