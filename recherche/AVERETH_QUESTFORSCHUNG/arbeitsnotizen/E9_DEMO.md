# E9 · Demo: Stufe 1b, Ereignisprobe, Produktverweise, Kopie

Stand 15.12.2026. Grundlage: Produkt .295 (A0 `c7958ede`), nur gelesen; `git status` dort leer. Bindende Linie ist [SYNTHESE](SYNTHESE.md): „Die Engine wählt, bindet, prüft und zahlt. Das Modell erzählt.“ Es gab keine Modell- und keine Netzaufrufe. Das Doku-Repo und das Haupt-README des Berichts sind nicht geändert.

**Kennzeichen:** [M] gemessen (Skript, Test oder Dateivergleich), [Q] gegen die Quelle gelesen, [S] Schätzung.

**Begriffe.** *Ereignisprobe*: ein Feld der Demo-Seite, in dem Knöpfe Ereignisse an das Log hängen und der Kern sagt, was zählt. *Einbettung*: Daten, die das Bauwerkzeug in die HTML-Datei schreibt, damit die Seite ohne Netz und ohne weitere Datei läuft. *Fähigkeitsfilter*: lässt einen Weg eines Abenteuers nur zu, wenn die Engine alle seine Bausteine in der gewählten Stufe kann.

## 0 · Ergebnis in Kürze

- **Produktverweise:** Alle Verweise der Form `datei.js:zeile` in `schlank/*.mjs`, `tools/baue_schlank_html.mjs` und `tools/welt295.mjs` sind gegen .295 gelesen. 9 Bereiche waren falsch oder zu weit, dazu 8 Zeilenverweise in den Kommentaren auf `kern.mjs` selbst. Alle sind behoben (§1) [Q].
- **Demo:** Die Seite `Schlankes-Brett.html` hat einen Schalter „Stufe 1a / 1b“. In 1b plant sie mit denselben Funktionen wie `statistik1b.mjs`; Bibliothek und Atlasauszug sind eingebettet. Eine Abenteuerkarte zeigt die Ableitung der Engine und was das Modell schreibt (§3).
- **Ereignisprobe:** Knöpfe für Annahme, Engine-Kampfende mit richtiger und fremder Familie, Erzählerbehauptung, Abgabe (zweimal), Neu laden, Fremdräumung und fremden Kopf. Es entscheidet der echte Kern. Die Erzählerbehauptung wird immer abgelehnt; die Abgabe zahlt genau einmal (§4) [M].
- **Tests:** 812 Tests, 780 bestanden, 0 fehlgeschlagen, 32 todo (vorher 802 / 770 / 0 / 32). Neu: 9 Tests in `schlank/demo.test.mjs`, 1 in `schlank/auftrag.test.mjs` [M].
- **Kopie:** Mit einer Probekopie von `assemble.sh` laufen in `prototyp/` ohne Checkout 778 bestanden, 2 übersprungen, 0 fehlgeschlagen; mit `A295` 780 bestanden, 0 fehlgeschlagen [M]. Vorher scheiterten in der Kopie 1 bzw. 3 Tests.
- **Playwright:** 48 Schalterkombinationen, 504 Kartenklicks, 936 Probeknöpfe, 240 Reiterwechsel: 0 Konsolenfehler, 0 Netzanfragen, kein „undefined“, „NaN“ oder „null“ im Text [M].
- **Bilder:** 8 Bilder der Demo in `bilder_final/`, 7 Bilder des Ausbau-Prototyps in `bilder_final/ausbau/`. Jedes Bild ist angesehen (§7).

## 1 · Produktverweise (alt → neu)

Alle Pfade unter `src/v4/` von .295, wenn nicht anders genannt. Gelesen mit `sed -n` an A0 `c7958ede` [Q].

| alt | neu | Was dort steht | Stellen (vorher) |
|---|---|---|---|
| guild.js:368-401 | **guild.js:368-397** | `huntWhyNot`, Funktion endet in 397 | auftrag.mjs:6, :69; kern.mjs:15, :99; baue_schlank_html.mjs:170 |
| guild.js:428-465 | **guild.js:428-460** | `huntAllocation`, endet in 460 | auftrag.mjs:6, :71; kern.mjs:15, :46; baue_schlank_html.mjs:178 |
| living.js:846-858 | **living.js:847-859** | `sealRefusal`; 846 ist der Doc-Kommentar | auftrag.mjs:32, :85; kern.mjs:64; kern.test.mjs:278; baue_schlank_html.mjs:171 |
| living.js:91-102 | **living.js:91-101** | `spansFor`, endet in 101 | auftrag.mjs:100; baue_schlank_html.mjs:173; welt295.mjs:46, :166 |
| quarry.js:108-114 | **quarry.js:108-113** | `huntGroupSize`, endet in 113 | auftrag.mjs:54; baue_schlank_html.mjs:174; welt295.mjs:53, :59 |
| living.js:221-225 | **living.js:224** | `reset_min` (Erneuerung nach Tagen je Rang) | auftrag.mjs:83 |
| living.js:221-224 | **living.js:223-224** | `capacity` und `reset_min` | welt295.mjs:88, :166 |
| domain.js:998-1031 | **domain.js:998-1029** | `seedPlaces`, endet in 1029 | welt295.mjs:160 |
| guild.js:375-379 | **guild.js:374-378** | `engineEnd`-Prüfung in `huntWhyNot` | kern.mjs, auftrag.mjs:71 |
| guild.js:380 | **guild.js:379** | Partei-Prüfung | kern.mjs, auftrag.mjs:71 |
| guild.js:385-386 / :387-389 | **:384-385 / :386-389** | Alter / unter dem Fenster | kern.mjs (`zaehltNicht`) |
| guild.js:396 | **guild.js:393** (bzw. :370) | „nach der Annahme“ | kern.mjs, auftrag.mjs:71 |

Neu eingetragen und geprüft: `postBoard` guild.js:2243-2246 mit `listedToday` domain.js:920 und `boardNeed` runtime.js:848-857 (Kommentar zu P4 in `brett.mjs`) [Q].

**Geprüft und richtig** [Q]: huntRegion guild.js:351-353; guild.js:386-388 (`levels[0]`); count_rule guild.js:2222; guild.js:2157; contractReady guild.js:901-922 (Teilbereich v2/clear/count); boardRequest guild.js:1464-1568; living.js:1028; clearReference living.js:1151-1157; clearEvents living.js:1072-1076; living.js:267, :271; clearDone living.js:1167-1178; DONE living.js:317; current() living.js:258; creditContracts living.js:305-313; sameFamily domain.js:877-880; familyOf domain.js:785-796; listedToday domain.js:920; progression.js:79-82; rules.json:437, :451-457, :538, :545, :559, :740; habitats.js:149-163, :161-162; ui/stage/world/projection.js:101-102; runtime.js:848-857; regional_dungeons.js:25-69, :25-61, :62-69; commands.js:1007-1012, :2954-2963, :2958-2963; local_context.js:56; passive_growth.js:214; src/context.js:1211; geography.js:5-19, :25-33, :59.

**`data/welt295.json`** ist mit `node tools/welt295.mjs` neu geschrieben. Nur vier Quellenangaben änderten sich (998-1029, :91-101, :223-224, quarry.js:108-113); Größe gleich, 230.573 Byte [M].

**Nicht in meinem Bereich, noch mit altem Bereich** [M] (gefunden mit grep, nicht geändert):

| alt | Stellen |
|---|---|
| guild.js:428-465 | 01:60, 07:172 |
| living.js:846-858 | 03:125, 03:178, 03:355, 04:315, 04:333, 07:173 |
| living.js:91-102 | 04:285, 07:245, _readmes/data.md:39, :52 |
| quarry.js:108-114 | 04:138, 07:244, _readmes/data.md:55 |
| living.js:221-225 | 04:287 (richtig: living.js:224) |
| living.js:221-224 | _readmes/data.md:39 (richtig: :223-224) |
| domain.js:998-1031 | 04:283, 05:403, _readmes/data.md:36 |

## 2 · Kleinere Änderungen

**„1 Halt“.** `auftrag.mjs` hat die Hilfe `halte(n)`: „1 Halt“, sonst „n Halte“. Sie gilt für Wege mit Ziel („Hirtensteig bis Howling Cleft, 1 Halt“) und ohne. Über alle Hallen in Rang F und E bis R4 stehen 476 Wege mit 1 Halt, 136 mit 2, 40 mit 3, 30 mit 4, 26 mit 5 [M]. Die englische Zeile für Erzähler und Modell (`stimme.mjs`) hatte „1 stop“ schon richtig.

**Umbenennung.** Planerregeln heißen P1–P4, Mindesttexte T1, T2, T3, T5 (ohne T4); Ringe bleiben R0–R4 und Kernregeln R1–R31. Geändert in `brett.mjs`, `brett1b.mjs`, `abenteuerplatz.mjs`, `statistik.mjs`, `stimme.mjs`, `baue_schlank_html.mjs`, der Demo-Seite und `_readmes/prototyp.md`. `stimme.mjs` sagt, dass die Regel von N die Prototypfassung von T1 + T3 ist und der Systemtext von K T2 entspricht (07 §6.8; in E4 §7 noch R1–R3).

## 3 · Demo Stufe 1b

**Aufbau.** `schlank/demo.mjs` ist neu. `einbettung(vor, welt)` macht aus dem Ergebnis von `vorbereiten()` JSON: Metadaten aller 25 Module, Analysen, Verankerung, Verträge nur der 5 Module mit einem Weg in Stufe 1b (kristallbrut, marl_watch, mud_king, start_alderwatch, start_glassmere) und einen Atlasauszug. `ausEinbettung(d)` baut in der Seite dieselbe Form zurück. Die Seite ruft dann unverändert `planeBrett1b`, `falte1b` und `haengt` auf. Die Node-Lader (`ladeBibliothek`, `ladeAtlas`) stehen in der Seite als Stummel, die nie gerufen werden.

| Maß | Wert |
|---|---|
| Einbettung gesamt | 198.276 Zeichen JSON (199.965 Byte UTF-8) [M] |
| davon Metadaten, Analysen, Verankerung | 53.461, 87.831, 27.442 Zeichen [M] |
| Atlasauszug | 377 von 1.495 Zeilen, 17.609 Zeichen (Teilgebiete, ihre Kinder, Städte und Dörfer) [M] |
| Verträge | 11.367 Zeichen für 5 Module [M] |
| Seite | 230.810 → 500.393 Byte (nach der Gegenprüfung 500.923 Byte); Bauzeit etwa 1,4 s [M] |

**Gleichheit.** Ein Test plant in allen 6 Hallen, Rang F und E, mit Saat 7 (Tagesbrett) und Saat 3 (rollierend) je 12 Tage, einmal mit `vorbereiten()` und einmal mit der Einbettung nach JSON-Hin-und-Rück. Die Logs sind gleich [M]. Gegenprobe: Ohne Atlasauszug weichen 6 von 6 Hallen ab; der Auszug trägt also [M].

**Abenteuerkarte.** Kartenkopf „Abenteuer · Modul“ oder „Abenteuer · Rahmenart“, Ort, Wege, Questlevel, Lohnspanne und „ab Stufe“. Rechts steht die Ableitung mit Quelle je Zeile: Herkunft, Minimalvertrag (`{modul}` bzw. `{rahmen, ort, ziel}`), Ort mit Teilgebiet und Verankerung, Ziel und Schritte, Bühne, Questlevel, Lohn je Weg, Stufe ab, ausgeblendete Wege, Kampf, Dauer. Darunter eine Tabelle „Fähigkeitsfilter je Weg“ (Bausteine, ab Stufe, Lohn) und zwei Sätze „Was das Modell schreibt“. Bei einem Modul hat ein Autor Aushang, Titel und Bühnenfakten offline geschrieben; bei einem Rahmen spricht der Erzähler Titel, Auftraggeber und Anlass beim Lesen (N). In beiden Fällen setzt das Modell kein Feld der Mechanik. Zuletzt sagt die Karte, warum der Planer das Abenteuer heute aufgehängt hat (z. B. „ersetzt heute einen neuen Jagdplatz (statt lens eagle)“).

**Grenze.** Für Abenteuer legt der Prototyp keine eigene N-Zeile an. Der N-Reiter sagt das, wenn ein Abenteuer hängt.

## 4 · Ereignisprobe

Das Feld steht unter dem Brett und gehört zur gewählten Karte. Jeder Knopf hängt Ereignisse an eine Kopie des Tageslogs; das Brett oben ändert sich nicht. `demo.probe()` faltet nach jedem Knopf neu und übersetzt nur die Zustandsänderung in Text. Es enthält keine eigene Regel.

| Art | Knöpfe |
|---|---|
| Jagd (ERLEGEN) | Annehmen · Engine: er tötet im Kampf ein Tier (richtige Familie) · Engine: Tier fremder Familie · Erzähler: „Auftrag erledigt!“ · Abgeben · Neu laden |
| Räumung | Annehmen · Er räumt die Etage · Fremde Kompanie räumt die Etage · Erzähler · Abgeben · Neu laden |
| Kopfgeld | Annehmen · Er stellt den Kopf · Fremde Kompanie nimmt den Kopf · Erzähler · Abgeben · Neu laden |
| Abenteuer | Annehmen · Erzähler · Abgeben über den ersten erlaubten Weg · Neu laden |

**Beispiel** (Ashbridge, Tag 1, Saat 7, „Hunt: river slime at Miller’s Run“) [M]:

| Knopf | Ergebnis der Engine |
|---|---|
| Kill vor der Annahme | zählt nicht: kein aktiver Vertrag |
| Annehmen | Status: aktiv |
| Kill river slime | zählt: 1/1; erfüllt |
| Kill river boar | zählt nicht: andere_familie |
| Erzähler „Auftrag erledigt!“ | abgelehnt: erzaehlt; keine Wirkung, Gold 0 |
| Abgeben | erledigt; gezahlt: 30 Gold, 150 XP |
| Abgeben (zweites Mal) | abgelehnt: nicht_aktiv; nichts gezahlt |
| Neu laden | Faltung aus dem Log ergibt denselben Zustand ✓ |

**Räumung.** Fremdräumung vor der Annahme: Etage geräumt, Gutschrift Kompanie, Aushang abgenommen (`geraeumt_kompanie`); die Annahme danach wird abgelehnt [M]. Fremdräumung nach der Annahme: Der Vertrag bleibt aktiv mit „von einer Kompanie genommen, gilt ab Instanz 2“; die Abgabe wird mit `nicht_erfuellt` abgelehnt [M].

**Abenteuer** (Glassmere, Tag 1, Saat 7, Kristallbrut): Erzählerbehauptung vor und nach der Annahme abgelehnt; Abgabe über „Brut ausgedünnt“ setzt „erledigt“ und nennt den Weglohn 120 Gold, 600 XP; zweite Abgabe abgelehnt [M]. Das Abenteuerbuch des Prototyps führt keine Kasse; die Seite sagt das.

**Annahmen.** Unter jeder Tabelle steht ein Satz, wo die Zuordnung zum Produkt nicht belegt ist:
- Jagd: Das Kill-Ereignis steht für ein Tier, dessen Tod die Engine in seinem Kampf bucht (`engineEnd`, guild.js:374-378). Dass das Zählgebiet die Landschaft ist, ist eine Annahme des Prototyps (E6 §12 Nr. 2).
- Räumung: Im Produkt bleibt ein Räumungsaushang nach einer Fremdräumung heute hängen (Zyklusnotiz guild.js:545, ENT-344). Dass er abgenommen wird, ist Empfehlung B zu Entscheidung Nr. 12.
- Kopfgeld: STELLEN-Etage ist ein neues Prädikat über den Kopfplatz; „gelöst“ heißt wie DONE im Produkt tot, geflohen oder ergeben (living.js:317).
- Abenteuer: Die Abgabe im Abenteuerbuch ist ein Platzhalter; die echte Erfüllung prüfen der Kern v2.2 und die Modultests (E7 §9).

## 5 · Tests

Neu in `schlank/demo.test.mjs` (9 Tests) [M]:
1. Einbettung: gleiches 1b-Brett wie in Node (6 Hallen × F/E × 2 Saat-Wechsel-Paare × 12 Tage).
2. Einbettung: Atlas nur als Auszug; Verträge nur für Module mit Weg in 1b; fehlender Vertrag gibt einen klaren Fehler; jede Vertragskopie ist frisch.
3. Abenteuerkarte: Pflichtfelder mit Quelle, je erlaubtem Weg eine Zeile, Stufe ab, zwei Sätze zum Modell.
4. Jagd: die Folge aus §4 mit genau einer Zahlung; das Basislog bleibt unverändert.
5. Jagd in allen Hallen, Rang F und E (32 Jagden an Tag 1): Abgabe zahlt genau den Kartenlohn einmal.
6. Räumung: Fremdräumung vor und nach der Annahme, eigene Räumung zahlt.
7. Kopfgeld: fremder Kopf nimmt den Aushang ab; eigener Kopf zahlt einmal.
8. Abenteuer: Folge aus §4.
9. Jede Art hat Knöpfe mit Beschriftung und genau einen Annahmesatz.

Neu in `schlank/auftrag.test.mjs`: „1 Halt“ und „n Halte“.

| Lauf | Tests | bestanden | übersprungen | fehlgeschlagen | todo |
|---|---|---|---|---|---|
| Arbeitsordner, vorher | 802 | 770 | 0 | 0 | 32 |
| Arbeitsordner, nachher | 812 | 780 | 0 | 0 | 32 |
| Arbeitsordner, `A295=/nirgends` | 812 | 778 | 2 | 0 | 32 |

Dauer etwa 7,7 s [M]. Die Tests von `demo.test.mjs` laufen mit und ohne Checkout.

## 6 · Kopie (assemble.sh)

**Pfad `A295`.** `schlank/abenteuerplatz.mjs` liest den Checkout aus der Umgebungsvariable `A295`, sonst aus dem Arbeitspfad. `tools/welt295.mjs` ebenso, wenn kein Argument kommt. In der Kopie ersetzt `assemble.sh` den Arbeitspfad durch den Platzhalter `<A0-Checkout .295>`.

**Übersprungen statt fehlgeschlagen.** `schlank/abenteuerplatz.test.mjs` überspringt „Kein Doppelaushang …“ und „Rahmen: Minimalvertrag …“ ohne Atlas und nennt den Grund. Das Audit-Skript `module_merkmale.mjs` sucht der Test unter `verein/audit/` und unter `tools/`.

**Audit-Skript.** `verein/audit/module_merkmale.mjs` findet den Modulordner jetzt selbst (`--dir=`, sonst `../../proto/abenteuer/` oder `../abenteuer/` relativ zum Skript). Die Ausgabe ist mit `--json` und ohne Schalter byteweise gleich wie vorher [M].

**assemble.sh**, nur Abschnitt „# Prototyp“: `bilder_schlank.sh` in der Werkzeugliste; neue Zeile `cp "$S/verein/audit/module_merkmale.mjs" "$Z/prototyp/tools/"`.

**Probekopie** mit `Z=…/e9/z` (Kopie des Skripts, nicht das Doku-Repo): 202 Dateien, 14 MB; Schlussprüfung ohne Arbeitspfade [M].

| Kopie | Tests | bestanden | übersprungen | fehlgeschlagen | todo |
|---|---|---|---|---|---|
| ohne Checkout | 812 | 778 | 2 | 0 | 32 |
| mit `A295` auf .295 | 812 | 780 | 0 | 0 | 32 |

Die Seite lässt sich in der Kopie bauen: mit `A295` 500.357 Byte, ohne Checkout 455.149 Byte mit Hinweis „kein .295-Checkout“ [M]. Auch die Seite ohne Checkout besteht die Playwright-Prüfung aus §8 mit 0 Fehlern [M].

## 7 · Bilder

`proto/tools/bilder_schlank.sh <ziel>` nach dem Muster von `bilder.sh`. `schau.cjs` hat vier neue Aktionen (`wahl=id:wert`, `reiter=`, `abenteuer=`, `probe=`); die alten sind unverändert. Alle Bilder mit doppelter Pixeldichte, jedes angesehen.

| Datei | Titel | Was es zeigt |
|---|---|---|
| 01_startbrett_f_engine_ableitung.jpg | Startbrett Rang F mit Engine-Ableitung | Ashbridge, Tag 1, Saat 7, Stufe 1a: fünf Aushänge ohne Modellaufruf; rechts jedes Feld der Jagd mit Quelle in .295 |
| 02_erzaehlerstimme_n.jpg | Erzählerstimme N: eine Zeile je Aushang | N-Block 2.394 Z. gegen 4.242 Z. (READS + Gildenregel) und 13.403 Z. (Brettprompt); Regel = T1 + T3 |
| 03_stufe_1b_abenteueraushang.jpg | Stufe 1b: Abenteueraushang mit Engine-Ableitung | Glassmere: Modul Kristallbrut ersetzt einen neuen Jagdplatz; Ort, Schritte, Bühne, Lohn, ab Stufe 1b, was das Modell schreibt |
| 04_probe_erzaehlerbehauptung_abgelehnt.jpg | Ereignisprobe: Erzählerbehauptung abgelehnt, Abgabe zahlt einmal | die acht Zeilen aus §4 |
| 05_probe_fremdraeumung.jpg | Fremdräumung nimmt den Räumungsaushang ab | Scarp Hold, Ebene 1: abgenommen, Annahme und Erzählung danach abgelehnt; Annahmesatz zu Nr. 12; „2 Halte“ |
| 06_rang_e_radius.jpg | Rang E: Aushänge bis Ring R2 | Ashbridge Rang E, Kopfzeile „Rang E bis Ring R2“; „1 Halt“ |
| 07_k_stoerantwort_mechanik_unveraendert.jpg | K-Kreativaufruf: Müllantwort, Mechanik unverändert | 0 von 15 Textfeldern vom Modell, Mechanik unverändert ✓ |
| 08_was_entfaellt.jpg | Was entfällt gegenüber .295 | Vergleichstabelle heute gegen schlank; „entfällt (Planerregeln P1–P4)“ |

`sh proto/tools/bilder.sh bilder_final/ausbau` schreibt die 7 Bilder des Ausbau-Prototyps. **Befund:** Das Skript brach ab, weil „Die Laternenfünf“ seit dem Neubau von `Gildenbrett.html` in Blackgate an Tag 1 mit der Standardsaat nicht mehr hängt. Behoben mit `saat=7` in den drei betroffenen Zeilen; die Seite ist unverändert.

## 8 · Playwright-Prüfung

`e9/demo/pw_check.cjs` (Arbeitsordner, nicht mitkopiert) öffnet die fertige Seite in Chromium [M]:
- alle 48 Kombinationen Stufe × Rang × Wechsel × Halle, je an Tag 1, 8 und 30;
- jede Karte (504 Klicks, davon 54 Abenteuer), jeder Probeknopf der ersten Karte und jeder Abenteuerkarte (936), Zurücksetzen;
- alle fünf Reiter je Kombination (240), alle 6 Saaten, alle 30 Tage, alle 8 Störknöpfe in K und eine getippte kaputte Antwort.

Ergebnis: 0 Konsolenfehler, 0 Seitenfehler, 0 Anfragen außer `file://`, kein „undefined“, „NaN“ oder „null“ im Text. Jeder Störknopf endet mit „Mechanik unverändert ✓“. Dauer 79 s. Vorher beim Ansehen der Bilder gefunden und behoben: Der N-Reiter zeigte unter dem Erzählerblock ein „null“ (leeres Element wurde als Text eingefügt); die Prüfung auf „null“ im Text steht seitdem im Skript.

## 9 · Befehle

```bash
cd proto
node --test kern/*.test.mjs brett/*.test.mjs abenteuer/*.test.mjs tools/autopilot.test.mjs schlank/*.test.mjs
A295=/nirgends node --test schlank/*.test.mjs          # ohne Checkout: 2 Tests übersprungen
node tools/welt295.mjs                                  # liest A295 oder den Arbeitspfad
node tools/baue_schlank_html.mjs                        # schreibt proto/Schlankes-Brett.html
sh tools/bilder_schlank.sh ../bilder_final
sh tools/bilder.sh ../bilder_final/ausbau
node ../e9/demo/pw_check.cjs                            # Vollprüfung der Seite
```

## 10 · Grenzen und offene Punkte

- Die alten Bereiche in den Kapiteln 01, 03, 04, 05, 07 und in `_readmes/data.md` (§1) sind nicht geändert; das ist Sache der jeweiligen Autoren.
- Die Ereignisprobe zeigt die Regeln des Prototyps, nicht die des Produkts. Wo die Zuordnung eine Annahme ist, sagt die Seite das in einem Satz.
- Das Abenteuerbuch der Stufe 1b zahlt nicht in die Kasse und prüft keine Schritte; die Probe zeigt nur Annahme, Ablehnung der Erzählung und die einmalige Abgabe.
- Für Abenteuer gibt es keine eigene N-Zeile.
- Der Radius je Rang ist ein Datenparameter, für F und E heute gleich R2; das Bild 06 zeigt deshalb keinen größeren Radius für E.
- Die Probe nimmt für ein fremdes Tier die erste Population einer anderen Familie aus den Daten; ob das Tier in der Landschaft vorkommt, prüft sie nicht.

## 11 · Gegenprüfung

Unabhängige Prüfung desselben Stands, 15.12.2026. Produkt .295 (A0 `c7958ede`) nur gelesen, `git status` dort leer. Keine Modell- und keine Netzaufrufe. Doku-Repo und Haupt-README nicht geändert. Hilfsdateien liegen in `e9/gegen/` (nicht mitkopiert), Sicherungen der geänderten Dateien in `e9/gegen/vorher/`.

**Ergebnis in Kürze.** Die Aussagen aus §0–§10 halten. Gefunden und behoben: zwei falsche Ergebniszeilen der Ereignisprobe (§11.2), eine Zeilenzahl und ein Reitername in `_readmes/prototyp.md`, die Einheit „Byte“ statt „Zeichen“ in der Tabelle §3. Neu gefunden, nicht geändert: ein alter Bereich in `SYNTHESE.md` und ein doppelter Aushang im Ausbau-Bild 07.

### 11.1 Produktverweise

- **Vollständig gelesen** [Q]: alle 81 Fundstellen der Form `datei.js:zeile` bzw. `datei.json:zeile` in `schlank/*.mjs`, `tools/baue_schlank_html.mjs` und `tools/welt295.mjs`, dazu 14 Kurzverweise ohne Dateinamen (`:351-353`, `:374-378`, `:379, :392`, `:384-385`, `:386-389`, `:370, :393`, `:428-460`). Jede Angabe trifft den gemeinten Code. `commands.js` meint `src/v4/commands.js`; `src/commands.js` hat weniger als 1.007 Zeilen.
- **Teilbereich, nicht falsch:** `boardNeed runtime.js:848-857` (brett.mjs, Seite). Die Funktion endet in Zeile 861; der Bereich deckt die zitierte Stelle (852, 855–857). Ebenso `contractReady guild.js:901-922`. Nicht geändert.
- **Sichtbarer Text der Seite** [M]: Playwright hat über 126 Karten, alle fünf Reiter und die Proben 21 verschiedene Verweise eingesammelt. Dazu kommen aus dem Code die Siegelzeile (`sealRefusal living.js:847-859, :1028`) und `Bänder rules.json:545 / :538`. Alle stehen in der geprüften Liste. Die Quellen in `data/welt295.json` (`rules.json:50`, `:550`, `:736` u. a.) sind eingebettet, aber nicht sichtbar; sie stimmen ebenfalls [Q].
- **Liste „noch mit altem Bereich“ (§1)** ist zum Prüfzeitpunkt genau [M]. Sie lässt eine Stelle aus: `verein/SYNTHESE.md:20` nennt noch `huntWhyNot guild.js:368-401` (richtig 368-397). Die bindende Linie habe ich nicht geändert. Alte Bereiche stehen außerdem in den Arbeitsnotizen E1, E3, E4, E5, E6 und E8; das sind Zeitstände.

### 11.2 Ereignisprobe

- **Echter Kern** [M]: Der Builder bettet `kern.mjs`, `brett1b.mjs`, `abenteuerplatz.mjs` und `demo.mjs` wörtlich ein und schreibt nur `import`/`export` um. Ein Neubau ergibt dieselbe Datei Byte für Byte. Playwright hat 126 Aushänge (alle Hallen, F und E; 1b Tagesbrett Saat 7 Tag 1, 1b rollierend Saat 3 Tag 5, 1a Saat 7 Tag 1) mit adversarialen Folgen geklickt (1.169 Klicks). Jede Tabelle der Seite ist gleich der Ausgabe von `demo.probe` in Node.
- **Semantik** [M], in Node mit Folgen wie Kill vor der Annahme, Erzählung vor und nach der Annahme, Abgabe vor der Erfüllung, mehrfache Kills bei Anzahl 2, zweite Abgabe, Annahme nach der Erledigung: Die Erzählerbehauptung wird immer abgelehnt und ändert weder Gold noch Status noch Zählung. Die Abgabe zahlt genau einmal. Ein fremdes Tier zählt nicht. Bei erreichter Anzahl heißt es „zugeteilt, zählt aber nicht mehr“. Räumung und Kopfgeld verhalten sich wie in §4.
- **Zwei Anzeigefehler, behoben** in `schlank/demo.mjs`:
  1. Ein Kill nach der Abgabe zeigte „kein aktiver Vertrag (erst nach der Annahme)“, obwohl der Vertrag angenommen und erledigt war. Jetzt: „kein aktiver Vertrag (Status erledigt)“.
  2. Kopfgeld: Nimmt eine fremde Kompanie den Kopf nach der Annahme, stand im Ergebnis „keine Änderung“, obwohl sich der Stand auf „gilt ab Instanz 2“ änderte. Jetzt: „Kopf gelöst: Kompanie“ (eigener Kopf: „Kopf gelöst: er“).
  Beide Fälle prüfen neue Zusicherungen in den bestehenden Tests 4 und 7 von `schlank/demo.test.mjs`; die Testzahl bleibt 9. Die Seite ist neu gebaut (500.923 Byte).
- **Grenzen, nicht geändert:** „Neu laden“ faltet das Log nach einem JSON-Hin-und-Rück und vergleicht; das gelingt immer und zeigt Determinismus, nicht Swipe oder Edit (`wische`, `bearbeite` gibt es im Kern, die Probe bietet sie nicht an). Bei Abenteuern nennt die Zeile „Status: erledigt (Weg …)“ die Weg-ID, nicht den Namen. Wählt man nach einem Schalterwechsel einen Aushang mit derselben ID, bleiben die gedrückten Knöpfe stehen; die Tabelle wird auf dem neuen Log neu gerechnet und ist richtig.

### 11.3 Stufe 1b

- **Seite = Node** [M]: In 1.296 Zuständen (6 Hallen × F/E × 2 Wechsel × alle 6 Saaten der Seite × Tag 1, 2, 3, 4, 5, 8, 12, 19, 30) sind die Karten der Seite (Ort, Questlevel, Lohn), die Abenteuertitel und „davon n neu“ gleich dem Brett aus `planeBrett1b` und `falte1b` in Node.
- **Regeln aus brett1b.mjs** [M], über alle 4.320 Bretttage (6 Hallen × F/E × 2 Wechsel × 6 Saaten × 30 Tage): Der Startauftrag wird nie verdrängt (0). Nach jeder Verdrängung bleibt mindestens ein Kampf am Brett (0 Verstöße). Nie hängt mehr als ein Abenteuer je Halle. Ohne Verdrängung ist der 1a-Teil gleich `planeBrett`. Gründe: ersetzt 2.106, Platz belegt 1.125, kein neuer Jagdplatz 852, sonst kein Kampf 228, Platz belegt ohne Verdrängung 9.
- **Nachgemessen** [M]: ohne Atlasauszug weichen 6 von 6 Hallen ab; Halte über F und E bis R4: 476 / 136 / 40 / 30 / 26.
- **Beobachtung (Bild 03):** Die Kristallbrut hängt in Glassmere, obwohl ihre Verankerung „umzuhaengen (id, region)“ meldet. Der Planer sperrt nur den Status „ohne“. Die Karte sagt das offen. Ob ein Modul vor dem Umhängen in 1b aushängen darf, ist eine Entscheidung.

### 11.4 Benennung

P1–P4 (Planerregeln), T1, T2, T3, T5 (Mindesttexte), R0–R4 (Ringe) und R1–R31 (Ausbau-Kern) sind in `schlank/*.mjs`, im Builder, auf der Seite und in `_readmes/prototyp.md` einheitlich [Q]. „R1–R4“, „R1/R3“ und „R2“ stehen nur noch als ausdrücklicher Hinweis auf ältere Notizen. R19–R27 in eingebetteten Modultexten sind Kernregeln.

### 11.5 Bilder

Alle 15 Bilder angesehen. Jedes zeigt, was sein Titel sagt, und ist bei 2.880 Pixel Breite gut lesbar. Nach der Korrektur habe ich `bilder_schlank.sh` in einen Probeordner laufen lassen: alle 8 Aufrufe ohne Fehler; im Pixelvergleich weicht nur die Zeitangabe „planeBrett … ms“ im Kopf ab, Bild 06 ist gleich [M]. Die Bilder in `bilder_final/` bleiben gültig. Hinweise:
- 07: Über der Störantwort steht weiter „Antwort (handgeschrieben …)“; die Beschriftung meint die Ausgangsantwort.
- 06: zeigt den Datenradius R2, keinen größeren Radius für E (wie §10).
- Ausbau 07: „Das Siegelkästchen des Boten“ hängt zweimal (Black Tors, Quarrymen’s Hut). Das ist ein sichtbarer Fehler des Ausbau-Prototyps.

### 11.6 Tests und Kopie

| Lauf | Tests | bestanden | übersprungen | fehlgeschlagen | todo |
|---|---|---|---|---|---|
| Arbeitsordner, nach der Gegenprüfung | 812 | 780 | 0 | 0 | 32 |
| Arbeitsordner, `A295=/nirgends` | 812 | 778 | 2 | 0 | 32 |
| eigene Kopie `e9/z2`, ohne Checkout | 812 | 778 | 2 | 0 | 32 |
| eigene Kopie `e9/z2`, `A295` auf .295 | 812 | 780 | 0 | 0 | 32 |

Die Kopie entstand mit einer Kopie von `assemble.sh` (nur `Z` geändert): 203 Dateien (202 aus §6 plus diese Notiz), 14 MB, keine Arbeitspfade [M]. `assemble.sh` weicht von der Sicherung `e9/demo/vorher/assemble.sh` nur in den zwei genannten Zeilen ab [Q]. In der Kopie baut `baue_schlank_html.mjs` die Seite mit `A295` (500.887 Byte; einziger Unterschied zur kopierten Seite: das `<` des Platzhalters ist als `<` geschrieben) und ohne Checkout (455.679 Byte, mit Hinweis) [M]. `node tools/welt295.mjs <A0-Checkout .295> 4` ergibt in der Kopie dieselbe `welt295.json` Byte für Byte [M].

### 11.7 Playwright

Eigene Prüfung `e9/gegen/gegen_pw.cjs`: 1.296 Brettzustände, 126 Proben, 1.169 Probeklicks, alle Reiter: 0 Konsolenfehler, 0 Seitenfehler, 0 Anfragen außer `file://` [M]. Die Prüfung aus §8 (`e9/demo/pw_check.cjs`) auf der korrigierten Seite: 48 Kombinationen, 504 Karten, 936 Probeknöpfe, 240 Reiter, 8 Störknöpfe; 0 Fehler, 0 Anfragen, kein „undefined“, „NaN“ oder „null“ [M].

### 11.8 Dokumentation

- `_readmes/prototyp.md`: Befehle geprüft [M]. `statistik.mjs 20 F` läuft 12,5 s, `statistik1b.mjs --saaten 20 --beispiele` 53 s; die Kopie ohne Checkout meldet „Atlas FEHLT“; die Schalter von `statistik1b.mjs` und die Argumente von `welt295.mjs` gibt es. Korrigiert: `demo.mjs` hat jetzt 228 Zeilen; der Reiter heißt „Modell schreibt · N Erzähler“.
- Dieses Blatt: In §3 sind die Größen der Einbettung Zeichen der JSON-Zeichenkette, keine Byte (UTF-8: 199.965 Byte gesamt); korrigiert. Die Seitengröße nach der Gegenprüfung ist ergänzt. Übrige Zahlen aus §2–§8 sind nachgemessen und stimmen [M].

### 11.9 Offen

- `verein/SYNTHESE.md:20`: `guild.js:368-401` → 368-397 (Hauptautor).
- Alte Bereiche in den Kapiteln 01, 03, 04, 05, 07 und `_readmes/data.md` wie §1.
- Ausbau-Prototyp: doppelter Aushang in Rang E, Ashbridge (Bild `ausbau/07`).
- Entscheidung: Module mit Verankerung „umzuhaengen“ in Stufe 1b aushängen oder erst nach dem Umhängen.
- Die Probe zeigt Reload, nicht Swipe und Edit.
