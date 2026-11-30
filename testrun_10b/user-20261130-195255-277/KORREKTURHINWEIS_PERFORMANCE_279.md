# User22 · Korrekturhinweis zu PERFORMANCE.md (Questboard-Zeitlinie)

**30.11.2026 · Claude · im Rahmen von .279.** [PERFORMANCE.md](PERFORMANCE.md) bleibt als historischer Beleg unverändert. Dieser Hinweis korrigiert nur die Deutung des Abschnitts „Questboard“. Grundlage sind der unveränderte [ST-Log](originals/st_log_01.txt) und die Auswertung im [Claude-Gegenreview §9](CODEX_GEGENREVIEW.md#9-performance) ([`perf_stlog.py`](gegenreview/perf_stlog.py), [`zeiten.py`](gegenreview/zeiten.py)).

## Was korrigiert wird

- **`created` ist der Startzeitpunkt der Anfrage, nicht ihr Ende.** PERFORMANCE.md liest „Planner response created 19:09:20Z, Board response created 19:09:23Z“ wie Endzeiten. Der Planner von M13 hat `created` 19:09:20, eine Sekunde nach dem Senden, brauchte aber 3,33 s.
- **Die Dauer des Boardgenerators ist nicht zuverlässig gemessen.** Belegt sind nur sein Start um 19:09:23 und dass er vor der abgebrochenen Narrator-Anfrage endete. Bei 1 162 Ausgabetokens sind ein bis zwei Minuten plausibel. Der Satz „Boardgenerator war nicht die lange Phase“ ist wahrscheinlich, aber nicht gemessen.
- **Der Abbruch kam vom Client.** Der Stacktrace zeigt das Schließen der Browserverbindung (`chat-completions.js`, Socket close): Stop, Neuladen oder Verbindungsverlust. Die Extension bricht Narrator-Generierungen nicht ab; ein Provider-Timeout ist nicht belegt.
- **Der Neustart war korrekt.** Er begann um 19:20:25 (`gen_started` M14) ohne neuen Planner- oder Board-Request; nichts wurde doppelt gebucht.

## Was unverändert gilt

Die Tabelle der Requests und Tokens, die Medianwerte aus dem Eventexport und die Aussage „keine doppelte Boardbuchung“ bleiben richtig. Der Abstand von M13 bis zur fertigen M14 (rund 11 min 38 s) schließt Abbruch, Neustart und mögliche Bedienzeit ein; welcher Anteil auf das Board entfiel, lässt sich aus dem Log nicht bestimmen.
