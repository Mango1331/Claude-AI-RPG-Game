// A vignette selected by a known service. Decoration has no coordinates on the map.
import {g,local,pop,cos,sin,abs,random,alpha,light,dot,oval,box,poly,path,line,star,use,grad,glow,brass,gem,layer} from '../ink.js';
import {stageClock} from '../animation-clock.js';
import {emblem,iconPath} from './icons.js';
import {dayPart} from '../../../v4/settlement.js';
const dark='#160f24',gold='#ffd68d',front='#211527';
function house(p,weather){
    const seed=(p.id+p.n).split('').reduce((n,c)=>n*31+c.charCodeAt(0)|0,9),r=random(seed);
    const banner=['guard','guild','civic'].includes(p.role);
    const tower=['temple','academy','library','arcane'].includes(p.role);
    const workshop=['smith','armor'].includes(p.role);
    const night=weather>0,li=night?'#ffd477':'#834e4c',timber=night?'#281a32':'#52313c';
    const fabric=banner?'#a12948':tower?'#593681':workshop?'#583e36':['#326284','#a63642','#2e7165','#973450','#6e4993'][Math.floor(r()*5)];
    box(-272,-386,550,745,grad(0,-340,0,186,...(night?['#0b1c42','#563957','#fb7360']:['#7ec7dc','#ffeeb7','#f7a576'])));
    dot(-83,-238,56,'#fff2bf');glow(-78,-233,121,'#ffc061',.36);
    for(let i=0;i<34;i++){
        const x=r()*680-350,y=-86+r()*96;
        const h=38+r()*92;
        poly([x-27,122,x-26,y,x,y-h,x+34,y,x+33,121],i<18?'#524054':'#30223d');
        for(let l=0;l<3;l++)box(x-7,y+24*l,8,12,li);
        line([x-27,y,x,y-h,x,y-h-23],gold,1.8)
    }
    for(const k of [-1,1]){
        local(k*218,0,0,k,1);
        box(-69,-112,140,257,timber);
        poly([-86,-112,0,-253,92,-109],'#28283e',dark,4);
        for(let i=0;i<4;i++)box(-55+i*33,-87,18,40,li);
        pop()
    }
    box(-270,126,561,134,grad(0,122,0,245,night?'#71394e':'#d18b67','#160f26'));
    for(let i=0;i<370;i++){
        const x=r()*542-271,y=129+r()*125;
        line([x,y,x+r()*31,y],'#ffda8050',r()*2.2)
    }
    box(-129,-91,275,239,grad(0,-74,0,136,night?'#874852':'#f3c38a',night?'#47273f':'#9b6356'));
    if(!tower){box(42,-203,30,85,timber);box(38,-216,39,13,front)}
    for(const k of [-1,1]){
        if(!tower&&!banner&&!workshop)break;
        local(122*k,10,0,k,1);
        const h=tower?218:banner?153:118;
        box(-31,-h,67,h+123,grad(-33,0,35,0,timber,night?'#614053':'#bf8e6e',front));
        if(tower){
            poly([-42,-h,0,-h-94,42,-h],fabric,gold,2);star(0,-h-85,14,gold);
            line([0,-h-84,0,-h],gold,2);
            for(let col=0;col<3;col++){
                const x=-19+col*20;
                poly([x,-h+16,x+6,-h+31,x+5,-h+115,x-5,-h+115,x-5,-h+31],col===1?'#70c6e8':gold,dark,2)
            }
        }else if(banner){
            for(let i=0;i<3;i++)box(-31+i*25,-h-21,16,24,timber);
            box(-36,-h,76,15,front);
            line([-34,-h,40,-h],gold,2);
            line([2,-h-6,2,-h-88],gold,2.4);star(2,-h-83,7,gold);
            poly([4,-h-81,47,-h-61,4,-h-47],fabric,gold,2.2)
        }else {
            box(-29,-h-25,62,20,front);
            for(let i=0;i<13;i++)line([-30,-h+i*17,34,-h+i*17],'#291d28',3)
        }
        pop()
    }
    poly([-157,-80,9,-259,175,-80,137,-60,-111,-60],timber,dark,5);
    for(let row=0;row<8;row++){
        const l=row*17,y=-228+row*19;
        for(let x=6-l;x<=9+l;x+=13)oval(x,y,8,14,r()>.5?'#254765':'#323653','#221e33',1.7)
    }
    poly([-94,-84,6,-194,110,-83],'#d3855c',dark,8);
    path('M-161 -76L9 -262L176 -77 M-111 -79L6 -211L121 -80',null,gold,5);
    for(let i=0;i<6;i++)box(-126+i*52,-76,8,212,timber);
    for(const x of [-92,-53,73,112]){
        box(x-14,-12,28,92,night?'#fc8f29':'#452135',dark);
        box(x-10,-9,20,76,li);line([x,0,x,71],dark,3);line([x-16,40,x+17,40],dark,3);
        glow(x,25,67,'#ffb239',night?.64:.23)
    }
    path('M-26 145V30C-26 -21 52 -21 52 30V145Z',front,dark,6);
    path('M-15 145V30C-15 0 42 0 42 30V145Z',grad(0,31,0,130,li,'#ff8741','#f95c27'));
    box(-11,46,43,99,timber);gem(20,83,4,gold);
    if(tower||banner){
        path('M-144 -82H158L125 -52H-113Z',fabric,gold,3);
        for(let i=-2;i<=2;i++)gem(7+i*47,-67,7,gold);
        for(const k of [-1,1]){
            local(103*k,-59,0,k,1);
            path('M-25 0H25V111L0 140L-25 111Z',fabric,gold,3);
            if(banner){
                for(const j of [-1,1]){
                    local(0,55,.52*j);
                    path('M-4 -26L0 -43L4 -26V28H-4Z',gold);
                    line([-11,19,11,19],gold,4);pop()
                }
            }else{
                dot(0,52,21,'#281e41',gold,2);
                star(0,52,19,gold,0,1.72);gem(0,52,7,'#6adbdf')
            }
            pop()
        }
    }else for(let i=-5;i<6;i++){
        const x=i*27+8,c=i%2?fabric:'#ffc572';
        path('M'+(x-12)+' -79l-4 49q16 46 32 0l-3 -49Z',c,dark,2);
        line([x-15,-31,x+16,-31],gold,2)
    }
    if(workshop){
        path('M-137 144V84Q-137 -24 -34 48L-32 144Z',dark,front,9);
        for(let i=-4;i<=4;i++){
            const x=-85+i*9;
            poly([x-9,131,x+7,85+r()*36,x+12,131],i%2?'#ff3e1f':'#ffc637')
        }
        path('M50 72H145Q140 94 109 96L111 114L129 125H54L79 112L71 94Q54 91 50 72Z',front,gold,2)
    }else if(!banner&&!tower)for(let i=0;i<35;i++){
        const x=r()>.5?r()*80+55:-45-r()*80;
        box(x,103+r()*19,6,25,'#4e3037');dot(x,75+r()*32,3+r()*7,r()>.5?'#c95446':'#e89656')
    }
    for(const x of [-156,176]){
        box(x-2,-70,5,222,dark);box(x-5,-58,11,26,gold);
        poly([x-15,-45,x,-74,x+15,-45],front);glow(x,-44,74,'#ff9b27',.72)
    }
}
function passer(x,y,s,a,d,coat){
    local(x,y,0,d*s,s);
    oval(0,1,29,6,'#110f208b');
    for(let k of [-1,1]){
        local(0,-33,sin(a)*.58*k);
        line([0,0,k*2+4,18,0,32],front,8);line([0,32,8,32],dark,6);pop()
    }
    local(0,-3*abs(sin(a)));
    path('M-29 -17Q-17 -33 -14 -65Q-2 -86 9 -67L16 -23Z',coat,front,3);
    dot(0,-76,12,'#8e4a42');
    path('M-21 -69Q-28 -99 -9 -89Q14 -95 16 -75L6 -78L-11 -65Z',front);
    line([-12,-64,8,-66],gold,2);
    line([2,-54,5+8*cos(a),-36],front,6);
    pop();pop()
}
function street(p,t,cache){
    local(265,277);
    const metal=grad(-186,-293,242,271,...brass);
    g.save();g.drawImage(cache,-265,-378);
    if(['smith','armor'].includes(p.role)){
        light();glow(-79,109,91+sin(t*12)*8,'#ff601a',.91);
        for(let i=0;i<39;i++){
            const z=(t*1.1+i*.047)%1;
            const x=-85+sin(i*41)*23+z*28,y=126-z*119;
            alpha(1-z);line([x,y,x+2,y-9],gold,2.3);pop()
        }
        pop()
    }
    if(!['temple','academy','library','arcane'].includes(p.role))for(let i=0;i<8;i++){
        const u=(i/8+t*.21)%1;
        alpha(.33*(1-u));oval(58+36*u+sin(t*3+i)*8,-219-127*u,8+u*24,9+u*19,'#edd3ca');pop()
    }
    local(6,-184,.13*sin(t*2.7));
    line([-17,0,-17,33,16,33,16,0],gold,2);
    dot(0,58,43,dark,metal,6);dot(0,58,36,'#232638',gold,1.6);
    local(-26,32,0,2.18);
    path(p.sign,null,'#ffe2a0',1.55);pop();pop();
    for(let i=0;i<4;i++){
        const k=i%2?-1:1,u=(t*(.092-i*.008)+i*.203)%1;
        passer(k*(u*684-344),151+23*i,.63+i*.23,u*60,k,['#421d2f','#294258','#6f2136','#20172c'][i])
    }
    light();glow(-155,-34,113,'#ff6125',.33+.13*sin(t*5));glow(175,-34,124,'#ff8728',.52);pop();
    g.restore();pop()
}

// The painted sign uses the same emblem as the pin. A click delegates to
// exactly one existing, enabled route button. Ambiguity leaves the art inert.
export function showStreet(detail,row,api){
    if(!detail || row?.t!=='service' || !row.role)return;
    const sign={...row,sign:iconPath(emblem(row))};
    const canvas=document.createElement('canvas');
    canvas.width=532;canvas.height=495;
    canvas.setAttribute('aria-hidden','true');
    const ways=detail.querySelectorAll('button[data-travel]:not(:disabled)');
    const link=ways.length===1 && ways[0];
    const frame=document.createElement(link?'button':'div');
    frame.className='ap-window';
    if(link){
        frame.type='button';
        frame.title=link.textContent;
        frame.setAttribute('aria-label',row.n+' · '+frame.title);
        frame.onclick=e=>{if(e.detail<=1&&link.isConnected)link.click()};
    }
    const label=document.createElement('span');
    label.textContent='Schauglas · Illustration'+(link?'   ›':'');
    frame.append(canvas,label);
    detail.querySelector('h3').after(frame);
    const night=dayPart(api.state)!=='day';
    const cache=layer(()=>{local(265,378);house(row,night);pop()},532,652);
    const ctx=canvas.getContext('2d');
    let t=0,last,job,active=false,closed=false;
    const draw=()=>use(ctx,()=>street(sign,t,cache));
    draw();
    if(api.motion!=='full'||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    function tick(now){
        if(!active||!canvas.isConnected)return;
        if(last==null || now-last>=50){
            t+=last==null?0:Math.min(96,now-last)/1000;
            last=now;draw()
        }
        job=stageClock.request(tick)
    }
    const observer=new IntersectionObserver(([entry])=>{
        if(closed||active===entry.isIntersecting)return;
        active=entry.isIntersecting;
        last=null;
        if(active)job=stageClock.request(tick);
        else stageClock.cancel(job)
    });
    observer.observe(canvas);
    return ()=>{closed=true;active=false;observer.disconnect();stageClock.cancel(job)};
}
