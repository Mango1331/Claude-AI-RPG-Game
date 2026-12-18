import { clamp, ease, noise, mix, glow, paint, gem, polygon, star, tau } from './combat-fx-light.js';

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
    // A few travelling pinpricks run out along the rim, without twisting it.
    for (const sign of [-1,1]) {
        const p = (time*1.07 + (sign > 0 ? .43 : 0)) % 1;
        const u = .81*p*(1-p)**2 + 2.04*p*p*(1-p) + p**3;
        star(c, -bow*p**3, h*u*sign, r*.27*Math.sin(p*Math.PI), '#ecffff');
        const x = -bow, y = sign*h;
        c.beginPath();
        c.moveTo(x,y);
        c.bezierCurveTo(x-.39*r,y+sign*r*.10,x-r*.92,y-sign*r*.18,x-1.11*r,y-sign*r*.13);
        paint(c, gradient, 2.4);
        glow(c, x,y, r*.34, light, .82*ease(flight*3));
    }
    c.restore();
}

// A luminous curtain unfurls from the ground in one continuous arch.
// Read the figures through the translucent centre, leave the rim brilliant.
function wall(c, { r, time, flight, colors, detail }, { cx, feet, band, height }, after) {
    const [shade,light,edge] = colors;
    const rise = ease((flight-.04)*1.36);
    const h = height*1.99*rise*(1-.21*after);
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
        panel.addColorStop(.21, light+'65');
        panel.addColorStop(.56, shade+'26');
        panel.addColorStop(.85, light+'3d');
        panel.addColorStop(1, edge+'a5');
        c.beginPath();
        c.moveTo(-w,0);
        c.quadraticCurveTo(-w*.86,-.37*h,-w,-.91*h);
        c.bezierCurveTo(-w*.55,-.58*h,-w*.31,-.85*h,0,-h);
        c.bezierCurveTo(w*.31,-.85*h,w*.55,-.58*h,w,-.91*h);
        c.quadraticCurveTo(w*.86,-.37*h,w,0);
        c.closePath();
        paint(c,panel);
        paint(c,light,9,.23);
        paint(c,light,4,.61);
        paint(c,edge,1.56);
        c.save();
        c.clip();
        for (let i=0; i<35*detail; ++i) {
            const x = (noise(i)*2-1)*w;
            const p = (time*.92+noise(i+48))%1;
            const z = x+r*.16*Math.sin(time*1.38+x*.056);
            gem(c,z,-h*p,r*(.03+.12*noise(i*3)),h*.53,light, .42*Math.sin(p*Math.PI));
            gem(c,z,-h*p,r*.021,r*(.11+.49*noise(i+17)),edge,.91*Math.sin(p*Math.PI));
        }
        c.restore();
        for (const sign of [-1,1]) {
            c.beginPath();
            c.moveTo(0,-.89*h);
            c.bezierCurveTo(sign*w*.29,-h*.82,sign*w*.53,-h*.54,sign*w*1.12,-.91*h);
            paint(c,edge,1.43);
            glow(c, sign*w,-h*.91, r*.46,light,.78);
            gem(c, sign*w,-h*.91,r*.056,h*.13,edge);
        }
        gem(c,0,-h*.9,r*.15,h*.17,shade);
        gem(c,0,-h*.9,r*.09,h*.16,edge);
        star(c,0,-h*.9,r*.4,edge);
    }
    c.restore();
}

// A stationary rupture. Before contact the ground lights up and a single
// seam opens between the outer extents. At contact the seam vents upward.
function rift(c, { r, time, flight, colors, detail }, { cx, feet, band, height }, after) {
    const [shade,light,edge] = colors;
    const w = band*(.18+.82*ease(flight*1.32));
    // Inscribe the ground on approach. The jets break the surface only
    // on contact, then fold back into the same line.
    const lift = ease(after*4.8)*(1-ease((after-.22)/.78));
    const h = height*(.12 + .14*flight + 1.91*lift);
    c.save();
    c.translate(cx,feet);
    glow(c,0,0,w*1.69,shade,.86,.27);
    for (let i=0; i<3; ++i) {
        const phase = (time*.8+i/3)%1;
        c.beginPath();
        c.ellipse(0,0,w*(1.34-phase*.52),r*(.39-.22*phase),0,0,tau);
        paint(c, i === 1 ? light : edge, 1.1 + 1.8*phase, Math.sin(Math.PI*phase));
    }
    // A star-shaped crack in perspective under the jets.
    for (let i=0; i<16; ++i) {
        const x = Math.cos(i*tau/16), y = Math.sin(i*tau/16);
        const t = 1.22 + .18*Math.sin(i+time*3);
        polygon(c,[x*w*t,y*r*.46*t,x*w*.63-y*r*.19,y*r*.22+x*r*.085,0,0,
            x*w*.77+y*r*.11,y*r*.29-x*r*.1]);
        paint(c,light,0,.49);
        paint(c,edge,1.32,.81);
    }
    const count = Math.floor(29*detail);
    for (let i=0; i<count; ++i) {
        const x = w*(noise(i*3+9)*2-1), q = noise(i*4+33);
        const p = (time*.88 + q)%1;
        const top = -h*(.42+.69*noise(i*2));
        const dx = (noise(i)-.5)*r*.47 + x*.19;
        const vent = c.createLinearGradient(0,0,0,top);
        vent.addColorStop(0, edge);
        vent.addColorStop(.49, light+'ad');
        vent.addColorStop(1,shade+'00');
        polygon(c,[x-r*.17,0,x+dx,top,x+r*.15,0]);
        paint(c,vent,0,.36+.57*lift);
        if (i%2 === 0) {
            c.beginPath();
            c.moveTo(x,0);
            c.lineTo(x+dx*.33,top*.47);
            c.lineTo(x+dx*.72,top*.57);
            c.lineTo(x+dx,top);
            paint(c,vent,2.4);
        }
        gem(c,x+p*dx,top*p,1+q*2.7,r*(.041+.19*q),edge,Math.sin(p*Math.PI));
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

// The crack loses height first. Its two closing edges leave a single
// seam across the affected band, independent of target order and count.
function seam(c,{r,colors:[shade,light,edge]},frame,p){
    const w=frame.band*(1-.64*ease(p));
    c.save();
    c.translate(frame.cx,frame.feet);
    c.globalAlpha*=ease(p*5)*(1-ease(p));
    glow(c,0,0,w*1.51,shade,.84,.22);
    for(const sign of [-1,1]){
        const bow=sign*r*.32*(1-p);
        c.beginPath();
        c.moveTo(-w,0);
        c.bezierCurveTo(-w*.54,bow,w*.54,bow,w,0);
        paint(c,light,r*.076,.42);
        paint(c,edge,1.74);
        star(c,sign*w,0,r*.27,edge);
    }
    for(let i=0;i<15;i++){
        const life=clamp(p*(1+noise(i)));
        const y=-r*(.24+noise(i+8))*life;
        gem(c,w*(noise(i*3)-.5)*2,y,r*.021,r*.12*(1-life),edge,1-life);
    }
    c.restore();
}

export function wave(c, data, contacts) {
    const { hand, targets, r, flight, age, parts } = data;
    if (!targets.length || flight <= 0 || parts.wave === 'off') return;
    if(parts.wave==='rift'&&data.element==='arcane'&&age>0&&age<1.24){
        const affected=targets.filter((_,i)=>contacts[i].after<contacts[i].before);
        if(affected.length)seam(c,data,waveFront(hand,affected,r,1),age/1.24);
    }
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
