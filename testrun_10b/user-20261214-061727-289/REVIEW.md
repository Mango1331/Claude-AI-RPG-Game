# User31 .289 – GPT-Zwischenreview 01 (14.12.2026)

**Status:** Persönlicher Architektur-Usertest, Zwischenstand; keine Produktfreigabe. Auf ausdrücklichen Nutzerwunsch werden Chat-JSONL, Eventexport und ST-Log NICHT auf Git hochgeladen. Die drei Dateien wurden lokal vollständig eingelesen (ST-Log gezielte Auswertung und Zählung). Das [Userfeedback](Userfeedback%20Spielgef%C3%BChl(20261214-093818).txt) steht unverändert separat. Kein eigener Fold, keine Browser-/Live-Reproduktion, keine Implementierung oder bezahlten Modellaufrufe.

## 1. Stand und Datenbasis

| Merkmal | Befund |
|---|---|
| Runstart | 14.12.2026, 06:17:27; Alderwatch/Mage, Seed 2558708647 |
| Build | 4.3.0-c.6.6.289; Remote-Referenz `9bef629d`, tatsächliche installierte SHA nicht separat belegt |
| Host/Modell | ST 1.19.1, GLM-5.3-Flash low |
| Umfang | M0–158, 79 Nutzereingaben, 74 turn.begun, 145 Eventrecords, 1.317 Events; alle 145 Records stimmen mit Chat-Events überein |
| ST-Log | 163 Requests, 162 Responses, 162 stop; eine Anfrage ohne zugehörigen Response im Log, Ursache offen |
| Endstand | Level 11/F, Novice, 795 Rest-XP, 565 Gold, 5 freie Punkte; Tag 2, 16:00, Gildenhalle Alderwatch |
| Erfolge | 9 beendete gewonnene Kämpfe, 11 besiegte Gegner, 6 Questabschlüsse (M19/37/75/99/129/157); insgesamt 6.295 XP gebucht |

**XP-Testfaktor:** campaign.started (M0) enthält kein xp_multiplier. Damit ist der für diesen Test vorgesehene Faktor 1,5 nicht belegt; nach AP6-Regel bedeutet fehlendes Feld Standard 1. Kein Nachweis eines XP-Skalierungsfehlers, vielmehr Einstellung/Initialisierung prüfen. Keine laufende Kampagne verändern. L15/E und Proven noch nicht erreicht.

## 2. Nutzerbefunde

### GPT-U31-01 – Arcane Wave vor Kampf gegen Wildschweingruppe nicht wählbar

**Priorität hoch für normale Spielbarkeit; Ursache noch offen.**

M147–148: erfolgreiche Jagd in Thornfell Woods. Acht tatsächlich materialisierte Kreaturen (3 adult, 5 young); alle MEDIUM und unaware. Tag 2 14:45 nach 20 Minuten Aktivitätszeit. Kein aktiver Kampf vor M149. Die Prosa beginnt widersprüchlich mit „Six of them“, zählt anschließend aber 8; Engine folgt der Aufzählung. M149: tatsächlich gesendete HUD-Wahl ist Flame Lance auf Wild Boar A, 16 MP; Eröffnungsangriff mit Ambush, 170 Schaden, 90→0 HP, 450 XP. M150: sieben andere Tiere verlassen die Szene.

**Arcane-Wave-Versuch selbst nicht im Export:** kein gesendeter Zug/Refusal für diese Auswahl; genaue HUD-Fehlermeldung nicht mitgeliefert. Nicht als nachgewiesenen falschen Reichweitencheck ausgeben. M51 belegt, dass Arcane Wave zuvor im Dungeon auf MEDIUM erfolgreich ausgewählt wurde; M53 weiterer Flächenangriff. Mana war vor M149 252 (236 nach Flame Lance), kein offensichtlicher Manamangel. Code-Stichprobe action_input.js: previewEncounter (Z.80 ff.), validateActionSelection (Z.415 ff., 475–500), actionBands (Z.554 ff.) sind relevante Pfade. Vor-Kampf-Vorschau, Ziel-/Band-Auswahl und Ambush getrennt vom bereits aktiven Kampf prüfen; die tatsächliche Auswahl in M148 reproduzieren. Keine pauschale Reichweiten- oder Balancingänderung. Erst technische Gegenprüfung.

### GPT-U31-02 – Wiedergefundene Sau erhält neue Identität und neues Profil

**Bestätigte Kontinuitätsabweichung; im konkreten Spielverlauf geringe unmittelbare Auswirkung, wichtig für zukünftige verletzte/fliehende Gegner.**

M148: IDs mon.crthornfellsounder_1 bis _8; Max-HP 90/66/90/49/57/49/49/49. M149: _1 besiegt. M150: _2–8 per scene.left entfernt, nicht besiegt. M151: „i run after the ones that scattered“. Planner deutet Verfolgung als GO zu einem neuen Ort „after the scattered boar“. M152 erzeugt loc.after_the_scattered_boar als site unter Thornfell Woods (15 Minuten Reise) und mon.crthornfellsow, adult, gleicher Population wild boar, Level 5, Max-HP 74. Diese HP passen zu keinem früheren Individuum. Narrator bezeichnet sie ausdrücklich als dieselbe geflohene Sau. Neues Profil und ID also belegt. M153 Flame Lance 109 Schaden, 74→0 HP, 310 XP. M154 READY; M157 reguläre Abgabe 150 Gold/1125 XP. Kein doppelter Kill eines bereits getöteten Tieres nachgewiesen; beide Abschüsse zählen berechtigt zum Jagdziel.

Relevanter Zusammenhang: M148 Gruppenmitglieder erhielten Gruppen-/Habitat-/Altersprofile, aber keine eindeutige individuelle Zuordnung zur Sau in der Prosa. M152 hat keine explizite alte ID. world.js Gruppen-/Hunt-Zuordnung (u. a. Z.1087 ff., 2125 ff.) nur als Prüfpfade, keine bereits bewiesene Ursache. Eine generelle Lösung soll vorhandene, lebende passende Individuen in derselben Gegend für ausdrücklich verfolgte/wiedergefundene Tiere nutzen, Profil/HP erhalten und nicht durch bloße Namensähnlichkeit jede neue Kreatur auf eine alte ID zwingen. Die neu vergebene Szenenkennung A ist korrekt und unabhängig von Identität. Keine großflächige Identitätsreform wegen dieses einen Falls.

**Nebenbefund (beobachten):** „after the scattered boar“ ist ein Verfolgungsziel, kein sinnvoller dauerhafter Ortsname. Belegt in M151/152; keine separate große Ortsarchitekturrunde. Bei Gegenprüfung desselben Falls berücksichtigen.

## 3. Positives und Empfehlung

Bis zu den beiden Nutzerbefunden positives Spielgefühl. Acht Gruppenmitglieder mit Altersunterscheidung, echter einzelner Abschuss, Flucht der übrigen, erneuter Abschuss und Quest-READY mit Abgabe funktionieren im beobachteten Verlauf. Dungeon Level 1, Bärenjagd, Wolfjagden und REACH-Auftrag erfolgreich abgeschlossen. Aus dem Endstand folgt keine Vollabnahme von Handel, Party, L15/E, bezahlter Heilung oder allen .289-Korrekturen.

**Nächster Schritt:** Weiter spielen, sofern der Nutzer möchte. Claude/Codex soll bei späterem Auftrag die zwei konkreten Fälle an den direkt mitgegebenen Originalexporten und Code reproduzieren; insbesondere U31-01. U31-02 als Kontinuitätsbefund dokumentiert, keine automatische Patchfreigabe. Keine neue Umsetzung auf Basis dieses Zwischenreviews.

Originale lokal ausgewertet: `Avereth Engine Test v4 - 2026-12-14@06h17m27s111ms.jsonl`, zugehöriger avereth-events-Export, `ST_2026-12-14_06-15-43.txt`. Nicht Bestandteil des Repositorys; für unabhängige Gegenprüfung erneut direkt bereitstellen.
