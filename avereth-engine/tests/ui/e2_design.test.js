// E2 (UI masterplan §6.3): the small fixes it takes along (the party's "null" label, the trade panel's partner order)
// and the design blocks (escaped, accessible, no state of their own).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { partyControls } from '../../src/v4/party_actions.js';
import { sceneHandle } from '../../src/v4/scene_handles.js';
import { tradePartners, tradePartnerOrder } from '../../src/trade_input.js';
import { optionCard, meter, chip, confirmRow, card, esc } from '../../src/ui/view/components.js';

const content = await loadProductContent();
const SC = JSON.parse(gunzipSync(fs.readFileSync(new URL('./fixtures/scenarios.json.gz', import.meta.url)))).scenarios;

test('E2: the party controls name a person he has no name for by the scene label, never "null"', () => {
    let invites = 0;
    for (const [id, sc] of Object.entries(SC)) {
        const s = foldChat(sc.chat).state;
        for (const a of partyControls(s, content)) {
            assert.doesNotMatch(a.label, /\bnull\b|\bundefined\b/, `${id}: ${a.label}`);
            if (a.act === 'invite') { invites++; assert.equal(a.label, `Einladen · ${sceneHandle(s, content, a.ref)}`); }
        }
    }
    assert.ok(invites > 0, 'some scenario offers an invitation');
    // a person he has no name for: the old label was "Einladen · null" (review of .275: the state checked before had
    // nobody present, so this part never ran)
    const s = foldChat(SC.s02_gildenbrett.chat).state, copy = structuredClone(s);
    const named = s.scene.present.filter((id) => id !== 'pc' && s.entities[id]?.kind === 'npc' && s.entities[id].name);
    assert.ok(named.length, 'a named person present');
    for (const id of named) copy.entities[id].name = null;
    const labels = partyControls(copy, content).map((a) => a.label);
    assert.ok(labels.some((l) => l.startsWith('Einladen · ')), 'an invitation offered');
    for (const l of labels) assert.doesNotMatch(l, /\bnull\b|\bundefined\b/);
});

test('E2: the trade panel offers a trader first and the companions last (the first is preselected)', () => {
    const s = foldChat(SC.s08_handel.chat).state;
    const ids = tradePartners(s);
    assert.ok(ids.includes('npc.ossen'), 'the companion is present');
    const order = tradePartnerOrder(s);
    assert.deepEqual([...order].sort(), [...ids].sort(), 'the same people, only another order');
    assert.notEqual(order[0], 'npc.ossen', 'the companion is not preselected');
    assert.equal(order.at(-1), 'npc.ossen', 'companions last');
});

test('E2 blocks: escaped, closed actions with a visible reason, meters with number and role', () => {
    const c = optionCard({ title: '<b>X</b>', sub: 'a & b', tags: ['gehört'], disabled: 'versperrt: Tür', data: { 'avereth-travel': 'k"1' } });
    assert.match(c, /&lt;b&gt;X&lt;\/b&gt;/);
    assert.match(c, /disabled/);
    assert.match(c, /Gesperrt: versperrt: Tür/);
    assert.match(c, /data-avereth-travel="k&quot;1"/);
    assert.match(c, /av-tag-gehört/);
    const m = meter('hp', 41, 80);
    assert.match(m, /role="meter"/);
    assert.match(m, /aria-valuenow="41"/);
    assert.match(m, /aria-valuemax="80"/);
    assert.match(m, />41<small>\/80<\/small>/, 'the number, not only the colour');
    assert.match(chip('HP −12', 'bad'), /av-chip-bad/);
    assert.match(confirmRow('Wirklich aufgeben?'), /role="group"/);
    assert.match(card({ title: 'T', meta: 'M' }), /av-card-title">T</);
    assert.equal(esc(`<"'&>`), '&lt;&quot;&#39;&amp;&gt;');
});
