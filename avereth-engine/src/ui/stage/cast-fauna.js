import {ink,fill,pen,dot,group,place,night,gold,sun,bone,glint} from './cast-palette.js';
import {eye,thorn,jewel,many,mantle} from './cast-mantle.js';
import {anatomy} from './cast-types.js';
const at=(x,y,k,art)=>group('translate('+x+' '+y+') scale('+k+')',art);
const is=(type,words)=>words.split(' ').includes(type);
const mirror=art=>group('scale(-1 1)',art);

function limbs(j,c,front,far,hoof,heavy){
    const [d,m,h,l]=c;
    const k=front?(far?'farArm':'arm'):(far?'farHip':'hip');
    const toe=j(front?(far?'farHand':'hand'):(far?'farFoot':'foot'),0,31,
        hoof?ink('#251e32','M-6 -3 4 -4 12 9 10 14 -6 14Z')+pen(bone,'M-5 1 4 0 7 6'):
        ink(d,'M-8 -3Q0 -7 6 1L15 5 18 13 -9 13Z')+fill(m,'M-6 2 6 2 12 8 -6 8Z')+
        fill(bone,'M7 6 14 12 9 12Z M13 6 20 12 15 12Z'));
    const shin=j(front?(far?'farElbow':'elbow'):(far?'farKnee':'knee'),0,31,
        group('scale('+(heavy?1.38:hoof?.75:1)+' 1)',ink(d,'M-9 -5 3 -8 9 -3 6 30 0 35 -6 31Z')+
            fill(m,'M-6 1 6 -4 3 28 0 31 -4 19Z')+fill(h,'M-5 -3 5 -5 2 11 -3 15Z'))+toe);
    const leg=j(k,front?0:far?-28:-35,front?0:3,
        group('scale('+(heavy?1.4:hoof?.87:1)+' 1)',ink(d,'M-14 -7Q-8 -19 13 -11L17 2 9 33 -7 35 -14 14Z')+
            fill(m,'M-10 -8 9 -10 12 3 3 30 -9 13Z')+fill(h,'M-11 -7Q-4 -14 6 -10L10 -3 1 9 -3 3 -8 12Z'))+shin);
    const art=front?j(far?'farScapula':'scapula',far?35:29,-3,leg):leg;
    return far?'<g opacity=".79">'+art+'</g>':art;
}
function fan(c,a,membrane,far=false){
    const [d,m,h,l]=c;
    if(membrane)return ink(d,'M5 6 -16 -37 -55 -78 -93 -61 -117 -28Q-85 -43 -75 -12Q-53 -26 -45 -3Q-24 -14 5 6Z')+
        fill(m,'M-5 -3 -20 -35 -54 -71 -89 -58 -109 -34Q-83 -43 -74 -20L-57 -63 -46 -10 -37 -42Z')+
        pen(h,'M1 1 -21 -34 -53 -74 -89 -59 -111 -34 M-74 -17 -53 -73 -44 -8 M-53 -73 -23 -9',3)+
        thorn(c,-52,-68,12,.54)+pen(a,'M-91 -56 -57 -67 -28 -39');
    return many(6,i=>group('rotate('+(-33+i*11)+') scale('+(1-.046*i)+')',
        ink(d,'M0 5Q-59 13 -114 -29L-63 -33 -14 -16Z')+
        fill(i%2?h:m,'M-19 -5 -106 -28 -65 -30 -19 -15Z')+pen(l,'M-84 -23 -54 -18',2)))+
        ink(m,'M6 4Q-4 -52 -57 -59L-47 -48 -76 -44 -60 -36 -81 -28 -57 -19 -67 -12 -36 -9 -41 -4Z')+
        fill(h,'M0 -3Q-7 -40 -46 -54L-30 -35 -57 -41 -43 -27 -59 -27 -32 -16 -35 -11Z')+
        pen(far?m:a,'M-44 -52 -25 -33 -46 -37 -30 -21 -47 -24 -20 -12',2);
}
function face(j,t,v){
    const {c,accent:a,boss,text}=v,[d,m,h,l]=c;
    const bird=is(t,'bird crow owl griffin'),horn=is(t,'deer goat ram ox walker'),cat=is(t,'lion lynx');
    const round=is(t,'rat beaver bear otter toad hare')||cat;
    const length=is(t,'croc pike')?51:round?19:is(t,'fox horse dragon')?39:31;
    const tusk=t==='boar'||t==='rhino',voice=t==='dragon'||t==='croc'||t==='serpent';
    const ear=t==='hare'?ink(m,'M-10 -7Q-44 -62 -23 -67Q-11 -70 -3 -11Z')+fill('#f5b69d','M-10 -20 -25 -60 -16 -53Z'):
        is(t,'rat beaver bear')?dot(d,-9,-14,11)+dot(h,-9,-14,8)+dot('#ce8276',-8,-13,5):
        t==='dog'?ink(d,'M-16 -9Q-14 -22 2 -12L-7 12 -14 9Z'):
        ink(m,'M-13 0 -21 -27 -7 -19 2 -6Z')+fill(l,'M-14 -8 -18 -21 -6 -11Z');
    const brow=t==='ram'?ink('#b67746','M3 -9C-8 -49 -44 -15 -25 6Q-13 16 -9 2Q-22 8 -20 -9Q-16 -19 -4 -4Z')+
        pen(bone,'M0 -10C-18 -43 -46 8 -13 6 M-26 -13 -18 -9 M-20 -20 -15 -14 M-28 -4 -22 -3',2):
        t==='goat'||t==='ox'?thorn([d,m,bone,sun],-4,-10,t==='ox'?-45:4,1.15):
        horn||/antler/.test(text)?ink('#8f5c40','M-7 -5 -15 -31 -32 -36 -40 -55 -28 -41 -17 -39 -25 -64 -13 -50 -9 -65 -6 -42 1 -46 9 -65 7 -39 -6 -29 0 -8Z')+
        pen(bone,'M-5 -12 -12 -33 -18 -53 M-12 -33 3 -44 6 -53 M-14 -35 -30 -39 -37 -49',2):
        tusk&&t==='rhino'?thorn([d,m,bone,sun],25,-6,57,1.2):
        t==='dragon'||t==='griffin'?thorn(c,-9,-12,-35,.92)+thorn(c,-5,-11,-7,.67):'';
    const beak=t==='owl'?ink(gold,'M3 2 15 4 8 15Z'):
        ink(gold,'M10 -6Q44 -4 34 15Q29 5 18 7L10 9Z')+fill(sun,'M15 -4Q32 -3 34 5L24 1 13 3Z');
    const mask=t==='owl'?ink(l,'M-16 -7Q-8 -15 5 -6Q17 -16 22 -6Q24 8 7 14Q-9 12 -16 -7Z')+
        eye(gold,-4,-1,6)+eye(gold,14,-1,6):
        fill(d,'M-4 -10 16 -6 11 1 3 2Z')+eye(boss?a:gold,8,-4,round?4:3)+pen(l,'M-3 -10 13 -7');
    const jaw=j('jaw',8,6,ink(d,'M-9 -2H'+(length-9)+'l-1 6 -6 5H-7Z')+
        (voice?fill(bone,'M6 3 8 -4 11 3 16 0 19 -5 21 3Z'):'')+
        (t==='boar'?ink(sun,'M10 4Q28 -2 29 -19Q32 6 13 10Z'):''));
    const snout=group('scale('+length/32+' 1)',
        ink(m,'M-3 -11L13 -12 20 -6 32 -4 33 4 22 9 -3 9Z')+
        fill(h,'M7 -10 24 -4 31 -2 17 2 11 6 -1 3Z')+fill(l,'M6 5 22 0 29 3 15 8 1 8Z')+
        (t==='boar'?ink('#bf7257','M27 -6 34 -5 34 4 28 6Z')+dot(d,31,0,1.6):
        voice?fill(bone,'M14 6 16 11 18 6 25 4 28 10 30 3Z'):ink(night,'M25 -3 33 -5 32 2 29 3Z')));
    const mane=t==='lion'||t==='dragon'||t==='lynx'||t==='griffin';
    return (mane?ink(d,'M3 -14 -28 -30 -24 -15 -40 -12 -27 -1 -43 13 -26 11 -24 28 -12 22 -7 37 10 11Z')+
        fill(h,'M-22 -24 -13 -11 -31 -10 -19 -1 -31 9 -18 6 -18 20 -8 12Z'):'')+
        (!bird?jaw:'')+ink(m,'M-18 -4Q-13 -23 7 -17L17 -10 16 7 -4 17 -16 9 -22 10Z')+
        fill(h,'M-17 0 -9 -15 6 -15 14 -8 -7 4 -11 0Z')+fill(l,'M-15 1 -4 5 3 3 0 10 -6 16Z')+
        (!bird?snout:'')+
        (bird||voice||t==='toad'||t==='rhino'?'':j('ear',-5,-8,ear))+
        (bird?j('jaw',0,0,beak):'')+mask+brow+
        (cat||t==='rat'?pen(sun,'M13 5 -8 3 M14 6 -7 12 M15 7 0 16',.85):'')+
        (v.elite||boss?pen('#ff9579','M4 -13 0 -5 -4 1 M0 -13 -5 -6',2):'');
}
function quad(j,t,v){
    const {c,accent:a,text,boss,elite}=v,[d,m,h,l]=c;
    const hoof=anatomy(t)==='herd'||t==='walker',hybrid=anatomy(t)==='hybrid';
    const heavy=is(t,'bear boar rhino ox turtle armadillo walker');
    const scale=({rat:.57,hare:.68,beaver:.7,otter:.73,fox:.82,dog:.86,goat:.88,toad:.76,lynx:.9})[t]||1;
    const tall=is(t,'horse deer doe ox griffin dragon walker goat');
    const shell=is(t,'armadillo turtle walker'),low=t==='croc'||t==='toad';
    const tail=t==='beaver'?ink(d,'M0 -7Q-83 4 -62 35Q-51 49 1 5Z')+pen(h,'M-49 14 -33 29 M-34 7 -20 20 M-60 25 -21 8 M-53 34 -20 15'):
        t==='horse'||t==='fox'||t==='dog'?ink(d,'M4 -9C-24 -17 -16 29 -56 32L-44 36 -52 47Q-18 50 -11 31L-8 39Z')+
        fill(h,'M0 -6Q-13 30 -43 34L-25 34 -35 40Q-11 38 0 -6Z')+fill(l,'M-55 32 -38 29 -36 38 -26 39 -48 45 -44 36Z'):
        is(t,'otter dragon croc')?ink(m,'M0 -14Q-31 13 -65 0Q-40 27 3 12Z')+pen(h,'M-52 7 -27 9 -3 -5',4):
        t==='toad'||shell?'':is(t,'bear deer doe hare goat ram rhino boar')?ink(l,'M2 -7 -12 -14 -19 -3 -9 11 2 6Z'):
        pen(d,'M0 0C-37 16 -59 5 -51 -22S-34 -34 -44 -53',8)+pen(t==='rat'?'#d9927d':h,'M0 0C-37 16 -59 5 -51 -22S-34 -34 -44 -53',4);
    const hide=ink(d,heavy?'M-52 -9Q-41 -50 -15 -45L22 -51 44 -34 55 -9 46 19 24 30 -16 23 -43 19Z':
        'M-48 -6Q-42 -32 -11 -24L18 -27 44 -18 50 0 36 20 24 23 -5 12 -32 18 -48 11Z')+
        fill(m,'M-46 -7Q-39 -25 -11 -22L27 -26 43 -13 38 9 23 19 3 11 -19 6 -40 13Z')+
        fill(h,heavy?'M-47 -12 -31 -37 1 -40 18 -48 40 -27 6 -17 -25 -22Z':'M-43 -11Q-30 -30 11 -22L31 -24 7 -14 -29 -16Z')+
        fill(l,'M-35 3 -22 5 -9 2 10 8 32 5 41 16 22 20 -4 10 -23 10Z');
    const markings=many(4,i=>place(i*10-26,-15+(v.seed>>i)%4,
        /leopard|doe|fawn|lynx|fox/.test(text)?dot(d,2,2,4)+dot(l,3,1,1.3):
        fill(i%2?d:h,'M0 0 9 -4 5 3 3 12Z')));
    const armor=shell||t==='rhino'||/plate/.test(text)?
        many(5,i=>place(i*17-38,Math.abs(i-2)*6-36,ink(d,'M-14 -7 -7 -17 5 -19 13 3 8 26 -6 33 -13 9Z')+
            fill(m,'M-10 -7 -4 -16 4 -16 11 1 -1 21Z')+pen(l,'M-9 -5 -2 -14 5 -14 M-6 28 6 22 12 3',2)+
            (t==='walker'?thorn(c,0,-12,i*18-36,.82):jewel(1,1,a,.46)))):'';
    const neck=tall?ink(d,'M3 -12Q24 -68 43 -66L58 -45 43 2 24 13Z')+
        fill(m,'M14 -14 37 -60 49 -52 33 -9Z')+fill(l,'M49 -49 48 -22 34 -3 39 -34Z')+
        (t==='horse'?ink(d,'M36 -65 9 -56 18 -53 -2 -31 8 -31 -7 -15 12 -17Z')+pen(h,'M27 -55 14 -40 26 -48 9 -25',2):''):'';
    const wing=hybrid?j('wing',2,-17,group('scale(.8)',fan(c,a,t==='dragon'))):'';
    const head=j('head',tall?43:42,tall?-62:low?-6:heavy?-19:-16,group('scale('+(heavy?1.26:1)+')',face(j,t,v)));
    const leg=(front,far)=>limbs(j,c,front,far,hoof,heavy);
    const cape=(elite||boss)&&!shell&&!low&&!is(t,'fox lynx otter dog rat hare beaver')?ink('#50253a','M-33 -24 12 -34 19 5 -4 32 -12 23 -25 28Z')+
        fill('#a03d41','M-28 -21 10 -30 9 4 -5 25 -13 16 -21 22Z')+pen(gold,'M-26 -21 -19 18 -11 13 -4 21 9 3',2)+jewel(-8,-2,a):'';
    const collar=(elite||boss)&&!cape?pen(a,'M11 -24Q10 -3 27 18',4)+jewel(21,8,a,.7):'';
    const body=j('root',0,0,j('body',0,0,j('tail',-39,-7,tail)+leg(false,true)+leg(true,true)+hide+markings+armor+neck+
        leg(false,false)+leg(true,false)+cape+collar+wing+head+place(-10,shell?-49:heavy?-39:-24,group('scale('+(scale<.86?.64:.91)+')',mantle(j,t,v)))));
    return group('translate(80 192) scale('+scale+' '+scale*(low?.63:t==='rat'?.88:t==='horse'?1.09:1)+') translate(-80 -192)',body);
}

function flier(j,t,v){
    const {c,accent:a,boss,elite}=v,[d,m,h,l]=c;
    const insect=t==='moth'||t==='wasp',bat=t==='bat';
    const feather=t==='moth'?ink(d,'M0 0C-19 -73 -78 -92 -80 -70Q-87 -41 -54 -14C-88 21 -34 52 0 0Z')+
        fill(m,'M-7 -4Q-23 -61 -73 -74L-75 -48 -45 -12Q-69 19 -41 22Z')+
        pen(a,'M-65 -69Q-73 -43 -32 -11Q-53 9 -41 20 M-3 -1 -48 -33',3)+
        dot(d,-42,-37,14)+eye(a,-42,-37,8)+eye(a,-31,6,5):
        t==='wasp'?ink('#b3e1ed','M0 0C-23 -70 -94 -84 -72 -39Q-57 -12 0 0Z')+pen(m,'M-70 -55 -8 -4 -46 -44 -62 -40'):
        fan(c,a,bat);
    const body=ink(d,'M-34 -2Q-22 -31 0 -25L23 -21 35 1 18 23 -10 19Z')+
        fill(m,'M-26 -5 -8 -23 23 -18 28 -3 4 14 -16 9Z')+fill(l,'M-6 8 12 6 31 -6 25 8 13 19 -4 15Z');
    const claws=pen(night,'M-7 13 -14 28 -6 36 3 33 M9 17 4 28 12 34 19 31',5)+
        pen(gold,'M-7 15 -14 28 -6 35 3 33 M9 17 4 28 12 34 19 31',2);
    const head=insect?ink(m,'M-10 -7Q0 -20 12 -9L16 3 3 14 -9 6Z')+
        pen(a,'M3 -6Q-9 -29 -15 -24 M9 -5Q15 -29 25 -22',2)+eye(a,7,-1,6):face(j,t,v);
    const tail=insect?ink(d,'M-5 -14 -40 -13 -59 7 -19 15 0 9Z')+pen(gold,'M-17 -10 -12 11 M-29 -11 -23 12 M-41 -7 -35 9',5):
        ink(m,'M1 -8 -59 3 -44 10 -61 19 -36 19 -47 26 1 8Z')+pen(l,'M-4 -1 -42 4 M-6 3 -42 15',2);
    return j('root',0,0,j('body',0,0,
        j('farWing',9,-10,group('rotate(44) scale(.71)',feather))+
        j('tail',-17,1,tail)+j('talon',0,0,claws)+body+j('head',23,-17,head)+
        j('wing',0,-9,group('scale(.79)',feather))+
        place(0,-14,mantle(j,t,v))+(boss||elite?jewel(15,9,a):'')));
}

function swarm(j,t,v){
    const {c,accent:a,boss,elite}=v,[d,m,h,l]=c;
    const claw=is(t,'crab crayfish scorpion'),long=t==='crawler'||t==='crayfish';
    const count=t==='ant'?3:t==='crawler'?6:4;
    function legs(far){
        return many(count,i=>{
            const x=38-i*76/(count-1),dir=x>0?1:-1;
            const key=(far?'rear':'leg')+i;
            return j(key,x,0,group('scale('+dir+' 1)',
                ink(d,'M-6 2 7 -16 21 -20 26 -15 20 -6 3 6Z')+
                fill(far?m:h,'M0 -3 13 -15 22 -17 17 -10Z')+
                j(key+'Tip',21,-13,ink(d,'M-6 -4 3 -8 12 20 12 41 18 55 9 51 3 26Z')+
                    fill(far?m:h,'M-3 -3 1 -4 9 21 9 39 5 26Z')+pen(l,'M2 1 7 19'))));
        });
    }
    const pincer=ink(d,'M-4 -9 24 -14Q32 -42 56 -32L42 -19 44 -15 62 -22Q59 7 29 1L0 6Z')+
        fill(h,'M-2 -6 29 -11 35 -25 49 -30 36 -20 38 -10 55 -14 46 -6 31 -4Z')+pen(l,'M31 -16 36 -26 45 -29',2);
    const sting=t==='scorpion'?j('tail',-34,-4,
        pen(d,'M0 0Q-48 -33 -14 -65',18)+pen(h,'M0 0Q-48 -33 -14 -65',10)+
        j('barb',-14,-65,ink(m,'M-6 9Q-2 -21 29 -17Q50 -17 44 14L33 -1 23 3 15 -6 4 9Z')+
            fill(a,'M8 -11Q35 -24 42 3L29 -8Z'))):
        j('tail',-25,-4,ink(d,'M13 14Q-18 25 -45 -6Q-45 -38 -3 -28L15 -7Z')+
            fill(m,'M-38 -7Q-40 -32 -8 -26L8 -10 -18 9Z')+pen(h,'M-32 -19Q-20 -28 -6 -20',4));
    const antenna=is(t,'ant crayfish crawler')?pen(l,'M45 -7Q53 -43 78 -36 M42 -9Q44 -43 67 -49',2)+dot(a,78,-36,2.4)+dot(a,67,-49,2.4):'';
    const carapace=t==='ant'?ink(d,'M-41 -10Q-36 -23 -17 -7Q13 -29 30 -9L32 10Q18 19 0 9L-32 6Z')+pen(h,'M-9 -6Q7 -18 18 -9',4):
        t==='crab'?ink(m,'M-54 -17 -43 -28 -33 -24 -22 -39 7 -33 28 -40 30 -30 46 -30 51 -9 36 16 -33 11Z')+pen(l,'M-41 -13 -14 -24 6 -19 37 -26',3):long?many(6,i=>place(-44+15*i,0,ink(m,'M-8 9 -10 -14 -4 -23 5 -19 11 5 3 17Z')+pen(l,'M-6 -13 -3 -19 4 -14'))):
        ink(d,'M-39 6 -51 -17 -31 -15 -33 -30 0 -35 29 -27 45 -9 39 9 15 18 -15 17Z')+
        fill(m,'M-34 2 -41 -13 -25 -10 -29 -25 1 -32 24 -24 40 -9 14 12Z')+
        fill(h,'M-29 -22 5 -28 26 -18 5 -10 -13 -14 -7 -8 -25 -10Z')+pen(l,'M-23 -22 0 -29 17 -23');
    const head=j('head',34,0,ink(m,'M-11 0Q-10 -25 13 -16L22 4 6 16 -9 9Z')+
        eye(a,13,-7,4)+eye(a,2,-9,4)+(t==='spider'?eye(a,0,-1,2)+eye(a,9,0,2):'')+
        j('jaw',12,6,ink(bone,'M-4 0 0 14 9 18 4 8 11 0 13 10 20 14 17 -2Z')));
    return j('root',0,0,j('body',0,0,legs(true)+sting+(claw?j('farClaw',20,-9,pincer):'')+carapace+
        legs(false)+antenna+head+(claw?j('claw',8,12,pincer):'')+place(1,-21,mantle(j,t,v))+
        (elite||boss?jewel(-21,-3,a,.7):'')));
}
function coil(j,t,v){
    const {c,accent:a,boss,elite}=v,[d,m,h,l]=c;
    const worm=t==='worm',eel=t==='eel';
    let top=j('head',0,0,worm?ink(d,'M-22 4 -20 -17 -6 -25 16 -20 29 -6 26 18 2 23 -18 16Z')+
        dot(night,11,0,18)+many(10,i=>group('translate(11 0) rotate('+i*36+')',fill(bone,'M-4 -18 0 -7 4 -18Z')))+
        dot(a,11,0,5):face(j,t,v));
    const hood=worm||eel?'':ink(d,'M0 -4Q-54 -26 -44 16Q-36 37 -9 41Q26 14 8 -4Z')+
        fill(m,'M-37 0Q-19 -9 -2 9L-8 31 -24 23Z')+jewel(-25,11,a,.85);
    top=hood+top+place(-7,-16,mantle(j,t,v));
    for(let i=4;i>=0;i--){
        const r=worm?18:eel?10:14;
        const segment=pen(d,'M0 0V-21',r*2)+pen(m,'M0 0V-21',r*2-4)+pen(h,'M-5 0V-21',6)+
            pen(l,'M-8 -15 -2 -12 7 -14',2)+(worm?thorn(c,-8,-8,-53,.42):'');
        top=j('coil'+i,0,i===0?0:-20,segment+(i===4?place(0,-20,top):top));
    }
    const base=ink(d,'M-10 -8C-87 -49 -102 6 -61 14Q-27 21 19 10L32 -3Z')+
        pen(m,'M-64 4Q-67 -24 -34 -8T16 2',13)+pen(h,'M-61 -5Q-51 -18 -27 -3',4);
    return j('root',0,0,j('body',0,0,j('tail',-16,0,base)+top));
}
function tide(j,t,v){
    const {c,accent:a}=v,[d,m,h,l]=c;
    const ray=t==='ray',seal=t==='seal';
    const fin=seal?'':t==='shark'?ink(m,'M-16 -5Q-11 -29 -14 -63Q6 -50 24 -5Z')+pen(l,'M-10 -58 13 -17',2):ray?ink(m,'M23 -5 -7 -32 -56 -83 -46 -32 -23 4Z')+
        fill(h,'M4 -9 -49 -68 -39 -37 -14 -2Z')+pen(l,'M-37 -45 -16 -18 -12 -24 M-23 -7 -33 -24',2):
        ink(d,'M-15 -4Q-12 -20 -33 -51Q-10 -44 12 3Z')+fill(h,'M-10 -5 -26 -43 4 -6Z');
    const tail=ray?pen(h,'M0 0Q-29 -38 -65 0',5):
        ink(d,'M6 -11 -15 -8 -40 -39 -30 0 -44 24 -12 6 7 10Z')+fill(h,'M0 -5 -19 -5 -36 -30 -24 1 -34 17 -10 2Z');
    const head=seal?face(j,'otter',v):eye(a,37,-7,4)+
        j('jaw',32,8,ink(d,'M0 -3 35 -4 23 7 1 10Z')+fill(sun,'M6 -5 10 2 14 -5 18 1 22 -6Z'))+
        (t==='narwhal'?ink(bone,'M44 -14 102 -30 49 -5Z')+pen(gold,'M56 -15 61 -10 M66 -18 70 -14'):'');
    return j('root',0,0,j('body',0,0,j('tail',-42,1,tail)+j('fin',2,-11,fin)+
        ink(d,'M-56 -8Q14 -53 66 -4L54 9Q19 37 -52 8Z')+
        fill(m,'M-50 -7Q17 -46 61 -5L18 11Z')+fill(l,'M-43 5 0 8 16 2 52 3Q10 32 -43 5Z')+
        pen(h,'M-27 -12Q-2 -24 28 -19',4)+j('head',seal?42:0,seal?-10:0,head)+
        j('oar',12,7,group('scale(.84 -.77)',fin))+place(-4,-18,mantle(j,t,v))));
}
function giant(j,t,v){
    const {c,accent:a}=v,[d,m,h,l]=c;
    const rock=ink(d,'M-19 9 -13 -16 6 -19 17 -5 13 15 -9 22Z')+
        fill(m,'M-16 7 -10 -14 7 -17 1 3 -7 17Z')+fill(h,'M-10 -13 7 -16 13 -6 1 1Z')+pen(l,'M-9 -12 4 -15');
    const limb=(k,x,y)=>j(k,x,y,rock+j(k+'End',0,34,rock+jewel(-2,3,a,.68)));
    return j('root',0,0,limb('hip',-25,24)+limb('farHip',25,24)+j('body',0,0,
        limb('farArm',48,-18)+at(0,-4,2.1,rock)+jewel(2,-4,a,1.3)+
        j('head',12,-49,rock+pen(a,'M-9 1 4 5 13 0',4))+limb('arm',-38,-21)+place(-10,-50,mantle(j,t,v))));
}
export function fauna(j,type,v){
    const family=anatomy(type);
    if(family==='veil'){
        const {c}=v;
        return j('root',0,0,j('body',0,0,
            j('cape',0,0,ink(c[0],'M0 64Q-61 27 -40 -32L-25 -14 -18 -49 5 -33 27 -59 47 -7 33 33 16 15Z')+
                fill(c[1],'M-1 48 -34 -14 -13 -3 -12 -36 2 -19 25 -42 32 -9 14 8Z')+
                pen(c[2],'M-4 34 -23 2 -7 9 10 -21 27 -29',3))+
            j('head',0,-2,jewel(0,0,c[3],1.7)+glint(-5,-6))+place(0,-29,mantle(j,type,v))));
    }
    const render={swarm,coil,wing:flier,tide,giant}[family]||quad;
    const k=v.boss?1.06:v.elite?1:.93;
    return at(80,194,k,place(-80,-194,render(j,type,v)));
}
