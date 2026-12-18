# Abschlussbericht · Avereth .305 · OpenRouter-Naturtest 17.12.2026

**Rahmen:**
- Produkt: A0 `004374b8`, Engine `4.3.0-c.6.6.305`, `plan-c2.0-book`, Testarchitektur 2.0 (II-B-Runner, angepasst).
- Modell: `z-ai/glm-5.3-flash` über `wafer/us` mit Reasoning low für alle Rollen, ohne Fallback.
- Kosten: **1,2705 USD von 3,00 USD**.
- Einzelbelege stehen in [BEFUNDE.md](BEFUNDE.md); Archiv, Herkunft und Offline-Prüfung in [README.md](README.md).

## 1. Umfang

### Phase A – freies natürliches Spiel

| Klasse | Eingaben | HUD / Text | Kampagnen (Region · Ende) | Tod | Max. Stufe |
|---|---:|---|---|---:|---|
| Magier (Ivo) | 125 | 61 / 64 (49 % / 51 %) | ivo-a Glassmere · Klickfrist 4 s; ivo-b Glassmere · Klick hängt (P8); ivo-c Ashbridge · OOM; ivo-d2 Alderwatch · regulär | 0 | 4 |
| Krieger (Bero) | 121 | 68 / 53 (56 % / 44 %) | bero-a Alderwatch · Klickfrist 4 s; bero-b Alderwatch · OOM; bero-c2 Glassmere · Stillstand durch HUD-Sackgasse (P2) | 0 | 4 (6 durch P1) |
| Schurke (Tavi) | 127 | 77 / 50 (61 % / 39 %) | tavi-a Ashbridge · Klickfrist 4 s; tavi-b Glassmere · Stillstand (P2); tavi-c Alderwatch · **Tod**; tavi-d Ashbridge · ungültige Testspielerwahl; tavi-e Glassmere · Quote | 1 | 3 (6 durch P1) |
| **Summe** | **373** | **206 / 167 (55 % / 45 %)** | 12 Kampagnen, 9 Neustarts | 1 | |

### Phase B – kurze Zielsituationen, getrennt bewertet

| Situation | Eingaben (HUD/Text) | Ergebnis |
|---|---|---|
| B1 Handel | 20 (15/5) | weitgehend erreicht: Verkauf, Sammelkauf, Heiltrank, Goldkette 50→33 schlüssig; keine Dienstleistung gekauft |
| B2 Quest ohne Kampf | 20 (13/7) | erreicht: Gildenauftrag „Beseitigen“ +55 Gold; erzählter Nebenauftrag als Faden angelegt und aufgelöst (`B2-quest:30→61`) |
| B3 Reisen | 20 (5/15) | erreicht: 21 neue Orte, 7 Ortswechsel, 16 PULSE-Würfe, Fährangebot; keine Quest, Stufe 1 |
| B4 Gefährten | 20 (13/7) | erreicht: Einladung, gemeinsamer Kampf, Belohnung 15/15 korrekt geteilt |
| B5 / B5b Dungeon | 11 + 20 | nicht erreicht: B5 Klick hängt nach misslungener Flucht (13/80 HP); B5b endet vor dem Dungeon-Tor |
| B6 Fortsetzen nach Pause | 12 neu (7/5) | erreicht: 67 Schritte im frischen Browser strikt rekonstruiert, offener Auftrag abgeschlossen; Abschluss-Reload identisch |

**Insgesamt:** 123 neue Eingaben in Phase B, 0,228 USD.

**Abweichungen vom Auftrag:**
- Phase B lief ab 14:06 parallel zu Phase A. Das Budget für A war zu diesem Zeitpunkt per Hochrechnung gesichert.
- B5b ist eine technische Wiederholung des abgebrochenen B5, keine Fehlerforschung.
- Quotenstopps per SIGTERM (tavi-e) überspringen die Reload-Prüfung des Runners. Ab 15:43 steuerte ich die Quote deshalb über `maxInputs`.
- Runner-Korrekturen sind gesondert dokumentiert ([BETRIEBSNOTIZEN.md](BETRIEBSNOTIZEN.md) Punkte 1–10, `werkzeuge/adapter.patch`).
- Keine Produktänderung.

## 2. Absichtserkennung im Freitext

### Sofortige Erkennung

Grundlage: alle 209 Freitexte ([auswertung/intent.json](auswertung/intent.json)).

| Ergebnis | Anzahl | Anteil |
|---|---:|---:|
| Befehle gebucht bzw. Kampf oder Gruppe ausgelöst | 114 | 55 % |
| Kein Befehl (Gespräch, Beobachtung) | 54 | 26 % |
| Befehle teilweise verworfen (P4) | 16 | 8 % |
| Befehle vollständig verworfen (P4) | 18 | 9 % |
| Planner gescheitert (M2) | 4 | 2 % |
| Rückfrage / Widerspruch HUD–Text / ungültiges Ziel | je 1 | – |

- **Gebuchte Befehle:** In einer Stichprobe von 30 waren 28 korrekt, einer falsch (`tavi-a:121`), einer fraglich.
- **Fälle ohne Befehl:** 54 Fälle durchgesehen. Fast alle waren reine Gespräche oder Beobachtungen; nachweislich verloren ging ein `attempt` (P9).

**Schätzung:** etwa 76 % sauber erkannt, 8 % teilweise, 16 % verfehlt. Hauptursache der Verfehlungen ist der Guard gegen Handlungen in der dritten Person (P4). Testspieler schreiben oft „He/She …“.

### Folgeabsicht über mehrere Züge

Einzelurteile, 9 Ketten:

**Gelungen (5):**
- Rückfrage, dann Fähigkeit nachgereicht (`B1-handel:40→44`)
- Zahlungskarten nach Zahlungsabsicht im Text (`ivo-a:7→10`, `bero-a:13→16`, `tavi-a:22→25`)
- Gruppe von der Einladung bis zur Teilung (`B4-gefaehrten:56→70`)
- Fortsetzung nach Pause (`B6`)
- Doppelabgabe korrekt gesperrt (`B2-quest:27`)

**Misslungen (4):**
- Nachzahlung wird zum Vollkauf (`tavi-a:30`)
- Zweiter Kauf gegen die Erzählung (`tavi-a:121`)
- Reise verworfen, dann Übergriff der Erzählung (`bero-a:26`)
- Belohnung des Jungen nicht gebucht (`B6:94`)

## 3. Mechaniken

**Gedeckt:**
- alle drei Klassen und drei Startregionen
- Gilde: Registrierung, Brett, 30 angenommene, 15 abgeschlossene und 2 gescheiterte Aufträge
- Auftragsarten: Kill, Beseitigen, Lebendfang, Begleit- und Bringauftrag, Vertreibung
- Handel: HUD-Kauf, Freitext-Sammelkauf, Verkauf, Karten
- Gruppe mit Belohnungsteilung
- Kampfstimmen A, B, C; Hinterhalt; Flucht (1 gelungen, 2 gescheitert); Tod
- Atlas- und Freitextreisen, PULSE
- Weltgedächtnis, Stufenaufstieg, Rast
- Speichern und Neuladen; Fortsetzen nach Pause

**Nicht gedeckt:**
- abgeschlossene Dungeonebene und geordneter Rückzug aus einem Dungeon
- Schmieden (`forge` 0 Aufrufe), Reparatur, Händlerverkauf außerhalb der Gilde
- Swipe/„Erneut übernehmen“ (angeboten, aber nie genutzt)
- Entlassen von Gefährten

Details in [TESTABDECKUNG.md](TESTABDECKUNG.md).

## 4. Priorisierte Fehler

| Prio | Befund | Kategorie |
|---|---|---|
| 1 | **P1 Belohnungsausreißer „Spill House“:** Novice-Auftrag mit 475 Gold und 1.800 XP, Stufe 1 → 6 in einem Zug (`bero-c2:32`, `tavi-e:62`) | Produkt |
| 2 | **P2 Sackgasse im Kampf-HUD beim Nahkampfeinstieg gegen „Außenstehend“-Gegner:** Es fehlt die Bewegungsoption, Freitext ist gesperrt; zwei Abbrüche (`tavi-b:98–113`, `bero-c2:80–102`, `B1-handel:25–34`) | Produkt (UX) |
| 3 | **P3 Handel:** Doppelbuchung, falsche Zeilenzuordnung, Abbuchung ohne Karte gegen die Erzählung (`tavi-a:30, 117, 121`) | Produkt / Modell |
| 4 | **P5 Zeitfelder lokaler Kampfrunden im Revisionsstempel:** Wiederaufnahme und Offline-Replay nach Kampf unmöglich (`wiederaufnahmen/*`) | Produkt |
| 5 | **P4 Handlungen in der dritten Person verworfen:** 34 von 209 Freitexten betroffen (`bero-a:26`, `ivo-b:107`) | Produkt (Planner-Guard) |
| 6 | **M1 Reasoning-Volumen bei „low“ etwa 8–11× höher als am 16.12.:** Extractor 26 % `length`, 24 Züge `extract.failed` | Provider/Modell |
| 7 | **P6 Geldgabe einer Nebenfigur nicht gebucht** (`B6:94`); **P7 erzählter Preis ≠ Engine-Preis** (`B1-handel:64/69`) | Produkt / Erzählung |
| 8 | **P8 Klick hängt im Kampf- bzw. Inventar-Overlay** (`ivo-b:188`, `B5:34`); **P11 Renderer über 2 GB** in langen Sitzungen | unklar (Runner/Produkt) |

## 5. Handel und adaptiver Kampf

**Handel:**
- Die Buchhaltung ist robust. Die Goldkette ist in 19 von 19 Aufnahmen lückenlos.
- Empfänger und Anteile stimmen: Begleiterin 15, Gilde 20, Zoll an Zöllnerin.
- Preisschild und Karte verhindern Fehlzahlungen bei HUD-Käufen.
- Schwach sind Folgezüge im Freitext rund um bereits bezahlte Angebote (P3). Erzählpreise weichen vom gebuchten Preis ab (P7).
- Verkauf ist kaum genutzt worden: Beute sammelt sich an, verkauft wurde nur ein Gel.

**Adaptiver Kampf** (69 Runden mit Eingabe, [auswertung/combat-voices.json](auswertung/combat-voices.json)):

| Stimme | Runden | Modellaufrufe | Tokens (Median) | Gesamtdauer je Runde (Median / p90) | Kosten |
|---|---:|---:|---:|---|---:|
| A mechanisch | 35 (51 %) | 0 | 0 | 16,5 s / 26,7 s | 0 |
| B Kurzkommentar | 26 (38 %) | 26 (Kommentar 2,0 s) | 528 | 14,5 s / 27,4 s | 0,0012 USD |
| C voll erzählt | 8 (12 %) | 22 (2,75 je Runde) | 41.092 | 31,3 s / 64,3 s | 0,0147 USD |

- Der Direktor spart gegenüber durchgehend erzählten Runden knapp 90 % der Kampf-Tokens (0,31 M statt rechnerisch etwa 2,6 M).
- Die Dauer von A und B (ca. 15 s) entfällt fast ganz auf Bühne und Runner, nicht auf das Modell.
- Kommentare decken sich mit der Mechanik. 1 Kommentar war leer, 3 endeten mit `length`; dann wurde mechanisch angezeigt.
- Schwäche: der Kampfeinstieg (P2) und der Hänger nach einem Hinterhalt (P8).

## 6. Charakterentwicklung, Schwierigkeit, Spielgefühl

- **Fortschritt:** Ohne Ausreißer stehen die Figuren nach 16–65 Eingaben auf Stufe 2–4 mit 40–62 Gold. Die Stat-Punkte wurden verteilt. Der Spill-House-Auftrag (P1) hebt diese Kurve in einem Zug aus.
- **Schwierigkeit:**
  - Schleime und Krähen sind solo gut machbar.
  - Katakomben L1 (Novice, 180 Gold) sind für eine einzelne Figur auf Stufe 1 tödlich: 1 Tod und 1 Beinahe-Tod mit misslungener Flucht (`tavi-c`, `B5`).
  - Der Aushang warnt nicht, und „Novice“ suggeriert, dass der Auftrag passt.
- **Spielgefühl:**
  - Die Erzählung ist dicht und reagiert gut auf Rollenspiel. Testspieler führen lange Gespräche, und Nebenfäden aus PULSE entstehen natürlich.
  - Reibung entsteht durch die Wartezeit: Freitextzug im Median 44 s, p90 93 s; erzählter HUD-Zug 30 s.
  - Weitere Reibung: der Kampfeinstieg (P2) und ein namenloser Gefährte.

## 7. Leistung, Tokens, Kosten je Rolle

| Rolle | Aufrufe | Prompt-Tokens | Ausgabe (davon Reasoning) | Median-Dauer | USD |
|---|---:|---:|---|---:|---:|
| Testspieler | 2.530 | 7,52 M | 0,63 M (0,48 M) | 2,6 s | 0,431 |
| Extractor | 417 | 4,50 M | 1,05 M (0,97 M) | 14,3 s | 0,378 |
| Narrator | 361 | 4,91 M | 0,45 M (0,30 M) | 8,6 s | 0,288 |
| Planner | 256 | 3,64 M | 0,12 M (0,11 M) | 2,8 s | 0,173 |
| Kampfkommentar | 28 | 0,01 M | 0,004 M | 2,0 s | 0,001 |
| Gruppe | 2 | – | – | 1,4 s | 0,0001 |
| **Summe** | **3.594** | | | | **1,2705** |

**Nach Phase:** Vorläufe 0,190 USD · Phase A 0,852 USD · Phase B 0,228 USD.

**Kostennachweis:** Ledger = Summe der 3.593 OpenRouter-Belege = Zuwachs der Schlüsselnutzung = 1,270542 USD. Alle Generationen kamen von Wafer.

**Produktkosten ohne Testspieler:** 0,84 USD insgesamt (inkl. Vorläufe), in der Größenordnung von 0,15 Cent je Eingabe. Der Extractor ist mit 45 % der größte Posten; sein Ausgabebudget geht zu 92 % in Reasoning (M1).

## 8. Runner- und Providerprobleme

**Runner:**
- Klickfrist 4 s (3 Abbrüche, danach 30 s)
- Stillstandsregel (2 Abbrüche, verursacht durch P2)
- ungültige Testspielerwahl (1)
- Todesbildschirm nicht als Ende erkannt
- Portkollision (0 USD)
- OOM bei vier parallelen Sitzungen (2)
- Wiederaufnahme nach Kampf unmöglich (P5)

Alle Unterbrechungen sind dokumentiert. Keine Aktion wurde doppelt gebucht, offene Reservierungen wurden vor jedem Neustart geprüft.

**Provider:**
- 1× `finish=error` (0 USD), sonst keine Fehler, kein Fallback.
- Das auffällige Reasoning-Volumen (M1) ist auf Anbieter- oder Modellseite zu verorten; Einstellungen nachweislich identisch, ein kontrollierter Neuversand wurde nicht ausgeführt.

## 9. Replay-Empfehlungen

1. **B6-fortsetzen:** vollständig engine-replaybar, Endzustand identisch, kampffrei, Fortsetzung über eine Pause. Beste Offline-Basis.
2. **B4-gefaehrten:** Gruppe und Teilung.
3. **B1-handel:** Handelsfluss.

Beide sind `verify`-fest; engine-replaybar erst nach einer Behebung von P5.

**Als Fehlerbelege (unvollständig, lesbar):**
- `tavi-a` (P3)
- `bero-c2` (P1, P2)
- `tavi-b` (P2)

Keine automatische Referenzabnahme.

## 10. Nutzerentscheidungen nach dem GPT-Gegenreview (18.12.2026)

Grundlage: [GPT_GEGENREVIEW.md](GPT_GEGENREVIEW.md). Die Befunde und Zahlen in Abschnitt 1–9 bleiben unverändert.

| Punkt | Entscheidung der Nutzerin / des Nutzers | Stand |
|---|---|---|
| G1 Questbelohnungen (P1) | Vergütung nach tatsächlicher Schwierigkeit, Gefahr und Aufwand. Lieferungen und Begleitungen durch gefährliche Gebiete bringen mehr, aber nicht automatisch so viel wie entsprechende Kampfaufträge. Questarchitektur beibehalten. | korrigiert auf dem Korrekturbranch |
| G2 Kampfeinstieg (P2) | Vollständig mechanische Annäherung und Angriffsvorbereitung über das HUD. | korrigiert, Browsercheck bestanden |
| G3 Handel (P3/P7) | **Abweichend von der GPT-Empfehlung:** vorläufig keine weitere Umstrukturierung. Der Handel ist bereits überwiegend mechanisch; zuerst beobachten, wie zuverlässig er bei realistischer, hauptsächlich UI-basierter Bedienung funktioniert. | keine Änderung; Schwerpunkt im nächsten Naturtest |
| G4 Revisionsstempel (P5) | Zeitabhängige Diagnosedaten von der spielmechanischen Revision trennen. | korrigiert |
| G5, G6 (P4, P6, P8–P11, M1) | Nur bei klarer, kleiner Korrekturmöglichkeit. | geprüft, keine Codeänderung: P4 über Spielstil und einen gezielten Drittpersonfall beobachten; P6 hängt an G3; P9 dokumentiert; P8 und M1 beobachten; P11 höchstens ein bis zwei Browser parallel |
| Ausgeschlossen | Keine neue Architekturforschung, keine zusätzliche Dungeonwarnung, keine pauschale Veränderung der Kampfschwierigkeit. | eingehalten |
| Nächster Naturtest | Claude übernimmt selbst die Rolle des Testspielers; OpenRouter nur für die regulären Modellrollen der Engine. Überwiegend UI-Bedienung, kurze natürliche Ich-Sätze, keine künstliche Provokation. GLM-5.3-Flash, Reasoning low, Budget 3 USD. | Durchführungsplan zur Freigabe vorgelegt; bezahlter Test nicht gestartet |

**Korrekturen:**
- Branch `claude/a0-307-korrektur-g1-g2-g4` auf A0 .307 (`ddcf289b`).
- Produktstand `400ebc58`, Doku `f7a32658`.
- Einzelheiten, Tests und Wirkung: `avereth-engine/docs/KORREKTUR_307_G1_G2_G4.md`. Kurzfassung:
  - **G1:** Kampffreie Feldaufträge (Rettung, Begleitung, Weg öffnen, Signal unterbrechen) sowie Bergen und Erreichen rechnen mit einer Auftragsstufe aus halber Ortsgefahr plus Entfernungsring, statt mit der Stufe des stärksten Tiers am Ort. Spill House: 135 Gold / 600 XP statt 475 / 1800; Kampfaufträge am selben Ort bleiben bei 475 Gold.
  - **G2:** Vor dem Kampf bietet das HUD auch bei außenstehenden Zielen „Bewegung“. Ein zu weiter Nahkampfangriff führt zu „Näher gehen + Angriff“ bzw. „Näher gehen (Angriff erst danach)“; die Engine bucht ehrlich nur die Annäherung, wenn der Angriff noch nicht reicht.
  - **G4:** Zeit- und Abrechnungsfelder lokaler Kampfrunden und Gruppenaufrufe zählen nicht mehr zum Revisionsstempel. Ein HUD-Zug nach Wiederaufnahme wird nicht mehr wegen „Welt geändert“ abgelehnt.
- Prüfung:
  - gezielte Tests je Mechanik (Rot auf der Basis, Grün mit Korrektur);
  - ein Browsercheck in der Sandbox;
  - einmal `npm run test:quick`, OK mit 2 registrierten Altfehlern. Ein vorheriger Lauf war am fehlenden Schemaeintrag gescheitert.
- Nicht in A0 übernommen; die Übernahme entscheidet die Nutzerin / der Nutzer.
- Archivierte Aufnahmen dieses Runs wurden nicht neu abgespielt.
