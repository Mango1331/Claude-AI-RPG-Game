// .317 Mechanik-Verknüpfung, Paket 4 (Aufträge, Handel, Bedienung): CP316-02, MV-16, GV-06, GV-07, MV-02, MV-03, MV-06,
// MV-18. Deterministic contrast cases on the product's own handlers and models; no model call.
import test from 'node:test';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign, say, inject } from './patch8_lib.js';
import { registered, listed } from './chain_lib.js';
import { shopChat, party } from './counter_fixture.js';
import { foldChat } from '../../src/host.js';
import { applyEvent } from '../../src/state.js';
import { arrivalEvents } from '../../src/v4/arrival.js';
import { staffCounter } from '../../src/v4/shop_staff.js';
import { tradePartners, counterOffers, tradeDraft, localOffers } from '../../src/trade_input.js';
import { shopClosed } from '../../src/v4/settlement.js';
import { tradeOf, ankaufGold } from '../../src/v4/counter.js';
import { offerAvailability, ammoStacks } from '../../src/v4/trade.js';
import { gatherEvents } from '../../src/v4/living.js';
import { itemTraits } from '../../src/v4/items.js';
import { learningNeed } from '../../src/v4/growth.js';
import { inventoryModel, questsModel } from '../../src/ui/model/panes.js';
import { validateActionSelection } from '../../src/action_input.js';
import { naturalText } from '../../src/action_text.js';
import { playerTurnV4 } from '../../src/v4/turn.js';
import { today } from '../../src/v4/domain.js';
import { FAMILIES, bookOffer, worldView, offerWhy } from '../../src/v4/quests/index.js';
import { acceptContract } from '../../src/v4/guild.js';
import { goalState, latchEvents } from '../../src/v4/objectives.js';
import { fieldOptions } from '../../src/v4/field.js';
import { nativeAction } from '../../src/v4/native_actions.js';
import { travelOptions } from '../../src/v4/travel_options.js';
import { questTarget } from '../../src/v4/quest_target.js';
import { clarifyDrafts } from '../../src/hud.js';

const c = await loadProductContent();

// ------------------------------------------------------------------------------------------------ CP316-02 shop hours
test('CP316-02 · an older public trader (role only, no typed trade) closes with his shop at night; a private person and the day stay open', async () => {
    const s = (await campaign(c, { seed: 2 })).state();
    const arrive = (to) => arrivalEvents(s, c, { to }).forEach((e) => applyEvent(s, e));
    arrive('loc.ashbridge');
    arrive('loc.town.stadt_bild.public.arcane');
    s.clock.minute = 600;
    staffCounter(s, c, (e) => applyEvent(s, e));
    const [seller] = tradePartners(s);
    const [offer] = counterOffers(s, c, seller);
    assert.ok(offer?.lines.length);
    // the older save: the same trader without the typed trade (his role is a fact of the story)
    delete s.entities[seller].trade;
    assert.equal(tradeOf(s, seller, c), 'arcane', 'his trade is read from his known role');
    // a passer-by at the same counter with no trade: a private deal keeps its own terms
    applyEvent(s, { t: 'entity.created', d: { entity: { id: 'npc.passer', name: 'Tobin', kind: 'npc', status: 'alive', descriptors: ['traveller'], location: s.scene.location, at: s.scene.at, template: 'commoner' } } });
    for (const [minute, open] of [[600, true], [1139, true], [1200, false], [1440 + 300, false], [1440 + 360, true]]) {
        s.clock.minute = minute;
        assert.equal(shopClosed(s, seller, false, c), !open, `older trader at ${minute}`);
        assert.equal(counterOffers(s, c, seller).length > 0, open, `his counter at ${minute}`);
        assert.equal(offerAvailability(s, { ...offer, stock: null }), open ? null : 'the shop is closed', `a captured line at ${minute}`);
        assert.equal(shopClosed(s, 'npc.passer', false, c), false, `a private person at ${minute}`);
    }
});

test('CP317-03 · a rare older trader known only by his words (no typed trade, no trade on the place) closes at night on every offer path', async () => {
    const s = (await campaign(c, { seed: 2 })).state();
    const arrive = (to) => arrivalEvents(s, c, { to }).forEach((e) => applyEvent(s, e));
    arrive('loc.ashbridge');
    const shop = 'loc.town.stadt_bild.at8.the-dry-scale';
    arrive(shop);
    s.clock.minute = 600;
    staffCounter(s, c, (e) => applyEvent(s, e));
    const [seller] = tradePartners(s);
    const [quote] = counterOffers(s, c, seller);
    // the save of an older version: the trader's trade is only in his words, the shop carries no trade of its own
    delete s.entities[seller].trade;
    s.places[shop].tags = (s.places[shop].tags || []).filter((t) => !String(t).startsWith('trade:'));
    Object.values(s.facts).find((f) => f.s === seller && f.p === 'occupation').o = 'merchant buying hides and fangs';
    assert.equal(tradeOf(s, seller, c), 'loot', 'the counter reads his trade from his words and the content');
    const offer = { ...structuredClone(quote), id: 'offer.test.dry_scale', stock: null };
    applyEvent(s, { t: 'offer.created', d: { offer } });
    const draft = () => tradeDraft(s, c, { kind: 'trade.accept', party: seller, offer: offer.id, rows: [{ id: offer.lines[0].id, units: 1 }] });
    s.clock.minute = 120;
    assert.equal(offerAvailability(s, offer, c), 'the shop is closed', 'until .317: open (the stored offer path had no content)');
    assert.deepEqual(localOffers(s, seller, c), []);
    assert.equal(draft().ok, false);
    assert.deepEqual(counterOffers(s, c, seller), []);
    s.clock.minute = 600;
    assert.equal(offerAvailability(s, offer, c), null, 'by day open');
    assert.deepEqual(localOffers(s, seller, c).map((o) => o.id), [offer.id]);
});

// ------------------------------------------------------------------------------------------------ MV-16 supplies
test('MV-16 · a general trader shelves travel rations, a weaponsmith a lot of arrows, both at the price table; no profit on resale', () => {
    const lines = (s) => counterOffers(s, c, party).filter((o) => !o.bid).flatMap((o) => o.lines.map((l) => [l.what, l.qty, l.price_gold]));
    const rations = (s) => lines(s).filter(([what]) => what === 'Travel Rations');
    const general = foldChat(shopChat(c, 'general merchant')).state;
    assert.deepEqual(rations(general), [['Travel Rations', 3, 3]], 'three rations, 1 gold each (prices.json)');
    assert.deepEqual(lines(general).filter(([what]) => what !== 'Travel Rations'), [['Stamina Tonic', 2, 30]], 'the shelf as before');
    const smith = foldChat(shopChat(c, 'weaponsmith')).state;
    assert.deepEqual(lines(smith).filter(([what]) => /arrow|ration/i.test(what)), [['Standard Arrow', 10, 10]], 'ten arrows, 1 gold each (prices.json, user decision 19.12.2026)');
    assert.deepEqual(lines(general).filter(([what]) => /arrow/i.test(what)), [], 'the general trade shelves no arrows');
    const herbs = foldChat(shopChat(c, 'alchemist')).state;
    assert.deepEqual(rations(herbs), [], 'only the general trade shelves supplies');
    // he buys the lot: 3 gold, three rations in his pack; the shelf issues a new lot; the counter pays back no more
    const offer = counterOffers(general, c, party).find((o) => o.lines.some((l) => l.what === 'Travel Rations'));
    const row = offer.lines.find((l) => l.what === 'Travel Rations');
    const draft = tradeDraft(general, c, { kind: 'trade.accept', party, offer: offer.id, rows: [{ id: row.id, units: 3 }] });
    assert.ok(draft.ok, draft.reason);
    const v = validateActionSelection({ id: 'buy', ...draft.selection }, general, c);
    assert.ok(v.ok, v.reason);
    const gold = general.entities.pc.sheet.gold;
    const next = playerTurnV4(general, c, 'I buy the rations.', { c: true, commands: v.mapped.commands }).state;
    assert.equal(next.entities.pc.sheet.gold, gold - 3);
    const ration = Object.values(next.objects).find((o) => o.name === 'Travel Rations' && o.holder?.entity === 'pc');
    assert.equal(ration?.qty, 3);
    const after = counterOffers(next, c, party);
    assert.ok(after.some((o) => o.id === offer.id + '.1' && o.lines.some((l) => l.what === 'Travel Rations')), 'a new lot under a new id');
    const back = ankaufGold(next, c, party, ration.id, 3);
    assert.ok(back == null || back <= 3, `no gain on selling the lot back (${back})`);
    // the arrows: 10 gold for ten arrows that load a bow; selling them back yields no gain
    const quiver = counterOffers(smith, c, party).find((o) => o.lines.some((l) => l.what === 'Standard Arrow'));
    const shaft = quiver.lines.find((l) => l.what === 'Standard Arrow');
    const buy = tradeDraft(smith, c, { kind: 'trade.accept', party, offer: quiver.id, rows: [{ id: shaft.id, units: 10 }] });
    assert.ok(buy.ok, buy.reason);
    const va = validateActionSelection({ id: 'buy', ...buy.selection }, smith, c);
    assert.ok(va.ok, va.reason);
    const purse = smith.entities.pc.sheet.gold;
    const armed = playerTurnV4(smith, c, 'I buy the arrows.', { c: true, commands: va.mapped.commands }).state;
    assert.equal(armed.entities.pc.sheet.gold, purse - 10);
    const ammo = ammoStacks(armed, c, 'pc');
    assert.deepEqual(ammo.map((a) => [a.item, a.units]), [['standard_arrow', 10]], 'the bought arrows count as ammunition');
    const refund = ankaufGold(armed, c, party, ammo[0].id, 10);
    assert.ok(refund == null || refund <= 10, `no gain on selling the arrows back (${refund})`);
});

// ------------------------------------------------------------------------------------------------ GV-06 gathered crystal
test('GV-06 · a gathered crystal carries its material: the arcane and the loot trade buy it at the material rate; an untyped shard stays as before', () => {
    const root = 'loc.glimmer', room = 'loc.glimmer.r1';
    // the vein of content/lore.json (its material typed in .317)
    const node = { id: 'vein', floor: 1, name: 'glimmer crystal vein', item: 'Glimmer Crystal Shard', qty: 3, value_gold: 4, material: 'crystal' };
    const world = { turn: 5, objects: {}, scene: { at: room }, places: { [root]: { id: root, kind: 'site', dungeon: { real: true } }, [room]: { id: room, kind: 'interior', parent: root, level: 1 } },
        dungeons: { [root]: { cycle: 1, resources_spec: [node], run: { resources: { vein: 3 } }, floors: { 1: { rank: { min: 'F' } } } } } };
    const shard = gatherEvents(world, root, 'gather glimmer crystal').events[0].d.object;
    assert.equal(shard.material, 'crystal');
    const { material, ...older } = shard;
    assert.equal(material, 'crystal');
    const untyped = gatherEvents({ ...structuredClone(world), dungeons: { [root]: { ...world.dungeons[root], resources_spec: [{ ...node, material: undefined }] } } }, root, 'gather glimmer crystal').events[0].d.object;
    assert.equal('material' in untyped, false, 'a node without a material gives none');
    const find = (x) => x && typeof x === 'object' ? (x.id === 'vein' && x.item === node.item ? x : Object.values(x).map(find).find(Boolean)) : null;
    assert.deepEqual(find(JSON.parse(readFileSync(new URL('../../content/lore.json', import.meta.url), 'utf8'))), node, 'the product vein is the one gathered here');
    const bid = (role, object) => {
        const s = foldChat(shopChat(c, role)).state;
        applyEvent(s, { t: 'object.created', d: { object: { ...structuredClone(object), id: 'obj.shard', holder: { entity: 'pc' } } } });
        return ankaufGold(s, c, party, 'obj.shard', 3);
    };
    assert.deepEqual(['magic merchant', 'trophy buyer', 'alchemist'].map((r) => bid(r, shard)), [9, 9, null], '75 % of 4 gold, three shards');
    assert.equal(bid('magic merchant', older), null, 'until .317: the arcane trade had no buyer for a gathered crystal');
});

// ------------------------------------------------------------------------------------------------ GV-07 learning source
const ACT = (kind, more = {}) => ({ type: 'activity', kind, what: null, minutes: null, until: null, learn: null, teacher: null, tags: null, aspects: null, material: null, ...more });
const GUARD = { source: 'manual', fn: 'guard', tags: ['Defense'], aspects: null };
function manual(g, id, name) {
    inject(g, [{ t: 'object.created', d: { object: { id, name, kind: 'document', stack: false, qty: 1, unit: null, ...itemTraits(c, { name, kind: 'document', teaches: GUARD }, 0), holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: 1, how: 'loot' } } } }]);
}

test('GV-07 · a manual an open learning goal needs says so in his pack (only source: bound); an equal copy lifts the warning', async () => {
    const g = await campaign(c, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    manual(g, 'obj.primer', 'Primer of the Steady Guard');
    assert.equal(learningNeed(g.state(), c, 'obj.primer'), null, 'no goal yet: no warning');
    await say(g, '*i study the primer for two hours*', ACT('study', { quote: 'i study the primer for two hours', minutes: 120, learn: 'guard', material: 'obj.primer' }));
    await g.reply('Time passes.', { expected: {}, deltas: [] });
    const need = learningNeed(g.state(), c, 'obj.primer');
    assert.equal(need.last, true);
    assert.match(need.text, /^needed for learning .+ · \d+\/\d+ LP · his only source for it$/);
    const row = inventoryModel(g.state(), c).groups.flatMap((x) => x.items || []).find((i) => i.id === 'obj.primer');
    assert.ok(row?.bound && /^Needed for learning/.test(row.hint), JSON.stringify(row));
    manual(g, 'obj.notes', 'Guard Drill Notes');
    const now = learningNeed(g.state(), c, 'obj.primer');
    assert.equal(now.last, false, 'an equal copy he holds takes its place');
    assert.doesNotMatch(now.text, /only source/);
    assert.equal(learningNeed(g.state(), c, 'obj.notes'), null, 'the copy is bound to no goal');
});

// ------------------------------------------------------------------------------------------------ contracts
const { g: guild } = await registered({ board: null });
const branch = listed(guild)[0].source.branch;
function contract(family, edit = null) {
    const s = structuredClone(guild.state()), hall = s.scene.at;
    const need = { branch, rank: 'Novice', day: today(s) };
    const w = worldView(s, c, need);
    const f = FAMILIES.find((x) => x.id === family);
    const offer = f.offers(w).find((x) => !offerWhy(w, x, new Set()));
    assert.ok(offer, family);
    const emit = (e) => applyEvent(s, e);
    bookOffer(s, c, need, { ...offer, family }, 'q.x', emit);
    const q = s.quests['q.x'];
    assert.ok(acceptContract(s, c, q, emit).ok);
    edit?.(q);
    const go = (to) => {
        const ev = [];
        for (const e of [...arrivalEvents(s, c, { to, party: [] }), { t: 'time.advanced', d: { minutes: 15, why: 'travel' } }]) { emit(e); ev.push(e); }
        latchEvents(s, ev, { company: () => [] }).forEach(emit);
    };
    return { s, q, hall, go, site: q.passage?.ends[1] || s.anchors?.[q.anchors?.[q.objectives[0].anchor]]?.place };
}
const tags = (s, id) => travelOptions(s, c).options.find((o) => o.to === id)?.tags || [];

test('MV-06 · a contract leads where its pane says: the travel list tags a site, a bounty\'s Dungeon and a BRING waypoint, as the hunt\'s ground', () => {
    const hunt = contract('hunt'), head = contract('head'), recover = contract('recover'), rescue = contract('rescue');
    assert.equal(questTarget(hunt.s, hunt.q), hunt.q.hunt.at);
    assert.equal(questTarget(head.s, head.q), head.q.target.dungeon, 'a bounty leads to its Dungeon');
    assert.equal(questTarget(recover.s, recover.q), recover.site, 'a recover contract leads to its site');
    for (const { s, q } of [hunt, head, recover, rescue]) {
        const target = questTarget(s, q);
        assert.ok(target, q.family);
        assert.equal(questsModel(s, c).find((x) => x.id === q.id).target, target, `${q.family}: the pane and the list agree`);
        const row = travelOptions(s, c).options.find((o) => o.to === target);
        if (row) assert.ok(row.tags.includes('Quest'), `${q.family}: ${JSON.stringify(row.tags)}`);
    }
    assert.ok(tags(recover.s, recover.site).includes('Quest'), 'until .317 only a hunt and a CLEAR Dungeon were tagged');
    // no active contract: no tag
    const s = structuredClone(recover.s);
    s.quests['q.x'].status = 'abandoned';
    assert.ok(!tags(s, recover.site).includes('Quest'));
});

test('MV-06 · a contract ready to settle tags the hall he turns it in at; an open one does not', () => {
    const { s, q, hall, go, site } = contract('open');
    go(site);
    assert.equal(goalState(s, c, q).ready, false);
    assert.ok(!tags(s, hall).includes('Turn-in'), 'the obstacle still stands: no turn-in');
    const [option] = fieldOptions(s, q);
    const r = nativeAction(s, c, option.command);
    assert.ok(r.events.length, r.command?.panels?.[0]);
    r.events.forEach((e) => applyEvent(s, e));
    assert.equal(goalState(s, c, q).ready, true);
    assert.ok(tags(s, hall).includes('Turn-in'), JSON.stringify(tags(s, hall)));
    assert.ok(!tags(s, hall).includes('Quest'), 'the hall is no objective');
});

test('MV-03 · a reached partial tier is his explicit claim at a desk: a typed field, never the default turn-in, the same handler', () => {
    const { s, q, hall, go, site } = contract('recover', (q) => {
        q.tiers.partial = { name: 'the site reached', needs: [q.objectives[0].id], share: 50 };
        q.settle.partial = { pay_gold: Math.floor(q.settle.full.pay_gold / 2), xp: Math.floor(q.settle.full.xp / 2) };
    });
    const sel = { id: 'p', kind: 'quest.turn_in', quest: q.id, partial: true };
    const claim = () => questsModel(s, c).find((x) => x.id === q.id).partial.claim;
    assert.match(validateActionSelection(sel, s, c).reason, /^Not ready to turn in/, 'not reached: refused');
    assert.equal(claim(), undefined, 'not reached: no claim button');
    go(site);
    assert.deepEqual([goalState(s, c, q).partial, goalState(s, c, q).ready], [true, false]);
    assert.deepEqual(claim(), { ok: false, reason: 'Turn in quests at a guild hall.' });
    assert.equal(validateActionSelection(sel, s, c).reason, 'Turn in quests at a guild hall.');
    go(hall);
    assert.deepEqual(claim(), { ok: true });
    assert.match(validateActionSelection({ id: 'p', kind: 'quest.turn_in', quest: q.id }, s, c).reason, /^Not ready to turn in/, 'the plain turn-in stays the full goal');
    assert.equal(validateActionSelection({ ...sel, partial: 'yes' }, s, c).reason, 'Unknown partial choice.');
    const v = validateActionSelection(sel, s, c);
    assert.ok(v.ok, v.reason);
    assert.deepEqual(v.mapped.commands, [{ seq: 1, type: 'quest.turn_in', quest: q.id, partial: true }]);
    assert.deepEqual([v.preview.pay, v.preview.partial], [q.settle.partial.pay_gold, 'the site reached']);
    assert.match(naturalText(sel, s, c), /^I settle only the part of the contract I reached: /, 'the message says the claim');
    assert.match(naturalText({ kind: 'quest.turn_in', quest: q.id }, s, c), /^I hand in the contract: /);
    const gold = s.entities.pc.sheet.gold;
    const done = playerTurnV4(s, c, naturalText(sel, s, c), { c: true, commands: v.mapped.commands }).state;
    assert.deepEqual([done.quests[q.id].status, done.quests[q.id].result], ['completed', 'partial']);
    assert.equal(done.entities.pc.sheet.gold - gold, q.settle.partial.pay_gold);
    // a contract without a partial tier: the field is refused
    const hunt = contract('hunt');
    assert.equal(validateActionSelection({ id: 'h', kind: 'quest.turn_in', quest: hunt.q.id, partial: true }, hunt.s, c).reason, 'This contract has no partial tier.');
});

test('MV-02 · field work at its site is in the contract pane as in the stage sheet; elsewhere none', () => {
    const { s, q, go, site } = contract('open');
    const field = () => questsModel(s, c).find((x) => x.id === q.id).field;
    assert.deepEqual(field(), [], 'away from the site: nothing to do');
    go(site);
    const options = fieldOptions(s, q);
    assert.ok(options.length, 'at the site: the obstacle can be removed');
    assert.deepEqual(field(), options.map((o) => ({ act: o.act, id: o.id, label: o.label })));
});

// ------------------------------------------------------------------------------------------------ MV-18 clarify options
test('MV-18 · a clarification\'s options become draft buttons (fill the input, never send); any other panel gets none', () => {
    const html = clarifyDrafts('[SYSTEM // CLARIFY]\nWhich skill does Alaric use for "hit it"?\nOptions: Flame Lance · Arcane Bolt\nNothing was spent or rolled; answer and send your message again.');
    assert.equal((html.match(/data-avereth-draft="/g) || []).length, 2);
    assert.match(html, /data-avereth-draft="Flame Lance"/);
    assert.match(html, /title="Prepare an editable message; nothing is sent"/);
    assert.equal(clarifyDrafts('[SYSTEM // CLARIFY]\nName the target.\nNothing was booked; name it and send the message again.'), '', 'no options: no buttons');
    assert.equal(clarifyDrafts('[SYSTEM // PARTY]\nOptions: a · b'), '', 'only a clarification');
});
