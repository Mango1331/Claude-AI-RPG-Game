// Run with Node.js 24 and a checkout/export of product commit 0f3ef322:
// node user26.mjs /path/to/avereth-engine > user26.json
// Only the script's stdout is written. All replies, including repairs, are supplied locally.
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';

if (!process.argv[2]) throw Error('Pass the avereth-engine directory at 0f3ef322');
const engine = path.resolve(process.argv[2]);
const load = name => import(pathToFileURL(path.join(engine, name)));
const { content, playTurn, observe, assertAK1, assertAK2, EXTRACT } = await load('tests/helpers/movement_chain.js');
const { endOpen } = await load('src/v4/turn_end.js');
const { foldChat, rec } = await load('src/host.js');
const { availableActions, validateActionSelection } = await load('src/action_input.js');
const F = JSON.parse(gunzipSync(readFileSync(path.join(engine, 'tests/v4/fixtures/user26_286_originals.json.gz'))));
const original = n => F.answers[n];
const parsed = n => JSON.parse(original(n).content);
const seq = list => list.map((d, i) => ({...d, seq: i + 1}));
const extract = data => [EXTRACT(data), EXTRACT(data)]; // if requested, repeat exactly the same material for the repair
const targets = s => availableActions(s, content).targets.map(({id, label, band}) => ({id, label, band}));
async function end(turn) {
    const o = await observe(turn.chat, turn.x);
    assertAK1(o); assertAK2(o);
    const r = o.record;
    const outcome = rec(turn.chat[turn.u]).events.findLast(e => e.t === 'outcome.recorded')?.d.outcome;
    return {
        at: o.state.scene.at, present: o.state.scene.present, targets: targets(o.reloaded),
        search: outcome?.search_checks ?? [], calls: turn.asked,
        rejected: (r?.rejected ?? []).map(({type, rule}) => [type, rule]),
        extracted: r?.extraction?.status ?? null,
        endOpen: endOpen(r?.end), turnEnd: r?.end ?? null,
        corrections: o.corrections, nextWhere: o.where[0], savedRoundTrip: true,
    };
}
async function guild(variant) {
    const x = parsed(1);
    if (variant === 'without_arrive') x.deltas = seq(x.deltas.filter(d => d.type !== 'arrive'));
    if (variant === 'without_people') x.deltas = seq(x.deltas.filter(d => d.type !== 'person.new'));
    const first = await playTurn(F.chat.slice(0,5), F.chat[5], F.chat[6], {plan:[original(15)], extract:extract(x)});
    const second = await playTurn(first.chat,F.chat[7],F.chat[8], {plan:[original(8)], extract:extract(original(10).content)});
    const third = await playTurn(second.chat,F.chat[9],F.chat[10], {plan:variant === 'without_arrive' ? [original(11),original(11)] : [original(11)], extract:extract(original(13).content)});
    const out = [];
    for (const t of [first,second,third]) {
        const s = foldChat(t.chat).state;
        const o = rec(t.chat[t.u]).events.findLast(e => e.t === 'outcome.recorded')?.d.outcome;
        out.push({...await end(t), membership:s.guild.membership, offers:Object.keys(s.offers ?? {}), actions:o?.actions ?? [],
            quests:Object.values(s.quests).map(q => [q.status, !!q.shown])});
    }
    return out;
}
async function hunt(variant, prefix = F.chat.slice(0,23)) {
    const x = parsed(33);
    if (variant === 'without_creature') x.deltas = seq(x.deltas.filter(d => d.type !== 'creature.new'));
    if (variant === 'only_time') x.deltas = seq(x.deltas.filter(d => d.type === 'time'));
    // Fault injection. The real M24 neither reports nor authorizes a Dungeon arrival.
    // The inserts have the same material; only the position relative to the encounter differs.
    if (variant.startsWith('refused_')) {
        const away = {type:'arrive', at:'loc.mossback_warrens', evidence:'Alaric walked on along the bank', open:true};
        x.deltas.splice(variant === 'refused_after' ? 3 : 1, 0, away);
        // Oracle controls: a source or destination binding is GIVEN to the resolver.
        // No claim that a model can infer it accurately, or that a scope overlap proves it.
        if (variant.endsWith('_source') || variant.endsWith('_destination')) {
            for (const d of x.deltas.filter(d => ['creature.new','aware'].includes(d.type))) {
                d.scene = variant.endsWith('_source') ? foldChat(prefix).state.scene.at : away.at;
            }
        }
        x.deltas = seq(x.deltas);
    }
    const t = await playTurn(prefix,F.chat[23],F.chat[24],{plan:[original(31)],extract: variant === 'no_answer' ? [] : extract(x)});
    const info = await end(t);
    const s = foldChat(t.chat).state;
    const target = targets(s).find(t => t.label === 'Ditch Serpent B');
    // Bind the actual folded/HUD id, since the extractor's free ref is normalized by World.
    const action = target && {...F.chat[19].extra.avereth_action_input.selection, target:target.id};
    return {...info, followUpAttack:!!action && validateActionSelection(action,s,content).ok,
        clock:s.clock.minute, newPlaces:Object.keys(s.places).filter(id => !foldChat(prefix).state.places[id])};
}
const guildCases = {};
for (const v of ['original','without_arrive','without_people']) guildCases[v] = await guild(v);
const huntCases = {};
for (const v of ['original','without_creature','only_time','no_answer','refused_before','refused_after','refused_before_source','refused_before_destination']) huntCases[v] = await hunt(v);
const beforeHunt = [];
let prefix = F.chat.slice(0,17);
for (const [u,p,x] of [[17,[original(23)],[original(25),original(26)]],[19,[],[original(28)]],[21,[],[original(30)]]]) {
    const t = await playTurn(prefix,F.chat[u],F.chat[u+1],{plan:p,extract:x});
    beforeHunt.push(await end(t));
    prefix = t.chat;
}
const chained = await hunt('original',prefix);
assert.equal(guildCases.original[2].membership?.registered_name, 'Alaric Red');
assert.equal(guildCases.without_arrive[2].membership, null);
assert.equal(guildCases.without_people[2].membership?.registered_name, 'Alaric');
assert.ok(huntCases.original.followUpAttack && chained.followUpAttack);
assert.equal(huntCases.only_time.followUpAttack, false);
assert.deepEqual(huntCases.only_time.rejected, []);
assert.equal(huntCases.only_time.extracted, 'applied');
assert.equal(huntCases.no_answer.extracted, 'failed');
assert.equal(huntCases.refused_before.followUpAttack, false);
assert.equal(huntCases.refused_after.followUpAttack, true);
assert.equal(huntCases.refused_before_source.followUpAttack, true);
assert.equal(huntCases.refused_before_destination.followUpAttack, false);
console.log(JSON.stringify({product:'0f3ef322f27c564376176ebaa9c7a9d671284f9a',fixture:F.source,guildCases,huntCases,beforeHunt,chained},null,2));
