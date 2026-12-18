import { mix, ease, noise, glow, paint, polygon, star } from './combat-fx-light.js';

// A measured wake stays on the prop. The larger gesture is a perspective
// stroke projected across the visible contact group, not another attack.
function echo(c,{source,colors},alpha){
    const trace=source.trace;
    if(!trace || trace.length<2)return;
    for(let i=1;i<trace.length;i++){
        const a=trace[i-1],b=trace[i];
        if(!a.tip || !b.tip || !a.grip || !b.grip)continue;
        const p=i/(trace.length-1);
        polygon(c,[a.tip.x,a.tip.y,b.tip.x,b.tip.y,b.grip.x,b.grip.y,a.grip.x,a.grip.y]);
        paint(c,colors[1],0,.31*p*alpha);
        c.beginPath();c.moveTo(a.tip.x,a.tip.y);c.lineTo(b.tip.x,b.tip.y);
        paint(c,colors[2],2,p*.88*alpha);
    }
}

function cubic(p0,p1,p2,p3,t){
    const s=1-t;
    return s*s*s*p0+3*s*s*t*p1+3*s*t*t*p2+t*t*t*p3;
}

function projected(d){
    const {source,targets,r,variant:v,fx,strike}=d;
    const wide=fx==='cleave',heavy=fx==='heavy',swift=['fang','cut','quick','razor','guarded'].includes(fx);
    const dir=source.facing || 1;
    const grip=source.grip || {x:source.x+dir*.42*r,y:source.y};
    const tip=source.tip || grip;
    const limit=Math.max(...targets.map(a=>(a.x-grip.x)*dir));
    const near=Math.min(...targets.map(a=>(a.x-grip.x)*dir));
    const y=targets.reduce((sum,t)=>sum+t.y,0)/targets.length;
    const reach=wide ? .82 : swift ? .34 : .56;
    // The local axis follows the actor. A flanked cleave includes both ends
    // of the group even if some projected targets fall behind the grip.
    const end=limit+r*reach;
    const flanked=wide && near<0;
    const begin=flanked ? near-r*.33 : (tip.x-grip.x)*dir;
    const span=Math.max(.38*r,end-begin);
    const local=(u,h)=>[grip.x+dir*(begin+span*u),y+r*h];
    const side=v==='rising' || v==='low' || (!v && fx==='razor') || (!v && strike%2) ? -1 : 1;
    // Each tuple describes two cubic control points and a follow-through.
    // The horizontal sweep bows towards the foreground. An upswing curls
    // from below and the descending shell folds towards its lower lip.
    let curve;
    if(wide) {
        if(v==='rising')curve=[0,.29,.88,1.01,.91,-.44,-.91];
        else if(v==='falling')curve=[0,-.82,.38,-.88,.8,-.25,.78];
        else curve=[0,-.32,.44,1.08,.94,.46,-.47];
    }else if(v==='level' || (fx==='quick' && v!=='rising')){
        curve=v==='level'?[0,-.17,.23,.26,.81,.24,-.12]:[0,.13,.5,-.51,.79,-.08,.24];
    }else if(heavy){
        if(v==='shoulder')curve=[0,-.71,.56,-.92,.59,.56,.63];
        else if(v==='low')curve=[0,.62,.47,.77,.71,-.07,-.52];
        else curve=[.07,-1.08,.84,-1.1,.61,.27,.87];
    }else if(fx==='charge'){
        curve=v==='shoulder'?[0,-.53,.61,-.58,.84,.59,.4]:
            v==='low'?[0,.65,.56,.42,.71,-.22,-.57]:[0,.29,.43,-.22,.84,-.23,-.24];
    }else if(fx==='cut'){
        curve=v==='reverse'?[.05,.46,.99,.38,.77,-.27,-.55]:
            v==='low'?[0,.54,.51,.65,.8,.2,-.18]:[0,-.32,.48,-.4,.9,.13,.21];
    }else if(fx==='guarded'){
        curve=v==='high'?[0,-.68,.74,-.77,.99,.09,.19]:
            v==='low'?[0,.29,.88,.48,.97,.05,-.22]:[.02,-.26,.82,-.45,.95,.29,.51];
    }else{
        const h=fx==='razor'?1:.72;
        curve=[0,-side*h,.62,-side*.63,.75,side*.38,side*h];
    }
    const [x0,h0,x1,h1,x2,h2,h3]=curve;
    const depth=wide?.41:heavy?.33:fx==='razor'?.18:swift?.108:.22;
    const thick=wide ? v==='rising'?1.14:v==='falling'?-1.06:1 : side;
    const path=(u,layer=0)=>{
        const x=cubic(flanked?x0:0,x1,x2,1,u);
        // Keep the crest of the falling arc above the group as the
        // wrist drops. Only the short wake follows the recovering blade.
        const falling=wide && v==='falling';
        const start=flanked?h0:(tip.y-y)/r;
        const crest=falling?Math.min(h0,start):start;
        const h=cubic(crest,h1,h2,h3,u)+(start-crest)*(1-u)**5;
        const edge=depth*Math.sin(Math.PI*u)*layer*thick;
        if(falling){
            // Offset across the stroke, so its width survives the turn.
            const slope=.16+u*1.08;
            return local(x-edge*slope*r/span,h+edge);
        }
        return local(x+edge*.32,h+edge);
    };
    return {path,grip,tip};
}

function shell(c,from,path,p,colors){
    const [x,y]=path(p);
    const shading=c.createLinearGradient(from.x,from.y,x,y);
    shading.addColorStop(0,colors[0]+'03');
    shading.addColorStop(.64,colors[1]+'55');
    shading.addColorStop(1,colors[2]+'0a');
    c.beginPath();c.moveTo(from.x,from.y);
    for(let i=0;i<=28;i++)c.lineTo(...path(i*p/28,.08));
    c.closePath();paint(c,shading);
}

function brush(c,curve,lo,hi,kind,colors,r){
    // Sharpen the moving leading edge as well as the dissolving tail.
    const path=(u,h=0)=>curve(u,h*ease((hi-u)*9)*ease((u-lo)*10));
    const [shade,light,edge]=colors;
    const start=path(lo),end=path(hi);
    const gradient=c.createLinearGradient(...start,...end);
    gradient.addColorStop(0,shade+'00');
    gradient.addColorStop(.37,shade+'98');
    gradient.addColorStop(.74,light+'dc');
    gradient.addColorStop(1,edge);
    const line=(a,b,h)=>{
        for(let i=0;i<=32;i++)c.lineTo(...path(mix(a,b,i/32),h));
    };
    const stroke=(a,b,h,color,width,alpha)=>{
        c.beginPath();line(a,b,h);paint(c,color,width,alpha);
    };
    const thorn=kind==='quill';
    const width=thorn?.45:1;
    c.beginPath();line(lo,hi,0);line(hi,lo,-width);
    c.closePath();paint(c,gradient,0,.91);
    if(kind==='prism'){
        // Glass facets catch the light separately as the front passes.
        for(let i=0;i<8;i++){
            const t=mix(lo,hi,i/8),u=mix(lo,hi,(i+1)/8);
            polygon(c,[...path(t),...path(u),...path((t+u)*.5,-1)]);
            paint(c,i%2 ? light : edge,0,.26);
        }
    }
    stroke(lo,hi,0,light,r*.135,.28);
    stroke(lo,hi,0,edge,Math.max(1.7,r*.034),1);
    stroke(mix(lo,hi,.57),hi,0,'#ffffff',r*.017,1);
    if(thorn){
        for(let i=0;i<5;i++){
            const a=noise(i)*.46,b=.44+noise(i+9)*.54;
            stroke(mix(lo,hi,a),mix(lo,hi,b),i%2?.24+i*.2:-.86-i*.25,
                i%2 ? light : edge,1.6,.72);
        }
    }else{
        stroke(lo,hi,-1,light,1.6,.67);
        stroke(mix(lo,hi,.11),mix(lo,hi,.9),.29,edge,1.35,.86);
    }
    glow(c,end[0],end[1],r*.46,light,.59);
}

export function sweep(c,d){
    const {fx,colors,r,age,flight,variant}=d;
    const swift=['quick','cut','razor','guarded'].includes(fx);
    const wide=fx==='cleave';
    const style=d.parts?.steel || (swift?'quill':wide?'prism':'steel');
    const duration=wide?.42:fx==='heavy'?.38:swift?.21:.27;
    if(style==='off' || age>=duration || flight<=0)return;
    const {path,grip,tip}=projected(d);
    const tail=ease(age/duration);
    const progress=.89*flight**1.88+.11*ease(age/.15);
    const lo=wide && variant==='falling' ? ease(age/.14)*.25+tail*.54 : tail*.79;
    c.save();
    c.globalAlpha*=ease(flight*1.63)*(1-tail);
    echo(c,d,1-ease(age/.12));
    if(wide && variant==='falling'){
        // A single fan opens from the prop and clears with the trailing edge.
        if(age<.18){
            c.save();
            c.globalAlpha*=1-ease(age/.18);
            shell(c,tip,path,progress,colors);
            c.restore();
        }
    }else if(wide || fx==='heavy')shell(c,grip,path,progress,colors);
    brush(c,path,lo,progress,style,colors,r);
    if(fx==='razor' && variant==='cross'){
        const s=Math.min(1,progress*.79);
        const [x,y]=path(.59);
        const diagonal=(u,k=0)=>[x+r*(u-.5)*1.62,y-r*(u-.5)*1.53+k*r*.14*Math.sin(Math.PI*u)];
        brush(c,diagonal,lo*.69,s,'quill',colors,r*.77);
    }
    if(fx==='heavy' || wide)star(c,tip.x,tip.y,r*.2,colors[2],-.42);
    c.restore();
}
