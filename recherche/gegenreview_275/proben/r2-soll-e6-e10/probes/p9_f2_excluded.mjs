// Probe 9 (F2 exclusions): what the native parser refuses, on state copies (nativeAction is a pure function of the state).
import { content, SC, U20, foldChat, out } from './lib.mjs';
import { nativeAction, takeBlocked } from '../engine/src/v4/native_actions.js';
import { inventoryModel, presentModel } from '../engine/src/ui/model/panes.js';
import { systemPreview } from '../engine/src/ui/model/system_actions.js';
import { validateActionSelection } from '../engine/src/action_input.js';
import { stoneActivation } from '../engine/src/v4/growth.js';
import { returnStone } from '../engine/src/v4/living.js';
const panel = (r) => (r?.command?.panels || []).join(' | ').slice(0, 230);
const evs = (r) => (r?.events || []).map((e) => e.t).filter((t) => !['turn.begun', 'cmd.interpreted', 'cmd.resolved', 'outcome.recorded'].includes(t));
// (1) a Skill Stone in his pack (s10_charakter at 43: the stone Deylmere holds, put into his hands on a copy)
{
    const s = structuredClone(foldChat(SC.s10_charakter.chat, 43).state), id = 'obj.t34.e_rank_arcane_skill_stone';
    s.objects[id].holder = { entity: 'pc' };
    out('(1) stone activation check', stoneActivation(s, content, s.objects[id]) && Object.keys(stoneActivation(s, content, s.objects[id])));
    const r = nativeAction(s, content, `#use ${id}`, 99);
    out('  #use <skill stone>', [panel(r), evs(r)]);
    const item = inventoryModel(s, content).groups.flatMap((g) => g.items).find((i) => i.id === id);
    out('  pane', { useAs: item?.useAs, drop: item?.drop, give: item?.give });
    out('  typed use (turn)', validateActionSelection({ id: 'x', kind: 'use', object: id }, s, content).ok);
}
// (2) a Return Stone inside a Dungeon (U20 at 25): made on a copy from the catalogue name
{
    const s = structuredClone(foldChat(U20, 25).state);
    const any = Object.values(s.objects)[0];
    const stone = { ...any, id: 'obj.test.return_stone', name: 'Return Stone', kind: 'item', qty: 1, stack: false, holder: { entity: 'pc' }, for_quests: [], marks: [], template: undefined, in: undefined, in_name: undefined };
    s.objects[stone.id] = stone;
    out('\n(2) returnStone reads it', returnStone(s, content, stone) ? Object.keys(returnStone(s, content, stone)) : null);
    const r = nativeAction(s, content, `#use ${stone.id}`, 99);
    out('  #use <return stone>', [panel(r), evs(r)]);
}
// (3) a thing in a shut container: #take, the preview and the pane
{
    const s = structuredClone(foldChat(U20, 25).state), SWORD = 'obj.t20.rusted_old_sword';
    s.features['feat.test.chest'] = { id: 'feat.test.chest', name: 'iron-bound chest', kind: 'obstacle', at: s.scene.at, hidden: false, status: 'active' };
    s.objects[SWORD].in = 'feat.test.chest';
    out('\n(3) takeBlocked', takeBlocked(s, s.objects[SWORD]));
    const r = nativeAction(s, content, `#take ${SWORD}`, 99);
    out('  #take <thing in a shut chest>', [panel(r), evs(r)]);
    out('  handler preview', systemPreview(s, content, { type: 'take', object: SWORD }));
    out('  pane lists it on the ground', presentModel(s, content).ground.some((g) => g.id === SWORD));
}
// (4) commands the table does not know at all
for (const cmd of ['#give obj.t23.trail_ration npc.ossen', '#study obj.x 60', '#train STR 60', '#attempt feat.x', '#buy x']) {
    const s = foldChat(SC.s07_kampf.chat, 25).state;
    out(`(4) ${cmd} -> nativeAction`, nativeAction(s, content, cmd, 99));
}
