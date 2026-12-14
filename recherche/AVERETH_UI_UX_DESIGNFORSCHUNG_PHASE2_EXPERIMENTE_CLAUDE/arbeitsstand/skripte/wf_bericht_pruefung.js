export const meta = {
  name: 'avereth-phase2-bericht-pruefung',
  description: 'Adversariale Prüfung des Phase-2-Berichts: Fakten, Visionen, Prototypen/Compliance, Register/Entscheidungen, Konsistenz',
  phases: [
    { title: 'Prüfen', detail: 'fünf Prüfer mit getrennten Zuständigkeiten' },
  ],
}

const R = '<repo>/recherche/'
const B = R + 'AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE.md'
const F = R + 'AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/'
const W = '<arbeitsordner>/p2/wf/'
const CTX = `
Projekt: Avereth, ein privates Hobby-RPG. Es wird von einem LLM erzählt und läuft als SillyTavern-1.19.1-Erweiterung.
Zu prüfen ist der Forschungsbericht ${B}. Das Begleitmaterial liegt in ${F}.
Quellen zum Gegenprüfen, alle nur lesen:
- Engine .289 (Commit 9bef629d): <arbeitsordner>/av289/avereth-engine
- SillyTavern 1.19.1 (Sandbox-Quelltext): <arbeitsordner>/st-sandbox/SillyTavern
- Register: <repo>/ideenregister/register.json
- Phase-1-Bericht: ${R}AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md
- GPT-Review: ${R}AVERETH_UI_UX_DESIGNFORSCHUNG_GPT_REVIEW.md
- UI-Masterplan: ${R}AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md
- Workflow-Rohdaten (Visionen, Jury, Faktenprüfung, Registerprüfung): ${W}
Regeln: NUR LESEN. Ändere keine Datei und führe keine verändernden git-Befehle aus. Keine Netzwerk- oder Modellaufrufe. Antworte auf Deutsch.
Arbeitsweise: Versuche aktiv, Aussagen des Berichts zu WIDERLEGEN. Melde nur echte Probleme mit Beleg: falsche Fakten, falsche Zahlen, falsche Dateistellen, Widersprüche, Übertreibungen, Architekturverstöße und fehlende Kennzeichnung von Demo gegenüber Engine. Nenne zu jedem Problem die genaue Stelle (Kapitel und Satzanfang) und eine konkrete Korrektur. Schönheitsfehler nur, wenn sie missverständlich sind.`

const FIND = { type: 'object', properties: {
  befunde: { type: 'array', items: { type: 'object', properties: {
    stelle: { type: 'string' }, zitat: { type: 'string' }, problem: { type: 'string' }, korrektur: { type: 'string' }, beleg: { type: 'string' },
    schwere: { type: 'string', enum: ['faktisch_falsch', 'irrefuehrend', 'widerspruch', 'compliance', 'klein'] } },
    required: ['stelle', 'zitat', 'problem', 'korrektur', 'beleg', 'schwere'] } },
  geprueft: { type: 'array', items: { type: 'string' } },
  fazit: { type: 'string' } }, required: ['befunde', 'geprueft', 'fazit'] }

const P = [
  { key: 'technik', prompt: `Prüfe Kapitel 1 (GPT-Einschätzung, Tabellen 1.2–1.4), Kapitel 3 (Recherche) und Kapitel 7.4 (Produktbefunde). Gegenstand sind alle technischen Aussagen über Engine-Code (Dateien, Zeilen, Funktionen, Verhalten) und über SillyTavern (#sheld, #mes_stop, sse-stream, MessageFormatter). Stelle jede Aussage gegen den Quelltext. Prüfe ausdrücklich: das HUD-Leck in hud.js 326–334, die Rollenregel (people.js:37, panes.js:94, hud.js:193 gegenüber hint_slot.js:234), arrivalFloor (15/60/0, PULSE-Halt mit halber Pauschale), die Aussage „nur eine HUD-Auswahl je Nachricht“, „Senden gesperrt, Tippen nie“, die Smooth-Streaming-Rechnung (20 ms je Zeichen, 500 ms nach Satzende) und die Medienzahlen (123 Dateien, 97 Hintergründe, 85 Motive, 15 Musik, 11 Ambient).` },
  { key: 'visionen', prompt: `Prüfe Kapitel 4 (Visionen) und die Kurzfassung (Kapitel 0) gegen die Rohdaten in ${W}: wf_37303ff9_vision_*.json, wf_c3a25cd3_jury_*.json und wf_c3a25cd3_fakten_gesamt.json.
Prüfe insbesondere:
- Sind die Visionen richtig wiedergegeben?
- Stimmen die Jury-Punkte in der Tabelle mit den JSON-Werten überein?
- Werden Zahlen, die die Faktenprüfung als falsch markiert hat, im Bericht trotzdem als Tatsache genannt (z. B. Ankünfte, Ein-Zug-Kämpfe)?
- Verletzt die Synthese (4.4–4.6) die Architekturregeln? Dazu gehören: Spielerwissen statt Projektion (FP-01), keine ETA (FP-02), Phasen (FP-03), keine Lage aus Bühnenkonvention und keine zweite Mechanik.
- Stimmt die Tabelle 4.6 („heute möglich/gebaut“) mit den tatsächlichen Prototypen in ${F}prototypen überein?` },
  { key: 'prototypen', prompt: `Prüfe Kapitel 5 (Experimente), Kapitel 6 (Bewertung der Prototypen) und Anhang 9.1, 9.2 und 9.5 gegen die tatsächlichen Prototypen in ${F}prototypen und ${F}werkzeuge.
Lies den Code (js/*.js, werkzeuge/views.mjs) und führe ihn aus, wenn nötig: cd ${F}werkzeuge && NODE_PATH=$(npm root -g) node klickpruefung.cjs. Playwright und Chromium sind installiert.
Prüfe:
(a) Stimmt jede Aussage zu einem Experiment?
(b) Stimmt die Tabelle „echt gegen Demo“? Kommt etwas, das als Engine bezeichnet wird, wirklich aus der Engine?
(c) Compliance:
- Keine Netzwerkzugriffe in den Prototypen (fetch, XMLHttpRequest, WebSocket, externe URLs in src/href).
- Kein Modellaufruf.
- Keine Speicherung von Spielständen.
- Keine Anzeige verborgenen Wissens: Prüfe views.mjs auf Lecks, etwa Gegnerwerte außer HP, verdeckte Gegner, unbekannte Orte, claim.truth, ungefilterte Rollen oder rng.
- Keine internen IDs im sichtbaren Text.
(d) Stimmen die Bildunterschriften in Kapitel 6.2 mit den Bildern in ${F}bilder überein? Sieh dir die Bilder an.
(e) Stimmen Messwerte und Testzahlen (18 Abläufe, 14 Szenen, 29 Bilder)?
(f) Entsprechen Rastdauern, Reiseanzeige und Schleichhaken dem Produkt (action_composer.js der Engine .289)? Behauptet der Prototyp irgendwo eine Ankunft, Reisezeit oder Entfernung vor dem Weltabgleich?` },
  { key: 'register', prompt: `Prüfe Kapitel 2 (Registerneubewertung), Kapitel 8 (offene Entscheidungen) und die Datei ${F}REGISTER_NEUBEWERTUNG.md.
Prüfe:
- Stimmen die Zahlen im Bericht mit REGISTER_NEUBEWERTUNG.md und daten/register_neubewertung.json überein?
- Sind die genannten Entscheidungen (D1, F3, F4, ENT-25, ENT-40, ENT-310, MP-6.1, MP-6.3, K9-G) im Register bzw. Masterplan so formuliert, wie der Bericht sie wiedergibt?
- Ist irgendwo der Eindruck erweckt, das Register sei geändert, eine Entscheidung gefallen oder eine Implementierung freigegeben?
- Wird die Prüfqualität ehrlich dargestellt, einschließlich der Kürzung der ersten Prüfstufe und der ⚠-Einträge?
- Fehlen offene Entscheidungen, die der Bericht an anderer Stelle voraussetzt?
- Prüfe stichprobenartig 15 Einträge der Registerneubewertung gegen register.json: Titel, Status, Rest.
- Prüfe Abschnitt 2.8 des Berichts und Abschnitt 9 von REGISTER_NEUBEWERTUNG.md (Sichtung der übrigen Registerentscheidungen) gegen ${W}wf_37913d8f_sichten_batch*.json und wf_37913d8f_pruefen_batch*.json. Stimmen die Zahlen? Sind die genannten Konflikte im Bericht und in den Prototypen wirklich behoben (ENT-19, ENT-24, ENT-39, K-B3-01 und alle weiteren)? Prüfe für 10 der als Grenze genannten verworfenen Entscheidungen, ob Bericht oder Prototypen sie verletzen (z. B. Prozentchancen, Beziehungsbalken, Absichtssymbole je Zug, Countdown, endliche Händlerlager, Ankunft vor der Erzählung, Dauerschleichen, Lagerfeuer ohne Beleg).` },
  { key: 'konsistenz', prompt: `Prüfe den gesamten Bericht auf innere Konsistenz und Form:
- Alle relativen Links und Bildpfade müssen auflösen. Prüfe das mit Dateisystem-Befehlen relativ zu ${R}.
- Die Nummerierung von Kapiteln, Bildern, X-Experimenten und E-Entscheidungen muss stimmen, Querverweise müssen auf existierende Abschnitte zeigen.
- Gleiche Zahlen dürfen nicht an verschiedenen Stellen verschieden sein.
- Es dürfen keine internen Pfade wie /tmp/... oder <home>/... und keine E-Mail-Adressen vorkommen. Modellbezeichnungen wie „claude-…“ oder Modellnamen mit Versionsnummer gehören nicht in Repository-Inhalte.
- Es darf keine Aussage geben, die eine Entscheidung vorwegnimmt.
- Prüfe die Verständlichkeit für einen deutschsprachigen Laien ohne Programmierkenntnisse. Melde unverständliche Fachwörter ohne Erklärung, aber nur die wichtigsten.
- Prüfe auch das Begleitmaterial ${F}README.md und ${F}prototypen/index.html auf dieselben Punkte.` },
]

phase('Prüfen')
const res = await parallel(P.map(p => () => agent(`${CTX}\n\nDein Prüfauftrag (${p.key}):\n${p.prompt}`, { label: `pruefung:${p.key}`, phase: 'Prüfen', schema: FIND }).then(v => ({ key: p.key, v }))))
return res.filter(Boolean)
