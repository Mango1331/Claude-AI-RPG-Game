import {ease,paint,polygon,star,glow} from './combat-fx-light.js';

// Local glints, never colliders. Folded Road is drawn at the caster's
// current projection on either side of the booked change of band.
export function signature(c,{variant:v,source:s,hand,r,wind,age,progress,flight,detail,time,fx}){
    if(!['bell','wake','fold','blind','sight','feint','dive','soar','power','aim','reed'].includes(v))return;
    c.save();
    c.translate(s.x,s.y);
    c.scale(s.facing||1,1);
    const gold='#ffe090',ice='#99f7ff';
    c.globalAlpha*=ease(wind*1.6)*(1-ease(age/.64));
    if(v==='fold'){
        for(const side of [-1,1]){
            c.save();
            c.scale(side,1);
            const open=Math.abs(1-2*flight),x=r*(.16+.77*open);
            polygon(c,[0,-r,x,-1.34*r,x,1.04*r,0,r*.8]);
            paint(c,'#5348c6',0,.21);paint(c,ice,1.5,.75);
            for(let i=1;i<=5;i++){
                c.beginPath();c.moveTo(.13*x,r*(i*.24-.84));c.lineTo(.85*x,r*(i*.24-1.08));
                paint(c,i===2?gold:ice,1.5,.85);
            }
            c.restore();
        }
    }else if(v==='bell'){
        c.translate(r*.68,-r*.17);
        c.scale(.44,1);
        for(let i=0;i<3;i++){
            const size=r*(.43+.22*i+.4*ease(age/.48));
            c.beginPath();c.arc(0,0,size,-2.62+time,2.38+time);
            paint(c,gold,2.5);
            star(c,size*Math.cos(time-2.62),size*Math.sin(time-2.62),r*.12,gold,time);
        }
    }else if(v==='wake'||v==='blind'||v==='feint'){
        const a=v==='wake'?gold:'#6de7d1';
        c.globalAlpha*=ease(progress*8);
        for(let i=0;i<(detail<1?3:6);i++){
            const x=r*(flight*.87-.42-i*.16);
            const y=r*(.82-i*.22);
            c.beginPath();c.moveTo(x-r*.6,y-r*.12);c.quadraticCurveTo(x,y+r*.11,x+r*.54,y);
            paint(c,a,1+i*.36,.8-i*.11);
        }
    }else if(v==='soar'||v==='dive'){
        c.globalAlpha*=1-ease(flight*3);
        c.translate((hand.x-s.x)*(s.facing||1),hand.y-s.y);
        c.scale(1,v==='soar'?-1:1);
        for(let i=0;i<5;i++){
            const d=r*(.2+i*.12)*wind;
            c.beginPath();c.moveTo(0,0);c.bezierCurveTo(-d,0,-d,-d*.7,-d*.66,-d);
            paint(c,i%2?gold:'#ff7643',3-i*.4);
        }
    }else if(fx==='bow'||v==='sight'){
        c.globalAlpha*=1-ease(flight*3);
        const color=v==='reed'?'#89ffb0':v==='power'?'#ff9b69':gold;
        c.translate(r*1.04,v==='reed'?-r*.17:-r*.42);
        c.scale(.34,1);
        for(let k=0;k<3;k++){
            c.beginPath();c.arc(0,0,(1.18-wind*.76)*r,time+k*2.094,time+k*2.094+1.62);
            paint(c,color,3);
        }
    }
    c.restore();
}

export function imprint(c,{parts,age,r,source,variant},target){
    const type=parts.fletching;
    if(!type && variant!=='power' || age>.55)return;
    const ice=type==='frost',barb=type==='barbed',u=ease(age/.55);
    const color=ice?'#8bfcff':barb?'#ff7850':'#ffd78b';
    c.save();
    c.globalAlpha*=1-u;
    c.translate(target.x,target.y);
    c.scale(source.facing||1,1);
    glow(c,0,0,r*.49,color,.54);
    for(let i=-2;i<=2;i++){
        c.save();c.rotate(i*(ice?.83:barb?.69:.21)+(barb?Math.PI:0));
        c.translate(r*.38*u,0);
        const len=r*(.65-.1*Math.abs(i));
        polygon(c,[0,0,len*.3,-3,len,0,len*.3,3]);
        paint(c,color);paint(c,'#fffada',1);
        c.restore();
    }
    c.restore();
}
