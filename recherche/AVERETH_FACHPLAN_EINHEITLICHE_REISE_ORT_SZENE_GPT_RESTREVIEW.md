# Avereth – GPT-Restreview zum korrigierten Fachplan Reise/Ort/Szene

**Stand:** 03.12.2026 · **Gegenstand:** [Fachplan V2, `13306f10`](AVERETH_FACHPLAN_EINHEITLICHE_REISE_ORT_SZENE.md), Blob `565de195` · **Vergleich:** Fassung `61bc9286` und [GPT-Review GPT-ORT-01…11](AVERETH_FACHPLAN_EINHEITLICHE_REISE_ORT_SZENE_GPT_REVIEW.md) · **Produktpin:** [`.284 / 0fe1ba53`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/0fe1ba5371028100da6ed72fd8d30c2206f669a5/avereth-engine).

**Prüfverfahren:** Korrigierten Fachplan vollständig gelesen (991 Zeilen), beide Fassungen und die Änderungsmatrix geprüft; vorherige vier Architektur-/Gegenberichte sowie den GPT-Erstreview als Vergleich berücksichtigt; kritische `.284`-Originalfunktionen und Schemas über GitHub statisch nachgeprüft. **Keine neuen Node-, Provider-, OpenRouter- oder ST-Läufe** und keine Produktänderung. Die gemeldeten grünen historischen Gegenproben sind Fremdbelege, keine selbst ausgeführten Tests dieses Restreviews.

## 1. Gesamturteil

**Die Zielarchitektur und die Etappenrichtung sind freigabefähig.** V2 beseitigt die meisten wesentlichen Schwächen des ersten Plans. **Noch kein uneingeschränktes Implementierungs-GO:** Drei semantische Übergänge und ein kleinerer Vertragswiderspruch müssen **vor E1/E2** präzisiert werden; dafür ist keine neue Grundsatzstudie nötig.

Die Richtung bleibt ausdrücklich **großzügige, natürliche Bewegung statt weiterer Blockaden**. Die Korrekturen betreffen vor allem *falsche Buchungen* statt zusätzliche Verbote. E0 als reines Abnahmegerüst könnte auf gesonderten Implementierungsauftrag bereits vorbereitet werden, aber das Soll der betroffenen Negativfälle muss vor den eigentlichen Produktänderungen festliegen.

### Abgleich GPT-ORT-01…11

| Ursprünglicher Einwand | Status in V2 | Kommentar |
|---|---|---|
| 01: Ortsfolgen am Ursprung nach Fehlschlag | **behoben** | §5.3 trennt Ereignisse des unerreichten Orts vom gesicherten Aufenthalt |
| 02: Außenankunft allein aus `parent` | **behoben** | §3.5 verlangt gemeldete Außenseite oder bestehenden Knoten auf dem tatsächlich gewählten Weg; T2/A1b prüfen den fehlenden Parent-Beleg |
| 03: Erste Entdeckung ohne Anker | **grundsätzlich behoben; zu breit** | §3.2 erlaubt ungebundene neue Außenorte nun sogar bei jeder bloßen `approach`-Wahl (Restpunkt R3) |
| 04: Mehrschrittzuordnung | **teilweise** | `arrive.step` und gebuchter Ursprung ergänzt; verbleibender Tie-Break „frühester Schritt“ nicht immer beweiskräftig (R2) |
| 05: `auth.gos`-Verbraucher | **behoben als Plan** | Zwei Listen (`gos` echte Ortswechsel, `local` lokale Wahl), funktionsgenaue Verbraucherkarte, `auth.go` erhalten |
| 06: zentrales X-Vokabular | **behoben** | `content/deltas.json` und `EXPECTED_SHAPES` in E1 aufgenommen |
| 07: Außenseite nicht aus `site` allein | **behoben als Plan** | `sideOf` mit `open`, Eltern/Ortstyp; Gebäudekontrollen T8 |
| 08: Zweck der Suche ohne typisierte Quelle | **behoben für Bewegungsberechtigung** | Keine neue Zweck-Keyword-Regel, aber aktive Händlersuche braucht konsistente Schritt-Erzeugung und Narratorzeile (R1) |
| 09: `attempt`/abhängiger Eintritt | **behoben als Plan** | `success:false` erfüllt `needs` nicht; T9 |
| 10: natürliche Abnahme vor vollständigem Rückbau | **behoben** | E4a / optional freigegebenes Gate / E4b; ohne Freigabe keine behauptete Liveabnahme |
| 11: Nutzerentscheidungen | **behoben** | N1/N2 übernommen, N3 redaktionell offen |

**N1**: Plausible Zeiten, keine störende lokale Mindestzeit, keine Zeit-Ablehnung als Ortsblockade. **N2**: Frage gibt Auskunft; aktives „Händler suchen“ darf zum erreichbaren Laden und hinein führen, ohne Bestätigungszug. Beide Entscheidungen sind sachgerecht übernommen.

## 2. Verbleibende Präzisierungen vor Produktumbau

### R1 – N2: Aktive Händlersuche aus Innenräumen und die tatsächlich gesendete FINDS-Zeile (Pflicht, E1/E2)

**Widerspruch im Plan:** §3.3 begrenzt lokale Schritte in einem Gebäude auf dieses Gebäude und verweist für Händlersuche auf `exit`. §3.9 bildet aber `activity search` ohne weiteren GO grundsätzlich nur auf `auth.local.search` ab. Der `exit + search`-Pfad steht dort nur für bereits vorhandenen GO/Annäherung **plus** Suche. Somit wird der direkte Spielerwunsch **„Ich suche einen Händler“ aus einem Gasthaus/Badehaus heraus** ohne eigens formuliertes „ich verlasse das Gebäude“ nicht eindeutig zum Gang in einen anderen Laden. N2 sollte genau diesen gewöhnlichen Wunsch mit abdecken.

**Codebeleg:** `commands.js:1293–1304` beendet eine gewöhnliche Händlersuche schon bei `findTrades` mit `status:'resolved'` und der Zeile `FINDS … he decides where to go, nothing is entered`, **bevor** `ctx.auth.roam` bei `commands.js:1355` gesetzt wird. `tradeWalk` (`commands.js:2558–2591`) wird heute ausschließlich nach einem bereits autorisierten Ausgang/GO plus solcher Suche aktiv. Nur `moveLine(search)` neu zu schreiben, während die alte `FINDS`-Zeile weiter „nothing is entered“ sagt, schafft erneut ein widersprüchliches Narratorversprechen.

**Erforderliche Präzisierung:**
- Eine **autorisierte aktive Händlersuche** erzeugt auch aus einem Gebäude heraus **einen** kombinierten Bewegungsbeleg `exit + search`, mit dem erlaubten Weg hinaus und anschließend in einen erreichbaren Laden, sofern die Spielerwahl keine engere Grenze enthält. Kein zusätzlicher expliziter `go` oder zusätzlicher Spielerzug erforderlich.
- Im Freien derselben Siedlung erzeugt dieselbe aktive Suche den lokalen Suchschritt mit Laden-Endpunkt.
- Ein bloßes **Fragen nach** dem Händler bleibt Frage/Interaktion ohne Bewegungsbeleg.
- Der Handler muss **vor seinen relevanten frühen `return`-Pfaden** eine zulässige Suchbewegung tatsächlich autorisieren (ohne gescheitertes/abgebrochenes Handeln aufzuwerten), und die `FINDS`- und `moveLine`-Texte müssen dieselben erlaubten Enden nennen. Handels-/Suchzeit und PULSE nur einmal.
- Die schwache Passungsprüfung ist vom Nutzer ausdrücklich gewünscht. **„Ein Händler/Laden“ darf aber nicht mit „beliebiges Privatgebäude“ gleichgesetzt werden.** Ein offener oder tatsächlich etablierter Betrieb ist ausreichend; eine spezielle Warenkategorie muss keine neue Sperre sein.

**Gegenpaar:** Aus Gasthaus `activity.search` „I look for a merchant“ ohne zusätzlichen GO: Händlergeschäft im selben Ort erreichbar; aus derselben Lage „Where can I find a merchant?“: kein Schritt. Zweiter Negativfall: neuer privater Wohnraum statt Laden wird nicht zu einem freien Geschäftsbesuch.

### R2 – Mehrere Bewegungen: Tie-Break ohne Beleg kann falschen Schritt autorisieren (Pflicht, §4.2)

§4.2 Schritt 4 ordnet eine mehrdeutige `arrive` dem „frühesten noch nicht abgeschlossenen Schritt“ zu, wenn mehrere Bewegungen denselben gemeldeten Ort als möglichen Endpunkt zulassen und X `arrive.step` nicht geliefert hat. Die zeitliche Monotonie allein beweist jedoch nicht, **welcher** Schritt tatsächlich ausgeführt wurde – etwa bei zwei lokalen Bewegungen im selben Gebiet oder einem übersprungenen Schritt.

**Korrektur:** Vor Zuordnung die vorhandenen `expected`-Quittungen, tatsächlich gebuchten Vorhalte, bekannte Zielreferenzen, Schrittbedingungen und Erzählfolge als positive Belege nutzen. `arrive.step` als optionales Mittel für echte Mehrdeutigkeit beibehalten, ohne generelle zusätzliche Modellrequests. **Wenn mehrere fachlich unterschiedliche Zuordnungen nach diesen Belegen offen bleiben, nicht einfach den frühesten Schritt als Erfolg buchen.** Den letzten gesicherten Zustand und unabhängige Folgen bewahren; einen konkreten Schritt nur dann zuordnen, wenn sein Ziel-/Ereignisbezug nachweisbar passt. Einfache Ein-Schritt-Züge bleiben unverändert.

**Negativprobe:** Zwei lokale Ziele A/B im selben Habitat, erster Schritt nicht ausgeführt, X meldet ausschließlich B ohne `arrive.step`: keine falsche Quittung oder Folgeberechtigung für A. Positivprobe mit eindeutiger erwarteter Quittung und mit explizitem `arrive.step`.

### R3 – Offene Erstentdeckung nicht auf beliebige bloße Annäherung übertragen (Pflicht, §3.2)

V2 erlaubt in der „allgemeinen Außenort-Regel für alle lokalen Beziehungen“ ohne Anker die Buchung **jedes** mit Erzählbeleg neu gemeldeten Außenorts im Gebiet. Das gilt damit auch für `approach` bei einem ausdrücklich gewählten **Standpunkt** wie „zum Tresen“, „näher an diesen Hügel“, „ich bleibe draußen“. Ein anderer neu beschriebener Außenort derselben Siedlung oder desselben Habitats könnte übernommen werden, obwohl Alaric diesen Ersatzort nie gewählt hat. Der bloße Gebietstest verletzt hier L3 („Geografie ist nur Obergrenze“).

**Korrektur ohne neue Wortlisten:**
- **Offene Entdeckung ohne Voranker** ist ausdrücklich erlaubt bei echter `search`/Erkundung und bei einer als Ziel gewählten, noch nicht bekannten Stätte (`reach` mit Zielbezug). Das ist wichtig für die freie Spielwelt (User25 M18).
- Eine **reine standpunktbezogene `approach` ohne gebundenen Zielbezug** darf nicht allein wegen einer neuen Ortsmeldung irgendwo im Gebiet einen beliebigen Unterort annehmen. Sie bleibt Standpunkt; mit ausdrücklich gewählt/gebundenem MARK kann sie weiterhin den eigenen Außenort erreichen (User25 M21/M22).
- Keine neue Wortliste oder zusätzliche Rückfrage: Die Unterscheidung geschieht über die schon geplanten strukturierten Relationen und Ziel-/Ankerbezüge.

**Negativprobe:** Spieler `approach` zum Tresen / zum Stadttor; X meldet einen *anderen* neu erfundenen offenen Markt desselben Gebiets. Dieser fremde Markt wird nicht zur aktuellen PC-Position. **Positiv:** `search` entdeckt erstmals einen bislang ungenannten Bau; `approach` mit dem einzig gewählten sign-Anker erreicht dessen Außenseite.

### R4 – „Ein Außenort“ gegenüber mehreren gemeldeten Ankünften präzisieren (gering, §3.2)

Die Änderungsmatrix und Risikotabelle sagen „ein neuer Außenort je Schritt“, §3.2 erlaubt bei mehreren Ankünften desselben Schritts „jeweils“ offene Ortsanlage. Das kann bei frei erzählten Zwischenstationen zu mehr als einem neuen Ort pro Suchhandlung führen.

**Präzisierung:** Unabhängige, tatsächlich erzählte Zwischenstopps sind grundsätzlich möglich, aber der Plan muss unterscheiden zwischen **einem ungebundenen neuen Endziel** einer Suche und **weiteren zulässigen Wegpunkten** mit eigener Begründung. Dieselbe Eingabe darf nicht allein durch mehrere X-`arrive` plötzlich beliebig viele unabhängige neue Zielorte buchen. Dafür sind keine weiteren Spezialvalidatoren nötig; es genügt eine klare Endpunkt- und Wegpunktregel sowie ein Gegenpaar.

## 3. Prüf- und Freigabeempfehlung

**Schon tragfähig:** Ein Beleg vor N, eine Auflösung nach X, keine Vorabbuchung, sichere Schwellen mit echter Topologie, Erhalt von `auth.c`, getrennte lokale und Ortswechsel-Schritte, Parserfelder in zentralen Schemas, endpunktbezogene Ereignisse, Fold/Revision, E0–E4b mit Freigabe-Gate.

**Vor E1/E2 präzisieren:** R1, R2, R3. **Redaktionell:** R4. In den jeweils vorhandenen Tests ergänzen, nicht neue umfangreiche Testserien einführen.

**Anschließend:** Die Version 2 desselben Fachplans gezielt korrigieren (Version 3), ohne neuen Grundsatzbericht und ohne Produktcode. Danach **kein weiteres vollständiges Review erforderlich**, nur Prüfung dieser wenigen Vertragsstellen. Erst dann fachliches Implementierungs-GO für E0–E4 nach Etappen und ausdrücklicher Nutzerfreigabe. Die natürliche Gate-Probe bleibt ein eigener späterer Auftrag.

**Bewusste Grenze:** Der hier überprüfte Fachplan ist noch keine nachgewiesene Produktverbesserung. Modelltrefferquote, tatsächliche N/X-Reliabilität und Performance wurden nicht live gemessen. Keine Tests ausgeführt; keine alten Zahlen als eigenen Befund ausgegeben.
