// Every frame is sampled directly from the receipt clock. No particle state,
// random calls, timers, assets or caches survive a change of scene.
export const tau = Math.PI * 2;
export const clamp = t => Math.max(0, Math.min(1, t));
export const mix = (a, b, t) => a + (b - a) * t;
export const noise = i => Math.abs(Math.sin(i * 129.41 + 42.63) * 48329.12) % 1;
export function ease(t) {
    t = clamp(t);
    return t * t * (3 - 2 * t);
}

// Penumbra, midtone and hot edge. A single family across the caster,
// projectile, light on the ground and the last flecks of a hit.
const inks = {
    arcane: ['#4133ee', '#24beff', '#a8fff9'],
    // Accents within the same arcane family. These are not new aspects.
    spark: ['#136aaf', '#67ceff', '#f3ffff'],
    bolt: ['#5625cc', '#ac86ff', '#d2faff'],
    focus: ['#17438e', '#e9b65d', '#fff4bd'],
    blink: ['#452499', '#8795ff', '#d9fff6'],
    mend: ['#08603e', '#51e7a5', '#fcffbf'],
    fire: ['#e32306', '#ff7708', '#ffe977'],
    ice: ['#1278db', '#55e3ff', '#eeffff'],
    lightning: ['#4727dc', '#a491ff', '#fdfbc1'],
    earth: ['#9a4e23', '#e3a244', '#ffe4b2'],
    wind: ['#148f88', '#88fcbd', '#e7fff5'],
    shadow: ['#4714a4', '#b652fd', '#f6caff'],
    light: ['#ff941f', '#ffde6e', '#ffffe6'],
    poison: ['#458627', '#baee51', '#f3ffb5'],
    water: ['#0961c5', '#27d8cd', '#dbfff6'],
    nature: ['#167755', '#6cea84', '#ecffc0'],
    blood: ['#b52f45', '#eb5673', '#ffdaad'],
    sound: ['#6229cd', '#fb98ff', '#ffeef1'],
    steel: ['#475391', '#94bbeb', '#f6fdff'],
    gold: ['#be4d21', '#ffa640', '#fff2b6'],
};
export function ink(element, fallback) {
    return Object.hasOwn(inks, element) ? inks[element] : inks[fallback];
}

export function paint(c, color, width = 0, opacity = 1) {
    const alpha = c.globalAlpha;
    c.globalAlpha = alpha * clamp(opacity);
    if (width > 0) {
        c.lineWidth = width;
        c.strokeStyle = color;
        c.stroke();
    } else {
        c.fillStyle = color;
        c.fill();
    }
    c.globalAlpha = alpha;
}

export function glow(c, x, y, r, color, opacity = 1, squash = 1) {
    if (r <= 0 || opacity <= 0) return;
    c.save();
    c.translate(x, y);
    c.scale(1, squash);
    const g = c.createRadialGradient(0, 0, 0, 0, 0, r);
    g.addColorStop(0, color);
    g.addColorStop(.33, color + '85');
    g.addColorStop(1, color + '00');
    c.globalAlpha *= clamp(opacity);
    c.fillStyle = g;
    c.fillRect(-r, -r, 2 * r, 2 * r);
    c.restore();
}

export function polygon(c, coords) {
    c.beginPath();
    for (let i = 0; i < coords.length; i += 2) c.lineTo(coords[i], coords[i + 1]);
    c.closePath();
}

export function gem(c, x, y, w, h, color, alpha = 1) {
    polygon(c, [x, y-h, x+w, y, x, y+h, x-w, y]);
    paint(c, color, 0, alpha);
}

export function star(c, x, y, r, color, spin = 0) {
    c.save();
    c.translate(x, y);
    c.rotate(spin);
    glow(c, 0, 0, r, color, .57);
    gem(c, 0, 0, r, r*.055, color);
    gem(c, 0, 0, r*.045, r*.77, '#fffdf1');
    glow(c, 0, 0, r*.29, '#ffffff');
    c.restore();
}

// A broken outer dial with alternating inlaid glyphs and counter-rotating petals.
export function seal(c, x, y, r, phase, colors, tilt = 1, points = 6) {
    if (r < 2) return;
    const [, light, rim] = colors;
    c.save();
    c.translate(x, y);
    c.scale(tilt, 1);
    c.rotate(phase);
    c.beginPath();
    for (const q of [1, .77, .70]) {
        c.moveTo(q*r, 0);
        c.arc(0, 0, q*r, 0, tau);
    }
    paint(c, light, 3.5, .28);
    paint(c, rim, 1.15, .95);
    c.beginPath();
    for (let i = 0; i < points * 4; ++i) {
        c.rotate(tau / (points * 4));
        c.moveTo(-.04*r, -.825*r);
        c.lineTo(0, i % 2 ? -.91*r : -1.02*r);
        c.lineTo(.04*r, -.825*r);
        if (i % 4 === 0) {
            c.moveTo(0, -r);
            c.lineTo(0, -1.11*r);
            c.moveTo(-.16*r, -.66*r);
            c.lineTo(0, -.54*r);
            c.lineTo(.16*r, -.66*r);
        }
    }
    paint(c, rim, 1.35);
    c.rotate(-2 * phase);
    c.beginPath();
    for (let i = 0; i < points; ++i) {
        c.rotate(tau / points);
        c.moveTo(0, 0);
        c.quadraticCurveTo(-.19*r, -.37*r, 0, -.68*r);
        c.quadraticCurveTo(.19*r, -.37*r, 0, 0);
    }
    paint(c, light, 1.25, .92);
    c.restore();
}

export function scatter(c, x, y, r, p, colors, count, rise = false) {
    if (p < 0 || p >= 1) return;
    for (let i = 0; i < count; ++i) {
        const a = tau * noise(i*3), u = Math.sin(a), v = Math.cos(a);
        const t = clamp(p * (1 + noise(i+2)*.85));
        if (t >= 1) continue;
        const d = (.13 + noise(i*3+1))*r*(1 - (1-t)**3);
        const l = (1-t)*r*(.028 + noise(i+7)*.14);
        const fall = r * (rise ? -.64 : .55) * t*t;
        c.beginPath();
        c.moveTo(x + u*d, y + v*d + fall);
        c.lineTo(x + u*(d+l), y + v*(d+l) + fall);
        paint(c, i % 3 ? colors[1] : colors[2], 1+2*noise(i+1), 1-t);
    }
}

// This canvas contains only effects. Let an intervening, uninvolved actor
// occlude the light sheet without breaking the continuous crest above it.
export function spare(c, actors, source, targets) {
    c.save();
    c.globalCompositeOperation = 'destination-out';
    c.globalAlpha = 1;
    for (const a of actors) {
        if (!a || a === source || targets.includes(a) ||
            (a.id && (a.id === source.id || targets.some(t => t.id === a.id)))) continue;
        c.save();
        c.translate(a.x, a.y);
        c.scale(.55, 1);
        const r = a.height * .63;
        const g = c.createRadialGradient(0, 0, r*.66, 0, 0, r);
        g.addColorStop(0, '#000');
        g.addColorStop(1, '#0000');
        c.fillStyle = g;
        c.fillRect(-r, -r, r*2, r*2);
        c.restore();
    }
    c.restore();
}
