import { mod, fixture, content as loadContent } from './lib.mjs';
const { foldChat, playerFacingLines } = await mod('src/host.js');
const { turnChanges } = await mod('src/ui/model/turn_changes.js');
const { turnPairs } = await mod('src/ui/view/turncard.js');
const content = await loadContent();
const SC = fixture('tests/ui/fixtures/scenarios.json.gz').scenarios;
const which = process.argv[2] || 's05_pulse_halt';
const chat = which === 'u20' ? fixture('tests/v4/fixtures/user20_270.json.gz').chat : SC[which].chat;
for (const [u, r] of turnPairs(chat, 999)) {
    const m = turnChanges(foldChat(chat, u).state, foldChat(chat, r + 1).state, chat[u].extra?.avereth || null, chat[r].extra?.avereth || null, content);
    const pulse = [...(chat[u].extra?.avereth?.events || []), ...(chat[r].extra?.avereth?.events || [])].filter((e) => /^pulse\./.test(e.t)).map((e) => `${e.t}:${JSON.stringify(e.d).slice(0, 110)}`);
    console.log(`\n[${u}->${r}] PLAYER: ${String(chat[u].mes).slice(0, 90).replace(/\n/g, ' ')}`);
    console.log('  CARD:', m.items.map((i) => i.text).join(' | ') || '(none)');
    if (m.details.length) console.log('  DETAILS:', m.details.join(' | '));
    if (pulse.length) console.log('  pulse events (not on the card):', pulse.join(' ; '));
    const panel = playerFacingLines(chat[r].extra?.avereth?.panel || '').map((l) => l.replace(/^`|`$/g, '').slice(0, 150));
    if (panel.length) console.log('  PANEL:', panel.slice(0, 6).join(' || '));
}
