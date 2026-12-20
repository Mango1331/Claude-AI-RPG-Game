// Display-only projection. A beat owns a single release, while each recorded
// and visible strike owns its own contact. Never use a nominal aim as a hit.
import { signature, imprint } from './combat-fx-accents.js';
import { recipeFor } from './combat-recipes.js';
import { partsFor } from './combat-parts.js';
import { impact } from './combat-fx-impact.js';
import { projectile } from './combat-fx-projectiles.js';
import { wave } from './combat-fx-waves.js';
import { clamp, ease, glow, spare, ink } from './combat-fx-light.js';
import { charge, barrier, blink, mend } from './combat-fx-magic.js';
import { defend, steel, footwork } from './combat-fx-steel.js';

const spells = new Set(['stone','spark','bolt','flame','wave']);
const defense = new Set(['guard','deflect']);
const movement = new Set(['run','walk','dodge','sidestep']);

// Cinders drift inward to the focus. Arcane shots gather three longer
// strands. Neither effect follows the target before the recorded release.
function gather(c,{hand,r,wind,colors,fx,element}){
    if(wind<=0 || wind>=1)return;
    const fire=element==='fire',count=fire?20:fx==='wave'?6:3;
    c.save();
    c.translate(hand.x,hand.y);
    c.globalAlpha*=Math.sin(wind*Math.PI);
    c.strokeStyle=colors[2];
    c.beginPath();
    for(let i=0;i<count;i++){
        const a=i*Math.PI*2/count+wind*(fire?1.8:3.2);
        const d=r*(1.55-wind*1.35)*(fire ? .62+((i*13)%17)/25 : 1);
        const arc=fire ? .16 : .93;
        c.moveTo(d*Math.cos(a),d*Math.sin(a));
        c.quadraticCurveTo(d*Math.cos(a-arc*.6),d*Math.sin(a-arc*.6),
            d*1.19*Math.cos(a-arc),d*1.19*Math.sin(a-arc));
    }
    c.lineWidth=fire?2.8:1.75;c.stroke();c.restore();
}

// Ground response belongs to a confirmed collapse. No loot, blood or
// invented death in an ordinary knockdown.
function landing(c,a,age){
    const t=(age-1.25)/.93;
    if(t<=0 || t>=1 || !a.type || a.type==='wisp')return;
    const bone=['skeleton','bones','gravekeeper'].includes(a.type);
    const low=['wolf','beetle','queen'].includes(a.type);
    const slime=a.type==='slime';
    c.save();
    c.globalAlpha*=Math.sin(Math.PI*t)*.84;
    c.translate(a.x,a.feet);
    c.fillStyle=bone?'#ffebc1':slime?'#96ffc6':'#d7b179';
    for(let i=0;i<13;i++){
        const x=(i%2?1:-1)*a.height*(.08+t*(.15+i*.035));
        const y=-a.height*(bone ? .30 : slime ? .22 : low ? .09 : .14)*(1-((i*3)%11)/14)*Math.sin(Math.PI*t);
        c.beginPath();
        c.ellipse(x,y,slime?4:bone?5:7,bone?1.5:slime?4:2.5,bone?i+t*7:0,0,Math.PI*2);
        c.fill();
    }
    c.restore();
}

function ambient(c, { hand, r, wind, age, colors, source }, w, h) {
    const power = ease(wind)* (1 - ease(age/.61));
    if (power <= 0) return;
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

// This canvas ends above the action log and below the round banner. Let the
// scene light roll off inside its edge, including on short desktop stages.
function feather(c, w, h) {
    c.save();
    c.globalCompositeOperation = 'destination-out';
    c.globalAlpha = 1;
    const edge = Math.min(42, h*.14);
    for (const [a,b] of [[0,edge], [h,h-edge]]) {
        const g = c.createLinearGradient(0,a,0,b);
        g.addColorStop(0, '#000');
        g.addColorStop(1, '#0000');
        c.fillStyle = g;
        c.fillRect(0,a,w,b-a);
    }
    c.restore();
}

export function paintBattle(c, beat, elapsed, source, target, variant, actors = []) {
    if (!source || elapsed < 0 || elapsed >= beat.duration) return;
    const { e, hits = [], contact, duration } = beat;
    const recipe = beat.recipe || recipeFor(e, source, hits);
    const { fx, element, windup, strike = 0, scale = 1 } = recipe;
    const parts = recipe.parts || partsFor(fx, element, scale);
    const magic = spells.has(fx);
    const ward = fx === 'ward' || fx === 'focus';
    const attack = e.kind === 'attack';
    // Cast at the source, complete the shield at the booked, public recipient.
    const recipient=e.protection && e.target!==e.actor ? actors.find(a=>a.id===e.target) : source;
    const restore=e.kind==='steal' ? {resource:'hp',amount:e.healed,before:e.before,after:e.after} : e.restore;
    const healing=elapsed>=contact && (e.kind==='item'||e.kind==='skill'||e.kind==='steal') && restore?.resource==='hp' &&
        Number.isFinite(restore.before) && Number.isFinite(restore.after) &&
        restore.amount>0 && restore.after-restore.before===restore.amount;
    if(fx==='blink'&&(e.kind!=='path'||!Number.isFinite(e.from)||!Number.isFinite(e.to)||e.from===e.to))return;
    if(e.kind==='secure' || !recipient)return;
    if (!healing && !attack && !ward && !movement.has(fx) && !defense.has(fx) && fx !== 'blink') return;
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
    const quick = ['fang','quick','cut','razor','guarded','thrust','lunge','fan','dodge','deflect','bow'].includes(recipe.pose||fx);
    const colors = element==='arcane' ? ink(fx,'arcane') : ink(element,quick?'steel':'gold');
    const r = Math.min(127, Math.max(29, source.height*.44)) * scale;
    // A single wave has the same outline regardless of interior targets.
    const detail = variant === 'clear' ? .48 : 1;
    const data = { source, targets, hand, colors, r, wind, flight, age, progress, time: elapsed*.001,
        magic, element, fx, strike, detail, parts, variant: recipe.variant };
    c.save();
    c.lineCap = c.lineJoin = 'round';
    c.globalAlpha *= (variant === 'clear' ? .72 : 1) * ease((duration-elapsed)/220);
    const lit = (magic || ward || healing || fx==='blink') && age < 1.55;
    const w = lit && (c.canvas.clientWidth || c.canvas.width);
    const h = lit && (c.canvas.clientHeight || c.canvas.height);
    if (recipient!==source && flight>0 && age<.35) {
        const x=hand.x+(recipient.x-hand.x)*flight, y=hand.y+(recipient.y-hand.y)*flight;
        c.save();
        c.globalAlpha*=.85*(1-ease(age/.35));
        c.strokeStyle=colors[2];
        c.lineWidth=2;
        c.beginPath();
        c.moveTo(hand.x,hand.y);
        c.quadraticCurveTo((hand.x+x)/2,Math.min(hand.y,y)-r*.48,x,y);
        c.stroke();
        c.restore();
    }
    signature(c,data);
    if (magic || ward) {
        if (fx!=='spark' && parts.charge !== 'off') ambient(c, data, w, h);
        if (magic && fx!=='spark' && variant!=='clear' && parts.charge!=='off')gather(c,data);
        charge(c, data);
        if (ward && parts.barrier !== 'off') {
            const focused=parts.barrier==='lens';
            const fade=ease(age/(focused?1.52:1.13));
            const power=ease(wind*.18+flight*.82)*(1-fade);
            barrier(c,recipient,colors,power,data.time,focused,false,fade);
        } else if (parts.wave !== 'off') wave(c,data,contacts);
        else if (!ward) projectile(c, data);
    } else if (fx === 'blink') blink(c, data);
    else if (defense.has(fx)) {if(!['sight','feint'].includes(data.variant))defend(c, {...data,source:recipient});}
    else if (movement.has(fx)) footwork(c, data);
    else if (attack) {
        steel(c, data);
        if ((fx === 'charge' || fx === 'storm') && age < .24) footwork(c, data);
    }
    // A defensive extension belongs to the confirmed action, never to
    // each individual target or each intermediate contact in a combo.
    if(age>=0 && ((recipe.recoverGuard && attack && hits.length) || (recipe.layered && e.kind==='skill'))){
        if(recipe.layered==='ward'){
            const fade=ease(age/1.13);
            barrier(c,source,ink('ward','arcane'),ease(age/.26)*(1-fade),data.time,false,false,fade);
        }else defend(c,{...data,fx:'guarded',r:r*1.14});
    }
    if (e.link?.mode==='ward' && age>=0 && targets.length)
        barrier(c,source,ink('ward','arcane'),ease(age/.15)*(1-ease(age/1.1)),data.time,false,false,ease(age/1.1));
    if (healing) mend(c,source,ink('mend'),age/Math.min(.94,(duration-contact)*.001));
    if (age >= 0) for (const [i,actor] of targets.entries()) {
        const hit = contacts[i];
        if (hit.absorbed > 0) {
            const power = 1-ease(age*1.25/(magic ? 1.17 : .79));
            barrier(c, actor, ink('arcane'), power, age, false, true);
            if (!Number.isFinite(hit.before)||!Number.isFinite(hit.after)||hit.before<=hit.after) continue;
        }
        const loss=Number.isFinite(hit.before)&&Number.isFinite(hit.after)?hit.before-hit.after:hit.damage;
        if(loss>0 && fx==='bow')imprint(c,data,actor);
        if(!magic||loss>0)
            impact(c, data, actor, hit,magic ? Math.min(1,2/targets.length) : 1);
        if(hit.defeated && variant!=='clear')landing(c,actor,age);
    }
    if (actors.length) spare(c, actors, source, targets);
    if (lit) feather(c, w, h);
    c.restore();
}
