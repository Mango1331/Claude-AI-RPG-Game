// AP-01 Ortsintegrität (Abschließende Problemliste .298; User34 M77, II-B Linn L14 und Ivo I288): erzählte Ankunft und
// gebuchter Aufenthaltsort laufen nicht still auseinander. Mock-Planer und Mock-Extractor über den Node-Hostpfad, ohne Modell.
import test from 'node:test';
import assert from 'node:assert/strict';
import { say, GO } from './patch8_lib.js';
import { registered, answer, ANSWER, whole, HALL, content } from './chain_lib.js';
import { localBrief } from '../../src/v4/local_context.js';
import { englishDescription } from '../../src/v4/geography_en.js';
import { atlasPlaces, genericAddress } from '../../src/v4/geography.js';

const PLACE = (o) => JSON.stringify({ type: 'place', ref: null, name: null, kind: 'site', parent: null, desc: null, known: 'here', alaric_here: true, ...o });
const recOf = (g) => g.chat.at(-1).extra.avereth;
const snaps = (g) => recOf(g).events.find((e) => e.t === 'extract.applied')?.d?.snaps || [];
const here = (g) => g.state().places[g.state().scene.at];

// The public address exists before the generic arrival. AP-01 must book
// that very id, without creating an alias or translating the atlas itself.
function directoryArrival(g, name) {
    const matches = () => Object.values(g.state().places).filter(p => p.name === name);
    const [door] = matches();
    assert.ok(door?.directoryEntry);
    assert.equal(door.known, 'reported');
    return () => {
        assert.equal(here(g).id, door.id);
        assert.equal(matches().length, 1);
        assert.equal(Object.values(g.state().places).filter(p => p.atlas === door.atlas).length, 1);
        const row = atlasPlaces.get(door.atlas);
        const brief = localBrief(g.state(), [], '');
        assert.ok(brief.includes(row.name), brief);
        if (row.description) {
            assert.ok(englishDescription(row) && brief.includes(englishDescription(row)), brief);
            assert.ok(!brief.includes(row.description), brief);
        }
    };
}

async function onStreet() {
    const { g } = await registered({ board: null });
    await say(g, 'I step out into the streets of Alderwatch.', GO('loc.alderwatch', 'I step out into the streets of Alderwatch'));
    await g.reply('He steps out into the street.', ANSWER(1, { arrived: true, at: 'loc.alderwatch', with: null }));
    assert.equal(g.state().scene.at, 'loc.alderwatch');
    return g;
}

test('AP-01 generic town words name the one fitting atlas place; anything else is no canonical place', () => {
    const s = { places: { 'loc.alderwatch': { id: 'loc.alderwatch', kind: 'settlement', name: 'Alderwatch', by: 'content', realm: 'realm.valedorn_crown', atlas: 'town.alderwatch' } } };
    const at = (name, kind) => genericAddress(s, { name, kind }, 'loc.alderwatch')?.name;
    assert.equal(at('the market district', 'district'), 'Market District · West Bell', 'the one ward that holds the market (Apple Ring)');
    assert.equal(at('the market', 'site'), 'Apple Ring');
    assert.equal(at("the smith's shop", 'site'), 'Red Nails');
    assert.equal(at('the smithy', 'site'), 'Red Nails');
    for (const [name, kind] of [['the old market', 'district'], ["the merchants' quarter", 'district'], ['the harbour district', 'district'], ['Fooville', 'settlement']])
        assert.equal(at(name, kind), undefined, `${name}: no single fitting atlas place`);
    assert.equal(genericAddress({ places: {} }, { name: 'the market', kind: 'site' }, 'loc.nowhere'), undefined, 'outside a town nothing');
});

test('AP-01 U34-01: his way to the market district ends in the ward that holds the market, not silently in the hall', async () => {
    const { g } = await registered({ board: null });
    const verify = directoryArrival(g, 'Market District · West Bell');
    await say(g, 'I leave looking for the market district', { type: 'go', to: { new: 'the market district' }, quote: 'leave looking for the market district' });
    await g.reply('Alaric leaves the hall and walks down to the market district, where shops and an inn line the square.', PLACE({ name: 'the market district', kind: 'district', parent: 'loc.alderwatch' }));
    assert.equal(here(g).atlas, 'town.alderwatch.0');
    assert.equal(here(g).name, 'Market District · West Bell');
    assert.deepEqual(snaps(g), []);
    assert.ok(!(recOf(g).system || []).some((l) => l.startsWith('PLACE NOT BOOKED')));
    verify();
    whole(g, 'U34-01');
});

test('Atlas IV · a narrated visit to the noble district reaches the existing Alder Rise', async () => {
    const g = await onStreet();
    const verify = directoryArrival(g, 'Noble District · Alder Rise');
    await say(g, 'I go to the noble district.', { type: 'go', to: { new: 'the noble district' }, quote: 'go to the noble district' });
    await g.reply('Alaric reaches Alder Rise.', PLACE({ name: 'the noble district', kind: 'district', parent: 'loc.alderwatch' }));
    verify();
    whole(g, 'Noble District');
});

test('AP-01: a part of town that fits no ward ends his own way as a local site of the town, never a new canonical ward', async () => {
    const { g } = await registered({ board: null });
    await say(g, "I go looking for the merchants' quarter", { type: 'go', to: { new: "the merchants' quarter" }, quote: "go looking for the merchants' quarter" });
    await g.reply("Alaric finds the merchants' quarter.", PLACE({ name: "the merchants' quarter", kind: 'district', parent: 'loc.alderwatch' }));
    const p = here(g);
    assert.equal(p.kind, 'site');
    assert.equal(p.atlas, undefined, 'no canonical address');
    assert.equal(p.parent, 'loc.alderwatch');
    assert.ok(!Object.values(g.state().places).some((x) => x.kind === 'district' && /merchants/i.test(x.name)), 'no new ward');
    whole(g, 'local site');
});

test('AP-01 II-B L14: walking up to the smith from the street, the shop the story has him enter is where he is', async () => {
    const g = await onStreet();
    const verify = directoryArrival(g, 'Red Nails');
    const r = await say(g, 'I walk up to the smith in the market and look over the daggers.', { type: 'go', to: { scene: 'the smith in the market' }, quote: 'I walk up to the smith in the market' });
    assert.match(String(r.context?.text || ''), /where the story has him step into a place of it there \(a shop, a landmark\), he is there/);
    await g.reply("The smith's is easy to find. Inside, the forge-heat reaches him.", PLACE({ name: "the smith's shop", parent: 'loc.alderwatch' }));
    assert.equal(here(g).name, 'Red Nails', 'the one forge of Alderwatch');
    assert.deepEqual(snaps(g), []);
    verify();
    whole(g, 'L14');
});

test('AP-01 II-B I288: following a path in the open land to a landmark of it, he is at the landmark', async () => {
    const g = await onStreet();
    const s = g.state();
    const area = Object.values(s.places).find((p) => p.kind === 'wilderness' && s.places[p.parent]?.kind !== 'settlement' && !p.dungeon);
    assert.ok(area, 'an area of the land');
    await say(g, `I walk out to ${area.name}.`, GO(area.id, `I walk out to ${area.name}`));
    await g.reply(`He reaches ${area.name}.`, ANSWER(1, { arrived: true, at: area.id, with: null }));
    assert.equal(g.state().scene.at, area.id);
    await say(g, 'I follow the boards toward the weir.', { type: 'go', to: { scene: 'the weir' }, quote: 'I follow the boards toward the weir' });
    await g.reply('The boards run on to the weir, and he walks them.', PLACE({ name: 'the weir at the crossing', parent: area.id }));
    assert.equal(here(g).name, 'the weir at the crossing');
    assert.equal(here(g).parent, area.id);
    whole(g, 'I288');
});

test('AP-01 negatives: an invented town, a room of the hall he stands in, the well behind the hall', async () => {
    const { g } = await registered({ board: null });
    // an invented settlement the reply puts him in: refused, visibly – the player's line and the next reply's correction
    await say(g, 'I wander off.', { type: 'go', to: { new: 'Fooville' }, quote: 'I wander off' });
    await g.reply('He arrives in Fooville.', PLACE({ name: 'Fooville', kind: 'settlement', parent: 'realm.valedorn_crown' }));
    assert.equal(g.state().scene.at, HALL);
    assert.ok(!Object.values(g.state().places).some((p) => p.name === 'Fooville'), 'no invented town');
    assert.ok((recOf(g).system || []).some((l) => /^PLACE NOT BOOKED — the reply put Alaric at Fooville; he is still at /.test(l)), JSON.stringify(recOf(g).system));
    assert.ok((recOf(g).corrections || []).some((c) => /^Your last reply put Alaric at Fooville, which the engine did not book/.test(c)));
    // a standpoint inside the hall he stands in: no move, no note
    await say(g, 'I sit down by the fire.', { type: 'go', to: { scene: 'the fire' }, quote: 'I sit down by the fire' });
    await g.reply('He sits by the hearth.', PLACE({ name: 'the hearth corner', kind: 'interior', parent: HALL }));
    assert.equal(g.state().scene.at, HALL);
    assert.ok(!(recOf(g).system || []).some((l) => l.startsWith('PLACE NOT BOOKED')));
    // from inside a building an approach moves nobody (B03/C05): the well behind the hall is told, he stays, the difference is said
    await say(g, 'I walk over to the old well behind the hall.', { type: 'go', to: { scene: 'the old well behind the hall' }, quote: 'I walk over to the old well behind the hall' });
    await g.reply('He stands at the old well.', PLACE({ name: 'the old well', parent: 'loc.alderwatch' }));
    assert.equal(g.state().scene.at, HALL);
    whole(g, 'negatives');
    assert.ok(content);
});
