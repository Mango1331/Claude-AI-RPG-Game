// U38 Anschlusscheck (.321): the two chains of the U38 order across system borders, on one event log each, refolded at
// the end (save and reload: the log alone gives the same state).
//   1. Start kit Bow → skill choice → purchase, outfit and refill → fight and the foes' awareness → arrows to gather and
//      progression → save/reload.
//   2. Dagger ↔ bow → the matching techniques and their conditions (fight, HUD, practice) → practice and PULSE.
// Deterministic; no model call.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent, Game } from '../helpers.js';
import { applyEvent, fold } from '../../src/state.js';
import { scaleCreature } from '../../src/npcgen.js';
import { playerTurn } from '../../src/engine.js';
import { nativeAction } from '../../src/v4/native_actions.js';
import { playerTurnV4 } from '../../src/v4/turn.js';
import { counterOffers, tradeDraft } from '../../src/trade_input.js';
import { validateActionSelection, availableActions } from '../../src/action_input.js';
import { quiverView } from '../../src/v4/ammo.js';
import { atelierModel } from '../../src/ui/stage/atelier/model.js';
import { rewardModel } from '../../src/ui/stage/rewards-model.js';
import { skillDrafts, offerSkills, acceptSkill } from '../../src/v4/skill_growth.js';
import { fitting } from '../../src/ui/stage/counter-fit.js';
import { deriveCharacter, weaponNeed } from '../../src/derived.js';

import { finalizeGrowth, sourceNow, learningActivity } from '../../src/v4/growth.js';
import { skillOf } from '../../src/content.js';
import { previewCommand } from '../../src/v4/commands.js';
import { itemProfile, gearOfferProfile } from '../../src/v4/items.js';

const c = await loadProductContent();
const SHOP = 'npc.counter';

function start(pick, seed = 5) {
    const g = new Game(c, { seed });
    g.turn('Rogue');
    g.turn(pick);
    return { log: g.log, s: g.state };
}
const take = (w, r) => { assert.ok(r.state, JSON.stringify(r.command)); w.log.push(...r.events); w.s = r.state; return r; };
const put = (w, ...events) => { for (const e of events) { applyEvent(w.s, e); w.log.push(e); } };
function foe(w, id, { band = 'SHORT', aware = true, level = 1, species = 'boar' } = {}) {
    const profile = scaleCreature(c.anchors.get(species), level, 'normal', c);
    put(w, { t: 'entity.created', d: { entity: { id, kind: 'creature', name: null, descriptors: [species], anchor: species, species, status: 'alive', location: w.s.scene.location, profile } } },
        { t: 'scene.entered', d: { id, band, cover: 'none' } }, { t: 'scene.awareness', d: { id, level: aware ? 'aware' : 'unaware' } });
}
function shop(w, role) {
    const location = w.s.scene.location, at = location + '.u38shop', back = w.s.scene.at;
    put(w, { t: 'place.created', d: { place: { id: at, name: 'Fletcher\'s shop', location, kind: 'shop', parent: location } } },
        { t: 'scene.moved', d: { at, location, place: 'Fletcher\'s shop', reset_present: true } },
        { t: 'entity.created', d: { entity: { id: SHOP, name: 'Maren', kind: 'npc', status: 'alive', descriptors: ['fletcher'], location, at, template: 'commoner' } } },
        { t: 'scene.entered', d: { id: SHOP, band: 'SHORT' } },
        { t: 'fact.asserted', d: { fact: { id: 'f.u38shop', s: SHOP, p: 'occupation', o: role, visibility: 'public', since: { turn: w.s.turn, minute: w.s.clock.minute } } } });
    return back;
}
function buy(w, rows) {
    const lines = counterOffers(w.s, c, SHOP).filter((o) => !o.bid).flatMap((o) => o.lines.map((l) => ({ offer: o.id, ...l })));
    const picked = rows.map(([pick, units]) => ({ line: lines.find(pick), units }));
    assert.ok(picked.every((p) => p.line), 'on the shelf');
    const offers = [...new Set(picked.map((p) => p.line.offer))];
    for (const offer of offers) {
        const draft = tradeDraft(w.s, c, { kind: 'trade.accept', party: SHOP, offer, rows: picked.filter((p) => p.line.offer === offer).map((p) => ({ id: p.line.id, units: p.units })) });
        assert.ok(draft.ok, draft.reason);
        const v = validateActionSelection({ id: 'buy.' + offer, ...draft.selection }, w.s, c);
        assert.ok(v.ok, v.reason);
        take(w, playerTurnV4(w.s, c, 'I buy them.', { c: true, commands: v.mapped.commands }));
    }
    return picked.map((p) => p.line);
}
function fight(w, skill, order) {
    const events = [];
    let before = w.s, r = null;
    for (let i = 0; i < 14 && (i === 0 || w.s.encounter); i++) {
        const target = order.find((id) => w.s.entities[id].status === 'alive');
        before = w.s;
        r = take(w, playerTurn(w.s, c, 'I shoot.', { intent: { kind: 'attack', skill, target }, c: true }));
        events.push(...r.events);
    }
    assert.equal(w.s.encounter, null, 'the fight ended');
    return { events, before, last: r };
}
// the state the log alone gives (a reload) against the state played (caches and the turn's last outcome aside)
const same = (a, b) => {
    const strip = (x) => JSON.parse(JSON.stringify({ ...x, last: undefined }));
    assert.deepEqual(strip(a), strip(b));
};

test('U38 chain 1: Bow start kit → skill choice → buy, outfit, refill → fight with a second foe alerted → arrows and growth → reload', () => {
    const w = start('Bow: Reedline Shot + Power Shot');
    // the start kit and the choice
    assert.equal(w.s.creation.style, 'rogue.bow');
    assert.deepEqual(Object.keys(w.s.entities.pc.sheet.skills).filter((k) => !/basic/.test(k)).sort(), ['ranger.power_shot', 'rogue.reedline_shot']);
    assert.deepEqual([quiverView(w.s, c).total, quiverView(w.s, c).capacity], [20, 20], 'a worn quiver of 20 arrows');
    // a fletcher of the city: plain arrows in a city lot, a quiver of quality; one purchase each
    put(w, { t: 'coin.changed', d: { id: 'pc', value: 400, delta: 350, why: 'test' } });
    const back = shop(w, 'fletcher');
    const [arrows, better] = buy(w, [[(l) => l.what === 'Standard Arrow', 30], [(l) => l.profile?.slot === 'quiver' && l.profile.quality !== 'common', 1]]);
    assert.equal(arrows.qty, 60, 'a city lot');
    // the outfit plan puts the new quiver on (preview, confirm), the old one goes into the pack
    const m = atelierModel({ state: w.s, content: c, chat: [], profile: 'u38' });
    const piece = m.pack.find((x) => x.slot === 'quiver' && x.on && x.name !== m.worn.find((y) => y.slot === 'quiver')?.name);
    assert.ok(piece, 'the bought quiver is offered in the fitting room');
    const plan = m.project({ quiver: piece.anchor });
    take(w, nativeAction(w.s, c, plan.command, w.log.length));
    const q = quiverView(w.s, c);
    assert.equal(q.name, piece.name);
    assert.ok(q.capacity > 20, `the better quiver holds more (${q.capacity})`);
    take(w, nativeAction(w.s, c, '#quiver fill', w.log.length));
    assert.equal(quiverView(w.s, c).total, quiverView(w.s, c).capacity, 'filled from the pouch');
    void better;
    // out again; a boar he shoots and a second one near that has not noticed him: one fight of both
    put(w, { t: 'scene.moved', d: { at: back, location: w.s.scene.location, reset_present: true } });
    foe(w, 'mon.a', { band: 'SHORT', level: 2 });
    foe(w, 'mon.b', { band: 'MEDIUM', aware: false });
    const atHand = quiverView(w.s, c).total;
    const f = fight(w, 'rogue.reedline_shot', ['mon.a', 'mon.b']);
    const started = f.events.find((e) => e.t === 'encounter.started').d.encounter;
    assert.deepEqual(Object.keys(started.combatants).sort(), ['mon.a', 'mon.b', 'pc'], 'the second boar is alerted (U38-03)');
    assert.equal(f.events.filter((e) => e.t === 'encounter.started').length, 1);
    const back2 = f.events.find((e) => e.t === 'ammo.recoverable')?.d;
    assert.ok(back2?.fired >= 2, 'his shots are counted');
    assert.equal(atHand - quiverView(w.s, c).total, back2.fired, 'every shot took one arrow from the quiver');
    // the plate: "N of M", open (no foe left); gathering once; growth of the technique he used
    const plate = rewardModel({ before: f.before, after: w.s, events: f.last.events }, c);
    assert.equal(plate.arrows.fired, back2.fired);
    assert.equal(plate.arrows.blocked, null);
    if (plate.arrows.n) {
        const g = take(w, nativeAction(w.s, c, '#quiver recover', w.log.length));
        assert.ok(g.events.some((e) => e.t === 'ammo.recovered'));
    }
    assert.ok(f.events.some((e) => e.t === 'skill.progress' && e.d.skill === 'rogue.reedline_shot'), 'Reedline Shot grows');
    assert.ok(w.s.career.style.Precision >= 1, 'his class development reads the aimed work of the bow (Precision)');
    // save and reload: the log alone
    same(fold(w.log), w.s);
});

test('U38 chain 2: Dagger ↔ bow – the techniques follow the weapon in fight, HUD and practice; practice runs like a rest', () => {
    const w = start('Dagger: Evasive Step + Fan of Blades');
    assert.equal(w.s.creation.style, 'rogue.dagger');
    const fan = c.skills.get('rogue.fan_of_blades');
    // a bow from his pack: the outfit plan's #equip
    put(w, { t: 'item.changed', d: { id: 'pc', item: 'starter_shortbow_r2', qty: 1, why: 'test' } });
    take(w, nativeAction(w.s, c, '#equip Starter Shortbow', w.log.length));
    assert.equal(w.s.entities.pc.sheet.equipment.weapon, 'starter_shortbow_r2');
    const sheet = () => w.s.entities.pc.sheet;
    assert.equal(weaponNeed(fan, 'bow'), 'a dagger or a sword in hand');
    // the atelier, the fight's list and practice give the same answer
    const m = atelierModel({ state: w.s, content: c, chat: [], profile: 'u38' });
    assert.equal(m.skills.find((k) => k.id === 'rogue.fan_of_blades').needs, 'a dagger or a sword in hand');
    foe(w, 'mon.a', { band: 'SHORT' });
    assert.ok(!availableActions(w.s, c).actions.some((a) => a.skill === 'rogue.fan_of_blades'), 'not offered with the bow');
    assert.ok(availableActions(w.s, c).actions.some((a) => a.skill === 'weapon.bow_shot'), 'the bow\'s own shot is');
    assert.match(nativeAction(w.s, c, '#practice Evasive Step 1h', w.log.length).command.panels[0], /Not with foes at hand/, 'no practice beside a foe');
    // the foe goes; practising the blade technique with the bow in hand is refused with its reason, nothing booked
    put(w, { t: 'entity.status', d: { id: 'mon.a', status: 'dead' } });
    const refused = nativeAction(w.s, c, '#practice Fan of Blades 1h', w.log.length);
    assert.ok(!refused.events.some((e) => e.t === 'time.advanced'), 'no time for a practice he cannot do');
    assert.match(refused.command.panels[0], /NOT PRACTISING — Fan of Blades needs a dagger or a sword in hand \(draw it first\)/);
    // his own practice of a technique without a weapon bond (Evasive Step) runs like a rest
    const p = take(w, nativeAction(w.s, c, '#practice Evasive Step 1h', w.log.length));
    assert.ok(p.events.some((e) => e.t === 'pulse.rolled'), 'the turn\'s window decides on it');
    assert.equal(p.events.filter((e) => e.t === 'time.advanced').reduce((n, e) => n + e.d.minutes, 0) <= 60, true);
    // back to the dagger: Fan of Blades is his again – in practice too
    take(w, nativeAction(w.s, c, '#equip Starter Dagger', w.log.length));
    assert.equal(sheet().equipment.weapon, 'starter_dagger_r2');
    assert.equal(weaponNeed(fan, 'precision'), null, 'the dagger');
    const again = take(w, nativeAction(w.s, c, '#practice Fan of Blades 1h', w.log.length));
    assert.ok(again.events.some((e) => e.t === 'growth.session' && e.d.skill === 'rogue.fan_of_blades'));
    same(fold(w.log), w.s);
});

function practice(s, kind, learn, extra = {}) {
    return playerTurnV4(s, c, 'One hour of practice', {
        c: true, commands: [{ seq: 1, type: 'activity', kind, minutes: 60, learn, ...extra }]
    }).events;
}
const booked = events => events.filter(e => ['time.advanced','growth.session','skill.progress'].includes(e.t));

test('Fan of Blades with a bow cannot be practised by calling it study', () => {
    const w = start('Dagger: Evasive Step + Fan of Blades');
    put(w, { t:'item.changed', d:{id:'pc', item:'starter_shortbow_r2', qty:1} });
    take(w, nativeAction(w.s,c,'#equip Starter Shortbow',w.log.length));
    for (const kind of ['study','train']) assert.deepEqual(booked(practice(w.s,kind,'rogue.fan_of_blades')), []);
});
test('Aimed Shot practice beside an alert boar is unsafe via planner and panel', () => {
    const w = start('Bow: Power Shot + Evasive Step');
    put(w, {t:'skill.learned',d:{id:'pc', skill:'ranger.aimed_shot', prof:1}});
    assert.ok(practice(w.s,'study','ranger.aimed_shot').some(e=>e.t==='skill.progress' && e.d.gained===18));
    foe(w, 'mon.boar');
    assert.deepEqual(nativeAction(w.s,c,'#practice Aimed Shot 1h',w.log.length).events, []);
    for (const kind of ['train','study']) assert.deepEqual(booked(practice(w.s,kind,'ranger.aimed_shot')), []);
});

function academy(cls, pick) {
    const g = new Game(c,{seed:5});
    g.turn(cls); g.turn(pick);
    const w={log:g.log,s:g.state};
    put(w,{t:'coin.changed',d:{id:'pc',value:1050,delta:1000,why:'test budget'}});
    shop(w,'arcanist');
    return w;
}

function purchase(w,id) {
    const gold = w.s.entities.pc.sheet.gold;
    const [line]=buy(w,[[l=>l.profile?.source==='manual' && (l.profile.skill || l.profile.fn)===id,1]]);
    assert.equal(w.s.entities.pc.sheet.gold,gold-line.price_gold);
    const obj=Object.values(w.s.objects).find(o=>o.name===line.what && o.holder?.entity==='pc');
    assert.ok(obj,id);
    return obj.id;
}

test('Academy catalog and shot primer have distinct real quotes and source identities', () => {
    const w=academy('Rogue','Evasive Step + Fan of Blades');
    const manuals=counterOffers(w.s,c,SHOP).flatMap(o=>o.lines).filter(l=>l.profile?.source==='manual');
    assert.ok(manuals.some(l=>l.profile.fn==='shot'), JSON.stringify(manuals.map(l=>l.what)));
    assert.equal(new Set(manuals.map(l=>l.key)).size,manuals.length);
    assert.deepEqual(manuals.map(l=>l.profile.skill).filter(Boolean).sort(),[...c.rules.growth.sources.manual_skills].sort());
    assert.ok(!itemProfile(c,{name:'Manual of Bell Catch',kind:'document'})?.skill);
    assert.ok(!itemProfile(c,{name:'Manual',kind:'document',teaches:{source:'manual',skill:'warrior.basic_attack'}})?.skill);
});

function equipKit(w,item) {
    put(w,{t:'item.changed',d:{id:'pc',item,qty:1,why:'test gear'}});
    take(w,nativeAction(w.s,c,'#equip '+c.items.get(item).name,w.log.length));
    assert.equal(w.s.entities.pc.sheet.equipment[c.items.get(item).slot],item);
}

function studyToGrant(w, material) {
    for(let day=0;day<9;day++) {
        if(day) put(w,{t:'time.advanced',d:{minutes:1200,why:'next day'}});
        const v=validateActionSelection({id:'book',kind:'study',material,minutes:240},w.s,c);
        assert.ok(v.ok,v.reason);
        const t=take(w,playerTurnV4(w.s,c,'Study the book',{commands:v.mapped.commands,c:true}));
        assert.ok(t.events.some(e=>e.t==='growth.session'));
        const goal=Object.values(w.s.growth.goals)[0];
        if(goal.status!=='ready') continue;
        const lost=structuredClone(w.s);
        delete lost.objects[material];
        assert.deepEqual(finalizeGrowth(lost,c).events,[]);
        const switched=structuredClone(w.s);
        switched.objects[material].profile=itemProfile(c,{name:'Manual',teaches:{source:'manual',fn:'ward'}});
        assert.deepEqual(finalizeGrowth(switched,c).events,[]);
        const done=finalizeGrowth(w.s,c);
        assert.equal(done.learned.length,1,JSON.stringify(done.failed));
        put(w,...done.events);
        assert.deepEqual(finalizeGrowth(w.s,c).events,[]);
        assert.ok(sourceNow(w.s,c,w.s.objects[material]).refuse);
        same(fold(w.log),w.s);
        w.s=fold(JSON.parse(JSON.stringify(w.log)));
        return done.learned[0].skill;
    }
    assert.fail('no completed lesson');
}

function executeLearned(w,id) {
    const k=skillOf(c,id,w.s), target='mon.boar';
    foe(w,target,{band:'ENGAGED'});
    take(w,playerTurn(w.s,c,'Engage',{intent:{kind:'engage',targets:[target]},c:true}));
    const step={id:'play',skill:id,...(k.attack?{kind:'attack',target}:{kind:'skill'})};
    const v=validateActionSelection(step,w.s,c);
    assert.ok(v.ok,id+' '+v.reason);
    const r=take(w,playerTurn(w.s,c,'HUD',{intent:v.mapped.intent,c:true}));
    const record=r.outcome.records.find(x=>x.skill===id);
    assert.equal(record.cost.amount,k.cost.amount);
    if(k.ammo) assert.equal(record.ammo.used,k.ammo.qty);
    same(fold(w.log),w.s);
    return record;
}

for(const [id,gear] of [
    ['rogue.blind_angle','starter_dagger_r2'],['rogue.reedline_shot','starter_shortbow_r2'],
    ['warrior.bell_catch','starter_shield'],['warrior.wake_cut','starter_longsword_r2'],
    ['mage.folded_road','starter_runebook'],['mage.forked_ember','starter_arcane_staff_r2'],
    ['shot','starter_shortbow_r2'],['ranger.aimed_shot','starter_shortbow_r2'],
    ['ranger.quick_shot','starter_shortbow_r2'],['ranger.focus_aim','starter_shortbow_r2']
]) test('Academy → purchase → lessons → refold → use '+id, () => {
    const w=id.startsWith('rogue.') ? academy('Mage','Blink + Arcane Ward') : academy('Rogue','Evasive Step + Fan of Blades');
    const material=purchase(w,id);
    const before=w.s.entities.pc.sheet.class;
    if(id!=='ranger.focus_aim') assert.ok(sourceNow(w.s,c,w.s.objects[material]).refuse);
    equipKit(w,gear);
    if(gear==='starter_shortbow_r2') put(w,{t:'item.changed',d:{id:'pc',item:'standard_arrow',qty:5,why:'arrows'}});
    const learned=studyToGrant(w,material);
    if(id!=='shot') assert.equal(learned,id);
    else assert.match(learned,/^dyn\./);
    assert.equal(w.s.entities.pc.sheet.class,before);
    assert.ok(w.s.entities.pc.sheet.skills[learned]);
    executeLearned(w,learned);
});

test('Manual identity, rank and held copy are checked throughout the learning goal', () => {
    const w=academy('Rogue','Evasive Step + Fan of Blades');
    const material=purchase(w,'rogue.blind_angle'), other=purchase(w,'rogue.razor_cut');
    const attempt=arg=>learningActivity(w.s,c,{kind:'study',material,...arg},240,w.s.clock.minute);
    for(const bad of [{learn_rank:'E'},{learn:'rogue.razor_cut'},{learn:'strike'},{teacher:SHOP}])
        assert.equal(attempt(bad).status,'refused');
    put(w,...attempt({}).events);
    const goal=Object.values(w.s.growth.goals)[0];
    assert.equal(goal.target.skill,'rogue.blind_angle');
    assert.ok(!attempt({learn:goal.id,material:other}).events);
    const copy={...structuredClone(w.s.objects[material]),id:'obj.copy',name:'Another copy'};
    put(w,{t:'object.created',d:{object:copy}});
    delete w.s.objects[material];
    assert.equal(attempt({learn:goal.id,material:other}).status,'refused');
    assert.ok(attempt({learn:goal.id,material:copy.id}).events.some(e=>e.t==='growth.bound'));
});

test('Generic shot lessons require a real archer and a commitment', () => {
    const w=academy('Rogue','Bow: Evasive Step + Power Shot');
    const t=w.s.entities[SHOP];
    t.sheet={training:'trained',class:'rogue',level:1,skills:{'rogue.fan_of_blades':{prof:1}},equipment:{weapon:'starter_dagger_r2'}};
    const lesson=()=>learningActivity(w.s,c,{kind:'train',learn:'shot',teacher:SHOP,tags:['Precision']},120,w.s.clock.minute);
    assert.equal(lesson().status,'refused');
    t.sheet.equipment.weapon='starter_shortbow_r2';
    assert.notEqual(lesson().status,'resolved');
    put(w,{t:'fact.asserted',d:{fact:{id:'f.mentor',s:SHOP,p:'teaches',o:'Alaric',visibility:'public',since:{turn:w.s.turn,minute:w.s.clock.minute}}}});
    const paid=lesson();
    assert.equal(paid.status,'resolved',paid.line);
    assert.ok(paid.events.some(e=>e.t==='growth.session' && e.d.kind==='teacher'));
});

test('Each real kit can use its technique. Wrong hands reject combat, world use and practice without payment', () => {
    for(const cls of ['warrior','rogue','mage']) for(const st of c.start.rulesets[2].starter_styles[cls]){
        const g=new Game(c,{seed:5});
        g.turn(cls);
        g.turn(st.name+': '+st.pool.slice(0,2).map(id=>c.skills.get(id).name).join(' + '));
        const w={s:g.state,log:g.log};
        const id=st.pool[0], k=c.skills.get(id);
        const invalid=structuredClone(w);
        if(k.offhand==='shield') take(invalid,nativeAction(invalid.s,c,'#unequip offhand',invalid.log.length));
        else equipKit(invalid,k.offhand==='empty'?'starter_shield':k.ammo?'starter_dagger_r2':'starter_shortbow_r2');
        const s=invalid.s;
        assert.ok(atelierModel({state:s,content:c,chat:[],profile:id}).skills.find(x=>x.id===id).needs,id);
        assert.deepEqual(booked(practice(s,'study',id)),[],id);
        const world=playerTurn(s,c,'Break the lock',{intent:{kind:'ability_world',skill:id,target_text:'lock'},c:true});
        assert.ok(!world.events.some(e=>['resource.changed','ammo.changed'].includes(e.t)),id);
        foe(invalid,'mon.a',{band:'ENGAGED'});
        const fight=playerTurn(s,c,'Engage',{intent:{kind:'engage',targets:['mon.a']},c:true}).state;
        assert.ok(!availableActions(fight,c).actions.some(a=>a.skill===id),id);
        const illegal=playerTurn(fight,c,'Try',{intent:{kind:k.attack?'attack':'skill',skill:id,target:k.attack?'mon.a':null},c:true});
        assert.match(illegal.outcome.illegal,/needs/,id);
        assert.ok(!illegal.events.some(e=>['combat.round','resource.changed','ammo.changed'].includes(e.t)),id);
        const r=executeLearned(w,id);
        if(k.strikes>1) assert.equal(r.strikes.length,2);
        if(k.effects.some(e=>e.kind==='reposition')) assert.ok(r.reposition);
    }
});

test('A common market shield and a removed shield switch both techniques in the previews only', () => {
    const g = new Game(c);
    g.turn('Warrior');
    g.turn('Bell Ward: Bell Catch + Heavy Slash');
    const s = g.state, sh = s.entities.pc.sheet;
    sh.skills['warrior.wake_cut'] = { prof: 1, pp: 0 };
    const studio = atelierModel({ state: s, content: c, chat: [], profile: 'shield' });
    const empty = studio.project({ offhand: null });
    assert.match(empty.requirements['warrior.bell_catch'], /shield/);
    assert.equal(empty.requirements['warrior.wake_cut'], null);
    assert.equal(sh.equipment.offhand, 'starter_shield');
    const profile = gearOfferProfile(c, { base: 'shield', quality: 'common', rank: 'F' });
    const bare = nativeAction(s, c, '#unequip offhand', g.log.length).state;
    const fit = fitting(bare, c, { profile, what: 'Common shield' });
    assert.ok(fit.notes.includes('Bell Catch · available'));
    assert.ok(fit.notes.includes('Wake Cut · needs a free offhand'));
    assert.equal(bare.entities.pc.sheet.equipment.offhand ?? null, null);
});

test('All six mastered techniques earn their rank offer from play, including actions without attack patterns', () => {
    for (const cls of ['warrior', 'mage', 'rogue']) for (const style of c.start.rulesets[2].starter_styles[cls]) {
        const g = new Game(c, { seed: 5 });
        g.turn(cls);
        g.turn(style.name + ': ' + style.pool.slice(0, 2).map(id => c.skills.get(id).name).join(' + '));
        const w = { s: g.state, log: g.log };
        const id = style.pool[0], k = c.skills.get(id), sh = w.s.entities.pc.sheet;
        // Set up a fresh P5 character at the rank gate. The fights themselves supply all evidence.
        sh.level = 15;
        sh.skills[id].prof = 5;
        for (const attr of Object.keys(sh.stats)) sh.stats[attr] += 5;
        for (const target of ['mon.one', 'mon.two']) {
            const sheet = w.s.entities.pc.sheet;
            const v = deriveCharacter(sheet, c);
            Object.assign(sheet, { hp: v.maxHp, mp: v.maxMp, sta: v.maxSta });
            foe(w, target, { band: 'ENGAGED', level: 13, species: 'rat' });
            take(w, playerTurn(w.s, c, 'Engage', { intent: { kind: 'engage', targets: [target] }, c: true }));
            for (let i = 0; i < 10 && w.s.encounter; i++) {
                const intent = i === 0 && !k.attack ? { kind: 'skill', skill: id }
                    : { kind: 'attack', target, skill: i === 0 || k.ammo ? id : c.classes.get(cls).basic_attack };
                const t = take(w, playerTurn(w.s, c, 'Fight', { intent, c: true }));
                assert.equal(t.outcome.illegal, null, id);
            }
            assert.equal(w.s.encounter, null);
            assert.equal(w.s.entities[target].status, 'dead');
        }
        assert.equal(new Set(w.s.growth.marks[id].map(m => m.fight)).size, 2, id);
        put(w, ...offerSkills(w.s, c, skillDrafts(w.s, c)).events);
        const offer = w.s.decisions.find(x => x.replaces === id);
        assert.equal(offer?.skill.rank, 'E', id);
        put(w, ...acceptSkill(w.s, c, offer.id).events);
        assert.equal(w.s.entities.pc.sheet.skills[offer.skill.id].prof, 5);
        assert.equal(skillOf(c, offer.skill.id, w.s).base_skill, id);
        const manual = { name: 'Manual', profile: itemProfile(c, { name: 'Manual', teaches: { source: 'manual', skill: id } }) };
        assert.match(sourceNow(w.s, c, manual).refuse, /already/, id);
    }
});

test('GPT-322-01 · Waybinder can learn and cut with a blade, never with the runebook',()=>{
    const w=academy('Mage','Waybinder: Flame Lance + Arcane Wave');
    const id='rogue.razor_cut',material=purchase(w,id);
    const book='starter_runebook';
    assert.equal(w.s.entities.pc.sheet.equipment.weapon,book);
    assert.match(sourceNow(w.s,c,w.s.objects[material]).refuse,/dagger or a sword/);
    assert.equal(validateActionSelection({id:'read',kind:'study',material,minutes:240},w.s,c).ok,false);
    equipKit(w,'starter_dagger_r2');
    assert.equal(studyToGrant(w,material),id);
    const saved=structuredClone(w.s);
    saved.entities.pc.sheet.equipment.weapon=book;
    assert.deepEqual(booked(practice(saved,'train',id)),[]);
    assert.match(nativeAction(saved,c,'#practice Razor Cut 1h',w.log.length).command.panels[0],/dagger or a sword/);
    const test={s:saved,log:[]},target='mon.boar';
    foe(test,target,{band:'ENGAGED'});
    assert.ok(!availableActions(saved,c).actions.some(a=>a.skill===id));
    const r=playerTurn(saved,c,'Cut',{intent:{kind:'attack',skill:id,target},c:true});
    assert.match(r.state.last.outcome.illegal,/dagger or a sword/);
    assert.equal(w.s.entities.pc.sheet.class,'mage');
    executeLearned(w,id);
    const old={id:'dyn.old_cut',base_skill:id,dynamic:true};
    saved.skill_defs[old.id]=old;
    assert.deepEqual(skillOf(c,old.id,saved).weapon_families,['precision','melee']);
    assert.equal(old.weapon_families,undefined);
});

test('GPT-322-02 · Shot stone checks the current hands both at activation and at grant',()=>{
    const w=start('Dagger: Evasive Step + Fan of Blades');
    const id='obj.shot',name='Skill Stone of Shot';
    const profile=itemProfile(c,{name,rank:'F',teaches:{source:'stone',fn:'shot',tags:['Precision']}});
    put(w,{t:'object.created',d:{object:{id,name,kind:'item',qty:1,holder:{entity:'pc'},profile}}},
        {t:'item.changed',d:{id:'pc',item:'starter_shortbow_r2',qty:1}});
    const use={type:'use',seq:1,object:id,quote:'I wake the stone'};
    const preview=previewCommand(w.s,c,use),reason=sourceNow(w.s,c,w.s.objects[id]).refuse;
    assert.match(reason,/needs a bow in hand/);
    assert.equal(preview.status,'refused');
    assert.ok(preview.line.includes(reason));
    const refused=playerTurnV4(w.s,c,use.quote,{commands:[use],c:true});
    assert.equal(refused.state.last.outcome.booked?.activations,undefined);
    assert.ok(!refused.events.some(e=>['object.consumed','skill.learned','growth.opened','time.advanced'].includes(e.t)));
    assert.equal(refused.state.objects[id].holder.entity,'pc');
    const equip={type:'equip',seq:1,object:'item.starter_shortbow_r2',quote:'I equip the bow'};
    const t=take(w,playerTurnV4(w.s,c,equip.quote+' and '+use.quote,{commands:[equip,{...use,seq:2}],c:true}));
    const requests=t.state.last.outcome.booked.activations;
    assert.equal(requests.length,1);
    const switched=structuredClone(w.s);
    switched.entities.pc.sheet.equipment.weapon='starter_dagger_r2';
    assert.deepEqual(finalizeGrowth(switched,c,{},requests).events,[]);
    const done=finalizeGrowth(w.s,c,{},requests);
    assert.equal(done.learned.length,1);
    assert.equal(done.events.filter(e=>e.t==='object.consumed'&&e.d.id===id).length,1);
    assert.equal(done.events.filter(e=>e.t==='skill.learned').length,1);
    put(w,...done.events);
    assert.deepEqual(finalizeGrowth(w.s,c,{},requests).events,[]);
    same(fold(w.log),w.s);
});
