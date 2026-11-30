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
import { partyControls, partyControl, tacticOptions } from '../../src/v4/party_actions.js';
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
    // review of .275: the real stores the engine reads, not only fields nobody reads: the attitude relation
    // (rel.<id>.attitude.pc, read by sideOf), objects the person holds, the anchor facts (voice, manner, interest, agenda),
    // a secret fact, a memory and a thread of the person alone; both extremes of the attitude
    for (const value of [90, -90]) {
        for (const [name, chat, n] of STATES) {
            const s = foldChat(chat, n).state, before = peopleModel(s, content);
            const t = structuredClone(s);
            for (const id of t.scene.present.filter((x) => x !== 'pc' && t.entities[x]?.kind === 'npc')) {
                const e = t.entities[id];
                e.attitude = 'zzhostile'; e.disposition = -99; e.anchor = 'zzagenda'; e.secret = 'zzheir';
                e.sheet = { ...(e.sheet || {}), hp: 1, coin_cp: 99999, inventory: { zzdragon_egg: 1 } };
                t.relations[`rel.${id}.attitude.pc`] = { id: `rel.${id}.attitude.pc`, a: id, b: 'pc', kind: 'attitude', value, history: [] };
                t.objects[`obj.secret.${id}`] = { id: `obj.secret.${id}`, name: 'zzdragon egg', kind: 'item', qty: 1, holder: { entity: id } };
                for (const [p, o] of [['voice', 'zzcrow voice'], ['manner', 'zzcoin counting'], ['interest', 'zzbells'], ['agenda', 'zzcult plan']])
                    t.facts[`f.anchor.${p}.${id}`] = { id: `f.anchor.${p}.${id}`, s: id, p, o, visibility: 'secret', since: { turn: 1, minute: 0 } };
                t.facts[`f.secret.${id}`] = { id: `f.secret.${id}`, s: id, p: 'secretly', o: 'zzcult work', visibility: 'secret' };
                t.memories.push({ id: `m.secret.${id}`, turn: 1, minute: 0, text: 'zzledger buried', who: [id], witnesses: [id], seen: [id], place: null });
                // agreements of the person with someone else, newer than any with Alaric (the card shows only those with him,
                // at most two, the newest first)
                for (const kind of ['promise', 'debt'])
                    t.threads[`thread.${kind}.${id}`] = { id: `thread.${kind}.${id}`, text: `zz${kind} to another`, kind, status: 'open', who: [id, 'npc.other'], since: { turn: 99, minute: 0 }, updated: { turn: 99, minute: 0 } };
            }
            assert.deepEqual(peopleModel(t, content), before, `${name} (${value}): the same cards`);
            const html = personCardsHtml(peopleModel(t, content)) + presentHtml(presentModel(t, content));
            assert.doesNotMatch(html, /zz/, `${name} (${value}): no secret marker`);
        }
    }
});

test('E10: the jumps are the existing actions: trade with a trade partner, invite where #party offers it, no attack on a companion, nothing in a running fight (F3)', () => {
    for (const [name, chat, n] of STATES) {
        const s = foldChat(chat, n).state, cards = peopleModel(s, content);
        const invites = new Set(partyControls(s, content).filter((a) => a.act === 'invite').map((a) => a.ref));
        const partners = new Set(tradePartners(s));
        for (const c of cards) {
            assert.equal(c.actions.invite, !s.encounter && !s.pending_combat?.length && c.kind === 'npc' && !c.dead && invites.has(c.id), `${name}: invite ${c.id}`);
            if (c.actions.trade) assert.ok(partners.has(c.id));
            if (c.party) assert.equal(c.actions.attack, false, `${name}: no attack offered on the companion ${c.id}`);
            // review of .275 (F3): in a running fight the fight's own controls choose the target; the card offers nothing
            if (s.encounter) assert.ok(!c.actions.trade && !c.actions.give && !c.actions.invite && !c.actions.attack, `${name}: nothing in a fight`);
        }
        const html = personCardsHtml(cards);
        for (const c of cards.filter((x) => x.actions.talk)) assert.match(html, new RegExp(`data-av-talk="${c.id.replace(/\./g, '\\.')}"`));
    }
    // outside a fight a foe here can be marked (s01_stadt at 19: three goblin scouts, no fight yet)
    const scouts = peopleModel(foldChat(SC.s01_stadt.chat, 19).state, content);
    assert.ok(scouts.some((c) => c.actions.attack));
    // the present pane shows the cards and keeps ground and features
    const s = foldChat(SC.s07_kampf.chat, 25).state;
    // .277 (User21 UI-03): a draft is marked ✎ and says that nothing is sent; the legend explains ✎ and "…"
    const present = presentHtml(presentModel(s, content), peopleModel(s, content));
    assert.match(present, /✎ Ansprechen/);
    assert.match(present, /title="Entwurf: füllt nur dein Eingabefeld, nichts wird gesendet"/);
    assert.match(present, /✎ Entwurf: füllt nur das Eingabefeld und sendet nichts/);
});

test('E10: "Ansprechen" is his own words with the one person named; text he typed stays first', () => {
    assert.equal(talkDraft('Ossen', 'npc.ossen'), 'I speak to Ossen. (Target: Ossen, npc.ossen.)');
    assert.equal(talkDraft('Merchant', 'npc.npcstallholder', 'How much for the rope?'), 'How much for the rope? (Target: Merchant, npc.npcstallholder.)');
});

test('E10 (second review of .275): a dead PC: no invitation on a card, no party control or tactic, #party refused before any model call', async () => {
    const chat = structuredClone(SC.s07_kampf.chat.slice(0, 25)), alive = foldChat(chat).state;
    const invitee = partyControls(alive, content).find((a) => a.act === 'invite')?.ref;
    assert.ok(invitee, 'alive: an invitation is offered');
    chat.at(-1).extra.avereth.events.splice(-1, 0, { t: 'resource.changed', d: { id: 'pc', resource: 'hp', value: 0 } }, { t: 'entity.status', d: { id: 'pc', status: 'dead' } });
    const s = foldChat(chat).state;
    assert.equal(s.entities.pc.status, 'dead');
    assert.ok(peopleModel(s, content).every((c) => !c.actions.invite), 'no invitation');
    assert.deepEqual(partyControls(s, content), []);
    const follower = Object.keys(s.party?.members || {}).find((id) => s.party.members[id].mode === 'follow');
    assert.ok(follower && tacticOptions(alive, follower, content).length > 0, 'alive: tactics for Ossen');
    assert.deepEqual(tacticOptions(s, follower, content), [], 'dead: no tactics');
    const r = await partyControl(s, content, { act: 'invite', ref: invitee, source: 'native', revision: null }, async () => { throw new Error('no model call for a dead PC'); });
    assert.deepEqual(r.events, []);
    assert.match(r.command.panels.join('\n'), /Alaric is dead/);
});
