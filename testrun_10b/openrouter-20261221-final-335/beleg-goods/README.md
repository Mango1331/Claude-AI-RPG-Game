# Handel · GPT-D2-04 und W3

Produktänderung `12d5bb4436c0c31c7b77152b65025949767f8da5` auf `1e330921`. Keine Preisänderung. Die bestehende Bewertung liefert den Tarif für die tatsächlich gewählte Menge in Regie und Oberfläche. Neue Verkaufskarten prüfen die darin gespeicherten Angebotszeilen, Parteien, Mengen, Bedingungen und Summen vor der Buchung erneut. Belege zeigen die tatsächlich verbuchten Gegenparteien und Summen. Der Erzähler erhält die Korrektur bei einer fälschlich als Geschenk gemeldeten Handelszahlung. Besitz und Erinnerungen sind ein eigener Arbeitsteil.

## Ergebnisse

| Originalquelle | Nachspiel der archivierten Antwort | Getrennte Kontrollhandlung |
| --- | --- | --- |
| D2 IrisR M25–28 | Für Hunter B, zwei Hauer und ein Fell nennt die Regie 10 Gold. Das unvollständige Gebot bleibt offen. Die behaupteten 13 Gold stehen ausdrücklich als ungebucht da. Geldbeutel 50, beide Stapel beim Spieler. | Neues festes Gebot über 13 wird gemäß Tarif auf 10 berichtigt. Ein Klick in der Bühne verkauft das ganze Los, 50 → 60. |
| D2 WrenRRR M35–39 | Die Ankunft am Markt zeigt den Tarif von 45 Gold für vier Stapel. M36 ist eine bedingte Bewertung durch Agatha Stockdale, inklusive 15 Gold für das Los und Mirabels Rückkehr. Damit scheitert die historische Gegenwahl M37 bei Neuausführung. Der gespeicherte alte Beleg bleibt gültig, 50 − 39 + 45 = 56. | Ein neues festes Gebot über 45 ersetzt die Bewertung. Einmalige Annahme der vier Stapel ergibt 11 → 56. |
| W3 Kite M18, 34, 36, 50, 114 | Feste Gebote ergeben 12, 10, 10 und 40 Gold. In M36 bleibt das Gebot über 14 Gold samt vollständiger Begleitbedingung im Informationsbereich. | Die vier festen Gebote lassen sich einmalig annehmen, das bedingte bleibt gesperrt. |

`replay.log` enthält die Regiezeilen, kontrollierten Entscheidungen und Salden. Die drei PNGs zeigen das Handelsmodul der Bühne in lokalem Chromium. Für Kite und Iris wurde die jeweilige Gebotsansicht ausgewählt. Archivierte Chats wurden bis unmittelbar vor die geprüften Antworten gefaltet, die Originaldeltas mit Originalprosa an `applyWorld` übergeben und die serialisierten Ereignisse erneut gefaltet und validiert. Neue feste Zusagen und Bestätigungen sind kontrollierte Eingaben. Keine neuen Modellantworten, kein SillyTavern-Durchlauf. `tests.log` dokumentiert 142 bestandene Einzelprüfungen einschließlich vier neuer Regressionstests. Frühere Entwicklungsstände in `vorversuche/` zählen nicht zum Ergebnis.

## Reproduktion

Aus dem Produktverzeichnis `avereth-engine` mit lokalen Archiven und lokal installiertem Testbrowser ausführen.

```bash
node /workspace/fpass/beleg-goods/replay.mjs /workspace/explorer/testrun_10b
node --test --test-concurrency=2 tests/v4/{ap09_engine_prices,ap10_trade_venue,handel_stufe*,trade_cart_207,trade_hud_207,mv317_trade_quests,d3_trade,u38_trade,stage_trade_routine}.test.js tests/ui/handel_stufe1_hud.test.js
```

## Grenzen

Ein als Händlerangebot gemeldeter bedingter Ankauf ohne Objektkennungen bleibt mehrdeutig. Nur bei Beuteankäufern, durchweg bedingten Warenzeilen und passender mitgeführter Trophäe samt Stückzahl greift die gesonderte Anzeige. Wie bei einem offenen Gebot pausiert der automatische Ankauf dieses Händlers auch für andere Stapel. Ein neues passendes festes Gebot löst die Bewertung ab. Keine Zuordnung anhand neu eingeführter Sprachmuster. Bei mehr als acht Stapeln zeigt die Ankunft eine Teilliste ohne Gesamtsumme. Alte Verkaufskarten ohne gespeicherte Angebotszeilen verwenden die bisherige Buchungsprüfung. Ein erneuter Live-Lauf zur Wirkung der Regie und Extraktionshinweise steht aus.
