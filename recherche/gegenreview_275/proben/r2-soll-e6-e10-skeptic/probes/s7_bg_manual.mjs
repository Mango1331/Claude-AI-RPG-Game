// Row #120 (§6.7 UI-4, copied from part soll-e0-e5): a hand-chosen picture of the current place, by extension.
import { ROOT, content, SC, foldChat } from './h.mjs';
const { backgroundCandidates, pickBackground, placeKey } = await import(`${ROOT}/src/ui/model/background.js`);
const s = foldChat(SC.s02_gildenbrett.chat, 10).state, at = s.scene.at;
for (const ext of ['jpg', 'png', 'webp', 'jpeg', 'gif', 'avif']) {
  const file = `my_hall.${ext}`, files = [file, 'avereth_guild_hall.jpg', 'avereth_default.jpg'];
  const manual = { [placeKey(s, content, at, null)]: file };
  const p = pickBackground(backgroundCandidates(s, content, { manual }), files);
  console.log(JSON.stringify({ at, hand_choice: file, shown: p?.file, why: p?.why }));
}
