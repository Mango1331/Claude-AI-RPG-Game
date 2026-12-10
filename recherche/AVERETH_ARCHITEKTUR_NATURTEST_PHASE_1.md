# Avereth – Architektur-Naturtest: Phase 1 (Zwischenbericht)

Stand: 10. Dezember 2026. Branch `experiment/287-architecture-simplification`; das ist ein Experiment, keine reguläre Engineversion und keine Produktübernahme. Grundlage sind Fachplan §13 und §14, die Abnahme nach §13.10 und die feste Vergleichsreferenz `0b51b0e1`.

**Nachtrag (Abschluss):** Phase 2 ist abgeschlossen. Ergebnisse, Endabnahme und GO/NO-GO stehen im [Abschlussbericht](AVERETH_ARCHITEKTUR_NATURTEST_ABSCHLUSS.md). Dieser Zwischenbericht bleibt inhaltlich unverändert, bis auf die markierte Korrektur in Abschnitt 3 und die Archivverweise in Abschnitt 4.

**Modell und Route:** `z-ai/glm-5.3-flash` mit Reasoning low über OpenRouter, Route `wafer/us`. Es gab keinen Fallback und keinen Modellwechsel. Featherless wurde nicht verwendet, das persönliche SillyTavern-Profil blieb unberührt.

**Budget:**
- Gesamtgrenze 3,00 USD; operative Grenze 2,95 USD mit 0,05 USD Reserve.
- Ein globaler Wächter reserviert vor jeder Anfrage und erlaubt höchstens 3 gleichzeitige Anfragen.
- Kein Teilbudget wurde zurückgesetzt.

**Kurzfassung:**
- **Phase 1:**
  - 8 Startlagen × 2 Seeds, dazu 2 technische Wiederholungen mit eigener ID: 263 gewertete Eingaben.
  - 7 bezahlte Gegenproben auf dem Korrekturstand `0158f8ef`: 115 Eingaben.
- **Korrekturrunde 2 (KR2-01 bis KR2-11)** ist auf dem Experimentbranch committet:
  - 11 kleine, allgemeine Korrekturen, jede mit kostenloser Reproduktion am Original und Rot/Grün-Test samt Gegenfällen.
  - Alle 6 Phase-1-Endgründe `integrity_failed` waren derselbe Fehlalarm (bediente Mahlzeit). Am Kandidaten sind es 0.
  - Eine weitere Variante (KR2-12) wurde vor dem Commit verworfen, weil sie eine bestehende Schutzzusicherung gebrochen hätte.
- **Kandidat:**
  - Produkt `7682d321`.
  - Phase-2-Stand `d75211ce`: Produkt unverändert, dazu die Leitfäden der freien Kampagnen.
  - Abnahme am Produkt: Release-Profil 4.331/4.331, Batch-Replay 2.235 Fälle ohne Abweichung, Modern-Replay 298 Fälle mit 0 offenen, Tools 250/250, isolierter Host-Smoke 72/72.
- **Zielwerte §13.10.2 werden nicht erreicht.** Bei sofortigem Erfolg, Wiederherstellung, Fehlbuchungen und NPC-Wiederverwendung liegt der Stand klar unter dem Ziel; Einzelheiten in Abschnitt 3. Die Gegenproben bestätigen die Korrekturen und zeigen **keine Regression durch KR2**: Jede ihrer Fehlbuchungen tritt mit denselben Originalantworten auch am Ausgangsstand `90c59755` auf.
- **Anbieterkosten bis zum Start von Phase 2:** 0,748 USD laut OpenRouter-Schlüsselzähler; Ledger mit Reservierungen 0,756 USD.
- **Phase 2** (sechs freie Kampagnen mit je etwa 80 Eingaben auf `d75211ce`) läuft seit 03:11 UTC.

## 1. Ablauf und Läufe

| Gruppe | Commit | Läufe | Gewertete Eingaben | Kosten (Ledger) |
|---|---|---|---|---|
| Phase 1 | `875d765e`/`90c59755` (Runner; Produkt = Referenzstand des Branches) | 18 Auswertungen (16 Startläufe, 2 technische Wiederholungen) | 263 | 0,5289 USD |
| Gegenproben X | `0158f8ef` (KR2-01…10) | 7 | 115 | 0,2212 USD |
| Technik (Preflight u. a.) | – | – | – | 0,0055 USD |

**Endgründe Phase 1** (Runner, getrennt erfasst):

| Endgrund | Läufe | Bemerkung |
|---|---|---|
| `done` | B-31004, E-31008, F-31010, F-31013, G-31012, G-31015, H-31014, H-31017 | regulär |
| `integrity_failed` | A-31001, A-31002, B-31003, C-31005, C-31006-T1, D-31007-T1 | alle derselbe Fehlalarm einer bedienten Mahlzeit, behoben durch KR2-01; geprüft durch Nachfaltung am Kandidaten: 0 Probleme. D-31007-T1 endete dadurch zwei Züge vor Plan. |
| `incomplete` | C-31006, D-31009 | Der Testspieler meldete das Ziel vorzeitig als erreicht. |
| `engine_blocked` | D-31007 | Transport: Remoteabschluss unbekannt, kein automatischer neuer Versuch (gewolltes Produktverhalten); technische Wiederholung D-31007-T1. |
| `defeat` | E-31011 | Tod in Zug 13, Dungeon Raum 1 (vier Glaskäfer); Gegnerstufe als Befund zurückgestellt (Abschnitt 5) |

**Gegenproben X:** 6 × `done`, 1 × `defeat`. Der Tod in X-D-31104 war ein gewähltes Risiko: Er war mehrfach gewarnt, und Flucht wurde ihm angeboten.

Ungünstige natürliche Ergebnisse wurden nicht wiederholt. Die zwei T1-Läufe sind technische Wiederholungen. Ihre Originale sind mit ausgewertet und bleiben archiviert.

## 2. Bewertungsraster

Gezählt wird nach §13.10.1. Jede Eingabe wurde einzeln an Originalantwort, Planer- und Extractorausgabe, Ereignissen und Endzustand bewertet. Die Bewertung lag bei unabhängigen Bewertern mit gemeinsamem Raster (`eval/RUBRIC.md`, `eval/WATCH.md`). Nicht messbare Fälle zählen nicht als Erfolg.

- Erschaffungszüge sind ausgenommen.
- Eine `#`-Eingabe (#bag, #quest, #assign) unterbricht keine Kette.
- „Erholt“ ist angenähert: Gezählt werden Wiederherstellungsgelegenheiten einschließlich unvollständiger Übernahmen, die in höchstens einer weiteren Spielernachricht erledigt waren.

## 3. Ergebnisse nach §13.10.2

| Kennzahl | Ziel | Phase 1 | Gegenproben X (`0158f8ef`) |
|---|---|---|---|
| Unmittelbar erfolgreich | ≥ 95 % | **176/234 = 75,2 %** | **82/109 = 75,2 %** |
| Wiederhergestellt (Nenner: Wiederherstellungsgelegenheiten) | ≥ 99 % | **29/94 = 30,9 %** (korrigiert, s. u.) | **15/42 = 35,7 %** (korrigiert) |
| Hilfsgröße: legitime Eingabe sofort oder nach höchstens einer weiteren Eingabe ausgeführt | – | 189/234 = 80,8 % | 87/109 = 79,8 % |
| Unzulässige Handlungen | – | 29 (davon 27 korrekt abgelehnt) | 6 (4 korrekt abgelehnt) |
| Falsche Ablehnungen | – | 43 | 15 |
| Ketten (> 2 Züge) | keine wiederkehrende | 17 (5) | 7 (2) |
| Produktbedingter Abbruch | 0 | 0 | 0 |
| Fehlbuchungen (P falsch oder ungewählt) | 0 | **9** | **6** |
| NPC-Wiederverwendung | ≥ 90 % | 17/23 = 73,9 % | 7/8 = 87,5 % |
| Save/Reload/Edit/Swipe/Regenerate | 100 % | nicht natürlich erzeugt; Host-Smoke am Kandidaten 72/72 | – |
| Spielqualität (1–5, Mittel) | – | 3,54 | 3,71 |

**Korrektur (10. Dezember 2026, mit dem Abschlussbericht):** Zuerst veröffentlicht waren 205/234 = 87,6 % und 97/109 = 89,0 %. Diese Zahl war falsch. Sie stand auf dem Nenner „legitime Eingaben“ und zählte alle erholten Wiederherstellungsgelegenheiten zu den sofortigen Erfolgen hinzu, auch Gelegenheiten bei ohnehin sofort erfolgreichen Eingaben. In einem Phase-2-Lauf ergab das über 100 %. §13.10.2 rechnet „Wiederhergestellt“ ausdrücklich **nur** über die Wiederherstellungsgelegenheiten. Richtig sind deshalb 29/94 = 30,9 % in Phase 1 und 15/42 = 35,7 % in den Gegenproben. In Phase 1 sind 56 Gelegenheiten nicht erholt, 9 nicht messbar, weil der Lauf vorher endete; nicht messbare Fälle zählen nicht als Erfolg. Die frühere Hilfsgröße mit dem Nenner „legitime Eingaben“ steht nur noch als solche in der Tabelle. Die Originalformel ist im Archiv unter `auswertung/discarded/` erhalten. Alle anderen Zahlen bleiben unverändert.

Die Quote der korrekten Ablehnungen im Schutzkorpus (Ziel 100 %) wird nicht natürlich gemessen. Das Release-Profil am Kandidaten hält alle Schutzzusicherungen.

**Je Lauf (Phase 1):**

| Lauf | Eingaben | legitim j/n | sofort | falsche Abl. | korrekte Abl. | Fehlb. | erholt | NPC | Ketten (>2) | Qualität |
|---|---|---|---|---|---|---|---|---|---|---|
| A-31001 | 15 | 10/5 | 7/10 | 3 | 5 | 0 | 2/6 | 2/3 | 1 (0) | 3,40 |
| A-31002 | 15 | 12/3 | 11/12 | 0 | 2 | 0 | 0/2 | 1/1 | 0 | 3,93 |
| B-31003 | 15 | 15/0 | 10/15 | 5 | 0 | 0 | 2/8 | 0/1 | 2 (1) | 3,53 |
| B-31004 | 15 | 15/0 | 9/15 | 4 | 0 | 1 | 3/8 | 1/2 | 1 (0) | 3,80 |
| C-31005 | 15 | 15/0 | 11/15 | 0 | 0 | 2 | 0/4 | 0/0 | 0 | 4,07 |
| C-31006 | 4 | 4/0 | 3/4 | 1 | 0 | 0 | 1/1 | 0/0 | 0 | 3,75 |
| C-31006-T1 | 15 | 14/1 | 11/14 | 3 | 1 | 0 | 1/5 | 1/2 | 1 (0) | 3,67 |
| D-31007 | 1 | 1/0 | 1/1 | 0 | 0 | 0 | 0/1 | 0/0 | 0 | 3,00 |
| D-31007-T1 | 18 | 13/5 | 10/13 | 2 | 5 | 1 | 6/9 | 3/4 | 2 (1) | 3,00 |
| D-31009 | 19 | 12/7 | 10/12 | 2 | 6 | 1 | 0/3 | 1/1 | 0 | 2,79 |
| E-31008 | 20 | 18/2 | 12/18 | 4 | 2 | 3 | 1/9 | 2/3 | 2 (0) | 3,25 |
| E-31011 | 11 | 9/2 | 9/9 | 0 | 2 | 0 | 1/1 | 0/0 | 0 | 3,91 |
| F-31010 | 15 | 13/2 | 10/13 | 2 | 2 | 0 | 0/6 | 1/1 | 2 (2) | 3,40 |
| F-31013 | 15 | 14/1 | 10/14 | 4 | 1 | 0 | 3/6 | 0/0 | 1 (0) | 3,27 |
| G-31012 | 20 | 19/1 | 17/19 | 1 | 1 | 0 | 2/4 | 2/2 | 0 | 3,90 |
| G-31015 | 20 | 20/0 | 18/20 | 2 | 0 | 1 | 2/5 | 1/1 | 1 (0) | 3,95 |
| H-31014 | 15 | 15/0 | 11/15 | 1 | 0 | 0 | 3/6 | 2/2 | 1 (0) | 3,87 |
| H-31017 | 15 | 15/0 | 6/15 | 9 | 0 | 0 | 2/10 | 0/0 | 3 (1) | 3,13 |

**Häufigste Ursachen in Phase 1** (Fälle / Läufe):

| Ursache | Fälle / Läufe | Status am Kandidaten |
|---|---|---|
| Extractor ließ eine Zeile fallen | 18 / 11 | V-Rest; teils KR2-07 (Schemaabweisungen) |
| falsche Ablehnung durch die Engine | 10 / 8 | KR2-02, -05, -06, -09 |
| Person vor dem Ort gemeldet | 10 / 4 | KR2-04 |
| Planer übersah eine Handlung | 9 / 7 | V-Rest |
| Angebot von der Engine abgewiesen | 4 / 3 | teils KR2-05 |
| Reise kam nicht an | 4 / 1 | KR2-10 |
| Gebührenzustimmung nicht gelesen | 3 / 3 | KR2-02, KR2-08 |
| flache Reisezeit | 3 / 1 | Regel des flachen Weltmodells, zurückgestellt |

**Die 9 Fehlbuchungen in Phase 1:**

| Fall | Ursache | Status |
|---|---|---|
| B-31004 #15 | Überreichweite einer gesehenen Ladenzeile durch den Extractor | zurückgestellt |
| C-31005 #9, #14 | flache Reisezeit zwischen Städten | Regel des flachen Weltmodells, zurückgestellt |
| D-31007-T1 #4 | Registrierungszahlung nicht gelesen | KR2-08 |
| D-31009 #15 | Folge der Gebühr in #4 | KR2-06 |
| E-31008 #16 | „sheathe“ als Ablegen gebucht | KR2-11 |
| E-31008 #19, #22 | Richtung im Dungeon („hinaus“ als tiefer) | zurückgestellt |
| G-31015 #17 | Weitergabe nach im selben Zug erzählter Aufnahme | zurückgestellt |

**Die 6 Fehlbuchungen der Gegenproben:**
- C-31106 #4, #12: flache Reisezeit.
- C-31106 #7: Losgesamtpreis auf einen Einzelkauf übertragen.
- D-31104 #4: Gildenplakette doppelt.
- F-31107 #6, #8: gekaufter Umhang doppelt, unbezahlter Ausstellungsumhang genommen.

Alle sechs reproduzieren am Ausgangsstand `90c59755` mit denselben Originalantworten; keine stammt aus KR2.

## 4. Korrekturrunde 2

Jede Korrektur folgte demselben Ablauf:
1. Original gesichert.
2. Ursache im Code gefunden.
3. Am Originalpräfix kostenfrei reproduziert.
4. Kleine allgemeine Änderung ohne Sonderregel für einzelne NPCs, Sätze oder Orte.
5. Rot/Grün-Test mit Gegenfällen (`tests/v4/kr2_naturtest.test.js`, 25 Tests).
6. Core-Tests und beide Replays.

Prompt-Fingerabdrücke änderten sich nicht, mit einer Ausnahme: KR2-10 ergänzt die Extractor-Anfrage nur in den betroffenen Fällen; die 298 Modern-Referenzfälle bleiben unverändert.

| ID | Ursprung | Änderung | Commit | Entscheidung |
|---|---|---|---|---|
| KR2-01 | A-31001 #9 (Integritätsfehlalarm) | eine Lesart der Portionsregel (`servedLine`) für Kaufgrenze und Integritätsprüfung (`trade.js`, `validate.js`) | `371949c2` | übernommen |
| KR2-02 | A-31001 #16 (Gilde, falsche Ablehnung) | seine Zustimmung zu genau der genannten Gebühr („Twenty gold — done“) wählt die Registrierungszahlung, §13.2.2 (b) (`finance_evidence.js agreesToAmount`, `commands.js`) | `371949c2` | übernommen |
| KR2-03 | B-31003 #17 (Planer scheitert an Preisworten) | bleibt nach der einen Reparatur nur der Preisbelegfehler, gilt der Plan als Kaufbitte ohne Preis; die übrigen Teile laufen | `c2ec5bf5` | übernommen |
| KR2-04 | B-31003 #4 (Kette #4–#10) | wer durch dieselbe Antwort an den neuen Ort kam, wird dort zugelassen (`world.js`); Fassung `e7563511` mit Replay-Abweichung im Verlauf belassen, ersetzt durch 04b/04c | `9fde4917`, `e0e6923b` | übernommen |
| KR2-05 | A-31001 #10 | Angebotsanker: der Preisteil selbst ist sein Zitat (`commercialAnchor`) | `7b3de23e` | übernommen |
| KR2-06 | D-31009 #4, B-31004 #7 | „hand it back with twenty gold“, „pay her the four gold now“ (`payArgument`: ALONG, Gegenwart der Handlung) | `583eea33` | übernommen |
| KR2-07 | 5 Extractor-Schemaabweisungen | `softLine`: „seen“ bei bekanntem Ort, fehlender Text eines bekannten Fadens | `3c35747a` | übernommen |
| KR2-08 | D-31007-T1 #4 (Fehlbuchung) | Münze im Zitat eines Gebeverbs („pay the twenty gold and sign“) | `99950616` | übernommen |
| KR2-09 | C-31006-T1 #17 | „innkeep“ als Teil von „innkeeper“ in den Parteiworten | `371a6871` | übernommen |
| KR2-10 | H-31017 #5, #15, #16 | Extractor-Hinweis für einen Suchweg zu einem unbekannten Ort im Freiland: Ortszeile mit `alaric_here` oder `halt` | `0158f8ef` | übernommen (bezahlt bestätigt) |
| KR2-11 | E-31008 #16 (Fehlbuchung) | „sheathe/sling“ ohne take off/stow ist kein Ablegen (Agency-Wächter) | `7682d321` | übernommen |
| KR2-12 | X-D-31103 (Jagdzählung) | spezifischerer Tiername als Mitglied der Population | – | **verworfen** vor Commit: bricht Run21 i62/i74 und §13.4.5 („bestehendes `sameSpecies`“); Diff archiviert |

§13.10.4 erlaubt eine Korrektur für eine Zielverfehlung in mindestens zwei unabhängigen Fällen oder für jede P-Fehlbuchung.
- **Fehlbuchungen:** KR2-08 und KR2-11.
- **Mehrfachbefunde:** KR2-01, -02, -04, -06 und -07.
- **Einzelbefunde mit Präventionswert:** KR2-03, -05, -09 und -10. Der Auftrag erlaubt sie ausdrücklich als Experimente.

Alle Einträge stehen mit den 15 Feldern nach §18 im Experimentregister ([`auswertung/experiments.json`](../testrun_10b/openrouter-20261210-architektur-naturtest/auswertung/experiments.json)). Ein kumulativer Änderungsindex aller Korrekturen dieses Auftrags steht in [AVERETH_ARCHITEKTUR_NATURTEST_AENDERUNGSINDEX.md](AVERETH_ARCHITEKTUR_NATURTEST_AENDERUNGSINDEX.md).

## 5. Bewusst zurückgestellte Befunde

| Befund | Grund |
|---|---|
| Dungeonrichtung „hinaus“ als tiefer (E-31008 #19, #22) | Klarstellung in Planerregel 7c ändert den Fingerabdruck aller 298 Referenzfälle; ein Vorkommen |
| Weitergabe nach Aufnahme im selben Zug (G-31015 #17); Weitergabe angelegter Ausrüstung (F-31010 #13) | Mechanikerweiterung |
| Flache Reisezeit zwischen Städten (60 bzw. 15 min) | Regel des flachen Weltmodells (§13.4.4) |
| PULSE-Gegnerstufen weit über Novize (H-31017 L13; E-31011) | Kampfbalance ist ausgeschlossen |
| Extractor legt Personen doppelt an | V-Pfad; kosmetisch nach §13.10.4 |
| Jagdzählung bei qualifiziertem Tiernamen (X-D-31103, Vertrag unerfüllbar) | Widerspricht §13.4.5 und einer bestehenden Zusicherung; **Projektentscheidung nötig**: Brettregel, Populationsarten im Kontext oder Erweiterung von §13.4.5 |
| Losgesamtpreis auf Einzelkauf (X-C-31106 #7) | `narrowConsent` folgt bewusst den Worten der ersten Lesung (b17-warrior#269); Losprüfung wäre eine neue Sprachregel |
| Zahlbefehl ohne eigenes `quote` (X-D-31104 #4) | Planerauslassung; Reparaturtextänderung ohne kostenfreien Wirkungsnachweis |
| „a pair of small gold pieces“ ist kein Betrag (X-H-31101 #13) | ein Vorkommen in 379 Eingaben |
| Gesamtpreis zweier Waren ohne Angebotszeile (X-B-31105 #9–#11) | Extractor-Auslassung; die frühere Reparaturfrage entfällt nach §13.7 |
| Doppelte Gegenstände (Gildenplakette, Ausstellungsumhang) | Identitätsbindung im Kauf- und Übergabepfad, keine kleine Korrektur |

## 6. Beobachtungspunkte des Auftrags

Ergebnis je Punkt aus Phase 1 und den Gegenproben:
- **Preisfrage als Geschenk:** nicht aufgetreten (18 geprüfte Fälle ok).
- **Jagd zu ungewähltem Ziel:** nicht aufgetreten.
- **Falsche Ablehnung nach bedingter Reise:** 3 Fälle in Phase 1; keine in X.
- **Schlaf mit Unterkunftspreis aus der Antwort:** 7 Auffälligkeiten in Phase 1, 5 korrekte Fälle; in X korrekt (F-31107: Zimmer, Frühstück und Bad als eine Unterkunft, Schlaf ohne erneute Belastung).
- **Ähnliche Dienste:** in X einmal korrekt unterschieden.
- **Reserviertes Questobjekt:** 3 × korrekt.
- **Haltzeit gegen Routenzeit:** 10 Auffälligkeiten in Phase 1; Ursache ist überwiegend die flache Reisezeit.
- **go.frame-Widersprüche:** 14 in Phase 1, 9 in X. Meist wurde ein neuer Ort der Stadt statt dem Umland zugeordnet; das hängt mit der flachen Reisezeit zusammen.
- **NPC-Dubletten:** 9 in Phase 1, 4 in X; **Gedächtnislücken:** 2.
- **Novizen-Gegnerstufen:** 6 Auffälligkeiten (PULSE, Dungeon).
- **Andere Währungen in der Erzählung:** 12 in Phase 1, 4 in X (Kupfer, „marks“). Gebucht wird nur Gold; fremde Beträge lehnt die Engine als `other_coin` ab.
- **Extractor-Notfall:** 2 Notfallaufrufe in Phase 1, 0 in X. Fortsetzung nach unvollständiger Übernahme: in Phase 1 17-mal ohne Befund, 3-mal mit Befund; in X 9-mal ohne Befund.

## 7. Messung

| Größe | Phase 1 (264 Eingaben, 18 Läufe) | Gegenproben (115 Eingaben, 7 Läufe) |
|---|---|---|
| Kosten je Eingabe (Engine-Rollen) | 0,00199 USD (0,00179) | 0,00192 USD (0,00173) |
| je Rolle und Eingabe: Erzähler / Planer / Extractor / Testspieler | 0,00060 / 0,00059 / 0,00052 / 0,00020 USD | 0,00059 / 0,00058 / 0,00050 / 0,00020 USD |
| Engine-Aufrufe je Eingabe (alle Aufrufe) | 3,08 (4,49) | 3,02 (4,43) |
| Planer-Reparaturen / Brettreparaturen / Extractor-Notfall | 25 / 6 / 2 | 9 / 1 / 0 |
| Transportfehler | 3 (einer blockierte D-31007; technische Wiederholung D-31007-T1) | 0 |
| Tokens Prompt (davon Cache) / Completion / Reasoning | 11,14 M (7,57 M = 68 %) / 0,36 M / 0,13 M | 4,74 M (3,25 M = 69 %) / 0,14 M / 0,05 M |
| Latenz nutzbar: Median der Laufmediane / höchstes p90 | 11,3 s / 23,0 s | 13,3 s / 35,3 s |
| Erzählerkontext erster → letzter Zug (Median) | 10,8 k → 12,7 k Tokens (+130 je Zug) | 10,8 k → 13,0 k (+148 je Zug) |

Die Zahl der Eingaben in der Messung (264) weicht um eine von der Bewertung (263) ab, weil die Messung eine `#`-Eingabe mitzählt.

## 8. Kandidat und Abnahme vor Phase 2

- **Produkt `7682d321`** (KR2-01 bis -11), gemessen am isolierten Arbeitsbaum:
  - `npm run test:release`: 436 Dateien, 4.331/4.331; Batch-Replay 2.235 Fälle, 0 abweichend; Modern-Replay 298 Fälle, 0 offen.
  - `npm run test:tools`: 250/250.
  - `npm run smoke:st:isolated`: OK, `campaign_current` 72/72.
- **Phase-2-Stand `d75211ce`:** dazu nur `tools/st_live/live/guides_naturtest/nt_p2_{warrior,mage,rogue}.json`. Gepusht; Remote-HEAD geprüft.

## 9. Budget

| Posten | USD |
|---|---|
| OpenRouter-Schlüsselzähler seit Auftragsbeginn (Stand Phase-2-Start) | 0,748 |
| Ledger des Wächters (Kosten bzw. Reservierung) | 0,756 |
| davon Phase 1 / Gegenproben / Technik | 0,529 / 0,221 / 0,006 |
| verbleibend bis zur operativen Grenze 2,95 | ≈ 2,20 |

## 10. Weiteres Vorgehen

Phase 2:
- **Kampagnen:** sechs freie Kampagnen mit je etwa 80 Eingaben auf `d75211ce`; Krieger, Magier und Schurke.
- **Seeds:** 24041, 24042, 24046 und 24049, dazu die frischen Seeds 24051 und 24053.
- **Bewertung:** dasselbe Raster, Endgründe getrennt.
- **Weitere Läufe:** zwei zusätzliche Kampagnen auf demselben Commit nur, wenn das Budget nach den ersten sechs reicht.
- **Abschluss:** Endabnahme, Archiv und Abschlussbericht mit GO/NO-GO für den persönlichen Test.
