import {S,head,choices,button,action,card,select,chord,note,$} from './controls.js';
import {g,W,H,T,images,local,pop,cos,sin,random,samples,mix,ease,abs,clamp,min,max,layer,alpha,light,dot,oval,box,poly,path,line,star,text,grad,glow,vignette,motes,cover,grain,brass} from './ink.js';
import {flutter} from './motif.js';
import {street} from './street.js';
const {sheets,groups,places,road,halt,hall}=study.atlas;
const names=['Welt','Land','Region','Stadt'];
const weather=['Goldlicht','Mondnacht','Schnee'];
const choicesFor=['Duskreach','Ashbridge March','Ashbridge','Gildenhalle'];
const active=[groups[0].findIndex(x=>x.id==='dusk'),groups[1].findIndex(x=>x.id==='dusk-04'),0,groups[3].findIndex(x=>x.id===hall.up)];
const seeds=samples(167),dust=samples(72,73);
let sheet,base,frost,lastId='',sky,old,focus,clicks=[],over=null,dir=1;
function bounds(i){
    const [x,y,w,h]=sheets[i].box||[0,0,1500,1100];
    return {x,y,w,h}
}
function space(i,flat){
    const {x,y,w,h}=bounds(i),k=min(1280/w,(flat?730:635)/(h*(flat?1:.69)));
    const ky=k*(flat?1:.69),cx=x+w/2,cy=y+h/2;
    const loc=([a,b])=>[720+(a-cx)*k,(flat?465:453)+(b-cy)*ky];
    const m=new DOMMatrix([k,0,0,ky,...loc([0,0])]);
    const outline=d=>{const p=new Path2D();p.addPath(new Path2D(d),m);return p};
    const zones=groups[i].map((r,j)=>({...r,j,outline:outline(r.d),pos:loc(r.p)}));
    const rim=new Path2D();
    if(i===0)for(const z of zones)rim.addPath(z.outline);
    else if(i===3)rim.addPath(outline('M106 288Q236 160 473 202L522 180 610 234 670 308 732 301 827 355 904 394 1146 319 1321 374 1429 506 1456 652 1384 725 1360 826 1210 863 1094 924 927 867 842 888 727 824 615 881 491 884 370 845 257 770 132 701 82 531Z'));
    else rim.addPath(outline(sheets[i].d));
    const pad=i===1?.1:0;
    return {zones,rim,loc,k,ky,image:[...loc([x-w*pad,y-h*pad]),w*k*(1+2*pad),h*ky*(1+2*pad)]}
}
function heavens(){
    const rng=random(914);
    box(0,0,W,H,grad(0,0,160,900,'#10142d','#233059','#0b1626','#141224'));
    glow(1320,310,680,'#28879e',.41);glow(30,320,500,'#64315c',.75);
    for(let i=0;i<1300;i++){
        const x=rng()*W,y=rng()*H,r=rng();
        dot(x,y,r*r*1.5,'#ffdea8aa');if(i%56===0)star(x,y,5+r*5,'#ffe7b5',0,1.3);
    }
    local(720,460,-.055,1,.56);
    const gold=grad(-680,-600,660,350,...brass);
    for(const r of [590,597,694,698,712,766])dot(0,0,r,null,gold,r===698?3:1.5);
    for(let i=0;i<180;i++){
        local(0,0,T*i/180);
        line([700,0,i%5?709:741,0],gold,i%5?1:3);
        if(i%15===0){poly([695,0,757,-13,795,0,757,13],gold);poly([706,0,754,-7,781,0],'#361728')}
        pop()
    }
    pop();
    for(let i=0;i<90;i++) {
        const x=rng()*W;
        line([x,760+rng()*130,x+12,765+rng()*135],'#fbca8704');
    }
    grain(777)
}
function roof(x,y,s,r,night,spires=false) {
    local(x,y,0,s);
    const h=spires?54:15+12*r(),a=r()>.4;
    const edge='#221831',roof=spires?'#41688b':a?'#873348':'#245069';
    const sun=night?'#614154':'#ffce94',shade=night?'#212239':'#805255';
    oval(-7,1,25,6,'#110e2b69');
    poly([-15,0,-15,-h,5,-h-8,14,-h-5,14,-2,0,4],sun,edge,1);
    poly([0,4,0,-h,14,-h-5,14,-2],shade);
    for(let i=4;i<h-4;i+=10)for(let k=-11;k<10;k+=6) {
        const on=r()>.32;
        box(k,-i-4,2.4,4,on&&night?'#ffcd70':'#361f33')
    }
    if(spires){
        poly([-21,-h,1,-h-49,19,-h-4,2,-h+6],roof,edge,2);
        poly([1,-h-49,19,-h-4,2,-h+6],'#1718318c');
        line([-20,-h,1,-h-49,2,-h+6],'#ffda99',1.8);
        line([1,-h-47,1,-h-65],'#ffe191',2);
        poly([2,-h-65,25,-h-60,2,-h-55],'#f56745','#ffc476',1);
        dot(1,-h-65,2.5,'#fff9c1')
    }else{
        poly([-20,-h-1,-9,-h-19,9,-h-22,18,-h-5,0,-h+2],roof,edge,1);
        poly([-20,-h-1,-9,-h-19,1,-h+2],sun);
        line([-18,-h-3,-9,-h-19,10,-h-22],'#ffd9a3',1.6)
    }
    pop()
}
function pine(x,y,s,blue){
    local(x,y,0,s);oval(-6,1,13,3,'#20123072');
    poly([-10,-2,-4,-11,-8,-10,-3,-19,-6,-19,0,-34,6,-18,4,-18,9,-9,6,-10,11,-1,2,-3,1,3],blue?'#12223e':'#184047');
    poly([-10,-2,0,-34,0,-9],blue?'#6192ac':'#8ba85c');
    line([-5,-18,0,-34,2,-24],blue?'#c2e9ed':'#e6d684',2);pop()
}
function build(o){
    const {level:i,sky:h,flat,road:route}=o;
    sheet=space(i,flat);
    const {rim,zones,image,loc}=sheet;
    const rng=random(281+i);
    const night=h!==0;
    const lamps=[],homes=[];
    const stars=grad(50,0,1330,880,...brass);
    base=layer(()=>{
        if(flat){g.drawImage(images['sheet'+i],...image);return}
        for(let l=40;l>=1;l-=3){
            local(0,l);
            path(rim,l<5?'#755740':l>31?'#161631':'#202942',l===31||l===7?stars:'#080b2099',l===7?3:2);pop()
        }
        g.save();g.clip(rim);
        box(0,0,W,H,'#356073');
        g.filter=night?'saturate(.64) contrast(1.19)':'saturate(1.3) contrast(1.06)';
        g.drawImage(images['sheet'+i],...image);g.filter='none';
        light('multiply');
        box(0,0,W,H,night?grad(260,100,900,H,'#998ad4','#627eb7','#22557c'):grad(0,0,120,W,'#ffe9c6','#ffe9b8','#914e59'));pop();
        if(night){
            light('color');
            box(0,0,W,H,grad(230,260,1180,590,'#347697af','#6451a4c4','#237485cc'));pop()
        }
        for(const z of zones)path(z.outline,null,night?'#e6ce9a80':'#702e2785',1.6);
        for(let n=0;n<(i===3?380:720);n++){
            const x=150+rng()*1140,y=120+rng()*660;
            if(!g.isPointInPath(rim,x,y))continue;
            if(i===3&&zones.some(z=>g.isPointInPath(z.outline,x,y))){
                if(abs(x-720)>78)homes.push([x,y,.46+rng()*.52,false])
            }else if(i!==3||abs(x-720)>135)homes.push([x,y,.25+rng()*.63,null])
        }
        g.restore();path(rim,null,stars,3.8);path(rim,null,'#fff5b590',1);
        for(const z of zones) {
            if(i!==3)continue;
            const [x,y]=z.pos;
            for(let a=-2;a<=2;a++)homes.push([x+23*a,y+abs(a)*4,1.1-.16*abs(a),a===0||a===-2])
        }
        const cities=i===1?[road.from,road.to]:i===2?[road.from]:i===3?[hall]:[];
        for(const z of cities) {
            const [x,y]=loc(z.p);
            for(let a=-2;a<=2;a++)homes.push([x+16*a,y+abs(a)*4,(i===1?.74:1.1)-.13*abs(a),a===0])
        }
        for(const [x,y,s,b] of homes.sort((a,b)=>a[1]-b[1])) {
            if(b===null)pine(x,y,s,night);
            else {roof(x,y,s,rng,night,b);lamps.push([x-5*s,y-9*s,s,rng()])}
        }
        if(i===0)for(const z of zones){
            const [x,y]=z.pos;
            star(x,y,11,'#fac970');lamps.push([x,y,1.5,rng()])
        }
        if(night) {
            light();
            for(const [x,y,s] of lamps)glow(x,y,s*35,'#ff8431',.47);
            pop()
        }
    });
    sheet.lamps=lamps;
    frost=layer(()=>{
        if(flat)return;
        g.clip(rim);
        for(let i=0;i<3700;i++)dot(125+rng()*1190,100+rng()*670,rng()*2.2,'#eeffffa3')
    });
    lastId=[i,h,flat,route].join()
}
function badge(x,y,t,k,fn,selected=false){
    g.font='25px AvStory';const w=g.measureText(t).width*.5+22;
    const hovered=S.hover&&abs(S.mouse[0]-x)<w&&abs(S.mouse[1]-y)<28;
    if(fn)clicks.push({x,y,w,fn});
    const bright=selected||hovered&&fn;
    local(x,y);
    poly([-w,0,-w+9,-21,w-9,-21,w,0,w-9,21,-w+9,21],bright?'#f4d190':'#0e1326ed',bright?'#fff5bb':'#b99b62',1.6);
    text(t,0,-1,25,bright?'#2a1921':'#fff0c8');
    pop()
}
function sea(o,t) {
    g.drawImage(sky,0,0);
    light();
    for(const [x,y,r,p] of seeds)star(x*W,y*H,(3+3*sin(t+p*T))*r,'#efcb8d');
    for(let i=0;i<4;i++){
        const x=190+i*370,y=330+80*sin(i+t*.45);
        glow(x,y,430,i%2?'#0c889c':'#643f9c',.23)
    }
    pop()
}
function route(t){
    const [a,b]=road.points.map(sheet.loc);
    const travel=ease(.08,.84,S.p),x=mix(a[0],b[0],travel),y=mix(a[1],b[1],travel);
    line([...a,...b],'#132639',6);
    g.setLineDash([6,7]);line([...a,...b],'#ffdfa1',3);g.setLineDash([]);
    light();line([...a,x,y],'#ffb65c',5);glow(x,y,30,'#f77b22');pop();
    dot(x,y,4,'white');return [x,y]
}
function plate(o,t){
    const {level:i,flat,sky:h,road:r}=o;
    const {zones,loc,lamps}=sheet;
    const pt=S.mouse;
    const peek=i===3&&o.window,pins=peek?places[o.area]:null;
    const march=ease(.09,.84,S.p);
    const [a,b]=road.points;
    const streetMid=axis=>{
        const values=pins.map(p=>p.p[axis]);
        return (min(...values)+max(...values))*.5
    };
    const zoom=r?2.63+.24*sin(march*Math.PI):peek?1.82:1;
    const f=r?loc(a.map((x,j)=>mix(x,b[j],.36+.28*march))):peek?loc([streetMid(0),streetMid(1)]):[720,450];
    const panX=peek?-306:clamp((pt[0]-720)/720,-1,1)*(flat||r?0:16),panY=peek?12:(pt[1]-450)*.027*(flat||r?0:1);
    local(720+panX,450+panY,0,zoom);
    g.translate(-f[0],-f[1]);g.drawImage(base,0,0);
    const pos=([x,y])=>[720+panX+(x-f[0])*zoom,450+panY+(y-f[1])*zoom];
    if(!flat){
        if(h===2)g.drawImage(frost,0,0);
        light();
        for(const [x,y,s,p] of lamps){
            const d=.68+.3*sin(t*3+p*55);
            if(h!==0)dot(x,y,s*2.7*d,'#ffba51');
            if(p>.88)glow(x,y,s*(h===0?9:35),h===0?'#ffe790':'#fc9139',d*.55)
        }
        if(i===3){
            for(let j=0;j<7;j++){
                const v=(j/7+t*.017)%1;
                const [x,y]=loc([712+43*sin(v*4+1)+j%2*28,305+v*482]);
                glow(x,y,28,'#ff7b32',.88);dot(x,y,4,'#ffe199');
                line([x,y,x+2,y-14],'#edc16c83',1.6)
            }
        }
        pop();
        if(!r){
            alpha(.27);
            for(const [x,y,s,p] of seeds.slice(0,12)){
                local((x*2000+t*(6+p*5))%2000-280,182+y*523,-.21,1,.23);
                glow(0,0,s*228+102,h===0?'#fffdda':'#92cee0',.85);
                pop()
            }
            pop()
        }
    }
    over=null;
    const px=(pt[0]-720-panX)/zoom+f[0],py=(pt[1]-450-panY)/zoom+f[1];
    if(!r) {
        g.save();g.resetTransform();
        over=S.hover&&(!peek||pt[0]<800)&&zones.find(z=>g.isPointInPath(z.outline,px,py));g.restore();
        if(!flat||i>0){
            for(const z of zones)if(z.j===o.area||z===over){
                path(z.outline,z===over?'#f5c77a46':'#ffe3ab19',z.j===o.area?'#ffd482':'#fff6b8',z.j===o.area?3.5:2)
            }
        }
    }
    const trail=r?route(t):null;
    pop();
    if(h===2&&!flat)for(const [x,y,r,j] of seeds){
        dot((x*W+t*22+40*sin(t+y*17))%W,(y*H+t*(28+53*j))%H,1+r*2,'#e1f6fcab')
    }
    vignette(.68);
    if(r){
        const [x,y]=pos(trail);
        for(const j of [road.from,road.to]){
            const [u,v]=pos(loc(j.p));
            badge(u,v+52,j.n)
        }
        flutter(x,y-38+10*sin(t*3),-.2,.48,t);
        text(road.name+'   ·   '+road.minutes+' Min. zu Fuß',720,746,34);
        text('WEGVORSCHAU   /   KEINE BUCHUNG',720,789,17,'#ffe19a','AvText');
    }else if(peek){
        const activePin=pins[o.door];
        const [u,v]=pos(loc(activePin.p));
        box(745,0,696,900,grad(745,0,1380,0,'#100d2400','#0c0b21c9','#130e21'));
        path('M'+u+' '+v+'Q'+u+' 670 840 604',null,'#3b1b2f',5);
        path('M'+u+' '+v+'Q'+u+' 670 840 604',null,'#ffe295',2);
        let label=activePin;
        pins.forEach((pin,index)=>{
            const [x,y]=pos(loc(pin.p)),is=activePin===pin;
            const near=S.hover&&Math.hypot(pt[0]-x,pt[1]-y)<28;
            if(near)label=pin;
            clicks.push({x,y,w:28,fn:()=>S.command('door',index)});
            dot(x,y,25,is||near?'#f4cb83':'#14152a','#ffe8ab',3);
            local(x-16,y-16,0,1.33);path(pin.sign,null,is||near?'#2a1921':'#ffeeb1',1.8);pop()
        });
        flutter(u,v-78+6*sin(3*t),.04,.63,t);
        badge(411,670,label.n,1,null,label===activePin);
        text(current(o).n,412,734,32,'#fff4d9');
        street(activePin,h,t);
    }else{
        const selected=zones[o.area];
        const pin=i===2?pos(loc(road.from.p)):i===3?pos(loc(places[o.area][o.door]?.p||selected.p)):pos(selected.pos);
        const [x,y]=pin;
        const hasDoor=i===3&&places[o.area][o.door];
        const dest=i===2?'Ashbridge':hasDoor?hasDoor.n:selected.n;
        const jump=()=>i===3?hasDoor?.id===hall.id&&S.cross(2,x,y):S.command('level',i+1);
        const valid=i===2||i===3?i===2||hasDoor?.id===hall.id:o.area===active[i];
        const by=min(768,y+66);
        light();glow(x,y,64,'#ffab3d',.79);oval(x,y,25+6*sin(4*t),11,null,'#ffda7c',2);pop();
        line([x,y,x,by-20],'#ffda8b',1.8);
        badge(x,by,dest+(valid?'  ›':''),1,valid?jump:null,true);
        if(!flat)flutter(x,y-50+10*sin(2*t),.14,.6,t);
        if(over&&over!==selected&&abs(pt[1]-by)>40)badge(clamp(pt[0],180,1260),clamp(pt[1]-53,68,810),over.n);
    }
    $('screen').style.cursor=over||peek&&pt[0]>833||clicks.some(c=>abs(c.x-pt[0])<c.w&&abs(c.y-pt[1])<25)?'pointer':'default'
}
function memory(o,t){
    const k=ease(.39,.66,S.p),confirmed=S.p>=.64;
    local(720,450,0,1.17+.24*k);
    cover(images['road-night'],-780+115*(1-k),-490,1560,980);
    pop();box(0,0,W,H,grad(0,0,0,H,'#1918369a','#13263f4d','#080917cc'));
    for(const [x,y,r] of seeds){
        const a=(x*W-t*56+W*100)%W,b=(y*H+t*(250+r*265))%H;
        line([a,b,a-4,b+15+r*8],'#cff8ff55',1.4)
    }
    // A lantern in the foreground comes to rest with the archived reply.
    const sway=sin(t*3.4)*.073*(1-k)+.01*sin(t);
    local(1010+98*(1-k),-60,sway);
    for(let i=0;i<20;i++)oval(0,15*i,4+i%2*3,11,null,'#150e19',4);
    path('M-81 365L-60 579L58 579L81 365Z',grad(0,370,0,580,'#d24814','#fff78d','#fda72b'),'#603020',9);
    for(const i of [-1,1])line([i*35,372,i*22,570],'#52232a',7);
    path('M-109 369Q-18 320 -10 280L10 280Q24 323 109 369Z M-75 577H75L42 604H-42Z','#292034','#daa35f',5);
    light();glow(0,485,300,'#ff761f',.75+.09*sin(t*6));glow(0,486,100,'#ffb338');pop();pop();
    flutter(860-220*k+40*sin(t*2),370+40*cos(t),-.3,.95,t);
    vignette();text(confirmed?'Zwischenhalt':'Unterwegs',720,701,51,'#ffdfa1','AvDisplay');
    text(confirmed?halt.location:'Die Antwort steht noch aus.',720,762,34);
    motes(t,dust,'#f7b157')
}
function draw(o){
    const t=S.time, id=[o.level,o.sky,o.flat,o.road].join();
    if(!sky)sky=layer(heavens);
    if(lastId!==id)build(o);
    clicks=[];
    if(o.halt)memory(o,t);
    else{sea(o,t);plate(o,t)}
    if(old){
        const f=ease(0,.77,S.stamp);
        if(f===1)old=null;
        else {
            const z=dir>0?1+f*2.1:1-.63*f;
            const [x,y]=focus;
            alpha(1-ease(.06,.91,f));
            local(mix(x,720,f),mix(y,450,f),0,z);g.drawImage(old,-x,-y);pop();pop();
            light();glow(720,450,810,'#ffbd77',sin(Math.PI*f)*.58);pop()
        }
    }
}
const title=o=>o.halt?'Oststraße':o.road?road.name:sheets[o.level].n;
const current=o=>groups[o.level][o.area];
export default {
    draw,
    opts:{level:3,area:active[3],door:places[active[3]].findIndex(p=>p.id===hall.id),flat:0,window:0,sky:1,road:0,halt:0},
    duration:o=>o.halt?8:12,
    title:o=>[o.halt?'Erinnerung · M83–84':o.road?'Reiseplan':(['I','II','III','IV'][o.level]+'  /  '+names[o.level]),title(o)],
    name:o=>[title(o),!o.road&&!o.halt?current(o).n:'',o.level===3?places[o.area][o.door]?.n:'',o.window?'Schauglas':'',o.halt?'':o.flat?'Druck .307':weather[o.sky]].filter(Boolean).join(' · '),
    phase:o=>o.halt?S.p<.64?'Unterwegs':'Halt':o.road?'Vorschau':o.flat?'Atlas IV':'Lichtspiel',
    tip:o=>o.halt?'Die Zeitleiste trennt die Reise von der bestätigten Antwort.':o.road?'Der Falter zeichnet die Wegauskunft nach. Er zeigt keine Spielerposition.':o.window?'Wähle ein Schild oder tippe ins Fenster, um durch die Adressen zu blättern.':'Wähle Flächen auf der Karte. Eine goldene Marke mit Pfeil öffnet den nächsten Ausschnitt.',
    panel(o){
        const i=o.level,z=current(o),pins=places[o.area];
        if(o.halt)return head('Erinnerung  /  01','Am Fischkarren','Eine andere Reise aus dem Archiv. Die Laterne pendelt im Regen, bis eine Nachricht den Halt auf der Oststraße bestätigt.')+
            card('M83 → M84','Die Antwort nennt einen Zwischenhalt. Für diesen Weg liegen keine präzisen Kartenkoordinaten vor.')+
            action('restart','Erneut ansehen',button('level',3,'Zurück nach Ashbridge',false,'quiet'));
        return head('I  /  Kartentisch',o.road?'Nach Blackgate':o.window?'Unter den Dächern':'Das Weltglas',o.road?'Ein Weg aus dem Atlas. Der Lichtfaden folgt dem geplanten Straßenabschnitt zwischen zwei bekannten Städten.':o.window?'Jedes Schild steht für eine bekannte Adresse. Das Fenster daneben malt die Straße dazu.':'Lege das Land ins Mondlicht. Folge dem Falter von Avereth bis zur Gildenhalle in Ashbridge.')+
          choices('Ausschnitt','level',names,o.road?-1:i,'twins')+
          (o.road?card(road.name,'Ashbridge → Blackgate · '+road.minutes+' Minuten zu Fuß. Eine Vorschau ohne Reisebuchung.'):
            select(i===3?'Viertel':'Fokus','area',groups[i].map(z=>z.n+(z.alias?' · '+z.alias:'')),o.area)+
            (i===3&&pins.length?select('Öffentliche Adresse','door',pins.map(z=>z.n),o.door):''))+
          (o.flat?'':choices('Lichtprobe','sky',weather,o.sky))+
          (o.road?'':choices('Kartenbild','flat',i===3?['Relief','Schauglas','Druck .307']:['Relief','Druck .307'],o.window?1:o.flat&&i===3?2:o.flat))+
          action(o.road?'halt':'next',o.road?'Erinnerung öffnen':(i===3?'In die Gildenhalle':'Weiter · '+choicesFor[i]),button('road',0,o.road?'Zurück zum Land':'Königsstraße ansehen',false,'quiet'))
    },
    change(k,j,o){
        if(k==='flat'){
            o.window=+(o.level===3&&j===1);o.flat=+(j!==0&&!o.window);
            old=null;return true
        }
        if(k==='next'){
            if(o.level===3){S.cross(2,...(o.window?[1092,467]:sheet.loc(hall.p)));return 'goto'}
            k='level';j=o.level+1
        }
        if(k==='road'){o.road=+!o.road;o.flat=0;j=1}
        if(k==='halt'){o.halt=1;o.road=0;old=null;S.p=0;return true}
        if(k==='level'||k==='road'){
            old=null;if(!S.paused()){
                old=layer(()=>g.drawImage($('screen'),0,0));
                focus=sheet?.zones[active[o.level]]?.pos||[720,450];
                dir=j>=o.level?1:-1
            }
            if(k==='level')o.road=0;
            o.level=j;o.window=0;o.area=active[j];o.door=j===3?places[o.area].findIndex(p=>p.id===hall.id):0;
            o.halt=0;S.p=0;chord(196*pow2(j/4));return true
        }
        if(k==='area')o.door=0;
        return false
    },
    point(op,x,y,dx,dy,o){
        if(op!=='tap'||o.halt||o.road)return;
        if(o.window&&x>833){
            if(o.door+1<places[o.area].length)S.command('door',o.door+1);
            else S.command('area',(o.area+1)%places.length);
            return
        }
        const c=clicks.find(k=>abs(k.x-x)<k.w&&abs(k.y-y)<25);
        if(c)c.fn();
        else if(over)S.command('area',over.j)
    },
    cue(a,b,o){if(o.halt&&a<.64&&b>=.64)note(147,2,.09);if(o.road&&a<.84&&b>=.84)chord(329.63)},
    seek(){old=null},
    leave(){old=null;over=null;clicks=[]}
};
function pow2(n){return 2**n}
