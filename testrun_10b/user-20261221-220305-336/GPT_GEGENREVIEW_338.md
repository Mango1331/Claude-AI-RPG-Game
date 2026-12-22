# GPT-Gegenreview .338 · Abschluss der U42-Korrekturen und PULSE B

22.12.2026 · [Codex-Korrektur .338](KORREKTUR_338.md) · [GPT-Befunde .337](GPT_GEGENREVIEW_337.md)

**GPT-GO für den nächsten persönlichen Usertest auf .338. Kein weiterer Korrektur- oder Forschungsauftrag vor dieser Spielprobe empfohlen.** Keine allgemeine Produktfreigabe, keine Bestätigung der tatsächlichen lokalen Installation.

Remote geprüft: main vor Review `48278861aa3593f13c2eb955c8468e96db26c7ee`; A0 `experiment/211-openrouter-helper-single-runner` auf [111e71faa3448f208d3ee97c64195a75ffc1a103](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/111e71faa3448f208d3ee97c64195a75ffc1a103). Ein Produktcommit ab a837d255, 20 geänderte Produkt-/Testdateien. Manifest 4.3.0-c.6.6.338. D2, Lore, Preset sowie Planner/Extractor nicht geändert. ENT-538 als Nutzerentscheidung und Umsetzung im Register vorhanden.

## GPT-337-01 · Bestanden

Der gemeinsame [Gruppenresolver](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/111e71fa/avereth-engine/src/v4/group_combat.js) trennt vorheriges Abwarten (hold/parley/take_cover) von Flucht bzw. Kapitulation, und revidiert ersteres nur bei gültiger Provokation der konkreten Gruppe. Die Kampfkopie verwirft den überholten passiven Intent für tatsächlich beteiligte passende Gruppenmitglieder, vor den NPC-Entscheidungen; die Vorschau verändert die Ursprungsdaten nicht. Bei bereits laufendem Kampf können auf einen legalen Angriff auch noch wartende Gruppenmitglieder eintreten, nicht bei fehlenden MP. Dungeon-Bindung berücksichtigt Instanz, Ebene, Zyklus und Slot.

Eigene isolierte Gegenprobe (tatsächliche groupJoiners, tacticalHere, waitingCompany und reconsiderCompany des Endcommits; ursprüngliche A3-M12-Entity-/Positions-/Intent-Ereignisse aus chat.jsonl.gz, kein kompletter Fold):

| Szenario | now | later |
| --- | --- | --- |
| hold, parley, take_cover (jeweils Angriff auf Goblin 1) | Goblin 2 und 3 | – |
| flee / surrender | – | – |
| Kein Spielerangriff bei hold | – | – |
| Unabhängige neutrale Gruppe | – | – |
| Ein Gruppenmitglied verborgen, anderes volle Deckung | – | – |
| Spieler verborgen, Goblin 2 unaware, Goblin 3 aware | Goblin 3 | Goblin 2 |
| Angriff auf bereits aktives Gruppenmitglied, zwei Wartende | Goblin 2 und 3 | – |

Für die drei passiven Intents werden die überholten Intents der Gruppe auf der Kampfkopie gelöscht; Ursprungszustand bleibt unverändert. Flucht/Kapitulation bleiben unverändert. Die .337-Gegenprobe mit 0/2 Reagierenden ist somit am gemeinsamen Resolver geschlossen.

Die [Codex-Originalreplays](nachweis-338/cases.log) sichern darüber hinaus den tatsächlichen Kampfeinstieg: A3 drei Goblins handeln, B3 zwei Imps handeln, U42 drei Imps reagieren. Flame Lance bleibt Einzelziel. U42 Arcane Wave zeigt zunächst einen Gegner im Wirkungsband und drei Reagierende, die beiden anderen schließen aufgrund ihrer höheren Initiative vor dem Schlag auf. [Reh-Gegenprobe](nachweis-338/prey.log) belegt Flucht statt pauschaler Aggression. [ST-Endprobe](nachweis-338/abnahme/run.json) mit A3 tatsächlich an der Bühne gesendet: drei Gegner und PC, HP 80→32, MP 72→58, keine Browserfehler, kein Modellaufruf, Reload identisch. Insbesondere das stärkere Gruppengefahrenprofil ist jetzt ein erwünschter realer Balance-/Spielgefühlpunkt, nicht ein nachgewiesener technischer Fehler.

## GPT-337-02 · Bestanden

Der produktive [PULSE-Code](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/111e71fa/avereth-engine/src/v4/pulse.js#L936) überspringt für gewöhnliche zulässige Szenen die gesamte Ziehung vor der Wahrscheinlichkeitsrechnung; die Auth bleibt erhalten, reason=narrator, rolled=false. Force ist in content/rules.json null (gezielte Testfixtures ausdrücklich ausgenommen). Testweise isolierter Aufruf des tatsächlichen settle-Funktionskörpers mit kontrollierten Randbedingungen und markierter Ziehgrenze bestätigt: Wildnis/Street erreichen keinen Würfelpfad, Reise/Rast/Dungeon/gebundene Jagd und expliziter Testfixture erreichen weiterhin ihren Würfelpfad. Diese Probe ist eine Verzweigungsprüfung mit Stubs, keine eigenständige Reise- oder Pause-Simulation.

Die Einbindung local_context/local_danger ist korrekt mit reason=narrator statt einem falschen offenen Fenster vereinheitlicht. Envelope/Autoritätsgrenzen und Explizitheit einer Attacke bleiben bestehen. Keine globale governs-Abschaltung, keine künstliche Fortschreibung der gemeinsamen PULSE-Serie. Die geänderte Welt-Telemetrie erzeugt für gewöhnliche Szenen auch kein pulse.outcome mehr. Positiv: zwei reale Konsumenten des alten rolled-Flags in Counter und Guild wurden ebenso angepasst; Routineaktionen bleiben lokal ohne unnötige Modellaufrufe und offene Ereignisse weiterhin narrativ.

[Codex-Kettenprobe](nachweis-338/chain.mjs) und [Originalprotokoll](nachweis-338/chain.log) selbst gelesen: feste Kampagnensaat 32, reguläre Würfel ohne force. Reise durch Hindernis nach 7 min gestoppt, mit journey.continue insgesamt exakt 140 min. Vier normale Szenen lassen Außenserie 3 und gesamte PULSE-Historie unverändert. Rastunterbrechung nach 45 min, 11,55 bei 18 Prozent; Außenserie 0, anschließend nach erneuter Wahl der Restzeit insgesamt 180 min, Außenserie 1. Reise- und Rastanschlüsse sind damit technisch nachgewiesen. Die reguläre PULSE-Frequenz im langen persönlichen Spiel bleibt ausdrücklich offen. Lokale Initiative in passendem gefährlichem Gebiet, echte Angriffsabsicht, Reload und Gegenproben sowie Dungeon-Besetzung sind in der gezielten Testauswahl enthalten.

## Abnahme / Installation

Codex: 282/282 gezielte Tests plus 5/5 Dungeonprüfungen, 0 Fehler/Skip, drei archivierte Fälle einschließlich Einzelflächen-Gegenproben, ST-A3-Smoke, Paketprüfung. Relevante Test-Assertions und Protokolle unabhängig gelesen; keine vollständige Wiederholung der 287 Tests oder des ST-Endlaufs durch GPT, keine neuen Provideraufrufe. Eigene Prüfungen beschränken sich bewusst auf die entscheidenden Codepfade und die beschriebenen isolierten Gegenproben. Kein neuer freigaberelevanter Befund.

[Paketdaten](nachweis-338/install.json): Avereth-4.3.0-c.6.6.338-111e71fa.zip, 1244 Git-Dateien und vier Zugaben, Codex-CRC/Git-Blob-Prüfung bestanden, SHA-256 e85c5700695c3ea9ecb329404ad82fdbde5bb515b5afe97646b4bc3ac1758153. Paket nicht selbst lokal installiert. Vollständigen Erweiterungsordner ersetzen, ST neu starten, D2/Lore/V4-Preset beibehalten, frischen Chat beginnen; keine notwendige Karten-/Preset-/Lore-Neukonfiguration bei bereits korrekter Zuordnung.

## Persönlicher Test

Freie Welt ohne Gildenpflicht, neues Gebiet, spontane Kontakte und Spuren verfolgen, bei Gelegenheit natürliche Ruine/Lager, gezielte Populationenjagd, sinnvolle Rast und Reisen, Gruppenreaktionen, Bedienbarkeit und normale Swipes beobachten. Nicht künstlich Ereignisse erzwingen. Gruppen können nun vor der eigenen Initiative tatsächlich Schaden verursachen; persönliche Balance bewerten. Beobachten, ob B langfristig lebendig genug ist und ob Reise/Rast sinnvoll unterbrochen werden, nicht aus wenigen ruhigen Zügen eine neue PULSE-Architektur ableiten. Kein weiterer bezahlter oder langer technischer Test vor dem persönlichen Feedback.

**Status: .338 technisch GO zum persönlichen Usertest.** Dokumentationsreview auf main, kein Produktcode geändert.
