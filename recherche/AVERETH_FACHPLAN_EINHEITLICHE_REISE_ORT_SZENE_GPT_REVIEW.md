# Avereth – unabhängiger GPT-Fachplanreview: einheitliche Reise-, Orts- und Szenenbuchung

**Stand:** 03.12.2026 · **Fachplan:** [`AVERETH_FACHPLAN_EINHEITLICHE_REISE_ORT_SZENE.md`](AVERETH_FACHPLAN_EINHEITLICHE_REISE_ORT_SZENE.md), veröffentlicht mit `61bc9286` · **Produktpin:** [`.284 / 0fe1ba53`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/0fe1ba5371028100da6ed72fd8d30c2206f669a5/avereth-engine).

**Auftrag:** unabhängiger Review des Fachplans am Code und an den vier Ausgangs-/Gegenberichten; **keine Implementierung**.

**Prüfstatus:** Den gesamten Fachplan (911 Zeilen) und alle vier vorangegangenen Architektur- und Gegenreviews gelesen; kritische Codepfade und die zentralen Vokabular-/State-Schnittstellen statisch auf `0fe1ba53` abgeglichen. Die zugehörigen User25-Originalbefunde wurden aus der archivierten Ereignis- und Chat-Auswertung und den unabhängigen Gegenproben abgeglichen. **Keine eigenen Node-Tests, keine Provider-/ST-Läufe und keine neuen empirischen Modellmessungen ausgeführt**. Eine Plausibilitäts- oder Codeprüfung wird nicht als dynamischer Test ausgegeben.

## 1. Entscheidung

**Architektur-GO mit verbindlichen Planpräzisierungen; kein Implementierungs-GO für die Fassung vom 03.12.2026.**

Die gemeinsame Grundrichtung beider Gegenreviews ist sachgerecht: eine vorab begrenzte Bewegungsberechtigung, einmalige Bestätigung des tatsächlich erreichten Endpunkts nach N/X, ein Schreiber für Reise- und Ortsereignisse. Besonders gelungen sind die Trennung von Außenseite/Innenseite, die Bindung an bestehende Engine-Autoritäten, der Schutz vor erfundenen Dungeonwegen, die Beibehaltung von Event-Fold und die geplante Abschaffung formgebundener Sonderwege.

Die unten benannten Lücken betreffen jedoch **genau die Frage, ob ein frei erzählter neuer Ort zuverlässig und ohne falsche Folgen buchbar ist**. Sie sind vor Etappe E1 als präzise Vertragsregeln zu schließen, nicht mit neuen Wortlisten.

## 2. Pflichtkorrekturen vor Implementierung

| ID | Bewertung | Planstelle | Konsequenz |
|---|---|---|---|
| **GPT-ORT-01** | **Pflicht – Zustandsintegrität** | §3.5 Rückfall, §5.3, R1 | Ein nicht zugeordneter fremder Außenort darf seine lokalen Folgen nicht automatisch auf den Ursprungsort übertragen. |
| **GPT-ORT-02** | **Pflicht – Spielerhoheit** | §3.5 Kürzung Schritt 2, A1b | Die Elternbeziehung eines gemeldeten Innenraums ist kein Nachweis einer erreichten Außenschwelle. |
| **GPT-ORT-03** | **Pflicht – offene Welt** | §3.2 `search`, §3.4, A3/A14 | Eine erstmalige freie Entdeckung muss auch ohne vor dem Zug bestehenden `MARK` möglich sein, sonst bleibt ein Teil der Sandbox unbereisbar. |
| **GPT-ORT-04** | **Pflicht – mehrteilige Bewegung** | §3.1, §4.1, §4.5, §7 | Zuordnung von mehreren `arrive` zu mehreren Schritten und Abhängigkeit des Folgeschritts vom **wirklich gebuchten** Vorhalt sind nicht eindeutig genug. |
| **GPT-ORT-05** | **Pflicht – Integrationsvertrag** | E1–E4, §6, R12 | Der Übergang aller `auth.gos`-Verbraucher zu typisierten Schritten ist noch nicht vollständig spezifiziert; sonst werden Such-/Standpunktschritte als Reisen behandelt. |
| **GPT-ORT-06** | **Pflicht – Parser** | §3.6, E1, §6 | Die neue Felddefinition `arrive.realizes` fehlt in der Änderungsliste für `content/deltas.json`, der maßgeblichen Quelle der Delta-Schemata und Prompts. |

### GPT-ORT-01 – Falsche Folgen am Ursprung

**Befund.** §3.5 sagt, dass bei einem nicht gebundenen neuen Außenknoten dessen `arrive.evidence` als `scene.focus` am bisherigen Ort genutzt wird. §5.3 schreibt dazu: „Folgen des nicht angelegten Außenknotens gehören zum Ursprung (gleiches Gebiet, nur Außenseite)“. Das ist nicht hinreichend sicher. Zwei Stellen desselben Jagdhabitats sind keine identische aktuelle Szene. Ein Wolf, ein eingestürzter Eingang oder eine dortige Person darf nicht deshalb am PC auftauchen, weil die Ankunft abgelehnt wurde. Gerade dieses unbelegte Übertragen ortloser Folgen hatte Claudes Gegenreview zu seiner eigenen Erstarchitektur bereits verworfen.

**Korrektur:** Standpunktbeleg **nur** als lokale Sicht-/Fokusinformation verwenden, wenn er tatsächlich den sicheren Beobachterstandort beschreibt. Eine nach einer nicht angenommenen Ankunft berichtete ortsabhängige Folge bleibt abgelehnt, solange kein unabhängiger, positiver Beleg ihre **Wahrnehmbarkeit bzw. Verortung am gesicherten Punkt** trägt. `scene`/Phase eines Deltas nicht pauschal umschreiben. Keine implizite Übertragung von `creature.new`, `person.new`, `feature` oder Angriff auf den Ursprung.

**Belege:** Fachplan §3.5/§5.3; [Claude-Gegenreview §7.2](AVERETH_REISE_ORT_ARCHITEKTUR_CLAUDE_REVIEW_WORK.md), [Work-Gegenreview §4](AVERETH_REISE_ORT_ARCHITEKTUR_WORK_REVIEW_CLAUDE.md); `world.js:1571–1583`.

### GPT-ORT-02 – Außenschwelle nicht aus Parent erfinden

**Befund.** §3.5 Schritt 2 und A1b lassen die Außenschwelle als erreicht gelten, wenn X nur die Innenankunft meldet, aber den Außenschauplatz als Parent angibt. Ein `parent` beweist Zugehörigkeit, keine tatsächliche Zwischenankunft. Das widerspricht Leitprinzip L4 („Keine erfundene Zwischenankunft“).

**Korrektur:** Außenankunft nur bei **konkretem, als erreicht nachgewiesenem** Wegpunkt: beispielsweise bereits bestehendem, auf der gewählten Route erreichbarem Tor mit passendem Ankunftsbeleg oder einer im Erzählverlauf bestätigten Außenschwelle. Eine Parent-Angabe allein reicht nicht. Fehlt der Beleg, bleibt der letzte bestätigte Standort; ein von dort sichtbarer Eingang kann allenfalls als `reported`/Hinweis bestehen. A1b um eine negative Probe „Innenort mit neuem Parent, ohne erzählte Außenankunft“ ergänzen. Ein echtes Hindernis am Eingang darf als Ereignis an der bereits belegten Außenseite bleiben.

### GPT-ORT-03 – Ankerlose erste Entdeckung und Ankertypen

**Befund.** §3.4 bindet einen neu erreichten Außenort nur an ein explizites `realizes` oder, ohne dieses, an genau einen **bereits unverwirklichten** Anker. Eine offene Suche/Erkundung kann aber gerade erstmals eine Höhle, Ruine oder einen Bau finden, ohne dass zuvor ein `thread sign` oder Link existierte. §3.2 verspricht für `search track` trotzdem einen passenden neu entstandenen Unterort. Ohne eigenen Fall hierfür bleibt die Spezifikation widersprüchlich.

Zudem werden `thread sign` und `link` in §3.4 als Verwirklichungsanker zusammengefasst, obwohl ein `link` bereits **zwei** Endpunkte und eine Wegbeziehung hat. Ein `feature` wird als mögliche Ankerquelle im Claude-Gegenreview genannt, im Fachplan aber nicht als Quelle aufgeführt. Maximal sechs `MARKS` können ältere, weiterhin sichtbare/bekannte Zugänge aus der Modellliste verdrängen.

**Korrektur:** Zwei Arten von neuen Zielen ausdrücklich unterscheiden:
1. **Gebundene Wahl** eines zuvor gezeigten Ziels: Anker-ID und eindeutige Beziehung obligatorisch, kein beliebiger anderer Unterort.
2. **Offene, autorisierte Entdeckung** im Gebiet: darf bei nachgewiesenem Such-/Erkundungserfolg einen neuen Ort schaffen, auch ohne Voranker, unter eindeutiger Begrenzung auf den gewählten Suchraum und tatsächliche Prosa-Ankunft.

Je Quellentyp definieren, ob auf vorhandenen Ort, eine Schwellenkante, ein Feature oder einen bislang nur berichteten Hinweis verwiesen wird. Für Links vorhandene Endpunkt-ID verwenden statt den Link selbst als neuen Ort zu „verwirklichen“. Ein `MARKS`-Limit darf bekannte erreichbare Wege nicht löschen; im Zweifel bestehen die Orte und Links im Katalog weiter.

**Offen zu verifizieren:** Welcher Anteil der heutigen ungebundenen `roam`-Ankünfte auf solche Erstentdeckungen entfällt. Der Fachplan kennzeichnet die vier Fälle selbst als noch nicht einzeln geprüft (B12).

### GPT-ORT-04 – Schrittzuordnung, Bedingung, gesicherte Teilstrecke

**Befund.** §4.1 ordnet `arrive` einem Schritt notfalls über „Erzählfolge (erster offener Schritt, dessen Enden passen …)“ zu. Das Delta besitzt bisher nur eine **eigene Delta-`seq`**, keine eindeutige `go.seq`-Bindung. Mehrere neue Ziele im gleichen Gebiet oder zwei nacheinander gewählte Wege können sich bei dieser Heuristik überlappen. §3.1 setzt zudem den Ausgang eines Folgeschritts vorsorglich auf das Ziel des vorherigen Schritts. Dieses Ziel kann aber unerreicht sein.

**Korrektur:** Für wirklich mehrdeutige Mehrschritt-/Mehraufenthaltsantworten eine **optionale, bedarfsweise notwendige Schrittreferenz** in X oder eine anderweitige nachweisbar eindeutige Zuordnung definieren. Bei einer einzigen bekannten Reise bleibt der heutige einfache X-Vertrag. Folgeschritte, `needs`, bedingte Zahlung/Übergabe, Begleitung, `after` und `guide` müssen den **gebuchten** Zwischenstand lesen, nicht bloß den geplanten. Auf einen nicht erreichten Vorhalt darf kein späterer Schritt als bereits ausgeführt aufbauen. Zulässige unabhängige Handlungen am Start bleiben bestehen.

**Codebeleg:** `commands.js:2421–2532` hat `needs`, `happened`, `afterTravel`; `world.js:1409–1420` nutzt `startOf`/`startReached`; `extract.js:150–162` trennt erwartete Spielerbefehls-IDs von Delta-`seq`. Diese Zusammenhänge dürfen beim neuen Auflöser nicht still zusammenfallen.

### GPT-ORT-05 – Typisierte Schritte ≠ bisherige GO-Liste

**Befund.** Der Plan möchte `auth.gos` zum einzigen Behälter auch für `approach`, `search`, `gather`, `errand` machen. Heutige Verbraucher setzen dort jedoch tatsächlich Reise-/GO-Semantik voraus. Die E1-Tabelle nennt einige, aber §9 R12 zählt nur Dateinamen und prüft nicht die spezifischen Aufrufvoraussetzungen.

Beispiele aus dem Produkt:
- `world.js:700`: `journeyTime = explicitTravel && auth.gos.length > 0`, also künftig auch bei reiner Suche wahr, wenn nicht umgestellt.
- `world.js:1409–1424`: `goSteps`, `startOf`, PULSE-Etappenzuordnung lesen die Liste als Reiseabfolge.
- `world.js:2650–2770`: `goStepAt`, `expected` und Mindest-Reisezeit hängen an GO-Schritten.
- `state.js:222–233`: `scene.moved` interpretiert weiterhin `last.outcome.auth.go` und `go.enter.root` für `scene.approaching`.
- `extract.js:737–770,842–870`: Reisezielquittungen sind speziell mit `expected_keys=go` verknüpft.
- `commands.js:348,378,1564,1986,2474`: spätere Handels-/Quest-/Aktionsbedingungen lesen `auth.gos` mit bisheriger Bedeutung.

**Korrektur:** Vor E1 eine **funktions- und feldgenaue Verbraucherkarte** vorlegen, nicht nur eine Dateiliste. Der einzige Behälter ist in Ordnung, sofern alle Verbraucher nach `relation`, bestätigtem Endpunkt und Aktivitäts-/Reiseart filtern. `auth.go`-Leser und `scene.approaching` ausdrücklich behandeln. Nicht jedes `activity.search/gather/errand` ist eine neu gewählte Ortsbewegung; die normalen Aktivitäts-/Zeit-/PULSE-Rechte bleiben getrennt. Bestehende `auth.c`-Schutzwirkung sichern, unabhängig von der Anzahl der Schritte.

### GPT-ORT-06 – Zentrales Vokabular und erwartete Quittung

**Befund [S].** `extract.js:152–168` baut die strict-validierte `arrive`-Struktur aus `content/deltas.json` (`vocab.deltas`). Im Fachplan E1 wird nur `extract.js` für `arrive.realizes` aufgeführt. Tatsächlich hat der Delta-Typ `arrive` in `content/deltas.json:178–202` noch kein Feld `realizes`. Eine Änderung ausschließlich in der JavaScript-Datei wäre unvollständig.

**Korrektur:** `content/deltas.json` samt Beschreibung, Schema/Parser und Prompt-Ausgabe in E1 aufnehmen; `expected.approach.at` ebenfalls in `EXPECTED_SHAPES` und im erwarteten Text vorsehen. Prüfen, dass Fehlen des optionalen Felds normal akzeptiert wird, falsche IDs nicht einfach gebucht werden und dieselbe Nutzer-/X-Nachricht bei den neuen `expected_keys` vollständig bleibt. Für Planner entsprechend `content/commands.json` in E3, wie schon vorgesehen.

## 3. Weitere notwendige Präzisierungen

**GPT-ORT-07 – Gebäudeseite und Kantenidentität [Pflicht innerhalb E2].** §3.5 verwendet `site` als Außenknoten, zugleich ist im vorhandenen Ortsbuch eine Gildenhalle oder ein Laden ein `site`, in dem Alaric bereits *innen* steht. `kind:site` allein ist kein Nachweis für eine Außenseite. Definiere die tatsächlichen Seiten über Ort, `open`, Parent und bestätigte Kante/Schwelle. Kein automatisch außen angenommener Laden- oder Gildenraum. Positive/negative Proben für ein normales Haus sowie einen offenen Platz ergänzen.

**GPT-ORT-08 – Anker-/Suchzweck ohne neue Wortdeutung [E3].** Der Plan verspricht keine neuen Wortlisten, gibt aber bei `activity.search` den Suchzweck `trade|track|look` als „Engine aus activity“ an. Das aktuelle Activity-Schema enthält nur `kind:search` plus freien Text (`content/commands.json`); für die Unterscheidung fehlt also derzeit eine typisierte Quelle. Festlegen, wie der Planner die Art semantisch mitteilt, oder welche *vorhandene* deterministische Fachfunktion die Einordnung bereits autorisiert. Eine neue Keyword-Heuristik zur Wegberechtigung wäre gegen die Architekturentscheidung.

**GPT-ORT-09 – Integrationsprobe Hindernis/Eintritt [E0/E1].** Fall A1c verlangt eine `attempt`-Prüfung gegen die Platte und danach `enter` im selben Zug. Der heutige `attempt` wird im Spielerzug vor der Erzählung geprüft (`commands.js:2230 ff.`, `features.js`), der Weg erst nach X endgültig gebucht. Beschreibe die `needs`-/Erfolgsbindung und prüfe sowohl gelungenen als auch misslungenen Versuch. Keine sichere Öffnung oder Ankunft nur weil der Narrator „geht vorbei“ schreibt.

**GPT-ORT-10 – Nachweis vor vollständigem Rückbau [Etappengate].** E3 erkennt ausdrücklich an, dass eine neue Planner-/Extractorsemantik offline nicht natürlich gemessen werden kann, E4 entfernt dennoch die Ersatzpfade vor der ersten natürlichen Abnahme (§10.5). Eine kurze, ausdrücklich freizugebende reale Modell-/Spielprobe **zwischen E3 und E4** wäre risikoreduzierend. Wenn keine Freigabe für echte Providerkosten vorliegt, E4 als statisch/offline technisch geprüft kennzeichnen, aber nicht als natürlich abgenommen. Keine automatische neue Modellserie.

**GPT-ORT-11 – Nutzerentscheidungen [vor E1/E2].** [N1] und [N2] sind tatsächlich offene Spielregeln; E1/A1a verlangen schon verbindlich +3 Minuten und erlaubte `search`-Enden, E2 weitere Händlerorte. Sie müssen **vor Implementierung des davon abhängigen Moduls** bestätigt werden. [N3] kann nach Abschluss als redaktionelle Nachführung erfolgen. Der Review trifft keine Kanonentscheidung des Nutzers.

## 4. Ergänzung des Abnahmekatalogs

Die vorhandenen A1–A16 sind eine starke Grundlage, aber die folgenden isolierten Gegenpaare müssen hinzu:

| Test | Positives Soll | Schutzfall |
|---|---|---|
| **T1 – Keine unberechtigten Ortsfolgen** | Vor der Abfahrt oder am ausdrücklich erreichten Standort erzählte Figuren/Objekte bleiben | Unklarer/neuer Außenort ohne Bindung: seine Wölfe, NPCs und Features werden **nicht** zum PC im Ursprungsgebiet gezogen |
| **T2 – Außenseite wirklich erreicht** | Erzählung bestätigt Eingang, Hindernis stoppt den Weg nach innen → PC außen, Hindernis außen | Nur ein `interior.parent` nennt den Eingang, keine erzählte Außenankunft → keine erfundene Außenposition |
| **T3 – Erste Entdeckung ohne MARK** | Autorisierte freie Suche findet in neuem Gebiet erstmalig eine Höhle/kleine Stätte, ohne Voranker; eine echte Ankunft wird einmal korrekt gebucht | Ungewählte Höhle oder ein anderer Suchraum wird nicht automatisch erreicht |
| **T4 – Mehrere Ziele und Teilstrecken** | Zwei Schritte mit zwei klaren Orten, Zeit und Mitreisenden, je richtig zugeordnet | Schritt 1 scheitert: Schritt 2, sein Verkäufer und sein Quest-/Kampfzustand werden nicht als am Ziel eingetreten gebucht |
| **T5 – Gleiches Gebiet, mehrere Anker** | Wiederkehr zu altem, zuvor gesehenem Eingang trotz mehr als sechs jüngerer MARKS; keine Dublette | Zwei offene Anker oder falscher X-Anker: kein willkürlicher Ersatz-Eingang |
| **T6 – Aktivität vs. Reise** | `search`/`gather`/`errand` mit unverändertem PULSE, Zeit, Suchcheck und gegebenenfalls legitimer lokaler Entdeckung | Reine Tätigkeit am Standort löst keine Mindest-Reisezeit, keinen neuen Reisehalt, keine frei gewählte Fernbewegung aus |
| **T7 – Parser + Persistenz** | `realizes`, optionale `expected.approach.at`, zwei Aufenthalte, Swipe → gleicher aktiver Fold | Kein Zusatzfeld: kein Repair allein dafür; falsches Feld/ID: keine unberechtigte Buchung |
| **T8 – Eintritt an einer Gebäudeschwelle** | Außen vor einem Laden, danach tatsächlicher Eintritt, Verkäufer erst innen präsent | Nur bis zur Haustür / geschlossene Tür: kein Innenraum, keine dortige Händlerinteraktion |
| **T9 – Hindernis und anschließender Eintritt** | `attempt` erfolgreich, danach ausdrücklich abhängiger `enter` in derselben Nachricht | `attempt` misslingt: kein Eintritt, keine Doppelzeit, keine Folgen innen |

Alle neuen Positiv- und Negativfälle **durch den regulären Parser und bis zum nächsten Zug** abnehmen. Die User25 Originale A1–A3 bleiben maßgeblich; synthetische Antworten klar markieren. Nicht die reine Anzahl unterdrückter `delta.rejected` als Erfolg werten.

## 5. Freigabestatus und nächste Aktion

**Bestätigt:** Architektur B, ein gemeinsamer Bewegungsbeleg, eine Endpunktauflösung, einzelne fachliche Schutzautoritäten und die Etappenrichtung E0–E4. Keine pauschale Engine-zuerst-Vorabbuchung, keine Regex-/Wortlautpatches, keine zusätzlichen normalen Spielerbestätigungen.

**Noch zu korrigieren:** GPT-ORT-01 bis -06 als Blocker vor E1; -07 bis -09 müssen in den betreffenden Etappen ausdrücklich spezifiziert und getestet werden; -10/-11 sind Abnahme-/Entscheidungsgates.

**Empfehlung:** Claude korrigiert **denselben Fachplan vollständig** (kein zweiter konkurrierender Plan), mit einer knappen Änderungsmatrix GPT-ORT-01 bis -11. Danach reicht ein **gezielter GPT-Restreview** der überarbeiteten Stellen und der angrenzenden Datenverträge. Keine erneute allgemeine Architekturstudie und keine weiteren OpenRouter-Serien allein zur Planprüfung.

Die offenen persönlichen Nutzerentscheidungen N1/N2/N3 dürfen weder als beschlossen ausgegeben noch durch Testfixtures implizit vorweggenommen werden.

**Keine Implementierung, kein neuer Build und kein Testcode in diesem Review.**
