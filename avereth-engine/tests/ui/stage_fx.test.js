import test from 'node:test';
import assert from 'node:assert/strict';
import { paintBattle } from '../../src/ui/stage/combat-effects.js';
import { waveFront } from '../../src/ui/stage/combat-fx-magic.js';
import { motionOf, recipeFor } from '../../src/ui/stage/combat-recipes.js';

const actor = (id,x) => ({ id, x, y: 198, feet: 270, height: 144, facing: id === 'pc' ? 1 : -1 });
const mage = { ...actor('pc',102), crystal:{x:143,y:159} };
const left = actor('a',504), center = actor('b',631), right = actor('c',758);
function beat(skill, to, properties = {}) {
    const e = { kind: to.length ? 'attack' : 'skill', actor: 'pc', skill, ...properties };
    const hits = to.map(a => ({target:a.id, before:54, after:22, damage:32}));
    const recipe = recipeFor(e, null, hits);
    return {e,hits,recipe,duration:recipe.duration,contact:recipe.contact};
}

// Capture geometry independently of browser antialiasing and font rendering.
// The real Chromium stage is used separately to compare design alternatives.
function frame(b, fraction, target, source = mage, actors = []) {
    const ops = [], stack = [];
    function record(method, ...args) {
        for (const n of args) if (typeof n === 'number') assert.ok(Number.isFinite(n), method + ' received ' + n);
        ops.push([method,...args]);
    }
    const c = {
        canvas: { width:850, height:320 }, globalAlpha:1,
        save() { stack.push(this.globalAlpha); },
        restore() { assert.ok(stack.length); this.globalAlpha = stack.pop(); },
        fill() { record('fill',this.fillStyle,this.globalAlpha); },
        stroke() { record('stroke',this.strokeStyle,this.lineWidth,this.globalAlpha); },
    };
    for (const name of ['createRadialGradient','createLinearGradient']) {
        c[name] = (...args) => {
            record(name,...args);
            return { addColorStop:(...stop) => record('stop', ...stop) };
        };
    }
    for (const name of ['translate','rotate','scale','moveTo','lineTo','fillRect','bezierCurveTo',
        'quadraticCurveTo','arc','ellipse','beginPath','closePath','clip']) c[name] = (...args) => record(name,...args);
    paintBattle(c,b,b.contact*fraction,source,target,'actor',actors);
    assert.deepEqual(stack, []);
    assert.equal(c.globalAlpha, 1);
    return JSON.stringify(ops);
}

test('Arcane Wave releases one front across the complete visible band in either order', () => {
    const to = [left, center, right];
    const b = beat('mage.arcane_wave', to);
    const copy = structuredClone([b,to]);
    const one = frame(b,.84,to);
    assert.equal(one,frame(b,.84,[right,left,center]));
    // Removing a middle target changes no geometry in flight. Impact positions
    // are read individually at the shared contact instant.
    const pair = beat('mage.arcane_wave', [left,right]);
    assert.equal(one,frame(pair,.84,[left,right]));
    assert.notEqual(frame(b,1.04,to),frame(pair,1.04,[left,right]));
    for (const group of [to, [left], [right,left], [actor('d',10), right]]) {
        const front = waveFront(mage.crystal, group, 65, 1, 0);
        assert.equal(Math.abs(front.angle),0);
        for (const target of group) assert.ok(Math.abs(target.x-front.x) < front.width);
    }
    assert.deepEqual([b,to], copy);
});

test('Neither absent hits nor irrelevant bodies produce contact. Occlusion cannot add HP effects', () => {
    const b = beat('mage.flame_lance', [left]);
    assert.equal(frame({...b,hits:[]},.77,[left]),'[]');
    assert.equal(frame(b,1.04,[center]),'[]');
    assert.equal(frame(b,1.04,[]),'[]');
    assert.equal(frame(b,1.04,[left]),frame(b,1.04,[left,center]));
    const other = actor('passerby',295);
    const protectedFlight = frame(b,.87,[left],mage,[mage,other,left]);
    assert.ok(protectedFlight.includes('["translate",295,198]'));
    assert.ok(!protectedFlight.includes('["ellipse",295,270'));
    assert.equal(frame(b,b.duration/b.contact + .01,[left]),'[]');
    assert.equal(frame(b,-.1,[left]),'[]');
});

test('The shield only flares on absorption. A fully stopped hit does not emit a fire plume', () => {
    const b = beat('mage.flame_lance',[left]);
    const normal = frame(b,1.05,[left]);
    assert.ok(!normal.includes('["clip"]'));
    b.hits[0].absorbed = 12;
    const partial = frame(b,1.05,[left]);
    assert.ok(partial.includes('["clip"]'));
    b.hits[0].after = b.hits[0].before;
    const blocked = frame(b,1.05,[left]);
    assert.ok(blocked.includes('["clip"]'));
    assert.ok(!blocked.includes('["ellipse",504,270'));
    assert.notEqual(partial, blocked);
});

test('Starter casts, movement, weapon beats and defense draw distinct repeatable frames at the receipt clock', () => {
    const signatures = new Set();
    for (const [cls,skills] of Object.entries({
        warrior:'basic_attack heavy_slash guard cleave quick_slash charge deflect stormstep',
        mage:'basic_attack arcane_bolt arcane_ward flame_lance arcane_wave blink focused_ward thunderstone',
        rogue:'basic_attack razor_cut piercing_thrust long_lunge evasive_step fan_of_blades guarded_cut twin_fang',
        weapon:'bow_shot unarmed_blow strike',
    })) for (const skill of skills.split(' ')) {
        const self = ['guard','deflect','arcane_ward','focused_ward','blink','evasive_step'].includes(skill);
        const to = self ? [] : ['cleave','arcane_wave','fan_of_blades'].includes(skill) ? [left,right] : [left];
        const b = beat(cls+'.'+skill,to,skill==='blink'?{kind:'path',from:0,to:1}:{});
        const signature = frame(b,.81,to) + frame(b,1.083,to);
        assert.ok(!signatures.has(signature), skill);
        signatures.add(signature);
        assert.equal(frame(b,.81,to), frame(b,.81,to));
    }
});

test('Composed projectiles take structured aspects and stay deterministic when sampled out of order', () => {
    const signatures = new Set();
    for (const element of ['fire','lightning','ice','water']) {
        const motion = motionOf({ attack:{damage_type:'magical'}, aspects:[element] });
        const b = beat('test.custom',[center],{motion});
        const release = frame(b,.81,[center]);
        frame(b,1.21,[center]);
        assert.equal(frame(b,.81,[center]),release);
        signatures.add(release);
    }
    assert.equal(signatures.size,4);
});

test('Nachtfalter | HP restoration lights only the user after a positive, consistent receipt',()=>{
    const restore={resource:'hp',amount:7,before:42,after:49};
    for(const kind of ['item','skill']){
        const b=beat(null,[],{kind,restore});
        const copy=structuredClone(b);
        assert.equal(frame(b,.99,[]),'[]');
        assert.match(frame(b,1.34,[]),/51e7a5/);
        assert.deepEqual(b,copy);
        for(const patch of [{resource:'mp'},{amount:0,after:42},{amount:1},{after:null}]){
            const other=beat(null,[],{kind,restore:{...restore,...patch}});
            assert.equal(frame(other,1.34,[]),'[]');
        }
    }
});

test('Nachtfalter | Blink needs an actual path, and the wave has one receding seam per affected band',()=>{
    const blink=beat('mage.blink',[]);
    assert.equal(frame(blink,.81,[]),'[]');
    const trip=beat('mage.blink',[],{kind:'path',from:0,to:1});
    assert.notEqual(frame(trip,.81,[]),'[]');
    assert.notEqual(frame(trip,1.18,[]),frame(trip,.81,[]));
    const to=[left,center,right],b=beat('mage.arcane_wave',to);
    const tail=frame(b,1.28,to);
    assert.equal(tail,frame(beat('mage.arcane_wave',[left,right]),1.28,[right,left]));
    assert.ok(tail.includes('["translate",631,270]'));
    for(const h of b.hits){h.absorbed=h.damage;h.after=h.before;}
    assert.ok(!frame(b,1.28,to).includes('["translate",631,270]'));
});

test('Nachtfalter | the spark ends first and absorbed heat dissipates before a direct hit',()=>{
    const after=(b,ms)=>frame(b,1+ms/b.contact,[left]);
    const fire=beat('mage.flame_lance',[left]);
    assert.match(after(fire,1000),/#ff7708/);
    fire.hits[0].absorbed=6;
    assert.doesNotMatch(after(fire,1000),/#ff7708/);
    assert.doesNotMatch(after(beat('mage.basic_attack',[left]),660),/#67ceff/);
    assert.match(after(beat('mage.arcane_bolt',[left]),660),/#ac86ff/);
});
