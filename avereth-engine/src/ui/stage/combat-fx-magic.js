import { tau, clamp, mix, ease, noise, glow, paint, polygon, seal, gem, star } from './combat-fx-light.js';
export { waveFront } from './combat-fx-waves.js';
import { dial } from './combat-fx-script.js';

// The compass opens its cardinal needles independently of its outer marks.
function compass(c,x,y,r,time,colors,wind) {
    const [shade,light,edge] = colors;
    c.save();
    c.translate(x,y);
    c.rotate(.23*Math.sin(time*2.7));
    c.beginPath();c.arc(0,0,r*.69,0,tau);
    paint(c,light,r*.044,.58);
    paint(c,edge,1.3);
    for (let i=0; i<8; ++i) {
        const d = i%2 ? .78 : .84+.37*wind;
        const w = i%2 ? r*.086 : r*.18;
        polygon(c,[0,-d*r,-w,-.48*r,0,-.28*r,w,-.48*r]);
        paint(c,shade,0,.49);
        paint(c,edge,1.37);
        polygon(c,[0,-d*r,0,-.28*r,w,-.48*r]);
        paint(c,edge,0,i%2 ? .51 : .85);
        c.beginPath();c.arc(0,0,r*.91,.15,.65);
        paint(c,light,2.4);
        gem(c,r*.83,r*.34,r*.046,r*.084,edge);
        c.rotate(tau/8);
    }
    c.restore();
}

// Two interwoven trefoils, with luminous beads at their outer cusps.
function knot(c,x,y,r,time,colors) {
    const [shade,light,edge] = colors;
    c.save();
    c.translate(x,y);
    c.rotate(-time*.82);
    for (const sign of [-1,1]) {
        c.beginPath();
        for (let i=0; i<=108; ++i) {
            const a = i*tau/108;
            const d = r*(.67+.34*sign*Math.cos(3*a));
            c.lineTo(d*Math.cos(2*a), d*Math.sin(2*a));
        }
        paint(c,shade,6,.86);
        paint(c,sign>0 ? edge : light,2.09);
    }
    for (let i=0; i<3; ++i) {
        c.rotate(tau/3);
        glow(c,r,0,r*.33,light,.87);
        gem(c,r,0,r*.18,r*.059,edge);
    }
    c.restore();
}

function gather(c, { hand:{x,y}, colors, element, wind, time, detail }, r) {
    const [, light, edge] = colors;
    for (let i=0; i<48*detail; ++i) {
        const p = (noise(i) + time*.82) % 1;
        const a = i*2.4 + p*p*3;
        const d = (.12 + (1-p)**1.4*1.87) * r;
        const X = x + d*Math.cos(a), Y = y + d*Math.sin(a);
        gem(c,X,Y,1 + p*1.75,(2 + 5*p)*(element === 'fire' ? 1.3 : .8),i%2 ? light : edge,Math.sin(p*Math.PI));
    }
    star(c,x,y,r*(.49+.34*wind),edge,time*.48);
}

function orbit(c, { hand:{x,y}, colors, wind, time }, r) {
    const [, light, edge] = colors;
    const d = r*(1.71-wind);
    c.save();
    c.translate(x,y);
    for (let i=0; i<3; ++i) {
        c.rotate(tau/3);
        const a = time*6+i;
        c.beginPath();
        c.ellipse(0,0,d,d*.35,0,a-tau*.78,a);
        paint(c,light,4,.65);
        paint(c,edge,1.14);
        star(c,d*Math.cos(a),d*.35*Math.sin(a),r*.21,edge);
    }
    glow(c,0,0,r*(.11+.42*wind),edge);
    c.restore();
}

function forge(c, { hand:{x,y}, colors, time, detail, wind }, r) {
    const [shade,light,edge] = colors;
    for (let i=0; i<21*detail; ++i) {
        const p = (time*1.16+noise(i))%1;
        const width = r*.16*(1-p);
        const X = x+(noise(i+1)-.5)*r*.87, Y = y+r*(.26-1.42*p);
        const curl = r*.39*Math.sin(9*time+i*3);
        c.beginPath();c.moveTo(X-width,y+r*.24);
        c.quadraticCurveTo(X+curl,y-r*.61,X-curl*.38,Y);
        c.quadraticCurveTo(X+curl*.32,y-r*.25,X+width,y+r*.24);
        paint(c,i%3 ? light : shade,0,Math.sin(Math.PI*p));
        gem(c,X-curl*.38,Y,width*.28,width*.73,edge,1-p);
    }
    glow(c,x,y,r*.79,light,.89);
    glow(c,x,y,r*(.26+.26*wind),edge);
}

const charges = { gather, orbit, forge };

// The ring and the build-up share only a hand anchor and an envelope.
// Both work on their own, including in the component viewer.
export function charge(c, data) {
    const { hand:{x,y}, source, r, fx, parts, colors, element, wind, flight, time } = data;
    const power = ease(wind*1.35)*(1-ease(flight*2.4));
    if (power <= 0) return;
    const radius = r*power*(fx === 'spark' ? .4 : .91);
    const charging = Object.hasOwn(charges,parts.charge);
    c.save();
    c.globalAlpha *= power;
    if (charging) {
        if(fx!=='spark')glow(c,source.x,source.feet,r*2.35,colors[0],.49,.19);
        glow(c,x,y,radius*2.75,colors[0],.56);
        glow(c,x,y,radius*1.25,colors[1],.54);
    }
    if (parts.sigil === 'dial'||parts.sigil==='astrolabe') {
        dial(c,x,y,radius,time,colors,wind,parts.sigil==='astrolabe'&&data.detail>.6);
    } else if (parts.sigil === 'seal') {
        seal(c,x,y,radius,time*1.31,colors,mix(1,fx === 'wave' ? .46 : .71,wind),element === 'fire' ? 3 : 6);
    } else if (parts.sigil === 'compass') compass(c,x,y,radius,time,colors,wind);
    else if (parts.sigil === 'knot') knot(c,x,y,radius,time,colors);
    if (charging) {
        if(fx==='spark')star(c,x,y,radius*(.5+.45*wind),colors[2],time*.78);
        else charges[parts.charge](c,data,radius);
    }
    c.restore();
}

// A growing convex shell with inset scales. Focus compresses the shell
// around a second moving lens. An actual absorption relights a small area.
export function barrier(c, actor, colors, phase, time, focused, impact = false, fade = 0) {
    if (phase <= 0) return;
    const [shade, light, edge] = colors;
    const r = actor.height * (impact ? .5 : .61) * (.78 + .22*phase);
    c.save();
    c.translate(actor.x, actor.y);
    c.scale(actor.facing || 1, 1);
    c.globalAlpha *= phase;
    glow(c, 0, actor.feet - actor.y, r*1.52, light, .65, .21);
    glow(c, r*.52, 0, r*1.29, shade, .47);
    const center = r*(focused ? .34 : .28);
    c.save();
    c.translate(center, 0);
    c.scale(focused ? .39-.23*fade : .55, 1);
    c.beginPath();
    c.arc(0, 0, r, 0, tau);
    const glass = c.createLinearGradient(-r, 0, r, 0);
    glass.addColorStop(0, shade+'00');
    glass.addColorStop(.33, shade+'1a');
    glass.addColorStop(.84, light+'86');
    glass.addColorStop(1, edge+'cc');
    paint(c, glass,0,1-fade);
    paint(c, light, r*.06, .55);
    paint(c, edge, 2);
    c.clip();
    c.globalAlpha*=1-fade;
    const cell = r*.22;
    for (let i = -3; i <= 3; ++i) {
        for (let j = -3; j <= 3; ++j) {
            const x = cell*i*1.5, y = cell*(j+(i%2)/2)*Math.sqrt(3);
            if (Math.hypot(x,y) > 1.17*r) continue;
            c.beginPath();
            for (let k = 0; k <= 6; ++k)
                c.lineTo(x + cell*Math.cos(k*tau/6), y + cell*Math.sin(k*tau/6));
            const wave = clamp(Math.cos(x/r*3 + y/r*2 - 5*time));
            paint(c, edge, 0, .21*wave);
            paint(c, edge, 1.1, .16 + .28*wave);
        }
    }
    c.restore();
    if (focused) {
        // The compass closes into the same gold lozenge at the lens.
        const x=(.72-.23*fade)*r;
        const iris=r*(1-.82*fade);
        seal(c,x,0,.76*iris,-time*1.31,colors,.47);
        polygon(c,[x,-iris,x+iris*.32,0,x,iris,x-iris*.32,0]);
        paint(c,light,r*.033,.61);
        paint(c,edge,1.56);
        star(c,x,0,r*(.43+.32*Math.sin(Math.PI*fade)),edge,time*.47);
    } else if(!impact) {
        // The last sweep of light runs along the existing shell.
        const a=1.48*fade;
        for(const sign of [-1,1]){
            c.beginPath();
            c.ellipse(center,0,r*.55,r,0,sign*a-.31,sign*a+.31);
            paint(c,light,r*.06,.53);
            paint(c,edge,2.1);
        }
        for (const i of [-1, 1]) {
            const a = i * (1.42 - .92*phase);
            star(c, center + Math.cos(a)*r*.55, Math.sin(a)*r, r*.18, edge, a);
        }
    }
    c.restore();
}

// The actor switches anchors halfway through the booked path. Close both
// curtains completely at that instant. No second silhouette or invented stop.
export function blink(c,{source,colors,wind,flight,age,time,detail}){
    const aperture=ease(Math.abs(2*flight-1));
    const fade=ease(age/.79);
    const power=ease(wind)*aperture*(1-fade);
    if(power<=0)return;
    const [shade,light,edge]=colors;
    const r=source.height*.57;
    const arriving=flight>=.5;
    const spread=aperture*(.23+fade*.52);
    c.save();
    c.globalAlpha*=power;
    c.translate(source.x,source.y);
    c.scale(source.facing||1,1);
    glow(c,0,source.feet-source.y,r*aperture,light,.76,.14);
    // Stagger the cuts along the facing direction. On arrival the last
    // traces fall behind the moving figure instead of enclosing a shield.
    for(let i=0;i<5;i++){
        const s=(i-2)*.68;
        const x=r*(s*spread-(arriving?.32+.41*fade:0));
        const y=r*(noise(i)*.45-.27);
        const h=r*(1-.23*Math.abs(s))*(1-fade*.48);
        c.save();
        c.translate(x,y);
        c.rotate(.31);
        glow(c,0,0,r*.26,shade,.71,2.4);
        gem(c,0,0,r*.058,h,light,.48);
        gem(c,0,0,r*.011,h*.91,edge);
        for(let j=0;j<5*detail;j++){
            const t=(noise(i*5+j)+time*1.14)%1;
            const y=h*(1-2*t)*(arriving?1:-1);
            const reach=r*noise(j*5+i)*(.22+.39*fade);
            gem(c,-reach,y,r*.084,r*.013,j%2?edge:light,Math.sin(t*Math.PI));
        }
        c.restore();
    }
    c.restore();
}

// Restored HP come back to this actor only. Short, climbing threads gather
// into the chest, with no outward strike, splash or additional HP number.
export function mend(c,source,[shade,light,edge],p){
    if(p<0||p>=1)return;
    const r=source.height*.51;
    c.save();
    c.translate(source.x,source.y);
    c.globalAlpha*=1-ease((p-.51)*2.05);
    glow(c,0,0,r,shade,.69);
    glow(c,0,source.feet-source.y,r*.91,light,.67*(1-p),.19);
    for(const sign of [-1,1]){
        for(let i=0;i<3;i++){
            const q=ease((p-.065*i)*1.46);
            const x=t=>sign*r*(.39+.22*i)*Math.sin(t*Math.PI);
            const y=t=>r*(.94-1.08*t);
            c.beginPath();
            for(let k=0;k<=18;k++){
                const t=Math.max(0,q-(1-k/18)*.49);
                c.lineTo(x(t),y(t));
            }
            paint(c,light,r*.089,.29);
            paint(c,edge,1.51);
            gem(c,x(q),y(q),r*.033,r*.11,edge);
        }
    }
    star(c,0,-.14*r,r*(.12+.35*ease(p*1.22)),edge);
    c.restore();
}
