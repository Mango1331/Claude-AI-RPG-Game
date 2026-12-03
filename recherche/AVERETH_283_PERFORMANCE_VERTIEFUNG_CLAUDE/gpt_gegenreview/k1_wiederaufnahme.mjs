// node k1_wiederaufnahme.mjs <Produktordner> <K1/K2-Prototypordner> <User24 originals/chat.jsonl>
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import { pathToFileURL } from 'node:url';

const [base, prototype, chatfile] = process.argv.slice(2);
const archive = fs.readFileSync(chatfile, 'utf8').trim().split(/\r?\n/).slice(1).map(JSON.parse);
const id = 58;
const answer = JSON.stringify(archive[id].extra.avereth.extraction.raw);
const noop = () => {};
const func = (source, name) => {
    const start = source.indexOf('async function ' + name + '(');
    assert.ok(start >= 0);
    return source.slice(start, source.indexOf('\n}', start) + 2);
};

async function run(folder, failFirst) {
    const load = name => import(pathToFileURL(path.resolve(folder, name)));
    const source = fs.readFileSync(path.join(folder, 'index.js'), 'utf8');
    const { rec } = await load('src/host.js');
    const { processReplyAny, runExtraction } = await load('src/v4/runtime.js');
    const { createWorldJobs } = await load('src/v4/world_jobs.js');
    const { loadProductContent } = await load('tests/helpers.js');
    const content = await loadProductContent();
    const chat = structuredClone(archive.slice(0, id + 1));
    delete chat[id].extra.avereth;
    delete chat[id].extra.display_text;
    const c = { chat };
    const calls = [], saves = [], completed = [], ui = [], errors = [];
    const save = async () => {
        if (failFirst && !saves.length) { saves.push('failed'); throw Error('Probe: #3 fehlgeschlagen'); }
        saves.push('ok');
    };
    let lastJob;
    const jobs = createWorldJobs({
        active: () => ({chat, chatId: 'User24'}),
        run: (currentChat, index, {isCurrent}) => runExtraction(currentChat, index, content,
            async () => { calls.push(index); return answer; },
            {isCurrent, commit: apply => context.afterHostSaves(isCurrent, apply)}),
        applied: save,
        settled: e => completed.push({persisted: e.persisted, status: e.extraction_status}),
        onError: e => errors.push(String(e)),
    });
    const context = vm.createContext({
        setTimeout, console: {error: (...args) => errors.push(String(args.at(-1))), info: noop},
        projection: {invalidate: noop}, settings: () => ({enabled:true}), content, ctx: () => c,
        hostChatKey: () => 'User24', unsupported: () => false, streamOwners: new WeakMap(),
        incomplete: () => false, narrationStart: null, hasCampaign: () => true, processReplyAny,
        newSeed: () => 1, parseSwaps: () => [], hudMode: () => null, newRuntime: noop, newPlanner: noop,
        rerender: noop, saveAtOrigin: save, renderDebug: noop, toastr: {error:noop,warning:noop},
        startWorld: index => lastJob = jobs.start(index), persistence: {pending: () => false}, nativeHost: {},
        requestControl: {blocked: () => false}, providerKey: () => '', persistenceBlocked: null,
        worldOpen: () => rec(chat[id]).extraction.status === 'pending' ? {id,record:rec(chat[id])} : null,
        setActionStatus: value => ui.push(value), rec,
    });
    const gate = source.match(/^let pendingGate = null;[^\n]*/m)?.[0] ?? '';
    vm.runInContext([gate, ...['afterHostSaves', 'onMessageReceived', 'resumeActionCompletion']
        .map(name => func(source, name))].join('\n'), context);
    await context.onMessageReceived(id, 'normal');
    await lastJob;
    const beforeRetry = rec(chat[id]).extraction.status;
    if (failFirst) await context.resumeActionCompletion();
    return {beforeRetry, after:rec(chat[id]).extraction.status, extractorCalls:calls.length, saves, completed, ui, errors};
}
const results = {};
for (const [label, folder] of Object.entries({original:base, prototype})) {
    results[label] = {normal:await run(folder,false), retry:await run(folder,true)};
    assert.equal(results[label].normal.after,'applied');
    assert.equal(results[label].retry.beforeRetry,'pending');
}
assert.equal(results.original.retry.after,'applied');
assert.equal(results.original.retry.extractorCalls, 1);
assert.deepEqual(results.original.retry.completed, [{persisted: true, status: 'applied'}]);
assert.equal(results.prototype.retry.after, 'pending');
assert.equal(results.prototype.retry.extractorCalls, 2);
assert.deepEqual(results.prototype.retry.saves, ['failed', 'ok', 'ok']);
assert.ok(results.prototype.retry.completed.every(job => !job.persisted));
console.log(JSON.stringify(results,null,2));
