// Display-only projection. A beat owns a single release, while each recorded
// and visible strike owns its own contact. Never use a nominal aim as a hit.
import { recipeFor } from './combat-recipes.js';
import { clamp, ease, noise, glow, paint, gem, star, scatter, spare, ink } from './combat-fx-light.js';
import { charge, wave, projectile, barrier, blink, embers } from './combat-fx-magic.js';
import { defend, steel, footwork } from './combat-fx-steel.js';

const spells = new Set(['spark','bolt','flame','wave']);
const defense = new Set(['guard','deflect']);
const movement = new Set(['run','walk','dodge','sidestep']);

function ambient(c, { hand, r, wind, age, colors, source }) {
    const power = ease(wind)* (1 - ease(age/.61));
    if (power <= 0) return;
    const w = c.canvas.clientWidth || c.canvas.width;
    const h = c.canvas.clientHeight || c.canvas.height;
    const dusk = c.createRadialGradient(hand.x, hand.y, 0, hand.x, hand.y, r*5.5);
    dusk.addColorStop(0, colors[0]+'00');
    dusk.addColorStop(.68, '#090b2929');
    dusk.addColorStop(1, '#04051a53');
    c.save();
    c.globalAlpha *= power;
    c.fillStyle = dusk;
    c.fillRect(0,0,w,h);
    glow(c, source.x, source.feet, r*2.7, colors[0], .33, .24);
    c.restore();
}

function impact(c, { age, colors, detail, element, magic, fx }, actor, hit) {
    const p = clamp(age / (magic ? 1.17 : .79));
    if (age < 0 || p === 1) return;
    const { x, y, height, feet } = actor;
    const blocked = hit.absorbed > 0;
    const critical = !!hit.critical;
    const fire = element === 'fire' || fx === 'flame';
    const radius = Math.min(height*.49, 158) * (critical ? 1.22 : 1);
    const [shade, light, edge] = colors;
    if (blocked) {
        barrier(c, actor, ink('arcane'), 1-ease(p*1.25), age, false, true);
        if (hit.before === hit.after) return;
    }
    const hot = 1 - ease(p*3.25);
    glow(c, x, y, radius*2.48, shade, .56*(1-p));
    glow(c, x, y, radius*1.06, light, .85*hot);
    glow(c, x, feet, radius*1.79, light, .64*(1-p)**2, .21);
    if (hot > 0) star(c, x, y, hot*radius*(critical ? 1.31 : .75), edge, critical ? -.62 : .34);
    if (magic || critical || fx === 'heavy') {
        c.beginPath();
        c.ellipse(x, feet, radius*(.42+p), radius*(.13+p*.17), 0, 0, Math.PI*2);
        paint(c, light, 3.3, .61*(1-p));
        paint(c, edge, 1, 1-p);
    }
    if (fire) embers(c, x, y+radius*.24, radius, p, colors, detail);
    if (element === 'ice') {
        for (let i=0; i<10; ++i) {
            gem(c, x+radius*(noise(i)*2-1), y-radius*(p+noise(i+2)-.5), 4, radius*.18, edge, (1-p)*.76);
        }
    }
    scatter(c, x, y, radius*(critical ? 1.85 : 1.39), p, colors, (critical ? 55 : 31)*detail, magic);
}

export function paintBattle(c, beat, elapsed, source, target, variant, actors = []) {
    if (!source || elapsed < 0 || elapsed >= beat.duration) return;
    const { e, hits = [], contact, duration } = beat;
    const { fx, element, windup, strike = 0, scale = 1 } = beat.recipe || recipeFor(e, source, hits);
    const magic = spells.has(fx);
    const ward = fx === 'ward' || fx === 'focus';
    const attack = e.kind === 'attack';
    if (!attack && !ward && !movement.has(fx) && !defense.has(fx) && fx !== 'blink') return;
    // IDs survive filtering, including when a cast member is absent. Legacy
    // projections without IDs pass the target array in exact strike order.
    const targets = [], contacts = [];
    for (const [i,actor] of target.entries()) {
        const hit = actor.id == null || actor.id === hits[i]?.target ? hits[i] : hits.find(h => h.target === actor.id);
        if (!hit) continue;
        targets.push(actor);
        contacts.push(hit);
    }
    if (attack && !targets.length) return;
    const wind = clamp(elapsed/windup);
    const flight = clamp((elapsed - windup) / Math.max(1, contact - windup));
    const age = (elapsed - contact) / 1000;
    const progress = elapsed / duration;
    const hand = source.crystal || { x: source.x + (source.facing || 1)*source.height*.26, y: source.y - source.height*.16 };
    const quick = ['quick','cut','razor','guarded','thrust','lunge','fan','dodge','deflect','bow'].includes(fx);
    const colors = ink(fx === 'flame' ? 'fire' : element, magic || ward || fx === 'blink' ? 'arcane' : quick ? 'steel' : 'gold');
    const r = Math.min(127, Math.max(29, source.height*.44)) * scale;
    const detail = variant === 'clear' ? .48 : 1;
    const data = { source, targets, hand, colors, r, wind, flight, age, progress, time: elapsed*.001,
        magic, element, fx, strike, detail };
    c.save();
    c.lineCap = c.lineJoin = 'round';
    c.globalAlpha *= (variant === 'clear' ? .72 : 1) * ease((duration-elapsed)/220);
    if (magic || ward) {
        ambient(c, data);
        charge(c, data);
        if (ward) {
            const power = ease((wind*.28+flight*.72))*(1-ease(age/1.49));
            barrier(c, source, colors, power, data.time, fx === 'focus');
        } else if (fx === 'wave') wave(c, data);
        else projectile(c, data);
    } else if (fx === 'blink') blink(c, data);
    else if (defense.has(fx)) defend(c, data);
    else if (movement.has(fx)) footwork(c, data);
    else if (attack) {
        steel(c, data);
        if (fx === 'charge' && age < .24) footwork(c, data);
    }
    for (const [i,actor] of targets.entries()) impact(c, data, actor, contacts[i]);
    if (actors.length) spare(c, actors, source, targets);
    c.restore();
}
