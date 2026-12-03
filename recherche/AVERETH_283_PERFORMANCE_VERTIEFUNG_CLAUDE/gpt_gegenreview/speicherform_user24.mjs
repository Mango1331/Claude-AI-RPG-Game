// node speicherform_user24.mjs <engine> <original.jsonl> <f121.jsonl> <f121t.jsonl>
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const [engine, ...files] = process.argv.slice(2);
assert.equal(files.length, 3);
const load = name => import(pathToFileURL(path.resolve(engine, 'src', name)));
const { foldChat } = await load('host.js');
const { actionPrefix } = await load('action_input.js');

function read(file) {
    const rows = fs.readFileSync(file, 'utf8').trimEnd().split(/\r?\n/).map(line => JSON.parse(line));
    const bytes = Buffer.byteLength(rows.map(row => JSON.stringify(row)).join('\n') + '\n');
    return { messages: rows.slice(1), bytes };
}

const [original, display, diagnostic] = files.map(read);
const events = chat => chat.map(message => message.extra?.avereth?.events ?? null);
const baseline = Array.from({ length: original.messages.length }, (_, i) => foldChat(original.messages, i + 1));
for (const [variant, {messages, bytes}] of Object.entries({original, f121: display, f121t: diagnostic})) {
    assert.equal(messages.length, baseline.length);
    assert.deepEqual(events(messages), events(original.messages));
    for (let i = 0; i < baseline.length; i++) {
        assert.deepEqual(foldChat(messages, i + 1), baseline[i]);
    }
    console.log(JSON.stringify({variant, bytes, prefixes: baseline.length, actionPrefix: actionPrefix(messages)}));
}
