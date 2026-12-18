// Offline-Nachweis für User36 auf 5beeb9e77a235e91e4f35de2025a620cbb541d66.
// node FE-u36.mjs VERZEICHNIS/avereth-engine [EVENTS_JSON CHAT_JSONL]
// Ohne Originaldateien läuft nur die Rekonstruktion des Anfangsbretts.
import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { strict as assert } from 'node:assert';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';

const [root, eventFile, chatFile] = process.argv.slice(2);
assert(root && !!eventFile === !!chatFile, 'Benötigt das Engine-Verzeichnis und optional beide Originaldateien.');
const source = path => import(pathToFileURL(resolve(root, 'src', path)).href);
const { loadContentPack } = await source('content.js');
const { fold, applyEvent } = await source('state.js');
const { startCampaign, playerTurn } = await source('engine.js');
const { planBoard, familiesOf, contractReward } = await source('v4/quests/index.js');
const { acceptPassive } = await source('v4/passive_growth.js');
const { completeContract } = await source('v4/guild.js');
const { fieldAction, fieldChoices } = await source('v4/field_action.js');
const { recoveryEvents } = await source('v4/commands.js');
const content = await loadContentPack(name => JSON.parse(readFileSync(resolve(root, 'content', name))));
const seed = 3254297834;
const start = fold(startCampaign(content, { seed, firstMessage: 'Location: outside Glassmere, Valedorn Crown', xpMultiplier: 1.5 }));
const board = planBoard(start, content, { branch: 'loc.glassmere', rank: 'Novice', day: 1 }, familiesOf(content));
const prices = board.offers.map(o => [o.frame.title, o.level, o.scope, contractReward(content, o), contractReward(content, o, start)]);
assert.deepEqual(prices.at(-1), ['A living specimen · Starshade', 12, 0.7, { pay_gold: 525, xp: 1800 }, { pay_gold: 525, xp: 2700 }]);
console.log(JSON.stringify({ seed, columns: ['offer', 'level', 'scope', 'base', 'test'], prices }, null, 2));
if (!eventFile) process.exit(0);

function checked(file, expected) {
    const data = readFileSync(file);
    assert.equal(createHash('sha256').update(data).digest('hex'), expected, 'Original gemäß Manifest, Fortsetzung 03 erforderlich.');
    return data.toString('utf8');
}
const rows = JSON.parse(checked(eventFile, '4f52ae8d442f8ba53f88e394d4a90623193c04af64e091448b255b6a236e69f8'));
const chat = checked(chatFile, '72d6e42deedaeff7633d07c05c4bdbe4f37b6cd126add6dbf47847a52581f184')
    .trim().split(/\r?\n/).slice(1).map(line => JSON.parse(line).extra?.avereth?.events ?? []);
const log = rows.flatMap(r => r.events);
const events = i => rows.find(r => r.i === i).events;
const at = i => fold(rows.filter(r => r.i <= i).flatMap(r => r.events));
const event = (i, t) => events(i).find(e => e.t === t);
assert.deepEqual([chat.length, rows.length, log.length], [139, 105, 1108]);
for (const r of rows.slice(0, -1)) assert.deepEqual(chat[r.i], r.events);
assert.deepEqual(chat[138], []);
assert.deepEqual(events(138).map(e => e.t), ['dungeon.booked', 'extract.applied']);
const meta = event(0, 'campaign.started').d;
assert.deepEqual([meta.seed, meta.xp_multiplier, meta.engine_version], [seed, 1.5, '4.3.0-c.6.6.311']);
const offered = i => events(i).filter(e => e.t === 'quest.created').map(e => e.d.quest);
assert.deepEqual(offered(5).map(q => [q.title, q.level, q.settle.full]), prices.map(([name, level, , , test]) => [name, level, test]));
const id = 'quest.a_living_specimen_starshade';
const capture = offered(5).find(q => q.id === id);
const rescue = offered(111).find(q => q.id === 'quest.before_the_fever_rises_starshade');
const route = q => [q.objectives[0].block, q.objectives[0].from, q.objectives[0].to];
assert.deepEqual(route(capture), route(rescue));
assert.deepEqual(rescue.settle.full, {pay_gold: 135, xp: 900});
assert.deepEqual(offered(111).find(q => q.family === 'hunt').settle.full, {pay_gold: 475, xp: 2700});
assert.deepEqual([93, 96, 97, 100].map(i => event(i, 'time.advanced').d.minutes), [120,175,10,175]);
assert.equal(rows.filter(r => r.i >= 91 && r.i <= 101).flatMap(r => r.events).some(e => e.t === 'encounter.started'), false);
const catchEvents = s => fieldAction(s, content, 'catch bark walker', () => ({}), []).events;
const check = list => list.find(e => e.t === 'check.recorded');
assert.deepEqual(check(catchEvents(at(96))), event(97, 'check.recorded'));
const specimen = event(96, 'entity.created').d.entity.id;
assert.deepEqual([97, 100].map(i => at(i).entities[specimen].custody), ['pc', 'guild']);

// Nur für die Fehlversuchsprobe einen anderen Würfelstand setzen. Kein ursprünglicher Spielzug.
const alternative = at(96);
alternative.rng.n = 42;
const fail = catchEvents(alternative);
assert.deepEqual([check(fail).d.roll, check(fail).d.success], [92, false]);
const next = fold(fail, alternative);
assert(fieldChoices(next).some(o => o.command === '#field catch bark walker'));
const retry = catchEvents(next);
assert.deepEqual([check(retry).d.roll, check(retry).d.success], [37, true]);
assert.equal(fold(retry, next).clock.minute - at(96).clock.minute, 20);

const hand = fold(events(101).slice(0, 2), at(100)), booked = [];
const pay = () => completeContract(hand, content, hand.quests[id], e => { booked.push(e); applyEvent(hand, e); }, { step: 1, c: true });
assert.equal(pay().ok, true);
assert.deepEqual(booked, events(101).slice(2, 2 + booked.length));
const count = booked.length;
assert.equal(pay().ok, false);
assert.equal(booked.length, count);
assert.deepEqual([hand.entities.pc.sheet.gold, hand.entities.pc.sheet.level, hand.entities.pc.sheet.xp], [736,13,1081]);
const sum = (type, key) => log.filter(e => e.t === type).reduce((n,e) => n + e.d[key], 0);
assert.deepEqual([sum('coin.changed', 'delta'), sum('xp.changed', 'amount')], [709,10051]);

// Ab M105 Annahme variieren. Kampf und Rast M129 neu rechnen, übrige Welt- und Reiseereignisse konstant halten.
function replay(accept) {
    let s = at(104);
    const hp = [];
    for (const { i, events: block } of rows.filter(r => r.i >= 105 && r.i <= 137)) {
        if (i === 105 && accept) {
            const gain = acceptPassive(s, content, 'dec.passive.trial_enc_t20');
            assert.equal(gain.gained.passive, 'dyn.passive_unbroken_stance');
            s = fold([block[0], ...gain.events], s);
        } else if ([117,119,121,123,125,135,137].includes(i)) {
            const records = event(i, 'outcome.recorded').d.outcome.records;
            const pc = kind => records.find(x => x.actor === 'pc' && x.kind === kind);
            const { target, skill } = pc('attack');
            const intent = { kind: 'attack', target, skill };
            if (pc('move')) intent.phase = [{ kind: 'move', dir: pc('move').dir }, { ...intent }];
            const result = playerTurn(s, content, block[0].d.input, { intent, c: true });
            if (!accept) assert.deepEqual(result.outcome.records, records);
            s = result.state;
        } else if (i === 129) {
            for (const e of block) {
                if (e.t === 'resource.changed') continue;
                if (e.t === 'time.advanced') s = fold(recoveryEvents(s, content, e.d.minutes, e.d.why).events, s);
                applyEvent(s, e);
            }
        } else {
            s = fold(block, s);
            continue;
        }
        if (!accept) {
            const actual = at(i);
            assert.deepEqual([s.entities.pc.sheet.hp, s.rng.n], [actual.entities.pc.sheet.hp, actual.rng.n]);
        }
        if (i !== 105) hp.push(s.entities.pc.sheet.hp);
    }
    if (accept) assert.equal(s.encounter.round, 3);
    return hp;
}
const original = replay(false), accepted = replay(true);
assert.deepEqual(original, [156,79,61,30,30,66,15,0]);
assert.deepEqual(accepted, [156,79,66,42,42,78,43,21]);
console.log(JSON.stringify({ checked: 'M0–138', gold: 525, xp: 2700, repeated: false,
    retryCounterfactual: [92, 37], messages: [117,119,121,123,125,129,135,137], original, accepted, openRound: 3 }));
