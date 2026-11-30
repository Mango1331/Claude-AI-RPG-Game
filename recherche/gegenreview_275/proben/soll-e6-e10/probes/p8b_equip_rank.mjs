// Probe 8b: on a state copy with the PC's level lowered to 5 (Rank F) the E staff is still "equippable" in the pane
// model while the handler's preview refuses it; the composer's equip action does not ask the preview.
import { content, SC, foldChat, out } from './lib.mjs';
import { inventoryModel } from '../engine/src/ui/model/panes.js';
import { inventoryHtml } from '../engine/src/ui/view/hub.js';
import { systemPreview } from '../engine/src/ui/model/system_actions.js';
import { deriveCharacter } from '../engine/src/derived.js';
const s = structuredClone(foldChat(SC.s07_kampf.chat, 33).state);
s.entities.pc.sheet.level = 5;
out('rank now', deriveCharacter(s.entities.pc.sheet, content).rank);
const m = inventoryModel(s, content), i = m.groups.flatMap((g) => g.items).find((x) => /E-rank arcane staff/.test(x.name));
out('pane model', { name: i.name.slice(0, 30), equippable: i.equippable, compare: (i.compare || '').slice(0, 120) });
out('button in the pane', /data-av-equip="obj\.t31/.test(inventoryHtml(m)));
out('handler preview', systemPreview(s, content, { type: 'equip', object: i.id }));
