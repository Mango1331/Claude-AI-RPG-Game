// Forschung B (.276): a GO from town toward a Living Dungeon in one message: travel window or DUNGEON AHEAD?
// Four cases: wording "go to X and down into it" / "head into X", before and after the Dungeon is established
// (established = he has stood at its gate once). Read-only, scripted planner, one-line replies.
// ENG=<worktree>/avereth-engine node combined276.mjs
const ENG = process.env.ENG; const imp = (p) => import(`${ENG}/${p}`);
const { loadProductContent } = await imp('tests/helpers.js');
const L = await imp('tests/v4/patch8_lib.js');
const content = await loadProductContent();
const WORDS = ['I go to the Old Crown Catacombs and down into it', 'I head into the Old Crown Catacombs'];
async function one(text, establishFirst) {
  const g = await L.campaign(content); L.hero(g);
  await L.walk(g, 'loc.alderwatch.guild_hall', { text: '*I go to the Guild hall*', prose: 'He goes to the hall.' });
  if (establishFirst) {
    await L.walk(g, L.CATA, { text: '*I go to the Old Crown Catacombs*', prose: 'The chapel; a stair goes down.' });
    await L.walk(g, 'loc.alderwatch.guild_hall', { text: '*I go back to the Guild hall*', prose: 'He goes back to the hall.' });
  }
  const established = !!g.state().dungeons?.[L.CATA];
  await L.say(g, `*${text}*`, L.GO(L.CATA, text));
  const o = L.outcomeOf(g); const p = o.auth.pulse; const go = o.auth.gos?.[0];
  return { text, establishedBefore: established, exposure: p?.exposure, rolled: p?.rolled, reason: p?.reason ?? null, frame: p?.frame ?? null,
    section: go?.section?.id ?? null, dungeonAhead: (o.extra || []).some((l) => /DUNGEON AHEAD/.test(l)), road: (o.extra || []).find((l) => /^THE ROAD/.test(l))?.slice(0, 80) ?? null };
}
for (const est of [false, true]) for (const t of WORDS) console.log(JSON.stringify(await one(t, est)));
