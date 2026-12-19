# Avereth – zusammenhängender Mechanik- und Spielflusspatch nach U37 (.316 → .317)

## Auftrag

Prüfe die drei vorhandenen Mechanik-Reviews **gemeinsam gegen die tatsächlich integrierte Codex-Implementierung .316** und setze alle bestätigten, noch offenen, sinnvoll kleinen Korrekturen und Verknüpfungen gesammelt auf der regulären Produktlinie um. Ziel ist ein freier spielbarer, besser verbundener F/E-Stand für den nächsten persönlichen Nutzertest – kein weiterer allgemeiner Audit und kein neuer Architekturentwurf.

**Produktbranch:** `experiment/211-openrouter-helper-single-runner` (A0), verifizierter Ausgangspunkt `2449bca04f95fa7edb65c8144cbcb2e3bf3017f8` (.316). Main vor Auftrag: `6e8d4c08d4f6a22eb51668874d1789e300d35a0a`. Remote-Stände und tatsächliche Version zunächst feststellen; bei neueren Änderungen sauber darauf aufsetzen. Produktcode direkt auf A0, Berichte auf main. Kein neuer Remote-Branch, kein Force-Push, kein konkurrierender Produktschreiber. Nächste freie Buildnummer, voraussichtlich .317.

**Modell:** Opus 5.5, Extra hoch, Ultracode aus, Schnellmodus aus; neuer Chat. [Arbeitsweise](../../01_ARBEITSWEISE_GPT_CODEX.md), [Projektstand](../../03_AKTUELLER_PROJEKTSTAND.md) und relevante Kanonabschnitte beachten.

## Verbindliche Grundlagen

- [01 Claude-Audit: MV-01–19](01_CLAUDE_AUDIT.md)
- [02 GPT-Gegenreview: Korrekturen/Präzisierungen](02_GPT_GEGENREVIEW.md)
- [03 Eigenständiger GPT-Audit: GV-01–12](03_GPT_EIGENSTAENDIGER_AUDIT.md)
- [Codex U37-Gegenreview und Patch, U37-01–33](../../testrun_10b/user-20261218-221805-315/CODEX_GEGENREVIEW_UND_PATCH.md), [ursprünglicher Nutzerreview](../../testrun_10b/user-20261218-221805-315/REVIEW.md)
- [GPT-Schlussreview .316, einschließlich CP316-01/02](../../testrun_10b/user-20261218-221805-315/GPT_CODEX_PATCH_GEGENREVIEW.md)

Zunächst eine **knappe gemeinsame Restmatrix** (MV, GV, CP und U37-Überschneidungen): am aktuellen Code bestätigt/nicht bestätigt, bereits umgesetzt, offene Korrektur, begründet außerhalb des Auftrags. Doppelte Befunde einmal lösen. Originale nur gezielt bei konkretem Beweisbedarf konsultieren; keine erneute vollständige Run-Inventur. Codex-Funktionen und funktionierende Schutzfälle erhalten, nicht neu bauen.

## Umsetzung in vier Teilpaketen

1. **Reise, Welt, Stealth und Atlas:** MV-01/04/05/12/13/15/17, GV-04/05/11/12. Korrekte Reisezeit auch bei unkartierten Unterorten; Fortsetzung, Aufgeben und Umleitung ohne verlorene Strecke/Teleport; echte PULSE-Exposition bei gemischten Aktionen; nachvollziehbare Zeit-/Rastvorschau; Schleichen anwählbar, gefährlichen Rückweg bis zum ersten wirklichen Halt erlauben; korrektes Sammelziel und bekannte Feldnotizen. Freie Gebietserkundung und Suche ohne Gildenpflicht stärker verbinden, u. a. beobachtete Einzeltiere/Rudel und Suchabsicht. Keine garantierten Spawns oder Offenlegung unbekannter Gegner.
2. **Kampf und Ausrüstung:** MV-08/09/10/11/14/19, GV-09, CP316-01. Einheitliche Aktionsslots/Vorschau/Execution, echte Waffen- und Munitionsvoraussetzungen bei erlernten Skills, beide Wechselreihenfolgen, Verfolgung, Hold und Gegnerzüge. Konsistente Rüstungskosten vor/in Begegnungen sowie bei Sprint-Chase. Berechtigten Loot nach Kampfende/Verhandlung, Ausrüstungsvergleich und eindeutige Ziele sauber verbinden.
3. **Charakter und Lernen:** MV-07, GV-01/02/03/08/10. Tatsächliche Waffen-/Skill-/Rüstungspraxis für erkennbare Entwicklungsrichtungen; agiler Duellant als mechanisch sinnvolle Option, kein bloß anderer Name. Tendenzen und Gründe vor der Wahl, gezielte Änderungen durch Spielweise, nachvollziehbare PP-Gates, bekannte Lernquellen/Lehrer/Steine und gültige Rang-/Disziplinauswahl. Keine neue feste Klassenliste.
4. **Aufträge, Handel und Bedienung:** MV-02/03/06/16/18/19, GV-06/07, CP316-02. Kontextaktionen am Ort, bewusste Teilabrechnung, gemeinsames Questziel, relevante Rückfragen, Proviant/Pfeile als passende Regalware, gesammelte Ressourcen sinnvoll ankaufbar, Hinweis/Bestätigung bei Verkauf zuletzt gebundener Lernquelle. Ladenzeiten für typisierte und ältere öffentliche Händler gleichwertig, private Deals erhalten. Übrige bestätigte UI-/Lokalisierungsanschlüsse vervollständigen.

## Arbeitsvorgaben für die im Audit offenen kleinen Regelentscheidungen

Die folgenden Empfehlungen sind die Arbeitsannahmen für diesen Auftrag; bei echtem Kanonkonflikt oder wesentlich größerer Designentscheidung diese separat melden und die übrige Umsetzung fortführen.

- **E1/G1:** Keine Klassen-/Ausrüstungssperren. Nur explizit waffenabhängige Techniken benötigen passende Waffe, Munition und Hände; ungebundene Fähigkeiten bleiben frei. Echte qualifizierte Praxis zählt, nicht bloßer Besitz, kein doppelter Stilbeleg.
- **E2/E6:** Nur tatsächlich getötete, noch nicht geplünderte Gegner lootbar, vereinbarte Bedingungen beachten. Bewussten Angriff auf Kapitulierte nicht heimlich verbieten, aber nie als Standardziel oder unabsichtliche Aktion; gleiche Regel für Einzel-/Kombipfad, keine doppelte Belohnung.
- **E3/G3/G4:** Reine Wachstumsentscheidung ohne PULSE, Zeit- oder zusätzlichen RNG-Zug, kurzer Annahmekommentar; Later ohne Zug. Vor endgültiger Klassenwahl bewusst neue Optionen aus substanziell neuen tatsächlichen Belegen erlauben, kein Gratis-Reroll, keine nachträgliche Änderung einer angenommmenen Klasse. Gemischte echte Weltaktionen bleiben PULSE-pflichtig; bestehende reine Lernregeln erhalten.
- **E4/E5:** Gefährlichen Rückweg bis zum echten Gefahrenpunkt erlauben, nicht hindurch teleportieren. Normale Pfeil-/Proviantangebote mit bestehenden Preisen, Beständen und Wirtschaftsschutz.
- **G2/G5:** Mobility budgetneutral zu einer eigenständigen agilen Wirkung machen, nur vorhandene Effektprimitive/Caps verwenden. Gleichartige taktische Sprints haben gleiche bestehende Rüstungskosten; gewöhnliche Reise/Schleichen nicht verteuern. Keine pauschale Rüstungsabwertung.

Kanon, Spielerhoheit, dieselben Engine-Handler für HUD/Freitext, echte NPC-Autonomie, Save-/Swipe-Schutz und bestehende Schutzbuchungen haben Vorrang. Kleine robust belegte Änderungen statt zusätzlicher Sondervalidatoren, redundanter UI oder Modelleingriffe. Keine große neue F/E-Balance, keine neuen Questfamilien, C/D-Ränge, Schlachtfelder, neue Assets oder App-Portierung; deterministische freie Einzelquarry und umfassendes Tagesleben bleiben Folgethemen.

## Prüfung und Abschluss

- Pro Teilpaket gezielte Rot/Grün-/Kontrasttests und die unmittelbar betroffenen Schutzfälle. `npm run test:quick -- <Filter> --list` vor Auswahl. Paket 1: `welt quests`; Paket 2: `kampf regeln handel`; Paket 3: `regeln spielerhoheit`; Paket 4: `quests handel buehne`. Innerhalb der Pakete bevorzugt konkrete Dateien wählen, bei berührten Schnittstellen `save` bzw. `vertraege` gezielt ergänzen; überlappende Teilmengen auf gleichem Stand nicht wiederholen. Neue Tests einem bestehenden Fachthema zuordnen, keine Assertion-Abschwächung.
- Zwei bis fünf kleine deterministische Kontrastfälle je relevante Regel (z. B. Warrior/Bogen, Rogue/STR-Langwaffe, AGI-/Precision-Praxis, Heavy/Light, beide Wechselreihenfolgen). Keine neue Massensimulation, keine bezahlten Provideraufrufe und keine neuen Naturtests.
- Jedes abgeschlossene Teilpaket regulär committen, sofort pushen und Remote-HEAD prüfen. Kurze Zwischenstände/Restmatrix auf main; keine mehrfachen langen Zwischenberichte.
- **Einmal Abschlussabnahme** am finalen A0-SHA: `npm run --silent test:release -- --json` und `npm run smoke:st:isolated` (aktuelle Standardkampagne, lokaler Mock); bei geänderten Modellverträgen aktuelle Offlineaufnahme mit campaign verify/engine/replay. Keine wiederholten Vollsuiten ohne neue relevante Produktänderung. Bei Fehler gezielte Korrektur/Nachprobe, Schlussstand nach relevanter Änderung vollständig belegen.
- Versionen, Verträge und Produktpaket gemäß Projektstandard konsistent halten, installierbares ZIP aus dem geprüften Schlusscommit (Hash, Inhalt/Asset-Grenzen). Keine persönliche Installation oder automatische Freigabe.
- Abschluss auf main in `05_CLAUDE_UMSETZUNGSBERICHT.md`: Restmatrix aller 19 MV + 12 GV + 2 CP mit U37-Abgleich, Änderungen, relevante Gegenbelege, Tests mit Anzahl/Dauer/Status, SHA, offene Entscheidungen und konkrete Nutzertestempfehlung. Register gezielt aktualisieren. Nicht erfüllte Punkte ausdrücklich begründen, nicht als abgeschlossen deklarieren. Anschließend unabhängiger GPT-Diffreview vor ausdrücklicher Freigabe.

**Beginne direkt mit der gemeinsamen Restmatrix und anschließend mit der Implementierung.** Kein weiterer separater Fachplan oder Freigabestopp pro Paket erforderlich, solange die obige Grenze gewahrt bleibt.
