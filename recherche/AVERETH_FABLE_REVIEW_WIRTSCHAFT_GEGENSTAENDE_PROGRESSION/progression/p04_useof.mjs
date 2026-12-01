import { imp } from './lib.mjs';
const { loadProductContent } = await imp('tests/helpers.js');
const { itemTraits, useOf, profileOf } = await imp('src/v4/items.js');
const content = await loadProductContent();
for (const [name, kind, teaches] of [['Skill Stone of Embers', 'item', { source: 'stone', fn: 'bolt', tags: null, aspects: ['Fire'] }], ['Lesser Spark Stone', 'item', { source: 'stone', fn: 'bolt', tags: null, aspects: null }], ['Skill Stone of Embers', 'resource', { source: 'stone', fn: 'bolt', tags: null, aspects: ['Fire'] }], ['Primer of the Steady Guard', 'document', { source: 'manual', fn: 'guard', tags: ['Defense'], aspects: null }]]) {
  const o = { name, kind, ...itemTraits(content, { name, kind, teaches }, 0) };
  console.log(name, kind, '-> traits', JSON.stringify(itemTraits(content, { name, kind, teaches }, 0)), '| useOf', useOf(content, o), '| profile', profileOf(content, o)?.kind, profileOf(content, o)?.source);
}
