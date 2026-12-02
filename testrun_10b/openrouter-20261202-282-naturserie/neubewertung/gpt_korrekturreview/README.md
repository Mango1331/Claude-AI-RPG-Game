# Unabhängiger GPT-Codegegenreview OR282 – eigene Belege

02.12.2026. Produkt `825860c6d52ef19b34f443f61cbe5b2f1eb2fb25`, Werkzeug/Checkout `643fc29876efdf4ed48eb823902bd0ab01563a5c`. Vergleich `6699fb756f4ba2a88cd7fd55f60c01a02a7bdeaf`. [Review §15](../../../../recherche/AVERETH_282_NATUERLICHE_OPENROUTER_SPIELTESTSERIE.md#15-unabhängiger-gpt-codegegenreview-der-or282-korrektur). Keine Originale verändert.

`probes.mjs` erwartet den vollständigen Engineordner sowie einen Ordner mit den letzten Originalchats A3/B3/C3 unter den Namen `a.jsonl`, `b.jsonl`, `c.jsonl`. Beim Vergleichscheckout wurde nur die neue Testfixture für deren Abgleich dazukopiert. Keine Produktdatei wurde ausgetauscht.

```sh
node probes.mjs /pfad/zum/avereth-engine /pfad/zu/a-b-c
```

Die Ergebnisse sind diagnostische Reproduktionen. Ein Exitcode 0 ist keine Produktabnahme. Die `typedControl` ändert ausdrücklich nur die Dienstleistungsart auf `lodging`, als Ursachenvergleich. `original245OnCorrectedPackage` benutzt den Originalplan von M245 direkt auf dem korrigierten M236-Zustand und lässt die Zwischenzüge aus. Kein natürlich gemessener neuer Verlauf.

| Datei | Inhalt |
|---|---|
| `probes-current.json` | Eigene Originalproben am veröffentlichten Kandidaten, fehlende Unterkunft nach korrekter 4-cp-Buchung |
| `probes-baseline.json` | Dieselben Proben auf `6699fb75`, Registrierung und Paketkauf noch nicht gebucht |
| `protection-tests.txt` | 69 gezielte Produktschutztests grün |
| `tools-tests.txt` | 28 Tests der beiden geänderten Werkzeugtestdateien grün |
| `baseline-tests.txt` | Sechs neue Produkttests auf der Ausgangsbasis rot |

Die sechs grünen neuen Produkttests wurden separat selbst ausgeführt; ihr Ergebnis steht im Review und der Werkzeugausgabe dieser Sitzung. Hier liegt dazu keine zusätzliche Original-Stdoutdatei vor.

## SHA256

```
cc583160c132dd9273990f2e1addd490a00310e5cbbb80c7b897162228226737  probes.mjs
78fc8c76830a3ebf07ca8d18bce54f57605c5bb0b515289f20773b85871c141f  probes-current.json
a133154fa740941e8c674d1c027219605d129e01e0d1f7c6545779cac512edbf  probes-baseline.json
c45ee6ac48b04970521bfd5922eb3b0f176a7396b97846a36d8f1f5ba2c264ce  protection-tests.txt
e0390ea1d6f6ed70831230c7f8fbe6309be479223200af93ebf8935e19712388  tools-tests.txt
81481244326c64df63c2ed0d83bb4f64861e0dfbe317a67df74fc76dae15d1f4  baseline-tests.txt
```
