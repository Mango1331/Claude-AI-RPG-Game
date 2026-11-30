// K3 edges (private copy only): restatements of the chosen learning that ADD a field the selection left out.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { gunzipSync } from 'node:zlib';
import { loadProductContent } from '../helpers.js';
import { prepareGenerationAsync } from '../../src/v4/runtime.js';
import { rec, foldChat } from '../../src/host.js';
import { actionPrefix } from '../../src/action_input.js';
import { itemTraits } from '../../src/v4/items.js';
import { humanSheet } from '../../src/npcgen.js';
import { npcTemplate } from '../../src/content.js';

const content = await loadProductContent();
const SC = JSON.parse(gunzipSync(fs.readFileSync(new URL('./fixtures/scenarios.json.gz', import.meta.url)))).scenarios;
const CHAR = SC.s10_charakter.chat;
const base = () => structuredClone(CHAR.slice(0, 83));
function scripted(queue, calls = []) { return async ({ purpose }) => { calls.push(purpose); const next = queue.shift(); assert.equal(next?.purpose, purpose); return next.content; }; }
async function mixed(chat, selection, plan, text) {
    chat.push({ mes: text, is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in', revision: 1, base_revision: actionPrefix(chat), encounter: null, mode: 'hud_free', selection: { id: 'sel', ...selection }, text, label: text } } });
    await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([{ purpose: 'plan', content: JSON.stringify(plan) }]) });
}
const IGNORE = ['turn.begun', 'cmd.interpreted', 'cmd.resolved', 'outcome.recorded', 'intent.set'];
const booked = (chat) => (rec(chat.at(-1))?.events || []).filter((e) => !IGNORE.includes(e.t));
function withPrimerAndTeacher() {
    const chat = base(), s = foldChat(chat).state, r = rec(chat.findLast((m) => m.extra?.avereth?.events?.length));
    const name = 'Primer of the Bolt', teaches = { source: 'manual', fn: 'bolt', tags: ['Arcane'], aspects: null };
    r.events.splice(-1, 0,
        { t: 'object.created', d: { object: { id: 'obj.primer', name, kind: 'document', stack: false, qty: 1, unit: null, ...itemTraits(content, { name, kind: 'document', teaches }, 0), holder: { entity: 'pc' }, marks: [], for_quests: [], source: { turn: 1, how: 'loot' } } } },
        { t: 'entity.created', d: { entity: { id: 'npc.mira', kind: 'npc', name: 'Mira', descriptors: ['hedge mage'], status: 'alive', location: s.scene.location, at: s.scene.at, template: 'hedge_mage', sheet: humanSheet(npcTemplate(content, 2, 'hedge_mage'), { class: 'mage' }, content) } } },
        { t: 'scene.entered', d: { id: 'npc.mira', band: 'SHORT', cover: 'none' } },
        { t: 'service.granted', d: { service: 'training', what: 'lessons', by: 'npc.mira', at: s.scene.at, turn: s.turn } });
    return chat;
}
const host = { seq: 1, type: 'activity', kind: 'train', what: null, minutes: 60, until: null, learn: 'STR', learn_rank: null, teacher: null, tags: null, aspects: null, material: null, quote: 'I train by the fire.' };

test('zz K3 edge: the chosen training of STR restated WITH a teacher added', async () => {
    const chat = withPrimerAndTeacher();
    await mixed(chat, { kind: 'train', learn: 'STR', minutes: 60 }, { commands: [host, { ...host, seq: 2, teacher: 'npc.mira', quote: 'and Mira drills my strength once more' }], hud_binding: { id: 'sel', decision: 'use', seqs: [1] } }, 'I train by the fire. And Mira drills my strength once more.');
    const r = rec(chat.at(-1));
    const t = booked(chat);
    console.log('TRAIN+TEACHER action_error:', r.action_error || null, '| time.advanced', t.filter((e) => e.t === 'time.advanced').map((e) => e.d.minutes), '| growth', t.filter((e) => e.t.startsWith('growth.')).map((e) => e.t + ':' + (e.d.goal?.id || e.d.id || '')));
});

test('zz K3 edge: the chosen study of the primer restated WITH the goal named', async () => {
    const chat = withPrimerAndTeacher();
    const study = { seq: 1, type: 'activity', kind: 'study', what: 'the Primer of the Bolt', minutes: 60, until: null, learn: null, learn_rank: null, teacher: null, tags: null, aspects: null, material: 'obj.primer', quote: 'I work through the primer' };
    await mixed(chat, { kind: 'study', material: 'obj.primer', minutes: 60 }, { commands: [study, { ...study, seq: 2, learn: 'bolt', quote: 'then I study the bolt in it once more' }], hud_binding: { id: 'sel', decision: 'use', seqs: [1] } }, 'I work through the primer, then I study the bolt in it once more.');
    const r = rec(chat.at(-1));
    const t = booked(chat);
    console.log('STUDY+LEARN action_error:', r.action_error || null, '| time.advanced', t.filter((e) => e.t === 'time.advanced').map((e) => e.d.minutes), '| growth', t.filter((e) => e.t.startsWith('growth.')).map((e) => e.t));
});
