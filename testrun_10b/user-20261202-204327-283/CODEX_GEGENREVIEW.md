# User24 .283 – Claude-Gegenreview

**Zwischenstand, in Arbeit:** §1–§3 und §5 sind abgeschlossen. §4 (Glimmerdeep) und §7 folgen.

03.12.2026 · Gegenreview zum [GPT-Runreview](REVIEW.md) · [Feedback und Einordnung](USER_FEEDBACK_REVIEW.md) · [Manifest](manifest.json) · [Feedback im Wortlaut](originals/feedback.txt) · [eigene Proben und Daten](gegenreview/README.md)

## Stände und Grenzen

- **Gelesener und ausgeführter Code:** Produktcommit [`606540fb`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/606540fb841791beb6498a2f0c5109d1f349f640), wie im GPT-Review. Der installierte Commit ist auch für mich nicht belegbar. Belegt sind Build .283, `plan-c0.4` und `extract-5.31`.
- **Originale:** Alle vier Dateien gegen das Manifest geprüft (SHA-256 von Chat, Events, Feedback und gzip-Log). Der entpackte Log stimmt ebenfalls (`710e6f0e…`).
- **GPT-Auswertung wiederholt:** [`originale.py`](analysis/originale.py) auf einer eigenen Kopie ausgeführt, die Ausgabe ist identisch mit [`originale.json`](analysis/originale.json).
- **Nicht gemacht:** keine Produktänderung, keine Providerrequests, kein ST-Lauf mit diesem Chat.
- **Bezeichnungen:** M ist der nullbasierte Chatindex ohne Metadatenzeile, wie im GPT-Review.

**Vorgehen**

1. M52–M62 vollständig gelesen: Erzählung, Planner-Ausgabe, Erzählerauftrag, Extractor-Antwort, Ablehnungen, Korrekturen und Panel.
2. Die Planner-Anfrage zu M61 aus dem ST-Log gelesen (Ortskatalog, `LOCAL REACH`, Regel zu `go`).
3. Eigene Gegenläufe durch den Produktpfad ([`gegenreview/`](gegenreview/README.md)):
   - M61 erneut durch die Befehlsauflösung, einmal mit der Originalantwort des Planners und einmal mit einem GO zum angebotenen Ort `loc.glassmere`;
   - M62 jeweils mit der Originalantwort des Extractors und mit drei eigenen Antworten;
   - M11 mit den beiden aufgezeichneten Brettantworten und mit Varianten davon.
4. Handels-Tab und Dungeon unabhängig nachgeprüft, mit eigenen Skripten. Dazu kommt eine Stichprobe über Seeds (§3, §4).

## 0. Ergebnis

| Punkt | GPT-Review | Gegenreview |
|---|---|---|
| M61/M62 verlorener Ausgang | Pflichtkorrektur. Ursache: Die Ortsfortsetzung kann den Laden dem Ausgang nicht als Ziel zuordnen. | **Symptom bestätigt, Ursache widersprochen** (§1). Der Ausgang war mit diesem Fokus **überhaupt nicht buchbar**, auch nicht bei einer Erzählung, die vor dem Laden stehen bleibt. Mit einem GO zum Ort wäre umgekehrt der nicht gewählte Laden gebucht worden. Keine der beiden heutigen Darstellungen trägt „hinausgehen und dann selbst wählen“. |
| Korrekturtext an den Erzähler | „behauptet, er sei nicht freiwillig gereist“ | **Bestätigt und erweitert** (§1.4, §2). Derselbe Text sagt in M60, das bezahlte Bad sei „nicht geschehen“. |
| M59/M60 Bad | Beobachtungspunkt | **Bestätigt, mit einem konkreten Verlust** (§2). Die Ablehnung des Baderaums verwarf auch den von der Engine gewürfelten PULSE (Gerücht). Der Zähler war danach trotzdem zurückgesetzt. |
| Handels-Tab | Pflichtkorrektur | siehe §3 |
| Glimmerdeep | Beobachtung | siehe §4 |
| Performance | 67,0 s Mittel, 14/25 über 60 s, Extraktion 42 % | **Alle Zahlen reproduziert** (§5). **Widerspruch beim Ausreißer M11/M12:** Die zweite Brettanfrage (74 s) änderte am Ergebnis nichts. Die erste Antwort hatte neben zwei überzähligen Feldern auch den User23-Fehler (Einstiegsjagd), verdeckt hinter den Schemafehlern. |

## 1. M61/M62 – der gewählte Ausgang hatte keinen buchbaren Endpunkt

GPTs Beschreibung des Ablaufs stimmt in allen Einzelheiten (Planner-Befehle, `LOCAL APPROACH`, `FINDS`, Ablehnungen `no_go`, `scene_context`, `standpoint_evidence`, Endort Bad). Die Ursache liegt aber früher, und sie ist allgemeiner als „Laden statt Ausgang“.

### 1.1 Die Kette

1. **Planner.** Die Anfrage zu M61 bietet `loc.glassmere (Glassmere, city in Caelreth)` im Ortskatalog an. Die Regel zu `go` sagt: *„Following directions out of a building or into another site changes the location. For actual travel, entry or crossing use the established place id“* ([`content/commands.json:90`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/606540fb841791beb6498a2f0c5109d1f349f640/avereth-engine/content/commands.json#L90)). Die Kontextzeile `LOCAL REACH` sagt dagegen: *„go.to {"scene": …} ends at most at a site of Glassmere“* ([`planner.js:386`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/606540fb841791beb6498a2f0c5109d1f349f640/avereth-engine/src/v4/planner.js#L386)). Der Planner folgte der zweiten Zeile: `go.to = {scene: "out of the bathhouse, into Glassmere"}`. GPT nennt das korrekt. Ich halte es für vertretbar, aber nicht eindeutig, weil die beiden Regeln einander widersprechen.
2. **Befehlsauflösung.** `knownRouteTarget` liest nur den Teil vor dem ersten Komma, also „out of the bathhouse“ ([`known_routes.js:20`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/606540fb841791beb6498a2f0c5109d1f349f640/avereth-engine/src/v4/known_routes.js#L20)). Dazu passt kein Ort. Auch „Glassmere“ allein liefert kein Ziel: Bekannte Wege enthalten den übergeordneten Ort nur, wenn Alaric schon dort stand ([`known_routes.js:14`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/606540fb841791beb6498a2f0c5109d1f349f640/avereth-engine/src/v4/known_routes.js#L14)). In dieser Kampagne stand er nie auf `loc.glassmere` selbst, nur an Wegrand, Gildenhalle, Meilenstein und Bad ([Ortsverlauf](gegenreview/ort_verlauf.json)). Der Befehl bleibt also ein lokaler Ansatz.
3. **Übernahme.** Eine Ankunft aus einem lokalen Ansatz zählt nur, wenn der Ortsname den Fokustext enthält ([`travel_continuation.js:96`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/606540fb841791beb6498a2f0c5109d1f349f640/avereth-engine/src/v4/travel_continuation.js#L96)). „out of the bathhouse, into Glassmere“ steht in keinem Ortsnamen. Damit gab es für diesen Zug **keinen Ort, an dem Alaric hätte ankommen können**.

### 1.2 Gegenprobe: dieselbe Eingabe, andere Erzählungen

[`reise_probes.mjs`](gegenreview/reise_probes.mjs) übernimmt M62 auf dem Originalvorzustand mit vier Extractor-Antworten. Drei davon gehören zu einer gekürzten Erzählung, die nur den Weg hinaus bis Tanner's Row erzählt und vor dem Laden endet. [Ergebnis](gegenreview/reise_probes.json):

| Antwort | Endort | Abgelehnt |
|---|---|---|
| Original: Ankunft im Laden | Bad | `no_go`, drei `scene_context`, `standpoint_evidence` |
| nur Ausgang, nur Standpunkt „Tanner's Row … street of low shopfronts“ | **Bad**, mit diesem Standpunkt | – |
| nur Ausgang, Ankunft `loc.glassmere` | Bad | `no_go`, `standpoint_evidence` |
| nur Ausgang, Ankunft an neuer Straße „Tanner's Row“ in Glassmere | Bad | `no_go`, `standpoint_evidence` |

Auch eine Erzählung, die genau das tut, was der Spieler wollte, hält Alaric im Bad fest. Im günstigsten Fall steht er dann „im Bad“ mit dem Standpunkt Tanner's Row. Das ist selbst ein widersprüchlicher Zustand. Der Erzähler hat den Fehler also nicht verursacht. Er hat ihn nur sichtbar gemacht.

### 1.3 Gegenlauf: dasselbe als GO zum Ort

[`reise_gegenlauf.mjs`](gegenreview/reise_gegenlauf.mjs) schickt M61 erneut durch die Befehlsauflösung. Einmal kommt die Originalantwort des Planners, einmal `go.to = "loc.glassmere"`, wie es die `go`-Regel nahelegt. [Ergebnis](gegenreview/reise_gegenlauf.json):

| Planner | Erzählerauftrag | M62 Originalerzählung (Laden) | M62 nur Ausgang, Ankunft Glassmere |
|---|---|---|---|
| Original, lokaler Ansatz | `LOCAL APPROACH` + `FINDS` (identisch zum Original) | Bad | Bad |
| GO `loc.glassmere` | `GOES — to Glassmere (the story decides whether and where he arrives)`, Suche `NOT DONE` bis zur Ankunft | **Laden, Händler gebucht** | Glassmere |

Das GO bewahrt den Ausgang. Es lässt aber die Erzählung einen Laden betreten, den der Spieler nicht gewählt hat. Außerdem stellt es die Suche bis zur Ankunft zurück, sodass `FINDS` entfällt. Der lokale Ansatz schützt die Wahl, verliert aber den Ausgang immer. **Für „aus dem Gebäude in den Ort hinaus, dann selbst wählen“ gibt es heute keine Darstellung, die beides trägt.**

### 1.4 Was der Erzähler danach liest

Der Korrekturtext für jede abgelehnte Ankunft lautet *„Alaric did not voluntarily travel in the last reply …; he gets anywhere else only by going there himself“* ([`world.js:547`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/606540fb841791beb6498a2f0c5109d1f349f640/avereth-engine/src/v4/world.js#L547)). In M62 ist der Ausgang aber ausdrücklich genehmigt (`cmd.resolved go authorized`). Der Satz ist sachlich falsch. Für den nächsten Zug schickt er den Erzähler zurück ins Bad, gegen die eigene Erzählung und gegen den Willen des Spielers.

Dazu kommt der Auftrag selbst: Bei offenem Fokus sagt `LOCAL APPROACH` *„if the way takes him to a site of Glassmere, show his actual arrival there“* ([`commands.js:964`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/606540fb841791beb6498a2f0c5109d1f349f640/avereth-engine/src/v4/commands.js#L964)). `FINDS` nennt im selben Auftrag den Laden als „known“ und sagt *„nothing is entered“*. Der Auftrag lädt also selbst zu der Ankunft ein, die die Engine danach verwirft.

### 1.5 „Seit 50 Versionen“

Der Verlauf von WELT-09 im Register zeigt eine Reihe **verschiedener** Ursachen, die je einzeln behoben wurden (.190, .245, .264, .265, .277, .280, .281, OR282). Gemeinsam ist ihnen ein Muster: Die Engine leitet aus dem Befehl ein Ziel ab. Passt die erzählte Ankunft nicht genau dazu, wird die **ganze** Bewegung verworfen, und der Erzähler erfährt, sie habe nicht stattgefunden. Verschiedene Ursachen führen so zum selben sichtbaren Symptom: Text und Zustand stehen an verschiedenen Orten. Das erklärt plausibel, warum der Spieler „denselben“ Fehler immer wieder sieht. Ein Beleg, dass frühere Fälle dieselbe Codeursache hatten, ist es nicht.

### 1.6 Empfehlung

Zustimmung zu GPTs Pflichtkorrektur und zu ihren Grenzen: keine Liste von Ausgangsphrasen, keine automatischen Ladeneintritte. Nach den Gegenläufen sollte sie aber diese Ziele haben:

1. **Ein Endpunkt für den Ausgang.** Wer aus einem Gebäude in den eigenen Ort hinausgeht, steht danach im Ort selbst. Das gilt auch dann, wenn er dort noch nie stand. Der Ort ist dann ein gültiger Endpunkt, gleichgültig ob ihn der Befehl als GO oder als lokaler Ansatz trägt.
2. **Überschießende Erzählung kürzen statt verwerfen.** Betritt die Erzählung einen nicht gewählten Ort derselben Siedlung, bucht die Engine den Ausgang bis zum Ort und nicht den Eintritt. Personen und Folgen des betretenen Orts werden nicht gebucht. Die Korrektur sagt, wo er wirklich steht, etwa „vor dem Laden“.
3. **Die Suche bleibt gültig.** `FINDS` wird bei einem Ausgang innerhalb der Siedlung nicht bis zu einer Ankunft zurückgestellt.
4. **Wahre Korrekturtexte.** Wurde eine Bewegung genehmigt, aber ihr Endpunkt abgelehnt, heißt es nicht „did not voluntarily travel“.
5. **Ein Regelwerk für den Planner.** Die `go`-Regel und `LOCAL REACH` sagen dasselbe.

Gegenproben, ergänzend zu GPTs drei Fällen:

- jeder der drei Fälle einmal mit einer Erzählung, die in einen nicht gewählten Laden hineinläuft, und einmal mit einer Erzählung, die vor ihm stehen bleibt;
- beide Befehlsformen, lokaler Ansatz und GO zum Ort;
- als Abgrenzung die Ankunft von außerhalb in einer Stadt, die unverändert bleibt.

## 2. M59/M60 – Baderaum, Korrektur und verlorener PULSE

Bestätigt: Die Zahlung wird genau einmal gebucht (140 → 132 cp, `transaction.completed`, `service.granted` mit `service: bath`). Die Ankunft im „private bath room at the back“ wird als `no_go` abgelehnt. Sie stützte sich auf die Wegweisung der Angestellten und nahm sie als Begleitung mit. Zustimmung zu GPT: Ein Kauf autorisiert nicht pauschal einen neuen Raum samt Begleitung. Der bestehende Pfad für bezahlte Zimmer gilt nur für `service === 'lodging'` ([`travel_continuation.js:69`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/606540fb841791beb6498a2f0c5109d1f349f640/avereth-engine/src/v4/travel_continuation.js#L69)).

Zwei Folgen fehlen im GPT-Review:

- **Korrektur.** Der Erzähler erfährt nach M60, er habe den Baderaum nicht erreicht und *„what the last reply had happen to him there did not happen“*. Gebucht war aber gerade das Bad selbst. M62 hat das zum Glück ignoriert („Clean linen …“).
- **PULSE.** M59 würfelte nach neun Fehlversuchen einen offenen PULSE (`kind: life`, `cue: crier`, p = 12). Die Erzählung lieferte ihn als Gerücht durch die Wand („third one this week … up past the north mills“). Der Extractor meldete den Faden. Er wurde als `scene_context` abgelehnt, *„ambiguous local scene after an unconfirmed arrival“*. `pulse.outcome` zeigt `threads: 0`, der Zähler stand in M61 trotzdem wieder bei `misses_before: 0`. Der Treffer war verbraucht, ohne dass etwas blieb.

Empfehlung: Beobachtung, wie bei GPT, mit einem Zusatz. Eine abgelehnte Bewegung **innerhalb** des aktuellen Orts soll keine Folgen verwerfen, die auch am aktuellen Ort gelten, hier ein Gerücht durch die Wand. Ein verworfener PULSE soll keinen Treffer verbrauchen. Das gehört zur Korrektur aus §1 (dieselben Korrekturtexte, derselbe Ablehnungspfad). Eine eigene Patchentscheidung ist dafür nicht nötig.

## 3. Handels-Tab · M58/M59

### 3.1 Bestätigt

GPTs Browserprobe habe ich nach Node portiert, weil Python-Playwright hier fehlt. Der Code im Browser ist unverändert. Das Ergebnis ist identisch ([Port](gegenreview/handel/handel_browser_gpt_port.cjs), [Ergebnis](gegenreview/handel/handel_browser_gpt_rerun.json)).

`selectableLine` lässt eine Zeile nur zu, wenn sie fest bepreist ist und entweder Ware ist oder eine Dienstleistung `lodging` oder `meal` mit Menge 1 ohne Bedingung ([`trade_input.js:30`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/606540fb841791beb6498a2f0c5109d1f349f640/avereth-engine/src/trade_input.js#L30)). Die Badzeilen erfüllen alles außer `service: bath`. Die Zahlung per Freitext ist korrekt: `transaction.completed`, `coin.changed` 140 → 132, `service.granted`, genau einmal.

### 3.2 Ergänzungen

1. **Das Panel öffnet direkt in der Sackgasse.** Partner und Angebot sind vorausgewählt, der Spieler muss dafür nichts tun. Neben „Kaufen“ ist auch „Als freien Text vorbereiten“ gesperrt, weil der Knopf an „Kaufen“ hängt ([`ui_trade.js:69`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/606540fb841791beb6498a2f0c5109d1f349f640/avereth-engine/src/ui_trade.js#L69)). Aktiv bleibt nur „Verhandeln“.
2. **„Verhandeln“ führt nicht zum Kauf.** Der Knopf schickt sofort, ohne Rückfrage, einen ganzen Zug: „I ask … for better terms … I have not accepted the deal.“ ([`trade_input.js:70`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/606540fb841791beb6498a2f0c5109d1f349f640/avereth-engine/src/trade_input.js#L70), [`action_composer.js:226`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/606540fb841791beb6498a2f0c5109d1f349f640/avereth-engine/src/action_composer.js#L226)). Ein neu ausgehandelter Badpreis wäre wieder `bath` und wieder nicht wählbar. GPTs „Gesprächseinstieg `trade.ask`“ stimmt, für einen Spieler, der kaufen will, ist es aber ein Feilschzug.
3. **Die passende Meldung gibt es, sie ist nur unerreichbar.** „Dienste und Gebühren werden im Gespräch vereinbart.“ steht in [`trade_input.js:83`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/606540fb841791beb6498a2f0c5109d1f349f640/avereth-engine/src/trade_input.js#L83). Ohne wählbare Zeile endet die Prüfung aber schon in Zeile 74 mit „Zuerst Ware und Menge auswählen.“ Die Korrektur ist hier klein: Die vorhandene Meldung muss nur erreichbar werden.
4. **Das zweite Bad bleibt offen.** Nach dem Kauf des privaten Bads schließt das Angebot nur Zeile l1, so wie es .281 für Teilkäufe vorsieht. Bis zum Ende des Runs zeigt der Tab „Handel · 1 Angebot“ mit derselben Sackgasse für das Gemeinschaftsbad, obwohl beide Zeilen Alternativen waren („Want it or not?“).
5. **Das Muster ist breiter als das Bad.** Der Extractor kennt sieben Diensttypen ([`extract.js:76`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/606540fb841791beb6498a2f0c5109d1f349f640/avereth-engine/src/v4/extract.js#L76)). `bath`, `laundry`, `healing`, `training` und `other` sind im Panel nie kaufbar, Unterkunft und Mahlzeit nur mit Menge 1. Die Beschränkung auf feste, bedingungsfreie Einzelposten ist gewollt. Der Fall Unterkunft mit Menge 2 ist aus der .282-Serie bekannt (C01). Neu ist, dass jedes solche Angebot in derselben stummen Sackgasse landet.

### 3.3 Alle Angebote des Runs

Ein Scan rendert das echte Panel nach jeder Nachricht M0–M62 und probiert jeden Partner und jede Quelle durch ([Skript](gegenreview/handel/handel_scan_fullrun.cjs), [Zusammenfassung](gegenreview/handel/handel_scan_summary.json)). Ich habe ihn selbst wiederholt, die Ausgabe ist identisch. Es gibt genau drei Angebote:

| Angebot | Zeilen | Im Panel | Befund |
|---|---|---|---|
| Gildengebühr (M7, bezahlt M9) | Gebühr 20 cp | nie, der Verkäufer ist kein Handelspartner | per Freitext bezahlt |
| Primer der Gilde (ab M11, offen) | fünf Waren je 80 cp | M11–15, M20–27, M52–55 | kaufbar. Beim Öffnen stehen die Mengen auf 0, dann zeigt das Panel denselben Hinweis und „Kaufen“ ist grau. Erst Menge 1 und 140 cp (M52–55) geben „Kaufen · 80 cp“ frei. |
| Bad (M58) | 8 cp und 5 cp, je `bath` | M58–M62 | echte Sackgasse |

### 3.4 Welche Situation der Spieler meint

Nicht sicher zuzuordnen.

- Die Feedbackdatei trägt im Namen 23:16:09 Ortszeit, also 22:16 UTC, kurz nach dem Sieg über die Königin (M46, 22:14 UTC). Die Dungeonnotiz steht darin zuerst, der Reisefehler aus M62 (23:04 UTC) zuletzt. Die Datei wurde also während des Spiels fortgeschrieben.
- Die Handelsnotiz passt deshalb zeitlich zu zwei Situationen:
  - zu den Primern in der Gilde (M52–55, mit zehn Minuten Pause vor M53). Dort hätte eine eingetragene Menge den Kauf freigegeben, es wäre also ein Auffindbarkeitsproblem;
  - zum Bad (M58–62), einer echten Sackgasse.
- „Dinge, die schon einen Preis haben“ passt auf beide.

GPT sollte das Bad als eine von zwei möglichen Situationen führen. Am Befund ändert das nichts. Beide Fälle zeigen einen Hinweis, der nicht sagt, was zu tun ist.

### 3.5 Empfehlung

Zustimmung zu GPTs Pflichtkorrektur und zu ihrer Grenze: kein pauschaler Kauf von Diensten im HUD. Sie sollte drei Fälle abdecken:

1. Ein Angebot ohne wählbare Position zeigt die vorhandene Meldung „Dienste und Gebühren werden im Gespräch vereinbart.“. Der Panel-Weg zu einem Kauftext ist dann nicht gesperrt.
2. Bei Waren sagt der Hinweis, dass eine Menge einzutragen ist.
3. Nach dem Kauf einer von mehreren Alternativen bleibt keine bloße Restzeile als „offenes Angebot“ stehen. Welche Lesart gilt, Alternative oder Teilkauf, ist eine Fachfrage. Sie sollte mit den Teilkäufen aus .281 abgestimmt werden.

Ob feste, bedingungsfreie Einzeldienste wie das Bad direkt kaufbar werden, bleibt eine eigene Nutzerentscheidung, wie GPT schreibt.

## 4. Glimmerdeep

*(folgt)*

## 5. Wartezeit

### 5.1 Zahlen

Alle Werte aus GPTs Tabelle reproduziert:

- Mittel 67,0 s, Median 68,2 s;
- 14 von 25 Zügen über 60 s, davon 11 erst durch die Extraktion;
- Extraktionsanteil 41,6 %;
- ohne den Ausreißer M12 im Mittel 61,6 s;
- 61 Aufrufe (25 Narrator, 25 Extractor, 9 Planner, 2 Brett), alle ohne Streaming, Abschluss `stop`, 0 Cache-Tokens.

Das liegt in der Größenordnung von User23 auf derselben Route (rund 58 s). Die Gründe und die anbieterunabhängigen Hebel stehen in der [Performanceforschung .283](../../recherche/AVERETH_283_PERFORMANCE_VERTIEFUNG_CLAUDE.md).

### 5.2 Der Ausreißer M11/M12: die zweite Brettanfrage war ohne Wirkung

GPT schreibt, die erste Brettantwort sei an unzulässigen Feldern gescheitert und das sei eine andere Bedingung als in User23. Das stimmt nur für die sichtbare Fehlermeldung. [`brett_probe.mjs`](gegenreview/brett_probe.mjs) zeigt mehr ([Ergebnis](gegenreview/brett_probe.json)):

1. Die zweite Antwort (74,0 s) ist inhaltlich die erste. Es fehlen nur `habitat.species_id: null` und `habitat.where` in drei Aufträgen.
2. Die Reparaturanfrage nannte nur diese Schemafehler. Ohne die zwei Felder hätte die Engine die erste Antwort aus inhaltlichen Gründen abgelehnt: fehlende Einstiegsjagd der Stufe 1, Stufenfenster 1–7 beim Wildschwein. Das ist dieselbe Bedingung wie in User23. Die Schemaprüfung verdeckte sie, deshalb kam sie in der Reparatur nie zur Sprache.
3. **Gegenprobe auf `606540fb`:**
   - Mit beiden Originalantworten entstehen Events wie im Original.
   - Mit der ersten Antwort ohne die zwei Felder entstehen **dieselben Events**, auch wenn die Reparaturanfrage danach scheitert. Das fertige Brett stammt aus dem Einstiegsersatz der Engine (S14), nicht aus der zweiten Antwort.
   - Mit der ersten Antwort im Original und einer gescheiterten zweiten schlägt das Brett fehl. Die zwei Felder blockieren den Ersatz.

Einen S14-Rückfall belegt das nicht, insoweit Zustimmung zu GPT. Es zeigt aber eine Lücke **neben** S14: Zwei überzählige, für die Buchung bedeutungslose Felder kosteten eine Anfrage von 74 s, die zum Ergebnis nichts beitrug. Ohne sie hätte M12 rund 124 s statt 198 s gedauert.

**Empfehlung als Nutzerentscheidung**, wie S14 in User23. Vom Schema nicht vorgesehene Felder dürfen vor der Prüfung entfernt werden, wenn das übrige Objekt vollständig gültig ist. Werden die Inhalte danach abgelehnt, nennt eine Reparatur diese Inhaltsgründe. Allein spart das noch keine Anfrage, denn heute folgt die Reparatur vor dem Ersatz (Probe b: zwei Aufrufe). Die 74 s entfallen erst, wenn die Engine ihren Einstiegsersatz auch dann sofort einsetzen darf, wenn neben der Einstiegsjagd ein weiterer Auftrag abgelehnt wird. Die Garantie des Startbretts wird dadurch nicht schwächer.

Am Rand: 1.548 Ausgabetokens in 88,1 s und 1.467 in 74,0 s sind rund 57 ms je Token. Das ist dieselbe Rate wie im User23-Log. Auf dieser Route bestimmt die Ausgabelänge die Wartezeit, nicht die Eingabe.

## 6. Spielerfeedback

| Rückmeldung | Gegenreview |
|---|---|
| Dungeon leer und leicht | siehe §4 |
| Handels-Tab | siehe §3 |
| hierarchische Reisekarte | Zustimmung zu GPT: Nutzeridee zu UI-I1, keine Umsetzungsentscheidung. |
| „Reisefehler seit 50 Versionen“ | Zustimmung zur Vorsicht bei früheren Builds. Ergänzung: In diesem Run war der Ausgang strukturell nicht buchbar. Das gemeinsame Muster früherer Fälle (ganze Bewegung verworfen, Erzähler erfährt „nicht geschehen“) erklärt das wiederkehrende Symptom (§1.5). |

## 7. Für die gemeinsame Patchentscheidung

*(folgt nach §3/§4)*
