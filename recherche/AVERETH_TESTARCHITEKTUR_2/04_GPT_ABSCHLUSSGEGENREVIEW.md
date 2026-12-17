# 04 · GPT-Abschlussgegenreview der Testarchitektur 2.0 (17.12.2026)

**Gegenstand:** [Nachtrag 03](03_NACHTRAG_GEGENREVIEW.md) auf `experiment/testarchitecture-2` @ `15c568995d576d9cc2d2a6c0b302d0742f2bfd9c`. Live geprüft: A0 `a4b83ba0` (.304), main `b0a0375f` vor diesem Review. Grundlage [02 GPT-Gegenreview](02_GPT_GEGENREVIEW.md).

## Ergebnis

**GPT-GO zur Integration der Testarchitektur 2.0 auf A0 nach ausdrücklichem Nutzerauftrag.** Alle drei Nachträge sind erfüllt; ältere Laufwerkzeuge dürfen entsprechend TA2-03 nachvollziehbar als historisch gekennzeichnet bleiben. Kein zusätzlicher Korrekturauftrag erforderlich. Keine allgemeine Produkt-/persönliche Installationsfreigabe.

| ID | Eigenprüfung | Urteil |
|---|---|---|
| TA2-01 | Diff von test_profile.mjs, test_reporter.mjs, suite.json und test_profiles.test.js geprüft. Originale Signatur wird angenommen; gleichnamiger TypeError, anderer actual-Wert, fehlende Signatur oder andere Zeile führen zu failed und 0 bekannten Fehlern; nun bestandener Altfall führt zu stale. Eigene synthetische Gegenprobe einschließlich Zeilenabweichung reproduziert. Reale Altfehler über den echten Reporter separat erkannt. | Erfüllt |
| TA2-02 | Genau zwei neue Fachtests in handel_stufe3.test.js: offene Abhängigkeit bucht nur −8, aufgelöste Abhängigkeit bucht −8/−5/−12; Gebühr an falsche Person bucht nichts, rechtmäßige Schalterperson bzw. Gilde buchen −20 und genau eine Registrierung. Positive und negative Fälle; im gezielten Eigenlauf bestanden. Rotprobe am Elternstand laut Claude, nicht erneut von GPT ausgeführt. | Erfüllt |
| TA2-03 | Diff Runindex: User32–34/II-B aktuell, User31 und vorherige Runs historisch, ursprüngliche Links vollständig erhalten (Multimengenvergleich, nur ein neuer Berichtslink); Originalarchive nicht verschoben. Alte npm-Skripte in TESTS.md/LIVE_RUNNER.md klar historisch bezeichnet und nicht in den aktiven Profilen. Das begründete Beibehalten ist akzeptiert. | Erfüllt |

## Eigener Prüflauf

Fester Checkout `15c56899`; Node v24.24.0:
```sh
npm run test:quick -- tests/unit/test_profiles.test.js tests/v4/handel_stufe3.test.js tests/v4/living_world.test.js tests/v4/quest_families.test.js
```
**4 Dateien, 46 Tests, 44 bestanden, 2 exakt bekannte Fehler, 0 neue Fehler, 0 Abbruch/Skip/TODO, 5,2 s, Profil OK.** Die zwei zusätzlichen Dateien gegenüber dem ursprünglich vorgeschlagenen Minimalumfang dienen ausschließlich der Verifikation der realen Fehlersignaturen. Kein Vollsuite-/ST-/Providerlauf. Zählpräzisierung 675 *.test.js bzw. 676 inkl. historischem reference_test.js akzeptiert.

Die beiden bekannten Abweichungen bleiben offen: Scarp Hold 0 statt 3 Gegner im ersten Begegnungsplatz von Ebene 1 und Gildenhallenweg 5 statt 15 Minuten. Beide sind jetzt auf die konkrete Ursache begrenzt; kein pauschales Ignorieren des gesamten Tests. Die Zeilensignatur ist bewusst konservativ und muss bei tatsächlichen Verschiebungen geprüft werden.

## Integrationsempfehlung

Diff A0→Kandidat in src/, index.js, content/, schemas/, regex/, lorebook/, presets/, style.css und manifest.json leer. Der Korrekturcommit enthält ausschließlich sieben Test-/Werkzeug-/Dokumentationsdateien. A0 unverändert, direkter Fast-Forward des Testkandidaten bei unverändertem Remote und ausdrücklicher Beauftragung möglich. Auf identischem Baum keine zusätzliche Vollsuite, keine Browser-Matrix, kein erneutes Portieren alter Tests; die abschließende Release-Messung am früheren Testkandidaten und der gezielte Nachtrag bleiben getrennte Belege. Kurz Dokumentation und Live-Branchstand aktualisieren. Danach Codekonsolidierung mit neuen Profilen und gesonderter Nutzerfreigabe oder Naturtest nach Nutzerplanung. Persönliche Installation nicht festgestellt, historische ST-Befunde Swipe/N9 bei der nächsten realen Hostprobe beobachten. Keine Produktänderung oder Integration durch GPT.
