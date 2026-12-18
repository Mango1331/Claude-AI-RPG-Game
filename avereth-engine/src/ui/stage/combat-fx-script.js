// Nachtfalter ornament. All measures are in the native caster, flight or
// contact space supplied by the score. The moving tip stays at (0,0).
import {tau,paint,polygon,glow,gem,star} from './combat-fx-light.js';

export function dial(c,x,y,r,t,[shade,gold,white],wind,grand){
    c.save();
    c.translate(x,y);
    c.scale(1-.31*wind,1);
    c.rotate(t*.79);
    for(const n of [.55,.74,1]){
        c.beginPath();c.arc(0,0,n*r,0,tau);
        paint(c,shade,4,.65);paint(c,n===1?white:gold,1.35);
    }
    const count=grand?10:6;
    for(let i=0;i<count;i++){
        c.rotate(tau/count);
        c.beginPath();c.arc(0,0,1.07*r,.04,tau/count-.04);
        paint(c,gold,2.4);
        const a=tau*2/count;
        c.beginPath();c.moveTo(.74*r,0);c.lineTo(.74*r*Math.cos(a),.74*r*Math.sin(a));
        paint(c,white,1.45,.88);
        const d=r*(1.09+.18*wind);
        gem(c,d,0,r*.18,r*.042,gold);
        star(c,.97*r,0,r*.11,white);
    }
    c.rotate(-t*1.95);
    for(let i=0;i<(grand?36:12);i++){
        c.rotate(tau/(grand?36:12));
        c.beginPath();
        c.moveTo(-.055*r,.81*r);c.lineTo(.047*r,.93*r);
        c.lineTo(.01*r,.85*r);c.lineTo(-.047*r,.93*r);
        if(i%3)c.lineTo(.045*r,.81*r);
        paint(c,i%2?white:gold,1.65);
    }
    if(grand){
        c.rotate(t);
        c.beginPath();c.ellipse(0,0,1.68*r,.62*r,0,0,tau);
        paint(c,gold,1.5);
        for(const s of [-1,1]){
            glow(c,s*r*1.68,0,r*.51,shade,.9);
            star(c,s*r*1.68,0,r*.25,white,t);
        }
    }
    c.restore();
}

export function firebird(c,{radius:r,length,colors:[shade,gold,white],time,detail}){
    if(!r)return;
    const k=Math.min(r/23,length/304);
    c.save();c.scale(k,k);c.translate(-76,0);
    glow(c,-35,0,135,gold,.74);
    for(const sign of [-1,1]){
        c.save();c.scale(1,sign);
        for(let i=0;i<10;i+=detail>.6?1:2){
            const d=159-i*7+27*Math.cos(time*7+i*.14);
            c.save();c.translate(-i*3,-i*3);
            c.rotate(-2.87+i*.09+.26*Math.sin(time*8-.45));
            const ramp=c.createLinearGradient(0,0,d,0);
            ramp.addColorStop(0,white);ramp.addColorStop(.52,gold);ramp.addColorStop(1,shade+'18');
            c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(52,-24,d,-29);
            c.quadraticCurveTo(37,21,0,0);
            paint(c,ramp);paint(c,i%2?gold:shade,1.55);
            c.restore();
        }
        c.restore();
    }
    polygon(c,[-97,0,-12,-12,11,-9,32,-27,25,-10,76,0,48,7,42,18,40,8,10,15,-52,10]);
    paint(c,white);star(c,32,-3,6,shade);c.restore();
}

export function eclipse(c,{radius:r,colors:[shade,gold,white],time,detail}){
    if(!r)return;
    c.save();c.translate(-r,0);
    glow(c,0,0,r*2.6,shade,.97);
    c.beginPath();c.arc(0,0,r,0,tau);paint(c,'#130d2d');paint(c,gold,3);
    c.rotate(time*2);
    c.beginPath();c.arc(0,0,r,-.7,2.92);paint(c,white,4);
    star(c,r,0,r*.57,white);
    const n=Math.ceil(22*detail);
    for(let i=0;i<n;i++){
        c.rotate(tau/n);
        const d=r*(1.44+.24*Math.cos(i*3.1+time*8));
        c.beginPath();c.moveTo(r,0);c.quadraticCurveTo(d,.15*r,d,r*.68);
        paint(c,i%3?gold:white,1.7);
    }
    c.restore();
}

export function petals(c,{radius:r,colors:[shade,gold,white],p,detail}){
    const n=Math.ceil(14*detail),open=Math.sin(Math.PI*p**.56);
    c.save();c.globalAlpha*=open;
    for(let i=0;i<n;i++){
        const d=(1-(1-p)**4)*r*(.94+.34*Math.sin(i*37)),a=tau*i/n+p*.76;
        c.save();c.translate(d*Math.cos(a),d*.76*Math.sin(a)-p*r*.56);
        c.rotate(a+p*3.3);
        const l=r*.5*open;
        c.beginPath();c.moveTo(0,0);c.quadraticCurveTo(l*.7,-l*.53,l,0);c.quadraticCurveTo(l*.42,l*.4,0,0);
        paint(c,i%2?gold:shade,0,.79);paint(c,white,1.4);
        star(c,0,0,l*.22,white);c.restore();
    }
    c.restore();
}

export function prisms(c,{radius:r,colors:[shade,gold,white],p,floor,detail}){
    const n=Math.ceil(4*detail),open=Math.sin(Math.PI*p**.54);
    c.save();c.globalAlpha*=open;
    for(let i=-n;i<=n;i++){
        const h=r*(.85+.9*Math.cos(i*2.5)**2)*open;
        const w=r*.13;
        c.save();c.translate(i*r*.87/n,floor*.69);c.rotate(.32*i/n);
        polygon(c,[-w,0,-w,-h*.67,0,-h,w,-.78*h,w,0]);
        paint(c,shade,0,.62);paint(c,gold,1.7);
        polygon(c,[-w,-h*.67,0,-h,0,-.52*h]);paint(c,white);
        if(i%2)star(c,0,-h,r*.087,white,p);
        c.restore();
    }
    c.restore();
}
