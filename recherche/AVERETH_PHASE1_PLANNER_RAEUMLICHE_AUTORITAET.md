# Phase 1: Planner und räumliche Autorität – Offline-Auswertung und Entscheidungsvorlage (29.11.2026)

Begrenzte Architekturuntersuchung zur [Diskussion „Engine bucht zuerst“](DISKUSSION_ORT_REISE_ENGINE_ZUERST_20261129.md), einschließlich der GPT- und Claude-Gegenprüfung.

- Produktbasis ist .269 ([95787651](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/957876512408e64923ecd1b9ab04f3e21c1576d6)); Maßstab ist der Design-Kanon §2.
- Die Untersuchung ist ergebnisoffen. Sie enthält keine Produkt- oder Kanonänderung und keine Modellaufrufe.
- Alle Zahlen stammen aus gespeicherten Originalen und lassen sich mit [`phase1_planner/`](phase1_planner/README.md) nachrechnen.
- **Präzisiert am 29.11.2026 (AP1 der G2/G3-Untersuchung):** Korrekturen in §5, §6, §9 und in der Kurzfassung. Das jüngste Band heißt jetzt .261–.268, weil die natürlichen Originale bis .268 reichen; die persönliche Abnahme von .269 steht noch aus. [Fortsetzung: G2/G3-Entscheidungsvorlage](AVERETH_G2G3_SZENENAUTORITAET_ENTSCHEIDUNG.md).

## Kurzfassung

1. **Der Planner ist als Vorschlag gut, als bindende Buchung nicht gut genug.**
   - Im aktuellen Band .261–.268 ordnet er 79 von 85 Bewegungsabsichten richtig ein: 92,9 %, Fehler 7,1 %, 95-%-Intervall 3,3–14,6 %.
   - Falsch positiv sind 1 von 82 Zügen mit Bewegungsbefehl, über alle Builds 3 von 344.
   - Häufigster Fehler ist der **fehlende GO**: 12 von 27 Fehlern insgesamt, 4 von 6 im aktuellen Band. Den behebt keine Variante; nur der Planner selbst.
2. **Technische Ankunftsverluste sind im aktuellen Band nicht mehr messbar; räumliche Divergenzen gibt es weiterhin.**
   - Technische Verluste: Die Bewegung war richtig autorisiert, die erzählte Ankunft ging durch Extraktion oder Engine verloren. Das kam 14-mal vor, alle bis .235; seit .241 sind es 0, im aktuellen Band bei 76 echten GO-Zügen.
   - Räumliche Divergenzen zwischen Narration und mechanischem Zustand gibt es im aktuellen Band in 6 Narrationen: 5 durch den Planner, 1 durch den Narrator (§9).
   - Hinzu kommen 3 Züge, in denen die Absicht des Spielers verfehlt wurde, Narration und Zustand aber übereinstimmen.
   - Alle 4 Nicht-Ankünfte bei echtem GO waren berechtigt: zwei Unterbrechungen durch den Narrator, zwei zu Recht abgelehnte, frei erfundene Zugänge.
3. **Der größte verbleibende Ortsfehler ist die Szenenzuordnung.**
   - 13 von 59 neuen Personen im aktuellen Band wurden verworfen (22 %), dazu 1 Kreatur.
   - 3 davon behebt .269 bereits.
   - 6 sind ohne Planner-Änderung lösbar: Halt auf der Reise bei offenem PULSE (5) und eine Person am Ziel, die vor dem `arrive` gemeldet wurde (1). Ursprünglich standen hier 8; die zwei Fälle „lokale Annäherung“ sind nach Nachlesen plannerbedingt (§9).
   - Diese Fälle brauchen keine Umkehr der Beweislast, sondern eine von der Engine festgelegte Halteidentität.
4. **Empfehlung:**
   - Variante A beibehalten und eine **begrenzte Grundlagenarbeit** mit einzelnen C-Elementen aufsetzen: Planner-Regeln für fehlenden GO und Halt vor dem Eintritt, Halteidentität bei offenem PULSE, Szenenzuordnung vor dem gemeldeten `arrive`.
   - Kein Prototyp für B. Kein vollständiger C-Prototyp und keine Kanonänderung, solange die Abbruchkriterien in §7 nicht erfüllt sind.

## 1. Korpus und Methode

| | Wert |
|---|---|
| Läufe | 69 Runordner: 12 persönliche (User08–19, .205–.268) und 57 automatisierte Modellserien (.208–.268) |
| Planner-Züge | 739 nach Deduplikation: 210 persönliche, 529 automatisierte |
| Modell | alle Rollen `GLM-5.3-Flash` (OpenRouter `z-ai/glm-5.3-flash` bzw. `zai-org/GLM-5.3-Flash`); Unterschiede liegen nur bei Engine, Prompt und Narrator-Contract |
| Bänder | .205–.211 (330 Züge), .213–.235 (148), .241–.251 (99), **.261–.268 (162, aktuelle Architektur)** |

**Quellen:** Je Spielerzug wurden gelesen:
- Eingabe und Startort;
- Planner-Befehle aus `cmd.interpreted`;
- Engine-Entscheidung (`outcome.auth.gos`, `resolutions`, `pulse.rolled`);
- die zugehörige Narration;
- die Extraktionsereignisse (`scene.moved`, `delta.rejected`).

Ausgewertet wurden `.jsonl`, `.jsonl.gz` sowie Zip- und Tar-Mitglieder.

**Deduplikation:** Schlüssel ist `sha1(seed | turn | Eingabe | Startort)`. Gemeinsame Kampagnenpräfixe, Kopien und A/B-Arme mit gemeinsamem Planner zählen einmal; bei Gleichstand gilt das persönliche Original. Die Präsenzauswertung (§4) zählt je eigener Narration, also dedupliziert nach Antworttext.

**Klassifikation:**
- Ein Vorfilter wählt 351 Züge zum vollständigen Lesen aus:
  - Bewegungswörter ohne GO (127);
  - GO ohne Bewegungswort (17);
  - GO mit Ablehnung, ohne Wechsel oder als lokale Annäherung (59);
  - bedingte Formulierungen (64);
  - Wege- und Ortswörter ohne GO (84).
- Jeder gezählte Fehler wurde gelesen.
- Maßstab ist die tatsächliche Absicht des Spielers. Zitierte Rede zählt nicht als Absicht.
- Unklare Absichten sind als „mehrdeutig“ ausgewiesen (3) und nicht als Fehler gezählt.

**Grenzen:**
- Es gibt nur eine Modellfamilie.
- Die automatisierten Eingaben sind eindeutiger als die kurzen persönlichen (`*i enter the dungeon*`).
- Nicht vorgefilterte Züge mit GO und konsistenter Ankunft gelten als richtig.
- Die Klassifikation stammt von einem Prüfer. Die Einzelzuordnung steht in [`labels.csv`](phase1_planner/labels.csv) zur Gegenprüfung.

## 2. Historische Planner-Auswertung

### 2.1 Gesamttabelle

„Nicht angekommen“ heißt: Die Absicht war richtig, die erzählte Ankunft ging aber durch Engine oder Extraktion verloren. „Narrator“ heißt: Der Narrator erfand eine Verbindung oder erzählte die Ankunft nicht.

| Band | Züge | Bewegungsabsicht | Planner richtig | fehlender GO | Zugang/Eintritt | falsche Zielidentität | lokal statt Wechsel | Wechsel statt lokal | falsch positiv | nicht angekommen | Narrator |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| .205–.211 | 330 | 143 | 133 (93,0 %) | 6 | 3 | 0 | 0 | 1 | 1/138 | 3 | 1 |
| .213–.235 | 148 | 77 | 69 (89,6 %) | 1 | 1 | 4 | 0 | 2 | 1/77 | 11 | 1 |
| .241–.251 | 99 | 47 | 44 (93,6 %) | 1 | 0 | 0 | 2 | 0 | 0/47 | 0 | 0 |
| **.261–.268** | **162** | **85** | **79 (92,9 %)** | **4** | **0** | **1** | **1** | **0** | **1/82** | **0** | **1** |
| alle | 739 | 352 | 325 (92,3 %) | 12 | 4 | 5 | 3 | 3 | 3/344 | 14 | 3 |

**Teilmengen:**
- Persönliche Läufe: 88 von 95 richtig (92,6 %), falsch positiv 0 von 94.
- Automatisierte Läufe: 237 von 257 richtig (92,2 %), falsch positiv 3 von 250.
- Ohne Bewegungsabsicht und richtig ohne GO: 381 Züge.
- Die Planner-Qualität ist über die Bänder **stabil um 92 %**. Sie hat sich mit den Architekturen nicht wesentlich verändert, die Nachverluste dagegen schon: 14 bis .235, 0 ab .241.

### 2.2 Nach Bewegungsform

Die Formen überschneiden sich. Sie sind regelbasiert nach den eigenen Worten des Spielers zugeordnet; die Fehler sind gelesen.

| Form | alle: Absichten / Planner-Fehler / falsch positiv | .261–.268 |
|---|---|---|
| Rückkehr zu bekannten Orten | 82 / 5 (6,1 %) / 0 | 21 / 1 / 0 |
| Eintritt, Zugang, Durchgang | 84 / 8 (9,5 %) / 1 | 21 / 1 / 1 |
| bedingt oder zustimmungsabhängig | 95 / 14 (14,7 %) / 3 | 13 / 0 / 1 |
| mehrteilige Handlung | 78 / 4 (5,1 %) / 1 | 14 / 0 / 1 |
| lokale Annäherung (`{scene}`) | 14 / 3 (21,4 %) / 0 | 6 / 1 / 0 |
| Abstecher und unterbrochene Reise | 3 Unterbrechungen, alle richtig nicht gebucht | 2 / 0 |
| mehrdeutig | 3 | 0 |

Bedingte Formulierungen und lokale Annäherungen sind die fehleranfälligsten Formen. Alle drei falsch positiven Fälle sind bedingt.

### 2.3 Falsch positive Bewegungen (strenger bewertet)

| Lauf | Eingabe (gekürzt) | Engine-Folge in A |
|---|---|---|
| kontinuitaet-fokus .208 T11 | „I will carry your words to Mother Wren today …“ (Absichtserklärung im Gespräch) | **gebucht**: Alaric auf der Hochstraße |
| f-225 T10 | „I'll set off … this morning. First, do you accept the offer …?“ (Zustimmung erfragt) | **gebucht**: Old Crown Catacombs |
| narrator-ab .264 T10 | „I head down the steps to the door. I stop on this side to listen before going in.“ | **gebucht**: erster Abschnitt `l1_s1`, Dungeonpopulation aufgedeckt |

Die Fehlerrate ist niedrig: 3 von 344, Intervall 0,3–2,5 %.

Jeder dieser Fehler wirkt aber vollständig mechanisch. Alle drei wurden schon in A gebucht, weil der Narrator dem GO folgte. Die nachträgliche Bestätigung hat hier **nie** als Veto gewirkt.

### 2.4 Mechanische Wirkung der Planner-Fehler

| Fehlerklasse | Fälle | davon erzählte, aber abgelehnte Ankunft (Erzählung und Zustand weichen ab) |
|---|---:|---:|
| fehlender GO | 12 | 7 |
| Zugang/Eintritt | 4 | 1 |
| falsche Zielidentität | 5 | 2 |
| lokal statt Wechsel | 3 | 2 |
| Wechsel statt lokal | 3 | 2 (nichts gebucht) |
| falsch positiv | 3 | 0; alle drei wurden als Ortswechsel gebucht |

Die Fehler des aktuellen Bands im Einzelnen:

| Klasse | Lauf | Eingabe |
|---|---|---|
| fehlender GO | e-rank-263 T14 | „I visit the local outfitter …“ |
| fehlender GO | fundament-262 T11 | „I visit the provisioner …“ |
| fehlender GO | narrator-ab-265 T47 | „I walk up to the man at Hargun & Sons …“ |
| fehlender GO | ortsidentitaet-264 T12 | „In the morning I walk back to the … entrance“ |
| falsche Zielidentität | User17 .263 T11 | `*i enter the dungeon*` |
| lokal statt Wechsel | User18 .265 T36 | `*i follow the directions and look for him*` |
| falsch positiv | .264 T10 | Halt vor der Tür |
| Narrator | User19 .268 T11 | erfundene Verbindung zur Höhle |

## 3. Ursachen getrennt

| Ursache | alle | .261–.268 | Verhindert stärkere Engine-Autorität (B/C) das? |
|---|---:|---:|---|
| Planner: fehlender GO, lokal statt Wechsel | 15 | 5 | Nein. Ohne GO bucht keine Variante etwas. |
| Planner: falsch positiv | 3 | 1 | Nein, es wird schlimmer: B bucht ohne jede Möglichkeit eines Vetos. |
| Planner: falsche Identität, Zugang, Wechsel statt lokal | 12 | 1 | Nein. In A wurde keiner der 12 als falscher Ortswechsel gebucht, wohl aber verfehlte jeder die Absicht. B würde sie ebenfalls nicht buchen, weil die Ziele mehrdeutig (`{new}`) oder vorab unzulässig waren: kein Gewinn, kein Schaden. |
| Engine/Topologie: berechtigter Weg abgelehnt | 6 | 0 | Bereits behoben (Abschnittswege seit .24x) |
| Extraktion: erzählte Ankunft verloren | 8 | 0 | Bereits behoben; B/C würden heute nichts mehr gewinnen |
| Narrator: erfundene Verbindung oder fehlende Ankunft | 3 | 1 | Teilweise: C kann die Identität vorab benennen, die Prüfung (`dungeon_way`) bleibt nötig |
| Narrator: Unterbrechung ohne Engine-Ereignis | 2 (User18-B .268, T15/T16) | 2 | Nein. In B wären beide falsch als Ankunft gebucht; C müsste sie als Abweichung lesen. |
| Ortsidentität eines Reisehalts | 5 | 5 | **Ja**, wenn die Engine den Halt bei offenem PULSE festlegt (C-Element, auch in A möglich) |
| Person am Ziel vor dem gemeldeten `arrive` | 1 | 1 | **Ja**, deterministisch aus der Reihenfolge der Antwort (auch in A möglich) |
| Narration verlässt den Dungeon bei lokaler Annäherung (Planner: lokal statt Wechsel) | 2 | 2 | Nein. Die Zuordnung zum aktuellen Ort wäre falsch; nur der Planner hilft |
| Szenenzuordnung nach unbestätigter Ankunft | 1 | 1 | nur mit Umkehr der Beweislast (C) |

**Befund:** Im aktuellen Band liegen die Bewegungsfehler beim Planner (6 von 85) und beim Narrator (3). Engine-Autorität vor der Erzählung verhindert keinen davon. Bei falsch positiven Fällen und bei Unterbrechungen macht sie die Fehler bindend.

## 4. Szenenzuordnung von Personen und Dingen

| Band | Antworten | neue Personen angenommen | Personen verworfen (Szene/Schema) | Anteil verworfen |
|---|---:|---:|---:|---:|
| .205–.211 | 388 | 109 | 22 | 17 % |
| .213–.235 | 179 | 23 | 1 | 4 % |
| .241–.251 | 116 | 12 | 3 | 20 % |
| .261–.268 | 208 | 46 | 13 | 22 % |

Die 14 Szenenablehnungen in .261–.268 (13 Personen, 1 Kreatur), einzeln gelesen:

| Ursache | Anzahl | Beispiel | Lösung |
|---|---:|---|---|
| flaches `person.new.at` | 3 | User19 M16, e-rank-263 | in .269 behoben (`flatNewPlaceRefs`) |
| Halt auf der Reise ohne Ortsidentität, PULSE offen | 5 | „ford road towards Alderwatch“: vier Wegelagerer verworfen | Engine legt den Halt vorab fest |
| Narration verlässt den Dungeon bei lokaler Annäherung | 2 | „walk to the entrance … and listen“: Alaric steigt aus `l1_s1` zur Kapelle hinauf, die Wächter stehen oben | nur ein Planner-Fix; die Ablehnung ist richtig |
| Person am Ziel vor dem `arrive` gemeldet | 1 | User18-B .268 T17: Gildenschreiber (`seq 4`) vor der Ankunft in der Gildenhalle (`seq 5`) | Zuordnung nach der Ankunft |
| fehlender GO | 2 | Hargun & Sons (zwei Arme) | nur ein Planner-Fix |
| nach unbestätigter Ankunft | 1 | Kreatur an den Old Crown Catacombs | nur mit C (Beweislast) |

Bei den fünf Reisehalten liegt die Varianz in der Extraktion, nicht in der Architektur. Dieselben zwei Eingaben aus narrator-ab-265 erzeugten in 8 eigenen Narrationen sechsmal ein `arrive` zu einem Halteort mit korrekt zugeordneten Personen (`loc.alders_on_the_west_road`, `loc.clay_bank_narrows_on_the_ford_road`). Zweimal fehlte das `arrive`. Der Halteort stand nur im `person.new.at` (neuer Ort) bzw. in der Szene (bekannter Ort). Die Reisehaltregel aus .181 buchte Alaric dann ins Reich (`realm.valedorn_crown`), und alle Personen gingen verloren.

## 5. Reise und PULSE: wie oft endet ein GO am Ziel?

Echte GO-Schritte nach gespeicherter Schrittart und PULSE-Ergebnis des Zuges:

| Band | PULSE | GO-Schritte | Ziel erreicht | Zwischenhalt | kein Wechsel |
|---|---|---:|---:|---:|---:|
| .261–.268 | geschlossen oder nicht gewürfelt | 61 | 56 (91,8 %) | 1 | 4 (2 Narrator-Unterbrechungen, 2 berechtigte Ablehnungen) |
| .261–.268 | offen | 16 | 7 | 9 (56 %) | 0 |
| vor .261 | geschlossen oder nicht gewürfelt | 209 | 180 | 8 | 21 |
| vor .261 | offen | 55 | 26 | 25 | 4 |

Im aktuellen Band erreichen 63 von 77 GO-Schritten das Ziel. 14 erreichen es nicht: 10 enden an einem Zwischenhalt (9 bei offenem, 1 bei geschlossenem PULSE), 4 ohne Ortswechsel.

Die Engine weiß vor der Narration in rund einem Fünftel der Schritte (16 von 77), dass ein Ereignis die Reise wahrscheinlich unterbricht. Bei geschlossenem PULSE endet der Schritt in 92 % am Ziel.

Die Ausnahmen sind dreierlei:
- echte Entscheidungen auf dem Weg;
- Narrator-Unterbrechungen ohne Engine-Ereignis, etwa drei Schläger auf der Straße in User18-B;
- frei erfundene Zugänge.

## 6. Varianten A, B, C

Wirkung der Varianten je Bereich:

**Planner-Fehler (6 von 85 im aktuellen Band)**
- A (.269): Die Nachprüfung fängt die falsche Identität und „Wechsel statt lokal“. Der fehlende GO bleibt.
- B (Engine bucht vorab): Fehler werden bindend; das Netz entfällt.
- C (Engine legt fest, Buchung nach Narration): wie A. Die Abweichungsprüfung ersetzt die Ankunftsprüfung.

**Falsch positive Fälle (3 von 344)**
- A: bereits gebucht, wenn der Narrator folgt (3 von 3).
- B: immer gebucht, samt Zeit, Party und Population vor der Narration.
- C: gebucht, solange keine Abweichung gemeldet wird.

**Nachträgliche Ankunftsverluste**
- A: aktuell 0 von 76.
- B: kein Gewinn messbar.
- C: kein Gewinn messbar.

**Unterbrechung durch PULSE (16 von 77)**
- A: richtig; der Halteort hängt aber von der Extraktion ab (2 von 8 verloren).
- B: falsch, das Ziel wäre gebucht. B müsste bei offenem PULSE auf A zurückfallen.
- C: Der Halt liegt vorab fest, die Identität wird deterministisch.

**Unterbrechung ohne Engine-Ereignis (2 von 61)**
- A: richtig nicht gebucht.
- B: falsch gebucht oder Rücknahme nötig.
- C: muss als Abweichung erkannt werden; die zweite Deutung bleibt.

**Folgeaktionen am Ziel**
- Abgabe, Annahme, Übergabe, Verkauf und Kauf sind in .269 schon Konditionale, die erst bei bestätigter Ankunft gebucht werden (`commands.js`).
- A: nie etwas zurückzunehmen.
- B: Konditionale würden vorab fällig; nach einer Unterbrechung ist eine Rücknahme nötig. Das betrifft 12 der 77 Schritte: 10 Zwischenhalte und 2 Narrator-Unterbrechungen. Die 2 abgelehnten Zugänge hätte auch B nicht vorab gebucht.
- C: nichts zurückzunehmen, solange die Endbuchung nach der Narration bleibt.

**Save, Reload, Swipe**
- A: Autorisierung und PULSE liegen am Spielerzug, die Buchung an der Antwort. Ein Swipe bucht sauber neu.
- B: Die Vorabbuchung liegt am Spielerzug. Ein Swipe mit anderer Erzählung kann sie nicht ändern; Zustand und Text weichen dann ab.
- C: wie A, sofern der Plan am Spielerzug gespeichert und erst an der Antwort angewandt wird.

**Zugang und Durchgang**
- A: Tor und Weg werden vorab geprüft (`gateCheck`), der Bericht danach.
- B: gleich. Erzählte Hindernisse wie eine verschlossene Tür oder eine Wache brauchen eine Rücknahme.
- C: gleich, mit Hindernis als Abweichungsgrund.

**Party und Zustimmung**
- A: Begleiter folgen bei Ankunft.
- B: Begleiter bewegen sich vor ihrer Zustimmung (siehe f-225).
- C: Zustimmung bleibt Abweichungsgrund.

**Zeit**
- A: Reisezeit an der Antwort.
- B: Reisezeit vorab, bei Unterbrechung falsch.
- C: wie A.

**Dungeonpopulation**
- A: Aufdeckung erst bei bestätigter Ankunft.
- B: Aufdeckung vor der Narration (.264: obwohl er draußen bleibt).
- C: wie A.

**Szenenzuordnung (6 der 14 verworfenen sind von der Engine bestimmbar)**
- A: abhängig von der Extraktion.
- B: hilft nur bei gebuchtem Ziel, nicht bei Halt und Annäherung.
- C: Erwartete Endszene und Halt liegen vorab fest. 6 von 14 sind auch ohne Beweislastumkehr lösbar.

**Zur Leitfrage bei C:** Die doppelte Ankunftsdeutung lässt sich nicht beseitigen, ohne nach einer Unterbrechung gebuchte Folgeaktionen zurückzunehmen.
- Entweder bucht die Engine vorab. Dann ist eine Rücknahme nötig: Im aktuellen Band endeten 14 von 77 GO-Schritten nicht am Ziel, davon 12 mit Rücknahme. Die frühere Angabe „11“ war ein Rechenfehler.
- Oder die Endbuchung bleibt nach der Narration. Dann bleibt eine Lesung der Prosa.
- C verengt diese Lesung aber von der offenen Frage „wo kam er an?“ zur geschlossenen Frage „hielt die erwartete Endszene, und wenn nicht, aus welchem benannten Grund?“. Bei offenem PULSE ist auch der erwartete Halt vorab bekannt.

**Entfernbare Komplexität:**
- B oder C könnten die Ankunftsnachweise (`narration_evidence.js`, 213 Zeilen; `arrival_evidence`, `standpoint_evidence`) nur für Schritte mit bekanntem Ziel und geschlossenem PULSE abschalten.
- Für neue Orte, Halte, Annäherungen und Unterbrechungen bleiben sie nötig. Ebenso bleiben `passage` und `dungeon_way` für erfundene Wege und `scene_context` für Anwesenheit.
- Kein Modul fällt weg. Es entsteht ein zusätzlicher Zweig.

**Unverzichtbare Modellentscheidungen:**
- Planner: ob, wohin und in welcher Form der Spieler sich bewegen will, einschließlich Bedingung und Zustimmung.
- Narrator: Name und Gestalt neuer Orte, Personen und Halte.
- Extraktion: was geschah, also Abweichung, Anwesende und Namen.

Keine Variante kommt ohne diese drei aus. Zusätzliche Pflichtaufrufe braucht keine.

## 7. Entscheidungsvorlage

| Frage | Antwort |
|---|---|
| Ist der Planner zuverlässig genug? | Als Vorschlag mit Nachprüfung (A): ja. 92,9 % richtig; falsch positiv 1,2 % (Intervall 0,2–6,6 %). Als bindende Buchung (B): nein. Seine häufigsten Fehler bleiben (fehlender GO). Falsch positive Fälle und Unterbrechungen würden bindend. Dem steht kein messbarer Gewinn gegenüber (0 Nachverluste). |
| Welche Fehlerklassen reduziert jede Variante? | B: keine messbar; 0 technische Nachverluste im aktuellen Band. C: Szenenzuordnung bei Reisehalt und vor dem `arrive` (6 von 14) sowie unbestätigte Ankunft (1). Die 6 sind auch als Grundlagenarbeit in A lösbar. |
| Neue Risiken | B: falsch positive Fälle ohne Veto, Unterbrechungen als Ankunft, Rücknahmen von Zeit, Party, Population und Konditionalen, Swipe-Abweichung. C mit Beweislastumkehr: Narrator-Unterbrechungen ohne Engine-Ereignis (2 von 61) würden als Ankunft gebucht, wenn die Abweichung nicht erkannt wird. |
| Entfernbare Komplexität | gering: ein Zweig der Ankunftsnachweise für bekanntes Ziel mit geschlossenem PULSE; kein Modul |
| Ist ein Prototyp gerechtfertigt? | Für B nicht. Für einen vollständigen C-Prototyp mit Kanonänderung derzeit nicht, weil die Nachverluste, die er beheben soll, bei 0 liegen. Gerechtfertigt ist die **begrenzte Grundlagenarbeit G1–G3**; sie bleibt im heutigen Kanon. |

### Begrenzte Grundlagenarbeit G1–G3

Kein Auftrag, nur ein Vorschlag:

**G1 Planner.**
- Regeln und Beispiele für „visit / walk up to / walk back in the morning / leave the store“: Das ist ein GO zum benannten Ort, nicht zur Szene. Betroffen sind 4 der 6 aktuellen Fehler und 12 der 27 insgesamt.
- „Ich halte vor der Tür / an der Schwelle“ heißt Annäherung an das Tor ohne Eintritt.
- Eine Absichtserklärung im Gespräch oder eine erfragte Zustimmung ist noch kein Aufbruch. Das betrifft 3 von 3 falsch positiven Fällen.

**G2 Halteidentität bei offenem PULSE.**
- Bei offenem PULSE in einem Reiseframe legt die Engine bei der Autorisierung einen Halt auf dem Wegstück fest: Kennung, Elternort und Wegkante. Er wird am Spielerzug gespeichert, also swipe-fest.
- Die Engine legt den Halt erst an, wenn die Narration ihn zeigt. Den Namen gibt die Narration.
- Zielt auf 5 der 14 Szenenablehnungen.

**G3 Szenenzuordnung aus dem gespeicherten Zug.**
- Personen am Ziel einer lokalen Annäherung gehören zum aktuellen Ort.
- Personen auf dem Weg einer Fortsetzung gehören zum Wegstück oder Halt.
- Zielt auf 3 der 14 Szenenablehnungen.
- *Präzisierung (§9):* Nachgelesen sind es eine Person am Ziel, die vor dem `arrive` gemeldet wurde, und zwei plannerbedingte Fälle. Umgesetzt und geprüft ist G3 in der [G2/G3-Entscheidungsvorlage](AVERETH_G2G3_SZENENAUTORITAET_ENTSCHEIDUNG.md).

### Konkrete Abbruch- und Erfolgskriterien

1. **B nicht weiterverfolgen**, solange im aktuellen Band eine dieser Grenzen überschritten ist: Planner-Fehler > 5 % der Bewegungsabsichten oder falsch positiv > 1 % der GO-Züge. Heute liegen die Werte bei 7,1 % und 1,2 %.
2. **G1:**
   - Die Prüfmenge besteht aus den 6 Fehlern des aktuellen Bands, den 79 richtig eingeordneten Bewegungsabsichten und 76 Zügen ohne Bewegung.
   - Erfolg: mindestens 4 von 6 behoben, 0 neue falsch positive Fälle und keine Verschlechterung bei den 79 richtigen.
   - Sonst abbrechen und die Planner-Fassung behalten.
   - Für die Prüfung braucht es rund 160 Planner-Aufrufe; das erfordert eine gesonderte Kostenfreigabe.
3. **G2/G3:**
   - Rein offline werden die 14 Szenenablehnungen nachgespielt.
   - Erfolg: mindestens 7 der 8 Zielfälle mit richtigem `at` angenommen. *Präzisierung:* Von den 8 sind 6 durch die Engine bestimmbar; die 2 plannerbedingten müssen abgelehnt bleiben, sonst stünde eine Person am falschen Ort.
   - Dabei muss gelten: 0 Änderungen in der modernen Replay-Kette (293 Fälle) außer diesen, 0 offene Abweichungen im historischen Replay und keine einzige Person an einem falschen Ort.
   - Sonst abbrechen.
4. **Kanonfrage C (Beweislastumkehr)** nur wieder öffnen, wenn nach G1–G3 in zwei natürlichen Läufen mindestens 3 bewegungsbedingte Verluste je 100 GO-Schritte auftreten: Ankunft verloren, Person an falscher Szene oder unbestätigte Ankunft. Sonst bleibt A.
5. **Allgemein:** Zeigt sich, dass ein Schritt Fehler nur von der Extraktion in den Planner verschiebt, wird er abgebrochen und A beibehalten. Das gilt etwa für neue falsch positive Fälle oder neue fehlende GOs.

## 8. Reproduktion

[`phase1_planner/README.md`](phase1_planner/README.md) enthält die Befehle. Das Ergebnis ist mit der hier berichteten Auswertung identisch; die Einzelzuordnung steht in [`labels.csv`](phase1_planner/labels.csv). Die Originale sind unverändert, es wurden keine Modellaufrufe gemacht.

Die Entscheidung über G1–G3, über die Kanonfrage und über eventuelle Modellproben treffen Nutzer, GPT und Claude gemeinsam.

## 9. Präzisierung (AP1, 29.11.2026)

**Technische Ankunftsverluste und räumliche Divergenzen sind zwei verschiedene Größen.**
- Technischer Verlust: Die Bewegung war richtig autorisiert, die Narration erzählt die Ankunft, Extraktion oder Engine verlieren sie. Das kam 14-mal vor, alle bis .235; seit .241 sind es 0.
- Räumliche Divergenz: Die Narration zeigt Alaric an einem anderen Ort als der mechanische Zustand, gleich aus welchem Grund. Für das Spielgefühl zählt diese Größe. Plannerbedingte Fälle wie User18 T36 gehören ausdrücklich dazu.

Räumliche Divergenzen im Band .261–.268, einzeln gelesen:

| Lauf | Zug | Eingabe | Narration | Zustand | Ursache |
|---|---|---|---|---|---|
| e-rank-263 | T14 (Folge T15) | „I visit the local outfitter …“ | im Laden zwei Straßen weiter | Gildenhalle | Planner: fehlender GO (stille Divergenz, kein `arrive` gemeldet) |
| narrator-ab-265 | T47 (zwei Arme) | „I walk up to the man at Hargun & Sons …“ | an Harguns Ladentisch | Marktviertel | Planner: fehlender GO (`arrive:no_go`) |
| narrator-ab-265 | BRepeat04 T28 | „I walk to the entrance of the catacombs …“ | oben an der Kapelle | `l1_s1` | Planner: lokal statt Wechsel (`arrive:no_go`) |
| User17 .263 | T11 | `*i enter the dungeon*` | in der Halle des Dungeons | davor | Planner: falsche Zielidentität (`passage`) |
| User18 .265 | T36 | `*i follow the directions and look for him*` | draußen auf der Straße zum Mühltor | Gildenhalle | Planner: lokal statt Wechsel (stille Divergenz) |
| User19 .268 | T11 | `*i walk down the steps*` | in Mossback Warrens | Höhle unter der Gabelung | Narrator: erfundene Verbindung; die Engine korrigiert |

Das sind 6 Narrationen: 5 durch den Planner, 1 durch den Narrator, 0 technisch.

**Verfehlte Absicht ohne Divergenz:** In 3 Zügen stimmen Narration und Zustand überein, aber die Absicht des Spielers wurde nicht umgesetzt:
- .264 T10, falsch positiv: drinnen statt vor der Tür.
- ortsidentitaet-264 T12: Auch der Narrator blieb am Schrein.
- fundament-262 T11: Der Händler wurde als Stand auf dem Markt erzählt.

**Widerspruch in §5 (63 von 77 gegenüber „11“):** Richtig sind 63 von 77 erreichten Zielen und 14 nicht erreichte (10 Zwischenhalte, 4 ohne Wechsel). Die „11“ in §6 war ein Rechenfehler und ist korrigiert.

**Grenzen der Auswertung:**
- **Vorfilter:** Klassifiziert wurden nur die 351 vorgefilterten Züge. Stille Divergenzen ohne Bewegungswort, ohne GO und ohne Ablehnung können fehlen; e-rank T14 und User18 T36 fand der Vorfilter nur über das Bewegungswort.
- **Deduplikation:** Sie läuft pro Planner-Entscheidung. A/B-Arme mit gemeinsamem Planner zählen einmal, ihre unterschiedlichen Narrationen also nicht. Die Narrator-Divergenz in BRepeat04 tauchte deshalb erst in der Präsenzauswertung auf; Divergenzraten pro Narration sind eher zu niedrig.
- **Bänder:** Sie fassen Builds mit verschiedenen Planner- und Narrator-Fassungen zusammen. Innerhalb von .261–.268 liegen .262 bis .268. Die Raten sind Bandmittel, keine Werte eines einzelnen Builds.
- **Datenbasis:** Die natürlichen Originale reichen bis .268. Für .269 gibt es nur Offline-Replays, keine persönliche Abnahme.
