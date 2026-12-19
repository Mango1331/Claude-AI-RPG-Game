// .318 Munition und Köcher, the surfaces: the arrow row of a bow attack (the sort a shot takes, his pick, the label of
// the draft), the shot's arrow in the fight's panel, the quiver in the inventory pane and in the hero workshop, and the
// one "Gather arrows" action of the reward plate after a fight. Engine projections only; one real Chromium run of the
// composer (as tests/ui/mv317_composer.test.js). No model call.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { loadProductContent, Game } from '../helpers.js';
import { applyEvent } from '../../src/state.js';
import { scaleCreature } from '../../src/npcgen.js';
import { playerTurn } from '../../src/engine.js';
import { nativeAction } from '../../src/v4/native_actions.js';
import { validateActionSelection } from '../../src/action_input.js';
import { damagePreview } from '../../src/combat.js';
import { turnPanel } from '../../src/display.js';
import { ammoProfile, sortOf, gainEvents, plainSort, arrowChoices, quiverView, shotText } from '../../src/v4/ammo.js';
import { inventoryModel } from '../../src/ui/model/panes.js';
import { inventoryHtml } from '../../src/ui/view/hub.js';
import { rewardModel } from '../../src/ui/stage/rewards-model.js';
import { rewardsHtml, playPlate } from '../../src/ui/stage/rewards.js';
import { atelierModel } from '../../src/ui/stage/atelier/model.js';
import { testBrowser, skip } from '../helpers/browser.js';

const c = await loadProductContent();
const PLAIN = plainSort(c);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

function ranger(plain = 10) {
    const g = new Game(c);
    g.turn('Warrior');
    g.turn('Heavy Slash and Guard');
    const s = g.state, sh = s.entities.pc.sheet;
    for (const id of ['ranger.aimed_shot', 'ranger.twin_shot']) sh.skills[id] = { ...sh.skills['warrior.heavy_slash'] };
    sh.equipment.weapon = 'starter_shortbow';
    sh.equipment.quiver = 'starter_quiver';
    sh.inventory.standard_arrow = plain;
    return s;
}
function boar(s, id, band, level = 1) {
    const profile = scaleCreature(c.anchors.get('boar'), level, 'normal', c);
    applyEvent(s, { t: 'entity.created', d: { entity: { id, kind: 'creature', name: null, descriptors: ['boar'], anchor: 'boar', species: 'boar', status: 'alive', location: s.scene.location, profile } } });
    applyEvent(s, { t: 'scene.entered', d: { id, band, cover: 'none' } });
    applyEvent(s, { t: 'scene.awareness', d: { id, level: 'aware' } });
}
function give(s, p, n) {
    for (const e of gainEvents(s, c, 'pc', sortOf(c, p), p, n, { how: 'test' })) applyEvent(s, e);
    return sortOf(c, p);
}
const quiver = (s, text) => nativeAction(s, c, text, 1);
/** 10 plain and 5 fine F arrows in his quiver, a boar at LONG, the fight begun by one plain shot. */
function inFight() {
    let s = ranger(10);
    const fine = give(s, ammoProfile(c, { rank: 'F', quality: 'fine' }), 5);
    s = quiver(s, `#quiver load ${fine}`).state;
    boar(s, 'mon.a', 'LONG', 8);
    s = playerTurn(s, c, 'I shoot the boar.', { intent: { kind: 'attack', skill: 'ranger.aimed_shot', target: 'mon.a' }, c: true }).state;
    assert.ok(s.encounter && s.encounter.current === 'pc', 'his turn in a running fight');
    return { s, fine };
}

test('Arrow row: the sorts in his quiver with count, bonus and effect; plain is pressed by default, his pick and later his choice', () => {
    const { s, fine } = inFight();
    let row = arrowChoices(s, c);
    assert.deepEqual(row.map((x) => [x.key, x.n, x.bonus, x.on]), [[PLAIN, 9, 0, true], [fine, 5, 1, false]]);
    assert.equal(row[1].name, 'fine F-Rank Arrow');
    assert.match(row[1].text, /^\+1 damage$/);
    row = arrowChoices(s, c, fine);
    assert.deepEqual(row.map((x) => x.on), [false, true], 'his pick for this attack');
    assert.deepEqual(arrowChoices(s, c, 'ammo:nothing').map((x) => x.on), [true, false], 'a pick not in the quiver falls back');
    // the preview of the picked sort is the strike's (one rule: arrowFor)
    const sel = { id: 'a', kind: 'attack', skill: 'ranger.aimed_shot', target: 'mon.a', ammo: fine };
    assert.ok(validateActionSelection(sel, s, c).ok);
    const enc = structuredClone(s.encounter);
    const plain = damagePreview(enc, c, 'mon.a', s).find((x) => x.skill === 'ranger.aimed_shot');
    const picked = damagePreview(enc, c, 'mon.a', s, { ammo: fine }).find((x) => x.skill === 'ranger.aimed_shot');
    assert.ok(picked.max > plain.max, `${picked.min}-${picked.max} over ${plain.min}-${plain.max}`);
    // shot: the panel names the arrow; the sort stays his choice for the next shot (pressed without a pick)
    const r = playerTurn(s, c, 'I shoot the boar.', { intent: { kind: 'attack', skill: 'ranger.aimed_shot', target: 'mon.a', ammo: fine }, c: true });
    assert.match(turnPanel(r.state, c), /1 × fine F-Rank Arrow \(\+1\)/);
    if (r.state.encounter?.current === 'pc') assert.equal(arrowChoices(r.state, c).find((x) => x.on)?.key, fine, 'his last choice stays active');
    assert.equal(r.state.entities.pc.sheet.quiver.active, fine);
    // out of a fight the row reads his quiver
    const calm = ranger(10);
    assert.deepEqual(arrowChoices(calm, c).map((x) => [x.key, x.n, x.on]), [[PLAIN, 10, true]]);
});

test('Shot text: plain arrows by count, a special one by name and bonus, a kept arrow said', () => {
    assert.equal(shotText({ item: PLAIN, used: 2 }), '2 arrows');
    assert.equal(shotText({ item: 'x', used: 1, name: 'superior F-Rank Frost Arrow', bonus: 2, kept: 1 }), '1 × superior F-Rank Frost Arrow (+2) · 1 kept by the quiver');
});

test('Inventory pane: the quiver with arrows at hand and in the pouch; load, unload, shoot, fill and plain as #quiver buttons; none with foes at hand', () => {
    let s = ranger(25);
    const frost = give(s, ammoProfile(c, { rank: 'F', quality: 'superior', effect: 'frost' }), 3);
    const m = inventoryModel(s, c);
    assert.equal(m.quiver.capacity, 20);
    assert.equal(m.quiver.total, 20);
    assert.deepEqual(m.quiver.rows.map((r) => [r.key, r.load, r.reserve]), [[PLAIN, 20, 5], [frost, 0, 3]]);
    assert.equal(m.quiver.fill, false, 'full: nothing to top up');
    let html = inventoryHtml(m);
    assert.match(html, /Quiver <small>20\/20 at hand · 8 in pouch<\/small>/); // U38-02 (.321)
    assert.match(html, /superior F-Rank Frost Arrow · at hand 0 · pouch 3/);
    assert.match(html, /target DEF −2/);
    assert.ok(html.includes(`data-av-quiver="unload ${PLAIN}"`));
    // U38-02 (.321): no room: Load stays visible, disabled with its reason
    assert.match(html, new RegExp(`data-av-quiver="load ${frost}"[^>]*disabled[^>]*title="from the pouch into the quiver · Quiver full"`));
    s = quiver(s, `#quiver unload ${PLAIN} 5`).state;
    html = inventoryHtml(inventoryModel(s, c));
    assert.ok(html.includes(`data-av-quiver="load ${frost}"`));
    assert.ok(html.includes('data-av-quiver="fill"'));
    s = quiver(s, `#quiver load ${frost}`).state;
    s = quiver(s, `#quiver use ${frost}`).state;
    html = inventoryHtml(inventoryModel(s, c));
    assert.match(html, /shoots by choice/);
    assert.ok(html.includes('data-av-quiver="use plain"'));
    // with a foe at hand the buttons are closed with the reason (the #quiver command refuses there too); U38-02: visible, disabled
    boar(s, 'mon.a', 'SHORT', 1);
    const foes = inventoryModel(s, c);
    assert.ok(foes.foes);
    const closed = inventoryHtml(foes);
    assert.ok(closed.includes('data-av-quiver'));
    assert.ok([...closed.matchAll(/<button[^>]*data-av-quiver[^>]*>/g)].every(([b]) => / disabled/.test(b)));
    assert.match(closed, /Not while foes are at hand\./);
    // the hero workshop reads the same model
    const a = atelierModel({ chat: [], state: s, profile: 'ranger', content: c });
    assert.deepEqual(a.quiver, quiverView(s, c));
    assert.equal(a.quiverCalm, false);
    // one with neither a quiver nor an arrow sees none
    const bare = ranger(0);
    delete bare.entities.pc.sheet.inventory.standard_arrow;
    bare.entities.pc.sheet.equipment.quiver = null;
    assert.equal(inventoryModel(bare, c).quiver, null);
});

test('Reward plate: after a won fight one "Gather arrows" for all, sent as #quiver recover; none once gathered or elsewhere', () => {
    let s = ranger(20);
    boar(s, 'mon.a', 'LONG', 1);
    let r, before, n = 0;
    while (s.encounter || n === 0) {
        before = s;
        r = playerTurn(s, c, 'I shoot the boar.', { intent: { kind: 'attack', skill: 'ranger.aimed_shot', target: 'mon.a' }, c: true });
        s = r.state;
        if (++n > 12) break;
    }
    assert.equal(s.encounter, null);
    const back = r.events.find((e) => e.t === 'ammo.recoverable');
    assert.ok(back, 'arrows to gather');
    const total = back.d.arrows.reduce((a, x) => a + x.qty, 0);
    const m = rewardModel({ before, after: s, events: r.events }, c);
    assert.equal(m.arrows.n, total);
    const html = rewardsHtml(m);
    assert.ok(html.includes('data-avr-recover'));
    assert.ok(html.includes(`Gather ${total} arrow`));
    assert.match(turnPanel(s, c), /ARROWS TO GATHER: \d+ Standard Arrow/);
    // the button sends the one command (a stub plate as tests/ui/stage_rewards.test.js)
    const sent = [];
    let recover = null;
    const host = { set innerHTML(h) { this.firstElementChild = { querySelector: (q) => q === '[data-avr-recover]' ? { addEventListener: (_, fn) => { recover = fn; } } : q === '.avr-close' ? {} : null,
        addEventListener() {}, remove() {}, classList: { contains: () => false } }; }, parentElement: null };
    playPlate(host, { content: c, motion: 'off', command: (t) => sent.push(t) }, m);
    recover();
    assert.deepEqual(sent, ['#quiver recover']);
    // gathered: the plate of a later turn has none; elsewhere none either
    const after = quiver(s, '#quiver recover').state;
    assert.equal(rewardModel({ before: s, after, events: r.events }, c)?.arrows ?? null, null);
    const moved = structuredClone(s);
    applyEvent(moved, { t: 'scene.moved', d: { at: 'loc.elsewhere' } });
    assert.equal(rewardModel({ before, after: moved, events: r.events }, c)?.arrows ?? null, null);
});

// ------------------------------------------------------------------------------------------------ the real composer
const PAGE = `<!DOCTYPE html><html><head><link rel="stylesheet" href="/style.css"></head><body><div id="chat"></div><form id="send_form"><textarea id="send_textarea"></textarea>
<div id="send_but" role="button">send</div></form><script type="module">
import { installActionComposer } from '/src/action_composer.js';
import { actionPrefix } from '/src/action_input.js';
import { loadContentPack } from '/src/content.js';
window.__install = async (chat, state) => {
    const content = await loadContentPack((name) => fetch('/content/' + name).then((r) => r.json()));
    const ctx = { chat, chatMetadata: {}, characters: [{ avatar: 'avereth.png', name: 'Avereth V4' }], characterId: 0, groupId: null,
        getCurrentChatId: () => 'ammo318', eventTypes: { GENERATION_ENDED: 'ge', GENERATION_STARTED: 'gs', GENERATION_AFTER_COMMANDS: 'ga', MESSAGE_SENT: 'ms' },
        eventSource: { on() {} } };
    window.__composer = installActionComposer({ context: () => ctx, state: () => state, content: () => content, enabled: () => true,
        settings: () => ({ enabled: true, actionTextMode: 'hud_free' }), blocked: () => null, save: async () => {}, retry: () => {}, status: () => '' });
    window.__composer.refresh();
    window.__stamp = () => actionPrefix(ctx.chat);
    return true;
};
window.__ready = true;
</script></body></html>`;

test('Composer: picking an arrow is free and keeps the attack and target; the draft carries the sort and names it', { skip }, async () => {
    const { s, fine } = inFight();
    const browser = await testBrowser();
    try {
        const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });
        const errors = [];
        page.on('pageerror', (e) => errors.push(String(e.message || e)));
        await page.route('http://avereth.test/**', (route) => {
            const rel = decodeURIComponent(new URL(route.request().url()).pathname);
            if (rel === '/page.html') return route.fulfill({ status: 200, contentType: 'text/html', body: PAGE });
            const file = path.join(ROOT, rel);
            if (!file.startsWith(ROOT) || !fs.existsSync(file)) return route.fulfill({ status: 404, body: '' });
            return route.fulfill({ status: 200, contentType: file.endsWith('.json') ? 'application/json' : file.endsWith('.css') ? 'text/css' : 'text/javascript', body: fs.readFileSync(file) });
        });
        await page.goto('http://avereth.test/page.html');
        await page.waitForFunction(() => window.__ready === true);
        await page.evaluate(([st]) => window.__install([{ is_user: false, mes: 'start', extra: {} }], st), [s]);
        const out = await page.evaluate(([fineKey]) => {
            const cm = window.__composer, key = cm.stageState().options.find((o) => o.skill === 'ranger.aimed_shot')?.key;
            const step = (input) => cm.stageChoice(input, window.__stamp());
            const r = { key };
            r.chose = step({ action: key }) && step({ target: 'mon.a' });
            r.row = cm.stageState().arrows.map((x) => [x.key, x.on]);
            r.plain = { sel: cm.selected()?.selection, label: cm.selected()?.label };
            r.picked = step({ ammo: fineKey });
            r.fine = { sel: cm.selected()?.selection, label: cm.selected()?.label, row: cm.stageState().arrows.map((x) => [x.key, x.on]) };
            r.refused = step({ ammo: 'ammo:arrow:f:none' });
            return r;
        }, [fine]);
        assert.deepEqual(errors, []);
        assert.ok(out.key && out.chose, JSON.stringify(out));
        assert.deepEqual(out.row, [[PLAIN, true], [fine, false]]);
        assert.equal(out.plain.sel.ammo, undefined, 'no pick: the engine takes the active sort');
        assert.match(out.plain.label, /Standard Arrow/);
        assert.equal(out.picked, true);
        assert.equal(out.fine.sel.ammo, fine);
        assert.equal(out.fine.sel.target, 'mon.a', 'the target stays');
        assert.match(out.fine.label, /fine F-Rank Arrow \+1/);
        assert.deepEqual(out.fine.row, [[PLAIN, false], [fine, true]]);
        assert.equal(out.refused, false, 'a sort not in his quiver is refused');
    } finally { await browser.close(); }
});
