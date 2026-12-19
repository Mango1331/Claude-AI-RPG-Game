// AP-11 Erzählerkontext (Abschließende Problemliste .298; K-01, II-B Ivo I221 und I179–I258): die lokale Ortsbeschreibung
// bleibt, auf Englisch (geography_en.js; die deutsche Fassung bleibt für die Karte); das Tierfeld des Atlas ist keine zweite
// Tierquelle neben den Populationen; auf eine Rangfrage die Engine-Bedingung des nächsten Rangs; am Ende einer Ebene die
// Grenze und was dort noch steht. Ohne Modell.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadProductContent } from '../helpers.js';
import { campaign, say, walk, hero, delve, living, CATA } from './patch8_lib.js';
import { registered } from './chain_lib.js';
import { turnBlock } from '../../src/host.js';
import { localBrief } from '../../src/v4/local_context.js';
import { atlasPlaces } from '../../src/v4/geography.js';
import { englishDescription } from '../../src/v4/geography_en.js';
import { regionalProfiles } from '../../src/v4/habitats.js';
import { contextLines } from '../../src/v4/living.js';
import { trackOf } from '../../src/v4/sections.js';

const content = await loadProductContent();
const GERMAN = /[äöüßÄÖÜ]|\b(?:und|der|die|das|mit|für|über|zum|zur|eine?)\b/;
const lastInput = (g) => g.chat.findLastIndex((m) => m.is_user);
const contextOf = (g, settings = {}) => turnBlock(g.chat, lastInput(g), content, settings).context.text;

test('AP-11 K-01: LOCAL SETTING keeps the place\'s own description, in English; every atlas description has its English narrator text', async () => {
    const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    const brief = localBrief(g.state(), [], '');
    assert.match(brief, /Orchards and alders supply Alderwatch with cider and barrel wood\./, brief);
    assert.doesNotMatch(brief, GERMAN, brief);
    const rows = [...atlasPlaces.values()].filter((r) => r.description);
    const missing = rows.filter((r) => !englishDescription(r));
    assert.deepEqual(missing.map((r) => r.id), [], 'an English narrator text for each');
    assert.deepEqual(rows.filter((r) => /[äöüß]/i.test(englishDescription(r))).map((r) => r.id), []);
    // counterexample: a description the table does not know is left out, never told in German
    assert.equal(englishDescription({ description: 'Ein neuer Location am Fluss' }), null);
});

test('AP-11 K-01: the atlas animals are no second source beside the populations; Thornfell (cleft wolf) has no lynx', async () => {
    const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
    const s = structuredClone(g.state());
    const thornfell = atlasPlaces.get('dusk-02');
    assert.deepEqual(regionalProfiles('dusk-02').map((p) => p.species), ['cleft wolf']);
    assert.doesNotMatch(englishDescription(thornfell), /lynx/i);
    // a wilderness under Thornfell: its atlas animals were told until here (showWild)
    const wild = [...atlasPlaces.values()].find((r) => r.type === 'wild' && r.up === 'dusk-02' && r.animals);
    assert.ok(wild, 'a wilderness of Thornfell with atlas animals');
    s.places['loc.test_wild'] = { id: 'loc.test_wild', name: wild.name, kind: 'wilderness', parent: Object.keys(s.places).find((id) => s.places[id].kind === 'realm'), atlas: wild.id, realm: null, tags: [] };
    s.scene.at = 'loc.test_wild';
    const brief = localBrief(s, [], '');
    assert.match(brief, new RegExp(wild.name));
    assert.ok(!brief.includes(wild.animals), `${wild.animals} | ${brief}`);
    assert.doesNotMatch(brief, GERMAN, brief);
});

test('AP-11 I221: his question about his rank brings the engine\'s condition of the next one; other turns do not', async () => {
    const { g } = await registered({ board: null });
    await say(g, 'How much more work before I can move up from Novice?', { type: 'talk', to: null, quote: 'How much more work before I can move up from Novice?' });
    const t = contextOf(g);
    const line = (t.match(/GUILD RANK[^\n]*/) || [''])[0];
    assert.match(line, /from Novice to Proven: 5 full Novice contracts completed \(he has 0; a partial settlement counts for none\) and Power Rank E \(he is F at level \d+; E from level 15\)\. He does not meet it yet\./, line);
    await g.reply('Serra shrugs.', { expected: {}, deltas: [] });
    await say(g, 'I look at the notices on the wall.', { type: 'talk', to: null, quote: 'I look at the notices on the wall' });
    assert.doesNotMatch(contextOf(g), /GUILD RANK/);
});

test('AP-11 I195: at the last part of a level the narrator learns its end, the seal and what still stands there; not before', async () => {
    const g = await campaign(content);
    hero(g);
    await walk(g, CATA, { text: '*I go to the Old Crown Catacombs*', prose: 'The ruined chapel; a stair goes down.' });
    const length = trackOf(living(g, CATA), 1).length;
    await delve(g, 'First Burial Gallery', { bring: false });
    assert.ok(!contextLines(g.state(), content).some((l) => l.startsWith('LEVEL 1 END')), 'part 1 is no end');
    for (let i = 2; i <= length; i++) await delve(g, `Gallery ${i}`, { bring: false });
    const s = g.state();
    assert.equal(s.places[s.scene.at].section, length);
    const end = contextLines(s, content).find((l) => l.startsWith('LEVEL 1 END'));
    assert.ok(end, contextLines(s, content).join('\n'));
    assert.match(end, /this part is the last of level 1: nothing further on this level; the way down to level 2 is here, sealed until the guardian of level 1 falls/);
    assert.match(end, /\(guardian, part \d+\)/, end);
});

import {parseExtraction} from '../../src/v4/extract.js';
import {travelTargetLines} from '../../src/v4/movement.js';
import {slotOfSection} from '../../src/v4/living.js';
import {shortcuts} from '../../src/ui/stage/ways.js';

test('A bypassed group keeps its slot and blocks clear, not a later guardian or the way back', async () => {
    const g = await campaign(content);
    hero(g);
    await walk(g, CATA, {text:'*I go to the Old Crown Catacombs*',prose:'A stair descends.'});
    const x = living(g, CATA), k = trackOf(x,1).length;
    const run = x.run.floors[1], guard = run.slots.at(-1);
    const s = g.state();
    run.slots[0].entities = ['mon.hidden'];
    run.slots[0].met_turn = s.turn;
    s.entities['mon.hidden'] = {id:'mon.hidden',kind:'creature',status:'alive'};
    assert.equal(slotOfSection(s,x,1,k),guard);
    assert.ok(!run.cleared);
    assert.equal(slotOfSection(s,x,1,k-1)?.id === guard.id,false);
    const state = {places:{a:{level:1,section:1}, b:{level:1,section:2}, c:{level:2,section:1}},scene:{history:['c','b']}};
    const travel={situation:{at:'b',root:CATA},options:['a','c'].map(to=>({key:to,to,group:'exits'}))};
    assert.deepEqual(shortcuts(state,travel).map(o=>[o.key,o.label]),[['c','Descend'],['a','Back']]);
    travel.options[1].disabled='sealed';
    assert.deepEqual(shortcuts(state,travel).map(o=>o.key),['a']);
});

test('Section ID for N/X, duplicate report and partial recovery do not invent a passage', () => {
    const section={id:'loc.test.l2_s3',k:3,level:2,root:'loc.test',name:'part 3 of level 2'};
    const outcome={auth:{gos:[{seq:1,section,name:section.name}]}};
    const state={last:{outcome},places:{}};
    assert.ok(travelTargetLines(state,content,outcome).join(' ').includes(section.id));
    assert.match(travelTargetLines(state,content,outcome,true).join(' '),/engine track/);
    const lines=[{type:'answer',step:'1',with:null,met:null},
        {type:'place',name:section.name,ref:'local',known:'here',alaric_here:true},
        {type:'passage',from:section.id,name:'west passage'}];
    const p=parseExtraction(lines.map(x=>JSON.stringify(x)).join('\n'),content.deltaVocab,{}, {1:'go'},{state});
    assert.deepEqual(p.value.expected[1],{with:null,met:null});
    assert.equal(p.dropped,1);
    assert.deepEqual(p.value.deltas.map(x=>x.place),[section.id]);
});
