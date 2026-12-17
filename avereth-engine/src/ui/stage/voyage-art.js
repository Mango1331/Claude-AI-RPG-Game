// Painted motifs in the distance. The near silhouettes, cliff, road, masonry,
// fixtures and particles are drawn locally. No map, distances or simulation.
export const HEIGHT=640;
const floor=488, tileWidth=1280;
const cave=['gate','corridor','stairs','exit'];
const town=['city','entry','leave'];
const clamp=x=>Math.max(0,Math.min(1,x));

function stops(gradient,...colors) {
    colors.forEach((c,i)=>gradient.addColorStop(i/(colors.length-1),c));
    return gradient;
}
function ellipse(g,c,x,y,w,h,angle=0) {
    g.fillStyle=c; g.beginPath(); g.ellipse(x,y,w,h,angle,0,Math.PI*2); g.fill();
}
function poly(g,c,...xy) {
    g.fillStyle=c; g.beginPath(); g.moveTo(xy[0],xy[1]);
    for(let i=2;i<xy.length;i+=2)g.lineTo(xy[i],xy[i+1]);
    g.closePath(); g.fill();
}
function light(g,x,y,w,h,color) {
    g.save(); g.translate(x,y); g.scale(w,h);
    ellipse(g,stops(g.createRadialGradient(0,0,0,0,0,1),color,'#f188171a','#e7790800'),0,0,1,1);
    g.restore();
}
function pine(g,x,y,h,r) {
    g.save();g.translate(x,y);g.scale(h/220,h/220);
    poly(g,'#352e24',-7,0,-1,-209,1,-213,8,2);
    poly(g,'#9b6837',-6,0,-1,-199,-3,1);
    // Layer short, tapered needle clusters on each whorl, in light and shade.
    for(let i=18;i>=0;i--) {
        const t=-222+i*10;
        const dark=i>10?'#16282a':'#273c36';
        for(const sign of [-1,1]){
            const w=4+(8+i*2.7)*(.68+.45*r()), far=sign*w;
            const tip=t+(21+14*r());
            poly(g,dark,0,t-5,far*.55,tip-8,far,tip,far*.8,tip+3,0,tip+5);
            for(let j=0;j<20;j++){
                const p=r(), xx=far*p, yy=t+(tip-t)*Math.sqrt(p)+12*r();
                const fill=r()<.44?dark:sign<0 && j>7 ? (r()<.4?'#a49348':'#667044'):'#30453b';
                poly(g,fill,xx,yy,xx+sign*(3+11*r()),yy+6*r(),xx+sign*5,yy+4,xx,yy+8*r());
            }
        }
    }
    g.restore();
}
function putStone(g,x,y,w,h,face) {
    const b=Math.min(w/7,h/4);
    poly(g,face,x+b,y,x+w-2,y,x+w,y+b,x+w-1,y+h-2,x+2,y+h,x,y+h-b);
    poly(g,'#fac87652',x+b,y,x+w-2,y,x+w-b,y+2,x+2,y+4,x+2,y+h-4,x,y+b);
    poly(g,'#05081362',x+2,y+h-4,x+w-b,y+h-5,x+w-2,y+3,x+w,y+2,x+w,y+h,x+2,y+h);
}
function pillar(g,x,y,moss) {
    g.save(); g.translate(x,y);
    g.fillStyle='#16171d'; g.fillRect(-37,-560,74,560);
    for(let i=0;i<11;i++) putStone(g,-36-(i%3),-50*(i+1),74,49,i%3===0?'#423937':'#383336');
    for (const [pos,w] of [[-25,126],[-48,103],[-69,92],[-360,90],[-387,115],[-409,138]])putStone(g,-w/2,pos,w,22,'#615044');
    if(moss){
        poly(g,'#242018',-18,-490,29,-490,25,-35,-6,-32);
        poly(g,'#593724',-15,-489,16,-489,9,-35,0,-34);
        for(let i=0;i<4;i++)poly(g,'#89532d',-12+i*7,-448,9,-70,-6+i*5,-170);
        g.fillStyle='#2e2925';
        for(let i=0;i<2;i++)g.fillRect(-23,-271+i*65,52,10);
    }
    g.restore();
}
function sconce(g,x,y,t) {
    const dy=5*Math.sin(t*7+x*.012)+2*Math.cos(t*18);
    g.save();g.translate(x,y);
    g.globalCompositeOperation='screen';
    light(g,0,-15,156+dy,191+dy,'#ffb73da8');
    light(g,0,-10,52+dy*.8,67-dy,'#ffc946da');
    g.restore();
    poly(g,'#ff9625',x-11,y,x-13,y-17,x-7,y-31,x-3+dy,y-50,x+4,y-22,x+9,y-32+dy,x+14,y-14,x+10,y);
    poly(g,'#fff6b8',x-7,y,x-6,y-14,x-dy*.7,y-30-dy,x+6,y-9,x+5,y);
    poly(g,'#211b1a',x-21,y,x+21,y,x+7,y+16,x+3,y+47,x-3,y+47,x-8,y+16);
    g.fillStyle='#cb8536';g.fillRect(x-21,y,42,3);
    for(let i=0;i<6;i++) {
        const a=(i*.213+t*.49)%1;
        ellipse(g,'#ffcf6d',x+Math.sin(7*i+t*3)*a*27,y-22-99*a,1.3*(1-a),3*(1-a));
    }
}

// One seamless 1280-unit strip per layer. Paint it once and translate on each frame.
function strip(draw) {
    const el=document.createElement('canvas');
    el.width=tileWidth; el.height=HEIGHT;
    const g=el.getContext('2d');
    let seed=412;
    const rnd=()=>((seed=seed*16807%2147483647)/2147483647);
    draw(g,rnd);
    return el;
}
function bank(under,city,moss,stairs) {
    return strip((g,r)=>{
        if(under) {
            for(const x of [165,800]){
                if(stairs){
                    // Above a sloped walkway the wall continues down the shaft.
                    g.fillStyle='#211c21';g.fillRect(x-38,0,76,640);
                    for(let y=0;y<640;y+=51)putStone(g,x-37,y,74,50,'#352e2f');
                }
                pillar(g,x,437,moss);
            }
            if(stairs)return;
            for(let i=0;i<90;i++) {
                const x=r()*tileWidth,y=410+r()*35,w=8+r()*35;
                poly(g,r()<.5?'#332b27':'#211f23',x,y,x+w*.4,y-w*.62,x+w,y-8,x+w,y+7);
                poly(g,'#695342',x,y,x+w*.4,y-w*.62,x+w*.62,y-w*.49);
            }
        } else if(city) {
            for(const x of [245,991]){
                pillar(g,x,431,false);
                poly(g,'#531c19',x-30,55,x+30,55,x+30,225,x,259,x-30,225);
                poly(g,'#d7a956',x,122,x+14,162,x,202,x-14,162);
                poly(g,'#863627',x,139,x+8,162,x,185,x-8,162);
                for(const d of [-27,27]){g.fillStyle='#b78438';g.fillRect(x+d,55,2,170);}
            }
        } else {
            for(const x of [110,760]) {
                pine(g,x,436,188+r()*106,r);
                pine(g,x+79,438,131+r()*83,r);
                pine(g,x-42,437,98+r()*92,r);
            }
            for(let i=0;i<14;i++){
                const x=i*58;
                poly(g,'#493528',x,383,x+63,381,x+65,391,x,395);
                poly(g,'#b4844a',x,384,x+65,381,x+65,384,x,387);
                if(i%2===0)poly(g,'#3a2a1b',x,368,x+13,365,x+11,438,x,439);
            }
        }
        const base=stops(g.createLinearGradient(0,389,0,446),under||city?'#261f1b00':'#4a592800',under||city?'#281f1e':'#565329');
        g.fillStyle=base;g.fillRect(0,389,tileWidth,65);
    });
}
function road(under,city) {
    return strip((g,r)=>{
        g.fillStyle=stops(g.createLinearGradient(0,430,0,603),under?'#312322':'#685136',under?'#604637':city?'#9d8765':'#c4985e','#433325','#181e1c');
        g.fillRect(0,436,tileWidth,210);
        if(under||city) {
            for(let j=0;j<5;j++)for(let i=-1;i<13;i++) {
                const x=i*107+(j%2)*53;
                putStone(g,x,440+j*22,106,21,under?'#a27c561d':'#dac8a440');
            }
        }
        for(let i=0;i<2400;i++){
            const x=r()*tileWidth,y=434+r()*140,w=1+Math.pow(r(),2)*18;
            ellipse(g,i%2?'#27170b44':'#e4b57548',x,y,w,1.8*r()+.2,r()*.12);
        }
        for(let i=0;i<750;i++){
            const x=r()*tileWidth,y=i%2?430+r()*17:561+r()*31,h=4+r()*24;
            if(under||city){
                if(i<18)ellipse(g,'#241d17b0',x,y,h,h*.25);
            }
            else poly(g,i%3?'#4b4c23':'#a1994d',x,y,x+h*.32,y-h,x+5,y);
        }
        if(city || under)for(let i=0;i<17;i++)putStone(g,i*76,425,75,18,'#544436');
        for(let i=0;i<11;i++) {
            const x=r()*tileWidth;
            ellipse(g,'#21160f24',x,493+r()*17,80+r()*75,5+r()*14,-.25);
        }
    });
}
function verge(under,city){
    return strip((g,r)=>{
        if(!under && !city){
            for(let n=0;n<10;n++){
                const x=54+109*n,y=590+r()*45;
                for(let i=0;i<22;i++){
                    const angle=(r()-.5)*2.1,h=28+r()*110;
                    ellipse(g,i%3?'#1e2b20':'#394022',x+Math.sin(angle)*h*.5,y-h*.28,3+r()*8,h/2,angle);
                }
                for(let i=0;i<7;i++)ellipse(g,'#d09e4f',x+r()*42,y-r()*52-33,2,3,r()*1.8);
            }
        } else {
            for(let i=0;i<18;i++)putStone(g,i*76,578+r()*23,75,77,'#251f1e');
        }
        g.fillStyle=stops(g.createLinearGradient(0,523,0,640),'#08151a00','#081317');
        g.fillRect(0,523,tileWidth,117);
    });
}

function vistas(plan) {
    const {mode,part,root,terrain}=plan;
    const night=part==='night';
    const street=night?'street-night':'street';
    const wild=night?['road-night','forest-night']:terrain==='hill'?['mountain','forest','river']:['road','forest','mountain','meadow','river'];
    const tunnel=root==='loc.mossback_warrens'?'warrens':root==='loc.glimmerdeep_grotto'?'grotto':root==='loc.old_crown_catacombs'?'crypt':'cave';
    if(mode==='gate')return ['cave'];
    if(cave.includes(mode))return [tunnel];
    if(town.includes(mode))return [street];
    if(mode==='return')return night?['road-night',street]:['road','city',street];
    return wild;
}

function repeat(g,layer,shift,width,y=0) {
    for(let x=-(shift%tileWidth);x<width;x+=tileWidth)g.drawImage(layer,x,y);
}

// One most recent terrain set (at most three 1280 × 640 RGBA strips).
// No actor, map or history references. Adjacent steps share the painted tiles.
let terrain;
function strips(under,city,moss,stairs){
    const key=[under,city,moss,stairs].join('/');
    if(terrain?.key!==key)terrain={key,layers:[
        bank(under,city,moss,stairs),stairs?null:road(under,city),verge(under,city)
    ]};
    return terrain.layers;
}

export function paintTrail(canvas,plan,pan,ready) {
    // On the return route the colonnade and town colours come into view
    // against the distant skyline. The actual destination waits for the booking.
    const under=cave.includes(plan.mode),city=town.includes(plan.mode)||plan.mode==='return';
    const stairs=plan.mode==='stairs';
    const layers=pan?[]:strips(under,city,plan.root==='loc.mossback_warrens',stairs);
    const g=canvas.getContext('2d');
    const names=vistas(plan),images=new Map();
    function load(i){
        const name=names[i%names.length];
        if(!images.has(name)){
            const image=new Image();
            if(ready)image.onload=ready;
            image.src=new URL('./scenery/'+name+'.webp',import.meta.url).href;
            images.set(name,image);
        }
        return images.get(name);
    }
    load(0);
    function backdrop(image,w,seconds,opacity=1){
        if(!image.naturalWidth)return;
        const width=Math.max(w,HEIGHT*1.5)*1.13;
        const height=width/1.5;
        g.globalAlpha=opacity;
        g.drawImage(image,(w-width)*(.5+.43*Math.sin(seconds*.18)),(HEIGHT-height)*.46,width,height);
        g.globalAlpha=1;
    }
    return function draw(seconds,width,height,xFraction,walked) {
        const scale=Math.min(1.5,window.devicePixelRatio || 1,1800/width,1100/height);
        const wp=Math.round(width*scale),hp=Math.round(height*scale);
        if(canvas.width!==wp || canvas.height!==hp){canvas.width=wp;canvas.height=hp;}
        const w=wp*HEIGHT/hp, x=xFraction*w;
        g.setTransform(hp/HEIGHT,0,0,hp/HEIGHT,0,0);
        g.fillStyle=under?'#2f2220':'#355852';g.fillRect(0,0,w,HEIGHT);
        const slot=Math.floor(seconds/11),inSlot=seconds%11;
        backdrop(load(slot),w,seconds);
        if(names.length>1 && inSlot>6) backdrop(load(slot+1),w,seconds,clamp((inSlot-8)/3));
        if(!pan) {
            const shift=walked*.70;
            repeat(g,layers[0],shift,w);
            if(under) {
                for (let xx=-(shift%tileWidth);xx<w+180;xx+=tileWidth)
                    for (const dx of [165,800])sconce(g,xx+dx,236,seconds);
            }
            if(stairs){
                const rise=plan.descent ? .19 : -.19;
                for(let k=-1;k<=Math.ceil(w/60)+1;k++) {
                    const a=60*k-(walked%60);
                    // Depend on screen position only. Wrapping a tile behind
                    // the camera must not shift the whole flight vertically.
                    const y=floor-6+(a+30-x)*rise;
                    g.fillStyle='#292223';g.fillRect(a,y,61,650-y);
                    putStone(g,a,y,60,21,'#624f40');
                    putStone(g,a,y+21,60,26,'#393030');
                }
            }else repeat(g,layers[1],walked,w);
            repeat(g,layers[2],walked*1.35,w);
            if(!under && plan.part!=='day') {
                g.fillStyle=plan.part==='night'?'#11254477':'#a44f3225';
                g.fillRect(0,0,w,HEIGHT);
            }
        }
        ellipse(g,'#120e0b48',x,floor+3,71,10);
        ellipse(g,'#100d0b6d',x,floor+2,49,6);
        for(let i=0;i<46;i++){
            const p=(seconds*.07+i*.23)%1;
            const y=520-p*450;
            const px=(i*1113.35+Math.sin(seconds*1.1+i)*12-walked*.17)%(w+10);
            g.globalAlpha=Math.sin(p*Math.PI)*.82;
            ellipse(g,under?'#ffb358':'#fff2a1',px<0?px+w:px,y,(i%3+1)*.6,1.5);
        }
        if(!pan && !plan.quiet)for(let i=0;i<16;i++){
            const p=(seconds*1.32+i/16)%1;
            g.globalAlpha=(1-p)*.33;
            ellipse(g,'#f2cea2',x-18-p*(80+i*3),floor-4-p*p*(4+i*2),3+p*13,1+p*7);
        }
        g.globalAlpha=1;
    };
}
