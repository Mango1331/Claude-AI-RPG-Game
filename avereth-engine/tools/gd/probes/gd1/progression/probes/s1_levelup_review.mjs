// Experiment S1: replay U37's actual fight/level sequence under three PP rules (scratch model, product formulas).
// Fights in order with PC level, foe max level, skills used (from encounter summaries/growth.noted of the export).
const fights = [
  { i: 19, pc: 1, foe: 3, used: ['LL', 'RC', 'BA'] }, { i: 25, pc: 2, foe: 1, used: ['LL', 'RC'] }, { i: 39, pc: 3, foe: 1, used: ['RC'] },
  { i: 45, pc: 3, foe: 1, used: ['LL', 'RC'] }, { i: 67, pc: 4, foe: 5, used: ['LL', 'RC'] }, { i: 81, pc: 6, foe: 5, used: ['LL', 'RC'] },
  { i: 95, pc: 7, foe: 6, used: ['LL', 'RC', 'BA'] }, { i: 113, pc: 9, foe: 3, used: ['LL', 'RC'] }, { i: 115, pc: 9, foe: 2, used: ['LL', 'RC'] },
  { i: 141, pc: 10, foe: 14, used: ['LL', 'RC'] }, { i: 163, pc: 14, foe: 5, used: ['LL', 'RC'] }, { i: 169, pc: 14, foe: 7, used: ['LL', 'RC'] },
  { i: 221, pc: 15, foe: 1, used: ['LL', 'RC'] },
];
const levelUps = [19, 25, 45, 67, 67, 81, 95, 101, 115, 141, 141, 147, 147, 169, 235, 235]; // message index of each level-up (L2..L17)
const NEED = 50, AWARD = 18; // C1 promotion PP (f_balance), 12 x Precision affinity 1.5
const adv = (s, n) => { if (s.p >= 5) return; s.pp += n; while (s.p < 5 && s.pp >= NEED) { s.pp -= NEED; s.p++; } if (s.p >= 5) s.pp = 0; };
function run(rule) {
  const sk = { LL: { p: 1, pp: 0 }, RC: { p: 1, pp: 0 }, BA: { p: 1, pp: 0 } };
  let since = new Set(); let earned = new Set(); const at = {}; let lv = 1; const events = [...fights.map((f) => ({ ...f, k: 'f' })), ...levelUps.map((i) => ({ i, k: 'l' }))].sort((a, b) => a.i - b.i || (a.k === 'f' ? -1 : 1));
  let awards = 0;
  for (const e of events) {
    if (e.k === 'f') {
      const gate = rule === 'rank_floor' ? Math.min(e.pc - 4, [1, 15, 30][Math.floor((e.pc - 1) / 15)] ) : e.pc - 4;
      for (const s of e.used) { const ok = rule === 'rank_floor' ? e.foe >= gate : e.foe >= e.pc - 4; if (ok) { adv(sk[s], AWARD); awards++; earned.add(s); } since.add(s); }
    } else {
      lv++;
      if (rule === 'levelup_review') { for (const s of since) { adv(sk[s], AWARD); awards++; } }
      if (rule === 'catchup') { for (const s of since) if (!earned.has(s)) { adv(sk[s], AWARD); awards++; } }
      since = new Set(); earned = new Set();
      if ([10, 15, 17].includes(lv)) at[lv] = Object.entries(sk).map(([k, v]) => `${k} P${v.p}${v.p < 5 ? ` ${v.pp}/${NEED}` : ''}`).join(', ');
    }
  }
  return { rule, awards, at };
}
for (const r of ['current', 'levelup_review', 'catchup', 'rank_floor']) console.log(JSON.stringify(run(r)));
