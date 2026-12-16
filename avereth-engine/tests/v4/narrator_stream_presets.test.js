// .302 streaming: the narrator presets stream the narrator's answer; planner, extractor and the other structured calls
// never stream (their own request says stream: false, the generateRaw fallback is SillyTavern's 'quiet' request).
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const dir = new URL('../../presets/', import.meta.url);

test('every shipped narrator preset streams', () => {
    const files = readdirSync(dir).filter((f) => f.endsWith('.json'));
    assert.ok(files.length >= 3, files.join(', '));
    for (const f of files) assert.equal(JSON.parse(readFileSync(new URL(f, dir), 'utf8')).stream_openai, true, f);
});

test('structured calls stay without streaming', () => {
    const src = readFileSync(new URL('../../index.js', import.meta.url), 'utf8');
    const body = src.match(/chat_completion_source: 'custom', custom_url: oai\.custom_url,[^\n]*/)?.[0] || '';
    assert.match(body, /stream: false/, 'the structured request body');
    // the only other path is SillyTavern's generateRaw, a 'quiet' request that never streams
    assert.ok(!/generateRaw\([^)]*stream/.test(src));
});
