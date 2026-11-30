// E3 (UI masterplan §6.4, F3): the status bar and the tabs of the hub as pure functions of the projected state. Review of
// .275: neither had a test of its own, and the lock for an attack about to begin (pending_combat) slipped through.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { deriveCharacter } from '../../src/derived.js';
import { statusModel } from '../../src/ui/model/status.js';
import { growthModel } from '../../src/ui/model/growth.js';
import { sheetModel } from '../../src/ui/model/panes.js';
import { tabStates, sheetHtml } from '../../src/ui/view/hub.js';
import { travelOptions } from '../../src/v4/travel_options.js';

const content = await loadProductContent();
const SC = JSON.parse(gunzipSync(fs.readFileSync(new URL('./fixtures/scenarios.json.gz', import.meta.url)))).scenarios;
const U20 = JSON.parse(gunzipSync(fs.readFileSync(new URL('../v4/fixtures/user20_270.json.gz', import.meta.url)))).chat;
const FIGHT = ['travel', 'quests', 'trade', 'rest'];

/** The calm market of s01_stadt at 74 with the narrator's combat.pending by the person here (no encounter yet). */
function attackAboutToBegin() {
    const chat = structuredClone(SC.s01_stadt.chat.slice(0, 74)), s = foldChat(chat).state;
    const by = s.scene.present.find((id) => id !== 'pc' && s.entities[id]?.kind === 'npc');
    chat.at(-1).extra.avereth.events.splice(-1, 0, { t: 'combat.pending', d: { by, target: 'pc' } });
    return foldChat(chat).state;
}

test('E3: the status bar is the fold: resources with their maxima, level, XP, coin, free points, the fight', () => {
    let fights = 0;
    for (const [chat, n] of [[SC.s01_stadt.chat, 74], [SC.s07_kampf.chat, 81], [SC.s10_charakter.chat, 83], [U20, 35], [U20, 53]]) {
        const s = foldChat(chat, n).state, m = statusModel(s, content), sh = s.entities.pc.sheet, dv = deriveCharacter(sh, content);
        assert.deepEqual([m.hp, m.mp, m.sta], [{ v: sh.hp, max: dv.maxHp }, { v: sh.mp, max: dv.maxMp }, { v: sh.sta, max: dv.maxSta }], `${n}`);
        assert.deepEqual([m.level, m.xp.v, m.coin_cp, m.freePoints, m.combat, m.dead], [sh.level, sh.xp, sh.coin_cp, sh.free_points || 0, !!s.encounter, false], `${n}`);
        fights += m.combat ? 1 : 0;
    }
    assert.ok(fights > 0, 'a running fight among the states');
    assert.equal(statusModel(foldChat(SC.s01_stadt.chat, 1).state, content).creation, true, 'character creation is named');
});

test('E3/F3: the tabs: open when calm; travel, contracts, trade and rest closed in a fight and when an attack is about to begin', () => {
    const calm = foldChat(SC.s01_stadt.chat, 74).state;
    const open = tabStates(calm, content, { trade: 1, travel: 3 });
    for (const k of FIGHT) assert.equal(open[k].disabled, undefined, `${k} open when calm`);
    const fight = foldChat(U20, 35).state;
    assert.ok(fight.encounter, 'U20 at 35: a running fight');
    const pending = attackAboutToBegin();
    assert.ok(pending.pending_combat.length && !pending.encounter, 'an attack about to begin, no encounter yet');
    for (const s of [fight, pending]) {
        const t = tabStates(s, content, { trade: 1, travel: 3 });
        for (const k of FIGHT) assert.equal(t[k].disabled, 'Nicht während eines Kampfes.', k);
        for (const k of ['present', 'inventory', 'sheet']) assert.equal(t[k].disabled, undefined, `${k}: readable in a fight`);
    }
});

test('E3: character creation closes every tab with its reason; a generating turn leaves them readable (busy), not closed', () => {
    const creation = tabStates(foldChat(SC.s01_stadt.chat, 1).state, content, { trade: 1 });
    for (const [k, t] of Object.entries(creation)) assert.equal(t.disabled, 'Charaktererstellung läuft.', k);
    const busy = tabStates(foldChat(SC.s01_stadt.chat, 74).state, content, { generating: true, trade: 1 });
    for (const [k, t] of Object.entries(busy)) assert.deepEqual([t.busy, t.disabled], [true, undefined], k);
});

test('E8/F3: the final answers of the Charakter pane (accept, decline, later) wait for a calm moment', () => {
    const s = foldChat(SC.s10_charakter.chat, 83).state, m = sheetModel(s, content), g = growthModel(s, content);
    assert.ok(g.calm && g.offers.some((o) => o.kind === 'class') && g.offers.some((o) => o.kind !== 'class'), 'a class offer and another offer');
    const enabled = (html, label) => [...html.matchAll(/<button\b[^>]*>([^<]*)<\/button>/g)].filter((b) => b[1].trim() === label).map((b) => !/\bdisabled\b/.test(b[0]));
    const calmHtml = sheetHtml(m, g, {}), fightHtml = sheetHtml(m, { ...g, calm: false }, {});
    for (const label of ['Annehmen…', 'Ablehnen…', 'Später', 'Wählen…']) {
        const a = enabled(calmHtml, label), b = enabled(fightHtml, label);
        assert.ok(a.length > 0 && a.every(Boolean), `${label}: offered when calm`);
        assert.ok(b.length === a.length && b.every((x) => !x), `${label}: closed outside a calm moment`);
    }
});

test('E3 (second review of .275): travel blocked for another reason is closed with that reason, not an empty pane', () => {
    const chat = structuredClone(SC.s01_stadt.chat.slice(0, 74));
    chat.at(-1).extra.avereth.events.splice(-1, 0, { t: 'resource.changed', d: { id: 'pc', resource: 'hp', value: 0 } }, { t: 'entity.status', d: { id: 'pc', status: 'dead' } });
    const s = foldChat(chat).state, blocked = travelOptions(s, content).blocked;
    assert.ok(blocked, 'a dead PC travels nowhere');
    assert.equal(tabStates(s, content, { travel: 0, travelBlocked: blocked }).travel.disabled, blocked);
    assert.equal(tabStates(foldChat(SC.s01_stadt.chat, 74).state, content, { travel: 3, travelBlocked: null }).travel.disabled, undefined);
});
