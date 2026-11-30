// "Am Boden" and "Bekannt hier" of the Anwesende pane against what .270 already showed the player (the world HUD's
// "On the ground" row) and against the planner's own feature list without hidden ones, over the archived states.
import { foldChat, P, HUD, CAT, FEAT, content } from './lib_ui.mjs';
import { listChatFiles, loadChat } from './lib_chats.mjs';
let states = 0, withGround = 0, withFeat = 0, groundMismatch = 0, featMismatch = 0, hiddenShown = 0, hiddenHere = 0;
for (const file of listChatFiles()) {
    let chat; try { chat = loadChat(file); } catch { continue; }
    if (chat.length < 4) continue;
    for (const n of [...new Set([0.35, 0.6, 0.8, 1].map((f) => Math.max(2, Math.round(chat.length * f))))]) {
        const s = foldChat(chat, n).state;
        if (!s?.scene?.at || !s.places?.[s.scene.at] || !s.entities?.pc?.sheet || !s.meta?.started) continue;
        states++;
        const m = P.presentModel(s, content);
        const hudGround = Object.values(s.objects || {}).filter((o) => FEAT.groundAccess(s, o).ok).map((o) => o.id).sort();
        const row = HUD.worldRows(s, content).find(([k]) => k === 'On the ground')?.[1] || '';
        if (m.ground.length) withGround++;
        if (JSON.stringify(m.ground.map((o) => o.id).sort()) !== JSON.stringify(hudGround) || m.ground.some((o) => !row.includes(o.name))) groundMismatch++;
        const cat = CAT.buildCatalog(s, content).features.map((f) => f.id).sort();
        if (m.features.length) withFeat++;
        if (JSON.stringify(m.features.map((f) => f.id).sort()) !== JSON.stringify(cat)) featMismatch++;
        const hid = FEAT.featuresAt(s, s.scene.at, { hidden: true }).filter((f) => f.hidden);
        hiddenHere += hid.length ? 1 : 0;
        if (hid.some((f) => m.features.some((x) => x.id === f.id))) hiddenShown++;
    }
}
console.log(JSON.stringify({ states, withGround, groundMismatchWithHud: groundMismatch, withFeat, featMismatchWithPlannerList: featMismatch, statesWithHiddenFeatureHere: hiddenHere, hiddenFeatureShown: hiddenShown }));
