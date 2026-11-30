// Forschung E · price and value table from the product functions (itemProfile/valueOf/gearRetailPrice/skillSource),
// F and E as implemented, D–S as the unchanged formula would extrapolate them (no D–S content exists).
import path from 'node:path'; import fs from 'node:fs'; import { pathToFileURL } from 'node:url';
const root = process.argv[2]; const out = process.argv[3];
const imp = (p) => import(pathToFileURL(path.join(root, p)).href);
const { load } = await imp('tools/sim/combat.mjs'); const c = await load();
const { itemProfile, gearRetailPrice, skillSource } = await imp('src/v4/items.js');
const rows = [];
for (const rank of ['F', 'E', 'D', 'C', 'B', 'A', 'S']) for (const q of ['crude', 'common', 'fine', 'superior', 'exceptional'])
  for (const base of ['longsword', 'staff', 'chainmail', 'robes', 'shield']) {
    let p = null; try { p = itemProfile(c, { name: `${q} ${rank}-Rank ${base}`, balance: true }); } catch (e) { p = { err: e.message }; }
    if (!p || p.err) { rows.push({ rank, q, base, err: p?.err || 'none' }); continue; }
    rows.push({ rank, q, base, atk: p.atk, matk: p.matk, def: p.def, mdef: p.mdef, value: p.value_cp, retail: gearRetailPrice(c, p) });
  }
const restore = [];
for (const rank of ['F', 'E', 'D']) for (const n of ['Healing Potion', 'Mana Potion', 'Stamina Tonic']) {
  const p = itemProfile(c, { name: `${rank}-Rank ${n}`, kind: 'item' }); restore.push({ rank, n, amount: p?.amount, value: p?.value_cp });
}
const sources = [];
for (const rank of ['F', 'E']) for (const n of ['skill stone', 'manual']) { let p = null; try { p = skillSource(c, { name: `${rank}-Rank Iron Strike ${n}`, teaches: { fn: 'strike', tags: ['Martial'] } }); } catch (e) { p = { err: e.message }; } sources.push({ rank, n, value: p?.value_cp, err: p?.err }); }
const loot = c.monsters.loot;
const mats = Object.fromEntries(Object.entries(loot.anchors).filter(([, v]) => Array.isArray(v)).map(([k, v]) => [k, v.reduce((n, m) => n + m.value_cp * (m.qty[0] + m.qty[1]) / 2 * (m.only_if ? 0.5 : 1), 0)]));
fs.writeFileSync(path.join(out, 'econ_table.json'), JSON.stringify({ rows, restore, sources, matsF: mats, rankValueFactor: loot.rank_value_factor, special: loot.special.tiers, boardGuide: c.rules.guild.board.payout_guide_cp, novice: c.rules.guild.outdoor_boards.Novice.payout, proven: c.rules.guild.outdoor_boards.Proven.payout, registration: c.rules.guild.registration_fee_cp, manualF: [c.rules.f_balance.guild_manual_cp, c.rules.growth.guild_manual_cp] }, null, 1));
const show = rows.filter((r) => ['longsword', 'chainmail'].includes(r.base));
for (const r of show) console.log(r.rank, r.q.padEnd(11), r.base.padEnd(9), r.err || `atk ${r.atk} def ${r.def} mdef ${r.mdef} value ${r.value} retail ${r.retail}`);
console.log(restore, sources, mats);
