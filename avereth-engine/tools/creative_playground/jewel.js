// An orthographic tabletop. The enamel plates have local hinges and thickness.
// Neither the main view nor this exploded drawing reads or writes inventory.
import {S,$,head,choices,button,action,stones,stoneNames,jewels,note,chord} from './controls.js';
import {g,W,H,T,local,pop,cos,sin,abs,samples,random,ease,beat,clamp,layer,alpha,light,dot,oval,box,poly,path,line,star,grad,rad,glow,vignette,motes,grain,brass,gem} from './ink.js';
const views=['Schweben','Umlauf','Von Hand'],modes=['Flügelschlag','Uhrwerk'];
const gold='#ffdc8a',cream='#fff6c1',umber='#773c24',edge='#341a27',dark='#131328';
const flecks=samples(152,754),plumes=samples(77,81);
let backdrop,hitAt=-100;
function bench(){
    box(0,0,W,H,grad(0,0,45,900,'#080c1a','#172538','#362738','#0f0b20'));
    glow(766,431,700,'#596481',.5);
    const r=random(76);
    for(let i=0;i<980;i++){
        const x=r()*1440,y=r()*900;
        dot(x,y,r()**3*1.9,'#ffecb6a1')
    }
    const brassLine=grad(0,0,1350,870,...brass);
    alpha(.47);
    for(const k of [-1,1]){
        local(720,413,0,k,1);
        for(let i=0;i<6;i++){
            const x=416+48*i;
            line([x,-512,x,450],brassLine,1.4);
            for(let s=0;s<3;s++){
                const y=r()*640-380;
                line([x-21,y-20,x,y,x-21,y+20],brassLine,1.4);
                gem(x,y,5+7*r(),gold)
            }
        }
        path('M76 -486Q445 -385 602 -173Q640 -112 732 -113 M-39 -472Q307 -393 540 -177Q627 -91 732 -96 M0 422Q300 204 525 275Q677 322 744 185',null,brassLine,4);
        for(let i=0;i<6;i++){
            const x=390+i*51,y=202+.002*(x-507)**2;
            line([x,y,x+12,y+23,x-12,y+23,x,y],gold,1.5)
        }
        pop()
    }
    local(720,419);
    for(const u of [234,270,337,344,371,383,385,407,471,477,551,569])dot(0,0,u,null,brassLine,u%2?1.5:3);
    for(let i=0;i<168;i++){
        local(0,0,T*i/168);line([346,0,i%7?352:379,0],gold,i%7?1.5:3);
        if(i%7===0){
            star(384,0,17,cream,0,.68);
            line([384,0,425,-11,467,0,425,11,384,0],brassLine,2)
        }
        pop()
    }
    pop();pop();
    box(0,680,W,220,grad(0,680,0,850,'#11101d00','#080b19'));
    local(720,798,0,1,.13);
    for(const r of [355,416,423,447,571])dot(0,0,r,null,brassLine,3);pop();
    grain(334,1.7)
}
const upper='M12 0C18 -99 124 -250 268 -254Q383 -256 455 -309C465 -169 427 -66 348 -66Q297 -14 229 -29Q163 25 89 -4L18 17Z';
const lower='M18 5C124 -63 274 -28 304 83Q335 179 226 179Q168 198 180 298Q42 219 18 5Z';
function enamel(which,t,j,burn){
    const high=which===0,d=high?upper:lower;
    const metal=grad(32,27,340,high?-279:193,...brass);
    path(d,high?grad(185,-276,265,-20,j[0],j[1],j[2],dark):grad(48,22,225,222,j[2],j[1],j[2]),metal,11);
    g.save();g.clip(new Path2D(d));
    if(high){
        path('M17 7C46 -109 224 -266 455 -309Q333 -205 284 -175Q118 -116 17 7Z','#e7fff744',cream,3);
        path('M19 11Q181 -105 331 -86Q402 -200 455 -309Q422 -156 346 -62L31 16Z','#12112b9a',metal,4);
        path('M16 7Q94 -186 216 -228L156 -145L231 -78Q101 -59 16 7Z','#17223c51',gold,3.8);
        path('M21 7Q255 -54 455 -310 M165 -45Q202 -67 228 -29 M305 -143Q351 -142 348 -66 M371 -197Q420 -193 436 -161 M122 -85Q121 -162 188 -236 M234 -164Q224 -241 268 -254',null,metal,5.6);
        for(let i=0;i<7;i++){
            const x=147+i*31,y=-139-(i*22)+2.5*i*i;gem(x,y,4+i*.48,j[0],cream)
        }
        local(260,-123,-.44);
        oval(0,0,77,47,dark,metal,9);
        oval(0,0,67,38,null,cream,2);
        for(let i=0;i<15;i++){
            const a=T*i/15;dot(cos(a)*56,sin(a)*29,2.4,gold)
        }
        star(0,0,54,gold,t*.11,.57);
        gem(0,0,22,j[0],cream);
        light();glow(0,0,68,j[0],.28+burn);pop();pop();
        for(let i=0;i<9;i++){
            const x=387+i*6,y=-190-i*10;
            line([x,y,x+(454-x)*.8,y+18],gold,2.3)
        }
    }else{
        path('M22 9Q250 65 176 299Q177 197 98 62Q219 3 306 88Q217 51 142 122Z','#0a062738',metal,4);
        path('M22 7Q81 169 213 189 M34 -3Q187 14 231 179 M141 103Q245 138 302 76 M186 167L166 219 M159 107Q240 47 247 -9',null,metal,5);
        for(let i=0;i<13;i++)gem(89+i*7,83+i*13,4.6,j[0],cream);
        local(237,85,.68);oval(0,0,44,57,dark,metal,6);
        oval(0,0,36,49,null,gold,2);gem(0,0,29,j[0],gold);pop()
    }
    const u=(t*.24%1)*1110-320;
    light();box(-20,-318,560,631,grad(u-70,-100,u+75,-32,'#fff2c800','#fffaaf54','#fff9d400'));pop();
    g.restore();
    path(d,null,cream,2.3);
    if(high){
        path('M10 6Q53 -264 273 -265Q366 -265 452 -310',null,gold,3.5);
        for(let i=0;i<3;i++)gem(186+31*i,-253-i*7,7-i,j[0]);
        star(449,-303,19,cream,t,1.42)
    }else{
        line([181,298,183,326],gold,3);gem(183,329,10,j[0]);star(185,349,9,cream)
    }
}
function wheel(r,n,angle,c,inner=true) {
    local(0,0,angle);
    const metal=grad(-r,-r,r,r,...brass);
    for(let i=0;i<n;i++){
        local(0,0,T*i/n);
        poly([r-7,-7,r+9,-5,r+9,4,r-7,7],metal,edge,2);pop()
    }
    dot(0,0,r-7,null,edge,21);dot(0,0,r-7,null,metal,15);dot(0,0,r-14,null,cream,2);
    for(let i=0;i<8;i++){
        local(0,0,T*i/8);
        if(inner)line([13,0,r-14,0],metal,6);
        dot(r-7,0,4,c,edge,1);pop()
    }
    if(inner)dot(0,0,20,metal,edge,3);
    pop()
}
function mount(t,j){
    const metal=grad(-99,-120,71,122,...brass);
    for(const k of [-1,1]){
        local(0,-95,0,k,1);
        path('M0 39Q-2 -110 107 -100Q164 -97 133 -58Q115 -48 104 -76',null,edge,12);
        path('M0 39Q-2 -110 107 -100Q164 -97 133 -58Q115 -48 104 -76',null,metal,7);
        gem(106,-81,14,j[0]);
        for(let i=1;i<=5;i++)gem(18+7*i,-39-7*i,4,j[1]);
        pop()
    }
    path('M0 -117Q78 -71 57 29L0 210L-57 29Q-78 -71 0 -117Z',metal,edge,5);
    for(let i=0;i<5;i++){
        const w=41-i*8,y=28+i*29;
        poly([-w,y,0,y+22,w,y,0,y+52],j[2],gold,3.8);
        gem(0,y+34,8-i*.8,j[0])
    }
    dot(0,-39,70,dark,metal,11);
    wheel(60,22,t*.25,j[0],false);
    gem(0,-126,24,j[1],cream)
}

function angles(o){
    const u=T*S.p;
    return o.view===0?[sin(u)*.33,.16*cos(u)]:o.view===1?[u,.22]:[o.yaw,o.pitch]
}
function object(o,burn){
    const [yaw,pitch]=angles(o),C=cos(yaw),D=sin(yaw),A=cos(pitch),B=sin(pitch);
    const j=jewels[S.stone],t=S.time,p=S.p;
    const spread=o.mode?.81+.19*cos(T*p):0;
    const fold=o.mode?.07:1.04*(1-beat(p,0,.24,.68,1))+.15+.09*sin(p*T*4);
    const project=([x,y,z])=>[x*C+z*D,y*A-(z*C-x*D)*B,(z*C-x*D)*A+y*B];
    const stack=[];
    function panel(anchor,angle,sign,radius,draw) {
        const [x,y,z]=project(anchor), [a,b,c]=project([cos(angle)*sign,0,sin(angle)]), [d,e,f]=project([0,1,0]);
        const det=a*e-b*d;
        if(abs(det)<.001)return;
        stack.push([z+c*radius,()=>{
            g.save();
            g.transform(a,b,d,e,x,y);
            draw(det*sign);g.restore()
        }])
    }
    const add=(a,cb)=>panel(a,0,1,0,cb);
    add([0,0,-56-90*spread],()=>{
        dot(0,0,124,rad(0,0,130,j[1],j[2],edge),gold,5);
        wheel(118,38,t*.13,j[0]);dot(0,0,73,dark,gold,2);gem(0,0,36,j[1])
    });
    for(const k of [-1,1]) {
        add([k*(91+62*spread),35*spread,-30-35*spread],()=>wheel(74,23,-t*.21,j[1]));
        for(const n of [1,0]){
            const a=fold*(n?.66:1),v=spread*(n?94:-78);
            const base=[k*(8+84*spread),v,8-n*16];
            const facing=cos(a)*C-sin(a)*D*k;
            const faceOrigin=s=>[base[0]-sin(a)*s*k,base[1],base[2]+cos(a)*s];
            for(let w=-7;w<8;w+=3)panel(faceOrigin(w),a,k,n?142:218,()=>path(n?lower:upper,w<1?umber:gold,edge,5));
            panel(faceOrigin(facing>0?10:-10),a,k,n?142:218,()=>enamel(n,t,j,burn))
        }
    }
    add([0,0,70],()=>mount(t,j));
    // Cut stone with planar triangular facets, each shaded in object space.
    const center=108+spread*113;
    const ring=(r,z)=>Array.from({length:8},(_,i)=>{
        const a=i/8*T+t*.31;
        return project([r*cos(a),r*1.14*sin(a)-40,z])
    });
    const rim=ring(46,center),table=ring(24,center+22),tip=project([0,-40,center-40]);
    function tri(points,color,outline=cream+'8a'){
        stack.push([points.reduce((s,v)=>s+v[2],0)/points.length,()=>poly(points.flatMap(p=>p.slice(0,2)),color,outline,1.3)])
    }
    for(let i=0;i<8;i++){
        const n=(i+1)%8,l=sin(t*.31+i/8*T+yaw);
        tri([tip,rim[i],rim[n]],l<0?j[1]:j[2]);
        tri([rim[i],table[i],table[n]],l<-.6?cream:l<.66?j[0]:j[1]);
        tri([rim[i],rim[n],table[n]],l<.6?j[1]:j[2])
    }
    tri(table,j[0]);
    stack.sort((a,b)=>a[0]-b[0]).forEach(([,draw])=>draw());
    const [x,y,z]=project([0,-40,center+22]);
    if(z>0){light();glow(x,y,162,j[0],.47+burn);star(x-15,y-14,18+10*sin(t*4)+burn*53,cream,t*.33,1.42);pop()}
}
function draw(o){
    if(!backdrop)backdrop=layer(bench);
    g.drawImage(backdrop,0,0);
    const t=S.time,j=jewels[S.stone],age=t-hitAt,burn=age<0?0:1-ease(.03,.93,age);
    local(720,795,0,1,.1);
    dot(0,0,580,rad(0,0,580,j[0],j[1]+'61',j[2]+'00'));pop();
    light();glow(720,394,577,j[1],.43+burn*.57);pop();
    motes(t,flecks,gold,1.6);
    const [yaw,pitch]=angles(o);
    const foreshorten=abs(sin(yaw)*sin(pitch));
    local(720,436+10*cos(S.p*T),-.035*sin(S.p*T),(o.mode?.87:1.02)/(1+.69*foreshorten));
    object(o,burn);pop();
    if(burn>0){
        light();
        for(const [a,b,r,s] of plumes){
            const x=720+cos(a*T)*(151+b*624)*age,y=389+sin(a*T)*(121+b*514)*age;
            alpha(burn);star(x,y,(5+16*r)*burn,s>.5?j[0]:gold,a-age*4);pop()
        }
        pop()
    }
    vignette(.55);
    $('screen').style.cursor=S.down?'grabbing':'grab'
}
export default {
    opts:{view:0,mode:0,yaw:0,pitch:0},draw,duration:()=>9,start:.42,
    title:o=>['Brosche   /   '+stoneNames[S.stone],'Nachtfalter'],
    name:o=>['Nachtfalter',stoneNames[S.stone],modes[o.mode],views[o.view]].join(' · '),
    phase:o=>o.mode?'Uhrwerk':S.p<.24?'Entfalten':S.p<.68?'Offen':'Schließen',
    tip:()=> 'Ziehe über die Bühne, um den Falter zu drehen. Tippe auf das Glas, um es klingen zu lassen.',
    change(k,i,o){
        if(k==='view'&&i===2)[o.yaw,o.pitch]=angles(o);
        if(k==='view'&&i!==2){o.yaw=0;o.pitch=0}
        if(k==='wear'){S.cross(2,720,410);return 'goto'}
    },
    leave(){hitAt=-100},
    seek(){hitAt=-100},
    point(op,x,y,dx,dy,o){
        if(op==='move'&&S.down){
            const [a,b]=angles(o);
            o.yaw=a+dx*.008;o.pitch=clamp(b-dy*.006,-1.3,1.3);o.view=2;
            S.refresh()
        }
        if(op==='tap'){hitAt=S.time;chord([294,370,440][S.stone])}
    },
    cue(a,b,o){if(a<.245&&b>=.245&&!o.mode)note(661,2,.037)},
    panel(o){return head('IV  /  Goldschmiede','Im Flügelglas','Ein Stück Nachthimmel zum Anstecken. Drehe den Falter ins Licht oder sieh zwischen die Schichten seines Uhrwerks.')+
        stones()+choices('Bauweise','mode',modes,o.mode)+choices('Drehung','view',views,o.view)+
        action('wear','An Neris ansehen',button('restart',0,o.mode?'Uhrwerk neu starten':'Von vorn entfalten',false,'quiet'))}
};
