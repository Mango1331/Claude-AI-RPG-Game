// Forschung J · Prototyp J04 – Angekündigte Signaturangriffe: Entscheidungswert ohne HP-Inflation.
// Frage: Gibt ein angekündigter schwerer Angriff (Ladung im Zug t, Auslösung im Zug t+1) bestehenden Defensivfähigkeiten
// einen Zweck, ohne dass der Gegner mehr Lebenspunkte oder einen höheren Durchschnittsschaden braucht? Wo liegt der
// Korridor zwischen „Gegenmittel zu billig“ (Signatur wertlos) und „ohne Gegenmittel unfair“?
// Produktwerte: Bär als Boss (scaleCreature), Warrior-Blatt (Fortschreibung Forschung E), Guard (temp_def 3 + VIT×0,5),
// Deflect (−25 %), Schadensformel max(P−D, P×0,1). Die Signatur selbst ist eine HYPOTHESE (KAMPF-04), kein Produktwert.
// Aufruf: node j04_ankuendigung.mjs <avereth-engine von cd5a9536> <ausgabeordner>
import fs from 'node:fs';
import path from 'node:path';
import { jlib, r1 } from './j_lib.mjs';

const [root, out] = process.argv.slice(2);
if (!root || !out) { console.error('Aufruf: node j04_ankuendigung.mjs <avereth-engine> <ausgabe>'); process.exit(2); }
const L = await jlib(root);
const guardSk = L.c.skills.get('warrior.guard').effects[0];
const deflectPct = L.c.skills.get('warrior.deflect').effects[0].pct;

const ROWS = [];
for (const level of [12, 22, 37]) {            // F oben, E Mitte, D Mitte (D: Fortschreibung)
  const pc = L.sheetAt('warrior', level);
  const boss = L.creature('bear', level, 'boss');
  const hit = (mult, extraDef = 0, reduce = 0) => L.postDef(boss.atk * mult, pc.def + extraDef) * (1 - reduce / 100);
  const own = L.postDef(pc.raw, boss.def);      // Alarics Treffer je eigenem Angriff (Heavy Slash P5)
  const guardDef = Math.floor(guardSk.base + pc.stats[guardSk.stat] * guardSk.coef);
  // Referenz ohne Signatur: zwei gewöhnliche Bärenzüge, Alaric greift zweimal an
  const base = { taken: 2 * hit(1), dealt: 2 * own };
  for (const mult of [1.5, 2.0, 2.5, 3.0]) {
    // Mit Signatur: Zug t lädt (kein Schaden), Zug t+1 löst mit mult aus (gleicher Durchschnitt bei mult = 2,0)
    const options = {
      ignorieren: { taken: hit(mult), dealt: 2 * own, cost: 'nichts' },
      guard: { taken: hit(mult, guardDef), dealt: own, cost: 'Hauptaktion in Zug t (kein Angriff)' },
      deflect: { taken: hit(mult, 0, deflectPct), dealt: own, cost: 'Hauptaktion in Zug t' },
      // Ausweichen: Haupt- und Nebenaktion in frei gewählter Reihenfolge (Kanon §5): erst angreifen, dann ein Band
      // zurück; der Schlag trifft das leere Band. In Zug t+1 schließt er mit der Nebenaktion wieder auf und greift an.
      ausweichen_nahkampf: { taken: 0, dealt: 2 * own, cost: 'nur die Nebenaktion (Angriff zuerst, dann Schritt)' },
      ausweichen_fernkampf: { taken: 0, dealt: 2 * own, cost: 'Nebenaktion; Fernkämpfer greift weiter an' },
      unterbrechen: { taken: 0, dealt: own, cost: 'Kontrollfähigkeit als Hauptaktion (z. B. Stoß, ab D denkbar)' },
      // Variante „Weitschlag“: der Schlag trifft ENGAGED und SHORT; ein Bandschritt (Nebenaktion) reicht nicht mehr, nur
      // zwei Bänder (heute nur mit Hauptaktion + Nebenaktion oder einer späteren Zweibandbewegung) – Nahkämpfer verliert Angriff
      weitschlag_ein_band: { taken: hit(mult), dealt: 2 * own, cost: 'Nebenaktion verpufft: Schlag erreicht SHORT' },
      // zwei Bänder in einem Zug gibt es heute nicht (Bandschritt und Mobilitätsfähigkeit belegen denselben Minor-Slot);
      // möglich wären Flucht (ganzer Zug) oder eine spätere Zweibandbewegung (Katalog BEW-01)
      weitschlag_zwei_baender: { taken: 0, dealt: own, cost: 'heute nur Flucht (ganzer Zug); später Zweibandbewegung (BEW-01) statt Angriff' },
      // Qualitative Abwehr (Hypothese, z. B. ab D): eine vorbereitete Parade hebt genau einen angekündigten Schlag auf
      parade_qualitativ: { taken: 0, dealt: own, cost: 'vorbereitete Reaktion als Hauptaktion in Zug t (Hypothese)' },
    };
    const best = Object.entries(options).filter(([k]) => k !== 'ausweichen_fernkampf').reduce((a, b) => (b[1].dealt - b[1].taken > a[1].dealt - a[1].taken ? b : a));
    ROWS.push({ level, rank: L.rankOf(level), mult, bossAtk: boss.atk, pcHp: pc.hp, pcDef: pc.def, guardDef,
      basePctHp: r1(100 * base.taken / pc.hp), ...Object.fromEntries(Object.entries(options).map(([k, v]) => [k, { takenPctHp: r1(100 * v.taken / pc.hp), net: r1(v.dealt - v.taken), cost: v.cost }])),
      bestMelee: best[0] });
  }
}
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, 'j04_ankuendigung.json'), JSON.stringify({ meta: { prototype: 'J04', product: 'cd5a9536 (.277)', node: process.version, note: 'RECH; Signatur ist Hypothese (KAMPF-04); D-Zeile Fortschreibung' }, ROWS }, null, 1));
const md = ['# J04 · Angekündigter Signaturangriff: Entscheidungswert (Ausgabe)', '',
  'Bär als Boss gegen Warrior-Blatt gleichen Levels. Signatur (Hypothese): Zug t „holt aus“, Zug t+1 Schlag mit Faktor ×m auf das Band ENGAGED. Spalten: erlittener Schaden in % der LP über beide Züge; in Klammern Nettowert (verursachter minus erlittener Schaden). Referenz: zwei gewöhnliche Bärenzüge ohne Signatur.', '',
  '| Level | Rang | m | Referenz | ignorieren | Guard | Deflect | Ausweichen (Nahkampf) | Ausweichen (Fernkampf) | Unterbrechen | Weitschlag: ein Band | Weitschlag: zwei Bänder | Parade (qualitativ) |', '|---:|---|---:|---:|---|---|---|---|---|---|---|---|---|'];
const f = (o) => `${o.takenPctHp} % (${o.net})`;
for (const r of ROWS) md.push(`| ${r.level} | ${r.rank} | ${r.mult} | ${r.basePctHp} % | ${f(r.ignorieren)} | ${f(r.guard)} | ${f(r.deflect)} | ${f(r.ausweichen_nahkampf)} | ${f(r.ausweichen_fernkampf)} | ${f(r.unterbrechen)} | ${f(r.weitschlag_ein_band)} | ${f(r.weitschlag_zwei_baender)} | ${f(r.parade_qualitativ)} |`);
md.push('', 'Lesart: Ein angekündigter Schlag nur auf ENGAGED wird von einer Nebenaktion vollständig vermieden – weil Haupt- und Nebenaktion frei kombinierbar sind, kostet das auch den Nahkämpfer keinen Angriff (dominant). Prozentuale bzw. kleine flache Defensivwerte (Guard, Deflect) sind gegen einen großen Einzeltreffer im Nettowert schlechter als Ignorieren, weil sie den eigenen Angriff kosten. Ein Weitschlag über zwei Bänder lässt sich heute nur durch Flucht vermeiden; erst eine spätere Zweibandbewegung oder Kontrolle macht daraus eine Entscheidung mit Preis. Eine qualitative Abwehr (Parade hebt genau einen angekündigten Schlag auf) gibt der Defensive einen klaren Zweck.');
fs.writeFileSync(path.join(out, 'j04_ankuendigung.md'), md.join('\n') + '\n');
console.log('J04', ROWS.length);
