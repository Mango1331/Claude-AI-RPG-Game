// r2-page: decorateTurnCards (turncard.js:53-57) rewrites a card when card.innerHTML !== html. A browser's innerHTML getter
// serializes the parsed card by the HTML fragment serialization algorithm (parse5.serialize implements it): text "'" and
// '"' come back unescaped, an opened <details> carries open="". How many archived turn cards differ from their own
// serialization (rewritten on every pass, an opened "Details" closes), and what happens once a player opened "Details"?
import { load, scenarios, user20 } from './lib.mjs';
const { parseFragment, serialize } = await import('/tmp/claude-0/-home-user-Claude-AI-RPG-Game/03cc9e30-4747-5268-b433-1a213f9614d1/scratchpad/r275/st_sandbox/SillyTavern/node_modules/parse5/dist/index.js');
const L = await load();
const chats = [...Object.entries(scenarios()).map(([k, v]) => [k, v.chat]), ['user20', user20().chat]];
let cards = 0, differ = 0, withDetails = 0; const why = new Map(); let example = null;
for (const [label, chat] of chats) for (const [u, r] of L.turncard.turnPairs(chat, 1e9)) {
  const before = L.host.foldChat(chat, u), after = L.host.foldChat(chat, r + 1);
  const html = L.turncard.turnCardHtml(L.changes.turnChanges(before.state, after.state, chat[u].extra?.avereth || null, chat[r].extra?.avereth || null, L.content));
  if (!html) continue;
  cards++;
  const ser = serialize(parseFragment(html));
  if (/<details/.test(html)) withDetails++;
  if (ser !== html) { differ++; const k = /&#39;/.test(html) ? "apostrophe (&#39;)" : /&quot;/.test(html) ? 'quote (&quot;)' : 'other'; why.set(k, (why.get(k) || 0) + 1); example ||= { label, r, html: html.slice(0, 160), ser: ser.slice(0, 160) }; }
}
console.log(`turn cards ${cards}; with a "Details" disclosure ${withDetails}; serialization differs from the written HTML: ${differ}`, Object.fromEntries(why));
if (example) console.log('example', example);
// once he opened a card's "Details": the open attribute is in the serialization of every card with a disclosure
const any = 'x<details class="av-more av-turncard-details"><summary>Details (1)</summary><ul class="av-list"><li>y</li></ul></details>';
const frag = parseFragment(any); frag.childNodes[1].attrs.push({ name: 'open', value: '' });
console.log('opened details serialize as:', serialize(frag).slice(1, 60), '-> differs from the written HTML:', serialize(frag) !== any);
