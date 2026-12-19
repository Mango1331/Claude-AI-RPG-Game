import {fill,ink,dot,pen,place,group,glint,night,sun,gold,shard} from './cast-palette.js';
import {anatomy,publicCostume} from './cast-types.js';

// Mineral shadows, a middle colour, lit planes and a point of contrast.
// Only palette indices and literal shapes may enter markup.
const stones=[
    '352536 864931 d48747 ffd993', '21314b 3f627f 83c3d6 edfbf4',
    '251d39 473667 916ecd ffbbeb', '322336 78332c d84c2a ffd471',
    '152d36 266054 73b761 e3f992', '1d283d 2b6477 39c7bb b3fff1',
    '282037 49364a 936575 ffd593', '242334 443e50 676680 a9c9ed',
    '34334c 85809b dbd5ca fffce3', '282443 5143a3 66a2fa e5feff'
].map(s=>s.split(' ').map(v=>'#'+v));
export const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
export function livery(f,type){
    const text=String(publicCostume(f)||'').toLowerCase();
    const boss=f.grade==='boss',elite=f.grade==='elite';
    const cold=/snow|ice |icy|frost|rime|white|mirror|silver|arctic|glacier/.test(text);
    const fire=/ember|cinder|furnace|coal|kiln|slag|flame|fire|lava/.test(text);
    const leaf=/leaf|bark|graft|bough|moss|herb|reed|hedge|canopy|thorn|grain|wood/.test(text);
    const sea=/brine|water|spray|river|pond|fjord|tide|surge|teal|glass|reef|weir|ford/.test(text);
    const dark=/black|charcoal|ink |midnight|shade|cave|vault|panther|slate|crypt/.test(text);
    const violet=/quill|crystal|prism|velvet|indigo|amethyst/.test(text);
    let seed=0;
    for(const c of text.replace(/ [a-z]$/,'').replace(/s$/,''))seed=(seed*31+c.charCodeAt(0))>>>0;
    const hue=cold?(/white|snow/.test(text)?8:1):fire?3:leaf?4:sea?5:dark?7:violet?2:
        /storm|lens|gale/.test(text)?9:/fox|bear|boar|horse|rat|lion|deer|stag|ram|goat|dog|hound|hare|copper|honey/.test(text)?0:
        type==='crow'?7:[0,1,6,7,5][seed%5];
    const c=stones[hue],accent=boss?(fire?'#65f7ff':cold?'#ffd483':'#ff7169'):elite?'#ffcd57':c[3];
    return {boss,elite,text,c,seed,accent,cold,leaf,fire,sea,violet};
}
export function jewel(x,y,a,k=1){
    return group('translate('+x+' '+y+') scale('+k+')',ink(night,'M0 -10 8 -1 0 11 -8 -1Z')+
        fill(a,'M0 -8 6 -1 0 8 -6 -1Z')+fill(sun,'M0 -8 0 1 -5 -1Z'));
}
export function thorn(c,x,y,a=0,k=1){
    return group('translate('+x+' '+y+') rotate('+a+') scale('+k+')',
        ink(c[0],'M-8 1Q-7 -16 -18 -33Q0 -24 7 -3L1 4Z')+
        fill(c[2],'M-6 0Q-7 -16 -15 -29L-1 -11 1 -2Z')+pen(c[3],'M-12 -24 -2 -12 3 -6'));
}
export function eye(a,x,y,r=4){
    return dot(night,x,y,r+1.6)+dot(a,x,y,r)+dot(night,x+.8,y,r*.54)+dot(sun,x-.9,y-1,r*.37);
}
const brass=['#452639','#995332','#eca940','#fff4ba'];
const pearl=['#28375a','#3e8b99','#8de7df','#f2ffe2'];
const mark=(a)=>pen(a,'M-4 -1 0 -7 4 -1 0 8Z M-7 0H7',1.5);

// The crest, mantle or halo is part of the silhouette. No status icons.
// Fixed named encounters are distinguishable by PUBLIC species + booked
// grade alone, even before a particular name is known.
export function mantle(j,type,v){
    const {boss,elite,accent:a,c,leaf,fire,cold,text}=v, family=anatomy(type);
    const crystal=(x,y,r,k)=>shard([c[0],a,c[3]],x,y,r,k);
    if(!boss&&!elite)return '';
    if(elite)return j('crest',0,0,
        (family==='tide'||family==='wing'?many(3,i=>thorn(pearl,-10+i*10,3,-48+i*14,.9-i*.14)):
        family==='coil'||family==='swarm'?thorn(brass,-4,1,-29,1.08)+thorn(brass,6,1,24,.92):
        ink(brass[0],'M-24 5 -34 -20 -10 -10 -4 -28 4 -14 22 -21 16 6 -2 17Z')+
        fill(brass[1],'M-21 2 -29 -15 -9 -6 -4 -22 3 -7 18 -17 13 3 -4 13Z')+
        pen(gold,'M-31 -17 -11 -4 -5 -24 3 -9 19 -18 M-19 2 -3 10 12 1',2))+
        jewel(-3,0,a,.8)+pen('#fff4d2','M-16 5 -22 17M-9 7 -14 21',2));
    const flame=fire||/shaman|imp/.test(type);
    const canopy=leaf||/deer|walker|goat/.test(type);
    const deep=['tide','coil'].includes(family)||/brine/.test(text);
    const choir=/bell|choir|echo/.test(text);
    const spectral=['wisp','lord','ghoul','ghast','bones','skeleton','gravekeeper','unknown'].includes(type);
    const spread=family==='wing'||family==='hybrid';
    let crown;
    if(spectral && (canopy||flame||deep)){
        // The orchard, foundry and drowned shrine retain their own silhouette.
        crown=many(5,i=>group('rotate('+((i-2)*32)+')',deep?
            ink(pearl[1],'M0 -53Q-20 -19 0 -18Q18 -21 0 -53Z')+dot(sun,-2,-29,3):
            canopy?ink(c[1],'M0 -18Q-19 -34 3 -56L10 -39Z')+pen(c[3],'M0 -20 2 -49 M1 -34 -4 -39'):
            crystal(0,-16,0,1.08)))+pen(a,'M-27 4A27 27 0 1 1 27 4',2);
    }else if(choir || spectral || deep && type==='ray'){
        const count=choir?9:7;
        crown=many(count,i=>group('rotate('+(i-(count-1)/2)*160/(count-1)+')',
            pen(gold,'M0 -19V-36')+ (choir?
                ink('#a65a36','M-7 -27 -4 -38 0 -42 4 -38 7 -27Z')+pen(gold,'M-6 -29H6 M0 -38V-33',2)+dot(a,0,-25,2.4):
                jewel(0,-38,a,.62)+dot(sun,0,-48,1.6))))+
            pen(gold,'M-27 4A27 27 0 1 1 27 4',2.4)+pen(a,'M-21 0A21 21 0 1 1 21 0');
    }else if(canopy){
        crown=many(2,i=>group('scale('+(i?-1:1)+' 1)',ink('#644038','M1 1 -19 -15 -34 -14 -47 -26 -30 -21 -33 -46 -23 -25 -15 -32 -19 -53 -10 -38 -3 -48 -10 -23 -17 -19 4 -7Z')+
            pen(gold,'M1 -4 -23 -21 -31 -37 M-18 -21 -11 -31 -16 -45',2)+crystal(-33,-23,-45,.48)+dot(a,-12,-35,3)));
    }else if(flame||cold||type==='beetle'||type==='queen'){
        crown=many(7,i=>crystal(-24+i*8,3,(i-3)*19,1.55-Math.abs(i-3)*.26))+
            pen(gold,'M-27 -12 -15 -6 0 -17 15 -6 27 -12',3);
    }else if(family==='swarm'||family==='shell'){
        crown=many(5,i=>group('rotate('+((i-2)*33)+')',
            thorn(c,0,-12,(i-2)*9,1.15)+jewel(1,-16,a,.64)));
    }else if(type==='lion'||type==='bear'||type==='lynx'){
        crown=many(9,i=>group('rotate('+((i-4)*22)+')',
            ink(c[0],'M0 5 -10 -23 2 -47 9 -14Z')+fill(i%2?a:gold,'M0 -6 -5 -22 2 -39Z')));
    }else if(spread||deep){
        crown=many(5,i=>group('rotate('+(-54+i*27)+')',ink(c[0],'M-6 -3 -9 -31 0 -58 8 -24 4 0Z')+
            fill(c[2],'M-4 -5 -6 -32 0 -54 1 -24Z')+pen(a,'M0 -8V-45 M-4 -20 0 -15 5 -22')));
    }else{
        crown=thorn(brass,-6,0,-36,1.6)+thorn(brass,7,0,45,1.48)+thorn(c,-12,5,-69,1.32)+
            ink(brass[1],'M-16 8 -23 -13 -10 -7 1 -34 12 -9 21 -16 14 8 0 18Z')+
            pen(gold,'M-19 -9 -9 -4 1 -29 11 -3 20 -13 M-12 5 0 14 10 4',2);
    }
    return j('crest',0,0,crown+ink('#361d33','M-23 -4 0 -13 21 -5 14 7 0 13 -15 7Z')+
        pen(gold,'M-21 -3 0 -12 18 -4 M-16 4 0 13 13 6',2)+jewel(0,0,a,1.15)+glint(-3,-4)+
        place(-16,9,mark(a))+place(14,9,mark(a)));
}
