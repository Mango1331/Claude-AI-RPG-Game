// Transparent canvas over the actors. All variation is deterministic decoration.
// The impact list comes from individual strikes, including a split-area cast.
const tau=2*Math.PI;
const clamp=t=>Math.max(0,Math.min(1,t));
const noise=i=>Math.abs(Math.sin(i*129.41+42.63)*48329.12)%1;
function glow(c,x,y,r,color,intensity=1) {
    if(r<=0 || intensity<=0)return;
    const g=c.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,color);
    g.addColorStop(.38,color+'72');
    g.addColorStop(1,color+'00');
    c.save();
    c.globalAlpha*=intensity;
    c.fillStyle=g;
    c.fillRect(x-r,y-r,2*r,2*r);
    c.restore();
}
function stroke(c,color,w=1) {
    c.strokeStyle=color;
    c.lineWidth=w;
    c.stroke();
}
function ring(c,x,y,r,t,color) {
    c.save();
    c.translate(x,y);
    c.rotate(t*1.65);
    c.beginPath();c.arc(0,0,r,0,tau);c.arc(0,0,r*.80,tau,0,true);
    stroke(c,color,1.6);
    for(let i=0;i<16;i++) {
        c.rotate(tau/16);
        c.beginPath();c.moveTo(0,-r*.95);c.lineTo(0,-r*.86);
        if(i%2===0){c.lineTo(r*.046,-r*.91);c.lineTo(-r*.046,-r*.91);}
        stroke(c,color,1.5);
    }
    for(let i=0;i<2;i++) {
        c.rotate(tau/6);
        c.beginPath();
        for(let j=0;j<=3;j++) {
            const a=tau*j/3;
            c.lineTo(r*.78*Math.cos(a),r*.78*Math.sin(a));
        }
        stroke(c,color+'9b',1.3);
    }
    c.restore();
}
function burst(c,x,y,r,p,color,n) {
    if(p<0 || p>=1)return;
    c.save();
    c.translate(x,y);
    for(let i=0;i<n;i++) {
        const a=tau*noise(i*3),u=Math.sin(a),v=Math.cos(a);
        const t=clamp(p*(1+noise(i+2)*.7)),d=(.13+noise(i*3+1))*r*(1-(1-t)**3);
        const l=(1-t)*r*(.035+noise(i+7)*.15);
        c.globalAlpha=(1-t)*.94;
        c.beginPath();
        c.moveTo(u*d,v*d+r*.31*t*t);
        c.lineTo(u*(d+l),v*(d+l)+r*.31*t*t);
        stroke(c,i%3?color:'#fff1d2',1+3*noise(i+1));
    }
    c.restore();
}

// A tapered, two-edged molten lance with a solid core, hot barbs, streaming
// tongues of flame and trailing cinders. Orient to both actors in screen space.
function lance(c,from,to,t,power) {
    const dx=to.x-from.x,dy=to.y-from.y,len=Math.hypot(dx,dy);
    const flight=clamp((t-.53)/.47),tip=flight*len;
    const L=Math.min(305,Math.max(100,len*1.04),len*1.15+30)*power;
    c.save();
    c.translate(from.x,from.y);
    c.rotate(Math.atan2(dy,dx));
    c.translate(tip,-Math.sin(flight*Math.PI)*Math.min(38,len*.19));
    const size=clamp(flight*1.95);
    c.scale(size,size);
    glow(c,-L*.20,0,L*.50,'#f74109',.78);
    const heat=c.createLinearGradient(-L,0,0,0);
    heat.addColorStop(0,'#ff440000');heat.addColorStop(.58,'#ff3e00');heat.addColorStop(.88,'#ffb229');heat.addColorStop(1,'#fff0c1');
    for(let i=0;i<7;i++) {
        const sign=i%2?1:-1,start=-L*(.84+noise(i)*.45);
        const flare=L*(.055+.065*Math.sin(t*23+i*4))*sign;
        c.beginPath();c.moveTo(0,0);
        c.bezierCurveTo(-L*.29,flare,-L*.43,flare*.18,start,flare*1.65);
        c.quadraticCurveTo(-L*.54,-flare*.15,0,0);
        c.fillStyle=heat;c.globalAlpha=.68;c.fill();
    }
    c.globalAlpha=1;
    c.shadowColor='#ff6c14';c.shadowBlur=14*power;
    c.scale(L/200,L/200);
    c.beginPath();
    c.moveTo(10,0);c.lineTo(-62,-18);c.lineTo(-42,-6);c.lineTo(-191,-1);
    c.lineTo(-191,1);c.lineTo(-42,6);c.lineTo(-62,18);c.closePath();
    c.fillStyle='#ffae37';c.fill();stroke(c,'#fff1c1',1.9);
    c.beginPath();c.moveTo(10,0);c.lineTo(-43,-5);c.lineTo(-177,0);c.lineTo(-43,5);c.closePath();
    c.fillStyle='#fff9d8';c.fill();c.shadowBlur=0;
    for(let i=0;i<48*power;i++) {
        const d=(noise(i*5)+t*.75)%1;
        const x=-d*245,y=(noise(i*2)-.5)*(12+d*80);
        c.globalAlpha=1-d;
        c.fillStyle=i%2?'#ffc348':'#fff4c0';
        c.fillRect(x,y,3+9*d,1+2*noise(i));
    }
    c.restore();
}

function wave(c,from,to,t,power) {
    const f=clamp((t-.51)/.49),x=from.x+(to.x-from.x)*f,y=from.y+(to.y-from.y)*f;
    const r=Math.min(c.canvas.clientHeight*.31,100)*power;
    c.save();
    c.globalAlpha*=f;
    glow(c,x,y,r,'#3290fd',.93);
    for(let i=0;i<6;i++) {
        const sign=i%2?-1:1;
        c.beginPath();c.moveTo(from.x,from.y);
        const spin=t*11+i;
        c.bezierCurveTo(from.x*.60+x*.4,from.y+r*Math.sin(spin)*.66,
            .21*from.x+.79*x,y+r*Math.cos(spin)*.79,x,y);
        stroke(c,i%2?'#5eacff85':'#bf9aff99',(2+i*1.8)*power);
        stroke(c,'#d7faff',1.5);
        c.beginPath();c.moveTo(x,y-r*.85);
        c.quadraticCurveTo(x+r*.86*sign,y,x,y+r*.85);
        stroke(c,'#70ccff94',6*power);stroke(c,'#f6fcff',1.5);
    }
    ring(c,x,y,r*.84,-t,'#a2e8ff');
    c.restore();
}

function slash(c,from,to,t,power) {
    c.save();
    c.translate(to.x,to.y);
    c.scale(Math.sign(to.x-from.x)||1,1);
    const r=Math.max(42,Math.min(113,to.height*.48))*power;
    c.globalAlpha*=Math.sin(Math.PI*t);
    c.beginPath();c.moveTo(-r*1.3,-r*.8);
    c.quadraticCurveTo(-r*.32,r*.46,r*.75,r*.90);
    c.quadraticCurveTo(-r*.32,r*.24,-r*1.3,-r*.8);
    c.fillStyle='#ffe2a8';c.fill();stroke(c,'#fff2c5',2);
    glow(c,-r*.18,r*.16,r*.42,'#ffa04e');
    c.restore();
}

export function paintBattle(c,beat,elapsed,from,target,variant) {
    if(!from || beat.e.kind!=='attack' || !target.length)return;
    const power=variant==='flash'?1.2:variant==='clear' ? .62 : 1;
    const {contact,pose}=beat;
    const magic=pose==='cast' || pose==='wave';
    const fire=beat.e.skill==='mage.flame_lance';
    const color=fire?'#ff8b29':magic?'#65d8ff':'#ffe19f';
    const p=elapsed/contact;
    const hand=from.crystal || {x:from.x+from.facing*from.height*.26,y:from.y-from.height*.16};
    const r=Math.min(115,from.height*.42)*power;
    c.save();
    c.globalCompositeOperation='lighter';
    c.lineCap='round';
    if(magic && p<1) {
        const charge=clamp(p*2.6)*clamp((1-p)*2.1);
        glow(c,hand.x,hand.y,r*1.55,color,.76*charge);
        if(variant!=='clear'){
            ring(c,hand.x,hand.y,r*.78*charge,p,color);
            burst(c,hand.x,hand.y,r*1.18,1-p*1.6,color,38);
        }
    }
    for(const to of target) {
        if(p<1) {
            if(fire)lance(c,hand,to,p,power);
            else if(magic || target.length>1)wave(c,hand,to,p,power);
        }
        const t=(elapsed-contact)/1000;
        if(!magic && t>-.26 && t<.24)slash(c,from,to,(t+.26)*2,power);
        if(t<0 || t>=1)continue;
        c.save();
        c.globalAlpha=1-t;
        const flash=Math.min(170,to.height*.61)*power;
        glow(c,to.x,to.y,flash*1.48,color,.82*(1-t));
        glow(c,to.x,to.y,flash*.51,'#fff9e6',clamp(1-t*3.1));
        if(magic) {
            c.save();
            c.translate(to.x,to.feet);
            c.scale(1,.32);
            ring(c,0,0,flash*(.5+t*1.2),t*.72,color);
            c.restore();
        }
        burst(c,to.x,to.y,flash*1.5,t,color,Math.floor((magic?62:39)*power));
        c.restore();
    }
    c.restore();
}
