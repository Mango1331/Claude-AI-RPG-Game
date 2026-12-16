import { turns, sections } from './sections.mjs';
const t = turns(); const rows = [];
for (const r of t) {
  const S = sections(r.next), has = (h) => S.find((s) => s.head === h);
  const pops = has('ESTABLISHED WORLD POPULATIONS');
  const travel = /TRAVEL THIS TURN — GOES/.test(r.next);
  const settlement = has('SETTLEMENT LIFE') || /SETTLEMENT —/.test(r.next);
  const input = r.narrator.messages.filter((m) => m.role === 'user').at(-1)?.content || '';
  const hunt = /ACTIVE QUEST MEMORY/.test(r.next);
  rows.push({ pops: !!pops, travel, settlement: !!settlement, hunt, guildOffers: !!has('OFFICIAL GUILD OFFERS'), freeHelp: !!has('FREE HELP'), guildHall: /Guild hall/.test(r.next.split('\n')[1] || ''), input });
}
const c = (f) => rows.filter(f).length;
console.log('turns', rows.length, 'pops', c(r => r.pops), 'pops in settlement w/o travel', c(r => r.pops && r.settlement && !r.travel), 'of which with active quest', c(r => r.pops && r.settlement && !r.travel && r.hunt));
console.log('guild offers', c(r => r.guildOffers), 'in guild hall', c(r => r.guildOffers && r.guildHall), 'outside hall', c(r => r.guildOffers && !r.guildHall));
console.log('free help', c(r => r.freeHelp));
for (const r of rows.filter(r => r.guildOffers && !r.guildHall).slice(0, 8)) console.log(' offers outside hall:', r.input.slice(0, 100));
for (const r of rows.filter(r => r.pops && r.settlement && !r.travel).slice(0, 8)) console.log(' pops in town:', r.input.slice(0, 100));
