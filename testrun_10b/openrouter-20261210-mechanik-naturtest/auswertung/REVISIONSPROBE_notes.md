# Revisionsprobe – Arbeitsnotizen (Mechanik-Naturtest)

## Werkzeugkorrekturen

1. **18:55, Kindausgabe abgeschnitten** (`faults/revision_probe.before-1855.mjs`): Das Kind beendete sich mit
   `process.exit` direkt nach dem asynchronen Pipe-Write; bei M3-M-32045 brach das Ergebnis-JSON bei etwa 146 KB ab („FATAL
   unreadable child result“). Jetzt beendet sich das Kind erst im Write-Callback.
2. **19:00, Lauf endet während des Weltabgleichs** (`faults/revision_probe.before-1900.mjs`, Probe-Version 1.1):
   M3-M-32045 endete bei t81 mit dem Runner-Ende „Weltabgleich läuft; Text bleibt“. Gespeichert ist die letzte Antwort (Index
   160) mit `extraction.status = pending`. Das ist als einziger der 26 Läufe so (geprüft mit `runtime.js pendingExtraction`).
   Beim nächsten Laden nimmt der Host diese Übernahme absichtlich wieder auf (`pendingExtraction`, index.js). Die Probe
   (Version 1) verglich jeden Fall mit der gespeicherten Datei und zählte die Wiederaufnahme als Fehler jedes Falls:
   - reload.host_load: noLlm, sameState, sameEvents (die Wiederaufnahme ruft extract auf; der Probe-Provider lehnt ab; der
     Fehlschlag bucht seine Standardfolgen, §13.7.4 (4), darunter eine Episodenerinnerung: memories 94 → 95);
   - reload.roundtrip: events;
   - edit.apply laterRecordsKept 15/15 und edit.restore/restore_after_reload eventsRestored 30: das Record der letzten Antwort
     unterschied sich nach dem Öffnen von der Datei.
   Ergebnis auf K7 (Version 1): 37 bestanden, 48 Fehler, 17 nicht messbar. Neu prüft `reload.resume_pending` die
   Wiederaufnahme getrennt: genau ein extract plus Notfallversuch, die Antwort danach nicht mehr pending, frühere Zeilen
   unberührt, kein neuer Fold-Fehler, kein Hostfehler. Alle anderen Fälle starten von dem Chat, den der Host danach hält
   (Disk-Projektion).
   Ergebnis auf K8 `62cbe0f2` (Version 1.1): **128 bestanden, 0 Fehler, 3 nicht messbar**. Die 3 nicht messbaren Fälle sind
   regen.* an Index 160: der aufgezeichnete Extraktoraufruf hat keine Antwort (Transportabbruch) und lässt sich nicht
   getreu wiederholen. Kalibrierung: ok.
   **Urteil:** Es ist ein Artefakt der Probe, kein Speicher- oder Revisionsfehler. Das Produktverhalten (Wiederaufnahme einer
   abgeschnittenen Weltübernahme beim Laden) ist so vorgesehen und funktioniert.
