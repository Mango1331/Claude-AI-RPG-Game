# D6 – HUD und Freitext (Variante C), Arbeitsnotizen

Stand: Branch `d6-hud-feedback` (Worktree `/home/user/lab/wt-d6`), Basis `be606453`. Entscheidung D6 = ENT-433 (geplant).

## 1. Originale und Ursachen

| Original | Eingabe | HUD-Auswahl | Alte Rückmeldung | Einordnung | Ursache |
|---|---|---|---|---|---|
| M3-W-32063 Zug 17 | „I keep hammering the wounded boar with another Heavy Slash.“ | Ausweichen (Nebenaktion als Hauptauswahl) | `Unbekannte Felder in der Auswahlbindung` | **echter Widerspruch** (andere Handlung) | Planer band den Angriff an die Ausweich-Auswahl; Prüfung meldete nur intern „unbekannte Felder“. |
| M4-E-31008 Zug 17 | „I finish it — Heavy Slash at Goblin Lookout A.“ | Ausweichen | `Die ausgewählte Aktion oder ihre Bedingung bleibt im Gesamtplan nicht erhalten` | **echter Widerspruch / Zusatzhandlung** (Ausweichen + Angriff im Text) | Ausweichen gebunden, Angriff zusätzlich geplant; erst die Kampfabbildung (runtime `kept`) lehnte technisch ab. |
| M4-G-31015-T1 Zug 15 | „I drop my knife. "Enough — you win. I surrender."“ | Kapitulieren · ohne Gegenleistung (Ziel offen) | `Der Plan hat Ziel, Fähigkeit oder Gegenstand der Auswahl verändert` | **Fehlalarm** (Planerrauschen) | Planer setzte den Anführer als Adressaten ein; die Auswahl lässt die Kapitulation an alle offen, der Text nennt niemanden. Ausgeführt wird ohnehin der ausgewählte Schritt (`plannedNegotiation`). |
| M4-G-31015-T1 Zug 16 | „I drop my knife and raise both empty hands. …“ | Kapitulieren · ohne Gegenleistung | wie Zug 15 | **echter Unterschied der Gegenleistung** | Planer machte das Messer zu einer Bedingung (`drop worn.weapon`); die Auswahl hat keine. |
| M3-W-32063 #150 (Zug 75) | „The big adder is at the cut-bank — I start the fight, aim at it, move closer and strike.“ | Näher gehen → Basic Attack | `Auswahlbindung fehlt oder ist doppelt` | **Fehlalarm** | Planer lieferte `commands:[]`, band aber beide Schritte; der Text wiederholt nur die Auswahl. |
| M3-W-32041 #66/#68 | Phase näher+Angriff | – | `Auswahlbindung fehlt oder ist doppelt` | bereits durch HUD-05 (Teilbindung) behoben | – |
| M3-M-32059-T1 #162 | Vertrag annehmen | – | `Unbekannte Felder …` | bereits durch BOARD-01 (verschachtelte Bindungskopie) behoben | – |

Archivzählung (61 Läufe des Mechanik-Naturtests): 8 HUD-Ablehnungen, davon 3 durch HUD-05/BOARD-01 bereits erledigt, 2 Fehlalarme (G15-T1 #15, W63 #150), 3 echte Widersprüche mit rein technischer Meldung.

## 2. Varianten

- **V1 – nur Texte verbessern:** alle Ablehnungen mit Klartext; Fehlalarme blieben bestehen. Verworfen (Fehlalarme blockieren unnötig).
- **V2 – Auswahl gewinnt immer:** bei Abweichung die HUD-Auswahl ausführen, Text als Rollenspiel. Verworfen: widerspricht D6 („Engine entscheidet nicht eigenständig“).
- **V3 – Nebenaktion automatisch kombinieren:** HUD-Ausweichen + getippter Angriff → Kampffolge. Nicht umgesetzt: wäre eine neue Grundregel (siehe offene Fragen); gewählt wird stattdessen der Hinweis, wie man beides im HUD wählt.
- **V4 (gewählt):** echte Widersprüche erklärt ablehnen (Auswahl, Widerspruch, Korrekturwege), Planerrauschen ohne Wirkung nicht blockieren, reine Wiederholung der Auswahl ausführen.

## 3. Gewählte Lösung

`src/action_input.js`
- `hudConflict()` (≈ Z. 595): Rückmeldung in vier Zeilen: „Nicht ausgeführt – HUD-Auswahl und Text widersprechen sich; die Engine entscheidet das nicht selbst.“ / „Ausgewählt: „<Label>“.“ / „Dein Text: „<Zitat>“ – geplant als <Schritt in Spielerbegriffen>.“ / „Widerspruch: …“ / „So korrigierst du es: [Für beides: … als Aktion wählen und „Ausweichen“ darunter als Nebenaktion …;] oder nur den Text gelten lassen …; oder nur die Auswahl gelten lassen („Text ist nur Rollenspiel“) …“. Namen kommen aus dem Zustand (Kampflabel, Fähigkeitsname, Gegenstand, Vertrag, Ort). Die interne Ursache bleibt als `code` erhalten und steht im Planprotokoll als `plan.hud_conflict`.
- Nicht-Widersprüche (Planungsfehler: fehlende/teilweise Bindung, unvollständiger Plan, ungültige Bedingung) bekommen eine eigene Kopfzeile („konnten nicht sicher verbunden werden; die Engine rät nicht“) und denselben Korrekturteil.
- `reconcileHudPlan(input, commands, binding, view)`:
  - Planerentscheidung `conflict` wird als echter Widerspruch erklärt (vorher: „noch nicht eindeutig verbunden“).
  - **Neu ausgeführt:** leerer Plan mit vollständiger `use`-Bindung → die Auswahl allein (`filled`, Runtime übernimmt die Schritte der Auswahl).
  - **Vereinfacht:** zusätzliche Felder mit leerem Wert (`null`, `[]`) sind kein Ablehnungsgrund mehr (bisher jedes unbekannte Feld).
  - **Vereinfacht:** ein vom Planer ergänzter Adressat bei einer Kapitulation, die die Auswahl an alle richtet, ist kein Widerspruch, solange keine Übergabe einen Empfänger braucht.
  - Andere Handlungsart als ausgewählt → eigener erklärter Widerspruch (vorher „unbekannte Felder“).
  - Feldabweichungen nennen Feld, Auswahlwert und Textwert („Ziel: ausgewählt Wolf A, dein Text Wolf B“; „Gegenleistung: ausgewählt ohne Gegenleistung, dein Text „I drop my knife““ + Hinweis auf das HUD-Feld „Angebot“).
  - **Neu erklärt:** im Kampf eine weitere Kampfhandlung neben der Auswahl (außer der bestehenden Kombination Angriff + getippte Bewegung) wird vor der Ausführung erkannt und mit HUD-Weg („… als Aktion wählen und „Ausweichen“ als Nebenaktion“) abgelehnt; vorher scheiterte sie erst technisch in der Runtime.
  - Bestehende Prüfungen (Handel, Doppelung, Leise-Reise, Kampffolge + Zusatzhandlung) unverändert in der Logik, nur mit erklärter Meldung.
- `src/v4/runtime.js` (≈ Z. 394–398, 414–421, 489–500): `view` an den Abgleich, `hud_conflict` ins Planprotokoll, `filled` übernimmt die Auswahl-Schritte, die Meldungen „Zusätzliche Kampfhandlung nicht autorisiert.“ und „… bleibt im Gesamtplan nicht erhalten“ (mit abweichenden Feldern) erklärt.

Keine Änderung an Planer-Prompt, Kampfregeln, Komponist (HUD) oder Kapitulationsregeln.

## 4. Entfernte bzw. vereinfachte Regeln

| Regel (alt) | Ort | Jetzt |
|---|---|---|
| Jedes zusätzliche Feld im gebundenen Befehl → Ablehnung | `action_input.js` ehem. Z. 578 | nur Felder mit Wert; leere Felder sind Rauschen |
| Ziel der Kapitulation muss exakt gleich sein | ehem. Z. 582–584 | offener Adressat der Auswahl + Planer-Adressat ohne Übergabe = gleich |
| Leerer Plan mit Bindung → „Auswahlbindung fehlt“ | ehem. Z. 572 | vollständige Bindung eines leeren Plans = Auswahl allein |
| Interne Kurztexte als Spielerrückmeldung | alle `refusal(...)` in `reconcileHudPlan`, Runtime `kept`/Zusatzkampf | erklärte Rückmeldung, interner Text als `code`/`plan.hud_conflict` |

## 5. Rot/Grün

- Neu: `tests/replay/nutzertest_d6_hud.test.js` (13 Fälle; Replays der Originale mit aufgezeichneten Planerantworten, Fixtures `tests/replay/fixtures/mechnt/M3-W-32063`, `M4-E-31008`, `M4-G-31015-T1`, gebaut mit `tools/replay/build_naturtest.mjs buildRun` aus den Labor-Rohdaten (xz-Kopie von chat.jsonl/chat-completions.jsonl); Schlüssel-/E-Mail-Scan der Fixtures: 0 Treffer).
- Basis `be606453`: 9 rot, 4 Wächter grün. Kandidat: 13/13 grün.
- Wächter: Rollenspieltext neben Angriff läuft; HUD ohne Text läuft; anderes Ziel bleibt abgelehnt (mit Namen); Planer-`conflict` bleibt abgelehnt; Kapitulation an benannte Person bleibt an diese gebunden; Teilbindung eines leeren Plans bleibt abgelehnt; M4-E-31008 Zug 18 (gleiche Worte mit passender Auswahl) unverändert ausgeführt.

## 6. Angepasste bestehende Tests

- `tests/replay/mechnt_hud.test.js` (HUD-06-Wächter, 3 Zusicherungen): prüfen jetzt `code` statt `reason` – die interne Ursache ist unverändert, `reason` ist die erklärte Spielermeldung.
- `tests/ui/e8_growth.test.js` (E8 mixed mode, 4 Zusicherungen): prüfen die interne Ursache „steht nochmals im Plan“ in `plan.hud_conflict` und zusätzlich die Spielermeldung („ein zweites Mal“). Verhalten (abgelehnt, nichts gebucht) unverändert.

## 7. Läufe

- `test:quick` (D6 + betroffene Dateien): 62/62.
- `test:core`: 386 Dateien, 3905/3905 OK.
- `test:ui`: 39 Dateien, 287/287 OK.
- `test:replay`: 43 Dateien + 2 Korpusvergleiche OK; Batch-Vergleich 2235 Fälle, 231 abweichend, alle mit exakter Ausgabe akzeptiert, **0 offen**; Referenz 298 Fälle, **0 offen**. Keine neue Replay-Abweichung, kein Rebase.

## 8. Restrisiken

- Die Erkennung „weitere Kampfhandlung“ nutzt die Befehlstypen des Plans; ein Planer, der eine Kampfhandlung als `other` plant, fällt weiterhin durch (wie vorher).
- Die Korrekturwege setzen voraus, dass die Spielerin das HUD-Feld „Nebenaktion“ bzw. „Angebot“ findet; die Meldung nennt die sichtbaren Bezeichnungen.
- Die Kapitulation mit fallengelassener Waffe (G15-T1 #16) bleibt eine Ablehnung (jetzt erklärt). Ob solche Gesten als Rollenspiel gelten sollen, ist eine Nutzerentscheidung (unten).
- Die Meldungen sind mehrzeilig; ihre Darstellung im System-Panel wurde nur über die Replays/UI-Tests geprüft, nicht im Browser.

## 9. Offene Fragen (neue Grundregeln außerhalb D1–D7, nicht entschieden)

1. Soll eine HUD-Nebenaktion als Hauptauswahl (z. B. „Ausweichen“) plus ein getippter Angriff automatisch zu einer Kampffolge kombiniert werden (wie bereits „Angriff + getippte Bewegung“)?
2. Sollen Gesten bei einer HUD-Kapitulation („I drop my knife“) als Rollenspiel ohne Mechanik gelten, statt als Gegenleistung, die die Auswahl ändert?
