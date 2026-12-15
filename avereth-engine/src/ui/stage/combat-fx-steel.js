import { tau, mix, clamp, ease, noise, glow, paint, polygon, star, gem } from './combat-fx-light.js';

// One curved brush stroke, with a bright moving edge and a narrowing wake.
// A cleave sweeps across one continuous arc bounded by the actual targets.
function sweep(c, { fx, source, targets, colors, r, flight, age, strike }) {
    const [shade, light, edge] = colors;
    const heavy = fx === 'heavy', wide = fx === 'cleave';
    const short = ['cut','razor','guarded'].includes(fx);
    const quick = fx === 'quick' || fx === 'razor';
    const duration = heavy ? .39 : quick ? .17 : .26;
    if (age >= duration || flight === 0) return;
    const left = Math.min(...targets.map(a => a.x)), right = Math.max(...targets.map(a => a.x));
    const x = mix(left, right, .5);
    const y = targets.reduce((n, a) => n + a.y, 0) / targets.length;
    const W = (right-left)*.5 + r*(wide ? 1.28 : short ? .97 : 1.13);
    const H = r*(wide ? .5 : heavy ? 1.53 : quick ? .61 : .93);
    const up = (short && fx !== 'guarded') !== !!(strike%2);
    const p = .69 * flight**1.48 + (wide ? .05 : .31)*ease(age/duration);
    const depth = r * (heavy || wide ? .36 : quick ? .105 : .18);
    c.save();
    c.globalAlpha *= ease(flight*1.6) * (1 - ease(age / duration));
    c.translate(x, y);
    c.scale(Math.sign(x-source.x) || source.facing || 1, up ? -1 : 1);
    // Keep the edge at the victim's centre at contact.
    const startX = wide ? W : Math.min(W, Math.abs(x - source.x)*.83);
    const tip = t => {
        if (wide) {
            const u = (t-.35)/.35;
            return [W*u, H*(.21 - .81*u*u)];
        }
        const u = (t-.69)/.69;
        const dx = u < 0 ? startX*u : W*u;
        const lift = heavy ? .85 : .55;
        return [dx + (heavy ? Math.sin(Math.PI * u)*W*.065 : 0), H*u*(1+lift*(u+.3))];
    };
    const [tx, ty] = tip(p);
    glow(c, tx, ty, r*.73, light, .58);
    for (let k = 0; k < 3; ++k) {
        const offset = (k-1)*depth*.94;
        const start = Math.max(0, p-(quick ? .54 : .69));
        c.beginPath();
        for (let i=0; i<=32; ++i) {
            const [a,b] = tip(mix(start,p,i/32));
            c.lineTo(a, b + offset*(1-i/32));
        }
        if (k !== 1) {
            paint(c, light, 1.6, .76);
            continue;
        }
        for (let i=32; i>=0; --i) {
            const [a,b] = tip(mix(start,p,i/32));
            const width = Math.sin(i*Math.PI/32)*depth;
            c.lineTo(a + width, b - width);
        }
        const g = c.createLinearGradient(-W, wide ? -.55*H : -H, tx, ty);
        g.addColorStop(0, shade+'00');
        g.addColorStop(.52, light+'a8');
        g.addColorStop(1, edge);
        paint(c, g);
        paint(c, edge, 1.3, .92);
    }
    if (fx === 'razor' || heavy) star(c, tx, ty, r*.38, edge, -.63);
    c.restore();
}

// Thrust and lunge keep the tip on the line. The fan opens into distinct
// paths only for distinct recorded strikes. The bow carries a single shaft.
function line(c, { fx, source, targets, colors, r, flight, age }) {
    if (flight === 0 || age > .18) return;
    const [shade, light, edge] = colors;
    const bow = fx === 'bow', fan = fx === 'fan', long = fx === 'lunge';
    const ranged = bow || fan;
    const start = source.tip || { x: source.x + source.facing*r*.39, y: source.y };
    const p = ranged ? flight : ease(flight);
    const group = targets.slice().sort((a,b) => a.x-b.x);
    for (const [i,to] of group.entries()) {
        const dx = to.x - start.x, dy = to.y - start.y;
        const angle = group.length === 1 ? .5 : i/(group.length-1);
        const length = Math.hypot(dx,dy);
        const lift = Math.min(r, length*.23) * (bow ? .42 : fan ? .89-angle*1.4 : 0);
        const X = p*dx, Y = p*dy - Math.sin(Math.PI*p)*lift;
        const width = r * (bow ? .82 : long ? 2.26 : fan ? .59 : 1.57);
        c.save();
        c.translate(start.x, start.y);
        c.globalAlpha *= ease(flight*4)*(1-ease(age/.18));
        c.beginPath();
        c.moveTo(0,0);
        c.quadraticCurveTo(X*.49, Y*.5 - lift*p*p*1.77, X,Y);
        paint(c, light, 1.3, .89);
        paint(c, shade, 5, .28);
        c.translate(X,Y);
        c.rotate(Math.atan2(dy - Math.cos(p*Math.PI)*Math.PI*lift, dx));
        if (ranged) {
            glow(c, -width*.4, 0, width*.93, light, .51, .51);
            if (bow) {
                polygon(c, [0,0,-width*.26,-width*.07,-width*.2,0,-width*.26,width*.07]);
                paint(c, edge);
                c.beginPath();c.moveTo(-width*.18,0);c.lineTo(-width,0);
                paint(c, edge, 2);
                for (const side of [-1,1]) {
                    polygon(c, [-width*.72,0,-width*.90,side*width*.09,-width,side*width*.09,-width*.96,0]);
                    paint(c, light);
                }
            } else {
                polygon(c, [0,0,-width*.6,-width*.15,-width,0,-width*.6,width*.15]);
                paint(c, edge);paint(c, shade, 1);
                polygon(c, [0,0,-width,0,-width*.6,width*.15]);
                paint(c, light);
            }
        } else {
            const g = c.createLinearGradient(-width,0,0,0);
            g.addColorStop(0, shade+'00');g.addColorStop(.78, light);g.addColorStop(1, edge);
            gem(c, -width*.46, 0, width*.59, r*.12, g);
            gem(c, -width*.33, 0, width*.53, r*.029, edge);
            if (long) {
                for (const sign of [-1,1]) gem(c, -width*.49, sign*r*.17, width*.42, 1.3, edge);
            }
        }
        c.restore();
    }
}

export function defend(c, { source, r, colors, fx, wind, flight, age }) {
    const [shade, light, edge] = colors;
    const riposte = fx === 'deflect';
    const guarded = fx === 'guarded';
    const p = guarded ? ease(age/.39) : ease(wind*.54+flight*.46);
    const alpha = p * (1-ease(age/(riposte ? .57 : 1.35)));
    if (alpha <= 0) return;
    c.save();
    c.globalAlpha *= alpha;
    c.translate(source.x, source.y);
    c.scale(source.facing || 1, 1);
    const x = r*.76;
    glow(c, x, 0, .85*r, shade, .47);
    if (riposte) {
        c.rotate(-.8 + 1.5*p);
        for (let k = 0; k < 2; ++k) {
            c.beginPath();
            c.arc(0, 0, r*(.92 + k*.08), -1.02, .87*p);
            paint(c, light, k ? 1.8 : 5, .94);
        }
        star(c, r*.78, -.55*r, r*.42, edge, -1.37);
    } else {
        for (const sign of [-1, 1]) {
            c.beginPath();
            c.moveTo(.39*r, sign*.76*r);
            c.quadraticCurveTo(x, sign*.59*r, x, sign*(1-p)*r*.56);
            paint(c, light, 5, .66);
            paint(c, edge, 1.5);
        }
        gem(c, x, 0, .047*r, r*.19, edge);
        glow(c, x, 0, .42*r, light, .47);
    }
    c.restore();
}

export function steel(c, data) {
    const { fx, source, targets, flight, age, colors, r, wind } = data;
    if (!targets.length) return;
    const tip = source.tip || { x: source.x + (source.facing || 1)*r*.65, y: source.y };
    if (wind > .35 && flight < .52) {
        const p = ease((wind-.35)/.65)*(1-ease(flight/.52));
        if (fx !== 'fist') star(c, tip.x, tip.y, p*r*.33, colors[2], wind*.86);
    }
    if (['thrust','lunge','bow','fan'].includes(fx)) line(c, data);
    else if (fx === 'fist' || fx === 'strike') {
        if (flight <= 0 || age >= .16) return;
        c.save();
        c.globalAlpha *= flight * (1-ease(age/.16));
        const to = targets[0];
        c.translate(mix(tip.x,to.x,flight),mix(tip.y,to.y,flight));
        c.scale(source.facing || 1,1);
        for (let i = -2; i <= 2; ++i) {
            gem(c,-r*.32, i*r*.085, r*(.52-.11*Math.abs(i)), 1.83, colors[2], .71);
        }
        c.restore();
    } else {
        sweep(c, data);
        if (fx === 'guarded') defend(c, data);
    }
}

// Dust or a slipping hem follows the visible actor. Its coordinates are
// supplied by the stage; a footfall cannot invent an additional move.
export function footwork(c, { source, fx, progress, colors, r }) {
    if (progress === 0 || progress === 1) return;
    const dodge = fx === 'dodge' || fx === 'sidestep';
    const sprint = fx === 'run' || fx === 'charge';
    c.save();
    c.globalAlpha *= Math.sin(progress * Math.PI);
    c.translate(source.x, source.feet);
    c.scale(source.facing || 1, 1);
    for (let i = 0; i < (sprint ? 24 : 14); ++i) {
        const p = (noise(i) + progress*(sprint ? 3 : 1.8)) % 1;
        const x = -(p + noise(i*3)*.23)*r*(sprint ? 1.3 : .88);
        const h = Math.sin(p*tau*.5)*r*.31*noise(i*2);
        gem(c, x, -h, r*.046, 1.6, '#ffd79c', (1-p)*.67);
    }
    if (dodge || sprint) {
        for (let i=0; i < (dodge ? 8 : 4); ++i) {
            const y = -r*(.21 + noise(2*i+1)*1.24);
            const x = -r*(.74 + noise(i)*.45);
            gem(c, x, y, r*(.25 + .53*noise(i+9)), dodge ? 1.8 : 1, colors[2], .47);
        }
    }
    c.restore();
}
