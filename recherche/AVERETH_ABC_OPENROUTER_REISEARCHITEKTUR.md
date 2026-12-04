# Avereth · A/B/C-OpenRouter-Vergleich der Reisearchitektur (04.12.2026)

**Pilotergebnis, keine Architekturentscheidung.** Je Variante zwei natürliche Kampagnen mit je 40 Eingaben. Das ergibt 30–39 tatsächliche Bewegungsversuche je Variante. Aussagen über Raten sind wegen der kleinen Stichprobe nur Tendenzen.

**Verwendete Stände:**
- A `.285` = `fcb0343e`, unverändert;
- B `.284` = `0fe1ba53`, unverändert;
- C = `a22d03a5` auf dem separaten Branch `experiment/285c-open-arrival`.

**Unverändert geblieben:** Produktbranch `experiment/211-openrouter-helper-single-runner` (weiter `fcb0343e`). E4b bleibt gesperrt.

**Originale und Prüfsummen:** [`testrun_10b/openrouter-20261204-abc-reisearchitektur/`](../testrun_10b/openrouter-20261204-abc-reisearchitektur/README.md).

## 1. Ergebnis in Kürze

- **Die Bewegungsautorität ist selten die Ursache, aber ihre Fehler wiegen schwer.**
  - Von 37 Primärfehlern aller sechs Läufe gehen 6 auf eine Bewegungssperre zurück (Klasse 6).
  - Planner (P, 10), Extractor (Klasse 5, 8) und falsch zugeordnete Personen (Klasse 8, 17) sind häufiger. Mehrfachnennung ist möglich.
  - Die schlimmste Kontinuitätskette in A entstand aber durch eine Sperre: fünf Züge lang erzählte der Narrator Alaric in der Schmiede, die Engine lehnte jedes Mal ab.
- **C greift im natürlichen Spiel selten.** In 39 Bewegungsversuchen setzte C die Sperre nur 3-mal außer Kraft, und jedes Mal stimmte die Buchung mit der Erzählung überein.
- **Gegenprobe auf identischen Eingaben (52 Züge mit Ankunft, aus A- und C-Läufen):** Die Politik ändert das Ergebnis in 5 Zügen.
  - 4 davon korrigiert C: korrekt gemeldete Ankünfte, die `.285` ablehnt. Darunter ist der Start der Schmiede-Kette.
  - 1 davon verschlechtert C: Es hätte eine falsche Orts-ID gebucht. X ordnete einen Wegstein der Gaststätte „The Milestone“ zu.
  - Alle 4 nützlichen Fälle gehören zu einer einzigen Ablehnungsklasse (`identity`: neuer Ort eines lokalen Schritts), der schädliche Fall zu einer anderen.
- **`.285` gegenüber `.284`:** weniger Orts- und Dungeonfehler (0 statt 2 Dubletten, keine Umgehung eines Dungeonzugangs). Dafür fehlt der Zugabschluss in B, und A hat eine eigene Sperrkette mit 4 Zusatzzügen. Insgesamt ist das kein klarer Sieger, mit leichtem Vorteil für `.285` bei Ortsidentität und Dungeon.
- **Empfehlung:**
  - Kein dauerhafter Wechsel zu C.
  - Für den größeren Test A und C gepaart mit gleichen Seeds fahren, jeden Zug zusätzlich mit der Gegenprobe auswerten.
  - Gezielt prüfen, ob eine schmale Lockerung nur der Klasse `identity` lokaler Schritte den Nutzen von C ohne dessen Identitätsrisiko bringt (§11).

## 2. Aufbau

| Punkt | Umsetzung |
|---|---|
| Modell | `z-ai/glm-5.3-flash` über `https://openrouter.ai/api/v1`, Provider `wafer/us`, `allow_fallbacks: false`, `reasoning_effort: low` (unveränderte Werte aus `tools/st_live/live/openrouter.mjs`) |
| Nachweis der Route | In allen 656 archivierten Spielaufrufen (Planner, Narrator, Extractor, Reparaturen) gilt: Modell, Provider-Reihenfolge, Fallback aus, Reasoning niedrig (`calls.json`, 0 Abweichungen). Spieleraufrufe: nur `z-ai/glm-5.3-flash`. Alle Antworten kamen laut Guard von Wafer. Kein Rückfall auf Featherless oder ein anderes Modell |
| Host | SillyTavern 1.19.1 in der markierten Sandbox (`npm run smoke:st:isolated`: `campaign_current` 70/70 vor den Läufen). Kein persönliches Profil |
| Runner | bestehender `run_live.mjs --openrouter`, gestartet im Checkout der jeweiligen Variante. Einzige Änderung, nicht committet und in allen drei Checkouts gleich: `OPENROUTER_URL` aus `AVERETH_OPENROUTER_URL`, damit der Kostenwächter davorstehen kann (`harness/runner_overlay.diff`). Engine-Dateien sind byteweise die Originalcommits (`run.json`: nur diese Datei „dirty“) |
| Kostenbegrenzung | `harness/budget_guard.mjs`, ein lokaler Durchreicher vor OpenRouter. Er lehnt jeden Aufruf ab (HTTP 402, nichts weitergeleitet), sobald eine dieser Grenzen erreicht ist: die Summe der von OpenRouter je Antwort gemeldeten Kosten (`usage.cost`) plus 0,02 USD Reserve erreicht 2,00 USD; der Anteil der Variante erreicht 0,60 USD; oder der autoritative Schlüsselverbrauch (`GET /api/v1/key`) ist seit Versuchsbeginn um 2,00 USD gestiegen. Er lehnt auch jede andere Route ab (Modell, Provider, Fallback, Reasoning). Vorab mit echter Ablehnung geprüft (Budget und falsches Modell) |
| Schlüssel | Der Runner erhielt nur einen Platzhalter. Der echte Schlüssel wurde ausschließlich vom Netzwerkproxy der Arbeitsumgebung eingesetzt; er steht nirgends im Code, in Dateien oder in Git |
| Testspieler | LLM-Spieler des Runners mit dem neuen Leitfaden `harness/travel_abc.json`: ein neugieriger Reisender (Rogue, eigene Starterskills), der fast jeden Zug irgendwohin geht. Er besucht Läden, sucht Händler, geht auf Wege und Pfade, betritt Eingänge, kehrt an bekannte Orte zurück, nimmt Begleiter mit und setzt nach Ablehnung sinnvoll fort. Er sieht nur Bildschirm und HUD |
| Vergleichbarkeit | gleicher Leitfaden, gleiche Persona, gleiche Klasse, gleiche Seeds (285, 286), 40 Eingaben, Lesepause 2 s. Gleiche Seeds erzeugen keine gleichen Modellantworten; die Geschichten verliefen verschieden (§9) |
| Reihenfolge | A (beide Seeds) → B (beide Seeds) → C committet und gepusht → C (beide Seeds). Keine Architekturänderung während eines Laufs |

## 3. Kosten und Aufrufe

| | A `.285` | B `.284` | C offen | gesamt |
|---|---|---|---|---|
| Läufe × Eingaben | 2 × 40 | 2 × 40 | 2 × 40 | 6 × 40 |
| Aufrufe über den Guard (Spiel + Spieler) | 309 | 320 | 332 | 962 (+1 Verbindungsprobe) |
| Kosten laut `usage.cost` | 0,1562 USD | 0,1588 USD | 0,1688 USD | **0,4838 USD** |
| Abgelehnte Aufrufe, Fremdprovider, HTTP-Fehler | 0 | 0 | 0 | 0 |
| Laufzeit je Lauf | 12 / 10 min | 10 / 11 min | 12 / 11 min | |

Gegenprüfung über den Schlüssel: Der OpenRouter-Verbrauch stieg von 4,017971 auf 4,498065 USD, also um 0,4801 USD. Das Pilotbudget von 2 USD wurde zu etwa 24 % genutzt.

## 4. Auswertungsmethode

- **Je Lauf ein unabhängiger Auswerter** mit derselben Rubrik (`harness/rubric.md`).
  - Er liest jeden Zug aus den Originalen: Spielertext, Planner-Befehle, Engine-Zeilen, Narratortext, X-Deltas mit Quittung, Buchungen, Ablehnungen, Zugabschluss, Ort vorher und nachher, WHERE-Block des nächsten Narrators und Beobachtungen des Spielers.
  - Er klassifiziert jeden Bewegungsversuch (Klassen 1–10), trennt Primär- von Folgefehlern, bewertet die Schwere und liest nach jeder auffälligen Reise 1–2 Folgezüge.
- **Danach ein zweiter, unabhängiger Prüfer je Lauf.** Er prüft jeden schweren oder mittleren Befund, jeden stillen Widerspruch und jeden Identitätsbefund an den Originalen nach und sucht übersehene Fälle.
  - 94 Punkte geprüft: 84 bestätigt, 10 korrigiert, 0 verworfen; 16 übersehene Punkte ergänzt.
  - `consolidate.mjs` zählt mit diesen Korrekturen.
- **Zusätzlich eine deterministische Gegenprobe** (`counterfactual.mjs`), siehe §6.

## 5. Ergebnistabelle

Fallzahlen über beide Läufe je Variante. Klassen nach Auftrag §8. „Primär“ heißt: eigene Ursache; Folgefehler stehen in Klammern.

| Messgröße | A `.285` | B `.284` | C offen |
|---|---|---|---|
| Bewegungsversuche (vom Spieler) | 30 | 39 | 39 |
| zusätzlich: vom Narrator ungefragt bewegt | 5 | 0 | 2 |
| 1 · erfolgreich und konsistent | 23 (77 %) | 32 (82 %) | 30 (77 %) |
| 2 · plausibler Teilerfolg, konsistent | 1 | 2 | 4 |
| 3 · abgelehnt mit verständlichem Zugabschluss | 4 (+4 ungefragt) | 2 | 3 (+2 ungefragt) |
| 4 · stiller Widerspruch Erzählung/Engine | 2 | 3 | 2 |
| Sichtbar korrigierte Abweichungen (WHERE-Brücke im nächsten Zug) | 7 | 0¹ | 3 |
| 5 · Extractor meldet Ankunft nicht/falsch (primär) | 2 | 3 | 3 |
| 6 · Bewegungsautorität sperrt korrekt gemeldete Ankunft (primär) | 1 (+3 Folgezüge) | 3 | 2² |
| 7 · falsche/doppelte Orts-ID, falscher Elternort, Verschmelzung | 0 gebucht (1 knapp verhindert) | 3 (2 Dubletten, 2 falsche Eltern, 1 Verschmelzung) | 1³ (+1 fraglicher Elternort) |
| 8 · NPC/Ereignis am falschen Ort (primär) | 4 | 4 | 9 (davon 7 geringfügig) |
| 9 · verletzte echte Schutzregel | 0 | 0 (+1 Folge: Dungeon über eine Dublette betreten) | 0 |
| 10 · unspielbar/Reparatur nötig | 1 | 0 | 0 |
| Planner-Fehler (P) | 3 | 2 | 5 |
| Primärfehler gesamt · schwer / mittel / gering | 9 · 3/2/3 | 12 · 3/3/6 | 16 · 1/3/12 |
| zusätzliche normale Spielerzüge | 9 | 1 | 3 |
| Wiederbesuche bekannter Orte · gleiche ID | 13 · 13 | 14 · 13 | 18 · 18 |
| Modellaufrufe · Kosten | 309 · 0,156 USD | 320 · 0,159 USD | 332 · 0,169 USD |

¹ `.284` hat noch keinen Zugabschluss mit WHERE-Brücke (seit E1). Seine Ablehnungen erscheinen nur als Korrekturzeile, die Spielerin sah den Widerspruch (B Seed 285, Zug 4).
² Beide sind `no_go`: Die Narration bewegte ihn ohne eigenen Schritt (Unterkunft; „Ich gehe hinein“ ohne Planner-Befehl). Das bleibt in C bewusst bindend (Spielerhoheit).
³ Eine Dublette aus einem Gespräch, nicht aus einer Bewegung („a farm out west“ neben „Marden farm“).

Der Auswerter von C Seed 285 hat geringfügige Anwesenheitsfehler (nicht wieder eingetragene Nebenfiguren) strenger gezählt als die anderen. Die Zahl geringfügiger Klasse-8-Fehler ist deshalb zwischen den Läufen nur bedingt vergleichbar. Schwer und mittel sind belastbarer.

## 6. Gegenprobe auf identischen Eingaben

In den natürlichen Läufen verliefen die Geschichten verschieden. Darum wurde jeder Zug mit Ankunft aus den A- und C-Läufen erneut angewendet, mit identischem Planner-Record, identischer Narration und der aufgezeichneten X-Antwort. Das geschah einmal mit `strict` (= `.285`) und einmal mit `open` (= C), in der C-Engine, deren `strict` byteweise `.285` ist. Die Politik des eigenen Laufs reproduziert die Aufzeichnung in 51 von 52 Zügen (Ausnahme C Seed 286 Zug 33: aufgezeichnet `no_go`, in der Wiederholung keine Ablehnung).

| Lauf, Zug | `strict` (A) | `open` (C) | Urteil |
|---|---|---|---|
| A 286, 22 | abgelehnt (`passage`), bleibt in Alderwatch | in „Alderwatch smithy“ (`identity` übersteuert) | **C richtig.** In A begann hier die schwerste Kette des Versuchs (§7) |
| A 286, 36 | abgelehnt (`passage`), bleibt am Marktplatz | in `loc.alderwatch.the_milestone`, der **Gaststätte** | **C falsch.** X meldete für einen Wegstein auf einem Platz die ID der Gaststätte „The Milestone“. A verhinderte die Fehlbuchung nur zufällig, weil der Planner den Marktplatz statt des Steins gewählt hatte |
| C 285, 20 | abgelehnt, bleibt im Viehhof | an der Hecke am Durchlass (`identity`) | C richtig (Kampf mit dem Wolf dort, konsistent) |
| C 286, 4 | abgelehnt, bleibt in Alderwatch | Marktplatz (`identity`) | C richtig; die Narration hatte ihn dort |
| C 286, 5 | abgelehnt, bleibt am Marktplatz | „The Tallying Horn“ (`identity`) | C richtig |

In 47 der 52 Züge mit Ankunft bucht C genau wie `.285`. Für A ist die Ablehnung in C 286 Zug 4/5 dieselbe Regel wie beim Schmiede-Fehler. Ein Ortsname, der nicht jedes Inhaltswort seiner Worte enthält („the market square ahead“ → „Alderwatch market square“), gilt in `.285` als „nicht der Ort, zu dem er ging“ (`localEnd`, Klasse `identity`). C hat diese Fälle gebucht, sodass die Kette nicht entstand.

## 7. Schwere Fälle je Variante

**A `.285`**
- **Seed 286, Zug 22–26 (Klasse 6, Folgen 8/10, 4 Zusatzzüge).** „I follow the sound of the hammer to the smithy off the east side of the square.“
  - Narrator und X stimmen überein: „Alderwatch smithy“, ein neuer Ort von Alderwatch.
  - `.285` lehnt ab, weil „east“, „side“ und „square“ nicht im Ortsnamen stehen.
  - Der nächste Narrator erhält „He did not get to Alderwatch smithy … nothing … happened“ und erzählt den Weg zur Schmiede viermal neu. X meldet die Ankunft jedes Mal, die Engine lehnt als `no_go` ab, vier Käufe scheitern.
  - Erst ein neuer eigener Schritt in Zug 27 löst die Kette.
- **Seed 285, Zug 29 (Klasse 8).** Bei einem PULSE-Halt auf dem Weg zum Wachturm wurde Begleiterin Wren nicht mitgebucht. Die Engine bucht Begleiter am Halt nur aus der Quittung, nicht aus `arrive.with`. Ab Zug 30 meldet der Narratorblock „NOT HERE — Wren“, die Erzählung behält sie bei sich. In Zug 34 erklärt eine NPC die Begleiterin für nicht vorhanden.
- **Seed 285, Zug 35 (P, X).** Ohne gebuchten Ortswechsel bewegte der Narrator ihn zum Bau. Der Kampf in Zug 36–40 findet erzählerisch am Fundament statt, laut Engine weiter an der Baumgrenze.

**B `.284`**
- **Seed 286, Zug 33–40 (P, X, 7; Folge 9).** „Travel to the Old Crown Catacombs.“ Der Planner wählte die Wolfs-Straße des Auftrags. X legte „chapel undercroft“ als neuen Innenraum dieser Straße an, und die ganze Erkundung lief in dieser Dublette statt im Dungeon `loc.old_crown_catacombs`. Niemand wurde informiert; die Auftragsbedingung blieb offen.
- **Seed 286, Zug 28 (8).** Ein Tier aus dem Unterstand wurde mit auf die Böschung gebucht und blieb dort als aggressives Wesen stehen.
- **Seed 285, Zug 28 (8, 7).** Der Hofjunge wurde verworfen und später neu angelegt (zwei Personen). Der Hof wurde in den Wald statt an die Straße gelegt.
- **Seed 285, Zug 4/5 (6, mittel).** Korrekt erzählte Ankünfte im Laden und auf dem Platz wurden als `no_go` abgelehnt. Das ist die bekannte `.284`-Lücke lokaler Annäherungen, die der Fachplan behoben hat.

**C offen**
- **Seed 285, Zug 37 (8, schwer).** Tam wurde in der Schmiede nicht als anwesend eingetragen (X ohne `enter`). Sein erzähltes Darlehen wurde abgelehnt („coin nobody here hands him“), die Registrierung scheiterte, und der Narrator erfand einen zweiten Münzverlust. Das ist ein Anwesenheits-/X-Fehler, nicht C.
- **Seed 286, Zug 11–12 und 18 (5, P; Folge schwer).** „Step out of The Tallying Horn and cross the square to the board-keeper.“
  - Der Planner gab keinen Schritt.
  - X meldete nur einen Standpunkt, weil es den Platz als „dieselbe Stätte“ wie den Laden las.
  - Die Brettverwalterin wurde im Laden gebucht. Der Widerspruch hielt bis zum nächsten eigenen Schritt (Zug 14).
  - Das ist kein Effekt von C: C kann nur buchen, was X meldet.
- **Seed 286, Zug 6 (P, 6, gering).** „I step inside The Tallying Horn“ ergab keinen Planner-Befehl. X meldete die Ankunft am Ort, an dem er schon stand, und die Firewall lehnte sie als `no_go` ab. Der nächste Narrator hörte „none of it happened“, obwohl er dort war. Dieselbe Regel gilt in A.

## 8. Ortsidentität

- **A:** 13 Wiederbesuche, alle mit gleicher ID. Keine Dublette, kein falscher Elternort. In Seed 286 meldete X in Zug 36/37 die Gaststätte „The Milestone“ für einen Wegstein; die Ablehnung verhinderte die Verschmelzung zufällig (§6).
- **B:** 13 von 14 Wiederbesuchen mit gleicher ID.
  - Dungeon-Dublette „chapel undercroft“ (schwer).
  - Kreuzung unter zwei IDs: Wegkreuzung als Startböschung gebucht, später neu angelegt.
  - Zwei falsche Elternorte: Hof im Wald, Unterkirche an der Straße.
- **C:**
  - 18 von 18 Wiederbesuchen mit gleicher ID.
  - Keine aus einer Bewegung entstandene Dublette, keine Verschmelzung.
  - Ein fraglicher Elternort (Viehhof unter Alderwatch statt an der Böschung, gering).
  - Eine Dublette aus einem Gespräch, nicht aus einer Bewegung.
- **Offline-Risiko von C** (Schutztests, `c_open_arrival.test.js`): Ein ferner Ort, den X ohne Elternort meldet, wird wie in `.285` dem Gebiet des Schritts zugeordnet und unter C gebucht (Beispiel: „Drowned Mill“ unter der Gildenhalle). In den sechs Läufen kam das nicht vor.

## 9. Nebenbefunde (keine Bewegungsfehler, in allen Varianten)

- **Kauf- und Zahlschleifen:**
  - A 286, Zug 6–19: 14 Planner-Rückfragen in einem Laden.
  - B 285, Zug 34–38 und B 286, Zug 5–10: Preis- und Rückfrageschleifen.
  - C 286, Zug 24–32: Zahlung um eine Kupfermünze.
  - C 285, Zug 31–40: Darlehen verworfen, weil Tam nicht als anwesend eingetragen war.
  - Zusammen mit Kämpfen am Laufende kosteten diese Schleifen etwa ein Viertel der 240 Eingaben.
- **Doppelte Personen-IDs:**
  - B 285: Hofjunge doppelt.
  - C 285: Treiber doppelt.
  - C 286: Brettverwalterin mit drei IDs.
  - Das betrifft Personen, nicht Orte; Ursache sind fehlende `ref`- und Anwesenheitsangaben von X.
- **Vom Narrator selbst geschriebene „[ENGINE: …]“-Zeilen** (A 286 ab Zug 26) und Preise, die von der Engine-Angebotsliste abweichen.

## 10. Grenzen dieser Messung

- **Kleine Stichprobe:** zwei Läufe je Variante, 30–39 Bewegungsversuche. Der Unterschied bei Klasse 1 (77/82/77 %) liegt innerhalb dessen, was die verschiedenen Spielverläufe allein erklären.
- **Verschiedene Geschichten:**
  - A 286 verlor 16 Züge in einer Kaufschleife (kein Bewegungsfehler).
  - A 285 und C 286 endeten in Kämpfen bzw. auf einem Hof.
  - B 286 betrat den Dungeon, andere Läufe nicht.
  - Dungeonzugänge und Begleiter kamen daher nur vereinzelt vor.
- **C griff nur 3-mal.** Ob C bei vielen gezielten Ortswechseln häufiger Dubletten bucht, ist offen. Die Gegenprobe zeigt einen solchen Fall in 52 Zügen.
- **Auswertung durch Modelle:** ein Auswerter und ein Prüfer je Lauf, nach derselben Rubrik. Die Strenge bei geringfügigen Fällen schwankt (§5). Keine menschliche Durchsicht aller Züge; die schweren Fälle wurden zusätzlich an den Originalen nachvollzogen.
- **Gegenprobe:** gilt je Zug und ohne die Folgeerzählung, die eine andere Buchung ausgelöst hätte. B lässt sich so nicht prüfen (andere Engine, andere Records).
- **Kleiner Fehler der Zugübersicht:** Ein Zug, auf den eine Systemmeldung antwortet (Erstellung, `#assign`), zeigt die Buchungen der nächsten Narratorantwort. Die IDs sind dieselben; doppelt gelistete Anlagen sind keine Dubletten. Die Auswerter lasen die Originale.

## 11. Antworten auf die Entscheidungsfragen

1. **Ist `.285` insgesamt besser als `.284`?**
   - Bei Ortsidentität und Dungeonzugang ja:
     - 0 statt 2 Dubletten;
     - kein falscher Elternort;
     - B betrat den Dungeon über eine Dublette und umging seine Abschnitte;
     - `.285` sagt Abweichungen sichtbar an (WHERE-Brücke), `.284` nicht.
   - Bei korrekt gemeldeten lokalen Ankünften sind beide noch zu streng: B 3 `no_go`-Sperren (mittel/gering), A eine `identity`-Sperre mit der schwersten Kette des Versuchs.
   - Gesamturteil: leichter Vorteil `.285`, nicht belastbar entschieden.
2. **Macht C gewöhnliche Reisen zuverlässiger als A?**
   - Auf identischen Eingaben ja: In 4 von 52 Zügen bucht C eine korrekt gemeldete Ankunft, die A ablehnt, darunter der Start der Schmiede-Kette.
   - In den natürlichen C-Läufen gab es keine durch die Bewegungsautorität ausgelöste schwere Kette und weniger Zusatzzüge (3 statt 9). Die Klasse-1-Quote ist gleich (77 %).
   - C wirkt nur dort, wo die Sperre greift; das war in 39 Versuchen 3-mal.
3. **Verursacht C mehr Duplikate oder falsche Verschmelzungen?** In den C-Läufen nicht (0 aus Bewegungen, 18/18 Wiederbesuche gleich). Die Gegenprobe zeigt aber das Risiko: 1 der 5 Politikunterschiede wäre eine falsche Verschmelzung gewesen. X meldete eine bestehende fremde ID, und nur die Sperre von A hielt sie auf.
4. **Wie häufig liegt der Fehler nicht an der Bewegungsautorität, sondern am Extractor?**
   - Die Bewegungsautorität ist in 6 von 37 Primärfehlern die Ursache.
   - Häufiger sind: X in 8, der Planner in 10 und die Anwesenheit von Personen in 17 (Mehrfachnennung möglich).
   - Zieht man die beiden gewollten `no_go`-Fälle in C ab, bleiben 4 echte Fehlsperren gegen 8 X-Fehler. Der Extractor ist also mindestens doppelt so oft die Ursache wie die Sperre.
   - Typische X-Fehler: Standpunkt statt Ankunft beim Wechsel Laden → Platz, fehlendes `enter` einer anwesenden Person, eine falsche bestehende ID.
5. **Welche Variante hält die Geschichte über mehrere Folgezüge am besten konsistent?** C mit 1 schwerem Primärfehler; die einzige schwere Folgekette beruhte auf X und Planner und löste sich mit dem nächsten Schritt. A und B haben je 3 schwere Fälle, davon je eine mehrzügige Kette: A die Schmiede, B die Dungeon-Dublette über 8 Züge. Bei so wenigen Fällen ist das eine Tendenz.
6. **Welche Variante für einen größeren Test mit 30–50 Bewegungsversuchen je Architektur?**
   - A und C **gepaart**: gleiche Seeds, jeder Zug zusätzlich in der Gegenprobe ausgewertet. Das trennt Politik- von Verlaufseffekten.
   - B nur, wenn ein historischer Vergleich weiter gebraucht wird.
   - Den Leitfaden für den größeren Test enger auf Orts- und Wiederbesuchswechsel und Dungeonzugänge richten; Kauf- und Kampfschleifen kosteten in diesem Piloten etwa ein Viertel der Eingaben (§9).
7. **Rechtfertigen die Ergebnisse einen dauerhaften Wechsel zu C?** Nein.
   - Gegen C spricht:
     - C greift selten;
     - die häufigeren Fehlerquellen (X, Planner, Anwesenheit) bleiben unverändert;
     - die Gegenprobe zeigt ein echtes Identitätsrisiko.
   - Für eine Lockerung spricht:
     - alle 4 nützlichen Übersteuerungen betrafen dieselbe schmale Regel: die Ablehnung eines neuen, vom Bericht gemeldeten Ortes eines lokalen Schritts (Klasse `identity`);
     - der schädliche Fall betraf eine andere Klasse (Weg ohne Zuordnung).
   - Vorschlag für die Nutzerentscheidung (nicht umgesetzt): Im größeren Test zusätzlich eine Variante „C-schmal“ prüfen, die nur diese eine Klasse lockert.

## 12. Variante C (Implementierung)

- **Branch und Commit:** `experiment/285c-open-arrival`, Commit `a22d03a589cf9ac0a06a8536d4e8c8cdcb30bef6` auf Basis `fcb0343e`. Nur `world.js`, `turn.js` und `content/rules.json` sind geändert, dazu der neue Test `tests/replay/c_open_arrival.test.js`.
- **Schalter:** `content/rules.json movement.authority`.
  - `"open"`: Hat der Zug einen eigenen Bewegungsschritt, steht eine gemeldete Ankunft dort, wo X ihn hinstellt.
  - Die Endprüfungen werden weiter berechnet, aber nur als Diagnose (`extract.applied c_open`). Gemeint sind: `allowedArrival`, `localEnd`, die Rahmen des Fortsetzungsadapters, die Lagerannäherung und R4.
- **Bleibt bindend:**
  - Ortsidentität: `reportPlaces`, `resolvePlaceRef`, Torbindung;
  - versperrte Schwelle, Siegel, Tore, geschlossener Betrieb;
  - Dungeonabschnitte und -tore, PULSE-Halt, Kampf;
  - `after`/`guide` (aufgeschobener Gang);
  - `no_go`, wenn er keinen eigenen Schritt hat: Frage, NPC-Entscheidung, aufgeschobener Gang.
- **Offline-Abnahme:**
  - `c_open_arrival.test.js`: 6/6.
    - Gleiche Welt wie `.285`, wo `.285` bucht (U25, U24, U22, U17-Kette).
    - Buchung mit Diagnose, wo `.285` ablehnt.
    - Wiederbesuch ohne neue ID.
    - Schwelle, geschlossener Betrieb, Dungeon-Nebenweg und PULSE-Halt gleich wie `.285`.
    - Frage (`no_go`) und `after` gleich wie `.285`.
  - Mit `"strict"`: Core 3680/3680, Replay 196/197 (rot nur der Schaltertest), Korpora 0 nicht abgenommen, 0 offen.
  - `movement_chain` unter `"open"`: 92/126. Die 34 roten Fälle sind genau die Endablehnungen von `.285` (Laden, Hinterzimmer, Nachbarsiedlung, Zwischenorte, Gebietsgrenzen, Annäherungen alter Form).
- **Keine Integration in den Entwicklungsbranch.** Die Abnahme ist „offline geprüft, natürlich nur pilotiert“.

## 13. Reproduktion

- **Sandbox:** `npm run smoke:st:isolated` baut sie.
- **Kostenwächter:** `NODE_USE_ENV_PROXY=1 node harness/budget_guard.mjs --port 8790 --dir <state> --variant A --cap 2.00 --share 0.60`.
- **Läufe:** im Checkout der Variante, mit `harness/runner_overlay.diff` angewandt:
  `AVERETH_OPENROUTER_URL=http://127.0.0.1:8790/api/v1 AVERETH_LIVE_API_KEY=<Platzhalter oder Schlüssel> node tools/st_live/live/run_live.mjs --openrouter --st <Sandbox>/SillyTavern --card "Avereth V4" --guide harness/travel_abc.json --seed 285 --read-pause-ms 2000`
- **Auswertung:** `digest.mjs <Lauf> <Engine>`, Rubrik `rubric.md`, `consolidate.mjs`.
- **Gegenprobe:** `counterfactual.mjs <C-Engine> <Läufe…>`.
