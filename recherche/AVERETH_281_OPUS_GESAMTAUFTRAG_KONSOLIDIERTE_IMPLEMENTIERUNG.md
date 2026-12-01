# Avereth .281 – konsolidierter Implementierungsauftrag für Opus 5.5 (Gesamtauftrag in Etappen)

**01.12.2026 · Ausgangsprodukt [`502b4c76`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/502b4c76bee727a15cb31fbcdfd9a6b65378ef40) (4.3.0-c.6.6.280), Kopf von `experiment/211-openrouter-helper-single-runner` · Dokumentationsbasis `main` [`468aa3e8`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/468aa3e8ad60ed23e6b63a8e00c7f372167ad611).**

**Status: vorbereiteter Auftrag.** Er wird erst wirksam, wenn der Nutzer ihn an Opus übergibt. Dieses Dokument ändert weder Produkt noch Kanon noch Register, trifft keine Designentscheidung und gibt weder Budget noch einen persönlichen Test frei. Am Produkt wurde für dieses Dokument nichts implementiert.

Grundlagen: [Abnahme .280](AVERETH_280_TECHNISCHE_RESTKORREKTUREN_ABNAHME_UND_INSTALLATION.md) · [GPT-Diffreview .280](AVERETH_280_GPT_DIFFREVIEW.md) · Fable-Reviews [Code .276–.279](AVERETH_279_FABLE_CODE_REVIEW.md), [Dungeons/Quests](AVERETH_FABLE_REVIEW_DUNGEONS_QUESTS_EREIGNISARCHITEKTUR.md), [Wirtschaft/Gegenstände/Progression](AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md) · Fachpläne [B](AVERETH_FACHPLAN_B_WELT_UND_PULSE.md), [C](AVERETH_FACHPLAN_C_NPC_UND_BEZIEHUNGEN.md), [D](AVERETH_FACHPLAN_D_ABENTEUER_UND_QUESTARCHITEKTUR.md), [E](AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT.md), [F](AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md), [G](AVERETH_FACHPLAN_G_SPIELVIELFALT_UND_WELTANKER.md), [I](AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md) mit ihren Ergänzungen vom 01.12.2026 · [Register](../ideenregister/REGISTER.md) (ENT-305–368).

**Modelleinstellungen für die Übergabe:** Opus 5.5 · Extra hoch · Ultracode aus · Schnellmodus aus · neue Sitzung mit Schreibzugriff auf den Entwicklungsbranch und `main`. Die beiden Gegenreviewrunden laufen über unabhängige Subagenten mit frischem Kontext, ohne Workflow-Orchestrierung.

---

## 1. Auswahl und Reihenfolge

Drei Tatsachen bestimmen die Reihenfolge:

1. **Seit .277 gab es keinen natürlichen Test.** B Paket 1, C-0 (.278) und die Korrekturen aus .279/.280 sind nur technisch abgenommen. Vor neuem Inhalt stehen deshalb die bestätigten Strukturfehler (ENT-318).
2. **Die Fachpläne ordnen sich selbst.** F5a steht vor B Paket 2 und C-1 ff., F5b vor D1a und dem Ankerkern (Fachplan F §10.2). Der Etagenlebenszyklus steht vor D1a, E2 und G-M6 (ENT-348). Das gemeinsame Ausrüstungsprofil steht vor E1 und G §5 (ENT-364).
3. **Gemeinsame Codepfade werden einmal angefasst.** Die autoritative Reiseetappe trägt GPT-280-01/02 und die Wegreihenfolge im Dungeon. Die eine Buchungsgrenze des Handels trägt Zeilenstatus, Mengen, Preisgrenze und Begleiterhandel. Der eine Hinweisplatz trägt B und C. Der eine Ankerbestand trägt D und G.

| Etappe | Inhalt | Hängt ab von | Warum an dieser Stelle |
|---|---|---|---|
| 0 | Übernahme, Reproduktion am festen Commit, Kontext-Basismessung (F-M0, Offline-Teil) | – | Nur bestätigte Befunde werden gebaut; ohne Vorher-Messung ist F5 nicht abnehmbar |
| 1 | Integritätsbasis: F0, F4a, Revisionsgegenprobe T6 | 0 | Die Invarianten prüfen jede folgende Etappe in unter 5 s mit; das ersetzt wiederholte Vollserien |
| 2 | Reise: eine autoritative Etappe (GPT-280-01/02, W7) | 1 | Grundlage der Wegreihenfolge im Dungeon |
| 3 | Dungeon-Lebenszyklus und stabile Räumungsaufträge (ENT-344–350) | 2 | Voraussetzung für D1a und für jeden späteren Dungeoninhalt |
| 4 | Evidenz, Party, Kampfauswahl (GPT-280-03–07, typisierte Wache/Unterstand) | 1 | Unabhängig; schließt die Autoritätslücken des .280-Reviews |
| 5 | Handel, Besitz, Benutzen (ENT-354/355, 358–363, 365) | 1 | Geld- und Besitzfehler gegen den Spielerwillen; eine Buchungsgrenze |
| 6 | Ausrüstungsprofil und E1 (ENT-364, ENT-169/170) | 5 | Ein Profilpfad statt sechs Kopien, dann erst E-Erstausrüstung und Räumungsreferenz |
| 7 | Lernen und Attributverteilung (ENT-356/357) | 5 | Bestandsfehler im Lernpfad; Voraussetzung späterer Taten und Meister |
| 8 | F5a Kontextarchitektur des Erzählerblocks | 0, 1, 3, 5 | Pflichtfelder vor dem Budget, bevor B, C, D und G neue Zeilen bringen |
| 9 | F5b Personen-/Gegenstandsauflösung und gestufte P/X-Verzeichnisse | 8 | Vor Ankern und Verträgen v2; behebt die doppelte Person bei Rückkehr |
| – | **Gegenreview 1** über die Etappen 1–9, Korrekturen | 9 | Fundament prüfen, bevor Gameplay darauf aufsetzt |
| 10 | B Paket 2: lebendigere Ereignisse und gemeinsamer Hinweisplatz | 8 | Erste Nutzer der Kontextarchitektur |
| 11 | C-1, C-2, C-3 (3.1–3.3): soziale Schicht, Absichten, Begleiter | 8, 10 | Nutzt den Hinweisplatz aus B; C-2 schließt F12 (Treffpunkt) |
| 12 | Ankerkern G-M0 und D1a (Vertrag v2, Aufsuchen und Bergung), I-P0 | 3, 6, 9 | Größte Gameplay-Erweiterung; Board-Prompt ändert sich genau einmal |
| 13 | Siedlungseigenart (G-K2/I-P3, Startstädte zuerst) | 8 | Klein, unabhängig, bestätigte Inhalte |
| – | **Gegenreview 2** über die Etappen 10–13 und den Querschnitt, Korrekturen | 13 | Wechselwirkungen aller Etappen |
| 14 | Abschluss: Version, Node-Suite, Replay-Abnahmeliste, neue Kampagne im Host, Dokumentation | alle | Einmalige Gesamtprüfung am finalen Stand |

**Saubere Schnittpunkte.** Nach Etappe 7 liegt ein reiner Stabilisierungsstand vor, nach Etappe 9 zusätzlich die Kontextarchitektur. Jede Etappe ist ein eigener gepushter Commit. Der Nutzer kann den Auftrag an beiden Punkten beenden und den Rest später beauftragen.

**Rückfallschalter.** Die beiden in Fachplan F vorgesehenen Schalter bleiben erhalten (Standard an): Kontextplan v2 (F5a) und Verzeichniskappen (F5b). Der Auftrag verlangt zusätzlich zwei rein technische Schalter ohne Spielregelwirkung: Boardprofil mit variablem Platz (D1a) und Hinweisplatz (B 2F). Die lange Testserie kann damit eine Ursache eingrenzen, ohne einen neuen Build abzuwarten.

## 2. Zurückgestellt

| Paket | Grund | Frühestens |
|---|---|---|
| F12-1/2/3 (Speicherform, Speichervorgänge, Revisionsdienst), F6 | ENT-319/327: Priorität erst nach tatsächlicher Hostmessung. Der Nutzen beginnt ab rund 1.000 Nachrichten; der längste natürliche Lauf hat 126. Der Speicherpfad bleibt für die Testserie unverändert | nach Hostmessung aus der Testserie |
| F3A Extractor-Kürzung mit A/B | braucht bezahlte Provideraufrufe (ENT-326/342); die Parserrobustheit F3-0 ist in Etappe 1 | gesonderte Budgetfreigabe |
| E2 Etagenstruktur, obere F-Dungeons (I-P7), Gründungsmerkmal (G-M6) | Spannen sind experimentelle Ausgangswerte, die Dungeonkandidaten ausdrücklich „keine Freigabe“; die Abnahme verlangt eine Kalibrierung am echten Slotpfad (ENT-194), also eine Simulationsreihe. Voraussetzung ist der bewährte Lebenszyklus aus Etappe 3 | **empfohlener nächster Auftrag** nach natürlicher Bewährung von Etappe 3 |
| D1b, D2a, D2b, D3 | Fachplan D §14: erst nach natürlicher Bewährung von D1a | nach der Testserie |
| E4 Taten, E5 Wirtschaftsrahmen, E7 | E4 hängt an D2b (O-B1 offen), E5 an natürlicher E-Wirtschaft, E7 an natürlicher C-/E-Erfahrung | natürliche Belege |
| G-K1 Unikatmerkmal, G-M1 bis G-M5, G-L1 bis G-L7 | G-K1 hat ohne G-M1/M4/M6 keine Quelle im Spiel (der Profilpfad wird in Etappe 6 vorbereitet). Fundstätten, Meister, Anfertigung und Händler brauchen ausgeschriebene Inhalte, D1b oder E5-Werte | nach D1a-Bewährung |
| B 3A bis 3C | 3A „nach natürlichen Läufen mit B2“, 3B „erst bei natürlichem Bedarf“, 3C mit G | nach der Testserie |
| C-3 Schritt 3.4, C-4 | 3.4 ohne Entscheidung; C-4 nur bei belegtem Bedarf (ENT-141) | Nutzerentscheidung |
| I-P1/I-P2 Lore und Narratorführung, Wochentag, I-P8a Board-Schutz, Namenspools (ENT-277) | Kulturkarten, Teilkulturen, fünf von sechs Vertragsregeln und die Namenspools sind Entwürfe oder nicht ausgeschrieben. Sinnvoll als ein Lorebook-Paket, nachdem der Nutzer die Texte bestätigt hat | Textbestätigung |
| I-P4/I-P5 Regionen und Wegnetz | Regionsdaten nur für eine von sechs Regionen ausgeschrieben, Spannen sind Planungswerte. Der Eingriff trifft den Reisekern unmittelbar nach dessen Korrektur | nach natürlicher Bewährung der Reise |
| I-P6, I-P8b, I-P9, I-P10 | Voraussetzungen fehlen (G-M1, natürlicher Bedarf, D3) | später |
| Gemeinsame Kampfgeometrie (ENT-307), Sprint/Bindung/Abfangen (User22 U2/U3) | offene Nutzerentscheidungen | Nutzerentscheidung |
| Ränge D und höher, Forschung J, D-Tabelle (PROG-13) | nicht freigegeben | gesonderte Freigabe |
| Reine Bedienreste (Fable U2–U6, W13, B14-Stapelanzeige, I6) | Komfort ohne Fehlerwirkung; nur dort, wo eine Etappe die Stelle ohnehin anfasst | bei Gelegenheit |

## 3. Hinweise zur Entscheidungslage

1. **Bündelung gegenüber früherer Reihenfolge.** ENT-319 (F-P1) sah F-M0, F0, F4a und F5 nach der natürlichen Abnahme von .280 vor. Der GPT-Diffreview .280 §4 empfahl, E1, Lernpaket, F5 und D nicht automatisch in den Restauftrag zu ziehen. Der jetzige Nutzerauftrag verlangt ausdrücklich einen umfangreichen Stand vor der Testserie. Dieser Auftrag folgt dem und sichert es über Reihenfolge, Schnittpunkte, Schalter und zwei Reviewtore ab. Wer die frühere Reihenfolge behalten will, beendet nach Etappe 7.
2. **Ausgangswerte, die der Auftrag verwendet.** Keiner davon ist neu.
   - Ausdrücklich bestätigt: Qualitätsgewichte 10/60/25/5/0 der E-Erstausrüstung (ENT-170), Questreferenz W3-a aus der unteren Bossgrenze (ENT-169), Teilabrechnung T1 mit 50 % (ENT-120), flexibles Kontextbudget 1.400 als Standard mit 2.400 nur als Messvergleich (ENT-322).
   - In bestätigten Paketen als Orientierung oder Vorschlag gekennzeichnet: die Lohnorientierung R-A für Aufsuchen und Bergung als Leitlinie des Brettgenerators (Fachplan D §5.4, Fachplan E Teil D §D2), die Richtkappen der Verzeichnisse (Fachplan F §3.3) und die Zahlenwerte ±40 der Kampfhaltung (Fachplan C §4.1). Der Auftrag verwendet die ersten beiden als gekennzeichnete, kalibrierbare Startwerte und führt ±40 nur ein, wenn der Wert mechanisch nichts unterscheidet. Wer das im Testbuild nicht möchte, streicht den jeweiligen Satz vor der Übergabe.
3. **Offene Punkte entscheidet Opus nicht.** Wo ein Paket einen unentschiedenen Punkt berührt, baut Opus den bestätigten Teil und meldet den Rest als Entscheidungsbedarf.

---

## 4. Kopierbarer Gesamtauftrag

```text
AUFTRAG: Avereth .281 – konsolidierte Stabilisierung, Kontextarchitektur, erste Gameplay-Erweiterungen

Repository: https://github.com/Mango1331/Claude-AI-RPG-Game
Entwicklungsbranch: experiment/211-openrouter-helper-single-runner
Ausgangsprodukt: 502b4c76bee727a15cb31fbcdfd9a6b65378ef40 (4.3.0-c.6.6.280)
Zielbuild: 4.3.0-c.6.6.281, ein Build für den Gesamtauftrag
Auftragsdokument mit Begründung und Zurückstellungen (auf main):
recherche/AVERETH_281_OPUS_GESAMTAUFTRAG_KONSOLIDIERTE_IMPLEMENTIERUNG.md

Implementiere den Auftrag in aufeinander aufbauenden Etappen. Schwerpunkt ist tiefgehende, saubere
Produktimplementierung, nicht Testarbeit. Jede abgeschlossene Etappe wird committet und gepusht.

=== A. RAHMEN (gilt für jede Etappe) ===

A1 Stand und Sicherung
- Vor Beginn Remote-HEADs prüfen. Der Entwicklungsbranch muss auf 502b4c76 stehen, sonst anhalten.
- Je Etappe ein Commit ".281 Etappe N: <Inhalt>", sofort pushen, Remote-HEAD verifizieren. Kein
  Force-Push, kein neuer Remote-Branch. main erhält nur die Dokumentation aus Etappe 14.
- Mit jedem Etappencommit avereth-engine/docs/BUILD_281_ETAPPEN.md fortschreiben: Umfang,
  bestätigte und nicht bestätigte Befunde, neue Tests, Entscheidungsbedarf. Nach einem
  Sitzungswechsel dort und an den Commits die erste offene Etappe bestimmen.
- Versionskennungen der Modellverträge (extract-, delta-, cmd-, board-, plan-) je höchstens einmal
  anheben. Der Narratorvertrag ändert sich inhaltlich genau einmal (Etappe 11). Engineversion und
  Vertragsrevision setzt erst Etappe 14.

A2 Grenzen
- Keine neuen Designentscheidungen. Verbindlich sind 02_DESIGN_KANON.md und die Nutzerentscheidungen
  im Register (ENT-…). Ihr dort stehender Text gilt vollständig, auch wo dieser Auftrag nur die
  Kennung nennt. Berührt eine Etappe einen unentschiedenen Punkt: den bestätigten Teil bauen, den
  Rest als Entscheidungsbedarf protokollieren. Empfehlungen aus Reviews und Fachplänen sind keine
  Entscheidungen.
- Keine Ränge D und höher. Keine Balanceänderung (XP, Preise, Kampfwerte, PULSE-Chance, Resetdauer,
  Lohnrichtwerte) außer den hier genannten bestätigten Werten.
- Keine zusätzlichen regulären Modellaufrufe, keine neuen Pflichtzüge, keine neue Wortliste über
  Prosa. Stattdessen typisierte Meldung mit konkreter Quelle und deterministische Prüfung von
  Identität, Autorität, Legalität und Chronologie (ENT-309, ENT-314).
- Keine Providerrequests. Hostprüfungen nur in der isolierten Sandbox mit Mock-Provider (zuerst
  npm run smoke:st:check). Nie persönliche Daten oder Profile.
- Kanon §0: keine Save-Migration. Eine neu begonnene Kampagne muss starten, speichern, laden,
  fortsetzen und Edit, Swipe und Regenerate überstehen.
- Speicherform, Speichervorgänge und Revisionsdienst bleiben unverändert (F12 und F6 sind
  zurückgestellt). Kein allgemeiner Umbau von world.js.
- Altpfade nur im angefassten Modul entfernen, wenn sie eindeutig tot sind und kein gültiger
  Mechaniktest sie braucht. Delivery/Escort und gemeinsame Mechanismen bleiben (ENT-80, ENT-128).
- Bestehende gute Pfade erhalten (ENT-316): eine Buchungsgrenze je Kauf und Verkauf, ein Abgabetor,
  deterministische Ziehungen, abgeleitete Rechte, Profil-Schnappschuss am Objekt.

A3 Prüfaufwand
- Je bestätigtem Befund ein Test, der auf 502b4c76 rot und am Kandidaten grün ist. Vorhandene
  Proben wiederverwenden: recherche/AVERETH_279_FABLE_CODE_REVIEW/,
  recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION/, recherche/abnahme_280/.
  Die Dungeonproben P1–P6 sind im Dungeonreview beschrieben; Nachbau über tests/v4/patch8_lib.js.
- Was sich auf 502b4c76 nicht reproduzieren lässt, wird nicht gebaut, sondern als "nicht bestätigt"
  protokolliert. In .280 bereits Behobenes nicht erneut bauen.
- Während einer Etappe nur die neuen Tests und die sachlich betroffenen Testdateien ausführen.
- Kein Test wird abgeschwächt. Ändert eine bestätigte Entscheidung erwartetes Verhalten, wird der
  Test mit Begründung am Test angepasst.
- Node-Suite, Replay-Abnahmeliste und Hostprüfung laufen einmal in Etappe 14. Keine umfassenden
  Smoke-, Replay-, Simulations-, Langlauf- oder historischen Vergleichsserien.
- Stockt eine Etappe an Entscheidungsbedarf: bestätigten Teil abschließen, protokollieren, mit der
  nächsten unabhängigen Etappe fortfahren.

A4 Pflichtlektüre vor Etappe 0
01_ARBEITSWEISE_GPT_CODEX.md, 02_DESIGN_KANON.md (vollständig), 03_AKTUELLER_PROJEKTSTAND.md,
Abnahme .280 und GPT-Diffreview .280, die drei Fable-Reviews mit ihren Abschnitten "bestätigte
Nutzerentscheidungen", in den Fachplänen B, C, D, E, F, G, I die Abschnitte "Ergänzung 01.12.2026"
und die je Etappe genannten Abschnitte. Bestätigte Präzisierungen gehen älteren Abschnitten
derselben Pläne vor. Zeilenangaben der Pläne stammen von .276–.279 und sind am Code neu zu
bestimmen. Befundkennungen wie B1 oder U1 gelten je Bericht: in den Etappen 3 und 12 stammen sie
aus dem Dungeonreview, in den Etappen 5 bis 7 aus dem Wirtschaftsreview.

=== B. ETAPPEN ===

Abhängigkeiten: 0 → 1 → {2 → 3; 4; 5 → 6; 5 → 7} → 8 → 9 → Gegenreview 1 → 10 → 11;
{3, 6, 9} → 12; 8 → 13; danach Gegenreview 2 → 14. Die Etappen 4, 5 und 13 dürfen bei einer
Blockade vorgezogen oder nachgestellt werden; die übrige Reihenfolge ist bindend.

--- Etappe 0: Übernahme, Reproduktion, Basismessung (keine Produktänderung) ---
- Versionen im Produkt bestätigen (ENGINE_VERSION, extract-5.30, delta-1.19, cmd-1.9, board-5.5).
- Reproduktionsmatrix auf 502b4c76: GPT-280-01–07 mit kurzen roten Tests; Dungeonproben P1 und
  P3–P6; alle Proben des Wirtschaftsreviews; aus dem ersten Fable-Review p8_words (Wache und
  Unterstand).
- Kontext-Basismessung F-M0, nur Offline-Teil: die F5-Werkzeuge aus
  recherche/AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR/werkzeuge/ gegen 502b4c76 auf
  vorhandenen Rohzuständen (Fachplan F §3.6, §9.2), risikogerecht begrenzt (ENT-341).
Abnahme: Matrix und Messblatt stehen im Protokoll.

--- Etappe 1: Integritätsbasis (F0, F4a, T6) ---
Quellen: Fachplan F §4.8, §7, §10.3 (F0, F4a), beide Ergänzungen; ENT-328, 330, 340, 367.
- F0: verschachtelte Nullfelder im Extractor-Parser; doppelte Vertragsanlage vor der Buchung
  verhindern und diagnostizieren, ohne bestehende Idempotenz zu zerstören und ohne pauschalen
  Fold-Stopp; Registerzeile branch_register in die Ausgabereihenfolge; ID-Erzeugung mit Fallback
  ohne sicheren Browserkontext, ohne gleichwertigen tabübergreifenden Schutz vorzutäuschen.
- F4a: linearer Log-Prüfer und validateState-Erweiterungen (Fachplan F §7.2, Stufen 1 und 2),
  Mutationstests, Revisionsmetamorphosen über die echten Handler, optionales #audit. Mehrzeit in
  npm test unter 5 s. Jede folgende Etappe ergänzt die Invarianten ihres Bereichs (Fachplan F §7.3,
  §7.4 und Ergänzungen): Roster gehört zur Etageninstanz; Ablauf ist kein Tod, Clear, Loot oder XP;
  Gutschrift übersteht gekürzte Historie; keine Buchung hinter einem echten Halt; positive
  ganzzahlige Mengen; Inventarspiegel; gezahlter Anspruch höchstens Anspruch; ein Anker je Identität.
- T6 (ENT-367): auf einer neu begonnenen Kampagne eine frühere Registrierungs-, Geld- oder
  XP-Buchung über die echten Revisionswege entfernen oder ändern, mit späteren abhängigen
  Buchungen. Erwartet: Die Unstimmigkeit wird vor dem nächsten autoritativen Commit erkannt. Nur
  bei bestätigtem Fehler ein eng begrenzter Integritätsschutz; kein blindes Umstellen von value
  auf delta.
Abnahme: Feldtests je Nullfeld; alle Mutationsklassen erkannt; Metamorphosen grün; T6 als
bestätigt und behoben oder als nicht bestätigt dokumentiert.

--- Etappe 2: Reise – eine autoritative Etappe bis zum Ende ---
Quellen: GPT-Diffreview .280 §2 (GPT-280-01, -02); Fable-Review .279 V4, W7; ENT-311, 313.
- Ein je Antwort einmal abgeleiteter Etappenwert. Gruppe, Haltepunkt, Unterwegs-Punkt,
  Durchgangsevidenz, Begleiter, Solo-Filter, Ankunft, Fortsetzung, Tor- und Rückweg lesen ihn; kein
  Rückgriff auf das letzte GO. Die ausstehende Markierung fällt erst nach der Prüfung des
  tatsächlichen Startorts. Haltepunkt und Unterwegs-Punkt über eine Funktion.
- Ein benannter Halt bestätigt nur diesen Halt (auch Alias und neue Referenz), nie eine andere
  Ankunft und keinen Folgecredit dahinter.
Nicht: zweiter Reisehandler, zusätzliches PULSE-Fenster, Zusatzzug.
Abnahme: alle in GPT-280-01 und -02 genannten Proben; betroffene Reise- und PULSE-Tests grün.

--- Etappe 3: Dungeon-Lebenszyklus und stabile Räumungsaufträge ---
Quellen: Dungeonreview §2–§7 (Befunde, Paketzuordnung, Abnahmeschutz); ENT-344–350.
- Etageninstanz (B5, R8; ENT-348): Resetkalender, feste Slotdefinition und konkrete Etageninstanz
  trennen. Begegnungs-, Räumungs-, Sonderbelohnungs- und Questarbeitsschlüssel hängen an der
  Instanz oder am Belegevent; der Erstbelohnungsanspruch je Dungeon, Etage und Rolle bleibt getrennt.
- Überlebende (B1, V5; ENT-346): Eine unerledigte Begegnung bleibt am tatsächlichen Ort mit
  denselben Individuen, HP und Status erreichbar, auch wandernde Minions. Referenzen in
  DUNGEON AHEAD und Extractor-Katalog; Annahme nach Roster. Keine Neuerzeugung, kein zusätzlicher
  XP- oder Lootcredit.
- Reset (B2; ENT-347): beendet nur erneuerte Etageninstanzen und ihre alten Bezüge. Kein Tod, Sieg,
  Loot oder Credit; alte Gegner sind danach keine Gefahr auf dem Weg.
- Wegreihenfolge (B3, V2; ENT-349): eine gemeinsame Abschnittsregel. Die Etappe aus Etappe 2
  verarbeitet Abschnitte, Begegnungen und Fallen in Wegreihenfolge; der erste echte Halt begrenzt
  Ankunft, Zeit, Folgeaktionen, Würfe und Reservierungen. Die Fallenregel D9 bleibt.
- Räumungsaufträge (B6, V4; ENT-344): Tagesangebote bleiben bis zum regulären Tagesablauf,
  angenommene gewöhnliche Räumungsaufträge über Resets aktiv. Fremde Gruppen räumen weiter
  tatsächlich mit eigenem Credit. Ein Weg mit Grund, auf dem ein Angebot verschwindet.
- Gutschrift (B4; ENT-350): aus Events oder auftragsbezogenem Fold-Zustand, unabhängig vom
  gekürzten clears-Log. READY-Siegel, Abgabe, Partyarbeit und Auszahlung stimmen überein.
- Return Stone (R7; ENT-345): versetzt nur Alaric; das ist vorher verständlich; Begleiter behalten
  Identität, Ort, Partystatus und Kapazitätswirkung.
Nicht: Resetdauer, Kampf- und XP-Regeln, zyklusgebundene Sonderverträge, neue Inhalte.
Abnahme: der Abnahmeschutz des Dungeonreviews §7 vollständig, jeweils mit Revision und Neufalten:
Flucht und Rückkehr, Hin- und Rückweg, wandernde Minions, zurückgestellter und erzwungener Reset,
Falle hinter Halt, Partyarbeit, Return Stone, fremde Räumung vor und nach Annahme, Tageswechsel,
mehr als 24 spätere Clears, Abgabe genau einmal.

--- Etappe 4: Evidenz, Party und Kampfauswahl ---
Quellen: GPT-Diffreview .280 §2 (GPT-280-03 bis -07); Fable-Review .279 V1, W1, W3;
ENT-305–309, 314, 315; ENT-130, 131.
- GPT-280-03: dieselbe Empfängerentscheidung für eine Namensnennung im Lernpfad und in der Engine
  (leise gezielte Anrede, Mithören nach tatsächlicher Hörbarkeit, verborgener PC, tatsächlich
  gelesenes Dokument, schriftliche Vorstellung mit Verneinung und Leser).
- GPT-280-04: Ein wörtliches thread.said bindet Sprecher und Zeitpunkt, ersetzt aber nicht die
  inhaltliche Übereinstimmung der gemeldeten Aussage. Nur für Autoritätskonflikte.
- GPT-280-05: Ziel- oder Bandwahl bleibt auch beim Einzelangriff ohne Nebenaktion gebunden; kein
  stiller Zielersatz; das Entwurfsetikett unterscheidet Ziel und Band.
- GPT-280-06: taktische Führung je gewähltem Begleiter statt für alle. Der Entwurf wird nur nach
  einer tatsächlich gebuchten autorisierten Anweisung derselben Chat- und Entwurfsrevision neu
  gebunden.
- GPT-280-07: Eine ausdrücklich genannte nicht buchbare Quote wird auch neben Wettquote oder
  Uhrzeit erkannt; kein stilles Ersetzen durch Gleichteilung. Eine Einordnung der Anteilswörter.
- Wache und Unterstand als typisierte Planner-Felder statt der Wortmuster, wenn p8_words am
  Ausgangsstand rot ist. Keine neue Wach- oder Rastregel.
- Die zweite Sprecherzuordnung der Party nur zusammenführen, wo GPT-280-03/04 denselben Pfad
  berühren.
Nicht: Kampfgeometrie, Sprint, Bindung, Abfangen, Prozentvergütung, First Strike.
Abnahme: die im GPT-Diffreview je Befund genannten Proben; Tests zu Namen, Evidenz, Party und
Kampflinie grün.

--- Etappe 5: Handel, Besitz, Benutzen ---
Quellen: Wirtschaftsreview §3, §4, §8 (Befunde, Paketzuordnung, "Abnahme und Nichtziele");
ENT-354, 355, 358–363, 365, 368.
- Benutzen (B1, B15, S2, B13; ENT-358): ein Handler für Wirkung und Verbrauch, den auch der
  bedingte Pfad ruft; Bindung an den autorisierten TAKE-Schritt, die bestätigte Objekt-ID und die
  Menge. Kein Benutzen nach gescheitertem TAKE oder hinter einem Halt. Menge mindestens 1, ganzzahlig.
- Münzleser (B2, S5; ENT-359): ein Leser für Angebot, Gebot, Geschenk und Spielerzahlung. Exakt
  umrechenbare Beträge gelten (half a silver = 5 cp, 1,200 copper = 1200 cp, 2.5 silver = 25 cp);
  alles andere ist unvollständig und wird nicht gebucht. Keine Rundung.
- Angebotszeilen (B3, B4, B5, B16, S4, U4; ENT-354, 360, 361): Status je Zeile und eine
  Zuordnungsfunktion für Kauf und Verkauf. Unbestimmte Zustimmung zu einer Preisliste wird geklärt,
  nie als Kauf aller Positionen gebucht. Ein tatsächlich vereinbartes Paket mit Gesamtpreis bleibt
  atomar. Ausdrückliche Menge geht vor Pronomen. Teilkauf und Neubepreisung lassen andere
  Positionen bestehen. Die Gruppierung des Extractors ändert das Ergebnis nicht. Mengen- und
  Preisgrenze gelten an der Buchungsgrenze für Text, HUD und Vorabzustimmung. U3 und U6 nur, wo
  derselbe Pfad betroffen ist.
- Munition und Leichen (B6, B8; ENT-362, 363): Vorlagenmunition und Weltobjektstapel je
  tatsächlichem Besitzer aus einer Abfrage für Kampf, Welt-Skillnutzung, HUD und Trockenlauf;
  Verbrauch genau einmal. TAKE von einer tatsächlich zugänglichen Leiche; kein Zusatzloot.
- Zahlungsevidenz (U1, U2, S6, S1; ENT-365): typisierte Meldung und konkrete zeitliche
  Übergabeevidenz gemeinsam; Satzwörter oder Gegenstandsnamen allein entscheiden nichts.
- Begleiterhandel (I2; ENT-355): freiwillig, aus beiden Börsen und konkretem Besitz, über die
  bestehende Buchungsgrenze. Kein autonomes Einkaufen.
Nicht: Engine-Shop, Preisdeckel, neue Währungseinheit, Lockerung der Systemaktion Aufheben (U7 ist
beschlossen), Zusammenführen von Stapeln, Preise oder Sortimente.
Abnahme: die Fable-Proben rot und grün; die Liste "Abnahme und Nichtziele" des Wirtschaftsreviews
für Handel, Benutzen, Munition, Leichen, Zahlung und Begleiterhandel.

--- Etappe 6: Ausrüstungsprofil und E1 ---
Quellen: Wirtschaftsreview B7, I1, I3, I5, S3; ENT-364; Fachplan E Teil B §B4, Teil D §D1, §4, §5,
Ergänzungen; ENT-107, 169, 170.
- Ein Profilpfad "Objekt oder Vorlage zu getragenem Stück und zurück" für alle sechs heutigen
  Stellen. Rang, Qualität, Werte, Identität, Herkunft und spätere Merkmalsfelder bleiben über jeden
  Besitzwechsel, Neuladen und Revision erhalten.
- Beute erhält den Rang des Gegenstands, nie den des Trägers. Typisierte Eigenschaften und das echte
  Profil gehen vor Namenswörtern. Gleichnamige Vorlagen werden eindeutig aufgelöst.
- Die abweichenden F-Wertetabellen für NPC-Waffen (I1) nur protokollieren, nicht angleichen.
- E1-N1: neu materialisierte, aktiv kämpfende E-Abenteurer erhalten rangpassende Erstausrüstung mit
  den Gewichten 10/60/25/5/0. Etablierte Ausrüstung hat Vorrang; kein Aufwerten beim Aufstieg, kein
  zweiter Satz bei Rückkehr, kein PC-Scaling.
- E1-W3: Die Questreferenz einer Etagenräumung ist die untere Grenze der festen Bossspanne mit
  festem Typ; Wächter oder Minion nur ohne Bossprofil. Gebuchte Aufträge und Jagden bleiben.
Abnahme: Fachplan E §4, Zeilen E1; Fable-Proben zu Lootrang und Profilpfaden; Profilerhalt über
alle Besitzwechsel.

--- Etappe 7: Lernen und Attributverteilung ---
Quellen: Wirtschaftsreview B9–B12, S8; ENT-356, 357; Ergänzungen in Fachplan E und G.
- Training zählt für die Spielweise: tatsächliche Trainingsabschnitte nach Tag und Ziel, mit
  bestehender Einmaligkeit und Gewichtung.
- Ein aktives oder bereites Lernziel kann ausdrücklich aufgegeben werden: Platz frei, Lernarbeit
  bleibt Geschichte, kein Skillgewinn, keine doppelte Verwertung.
- Eine tatsächlich gleichwertige Quelle ersetzt die Bindung (ENT-356): gehaltenes Handbuch mit
  gleicher Technik, Rang und Eigenschaften oder qualifizierter zustimmender Lehrer. Namensgleichheit
  oder Anwesenheit genügt nicht. Lernzeit, Rang, LP-Grenzen und höchstens drei Ziele bleiben.
- Ein eindeutiges "ich trainiere weiter" führt das eine offene Ziel fort; bei Mehrdeutigkeit
  Rückfrage, bevor Zeit vergeht.
- Keine Attributverteilung im laufenden Kampf, auf allen Wegen: Ablehnung mit Erklärung, Punkte und
  Werte unverändert (ENT-357).
Abnahme: Fable-Proben progression/p02, p03, p08; gleichwertige und ungeeignete Quelle; Aufgabe;
Fortsetzung; #assign in und außerhalb des Kampfes; Revision.

--- Etappe 8: F5a – Kontextarchitektur des Erzählerblocks ---
Quellen: Fachplan F §3.1–§3.3, §3.5–§3.8, §10.3 (F5a), §11, §11a, Ergänzungen;
ENT-322, 324, 331, 332, 352; Fable-Review .279 V6, W14.
- Kontextquellen-Register: jede Quelle mit Rolle, Klasse, Perspektive, Kappe, Wachstum und
  Situation. Ein Test schlägt fehl, wenn eine Quelle unregistriert oder ohne Kappe Text erzeugt.
- Pflichtfelder sind Datenfelder und werden nie verdrängt; das Pflichtbudget ist Richtwert und
  Diagnose. Regeltexte einmal je Zug im Regelkontingent. Szenenkern und Kontinuität teilen das
  flexible Budget mit Mindestanteilen je Situationsprofil; Profile deterministisch aus dem
  gebuchten Ergebnis.
- Eine gemeinsame Personenauswahl statt sechs Kanälen: erst bewerten, dann Text bauen.
- Geschützte situationsabhängige Pflichtangaben: aktuelle Begegnungs-, Etagen-, Weg- und
  Gegnerreferenzen; Handelsposition, Paket- und Restbestand, Preisgrenze, Gegenpartei, Besitz-,
  Munitions- und Lernquellenreferenz. Abgelaufene Roster und geschlossene Angebote zählen nicht dazu.
- Vollständige Diagnose jedes Entfalls. Schalter "Kontextplan v2" (Standard an) mit Rückfall auf
  das heutige Packverfahren. Der Standard des flexiblen Budgets bleibt 1.400; 2.400 nur messen.
Leitplanken: reine Projektion, keine neuen Events, Perspektivfilter vor der Auswahl.
Abnahme: Prüfmaße aus Fachplan F §3.6 gegen die Basismessung, risikogerecht: Pflichtfelder 0
verdrängt (hart); Szenenkern 100 %; Kontinuität mindestens 90 % als Startwert; Überlauf nur mit
Pflichtfeldwarnung; Personenkontinuität höchstens 50 ms je Aufruf bei 5.000 Nachrichten;
geskriptete Lagen enthalten alle benötigten Fakten (ENT-332).

--- Etappe 9: F5b – Auflösung und gestufte Verzeichnisse für Planner und Extractor ---
Quellen: Fachplan F §3.3 (Verzeichnisse), §3.4, §10.3 (F5b), §11; ENT-267, 323, 325, 333, 334.
- Zuerst die Auflösung, dann erst Kappen. Person: exakter Name oder eindeutiger Kurzname einer
  belegten Rückkehr führt zur bestehenden Identität; bei Mehrdeutigkeit entsteht keine neue Person;
  distinct_from und legitime neue Gleichnamige bleiben; aus der Auflösung entsteht nie Namenswissen.
  Gegenstand: Prüfung "existiert bereits" bei neuer Meldung; ein legitimes zweites gleichnamiges
  Stück bleibt möglich (Wirtschaftsreview U5).
- Gestufte Verzeichnisse mit geschützter Stufe und Rangstufe; bekannte Namen aus Spielertext und
  letzter Antwort kommen immer in die geschützte Stufe. Die Richtkappen des Plans sind Startwerte
  hinter einem Schalter und machen nichts Referenziertes, Erreichbares oder mechanisch Benötigtes
  unzugänglich.
- Ausrüstungsmarkt vollständig bei Handel oder tatsächlichem Bezug, sonst ein kompakter Hinweis.
Abnahme: Erreichbarkeit 100 % und 0 Duplikate für Orte, Personen und Gegenstände; natürliche Ziele
mindestens 95 %; Wachstum 5.000 gegenüber 1.000 höchstens 1,2-fach; kein Wissensleck.

=== GEGENREVIEW 1 (nach Etappe 9) ===
Unabhängige Reviewer mit frischem Kontext. Sie erhalten Abschnitt A, die betroffenen Kanonsätze und
den Diff 502b4c76..HEAD, aber keine Zusammenfassung des Implementierers. Drei Schwerpunkte:
(1) Zustand, Events, Idempotenz und Revision in Reise, Etageninstanz, Reset und Gutschrift;
(2) Geld, Besitz und Autorität in Handel, Benutzen, Munition, Begleiterhandel und Evidenz;
(3) Kontext und Wissensgrenzen in F5a und F5b.
Jeder Befund nennt Datei, Zeile und ein konkretes Fehlerszenario. Du bestätigst jeden Befund mit
einem roten Test, bevor du ihn behebst; nicht Bestätigtes wird als solches protokolliert.
Commit ".281 Gegenreview 1: Korrekturen".

--- Etappe 10: B Paket 2 – lebendigere Ereignisse und gemeinsamer Hinweisplatz ---
Quellen: Fachplan B §2.2, §2.4–§2.6, §4 (2A–2F), §10, §12; ENT-134, 135, 142, 324.
- Fehlende Diagnosefelder aus Paket 1 nachziehen: Weltbeleg, Motiv, genutzter Hinweis.
- 2F Hinweisplatz als ein gemeinsames Modul mit B-Quellen: höchstens ein Hinweis je Zug, eine
  gemeinsame abgeleitete Sperre nach Belegversion je Anlass, keine zweite Datenbank. Ein
  technischer Schalter (Standard an) nimmt die Hinweiszeilen ohne Regelwirkung heraus.
- 2A Weltbeleg, 2B Spielarten und Ortsmotive, 2C Motivgedächtnis, 2D Anschlusshinweis und plausible
  Wiederbegegnung, 2E weicher Schutz laufender Gespräche.
- Alle neuen Zeilen im Register aus Etappe 8: Die gebuchte PULSE-Tatsache dieses Zugs ist
  Pflichtangabe, alles andere Kontinuität; höchstens zwei optionale Anlasszeilen je Zug.
Leitplanken: kein zweiter Würfel; Chance, Artenverteilung und Dungeonformel unverändert; ein Hinweis
ist nie Anwesenheit; kein automatischer Handel, Betreten, Folgen oder Umweg. Wo der Plan einen
Mechanismus offen lässt, aus dem vorhandenen Wurf ableiten und protokollieren.
Nicht: Gerüchte (3A), 3B, 3C.
Abnahme: Fachplan B §10, Zeilen "alle", 2A bis 2F und Kosten; genau ein pulse.rolled je
berechtigtem Zug, derselbe Wurf nach Swipe, Regenerate, Edit und Neuladen.

--- Etappe 11: C-1, C-2 und C-3 (3.1–3.3) – soziale Schicht, Absichten, Begleiter ---
Quellen: Fachplan C §4.1–§4.9, §5, §6, §8, §9.2–§9.4, §10, §11, §13, Ergänzung; ENT-136–147;
Fable-Befund F12.
- C-1: Kampfhaltung nur mit Art und Beleg, getrennt von der sozialen Haltung; qualitative
  Haltungsnotizen an Erinnerungen (Variante R1) mit Projektion ohne Summe; soziale Spanne;
  Extractor-Zeile nur bei Bedarf; ein Satz im Narratorvertrag.
  Vor Schritt 1.1 die Schutzprüfung aller Gewaltverbraucher mit Rot/Grün (ENT-143): Eine neue
  Haltungsbuchung erzeugt keine zusätzliche Gewaltfreigabe. Die vorgeschlagenen Werte ±40 sind
  keine bestätigten Kampfzahlen: nur verwenden, wenn kein Verbraucher zwischen der bestehenden
  Schwelle und diesem Wert unterscheidet, sonst den kleinsten Wert, der die Schwelle erreicht.
- C-2: Absichten als Thread-Art im bestehenden Katalog; Projektion offener Absichten für Ort und
  Fenster; C-Quellen am Hinweisplatz aus Etappe 10; Ankunftskarte mit Absicht. Eine geänderte
  Verabredung kommt als typisierte Meldung statt über die Wortliste (F12).
- C-3: Einladung mit Geschichte, Notizen, Ankern und Anliegen; Wiederholungssperre, die nur eine
  relevante Änderung löst (ENT-146); eigenes Anliegen als Fakt und Kartenzeile.
Leitplanken: keine Beziehungspunkte, Uhren oder autonomen Agenten; eine Absicht ist nie Anwesenheit
oder Bewegung; ein Anliegen ist nie Auftrag, Belohnung, Handels- oder Lernvollmacht; verborgene
Deutungen bleiben verborgen. Schwellen der sozialen Spanne sind Orientierungen (ENT-136).
Nicht: C-3 Schritt 3.4, C-4.
Abnahme: Fachplan C §11: M-01–M-05, H-01–H-07, A-01–A-05, S-01–S-03, P-01–P-06, I-01–I-07,
X-01–X-03, B-01–B-04, R-01, T-01–T-04.

--- Etappe 12: Ankerkern (G-M0) und D1a – Vertrag v2, Aufsuchen und Bergung; I-P0 ---
Quellen: Fachplan D §3–§10, §14 (Zeile D1a), §15, §17, beide Ergänzungen; Fachplan G §2, §12, §14,
Ergänzungen; Fachplan E Teil D §D2; Fachplan I §3 und Beleg 02; Dungeonreview R1, R2, R5, V3;
ENT-117, 118, 120, 121, 123–125, 174, 287, 351.
- Voraussetzungen: Brett und Jagdorte werden erst mit bestätigtem Lesen oder legitimem Bericht
  Spielerwissen, in Eventreihenfolge und ohne Zusatzzug (ENT-351). Statusübergänge werden im
  Reducer geprüft; Abschluss nur aus aktiv; Wiederholung idempotent. Anker- und Auftragsobjekte
  überstehen den generischen Dungeonreset; echter Verlust bleibt wirksam. Laufzeitleser nutzen die
  gebuchten Felder des Räumungsauftrags. Stabiler exklusiver Vertragsschlüssel getrennt vom
  konkreten Räumungsbeleg aus Etappe 3.
- Ankerkern: ein Modul und ein gefalteter Ankerbestand für D und G (ENT-174) mit Etablierung,
  Bindung und der Schnittstelle für Fund; Orte und Gegenstände; Sichtbarkeitsfilter, Ownership,
  Validierung. Die Typbezeichnung für Ortsanker einmal festlegen und protokollieren. Neue seltene
  Ziehungen nutzen eine gemeinsame gemischte Auswahlfunktion mit Gleichverteilungstest; bestehende
  Ziehungen bleiben unverändert.
- D1a nach Fachplan D §14: Vertrag v2 am bestehenden Vertragsobjekt; Zielbausteine Aufsuchen und
  Bergung mit Adaptern für Jagd und Räumung; variabler Boardplatz mit Ersatzjagd aus derselben
  Generatorantwort; Objektbindung; Einrastprüfer in Eventreihenfolge und nie hinter einem Halt;
  Vertragsschein-Marken; Teilabrechnung nur auf ausdrückliche Wahl oder bei Unmöglichkeit; Abgabe
  als Bericht; Beförderung nur bei vollem Ergebnis; Validierung; Zielzeilen in der Oberfläche.
  Das Boardprofil bleibt per Schalter auf das bisherige zurückstellbar.
- Lohn und Level: Lohnorientierung R-A für Aufsuchen und Bergung als Leitlinie des
  Brettgenerators, als kalibrierbare Inhaltswerte gekennzeichnet; Level aus der etablierten
  Gefahrenspanne mit Randwert und Vermerk; kein Zuschlag je Baustein; T1 gleich 50 %, abgerundet
  und bei Veröffentlichung fixiert; halbe Partyabrede auf den tatsächlich gezahlten Betrag.
- Kontextzeilen im Register: Daten nur des verfolgten Vertrags im Szenenkern, andere als
  Kurzzeile, Regeltext einmal. Brett-Prompt und Antwortlänge messen (T17) mit fester Obergrenze.
- I-P0 in derselben Etappe, damit sich jeder Prompt genau einmal ändert: die vier Pflicht- und
  zwei optionalen Ersetzungen aus Beleg 02 mit unveränderten Formwörtern.
Nicht: Personenanker, Suche, Lieferung, Eskorte, Taten, Folgeaufträge, Gegenstandsbelohnung bei
Teilabschluss, Fundstätten, Meister, Händler.
Abnahme: Fachplan D §15 T01–T17 und die gemeinsamen D/G-Gegenfälle; Fachplan G TG01–TG03; die
zusätzliche Abnahme D1a aus beiden Ergänzungen; kein zusätzlicher Modellaufruf.

--- Etappe 13: Siedlungseigenart (G-K2 / I-P3) ---
Quellen: Fachplan G §7.1, §14 (TG25); Fachplan I §5 und Beleg 04 §4; ENT-155, 290.
- Eigenart der drei Startstädte aus Beleg 04 §4 unverändert als Inhalt; die übrigen fünf
  Inhaltssiedlungen nur, wenn ihr Entwurf ohne offenen Punkt übernehmbar ist. Eine Zeile bei erster
  Ankunft, Kurzform bei Wiederkehr, im Register als Kontinuität. Die Startstadt gilt auch bei
  Startwissen als besucht.
Nicht: Katalog für organisch entstandene Siedlungen, Kalender, Händler, erzeugte NPCs, Waren oder
Preise, Lorebook-Änderungen.
Abnahme: TG25; stabil über Swipe, Neuladen und Revision; Kontextmessung.

=== GEGENREVIEW 2 (nach Etappe 13) ===
Verfahren wie Gegenreview 1; Diff seit dessen Korrekturcommit, für den Querschnitt der Gesamtdiff.
(1) Vertrag v2 und Anker: Doppelcredit, Offenlegung und Wissen, Revision, Teilabrechnung mit Party;
(2) Hinweisplatz und soziale Schicht: Sperre, Wissensgrenzen, Gewaltfreigabe, Extractor-Vertrag;
(3) Querschnitt: Wechselwirkungen aller Etappen, tote Reste, Widersprüche zwischen Narrator-,
Planner-, Extractor- und Brettvertrag, abgeschwächte Tests, neue Wortmuster über Prosa.
Commit ".281 Gegenreview 2: Korrekturen".

--- Etappe 14: Abschluss ---
1. Version 4.3.0-c.6.6.281 in Manifest, package.json und ENGINE_VERSION; Revisionszeile des
   Narratorvertrags; Abschlusscommit "Build 4.3.0-c.6.6.281: …".
2. Reguläre Node-Suite einmal vollständig am finalen Stand. Schlägt sie fehl: Ursache beheben,
   betroffene Dateien gezielt prüfen, dann die Suite am dann finalen Stand noch einmal vollständig.
3. Replay: die Kette der Node-Suite mit neuer Abnahmeliste accepted_r281.json; Abweichungen nach
   Ursache geordnet mit Stichprobe je Klasse. Keine zusätzliche Replay-Serie.
4. Minimale Offline-Integration in zwei Teilen.
   (a) Node: ein durchgehender Kampagnentest über den echten Hostpfad mit geskriptetem Planner,
   Extractor und Brett: Registrierung, Brett mit variablem Platz, Annahme und Abgabe eines Vertrags
   v2, Reise mit Halt und Fortsetzung, Dungeongang mit Flucht, Rückkehr und Reset, Zeilenkauf und
   Begleiterhandel, Neufalten mit gleichem Zustand, Edit, Swipe, Regenerate.
   (b) Host: ein neuer Modus campaign281 nach dem Muster von campaign279 in der isolierten Sandbox
   mit Mock-Provider: neue Kampagne, Brett, Annahme, eine Reise, ein Kampf, ein Kauf, Speichern,
   Neuladen mit gleichem gefaltetem Zustand, Fortsetzung, je eine Revision per Edit, Swipe und
   Regenerate, darin die T6-Gegenprobe. Der Modus line279 läuft einmal, weil Etappe 4
   Aktionsentwurf und Taktik berührt. Fehlt Browser oder Sandbox: Teil (b) als "nicht ausgeführt"
   berichten; Teil (a) ist dann der Ersatznachweis.
5. Dokumentation auf main, vor dem Push den aktuellen HEAD einarbeiten:
   recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md mit Abdeckungsmatrix je Befund
   und Paket (umgesetzt, nicht bestätigt, zurückgestellt), Rot/Grün, Messungen vor und nach,
   Promptänderungen je Rolle, Schaltern mit Standardwerten, Entscheidungsbedarf, Beobachtungspunkten
   für die natürliche Serie und Installation; Belege in recherche/abnahme_281/; dazu 03, 06,
   recherche/README.md, der Kanon für jede durch bestätigte Entscheidung geänderte Regel und der
   Registerstatus über ideenregister/register.json mit dem Generator.

=== C. ABSCHLUSSDEFINITION ===
Der Auftrag ist abgeschlossen, wenn alle folgenden Punkte belegt sind:
- Jede Etappe 0–14 und beide Gegenreviews liegen als gepushte Commits vor; der Remote-HEAD ist
  verifiziert.
- Jeder Befund und jedes Paket dieses Auftrags steht in der Abdeckungsmatrix als umgesetzt und
  geprüft, als nicht bestätigt oder mit Grund zurückgestellt. Nichts fehlt stillschweigend.
- Jeder bestätigte Befund hat einen Test, der auf 502b4c76 rot und am Endstand grün ist.
- Die Node-Suite ist am finalen Stand vollständig grün; die Replay-Abnahmeliste ist begründet.
- Die neue Kampagne besteht mit Speichern, Neuladen, Fortsetzung und Revision im Host, oder die
  Hostprüfung ist ausdrücklich als nicht ausgeführt mit Ersatznachweis berichtet.
- Beide Gegenreviews sind abgearbeitet; jeder Befund ist bestätigt und behoben oder widerlegt.
- Kein zusätzlicher regulärer Modellaufruf; das Promptwachstum je Rolle ist gemessen und berichtet.
- Abnahme- und Installationsbericht, Kanon, Register, 03, 06 und Forschungsindex sind auf main.
- Der Bericht stellt fest: keine Providerrequests, keine persönliche Spielfreigabe. Es folgen der
  unabhängige GPT-Diffreview und die gesondert freigegebene natürliche Abnahme.
Ein Zwischenstand, ein grüner Einzeltest oder ein Push allein ist kein Abschluss.
```

---

## 5. Abdeckung der Quellen

| Quelle | Befund oder Paket | Etappe |
|---|---|---|
| GPT-Diffreview .280 | GPT-280-01, -02 | 2 |
| | GPT-280-03 bis -07 | 4 |
| Fable-Review .279 | F12 (Treffpunkt) | 11 |
| | V1 Wache/Unterstand, W1, W3, W7 | 4, 2 |
| | V6, W14 | 8 |
| | FV3 (ENT-307), U2–U6, W13 | zurückgestellt |
| Dungeonreview | B1–B6, R7, R8, V2, V4, V5 | 3 |
| | R1, R2, R5, V3 | 12 |
| | GPT-DQ-07 (ENT-352) | 8, 9 |
| | R3 | 6 (W3-a) |
| | R4, R6, R9, V1 | Beobachtung oder spätere Pakete |
| Wirtschaftsreview | B1–B6, B8, B13, B15, B16, U1, U2, U4, I2, S1, S2, S4, S5, S6 | 5 |
| | B7, I1, I3, I5, S3 | 6 |
| | B9–B12, S8 | 7 |
| | T6 | 1 |
| | U5 | 9 |
| | U7 | bleibt (ENT-368) |
| | B14, I4, I6, T5, T7, T8 | zurückgestellt oder Beobachtung |
| Fachplan F | F-M0 (offline), F0, F4a | 0, 1 |
| | F5a, F5b | 8, 9 |
| | F12-1/2/3, F3A, F6 | zurückgestellt |
| Fachplan B | Paket 2 (2A–2F) | 10 |
| | Paket 3 | zurückgestellt |
| Fachplan C | C-1, C-2, C-3 (3.1–3.3) | 11 |
| | C-3 Schritt 3.4, C-4 | zurückgestellt |
| Fachplan D | D1a | 12 |
| | D1b–D3 | zurückgestellt |
| Fachplan E | E1 (W3, N1), Profilpfad, Lernpaket | 6, 7 |
| | E3 (Werte für D1a) | 12 |
| | E2, E4–E8 | zurückgestellt |
| Fachplan G | G-M0, G-K4 | 12 |
| | G-K2 | 13 |
| | G-K1, G-K3, G-M1 bis G-M6, G-L | zurückgestellt |
| Fachplan I | I-P0 | 12 |
| | I-P3 (Startstädte) | 13 |
| | I-P1/I-P2, I-P4 bis I-P10, Namenspools | zurückgestellt |

Die Zuordnung ist ein Auftragsentwurf dieses Dokuments. Registerstatus und Kanon ändern sich erst mit der tatsächlichen Umsetzung und Abnahme.
