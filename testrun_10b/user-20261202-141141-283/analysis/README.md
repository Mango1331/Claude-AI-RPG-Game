# User23 – eigene reproduzierbare Offline-Auswertung

Geprüfter Vergleichscode: `8e94fc3576ddb5663ca11d08c24c693ff00998d9`. Der installierte Commit bleibt unbekannt. Originale im übergeordneten `originals/`, ST-Log verlustfrei gzip nach einer dokumentierten Pfadredaktion. Keine Provideraufrufe und keine Produktänderungen.

```sh
python3 -B analyse.py /pfad/zum/Runordner /pfad/zum/main-Checkout
node probes.mjs /pfad/zum/avereth-engine /pfad/zum/Runordner/originals/chat.jsonl
```

`analyse.py` liest die Originale, vergleicht die Eventrecords und berechnet die Zeit-/Tokenübersichten. Der vorhandene nicht ausführende Parser `recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR/werkzeuge/st_log_parse.py` aus main wird wiederverwendet. Er interpretiert die Konsole als Daten und führt die aufgezeichneten Requests nicht aus. `created` ist keine Antwort-Endzeit.

`probes.mjs` faltet die Originalpräfixe und liest mechanische Questbereitschaft, Zielanker, Aufträgeprojektion, Audio-Kategorien und Boardauslöser aus dem Produktcode. Assertions bestätigen das beobachtete READY-Auseinanderfallen und die bereits vor dem zusätzlichen Anschauen erreichte Erfüllung. Exitcode 0 ist eine erfolgreiche Reproduktion des Fehlers, keine Produktabnahme.

Eigene Ausgaben: `probe-results.json`, `timings.json`, `request-summary.json`. Die Audioprobe ist eine Auswahlprobe ohne Mediendateien oder Browser; daraus folgt keine gemessene tatsächliche Titelabfolge. Boardproben unterscheiden bloßes GO und Boardlesen, keine künstliche neue Brettgenerierung über einen Provider.
