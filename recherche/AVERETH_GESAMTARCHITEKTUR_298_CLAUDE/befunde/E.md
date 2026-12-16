# E · Performance und Ressourcenverbrauch (Messungen)

Teil des [Befundverzeichnisses](../BEFUNDE.md) der [Gesamtarchitekturprüfung A0 .298](../README.md). Prioritäten: Bereich → Prüfung → Ende.

## E-01

**Verifizierte Ganzchat-Speicherung ist der größte lokale Kostenblock und wächst linear**

- Priorität: Bereich P2 → Prüfung P2 → **Ende P2** · Paket S (Speicherung)
- Prüfurteil: **bestätigt** · Relevanz im natürlichen Spiel: mittel · Empfehlung tragfähig: ja · Kategorie performance · Konfidenz des Bereichs hoch

**Problem.** Je erzähltem Zug laufen fünf verifizierte Speicherungen: zwei native ST-Saves über den fetch-Hook sowie dirty vor dem Erzähler, pending vor dem Weltabgleich und applied danach. Jede write() klont den ganzen Chat, bildet fünf kanonische (schlüsselsortierte) Ganzchat-Signaturen, liest den Chat vorab und nach dem Schreiben vollständig zurück. Die Client-CPU dafür wächst linear mit der Chatgröße. Bei 199 Nachrichten (User30) sind es ≈ 1,1 s je Zug, bei 1.000 Nachrichten ≈ 5,2 s und bei 2.500 ≈ 13,8 s. ST-Server-I/O ist dabei nicht enthalten. Die Engine-CPU desselben Zugs liegt bei 0,13 / 0,41 / 1,07 s. Die pending-Speicherung liegt vor dem Extractor-Start und verlängert damit direkt den Weltabgleich. Die reine Telemetrie narration.context steht doppelt in jeder Antwort (extra und swipe_info) und wird nie gekürzt.

**Belege.**

- `src/v4/action_persistence.js:14` – recordSignature = canonical(chat): JSON mit rekursiv sortierten Schlüsseln über den ganzen Chat
- `src/v4/action_persistence.js:53,73,79,86 und :39` – Fünf Signaturen je write: frozenSignature, liveSignature vor Vorab-Lesen, vor Schreiben und nach verify sowie die Signatur des zurückgelesenen Chats; bei Revisionsrückstand kommt :61 hinzu
- `src/v4/action_persistence.js:51,74–77,82,36–37` – Voller structuredClone, Vorab-Lesen /api/chats/get, Schreiben /api/chats/save und erneutes /api/chats/get zum Rücklesen
- `index.js:597–609` – Der fetch-Hook leitet jede native ST-Speicherung in persistence.write
- `index.js:550, :692→:711, :395` – dirty-Speicherung vor dem Erzähler; pending-Speicherung, erst danach startWorld; applied-Speicherung nach dem Weltabgleich
- `src/v4/persist_view.js:6–10` – compactRecord entfernt nur panel und hud älterer Antworten, narration.context bleibt
- `src/v4/runtime.js:1188,1457,1545` – narration.context wird nur weitergetragen; Fold und Engine lesen es nicht (reine Diagnose)

**Messung.** persist_bench.mjs (Kopie von createChatPersistence mit In-Memory-Server, Server-JSON-Zeit abgezogen, Median aus 3–7 Läufen, Node 22, 4-Kern-VM) misst die Client-CPU je Speicherung: 72 ms (User33, 0,92 MB), 142 ms (User28, 1,66 MB), 229 ms (User30, 2,35 MB), 299 ms (synth. 300 Nachr., 2,8 MB), 464 ms (500), 1.043 ms (1.000, 9,6 MB), 1.517 ms (1.500), 2.361 ms (2.000), 2.754 ms (2.500, 24,4 MB). Bei 2.500 Nachrichten zerfällt das in recordSignature 374 ms je Aufruf (×5), structuredClone 295, stringify 140, parse 108 (×2). Prototyp in proto_k2/ (nur Scratch: Signatur als Klartext-JSON, Fast Path ohne Abweichung) ergibt 91 / 551 / 1.335 ms, also −60 / −47 / −52 %. narration.context (diag_share.mjs) macht 26 % der User30-Datei, 18 % von User33 und 45 % der synthetischen 1.000er aus. Nur für die letzten 20 Antworten gespeichert, sinkt die Datei um 20 %, 4 % bzw. 43 %. Je Nachricht (storage.mjs, User30) entfallen auf eine Antwort 16,9 KB (Record 6,65 KB, identische swipe_info-Kopie 6,67 KB, Text 1,2 KB, narration 3,1 KB je Kopie), auf eine Spielernachricht 6,7 KB (davon events 4,7 KB). Wachstum User30: 23 KB → 2,30 MB über 199 Nachrichten, linear ≈ 11,6 KB je Nachricht.

**Vorarbeiten.** Bestätigt AVERETH_283_PERFORMANCE_VERTIEFUNG_CLAUDE §0/§4: fünf Speicherungen erklären ≈ 95 % der Hostzeit. Seitdem ist F12-1 (persistView) umgesetzt; synthetisch halbiert es die Bytes bei 1.000 und 2.500 Nachrichten. K1 (Extractor parallel zur pending-Speicherung), K2 (billigerer Signaturvergleich) und K3 (kompakte Diagnose) sind auf A0 nicht umgesetzt. GPT maß für K2 im echten ST −24 % je Speicherung. Meine −47 bis −60 % sind reine Client-CPU ohne I/O und daher höher, also kein Widerspruch. Die ST-Gesamtzeit (Netz, Festplatte, Backups) habe ich nicht neu gemessen.

**Varianten.**

- **A** (optimieren): Drei kleine Bausteine bei gleicher Annahmemenge: (1) Signaturen zuerst als Klartext vergleichen, den kanonischen Vergleich nur bei Abweichung als Rückfall; (2) narration.context wie panel/hud nur für die letzten 20 Antworten speichern (persistView erweitern); (3) Extractor-Anfrage parallel zur pending-Speicherung starten, die Anwendung wartet weiter über afterHostSaves (index.js:358).
- **B** (vereinfachen): Weniger verifizierte Speicherungen je Zug: Vorab-Lesen, Rücklesen und Signatur nur für die buchungsrelevanten Speicherungen (dirty vor dem Erzähler, applied). Native ST-Saves nur mit Revisionsprüfung.
- **C** (Alternative): Getrennte Ablage nach ENT-258/271: Ereignisse append-only neben dem Chat, ST-Chat nur Anzeige. Prüfaufwand dann O(Änderung) statt O(Chat).
- **D** (unverändert): Unverändert lassen. Bei heutigen Kampagnenlängen bis ≈ 200 Nachrichten sind es ≈ 1,1 s Client-CPU je Zug, etwa 2,5 % der Zugzeit.

**Empfehlung des Bereichs (Variante A).** Variante A als ein kleines Paket umsetzen; die Garantien bleiben gleich, weil der kanonische Vergleich als Rückfall erhalten bleibt. Die Diagnosetiefe entscheidet der Nutzer (siehe user_decisions). Danach die reale Hostzeit mit E-06 im Record messen, statt sie weiter hochzurechnen. B und C erst prüfen, wenn reale Kampagnen über 1.000 Nachrichten gehen.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| 0 | + | 0 | + | 0 | 0 | M | niedrig |

**Prüfung (V2-performance-speicher).** Geprüft: Code: src/v4/action_persistence.js:47 (structuredClone), :53 frozenSignature, :73, :79 und :86 liveSignature, :39 Signatur des zurückgelesenen Chats (frozenSignature wird übergeben, daher kein zweiter ??-Zweig). Das sind 5 kanonische Ganzchat-Signaturen je write, plus :61 bei Revisionsrückstand. Vorab-Lesen :74–76, Schreiben :82, Rücklesen :36–38. Der fetch-Hook index.js:598–603 leitet native ST-Saves in persistence.write, sofern hasStoredCampaign gilt. Avereth-eigene Saves: index.js:550 (dirty, bei neuem Spielerzug immer dirty=true, runtime.js:1073/1076), :692 (pending, erst danach startWorld :711) und :395 (applied). Die zwei nativen ST-Saves je Zug sind aus dem A0-Code allein nicht ableitbar, weil sie im ST-Code liegen. Belegt sind sie durch die echte ST-Zählung in recherche/AVERETH_283_PERFORMANCE_VERTIEFUNG_CLAUDE.md:199 (5 Saves und 10 Ganzchat-Lesungen in 22/22 Zügen). persist_view.js:6–10 entfernt nur panel/hud. host.js:44–47 (syncSwipe) kopiert den ganzen extra-Block nach swipe_info. In src liest niemand narration.context; nur ST-Smokes lesen es für die jüngste Antwort. Nachmessung mit persist_bench.mjs: User30 234 ms, User28 140 ms, User33 86 ms je Speicherung (Befund: 229/142/72), davon recordSignature 36,7 ms je Aufruf ×5. Eigenes ctx_share.py: narration.context 27,4 % (User30), 18,8 % (User33), 26,5 % (User28). Außerhalb der letzten 20 Antworten 20,8 % / 4,6 % / 18,5 %. Modellzeit (telemetry_all.json, 9 persönliche Chats): Erzähler-Median 23,9 s, Extractor 16,6 s, Planer 5,8 s, zusammen also ≈ 45 s.

*Korrekturen:* Die 1,1 s je Zug bei User30 sind reine Client-CPU. Die echte Hostzeit liegt höher. Aus der .283-Sandbox (0,5 MB: 0,21–0,32 s je Save; F12-1-Form 10,4 MB: 2,2–2,3 s) ergeben sich für 2,35 MB grob 0,5–0,6 s je Save (hochgerechnet, nicht gemessen). Auf der Featherless-Route liegen nur 4 der 5 Saves auf dem Pfad (#4 überlappt den Extractor). Realistisch sind also ≈ 2–2,5 s je Zug, etwa 4–5 % statt 2,5 % der Zugzeit. Das Wachstum beträgt grob +0,8 s je Zug je 100 Nachrichten. Bei heutigen natürlichen Kampagnen (83–199 Nachrichten) ist das gegenüber ≈ 45 s Modellzeit nicht spürbar. Erst ab ≈ 500 Nachrichten wird es mit ≈ 10 % relevant, ab 1.000 mit ≈ 20 %. Das Extractor-Delay durch die pending-Speicherung fällt in die Lesezeit des Spielers und ist bei heutigen Längen kaum wahrnehmbar.

*Begründung der Prüfpriorität:* P2 ist nur mittelfristig gerechtfertigt. Bei 45 s Modellzeit und 80–200 Nachrichten bleibt der Anteil unter ≈ 5 %. Es ist aber der mit Abstand größte lokale Kostenblock und wächst linear. ENT-258/271 (Nutzerentscheidung) setzt 5.000 Nachrichten als technische Zielgröße. Für die heutige Pre-Beta-Spielweise mit neuer Kampagne nach größeren Updates (Kanon Z. 81) wäre es eher P3.

*Prüfhinweis zur Empfehlung:* K3 (narration.context nur für die letzten 20 Antworten) zuerst. Es ist eine reine Vereinfachung ohne Garantieverlust: −20 % Datei bei User30, und alle Lese-, Schreib- und Parse-Kosten sinken mit. K2 (Klartextvergleich, kanonischer Vergleich als Rückfall) ist klein und vertretbar. K1 (Extractor parallel zur pending-Speicherung) zurückstellen: Es verändert die Fehlersemantik bei fehlgeschlagener pending-Speicherung, ist also nicht 'niedrig' riskant, und bringt bei heutigen Längen kaum spürbaren Nutzen.


## E-02

**Spürbare Wartezeit ist Modellzeit; der Weltabgleich sperrt die nächste Eingabe im Median 16,6 s**

- Priorität: Bereich P2 → Prüfung P2 → **Ende P2** · Paket W (Wartezeit)
- Prüfurteil: **teilweise** · Relevanz im natürlichen Spiel: hoch · Empfehlung tragfähig: ja · Kategorie modellaufrufe · Konfidenz des Bereichs mittel

**Problem.** Die reale Telemetrie aus 9 persönlichen Kampagnen (.283–.290, 328 erzählte Züge) ergibt im Median 45,2 s sequentielle Modellzeit je Zug (p90 83,2 s, Maximum 236,8 s); 76 Züge liegen über 60 s. Anteile: Erzähler 55 %, Extractor 40 %, Planner 5 % (bei Freitext 16 %). Die Engine-CPU beträgt 0,045 %. Nach der Erzählung sperrt der Weltabgleich das Senden, im Median 16,6 s (p90 37 s). Die Dauer hängt an der Ausgabelänge: Auch eine Extraktion ohne ein einziges Delta dauert 7,1 s, eine mit 3–5 Deltas 21,4 s. Die Eingabelänge erklärt im beobachteten Bereich kaum etwas. Engine-seitige Optimierung (CPU, Fold) wirkt deshalb nicht spürbar auf die Spielzeit.

**Belege.**

- `Telemetrie extra.avereth.*.llm / narration.ms (9 Chats, data/telemetry_all.json)` – Medianlatenzen: Erzähler 23.921 ms, Extractor 16.572 ms (Prompt 11.867 / Completion 241 Tokens), Planner 5.818 ms (Prompt 14.930 / Completion 49), Forge 12.317 ms (n=1). cached_tokens in allen Aufrufen 0
- `src/action_status.js:7–8` – worldRunning und saving setzen blocked:true; der Text bleibt Entwurf
- `index.js:49 (compactOutput:false), src/v4/runtime.js:1369–1372` – Die kompakte Extractor-Ausgabe ist implementiert, aber standardmäßig aus
- `src/v4/extract.js:180 (extractorSystem)` – Der Extractor-Systemtext hat 38.199 Zeichen, davon 25.596 im Abschnitt FORMAT

**Messung.** turn_latency.mjs und telemetry.mjs über 9 Chats. Aufrufe je erzähltem Zug 2,39, ohne die entfallenen Brett-Aufrufe 2,33. Verteilung über 404 Spielerzüge: 0 Aufrufe 74×, 2 Aufrufe 218×, 3 Aufrufe 101×, 4–5 Aufrufe 10×. regress.mjs (OLS): Extractor 55 ms je Completion-Token, r(Completion, ms) = 0,74, r(Prompt, ms) = 0,15 bei Prompts zwischen 9,9K und 16,6K Tokens. Extraktionszeit nach Deltazahl: 0 Deltas 7,1 s (n=44), 1–2 Deltas 13,7 s (n=132), 3–5 Deltas 21,4 s (n=123), ab 6 Deltas 27,2 s (n=28). Narrator-ms enthält die dirty-Speicherung (index.js:546 vor :550); das ist vernachlässigbar.

**Vorarbeiten.** Deckt sich mit .283 Claude §3: Der Extractor ist ausgabegetrieben (R² 0,81), Reasoning macht etwa 39 % seiner Ausgabe aus, Nullfelder 5 %. Auf OpenRouter/Wafer lag der Extractor-Median bei 3,7 s statt ≈ 20 s (.282). Das Brett ist inzwischen entfallen; damit ist die frühere Ausreißerquelle (Startbrett 54–112 s) weg. User33 nennt den Weltabgleich ausdrücklich als „größten Leerlauf“.

**Varianten.**

- **A** (optimieren): Extractor-Ausgabe verkleinern: compactOutput einschalten, weniger Zitate, weniger Reasoning. Der Gewinn ist nur hochgerechnet (Nullfelder ≈ 5 % → ≈ 0,7 s), Reasoning ist auf GLM-5.3-Flash/Featherless laut Vorbericht nicht abschaltbar. Nur mit kleinem bezahltem A/B (ENT-326).
- **B** (vereinfachen): Weltabgleich präsentationsseitig überbrücken: Übergangsanimation und klarer Status, ohne neue Modellaufrufe (User33-Wunsch). Verkürzt nichts, verbessert nur das Gefühl.
- **C** (Alternative): Eine schnellere bzw. cachefähige Route für den Extractor kontrolliert vergleichen (ENT-257). In .282 lag der Median bei 3,7 s statt ≈ 17–20 s. Das ist eine Nutzer- und Budgetentscheidung.
- **D** (unverändert): Unverändert lassen und keine Engine-Optimierung zur Latenzsenkung unternehmen.

**Empfehlung des Bereichs (Variante C).** Performancearbeit an der Engine-CPU bringt für das Spielgefühl nichts (0,045 %). Der einzige gemessene große Hebel auf die Wartezeit ist die Extractor-Route, belegt aus .282. Empfehlung: den budgetierten Routenvergleich nach ENT-257 als nächste Stufe, falls die Weltabgleich-Wartezeit die Hauptbeschwerde bleibt. A nur im selben A/B mitprüfen, B unabhängig davon als UI-Thema.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| 0 | ++ | 0 | + | 0 | 0 | M | mittel |

**Prüfung (V1-modelle-latenz).** Geprüft: E-performance/data/telemetry_all.json: Erzähler 23.921 ms (n = 328), Extractor 16.572 ms (n = 327), Planner 5.818 ms, cached 0. Quelle sind 9 persönliche Chats User23–User33 (.283–.290, Featherless, GLM-5.3-Flash), also natürliche Daten (Manifeste/READMEs der Ordner geprüft). Eigene Nachmessung: verify/V1-modelle-latenz/turn_sum.py liefert vor dem sichtbaren Text (Planner, Brett, Erzähler) Median 26,6 s (p90 70,3 s) und danach X Median 16,5 s (p90 37,1 s). plan_lat.py: X r(Completion, ms) = 0,61, r(Prompt, ms) = 0,10. Sperre bestätigt (action_status.js:7 und Composer-Intercept, siehe A-07). slack.py: nächste Sendung im Median 100 s nach Erzählungsende, nur 6 % innerhalb von 10 s nach der Freigabe. presentation.js:1-60 und frame.js:288-290/390-394: Auf A0 läuft während 'Weltabgleich läuft' bereits ein Reise- bzw. Zwischenfilm (voyage/interlude) bis zum Ende des world-jobs (Bühne IV Plus, .291, ENT-475).

*Korrekturen:* 'Sperrt die nächste Eingabe im Median 16,6 s' beschreibt die Sperrdauer, nicht die erlebte Wartezeit. Die meisten Sendungen kommen lange nach der Freigabe. Erlebt werden vor allem die ≈27 s vor dem Text: kein Streaming, alle ST-Logs der Nutzerläufe zeigen stream:false (siehe E-03). Dazu kommt die Bühne, die bis X-Ende stehen bleibt. Variante B (Übergangsanimation) ist auf A0 schon umgesetzt und im Befund nicht erwähnt. Variante C ist die bestehende Nutzerentscheidung ENT-257 (Budgetfreigabe offen).

*Begründung der Prüfpriorität:* Wartezeit ist laut U33 der größte Leerlauf. Der Routenvergleich beschleunigt Erzähler und X zugleich und ist der einzige große gemessene Hebel. Zuerst sollten aber die kostenlosen Schritte (Streaming, Animationen auf A0) im nächsten natürlichen Lauf beurteilt werden.

*Prüfhinweis zur Empfehlung:* Reihenfolge: (1) Streaming im persönlichen Profil (E-03, kostenlos). (2) Nächster natürlicher Lauf auf A0 mit den vorhandenen Zwischenfilmen und Nutzerurteil zur Wartezeit. (3) Erst danach den budgetierten ENT-257-Vergleich. compactOutput (A) nur im selben A/B.


## E-03

**Das ausgelieferte Erzähler-Preset schaltet Streaming aus, obwohl ENT-256 Streaming als persönliche Einstellung festlegt**

- Priorität: Bereich P2 → Prüfung P2 → **Ende P2** · Paket W (Wartezeit)
- Prüfurteil: **bestätigt** · Relevanz im natürlichen Spiel: hoch · Empfehlung tragfähig: ja · Kategorie ui · Konfidenz des Bereichs mittel

**Problem.** Der Erzähler macht 55 % der Modellzeit aus (Median 23,9 s, p90 38,5 s). Ohne Streaming sieht der Spieler bis zum Ende nichts. Das Produkt-Preset „Avereth Narrator V4.json“ setzt stream_openai:false, und laut eigener Doku setzt der Import Streaming zurück. Das Produkt unterstützt Streaming (narrator_stream.js). Ob der Nutzer es persönlich wieder einschaltet, lässt sich aus den Exporten nicht feststellen.

**Belege.**

- `presets/Avereth Narrator V4.json:18` – "stream_openai": false
- `docs/LOREBOOK.md:297` – „der Import setzt Streaming und andere Profilwerte zurück“
- `docs/LIVE_RUNNER.md:353` – Im Live-Runner ist Streaming absichtlich aus, damit ST jede Antwort loggt; der Runner setzt das unabhängig vom Spieler-Preset
- `src/v4/narrator_stream.js:1–59, index.js:425` – SSE-Verarbeitung und eine Unvollständigkeitssperre (incomplete/streamNotice) sind vorhanden
- `ideenregister/REGISTER.md ENT-256` – Nutzerentscheidung: Narrator-Streaming einschalten; P/X bleiben unverändert

**Vorarbeiten.** .283 Claude §2 Nr. 2: „offen, Nutzerhandlung“; das persönliche Profil hatte damals stream:false in 48/48 Requests. Auf A0 ist das ausgelieferte Preset unverändert.

**Varianten.**

- **A** (optimieren): Ein Spieler-Preset mit stream_openai:true ausliefern; Live-Runner und Smokes behalten ihre eigene Einstellung.
- **B** (vereinfachen): Statt Streaming ein Zwischenbild bzw. eine Animation während der Erzählung (vgl. E-02 B).
- **D** (unverändert): Unverändert lassen; der Nutzer stellt selbst um.

**Empfehlung des Bereichs (Variante A).** Spieler-Preset mit Streaming ausliefern, sofern der Nutzer bestätigt, dass er nicht absichtlich ohne Streaming spielt. Danach die Zeit bis zum ersten Token einmal kostenlos aus der Browserkonsole messen.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| 0 | + | 0 | + | 0 | 0 | S | niedrig |

**Prüfung (V1-modelle-latenz).** Geprüft: presets/Avereth Narrator V4.json:18 'stream_openai': false; ebenso das Preset 'Card before Lore'. docs/LOREBOOK.md:297 (der Import setzt Streaming zurück), docs/LIVE_RUNNER.md:353, index.js:2/118-124/614-624 (Streaming-Unterstützung), ideenregister/REGISTER.md:5189 (ENT-256 festgelegt). Persönliche ST-Logs: User26 .286 34/34, User29 .287 70/70, User30 .288 130/130 Anfragen mit stream:false. Darunter 56 Erzähleranfragen (temperature 0.9, max_tokens 4096). Wartezeit vor dem Text: Median 26,6 s, p90 70 s (turn_sum.py).

*Korrekturen:* 'Ob der Nutzer es persönlich wieder einschaltet, lässt sich aus den Exporten nicht feststellen' ist zu vorsichtig. Die ST-Logs von drei persönlichen Läufen belegen: Der Nutzer spielt ohne Streaming, ENT-256 ist im Profil nicht umgesetzt. Die Zeit bis zum ersten sichtbaren Prosatoken mit dem Reasoning-Modell ist weiterhin nicht gemessen; Reasoning-Tokens könnten den Gewinn schmälern.

*Begründung der Prüfpriorität:* Es ist der billigste Hebel auf die größte erlebte Wartezeit (≈27 s ohne sichtbaren Text) und bereits beschlossen (ENT-256). Unter den Latenzpunkten sollte er zuerst kommen. Kein P1, solange der Gewinn bis zum ersten Token mit Reasoning nicht gemessen ist.

*Prüfhinweis zur Empfehlung:* Am einfachsten: Der Nutzer schaltet Streaming in seinem Profil ein, keine Codeänderung. Ein Spieler-Preset mit stream_openai:true ist die Alternative, wenn er Presets per Import übernimmt. Danach einmal die Zeit bis zum ersten Prosatext in der Browserkonsole messen und die Bühne im Streaming-Modus kurz prüfen (Smoke ist vorhanden).


## E-04

**Engine-CPU je Zug ist kein Engpass; sie wächst linear durch wiederholte Ganzchat-Prüfungen**

- Priorität: Bereich P4 → Prüfung P4 → **Ende P4** · Paket X (bewusst lassen)
- Prüfurteil: **bestätigt** · Relevanz im natürlichen Spiel: gering · Empfehlung tragfähig: ja · Kategorie redundanz · Konfidenz des Bereichs hoch

**Problem.** Der autoritative Pfad faltet je erzähltem Zug sechsmal den ganzen Chat ab Nachricht 0. Dazu kommen 7–8 historyKey-Hashes über Text und Events aller Nachrichten, bei HUD-Zügen außerdem actionPrefix (kanonischer Ganzchat-Hash). Zwei der Folds laufen direkt hintereinander ohne await über dasselbe Präfix. Die Kosten wachsen mit 0,42 ms je Nachricht und Zug. Absolut sind sie unerheblich: im Browser median 17 ms je Zug, offline bei 199 Nachrichten ≈ 130 ms, bei 2.500 Nachrichten ≈ 1,07 s (Folds plus historyKey sind dann 60–88 % davon). Das ist immer weniger als die Persistenz (E-01) und deutlich weniger als die Modellzeit. Listensuchen über Fakten, Erinnerungen und Entitäten sind laut Profil kein Hotspot (knowledge/retrieval < 2 % Selbstzeit).

**Belege.**

- `src/host.js:179–184` – foldChat startet ohne start immer bei 0; laut Kommentar übergibt der autoritative Pfad nie einen Startpunkt
- `src/v4/runtime.js:950, src/host.js:354` – Zwei Folds in prepareGenerationAsync (staged bis u, turnBlock bis u+1)
- `src/v4/runtime.js:1197, 1345/1347, 1241/1349, 1494` – Vier Folds im Antwortpfad. blockedAt() und extractionRequest() falten (chat,id) direkt nacheinander, ohne await dazwischen
- `src/v4/runtime.js:1120–1122, :936–937, :1354–1359` – historyKey = hash32(JSON.stringify(ganzes Präfix mit allen Events)), mehrfach in current()-Prüfungen
- `src/action_input.js:53–60` – actionPrefix: kanonischer Hash über alle Records (HUD-Züge, Composer-Revision)
- `src/v4/runtime.js:894–901` – turnPerf zählt nur den prepare-Teil vor turnBlock (Browser-perf: folds 1)

**Messung.** Browser-Telemetrie perf (404 Züge, 9 Kampagnen): engine_ms Median 17, p90 39, Maximum 86 ms; fold_ms Median 2. Offline-Replay User30 mit aufgezeichneten Antworten (turn_replay.mjs, 3 Läufe), Nachrichten 170–198: prepare 66–68 ms, Antwortpfad 63–68 ms, davon Folds 14 bzw. 29 ms. Synthetische A0-Kampagne bis 2.500 Nachrichten (regie.mjs, Kopie des Forschung-F-Werkzeugs): 33 ms (100), 414 ms (1.000), 1.072 ms (2.500) je erzähltem Zug, Steigung 0,423 ms je Nachricht; 5.000 Nachrichten ≈ 2,1 s (Hochrechnung). Instrumentierte Kopie bei 2.500: prepare 533 ms (Folds 141, historyKey 4× zusammen 175 ms), Antwort 518 ms (Folds 276, historyKey 175 ms). Ein Fold: 6,3 ms bei User30 (199 Nachrichten, 1.742 Events, Zustand 224 KB), 24 ms bei 1.000, 49–50 ms bei 2.500 (Zustand 1,24 MB, davon memories 55 %). CPU-Profil (node --cpu-prof) User30: Selbstzeit historyKey 13,4 %, hash32 4,4 %, canonical 3,3 %, applyEvent 2,8 %; inklusiv foldChat 23 %, historyKey 19 %; currentFacts/retrieval ≈ 1 %.

**Vorarbeiten.** Bestätigt .283 Claude Zeile 10 („F6 zurückgestellt bleibt richtig“) und den Fachplan F. TECH-25 (F6) ist weiter nicht umgesetzt, mit gutem Grund. Neu belegt: die doppelte Fold-Prüfung ohne await (runtime.js:1347–1349) und der Anteil von historyKey (≈ 33 %) neben dem Fold.

**Varianten.**

- **A** (optimieren): Kleine Bereinigung: den Fold aus blockedAt() in extractionRequest weiterverwenden; historyKey je Phase einmal berechnen. Spart etwa 1/6 der Folds und mehrere Hashes, Garantien unverändert.
- **B** (vereinfachen): Ein gemeinsamer Revisionsdienst (TECH-20) ersetzt historyKey, actionPrefix, recordSignature und stampOf durch einen Digest je Nachricht (Memo nach Record-Identität). Vorsicht: Records werden teils direkt verändert (r.command.posted, host.js:317, runtime.js:1090).
- **C** (Alternative): Inkrementeller autoritativer Fold ab geprüftem Checkpoint (F6/TECH-25).
- **D** (unverändert): Unverändert lassen. Heute unter 0,3 % der Zugzeit; bei 2.500 Nachrichten ≈ 1 s gegenüber ≈ 14 s Persistenz und ≈ 45 s Modellzeit.

**Empfehlung des Bereichs (Variante D).** Nicht aus Performancegründen umbauen. Die doppelte Prüfung (runtime.js:1347–1349) kann bei einer ohnehin anstehenden Änderung in runExtraction mitbereinigt werden. B ist eine Vereinfachungsfrage für das Revisions-/Architekturfeld, keine Performancefrage.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0 | S | niedrig |

**Prüfung (V2-performance-speicher).** Geprüft: runtime.js:931/950/1078/1095/1197/1241/1345/1363/1494/1565/1654: foldChat-Aufrufe per grep bestätigt. blockedAt() (:1343–1346) und extractionRequest (:1241) falten (chat,id) direkt nacheinander ohne await (:1347–1349). historyKey (:1120–1122) ist hash32(JSON.stringify(ganzes Präfix)). host.js:179–184: ohne start immer ab 0. Eigenes perf_rec.py über die perf-Felder der 9 persönlichen Chats: 404 Züge, engine_ms Median 17, p90 39, max 86, fold_ms Median 2. Eigene Foldzeit: User30 7,5 ms, synthetisch 2.500 Nachrichten 58,5 ms (Befund: 6,3 bzw. 49–50 ms).

*Korrekturen:* Keine wesentlichen. turnPerf (runtime.js:894–901) misst nur den prepare-Teil. Die Browserwerte unterschätzen also die gesamte Engine-CPU je Zug, wie der Befund selbst angibt.

*Begründung der Prüfpriorität:* Unter 0,3 % der Zugzeit bei heutigen Längen. Auch bei 2.500 Nachrichten ≈ 1 s gegenüber ≈ 45 s Modellzeit und deutlich mehr Persistenz. Kein Handlungsbedarf.

*Prüfhinweis zur Empfehlung:* D ist richtig. Die doppelte Faltung :1347–1349 nur bei ohnehin anstehender Änderung an runExtraction mitnehmen. Inhaltlich deckt sich der Befund mit B-11 und H-05; zusammenführen.


## E-05

**75–85 % der Eingabe-Tokens je Zug sind statischer Text; auf der genutzten Route ohne Wirkung auf Latenz und Kosten**

- Priorität: Bereich P4 → Prüfung P4 → **Ende P4** · Paket X (bewusst lassen)
- Prüfurteil: **bestätigt** · Relevanz im natürlichen Spiel: gering · Empfehlung tragfähig: ja · Kategorie tokens · Konfidenz des Bereichs hoch

**Problem.** Der Planner-Systemtext (52.533 Zeichen) ist in allen Freitextzügen identisch und macht ≈ 85 % des Requests aus, für eine Antwort von im Median 49 Tokens. Der Extractor-Systemtext (38.199 Zeichen) ist identisch und macht ≈ 76 % aus. Der Erzähler erhält Vertrag, Stil und Format (≈ 42.100 Zeichen) als ≈ 70 % seines Requests. Je Freitextzug sind das ≈ 132K Zeichen bzw. ≈ 31K Tokens statischer Text von ≈ 42K Eingabe-Tokens. Auf der persönlichen Route ist cached_tokens überall 0, die Latenz ist ausgabegetrieben (E-02), Tokens sind dort pauschal bezahlt. Auf einer cachefähigen Route wären Planner und Extractor schon zu 80–93 % gecacht, der Erzähler nur zu 30–39 %, weil das wechselnde Lorebook vor der Karte steht.

**Belege.**

- `src/v4/planner.js:376 (plannerSystem), :535 (plannerRequest)` – Systemtext 52.533 Zeichen in allen nachgebauten Freitextzügen von User30 (gleiche Länge, Hash an Stichproben gleich); User-Teil 7,2–11,0K Zeichen
- `src/v4/extract.js:180,223` – Systemtext 38.199 Zeichen, gleicher Hash an 5 Stichproben über 160 Nachrichten; Notfallvertrag 10.553 Zeichen
- `content/narrator/Avereth_Narrator_Contract_v4.txt` – 39.315 Zeichen (Revision .295) als Kartenbeschreibung in jedem Erzähleraufruf; Preset main 2.235 + jailbreak 599 Zeichen
- `presets/Avereth Narrator V4.json:80/86` – Reihenfolge main > worldInfoBefore > charDescription; das wechselnde Lorebook steht vor dem 39K-Vertrag
- `docs/LOREBOOK.md:297` – Bewusste Entscheidung: Standard-Preset bleibt, solange die Route keine Cache-Treffer liefert

**Messung.** Requests mit turn_replay.mjs auf A0 nachgebaut (User30, Dumps data/dump_u30/). Zeichen/Token kalibriert an zwei OpenRouter-Läufen (.284/.285, chat-completions.jsonl.gz): Planner 3,99, Extractor 4,27–4,31, Erzähler 4,59–4,63 Zeichen je Token (nominal 3,6 überschätzt um 10–25 %). Erzähler-Request dort im Median 57,6–60,2K Zeichen bzw. 12,5–13,2K Tokens: Vertrag 38.987, Lore 3,3–4,5K, Verlauf 5,2–6,0K, Engine-Block 5,8–7,9K Zeichen. Der Engine-Block auf A0 ist bei User30 im Median 11,4–14,1K Zeichen, nach eigener Schätzung der Engine 15 % größer als der aufgezeichnete Block von .288. Cache-Anteile .285: Planner 0,84–0,93, Extractor 0,80–0,89, Erzähler 0,30–0,39. Persönliche Route: 0 gecachte Tokens in allen 433 Planner- und Extractor-Aufrufen. Forge: 369 Prompt-Tokens (n=1).

**Vorarbeiten.** Bestätigt .283 Claude Zeile 3/17 und LOREBOOK.md:297 (gemeinsamer Präfix 25 % → 72 % mit „Card before Lore“). Neu: die Kalibrierung Zeichen/Token je Rolle auf A0-nahen Läufen sowie die Zahl, dass der Planner etwa 15K Eingabe-Tokens für 49 Ausgabe-Tokens verbraucht.

**Varianten.**

- **A** (optimieren): Bei einem Wechsel auf eine cachefähige Route das Preset auf „Card before Lore“ umsortieren (Prompt Manager, nicht per Import).
- **B** (vereinfachen): Planner- und Extractor-Systemtexte kürzen (Beispiele, FORMAT). Auf der heutigen Route ohne belegten Latenzgewinn, Risiko für die Antwortqualität.
- **D** (unverändert): Auf der heutigen Route unverändert lassen.

**Empfehlung des Bereichs (Variante D).** Keine Tokenkürzung aus Performancegründen. Nur wenn ENT-257 zu einer cachefähigen Route führt, Variante A umsetzen; das ist eine reine Umsortierung.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0 | S | niedrig |

**Prüfung (V1-modelle-latenz).** Geprüft: planner.js:375-391 (statischer Story-Prompt, 52.034 Zeichen nachgebaut), extractorSystem 38.317 Zeichen mit leerem Katalog (Befund: 38.199, Abweichung durch den Vokabularanteil), content/narrator/Avereth_Narrator_Contract_v4.txt 39.315 Bytes. Reihenfolge im Preset 'Avereth Narrator V4.json': main > worldInfoBefore > charDescription; 'Card before Lore': main > charDescription > worldInfoBefore. telemetry_all.json: cached_sum 0 in allen Rollen der Nutzerläufe.

*Korrekturen:* Kleinigkeit: Die Angabe 'Je Freitextzug ≈31K Tokens statisch' gilt nur für Freitextzüge mit Planner (≈25 % der Nutzerzüge). HUD-Züge haben ≈19K statisch.

*Begründung der Prüfpriorität:* Auf der genutzten Route ohne Wirkung auf Kosten (Pauschaltarif) und Latenz (ausgabegetrieben).

*Prüfhinweis zur Empfehlung:* Richtig: keine Tokenkürzung aus Performancegründen. Umsortieren nur nach einem ENT-257-Wechsel auf eine Route mit Cache-Rabatt.


## E-06

**Hostzeit für Speichern und Rücklesen landet nur in der Browserkonsole; die realen Persistenzkosten sind aus Exporten nicht messbar**

- Priorität: Bereich P3 → Prüfung P3 → **Ende P3** · Paket W (Wartezeit)
- Prüfurteil: **bestätigt** · Relevanz im natürlichen Spiel: gering · Empfehlung tragfähig: ja · Kategorie test · Konfidenz des Bereichs hoch

**Problem.** Die Kosten aus E-01 auf dem Spielerrechner lassen sich aus Chat-Exporten nicht bestimmen. world_jobs berechnet save_readback_ms und total_ms, schreibt sie aber nur per console.info. perf im Record erfasst nur den prepare-Teil der Engine. Jede Entscheidung über Persistenzumbauten stützt sich daher auf Sandbox- und Proxy-Messungen.

**Belege.**

- `src/v4/world_jobs.js:89–95` – committed_at_ms, persisted_at_ms, extraction_validation_wait_ms, save_readback_ms und total_ms werden berechnet
- `index.js:367` – settled: metrics => console.info(...): nur Konsole
- `src/v4/runtime.js:894–901` – turnPerf enthält wait_ms, engine_ms, folds, fold_ms – keine Speicherzeiten

**Messung.** Codebefund. In den 9 Chats enthält kein Record Speicher- oder Rücklesezeiten. perf.wait_ms ist nie > 0, weil das Senden vorher gesperrt ist (action_status.js:7–8).

**Vorarbeiten.** .283 Claude §3.1 und Messlücke M-4: Hostzeit auf dem Spielerrechner „kostenlos aus Konsolenzeilen nachholen“. Auf A0 weiterhin offen.

**Varianten.**

- **A** (optimieren): save_readback_ms und die Zahl der Speicherungen des vorigen Zugs beim nächsten Spielerzug in dessen perf übernehmen, wie wait_ms. Wenige Bytes, keine zusätzliche Speicherung.
- **B** (vereinfachen): Eigenen Telemetrie-Export der Konsolenmetriken anbieten.
- **D** (unverändert): Unverändert lassen und weiter mit Sandbox und Proxy messen.

**Empfehlung des Bereichs (Variante A).** Klein und risikoarm. Danach ist E-01 an echten Spielerdaten überprüfbar, ohne ST-Sandbox oder Modellaufrufe.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | + | 0 | S | niedrig |

**Prüfung (V2-performance-speicher).** Geprüft: world_jobs.js:89–95 berechnet committed_at_ms, persisted_at_ms, extraction_validation_wait_ms, save_readback_ms und total_ms und gibt sie an settled. index.js:367 schreibt sie nur per console.info. grep über alle 10 Chat-Exporte in E-performance/data: 0 Treffer für save_readback/persisted_at. turnPerf (runtime.js:894–901) enthält keine Speicherzeiten. Telemetrie: wait_n = 0.

*Korrekturen:* save_readback_ms misst nur die Strecke nach Abschluss der Extraktion: rerender, applied-Speicherung und gegebenenfalls verifySavedChat (world_jobs.js:68–70, :94; index.js:393–396). Die Saves dirty, pending und die zwei nativen sind nicht erfasst. Variante A liefert damit nur einen Teil der Hostzeit. Die 'Zahl der Speicherungen' existiert heute nicht und bräuchte einen neuen Zähler in action_persistence.js.

*Begründung der Prüfpriorität:* Eine reine Messhilfe ohne Spielnutzen. Sinnvoll nur als Abnahmemessung, falls E-01 umgesetzt wird. Allein wäre sie P4.

*Prüfhinweis zur Empfehlung:* Falls umgesetzt: die Dauer je persistence.write (alle 5 Saves) und deren Anzahl im nächsten Spieler-perf ablegen, nicht nur save_readback_ms. Nur zusammen mit E-01 angehen.

