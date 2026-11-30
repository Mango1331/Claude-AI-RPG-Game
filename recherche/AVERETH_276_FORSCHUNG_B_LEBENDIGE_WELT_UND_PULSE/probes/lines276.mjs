// Forschung B (.276): token size (engine estimateTokens) of the PULSE lines the narrator receives, by situation.
const ENG = process.env.ENG; const imp = (p) => import(`${ENG}/${p}`);
const { loadProductContent } = await imp('tests/helpers.js');
const L = await imp('tests/v4/patch8_lib.js');
const { estimateTokens } = await imp('src/util.js');
const { eventCue } = await imp('src/v4/pulse.js');
const { envelopeBlock } = await imp('src/v4/envelope.js');
const content = await loadProductContent();
const g = await L.campaign(content); L.hero(g);
const rows = [];
async function probe(label, force, text, cmds, reply, expected = {}) {
  content.rules.pulse.force = force;
  await L.say(g, text, ...cmds);
  const o = L.outcomeOf(g);
  const lines = (o.extra || []).filter((l) => /PULSE|THE ROAD|REST INTERRUPTED/.test(l));
  const cue = eventCue(o.auth.pulse);
  const env = envelopeBlock(g.state(), content, { c: true, pulse: o.auth.pulse });
  rows.push({ label, kind: o.auth.pulse?.kind ?? null, open: o.auth.pulse?.open ?? null, lineTokens: lines.reduce((a, l) => a + estimateTokens(l), 0), cueTokens: cue ? estimateTokens(cue) : 0, envelopeTokens: env ? estimateTokens(env) : 0, sample: lines[0]?.slice(0, 160) || null });
  await g.reply(reply, { expected, deltas: [] });
}
const LOOK = (q) => ({ type: 'other', what: 'look around', quote: q });
await probe('street quiet', { open: false }, '*I look around*', [LOOK('I look around')], 'He looks.');
await probe('street open life', { open: true, kind: 'life' }, '*I look around*', [LOOK('I look around')], 'He looks.');
await probe('street open trouble', { open: true, kind: 'trouble' }, '*I look around again*', [LOOK('I look around again')], 'He looks.');
await probe('travel quiet', { open: false }, '*I go to the Old Crown Catacombs*', [L.GO(L.CATA, 'I go to the Old Crown Catacombs')], 'He goes.', { 1: { arrived: true, at: L.CATA, with: null } });
await probe('wild open trace', { open: true, kind: 'trace' }, '*I look around the chapel*', [LOOK('I look around the chapel')], 'He looks.');
await probe('wild open danger', { open: true, kind: 'danger' }, '*I look around the chapel once more*', [LOOK('I look around the chapel once more')], 'He looks.');
await probe('travel open meeting', { open: true, kind: 'meeting' }, '*I go to the Guild hall in Alderwatch*', [L.GO('loc.alderwatch.guild_hall', 'I go to the Guild hall in Alderwatch')], 'He meets travellers.', {});
await probe('rest exposed cut (danger)', { open: true, kind: 'danger' }, '*I rest here for two hours*', [{ type: 'activity', kind: 'rest', what: null, minutes: 120, until: null, quote: 'I rest here for two hours' }], 'He is woken.');
console.log(JSON.stringify(rows, null, 1));
