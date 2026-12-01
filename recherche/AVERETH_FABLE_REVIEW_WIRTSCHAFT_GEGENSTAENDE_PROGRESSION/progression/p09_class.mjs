// Class evolution gating through the host path: Level 14 -> 15 by a product XP award, the offer, accept, second accept
import { imp } from './lib.mjs';
const { loadProductContent } = await imp('tests/helpers.js');
const { campaign, say, inject, outcomeOf, lastUser } = await imp('tests/v4/patch8_lib.js');
const { awardXp } = await imp('src/progression.js');
const { deriveCharacter } = await imp('src/derived.js');
const { classDrafts } = await imp('src/v4/class_growth.js');
const content = await loadProductContent();
const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
const next = async () => g.reply('Time passes.', { expected: {}, deltas: [] });
const wait = (q = 'I wait a moment') => say(g, `*${q}*`, { type: 'activity', kind: 'wait', what: null, minutes: 10, until: null, learn: null, teacher: null, tags: null, aspects: null, material: null, quote: q });
const sh = () => g.state().entities.pc.sheet;
inject(g, awardXp(sh(), 100 * (14 * 15 / 2) - 100 - 1, content, 'probe to L14'));   // Level 14, 1 XP short of 15
await wait(); console.log('L', sh().level, 'xp', sh().xp, '| class offers at L14:', JSON.stringify(outcomeOf(g).class_offers || null), '| drafts', classDrafts(g.state(), content).length); await next();
inject(g, awardXp(sh(), 1400 - sh().xp, content, 'probe to L15'));
await wait('I wait again'); console.log('L', sh().level, '| class offers:', JSON.stringify((outcomeOf(g).class_offers || []).map(o => [o.id, o.name, o.text]))); await next();
const dec = g.state().decisions.find(d => d.kind === 'class');
const before = deriveCharacter(sh(), content);
await say(g, '*I choose the class*', { type: 'development.accept', offer: dec.id, replace: null, quote: 'I choose the class' });
console.log('accept by GROUP id ->', outcomeOf(g).actions[0].slice(0, 120)); await next();
await say(g, '*I choose it*', { type: 'development.accept', offer: dec.options[0].id, replace: null, quote: 'I choose it' });
console.log('accept option      ->', outcomeOf(g).actions[0].slice(0, 160)); 
console.log('events:', lastUser(g).events.filter(e => /class|decision|resource/.test(e.t)).map(e => e.t).join(','));
const after = deriveCharacter(sh(), content);
console.log('derived before', JSON.stringify(before), '\nderived after ', JSON.stringify(after), '| evolution', sh().evolution?.name, '| hp/mp', sh().hp, sh().mp);
await next();
await say(g, '*I choose another*', { type: 'development.accept', offer: dec.options[1]?.id || dec.options[0].id, replace: null, quote: 'I choose another' });
console.log('second accept      ->', (outcomeOf(g)?.actions?.[0] || '(kein Ergebnis für eine zweite Annahme)').slice(0, 160), '| decisions left', g.state().decisions.filter(d => d.kind === 'class').length);
