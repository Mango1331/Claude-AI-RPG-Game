// TEMPORÄRE GEGENPROBE (Claude-Gegenreview, kein Produktcode): Run21 i62/i74 wie aufgezeichnet ("gray wolf"
// neben der Population "wolf") auf K14: zählt ein Kampftod eines aufgezeichneten Wolfs für den Wolfsvertrag?
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
const R = process.env.ROOT;
const { loadProductContent } = await import(R + '/tests/helpers.js');
const { applyWorld } = await import(R + '/tests/v4/adapted/world.js');
const { applyEvent } = await import(R + '/src/state.js');
const { setFactEvents } = await import(R + '/src/knowledge.js');
const { defeatTally } = await import(R + '/src/v4/guild.js');
const { contractValue } = await import(R + '/tools/replay/contract_c.mjs');
const { withAreas } = await import(R + '/tests/helpers/area_model.js');
const content = await loadProductContent();
const f = JSON.parse(fs.readFileSync(R + '/tests/v4/fixtures/run21_habitat_catalog.json'));
const quest = 'quest.thin_the_mill_road_wolves';
const copy = structuredClone;
test('K14: recorded gray wolf kill for the wolf cull', () => {
  const sample = f.world[1];
  const st = withAreas(copy(sample.state));
  const r = applyWorld(st, content, contractValue(copy(sample.answer), withAreas(copy(sample.state)), content), { msg: sample.i, prose: sample.prose });
  const s = r.state; const emit = (e) => applyEvent(s, e);
  const id = 'mon.monfeeding_gray_wolf';
  console.log('species', s.entities[id].species, 'habitat', s.entities[id].habitat, 'quest hunt', JSON.stringify(s.quests[quest].hunt));
  emit({ t: 'entity.status', d: { id, status: 'dead' } });
  setFactEvents(s, { s: id, p: 'status', o: 'dead', source: { kind: 'engine', encounter: 'enc.test' } }).forEach(emit);
  const k = defeatTally(s, content, s.quests[quest])[0].killed;
  console.log('KILLED COUNTED =', k);
});
