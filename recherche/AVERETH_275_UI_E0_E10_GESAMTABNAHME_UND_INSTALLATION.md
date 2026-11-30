# Avereth UI E0–E10 – Gesamtabnahme und Installation (Builds .271–.275, 30.11.2026)

Umgesetzt ist der [UI-Masterplan](AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md) mit den Etappen E0 bis E10 und den Meilensteinen M1 bis M5. Grundlage sind die Nutzerentscheidungen D1–D11 und F1–F12 sowie die GPT-Klarstellungen GPR1–GPR5. E11 gehört nicht zum Auftrag (F10).

**Ergebnis:** Alle Etappen E0–E10 sind umgesetzt. Der Endstand .275 (Produkt d853050e) ist vollständig technisch abgenommen: Node-Suite 3806/3806, beide Replay-Korpora ohne Änderung, alle 32 Host-Modi und der Revisions-Smoke auf SillyTavern 1.19.1 bestanden (bis auf die fünf seit .267 veralteten Prüfungen und zufällige Autosave-Seitenfehler von SillyTavern). Ein adversarialer Review in zwei Runden meldete 35 und 24 Punkte; alle bestätigten sind behoben, jeweils mit einem Test, der vorher rot und danach grün ist (§3). Die Zwischenstände .271–.274 sind gezielt abgenommene technische Rücksetzpunkte (§2).

**Was das nicht ist:** Keiner der Builds .271–.275 ist eine freigegebene Spielversion. Die Abnahme ist technisch: Node-Suite, Replays und Host-Smokes in isolierten SillyTavern-Sandboxen mit Mockprovider. Es gab keinen kostenpflichtigen Providerrequest, keine natürliche Modellserie und keine Installation im persönlichen Profil. Die persönliche Spielfreigabe ist ein eigener Schritt. Bis dahin bleibt .270 die freigegebene Spielversion.

## 1. Meilensteine

| Meilenstein | Build | Etappen | Produktcommit | Bericht |
|---|---|---|---|---|
| – | – | E0: SillyTavern 1.19.1 als Testbasis | [fd3319ad](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/fd3319adc4d53e0373e20542db445af00c2b53b8), [6b9f9bdb](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/6b9f9bdb09ae9b4dc520c3182b1356d89c1f98f4) (Werkzeuge) | [E0](abnahme_271/E0_ST_1191.md) |
| M1 | .271 | E1: Wege & Ziele, R1, R3 mit D9–D11 | [3a4160fc](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/3a4160fc39c015e8ede675ed93db390e8e1462e5) | [M1](abnahme_271/M1_ABNAHME_271.md) · [Diff](abnahme_271/diff_270_271.diff) |
| M2 | .272 | E2–E5: Designsystem, Projektion, Aktionsbereich, Zugkarte, Hintergründe | [19b4e8f5](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/19b4e8f53369b1e724fc8a97add37333da855437) | [M2](abnahme_272/M2_ABNAHME_272.md) · [Diff](abnahme_272/diff_271_272.diff) |
| M3 | .273 | E6–E7: Aufträge, Brett, Rast, Inventar, Ausrüstung, Boden | [462f6d6c](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/462f6d6cbc344257851f504b95bb10c0b20ee72e) | [M3](abnahme_273/M3_ABNAHME_273.md) · [Diff](abnahme_273/diff_272_273.diff) |
| M4 | .274 | E8–E9: Entwicklung, Lernen, Zahlkarte, Umgebung, Dungeonkarte | [5705630a](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/5705630a07a78b876653adf2813ea218782ece57) | [M4](abnahme_274/M4_ABNAHME_274.md) · [Diff](abnahme_274/diff_273_274.diff) |
| M5 | .275 | E10: Personen und Party; Korrekturen aus dem adversarialen Review | [d853050e](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d853050e2a9e570df936bcdc0dec2921d8ea023a), Branch-Kopf [588de253](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/588de2532e54d43280f88366f7afe8065c9933c4) nur Tests (E10: [7348dc67](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/7348dc67db63aceb20c7c5b154bbe92b1c9544b9)) | [M5](abnahme_275/M5_ABNAHME_275.md) · [Diff .274→.275](abnahme_275/diff_274_275.diff) · [Diff der Reviewkorrekturen](abnahme_275/diff_review_fixes.diff) |

Alle Commits liegen auf dem Entwicklungsbranch `experiment/211-openrouter-helper-single-runner`. Manifest, Paket, Engineversion und Revision des Erzählervertrags stimmen in jedem Build überein. Der Endstand .275 behält die Version 4.3.0-c.6.6.275 des E10-Commits; die Reviewkorrekturen sind Teil von .275, nicht ein weiterer Build. Abgenommen ist der Produktcommit [d853050e](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d853050e2a9e570df936bcdc0dec2921d8ea023a); der Branch-Kopf [588de253](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/588de2532e54d43280f88366f7afe8065c9933c4) schärft danach nur zwei Tests, das Produkt ist identisch.

**Spielmechanisch geändert** haben sich nur die beschlossenen Punkte; der [Design-Kanon](../02_DESIGN_KANON.md) ist dafür nachgezogen:
- D9, ab .271: Nach erfolgreichem Ausweichen vor einer Falle geht die Reise weiter. Fallen werden in Wegreihenfolge geprüft. Ein mechanischer Halt beendet die Nachricht (GPR1, GPR2).
- F2, ab .273: Reine Verwaltung läuft als Systemaktion ohne Erzählung, Planner und Extraktion. Das sind Ausrüsten, Ablegen der Ausrüstung, freie Bodenobjekte nehmen, Ablegen sowie gewöhnliche Heilung und Nahrung außerhalb des Kampfes. Attributpunkte waren schon vorher ein Befehl ohne Erzählung. Seit dem Endstand .275 gilt „frei“ genau: kein Händler oder Verkäufer anwesend (außer bei dem, was Alaric selbst abgelegt hat) und kein Gegner in der Nähe; sonst nimmt er es im Freitext.

Alles andere sind Bedienwege zu bestehenden Regeln. Sie buchen dasselbe wie der geplante Befehl; das belegen Gleichheitsproben je Etappe.

## 2. Abnahmeumfang je Stand

Nach der Strategieentscheidung des Auftraggebers sind .271–.274 technische Zwischenstände und Rücksetzpunkte. Vollständig gemeinsam abgenommen ist der Endstand .275.

| Stand | Umfang | Ergebnis |
|---|---|---|
| .271 (M1) | gezielt: Node-Suite, beide Replay-Korpora, Host `travel271`, Standardlauf, `scene221` | bestanden ([M1](abnahme_271/M1_ABNAHME_271.md)) |
| .272 (M2) | vollständig: Node-Suite, beide Replay-Korpora, alle 29 damaligen Host-Modi und Revisions-Smoke | bestanden nach zwei Werkzeugkorrekturen ([M2](abnahme_272/M2_ABNAHME_272.md)) |
| .273 (M3) | gezielt: Node-Suite, beide Replay-Korpora, 20 Host-Modi (13 aus dem begonnenen vollen Lauf, 7 für die berührten Bereiche) | bestanden ([M3](abnahme_273/M3_ABNAHME_273.md)) |
| .274 (M4) | gezielt: Node-Suite, beide Replay-Korpora, 19 Host-Modi (13 aus dem begonnenen vollen Lauf, 6 für die berührten Bereiche) | bestanden ([M4](abnahme_274/M4_ABNAHME_274.md)) |
| .275 (M5, Endstand: Produkt d853050e, Branch-Kopf 588de253 nur Tests) | vollständig: Node-Suite, beide Replay-Korpora, alle 32 Host-Modi und Revisions-Smoke, adversarialer Review mit Korrekturen | bestanden (§4) |

Die Zwischenstände enthalten die im Review gefundenen Fehler noch (§3). Als Rücksetzpunkte bleiben sie unverändert.

## 3. Adversarialer Regressionsreview vor dem Push

**Ablauf.** Vor dem Push von M3–M5 liefen fünf unabhängige Prüfer über die Diffs von M2 bis M5, je eine Dimension: Engine-Autorität, Geheimhaltung, Host-Integration, Projektion und Rückwärtskompatibilität, Qualität der Tests und Werkzeuge. Sie meldeten 35 Befunde, davon 3 doppelt.

**Bestätigung.** Die Befunde gingen an eigene Gegenprüfer mit dem Auftrag, sie zu widerlegen (Autorität, Host-Integration, E10-Test). Projektion, Geheimhaltung, Tests und die restlichen Fälle habe ich selbst mit einer Rot/Grün-Probe am Stand davor bestätigt. Als bestätigt gilt nur, was am Code oder mit einer Probe gezeigt ist.

**Korrektur.** Jede Korrektur in .275 hat einen Test, der auf dem Stand davor rot und danach grün ist:
- Node-Tests: rot mit der einzelnen Produktdatei von 8deac0ba, sonst unverändertem Korrekturstand.
- Hostprüfungen: rot auf 7348dc67, grün auf dem Korrekturstand.
- Testlücken: Mutationsprobe. Der verbesserte Test erkennt einen absichtlich eingebauten Fehler, der alte nicht.

**Danach.** Ein zweiter Review prüfte den Korrektur-Diff selbst auf neue Regressionen ([unten](#review-des-korrektur-diffs)).

| Nr. | Befund | Bestätigt durch | Korrektur in .275 | Nachweis (rot → grün) |
|---|---|---|---|---|
| **Engine-Autorität** | | | | |
| A1 | „Übergeben“ mit der vorgegebenen Menge 1 gab den ganzen Stapel weg; eine leere Menge ebenso | Gegenprüfer | Die Zeile sendet die gewählte Menge, auch 1; eine leere oder ungültige Menge wird in der Zeile abgelehnt | Host `ops273`: `giveStackQtyOne`, `giveEmptyQtyRefused`, `giveStackOne` |
| A2 | Lernen im gemischten Modus: der Planner bestimmte Lehrer, Material, Rang, Tags und Aspekte selbst | Gegenprüfer (zweifach) | `study` und `train` sind host-geführt: der geprüfte Befehl des Hosts läuft, Planner nur für Reihenfolge und Zusatz | Node `e8_growth` (mit `action_input.js` von 8deac0ba rot) |
| A3 | `#take` und „Aufheben“ nahmen Händlerware ohne Objektbezug im Angebot und Dinge neben Gegnern sofort | Gegenprüfer (zweifach) | Kein Sofort-Nehmen, solange ein Händler oder Verkäufer da ist oder Gegner in der Nähe sind; das Anwesende-Pane nennt den Grund, Freitext bleibt (F2) | Node `e7_inventory` (Pane: mit `panes.js`, Handler: ohne die neue Wache rot) |
| A4 | Systemaktionen für einen toten Alaric: `#use` buchte HP auf den Toten | Rot/Grün-Probe | Keine Systemaktion für einen toten SC; typisierte Züge waren schon gesperrt | Node `e7_inventory` (mit `system_actions.js` von 8deac0ba bzw. ohne Handler-Wache rot) |
| A5 | Duplikatregel des gemischten Modus erfasste E7/E8 nicht | Gegenprüfer: **teilweise**. Bestätigt für wiederholtes Lernen (Zeit und Fortschritt doppelt) und dieselbe Antwort; widerlegt für Gegenteil-Antworten | Abgelehnt werden nur Wiederholungen: dasselbe Lernen (genanntes Ziel, Material, Lehrer) und dieselbe Antwort auf dasselbe Angebot. Ein anderes Lernziel bleibt Zusatzhandlung. Gegenteil-Antworten bleiben nach UI-R1 Konflikt des Planners. Feinschliff in K3 | Node `e8_growth` (mit `action_input.js` von 8deac0ba rot) |
| A6 | „Lehrer hier – Bei ihm/ihr lernen“ wurde bei frischer Zusage immer abgelehnt | Gegenprüfer | „Um Unterricht bitten…“ setzt eigene Worte mit dem Lehrer ins Eingabefeld (Katalog §3.7) | Node `e8_growth` (mit `hub.js` von 8deac0ba rot) |
| A7 | Auftragsgebundenes Heilmittel/Nahrung ohne Rückfrage benutzbar | Gegenprüfer: **widerlegt**. Katalog §3.2 sieht für Benutzen keine Bestätigung vor; in .275 ohne Spielwirkung | keine Änderung | – |
| **Geheimhaltung** | | | | |
| G1 | Zugkarte nannte den Raum einer noch unentdeckten Falle („Halt in …“, „Fallenhalt“) | Rot/Grün-Probe | Halt nur dort genannt, wo er steht; vollständig in K1: jeder verwehrte Schritt steht in Karte und Systempanel wie bei gelungenem Wurf | Node `ui1_travel` E4-Geheimhaltung (mit `turn_changes.js` von 8deac0ba rot) |
| G2 | Details zeigten Ablehnungsgründe im Wortlaut (verborgene Merkmale, Wege, Fallenräume) | Rot/Grün-Probe | Nur die Regel der Ablehnung | derselbe Test (Punkte und Details) |
| G3 | E10-Geheimhaltungstest änderte Felder, die niemand liest | Gegenprüfer | Der Test ändert die echten Speicher: Haltungsrelation in beide Richtungen, gehaltene Objekte, Ankerfakten, Erinnerung, Faden | Mutationsprobe: ein Abzeichen aus der Haltung macht den neuen Test rot, der alte bleibt grün |
| G4 | Schleichprobe in den Details als „undefined undefined“ | Rot/Grün-Probe | Wert der Probe | Node `e4_turncard` (mit `turn_changes.js` von 8deac0ba rot) |
| **Host-Integration** | | | | |
| H1 | „Angreifen…“ auf einer Personenkarte markierte ein neues Ziel, der Entwurf griff das alte an | Gegenprüfer | Ein schon gewählter Angriff folgt der Marke; im laufenden Kampf kein „Angreifen…“ (F3) | Host `people275`: `attackMarkFollowsDraft`; Node `e10_people` (mit `people.js` von 8deac0ba rot) |
| H2 | Neuzeichnen von außen setzte eine halb ausgefüllte Bestätigungszeile zurück (Empfänger, Menge, Passiv) | Gegenprüfer | Gewählter Empfänger, Menge und Passiv bleiben | Host `ops273`: `giveRowSurvivesRedraw`, `giveRecipientSurvivesRedraw` |
| H3 | Esc schloss ein Pane und stoppte zugleich die laufende Generierung | Gegenprüfer | Ein Esc, das ein Pane schließt, geht nicht weiter an SillyTavern | Host `hub272`: `escapeDuringTurnKeepsTurn` |
| H4 | Offener Hinweis von „Kampf beginnen“ ließ Systemaktionen erst ins Eingabefeld schreiben und dann scheitern | Gegenprüfer | Abgelehnt mit Grund, bevor etwas geschrieben wird | Host `people275`: `hintStopsSystemAction` |
| H5 | Defekter Fold sperrte nichts (§5.5) | Gegenprüfer | Jede Aktion von Aktionsbereich und Hub gesperrt, mit dem Grund des Hosts | Host `ops273`: `brokenFoldLocked` |
| H6 | Beginnender Kampf (`pending_combat`) schloss keine Tabs; endgültige Antworten im Kampf anklickbar | Gegenprüfer | Wege & Ziele, Aufträge, Handel, Rasten wie im Kampf geschlossen; „Ablehnen…“ und „Später“ nur in Ruhe | Node `e3_hub` (neu; mit `hub.js` von 8deac0ba rot) |
| H7 | Textmodus eines Pane-Entwurfs überschrieb den Standard für Kampf- und Brettentwürfe (F5) | Gegenprüfer | Nur Kampf- und Brettentwürfe setzen den Standard | Host `growth274`: `paneModeKeepsDefault` |
| H8 | Suchfilter von „Wege & Ziele“ überlebte Suchfeld und Chatwechsel; Ziele verschwanden ohne Weg zurück | Gegenprüfer | Der Filter lebt nur mit seinem Suchfeld und endet beim Chatwechsel | Host `travel271`: `searchFilterLivesWithBox` |
| H9 | Zugkarte blieb bei „Weltabgleich läuft“, wenn der Abgleich nach der Antwort endete | Gegenprüfer | Zugkarte und Hintergrund folgen dem Ende oder Fehlschlag des Abgleichs | Host `hub272`: `turnCardFollowsWorld` |
| H10 | Neuzeichnen nahm den Tastaturfokus | Rot/Grün-Probe (Kleinigkeit) | Fokus kehrt auf dasselbe Bedienelement zurück | Host `ops273`: `giveFocusSurvivesRedraw` |
| H11 | Bestätigungszeile überlebte Esc und Schließen und blieb scharf | Rot/Grün-Probe (Kleinigkeit) | Schließen bricht offene zweite Schritte ab | Host `ops273`: `closeCancelsGiveRow` |
| **Projektion** | | | | |
| P1 | Löschen am Chatende faltete nicht neu; alle Flächen zeigten den alten Kopf | Rot/Grün-Probe | Löschen faltet ab der neuen Länge neu | Node `projection` (mit `projection.js` von 8deac0ba rot) |
| P2 | Projektion behielt jeden Checkpoint und jedes Zugmodell (rund 250 MB nach 400 Zügen in der Probe des Prüfers) | Rot/Grün-Probe | Behalten werden Kopf, Zustand vor dem letzten Spielerzug (§5.4) und die angefragten Zugmodelle | Node `projection` (rot) |
| P3 | = H5 | | | |
| **Tests und Werkzeuge** | | | | |
| T1 | E8 „nichts Verborgenes“ sah nie ein verborgenes Merkmal | Mutationsprobe | Stand U20@31 mit unentdeckter Falle; Zusicherung, dass Verborgenes geprüft wird | Mutation (Pane listet Verborgenes) jetzt rot, vorher grün |
| T2 | E5 „verborgene Merkmale entscheiden nichts“ lief nur auf Ständen ohne Verborgenes | Mutationsprobe | wie T1 | Mutation (Fallenbild bei verborgener Falle) jetzt rot, vorher grün |
| T3 | Statusleiste und Tabs ohne Test; die Sperre bei beginnendem Kampf fehlte unbemerkt | Codebefund | Neuer Test `e3_hub`: Statusleiste gegen den Fold, Tabs in Ruhe, im Kampf, bei beginnendem Kampf, in der Erstellung, beim Generieren | siehe H6 |
| T4 | = A1 (kein Stapelfall in Test und Host) | | Stapelfall in `e7_inventory` und `ops273` | siehe A1 |
| T5 | Fehlte ein Bedienelement, verschwanden im Host-Smoke seine Prüfungen, der Lauf blieb OK | Codebefund | Vorbedingungen sind eigene Prüfungen (`dropAskOffered`, `giveOffered`, `giveItemFound`, `giveChoiceItem`, `twoTargets`); `paneHeight` verlangt ein gefundenes Pane | Werkzeug |
| T6 | Eine geheime Tätigkeit stünde auf der Karte | Codebefund: **in v4 nicht erreichbar**. Der v4-Faktenpfad gibt keine Sichtbarkeit weiter, die Karten gibt es nur in v4 | keine Änderung (offener Punkt) | – |
| T7 | `run_c.mjs` steuerte jedes SillyTavern auf seinem Port, auch wenn das eigene nicht startete | Codebefund | Der Lauf bricht ab, bevor etwas gesteuert wird | Werkzeug |
| T8 | E2-Teilprüfung „namenlose Person“ lief nie | Rot/Grün-Probe | Stand mit benannten Personen (`s02_gildenbrett`), Zusicherung | Test |
| T9 | Testnamen versprachen mehr, als geprüft wurde | Codebefund | Fälle ergänzt: `#use` bei 70 HP gedeckelt, `#rest until dawn` bis 06:00 | Test |

Die Zwischenstände .272–.274 enthalten diese Fehler noch. Als technische Rücksetzpunkte bleiben sie unverändert; behoben ist alles im Endstand .275.

### Review des Korrektur-Diffs

Ein zweiter Review prüfte die Korrekturen selbst auf neue Regressionen und Lücken (vier Prüfer: Autorität und Geheimhaltung, Host-Integration, Projektion, Tests). Er meldete 24 Punkte. Die Punkte zu Autorität, Projektion und Tests gingen an eigene Gegenprüfer; die neun Punkte der Host-Integration habe ich am Code und, wo möglich, mit einer Hostprüfung bestätigt und korrigiert, ohne auf ihre Gegenprüfung zu warten. Bestätigte Punkte sind im Endstand behoben, jeweils mit einem Test, der auf der ersten Korrektur (oder davor) rot ist, sofern nicht anders vermerkt:

| Nr. | Befund | Bestätigt durch | Korrektur im Endstand | Nachweis |
|---|---|---|---|---|
| K1 | Zugkarte und Systempanel verrieten den gescheiterten Wurf einer unentdeckten Falle, wenn die Antwort den Fallenraum nicht erreichte („der Weg endete vorzeitig“ nur dann; Panel „walk stopped“). Seit .271 so. | Gegenprüfer | Jeder Schritt, den der unbestätigte Halt verwehrt, steht in Karte und Panel wie bei gelungenem Wurf: ein Schritt am Ziel wartet auf die Ankunft, eine spätere Reise kommt nicht an, sonst „Bedingung nicht eingetreten“. Erst wo er im Fallenraum steht, heißt es „der Weg endete vorzeitig“ | Node `ui1_travel`: Gleichheit von Karte und Panel mit gescheitertem, gelungenem und ohne Wurf für Abgabe, Schritt am Ziel und spätere Reise (rot mit der ersten Korrektur und mit dem alten Panel) |
| K2 | `#take` verweigerte das selbst abgelegte Stück, sobald ein Verkäufer da war (eigene Gildenplakette in der Halle) | Gegenprüfer (Regression der ersten Korrektur) | Was er selbst abgelegt hat (`laid_by_pc`), nimmt er immer sofort | Node `e7_inventory` (rot mit der ersten Korrektur) |
| K3 | Weitere Lernzeit ohne Ziel lehnte im gemischten Modus den ganzen Zug ab; die Lektion ohne genannten Lehrer wiederholt galt nicht als Wiederholung | Gegenprüfer (Regression der ersten Korrektur) | Als Wiederholung gilt eine Lernhandlung, die Ziel, Material oder Lehrer nennt, und nur die gewählten; ein ausgelassenes Feld gilt als das gewählte | Node `e8_growth` (rot mit der ersten Korrektur und mit `d398bba3`) |
| K4 | Ein toter Alaric konnte über „Einladen“ und `#party` einen Gefährten aufnehmen | Gegenprüfer | Keine Partysteuerung, keine Taktik und kein `#party` für einen toten SC | Node `e10_people` und `e7_inventory` (rot ohne die Wache bzw. mit `d398bba3` für die Taktik) |
| K5 | Nach der abgelehnten leeren Menge sprang der Empfänger auf die erste Person; ein älterer Empfänger überstimmte einen neueren „Geben…“-Sprung | Codebefund (Regression der ersten Korrektur) | Die Ablehnung lässt die Zeile, wie er sie eingestellt hat; ein Wechsel des Bereichs beendet zweite Schritte | Host `ops273`: `giveRecipientKeptAfterRefusal`, `tabSwitchCancelsGiveRow` |
| K6 | Die Fold-Sperre hielt auch Slash-Befehle an, etwa `/cut`, um das Gesperrte zu löschen | Codebefund (Regression der ersten Korrektur) | Slash-Befehle gehören SillyTavern und passieren die Sperre | Host `ops273`: `slashPassesFoldLock` |
| K7 | Zweite Schritte blieben nach einem Wechsel des Reiters oder einem vom Kampf geschlossenen Reiter scharf; die Zeilenwahl überlebte einen Chatwechsel | Codebefund | Verlassen des Bereichs und Chatwechsel beenden sie | Host `ops273`: `tabSwitchCancelsGiveRow` |
| K8 | Offener Kampfhinweis: Rast und Party schrieben ihren Befehl noch ins Eingabefeld; „Ja, verteilen“ verlor die Punkte | Codebefund | Rast und Party halten mit demselben Grund an; abgelehntes `#assign` behält die Punkte | Host `people275`: `restHeldByHint` |
| K9 | Zugkarte und Hintergrund blieben bei einem Speicherfehler nach dem Weltabgleich stehen | Codebefund | Neu gezeichnet wird vor dem Speichern | Codebefund (keine Fehlereinspeisung im Host) |
| K10 | Der Fokus der Zahlzeile in der Statusleiste ging bei jedem Neuzeichnen verloren | Codebefund | Fokus kehrt zurück | Codebefund |
| K11 | „Wege & Ziele“ öffnete leer, wenn die Reise aus anderem Grund gesperrt war (toter SC) | Codebefund | Reiter mit dem Grund geschlossen | Node `e3_hub` |
| K12 | Die Projektion behielt die zwei letzten Köpfe statt des Zustands vor dem letzten Spielerzug; jede Zugkarte faltete wieder ab Nachricht 0 | Gegenprüfer (zweifach) | Behalten werden der Zustand vor der letzten Spielernachricht und der Kopf | Node `projection` (rot mit der ersten Korrektur) |
| K13 | Testlücken: Studium im gemischten Modus ungetestet, Details der Zugkarte ungetestet, Stapeltest berührte die Zeile nicht, `turnCardFollowsWorld` bestand ohne Karte, Faden im E10-Test keiner der Person, Host-Korrekturen ohne eigene Prüfung | Gegenprüfer bzw. Codebefund | Tests ergänzt bzw. geschärft: Studium mit vom Planner hinzugefügtem Lehrer; Stealth-Wert und Ablehnungsregel in den Details; Mengenregel `giveAmount` direkt; die Zugkartenprüfung verlangt die Karte „läuft“ während des Abgleichs und danach nicht mehr; im E10-Test Versprechen und Schuld der Person mit jemand anderem, neuer als jede Absprache mit Alaric; der Projektionstest zählt die Faltungen der Zugkarte ab Nachricht 0 (Branch-Kopf 588de253); die Hostprüfungen aus H1–H11 und K5–K8 | rot auf dem jeweiligen Stand davor |

Nicht übernommen:
- Eine zweite Lernsitzung desselben Ziels unter der anderen Art (Studium statt Training) oder unter einem anderen Namen des Ziels wird nicht als Wiederholung erkannt (Gegenprüfer: bestätigt, schon vor dem Review so). Eine Erkennung über die Buchung würde auch gewollte Doppelsitzungen sperren („erst lesen, dann üben“); beide Sitzungen kosten ihre Zeit. Offener Punkt (§9).
- „Angreifen…“ bei beginnendem Kampf (`pending_combat`): Gegenprüfer: beabsichtigt. Ohne laufenden Kampf gibt es noch keine Kampfnachricht; „Kampf beginnen“ ist dann die einzige Kampfsteuerung, die Engine nimmt den Angriff an (§6.9, F3).
- Die zurückgenommene Ablehnung einer anderen Verwendung des übergebenen Gegenstands (Gegenprüfer: kein Fehler; nach UI-R1 entscheidet der Planner mit „conflict“).

## 4. Gesamtabnahme auf .275

Abgenommen ist der Produktcommit [d853050e](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d853050e2a9e570df936bcdc0dec2921d8ea023a); der Branch-Kopf [588de253](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/588de2532e54d43280f88366f7afe8065c9933c4) schärft danach nur zwei Tests.

| Prüfung | Ergebnis |
|---|---|
| Node-Suite | d853050e: 3806/3806 · 588de253: 3806/3806 |
| Historisches Replay (2235 Fälle) | 0 nicht akzeptiert; die 1408 akzeptierten Abweichungen gegenüber dem Baseline-Build .126 unverändert |
| Modernes Replay (298 Fälle) | 0 geändert, kein bekannter Fehlerfall verändert |
| UI-Tests (`tests/ui`, 13 Dateien) | 104/104 |
| Hostabnahme SillyTavern 1.19.1, alle 32 Modi und Revisions-Smoke | bestanden bis auf die fünf veralteten Prüfungen (A) und zufällige Autosave-Seitenfehler (C); zwei Modi nachgelaufen (R, C) |

**Hostabnahme im Einzelnen** (SillyTavern 1.19.1 `82b64a4`, vier isolierte Sandboxen parallel, Mockprovider, Stand d853050e ohne lokale Änderungen; `ui161` läuft in `standard` und `failsoft` mit):

| Modus | Ergebnis | Bemerkung |
|---|---|---|
| user07_board_hud | 125/125 |  |
| user07_world | 78/78 |  |
| standard | 0/0 → 392/398 | voller Lauf: Abbruch (R); Nachlauf: die fünf veralteten Prüfungen (A); Seitenfehler (C) |
| user05_review | 113/113 |  |
| action_context | 91/92 | veraltete Prüfung (A): npc172_arrivalCard |
| user05 | 75/75 |  |
| party217 | 66/66 |  |
| journey208 | 75/75 |  |
| bg272 | 50/50 |  |
| action_saves | 60/60 |  |
| action_hud | 68/68 |  |
| action_finance | 36/36 |  |
| prompt_prefix | 28/28 |  |
| ops273 | 75/75 |  |
| failsoft | 399/404 | die fünf veralteten Prüfungen (A) |
| board_slot | 57/57 |  |
| board_reference | 50/50 |  |
| trade_hud | 42/42 |  |
| growth274 | 51/51 |  |
| scene221 | 33/33 |  |
| travel271 | 53/53 |  |
| hub272 | 48/48 |  |
| action_review | 46/46 |  |
| user07_camp | 32/32 |  |
| people275 | 48/48 |  |
| host_cost | 28/28 |  |
| native_world | 31/31 |  |
| action_host | 32/32 |  |
| extractor261 | 28/28 |  |
| base | 26/26 |  |
| host_contract | 46/46 |  |
| narrator_streaming | 58/59 → 59/59 | voller Lauf: Seitenfehler (C); Nachlauf: bestanden |
| Revisions-Smoke (eigene Instanz) | bestanden | wrenAcceptanceReloadPersonalKnowledge, wrenRestoredAcceptance, wrenacceptFollowStartsFromConfirmedChoice, wrenacceptplanMemory, wrenacceptnarratorMemory, wrenacceptExtractorAuthority |

(A) Die fünf veralteten Prüfungen aus npc169/npc172 (Fassung der Ankunftskarten vor .267) scheitern auf jedem Build gleich, auch auf .270; siehe [E0](abnahme_271/E0_ST_1191.md).

(C) Ein zufälliger Seitenfehler des SillyTavern-Autosaves („Stale origin or records before write“): Der Speicherschutz der Engine weist einen veralteten Schreibvorgang ab, Daten gehen nicht verloren. Bekannt seit E0, auf 1.19.0 und 1.19.1 gleich. Im Endlauf je einmal: in `narrator_streaming` (Nachlauf 59/59) und im Nachlauf von `standard` (dort sind alle eigenen Prüfungen bestanden).

(R) Abbruch im vollen Lauf: Im Board-Smoke von `standard` ersetzte der Smoke den Chat mit einem eigenen Speichern, während ein Speichern der Engine aus dem vorigen Schritt noch lief. Der Speicherschutz erkannte den fremden Schreiber („Another writer advanced this chat“) und sperrte das Speichern; der nächste Zug blieb aus, und der Lauf brach ab. Im Spiel gibt es diesen zweiten Schreiber nicht. Es geschah einmal, unter hoher Last (Node-Suite und vier Hostläufe gleichzeitig); der Nachlauf lief vollständig durch.

**Vorlauf.** Derselbe volle Lauf begann auf d398bba3, vor der dritten Korrekturrunde. Acht Modi wurden fertig und bestanden bis auf (A), darunter `standard` 393/398 und `failsoft` 399/404; dann wurde er zugunsten des Endstands angehalten.

**Rot/Grün der Hostprüfungen aus dem Review.** Auf 7348dc67 rot in `hub272` (46/48), `ops273` (65/75), `people275` (45/48), `growth274` (50/51) und `travel271` (52/53), jeweils genau bei den neuen Prüfungen; im Endlauf grün.

**Last und Timing.** Zwei Host-Smokes riefen nach einem Swipe zu früh `idle()` auf. Unter Last (1 von 4 Läufen bei Load 10–12) traf der nächste Klick die Speicherphase des Swipes. Seit d398bba3 warten sie, bis die Swipe-Generierung läuft; danach 0 von 4. Das Produkt verhielt sich dabei richtig: Es hielt den Klick mit „Speichern läuft; Text bleibt als Entwurf erhalten“ an.

## 5. Installation (vom Nutzer im eigenen Profil auszuführen)

1. **Sicherung.**
   - Den aktuellen Extensionordner `avereth-engine` kopieren und den Kampagnenchat in SillyTavern exportieren.
   - Die **Description** der verwendeten Charakterkarte sichern (sie enthält den Erzählervertrag .270).
2. **SillyTavern.** Getestet ist 1.19.1. Nach E0 ist 1.19.0 für Avereth gleichwertig; ein Update ist also nicht nötig, aber unbedenklich.
3. **Extensionordner.** Den vorhandenen Ordner `avereth-engine` vollständig durch den Ordner `avereth-engine/` aus dem Branch `experiment/211-openrouter-helper-single-runner` ersetzen (Stand 588de253, Build .275; Produkt identisch mit dem abgenommenen d853050e). Nicht über den alten Ordner kopieren, sondern ersetzen, damit keine alten Dateien liegen bleiben.
4. **Charakterkarte.** Die **Description** durch `avereth-engine/content/narrator/Avereth_Narrator_Contract_v4.txt` ersetzen. Gegenüber .270 ändert sich nur die Revisionszeile (`Contract revision: 4.3.0-c.6.6.275`). Ohne diesen Schritt meldet die Engine „narrator contract … outdated“.
5. **Unverändert:** Preset, Lorebook (World Info „Avereth World Lore v0.14“), Regex und alle übrigen Kartenfelder.
6. **SillyTavern neu laden.** Die Statuszeile zeigt `Avereth Engine 4.3.0-c.6.6.275 … narrator contract: current`.
7. **Neue Einstellungen** im Erweiterungsbereich, beide standardmäßig an:
   - „Zugkarte ‚Was hat sich geändert?‘“
   - „Automatische Hintergrundbilder“, darunter „Eigene Bilder je Ort“ mit „Bild für diesen Ort“

   Geschrieben werden nur die Erweiterungseinstellungen und nur auf ausdrückliche Aktion.

## 6. Optionale Hintergrunddateien

Die Hintergründe kommen aus dem eigenen SillyTavern-Hintergrundordner. Avereth liefert keine Bilder mit; ohne passende Dateien bleibt der Hintergrund von SillyTavern unverändert. Erkannt werden `.jpg`, `.png` und `.webp`. Groß- und Kleinschreibung ist egal. Je Name hat eine Variante mit `_evening` (19–22 Uhr) oder `_night` (22–6 Uhr) Vorrang, z. B. `avereth_guild_hall_night.jpg`.

| Dateiname (ohne Endung) | Wann |
|---|---|
| `avereth_old_crown_catacombs_gate`, `avereth_mossback_warrens_gate`, `avereth_glimmerdeep_grotto_gate` | am Tor dieses Dungeons |
| `avereth_old_crown_catacombs_inside`, `avereth_mossback_warrens_inside`, `avereth_glimmerdeep_grotto_inside` | im Inneren dieses Dungeons |
| `avereth_dungeon_gate`, `avereth_dungeon_inside` | jeder andere Dungeon bzw. als Ersatz |
| `avereth_guild_hall` | in einer Gildenhalle |
| `avereth_monster_parts`, `avereth_smith`, `avereth_general`, `avereth_apothecary`, `avereth_arcane`, `avereth_leather`, `avereth_inn`, `avereth_stables`, `avereth_market` | an einem Ort mit diesem Gewerbe |
| `avereth_road`, `avereth_wilderness` | unterwegs bzw. in der Wildnis |
| `avereth_interior`, `avereth_street` | in einem Gebäude bzw. auf der Straße einer Siedlung |
| `avereth_village`, `avereth_town`, `avereth_city` | nach Größe der Siedlung |
| `avereth_default` | sonst |

Vorrang:
1. Ein eigenes Bild genau dieses Orts („Bild für diesen Ort“). Für erzeugte Orte gilt es nur in ihrer Kampagne.
2. Der Dungeon nach Tor oder Innerem.
3. Ein eigenes Bild eines umgebenden Orts, außerhalb von Dungeons.
4. Die Gildenhalle.
5. Das Gewerbe.
6. Straße oder Wildnis.
7. Art des Orts und Größe der Siedlung.
8. Das Standardbild.

Eine in SillyTavern gesperrte Chat-Hintergrundwahl hat immer Vorrang. Eine Handwahl gilt bis zum nächsten bestätigten Ortswechsel.

## 7. Eine .270-Kampagne fortsetzen (z. B. User20)

- Der Chat bleibt gültig, eine Migration ist nicht nötig. Gespeicherte Records sind maßgeblich; Events werden nicht umgeschrieben. Frühere Antworten bleiben, wie sie sind, auch ein früherer Fallenhalt nach der Regel von .270.
- D9 und die Korrekturen von R3 wirken ab dem nächsten neuen Zug.
- Im Dungeon bietet „Wege & Ziele“ den kombinierten Rückweg an, für User20 z. B. „Hinaus und weiter: Adventurers' Guild hall, Alderwatch“. Ein Klick legt einen Entwurf in „Text ist nur Rollenspiel“ an; gesendet wird erst mit „Aktion senden“. `#go <id>` erreicht dieselben Ziele.
- Ältere HUDs im Chat werden gedimmt und als früherer Stand markiert. Entfernt wird nichts.

## 8. Zurück zum vorherigen Stand

1. Den gesicherten Extensionordner `avereth-engine` (.270) zurückkopieren. Dabei den Ordner ersetzen, nicht zusammenführen.
2. Die gesicherte **Description** der Karte zurücksetzen, also die Revisionszeile `4.3.0-c.6.6.270`.
3. SillyTavern neu laden.

Chats, die mit .271–.275 weitergespielt wurden, bleiben in .270 gültig. Belegt ist das an typisierten Zügen und Systemaktionen aus E6–E10 (Abgabe, Brett, Rast bis zum Morgen, Benutzen, Ablegen, Ausrüsten, Übergabe, Attributpunkte, Evolution, Training) und am D9-Fallenzug von User20. Jeder dieser Chats faltet in .270 und .271 zum identischen Zustand, ohne Fehler. Die neuen Einstellungen bleiben in den Erweiterungseinstellungen gespeichert, .270 ignoriert sie. Die Hintergrundebene ist eine eigene Ebene; den SillyTavern-Hintergrund selbst ändert sie nie, es gibt also nichts zurückzusetzen.

.270 bleibt über seinen Commit [5ae062b9](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/5ae062b93819102ac056a87f4a4e15c6f1f6749c) vollständig reproduzierbar. Ein Zwischenstand .271–.274 ist über seinen Produktcommit aus §1 reproduzierbar; er enthält die in §3 behobenen Fehler noch.

## 9. Bekannt und offen

- Fünf veraltete Smoke-Prüfungen (npc169/npc172, Fassung der Ankunftskarten vor .267) scheitern auf jedem Build gleich. Sie sind kein Hostthema und blieben unverändert ([E0](abnahme_271/E0_ST_1191.md)).
- Zufällige Seitenfehler des ST-Autosaves („Stale origin or records before write“) treten bei 1.19.0 und 1.19.1 auf. Der Speicherschutz weist dabei einen veralteten Schreibvorgang ab; Daten gehen nicht verloren.
- Die Narrationsfassung beim Fallenhalt (R3a) ist nur am Prompt geprüft. Eine Probe mit echtem Modell braucht eine gesonderte Freigabe.
- F1: Ob der kombinierte Rückweg ohne PULSE-Fenster zu bequem ist, beobachtet der persönliche Test.
- Die Zahlbestätigung im Partybereich ist nur im Node-Klickpfad geprüft, weil kein archivierter Stand eine offene Forderung hat ([M5](abnahme_275/M5_ABNAHME_275.md)).
- Gemischter Modus: Eine zweite Lernsitzung desselben Ziels unter der anderen Art (Studium statt Training) oder unter einem anderen Namen des Ziels gilt nicht als Wiederholung; beide Sitzungen kosten ihre Zeit (§3, nicht übernommen).
- Ein Kauf mit Preisgrenze am Reiseziel in einer Nachricht mit noch unbestätigtem Fallenhalt erscheint auf Karte und Systempanel als „wartet auf die Ankunft“; mit gelungenem Wurf wäre er eine abgelaufene Bedingung. Nur diese Kombination unterscheidet die beiden Fälle noch (§3, K1).
- Eine geheime Tätigkeit einer Person stünde auf ihrer Karte. Im v4-Pfad ist das nicht erreichbar, weil der Faktenpfad keine Sichtbarkeit weitergibt und die Karten nur in v4 erscheinen (§3, T6).
- Ohne Hostprüfung, am Code belegt: Neuzeichnen von Zugkarte und Hintergrund bei einem Speicherfehler nach dem Weltabgleich (K9), der Fokus der Zahlzeile in der Statusleiste (K10) und die gewählte Passive einer offenen Annahmezeile über einen Chatwechsel (K7).
- Nächster Schritt: unabhängiger GPT-Gesamtreview nach dem [Reviewpaket](AVERETH_275_GPT_GESAMTREVIEW_PAKET.md), danach persönlicher Spieltest auf .275 mit Spielfreigabe durch den Nutzer. Danach entscheidet der Nutzer über E11.
