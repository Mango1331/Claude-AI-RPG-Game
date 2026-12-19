import { mix, clamp, ease, glow, paint, polygon, star } from './combat-fx-light.js';
import { night, gold, steel, sun } from './cast-palette.js';

// One narrow core per recorded contact. The other glints are the expanding
// fan around it. They have no target and disperse well before impact.
export function bladeFlights({source,targets,r,flight,age,variant,detail}) {
    if(!targets.length || flight<=0 || age>=.13)return [];
    const start=source.launch || source.grip || source.tip || source;
    const high=variant==='high',rising=variant==='rising';
    const out=[];
    const sorted=[...targets].sort((a,b)=>a.x-b.x);
    function blade(to,dx,dy,lift,p,length,alpha,lane=0){
        if(p<=0 || alpha<=0)return;
        // Leave the nameplates clear even with an overhead release.
        const ceiling=Math.min(start.y,source.y-r*1.08);
        const axis=f=>{
            const y=start.y+dy*f-Math.sin(Math.PI*f)*lift+lane*Math.sin(Math.PI*f*2);
            const v=Math.max(0,ceiling+.42*r-y);
            const rounding=(v-r*.42*Math.tanh(v/(.42*r)))*ease(f*6)*ease((1-f)*6);
            return {x:start.x+dx*f,y:y+rounding};
        };
        const {x,y}=axis(p);
        const vy=(axis(p+.001).y-axis(p-.001).y)*500;
        out.push({x,y,to,length,alpha,angle:Math.atan2(vy,dx),
            back:axis(Math.max(0,p-.29)),mid:axis(Math.max(0,p-.15))});
    }
    const side=a=>Math.sign(a.x-source.x) || source.facing || 1;
    const n=detail<1 ? 7 : 12;
    for(const dir of [-1,1]){
        const row=sorted.filter(t=>side(t)===dir);
        if(!row.length)continue;
        const far=dir===1 ? row.at(-1) : row[0];
        const distance=Math.abs(far.x-start.x);
        const radius=Math.min(r*1.13,Math.max(r*.69,distance*.36));
        // A peacock fan, a rising succession of hooks or a hanging crown.
        for(let i=0;i<n;++i){
            const u=2*(i+.5)/n-1;
            const odd=i%2,span=Math.abs(u);
            const delay=rising ? (u+1)*.172 : high ? odd*.15 : .04*span+odd*.076;
            const p=clamp((flight-delay)/(1-delay));
            const opacity=ease(p*5)*(1-ease((flight-.65)/.28));
            const reach=high ? .69+.33*u : rising ? .77+.23*u : 1-.27*span*span-odd*.124;
            const dy=far.y-start.y;
            const dx=dir*distance*reach;
            const lift=high ? radius*(1.26-.49*span**2-.54*odd) :
                rising ? radius*(.48-u*.64) : radius*(.14-.8*u);
            const y=high ? dy+radius*.67 : dy+radius*u*.63;
            blade(null,dx,y,lift,p,r*(odd?.53:.65),opacity*(odd?.84:1),rising ? radius*.19 : 0);
        }
    }
    for(const [i,t] of sorted.entries()){
        const dx=t.x-start.x,dy=t.y-start.y;
        const lift=Math.min(1.37*r,Math.abs(dx)*.45)*(high?1.12:rising?.57:(i%2?.13:-.13));
        blade(t,dx,dy,lift,flight,r*.74,ease(flight*5)*(1-ease(age/.13)));
    }
    return out;
}

function dart(c,kind,w,[shade,light,edge]){
    const outline='#111832';
    const facet=(color,...coords)=>{polygon(c,coords);paint(c,color);};
    c.save();
    c.scale(w,w);
    if(kind==='shard'){
        facet(shade,0,0,-.67,-.16,-1,0,-.7,.16);
        facet(light,0,0,-.72,.13,-.81,0);
        facet(edge,0,0,-.68,-.122,-.84,0);
        facet('#ffffff',0,0,-.63,-.066,-.68,.016);
    }else{
        // Ink keyline keeps a little thrown blade readable on bright roads.
        facet(outline,-1,.067,-.99,-.067,-.71,-.06,-.76,-.15,-.66,-.16,-.6,-.07,
            -.43,-.11,0,0,-.4,.11,-.61,.08,-.66,.15,-.76,.14,-.71,.06);
        facet('#d69147',-.97,-.039,-.68,-.039,-.68,.039,-.97,.039);
        facet('#ffdf9a',-.71,-.14,-.63,-.05,-.63,.05,-.71,.14,-.69,0);
        if(kind==='crescent'){
            c.beginPath();c.moveTo(-.64,0);
            c.quadraticCurveTo(-.19,.18,0,-.22);
            c.quadraticCurveTo(-.21,-.08,-.62,-.09);
            paint(c,light);paint(c,outline,.036);
            c.beginPath();c.moveTo(-.61,.03);c.quadraticCurveTo(-.17,.146,0,-.22);
            paint(c,edge,.035);
        }else{
            facet(light,0,0,-.46,.08,-.62,.05,-.62,-.05,-.46,-.08);
            facet(edge,0,0,-.46,-.08,-.62,-.05,-.54,0);
            facet(shade,-.13,0,-.5,.04,-.55,0);
            facet('#ffffff',-.61,-.04,-.46,-.087,0,0,-.46,-.051);
        }
    }
    c.restore();
}

export function fan(c,d){
    const kind=d.parts?.blade || 'blade';
    if(kind==='off')return;
    const [,light,edge]=d.colors;
    for(const a of bladeFlights(d)){
        c.save();c.globalAlpha*=a.alpha;
        const tint=c.createLinearGradient(a.back.x,a.back.y,a.x,a.y);
        tint.addColorStop(0,light+'00');tint.addColorStop(.58,light+'94');tint.addColorStop(1,edge);
        c.beginPath();c.moveTo(a.back.x,a.back.y);
        c.quadraticCurveTo(a.mid.x,a.mid.y,a.x,a.y);
        paint(c,light,a.length*.105,.19);paint(c,tint,a.length*.032);
        c.translate(a.x,a.y);c.rotate(a.angle);
        glow(c,-a.length*.39,0,a.length*.71,light,.59,.48);
        dart(c,kind,a.length,d.colors);
        if(a.to)star(c,-a.length*.26,-a.length*.04,a.length*.27,edge,.35);
        c.restore();
    }
}

// The outgoing drawing inherits both ends and the length of the SVG shaft.
// Its first tangent is the release angle, including on mirrored figures.
export function arrow(c,{source,targets,flight,wind,age,r,colors,parts,variant}){
    const tip=parts?.fletching;
    const power=variant==='power',reed=variant==='reed';
    const tint=tip==='frost'?'#86faff':tip==='barbed'?'#ff7850':tip==='piercing'?'#ffda78':reed?'#93ffba':colors[1];
    if(wind<1 || age>.12)return;
    const tail=source.launch || source.tip || source;
    const x0=tail.endX ?? tail.x+(source.facing || 1)*r*.96;
    const y0=tail.endY ?? tail.y;
    const vx=x0-tail.x,vy=y0-tail.y;
    const to=targets[0], dx=to.x-x0,dy=to.y-y0;
    const span=Math.hypot(vx,vy) || r*.96;
    const rise=Math.abs(dx*vy/(vx || 1))<r ? dx*vy/(vx || 1) : 0;
    const curve=t=>y0+rise*t+(dy-rise)*t*t-Math.min(r,Math.abs(dx)*.24)*(power?.045:variant==='highBow'?.48:reed?.10:.19)*Math.sin(Math.PI*t)**2;
    const angle=Math.atan2((curve(flight+.001)-curve(flight-.001))*500,dx);
    const launch=Math.atan2(vy,vx);
    const aim=launch+Math.atan2(Math.sin(angle-launch),Math.cos(angle-launch))*ease(flight*6);
    c.save();
    c.globalAlpha*=1-ease(age/.12);
    c.beginPath();
    for(let i=0;i<=16;i++){
        const p=clamp(flight-.35+i*.35/16);
        c.lineTo(mix(x0,to.x,p),curve(p));
    }
    paint(c,tint,power?4:2,.58);
    if(tip||reed||power)for(let k=1;k<=6;k++){
        const t=flight-.052*k;
        if(t<=0)continue;
        const x=mix(x0,to.x,t),y=curve(t);
        if(tip==='frost')star(c,x,y+r*.08*Math.sin(k*2),r*(7-k)*.017,tint,flight*6+k);
        else{
            const sign=k%2?-1:1;
            c.beginPath();c.moveTo(x,y);
            c.lineTo(x-Math.sign(dx)*r*.14,y+sign*r*(tip==='barbed'?.14:.06));
            paint(c,tint,2,1-k/7);
        }
    }
    c.translate(mix(x0,to.x,flight),curve(flight));
    c.rotate(aim);
    glow(c,-span*.4,0,span*.93,tint,.48*ease(flight*4),.31);
    c.scale(span/85,span/85);
    c.beginPath();c.moveTo(-85,0);c.lineTo(-9,0);
    paint(c,night,3.3);paint(c,gold,1.8);
    polygon(c,[-13,-4,0,0,-13,4,-11,0]);
    paint(c,tip?tint:steel);paint(c,night,2);
    if(tip==='piercing'){polygon(c,[-24,-2,0,0,-24,2]);paint(c,sun);}
    if(tip==='barbed'){polygon(c,[-19,-7,-8,0,-19,7,-14,0]);paint(c,tint);}
    polygon(c,[-11,-3,-1,0,-10,0]);paint(c,sun);
    polygon(c,[-84,0,-89,-4,-79,-4,-73,0,-79,4,-89,4]);paint(c,sun);
    c.restore();
}
