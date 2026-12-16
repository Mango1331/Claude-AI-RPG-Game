# Phase I · GPT-Nachkorrekturen und Integrationscheckliste

[Übersicht](README.md) · [Vorherige Abnahme](07_UMSETZUNG_PHASE_I.md) · [Maschinenlesbarer Nachweis](phase1_abschluss.json)

> **Fortschreibung .297** · [Questtests I-B](09_PHASE_I_B.md) und [Integration II-A](10_PHASE_II_A.md) dokumentieren den erreichten Stand und die noch offenen Prüfungen der damaligen Checkliste.

## Stand und Grenzen

Remote-Abgleich vor Arbeitsbeginn am 15.12.2026 im Repository `Mango1331/Claude-AI-RPG-Game`.

| Branch | Ausgangscommit |
|---|---|
| `experiment/test-modernisierung` | `af80a175e586ec7d0b2340460f07b7b1a2364833` |
| `experiment/211-openrouter-helper-single-runner` (A0, .295) | `c7958ede8960a07794b1c5d13a6504baf937d4d3` |
| `main` | `5d9bf0056a56d0c2d2e529439f32d39dc37dc9ae` |

Der [Experimentiercommit](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/3bfbed87eb2ac71c24ed8d6c1aa5a1b576b5a430) ändert ausschließlich Testspieler, dessen Prüfungen und zwei Anleitungen. A0 und Questentwicklung bleiben getrennt. Keine Produktfreigabe, Versionsänderung, Paketierung, Phase II oder Referenzänderung. Sämtliche Spielproben liefen lokal mit Stubs oder aufgezeichneten Antworten. Keine Providerkosten.

## Änderungen gegenüber dem Review

- **K1** · [Arbeitsweise](../../01_ARBEITSWEISE_GPT_CODEX.md#abnahmestrategie), [Kanon §0](../../02_DESIGN_KANON.md#0-aktuelle-kompatibilitätsentscheidung) und [Übergabe](../../03_AKTUELLER_PROJEKTSTAND.md) verankern Desktop, fehlende Mobil- und Altstandspflicht, zwingende Kontinuität innerhalb der Version und gezielte Testauswahl ohne Doppelarbeit. Neubewertung erst mit ausdrücklicher Beta-Entscheidung. Auf A0 braucht Quick weiterhin Filter. Quick ohne Filter, Deep, Profil-JSON und der Bühnenspieler folgen dort erst nach Integration.
- **K2** · [TESTS.md](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/experiment/test-modernisierung/avereth-engine/docs/TESTS.md) von 230 auf 40 Zeilen gekürzt. Modern prüft Ausgabe, Weltzustand und Prompt-Fingerabdrücke. Die historischen Belege bleiben erhalten.
- **K3** · Auf dem Desktop bindet der Aktionseditor seine Kennungen in Auswahl und Eingaberevision ein. Ein Treffer irgendwo im Aufrufstapel war zu breit. Nur während der Aktion wird jetzt der unmittelbare Aufruf über `util.js` aus `action_composer.js` erfasst. Aufnahme mit echten UUIDs, Wiedergabe mit den zugehörigen Kennungen. Prüfung der Menge, Wiederholungen und tatsächlich persistierten Eingabekennung. Wiederherstellung auch bei Abbruch. Chromium-Aufrufstapel und Dateinamen bleiben eine Abhängigkeit. Keine Eingriffe in Würfe oder Spielentscheidungen.
- **Spieler** · Mara, Ivo, Linn, Bero und Tavi behalten ihre Motive. Der gemeinsame Prompt bevorzugt sinnvolle UI-Aktionen und lässt Freitext, Planwechsel und Ausstieg offen. Nur bei ausdrücklicher Zielwahl über `thenOpen` folgt auf „Buch schließen“ direkt die eindeutige Navigation zu Atlas, Inventar oder Spellbook. Identität und unveränderte Revision werden dazwischen geprüft. Die Demo benötigt für 14 Handlungen 13 Spieleraufrufe. Das ist keine Kostenprognose. Natürlichkeit und tatsächliche UI-Nutzung sind erst im Pilot beurteilbar.

## Lokale Bediennachweise

[Anleitung](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/experiment/test-modernisierung/avereth-engine/docs/KAMPAGNEN.md) · [Prüfbedingungen](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/experiment/test-modernisierung/avereth-engine/tools/st_live/live/campaign_paths.mjs)

Bei den ersten Gegenproben mit unveränderten alten Startchats konnte die Engine spätere typisierte Aktionen trotz korrektem Fold nicht nachbilden. Vor .284 gingen auch Laufzeitdetails in `actionPrefix` ein. Die sechs gezielten Proben erzeugen deshalb einen echten aktuellen Start mit gleichem Seed und verwenden eine kopierte Testhistorie vor der ersten Aktion. Der Startzustand ist synthetisch. Kein Importversprechen für alte Saves, keine nachträgliche Anpassung von Aktionshashes. Alle folgenden Eingaben laufen über sichtbare Steuerelemente. Der Prüfer liest den gespeicherten Chat je Schritt zurück und öffnet ihn zum Schluss neu. Engine-Replay vergleicht neue Ereignisse und Fold, Desktop-Replay zusätzlich Requests, Aktionen, sichtbare Ergebnisse und Save.

| Probe | Fachlicher Nachweis |
|---|---|
| `trade` | Teilmenge 2 von 5 Heiltränken plus 1 Manatrank, zwei Stapel beim Spieler, eine Transaktion, 380 → 312 Gold |
| `atelier` | Gemeinsame Vorschau mit zwei Änderungen, Verwerfen ohne Buchung, erneut planen, Stab wechseln und Rüstung ablegen in einer Eingabe. INT 46 → 47 und 9 freie Punkte. Eine Stunde Arcane Wave üben mit Fortschritt |
| `study` | Eigenes Handbuch vor Testbeginn, Lernziel eröffnet und 10 von 100 LP erreicht. Kein Nachweis eines vollständigen Fertigkeitserwerbs |
| `party` | Dann wartet in der Gilde, Sera bleibt im Folgemodus. Reiseentwurf im Atlas bestätigen, Ortswechsel nach Alderwatch tatsächlich gebucht. Keine neue Begleiteranwerbung |
| `guild` | Millpond-Vertrag vom Brett annehmen, Status aktiv und Schein erzeugt |
| `payout` | Mit erfülltem Katakombenvertrag zur Gilde reisen, abgeben und abschließen. Eine Transaktion mit 90 Gold und 450 XP |
| `battle` und `demo` | Ziel und Fähigkeit, tatsächliches Kampfergebnis und Ressourcen sowie Charakterstart, Freitext, Regenerate, Systembefehl und Buchwechsel |

**Einschränkung der Lernprobe.** Beim ersten Zug im Ashbridge-Testzustand fordert die Engine zusätzlich fünf Brettangebote an. Der allgemeine lokale Board-Stub liefert zweimal eine leere Liste. `board.failed` wird in Aufnahme und Wiedergabe sichtbar, während Lernziel, Sitzung, 10 LP und Speichern gelingen. Dieser Nebenpfad belegt keine erfolgreiche Brettgenerierung. Die beiden separaten Gildenproben starten mit bekannten Verträgen. Nach der Questintegration die Lernprobe mit gültigen Angeboten des dann aktuellen Vertrags wiederholen und die leere Antwort gezielt als Fehlerfall prüfen.

## Abschlussprüfungen

| Prüfumfang auf Commit `3bfbed87` ohne lokale Änderungen | Ergebnis |
|---|---|
| Quick | 170/170 in 20 Dateien, 40,0 s |
| Tools einschließlich Browser-, Rollen-, Budget- und Abbruchschutz | 283/283 in 47 Dateien, 84,6 s |
| Fehlerexperimente M1–M18 | 18/18 am erwarteten Schutzfall erkannt. Je Mutation in einem lokalen Git-Export gezielt die erste bekannte Quick-Prüfdatei ausgeführt und Teststelle und Fehlerstatus abgeglichen. Der unveränderte Satz lief einmal grün |
| Auswahl und Berichte | Deep listet 645 eindeutige Dateien und zwei Vollvergleiche. Doppelfilter vereinigt, unbekannter Filter zurückgewiesen. Beide Profilberichte mit vollständiger Commit-ID, ohne Skip, TODO oder Abbruch |
| Prozesskontrolle | Prozessabbruch durch SIGTERM, Exit 0 ohne Bericht und fehlendes Programm (ENOENT) jeweils als `aborted` gewertet |
| Aufnahmekontrolle | Fünf isolierte Änderungen an einer Kopie der Demo erkannt. Fehlendes Ende, andere Rolle, fehlender Save-Nachweis, geänderter ST-Pin und verändertes Navigationsziel |
| Spieler | 8 Aufnahmen, 62 Entscheidungen, 18 erfasste Spielereingaben und 17 Editor-UUIDs. Alle acht unabhängig in der Engine und am Desktop reproduziert. Einschränkung zum Board-Stub siehe oben |
| Host und Dokumentation | Isolierter `stage`-Smoke 55/55. Registerprüfung mit 209 Einträgen und 493 Entscheidungen bestanden |

Die Laufzeiten entstanden bei parallelen lokalen Prüfungen und dienen keinem Geschwindigkeitsvergleich. Die Prüfungen zum Kostenlimit verwenden simulierte Antworten und Fehler. Es gab keine externe Abrechnungsprobe.

Kein erneuter Voll-Release. Der [frühere Release-Nachweis](07_UMSETZUNG_PHASE_I.md) bleibt für seinen damaligen Stand bestehen. Die Nachkorrekturen liegen außerhalb von Produkt, Referenzen, Profilsteuerung und Release-Testbestand. Der gemeinsame Stand erhält nach Questintegration eine eigene Abnahme.

## Nach gesonderter Questabnahme

- [ ] Remote-HEADs neu lesen, freigegebenen Queststand und Experimentierdiff abgleichen. Insbesondere Profile, neue Testpfade, ST-Editor, UI-Texte und Verträge prüfen. Getrennt integrieren und dokumentieren.
- [ ] Am gemeinsamen Stand die gezielten Bedienproben mit frischen Dateien aufnehmen, `engine` und `replay` vergleichen. Bei Editor- oder Chromium-Wechsel direkte und verschachtelte Aufrufe, Fremd-UUIDs, Mehr-/Minderverbrauch, Abbruch und Wiederherstellung prüfen. Bei abweichendem Produkt- oder Promptstand die ursprüngliche Toolversion für alte Arbeitsaufnahmen verwenden.
- [ ] Gildenproben gegen das neue Brett ersetzen oder anpassen. Einen Vertrag durchgehend von Annahme bis Erfüllung und Auszahlung spielen. Verfrühte, falsche und doppelte Abgabe, Save/Reload, Revision und Belohnungen prüfen. Zusätzlich Einladung, Gruppenentscheidungen und längeren Lernverlauf prüfen, soweit die integrierten Änderungen diese betreffen.
- [ ] Einmal Release mit Batch und Modern plus isolierte ST-Standardkampagne auf dem gemeinsamen Abschlusscommit. Tools für den Spieler gesondert prüfen oder bei Bedarf Deep statt Release und Tools. Keine erneute Ausführung enthaltener Teilmengen. Abweichungen prüfen, keine automatische Referenzfortschreibung.
- [ ] Vor dem ersten Pilot explizite Entscheidung über Kampagnen, Zug- und Schrittgrenzen, Modelle je Rolle und Kosten. Rollen und Reparaturpfade, Modellkennungen, Preisgrenzen pro Aufruf, Gesamtlimits für Aufrufe, Tokens und USD, Provider-Abrechnung und Stopp bei unbekannter Abrechnung gegen den dann aktuellen Anbieter prüfen. Schlüssel nur im freigegebenen Prozess. Offene Reservierungen vor jeder Fortsetzung manuell abgleichen. Erst nach Freigabe klein beginnen und die erste Aufnahme offline reproduzieren, bevor weitere Läufe oder eine neue Referenz erwogen werden.
