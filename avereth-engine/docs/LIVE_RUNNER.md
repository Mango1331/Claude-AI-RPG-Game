# Live-Runner: automatisierte echte SillyTavern-Livetests

> **Historisch seit der Testarchitektur 2.0 (17.12.2026).** Einzel- und Batch-Runner stammen aus der Zeit vor der
> Spielbühne. Gemeint sind `live:st`, `live:st:openrouter`, `live:st:batch`, `live:st:npc`, `live:st:npc-eval`,
> `live:st:check` und `live:st:selftest`. Sie gehören nicht zur aktiven Testarchitektur. Neue Spielprüfungen laufen mit
> `npm run campaign` ([KAMPAGNEN.md](KAMPAGNEN.md), [TESTS.md](TESTS.md) §6). Die Befehle bleiben für die Auswertung
> alter Läufe erhalten; Teile der Module nutzt die Kampagne mit.

Werkzeug: `tools/st_live/live/` (ab Build 4.3.0-c.6.6.29). Er spielt einen Livetest in einem echten SillyTavern mit dem echten Provider, ohne Mocks. Am Ende liegen Chat, Engine-Ereignisse, alle Chat-Completion-Aufrufe und ein Bericht in einem eigenen Ordner pro Lauf.

**Grundsatz.** Der Runner übernimmt nur die Spielerentscheidungen. Er manipuliert keine Engine-Zustände, setzt keinen Questfortschritt und tötet keine Gegner. Er regeneriert, swipt und editiert keine Nachricht. Dein SillyTavern-Profil wird nur gelesen, nie geschrieben. Der Stub-Selbsttest (§10) prüft nur den Runner und **zählt nicht als Livetest**.

## Einzelner natürlicher OpenRouter-Langlauf (Level, Quests, Gear und hilfsbereite NPC-Interaktion)

**Neuer Einzellauf:** `npm run live:st:openrouter` startet **eine** echte Level-1-Kampagne. Er benötigt **keinen Featherless-Proxy** und übernimmt keine alten Featherless-Modell-, URL-, Header-, Body- oder Player-Einstellungen. Spiel und LLM-Testspieler verwenden direkt das OpenAI-kompatible OpenRouter-Endpunktformat `https://openrouter.ai/api/v1` und standardmäßig `z-ai/glm-5.3-flash`. Die Auswahl betrifft ausschließlich das **isolierte** ST-Profil dieses Runs; das eigene SillyTavern-Profil bleibt unverändert. **Nach dem ersten natürlichen Runner-Test vom 24.11.** werden jetzt alle echten Engine-Rollenrequests (Planner, Narrator, Extractor, Repairs) über SillyTaverns `custom_include_body` mit `reasoning_effort: low` und `provider.order: [wafer/us]`, `allow_fallbacks: false` geschickt. Der direkte LLM-Spieler und seine Kurzprobe verwenden dieselben Regeln. Ohne `wafer/us` gibt es bewusst **keinen automatischen Wechsel** zu anderen Anbietern.

Die einmalige Einrichtung der lokalen SillyTavern-Pfadkonfiguration bleibt bestehen (`tools/st_live/live.config.json` mit `stDir` oder `AVERETH_ST_DIR`). Wer diese Datei schon für frühere Einzelläufe hat, muss **keine** neue Featherless- oder OpenRouter-Verbindung darin anlegen. Nur den gültigen OpenRouter-Schlüssel für die aktuelle PowerShell setzen:

```powershell
cd C:\Git\Claude-AI-RPG-Game\avereth-engine
$env:AVERETH_LIVE_API_KEY = "DEIN_OPENROUTER_API_KEY"
npm run live:st:openrouter -- --check
npm run live:st:openrouter -- --headed
```

`--check` überprüft lokale Voraussetzungen, ohne einen kostenpflichtigen Modellrequest zu senden. `--check --ping` testet zusätzlich `GET /models` und einen **kurzen echten** LLM-Probeaufruf mit niedrigem Reasoning und festem Wafer-Routing. Der echte Start führt dieselbe Probe **vor** einer Kampagne aus und bricht bei Provider-/Parameterfehlern ab, anstatt still das Reasoning zu entfernen. `--inspect` zeigt die absichtlich unterschiedliche Verbindung zum persönlichen ST-Profil, ohne dessen Secrets zu lesen. Beim tatsächlichen Start prüft der Runner zuerst die OpenRouter-Modellliste. Ein anderes Modell kann bei Bedarf mit `--model author/model` gewählt werden.

```powershell
# ein natürlicher Spieltest; sichtbarer Browser
npm run live:st:openrouter -- --headed

# kürzerer Test, bewusst auf 150 Spieler-Eingaben beschränkt
npm run live:st:openrouter -- --headed --max-turns 150

# eigenes OpenRouter-Modell verwenden
npm run live:st:openrouter -- --headed --model z-ai/glm-5.3-flash

# vor dem Spielen die Verbindung und Reasoning-Kurzprobe prüfen
npm run live:st:openrouter -- --check --ping
```

**Temporärer Überlebensbonus für diesen automatischen Einzelrun:** Der neue natürliche OpenRouter-Helfer-Runner verwendet in **seiner eigenen isolierten Extension-Kopie** zu Kampagnenbeginn alle sechs Basisattribute mit **10 statt 5** (STR, VIT, AGI, INT, PER, WIL). Die regulären Klassenvorzüge von **+1** gelten weiter (beim Mage beispielsweise INT/WIL 11). Dadurch werden HP, MP, Initiative und Schaden wie üblich aus den höheren Werten berechnet. Das verändert ausdrücklich die **Test-Balance**: Hier sollen längere Quest-, NPC- und Ausrüstungsfolgen beobachtet werden, nicht die reguläre Anfangsbalance. Die Änderung wird unter `run.json → setup.startStatsBonus` mit Vorher-/Nachherwerten dokumentiert. Normale persönliche Spielstände, die Repository-Quelldatei `content/campaign_start.json`, der Dreierbatch und andere Guides behalten die 5er-Werte. Der Bonus greift nur beim echten OpenRouter-`natural_helper_progression`-LLM-Einzelrun, nicht beim Stub-Selbsttest.

**Motivation des Testspielers** (`guides/natural_helper_progression.json`): Gildenquests ernsthaft erfüllen, durch echte Erfolge leveln, Statpunkte und Skills entwickeln, Beute verkaufen, Waffen/Rüstung/Fokus upgraden und ausrüsten. Er spricht mit den Menschen unterwegs, fragt nach Problemen und **bietet nach Möglichkeit aktiv Hilfe an**, auch wenn es keine formale Gildenquest ist. Er behält Zusagen und frühere Kontakte im Blick. Gefahr, finanzielle Mittel und NPC-Ablehnungen berücksichtigt er; keine garantierten Siege, Käufe oder festen Questbefehle. Klasse und zwei Starter-Skills bleiben frei. Langfristiges Ziel sind Level 15 und eine tatsächlich angenommene E-Klasse; der 100-Eingaben-Checkpoint beendet nichts. Der Guide erlaubt bis zu 1000 Eingaben bzw. 1440 Minuten, `--max-turns` kann bewusst verkürzen.

**Warum das erforderlich ist:** Beim ersten OpenRouter-Einzelrun enthielten die tatsächlichen Spielrequests trotz Preset-Anzeige `low` **kein** `reasoning_effort`, und OpenRouter verteilte sie auf verschiedene Anbieter. In Zug 5 erschöpfte X nacheinander 4.000/4.000/6.000 Ausgabetokens vollständig als Reasoning, ohne JSON. Die neue Konfiguration folgt der erfolgreichen natürlichen Studie mit `wafer/us` und niedrigem Reasoning. **Eine erneute natürliche Modellabnahme steht noch aus.** Der Ausfall führte außerdem zu einem fälschlich fortgesetzten Runnerzug; der Runner stoppt nun am nativen ST-blockierten Extractor, statt eine weitere Spielerhandlung in denselben blockierten Host zu senden.

**Kontrolle im Export:** Im Laufordner müssen die **echten**, unter `chat-completions.jsonl` archivierten Requests aller Rollen und die kompakten Felder von `calls.json` `reasoning_effort: low`, `provider_order: ["wafer/us"]` und `provider_allow_fallbacks: false` zeigen. Diese Werte sollten in Planner-, Narrator- und Extractor-Aufrufen vorkommen, einschließlich etwaiger Reparaturen. Das Presetfeld allein ist **kein** Beleg. Nach der Umstellung zunächst einen kürzeren natürlichen Probelauf mit `--max-turns 20` ausführen.

**Wichtige Sicherheitsgrenze:** Der bisherige Live-Runner führt **keine automatische USD-Gesamtabrechnung und keine Kostensperre**. OpenRouter berechnet Spiel- und Spieleraufrufe; beachte dein Guthaben und gegebenenfalls auf OpenRouter eingerichtete API-Key-Ausgabenlimits. Der Runner protokolliert Requests/Token und beendet bei eigenen Fehlergrenzen, nicht bei einem Dollarwert. Es wird **kein** API-Key eingecheckt oder aus deinem persönlichen `secrets.json` entnommen.

Alte Befehle `npm run live:st`, `npm run live:st:batch` und `npm run live:st:npc` behalten ihren jeweiligen bisherigen Ablauf und die Profilverbindung, solange du nicht ausdrücklich `--openrouter` setzt oder die optionale Providerkonfiguration verwendest. Für eine alternative eigenständige Konfigurationsdatei liegt `tools/st_live/live.openrouter.example.json` bereit (`--config <pfad>`). Der einfache obige Start benötigt diese Datei nicht. Die Engine bleibt auf dem gewählten Repository-Commit und benutzt dessen Narratorvertrag; kein neuer Import deiner persönlichen Character Card nötig.

## Drei automatische Guild-Kampagnen (Batchmodus)

Mit vorhandener Konfiguration und dem API-Schlüssel in der bisherigen Umgebungsvariable im Ordner `avereth-engine` starten:

```powershell
npm run live:st:batch -- --headed
```

Der Batch startet **nacheinander drei neue Level-1-Kampagnen**: Guild-Warrior, Guild-Mage und Guild-Rogue.

### Chat-Tarif: kurze Lesepause im natürlichen Batch

**Standardmäßig 5 Sekunden Lesepause** nach einem abgeschlossenen Zug und vor der nächsten LLM-Spielerentscheidung. Das gilt für den natürlichen OpenRouter-Helferlauf sowie die Guild- und NPC-Batches. Das verteilt Spieler- und Engine-Aufrufe etwas stärker über die Zeit. Die Spielzeit im Eventlog ändert sich nicht; eine unterbrochene oder abgebrochene Aufgabe sendet nach der Pause keine zusätzliche Nachricht.

Die Pause ist konfigurierbar, etwa:

```powershell
npm run live:st:npc -- --headed                       # Standard: 5 s
npm run live:st:npc -- --headed --read-pause-ms 8000   # 8 s
npm run live:st:npc -- --headed --read-pause-ms 0      # Pause abschalten
```

Handspiel, Stub- und Skriptläufe verwenden keine Lesepause. Der effektive Wert steht in `run.json` unter `player.readPauseMs`. Bei 429, Timeout oder fehlendem Abschluss stoppt der LLM-Spieler ohne Wiederholung. Ein bestätigter Modellabschluss mit unbrauchbarer Antwort erlaubt weiterhin eine Formatkorrektur. `--read-pause-ms` ist als Runner-Option zwischen 0 und 60.000 ms zulässig. Die Pause drosselt **nicht** die nachfolgenden SillyTavern-Rollenaufrufe `plan → narrator → extract` innerhalb desselben Spielzugs; sie garantiert deshalb weder die Einhaltung aller Provider-Ratenlimits noch Schutz vor Monatskontingenten. Pro 70 Eingaben verlängert die Standardeinstellung einen Lauf theoretisch um rund 350 Sekunden.

| Schwerpunkt | Klassen |
|---|---|
| Offizielle Gildenquests als Hauptbeschäftigung | Warrior, Mage, Rogue |

Die Klasse wird dem LLM-Spieler für die normale Charaktererstellung vorgegeben und danach anhand des Enginezustands geprüft. Eine falsche Klasse wird als `scenario_mismatch` dokumentiert, niemals heimlich geändert. Starter-Skills, konkrete Quests, Wege, Kämpfe, Ausrüstung und Taktik bleiben frei. Alle Profile berücksichtigen Vorbereitung, Erholung, Lootverkauf, Gear und Skillentwicklung. Freie Hilfe und Abweichungen bleiben erlaubt. Keine Fixtures oder manipulierten Erfolge.

Explore-Profile werden nicht automatisch gestartet. Sie bleiben auf ausdrücklichen Wunsch im Einzellauf über `--scenario explore-warrior`, `explore-mage` oder `explore-rogue` verfügbar. Der normale Einzellauf und die bestehenden Guild-Spieleranweisungen bleiben unverändert.

Der bisherige `current_test` bleibt unverändert. Batchprofile ersetzen nur seine Spielermotivation, wählen die Startklasse und behalten Level 15 als Ziel, den 100-Input-Vergleich sowie die bisherigen Grenzen von 1.000 Eingaben/24 Stunden je Kampagne. Der Batch selbst hat zusätzlich **24 Stunden Gesamtlaufzeit**. Danach wird der aktive Lauf zum geordneten Beenden aufgefordert; ein bereits laufender Modell-/Browser-Wartevorgang kann noch bis zu seiner bestehenden Zeitgrenze dauern. Nicht begonnene Profile bleiben ausdrücklich als `pending` dokumentiert.

Nach Tod, erreichtem Ziel, Einzellauf-Limit oder einem protokollierten Planner-/Extractor-Fehler wird der bestehende Export abgeschlossen, die Instanz beendet und das nächste Profil gestartet. Der fehlgeschlagene Zug wird **nicht** erneut ausgeführt. Drei aufeinanderfolgende Infrastruktur-/Startfehler stoppen die Serie. Ebenso stoppen eine erkannte Profiländerung, ein Geheimnis-Scan-Treffer oder ein anderer Git-HEAD vor dem nächsten Lauf. Während einer Serie den Checkout nicht bearbeiten oder aktualisieren. Ctrl+C beendet die **ganze Serie**, wartet aber auf Export und Cleanup des aktuellen Kindprozesses. Es gibt keinen endlosen Neustartmodus.

Jeder Lauf erhält einen eigenen Node-Prozess, Seed und fortlaufend nummerierten Ordner unter einer neuen `batch-<Zeitstempel>`-Wurzel, etwa `001-guild-warrior/<bisherige Run-ID>/` bis `003-guild-rogue/<Run-ID>/`. Chat, Events, Requests, Screenshots und Einzelbericht bleiben im bisherigen Format. `batch.json` und `report.md` in der Batchwurzel fassen die Serie zusammen. Alte Verzeichnisse werden nicht überschrieben. **Batch completed** heißt drei beendete Versuche, nicht drei bestandene Level-15-Läufe.

Weitere Aufrufe:

```powershell
npm run live:st:batch -- --list
npm run live:st:batch -- --check
npm run live:st:batch -- --max-hours 12 --seed 7
npm run live:st:batch -- --max-turns 200
npm run live:st -- --guide current_test --scenario explore-rogue
```

`--seed 7` startet Guild Warrior/Mage/Rogue weiterhin mit 7/8/9. Der Seed garantiert keine identischen GLM-Spielverläufe; ohne festen Startseed wird eine neue Seedfolge gewählt. `--runs <Ordner>`, Browser-, ST- und Profiloptionen funktionieren wie beim Einzellauf. `--headed` zeigt den isolierten Browser. `--max-turns` ist eine ausdrücklich verkürzte Beobachtungsgrenze, kein Ersatz für das Levelziel. `--list` benötigt keine ST-Installation und startet nichts. Ohne `--scenario` bleibt der normale Einzellauf frei in seiner Klassenwahl.

**Umstellung auf drei Guild-Läufe (Build `.102`):** Erst nach Ende eines laufenden Batches aktualisieren. Neue Batches verwenden die drei Guildprofile; Konsole und Bericht übernehmen die Gesamtzahl aus der Profilmatrix. Die folgende Abnahmehistorie beschreibt frühere Matrizen. Aktuelle Fachkorrekturen und Abnahme: [Batch-2-Folgepatch](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/920d1d7b8e4e5bcf0927bbdf91431c52473b4310/avereth-engine/docs/PATCH_BATCH2_TRADE_PEOPLE_PROVIDER.md).

**Abnahme der Sechsermatrix:** Angepasste Profil-/Exportregressionen und eine neue Prüfung der Erkundungsmotivation: auf dem alten Neuner-Runner fünf rot/zehn grüne Kontrollen, danach Batchtests **15/15**, angrenzende Progressions-/Einzellauftests zusammen **28/28**, gesamte Node-Suite **1.937/1.937**. `--list` zeigt exakt sechs Profile. Kein neuer ST-Smoke: Host, Prozessstart, IPC und Engine sind unverändert. Die Wirkung der neuen Erkundungsanweisung bleibt im nächsten natürlichen Batch zu prüfen. Engine-Build bleibt `.100`.

**Technische Abnahme vom 26.10.2026:** Zehn neue Runner-Regressionen für die vollständige Profilmatrix, freie Starter-/Spielentscheidungen, Optionen/Legacy, Engine-Klassenprüfung, neun sequenzielle Exporte nach Spielabbrüchen, Infrastrukturgrenze, Profil-/Geheimnisschutz, Abbruch, Gesamtlaufzeit, Git-Wechsel und tatsächliche IPC-Kindprozesse. Finale vollständige Node-Suite **1.899/1.899**. Ein Zwischenlauf lieferte kein abgeschlossenes Summenprotokoll; die finale Wiederholung wurde mit Exitcode und Testsummen ausdrücklich verifiziert.

Echter **ST1.19-Batch-Selbsttest mit Stubprovider: 9/9 Kampagnen**, jeweils absichtlich auf zwei normale Erstellungseingaben begrenzt. Alle neun Profile mit korrekter Warrior-/Mage-/Rogue-Klasse, getrennten Seeds/Ordnern, Einzelbericht und Abschlussübersicht; alle enden korrekt als `limit`, keine PageErrors, Profiländerungen oder Geheimnis-Treffer. Der Stub unterstützt für diese Probe die drei gewöhnlichen Erstellungsmenüs; das ist keine Fixture. Zusätzlicher tatsächlicher IPC-Abbruch nach Kampagnenstart: Lauf als unterbrochen archiviert, Profil unverändert, Scan sauber. Eine erste Abbruchprobe scheiterte zuvor an der lokal fehlenden Browserpfad-Umgebung; mit korrekter Umgebung funktionierte sie. Diese Proben belegen Prozessführung, Erstellung und Export, **keinen natürlichen GLM-Langlauf und keine neun erfolgreichen Level-15-Läufe**. Engine-Build bleibt `.98`; ausschließlich Runner, Teststub und Dokumentation geändert. Kein neuer `smoke:st:c`, da Engine und Extension-Host unverändert sind.

### Windows-Startkorrektur vom 27.10.2026

Die hochgeladenen Batches `20261027-023945Z` und `20261027-024544Z` auf `.100` endeten jeweils nach drei frühen Kindprozessabbrüchen mit **3221226505 / 0xc0000409**, ohne `run.json`. Der Einzellauf funktioniert laut Nutzer. Die Archive belegen den nativen Abbruch, aber weder einen tatsächlichen Pufferüberlauf noch seine exakte native Ursache. `spawn_error` war hier nicht gesetzt: Die Prozesse wurden gestartet und legten bereits leere Laufordner an.

Der Batch vererbte bisher Konsolenhandles an einen abgekoppelten Windows-Prozess. Jetzt erhält dieser **stdout/stderr-Pipes**, deren Ausgaben der Controller im selben Terminal anzeigt. Das entspricht der bereits vorhandenen Konsolenanbindung des SillyTavern-Servers. Die getrennte Prozessgruppe, IPC, geordneter Abbruch/Export und die Grenze von drei Infrastrukturfehlern bleiben erhalten. Kein automatischer Retry desselben Spielzugs. [Node-Dokumentation zu detached/stdio](https://nodejs.org/api/child_process.html#optionsdetached).

Auch ohne vollständigen Run-Export enthalten `batch.json` und der Serienbericht jetzt Exitcode (einschließlich Hexdarstellung), Startfehler und einen begrenzten stderr-Auszug. Bekannte API-Schlüssel und die vorhandenen Credential-Muster werden vor der Archivierung entfernt. Der stderr-Puffer bleibt auf 8.192 und der gespeicherte Auszug auf 4.000 Zeichen begrenzt; keine zusätzlichen vollständigen Konsolenlogs.

Vier neue Regressionen waren auf dem unveränderten `.100`-Runner rot und sind nachher grün: Prozessstart mit Pipes/Weiterleitung, früher Fehler mit begrenzter und bereinigter Diagnose, tatsächlicher ENOENT-Startfehler und der originale Windows-Exitcode ohne Spielbericht. Batchtests **14/14**, vollständige Node-Suite **1.936/1.936**. Echter **ST1.19-Stub-Batch unter Linux 9/9**, jeweils zwei normale Erstellungseingaben: alle geforderten Klassen, eigene Exporte, keine PageErrors, Profiländerungen oder Geheimnistreffer. Alle endeten korrekt am bewusst gesetzten Zweieingaben-Limit; keine natürliche GLM- oder Level-15-Abnahme. Die echte Windows-Ursache und der Erfolg auf dem betroffenen Rechner bleiben bis zur dortigen Gegenprobe offen; Linux-Tests ersetzen diese Abnahme nicht. Engine-Build bleibt `.100`; nur Runner, Runner-Tests und dieser Leitfaden geändert. Startbefehle und Spieleranweisungen bleiben unverändert.

## Gezielter NPC-/PULSE-Batch (drei natürliche LLM-Spieler, Runner-Erweiterung 12.11.2026)

Drei unabhängige Level-1-Kampagnen im **gleichen unveränderten** NPC-/PULSE-Leitfaden prüfen NPC E2-A/E2-B (Wiedererkennen, Wissen, persönliche Zusagen), E3 (später belegte Charaktermerkmale) und PULSE A/C/B (freie Ereignisse, Rast, Reisen, Dungeon). Die Spieler sehen **nur Chat/HUD/System** und eigene Spielnotizen, **keinen** verborgenen Enginezustand; es gibt keine vorgegebenen NPCs, Dialoge, Questfolgen, Würfelergebnisse oder garantierten Begegnungen.

```powershell
npm run live:st:npc -- --list
npm run live:st:npc -- --headed
```

| Reihenfolge | Eigenständiges Profil | Klasse | Persönlichkeit und typische freie Entscheidungen | Seeds ab 7 |
|---|---|---|---|---|
| 1 | `npc-sociable` | Warrior | **Herzlich und kontaktfreudig:** fragt Menschen nach ihrem Leben, hilft, knüpft Bindungen, reist gegebenenfalls in Gesellschaft; nimmt ein Nein an und bleibt bei Gefahr vorsichtig | 7 |
| 2 | `npc-wary` | Rogue | **Vorsichtig und pragmatisch:** prüft Aussagen, verlangt glaubwürdige Gründe für Vertrauen, verhandelt, lehnt ab, kundschaftet aus und meidet unnötige Kämpfe | 8 |
| 3 | `npc-inquisitive` | Mage | **Neugierig und eigenständig:** erforscht Orte, fragt nach Hintergrund und Gerüchten, trennt Wissen von Behauptungen, greift frühere Kontakte bei passenden neuen Hinweisen auf | 9 |

**Vergleichbarkeit:** Die beiden älteren Profile behalten **ihren ursprünglichen Wortlaut** (Pilot 01 nutzte `npc-sociable` auf `.174`). Neu ist ausschließlich das dritte Profil; das gemeinsame `npc_pulse_test`-Briefing, sämtliche Meilensteine, Bewertungskriterien und die Standard-Guild-/Explore-Batches bleiben gleich. Drei unterschiedliche Persönlichkeiten liefern zusätzliche **natürliche Gelegenheiten**, aber garantieren keine E3-Anker, NPC-Wiederbegegnungen, PULSE-Wanderer oder abgeschlossenen Quests.

**Durchführung:** `npm run live:st:npc` führt nacheinander `npc-sociable`, `npc-wary`, `npc-inquisitive` aus, mit **eigenem** Seed (Basis, Basis+1, Basis+2), eigener Kampagne, Charaktererstellung, Chat-/Event-/Request-Exporten und `npc-pulse.json`/`npc-pulse.md`. Der ganze Batch zählt standardmäßig höchstens 24 Stunden; pro Profil mindestens 70 Eingaben als Dauerziel, maximal 80 Eingaben bzw. 480 Minuten. Frühere Tode, echte Blockaden oder Abbrüche sind eigene Endgründe. Fehlende Auswertungen werden im Batch als `analysis_incomplete` sichtbar, nicht als Erfolg gezählt.

**Einzellauf** (nur einer der drei Stile, nicht der Dreierbatch):

```powershell
npm run live:st -- --guide npc_pulse_test --scenario npc-inquisitive --headed
npm run live:st -- --guide npc_pulse_test --scenario npc-wary --headed
```

**Weitere Aufrufe:**

```powershell
npm run live:st:npc -- --check
npm run live:st:npc -- --seed 7 --max-hours 8
npm run live:st:npc-eval -- <Laufordner>
```

- `--seed 7` bedeutet `7/8/9`. Gleicher Seed garantiert **keinen identischen** LLM-Verlauf.
- `--list` und die Prüfung der Guide-/Profilnamen benötigen keine laufende SillyTavern-Instanz.
- Ohne `--scenario` wählt der Einzellauf weiterhin einen Stil des Leitfadens über den Seed; jetzt stehen drei zur Verfügung, aber ohne feste Klassenwahl.
- Umfang und API-Kosten steigen bei vollständigem Dreierbatch gegenüber dem früheren Zweierbatch um **ein weiteres Profil**; Spielerentscheidungen verursachen zusätzliche Modellaufrufe getrennt von Planner, Narrator und Extractor. Die echte Nutzung ist im Laufbericht zu messen, nicht vorab als Erfolg oder feste Tokenzahl auszugeben.
- **Auswertung:** `completed` bezeichnet nur beendete Kampagnen mit vorhandenem Analyseexport, **keine bestandene NPC-/PULSE-Abnahme**. Echte Prompt-/Antwort- und Eventbelege sind für einen unabhängigen Review weiterhin nötig.
- **Historischer Nachweis:** Die unten dokumentierte technische Runner-Abnahme vom 09.11.2026 betrifft den **damaligen Zweierbatch** auf `.174` und ist kein neuer Testnachweis für die Dreier-Erweiterung.

**Technische Abnahme 09.11.2026 (Runner-Änderung, Engine `.174` unverändert):**
- 7 neue Regressionen (`tests/live_runner/npc_pulse_runner.test.js`): Leitfaden und Profile, Spielerprompt, Batchsteuerung, Auswertung einer echten Host-Karriere, belastbare Invarianten an absichtlich beschädigten Record-Kopien, PULSE mit erzwungenem Testfenster, Auswertung eines Laufordners.
- Runner-Suite **156/156**, vollständige Node-Suite **2984/2984**.
- Echter **ST1.19-Stub-Selbsttest** `--mode npc --stub` (Seeds 11/12): beide Profile mit von der Engine bestätigter Klasse (Warrior, Rogue) über die normalen Erstellungsmenüs, Exporte inklusive `npc-pulse.json`/`.md`, Abschnitt im Laufbericht, Links im Batchbericht, Profil unverändert, Geheimnis-Scan sauber. Beide enden wie vorgesehen `incomplete`, weil der Stub-Spieler nach vier Eingaben „done“ meldet.
- Das ist **kein natürlicher Modelltest** und keine NPC-/PULSE-Abnahme.
- **Stub nebenbei repariert** (betrifft nur den Selbsttest): Die Klassenvorgabe wird wieder erkannt (Brief „Base class …;“). Die Skills übernimmt der Stub-Spieler aus dem Beispiel des echten Erstellungsmenüs, weil „Quick Slash“ kein Rogue-Starter mehr ist.
- **Vorbestehend, auch auf unverändertem `.174`:** `selftest.mjs` meldet 49/51. Seine Level-Guide-Probe `selftest_level_cap` erstellt per Skript „Flame Lance + Blink“, während `current_test` die AoE-Starterfähigkeit verlangt; sie endet als `scenario_mismatch`. Nicht Teil dieser Änderung.

### Runner-Korrektur vom 09.11.2026: Kartenmessung und Auswertungsfehler (P2 aus dem Review von `2449990`)

Behebt die beiden P2-Befunde aus [`patch_plans_10b/REVIEW_NPC_PULSE_RUNNER_2449990_GPT.md`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/main/patch_plans_10b/REVIEW_NPC_PULSE_RUNNER_2449990_GPT.md) §§3–4.
- Geändert: nur `npc_pulse.mjs`, `run_live.mjs`, `batch.mjs` und Tests.
- Unverändert: Engine (`.174`), Leitfäden, Spielregeln und die 28 Testziele.
- Kein Modellaufruf.

**P2-A: Kartenmessung (`anchor_on_card`, `agreement_on_card`)**
- **Nur der aktuelle Engineblock** jedes Erzählerrequests zählt: die letzte Nachricht, die mit `[AVERETH ENGINE — authoritative game state` beginnt. Nicht gezählt werden:
  - älterer Chat und andere Promptabschnitte;
  - die Buchhaltungsrequests der Engine (`FACT REPORT REQUEST` …), die `calls.mjs` ebenfalls als `narrator` führt.
- **Nur die Karte dieser Person:** die Zeile `• … [<id>] …` und ihre eingerückten Zeilen.
- **Der ganze gespeicherte Wert in seinem Feld:**
  - Anker: `; <Merkmal>: <Wert>`, danach `;` oder das Zeilenende.
  - Absprache: `between you: <Text>` in der Haltungszeile oder `open between you: A; B` in der Detailkarte, nie `settled`.
  - Es gibt keinen 24-/30-Zeichen-Präfixvergleich mehr. Ein längerer, anderer Wert, der nur mit dem gespeicherten beginnt, gilt nicht als Lieferung.
- **Gekürzt ist nicht geliefert:** Ein von der 170-Zeichen-Kappe angeschnittener Wert (`<Anfang>…`, auch vor `; NOT YET SHOWN`) zählt als `partial`. Ein ganz verdrängter Wert zählt als `none`.
- **Alle späteren Requests bis zur ersten vollen Lieferung:**
  - Anker: bis zum nächsten Wert desselben Merkmals.
  - Absprachen: solange sie offen sind.
  - Je Zug zählt der letzte Erzählerrequest.
- **Status** (`later` beim Anker, `onCard` bei der Absprache):
  - `full` mit `fullAt`;
  - `partial` mit `partialAt`;
  - `none`: alle Züge mit der Person geprüft, nie gezeigt;
  - `unknown`: für einen solchen Zug fehlt der Request, und es gab keine volle Lieferung;
  - `null`: keine spätere Anwesenheit und keine Karte.
  - `inPrompt` bleibt zur Kompatibilität und ist nur bei `full` wahr.
- **Abdeckung:** `*_on_card` zählt nur volle Lieferungen. `partial` und `unknown` stehen als Zusatzfelder am Eintrag, die Liste der Testziele bleibt gleich.
- **Markdown:** „voll (Zug N)“, „gekürzt (Zug N)“, „nein“ oder „?“; Abdeckungszahl etwa „1 (+1 nur gekürzt)“.
- `NPC_PULSE_VERSION` ist jetzt 2.

**P2-B: Auswertungsfehler**
- **Lauf:**
  - `run.json.analysis` hält das Ergebnis: `{id: 'npc_pulse', ok: true, files: […]}` oder `{id: 'npc_pulse', ok: false, error}`.
  - Bei einem Fehler entsteht keine `npc-pulse`-Datei; ein Schreibfehler dieser Dateien zählt ebenfalls als Fehlschlag.
  - `report.md` trägt unter dem Titel **„NPC/PULSE-AUSWERTUNG FEHLGESCHLAGEN: …“** mit dem Hinweis auf `npm run live:st:npc-eval -- <Laufordner>`; die Ergebniszeile im Log nennt den Fehler.
  - Exporte, Geheimnis-Scan und Exitcode des Laufs bleiben unverändert.
- **Batch `--mode npc`:**
  - `analysisOk` je Lauf: `npc-pulse.json` und `.md` vorhanden, und `run.json` meldet keinen Fehlschlag. Ein Lauf ohne `analysis`-Feld, wie `2449990` ihn bei einem Fehler hinterließ, fällt über die fehlenden Dateien auf.
  - Die Tabelle zeigt **„Auswertung fehlgeschlagen: …“** bzw. **„Auswertung fehlt“**, dazu die Zeile „Achtung: N von M Läufen ohne gültige NPC-/PULSE-Auswertung“.
  - Der Batch endet dann `analysis_incomplete` statt `completed`, mit Exitcode 2.
  - Der Guild-Batch bleibt unverändert.

**Abnahme**
- **Rot gegen unverändertes `2449990`: 5/5** (`tests/live_runner/npc_pulse_cards.test.js`, `npc_pulse_failure.test.js`), jeweils `[anchor_on_card, agreement_on_card]` bzw. Batchstatus:

  | Fall | Erwartet | `2449990` |
  |---|---|---|
  | gekappte Karte | `[1, 0]` | `[2, 1]` |
  | ältere Promptworte | `[0, 0]` | `[1, 1]` |
  | spätere volle Karte | `[3, 1]` | `[0, 0]` |
  | Batch mit fehlgeschlagener/fehlender Auswertung | `analysis_incomplete` | `completed` |

  Den Laufschritt mit Fehlerprotokoll gibt es auf `2449990` nicht: dort wurde der Fehler nur geloggt.
- **Grün: 5/5.**
- **Herkunft der Testdaten:**
  - Die Kartenfälle laufen auf einer echten Hostkarriere: Hessa mit einer langen Absprache und drei Ankern, die echten Erzählerblöcke dieser Züge. Kompaktkarte: `voice` ganz, `manner` angeschnitten, `interest` verdrängt; die Absprache in der Haltungszeile gekürzt.
  - Konstruiert sind die Requests der Gegenfälle: ältere Abschnitte, Buchhaltungsrequest, verspätete volle Karte, längerer Wert, fremde Karte, keine Requests.
- **Angepasst:** Der synthetische Batchlauf in `npc_pulse_runner.test.js` schreibt wie ein echter Lauf auch `npc-pulse.json`. Die Assertions sind unverändert.
- **Suiten:** Runner **161/161**, vollständige Node-Suite **2989/2989**.
- **Neuauswertung** von Kopien der beiden ST1.19-Stub-Läufe vom 09.11.2026: je Erzählerrequest genau ein erkannter Engineblock; übrige Abdeckung, Verletzungen und Review gleich. Die Stub-Läufe enthalten keine Anker oder Absprachen.
- **Echter ST1.19-Stub-Batch** `--mode npc --stub` (Seeds 11/12, Mockprovider) mit dem korrigierten Runner:
  - Beide Läufe mit `run.json.analysis` `{id: 'npc_pulse', ok: true, …}`, `npc-pulse.json`/`.md` in Version 2 und Abschnitt im Laufbericht.
  - Batch `completed`, Profil unverändert, Geheimnis-Scan sauber.
  - Den Fehlerpfad eines echten Laufs deckt nur die Regression ab; im Runner gibt es keine Fehlerinjektion.
- `selftest.mjs` weiter **49/51** mit denselben zwei vorbestehenden `levelGuide*`-Prüfungen (siehe oben).
- Kein natürlicher Modelllauf; das ist keine NPC-/PULSE-Abnahme.

**Grenzen**
- Die Messung folgt dem Kartenformat von `src/context.js` (Id in Klammern, Feldsyntax, Kappenzeichen `…`). Ändert sich das Format, muss die Auswertung mitziehen.
- Ob die Erzählung einen gelieferten Anker oder eine Absprache inhaltlich nutzt, bleibt eine Frage für den Review.

## 1. Aufbau

| Teil | Datei | Aufgabe |
|---|---|---|
| Import | `import_profile.mjs` | liest Verbindung, Generierungswerte, Persona, Engine-Einstellungen und die Begrüßung der Karte aus deinem Profil, nur lesend und selektiv (§3) |
| Instanz | `profile.mjs` | eine isolierte SillyTavern-Datenwurzel im Temp-Ordner: Erweiterung, Karte, Lorebook und Preset dieses Builds, Schlüssel aus der Umgebung (§4) |
| Server | `server.mjs` | dein SillyTavern-Programm mit `--configPath`/`--dataRoot` der Instanz; Konsole mit Zeitstempeln (§4) |
| Treiber | `driver.mjs` | Playwright; tut im Browser nur, was ein Spieler tut (§5) |
| Spieler | `players.mjs` | LLM-Spieler nach Leitfaden; regelbasierter Spieler für Vergleichsläufe (§6) |
| Leitfäden | `guide.mjs`, `guides/*.json` | Etappenziele je Patch (§6) |
| Auswertung | `evaluator.mjs` | Etappen, Kämpfe, Quests und Auffälligkeiten aus Fold und Ereignissen, nur für den Bericht (§7) |
| Aufrufe | `calls.mjs` | jeder Chat-Completion-Aufruf aus dem Server-Log: Rolle, Modell, Zeit, Tokens, finish_reason, Reparatur (§8) |
| Export | `export.mjs` | Laufordner, Ereignis-Log und Geheimnis-Scan (§8) |
| Bericht | `report.mjs` | `report.md` (§9) |
| CLI | `run_live.mjs` | `--check`, `--inspect`, Lauf, `--stub` |
| Selbsttest | `selftest.mjs`, `stub_provider.mjs` | Runner gegen einen Stub, ausdrücklich kein Livetest (§10) |

## 2. Einrichtung auf dem Windows-PC

1. **Node.js ≥ 20.** Dein SillyTavern braucht es ohnehin.
2. **Playwright.** Im Ordner `avereth-engine`:
   ```powershell
   npm install --no-save playwright-core
   ```
   Alternativ global mit `npm install -g playwright-core`. Ein Browser-Download ist nicht nötig: Der Runner nimmt dein installiertes **Google Chrome**. Es wird mit einem frischen, temporären Profil gestartet; dein eigenes Chrome, seine Anmeldungen und Daten bleiben unberührt, und es darf dabei offen sein.
   - `"browser": "chrome"` (Beispielkonfiguration): nur Chrome. Erwartet wird es am Standardort `C:\Program Files\Google\Chrome\Application\chrome.exe`.
   - `"auto"`: Chrome, sonst Playwrights eigenes Chromium (`npx playwright-core install chromium`), sonst Edge.
   - `"chromium"` oder `"msedge"`: nur dieser.
3. **Konfiguration.** Kopiere `tools/st_live/live.config.example.json` nach `tools/st_live/live.config.json`. Diese Datei ist in `.gitignore`. Trage ein:
   - `stDir`: der Ordner deiner SillyTavern-Installation, in JSON mit doppelten Backslashes, z. B. `"C:\\SillyTavern"`;
   - `stUser`: nur nötig, wenn du ST-Benutzerkonten nutzt (Standard `default-user`);
   - `card`: nur nötig, wenn mehrere Avereth-Karten den V4-Vertrag tragen;
   - `guide`: der Leitfaden, z. B. `patch_8_4`.
4. **API-Schlüssel nur in der Umgebung**, nie in einer Datei:
   ```powershell
   $env:AVERETH_LIVE_API_KEY = "dein-schlüssel"
   ```
   Das gilt nur für dieses PowerShell-Fenster. Der Runner liest `secrets.json` deines Profils nie.
5. **Prüfen.** Diese Schritte starten nichts, auch keinen Proxy. Ein lokaler Proxy (z. B. der Featherless-Proxy, der die Modellliste auf fünf Modelle verkleinert) muss schon laufen; der Runner startet und beendet ihn nie:
   ```powershell
   npm run live:st:check
   npm run live:st:check -- --ping
   node tools/st_live/live/run_live.mjs --inspect
   node tools/st_live/live/run_live.mjs --inspect --ping
   ```
   - `--inspect` zeigt, was aus deinem Profil übernommen würde, ohne Schlüssel. Oben steht der Block **VERBINDUNG**: dein SillyTavern und der Runner nebeneinander (Quelle, Feld `custom_url` oder `reverse_proxy`, URL, Modell, woher der Schlüssel kommt), was mit einem `reverse_proxy` deines Profils geschieht, und am Ende ✔ „dieselbe Verbindung wie dein SillyTavern“ oder ✖ mit den Unterschieden (§3).
   - `--ping` fragt `GET <URL>/models` ab, wie SillyTavern es beim Verbinden tut, und prüft, ob die Modell-ID aus deinem Profil genau so in der Liste steht. Fehlt sie, nennt die Meldung die angebotenen Modelle und ähnliche IDs. Ein eigenes Spieler-Modell (`player.model`) wird mitgeprüft, ebenso mit einem kurzen Probe-Request, ob der Endpoint die Reasoning-Felder des Spielers annimmt (§6).
6. **Lauf.**
   ```powershell
   npm run live:st -- --guide patch_8_dungeon_full --max-turns 60 --headed
   npm run live:st -- --guide patch_8_4
   ```
   - Die Abnahme eines vollständigen Living Dungeons (Patch 8.4.2) läuft mit `patch_8_dungeon_full` und höchstens 60 Zügen. `--max-turns 60` gehört in den Befehl, weil `maxTurns` aus `live.config.json` (Beispiel: 40) sonst den Wert des Leitfadens überschreibt.
   - Vor dem Start fragt der Runner dieselbe Modellliste ab wie `--ping`. Antwortet der Endpoint nicht, lehnt er den Schlüssel ab oder fehlt das Modell in der Liste, startet er nichts und sagt, warum. Liefert der Endpoint keine Modellliste (dann braucht SillyTavern „Bypass status check“), läuft er weiter; der Bericht vermerkt es.
   - `--headed` zeigt den Browser, sodass du zusehen kannst.
   - Weitere Optionen: `--seed <n>`, `--max-turns <n>`, `--player scripted`, `--preset repo`, `--keep-profile`, `--port <n>`, `--runs <ordner>`.
7. **Ergebnis.** Es liegt in `tools/st_live/runs/<lauf-id>/` (in `.gitignore`). Liegt das Repo innerhalb deiner SillyTavern-Installation, nimmt der Runner `%USERPROFILE%\avereth-live-runs`.

**Abbruch.** Ein erstes Strg+C beendet den Lauf nach dem laufenden Warten. Exporte und Bericht werden trotzdem geschrieben. Ein zweites Strg+C stoppt sofort. In beiden Fällen werden SillyTavern beendet und Schlüsseldatei sowie Instanz gelöscht.

**Dauer.** Wie lange ein echter GLM-Lauf dauert, ist noch nicht gemessen; eine Schätzung gibt es hier deshalb nicht. Der Bericht misst es (Abschnitt „Laufzeit (gemessen)“): Einrichtung, Spielzeit und Spielerzeit je Zug, die Aufteilung auf Planner, Board, Erzähler, Extraktor und Warten laut Records, und eine Hochrechnung auf 40 und 80 Züge. Die Konsole nennt am Ende Gesamtzeit und Zeit je Zug. Die Limits stehen im Leitfaden (Standard: 80 Züge, 240 Minuten) und lassen sich mit `maxTurns` oder `--max-turns` senken.

## 3. Lesender, selektiver Import

**Gelesen** werden nur diese Dateien. Jede wird mit SHA-256, Größe und Zeit festgehalten und nach dem Lauf erneut geprüft:
- `config.yaml` (nur `dataRoot`) und `package.json` (Version) der Installation;
- `settings.json` des Profils;
- die aktive Preset-Datei;
- die Avereth-Karte(n): PNGs mit „avereth“ im Namen, die den Erzählervertrag tragen;
- das Lorebook, das die Karte verknüpft (nur zum Vergleich).

**Übernommen** wird:
- **Verbindung** der aktiven Chat-Completion-Quelle, so wie SillyTavern sie benutzt (unten). Bei Custom: URL, Modell, include/exclude body, Header, Prompt-Post-Processing, „Bypass status check“. Bei anderen Quellen deren Modell- und Endpoint-Felder, und der Reverse Proxy, wenn SillyTavern ihn mit dieser Quelle benutzt.
- **Generierungswerte, wie sie in Gebrauch sind** (aus `settings.json`, also auch ungespeicherte Preset-Änderungen; der Bericht nennt sie): Temperatur, Penalties, Kontext, max. Tokens, Reasoning, Prompts und Reihenfolge.
  - Mit `--preset repo` gilt stattdessen das Preset dieses Builds.
- **Persona-Name** und `extension_settings.avereth`.
- **Name und Begrüßung der Karte.** Die First Message v0.4 legt über ihre `Location`-Zeile die Startstadt fest.

**Nie übernommen** wird:
- `secrets.json`, Chats, andere Karten;
- das Proxy-Passwort (`proxy_password`);
- ein `reverse_proxy`, den SillyTavern mit der gewählten Quelle gar nicht benutzt;
- ein include-Header oder -Body, der nach Zugangsdaten aussieht (Authorization, Bearer, api_key, token …).

Eine URL mit Zugangsdaten (`user:pw@`, `?key=`) bricht den Import ab, ob `custom_url` oder `reverse_proxy`.

**`custom_url` oder `reverse_proxy`.** SillyTavern hat zwei getrennte Wege zu einem eigenen Endpoint, und welcher gilt, hängt nur von der Quelle ab (`public/scripts/openai.js` `proxySupportedSources`, `src/endpoints/backends/chat-completions.js`):

| Quelle | SillyTavern sendet an | Schlüssel | Runner |
|---|---|---|---|
| Custom (OpenAI-compatible) | `custom_url` (+ `/chat/completions`); ein gesetztes `reverse_proxy` wird nicht mitgeschickt und hat keine Wirkung | `secrets.json` `api_key_custom` | übernimmt `custom_url`; ein `reverse_proxy` des Profils bleibt draußen und wird als „ohne Wirkung“ genannt; Schlüssel aus der Umgebungsvariable als `api_key_custom` der Instanz |
| OpenAI, Claude, Mistral, Google AI Studio, Vertex AI, DeepSeek, xAI, Z.AI, Moonshot **mit** `reverse_proxy` | `reverse_proxy` | `proxy_password` aus den Einstellungen | übernimmt `reverse_proxy` und das Modell der Quelle; das Proxy-Passwort deines Profils nicht: die Instanz bekommt den Schlüssel aus der Umgebungsvariable als `proxy_password`; die Proxy-Warnung von SillyTavern („Connecting To Proxy“) bestätigt der Treiber für genau diese URL |
| dieselben **ohne** `reverse_proxy`, alle anderen | die eigene API der Quelle | `secrets.json` | übernimmt Modell- und Endpoint-Felder |

`--inspect` und `--check` vergleichen die Verbindung deines Profils mit der des Runners: Quelle, Weg, URL und Modell müssen gleich sein, und kein Header oder Body der Verbindung darf weggefallen sein; sonst ✖ mit den Unterschieden. Dein Profil bleibt dabei, wie es ist. Ob der Schlüssel in der Umgebungsvariable derselbe ist wie in deinem Profil, vergleicht der Runner nicht (er liest `secrets.json` und das Proxy-Passwort nie); ob der Endpoint ihn annimmt, zeigt `--ping`.

**Hinweise im Bericht:**
- Eine Quelle ≠ Custom bedeutet: Die Engine-Aufrufe laufen über `generateRaw` ohne Metadaten in den Records. Das Server-Log hat sie trotzdem.
- Bei einem Kontext unter 16.384 Tokens kürzt SillyTavern Vertrag und Engine-Block weg.
- Bei globalen Lorebooks: Die Instanz hat keine.

## 4. Isolierte Instanz und Server

- Die Instanz liegt in einem eigenen Ordner im Temp-Verzeichnis (`avereth-live-<lauf-id>-…`) mit eigener `config.yaml`:
  - nur Loopback, Whitelist 127.0.0.1;
  - kein Browser-Autostart;
  - `logging.minLogLevel: 0`.
- Dein SillyTavern-Programm läuft darauf mit `node server.js --configPath … --dataRoot … --port …`, als eigene Prozessgruppe.
- Den eigenen Datenordner deiner Installation öffnet es dabei nicht. Dein normales SillyTavern kann parallel auf Port 8000 laufen.
- In die Instanz kommen:
  - die Erweiterung aus diesem Repo;
  - die Karte: Name und Begrüßung aus dem Profil, als Beschreibung der Erzählervertrag dieses Builds;
  - Lorebook v0.15 und Preset dieses Builds;
  - `settings.json` aus den Standardwerten der Instanz plus dem Import;
  - `secrets.json` mit dem Schlüssel aus der Umgebungsvariable.
- **Streaming ist aus**, damit SillyTavern jede Antwort loggt. Die Inhalte ändert das nicht, nur die Anzeige.
- Alle Schreibzugriffe gehen über einen Schreibschutz (`lib.mjs` `Guard`), der nur Instanz und Laufordner zulässt. Ein Pfad in deiner Installation oder deinem Profil wirft einen Fehler, bevor geschrieben wird.
- Nach dem Lauf werden `secrets.json` der Instanz gelöscht, ein Proxy-Passwort in ihrer `settings.json` geleert und (ohne `--keep-profile`) die ganze Instanz gelöscht.

## 5. Browser-Treiber

Ein frischer Browser-Kontext ohne deine Anmeldungen und ohne deinen Speicher, mit englischer Oberfläche (`en-US`, wie die Engine spielt). Der Treiber macht nur, was ein Spieler macht:
- verbinden;
- die Karte öffnen (neuer Chat „Avereth Live <lauf-id>“);
- eine Nachricht eingeben und senden;
- warten;
- lesen.

Beim Start zwei Eigenheiten von SillyTavern 1.19:
- **Begrüßungsbildschirm.** SillyTavern öffnet beim Start einen Begrüßungsbildschirm (Assistent und System-Panel) und schreibt dessen Nachrichten nach einer Wartezeit in den gerade offenen Chat. Wird die Karte in diesem Moment gewählt, landen sie im neuen Kampagnen-Chat vor der Begrüßung der Karte, und die Engine startet dort keine Kampagne (im Stub-Selbsttest beim zweiten Lauf eines Prozesses beobachtet). Der Treiber wählt die Karte deshalb erst, wenn der Begrüßungsbildschirm stillsteht, und ersetzt einen Chat, der trotzdem die Nachricht eines anderen Sprechers enthält, durch einen frischen (`/newchat`). Startet die Engine an der Begrüßung trotzdem keine Kampagne, wird das mit Bildschirmfoto notiert; der Interceptor der Engine legt sie mit der ersten Spielernachricht an. Fehlt sie auch dann, endet der Lauf.
- **Proxy-Warnung.** Mit einem Reverse Proxy fragt SillyTavern einmal je URL „Connecting To Proxy“. Ein frischer Browser hat keine gespeicherte Antwort; der Treiber bestätigt sie für genau die URL deines Profils und vermerkt das.

Ein Zug ist zu Ende, wenn diese drei Bedingungen erfüllt sind:
- Die Generierung ist beendet.
- Die neueste Antwort ist vom Extraktor gelesen: Der HUD zeigt dann den gebuchten Stand.
- Die Seite blieb 1,5 s ruhig, ohne laufende Chat-Speicherrequests.

Abgebrochen und dokumentiert, mit Bildschirmfoto in `screens/`, wird bei:
- einem offenen Dialog;
- einer Nachricht, die nicht ankommt;
- keiner Antwort nach 20 s Ruhe;
- einer Zug-Zeit über `turnTimeoutSec` (Standard 900 s).

Der Runner wiederholt keine Spielereingabe und startet selbst keine Regeneration. Die einmalige Host-Recovery einer leeren Narratorantwort seit .101 wird abgewartet, einschließlich laufender Chat-Speicherrequests. Erst der endgültige Zustand beendet den Zug.

**Ergebnis eines Zugs** (Patch 8.4.1, `evaluator.mjs turnOutcome`). Nach jedem Senden ordnet der Runner ein, was zurückkam:

| Ergebnis | bedeutet |
|---|---|
| `story` | eine Erzählerantwort mit Text |
| `system` | die System-Antwort auf einen Befehl (`#status`, `#assign` …): ein gültiger Zug ohne Erzähler |
| `engine` | die Antwort der Engine statt des Erzählers (Charaktererstellung, Rückfrage, Ablehnung) |
| `narrator_empty` | eine Erzählerantwort ohne Text (im ersten Livetest zweimal: GLM verbrauchte die 4.096 Tokens im Reasoning) |
| `missing` | gar keine Antwort |

Bei `narrator_empty` endet der Lauf kontrolliert (`narrator_empty`), mit Bildschirmfoto `screens/turn-NNN-narrator_empty.png`. Der Grund nennt finish_reason, Antwort-Tokens, max. Tokens und die Zeichen von Reasoning und Text des Erzähleraufrufs. Chat, Aufrufe und Auswertung bleiben vollständig erhalten. Bei `missing` endet er als UI-Fehler. Das Ausgabelimit des Erzählers bleibt, wie es im Profil steht.

**Hinweise (Toasts).** Jeder Hinweis trägt seine Herkunft: `runner`, wenn er während einer eigenen Aktion des Runners erscheint (das Umbenennen des Chats und 1,5 s danach), sonst `game`. Der Spieler sieht nur die des Spiels; die des Runners stehen im Bericht getrennt. Echte Warnungen von SillyTavern und der Engine bleiben Auffälligkeiten.

## 6. Spieler und Leitfäden

**Was der Spieler sieht.** Nur `view()`:
- den sichtbaren Text des Chats ab zwei Spielernachrichten zurück, wie die Seite ihn rendert, ohne die HUD-Panels;
- den HUD unter der neuesten Antwort einmal als eigenen Abschnitt („YOUR CHARACTER AND THE WORLD“), aufgeklappt, wie ein Spieler ihn aufklickt: HP, MP, STA, Werte, freie Statpunkte, Ausrüstung, Mitgeführtes, Münzen, Quests, Ort. SillyTavern stellt den Klassen im Nachrichten-HTML `custom-` voran; der Treiber sucht beide Namen. Steht unter dem HUD noch eine neuere Antwort ohne HUD (die System-Antwort auf einen Befehl, Patch 8.4.2), heißt der Abschnitt „the HUD of an EARLIER reply, NOT updated since: the System answer above is newer and what it says counts“;
- seine eigenen Nachrichten so, wie er sie schrieb (`mes` des Chats): SillyTavern zeigt `#assign …` sonst als Überschrift ohne `#`;
- die neuen Hinweise des Spiels (Toasts), nicht die des Runners.

Fold, Ereignisse und Records bekommt er nie. Einen eigenen Inventar- oder Zustandsspeicher führt der Runner nicht: Was der Spieler weiß, liest er Zug für Zug von der Seite. Den Bildschirmtext jedes Zugs speichert `player.jsonl`, nachprüfbar.

**LLM-Spieler.**
- Er ruft einen OpenAI-kompatiblen Endpoint direkt auf, nicht über SillyTavern. Seine Aufrufe stehen deshalb nur in `player.jsonl`, nicht zwischen den Spiel-Aufrufen.
- Standard ist dasselbe Modell wie das Spiel. Ein eigenes stellst du mit `player.url`, `player.model` und `player.keyEnv` ein.
- **Rolle** (Patch 8.4.1, `PLAYER_ROLE`, `PLAYER_COMMANDS`). Er ist die Spielfigur, nie der Erzähler. Seine Nachricht enthält nur:
  - was Alaric jetzt konkret tut („I cast Flame Lance at the closest skeleton.“);
  - was er zu jemandem sagt;
  - mehrere Handlungen nur, wo sie zusammengehören („I examine the doorway for traps. If I find nothing suspicious, I carefully open it.“);
  - einen System-Befehl, als eigene Nachricht.

  Nie darin: Gedanken, Gefühle, Beschreibungen von Ort oder Stimmung, Ergebnisse, Handlungen anderer Figuren, nicht bestätigte Dinge oder Erfolge, OOC-Bitten. Meist ein kurzer Satz.
- **Bedienkompetenz.** `PLAYER_MECHANICS` erklärt den Vorrang der neuesten Systemmeldung vor widersprechender Erzählung und einem älteren HUD. Ablehnungen führen zur Prüfung der genannten Voraussetzung, nicht zu endlosem Umformulieren. Konkrete Angebote, Besitz, tatsächliches Schlafen, Zielorte und Skill-Erwerb werden bestätigt; zusammengehörige Handlungen dürfen weiterhin kombiniert werden. Ein blockierter optionaler Kauf beendet nicht die Kampagne. Fehler bleiben in den Beobachtungen und Original-Logs sichtbar. Die Entscheidung wird unverändert gesendet; der Runner korrigiert keine Spielerhandlungen.
- **Verbindliche Einkaufsroutine für offene Läufe (29.10.2026).** Der gemeinsame Spielerprompt verlangt früh und bei Stadtrückkehr mit neuen Einnahmen oder verkäuflichem Loot einen tatsächlichen Waffen-/Rüstungshändlerbesuch und eine Upgrade-Anfrage. Sinnvolle bezahlbare Angebote sollen gekauft und ausgerüstet werden; notwendige Erholung und Versorgung bleiben finanzierbar. Ohne passendes Angebot weiterziehen und erst bei deutlich mehr Geld, neuem Händler oder bestätigtem Bestandswechsel erneut prüfen. Ergebnis kurz merken, keine Statusabfrage pro Zug. Gilt für Einzel- und Batchprofile mit `openRun`; Entscheidungen bleiben beim LLM, der Runner erzwingt weder Käufe noch Erfolge und schreibt keine Aktionen um. Engine, Preise und Buildnummer bleiben unverändert.
- **Guild-Gear-Vorbereitung (Build.123,30.10.2026).** Alle drei Guild-Profile prüfen beim sicheren Siedlungsbesuch ab100cp Waffen/Fokus und passende Rüstung, kaufen/rüsten sinnvolle bezahlbare Upgrades aus und behalten20cp Reserve. Mage besucht nötigenfalls Magieshop und leichten Rüstungshändler getrennt; Rogue sucht leichte Waffen und Rüstung, gegebenenfalls gemeinsam beim Schmied. Warrior bleibt beim Schmied. Keine festen Käufe oder Dauerschleifen; Explore und normaler Einzelguide bleiben frei. Erinnerung gilt auch bei Short-/Minimal-Recovery. Szenariobrief entdoppelt, dritte Etappe E-Klassenannahme erhalten. [Technik und tatsächliche Abnahme](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/920d1d7b8e4e5bcf0927bbdf91431c52473b4310/avereth-engine/docs/PATCH123_PP_GEAR_PREPARATION.md).
- **Befehle.** Freie Statpunkte nach einem Level-up verteilt er mit `#assign` (`#assign WIL 2 INT 2 VIT 1`) und prüft das Ergebnis an der System-Antwort oder am HUD. `#bag`, `#equipment`, `#status`, Quest- und Skillpanels sowie bei Bedarf `#audit` nutzt er gezielt bei Unsicherheit. Er benutzt bestätigte Gegenstände; Kauf und anschließende Benutzung dürfen kombiniert werden, wenn die Benutzung vom erfolgreichen Kauf abhängt.
- **Reasoning-Einstellungen** (`player.reasoning`):
  - `"profile"` (Standard): die Felder, die die Spiel-Requests deines Profils tragen. Das sind `reasoning_effort` des Presets (nur bei der Custom-Quelle, nicht `auto`) und die Reasoning-Felder aus `custom_include_body` (`reasoning_effort`, `clear_thinking`, `thinking`, `enable_thinking`, `reasoning`, `include_reasoning`, `chat_template_kwargs`). Sie gelten nur, wenn der Spieler denselben Endpoint und dasselbe Modell wie das Spiel nutzt. Mit einem anderen Modell werden sie nicht blind mitgeschickt.
  - `"none"`: keine.
  - ein Objekt: genau diese Felder.

  Andere Felder des Include-Body (z. B. `top_k`, Provider-Routing) und Zugangsdaten übernimmt der Spieler nie. Vor dem Lauf schickt der Runner einen kurzen Probe-Request („Reply with the single word OK.“, 300 Tokens) mit den Feldern. Lehnt der Endpoint sie ab (HTTP 400/422), spielt der Spieler ohne sie, und der Bericht sagt das. `--check --ping` zeigt dieselbe Probe.
- `player.extraBody` wird jedem Aufruf zusätzlich beigefügt (Vorrang vor `player.reasoning`).
- Sein Limit bleibt 3.000 Tokens (`player.maxTokens`).
- Antwort je Zug:
  ```json
  {"message": "…", "milestone": "<etappe>", "intent": "…", "stop": false, "stop_reason": null, "observations": "…"}
  ```
  `observations` sind höchstens zwei kurze Sätze über Neues, sonst `""`.
- **Fehlschläge** (je Versuch mit `strategy` und `cause` in `player.jsonl`). Höchstens drei Versuche je Zug:
  - `reasoning_exhausted`: Das Reasoning verbrauchte das ganze Budget ohne Antwort (`finish_reason: length`, kein Inhalt). Derselbe Request würde dasselbe tun. Der zweite Versuch nimmt deshalb einen kurzen Prompt (die zwei neuesten Nachrichten, HUD, Etappe, die letzten Notizen) mit Temperatur ≤ 0,4, der dritte einen minimalen (die neueste Nachricht und der HUD) mit ≤ 0,2.
  - `long_message`: eine Nachricht über 600 Zeichen Erzählung (Befehle ausgenommen). Sie wird einmal mit der Bitte um den Spielerzug allein nachgefragt.
  - `invalid_json`: mit der Fehlermeldung nachgefragt.
  - `http`: nach einer Wartezeit erneut.

  Nach drei Fehlschlägen endet der Lauf als Runner-Fehler. Der Grund nennt die Ursache, bei Reasoning-Erschöpfung ausdrücklich.
- **Notizen.** Die letzten sechs Züge stehen kurz da („4. you wrote: "…" — etappe: absicht — noted: …“), frühere nur als Etappen mit ihren Zügen. So wächst der Prompt nicht mit dem Lauf.
- Wortlaut, Fähigkeiten, Ziele und Taktik wählt der Spieler selbst. Ein Stil pro Lauf (`personas` des Leitfadens, über `--seed` wählbar) sorgt für Abwechslung: direkt und knapp, dialogorientiert, taktisch und experimentierfreudig, gelegentlich kombinierte Handlungen.
- Kleine Probleme umgeht er. Er bricht nur ab, wenn ein echter Blocker den Test sinnlos macht.

**Regelbasierter Spieler** (`--player scripted`): die `scripted`-Schritte des Leitfadens.
- Jeder Schritt sagt seinen Text.
- Mit `until` (regulärer Ausdruck über die neuesten sichtbaren Nachrichten) bleibt er auf dem Schritt, höchstens `max`-mal; danach endet der Lauf als blockiert.
- Er spielt Lauf für Lauf denselben Text, ist also reproduzierbar, aber nur so genau, wie die Ausdrücke es sind.

**Leitfaden** (`guides/<id>.json`): Ziele statt Befehle.
```json
{
  "id": "patch_8_5", "extends": "guild_dungeon_loop", "title": "…",
  "brief_extra": "What this build changed and what the test looks at.",
  "focus": ["Patch 8.5: …"],
  "milestones": [{ "id": "…", "goal": "…", "check": "<Evaluator-Prüfung>", "required": true, "maxTurns": 8 }],
  "limits": { "maxTurns": 80, "maxMinutes": 240, "sameFailure": 3 },
  "personas": ["…"],
  "scripted": [{ "say": ["…"], "until": "regex", "max": 4, "milestone": "…" }]
}
```
- Ein Patch-Leitfaden erbt mit `extends` den Grundablauf und ergänzt nur Brief und Fokus. Etappen, Limits, Stile und Skript kann er ersetzen.
- `required: false` markiert eine Etappe, die nur genommen wird, wenn sie in Reichweite kommt (Wächter, Ebene geräumt).
- `maxTurns` ist das Budget einer Etappe: Darüber gilt sie im Bericht als „überschritten“, beim Dreifachen endet der Lauf als festgefahren.
- Mitgeliefert:
  - **`current_test`: natürliche Progression von Level 1 bis zur angenommenen E-Klasse.** Keine Fixtures, feste Klasse, Questfolge oder vorgeschriebenen Kämpfe. `openRun.targetLevel: 15` und der Check `open_run_level` verlangen einen in gültigen Engine-Records erreichten Levelaufstieg. Drei Pflichtetappen: `creation_complete` → `open_run_level` → `class_accepted`. Level 15 oder ein Klassenangebot allein beendet den Lauf nicht; erst `class.evolved` nach ausdrücklicher Wahl erfüllt die dritte Etappe. #class/#feats sind lesend; ein fälliges Angebot entsteht am nächsten sicheren regulären Storyzug. Normal oder Rare sind gleichwertige Testerfolge, die konkrete angebotene Klasse wählt der Spieler frei. Kein E-Kampf als zusätzliche Pflicht. Das echte Spiel entscheidet über Fortschritt und Überleben. Gildenaufträge, Lootverkauf, sinnvolle Ausrüstung, Erholung und Skills bleiben freie Motivationen. Nach 100 tatsächlich gesendeten Eingaben wird ein Vergleichsstand erfasst, der den Lauf nicht beendet. Historische Guides mit `openRun.minTurns`/`open_run_duration` funktionieren weiter.
  - **`patch9d_fixture`: historischer expliziter Level-14-Rare-Klassen-Test**, beim Wechsel von `current_test` erhalten, damit die abgenommenen 9D-Regressionen unverändert ausführbar bleiben (`--guide patch9d_fixture --fixture 9d-rare --seed 7`). Diese Fixture nie für den offenen `current_test` verwenden;
  - `guild_dungeon_loop`: der Grundablauf;
  - `patch_8_dungeon_full` (Patch 8.4.2): die Abnahme einer vollständigen Living-Dungeon-Expedition auf Ebene 1, 60 Züge, elf Pflicht-Etappen (§7). Ein Vertrag außerhalb eines Dungeons zählt nicht; bietet das Board keinen Dungeon-Vertrag, liest der Spieler es am nächsten Morgen erneut und geht sonst ohne Vertrag in einen Dungeon;
  - `patch_8_4`: Gruppenreaktion und Cull-Zahl, mit eigenen Etappen (Patch 8.4.1): `numeric_cull_active` (ein Cull-Vertrag, der seine Zahl nennt; ein reiner Clear-Vertrag zählt nicht; bietet das Board keinen, liest der Spieler es am nächsten Morgen erneut: An einem späteren Tag füllt das Board die Lücken, die andere Abenteurer hinterlassen haben. Der Runner verändert dafür keinen Zustand), `inside_dungeon` (optional), `open_group_attack` (offener Angriff auf ein Mitglied einer Gruppe, die ihn nicht bemerkt hat), dann Kampf, READY und Abgabe.

**Aktueller natürlicher Langlauf:** `npm run live:st -- --guide current_test --headed` (ohne `--fixture`). Ziel sind das von der Engine bestätigte Level 15 **und** die ausdrücklich angenommene E-Klassenentwicklung. Sicherheitsgrenzen: **1.000 Eingaben oder 1.440 Minuten**; Tod, echte technische Blockade und ein freiwilliger vorzeitiger Abbruch bleiben eigene Endgründe. Ein Limitabbruch ist kein vollständig bestandener Lauf, auch wenn die Level-15-Etappe bereits erreicht ist. Alte lokale `maxTurns`-Defaults verkürzen diesen offenen Guide nicht. Mit `--max-turns <n>` kann bewusst eine kleinere oder größere Eingabegrenze gewählt werden; ein kürzerer Lauf darf auch vor dem 100er-Vergleich enden. `report.md` nennt Ziel, tatsächliches Level, Grenzen und Vergleichsstand. `evaluation.json → progression.checkpoint` enthält nach Eingabe 100 Level, XP seit Levelaufstieg, Geld, HP/MP, Ort, Ausrüstung und Skills. Der Vergleichsstand verwendet die damaligen gültigen Records, keine späteren Fortschritte. Während einer laufenden Level-Kampagne prüft der Runner nur den aktuellen Erstellungs-, Lebens- und Levelzustand; die vollständige historische Auswertung wird beim Ende erstellt. Nach Level 15 prüft der bestehende Evaluator die noch offene Klassenetappe; andere Guides behalten ihre bisherige Etappenprüfung. Das alte 9D-Fixture erfordert weiterhin ausdrücklich `patch9d_fixture`.

**Runner-Abnahme 30.10.2026:** Dritte Pflichtetappe ergänzt; fünf betroffene Prüfungen waren vor der Änderung rot. Runner-Suite **133/133**, vollständiges `npm test -- --test-concurrency=4` **2373/2373**. Level15, bloßes Angebot und erfundene Evolution genügen nicht; echte Annahme mit erhaltenen Skills/PP sowie JSON-Reload und verworfener Swipe geprüft. Klassenetappen verwenden nun wie der Fold nur die Events der aktuellen Antwort. Bestehende Guides und drei Guild-Profile bleiben kompatibel; Brief gestrafft, Gesamtprompt bleibt unter8500Zeichen. Engine-Build `.122`, PP und Preise unverändert. Kein neuer ST-Smoke bei reiner Runner-/Guideänderung und kein neuer natürlicher GLM-Nachweis.

### HUD-Bedienung (Mechanikrunde N10 B, 10.12.2026)

Der Runner kann den HUD bedienen, wie ein Spieler ihn bedient: mit echten Klicks, Auswahlen und Eingaben im Browser. Die Engine wird dabei nicht direkt aufgerufen, und es werden keine Befehle als Text nachgebildet (Fachplan §12.6, §116). Standard ist `--hud on`. Mit `--hud off` sieht der Spieler wie bisher nur Text und HUD-Anzeige.

**Was der Spieler zusätzlich sieht.** Unter dem HUD-Abschnitt steht „HUD — CONTROLS YOU CAN USE (key — label)“. Das ist die Liste der Bedienelemente, die die Seite gerade zeigt (`hud.mjs scanHud`), in Seitenreihenfolge:
- der Aktionsentwurf (`#avereth-action-composer`) mit Kampfstart, Ziel, Nebenaktion, Reihenfolge, Modus und Senden;
- das neueste Kampfpanel im Chat;
- die Reiterleiste und der offene Reiter;
- die Zahlungskarte in der Statuszeile (N9).

Geschlossene Bedienelemente stehen mit ihrem Grund in der Liste. Steht unter der Eingabe ein Status („Diese Aktion benötigt einen Kampf“), sieht der Spieler ihn als `status under the input`. Engine-Zustand, Records und Fold bekommt er weiterhin nicht.

**Statusleiste und offener Reiter (P6).** Seit dem UI-Masterplan zeigt der HUD unter einer Antwort nur noch die Weltzeile. Stufe, HP, MP, STA, XP, Münzen, Ort und Zeit stehen in der Statusleiste über der Eingabe, Werte und Gepäck in den Reitern. Der Runner las beides nicht: Der Spieler sah seine HP nur in Systemmeldungen, und die Selbsttestprüfung `playerSeesTheHud` war seitdem rot.
- Jetzt steht die Statusleiste, wie sie auf dem Bildschirm steht, als „STATUS BAR — always on screen over the input“ hinter dem HUD-Abschnitt (`HP 90/90 · MP … · STA … · XP …`). Das gilt auch mit `--hud off`, denn sie ist Anzeige, kein Bedienelement.
- Hat der Spieler einen Reiter geöffnet, sieht er dessen sichtbaren Text als „OPEN TAB — <Reiter>“.

**Schlüssel.** Jedes Bedienelement trägt einen stabilen Schlüssel aus seinem eigenen Namen in der Seite:
- die ID ohne `avereth-`: `action-send`, `action-mode`, `action-clear`, `minor`, `order`, `tab-trade` …;
- sonst das erste `data-av-*`/`data-avereth-*`-Attribut mit Wert: `action:skill:warrior.basic_attack`, `action:move:closer`, `aim:mon.clynx_trench`, `select-skill:mage.arcane_bolt`, `select-target:mon.cbarley_boars_2`, `pay:<id>`, `pay-yes:<id>`, `pay-no:<id>`, `take:<id>` …;
- ein eingeklappter Abschnitt (`<details>`) als `open:<name>`, z. B. `open:combat-start` für „Kampf beginnen“. Das Öffnen ist ein Blick, kein Zug.

Ein Schritt ist ein Schlüssel oder `schlüssel=wert` für eine Auswahl oder ein Feld: `minor=move:closer`, `action-mode=hud_free`, `travel-stealth=on`.

**Entscheidung.** Die Entscheidung des Spielers darf zusätzlich zu `message` (oder statt ihr) `"hud": [schritte]` enthalten, höchstens acht (`MAX_HUD_STEPS`). `Driver.act` führt sie in dieser Reihenfolge aus:
1. Worte kommen zuerst ins Eingabefeld.
2. Jeder Schritt wird geklickt, gewählt, angehakt oder ausgefüllt.
3. Sobald ein Schritt eine Nachricht in den Chat bringt (`action-send`, `pay-yes:<id>` …), ist der Zug gesendet. Spätere Schritte werden nicht mehr ausgeführt und als „not done“ protokolliert.
4. Sendet kein Schritt, aber Worte stehen da, sendet der Sendeknopf von SillyTavern.
5. Sendet nichts (nur ein Reiter oder eine Auswahl), ist das ein **Blick**: Der Spieler sieht den Bildschirm neu und entscheidet erneut. Höchstens vier Blicke je Zug (`MAX_LOOKS`), danach endet der Lauf als UI-Problem.

Fehlt ein Schlüssel auf der Seite oder ist das Element geschlossen, endet der Zug mit diesem Grund. Der Runner korrigiert und wiederholt nichts. Danach wartet `act` den Zug genau wie `send` ab: Generierung, Extraktor, Speicherbarriere, 1,5 s Ruhe.

`turns.json` hält je Zug `via` fest: `text`, `hud` (nur Bedienelemente) oder `mixed` (Worte mit Bedienelementen, z. B. Modus `hud_free`). Dazu kommen die ausgeführten Schritte und gegebenenfalls die Blicke. Getrennte Züge werden getrennt gezählt (Fachplan §116).

**Regelbasierter Spieler.** Ein Schritt `{hud: [...], say?}` bedient den HUD. `~präfix` nimmt den ersten offenen Schlüssel auf dem Bildschirm, der so beginnt, z. B. `~travel:` für das erste Reiseziel oder `~pay-yes:` für die Zahlungskarte. `~präfix=wert` setzt dazu einen Wert. Gibt es keinen solchen Schlüssel, bleibt der Schritt wie geschrieben und scheitert sichtbar.

**Nachweis mit Skript-Provider** (Abnahme §12.6 Punkt 3):
- Der Selbsttest (§10) spielt einen HUD-Lauf mit Stub-Provider: Erstellung, Reiter öffnen (Blick), Reiseziel über `~travel:` und `action-send`, danach Worte mit Reiterwechsel.
- `npm run smoke:st:isolated -- --mode hud_matrix` spielt im isolierten echten SillyTavern die HUD-Matrix (`tools/st_live/hud_matrix_cases.mjs`, 58 Fälle). Jeder Fall läuft über den HUD per Klick, als Freitext und als HUD mit Worten. Ein fester Skript-Provider antwortet (`hud_matrix_smoke.mjs`).
- Die Erwartung jedes Falls kommt aus der Regel, nicht aus dem Ist-Zustand (Fachplan §9.4). Geprüft wird außerdem:
  - Alle Wege derselben Gruppe kommen zum gleichen Ergebnis.
  - Persistenz: Neuladen, Swipe ohne erneute Planung, Zurückswipen.
  - Eine Bearbeitung der gebuchten HUD-Nachricht wird abgelehnt; die Wiederherstellung gibt den alten Stand zurück.
  - N9-Zahlungskarte: Ablehnen bucht nichts, Bestätigen verkauft genau einmal, nach dem Neuladen bleibt es bei einem Verkauf.

## 7. Auswertung

`evaluator.mjs` liest den Chat mit den Records der Engine. Der Spieler sieht davon nichts. Der Runner nutzt die Auswertung zwischen den Zügen nur zur Laufsteuerung:
- `done`: alle Pflicht-Etappen erreicht;
- `incomplete` (Patch 8.4.2): der Spieler meldet „done“, aber die Engine hat nicht alle Pflicht-Etappen gebucht; oder die letzte Pflicht-Etappe ist erreicht und alle offenen sind in diesem Lauf nicht durchführbar (dann werden keine Züge mehr gespielt). Der Spieler erfährt davon nichts; die Prüfung folgt seiner Entscheidung;
- `player_stop`: der Spieler bricht wegen eines Blockers ab;
- `defeat`: Alaric tot;
- `stuck`: eine Etappe dauert das Dreifache ihres Budgets;
- `limit`: Zug- oder Zeitlimit erreicht.

| Prüfung | erreicht, wenn |
|---|---|
| `creation_complete` | `creation.completed` |
| `guild_registered` | `guild.registered` |
| `board_shown` | `board.shown` |
| `dungeon_quest_active` | `quest.status → active` eines Vertrags mit `dungeon` |
| `inside_dungeon` | nach `scene.moved` steht er auf Ebene ≥ 1 eines echten Dungeons (`floorAt`, das Tor ist Ebene 0) |
| `fight_started` / `fight_won` | `encounter.started` / `encounter.ended` mit Besiegten, er lebt und floh nicht |
| `group_fight` | ein Kampf mit zwei oder mehr Gegnern von Beginn an |
| `guardian_defeated` | `entity.status dead` eines Slots mit Rolle `guard` oder `boss` |
| `floor_cleared` | `dungeon.cleared` |
| `quest_ready` / `quest_completed` | `quest.ready` / `quest.status → completed` |
| `returned_to_guild` | nach dem Dungeon wieder in einer Gildenhalle |
| `numeric_cull_active` | ein Vertrag mit einem DEFEAT/ATTACK-Ziel mit Zahl wird `active` |
| `open_group_attack` | seine eigene Nachricht eröffnet einen Kampf gegen eine Gruppe, von der mindestens zwei ihn nicht bemerkt hatten, er war nicht verborgen, und niemand der Gruppe blieb draußen |

**Living-Dungeon-Expedition** (Patch 8.4.2, Leitfaden `patch_8_dungeon_full`). Jede Prüfung zählt nur, was die Engine für den **Ziel-Dungeon** gebucht hat: der Dungeon seines Dungeon-Vertrags, sonst der erste, den er betrat; die **Zielebene** ist die des Vertrags, sonst 1. Erzählte Gegner, ein Floor-Clear in Worten oder ein Feld-Cull zählen nie.

| Prüfung | erreicht, wenn | nicht durchgeführt, wenn |
|---|---|---|
| `guild_registered_fee` | registriert, und alle Registrierungszahlungen ergeben genau die Gebühr des Registrierungsangebots | — (eine Doppelzahlung meldet `registration_fee`) |
| `dungeon_quest_active` | ein Vertrag mit `dungeon` wird seiner | das Board, das er las, bot nie einen Dungeon-Vertrag |
| `dungeon_gate` | er steht auf Ebene ≥ 1 des Ziel-Dungeons; vor dem Eintritt höchstens eine Eintrittszahlung, und sie entspricht dem Gate-Angebot der Engine | — (`gate_fee`) |
| `dungeon_population` | eine Begegnung der Zielebene ist mit ihren Kreaturen gebucht (`dungeon.slot`) | — |
| `dungeon_group_fight` | ein Kampf mit zwei oder mehr Mitgliedern einer Begegnung der Engine, alle von Beginn an | auf der Zielebene traf er keine Begegnung mit zwei oder mehr |
| `dungeon_open_group_attack` | seine Nachricht eröffnet offen (nicht verborgen) einen Kampf gegen eine Begegnung der Engine, von der mindestens zwei ihn nicht bemerkt hatten; alle sind von Beginn an im Kampf, höchstens eine Eröffnung, jedes Mitglied handelt in einem eigenen Zug oder stirbt vorher | keine Begegnung der Zielebene, von der mindestens zwei als `unaware` gebucht sind (`aware` und nicht gebuchte Awareness zählen nicht als unaufmerksam; `unaware` bucht der Extraktor aus der Erzählung) |
| `dungeon_guardian` | `entity.status dead` des Wächters der Zielebene (Slot `guard` oder `boss`); das Monster steht als `entityId` dabei | — |
| `dungeon_floor_cleared` | `dungeon.cleared` der Zielebene mit seinem Verdienst (`credit: pc`) | — (`floor_cleared_by_others`) |
| `dungeon_quest_ready` | `quest.ready` seines Dungeon-Vertrags | kein Dungeon-Vertrag auf dem Board |
| `dungeon_quest_completed` | sein Dungeon-Vertrag `completed` in einer Gildenhalle, die Auszahlung gebucht und gleich der des Vertrags | kein Dungeon-Vertrag auf dem Board (`turn_in` meldet eine Abweichung) |

„Nicht durchgeführt“ ist kein Engine-Fehler und kein Bestehen: Die Etappe bleibt offen und steht im Bericht mit Grund. Den Sonderfall sichern die deterministischen Tests (`tests/v4/patch84.test.js`, `tests/live_runner/patch842_runner.test.js`).

**Kämpfe.** Für jeden Kampfbeginn hält die Auswertung fest:
- wer im Kampf ist;
- welche Gruppenmitglieder anwesend waren und draußen blieben, mit ihrer Awareness;
- ob er verborgen war (`scene.concealed`).

Gruppenmitglieder, die draußen bleiben, obwohl er nicht verborgen war, meldet sie als `group_stayed_out`. Am `.28`-Lauf (`tests/v4/live_1022b.json`) ist das dreimal der Fehler, den Patch 8.4 behebt.

**Auffälligkeiten:**
- leere Antwort (`empty_reply`);
- Statpunkte in Worten statt mit `#assign` (`stat_words`, zur Prüfung: hat die Erzählung sie als verteilt erzählt?);
- ein Gegner im Living Dungeon, den die Engine abwies (`dungeon_foe_refused`), oder eine Kreatur dort ohne Begegnung der Engine (`unslotted_dungeon_creature`, zur Prüfung);
- ein Cull-Vertrag, dessen Texte eine andere Zahl nennen als sein Ziel (`cull_count`);
- Extraktor fehlgeschlagen, spät oder repariert;
- Planner fehlgeschlagen oder repariert;
- Board fehlgeschlagen;
- `finish_reason` ≠ `stop`;
- System-Panels (CLARIFY, NOT TAKEN, REFUSED, BLOCKED, FAILED) und zurückgewiesene Deltas je Regel.

## 7a. NPC-/PULSE-Auswertung (`npc_pulse.mjs`, Leitfaden `npc_pulse_test`)

Läuft am Laufende automatisch für Leitfäden mit `"analysis": "npc_pulse"` oder nachträglich mit `npm run live:st:npc-eval -- <Laufordner>`.
- **Quellen:** nur gespeicherte Daten. Das sind der Chat mit den Engine-Records (Events, Erzählerkontext-Diagnose `narration.context`, rohe Extractorantwort) und, falls vorhanden, die Requests aus `chat-completions.jsonl`.
- **Kein Modellaufruf**, keine Record-Änderung, keine Bewertung durch ein LLM.
- **Ergebnisse:** `npc-pulse.json` (vollständig), `npc-pulse.md` (kompakt, Listen auf 12 Einträge gekürzt) und ein Kurzabschnitt in `report.md`.

**Drei Arten von Ergebnissen:**

| Art | Inhalt | Urteil |
|---|---|---|
| Beobachtungen/Abdeckung | was tatsächlich vorkam, gezählt aus Events | Zahl > 0 = „beobachtet“, sonst **„nicht abgedeckt“**; fehlende Abdeckung ist weder bestanden noch fehlgeschlagen |
| Regelverletzungen | nur Invarianten, die die Records sicher tragen | automatisch |
| Zum Review | semantische Zweifelsfälle mit Originalstelle aus der Erzählung | kein Urteil; Material für den unabhängigen Review |

**Abdeckung (28 Testziele):**
- **NPC:** `npc_first_meetings`, `npc_returns` (spätere Anwesenheitsspanne, ab `.174` über `scene.since`), `npc_return_met` (`met` in der Rohantwort, nicht abgelehnt), `npc_met_refused`, `arrival_cards` (`arrivalNpcIds` im Erzählerkontext), `desk_handler` (`handled_by` und Wissenseintrag), `multi_npc_scenes`, `shared_travel` (Anwesende vor und nach einem Ortswechsel mit Reset).
- **Absprachen:** `agreement_personal` (`who` enthält `pc`), `agreement_taken_up` (später aktualisiert oder erledigt), `agreement_settled`, `agreement_npc_only`, `agreement_unbound`, `agreement_on_card` (ganz auf der Karte der Person im aktuellen Engineblock eines späteren Erzählerrequests; gekürzt/unbekannt als Zusatzzahl).
- **Anker:** `anchor_stored`, `anchor_changed`, `anchor_refused_first_contact`, `anchor_refused_mood`, `anchor_on_card` (der ganze Wert `; <Merkmal>: <Wert>` auf ihrer Karte im aktuellen Engineblock eines späteren Erzählerrequests, bis zum nächsten Wert des Merkmals; gekürzt/unbekannt als Zusatzzahl; Korrektur vom 09.11.2026).
- **PULSE:** `pulse_travel`, `pulse_pause`, `pulse_scene`, `pulse_dungeon`, `pulse_open`, `pulse_interrupt`, `pulse_wanderer`, `pulse_threat_refused` (Ablehnungen nach `pulse`, `road`, `pulse_take`, `envelope`, `dungeon_*`, `population`, `creature_continuity`, `attack_commitment`, `rest_cut`).
- **Gilde:** `quest_completed`.

**Regelverletzungen (automatisch):**
- `anchor_without_earlier_encounter`: Anker ohne gemeinsame Erinnerung vor `scene.since`.
- `anchor_changed_twice_in_presence`: Merkmal zweimal in einer Spanne gesetzt.
- `agreement_pc_without_presence`: Alaric als Partei, während keine andere Partei anwesend war.
- `pulse_two_decisions_one_message`: zwei PULSE-Entscheidungen für eine Spielernachricht.
- `pulse_forced_in_natural_run`: `forced`-Wurf in einem natürlichen Lauf.
- `fold_error`: Foldfehler.
- Ohne `scene.since` in den Records (vor `.174`) entfallen die Ankerprüfungen; der Bericht sagt das.

**Zum Review (mit Originalstelle):**
- `open_window_not_narrated`: offenes Fenster, laut Engine-Heuristik nichts erzählt.
- `new_world_content_in_closed_window`: neue Person, Kreatur oder Kampf bei geschlossenem Fenster; kann eigenes Handeln sein.
- `arrival_named_not_present`: Person der Ankunftskarte in der Erzählung genannt, aber nicht eingetreten.
- `possible_duplicate_person`: gleicher Name zweimal angelegt.
- `anchor_use`: gespeicherter Anker und die Szene seiner Lieferung (sonst die nächste mit der Person); ob er ganz, gekürzt oder nicht auf der Karte stand, und die Frage, ob die Erzählung zu ihm passt.

**Weitere Kennzahlen:**
- PULSE je Exposition/Rahmen: Würfe, offen, Arten, „erzählt“ (likely/none aus `pulse.outcome`), gespeicherte Weltfolgen, Pausen-Folgezüge, Rast-Unterbrechungen, gleiche Art innerhalb von drei Zügen, offene Fenster je 10 Eingaben und je 8 Spielstunden.
- Extraktionsstatus, Foldfehler, Verträge, abgelehnte Deltas je Regel.

**Grenzen:**
- „erzählt“ ist die Heuristik der Engine (`pulse.outcome.narrated`).
- Die Namensprüfung erfasst nur benannte Personen.
- Ob die Erzählung einen Anker oder eine Absprache inhaltlich trifft, entscheidet der Review, nicht die Auswertung.
- Ohne `chat-completions.jsonl` (oder ohne den Request eines Zugs mit der Person, solange keine volle Lieferung gefunden ist) stehen die Kartenprüfungen auf „?“.
- **Auswertungsfehler:** `run.json.analysis.ok: false`, Hinweis unter dem Titel von `report.md`, keine `npc-pulse`-Datei; im Batch „Auswertung fehlgeschlagen/fehlt“ und Status `analysis_incomplete`. Die Exporte bleiben; `npm run live:st:npc-eval -- <Laufordner>` wertet nachträglich aus.

## 8. Exporte

| Datei | Inhalt |
|---|---|
| `chat.jsonl` | der vollständige Chat, wie SillyTavern ihn speichert |
| `avereth-events.json` | die Ereignisse der Engine im Format des Buttons „Export event log“ |
| `chat-completions.jsonl` | jeder Chat-Completion-Request mit seiner Antwort, Rolle, Zug und Dauer |
| `calls.json` | je Aufruf: Rolle (plan, interpret, extract, board, narrator, other), Reparatur, Zug, Zeit, Modell, max. Tokens, Temperatur, Reasoning, Prompt-, Cache-, Antwort- und Reasoning-Tokens, finish_reason, leer |
| `player.jsonl` | jede Entscheidung des Spielers mit dem Bildschirmtext, den er sah, seine Antwort, Zeit und Tokens |
| `evaluation.json` | Etappen, Kämpfe, Quests, Züge und Auffälligkeiten |
| `run.json` | Ablauf: Züge mit Zeiten, Statuszeile der Engine, Toasts, Seiten- und Serverfehler, Einrichtungshinweise |
| `import.json` | was aus dem Profil übernommen wurde und was nicht |
| `server.log` / `server.timed.log` | die Konsole der Instanz, roh (für `tools/run_report.mjs`) und mit Uhrzeit je Zeile |
| `report.md` | der Bericht |
| `screens/` | Bildschirmfotos am Ende und bei Problemen |

**Dauer eines Aufrufs.** Die Zeit zwischen den Logzeilen „Chat Completion request“ und „response“ der Instanz. Die Engine-Aufrufe tragen ihre eigene Zeit zusätzlich im Record (Patch 8.2).

**Geheimnis-Scan.** Am Ende werden alle Textdateien des Laufordners durchsucht:
- nach dem Schlüssel (und dem des Spielers);
- nach `Bearer …`, `api_key…`-Feldern und `sk-…`.

Treffer werden geschwärzt und im Bericht genannt.

## 9. Bericht

`report.md`, auf Deutsch, mit diesen Abschnitten:
- **Kurzfassung:** Ergebnis, Etappen, offene Pflicht-Etappen mit „nicht erreicht“ oder „nicht durchgeführt: Grund“, Charakter mit dem Regelstand der Kampagne (Patch 9A: 2 = Warrior, Mage, Rogue; 1 = Legacy), Ziel-Dungeon, Leitfaden, Spieler, Züge, Dauer, Auffälligkeiten, Profilschutz, Scan. Ein Blocker (`player_stop`), das Zuglimit (`limit`) und ein nicht durchführbares Ziel sind so voneinander zu unterscheiden.
- **Aufbau** mit der Verbindung deines SillyTavern und der des Laufs (dieselbe?) und dem Preflight (Modellliste, Modell enthalten?).
- **Laufzeit (gemessen):** Gesamtzeit, Einrichtung, Spiel- und Spielerzeit je Zug (Median, p90, max), Aufteilung laut Records, Hochrechnung auf 40 und 80 Züge.
- **Aufbau:** Build, Git-Commit und nicht committete Dateien, SillyTavern, Browser, Provider und Modell, Preset (Abweichungen von Build und Datei), Generierung, Streaming, Karte, Lorebook, Engine-Einstellungen, nicht Übernommenes, Kampagne und Seed.
- **Etappen** mit Zug und Nachricht.
- **Spielereingaben** mit Antwort (Erzähler, System, Engine, leer, keine), Absicht, Ort, HP/MP und Zug-Zeit, dazu die Beobachtungen des Spielers. Eine Beobachtung, die er vor Zug N notierte, betrifft das Ergebnis von Zug N−1 (den Bildschirm, auf dem er entschied); der Bericht schreibt „zu Zug N−1 (notiert vor Zug N)“, vor dem ersten Zug „zum Start“.
- **Spieler-Reasoning (wirksam)** im Aufbau: die Felder, die seine Requests tatsächlich trugen, ihre Herkunft, das Ergebnis der Probe und sein Tokenlimit; ohne Schlüssel und Header.
- Unter **Auffälligkeiten** zusätzlich: wiederholte Fehlschläge des Spielers nach Ursache (mit Zügen) und die Hinweise des Runners getrennt („dem Spieler nicht gezeigt“).
- **Kämpfe**, **Quests** und **Auffälligkeiten**.
- **Performance** je Rolle: Median, p90, Tokens, Cache, Reasoning, finish_reason, leere Antworten.
- **Schutz und Geheimnisse:** Gelesenes unverändert? Profilordner unverändert? Wurde `secrets.json` nicht gelesen? Scan-Ergebnis? Instanz gelöscht?

Unterschiede im Profilordner nennt der Bericht ausdrücklich. Lief dein eigenes SillyTavern parallel, kann es selbst Dateien geändert haben: Der Runner schreibt dort nie.

## 10. Selbsttest mit Stub (kein Livetest)

```bash
AVERETH_ST_DIR=/pfad/zu/SillyTavern npm run live:st:selftest
```

Der Selbsttest ist für die Cloud und für jede Änderung am Runner gedacht.
- Der Stub (`stub_provider.mjs`) beantwortet:
  - den Planner mit einem leeren Plan;
  - den Extraktor ohne Deltas;
  - das Board mit einer Antwort, die es verwirft;
  - den Erzähler mit einem festen Satz;
  - den Spieler mit vier festen Entscheidungen.
- Er baut ein Fake-Profil mit allem, was ein echtes enthält:
  - Custom-Quelle und Preset (eine Temperatur ungespeichert geändert);
  - Avereth-Karte mit eigener Begrüßung und eine fremde Karte;
  - Lorebook und ein persönlicher Chat;
  - als Köder eine `secrets.json` mit Schlüssel, ein Authorization-Header und ein Proxy-Passwort.
- Das Profil trägt wie das des ersten Livetests `custom_include_body` mit `clear_thinking` und `reasoning_effort`.
- Dann spielt er sechs Läufe:
  - mit dem LLM-Spieler (über den Stub);
  - mit dem regelbasierten Spieler;
  - über den Reverse-Proxy-Weg;
  - einen regelbasierten Lauf, dessen vierte Nachricht die Stub-Marke `[stub-empty]` trägt: Der Stub antwortet dem Erzähler darauf ohne Text mit `finish_reason: length`;
  - den Level-Leitfaden mit bewusster Grenze von vier Eingaben;
  - seit N10 B einen regelbasierten HUD-Lauf (§6 „HUD-Bedienung“).

Geprüft wird:
- Fake-Profil und SillyTavern-Checkout bleiben unverändert.
- `secrets.json`, Chats und die fremde Karte werden nicht gelesen.
- Kein Köder erscheint im Laufordner.
- Der Stub-Schlüssel kommt nur über SillyTavern beim Provider an.
- Alle Exporte sind da, jeder Aufruf hat Rolle, Zeit, Modell und Tokens, der Erzähler bekommt Vertrag und Engine-Block ohne Streaming.
- Der Spieler sah nur Seitentext, den HUD als eigenen Abschnitt, keinen Hinweis des Runners; seine Beobachtungen gehören zum Zug davor.
- Die Requests des Spielers tragen dieselben Reasoning-Felder wie die des Spiels, der Bericht nennt sie; auf dem Proxy-Weg (Quelle `openai`) trägt er keine.
- `#status` ist ein System-Zug, kein leerer. Der dauerhaft leere Testzug endet nach genau einem Host-Regenerate (zwei Narratoraufrufe) als `narrator_empty`, mit Versuchsmarkierung, Grund, Bildschirmfoto und Exporten. Der Runner sendet die Spielerhandlung nicht erneut.
- Der Bericht kennzeichnet den Stub, der Scan ist sauber.
- Patch 9A: Die neue Kampagne spielt nach Regelstand 2, der Mage des Leitfadens (Flame Lance + Blink) bleibt gültig, der Bericht nennt beides.
- N10 B (sechster Lauf, regelbasiert mit `guide-hud.json`): Ein Reiter allein ist ein Blick ohne Zug. Der Reisezug über `~travel:` und `action-send` ist als HUD-Eingabe gebucht (Auswahl `go`, Modus `hud_roleplay`), ohne Planner-Aufruf. Worte mit Reiterwechsel ergeben einen gemischten Zug. Der Spieler sah die Bedienelemente. Das Laufprofil bleibt unverändert.
- Es gibt keine Seiten- und keine Serverfehler.

Der Bericht eines Stub-Laufs trägt oben: **„STUB-SELBSTTEST — kein echter Livetest.“** Über das Verhalten der Engine oder eines Modells sagt er nichts.

Die Bausteine ohne SillyTavern testeten historisch `tests/live_runner/*.test.js`. Seit der Testarchitektur 2.0 (17.12.2026) sind nur die Prüfungen der Naturtest-Kampagnen aktiv (`campaign`, `preflight`, `player_profile`, `player_completion`, `server_start`, Thema `werkzeuge` in `tests/suite.json`); die folgenden Prüfungen des alten Runners liegen im Archivstand `a4b83ba0` ([TESTS.md](TESTS.md) §5):
- Auswertung am `.28`-Lauf;
- Aufrufe aus einem Server-Log;
- Scan und Schreibschutz;
- Import an einem Fake-Profil, Verbindungsweg und Preflight;
- Spieler, Leitfäden, Optionen, Bericht;
- Patch 8.4.1 (`patch841_runner.test.js`): Spielerregeln, Reasoning-Felder und ihre Herkunft, Strategien bei Reasoning-Erschöpfung und langer Nachricht, Zug-Ergebnisse am ersten Livetest (`live_1022c.json`: Züge 17 und 18 leer) und am `.28`-Lauf (`#assign` als System-Zug), die neuen Prüfungen und Auffälligkeiten, `open_group_attack` am nachgespielten offenen Flame Lance, Herkunft der Hinweise, Bericht.

## 11. Grenzen

- **Spieler-Kosten.** Der LLM-Spieler kostet Tokens, standardmäßig beim selben Provider. Er läuft nie gleichzeitig mit einem Spiel-Aufruf, denn der Treiber wartet den Extraktor ab.
- **Andere Quelle als Custom.** Die Engine nimmt dann `generateRaw` ohne Metadaten in den Records. Mit `reverse_proxy` nimmt der LLM-Spieler dessen URL und das Modell der Quelle; ohne braucht er `player.url` und `player.model`.
- **Reverse Proxy.** SillyTavern schickt das Proxy-Passwort vom Browser im Request an seinen Server (so arbeitet SillyTavern selbst); in der isolierten Instanz ist das der Schlüssel aus der Umgebungsvariable. Er steht während des Laufs in der `settings.json` der Instanz und wird am Ende dort geleert und mit der Instanz gelöscht.
- **Karte und Lorebook** kommen aus diesem Build: Getestet wird der Build, nicht der Stand deines Profils. Abweichungen nennt der Bericht.
- **Streaming ist aus** (§4).
- **Keine Runner-Regeneration.** Die seit .101 vorhandene einmalige Host-Recovery wird abgewartet und ausgewertet; scheitert sie ebenfalls, endet der Lauf. Manuelle Swipes prüft weiterhin `npm run smoke:st:c`.
- **Spielerregeln.** Ob das Modell die Regeln für Länge und Rolle einhält, zeigt erst ein echter Lauf; der Runner fragt eine zu lange Nachricht nur einmal nach.
- **ST-Start.** SillyTavern baut pro Instanz sein Frontend neu (etwa 20–60 s beim Start).
- **Regelbasierter Spieler.** Seine `until`-Ausdrücke prüfen nur Text. Für einen echten Lauf ist der LLM-Spieler gedacht.

### Runner-Anpassung vom 26.10.2026

Grundlage waren die unveränderten Originalexporte der Runs `20261025-124809Z` (.87), `20261025-232041Z` (.91) und `20261026-012245Z` (.92), jeweils ZIP-CRC geprüft. Beispiele: .87 T83–89 behauptet einen nicht gebuchten Rüstungskauf; .91 T23–33 wiederholt die Lootübergabe und setzt eine nicht gebuchte Reise zur Herberge voraus; .92 T47–53 übernimmt erzählten Schlaf und ein Phantom-Board. Diese Fälle begründen Bedienhinweise, keine nachträgliche Umwertung tatsächlicher Enginefehler. In .92 lieferten zudem 32 Spieler-Versuche zunächst kein gültiges Entscheidungs-JSON; die kurze Erinnerung direkt nach dem Bildschirm verlangt daher ausdrücklich das Entscheidungsobjekt. Ob dies echte GLM-Antworten verbessert, muss ein neuer natürlicher Lauf zeigen.

Die vorhandene Progressionsanleitung wurde gekürzt und um den gemeinsamen Bedienabschnitt ergänzt. Spielerziele und Aktionen bleiben frei; der Runner erhält keine neuen Eingriffs- oder Spielrechte. Engine-Build **.93**, Regeln, XP, Preise, persönliche Karte und Testarchive bleiben unverändert. Technische Abnahme: neun neue Regressionen auf unveränderter .93 **acht rot/eine grüne Kontrolle**, danach **9/9**; gesamte Runner-Tests **106/106**, vollständiges `npm test` **1.823/1.823**. Echter SillyTavern-1.19-Runner-Selbsttest mit Stub-Provider **51/51**, einschließlich vier tatsächlicher Eingaben im neuen Level-Guide, korrektem Limitabbruch, gespeichertem Vergleichsstand und unverändertem Profil. Kein natürlicher GLM-Lauf und kein neuer `smoke:st:c` (Engine/Host unverändert). Der erste Runner-Selbsttest war **50/51**: eine historische Prüfung erwartete noch HP 80/80 statt des seit .91 korrekten HP 90/90. Sie vergleicht jetzt sichtbare HP mit dem verbuchten Stand. Die historischen Auswertungen aller drei Original-Runs sind mit ihrem bisherigen Guide unverändert; nur das additive Feld `progression` kommt hinzu. Die vollständige Spieler-Systemanweisung ohne Persona wurde von 8.693 auf 7.267 Zeichen gekürzt. Ob weniger JSON-Reparaturen oder Fehlversuche entstehen, ist noch nicht live nachgewiesen.


### Runner-Nachtrag vom 27.10.2026 für den nächsten Sechserbatch

**Basis:** Engine `.101` (`c9e3fa5`); ausschließlich Runner, Regressionen und diese Dokumentation. Kein neuer Engine-Build, keine Kartenrevision, keine Balance- oder Spielmechanikänderung. Ein laufender Batch bleibt unberührt: erst nach dessen Ende den eigenen Checkout aktualisieren; der vorhandene Git-HEAD-Schutz bleibt aktiv.

- `Driver.view()` liest sichtbare `.avereth-system-panel`/`.custom-avereth-system-panel` getrennt aus. `screenText()` zeigt **ENGINE RESULT**, danach **NARRATOR** je Nachricht in unveränderter Chronologie und zuletzt den HUD. Engine- und Prosaabschnitt haben getrennte Textgrenzen. Die DOM-Knoten und der Chat bleiben unverändert, die Ausgabe erscheint nicht doppelt; keine versteckten Records werden dem Spieler gezeigt.
- Die gesamte Spielerantwort ist Entscheidungs-JSON; nur `message` wird ans Spiel gesendet. Ein konkretes Beispiel ersetzt den Platzhalterblock. Die bestehenden Hinweise zu aktuellem Kaufwunsch, vollständigem Verkaufslos/Preis und Engine-Zähljagden sind präzisiert. Ziele, Klasse im Einzellauf, Quests, Routen, Gear, Skills und Taktik bleiben frei; die sechs Batchprofile und das Level-15-Ziel bleiben bestehen.
- `recoveryObservation`/`recoverySummary` ergänzen Narrator-Markierungen und den danach gespeicherten Zustand: Erzähltext vorhanden/leer/fehlend und Extractorstatus. Ein Marker steht bereits vor `save()`/`generate()` und beweist keinen Provideraufruf. Der Bericht trennt diese Ergebnisse und entfernt die pauschale Behauptung „kein Regenerieren“. Spieler-JSON wird nach ungültigen **Erstantworten**, Zusatzanfragen und endgültig gescheiterten Entscheidungen ausgewertet; 52/284 aus Batch 1 bezeichnete alle Anfragen, keine Erstantwortquote.
- `evaluation.json → coverage` enthält unterschiedliche gebuchte Reiseziele nach Orts-ID, Verkaufstransaktionen samt Umsatz, Ausrüstungswechsel und neue Skills/Evolutionen/Proficiency-Aufstiege nach Erstellung. NPC-Geschenke, Gilden- und historische Privatjobzahlungen sind keine Verkäufe; bloße Coin-Zugänge zählen nicht. Stale Swipe-Records werden über `messageEvents` ausgeschlossen. Kämpfe stehen bereits in `encounters`. Die Kurzfassung nennt die Summen; keine dieser Kennzahlen wird zur zusätzlichen Spielerpflicht oder Erfolgsbedingung. Keine zusätzliche Fold-Schleife.
- Batchreihenfolge: Guild Warrior → Explore Warrior → Guild Mage → Explore Mage → Guild Rogue → Explore Rogue. Die kanonische Seedzuordnung pro Szenario bleibt vor dem Umsortieren erhalten; CLI, nummerierte Ordner und Bericht folgen der Ausführungsreihenfolge. Gesamtlaufzeit, IPC-Abbruch, Export-/Profilschutz und Fehlergrenzen bleiben erhalten.

**Reproduzierter Wartefehler:** Der normale Driver konnte eine leere Erstantwort während `saveChat()` bereits als beendet ansehen. Im echten ST1.19-Smoke wurde die Recovery-Speicherung gezielt um 2,2 Sekunden verzögert, länger als die 1,5-Sekunden-Ruheprüfung: ohne Speicherbarriere folgte „busy before sending“. `Driver.send()` wartet jetzt zusätzlich laufende POST-Requests an die Chat-Speicherendpunkte ab; `requestfinished`/`requestfailed` geben die Barriere frei. Keine neue Retry-Schleife oder Engine-Zustandsquelle. Der C-Smoke sendet seine normalen Eingaben jetzt über denselben Driver wie der natürliche Runner.

**Abnahme (selbst ausgeführt):** Elf neue Regressionen auf unveränderter `.101` **11 rot**, danach **11/11**; angrenzende Runner-/Recovery-Prüfungen **144/144**, finale vollständige `npm test`-Suite **1.995/1.995**. Historische Assertions wurden nur um das additive Narrator-Feld beziehungsweise die korrigierte Berichtsaussage erweitert. Echter ST1.19-C-Smoke mit dem natürlichen Driver: Standard **22/22**, leere Erstantwort plus verzögerte Recovery-Speicherung final **24/24**, jeweils fünf Extraktionen und keine PageErrors. Die Speicherprobe scheiterte vor der Wartebarriere mit „busy before sending“. Erster Lauf mit Barriere **23/24** wegen eines ST-`AbortReason`-PageErrors; unverändert wiederholt **24/24**. Keine zusätzliche Produktkorrektur dafür. Isolierter echter ST-Runner-Selbsttest mit Stub **51/51** über fünf Läufe, einschließlich genau eines Host-Regenerate bei dauerhaft leerer Antwort, Export-/Profilschutz und Level-Guide-Limit. Kein natürlicher GLM-/Windows-Abnahmenachweis. Spieler-Systemprompt ohne Persona: **7.639 → 7.603 Zeichen**, kein wachsendes Bedienhandbuch.

Der nächste natürliche Batch prüft die Wirkung auf Formatquote, Erkundungsprofil und tatsächliches Gameplay; Mocktests belegen diese Wirkung nicht. Alten und neuen Batch anhand des gespeicherten **Git-Commits** unterscheiden: Beide verwenden weiterhin Engine-Build `.101`.
