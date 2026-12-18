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
    const radius = r*power*(fx === 'spark' ? .48 : .91);
    const charging = Object.hasOwn(charges,parts.charge);
    c.save();
    c.globalAlpha *= power;
    if (charging) {
        glow(c,source.x,source.feet,r*2.35,colors[0],.49,.19);
        glow(c,x,y,radius*2.75,colors[0],.56);
        glow(c,x,y,radius*1.25,colors[1],.54);
    }
    if (parts.sigil === 'dial'||parts.sigil==='astrolabe') {
        dial(c,x,y,radius,time,colors,wind,parts.sigil==='astrolabe'&&data.detail>.6);
    } else if (parts.sigil === 'seal') {
        seal(c,x,y,radius,time*1.31,colors,mix(1,fx === 'wave' ? .46 : .71,wind),element === 'fire' ? 3 : 6);
    } else if (parts.sigil === 'compass') compass(c,x,y,radius,time,colors,wind);
    else if (parts.sigil === 'knot') knot(c,x,y,radius,time,colors);
    if (charging) charges[parts.charge](c,data,radius);
    c.restore();
}

// A growing convex shell with inset scales. Focus compresses the shell
// around a second moving lens. An actual absorption relights a small area.
export function barrier(c, actor, colors, phase, time, focused, impact = false) {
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
    c.scale(focused ? .39 : .55, 1);
    c.beginPath();
    c.arc(0, 0, r, 0, tau);
    const glass = c.createLinearGradient(-r, 0, r, 0);
    glass.addColorStop(0, shade+'00');
    glass.addColorStop(.33, shade+'1a');
    glass.addColorStop(.84, light+'86');
    glass.addColorStop(1, edge+'cc');
    paint(c, glass);
    paint(c, light, r*.06, .55);
    paint(c, edge, 2);
    c.clip();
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
        seal(c, .72*r, 0, .76*r, -time*1.31, colors, .47);
        star(c, .73*r, 0, r*.43, edge, time*.47);
    } else {
        for (const i of [-1, 1]) {
            const a = i * (1.42 - .92*phase);
            star(c, center + Math.cos(a)*r*.55, Math.sin(a)*r, r*.18, edge, a);
        }
    }
    c.restore();
}

export function blink(c, { source, colors, wind, flight, age, time, detail }) {
    const p = ease(wind) * (1 - ease(age/.61));
    if (p <= 0) return;
    const [, light, edge] = colors;
    const r = source.height*.55;
    c.save();
    c.globalAlpha *= p;
    c.translate(source.x, source.y);
    glow(c, 0, 0, r*1.61, light, .61, .8);
    seal(c, 0, 0, r, time*2, colors, .16 + .58*Math.abs(2*flight-1));
    for (let i = 0; i < 52*detail; ++i) {
        const d = (noise(i+2) + time*.92) % 1;
        const x = (noise(i)*2-1)*r*(.46 + .29*d);
        gem(c, x, r*(1-2*d), r*.017, r*.29*noise(i+3), i%2 ? light : edge, Math.sin(d*Math.PI));
    }
    c.restore();
}
