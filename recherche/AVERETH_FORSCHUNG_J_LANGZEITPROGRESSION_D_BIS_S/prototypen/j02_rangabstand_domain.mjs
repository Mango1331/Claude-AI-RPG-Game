// Forschung J · Prototyp J02 – Relevanz niedrigerer Ränge und Wirkung einer Rangunterdrückung (Domain-Varianten).
// Fragen: (1) Wie viel trägt ein niedrigerrangiger Kämpfer gegen ein höherrangiges Ziel noch bei, wenn die heutigen
// Formeln linear fortgeschrieben werden? (2) Was bewirkt die historische Rangunterdrückung des Regeltexts core.19
// („Universal lower-rank suppression“: ×0,65 auf die Kraft vor der Verteidigung, −20 % Endschaden; Besitzer ×1,2 und
// +20 %) gegenüber begrenzten Alternativen? Produktfunktionen: rawPower, scaleCreature, Formel max(P−D, P×0,1).
// Fortschreibung > L29 nach Forschung E Beleg 03 §2 (RECH, keine Kalibrierung, keine Domainregel des Produkts).
// Aufruf: node j02_rangabstand_domain.mjs <avereth-engine von cd5a9536> <ausgabeordner>
import fs from 'node:fs';
import path from 'node:path';
import { jlib, r1 } from './j_lib.mjs';

const [root, out] = process.argv.slice(2);
if (!root || !out) { console.error('Aufruf: node j02_rangabstand_domain.mjs <avereth-engine> <ausgabe>'); process.exit(2); }
const L = await jlib(root);
const R = L.RANKS;
const lv = (r) => L.mid[r];

// Varianten der Rangunterdrückung eines Ziels (Domaininhaber) gegenüber Angreifern unter B:
const VARIANTS = {
  none: { label: 'keine Unterdrückung (nur qualitatives Gesetz)', pre: 1, post: 1 },
  final20: { label: 'nur −20 % Endschaden', pre: 1, post: 0.8 },
  core19: { label: 'historisch core.19: ×0,65 vor DEF und −20 % Endschaden', pre: 0.65, post: 0.8 },
};

// T1: Schaden eines Angreifers (Warrior, Referenztechnik P5, Waffe W1) je Rangmitte gegen einen Bären je Rangmitte
const T1 = [];
for (const ar of R) for (const tr of R) {
  const a = L.sheetAt('warrior', lv(ar));
  const t = L.creature('bear', lv(tr));
  const dmg = L.postDef(a.raw, t.def);
  T1.push({ attacker: ar, target: tr, raw: Math.round(a.raw), targetDef: t.def, targetHp: t.max_hp, dmg: r1(dmg), pctHp: r1(100 * dmg / t.max_hp), strikes: Math.ceil(t.max_hp / dmg) });
}

// T2: Beitrag niedrigerer Ränge gegen ein Ziel der Rangmitte B/A/S mit und ohne Unterdrückung; Bezugsgröße: ein
// gleichrangiger Angreifer ohne Unterdrückung. „Horde“: so viele Angreifer des niedrigeren Rangs ergeben je Runde
// denselben Schaden wie ein gleichrangiger (lineare Summe, ohne Aktionsökonomie- oder Positionseffekte).
const T2 = [];
for (const tr of ['B', 'A', 'S']) {
  const t = L.creature('bear', lv(tr));
  const same = L.postDef(L.sheetAt('warrior', lv(tr)).raw, t.def);
  for (const ar of R.slice(0, R.indexOf(tr))) {
    const a = L.sheetAt('warrior', lv(ar));
    const row = { target: tr, attacker: ar, sameRankDmg: r1(same) };
    for (const [k, v] of Object.entries(VARIANTS)) {
      const below = R.indexOf(ar) < R.indexOf('B');
      const d = below ? L.postDef(a.raw * v.pre, t.def) * v.post : L.postDef(a.raw, t.def);
      row[k] = { dmg: r1(d), pctOfSame: r1(100 * d / same), horde: Math.ceil(same / d) };
    }
    T2.push(row);
  }
}

// T3: Verstärkung einer multiplikativen Kraftminderung durch die subtraktive Verteidigung: relative Schadensminderung
// eines ×0,65-Faktors vor DEF je Verhältnis Kraft/Verteidigung (reine Formel, unabhängig von Rängen)
const T3 = [];
for (const ratio of [10, 5, 3, 2, 1.6, 1.3, 1.1]) {
  const P = 100, Dd = P / ratio;
  const plain = L.postDef(P, Dd), supp = L.postDef(P * 0.65, Dd);
  T3.push({ powerToDefense: ratio, plain: r1(plain), suppressed: r1(supp), reductionPct: r1(100 * (1 - supp / plain)), withFinal20: r1(100 * (1 - supp * 0.8 / plain)) });
}

// T4: Gegenrichtung – ein Domaininhaber (B, A, S) gegen niedrigere Ränge: Anteil der Ziel-HP je Treffer ohne/mit
// historischer Besitzerverstärkung (×1,2 vor DEF, +20 % Endschaden); Ziel: Warrior-Blatt des niedrigeren Rangs
const T4 = [];
for (const or of ['B', 'A', 'S']) for (const tr of R.slice(0, R.indexOf(or))) {
  const o = L.sheetAt('warrior', lv(or));
  const t = L.sheetAt('warrior', lv(tr));
  // core.19 kennt die Verstärkung nur gegen Ziele unter B ohne eigene Domain; Ziele ab B bleiben unverstärkt
  const below = R.indexOf(tr) < R.indexOf('B');
  const plain = L.postDef(o.raw, t.def), boosted = below ? L.postDef(o.raw * 1.2, t.def) * 1.2 : plain;
  T4.push({ owner: or, target: tr, targetHp: t.hp, plainPctHp: r1(100 * plain / t.hp), core19PctHp: r1(100 * boosted / t.hp), hitsPlain: Math.ceil(t.hp / plain), hitsCore19: Math.ceil(t.hp / boosted) });
}

const result = { meta: { prototype: 'J02', product: 'cd5a9536 (.277)', node: process.version, variants: VARIANTS,
  note: 'RECH: Fortschreibung heutiger Formeln (Forschung E Beleg 03 §2), Waffe W1 nur Planungsrichtung, keine Domainregel des Produkts; core.19 ist ein historischer Regeltext (Core v1.21 #19), kein Kanon' }, T1, T2, T3, T4 };
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, 'j02_rangabstand_domain.json'), JSON.stringify(result, null, 1));

const md = ['# J02 · Relevanz niedrigerer Ränge und Rangunterdrückung (Ausgabe)', '',
  'Produkt .277 (`cd5a9536`). Angreifer: Warrior-Blatt der Rangmitte (Fortschreibung nach Forschung E, Referenztechnik Heavy Slash P5, Waffe W1). Ziel: Bär (Normal) derselben Rangmitte. Schaden nach Produktformel `max(P − DEF, P × 0,1)` ohne Varianz und Deckung. **RECH, keine Kalibrierung.**', ''];
md.push('## T1 · Anteil der Ziel-HP je Treffer (Zeile Angreifer, Spalte Ziel)', '', `| Angreifer \\ Ziel | ${R.join(' | ')} |`, `|---|${R.map(() => '---:').join('|')}|`);
for (const ar of R) md.push(`| ${ar} | ${R.map((tr) => { const x = T1.find((y) => y.attacker === ar && y.target === tr); return `${x.pctHp} % (${x.strikes})`; }).join(' | ')} |`);
md.push('', '(In Klammern: Treffer bis zum Fall.)', '', '## T2 · Beitrag niedrigerer Ränge gegen ein Ziel mit Rangunterdrückung', '', '| Ziel | Angreifer | gleichrangig | ohne Unterdrückung: % / Horde | nur −20 %: % / Horde | core.19: % / Horde |', '|---|---|---:|---|---|---|');
for (const r of T2) md.push(`| ${r.target} | ${r.attacker} | ${r.sameRankDmg} | ${r.none.pctOfSame} % / ${r.none.horde} | ${r.final20.pctOfSame} % / ${r.final20.horde} | ${r.core19.pctOfSame} % / ${r.core19.horde} |`);
md.push('', '„%“: Schaden je Treffer im Verhältnis zu einem gleichrangigen Angreifer ohne Unterdrückung; „Horde“: Anzahl Angreifer für denselben Rundenschaden (lineare Summe).', '',
  '## T3 · Verstärkung durch subtraktive Verteidigung (×0,65 vor DEF)', '', '| Kraft/Verteidigung | ohne | mit ×0,65 | Minderung | mit zusätzlich −20 % |', '|---:|---:|---:|---:|---:|');
for (const r of T3) md.push(`| ${r.powerToDefense} | ${r.plain} | ${r.suppressed} | ${r.reductionPct} % | ${r.withFinal20} % |`);
md.push('', '## T4 · Domaininhaber gegen niedrigere Ränge (Anteil Ziel-HP je Treffer)', '', 'Ziel: Warrior-Blatt der niedrigeren Rangmitte; core.19-Verstärkung nur gegen Ziele unter B (ab B: eigene Domain, keine Unterdrückung).', '', '| Inhaber | Ziel | ohne Verstärkung | core.19 (×1,2 und +20 %) | Treffer ohne / mit |', '|---|---|---:|---:|---|');
for (const r of T4) md.push(`| ${r.owner} | ${r.target} | ${r.plainPctHp} % | ${r.core19PctHp} % | ${r.hitsPlain} / ${r.hitsCore19} |`);
fs.writeFileSync(path.join(out, 'j02_rangabstand_domain.md'), md.join('\n') + '\n');
console.log('J02', T1.length, T2.length, T3.length, T4.length);
