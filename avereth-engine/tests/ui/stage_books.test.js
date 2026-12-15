import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { hash32 } from '../../src/util.js';
import { pointPreview, runCommands } from '../../src/commands.js';
import { applyEvent } from '../../src/state.js';
import { deriveCharacter } from '../../src/derived.js';
import { storyPages, journal, personIndex } from '../../src/ui/stage/books-model.js';
import { heroBook } from '../../src/ui/stage/books-hero.js';
import { growthModel } from '../../src/ui/model/growth.js';

const content = await loadProductContent();
const SC = JSON.parse(gunzipSync(fs.readFileSync(new URL('./fixtures/scenarios.json.gz', import.meta.url)))).scenarios;
const mage = () => foldChat(SC.s10_charakter.chat, 83).state;

test('One explicit allocation click submits the preview, including a partial distribution', () => {
    const s = mage(), picks = {}, calls = [];
    let submit;
    const render = () => heroBook({
        s, c: content, pc: { name: 'Alaric' }, model: { growth: growthModel(s, content) },
        ui: { tab: 'stats', picks }, preview: () => pointPreview(s, content, picks),
        act: (label, run, style, disabled) => { submit = { run, disabled }; return label; },
        command: text => calls.push(text), ask: () => assert.fail('Unexpected second confirmation'),
        tabs: () => '', button: () => '', title: (_, title) => title, note: text => text, split: (_, right) => right,
    });
    render();
    assert.ok(submit.disabled);
    picks.VIT = 1;
    picks.INT = 2;
    const html = render();
    assert.match(html, /7 von 10 frei/);
    assert.match(html, /VIT \+1 · INT \+2/);
    assert.match(html, /Punkte verteilen/);
    assert.doesNotMatch(html, /Verteilung prüfen/);
    assert.deepEqual(calls, []);
    assert.ok(!submit.disabled);
    submit.run();
    assert.deepEqual(calls, ['#assign VIT 1 INT 2']);
    s.entities.pc.sheet.free_points = 2;
    assert.match(render(), /Zu viele Punkte/);
    assert.ok(submit.disabled);
});

test('Attribute preview: one command, identical derived values, no state writes', () => {
    const s = mage(), copy = structuredClone(s);
    const preview = pointPreview(s, content, { INT: 3, VIT: 2, AGI: 1 });
    assert.equal(preview.command, '#assign VIT 2 AGI 1 INT 3');
    assert.equal(preview.left, 4);
    assert.deepEqual(s, copy);
    for (const e of runCommands(copy, content, preview.command).events) applyEvent(copy, e);
    assert.deepEqual(preview.after, deriveCharacter(copy.entities.pc.sheet, content));
    assert.deepEqual(preview.before, deriveCharacter(s.entities.pc.sheet, content));
    assert.ok(preview.after.maxHp > preview.before.maxHp);
    assert.ok(preview.after.maxMp > preview.before.maxMp);
    assert.equal(copy.entities.pc.sheet.hp, s.entities.pc.sheet.hp);
    assert.equal(copy.entities.pc.sheet.mp, s.entities.pc.sheet.mp);
});

test('No commit with zero or excess points, in a fight, at pending combat or after death', () => {
    const s = mage();
    for (const picks of [{}, { INT: 0 }, { VIT: 5, INT: 6 }, { INT: -1 }, { OTHER: 2 }]) {
        const p = pointPreview(s, content, picks);
        assert.equal(p.command, null);
        assert.deepEqual(p.after, p.before);
    }
    const fight = foldChat(SC.s07_kampf.chat).state;
    assert.ok(fight.encounter);
    fight.entities.pc.sheet.free_points = 10;
    assert.equal(pointPreview(fight, content, { INT: 1 }).command, null);
    s.pending_combat = ['foe'];
    assert.equal(pointPreview(s, content, { INT: 1 }).command, null);
    s.pending_combat = [];
    s.entities.pc.status = 'dead';
    assert.equal(pointPreview(s, content, { INT: 1 }).command, null);
});

test('Chronicle includes the current played answer only, never raw metadata or inactive copies', () => {
    const chat = SC.s10_charakter.chat.slice(0, 83);
    assert.equal(storyPages(chat)[0].text, chat.at(-1).mes);
    const a = { mes: 'Remember this', extra: { avereth: { narration: { context: 'secret' }, text_hash: hash32('Remember this') } } };
    const pair = [a, { ...a, is_user: true }, { ...a, is_system: true }, { ...a, avereth_inactive: true },
        { ...a, avereth_unplayed: true }, { ...a, mes: 'Different swipe' },
        { ...a, extra: { avereth: { ...a.extra.avereth, system_answer: true } } }];
    assert.deepEqual(storyPages(pair), [{ number: 1, text: a.mes }]);
});

test('A hidden stranger and an undisclosed occupation do not change the person index or journal', () => {
    const s = foldChat(SC.s08_handel.chat).state;
    const project = () => { const entries = journal(s, content); return [entries, personIndex(s, content, entries)]; };
    const before = project(), id = 'npc.probe';
    s.scene.present.push(id);
    s.scene.concealed.push(id);
    s.entities[id] = { id, kind: 'npc', name: 'ZZSecret', known_name: '', status: 'alive' };
    s.facts.hidden = { id: 'hidden', s: id, p: 'occupation', o: 'ZZSecret job', visibility: 'private' };
    assert.deepEqual(project(), before);
    s.scene.concealed = [];
    assert.doesNotMatch(JSON.stringify(project()), /ZZSecret/);
});

test('Journal displays a belief without disclosing its truth or source', () => {
    const s = mage();
    s.claims.rumour = { s: 'pc', p: 'believes', o: 'a rumour', truth: 'false' };
    s.knowledge.pc.rumour = { stance: 'believes', source: 'ZZSecret' };
    const a = journal(s, content);
    assert.equal(a[0].stance, 'Vermutung');
    assert.ok(a[0].text.includes('a rumour'));
    assert.doesNotMatch(JSON.stringify(a), /ZZSecret/);
    s.claims.rumour.truth = 'true';
    assert.deepEqual(journal(s, content), a);
});
