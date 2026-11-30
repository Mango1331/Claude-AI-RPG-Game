// q3 (E6 point 4/6, catalog §3.1): a contract with a credited companion, turned in at the hall through the pane:
// what the button and the preview show against what the desk pays him. s08_handel up to 45 (Ossen credited with the
// dock bear), then a #go to the Guild hall with a scripted world reading that confirms the arrival.
import { content, SC, foldChat, rec, typed, booked, out, prepareGenerationAsync, processReplyAny, runExtraction, scripted } from './lib.mjs';
import { validateActionSelection } from '../engine/src/action_input.js';
import { questsModel } from '../engine/src/ui/model/panes.js';
import { questsHtml } from '../engine/src/ui/view/hub.js';
import { travelById } from '../engine/src/v4/travel_options.js';
import { turnChanges } from '../engine/src/ui/model/turn_changes.js';
const HALL = 'loc.alderwatch.guild_hall', QUEST = 'quest.rid_the_coldwell_boathouses_of_the_dock_bear';
const chat = structuredClone(SC.s08_handel.chat.slice(0, 46));
const s0 = foldChat(chat).state;
out('at', s0.scene.at, '');
out('party_work', JSON.stringify(s0.quests[QUEST].party_work));
out('travel option to the hall', JSON.stringify(travelById(s0, content, HALL) && { key: travelById(s0, content, HALL).key, label: travelById(s0, content, HALL).label }));
chat.push({ mes: `#go ${HALL}`, is_user: true, is_system: false, extra: {} });
const r1 = await prepareGenerationAsync(chat, content, { type: 'normal', llm: scripted([]) });
out('#go action', r1.action);
chat.push({ mes: 'They walk back to the Guild hall of Alderwatch.', is_user: false, is_system: false, extra: {} });
const i = chat.length - 1;
const pr = processReplyAny(chat, i, content, {});
if (pr?.extract) await runExtraction(chat, i, content, scripted([{ purpose: 'extract', content: JSON.stringify({ scene: 'here', expected: { 1: { arrived: true, at: HALL, with: null } }, deltas: [{ seq: 1, type: 'arrive', at: HALL, with: null, forced_by: null }], memory: null }) }]));
const s1 = foldChat(chat).state;
out('now at', s1.scene.at);
out('present', JSON.stringify(s1.scene.present));
const list = questsModel(s1, content), q = list.find((x) => x.id === QUEST);
out('pane', JSON.stringify({ ready: q?.ready, turnIn: q?.turnIn, reward: q?.reward }));
const html = questsHtml(list);
out('button', (html.match(/data-av-turnin="[^"]*">([^<]*)</) || [])[1]);
const check = validateActionSelection({ id: 'x', kind: 'quest.turn_in', quest: QUEST }, s1, content);
out('check', JSON.stringify(check.ok ? check.preview : check.reason));
if (check.ok) {
  const coin0 = s1.entities.pc.sheet.coin_cp;
  const t = await typed(chat, { kind: 'quest.turn_in', quest: QUEST }, { text: `Abgeben: ${q.title}` });
  out('typed turn-in calls', JSON.stringify(t.calls));
  const s2 = foldChat(chat).state;
  out('PC coin delta', s2.entities.pc.sheet.coin_cp - coin0);
  out('coin/claim events', JSON.stringify(booked(chat).filter((e) => /coin|claim/.test(e.t)).map((e) => [e.t, e.d.id ?? e.d.who, e.d.delta ?? e.d.amount ?? e.d.paid])));
  const card = turnChanges(s1, s2, rec(chat.at(-1)), null, content);
  out('turn card (player record)', JSON.stringify(card.items.map((x) => x.text)));
}
