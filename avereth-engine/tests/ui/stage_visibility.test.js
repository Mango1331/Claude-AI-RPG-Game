// Display boundaries across the normal HUD, cards, drafts and party. Nothing is written to a campaign.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { foldChat } from '../../src/host.js';
import { loadProductContent } from '../helpers.js';
import { rainHere, innkeeperHere, combatSituation } from '../../src/ui/model/atmosphere.js';
import { knownHandle, knownRole, visibleHere, visiblePeople } from '../../src/ui/model/visibility.js';
import { peopleModel } from '../../src/ui/model/people.js';
import { inventoryModel, paymentsModel, presentModel } from '../../src/ui/model/panes.js';
import { statusModel } from '../../src/ui/model/status.js';
import { partyControls, tacticOptions } from '../../src/ui/model/party_visible.js';
import { turnChanges } from '../../src/ui/model/turn_changes.js';
import { actionLabel } from '../../src/action_input.js';
import { renderHud, targetChoices, worldRows } from '../../src/hud.js';
import { partyView } from '../../src/party.js';
import { tradeDraft, tradePartners, tradePartnerOrder, localOffers, remoteOffers } from '../../src/trade_input.js';

const content = await loadProductContent();
const SC = JSON.parse(gunzipSync(fs.readFileSync(new URL('./fixtures/scenarios.json.gz', import.meta.url)))).scenarios;
const market = () => foldChat(SC.s08_handel.chat).state;
const id = 'npc.probe';
function visitor(s) {
    s.entities[id] = { id, kind: 'npc', at: s.scene.at, status: 'alive', descriptors: ['red hood'], name: 'ZZSecret', known_name: '' };
    s.scene.present.push(id);
    return s.entities[id];
}
function screens(s) {
    return [renderHud(s, content, 'open'), worldRows(s, content), targetChoices(s, content, s.scene.present, 1),
        peopleModel(s, content), presentModel(s, content), inventoryModel(s, content).people,
        partyControls(s, content), tradePartners(s), tradePartnerOrder(s)];
}

test('A private job, authentic name and template are not a handle, tooltip, trading priority or question', () => {
    const s = market(), npc = visitor(s);
    const before = screens(s);
    const fact = { id: 'f.probe', s: id, p: 'occupation', o: 'ZZMerchant', visibility: 'secret' };
    s.facts[fact.id] = fact;
    npc.role = 'ZZRole';
    npc.template = 'ZZTemplate';
    const original = structuredClone(s);
    assert.deepEqual(screens(s), before);
    assert.equal(knownRole(s, id), null);
    assert.match(knownHandle(s, content, id), /Red Hood/);
    const draft = () => tradeDraft(s, content, { kind: 'trade.ask', party: id }).label;
    assert.match(draft(), /Red Hood/);
    assert.doesNotMatch(JSON.stringify([screens(s), draft()]), /ZZ/i);
    assert.deepEqual(s, original, 'projection must leave world, NPC and player knowledge unchanged');
    npc.known_name = 'Tess';
    assert.equal(knownHandle(s, content, id), 'Tess');
    assert.match(draft(), /Tess/);
    assert.doesNotMatch(draft(), /ZZ/i);
    npc.known_name = '';
    s.knowledge.pc[fact.id] = { stance: 'knows' };
    assert.equal(knownRole(s, id), fact.o);
    assert.match(knownHandle(s, content, id), /ZZMerchant/);
    delete s.knowledge.pc[fact.id];
    fact.visibility = 'public';
    assert.equal(peopleModel(s, content).find(p => p.id === id).role, fact.o);
    fact.until = { minute: 2 };
    assert.equal(knownRole(s, id), null);
});

test('Concealed bystanders do not appear in party, trade, give, target, HUD or change lists', () => {
    const before = market(), s = structuredClone(before);
    visitor(s).known_name = 'ZZHidden';
    s.scene.concealed = [id];
    assert.equal(visibleHere(s, id), false);
    assert.deepEqual(visiblePeople(s), visiblePeople(before));
    assert.deepEqual(screens(s), screens(before));
    assert.deepEqual(turnChanges(before, s, null, null, content).items.filter(x => x.group === 'people'), []);
    s.offers.probe = { id:'probe', status:'open', seller:id, at:s.scene.at, lines:[] };
    assert.deepEqual(localOffers(s, id), []);
    assert.ok(!remoteOffers(s).includes(s.offers.probe));
    assert.equal(tradeDraft(s, content, {kind:'trade.ask', party:id}).ok, false);
    s.pending_combat = [{ by:id }];
    assert.doesNotMatch(renderHud(s, content, 'open'), /ZZHidden/);
    const shown = structuredClone(s);
    shown.scene.concealed = [];
    assert.match(JSON.stringify(turnChanges(s, shown, null, null, content).items), /ZZHidden/);
    assert.match(renderHud(shown, content, 'open'), /ZZHidden/);
});

test('A cached combat label cannot revive an unknown occupation or a concealed fighter', () => {
    const s = foldChat(SC.s07_kampf.chat, 81).state;
    const foe = s.scene.present.find(x => s.entities[x].kind === 'creature');
    Object.assign(s.entities[foe], { kind:'npc', name:'ZZTrue', known_name:'', descriptors:['grey mantle'] });
    s.facts.job = { id:'job', s:foe, p:'occupation', o:'ZZSpy', visibility:'secret' };
    s.encounter.combatants[foe].label = 'ZZSpy';
    assert.match(actionLabel(s, content, foe), /Grey Mantle/);
    assert.doesNotMatch(renderHud(s, content, 'open'), /ZZSpy|ZZTrue/);
    s.scene.concealed = [foe];
    assert.doesNotMatch(renderHud(s, content, 'open'), /ZZSpy|ZZTrue|Grey Mantle/);
});

test('An absent companion supplies only recorded pools, never the present offsite condition', () => {
    const s = market(), who = 'npc.ossen', m = s.party.members[who], e = s.entities[who];
    const row = () => statusModel(s, content).party.find(p => p.id === who);
    assert.equal(row().hp, e.sheet.hp);
    m.lastSeen = { at: s.scene.at, minute: 42, status:'alive', sheet:{ ...structuredClone(e.sheet), hp:8, mp:3, sta:2 } };
    s.scene.concealed = [who];
    const snapshot = () => [row(), partyView(s, content, false, who)];
    const observed = snapshot();
    assert.deepEqual([row().here, row().lastSeen, row().hp, row().mp, row().sta], [false,42,8,3,2]);
    assert.deepEqual(tacticOptions(s, who, content), []);
    s.scene.present = s.scene.present.filter(x => x !== who);
    s.scene.concealed = [];
    e.status = 'dead';
    Object.assign(e.sheet, { hp:0, mp:0, sta:0 });
    assert.deepEqual(snapshot(), observed);
    delete m.lastSeen;
    assert.deepEqual([row().hp, row().max, row().mp, row().maxMp, row().sta, row().maxSta], Array(6).fill(null));
});

test('Secret weather, unseen work, concealed bosses and inaccessible objects do not drive presentation', () => {
    const s = market();
    const weather = { id:'rain', p:'weather', s:s.scene.at, o:'rain', visibility:'secret', since:{ minute:s.clock.minute } };
    s.facts.rain = weather;
    assert.equal(rainHere(s), false);
    s.knowledge.pc.rain = { stance:'knows' };
    assert.equal(rainHere(s), true);

    visitor(s);
    s.facts.work = { id:'work', s:id, p:'occupation', o:'innkeeper', visibility:'secret' };
    assert.equal(innkeeperHere(s, s.scene.at), false);
    s.facts.work.visibility = 'public';
    assert.equal(innkeeperHere(s, s.scene.at), true);
    s.scene.concealed = [id];
    assert.equal(innkeeperHere(s, s.scene.at), false);

    s.features.secret = { id:'secret', name:'ZZChest', hidden:true, at:s.scene.at };
    s.objects.secret = { id:'secret', name:'ZZGem', holder:{ loc:s.scene.at }, in:'secret' };
    assert.doesNotMatch(JSON.stringify(screens(s)), /ZZChest|ZZGem/);
    s.encounter = { id:'probe', combatants:{ [id]:{ id, side:'hostile', fixed:{ type:'boss' } } } };
    assert.equal(combatSituation(s).kind, 'fight');
    s.scene.concealed = [];
    assert.equal(combatSituation(s).kind, 'boss');
});

test('Trade preselection uses only offers the current panel can show', () => {
    const s = market();
    s.places[s.scene.at].name = 'Moor';
    const guest = visitor(s), first = 'npc.first';
    s.entities[first] = { ...guest, id:first, descriptors:['green tunic'] };
    s.scene.present.push(first);
    const order = () => tradePartnerOrder(s, [first,id]);
    s.offers = {};
    assert.deepEqual(order(), [first,id]);
    s.offers.probe = { id:'probe', status:'open', seller:id, at:s.scene.at, gate:s.scene.at };
    assert.deepEqual(order(), [first,id], 'gates do not appear in the trading panel');
    delete s.offers.probe.gate;
    s.offers.probe.at = 'loc.unknown';
    assert.deepEqual(order(), [first,id], 'the offer belongs to another place');
    s.offers.probe.at = s.scene.at;
    assert.deepEqual(order(), [id,first], 'a visible open offer has priority');
});

test('Open payment cards hide a concealed seller while a Guild registration names the Guild', () => {
    const s = market();
    visitor(s).known_name = 'Tess';
    const card = { kind:'payment', route:'free', turn:s.turn, at:s.scene.at, amount_gold:5, state:'needs_confirmation' };
    s.decisions = [{ ...card, id:'payment', seller:id }, { ...card, id:'registration', seller:'guild', route:'registration' }];
    const payees = () => paymentsModel(s, content).map(d => d.payee);
    assert.deepEqual(payees(), ['Tess','Gilde']);
    s.scene.concealed = [id];
    assert.deepEqual(payees(), ['Gilde']);
});

test('D6 · a public combat-only view keeps its labels, concealed or missing actors stay unnamed',()=>{
    const encounter={combatants:{wolf:{label:'Wolf B'}}};
    assert.equal(actionLabel({encounter},null,'wolf'),'Wolf B');
    assert.equal(actionLabel({encounter,scene:{concealed:['wolf']}},null,'wolf'),'Unknown');
    assert.equal(actionLabel({encounter,entities:{}},null,'wolf'),'Unknown');
});
