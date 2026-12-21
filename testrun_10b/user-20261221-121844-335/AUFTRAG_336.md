# Avereth .336 – gezielter Codex-Korrekturauftrag (U41)

**Ziel:** Den ersten persönlichen .335-Spieltest wieder zuverlässig spielbar machen. Keine weitere breite Forschung, kein Neuerfinden der Architektur, keine langen Naturtests. **Technische Analyse tief, Prüfumfang gezielt.**

Repository: https://github.com/Mango1331/Claude-AI-RPG-Game

Produktbasis: A0 `experiment/211-openrouter-helper-single-runner`, erwarteter .335-Commit `567ebaa757c7b4ed3328a907d30ec5c6dd287f80`. Aktuelle Remote-HEADs prüfen, keine fremden Änderungen überschreiben. Lies [03](../../03_AKTUELLER_PROJEKTSTAND.md), relevante Arbeitsregeln und dieses Runarchiv: [GPT-Review](REVIEW.md), [Originale](originale/MANIFEST.json), [Nutzerfeedback](originale/USERFEEDBACK.txt), [Zeitvergleich](TIMINGS.tsv). Chat/Events original; ST-Log mit dokumentierten Datenschutzredaktionen, weiterhin vollständige relevante Requests/Antworten. Referenz U40 aus dem Archiv.

## 1. Eigenständiges vertieftes Review

Prüfe **alle 66 Nachrichten und 525 Events** einschließlich tatsächlicher LLM-Anfragen/Antworten im ST-Log, gespeicherter Records, gefalteter Spielzustände, Autorisierungen, UI-/Bühnenanschlüsse, Save/Reload und Telemetrie. GPT-Befunde kritisch prüfen, nicht bloß bestätigen. Suche zusätzliche bislang übersehene mechanische, technische und erzählerische Fehler und ihre allgemeinen Ursachen. Unterscheide tatsächliche Defekte, plausible Hypothesen und erwünschtes Verhalten. Erst gezielt reproduzieren, dann alle belegten, relevanten Fehler direkt korrigieren. Keine reine Befundliste statt Implementierung.

## 2. Unbedingte Korrekturschwerpunkte

**U41-01 – P0 Provider-Sperre / fehlende Recovery (höchste Priorität)**

Reproduziere M64/M65 inkl. 524/unknown über den realen ST-Host-Schnittstellenpfad, nicht nur den Einzel-Reducer. Prüfe `request_control.js`, `index.js`, action status/composer, Swipe, Revision, Save und Reopen/Apply again. Die Queen muss nach sicherer Recovery auswählbar sein, Aktion versendbar, Swipe und Weiterfahrt funktionieren. Prüfe bestehendes allowOne/Check or resume turn: verständliche und tatsächlich erreichbare Recovery; kein impliziter Dauersperrzustand oder Widerspruch zwischen Panel und UI. Transport-Lease und fertig gebuchter Spielstand sauber trennen; rein lokale Aktionen wenn sicher ohne Provideraufruf prüfen. Kein blindes automatisches Retry, kein globaler Reset von Sperren, keine Umgehung echter gleichzeitiger Requests, keine unbewussten Doppelaufrufe. Ungewisser Remoteabschluss bleibt als solcher sichtbar; falls nötig kontrollierte manuelle Bestätigung für einen begrenzten nächsten Versuch. Zweiter Ausfall muss ebenfalls einen klaren Zustand/Recovery bieten, ohne unendliche Schleifen. Einmalig gebuchte Ankunft, Gegner, Stealth, Ressourcen und Questzustand nicht erneut buchen; verspätete Antwort nicht auf fremden Chat/Revision anwenden. Kein persönliches Profil anfassen.

**U41-02 – NPC-Ortswechsel und Zeugen**

M40→M42→M46: Wächter kehrt zur Hütte zurück, landet dennoch im Dungeon und wird Kampfzeuge. Gemeinsame Orts-/Präsenzübernahme korrigieren, Zwischenkontakt vom tatsächlichen Endort trennen, legitime gemeinsame Reise, Ortswechsel, Rückkehr und Erinnerungen schützen. Kein Sonderfall für diese NPC-ID.

**U41-03/04 – übrige Fehler des Runs**

* Tote Gegner nicht weiter als lebend erzählen oder wieder materialisieren (M56/M61); tatsächliche Roster-/Bossautorität und Sichtbarkeit (M64/M65) konsistent halten, kein erfundenes feindliches Personal mit mechanischen Folgen.
* M28 Inventarprosa vs. autoritative Buchung, M42 Awareness und M12 Danger/Angriffszuordnung gezielt prüfen und nur belegte allgemeine Ursachen beheben. Keine pauschale Lockerung oder aggressivere Zwangsquote.
* M45 ungebuchter Input, M46 Wiederholung: Host-/UI-Binding und Status prüfen; keine verschluckten Züge, keine Doppelbuchung. Bei Fehler klarer Nutzerstatus mit gültiger Wiederholung.
* Weitere beim unabhängigen Review bestätigte, im normalen Spiel relevante Restfehler im selben Paket korrigieren. Seltene rein stilistische Varianten dokumentieren, keine Wortlisten, keine neuen Pflichtaufrufe.

**U41-05 – Performance**

Vergleiche den persönlichen .333- und .335-Run anhand der Rohmessungen. Prüfe die langen drei Narrationen, 524, Streaming/Nonstreaming, erwartete vs. tatsächliche P/N/X-/Hilfsaufrufe, volle Promptgrößen, redundante Requests, Sperr-/Save-/Renderpfad und Konfiguration. Nur eindeutig belegte interne Ineffizienz beziehungsweise Recovery-/Aufrufursachen gezielt beheben; Provider-Wartezeit und Modellverhalten getrennt berichten. Keine Behauptung, externen Durchsatz technisch garantieren zu können. Kein neues großflächiges Prompt-Experiment.

## 3. Implementierung und schnelle gezielte Abnahme

* Behebe die bestätigten Fehler auf A0 als .336 in zusammenhängenden Teilcommits nach Projektregeln; kein neuer Remote-Branch, keine konkurrierenden Writes. Alle bestehenden Mechanik-/Speicheranschlüsse beachten. Nicht betroffene Bereiche ausklammern.
* Originalfälle aus dem archivierten Run auf .335 reproduzieren (oder technisch begründet zeigen, wenn Originalreplay nicht möglich), danach auf .336 grün. Ein kurzer Satz fokussierter Regressionstests für die betroffenen Pfade und echte Negativfälle; keine allgemeine neue Kampagne.
* Eine **gezielte isolierte ST-/Bühnenprobe am Bossraum** mit kontrolliertem 524/unknown: erst Fehlerzustand, dann realer Recovery-Button, Boss anwählen, Skill/Aktion senden, reguläre Kampfrunde, Swipe/optional erneute Übernahme und Reload. Geprüfte Anfragenanzahl und genau einmalige Buchung. Abbruch/429/weiterer Timeout, noch laufender Request, verspätete Antwort sowie frischer Chat nur als knappe gezielte Kontrollen. Keine persönlichen Daten. Gezielte zweite Kette: Wächterkontakt → Dungeon → Kampf → richtige Zeugen → Rückkehr/Reload. Keine reinen Mock-Passmeldungen als echte Bühnennutzbarkeit ausgeben.
* Je betroffener Mechanik nur notwendige Unit-/Integrationschecks; einmal passende Release-/Abnahmeprüfung am finalen Stand, falls nach Projektregeln wegen Umfang nötig. Keine wiederholten Vollsuiten ohne Produktänderung/Fehlerbefund. **Keine OpenRouter-/Featherless-Kosten, keine natürlichen Langruns, keine neue Balance- oder freie-Welt-Forschung.** Wenn ein echter Providerprobe unverzichtbar wäre: separat um Freigabe bitten; ansonsten mit archivierten Antworten und simulierten Fehlern verifizieren.
* Keine Altstand-Migration. Den U41-Originalstand als diagnostische Replay-Kopie nutzen, eine mögliche Weiterverwendung separat belegen, andernfalls frischen .336-Chat empfehlen.

## 4. Ergebnis

Auf main im U41-Ordner `CODEX_GEGENREVIEW_336.md` und `KORREKTUR_336.md` (oder gemeinsam mit gut getrennter unabhängiger Befund-/Umsetzungsstruktur) veröffentlichen: eigene Befunde, bestätigte/widerlegte GPT-Befunde, zusätzliche Fehler, konkrete Codekorrekturen, Original-/Negativproben, Screenshots der Bühnen-Recovery, Tests und Laufzeiten, Commit und offene Grenzen. Remote-A0 prüfen; .336 als korrigierten Usertestkandidaten eindeutig versionieren, Installations-/Importdateien nur bei tatsächlichem Änderungsbedarf anpassen und Paketbereitstellung belegen. Kein automatischer persönlicher Freigabestatus; GPT-Abschlussreview danach. Freie Welterkundung bleibt Aufgabe des nächsten persönlichen Spieltests.

**Erfolgskriterium: Die bisherige Kampagne scheitert nicht mehr an einer globalen Provider-Sperre; die Bühne ist nach sicherer Recovery wieder bedienbar, Anwesenheit und Kampfzustand sind konsistent, und die nächste persönliche Probe kann ohne erneuten Forschungszyklus beginnen.**
