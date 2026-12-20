// Probe P5 (prototype, runtime-only): a "followup" quest family registered through the engine's own extension point
// content.quest_families (src/v4/quests/index.js familiesOf). No engine file is changed. A follow-up reads the hall's
// contracts completed in the last 7 days and offers ONE next step on the same world identities:
//   hunt done      -> the stronger population of the same area (what drove them), else nothing
//   reclaim done   -> guard the same site through the night (REACH by window + KEEP presence/hold), as the guard family does
// Then a 90-day career (policy: take a follow-up when one hangs, else the first notice) measures coverage and variety.
import { registered } from '/home/user/Claude-AI-RPG-Game/avereth-engine/tests/v4/chain_lib.js';
import { applyEvent } from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/state.js';
import { today, listingsOf, listedToday, contracts, placeName } from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/v4/domain.js';
import { planBoard, familiesOf } from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/v4/quests/index.js';
import { postBoard, promotion } from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/v4/guild.js';
const { g } = await registered({ board: null });
const base = g.content;
const WEEK = 7 * 1440;
const followup = {
  id: 'followup', weight: 2,
  offers(w) {
    const out = [];
    const done = contracts(w.s).filter(q => q.status === 'completed' && q.source?.branch === w.branch
      && w.s.clock.minute - (q.history.at(-1)?.minute ?? 0) <= WEEK && !q.followed);
    const pops = w.populations();
    for (const q of done) {
      if (q.hunt) {
        const here = pops.filter(p => (p.area.place && p.area.place === q.hunt.area) && p.levels[0] > q.hunt.levels[0]);
        const next = here.sort((a, b) => a.levels[0] - b.levels[0])[0];
        if (next) {
          const o = w.hunt(next);
          o.frame = { ...o.frame, title: `What Drove the ${q.hunt.species.replace(/\b[a-z]/g, c => c.toUpperCase())}s`, client: q.client || 'Guild patrol',
            why: `Your report on the ${q.hunt.species} hunt was clear: something bigger pushed them out. Scouts now name ${next.species} near ${next.site.name}.` };
          o.from = q.id; out.push(o);
        }
      }
      if (q.family === 'reclaim') {
        const keep = q.objectives.find(o => o.block === 'KEEP');
        const free = q.objectives.find(o => o.block === 'FREE');
        const site = w.sites().find(x => (w.s.places[keep?.site]?.atlas || null) === x.atlas);
        if (site && free?.animal) {
          const key = site.atlas;
          const travel = 360 + 720 * site.ring;
          const reach = w.reach(site).parts[0];
          const o = w.offer([{ ...reach, window: { judge: 'by', end: travel } },
            { block: 'KEEP', site, keys: [`site:${key}`, `kept:${key}`], what: 'the reopened workyard', animal: free.animal, presence: true, window: { judge: 'hold', end: travel + 240 } }],
            { level: free.animal.levels[0], qtype: 'standard', scope: 0.6, frame: { title: `Hold the Workyard · ${site.name}`, client: q.client,
              why: `The crew is back thanks to you, but the animals circle the yard at night. Stand watch until the second shift arrives.` } });
          o.from = q.id; out.push(o);
        }
      }
    }
    return out;
  },
};
const content = Object.create(base);
Object.defineProperty(content, 'quest_families', { value: [followup] });
const s = structuredClone(g.state());
const emit = (e) => applyEvent(s, e);
const branch = s.guild.membership.branch;
const taken = [];
let completed = 0, followCandidates = 0, followPosted = 0;
for (let d = 0; d < 90; d++) {
  s.clock.minute = 600 + d * 1440;
  const p = promotion(s, content);
  if (p.eligible) s.guild.membership.rank = p.next;
  const r = s.guild.membership.rank;
  const have = listingsOf(s, branch, r).filter(q => listedToday(s, q)).map(q => q.id);
  const need = { branch, rank: r, day: today(s), missing: Math.max(0, 5 - have.length), have };
  const plan = planBoard(s, content, need, familiesOf(content));
  postBoard(s, content, { ...need, offers: plan.offers }, emit);
  const offers = listingsOf(s, branch, r).filter(q => listedToday(s, q));
  followPosted += plan.offers.filter(o => o.family === 'followup').length;
  if (!offers.length) continue;
  const pick = offers.find(q => q.family === 'followup') || offers[0];
  const q = s.quests[pick.id];
  q.status = 'completed'; q.result = 'full'; q.taker = 'pc';
  q.history.push({ turn: s.turn, minute: s.clock.minute, status: 'active' }, { turn: s.turn, minute: s.clock.minute + 1, status: 'completed' });
  s.entities.pc.sheet.level = Math.min(29, Math.max(s.entities.pc.sheet.level, q.level + 2));
  completed++;
  taken.push(`${q.family}: ${q.title}`);
}
const fam = {}; for (const t of taken) { const f = t.split(':')[0]; fam[f] = (fam[f] || 0) + 1; }
console.log('completed', completed, 'follow-ups posted', followPosted, 'distinct titles', new Set(taken).size, 'families', JSON.stringify(fam));
console.log(taken.filter(t => t.startsWith('followup')).slice(0, 8).join('\n'));
const chainIdx = taken.map((t, i) => [t, i]).filter(([t]) => t.startsWith('followup')).map(([t, i]) => `${taken[i - 1]}  ->  ${t}`);
console.log('chains:\n' + chainIdx.slice(0, 6).join('\n'));
