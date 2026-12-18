import {S,head,choices,button,action,card,select,chord,note,$,set,options} from './controls.js';
import {g,W,H,T,images,local,pop,cos,sin,random,samples,mix,ease,beat,abs,clamp,sqrt,min,max,layer,alpha,light,dot,oval,box,poly,path,line,star,arc,text,rad,grad,glow,vignette,motes,cover,grain,brass,feather,gem} from './ink.js';
import {effects,music,names,inks,spells} from './spells.js';
import {mage,creature} from './players.js';
import {a0,clear,scores} from './reference.js';
const stages=['Mondsee','Scherenschnitt','A0 .307'],crowds=['Duell','Gruppe','Boss'];
const seed=samples(116,109),leaves=samples(37,111);
const cache=[];
const circles=['Dreieck','Sechsstern','Pentagramm','Sonnenrad'];
const endings=['Funkenregen','Eissplitter','Blätterwirbel','Sternstaub'];
const formula=o=>({...spells[o.form],sigil:spells[o.circle].sigil,end:spells[o.end].end});
let mixing=false;
function terrace(cut){
    const rng=random(842);
    const bg=cut?'#f3d9b7':'#162642',dark=cut?'#241123':'#0a142a',moon=cut?'#e0433e':'#f1ffdd';
    box(0,0,W,H,grad(0,0,0,618,...(cut?['#98545b','#ddb08c','#ffeac7']:['#0b0c2b','#17405b','#446985','#ef9f84'])));
    glow(760,269,488,cut?'#ffa959':'#67cee7',.5);
    for(let i=0;i<380;i++)dot(rng()*1440,rng()*486,.28+rng()*1.7,cut?'#7624314a':'#dff8ef88');
    const x=772,y=287,r=207;
    dot(x,y,r,grad(x,y-r,x-120,y+r,moon,cut?'#a22236':'#95b8cd'));
    g.save();g.clip();
    for(let i=0;i<670;i++){
        const a=rng()*T,d=r*sqrt(rng());
        dot(x+cos(a)*d,y+sin(a)*d,rng()**4*23,cut?'#46172a0d':'#4aa3c817')
    }
    g.restore();
    for(const rad of [224,233,269])dot(x,y,rad,null,cut?'#a42a2b':'#ffe6a3b0',rad===224?3:1.6);
    for(let i=0;i<72;i++){
        local(x,y,T*i/72);line([229,0,i%3===0?253:238,0],cut?'#84282f':'#ffeeb9',1.8);
        if(i%9===0)star(269,0,16,'#ffe0a2');pop()
    }
    for(let j=0;j<3;j++){
        const c=cut?['#cc7563','#9e4f51','#58283a'][j]:['#817590','#444468','#283351'][j];
        for(let i=0;i<39;i++){
            const l=rng()*1750-200,h=246+j*67+rng()*192;
            poly([l-298,640,l-102,h+107,l-73,h+110,l-14,h+9,l+1,h,l+75,h+62,l+77,h+84,l+230,618],c);
            poly([l-118,h+122,l+1,h,l+7,h+52,l-52,h+66],cut?'#fff5ce2d':'#add3eb4a')
        }
        box(0,300+j*95,W,301-j*38,grad(0,320+j*95,0,582+j*31,bg+'00',bg+'88'))
    }
    // Remnants of the observatory, backlit slit windows.
    for(const [x,h,w] of [[74,498,97],[174,354,54],[466,229,47],[524,286,48],[602,147,32],[877,348,69],[949,242,42],[1258,386,76],[1413,611,103]]){
        local(x,595,0,w/58,h/359);
        path('M-34 0L-29 -206L-42 -224L-29 -240L0 -359L27 -239L44 -226L30 -201L32 0Z',dark);
        line([-27,-209,-3,-332,13,-221,26,-211],cut?'#ed865e':'#7090ba',2);
        for(let j=0;j<3;j++){
            local((j-1)*15,-110);path('M-3 -65L1 -78L4 -65V-5H-3Z',rng()<.35?'#ffcd79':'#465578');pop()
        }
        pop()
    }
    box(0,561,W,88,grad(0,561,0,645,bg+'00',bg));
    const top=g.canvas;
    g.save();g.translate(0,1180);g.scale(1,-1);g.drawImage(top,0,0,1440,590,0,0,1440,590);g.restore();
    box(0,590,W,310,grad(0,590,0,860,bg+'69',dark+'bb',dark));
    for(let j=0;j<1100;j++){
        const h=593+rng()*307,x=rng()*W;
        box(x,h,rng()*75,rng()*2,x>540&&x<940?'#ffecc849':'#b99eda30')
    }
    for(const k of [-1,1]){
        local(k===1?0:1440,0,0,k,1);
        path('M-40 0H82Q124 202 301 135L359 113Q288 177 212 181L298 252Q212 239 122 210Q53 274 116 544L198 645L-40 680Z',dark);
        for(let i=0;i<190;i++){
            const x=rng()*530-76,y=128+rng()*72-x*.31;
            feather(x,y,rng()*2-1,39+rng()*63,19+rng()*24,cut?i%5?'#331329':'#8c2c39':i%4?'#0c182e':'#2a3a52')
        }
        for(const [x,y] of [[124,337],[202,270],[285,198]]){
            line([x,y-195,x,y],dark,3);poly([x,y-13,x-8,y+12,x,y+34,x+8,y+12],'#f59d55','#ffdf89',1.6);
            glow(x,y+9,61,'#ff9944',.43)
        }
        pop()
    }
    for(const [x,y,w] of [[317,721,285],[1127,690,284]]){
        local(x,y);oval(0,22,w,54,dark);
        for(let j=0;j<19;j++){
            const x=w*(rng()-.5)*1.92;
            poly([x-36,0,x+40,0,x+28,67+rng()*71,x-15,45+rng()*54],dark)
        }
        oval(0,0,w,47,cut?'#572135':'#26304a','#bb805e',2.4);
        for(let i=0;i<4;i++)oval(0,0,w-16-i*9,44-i*2,null,cut?'#d25546':'#d7c6989e',1.45);
        pop()
    }
    for(let i=0;i<248;i++){
        const x=rng()*W;
        feather(x,925,-1.7+rng()*.95,65+rng()**2*(100+abs(x-720)*.2),20+rng()*24,cut?'#170f1d':'#091021')
    }
    grain(80,1.8)
}
function timebase(o){
    const b=scores[o.crowd===1?1:0][0];
    return {start:b.recipe.windup/b.duration,hit:b.contact/b.duration}
}
function draw(o){
    const {crowd,art,form,ink,cam}=o;
    if(art===2){a0(crowd,S.p);return}
    const cut=art===1,boss=crowd===2;
    const c=inks[ink],spell=formula(o),t=S.time,p=S.p;
    const {start,hit}=timebase(o);
    const charge=beat(p,.019,start-.02,start+.017,hit+.06),release=beat(p,start-.11,start,hit+.047,hit+.24);
    const fly=clamp((p-start)/(hit-start)),age=clamp((p-hit)/.42);
    const recoil=beat(p,hit,hit+.046,hit+.053,hit+.183);
    const zoom=cam?1+.24*beat(p,0,start-.04,start,hit-.045)+.104*beat(p,hit-.03,hit+.09,hit+.14,.9):1;
    const x=cam?beat(p,0,start-.04,start,hit-.04)*109-recoil*37:0;
    local(720+x+(cam?recoil*8*sin(p*368):0),450,cam?-.032*charge:0,zoom);g.translate(-720,-450);
    if(!cache[art])cache[art]=layer(()=>terrace(cut));
    g.drawImage(cache[art],0,0);
    for(let i=0;i<6;i++) {
        const u=(t*.021+i*.213)%1,h=183+110*sin(i*25+t*.68);
        local(1610*u-60,h,.11*sin(t*4+i),.6+i*.09);
        const j=-19*cos(t*5+i);
        path('M-22 '+j+'Q-9 '+j+' 0 0Q12 '+j+' 26 '+j+'Q3 '+(j+4)+' 0 6Z','#130f27');pop()
    }
    const actors=crowd===1?[[1166,620,.89],[1063,725,1.02]]:boss?[[1172,696,1.17]]:[[1114,695,1.33]];
    const targets=actors.map(([x,y,z])=>[x-82*z,y-(boss?185:112)*z]);
    const impact=beat(p,hit,hit+.024,hit+.028,hit+.31);
    light('screen');glow(365,412,585,c[0],charge*.38);glow(1056,543,653,c[0],impact*.58);pop();
    if(form===3)box(0,0,W,H,'rgba(9,4,26,'+(.55*beat(p,0,start,hit,.83))+')');
    actors.forEach(([x,y,s],i)=>{
        oval(x,y,163*s,15*s,'#0d0819ad');
        const dead=!boss&&scores[crowd][0].hits[i].defeated?ease(hit+.082,hit+.24,p):0;
        alpha(1-dead*.73);creature(x,y,s,t+.84*i,recoil,dead,boss,cut);pop()
    });
    const sx=287,sy=715,k=1.27;
    oval(sx,sy,154,16,'#0e061987');
    local(sx,sy,0,k);
    const [u,v]=mage(t,charge,release,c[1],cut);
    pop();
    const a=[sx+k*u,sy+k*v];
    effects(spell,c,a,targets,t,charge,fly,age);
    light();
    for(let i=0;i<40;i++){
        const [u,v,z]=seed[i],f=(S.time*.34+z)%1;
        alpha((1-f)*.58*(impact+charge*.51));
        box((impact>charge?1095:503)+(u-.5)*579,728+f*97,12+v*113,3+v*3,c[1]);pop()
    }
    pop();
    motes(t,seed,c[1],1.2);
    for(const [x,y,j,k,v] of leaves){
        const speed=t*(.035+j*.044);
        local(((x+speed)%1)*1760-150,((y+speed*.7)%1)*930+42,t*2+j*9,1,cos(7*k+t*4));
        feather(0,0,k,18+j*10,8+v*6,cut?'#a51635':k>.7?'#d15661':'#ffa280');pop()
    }
    pop();vignette(.56);
    box(0,780,1440,120,grad(0,780,0,900,'#0b081900','#080615ed'));
    if(boss)text('Kronenhirsch   ·   Freie Lichtstudie',720,843,27,'#f8deb4');
    else{
        const {hits,e}=scores[crowd][0];
        const cast=study.encounters[crowd].cast;
        const str=p<hit?e.skillName+'    /    '+hits.map(h=>cast.find(f=>f.id===h.target).label).join('   +   '):hits.map(h=>h.text).join('     ✦     ');
        text(str,720,842,26,'#ffe2ac')
    }
}
const skill=o=>o.crowd===2?'Kronenhirsch':scores[o.crowd][0].e.skillName;
function change(k,i,o){
    if(k==='mix'){mixing=!mixing;return true}
    if(k==='form'){o.ink=spells[i].ink;o.circle=i;o.end=i}
    if(k==='shape'){o.form=i;if(!S.paused())S.p=0;return true}
    if(k==='art'||k==='crowd')clear();
    if(k==='crowd'&&i===2&&o.art===2)o.art=0;
    if(['crowd','ink','art','form','circle','end'].includes(k)&&!S.paused())S.p=0;
    return false
}
export default {
    opts:{art:0,crowd:0,form:0,ink:0,cam:1,circle:0,end:0},draw,change,
    leave(){mixing=false;clear()},start:.18,
    duration:o=>scores[o.crowd===1?1:0][0].duration/1000,
    title:o=>o.art===2?['','']:[skill(o)+'  /  '+names[o.ink],spells[o.form].name],
    name:o=>[skill(o),stages[o.art],...o.art===2?[]:[circles[o.circle],spells[o.form].name,names[o.ink],endings[o.end],o.cam?'Nahfahrt':'Ruhig']].join(' · '),
    phase:o=>{const {start,hit}=timebase(o);return S.p<start?'Sammeln':S.p<hit?'Freigabe':S.p<hit+.16?'Kontakt':'Nachhall'},
    tip:o=>mixing?'Wähle die Teile einzeln. Tippe auf die Bühne für die nächste Flugform.':o.crowd===2?'Freie Bossillustration ohne Spielwerte. Tippe auf die Bühne für den nächsten Lichtzauber.':'A0 .307 spielt denselben Kampfbeleg. Bei Pause bleibt die Zeitposition beim Bildwechsel erhalten.',
    point(op,x,y,dx,dy,o){if(op==='tap'&&o.art!==2)S.command(mixing?'shape':'form',(o.form+1)%4)},
    cue(a,b,o){if(o.art!==2){const z=timebase(o);music(a,b,z.start,z.hit,spells[o.form])}},
    panel(o){
        const view=o.crowd===2?stages.slice(0,2):stages;
        const colors=choices('Lichtspektrum','ink',names.map((n,i)=>'<i class="dot" style="--color:'+inks[i][1]+'"></i>'+n),o.ink,'twins');
        if(mixing)return head('II  /  Schreibstube','Runen mischen','Kombiniere Kreis, Flug und Nachhall frei. Der Zeitpunkt des Kontakts und die Ziele bleiben gleich.')+
            select('Zauberkreis','circle',circles,o.circle)+select('Flugform','shape',spells.map(s=>s.name),o.form)+
            select('Nachhall','end',endings,o.end)+colors+
            action('restart','Neu abspielen',button('mix',0,'Zurück zur Bühne',false,'quiet'));
        return head('II  /  Sternwarte','Am Mondsee',o.crowd===2?'Sein Geweih trägt ein Stück Nachthimmel. Eine freie Bossstudie.':'Dieselbe Technik in anderer Schrift. Wähle eine Form oder mische die Runen.')+
          choices('Begegnung','crowd',crowds,o.crowd)+choices('Bühne','art',view,o.art)+
          (o.art===2?card(skill(o)+' · .307','Das originale Figuren- und Effektsystem spielt den vorbereiteten Kampf in einem neutralen Rahmen ab.'):
          choices('Schrift des Zaubers','form',spells.map(s=>s.name),o.form,'twins')+
          colors+
          choices('Kamera','cam',['Ruhig','Nahfahrt'],o.cam))+
          action('restart','Neu abspielen',o.art===2?'':button('mix',0,'Runen mischen',false,'quiet'))
    }
}
