// Q5: a Passive offered with all four slots held: the pane's replace list, the confirm row's default, typed accept
// with and without `replace`, equality with the planned answer, decline, the ordinary Passive with full slots
import assert from 'node:assert/strict';
const root = process.cwd();
const { loadProductContent } = await import(`${root}/tests/helpers.js`);
const { campaign, say, inject, outcomeOf, lastUser } = await import(`${root}/tests/v4/patch8_lib.js`);
const { foldChat, rec } = await import(`${root}/src/host.js`);
const { prepareGenerationAsync } = await import(`${root}/src/v4/runtime.js`);
const { definePassive, gainPassive, passivesOf } = await import(`${root}/src/passives.js`);
const { engineEvidence, passiveOffers } = await import(`${root}/src/v4/passive_growth.js`);
const ai = await import(`${root}/src/action_input.js`);
const { growthModel } = await import(`${root}/src/ui/model/growth.js`);
const { sheetModel } = await import(`${root}/src/ui/model/panes.js`);
const { sheetHtml } = await import(`${root}/src/ui/view/hub.js`);
const content = await loadProductContent();
const ACT = (kind, more = {}) => ({ type: 'activity', kind, what: null, minutes: null, until: null, learn: null, teacher: null, tags: null, aspects: null, material: null, ...more });
const ORIGIN = { kind: 'training', note: 'a test precondition' };
const unrated = (id, name, effects, more = {}) => ({ id, name, description: 'A test Passive.', origin: ORIGIN, rank: 'F', scope: 'always', effects, ...more });
const FOUR = [
    unrated('dyn.passive_iron_hide', 'Iron Hide', [{ kind: 'stat_bonus', stat: 'DEF', value: 2 }]),
    unrated('dyn.passive_deep_wells', 'Deep Wells', [{ kind: 'max_bonus', resource: 'mp', value: 10 }]),
    unrated('dyn.passive_keen_edge', 'Keen Edge', [{ kind: 'stat_bonus', stat: 'MATK', value: 2 }]),
    { ...unrated('dyn.passive_quiet_mind', 'Quiet Mind', [{ kind: 'core_stat_bonus', stat: 'WIL', value: 2 }]), quality: 'ordinary' },
];
const CROWN = { key: 'test.crown_relic', quality: 'legendary', why: 'the crown relic of a test fixture, opened by the engine', effects: [{ kind: 'core_stat_bonus', stat: 'INT', value: 4 }, { kind: 'max_bonus', resource: 'mp', value: 50 }, { kind: 'resist', damage_type: 'magical', pct: 15 }] };
function grant(g, ...defs) { for (const def of defs) { const d = definePassive(g.state(), content, def); assert.deepEqual(d.errors, [], def.id); inject(g, d.events); const gain = gainPassive(g.state(), content, 'pc', def.id, 'test'); assert.deepEqual(gain.errors, [], def.id); inject(g, gain.events); } }
const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
grant(g, ...FOUR);
inject(g, engineEvidence(g.state(), content, CROWN).events);
const base0 = g.llm;
g.llm = async (q) => (q.purpose.startsWith('forge') ? JSON.stringify({ skills: JSON.parse(q.messages[1].content).drafts.map((d) => ({ key: d.key, name: 'Crown of Embers', flavor: 'Light gathers at his temples.' })) }) : base0(q));
await say(g, '*i rest for ten minutes*', ACT('rest', { minutes: 10, quote: 'i rest for ten minutes' }));
await g.reply('He rests.', { expected: {}, deltas: [] });
const s = g.state();
const offer = passiveOffers(s)[0];
console.log('offer', offer.id, offer.quality, offer.passive.name, '| held', passivesOf(s.entities.pc.sheet).map((p) => p.name).join(', '));
const gm = growthModel(s, content);
console.log('pane offer:', JSON.stringify(gm.offers.find((o) => o.id === offer.id)).slice(0, 500));
const html = sheetHtml(sheetModel(s, content), gm, { confirm: { kind: 'accept', id: offer.id } });
const row = html.match(/<span class="av-confirm"[\s\S]*?<\/span>\s*<select[\s\S]*?<\/select>[\s\S]*?Abbrechen/)?.[0] || html.match(/av-confirm[\s\S]{0,900}/)?.[0];
console.log('confirm row:', row?.replace(/\s+/g, ' ').slice(0, 900));
const v = (sel) => { const r = ai.validateActionSelection({ id: 'x', ...sel }, s, content); return r.ok ? `ok (${String(r.preview?.line).slice(0, 150)})` : r.reason; };
console.log('accept without replace      =>', v({ kind: 'development.accept', offer: offer.id }));
console.log('accept replace iron hide    =>', v({ kind: 'development.accept', offer: offer.id, replace: 'dyn.passive_iron_hide' }));
console.log('accept replace by name      =>', v({ kind: 'development.accept', offer: offer.id, replace: 'Iron Hide' }));
console.log('accept replace not held     =>', v({ kind: 'development.accept', offer: offer.id, replace: 'dyn.passive_none' }));
console.log('accept replace number       =>', v({ kind: 'development.accept', offer: offer.id, replace: 3 }));
console.log('decline                     =>', v({ kind: 'development.decline', offer: offer.id }));
for (const p of passivesOf(s.entities.pc.sheet)) console.log(`   replace ${p.name.padEnd(12)} =>`, v({ kind: 'development.accept', offer: offer.id, replace: p.id }).slice(0, 230));

const typed = async (chat, selection, text) => {
    chat.push({ mes: text, is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in-1', revision: 1, base_revision: ai.actionPrefix(chat), encounter: null, mode: 'hud_roleplay', selection: { id: 'sel-1', ...selection }, text, label: text } } });
    const calls = [];
    const r = await prepareGenerationAsync(chat, content, { type: 'normal', settings: { planner: true }, llm: async (q) => { calls.push(q.purpose); throw new Error('no call expected: ' + q.purpose); } });
    return { r, calls };
};
const planned = async (chat, command, quote) => {
    chat.push({ mes: quote, is_user: true, is_system: false, extra: {} });
    const calls = [];
    const r = await prepareGenerationAsync(chat, content, { type: 'normal', settings: { planner: true }, llm: async (q) => { calls.push(q.purpose); if (q.purpose === 'plan') return JSON.stringify({ commands: [{ seq: 1, ...command, quote }] }); throw new Error('no call expected: ' + q.purpose); } });
    return { r, calls };
};
const strip = (c) => JSON.stringify((rec(c.at(-1))?.events || []).filter((e) => !['turn.begun', 'cmd.interpreted'].includes(e.t)).map((e) => { const d = structuredClone(e.d); if (e.t === 'cmd.resolved') delete d.quote; if (e.t === 'outcome.recorded') { for (const x of d.outcome?.resolutions || []) delete x.quote; d.outcome.actions = d.outcome.actions.map((a) => a.replace(/"[^"]*"/g, '"…"')); } return [e.t, d]; }));
for (const [label, sel, cmd, quote] of [
    ['accept + replace Iron Hide', { kind: 'development.accept', offer: offer.id, replace: 'dyn.passive_iron_hide' }, { type: 'development.accept', offer: offer.id, replace: 'dyn.passive_iron_hide' }, 'I give up my Iron Hide for it. I accept it.'],
    ['decline', { kind: 'development.decline', offer: offer.id }, { type: 'development.decline', offer: offer.id }, 'No. I let it pass.'],
]) {
    const a = structuredClone(g.chat), b = structuredClone(g.chat);
    const ta = await typed(a, sel, 'Aktion'), tb = await planned(b, cmd, quote);
    const sa = foldChat(a).state;
    console.log(`${label}: typed action ${ta.r.action} calls [${ta.calls}] events ${(rec(a.at(-1)).events || []).map((e) => e.t).filter((t) => /^(passive|growth|decision|resource)\./.test(t)).join(',')} | planned calls [${tb.calls}] | ${strip(a) === strip(b) ? 'EQUAL' : 'DIFFER'}`);
    console.log(`    passives now: ${passivesOf(sa.entities.pc.sheet).map((p) => p.name).join(', ')} | offers: ${passiveOffers(sa).map((d) => d.id).join(',') || '-'} | evidence: ${JSON.stringify(Object.values(sa.growth.evidence || {}).map((e) => [e.key, e.status]))}`);
    console.log(`    line: ${String(outcomeLine(a)).slice(0, 260)}`);
}
function outcomeLine(chat) { return (rec(chat.at(-1)).events || []).findLast((e) => e.t === 'outcome.recorded')?.d.outcome.actions[0]; }
// an accepted offer cannot be accepted again; a declined one does not come back
{
    const a = structuredClone(g.chat);
    await typed(a, { kind: 'development.decline', offer: offer.id }, 'Ablehnen');
    a.push({ mes: 'He lets it pass.', is_user: false, is_system: false, extra: {} });
    const s2 = foldChat(a).state;
    console.log('after the typed decline: check accept =>', (ai.validateActionSelection({ id: 'x', kind: 'development.accept', offer: offer.id, replace: 'dyn.passive_iron_hide' }, s2, content).reason), '| pane offers:', growthModel(s2, content).offers.map((o) => o.id).join(',') || '-');
}
