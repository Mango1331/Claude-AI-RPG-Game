# Wie die Befunde nachprüfbar sind

## Abgrenzung

Der Arbeitsauftrag vom 21. Dezember 2026 betrifft D und den Extractor. Die früheren Forschungsordner sind Quellen. Deren Gebühren gehören zu den damaligen Aufträgen. Der Vergleich benutzt vorhandene Antworten zusätzlich als kostenfreie Kontrollen. Die 16 Originalfälle, 129 neu berechneten Generationen und 144 manuell bewerteten Endzustände sind verschiedene Zähleinheiten.

* Der [Laboraufruf](werkzeuge/bench.py) erzeugt aus Originalbelegen oder den [neu zusammengestellten Aufträgen](labor/requests/) Anfragen an das Spielmodell. Pro Fall liegen versandte Parameter, Antworttext, Nutzungsdaten, Zeit und Generation im selben JSON neben dem Belastungsbeleg. Optionale interne Reasoning-Texte wurden verworfen. Die gemeldeten Tokenzahlen bleiben auswertbar. Der Fehlversuch OFF ist separat gekennzeichnet.
* Im Spiel entscheidet Codex. Die pro Bildschirm protokollierte Rolle `player` ist die lokale Übergabe des sichtbaren ST-Bildes, der Bedienelemente und der Eingabeentscheidung. Sie verbraucht null Provider-Tokens und null USD. Die Entscheidung erfolgt über die private Mailbox, nummerierte UI-Elemente, Optionen und das normale Texteingabefeld. Öffnen des Atlas, Fertigkeitsauswahl und Absenden sind drei mögliche Schritte, aber erst der letzte erzeugt eine Spieleingabe. Für die UI-Quote zählt nur diese. Der Runner kontrolliert die Ansicht unmittelbar vor jedem Klick.
* Vier Kampagnen mit eigenen Profilen, Weltzuständen und Seeds. Ausgangsfigur ist jeweils Alaric. Die Kürzel unterscheiden Aufzeichnungen und Perspektiven. Port, Klasse, Ursprung, Grenzen und Quellstand stehen bei jedem Lauf. In den archivierten Konfigurationen bleibt die Kostenfreigabe ausgeschaltet. Es gibt keine Modellrolle für die Bewertung.
* Das verwendete [Modell und seine Preisbindung](werkzeuge/bench.py) sowie der [Runner-Patch](werkzeuge/runner.patch) legen Wafer ohne Fallback fest. Die Preisobergrenzen sind 0,042 und 0,184 USD je Million Eingabe- und Ausgabetokens, keine Grundgebühr. 180.000 Tokens selbst zum höheren Preis ergeben 0,03312 USD. Vor jeder Anfrage werden 0,034 USD blockiert. Im Labor erfolgt dies unter Dateisperre, im Spiel separat für jede Kampagne. Die Summe der Hüllen ist 0,62 + 3 × 0,45 = 1,97 USD bei einer absoluten Grenze von 2 USD. Protokollierte Reservierungen ohne Rechnung werden im ungünstigsten Fall mitgezählt.
* Geprüfte Fortsetzungen übernehmen nur das nachweislich verbleibende Geld und die übrige Zahl an Spieleingaben. In Glassmere änderte sich vor Wren S30 die sichtbare Oberfläche. Der Runner brach vor Ausführung ab. Die lokale Wahl blieb im Belegjournal. Der [Übernahmenachweis](diagnostik/WrenR.json) verbindet die ersten 13 Chatnachrichten und die bereits verbrauchten 0,003161300 USD mit dem zweiten Prozess WrenR und dessen abgerundeter Grenze von 0,446 USD. Der alte Speicherstand wurde unverändert in einem neuen ST-Chat geöffnet.

## Vom Bericht zur Quelle

**M** ist der nullbasierte Index einer Chatnachricht ohne die ST-Metadatenzeile. **S** ist der einsbasierte Bedienschritt. Lokale Schritte beginnen bei Fortsetzungen von vorn. Die Gesamtreihe [actions.tsv](auswertung/actions.tsv) verbindet S mit Segment und lokalem Schritt. [inputs.tsv](auswertung/inputs.tsv) enthält nur tatsächliche Eingaben. Die vollständige Geschichte einer fortgesetzten Kampagne steht im letzten Rohchat. Frühere Abschnitte werden in den Gesamtsummen nur einmal gezählt.

| Datei pro Segment in [kampagnen](kampagnen/) | Bedeutung |
|---|---|
| `tape.jsonl.gz.raw.jsonl.gz` | ST-Rohchat einschließlich der ersten Metadatenzeile, Texte, Engine-Aufzeichnungen und Systemmeldungen |
| `tape.jsonl.gz.raw.jsonl.receipts.gz` | Originaljournal mit sichtbarem Bildschirm, lokaler Entscheidung, Anfragen, Modellantworten und Einzelkosten |
| `tape.jsonl.gz` | Versionen, Start, Aktionen, Änderungen des Chatverlaufs und Zustandsprüfsummen |
| `tape.audit.json`, `verify.json` | Segmentprüfung und unabhängige Engine-Wiedergabe. Die reguläre Abschlussprüfung liegt bei ordentlich geschlossenen Segmenten vor. |
| `auswertung/` | Eventexport, lesbarer Chat, Ergebnisdaten und lokale Metadaten |

Für die Auswertung einer Begegnung sind die Meldung einer Figur, ihre Anwesenheit, die Kampferöffnung und die erste Aktion getrennt. Ein durch Alaric eröffneter Kampf bleibt einer, selbst wenn ein Gegner durch Initiative zuerst zieht. Eine geschlossene Zufallsprüfung ist kein offenes PULSE-Ereignis. Eine gezielte Spurensuche, Jagd oder Verfolgung ist keine spontane Überraschung. Ein Ortsname in der Erzählung genügt weder für eine Atlasentdeckung noch für einen Dungeon.

Die Hilfsdateien dokumentieren die tatsächliche Umgebung. Laufpfade unter `/workspace/dx` und Git-Arbeitsverzeichnisse gehören zum Versuch. Für einen Offline-Abgleich genügen die enthaltenen Dateien und Python 3. Im Wurzelverzeichnis dieses Berichts ausführen.

```sh
python3 werkzeuge/check.py
sha256sum --quiet -c SHA256SUMS
```

Der [Laborprüfer](bericht-referenz/PRUEFUNG.md) prüft zusätzlich gegen die historischen Dateien, wenn der vorige Ordner daneben liegt. Der [Engine-Nachweis](bericht-fold/H-SCHLUSS.md) beschreibt die erneute Zustandsbildung aus den archivierten Antworten. Die Live-Skripte sind Dokumentation. Ein erneuter Live-Aufruf würde eine neue kostenpflichtige Studie beginnen.

## Welche Unterbrechungen bleiben in den Originalen?

* **Pike bei S45**. Nach zwei bezahlten Planner-Antworten ohne Platz für den Befehl kam für die dritte Anfrage innerhalb der Frist keine Antwort zurück. Der gespeicherte Freitext M27 des ersten Prozesses enthält keinerlei Engine-Aufzeichnung. Der Zustand nach 27 und 28 Nachrichten ist identisch. Der [Fortsetzungsbeleg](diagnostik/PikeR.json) enthält den Hash, die Kosten der beiden Versuche sind im Journal, 0,034 USD bleiben vorsorglich blockiert. Die [Wiederherstellung](werkzeuge/recover.py) nimmt exakt die ersten 27 Zeilen nach dem Kopf. Der separate Rohchat enthält den ungebuchten Satz weiterhin. In der verbundenen Folge ist M27 bereits die erste tatsächlich gebuchte Aktion von PikeR. Die Entscheidung danach war meine eigene.
* **Iris bei S79**. Ein Zahlenfeld erwartete eine Zeichenkette. Die Eingabe erreichte das Spiel nicht. [IrisR](diagnostik/IrisR.json) setzt mit allen 43 Nachrichten fort. Mit `"50"` statt `50` als Feldwert ließ sich die Übergabe anschließend regulär anbieten. Das Scheitern der späteren Übernahme ist ein anderer Befund.
* **WrenR bei S71**. Ein Klick auf Wynne lief nach 30 Sekunden aus. [WrenRR](diagnostik/WrenRR.json) konnte bei 45 identischen Nachrichten anknüpfen.
* **WrenRR bei S34**. Hier war der Sprint bereits gebucht, als die Bestätigung des Speicherns ausblieb. Das Tape endet nach 33 Schritten bei 57 Nachrichten, der ST-Chat enthält 59. Die Kommentaranfrage im offenen Journal hat eine eindeutige Rechnung. [Beide Engines](diagnostik/bridge.json) reproduzieren auch M57 und M58 genau, einschließlich des neuen Endzustands. Der [Prüflauf](werkzeuge/bridge.mjs) nutzt die unveränderten Ereignisse und Belege. WrenRRR setzt nach diesem Zug fort. Dieser aus ST rekonstruierte Klick steht in der Auswertung als `fromRawOnly` ohne erfundene Dauer. Das Originaltape bleibt unverändert.
* **WrenRRR S40 und Cairn S95**. Bei beiden Enden meldet der Runner HTTP 429 für den Narrator. Die letzten zwei belegten Klicks tragen ebenfalls `fromRawOnly`. Die [Reise](diagnostik/trip.json) steht im ST-Rohchat M77 mit fünf Ereignissen ohne Ortswechsel. Der [Rückkehrstein](diagnostik/stone.json) steht in M45 mit sieben Ereignissen einschließlich Verbrauch und Ortswechsel. Keine Antwort ergänzt, keine gestoppte Anfrage wiederholt. Beide Aufzeichnungen enden offen. [Reiseprüfung](werkzeuge/last-trip.mjs) und [Steinprüfung](werkzeuge/stone.mjs) kontrollieren den vorigen Stand und den vollständigen ST-Stand gegen die Engine. In allen drei Fällen mit gebuchtem Überhang beziehen sich `summary.state`, Schrittzahl und Kosten des Tapes auf den bestätigten Teil. `rawState`, die Eventexporte, Figur und Szene erfassen auch den Schluss des Rohchats.
* **Cairn** startete erst nach Pikes Tod aus der freigewordenen Hülle. Aus 0,45 USD abzüglich 0,011992274 USD Rechnungen und 0,034 USD Vorbehalt wurden 0,30 USD neu zugeordnet. Damit bleiben auch beim vollständigen Verbrauch dieses Anteils die ursprünglichen Gesamtgrenzen gewahrt. Neue Spielfigur, neuer Seed und die beiden zusätzlichen Schutzänderungen. Die gesonderte [Abrechnung](werkzeuge/settle.py) hat Vorrang vor der Summe der überlappenden Konfigurationslimits in der Spielstatistik.

Die Aufnahme erfasst auch lokale Entscheidungen vor abgebrochenen Klicks. Zeitangaben vom ersten Start bis zum Abschluss enthalten Diagnose- und Fortsetzungspausen. Die Prozessorlaufzeiten stehen als `processSeconds` daneben. Rohchats sind stets unverändert. `log` ist der jeweilige Runner-Auszug. In den Auswertungen bezeichnet `S` die verbundene Schrittfolge, in den individuellen Spielberichten den Schritt des ausdrücklich genannten Prozesses. Sichten nach einer Aktion können daher die nächste Nummer tragen.

## Rechnungen und Vorbehalte

| Quelle | eindeutige Generationen | USD laut Einzelbelegen | USD ohne endgültigen Einzelbeleg reserviert |
|---|---:|---:|---:|
| [Extractor-Labor](labor/ledger.tsv) | 129 | 0,108858174 | 0,034 |
| [SillyTavern](auswertung/ledger.tsv) | 131 | 0,063560680 | 0,102 |
| Summe | 260 | 0,172418854 | 0,136 |

Der [Stand zu Beginn](kosten/before.json) war 26,216399339 USD, der [Stand am Ende](kosten/after.json) 26,389957941 USD. Der [erneute Abruf](diagnostik/usage-final.json) bestätigte den Endwert. Der **Zuwachs von 0,173558602 USD** übersteigt die Summe individueller Generationen um 0,001139748 USD. Eine abgerechnete Anfrage nach dem Planner-Timeout wäre eine mögliche Erklärung. Dem Kontostand lässt sich keine Generations-ID zuordnen. Damit bleibt die Differenz ungeklärt.

Die [Abrechnung](kosten/settlement.json) blockiert für die Laborablehnung HTTP 400, den Planner-Timeout und beide HTTP 429 je 0,034 USD, auch ohne Nachweis einer Belastung. Belege plus vier volle Vorbehalte ergeben **0,308418854 USD**. Selbst wenn die Kontodifferenz vollständig zusätzlich anfiele, wären es 0,309558602 USD. Die bereits belegte Kommentaranfrage beim verlorenen Leseabgleich ist nur einmal enthalten. Der Runner zählt lokale Entscheidungen in manchen Aufrufzahlen mit. Die bezahlten Spielrollen verteilen sich auf 51 Erzählungen, 52 Extraktionen, 21 Planungen, vier Kommentare, eine Gruppenentscheidung und zwei Forge-Aufrufe.

## Verzeichnisse und Zeitmessung

Für die in einzelnen Teilberichten genannte Arbeitsstruktur entspricht `tools/` hier [werkzeuge/](werkzeuge/). Für die ausführbaren Nachstellungen in einem separaten Arbeitsverzeichnis diese Kopie unter `tools/` und die Daten unter `labor/` ablegen. Die 16 Originalfälle liegen unverändert im [Nachbararchiv](../openrouter-20261221-narrator-lore/). Die [Prüfsummen](SHA256SUMS) erfassen den vorliegenden Berichtsordner außer der Liste selbst. Zwischenstände wie `segments-before.log` dienen der Diagnose. Für die Schlusszahlen gelten [Gesamtauswertung](auswertung/overall.json), [Rohbelege](kampagnen/) und [Abrechnung](kosten/settlement.json).

In [actions.tsv](auswertung/actions.tsv) ist `wait_ms` die Schrittdauer abzüglich der lokalen Spielerentscheidung. Darin stecken Browser, Runner, Speichern, Modellrollen und Netzwerk. [ledger.tsv](auswertung/ledger.tsv) zeigt dagegen die Latenz jeder bezahlten Anfrage. Die drei separat nachgewiesenen Schritte ohne verlässliche Gesamtdauer bleiben bei der Wartezeit außen vor. Die Spalte `blocked` in [regie.tsv](auswertung/regie.tsv) zählt das Vorkommen der Beschränkung für neue Angreifer im tatsächlich gesendeten Engine-Block, auch wenn derselbe Text eine Ausnahme für ausdrücklich verfolgte Ziele enthält. `local` erfasst ausschließlich die konkrete örtliche Erlaubnis in diesem Block. Die allgemeine Erwähnung im Rollenprofil zählt nicht.

## Alle Spieltabellen neu berechnen

Für diese zusätzliche Prüfung mit Node 24 und Python 3.10 oder höher verweisen `SPIEL` und `KANDIDAT` jeweils auf den Ordner `avereth-engine` bei `82df5df7` und `1e330921`. Der Quellvergleich wählt für jeden Lauf den passenden Stand. Für `ZIEL` ein neues Verzeichnis außerhalb des Archivs verwenden. Aus dem Berichtsordner ausführen. Die Neuberechnung aus den komprimierten Rohdaten wurde vor Ablage mit allen Dateien in [auswertung](auswertung/) bytegenau verglichen.

```sh
python3 werkzeuge/analyze.py --root kampagnen --out "$ZIEL" --engine "$SPIEL" --engine "$KANDIDAT"
python3 werkzeuge/extraction.py --root kampagnen --out "$ZIEL/extraction.tsv" Pike PikeR Wren WrenR WrenRR WrenRRR Iris IrisR Cairn
python3 werkzeuge/szenen.py "$ZIEL" kampagnen
python3 werkzeuge/orte.py "$ZIEL" > "$ZIEL/orte.tsv"
python3 werkzeuge/initiative.py "$ZIEL" kampagnen
diff -qr auswertung "$ZIEL"
```
