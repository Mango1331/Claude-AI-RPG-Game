// U38 (.321): starting styles after the Base Class (campaign_start.json rulesets.2.starter_styles): the Rogue's Dagger and
// Bow, each with its kit and pool; the engine, the panel, the narrator's context and the stage read one definition
// (src/content.js startStyles). The kit comes once; a fixture of six styles runs on the same code. No model call.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent, Game } from '../helpers.js';
import { fold } from '../../src/state.js';
import { startStyles, styleErrors, starterPool, starterPools } from '../../src/content.js';
import { quiverOf } from '../../src/v4/ammo.js';
import { actionsOf, weaponNeed } from '../../src/derived.js';
import { creationPanel } from '../../src/commands.js';

const c = await loadProductContent();

function rogue(pick) {
    const g = new Game(c);
    g.turn('Rogue');
    const r = g.input(pick);
    return { g, r, s: g.state, sheet: g.state.entities.pc.sheet };
}

test('U38-01: the product styles are valid data; the Rogue chooses Dagger or Bow, Warrior and Mage also choose from two kits', () => {
    assert.deepEqual(styleErrors(c), []);
    assert.deepEqual(startStyles(c, 'rogue').map((x) => [x.id, x.family]), [['rogue.dagger', 'precision'], ['rogue.bow', 'bow']]);
    assert.deepEqual(startStyles(c, 'warrior').map((x) => x.id), ['warrior.shield','warrior.longsword']);
    assert.deepEqual(startStyles(c, 'mage').map((x) => x.id), ['mage.runebook','mage.staff']);
    // the Dagger pool includes the arsenal’s Twin Fang; the bow pool holds no melee technique
    assert.deepEqual(starterPool(c, 'rogue', {}), ['rogue.blind_angle', 'rogue.twin_fang', 'rogue.evasive_step', 'rogue.long_lunge', 'rogue.guarded_cut', 'rogue.fan_of_blades', 'rogue.piercing_thrust']);
    const bow = startStyles(c, 'rogue')[1];
    assert.ok(bow.pool.every((id) => !weaponNeed(c.skills.get(id), 'bow')));
    assert.ok(bow.pool.includes('rogue.evasive_step') && starterPool(c, 'rogue', {}).includes('rogue.evasive_step'), 'a neutral overlap');
    assert.ok(!bow.pool.includes('rogue.twin_fang'), 'a melee technique of the arsenal stays with the blade');
    assert.equal(starterPools(c, 'rogue', {}).length, 11);
});

test('U38-01: the Bow style starts ready: shortbow, light armor, a worn quiver of 20 arrows, two bow techniques', () => {
    const { s, sheet, r } = rogue('Bow: Reedline Shot + Twin Shot');
    assert.equal(s.mode, 'story');
    assert.equal(s.creation.style, 'rogue.bow');
    assert.deepEqual(sheet.equipment, { clothing: 'simple_travelers_clothes', weapon: 'starter_shortbow_r2', armor: 'starter_light_armor', quiver: 'starter_quiver' });
    assert.deepEqual(sheet.inventory, { small_pouch: 1, standard_arrow: 20 });
    assert.deepEqual(Object.keys(sheet.skills).sort(), ['ranger.twin_shot', 'rogue.basic_attack', 'rogue.reedline_shot']);
    const q = quiverOf(s, c);
    assert.deepEqual([q.capacity, q.total, q.load], [20, 20, { standard_arrow: 20 }]);
    // the bow's own Bow Shot stands beside the learned techniques, his dagger Basic Attack stays his
    assert.ok(actionsOf(sheet, c, 2, s)['weapon.bow_shot']);
    const done = r.events.find((e) => e.t === 'creation.completed');
    assert.equal(done.d.style, 'rogue.bow');
    assert.match(r.command.panels[0], /STARTING STYLE: Reedwatch/);
    assert.match(r.command.panels[0], /Starter Quiver \(holds 20, 20 Standard Arrows\)/);
    // a reload reads the same campaign
    assert.deepEqual(fold(rogue('Bow: Reedline Shot + Twin Shot').g.log).entities.pc.sheet, sheet);
});

test('U38-01: the style is named or follows from the Skills; a mixed or foreign choice books nothing', () => {
    assert.equal(rogue('Reedline Shot + Evasive Step').s.creation.style, 'rogue.bow');
    assert.equal(rogue('Evasive Step + Blind Angle').s.creation.style, 'rogue.dagger');
    // a neutral pair: the class's default (Dagger), unless the Bow is named
    assert.equal(rogue('Evasive Step + Fan of Blades').s.creation.style, 'rogue.dagger');
    for (const pick of ['Blind Angle + Reedline Shot', 'Dagger: Reedline Shot + Evasive Step', 'Bow: Blind Angle + Evasive Step']) {
        const { s, r } = rogue(pick);
        assert.equal(s.mode, 'creation', pick);
        assert.ok(!r.events.some((e) => e.t === 'creation.completed'), pick);
        assert.deepEqual(s.entities.pc.sheet.equipment, { clothing: 'simple_travelers_clothes' }, pick);
        assert.match(r.command.panels[0], /STYLE BLINDSIDE[\s\S]*STYLE REEDWATCH/, pick);
    }
});

test('U38-01: the kit is granted once; after the start no style choice and no second kit', () => {
    const { g } = rogue('Bow: Reedline Shot + Power Shot');
    const before = structuredClone(g.state.entities.pc.sheet);
    const r = g.input('Dagger: Blind Angle + Evasive Step');
    assert.ok(!r.events.some((e) => String(e.t).startsWith('creation.')));
    assert.deepEqual(g.state.entities.pc.sheet.equipment, before.equipment);
    assert.deepEqual(g.state.entities.pc.sheet.inventory, before.inventory);
    assert.equal(g.state.creation.style, 'rogue.bow');
});

// a fixture of six styles (two per class) from content that exists: the same engine, intent and panel take it
function sixStyles() {
    const start = structuredClone(c.start);
    const own = start.rulesets[2].starter_styles;
    start.rulesets[2].starter_styles = {
        warrior: [
            { id: 'warrior.sword_shield', name: 'Sword and Shield', text: 'fixture', kit: ['starter_longsword_r2', 'starter_heavy_armor', 'starter_shield'], pool: ['warrior.guard', 'warrior.deflect', 'warrior.heavy_slash', 'warrior.quick_slash'] },
            { id: 'warrior.sword', name: 'Sword', text: 'fixture', kit: ['starter_longsword_r2', 'starter_heavy_armor'], pool: ['warrior.heavy_slash', 'warrior.cleave', 'warrior.charge', 'warrior.quick_slash'] },
        ],
        mage: [
            own.mage[0],
            { id: 'mage.focus', name: 'Focus', text: 'fixture', kit: ['starter_arcane_staff_r2', 'starter_light_robes'], carry: { standard_arrow: 3 }, pool: ['mage.arcane_bolt', 'mage.blink', 'mage.focused_ward'] },
        ],
        rogue: own.rogue,
    };
    return { ...c, start };
}

test('U38-01: six styles run on the same code: validation, longest style name, kit with offhand and carry, panel', () => {
    const six = sixStyles();
    assert.deepEqual(styleErrors(six), []);
    const play = (cls, pick) => { const g = new Game(six); g.turn(cls); const r = g.input(pick); return { s: g.state, r }; };
    const shield = play('Warrior', 'Sword and Shield: Guard + Heavy Slash');
    assert.equal(shield.s.creation.style, 'warrior.sword_shield');
    assert.equal(shield.s.entities.pc.sheet.equipment.offhand, 'starter_shield');
    const sword = play('Warrior', 'Sword: Cleave + Charge');
    assert.equal(sword.s.creation.style, 'warrior.sword');
    assert.equal(sword.s.entities.pc.sheet.equipment.offhand, undefined);
    assert.equal(play('Warrior', 'Cleave + Heavy Slash').s.creation.style, 'warrior.sword', 'the one pool holding both');
    // CS-04: Skills two styles with different kits share are no kit choice: the style is asked, nothing is booked
    const both = play('Warrior', 'Heavy Slash + Quick Slash');
    assert.equal(both.s.mode, 'creation');
    assert.ok(!both.r.events.some((e) => e.t === 'creation.completed'));
    assert.match(both.r.command.panels[0], /Heavy Slash and Quick Slash are in the pools of the Sword and Shield and the Sword style; name the style, e\.g\. "Sword: Heavy Slash \+ Quick Slash"/);
    assert.equal(play('Warrior', 'Sword: Heavy Slash + Quick Slash').s.creation.style, 'warrior.sword');
    const focus = play('Mage', 'Focus: Arcane Bolt + Blink');
    assert.equal(focus.s.entities.pc.sheet.inventory.standard_arrow, 3);
    const g = new Game(six); g.turn('Warrior');
    const p = creationPanel(g.state, six, { kind: 'creation.step2' });
    assert.match(p, /STYLE SWORD AND SHIELD[\s\S]*Starter Shield[\s\S]*STYLE SWORD —/);
    // invalid fixtures are named, never half-taken
    const bad = structuredClone(six.start);
    bad.rulesets[2].starter_styles.rogue[1].pool.push('rogue.razor_cut', 'no.such_skill');
    bad.rulesets[2].starter_styles.warrior[1].kit.push('starter_dagger_r2');
    assert.deepEqual(styleErrors({ ...six, start: bad }).sort(), [
        'rogue/rogue.bow: rogue.razor_cut needs a melee weapon in hand (not a bow)',
        'rogue/rogue.bow: unknown Skill no.such_skill',
        'warrior/warrior.sword: two kit items for the weapon',
    ]);
});

test('All 97 product pairs grant exactly one kit. The nine ambiguous pairs always ask.', () => {
    let count=0, ambiguous=0;
    for(const cls of ['warrior','rogue','mage']) {
        const styles=startStyles(c,cls);
        const create=pick=>{
            const g=new Game(c);
            g.turn(cls);
            const r=g.input(pick);
            return {g,r,sh:g.state.entities.pc.sheet};
        };
        for(const [index,style] of styles.entries()){
            const other=styles[1-index];
            for(const [i,left] of style.pool.entries()) for(const right of style.pool.slice(i+1)){
                const pair=[left,right].map(id=>c.skills.get(id).name).join(' + ');
                const {g,r,sh}=create(style.name+': '+pair);
                assert.equal(g.state.creation.style,style.id,pair);
                assert.deepEqual(Object.keys(sh.skills).sort(),[c.classes.get(cls).basic_attack,left,right].sort());
                assert.equal(sh.gold,50);
                assert.deepEqual(sh.equipment,{clothing:'simple_travelers_clothes',...Object.fromEntries(style.kit.map(id=>[c.items.get(id).slot,id]))});
                assert.equal(r.events.filter(e=>e.t==='creation.completed').length,1);
                assert.deepEqual(fold(g.log).entities.pc.sheet,sh);
                assert.ok(!g.input(other.name+': '+pair).events.some(e=>e.t.startsWith('creation.')));
                count++;
                if(other.pool.includes(left) && other.pool.includes(right)){
                    if(index) continue;
                    const x=create(pair);
                    assert.equal(x.g.state.mode,'creation');
                    assert.match(x.r.command.panels[0],/name the style/);
                    assert.deepEqual(x.sh.equipment,{clothing:'simple_travelers_clothes'});
                    ambiguous++;
                } else {
                    assert.equal(create(pair).g.state.creation.style,style.id,pair);
                    assert.equal(create(other.name+': '+pair).g.state.mode,'creation');
                }
            }
        }
        const mixed=styles.map((st,i)=>c.skills.get(st.pool.find(id=>!styles[1-i].pool.includes(id))).name);
        assert.equal(create(mixed.join(' + ')).g.state.mode,'creation');
    }
    assert.deepEqual([count,ambiguous],[97,9]);
});
