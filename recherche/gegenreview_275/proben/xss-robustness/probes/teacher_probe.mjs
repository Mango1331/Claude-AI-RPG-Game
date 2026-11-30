// Follow-up of tamper_authoritative: a typed "train" selection that names a teacher who is not here (or is unknown, or
// is a creature). What does the engine book: with the teacher's benefit or as plain self-training?
import { load, scenarios } from './lib.mjs';
const L = await load();
const SC = scenarios();
const { prepareGenerationAsync } = L.runtime;
const { actionPrefix } = L.actionInput;
const llm = async ({ purpose }) => { throw new Error(`no model (${purpose})`); };
const base = SC.s08_handel.chat, n = 55;
const s0 = L.host.foldChat(base, n).state;
const absent = Object.values(s0.entities).find((e) => e.kind === 'npc' && !s0.scene.present.includes(e.id) && e.status !== 'dead')?.id;
async function run(label, selection) {
    const chat = structuredClone(base.slice(0, n));
    chat.push({ mes: 'Lernen', is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in-1', revision: 1, base_revision: actionPrefix(chat), encounter: null, mode: 'hud_roleplay', selection: { id: 's1', ...selection }, text: 'Lernen', label: 'Lernen' } } });
    const res = await prepareGenerationAsync(chat, L.content, { type: 'normal', llm });
    const r = L.host.rec(chat.at(-1));
    const o = (r.events || []).findLast((e) => e.t === 'outcome.recorded')?.d?.outcome;
    const g = (r.events || []).filter((e) => e.t.startsWith('growth.')).map((e) => `${e.t} ${JSON.stringify(e.d).slice(0, 230)}`);
    console.log(`\n## ${label}: action=${res.action} error=${r.action_error || '-'}`);
    for (const a of o?.actions || []) console.log('   line:', a.slice(0, 330));
    for (const x of g) console.log('   ', x);
    const cmd = (r.events || []).find((e) => e.t === 'cmd.interpreted')?.d?.commands;
    console.log('   command:', JSON.stringify(cmd));
}
console.log(`present: ${s0.scene.present.join(', ')}; absent person: ${absent}; teaching commitments: ${JSON.stringify(Object.values(s0.threads || {}).filter((t) => /teach/i.test(JSON.stringify(t))).map((t) => t.id))}`);
await run('train STR 60 min, no teacher (control)', { kind: 'train', learn: 'STR', minutes: 60 });
await run('train STR 60 min, teacher = an absent person', { kind: 'train', learn: 'STR', teacher: absent, minutes: 60 });
await run('train STR 60 min, teacher = an unknown id', { kind: 'train', learn: 'STR', teacher: 'npc.bogus', minutes: 60 });
await run('train STR 60 min, teacher = Ossen (here, never agreed to teach)', { kind: 'train', learn: 'STR', teacher: 'npc.ossen', minutes: 60 });
await run('train strike (a technique) 60 min, teacher = the absent person', { kind: 'train', learn: 'strike', teacher: absent, minutes: 60 });
await run('train strike 60 min, no teacher (control)', { kind: 'train', learn: 'strike', minutes: 60 });
