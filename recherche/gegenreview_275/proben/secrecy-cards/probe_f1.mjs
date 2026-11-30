// F1 repro: the real User20 turn after the M50 trap stop (message 51 -> 52) and two real user arrivals the engine refused:
// what the System panel tells the player and what the turn card tells.
import { mod, fixture, loadJsonl, content as loadContent } from './lib.mjs';
const { foldChat, playerFacingLines } = await mod('src/host.js');
const { turnChanges } = await mod('src/ui/model/turn_changes.js');
const { turnCardHtml } = await mod('src/ui/view/turncard.js');
const content = await loadContent();
function show(title, chat, u, r) {
    const m = turnChanges(foldChat(chat, u).state, foldChat(chat, r + 1).state, chat[u].extra?.avereth || null, chat[r].extra?.avereth || null, content);
    console.log(`\n== ${title} (messages ${u} -> ${r})`);
    console.log('player :', String(chat[u].mes).replace(/\n/g, ' ').slice(0, 140));
    console.log('panel  :', playerFacingLines(chat[r].extra?.avereth?.panel || '').map((l) => l.replace(/^`|`$/g, '')).filter((l) => /NOT ARRIVED|NOT POSSIBLE|REFUSED|NOT BOUGHT/.test(l)).join('\n         '));
    console.log('card   :', JSON.stringify(m.items.map((i) => i.text)), '| details:', JSON.stringify(m.details), '| card HTML empty:', turnCardHtml(m) === '');
}
const U20 = fixture('tests/v4/fixtures/user20_270.json.gz').chat;
show('User20 (.270), the turn after the trap stop', U20, 51, 52);
show('User 268, "*i walk down the steps*"', loadJsonl('user-20261129-004725-268/originals/chat.jsonl'), 21, 22);
show('User 263, "*i enter the dungeon*"', loadJsonl('user-20261128-051828-263/originals/chat.jsonl'), 21, 22);
const SC = fixture('tests/ui/fixtures/scenarios.json.gz').scenarios;
show('s01_stadt, the room upstairs', SC.s01_stadt.chat, 73, 74);
show('s07_kampf, purchase not booked', SC.s07_kampf.chat, 21, 22);
