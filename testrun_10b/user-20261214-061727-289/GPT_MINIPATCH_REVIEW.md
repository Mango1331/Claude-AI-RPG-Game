# User31 .289 – unabhängiger GPT-Mini-Patch-Review

14.12.2026 · Produkt `fbe79bee3809fafeaa58c4207acf1118cef6da66` auf `9bef629d`. [Claude-Bericht](MINIPATCH_UMSETZUNG_UND_ABNAHME.md) · [Originalbefunde und Nutzerfreigabe](snapshot_02/REVIEW.md).

**Urteil: Mini-Patch weitgehend angenommen; eine enge Restkorrektur U31-02 vor technischer Übernahme.** Die bereits erteilte Architekturfreigabe bleibt unberührt. Keine neue Architektur-Forschung, keine Produktimplementierung durch GPT.

## 1. U31-01 – Flächenangriffe

Original M148: acht Individuen `wild boar`, Habitat Thornfell Woods, passende Population, threat:false, MEDIUM, unaware; M184: dieselben zwei erwachsenen Individuen _2/_3 erneut gefunden, keine neue threat-Zuweisung. M192: neu erzeugtes Wild ohne diese Kennzeichnung. Die Nachbauannahmen sind daher am Original bestätigt.

Der Diff führt mit quarryOf/quarryKin/aimedSide eine zusammenhängende Auswahl- und Seitenregel ein. actionBands/previewEncounter/caughtBy/Kampfstart/resolveAttack sind angepasst. Die ursprüngliche Neutralitätslücke einschließlich fehlender XP wird geschlossen; Gegenproben mit Pferd, Person, feindlichem Ziel und getrennten Bändern sind sinnvoll. Für normale vor dem Kampf beginnende Wildjagd statisch angenommen. In aktiven Kämpfen ist nur der Eintritt neuer Teilnehmer explizit umgestellt; kein neuer belegter Alltagsfehler, keine weitere allgemeine Korrekturschleife. Populationloses Wild bleibt dokumentierte Grenze, kein Auftrag zur Erweiterung.

## 2. GPT-U31-REST-01 – der echte Verfolgungsfall fehlt im Rot-/Grün-Test

**Einziger konkreter Restkorrekturauftrag.** M150: sieben lebende Tiere verlassen Thornfell, left.at = Thornfell, turn 70. M151 Planner GO new „after the scattered boar“. M152 Original-Extractor:
```json
{"type":"creature.new","ref":"cr.thornfell.sow","species":"wild boar sow","anchor":"boar","count":1,"present":true,"threat":true,"more":null}
```
Die alten Individuen heißen dagegen `wild boar`. Der Originaleventexport bestätigt, dass takeOver die neue Sau als Familienmitglied derselben Population zuordnet, aber ihren Artennamen erhält (`population: ...#wild boar`).

world.js:1654–1656 vermeidet nun das künstliche Verfolgungsziel; das ist sinnvoll. Aber newEntity (ca. 1111–1133) ersetzt den Artennamen nur bei Nicht-Familien-Takeover. Die Wiederkehrpfade (ca. 1243 und 1290–1293) verlangen weiterhin exakt gleichen normalisierten Artennamen. Die Alterssortierung greift erst nach diesem Filter. Der Test SOW in user31_minipatch.test.js verwendet dagegen species „boar“, das auf der dortigen Population direkt normalisiert werden kann. Er deckt die entscheidende Originalvariation nicht ab. Deshalb ist die Behauptung, dass gerade M152 vollständig korrigiert ist, statisch nicht ausreichend abgesichert; erneute Neuerzeugung trotz gleicher Szene ist zu erwarten.

**Enger Abschluss:** Mit originalgetreuem M151/M152 (wild boar → wild boar sow, threat:true, more:null) Rot-/Grün-Test. Bei unmittelbar verfolgtem, glaubwürdig wiedergefundenem Tier aus derselben Population vorhandene lebende passende Individuen auch bei solcher Artenbezeichnung wiederverwenden. Vorhandenes Profil, HP, ID, Altersstufe erhalten; kein neues Tier, kein künstlicher Ort. Tote, andere Populationen, ausdrücklich neue Tiere und gewöhnliche neue Orte weiter unterscheiden. Keine globale Lockerung des Artenvergleichs, keine neue Fuzzy-Identitätsarchitektur. Die erzählerische Zuordnung eines bestimmten Gruppenmitglieds ist hier nicht eindeutig gespeichert; eines der passenden überlebenden erwachsenen Tiere genügt. Gegenproben beibehalten. Verfolgung innerhalb eines Orts ohne Reisezeit ist dokumentierte Grenze und kein zusätzlicher Blocker.

## 3. Stealth / Klassen

M242 Original bestätigt aware → suspicious trotz erfolgreichem Arrival-Stealth. Boss war neu materialisiert; Erzähler schilderte Entdeckung, bevor der Check gebucht wurde. .155-Vertrag und Test verhindern bei bereits aware einen echten Ambush. Claude hat die fachliche Änderung korrekt nicht übernommen. Empfehlung: getrennte Nutzerentscheidung, ob bei einer schleichenden Erstanreise eine erst im selben Antworttext vorweggenommene Entdeckung durch den Check überstimmt werden soll (nicht bei tatsächlich zuvor bemerkt). Kein zwingender Restfix und kein Boss-Nerf.

Klassenuntersuchung fachlich plausibel: allgemeiner offense-Zähler erzeugt physische Alternative für Mage; Engine bestimmt Richtung/Qualität/Effekte, Modell Name/Flavor. Keine unfreigegebene Änderung. Spätere Spezialisierung gesondert diskutieren.

## 4. Technische Abnahme/Übernahme

Claude meldet 4898/4898 Release-Einzeltests, ST campaign_current 77/77, hud_matrix 98/98; Replay gegenüber 9bef629d unverändert. GPT hat die Testdatei, Code und Bericht statisch geprüft, die Tests nicht selbst ausgeführt. Alte Korpusabweichungen gegen b4abc8ab bleiben offen: Batch 257 (163 mechanisch, 62 protocol, 32 diagnostic), Modern 19 plus bekannter Fehlerfall vale-242#34. Also keine vollständige Release-/Replay-Freigabe behaupten. Reguläre Linie 851f6278 ist laut Git-Vergleich Vorfahr, 147 Commits voraus, 0 dahinter. Keine Mergefreigabe.

Empfehlung nach der einzigen Restkorrektur: gezielte Tests, kurzer Diffreview, anschließend einmalige technische Konsolidierung der historischen Abweichungen für die neue Architektur. Nach Arbeitsweise zustandswirksame Fälle mit exaktem Fingerabdruck abnehmen, Protokoll-/Diagnosefälle dürfen regelbasiert begründet werden. Keine pauschale Referenzneufassung ohne geklärte Fälle; keine neue Naturtestserie. Erst dann reguläre Übernahme mit Nutzerfreigabe. Proven/E-Brett nicht erprobt, kein erneuter allgemeiner Architekturtest notwendig.

Prüfgrenze: Remote-HEADs, kompletter Patchdiff, ausgewählte vollständige Codefunktionen, beide Originalfeedbacks gemäß gespeichertem Review, lokale Original-JSONL/Eventdaten M148–152,184/192,242 und Claude-Abnahmebericht. Keine eigene Engine-Faltung, Live-Ausführung oder Replay-Wiederholung. Keine Originalexporte hochgeladen. Keine Produktänderung.

## 5. Abschlussreview REST-01 – 14.12.2026

**GPT-GO zur Mini-Patch-Freigabe auf `d53ae6560809d10810da9ed609369e98f4ad0b34`.** Der einzige verlangte Restfix ist im Diff nachvollziehbar geschlossen. Die zuvor erteilte Architekturfreigabe bleibt bestehen.

- `world.js`: `chased` erfasst im aktuellen Weltabgleich die unmittelbar verfolgten Individuen; `chasedKin` erweitert nur deren Wiederkehr bei Familienzuordnung zur gleichen Population. Beide Wiederkehrpfade verwenden die enge Ausnahme. Alte exakte Identitätsprüfung und Ausschlüsse (tot, ausdrücklich neu, andere Population bei Familienausnahme) bleiben bestehen. Keine allgemeine Namenslockerung.
- `user31_minipatch.test.js`: nachgebauter M152-Fall mit `wild boar sow`, `threat:true`, `more:null`; Erwartung: kein neues Tier, erwachsenes vorhandenes Individuum, unveränderte Identität/Population/Profil/HP und gleiche Faltung nach Neuladen. Gegenproben ohne Verfolgung und mit `more:true`. Claude berichtet Originalvariante rot auf `fbe79bee`, zielgerichtet 7/7 grün auf Abschlussstand.
- Nutzerentscheidung: Stealth/Ambush nach .155 unverändert lassen; keine Klassenänderung. Im Diff eingehalten.
- Nur vier Dateien im Restcommit (world.js, Testdatei, zwei Produkt-Dokumente). Claude-Bericht §9 auf main vorhanden. Kein weiterer Mini-Fix und keine zusätzliche Testserie empfohlen.

Prüfgrenze: Remote-HEAD, vollständiger Restdiff, betroffene Codepfade und Testassertionen sowie Claude-Bericht §9 statisch gegengeprüft. Keine eigene Testausführung. Die 4898 Release-Einzeltests und ST-Smokes gelten für den vorherigen Commit, nicht als wiederholte Vollabnahme von `d53ae656`. Historische Replay-Abweichungen bleiben Gegenstand der einmaligen technischen Konsolidierung. Keine automatische Produktübernahme oder Mergefreigabe. Nächster Schritt: ausdrücklich beauftragte technische Konsolidierung und anschließend reguläre Übernahme; keine erneute Naturtestserie.
