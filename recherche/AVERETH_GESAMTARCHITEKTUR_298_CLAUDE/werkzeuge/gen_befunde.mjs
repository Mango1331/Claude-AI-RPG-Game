// Erzeugt BEFUNDE.md aus den Bereichsergebnissen (results/*.json) und den Prüfurteilen (vres/*.json).
import fs from 'node:fs';
const SP = '/tmp/claude-0/s/736343001774/scratchpad';
const OUT = process.argv[2];
const DIR = OUT.replace(/BEFUNDE\.md$/, 'befunde/');
fs.mkdirSync(DIR, { recursive: true });
const SLUG = a => a.split(' ')[0];
const link = id => `befunde/${SLUG(AREA[id])}.md#${id.toLowerCase()}`;
const F = [], AREA = {};
for (let n = 1; n <= 10; n++) {
  const r = JSON.parse(fs.readFileSync(`${SP}/results/${n}.json`, 'utf8'));
  for (const f of r.findings) { F.push(f); AREA[f.id] = r.area; }
}
const V = {}, CROSS = [];
for (let n = 1; n <= 6; n++) {
  const r = JSON.parse(fs.readFileSync(`${SP}/vres/${n}.json`, 'utf8'));
  for (const v of r.verdicts) V[v.id] = { ...v, batch: r.batch };
  for (const c of r.cross_findings || []) CROSS.push({ batch: r.batch, text: typeof c === 'string' ? c : JSON.stringify(c) });
}
const crit = JSON.parse(fs.readFileSync(`${SP}/vres/7.json`, 'utf8'));

// Endurteil des Hauptberichts, wo es von der Prüfung abweicht
const FINAL = {
  'C3-01': ['P3', 'Das Reparaturargument stammt nur aus dem OpenRouter-Runner .287 (33,8 % Handelsreparaturen). Im natürlichen Spiel User28–33 gab es 64 Planner-Aufrufe, 1 Reparatur und 0 reparierte Handelszüge. Der Codeabbau berührt ENT-409/410/430 („UI ergänzt Freitext“). P2 erst, wenn der Routenvergleich ENT-257 zu einer OpenRouter-Route führt.'],
  'C3-02': ['P3', 'wie C3-01: Reparaturen nur im Runner belegt; im natürlichen Spiel 0 reparierte Handelszüge. Bleibt der kleinste Handelsschritt, falls der Nutzer den Handel vereinfachen will.'],
  'H-02': ['P3', 'gehört zum Handelspaket (C3-01/C3-02); gleiche Datenlage.'],
};
// Themenpakete des Hauptberichts
const PKG = {
  W: 'Wartezeit', S: 'Speicherung', O: 'Orte/Identität', Q: 'Quests/Gilde', H: 'Handel', K: 'Kampf/Progression',
  L: 'Altpfade (TECH-03)', R: 'Regeln/Prosa-Leser', T: 'Tests/Release', U: 'Bühne/UI', P: 'Prompts', X: 'bewusst lassen',
};
const P_OF = {
  'E-02': 'W', 'E-03': 'W', 'G-06': 'W', 'A-07': 'X', 'E-06': 'W', 'G-05': 'W', 'D-05': 'W', 'C2-F2': 'W',
  'E-01': 'S', 'E-04': 'X', 'B-11': 'X', 'H-05': 'X', 'D-02': 'S', 'B-07': 'S', 'B-08': 'S',
  'B-03': 'O', 'B-02': 'O', 'B-01': 'O', 'B-06': 'O', 'B-09': 'O', 'B-10': 'R',
  'C1-01': 'L', 'C1-02': 'L', 'C1-03': 'P', 'C1-04': 'Q', 'C1-05': 'Q', 'C1-06': 'Q', 'C1-07': 'Q', 'C1-08': 'Q', 'C1-09': 'Q', 'C1-10': 'Q', 'C1-11': 'Q',
  'C3-01': 'H', 'C3-02': 'H', 'H-02': 'H', 'G-03': 'H', 'C3-03': 'H', 'C3-04': 'H', 'C3-05': 'H', 'C3-06': 'H', 'C3-07': 'H', 'C3-08': 'X', 'C3-09': 'O', 'C3-10': 'P', 'C3-11': 'U', 'C3-12': 'R', 'A-02': 'H',
  'C2-F1': 'L', 'C2-F3': 'X', 'C2-F4': 'K', 'C2-F5': 'K', 'C2-F6': 'K', 'C2-F7': 'K', 'C2-F8': 'X',
  'A-04': 'L', 'F-02': 'L', 'F-03': 'L', 'B-05': 'L', 'G-04': 'L', 'F-07': 'L', 'A-06': 'R',
  'G-01': 'R', 'G-02': 'R', 'A-01': 'R', 'A-03': 'R', 'F-04': 'R', 'B-04': 'R', 'F-06': 'R', 'G-08': 'R', 'F-08': 'R',
  'F-01': 'T', 'F-05': 'T', 'F-09': 'T',
  'D-01': 'U', 'D-03': 'U', 'D-04': 'U', 'D-06': 'U', 'D-07': 'U',
  'A-05': 'P', 'H-01': 'P', 'E-05': 'X', 'H-03': 'X', 'H-06': 'P',
  'H-04': 'X', 'H-07': 'X', 'H-08': 'X', 'G-07': 'X',
};
const RAT = [['reliability', 'Zuverl.'], ['performance', 'Perf.'], ['tokens', 'Tokens'], ['fun_freedom', 'Spielspaß/-freiheit'], ['extensibility', 'Erweiterb.'], ['complexity_reduction', 'Komplexitätsabbau'], ['effort', 'Aufwand'], ['risk', 'Risiko']];
const esc = s => String(s ?? '').replace(/\|/g, '\\|').replace(/\r?\n+/g, ' ');
const para = s => String(s ?? '').trim();
const final = id => FINAL[id]?.[0] ?? V[id].suggested_priority;
const pOrder = p => Number(String(p).slice(1)) || 9;

// neue Befunde (Verifikation N-*, Vollständigkeitsprüfung K-*)
const NEW = [];
const vNew = [];
for (let n = 1; n <= 6; n++) for (const x of JSON.parse(fs.readFileSync(`${SP}/vres/${n}.json`, 'utf8')).new_issues) vNew.push(x);
const NID = { 'Wartezeit-Telemetrie': 'N-05', 'Jagdzählung': 'N-04', 'Theke-Ankauf': 'N-01', '„Mein Zimmer“': 'N-02', 'Inhaltsdecke': 'N-03' };
const NPKG = { 'N-01': 'H', 'N-02': 'O', 'N-03': 'Q', 'N-04': 'O', 'N-05': 'W' };
const NNOTE = { 'N-02': 'Ursache von B-03; im Hauptbericht mit B-03 zusammengeführt.', 'N-04': 'konkreter Hotspot hinter B-01.', 'N-03': 'ergänzt C1-05.', 'N-01': 'ergänzt C3-06; im Hauptbericht Hauptbefund HB-4.' };
for (const x of vNew) {
  const id = Object.entries(NID).find(([k]) => x.title.startsWith(k))?.[1] ?? 'N-?';
  NEW.push({ id, title: x.title, prio: x.priority, pkg: NPKG[id], src: 'Verifikation', ev: x.evidence, note: NNOTE[id] || '' });
}
NEW.sort((a, b) => a.id.localeCompare(b.id));
const KPKG = ['O', 'Q', 'K', 'H', 'X', 'X', 'X', 'U', 'X', 'X', 'U', 'P', 'U', 'X'];
crit.coverage_gaps.forEach((g, i) => NEW.push({ id: 'K-' + String(i + 1).padStart(2, '0'), title: g.topic, prio: g.priority, pkg: KPKG[i] || 'X', src: 'Vollständigkeitsprüfung', ev: g.evidence, why: g.why_it_matters, note: '' }));
// Korrektur: K-04 ist ein Gewichtungsbefund, kein eigener Code-Befund
const k4 = NEW.find(n => n.id === 'K-04'); if (k4) k4.note = 'Gewichtungsbefund; im Endurteil von C3-01, C3-02 und H-02 umgesetzt.';

let md = '';
md += `# Befundverzeichnis · Gesamtarchitekturprüfung A0 .298 (Claude)\n\n`;
md += `Zurück zum [Hauptbericht](README.md) · [Messungen](MESSUNGEN.md) · [Werkzeuge](werkzeuge/README.md)\n\n`;
md += `Dieses Verzeichnis ist aus den strukturierten Bereichsergebnissen und den Prüfurteilen erzeugt (\`werkzeuge/gen_befunde.mjs\`). Es enthält alle ${F.length} Befunde der zehn Prüfbereiche und ${NEW.length} Ergänzungen aus der adversarialen Prüfung. Die Texte der Bereiche sind sinngemäß unverändert; Korrekturen der Prüfung stehen jeweils darunter und haben Vorrang.\n\n`;
md += `**Lesart der Prioritäten:** *Bereich* ist die Einstufung des prüfenden Bereichs, *Prüfung* die der adversarialen Gegenprüfung, *Ende* das Urteil dieses Berichts (nur bei C3-01, C3-02 und H-02 abweichend, Begründung im Eintrag). P1 = dringend, im natürlichen Spiel schädlich; P2 = hoher Wert, als Nächstes; P3 = sinnvoll, wenn das Gebiet ohnehin berührt wird; P4 = nicht tun oder bewusst lassen. Es gibt nach der Prüfung **keinen P1-Befund**.\n\n`;
md += `**Bewertung:** ++ deutlich besser · + besser · 0 neutral · − schlechter. Aufwand S/M/L. *Relevanz* bezieht sich auf das natürliche Spiel (persönliche Läufe User23–33), nicht auf den KI-Runner. *künstlich* markiert Befunde, die nach der Prüfung kein echtes Problem beschreiben.\n\n`;
md += `**Bereiche:** ${[...new Set(Object.values(AREA))].map(a => esc(a)).join(' · ')}\n\n`;
md += `**Themenpakete:** ${Object.entries(PKG).map(([k, v]) => `${k} = ${v}`).join(' · ')}\n\n`;

// Übersicht
md += `## Übersicht nach Endpriorität\n\n`;
const all = F.map(f => ({ id: f.id, title: f.title, area: AREA[f.id].split(' ')[0], orig: f.priority, v: V[f.id], fin: final(f.id), pkg: P_OF[f.id] || '?' }));
all.sort((a, b) => pOrder(a.fin) - pOrder(b.fin) || a.pkg.localeCompare(b.pkg) || a.id.localeCompare(b.id, 'de', { numeric: true }));
const counts = {};
for (const x of all) counts[x.fin] = (counts[x.fin] || 0) + 1;
md += `Verteilung der ${all.length} Bereichsbefunde nach Endurteil: ${Object.keys(counts).sort().map(k => `${k} ${counts[k]}`).join(' · ')} (vor der Prüfung: ${Object.entries(F.reduce((m, f) => (m[f.priority] = (m[f.priority] || 0) + 1, m), {})).sort().map(([k, v]) => `${k} ${v}`).join(' · ')}). Prüfurteile: ${Object.entries(F.reduce((m, f) => (m[V[f.id].verdict] = (m[V[f.id].verdict] || 0) + 1, m), {})).map(([k, v]) => `${k} ${v}`).join(' · ')}.\n\n`;
md += `| ID | Paket | Befund | Bereich → Prüfung → Ende | Urteil | Relevanz | künstlich |\n|---|---|---|---|---|---|---|\n`;
for (const x of all) md += `| [${x.id}](${link(x.id)}) | ${x.pkg} | ${esc(x.title)} | ${x.orig} → ${x.v.suggested_priority} → **${x.fin}** | ${x.v.verdict} | ${x.v.natural_play_relevance} | ${x.v.artificial ? 'ja' : ''} |\n`;

md += `\n## Ergänzungen aus der Prüfung\n\n`;
md += `N-Befunde stammen aus den sechs Prüfbatches, K-Befunde aus der Vollständigkeitsprüfung. K-05 bis K-14 bestätigen überwiegend gut gelöste Systeme, die die Bereiche nur beiläufig behandelt hatten.\n\n`;
md += `| ID | Paket | Befund | Priorität | Herkunft | Hinweis |\n|---|---|---|---|---|---|\n`;
for (const n of NEW) md += `| [${n.id}](#${n.id.toLowerCase()}) | ${n.pkg} | ${esc(n.title)} | **${n.prio}** | ${n.src} | ${esc(n.note)} |\n`;

md += `\n## Querbefunde der Prüfung\n\n`;
md += `Die Prüfer haben Dubletten, Widersprüche und Zusammenhänge zwischen Befunden festgehalten. Sie sind im Hauptbericht in die Themenpakete eingeflossen.\n\n`;
for (const c of CROSS) md += `- *${esc(c.batch)}*: ${esc(c.text)}\n`;

md += `\n## Einzelbefunde je Bereich\n\n`;
const byArea = {};
for (const f of F) (byArea[AREA[f.id]] ||= []).push(f);
const fix = t => t.replaceAll('nach der Fable-Methode', 'nach der Methode des Code-Reviews .279').replaceAll('/tmp/claude-0/s/736343001774/scratchpad/', '../werkzeuge/').replaceAll('scratchpad/', '../werkzeuge/');
for (const [area, fs_] of Object.entries(byArea)) {
  md += `- [${esc(area)}](befunde/${SLUG(area)}.md) · ${fs_.length} Befunde\n`;
  const main = md; md = `# ${area}\n\nTeil des [Befundverzeichnisses](../BEFUNDE.md) der [Gesamtarchitekturprüfung A0 .298](../README.md). Prioritäten: Bereich → Prüfung → Ende.\n`;
  for (const f of fs_) {
    const v = V[f.id];
    md += `\n## ${f.id}\n\n**${para(f.title)}**\n\n`;
    md += `- Priorität: Bereich ${f.priority} → Prüfung ${v.suggested_priority} → **Ende ${final(f.id)}** · Paket ${P_OF[f.id] || '?'} (${PKG[P_OF[f.id]] || ''})\n`;
    md += `- Prüfurteil: **${v.verdict}** · Relevanz im natürlichen Spiel: ${v.natural_play_relevance}${v.artificial ? ' · künstlich' : ''} · Empfehlung tragfähig: ${v.recommendation_ok ? 'ja' : 'nein, siehe Prüfhinweis'} · Kategorie ${f.category} · Konfidenz des Bereichs ${f.confidence}\n`;
    if (FINAL[f.id]) md += `- Endurteil abweichend: ${FINAL[f.id][1]}\n`;
    md += `\n**Problem.** ${para(f.problem)}\n\n`;
    if (f.evidence?.length) {
      md += `**Belege.**\n\n`;
      for (const e of f.evidence) md += `- \`${esc(e.location)}\` – ${esc(e.fact)}\n`;
      md += `\n`;
    }
    if (f.measured && f.measurement) md += `**Messung.** ${para(f.measurement)}\n\n`;
    if (f.prior_research) md += `**Vorarbeiten.** ${para(f.prior_research)}\n\n`;
    md += `**Varianten.**\n\n`;
    for (const [k, t] of Object.entries(f.variants || {})) md += `- **${k}** ${k === 'A' ? '(optimieren)' : k === 'B' ? '(vereinfachen)' : k === 'C' ? '(Alternative)' : k === 'D' ? '(unverändert)' : ''}: ${esc(t)}\n`;
    md += `\n**Empfehlung des Bereichs (Variante ${f.recommended_variant}).** ${para(f.recommendation)}\n\n`;
    md += `| ${RAT.map(r => r[1]).join(' | ')} |\n|${RAT.map(() => '---').join('|')}|\n| ${RAT.map(r => esc(f.ratings?.[r[0]])).join(' | ')} |\n\n`;
    md += `**Prüfung (${esc(v.batch)}).** Geprüft: ${para(v.checked)}\n\n`;
    if (v.corrections) md += `*Korrekturen:* ${para(v.corrections)}\n\n`;
    md += `*Begründung der Prüfpriorität:* ${para(v.priority_reason)}\n\n`;
    if (v.recommendation_note) md += `*Prüfhinweis zur Empfehlung:* ${para(v.recommendation_note)}\n\n`;
  }
  fs.writeFileSync(DIR + SLUG(area) + '.md', fix(md));
  md = main;
}

md += `\n## Ergänzungen im Einzelnen\n`;
for (const n of NEW) {
  md += `\n### ${n.id}\n\n**${para(n.title)}**\n\n- Priorität **${n.prio}** · Paket ${n.pkg} (${PKG[n.pkg]}) · Herkunft: ${n.src}${n.note ? ' · ' + n.note : ''}\n\n`;
  if (n.why) md += `**Bedeutung.** ${para(n.why)}\n\n`;
  md += `**Belege.** ${para(n.ev)}\n`;
}
md += `\n## Gegenprüfung der Positivurteile\n\nDie Vollständigkeitsprüfung hat die Lobpunkte der Bereiche einzeln nachgeprüft.\n\n| System | Urteil | Beleg |\n|---|---|---|\n`;
for (const w of crit.well_solved_check) md += `| ${esc(w.system)} | ${esc(w.verdict)} | ${esc(w.evidence)} |\n`;
md += `\n**Gesamtnotiz der Vollständigkeitsprüfung.** ${para(crit.overall_notes)}\n`;
// Lokale Scratchpad-Pfade in Repo-Pfade umschreiben
md = md.replaceAll('/tmp/claude-0/s/736343001774/scratchpad/', 'werkzeuge/').replaceAll('scratchpad/', 'werkzeuge/');
fs.writeFileSync(OUT, md);
console.log('BEFUNDE.md', md.length, 'Zeichen;', F.length, 'Befunde,', NEW.length, 'Ergänzungen');
console.log(JSON.stringify(counts));
