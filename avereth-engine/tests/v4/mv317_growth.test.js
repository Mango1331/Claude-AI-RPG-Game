// .317 Mechanik-Verknüpfung, Paket 3 (Charakter und Lernen): MV-07, GV-01/02/03/08/10. Deterministic contrast cases on
// the engine's own functions (class directions, career records, PULSE gate, System commands, fight end, inventory).
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent, Game } from '../helpers.js';
import { applyEvent } from '../../src/state.js';
import { classDrafts, offerClass, classRenewal, classOffer, classDefErrors } from '../../src/v4/class_growth.js';
import { noteContribution, fightFeats, applyCareerEvent } from '../../src/v4/feats.js';
import { pulseBegin } from '../../src/v4/pulse.js';
import { nativeAction, growthAnswer } from '../../src/v4/native_actions.js';
import { runCommands } from '../../src/commands.js';
import { ppMissed } from '../../src/skills.js';
import { sourceNow } from '../../src/v4/growth.js';
import { itemProfile } from '../../src/v4/items.js';
import { inventoryModel } from '../../src/ui/model/panes.js';
import { growthModel } from '../../src/ui/model/growth.js';

const c = await loadProductContent();
const L = c.rules.class_growth.level;

/** A Level-15 Warrior who has not chosen his E class (no fight, no offer yet). */
function veteran() {
    const g = new Game(c);
    g.turn('Warrior');
    g.turn('Heavy Slash and Guard');
    const s = g.state, sh = s.entities.pc.sheet;
    sh.level = L;
    Object.assign(sh.stats, { STR: 15, VIT: 7, AGI: 17, PER: 18, INT: 5, WIL: 5 });
    s.decisions = []; s.career = null;
    return s;
}
/** One finished fight he won alone (the real noteContribution → fightFeats → applyCareerEvent chain). */
function win(s, id, { skill = 'weapon.bow_shot', family = 'bow', used = {}, lost = 1, won = true } = {}) {
    const pc = { id: 'pc', fixed: { level: L, weapon_family: family }, current: { defeated: !won } };
    const foe = { id: 'boar.'+id, side: 'hostile', fixed: { level: L }, current: { hp: won ? 0 : 5 } };
    s.entities[foe.id] ||= {id:foe.id,kind:'creature',anchor:'boar'};
    const enc = { id, combatants: { pc, [foe.id]:foe }, defeated: won ? [foe.id] : [], pp: { used } };
    if (lost) noteContribution({ enc, state:s, content:c }, pc, foe, lost, c.skills.get(skill));
    const rec = fightFeats(s, c, enc)[0]?.d;
    if (rec) applyCareerEvent(s, rec);
    return rec;
}
const paths = (s) => classDrafts(s, c).map((d) => d.def.direction);

test('GD5 · earned styles only, separate sources for hybrid and one preference',()=>{
    const s=veteran();
    s.entities.pc.sheet.class='mage';
    const pref=runCommands(s,c,'#class prefer Iron');
    assert.equal(pref.events.length,1);
    pref.events.forEach(e=>applyEvent(s,e));
    for (const id of ['a','b','c','d']) win(s,id,{skill:'mage.thunderstone',family:'magic'});
    assert.deepEqual(paths(s),['arcane','endurance']);
    win(s,'e',{skill:'weapon.strike',family:'melee'});
    win(s,'e',{skill:'weapon.strike',family:'melee'});
    assert.ok(!paths(s).includes('offense'));
    win(s,'f',{skill:'weapon.strike',family:'melee'});
    assert.ok(paths(s).includes('hybrid'));
    for (const id of ['g','h','i']) win(s,id);
    assert.ok(paths(s).includes('offense'));
    assert.equal(paths(s).length,3);
    const decision=offerClass(s,c,classDrafts(s,c)).events[0].d.decision;
    applyEvent(s,{t:'decision.opened',d:{decision}});
    assert.deepEqual(runCommands(s,c,'#class prefer Swift').events,[]);
});

test('GV-01 (G1): his own bow shots in won fights are Precision practice, once per fight, never beside a Precision technique; a bow only worn is nothing', () => {
    const s = veteran();
    assert.ok(!paths(s).includes('precision'), 'a Warrior without practice: no precision');
    for (const id of ['a', 'b', 'c', 'd', 'e']) win(s, id);
    assert.equal(s.career.style.Precision, 5);
    assert.equal(s.career.style['weapon.bow'], 5);
    assert.ok(paths(s).includes('precision'), 'until .317: offense, defense only (style weapon.bow ×5 unread)');
    // the same fight with a learned Precision technique too: one credit, not two
    const t = veteran();
    const both = win(t, 'f', { used: { 'rogue.razor_cut': 'an attack on a foe' } });
    assert.equal(both.style.Precision, 1, 'technique and weapon shot of one fight: one credit');
    // no damage dealt (a bow worn, never used), a fight not won, a melee weapon's strike: no Precision from the weapon
    const u = veteran();
    assert.equal(win(u, 'g', { lost: 0 })?.style?.Precision, undefined);
    assert.equal(win(u, 'h', { won: false }).style.Precision, undefined);
    assert.equal(win(u, 'i', { skill: 'weapon.strike', family: 'melee' }).style.Precision, undefined);
    assert.equal(u.career.style.Strike, 1, 'the STR weapon strike stays offensive practice');
});

test('GV-02 (G2): Mobility is its own agile trait in the same E budget, no longer a weaker Defense', () => {
    const s = veteran();
    s.entities.pc.sheet.skills['warrior.charge'] = { prof: 1, pp: 0 };
    for (const id of ['a', 'b']) win(s, id, { skill: 'warrior.quick_slash', family: 'melee', used: { 'warrior.charge': 'a step that moved him' } });
    s.career.style.Mobility = 5;
    const drafts = classDrafts(s, c), mobility = drafts.find((d) => d.def.direction === 'mobility')?.def;
    assert.ok(mobility, drafts.map((d) => d.def.direction).join(','));
    assert.deepEqual(classDefErrors(mobility, c), [], 'within the E budget');
    assert.equal(mobility.trait.scope, 'always');
    assert.equal(mobility.trait.condition, null, 'until .317: combat + foe_engaged only');
    assert.deepEqual(mobility.trait.effects.map((e) => [e.kind, e.resource || e.stat, e.tag].filter(Boolean).join(':')), ['cost_reduction:sta:Mobility', 'max_bonus:sta']);
    assert.notDeepEqual(mobility.trait.effects.map((e) => e.kind), ['stat_bonus', 'resist'], 'not the Defense pair (DEF, physical resist)');
    const rare = c.rules.class_growth.budgets.rare;
    assert.equal(rare.effects[1], 3, 'Rare adds the third effect (DEF) of the same list');
});

test('GV-03 (G3): new class options only from substantial new evidence that points elsewhere; never a reroll, never after the choice', () => {
    const s = veteran();
    for (const id of ['a', 'b', 'c']) win(s, id, { skill: 'weapon.strike', family: 'melee' });
    const offer = offerClass(s, c, classDrafts(s, c)).events[0].d.decision;
    applyEvent(s, { t: 'decision.opened', d: { decision: offer } });
    assert.ok(!offer.options.some((o) => o.direction === 'precision'));
    assert.deepEqual(classDrafts(s, c), [], 'an open choice is not redrawn by itself');
    assert.match(classRenewal(s, c).why, /still points to the offered directions/, 'no new evidence: no new options');
    let r = runCommands(s, c, '#class renew');
    assert.equal(r.events.length, 0);
    assert.match(r.panels[0], /NOT RENEWED/);
    for (const id of ['d', 'e', 'f', 'g', 'h']) win(s, id);
    const ok = classRenewal(s, c);
    assert.ok(ok.ok, ok.why);
    assert.deepEqual(ok.fresh, ['precision']);
    r = runCommands(s, c, '#class renew');
    assert.deepEqual(r.events.map((e) => [e.t, e.d.status]), [['decision.closed', 'renewed']]);
    for (const e of r.events) applyEvent(s, e);
    assert.equal(classOffer(s), null);
    assert.ok(paths(s).includes('precision'), 'the next safe turn offers from the new evidence');
    // chosen once, the class stays: no renewal after it
    const again = offerClass(s, c, classDrafts(s, c)).events[0].d.decision;
    applyEvent(s, { t: 'decision.opened', d: { decision: again } });
    const chosen = nativeAction(s, c, '#class choose 1', 1);
    for (const e of chosen.events) applyEvent(s, e);
    assert.ok(s.entities.pc.sheet.evolution);
    assert.match(classRenewal(s, c).why, /no class choice is open|chosen already/);
});

test('MV-07 (E3/G4): a growth answer alone rolls no PULSE and takes no time; "Later" is no turn; a world step beside it keeps PULSE', () => {
    const s = veteran();
    for (const id of ['a', 'b', 'c']) win(s, id, { skill: 'weapon.strike', family: 'melee' });
    const offer = offerClass(s, c, classDrafts(s, c)).events[0].d.decision;
    applyEvent(s, { t: 'decision.opened', d: { decision: offer } });
    const P = (ordered) => pulseBegin(s, c, ordered, { c: true });
    assert.equal(P([{ type: 'development.accept', offer: offer.options[0].id }]).reason, 'growth', 'until .317: the story turn rolled PULSE (U37 T77/T78)');
    assert.equal(P([{ type: 'development.decline', offer: 'dec.skill.1' }]).reason, 'growth');
    assert.equal(P([{ type: 'development.accept', offer: offer.options[0].id }, { type: 'go', to: 'x' }]).reason, null, 'a world step beside it keeps PULSE');
    // "#class later": nothing booked, no turn
    const later = runCommands(s, c, '#class later');
    assert.deepEqual(later.events, []);
    assert.match(later.panels[0], /CLASS CHOICE POSTPONED/);
    // "#class choose": the same booking as the Atelier's button, on the System path (no pulse, no time)
    assert.match(growthAnswer(s, 'class', 'choose 9').refuse, /No class option "9"/);
    assert.equal(growthAnswer(s, 'class', `choose ${offer.options[1].name}`).command.offer, offer.options[1].id);
    const clock = s.clock.minute;
    const t = nativeAction(s, c, `#class choose ${offer.options[0].id}`, 1);
    const kinds = t.events.map((e) => e.t);
    assert.ok(kinds.includes('class.evolved'));
    assert.ok(!kinds.some((k) => k.startsWith('pulse.')), kinds.join(','));
    let after = structuredClone(s);
    for (const e of t.events) applyEvent(after, e);
    assert.equal(after.clock.minute, clock, 'no time passes');
    // "#skills accept|decline": the offered Skill by number, id or name; none offered: said, nothing changes
    assert.match(growthAnswer(s, 'skills', 'accept').refuse, /No Skill is offered/);
    s.decisions.push({ id: 'dec.skill.t', kind: 'skill', skill: { name: 'Rushing Cut' } });
    assert.deepEqual(growthAnswer(s, 'skills', 'decline rushing cut').command, { type: 'development.decline', offer: 'dec.skill.t' });
    assert.deepEqual(growthAnswer(s, 'skills', 'accept 1').command, { type: 'development.accept', offer: 'dec.skill.t' });
    assert.equal(growthAnswer(s, 'skills', ''), null, '#skills alone stays the list');
});

test('GV-08: a technique used without PP says why at the fight\'s end, from the rule\'s own gates', () => {
    const s = veteran(), sh = s.entities.pc.sheet;
    sh.skills['warrior.heavy_slash'] = { prof: 1, pp: 0 };
    sh.skills['warrior.guard'] = { prof: 5, pp: 0 };
    const enc = (level, offense, foeDown = true) => ({ id: 'enc.t', combatants: {
        pc: { id: 'pc', fixed: { level: L, rank: 'E' }, current: {} },
        foe: { id: 'foe', side: 'hostile', fixed: { level }, current: { defeated: foeDown, hp: foeDown ? 0 : 3 } } },
        pp: { used: { 'warrior.heavy_slash': 'an attack on a foe', 'warrior.guard': 'a defense under attack' }, offense: { 'warrior.heavy_slash': offense }, threatened: true } });
    const weak = ppMissed(s, c, enc(3, false));
    assert.deepEqual(weak.map((m) => m.name), ['Heavy Slash'], 'a mastered technique says nothing');
    assert.match(weak[0].why, new RegExp(`foes too weak: it needs a foe of Level ${L - (c.rules.proficiency.award?.challenge?.levels_below ?? 2)} or higher`));
    assert.deepEqual(ppMissed(s, c, enc(L, true)), [], 'a real challenge won: PP, no note');
    assert.match(ppMissed(s, c, enc(L, true, false))[0].why, /did not end with its foes beaten/);
    s.pp_keys = { 'fight:enc.t:warrior.heavy_slash': true };
    assert.deepEqual(ppMissed(s, c, enc(3, false)), [], 'already booked for this fight');
});

test('GV-10: a Skill Stone or manual that cannot teach him now says why, not just a missing button', () => {
    const s = veteran();
    const fn = c.monsters.loot.special.stone_fn_by_anchor.default[0];
    const put = (id, rank, source) => applyEvent(s, { t: 'object.created', d: { object: { id, name: `${rank}-Rank ${source === 'stone' ? 'Skill Stone' : 'Manual'}`, kind: 'item', qty: 1, unit: null,
        holder: { entity: 'pc' }, marks: [], for_quests: [], source: { how: 'loot', turn: 1 },
        profile: itemProfile(c, { name: `${rank}-Rank ${source === 'stone' ? 'Skill Stone' : 'Manual'}`, kind: 'item', teaches: { source, fn, tags: source === 'stone' ? [] : ['Martial'], aspects: [] }, balance: true }) } } });
    put('obj.stone.d', 'D', 'stone');
    put('obj.stone.e', 'E', 'stone');
    const high = sourceNow(s, c, s.objects['obj.stone.d']), fit = sourceNow(s, c, s.objects['obj.stone.e']);
    assert.ok(high.refuse, 'a D stone above his E rank');
    assert.equal(fit.refuse, undefined, JSON.stringify(fit));
    assert.ok(fit.teaches);
    const row = (id) => inventoryModel(s, c).groups.flatMap((g) => g.items).find((i) => i.id === id);
    assert.match(row('obj.stone.d').hint || '', new RegExp(`Cannot learn from it now: ${high.refuse.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}`), 'until .317: the Use button was simply missing');
    assert.equal(row('obj.stone.d').useAs, null);
    assert.ok(!/Cannot learn/.test(row('obj.stone.e').hint || ''));
    assert.equal(row('obj.stone.e').useAs, 'turn');
    // a manual: what it teaches and why he cannot study it now, in the learning pane
    put('obj.manual.d', 'D', 'manual');
    put('obj.manual.e', 'E', 'manual');
    const manuals = growthModel(s, c).learning.manuals, of = (id) => manuals.find((m) => m.id === id);
    assert.match(of('obj.manual.d')?.why || '', /D-Rank/, JSON.stringify(manuals));
    assert.ok(of('obj.manual.e')?.teaches, JSON.stringify(manuals));
    assert.equal(of('obj.manual.e').why, undefined, 'one he can study keeps its Study button');
});

test('MV-19 · #help names the .317 System answers: class choice, Skill offers, travel goals and the rest targets', async () => {
    const { runCommands } = await import('../../src/commands.js');
    const { campaign } = await import('./patch8_lib.js');
    const s = (await campaign(c, { seed: 2 })).state();
    const r = runCommands(s, c, '#help');
    assert.deepEqual(r.events, [], 'help books nothing');
    const text = r.panels[0];
    for (const want of ['#class choose <n> | later | renew', '#skills accept|decline <offer>', '#goal drop <id>', '#rest until dawn / morning / noon / evening / night'])
        assert.ok(text.includes(want), want);
});
