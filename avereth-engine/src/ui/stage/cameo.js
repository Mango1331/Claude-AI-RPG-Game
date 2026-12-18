// Dialogue close-up using exactly the stage resident's pigments and cut.
// Warm and cool reflections are illustration only, never persisted traits.
import {paintResident} from './rig-resident.js';
import {g,use,T,local,pop,cos,sin,samples,beat,layer,dot,oval,path,line,star,grad,rad,feather,gem} from './ink.js';
const plum='#29152b',ink='#301525',rim='#ffe5a7';
function eye(x,y,sign,size,shut,mood,look,nod,eyes,h){
    local(x,y,sign*.04,sign*size,1);
    const lift=mood===2?-.15:mood===1?.12:.04;
    local(0,-43-nod*10,lift);
    path('M-42 6Q-25 -14 11 -10L48 -1Q13 -2 0 -3Q-19 -3 -42 6Z',h[0],ink,2);
    path('M-32 1Q-9 -16 35 -5',null,'#b64434',2);pop();
    path('M-40 3Q-6 -38 40 -16Q12 -26 -6 -21Z','#9a4042');
    path('M-37 0Q-14 -38 34 -24',null,'#7f3339',1.8);
    const half=1-shut;
    local(0,(mood===1?-6:4)*shut,0,1,half);
    const almond='M-39 4Q-9 -31 36 -10Q23 19 5 18Q-19 20 -39 4Z';
    path(almond,grad(0,-23,0,20,'#955158','#fce0ca','#fff6e2'));
    g.save();g.clip(new Path2D(almond));
    local(-4+sign*look[0]*9,look[1]*6-2,0,1,1/(1-.96*shut));
    oval(0,0,18,21,grad(0,-18,0,19,...eyes),'#1a1725',2.7);
    for(let i=0;i<12;i++){
        const a=i/12*T;
        line([cos(a)*9,sin(a)*11,cos(a)*15,sin(a)*17],'#e1fab66b',1.2)
    }
    oval(0,-2,8,13,'#102634');dot(-sign*7,-7,4.4,'#ffffef');dot(sign*6,9,2.4,'#fdfed1');pop();
    g.restore();pop();
    const arc=shut*(mood===1?-13:12)-21*half,tip=-9*half;
    path('M-40 5Q-10 '+(arc*1.72)+' 31 '+(tip-4)+'L54 '+(tip-14)+'Q40 '+tip+' 35 '+(tip+7)+'Q1 '+(arc*.98)+' -40 5Z','#261326',ink,2);
    if(half>.34)path('M4 19Q29 13 40 -6 M26 10L32 10',null,'#62273a',2);
    line([35,tip,44,tip-15],ink,2.4);
    line([27,tip-3,33,tip-14],ink,1.9);
    dot(49,20,2.2,'#76293b');pop()
}
function base({skin, resident:r,hairColor:h}){
    const mask='M-130 -118C-176 -48 -146 -15 -151 31Q-148 102 -70 166Q-44 185 -27 177C37 165 114 101 134 7Q158 -122 50 -167Q-59 -204 -130 -118Z';
    path(mask,grad(-126,-111,68,149,skin[2],skin[0],skin[1],skin[0],skin[2]),ink,5);
    g.save();g.clip(new Path2D(mask));
    path('M-150 -73Q-105 -44 -64 -54L-112 -27Q-42 -37 1 -76Q9 -37 66 -1L73 -23Q88 37 116 40L154 40L153 -193H-162Z','#ac485079');
    path('M-147 47L-123 10L-146 13L-162 17L-161 74L-85 163Q-99 139 -147 47 M119 -27Q99 84 54 133L145 78L133 -47Z','#a8494d95');
    for(const x of [-124,63]){
        oval(x,47,63,38,rad(x,40,59,'#fa494795','#d03a4a00'));
        local(x,47,-.35);
        for(let i=0;i<4;i++)line([i*8-16,-7,i*8-20,5],'#fe86628a',2);
        pop()
    }
    for(const [x,y,z] of freckles)dot(x*178-128,38+sin(x*6)*8+y*21,1.1+z*.91,'#b95541bf');
    g.restore();

    path('M-60 12Q-57 43 -76 66L-51 76Q-37 70 -42 62L-52 60Z','#c6684c');
    line([-64,45,-76,66,-67,69],'#84313a',2.3);
    oval(-64,57,6,3,'#ffdea4');path('M-48 69Q-43 65 -38 69',null,'#89323e',2);
    if(r.beard)path('M-150 27L-116 92L-75 127L-30 143L45 103L113 18L146 7L97 126L83 118L50 166L25 170L-21 217L-77 198L-126 143Z',grad(0,68,0,180,h[1],h[2],h[0]),ink,4);
}
function face(mood,shut,speech,laugh,look,nod,{eyes,hairColor:h,resident:r}){
    eye(-102,6,-1,.78,shut,mood,look,nod,eyes,h);
    eye(18,8,1,1.08,shut,mood,look,nod,eyes,h);
    if(r.glasses){
        line([-63,6,-48,1,-29,6],ink,6);line([66,8,137,-10],ink,6);
        for(const x of [-103,19]){
            oval(x,10,x<0?40:48,42,'#71dce81f',ink,9);
            oval(x,10,x<0?40:48,42,null,rim,4);
            line([x-21,0,x-3,-19],'#fbffda84',5);
        }
    }
    const smile=mood===1?10+laugh*8:mood===2?-7:6;
    local(-47,110,-.02,1+.17*laugh,1);
    path('M-31 '+(-smile)+' Q-17 -8 -9 -6 Q-5 -4 1 -6 Q12 -10 36 '+(-smile)+' Q0 24 -31 '+(-smile)+'Z','#ab3549');
    const lip=speech*21+1;
    path('M-32 '+(-smile)+'Q-6 '+(smile*.7-lip*.32)+' 36 '+(-smile)+'Q-2 '+(lip*1.43+smile*.5)+' -32 '+(-smile)+'Z','#4c182e','#632437',2);
    if(speech>.18)path('M-24 '+(-smile*.65)+'Q-2 '+(smile*.35-lip*.27)+' 25 '+(-smile*.61)+'Q4 '+(smile*.55+lip*.22)+' -24 '+(-smile*.65)+'Z','#fff6da');
    oval(-1,11+speech*3,11,2.6,'#ffa17b');pop();
    star(64,39,9,'#ffde91',0,1.4);star(75,26,4,'#ffeeb1')
}
const freckles=samples(43,27);

function hair({resident:r,hairColor:h,cloth}){
    const color=grad(-36,-209,20,187,h[1],h[2],h[1],h[0]);
    // A broad fringe with a dark underside and overlapping swept locks.
    path('M-159 75C-189 5 -216 -128 -94 -193Q-39 -229 29 -211C149 -214 209 -110 160 38L132 92Q92 45 89 -36Q51 -40 3 -122C-43 -72 -60 -56 -148 -43Q-162 -13 -159 75Z',color,plum,5);
    path('M-192 -4C-204 -141 -90 -235 8 -206Q-74 -175 -106 -94L-80 -112Q-128 -77 -173 -79Z',h[2]);
    path('M-170 -44Q-42 -86 -13 -197C-50 -86 -76 -44 -117 -28Q-63 -32 -8 -106L-32 -30Q7 -58 8 -139Q16 -74 83 -29L58 -97Q84 -31 160 5Q154 -38 158 -81Q152 -204 -13 -211Z',color,h[0],3.3);
    path('M-184 -41Q-136 -124 -95 -126Q-30 -148 -22 -196Q-83 -113 -163 -104Z M-83 -87L-53 -117L-72 -86L-62 -88L-75 -76Z M27 -166Q60 -115 126 -99L123 -83L100 -89L110 -71Q47 -100 27 -166Z',h[3]);
    for(let i=0;i<5;i++){
        local(-9-i*6,-198,0,1+i*.012,1-i*.045);
        path('M0 0C-70 -9 -107 77 -166 93',null,i%2?h[3]:h[1],2);
        path('M41 -3Q128 23 173 132',null,i%2?h[3]:h[1],2);pop()
    }
    path('M-176 -102Q-91 -255 6 -219Q-33 -278 -95 -249Q-55 -255 -34 -222 M-162 -88Q-201 -10 -165 36 M-112 -34Q-64 -34 -44 -64',null,h[3],3);
    if(r.hair==='curls')for(let i=0;i<8;i++){
        const a=i*.39+.21;
        dot(cos(a)*155,-sin(a)*161-32,29+i%3*8,color,h[0],3);
    }
    if(['short','swept','curls'].includes(r.hair))return;
    local(111,-105,-.12,1,r.hair==='bun'?.53:1);
    path('M0 0C-58 178 161 209 -4 371C190 245 48 102 64 34Z',color,ink,4);
    path('M2 -8C-35 136 119 207 22 343C143 203 13 83 21 -10Z',h[2]);
    path('M-3 19C-28 132 102 201 37 332M-23 42Q-28 87 28 181',null,h[3],2.4);pop();
    local(132,-65);
    for(let i=0;i<5;i++){
        feather(0,0,-1.27+.25*i,108-i*6,27,cloth[1],'#f6c174',rim)
    }
    star(0,0,37,rim,.2);gem(0,0,17,cloth[3]);pop()
}

// Two transparent cels per active speaker. Only eyes, mouth, jewellery
// and pose are redrawn. Dropping the conversation releases both canvases.
export function cameo(canvas,speaker){
    const c=canvas.getContext('2d');
    const look=speaker?.resident&&paintResident(speaker.resident);
    const cel=fn=>layer(()=>{local(150,145,0,.49);fn(look);pop()},300,300);
    const mask=look&&cel(base),locks=look&&cel(hair);
    return (t,talk,mood)=>use(c,()=>{
        g.clearRect(0,0,canvas.width,canvas.height);
        local(canvas.width/2,canvas.height/2,0,canvas.width/520);
        dot(0,0,249,rad(-72,-92,407,'#fff3b3','#e59a50','#802e44','#1c1932'),'#ffdf95',8);
        g.beginPath();g.arc(0,0,245,0,T);g.clip();
        for(let i=0;i<16;i++){
            g.rotate(T/16);
            path('M0 50Q-78 162 0 254Q78 162 0 50Z','#46274344','#ffe9b284',3);
        }
        if(!look){
            dot(0,0,187,'#102937',rim,4);
            for(let i=-3;i<=3;i++){
                const v=28+(1-Math.abs(i)/4)*(45+talk*60*cos(i*2.7+t*11));
                oval(i*38,0,8,v,rim);
            }
            star(0,-132,30,rim,t*.42);star(0,132,30,rim,t*.42);pop();return;
        }
        const {cloth,skin,hairColor:h,resident:r}=look;
        const nod=beat(t,.08,.23,.27,.54),sway=sin(t*1.65);
        local(0,-8+sway*5,0,-1,1);
        if(r.hair==='bun'||r.hair==='tied')dot(136,-127,104,h[1],h[0],8);
        if(r.hair==='waves'||r.hair==='braid')oval(74,49,139,239,h[0]);
        path('M-108 113L-94 166Q-250 204 -285 331L248 326Q223 216 85 146L89 82Z',
            grad(0,0,0,259,skin[1],skin[2],skin[0]),ink,5);
        for(const sign of [-1,1]){
            local(0,0,0,sign,1);
            path('M-15 225Q97 182 121 124L275 201L301 314H-12Z',grad(65,218,162,100,...cloth),ink,6);
            path('M-11 236Q60 208 121 135L190 170',null,rim,7);pop();
        }
        gem(0,232,26,cloth[2]);
        local(sway*7,nod*12,(mood===2?.094:-.033)+sway*.03+nod*.065,r.cut==='broad'?1.13:1,1);
        g.drawImage(mask,-150/.49,-145/.49,300/.49,300/.49);
        const blink=beat(t%3.69,1.3,1.39,1.43,1.54);
        const gaze=[.15+.6*sin(t*1.89)+nod*.4,.26*cos(t*2.6)+nod];
        face(mood,blink,talk,mood===1?talk:0,gaze,nod,look);
        g.drawImage(locks,-150/.49,-145/.49,300/.49,300/.49);
        local(127,36,.12*sin(t*3)-nod*.19);
        dot(0,0,10,rim);
        if(r.cut==='fitted'||r.emblem===1){
            line([0,8,0,44],rim,5);gem(0,60,17,cloth[2]);
        }
        pop();pop();pop();pop();
    });
}
