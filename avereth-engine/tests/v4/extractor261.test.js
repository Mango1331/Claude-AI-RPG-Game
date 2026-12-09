import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import {loadProductContent} from '../helpers.js';
import {parseExtraction} from './adapted/extract.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import {parseExtraction as productParse} from '../../src/v4/extract.js';
import {processReplyAny, runExtraction} from './adapted/runtime.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import {rec} from '../../src/host.js';
import {Chat4} from './harness.js';

const content = await loadProductContent();
const fact = {seq:1,type:'fact',s:'pc',p:'observation',o:'The gate is blue.'};
const report = {expected:{},deltas:[fact]};
const parse = (text, keys = {}) => parseExtraction(text,content.deltaVocab,{},keys);

async function conversation(answers, prose = 'The gate is blue.') {
    const g = new Chat4(content);
    await g.player('Mage');
    await g.player('Flame Lance and Arcane Ward');
    await g.player('What color is the gate?', []);
    const id = g.chat.push({is_user:false,mes:prose,extra:{}}) - 1;
    processReplyAny(g.chat,id,content);
    const calls = [];
    const llm = async req => {
        calls.push(req.purpose);
        const answer = answers.shift();
        if (answer instanceof Error) throw answer;
        return answer;
    };
    await runExtraction(g.chat,id,content,llm);
    await runExtraction(g.chat,id,content,llm);
    return {calls,record:rec(g.chat[id])};
}
// Arch-Paket 4 (§13.7.4): adapted expectation – the one recovery after an answer without any usable line is the
// emergency retry, for an empty answer, a temporary transport error and unusable JSON alike
// Arch-P3/4 (§13.7.1, §13.7.4): old: a plain empty answer ('') was recovered → new: an empty answer to a turn that asks no
// answer line is a clean report of nothing (no retry, nothing booked); the empty answer that ran out at the token limit
// (finish "length") is the one without a usable line and is recovered once
for (const [label,first,next] of [
    ['empty',{content:'',finish_reason:'length'},'extract_emergency'], ['temporary transport',new Error('network failure'),'extract_emergency'],
    ['unusable JSON','{gibberish','extract_emergency'],
]) test('conversation recovers once after '+label, async () => {
    const {calls,record} = await conversation([first,JSON.stringify(report)]);
    assert.deepEqual(calls,['extract',next]);
    assert.equal(record.events.filter(e=>e.t==='fact.asserted').length,1);
    if (label === 'empty') {
        // ADAPTED (Arch-P5, GPT-P34-06): old (Arch-P3/4): a plain '' with nothing asked was a report of nothing → new: an
        // empty answer is no report and gets the one emergency retry like the cut one; the report of nothing is the
        // explicit line {"type":"nothing"} (here the old empty envelope, converted by tools/extract_adapter.mjs)
        const quiet = await conversation([JSON.stringify({expected:{},deltas:[]}),JSON.stringify(report)]);
        assert.deepEqual(quiet.calls,['extract'],'a report of nothing with nothing asked is complete');
        assert.equal(quiet.record.extraction.status,'applied');
        assert.equal(quiet.record.events.filter(e=>e.t==='fact.asserted').length,0);
        const empty = await conversation(['',JSON.stringify(report)]);
        assert.deepEqual(empty.calls,['extract','extract_emergency'],'an empty answer is no report');
    }
});
test('extra root information is audited by name, independent deltas commit once', async () => {
    const old = {...report,memory:{text:'unbooked secret'},deltas:[fact,{seq:2,type:'creature'}]};
    // Arch-P3/4 (§13.7.1, §13.8): the envelope and its root audit (discarded_root) are gone. ADAPTED MOCK: the same answer in
    // JSON Lines, derived from the original: its deltas as lines, its extra root information as an object line of its own.
    // New: that line has no type and is dropped, audited by its line number; the independent fact commits once, the broken
    // creature line is dropped alone; nothing of the extra information is booked (only the audit of the dropped line holds it)
    const text = [old.deltas[0],{memory:old.memory},old.deltas[1]].map(({seq,...line})=>JSON.stringify(line)).join('\n');
    const {record,calls} = await conversation([text]);
    assert.deepEqual(calls,['extract']);
    assert.deepEqual(record.rejected.map(r=>[r.seq,r.rule,r.why.split(':')[0]]),[[2,'schema','line 2'],[3,'schema','line 3']]);
    assert.deepEqual(record.extraction.raw.deltas.map(d=>d.type),['fact']);
    assert.equal(record.events.filter(e=>e.t==='fact.asserted').length,1);
    assert.ok(!JSON.stringify(record.events.filter(e=>e.t!=='delta.rejected')).includes('unbooked secret'));
    assert.equal(parse(text,{'1':'go'}).complete,false);
});
for (const text of [
    '{"expected":{},"deltas":[],"other":{"deltas":[]}}',
    '{"expected":{},"deltas":[],"other":[{"seq":1,"type":"fact"}]}',
    '{"expected":{},"deltas":[],"memory":null,"memory":42}',
    '{"expected":{},"deltas":{},"memory":null}',
    '{"expected":{},"memory":null}',
    '```json\n{"expected":{},"deltas":[],"memory":null}\n```\n```json\n{}\n```',
// Arch-P3/4 (§13.7.1, §13.8): the envelope's own ambiguity checks are gone; the same text answered by a model is no answer of
// the line contract (no line with a type: no usable line, the emergency retry's case). Read by the product parser: the
// test adapter would convert such an envelope into a clean empty answer
]) test('ambiguous or incomplete report remains invalid '+text.slice(15,55),()=>{
    const p = productParse(text,content.deltaVocab,{},{});
    assert.equal(p.valid,false);
    assert.equal(p.usable,0);
});

for (const [label,i] of [['b17-warrior',284],['b18-warrior',64]]) {
    test('archived type aliases receive the canonical schema in '+label+'#'+i,()=>{
        const corpus = JSON.parse(gunzipSync(fs.readFileSync(new URL('../replay/corpus/'+label+'.json.gz',import.meta.url))));
        const raw = JSON.parse(corpus.answers[i][0].content);
        for (const delta of raw.deltas.filter(d=>['creature','object'].includes(d.type))) {
            const canonical = {...delta,type:delta.type+'.new'};
            const run = d => parse(JSON.stringify({expected:{},deltas:[d]}));
            const reference = run(canonical);
            const alias = run(delta);
            // Arch-P3/4 (§13.7.2): creature and object are the line types now; the old canonical name is converted. Old: the
            // same value → new: the same creature/object entry; the band of the old creature.new becomes a position line of
            // its own in the conversion, the alias's band is no field of the creature line and is left out
            assert.deepEqual(alias.value,{...reference.value,deltas:reference.value.deltas.filter(d=>d.type!=='position')});
            assert.ok(reference.value.deltas.filter(d=>d.type==='position').every(d=>d.band===delta.band));
            assert.deepEqual(alias.rejected,reference.rejected);
        }
    });
}
test('person alias and unknown spellings remain subject to the original schema',()=>{
    const run = type => parse(JSON.stringify({expected:{},deltas:[{seq:1,type}]}));
    // Arch-P3/4 (§13.7.2): person is the line type now; the old person.new is converted with its default here:true. Old: the
    // same rejected delta → new: the same rejection (rule and reason) of both
    assert.deepEqual(run('person').rejected.map(r=>r.why),run('person.new').rejected.map(r=>r.why));
    assert.equal(run('person').value.deltas.length,0);
    assert.equal(run('Person').rejected[0].delta.type,'Person');
});
test('a complete person alias enters the scene with the canonical identity', async () => {
    const d = {seq:1,type:'person',ref:'porter',name:'Rosa',role:'porter',desc:['a porter'],
        present:true,relevant:true,threat:false,at:null,band:'SHORT'};
    const {calls,record} = await conversation([JSON.stringify({expected:{},deltas:[d]})], 'Rosa, a porter, steps forward.');
    assert.deepEqual(calls,['extract']);
    assert.equal(record.events.filter(e=>e.t==='entity.created' && e.d.entity.name==='Rosa').length,1);
    assert.equal(record.events.filter(e=>e.t==='scene.entered').length,1);
});
