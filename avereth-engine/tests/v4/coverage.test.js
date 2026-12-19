// The vocabularies and the code agree in both directions: every command the interpreter may write
// (content/commands.json) has a handler and every handler a command; every delta the extractor may write
// (content/deltas.json) has a world handler and every handler a delta; every answer a command handler expects from the
// extractor (expectedKeys) has its shape in the vocabulary, the extractor's prompt and its schema, and the world
// applier reads it (a sell once fell back to {done} and could never be booked: delta-0.3).
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { loadContent, ROOT } from '../helpers.js';
import { COMMAND_TYPES } from '../../src/v4/commands.js';
import { expectedShape, expectedText } from '../../src/v4/extract.js';

const content = await loadContent();
const source = (file) => fs.readFileSync(path.join(ROOT, file), 'utf8');

test('every command of the vocabulary has a handler, and every handler a command', () => {
    // Handel Stufe 3: offer.accept is the engine's own booking step (the HUD's bound choice, a confirmed card, consentOf's
    // book), no command of the planner's vocabulary any more
    // .318: ammo.load and ammo.recover are the engine's own steps of the panel command #quiver (no time, no narrated
    // turn), no command of the planner's vocabulary: the model contracts stay unchanged
    const OWN = ['offer.accept', 'ammo.load', 'ammo.recover'];
    assert.deepEqual([...COMMAND_TYPES].filter((t) => !OWN.includes(t)).sort(), content.commandVocab.commands.map((c) => c.type).sort());
    for (const t of OWN) assert.ok(COMMAND_TYPES.includes(t), t);
});

// Arch-P4 (rewritten, line contract): five line types are translated into the world's steps before they are applied –
// the parser's internalLine (src/v4/extract.js) and the person line's personSteps (src/v4/world.js); every other line type
// is its own step
const LINE_STEPS = {
    person: ['person.new', 'person.named', 'enter', 'leave', 'person'], gone: ['leave'], creature: ['creature.new'],
    object: ['object.new', 'object.mark'], object_moved: ['object.move'], place: ['place.reported', 'guild.branch'],
};
test('every line type of the vocabulary has a world handler (directly or through its steps), and every handler a line type', () => {
    const src = source('src/v4/world.js');
    const body = src.slice(src.indexOf('switch (d.type)'));
    const cases = [...new Set([...body.slice(0, body.indexOf('default:')).matchAll(/case '([a-z_.]+)'/g)].map((m) => m[1]))].sort();
    const steps = [...new Set(content.deltaVocab.deltas.flatMap((d) => LINE_STEPS[d.type] || [d.type]))].sort();
    assert.deepEqual(cases, steps);
    const ex = source('src/v4/extract.js'), steps4 = src.slice(src.indexOf('function personSteps'), src.indexOf('function personIdentity'));
    for (const [line, internal] of Object.entries(LINE_STEPS)) {
        for (const t of internal) {
            assert.ok(line === 'person' ? steps4.includes(`type: '${t}'`) : ex.includes(`type: '${t}'`), `${line} → ${t}: the translation names the step`);
        }
    }
});

test('every answer a command handler expects has its shape in the vocabulary, the extractor prompt and schema, and the world reads it', () => {
    const types = [...new Set([...source('src/v4/commands.js').matchAll(/expectedKeys\[[^\]]+\] = '([a-z_.]+)'/g)].map((m) => m[1]))].sort();
    assert.deepEqual(types, Object.keys(content.deltaVocab.expected).sort(), 'no expectation without a shape, no shape nobody asks for');
    const world = source('src/v4/world.js');
    for (const t of types) {
        const shape = Object.keys(content.deltaVocab.expected[t].shape).sort();
        const schema = expectedShape(t); // Arch-P4: the answer line's schema (no envelope schema any more)
        assert.deepEqual(Object.keys(schema.properties).sort(), shape, `${t}: the schema asks what the vocabulary names`);
        assert.ok(!expectedText(content.deltaVocab, { 1: t }).includes('did it happen'), `${t}: the prompt names its shape, not the fallback`);
        assert.ok((t === 'desk' ? world.includes('expected[k]?.handled_by') : world.includes(`type === '${t}'`)), `${t}: the world applier reads the answer`);
    }
});
