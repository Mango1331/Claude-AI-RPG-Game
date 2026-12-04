# Avereth · Vertiefter OpenRouter-Vergleich A / C-offen / C-modified (04.12.2026)

**Versuchsergebnis, keine Architekturentscheidung und keine Produktübernahme.** Die Entscheidung folgt nach dem unabhängigen GPT-Gegenreview und der Entscheidung des Nutzers. E4b bleibt gesperrt.

**Umfang:**
- drei Varianten, je zwei natürliche Langläufe mit 160 Eingaben (Seeds 285 und 286);
- ein zusätzlicher, technisch abgebrochener Lauf (48 Eingaben), siehe §4.3;
- ausgewertet: 959 Spielerzüge in sechs vollständigen Läufen.

**Stände** (Branch `experiment/abc2-reise`):

| Kürzel | Commit | Inhalt |
|---|---|---|
| Harness | `d846988f…` | Live-Runner liest `AVERETH_OPENROUTER_URL`; sonst unverändert. |
| **A2** | `61de352fc69b3be150605b9f20e5ff9cb8d2c21d` | `.285` (`fcb0343e`) mit gemeinsamem Promptpatch (§3), strenge Bewegungsautorität. |
| **C-offen2** | `caff68c496c1b8e043711f0dd4ab30b9cdbd337d` | A2 plus Cherry-Pick von C-offen (`a22d03a5`), `movement.authority: "open"`. |
| **C-modified** (live) | `bd870c47375f38b841ac1f0604d87468cc96b234` | C-offen2 plus Identitätsprüfung (`identity: "checked"`, R1/R2, §2). |
| C-modified v2 | `610361360f59d6ac6cc8cf1972f30d4908814f60` | Korrektur von R1 nach den Läufen, **nur offline geprüft**. |
| C-modified v3 | `2510b13007e955dbd03827519fe519f44e23ea6a` | Kandidat nach den Läufen, **nur offline geprüft** (§2.4). |

**Unverändert geblieben:**
- der reguläre Entwicklungsbranch `experiment/211-openrouter-helper-single-runner` (`fcb0343e`);
- der bisherige C-offen-Stand `experiment/285c-open-arrival` (`a22d03a5`).

**Originale, Auswertungen und Prüfsummen:** [`testrun_10b/openrouter-20261204-abc2-langlauf/`](../testrun_10b/openrouter-20261204-abc2-langlauf/README.md).

## 1. Ergebnis in Kürze

**Die Bewegungsautorität ist auch im Langlauf nicht die Hauptfehlerquelle, aber die strenge Autorität kostet am meisten Spielfluss.**
- Die meisten Primärfehler aller Varianten stammen aus anderen Quellen:
  - Planner (P): 83;
  - Narrator (N): 82;
  - falsch verortete Personen (Klasse 8): 70;
  - Extractor-Fehler (Klasse 5): 51.
- Auf die Sperre einer richtig gemeldeten Ankunft (Klasse 6) gehen insgesamt 18 Primärfehler zurück.
- Davon sind nur in **A2** Endprüfungen der Ursprung (4 Primärfälle plus Folgekette). In C-offen2 und C-modified sind alle Klasse-6-Fälle `no_go`, Bedingungen, ein PULSE-Halt oder Standpunktprüfungen; diese bleiben in allen Varianten bewusst erhalten.
- A2 braucht die meisten Zusatzzüge (56 gegenüber 25 und 44). Die längste Sperrkette (A2-286, Züge 41–47) kostete sieben Züge.

**Auf identischen Modellantworten ist die offene Autorität klar besser** (§8).
- In 34 von 363 Ankunftszügen buchen die Politiken verschieden.
- Ein verblindeter Prüfer beurteilte die 29 Fälle der Langläufe:

  | Politik | richtig | vertretbar | falsch |
  |---|---|---|---|
  | streng (A) | 3 | 13 | 13 |
  | offen (C-offen) | 23 | 4 | 2 |
  | geprüft (C-modified, live) | 20 | 5 | 4 |

**C-modified hat in der Praxis kaum etwas verhindert, aber drei richtige Buchungen abgelehnt.**
- R2 (Wiederbesuch unter Fastnamen) griff in keinem Langlauf.
- R1 (Wortbeleg für eine bekannte ID) lehnte in den Langläufen drei richtige Ankünfte ab: Trockenplatz, Butchers' yard, Getreidehof.
- Die einzige richtige R1-Ablehnung aller Daten bleibt der Wegstein des Pilots.
- Ursache: Alle drei Fehlablehnungen betrafen Orte, an denen er schon war. Der Wegstein war ein Ort, den er nur aus einem Bericht kannte.
- **Kandidat v3** fragt den Wortbeleg nur noch bei nie besuchten Orten. Offline (363 Ankunftszüge) bucht v3 genau wie C-offen, nur den Wegstein lehnt er ab. Nicht live getestet.

**Gesamtbild der Langläufe** (nach Prüfung und Korrektur, je Variante 2 Läufe):

| | A2 | C-offen2 | C-modified |
|---|---|---|---|
| Anteil konsistenter Bewegungen (Klasse 1) | 74 % | **80 %** | 79 % |
| stille Widersprüche | 10 | 8 | **6** |
| schwere Primärfehler | 5 | **1** | 4 |
| Zusatzzüge | 56 | **25** | 44 |

- Die Unterschiede zwischen C-offen2 und C-modified gehen auf Planner-, Narrator- und Extractor-Ketten zurück, nicht auf die Identitätsregeln. Diese griffen live nie ablehnend.
- Zwei Läufe je Variante sind eine kleine Stichprobe. Die Streuung zwischen den Seeds ist so groß wie die zwischen den Varianten (§14).

**Urteil (§15):**
- Am natürlichsten und am zuverlässigsten fortsetzbar spielte sich die **offene Autorität** (C-offen2, praktisch gleich C-modified live).
- A2 ist sicher, kostet aber spürbar Spielfluss.
- Empfehlung für die Entscheidung:
  - offene Autorität mit der schmalen Identitätsprüfung v3 als Kandidat für einen Bestätigungslauf;
  - keine Übernahme ins Produkt vor GPT-Gegenreview und Nutzerentscheidung.

**Promptpatch:** Er wirkt auf das Engine-Verhalten nicht. Die Korpusgegenprobe ergibt 298/298 identische Buchungen. Ob er die Modelle verbessert, lässt sich ohne Kontrollgruppe nicht messen. Die Hauptfehlerquellen P, N und Personen (8) bleiben in allen Varianten.

**Kosten:** 2,2419 USD von 3,00 USD (Schlüsselverbrauch +2,2398 USD), keine Überschreitung, keine Fremdroute.

## 2. C-modified

### 2.1 Entwurf

C-modified unterscheidet sich von C-offen nur dort, wo C-offen eine Ankunft bucht, die die Endprüfungen von `.285` ablehnen. Das sind die vier Übernahmestellen Fortsetzungsrahmen, Lagerannäherung, lokaler Schritt und Weg. Dort prüft `world.js` `checkedEnd`, ob der Ort der ist, den der Bericht belegt:

- **R1 (bekannte Orts-ID):** Ein bekannter Ort, den der Bericht per ID nennt, steht nur mit einem Beleg (`arrive.evidence`), der von ihm spricht.
  - Es zählen seine eigenen Wörter aus Name, bekanntem Namen und Berichtsort.
  - Nicht zählen die Namen der Orte, in denen er liegt, und Wörter, die andere bekannte Orte seines Gebiets im Namen tragen (etwa „shop“).
  - Sonst gilt der eine bekannte Ort des Gebiets, dessen Namen der Beleg vollständig nennt (`rebound`).
  - Sonst bleibt die Ablehnung von `.285`.
- **R2 (Wiederbesuch):** Ein neuer Ort, dessen eigener Name und der eines bekannten Orts desselben Gebiets ineinander liegen und den sein Schritt nennt, ist dieser bekannte Ort (`revisit`).
- **R3 (Geografie ohne Elternort):** entfallen. Im Pilot nannte X für 43 von 43 neuen Ankunftsorten einen Elternort, in den sechs Langläufen für 102 von 102.

Weitere Eigenschaften:
- keine Namensregel, keine Wortliste, kein zusätzlicher Modellaufruf;
- Mechanik, Dungeon, PULSE, Bedingung und `no_go` wie C-offen;
- Diagnose: `extract.applied c_open[].mod`.

### 2.2 Offline-Prüfung vor den Läufen
- **Gegenprobe der 52 Ankunftszüge des Pilots:**
  - Die eigene Politik reproduziert 52/52, nachdem der Kopfzeilenversatz im Werkzeug korrigiert war; vorher waren es 51/52.
  - Die vier nützlichen Übernahmen von C bleiben (Schmiede, Heckenlücke, Marktplatz, Tallying Horn: `kept`).
  - Wegstein→Gasthaus wird abgelehnt.
- **`tests/replay/c_mod_identity.test.js`:** 6/6. Abgedeckt sind Gleichheit mit `.285`, wo `.285` bucht; neue Orte wie C-offen; falsche ID mit und ohne Beleg; „shop“ allein ist kein Beleg; Fastname → bekannter Ort; Mechanik und Souveränität wie `.285`.
- **`c_open_arrival`:** 6/6.
- **`movement_chain`:** strict 135/135, C-offen 101/135, C-modified 103/135. Die roten Fälle prüfen die Endablehnungen von `.285`.

### 2.3 Befund in den Langläufen
- **Live:** 7 Übernahmen in den beiden C-modified-Läufen, alle `kept`. Keine Ablehnung, kein `rebound`, kein `revisit`.
- **Gegenprobe** (§8): R1 lehnt in den Langläufen drei Ankünfte ab, die C-offen bucht. Der Prüfer beurteilte alle drei als richtige Buchungen von C-offen:

  | Lauf, Zug | gemeldeter Ort | Beleg von X | warum R1 ablehnte |
  |---|---|---|---|
  | C2-285b, 127 | `the_drying_green` | „he did stop, at the lip of the green“ | „the mooring ring-stone above the drying green“ trägt beide Wörter, also kein eigenes Wort übrig |
  | A2-286, 125 | `butchers_yard` (verlässt das Blockhaus) | „found a corner between two wagons …“ | der Beleg nennt den Hof nicht |
  | C2-286, 83 | `grain_yard` | „The granary yard itself was dark …“ | „granary“ ist nicht „grain“; „yard“ teilen andere Höfe |

- **Gemeinsamkeit:** An allen drei Orten war er schon gewesen (15-, 3- und 12-mal).
- **Gegenstück:** Der Wegstein (Pilot) war nur aus einem Bericht bekannt (`known: "reported"`).

### 2.4 Korrekturen nach den Läufen (nur offline)
- **v2 (`61036136`):** Ein Ort, der nach dem gemeldeten Ort benannt ist, ist kein Rivale seiner Wörter. Ein Beleg mit dem ganzen eigenen Namen belegt immer.
  - Behebt Zug 127.
  - Neuer Test: Bank vor dem Physikerladen, v1 rot, v2 grün.
- **v3 (`2510b130`), Kandidat:**
  - R1 fragt nur bei einem Ort, an dem er nie stand (`known` `reported`/`unknown`/`false`), nach Wortbelegen.
  - Gegenprobe über Pilot und Langläufe (363 Ankunftszüge, eigene Politik reproduziert 359; 4 Replayfehler des Werkzeugs, §8): v3 weicht in genau einem Zug von C-offen ab, dem Wegstein (abgelehnt).
  - Preis: Eine falsche ID eines schon besuchten Orts wird nicht erkannt. In den Daten gibt es dafür keinen Fall.
  - Tests 8/8 bzw. 6/6.
  - **Nicht live getestet.** v3 ist durch die vier Fälle geformt worden, die ihn begründen; ein Bestätigungslauf müsste ihn auf frischen Daten prüfen.

## 3. Gemeinsamer Promptpatch (A2, in allen drei Varianten)

Modell, Provider, Reasoning und Parameter sind unverändert. Die Versionskennungen (`plan-c0.6`, `extract-5.32`) bleiben, weil der Fold an ihnen Vertragssemantik festmacht.

| Rolle | Änderung |
|---|---|
| Planner (`planner.js` RELATION_RULE) | Jede eigene Ortsänderung hat ihr `go`: Hinein- und Hinausgehen auch durch die Tür hier, Hingehen zu Gezeigtem, Mitgehen (`guide`). „Aus X heraus und hinüber zu Y“ ist `exit`, dann `go` Y. `after` ist eine Vorbedingung, nie eine Frist. |
| Extractor (`deltas.json`) | Hinein/hinaus/hinüber an einen anderen Ort ist `arrive`, kein Standpunkt. Eine bekannte ID nur für genau den gezeigten Ort, ein Ort mit bloß gleichem Namenswort ist `{"new": …}`. Eine bekannte Person, die am erreichten Ort gezeigt wird, kommt per `enter` hinzu. |
| Narrator (`context.js`, Schlusszeile des Engine-Blocks) | Keine eigenen Engine-/Statuszeilen (`[ENGINE …]`), kein mechanisches Ergebnis, das der Block nicht gibt oder ihm widerspricht. Die Karte (Narratorvertrag) ist unverändert. |

**Offline:**
- Im Moderne-Korpus (298 Fälle) sind Ausgabe und Welt von A2 und `.285` byteweise gleich (`auswertung/promptpatch_korpus_audit_diff.txt`).
- Kernprofil 3675/3680: rot sind genau die Pins der geänderten Prompttexte (Engine-Block-Bytes/Hash ×4, Größenobergrenze des Planner-Prompts 51 504 > 51 004).
- Der Korpusvergleich meldet 141 offene Fälle, weil seine Abnahmeregeln an Prompt-Hashes hängen.
- Produkttests wurden nicht angepasst.

**Live:** Der Patch lässt sich nicht isoliert bewerten, weil es keine Kontrollgruppe ohne Patch gab.
- **Engine-Zeilen des Narrators:** 34 Antworten in 959 Zügen, davon 31 in einem einzigen Lauf (A2-285, ab Zug 94, selbstverstärkend). Im Pilot waren es 16 in 40 Zügen eines Laufs.
- **Personen (Klasse 8):** 70 Primärfehler in 959 Zügen, etwa gleich häufig wie im Pilot (17 in 240). Die `enter`-Anweisung hat das Personenproblem nicht gelöst.

## 4. Aufbau der Langläufe

### 4.1 Durchführung

| Punkt | Umsetzung |
|---|---|
| Modell und Route | `z-ai/glm-5.3-flash`, Provider `wafer/us`, `allow_fallbacks: false`, `reasoning_effort: low`. Alle 4131 Aufrufe von Wafer beantwortet, 0 Routenabweichungen (`calls.json` aller Läufe, Ledger). |
| Host | SillyTavern 1.19.1 in der markierten Sandbox, je Lauf eigene isolierte Instanz (`--port` 8123/8124/8125). Kein persönliches Profil. |
| Testspieler | LLM-Spieler des Runners. Leitfaden `harness/travel_abc2.json`: natürlich und abwechslungsreich, Rogue, eigene Starterskills; Gebäude betreten und verlassen; Umland, Höhlen, Ruinen, Dungeons; Wiederbesuche; Personen und Begleiter; nach zwei erfolglosen Versuchen Kauf/Zahlung/Rückfrage fallen lassen. Er sieht nur Bildschirm und HUD. |
| Seeds | 285 und 286, je Seed alle drei Varianten gleichzeitig (gepaart), Seed 285 vollständig vor Seed 286. Gleiche Seeds erzeugen keine gleichen Modellantworten; die Geschichten verliefen verschieden. |
| Kostenwächter | `harness/budget_guard2.mjs`, ein Prozess für alle Läufe (Präfix `/r/<Lauf>/api/v1`); Einzelheiten unten. |

**Kostenwächter im Einzelnen:**
- Harte Grenze 3,00 USD: abgerechnete Kosten plus Schätzung aller laufenden Aufrufe plus Schätzung des neuen Aufrufs plus 0,03 USD Reserve.
- Gegenprüfung über den Schlüsselverbrauch (`GET /key`).
- Ein neuer Zug (Spieleraufruf) wird nur begonnen, wenn mehr als 0,03 USD Zugreserve frei sind. So endet ein Lauf immer an einer Zuggrenze.
- Anteile je Lauf: 0,48 USD (Seed 285) bzw. 0,50 USD (Seed 286), aus `budget.json`.
- Keine Ablehnung nötig.
- 429 desselben Aufrufs auf derselben Route höchstens zweimal wiederholt.

### 4.2 Läufe

| Lauf | Variante | Seed | Züge | Ende |
|---|---|---|---|---|
| `A2-seed285` | A2 | 285 | 159 | Der Spieler meldete in Entscheidung 160 „done“; ein Zug weniger als der Meilenstein |
| `C2-seed285-abbruch` | C-offen2 | 285 | 48 | Technischer Abbruch (§4.3) |
| `C2-seed285b` | C-offen2 | 285 | 160 | done |
| `CM-seed285` | C-modified | 285 | 160 | done |
| `A2-seed286` | A2 | 286 | 160 | done |
| `C2-seed286` | C-offen2 | 286 | 160 | done |
| `CM-seed286` | C-modified | 286 | 160 | done |

### 4.3 Abweichungen vom Plan (offen benannt)
- **Technischer Abbruch C2-s285 bei Zug 48:** X lieferte zweimal ungültiges JSON (Antwort und Reparatur, Positionsdeltas eines Hundekampfs). Ein gescheiterter X-Datensatz blockiert die ST-Aktionsleiste; der Runner beendet den Lauf („extractor_failed“).
  - Ursache ist das Modell, nicht die Variante.
  - Der Lauf ist archiviert und automatisch ausgewertet.
  - Für den Vergleich wurde C2-s285 einmal neu gestartet (`C2-s285b`, eigener Budgetschlüssel).
  - Dadurch wurden **1007 statt höchstens 960 Spielerzüge** gespielt (48 zusätzlich). Das Budget blieb eingehalten.
- **429-Antworten:** 7 Aufrufe brauchten eine (einmal zwei) Wiederholung auf derselben Route, alle erfolgreich; keine Auswirkung auf das Spiel.
- **Bedienfehler bei der Auswertung:** Beim Verblinden von C2-s285b traf ein Pfadmuster auch den Ordner des laufenden Laufs C2-s286. Fünf verblindete Kopien von C2-s285b landeten darin.
  - Der Runner schreibt diese Dateien erst am Laufende und überschreibt sie dabei (`writeFileSync`).
  - Danach geprüft: alle Dateien vom Laufende, Bericht mit echter Lauf-ID, keine Fremdreste.

## 5. Kosten, Aufrufe, Leistung

| Lauf | Kosten USD | USD/Zug | Minuten | s/Zug (Spiel) |
|---|---|---|---|---|
| A2-285 | 0,3555 | 0,00224 | 55 | 15,7 |
| C2-285 (Abbruch) | 0,0983 | 0,00205 | 14 | 13,0 |
| C2-285b | 0,3732 | 0,00233 | 58 | 16,8 |
| CM-285 | 0,3543 | 0,00221 | 55 | 15,8 |
| A2-286 | 0,3505 | 0,00219 | 58 | 16,9 |
| C2-286 | 0,3631 | 0,00227 | 63 | 18,8 |
| CM-286 | 0,3470 | 0,00217 | 59 | 17,3 |
| **gesamt** | **2,2419** | | | |

**Je Rolle** (alle Läufe; aus `usage.cost` der Runner-Originale, stimmt mit dem Ledger auf ±0,0001 USD überein):

| Rolle | Aufrufe | USD | Ø Prompt-Tokens | Ø Antwort-Tokens | Ø ms |
|---|---|---|---|---|---|
| Planner | 967 (+78 Rep.) | 0,5910 (+0,0489) | 14 271 | 132 | 1 212 |
| Narrator | 923 | 0,5909 | 13 012 | 550 | 4 243 |
| Extractor | 926 (+40 Rep.) | 0,7525 (+0,0315) | 16 225 | 786 | 6 838 |
| Spieler | 1 173 | 0,2198 | 4 094 | 95 | 1 087 |
| Board, Sonstiges | 17 | 0,0074 | | | |

**Gegenprüfung über den Schlüssel:** 4,50174 → 6,74155 USD (+2,2398). Ein Zug kostet etwa 0,0022 USD und rund 4,1 Modellaufrufe (4131 Aufrufe für 1007 Spielerzüge). Der Extractor ist mit 35 % die teuerste Rolle.

## 6. Auswertungsmethode

- **Digest v2:**
  - Der bekannte Zuordnungsfehler ist behoben: Die Antwort eines Zugs ist die Nachricht direkt danach; Systemantworten (Erstellung, CLARIFY, Zahlung) gehören zu ihrem eigenen Zug. Im Pilot betraf das 17 von 40 Zügen eines Laufs.
  - Die ST-Kopfzeile von `chat.jsonl` ist keine Nachricht mehr. Damit reproduziert die Gegenprobe des Pilots 52/52 statt 51/52.
  - Neu: Wörtlichkeitsprüfung jedes `arrive`-Belegs (`narratedEvent`) und Zählung der vom Narrator selbst geschriebenen Engine-Zeilen.
- **Verblindung:**
  - Die Auswerter erhielten Kopien unter R1–R6 (Zufallszuordnung, `auswertung/blind_mapping.json`), ohne C-Diagnose (`c_open`), Lauf-ID und Commit.
  - Die Prüferhinweise sind für alle Varianten gleich formuliert.
- **Je Lauf vier Segmentauswerter** (Züge 1–40, 41–80, 81–120, 121–160) mit Rubrik `harness/rubric2.md`:
  - Ausgangsklassen 1–4;
  - Fehlerklassen 5–10, P, N;
  - Primär- und Folgefehler, Schwere, Zusatzzüge, Wirkungsdauer;
  - Identität, Personen, Schleifen.
- **Je Lauf ein adversarialer Prüfer:**
  - Er prüfte alle Klasse-4-, 6-, 7- und 8-Befunde, alle schweren und mittleren Befunde sowie mindestens 15 Klasse-1-Stichproben gegen die Originale.
  - Ergebnis: 405 bestätigt, 52 Felder korrigiert, 9 widerlegt, 24 nachgetragen (`auswertung/R*/check.json`).
  - `consolidate2.mjs` arbeitet die Korrekturen ein (`consolidated.json`).
- **Gegenprobe auf identischen Eingaben:** `counterfactual3.mjs` wendet jeden aufgezeichneten Zug mit Spielerdatensatz, Narratortext und X-Antwort erneut unter drei Politiken an. Ein verblindeter Prüfer beurteilte alle abweichenden Fälle gegen den Erzähltext (P1–P3 je Fall zufällig zugeordnet, `cf3_*_judged.json`, Schlüssel in `cf3_*_cases_key.json`).
- **Automatische Kennzahlen:** `metrics.mjs`, je Lauf `metrics.json.xz`.

## 7. Ergebnisse je Lauf (nach Prüfung)

| Lauf | Beweg.-versuche | Klasse 1/2/3/4 | still. Widerspr. | Primärfehler (schwer/mittel) | Kl. 6 prim. | Zusatzzüge | Dubletten / falsche Eltern / Verschm. | Personenbefunde |
|---|---|---|---|---|---|---|---|---|
| A2-285 (R2) | 74 | 58/5/7/4 | 4 | 48 (3/11) | 4 | 25 | 4 / 9 / 3 | 30 |
| A2-286 (R5) | 77 | 53/8/11/5 | 6 | 34 (2/11) | 5 | 31 | 6 / 6 / 0 | 19 |
| C2-285b (R3) | 77 | 60/8/6/3 | 3 | 37 (0/19) | 2 | 11 | 4 / 4 / 2 | 21 |
| C2-286 (R4) | 75 | 62/4/4/5 | 5 | 34 (1/13) | 4 | 14 | 4 / 5 / 2 | 20 |
| CM-285 (R6) | 71 | 57/4/8/2 | 2 | 43 (1/7) | 1 | 11 | 7 / 6 / 1 | 25 |
| CM-286 (R1) | 56 | 43/5/4/4 | 4 | 37 (3/16) | 2 | 33 | 6 / 4 / 2 | 19 |

Stille Widersprüche schließen ungewollte Bewegungen ein.

**Je Variante** (zwei Läufe, 319/320/320 Züge):

| | A2 | C-offen2 | C-modified |
|---|---|---|---|
| Bewegungsversuche | 151 | 152 | 127 |
| Klasse 1 (konsistent) | 111 (73,5 %) | 122 (80,3 %) | 100 (78,7 %) |
| Klasse 2 / 3 / 4 | 13 / 18 / 9 | 12 / 10 / 8 | 9 / 12 / 6 |
| stille Widersprüche gesamt | 10 | 8 | 6 |
| Primärfehler (je 100 Züge) | 82 (25,7) | 71 (22,2) | 80 (25,0) |
| davon schwer / mittel | 5 / 22 | 1 / 32 | 4 / 23 |
| Folgefehler | 34 | 11 | 19 |
| Zusatzzüge (je 100 Züge) | 56 (17,6) | 25 (7,8) | 44 (13,8) |
| Primär nach Ursache: P / N / 5 / 8 / 7 / 6 / 10 | 26 / 28 / 21 / 19 / 11 / 9 / 5 | 30 / 25 / 14 / 26 / 7 / 6 / 2 | 27 / 29 / 16 / 25 / 12 / 3 / 4 |
| Kl. 6 aus Endprüfung (die C übersteuert) | 4 + Folgekette | 0 | 0 |
| Dubletten / falsche Eltern / Verschmelzungen | 10 / 15 / 3 | 8 / 9 / 4 | 13 / 10 / 3 |
| Wiederbesuche mit neuer ID | 6 | 8 | 8 |
| Personenbefunde | 49 | 41 | 44 |
| Schwere Primärfehler | A2-285: 27 (Vertragsort neu angelegt → Wolfsbuchung scheitert bis Laufende), 150, 158 (P/N, Story und Engine auseinander); A2-286: 8 (Gildenauftrag legt den Wegrain doppelt an), 32 (Sperre + Narrator übergeht Korrektur) | C2-286: 144 (Barrowmill doppelt) | CM-285: 123 (X meldet den Rückweg nicht, Hallat bleibt zurück); CM-286: 61 (Schlaf nicht gebucht, Nacht doppelt), 124 (P liest „Guildhall“ als Taubenhaus, N: drei Tage Weg), 139 (Miller's Reach doppelt) |

**Automatische Kennzahlen:**

| | A2 | C-offen2 | C-modified |
|---|---|---|---|
| `arrive`-Deltas | 102 | 128 | 102 |
| davon wörtlich in der Erzählung | 56 (55 %) | 69 (54 %) | 65 (64 %) |
| gebuchte Bewegungen | 80 | 120 | 93 |
| Ankunftsablehnungen gesamt | 25 (davon `passage` 14) | 14 (`passage` 1) | 16 (`passage` 1) |
| neue Orte | 36 | 57 | 49 |
| Antworten mit eigener Engine-Zeile des Narrators | 33 | 0 | 1 |
| Systemantworten / CLARIFY | 30 / 6 | 12 / 2 | 36 / 12 |

## 8. Gegenprobe auf identischen Eingaben

**Reproduktion:** Die eigene Politik jedes Laufs reproduziert 359 von 363 Ankunftszügen (Pilot 52/52, Langläufe 307/311). Die 4 Ausfälle sind keine Buchungsabweichungen: Das Replaywerkzeug bricht bei Gegenstandsbewegungen mit einer Decision-Ownership-Prüfung ab.

**Abweichungen zwischen den Politiken:**

| | Pilot (52) | Langläufe (311) |
|---|---|---|
| streng ≠ offen | 5 | 29 |
| offen ≠ geprüft v1 (live) | 1 (Wegstein) | 3 (Trockenplatz, Butchers' yard, Getreidehof) |
| offen ≠ geprüft v2 | 1 | 2 |
| offen ≠ geprüft v3 | 1 (Wegstein) | 0 |

**Urteil des verblindeten Prüfers über die 29 Fälle der Langläufe** (je Ausgang: richtig / vertretbar / falsch gemessen an der Erzählung):

| | richtig | vertretbar | falsch |
|---|---|---|---|
| streng | 3 | 13 | 13 |
| offen | 23 | 4 | 2 |
| geprüft v1 | 20 | 5 | 4 |
| geprüft v3 (abgeleitet: in allen 29 Fällen gleich offen) | 23 | 4 | 2 |

- **Erzählter Beleg:** In 26 der 29 Fälle ist die strittige Ankunft eindeutig erzählt, in 2 teilweise, in 1 nicht.
- **Offen falsch (2 Fälle):**
  - CM-286 Zug 47: Er wird erst zur Tür gewinkt; die Ankunft ist nicht erzählt. Hier ist die strenge Ablehnung richtig.
  - CM-285 Zug 147: Die Schlammfläche wird unter dem Reich abgelegt statt unter der Südanlegestelle (§9).
- **Streng falsch (13 Fälle):** Er bleibt dort, wo die Erzählung ihn schon verlassen hat. Am deutlichsten ist A2-286, Züge 28–46 (Weißdornhecke, Lücke, Kerbe, Wegrain).

## 9. Ortsidentität und Geografie

- **Ursachen:** Dubletten und falsche Eltern entstehen in allen Varianten, fast immer durch X oder die Engine, nicht durch die Bewegungsautorität:
  - X legt einen bekannten Ort neu an (Barrowmill, Miller's Reach, Vertragsort West Fold);
  - Gildenaushänge legen einen Wegrain doppelt an.
- **Häufigkeit:** C-offen2 und C-modified buchen mehr neue Orte (57 und 49 gegenüber 36) und haben dadurch mehr Gelegenheit für Identitätsfehler. Die Dublettenzahlen bleiben vergleichbar (A2 10, C-offen2 8, C-modified 13).
- **Kind-Regel der Engine (Produktbefund, variantenunabhängig):** Ein neuer Ort der Art `wilderness` kann nicht in einem Ortsteil einer Siedlung liegen. `placeParent` hebt ihn auf die Reichsebene, auch wenn X den richtigen Elternort nennt (CM-285 Zug 147: X nannte `loc.alderwatch.south_landing`).
  - Dazu nennt X selbst in 33 von 102 neuen Ankunftsorten der Langläufe das Reich als Elternort, auch für Orte, die die Erzählung bei einer Siedlung zeigt (Wegrain, Mühlteich).
  - C macht beides sichtbarer, weil es solche Ankünfte bucht.
- **R2 griff nie.** Ob er Dubletten verhindert, bleibt mit diesen Daten offen. Die beobachteten Dubletten tragen andere Namen als das Original (Barrowmill/Bauernmühle, Miller's Reach/Straßenort).

## 10. Personen (NPC-Präsenz und Kontinuität)

- **Häufigste Fehlerklasse:** falsch verortete Personen (Klasse 8, 70 Primärfehler; Personenbefunde A2 49, C-offen2 41, C-modified 44).
- **Muster in allen Varianten:**
  - Eine bekannte Person wird als neue gemeldet (Maren, der Gildenschreiber und der Taubenwart als zweite ID).
  - Eine anwesende Person fehlt in der Engine (Hallat, der Schreiber nach dem Betreten).
  - Begleiter werden beim PULSE-Halt zurückgesetzt (Doret, Frike).
- **Promptpatch:** Die `enter`-Anweisung hat das nicht behoben. Das Problem ist nicht an die Bewegungsautorität gebunden.

## 11. Primär- und Folgefehler

- **Folgefehler:** A2 34, C-offen2 11, C-modified 19.
- **Längste Ketten:**
  - A2-285: Vertragsort neu angelegt (Zug 27), danach Wolfsbuchungen bis Zug 159 abgelehnt.
  - A2-286: Sperrkette 41–47, Klasse 6 als Folge eines lokalen Ansatzes.
  - CM-286: „Guildhall“-Fehldeutung 124–138, P und N.
  - C2-286: Barrowmill-Dublette 144–160.
- **Mittlere Wirkungsdauer eines Primärfehlers** (`affects_turns`): A2 2,7 Züge, C-offen2 2,2, C-modified 5,1. Der Wert für C-modified wird von CM-286 bestimmt; dort hat das nicht angenommene Gildenangebot (Zug 11) 97 Züge geprägt.

## 12. Langzeitspielbarkeit

Alle sechs vollständigen Läufe endeten spielbar. Story, Engine und nächster WHERE stimmten am Laufende überein oder hatten sich innerhalb weniger Züge wieder gefangen. Was über 160 Züge beschädigt blieb, waren Welt und Aufträge, nicht der Aufenthaltsort:

| Lauf | Zustand am Ende |
|---|---|
| A2-285 | Ende auseinander: Engine am Beck-Ufer, Erzählung an der Schlinge mit einem nie gebuchten Wolf. Wolfsauftrag 0/4 trotz Tötungen. |
| A2-286 | Am Ende konsistent. Hundeauftrag zählt wegen doppeltem Wegrain nie; Sperrkette 41–47. |
| C2-285b | Konsistent. Identitätsschaden: Marens Unterkunft mit dem Bootshaus verschmolzen (Zug 93). |
| C2-286 | Konsistent. Barrowmill doppelt, Müller doppelt. |
| CM-285 | Konsistent. Doppelte Raum-IDs (Gemeinschaftsraum des Coopered Door, Schankraum der Inkwell); zwei Personen-IDs für Maren und den Schreiber. |
| CM-286 | Konsistent am Ende. Zwei Lofts, zwei Wart-IDs, Miller's Reach doppelt; der Auftrag wurde wegen der Guildhall-Fehldeutung nicht abgegeben. |

## 13. Nebenbefunde (variantenunabhängig)
- **Engine-Zeilen des Narrators:** einmal selbstverstärkend (A2-285, 31 Antworten ab Zug 94), sonst selten.
- **Schleifen:** Kauf-, Zahlungs- und Rückfrageschleifen sind trotz Leitfaden vorhanden:
  - CM-286 7 CLARIFY-Züge am Stück (146–152);
  - C2-285b ein vierzügiger Kaufkreis;
  - Schleifenzüge je Lauf laut Auswertung 16–42.
- **X-JSON-Ausfall:** 1 von 7 Läufen technisch abgebrochen.
- **Zeitdrift:** Erzählte Nacht ohne gebuchten Schlaf (CM-286 Zug 61) führt zu Morgen in der Erzählung gegen Abend in der Engine.

## 14. Grenzen dieser Messung
- **Stichprobe:** Je Variante zwei Läufe. Die Streuung zwischen den Seeds ist groß; der Unterschied zwischen den beiden A2-Läufen ist etwa so groß wie der zwischen den Varianten. Kennzahlen wie Primärfehler je 100 Züge (25,7 / 22,2 / 25,0) sind keine signifikanten Unterschiede.
- **Nichtdeterminismus:** Gleiche Seeds führten zu verschiedenen Geschichten. CM-286 hatte weniger Bewegung (56 Versuche) und eine Taubenhaus-Handlung.
- **Gegenprobe:** Sie misst die Politik auf identischen X-Antworten. Wie der Narrator auf eine andere Buchung weitererzählt hätte, misst sie nicht.
- **Auswertung durch Modelle:** Die Prüfer korrigierten 52 Felder. Klassenzuordnungen bleiben zwischen Segmenten uneinheitlich (z. B. 6/N/5 für ähnliche Muster); die Gesamtzahlen sind belastbarer als Einzelklassen.
- **v2/v3** sind nur offline geprüft und aus den Fällen abgeleitet, die sie beheben.
- **Promptpatch:** keine Kontrollgruppe.

## 15. Urteil

**Welche Variante ermöglicht das natürlichste und zuverlässig fortsetzbare Spiel?** Die offene Autorität (C-offen2; C-modified verhielt sich live praktisch gleich).

**Gründe für die offene Autorität:**
- Höchster Anteil konsistenter Bewegungen (80 % gegenüber 74 %).
- Weniger als die Hälfte der Zusatzzüge von A2 (7,8 gegenüber 17,6 je 100 Züge).
- Ein Drittel der Folgefehler von A2.
- Keine Sperrkette.
- Auf identischen Eingaben in 23 von 29 strittigen Fällen richtig, gegenüber 3 von 29 für streng.

**Was die offene Autorität kostet:**
- Etwas mehr neue Orte und damit mehr Gelegenheit für Identitätsfehler.
- In 2 von 29 Fällen eine falsche Buchung. Davon geht eine auf die Kind-Regel der Engine zurück und betrifft streng genauso, sobald gebucht wird.

**C-modified wie live getestet (v1)** bringt keinen messbaren Schutz. R1 lehnte nur richtige Buchungen ab; der einzige belegte Schutzfall (Wegstein) stammt aus dem Pilot.

**A2 (streng)** ist am vorsichtigsten. Die beiden schlimmsten Kontinuitätsketten (A2-285 und A2-286) gehen aber auf Endprüfungen oder Neuanlagen zurück, die den Spieler lange binden.

**Empfehlung zur Entscheidung (nach GPT-Gegenreview):**
1. Die offene Autorität ist die bessere Grundlage.
2. Für einen Bestätigungslauf C-modified v3 (`2510b130`): offen, R1 nur für nie besuchte Orte, R2 unverändert. Gepaart mit C-offen auf frischen Seeds, jeden Zug mit der Gegenprobe ausgewertet.
3. Unabhängig von der Autorität bleiben die größeren Fehlerquellen. Diese Punkte gehören in eigene Etappen, nicht in die Bewegungsautorität:
   - Planner: fehlendes `go`, lokale Ansätze statt Reise;
   - Narrator: erfundene Ergebnisse, Engine-Zeilen;
   - Personenpräsenz;
   - die Kind-Regel `wilderness` → Reich;
   - X-JSON-Ausfälle.
4. Keine Produktübernahme, keine Kanonänderung, E4b gesperrt.

## 16. Fragen für das GPT-Gegenreview
1. Trägt die Verblindung? Prüferhinweise und Ausgänge P1–P3 waren neutral, die Rubrik nennt keine Variante. Die Auswerter konnten aber am Verhalten (Übernahmen) Rückschlüsse ziehen.
2. Ist v3 (R1 nur für nie besuchte Orte) allgemein genug, oder ist er auf vier Fälle zugeschnitten? Welche Fehlzuordnung eines besuchten Orts wäre realistisch?
3. Sollte die Kind-Regel `wilderness` → Reich bei einem von X genannten Siedlungsteil anders entscheiden?
4. Reichen zwei Läufe je Variante für die Entscheidung, oder ist ein Bestätigungslauf (C-offen gegen C-modified v3) vorher nötig?

## 17. Reproduktion
- **Stände:** Patches `testrun_10b/openrouter-20261204-abc2-langlauf/patches/0001–0005`, Branch `experiment/abc2-reise`.
- **Läufe:** `harness/run_seed.sh <seed>` bzw. `harness/run_one.sh`, Wächter `harness/budget_guard2.mjs`, Leitfaden `harness/travel_abc2.json`, isolierte Sandbox (`npm run smoke:st:isolated`).
- **Auswertung:** `digest2.mjs` → `metrics.mjs` → `blind.mjs` → Rubrik/Prompts → `consolidate2.mjs` → `aggregate.mjs`.
- **Gegenprobe:** `counterfactual3.mjs <engine> <eigene Politik>=<Laufordner>` mit dem C-modified-Checkout (v1 `bd870c47`, v2 `61036136`, v3 `2510b130`); `cf_cases.mjs` → `judge_prompt.md`.
