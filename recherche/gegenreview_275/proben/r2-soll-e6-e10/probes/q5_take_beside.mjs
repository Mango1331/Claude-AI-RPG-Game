// q5: re-check of the established find_trade-consent F1 on my copy: the weir basket beside the weir fisher (s01_stadt).
import { content, SC, foldChat, system, types, out } from './lib.mjs';
import { presentModel } from '../engine/src/ui/model/panes.js';
import { sceneHandle, sideOf } from '../engine/src/v4/scene_handles.js';
const OBJ = 'obj.t94.intact_weir_basket';
for (const n of [95, 99]) {
  const chat = structuredClone(SC.s01_stadt.chat.slice(0, n)), s = foldChat(chat).state;
  const g = presentModel(s, content).ground.find((x) => x.id === OBJ);
  out(`s01_stadt@${n} present`, JSON.stringify(s.scene.present.filter((id) => id !== 'pc').map((id) => [sceneHandle(s, content, id), s.entities[id]?.kind, sideOf(s, id)])));
  out('  ground row', JSON.stringify(g && { take: g.take, why: g.why }), '');
  const { r } = await system(chat, `#take ${OBJ}`);
  out('  #take', (r.panels || []).join(' | ').slice(0, 120), '');
  out('  holder after', JSON.stringify(foldChat(chat).state.objects[OBJ]?.holder));
}
