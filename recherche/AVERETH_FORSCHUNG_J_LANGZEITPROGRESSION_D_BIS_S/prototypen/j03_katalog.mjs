// Forschung J · Prototyp J03 – Prüfung des modularen Fähigkeitskatalogs und Ableitung einer Bausteinreihenfolge.
// Fragen: Ist jeder Vorschlag vollständig (Nutzen, Rang, Grundlage, Gegenmittel, Ressourcen, Aktionsart, Risiko,
// NPC-Nutzung, bestehende und neue Bausteine)? Verweist er nur auf bekannte Bausteine? Welche neuen Enginebausteine
// schalten die meisten Vorschläge frei (Grundlage der modularen Reihenfolge)? Erzeugt außerdem 04_FAEHIGKEITSKATALOG.md.
// Aufruf: node j03_katalog.mjs <datenordner> <ausgabeordner> <berichtordner>
import fs from 'node:fs';
import path from 'node:path';

const [dataDir, out, docDir] = process.argv.slice(2);
if (!dataDir || !out || !docDir) { console.error('Aufruf: node j03_katalog.mjs <daten> <ausgabe> <bericht>'); process.exit(2); }
const K = JSON.parse(fs.readFileSync(path.join(dataDir, 'faehigkeiten_katalog.json'), 'utf8')).module;
const B = JSON.parse(fs.readFileSync(path.join(dataDir, 'enginebausteine.json'), 'utf8'));
const RANKS = ['F', 'E', 'D', 'C', 'B', 'A', 'S'];
const STAND = { K: 'Kanon/Produkt', Z: 'bestätigte Richtung', V: 'Forschungsvorschlag', X: 'nicht empfehlenswert' };
const REQ = ['id', 'kat', 'name', 'stand', 'rang', 'nutzen', 'grundlage', 'gegen', 'ress', 'aktion', 'risiko', 'risiko_text', 'npc', 'bestehend', 'neu'];

const errors = [], flags = [];
const ids = new Set();
for (const m of K) {
  for (const f of REQ) if (m[f] === undefined) errors.push(`${m.id}: Feld ${f} fehlt`);
  if (ids.has(m.id)) errors.push(`${m.id}: doppelt`); ids.add(m.id);
  if (!STAND[m.stand]) errors.push(`${m.id}: stand ${m.stand}`);
  if (m.stand !== 'X' && !RANKS.includes(m.rang)) errors.push(`${m.id}: rang ${m.rang}`);
  for (const b of m.bestehend || []) if (!B.bestehend[b]) errors.push(`${m.id}: unbekannter bestehender Baustein ${b}`);
  for (const b of m.neu || []) if (!B.neu[b]) errors.push(`${m.id}: unbekannter neuer Baustein ${b}`);
  if (m.stand === 'V') {
    if ((m.gegen || []).length < 2) errors.push(`${m.id}: weniger als zwei Gegenmittel`);
    if (!m.ress || m.ress === '–') errors.push(`${m.id}: Ressource fehlt`);
    if (!['niedrig', 'mittel', 'hoch'].includes(m.risiko)) errors.push(`${m.id}: Risiko ${m.risiko}`);
    if (m.risiko === 'hoch' && RANKS.indexOf(m.rang) < RANKS.indexOf('B')) flags.push(`${m.id} (${m.name}): hohes Dominanzrisiko vor B (${m.rang}) – nur mit enger Begrenzung`);
    if (/^keine/.test(m.ress) && m.risiko !== 'niedrig') flags.push(`${m.id} (${m.name}): ohne Ressourcenkosten bei Risiko ${m.risiko}`);
    if (m.hinweis && /Nutzerentscheidung|Kanon|Lore/.test(m.hinweis)) flags.push(`${m.id} (${m.name}): ${m.hinweis}`);
  }
}

const V = K.filter((m) => m.stand === 'V');
const count = (arr, key) => arr.reduce((o, m) => ((o[m[key]] = (o[m[key]] || 0) + 1), o), {});
const freq = {};
for (const m of V) for (const b of m.neu) freq[b] = (freq[b] || 0) + 1;
const onlyExisting = V.filter((m) => !m.neu.length);
// Gierige Reihenfolge: in jedem Schritt der Baustein, der die meisten noch gesperrten Vorschläge vollständig freischaltet
// (Gleichstand: frühester Rang der freigeschalteten Vorschläge, dann Häufigkeit, dann Kennung). Rein strukturell.
const have = new Set();
const enabled = new Set(onlyExisting.map((m) => m.id));
const order = [];
const ready = (m) => m.neu.every((b) => have.has(b));
while (have.size < Object.keys(freq).length) {
  let best = null;
  for (const b of Object.keys(freq)) {
    if (have.has(b)) continue;
    have.add(b);
    const gain = V.filter((m) => !enabled.has(m.id) && ready(m));
    have.delete(b);
    const minRank = gain.length ? Math.min(...gain.map((m) => RANKS.indexOf(m.rang))) : 9;
    const score = [gain.length, -minRank, freq[b], b];
    if (!best || score[0] > best.score[0] || (score[0] === best.score[0] && (score[1] > best.score[1] || (score[1] === best.score[1] && (score[2] > best.score[2] || (score[2] === best.score[2] && score[3] < best.score[3])))))) best = { b, score, gain };
  }
  have.add(best.b);
  for (const m of best.gain) enabled.add(m.id);
  order.push({ baustein: best.b, name: B.neu[best.b].name, neuFrei: best.gain.map((m) => m.id), kumuliert: enabled.size });
}
const byRankNeeds = {};
for (const r of ['D', 'C', 'B']) {
  const ms = V.filter((m) => m.rang === r);
  byRankNeeds[r] = [...new Set(ms.flatMap((m) => m.neu))].sort();
}

const summary = { module: K.length, stand: count(K, 'stand'), rang: count(V, 'rang'), kategorien: count(K, 'kat'), risikoV: count(V, 'risiko'),
  nurBestehendV: onlyExisting.map((m) => m.id), haeufigkeitNeu: Object.fromEntries(Object.entries(freq).sort((a, b) => b[1] - a[1])), reihenfolge: order, bausteineJeRang: byRankNeeds, errors, flags };
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, 'j03_katalogpruefung.json'), JSON.stringify(summary, null, 1));

const md = ['# J03 · Katalogprüfung und Bausteinreihenfolge (Ausgabe)', '',
  `${K.length} Module (${Object.entries(summary.stand).map(([k, n]) => `${STAND[k]} ${n}`).join(', ')}); Fehler: ${errors.length}; Hinweise: ${flags.length}.`, '',
  `Vorschläge je frühestem Rang: ${RANKS.filter((r) => summary.rang[r]).map((r) => `${r} ${summary.rang[r]}`).join(', ')}. Dominanzrisiko der Vorschläge: ${Object.entries(summary.risikoV).map(([k, n]) => `${k} ${n}`).join(', ')}.`, '',
  `Vorschläge allein aus bestehenden Bausteinen (${onlyExisting.length}): ${onlyExisting.map((m) => `${m.id} ${m.name}`).join('; ')}.`, '',
  '## Häufigkeit neuer Bausteine in Vorschlägen', '', '| Baustein | Name | Vorschläge |', '|---|---|---:|',
  ...Object.entries(freq).sort((a, b) => b[1] - a[1]).map(([b, n]) => `| ${b} | ${B.neu[b].name} | ${n} |`), '',
  '## Gierige Reihenfolge (strukturell, keine Priorität des Nutzers)', '', '| Schritt | Baustein | schaltet vollständig frei | kumuliert freigeschaltet |', '|---:|---|---|---:|',
  ...order.map((o, i) => `| ${i + 1} | ${o.baustein} ${o.name} | ${o.neuFrei.join(', ') || '–'} | ${o.kumuliert} / ${V.length} |`), '',
  '## Neue Bausteine je Rang (Vorschläge mit diesem frühesten Rang)', '', ...Object.entries(byRankNeeds).map(([r, bs]) => `- **${r}:** ${bs.map((b) => `${b} ${B.neu[b].name}`).join(', ')}`), '',
  '## Hinweise', '', ...(flags.length ? flags.map((f) => `- ${f}`) : ['- keine']), '', '## Fehler', '', ...(errors.length ? errors.map((e) => `- ${e}`) : ['- keine'])];
fs.writeFileSync(path.join(out, 'j03_katalogpruefung.md'), md.join('\n') + '\n');

// Katalogdokument (erzeugt; Quelle ist daten/faehigkeiten_katalog.json)
const cats = [...new Set(K.map((m) => m.kat))];
const doc = ['# Forschung J · Beleg 04 – Modularer Fähigkeits- und Effektkatalog', '',
  '**Erzeugt aus [`daten/faehigkeiten_katalog.json`](daten/faehigkeiten_katalog.json) durch [`prototypen/j03_katalog.mjs`](prototypen/j03_katalog.mjs); nicht von Hand bearbeiten.** [Hauptbericht](../AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md) · [Bausteine](daten/enginebausteine.json) · [Prüfung J03](ausgaben/j03_katalogpruefung.md)', '',
  '**Lesart.** Stand: **K** vorhanden (Kanon/Produkt .277), **Z** bestätigte Richtung, **V** Forschungsvorschlag, **X** nicht empfehlenswert. *Rang* ist der früheste denkbare Rangzugang: Ein Modul wird nie durch Levelaufstieg allein erworben, sondern über Rangzugang, Belege aus tatsächlichem Spiel und einen Lernmoment (Fachplan E B2). Alle Module bleiben im geschlossenen Effektschema; Name und Beschreibung tragen keine Zusatzwirkung (Kanon §8). Keine Werte, keine Freigabe.', '',
  '**Gemeinsame Regeln aller Module [V].**',
  '1. Geschlossenes Schema und Budgetregel (ein Merkmal je Complexity).',
  '2. Mindestens zwei Gegenmittel, davon eines mit Mitteln desselben Rangzugangs.',
  '3. Kosten oder Opportunitätskosten; keine Zusatzaktion ohne eigene Nutzerentscheidung (KAMPF-15).',
  '4. Höchstens eine vorbereitete Reaktion je Figur und Runde (FFT-Slotprinzip).',
  '5. Eine Zone je Band, ein Feld je Anwender, ein Ruf je Rufer (Lehre aus „spirit spam“, GW1).',
  '6. Zustände stapeln nicht, Dauer ab Quellenzug.',
  '7. Kontrolle mit Wirkungsschwelle je Wirkung (B-19).',
  '8. NPC-Parität.', '',
  '## Übersicht', '', '| Kategorie | Module | davon Vorschläge | frühester Rang |', '|---|---:|---:|---|',
  ...cats.map((c) => { const ms = K.filter((m) => m.kat === c); const vs = ms.filter((m) => m.stand === 'V'); return `| ${c} | ${ms.length} | ${vs.length} | ${vs.length ? RANKS[Math.min(...vs.map((m) => RANKS.indexOf(m.rang)))] : '–'} |`; }), ''];
for (const c of cats) {
  doc.push(`## ${c}`, '', '| ID | Name | Stand | Rang | Aktion | Risiko | neue Bausteine |', '|---|---|---|---|---|---|---|');
  for (const m of K.filter((x) => x.kat === c)) doc.push(`| ${m.id} | ${m.name} | ${m.stand} | ${m.rang} | ${m.aktion} | ${m.risiko} | ${m.neu.join(', ') || '–'} |`);
  doc.push('');
  for (const m of K.filter((x) => x.kat === c)) {
    doc.push(`### ${m.id} · ${m.name} [${m.stand}]`, '',
      `- **Spielerischer Nutzen:** ${m.nutzen}`,
      `- **Möglicher Rangzugang:** ${m.rang}`,
      `- **Mechanische Grundlage:** ${m.grundlage}`,
      `- **Gegenmöglichkeiten:** ${m.gegen.length ? m.gegen.join('; ') : '–'}`,
      `- **Ressourcen:** ${m.ress}`,
      `- **Haupt-/Nebenaktion:** ${m.aktion}`,
      `- **Risiko dominanter Strategien:** ${m.risiko} – ${m.risiko_text}`,
      `- **NPC-Nutzbarkeit:** ${m.npc}`,
      `- **Bestehende Bausteine:** ${m.bestehend.length ? m.bestehend.map((b) => `\`${b}\``).join(', ') : '–'}`,
      `- **Wirklich neue Mechanik:** ${m.neu.length ? m.neu.map((b) => `${b} ${B.neu[b].name}`).join(', ') : 'keine'}`,
      ...(m.nichtkampf ? [`- **Nichtkampf:** ${m.nichtkampf}`] : []), ...(m.hinweis ? [`- **Hinweis:** ${m.hinweis}`] : []), '');
  }
}
doc.push('## Neue Enginebausteine', '', '| ID | Name | Kern | Verbraucher |', '|---|---|---|---|', ...Object.entries(B.neu).map(([k, v]) => `| ${k} | ${v.name} | ${v.kern} | ${v.verbraucher} |`), '',
  '## Bestehende Bausteine (Produkt .277)', '', '| Kennung | Beleg |', '|---|---|', ...Object.entries(B.bestehend).map(([k, v]) => `| \`${k}\` | ${v} |`), '');
fs.writeFileSync(path.join(docDir, '04_FAEHIGKEITSKATALOG.md'), doc.join('\n'));
console.log('J03', K.length, 'Fehler', errors.length, 'Hinweise', flags.length);
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
