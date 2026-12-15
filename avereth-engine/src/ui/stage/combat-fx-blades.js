import { mix, clamp, ease, glow, paint, polygon, star } from './combat-fx-light.js';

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
            const clearance=ease(f*6)*ease((1-f)*6);
            return {x:start.x+dx*f,y:y+Math.max(0,ceiling-y)*.85*clearance};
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
            const lift=high ? radius*(.99-.43*span**2-.42*odd) :
                rising ? radius*(.48-u*.64) : radius*(.14-.8*u);
            const y=high ? dy : dy+radius*u*.63;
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

export function arrow(c,{source,targets,flight,age,r,colors}){
    if(flight<=0 || age>.12)return;
    const start=source.launch || source.tip || source;
    const [,light,edge]=colors;
    const end=targets[0], dx=end.x-start.x,dy=end.y-start.y;
    const lift=Math.min(r,Math.hypot(dx,dy)*.23)*.42;
    const x=mix(start.x,end.x,flight),y=mix(start.y,end.y,flight)-Math.sin(Math.PI*flight)*lift;
    const w=r*.96;
    c.save();
    c.globalAlpha*=1-ease(age/.12);
    c.beginPath();
    for(let i=0;i<=16;i++){
        const p=clamp(flight-.35+i*.35/16);
        c.lineTo(start.x+dx*p,start.y+dy*p-Math.sin(Math.PI*p)*lift);
    }
    paint(c,light,2,.48);
    c.translate(x,y);
    c.rotate(Math.atan2(dy-Math.cos(flight*Math.PI)*Math.PI*lift,dx));
    glow(c,-w*.4,0,w*.93,light,.48,.31);
    polygon(c,[0,0,-w*.24,-w*.067,-w*.19,0,-w*.24,w*.067]);
    paint(c,edge);paint(c,'#222333',.84);
    c.beginPath();c.moveTo(-w*.18,0);c.lineTo(-w,0);
    paint(c,'#372017',4);paint(c,'#edc290',1.8);
    for(const side of [-1,1]){
        polygon(c,[-w*.72,0,-w*.90,side*w*.076,-w,side*w*.076,-w*.96,0]);paint(c,light);
    }
    c.restore();
}
