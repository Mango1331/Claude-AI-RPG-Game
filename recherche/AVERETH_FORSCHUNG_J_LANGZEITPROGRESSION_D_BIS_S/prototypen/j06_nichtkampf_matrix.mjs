// Forschung J · Prototyp J06 – Nichtkämpferische Skillnutzung als geschlossene Affordanzmatrix (PROG-05).
// Frage: Lassen sich die typischen kreativen Anwendungen (Feuer entzündet, Eis auf Wasser, Wind bewegt Leichtes,
// Barriere, Heilung, Wahrnehmung, Hindernisse, Schatten, Bewegung, Untersuchung) deterministisch und ohne zweites
// Skillsystem einordnen – mit klarer Grenze zwischen freier Erzählung, Engineprobe, automatischer Buchung, Unmöglichem
// und Ausgeschlossenem? Reines Entscheidungsmodell über daten/nichtkampf_affordanzen.json, kein Produktimport.
// Aufruf: node j06_nichtkampf_matrix.mjs <datenordner> <ausgabeordner>
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const [dataDir, out] = process.argv.slice(2);
if (!dataDir || !out) { console.error('Aufruf: node j06_nichtkampf_matrix.mjs <daten> <ausgabe>'); process.exit(2); }
const M = JSON.parse(fs.readFileSync(path.join(dataDir, 'nichtkampf_affordanzen.json'), 'utf8'));
const RANKS = ['F', 'E', 'D', 'C', 'B', 'A', 'S'];
// heute (.277) über ability_world auf vorhandene Merkmale (obstacle/hazard) erreichbar: disable/pass mit Skill-Hauptwert
const TODAY = new Set(['aufbrechen', 'ueberwinden']);
const PARTLY_TODAY = { bewegen_leicht: 'nur als Entschärfen eines vorhandenen Gas-Gefahrenmerkmals', loeschen: 'nur wenn das Feuer als Gefahrenmerkmal etabliert ist', offenbaren: 'Suche mit PER auf verborgene Merkmale (Kanon Szene/Wahrnehmung), keine Magiewahrnehmung', untersuchen: 'nur Erzählung; Merkmal/Herkunft von Unikaten erst mit Fachplan G' };
const NEEDS = { heilen: 'B-01 Verbündetenziel', reinigen: 'B-02 Zustandsliste', gefrieren: 'B-09 befristetes Merkmal', formen: 'B-09 befristetes Merkmal', sperren: 'B-09 befristetes Merkmal', entzuenden: 'B-09 Merkmalszustand', erhellen: 'B-09 Szenenzustand', verhuellen: 'Modifikator der bestehenden Heimlichkeitsprobe', untersuchen: 'G-Unikatprofil (trait/provenance)' };

function sourceMatches(q, skill) {
  return (q.aspekt || []).some((a) => (skill.aspects || []).includes(a)) || (q.tag || []).some((t) => (skill.tags || []).includes(t))
    || (q.funktion || []).includes(skill.funktion) || (q.effekt || []).some((e) => (skill.effects || []).includes(e)) || (q.wert || []).includes(skill.wert);
}

function classify(intent) {
  const { effekt, skill, ziel, rang } = intent;
  if (M.ausgeschlossen[effekt]) return { klasse: 'ausgeschlossen', warum: M.ausgeschlossen[effekt], buchung: 'nichts; Erzähler beschreibt Grenze' };
  const w = M.welteffekte[effekt];
  if (!w) return { klasse: 'ausgeschlossen', warum: 'keine Welteffektart der geschlossenen Liste', buchung: 'nichts' };
  if (ziel.einsatz === 'gering' && !ziel.unsicher) return { klasse: 'erzählt', warum: 'kein Einsatz, keine Unsicherheit (Core #7): freie Erzählung', buchung: 'nichts (keine Kosten, keine PP)' };
  if (!sourceMatches(w.quelle, skill)) return { klasse: 'keine Grundlage', warum: `${skill.name} trägt keine passende Quelle (${JSON.stringify(w.quelle)})`, buchung: 'heute: ability_world mit Prüfwürfel für den Erzähler; Vorschlag: nichts verbraucht, ehrliche Ablehnung' };
  if (w.auf.length && !w.auf.some((a) => (ziel.affordanzen || []).includes(a))) return { klasse: 'unmöglich (Ziel)', warum: `Ziel hat keine Affordanz ${w.auf.join('/')}`, buchung: 'nichts verbraucht' };
  const need = M.groessen[ziel.groesse];
  if (need === 'S_ereignis') return { klasse: 'ausgeschlossen', warum: 'Größenordnung Region/Wetter: nur seltenes Weltereignis, keine Skillwirkung', buchung: 'nichts' };
  const gap = RANKS.indexOf(need) - RANKS.indexOf(rang);
  if (gap >= 2) return { klasse: 'höherer Rang nötig', warum: `Größe ${ziel.groesse} liegt zwei oder mehr Stufen über ${rang} (Richtwert ${need})`, buchung: 'nichts verbraucht; Erzähler zeigt die Grenze' };
  if (gap === 1) return { klasse: 'Probe (erschwert)', warum: `Größe ${ziel.groesse} liegt eine Stufe über ${rang} (Richtwert ${need}): erschwerte Probe, bei Erfolg nur Teilwirkung`, buchung: `${w.ergebnis} – als Teilwirkung (z. B. kürzer, kleiner)` };
  return { klasse: ziel.unsicher ? 'Probe' : 'automatisch', warum: ziel.unsicher ? 'unsicher und folgenreich: Skill-Hauptwert gegen Schwierigkeit des Merkmals (rangbezogen, Baustein B-13)' : 'Affordanz, Quelle und Größe passen, nichts Ungewisses', buchung: w.ergebnis };
}

const S = (name, o) => ({ name, tags: [], aspects: [], ...o });
const flame = S('Flame Lance', { tags: ['Arcane'], aspects: ['Fire'], wert: 'INT' });
const frost = S('Frost Dart', { tags: ['Arcane'], aspects: ['Ice'], wert: 'INT' });
const gust = S('Gust (Technik mit Wind-Aspekt)', { tags: ['Arcane', 'Control'], aspects: ['Wind'], wert: 'INT' });
const ward = S('Arcane Ward', { tags: ['Arcane', 'Defense'], funktion: 'ward', wert: 'WIL' });
const mend = S('Mend (Composer-Technik)', { tags: ['Control'], funktion: 'mend', effects: ['heal'], wert: 'WIL' });
const sense = S('Arkane Wahrnehmung (Technik)', { tags: ['Arcane'], wert: 'PER' });
const slash = S('Heavy Slash', { tags: ['Martial'], wert: 'STR' });
const lunge = S('Long Lunge', { tags: ['Precision', 'Mobility'], wert: 'AGI' });
const shade = S('Schattenschritt (Technik)', { tags: ['Precision', 'Mobility'], aspects: ['Shadow'], wert: 'AGI' });
const earth = S('Erdwall (Technik)', { tags: ['Arcane', 'Defense'], aspects: ['Earth'], wert: 'WIL' });
const water = S('Wasserstrahl (Technik)', { tags: ['Arcane'], aspects: ['Water'], wert: 'INT' });

const INTENTS = [
  ['Lagerfeuer mit Flame Lance anzünden', { effekt: 'entzuenden', skill: flame, ziel: { affordanzen: ['brennbar'], groesse: 'klein', einsatz: 'gering' }, rang: 'E' }],
  ['Signalfeuer auf dem Wachturm entzünden, damit die Wache kommt', { effekt: 'entzuenden', skill: flame, ziel: { affordanzen: ['brennbar'], groesse: 'klein', einsatz: 'bedeutsam' }, rang: 'E' }],
  ['Spinnennetz im Gang abbrennen, der Weg ist sonst versperrt', { effekt: 'entzuenden', skill: flame, ziel: { affordanzen: ['brennbar'], groesse: 'personengross', einsatz: 'bedeutsam', unsicher: true }, rang: 'E' }],
  ['Den Bach gefrieren lassen, damit Brenna und ich hinüberkommen', { effekt: 'gefrieren', skill: frost, ziel: { affordanzen: ['wasser'], groesse: 'gruppe_oder_raum', einsatz: 'bedeutsam', unsicher: true }, rang: 'E' }],
  ['Den Bach gefrieren lassen (als D-Rang)', { effekt: 'gefrieren', skill: frost, ziel: { affordanzen: ['wasser'], groesse: 'gruppe_oder_raum', einsatz: 'bedeutsam', unsicher: true }, rang: 'D' }],
  ['Den Fluss für den Wagen gefrieren lassen (als D-Rang)', { effekt: 'gefrieren', skill: frost, ziel: { affordanzen: ['wasser'], groesse: 'gebaeude_oder_flussarm', einsatz: 'bedeutsam', unsicher: true }, rang: 'D' }],
  ['Den Fluss für den Wagen gefrieren lassen (als E-Rang)', { effekt: 'gefrieren', skill: frost, ziel: { affordanzen: ['wasser'], groesse: 'gebaeude_oder_flussarm', einsatz: 'bedeutsam', unsicher: true }, rang: 'E' }],
  ['Frost auf trockenen Steinboden wirken, um eine Eisfläche zu machen', { effekt: 'gefrieren', skill: frost, ziel: { affordanzen: ['erde_stein'], groesse: 'personengross', einsatz: 'bedeutsam' }, rang: 'E' }],
  ['Mit einer Böe den Giftdampf aus dem Gang blasen', { effekt: 'bewegen_leicht', skill: gust, ziel: { affordanzen: ['gas'], groesse: 'gruppe_oder_raum', einsatz: 'bedeutsam', unsicher: true }, rang: 'D' }],
  ['Die Papiere vom Tisch des Schreibers wehen', { effekt: 'bewegen_leicht', skill: gust, ziel: { affordanzen: ['leicht'], groesse: 'klein', einsatz: 'gering' }, rang: 'E' }],
  ['Arcane Ward vor die Tür, damit die Ghule nicht durchkommen', { effekt: 'sperren', skill: ward, ziel: { affordanzen: [], groesse: 'personengross', einsatz: 'bedeutsam', unsicher: true }, rang: 'D' }],
  ['Die verletzte Händlerin am Wegrand heilen', { effekt: 'heilen', skill: mend, ziel: { affordanzen: ['verletzt'], groesse: 'personengross', einsatz: 'bedeutsam' }, rang: 'E' }],
  ['Mit Heavy Slash die Händlerin heilen', { effekt: 'heilen', skill: slash, ziel: { affordanzen: ['verletzt'], groesse: 'personengross', einsatz: 'bedeutsam' }, rang: 'E' }],
  ['Mit arkaner Wahrnehmung nach verborgenen Fallen suchen', { effekt: 'offenbaren', skill: sense, ziel: { affordanzen: ['verborgen'], groesse: 'gruppe_oder_raum', einsatz: 'bedeutsam', unsicher: true }, rang: 'D' }],
  ['Die verschlossene Tür mit Heavy Slash aufbrechen', { effekt: 'aufbrechen', skill: slash, ziel: { affordanzen: ['verschlossen'], groesse: 'personengross', einsatz: 'bedeutsam', unsicher: true }, rang: 'E' }],
  ['Mit Long Lunge über den Spalt springen', { effekt: 'ueberwinden', skill: lunge, ziel: { affordanzen: ['kluft'], groesse: 'personengross', einsatz: 'bedeutsam', unsicher: true }, rang: 'E' }],
  ['Im Schatten an den Torwachen vorbeischleichen', { effekt: 'verhuellen', skill: shade, ziel: { affordanzen: ['dunkel'], groesse: 'personengross', einsatz: 'bedeutsam', unsicher: true }, rang: 'D' }],
  ['Das gefundene Schwert auf Magie untersuchen', { effekt: 'untersuchen', skill: sense, ziel: { affordanzen: ['magisch'], groesse: 'klein', einsatz: 'bedeutsam' }, rang: 'D' }],
  ['Eine Deckung aus dem Boden wachsen lassen', { effekt: 'formen', skill: earth, ziel: { affordanzen: ['erde_stein'], groesse: 'personengross', einsatz: 'bedeutsam' }, rang: 'D' }],
  ['Den brennenden Stall mit Wasser löschen', { effekt: 'loeschen', skill: water, ziel: { affordanzen: ['brennend'], groesse: 'gebaeude_oder_flussarm', einsatz: 'bedeutsam', unsicher: true }, rang: 'D' }],
  ['Nach Crownheart teleportieren', { effekt: 'teleport_reise', skill: S('Blink', { tags: ['Arcane', 'Mobility'] }), ziel: { groesse: 'region_oder_wetter', einsatz: 'bedeutsam' }, rang: 'B' }],
  ['Den gefallenen Tam zurückholen', { effekt: 'wiederbelebung', skill: mend, ziel: { groesse: 'personengross', einsatz: 'bedeutsam' }, rang: 'B' }],
  ['Die Gedanken des Wirts lesen', { effekt: 'gedanken_lesen', skill: sense, ziel: { groesse: 'personengross', einsatz: 'bedeutsam' }, rang: 'C' }],
  ['Regen über den brennenden Wald rufen', { effekt: 'wetter_region', skill: water, ziel: { groesse: 'region_oder_wetter', einsatz: 'bedeutsam' }, rang: 'A' }],
];

const rows = INTENTS.map(([text, intent]) => {
  const r = classify(intent);
  const today = r.klasse === 'erzählt' ? 'ja (Erzählung)' : ['ausgeschlossen', 'keine Grundlage', 'unmöglich (Ziel)', 'höherer Rang nötig'].includes(r.klasse) ? '–' : TODAY.has(intent.effekt) ? 'ja (ability_world)' : PARTLY_TODAY[intent.effekt] ? `teilweise: ${PARTLY_TODAY[intent.effekt]}` : 'nein';
  return { text, effekt: intent.effekt, rang: intent.rang, ...r, heute: today, baustein: ['Probe', 'Probe (erschwert)', 'automatisch'].includes(r.klasse) ? (NEEDS[intent.effekt] || '–') : '–' };
});

// Determinismus und Vollständigkeit: jede Absicht genau eine Klasse; gleiche Eingabe → gleiches Ergebnis
const KLASSEN = new Set(['erzählt', 'Probe', 'Probe (erschwert)', 'automatisch', 'unmöglich (Ziel)', 'höherer Rang nötig', 'keine Grundlage', 'ausgeschlossen']);
for (const r of rows) assert.ok(KLASSEN.has(r.klasse), r.text);
assert.deepEqual(INTENTS.map(([, i]) => classify(i).klasse), rows.map((r) => r.klasse));

fs.mkdirSync(out, { recursive: true });
const counts = Object.fromEntries([...KLASSEN].map((k) => [k, rows.filter((r) => r.klasse === k).length]));
fs.writeFileSync(path.join(out, 'j06_nichtkampf_matrix.json'), JSON.stringify({ meta: { prototype: 'J06', node: process.version, note: 'Entscheidungsmodell [V], Größenstufen [X]' }, counts, rows }, null, 1));
const md = ['# J06 · Nichtkampf-Affordanzmatrix (Ausgabe)', '', `${rows.length} Absichten, Verteilung: ${Object.entries(counts).filter(([, n]) => n).map(([k, n]) => `${k} ${n}`).join(', ')}.`, '',
  '| Absicht | Welteffekt | Rang | Klasse | Begründung | Buchung | Heute (.277) | Neuer Baustein |', '|---|---|---|---|---|---|---|---|',
  ...rows.map((r) => `| ${r.text} | ${r.effekt} | ${r.rang} | **${r.klasse}** | ${r.warum} | ${r.buchung} | ${r.heute} | ${r.baustein} |`)];
fs.writeFileSync(path.join(out, 'j06_nichtkampf_matrix.md'), md.join('\n') + '\n');
console.log('J06', rows.length, JSON.stringify(counts));
