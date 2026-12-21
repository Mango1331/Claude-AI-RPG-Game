# Prüfungen auf dem Weg zu .335

## Entwicklung und Anschluss

Die [Teilproben](AUDIT.md) arbeiten vorwiegend mit archivierten Chats und Modellantworten. Eine einzeln wiederholte Übernahme startet vor dem betreffenden Zug. Sie sagt nichts darüber aus, ob sich die gesamte spätere Kampagne so entwickelt hätte. Vorbereitete Befehle und geänderte Antworten sind Gegenproben. Die Zahlen verschiedener Testläufe überschneiden sich.

* [Lokale Initiative](abnahme/local.log), [Abgleich der Anschlüsse](abnahme/fit.log) mit 181 bestandenen Prüfungen und [68 gezielte Nachprüfungen](abnahme/target-finish.log) einschließlich Atlas, Figuren, Gruppengrenzen, Jagd, Tarnung und Rückmeldung auf der Bühne. [Weitere Teilproben](abnahme/).
* [Vier Reiseabzweige](abnahme/trial.log) gegen die D2-Archive prüfen die Regie und exemplarische, künstlich eingesetzte Angriffe. [Populationsvergleich](abnahme/coverage.jsonl) über die vorhandenen Atlasdaten. Beide Ausgaben wurden auf dem Endstand neu erzeugt. [Modellproben und ST-Nachspiele](SPIELPROBEN.md) sind getrennt dokumentiert.
* Die isolierten Arbeitskopien wurden auf denselben Experimentzweig zusammengeführt. Die ersten Hashes in den Teilberichten bezeichnen lokale Zwischenstände. Die Tabelle ordnet ihnen die [veröffentlichten Änderungen](abnahme/commits.txt) in derselben Reihenfolge zu.

| Gegenstand | Arbeitskopie | Experiment |
|---|---|---|
| Iris | 7995afa7 | d133cab3 |
| Bühne, Sera | df55a385, 37506df1 | 6aac914d, 0591d93b |
| Planner, Querung | 19f04424, 219e4c9b | 3138f596, 7064b4f1 |
| Wahrnehmung, Grenze, Atlas | 4a06d129, 702691e5, cc2580a7 | ea4d9e95, f30d0b17, 567ebaa7 |
| Handel, Versorgung | 12d5bb44, 95ba91b5 | a6815c72, d2b8deec |
| Gruppe, Norris | 26a24e80, d279c30a | e7c39dcf, bee7bed0 |

## Abschlussprüfungen

Getestet wurde mit Node 24.22.1, Chromium 156.0.8078.79 und SillyTavern 1.19.1 bei `82b64a4`. Der Modus `campaign_current` verwendet eine echte ST-Instanz mit lokalen Modellantworten. Es gab keinen Zugriff auf ein persönliches Profil.

| Commit | Prüfung | Ergebnis |
|---|---|---|
| bcf79115 | [Release](abnahme/bcf79115/release.log) | 1541/1543. Die erste Grenzreise fehlte in der Atlasdarstellung. Der Turmfalke blieb ohne eigenes erkennbares Figurenprofil. |
| bcf79115 | [ST-Vorprüfung](abnahme/bcf79115/preflight.log) | Port 8123 belegt, vor dem Spiel abgebrochen. Kein fremder Prozess beendet. |
| bcf79115 | [Isoliertes ST](abnahme/bcf79115/report.md) | 82/82 auf den freien Ports 8622 und 5622. |
| 567ebaa7 | [Release](abnahme/567ebaa7/release.log) | 1545/1545 bei 210 Dateien in 241,4 s. Keine Abbrüche, Auslassungen oder offenen Tests. |
| 567ebaa7 | [ST parallel zur Releaseprüfung](abnahme/567ebaa7/parallel/report.md) | 81/82. Ein Konsolenfehler bei der nativen Bearbeitung. |
| 567ebaa7 | [ST allein](abnahme/567ebaa7/report.md) | 82/82, kein Seitenfehler. ST meldete weiterhin Warnungen zur Vervollständigung der Swipe-Daten. |

[ba2aa294](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/ba2aa294a153683a37b7d58bf5589060590f96ff) und [567ebaa7](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/567ebaa757c7b4ed3328a907d30ec5c6dd287f80) beheben die beiden Releasebefunde und schließen die Übernahme der Cloudfall-Gruppe an. Die geänderte Produktbasis begründete die erneute Abnahme. Für den letzten Kontrolllauf blieb der Code unverändert. Nur die ST-Prüfung wurde wegen des konkreten Schreibkonflikts noch einmal allein ausgeführt.

### Bearbeitung eines bereits gespielten Zugs

Im [Browserprotokoll](abnahme/567ebaa7/parallel/browser.log) führt der Fehler `Stale origin or records before write` über `messageEditDone` zu `saveChat`. Der Test bearbeitet den Spielertext, wartet auf den zurückgenommenen Folgezustand und spielt den geänderten Zug per Swipe. Die native Speicherung kann dabei noch aktiv sein. Die Gleichzeitigkeit ist eine plausible Erklärung, ein bestimmter Auslöser ist dadurch nicht bewiesen. [Ergebnis mit Einzelprüfungen](abnahme/567ebaa7/parallel/result.json). Nur `noPageErrors` schlug fehl. Bearbeitung, erneutes Ausspielen und Reload blieben korrekt. Die Sperre gegen veraltete Schreibzugriffe wurde beibehalten. [Kontrolllauf](abnahme/567ebaa7/result.json).

### Reproduktion

Aus dem Verzeichnis `avereth-engine` des jeweiligen Commits mit eingerichteter isolierter ST-Sandbox ausführen. Die Ports müssen frei sein.

```sh
npm run test:release
AVERETH_ST_SANDBOX="$ST_SANDBOX" AVERETH_ST_PORT=8622 AVERETH_MOCK_PORT=5622 npm run smoke:st:isolated
node "$BELEGE/werkzeuge/trial.mjs" "$DOKU/testrun_10b/openrouter-20261221-d2-extractor/kampagnen"
node "$BELEGE/werkzeuge/coverage.mjs" "$D2/avereth-engine"
```

`BELEGE` verweist auf diesen Berichtsordner, `DOKU` auf die Kopie von main, `D2` auf den Ausgangscommit `1e330921`. Für den historischen Vergleich wurde die entsprechende unveränderte Funktion aus einer Arbeitskopie des D2-Stands gelesen. Das [Arbeitsmaterial](werkzeuge/) enthält lokale Pfade der Versuchsumgebung unter `/workspace/fpass`, `/workspace/ow`, `/workspace/explorer` und `/workspace/we`. Diese Skripte gehören zum Forschungsarchiv. Der kostenpflichtige Einstieg `probe` erfordert im Archiv eine ausdrückliche Umgebungsfreigabe. Die obigen vier Prüfungen verwenden kein OpenRouter-Budget.

Das [Installationsprotokoll](abnahme/install.json) prüft den vollständigen Versionsstand der Erweiterung, alle 1.244 Dateien gegen die Git-Objekte, die JSON-Dateien, die Beschreibung der Karte und die CRC des ZIP. Der ST-Lauf prüfte die Erweiterung aus demselben Checkout. Die manuelle Bedienung des Importdialogs für das fertige Paket war kein Teil der automatisierten ST-Prüfung.
