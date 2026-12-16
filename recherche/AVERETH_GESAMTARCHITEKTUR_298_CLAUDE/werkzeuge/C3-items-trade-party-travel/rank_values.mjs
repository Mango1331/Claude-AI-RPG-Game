const { loadProductContent } = await import('/home/user/a0/avereth-engine/tests/helpers.js');
const I = await import('/home/user/a0/avereth-engine/src/v4/items.js');
const content = await loadProductContent();
const ranks = content.rules.ranks.order;
const loot = content.monsters.loot;
const rows = [];
for (const [i, r] of ranks.entries()) {
  const pelt = Math.max(1, Math.round(8 * (loot.rank_value_factor) ** i));
  const trophy = loot.special.material_gold * 3 ** i, boss = loot.special.boss_trophy_gold * 3 ** i;
  let sword = null, swordFine = null, potion = null;
  try { const p = I.gearOfferProfile(content, { base: 'sword', quality: 'common', rank: r }); sword = p ? I.gearRetailPrice(content, p) : null; } catch (e) { sword = 'err:' + e.message.slice(0, 30); }
  try { const p = I.gearOfferProfile(content, { base: 'sword', quality: 'fine', rank: r }); swordFine = p ? I.gearRetailPrice(content, p) : null; } catch (e) { swordFine = 'err'; }
  try { const p = I.itemProfile(content, { name: `${r}-Rank Healing Potion` }); potion = p?.value_gold ?? null; } catch (e) { potion = 'err'; }
  rows.push({ rank: r, wolfPelt: pelt, peltResale75: Math.max(1, Math.round(pelt * 0.75)), eliteTrophy: trophy, bossTrophy: boss, swordCommon: sword, swordCommonResale50: typeof sword === 'number' ? Math.max(1, Math.floor(sword / 2)) : null, swordFine, healingPotion: potion });
}
console.table(rows);
