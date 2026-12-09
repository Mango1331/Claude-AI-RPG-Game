// .281 Etappe 4 Teil A – evidence of a name and of a statement (GPT diff review .280 GPT-280-03/04; ENT-309, ENT-314;
// Kanon §2 Namenswissen). One decision of who receives a name of his from his own message, for the engine's own
// self-introduction (engine.js selfIntro/discloseName) and the reply's learn path (knowledge.js pcNameSourceCheck, the
// caller delta.js): an open introduction reaches every legitimate listener (no exclusivity of an address), a whisper
// to the one he names only that one, his writing only its reader (named by his message, the only one here, or shown
// reading it in the reply), never someone his hiding shuts out; a written name his own clause denies is none. A report's verbatim copy of a quote (thread.said) binds speaker and
// moment, never the content: the quote must say the statement, not its opposite.
// Fixture: the User22 originals (tests/v4/fixtures). "until .280" marks a case red on 502b4c76.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { foldChat } from '../../src/host.js';
import { applyEvent } from '../../src/state.js';
import { reportToEvents } from '../../src/delta.js';
import { applyWorld } from './adapted/world.js'; // ADAPTED MOCK (Arch-P4): old-contract answers converted (tools/extract_adapter.mjs)
import { selfIntro } from '../../src/engine.js';
import { pcNameSourceCheck, spokeBeforeLeaving, PC_NAME_FACT } from '../../src/knowledge.js';

const content = await loadProductContent();
const chat = gunzipSync(fs.readFileSync(new URL('./fixtures/user22_277.jsonl.gz', import.meta.url))).toString().split('\n').filter(Boolean).slice(1).map((l) => JSON.parse(l));
const MAREN = 'npc.maren', DOLE = 'npc.dole', TOBIN = 'npc.r281_porter';
const base = foldChat(chat, 54).state;
/** The Guild hall at User22 M54 (Maren the clerk, Dole his companion) with a porter, Tobin; nobody knows a name of his. */
function hall(input = '') {
    const s = structuredClone(base);
    s.entities[TOBIN] = { ...structuredClone(s.entities[MAREN]), id: TOBIN, name: 'Tobin', known_name: undefined, descriptors: ['porter'] };
    s.scene.present.push(TOBIN);
    for (const who of [MAREN, DOLE, TOBIN]) delete s.knowledge?.[who];
    s.last = { ...s.last, input };
    return s;
}
const HERE = [MAREN, DOLE, TOBIN];
/** Who the engine tells at turn end (its own self-introduction). */
function engineTells(s) {
    const t = structuredClone(s), out = [];
    selfIntro(t, (e) => { applyEvent(t, e); if (e.t === 'knowledge.gained' && e.d.about === PC_NAME_FACT) out.push(e.d.who); }, content.start.pc.full_name);
    return out.sort();
}
/** Whom the learn path lets learn "Alaric" from him (a report naming him as the source). */
const learnPath = (s, prose = 'The hall is quiet.') => HERE.filter((who) => pcNameSourceCheck(s, who, 'given', { from: 'pc', input: s.last.input, present: s.scene.present, prose }).source === 'told:pc').sort();
const decision = (input, prep = () => {}, prose = undefined) => { const s = hall(input); prep(s); return { engine: engineTells(s), learn: learnPath(s, prose) }; };

// ------------------------------------------------------------------------------------------------ GPT-280-03
test('GPT-280-03: one recipient decision for engine and learn path – a whisper to the one he names, overhearing in the open, his hiding', () => {
    // a whisper to Maren is for Maren: Dole and Tobin, here and not addressed, learn nothing in either path
    for (const input of ['I whisper to Maren that my name is Alaric.', '"My name is Alaric," I whisper to Maren.']) {
        assert.deepEqual(decision(input), { engine: [MAREN], learn: [MAREN] }, `until .280: the learn path let Dole and Tobin learn it (${input})`);
    }
    // the decision through the real caller (delta.js): a report of Tobin learning it from him is refused
    const s = hall('I whisper to Maren that my name is Alaric.');
    const r = reportToEvents({ learn: [{ who: TOBIN, s: 'Alaric', p: 'name', o: 'Alaric', how: 'told', from: 'pc' }] }, s, content, { msg: 109, prose: 'Alaric leans to Maren and whispers.' });
    assert.match(r.rejected.map((x) => x.reason).join(' | '), /nobody here gave npc\.r281_porter the name "Alaric": .*a whisper is for the one he names/, 'until .280: told:pc');
    // protection: an address in the open is no exclusivity – the engine tells the one he addresses, whoever is here and
    // overhears it may be reported (legitimate public speech stays)
    assert.deepEqual(decision('I tell Maren that my name is Alaric.'), { engine: [MAREN], learn: HERE.slice().sort() });
    assert.deepEqual(decision('Maren, my name is Alaric.'), { engine: [MAREN], learn: HERE.slice().sort() });
    assert.deepEqual(decision('Hello, everyone. My name is Alaric.'), { engine: HERE.slice().sort(), learn: HERE.slice().sort() });
    // protection: hidden, only his own party here hears him (Dole follows him); a stranger learns nothing in either path
    const hidden = (s) => { s.scene.concealed = ['pc']; };
    assert.deepEqual(decision('My name is Alaric.', hidden), { engine: [DOLE], learn: [DOLE] });
    assert.deepEqual(decision('I whisper to Tobin that my name is Alaric.', hidden), { engine: [], learn: [] }, 'until .280: Dole had in the learn path what he whispered to Tobin');
    // protection: an unaware listener hears nothing
    assert.deepEqual(decision('Hello, everyone. My name is Alaric.', (s) => { s.scene.awareness[TOBIN] = 'unaware'; }), { engine: [DOLE, MAREN].sort(), learn: [DOLE, MAREN].sort() });
});

test('GPT-280-03: a written introduction is read by its reader (named, the only one here, shown reading it), not by the room; a name his clause denies is none', () => {
    // writing is not public: with several people here and nobody named, nobody has it from the paper alone ...
    assert.deepEqual(decision('*I write "Alaric" on a scrap of paper.*'), { engine: [], learn: [] }, 'until .280: the learn path let everyone here learn it');
    // ... only the one the reply shows reading it (the source model's reading, told as happening, not denied)
    assert.deepEqual(decision('*I write "Alaric" on a scrap of paper.*', undefined, 'Maren reads the scrap and nods.'), { engine: [], learn: [MAREN] }, 'until .280: Dole and Tobin too');
    assert.deepEqual(decision('*I write "Alaric" on a scrap of paper.*', undefined, 'Maren pockets the scrap without reading it.'), { engine: [], learn: [] }, 'until .280: everyone here');
    // protection (testrun_v8 M9/M10, tests/testrun_v8/live.test.js): the clerk who takes it and marks the register reads it
    assert.deepEqual(decision('*i write down Alaric Red - 18 - no feud*', undefined, 'Maren takes the coins, marks the register, and stamps the copper plate.'), { engine: [], learn: [MAREN] }, 'Maren still reads it; until .280 Dole and Tobin too');
    // his message names the reader: that one reads it
    assert.deepEqual(decision('*I write "Alaric" on a scrap of paper and pass it to Tobin.*'), { engine: [TOBIN], learn: [TOBIN] }, 'until .280: Maren and Dole in the learn path');
    assert.deepEqual(decision('*I sign the ledger as Alaric* Here, Maren.'), { engine: [MAREN], learn: [MAREN] }, 'until .280: Dole and Tobin in the learn path');
    // a denial in his own writing clause: no writing of the name, for either path
    for (const input of ['*I sign the ledger, but not as Alaric.*', "*I write a name on the slip and it isn't Alaric* Here, Maren."]) {
        assert.deepEqual(decision(input), { engine: [], learn: [] }, `until .280: written – Maren learned it (${input})`);
    }
    // protection: the only person here reads what he writes for them (unit/report.test.js: the clerk's registration form)
    const alone = (s) => { s.scene.present = s.scene.present.filter((id) => id === 'pc' || id === MAREN); };
    assert.deepEqual(decision('*I write "Alaric" on the registration form*', alone), { engine: [MAREN], learn: [MAREN] });
    // protection: a document of his actually read is a source for its reader only (the source model's reading)
    const s = hall();
    assert.equal(pcNameSourceCheck(s, TOBIN, 'given', { from: 'obj.guild_plate', present: s.scene.present, prose: 'Tobin reads the Guild plate.' }).source, 'read:obj.guild_plate');
    assert.ok(pcNameSourceCheck(s, TOBIN, 'given', { from: 'obj.guild_plate', present: s.scene.present, prose: 'Tobin takes the Guild plate without reading it.' }).why);
});

// ------------------------------------------------------------------------------------------------ GPT-280-04
const NEG = '"I will not join tomorrow," Dole said. Dole walked out.';
test('GPT-280-04: the verbatim copy (thread.said) binds speaker and moment; the quote must still say the statement, not its opposite', () => {
    const s = hall();
    const went = (prose, statement, said = null) => spokeBeforeLeaving(s, DOLE, prose, s.scene.present, statement, said);
    assert.equal(went(NEG, 'Dole will join Alaric tomorrow', 'I will not join tomorrow'), false, 'until .280: true (full quote)');
    assert.equal(went(NEG, 'Dole will join Alaric tomorrow', 'will not join'), false, 'until .280: true (shortened quote)');
    assert.equal(went(NEG, 'Dole will join Alaric tomorrow', 'join tomorrow'), false, 'until .280: true (a copy leaving out the denial)');
    // protection: without a copy (.280), the refusal reported as such, a paraphrase of the same sense, after leaving
    assert.equal(went(NEG, 'Dole will join Alaric tomorrow'), false);
    assert.equal(went(NEG, 'Dole will not join Alaric tomorrow', 'I will not join tomorrow'), true);
    assert.equal(went('"Count me in tomorrow, at first light," Dole said. Dole walked out.', 'Dole agrees to come along', 'Count me in tomorrow'), true);
    assert.equal(went('"I won\'t stay for supper. Count me in tomorrow," Dole said. Dole walked out.', 'Dole agrees to come along', 'Count me in tomorrow'), true, 'the sentence that holds the copy decides, not another one of the quote');
    assert.equal(went('Dole walked out. "Count me in tomorrow," Dole said.', 'Dole agrees to come along', 'Count me in tomorrow'), false);
    // the reader (world.js): a reporter gone in this reply keeps only a thread his own words before going say
    const thread = (quote, text, said) => applyWorld(structuredClone(base), content, { scene: base.scene.at, expected: {}, deltas: [
        { seq: 1, type: 'leave', who: DOLE },
        { seq: 2, type: 'thread', reporter: DOLE, id: null, text, kind: 'request', status: 'open', recall_at: null, player_words: null, who: [DOLE, 'pc'], said },
    ] }, { msg: 109, prose: `Dole paused at the door. "${quote}," Dole said. The door swung shut behind him.` });
    const offer = 'Dole offers to guide Alaric through level two';
    assert.ok(thread('I will not guide you through level two', offer, 'I will not guide you through level two').rejected.some((x) => x.rule === 'thread_source'), 'until .280: the opposite kept as his offer');
    const kept = thread('I will guide you through level two', offer, 'I will guide you through level two');
    assert.ok(!kept.rejected.some((x) => x.rule === 'thread_source'), kept.rejected.map((x) => x.why).join(' | '));
    assert.ok(kept.events.some((e) => e.t === 'thread.set' && /guide Alaric through level two/.test(e.d.thread.text)));
});
