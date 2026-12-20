// Probe P9 (prototype rule "Gegenaufträge"): how often does the existing pool already hold two opposite offers about the same
// animals, i.e. a hunt (DEFEAT, kill) and a capture (BRING alive) or drive (DRIVE, no deaths) of the same species near the same
// site? Such a pair could hang as one exclusive choice (accepting one withdraws the other) without new content.
import { registered } from '/home/user/Claude-AI-RPG-Game/avereth-engine/tests/v4/chain_lib.js';
import { today } from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/v4/domain.js';
import { worldView, familiesOf, offerWhy, boundKeys } from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/v4/quests/index.js';
const { g } = await registered({ board: null });
const content = g.content, s = structuredClone(g.state());
const halls = Object.values(s.places).filter(p => p.kind === 'settlement').map(p => p.id);
for (const rank of ['Novice', 'Proven']) {
  let hunts = 0, paired = 0; const examples = [];
  for (const branch of halls) {
    const w = worldView(s, content, { branch, rank, day: today(s) });
    const bound = boundKeys(s);
    const by = {};
    for (const f of familiesOf(content)) {
      if (f.ranks && !f.ranks.includes(rank)) continue;
      let made = []; try { made = f.offers(w); } catch { continue; }
      by[f.id] = made.filter(o => !offerWhy(w, o, bound));
    }
    for (const h of by.hunt || []) {
      hunts++;
      const p = h.parts[0].pop;
      const twin = [...(by.capture || []), ...(by.drive || [])].find(o => o.parts.some(x => x.animal?.species === p.species));
      if (twin) { paired++; if (examples.length < 4) examples.push(`${branch}: "${h.frame.title}" ⟷ "${twin.frame.title}"`); }
    }
  }
  console.log(`${rank}: hunt offers ${hunts}, with an opposite twin (capture/drive of the same species) ${paired} (${(100 * paired / Math.max(1, hunts)).toFixed(0)} %)`);
  examples.forEach(e => console.log('   ' + e));
}
