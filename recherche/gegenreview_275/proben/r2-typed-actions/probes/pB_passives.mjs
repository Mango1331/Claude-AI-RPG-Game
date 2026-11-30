// Probe B (Q2): full Passive slots. A campaign with four Passives held and a Legendary development offered (the patch
// 9C-2c fixture), then the typed answer (hud_roleplay) versus the planned command; the pane model; an ordinary offer.
import { ROOT, content, foldChat, rec, AI, booked, resolved, outcome } from './h.mjs';
const { campaign, say, inject } = await import(`${ROOT}/tests/v4/patch8_lib.js`);
const { definePassive, gainPassive } = await import(`${ROOT}/src/passives.js`);
const { engineEvidence, passiveOffers } = await import(`${ROOT}/src/v4/passive_growth.js`);
const { growthModel } = await import(`${ROOT}/src/ui/model/growth.js`);
const { sheetHtml } = await import(`${ROOT}/src/ui/view/hub.js`);
const { sheetModel } = await import(`${ROOT}/src/ui/model/panes.js`);
const RT = await import(`${ROOT}/src/v4/runtime.js`);
const ORIGIN = { kind: 'training', note: 'a test precondition' };
const unrated = (id, name, effects, more = {}) => ({ id, name, description: 'A test Passive.', origin: ORIGIN, rank: 'F', scope: 'always', effects, ...more });
const FOUR = [
  unrated('dyn.passive_iron_hide', 'Iron Hide', [{ kind: 'stat_bonus', stat: 'DEF', value: 2 }]),
  unrated('dyn.passive_deep_wells', 'Deep Wells', [{ kind: 'max_bonus', resource: 'mp', value: 10 }]),
  unrated('dyn.passive_keen_edge', 'Keen Edge', [{ kind: 'stat_bonus', stat: 'MATK', value: 2 }]),
  { ...unrated('dyn.passive_quiet_mind', 'Quiet Mind', [{ kind: 'core_stat_bonus', stat: 'WIL', value: 2 }]), quality: 'ordinary' },
];
const CROWN = { key: 'test.crown_relic', quality: 'legendary', why: 'the crown relic of a test fixture, opened by the engine', effects: [{ kind: 'core_stat_bonus', stat: 'INT', value: 4 }, { kind: 'max_bonus', resource: 'mp', value: 50 }, { kind: 'resist', damage_type: 'magical', pct: 15 }] };
const ORD = { key: 'test.ordinary_relic', quality: 'ordinary', why: 'an ordinary quality of a test fixture', effects: [{ kind: 'core_stat_bonus', stat: 'AGI', value: 2 }] };
const named = (q, name) => JSON.stringify({ skills: JSON.parse(q.messages[1].content).drafts.map((d) => ({ key: d.key, name, flavor: 'x' })) });
const ACT = (kind, more = {}) => ({ type: 'activity', kind, what: null, minutes: null, until: null, learn: null, teacher: null, tags: null, aspects: null, material: null, ...more });
async function setup(evidence) {
  const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
  for (const def of FOUR) { const d = definePassive(g.state(), content, def); inject(g, d.events); inject(g, gainPassive(g.state(), content, 'pc', def.id, 'test').events); }
  for (const ev of evidence) inject(g, engineEvidence(g.state(), content, ev).events);
  const base = g.llm;
  g.llm = async (q) => (q.purpose.startsWith('forge') ? named(q, q.purpose.includes('passive') ? 'Crown of Embers' : 'X') : base(q));
  await say(g, '*i rest for ten minutes*', ACT('rest', { minutes: 10, quote: 'i rest for ten minutes' }));
  await g.reply('He rests.');
  return g;
}
const llmFor = (calls) => async (q) => { calls.push(q.purpose); if (q.purpose.startsWith('forge')) return named(q, 'Y'); throw new Error('unexpected ' + q.purpose); };
async function typedOn(chat, selection, text = 'Annehmen') {
  chat.push({ mes: text, is_user: true, is_system: false, extra: { avereth_action_input: { v: 1, id: 'in-1', revision: 1, base_revision: AI.actionPrefix(chat), encounter: null, mode: 'hud_roleplay', selection: { id: 'sel-1', ...selection }, text, label: text } } });
  const calls = []; const r = await RT.prepareGenerationAsync(chat, content, { type: 'normal', llm: llmFor(calls) }); return { r, calls };
}
async function plannedOn(chat, command, quote) {
  chat.push({ mes: quote, is_user: true, is_system: false, extra: {} });
  const calls = []; const plan = JSON.stringify({ commands: [{ seq: 1, ...command, quote }] });
  const r = await RT.prepareGenerationAsync(chat, content, { type: 'normal', llm: async (q) => { calls.push(q.purpose); if (q.purpose.startsWith('plan')) return plan; return llmFor([])(q); } }); return { r, calls };
}
const out = {};
const g = await setup([CROWN, ORD]);
const s = g.state();
const offers = passiveOffers(s);
out.offers = offers.map((o) => [o.id, o.quality, o.passive?.name]);
const gm = growthModel(s, content);
out.model = gm.offers.map((o) => ({ id: o.id, kind: o.kind, replace: o.replace?.map((x) => x.id) || null, blocked: o.blocked }));
const crown = offers.find((o) => o.quality === 'legendary');
// confirm row as drawn before he touches the select: which option is preselected
const html = sheetHtml(sheetModel(s, content), gm, { confirm: { kind: 'accept', id: crown.id } });
out.confirmRowSelect = (html.match(/<select data-av-replace=[^>]*>.*?<\/select>/s) || [''])[0].slice(0, 400);
// typed vs planned accept with a replaced Passive
for (const rep of ['dyn.passive_keen_edge', 'dyn.passive_quiet_mind']) {
  const a = structuredClone(g.chat), b = structuredClone(g.chat);
  const v = AI.validateActionSelection({ id: 'x', kind: 'development.accept', offer: crown.id, replace: rep }, foldChat(a).state, content);
  const ra = await typedOn(a, { kind: 'development.accept', offer: crown.id, replace: rep });
  await plannedOn(b, { type: 'development.accept', offer: crown.id, replace: rep }, 'I give it up for the crown.');
  const sa = foldChat(a).state.entities.pc.sheet;
  out['accept_' + rep] = { preview: v.ok ? 'ok' : v.reason, calls: ra.calls, same: JSON.stringify(booked(a)) === JSON.stringify(booked(b)), passives: Object.keys(sa.passives).sort(), resolved: resolved(a) };
}
// without replace: refused before any turn
out.noReplace = AI.validateActionSelection({ id: 'x', kind: 'development.accept', offer: crown.id }, s, content).reason;
out.badReplace = AI.validateActionSelection({ id: 'x', kind: 'development.accept', offer: crown.id, replace: 'dyn.passive_none' }, s, content).reason;
// decline typed vs planned (final: does it come back?)
{
  const a = structuredClone(g.chat), b = structuredClone(g.chat);
  await typedOn(a, { kind: 'development.decline', offer: crown.id }, 'Ablehnen');
  await plannedOn(b, { type: 'development.decline', offer: crown.id }, 'No, I let it pass.');
  out.decline = { same: JSON.stringify(booked(a)) === JSON.stringify(booked(b)), booked: booked(a).map((e) => e.t), open: foldChat(a).state.decisions.map((d) => d.id) };
}
// an ordinary offer while all slots are held
const ord = offers.find((o) => o.quality === 'ordinary');
if (ord) out.ordinary = { preview: AI.validateActionSelection({ id: 'x', kind: 'development.accept', offer: ord.id, replace: 'dyn.passive_iron_hide' }, s, content).reason, model: gm.offers.find((o) => o.id === ord.id) };
console.log(JSON.stringify(out, null, 1));
