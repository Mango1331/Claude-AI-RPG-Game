// Kampfforschung III: the size of the commentary request (combat_director.js commentRequest) on every fight round of the
// UI scenario fixtures (s01, s07, s08, s10), in estimated tokens (util.js estimateTokens). From the second round of a
// fixture on, a fixed stand-in for the last commentary is passed (its size counts, its text is not the fixture's).
// Run: node kommentar_groesse.mjs (needs the candidate experiment/combat-commentary at /home/user/hc/avereth-engine)
import { readFileSync } from 'node:fs';
import { gunzipSync } from 'node:zlib';
const E = '/home/user/hc/avereth-engine';
const { foldChat, rec, messageEvents, lastToldIndex } = await import(E + '/src/host.js');
const D = await import(E + '/src/v4/combat_director.js');
const { estimateTokens } = await import(E + '/src/util.js');
const { loadProductContent } = await import(E + '/tests/helpers.js');
const content = await loadProductContent();
const sc = JSON.parse(gunzipSync(readFileSync(E + '/tests/ui/fixtures/scenarios.json.gz'))).scenarios;
const out = []; let shown = 0;
for (const name of ['s01_stadt', 's07_kampf', 's08_handel', 's10_charakter']) {
  const chat = sc[name].chat;
  for (let i = 0; i < chat.length; i++) {
    const m = chat[i]; if (!m.is_user) continue;
    const ev = messageEvents(m); const o = ev.findLast((e) => e.t === 'outcome.recorded')?.d?.outcome;
    if (o?.kind !== 'combat' || !o.records?.length) continue;
    const before = foldChat(chat, i).state, after = foldChat(chat, i + 1).state;
    const p = lastToldIndex(chat, i); const lastProse = p >= 0 ? D.proseTail(chat[p].mes) : null;
    const req = D.commentRequest(before, after, o, content, { lastProse, previous: out.length && out.at(-1).src === name ? 'Flame licked across the vaulted dark as the ghoul lord lurched forward, claws scraping bone; Ossen\'s lance answered, and the stink of scorched flesh filled the gallery while Alaric held his ground.' : null });
    const sys = estimateTokens(req.messages[0].content), user = estimateTokens(req.messages[1].content);
    out.push({ src: name, u: i, recs: o.records.length, ended: !!o.ended, sys, user, total: sys + user + 8 });
    if (shown < 3 && (o.records.length > 2 || o.ended)) { shown++; console.log(`--- ${name}#${i}\n${req.facts}\n`); }
  }
}
console.log('system tokens', out[0]?.sys);
console.log(out.map((x) => `${x.src}#${x.u} recs=${x.recs}${x.ended ? ' END' : ''} -> ${x.total}`).join('\n'));
const t = out.map((x) => x.total).sort((a, b) => a - b);
console.log('n', t.length, 'min', t[0], 'p50', t[Math.floor(t.length / 2)], 'max', t.at(-1));
