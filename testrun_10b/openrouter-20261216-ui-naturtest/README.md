# Avereth .298 · Phase II-B · 16.12.2026

[Abschlussbericht](ABSCHLUSSBERICHT.md) · [Befunde](BEFUNDE.md) · [Kosten](KOSTEN.json) · [Testabdeckung](TESTABDECKUNG.md) · [Pilot](messung/PILOT.md)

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

## Ergebnis der Kontrollen

| Aufnahme | Aufnahmeende und Save | Engine | Frischer Browser |
|---|---|---|---|
| pilot.gz | 42 Entscheidungen, 12 Eingaben, Ende und Reload | 12 / 6 mit Ankunftsoption | kompletter Bericht identisch |
| mara.gz | 31 Entscheidungen einschließlich Stopp, 10 Eingaben, Tod und Reload | 10 / 6 | kompletter Bericht identisch |
| linn.gz | 77 Entscheidungen, 20 Eingaben, kein Abschluss | 20 / 13 auf Präfix | Präfix und Reload identisch, [L78 separat](technische_vorlaeufe/linn-stop/README.md) |
| ivo.gz | 370 Entscheidungen einschließlich Stopp, 116 Eingaben, Ende und Reload | 116 / 87 mit Ankunftsoption und reproduzierter Uhr | 292 Schritte beim Wiederaufbau strikt verglichen. Identischer Bildschirm vor I293. Danach 78 weitere Live-Schritte. |

Engine-Zahlen sind Eingaben / Antworten. Belege in messung mit Endhash. Der zusätzliche Browserlauf nach dem vollständigen Live-Reload bei Ivo wurde entsprechend der Priorisierung des Abschlusses zu Beginn manuell beendet, siehe ivo.replay.log. Keine weitere technische Blockade, kein erfolgreicher zweiter Komplettdurchlauf beansprucht. Das vollständige Engine-Ergebnis entspricht dem Hash von verify. Der Live-Runner prüft beim Abschluss zusätzlich im Browser den frisch von Disk geladenen Chat und dessen Identität gegen den gesamten gespielten Verlauf.

Für Ivo die Besonderheiten der [Unterbrechung I293](technische_vorlaeufe/ivo-293/README.md) beachten. Bei Bedarf offline mit denselben strengen Prüfungen und den folgenden Aufrufen arbeiten. Auf dieser Maschine dauerte allein der Wiederaufbau bis I292 rund 44 Minuten.

```sh
unset OPENROUTER_API_KEY
W="$R/werkzeuge"
file="$R/kampagnen/ivo.gz"
node "$C" verify "$file"
node --import "$W/clock.mjs" --import "$W/engine-stage.mjs" "$C" engine "$file"
node --import "$W/clock.mjs" --import "$W/timeout.mjs" "$C" replay "$file"
```

## Leseschlüssel und Reproduktion der Auswertung

- Die nackten Namen pilot.gz, ivo.gz, mara.gz, linn.gz enthalten die maßgeblichen Originale. Die Dateien zu chat, events und state sind verlustfreie Exporte der gespeicherten Projektion beziehungsweise des daraus berechneten Endzustands. Die Rohantworten des Modells in der Aufzeichnung sind die verarbeiteten Antworttexte. Kein vollständiger HTTP-Mitschnitt. Der Login, fremde Einstellungen und nicht ausgelieferte Antworten gehören nicht dazu.
- auswertung enthält je Figur die sichtbaren Brettansichten (board), die Eingaben mit Zustand, UI-Schritten und Messwerten (inputs) und die Einzelurteile (eval). Jeweils step ab 1, index im Chat ab 0. Die Urteile wurden anhand der Aufzeichnung vergeben, im Skript sind die Textkommentare und Ausnahmen nach Schritt hinterlegt. Die Begutachtung stammt vom selben Spieler. Ein Blick vor einer getrennt eingegebenen Textnachricht ist kein kombinierter Versand. Klassen 1 bis 6 folgen dem früheren [Raster](../openrouter-20261211-nutzertest/auswertung/RUBRIC.md). Ein Fehlwurf ist bei korrekter Ausführung ein mechanisch gelungener Zug. Der technische Fehlversuch I293 und der unbelegte L78 stehen außerhalb der bestätigten Eingaben.
- messung/account.jsonl enthält die Versandreservierungen und die Abrechnungen. Das Feld held ist ausschließlich eine Sicherheit. generationen.json enthält die nachträglich je ID geprüften Anbieterbelege. balance.log sind zeitpunktbezogene Differenzen seit Beginn. Während laufender Abrechnung kann die Anzeige nachhinken. calls.json enthält nur vollständig aufgezeichnete Schritte, latency.json trennt Spielerzeit, Anbieterzeit und übrige Dauer. pilot-ledger und pilot-billing sind Teilmengen. Der Rollenname player in den Startdateien verbraucht dank Adapter keine Modellaufrufe. approved ist die damalige Auftragskonfiguration und keine Erlaubnis für weitere Aufrufe.
- Für die Ableitungen in einem leeren Arbeitsordner mit dem gepatchten A0-Checkout unter base die Dateien aus werkzeuge, die vier Aufnahmen, account.jsonl und balance.log in den Arbeitsordner kopieren. R bleibt der absolute Archivpfad. Die Einzelbelege lokal aus generationen.json nach billing/<ID>.json aufteilen. Kein Netzwerkzugriff erforderlich.

```sh
unset OPENROUTER_API_KEY
python3 - "$R" <<'PY'
import json,pathlib,sys
p=pathlib.Path('billing')
p.mkdir(exist_ok=True)
for g in json.load(open(sys.argv[1]+'/messung/generationen.json')):
    (p/(g['id']+'.json')).write_text(json.dumps(g))
PY
node export.mjs ivo mara linn pilot
node lat.mjs ivo mara linn
bash fidelity.sh ivo mara linn >fidelity.json
python3 evaluate.py ivo mara linn
node contracts.mjs >contracts.json
python3 cost.py ivo mara linn >KOSTEN.json
```
