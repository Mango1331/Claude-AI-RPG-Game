# U41 – persönlicher Test .335 · GPT-Review (21.12.2026)

**Ergebnis: Usertest im Bossraum blockiert. P0-Korrektur vor Fortsetzung empfohlen; keine neue allgemeine Forschung.** Der Nutzer bestätigte nach dem Erstbefund, dass weder Bossauswahl/Aktionsversand noch Swipe möglich waren; der Spielstand ist zwar mechanisch gebucht, aber nicht mehr bedienbar. Freie Welt wurde noch nicht erkundet.

## 1. Grundlage und Grenzen

* A0 live verifiziert: `experiment/211-openrouter-helper-single-runner` bei `567ebaa757c7b4ed3328a907d30ec5c6dd287f80`. Alle 45 Eventexportzeilen Build 4.3.0-c.6.6.335, Seed 925653700. Lokaler Installations-Git-SHA nicht im Export.
* [Originale und Prüfsummen](originale/MANIFEST.json): Chat-JSONL und Eventexport byteidentisch komprimiert; ST-Log unter Beibehaltung der Request-/Response-/Fehlernachweise redigiert (lokaler Serverpfad, öffentliche IP, Cloudflare-Ray-ID). [Wörtliches Nutzerfeedback](originale/USERFEEDBACK.txt). Keine Screenshots, kein Browser-DevTools-Log oder tatsächlicher Speicherzustand der Transport-Leases nach dem Timeout.
* 66 Chatnachrichten M0–65, davon 33 Nutzerinputs; 32 mit Record, 28 turn.begun, 525 Events. Die 45 Exportzeilen sind exakt mit den Events der Chatrecords identisch. M45 ist ein ungebuchter Nutzerinput, kein zusätzlicher Kampfzug. Kein eigener Fold-/Browserreplay oder neuer Modellaufruf. Produktcode am festgelegten .335-Commit gezielt gelesen.
* ST 1.19.1, GLM 5.3 Flash über Featherless Custom, 26 protokollierte Requests (12 Narrator, 12 Extractor, 2 Hilfsaufrufe), reasoning_effort low in allen 26. 2 Streaming-Narrationen, danach nichtstreaming. Ursache der Umschaltung nicht belegt. D2 im Narrator-Prompt, plan-c2.4 in Befehlsrecords und extract-H.1 in Extraktionen. 0 externe Planneraufrufe; die Freitext-Planerqualität ist hier nicht geprüft.

## 2. Verlauf und positive Befunde

Glassmere, Alaric Red, Mage/Waybinder (Arcane Wave, Flame Lance). Registrierung 50→30 Gold, Vertrag Husk Slime Hunt, PULSE-Reisehalt durch Falken nach 80 min der geplanten 225 min, anschließende restliche Reise; Suche und zwei Slime-Kämpfe. Abgabe M33: +60 Gold, +150 XP, Status completed/full. Bounty on the Glimmer Queen angenommen. Dungeonabschnitte 1–4, 3 Beetles und Quartz Ooze besiegt, zwei Rasten, gescheiterte Tarnung beim Boss. Letzter gebuchter Stand L5/F, 230/500 XP, 90 Gold, 74/100 HP, 188/208 MP. 5 Begegnungen angefangen/beendet, 7 besiegte Gegner, 1080 Kampf-XP +150 Quest-XP. Boss nicht bekämpft; Queen L8/F, HP 145, MEDIUM, aware.

Die normalen lokalen Aktionen, XP/Gold, Vertrag, Rast sowie Tarnung funktionieren in den exportierten Events insgesamt. M43s 41 HP Schaden ist korrekt nachvollziehbar: die drei Käfer handeln vor dem Mage (28 HP); Arcane Wave töten A/B, C überlebt mit 4 HP und handelt zu Beginn R2 nochmals (13 HP). Kein Grund für eine Balanceänderung oder Änderung rollender Initiative. M28 erfindet die Erzählung eine Perle im Spielerinventar, die Engine verweigert die Buchung korrekt. Die sechs delta.rejected umfassen u.a. beabsichtigte Ambient-/Kanonpreis-Filter und einen abzulehnenden Besitzgewinn, keine sechs Produktfehler.

## 3. Befunde

### U41-01 · P0 – Provider-Unknown blockiert den ganzen Spielzug, einschließlich Swipe

M64 gebundene Sneak-Reise in Teil 4, M65 Narrator 65.302 ms. Der folgende Extractor endet nach 125.841 ms mit `error_kind:remote_unknown` und »Remote completion is unknown. No automatic retry was sent.« Der ST-Log enthält Cloudflare 524 (Featherless). Die Engine verbucht dennoch den deterministischen Dungeonabschnitt, die Queen und genau einen misslungenen Tarnwurf (AGI 8 / PER 5, 61,54 %, d100 76); Panel: WORLD TAKEOVER INCOMPLETE, Apply again, Swipe. HUD zeigt Queen. Die Nutzerbeobachtung widerspricht dem vermeintlich fortsetzbaren Panel: Auswahl/Aktionsversand und Swipes gehen nicht.

Konkrete statische Ursachenhypothese: `src/v4/request_control.js` verwaltet dauerhafte Provider-Leases; bei nicht eindeutig terminaler Antwort bleibt unknown. Die Datei ist byteidentisch .333→.335 (Blob 8423b07cf01032bfe6115d9bb04a4569d5c94396). `index.js::actionView/actionBlocked` übergibt unknown an `src/action_status.js`: unknown hat Vorrang vor worldIncomplete und blockiert die Bedienung. `averethInterceptor` bricht auch Swipe-Generierungen bei blockiertem Provider ab. `action_composer.js` sperrt Auswahl/Send. `resumeActionCompletion`/allowOne existieren bereits, aber die konkrete Betätigung/Anzeige beim Nutzer ist nicht aufgezeichnet; tatsächliche Wiederherstellung im Browser noch zu reproduzieren. Der 524 beweist nicht, dass die entfernte Generierung definitiv beendet war. **Nicht** die Kapazitätssicherheit entfernen oder blind automatisch neu senden. Korrekturziel: konsistente Trennung von gebuchtem Spielzustand und Transportstatus, verständliche tatsächlich bedienbare kontrollierte Recovery, kein Dauerlock, keinerlei doppelte Buchung/Remote-Überlappung ohne bewusste Freigabe. Prüfe ob rein lokale Aktionen ohne Providerbedarf sicher fortgesetzt werden können, ohne ausstehende Resultate zu übernehmen. Erst isoliertes ST-Replay mit echter Oberfläche beweist Behebung.

### U41-02 · P1 – Wächter wird bei mehrphasiger Bewegung fälschlich mitgenommen

M40 `npc.glimmerdeep_watcher` am Eingang. M41 gebundener Enter-Dungeon-CTA mit zusätzlichem Text zur Guild Plate. M42 beschreibt die Wache, die ausdrücklich zur Hütte zurückkehrt, dann die Reise in Teil 1. Extractor meldet die Wache als person/here:true ohne Ort. Events: at = loc.glimmerdeep_grotto; scene.moved → l1_s1; scene.entered(watcher); at = l1_s1. M46 markiert dieselbe Wache als wary und Zeugen des Beetle-Kampfes. Eindeutige Zustandsverfälschung, nicht bloß eine Avatar-Anzeige. Die Ursache liegt an der Schnittstelle zwischen Extraktion zeitlicher Präsenz und Ortsübernahme. Prüfe das vorhandene gemeinsame Orts-/Anwesenheitsmodell. Personen an Zwischen-/Startorten dürfen nicht am Endort landen, sofern sie nicht ausdrücklich mitgehen oder dort angekommen sind. Gegenfälle: echte Begleitung, NPC bleibt am Gate, Rückkehr und erneutes Wiedersehen, korrekte Zeugen (auch Händler/Stadtwachen/andere Ortsübergänge). Keine NPC-Namens-Sonderregel.

### U41-03 · P1/P2 – Erzählgedächtnis, Besetzung und dargestellte Wahrheit

* M61 schildert den in M56 besiegten Quartz Ooze als unversehrt am Pool; mechanisch keine Wiederbelebung. Reproduzierbar anhand der vorherigen Kampf-/XP-/Todesbuchung sowie M61-Narrator-Anfrage prüfen, warum tote Kreatur wieder als lebend erzählt wird.
* M65 DUNGEON AHEAD gibt nur die Glimmer Queen vor, der Narrator beschreibt Dutzende Arbeiter und vier Soldaten, benennt die Queen nicht. Engine-Standardübernahme stellt korrekt genau die Queen dar, Extraktion scheitert. Separat behandeln: fehlerhafte Narrative schon vor dem Providerfehler vs. korrekte deterministische Fallbackbesetzung. Roster und Todeszustände in aktuellem Kontext verbindlich halten, ohne normalen Kulissenfreiraum zu zerstören.
* M28 erfundene Perle, korrekt verweigerte Inventarbuchung; sichtbarer Erzählkonflikt. M42 erzählt die Käfer teils ohne sichtbare Reaktion, Engine setzt bei gewöhnlicher Ankunft aware. Letzteres ist kein Nachweis eines falschen Würfels; nur echte Diskrepanz korrigieren.
* M12 PULSE-Danger erzeugt Falken, der erzählerisch gegen etwas in der Hecke gerichtet ist; tatsächlicher Spielerangriff M13 (Hawk handelt zuerst laut Initiative, eröffnet aber nicht selbst). 5/5 Kämpfe durch Spieleraktionen. Kein freier Welt-/Wildnistest, keine Aussage über natürliche Angriffsquote oder Gesamt-PULSE-Funktion. Kein pauschales Erhöhen von Aggression, keine neuen Würfe.

### U41-04 · P1/P2 – ungebuchter Eingabeversuch M45

M45 und M46 identischer Nutzertext. Nur M46 mit Action-Input/IR und mechanischem Record, genau ein Kill, keine doppelte Buchung. Ohne Browserlog kein Beleg, warum M45 leer blieb; Nutzer bestätigte am Ende den P0-Blocker, nicht separat den M45-Auslöser. Abgleich mit Command-/Binding-/Save-/Generation-Lifecycle, gezielte Gegenprobe gegen verschluckten oder doppelt gebuchten Aktionsversand, klare UI-Fehlermeldung. Nicht vorschnell als Doppelangriffsfehler bewerten.

### U41-05 · P1 – Antwortzeit spürbar verschlechtert

[U40 .333 Originalchat](../user-20261220-191349-333/originale/chat.original.jsonl.gz) unabhängig heruntergeladen, komprimierter SHA256 607e220706b3d150c0176b0949147cf538f78c276f77cf721c5c954a604ad453 stimmt zum damaligen Manifest. Beide Runs gleiches angegebenes Modell. Vergleich aus gespeicherten `narration.ms` / `extraction.ms`, keine Messung der gesamten UI-Wartezeit, keine Provider-Preis- oder Lastannahme.

| Messwert | U40 .333 | U41 .335 |
|---|---:|---:|
| Narrationen | 24 | 12 |
| Median Narrator (alle) | 15,077 s | 23,872 s |
| Mittelwert Narrator | 16,281 s | 49,147 s |
| Maximum Narrator | 24,483 s | 199,398 s |
| Narrator ≥60s | 0 | 3 |
| Median Extractor (applied) | 9,925 s | 11,999 s |
| Median Narrator+Extractor (applied) | 25,394 s | 36,327 s |

U41: M10 199,398 s Narrator (182,131 s bis erster Token), M61 135,615 s, M65 65,302 s (+125,841 s Extractor/524). 11/12 Extraktionen applied ohne Retry. Median engine_ms 15,0 ms (32 Userrecords), max 27 ms; kein Beweis über Renderlatenz. Story-Kontext-Schätzwert Median 2627,5→2861,5, erzählte Zeichen Median 1780,5→1508; dies sind keine gesamten Provider-Input-Tokens. Neuer statischer D2-Vertrag 39.294→8.042 UTF-16-Codeeinheiten, kein Beweis für Gesamtanfragekosten/-zeiten. [Einzelwerte](TIMINGS.tsv). Provider-/Warte-/Übertragungs-/Promptgrößeneffekte auseinanderhalten, keine voreilige Schuldzuweisung an Code oder Provider und keine große neue Planner-/Narrator-Forschung. Tatsächlich belegbare technische Ursachen korrigieren.

### U41-06 · P3 – alte Startnachricht

Persönlicher Greeting-Text nennt 5 Silver, mechanisch 50 Gold. Das Paket-Fallback ist neutral, kein Schaden am Besitz. Hinweis zur Nutzerkonfiguration, keine neue Wirtschaft.

## 4. Entscheidung

.335 bleibt integrierter A0-Referenzstand, persönliche Spielabnahme wegen P0 **nicht bestanden**. Der Nutzer beauftragt einen gezielten .336-Korrekturauftrag einschließlich unabhängiger tieferer Prüfung des ganzen U41-Runs durch Codex und direkter Korrektur bestätigter relevanter Fehler. [Auftrag](AUFTRAG_336.md). Keine Produktimplementierung durch dieses Review, keine Update-/Testfreigabe für .336 und keine Providerkosten. Freie Welt, E-Balance, allgemeine Altlasten und neue Features bleiben außerhalb.
