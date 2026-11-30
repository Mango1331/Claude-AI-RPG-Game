# M3 – Build .273: Aufträge, Brett, Rast, Inventar, Ausrüstung und Boden (Abnahme 30.11.2026)

Meilenstein M3 des [UI-Masterplans](../AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md) umfasst die Etappen E6 und E7 nach dem Aktionskatalog §3.1–§3.3. Grundlage sind D3, F2, F3, F5 und GPR5. Vorgänger: [M2, Build .272](../abnahme_272/M2_ABNAHME_272.md).

**Ergebnis:** Technisch abgenommen als Zwischenstand, gezielt nach der vereinbarten Strategie: Node-Suite 3768/3768, beide Replay-Korpora ohne Änderung, 20 Host-Modi auf SillyTavern 1.19.1 (13 aus dem begonnenen vollen Lauf, 7 gezielt für die berührten Bereiche einschließlich `ops273`). Der adversariale Review vor dem Push fand in .273 Fehler (unter anderem gab „Übergeben“ mit Menge 1 den ganzen Stapel weg), die erst im Endstand .275 behoben sind ([Gesamtabnahme §3](../AVERETH_275_UI_E0_E10_GESAMTABNAHME_UND_INSTALLATION.md#3-adversarialer-regressionsreview-vor-dem-push)). .273 ist ein technischer Rücksetzpunkt, keine Spielversion.

## Commits (Entwicklungsbranch `experiment/211-openrouter-helper-single-runner`)

| Commit | Inhalt |
|---|---|
| [462f6d6c](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/462f6d6cbc344257851f504b95bb10c0b20ee72e) | E6–E7 mit Host-Smoke `ops273`; Version 4.3.0-c.6.6.273 |

Produktstand .273 = 462f6d6c. Diff gegenüber .272: [diff_272_273.diff](diff_272_273.diff).

## Umgesetzt

**E6 – Aufträge, Gildenbrett und Rast.**
- Typisierte Züge `board.read {rank}`, `quest.turn_in {quest}` und `quest.abandon {quest}` mit den Feldern der Planner-Befehle. Sie werden auf diese Befehle abgebildet, der Handler entscheidet wie bei einem geplanten Befehl.
- Eine Vorprüfung lehnt früh und auf Deutsch ab: nicht in einer Halle, nicht abgabebereit, im Kampf. Die Abgabe rechnet den Schalter vorab auf einer privaten Kopie durch (`previewCommand`); gebucht wird dabei nichts.
- Im gemischten Modus bindet der Planner eine solche Auswahl nach Art und Auftrag. Eine zweite im selben Plan wird abgelehnt.
- `#rest until dawn|morning` ist das `until` des Planner-Befehls (06:00 bzw. 08:00): dieselben Minuten, dasselbe PULSE-Fenster und dieselbe Erholung wie jede Rast.
- Bereich „Aufträge“: „Abgeben“ wird in einer Halle bei Abgabebereitschaft sofort gesendet; sonst ist die Schaltfläche mit Grund und „Zur Halle“ gesperrt. „Aufgeben…“ fragt in derselben Zeile ein zweites Mal (D3). „Gildenbrett lesen“ gibt es in einer Halle. Neue Züge starten in „Text ist nur Rollenspiel“ (F5).
- Bereich „Rasten“: „Bis Tagesanbruch (06:00)“, „Bis zum Morgen (08:00)“ und die Zeile des Orts aus `pauseSafety`. Eine Wahrscheinlichkeit wird nie angezeigt.

**E7 – Inventar, Ausrüstung und Boden (F2, GPR5).**
- Reine Verwaltung als Systemaktion über genau die Handler der Planner-Befehle (F2): `#unequip`, `#take` eines freien Bodenobjekts, `#drop` und `#use` eines gewöhnlichen Heil- oder Nahrungsmittels außerhalb des Kampfes, wie bisher `#equip`. Dabei vergeht keine Zeit, es gibt keinen PULSE-Wurf, keinen Planner, keine Erzählung und keine Extraktion.
- Was die Zustimmung einer Person oder eine Geschichte braucht, bleibt ein Zug oder Freitext. Das gilt für Übergaben, Handel, das Eigentum eines Hüters, verschlossene Behälter, Werkzeuge, Skill Stones und Return Stones. Im Kampf antworten die Befehle, dass sie warten; bisher hieß es „unbekannter Befehl“.
- `give {object, qty, to}`: ein typisierter Zug mit Erzählung. Empfänger kann nur eine anwesende Person sein; im Bereich wird ein zweites Mal gefragt.
- Bereich „Inventar“:
  - „Benutzen“ als Systemaktion für Nahrung und Heilmittel, „Benutzen…“ als Zug für Werkzeuge und gültige Steine.
  - „Ausrüsten“, „Ablegen“ und „Fallen lassen“; für ein Auftragsstück wird ein zweites Mal gefragt.
  - „Geben…“ mit Person und Menge, ebenfalls mit zweiter Frage.
  - Im Kampf ist der Bereich nur zum Lesen da (F3).
- Bereich „Anwesende“: „Aufheben“ eines freien Bodenobjekts; eine Ware wird gekauft.
- GPR5: Jede Systemaktion läuft zuerst mit ihrem Handler auf einer privaten Kopie. Eine Ablehnung wird sofort auf Deutsch genannt, ohne einen Zug zu verbrauchen. Auch auf der Zugkarte steht eine abgelehnte Systemaktion in klaren Worten.

**Spielmechanisch relevante Punkte** (Masterplan §5.7):
- F2 ist eine Kanonänderung: Freie Bodenobjekte werden ab .273 als Systemaktion ohne Erzählung genommen. Der [Design-Kanon §9](../../02_DESIGN_KANON.md#9-ui-und-technische-komfortprinzipien) ist nachgezogen.
- M9: Der bestehende Übergabe-Handler bucht `give` ohne Zustimmungsprüfung der Person. Das bleibt unverändert; die Oberfläche fragt vor dem Senden ein zweites Mal.
- Die Rast bis zum Morgen bucht dieselben Minuten wie der entsprechende Planner-Befehl (keine Balanceänderung).

## Prüfung

| Prüfung | Ergebnis |
|---|---|
| Node-Suite (.273) | 3768/3768 |
| Historisches Replay (2235 Fälle) | 0 nicht akzeptiert |
| Modernes Replay (298 Fälle) | 0 geändert |
| UI-Tests M3 (`tests/ui/e6_quests`, `e7_inventory`) | 13/13; alle UI-Tests 66/66 |
| Hostabnahme ST 1.19.1, 20 Modi einschließlich `ops273` | bestanden bis auf die fünf veralteten Prüfungen (A) und einen zufälligen Autosave-Seitenfehler (C); Einzelheiten unten |

**Gleichheitsproben** (`e6_quests`, `e7_inventory` an archivierten Spielständen):
- Abgabe in der Gildenhalle (Auszahlung, XP, Abschluss), Aufgeben am Schalter und unterwegs sowie Brettlesen buchen als typisierter Zug in „Text ist nur Rollenspiel“ dasselbe wie der geplante Befehl, ohne Planneraufruf.
- `#take`, `#use` (Nahrung und Heiltrank, gedeckelt, eine Einheit), `#drop` und `#unequip` buchen dasselbe wie der geplante Befehl, ohne PULSE, ohne Zeit und ohne Modellaufruf.
- `#rest until morning` bucht die Minuten des Planner-`until` mit demselben PULSE.
- Gegenproben der Abgabe: nicht abgabebereit, nicht in einer Halle (mit dem Weg dorthin), im Kampf, eine veraltete Auswahl.
- Gegenproben der Systemaktionen: das Eigentum eines Hüters, ein Werkzeug über `#use`, im Kampf. Jeweils kommt zuerst ein deutscher Grund, dann ein Ablehnungspanel ohne Zug.

**Werkzeugstand der Hostabnahme.** Der Lauf nutzte den Arbeitsbaum von 462f6d6c. Zwei Werkzeugdateien wurden vor ihren Modi durch die korrigierten Fassungen ersetzt, nachdem die M2-Abnahme beide Fehler gezeigt hatte (Einzelheiten im [M2-Bericht](../abnahme_272/M2_ABNAHME_272.md)): `trade_hud_smoke.mjs` aus [230aa24a](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/230aa24a629635ca757c2c90aa97db0a9deb86ed) misst den Kontrast der Mengenfelder. `narrator_streaming_smoke.mjs` aus [99ad99b1](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/99ad99b1818ecd7f4637fd743d020f722a9edf67) nutzt den Mock-Port der Sandbox. Der Bericht jedes Modus weist das als ungespeicherte Werkzeugänderung aus; das Produkt ist unverändert.

**Hostabnahme im Einzelnen** (ST 1.19.1, isolierte Sandbox, Mockprovider):

| Modus | Ergebnis | Bemerkung | Lauf |
|---|---|---|---|
| standard | 392/398 | die fünf veralteten Prüfungen (A); Seitenfehler (C) | voller Lauf |
| failsoft | 399/404 | die fünf veralteten Prüfungen (A) | voller Lauf |
| base | 26/26 |  | voller Lauf |
| host_contract | 46/46 |  | voller Lauf |
| party217 | 66/66 |  | voller Lauf |
| extractor261 | 28/28 |  | voller Lauf |
| host_cost | 28/28 |  | voller Lauf |
| prompt_prefix | 28/28 |  | voller Lauf |
| board_reference | 50/50 |  | voller Lauf |
| user07_camp | 32/32 |  | voller Lauf |
| user07_world | 78/78 |  | voller Lauf |
| user07_board_hud | 125/125 |  | voller Lauf |
| journey208 | 75/75 |  | voller Lauf |
| board_slot | 57/57 |  | voller Lauf |
| trade_hud | 42/42 |  | voller Lauf |
| native_world | 31/31 |  | gezielt |
| ops273 | 58/58 |  | gezielt |
| hub272 | 46/46 |  | voller Lauf |
| action_hud | 68/68 |  | voller Lauf |
| user05 | 75/75 |  | voller Lauf |

„voller Lauf“: Modus aus dem begonnenen vollständigen Lauf. „gezielt“: Modus der von M3 berührten Bereiche, einzeln gefahren, nachdem der Auftrag die Abnahme der Zwischenstände auf gezielte Prüfungen umgestellt hatte; die noch nicht gestarteten übrigen Modi entfielen. Vollständig mit allen Modi abgenommen ist der Endstand .275.

(A) Die fünf veralteten Prüfungen aus npc169/npc172 (Fassung der Ankunftskarten vor .267) scheitern auf jedem Build gleich, auch auf .270; siehe [E0](../abnahme_271/E0_ST_1191.md).

(C) Ein zufälliger Seitenfehler des SillyTavern-Autosaves („Stale origin or records before write“): Der Speicherschutz der Engine weist einen veralteten Schreibvorgang ab, Daten gehen nicht verloren. Bekannt seit E0, auf 1.19.0 und 1.19.1 gleich.

`ops273` prüft im echten SillyTavern 58 Punkte. Öffnen und Lesen erzeugen weder Event noch Aufruf. Die Abgabe als typisierter Zug kommt ohne Planner aus, bucht, wird von der Zugkarte erzählt und übersteht Neuladen. Ein Swipe zahlt nicht ein zweites Mal aus. Aufgeben und Fallenlassen fragen ein zweites Mal. Die Systemaktionen „Benutzen“, „Ablegen“, „Ausrüsten“ und „Aufheben“ erzeugen keinen Aufruf. Die Übergabe ist ein Zug; wird sie gelöscht, ist der Gegenstand wieder da. Ablehnungen erscheinen auf Deutsch und senden nichts.

**Screenshots:** [Aufgeben fragt ein zweites Mal](shots/ops273_quests_confirm_1180.jpg) · [Zugkarte der Abgabe](shots/ops273_turnin_card_1180.jpg) · [Rasten bis zum Morgen](shots/ops273_rest_1180.jpg) · [Übergabe mit Person](shots/ops273_give_1180.jpg) · [Anwesende mit Boden, 900 px](shots/ops273_present_900.jpg)

## Bekannt und offen

- Persönlicher Spieltest und Produktfreigabe stehen aus.
