// Offline-Replay von Ford/River M8. Liest Archiv und Engine, schreibt nur nach stdout.
import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
import {parseArgs} from 'node:util';

const {values: {root, engine}} = parseArgs({options: {
    root: {type: 'string', default: '/workspace/nar'},
    engine: {type: 'string', default: '/workspace/ow/avereth-engine'}
}});
const src = (file) => import(pathToFileURL(resolve(engine, 'src', file + '.js')).href);
const {loadContentPack, templateFor} = await src('content');
const {normText} = await src('util');
const {foldChat} = await src('host');
const {extractionRequest, applyExtraction} = await src('v4/runtime');
const {parseExtraction} = await src('v4/extract');
const {fitsDanger} = await src('v4/pulse_encounter');
const {attackCommitted} = await src('v4/envelope');
const {sceneHandle} = await src('v4/scene_handles');
const saved = (value) => JSON.parse(JSON.stringify(value));
function records(run, suffix) {
    const name = 'tape.jsonl.gz.raw.jsonl' + suffix;
    for (const dir of ['', 'kampagnen']) {
        const path = resolve(root, dir, run, name);
        const data = existsSync(path) ? readFileSync(path) :
            existsSync(path + '.gz') ? gunzipSync(readFileSync(path + '.gz')) : null;
        if (data) return data.toString('utf8').trim().split(/\r?\n/).map(line => JSON.parse(line));
    }
    throw new Error('Nicht gefunden: ' + resolve(root, run, name));
}
for (const run of ['Ford', 'River']) {
    const content = await loadContentPack(async name => JSON.parse(readFileSync(resolve(engine, 'content', name), 'utf8')));
    const base = records(run, '').slice(1, 10); // Metadaten entfernen, nur M0 bis M8
    const receipts = records(run, '.receipts');
    const narrator = receipts.findIndex(row => row.role === 'narrator' && row.response.text.trim() === base[8].mes.trim());
    assert.ok(narrator >= 0);
    const receipt = receipts[narrator + 1];
    assert.equal(receipt.role, 'extract');
    const original = base[8].extra.avereth;
    const {v, text_hash, narration, extraction} = original;
    base[8].extra.avereth = {v, text_hash, narration, events: [], corrections: [], extraction: {status: 'pending', version: extraction.version}};
    const req = extractionRequest(base, 8, content);
    assert.ok(req);
    assert.deepEqual(saved(req.messages), receipt.request.messages);
    const pulse = req.state.last.outcome.auth.pulse;
    const parsed = parseExtraction(receipt.response.text, req.vocab, req.ids, req.expectedKeys,
        {sceneRequired: req.sceneRequired, startScene: req.startScene, state: req.state, content, explicitArrivals: req.sceneRequired, reply: base[8].mes});
    assert.deepEqual(saved(parsed.value), extraction.raw);
    const threats = parsed.value.deltas.filter(d => d.type === 'person' && d.threat);
    assert.equal(threats.length, 1);
    const person = threats[0], id = 'npc.' + person.ref;
    const actor = original.events.find(e => e.t === 'entity.created' && e.d.entity.id === id).d.entity;
    const text = [...actor.descriptors, actor.traits].filter(Boolean).join(' ');
    const cue = receipts[narrator].request.messages.flatMap(m => m.content.split('\n')).find(line=>line.includes('Cast — 1 × bandit.'));
    assert.ok(cue);
    console.log(JSON.stringify({run, M:8, S:receipt.id.split('/').at(-2), extractLine:narrator+2, cue,
        pulse: {exposure:pulse.exposure, open:pulse.open, kind:pulse.kind, group:pulse.encounter.group},
        id, role:person.role, roleOnly:templateFor(content,person.role)?.id, descriptorText:text,
        hits:content.templateDescriptors.filter(entry => templateFor({...content, templateDescriptors:[entry]},text))}));
    for (const forced of [false,true]) {
        // Nur dieser vollständige Eingabetext erhält beim Lookup Vorrang. Kein globaler Wechsel für poacher oder woodsman.
        const pack = forced ? {...content,templateDescriptors:[[normText(text),'bandit'], ...content.templateDescriptors]} : content;
        const chat = structuredClone(base);
        const result = applyExtraction(chat, 8, pack, structuredClone(parsed), {hash:req.hash, ms:extraction.ms, repaired:extraction.repaired});
        assert.ok(result.applied);
        const replay = chat[8].extra.avereth;
        if (!forced) {
            assert.deepEqual(saved(replay.events), original.events);
            assert.deepEqual(saved(replay.rejected), original.rejected);
        }
        const fold = foldChat(chat);
        assert.equal(fold.errors?.length ?? 0, 0);
        const npc = fold.state.entities[id];
        assert.equal(npc.template, forced ? 'bandit' : actor.template);
        const events = replay.events;
        const handle = sceneHandle(fold.state,pack,id);
        const outcome = events.find(e=>e.t==='pulse.outcome').d;
        console.log(JSON.stringify({run, mode:forced?'nur Template bandit':'Original geprüft', events:events.length,
            handle, level:npc.level ?? null, facts:events.filter(e=>e.t==='fact.asserted' && e.d.fact.s===id).map(e=>[e.d.fact.p,e.d.fact.o]),
            template:npc.template, fitsDanger:fitsDanger(req.state,pulse.encounter,npc,new Set()),
            threat:events.find(e=>e.t==='scene.tactical' && e.d.id===id)?.d.threat,
            rejections:replay.rejected || [], combat:events.filter(e=>/^(combat|encounter)\./.test(e.t)),
            encounter:!!fold.state.encounter, pendingIntent:fold.state.pending_intents?.[id] ?? null,
            pendingCombat:fold.state.pending_combat ?? [], pulse:outcome.persisted}));
        if (forced && run === 'River') {
            // Separate Funktionsprobe mit der einen Rolle als Alias. Ändert keinen Replay.
            const check = prose => attackCommitted(prose, null, [person.role], ['Wilmot Beckett','Cider Vole A']);
            const phrase = 'the way a poacher covers it, silent and fast, angling to come at them';
            assert.ok(base[8].mes.includes(phrase));
            console.log(JSON.stringify({run,phrase, text:check(base[8].mes), excerpt:check(phrase),
                withoutComeAt:check(base[8].mes.replace('come at','approach'))}));
        }
    }
}
