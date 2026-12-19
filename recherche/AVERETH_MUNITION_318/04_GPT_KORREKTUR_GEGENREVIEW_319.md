# Avereth .319 – unabhängiger GPT-Korrekturgegenreview

Stand 19.12.2026 · Produktbranch `experiment/211-openrouter-helper-single-runner` · Build `4.3.0-c.6.6.319` · geprüfter Produktcommit [66a0deec](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/66a0deece3d8e7505f6f1af1c9cfbc84e0c1f973), Basis .318 `01a877507fe7906882a56f63a0aae2167e623f68`. Dokumentation vor Gegenreview: `d8b88357d5fa487eee17816c76c27a320d3de0b6`.

Grundlagen: [02 GPT-Gegenreview](02_GPT_GEGENREVIEW.md), [03 Claude-Korrekturbericht](03_CLAUDE_KORREKTUREN_319.md). Kein Produktcode geändert, keine neuen Balanceentscheidungen, keine Modellaufrufe.

## 1. Abnahme der fünf Befunde

Die 16 geänderten Dateien wurden auf dem konkreten Commit gelesen bzw. lokal mit verifiziertem Git-Blob übernommen; die gezielten Tests liefen auf diesem Stand mit unveränderten Abhängigkeiten aus dem lokalen .318-Prüfstand.

| Befund | Gegenprüfung | Urteil |
|---|---|---|
| CP318-01 | `orderedPhase`, geordnete Validierung, Reserve-Sorten im Composer. Nachfüllen vor/nach Angriff, nur eine Nebenaktion, richtige Bestände und keine zusätzliche Ressourcenkosten; auch Spezialmunition. | Behoben für regulären Köcher, neuer Sonderfall G319-03. |
| CP318-02 | `validatePhase` führt `ammo` beim Hinterhalt mit; `worldUse` nutzt `ammo_active`. Tatsächlicher Hinterhalt und Schuss auf Gegenstand getestet. | Behoben. |
| CP318-03 | Erzähltes Gebot in `world.js` sowie Buchung über `bookSale` gesperrt: kein Gebot, kein Verkauf, kein Goldgewinn. Sperre auch im zentralen Verkaufsweg. | Behoben. |
| CP318-04 | Gemeinsames `ammoFromName` und Engine-Preis über `world.js`: feine E-Pfeile (8 Gold/Stück), feiner F-Köcher (40 Gold, 25 Plätze), Ausrüstung nach Kauf; Frost-Profil geprüft. | Teilweise behoben; G319-01/02 unten. |
| CP318-05 | Markierung pro Treffer, Ablauf am Ende des nächsten eigenen Zugs. Frost und Barbed erhöhen nachweisbar den Folgeschaden gegenüber dem unmarkierten Ziel. Kein DoT für Barbed. | Behoben. |

## 2. Unabhängige zusätzliche Gegenproben

Alle drei Befunde wurden lokal am Produktcode reproduziert, auf echten Resolverpfaden (synthetische, deterministische Ausgangszustände; kein persönlicher Run). Keine neue Großbaustelle.

**G319-01 – Normale Pfeile können erzählt gekauft, aber nicht verschossen werden (relevant für F/E).**
- Auf dem C-Pfad: Händlerangebot für `Arrows`, `Standard Arrows` bzw. `Common F-Rank Arrow`, jeweils ein Stück zu 1 Gold. `applyWorld` erfasst Angebot, `tradeDraft`/Validierung und `playerTurnV4` buchen Kauf erfolgreich.
- Nach dem Kauf besitzen die Objekte den jeweiligen Namen, aber kein Ammo-Profil; `objectSort` liefert null und `heldAmmo` bleibt leer. Kontrollfall `Fine E-Rank Arrow`: Engine-Preis 8 Gold, Ammo-Profil, Bestand der richtigen Munitionssorte +1. Singular `Standard Arrow` wird korrekt als Vorlage erkannt.
- Ursache: `ammoFromName` lässt gewöhnliche F-Pfeile absichtlich auf dem Vorlagenpfad; `objectSort` erkennt dort via `gearOf` nur exakte Namen/IDs. `tableKey` erkennt zwar `Standard Arrows`, aber das macht den gekauften Gegenstand noch nicht zu Munition. Generische Namen ohne Tabelle bleiben zudem beim erzählten Preis.
- Minimalmaßnahme: eindeutige normale Pfeilnamen (Singular/Plural, common F) an die kanonische Standardpfeilvorlage bzw. ihren Warenschlüssel binden; 1 Gold, +0, kein Effekt. Keine freie Effektzuweisung über Fantasienamen. Tatsächlicher Kauf, korrektes Laden/Verbrauch und Stückpreis gegentesten.

**G319-02 – Kanonischer magischer Köchername verliert seinen Effekt im erzählten Angebot.**
- `quiverProfile(F, superior, quiver_deep)` → `quiverName`: `superior F-Rank Quiver (Deep Quiver)`. `itemProfile` desselben Namens liefert leeres `effects`.
- Auf dem C-Handelspfad wird das Angebot folglich auf `superior F-Rank Quiver` ohne Effekt zum Richtpreis 90 Gold umgeschrieben. Ursache: `ammoFromName` entfernt Klammerzusätze vor der Effekterkennung, obwohl `quiverName` genau dort den Effekt ausgibt.
- Minimalmaßnahme: kanonischen erlaubten Effektzusatz auslesen, Qualitäts-/Rangregeln beibehalten, Profil und Preis mit dem Regal abgleichen. Auch C-Everfull testen, unter C weiterhin gesperrt.

**G319-03 – Voller Spar-Köcher kann Angriff + Nachfüllen komplett verwerfen.**
- Kontrollierter Kampf mit exceptional F-Köcher (`quiver_thrift`, 15 % Erhalt), 40 Standardpfeilen geladen, 4 in Reserve, Runde 3. Encounter-ID deterministisch auf einen gültigen Erhalt-Wurf gewählt; kein Produktpatch.
- HUD-Validierung akzeptiert Angriff → Nachfüllen, da die Vorschau einen verbrauchten Pfeil abzieht. Ausführung erhält den Pfeil; Köcher bleibt voll. `refillQuiver` meldet `His quiver is full.`; der gesamte Zug wird abgelehnt (keine Angriffsrecords, kein Bestandsverbrauch).
- Minimalmaßnahme: erwartbar gültigen Hauptangriff beibehalten, wenn der aufgrund des Schusses geplante Nachfüllschritt durch einen tatsächlich erhaltenen Pfeil keinen Platz hat; die Nebenaktion meldet dann, dass nichts nachzufüllen war. Keine zusätzliche Aktion schenken, keine Pfeile erzeugen. Vorsätzliches Nachfüllen eines vollen Köchers vor dem Schuss bleibt unzulässig.

## 3. Testnachweis und Grenzen

- 121/121 bestehende gezielte Engine-Tests plus 6/6 neue `cp318_review.test.js`: insgesamt **127/127**.
- `node --test --test-skip-pattern='Composer:' tests/ui/ammo318_ui.test.js`: **4/4** Modell-/Oberflächentests ohne Browser bestanden.
- Drei neue Gegenproben oben zeigen Restfehler, nicht Bestandteil der grünen Regressionstests.
- Claude meldet 1.174/1.174 Release-Tests (171 Dateien), 80/80 isolierte ST-Kampagne und 5/5 Ammo-UI inkl. Chromium. Diese vollständigen Suites, das ZIP und dessen Prüfsumme sind hier nicht unabhängig erneut ausgeführt bzw. verifiziert; der Browser-Test war nicht Bestandteil der eigenen Abnahme.
- Keine neue Simulation/Balancebewertung. Die persönliche Installation bleibt unverändert.

## 4. Empfehlung

Die Korrektur ist substanziell und verbessert .318 überzeugend. Drei eng begrenzte Randfälle, davon G319-01 ein normaler erzählter Kaufpfad, sprechen für einen einzigen kleinen Abschluss-Hotfix vor dem nächsten längeren Bogen/Rogue-E-Usertest. Kein erneuter Architekturauftrag, keine neuen Simulationen, kein neuer Mechanikumfang. Für den rein mechanischen Händlerweg mit normalen Köchern ist .319 bereits sinnvoll spielbar. Die Felder Preis/Bonus/Effekt und die wiedergewinnbaren Pfeile sollen anschließend im persönlichen Spiel bewertet werden. Keine automatisch erteilte Nutzerfreigabe.
