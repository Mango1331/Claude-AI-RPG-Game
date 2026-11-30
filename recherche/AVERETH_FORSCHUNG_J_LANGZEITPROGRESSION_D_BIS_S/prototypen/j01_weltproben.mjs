// Forschung J · Prototyp J01 – Weltproben, Heimlichkeit und Wahrnehmung bei steigendem Machtrang.
// Frage: Werden Proben außerhalb des Kampfes (ability_world, attempt, Heimlichkeit) ab D durch die heutigen festen
// Schwierigkeiten automatisch? Wie stark müsste eine Schwierigkeit mit dem Rang wachsen, damit eine Probe ihren
// Charakter behält? Produktfunktionen: src/checks.js checkChance (a / (a + o)), rules.checks.difficulty_scores,
// rules.checks.creature_detection. Werte jenseits L29: Fortschreibung (RECH), siehe j_lib.mjs.
// Aufruf: node j01_weltproben.mjs <avereth-engine von cd5a9536> <ausgabeordner>
import fs from 'node:fs';
import path from 'node:path';
import { jlib, r1 } from './j_lib.mjs';

const [root, out] = process.argv.slice(2);
if (!root || !out) { console.error('Aufruf: node j01_weltproben.mjs <avereth-engine> <ausgabe>'); process.exit(2); }
const L = await jlib(root);
const { c } = L;
const D = c.rules.checks.difficulty_scores;
const DIFFS = ['easy', 'moderate', 'hard', 'very_hard'].filter((k) => Number.isFinite(D[k]));
const creatureDetection = c.rules.checks.creature_detection?.value ?? 5;
const LEVELS = [1, 7, 14, 22, 29, 37, 52, 67, 82, 97];
const PRIMARY = { warrior: 'STR', mage: 'INT', rogue: 'AGI' };
const chance = (a, o) => L.checkChance(a, o).chance;

// T1: Probe des Hauptwerts gegen die festen Schwierigkeiten
const T1 = [];
for (const cls of ['warrior', 'mage', 'rogue']) for (const style of ['balanced', 'offensive']) for (const lv of LEVELS) {
  const st = L.statsAt(cls, lv, style);
  const a = st[PRIMARY[cls]];
  T1.push({ cls, style, level: lv, rank: L.rankOf(lv), stat: PRIMARY[cls], value: a, ...Object.fromEntries(DIFFS.map((d) => [d, r1(chance(a, D[d]))])) });
}

// T2: Heimlichkeit (AGI) gegen Kreaturen-Wahrnehmung (fester Vorschlagswert) und gegen gleichstufige Menschen
const T2 = [];
for (const lv of LEVELS) for (const style of ['balanced', 'offensive']) {
  const agi = L.statsAt('rogue', lv, style).AGI;
  const watchfulPer = L.statsAt('rogue', lv, 'balanced').PER;      // aufmerksamer Späher gleicher Stufe (Rogue-Build)
  const ordinaryPer = L.statsAt('warrior', lv, 'balanced').PER;    // gewöhnlicher Kämpfer gleicher Stufe (kein PER-Gewicht)
  const lowerRankPer = L.statsAt('rogue', Math.max(1, lv - 15), 'balanced').PER; // aufmerksamer Späher einen Rang tiefer
  T2.push({ level: lv, rank: L.rankOf(lv), style, AGI: agi,
    vsCreature: r1(chance(agi, creatureDetection)), vsWatchfulSame: r1(chance(agi, watchfulPer)), vsOrdinarySame: r1(chance(agi, ordinaryPer)),
    vsWatchfulOneRankLower: r1(chance(agi, lowerRankPer)), watchfulPer, ordinaryPer, creatureDetection });
}

// T3: Faktor, um den eine Schwierigkeit wachsen müsste, damit die Chance der eines F-Charakters (L7) gegen dieselbe
// Grundschwierigkeit entspricht (a/(a+o) konstant ⇔ o skaliert mit a). Reine Rechnung, kein Vorschlagswert.
const T3 = [];
for (const cls of ['warrior', 'mage', 'rogue']) for (const style of ['balanced', 'offensive']) {
  const a7 = L.statsAt(cls, 7, style)[PRIMARY[cls]];
  const row = { cls, style, stat: PRIMARY[cls], f7: a7 };
  for (const r of L.RANKS) row[r] = r1(L.statsAt(cls, L.mid[r], style)[PRIMARY[cls]] / a7);
  T3.push(row);
}

// T4: Kette dreier unabhängiger „harter“ Proben (z. B. Hindernisfolge einer Expedition): Erfolgswahrscheinlichkeit aller drei
const T4 = T1.filter((r) => r.style === 'balanced').map((r) => ({ cls: r.cls, level: r.level, rank: r.rank, hardOnce: r.hard, hardThrice: r1((r.hard / 100) ** 3 * 100) }));

const result = { meta: { prototype: 'J01', product: 'cd5a9536 (.277)', node: process.version, difficulty_scores: D, creatureDetection,
  note: 'RECH mit Produktfunktion checkChance; Werte > L29 Fortschreibung nach Forschung E Beleg 03 §2; keine Kalibrierung' }, T1, T2, T3, T4 };
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, 'j01_weltproben.json'), JSON.stringify(result, null, 1));

// Kurzbericht
const md = [];
md.push('# J01 · Weltproben und Wahrnehmung bei steigendem Rang (Ausgabe)', '',
  `Produkt .277 (\`cd5a9536\`), \`checkChance\` = a/(a+o) in %, Schwierigkeiten ${DIFFS.map((d) => `${d} ${D[d]}`).join(', ')}; Kreaturen-Wahrnehmung (Vorschlagswert im Produkt) ${creatureDetection}. Werte über L29: Fortschreibung (RECH).`, '');
// Die Produkt-Builds gewichten den Hauptwert aller Klassen gleich (balanced 2:2:1, offensive 3:1:1): T1/T4 sind für
// Warrior/STR, Mage/INT und Rogue/AGI identisch; die Datei j01_weltproben.json enthält alle drei.
const same = ['warrior', 'mage', 'rogue'].every((cls) => T1.filter((r) => r.cls === cls).map((r) => r.value).join() === T1.filter((r) => r.cls === 'warrior').map((r) => r.value).join());
md.push('## T1 · Hauptwert gegen feste Schwierigkeit (balanced / offensive)', '', same ? 'Für Warrior/STR, Mage/INT und Rogue/AGI identisch (gleich gewichtete Produkt-Builds); gezeigt einmal.' : 'Je Klasse.', '', '| Hauptwert | Level | Rang | Wert bal/off | easy | moderate | hard | very_hard (bal) | very_hard (off) |', '|---|---:|---|---|---:|---:|---:|---:|---:|');
for (const cls of (same ? ['warrior'] : ['warrior', 'mage', 'rogue'])) for (const lv of LEVELS) {
  const b = T1.find((r) => r.cls === cls && r.level === lv && r.style === 'balanced');
  const o = T1.find((r) => r.cls === cls && r.level === lv && r.style === 'offensive');
  md.push(`| ${same ? 'STR/INT/AGI' : `${cls} (${b.stat})`} | ${lv} | ${b.rank} | ${b.value}/${o.value} | ${b.easy} | ${b.moderate} | ${b.hard} | ${b.very_hard} | ${o.very_hard} |`);
}
md.push('', '## T2 · Heimlichkeit (Rogue-AGI) gegen Beobachter', '', '| Level | Rang | AGI bal | gegen Kreatur (5) | gegen aufmerksamen Menschen gleicher Stufe | gegen gewöhnlichen Menschen gleicher Stufe | gegen aufmerksamen Menschen einen Rang tiefer |', '|---:|---|---:|---:|---:|---:|---:|');
for (const r of T2.filter((x) => x.style === 'balanced')) md.push(`| ${r.level} | ${r.rank} | ${r.AGI} | ${r.vsCreature} | ${r.vsWatchfulSame} (PER ${r.watchfulPer}) | ${r.vsOrdinarySame} (PER ${r.ordinaryPer}) | ${r.vsWatchfulOneRankLower} |`);
md.push('', '## T3 · Nötiger Schwierigkeitsfaktor für gleiche Chance wie ein F-Charakter (L7)', '', '| Klasse | Build | Wert L7 | F | E | D | C | B | A | S |', '|---|---|---:|---:|---:|---:|---:|---:|---:|---:|');
for (const r of (same ? T3.filter((x) => x.cls === 'warrior') : T3)) md.push(`| ${r.cls} (${r.stat}) | ${r.style} | ${r.f7} | ${L.RANKS.map((k) => r[k]).join(' | ')} |`);
md.push('', '## T4 · Drei harte Proben hintereinander (balanced)', '', '| Hauptwert | Level | Rang | eine | alle drei |', '|---|---:|---|---:|---:|');
for (const r of (same ? T4.filter((x) => x.cls === 'warrior') : T4)) md.push(`| ${same ? 'STR/INT/AGI' : r.cls} | ${r.level} | ${r.rank} | ${r.hardOnce} | ${r.hardThrice} |`);
fs.writeFileSync(path.join(out, 'j01_weltproben.md'), md.join('\n') + '\n');
console.log('J01', T1.length, T2.length, T3.length, T4.length);
