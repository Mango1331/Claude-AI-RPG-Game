import { engine, rootOf, U20, panelLines, card } from './lib.mjs';
const E = await engine(rootOf('275'));
const chat = U20.chat;
for (const u of [49, 51]) {
  const r = E.rec(chat[u]);
  const o = r.events?.findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
  console.log(u, JSON.stringify(String(chat[u].mes).slice(0, 140)));
  console.log('  res', JSON.stringify((o?.resolutions || []).map((x) => `${x.seq}:${x.type}:${x.status}${x.reason ? `(${x.reason})` : ''}`)));
  console.log('  panel', JSON.stringify(panelLines(chat, u + 1)));
  console.log('  card', JSON.stringify(card(E, chat, u, u + 1)));
}
