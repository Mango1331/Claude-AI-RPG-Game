import test from 'node:test';
import fs from 'node:fs';
import { loadProductContent } from '../helpers.js';
import { fold, applyEvent } from '../../src/state.js';
import { applyWorld } from '../../src/v4/world.js';
import { resolveCommands } from '../../src/v4/commands.js';
import { hallOf } from '../../src/v4/domain.js';
const content = await loadProductContent();
const original = JSON.parse(fs.readFileSync(new URL('../v4/fixtures/batch13_branch117.json', import.meta.url)));
test('t', () => {
  for (const drop of [[], ['person.new', 'aware']]) {
    const s = fold(original.events); const events = []; const emit = e => { events.push(e); applyEvent(s, e); };
    const ctx = resolveCommands(s, content, structuredClone(original.commands), emit, { c: true, text: original.input });
    s.last.outcome = { auth: ctx.auth, conditionals: ctx.conditionals, expected_keys: ctx.expectedKeys, resolutions: ctx.resolutions, booked: ctx.booked };
    const a = structuredClone(original.answer); a.deltas = a.deltas.filter(d => !drop.includes(d.type));
    const r = applyWorld(s, content, a, { prose: original.prose, msg: 28 });
    console.log('drop', drop, 'gos', JSON.stringify(ctx.auth.gos?.map(g => g.to)), 'hall', hallOf(r.state, r.state.scene.at), 'coin', r.state.entities.pc.sheet.coin_cp, r.state.quests['quest.slay_the_lamb_rending_wolf_of_stonebrook'].status, 'pays', r.events.filter(e => e.t === 'transaction.completed').length);
  }
});
