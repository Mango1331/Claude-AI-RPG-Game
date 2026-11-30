// q2: #equip of gear the handler refuses (rank) through the pane button path: no preview, what the sent command books.
import { content, SC, foldChat, out } from './lib.mjs';
import { nativeAction } from '../engine/src/v4/native_actions.js';
import { inventoryModel } from '../engine/src/ui/model/panes.js';
import { systemPreview } from '../engine/src/ui/model/system_actions.js';
import { deriveCharacter } from '../engine/src/derived.js';
const s = structuredClone(foldChat(SC.s07_kampf.chat, 33).state);
s.entities.pc.sheet.level = 5;
const i = inventoryModel(s, content).groups.flatMap((g) => g.items).find((x) => /E-rank arcane staff/.test(x.name));
out('rank', deriveCharacter(s.entities.pc.sheet, content).rank);
out('pane equippable', i.equippable, 'preview', JSON.stringify(systemPreview(s, content, { type: 'equip', object: i.id })));
const r = nativeAction(s, content, `#equip ${i.id}`, 99);
out('events of the sent #equip', (r.events || []).map((e) => e.t));
out('panel', (r.command?.panels || []).join(' | ').slice(0, 300));
out('turn before', s.turn, 'turn.begun turn', (r.events || []).find((e) => e.t === 'turn.begun')?.d?.turn);
