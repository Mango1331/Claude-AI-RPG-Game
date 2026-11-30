// Probe 5c: the split turn-in of s08_handel (message 46 → 47) looked at as if he stood in the hall he then reached.
import { content, SC, foldChat, rec, out } from './lib.mjs';
import { validateActionSelection } from '../engine/src/action_input.js';
import { questsModel } from '../engine/src/ui/model/panes.js';
import { questsHtml } from '../engine/src/ui/view/hub.js';
import { hallOf } from '../engine/src/v4/domain.js';
const chat = SC.s08_handel.chat;
const s46 = foldChat(chat, 46).state, s48 = foldChat(chat, 48).state;
out('at 46 / at 48', [s46.scene.at, s48.scene.at, !!hallOf(s48, s48.scene.at)]);
out('record 46 (player) event types', (rec(chat[46])?.events || []).map((e) => e.t).join(','));
out('record 47 (reply) coin events', (rec(chat[47])?.events || []).filter((e) => /coin|claim/.test(e.t)).map((e) => [e.t, e.d.id ?? e.d.who, e.d.delta ?? e.d.amount, e.d.why ?? '']));
const s = structuredClone(s46);
s.scene.at = s48.scene.at; // as if he stood in the hall (the companion follows: keep the scene's people)
const QUEST = 'quest.rid_the_coldwell_boathouses_of_the_dock_bear';
const check = validateActionSelection({ id: 'x', kind: 'quest.turn_in', quest: QUEST }, s, content);
out('check', check.ok ? check.preview : check.reason);
const list = questsModel(s, content), html = questsHtml(list);
out('pane button', (html.match(/data-av-turnin="[^"]*">([^<]*)</) || [])[1]);
out('pane card meta of that contract', list.find((q) => q.id === QUEST) && { reward: list.find((q) => q.id === QUEST).reward, turnIn: list.find((q) => q.id === QUEST).turnIn });
