import {g,W,H,T,local,pop,cos,sin,random,samples,mix,ease,beat,abs,clamp,sqrt,min,max,layer,alpha,light,dot,oval,box,poly,path,line,star,arc,text,rad,grad,glow,vignette,motes,feather,brass,gem} from './ink.js';
import {note,chord} from './controls.js';
// Each field selects a visual element. Duration, recipients and the instant of contact
// belong to the score. Wavelength and ornament can be varied independently.
export const inks=[
    ['#ff4a26','#ffa439','#fff2bc','#ac183e'],
    ['#187eff','#36edfc','#ecffff','#3735b0'],
    ['#a239fd','#f189f2','#fff8dc','#602779'],
    ['#07a884','#87ff9b','#ffffcc','#05617b']
];
export const names=['Glut','Eis','Amethyst','Jade'];
export const spells=[
    {name:'Aschenvogel',sigil:3,form:'bird',end:'cinders',pitch:196,ink:0},
    {name:'Spiegelmeer',sigil:6,form:'tide',end:'glass',pitch:329.63,ink:1},
    {name:'Wurzelblitz',sigil:5,form:'arc',end:'leaves',pitch:246.94,ink:3},
    {name:'Finsternis',sigil:8,form:'eclipse',end:'stars',pitch:130.81,ink:2}
];
const debris=samples(116,131),runes=samples(42,1224);
function sigil(x,y,r,tilt,flow,pal,points){
    const [red,gold,white]=pal;
    local(x,y,0,tilt,1);g.rotate(flow);
    glow(0,0,r*1.6,red,.29);
    for(const n of [1,.96,.78,.72,.47,.21])dot(0,0,n*r,null,n===.72?white:gold,n===.78?3:1.55);
    for(let i=0;i<points;i++){
        const a=T/points*i;
        local(0,0,a);
        const b=2*T/points;
        line([0,-r*.721,r*.72*sin(b),-r*.72*cos(b)],gold,1.9);
        arc(0,0,r*1.08,-1.45,-1.68+T/points,gold,2.4);
        star(0,-r*1.02,r*.124,white);
        poly([0,-r*1.33,-r*.041,-r*1.13,0,-r*1.06,r*.041,-r*1.13],null,gold,1.6);
        pop()
    }
    g.rotate(-flow*1.85);
    for(let i=0;i<36;i++){
        local(0,0,i*T/36);
        const [u,v,w]=runes[i];
        line([-r*.052,-r*.81,r*.045,-r*.922,0,-r*.86,-r*.045,-r*.923],u>.53?white:red,1.8);
        if(w>.45)line([r*.04,-r*.81,-r*.045,-r*.92],gold,1.4);
        dot(0,-r*.745,2,white);pop()
    }
    pop()
}
function thread(a,b,l,r,width,seed,f,pal,type){
    const top=[],bottom=[];
    for(let i=0;i<=36;i++){
        const u=i/36,t=mix(l,r,u);
        const x=mix(a[0],b[0],t),m=sin(t*Math.PI);
        const y=mix(a[1],b[1],t)-(type==='tide'?-164:128)*m+sin(t*12+seed-f*6)*m*39+cos(t*6-seed)*m*22;
        const w=width*sin(Math.PI*u)**.7;
        top.push(x,y-w);bottom.unshift(x,y+w)
    }
    poly([...top,...bottom],grad(a[0],0,b[0],0,pal[0]+'03',pal[0]+'aa',pal[1]+'ee',pal[2]));
    line(top,pal[1],1.3);
    return top.slice(-2)
}
function bolt(x,y,u,v,rng,depth,f,pal) {
    const z=[x,y],dx=u-x,dy=v-y;
    for(let i=1;i<13;i++){
        const k=i/13,amp=(rng()-.5)*sin(k*Math.PI)*(depth*28+27);
        const a=x+dx*k-amp*dy/400,b=y+dy*k+amp*dx/400;
        z.push(a,b);
        if(depth>0&&i%3===0)bolt(a,b,a+(75+100*rng())*f,b+(rng()-.45)*351*f,rng,depth-1,f*.42,pal)
    }
    z.push(u,v);line(z,pal[0]+'6b',6+depth*7);line(z,pal[1],1+depth*3.1);line(z,pal[2],.54+depth*1.2)
}
function bird(x,y,t,k,pal) {
    local(x,y,.24*sin(t*T-1),k);
    const [r,a,w]=pal;
    for(const sign of [-1,1]){
        local(0,0,0,1,sign);
        for(let i=0;i<12;i++){
            const l=183-i*6+36*cos(t*7+i*.14),ang=-2.88+i*.118+.48*sin(t*8-.45);
            local(-i*2,-i*4,ang);
            path('M0 0Q52 -22 '+l+' -29Q37 21 0 0Z',grad(0,0,l,0,w,a,r+'04'),i%2?a:r,1.45);pop()
        }
        pop()
    }
    path('M-97 0Q-40 -20 11 -9L32 -27L25 -10L76 -4L48 7L42 18L40 8L10 15L-52 10Z',w);
    star(32,-3,6,r);pop()
}
function corona(x,y,r,t,pal,k){
    local(x,y,0,k);
    light();glow(0,0,r*2,pal[0],.72);
    for(let i=0;i<48;i++){
        local(0,0,T*i/48);
        feather(r*.9,0,.7+cos(t*2+i*6.3)*.26,r*(.36+.2*sin(t*9+i)),8,pal[0],null,pal[2]);pop()
    }
    pop();
    dot(0,0,r,rad(-r*.25,-r*.29,r*1.4,'#080419','#10051b','#160837',pal[0]),pal[1],5);
    light();arc(0,0,r*1.03,t*2,t*2+4,pal[2],4);star(cos(t*2)*r,sin(t*2)*r,r*.43,pal[2],t);pop();pop()
}
function burst(x,y,age,pal,end){
    if(age<=0||age>=1)return;
    const [red,gold,white,shade]=pal;
    const wave=1-(1-age)**4,k=sin(Math.PI*age**.44);
    local(x,y);
    if(end==='glass'){
        for(let j=0;j<11;j++) {
            const [u,v,w]=runes[j],h=(130+u*291)*k;
            local((j-5)*27,109,.145*(j-5));
            poly([-29,0,-20,-h*.73,2,-h,19,-h*.8,29,0],grad(-16,0,20,0,shade,red,gold,red),white,2);
            poly([-20,-h*.73,2,-h,6,-h*.55],white);line([6,-h*.55,9,-h*.08],gold,2);pop()
        }
    }
    if(end==='leaves'){
        for(let i=0;i<8;i++){
            local(0,48,i*.84,1,1);
            const arc=[];
            for(let j=0;j<18;j++){
                const v=j/18,x=v*wave*270,y=sin(v*5+.37*i)*wave*79;
                arc.push(x,y);
                if(j%3===2)feather(x,y,-1.1*(j%2?1:-1),50*k,17*k,red,gold,white)
            }
            line(arc,gold,3*k);pop()
        }
    }
    light();glow(0,0,281,red,.6*k);glow(0,0,167,white,1-ease(.02,.33,age));
    alpha(1-wave*.97);
    star(0,0,422,white,.25,.68);oval(0,0,720*wave,5,white);
    for(let i=0;i<12;i++){
        const a=T*i/12;
        arc(0,0,270*wave,a,a+.26,gold,4);arc(0,0,246*wave,a+.02,a+.49,white,2)
    }
    pop();
    alpha(1-ease(.2,1,age));
    for(const [a,b,c,u,v] of debris) {
        const d=(.28+b)*wave*291,angle=a*T;
        const x=cos(angle)*d,y=sin(angle)*d+179*age*age-(end==='cinders'?125:32)*age;
        const col=c<.3?red:c<.8?gold:white;
        if(end==='stars')star(x,y,(6+u*18)*k,col,age*4+c,1.5);
        else if(end==='leaves')feather(x,y,angle-age*4,24*k,11*k,col,null,white);
        else if(end==='glass')poly([x,y,x+14*k,y-49*k,x+16*k,y-20*k],col);
        else {oval(x,y,5*u*k,(8+27*c)*k,col,null,1,angle+T/4);if(v>.87)glow(x,y,32,red)}
    }
    pop();pop();pop()
}
export function effects(spell,pal,a,targets,t,charge,fly,age){
    const {form,end,sigil:points}=spell;
    const [red,gold,white]=pal;
    const loaded=charge*(1-ease(0,.66,fly));
    const mx=a[0],my=a[1];
    if(loaded>.001){
        light();
        alpha(loaded);glow(mx,my,247,red,.74);
        sigil(mx,my,40+118*loaded,.75,t*1.1,pal,points);
        star(mx,my,71+45*loaded,white,-.25*t);
        for(const [x,y,z,j] of runes){
            const r=48+((y+1-t*.58%1)%1)*191;
            star(mx+cos(x*T+t)*r,my+sin(x*T+t)*r,z*9,white,t*2)
        }
        pop();pop()
    }
    if(fly>0&&age<.34){
        const q=fly**1.18,b=targets[0],fade=1-ease(0,.34,age);
        alpha(fade);
        if(form==='eclipse'){
            const x=mix(mx,b[0],q),y=mix(my,b[1],q)-130*sin(q*Math.PI);
            light();
            sigil(x,y,190*(.28+q*.72),1,-t*1.2,pal,points);
            for(let i=0;i<7;i++){
                local(x,y,t*1.8+i*T/7);
                path('M-36 0Q24 -198 367 2Q98 -144 16 32Z',grad(0,0,367,0,gold,red,red+'00'));pop()
            }
            pop();corona(x,y,105,t,pal,.34+.75*q);
        }else if(form==='arc'){
            light();
            const r=random(7+Math.floor(t*22));
            for(const [x,y] of targets) {
                const end=[mix(mx,x,q),mix(my,y,q)];
                bolt(mx,my,...end,r,2,.75,pal);glow(...end,104,red);star(...end,69,white,t);
            }
            pop()
        }else{
            light();
            const birdForm=form==='bird';
            let tip;
            for(let j=0;j<8;j++){
                tip=thread([mx,my],b,max(0,q-.43-j*.064),q,1.3+j*1.15,j*1.7,t,pal,form)
            }
            glow(...tip,145,red,.75);
            if(birdForm){
                light('source-over');bird(...tip,q,.45+.6*sin(q*2.7+.23),pal);pop()
            }
            else{
                for(let j=0;j<3;j++){
                    local(tip[0]-j*66,tip[1]-94,.24,1,1-j*.12);
                    arc(-155,0,235,-1.24,1.36,j?gold:white,9-j*3);
                    arc(-135,0,231,-1.08,1.51,red,28);
                    for(let i=0;i<15;i++){
                        const a=-1.24+i*.18;
                        star(-155+235*cos(a),235*sin(a),14,gold,t)
                    }
                    pop()
                }
            }
            pop()
        }
        pop()
    }
    for(const [x,y] of targets)burst(x,y,age,pal,end)
}
export function music(prev,p,start,hit,spell){
    const f=spell.pitch;
    if(prev<.055&&p>=.055)note(f/2,1,.062,0,2);
    if(prev<start&&p>=start){
        chord(f);note(f/4,.8,.06,0,3,'triangle')
    }
    if(prev<hit&&p>=hit){
        note(124,1.2,.12,0,.25,'triangle');note(344,.21,.076,0,.36);
        for(let i=0;i<5;i++)note(f*(1.5+i*.5),.94,.04,.05*i)
    }
}
