// User29 AP3 (Fachplan §6 P14–P16, E4/E5): STA 50 %/h at rest and sleep; STA 10 %/h of booked travel time with its own
// carried fraction beside MP's (folded on the sheet); an offered Passive answered by "#passives accept|decline" (and the
// HUD's buttons, which send that command) through the story's own handlers, without a model call, time or PULSE.
import test from 'node:test';
import assert from 'node:assert/strict';
import { campaign, say, inject, lastUser } from './patch8_lib.js';
import { loadProductContent } from '../helpers.js';
import { travelManaEvent, recoveryEvents } from '../../src/v4/commands.js';
import { travelRegenEvent, travelTimeEvents } from '../../src/v4/arrival.js';
import { applyEvent } from '../../src/state.js';
import { deriveCharacter, fullMana } from '../../src/derived.js';
import { foldChat, rec } from '../../src/host.js';
import { runCommands } from '../../src/commands.js';
import { definePassive, gainPassive } from '../../src/passives.js';
import { engineEvidence, passiveOffers } from '../../src/v4/passive_growth.js';
import { passiveAnswer } from '../../src/v4/native_actions.js';
import { validateState } from '../../src/validate.js';

const content = await loadProductContent();
const ACT = (kind, more = {}) => ({ type: 'activity', kind, what: null, minutes: null, until: null, learn: null, teacher: null, tags: null, aspects: null, material: null, ...more });

// ------------------------------------------------------------------------------------------------ P14
test('P14: rest gives 50 % of the STA maximum per hour (HP 10 %, MP 15 % unchanged), capped at the maximum', async () => {
    assert.deepEqual(content.rules.recovery.per_hour_pct, { hp: 10, mp: 15, sta: 50 });
    const g = await campaign(content);
    const s = structuredClone(g.state());
    const sh = s.entities.pc.sheet;
    const dv = deriveCharacter(sh, content);
    Object.assign(sh, { hp: 0, mp: 0, sta: 0 });
    const gains = (min) => Object.fromEntries(recoveryEvents(s, content, min, 'rest').events.map((e) => [e.d.resource, e.d.value]));
    assert.deepEqual(gains(60), { hp: Math.floor(dv.maxHp * 10 / 100), mp: Math.floor(dv.maxMp * 15 / 100), sta: Math.floor(dv.maxSta * 50 / 100) });
    assert.equal(gains(30).sta, Math.floor(dv.maxSta * 50 * 30 / 6000));
    assert.equal(gains(180).sta, dv.maxSta, 'never above the maximum');
    sh.sta = dv.maxSta - 3;
    assert.equal(gains(60).sta, dv.maxSta);
});

// ------------------------------------------------------------------------------------------------ P15
function travelled(base, parts, who = 'pc') {
    let s = structuredClone(base);
    for (const n of parts) {
        for (const e of travelTimeEvents(s, content, n, [who])) applyEvent(s, JSON.parse(JSON.stringify(e)));
        s = JSON.parse(JSON.stringify(s)); // a save and reload between the stretches
    }
    return s;
}

test('P15: three hours of booked travel give STA +30 % and MP +15 % of their maxima, no HP; split stretches add up through the carried fraction', async () => {
    const g = await campaign(content);
    const base = g.state();
    const pc = base.entities.pc.sheet;
    Object.assign(pc.stats, { INT: 30, WIL: 4 });
    Object.assign(pc, { mp: 0, sta: 0, hp: 5 });
    const dv = deriveCharacter(pc, content);
    const once = travelled(base, [180]).entities.pc.sheet;
    assert.equal(once.sta, Math.floor(dv.maxSta * 10 * 180 / 6000));
    assert.equal(once.mp, Math.floor(dv.maxMp * 5 * 180 / 6000));
    assert.equal(once.hp, 5, 'no HP on the road');
    for (const parts of [Array(180).fill(1), [7, 13, 40, 120], [59, 61, 60]]) {
        const split = travelled(base, parts).entities.pc.sheet;
        assert.deepEqual([split.sta, split.mp, split.travel_sta_fraction, split.travel_mp_fraction], [once.sta, once.mp, once.travel_sta_fraction, once.travel_mp_fraction], parts.join('+'));
    }
    // MP's own event, parameter and fraction are unchanged
    assert.equal(content.rules.recovery.travel_mp_pct, 5);
    assert.equal(content.rules.recovery.travel_sta_pct, 10);
    assert.equal(travelManaEvent(base, content, 60, 'pc').d.resource, 'mp');
    assert.equal(travelRegenEvent(base, content, 60, 'pc', 'sta').d.resource, 'sta');
});

test('P15: the STA fraction is folded on the sheet and ends when the pool is full, by travel or by another recovery', async () => {
    const g = await campaign(content);
    const base = g.state();
    const pc = base.entities.pc.sheet;
    const dv = deriveCharacter(pc, content);
    pc.sta = 0;
    const one = travelled(base, [1]).entities.pc.sheet;
    assert.ok(one.travel_sta_fraction > 0, 'a minute of travel leaves a fraction');
    // full by travel: no fraction kept
    pc.sta = dv.maxSta - 1;
    const full = travelled(base, [600]).entities.pc.sheet;
    assert.equal(full.sta, dv.maxSta);
    assert.equal(full.travel_sta_fraction, undefined);
    // full by rest: the fraction is dropped in the same booking (fullMana for STA)
    const s = structuredClone(base);
    s.entities.pc.sheet = structuredClone(one);
    s.entities.pc.sheet.sta = dv.maxSta - 1;
    const ev = recoveryEvents(s, content, 60, 'rest').events.find((e) => e.d.resource === 'sta');
    assert.equal(ev.d.full, true);
    applyEvent(s, ev);
    assert.equal(s.entities.pc.sheet.travel_sta_fraction, undefined);
    assert.deepEqual(fullMana({ travel_sta_fraction: 10 }, 'sta', 5, 99, 5), { full: true });
    assert.deepEqual(fullMana({ travel_sta_fraction: 10 }, 'sta', 4, 99, 5), {});
    assert.deepEqual(fullMana({ travel_mp_fraction: 10 }, 'sta', 5, 5, 5), {}, 'the MP fraction is not the STA fraction');
});

test('P15: only booked travel minutes count; a companion on the road recovers by the same rule; rest books no travel fraction', async () => {
    const g = await campaign(content);
    const s = structuredClone(g.state());
    Object.assign(s.entities.pc.sheet, { sta: 0, mp: 0 });
    const evs = travelTimeEvents(s, content, 60, ['pc']);
    assert.deepEqual(evs.map((e) => [e.t, e.d.resource ?? e.d.why]), [['time.advanced', 'travel'], ['resource.changed', 'mp'], ['resource.changed', 'sta']]);
    assert.deepEqual(travelTimeEvents(s, content, 0, ['pc']), [], 'no minutes, nothing');
    // rest and sleep book their own recovery without a travel fraction (no double regeneration of the same minutes)
    for (const e of recoveryEvents(s, content, 60, 'rest').events) assert.equal(e.d.fraction, undefined);
});

// ------------------------------------------------------------------------------------------------ P16
const ORIGIN = { kind: 'training', note: 'a test precondition' };
const P = (id, name, effects, quality) => ({ id, name, description: 'A test Passive.', origin: ORIGIN, rank: 'F', scope: 'always', effects, ...(quality ? { quality } : {}) });
async function hero() {
    const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    const base = g.llm;
    g.llm = async (q) => (q.purpose.startsWith('forge') ? 'not json' : base(q));
    return g;
}
async function offered(g, key, effects) {
    const r = engineEvidence(g.state(), content, { key, quality: 'legendary', why: 'an engine fixture of User29 P16', effects });
    assert.deepEqual(r.errors, [], key);
    inject(g, r.events);
    await say(g, '*i rest for ten minutes*', ACT('rest', { minutes: 10, quote: 'i rest for ten minutes' }));
    await g.reply('He rests.', { expected: {}, deltas: [] });
    return passiveOffers(g.state()).find((d) => d.evidence === `engine:${key}`) || null;
}
/** The model is not asked: every request is counted and refused. */
function noModel(g) {
    const calls = [];
    g.llm = async (q) => { calls.push(q.purpose); throw Error(`unexpected model call ${q.purpose}`); };
    return calls;
}

test('P16: "#passives accept <offer>" books the offered Passive at once, through the handler, with no model call, no time and no PULSE', async () => {
    const g = await hero();
    const offer = await offered(g, 'u29.p16_a', [{ kind: 'stat_bonus', stat: 'DEF', value: 4 }]);
    assert.ok(offer);
    const clock = g.state().clock.minute;
    const calls = noModel(g);
    const r = await say(g, `#passives accept ${offer.id}`);
    assert.equal(r.action, 'panels');
    assert.deepEqual(calls, []);
    const panel = g.chat.at(-1).mes;
    assert.match(panel, /^\[SYSTEM \/\/ PASSIVE\]/);
    // User29 P30 (AP5): the panel speaks to the player; the narrator's line stays in the record
    assert.match(panel, /Neue Passive: .+ · Passiv-Plätze 1\/\d/);
    assert.doesNotMatch(panel, /NEW PASSIVE|Show the change|settling in him/);
    assert.match(lastUser(g).events.findLast((e) => e.t === 'outcome.recorded').d.outcome.actions[0], /NEW PASSIVE — .*Show the change settling in him/);
    assert.equal(g.state().clock.minute, clock, 'no time passes');
    const types = lastUser(g).events.map((e) => e.t);
    assert.ok(!types.includes('pulse.rolled'), 'no PULSE');
    assert.ok(types.includes('passive.gained'));
    assert.deepEqual(passiveOffers(g.state()), []);
    assert.equal(Object.keys(g.state().entities.pc.sheet.passives).length, 1);
    assert.deepEqual(validateState(g.state(), content), []);
    // fold: the booking is the message's; without the message nothing is booked (revision by deleting it)
    assert.deepEqual(foldChat(structuredClone(g.chat)).state.entities.pc.sheet.passives, g.state().entities.pc.sheet.passives);
    const withoutIt = structuredClone(g.chat).slice(0, -2);
    assert.equal(passiveOffers(foldChat(withoutIt).state).length, 1, 'deleting the command message takes the acceptance back');
});

test('P16: the offer by its number, by its name, or alone without one; "decline" lets it pass for good', async () => {
    const g = await hero();
    const a = await offered(g, 'u29.p16_b', [{ kind: 'stat_bonus', stat: 'MDEF', value: 4 }]);
    const b = await offered(g, 'u29.p16_c', [{ kind: 'stat_bonus', stat: 'ATK', value: 4 }]);
    assert.equal(passiveOffers(g.state()).length, 2);
    noModel(g);
    // two offers: a bare accept names them, nothing changes
    await say(g, '#passives accept');
    assert.match(g.chat.at(-1).mes, /Which Passive\? Name one: 1\. .+; 2\. /);
    assert.equal(passiveOffers(g.state()).length, 2);
    // decline by number
    const n = passiveOffers(g.state()).findIndex((d) => d.id === b.id) + 1;
    await say(g, `#passives decline ${n}`);
    assert.match(g.chat.at(-1).mes, /Abgelehnt: .+ · diese Entwicklung kommt nicht wieder/);
    assert.deepEqual(passiveOffers(g.state()).map((d) => d.id), [a.id]);
    // the one left: by its name
    await say(g, `#passives accept ${a.passive.name}`);
    assert.match(g.chat.at(-1).mes, /Neue Passive: /);
    assert.deepEqual(passiveOffers(g.state()), []);
    // nothing offered any more
    await say(g, '#passives accept');
    assert.match(g.chat.at(-1).mes, /No Passive is offered to him now/);
});

test('P16: all slots held — accept without "replace" is refused; with it the named Passive is given up; a wrong offer or a Skill is not answered here', async () => {
    const g = await hero();
    for (const def of [P('dyn.passive_alpha_calm', 'Alpha Calm', [{ kind: 'stat_bonus', stat: 'DEF', value: 1 }]), P('dyn.passive_beta_calm', 'Beta Calm', [{ kind: 'stat_bonus', stat: 'MDEF', value: 1 }]),
        P('dyn.passive_gamma_calm', 'Gamma Calm', [{ kind: 'stat_bonus', stat: 'ATK', value: 1 }]), P('dyn.passive_delta_calm', 'Delta Calm', [{ kind: 'stat_bonus', stat: 'MATK', value: 1 }])]) {
        const d = definePassive(g.state(), content, def);
        assert.deepEqual(d.errors, [], def.id);
        inject(g, d.events);
        const gain = gainPassive(g.state(), content, 'pc', def.id, 'test');
        assert.deepEqual(gain.errors, [], def.id);
        inject(g, gain.events);
    }
    const offer = await offered(g, 'u29.p16_d', [{ kind: 'stat_bonus', stat: 'DEF', value: 6 }]);
    noModel(g);
    await say(g, `#passives accept ${offer.id}`);
    assert.match(g.chat.at(-1).mes, /NO NEW PASSIVE — all 4 Passive slots are held/);
    assert.equal(passiveOffers(g.state()).length, 1);
    await say(g, `#passives decline ${offer.id} replace dyn.passive_alpha_calm`);
    assert.match(g.chat.at(-1).mes, /Decline names only the offer/);
    await say(g, `#passives accept nonsense`);
    assert.match(g.chat.at(-1).mes, /No offered Passive "nonsense"/);
    await say(g, `#passives accept ${offer.id} replace dyn.passive_alpha_calm`);
    assert.match(g.chat.at(-1).mes, /Alpha Calm aufgegeben, seine Wirkung endet/);
    const held = Object.keys(g.state().entities.pc.sheet.passives);
    assert.ok(!held.includes('dyn.passive_alpha_calm') && held.length === 4);
    // a Skill offer id is not a Passive offer: passiveAnswer only knows Passive offers
    const s = structuredClone(g.state());
    s.decisions = [{ id: 'dec.skill_x', kind: 'skill', skill: { name: 'X' } }];
    assert.match(passiveAnswer(s, 'accept dec.skill_x').refuse, /No Passive is offered/);
});

test('P16: refused in a fight (nothing booked); the list without an answer word is unchanged; in a fight the list says how to answer', async () => {
    const g = await hero();
    const offer = await offered(g, 'u29.p16_e', [{ kind: 'stat_bonus', stat: 'DEF', value: 4 }]);
    const s = structuredClone(g.state());
    assert.equal(passiveAnswer(s, ''), null, '#passives alone is the list');
    assert.equal(passiveAnswer(s, 'accepts'), null);
    const plain = runCommands(s, content, '#passives').panels.join('\n');
    assert.match(plain, /POSSIBLE PASSIVE/);
    assert.doesNotMatch(plain, /NOTHING BOOKED/);
    assert.match(runCommands(s, content, '#passives accept').panels.join('\n'), /NOTHING BOOKED — this list only shows them\. Outside a fight, answer an offered Passive with #passives accept <offer>/);
    // pending combat: the native action refuses before anything is booked
    const { nativeAction } = await import('../../src/v4/native_actions.js');
    const fight = structuredClone(g.state());
    fight.pending_combat = ['x'];
    const r = nativeAction(fight, content, `#passives accept ${offer.id}`, rec(g.chat.at(-1)) || {});
    assert.match(r.command.panels[0], /^\[SYSTEM \/\/ PASSIVE\]\nFinish the current encounter/);
    assert.deepEqual(r.events, []);
});
