// Neris is a fictional portrait study. Movement follows the phrasing of three fixed lines.
import {S,$,head,choices,button,action,stones,stoneNames,jewels,note} from './controls.js';
import {g,W,H,T,local,pop,cos,sin,samples,random,beat,clamp,layer,alpha,light,dot,oval,box,path,line,star,text,grad,rad,glow,vignette,motes,images,cover,grain,brass,feather,gem} from './ink.js';
import {flutter} from './motif.js';
const lines=[
    {mood:'Vertraut',words:['„Als Kind dachte ich,','die Sterne wären Löcher','im Mantel der Nacht.“'],freq:330},
    {mood:'Heiter',words:['„Mein Falter? Der hat','mehr von der Welt','gesehen als ich!“'],freq:392},
    {mood:'Besorgt',words:['„Hörst du das auch?','So still ist es hier','sonst nie.“'],freq:246.94}
];
const cloaks=['Gildenrock','Seidenmantel'],sun=['Abend','Blaue Stunde'];
const sparks=samples(112,29),skies=[];
const plum='#29152b',ink='#301525',rim='#ffe5a7';
function windowLight(cold){
    g.filter='blur(8px)';cover(images.guild,-45,-45,1530,990);g.filter='none';
    box(0,0,W,H,grad(0,0,W,0,'#100d21d6','#27152d9f',cold?'#19195ddb':'#401936ab'));
    const rng=random(129),gold=cold?'#c2fff8':'#ffce87';
    for(let i=0;i<60;i++){
        const x=rng()*W,y=rng()*H,r=rng()*28;
        dot(x,y,r,cold?'#7dbfff21':'#ffc45c23',gold+'40');glow(x,y,r*3,cold?'#6798f8':'#ffa756',.31)
    }
    const a=grad(670,0,1190,570,...brass);
    local(948,324);
    dot(0,0,383,rad(-76,-60,485,...(cold?['#deefff','#74aacf','#433979','#161830']:['#fff1c0','#ffb46c','#8d3643','#3c1833'])),a,9);
    for(let i=0;i<24;i++){
        local(0,0,T*i/24);
        path('M0 -123Q-80 -245 0 -368Q80 -245 0 -123Z',i%2?'#20365c70':'#f9e4aa27','#241831',4);
        path('M0 -147Q-60 -245 0 -353Q60 -245 0 -147Z',null,gold,2);
        path('M0 -236L-17 -287L0 -326L17 -287Z',i%2?gold:'#572843','#381c39',2);
        line([0,-328,0,-417],gold,1.8);
        star(0,-401,i%3===0?19:8,gold,0,1.3);
        pop()
    }
    for(const r of [161,277,283,371,389,401,435])dot(0,0,r,null,gold,r===283?4:1.6);
    pop();
    for(const x of [423,1366]){
        for(let i=0;i<3;i++){
            const l=x+i*37,y=95+i*67+(x>710?245:0);
            line([l,0,l,y],gold,1.7);gem(l,y,7+i*2,gold);
            glow(l,y,66,gold,.42)
        }
    }
    box(0,0,800,H,grad(0,0,740,0,'#130f21e8','#100d20a7','#10091b00'));grain(565,2)
}
function eye(x,y,sign,size,shut,mood,look,nod){
    local(x,y,sign*.04,sign*size,1);
    const lift=mood===2?-.15:mood===1?.12:.04;
    local(0,-43-nod*10,lift);
    path('M-42 6Q-25 -14 11 -10L48 -1Q13 -2 0 -3Q-19 -3 -42 6Z','#522034',ink,2);
    path('M-32 1Q-9 -16 35 -5',null,'#b64434',2);pop();
    path('M-40 3Q-6 -38 40 -16Q12 -26 -6 -21Z','#9a4042');
    path('M-37 0Q-14 -38 34 -24',null,'#7f3339',1.8);
    const half=1-shut;
    local(0,(mood===1?-6:4)*shut,0,1,half);
    const almond='M-39 4Q-9 -31 36 -10Q23 19 5 18Q-19 20 -39 4Z';
    path(almond,grad(0,-23,0,20,'#955158','#fce0ca','#fff6e2'));
    g.save();g.clip(new Path2D(almond));
    local(-4+sign*look[0]*9,look[1]*6-2,0,1,1/(1-.96*shut));
    oval(0,0,18,21,grad(0,-18,0,19,'#13222c','#206469','#91fff3'),'#1a1725',2.7);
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
function face(mood,shut,speech,laugh,look,nod){
    const mask='M-130 -118C-176 -48 -146 -15 -151 31Q-148 102 -70 166Q-44 185 -27 177C37 165 114 101 134 7Q158 -122 50 -167Q-59 -204 -130 -118Z';
    path(mask,grad(-126,-111,68,149,'#af5a51','#fbba78','#ffd097','#e99769','#b64449'),ink,5);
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
    eye(-102,6,-1,.78,shut,mood,look,nod);
    eye(18,8,1,1.08,shut,mood,look,nod);
    path('M-60 12Q-57 43 -76 66L-51 76Q-37 70 -42 62L-52 60Z','#c6684c');
    line([-64,45,-76,66,-67,69],'#84313a',2.3);
    oval(-64,57,6,3,'#ffdea4');path('M-48 69Q-43 65 -38 69',null,'#89323e',2);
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

function hair(t,j){
    const color=grad(-36,-209,20,187,'#67203c','#dc463b','#8b2538','#321832');
    // A broad fringe with a dark underside and overlapping swept locks.
    path('M-159 75C-189 5 -216 -128 -94 -193Q-39 -229 29 -211C149 -214 209 -110 160 38L132 92Q92 45 89 -36Q51 -40 3 -122C-43 -72 -60 -56 -148 -43Q-162 -13 -159 75Z',color,plum,5);
    path('M-192 -4C-204 -141 -90 -235 8 -206Q-74 -175 -106 -94L-80 -112Q-128 -77 -173 -79Z','#ed5b38');
    path('M-170 -44Q-42 -86 -13 -197C-50 -86 -76 -44 -117 -28Q-63 -32 -8 -106L-32 -30Q7 -58 8 -139Q16 -74 83 -29L58 -97Q84 -31 160 5Q154 -38 158 -81Q152 -204 -13 -211Z',color,'#4e1930',3.3);
    path('M-184 -41Q-136 -124 -95 -126Q-30 -148 -22 -196Q-83 -113 -163 -104Z M-83 -87L-53 -117L-72 -86L-62 -88L-75 -76Z M27 -166Q60 -115 126 -99L123 -83L100 -89L110 -71Q47 -100 27 -166Z','#ff8a4d');
    for(let i=0;i<5;i++){
        local(-9-i*6,-198,0,1+i*.012,1-i*.045);
        path('M0 0C-70 -9 -107 77 -166 93',null,i%2?'#ff965b':'#9e3037',2);
        path('M41 -3Q128 23 173 132',null,i%2?'#ff9956':'#a63339',2);pop()
    }
    path('M-176 -102Q-91 -255 6 -219Q-33 -278 -95 -249Q-55 -255 -34 -222 M-162 -88Q-201 -10 -165 36 M-112 -34Q-64 -34 -44 -64',null,'#ffb35f',3);
    local(111,-105,-.12+sin(2*t)*.034);
    path('M0 0C-58 178 161 209 -4 371C190 245 48 102 64 34Z',color,ink,4);
    path('M2 -8C-35 136 119 207 22 343C143 203 13 83 21 -10Z','#e95637');
    path('M-3 19C-28 132 102 201 37 332M-23 42Q-28 87 28 181',null,'#ffbc62',2.4);pop();
    local(132,-65,.08*sin(t));
    for(let i=0;i<5;i++){
        feather(0,0,-1.27+.25*i,108-i*6,27,'#153e4c','#f6c174',rim)
    }
    star(0,0,37,rim,.2);gem(0,0,17,j[0]);pop()
}
function garment(t,silk,j){
    const gld=grad(-285,234,296,381,...brass);
    const fabric=silk?['#77284b','#bb3d44','#571f43','#2a1731']:['#10182b','#36405c','#13192d','#151125'];
    path('M-87 96L-84 208Q-100 244 -255 287L-149 670H241L274 284Q65 229 66 137L79 59Z',grad(-56,100,68,263,'#793042','#af4944','#f8a66f'),plum,5);
    path('M-95 122Q3 175 78 53L64 172Q1 203 -64 215Z','#68253a');
    path('M-363 629Q-391 325 -245 279L-141 227Q-83 298 4 269Q69 253 104 211Q272 276 318 313Q388 376 412 649Z',grad(-296,464,335,526,...fabric),ink,5);
    for(const k of [-1,1]){
        local(-13,0,0,k,1);
        path('M2 375Q92 246 99 169L189 193L153 262Q233 281 331 340Q264 315 208 389L185 594H38Z',grad(74,191,291,571,...(silk?['#fb9259','#922542','#341430']:['#27304e','#0f2030','#080e21'])),gld,5);
        path('M7 369Q114 257 104 183L162 204Q131 277 7 369Z',silk?'#731938':'#174958',gld,4);
        path('M18 367L160 279L126 341L258 319L29 541Z',grad(76,286,187,439,...fabric),gld,4);
        path('M173 270Q250 291 332 336L354 421Q281 372 207 379L158 326Z',silk?'#ab3845':'#2d385b',gld,5);
        for(let i=0;i<10;i++){
            const x=191+i*16,y=309+i*5+sin(i*.5)*7;
            feather(x,y,1.31+i*.023,48+26*cos(i*.49+t*.42),16,gld,'#673844',rim)
        }
        for(const y of [0,34]){
            local(0,y);
            path('M10 368Q173 497 283 331',null,'#2c182d',6);
            path('M10 368Q173 497 283 331',null,gld,3);
            for(let i=0;i<16;i++){
                const u=i/16,v=1-u;
                dot(10*v*v+346*v*u+283*u*u,368*v*v+994*v*u+331*u*u,3.8,rim)
            }
            pop()
        }
        gem(284,334,14,j[0]);gem(115,436,8,j[0]);
        for(let i=0;i<6;i++)feather(158-i*19,387+i*20,1.9,51,14,gld,null,'#6b3b40');
        pop()
    }
    if(silk){
        path('M-174 176Q-25 291 150 151Q129 245 53 273Q-2 354 -145 273Z',grad(21,167,48,302,'#ffdb8d','#d3734c','#942038','#3e1b31'),gld,6);
        path('M-157 205Q-27 322 130 188Q17 335 -157 205',gld)
    }else{
        path('M-97 198Q-41 231 75 174L78 205Q-5 255 -99 224Z','#142331',gld,3);
        gem(-44,227,10,j[0])
    }
    path('M-56 377L-14 570L32 377Z',gld,'#421e31',4);
    for(let i=0;i<3;i++)gem(-13,460+i*35,12-i*2,j[i===2?0:1]);
    dot(-13,367,62,'#19152c',gld,6);
    dot(-13,367,52,'#17243b',rim,1.7);
    flutter(-13,367,-.03,1.24,t,false)
}

const onPin=(x,y)=>Math.hypot(x-935,y-686)<100;
function draw(o){
    const t=S.time,p=S.p,j=jewels[S.stone],m=o.mood,cold=o.light;
    if(!skies[cold])skies[cold]=layer(()=>windowLight(cold));
    g.drawImage(skies[cold],0,0);
    motes(t,sparks,cold?'#cdfffc':'#f9d282',1.33);
    const look=S.hover?[clamp((S.mouse[0]-913)/485,-1,1),clamp((S.mouse[1]-323)/420,-1,1)]:[-.65+.35*sin(t*2),.045-.22*sin(t*1.36)];
    const laugh=m===1?beat(p,.58,.64,.78,.85):0;
    const nod=beat(p,.04,.16,.22,.33)+beat(p,.45,.51,.55,.69);
    const shut=Math.max(beat(p,.072,.088,.092,.113),beat(p,.74,.752,.766,.793),laugh*.97);
    const wind=sin(t*1.8),lift=6*sin(t*2.35)-laugh*7*cos(t*16);
    const speaking=beat(p,.08,.105,.249,.29)+beat(p,.314,.349,.508,.55)+beat(p,.579,.615,.79,.82);
    const syllable=p*T*(m===0?22:m===1?25:18);
    const mouth=speaking*(.48+.38*sin(syllable)+.13*sin(1.7*syllable));
    local(948,324+lift*.28,.004*wind);
    const color=grad(-195,-129,142,355,'#c64334','#571832','#321532','#160d25');
    path('M-159 20Q-209 -91 -82 -185Q203 -239 213 -35Q179 239 380 265Q207 318 84 268L-139 307Q-224 180 -159 20Z',color,plum,7);
    for(let i=0;i<5;i++){
        local(121+i*18,-84,-.044*i+.048*sin(t+i*.37));
        path('M0 0C11 213 274 198 220 355Q272 291 167 237Q396 400 119 498Q273 362 92 275Q-23 181 0 0Z',color,'#3e1731',4);
        path('M21 88C38 224 356 308 153 471Q273 391 228 345Q155 254 62 175Z',i%2?'#ce3c35':'#722035');
        path('M21 58C15 191 328 266 191 434',null,'#ffb95e',2.4);pop()
    }
    garment(t,o.coat,j);
    local(0,123+lift+nod*8-laugh*23,.021*wind+.047*look[0]-.065*nod+.085*laugh);
    g.translate(0,-123);
    face(m,shut,mouth,laugh,look,nod);
    hair(t,j);
    path('M96 -2Q139 -36 238 -57Q206 3 155 17Q129 69 102 53L88 26Z',grad(113,-48,171,47,'#ffce87','#dd694e','#962f44'),plum,4);
    path('M107 13Q116 -17 203 -40Q135 -4 131 25Q127 51 115 30Q139 24 107 13Z','#852441');
    for(let k=0;k<3;k++)path('M'+(152+k*9)+' -17q-5 25 11 26',null,rim,4);
    local(122,40,.088*sin(2*t-.6)-.09*nod);
    dot(0,0,9,rim);line([0,8,0,97],rim,2);gem(0,27,9,j[1]);
    oval(0,77,18,38,null,rim,2.5);
    gem(0,78,16,j[0]);star(0,116,7,rim);
    light();glow(0,75,47,j[0],.46);pop();pop();pop();
    local(-131,-100,-.082+wind*.036);
    path('M6 -3C-150 192 53 302 -165 414Q-47 382 -61 240Q-86 85 6 -3Z',color,'#4e1f31',3);
    path('M-20 36C-137 205 50 322 -204 429 M-50 86Q-94 141 -65 230',null,'#ffa058',3);pop();
    light();glow(-13,364,130,j[0],onPin(...S.mouse)?.75:.21+.09*sin(t*2));pop();pop();
    light();
    glow(1279,149,402,cold?'#5595ee':'#f78036',.35+.073*wind);
    glow(659,486,327,cold?'#64d6ff':'#fe7725',.24);pop();
    if(cold)box(0,0,W,H,grad(616,170,1340,630,'#1c1e6b15','#2c4bbb5a'));
    vignette(.68);
    local(88,341);
    text('Neris',0,-53,51,rim,'AvDisplay','left');
    line([0,-6,412,-6],grad(0,0,440,0,'#ffdc96','#dcbf8650'),1.8);
    star(425,-6,10,rim);
    lines[m].words.forEach((v,i)=>{
        const amt=[beat(p,.065,.09,.258,.31),beat(p,.285,.32,.50,.56),beat(p,.56,.597,.79,.84)][i];
        text(v,0,53+i*61,45,amt>.5?'#ffda88':'#fff4e2','AvStory','left');
        if(amt>0){alpha(amt);star(-24,56+i*61,8,'#ffdf95');pop()}
    });
    pop();motes(t,sparks.slice(0,21),rim,2.3,1.3);
    $('screen').style.cursor=S.hover&&onPin(...S.mouse)?'zoom-in':'default'
}
export default {
    opts:{mood:0,coat:0,light:0},draw,duration:()=>6.8,start:.21,
    title:o=>['Gildenhalle   /   Bildstudie','Die Botin'],
    name:o=>['Neris',lines[o.mood].mood,cloaks[o.coat],sun[o.light],stoneNames[S.stone]].join(' · '),
    phase:o=>S.p<.08?'Einatmen':S.p>.82?'Zuhören':'Erzählen',
    tip:o=>'Bewege den Zeiger für Blickkontakt. Ein Klick auf die Brosche öffnet das Uhrwerk.',
    change(k,i){
        if(k==='inspect'){S.cross(3,935,686);return 'goto'}
        if(k==='mood'&&!S.paused())S.p=0
    },
    point(op,x,y){if(op==='tap'&&onPin(x,y))S.cross(3,935,686)},
    cue(a,b,o){
        [.08,.32,.58].forEach((at,i)=>{
            if(a<at&&b>=at)note(lines[o.mood].freq*[1,1.25,1.5][o.mood===2?2-i:i],.83,.045,0,1.007,'triangle')
        })
    },
    panel(o){return head('III  /  Gildenhalle','Neris','Eine erfundene Botin erzählt vom Reisen. Folge ihren Augen und achte darauf, wie sich ihr Gesicht mit dem Satz verändert.')+
        choices('Tonfall','mood',lines.map(l=>l.mood),o.mood)+
        choices('Kleidung','coat',cloaks,o.coat)+choices('Fensterlicht','light',sun,o.light)+stones()+
        action('inspect','Brosche untersuchen',button('goto',0,'Zum Kartentisch',false,'quiet'))}
};
