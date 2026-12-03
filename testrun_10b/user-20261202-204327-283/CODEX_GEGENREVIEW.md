# User24 .283 – Claude-Gegenreview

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
| Handels-Tab | Pflichtkorrektur | **Bestätigt, erweitert** (§3). Die passende Meldung „im Gespräch vereinbaren“ existiert, ist aber unerreichbar. Auch der Freitextknopf ist gesperrt, und „Verhandeln“ schickt sofort einen Feilschzug. Im Run gibt es genau drei Angebote. Das Bad ist die einzige echte Sackgasse. Die Primer der Gilde zeigen beim Öffnen denselben Hinweis, sind aber kaufbar. Welche Situation der Spieler meint, ist offen. |
| Glimmerdeep | Beobachtung | **Bestätigt, mit Antworten auf beide Spielerfragen** (§4). Ja, es war weniger als sonst. Es war der erste persönliche Glimmerdeep-Lauf mit NPC-Vorarbeit und mit der kleinsten Instanz, am 6. Perzentil von 5.000 Seeds. Beim ersten Besuch ist das selten (etwa 8 %), bei späteren Zyklen wird es die Regel. Ein eigenes Profil für den ersten Zyklus gibt es nicht. Glimmerdeep F1 bleibt nach der Nutzerentscheidung E-D3 bewusst unverändert. |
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

### 4.1 Bestätigt, mit zwei Korrekturen

GPTs Zahlen stimmen alle:

- **Instanz:** `l1c1` aus M27.
- **Grey Pennants:** Eintritt um Minute 708, Ebene 1 um 778. Gebucht wird das rückwirkend beim Abgleich in M28 um 788. Alaric betritt Abschnitt 1 erst in M30.
- **Schleime:** M35 und M37, zusammen 300 XP.
- **Königin:** M43 und M45, zwei Flame Lances, ein Biss für 15 HP, 750 XP.
- **Räumung:** M45 `dungeon.cleared` mit `pc 2, others 1, credit pc`.

Die Neuziehung mit dem Produktcode reproduziert die Ereignisse aus M27 und M28 bytegleich ([Stichprobe](gegenreview/dungeon/sample.mjs)).

Die zwei Korrekturen:

- **Kein Einstiegsprofil.** Ein eigenes Profil für den ersten Zyklus gibt es nicht. Slots und Stufenspannen sind in jedem Zyklus gleich, der Zyklus steckt nur im Zufallsschlüssel ([`living.js:157`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/606540fb841791beb6498a2f0c5109d1f349f640/avereth-engine/src/v4/living.js#L157)). Die Verteilungen für Zyklus 1, 2 und 3 sind gleich.
- **Rollen kommen aus dem Content.** Die Instanz zieht nur Art, Anzahl, Stufen und das Tempo der Abschnitte.

Zur Leichtigkeit trug außerdem die Eröffnung aus dem Hinterhalt bei: In M35 waren alle Treffer kritisch (×1,5). Nach der Königin hatte Alaric noch 65/90 HP und 42/124 MP. Rast oder Trank waren nie nötig.

### 4.2 War es weniger als sonst? Ja

Die früheren persönlichen Glimmerdeep-Läufe lassen sich mit dem heutigen Code exakt nachziehen ([`scan_history.py`](gegenreview/dungeon/scan_history.py), [`history_fights.py`](gegenreview/dungeon/history_fights.py)):

| Lauf | geplante Gegner | Königin | eigene Kämpfe | von NPCs belegte Plätze |
|---|---|---|---|---|
| 04.11. | 7 | L9 | 3 | 0 |
| 05.11. | 7 | L8 | 3 | 0 |
| 18.11. | 6 | L8 | 3 | 0 |
| User21 | 6 | L6 | 3 | 0 |
| **User24** | **5, davon 3 selbst bekämpft** | **L5** | **2** | **1** |

User24 war der erste Glimmerdeep-Lauf mit Vorarbeit einer NPC-Gruppe. Er hatte außerdem die kleinste Instanz: 1.350 Basis-XP, das ist das 6. Perzentil von 5.000 Seeds (Mittel etwa 1.855). Nach der Vorarbeit blieben ihm 1.050. So wenig oder weniger bleibt bei gleicher Abreisezeit in 1,8 % der Seeds übrig. Die Aktionszahlen älterer Builds sind nur ungefähr, weil sie aus dem letzten gespeicherten Kampflog stammen.

### 4.3 Spielen Seed und Zyklus eine Rolle? Ja, auf drei Arten

[Stichprobe mit 5.000 Seeds](gegenreview/dungeon/sample_n5000.json), Mage-Zustand vor M27, Produktfunktionen `establishEvents`, `runNow`, `syncEvents`, `defeatXp`:

1. **Größe.**
   - 4 bis 7 Gegner, im Mittel 5,5.
   - Königin auf L5 bis L9, jede Stufe zu etwa 20 %.
   - Für diesen Seed hätte Zyklus 2 vier Gegner mit Königin L8 gehabt, Zyklus 3 sechs Gegner mit Königin L9.
2. **Feste Kopplung.**
   - Der Zufallsschlüssel liest an drei Stellen nur das letzte Bit. Käferart, Schleimart und Schleimanzahl kommen deshalb nur in **zwei** Kombinationen vor: Glaskäfer mit zwei Mineralschleimen oder Kristallkäfer mit einem Quarzschleim. Sie wechseln strikt von Zyklus zu Zyklus.
   - Die Spur hat immer vier Abschnitte.
   - Die Abwechslung der Anzahl ist aus Fachplan I bekannt (Probe P1b, TECH-18). Die Kopplung von Art und Tempo fand ich dort nicht. Ob sie anderswo dokumentiert ist, habe ich nicht weiter geprüft.
3. **NPC-Vorarbeit.**
   - Beim **ersten** Besuch beginnt die Zeitachse der Gruppen erst mit dem Aufbruch. Eine Gruppe nimmt nur dann einen Platz, wenn sie zwischen Aufbruch und Eintritt minus 70 Minuten hineingeht ([`living.js:951`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/606540fb841791beb6498a2f0c5109d1f349f640/avereth-engine/src/v4/living.js#L951)).
   - Mit Aufbruch und Reisedauer wie in diesem Lauf (Minute 668, 120 Minuten) trifft das 8,2 % der Seeds, analytisch 8,1 %.
   - Bei Aufbruch nach 15 Uhr sind es 0 %. Liegen vier Stunden zwischen Aufbruch und Eintritt, sind es 26 %.
   - Bei einer **Rückkehr** nach dem Reset sieht es anders aus:

| Zeit nach dem Reset | mindestens ein Platz belegt | Ebene schon geräumt |
|---|---|---|
| 12 h | 35 % | 0 % |
| 1 Tag | 52 % | 1,2 % |
| 2 Tage | 80 % | 10,6 % |
| 70 h | 90 % | 24 % |

Dieser Lauf war also eine seltene Kombination aus kleiner Instanz und Vorarbeit beim ersten Besuch. Ein Rückschritt seit .281 ist das nicht. Systematisch betroffen sind spätere Besuche.

### 4.4 Gutschrift und Verlust

Dass Alaric die Räumung gutgeschrieben bekommt, ist Regel. Er hat mindestens die Hälfte der Plätze und den Boss erledigt ([`living.js:1038`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/606540fb841791beb6498a2f0c5109d1f349f640/avereth-engine/src/v4/living.js#L1038)). Das entspricht dem Kanon §7, GPT beschreibt es richtig.

Es fehlt aber ein Hinweis: Nach **ENT-344** (Nutzerentscheidung DQ1-B) räumen fremde Gruppen tatsächlich, und es gibt **keine Reservierung für Alaric**. Für einen belegten Platz entstehen keine Kreaturen, also auch keine XP und keine Beute. Hier entgingen ihm 300 Basis-XP und die Käferbeute. Der Vertrag wurde trotzdem voll bezahlt. Ein Schutz der Plätze für Einsteiger bräuchte eine neue Nutzerentscheidung.

Nebenbefund, nicht weiter verfolgt: Die Spuren der Gruppe in M30 (Panzerreste, Stiefelspuren) lehnte die Firewall als Vertragsfakt ab (`engine_owned_fact`). Es gibt sie deshalb nur in der Erzählung.

### 4.5 Was .281 abdeckte und was der Spieler erinnert

Zustimmung zu GPT, mit einem Zusatz, der dem Spieler die Frage beantwortet:

- **Herkunft:** Der Wunsch kam aus dem User21-Feedback. Er betraf einen *starken F-Rang solo* mit Rast und Verbrauchsmitteln sowie eine Gruppe aus drei bis vier, nicht Einsteiger.
- **Beschluss:** Die Nutzerentscheidungen E-D1-A und E-D2-A sehen anspruchsvollere obere F-Etagen vor. Sie sind nicht umgesetzt (PROG-11).
- **Ausdrücklicher Erhalt:** **E-D3-A hält bestehende F1-Dungeons unverändert** ([Entscheidungen](../../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md)). Glimmerdeep F1 ist also nach der eigenen Entscheidung des Spielers die leichte Einstiegskontrolle. Die Erinnerung an eine Entscheidung stimmt, nur galt sie nicht diesem Dungeon.
- **Grenze der Simulation:** Die 100 % Räumquote des Mage in Fachplan E stammen aus einer Simulation ohne fremde Abenteurergruppen ([`simplanlib.mjs`](../../recherche/AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT/sim/simplanlib.mjs)).

### 4.6 Empfehlung

Beobachtung, wie bei GPT. Eine pauschal stärkere Königin wäre nicht gedeckt. Für eine spätere Kalibrierung (E2, PROG-11) gilt:

- Die Offline-Kalibrierung soll NPC-Gruppen und Rückkehr in späteren Zyklen einschließen. Dort ist die Vorarbeit die Regel.
- Die Bitkopplung (§4.3, Punkt 2) gehört als technischer Befund zu TECH-18. Sie verringert die Kombinationen aus Käferart, Schleimart und Schleimanzahl von acht auf zwei. Ein Fehler aus diesem Run ist sie nicht.
- Ob Einsteiger vor Vorarbeit geschützt werden, entscheidet der Nutzer, gegen ENT-344.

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
| Dungeon leer und leicht | Belegt: kleinste Instanz und erste NPC-Vorarbeit in allen persönlichen Glimmerdeep-Läufen. Seed und Zyklus wirken, ein eigenes Einstiegsprofil gibt es nicht. F1 bleibt nach E-D3 unverändert (§4). |
| Handels-Tab | Bestätigt. Gemeint sein können das Bad (echte Sackgasse) oder die Primer (Menge nicht eingetragen) (§3.4). |
| hierarchische Reisekarte | Zustimmung zu GPT: Nutzeridee zu UI-I1, keine Umsetzungsentscheidung. |
| „Reisefehler seit 50 Versionen“ | Zustimmung zur Vorsicht bei früheren Builds. Ergänzung: In diesem Run war der Ausgang strukturell nicht buchbar. Das gemeinsame Muster früherer Fälle (ganze Bewegung verworfen, Erzähler erfährt „nicht geschehen“) erklärt das wiederkehrende Symptom (§1.5). |

## 7. Für die gemeinsame Patchentscheidung

**Pflichtkorrekturen, Zustimmung zu GPT mit geänderter Zielbeschreibung:**

1. **Ausgang in den Ort (§1.6).** Der wichtigste Punkt dieses Runs. Ziel ist ein buchbarer Endpunkt für „hinausgehen“ und eine überschießende Erzählung, die gekürzt statt verworfen wird. Dazu gehören wahre Korrekturtexte (§1.4, §2) und eine einheitliche Planner-Regel. Die Gegenproben aus §1.6 sind die Abnahme.
2. **Handels-Tab ohne stumme Sackgasse (§3.5).** Die vorhandene Meldung muss erreichbar werden, Waren brauchen einen Hinweis auf die Menge, und die Restzeile nach einem Alternativkauf ist zu klären. Das ist klein und unabhängig von 1.

**Nutzerentscheidungen:**

3. **Startbrett ohne wirkungslose Reparatur (§5.2).** Vom Schema nicht vorgesehene Felder dürfen vor der Prüfung entfernt werden. Der Einstiegsersatz darf sofort greifen, auch wenn daneben ein weiterer Auftrag abgelehnt wird. Gemessen in diesem Run: 74 s bei M12. Das ist dieselbe Art Entscheidung wie S14.
4. **Feste Einzeldienste im HUD kaufbar (§3.5).** Offen wie bei GPT, nicht durch diesen Run gedeckt.
5. **Schutz für Einsteiger vor NPC-Vorarbeit (§4.4).** Nur gegen ENT-344. Ohne Entscheidung bleibt alles wie es ist.

**Beobachtung, kein Patch aus diesem Run:**

- Leere und Leichtigkeit von Glimmerdeep: Zufall in diesem Lauf. Für E2/PROG-11 sind NPC-Gruppen und spätere Zyklen in die Kalibrierung aufzunehmen (§4.6).
- Bitkopplung der Instanzziehung, Befund zu TECH-18 (§4.3).
- Verlorener PULSE in M60 (§2). Er verschwindet mit Punkt 1, wenn Folgen am aktuellen Ort erhalten bleiben.
- Abgelehnte Spuren der NPC-Gruppe in M30 (§4.4), nicht weiter verfolgt.

**Register:** Wegen der parallelen Arbeit habe ich das Register nicht geändert. Nach der gemeinsamen Entscheidung bitte so ergänzen:

- **WELT-09:** die präzisierte Ursache aus §1 (kein buchbarer Endpunkt für den Ausgang; „Gegenreview offen“ ist damit erledigt);
- **HANDEL-02:** unerreichbare Meldung und Restzeile;
- **QUEST-04 / PROG-11:** Vergleich mit früheren Läufen, Vorarbeit in späteren Zyklen und E-D3;
- **TECH-18:** Bitkopplung.

<a name="gpt-abgleich"></a>

## 8. Unabhängiger GPT-Abgleich vom 03.12.2026

**Spätere Nutzerentscheidung zur Händlerwahl:** Für M61 sind sowohl die Auswahl vor den Läden als auch der erzählte Eintritt in einen passenden Laden zulässig. Damit entfällt die unten verlangte zwingende separate Händlerwahl. Die Pflichtkorrektur betrifft den Widerspruch zwischen erzähltem Weg und gespeichertem Ort. [Wortlaut und korrigiertes Prüfkriterium](USER_FEEDBACK_REVIEW.md#haendlerwahl)

**Ergebnis für die Patchentscheidung.** Zwei Pflichtkorrekturen tragen die Originale und Gegenproben: den gewählten Ausgang bei offener Suche erhalten und den unerfüllbaren Kaufhinweis im Handels-Tab korrigieren. Für beides gibt es eine allgemeine Ursache. Die Vorschläge zu PULSE, Startbrett, Angebotsalternativen und Dungeonbalance erweitern den Umfang und sind gesondert zu beurteilen.

**Reise (M61/M62).** Die engere Ursachenerklärung von Claude trifft zu. Mit dem ursprünglichen lokalen Bewegungsfokus bleibt selbst die gekürzte Außen-Erzählung samt Ankunftsmeldung für Glassmere im Bad hängen. Liefert der Extractor nur einen Standpunkt, kann die Straße sogar zum Standpunkt *im Bad* werden. Umgekehrt lässt ein GO zur Stadt bei der Originalerzählung den ungewählten Laden samt Händler zu und verschiebt die Suche. In meiner Zusatzprobe blieb dieser falsche Endort selbst mit typgerechter Antwort `expected.1.arrived = true` erhalten. Die Engine beanstandete den Nachweis der Ankunft, hatte Laden und Händler aber gebucht. Mein erster Review hatte den einzelnen abgelehnten Laden erklärt und die allgemeinere Lücke unterschätzt. [Wiederholte Reisevarianten](gegenreview/reise_gegenlauf.json) · [Eigene Zusatzprobe](gegenreview/gpt_kontrollen.json)

Für die Korrektur zählt der **gewählte und tatsächlich belegte** Ausgang. „Hinausgehen und suchen“ muss einen Zustand im Stadtgebiet und eine offene Händlerwahl tragen. Bloßes Fragen lässt den PC am Ausgangsort. Ein ausdrücklich gewählter Laden darf erreicht werden. Eine fehlende oder widersprochene Bewegung sowie eine Ankunft von außerhalb bleiben sinnvolle Schutzfälle. Als überprüfbaren Außenstandort genügen Stadt und belegter Standpunkt. „Vor genau diesem Geschäft“ braucht einen eigenen Beleg. Eine pauschale Buchung des übergeordneten Orts allein aufgrund des Befehls würde über die Ankunftsregel im Kanon hinausgehen. Der Korrekturtext muss nur den überschießenden Teil berichtigen. Bereits gebuchte Leistungen und der tatsächlich gegangene Weg behalten Geltung. [Kanon, Ankunft und Reise](../../02_DESIGN_KANON.md)

**Bad und PULSE (M59/M60).** Die 8 cp und der Dienst sind gebucht. Die Erzählung enthält ein hörbares Gerücht. Der unbestimmte Ortsbezug nach der abgelehnten Ankunft verhindert dessen Speicherung als Faden. Ich habe bei unverändertem Text und unveränderter abgelehnter Ankunft allein den Ortsbezug des Gerüchts variiert. Mit der konkreten ID des Badehauses speichert der bestehende Code genau einen Faden. Ohne Orts-ID, bei `here` oder mit der fremden Laden-ID speichert er keinen. In allen Fällen bleiben Alaric im Bad und 132 cp in seiner Börse. Der Befund betrifft daher die Zuordnung einer Weltfolge. Der Kanon setzt den Fehlwurfzähler ausdrücklich beim **offenen Fenster** zurück. Ein nicht gespeicherter Faden begründet keine Erstattung und kein weiteres Ereignis. Auch die Behebung von M61/M62 allein erledigt diesen anders gelagerten Fall nicht. **Beobachten.** [Ausführbare Gegenprobe](gegenreview/gpt_kontrollen.mjs) · [Ergebnisse](gegenreview/gpt_kontrollen.json) · [Kanon §8](../../02_DESIGN_KANON.md#8-welt-lore-und-organische-klassen)

**Handel.** Der Scan des echten Panels über alle 63 Nachrichten ergab wieder Claudes Ergebnis. Bei den Primern hat der Spieler Mengenfelder. Mit gedecktem Preis aktiviert Menge eins den Kauf. Beim Bad sind Kauf und Freitextvorbereitung trotz vorhandener Mittel gesperrt. „Verhandeln“ schickt einen Feilschzug. Welches Angebot der Spieler tatsächlich meinte, bleibt offen. Pflicht ist die verständliche Anzeige der **verfügbaren** Handlung. Für kaufbare Waren soll die Mengeneingabe auffindbar sein. Bei nur im Gespräch vereinbarten Diensten genügt ein passender Hinweis auf die normale Texteingabe. Ein zusätzlicher Kaufknopf oder eine Freigabe sämtlicher Dienste ist hierfür nicht erforderlich. Das verbleibende zweite Bad ist als Teilangebot erklärbar. Aus der mündlichen Auswahl folgt keine allgemeine Regel zur automatischen Schließung aller anderen Positionen. [Scan](gegenreview/handel/handel_scan_summary.json)

**Glimmerdeep.** Meine Formulierung „im ersten Zyklus gilt das Einstiegsprofil“ war falsch. Die Rollen und Spannen stammen aus dem Inhalt. Es gibt keinen eigenen Schwierigkeitsbonus oder -malus für Zyklus eins. Die Ebene behält jedoch den aus dem ersten Zyklus abgeleiteten Abschnittsrhythmus (`trackPace`). Mit fünf Gegnern lag User24 bei der **Anzahl** etwa in der Mitte der 5.000 untersuchten Seeds (50,2 % hatten höchstens fünf). Die 6,2 % beziehen sich auf höchstens 1.350 **Basis-XP** vor NPC-Vorarbeit. Bei gleicher Abreisezeit und Wegdauer blieben in 1,8 % der Seeds höchstens 1.050 XP für Alaric. Die Vorarbeit tritt nach dem Reset mit zunehmendem Zeitabstand häufiger auf. Ihr bloßes Vorliegen ist kein Fehler. E-D3 erhält die bestehende Einstiegsetage, ENT-344 erlaubt den NPCs eigene Räumung. **Kein Balancepatch aus diesem Lauf.** [5.000-Seed-Auswertung](gegenreview/dungeon/sample_n5000.json) · [E-D3](../../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md) · [Abschnittsrhythmus im Produktcode](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/606540fb841791beb6498a2f0c5109d1f349f640/avereth-engine/src/v4/living.js#L177)

**Startbrett und Wartezeit.** 74,036 Sekunden für die zweite Brettanfrage sind gemessen. Der tatsächliche Versuch erlaubte das fertige Brett. Bei unveränderter erster Antwort und fehlender brauchbarer zweiter Antwort scheitert es. Erst nach Entfernung der beiden Feldnamen lässt sich aus dem ersten Entwurf dasselbe Brett gewinnen, mit drei brauchbaren Aufträgen und der Engine-Einstiegsjagd. Der heutige Pfad unternimmt selbst dann noch den Reparaturversuch. Ohne überzählige Felder bleiben zwei inhaltliche Ablehnungen, für Einstiegsjagd und Wildschwein-Stufenfenster. Der direkte Vergleich beider Antworten zeigt die zwei entfernten Feldnamen ebenfalls im optionalen Ersatzjagd-Objekt, zusätzlich zu den drei Aufträgen. S14 ist technisch intakt. **Empfehlung für die Performanceforschung:** gesondert entscheiden, ob ein nach allen geltenden Prüfungen ausreichend besetztes Startbrett Vorrang vor einem weiteren Modellversuch erhält. Dafür sind der Umgang mit entbehrlichen Feldern und die bestehende Mindestbesetzung gemeinsam zu bewerten. Eine allgemeine Lockerung der Schemaprüfung lässt sich daraus nicht ableiten. Die hypothetisch eingesparten 74 s betreffen genau diesen Zug. Zwei Aufrufe trennen die Latenzanteile von Ein- und Ausgabe nicht kausal. [Brettprobe](gegenreview/brett_probe.json) · [Geltende S14-Abnahme](../user-20261202-141141-283/KORREKTUR_R1_S14.md)

**Prüfumfang.** Gepinnter Produktcode `606540fb`, Claude-Endstand `4ba04c9f`, installierter SHA unbekannt. Eigene Ausführung der Logauswertung, beider Reiseproben, der drei Brettvarianten, der Handelsprüfung in Node und im Browser einschließlich des Scans M0–M62 sowie der 200-Seed-Kontrolle. Ergebnisse entsprachen den archivierten Werten. Die 5.000er-Auswertung habe ich anhand ihrer Daten und Methode geprüft. Die neuen Kontrollen sind oben verlinkt. Produktänderung und Patchentscheidung sind offen.
