// Fachplan B (.276 basis): event order of a one-message trip from town into a Living Dungeon ("I head into ..."):
// which events the player turn books before the reply (reservation, establishment, PULSE). Read-only probe.
const ENG = process.env.ENG; const imp = (p) => import(`${ENG}/${p}`);
const { loadProductContent } = await imp('tests/helpers.js');
const L = await imp('tests/v4/patch8_lib.js');
const { rec } = await imp('src/host.js');
const content = await loadProductContent();
const g = await L.campaign(content); L.hero(g);
await L.walk(g, 'loc.alderwatch.guild_hall', { text: '*I go to the Guild hall*', prose: 'He goes to the hall.' });
content.rules.pulse.force = { open: true, kind: 'danger' };
await L.say(g, '*I head into the Old Crown Catacombs*', L.GO(L.CATA, 'I head into the Old Crown Catacombs'));
content.rules.pulse.force = null;
const ev = rec(g.chat.findLast((m) => m.is_user)).events.map((e) => e.t);
const o = L.outcomeOf(g);
console.log(JSON.stringify({ playerTurnEvents: ev, pulse: o.auth.pulse && { rolled: o.auth.pulse.rolled, reason: o.auth.pulse.reason, exposure: o.auth.pulse.exposure },
  aheadReserved: !!g.state().dungeons?.[L.CATA]?.ahead, roadLine: (o.extra || []).find((l) => /^THE ROAD/.test(l))?.slice(0, 90),
  aheadLine: (o.extra || []).find((l) => /DUNGEON AHEAD/.test(l))?.slice(0, 90) }, null, 1));
