// "I take the Skill Stone and use it" in ONE message (take + use of a thing not yet his): what the world applier books
// once the story gives him the stone. Variants: the extractor reports the stone as kind item / kind resource.
import { imp } from './lib.mjs';
const { loadProductContent } = await imp('tests/helpers.js');
const { campaign, say, outcomeOf } = await imp('tests/v4/patch8_lib.js');
const { rec } = await imp('src/host.js');
const content = await loadProductContent();
const STONE = { source: 'stone', fn: 'bolt', tags: null, aspects: ['Fire'] };
for (const kind of ['item', 'resource']) {
  const g = await campaign(content, { cls: 'Mage', skills: 'Arcane Bolt + Arcane Ward' });
  await say(g, '*I pick up the Skill Stone from the altar and use it*',
    { type: 'take', object: { new: 'Skill Stone' }, qty: null, quote: 'I pick up the Skill Stone from the altar' },
    { type: 'use', object: { new: 'Skill Stone' }, qty: null, quote: 'use it' });
  console.log(`\n== stone reported as kind ${kind}`);
  console.log('player-turn resolutions:', JSON.stringify(outcomeOf(g).resolutions.map(x => [x.type, x.status])));
  console.log('narrator line:', outcomeOf(g).actions[1]?.slice(0, 200));
  await g.reply('He lifts the warm Skill Stone of Embers from the altar; it flares in his hand.', { expected: { 1: { taken: true } },
    deltas: [{ seq: 1, type: 'object.new', name: 'Skill Stone of Embers', kind, effect: null, qty: 1, unit: null, holder: 'pc', for_quest: null, in: null, teaches: STONE }] });
  const ev = rec(g.chat.at(-1)).events;
  console.log('reply events:', ev.filter(e => /^(object\.|skill\.|growth\.|cmd\.)/.test(e.t)).map(e => e.t + ' ' + JSON.stringify(e.d).slice(0, 170)).join('\n   '));
  const s = g.state();
  const o = Object.values(s.objects).find(x => /Skill Stone/.test(x.name));
  console.log('stone after reply:', o ? JSON.stringify({ id: o.id, kind: o.kind, use: o.use, holder: o.holder, qty: o.qty, profile: o.profile?.kind }) : 'none', '| skills:', Object.keys(s.entities.pc.sheet.skills).join(','));
  // next turn: can he still use it?
  if (o) { await say(g, '*I wake the Skill Stone*', { type: 'use', object: o.id, qty: null, quote: 'I wake the Skill Stone' }); console.log('next turn use ->', (outcomeOf(g)?.actions?.[0] || '(kein Ergebnis: der Stein ist schon verbraucht)').slice(0, 160)); console.log('skills after:', Object.keys(g.state().entities.pc.sheet.skills).join(','), '| stone holder', JSON.stringify(g.state().objects[o.id].holder)); }
}
