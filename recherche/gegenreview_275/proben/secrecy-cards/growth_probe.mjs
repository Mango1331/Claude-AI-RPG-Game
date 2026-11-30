// Charakter pane (growth): offers against the open decisions the .270 commands (#class, #passives, HUD) already showed;
// any chance or progress number in the learning part. Archive set.
import path from 'node:path'; import { pathToFileURL } from 'node:url';
import { mod, content as loadContent, R } from './lib.mjs';
import { chatSet } from './chats.mjs';
const m270 = (p) => import(pathToFileURL(path.join(R, 'agents/secrecy-cards/engine270', p)).href);
const { foldChat } = await mod('src/host.js');
const { growthModel } = await mod('src/ui/model/growth.js');
const hub = await mod('src/ui/view/hub.js');
const panes = await mod('src/ui/model/panes.js');
const cmd270 = await m270('src/commands.js'); const h270 = await m270('tests/helpers.js'); const hud270 = await m270('src/hud.js');
const content = await loadContent(); const content270 = await h270.loadProductContent();
let states = 0, withOffers = 0, offers = 0, notIn270 = 0, chanceWords = 0, goals = 0, teachers = 0; const ex = [];
for (const [name, chat] of chatSet()) {
    if (!chat) continue;
    let prev = null;
    for (let i = 0; i < chat.length; i++) {
        const f = prev ? foldChat(chat, i + 1, { state: prev, index: i }) : foldChat(chat, i + 1); prev = f.state; const s = f.state;
        if (!s?.meta?.started || !s.entities?.pc?.sheet || s.mode === 'creation' || chat[i].is_user) continue;
        states++;
        const g = growthModel(s, content);
        goals += g.learning.goals.length; teachers += g.learning.teachers.length;
        const html = hub.sheetHtml(panes.sheetModel(s, content), g, { learnOpen: true });
        const learning = html.split('Lernen und Üben')[1]?.split('<dl class="av-sheet">')[0] || '';
        if (/%|chance|Chance|wahrscheinlich|\bLP\b|\bPP\b|\d+\s*\/\s*\d+/i.test(learning.replace(/<[^>]+>/g, ' '))) { chanceWords++; if (ex.length < 3) ex.push({ name, i, text: learning.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').slice(0, 300) }); }
        if (!g.offers.length) continue;
        withOffers++;
        const old = [cmd270.runCommands(s, content270, '#class').panels.join('\n'), cmd270.runCommands(s, content270, '#passives').panels.join('\n'), cmd270.runCommands(s, content270, '#skills').panels.join('\n'), hud270.renderHud(s, content270, 'open')].join('\n');
        for (const o of g.offers) for (const nm of (o.kind === 'class' ? o.options.map((x) => x.name) : [o.name])) { offers++; if (!old.includes(nm)) { notIn270++; if (ex.length < 6) ex.push({ name, i, offer: nm, kind: o.kind }); } }
    }
}
console.log({ states, statesWithOffers: withOffers, offerNames: offers, offerNamesNotShownBy270Commands: notIn270, learningPartsWithChanceOrProgressNumbers: chanceWords, goalsListed: goals, teachersListed: teachers });
console.log(JSON.stringify(ex, null, 1));
