// U38-04 (.321): practising a Skill he knows runs mechanically like a rest. The original (U38 i81): the HUD's
// "Learn Evasive Step (1 hour)" booked 60 minutes and +15 PP right, then a narration of 20 s followed; PULSE never
// looked at it (pulseBegin kept every learning step quiet, GV-04). Now #practice (the stage's Practice button): a panel
// unless the turn's window opens, the same time and PULSE frames as #rest (a sheltered room calm, the open verge can cut
// it short), PP only by the existing day rule for the minutes he practised. A lesson, a manual and a mixed message stay
// as they were. No model call.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { loadProductContent } from '../helpers.js';
import { nativeAction } from '../../src/v4/native_actions.js';
import { pulseBegin, selfPractice } from '../../src/v4/pulse.js';
import { u38At, U38 } from './u38_lib.js';

const c = await loadProductContent();
const minutes = (events) => events.filter((e) => e.t === 'time.advanced').reduce((a, e) => a + e.d.minutes, 0);
const pp = (events) => events.filter((e) => e.t === 'skill.progress').reduce((a, e) => a + e.d.gained, 0);
async function withForce(force, fn) {
    const was = c.rules.pulse.force;
    c.rules.pulse.force = force;
    try { return await fn(); } finally { c.rules.pulse.force = was; }
}

test('U38-04 original i81: #practice books what the HUD lesson booked (60 min, +15 PP), as a panel without a narrated turn', () => {
    const s = u38At(80);
    const recorded = U38[81].extra.avereth;
    assert.deepEqual(recorded.ir.acts[0], { ...recorded.ir.acts[0], kind: 'train', learn: 'rogue.evasive_step', minutes: 60 });
    assert.equal(recorded.command ?? null, null, 'the original: no panel, the narrator was called');
    const r = nativeAction(s, c, '#practice Evasive Step 1h', 81);
    assert.equal(minutes(r.events), 60);
    assert.equal(pp(r.events), pp(recorded.events), 'the same PP as the original');
    assert.equal(pp(r.events), 15);
    assert.equal(r.command.llm, null, 'a System panel: no narration');
    assert.match(r.command.panels[0], /^\[SYSTEM \/\/ PRACTICE\]\nPractice · Evasive Step 60 minutes · now Day 1, 16:12 · \+15 PP$/);
    // by its id too; a Skill he does not know, no duration: the usage, nothing booked
    assert.equal(pp(nativeAction(s, c, '#practice rogue.evasive_step 60', 81).events), 15);
    for (const bad of ['#practice Fireball 1h', '#practice Evasive Step', '#practice Evasive Step 25h']) {
        const n = nativeAction(s, c, bad, 81);
        assert.deepEqual(n.events, [], bad);
        assert.match(n.command.panels[0], /Use #practice <Skill he knows>/);
    }
});

test('U38-04: the same frames as a rest – in the Guild hall a window stays calm, on the open verge it cuts the practice short; PP only for the minutes done', async () => {
    const hall = u38At(80);
    const calm = await withForce({ open: true, kind: 'trouble' }, () => nativeAction(hall, c, '#practice Evasive Step 1h', 81));
    assert.equal(minutes(calm.events), 60, 'safe: the practice runs in full');
    assert.equal(pp(calm.events), 15);
    // out on the open verge of the town
    const out = structuredClone(hall);
    out.scene.at = 'loc.ashbridge.verge';
    assert.ok(out.places['loc.ashbridge.verge'].tags.includes('open'));
    const cut = await withForce({ open: true, kind: 'trouble' }, () => nativeAction(out, c, '#practice Evasive Step 2h', 81));
    const pulse = cut.events.find((e) => e.t === 'pulse.rolled')?.d;
    assert.ok(pulse?.open, 'the window opened');
    assert.ok(pulse.interrupt, JSON.stringify(pulse));
    const done = minutes(cut.events);
    assert.equal(done, pulse.interrupt.after_min);
    assert.ok(done < 120);
    const session = cut.events.filter((e) => e.t === 'growth.session').reduce((a, e) => a + e.d.parts.reduce((b, p) => b + p.minutes, 0), 0);
    assert.equal(session, done, 'the session holds only the minutes he practised');
    assert.equal(pp(cut.events), done >= 60 ? 15 : 0, 'PP by the day rule for those minutes');
    assert.equal(cut.command ?? null, null, 'an open window is narrated (as #rest)');
    // a window that opens without cutting it (no forced kind): untouched; and the day limit: a second hour that day, no PP
    const again = nativeAction(calm.state, c, '#practice Evasive Step 1h', 82);
    assert.equal(minutes(again.events), 60);
    assert.equal(pp(again.events), 0, 'once a day (rules.growth.train_pp)');
});

test('U38-04: only his own practice of a known Skill is a pause; a lesson, a manual, a new technique and a mixed message stay as before (GV-04)', () => {
    const s = u38At(80);
    const train = (more) => ({ type: 'activity', kind: 'train', learn: 'rogue.evasive_step', minutes: 60, ...more });
    assert.equal(selfPractice(s, train()), true);
    assert.equal(selfPractice(s, train({ teacher: 'npc.someone' })), false);
    assert.equal(selfPractice(s, train({ material: 'obj.manual' })), false);
    assert.equal(selfPractice(s, train({ learn: 'shot' })), false, 'a new technique');
    assert.equal(selfPractice(s, { type: 'activity', kind: 'study', learn: 'rogue.evasive_step', minutes: 60 }), true);
    const quiet = (cmds) => pulseBegin(s, c, cmds, { c: true })?.reason;
    assert.equal(quiet([train({ teacher: 'npc.someone' })]), 'learning');
    assert.equal(quiet([{ type: 'activity', kind: 'study', material: 'obj.manual', minutes: 60 }]), 'learning');
    assert.notEqual(quiet([train()]), 'learning', 'his own practice is exposed like a rest');
    assert.notEqual(quiet([train({ teacher: 'npc.someone' }), { type: 'activity', kind: 'rest', minutes: 60 }]), 'learning', 'GV-04: a rest beside a lesson stays exposed');
});

test('U38-04: the stage\'s Practice button sends #practice for a Skill he knows; goals, manuals and teachers stay the typed turn', () => {
    const composer = fs.readFileSync(new URL('../../src/action_composer.js', import.meta.url), 'utf8');
    assert.match(composer, /selection\.kind==='train' && !selection\.teacher && state\(\)\?\.entities\?\.pc\?\.sheet\?\.skills\?\.\[selection\.learn\]\s*\?\s*sendSystem\(`#practice \$\{selection\.learn\}/);
    const help = fs.readFileSync(new URL('../../src/commands.js', import.meta.url), 'utf8');
    assert.match(help, /#practice <Skill> <minutes>/);
});

test('Study without a source shares the real practice clock, interruption and daily cap', async () => {
    const {playerTurnV4} = await import('../../src/v4/turn.js');
    const s = u38At(80);
    const study = state => playerTurnV4(state,c,'Study Evasive Step for one hour',{c:true,
        commands:[{seq:1,type:'activity',kind:'study',learn:'rogue.evasive_step',minutes:60}]});
    await withForce({open:true,kind:'trouble'}, () => {
        const first=study(s);
        assert.equal(minutes(first.events),60);
        assert.equal(pp(first.events),15);
        assert.equal(pp(study(first.state).events),0);
        s.scene.at='loc.ashbridge.verge';
        const out=study(s);
        const cut=out.events.find(e=>e.t==='pulse.rolled')?.d.interrupt;
        assert.ok(cut && cut.after_min<60);
        assert.equal(minutes(out.events),cut.after_min);
        assert.equal(pp(out.events),0);
    });
});
