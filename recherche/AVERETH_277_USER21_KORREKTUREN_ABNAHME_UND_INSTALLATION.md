# Avereth .277 – User21-Korrekturen und UI-Konsolidierung: technische Abnahme und Installation

**30.11.2026.** Build `4.3.0-c.6.6.277` auf `experiment/211-openrouter-helper-single-runner`. Ausgangsstand ist .276 (`d2a4ba58`, Branch-Kopf `572fc297`).

**Stände.**
- **Produkt .277:** `cd5a9536`.
- **Branch-Kopf:** `27bd6846`. Er und `0227c5f0` ergänzen nur Prüfwerkzeuge; das Produkt ist identisch mit `cd5a9536`.
- **Auftrag:** „.277 – User21-Korrekturen und UI-Konsolidierung“ (K1–K3) mit der Ergänzung K4 (User21-Fortsetzung, R2-05–R2-08).
- **Grundlagen:** [User21-Erstreview](../testrun_10b/user-20261130-143042-276/REVIEW.md) · [Gegenreview R2-01–R2-04](../testrun_10b/user-20261130-143042-276/CODEX_GEGENREVIEW.md) · [Patchentscheidung .277](../testrun_10b/user-20261130-143042-276/PATCHENTSCHEIDUNG_277.md) · [GPT-Abschlussreview R2-05–R2-08](../testrun_10b/user-20261130-143042-276/fortsetzung_2/REVIEW_2.md) · [Claude-Gegenreview R2-05–R2-08](../testrun_10b/user-20261130-143042-276/fortsetzung_2/CODEX_GEGENREVIEW.md)
- **Diffs:** [Produkt](abnahme_277/diff_276_277_produkt.diff) · [Tests und Prüfwerkzeuge](abnahme_277/diff_276_277_tests_werkzeuge.diff)

**Rahmen.**
- Keine Providerrequests. Alle Prüfungen liefen offline mit Mockprovider in isolierten SillyTavern-1.19.1-Sandboxen.
- Das persönliche ST-Profil, persönliche Kampagnen, Presets, Karten und Hintergründe sind unberührt.
- Keine neuen Remote-Branches, keine Force-Pushes, keine Produktmerges.

**Diese technische Abnahme ist keine persönliche Spielfreigabe.** Der unabhängige GPT-Diffreview folgt.

## 0. Ergebnis in Kürze

**Technisch abgenommen.** Alle beauftragten Korrekturen K1–K4 sind umgesetzt. Jede neue Prüfung schlägt auf .276 an ihrer Verhaltenszusicherung fehl und besteht auf .277 (§3).

| Prüfung | Ergebnis |
|---|---|
| Node-Suite auf `0227c5f0` (Produkt und Tests wie Branch-Kopf `27bd6846`) | 3871/3871 (§4.1) |
| Gezielte Host-Smokes (14 Modi) und Revisions-Smoke | alle bestanden; `standard` 393/398 nur mit den fünf bekannten veralteten Prüfungen (§4.2) |
| Neue Mock-Kampagne auf .277 (`campaign277`) | 50/50 (§4.3) |

Die Mock-Kampagne deckt ab: Start, Ortsentdeckung, Gilde, gemischte Party, Dungeonfahrt mit Eintritt, Speichern, Neuladen, Fortsetzung und Revision.

**Zwei Befunde der eigenen Hostabnahme sind vor dem Abschluss behoben (`cd5a9536`):**
- Das alte Charakterpanel blieb in SillyTavern sichtbar (E4).
- Beim Eintreten in den Dungeon gingen die gezählten Begleiter nur mit, wenn der Extractor sie zufällig nannte (K1.4, Ankunft).

**Vom Modell noch nicht natürlich erprobt:** die Extractor-Regeln zu Namen, `bands` und `from` beim Lesen (§6).

## 1. Commits

| Commit | Inhalt |
|---|---|
| `a2a84781` | K1.1 Partyvergütung (R2-01, E2) |
| `806da140` | K1.2 Namenswissen (R2-02) |
| `cd015624` | K1.3 Schleichen mit eigener Party (R2-03) |
| `0410d65e` | K1.4 eine Eintrittsgruppe (R2-04) |
| `e38709d8` | K2 UI-Konsolidierung (E3, E4, ENT-40, UI-01…UI-11) |
| `71bfc411` | K3 organische Ortskenntnis (E1-B) |
| `15d9795e` | K4 R2-05–R2-08 und der Nachtrag „dokumentiertes Lesen“ zu K1.2 |
| `8a64868e` | Test: R2-05 an den Original-Eröffnungen M57/M71/M65 |
| `f3c346aa` | Build 4.3.0-c.6.6.277: Version und Vertragsrevision |
| `cd5a9536` | Befunde der Hostabnahme: E4-Selektor in SillyTavern, Begleiter beim Eintreten (**Produkt .277**) |
| `0227c5f0` | Prüfwerkzeuge .277: `campaign277`, Anpassungen von `growth274`, `fix276`, `trade_hud` |
| `27bd6846` | Prüfwerkzeug `host_contract`: Der Text des ausgeblendeten Altpanels wird nicht als sichtbar erwartet, E4 (**Branch-Kopf**) |

**Versionen.**

| Stelle | Wert |
|---|---|
| Manifest, `package.json`, `ENGINE_VERSION` | `4.3.0-c.6.6.277` |
| `NARRATOR_CONTRACT_REVISION` und Revisionszeile des Narratorvertrags | `4.3.0-c.6.6.277` |
| Extractor | `extract-5.27` |
| Delta-Vokabular | `delta-1.16` |

## 2. Korrekturen je Befund

### K1 – Engine

| Befund | Korrektur | Belege |
|---|---|---|
| **R2-01** Doran ohne Lohnanteil (E2) | `feeAgreement`: Ein Sonderanspruch ist nur eine angenommene Abrede für diesen Auftrag mit eigener Vergütung (Hälfte, feste Gebühr, Rate). Erfassung, Vestierung und Abrechnung teilen dieselbe Einordnung. Eine Abrede ohne eigene Bezahlung erhält den gewöhnlichen gleichen Anteil, auch bei einem vor .277 gebuchten Arbeitslog. Reine Sachbeute behält den Geldanteil. Arbeits- und Standardeinträge sind entdoppelt. Keine Save-Reparatur. | `r277_party_share` 5/5: User21-Präfix 5 × 10 cp, Sondergebühren, Sachbeute, Abwesenheit, Tod, Austritt |
| **R2-02** Namenswissen | Rufname, Nachname und voller Name getrennt (`f.pc.surname`). Gelernt wird nur genau der Name, und nur aus einer Quelle im Zug: eigene Worte; jemand Anwesendes, der ihn kennt (gesagt, mitgehört, in eigener Rede wiederholt); ein eigenes Dokument, das die Antwort nennt. Anwesenheit und Partybeitritt sind keine Quelle, also kein selbstbestätigendes Leak. „Call me Red“ gibt den Nachnamen, „I'm red“ nichts. Karten: „knows him only as "Red"“. `memoryText` verwendet den bekannten Namen. Extractor-Regel und Narratorvertrag sagen dasselbe. | `r277_names` 6/6 (M14 Doran „Red“, M24 kein Leak, Weitergabe, voller Name, Selbstvorstellung, Lesen der Gildenplakette) |
| **R2-03** Schleichen gegen Sera | Die eigene anwesende Party gehört nicht zu den Gegenbeobachtern; ihre Awareness bleibt. Sind nur Begleiter da, gilt die Probe automatisch und ohne Würfel. Die Verbraucher von `scene.concealed` (Karte, Erinnerung, Erstsicht, Name) behandeln die Party als sehend. | `r277_stealth_party` 3/3 (M36: Queen statt Sera, d100 81 bei 50 %) |
| **R2-04** eine Eintrittsgruppe | `entryGroup`/`entryCompany` für Torkarte, Torblick, OPEN/FULL, Gebührenangebot, Reiseoptionen, Eintrittsprüfungen und, seit `cd5a9536`, die Ankunft: Wer gezählt wird, geht mit hinein, außer bei „allein“. | `r277_gate_group` 5/5 (M22 „His party: 5 (Alaric + 4)“, Fremdbelegung 1/2, Warten, Tod, Schutzbefohlene, Gebühr, Eintritt ohne `with`) |

### K2 – UI (E3, E4, ENT-40, User21 UI-Punkte)

- **Wege & Ziele:**
  - Ortsart aus der Welt (Stadt, Hauptstadt, Herrschersitz, Dorf).
  - Dungeonziel kompakt („Dungeon · Rang F–E“), die Beschreibung als „Details“.
  - „nur durch Bericht bekannt“ bleibt.
- **Charakterreiter:** Werte, Kampfwerte, Skills einzeln aufklappbar, Passive und Effekte.
  - Die Verteilfläche ist entfernt (ENT-40).
  - Freie Punkte, ihr Hinweis und `#assign` bleiben.
- **Kampfabschluss:** nur Alarics eigener Fortschritt und Levelaufstieg. Der Fortschritt der Begleiter bleibt gebucht und ist im Partybereich sichtbar.
- **Dungeonkarte:**
  - deckende Kästen;
  - Wege enden am Rand;
  - höchstens zwei Zeilen („Teil n“).
- **Entwürfe:** ✎ steht für Entwürfe, die nur ins Eingabefeld schreiben; „…“ für Auswahl oder Rückfrage. Dazu eine Legende.
- **Party-Checkboxen:** nebeneinander, mit Umbruch.
- **E3:** Ein gestarteter erzählter Zug schließt den offenen Reiter. Systemaktionen, ausstehende zweite Schritte und abgelehnte Sendungen lassen ihn offen.
- **E4:** Das alte Charakterpanel und die Partyzeile der Antworten sind standardmäßig ausgeblendet, auch in gespeicherten Antworten. Die Einstellung „Altes Charakter- und Party-HUD in den Antworten zeigen“ blendet sie wieder ein. Weltpanel, Kampfpanels und Systemzeilen bleiben.
- **Tests:** `r277_ui` 5/5.
  - User21 M37: Der Bosskampf wird erneut gespielt. Eine LEVEL-UP-Zeile statt fünf; Begleiter L4 mit verteilten Punkten.
  - Außerdem: Ortsarten, Reiter, Kartengeometrie, Stil.

### K3 – organische Ortskenntnis (E1-B)

**Startwissen:** Eine neue Kampagne kennt
- seinen Standort,
- die Startstadt mit ihrer Gildenhalle,
- das Reich.

Alle anderen Orte existieren in der Welt, sind ihm aber unbekannt.

**Wie ein Ort bekannt wird:** nur über Ereignisse, deshalb revisionssicher:
- ein Bericht der Geschichte (`place.reported`),
- das Gildenbrett (Orte seiner Aufträge),
- seine Ankunft.

**Auflösung nach Namen:**
- Der Ortsresolver führt einen genannten, noch unbekannten Ort zu dessen Weltidentität, nie zu einem zweiten Ort gleichen Namens.
- Freitext darf zu einem genannten Ort aufbrechen.
- `#go` und „Wege & Ziele“ bieten nur Bekanntes an.

**Was die Modelle sehen:**
- Der Ortskatalog der Modelle nennt nur bekannte Orte und die Ziele des Zuges.
- Der Narratorvertrag sagt, dass Alaric von der Erde kommt.

**Geltung:** Ältere Kampagnen behalten die Ortskenntnis, die sie bei ihrem Start hatten.

**Tests:** `r277_places` 5/5.

### K4 – User21-Fortsetzung (R2-05–R2-08)

Einzelheiten, Originalbelege und Rot/Grün im [Claude-Gegenreview](../testrun_10b/user-20261130-143042-276/fortsetzung_2/CODEX_GEGENREVIEW.md).

- **R2-05:** First Strike ist für beide Seiten abgeschafft (Nutzerentscheidung).
  - Ein offener Angriff folgt der regulären Initiative und wird mit den Bändern seines Zuges ausgeführt.
  - Die gewählte Haupt- und Nebenaktion wird auf den eigenen Zug übertragen.
  - Ein beim Erklären unmöglicher Angriff bucht nichts.
  - Echter Hinterhalt unverändert.
- **R2-06:** `creature.new` kann je Individuum ein eigenes Band melden (`bands`, delta-1.16). Eine Gruppe darf damit über mehrere Bänder verteilt stehen.
  - Keine Gruppierung nach Art oder Population.
  - Im Kampf-HUD ist ein sichtbarer, angreifbarer Nichtkämpfer als Ziel wählbar.
- **R2-07:** Personenkarte und `#npc` zeigen bezeugte Vertragsabgaben neben den gemeinsamen Erinnerungen.
- **R2-08:** Ein redundantes `within` beim lokalen Szenenfokus wird kanonisiert. Ein fremder Ort bleibt gesperrt, jetzt als `CANNOT GO`.
- **Nachtrag K1.2:** Die volle Replayprüfung fand b19-warrior#354: Der Clerk liest den Namen von der Gildenplakette. Das „dokumentierte Lesen“ gilt wieder als Quelle, wenn die Antwort ein eigenes Dokument nennt.

### Befunde der Hostabnahme, vor dem Abschluss behoben (`cd5a9536`)

1. **E4 in SillyTavern.**
   - **Befund:** ST stellt den Zeilenumbruch zwischen Charakter- und Weltpanel als `<br>` dar (Smoke-Beleg: Knoten `BR`, `#text`). Der Nachbar-Selektor `+` traf deshalb nie, das Panel blieb sichtbar.
   - **Korrektur:** Jetzt der spätere Geschwister-Selektor `~`; nur das Charakterpanel hat noch ein Nicht-Kampf-Panel nach sich.
   - **Belege:** `r277_ui` E4; `campaign277_legacyHudHidden`; `trade_hud` zeigt das Panel über die Einstellung wieder.
2. **K1.4, Ankunft.**
   - **Befund:** Beim Gang zum Tor folgten die Begleiter. Beim Eintreten wurde nur Alaric bewegt, außer der Extractor nannte sie in `with`. Bei User21 M24 war das zufällig so.
   - **Korrektur:** Ein Schritt in den Dungeon und innerhalb des Dungeons nimmt die gezählte `entryCompany` mit, außer bei „allein“.
   - **Rot/Grün:** User21 M23/M24 mit der archivierten Extraktion ohne `with` – vorher keine Begleiter im ersten Teil, jetzt alle vier. „Allein“: Sie warten am Tor.

## 3. Rot/Grün

**Node.** Jede neue Testdatei lief auf .276 (`d2a4ba58`, mit den Fixtures) und auf dem Endstand:

| Testdatei | .276 | .277 |
|---|---|---|
| `tests/v4/r277_party_share` | rot | 5/5 |
| `tests/v4/r277_names` | rot | 6/6 |
| `tests/v4/r277_stealth_party` | rot | 3/3 |
| `tests/v4/r277_gate_group` | rot | 5/5 |
| `tests/ui/r277_ui` | 0/5 | 5/5 |
| `tests/v4/r277_places` | 0/5 | 5/5 |
| `tests/v4/r277_first_strike` | 1/3 | 3/3 |
| `tests/v4/r277_groups` | 1/4 | 4/4 |
| `tests/ui/r277_moments` | rot | 2/2 |
| `tests/v4/r277_local_go` | 0/2 | 2/2 |

**Grün auf .276 sind nur Beleg- und Schutztests:**
- `r277_first_strike`: der echte Hinterhalt M65.
- `r277_groups`: der Archivbeleg der getrennten Ghule.

**Am Import gescheitert („rot“):** Fünf Dateien brechen auf .276 schon am Import neuer Funktionen ab. Ihr Verhaltens-Rot ist zusätzlich mit Offline-Proben auf .276 belegt:
- **R2-01:** 4 von 5 Prüfungen rot.
- **R2-02:** .276 lehnt „Red“ ab und nimmt das Leak „Alaric“ an.
- **R2-03:** Gegenseite war Sera.
- **R2-04:** Karte „His party: 1“, OPEN bei voller Gruppe, Gebühr angeboten.
- **R2-07:** Karte nur mit der ersten Begegnung.

**Zwischenstand `71bfc411` (vor K4):** R2-05–R2-08 und das Lesen lagen dort ebenfalls rot ([Gegenreview §7](../testrun_10b/user-20261130-143042-276/fortsetzung_2/CODEX_GEGENREVIEW.md#7-rotgrün)).

**Host.** Auf dem Stand vor `cd5a9536` schlugen in `campaign277` zwei Prüfungen fehl:
- `legacyHudHidden` (E4);
- `enteredWithParty` (Ankunft K1.4).

Auf dem Endstand sind beide grün.

## 4. Durchgeführte Prüfungen

### 4.1 Node

| Prüfung | Ergebnis |
|---|---|
| `npm test` auf dem festen Checkout `0227c5f0` (Produkt `cd5a9536`; `27bd6846` ändert nur ein Hostwerkzeug) | **3871/3871**; nach K3 3856, nach K4 3870 |
| Neue Tests .277 | `r277_*`: 10 Dateien, 40 Tests; dazu die Liste im Replay-Test und c.6.6.7 A2 |
| Vollständige Replayprüfung (`npm run replay:check`, 2235 Fälle, als Diagnose) | 1443 abweichend, alle mit exaktem Fingerprint begründet, **0 offen** |

**Zur Replayprüfung.** Die neue Liste `tests/replay/accepted_r277.json` enthält 106 Datensätze:

| Gruppe | Anzahl |
|---|---:|
| R2-05: Eröffnung im eigenen Zug, nur die Reihenfolge ändert sich | 74 |
| R2-05: Antworten, deren zugesagter NPC-Angriff auf seinen Zug wartet | 6 |
| R2-05: nur der Korrekturtext ohne „First Strike“ | 20 |
| R2-06: nur das neue Nullfeld `"bands": null` im Echo eines abgelehnten `creature.new` | 6 |

In allen 74 Spielerzügen bleiben gewählte Aktion, Legalität und Kampfende gleich.

Nach der Regel „Spielstände vor der Beta“ (Kanon §0) ist die Korpusprüfung keine Abnahmebedingung. Sie fand aber den K1.2-Nachtrag.

**First-Strike-Tests auf die neue Regel umgeschrieben.** Begründung jeweils am Test.
- **Mit langsamerem und schnellerem Alaric:** c667, patch4, patch9a, user10_phase208, fix160, action_input, hotfix_scroll, patch71.
- **User10 .207:**
  - Die Wespen töten Alaric vor seinem Zug: 47 statt 49 Events; es fehlen die MP-Buchung und der Karriereeintrag des Zaubers.
  - Kampagnenende unverändert.
- **User04:** Der tödliche Unterschied der Startwerte bleibt.

### 4.2 Host (SillyTavern 1.19.1, isolierte Sandboxen, Mockprovider)

Auf dem festen Checkout `0227c5f0` (Produkt `cd5a9536`); `standard` und `host_contract` zusätzlich auf `27bd6846`:

| Modus | Ergebnis | Bemerkung |
|---|---|---|
| campaign277 (neu) | 50/50 | §4.3 |
| campaign276 | 36/36 |  |
| hub272 | 48/48 |  |
| travel271 | 53/53 |  |
| trade_hud | 44/44 | liest die Skill-Details des alten Panels über die E4-Einstellung (2 neue Prüfungen) |
| fix276 | 68/68 | Stepper-Prüfung ersetzt: Die Verteilfläche ist entfernt (ENT-40); Wiederholklick-Regel im Unit-Test |
| growth274 | 52/52 | `#assign` statt Verteilfläche |
| party217 | 67/67 |  |
| ops273 | 75/75 |  |
| people275 | 48/48 |  |
| bg272 | 50/50 |  |
| host_contract | 46/46 | auch auf `27bd6846` 46/46 |
| action_hud | 68/68 |  |
| standard | 393/398 | genau die fünf seit .267 veralteten npc169/npc172-Prüfungen (Fassung der Ankunftskarten vor .267, auf jedem Build gleich, wie bei .276 (A)). Erster Lauf auf `0227c5f0` 392/398: zusätzlich `hostContract_displayTextRendered`. Ihre Stichprobe erwartete Wörter des nach E4 ausgeblendeten Altpanels als sichtbar; Werkzeug in `27bd6846` angepasst, danach 393/398 |
| Revisions-Smoke (eigene Instanz) | 313/313 | erster Lauf parallel zu `standard` 311/313: `extractRaceReloadReadback` und `extractRaceReloadSavedLineageAndWorld`, die zeitkritischen Prüfungen nach einem absichtlich angehaltenen Speichern; Wiederholung auf anderer Sandbox vollständig, wie bei .276 (T) |

**Zwischenläufe auf dem Arbeitsstand vor `cd5a9536`:**

| Modus | Ergebnis |
|---|---|
| growth274 | 52/52 |
| fix276 | 68/68 |
| party217 | 67/67 |
| ops273 | 75/75 |
| people275 | 48/48 |
| host_contract | 46/46 |
| bg272 | 50/50 |

### 4.3 Neue Mock-Kampagne auf .277 (`campaign277`)

Eine auf .277 neu begonnene Kampagne (Begrüßung, Mage, Fähigkeiten), Mockantworten, 50/50 Prüfungen:

1. **Start:** Zug 2 am Wegrand vor Alderwatch.
   - Bekannt sind nur Wegrand, Alderwatch, Gildenhalle und das Reich Valedorn; die Old Crown Catacombs sind „unknown“.
   - „Wege & Ziele“ bietet nur Gildenhalle und Stadt.
2. **Ein erzählter Zug.**
   - Der vorher geöffnete Reiter „Aufträge“ ist danach geschlossen (E3).
   - Das alte Charakterpanel der Antwort ist ausgeblendet, das Weltpanel sichtbar (E4).
3. **Ortsentdeckung:** Ein Fuhrmann nennt die Katakomben (`place.reported`).
   - Sie sind „reported“ ohne zweiten Ort.
   - „Wege & Ziele“ bietet „Zum Tor: Old Crown Catacombs · Dungeon · Rang F–E · nur durch Bericht bekannt“.
4. **Gilde:** Weg zur Gildenhalle mit dem Schreiber. Registrierung mit Gebühr (Novice). Brett gelesen, Vertrag „Clear Old Crown Catacombs“ angenommen.
5. **Gemischte Party:**
   - **Hild:** per Einladung im Party-Reiter, Entscheidung des NPC über den Mock „accept“. Standardmitglied ohne eigene Bezahlung.
   - **Brann:** bietet „I will fight with you for ten copper.“ für den Vertrag an, Alaric nimmt an. Abrede mit 10 cp, an den Vertrag gebunden.
6. **Dungeonfahrt:**
   - Über „Zum Tor“ zu den Katakomben. Beide folgen ohne Nennung durch den Extractor.
   - Torkarte: „Status: OPEN · Inside: 0/6 · His party: 3 (Alaric + 2)“.
   - „Eintreten“ wählbar. Nach dem Eintreten stehen alle drei im ersten Teil, dazu die Gegner des Abschnitts.
7. **Neuladen und Fortsetzung:**
   - Gespeichert, Seite neu geladen: Fold, Statusleiste, Projektion und Karten gleich.
   - Ein weiterer Zug im Gang, beide weiter im Folgemodus.
8. **Revision:**
   - Die letzte Antwort geswipt: neue Fassung mit Modellaufruf, Swipe 2 von 2.
   - Zurück: Zustand gleich.
   - Erneut gespeichert und geladen: gleich.

## 5. Geänderte und neue Tests (Übersicht)

**Neu:**
- `tests/v4/r277_party_share`, `r277_names`, `r277_stealth_party`, `r277_gate_group`, `r277_places`, `r277_first_strike`, `r277_groups`, `r277_local_go`
- `tests/ui/r277_ui`, `r277_moments`
- Fixtures `tests/v4/fixtures/user21_276.jsonl.gz` (M0–M48) und `user21_276_full.jsonl.gz` (M0–M78). Der rekonstruierte Chat stimmt mit der archivierten SHA-256 überein; die Metadatenzeile ist geleert.
- Replay-Liste `tests/replay/accepted_r277.json`.

**Angepasst, jeweils mit Begründung am Test:**

| Bereich | Tests |
|---|---|
| R2-05 | c667, patch4, patch9a, user10_phase208, fix160, action_input, hotfix_scroll, patch71, replay |
| K1.2 | fixes_4_1_5, report |
| K2 | e10_people, e8_growth, hud |
| R2-06 (delta-1.16) | fix183_e3_v1, fix144_finance |

**Prüfwerkzeuge:** `campaign277` neu; `growth274`, `fix276`, `trade_hud` und `host_contract` an K2/E4 angepasst.

Kein Test wurde abgeschwächt oder ohne sachlichen Grund umgestellt.

## 6. Beobachtungspunkte für User22 und Grenzen

1. **Extractor-Regeln, nicht natürlich erprobt.** Offline sind sie mit gezielten Antworten belegt, nicht mit einem Modell:
   - Namen nach Quelle, „knows him only as …“;
   - `bands` für eine verteilte Gruppe;
   - `from` beim Lesen eines Dokuments.
2. **Ohne First Strike** trägt ein langsamer F-Rang gegen viele schnellere Gegner den vollen ersten Umlauf (User10 .207). Spielgefühl und Balance beobachten. Balance ist nicht beauftragt; Forschung E simuliert bereits ohne First Strike.
3. **Organische Ortskenntnis im natürlichen Spiel:** Nennt die Erzählung Orte so, dass der Extractor sie meldet? Findet der Spieler über Gespräch, Brett und Erkundung genug Ziele? Keine Pflichtsuche ist beabsichtigt.
4. **R2-07** zeigt nur bezeugte Vertragsabgaben. Annahmen, Beziehung und Salienz bleiben Forschung C (NPC-13/14).
5. **Die Mock-Kampagne prüft Abläufe, nicht Modellverhalten.** Nicht geprüft sind die Wirkung mit echtem Modell, auf Touchgeräten und bei sehr langen Chats.

## 7. Installation für eine neue persönliche Kampagne auf .277

Gegenüber .276 werden **zwei Dinge ersetzt**: der Extensionordner und die Description der Avereth-Karte. Alles andere bleibt.

1. **Sicherung.**
   - Den Ordner `avereth-engine` der bisherigen Installation kopieren.
   - Die Kampagnenchats in SillyTavern exportieren.
   - Die **Description** der Avereth-Charakterkarte sichern.
2. **SillyTavern 1.19.1.** Unverändert, wie für .276; 1.19.0 gleichwertig.
3. **Extensionordner vollständig ersetzen.**
   - Den Ordner `avereth-engine` durch `avereth-engine/` aus `experiment/211-openrouter-helper-single-runner`, Stand [27bd6846](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/27bd6846c8f2d901b9a35c1a7540af19e992fba7), ersetzen. Das Produkt ist identisch mit `cd5a9536`.
   - Nicht darüberkopieren, damit keine alten Dateien bleiben.
4. **Charakterkarte, Feld Description.**
   - Durch `avereth-engine/content/narrator/Avereth_Narrator_Contract_v4.txt` ersetzen. Die Revisionszeile lautet `Contract revision: 4.3.0-c.6.6.277`.
   - Gegenüber .276 kommen zwei Sätze hinzu: welchen Namen Alarics eine Person kennt; Alaric kommt von der Erde und kennt Orte erst, wenn das Spiel sie bekannt gemacht hat.
5. **Nicht ändern:** Preset, Lorebook (World Info „Avereth World Lore v0.14“), Regex, alle übrigen Kartenfelder, Hintergrundbilder.
6. **SillyTavern neu laden.** Die Statuszeile der Erweiterung zeigt `Avereth Engine 4.3.0-c.6.6.277 … narrator contract: current`.
7. **Neue Kampagne.**
   - Die Avereth-Karte öffnen und über das Chatmenü einen **neuen Chat** beginnen; Klasse und Fähigkeiten wie gewohnt.
   - Eine .276-Kampagne wird auf .277 nicht fortgesetzt (Kanon §0 „Spielstände vor der Beta“). Das Startwissen nach E1-B gilt nur für neue Kampagnen.
8. **Einstellungen.**
   - Neu ist „Altes Charakter- und Party-HUD in den Antworten zeigen“, standardmäßig aus.
   - Zugkarte und automatische Hintergrundbilder bleiben wie in .276.
9. **Was im Spiel anders ist als in .276:**
   - **Ortskenntnis:** Zu Beginn kennt Alaric nur seinen Standort, die Startstadt mit Gildenhalle und das Reich. Weitere Orte bringen Gespräche, das Gildenbrett und eigene Ankunft. Freitext darf zu einem genannten Ort aufbrechen.
   - **Kein First Strike mehr.** Ein offener Angriff wartet auf Alarics Platz in der Initiative; schnellere Gegner handeln vorher. Hinterhalt wie bisher.
   - **Party:** Begleiter ohne eigene Bezahlung erhalten den gewöhnlichen Anteil. Beim Schleichen würfelt niemand gegen die eigene Party. Begleiter gehen mit in den Dungeon, außer bei „allein“.
   - **Namen:** NPCs kennen nur den Namen, den sie tatsächlich gehört oder gelesen haben, etwa nur „Red“.
   - **Oberfläche:**
     - Charakterreiter schlanker, ohne Verteilfläche; Punkte mit `#assign`.
     - Kampfabschluss nur mit Alarics eigenem Fortschritt.
     - Alte HUD-Panels ausgeblendet.
     - Ein erzählter Zug schließt den offenen Reiter.
     - Im Kampf ist ein sichtbarer Nichtkämpfer als Ziel wählbar.
     - Personenkarten zeigen bezeugte Vertragsabgaben.

**Zurück:** Den gesicherten Extensionordner und die gesicherte Description zurücksetzen, SillyTavern neu laden. Eine auf .277 begonnene Kampagne muss auf .276 nicht funktionieren.

## 8. Empfehlung

**Technisch GO für den unabhängigen GPT-Diffreview.** Nach dessen GO und der ausdrücklichen Freigabe durch den Nutzer: User22 als neue Kampagne auf .277 mit den Beobachtungspunkten aus §6.

- Alle Befunde R2-01–R2-08 und die beauftragten UI-Punkte sind umgesetzt. Jede neue Prüfung ist auf .276 rot und auf .277 grün.
- Die Node-Suite ist vollständig grün. Die gezielten Hostläufe bestehen.
- Eine neu begonnene .277-Kampagne läuft durch alle beauftragten Abschnitte, speichert, lädt, läuft weiter und übersteht eine Revision.
- Neue Spielregeln sind nur die beauftragten:
  - First Strike entfällt;
  - Gruppen über Bänder;
  - organisches Ortswissen;
  - Anteils- und Namensregeln.

Die endgültige Spielfreigabe erteilt der Nutzer.
