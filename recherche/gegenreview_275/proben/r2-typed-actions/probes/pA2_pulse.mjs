import { SC, content, foldChat, rec, typed, booked } from './h.mjs';
const CHAR = SC.s10_charakter.chat;
for (const n of [83, 85, 87]) {
  const a = structuredClone(CHAR.slice(0, n));
  const s = foldChat(a).state;
  if (!s.decisions.some((d) => d.kind === 'class')) { console.log(n, 'no class offer'); continue; }
  await typed(a, { kind: 'development.decline', offer: 'dec.class.e' }, { text: 'Ablehnen: dec.class.e' });
  const p = booked(a).find((e) => e.t === 'pulse.rolled');
  console.log(n, s.scene.at, JSON.stringify(p?.d).slice(0, 400));
}
