// E10 (UI masterplan §6.9, F9): the people of the scene as cards with only what the player knows (as the HUD and #npc):
// the allowed fields and nothing else; hidden facts, attitude, an NPC's values and possessions change nothing of a card;
// the jumps are the existing actions (the party's invitation only where #party offers it; no attack offered against his
// companions); "Ansprechen" is his own draft with the one person named. Archived states: scenarios.json.gz.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { peopleModel, PERSON_FIELDS, talkDraft } from '../../src/ui/model/people.js';
import { personCardsHtml, presentHtml } from '../../src/ui/view/hub.js';
import { presentModel } from '../../src/ui/model/panes.js';
import { partyControls } from '../../src/v4/party_actions.js';
import { tradePartners } from '../../src/trade_input.js';

const content = await loadProductContent();
const SC = JSON.parse(gunzipSync(fs.readFileSync(new URL('./fixtures/scenarios.json.gz', import.meta.url)))).scenarios;
const STATES = [['market', SC.s07_kampf.chat, 25], ['bookshop', SC.s07_kampf.chat, 43], ['party on the road', SC.s09_party.chat, 41], ['stall', SC.s08_handel.chat, 55], ['fight', SC.s07_kampf.chat, 81]];

test('E10 (F9): a card has only the allowed fields; the label is the scene\'s; agreements and shared moments as #npc has them', () => {
    for (const [name, chat, n] of STATES) {
        const s = foldChat(chat, n).state;
        for (const card of peopleModel(s, content)) {
            assert.deepEqual(Object.keys(card), PERSON_FIELDS, `${name}: ${card.id}`);
            assert.ok(card.label && !/null|undefined/.test(card.label));
        }
    }
    const s = foldChat(SC.s07_kampf.chat, 25).state, ossen = peopleModel(s, content).find((x) => x.id === 'npc.ossen');
    assert.equal(ossen.party, 'follow');
    assert.match(ossen.agreements[0], /split the catacombs job/);
    assert.ok(ossen.moments.length >= 1);
});

test('E10 (F9) secrecy: hidden facts, his attitude, an NPC\'s values and possessions and anchors change nothing of the cards', () => {
    for (const [name, chat, n] of STATES) {
        const s = foldChat(chat, n).state, before = peopleModel(s, content);
        const t = structuredClone(s);
        for (const id of t.scene.present.filter((x) => x !== 'pc' && t.entities[x]?.kind === 'npc')) {
            const e = t.entities[id];
            e.attitude = 'secretly hostile'; e.disposition = -99; e.anchor = 'a hidden agenda'; e.secret = 'the real heir';
            e.sheet = { ...(e.sheet || {}), hp: 1, coin_cp: 99999, inventory: { 'dragon_egg': 1 } };
            t.facts[`f.secret.${id}`] = { id: `f.secret.${id}`, s: id, p: 'secretly', o: 'works for the cult', visibility: 'secret' };
        }
        assert.deepEqual(peopleModel(t, content), before, `${name}: the same cards`);
        assert.doesNotMatch(personCardsHtml(peopleModel(t, content)), /cult|dragon|heir|hidden agenda|secretly/);
    }
});

test('E10: the jumps are the existing actions: trade with a trade partner, invite where #party offers it, no attack on a companion, nothing in a fight but marking', () => {
    for (const [name, chat, n] of STATES) {
        const s = foldChat(chat, n).state, cards = peopleModel(s, content);
        const invites = new Set(partyControls(s, content).filter((a) => a.act === 'invite').map((a) => a.ref));
        const partners = new Set(tradePartners(s));
        for (const c of cards) {
            assert.equal(c.actions.invite, !s.encounter && !s.pending_combat?.length && c.kind === 'npc' && !c.dead && invites.has(c.id), `${name}: invite ${c.id}`);
            if (c.actions.trade) assert.ok(partners.has(c.id));
            if (c.party) assert.equal(c.actions.attack, false, `${name}: no attack offered on the companion ${c.id}`);
            if (s.encounter) assert.ok(!c.actions.trade && !c.actions.give && !c.actions.invite, `${name}: a fight leaves only marking`);
        }
        const html = personCardsHtml(cards);
        for (const c of cards.filter((x) => x.actions.talk)) assert.match(html, new RegExp(`data-av-talk="${c.id.replace(/\./g, '\\.')}"`));
    }
    // the present pane shows the cards and keeps ground and features
    const s = foldChat(SC.s07_kampf.chat, 25).state;
    assert.match(presentHtml(presentModel(s, content), peopleModel(s, content)), /Ansprechen…/);
});

test('E10: "Ansprechen" is his own words with the one person named; text he typed stays first', () => {
    assert.equal(talkDraft('Ossen', 'npc.ossen'), 'I speak to Ossen. (Target: Ossen, npc.ossen.)');
    assert.equal(talkDraft('Merchant', 'npc.npcstallholder', 'How much for the rope?'), 'How much for the rope? (Target: Merchant, npc.npcstallholder.)');
});
