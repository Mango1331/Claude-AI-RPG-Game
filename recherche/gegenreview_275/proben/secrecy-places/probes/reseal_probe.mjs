// After a Dungeon renewal: level 1 is sealed again (its guardian is back), but he has stood in part 1 of level 2 before.
// What "Wege & Ziele" and the Karte show at the end of level 1, and what the engine's own seal rule says for that way.
import { foldChat, fixtures, T, M, LIV, SEC, content } from './lib_ui.mjs';
const FX = fixtures();
const s = structuredClone(foldChat(FX.SC.s07_kampf.chat, 75).state); // he has been through level 1 and in level 2
const root = 'loc.old_crown_catacombs', end = `${root}.l1_s4`, below = `${root}.l2_s1`;
console.log('real state: at', s.scene.at, '| level 1 cleared:', JSON.stringify(s.dungeons[root].run.floors[1].cleared), '| l2_s1 visited:', !!s.places[below].visited);
// the state after the engine's dungeon.reset (living.js cycleEvents): the level's run is fresh, nothing cleared; he is
// back at the end of level 1 (only these two things are set by hand; the option source is a pure function of the state)
s.dungeons[root].run.floors[1] = { ...s.dungeons[root].run.floors[1], cleared: null, slots: s.dungeons[root].run.floors[1].slots.map((sl) => ({ ...sl, entities: [], at: null, met_turn: undefined, taken: null })) };
s.dungeons[root].cycle += 1;
s.scene.at = end; s.scene.present = ['pc']; s.encounter = null; s.pending_combat = [];
const t = T.travelOptions(s, content);
console.log('Wege & Ziele:', t.options.filter((o) => o.group === 'exits').map((o) => `${o.label}${o.disabled ? ` [GESPERRT: ${o.disabled}]` : ' [offen]'}`).join(' | '));
console.log('engine: sealRefusal for the known way down to', below, '=>', JSON.stringify(LIV.sealRefusal(s, below)), '| sectionStep("down") =>', JSON.stringify(SEC.sectionStep(s, 'down')));
const m = M.dungeonMapModel(s, content);
console.log('Karte stubs:', JSON.stringify(m.stubs), '| node below travel:', JSON.stringify(m.nodes.find((n) => n.id === below)?.travel));
