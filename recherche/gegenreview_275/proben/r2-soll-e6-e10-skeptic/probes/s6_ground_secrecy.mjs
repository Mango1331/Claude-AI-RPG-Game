// Missing-row check (canon §9 "Bodenfunde ... kein Spoiler"; plan §5.2 Lesegrenze): can the new "Am Boden" list name an
// object that lies in or under a hidden feature, or one flagged hidden? Every archived state, every object at his place.
import { ROOT, content, foldChat } from './h.mjs';
import { archive } from './arch.mjs';
const { presentModel } = await import(`${ROOT}/src/ui/model/panes.js`);
let states = 0, objsHere = 0, inFeature = 0, inHidden = 0, hiddenFlag = 0, listedSuspicious = [], seen = new Set();
for (const [name, chat] of archive()) {
  let st = null;
  for (let n = 1; n <= chat.length; n++) {
    const f = foldChat(chat, n, st ? { state: st, index: n - 1 } : null); st = f.state;
    if (chat[n - 1]?.is_user) continue; // after replies/system lines only
    const here = Object.values(st.objects || {}).filter((o) => o.holder?.loc === st.scene.at);
    if (!here.length) continue;
    const key = name.slice(0, 40) + st.scene.at + here.map((o) => o.id).join(',');
    if (seen.has(key)) continue; seen.add(key); states++;
    const listed = new Set(presentModel(st, content).ground.map((g) => g.id));
    for (const o of here) {
      objsHere++;
      const feat = o.in ? st.features?.[o.in] : null;
      if (o.in || o.in_name) inFeature++;
      const hid = !!(feat?.hidden) || !!o.hidden;
      if (feat?.hidden) inHidden++; if (o.hidden) hiddenFlag++;
      if (hid && listed.has(o.id)) listedSuspicious.push([name.slice(0, 50), n, o.id, o.name, feat?.id, feat?.kind, feat?.status]);
    }
  }
}
console.log(JSON.stringify({ states, objects_at_his_place: objsHere, inside_a_feature: inFeature, inside_hidden_feature: inHidden, hidden_flag: hiddenFlag, listed_although_hidden: listedSuspicious.length }));
console.log(JSON.stringify(listedSuspicious.slice(0, 10)));
