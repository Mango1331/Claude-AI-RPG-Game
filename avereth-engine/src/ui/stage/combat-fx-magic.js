import { tau, clamp, ease, noise, mix, glow, paint, polygon, seal, gem, star, scatter } from './combat-fx-light.js';

// Wind-up is independent of flight. The crystal tracks the moving grip until
// release, while light already reaches the floor and the air around the caster.
export function charge(c, { source, hand, r, colors, fx, wind, flight, time, detail }) {
    const [shade, light, edge] = colors;
    const power = ease(wind * 1.35) * (1 - ease(flight * 2.4));
    if (power <= 0) return;
    const fire = fx === 'flame', wave = fx === 'wave';
    const radius = r * power * (fx === 'spark' ? .48 : .91);
    const x = hand.x, y = hand.y;
    c.save();
    c.globalAlpha *= power;
    glow(c, source.x, source.feet, r*2.35, shade, .49, .19);
    glow(c, x, y, radius*2.75, shade, .56);
    glow(c, x, y, radius*1.25, light, .54);
    seal(c, x, y, radius, time*1.31, colors, mix(1, wave ? .46 : .71, wind), fire ? 3 : 6);
    for (let i = 0; i < 48*detail; ++i) {
        const p = (noise(i) + time*.82) % 1;
        const a = i * 2.4 + p*p * 3;
        const d = (.12 + (1-p)**1.4*1.87) * radius;
        const X = x + d*Math.cos(a), Y = y + d*Math.sin(a);
        gem(c, X, Y, 1 + p*1.75, (2 + 5*p)*(fire ? 1.3 : .8), i%2 ? light : edge, Math.sin(p*Math.PI));
    }
    star(c, x, y, radius*(.49 + .34*wind), edge, time*.48);
    c.restore();
}

// One aperture for the whole booked band. The rising edge turns towards the
// viewer as it opens, so a group on either side can share a single instant
// of contact. The renderer never traces an independent path per victim.
export function waveFront(hand, targets, r, flight, after) {
    const xs = targets.map(a => a.x);
    const left = Math.min(...xs), right = Math.max(...xs);
    const middle = (left + right) * .5;
    const centerY = targets.reduce((n, a) => n + a.y, 0) / targets.length;
    const reach = right - left;
    const turn = ease((flight - .34)/.66);
    const scale = .12 + .88*ease(flight * 2.45);
    return {
        x: mix(hand.x, middle, flight),
        y: mix(hand.y, centerY, ease(flight)) - .33*r*Math.sin(flight*Math.PI) + r*.43*after,
        angle: Math.sign(middle - hand.x || 1) * (1-turn) * Math.PI*.5,
        width: scale * ((1.55 - .58*turn + after*.24)*r + turn*reach*.5),
        height: r * scale * (1.38 - .35*turn + after*.42),
    };
}

export function wave(c, { hand, targets, source, r, flight, age, time, colors, detail }) {
    const after = clamp(age / .48);
    if (flight <= 0 || after === 1) return;
    const { x, y, angle, width: w, height: h } = waveFront(hand, targets, r, flight, after);
    const [shade, light, edge] = colors;
    c.save();
    c.globalAlpha *= ease(flight * 5) * (1 - ease(after));
    glow(c, x, source.feet, w + r, light, .59, .15);
    glow(c, x, y, w + 1.37*r, shade, .46, .71);
    // A translucent wake detaches from the crystal after launch. In the
    // middle it folds into itself, then its strands feed the same crest.
    const build = Math.sin(flight*Math.PI)**.72;
    if (build > .005) {
        const dx = x-hand.x, dy = y-hand.y;
        const span = Math.hypot(dx, dy);
        const length = Math.min(span*.92, r*4.25) * build;
        c.save();
        c.translate(x,y);
        c.rotate(Math.atan2(dy,dx));
        const trail = c.createLinearGradient(-length,0,h*.52,0);
        trail.addColorStop(0, shade+'00');
        trail.addColorStop(.26, shade+'39');
        trail.addColorStop(.64, light+'8c');
        trail.addColorStop(1, edge+'00');
        const height = r * build;
        for (let i=0; i<10*detail; ++i) {
            const z = i/(10*detail)-.42;
            const y = z*height*1.94;
            const sway = height*Math.sin(time*5+i*.35)*.83;
            c.beginPath();
            const knot = h*(.42+.18*Math.cos(i*.75+time*5));
            c.moveTo(-length,y*.46);
            c.bezierCurveTo(-length*.7,sway,-length*.38,y-sway,knot,y);
            c.bezierCurveTo(-length*.36,y-sway+height*.48,-length*.63,sway-height*.28,-length,y*.46);
            paint(c, trail, 0, .61);
            paint(c, trail, 1.24);
        }
        c.restore();
    }
    c.translate(x, y);
    c.rotate(angle);
    const crest = u => h*(1.32*u*u - .87 + .064*Math.sin(u*8 + time*8) + .043*Math.sin(u*16 - time*11));
    const front = (depth, phase) => {
        c.beginPath();
        for (let k = -32; k <= 32; ++k) {
            const u = k/32;
            const y = crest(u) + depth*h*(.8 + .29*Math.sin(u*6 + phase));
            c.lineTo(u*w*(1 - depth*.085), y);
        }
    };
    const g = c.createLinearGradient(0, -.92*h, 0, h);
    g.addColorStop(0, edge);
    g.addColorStop(.21, light + 'd0');
    g.addColorStop(.62, shade + '85');
    g.addColorStop(1, shade + '00');
    front(0, 0);
    c.lineTo(.9*w, h);
    c.lineTo(-.9*w, h);
    c.closePath();
    paint(c, g, 0, .89);
    for (let i = 0; i < 12*detail; ++i) {
        const depth = (i*.092 + time*1.21) % 1;
        front(depth, time*4+i);
        paint(c, i%3 ? light : edge, 1+2*depth, .59*(1-depth)**2);
    }
    // Feathered refractions run down the inside of the front. Their ends
    // vanish into the wake, leaving the edge continuous even on a wide band.
    for (let i=0; i<32*detail; ++i) {
        const u = noise(i)*1.95 - .975;
        const p = (time*.97+noise(i+57))%1;
        const x = w*u, y = crest(u);
        const dy = h * (.28+noise(i+17)*.7);
        const bend = u*h*.42 + .17*h*Math.sin(time*5 + i);
        c.beginPath();
        c.moveTo(x, y);
        c.quadraticCurveTo(x-bend, y+dy*.39, x-.57*bend, y+p*dy);
        c.quadraticCurveTo(x-.57*bend, y+dy*.42, x+.079*w, y+.037*h);
        paint(c, i%3 ? light : edge, 0, .37*Math.sin(p*Math.PI));
    }
    front(0, 0);
    paint(c, light, .21*h, .29);
    paint(c, light, .094*h, .7);
    paint(c, edge, .035*h);
    paint(c, '#f4ffff', 1.6);
    for (let i = 0; i < 90*detail; ++i) {
        const u = 2*noise(i) - 1;
        const p = (noise(2*i+1) + time*1.65) % 1;
        const z = .1 + noise(3*i+4);
        const X = u*w, Y = crest(u) - p*.39*h*z;
        const opacity = 1 - p;
        if (i%7 === 0) {
            gem(c, X, Y, .023*h, .092*h*z, edge, opacity);
        } else {
            c.beginPath();
            c.moveTo(X, Y);
            c.lineTo(X+u*.026*h, Y-h*.051*z);
            paint(c, i%4 ? edge : '#ffffff', 1+z, opacity);
        }
    }
    c.restore();
}

// Flow along a changing arc. Both ends of the flame are drawn in the same
// frame as the core so the spear keeps its point on very short casts too.
function lance(c, length, radius, time, colors, detail) {
    const [shade, light, edge] = colors;
    // The furthest spark trails by 1.16 L. Keep even that spark in front of the staff.
    const L = Math.min(radius*3.84,length*.85);
    const h = Math.min(radius*.48, L*.21);
    glow(c, -L*.44, 0, L*.78, shade, .72, .57);
    glow(c, -L*.28, 0, L*.43, light, .8, .65);
    const g = c.createLinearGradient(-L, 0, 0, 0);
    g.addColorStop(0, shade+'00');
    g.addColorStop(.24, shade+'b3');
    g.addColorStop(.79, light);
    g.addColorStop(1, edge);
    for (let i = 0; i < 13*detail; ++i) {
        const p = (time*1.93 + i*.27) % 1;
        const u = .41 + .72*p;
        const sign = i%2 ? 1 : -1;
        const amp = h * sign * (.62 + noise(i)*.83) * Math.sin(p*Math.PI);
        c.beginPath();
        c.moveTo(-.04*L, 0);
        c.bezierCurveTo(-.31*L, amp*1.4, -u*.68*L, -amp*.49, -u*L, amp);
        c.bezierCurveTo(-u*.81*L, -amp*.65, -u*.38*L, amp*.61, -.04*L, 0);
        paint(c, g, 0, .81);
        paint(c, i%3 ? light : edge, .94, Math.sin(p*Math.PI)*.82);
    }
    for (let i=0; i<16*detail; ++i) {
        const p = (time*2.7 + noise(i*3+73)) % 1;
        const X = -(.29+p*.79)*L;
        const Y = (i%2 ? 1 : -1)*h*(.5+noise(i)*.67)*Math.sin(p*Math.PI);
        glow(c, X, Y, h*(.29+noise(i)*.49), i%2 ? light : shade, .83*(1-p));
        gem(c, X, Y, h*.46, h*.048, edge, 1-p);
    }
    // Serrated shoulders, two facets and an incandescent spine.
    polygon(c, [0,0, -.37*L,-.51*h, -.29*L,-.16*h, -.97*L,0,
        -.29*L,.16*h, -.37*L,.51*h]);
    paint(c, light);
    paint(c, edge, 1.75);
    polygon(c, [0,0, -.33*L,-.41*h, -.27*L,-.09*h, -.88*L,0, -.23*L,.12*h]);
    paint(c, '#fffde4');
    gem(c, -.28*L, 0, .11*L, .22*h, edge);
    star(c, -.23*L, 0, h*.71, '#ffffff', .47);
    for (let i = 0; i < 46*detail; ++i) {
        const p = (time*1.68 + noise(i)) % 1;
        const x = -(.16 + p)*L, y = (noise(3*i + 3)-.5) * h * (1+2*p);
        gem(c, x, y, .039*L*noise(i+2), 1.4, i%3 ? edge : light, 1-p);
    }
}

export function projectile(c, { hand, fx, r, targets, colors, flight, age, time, detail, element }) {
    if (flight <= 0 || age > .14) return;
    const [shade, light, edge] = colors;
    const fire = fx === 'flame', base = fx === 'spark';
    for (const to of targets) {
        const dx = to.x - hand.x, dy = to.y - hand.y;
        const L = Math.hypot(dx, dy);
        const p = flight, arc = Math.min(L*.18, r*.63) * (base ? -.41 : 1);
        const x = hand.x + dx*p, y = hand.y + dy*p - Math.sin(Math.PI*p)*arc;
        c.save();
        c.globalAlpha *= 1 - ease(age/.14);
        glow(c, x, to.feet, r*1.66, light, .39*ease(p*3), .13);
        c.translate(x,y);
        c.rotate(Math.atan2(dy - Math.cos(p*Math.PI)*Math.PI*arc, dx));
        const size = .05 + .95*ease(p*2.58);
        c.scale(size, size);
        if (fire) lance(c, Math.hypot(x-hand.x,y-hand.y)/size, r, time, colors, detail);
        else {
            const R = r * (base ? .19 : .34);
            glow(c, -R, 0, R*4.2, shade, .73);
            if (element === 'ice') {
                for (let i=0; i<7; ++i) {
                    const p = (time*1.67 + i/7)%1;
                    gem(c,-R*p*5, (noise(i)-.5)*R*2, R*.7, R*.19, edge, 1-p);
                }
            }
            if (element === 'fire') {
                for (let i=0; i<14*detail; ++i) {
                    const p = (time*2.36 + noise(i))%1;
                    const x = -R*(.82+4*p), y = R*(noise(i*3)-.5-p*p);
                    glow(c, x,y,R*.93, i%3 ? light : shade, .88*(1-p));
                    gem(c, x,y,R*.39, R*.053,edge,1-p);
                }
            }
            for (let j = 0; j < (base ? 2 : 5); ++j) {
                c.beginPath();
                for (let k = 0; k <= 22; ++k) {
                    const d = k/22;
                    const x = -Math.min(.93*L, R*8) * d;
                    const shape = element === 'lightning' ? 3*(noise(k*5 + Math.floor(time*15)+j*2)-.5)
                        : Math.sin(time*17 - d*10 + j*2.4);
                    const y = shape * R * Math.sin(d*Math.PI);
                    c.lineTo(x, y);
                }
                paint(c, light, R*.38, .32);
                paint(c, edge, 1.4, .94);
            }
            glow(c, -.41*R, 0, R*1.98, light, .95);
            gem(c, -.64*R, 0, R*1.54, R*.45, edge);
            star(c, -.47*R, 0, R*1.21, '#ffffff', time*5.2);
        }
        c.restore();
    }
}

export function embers(c, x, y, r, p, colors, detail) {
    const [shade, light, edge] = colors;
    c.save();
    c.globalAlpha *= 1 - ease(p);
    for (let i = 0; i < 18*detail; ++i) {
        const life = (p*2.4+noise(i))%1;
        const base = x+(noise(2*i+3)-.5)*r*.95, peak = y-life*r*.91;
        const sway = r * .26 * Math.sin(i*1.9 + p*12);
        const width = r*.16*(1-life);
        c.beginPath();
        c.moveTo(base-width, y);
        c.quadraticCurveTo(base+sway, y-r*.3, base-sway, peak);
        c.quadraticCurveTo(base+sway*.43, y-r*.22, base+width, y);
        paint(c, i%3 ? shade : light, 0, .68*Math.sin(life*Math.PI));
        gem(c, base+sway, peak-.21*r, 1.5, 5, edge, 1-life);
    }
    scatter(c, x, y, r*1.21, p, colors, 26*detail, true);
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
