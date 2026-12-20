import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { rewardModel, gearSummary } from '../../src/ui/stage/rewards-model.js';
import { rewardsHtml, playRewards } from '../../src/ui/stage/rewards.js';
import { applyEvent } from '../../src/state.js';
import { statusModel } from '../../src/ui/model/status.js';
import { pools } from '../../src/ui/stage/surface.js';

const content = await loadProductContent();
const SC = JSON.parse(gunzipSync(fs.readFileSync(new URL('./fixtures/scenarios.json.gz', import.meta.url)))).scenarios;
function receipt(name, i) {
    const { chat } = SC[name];
    const start = foldChat(chat, i), end = foldChat(chat, i + 1);
    assert.deepEqual(end.errors, []);
    return { before: start.state, after: end.state, events: structuredClone(chat[i].extra.avereth.events) };
}

test('Two actual level gains and a floor boss appear in a single non-mutating receipt', () => {
    const r = receipt('s10_charakter', 81), initial = structuredClone(r);
    const m = rewardModel(r, content);
    assert.equal(m.prior, 20);
    assert.deepEqual(m.levels, [21, 22]);
    assert.equal(m.free, 10);
    assert.equal(m.xp, 3610);
    assert.equal(m.victory, true);
    assert.equal(m.boss, true);
    assert.equal(m.elite, false);
    assert.deepEqual(m.dungeon, { name: 'Old Crown Catacombs', floor: 2 });
    assert.equal(m.offers, true);
    assert.deepEqual(m.items.filter(o => o.special).map(o => o.name), ['E-Rank Skill Stone', 'E-Rank Ossuary Lord Trophy']);
    const html = rewardsHtml(m);
    for (const text of ['Level 20', '→ 21', '→ 22', '+3610 XP', 'Assign 10 points', 'data-avs-focus="points"',
        'E-Rank Ossuary Lord Trophy', 'Market price 800 Gold', 'Market price 180 Gold', 'Return Stone']) {
        assert.ok(html.includes(text), text);
    }
    assert.equal(html.match(/<article/g).length, 1);
    assert.match(html, /data-honor="boss"/);
    assert.match(html, /Boss defeated/);
    assert.match(html, /avr-champion/);
    assert.match(html, /avr-banner/);
    assert.match(html, /avr-corona/);
    assert.match(html, /avr-stone/);
    assert.match(rewardsHtml(m, true, 2), /--avr-step:500ms/);
    assert.doesNotMatch(rewardsHtml(m, false), /avr-animate/);
    assert.deepEqual(r, initial);
});

test('Honor is for a defeated visible hostile, never a hidden or unengaged boss', () => {
    const r = receipt('s10_charakter', 81);
    const foe = r.events.find(e => e.t === 'encounter.ended').d.summary.defeated[0];
    r.before.encounter.combatants[foe].fixed.type = 'elite';
    const m = rewardModel(r, content);
    assert.equal(m.elite, true);
    assert.equal(m.boss, false);
    assert.match(rewardsHtml(m), /Elite victory/);
    r.after.scene.concealed = [foe];
    const masked = rewardModel(r, content);
    assert.equal(masked.elite, false);
    assert.doesNotMatch(rewardsHtml(masked), /Elite victory|Boss defeated/);
});

test('Identical drops share one count on the plate and stay separate in inventory', () => {
    const r = receipt('s01_stadt', 25), m = rewardModel(r, content);
    const html = rewardsHtml(m);
    assert.ok(html.includes('2 × F-Rank Crude Goblin Scout Knife'));
    assert.equal(m.items.length, 2);
    assert.equal(m.items[0].count, 1);
    assert.equal(m.items[1].count, 1);
    assert.match(html, /avr-count[\s\S]*>2<\/b>[\s\S]*>3<\/b>/);
    assert.doesNotMatch(rewardsHtml(m, false), />2<\/b>/);
});

test('Victory shows each confirmed skill gain once, including a promotion with a remainder', () => {
    const r = receipt('s01_stadt', 51);
    const gain = r.events.find(e => e.t === 'skill.progress');
    r.events.push(gain, { t: gain.t, d: { ...gain.d, id: 'npc.friend', name: 'Friend' } },
        { t: gain.t, d: { ...gain.d, key: 'check:chest', name: 'Practice' } });
    const original = structuredClone(r);
    const m = rewardModel(r, content);
    assert.deepEqual(m.progress.map(p => p.name), ['Flame Lance', 'Basic Attack']);
    const html = rewardsHtml(m);
    assert.match(html, /Flame Lance[\s\S]*18\/75 PP[\s\S]*--avr-from:0;--avr-to:0.24/);
    assert.match(html, /Basic Attack[\s\S]*P1 → P2[\s\S]*4\/50 PP[\s\S]*--avr-from:0.72;--avr-to:0.08/);
    assert.doesNotMatch(html, /Friend|Practice/);
    assert.deepEqual(r, original);
    const quiet = rewardsHtml(m, false);
    assert.match(quiet, /P1 → P2[\s\S]*4\/50 PP/);
    assert.doesNotMatch(quiet, /avr-animate/);
    r.events.find(e => e.t === 'encounter.ended').d.summary.pc_escaped = true;
    assert.deepEqual(rewardModel(r, content).progress, []);
});

test('Mastery ends on a full bar, no progress from an uncommitted or incomplete event', () => {
    const r = receipt('s01_stadt', 25);
    const [first, other] = r.events.filter(e => e.t === 'skill.progress').map(e => e.d);
    delete other.need;
    first.from = { prof: 4, pp: 70 };
    first.to = { prof: 5, pp: 0 };
    first.name = '<Lance>';
    assert.deepEqual(rewardModel(r, content).progress, []);
    r.after.entities.pc.sheet.skills[first.skill] = first.to;
    const html = rewardsHtml(rewardModel(r, content));
    assert.match(html, /&lt;Lance&gt;[\s\S]*P4 → P5[\s\S]*Mastered[\s\S]*--avr-to:1/);
    assert.doesNotMatch(html, /<Lance>|0\/75 PP|Basic Attack/);
});

test('A small guild notice mentions the document only when it was actually received', () => {
    const r = receipt('s01_stadt', 13);
    const m = rewardModel(r, content);
    const html = rewardsHtml(m);
    assert.ok(html.includes('avr-brief'));
    assert.ok(html.includes('Quest accepted'));
    assert.ok(html.includes('Clear Mossback Warrens Level 1'));
    assert.ok(html.includes('Guild slip in pack'));
    const events = r.events.filter(e => e.t !== 'object.created');
    assert.equal(rewardModel({ ...r, events }, content).slip, false);
});

test('Registration and shopping are compact. Even a victory without level gains earns the seal.', () => {
    const join = rewardModel(receipt('s01_stadt', 9), content);
    assert.ok(join.registered);
    assert.match(rewardsHtml(join), /avr-brief[\s\S]*Registered with the guild[\s\S]*Novice[\s\S]*−20 Gold/);
    assert.match(rewardsHtml(rewardModel(receipt('s08_handel', 23), content)), /avr-brief[\s\S]*−2 Gold[\s\S]*trail ration/);
    const win = rewardModel(receipt('s01_stadt', 91), content);
    assert.deepEqual(win.levels, []);
    assert.match(rewardsHtml(win), /avr-festival[\s\S]*Victory[\s\S]*\+255 XP/);
});

test('A handover uses the visible change of holder, including part of a stack', () => {
    const { after: before } = receipt('s01_stadt', 91);
    const item = Object.values(before.objects).find(o => o.name.includes('Wolf Fang') && o.qty > 1);
    const npc = 'npc.recipient';
    const hand = { t: 'object.moved', d: { id: item.id, qty: 1, split: 'obj.part', to: { entity: npc } } };
    const after = structuredClone(before);
    applyEvent(after, hand);
    const outgoing = rewardModel({ before, after, events: [hand] }, content);
    assert.match(rewardsHtml(outgoing), /avr-brief[\s\S]*Hand over/);
    const back = { t: 'object.moved', d: { id: 'obj.part', to: { entity: 'pc' } } };
    const final = structuredClone(after);
    applyEvent(final, back);
    const received = rewardModel({ before: after, after: final, events: [back] }, content);
    assert.match(rewardsHtml(received), /avr-brief[\s\S]*Received[\s\S]*Wolf Fang/);
    assert.equal(received.items[0].count, 1);
    final.objects['obj.part'].hidden = true;
    assert.equal(rewardModel({ before: after, after: final, events: [back] }, content), null);
    after.scene.concealed = [npc];
    assert.equal(rewardModel({ before, after, events: [hand] }, content), null);
});

test('Both plates wait for dismissal. Disposing an older receipt cannot remove a new one.', t => {
    t.mock.timers.enable({ apis: ['setTimeout'] });
    const host = {
        set innerHTML(html) {
            const close = {};
            const plate = this.firstElementChild = {
                close, querySelector: sel => sel === '.avr-close' ? close : null,
                classList: { contains: cls => html.includes(cls) }, addEventListener() {},
                remove: () => { if (host.firstElementChild === plate) host.firstElementChild = null; },
            };
        },
    };
    const presented = [];
    const show = i => playRewards(host, { receipt: receipt('s01_stadt', i), content, onReward: m => presented.push(m.gold) });
    const cleanup = show(9);
    t.mock.timers.tick(60_000);
    assert.ok(host.firstElementChild);
    show(91);
    cleanup();
    t.mock.timers.tick(60_000);
    assert.ok(host.firstElementChild);
    host.firstElementChild.close.onclick();
    assert.equal(host.firstElementChild, null);
    assert.deepEqual(presented, [-20, 0]);
});

// Naturtest .307 N2 (P8/F6 of .305): after a local victory the plate stayed over the combat board and covered the next
// figures; a click on River Slime B never arrived. Over the board it lets clicks through (rewards.css) and closes with the
// player's next step on the board; a click on the plate itself or outside a fight keeps it until dismissed.
test('Over the combat board the next step on the board closes the plate; elsewhere it waits', () => {
    const css = fs.readFileSync(new URL('../../src/ui/stage/rewards.css', import.meta.url), 'utf8');
    assert.match(css, /#avs-stage\.avs-fighting #avs-rewards \.avr-toast \{ pointer-events: none; \}/);
    assert.match(css, /#avs-stage\.avs-fighting #avs-rewards \.avr-toast :is\(\.avr-close, \.avr-cta\) \{ pointer-events: auto; \}/);
    const stage = { fighting: true, classList: { contains: cls => cls === 'avs-fighting' && stage.fighting } };
    const listeners = new Set();
    const field = {
        closest: sel => sel === '#avs-stage' ? stage : null,
        addEventListener: (type, fn, capture) => { assert.equal(type, 'pointerdown'); assert.equal(capture, true); listeners.add(fn); },
        removeEventListener: (type, fn) => listeners.delete(fn),
    };
    const inside = {};
    const host = {
        parentElement: field,
        set innerHTML(html) {
            const close = {};
            const plate = this.firstElementChild = {
                close, querySelector: sel => sel === '.avr-close' ? close : null, contains: node => node === inside || node === close,
                classList: { contains: cls => html.includes(cls) }, addEventListener() {},
                remove: () => { if (host.firstElementChild === plate) host.firstElementChild = null; },
            };
        },
    };
    const down = target => [...listeners].forEach(fn => fn({ target }));
    playRewards(host, { receipt: receipt('s01_stadt', 9), content });
    down(inside);
    assert.ok(host.firstElementChild, 'a click on the plate itself keeps it');
    stage.fighting = false;
    down({});
    assert.ok(host.firstElementChild, 'outside a fight the plate waits for dismissal');
    stage.fighting = true;
    down({});
    assert.equal(host.firstElementChild, null, 'a step on the combat board closes it');
    assert.equal(listeners.size, 0, 'its listener goes with it');
    playRewards(host, { receipt: receipt('s01_stadt', 9), content });
    host.firstElementChild.close.onclick();
    assert.equal(listeners.size, 0, 'the close button removes the listener too');
});

test('Special quality, guide value and effects are read from the acquired gear', () => {
    const r = receipt('s01_stadt', 51);
    const m = rewardModel(r, content);
    assert.equal(m.xp, 495);
    assert.equal(m.special.name, 'superior F-Rank sceptre');
    assert.equal(m.special.quality, 'superior');
    assert.equal(m.special.worth, 252);
    assert.equal(m.special.effects, 'MATK +18');
    assert.ok(rewardsHtml(m).includes('avr-rare'));
    const o = Object.values(r.after.objects).find(o => o.name === m.special.name);
    o.name = '<img src=x onerror=alert()>';
    const html = rewardsHtml(rewardModel(r, content));
    assert.doesNotMatch(html, /<img/);
    assert.ok(html.includes('&lt;img'));
    o.hidden = true;
    const redacted = rewardModel(r, content);
    assert.ok(!redacted.special);
    assert.doesNotMatch(rewardsHtml(redacted), /onerror|MATK|avr-rare/);
});

test('No benefit inferred from another actor, unknown places, a hidden enemy, a mere draft or a dead hero', () => {
    const r = receipt('s01_stadt', 51);
    const before = r.before, after = structuredClone(before);
    const id = 'npc.unknown';
    after.scene.concealed = [id];
    const events = [
        { t: 'level.up', d: { id, level: 2 } }, { t: 'xp.changed', d: { id, amount: 300 } },
        { t: 'object.created', d: { object: { id: 'secret', holder: { entity: id }, source: { how: 'special_reward' } } } },
        { t: 'dungeon.cleared', d: { id: 'loc.hidden', credit: 'pc', floor: 1 } },
        { t: 'encounter.ended', d: { summary: { defeated: [id] } } },
    ];
    assert.equal(rewardModel({ before, after, events }, content), null);
    assert.equal(rewardModel({ ...r, events: [] }, content), null);
    r.after.entities.pc.status = 'dead';
    assert.equal(rewardModel(r, content), null);
});

test('Learning, evolution, guild and rank use named, distinct presentations', () => {
    for (const [name, i, expected] of [
        ['s07_kampf', 45, ['New skill', 'Rimed Aegis Ward']],
        ['s10_charakter', 83, ['Evolved', 'Ascendant Flame Lance']],
        ['s10_charakter', 85, ['Class progression', "Spellweaver's Insight"]],
    ]) assert.deepEqual(rewardModel(receipt(name, i), content).learned, [expected]);
    const entry = rewardModel(receipt('s01_stadt', 9), content);
    assert.equal(entry.guild, 'Novice');
    assert.equal(entry.gold, -20);
    const { before } = receipt('s10_charakter', 81), after = structuredClone(before);
    before.entities.pc.sheet.level = 14;
    after.entities.pc.sheet.level = 15;
    const events = [{ t: 'level.up', d: { id: 'pc', level: 15 } }];
    const html = rewardsHtml(rewardModel({ before, after, events }, content));
    assert.match(html, /Rank up/);
    assert.match(html, /Rank E/);
});

test('Equipped gear and direct links to three chapters reflect the current hero', () => {
    const { after } = receipt('s10_charakter', 81);
    const gear = gearSummary(after, content);
    assert.deepEqual(gear.map(g => g.effects), ['MATK +20', 'DEF +2 · MDEF +3 · Light armor · combat sprint 0 STA · no stealth penalty']);
    const html = pools(statusModel(after, content), after, content);
    for (const g of gear) {
        assert.ok(html.includes(g.name));
        assert.ok(html.includes(g.effects));
    }
    for (const key of ['weapon', 'armor', 'points', 'offers']) assert.ok(html.includes('data-avs-focus="' + key + '"'));
    assert.doesNotMatch(html, /E-Rank Skill Stone|E-Rank Ossuary Lord Trophy/);
});

import { esc } from "../../src/ui/view/components.js";
import { growthModel } from '../../src/ui/model/growth.js';
import { classDrafts, offerClass } from '../../src/v4/class_growth.js';
import { actionsOf } from '../../src/derived.js';
import { noteContribution, fightFeats, applyCareerEvent } from '../../src/v4/feats.js';

test('U37 · named reasons, points and review together, pending decisions follow the saved state', () => {
    const r=receipt('s10_charakter',81);
    const g=growthModel(r.after,content);
    for(const animated of [true,false]){
        const view=rewardsHtml(rewardModel(r,content),animated);
        assert.match(view,/data-avs-focus="points"/);
        assert.match(view,/data-avs-focus="offers"/);
        for(const o of g.offers.flatMap(x=>x.options||[x])) assert.ok(view.includes(esc(o.name)));
    }
    r.after.decisions=[];
    assert.doesNotMatch(rewardsHtml(rewardModel(r,content)),/data-avs-focus="offers"/);
});

test('U37 · a technique in battle, not possession, supports a different direction',()=>{
    const s=receipt('s01_stadt',9).after, sh=s.entities.pc.sheet;
    s.decisions=[]; s.career=null;
    sh.level=content.rules.class_growth.level; sh.class='warrior'; sh.stats.AGI=22;
    sh.skills={'warrior.quick_slash':{prof:1,pp:0}};
    const paths=()=>classDrafts(s,content).map(d=>d.def.direction);
    assert.ok(!paths().includes('mobility'));
    assert.ok(content.classes.get('warrior').skill_pool.includes('warrior.quick_slash'));
    function win(id,skill){
        const pc={id:'pc',fixed:{level:10,weapon_family:'melee'},current:{}};
        const foe={id:'boar.'+id,side:'hostile',fixed:{level:10},current:{hp:0}};
        s.entities[foe.id] ||= {id:foe.id,kind:'creature',anchor:'boar'};
        const enc={id,combatants:{pc,[foe.id]:foe},defeated:[foe.id],pp:{used:{[skill]:1}}};
        for(let i=0;i<3;i++) noteContribution({enc,state:s,content},pc,foe,1,content.skills.get(skill));
        applyCareerEvent(s,fightFeats(s,content,enc)[0].d);
    }
    win('a','warrior.quick_slash');
    assert.ok(!paths().includes('mobility'));
    win('b','warrior.quick_slash');
    assert.ok(paths().includes('mobility'));
    sh.level=5;
    assert.ok(growthModel(s,content).tendencies.some(t=>t.includes('Agile technique wins ×2')));
    assert.deepEqual(paths(),[]);
    sh.level=content.rules.class_growth.level;
    const offer=offerClass(s,content,classDrafts(s,content)).events[0].d.decision;
    sh.stats.AGI=30; s.decisions=[offer];
    assert.match(growthModel(s,content).offers[0].options.find(o=>o.id==='class.e.mobility').reason,/AGI 22/);
    s.decisions=[]; s.career=null; sh.class='rogue'; sh.stats.STR=28;
    sh.skills={'rogue.basic_attack':{},'rogue.razor_cut':{},'rogue.long_lunge':{}};
    sh.equipment.weapon='starter_longsword';
    assert.ok(actionsOf(sh,content,2)['weapon.strike']);
    assert.ok(!actionsOf(sh,content,1)['weapon.strike']);
    assert.ok(!s.career);
    win('c','weapon.strike');
    win('d','weapon.strike');
    assert.equal(s.career.style.Strike,2);
    assert.equal(s.career.style['weapon.melee'],2);
    assert.deepEqual(paths().sort(),['endurance','offense']);
    win('lunge1','rogue.long_lunge');
    win('lunge2','rogue.long_lunge');
    assert.deepEqual(paths().sort(),['mobility','offense','precision']);
    sh.equipment.weapon='starter_dagger';
    assert.ok(!actionsOf(sh,content,2)['weapon.strike']);
    sh.class='mage'; sh.skills={'mage.basic_attack':{}};
    win('e','mage.flame_lance');
    assert.ok(!paths().includes('hybrid'));
    win('f','mage.flame_lance');
    assert.ok(paths().includes('hybrid'));
});
