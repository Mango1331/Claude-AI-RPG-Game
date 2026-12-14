// Angles in degrees, clockwise from down for limbs and up for props. All coordinates
// are local to the illustration. The combat line is never consulted or changed.
const rad=Math.PI/180;
const acos=x=>Math.acos(Math.max(-1,Math.min(x,1)))/rad;
const sin=a=>Math.sin(a*rad),cos=a=>Math.cos(a*rad);

// Two-bone inverse kinematics. Target a planted ankle or a grip in stage-local
// coordinates. At full extension reach stops at the limb length, without stretching.
function limb(p,parent,base,hinge,tip,x,y,tx,ty,tilt,length,bend) {
    const a=p[parent],dx=tx-(p.x+x*cos(a)-y*sin(a)),dy=ty-(p.y+x*sin(a)+y*cos(a));
    const flex=bend*acos(Math.hypot(dx,dy)/(2*length));
    p[base]=Math.atan2(-dx,dy)/rad+flex-a;
    p[hinge]=-2*flex;
    p[tip]=tilt-p[hinge]-p[base]-a;
}

const stride=t=>Math.sin(t*Math.PI*2);
function human(type,action) {
    const mage=type==='mage',lord=type==='warden',bones=type==='skeleton',bow=type==='ranger';
    const angle=lord?174:mage?9:bow?-6:bones?30:37;
    const grip=lord?105:mage?109:bow?94:104;
    const high=lord?95:mage?100:bow?91:99;
    const off=lord?[107,87]:bow?[140,80]:[124,95];
    // x, y = hip. Lean, grip point, prop angle, off hand, head pitch and cloak drag.
    const pose=(at,x=80,y=108,body=0,hx=grip,hy=high,prop=angle,[fx,fy]=off,neck=0,cloth=0,feet=[48,187,0,110,187,0])=>{
        const p={at,x,y,root:0,body,chest:body,head:neck-body*.72,cape:cloth-body*.52,skirt:cloth*.45-body*.6};
        // The mantle and coat fold under the torso as the knees give way.
        if(action==='death' && y>140){
            p.cape=(y<150?-8:y<168?-57:-91)-body;
            p.skirt=(y<150?-12:y<168?-76:-99)-body;
            p.fold=y<150?[.84,.65]:y<168?[.6,.52]:[.34,.83];
        }
        limb(p,'root','hip','knee','foot',-10,0,...feet.slice(0,3),42,-1);
        limb(p,'root','farHip','farKnee','farFoot',9,0,...feet.slice(3),42,-1);
        limb(p,'body','arm','elbow','hand',-14,-42,hx,hy,prop,28,1);
        limb(p,'body','farArm','farElbow','farHand',15,-42,fx,fy,bow?-8:-20,28,1);
        return p;
    };
    const start=pose(0),end=pose(1);
    switch(action) {
        case 'idle':return [start,pose(.44,80,106,1,grip+1,high-3,angle-3,off,-3,3),end];
        case 'walk': case 'run': {
            const fast=action==='run';
            const leg=(t,center)=>{
                const d=stride(t),lift=Math.max(0,Math.cos(t*2*Math.PI));
                return [center+(fast?37:25)*d,187-(fast?29:19)*lift,22*lift-13*d];
            };
            const cycles=fast?2:1,frames=cycles*12;
            const steps=Array.from({length:frames-1},(_,i)=>{
                const at=(i+1)/frames,t=at*cycles-.25,d=stride(t),bounce=stride(2*t+.25);
                const x=80,y=(fast?112:109)-5*bounce;
                const drag=Math.min(1,at*8,(1-at)*8);
                const f=pose(at,x,y,(fast?21:10)+3*d,
                    grip+8-(mage?6:15)*d,high-4+7*d,angle+(lord?-42:12)-d*8,
                    [131+16*d,88-13*d],3,drag*((fast?38:19)+7*bounce),
                    [...leg(t,75),...leg(t+.5,92)]);
                f.ease='linear';
                return f;
            });
            return [start,...steps,end];
        }
        case 'cast':case 'wave': {
            const wave=action==='wave';
            return [start,pose(.2,72,113,-9,97,88,22,[122,88],-10,8),
                pose(.39,75,105,-4,108,67,wave?24:30,[130,47],-13,15),
                pose(.54,90,114,17,131,96,wave?31:75,[159,61],2,28),
                pose(.72,88,112,14,132,95,wave?34:79,[148,66],2,19),end];
        }
        case 'attack':
            if(bow)return [start,pose(.24,80,106,-3,84,66,-10,[149,66],-6,9),
                pose(.48,74,108,-5,61,60,-16,[147,67],-4,9),pose(.57,74,109,-6,37,55,-24,[149,69],-2,14),end];
            return [start,pose(.19,73,112,-11,75,68,lord?46:-22,[121,75],-5,10),
                pose(.36,74,106,-10,58,36,-57,[131,67],-11,6),
                pose(.47,83,111,10,112,42,18,[136,89],-4,17),
                pose(.55,94,115,22,148,80,84,[118,106],4,29),
                pose(.67,96,118,26,144,106,121,[106,101],10,32),
                pose(.81,88,114,14,133,109,lord?152:100,[117,95],6,9),end];
        case 'hit':return [start,pose(.17,68,113,-19,95,89,angle-6,[107,54],-23,-13),
            pose(.34,67,116,-16,90,90,angle-8,[117,73],-10,-9),
            pose(.64,77,119,12,108,116,angle+13,[125,106],19,11),end];
        case 'guard':return [start,pose(.26,74,119,7,95,71,angle>90?14:-18,[129,77],11,12),
            pose(.74,72,117,6,96,70,angle>90?15:-16,[130,77],9,10),end];
        case 'victory':return [start,pose(.22,80,116,10,107,114,angle,[112,112],15,7),
            pose(.54,79,105,-8,75,28,17,[124,40],-21,23),pose(.79,78,106,-6,77,33,19,[123,47],-19,9),end];
        case 'death':return [start,pose(.16,69,116,-16,75,85,angle-21,[112,66],-18,-10),
            pose(.4,69,146,12,114,148,lord?129:53,[125,157],29,8,[51,187,9,119,187,0]),
            pose(.61,70,164,-24,83,166,81,[107,155],15,38,[91,187,0,135,187,-18]),
            pose(.8,76,173,-79,74,182,91,[80,161],-17,-30,[127,187,-31,160,187,-39]),
            pose(.88,76,169,-71,78,177,82,[78,159],-10,-29,[133,187,-32,163,187,-45]),
            pose(1,76,173,-79,78,182,91,[82,165],-17,-30,[138,187,-32,165,187,-47])];
        default:return [start];
    }
}

function wolf(action) {
    const pose=(at,x=80,y=135,body=0,head=0,jaw=0,tail=0,feet=[35,178,61,178,111,178,133,178])=>{
        const p={at,x,y,body,root:0,head,jaw,tail,ear:-head*.5-jaw*.33};
        limb(p,'body','hip','knee','foot',-35,3,feet[0],feet[1],0,31,-1);
        limb(p,'body','farHip','farKnee','farFoot',-28,3,feet[2],feet[3],0,31,-1);
        limb(p,'body','arm','elbow','hand',29,-3,feet[4],feet[5],0,31,1);
        limb(p,'body','farArm','farElbow','farHand',35,-3,feet[6],feet[7],0,31,1);
        return p;
    };
    const start=pose(0),end=pose(1);
    switch(action){
        case 'idle':return [start,pose(.45,80,133,-1,-3,7,16),end];
        case 'walk':case 'run': {
            const fast=action==='run',n=fast?24:12;
            const strideLeg=(x,t)=>[x+stride(t)*(fast?34:22),178-24*Math.max(0,Math.cos(t*Math.PI*2))];
            const steps=Array.from({length:n-1},(_,i)=>{
                const t=(i+1)/12;
                const f=pose((i+1)/n,80,133-11*stride(t+.1),8*stride(t),6-10*stride(t),8,43+15*stride(t),
                    [...strideLeg(39,t),...strideLeg(49,t+(fast?.2:.5)),
                        ...strideLeg(114,t+(fast?.52:.5)),...strideLeg(122,t+(fast?.68:0))]);
                f.ease='linear';
                return f;
            });
            return [start,...steps,end];
        }
        case 'hit':return [start,pose(.18,68,134,-13,-18,18,32),pose(.46,69,148,11,12,5,12),end];
        case 'death':return [start,pose(.17,72,136,-9,-18,12,-27),
            pose(.46,74,151,12,2,0,17,[12,174,38,172,137,176,154,176]),
            pose(.76,72,172,3,14,0,13,[-18,178,-11,178,152,178,162,178]),
            pose(.85,72,168,2,5,0,8,[-19,178,-12,178,154,178,163,178]),
            pose(1,72,172,3,14,0,13,[-19,178,-12,178,154,178,163,178])];
        case 'guard':return [start,pose(.35,70,141,7,-14,12,21),pose(.76,72,143,6,-13,13,16),end];
        case 'victory':return [start,pose(.42,80,132,-10,-42,17,-16),pose(.75,80,131,-11,-46,19,-9),end];
        default:return [start,pose(.27,63,148,10,-16,18,23),
            pose(.46,95,119,-12,-12,28,40,[47,171,62,177,151,131,164,141]),
            pose(.56,111,124,-4,3,0,33,[57,175,69,175,152,146,173,149]),
            pose(.78,92,139,8,7,6,12),end];
    }
}
export function poses(type,action){
    return type==='wolf'?wolf(action):human(type,action);
}
