# 07 · Fortsetzung: Abschlusskorrekturen, Extractor-Vergleich, Langzeiterinnerung, Usertest

Fortsetzung auf demselben Experimentbranch `experiment/context-model-architecture` nach den Entscheidungen
E-1 (Rollenmodelle als Experteneinstellung), E-2 (Streaming) und E-4 (Kontext-Doppelungen) – übernommen –,
E-3 (Narrator `high`) – verworfen –, E-5 (Lore-Reihenfolge) – zurückgestellt.

Keine Produktintegration, keine Kanonänderung, keine persönliche Produktfreigabe. Keine Aufrufe über Featherless.

## 1. Stand und Basis

| Commit | Inhalt |
|---|---|
| `33f90869` | .300 bis Teil 4 (`8a840f39`) zusammengeführt |
| `86fe5d6d` | F1: Abschlusskorrekturen nach dem GPT-Gegenreview (Rollenmodelle, Narrator-Vertrag, Budget-Guard) |
| `a778f6a7` | F2/F4: Wegbefehle nicht mehr als „Erinnerung“ an den Erzähler |
| `337d8178` | F5: Narrator-Presets mit Streaming (E-2) |
| `c1a49aee` | .300-Abschlusskorrektur bis `0d86a074` zusammengeführt (finaler Produktstand .300) |

Der Branch enthält damit den vollständigen Produktstand .300 und darüber nur die Änderungen dieses Experiments
(`index.js`, `src/context.js`, `src/v4/role_models.js`, die drei Narrator-Presets, die Werkzeuge unter
`tools/cma/` und drei eigene Testdateien). Der situative Vertrag (`src/v4/contract_modules.js`) ist entfernt.

## 2. F1 · Abschlusskorrekturen nach dem Gegenreview

| Prüfpunkt | Umsetzung | Absicherung |
|---|---|---|
| Reasoning je Rolle passend zum Modell | Auswahl nur aus den Werten der Modellfamilie: **GLM-5.x nur `low`**, GLM-4.7 kein Wert (die Vorlage liest keinen), gpt-oss `low`/`medium`/`high`, unbekannte Modelle kein Wert. `high` für GLM-5 ist entfernt (E-3). Ein GLM-5-Aufruf ohne `low` – weder aus der Rolle noch aus der Verbindung – wird gesperrt, nicht gesendet. | `cma_role_models`: Familien, GLM-5-Pflicht `low`, Modellwechsel verwirft unpassendes Reasoning |
| Keine stillen Modell- oder Providerwechsel | Rollenprüfung **vor** dem Zug (`roleGate` im Interceptor): eine Angabe, die nicht passt, sperrt den ganzen Zug mit Meldung, bevor etwas gesendet wird. Strukturierte Aufrufe laufen über `roleLlm` (lehnt mit `ROLE_MODEL` ab). Der Erzähleraufruf wird bei einem Fehler im Fetch-Hook mit einer 400-Antwort beendet; **es verlässt nichts den Browser** (vorher wurde eine leere Anfrage geschickt). Antwortet der Anbieter mit einem anderen Modell, zeigt Avereth eine Warnung und hält es in der Statuszeile fest. | Host-Verdrahtung statisch geprüft; `sameModel` toleriert nur Besitzerpräfix und Datumsendung |
| Nicht unterstützte Verbindungen | Rollenangaben nur mit Chat Completion, Quelle „Custom (OpenAI-compatible)“, Include Body als einfaches YAML ohne doppelte Schlüssel (ST verwirft sonst still **alle** Angaben, auch `reasoning_effort`). Alles andere: eindeutige Sperre mit Text. Ohne Rollenangaben bleibt jede Verbindung wie bisher. | `connectionProblem`, `connectionNotes` |
| Freie Zusatzparameter | Nur sieben Sampling-Werte mit Bereich: `temperature` 0–2, `top_p` 0–1, `top_k` 0–200 (ganzzahlig), `min_p` 0–1, `repetition_penalty` 0,8–2, `presence_penalty`/`frequency_penalty` −2–2. Alles andere (URL, Header, `model`, `stream`, `reasoning*`, Objekte) wird abgelehnt. Es ändern sich nur `model` und `custom_include_body`; Schlüssel werden an Ort und Stelle ersetzt. | Tests mit erlaubten und verbotenen Angaben |
| Verworfener situativer Narrator-Vertrag | Modul, Einstellung und Auswahl entfernt. | Test: keine Spur mehr in `index.js` |
| Budget-Guard bei unbekanntem Preis, unklarer Abrechnung | Preisobergrenze aus Prompt, Cache-Lesen/-Schreiben, Completion, internem Reasoning, Anfragepreis und zeitabhängigen Overrides (jeweils das Maximum). Ein unbekannter Preisbestandteil ungleich 0 oder ein Endpunktstatus ≠ 0 stoppt. Eine gemeldete Abrechnung gilt nur mit Generation-ID und bleibt vorläufig, bis `/generation` sie bestätigt; eine unklare Abrechnung (Zeitüberschreitung, verlorene Antwort) zählt mit der **ganzen Reservierung**. Nur eine Ablehnung vor jeder Generierung (400/401/402/403/404/413/422/429 ohne Generation-ID) zählt 0. | `cma_guard` (13 Tests); Altledger neu gelesen: 0,51104582 USD bestätigt, 0 vorläufig |

Wichtig für Featherless: Die Rollenangaben sind eine **Experteneinstellung**. Leer bedeutet: SillyTavern-Modell und
Include Body Parameters bleiben exakt unverändert (Referenz). Der API-Schlüssel bleibt in SillyTavern; Avereth
liest, speichert und sendet ihn nicht selbst.

## 3. F2 · Deterministische Kontextbereinigungen (E-4)

Die fünf Kandidaten aus 02 §7 wurden auf .300 an 91 echten Narrator-Blöcken (vier Kampagnen) nachgemessen:

| Kandidat | Befund auf .300 | Entscheidung |
|---|---|---|
| 1 `OUTPUT`-Abschnitt gegen Preset | 678 Zeichen in jedem Zug; nur ≈ 150 Zeichen überschneiden sich mit der Schlussanweisung des Presets. Der Rest sind Schutzregeln (Bedrohungen, Engine-Zeilen, ganzes Gold). | **keine Änderung** – kürzen hieße Schutzregeln kürzen |
| 2 `RELEVANT` zitiert den Verlauf | nur ≈ 3 % echte Zitate, und diese sind gebuchte Fakten/Fäden mit Behauptungsrahmen („their claim“). Die eigentliche Lücke lag woanders: **Wegbefehle als Episoden** (siehe F4). | Zitatfilter **nicht nötig**; Wegbefehl-Filter umgesetzt |
| 3 Personen mehrfach (AP-20) | weiterhin sichtbar | **gehört zum Korrekturstrom**, nur dokumentiert |
| 4 Populationen in Siedlungen | in 25 Stadt-Zügen ohne Reise, davon 11 ohne Auftragsbezug | **nicht übernommen**: im Gildenkontext schützend, Gewinn klein |
| 5 Extractor `GEAR MARKET` | seit .281 bereits gestuft: kompakt in 97 von 108 Extraktionen, voll nur in 11 Handelszügen | **bereits erledigt** |

## 4. F4 · Langzeiterinnerung und gezieltere Kontextübergabe

Frage: Bekommt der Erzähler ältere Erlebnisse, NPC-Beziehungen und situative Charakterinformationen, wenn sie
gebraucht werden? Geprüft an denselben 91 Narrator-Blöcken auf .300, ohne bezahlte Aufrufe.

**Befund.** Der Abruf (`retrievalItems`) ist bereits identitäts- und ortsgebunden; benannte, abwesende NPCs bekommen
ihre Karte (6 von 6 geprüften Fällen). Die eine echte Lücke: Episoden (wörtliche Spielereingaben) werden mit höchstens
drei Plätzen abgerufen, und diese Plätze belegten oft **Wegbefehle aus der Reise-/HUD-Bedienung** („I head for
Adventurers' Guild hall, Alderwatch.“). Vor der Änderung standen solche Zeilen in 47 der 85 Blöcke mit
`RELEVANT`-Abschnitt (84 Zeilen). Sie tragen keine Information, die nicht schon als Ort und Weg gebucht ist.

**Änderung (`a778f6a7`).** `wayCommandEpisode` erkennt die festen Wegsätze der Bedienung, aber nur, wenn das Ziel ein
bekannter Ort der Welt ist („I head for Mitre and Key to find Volker“ bleibt Episode). Nur in Runtime V4, nur beim
Abruf: Die Erinnerungen bleiben gespeichert, Buchung und Ereignisse sind unverändert. **Keine Schutzregel ist gekürzt.**

**Wirkung.** 63 von 91 Blöcken ändern sich, nur im Abschnitt `RELEVANT`; alle anderen Abschnitte sind identisch.
84 Wegbefehl-Zeilen fallen weg; dafür kommen 67 Zeilen mit Inhalt hinein, davon 38 Episoden mit echten Spielerworten.
Die Zeilen zur Vorgeschichte der Spielfigur (Fährlampen) steigen von 51 auf 59, die zu Meister Volker von 42 auf 51.
Ein Beispiel: Beim Kauf und Lernen der „Primer of Ward“ (ivo, Schritte 104/109) steht jetzt die frühere Suche nach
Meister Volker für Schutzunterricht im Block. Am Listenende fallen 16 rangniedrige Zeilen heraus, unter anderem drei
„tot“-Fakten früherer Gegner, zwei NPC-Aussagen des Wirts, zwei Vertragsannahmen (eine davon steht ohnehin weiter
oben im Block) und eine Episode mit Inhalt (ivo:125, verdrängt durch andere Episoden mit Inhalt). Der Abschnitt wird
insgesamt etwas kürzer (100 Zeilen heraus, 67 hinein).

**Geprüft.** Modernes Replay-Korpus, `test:current`, `test:history` und `test:replay` ohne Abweichung zum reinen
.300 (Einzelheiten in §7).

**Bewertung.** Weitere Umbauten (zusammenfassendes Gedächtnis, eigene Beziehungsseite, mehr Episodenplätze) sind
nicht belegt nötig. Die Architektur reicht für ältere Erlebnisse und NPC-Bezüge; die kleine Bereinigung schafft Platz
für die Erinnerungen, die tatsächlich etwas tragen.

## 5. F3 · Extractor-Vergleich kleinerer Modelle (gebuchte Ergebnisse)

**Frage.** Kann ein kleineres, schnelleres Modell aus dem Featherless-Chat-Abo den Extractor übernehmen? Bewertet wird
diesmal, was die Engine **tatsächlich übernimmt und bucht**, nicht nur die Ähnlichkeit zur ursprünglichen GLM-Antwort.

**Kandidaten.** Nur Modelle, die im Featherless-Katalog aktiv sind und auf OpenRouter einen festen Anbieter haben
(`daten/fortsetzung/f3_featherless_katalog.tsv`). gpt-oss-120b, DeepSeek-V4.1-Flash und Qwen4-35B-A3B waren schon in der
ersten Runde gemessen und wurden nicht wiederholt.

| Featherless-Modell | Einheiten | OpenRouter-Route | Reasoning |
|---|---|---|---|
| zai-org/GLM-5.3-Flash (Bezug) | 4 | wafer/us | `low` |
| zai-org/GLM-4.7-Flash | 2 | cloudflare | Vorlagenstandard (Denken an) **und** `none` (Denken aus) |
| openai/gpt-oss-20b | 2 | coreweave/fp4 (natives MXFP4) | `low` und `medium` |
| Qwen/Qwen3-30B-A3B-Instruct-2507 | 1 | nebius/fp8 | – (kein Denkmodell) |
| mistralai/Mistral-Small-3.2-24B-Instruct-2506 | 2 | deepinfra/fp8 | – |

**Aufbau.** 30 Extraktionssituationen aus den vier II-B-Kampagnen, geschichtet nach Kampagne und gebuchten
Ereignisarten (16 ivo, 6 linn, 4 mara, 4 pilot). Jede Situation läuft mit dem **Produktpfad** `runExtraction` von
.300: ein Aufruf (`extract`, Temperatur 0,1, max. 4.000 Token), bei unbrauchbarer Antwort eine Notfall-Wiederholung,
dann `applyExtraction` mit allen Engine-Prüfungen. Zwei Wiederholungen je Route und Situation (360 Läufe), GLM-4.7 im
Vorlagenstandard eine (30 Läufe). Referenz ist die ursprüngliche Live-Antwort von GLM-5.3-Flash, auf .300 angewandt.

### 5.1 Mechanik: was die Engine übernimmt

| Route | übernommen (1. Aufruf / nach Notfall) | gescheitert | Aufrufe mit Abbruch an 4.000 Token | Ausgabe-Token Median (davon Reasoning) | gebuchte Ereignisse Ø (Referenz 8,6) | abgewiesene Vorschläge Ø | alles verfehlt¹ | Kosten je Lauf (OpenRouter) |
|---|---|---|---|---|---|---|---|---|
| GLM-5.3-Flash `low` | 60 / 0 | 0 | 0 | 368 (196) | 8,7 | 0,9 | 0 | 0,00057 USD |
| GLM-4.7-Flash Denken aus | 60 / 0 | 0 | 2 | 314 (0) | 9,4 | 5,5 | 3 | 0,00089 USD |
| gpt-oss-20b `low` | 58 / 2 | 0 | 0 | 114 (98) | 5,1 | 0,1 | 10 | 0,00040 USD |
| gpt-oss-20b `medium` | 33 / 12 | **15** | 39 | 3.417 (3.450) | 6,0 | 0,7 | 10 | 0,00097 USD |
| Qwen3-30B-A3B | 60 / 0 | 0 | 9 | 785 (0) | **22,3** | 6,6 | 0 | 0,00158 USD |
| Mistral-Small-3.2-24B | 58 / 2 | 0 | 17 | 756 (0) | **17,9** | 8,2 | 0 | 0,00127 USD |
| GLM-4.7-Flash Vorlagenstandard (Denken an) | 6 / 7 | **17** | 41 | 4.000 (3.744) | 5,7 | 0,6 | 7 | 0,00368 USD |

¹ Die Referenz bucht etwas, die Route bucht nichts. Kosten sind OpenRouter-Preise; im Featherless-Abo zählt nur die Zeit.

Auffällig:
- **GLM-4.7-Flash mit Denken** (so läuft es auf Featherless, wenn man nichts ändert) schreibt bis zu 4.000 Token Denken
  und bricht dann ab. In 30 Läufen kamen nur 6 im ersten Aufruf durch, 17 scheiterten ganz; der erste Aufruf denkt im Median ≈ 3.800 Token. Abschalten lässt sich das Denken nur über `chat_template_kwargs`; das gehört bewusst
  nicht zu den erlaubten Rollenparametern.
- **gpt-oss-20b `medium`** verbraucht das ganze Tokenbudget fürs Denken: ein Viertel der Läufe scheitert, der Spieler
  sähe dann „unvollständig“. `low` ist stabil, übersieht aber häufig alles (10 von 60).
- **Mistral** gerät in Wiederholungsschleifen (17 Abbrüche, z. B. dutzendfach dieselbe Faktzeile); die Engine weist
  viel ab, bucht aber trotzdem doppelt so viel wie die Referenz.
- **Qwen3** bucht fast dreimal so viel wie die Referenz.

### 5.2 Qualität: Blindbewertung der gebuchten Zustände

Für jede der 30 Situationen bekamen fünf unabhängige Claude-Bewerter (je sechs Situationen) den Zustand vor dem Zug,
die Spielereingabe, die Erzählerantwort und die **gebuchten Ereignisse** von sieben Varianten in zufälliger Reihenfolge
(Referenz und je die erste Wiederholung der sechs Routen). Was alle Varianten gleich buchten (meist der
deterministische Engine-Anteil: Reise, Zeit, Dungeon, Würfe), stand einmal getrennt darüber. Bewertet wurden
Fehlbuchungen (Schwere 1–3; 3 = schadet dem Spielzustand: Gold, Inventar, Werte, Anwesenheit, Ort, Quest, Feindschaft),
Lücken (Schwere 1–3) und eine Gesamtnote 1–5. Die Bewerter kannten die Quellen nicht.

| Quelle | Note Ø (1–5) | Note ≤ 2 | beste Variante | Fehlbuchungen (Schwere ≥ 2 / 3) | Lücken (Schwere ≥ 2 / 3) |
|---|---|---|---|---|---|
| **GLM-5.3-Flash `low`** (neu) | **4,43** | 0 | 19 | 19 (4 / 0) | 22 (2 / 0) |
| Referenz (GLM-5.3-Flash, Original) | 4,33 | 0 | 17 | 16 (6 / 0) | 19 (2 / 0) |
| gpt-oss-20b `low` | 3,17 | 10 | 5 | 9 (4 / 0) | 42 (24 / 4) |
| GLM-4.7-Flash Denken aus | 3,10 | 12 | 6 | 46 (20 / 3) | 35 (20 / 3) |
| gpt-oss-20b `medium` | 3,07 | 13 | 8 | 13 (6 / 1) | 45 (25 / 2) |
| Mistral-Small-3.2-24B | 2,97 | 10 | 3 | 65 (21 / 3) | 25 (13 / 2) |
| Qwen3-30B-A3B | 2,20 | 20 | 1 | 88 (40 / 8) | 28 (18 / 2) |

Typische schwere Fehler der kleinen Modelle (Wortlaut der Bewerter, gekürzt):
- Qwen3: ein nur erwähnter Boss (Stufe 17) steht plötzlich in der Szene; Novizen-Krähen mit Stufe 27/18 gegen eine
  Stufe-1-Figur; eine erfundene Gefahr, die in der Gildenhalle Ausdauer kostet; ein Geist in der Gildenhalle mit
  den Merkmalen eines verwundeten Mannes.
- Mistral: der bereits getötete erste Kobold wird als zweiter Kobold wiederbelebt; 2 bezahlte Goldstücke werden als
  Geschenk gebucht (69 statt 65 Gold); die Figur wird an einen nicht erwähnten Ort versetzt.
- GLM-4.7 Denken aus: doppelte Beute im Inventar; Figur zurück an den Dungeoneingang; ohne Ortswechsel stehen die
  Leute der Herberge in der Gildenhalle.
- gpt-oss-20b: vor allem Lücken – der zweite Kobold, die Wärterin an der Treppe, die Auftragskrähen fehlen.

GLM-5.3-Flash buchte in 30 Situationen keinen spielzustandsschädlichen Fehler. Die neue Wiederholung liegt auf dem
Niveau der Originalantwort; die Abweichungen zwischen beiden sind Stichprobenrauschen derselben Route.

**Nebenbefund für den Korrekturstrom (kein Teil dieses Auftrags).** Einige schwere Qwen-Fehler hat die Engine
**angenommen**, obwohl sie prüfbar wären: Kreaturenstufen weit über dem Auftragsrang (Stufe 27 bei einem
Novizenauftrag gegen eine Stufe-1-Figur) und eine nur erwähnte Gegnerfigur als anwesend. Mit GLM-5.3-Flash tritt das in
den Stichproben nicht auf. Eine Engine-Grenze (Stufe ≤ Auftragsrang + Spanne; „erwähnt“ ≠ „anwesend“) wäre eine
modellunabhängige Absicherung.

### 5.3 Geschwindigkeit

OpenRouter-Zeiten sind **keine** Featherless-Zeiten. Übertragbar ist die Ausgabelänge, denn auf Featherless kostet
jedes Ausgabetoken bei GLM-5.3-Flash ≈ 55 ms (04). GLM-5.3-Flash schreibt im Median 368 Token (davon 196 Denken). Nur
gpt-oss-20b `low` ist deutlich kürzer (114) – bei den schlechtesten Lücken. Alle anderen schreiben gleich viel oder mehr
(Qwen/Mistral ≈ 2×, gpt-oss `medium` ≈ 9×, GLM-4.7 mit Denken bis 8.000 über zwei Aufrufe). Die Pro-Token-Zeit der
kleinen Modelle auf Featherless ist nicht gemessen (kein Benchmark im Chat-Abo).

### 5.4 Ergebnis

**GLM-5.3-Flash `low` bleibt Extractor.** Kein kleineres Modell aus dem Abo bucht verlässlich genug. Die Bewerter
geben ihnen im Mittel 2,2–3,2 statt 4,4. Dazu kommen spielzustandsschädliche Buchungen (bis 8 in 30 Situationen),
Schleifen und Tokenabbrüche, die ohne Neuerzählen unvollständige Züge hinterlassen. Ein möglicher Gewinn läge nur in
der Freigabezeit nach der Erzählung. Das rechtfertigt den Qualitätsverlust nicht. Die Rollen-Einstellung bleibt für
eigene Versuche verfügbar, wird aber für den Extractor **nicht empfohlen**.

## 6. F5 · Streaming und Rollen-Einstellungen für den nächsten Featherless-Test

**Streaming (E-2).** Die drei Narrator-Presets (`Avereth Narrator`, `Avereth Narrator V4`, `… Card before Lore`) haben
jetzt `stream_openai: true` (`337d8178`). Die Engine-Seite gibt es seit den .2xx-Ständen (`narrator_stream.js`,
Sendesperre bis zur Extraktion, „Erzählung unvollständig“ bei Abbruch). Geprüft:
- Nur der Erzähleraufruf streamt. Planner, Extractor, Board, Forge und Party bleiben ohne Stream (`stream: false`
  im Codepfad).
- Eine Rollen-Einstellung für den Erzähler wirkt im Stream genauso, denn sie wird vor dem Senden in `CHAT_COMPLETION_SETTINGS_READY`
  gesetzt. Eine gesperrte Einstellung beendet die Anfrage im Fetch-Hook, bevor ein Stream beginnt.
- Die Modellprüfung der Antwort liest nur JSON-Antworten. Ein Stream wird nicht angetastet.
- Tests: `narrator_stream`, `e11_atmosphere_purity`, `planner_c2`, `narrator_ab` und `cma_*` grün.

**Erwartung (Hochrechnung aus 04, nicht gemessen):** erster Erzähltext nach ≈ 4–6 s ohne Planner, ≈ 10–12 s mit
Planner, statt ≈ 26 s. Die Freigabe zum nächsten Zug kommt weiterhin erst nach der Extraktion.

### 6.1 Leitfaden für den persönlichen Test (Test-Profil, nicht die persönlichen Spielstände)

**Einrichten**
1. Erweiterung vom Experimentbranch `experiment/context-model-architecture` (Stand `c1a49aee`, enthält .300 vollständig)
   in einem Test-Profil installieren.
2. Das Preset **Avereth Narrator V4** neu importieren (oder in den Antwort-Einstellungen „Streaming“ einschalten).
3. Verbindung wie bisher: Chat Completion, Quelle **Custom (OpenAI-compatible)**, Featherless-URL, Modell
   `zai-org/GLM-5.3-Flash`. In **Include Body Parameters** genau eine Zeile `reasoning_effort: low`, als einfaches YAML,
   ohne JSON-Klammern und ohne doppelte Schlüssel.
4. Avereth-Einstellungen → „Experiment: Kontext und Rollenmodelle“ aufklappen. Dort darf **kein** Hinweis
   „GLM-5.x ohne reasoning_effort: low“ und keine Zeile „Gesperrt“ stehen. Alle Rollenzeilen leer lassen: das ist die
   Referenz und entspricht den bisherigen Tests.

**Beobachten (normales Spiel, keine Messreihen)**
- **S-1 Streaming:** Wann erscheint das erste Wort? Läuft der Text sichtbar ein? Nach dem Ende: Buchungen und HUD wie
  bisher, Senden erst nach der Extraktion möglich, keine doppelten Buchungen.
- **S-2 Abbruch:** Einmal während des Streams „Stop“ drücken. Erwartet: Hinweis „Erzählung unvollständig – per Swipe
  oder Regenerate neu erzählen“, kein halber Zug in der Welt, ein Swipe erzählt neu.
- **S-3 Sperre ohne Senden (optional, harmlos):** Beim Extractor als Zusatzparameter `stream: true` eintragen. Erwartet:
  Der nächste Zug wird mit einer Meldung gesperrt, es geht nichts an Featherless. Danach „Referenz wiederherstellen“.
- **S-4 Rollen-Einstellung (optional):** Wer eine Rolle ausprobieren möchte: nur mit Modellen aus dem Abo, und nur
  Erzähler-Sampling (z. B. `temperature: 0.8`). Für den Extractor **kein** kleineres Modell (siehe F3). GLM-4.7-Flash
  rechnet auf Featherless mit Denken und bricht in der Extraktion am Tokenlimit ab.

**Wenn etwas auffällt:** Statuszeile und ST-Serverkonsole des betroffenen Zugs notieren. Die Statuszeile nennt aktive
Rollen-Einstellungen, Sperren und ein abweichend antwortendes Modell.

### 6.2 Featherless-Hinweise

- Alle bisherigen Featherless-Tests liefen mit `low`. Rollen-Einstellungen erzwingen für GLM-5.x jetzt `low` und
  sperren `high` und andere Werte. Ein Tokenlimit-Fehler wie bei `high` kann darüber nicht mehr entstehen.
- Ein zweites Modell für eine Rolle ist im Abo möglich, weil die Aufrufe nacheinander laufen. Ein selten genutztes
  Modell kann auf Featherless aber erst geladen werden müssen und dann spürbar länger brauchen. Der Standard bleibt ein
  Modell für alle Rollen.
- Featherless-Chat-Abo: 32K Kontext. Narrator- und Extractor-Prompts liegen darunter (Extractor ≈ 11,7K Token).

## 7. Technische Prüfung

Geprüft auf dem Endstand `c1a49aee` (Experiment + .300 bis `0d86a074`) und zum Vergleich auf dem reinen Produktstand
`0d86a074`:

| Prüfung | Experiment + .300 | reines .300 |
|---|---|---|
| `npm test` (`test:current`) | **5045 / 5045 OK** | – (Paket .300 selbst geprüft) |
| eigene Tests `cma_role_models`, `cma_guard`, `cma_context_memory` + `gpt300_review` | 41 / 41 | – |
| `test:replay` | node 426/429, Batch- und Moderne-Stufe mit bekannten Abweichungen | **identisch** (Protokoll zeilengleich nach Entfernen der Zeitangaben) |
| modernes Replay-Korpus (`tools/replay/modern.mjs`) | 298 Fälle, 40 offen (nur Prompts) | **identisch** |
| `test:history` | 27/30 (drei bekannte historische Fälle) | wie zuvor auf .300 |
| Dreiwege-Vergleich (`git merge-tree`) mit `experiment/299-living-stage` (`5f7e3048`) und `experiment/quest-architecture` (`11075d98`) | keine Textkonflikte | – |
| Gegenprobe mit dem während der Arbeit erschienenen Produktstand **.301** (`c5ba68ec`, Bühne + Atlas II/III + .300): Probezusammenführung nur in einer Wegwerf-Arbeitskopie, `npm test` | 5066 / 5085, **19 Fehlschläge** | reines .301: 5051 / 5070, **dieselben 19 Fehlschläge** |

Die drei Replay-Fehler und drei historischen Fehler bestehen unverändert auf .300 und sind nicht Teil dieses
Auftrags. Mit .301 gibt es keinen Textkonflikt (gemeinsame Datei `index.js`, automatisch zusammengeführt). Die 15
zusätzlichen Tests des Experiments bestehen dort alle. Die 19 Fehlschläge in `test:current` stammen aus .301 selbst:
Reise- und Weg-Replays, u. a. `mechnt_waytime`, `naturtest_chains`, `naturtest_travel`, `nutzertest_desk_way` und
`nutzertest_dungeon_gate`. Sie treten auf dem reinen .301 identisch auf; dessen Bericht nennt nur gezielte Tests.
**Hinweis an den .301-Strang.** Der Experimentbranch selbst bleibt auf dem geprüften .300-Stand. Keine Live-Fahrt in SillyTavern: Das Streaming ist eine bestehende Produktfunktion. Die Rollenprüfung ist
statisch und über die Funktionen getestet; der Streaming-Lauf gehört in den persönlichen Test (6.1).

## 8. Kosten

| Posten | USD |
|---|---|
| erster Bericht (670 Aufrufe) | 0,511 |
| Fortsetzung F3 (475 Aufrufe, davon 26 kostenlose Ablehnungen vor der Generierung) | 0,459 (Ledger) / 0,453 berechnet |
| **gesamt** | **0,970 nach Ledger** (0,964 tatsächlich berechnet) von 5,00 Hard Cap |
| OpenRouter-Schlüsselverbrauch vor/nach F3 | 22,041013707 → 22,493731285, Δ 0,452717578 = Summe der bestätigten F3-Abrechnungen |

Jeder Aufruf wurde vorher mit seinen Höchstkosten reserviert (Preisgrenze aus allen Preisbestandteilen, siehe F1). 447 Abrechnungen sind über `/generation` bestätigt, Anbieter jeweils geprüft. Zwei Anbieterfehler (529) ohne Generation-ID zählen nach der Guard-Regel mit ihrer ganzen Reservierung (0,0064 USD); der Schlüsselverbrauch zeigt, dass sie nicht berechnet wurden. 26 Ablehnungen vor jeder Generierung (12 × 401 beim Proxy-Pilot, 14 × 429) kosteten nichts. Keine Überschreitung einer Reservierung, kein Aufruf über Featherless, kein Schlüssel gelesen oder gespeichert. Größter Posten: GLM-4.7-Flash mit Denken (0,111 USD für 30 Läufe).

## 9. Überschneidungen mit Parallelaufträgen

| Parallelthema | Stand | Bezug |
|---|---|---|
| Korrekturpatch .300 (`experiment/211-openrouter-helper-single-runner`, `0d86a074`) | vollständig enthalten | keine Überschneidung mit den Experimentdateien; volle Tests grün |
| Produktstand .301 (`c5ba68ec`, gleicher Branch, erschien zum Ende dieser Arbeit) | nicht enthalten, Probe ohne Konflikt | keine neuen Fehlschläge durch das Experiment; die 19 Fehlschläge von .301 bestehen auch ohne es (§7) |
| Lebendige Spielbühne / Atlas III (`experiment/299-living-stage`, `5f7e3048`) | keine Textkonflikte | gemeinsame Datei nur `index.js` (3 Zeilen der Bühne). Der Atlas-III-Hinweis zu „optionalen Erzählerverträgen“ ist erledigt, denn der situative Vertrag ist entfernt. Haltminute und Ausschluss nachfolgender Schritte stehen damit unverändert im vollen Vertrag |
| Questarchitektur (`experiment/quest-architecture`, `11075d98`) | keine Textkonflikte | – |
| AP-20 Personen mehrfach im Engine-Block | offen | gehört dem Korrekturstrom (F2 Punkt 3) |
| Engine-Grenzen für Extractor-Buchungen (Kreaturenstufe vs. Auftragsrang, „erwähnt“ ≠ „anwesend“) | neu | Hinweis aus F3 an den Korrekturstrom, modellunabhängig |

Keine fremden Branches wurden verändert.

## 10. Übernahmeempfehlung

| Baustein | Empfehlung |
|---|---|
| **Streaming in den Narrator-Presets** (E-2) | **übernehmen**, nach dem persönlichen Test S-1/S-2 |
| **Wegbefehle nicht als Erinnerung an den Erzähler** (`context.js`, F4) | **übernehmen** – klein, deterministisch, nur Abruf, Replays unverändert |
| **Rollen-Einstellungen als Experteneinstellung** (E-1, mit F1-Korrekturen) | **übernehmen**, standardmäßig leer. Der Einstellungsbereich ist mit dem UI-Strang abzustimmen; Kennzeichnung „Experiment“ beibehalten |
| Hinweis „GLM-5.x ohne `low`“ in den Einstellungen | **übernehmen** (auch ohne Rollenangaben nützlich) |
| GLM-5.3-Flash `low` für alle Rollen | **beibehalten** |
| Kleineres Extractor-Modell (GLM-4.7-Flash, gpt-oss-20b, Qwen3-30B-A3B, Mistral-Small-3.2) | **nicht übernehmen** (F3) |
| Budget-Guard und OpenRouter-Runner | **als Forschungswerkzeug übernehmen** (`tools/cma/`), nicht im Spiel |
| Narrator `high` (E-3) | verworfen; Rollen-Einstellungen lassen es für GLM-5 nicht zu |
| Lore-Reihenfolge (E-5) | zurückgestellt |
| Engine-Grenzen für Extractor-Buchungen | **an den Korrekturstrom** |

Die Übernahme ist ein eigener Integrationsschritt. Nötig sind dann: Versionspflege, Abstimmung der Einstellungen mit
dem UI-Strang und eine erneute Prüfung gegen die dann aktuellen Remote-Stände. Keine automatische Produktintegration,
keine Produktfreigabe.
