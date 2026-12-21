# WE-02/03 und Atlas .334

Prüfstand 702691e5 auf 4a06d129. In W3 und danach fehlte bei einem unbekannten festen Reich weiterhin die erste Reiseoption. Eine schriftliche Ortsmeldung ohne übergeordneten Ort übernahm den Standort des Lesers.

Der Reisekatalog bietet angrenzende Reiche an gemeinsamen Straßenknoten mit geschätzter Dauer an. Die Auswahl gibt nur einen Reiseauftrag zur Grenzregion auf der anderen Seite. Der vorhandene GO-Pfad prüft und bucht Fahrtzeit, PULSE-Halt und Ankunft. Die Karte legt beim Blättern keine Orte an. Fehlt auf einer Reise ins Ausland die Ausgangskoordinate, schätzt die Engine ab dem letzten bekannten Kartenpunkt im Ausgangsland. Ohne verwertbaren Kartenpunkt oder direkte Grenzverbindung gibt es keine neue Abkürzung.

Unbestätigte schriftliche Hinweise und Gerüchte über Sites ohne Elternort oder Kartenidentität durchlaufen den Thread-Pfad. Eine Wahl über den unbestätigten Namen allein führt zur Rückfrage. Ein genauerer Bericht kann den Ort weiter regulär zuordnen. Die Änderung migriert keine älteren Falschbuchungen. Sie trifft keine Aussage über Fahrpläne, den wirklichen Verlauf einer Fähre oder die Glaubwürdigkeit von Prosa.

## Belege

Aus dem Produktverzeichnis mit `node /workspace/fpass/beleg-sight/reise.mjs` gegen die archivierten b.chat.jsonl.gz aus openrouter-20261220-world-explorer-334. Die Engine verarbeitet die damaligen Befehle und Extraktionen. Es gab keine neuen Modellaufrufe und keinen UI-Livetest.

- Mara M269/270 mit Originalplan ohne relation und unverändertem Extrakt. PULSE hält sie nach 508 von 650 Minuten in Duskreach. Valedorn Crown bleibt unbekannt. Die geprüfte Menüauswahl der Fortsetzung mit kontrolliert ausbleibendem zweiten Halt bucht die restlichen 142 Minuten nach Reedmere im Zielreich. Ohne ersten Halt führt die Menüauswahl zum gleichen Ziel für 650 Minuten. Crownheart bleibt unbekannt.
- Ivo M286 mit Originalextrakt. Ravenhill beacon, Twelford wardstone und the Grey Sister bleiben einzeln als Hinweise erhalten. Es gibt keine drei lokalen 15-Minuten-Ziele. Jeder unmittelbare GO mit dem ungesicherten Namen liefert eine Rückfrage ohne Ereignisse.
- `node tools/test_profile.mjs quick -- mv317_world.test.js ap01_place_integrity.test.js living_world.test.js local_travel.test.js action_input.test.js` ergab 55/55. Zwei neue Tests decken Menü, alten Plan, Wissen, Uhr und spätere Zuordnung ab. Siehe reise.log und reisetest.log.

## Atlas-Nachprüfung

Der Release-Lauf fand in stage_atlas.test.js:81 fehlende Schlüssel. Die allgemeinen Routen enthielten die Anreise, der Detailatlas suchte sie jedoch allein an bereits bekannten Zielorten. Der Atlas zeigt Grenzrouten nun am Ausgangsort und direkt auf der Weltkarte beim Auswählen eines benachbarten Landes. Der Klick aufs Land bleibt auf der Weltkarte. Erst der zusätzliche Klick auf das Reiseangebot gibt einen Entwurf an die vorhandene Reiseoberfläche.

Lokaler Chromium-Lauf mit abgefangenen Anfragen und echten Produktdateien. Der zusätzliche Browsertest weist bei archiviertem User30-Stand die auswählbare Duskreach-Reise mit 495 Minuten nach. Er prüft, dass beim Betrachten keine Aktion ausgelöst wird und anschließend der passende Reiseschlüssel beim Host ankommt. Siehe atlas/13-border.jpg und atlastest.log. Die fünf Dateien stage_atlas.test.js, stage_atlas_round2.test.js, stage_atlas_round3.test.js, stage_world.test.js und living_world.test.js bestanden 33/33 Prüfungen, einschließlich der unveränderten ursprünglichen Regression.
