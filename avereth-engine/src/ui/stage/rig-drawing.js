// Original artwork for Avereth. All paths are in the local coordinates of a joint.
// No unique SVG identifiers, dynamic URLs, external styles or game text in markup.
import { residentCoat } from './rig-resident.js';
import { heroHead, foldedHood, fastener } from './rig-face.js';
import { jointTransform, propLayer, sleeve } from './rig-arms.js';
import { propArt } from './cast-palette.js';
import { castBody } from './cast-art.js';
const line='#12141d', black='#191923', shine='#fff3c6', gold='#d6943d', light='#ffdb82', brass='#92512e',
    dark='#352633', leather='#694138', hide='#995941', bone='#e7d2ab', ivory='#fff3d4', shade='#937969',
    teal='#53e6dc', ice='#cefffe';
const path=(fill,d,stroke='none',width=1.5)=>`<path fill="${fill}" d="${d}" stroke="${stroke}" stroke-width="${width}"/>`;
const ink=(fill,d)=>path(fill,d,line,1.55);
const pen=(color,width,d)=>path('none',d,color,width);
const dot=(color,x,y,r)=>`<circle fill="${color}" cx="${x}" cy="${y}" r="${r}"/>`;
const group=(children,attr='')=>`<g ${attr}>${children}</g>`;
const place=(x,y,children)=>group(children,`transform="translate(${x} ${y})"`);
function hinge(p) {
    return (joint,x,y,art)=>place(x,y,group(art,`data-joint="${joint}" transform="${jointTransform(p,joint)}"`));
}
const rivet=(x,y)=>place(x,y,dot(brass,0,0,3)+dot(light,0,-.8,2)+dot(shine,-.5,-1,1));
const star=(x,y)=>place(x,y,path(shine,'M0 -5 1 -1 4 0 1 1 0 5 -1 1 -4 0 -1 -1Z'));
const gem=(x,y)=>place(x,y,ink(gold,'M0 -9 7 0 0 9 -7 0Z')+path(teal,'M0 -6 4 0 0 6 -4 0Z')+path(ice,'M0 -6 1 0 -4 0Z'));
const blue=['#151c46','#243474','#445cbb','#819af7'];
const red=['#351325','#741f33','#b1343b','#f16c45'];
const green=['#112823','#1b4841','#397459','#82b777'];
const smoke=['#1b202b','#313849','#535765','#8d8a85'];
const iron=['#222235','#47475c','#817983','#cfccc0'];
const steel=['#232435','#4b5164','#8d9ba4','#e0e7e5'];

// A bright lining makes a moving hem readable against the darker painted backdrops.
function cloak([d,m,b,h],ragged) {
    // Constellation on the reverse, bright piping on the windward fold.
    return ink(d,'M-5 -3Q-15 17 -24 47T-66 89L-54 88 -63 97Q-43 92 -42 104L-28 100 -13 114 -1 110 18 105Q29 68 11 2Z')+
        path(m,'M-5 -1Q-20 62 -58 92L-42 94 -41 99 -27 96 -15 110 -2 105Q-6 69 -1 57L7 26 9 6Z')+
        path(d,'M-3 15Q-7 55 -38 95L-30 93 -27 82 -28 95 -17 104Q-13 68 0 42L7 9Z')+
        path(b,'M-5 5Q-16 59 -59 87Q-41 81 -26 58L-34 75Q-11 47 -5 5M1 43Q-6 75 -13 92L-12 75Z')+
        path(h,'M-10 18Q-22 60 -49 75Q-24 57 -10 18')+
        pen(gold,1.15,'M-9 12Q-21 62 -61 88M-56 94L-45 89 -41 98 -28 94 -13 108 2 103 M-20 87Q-6 58 2 33')+
        (ragged?pen('#dda879',1,'M-43 83 -39 84 -34 79M-22 91 -14 87'):
            pen(brass,.85,'M-49 90 -34 80 -25 83 -17 64 -17 93 -10 103 M-34 80 -18 69 -25 83 -17 93 -40 88Z')+
            path(light,'M-34 73 -33 79 -28 80 -33 81 -34 87 -35 81 -40 80 -35 79Z M-17 87 -16 92 -13 93 -16 94 -17 99 -18 94 -21 93 -18 92Z')+
            path(shine,'M-17 61l1 3 -1 3 -1 -3Z M-25 81l2 2 -2 2 -2 -2Z M-43 85h2v2h-2Z'));
}

function hood(c) {
    return ink(c[0],'M-25 -5 -20 -27Q-7 -47 16 -32L22 -23 16 -11 15 1 -1 7Z')+
        path(c[2],'M-22 -7 -19 -28Q-7 -42 13 -32L19 -25Q0 -30 -5 -19L-10 -5Z')+
        path(c[3],'M-17 -27Q-5 -40 13 -31Q-6 -34 -17 -21Z')+
        pen(gold,2,'M-8 -4 -6 -16Q-2 -32 20 -24L18 -17')+
        path('#815549','M3 -15 15 -18 17 -11 12 -8Z')+path('#e5b282','M6 -14 14 -16 17 -12 12 -11Z')+
        pen(line,1.8,'M5 -15 10 -14')+
        ink(c[1],'M-13 -10 14 -11 17 -5 10 5 -8 4Z')+path(c[2],'M-7 -7 14 -10 10 -6 10 -1Z');
}
function mageHead(j) {
    return j('hair',-13,-21,
        ink('#382338','M6 -5Q-10 -12 -17 0L-27 4 -19 6 -29 14Q-9 13 -4 5L-5 13 3 6Z')+
        path('#8e5141','M-22 11 -14 5 -19 4 -12 1 -7 -5 0 -3 -5 3Z')+
        pen('#efac68',1.4,'M-16 4 -9 -3 -4 -4'))+
        ink('#a95f40','M-13 -18Q-14 -34 9 -32L16 -24 15 -17 20 -12 16 -10 14 -4 9 -1 4 -2 -3 5 -16 2Z')+
        path('#e8a26b','M-5 -23 12 -25 15 -21 14 -16 19 -12 14 -11 14 -5 10 -3 3 -6 0 -14Z')+
        path('#ffe09c','M8 -24 14 -21 13 -17 7 -17 3 -22Z M7 -13 13 -14 17 -12 14 -11 8 -9Z M9 -6H14L11 -4Z')+
        pen(line,1.8,'M4 -19 13 -17 M12 -8 15 -8')+
        group(path(shine,'M6 -16 13 -16 12 -13 8 -13Z')+dot('#216985',11,-14.5,1.7)+dot(shine,11.5,-15,.6),'data-joint="eyes"')+
        pen('#bf6443',1.2,'M4 -9 9 -5 M8 -4 12 -4')+
        ink('#352332','M-17 -3 -15 -10 -23 -8 -19 -17 -25 -15 -18 -26 -23 -27 -14 -31 -15 -36 -6 -35 -3 -39Q1 -43 9 -37L16 -39 15 -34Q26 -32 18 -23L12 -28 8 -20 5 -24 -3 -14 -2 -8 -8 -14 -10 -6Z')+
        path('#6a4140','M-20 -19 -12 -30 0 -32 -11 -35 1 -36 10 -32 17 -34 12 -29 6 -31 0 -24 0 -29 -9 -22 -14 -15 -12 -23Z')+
        pen('#b77a4e',1.8,'M-17 -27 -8 -32M-3 -36 3 -37 8 -34M-6 -24 1 -31')+
        pen(light,1.8,'M-16 -23 -6 -22 4 -27')+dot(light,-5,-11,2);
}
function helm(j) {
    return j('plume',0,-35,place(0,35,ink(red[1],'M-1 -35Q-17 -60 -40 -42L-57 -21 -48 -24 -54 -14Q-31 -36 -29 -28L-35 -22Q-14 -30 -1 -34')+
        path(red[2],'M-7 -39Q-31 -54 -49 -29Q-34 -43 -23 -38L-36 -34Z')+
        pen(red[3],2,'M-40 -40Q-31 -48 -22 -46')))+
        ink(steel[1],'M-17 -1 -19 -22Q-18 -40 0 -41Q18 -40 19 -22L16 -14 20 -6 8 3 -4 -1 -8 3Z')+
        path(steel[2],'M-16 -25Q-10 -40 3 -38Q15 -37 17 -24L3 -21Z M-13 -19 0 -16 -4 -3 -12 -4Z M3 -12 15 -16 17 -6 6 0Z')+
        path(steel[3],'M-1 -38 6 -36 3 -24 -7 -24Z M4 -10 15 -15 9 -6 6 -1Z')+
        path(line,'M-7 -22 9 -19 21 -23 18 -16 7 -14 -6 -17Z')+
        pen(gold,2.8,'M-16 -22 9 -21 21 -26 M4 -40 9 -22 M4 0 17 -7')+
        pen(line,1.5,'M9 -11 10 -6M12 -12 13 -8 M15 -13 16 -10')+rivet(-9,-19);
}

function chest(c,plate) {
    const [d,m,b,h]=plate||c;
    return ink(m,'M-15 -48Q-4 -52 20 -47L24 -28 14 -16 13 0 -15 2 -13 -20 -24 -35Z')+
        path(d,'M-20 -35 -8 -26 9 -23 4 -13 -7 -10 -8 -1 -15 0 -13 -24Z')+
        path(b,'M-12 -38 1 -45 16 -46 23 -29 9 -22 -7 -27Z M-6 -19 8 -18 16 -21 12 -13 5 -11Z')+
        path(h,'M0 -39 15 -44 20 -31 10 -25 13 -32 9 -36 4 -29Z')+
        pen(plate?gold:light,2,plate?'M-10 -28 9 -22 22 -29 M-11 -18 6 -13 16 -18':'M-14 -45 8 -23 17 -42 M9 -22 5 -3')+
        (plate?pen(plate[0],1.7,'M-9 -22 8 -17 19 -23 M-9 -15 6 -9 14 -12'):pen(gold,1,'M-8 -43 9 -27 12 -35'));
}
// The light harness leaves both dyed sleeves and the sash exposed.
function harness(metal){
    return ink(dark,'M-14 -37 18 -18 13 -10 -18 -31Z')+
        path(hide,'M-13 -36 17 -18 14 -16 -15 -32Z')+
        ink(leather,'M-16 -15 12 -42 20 -38 -8 -9Z')+
        pen('#dfa76b',1.5,'M-11 -15 15 -39')+
        ink(metal[1],'M-3 -26 5 -34 13 -26 5 -18Z')+
        path(metal[2],'M-1 -26 5 -32 10 -26 4 -22Z')+star(5,-26);
}
function buckler(metal,c,back){
    return group(ink(metal[1],'M-17 -16Q-6 -17 0 -23Q8 -17 17 -16L16 2Q14 19 0 26Q-14 19 -16 2Z')+
        path(metal[3],'M-15 -15 0 -21 14 -15 1 -16 -11 -10 -15 3Z')+
        ink(c[0],'M-12 -12 0 -17 12 -12 11 3Q10 13 0 20Q-11 13 -11 2Z')+
        path(c[2],'M-10 -10 0 -15 0 17Q-10 10 -10 -1Z')+
        path(metal[2],'M0 -13 3 -2 10 0 3 3 0 15 -3 3 -10 0 -3 -2Z')+
        pen(metal[3],1.3,'M-14 7Q-12 15 0 23 M16 -14 15 1')+rivet(0,0),
        back?'data-shield="back" transform="translate(-28 -19) rotate(-23) scale(.8 1)"':
            'data-shield="hand" transform="translate(6 0) scale(.86 1)"');
}
function tunic(type,c,plate,form) {
    if(form==='cloth')return ink(c[1],'M-15 -4 15 -6 22 17 10 20 4 14 -1 19 -23 15Z')+
        path(c[2],'M-10 -1 6 0 1 11 -16 12Z')+pen(c[3],1.5,'M-20 12 -3 16 4 11 11 17 19 15');
    if(form==='light')return ink(c[1],'M-16 -3 14 -5 26 19 7 28 4 12 -9 32 -28 24Z')+
        path(c[2],'M-13 -1 2 3 -10 26 -20 20Z M12 2 22 18 10 23Z')+
        pen(gold,1.7,'M-25 21 -10 28 3 8 M8 8 11 23 23 17')+
        ink(leather,'M-15 0 -6 2 -11 14 -22 9Z')+rivet(-14,6);

    if(plate)return [-1,1].map(s=>group(ink(plate[1],'M1 -4 16 -8 26 19 13 24 6 18Z')+
        path(plate[2],'M9 -3 14 -5 22 17 15 21Z')+pen(gold,2,'M7 14 13 19 24 15 M5 5 19 1 M8 10 21 7'),`transform="scale(${s} 1)"`)).join('')+
        ink(c[1],'M-7 -5 12 -6 15 29 5 40 -5 34Z')+pen(light,2,'M-3 5 -1 32 5 36 11 28 9 6')+star(5,25);
    return ink(c[1],'M-14 -3Q-20 20 -34 49L-24 47 -22 56 -12 53 -8 59 4 51 9 35 14 48 32 43Q16 16 15 -1Z')+
        path(c[0],'M-9 1Q-10 34 -22 53L-10 51 0 52 6 41 8 12 16 41 25 43 11 -1Z')+
        path(c[2],'M-14 3 -10 9 -17 38 -29 45Z M-5 4 4 7 -7 49 -11 52Z M13 4 15 24 27 41 18 41Z')+
        pen(gold,1.6,'M5 4 -3 50 -11 54 M12 7 16 45 29 42')+
        pen(c[3],.95,'M-13 6Q-18 29 -30 46 M0 12 -7 34 M13 5 17 26')+
        pen(brass,1,'M-8 20 -14 40 -9 48 -4 38Z M19 28 25 38 20 42 17 37Z')+
        (type==='mage'?star(-8,39)+star(21,37):'');
}
function collar(c,plate,trim) {
    return ink(c[1],'M-22 -50 -11 -55 0 -50 18 -52 23 -45 10 -38 -3 -39 -16 -43Z')+
        path(c[2],'M-18 -51 -12 -53 3 -47 20 -50 8 -43Z')+
        pen(light,1.5,'M-16 -48 4 -41 18 -45')+(plate?rivet(8,-42):(trim?fastener('mage',trim):'')+gem(7,-42));
}
const belt=ink(dark,'M-17 -8 15 -10 17 -2 -15 3Z')+pen(hide,2,'M-15 -6 14 -9 M-11 0 12 -3')+
    pen(light,1,'M-14 -7 -8 -7 M-6 -7 -2 -8 M-7 0 1 -1 M11 -4 14 -5')+
    ink(gold,'M0 -9 11 -11 14 -2 3 0Z')+dot(dark,7,-5,2.7)+
    ink(leather,'M-18 -4 -8 -5 -6 7 -15 10 -20 5Z')+
    path(hide,'M-19 -3 -9 -4 -9 0 -14 3 -19 1Z')+pen(brass,1,'M-18 4 -14 7 -9 5')+rivet(-13,0);
const shaft=(top,bottom)=>ink(leather,`M-3 ${bottom}V${top}H3V${bottom}L0 ${bottom+5}Z`)+
    pen(gold,1.3,`M1 ${top}V${bottom}`)+place(0,bottom,ink(gold,'M-4 -5H4L0 6Z'));
const staff=shaft(-59,76)+
    ink(brass,'M-4 -46 -5 -57 -15 -73 -12 -85 -8 -77 -10 -71 0 -62 12 -75 11 -81 15 -86 17 -71 5 -56 3 -46Z')+
    pen(light,2.4,'M-11 -79 -12 -72 0 -59 15 -73 14 -81M-3 -51H4M-4 -55H4')+
    pen('#f6d67a',1.5,'M-4 -45 4 -39 -3 -34 4 -30 -4 -25 M-4 23 3 27 -3 32 4 38')+
    place(0,-77,group(place(0,77,dot('#42b5ff25',0,-77,23)+dot('#53fff34d',0,-77,16)+
    ink('#1775a6','M0 -92 9 -78 1 -65 -8 -77Z')+path('#64ffff','M0 -90 6 -78 1 -68 -5 -76Z')+
    path('#f5ffff','M0 -90 2 -76 0 -70 -3 -76Z')+star(12,-88)+star(-16,-65)+
    pen('#9aeaff',1.2,'M-7 -91 0 -97 7 -90 M-9 -63 0 -59 9 -65')),'data-joint="crystal"'));
function blade(end,edge,keeper) {
    return ink(edge,`M-5 -12 -6 ${end+22} 0 ${end} 7 ${end+22} 5 -12Z`)+
        path(keeper?teal:ivory,`M0 ${end+3} 6 ${end+22} 4 -14 0 -12Z`)+
        pen(keeper?ice:steel[1],1.6,`M0 ${end+22}V-18`)+
        shaft(-11,14)+ink(gold,'M-17 -10 -19 -20 -10 -15 12 -15 19 -21 16 -10 3 -9 -6 -9Z')+
        pen(shine,1.8,'M-17 -17 -12 -13 13 -13 17 -17')+(keeper?gem(0,-12):rivet(0,-12));
}
function palmArt(fill,open) {
    if(open)return ink(fill,'M-5 3 -6 -3 -5 -8 -3 -10 -2 -5 1 -4 5 -10 7 -10 6 -5 10 -7 11 -5 10 -2 6 3 2 5 -2 5Z')+
        pen('#6d4242',.95,'M-2 -3 2 -1 6 -4M1 2 8 -2')+pen(bone,.8,'M-4 -6 -3 -3 M3 -5 6 -9');
    return ink(fill,'M-6 -3 -3 -6 2 -6 6 -4 6 1 4 5 -2 6 -6 3Z')+
        path('#512b36','M-5 0 -2 3 4 2 3 4 -1 5 -5 3Z')+
        pen(line,.97,'M-2 -5 -2 -2 5 -1 M-2 0 5 1 M-4 -2 -3 0')+pen(shine,1.1,'M-3 -4 1 -5 M1 -3 4 -3');
}
function pauldron(c,lord) {
    return ink(c[0],lord?'M-17 11 -21 -7 -28 -23 -12 -15 -10 -21 0 -14 13 -10 16 6 -1 16Z':'M-15 9 -17 -2 -9 -13 1 -15 12 -8 14 5 -1 15Z')+
        path(c[1],'M-13 6 -14 -1 -8 -11 2 -13 11 -7 12 3 0 11Z')+
        path(c[2],'M-11 -2 -6 -10 3 -11 11 -5 7 -4 -1 6Z')+
        path(c[3],'M-7 -5 -2 -10 4 -10 9 -6 1 -7 -4 -2Z')+
        pen(gold,1.6,'M-15 6 0 13 13 5M-12 -7 -4 -13 5 -13')+
        pen(c[3],.95,'M-12 -1 -4 4 0 9 5 3 11 1 M-5 -12 2 -12 7 -10')+
        (lord?pen(light,1.7,'M-24 -19 -17 -8 -13 -9M-14 3 0 8 11 2')+gem(0,-1):rivet(0,2));
}
function cuff(c,length) {
    return place(0,length,ink(c[1],'M-7 -4 -10 -23 0 -27 9 -23 6 -3 0 0Z')+
        path(c[2],'M-6 -23 6 -22 5 -5 0 -3Z')+path(c[3],'M0 -24 6 -22 3 -8Z')+
        pen(gold,2,'M-8 -21 0 -18 8 -22M-6 -5 0 -3 6 -5'));
}
// Unarmed residents have shirt sleeves, soft cuffs and a relaxed palm.
function sleeveAndHand(j,far,c,[skin,light,shade]) {
    const hand=j(far?'farHand':'hand',0,28,
        ink(skin,'M-4 -3Q-7 0 -4 5L-1 9Q2 11 4 7L5 3Q8 2 7 -1L4 -4Z')+
        path(shade,'M-4 0L-1 6 3 8 1 9 -3 6Z')+
        pen(shade,1,'M1 3 3 7 M-2 4 0 8 M4 0 5 3')+pen(light,1.3,'M0 -1 3 0'));
    const forearm=j(far?'farElbow':'elbow',0,28,
        ink(c[1],'M-8 -3Q1 -10 8 -2L6 21 3 25 -6 22Z')+
        path(c[2],'M-2 1L6 -1 4 17 1 20Z')+hand+
        ink('#efdbab','M-7 18Q0 21 7 18L6 25 -6 25Z')+dot(brass,-2,22,1.4));
    return j(far?'farShoulder':'shoulder',far?15:-14,-42,j(far?'farArm':'arm',0,0,
        ink(c[1],'M-9 5Q-10 -10 1 -8Q12 -7 9 10L7 28 -7 29Z')+
        path(c[2],'M-5 2Q3 -9 7 1L5 16 2 22 0 10Z')+
        pen(c[0],1.3,'M-6 15L1 21 -5 19')+forearm));
}
function arm(j,type,c,plate,far,weapon,trim,shield) {
    const mage=type==='mage';
    const prop=(weapon==='bow')!==far?'':weapon==='staff'?staff:weapon==='sword'?blade(-88,steel[2]):
        weapon==='knife'?blade(-51,steel[2]):propArt(weapon);
    const fill=plate?plate[2]:mage?'#dd9267':hide;
    const draw=weapon==='bow'&&!far;
    const palm=draw?ink(fill,'M-7 -4 -2 -7 8 -7 8 -4 2 -2 5 4 2 7 -6 6Z')+
        group(ink(fill,'M-2 -3 8 -4 11 -1 8 1 11 3 6 6 -1 5Z')+
            pen(line,1.4,'M1 0 8 1M1 3 7 4')+pen(shine,1.2,'M2 -2 7 -2'),'data-joint="fingers"'):
        palmArt(fill,!prop&&(mage||!weapon));
    const hand=j(far?'farHand':'hand',0,28,propLayer(prop,weapon)+palm+(shield==='hand'?buckler(trim,c,false):''));
    const lower=j(far?'farElbow':'elbow',0,28,
        ink(leather,'M-7 0Q0 -13 7 0L4 27H-5Z')+group(cuff(trim||plate||iron,27),'transform="scale(.82 1)"')+hand);
    const upper=ink(c[0],'M-9 -3 8 0Q11 10 7 22L5 30 -7 27 -9 13Z')+
        path(c[1],'M-8 9 8 7 8 19 -4 24Z')+path(c[2],'M-6 12 9 7 6 14 -1 19Z');
    const shoulder=plate?pauldron(plate,false):ink(c[0],'M-13 12Q-15 -9 -3 -10L8 -8 12 11 0 18Z')+
        path(c[1],'M-11 8 -9 -5 4 -6 10 5 0 13Z')+
        path(c[2],'M-10 4Q-7 -11 7 -5L8 4 0 10Z')+pen(gold,1.5,'M-12 9 0 14 11 8 M-8 3 0 10 8 3')+star(0,3);
    const rim=trim&&!plate?ink(trim[1],'M-12 0Q-4 -13 8 -7L12 0 7 -3 -4 -3Z')+
        path(trim[2],'M-10 -1Q-5 -11 7 -6L9 -4 0 -6Z')+pen(trim[3],1.3,'M-5 -5 3 -7'):'';
    return j(far?'farShoulder':'shoulder',far?15:-14,-42,
        j(far?'farArm':'arm',0,0,sleeve(upper,group(shoulder+rim,'transform="scale(.92 .86)"'),lower,draw)));
}
function leg(j,plate,far) {
    // Both sides use the same 42/42 ankle solution. Darker receding planes
    // separate a crossed stride without opacity or a per-figure filter.
    const [rim,base,mid,high]=plate||[dark,leather,hide,'#dca16b'];
    const m=far?rim:base,lit=far?base:mid,edge=far?mid:high;
    const foot=j(far?'farFoot':'foot',0,42,
        ink(rim,'M-6 -6 5 -6 7 -2 12 1Q20 1 21 6L20 9 3 9 0 7 -2 9 -7 9 -7 2Z')+
        path(m,'M-5 -5 4 -5 10 2 17 4 14 6 3 6 -4 3Z')+
        path(lit,'M3 -4 8 -1 10 1 6 2 2 0 -3 1Z M11 2Q18 2 19 6H14Z')+
        pen(edge,1,'M9 2 15 3 M-4 -1 3 -4 M3 7 19 7'));
    const lower=j(far?'farKnee':'knee',0,42,
        ink(rim,'M-8 -3 8 -4 7 9 5 31 7 39 1 44 -6 42 -5 32 -9 15Z')+
        path(m,'M-7 6 6 2 0 32 -4 36 -4 25 -7 15Z')+
        path(lit,'M-1 10 7 5 4 30 1 35Z M-4 38 3 34 5 38 0 40Z')+
        pen(edge,1.1,'M6 9 3 29 M-5 33 0 35 5 32 M-7 11 0 15 7 10')+
        pen(plate?gold:brass,1.4,'M-7 16 1 20 7 16 M-6 21 1 25 6 22')+foot+
        (plate?ink(base,'M-9 -1 -4 -9 6 -8 10 -1 4 10 -7 6Z')+
            path(lit,'M-2 -7 6 -6 8 0 3 7 1 1Z')+pen(light,1.1,'M-6 4 3 8 8 2 M0 -6 3 2'):
            ink(m,'M-10 -2 -2 2 9 -3 7 5 1 10 -8 7Z')+pen(lit,1.4,'M-8 0 0 5 7 1')));
    return j(far?'farHip':'hip',far?9:-10,0,
        ink(dark,'M-11 -1 -7 -10 12 -5Q15 6 8 24L6 41 -7 42 -8 28Q-13 9 -11 -1Z')+
        path(far?'#442d34':'#71413a','M-3 4 10 1 8 19 3 28 1 36 -4 26 2 29 -6 19 4 22Z')+
        pen(far?leather:hide,1.8,'M-8 22 7 27 M-7 28 6 32')+lower);
}
function person(type,j,weapon,look) {
    const mage=type==='mage',warrior=type==='warrior',rogue=type==='rogue';
    const c=look?.cloth||(mage?blue:type==='ranger'?green:warrior||rogue?red:smoke);
    const resident=look?.resident;
    const form=look?.armorForm;
    const plate=(look?form==='heavy':warrior)?look?.armor||steel:null;
    const back=look?.shield==='back'?buckler(look.armor,c,true):'';
    const stowed=look?.stowed && weapon?group(propArt(weapon),'transform="translate(-17 -16) rotate(-27) scale(.84)"'):'';
    if(look?.stowed)weapon='';
    const visage=look?heroHead(type,j,look):mage?mageHead(j):warrior?helm(j):hood(c);
    // Keep the pivot in the neck. The head is about one sixth of the
    // standing silhouette, even with swept hair or a helmet.
    const head=ink(dark,'M-7 0 -6 -11 4 -11 6 0Z')+path('#c27b56','M-1 -8 4 -8 5 -1 -2 -3Z')+
        group(visage,'transform="translate(0 -5) scale(.73 .78)"');
    const sleeves=far=>resident?sleeveAndHand(j,far,c,look.skin):arm(j,type,c,plate,far,weapon,look?.armor,far?look?.shield:null);
    const neck=resident?ink('#f5e1b4','M-9 -52 5 -46 15 -52 13 -42 8 -37 5 -44 0 -37 -9 -43Z'):look&&rogue?foldedHood(c,look.armor):collar(c,plate,look?.armor);
    const sash=!resident&&look&&rogue?fastener('rogue',look.armor):'';
    // Cloth and plume follow through after the shoulder has settled.
    const scarf=j('scarf',-10,-49,
        ink(c[0],'M5 -2Q-8 -7 -24 2C-43 13 -46 -3 -72 8L-61 9 -69 15Q-59 10 -42 14Q-31 16 -19 9L2 4Z')+
        path(c[2],'M2 -1Q-10 -4 -21 3C-40 16 -50 2 -66 8Q-52 7 -41 11Q-29 13 -16 6Z')+
        pen(c[3],1.2,'M-56 6Q-47 6 -41 8T-22 4 M-18 7 -7 3')+
        pen(light,.9,'M-64 12 -54 10 -46 13 M-54 6 -50 11'));
    return j('body',0,0,
        j('cape',-11,-48,resident && resident.craft!=='road'?'':group(cloak(c,rogue),resident?'transform="scale(.95 .85)"':rogue?'transform="scale(.95 .6)"':''))+(resident?'':scarf))+
        leg(j,plate,true)+leg(j,plate,false)+
        j('chest',0,0,stowed+back+sleeves(true)+
            j('skirt',0,0,resident && ['ink','leaf'].includes(resident.craft)?
                ink(c[0],'M-16 -9 15 -9 28 48 9 51 3 32 -1 53 -30 47Z')+
                path(c[1],'M-13 0 13 0 21 42 11 44 2 23 -4 47 -22 43Z')+
                pen(c[3],2,'M-28 43 -3 48 3 23 11 46 25 43'):tunic(type,c,plate,form))+
            chest(c,form==='medium'?look.armor:plate)+(form==='light'?harness(look.armor):'')+sash+(resident?residentCoat(look):belt)+j('head',4,-52,head)+neck+sleeves(false));
}
const fur='#778398',pelt='#acb5c3',snow='#ebe7d7',shadow='#46516a';
function paw(j,front,far) {
    const dark=far?'#374054':shadow,mid=far?shadow:fur,lit=far?fur:pelt;
    const toe=j(front?(far?'farHand':'hand'):(far?'farFoot':'foot'),0,31,
        ink(dark,'M-5 -3 4 -4 4 7Q14 8 14 15L11 17H-3Q-7 12 -5 -3Z')+
        path(lit,'M-2 0 3 2 3 10Q11 7 13 15L-3 15 0 10Z')+pen(line,1.3,'M4 13 6 16M8 13 10 16'));
    const shin=j(front?(far?'farElbow':'elbow'):(far?'farKnee':'knee'),0,31,
        ink(dark,'M-10 -2 -5 -8 9 -6 5 15 4 30 -5 32 -7 16Z')+
        path(mid,'M-6 -4 6 0 1 24 -4 28 -3 14Z')+path(lit,'M-1 0 7 -5 3 16 3 28 1 29Z')+toe);
    const limb=j(front?(far?'farArm':'arm'):(far?'farHip':'hip'),front?0:(far?-28:-35),front?0:3,
        ink(dark,'M-12 -7Q-2 -21 12 -9L10 13 12 11 8 27 6 35 -9 36 -13 20 -15 22 -15 11Z')+
        path(mid,'M-12 0Q-5 -13 10 -7L9 16 3 29 -6 28 -10 15Z')+
        path(lit,'M-9 -4 7 -8 11 0 6 13 3 6 -1 16 -4 9 -8 10Z')+shin);
    return front?j(far?'farScapula':'scapula',far?35:29,-3,limb):limb;
}
function wolf(j) {
    const tail=j('tail',-39,-8,ink(shadow,'M5 8Q-12 13 -15 28Q-20 47 -49 48L-44 42 -55 42Q-36 37 -31 17Q-28 -7 -3 -9Z')+
        path(fur,'M-3 -7Q-22 -6 -27 13T-47 41L-32 36 -35 41Q-23 36 -19 20L-18 25Q-16 7 -1 6Z')+
        path(pelt,'M-9 -6Q-25 3 -27 24L-16 10 -18 15Z')+path(snow,'M-49 41 -37 36 -39 39 -28 37 -42 45 -39 42Z'));
    const head=j('head',40,-15,
        ink(shadow,'M1 -10 12 -30 20 -10Z')+
        j('jaw',16,9,ink(dark,'M-4 -1 15 -1 28 3 29 8 19 13 3 13Z')+
            path(snow,'M1 7 16 9 27 6 25 10 9 13Z M14 6 16 0 19 5 23 0 25 6Z'))+
        ink(fur,'M-19 -8Q-2 -23 18 -13L26 -4 43 0 45 5 39 13 23 11 11 16 -2 25 1 18 -16 21 -10 14 -24 9 -12 7Z')+
        path(pelt,'M-14 -7 4 -14 15 -12 26 -2 41 2 32 6 15 2 10 11 4 7 -5 15 -9 7 -17 5 1 1Z')+
        path(snow,'M-8 9 5 4 17 6 28 2 40 4 35 10 20 9 12 13 1 21 3 15 -12 19 -3 13Z')+
        path(line,'M34 0 44 0 45 5 40 8 35 4Z M15 9 23 9 25 14 36 11 41 10 30 17 22 17Z M6 -9 22 -5 17 0 10 -2Z')+
        group(path(light,'M10 -6 19 -4 15 -2 12 -3Z')+dot(shine,14,-4,1),'data-joint="eyes"')+
        pen(shine,1.4,'M7 -11 18 -8 24 -4M20 -2 30 1')+
        dot(line,31,5,1)+dot(line,27,6,.8)+dot(line,29,3,.8)+
        path(snow,'M22 10 26 9 25 16Z M31 10 33 11 32 14Z')+
        pen(shadow,1.6,'M16 5 21 7 31 7 M-3 5 2 3 9 4')+
        j('ear',0,-9,ink(fur,'M-10 4 -12 -7 -6 -9 -14 -13 -15 -25 -4 -21 6 -5 5 1Z')+
            path(dark,'M-8 0 -5 -8 -9 -14 -12 -19 -4 -14 4 -2Z')+path(pelt,'M-3 -16 -12 -22 -5 -20 5 -6 3 -4Z')));
    const body=ink(shadow,'M-52 -9Q-41 -27 -14 -20L2 -23 -5 -29 14 -26 6 -34 26 -32 18 -38 39 -32Q53 -28 53 -8L44 25 32 19 29 26 16 15 8 19 -11 10 -40 16 -50 11Z')+
        path(fur,'M-51 -6Q-38 -22 -19 -17L4 -21 1 -25 20 -22 15 -30 35 -28 29 -34 49 -24 41 6 25 15 3 12 -7 6 -29 8Z')+
        path(pelt,'M-36 -17 -14 -14 4 -19 22 -17 12 -25 30 -23 34 -29 48 -22 38 -14 26 -9 20 -14 -2 -10 -10 -7 -13 -10Z')+
        path('#d2dbe5','M-40 -17Q-26 -21 -16 -17L-8 -16 -27 -16 -32 -12Z M-1 -22 6 -21 3 -25 18 -22 13 -27 33 -24 24 -22 26 -20 11 -22Z')+
        path(shadow,'M-10 -1 -4 -6 -3 -3 4 -7 0 3 12 -4 7 5 -11 8 -21 1 -13 2 -16 -6Z')+
        path(snow,'M-24 4 3 3 0 -2 23 8 42 -5 43 8 30 21 20 14 9 16 -10 9Z');
    return j('body',0,0,tail+paw(j,false,true)+paw(j,true,true)+body+paw(j,false,false)+paw(j,true,false)+head);
}
function mist(j) {
    return j('body',0,0,j('cape',0,0,ink(smoke[1],'M-13 70Q-55 54 -38 10L-49 19Q-54 -23 -20 -57L-25 -37Q6 -69 27 -65L17 -58Q63 -32 43 24L37 5Q38 50 -13 70Z')+
        path(smoke[2],'M-23 46Q-42 9 -11 -38L-14 -21 23 -56 8 -20 28 4 0 42 5 27Z'))+
        j('head',0,-9,gem(0,0)+pen(light,1.6,'M-20 0 0 -24 20 0 0 24Z')+star(0,0)));
}
export function drawActor(type,p,weapon,creature,look) {
    const j=hinge(p);
    const art=creature?castBody(type,weapon,p):j('root',0,0,
        type==='crow'?crow(j):type==='wolf'?wolf(j):type==='unknown'?mist(j):person(type,j,weapon,look));
    const coat=look?.resident;
    const width=coat?.cut==='broad'?1.16:coat?.cut==='fitted' ? .91:1;
    const image=coat?group(art,`data-resident="true" transform="translate(80 196) scale(${width} .965) translate(-80 -196)"`):art;
    return `<svg class="avs-rig" data-rig="${type}" data-weapon="${weapon}"${look?` data-armor="${look.armorForm}"`:''}${look?.stowed?' data-stowed="true"':''} aria-hidden="true" focusable="false" width="100%" height="100%" viewBox="0 0 160 200" style="overflow:visible;pointer-events:none" stroke-linecap="round" stroke-linejoin="round">${image}</svg>`;
}

// A corvid folds its wing against its body at rest. The shell track on
// the small-creature rig opens it during a hop or strike.
function crow(j){
    const legs=[-9,6].map(x=>place(x,12,
        pen(line,3,'M0 0 -4 12 0 24 11 28 M0 24 -7 28 M0 24 4 29')+
        pen('#77798e',1,'M-3 13 1 23 8 26'))).join('');
    const wing=ink('#202438','M9 -9Q-14 -24 -34 -8L-62 21 -49 18 -53 24 -39 20 -41 24Q7 16 9 -9Z')+
        path('#454d69','M3 -6Q-15 -18 -33 -4L-47 10 -28 0 -32 5 -17 0 -21 5 -9 2Z')+
        pen('#818fa9',1.8,'M-4 -9Q-20 -13 -30 -5 M-33 5 -46 15 M-26 7 -39 17 M-17 8 -29 16');
    return j('body',0,0,legs+
        ink('#16172a','M-18 -9 -63 15 -59 21 -64 25 -15 12Q24 35 27 -14L13 -23Z')+
        path('#343852','M-17 0L20 -19Q24 13 1 16Z')+
        j('head',20,-19,ink('#1c2034','M-18 7Q-12 -20 9 -15L18 -8 16 4 4 12 1 20 -5 16 -10 19Z')+
            path('#535976','M-11 -5Q-4 -17 10 -11L14 -8 4 -9Z')+
            ink('#51556a','M12 -7Q32 -8 37 2L15 4Z')+pen(line,1.3,'M16 0 34 1')+
            dot(gold,6,-5,3.8)+dot(line,7,-5,2.4)+dot(shine,6,-6,1))+
        j('shell',3,-3,wing));
}
