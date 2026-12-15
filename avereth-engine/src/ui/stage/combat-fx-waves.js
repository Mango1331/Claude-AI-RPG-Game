import { clamp, ease, noise, mix, glow, paint, gem, polygon, tau } from './combat-fx-light.js';

// One sheet for the whole *visible* band, including a split band with the
// caster between two targets. Sorting or omitting an interior point must not
// generate new discharges. Only the per-strike painter deals in individuals.
export function waveFront(hand, targets, r, flight, after = 0) {
    const xs = targets.map(a => a.x), ys = targets.map(a => a.y);
    const left = Math.min(...xs), right = Math.max(...xs);
    const cx = (left + right) * .5, cy = (Math.min(...ys) + Math.max(...ys)) * .5;
    const width = (right - left) * .5 + r*.69;
    const feet = Math.max(...targets.map(a => a.feet));
    const height = Math.max(r, feet - cy);
    const dir = cx < hand.x ? -1 : 1;
    const grow = ease(flight*2.35);
    const front = mix(hand.x, cx + dir*width, flight) + dir*after*r*.47;
    const span = (right - left)*.5*ease(flight) + r*(.16+.53*grow+after*.23);
    return {
        cx, cy, feet, dir, front, angle: 0,
        x: front - dir*span, y: mix(hand.y, cy, ease(flight)),
        width: span, height: height*(.19 + .92*grow + .15*after),
        band: width,
    };
}

// Longitudinal pressure pulse. Its edge only translates and widens. The
// luminous rim, nearby compression lines and reflected light share a phase.
function pressure(c, { r, time, colors, detail, flight }, { front, y, dir, width, height, feet }) {
    const [shade, light, edge] = colors;
    const h = height;
    const depth = 2*width;
    const bow = Math.min(depth*.42,h*.46);
    c.save();
    c.translate(front, y);
    c.scale(dir, 1);
    glow(c, -.51*depth, feet-y, depth*.81, light, .54, .12);
    glow(c, -.23*depth, 0, depth*.76, shade, .52, h/depth*1.78);
    const gradient = c.createLinearGradient(-depth,0,0,0);
    gradient.addColorStop(0, shade+'00');
    gradient.addColorStop(.55, shade+'32');
    gradient.addColorStop(.87, light+'78');
    gradient.addColorStop(1, edge+'ed');
    function line(d, height) {
        c.beginPath();
        c.moveTo(-bow-d, -height);
        c.bezierCurveTo(-d, -.68*height, -d, -.27*height, -d, 0);
        c.bezierCurveTo(-d, .27*height, -d, .68*height, -bow-d, height);
    }
    line(0,h);
    c.quadraticCurveTo(-depth*.69, h*.71, -depth, h*.64);
    c.lineTo(-depth, -h*.64);
    c.quadraticCurveTo(-depth*.69,-h*.71,-bow,-h);
    paint(c,gradient);
    for (let i=0; i<10*detail; ++i) {
        const p = (time*1.56+i*.108)%1;
        line(p*depth*.74, h*(1-p*.45));
        paint(c, i%3 ? light : edge, 1.15+h*.037*p, .45*(1-p)**2);
    }
    for (let i=0; i<50*detail; ++i) {
        const t = (time*1.8 + noise(i*3)) % 1;
        const u = 2*noise(i)-1;
        const x = -bow*Math.pow(u,4)-t*depth;
        const z = h*u*(1-.18*t);
        c.beginPath();
        c.moveTo(x, z);
        c.lineTo(x-depth*(.025+noise(i+2)*.23), z+u*t*4);
        paint(c, i%3 ? light : edge, .8+noise(i+9)*2, .84*Math.sin(t*Math.PI));
    }
    line(0, h);
    paint(c, light, h*.18, .19);
    paint(c, light, h*.077, .91);
    paint(c, edge, h*.035);
    paint(c, '#f6ffff', 1.35);
    for (const sign of [-1,1]) {
        const x = -bow, y = sign*h;
        c.beginPath();
        c.moveTo(x,y);
        c.bezierCurveTo(x-.39*r,y+sign*r*.10,x-r*.92,y-sign*r*.18,x-1.11*r,y-sign*r*.13);
        paint(c, gradient, 2.4);
        glow(c, x,y, r*.34, light, .82*ease(flight*3));
    }
    c.restore();
}

// A portcullis of magic. A single foundation rises from below the whole band.
// The lattice is continuous regardless of how many targets were recorded.
function wall(c, { r, time, flight, colors, detail }, { cx, feet, band, height }, after) {
    const [shade,light,edge] = colors;
    const rise = ease((flight-.09)*1.31);
    const h = height*1.92*rise*(1-.21*after);
    const w = band*(.36+.64*ease(flight*2));
    c.save();
    c.translate(cx,feet);
    glow(c,0,0,w*1.39,light,.67,.16);
    c.beginPath();
    c.ellipse(0,0,w,r*.15,0,0,tau);
    paint(c, edge,1.8);
    if (h > 1) {
        const panel = c.createLinearGradient(0,0,0,-h);
        panel.addColorStop(0,edge+'d7');
        panel.addColorStop(.15, light+'9c');
        panel.addColorStop(.59, shade+'71');
        panel.addColorStop(.93, light+'58');
        panel.addColorStop(1, edge+'bf');
        const arch = x => -h*(1-.13*x*x);
        c.beginPath();
        c.moveTo(-w,0);
        c.lineTo(-w,arch(-1));
        c.quadraticCurveTo(0,-1.13*h,w,arch(1));
        c.lineTo(w,0);
        c.closePath();
        paint(c,panel);
        paint(c,light,5,.54);
        paint(c,edge,1.6);
        c.save();
        c.clip();
        const count = Math.max(4, Math.ceil(w/(r*.46)));
        const step = w/count;
        for (let i=-count; i<=count; ++i) {
            const x = i*step;
            const p = (time*1.21+noise(i+count))%1;
            const y = arch(i/count);
            c.beginPath();
            c.moveTo(x,0);
            c.lineTo(x,y);
            paint(c,edge,1.24,.46);
            gem(c,x,y*p,step*.14,h*.44,light, .81*Math.sin(p*Math.PI));
            if (i%2 === 0) gem(c,x,y*p,step*.12,h*.11,edge);
            if (detail < .7) continue;
            const offset = (time*.31)%1;
            for (let k=0; k<=4; ++k) {
                const mid = -h*(k+offset)*.25;
                polygon(c,[x,mid-h*.125,x+step,mid,x,mid+h*.125,x-step,mid]);
                paint(c,edge,1,.31);
            }
        }
        c.restore();
        for (const sign of [-1,1]) {
            gem(c, sign*w, -h*.47, r*.052, h*.53, edge);
            glow(c, sign*w,-h*.87, r*.46,light,.78);
        }
    }
    c.restore();
}

// A stationary rupture. Before contact the ground lights up and a single
// seam opens between the outer extents. At contact the seam vents upward.
function rift(c, { r, time, flight, colors, detail }, { cx, feet, band, height }, after) {
    const [shade,light,edge] = colors;
    const w = band*(.18+.82*ease(flight*1.32));
    const lift = ease((flight-.68)*3.125) * (1-.58*after);
    const h = height*(.25 + 1.58*lift);
    c.save();
    c.translate(cx,feet);
    glow(c,0,0,w*1.69,shade,.75,.22);
    for (let i=0; i<3; ++i) {
        const phase = (time*.8+i/3)%1;
        c.beginPath();
        c.ellipse(0,0,w*(1.34-phase*.52),r*(.39-.22*phase),0,0,tau);
        paint(c, i === 1 ? light : edge, 1.1 + 1.8*phase, Math.sin(Math.PI*phase));
    }
    const count = Math.floor(34*detail);
    for (let i=0; i<count; ++i) {
        const x = w*(noise(i*3+9)*2-1), q = noise(i*4+33);
        const p = (time*.88 + q)%1;
        const top = -h*(.42+.69*noise(i*2));
        const dx = (noise(i)-.5)*r*.35;
        const vent = c.createLinearGradient(0,0,0,top);
        vent.addColorStop(0, edge);
        vent.addColorStop(.31, light+'ad');
        vent.addColorStop(1,shade+'00');
        polygon(c,[x-r*.17,0,x+dx,top,x+r*.15,0]);
        paint(c,vent,0,.36+.57*lift);
        gem(c,x+p*dx,top*p,1+q*1.7,r*(.031+.15*q),edge,Math.sin(p*Math.PI));
    }
    for (let j=0; j<3; ++j) {
        c.beginPath();
        for (let k=-22; k<=22; ++k) {
            const y = (noise(k+36*j)-.5)*(.08+.21*flight)*r;
            c.lineTo(w*k/22,y);
        }
        paint(c,light,7,.38);
        paint(c,edge,1.7);
    }
    c.restore();
}

export function wave(c, data) {
    const { hand, targets, r, flight, age, parts } = data;
    if (!targets.length || flight <= 0 || parts.wave === 'off') return;
    const after = clamp(age / .55);
    if (after >= 1) return;
    const frame = waveFront(hand,targets,r,flight,after);
    c.save();
    c.globalAlpha *= ease(flight*5)*(1-ease(after));
    if (parts.wave === 'rift') rift(c,data,frame,after);
    else if (parts.wave === 'wall') wall(c,data,frame,after);
    else pressure(c,data,frame);
    c.restore();
}
