# Avereth .298 · Phase II-B · 16.12.2026

[Verifizierter Pilot](messung/PILOT.md) · [Unterbrechung I293](technische_vorlaeufe/ivo-293/README.md) · Zwischenstand während der Wiederherstellung

## Herkunft und Abgrenzung

- Vor dem Lauf remote geprüft. main `b0de3a13`, A0 `experiment/211-openrouter-helper-single-runner` auf `6a32b6ca84411155c0ee287c559ead4650489c2f`, Produkt `8ba56b4e24ab7095078bf4de33fb77971d7f7ec6`. Testmodernisierung `3bfbed87`, Questarchitektur `11075d98`. Differenz Produkt bis A0 nur Tests, Live-Werkzeuge und Doku. Isolierter Checkout mit unverändertem Produkt. Node 24.22.1, markierte SillyTavern-Sandbox 1.19.1 `82b64a45c34facbc98ff4b9f33c067d3ccab6a17`, Chromium laut Startzeile. Kein persönliches Profil.
- Codex spielt selbst als Ivo, Mara und Linn. Das sind die Spielerpersönlichkeiten aus dem Startprompt. Der gemeinsame ST-Avatar heißt Alaric. Die UI-Sprache ist überwiegend Deutsch, die Erzählung Englisch. Über Playwright bediente echte Bühne. Keine bezahlten Spielerantworten. `player` im Tape ist ein lokaler Entscheidungsdatensatz mit null Tokens und null USD. Die Runner-Summe `calls` schließt ihn ein. Nur die übrigen Rollen kosten Geld.
- `kampagnen/*.gz` sind originale verkettete JSONL-Aufnahmen. Mit `read` aus `campaign_trace.mjs` die Promptsegmente expandieren. Vom Startchat `head.opening` pro Schritt ab `patch.from` durch `patch.tail` ersetzen. Die Nachrichten enthalten den Text und die gebuchten Ereignisse. `state` ist der Hash des mit `foldChat` reproduzierbaren Zustands. `calls[0].request.messages[1].content` enthält den sichtbaren Bildschirm vor der Entscheidung inklusive Schaltflächen, `visible` den Stand danach. Die Projektion spart etwa interne Denktexte, Headers, volatile Zeitfelder und private ST-Daten aus. Keine Rohkopie eines Nutzerprofils.
- Technische Feldprobe mit lokalem Stub vor der Anpassung separat auf dem unveränderten A0-Runner. Der Pilot zählt bei Fortsetzung als Präfix nur einmal. Die Prüfsummen schützen vor versehentlichen Änderungen. Originale und Testempfehlungen sind keine freigegebenen Referenzen.

## Offline nachvollziehen

Im separaten Checkout des A0-Commits aus dem Wurzelverzeichnis `git apply /absoluter/Pfad/werkzeuge/adapter.patch` ausführen. Für die Feldprobe den unveränderten Checkout verwenden. Das Patch bindet die lokale Eingabe und Kostenkontrolle an den vorhandenen Runner. Die Produktdateien bleiben unverändert. Im Ordner `avereth-engine` mit gesetztem `AVERETH_ST_DIR` einer sauberen Sandbox nach docs/KAMPAGNEN.md arbeiten. R auf diesen Archivordner setzen. Für vollständige Aufnahmen gilt

```sh
unset OPENROUTER_API_KEY
C=tools/st_live/live/campaign.mjs
file="$R/kampagnen/pilot.gz"
node "$C" verify "$file"
node --import "$R/werkzeuge/engine-stage.mjs" "$C" engine "$file"
node "$C" replay "$file"
(cd "$R" && sha256sum -c MANIFEST.sha256)
```

Der Engine-Aufruf ergänzt ausschließlich das vom Host aktivierte Lesen bei Gildenankunft. Der ursprüngliche Aufruf ohne Zusatz liefert den gesicherten ersten Fehler. Keine Lockerung von Ereignis- oder Zustandsvergleichen. Lokale Bedienhilfe `ui.py` übermittelt nur explizite Entscheidungen, einzeln oder als zusammengehörige Klickfolge mit sichtbaren Beschriftungen. Das Original enthält jede einzelne Auswahl. Das Verzeichnis werkzeuge dokumentiert den Versuchsaufbau. Kein Auftrag zu neuen Live-Aufrufen.
