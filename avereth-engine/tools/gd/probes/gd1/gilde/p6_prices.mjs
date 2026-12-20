// Probe P6: what each family pays for the same world, all candidates of the pool (not only drawn ones), Novice and Proven,
// at three halls. Pay and XP by the engine's contractReward; grouped by family, normalised to a DEFEAT hunt of the same level.
import { registered } from '/home/user/Claude-AI-RPG-Game/avereth-engine/tests/v4/chain_lib.js';
import { today } from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/v4/domain.js';
import { worldView, familiesOf, contractReward, offerWhy, boundKeys } from '/home/user/Claude-AI-RPG-Game/avereth-engine/src/v4/quests/index.js';
const { g } = await registered({ board: null });
const content = g.content, s = structuredClone(g.state());
const effort = { hunt: 'Kampf (zählt Kills)', clear: 'Dungeon-Ebene räumen', head: 'Boss/Wächter', recover: 'Suchen', reclaim: 'Kampf + Schutzgut', guard: 'Wache, Alarm 75 %',
  rescue: 'kein Kampf, Frist', escort: 'kein Kampf', capture: 'AGI vs 3, wiederholbar', drive: 'WIL vs 3, wiederholbar, Frist', open: 'STR vs 3', interrupt: 'INT vs 3, Frist', supply: 'kaufen (1 g/Ration)', composite: '-' };
for (const rank of ['Novice', 'Proven']) {
  const rows = {};
  for (const branch of ['loc.alderwatch', 'loc.glassmere', 'loc.blackgate']) {
    const need = { branch, rank, day: today(s) };
    const w = worldView(s, content, need);
    const bound = boundKeys(s);
    for (const f of familiesOf(content)) {
      if (f.ranks && !f.ranks.includes(rank)) continue;
      let made = [];
      try { made = f.offers(w); } catch (e) { continue; }
      for (const o of made) {
        if (offerWhy(w, o, bound)) continue;
        const r = contractReward(content, o, s);
        const hunt = contractReward(content, { level: o.level, qtype: 'minor', scope: 0, parts: [{ block: 'DEFEAT', qty: 1, pop: { site: { ring: 0 }, group: [1, 1] } }] }, s);
        (rows[f.id] ||= []).push({ level: o.level, gold: r.pay_gold, xp: r.xp, rg: r.pay_gold / Math.max(1, hunt.pay_gold), rx: r.xp / Math.max(1, hunt.xp) });
      }
    }
  }
  console.log(`== ${rank} (alle Kandidaten an Alderwatch, Glassmere, Blackgate)`);
  for (const [f, xs] of Object.entries(rows).sort()) {
    const avg = (k) => xs.reduce((n, x) => n + x[k], 0) / xs.length;
    console.log(`${f.padEnd(10)} n=${String(xs.length).padStart(3)} Level Ø ${avg('level').toFixed(1).padStart(4)} · Gold Ø ${avg('gold').toFixed(0).padStart(4)} · XP Ø ${avg('xp').toFixed(0).padStart(5)} · vs. Einzeljagd gleichen Levels: Gold ×${avg('rg').toFixed(2)} XP ×${avg('rx').toFixed(2)} · ${effort[f] || ''}`);
  }
}
