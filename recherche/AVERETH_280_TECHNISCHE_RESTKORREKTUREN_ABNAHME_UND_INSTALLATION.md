# Avereth .280 – konsolidierte technische Restkorrekturen nach GPT- und Fable-Review: Abnahme und Installation

**01.12.2026.** Build `4.3.0-c.6.6.280` auf `experiment/211-openrouter-helper-single-runner`.

**Stände.**
- **Ausgang:** Produkt .279 [`eddeb001`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/eddeb00179a233d5210861b2849f98423e79a076), zugleich Branch-Kopf. main bei Auftragserstellung `3724ab2c`.
- **Ziel:** Produkt .280 [`502b4c76`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/502b4c76bee727a15cb31fbcdfd9a6b65378ef40), zugleich Branch-Kopf. Ein Commit mit Produkt, Tests und Prüfwerkzeugen.
- **Auftrag:** „Avereth .280 – konsolidierte technische Restkorrekturen nach GPT- und Fable-Review“, Teilpakete R1–R4.
- **Grundlagen:**
  - [Fable-Code-Review .279](AVERETH_279_FABLE_CODE_REVIEW.md) mit den bestätigten Entscheidungen §9: ENT-305–318, FV1–FV5 jeweils C, FV6 B, GPT-FABLE-01–08;
  - [Abnahme .279 §9](AVERETH_279_USER22_278_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md#gpt-279);
  - die GPT-Gegenproben nach .279.
- **Belege:** [Ordner abnahme_280](abnahme_280/README.md): Diffs, Fable-Proben vor und nach, Hostnotizen.

**Rahmen.**
- Keine Provideranfragen; alle Prüfungen offline, die Hostprüfung mit Mockprovider in einer isolierten Sandbox.
- Keine neuen Remote-Branches, kein Force-Push. Persönliche Installation und Kampagne unberührt.
- Remote-HEADs bei Beginn und vor jeder Veröffentlichung geprüft. main rückte während der Arbeit zweimal vor (Fachplan F, Fable-Reviews zu Wirtschaft und Dungeons, deren Entscheidungen). Diese Stände sind erhalten; .280 nimmt nichts aus ihnen auf.
- **Nicht enthalten, wie beauftragt:** neue Kampfgeometrie, Sprint, Bindung, Abfangen, Kiting- und Balanceänderungen, Prozentvergütung, neue Inhalte, Fachpläne F und I, allgemeiner Umbau von `world.js`.

**Keine persönliche Spielfreigabe.** Es folgen ein kurzer unabhängiger GPT-Diffreview und eine natürliche OpenRouter-Abnahme mit gesondert freigegebenem Budget.

## 0. Ergebnis in Kürze

Alle 19 Fable-Befunde sind abgeglichen. F1–F11 und F13–F19 sind am Ausgangsstand mit den vorhandenen Proben bestätigt und in .280 behoben. F12 bleibt wie entschieden C1/C2 zugeordnet. Behoben sind außerdem:
- **GPT-Gegenproben nach .279:** zwei Dokumentfälle, zwei Sprecherfälle, eine verneinte Zusage vor dem Abschied, drei Selbstvorstellungsfälle;
- **Fable-Punkte:** V3, V5, R7, U1 und §6.2.

Jede neue Prüfung ist auf `eddeb001` rot und auf `502b4c76` grün (§5).

| Prüfung | Ergebnis |
|---|---|
| Node-Suite | 4008/4008 |
| Replay (zehn Läufe gegen die Baseline .126) | 2235 Fälle, 1473 abweichend, alle abgenommen, 0 offen. Neu sind 11 Protokolldatensätze: das neue leere Feld `said` eines abgelehnten Threads (§5.3) |
| Fable-Proben | alle vor und nach .280 ausgeführt ([Belege](abnahme_280/README.md)) |
| Hostprüfung `line279` | 49/49: passive Linie, Zielwahl, Reichweite, schmale Ansicht, Taktikanfrage mit Zusage und Absage, Neuladen, neu die vereinbarte Führung |
| Modellaufrufe | keiner zusätzlich; einer entfällt (Anweisung innerhalb vereinbarter Führung) |
| Prompt | Extractor-Systemprompt +413 Zeichen (rund +100 Tokens: Regel 44, `thread.said`); Narratorvertrag nur Revisionszeile |

## 1. Versionen

| Stelle | Wert |
|---|---|
| Manifest, `package.json`, `ENGINE_VERSION` | `4.3.0-c.6.6.280` |
| `NARRATOR_CONTRACT_REVISION`, Revisionszeile des Narratorvertrags | `4.3.0-c.6.6.280`; der Vertragstext ist sonst unverändert |
| Extractor | `extract-5.30` |
| Delta-Vokabular | `delta-1.19`: Regel 44 (Ort eines Neuankömmlings bei einem GO), Thread-Feld `said` |
| Planner-Vokabular | `cmd-1.9`, unverändert |

## 2. Abdeckungsmatrix

„Probe“: die Fable-Probe bzw. GPT-Gegenprobe am Ausgangsstand. „Test“: die neue Prüfdatei.

| Befund | Probe auf `eddeb001` | .280 | Test |
|---|---|---|---|
| **F1** Halt als `arrive` gemeldet | bestätigt: `road_halt`, Gruppe verloren, falsche Korrektur | behoben (R1) | `r280_travel` F1 |
| **F2** keine Fortsetzung nach Halt | bestätigt: NOTHING TO DEPART ON | behoben (R1) | `r280_travel` F2 |
| **F3** lokaler Schritt vor der Etappe | bestätigt: Halt in der Gildenhalle | behoben (R1) | `r280_travel` F3 |
| **F4** `unseen` ohne Ende | bestätigt: Hinterhalt vier Züge später | behoben (R1) | `r280_travel` F4 |
| **F5** Wegwörter | bestätigt: „Halfway there“ in der Halle, „reaches for“ als Ankunft | behoben (R1), ohne Wortliste | `r280_travel` F5 |
| **F6** Straßennamen als Gebäude | bestätigt: 15 von 21 Namen fälschlich sicheres Gebäude | behoben (R1) | `r280_travel` F6 |
| **F7** Begleiter ohne `with` | bestätigt: bleibt in der Halle | behoben (R1) | `r280_travel` F7 |
| **F8** Selbstvorstellung | bestätigt: dritte Person, Gedanke, Weigerung → `told:pc` | behoben (R2) | `r280_evidence` F8 |
| **F9** „red“ als Nachname | bestätigt | behoben (R2) | `r280_evidence` F9 |
| **F10** Nachname im Erinnerungstext | bestätigt: „the stranger Red“ | behoben (R2), auch für gespeicherte Texte | `r280_evidence` F10 |
| **F11** Tätigkeit als dauerhafter Fakt | bestätigt | behoben (R2) | `r280_evidence` F11 |
| **F12** Treffpunkt über Wortliste | bestätigt | **zurückgestellt**, C1/C2 zugeordnet | – |
| **F13** Ortsmeldung doppelt | bestätigt | behoben (R4) | `r280_small` F13 |
| **F14** Anteilsprüfung lehnt gültige Angebote ab | bestätigt | behoben (R3) | `r280_party` F14 |
| **F15** deutsches Etikett im Erzählerblock | bestätigt | behoben (R3) | `r280_party` V3/F15 |
| **F16** „before“ am Zwischenpunkt | bestätigt | behoben (R4) | `r280_small` F16 |
| **F17** Eröffnung: Vorschau ok, Zug abgelehnt | bestätigt (Probe mit Arcane Wave; der Originalzug User21 M57 war ein Flame Lance auf ein Ziel) | behoben nach FV4 (R3) | `r280_party` F17 |
| **F18** Austritt je Abrede verschieden | bestätigt | behoben nach FV1 (R3) | `r280_party` F18 |
| **F19** Abschied gegen „Entfernen“ | bestätigt | behoben (R3) | `r280_party` F19 |
| **R7** fifty-fifty als `offer` | bestätigt | behoben (R3) | `r280_party` R7 |
| **V3** Taktik: Autorität, Aufruf, Lage | bestätigt | behoben nach FV2 (R3), im Host geprüft | `r280_party` V3 |
| **V4** Halt als ein Wert | – | eine Etappe bestimmt Fenster, Start, Halt und Fortsetzung (R1) | `r280_travel` F1–F3 |
| **V5** widersprüchliche Haltanweisung | bestätigt | behoben (R1); die dreifache Nennung des Halts bleibt (§4) | `r280_travel` V5 |
| **§6.2** Taktikanfrage außerhalb des Kampfes; Schutztext | bestätigt | behoben (R3) | `r280_party` §6.2 |
| **U1** altes Charakterpanel gebaut und gespeichert | bestätigt | behoben (R4) | `r280_small` U1 |
| GPT: „takes the Guild plate without reading it“ | bestätigt | behoben (R2) | `r280_evidence` Dokumente |
| GPT: „looks at Dole as he reads the Guild plate“ | bestätigt | behoben (R2) | `r280_evidence` Dokumente |
| GPT: `"Alaric," Dole looked startled.` | bestätigt | behoben (R2) | `r280_evidence` Sprecher |
| GPT: „Dole looked at Maren, who whispered, …“ | bestätigt | behoben (R2) | `r280_evidence` Sprecher |
| GPT: „I will not join tomorrow“ als Zusage | bestätigt | behoben (R2) | `r280_evidence` Abschied |
| GPT: dritte Person, Gedanke, Weigerung | wie F8 | behoben (R2) | `r280_evidence` F8 |
| GPT: `invitationShare` gemischt = gewöhnlich | bestätigt | behoben (R3) | `r280_party` F14 |

## 3. Behobene Ursachen

### R1 – Reise, PULSE und Mitreisende (ENT-311–313)

- **Eine Etappe (F1, F3, V4):** Das Fenster gehört der von PULSE gehaltenen Etappe (`go.halt`), sonst der ersten Überlandetappe. Ihr Start ist das Ende des Schritts davor; ein lokaler Schritt in die Gildenhalle verschiebt nichts. Fenster, Start, Haltepunkt, Unterwegs-Punkt und Fortsetzung kommen aus dieser einen Etappe (`world.js`). Die Meldung des Halts selbst, an der Straße des Fensters oder am gebuchten Punkt, ist der Halt: keine Ablehnung, die Gruppe bleibt, keine falsche Korrektur. Eine Ankunft am Ziel hinter dem Halt wird weiterhin abgelehnt.
- **Fortsetzung (F2):** Nach einem Halt und nach einem Unterwegs-Ereignis ohne Ankunft bleibt das bekannte Ziel Alarics Ziel. „I continue“ nimmt es auf; jedes andere Vorhaben bleibt möglich.
- **Verborgenheit (F4, ENT-312):** Das `unseen` des Fensters gilt nur in der Antwort, die es erzählt. Greift die Gruppe darin nicht an und wartet kein Kampf, ist sie danach nicht mehr verborgen. Hinterhalt in derselben Antwort, Wache, Heimlichkeit und Gegenwert sind unverändert.
- **Neuankömmlinge (F5):** Die Wortlisten `ON_THE_WAY`, `ARRIVING` und die Textchronologie von .279 sind entfernt. Maßgeblich ist der gemeldete Ort (`person.new.at`, `creature.new.scene`): Abreiseort, Straße oder Ziel. Ohne Angabe gehört ein Neuer dem Fenster, solange Alaric noch nicht angekommen ist. Die neue Extractorregel 44 verlangt den Ort bei einem GO. Die Delta-Reihenfolge allein entscheidet nur, wo keine Angabe vorliegt.
- **Ortsart (F6, W8):** Entscheidend ist das Kopfnomen des Namens, das letzte Wort vor einer Präposition: „Temple Square“ ist ein Platz, „the weapon shop on the market square“ ein Laden. Ausdrückliche Art, `open`, gewährte Unterkunft und Merkmale haben weiter Vorrang. Dieselbe Lesart gilt für das Dach einer Pause draußen (`roofed`): „Old Mill ruins“ ist kein Dach mehr.
- **Mitreise (F7, ENT-313, W12):** Wer folgt und anwesend ist, geht auf jedem Schritt mit, auch auf einer Überlandetappe, außer Alaric geht ausdrücklich allein. Warten, Abwesenheit und Austritt bleiben.
- **Haltanweisung (V5):** Die Hinweiszeile einer blockierenden Etappe verlangt eine Wahl (Umweg, anderer Weg, Umkehr), keine Ankunft. Der Unterwegs-Hinweis wiederholt THE ROAD nicht mehr.

### R2 – Gemeinsame Evidenz und NPC-Kontinuität (ENT-309, ENT-314)

- **Selbstvorstellung (F8):** Eine Funktion `pcSaysName` dient der Engine (`discloseName`) und dem Lernpfad (`pcNameSourceCheck`). Sie erkennt eine gesprochene Vorstellung („my name is …“, „I'm …“, „call me …“) oder einen Namen, den Alaric selbst schreibt oder unterschreibt. Ein Gedanke, eine Zeile in dritter Person oder eine Weigerung zählt nicht. Hören muss ein legitimer Zuhörer: anwesend, nicht unaufmerksam; ist Alaric verborgen, nur die eigene Party.
- **Namensprädikate (F9, W4):** eine Liste `NAME_PREDICATE` und `NAMED_AS` (registriert, unterschrieben). Nur ein als Name geschriebener Wert lehrt den Namen; die Farbe „red“ ist kein „Red“.
- **Dokumente:**
  - Der Leser ist die Person des Satzteils, der das Dokument enthält („Maren looks at Dole as he reads it“: Dole liest).
  - Ein Satz, der das Lesen verneint („without reading it“), ist kein Lesen.
  - `documentCarries` und `documentReading` bleiben die eine Prüfung, auch für den allgemeinen Lernpfad.
- **Sprecher und Aussage:**
  - Ein Begleitsatz nach dem Zitat braucht ein Sprechverb: das gemeinsame `SPEECH_TAG` und wenige Stimmverben (whispered, murmured, reads out …).
  - Ein Relativsatz („…, who whispered,“) gehört der Person, an der er hängt.
  - Die gemeldete Aussage vor dem Abschied muss im Sinn übereinstimmen: „I will not join“ ist keine Zusage.
  - Wo der Extractor die eigenen Worte wörtlich mitgibt (neues Thread-Feld `said`, FV5), benennen sie das Zitat. Die Engine prüft Sprecher und Zeitpunkt.
- **Erinnerungen (F10):** Der volle Name wird vor dem Rufnamen zu `{pc}`. Gespeicherte Texte mit „{pc} Red“ lesen sich ebenso; nur wer den Nachnamen kennt, liest ihn.
- **Rollen (F11):**
  - `doing` lebt mit der Szene (Ort, ein halber Tag), eine Tätigkeit zur Zeit.
  - Eine gemischte Beschreibung behält ihren Rollenteil als Beruf, wenn die Person noch keinen hat („Guild clerk on the night desk tonight“ → Guild clerk).
  - Kein Berufswechsel durch Länge oder Wörter.

### R3 – Party, Vergütung, taktische Führung, Kampferöffnung (ENT-305/306/308/315)

- **Anteile (F14, R7, W3):** Ein Prozentsatz, ein Bruch oder ein Zahlenpaar ist nur ein Anteil, wo sein Teilsatz vom Anteil spricht. „100 percent with you“, „a quarter of an hour“, Wettquoten und Uhrzeiten sind keiner; ein geschriebenes Verhältnis („sixty-forty“, „60:40“) ist einer. Nennt seine Rede den gleichen und einen anderen Anteil, bleibt das Gespräch offen. „Fifty-fifty“ als Planner-`offer` ist die gewöhnliche Einladung. Keine Prozentarchitektur.
- **Ansprüche nach Austritt (F18/F19, FV1):** Eine Funktion `vestOnLeave` für erzählten Abschied und „Entfernen“: Jeder abgabebereite Auftrag mit Party-Arbeit vestiert seine Sonderansprüche, gleich welche Abrede gerade aktuell ist. Wer vor der Abgabebereitschaft geht, behält den gewöhnlichen Anteil seiner Arbeit. Das gilt für gewöhnliche, halbe und feste Vergütung gleich. Eine Sondervergütung für eine nicht erfüllte Bedingung gibt es nicht. Teilansprüche (Rate), Zahlungen, Abwesenheit und Tod wirken wie bisher; nichts wird doppelt gebucht.
- **Vereinbarte Führung (V3, FV2):**
  - Innerhalb einer angenommenen Abrede mit taktischer Führung gilt eine gewöhnliche Anweisung sofort: kein Modellaufruf, kein eigener Zug. Die Aktion des Begleiters bleibt in seiner Initiative.
  - Im Aktionsentwurf heißt sie „Anweisung an …“, Knopf „Anweisen“; die entworfene Aktion bleibt und wird danach gesendet.
  - Außerhalb der Abrede bleibt die Anfrage ein eigener Zug und die Entscheidung der Person. Sie erhält jetzt die Kampflage: eigene HP, Band zum Ziel, ob die zu schützende Person diese Runde getroffen wurde.
  - Die Erzählerzeile ist englisch aus Art und Ziel (F15).
- **Eröffnung (F17, FV4):** Die Auswahl merkt sich, ob Alaric einen Gegner oder ein Band gewählt hat (`aim`). Ein gewählter Gegner bleibt Ziel, wenn er vor Alarics Zug sein Band wechselt und der Angriff dann legal ist. Ein gewähltes Band bleibt Band und wird nicht umgelenkt. Die Vorschau nennt Gegner, die vorher handeln können. Kein First Strike, keine Garantie, keine neue Balance.
- **Taktikanfrage im Entwurf (§6.2):** nur im Kampf; „Person schützen“ ist einmal in der Notiz erklärt statt in jeder Option.

### R4 – Kleine Korrekturen

- **F13:** Die erste Meldung eines unbekannten Orts wird einmal gebucht; spätere unabhängige Meldungen ergänzen ihre Quelle.
- **F16:** Ein Rückschritt nach dem Angriff trägt seine Positionen (`after_move.from/to`). Die Linie nimmt als „before“ die erste gebuchte Position des Fensters, bei älteren Datensätzen aus dem Text. Die passive Darstellung von .279 bleibt.
- **U1:** Ohne „Altes Charakter- und Party-HUD“ wird das alte Charakterpanel samt Partyzeile nicht mehr gebaut und gespeichert (`hudMode`). Das spart rund 3,5 kB je Antwort; das Weltpanel bleibt. Gespeicherte Antworten und die CSS-Regel bleiben, die Einstellung zeichnet es ab der nächsten Antwort wieder.

## 4. Erledigt, widerlegt, zurückgestellt

- **Bereits erledigt mit .279:** die Originalbeispiele GPT-279-01–06 (nicht neu bearbeitet).
- **Widerlegt:** keiner der Befunde. Zu F17: Der Originalzug User21 M57 war ein Flame Lance auf ein Ziel. Die Probe baut den Fall mit Arcane Wave und Band nach; nach FV4 bleibt ein so gewähltes Band abgelehnt, nur der gewählte Gegner folgt.
- **Zurückgestellt, wie entschieden:** F12 (C1/C2); V6/W14 (Fachplan F5); FV3 (gemeinsame Solo-/Gruppengeometrie).
- **Bewusst offen, nicht unmittelbar nötig:**
  - V1: typisierte Felder für Wache und Unterstand. Die Probe `p8_words` zeigt die alten Fehlleseungen weiter.
  - V2: indirekte Rede, einfache Anführungszeichen, gerufener Name, „brass tag“ und Alarics vom Erzähler geschriebene Zeile werden weiterhin nicht als Quelle erkannt (`p4_false_negative`).
  - W1 (zweite Sprecherzuordnung in `party.js`), W7, W9–W11, W13; U2–U6.
  - Die dreifache Nennung des Halts im Erzählerblock (Teil von V5).

## 5. Prüfungen

### 5.1 Rot/Grün

| Datei | Tests | rot auf `eddeb001` | Schutzfälle |
|---|---:|---:|---|
| `tests/v4/r280_travel.test.js` (R1) | 15 | 11 | 4 auf beiden grün: Ankunft hinter dem Halt abgelehnt, Ankunft in derselben Antwort, Hinterhalt in derselben Antwort, allein gehen und Warten |
| `tests/v4/r280_evidence.test.js` (R2) | 9 | 9 | eingebettet: Vorstellung gesprochen, Plakette gelesen, Begleitsätze mit Sprechverb, positive Zusage, Rollen- und Beschreibungsfälle |
| `tests/v4/r280_party.test.js` (R3) | 9 | 9 | eingebettet: gültige Anteile, Halbe bei Anwesenheit, Tod, Band bleibt Band |
| `tests/v4/r280_small.test.js` (R4) | 3 | 3 | eingebettet: Nettoschritt, Altpanel mit Einstellung |

### 5.2 Angepasste Tests, jeweils mit Begründung am Test

| Test | Grund |
|---|---|
| `k279_gpt278` GPT-278-02, `k279_gpt279` GPT-279-05 | Ort eines Neuen aus der Meldung (Regel 44) statt aus Wegwörtern; ohne Angabe gehört er dem Fenster |
| `k279_line` K4.2 | Schutzerklärung in der Notiz statt in der Option |
| `native_actions_212` | ohne Altpanel-Einstellung kein Charakterpanel (U1); mit ihr wie bisher |
| `fixes_4_1_5`, `fix183_e3_v1`, `fix144_finance` | Versionen `extract-5.30`, `delta-1.19` |
| `replay.test.js` | Liste `accepted_r280.json` und Kette der Abnahmen |

Kein Test wurde abgeschwächt oder ohne sachlichen Grund umgestellt.

### 5.3 Gesamtprüfungen

- **Betroffene Regressionen**, gezielt während der Arbeit; alle in der Gesamtprüfung erneut grün:
  - Reise 87/87;
  - Namen und Evidenz 87/87;
  - Party und Vergütung 54/54;
  - Kampflinie 4/4;
  - Replay-Test 33/33.
- **Node-Suite:** einmal vollständig nach dem letzten Produktstand, 4008/4008.
- **Replay:** 2235 Fälle, 0 offen. `accepted_r280.json` (erbt `accepted_r279.json`) nimmt 11 Datensätze neu ab. Jeder unterscheidet sich vom .279-Datensatz nur durch `said: null` im Eintrag eines abgelehnten Threads; geprüft, indem genau dieses Feld entfernt wurde. Keine andere Buchung dieser Läufe ändert sich durch R1–R4.
- **Fable-Proben:** alle vor und nach ([Ausgaben](abnahme_280/README.md)).
- **User22-Originale:** Die Vertragsänderung betrifft den Extractor. Alle Tests auf den User22-Originalen bleiben grün (`k279_*`, `r280_*`). Ihre Originalantworten tragen keine neue Angabe; die Regel 44 wirkt erst auf neue Antworten.
- **Host:** `line279` 49/49 in der isolierten SillyTavern 1.19.1, nach `npm run smoke:st:check` ([Notizen](abnahme_280/host_line279_notes.json)).
  - Neu ist die vereinbarte Führung: „Anweisung an Dole …“ mit Knopf „Anweisen“. Danach kein `party_decision`, keine Runde verbraucht, die Priorität gesetzt und der Entwurf behalten.
  - Die anschließend gesendete Attacke läuft als Alarics eigener Zug mit Doles neuer Priorität.
- **Nicht erneut ausgeführt, wie beauftragt:** übrige Host-Modi, Mock-Kampagnen, Simulationen, Langzeitmessungen, OpenRouter.

## 6. Beobachtungspunkte (natürliche Abnahme)

1. **Regel 44:** Ob der Extractor den Ort eines Neuankömmlings bei Reisen meldet. Ohne Angabe gilt ein Neuer vor der Ankunft als unterwegs; ein Schreiber an der Halle ohne Angabe stünde dann auf der Straße.
2. **Selbstvorstellung:** Ob Spieler ihren Namen auf andere Weise nennen als die erkannten Formen („my name is“, „I'm“, „call me“, schreiben oder unterschreiben). Eine nicht erkannte Form gibt keinen Namen.
3. **Sprecher:** Ein Zitat mit Begleitsatz ohne Sprechverb hat keinen Sprecher. Beobachten, ob dadurch berechtigte Namensquellen fehlen (R1 des Fable-Reviews).
4. **Vereinbarte Führung:** Verständlichkeit von „Anweisen“ gegenüber „Fragen“; Abreden mit Führung entstehen nur aus Formulierungen wie „follow your lead“.
5. **Austritt vor der Abgabe:** Ein Begleiter mit Sonderabrede, der vor der Abgabebereitschaft geht, bekommt den gewöhnlichen Anteil. Ob das im Spiel nachvollziehbar wirkt.
6. **Eröffnung:** Ob die Vorschau „vor ihm am Zug möglich“ verstanden wird und Band- gegenüber Zielwahl klar ist.
7. **Unverändert offen:** Wach- und Unterstandswörter (V1), Begleiterlast und Kiting (R3), Promptwachstum (R5).

## 7. Installation (nur nach ausdrücklicher Freigabe)

Gegenüber .279 werden **zwei Dinge ersetzt:**
- **Extensionordner:** `avereth-engine` vollständig ersetzen durch den Stand [502b4c76](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/502b4c76bee727a15cb31fbcdfd9a6b65378ef40) von `experiment/211-openrouter-helper-single-runner`; nicht darüberkopieren.
- **Description der Avereth-Karte:** durch `avereth-engine/content/narrator/Avereth_Narrator_Contract_v4.txt` ersetzen. Neu ist nur die Revisionszeile `Contract revision: 4.3.0-c.6.6.280`.

Eine laufende Kampagne wird nicht fortgesetzt; eine neue beginnt (Kanon §0).

**Geändert gegenüber .279:**
- `manifest.json`, `package.json`, `index.js`;
- `content/deltas.json`, Narratorvertrag (Revisionszeile);
- `src/action_composer.js`, `src/action_input.js`, `src/combat.js`, `src/delta.js`, `src/engine.js`, `src/hud.js`, `src/knowledge.js`, `src/party.js`, `src/party_rewards.js`, `src/util.js`;
- `src/ui/model/combat_line.js`, `src/ui/model/tactic_ask.js`;
- `src/v4/commands.js`, `src/v4/extract.js`, `src/v4/known.js`, `src/v4/party_actions.js`, `src/v4/pulse.js`, `src/v4/runtime.js`, `src/v4/settlement.js`, `src/v4/world.js`.

`style.css`, `regex/`, Lorebook, Presets und Einstellungen sind unverändert.

**Im Spiel anders als in .279:**
- **Reise:**
  - Ein Halt wird nicht mehr als Ankunft abgelehnt.
  - Nach einem Halt oder Unterwegs-Ereignis setzt „weiter“ die Reise fort.
  - Ein lokaler Schritt davor stört den Halt nicht.
  - Folgende Begleiter gehen auf jeder Etappe mit.
  - Plätze und Straßen sind keine sichere Unterkunft.
- **Namen:** Nur eine gesprochene oder selbst geschriebene Vorstellung gibt den Namen. Erinnerungen verraten keinen Nachnamen.
- **Party:**
  - „100 percent with you“ oder „a quarter of an hour“ stört kein Angebot mehr.
  - Bei vereinbarter Führung gilt eine Anweisung sofort und kostet keinen Zug.
  - Abschied und „Entfernen“ buchen dasselbe.
- **Kampf:** Ein gewählter Gegner bleibt bei der Eröffnung Ziel; ein gewähltes Band bleibt Band. Die Vorschau nennt, wer vorher handeln kann.
- **HUD:** Das ausgeblendete alte Charakterpanel wird nicht mehr erzeugt.

**Zurück:** den gesicherten Extensionordner und die gesicherte Description zurücksetzen.

## 8. Empfehlung

**Technisch GO für den kurzen unabhängigen GPT-Diffreview** ([Diffs](abnahme_280/README.md)). Danach folgt eine natürliche OpenRouter-Abnahme mit gesondert ausdrücklich freigegebenem Budget. Keine User23-Freigabe durch diesen Auftrag.
