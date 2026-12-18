import { tau, ease, noise, glow, paint, polygon, gem, star } from './combat-fx-light.js';
import {firebird,eclipse} from './combat-fx-script.js';

// A path supplies both position and tangent. Changing it never changes the
// release, endpoint or contact clock. Height is limited by the actual scene.
export function flightAt(hand, target, progress, r, path, small = false) {
    const dx = target.x - hand.x, dy = target.y - hand.y;
    const length = Math.hypot(dx, dy);
    const angle = progress * Math.PI;
    let rise = 0, slope = 0;
    if (path === 'arc') {
        const lift = Math.min(length*.18, r*.63) * (small ? -.41 : 1);
        rise = lift*Math.sin(angle);
        slope = lift*Math.PI*Math.cos(angle);
    } else if (path === 'high') {
        const lift = Math.min(length*.46, r*1.68, Math.max(0, Math.min(hand.y,target.y)-.23*r));
        rise = 4*lift*progress*(1-progress);
        slope = 4*lift*(1-2*progress);
    } else if (path === 'weave') {
        const lift = Math.min(length*.18, r*.77);
        rise = lift*Math.sin(2*angle)*Math.sin(angle);
        slope = lift*Math.PI*(2*Math.cos(2*angle)*Math.sin(angle)+Math.sin(2*angle)*Math.cos(angle));
    }
    const x = hand.x + dx*progress, y = hand.y + dy*progress - rise;
    return { x, y, angle: Math.atan2(dy-slope, dx), travelled: Math.hypot(x-hand.x,y-hand.y) };
}

// Sample the wake back along the actual curve. Draw it in the local
// coordinate system of the tip. Preserve the straight classic lance plume
// on the much shallower, original arc.
function wakeAt(hand, target, pos, flight, size, r, path) {
    if (path !== 'weave' && path !== 'high') return (x,y) => [x,y];
    const cos = Math.cos(pos.angle), sin = Math.sin(pos.angle);
    const step = size / Math.max(1, Math.hypot(target.x-hand.x,target.y-hand.y));
    return (back,normal) => {
        const p = flightAt(hand, target, Math.max(0,flight+back*step), r, path);
        const x = (p.x-pos.x)/size, y = (p.y-pos.y)/size;
        const turn = p.angle-pos.angle;
        return [x*cos+y*sin-normal*Math.sin(turn), y*cos-x*sin+normal*Math.cos(turn)];
    };
}

// The two original Flame Lance layers share a local axis and dimensions.
// The glow and changing tongues belong to the wake, never to the head.
function flame(c, { length:L, height:h, colors, time, detail, wake }) {
    const [shade, light, edge] = colors;
    glow(c, ...wake(-L*.44, 0), L*.78, shade, .72, .57);
    glow(c, ...wake(-L*.28, 0), L*.43, light, .8, .65);
    const g = c.createLinearGradient(-L, 0, 0, 0);
    g.addColorStop(0, shade+'00');
    g.addColorStop(.24, shade+'b3');
    g.addColorStop(.79, light);
    g.addColorStop(1, edge);
    for (let i=0; i<13*detail; ++i) {
        const p = (time*1.93 + i*.27) % 1;
        const u = .41 + .72*p;
        const amp = h * (i%2 ? 1 : -1) * (.62 + noise(i)*.83) * Math.sin(p*Math.PI);
        c.beginPath();
        c.moveTo(...wake(-.04*L, 0));
        c.bezierCurveTo(...wake(-.31*L, amp*1.4), ...wake(-u*.68*L, -amp*.49), ...wake(-u*L, amp));
        c.bezierCurveTo(...wake(-u*.81*L, -amp*.65), ...wake(-u*.38*L, amp*.61), ...wake(-.04*L, 0));
        paint(c, g, 0, .81);
        paint(c, i%3 ? light : edge, .94, Math.sin(p*Math.PI)*.82);
    }
    for (let i=0; i<16*detail; ++i) {
        const p = (time*2.7 + noise(i*3+73)) % 1;
        const x = -(.29+p*.79)*L;
        const y = (i%2 ? 1 : -1)*h*(.5+noise(i)*.67)*Math.sin(p*Math.PI);
        glow(c, ...wake(x,y), h*(.29+noise(i)*.49), i%2 ? light : shade, .83*(1-p));
        gem(c, ...wake(x,y), h*.46, h*.048, edge, 1-p);
    }
}

function lance(c, { length:L, height:h, colors }) {
    const [, light, edge] = colors;
    polygon(c, [0,0, -.37*L,-.51*h, -.29*L,-.16*h, -.97*L,0,
        -.29*L,.16*h, -.37*L,.51*h]);
    paint(c, light);
    paint(c, edge, 1.75);
    polygon(c, [0,0, -.33*L,-.41*h, -.27*L,-.09*h, -.88*L,0, -.23*L,.12*h]);
    paint(c, '#fffde4');
    gem(c, -.28*L, 0, .11*L, .22*h, edge);
    star(c, -.23*L, 0, h*.71, '#ffffff', .47);
}

function braid(c, { colors, time, length, radius, small, wake }) {
    const [, light, edge] = colors;
    for (let j=0; j<(small ? 2 : 5); ++j) {
        c.beginPath();
        for (let k=0; k<=22; ++k) {
            const d = k/22;
            const y = Math.sin(time*17 - d*10 + j*2.4)*radius*Math.sin(d*Math.PI);
            c.lineTo(...wake(-Math.min(length, radius*8)*d, y));
        }
        paint(c, light, radius*.38, .32);
        paint(c, edge, 1.4, .94);
    }
}

function lightning(c, { colors, time, length, height, wake }) {
    const [shade,light,edge] = colors;
    const seed = Math.floor(time*11);
    function node(k) {
        const p = k/24;
        return [-length*p, height*(noise(k*5 + seed)-.5)*Math.sin(p*Math.PI)*1.44];
    }
    c.beginPath();
    for (let k=0; k<=24; ++k) c.lineTo(...wake(...node(k)));
    paint(c, shade, height*.43, .18);
    paint(c, light, height*.13, .85);
    paint(c, edge, 2.26);
    for (let k=3; k<24; k+=5) {
        const [x,y] = node(k);
        const sign = k%2 ? 1 : -1;
        const reach = height*sign*(.61+noise(seed+3*k)*.83);
        c.beginPath();
        c.moveTo(...wake(x,y));
        c.lineTo(...wake(x-length*.05, y+reach*.56));
        c.lineTo(...wake(x-length*.091, y+reach*.39));
        c.lineTo(...wake(x-length*.103, y+reach*.75));
        c.lineTo(...wake(x-length*.174, y+reach));
        paint(c, light, height*.081,.61);
        paint(c, edge, 1.24);
        glow(c,...wake(x,y),height*.71,light,.68);
        gem(c,...wake(x,y),height*.15,height*.048,'#fff');
    }
}

// Expanding coils and the glint remaining on the lee side of each one.
function smoke(c, { colors, time, length, height, wake }) {
    const [shade, light, edge] = colors;
    for (let i=0; i<15; ++i) {
        const p = (i/15+time*1.14)%1;
        const [x,y] = wake(-length*p, height*(.44*Math.sin(i+time*3)-p*p));
        const size = height*(.35+.91*p);
        glow(c,x,y,size*1.7,shade,.84*(1-p));
        c.beginPath();
        c.arc(x,y,size,1.22*tau*p,1.22*tau*p + 3.8);
        paint(c, light, size*.31, .49*(1-p));
        paint(c, edge, 1.1, .62*(1-p));
    }
}

function frost(c, { colors, time, length, height, wake }) {
    const [shade,light,edge] = colors;
    for (let i=0; i<19; ++i) {
        const p = (i/19 + time*1.27)%1;
        const x = -length*(.1+.77*p);
        const y = (i%2 ? 1 : -1)*height*(.45+noise(i)*1.15)*(.53+.81*p);
        const life = Math.sin(p*Math.PI);
        const a = wake(x,y*.74), b = wake(x-length*.106,y*1.18);
        const d = wake(x-length*.21,y*1.32), e = wake(x-length*.075,y*.887);
        polygon(c,[...a,...b,...d,...e]);
        paint(c,shade,0,.79*life);
        paint(c,edge,1.3,life);
        polygon(c,[...a,...b,...d]);
        paint(c,light,0,.82*life);
        if (i%3 === 0) star(c,...b,height*.23*life,edge,.57);
    }
}

function shard(c, { colors, length, height, time }) {
    const [shade,light,edge] = colors;
    const w = Math.min(length*.81,height*3.29), h = height*.76;
    glow(c,-w*.46,0,w*.96,light,.53,.73);
    for (const sign of [-1,1]) {
        polygon(c,[0,0,-.7*w,sign*h,-w,0]);
        paint(c,sign>0 ? shade : light);
        paint(c,edge,1.45);
        polygon(c,[0,0,-.52*w,sign*h*.31,-.7*w,sign*h]);
        paint(c,edge,0,.78);
    }
    const p = -w*(.46+.18*Math.cos(8*time));
    polygon(c,[p,0,p-w*.053,-h*.64,p-w*.014,-h*.66,p+w*.094,0]);
    paint(c,'#f9ffff',0,.82);
    gem(c,-w*.39,0,w*.39,h*.16,'#ffffff');
    polygon(c,[-.65*w,0,-.7*w,-h,-w,0,-.7*w,h]);
    paint(c,edge,1.24);
}

function orb(c, { colors, time, radius }) {
    const [shade,light,edge] = colors;
    glow(c, -radius, 0, radius*2.68, light, .76);
    const g = c.createRadialGradient(-radius*.71,-radius*.26,0,-radius,0,radius);
    g.addColorStop(0,'#ffffff');
    g.addColorStop(.29,edge);
    g.addColorStop(.63,light);
    g.addColorStop(1,shade);
    c.beginPath();c.arc(-radius,0,radius,0,tau);
    paint(c,g);paint(c,edge,1.53);
    for (const i of [-1,1]) {
        c.beginPath();
        c.ellipse(-radius,0,radius*1.65,radius*.57,i*time*2,.1,5.51);
        paint(c,edge,1.54);
    }
}

function bolt(c, { colors, time, radius:r }) {
    const [shade,light,edge] = colors;
    glow(c, -r, 0, r*4.2, shade, .73);
    glow(c, -.41*r, 0, r*1.98, light, .95);
    gem(c, -.64*r, 0, r*1.54, r*.45, edge);
    star(c, -.47*r, 0, r*1.21, '#ffffff', time*5.2);
}

function spark(c, { colors, time, radius }) {
    glow(c,-radius,0,radius*3.2,colors[1],.82);
    gem(c,-radius,0,radius*1.81,radius*.32,colors[2]);
    star(c,-radius*.55,0,radius*1.18,'#ffffff',time*5.2);
}

function cinders(c, { colors, time, length, height, detail, wake }) {
    for (let i=0; i<46*detail; ++i) {
        const p = (time*1.68 + noise(i)) % 1;
        const x = -(.16 + p)*length, y = (noise(3*i + 3)-.5) * height * (1+2*p);
        gem(c, ...wake(x,y), .039*length*noise(i+2), 1.4, i%3 ? colors[2] : colors[1], 1-p);
    }
}

const trails = { flame, braid, lightning, smoke, frost };
const heads = { lance, bolt, spark, shard, orb, firebird, eclipse };

export function projectile(c, { hand, parts, r, targets, colors, flight, age, time, detail, fx }) {
    const core = Object.hasOwn(heads,parts.core) && heads[parts.core];
    const trail = Object.hasOwn(trails,parts.trail) && trails[parts.trail];
    if ((!core && !trail) || flight <= 0 || age > .14) return;
    for (const to of targets) {
        const pos = flightAt(hand, to, flight, r, parts.path, fx === 'spark');
        const size = .05 + .95*ease(flight*2.58);
        // Keep even the furthest spark (1.16 lengths) ahead of the staff.
        const length = Math.min(r*3.84, pos.travelled*.85/size);
        const height = Math.min(r*.48, length*.21);
        const small = fx === 'spark';
        const radius = Math.min(length*.4, r*(small ? .19 : .34));
        const wake = wakeAt(hand, to, pos, flight, size, r, parts.path);
        const shape = { length, height, radius, small, colors, time, detail, wake };
        c.save();
        c.globalAlpha *= 1-ease(age/.14);
        if (core) glow(c,pos.x,to.feet,r*1.66,colors[1],.39*ease(flight*3),.13);
        c.translate(pos.x,pos.y);
        c.rotate(pos.angle);
        c.scale(size,size);
        if (trail) trail(c,shape);
        if (core) core(c,{...shape, radius:Math.min(length*.4,r*(parts.core === 'spark' ? .19 : .34))});
        if (parts.particles === 'cinders') cinders(c,shape);
        c.restore();
    }
}
