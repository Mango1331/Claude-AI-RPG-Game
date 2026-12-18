import { tau, clamp, ease, noise, glow, paint, polygon, gem, star, scatter } from './combat-fx-light.js';
import {petals,prisms} from './combat-fx-script.js';

// Impact, lingering light and free particles share an anchor and a clock,
// not a simulation. The caller has already checked the target and absorption.
function flare(c, { radius:r, critical, colors, p, floor }) {
    const [shade, light, edge] = colors;
    const hot = 1 - ease(p*3.25);
    glow(c,0,0,r*2.48,shade,.56*(1-p));
    glow(c,0,0,r*1.06,light,.85*hot);
    glow(c,0,floor,r*1.79,light,.64*(1-p)**2,.21);
    if (hot > 0) star(c,0,0,hot*r*(critical ? 1.31 : .75),edge,critical ? -.62 : .34);
}

function nova(c, { radius:r, colors, p }) {
    const [shade, light, edge] = colors;
    const t = ease(p*1.76);
    const reach = r*(.19+1.57*(1-(1-t)**3));
    glow(c,0,0,reach*1.29,shade,1-t);
    c.beginPath();
    for (let i=0; i<36; ++i) {
        const a = i*tau/36;
        const d = reach * (i%2 ? .29 : .65+.53*noise(i));
        c.lineTo(d*Math.cos(a),d*Math.sin(a));
    }
    c.closePath();
    paint(c,light,0,.68*(1-t));
    paint(c,edge,2,1-t);
    glow(c,0,0,reach*.63,edge,1-t);
    c.beginPath();c.arc(0,0,reach*.87,0,tau);
    paint(c,light,Math.max(1,11*(1-t)),.45*(1-t));
    paint(c,edge,1.8,1-t);
}

function fracture(c, { radius:r, colors, p }) {
    const [shade, light, edge] = colors;
    const t = ease(p*1.39);
    glow(c,0,0,r*1.86,shade,.64*(1-t));
    c.save();
    c.globalAlpha *= 1-t;
    for (let i=0; i<9; ++i) {
        c.rotate(tau/9);
        const length = r*(.54+.7*noise(i))*(.16+.94*ease(p*5));
        const w = length*(.12+noise(i+2)*.19);
        polygon(c,[0,0, length*.26, -w*.56, length*.51,-w, length*.62,-w*.46,
            length,-w*.81, length*.69,0, length*.53,-w*.31]);
        paint(c,light,0,.69);
        paint(c,edge,1.48);
        polygon(c,[length*.46,-w*.79,length*.58,-w*.61,length*.44,-w*1.64]);
        paint(c,edge,0,.92);
    }
    c.restore();
}

function vortex(c, { radius:r, colors, p }) {
    const [shade, light, edge] = colors;
    const t = clamp(p*1.61);
    const reach = r*(1.3-t*.95);
    glow(c,0,0,reach*1.51,shade,.91*(1-t));
    for (let i=0; i<4; ++i) {
        c.beginPath();
        for (let k=0; k<=32; ++k) {
            const q = k/32, a = (q*.66 + i*.25 - t)*tau;
            c.lineTo(q*reach*Math.cos(a), q*reach*Math.sin(a)*.79);
        }
        paint(c,light,r*.139,.43*(1-t));
        paint(c,edge,1.78,1-t);
    }
    glow(c,0,0,reach*.51,edge,1-t);
}

function ring(c, { radius:r, colors, p, floor, magic, critical, fx }) {
    if (!magic && !critical && fx !== 'heavy') {
        // A short, faint ripple for the lighter physical contacts.
        const power = .61*(1-ease(p*1.71));
        c.beginPath();
        c.ellipse(0,floor,r*(.27+p*.8),r*(.083+p*.16),0,0,tau);
        paint(c,colors[1],2.2,power);
        paint(c,colors[2],.91,power);
        return;
    }
    c.beginPath();
    c.ellipse(0,floor,r*(.42+p),r*(.13+p*.17),0,0,tau);
    paint(c,colors[1],3.3,.61*(1-p));
    paint(c,colors[2],1,1-p);
}

function embers(c, data) {
    const { radius:r, p, colors:[shade,light,edge], detail } = data;
    ring(c,data);
    const y = r*.24;
    c.save();
    c.globalAlpha *= 1 - ease(p);
    for (let i = 0; i < 18*detail; ++i) {
        const life = (p*2.4+noise(i))%1;
        const base = (noise(2*i+3)-.5)*r*.95, peak = y-life*r*.91;
        const sway = r * .26 * Math.sin(i*1.9 + p*12);
        const width = r*.16*(1-life);
        c.beginPath();
        c.moveTo(base-width, y);
        c.quadraticCurveTo(base+sway, y-r*.3, base-sway, peak);
        c.quadraticCurveTo(base+sway*.43, y-r*.22, base+width, y);
        paint(c, i%3 ? shade : light, 0, .68*Math.sin(life*Math.PI));
        gem(c, base+sway, peak-.21*r, 1.5, 5, edge, 1-life);
    }
    c.restore();
}

function aurora(c, { radius:r, colors:[shade,light,edge], p, floor }) {
    const g = c.createLinearGradient(0,floor,0,-r*1.54);
    g.addColorStop(0,shade+'00');
    g.addColorStop(.31,light+'c6');
    g.addColorStop(.61,edge+'7a');
    g.addColorStop(1,light+'00');
    c.save();
    c.globalAlpha *= Math.sin(Math.PI * Math.sqrt(p));
    for (let i=0; i<=14; ++i) {
        const x = r*(i/7-1)*(.64+.32*p);
        const curl = .46*r*Math.sin(i*.62+p*7);
        c.beginPath();c.moveTo(x,floor);
        c.bezierCurveTo(x-curl,0,x+curl,-r*.48,x,-r*1.54);
        paint(c,g,r*.114,.44);
        paint(c,g,1.52);
    }
    c.restore();
}

function frost(c, { radius:r, colors, p, floor }) {
    c.save();
    c.translate(0,floor*.31);
    c.globalAlpha *= ease(p*5)*(1-ease(p));
    const s = r*(.53+.48*Math.sqrt(p));
    c.beginPath();
    for (let i=0; i<6; ++i) {
        c.rotate(tau/6);
        c.moveTo(0,0);
        c.lineTo(0,-s);
        for (const sign of [-1,1]) {
            for (const y of [.36,.61]) {
                c.moveTo(0,-s*y);
                c.lineTo(sign*s*.24,-s*(y+.23));
            }
        }
    }
    paint(c,colors[1],7,.56);
    paint(c,colors[2],1.84);
    c.restore();
}

function sparks(c, { radius:r, colors, critical, detail, magic, p }) {
    scatter(c,0,0,r*(critical ? 1.85 : 1.39),p,colors,(critical ? 55 : 31)*detail,magic);
}

function cinders(c, data) {
    const { radius:r, colors, detail, p } = data;
    c.save();
    c.globalAlpha *= 1-ease(p);
    scatter(c,0,r*.24,r*1.21,p,colors,26*detail,true);
    c.restore();
    sparks(c,data);
}

function shards(c, { radius:r, colors, detail, p }) {
    for (let i=0; i<24*detail; ++i) {
        const x = (noise(i)-.5)*2*r*(1-(1-p)**3);
        const y = r*(1.42*p*p - p*(.75+noise(i+4)*2.68));
        c.save();c.translate(x,y);
        c.rotate(i+p*tau);
        gem(c,0,0, r*.052, r*(.07+.19*noise(i+5)), colors[2], 1-p);
        gem(c,0,0, r*.029, r*.13, colors[1], 1-p);
        c.restore();
    }
}

function stars(c, { radius:r, colors, detail, p }) {
    for (let i=0; i<16*detail; ++i) {
        const q = clamp((p-noise(i)*.56)*2.28);
        if (q === 0 || q === 1) continue;
        const x = r*1.9*(noise(i*2)-.5);
        const y = r*(noise(i*3)-.51-.69*q);
        star(c,x,y,r*.16*Math.sin(q*Math.PI), colors[2],q*.41);
    }
}

const impacts = { flare, nova, fracture, vortex };
const echoes = { ring, embers, aurora, frost, petals, prisms };
const particles = { sparks, cinders, shards, stars };

export function impact(c, { age, colors, detail, magic, fx, parts }, actor, hit) {
    const p = clamp(age / (magic ? 1.17 : .79));
    if (age < 0 || p === 1) return;
    const critical = !!hit.critical;
    const radius = Math.min(actor.height*.49, 158) * (critical ? 1.22 : 1);
    const floor = actor.feet - actor.y;
    const data = { colors, detail, magic, fx, critical, radius, floor, p };
    c.save();
    c.translate(actor.x,actor.y);
    if (Object.hasOwn(impacts,parts.impact)) {
        if (parts.impact !== 'flare') glow(c,0,floor,radius*1.79,colors[1],.64*(1-p)**2,.21);
        impacts[parts.impact](c,data);
    }
    if (Object.hasOwn(echoes,parts.echo)) echoes[parts.echo](c,data);
    if (Object.hasOwn(particles,parts.particles)) particles[parts.particles](c,data);
    c.restore();
}
