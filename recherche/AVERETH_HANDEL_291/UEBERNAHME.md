# Handel .291 auf A0 · Übernahme am 15.12.2026

**Der Nutzer hat den überarbeiteten Handel nach positivem GPT-Review freigegeben.** Die reguläre Entwicklung läuft auf `experiment/211-openrouter-helper-single-runner` mit Build `4.3.0-c.6.6.291` weiter. [Produktcommit `c1ab5d84`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/c1ab5d84f2036046889426d438efbcb613598616) · [Installationspaket für SillyTavern](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cedc7aef047655cba55b608a4596893874ba9ac7/recherche/AVERETH_HANDEL_291/Avereth-291-ST.zip) · [HANDEL-19](../../ideenregister/REGISTER.md#handel-19) · [ENT-486](../../ideenregister/REGISTER.md#ent-486)

## Herkunft und Umfang

| Remote-Branch | Vor der Übernahme | Ergebnis |
|---|---|---|
| `main` | `44ed949f9bb5115da00adeb3c2e41bfd23b7fe57` | Dokumentation, Belege und Paket |
| `experiment/211-openrouter-helper-single-runner` (A0) | `bc4de7331ba1bf06d8bac366860411d689489c7f` | `c1ab5d84f2036046889426d438efbcb613598616` |
| `experiment/290-ui-stage` | `52a197ec1e58612e0ff33ba2f5db356296ed1939` | unveränderte Referenz |
| `experiment/291-trade-stage` | `0c17b4f766ffc5d3c6088d71f807ee9d72190d1a` | unveränderte Freigabereferenz |

A0 war direkter Vorfahr des freigegebenen Stands. Die Gegenprüfung ergab 0 eigene und 108 eingehende Commits. Darin stecken die bisher auf A0 fehlende Spielbühne IV Plus und die vier darauf aufbauenden Handelscommits. Der Fast-Forward erhält die Historie mit Engine, Oberfläche, Anprobe, Animationen, Dienstleistungen und Tests. [Seit der Freigabe](https://github.com/Mango1331/Claude-AI-RPG-Game/compare/0c17b4f766ffc5d3c6088d71f807ee9d72190d1a...c1ab5d84f2036046889426d438efbcb613598616) änderten sich ausschließlich die Buildnummer in `src/util.js`, `manifest.json` und `package.json` sowie zwei Anleitungen. Die während der Abnahme auf `main` eingegangenen Atlas-Commits `7b8acaef` und `f3719fc5` sind in der Dokumentationsbasis enthalten. Die parallelen Arbeiten an Atlas, Quests und Charakterbuch bleiben unberührt.

## Geltende Regeln

- Beim automatischen Ankauf bringen Monsterressourcen **75 Prozent**, auf ganze Gold gerundet. Ausrüstung und gewöhnliche Handelswaren bringen **50 Prozent**, abgerundet. Ein belegter niedrigerer Kaufpreis begrenzt die Berechnungsbasis. Der Mindestbetrag für eine geeignete Ware beträgt ein Gold.
- Die Preisberechnung folgt der Rangfolge aus den Inhalten. Explizite Listenpreise und bestehende Marktfaktoren haben Vorrang. Sonst liefern gespeicherte Werte oder das Artikelprofil den Preis. Berechenbarkeit bedeutet keine automatische Verfügbarkeit im Laden.
- Vollständig ausverkaufte Standardlose können beim selben Händler am selben Ort frühestens nach 1.440 Spielminuten wieder erscheinen. Teilverkäufe lassen den Restbestand stehen.
- Die Bühne bucht eindeutige Routinegeschäfte und fest bezifferte Dienste über die bestehende Engine. Die Zahlung für Unterricht, Unterkunft oder Essen löst die Folgehandlung nicht aus. Eine geeignete Sofortbehandlung kann direkt heilen. Feilschen und Sonderabreden bleiben im Gespräch.

[Preisvergleich und Einzelfälle aus dem Review](PRUEFBERICHT.md) · [Ankauf und Bestände](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/c1ab5d84f2036046889426d438efbcb613598616/avereth-engine/src/v4/counter.js) · [Preisberechnung](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/c1ab5d84f2036046889426d438efbcb613598616/avereth-engine/src/v4/items.js)

## Abnahme auf `c1ab5d84`

| Prüfung | Ergebnis |
|---|---|
| Vollständiges Core-Profil · `npm run test:core` | 4.222/4.222 in 430 Dateien, keine übersprungen |
| Vollständiges UI-Profil · `npm run test:ui` | 457/457 in 81 Dateien, keine übersprungen |
| Gezielte Handels- und Integrationstests | 288/288, keine übersprungen. Dieser Lauf überschneidet sich mit den Gesamtprofilen. |
| [SillyTavern 1.19.1 und Chromium](ST-A0-291.json) | 10/10 Prüfungen. Sieben direkte Aktionen mit neun Buchungen, null Modellanfragen und keine Seitenfehler. |
| [Archivprobe](pruefe-archiv.mjs) | Fünf Preisvergleiche und sechs Buchungen aus früheren Kampagnen. Nach Abzug der Commitkennung identisch mit der [Freigabereferenz](Archivproben.json). |

[ST-Handelstest](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/c1ab5d84f2036046889426d438efbcb613598616/avereth-engine/tools/st_live/stage_counter.mjs) im isolierten Testprofil mit lokalem Modellersatz. Geprüft wurden Kauf und Rückverkauf, Monsterressourcen, zwei Rüstungen, Unterricht, Behandlung und Tränke. Doppelklick und Neuladen des Chats erhielten die einmalige Buchung. Die Gesprächsoption übernahm den Freitextentwurf ohne Buchung. Keine kostenpflichtigen Modelltests.

Für die Paketprüfung wurde in einer temporären Kopie des ST-Testwerkzeugs nur die Installation ersetzt. Sie entpackte den Erweiterungsordner direkt aus dem ZIP, ohne die üblichen PULSE-Vorgaben für Testkampagnen einzusetzen. Alle 344 installierten Erweiterungsdateien stimmten bytegenau mit dem Git-Stand überein. Mit denselben Prüfungen lieferte das Paket ein zum ersten ST-Lauf bytegleiches Ergebnis.

<details>
<summary>Gezielten Lauf in avereth-engine wiederholen</summary>

```sh
node --test tests/ui/stage_guild.test.js tests/v4/*trade*.test.js tests/v4/*gear*.test.js \
  tests/v4/arch1_offers.test.js tests/v4/patch72_items.test.js \
  tests/v4/user29_ap2_paid_treatment.test.js tests/v4/stage_guild_routine.test.js \
  tests/v4/rank_content262.test.js
```

</details>

## Beobachtungspunkte für spätere Usertests

Diese fünf Fragen bleiben für die Spielpraxis offen. Sie stehen der Übernahme nicht im Weg.

1. Wie viel Gold bringen gewöhnliche Gegnerwaffen im Lauf einer Kampagne?
2. Wie entwickeln sich Preise und Kaufkraft auf höheren Rängen?
3. Reichen die Restbestände bei teilweise verkauften Losen aus?
4. Erkennt die Bühne Händler auch bei frei erzählten Besuchen zuverlässig?
5. Passen direkte Handelsbuchungen und anschließende narrative Ereignisse zusammen?

## Lokales Update von .290 oder der Handelsprobe

1. SillyTavern schließen und den bisherigen Ordner `avereth-engine` einschließlich eigener Medien außerhalb von `extensions` sichern.
2. Aus dem [Paket .291](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cedc7aef047655cba55b608a4596893874ba9ac7/recherche/AVERETH_HANDEL_291/Avereth-291-ST.zip) den vollständigen Ordner `avereth-engine` nach `SillyTavern/data/<Benutzer>/extensions/avereth-engine/` einsetzen. Eigene Medien übernehmen. Karte, Narrator-Vertrag (.288), Preset und Lorebook bleiben unverändert.
3. ST neu starten, den Browser mit **Strg+F5** aktualisieren und die Versionsanzeige `4.3.0-c.6.6.291` prüfen. Alte Kampagnen behalten und für die Probe eine neue beginnen. Bei einem anwesenden Händler **✦ Bühne → Handel** öffnen.

Das frühere [Versuchspaket](README.md) zeigt noch .290. Das neue ZIP enthält die Laufzeitdateien von A0 und unveränderte Importdateien. Alle 349 Einträge wurden auf Lesbarkeit und eindeutige Pfade geprüft, die 348 Nutzdateien gegen `SHA256SUMS.txt` und die Erweiterungsdateien zusätzlich gegen den Produktstand.

SHA-256 für `Avereth-291-ST.zip`
`f4fe3663fc3c72cdb85fde5eca4b1c54e8df0bfe83e13f71038f479763666c6a`
