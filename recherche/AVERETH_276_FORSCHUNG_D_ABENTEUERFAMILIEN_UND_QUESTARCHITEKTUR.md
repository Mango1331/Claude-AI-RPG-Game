# Avereth .276 – Forschung D: Abenteuerfamilien, organische Quests und Questarchitektur

**Stand 30.11.2026 · Forschungsbericht, kein Kanon, keine Produktfreigabe.** Untersucht wurde der Produktstand [`d2a4ba58`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d2a4ba580d5c4f5113994746bf5f48b801e61443) (Build `4.3.0-c.6.6.276`, nur lesend). Der Remote-HEAD des Entwicklungsbranches `experiment/211-openrouter-helper-single-runner` war bei Arbeitsbeginn `572fc297`, also unverändert gegenüber dem [Projektstand](../03_AKTUELLER_PROJEKTSTAND.md). `main` stand bei `f538d13e`. Die Zwischensicherung dieses Berichts ist `9f069c11`.

Belege: [Belegordner](AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR/README.md)
- [01 Codebelege](AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR/01_IST_ANALYSE_CODEBELEGE_276.md)
- [02 Historie](AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR/02_HISTORIE_UND_WIEDERGEFUNDENE_IDEEN.md)
- [03 User01–20](AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR/03_USER01_USER20_QUESTBEFUNDE.md)
- [04 Vergleich](AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR/04_EXTERNE_QUELLEN_UND_VERGLEICH.md)
- [05 Beispielabenteuer](AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR/05_BEISPIELABENTEUER.md)
- [Prototyp, 38/38](AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR/prototyp/ausgabe.txt)

## 0. Kurzfassung

1. **Ist-Zustand:** Auf .276 gibt es in einer neuen Kampagne genau zwei aktive Auftragsfamilien:
   - **zählbare Weltjagd**, 4–5 je Board;
   - **Dungeon-Ebenenräumung**, 0–1 je Board.

   Der Generator kennt 13 Verben, neue Verträge verwenden faktisch nur `DEFEAT`. Lieferung und Eskorte sind voll implementiert und getestet, ruhen aber. Formale Privataufträge sind seit .83 historisch. Freie Absprachen leben als Threads ohne Mechanik weiter. [Beleg 01](AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR/01_IST_ANALYSE_CODEBELEGE_276.md)
2. **Robust:** Die Questmechanik selbst bewährt sich. Annahme, Zählung, READY, Abgabe, Doppelzahlungsschutz und Partyteilung haben sich in User01–20 als stabil erwiesen. Spieler kritisieren das Board (Wartezeit, Doppelerzählung) und **fehlende Vielfalt außerhalb der Aufträge**. Organische Anlässe entstanden mehrfach von selbst und verpufften (Fuhrmann, Bren, Tomas, Schafjob). [Beleg 03](AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR/03_USER01_USER20_QUESTBEFUNDE.md)
3. **Historische Leitplanken** (alle selbst am Original geprüft):
   - Lieferung wurde am 25.10. nicht wegen eines akuten Fehlers ausgesetzt, sondern weil eine Universalkorrektur für textbasierte Empfänger- und Ortsidentität nicht versprechbar war. Empfohlen war „ein engerer ausführbarer Vertrag mit stabilen Identitäten“.
   - Der Katalog vom 30.10. legt die Richtung fest: „stabile mechanische Zielbausteine …; Engine kontrolliert Abschluss … kein neues allgemeines Questframework“.
   - Für überlappende Jagden gilt: „jeden individuellen Kill dauerhaft höchstens einem Jagdvertrag zuordnen; spezifisches Ziel vor allgemeinem Cull“.

   [Beleg 02](AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR/02_HISTORIE_UND_WIEDERGEFUNDENE_IDEEN.md)
4. **Kernvorschlag:** **Ein Vertrag beschreibt eine Lage und 1–3 Nachbedingungen auf vorhandenen Engine-Fakten, keine Schrittfolge.** Eine geschlossene Bibliothek von zehn Zielbausteinen genügt für Erkundung, Suche, Rettung, Eskorte, Bergung, Lieferung, Einzelziel, Schutz und Ermittlung:
   - vorhanden: `DEFEAT`, `CLEAR`;
   - neu: `REACH`, `FIND`, `BRING`, `RECOVER`, `HANDOVER`, `DEFEAT_ONE`;
   - später: `GUARD`, `LEARN`.

   Jeder Baustein ist eine reine Funktion des gefalteten Zustands. Vorübergehende Lagen werden einmal per Engine-Event eingerastet. Es gibt keine zweite Zustandsbank, keinen Skriptinterpreter und keinen Plotgraphen.
5. **Stabile Referenzen statt Text:** Personen, Orte und Gegenstände eines Vertrags werden **bei der Veröffentlichung** an IDs gebunden. Fehlt ein Bezug in der Welt, legt die Engine ihn als Anker an, so wie sie heute Jagdorte anlegt. Damit entfällt die Ursache der Lieferprobleme von Oktober.
6. **Prototyp:** Ein isolierter Prototyp gegen den unveränderten .276-Fold bestätigt in 38/38 Prüfungen:
   - Gleichwertigkeit mit der bestehenden Jagdzählung;
   - Rettung mit NPC-Autonomie, Teilerfolg und Tod;
   - Aufklärung mit Gerücht gegenüber eigenem Wissen;
   - Schutz vor Doppelgutschrift und Überlappung;
   - Revision und deterministisches Neufalten;
   - Bergung über Identität statt Namen;
   - Alpha neben Rudeljagd ohne Verbrauchsbuchhaltung.

   Zwei Befunde: Fristen brauchen Zugkontext, und einrastende Ziele müssen vor ihrer ersten Auswertung unveränderlich sein.
7. **Organische Abenteuer** in vier Stufen:
   1. Erzählanlass, vorhanden.
   2. Freie Absprache, vorhanden.
   3. Persönliches Vorhaben, optional und nur auf ausdrücklichen Spielerentschluss.
   4. Gildenauftrag, auch als kausaler Folgeauftrag aus belegt gemeldeten örtlichen Anliegen.

   Der Verzicht auf künstliche Privatquests und Arbeitsnachweise bleibt unverändert.
8. **Empfehlung für den ersten produktiven Ausbau (Phase 1):**
   - Zielbausteine v1 mit `REACH`, `FIND` und `RECOVER`.
   - Zwei neue Gildenfamilien, **Erkundung/Aufklärung** und **Suche/Bergung**, mit vordefinierter Teilstufe und Ankern bei der Veröffentlichung.
   - Kein zusätzlicher Modellaufruf. Geschätzt kommen etwa 400–700 Prompttokens je Board-Aufruf hinzu.
   - Lieferung und Eskorte kehren erst in Phase 2 zurück, und zwar als Instanzen von `HANDOVER` und `BRING`, nicht als alte Profile.
9. **Offene Nutzerentscheidungen:** zwölf (§17). Für Phase 1 nötig sind nur N1 (Boardzusammensetzung), N2 (Anker bei der Veröffentlichung), N3 (Teilerfolg) und N4 (Bericht = Abgabe).

## 1. Auftrag, Vorgehen und Grenzen

**Auftrag:** Forschungsthema D der [Roadmap](../07_ROADMAP_NACH_10B_ENTWURF.md#forschungsvorrat-ag-30112026), ergebnisoffen. Keine Produktimplementierung, keine Kanonänderung, keine neuen Remote-Branches, keine Providerrequests, keine Änderung persönlicher SillyTavern-Daten.

**Vorgehen:**
- Arbeitsweise, Projektstand, Kanon (vollständig) und Roadmap gelesen.
- Quest-relevanter Produktcode selbst gelesen:
  - `guild.js`, `delivery.js`, `private_jobs.js`;
  - `world.js` mit Quest-Claims und READY;
  - `firewall.js`, `domain.js` und `state.js` mit dem Fold;
  - `commands.js` mit Annahme, Abgabe und Aufgabe;
  - `catalog.js` mit Reisen und Eskorte;
  - `living.js` mit Räumung;
  - `threads.js`, `knowledge.js`, `delta.js` mit Fakten und Claims;
  - `feats.js`, `party_rewards.js`, `ownership.js`, `runtime.js` mit der Boardanforderung;
  - `content/deltas.json`, `rules.json`.
- Drei lesende Teilrecherchen liefen parallel: Historie, User01–20, externe Quellen. Ihre Ergebnisse habe ich in Stichproben am Original geprüft. Die Kennzeichnung „selbst geprüft“ oder „Agentensichtung“ steht in den Belegen.
- Ältere `main`-Fassungen wurden nachgeladen, um den Ideenkatalog `7994fa4` (§3, §5, §7c, §7e) direkt zu lesen.
- Offline-Prototyp gegen den unveränderten Checkout.

**Nicht durchgeführt:**
- keine natürlichen Modellläufe;
- keine historischen Kampagnenvergleiche;
- keine ST-Smokes;
- keine Messung echter Tokenkosten. Promptgrößen sind als Zeichen/4 geschätzt, §14.

Die drei abgeschlossenen H-Berichte sind berücksichtigt. Die parallel abgeschlossene H-Konsolidierung (`6823a292`, zentrales Ideenregister) wurde vor der Veröffentlichung integriert: Alle Registerverweise nennen die kanonischen Kennungen.

## 2. Verifizierter Ist-Zustand

### 2.1 Was eine neue .276-Kampagne tatsächlich bietet

| Familie | Code | Spielbar in neuer Kampagne | Natürlich bewährt | Anmerkung |
|---|---|---|---|---|
| Weltjagd mit Population, Alter, Levelfenster, fester Zählung | ja | **ja**, 4–5 je Board | ja (U13–U20, mit Fixes .219/.266) | `count_rule: 'killed'`; Flucht und Erzählalternativen zählen nicht |
| Dungeon-Ebenenräumung | ja | **ja**, 0–1 je Board | ja | echte Räumung mit eigener Gutschrift nach Annahme |
| Lieferung (strukturierter Empfänger, Provenienz, Quittung) | ja | **nein**, ruhend (`noDelivery`) | historisch (Runs 3–12, mit Fehlern) | Tests vorhanden; Proven ebenfalls gesperrt |
| Eskorte (gemeinsame Reise) | ja | **nein**, ruhend | historisch (Run 1) | Schützling über Objective-Text |
| Beschaffung („Waren sind die Arbeit“) | ja | **nein** | historisch | Namensabgleich über Kopfwort |
| Gemischte Arbeit (`REPAIR/DEFEND/TALK/USE`) | nur Erzählbereitschaft | **nein** | – | keine eigene Weltprüfung |
| Formale Privataufträge | ja | **nein** (`private_quests:false` seit .83) | historisch | bewusst verworfen |
| Freie Absprachen, Gerüchte, gemeldete Orte, Wissen | ja | **ja**, ohne Abschlussmechanik | ja | Threads `request/promise/debt/rumor/mystery` |
| Aufklärung, Suche, Rettung, Schutz, Bergung als prüfbare Ziele | **nein** | – | – | nur als Strukturbeispiel im Generatorprompt erwähnt |

### 2.2 Buchung von Ziel, Fortschritt, Erfolg, Fehlschlag und Belohnung

**Ziel:**
- Der Board-Generator erzeugt einen Aufruf je Halle, Rang und Tag. Die Engine validiert und bucht `quest.created` mit festem Lohn, festen Zielen und festem Ort.
- Ziel und Lohn ändern sich danach nicht mehr. Notizen über `quest.detail` dürfen keine Mechanik ändern (`firewall.js:288–298`).

**Fortschritt:**
- Jagden zählt die Engine aus dem Zustand: Todesfälle seit dem Annahmezug, Population, Alter, Fenster (`guild.js:224`).
- Für Räumungen gilt `clearDone` (`living.js:814`).
- `quest.progress` des Extractors ist nur Information.

**Erfolg:**
- `contractReady` ist die **eine** Prüfung für jeden Abgabeweg (`guild.js:508`).
- Die Engine markiert den Vertragsschein mit `READY` (`slipMarks`, aufgerufen am Ende jeder Weltanwendung, `world.js:2361`).
- Ein erzähltes `quest.ready` ist eine Behauptung. `finishReady` lehnt sie ab, wenn Zählung, Lieferung, gemeinsame Reise, Räumung oder Übergabe fehlen (`world.js:2514–2603`).

**Abgabe und Belohnung:**
- `quest.turn_in` an einer anerkannten Halle oder bedingt bei Ankunft.
- `completeContract` zahlt Lohn, Quest-XP (`Level × 15 × Typfaktor × 5`) und Partyanteile und setzt `completed`.
- Ein Fakt `completed_contract` entsteht; die Anwesenden sind Zeugen.

**Fehlschlag und Aufgabe:**
- `quest.abandon` bedeutet keine Zahlung und kein XP.
- Der Extractor darf `quest.close failed` nur melden, wenn ein Vertrag unmöglich geworden ist.
- Eine engine-eigene Unmöglichkeitsprüfung gibt es nicht.

**Aufstieg:** fünf abgeschlossene Verträge des eigenen Rangs plus Machtrang, abgeleitet und nicht gespeichert.

### 2.3 Extractor und Weltfolgen

Der Extractor meldet typisierte Deltas (`content/deltas.json`). Für Abenteuer relevant sind:

| Delta | Rolle |
|---|---|
| `arrive` | Ankunft, an den Bewegungsnachweis gebunden |
| `enter`/`leave` | Personen erscheinen oder gehen |
| `person.new`, `creature.new` | neue Figuren, mit Populationsbindung |
| `object.new`, `object.move` | Gegenstände; Alarics Besitz nur durch eigenen Befehl |
| `fact`, `learn` | Fakten und Wissen; Gerücht, Hörensagen und Schluss werden zu `claim` mit unbekannter Wahrheit |
| `thread` | Anlässe, Bitten, Versprechen, Schulden, Gerüchte, Rätsel, Zeichen und Bedrohungen, mit Parteien und `recall_at` |
| `place.reported` | Orte, von denen Alaric erfährt |
| `quest.detail`, `quest.progress`, `quest.ready` | Erinnerung und Behauptung zu Verträgen |
| `party` | Kooperation, Teilung, Koordination |

Die Firewall schützt Gildenstatus, Lohn und Rang. Die Ownership-Tabelle trennt Engine-Zustand (`quest.status`, `quest.delivery`, `guild.*`) von Erzählzustand (`quests`: Notizen, Fortschritt, Bereitschaft, Reisen).

### 2.4 Formale Verträge und freie Absprachen

| | Gildenvertrag | Freie Absprache (Thread/Party) |
|---|---|---|
| Entstehung | nur Board-Generator, von der Engine validiert | Erzählung und Extractor |
| Ziel | Engine-Zustand | Text |
| Erfüllung | Engine prüft (`contractReady`) | Erzählung meldet `resolved` |
| Belohnung | Engine bucht Lohn, XP, Rangcredit | nur tatsächlich gegebenes Geld (`coin.gift`) |
| Autorität des Spielers | Annahme, Abgabe, Aufgabe als eigene Befehle | Zusage als Worte, Versprechen als Thread |
| NPC-Autonomie | Auftraggeber ist Text (`client`) | Parteien sind IDs |

### 2.5 Wiederverwendbare Strukturen

1. **`contractReady`:** Ein neuer Zieltyp braucht dort eine Zielart, keinen neuen Abgabeweg.
2. **Reine Zustandsfunktion seit dem Annahmezug**, bisher für Jagden. Das Muster trägt für Besitz, Wissen, Ort und Lebensstatus.
3. **`slipMarks`-Stelle am Ende der Weltanwendung** als natürlicher Ort für das Einrasten.
4. **`huntTargets`:** Überlappung über mechanische Zielschlüssel statt Titel. Lässt sich auf Person, Gegenstand und Ebene verallgemeinern.
5. **Lieferprovenienz und Kapazität:** Ein Gegenstand erfüllt nie zwei Verträge.
6. **Anlegen von Jagdorten bei der Veröffentlichung** (`place.created`, `known: reported`, `by: guild`) als Muster für weitere Anker.
7. **Fakten gegen Claims, Wissenshaltung, geheime Fakten** (`visibility: secret` nur über `told`/`witnessed` lernbar, `delta.js:582`; das V4-`learn` läuft über diesen Berichtsweg, `world.js:1740–1756`) als Grundlage für Aufklärung und Ermittlung.
8. **Tatenbuch** (`career.recorded`) mit Quellschlüssel und Einmalzählung.
9. **Partyarbeit je Quelle** (`quest.party_work`) und `settleQuest`.

## 3. Historische Entscheidungen und wiedergefundene Ideen

Details mit Zitaten und Prüfstand in [Beleg 02](AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR/02_HISTORIE_UND_WIEDERGEFUNDENE_IDEEN.md).

**Verbindlich und weiterhin zu erhalten:**
- Nur Gildenquests sind formal. Aus einer Hilfsanfrage entsteht kein automatisches Spielerziel, und behauptete Arbeit ist kein Erfolg (.83).
- Keine Trophäen- oder Beweisabgaben.
- Keine doppelten Zähljagden auf dieselbe Population (.120).
- Feste Zählung bei neuen Jagden (.101).
- Turn-in gehört dem registrierten Auftragnehmer; gleiche Anteile für belegte Mitwirkende.
- Kein bedingtes Mitgehen; „Umfang ist kein Ziel“.
- Am PULSE-Halt gibt es weder Lieferung noch Abgabe.
- „Engine bucht zuerst“ ist verworfen.

**Wiedergefunden und für D tragend (Katalog `7994fa4`, selbst geprüft):**
- §5 Erweiterbarkeit E/D: mechanische Zielbausteine statt Hardcoding je Quest; Engine kontrolliert den Abschluss; erforderliche, optionale und alternative Bedingungen nur bei Bedarf; keine starren Stufen.
- 141er-Block 29–43: Familien `CULL/CLEAR/ESCORT/DELIVER/RECOVER/DEFEND` als Gerüst statt fester Story; Erfüllbarkeit bereits bei der Boardbuchung; alternative Lösungswege; regionale Identität; kausale Folgeaufträge.
- §7e: Alpha parallel zum Cull mit eindeutiger mechanischer Zielreferenz; jeder Kill höchstens einem Vertrag; spezifisch vor allgemein; Abbruch und Replay verteilen nichts neu; kein neues allgemeines Questframework.
- §7c: kompakte Tatenbuch- und Bossnachweise je Zyklus; „denselben Sieg innerhalb eines Zyklus aber niemals doppelt anrechnen“.

**Zentrales Ideenregister** (`ideenregister/`, seit `6823a292` die einzige gepflegte Quelle; historische H-Kennungen in Klammern):

| Thema | Register | Status / Entscheidungsstand |
|---|---|---|
| neue Abenteuer- und Questfamilien | [QUEST-01](../ideenregister/REGISTER.md) (IK-D02, H-D03) | nicht umgesetzt / vorgeschlagen (Roadmap) |
| Lieferung/Eskorte reaktivieren | QUEST-02 (IK-D01, H-D04) | teilweise / zurückgestellt (Kanon) |
| überlappende Jagden, Spezialziele | QUEST-03 (IK-D03, H-D05) | nicht umgesetzt / zurückgestellt (Kanon) |
| Boardzusammensetzung | QUEST-05 | teilweise / zur Entscheidung (Nutzer) |
| Board bei Ankunft, Gerüchte als Anlass | QUEST-06 (H-D07) | nicht umgesetzt / vorgeschlagen |
| Meilensteine, alternative Wege, Zielbausteine | QUEST-09 (H-D02) | teilweise / vorgeschlagen; Leitplanke „keine starre Plotkette, keine Privatquest-Formalisierung“ |
| kausale Folgeaufträge, regionale Identität | QUEST-10 (IK-D05, H-D06) | nicht umgesetzt / vorgeschlagen |
| Tatenbuch | PROG-08 (H-E07) | teilweise / gewünscht (Nutzer) |
| kompakte Zählung, Lebenszyklus | TECH-02 (IK-F01) | nicht umgesetzt / zurückgestellt |
| Gerüchte, Story Sifting, Erkundungsvielfalt | WELT-05, WELT-06, WELT-07 | teilweise / nicht umgesetzt / teilweise |
| Kapitulation, Verhandlung | KAMPF-07 | teilweise / zurückgestellt (Nutzer) |
| verworfen | ENT-02 (geskriptete Kampagne), ENT-06 (Privatquests, Arbeitsnachweise, Trophäen), ENT-20 (Sifting gebucht), ENT-24 („Engine bucht zuerst“), ENT-31 (bedingtes Mitgehen), ENT-56 (Uhr als Drehbuch, LLM-Bewerter) | gültig |

Langzeitziele haben keinen eigenen Registereintrag; am nächsten kommen UI-I2 (Journal mit Zielen) und UI-04 (Fokuszeile). Ein fertiger Pflegevorschlag für das Register steht in [Beleg 06](AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR/06_REGISTERVORSCHLAG.md). Das Register selbst wurde nicht geändert.

## 4. Spielerbefunde User01–User20

43 Befunde, [Beleg 03](AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR/03_USER01_USER20_QUESTBEFUNDE.md). Für D maßgeblich:

- **Vielfalt fehlt außerhalb der Aufträge:**
  - Erkundung, Verstecke, Beute, „Wunder und Magie“ (U01, U02, U04, U07).
  - Laut Review „geht [das Spiel] faktisch von Quest zu Quest“ (U04).
- **Organische Anlässe entstehen, gehen aber verloren:**
  - der Fuhrmann (U07): gelöst, Lohn abgelehnt, gut;
  - Bren (U11): Hilfe und Dank ungebucht;
  - Tomas (U15): Meldung an die Gilde ohne Folge;
  - Dammar (U16): Hinweise gekürzt;
  - Ausschreibung und Jobangebot (U18): nur Thread, Text überschrieben.
- **Wunsch Tatenbuch** mit abgestuften Solo-Bosstaten als Grundlage besserer Klassenentwicklung (U04).
- **Wunsch Board** schon bei Ankunft in der Gilde erzeugen; eine besprochene Quest fehlte auf dem Board (U18).
- **Fehlanzeige:** Niemand verlangt ausdrücklich Liefer-, Eskort-, Ermittlungs- oder Rettungsaufträge. Vielfalt wird indirekt gefordert.
  - Das spricht gegen eine reine Wiederaktivierung alter Profile.
  - Es spricht für Abenteuer, die aus der Welt kommen.
- **Die Questmechanik gilt als robust.** Probleme lagen bei Ort, Identität und Extraktion. Daraus folgt: Neue Familien müssen Identität stärken, nicht neue Textprüfungen einführen.

## 5. Vergleich mit anderen Rollenspielen

[Beleg 04](AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR/04_EXTERNE_QUELLEN_UND_VERGLEICH.md) trennt Beispiel, Prinzip und eigenen Vorschlag. Kernaussagen:

- **[P] Doran & Parberry (2011), selbst geprüft:**
  - Über 750 MMORPG-Quests lassen sich auf neun NPC-Motivationen und 20 atomare Aktionen mit Vor- und Nachbedingungen in Weltbegriffen zurückführen. Beispiele: „They're dead“, „They have it, and you don't“, „You are there“, „They have information that you have“.
  - Avereths 13 Verben stammen erkennbar aus dieser Familie.
  - Für Avereth folgt: **Geprüft wird die Nachbedingung, nicht die Schrittfolge.**
- **[P] Alexandrian:** Situationen statt Plots vorbereiten; Drei-Hinweis-Regel; knotenbasierte Szenarien.
- **[P] West Marches:** spielergetriebene Ziele, Wissen als Währung.
- **[P] Fronts/Clocks:** Gefahren schreiten fort. Das betrifft B, für D genügen echte Fristen.
- **[P] Storylets und Story Sifting:** Anlässe binden sich an vorhandene Rollen und entstehen aus dem Ereignisprotokoll.
- **[B] Witcher 3:** Generierte Monsteraufträge waren „very unsatisfying“.
- **[B] Skyrim Radiant:** Füllaufträge nur begrenzt.
- **[B] Outer Wilds:** Wissen als Fortschritt, „gesehen“ gegen „gehört“.
- **[B] Darkest Dungeon:** prüfbare Expeditionsziele.
- **[B] Bannerlord:** Aufträge als Reaktion auf eine Lage.
- **[P] LLM-Literatur** (Wang u. a. 2024, Abstract geprüft; Peng u. a. 2024; PAYADOR): Sprachmodelle sind unzuverlässige Weltsimulatoren. Die Literatur stützt die bestehende Trennung „Modell schlägt vor, Engine entscheidet“. Erfolg darf nie aus einem frei formulierten Erzählziel folgen.

## 6. Leitprinzipien für Avereth

| ID | Prinzip | Herleitung |
|---|---|---|
| P1 | **Lage statt Skript.** Ein Vertrag beschreibt Ursache, Auftraggeber, Lage und gewünschten Endzustand, nie eine Schrittfolge. | Kanon §10, Katalog 141/29–43, Alexandrian |
| P2 | **Ziel = Nachbedingung auf Engine-Fakten.** Höchstens 3 Ziele je Vertrag, aus einem geschlossenen Vokabular. | Katalog §5, Doran & Parberry |
| P3 | **Referenzen bei der Veröffentlichung binden.** Jede Person, jeder Ort und jeder Gegenstand eines Ziels ist eine ID. Fehlende Bezüge legt die Engine als Anker an. Danach ändert sich das Ziel nie. | Sol 25.10., Katalog „Erfüllbarkeit bei Boardbuchung“, Prototyp S7 |
| P4 | **Die Erzählung schlägt vor, die Engine entscheidet.** Kein Erfolg aus `quest.ready`, Notizen oder Prosa. | Kanon §2, LLM-Literatur |
| P5 | **Kein Questdatensatz ohne Spielerentscheidung.** Gildenvertrag nur durch Annahme; persönliches Vorhaben nur auf ausdrücklichen Entschluss; NPC-Bitten bleiben Welt. | .83 |
| P6 | **Teilerfolg nur vordefiniert.** Stufen stehen bei der Veröffentlichung fest; keine erzählte Teilvergütung. | Prototyp S2 |
| P7 | **Eine Tat wird einmal gewürdigt.** Exklusive Zielschlüssel bei der Annahme; Tatschlüssel wie im Tatenbuch. | .120, 7e, 7c |
| P8 | **Alles aus Events.** Eingerastete Ziele sind Events desselben Zugs; Revision verwirft sie mit. | Kanon §0, Prototyp S5 |
| P9 | **Welt vor Formular.** Keine Pflichtabgabe ohne formalen Vertrag; Erkenntnis allein ist bei freien Vorhaben der Erfolg. | Kanon §4, §6 |
| P10 | **Wenige, weltgebundene, verschiedenartige Angebote** statt Massenfüllaufträgen. | Witcher 3, Skyrim |

## 7. Architektur- und Designalternativen

| | Alternative | Spielgefühl | Aufwand | Risiko | Tokens/Aufrufe | Bewertung |
|---|---|---|---|---|---|---|
| A | **Nur Promptvielfalt:** Jagden erzählerisch vielfältiger, Mechanik bleibt `DEFEAT` | gering: Abwechslung nur im Text | sehr gering | gering | +0 Aufrufe | als Sofortmaßnahme möglich, löst das Problem nicht |
| B | **Ruhende Profile wieder einschalten** (Lieferung 2/5, Eskorte) | mittel: zwei Familien, beide reisebasiert | gering | **hoch**: Ursachen von Oktober (Textidentität) unverändert im Altpfad | +0 Aufrufe | nicht empfohlen |
| C | **Zielbausteine mit Ankern** (dieser Bericht) | hoch: Erkundung, Suche, Rettung, Bergung, Lieferung, Eskorte, Einzelziel, später Schutz und Ermittlung | mittel, gestaffelt | mittel: Erzähler muss Anker korrekt einführen | +0 Aufrufe; ca. +400–700 Tokens je Board-Aufruf | **empfohlen** |
| D | **Questskript-Interpreter/Plotgraph** mit Stufen und Verzweigungen | scheinbar hoch, praktisch starr | hoch | hoch (Kanon §10, Katalog 7e, ENT-02) | mehr Aufrufe und Kontext | verworfen |
| E | **Storylet-Director mit eigenen Qualitäten** | hoch bei viel Inhalt | hoch | zweite Zustandsbank, Inhaltsaufwand | mittel | einzelne Ideen übernommen (Bindung an vorhandene Rollen), System verworfen |
| F | **Modell beurteilt Erfolg** (Erzähler/Extractor erklärt Ziel erfüllt) | flexibel | gering | **hoch**: Halluzination, Doppelbuchung, Spielerhoheit | +1 Prüfaufruf oder Mehrlast im Extractor | verworfen |

**C im Verhältnis zu den Alternativen:**
- C nimmt die richtige Beobachtung aus B auf: Die Liefer- und Eskortlogik ist wertvoll. Sie kehrt aber über eine stabilere Identitätsschicht zurück.
- C nimmt aus E die Bindung an vorhandene Welt auf, ohne eigene Qualitäten.
- A ist mit C vereinbar und kann jederzeit erfolgen.

## 8. Zielbausteine (Spezifikation für eine spätere Umsetzung)

### 8.1 Bausteine

| Baustein | Bedeutung (Nachbedingung) | Referenzen | Einrasten | Exklusiver Schlüssel | Unmöglich wenn | Wiederverwendung |
|---|---|---|---|---|---|---|
| `DEFEAT` | n Mitglieder der Population seit Annahme getötet | Population | nein | `population:` | – | `defeatTally` unverändert |
| `CLEAR` | Ebene nach Annahme von Alaric geräumt | Dungeon, Ebene | nein | `clear:` | – | `clearDone` unverändert |
| `DEFEAT_ONE` | genau dieses Individuum seit Annahme tot | Entität | nein | `entity:` | – | Statusfakt |
| `REACH` | Alaric hat den Ort erreicht (bei Sites: der Ort selbst oder sein Inneres) | Ort | **ja** | – | Ort als falsch gemeldet | Bewegungsnachweis, `scene.at` |
| `FIND` | Person lebend gemeinsam mit Alaric anwesend | Person | **ja** | – | Person tot | `scene.present`, Status |
| `BRING` | Person lebend mit Alaric am Zielort | Person, Ort | **ja** | `person:` | Person tot | Party/`with`, Ankunft |
| `RECOVER` | genau dieser Gegenstand bei der Abgabe in Alarics Händen | Objekt | nein | `object:` | verbraucht oder vernichtet | Objekt-ID, `for_quests`, Warenpfad |
| `HANDOVER` | genau dieser Gegenstand durch Alarics Übergabe bei genau dieser Person | Objekt, Person | **ja** (Quittung) | `object:` | Objekt weg, Empfänger tot | `quest.delivered`, Provenienz |
| `GUARD` | Geschützte leben, Alaric ist am Ort in dem Zug, der die Frist überschreitet | Personen, Ort, Frist | **ja** (Zugkontext) | `guard:` | Geschützter tot, Frist verstrichen | Uhr, Szene |
| `LEARN` | Alaric kennt die verankerte (geheime) Tatsache mit Haltung `knows` | Fakt-ID | nein | – | – | Fakten/Claims, `secret` |

Ein Baustein ist eine reine Funktion `(Zustand, Vertrag, Ziel, Zugkontext) → {erfüllt, unmöglich, Beleg}`. Nicht eingerastete Bausteine lesen dauerhafte Weltlagen (Tod, Besitz, Wissen, Räumung). Eingerastete Bausteine halten vorübergehende Lagen fest (Ankunft, Anwesenheit, Fristmoment).

### 8.2 Vertragsform

```text
objectives: [{ id, block, refs: {...IDs}, qty?, until? }]   1–3 Ziele, alle bei Veröffentlichung gebunden
tiers: { full: [[ids], [ids]?],                             höchstens zwei alternative Vollbedingungen
         partial: [{ name, needs: [ids], share }]? }         höchstens eine Teilstufe
anchors: [IDs, die die Engine für diesen Vertrag angelegt hat]
```

- Jagd und Räumung bleiben in dieser Form exakt, was sie heute sind: ein Ziel und keine Teilstufe.
- Die bestehenden Felder `payout_cp`, `level`, `qtype`, `source` und `history` bleiben.

### 8.3 Ereignismodell

- **Keine neue Zustandsbank.** Alles steht am bestehenden Questobjekt und an vorhandenen Entitäten, Orten und Objekten.
- **Ein neues Engine-Event** `quest.objective {id, objective, turn, evidence}`:
  - Eigentümer `guild`, Engine-Zustand.
  - Wird am Ende der Weltanwendung neben `slipMarks` gebucht, wenn ein einrastender Baustein erstmals erfüllt ist.
  - Der Extractor kann es nicht schreiben.
  - Alternativ wäre `quest.progressed` mit Engine-Quelle denkbar. Das vermischt aber Erzählinformation und Engine-Tatsache und wird nicht empfohlen.
- **`quest.status completed`** erhält optional `result: partial` und `tier`. Lohn und XP folgen dem festen Anteil der Stufe.
- **Unmöglichkeit:** Die Engine setzt den Vertrag auf `failed`, sobald keine volle und keine Teilstufe mehr erreichbar ist. Eine erreichte Teilstufe bleibt einlösbar.
- **Revision:** Alle Events gehören zum Zugrecord. Swipe, Regenerate und Edit verwerfen sie mit; Neufalten ist deterministisch (Prototyp S5).

### 8.4 Überlappung und Doppelgutschrift

1. **Bei der Annahme:** Kein zweiter aktiver Vertrag derselben Person mit demselben exklusiven Schlüssel. Das ist eine Verallgemeinerung von `activeHuntConflict` und `activeClearConflict`.
2. **Nichtexklusive Ziele** (`REACH`, `FIND`, `LEARN`) dürfen sich überlappen. Zwei Auftraggeber zahlen dann je für ihre Auskunft; die Tat zählt im Tatenbuch einmal. Das ist eine **bewusste Fachentscheidung** (N7, Prototyp S4).
3. **Spezifisch vor allgemein:**
   - Ein Individuum, das zum Todeszeitpunkt Ziel eines aktiven `DEFEAT_ONE` war, zählt nicht für eine `DEFEAT`-Jagd auf seine Population.
   - Entscheidend sind nur Annahme- und Todeszug. Es gibt keine Kill-Verbrauchsbuchhaltung, und ein späterer Abbruch verteilt nichts neu (Prototyp S9).
4. **Gegenstände** erfüllen nie zwei Verträge (Provenienz, vorhanden).
5. **Tatschlüssel** werden je Vertrag beim Abschluss geschrieben, etwa `rescue:<person>` oder `slain:<entity>`. Dieselbe Tat erzeugt keine zweite Leistungsgutschrift (XP, Tatenbuch). Geld folgt dem Vertrag.

### 8.5 Prototypbefunde (38/38)

| Szenario | Ergebnis |
|---|---|
| S1 | Baustein `DEFEAT` = Engine-`contractReady` vor und nach dem Sieg; eine Behauptung ohne gebuchten Tod zählt nicht |
| S2 | Rettung voll; NPC bleibt: offen, freiwillige Teilstufe; Tod nach dem Fund: Teilstufe; erzählte Rettung ohne Zustand: nichts |
| S3 | Gerücht (`claim`) ist keine Erkenntnis; eigene Beobachtung schon; Bericht über vorhandenes `knowledge.gained told:pc` |
| S4 | Überlappungsablehnung je Schlüssel; zwei Erkundungen erlaubt; Tat-XP einmal |
| S5 | Revision entfernt Einrastung; alternative Fortsetzung; Neufalten identisch |
| S6 | Identität statt Name; Besitz bei der Abgabe; vernichtet = gescheitert |
| S7 | **Befund:** naive Fristprüfung schreibt späte Rückkehr gut. Korrektur mit Zugkontext besteht. |
| S8 | Persönliches Ziel ohne Lohn und Pflichtabgabe |
| S9 | Alpha neben Rudeljagd, spezifisch vor allgemein, kein Neuverteilen nach Abbruch |

**Zusatzbefund aus der Testentwicklung:** Im ersten Entwurf wurde eine Frist erst nach dem ersten ausgewerteten Zug gesetzt, und das Ziel rastete sofort falsch ein. Die Lehre für das Produkt: **Einrastende Ziele dürfen ab Veröffentlichung nicht mehr verändert werden.** P3 ist deshalb eine harte Regel.

### 8.6 Anker

- Fehlt ein Bezug in der Welt (Vermisste, Siegel, Empfängerin, Stollen), legt die Engine ihn bei der Veröffentlichung an:
  - ein Ort `known: reported`, von der Gilde gemeldet;
  - eine Person mit Status und `at`, für niemanden anwesend;
  - ein Objekt mit Halter `{loc}`, an den Vertrag gebunden.
- Was mit dem Anker geschehen ist, legt der Vertrag nicht fest. Das ergibt sich im Spiel.
- Der Erzähler erfährt vom Anker erst, wenn Alaric den Ort erreicht („erwartbar hier: …“). Der Extractor verwendet dann die ID.
- Das ist eine Verallgemeinerung der heutigen Jagdorte. Personenanker sind eine **Nutzerentscheidung** (N2), weil der Kanon festhält: „Boardlesen erzeugt weder Monster noch Ortswechsel“.
- Die Alternative „Bindung bei erster Begegnung“ bräuchte wieder Textabgleich und wird nicht empfohlen.

## 9. Abenteuerfamilien

| Familie | Bausteine | Eigene Mechanik nötig? | Rang | Phase | Kernrisiko |
|---|---|---|---|---|---|
| **Erkundung/Aufklärung** | `REACH` (+ Bericht = Abgabe) | nein | F/E | **1** | Abschluss zu leicht, wenn der Ort nah und sicher ist; Generator muss lohnende Orte wählen |
| **Suche** | `FIND` (+ Teilstufe) | nein | F/E | **1** | Personenanker (N2) |
| **Bergung/Beschaffung** | `RECOVER` | nein | F/E | **1** | keine stille Übernahme, Ankündigung in ACCEPTS |
| **Rettung** | `FIND` + `BRING` | nein | E | 2 | NPC-Autonomie, Mitreise |
| **Eskorte** | `BRING` (Auftraggeber = Person) | nein | F/E | 2 | Schützling erhält keinen Anteil (I11) |
| **Lieferung** | `HANDOVER` mit Gildenfracht | nein | F/E | 2 | Empfängeranker im Erzähler |
| **Einzelziel/Kopfgeld** | `DEFEAT_ONE` (+ `DEFEAT`) | nein | E | 2 | Individualanker, Exklusionsregel |
| **Schutz/Verteidigung** | `GUARD` (+ Alternative `BRING`) | Zugkontext | E | 3 | Bedrohung braucht Welt (B) |
| **Ermittlung** | `LEARN` geheimer Fakt | nein | E | 3 | Hinweisgestaltung durch den Erzähler |
| **Konflikt ohne Töten** | `DEFEAT_ONE` oder „Gruppe neutralisiert“ | Zählung Flucht/Kapitulation | E | 3 | Kanon .214 (N6) |
| **Ungewöhnliche Dungeonziele** | `REACH` Ebene n, `RECOVER` Ressourcenfund, `DEFEAT_ONE` Wächter | nein | F/E | 2–3 | Ebene vs. Räumungsvertrag |
| **Expedition** (mehrere Orte) | 2–3 × `REACH` | nein | E/D | 3 | Reisezeit, Vorräte; Balance E |
| **Diplomatischer Bote** | `HANDOVER` Brief (+ optional `RECOVER` Antwort) | nein | E | 3 | Antwortobjekt muss an den Vertrag gebunden werden |
| **Rivalität** (fremde Gruppe räumt zuerst) | `CLEAR` mit Gutschrift „andere“ | fremde Abenteurer simulieren (B) | E/D | später | heute nur Text |
| **Flüche** | – | ja: Zustand oder Wirkung | – | nicht empfohlen in D | neue Mechanik ohne belegten Bedarf |

### 9.1 Erkundung und Aufklärung

**Spielidee:** Einen unbekannten Ort untersuchen, eine Gefahr oder Veränderung feststellen, Spuren folgen, Information über Orte oder Kreaturen gewinnen. Beispiel B1.

**Wann ist die Erkenntnis schon der Erfolg?**
- **Freies Vorhaben (Stufe 3):** Ja. Wer es weiß, hat es geschafft. Keine Abgabe.
- **Gildenvertrag:** Der Auftraggeber braucht die Information. Die **Abgabe ist der Bericht**: Mit dem Turn-in erwirbt die anwesende Schreibkraft das Wissen über `knowledge.gained told:pc`. Es gibt keinen zusätzlichen Zug, kein Schriftstück und keinen Beweisgegenstand.
- **Glaubwürdigkeit:** Die Engine prüft nur, dass Alaric tatsächlich dort war (`REACH`). Lügt er im Bericht, ist das eine Erzählfolge, keine Mechanik.
- **„Spuren verfolgen“:** Der Ziel-Ort kann als **verborgener** Kindort angelegt werden. Gefunden wird er über die vorhandene Suche oder über Hinweise (`place.reported`), danach greift `REACH`. Die Drei-Hinweis-Regel gilt dabei als Leitlinie für den Erzähler.

### 9.2 Rettung und Suche

Siehe B2 und Prototyp S2. Unterschiedliche Ausgänge entstehen allein aus dem Zustand:
- gefunden und gerettet;
- gefunden, aber sie bleibt (Teilstufe, ihre Entscheidung);
- tot vor dem Fund (gescheitert);
- tot nach dem Fund (Teilstufe).

Gefangene befreien und Verletzte in Sicherheit bringen sind derselbe `BRING`-Baustein mit anderer Lage. Wie die Befreiung gelingt (Kampf, Heimlichkeit, Lösegeld, Täuschung), schreibt der Vertrag nicht vor.

### 9.3 Schutz und Verteidigung

- **Personen schützen:** `BRING`/Eskorte.
- **Orte bis zu einer Frist schützen:** `GUARD`.
- **Transporte schützen:** `HANDOVER` mit Weg.
- **Gebiet sichern:** `DEFEAT`/`CLEAR`, wie heute.

Ohne tatsächlich eintretende Bedrohung ist ein Schutzauftrag spielerisch schwach. Daher Phase 3 und Abhängigkeit von B. Konflikte ohne Tötung siehe §9.6.

### 9.4 Beschaffung und Bergung

`RECOVER` liest **Identität**, nicht Namen. Das schließt die Lücke des heutigen Warenpfads (Kopfwortabgleich) und vermeidet künstliche Trophäen:
- Der gesuchte Gegenstand ist der Gegenstand des Auftraggebers.
- Kein Beweis für etwas anderes.
- Materialbeschaffung aus einem Living Dungeon kann den vorhandenen Ressourcenfund (`gatherEvents`, feste Objekt-ID je Dungeon und Ressource) als Ziel verwenden.

Bei der Abgabe übernimmt die Gilde den Gegenstand für den Auftraggeber. Die ACCEPTS-Zeile kündigt das an. Will Alaric ihn behalten, gibt er den Vertrag nicht ab (Spielerhoheit).

### 9.5 Lieferung und Eskorte – fachliche Neubewertung

| Frage | Befund |
|---|---|
| Warum zurückgestellt? | Lieferung 25.10.: textbasierte Empfänger- und Ortsidentität, Universalkorrektur nicht versprechbar, Boardzeit und Fehlerquote; Eskorte .75 ohne eigene schriftliche Begründung (Beleg 02) |
| Was ist heute gelöst? | Ortsbuch und Ortsidentität, Bewegungsnachweis, Fallenhalt, Provenienz, Übergabe nur durch eigenen Befehl, Party mit Folgemodus und Mitreise, Partyarbeit je Quelle, NPC-Wiederbegegnung mit ID |
| Was erleichtert die Wiederaufnahme? | Party (Schützling kann tatsächlich mitreisen); Ortsidentität (Ziel als ID); Reiseautorität (keine erzählte Ankunft); Gegenstandsreferenzen (Gildenfracht als eigenes Objekt) |
| Was muss vor einer Freigabe behoben werden? | (1) Empfänger als **Entitäts-ID** statt Name/Rolle, mit Anker und „erwartbar hier“ im Katalog. (2) Schützling als Person-ID; Auftraggeber und Schützling erhalten keinen Anteil am Gildenlohn. (3) Gildenfracht wird bei der Annahme ausgegeben, keine erzählte Übergabe der Fracht. (4) Unmöglichkeit (Empfänger tot, Fracht weg) setzt Engine-`failed`. (5) Altpfad (`deliveryWhere`, Rollenregex) bleibt nur für Altverträge. |
| Empfehlung | **Keine automatische Wiederaktivierung.** Rückkehr in Phase 2 als `HANDOVER` und `BRING`; die alten Profile bleiben ruhend. |

### 9.6 Weitere Abenteuerarten

- **Ermittlung (B9):**
  - Die Wahrheit ist als geheimer Fakt verankert, der Weg dorthin nicht.
  - Erfolg ist Wissen. Die Infrastruktur existiert: geheime Fakten sind nur über `told`/`witnessed` lernbar.
  - Risiko: Der Erzähler kennt die Wahrheit und muss Hinweise legen, ohne sie vorwegzunehmen. Daher Phase 3, mit gezielter Narrationsprobe.
- **Konflikt ohne Töten (B8):**
  - Erfordert die Entscheidung, ob engine-gebuchte Flucht oder Kapitulation für bestimmte Vertragsarten zählt. Der Kanon schließt heute Quest- und Dungeonabschlüsse durch friedliches Ausscheiden aus.
  - Ein Abzug außerhalb eines Kampfes ist heute nur ein erzähltes `leave`. Das reicht als Erfolgskriterium nicht.
- **Rivalitäten:** Echte Konkurrenz braucht simulierte andere Abenteurer. Heute ist die Rate „taken by others“ 0 %, Räumungsgutschriften für „andere“ gibt es aber. Das gehört zu B/C.
- **Diplomatische Konflikte:** Formal nur als Botengang (`HANDOVER` eines Briefs). Das Ergebnis einer Verhandlung zwischen NPCs bleibt Stufe 1/2, weil die Engine eine Einigung nicht prüfen kann.
- **Flüche:** Sie bräuchten eine neue Zustandsmechanik ohne belegten Bedarf. In D nicht empfohlen.
- **Expeditionen:** 2–3 `REACH`-Ziele über Regionsgrenzen, E/D-Rang, gemeinsam mit E (Reisezeit, Vorräte, Lohn).

## 10. Organische Abenteuer außerhalb der Gilde

### 10.1 Vier Stufen

| Stufe | Entsteht durch | Datensatz | Abschluss | Belohnung |
|---|---|---|---|---|
| 1 Erzählanlass | Welt: PULSE, Begegnung, Gerücht, Fund, Folge einer früheren Tat | vorhandene Fakten, Threads, Erinnerungen, gemeldete Orte | keiner | keine; Welt reagiert |
| 2 Freie Absprache | Worte zwischen Alaric und NPC | Thread `request/promise/debt` mit Parteien | Erzählung zeigt Klärung | nur tatsächlich gegebenes Geld oder Dinge |
| 3 Persönliches Vorhaben (neu, optional) | **ausdrücklicher Entschluss des Spielers** | Vorhaben mit 1 Baustein auf vorhandene IDs | Engine-Baustein | kein Geld, standardmäßig kein XP; Tatenbuch (N5) |
| 4 Gildenvertrag | Board, auch als Folgeauftrag | Gildenvertrag | Engine | Lohn, XP, Rangcredit |

**Erhalten bleibt:**
- Keine künstlichen Privatquests und keine Arbeitsnachweise.
- Aus einer NPC-Bitte entsteht nie automatisch Stufe 3 oder 4.
- Der Erzähler darf Stufe 3 nicht anlegen. Nur ein Planner-Befehl mit Spielerzitat darf das (Agency-Guard wie heute).

### 10.2 Typische organische Wege

- **Eine bekannte Person bittet später um Hilfe:**
  - Thread `request` mit `recall_at`. Bei der Wiederbegegnung erinnert die Ankunftskarte daran (vorhanden).
  - Ob Alaric hilft, ist Stufe 2. Ob er sich mehr vornimmt, Stufe 3.
- **Eine gefundene Nachricht führt zu einem neuen Ort:** `place.reported` mit `how: written`. Der Ort wird wählbar (vorhanden). Optional macht der Spieler daraus ein Vorhaben `REACH`.
- **Eine frühere Handlung hat Folgen:**
  - Ein überlebender Alpha, eine verschonte Bande oder eine gerettete Person existieren als IDs.
  - Der Board-Generator kann sie als **örtliche Anliegen** erhalten (§10.3).
  - Der Erzähler kann sie in Begegnungen wieder einführen, das ist Sache von B/C.
- **Ein Gerücht eröffnet eine Gelegenheit:** Claim plus gemeldeter Ort. Bestätigung durch eigene Anschauung ist die natürliche Belohnung, Wissen statt Gerücht.
- **Händler, Lehrer oder Begleiter mit persönlichem Anliegen:** Stufe 2 (Thread mit Parteien). Die Belohnung ist echte Weltreaktion (Rabatt, Unterricht, Zuneigung) über bestehende Mechaniken. Die Tiefe ist Sache von C.
- **Eine einfache Begegnung wird freiwillig größer:** B10 (Bren), von Stufe 1 bis 4.

### 10.3 Kausale Folgeaufträge (QUEST-10, QUEST-06)

Der Board-Generator erhält zusätzlich eine kurze Liste **örtlicher Anliegen**. Darin stehen nur Dinge, die der Gilde dieser Siedlung belegt bekannt sind:
- Fakten oder Threads, die einer Gildenperson erzählt wurden (`knowledge` der Schreibkraft);
- abgeschlossene Verträge mit offenen Folgen (zum Beispiel ein geflohener Alpha);
- gemeldete Orte der Region.

Je Eintrag stehen ID und Kurzlage dabei. Der Generator darf höchstens einen Vertrag daraus bilden. Die Engine prüft, dass alle Bezüge existierende IDs sind.

Das beantwortet U15 (Tomas) und U18 (besprochene Quest fehlte). Es erzeugt keine Aufträge aus bloßen Threads, die nur Alaric kennt.

## 11. Mehrstufige und alternative Lösungswege ohne Plotgraph

- **Natürliche Zwischenziele:** Ein eingerastetes Ziel (gefunden) ist sichtbarer Fortschritt im Vertragsschein und im HUD. Weitere Zwischenschritte (Hinweise, Wege, Verhandlungen) bleiben Welt.
- **Alternative Lösungswege:**
  - Der Vertrag prüft das Ergebnis, nicht die Methode. Kampf, Heimlichkeit, Verhandlung und Erkundung führen zum selben Baustein.
  - Echte alternative Endzustände („Anführer tot **oder** Gefangene frei“) sind höchstens zwei Vollbedingungen.
- **Unerwartete Entwicklungen:** Die Welt darf Anker verändern, etwa die Vermisste töten oder das Siegel vernichten. Die Bausteine erkennen das als Unmöglichkeit.
- **Teilerfolg:** eine vordefinierte Teilstufe mit festem Anteil (N3).
- **Fehlschlag:** Engine-`failed` ohne Rang- oder Geldstrafe. Die glaubwürdige Konsequenz ist die Welt (die Person ist tot, der Auftraggeber trauert).
- **Freiwilliger Abbruch:** `quest.abandon` an der Theke. Ist eine Teilstufe erreicht, zahlt die Gilde diese. Das braucht keinen neuen Befehl.
- **Wiederaufnahme:**
  - Ein aufgegebener Vertrag bleibt aufgegeben.
  - Lebt die Lage weiter (Vermisste noch verschwunden), kann sie als örtliches Anliegen erneut erscheinen, dann als neuer Vertrag mit denselben Ankern.
  - Bereits eingerastete Ziele des alten Vertrags werden nicht übertragen.
- **Folgeaufträge:** §10.3.

**Reichen 8–10 Bausteine?**
- Für Avereths F/E-Rang ja. Alle Beispiele B1–B10 und alle in §9 empfohlenen Familien lassen sich ausdrücken.
- Grenzen:
  - Aussagen über NPC-Beziehungen und Gesinnung, etwa „überzeuge X“: Stufe 2.
  - Zustandsänderungen ohne Engine-Modell (Flüche): nicht empfohlen.
  - Gleichzeitigkeit mehrerer Fristen: nicht nötig.
- Ein Skriptinterpreter würde keinen dieser Fälle besser lösen, weil das Problem dort die Prüfbarkeit ist, nicht der Ablauf.

## 12. Rangentwicklung und Belohnungen

**F gegen E qualitativ** (die bestehenden E-Regeln bleiben unberührt):

| Merkmal | F (Novice) | E (Proven) |
|---|---|---|
| Ziele | 1 Baustein | 1–3 Bausteine, Alternativen, Teilstufe |
| Wissen | Ort bekannt oder gemeldet | Ziel verborgen, über Hinweise zu finden |
| Raum | Umland der Siedlung | Nachbarsiedlung, Regionsrand, Dungeonebene |
| Gegner | Population | Einzelziele (`individual_rank` E), Gruppen mit Anführer |
| Zeit | keine Frist | echte Fristen (Schutz, Rettung vor Einbruch der Nacht) |
| Personen | Auftraggeber als Text | handelnde Personen mit eigener Entscheidung (Ilsa, Maren) |

**Einzelspieler und Gruppe:**
- Erkundung, Bergung und Ermittlung eignen sich solo.
- Rettung mit Kampf, Schutz und Expedition sind für Gruppen gedacht.
- Partyregeln gelten unverändert: Belegte Mitwirkung je Zielquelle, die Teilung erfolgt beim Abschluss.

**Belohnungsarten:**

| Art | Wann | Mechanik |
|---|---|---|
| Geld | jeder Gildenvertrag | vorhanden |
| Erfahrung | Gildenvertrag | vorhandene Formel; Teilstufe anteilig |
| Wissen | Erkundung, Ermittlung | Orte, Fakten, gemeldete Orte |
| Gegenstände | wenn der Auftraggeber sie plausibel hat; im Rang des Vertrags | Engine-Objekt beim Abschluss, Werte aus Content |
| Kontakte | Rettung, Eskorte, Lieferung | echte Person mit Erinnerung und `attitude`; kein Ruf-Punktesystem |
| Entwicklung | besondere Taten | Tatenbuch, später Klassenqualität (E) |

**Besondere Leistungen und Tatenbuch:**
- Vorgeschlagen sind Vertrags- und Vorhabenstaten mit stabilem Schlüssel: `rescue`, `explored`, `slain` (Einzelziel), `recovered`, `guarded`, später „ohne Tötung gelöst“.
- Gebucht wird über das vorhandene `career.recorded`, je Quelle einmal.
- U04 wünscht abgestufte Solo-Bosstaten. Dieselbe Infrastruktur trägt sie.
- Ob und wie Taten die Klassenqualität beeinflussen, entscheidet E bzw. der Nutzer (N9). D schlägt nur das **Aufzeichnen** vor.

**Anforderungen an Forschung E (keine Festlegung hier):**
- Lohnspannen je Familie und Rang.
- Anteil der Teilstufe.
- Quest-XP-Faktoren (`qtype`) für Nichtkampffamilien.
- Gegenstandsränge als Belohnung.
- Auswirkung zusätzlicher Nichtkampfeinnahmen auf die Kaufkraft. Vgl. die Abwägung vom 25.10.: „weniger nichtkämpferische Gildeneinnahmen“.

## 13. Mechanische Integrität

| ID | Anforderung | Regel | Vorhandene Grundlage |
|---|---|---|---|
| I1 | Eindeutige Referenzierung | Jede Person, jeder Ort und jeder Gegenstand eines Ziels ist eine ID, gebunden bei der Veröffentlichung; Anker statt Text | Ortsbuch, kanonische NPC-Referenzen, Objekt-IDs |
| I2 | Keine doppelte Gutschrift | exklusive Schlüssel bei der Annahme; spezifisch vor allgemein; Provenienz; Tatschlüssel | `huntTargets`, Provenienz, `career.seen` |
| I3 | Überlappende Aufträge | exklusiv verboten, nichtexklusiv bewusst erlaubt | `activeHuntConflict` |
| I4 | Nachvollziehbare Abschlussbedingung | Bausteinzeile im Vertragsschein, im HUD und in der ACCEPTS-Zeile | `proofTerms`, `slipMarks` |
| I5 | Keine Auszahlung ohne Voraussetzung | nur `contractReady`, Teilstufe nur vordefiniert | `completeContract` |
| I6 | Keine erfundenen Erfolge | Bausteine lesen Zustand; `quest.ready` ist für neue Familien nur Erinnerung | Firewall, `finishReady` |
| I7 | Keine stillen Eigentumsübertragungen | Übernahme nur bei der Abgabe und angekündigt; Gildenfracht als eigenes Objekt; Übergabe nur durch eigenen Befehl | Firewall `pc_inventory`, Warenpfad |
| I8 | Keine ungefragte Verpflichtung oder Reise | Annahme bewegt niemanden; Anker bewegen Alaric nicht; Stufe 3 nur durch Spielerzitat | Agency-Guard, Bewegungsnachweis |
| I9 | NPC-Autonomie | `FIND`/`BRING` lesen Ergebnisse; Mitkommen ist eine NPC-Entscheidung über Party/Einladung | Party .217/.245 |
| I10 | Einheitliche Zustandsquelle | Questobjekt und vorhandene Entitäten; ein neues Engine-Event, keine Bank | Fold, Ownership |
| I11 | Partyanteile | Auftraggeber, Schützling und Empfänger sind keine Mitwirkenden | `settleQuest` |
| I12 | Revisionen | Einrastung als Event im Zugrecord; Neufalten deterministisch | Prototyp S5 |
| I13 | Unveränderliche Ziele | keine Änderung von Zielen und Fristen nach Veröffentlichung, auch nicht durch Notizen | Firewall `quest.detail`; Prototyp S7 |
| I14 | Fristen | nur im Zug der Überschreitung mit Zugkontext | Prototyp S7 |

**Spezialvalidatoren:** C braucht keine neuen Wortlisten.
- Neu sind nur die Bausteinfunktionen; die meisten lesen vorhandene Fakten.
- Der Altpfad mit `deliveryWhere`, Rollenregex und Kopfwortabgleich wird für neue Verträge **nicht** verwendet. Das senkt den Validatorbestand langfristig.

## 14. Bewertung: Spielgefühl, Aufwand, Risiken, Tokens, Modellaufrufe

**Messbasis:**
- Der heutige Board-Systemprompt hat für Novice etwa 10.200 Zeichen, gut 2.500 Tokens; für Proven etwa 9.400 Zeichen, gut 2.350 Tokens.
- Der Nutzerteil hat etwa 1.060 Zeichen, gut 260 Tokens.
- Gemessen mit `boardRequest` auf dem Fixture-Zustand, geschätzt als Zeichen/4.
- Ein Board-Aufruf erfolgt je Halle, Rang und Tag, mit höchstens einer Reparatur.

| Phase | Spielgefühl | Aufwand (relativ) | Risiko | Tokens | Aufrufe |
|---|---|---|---|---|---|
| 1 Bausteine v1, Erkundung, Suche, Bergung | deutlich mehr Abwechslung auf jedem Board; Welt außerhalb des Kampfes | mittel: neues Bausteinmodul, Erweiterung von Schema, Boardprüfung, Buchung, `contractReady`, Einrastung, Vertragsschein/HUD, Tests | mittel: Anker im Erzähler, Generatorqualität | Board ca. +400–700 je Aufruf; Erzähler/Extractor ca. +30–80 je aktivem neuem Vertrag, nur am Ankerort | +0 |
| 2 Personen und Übergaben, Folgeaufträge, Tatenbuch | Rettung, Eskorte, Lieferung, Alpha, Folgen früherer Taten | mittel | mittel: Partyanteile, Empfängeranker | Board +100–300 (örtliche Anliegen) | +0 |
| 3 Zeit, Wahrheit, Gewaltfreiheit, persönliche Vorhaben | E-Tiefe: Schutz, Ermittlung, Verhandlung | mittel bis hoch, abhängig von B, C, E | hoch: Erzählerführung, Kanonänderung (.214) | gering | +0; bei Ermittlung ggf. Narrationsprobe |

Ein vermiedener Reparaturaufruf des Boards spart mehr Tokens, als Phase 1 zusätzlich verbraucht. Die Boardzeit ist der stärkste Spielerkritikpunkt (Beleg 03, Zeilen 4–5). Phase 1 darf die Fehlerquote nicht erhöhen.
- **Empfehlung:** Neue Familien werden über einen **einzigen variablen Platz** eingeführt, nicht als neue Quote mit strenger Zusammensetzungsprüfung.
- Scheitert der variable Platz, wird er eine Jagd. Kein zweiter Vollaufruf.

## 15. Empfohlene Reihenfolge und gestaffelte Fach- und Implementierungsplanung

### Phase 0 · Entscheidungen (ohne Code)

N1–N4 (§17). Optional N7 für Phase 2 vorziehen.

### Phase 1 · Zielbausteine v1 mit Erkundung und Suche/Bergung (F, danach E)

**Umfang:**
1. **Modul `src/v4/objectives.js`:**
   - Bausteine `REACH`, `FIND`, `RECOVER`.
   - Adapter `DEFEAT`/`CLEAR` (unverändert über `defeatTally`/`clearDone`).
   - Exklusive Schlüssel, Auswertung, Stufen, Unmöglichkeit.
2. **`guild.js`:**
   - Schema einer Zielreferenz (Familie, Anker).
   - `simpleListingWhy` für die zwei Familien.
   - `boardProfile` mit einem variablen Platz.
   - `bookBoard` legt Anker an (Ort `reported`, Person, Objekt) und fixiert die Ziele.
   - `contractReady` delegiert an `objectives.js`.
   - Annahmekonflikt über exklusive Schlüssel.
   - `completeContract` mit Teilstufe.
3. **`world.js`:**
   - An der `slipMarks`-Stelle `quest.objective` für einrastende Bausteine buchen.
   - Engine-Unmöglichkeit als `failed`.
   - `quest.ready` für neue Familien nur als Erinnerung.
4. **Fold, Ownership, Validierung:** Event `quest.objective` mit Eigentümer `guild`; `result/tier` am Abschluss; `validateState` für feste Ziele.
5. **`commands.js`:** `quest.abandon` an der Theke zahlt eine erreichte Teilstufe; ACCEPTS- und TURNS-IN-Zeilen nennen Bausteine und Übernahme.
6. **Katalog und Kontext:** „erwartbar hier“ für Personenanker am Ort, für Erzähler und Extractor; Vertragsgedächtnis mit Ziel- und Einraststatus.
7. **UI:** Zielzeilen im Questbereich und auf dem Vertragsschein, ohne neue Bedienflächen.

**Nicht in Phase 1:**
- `BRING`, `HANDOVER`, `GUARD`, `LEARN`.
- Folgeaufträge.
- Persönliche Vorhaben.
- Änderung von Lohn- oder XP-Formeln.
- Wiederaktivierung alter Profile.

**Tests:**
- Einheitstests je Baustein, rot und grün.
- Board-Parsing mit gültigen und ungültigen Ankern.
- Revision.
- Neue Mock-Kampagne mit Speichern, Laden, Fortsetzen und einer Revision.
- Gezielte ST-Smokes nur für die Vertragsschein- und Quest-UI.
- Natürliche Bewährung in einem Spieltest (z. B. User22).

### Phase 2 · Personen, Übergaben, Folgen

- `BRING` (Rettung, Eskorte) und `HANDOVER` (Lieferung mit Gildenfracht und Empfänger-ID).
- `DEFEAT_ONE` mit „spezifisch vor allgemein“.
- Örtliche Anliegen im Board-Generator (§10.3).
- Tatschlüssel im Tatenbuch, nur Aufzeichnung.
- Partyregel I11.
- Die alten Liefer- und Eskortprofile bleiben ruhend und werden später nach Beobachtung bewusst stillgelegt oder entfernt (Nutzerentscheidung).

### Phase 3 · Zeit, Wahrheit, Gewaltfreiheit (E)

- `GUARD` mit Zugkontext, gekoppelt an B-Gefahrenfenster.
- `LEARN` für Ermittlung, mit Narrationsprobe.
- Gewaltfreie Lösung nach N6.
- Persönliche Vorhaben nach N5.
- Expeditionen mit E.

## 16. Abhängigkeiten zu B, C, E (und H, F)

| Forschung | D braucht von dort | D liefert dorthin |
|---|---|---|
| **B** Weltleben/PULSE | Bedrohungen für Schutz und Eskorte; Wiederkehr von Personen und Orten; Fronten/Uhren für echte Fristen; Sifting | Anker und örtliche Anliegen als belegte Anlässe; Tatschlüssel als Siftingsubstrat |
| **C** NPC-Tiefe | Entscheidungen von Gefundenen und Schützlingen; Erinnerung des Auftraggebers; persönliche Anliegen von Händlern und Lehrern (Stufe 2) | `FIND`/`BRING` als Ergebnisleser ohne NPC-Zwang; Kontakte als Belohnung |
| **E** Progression/Wirtschaft | Lohn, XP und Teilstufen je Familie und Rang; Gegenstandsränge; Rolle des Tatenbuchs; D+-Familien | Anforderungsliste §12; qualitative F/E-Unterschiede; Tatschlüssel |
| **H** / Ideenregister | Kennungen QUEST-01/02/03/05/06/09/10, PROG-08, WELT-05–07, KAMPF-07, ENT-02/06/20/24/31/56 | [Beleg 06](AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR/06_REGISTERVORSCHLAG.md): Belege, Empfehlungen und ein neuer Eintrag (persönliche Vorhaben) zur Übernahme durch die Registerpflege |
| **F** Performance | Messung der Board- und Extractorgrößen in User21 | Tokenbudget §14 |

## 17. Offene Nutzerentscheidungen

| ID | Frage | Empfehlung |
|---|---|---|
| **N1** | Boardzusammensetzung: weiterhin 4+1/5 oder ein variabler Platz für neue Familien (z. B. 3 Jagden + 1 Räumung + 1 variabel)? | variabler Platz; fällt er aus, wird er eine Jagd |
| **N2** | Anker bei der Veröffentlichung: Darf die Engine für einen Vertrag Personen und Gegenstände an gemeldeten Orten anlegen? | ja, nicht für Monster; Kanon §6 ausdrücklich ergänzen |
| **N3** | Teilerfolg: eine vordefinierte Teilstufe, ausgezahlt bei Aufgabe an der Theke? | ja; Anteil nach E |
| **N4** | Bericht: Ist bei Erkundungsverträgen die Abgabe zugleich der Bericht, ohne weiteres Schriftstück? | ja |
| N5 | Persönliche Vorhaben (Stufe 3): einführen? Mit XP oder nur Tatenbuch? | später, ohne XP, nur Tatenbuch |
| N6 | Gewaltfreie Lösung: Dürfen engine-gebuchte Flucht oder Kapitulation bestimmte Verträge erfüllen (Abweichung von .214)? | prüfen in Phase 3; nur für ausgewiesene Vertragsarten |
| N7 | Überlappung: Alpha und Rudel parallel nach „spezifisch vor allgemein“; nichtexklusive Ziele mehrfach bezahlt, Tat einmal? | ja |
| N8 | Lieferung und Eskorte: Rückkehr als `HANDOVER`/`BRING` in Phase 2; Folgen bei verkaufter oder geöffneter Fracht ohne Pfand? | ja; kein Pfand |
| N9 | Tatenbuch: Vertragstaten aufzeichnen; ob sie die Klassenqualität beeinflussen, entscheidet E | Aufzeichnen in Phase 2 |
| N10 | Folgeaufträge aus örtlichen Anliegen: Quellen nur „der Gilde belegt bekannt“, höchstens 1 je Board? | ja |
| N11 | Belohnungen jenseits von Geld (Gegenstände, Kontakte, Lehrer) | mit E abstimmen |
| N12 | Folgen eines Fehlschlags: keine Rang- oder Geldstrafe, nur Weltfolgen? | ja |

## 18. Abnahmematrix

Rot = muss abgelehnt werden oder darf nichts buchen; Grün = muss gelingen. Phase in Klammern.

| ID | Prüfung | Rot | Grün | Art |
|---|---|---|---|---|
| A1 (1) | Erfolg nur aus Zustand | `quest.ready`, Notiz oder Prosa ohne Weltlage | Baustein erfüllt durch Ankunft, Begegnung oder Besitz | Einheit, Replay |
| A2 (1) | Bindung bei der Veröffentlichung | Ziel ohne ID oder mit unbekannter ID; generierter Empfänger ohne Anker | Anker angelegt, Ziel fix | Board-Parsing |
| A3 (1) | Unveränderlichkeit | `quest.detail` ändert Ziel oder Frist | Notiz bleibt Erzählung | Firewall |
| A4 (1) | Überlappung | zweiter aktiver Vertrag mit gleichem exklusiven Schlüssel | zwei `REACH` desselben Orts | Annahme |
| A5 (1) | Doppelgutschrift | Abschluss zweimal; Tat-XP zweimal | Abschluss einmal, beide Auftraggeber zahlen bei nichtexklusiv | Einheit |
| A6 (1) | Identität | gleichnamiger Gegenstand zählt | Anker-ID zählt | Einheit |
| A7 (1) | Besitz und Übergabe | stille Übernahme ohne Abgabe | angekündigte Übernahme bei der Abgabe; Behalten möglich | Befehl |
| A8 (1) | NPC-Autonomie | Erzähler lässt die Gefundene mitkommen, ohne gebuchte Mitreise | Mitreise über Party oder `with` | Weltanwendung |
| A9 (1) | Teilstufe | erzählte Teilvergütung | vordefinierte Teilstufe nur bei Aufgabe an der Theke | Befehl |
| A10 (1) | Unmöglichkeit | Abschluss nach Tod oder Vernichtung | `failed`, erreichte Teilstufe einlösbar | Einheit |
| A11 (1) | Revision | Einrastung bleibt nach Swipe, Regenerate oder Edit | verworfen, Neufalten identisch | Replay, Mock |
| A12 (1) | Neue Kampagne | – | Start, Board, Annahme, Erfüllung, Abgabe, Speichern, Laden, Fortsetzen | Mock-Kampagne |
| A13 (1) | Kosten | zusätzlicher Modellaufruf; zweiter Vollaufruf bei variablem Platz | Promptzuwachs im Budget §14 | Messung |
| A14 (1) | Keine Reise oder Pflicht | Annahme oder Anker bewegen Alaric; Stufe 3 aus NPC-Bitte | – | Agency-Guard |
| A15 (2) | Spezifisch vor allgemein | Alpha zählt doppelt; Abbruch verteilt neu | wie S9 | Einheit |
| A16 (2) | Partyanteile | Schützling oder Auftraggeber erhält Anteil | nur belegte Mitwirkende | Einheit |
| A17 (2) | Lieferung | Quittung aus Extractor-`object.move`; Empfänger per Name | Quittung aus eigenem GIVE an Empfänger-ID | Replay |
| A18 (3) | Frist | späte Rückkehr gutgeschrieben | Überschreitung im Zug mit Anwesenheit | Einheit (S7) |
| A19 (3) | Ermittlung | Gerücht oder Claim erfüllt | Wissen der verankerten Tatsache | Einheit (S3) |

Bestehende Mechanikregressionen bleiben erhalten: Jagdzählung, Räumung, Lieferquittung, Partyteilung, Doppelzahlungsschutz.

## 19. Grenzen dieser Untersuchung

- Der Prototyp ist **kein Produktcode**. Er nutzt vorhandene Enginefunktionen und eine Testfixture, aber keinen echten Board-, Erzähler- oder Extractoraufruf.
- Ob Generator und Erzähler Anker zuverlässig verwenden, ist unbewiesen. Das ist die größte Unsicherheit und braucht eine gezielte natürliche Probe nach der Implementierung.
- Tokenzahlen sind Zeichenschätzungen, keine Providermessung.
- Historische Aussagen sind teils aus Agentensichtung übernommen. Die Prüfstände stehen in den Belegen.
- Die schriftliche Begründung der Eskortaussetzung zu .75 wurde nicht gefunden.
- User21 und Forschung B konnten nicht berücksichtigt werden. Die H-Konsolidierung ist nur über ihre Kennungen eingearbeitet; das Register selbst wurde nicht verändert (Vorschlag in Beleg 06).
- Konkrete Balance (Lohn, XP, Teilstufen) ist bewusst offen und gehört zu E.
