// Shared helpers for the skeptic-soll-e1 probes. ENGINE env var chooses the checkout (default: my private copy of p275).
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { gunzipSync } from 'node:zlib';
import { pathToFileURL } from 'node:url';

const HERE = path.dirname(new URL(import.meta.url).pathname);
export const ENGINE = process.env.ENGINE || path.join(HERE, '..', 'engine');
const imp = (rel) => import(pathToFileURL(path.join(ENGINE, rel)).href);
const { loadProductContent } = await imp('tests/helpers.js');
export const { prepareGenerationAsync, processReplyAny, runExtraction } = await imp('src/v4/runtime.js');
export const { rec, foldChat } = await imp('src/host.js');
export const AI = await imp('src/action_input.js');
export const { actionPrefix } = AI;
export const content = await loadProductContent();
// fixtures always from my private copy (p270 has no ui fixtures)
const FIX = path.join(HERE, '..', 'engine');
export const FX = JSON.parse(gunzipSync(fs.readFileSync(path.join(FIX, 'tests/v4/fixtures/user20_270.json.gz'))));
export const SC = JSON.parse(gunzipSync(fs.readFileSync(path.join(FIX, 'tests/ui/fixtures/scenarios.json.gz')))).scenarios;
export const S4 = 'loc.old_crown_catacombs.l1_s4', S3 = 'loc.old_crown_catacombs.l1_s3', S2 = 'loc.old_crown_catacombs.l1_s2', S1 = 'loc.old_crown_catacombs.l1_s1';
export const CATA = 'loc.old_crown_catacombs', HALL = 'loc.alderwatch.guild_hall', TOWN = 'loc.alderwatch';
export const QUEST = 'quest.clear_old_crown_catacombs_level_1';
export const upTo = (n) => structuredClone(FX.chat.slice(0, n + 1));
export async function scores(set, fn) {
    const was = { ...content.rules.checks.difficulty_scores };
    Object.assign(content.rules.checks.difficulty_scores, set);
    try { return await fn(); } finally { Object.assign(content.rules.checks.difficulty_scores, was); }
}
export const NEVER = 1e9;
export function scripted(queue, calls = []) {
    return async ({ purpose }) => {
        calls.push(purpose);
        const next = queue.shift();
        assert.equal(next?.purpose, purpose, `unexpected ${purpose} call`);
        return next.content;
    };
}
export async function playerAgain(chat, i, answers, { calls = [] } = {}) {
    delete chat[i].extra.avereth;
    return prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted(structuredClone(answers), calls) });
}
export async function replyAgain(chat, i, answers) {
    delete chat[i].extra.avereth;
    assert.ok(processReplyAny(chat, i, content, {}).extract);
    await runExtraction(chat, i, content, scripted(structuredClone(answers)));
}
export async function typed(chat, selection, { text = null, mode = 'hud_roleplay', answers = [], calls = [] } = {}) {
    const label = text ?? `Reise: ${selection.label || 'x'}`;
    const base = actionPrefix(chat);
    chat.push({ mes: label, is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in-' + chat.length, revision: 1, base_revision: base, encounter: null, mode, selection, text: label, label } } });
    return prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted(structuredClone(answers), calls) });
}
export async function hashGo(chat, id, { calls = [] } = {}) {
    chat.push({ mes: '#go ' + id, is_user: true, is_system: false, extra: {} });
    return prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([], calls) });
}
export async function planned(chat, mes, plan, { calls = [] } = {}) {
    chat.push({ mes, is_user: true, is_system: false, extra: {} });
    return prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([{ purpose: 'plan', content: JSON.stringify(plan) }], calls) });
}
export async function reply(chat, mes, extraction) {
    chat.push({ mes, is_user: false, is_system: false, extra: {} });
    const i = chat.length - 1;
    assert.ok(processReplyAny(chat, i, content, {}).extract, 'reply wants extraction');
    await runExtraction(chat, i, content, scripted([{ purpose: 'extract', content: JSON.stringify(extraction) }]));
    return i;
}
export const outcomeOf = (chat, i) => rec(chat[i])?.events?.findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
export const text = (o) => [...(o.actions || []), ...(o.extra || [])].join('\n');
export const evs = (chat, i, t) => (rec(chat[i])?.events || []).filter((e) => e.t === t);
export const loadChatJsonl = (file) => {
    let raw = fs.readFileSync(file);
    if (file.endsWith('.gz')) raw = gunzipSync(raw);
    const lines = raw.toString('utf8').split('\n').filter(Boolean).map((l) => JSON.parse(l));
    return lines.slice(1);
};
