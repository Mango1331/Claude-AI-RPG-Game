// P2: system actions while an aware foe stands at hand and no fight runs (archived warrior chat, message 438: a wolf at
// SHORT range, aware; the archive's next turn was "#assign", the one after it a fight). Which actions run at once?
import { content, loadChat, clone, system, planned, foldChat, rec, outcomeOf, minutes, clock, pulseText } from './lib2.mjs';
import { tacticalHere } from '../src/v4/scene_handles.js';
import { heldThreats } from '../src/v4/pulse.js';
import { inventoryModel, presentModel } from '../src/ui/model/panes.js';
import { systemPreview } from '../src/ui/model/system_actions.js';
const FILE = '/home/user/Claude-AI-RPG-Game/testrun_10b/archiv/batch-20261103-103117Z/originals/001-guild-warrior.chat.jsonl.gz';
const chat = loadChat(FILE);
const base = () => clone(chat.slice(0, 439));
const s0 = foldChat(base()).state;
const foes = tacticalHere(s0, { friendly: false });
console.log(`state after message 438: ${s0.places[s0.scene.at].name}; mode ${s0.mode}; encounter ${!!s0.encounter}; pending ${(s0.pending_combat || []).length}; foes at hand ${foes.map((id) => `${s0.entities[id].name} [${s0.scene.positions[id].band}, ${s0.scene.awareness?.[id]}]`).join(', ')}; HP ${s0.entities.pc.sheet.hp}; clock ${clock(s0.clock.minute)}; turn ${s0.turn}`);
console.log(`archive: next player message "${chat[439].mes}", then "${String(chat[441].mes).slice(0, 80)}"; fight events in 441/442: ${[...(rec(chat[441])?.events || []), ...(rec(chat[442])?.events || [])].filter((e) => /encounter.started|combat.pending/.test(e.t)).map((e) => e.t).join(',')}`);
const inv = inventoryModel(s0, content);
const items = inv.groups.flatMap((g) => g.items);
console.log(`inventory pane offers: worn ${inv.worn.map((w) => `${w.slot}${w.unequip ? ' [Ablegen]' : ''}`).join(', ')}; ${items.map((i) => `${i.name}${i.useAs === 'system' ? ' [Benutzen: sofort]' : ''}${i.equippable ? ' [Ausrüsten]' : ''}${i.drop ? ' [Fallen lassen]' : ''}`).join('; ')}`);
const ground = presentModel(s0, content).ground || [];
console.log(`ground: ${ground.map((g) => `${g.name}: ${g.take ? 'Aufheben' : 'no button (' + g.why + ')'}`).join('; ') || '-'}`);
const cheese = items.find((i) => /cheese/.test(i.name));
const worn = Object.entries(s0.entities.pc.sheet.equipment).filter(([, r]) => r).map(([k]) => k);
for (const cmd of [`#use ${cheese.id}`, `#unequip ${worn[0]}`, `#drop ${cheese.id}`, '#rest 480', '#rest until dawn']) {
    const c = base();
    const pre = cmd.startsWith('#use') ? systemPreview(s0, content, { type: 'use', object: cheese.id, qty: 1 }) : null;
    const r = await system(c, cmd);
    const s = foldChat(c).state;
    console.log(`${cmd.padEnd(40)} -> ${r.action} | model calls ${r.calls.length} | +${minutes(r.events)} min -> ${clock(s.clock.minute)} | PULSE ${pulseText(r.events)} | HP ${s.entities.pc.sheet.hp} | foe still ${s.scene.positions[foes[0]]?.band}/${s.scene.awareness?.[foes[0]]} | fight ${!!s.encounter || !!s.pending_combat?.length}${pre ? ` | preview ${JSON.stringify(pre)}` : ''}\n    panel: ${(r.panels || []).join(' / ').replace(/\n/g, ' ⏎ ').slice(0, 220)}`);
}
// the same eating as free text: a story turn (the narrator and the world reading follow)
{
    const c = base();
    const r = await planned(c, { type: 'use', object: cheese.id, qty: 1 }, 'I eat the wedge of cheese.');
    const o = outcomeOf(r.events);
    console.log(`free text "I eat the wedge of cheese." -> ${r.action} | calls ${r.calls} | PULSE ${pulseText(r.events)} | narrator lines: ${(o.extra || []).map((x) => x.slice(0, 120)).join(' | ')}`);
}
