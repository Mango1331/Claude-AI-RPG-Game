import { propLayer, sleeve } from './rig-arms.js';
import { night, sun, bone, brass, gold, steel, fill, ink, pen, dot, stud, group, place, shard, jade, ruby, frost, propArt } from './cast-palette.js';
import { goblinFace, deadFace } from './cast-masks.js';

const moss=['#203739','#446043','#8caa53','#d5dd7d'],umber=['#353035','#67553d','#b38959','#f5cd85'];
const cold=['#202337','#3d515a','#7fada4','#c8e3b0'], violet=['#231b33','#553b56','#a77a8b','#e6bca3'];
const bronze=['#1b2432','#284452','#41747b','#92bcb2'], iron=['#251c27','#51434e','#86787b','#bcb7ab'];
const green=['#112831','#164641','#298364','#8cd882'], rust=['#361328','#79192b','#c84233','#ff9251'];
const skinOf=type=>{
    switch(type){
        case 'ghoul':return cold;
        case 'ghast':case 'lord':return violet;
        case 'brute':case 'ogre':case 'warband':return umber;
        case 'skeleton':case 'warden':case 'gravekeeper':case 'bones':return null;
        default:return moss;
    }
};
function mantle([d,m,h,light],formal) {
    return ink(m,'M-6 0Q-25 16 -22 52T-61 111L-45 103 -50 114 -30 111 -32 120 -22 115 -7 126 22 107 12 4Z')+
        fill(d,'M0 12Q-10 33 -10 67T-42 110L-28 107 -28 115 -23 111 -8 121 18 105Z')+
        fill(h,'M-8 9Q-19 34 -18 50T-49 101Q-16 82 -14 59Q-13 84 -26 94Q-9 85 -11 54T-8 9Z')+
        fill(light,'M-18 33 -17 58 -24 74 -24 68Z')+
        pen(formal?gold:brass,'M-18 31Q-25 54 -22 58T-55 106 M-44 109 -29 104 -25 110 -21 106 -7 117 17 102')+
        (formal?pen(gold,'M-24 99 -16 83 -18 102 -8 89 -13 104 -7 110 0 101')+stud(-22,95):'');
}
function pauldron([d,m,h,light],boss) {
    return ink(d,boss?'M-19 9 -20 -6 -32 -22 -13 -14 -12 -24 6 -14 17 -8 18 6 -3 20Z':
        'M-16 7 -15 -7 -6 -13 4 -14 14 -5 16 6 -1 16Z')+
        fill(m,'M-14 3 -12 -8 3 -13 12 -5 14 4 -1 11Z')+
        fill(h,'M-11 -3 -5 -11 3 -11 10 -6 0 5Z')+
        fill(light,'M-8 -4 -5 -10 2 -10 8 -6 1 -7 -4 -3Z')+
        pen(brass,'M-14 7 0 14 15 6M-13 -6 -6 -11 5 -12',2.2)+stud(-7,1)+stud(6,1)+
        (boss?pen(gold,'M-27 -17 -16 -7 M-10 -18 1 -12 M-16 4 0 11 14 4')+shard(ruby,0,9,0,.47):'');
}
function torso(palette,plate,big) {
    const [d,m,h,light]=plate||palette;
    return ink(d,'M-24 -42Q0 -62 20 -45L26 -34 17 -14 14 2 -18 2 -16 -16Z')+
        fill(m,'M-17 -33 -11 -48 14 -46 23 -34 15 -18 12 0 -7 -3 -12 -24Z')+
        fill(h,'M-12 -40 3 -42 15 -44 21 -34 10 -23 -6 -28Z M-5 -19 9 -16 16 -20 11 -10Z')+
        fill(light,'M4 -38 17 -41 18 -34 12 -27 13 -34 10 -35 5 -29Z')+
        pen(d,'M-9 -28 11 -22 21 -29 M-8 -21 8 -16 16 -21',2.3)+
        pen(plate?gold:bone,plate?'M-12 -30 11 -24 22 -32 M-8 -13 8 -10 13 -13':'M-9 -42 5 -23 19 -40 M5 -23 1 -9')+
        (!plate?ink('#794435','M-16 -9 15 -48 21 -42 -10 -4Z')+
            pen('#e1ac76','M-13 -9 16 -45 M-8 -12 -10 -14 M-3 -18 -5 -20 M3 -24 1 -26'):big?stud(11,-27):'');
}
function ribs() {
    return ink(night,'M-12 -43 -20 -26 -8 -14 -6 -1 7 -1 9 -13 22 -28 18 -41Z')+
        pen('#a89c83','M6 -44 8 -27 2 -5',7)+
        [0,1,2,3].map(i=>place(i,-6*i,pen('#8f7a6e',`M${-9-i*2} -16Q-8 -12 3 -15Q10 -10 ${10+i*2} -16`,4)+
            pen(bone,`M${-9-i*2} -18Q-7 -14 3 -17Q9 -12 ${10+i*2} -18`,2.5))).join('')+
        pen(sun,'M5 -36 2 -14 M-14 -39 7 -36 19 -40',3.4);
}
function drape([d,m,h],long) {
    return group(long?'scale(1 1.65)':'scale(1)',ink(d,'M-17 -4 -28 22 -16 19 -19 30 -9 25 3 35 9 28 13 30 18 21 24 24 16 -6Z')+
        fill(m,'M-14 -3 -21 16 -10 11 -11 25 -4 18 4 29 9 13 13 26 18 19 13 -1Z')+
        fill(h,'M-14 1 -19 13 -13 9 -6 0Z M-4 0 10 0 4 7 1 24 -5 16 1 8Z')+
        pen(brass,'M-16 24 -9 19 2 30 8 21 M10 2 13 25 18 19'));
}
function belt(gem) {
    return ink('#553336','M-19 -9 17 -11 17 0 -18 3Z')+pen(brass,'M-15 -6 14 -9 M-15 0 15 -2',2)+
        ink(brass,'M0 -10 13 -11 15 -1 3 1Z')+stud(-8,-4)+dot(night,8,-5,3)+
        (gem?shard(gem,7,-2,0,.34):stud(7,-5))+
        ink('#93583b','M-21 -4 -13 -6 -8 8 -15 12 -23 8Z')+pen('#e6ad64','M-20 1 -15 3 -11 1')+stud(-16,1);
}
function segment(skin,length,thick=false) {
    if(!skin)return ink(bone,`M-6 0Q-6 -7 1 -4Q7 -8 6 1L3 6V${length-6}q7 8 1 10l-9 -2 2 -8V7Z`)+
        pen('#846b62',`M-1 6V${length-6}`,2)+pen(sun,`M2 5V${length-8}`);
    const [d,m,h,light]=skin;
    return group(thick?'scale(1.34 1)':'scale(1)',
        ink(d,`M-10 0Q-1 -14 10 0L9 16 6 ${length} 1 ${length+4} -7 ${length} -11 14Z`)+
        fill(m,`M-9 1Q0 -10 8 1L7 14 3 ${length-1} -5 ${length-3} -6 21Z`)+
        fill(h,`M-5 5 -1 0 7 1 6 12 2 ${length-5} 0 14 -5 11Z`)+
        pen(light,'M2 2 6 3 5 10'));
}
function bracer([d,m,h,light],arm) {
    return group(arm?'scale(.93 .78)':'scale(1)',
        ink(d,'M-10 9 1 5 11 11 7 32 -1 35 -7 31Z')+
        fill(m,'M-8 12 1 8 9 12 6 28 -3 32Z')+fill(h,'M0 12 7 14 4 29 1 26Z')+
        pen(light,'M-6 11 0 8 8 12 M4 14 2 25')+pen(brass,'M-8 15 0 18 8 16 M-6 29 1 32 6 30',2));
}
function hands(skin,prop,claws) {
    const [d,m,h]=skin||['#8e7158',bone,sun];
    if(prop)return prop+ink(m,'M-8 -5 1 -8 7 -5 8 4 2 7 -7 5Z')+
        pen(d,'M0 -5 -1 -2 6 -1 M-2 1 6 2 M-2 4 5 5')+pen(h,'M-5 -4 0 -6 4 -4');
    if(claws)return ink(m,'M-6 -4 -1 -8 4 -13 16 -10 12 -5 20 -3 20 3 15 0 7 3 13 9 2 9 -5 5Z')+
        fill(sun,'M11 -11Q19 -12 20 -4L14 -7Z M14 -5Q22 -6 25 4L17 -1Z M5 4Q13 4 17 14L9 8Z')+
        pen(h,'M-3 -3 6 -10 M-1 1 9 -4 M1 5 6 5');
    return ink(m,'M-5 -6 -1 -12 3 -11 2 -7 11 -8 8 -3 14 -2 8 5 1 7 -6 3Z')+
        pen(h,'M-1 -6 0 -10M0 -3 8 -6M3 0 11 -1M3 3 8 2');
}
export function bipeds(j,type,weapon) {
    const skin=skinOf(type), undead=[cold,violet].includes(skin);
    const chief=type==='chief',shaman=type==='shaman',warden=type==='warden',lord=type==='lord';
    const boss=chief||shaman||warden||lord;
    const stout=chief||lord||type==='brute'||type==='ogre', bare=type==='bones'||type==='ghast';
    const c=warden?bronze:shaman||type==='scout'?green:type==='gravekeeper'||undead?violet:rust;
    const plate=warden?bronze:chief||type==='warband'||type==='brute'?iron:null;
    const gem=shaman?jade:warden?frost:chief||lord?ruby:null;
    const brow=skin&&!undead?goblinFace(j,type,skin):deadFace(j,type,skin);
    const cape=bare?'':j('body',0,0,j('cape',-11,-48,
        group(boss?'scale(1)':type==='scout'?'scale(1 .31)':'scale(.84 .58)',mantle(c,boss))));
    function arm(far) {
        const prop=(!far)!==(weapon==='bow')?propArt(weapon):'';
        const hand=j(far?'farHand':'hand',0,28,hands(skin,propLayer(prop,weapon),undead));
        const armGuard=plate||boss||skin&&!undead;
        const lower=j(far?'farElbow':'elbow',0,28,segment(skin,28,stout)+
            (armGuard?bracer(plate||umber,true):'')+hand);
        const shield=bare?'':plate||boss?pauldron(plate||c,boss):
            pen('#754331','M-9 5 10 8 M-8 12 9 15',4)+pen('#c89261','M-8 5 9 8 M-7 12 8 15');
        return j(far?'farShoulder':'shoulder',far?15:-14,-42,
            j(far?'farArm':'arm',0,0,sleeve(segment(skin,28,stout),shield,lower,weapon==='bow'&&!far)));
    }
    function leg(far) {
        const [d,m,h]=plate||skin||['#694c47',bone,sun];
        const toe=j(far?'farFoot':'foot',0,42,ink(d,'M-8 -6 5 -7 9 -1 19 1 24 7 19 9 -9 9Z')+
            fill(m,'M-6 -4 6 -5 11 2 20 4 18 6 -6 6Z')+
            fill(h,'M3 -3 10 0 17 2 21 5 9 4Z')+
            (plate?pen(gold,'M-6 -2 4 -5 11 1 M-6 6H21'):pen(bone,'M12 4 14 8 M17 4 20 8 M21 5 25 8',2.5)));
        return j(far?'farHip':'hip',far?9:-10,0,segment(skin,42,stout)+
            j(far?'farKnee':'knee',0,42,segment(skin,42)+
                (plate||skin&&!undead?bracer(plate||umber,false):'')+toe+
                (plate?ink(plate[1],'M-10 2 -7 -9 4 -9 12 0 4 10 -8 8Z')+stud(1,1):'')));
    }
    const collar=bare?'':ink(c[1],'M-22 -47 -17 -57 -1 -49 21 -52 25 -45 11 -37 -5 -40Z')+
        fill(c[2],'M-14 -52 6 -45 22 -50 11 -41Z')+pen(gold,'M-10 -47 7 -42 21 -47')+
        (gem?shard(gem,10,-34,3,.32):stud(9,-42));
    const headSize=stout?1.12:type==='scout'?1.1:1;
    return cape+leg(true)+leg(false)+j('chest',0,0,
        arm(true)+j('skirt',0,0,drape(c,shaman||lord||type==='gravekeeper'))+
        group(stout?'scale(1.25 1)':'scale(1)',(!skin&&!plate?ribs():torso(skin||c,plate,stout))+belt(gem))+
        collar+j('head',undead?14:7,-51,group(`scale(${headSize})`,brow))+arm(false));
}
