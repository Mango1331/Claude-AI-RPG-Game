// F1 own probe: system actions vs free text beside an aware, non-fleeing foe (archived warrior chat; argv: message index).
import { foldChat, clone, content, RT, send, loadJsonl, rec, outcomeOf, mins, pulseOf, imp, ROOT } from './vlib.mjs';
const IS275 = !ROOT.includes('/p270/');
const { tacticalHere } = await imp('src/v4/scene_handles.js');
const panes = IS275 ? await imp('src/ui/model/panes.js') : null;
const rest = IS275 ? await imp('src/ui/model/rest.js') : null;
const chat0 = loadJsonl('/home/user/Claude-AI-RPG-Game/testrun_10b/archiv/batch-20261103-103117Z/originals/001-guild-warrior.chat.jsonl.gz');
const AT = Number(process.argv[2] || 30);
const base = () => clone(chat0.slice(0, AT + 1));
const s0 = foldChat(base()).state;
const foes = tacticalHere(s0, { friendly: false });
const hp = (s) => `${s.entities.pc.sheet.hp}`;
const foeTxt = (s) => foes.map((id) => `${id}[${s.scene.positions?.[id]?.band || '-'},${s.scene.awareness?.[id] || '?'}${s.pending_intents?.[id] ? ',' + s.pending_intents[id] : ''}]`).join(' ');
console.log(`ENGINE ${IS275 ? '.275' : '.270'}; after message ${AT}: ${s0.places[s0.scene.at]?.name}; mode ${s0.mode}; enc ${!!s0.encounter}; pending ${(s0.pending_combat || []).length}; foes ${foeTxt(s0)}; HP ${hp(s0)}; turn ${s0.turn}; clock ${s0.clock.minute}`);
console.log(`archive next player message: ${JSON.stringify(String(chat0[AT + 1].mes).slice(0, 120))}`);
if (IS275) {
  const inv = panes.inventoryModel(s0, content);
  const items = inv.groups.flatMap((g) => g.items);
  console.log(`inventory pane: calm=${inv.calm}; worn ${inv.worn.map((w) => `${w.slot}${w.unequip ? '[Ablegen]' : ''}`).join(', ')}; instant use: ${items.filter((i) => i.useAs === 'system').map((i) => i.name).join(', ') || '-'}; equippable: ${items.filter((i) => i.equippable).map((i) => i.name).join(', ') || '-'}; drop offered on ${items.filter((i) => i.drop).length} items`);
  const g = panes.presentModel(s0, content).ground; console.log(`ground: ${g.map((x) => `${x.name}: take=${x.take} why=${x.why}`).join('; ') || '-'}; rest pane line: ${JSON.stringify(rest.restPlaceLine(s0, content))}`);
}
const items = Object.values(s0.objects).filter((o) => o.holder?.entity === 'pc');
const food = items.find((o) => /cheese|bread|ration|jerky|apple|pottage|stew|meat|sausage/i.test(o.name));
const gear = items.find((o) => o.use === 'equipment' && o.profile?.slot);
const worn = Object.entries(s0.entities.pc.sheet.equipment || {}).filter(([, r]) => r).map(([k]) => k);
const cmds = ['#rest 480', '#rest until dawn', food && `#use ${food.id}`, worn[0] && `#unequip ${worn[0]}`, food && `#drop ${food.id}`, gear && `#equip ${gear.id}`].filter(Boolean);
for (const cmd of cmds) {
  const c = base(); const t = await send(c, cmd);
  const s = foldChat(c).state;
  const panel = (t.r.panels || []).join(' / ').replace(/\n/g, ' | ').slice(0, 170);
  console.log(`${cmd.padEnd(34)} -> ${t.r.action || 'ERR ' + t.err} | calls ${t.calls.length} | turn.begun ${t.events.some((e) => e.t === 'turn.begun')} | +${mins(t.events)} min | PULSE ${pulseOf(t.events)} | HP ${hp(s0)}->${hp(s)} | foes after ${foeTxt(s)} | fight ${!!s.encounter || !!s.pending_combat?.length}\n      ${panel}`);
}
// the same rest as free text (planner -> activity rest 480): what is booked, and what reaches the narrator
{
  const c = base();
  const t = await send(c, 'I sit down and rest here for eight hours.', { plan: JSON.stringify({ commands: [{ seq: 1, type: 'activity', kind: 'rest', minutes: 480, quote: 'I sit down and rest here for eight hours.' }] }), forge: '{}' });
  const s = foldChat(c).state; const o = outcomeOf(t.events);
  console.log(`free text rest 480 -> ${t.r.action || 'ERR ' + t.err} | calls ${t.calls.join(',')} | +${mins(t.events)} min | PULSE ${pulseOf(t.events)} | HP ${hp(s0)}->${hp(s)} | narrator gets: ${(o?.extra || []).map((x) => x.slice(0, 140)).join(' || ')}`);
}
