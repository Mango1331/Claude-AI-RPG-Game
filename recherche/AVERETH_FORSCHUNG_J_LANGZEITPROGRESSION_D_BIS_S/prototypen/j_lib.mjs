// Forschung J · gemeinsame Hilfsfunktionen der Offline-Prototypen J01/J02.
// Liest ausschließlich Produktfunktionen und Content eines festen Checkouts (Produkt .277 = cd5a9536), ändert nichts.
// Die Fortschreibung über L29 hinaus folgt exakt der Methode aus Forschung E, Beleg 03 §2 (run_rank.mjs):
// Basis 5, +1 auf beide Favoriten, 5 freie Punkte je Level nach den Produkt-Builds (tools/sim/balance/engine.mjs),
// Waffe W1 = 14 × 1,4^Rang (ENT-103, nur Planungsrichtung), Rüstung fine linear ×(1 + 0,75 R).
// Alles jenseits von L29 ist RECH (Fortschreibung heutiger Formeln), keine D–S-Kalibrierung und kein Produktwert.
import path from 'node:path';
import { pathToFileURL } from 'node:url';

export async function jlib(root) {
  const imp = (p) => import(pathToFileURL(path.resolve(root, p)).href);
  const { engine } = await imp('tools/sim/balance/engine.mjs');
  const E = await engine(root);
  const c = E.c;
  const { checkChance } = await imp('src/checks.js');
  const { rawPower } = await imp('src/derived.js');
  const { scaleCreature } = await imp('src/npcgen.js');
  const RANKS = c.rules.ranks.order;
  const RANKI = Object.fromEntries(RANKS.map((r, i) => [r, i]));
  const rankOf = (lv) => c.rules.ranks.bands.find((b) => lv >= b.min && lv <= b.max)?.rank || 'S';
  const mid = Object.fromEntries(c.rules.ranks.bands.map((b) => [b.rank, Math.round((b.min + b.max) / 2)]));
  const fav = (cls) => c.classes.get(cls).favored;

  /** Werte eines Charakters auf Level lv nach Produkt-Build `style` (Methode Forschung E, Beleg 03 §2). */
  function statsAt(cls, lv, style = 'balanced') {
    const st = { STR: 5, VIT: 5, AGI: 5, INT: 5, PER: 5, WIL: 5 };
    for (const f of fav(cls)) st[f] += 1;
    const w = E.builds[cls][style];
    const tot = Object.values(w).reduce((a, b) => a + b, 0);
    const free = 5 * (lv - 1);
    let left = free;
    const ks = Object.keys(w);
    ks.forEach((k, i) => { const n = i === ks.length - 1 ? left : Math.floor(free * w[k] / tot); st[k] += n; left -= n; });
    return st;
  }

  const REF = { warrior: 'warrior.heavy_slash', mage: 'mage.flame_lance', rogue: 'rogue.piercing_thrust' };
  const p5 = c.rules.proficiency.levels['5'].power;
  const weaponW1 = (R) => Math.round(14 * 1.4 ** R);

  /** Kampfblatt (Fortschreibung): Rohschaden P5 der Referenztechnik, HP, DEF, MDEF. */
  function sheetAt(cls, lv, style = 'balanced') {
    const R = RANKI[rankOf(lv)];
    const st = statsAt(cls, lv, style);
    const sk = c.skills.get(REF[cls]);
    const wpn = weaponW1(R);
    const derived = { atk: cls === 'mage' ? 0 : wpn, matk: cls === 'mage' ? wpn : 0 };
    const raw = rawPower(sk, st, derived) * p5;
    const hp = 50 + 5 * lv + 5 * st.VIT;
    const def = Math.floor(st.VIT / 4) + Math.round((cls === 'warrior' ? 7 : 3) * (1 + 0.75 * R));
    const mdef = Math.floor(st.WIL / 4) + Math.round((cls === 'warrior' ? 2 : 4) * (1 + 0.75 * R));
    return { cls, level: lv, rank: rankOf(lv), stats: st, raw, magical: sk.attack.damage_type === 'magical', hp, def, mdef, weapon: wpn };
  }

  const creature = (anchor, lv, type = 'normal') => scaleCreature(c.anchors.get(anchor), lv, type, c);
  /** Produktformel nach Verteidigung (combat.js resolveStrike): max(P − D, P × 0,10), ohne Varianz/Deckung. */
  const postDef = (power, defense) => Math.max(power - defense, power * c.rules.damage.defense_floor_share);

  return { c, E, checkChance, rawPower, scaleCreature, RANKS, RANKI, rankOf, mid, statsAt, sheetAt, creature, postDef };
}

export const r1 = (x) => Math.round(x * 10) / 10;
export const r0 = (x) => Math.round(x);
