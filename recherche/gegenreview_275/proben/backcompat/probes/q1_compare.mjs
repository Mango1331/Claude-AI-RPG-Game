// Q1: compare the two fold dumps (written by two separate node processes, one per build).
import fs from 'node:fs';
import assert from 'node:assert/strict';
import { diffPaths } from './lib.mjs';
const [fa, fb] = process.argv.slice(2);
const a = JSON.parse(fs.readFileSync(fa, 'utf8')), b = JSON.parse(fs.readFileSync(fb, 'utf8'));
console.log(`A=${a.build} ${a.engine}   B=${b.build} ${b.engine}`);
const names = [...new Set([...Object.keys(a.chats), ...Object.keys(b.chats)])].sort();
let same = 0, differ = 0, msgs = 0, prefixes = 0, withErrors = 0, withFailures = 0, unreadable = 0, threw = 0, deep = 0;
const buildsSeen = new Map();
for (const n of names) {
    const x = a.chats[n], y = b.chats[n];
    if (x?.unreadable || y?.unreadable) { unreadable++; continue; }
    if (x?.threw || y?.threw) threw++;
    let eq = true;
    try { assert.deepStrictEqual(x, y); } catch { eq = false; }
    if (eq) same++; else { differ++; console.log('DIFF', n, JSON.stringify(diffPaths(x, y).slice(0, 10))); }
    msgs += x?.n || 0;
    if (x?.prefix) prefixes += x.prefix.length;
    if (x?.state) deep++;
    if (x?.errors?.length) withErrors++;
    if (x?.failures?.length) withFailures++;
    for (const v of x?.builds || []) buildsSeen.set(v, (buildsSeen.get(v) || 0) + 1);
}
console.log(JSON.stringify({ chats: names.length, same, differ, unreadable, threw, messages: msgs, prefix_states_compared: prefixes, full_states_deep_compared: deep, chats_with_fold_errors: withErrors, chats_with_fold_failures: withFailures }));
console.log('record builds seen (chats carrying a record of that build):', JSON.stringify([...buildsSeen.entries()].sort()));
const longest = names.map((n) => [a.chats[n]?.n || 0, n]).sort((p, q) => q[0] - p[0]).slice(0, 5);
console.log('longest:', JSON.stringify(longest));
const errs = names.filter((n) => a.chats[n]?.errors?.length).map((n) => [n, a.chats[n].errors.length, a.chats[n].failures.length, a.chats[n].errors[0].slice(0, 140)]);
console.log('chats with fold errors (identical on both builds unless listed as DIFF above):');
for (const e of errs) console.log('  ', JSON.stringify(e));
