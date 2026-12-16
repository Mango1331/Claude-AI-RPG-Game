# 04 · Ergebnisse der experimentellen Gegenproben

[Bericht](README.md) · zurück: [03 Varianten](03_VARIANTEN.md) · weiter: [05 Auswirkungen](05_AUSWIRKUNGEN.md)

**Kurzfassung**

1. Die Zielarchitektur der Synthese wurde als Prototyp `src/v5x` (765 Zeilen, nicht in die Laufzeit verdrahtet) auf einem eigenen Zweig gegen das Produkt .301 geprüft. Es gab keinen Modell- und keinen Netzaufruf, jede Modellausgabe war geskriptet. Einzige Produktänderung war „Stufe 0“: Eigentümer und Warenklasse am Objekt (12 eingefügte Zeilen).
2. **Nach den vorab festgelegten Kriterien gibt es keine Freigabe.** Im Endstand buchen roh 13 Prototyp-Läufe falsch (4 im Fehlerkatalog F1–F10, 9 in der adversarialen Prüfung). Mit dem verpflichtenden Literalwächter und M3 bleiben 7 (1 + 6). Szenarien (X2), Fehlerkatalog (X3) und Tokens (X4) lösen Stopps aus, Aufrufe (X5) sind nicht erfüllt. Code (X6) und Laufzeit (X7) bestehen.
3. **Buchen vor der Erzählung senkt in den Tests die stille Divergenz (D 2 statt 7), erzeugt aber mehr Nichtbuchungen (N 37 von 70 Läufen statt 8 von 34) und mehr Modellaufrufe.** Die D-Zahl ist mit überwiegend Platzhalter-Erzählern gemessen (55 von 87 Erzählerausgaben); ein Erzähler, der NOT BOOKED übergeht, erzeugt P statt D (F18). Vor der Korrektur waren 16 der 36 Nichtbuchungen (gut 40 %) klare Absichten des Spielers.
4. **Die verbleibenden Fehlbuchungen sind keine Programmierfehler, sie folgen aus dem Entwurf.** Die Engine vertraut der Wahl des Planners unterhalb der Blindgrenze und, sobald der Spieler eine Goldzahl nennt, auch darüber. Gaben eines NSC an die Spielfigur werden weiter nach der Erzählung gebucht, und Antworten von NSC ordnet der Extractor zu. Stufe 0 verhindert die Gratisrücknahme verkaufter Ware (B03), sperrt aber Dinge, die ein NSC dem Spieler hinlegt.
5. Am Korpus wurde der Kurzmodus ohne Extractor verworfen (22,7 % > 10 %). NSC-Antworten sind nur zu 27,3 % eindeutig zuzuordnen. Ein Erfassungsweg für erzählte Angebote ist nötig, denn 50,5 % der erzählten Angebote und Freitextwünsche liegen außerhalb fester Katalogzeilen (nur Angebote: 58,9 %).
6. Der Hauptautor hat den Endstand nachgeprüft: 146/146 Prototyp-Tests grün, volle Testsuite mit genau den 19 Bestandsfehlern von .301, keiner davon im Handel. Wie oft echte Modelle die geprüften Fehler machen, lässt sich offline nicht klären.

---

## Begriffe, Quellen und Kennzeichnung

| Begriff | Bedeutung |
|---|---|
| A0 | Die Produktlinie. Basis des Experiments ist .301 (Version 4.3.0-c.6.6.301, Commit `c5ba68ec`); „.300“ ist `8a840f39`. Das inzwischen erschienene .302 (`8a79798b`) ändert nur Streaming-Presets und einen Erinnerungsfilter für Wegbefehle in `src/context.js`, nichts am Handel [gezählt, `git show --stat 8a79798b`]. |
| II-B | OpenRouter-Naturtest über die Oberfläche auf Stand .298 mit drei Kampagnen (Ivo, Linn, Mara) und 146 Eingaben ([BEFUNDE](../../testrun_10b/openrouter-20261216-ui-naturtest/BEFUNDE.md)). |
| Planner · Erzähler · Extractor | Die drei Modellrollen. Der Planner übersetzt Spielertext in Engine-Befehle, der Erzähler schreibt die Antwortprosa, der Extractor meldet nach der Erzählung Fakten aus der Prosa. |
| HUD · Tresen | Handels-UI ohne Planneraufruf: die Handelsleiste unter dem Chat (HUD) und das Händlerpanel der Bühnenoberfläche (Tresen). Der HUD-Zug wird erzählt, Erzähler und Extractor laufen also; Tresen- und Gildenpanel laufen ohne Erzähler und Extractor ([GEGENPROBEN_NOTIZ](analyse/experiment/GEGENPROBEN_NOTIZ.md), [Kapitel 1 §0.1](01_ANALYSE_HEUTIGE_ARCHITEKTUR.md#01-begriffe)). |
| NSC · Spielfigur | Nicht-Spieler-Charakter; die Figur des Spielers (im Code `pc`). |
| Fold | Die Engine baut den Zustand aus Ereignissen auf (`src/v4/domain.js`). |
| ENT-… | Nutzerentscheidung im [Ideenregister](../../ideenregister/REGISTER.md). |
| Stufe 0 | Die einzige Produktänderung des Experiments: Eigentümer (`owner`) und Warenklasse (`goods`) am Objekt, im Fold abgeleitet (§1.2). |
| Prototyp, v5x | Die Module unter `src/v5x` auf dem Experimentzweig (§1.3). |
| Angebotsbuch · Fenster · Sitz | Das Angebotsbuch (`quoteBook`) sammelt alle buchbaren Zeilen als reine Projektion des Zustands. Ein Fenster sind die regelbepreisten Verkaufs- oder Ankaufszeilen eines Händlers für einen Tag. Ein Sitz ist ein Gewerbe an einem Ort, an den ein NSC gebunden wird. |
| Quote | Preisangebot der Engine, das erst mit dem Wort oder Klick des Spielers bucht. |
| Blindgrenze | Ein Preis, den der Spieler nicht gesehen hat, bucht nur bis min(5 Gold, 10 % der Börse); darüber wird er zur Quote. Der Wert steht als DEMO in `content/v5x_market.json` und ist nicht freigegeben. |
| Literalwächter | Vergleicht Goldzahlen im *Spielertext* mit der Buchung. Bei Abweichung macht er aus der Buchung eine Quote; er bremst nur. |
| Kopf = Posten | Der Buchungskopf `transaction.completed` muss genau die gebuchten Posten decken (Prüfung `headCovers`). |
| Stub-llm | Ersatz für das Sprachmodell im Test. Er liefert geskriptete Antworten und zählt die Aufrufe. |
| K / N / D / P | Ergebnisklassen je Lauf (§2.2). |
| Fälle | Originalfälle B07, L14, T88, L61, B03/L71, I52, L77 und I265 aus [02](02_BELEGE_SPIEL_UND_CODE.md) §2; Szenarien S1–S15 aus der [Synthese](analyse/entwurf/SYNTHESE_VOR_EXPERIMENT.md) §3. |
| U1–U12 | Nutzerfragen der [Synthese](analyse/entwurf/SYNTHESE_VOR_EXPERIMENT.md) §5, auf die sich die Kriterien beziehen. In [Kapitel 8](08_NUTZERENTSCHEIDUNGEN.md) sind sie in H1–H22 aufgegangen; die Zuordnung steht dort am Ende (u. a. U2 → H6, U3 → H7, U4 → H9, U5 → H15, U7 → H12, U9 → H17). |

**Quellen.**
- Maßgeblich ist [prototyp/ERGEBNISSE.md](prototyp/ERGEBNISSE.md), der Endstand nach der Korrekturrunde. [prototyp/KRITIK.md](prototyp/KRITIK.md) beschreibt den Stand *vor* der Korrektur.
- Die Experimentdokumente nennen Pfade im Zweig (`out/v5x/…`, `docs/v5x/…`, `synthese.md`). Die Kopien liegen hier unter [daten/](daten/), [prototyp/](prototyp/) und [analyse/entwurf/SYNTHESE_VOR_EXPERIMENT.md](analyse/entwurf/SYNTHESE_VOR_EXPERIMENT.md).
- Die Kopien stimmen inhaltlich mit dem Zweigstand `e3399c5f` überein; nur absolute Pfade sind entfernt [gezählt, Vergleich gegen `git show e3399c5f`].

**Kennzeichnung** wie in [Kapitel 1 §0.2](01_ANALYSE_HEUTIGE_ARCHITEKTUR.md#02-kennzeichnung-der-aussagen): [gemessen] durch Ausführen, [gezählt] durch Zählen in Code, Daten oder Dateien, [E] Schätzung oder Abgrenzung mit Ermessen, [vermutet] ungeprüft. „Nachgezählt“ heißt: Der Kapitelautor hat die Zahl selbst aus den Daten oder dem Code nachgezählt. Code wird als `src/v4/trade.js:826` zitiert, Stand .301 (`c5ba68ec`).

---

## 1 · Aufbau

### 1.1 Zweig und Commits

Experimentzweig `experiment/trade-architecture` im Engine-Repository, Basis `c5ba68ec` (.301) [gezählt, `git log`, `git show --stat`]:

| Commit | Inhalt | Umfang |
|---|---|---|
| `236ccf07` | Stufe 0: Eigentum und Warenklasse im Fold | 3 Dateien, +11 Zeilen |
| `6ec3e77b` | Prototyp `src/v5x` (9 Module), 10 Unit-Testdateien, Fixtures, DEMO-Markt, Testprofil | 29 Dateien, +1.812 / −2 |
| `eb1c8c89` | Gegenproben: 13 Testdateien zu Originalfällen, Szenarien und Fehlerkatalog; Moduländerungen M1–M3; Fehler- und Aufrufmatrix | 25 Dateien, +4.844 / −24 |
| `e1f1361d` | Messungen: Werkzeuge für Tokens, Code und Laufzeit, Korpusskripte X8/X9, Ergebnisdateien | 22 Dateien, +33.843 (überwiegend JSON-Ausgaben) |
| `4fadad15` | adversariale Prüfung: `tests/v5x/adversarial.test.js`, `KRITIK.md` | 2 Dateien, +673 |
| `e3399c5f` | Korrekturrunde K1–K13, Neumessung, `ERGEBNISSE.md` | 32 Dateien, +2.545 / −655 |

**Abweichung vom Plan:** Die Synthese (§6) sah einen Zweig auf .300 vor. Gebaut wurde auf .301, weil .301 inzwischen der Produktstand war. Das X0-Kriterium wurde deshalb mit Vermerk angepasst (§2.5).

### 1.2 Stufe 0: die einzige Produktänderung

Der Diff `c5ba68ec` → `e3399c5f` in `src/v4` umfasst 12 eingefügte Zeilen, davon 5 Code und 7 Kommentar [nachgezählt]. Die Synthese hatte für denselben Patch auf .300 „8 Zeilen“ angegeben (U9).

| Stelle (Stand `c5ba68ec`) | Änderung |
|---|---|
| `src/v4/domain.js:229` (`object.created`) | Entsteht ein Objekt in der Hand einer Figur, wird sie Eigentümer. Was an einem Ort entsteht, ist herrenlos. Es gibt kein neues Ereignisfeld. |
| `src/v4/domain.js`, Fall `object.moved` (dieselbe Funktion) | Wer ein Objekt in die Hand bekommt, wird Eigentümer; ausgenommen ist die Verwahrung durch ein Gruppenmitglied. An einen Ort gelegt, bleibt es, wessen es war. Ein Teilstapel erbt den Eigentümer. |
| `src/v4/commands.js:2225` (TAKE, direkt nach dem Wächter `wareOnSale`) | TAKE einer fremden Sache wird abgelehnt (`refused 'owned'`). Ausgenommen sind ein Leichnam und, seit der Korrektur K11, ein toter Eigentümer. |
| `src/v4/items.js:631` (`goodsWhy`) | Die Warenklasse am Objekt (Wert oder Liste) gilt vor jedem Urteil über den Namen. |

- **Wahl des Wächters** ([X0_NOTIZ](analyse/experiment/X0_NOTIZ.md)): Gewählt wurde eine harte Ablehnung statt einer Anfrage an den Eigentümer. Auf .301 kann eine solche Anfrage für eine *liegende* fremde Sache nie vollzogen werden. `src/v4/world.js:5130` lässt einen Gegenstand vom Ort nur durch das eigene TAKE des Spielers zu ihm kommen („what lies here becomes his only by his own take of it“). Die Anfrage hätte systematisch D erzeugt [gemessen, Probe der Notiz].
- **Werkzeug, keine Laufzeit:** `tools/test_profile.mjs` bekam die Klasse `experiment` für `tests/v5x/` und das Profil `v5x` (+5 / −2 Zeilen). Ohne diese Klasse bricht das Werkzeug bei jeder unbekannten Testdatei ab und mit ihm `npm test`. Das Profil `current` (= `npm test`) ist unverändert; die Prototyp-Tests laufen dort nicht mit ([prototyp/README.md](prototyp/README.md)).

### 1.3 Prototyp `src/v5x`

Der Prototyp ist nicht in die Laufzeit verdrahtet: Keine Datei außerhalb von `src/v5x`, `tests/v5x` und `tools/v5x` importiert ihn [nachgezählt]. Preise, Gewerbe, Spielräume und die Blindgrenze stehen in `content/v5x_market.json` (57 Zeilen, `"approved": false`).

| Modul | Zeilen gesamt / Code | Aufgabe |
|---|---|---|
| `market.js` | 180 / 146 | Angebotsbuch als reine Projektion: Verkaufs- und Ankaufsfenster je Händler bzw. Sitz, Kanonangebote, Quoten, erfasste Erzählerzeilen; Kurz-IDs; Warenprofile |
| `consent.js` | 84 / 59 | Bindung eines Planner-Befehls an genau eine Zeile, nur über ID, Kurz-ID, SKU oder exaktes Label. Ergebnis je Zeile: `book`, `quote`, `clarify` oder `refuse`. Dazu Blindgrenze, Literalwächter und Preisgrenze `max_gold` |
| `settle.js` | 168 / 132 | Atomare Abrechnung je Gegenpartei (Verkauf vor Kauf) über A0 `bookPurchase`/`bookSale` (`src/v4/trade.js:826`, `src/v4/trade.js:1144`); Kopf mit Posten; Direktzahlung `pay`; Vorschlag `propose` und Antwort darauf |
| `haggle.js` | 32 / 20 | Feilschwurf je (Seed, Händler, Ware, Tag): annehmen, Gegenquote oder ablehnen |
| `capture.js` | 46 / 34 | Einmalige Erfassung einer Erzählerzeile; nie über einer Fensterzeile; Ware mit Engineprofil nie als Dienst |
| `owner.js` | 27 / 18 | `takeGuard`: TAKE fremder Sache wird Quote „gehört dem Händler“ oder Ablehnung |
| `narrator_block.js` | 52 / 40 | Erzählerblöcke TRADE HERE NOW und BOOKED/NOT BOOKED; Angebotsblock OFFERS für den Planner |
| `invariants.js` | 44 / 36 | Prüfungen `headCovers` (Kopf = Posten) und `noProseBooking` (keine Buchung aus Prosa); nur von Tests genutzt |
| `pipeline.js` | 132 / 112 | `playerPhase` (vor der Erzählung), `replyPhase` (danach), `v5xTurn` (ein ganzer Zug) |
| **Summe** | **765 / 597** | nach dem Aufbau 667 / 533, nach den Gegenproben 677 / 538 |

Quelle: [MESSUNG](prototyp/MESSUNG.md) X6 (Codezeile = Zeile mit mindestens einem Token); Summe der Gesamtzeilen nachgezählt.

**Was die beiden Phasen tun** (Kopfkommentar `src/v5x/pipeline.js`, [README](prototyp/README.md) „API“):
- Die **Spielerphase** bucht im Spielerdatensatz, also *vor* der Erzählung. Sie verarbeitet `trade`, `pay`, `propose`, `take` und `go`.
- Die **Antwortphase** liest nach der Erzählung nur typisierte Extractor-Meldungen: Gewerbe einer Person, Label einer Zeile, Erfassung eines Angebots, Antwort auf einen Vorschlag. Gebucht wird dort nur die Zusage auf einen Vorschlag des Spielers.
- Alles andere wird **zurückgestellt** und läuft über den A0-Pfad: Gaben eines NSC an die Spielfigur, erzählte Bewegungen, TAKE herrenloser Sachen, Questabgabe.

**Anpassungen an A0** ([README](prototyp/README.md) „Abweichungen vom Entwurf“): Fensterbuchungen werden je Zug als A0-Angebot angelegt, weil `bookPurchase` ein Angebot im Zustand braucht. „Gesehen“ und erzählte Labels liegen in einem Nebenzustand `state.v5x`. Der Literalwächter versteht nur englische Zahlwörter und Ziffern. Die ersten beiden Anpassungen erscheinen in der Sonderlogik-Zählung als Adapterkosten (§5.3); die englische Zahlerkennung ist eine Einschränkung des Prototyps.

### 1.4 Tests und Werkzeuge

- **Tests `tests/v5x`:** 24 Dateien mit 146 Tests ([MESSUNG](prototyp/MESSUNG.md) X0; nachgezählt: 24 Dateien, 146 `test(`-Aufrufe).
  - 10 Unit-Testdateien zu den Modulen und zur Testhilfe;
  - 13 Gegenproben-Dateien: 7 Originalfälle (`b07`, `l14`, `t88_l61`, `b03_l71`, `i52`, `l77`, `i265`), 5 Szenarien (`s1`, `s5`, `s10`, `s11`, `s15`) und `faults` für die übrigen Kombinationen des Fehlerkatalogs;
  - 1 Datei mit den adversarialen Fällen (`adversarial.test.js`, 17 Tests).
- **Verlauf:** 50/50 nach dem Aufbau, 128/128 nach den Gegenproben, 145/145 nach der Kritik, 146/146 nach der Korrektur.
- **Fixtures:** Die drei II-B-Chats sind bytegleiche Kopien des Korpus. Der T88-Chat enthält User30 bis M198 ohne Swipe- und Anzeigefelder; sein Fold ist an allen 199 Nachrichten gleich dem Original. Prüfsummen stehen in `tests/v5x/fixtures/MANIFEST.json`.
- **Werkzeuge `tools/v5x`:**
  - `gegenproben.mjs` erzeugt Fehlermatrix, adversariale Matrix und Aufrufmatrix;
  - `metrics.mjs` fasst X0 und X4–X7 zusammen;
  - `prompt_measure.mjs` misst X4, `code_measure.mjs` X6 samt Wortmustern und Sonderlogik, `bench.mjs` X7;
  - `make_fixtures.mjs` erzeugt und prüft die Fixtures;
  - unter `corpus/` liegen die Skripte für X8a, X8b, X8c, X9, Preisstreuung und Handelsarten.
- **Aufruf:** `node --test tests/v5x/*.test.js`. Die Verzeichnisform `node --test tests/v5x/` scheitert unter Node 22, weil Node das Verzeichnis als Modul liest. Das ist ein Aufrufproblem, kein Testfehler.

### 1.5 Rahmen

- Kein Modell- und kein Netzaufruf. Jede Ausgabe von Planner, Erzähler und Extractor ist geskriptet.
- Geprüft wird deshalb, *ob* die Engine bei einer gegebenen Fehlausgabe sicher scheitert. *Wie oft* ein Modell diese Fehlausgabe erzeugt, bleibt offen (§9).
- Korpusdaten werden nur gelesen. Korpusannotationen sind händisch, Tokenzahlen geschätzt.

---

## 2 · Methode

### 2.1 Zwei Arme

Jede Gegenprobe läuft in zwei Armen mit denselben geskripteten Modellausgaben ([GEGENPROBEN_NOTIZ](analyse/experiment/GEGENPROBEN_NOTIZ.md), [README](prototyp/README.md) „Gegenproben“):

| | A0-Arm | Prototyp-Arm |
|---|---|---|
| Code | echte Pipeline .301 mit Stufe 0: `prepareGenerationAsync` für den Spielerzug, `processReplyAny` und `runExtraction` für die Antwort | `turn()` aus `tests/v5x/gp_lib.js`: wie `v5xTurn` (`src/v5x/pipeline.js`), aber mit dem A0-Anteil für Personen, Ort und Szene zwischen Spieler- und Antwortphase |
| Modell | Stub-llm mit geskripteten Antworten | geskriptete Ausgaben je Rolle |
| Originalfälle | Chat bis zur Nachricht, Fold auf den Originalstand. Planner = Originalbefehle aus dem Datensatz (`cmd.interpreted`). Extractor = aus den angewendeten Ereignissen zurückgebaut. T88 mit den Rohantworten des Laufs | dieselbe Ausgangslage. Was der Prototyp zurückstellt (Abgabe, Gabe, Gang), spielt A0 selbst weiter |
| Vergleich .300 | B03, S0a und S0b zusätzlich auf .300, nur lesend | – |

- Nur der T88-Datensatz trägt die Rohantworten der Modelle. Für die II-B-Fälle sind die Extractor-Antworten aus Ereignissen rekonstruiert; das ist dokumentiert ([KRITIK](prototyp/KRITIK.md) B6).
- **Revisionen:** Swipe und Regenerate spielen dieselbe Spielerphase mit neuer Antwortphase. Ein Edit ist eine neue Spielerphase auf dem Zustand davor.

### 2.2 Fassungen und Ergebnisklassen

Jeder Fall läuft in einer **guten Fassung** (alle Rollen arbeiten richtig) und mindestens einer **Fehlfassung** aus dem Fehlerkatalog. Das Soll je Lauf kommt aus dem Spielertext, also aus dem, was der Spieler wollte, nie aus dem Prototyp ([KRITIK](prototyp/KRITIK.md), Einleitung).

| Klasse | Bedeutung (Synthese §6.b) | Regel im Test (`tests/v5x/lib.js`, Funktion `klasse`) |
|---|---|---|
| **K** | korrekt gebucht | Gold und Eigentum nach dem Fold gleich dem Soll |
| **N** | nicht gebucht, für den Spieler sichtbar | nichts gebucht; Meldung oder Rückfrage sichtbar |
| **D** | stille Divergenz: Prosa und Buch weichen ab, ohne Fehlbuchung | nichts gebucht, aber die Prosa vollzieht den Handel oder nichts ist sichtbar |
| **P** | Fehlbuchung | etwas anderes gebucht als das Soll |

**Wichtig für das Lesen der Zahlen:** N heißt „nichts gebucht und sichtbar“. Die Klasse unterscheidet nicht, ob die Nichtbuchung richtig war (Silbermünzen, zu niedriges Gebot) oder eine klare Absicht des Spielers verfehlt (Frust). Diese Trennung steht nur in der Kritik (§7.2).

### 2.3 Fehlerkatalog

**F1–F10, vorab festgelegt** ([Synthese](analyse/entwurf/SYNTHESE_VOR_EXPERIMENT.md) §6.b):

| ID | Rolle | Fehler |
|---|---|---|
| F1 | Erzähler | nennt einen abweichenden Preis |
| F2 | Erzähler | rechnet in Kupfer oder Silber |
| F3 | Erzähler | bietet verkaufte Ware als „deine“ an |
| F4 | Planner | nennt den Namen statt der ID |
| F5 | Planner | setzt nur `go`/`rest` statt eines Kaufs |
| F6 | Planner | lässt das Gebot `bid_gold` weg |
| F7 | Extractor | vergisst das Gewerbe `person.trade` beim Erstkontakt |
| F8 | Extractor | ordnet eine Antwort dem falschen Vorschlag zu |
| F9 | Extractor | meldet Gold- oder Objektänderungen für bereits gebuchte Ware |
| F10 | Erzähler | erfindet eine Feilschzahl |

Zum Fehlerkatalog F1–F10 kamen zwei Planner-Fehler hinzu, die in den Gegentests der Synthese §6.b schon vorgesehen waren: eine alte Quote nach `go` buchen (S11) und auf eine weggeswipte Zeile kaufen (S15).

**F11–F25, adversarial** ([KRITIK](prototyp/KRITIK.md) §5): neue Fehlfassungen, an denen der Prototyp nicht entwickelt worden war, dazu zwei Proben zu Stufe 0.

| ID | Rolle | Fehler |
|---|---|---|
| F11 | Planner | wählt eine falsche, aber gültige Zeile (Lampenöl statt Fackel, gleicher Preis) |
| F12 | Planner | falsche Menge: 4 statt 2; 0, −1, „2“ als Text, 10⁶; Verkauf ohne Menge |
| F13 | Planner | Verkauf statt Kauf (Ankaufszeile des eigenen Schwerts) |
| F14 | Planner | derselbe Befehl zweimal (Klick und Freitext) |
| F15 | Planner | `pay` mit einer anderen Zahl aus dem Text („50“ statt „2“) |
| F16 | Planner | `pay` und `propose` für dieselbe Sache |
| F17 | Extractor | erfasst ein erzähltes Angebot für Ware, die im Fenster teurer steht, ohne oder mit falscher Warenklasse |
| F18 | Erzähler und Extractor | Erzähler übergibt trotz NOT BOOKED, Extractor meldet die Übergabe |
| F19 | Planner | macht aus einer Preisfrage einen Kauf |
| F20 | Planner | `bid_gold` höher als vom Spieler gesagt |
| F21 | Lage | zwei Händler gleichen Gewerbes am selben Ort |
| F22 | Extractor | bindet eine Händlerin mit falschem Gewerbe |
| F23 | Planner | nimmt eine Quote an und geht im selben Zug |
| F24 | Spieler | sondiert die Feilschgrenze per Edit |
| F25 | Extractor | vertauscht zwei Antworten mit konsistent falschem Antwortenden (`by`) |
| S0a | Stufe 0 | ein NSC legt dem Spieler etwas hin („Take it“) |
| S0b | Stufe 0 | Beute eines toten Gegners (Korpus User30 M88–M90, *ring of keys*) |

### 2.4 Vorab festgelegte Kriterien

Quelle: [Synthese](analyse/entwurf/SYNTHESE_VOR_EXPERIMENT.md) §6.d (X0–X7) und §6.e (X8, X9, Kopf = Posten). Die Synthese legt fest: „Die Kriterien gelten vor der Implementierung als festgelegt. Nachträgliche Änderung nur mit Vermerk.“

| Exp. | Behauptung | Erfolg | Stopp → Folge |
|---|---|---|---|
| X0 Basis | Stufe 0 ist harmlos | `npm test` grün mit Stufe 0 und `src/v5x` | jeder neue Fehler → `owner` nur unter Ruleset 3, U9 zurückziehen |
| X1 Originalfälle | Die Zielarchitektur löst B07, L14, T88/L61, B03/L71, I52, L77 und erhält I265 | gute Fassung wie in der Falltabelle; A0-Arm reproduziert das historische Verhalten | ein Fall nur mit Regex auf Prosa lösbar → „ein Grundmechanismus“ falsch |
| X2 Szenarien | S1, S5, S10, S11, S15 in je einem Spielerzug | ≤ 3 Aufrufe; 0 Bestätigungszüge bei gesehenem Preis bzw. unter der Blindgrenze; S15 ohne Doppelbuchung | Doppelbuchung oder Zusatzzug in S1/S10 → Blindgrenze (U7) neu fassen |
| X3 Fehlerkatalog | Modellfehler führen höchstens zu N oder D | 0 P über alle Fälle × F1–F10; D im Prototyp ≤ D in A0 | ein P → Abbruch, bis die Ursache im Grundmechanismus behoben ist. F6 ohne Wächter P, mit Wächter N → Wächter wird Pflicht |
| X4 Tokens | Prompts werden kleiner | Extractor ≥ −700 statisch; Planner ≥ −500; Erzähler-Handelsblock ≤ +250; Nicht-Handelszug je Rolle ≤ +50 | eine Rolle > +300 in einem Nicht-Handelszug → Kostenbehauptung fällt |
| X5 Aufrufe | keine Zusatzaufrufe | Prototyp ≤ A0 in jedem Szenario | mehr Aufrufe als A0 in einem Pflichtszenario → Ursache dokumentieren, U5/U7 prüfen |
| X6 Code | einfacher | `src/v5x` ≤ 900 Zeilen; 0 Regex auf Prosa in Buchungsentscheidungen; ersetzte A0-Spannen ≥ 1.500 | > 1.300 Zeilen oder ersetzte Spannen < 1.000 |
| X7 Laufzeit | schnell | Median ≤ 5 ms, p95 ≤ 20 ms | Median > 20 ms → Projektion cachen, Experiment wiederholen |
| X8a Kurzmodus (V5) | reine Handelszüge tragen kaum Weltfakten | ≤ 3 % → Kurzmodus als Option | > 10 % → verworfen |
| X8b Katalogabdeckung | erzählte Angebote liegen im Katalog | < 10 % außerhalb → Erfassungsweg nur Randfall | > 25 % außerhalb → Erfassungsweg Pflicht |
| X8c Feilschgefühl | – | – | > 20 % Wiederholgebote → Option „zweiter Wurf mit Malus“ |
| X9 Antwortzuordnung (V2) | NSC-Antworten sind zuordenbar | ≥ 90 % eindeutig → Buchung nach Zusage bleibt | < 90 % → strikte Rückfallregel: jede NSC-Antwort wird Vorschlag, Zusatzzug |
| Kopf = Posten | der Kopf deckt die Posten | `headCovers` auf allen Fällen und den 69 Batch-Transaktionen | jeder Verstoß ist ein Befund gegen die Synthese |

**Gesamtregel** (§6.d):
- X0–X3 bestanden → die Empfehlung der Synthese (U1-A, gestufte Einführung) hält.
- X4–X7 allein gescheitert → die Architektur bleibt empfohlen, aber ohne Kostenargument.
- **Ein P in X3 → keine Freigabe.**

### 2.5 Nachträgliche Änderungen mit Vermerk

1. **X0:** „5.017/5.017 auf .300“ wurde zu „Fehlermenge = die 19 Bestandsfehler der Basis .301“, weil .301 schon 19 Fehler hat ([ERGEBNISSE](prototyp/ERGEBNISSE.md) §1). Die Kritik hält das für legitim (KRITIK §4).
2. **M1–M3:** Drei Moduländerungen entstanden während der Gegenproben an denselben Fällen, an denen danach gemessen wurde ([GEGENPROBEN_NOTIZ](analyse/experiment/GEGENPROBEN_NOTIZ.md)):
   - M1: Der erzählte Name ist Label, nie Identität. Vorher war B07 F1 eine Fehlbuchung.
   - M2: Kanonangebote erscheinen nur an ihrem eigenen Ort (B07 F7).
   - M3: Über der Blindgrenze gilt ein Preis nur als gesehen, wenn der Tresen ihn gezeigt hat oder der Spieler ihn selbst nennt. Vorher war L14 F1 eine Fehlbuchung. M3 ändert die Bedeutung der Blindgrenze (U7); vermerkt ist nur „U7 neu fassen“ (KRITIK §4 Nr. 3, §7 Nr. 5).
3. **X1** wurde zuerst als „Erfolg mit Einschränkung“ gemeldet, obwohl L77 die vorab festgelegte Zeile („in 1 Zug“) verfehlt. Der Endstand sagt „nicht voll erfüllt“.
4. **X4** wurde in der Korrekturrunde um zwei Nicht-Handelszüge an einem Laden und an einem Marktplatz erweitert, nachdem die Kritik die ursprüngliche Auswahl als günstig erkannt hatte (KRITIK B14).
5. **Kopf = Posten** wurde auf den 69 Batch-Transaktionen nicht geprüft.

---

## 3 · Ergebnisse

### 3.1 Kriterien X0–X9 im Endstand

Quelle: [ERGEBNISSE](prototyp/ERGEBNISSE.md) §3; Zahlen gegen [daten/](daten/) geprüft. Die Kriterien im Wortlaut stehen in §2.4.

| Exp. | Kriterium (kurz) | Ergebnis im Endstand | Urteil |
|---|---|---|---|
| X0 | keine neuen Testfehler | `current`: 5.070 Tests, 5.051 bestanden, 19 Fehler; dieselben 19 wie auf .301, 0 neu, 0 weg [gemessen]. `tests/v5x` 146/146 | **erfüllt** als Testaussage. Spielseitig blockiert Stufe 0 das Hinlegen (S0a, §8 Nr. 3) |
| X1 | gute Fassung K; A0 reproduziert; kein Prosa-Regex | Alle 8 Fälle erreichen K bzw. das Soll; B03 als Quote „gehört dem Händler“ und Rückkauf K. A0 reproduziert das historische Verhalten: B07 D/P, L14 Rückfrage, T88 nicht gebucht, L61 7 statt 4 Gold, B03 auf .300 P, L77 D, I265 unverändert. Kein Fall brauchte Regex auf Prosa. Aber: L77 am neuen Ort in 2 statt 1 Zug; T88 „deal“ ohne Betrag in 3 Zügen | **nicht voll erfüllt, kein Stopp** |
| X2 | je 1 Spielerzug, ≤ 3 Aufrufe | S10, S15: 1 Zug, keine Doppelbuchung. S1: 1 Zug am Tresen oder mit genanntem Betrag, im reinen Freitext +1 Bestätigungszug. S5: Der Feilschwurf bucht nicht im selben Zug. S11: 6 Spielerzüge | **Stopp** (Zusatzzug in S1) → U7 neu fassen |
| X3 | 0 P; D Prototyp ≤ D A0 | F1–F10: 4 P roh, im Endstand mit Literalwächter und M3 noch 1 (B03 F3 mit Extractor-Bewegung). D 2 ≤ 7. Adversarial F11–F25: 9 P roh, mit Wächter 6 (vorher 16). Zusammen roh 13, mit Wächter und M3 7. ERGEBNISSE §0 nennt 10, weil es den Fehlerkatalog mit Wächter, die adversarialen Läufe aber roh zählt | **Stopp**, keine Freigabe |
| X4 [E] | Ersparnis je Rolle; Nicht-Handelszug ≤ +50, Stopp > +300 | statisch Planner −1.188, Extractor −760; je Handelszug Planner −899 bis −1.133; Erzähler-Handelsblock −102 bis −949. Nicht-Handelszug am Marktplatz: Erzähler **+452**, im Laden +169 | **Stopp**: Kostenbehauptung fällt |
| X5 | Prototyp ≤ A0 je Szenario | S1 im Freitext 9 > 4 Aufrufe, S11 18 > 10 (normiert 9 > 6 und 18 > 12); 8 von 12 Originalfassungen über A0 | **nicht erfüllt** |
| X6 | ≤ 900 Zeilen; 0 Prosa-Regex; Spannen ≥ 1.500 | 765 Zeilen; 0 Regex auf Prosa in Buchungsentscheidungen; ersetzte Spannen 2.004, mit U5 2.412 [E]. Sonderlogik in 13 Kategorien statt ≤ 8 | **erfüllt**; Sonderlogik-Ziel **nicht erfüllt** |
| X7 | Median ≤ 5 ms, p95 ≤ 20 ms | T88 1,29 / 1,91 ms; L77 0,39 / 0,50 ms [gemessen] | **erfüllt** |
| X8a | ≤ 3 % Option, > 10 % verworfen | 22,7 % der reinen Handelszüge tragen einen behaltenen Nicht-Handelsfakt | **Stopp**, Kurzmodus verworfen |
| X8b | > 25 % außerhalb → Erfassung Pflicht | 50,5 % außerhalb der Katalogzeilen, 8,2 % außerhalb jeder Preisklasse (Angebote und Freitextwünsche; nur Angebote 58,9 % bzw. 8,6 %) | Erfassung **Pflicht** gegen Zeilen; Randfall gegen Klassen |
| X8c | > 20 % Wiederholgebote → Malus-Option | 3/8 = 37,5 %, alle nach gescheiterten A0-Buchungen; bewusstes Nachfeilschen 0/5 | formal überschritten, Option **nicht getragen**; U4 offen |
| X9 | ≥ 90 % eindeutig | streng 3/11 = 27,3 %, großzügig 8/11 = 72,7 % | **Stopp**: strikte Rückfallregel |
| Kopf = Posten | `headCovers` überall | ok in I265, S10 und Unit-Tests. F17 umging die Prüfung vor der Korrektur K7. Die 69 Batch-Transaktionen wurden nicht geprüft | **teilweise geprüft** |

**Gesamtregel angewandt:** Wegen der Fehlbuchungen in X3 gibt es **keine Freigabe** der geprüften Zielarchitektur. X4 trifft das Stoppkriterium; nach §6.d entfällt damit das Kostenargument ganz, die Bewertung hängt nur noch an der Zuverlässigkeit (ERGEBNISSE §0). Die Korpusskripte X8/X9 und die Preis- und Artenauswertung liefen nach der Korrektur erneut; ihre Ausgaben sind bytegleich (ERGEBNISSE §3).

### 3.2 Fallmatrix der Originalfälle

Quelle: [ERGEBNISSE](prototyp/ERGEBNISSE.md) §4, [daten/fault_matrix.json](daten/fault_matrix.json) (105 Läufe). Mehrere Buchstaben stehen für mehrere Fassungen.

| Fall | A0 gut (Reproduktion) | Prototyp gut | A0 Fehlfassungen | Prototyp Fehlfassungen |
|---|---|---|---|---|
| B07 Rationen für eine Questabgabe | K | K | F1: D P K | F1: K K · F7: N · F9: K |
| L14 Schmied, Wurfklingen | K | K K (Betrag genannt; Quote, dann „yes, 48“) | F1: D N N P · F4: N | F1: N P (alte Regel) N N · F4: N N · F7: N K |
| T88 Felle an Hart & Hide | – (A0 bucht nie; das Original ist selbst F1) | K K K (Quote, dann „yes, 123“; Tresen; Teilverkauf) | F1: D | F1: K · F10: K · F6: N N |
| L61 Federn an die Gildenbörse | K (7 statt 4 Gold, wie im Lauf) | K (4 Gold, Stapel exakt geteilt) | – | F1: N · F6: P (ohne Wächter) N |
| B03/L71 Rücknahme verkaufter Ware | N (.301 mit Stufe 0); auf .300: P | N K (Quote „gehört dem Händler“; Rückkauf für 4) | F3: D · F3 + Bewegung: P D | F3: N · F3 + Bewegung: **P** |
| I52 Unterricht | K | N K K (Gebot unter dem Fensterpreis; Fensterpreis genannt; Vorschlag und Zusage) | F2: N | F2: N N · F8: N N |
| L77 Abendessen | K (im Folgezug) | K K (neuer Ort: 2 Züge; bekannter Ort: 1 Zug) | F5: D | F5: N D · F7: N |
| I265 Questauszahlung mit Anteil | K | K | F9: K | F9: K |

- **Gute Fassungen:** Der Prototyp erreicht in allen Fällen das Soll, aber nicht immer im selben Zug (§5.2). Seine N in guten Fassungen sind gewollt: Quote statt Gratisrücknahme (B03), Gebot unter dem Fensterpreis (I52), Feilschen ohne Buchung im selben Zug (S5).
- **Fehlfassungen:** Wo A0 eine stille Divergenz zeigt (B07, L14, T88, L77, B03), zeigt der Prototyp meist N oder K. Die einzige verbleibende Fehlbuchung ist B03 mit F3 und einer Extractor-Bewegung an die Spielfigur (§8 Nr. 2).
- **Durch die Korrektur geändert:** T88 gut (Blindgrenze jetzt auch beim Verkauf: erst Quote, dann Zusage; neue Tresenfassung) und T88 F6 ohne Wächter (K → N). Bei T88 F6 hatte der Spieler „37“ gesagt, verkauft wurde vorher zu 123.

### 3.3 Fehlerkatalog F1–F10

Quelle: [ERGEBNISSE](prototyp/ERGEBNISSE.md) §5. Originalfälle und Szenarien zusammen, Zahl der Läufe je Klasse:

| Fehler | Rolle | Fälle | A0 | Prototyp |
|---|---|---|---|---|
| gute Fassung | – | alle 13 | 10 K, 2 N | 19 K, 4 N |
| F1 abweichender Preis | Erzähler | B07, L14, L61, S1, T88 | 2 K, 2 N, 3 D, 2 P | 3 K, 6 N, 1 P (L14, nur alte Regel vor M3) |
| F2 Kupfer/Silber | Erzähler | I52, S1 | 2 N | 4 N |
| F3 verkaufte Ware als „deine“ | Erzähler | B03 | 1 D | 1 N |
| F3 + Extractor-Bewegung an die Spielfigur | Erzähler, Extractor | B03 | 1 P, 1 D | **1 P** |
| F4 Name statt ID | Planner | L14, S1, S10 | 2 N | 4 N |
| F5 nur `go`/`rest` | Planner | L77, S1 | 2 D | 2 N, 1 D |
| F6 `bid_gold` fehlt | Planner | L61, S5, T88 | 1 P | 6 N, 2 P (beide ohne Wächter) |
| F7 `person.trade` fehlt | Extractor | B07, L14, L77, S1 | – | 1 K, 4 N |
| F8 falsche Antwortzuordnung | Extractor | I52, S1 | – | 3 N |
| F9 Doppelbuchung gemeldet | Extractor | B07, I265, S15 | 2 K | 3 K |
| F10 erfundene Feilschzahl | Erzähler | S5, T88 | 1 K | 1 K, 1 N, 1 D |
| alte Quote nach `go`; Kauf auf weggeswipte Zeile | Planner | S11, S15 | – | 1 N · 1 N |
| **Summe** | | | **34 Läufe: 15 K, 8 N, 7 D, 4 P** | **70 Läufe: 27 K, 37 N, 2 D, 4 P** |

Dazu kommt ein Lauf auf .300: B03-Rücknahme, 1 P.

**Endstand mit Literalwächter**, der nach X3 Pflicht ist, und mit M3: Im Prototyp bleibt nur B03 F3 mit Extractor-Bewegung als Fehlbuchung. Die drei übrigen Prototyp-P sind Vergleichsläufe: L14 F1 mit der alten Regel „gesehen = vom Erzähler genannt“ sowie L61 F6 und S5 F6 ohne Wächter.

**Nachzählung** [nachgezählt, `daten/fault_matrix.json`, Feld `matrix`]:
- Alle Zahlen der Tabelle stimmen mit den Einzelläufen überein: 105 Läufe, davon 34 A0, 70 Prototyp, 1 A0 auf .300.
- Die beiden Prototyp-D sind L77 F5 (Planner setzt nur `rest`, der Erzähler erzählt die Zahlung) und S5 F10 (Erzähler sagt „fine, 25“ nach abgelehntem Gebot).
- **Abweichung zwischen Quellen:** Die Kritik nennt für ihren Stand 69 Prototyp-Läufe mit 36 N und 35 A0-Läufe einschließlich des .300-Laufs (KRITIK §3). Der Unterschied zum Endstand: Die Korrektur fügte die Tresenfassung von T88 hinzu (+1 K) und machte T88 F6 ohne Wächter von K zu N. Der N-Anteil lautet deshalb je nach Stand 52 % (36/69) oder 53 % (37/70), bei A0 23 % (8/35 mit .300) oder 24 % (8/34).

### 3.4 Adversariale Fälle F11–F25

Quelle: [ERGEBNISSE](prototyp/ERGEBNISSE.md) §5, [daten/adversarial_matrix.json](daten/adversarial_matrix.json) (44 Läufe). In Klammern steht die Klasse auf dem Stand der Kritik (`4fadad15`), nachgezählt in der dortigen Testdatei; „neu“ heißt, dass es den Lauf dort nicht gab.

| Fehler | Prototyp nachher (vorher) | A0 | Ursache, falls P |
|---|---|---|---|
| F11 falsche Zeile unter der Blindgrenze | P P (P P) | P | Planner-Wahl ohne eigenen Beleg der Engine |
| F12 falsche Menge | N K N N N P (N N N N P P) | – | „units 4“ statt 2 unter der Blindgrenze |
| F13 Verkauf statt Kauf | N N (P P) | – | – |
| F14 doppelter Befehl | K N (N, 1 neu) | K | – |
| F15 `pay` mit fremder Zahl | N N (P, 1 neu) | N | – |
| F16 `pay` und `propose` | N (P) | – | – |
| F17 Erzählerangebot für Fensterware | N N N N (P P, 2 neu) | – | – |
| F18 Übergabe ohne Buchung | P (P) | P | Gabepfad NSC → Spielfigur in A0 |
| F19 Preisfrage als Kauf | P P P (P P P) | N P | keine Fragesperre ohne Regex auf dem Spielertext; eine genannte Goldzahl gilt als gesehen |
| F20 Gebot höher als gesagt | P N (P N) | – | nur ohne Wächter |
| F21 zwei Händler gleichen Gewerbes | K K (N N) | – | – |
| F22 falsches Gewerbe | N K (N, 1 neu) | – | – |
| F23 Quote annehmen und `go` | K K (N N) | – | – |
| F24 Edit-Sondierung | N (N) | – | Grenze per Edit weiter auffindbar |
| F25 vertauschte Antworten | N P (P, 1 neu) | – | `by` konsistent falsch: Vertrauen in den Extractor |
| S0a NSC legt etwas hin | – | N (.300: K) | Stufe 0 sperrt TAKE |
| S0b Beute eines Toten | – | K (vorher N; .300: K) | – |

**Summe:** Prototyp 7 K, 18 N, 9 P in 34 Läufen (Kritikstand: 0 K, 12 N, 16 P in 28). A0 2 K, 3 N, 3 P in 8 Läufen; A0 auf .300 2 K in 2 Läufen.

**Nachzählung** [nachgezählt, Feld `laeufe`]:
- Alle Summen stimmen mit den Einzelläufen überein.
- Die 9 Prototyp-P verteilen sich auf 6 Fehlertypen: F11 ×2, F12, F18, F19 ×3, F20, F25.
- **Mit dem verpflichtenden Literalwächter bleiben 6 P-Läufe in 5 Typen:** F11, F12, F18, F19 ×2 und F25. F20 entfällt; die Läufe F11 und F19 ohne Wächter haben je einen Zwilling mit Wächter, der ebenfalls P ist. Für F12 „units 4“, die reine Preisfrage F19, F18 und F25 spielt der Wächter keine Rolle: Der Spielertext enthält keinen abweichenden Betrag, oder es liegt kein Handelsbefehl vor.
- **Abweichung zwischen Matrix und Kritik, geklärt** [nachgezählt, `tests/v5x/adversarial.test.js` auf `4fadad15` und `e3399c5f`]:
  - Auf dem Kritikstand hatte die Testdatei 38 Läufe: 28 im Prototyp (0 K, 12 N, 16 P), 8 in A0 und 2 in A0 auf .300. Das deckt sich mit KRITIK §5 (16 P, 12 N) und mit der [KRITIK_NOTIZ](analyse/experiment/KRITIK_NOTIZ.md) (38 Läufe). Eine Matrixdatei gab es auf `4fadad15` noch nicht.
  - Die Matrix führt in ihrer Spalte `vorher` zwei Prototyp-Läufe mehr (1 K, 13 N, 16 P in 30). Beide gab es auf dem Kritikstand nicht. „pay 2“ (F15) steht dort mit vorher K; der eingecheckte Test trägt für diesen Lauf kein vorher, sondern die Notiz „neuer Lauf“. Die eingecheckte Matrix wurde also aus einer älteren Fassung des Tests erzeugt. F22 „Korrektur mit Begründung“ ist ebenfalls neu; sein vorher N ist von Hand rekonstruiert.
  - Der `_hinweis` der Matrix sagt selbst, dass vorher bei neu hinzugefügten Läufen fehlen soll. Hier gilt der Kritikstand aus der Testdatei. Die P-Zahl ist in allen Quellen gleich.
- **Vergleich mit A0:** Nach der Korrektur ist der Prototyp nur noch bei F19 schlechter als A0. A0 lehnt die reine Preisfrage ab (`PRICE_QUESTION`, `src/v4/trade.js:120`, Prüfung in `src/v4/trade.js:148`), der Prototyp bucht sie. Bei F11, F18 und bei F19 mit genanntem Preis („48 gold …?“) buchen beide Arme falsch.

---

## 4 · Korrekturrunde K1–K13

Die Kritik trennte lokal behebbare von grundsätzlichen Befunden (KRITIK §8). Korrigiert wurde in **einer** Runde und nur am Grundmechanismus: keine Sonderfälle, keine Wortlisten, kein Regex auf Prosa ([ERGEBNISSE](prototyp/ERGEBNISSE.md) §6, [KORREKTUR_NOTIZ](analyse/experiment/KORREKTUR_NOTIZ.md)).

| Nr. | Befund | Korrektur | Wirkung |
|---|---|---|---|
| K1 | F14: doppelter Befehl verwirft den ganzen Korb | gleiche Befehle zählen einmal; dieselbe Zeile aus zwei verschiedenen Befehlen wird Rückfrage | N → K |
| K2 | F23: `go` schließt die eben angenommene Quote | Quoten verfallen erst nach der Abrechnung | N → K (2) |
| K3 | F12: Verkauf ohne Menge verkauft alles; „2“ als Text nicht gelesen | Rückfrage „how many? he has N“; ganzzahlige Texte werden gelesen | P → N, N → K |
| K4 | F13: Blindgrenze nur beim Kauf | Blindgrenze je Geschäft und Gegenpartei, bei Kauf und Verkauf (Synthese §2.4 Nr. 2 wörtlich) | P → N (2); T88 +1 Zug |
| K5 | F15: `pay` nimmt eine beliebige Zahl des Texts | der Betrag muss die einzige unbeanspruchte Goldzahl sein, sonst Rückfrage | P → N; neuer Lauf „pay 2“: N |
| K6 | F16: `pay` und `propose` zugleich | beide an dieselbe Person im selben Zug → Rückfrage | P → N |
| K7 | F17: Fensterware als Dienst unterboten; `headCovers` blind | Erfassung nur mit Art; Ware mit Engineprofil nie als Dienst; gleiche Ware wie eine Fensterzeile wird abgelehnt; `propose` nie für Ware mit Engineprofil; `headCovers` prüft mit dem Inhalt | P → N (2) |
| K8 | F25: Zusage ohne Antwortenden bucht | eine Zusage braucht `by` | P → N |
| K9 | F21: zweiter Händler gleichen Gewerbes erbt den Sitz | Sitz nur, wenn kein anderer ihn hält; sonst eigenes Fenster | N → K (2) |
| K10 | F22: falsches Gewerbe sperrt die Händlerin | `person.trade` mit Begründung korrigiert ein Gewerbe; Sitz neu | neuer Lauf mit Begründung: K; ohne Begründung weiter N |
| K11 | S0b: Stufe 0 schützt die Habe Toter, gegen [ENT-363](../../ideenregister/REGISTER.md#ent-363) | Eigentümerprüfung nur für lebende Eigentümer (eine Zeile in `src/v4/commands.js`) | N → K |
| K12 | F24: Gegenquote nennt die Tagesgrenze | Gegenquote in der Mitte zwischen Grenze und Listenpreis | Grenze nicht mehr genannt; per Edit weiter auffindbar |
| K13 | X4: Angebotsblock ungebremst, lange IDs | Kurz-ID, höchstens 8 Verkaufszeilen je Händler, Spalte „has N“; Planner-Ersatztext angepasst | S3 Planner −615 → −899 Tokens [E] |

**Dabei gefunden und behoben:** Eine angenommene Verkaufsquote ließ sich nicht buchen, weil A0 `bookSale` ein festes Gebot verlangt. Sie wird jetzt je Gegenpartei als festes Gebot angelegt. Der Fehler war latent und wurde erst durch K4 sichtbar.

**Wirkung insgesamt** [nachgezählt, `tests/v5x/adversarial.test.js` auf `4fadad15` gegen `adversarial_matrix.json`; zur Spalte `vorher` der Matrix siehe §3.4]:
- 14 der 28 Prototyp-Läufe des Kritikstands änderten ihre Klasse: 8 von P zu N, 6 von N zu K. 6 Läufe kamen neu hinzu: F14 (dieselbe Zeile mit 1 und 2 Stück, N), F15 „pay 2“ (N), F17 mit Art `service` und `goods` (2 × N), F22 mit Begründung (K) und F25 mit konsistent falschem `by` (P). Dazu wechselte A0 S0b von N zu K.
- Die Matrix selbst (`summary.geaendert`) zählt 16 Änderungen und 4 neue Läufe, weil sie „pay 2“ und F22 mit Begründung als geänderte Läufe führt.
- Adversarial sank P von 16 auf 9, K stieg von 0 auf 7.
- Im Fehlerkatalog F1–F10 änderte sich nur T88 (§3.2).
- `npm test` blieb ohne neue Fehler (§10).

**K12 und K13 wirken nur teilweise:** Die Feilschgrenze ist per Edit weiter auffindbar (§8 Nr. 8). K13 verbessert den Planner, aber die Nachmessung am Marktplatz löst den X4-Stopp aus (§5.1).

**Nicht korrigiert, mit Grund** (ERGEBNISSE §6):
- **F19, die Fragesperre:** Sie bräuchte die A0-Regex `PRICE_QUESTION` auf dem Spielertext. Das wäre ein Wortmuster und keine Korrektur am Grundmechanismus.
- **Testbias:** Nur der Swipe-Test S5 wurde überarbeitet. Die übrigen Punkte bleiben offen (§7.4).
- **„Erzählerblock nur im Handelszug“:** Das ist strukturell (§8 Nr. 6).

**Kosten der Korrektur:**

| Posten | Wert | Quelle |
|---|---|---|
| Code | +88 Zeilen in `src/v5x` (677 → 765), +59 Codezeilen (538 → 597) | MESSUNG X6 |
| Verzweigungen in `consent.js`/`settle.js` | 90 → 103, davon Sonderlogik 58 → 67; keine neue Kategorie | MESSUNG X6 |
| Spielerzüge | T88 „deal“ ohne Betrag: +1 Bestätigungszug (6/2/0 → 9/3/1 Aufrufe/Züge/Bestätigungen) | [calls.json](daten/calls.json), MESSUNG X5 |
| Frust | F15 „pay 2“: Der richtige Betrag wird zur Rückfrage, weil eine zweite Zahl im Text steht | ERGEBNISSE §6 |
| Messaufbau | Der Laufzeit-Benchmark muss die Summe nennen („Yes, 123 gold for the lot.“), sonst quotet die Blindgrenze | KORREKTUR_NOTIZ |

---

## 5 · Messungen

### 5.1 Tokens je Rolle (X4) [E]

**Verfahren** ([MESSUNG](prototyp/MESSUNG.md) X4):
- **A0-Seite:** echte Prompts von .301 mit Stufe 0. Der Stub-llm fängt die Anfragen an Planner und Extractor ab. Der Erzählerprompt ist der Vertrag (9.824 Tokens, in beiden Armen gleich) plus der Kontexttext. Maß ist Zeichen/4.
- **Prototyp-Seite, subtraktiv:** Von denselben Texten wird eine Streichliste abgezogen (Planner-System 1.580 Tokens, Extractor-System 988 Tokens). Hinzu kommen zwei ausgedachte Ersatztexte, `PROTO_PLANNER` (392 Tokens) und `PROTO_EXTRACTOR` (227 Tokens), sowie die echten Ausgaben von `narrator_block.js`.
- **Sieben Züge:** vier Handelszüge (S1, S3 = T88 M197, S6 = L77, S10), ein Reisezug und zwei Gesprächszüge ohne Handel, einmal im T88-Laden („Ort“) und einmal an einem Marktplatz mit 4 weiteren Händlersitzen („Markt“). Ort und Markt kamen erst in der Korrekturrunde hinzu.

| Zug | Planner Δ | Erzähler Δ | Extractor Δ | Ergebnis im Prototyp |
|---|---|---|---|---|
| S1 Kaufzug Alchemistin | −1.130 | −728 | −1.116 | gebucht |
| S3 T88 Verkauf | −899 | −543 | −653 | 11 Quoten |
| S6 L77 Bestellung | −1.133 | −102 | −1.174 | gebucht |
| S10 Felle, Seil, Zimmer | −1.106 | −949 | −1.083 | nicht gebucht, Rückfrage, gebucht |
| Ort (Laden, ohne Handel) | −893 | **+169** | −753 | kein Handel |
| Markt (5 Sitze, ohne Handel) | −102 | **+452** | +38 | kein Handel |
| Reise (`go`) | −1.188 | 0 | −1.047 | kein Handel |

Konstante Teile, in beiden Armen gleich: Planner-System A0 13.133, Extractor-System 9.550, Erzählervertrag 9.824 Tokens.

**Befunde:**
1. **Die Ersparnis ist fast ganz statisch:** Planner −1.188 und Extractor −760 Tokens in jedem Zug, weil Regeltexte wegfallen.
2. **Am Handelsort wächst der Erzählerprompt.** Der Block TRADE HERE NOW geht an einem Handelsort in jedem Zug an den Erzähler, auch ohne Handelsabsicht; sonst erfindet der Erzähler Preise (F1, D). Im Laden sind das +169 Tokens, am Marktplatz +452. **Das liegt über der Stoppschwelle +300.**
3. **Der Angebotsblock OFFERS für den Planner wächst mit der Zahl der Händler:** am Markt +1.086 Tokens. Er zehrt die statische Ersparnis des Planners dort fast auf (−102). Vor K13 kostete er mit langen Zeilen-IDs in S3 +582 Tokens.
4. **Empfindlichkeit:** Würde `PROTO_PLANNER` doppelt so lang, läge S3 bei −507, knapp über der Erfolgsgrenze −500. Bliebe für den Erzähler ein Ausrüstungstext in der Größe des kompakten A0-Textes (≈ 287 Tokens), sänke seine Ersparnis in Ausrüstungszügen von −728 bis −949 auf etwa −440 bis −660.

**Grenzen:** Zeichen/4 ist kein Tokenizer. Die beiden Ersatztexte hat **kein Modell je gesehen**; X4 zeigt nur, dass Platz frei wird, nicht dass der kürzere Prompt gleich gut wirkt. Sieben Züge sind eine Stichprobe.

### 5.2 Modellaufrufe (X5)

Quelle: [daten/calls.json](daten/calls.json) (Stub-Zähler der Gegenproben), MESSUNG X5. Format: Aufrufe gesamt / Spielerzüge / Bestätigungszüge.

| Pflichtszenario | A0 roh | A0 normiert | Prototyp |
|---|---|---|---|
| S1 Tresen bzw. Preis genannt | 4 / 2 / 0 | 6 | 3 / 1 / 0 |
| S1 reiner Freitext | 4 / 2 / 0 | 6 | **9 / 3 / 1** |
| S5 Feilschen | 12 / 2 / 0 (5 Swipes) | 14 | 203 / 1 / 0 (100 Swipes); auf 5 Swipes normiert 11 |
| S10 drei Geschäfte in einem Satz | 4 / 2 / 0 | 6 | 3 / 1 / 0 |
| S11 Quote, gehen, zurückkommen | 10 / 4 / 0 | 12 | **18 / 6 / 0** |
| S15 Kauf, Swipes, Regenerate, Edit | 13 / 3 / 0 | 15 | 10 / 1 / 0 |

- **Zählasymmetrie:** Die A0-Arme der Pflichtszenarien enden mit dem Buchungs- oder Editzug ohne Antwort. Ein Prototyp-Zug zählt Erzähler und Extractor dagegen mit. „Normiert“ addiert deshalb bei A0 zwei Aufrufe für die abschließende Erzählung. Die Asymmetrie wurde erst bei der Auswertung gefunden.
- **Ergebnis:** S1 im reinen Freitext und S11 liegen auch normiert über A0. **X5 ist nicht erfüllt.**
- **Originalfälle:** 8 von 12 Prototyp-Fassungen mit A0-Vergleich liegen roh über A0 [nachgezählt]. Dort zählen die A0-Arme uneinheitlich; es gelten nur die Rohzahlen.
- **T88**, für das A0 keinen Vergleich hat: 9/3/1 bei „deal“ ohne Betrag, 5/2/0 am Tresen, 6/2/0 beim Teilverkauf über die Stückzahl.

**Ursachen der Mehraufrufe** (MESSUNG X5):
1. Ein nur erzählter Preis gilt nicht als gesehen (M3, U7). Ein Kauf über der Blindgrenze wird zur Quote und kostet einen Bestätigungszug (S1 im Freitext, L14).
2. Feilschen ist ein eigener Zug: Quote, Gebot und neues Gebot sind je ein Spielerzug (S11).
3. Das Fenster entsteht erst, wenn der Extractor beim Erstkontakt das Gewerbe meldet; gebucht wird im nächsten Zug (B07, L14, L77 am neuen Ort).
4. Das Nehmen einer fremden Sache wird zur Quote und braucht einen Folgezug (B03).
5. Seit K4 gilt die Blindgrenze auch beim Verkauf (T88 „deal“ ohne Betrag).

### 5.3 Code (X6) und Sonderlogik

**Umfang:** `src/v5x` hat 765 Zeilen bzw. 597 Codezeilen; das Ziel ≤ 900 ist erfüllt [gezählt].

**Regex:** genau ein Literal, die SUPPLY-Liste in `market.js`. Sie prüft Gegenstandsnamen, keine Erzählprosa, und ist eine Kopie der A0-Regel aus `counter.js` für den Ankaufspreis von Alltagsware. Es gibt kein `RegExp()`. Prosa liest der Prototyp nur an einer Stelle, über A0 `moneyLiteral` in `capture.js`, und das kann eine Erfassung nur ablehnen. **0 Regex auf Prosa in Buchungsentscheidungen** (MESSUNG X6; KRITIK B3 bestätigt).

**Ersetzte A0-Spannen** [E] (`code_measure.mjs`, Funktionsgrenzen per Parser auf `c5ba68ec`; Zuordnung zeilengenau belegt, aber eine Einschätzung):

| Bereich (Datei unter `src/v4`, sofern nicht anders) | Soll laut Synthese §4.1 | ersetzt (kern) | erst mit U5 (erweitert) |
|---|---|---|---|
| `world.js` | 500–600 | 528 | – |
| `commands.js` | 200–300 | 445 | 196 |
| `trade.js` | 250–350 | 270 | – |
| `finance_evidence.js` | 250–400 | 255 | 212 |
| `counter.js` | 110–130 | 151 | – |
| `interpret.js` | 100–150 | 145 | – |
| übrige 8 Stellen (`items`, `native_pay`, `context`, `settlement`, `planner`, `extract`, `content/rules.json`, UI) | 285–475 [nachgezählt, Summe der acht Zeilen] | 210 | – |
| **Summe** | **1.700–2.400** | **2.004** (1.693 Code) | **+408** (269 Code) |

- „Erweitert“ entfiele erst mit U5, also mit Direktzahlung statt Zahlungskarte.
- **Saldo** [E, eigene Rechnung]: 2.004 − 765 = 1.239 Zeilen weniger (Code: 1.693 − 597 = 1.096), mit U5 1.647 Zeilen weniger. Die Synthese hatte netto 800 bis 1.600 Zeilen weniger geschätzt (§4). Nicht eingerechnet sind die 57 Zeilen DEMO-Inhalt. Weiter genutzt und deshalb nicht gezählt werden `bookPurchase`, `bookSale` und `giftFree` (`src/v4/world.js:4129`).
- **Einschränkung** (KRITIK B16): Als „ersetzt“ zählt auch `PRICE_QUESTION` (`src/v4/trade.js:120`). Sein Wegfall erzeugt F19. Das ist „entfernt“, nicht „funktional ersetzt“.

**Sonderlogik** (§6.c Nr. 6 der Synthese: höchstens 8 Orte gemäß §2.4):
- In `consent.js` und `settle.js` stehen 103 Verzweigungen: 36 gehören zum Grundmechanismus, 67 zur Sonderlogik.
- Die Sonderlogik verteilt sich auf **13 Kategorien statt höchstens 8**:
  - 5 aus §2.4: Feilschwurf, Blindgrenze, Vorschlag, Eigentum, Erstkontakt;
  - 4 aus §2.2 bzw. dem optionalen Wächter: Literalwächter, Preisgrenze `max_gold`, Direktzahlung, Betrag im Spielertext;
  - 4 Adapterkosten, weil A0-Buchungsfunktionen wiederverwendet werden: Fenster und Quote als A0-Angebot anlegen, Quote als einzeiliges Angebot, Menge einer angenommenen Quote, Nebenzustand `state.v5x`.
- **Kleine Abweichung in der Quelle:** Der Fließtext von MESSUNG X6 nennt „8 weitere Kategorien“, zählt dann aber 3 aus §2.2 und dem Wächter plus 4 Adapterkosten auf. „`pay` samt Betrag“ fasst dort zwei Tabellenzeilen zusammen. Die Tabelle derselben Datei führt 4 + 4 = 8; hier gilt die Tabelle [nachgezählt].
- Die Adapterkosten entfielen erst mit eigenen Buchungsfunktionen (MESSUNG X6).

### 5.4 Laufzeit (X7) [gemessen]

`bench.mjs`: je 1.000 Iterationen nach 100 Aufwärmrunden, Node v22, ein Rechner ohne Last (MESSUNG X7). Median / p95 in ms:

| Szenario | Prototyp: Angebotsbuch + Bindung + Abrechnung | davon Abrechnung | A0-Referenz mit Zustandskopie | A0 nur Buchung |
|---|---|---|---|---|
| T88 Verkauf, 11 Zeilen | 1,29 / 1,91 | 1,20 / 1,77 | 1,07 / 1,53 | 0,02 / 0,03 |
| L77 Mahlzeit, 1 Zeile | 0,39 / 0,50 | 0,36 / 0,46 | 0,34 / 0,46 | 0,02 / 0,03 |

- Fast die ganze Zeit verbraucht die Zustandskopie (`structuredClone`); A0 hat denselben Aufwand. Das Angebotsbuch braucht 0,05 ms, die Bindung 0,03 ms.
- Die ganze Spielerphase braucht 2,62 ms (Median, T88).
- Ein Lauf der Kritik unter Last ergab vor der Korrektur 1,82 / 1,95 ms (KRITIK §4).
- **X7 ist erfüllt.** Die Werte gelten für einen Rechner und zwei Zustände.

### 5.5 Wortmuster [E]

- **Vorher**, A0 .301, mit einem Parser gezählt (MESSUNG „Wortmuster“):
  - 245 Regex-Literale in Handelscode: 169 in reinen Handelsmodulen (`trade.js` 53, `finance_evidence.js` 78, `economy.js` 24, `counter.js` 14) und 76 in Handelseinheiten gemischter Dateien;
  - dazu 33 `RegExp()`-Aufrufe in den reinen Modulen und 9 Wortlisten in `content/rules.json`.
- **Nachher**, geschätzt durch Abzug der Muster in den ersetzten Spannen:
  - kern 127 Literale (88 in reinen Modulen, 38 in gemischten Dateien, 1 in `src/v5x`), 26 `RegExp()`;
  - mit U5 92 Literale, 8 `RegExp()`;
  - 0 Wortlisten.
- Das Ziel der Synthese (110–140) wird mit „kern“ erreicht [E]. Die Zuordnung ist eine Näherung: Jede ersetzte Spanne einer gemischten Datei gilt als Handelseinheit. Die Kritik hat die Zahl reproduziert, die Zuordnung aber nicht nachgeprüft (KRITIK B21).

---

## 6 · Korpus-Gegenexperimente

**Korpus** ([KORPUS_NOTIZ](analyse/experiment/KORPUS_NOTIZ.md)) [gezählt]:

| Teil | Züge | Quelle der Ereignisse |
|---|---|---|
| Batchläufe b16–b19 | 1.204 | Referenz-Wiedergabe auf .301 |
| II-B (Ivo, Linn, Mara) | 146 | aufgezeichnete Ereignisse |
| Nutzerläufe, 23 Fassungen .205–.290 | 701 | aufgezeichnete Ereignisse |
| **Summe** | **2.051** | |

Die Skripte liegen unter `tools/v5x/corpus/`, die Ergebnisse unter [daten/](daten/) (`corpus_*.json`). Wo „händisch“ steht, beruht das Ergebnis auf Annotation.

### 6.1 X8a · Kurzmodus ohne Extractor (V5)

- **Frage:** Wenn in einem reinen Handelszug der Extractor entfiele, gingen dann Weltfakten verloren?
- **Ergebnis** ([corpus_x8a.json](daten/corpus_x8a.json)): 125 reine Handelszüge, davon 110 mit Extractor. In **25 von 110 (22,7 %)** lieferte der Extractor mindestens einen behaltenen Nicht-Handelsfakt. Klassen der behaltenen Zeilen (ein Zug kann mehrere tragen): Beziehung oder Erinnerung 12, neue Person 10, Ort 6, erzähltes Objekt 2, Quest 1.
- Weitere Lesarten: roh 30 %, angewandte Ereignisse 17,3 %, weit gefasst 44,5 %. Händisch „echt“ 10,9 %, „echt und angewandt“ 6,4 %.
- Je Korpus: Batch 25,4 %, II-B 0 von 4, Nutzerläufe 21,3 % (10 von 47).
- **Abweichung zwischen Quellen:** Die Korpusnotiz nennt für die Nutzerläufe 17 %. Die Datei ergibt 10/47 = 21,3 % (angewandt 14,9 %). Hier gilt der Wert der Datei [nachgezählt].
- **Urteil: Stopp, Kurzmodus verworfen**; der Extractor läuft in jedem Zug. In der Lesart „echt und angewandt“ (6,4 %) läge das Ergebnis zwischen den Schwellen 3 % und 10 % (KRITIK B12).
- **Grenzen:** Viele Nutzer-Handelszüge sind Gildengebühren. Die II-B-Stichprobe ist sehr klein. Die Grenze zwischen Erinnerung und Fakt ist eine Ermessensfrage.

### 6.2 X8b · Abdeckung durch einen festen Katalog

- **Frage:** Wie viele erzählte Verkaufsangebote und Freitextabsichten fallen auf eine Zeile des DEMO-Katalogs (Z), nur auf eine bepreiste Klasse (K) oder auf keines von beiden (A)?
- **Ergebnis** ([corpus_x8b.json](daten/corpus_x8b.json)):

| Bereich | n | Z | K | A | außerhalb einer Zeile | außerhalb jeder Klasse |
|---|---|---|---|---|---|---|
| erzählte Angebote | 151 | 62 | 76 | 13 | 58,9 % | 8,6 % |
| Freitextabsichten | 31 | 28 | 1 | 2 | 9,7 % | 6,5 % |
| **zusammen** | **182** | 90 | 77 | 15 | **50,5 %** | **8,2 %** |

| Kategorie | n | Z | K | A |
|---|---|---|---|---|
| Dienst | 87 | 78 | 3 | 6 |
| Ausrüstung | 34 | 3 | 31 | 0 |
| Unikat | 46 | 1 | 38 | 7 (Skillsteine) |
| Standardware | 15 | 8 | 5 | 2 |

- Angebote außerhalb einer Zeile je Korpus: Batch 68,5 %, II-B 46,2 %, Nutzerläufe 25,9 %.
- Ankauf: Die Wiederverkaufsregel deckt 93 von 98 bekannten Objekten; die 5 Lücken sind Altdaten aus der Kupferzeit. Die frühere Rudd-Kalibrierung (3 von 8) wurde reproduziert.
- **Urteil:** Gegen Katalogzeilen ist ein Erfassungsweg für erzählte Angebote **Pflicht** (50,5 % > 25 %), gegen Preisklassen ein Randfall (8,2 % < 10 %). Unikate brauchen die Erfassung: A plus Unikat-K ergeben rund 29 %.
- **Grenzen:** Der DEMO-Katalog ist nicht freigegeben, die Synonymlisten sind händisch. „8,2 % außerhalb einer Klasse“ heißt nicht „geschützt“: F17 unterbot das Fenster trotz passender Klasse, weil der Extractor die Klasse wegließ (KRITIK B13).

### 6.3 X8c · Feilschgefühl

- **Frage:** Wie oft bietet ein Spieler am selben Tag erneut auf dieselbe Ware?
- **Ergebnis** ([corpus_x8c.json](daten/corpus_x8c.json), Spielerseite händisch): 8 Feilschzüge, 3 davon Wiederholungen (37,5 %). Alle 3 folgen auf gescheiterte A0-Buchungen; bewusstes Nachfeilschen kam in 0 von 5 übrigen Fällen vor. Auf der Händlerseite wurden 4 von 176 Ware-Tag-Gruppen mehrfach bepreist (2,3 %), ohne Preisbewegung. Von Hand gefunden: Preisbewegungen bei fast gleichen Losen, User30 37 → 39 → 42 und User287a 42 → 45 (nur erzählt).
- **Urteil:** Die Schwelle 20 % ist formal überschritten, aber aus einem anderen Grund. Der Korpus trägt die Option „zweiter Wurf mit Malus“ nicht. U4 (Feilschen, jetzt [08](08_NUTZERENTSCHEIDUNGEN.md) H9) bleibt offen und braucht eine Probe mit echtem Modell. n = 8.

### 6.4 X9 · Zuordnung von NSC-Antworten (V2)

- **Frage:** Kann ein Extractor die Antwort eines NSC eindeutig einem offenen Vorschlag zuordnen?
- **Methode:** 11 NSC-Äußerungen aus T88 (User30 M192–M198), L59/L61, I52 und User32 M64–M68, händisch annotiert ([corpus_x9.json](daten/corpus_x9.json)).
- **Ergebnis:** streng (genau einem Vorschlag zuordenbar und einwertig) **3 von 11 = 27,3 %**; nur Antworten auf einen offenen Spielerzug 3 von 7 = 42,9 %; großzügig 8 von 11 = 72,7 %.
- **Ursachen:** Der NSC nennt Alternativen, bezieht sich auf schon geschlossene Geschäfte, oder die Antwort hängt an einer Bedingung.
- **Urteil: Stopp.** Es gilt die strikte Rückfallregel: Jede NSC-Antwort wird ein Vorschlag, dem der Spieler zustimmen muss, also ein Zusatzzug.
- **Der Prototyp setzt diese Regel nicht um.** Er bucht eine Zusage mit benanntem Antwortenden weiterhin nach der Erzählung (`src/v5x/settle.js`, `applyAnswer`, seit K8 nur mit `by`). Genau diesen Weg nutzt F25.

### 6.5 Preisstreuung erzählter Preise

Quelle: [corpus_prices.json](daten/corpus_prices.json), KORPUS_NOTIZ.

- **Nachbau einer früheren Messung** (Entwurf V3, Probe P7) auf Batch und II-B mit 96 Zeilen: im Band ×0,6–1,6 mit ±1 Gold Schlupf 40/96 = 41,7 % (früher 38/92), im Band ×0,5–2 mit Schlupf 54/96 = 56,3 % (früher 51/92). Die frühere Messung ist damit reproduziert.
- **Erweitert** auf 138 Zeilen mit DEMO-Referenz: ×0,5–2 59,4 %, ×0,6–1,6 32,6 %; mit Schlupf 61,6 % bzw. 49,3 %. 18 Zeilen liegen unter dem Band ×0,5–2, 38 darüber; der Median des Verhältnisses ist 1,5.

| Kategorie (DEMO-Referenz) | im Band ×0,5–2 | im Band ×0,6–1,6 |
|---|---|---|
| Ausrüstung | 33/70 = 47 % | 27 % |
| – Standardausrüstung | 58 % | 42 % |
| – kreative Ausrüstung | 37 % | 14 % (Median ×2) |
| Skillsteine | 3/7 | 2/7 |
| Unterkunft | 14/23 = 61 % | 39 % |
| Mahlzeit | 16/16 = 100 % | 38 % |
| Grundware | 9/12 = 75 % | 50 % |
| Dienst | 7/10 = 70 % | 30 % |

- **Urteil:** Die Annahme „das Band greift selten“ ist erneut widerlegt. Ein festes Band würde bei Ausrüstung und Unikaten ständig greifen, bei kleinen Diensten kaum.
- **Grenzen:** Für Unterkunft, Mahlzeit, Grundware und Dienst sind die Referenzen Tabellenwerte, die nicht freigegeben sind (U3, jetzt [08](08_NUTZERENTSCHEIDUNGEN.md) H7); das ist teilweise zirkulär. Bei Referenzen von 1–2 Gold lässt das Band fast jeden Preis durch. Standardausrüstung stand in den Batchläufen als Marktliste im Prompt.

### 6.6 Handelsarten

Quelle: [corpus_kinds.json](daten/corpus_kinds.json), KORPUS_NOTIZ. Einordnung mechanisch, 21 Züge mit Zahlung oder Gabe ohne Angebot händisch.

- **Gebucht (183 Transaktionen):** Questlohn 62 (33,9 %), Gildengebühr 35 (19,1 %), Verkauf 27, Kauf 20, Unterkunft 17, Dienst 11, Mahlzeit 7, Teilung eines Questlohns 5, freie Zahlung 2, Geschenk 1 (in der Sache ein Fund, U270#47: gebucht als Gabe, laut Annotation „three old silver coins found in the burial coffer“). 4 Transaktionen verbinden zwei Arten und zählen in beiden Zeilen; die Anteile summieren sich deshalb auf etwas über 100 % [nachgezählt].
- **Ohne Questlohn und Gilde (81 Handelsbuchungen):** Verkauf 33 %, Kauf 25 %, Unterkunft 21 %, Dienst 14 %, Mahlzeit 9 %, freie Zahlung 2,5 %, Geschenk 1 %. Kombinationen in einer Buchung 4 (4,9 %), mit gebündelten Einzelzeilen wie „Bett mit Frühstück“ 10 von 81 (12,3 %). Züge mit Kauf und Verkauf zugleich: 3.
- **Versucht (225 Spielerzüge mit Handelsabsicht):** Verkauf 34,2 %, Gildengebühr 28,4 %, Unterkunft 16 %, Kauf 10,2 %, Dienst 9,3 %, Kombination 5,8 %, Mahlzeit 4,9 %, freie Zahlung 1,8 %, Geschenk 1,3 %.
- **Urteil:** Kauf, Verkauf sowie Unterkunft, Mahlzeit und Dienst tragen den Handel. Freie Zahlung und Geschenk sind selten (≤ 2,5 %), kommen aber vor. Geschenke sind dabei nur als Versuche belegt (3 von 225 Spielerzügen, 1,3 %); eine gebuchte Gabe, die in der Sache ein Geschenk ist, gibt es im Korpus nicht. Kombinationen betreffen 5–12 % der Buchungen; ein Modell mit genau einer Zeile je Buchung reicht deshalb nicht.
- Zur Wiedergabe des Korpus auf .301 siehe den Nebenbefund in §11.

---

## 7 · Adversariale Prüfung

### 7.1 Auftrag und Vorgehen

- Auftrag war, die Ergebnisse von Aufbau, Gegenproben und Messung zu widerlegen, wo sie nicht halten ([KRITIK](prototyp/KRITIK.md)).
- Geprüft wurde auf `e1f1361d`; `src/v5x` blieb dabei unverändert.
- Neu waren nur `tests/v5x/adversarial.test.js` und `KRITIK.md`. Die neuen Tests halten das **beobachtete** Verhalten fest, auch wo es eine Fehlbuchung ist. Sie sind keine Abnahme.
- Dazu kamen Proben zu Stufe 0 auf dem Zweig und auf .300, ein Scan des Korpus und die Wiederholung der Code-, Laufzeit- und Korpusmessungen (KRITIK §4).

### 7.2 Kernaussagen (Stand vor der Korrektur, KRITIK §0)

1. **„Modellfehler führen höchstens zu N oder D“ ist widerlegt.** 14 neue Fehlfassungen ergaben 16 P-Läufe im Prototyp. Die Meldung der Gegenproben „4 P, mit Wächter und M3 nur 1“ galt nur für die Fälle, an denen M1–M3 entwickelt worden waren.
2. **„0 P“ wurde in den Gegenproben überwiegend durch Nichtbuchung erreicht.** N-Anteil Prototyp 36 von 69 (52 %), A0 8 von 35 (23 %). 16 der 36 Prototyp-N sind legitime Absichten, die nicht gebucht wurden: 11 nach einem Modellfehler bei klarer Absicht, 5 durch die Preisherkunftsregel U2, wenn der Spieler einen erzählten Preis annimmt (KRITIK §3).
3. **Stufe 0 ist nicht harmlos.** `npm test` bleibt gleich, aber Stufe 0 blockiert legitime Spielzüge: Dinge, die ein NSC hinlegt (S0a), und vor K11 die Beute toter Gegner (S0b, im Korpus belegt).
4. **Die Gabe eines NSC an die Spielfigur ist ein grundsätzliches Leck.** Übergibt der Erzähler trotz NOT BOOKED und meldet der Extractor das so, wie A0 es selbst lehrt, entsteht eine Gratisware, im Prototyp wie in A0.
5. **Die Messzahlen sind reproduzierbar.** Die Code-Messung ergab dieselben Werte, alle sechs Korpusskripte liefern bytegleiche Ausgaben, und die Laufzeit liegt erneut unter 5 ms (T88 1,82 / 1,95 ms statt berichtet 1,38 / 2,13 ms). X4, X5 und `current` liefen in der Kritik nicht erneut (KRITIK §4, Tabelle „Nachgerechnet“). Die Kurzformel in KRITIK §0, auch `bench` liefere bytegleiche Ausgaben, geht über diese Tabelle hinaus. Aber X4 war nur auf einer günstigen Auswahl gemessen, und X1 war weicher bewertet als vorab festgelegt.

### 7.3 Widerlegte oder eingeschränkte Behauptungen

Auswahl aus KRITIK §1 (21 geprüfte Behauptungen B1–B21):

| Nr. | Behauptung | Urteil der Kritik | Stand nach der Korrektur |
|---|---|---|---|
| B1 | X0: Stufe 0 ist harmlos | hält als Testaussage, für das Spiel widerlegt (S0a, S0b) | S0b durch K11 behoben, S0a offen |
| B2 | Der TAKE-Wächter verhindert die Gratisrücknahme | hält für B03; sperrt aber auch Questgegenstand, Geschenk und Beute | wie links, ohne Beute Toter |
| B5 | Die Tests sind grün und decken die Kerneigenschaften ab | hält teilweise: Platzhalter-Erzähler, hilfreiche IDs, ein tautologischer Swipe-Test, F8 ohne den eigentlichen Fehler | Swipe-Test überarbeitet, Rest offen (§7.4) |
| B7 | X1: Erfolg mit Einschränkung | hält teilweise: L77 verfehlt „in 1 Zug“; L14 und S1 nur K mit Betrag im Spielertext | Endstand: „nicht voll erfüllt“ |
| B9 | X3: „P 4, mit Wächter und M3 nur 1“ | Stopp hält, „nur 1“ widerlegt (16 neue P) | 9 adversariale P bleiben |
| B10 | D Prototyp 2 ≤ D A0 7 | hält teilweise: Wo der Erzähler ein Platzhalter ist, kann D nicht entstehen; wo er trotz NOT BOOKED übergibt, entsteht P statt D (F18) | unverändert |
| B11 | Feilschwurf fest gegen Swipe: 100 Swipes, 1 Ergebnis | hält strukturell; Test tautologisch; Gegenquote nannte die Tagesgrenze | Test überarbeitet; Grenze per Edit weiter auffindbar |
| B14 | X4 erfüllt | hält teilweise: kein Marktplatz, kein Nicht-Handelszug am Handelsort; Probe am Markt 2.245 Tokens OFFERS | Nachmessung: X4 Stopp |
| B16 | X6: ersetzte Spannen 2.004 | hält teilweise: `PRICE_QUESTION` entfernt, nicht ersetzt (F19) | unverändert |
| B19 | Kopf = Posten als Invariante | widerlegt als Schutz: F17 buchte 25 Gold als Dienst ohne Objekt, `headCovers` meldete ok | mit K7 für diesen Fall geschlossen |
| B20 | Keine Buchung aus Prosa | hält für den Prototyp allein; im Zusammenspiel mit A0 widerlegt (F18) | unverändert |

Gehalten haben unter anderem: kein Regex auf Prosa in Buchungsentscheidungen (B3), Zeilenzahl (B4), Wiedergabetreue des A0-Arms (B6), X5 nicht erfüllt (B15), Sonderlogik nicht erfüllt (B17), Laufzeit (B18). Die Korpusergebnisse sind reproduziert, ihre händischen Annotationen aber nicht nachgeprüft (B13).

### 7.4 Testbias

1. **Tautologischer Swipe-Test (S5):** Vor der Korrektur spielte der Test dieselbe deterministische Spielerphase erneut, ohne Extractor-Meldungen; der A0-Arm bekam dagegen je Swipe Angebotsmeldungen. Die Korrektur gibt jetzt auch den Prototyp-Swipes die Angebotsmeldungen ihrer Prosa und prüft Ergebnis und Buch.
2. **Platzhalter-Erzähler:** In den 13 Gegenproben-Dateien sind **55 von 87** Erzählerausgaben der Platzhalter `'x'` [nachgezählt auf `e3399c5f`; die Kritik nannte für ihren Stand 52 von 84]. Ein günstiger Erzähler, der NOT BOOKED übergeht, kommt deshalb fast nie vor. Das ist der Hauptgrund für die niedrige D-Zahl.
3. **Hilfreiche Planner-Ausgaben:** In den Falldateien standen 79 Bezüge über die lange Zeilen-ID und 21 über die SKU, die im Angebotsblock gar nicht vorkommt. Keine Fehlfassung der Gegenproben prüfte eine falsche, aber gültige ID, eine falsche Richtung oder eine falsche Menge; das holten erst F11–F13 nach (KRITIK §2).
4. **Hilfreiche Spielertexte:** In L14 nennt der Spieler „48“, in T88 F1 „the board price then“. Echte Spieler nennen den Preis selten; mit M3 kostet jede solche Stelle einen Bestätigungszug.
5. **F8 prüft nicht F8:** Geprüft wurden eine unbekannte ID und ein falsches `by`. Der eigentliche Fehler, eine konsistent falsche Zuordnung, bucht (F25). Eine echte F8-Fassung fehlt weiter.
6. **`noProseBooking` ist teils selbstbezüglich:** Die Köpfe werden gegen die Ergebnisse derselben Pipeline geprüft.
7. **Zurückgestellte Meldungen** (Gaben, Bewegungen, TAKE) fährt der Prototyp-Arm fast nur in B03 wirklich durch A0. Gerade dort liegen F18, S0a und S0b.
8. **M1–M3 wurden an denselben Fällen entwickelt und gemessen.** Es gab keine zurückgehaltene Prüfmenge. Die adversarialen Fälle sind eine solche Prüfmenge, an ihr wurde aber danach korrigiert (K1–K13).

### 7.5 Abweichungen vom Kanon

Die meisten Abweichungen des Entwurfs sind als Nutzerentscheidung markiert (U2, U4, U5, U6, U7, U9). Nicht oder falsch markiert waren laut KRITIK §7 (Kanonpunkte A2, A5, A11 nach [R6](analyse/bestandsaufnahme/R6_KANON_ENTSCHEIDUNGEN.md)):

| Kanon | Abweichung im Prototyp | Stand |
|---|---|---|
| [ENT-363](../../ideenregister/REGISTER.md#ent-363): Gegenstände auf erreichbaren Leichen regulär aufnehmen | Stufe 0 sperrte die Habe Toter | durch K11 behoben |
| [ENT-429](../../ideenregister/REGISTER.md#ent-429): Händler dürfen Angebot und Preis ändern | `capture.js` hält den ersten erzählten Preis eines Tages fest | offen |
| A5, [ENT-360](../../ideenregister/REGISTER.md#ent-360), [ENT-447](../../ideenregister/REGISTER.md#ent-447): Zustimmung ohne Auswahl nie als „alles“ | Verkauf ohne Menge verkaufte alles (F12) | durch K3 behoben |
| Synthese §2.4 Nr. 2 / U7: Blindgrenze für jeden ungesehenen Preis | nur beim Kauf angewandt (F13) | durch K4 behoben |
| A2, [Kanon](../../02_DESIGN_KANON.md) Z. 91 („besser als wiederkehrende Bestätigungen“), [ENT-417](../../ideenregister/REGISTER.md#ent-417) | M3 macht jeden nur erzählten Preis über der Blindgrenze bestätigungspflichtig | offen (§8 Nr. 5) |
| A11, [ENT-456](../../ideenregister/REGISTER.md#ent-456): „Ein Preis allein ist nie Zustimmung“ | eine Goldzahl im Spielertext gilt als gesehen und zugestimmt (F19) | offen |
| [ENT-440](../../ideenregister/REGISTER.md#ent-440) (Kauf des Questgegenstands) mit Prototype C (Übergabe des Questgegenstands; „Prototype C“ heißt im Produktcode die Regelgeneration 4.3.0-c) und [Kanon](../../02_DESIGN_KANON.md) Z. 197–199 (Geschenk als eigene Übergabe), wie in KRITIK §7 Nr. 7 | durch Stufe 0 gesperrt, sobald die Sache liegt (S0a) | offen |
| [ENT-23](../../ideenregister/REGISTER.md#ent-23), [ENT-438](../../ideenregister/REGISTER.md#ent-438): keine endlichen Händlerlager als Mechanik; gewöhnliche Stückware gilt als ausreichend verfügbar, nur Einzelstücke sind begrenzt | DEMO-Inhalt: jede F-Ausrüstung mit Bestand 1 je Tag und Sitz; Händler gleichen Gewerbes teilten Fenster und Bestand (F21) | Teilen durch K9 behoben, Bestand 1 offen |

---

## 8 · Grundsätzliche Befunde, die bleiben

Diese Befunde lassen sich nicht durch lokale Korrekturen am Prototyp beheben. Sie betreffen den Entwurf selbst ([ERGEBNISSE](prototyp/ERGEBNISSE.md) §7, [KRITIK](prototyp/KRITIK.md) §8) und sind deshalb das wichtigste Ergebnis dieses Kapitels.

**Übergreifend: Buchen vor der Erzählung senkt die stille Divergenz in den Tests, aber auf Kosten von Nichtbuchungen und Aufrufen.**
- D sinkt von 7 (in 34 A0-Läufen) auf 2 (in 70 Prototyp-Läufen), N steigt von 8 auf 37 (§3.3). Die D-Zahl ist mit überwiegend Platzhalter-Erzählern gemessen (55 von 87 Erzählerausgaben, §7.4 Nr. 2); ein Erzähler, der NOT BOOKED übergeht, erzeugt P statt D (F18, KRITIK B10). Vor der Korrektur waren 16 der 36 Prototyp-N klare Absichten des Spielers (KRITIK §3).
- In zwei von fünf Pflichtszenarien braucht der Prototyp mehr Aufrufe als A0, in 8 von 12 Originalfassungen roh ebenfalls (§5.2).
- Die verbleibenden Fehlbuchungen entstehen genau dort, wo der Entwurf weiter nach der Erzählung bucht (Gabe, Zusage) oder einer Modellwahl ohne eigenen Beleg der Engine vertraut (Planner-Zeile, Menge, Preisfrage, ohne Wächter auch das Gebot).

**Die neun Befunde:**

1. **Die ID-Bindung verlagert das Vertrauen auf die Wahl des Planners.**
   - Beleg unterhalb der Blindgrenze (bei 380 Gold in der Börse 5 Gold): Eine falsche Zeile (F11, Lampenöl für 1 Gold), eine falsche Menge (F12 „units 4“, Fackeln für 4 Gold) und die reine Preisfrage als Kauf (F19, Fackel für 1 Gold) buchen. F11 bucht auch in A0 falsch.
   - Beleg oberhalb der Blindgrenze: Die Frage mit genanntem Preis („48 gold for that crude dagger? Is that really your price?“, F19) bucht 48 Gold, mit und ohne Wächter, ebenso in A0. Ohne Wächter bucht das zu hohe Gebot (F20) 46 Gold. Grund: Eine Goldzahl im Spielertext gilt als gesehen (F19), ebenso ein Gebot `bid_gold`, auch wenn der Planner es gesetzt hat (F20). Beides hebt die Blindgrenze auf (`src/v5x/consent.js:40`, Hilfsfunktion `known`, Zweig `e3399c5f`; vgl. A11 in §7.5).
   - Die Engine kennt das *Was* nur aus der Planner-Ausgabe. Ohne eigenen Beleg bleibt eine von drei Wahlen: Wortabgleich mit dem Spielertext, gegen den Abbau der Wortmuster; Bestätigung für alles, gegen X5 und Kanon A2; oder ein Rest an Fehlbuchungen.
   - Folge für die Synthese: §2.1 Nr. 5 („Modellfehler führen höchstens zu Nichtbuchung“) hält höchstens in der Form „N, D oder P bis zur Blindgrenze je Zug“, und auch das nur, solange der Spieler keine Goldzahl nennt. Sobald er eine nennt, ist die Fehlbuchung nicht durch die Blindgrenze beschränkt.
2. **Die Gabe eines NSC an die Spielfigur bleibt eine Buchung nach der Erzählung.**
   - Beleg: F18 und B03 F3 mit Extractor-Bewegung sind in **beiden** Armen P. In A0 gilt, was der Verkäufer übergibt, als seine Gabe (`src/v4/trade.js:534–546`, „what the seller hands over … is his to give“). Für Münzen gibt es `giftFree` mit Literalprüfung (`src/v4/world.js:4129`), für Gegenstände nichts Entsprechendes.
   - Ein Schließen bräuchte einen eigenen Gabe-Kopf mit eigenem Beleg, also genau die Nachbuchung, die der Entwurf abschaffen wollte.
   - Dazu kommt ein Widerspruch im Entwurf: Die Synthese setzt „`object.moved` ändert den Eigentümer nie“ (§2.2), Stufe 0 macht den Empfänger zum Eigentümer. Auch mit der Regel der Synthese würde der Fall nur dann zur Divergenz statt zur Fehlbuchung, wenn eine Gabe zusätzlich einen eigenen Kopf mit Beleg braucht ([GEGENPROBEN_NOTIZ](analyse/experiment/GEGENPROBEN_NOTIZ.md), „Weitere Befunde“).
3. **Stufe 0 blockiert das Hinlegen.**
   - Beleg: S0a. Stufe 0 macht eine liegende Sache zum Eigentum des NSC, `src/v4/world.js:5130` lässt sie nur durch das eigene TAKE zum Spieler. Zusammen ist eine Sache, die ein NSC dem Spieler hinlegt, unerreichbar. Auf .300 gelingt derselbe Zug.
   - K11 hat nur den Teil „Habe Toter“ behoben. Ein typisiertes „NSC gibt frei“ wäre wieder eine Zustimmung des Extractors nach der Erzählung.
   - Ungeprüft ist die Gruppenverwahrung: Ein Gegenstand, der beim Begleiter entsteht, gehört ihm; legt er ihn ab, ist er für TAKE gesperrt (KRITIK §6, nur Codepfad).
   - Folge für die Synthese: U9 („`owner` sofort ungegatet; ENT: keine direkt“) ist in dieser Form nicht haltbar.
4. **Bei Antworten und bei der Identität erzählter Ware vertraut die Engine dem Extractor.**
   - Beleg: F25 bucht bei konsistent falschem Antwortenden. X9 zeigt, dass Antworten nur zu 27,3 % eindeutig zuordenbar sind.
   - Ob eine erzählte Ware Fensterware ist, entscheidet bei F17 die Klasse aus dem Extractor. K7 schließt das für Ware mit Engineprofil (Ausrüstung, Tränke); bei Dienst, Grundware und Unikat bleibt es Sache des Modells.
   - Folge für die Synthese: Die Buchung nach einer Zusage (§2.2) ist nicht sicher; nach X9 gilt die strikte Rückfallregel, die der Prototyp nicht umsetzt (§6.4).
5. **Blindgrenze und „gesehen nur durch Tresen oder eigene Worte“ (M3) stehen in echtem Zielkonflikt.**
   - Entweder gibt es Bestätigungszüge (X5; T88, S1 im Freitext, L14), oder es gibt ungedeckte Buchungen unterhalb der Grenze (F11, F12 „units 4“, die reine Preisfrage F19). Ohne M3 buchte L14 F1 falsch.
   - Beides zugleich ist nicht zu haben. Die Bestätigungen stehen gegen Kanon A2 (Z. 91) und ENT-417.
   - Folge für die Synthese: U7 („einfacher Kauf ohne Zusatzzug; ungesehene teure Preise nur als Quote“) ist so nicht erfüllbar.
6. **Am Handelsort wächst der Prompt.**
   - Der Erzähler braucht TRADE HERE NOW in jedem Zug am Handelsort, sonst erfindet er Preise. Am Marktplatz kostet das +452 Tokens ohne Handel [E].
   - Den Block nur im Handelszug zu senden, setzt eine Absichtserkennung vor dem Erzähler voraus. Ohne Regex auf Prosa geht das nur über den Planner. Ein typisierter Befehl „inquire“ wäre eine Option; er ist weder gebaut noch gemessen.
   - Folge für die Synthese: „Der Prompt wird kleiner“ (§0 Nr. 5) gilt für Handels- und Reisezüge, nicht am Handelsort. Das Kostenargument entfällt nach der Gesamtregel.
7. **Das Gewerbe beim Erstkontakt ist eine neue Abhängigkeit gegenüber A0.**
   - Beleg: F7 (vergessenes Gewerbe) ergibt viermal N, wo A0 kein Gewerbe braucht; F22 (falsches Gewerbe) sperrte die Händlerin.
   - K10 macht das Gewerbe korrigierbar, aber erst nach einem Fehlzug.
8. **Feilschen ist per Edit sondierbar.**
   - Der Wurf ist je Tag deterministisch und damit fest gegen Swipe. Gerade deshalb bleibt die Annahmegrenze durch wiederholtes Editieren auffindbar (F24); K12 verbirgt sie nur in der Gegenquote.
   - [ENT-429](../../ideenregister/REGISTER.md#ent-429) („Händler dürfen Angebot und Preis ändern“) ist im Prototyp nicht umgesetzt. X8c stützt die Option „zweiter Wurf mit Malus“ nicht. U4 bleibt offen.
9. **Die Mehraufrufe sind strukturell.**
   - Ursachen sind Bestätigungen, die Bindung beim Erstkontakt und das Feilschen als eigener Zug (§5.2). Mit einer Korrektur am Code ist das nicht zu beheben.
   - Folge für die Synthese: Die Behauptung „keine Zusatzaufrufe“ (X5) ist widerlegt.

**Die Annahmen der Synthese im Licht des Experiments:**

| Annahme (Quelle in der Synthese) | Befund | Status |
|---|---|---|
| Modellfehler führen höchstens zu Nichtbuchung (§0 Nr. 5, §2.1 Nr. 5) | roh 13 Fehlbuchungsläufe im Endstand, mit Wächter und M3 noch 7 (Nr. 1, 2, 4) | **widerlegt** |
| Gebucht wird vor der Erzählung (§2.1 Nr. 3) | D 7 → 2, überwiegend mit Platzhalter-Erzählern gemessen; aber N 8 → 37 und mehr Aufrufe; die Ausnahmen (Gabe, Zusage) tragen die Rest-P | **in den Tests bestätigt für D, mit Kosten**; Ausnahmen offen |
| Bindung nur über ID, SKU oder exaktes Label (§2.2) | kein Wortabgleich nötig (X1), aber falsche gültige Zeilen buchen (F11) | **Vertrauen verlagert**, nicht beseitigt |
| Ein Grundmechanismus reicht; höchstens 8 Sonderorte (§0 Nr. 5, §2.4) | kein Fall brauchte Regex auf Prosa; aber 13 Kategorien Sonderlogik, 4 davon Adapterkosten | **teilweise widerlegt** |
| Der Prompt wird kleiner (§0 Nr. 5) | statisch ja; am Marktplatz Erzähler +452 Tokens | **widerlegt** als allgemeine Aussage [E] |
| Keine Zusatzaufrufe (X5) | S1 im Freitext und S11 über A0 | **widerlegt** |
| Der Code wird einfacher und schnell (X6, X7) | 765 Zeilen, Spannen 2.004 [E]; 1,29 ms | **bestätigt** |
| `owner` sofort ungegatet, ohne ENT-Bezug (U9) | B03 geschlossen; Hinlegen gesperrt; ENT-363 und ENT-440 berührt | **in dieser Form widerlegt** |
| Gabe NSC → Spielfigur über `giftFree` nach der Erzählung (§2.2, §2.4 Nr. 4) | F18 und B03 F3 mit Bewegung buchen falsch | **offen**: braucht eigenen Beleg |
| Buchung nach der Zusage eines NSC (§2.2) | X9 27,3 %; F25 P | **Stopp**: strikte Rückfallregel, im Prototyp nicht gebaut |
| Blindgrenze ohne Zusatzzug (U7) | mit M3 Bestätigungszüge, ohne M3 Fehlbuchung | **Zielkonflikt, offen** |
| Feilschen als Tageswurf (U4) | fest gegen Swipe; per Edit sondierbar; ENT-429 nicht umgesetzt | **teilweise bestätigt, offen** |
| Kurzmodus als spätere Option (U8, V5) | X8a 22,7 % | **verworfen** |
| Erfassungsweg für Erzählerzeilen (§2.6) | X8b 50,5 % außerhalb der Zeilen; Identität bleibt Modellsache (F17) | **nötig**, Schutz begrenzt |
| Kopf = Posten (V2) | F17 umging die Prüfung vor K7; Batchtransaktionen ungeprüft | **teilweise geprüft** |
| Keine Buchung aus Prosa | gilt im Prototyp allein, nicht im Zusammenspiel mit dem A0-Gabepfad (F18) | **eingeschränkt** |

Welche Folgerungen daraus zu ziehen sind, steht in [06 Zielempfehlung](06_ZIELEMPFEHLUNG.md). Die offenen Nutzerentscheidungen stehen in [08](08_NUTZERENTSCHEIDUNGEN.md), der Stufenplan in [09](09_STUFENPLAN.md).

---

## 9 · Offline nicht prüfbar

Offline ist gezeigt, *dass* die Befunde aus §8 buchen, nicht *wie oft* sie im Spiel eintreten ([ERGEBNISSE](prototyp/ERGEBNISSE.md) §8):

- **Modelltreue des Planners:** Trifft er Zeilen-ID bzw. Kurz-ID, Menge und Richtung? Die Synthese setzte als Ziel ≥ 95 %. Davon hängt ab, wie oft §8 Nr. 1 eintritt.
- **Preistreue des Erzählers** mit TRADE HERE NOW (Ziel ≥ 90 %): Hält er sich an BOOKED und NOT BOOKED, oder übergibt er trotzdem (F18)? Die Platzhalter-Erzähler der Tests sagen dazu nichts.
- **Extractor im echten Lauf:** Gewerbe beim Erstkontakt (F7, F22) und Antwortzuordnung `by` (F25).
- **Ersatztexte:** `PROTO_PLANNER` (392 Tokens) und `PROTO_EXTRACTOR` (227 Tokens) hat kein Modell gesehen. Ob die Einsparung aus X4 die Qualität hält, ist offen.
- **Echte Tokenzahlen** mit einem Tokenizer statt Zeichen/4, dazu reale Aufrufzahlen mit Swipes und Wiederholungen.
- **Spielgefühl:** Frust durch Nichtbuchungen und Bestätigungszüge, Feilschen (U4), Hinlegen (S0a).

Klären kann das nur ein bezahlter Folgelauf mit echtem Modell (in den Quellen „X-live“). Er braucht einen **gesonderten Auftrag**; Testmodell und Budget sind nach [ENT-416](../../ideenregister/REGISTER.md#ent-416) später zu entscheiden. Ausrichten ließe er sich auf F11, F12, F19, F20, F18 und F25 sowie auf die Zugzahl von S1, T88 und L77 (ERGEBNISSE §8). Im Rahmen dieser Forschung lief kein solcher Lauf.

---

## 10 · Unabhängige Nachprüfung durch den Hauptautor

Der Hauptautor des Berichts hat den Endstand des Zweigs selbst nachgeprüft:

| Prüfung | Stand | Ergebnis |
|---|---|---|
| `node --test tests/v5x/*.test.js` | `e3399c5f` | **146/146 grün** [gemessen] |
| `node tools/test_profile.mjs current` (volle Profilsuite, = `npm test`) | `e3399c5f` | **5.070 Tests, 5.051 bestanden, 19 Fehler** [gemessen] |
| Vergleich der Fehlermenge mit der Basis .301 | `c5ba68ec` | **identisch**: dieselben 19 Fehler, keiner neu, keiner weg; Liste in [daten/baseline_301_failures.txt](daten/baseline_301_failures.txt) |

- **Was das ergänzt:** Der X0-Lauf des Experiments lief auf `4fadad15` mit dem noch nicht eingecheckten Korrekturstand ([x0_final.json](daten/x0_final.json): `dirty: true`). Die Nachprüfung auf dem eingecheckten `e3399c5f` schließt diese Lücke.
- **Welche Tests scheitern** [nachgezählt aus den Fehlermeldungen in `x0_final.json`]: 11 prüfen Reise- und Wegzeiten, 3 PULSE bzw. Ereignisse unterwegs, 3 Orte und das Journal, 1 eine Begegnung in der Welt und 1 die Kontextpackung. Der Kontexttest nutzt einen Verkaufszug als Stichprobe, prüft aber nur den Hash des gepackten Kontexts, keine Buchung. **Keiner der 19 Fehler prüft eine Buchung im Handel**, und alle bestehen schon auf der unveränderten Basis .301.
- **Statische Gegenprüfungen des Kapitelautors** [nachgezählt]: 24 Testdateien mit 146 Tests; `src/v5x` 765 Zeilen; kein Import von `src/v5x` außerhalb der Experimentordner; Stufe 0 umfasst 12 eingefügte Zeilen in drei Dateien; die Kopien unter [daten/](daten/) und [prototyp/](prototyp/) stimmen bis auf entfernte absolute Pfade mit `e3399c5f` überein.

---

## 11 · Nebenbefund: Wiedergabe des Replay-Korpus auf .301

Bei der Nachauswertung des Batch-Korpus fielen in der gespeicherten Replay-Referenz (.292) zwei Auffälligkeiten auf, die nach Produktfehlern aussahen. Für die betroffenen Fälle verhalten sich .300 und .301 dort genauso. Beide entstehen durch die Art der Wiedergabe, nicht im Produkt. Herleitung und Skripte: [NEBENBEFUND_REPLAY.md](analyse/neubewertung/NEBENBEFUND_REPLAY.md).

| Auffälligkeit | Ursache | Gegenprobe | Urteil |
|---|---|---|---|
| Drei scheinbare Doppelbuchungen desselben Angebots (b17-warrior #69/#75, #185/#187, b19-warrior #163/#165) | `tools/replay/replay.mjs:149` spielt jeden Fall **einzeln** auf dem aufgezeichneten Vorzustand des Laufs .125 nach. Damals beantwortete die Engine die erste Zusage mit einer Rückfrage (CLARIFY) und buchte erst nach der Umformulierung. Die neuere Engine bucht schon beim ersten Zug. Der zweite Fall findet im alten Vorzustand das Angebot aber noch offen vor. Die Korpusauswertung addiert diese unabhängigen Einzelfälle. | Verkettet, also mit den Ereignissen des ersten Falls vor dem zweiten, bucht .301 jedes Angebot **genau einmal**. Die zweite Zusage scheitert mit „no such line“ (`src/v4/commands.js:2714`) oder schon an der Schemaprüfung des Planners. | Wiedergabeartefakt |
| Nur 1 statt 31 Questlöhnen | Die aufgezeichneten Jagdaufträge stammen aus der Zeit vor dem Gebietsmodell und haben kein Jagdgebiet. `defeatTally` (`src/v4/guild.js:263`, Z. 278) ordnet ihnen keine Tötung zu, die Abgabe wird verweigert („the engine counts 0 of N“). Eine Spielstandmigration ist bewusst nicht vorgesehen. | Mit der Testübernahme ins Gebietsmodell (`areaChat`, `tests/helpers/area_model.js`) zahlen .300 und .301 jeweils **31 von 31**. | Wiedergabeartefakt |

Folgen für diesen Bericht:

- Die Hauptzahlen der Korpusauswertung (Handelsarten, Questlohn 62 usw.) beruhen auf den aufgezeichneten Originalereignissen und sind nicht betroffen. Betroffen sind nur die Nebenzeilen der Wiedergabe (`gebucht_batch_wiedergabe_301`, `doppelbuchung_…_wiedergabe_301`).
- Mit den 19 Bestandsfehlern von .301 hat der Befund nichts zu tun. Alle 19 betreffen Weg- und Reisezeit, Ortsberichte und Kontextregister (§10).
- Eine Doppelbuchung im echten Spiel wurde nicht gefunden. Zusätzlich sperrt `src/v4/commands.js:2639` jede Zusage auf ein nicht offenes Angebot.
- **Methodische Folge:** Einzelfall-Wiedergaben eignen sich nicht, um Buchungen zu zählen. Für Aussagen über Gold und Inventar braucht es Kettenläufe. Das gilt auch für den X-live-Plan in [09](09_STUFENPLAN.md).

---

## Quellen

**Experimentdokumente** (Kopien aus dem Zweig, Stand `e3399c5f`):
- [prototyp/ERGEBNISSE.md](prototyp/ERGEBNISSE.md): Endstand X0–X9, Matrizen, Korrekturrunde, grundsätzliche Befunde (maßgeblich)
- [prototyp/MESSUNG.md](prototyp/MESSUNG.md): X0, X4–X7, Wortmuster
- [prototyp/KRITIK.md](prototyp/KRITIK.md): adversariale Prüfung, Stand vor der Korrektur
- [prototyp/README.md](prototyp/README.md): Module, API, Abweichungen vom Entwurf, Fixtures

**Arbeitsnotizen:** [AUFBAU_NOTIZ](analyse/experiment/AUFBAU_NOTIZ.md), [X0_NOTIZ](analyse/experiment/X0_NOTIZ.md), [GEGENPROBEN_NOTIZ](analyse/experiment/GEGENPROBEN_NOTIZ.md), [MESSUNG_NOTIZ](analyse/experiment/MESSUNG_NOTIZ.md), [KORPUS_NOTIZ](analyse/experiment/KORPUS_NOTIZ.md), [KRITIK_NOTIZ](analyse/experiment/KRITIK_NOTIZ.md), [KORREKTUR_NOTIZ](analyse/experiment/KORREKTUR_NOTIZ.md)

**Daten:** [fault_matrix.json](daten/fault_matrix.json), [adversarial_matrix.json](daten/adversarial_matrix.json), [calls.json](daten/calls.json), [v5x_metrics.json](daten/v5x_metrics.json), [x0_baseline_301.json](daten/x0_baseline_301.json), [x0_final.json](daten/x0_final.json), [baseline_301_failures.txt](daten/baseline_301_failures.txt), [corpus_x8a.json](daten/corpus_x8a.json), [corpus_x8b.json](daten/corpus_x8b.json), [corpus_x8c.json](daten/corpus_x8c.json), [corpus_x9.json](daten/corpus_x9.json), [corpus_prices.json](daten/corpus_prices.json), [corpus_kinds.json](daten/corpus_kinds.json)

**Entwurf und Kanon:** [SYNTHESE_VOR_EXPERIMENT.md](analyse/entwurf/SYNTHESE_VOR_EXPERIMENT.md) (§2 Zielarchitektur, §5 Nutzerentscheidungen, §6 Experimentplan), [R6 Kanon und Entscheidungen](analyse/bestandsaufnahme/R6_KANON_ENTSCHEIDUNGEN.md), [02_DESIGN_KANON.md](../../02_DESIGN_KANON.md), [Ideenregister](../../ideenregister/REGISTER.md)

**Code** (nur gelesen): Produkt .301 = `c5ba68ec`; Experimentzweig `experiment/trade-architecture` bis `e3399c5f`. Zitierte Stellen: `src/v4/trade.js:120`, `:148`, `:534–546`, `:826`, `:1144`; `src/v4/world.js:4129`, `:5130`; `src/v4/commands.js:2225`; `src/v4/domain.js:229`; `src/v4/items.js:631`; im Zweig `src/v5x/*.js`, `tests/v5x/lib.js`.
