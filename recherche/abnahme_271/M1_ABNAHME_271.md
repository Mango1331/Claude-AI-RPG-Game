# M1 – Build .271: „Wege & Ziele“, R1 und R3 mit D9–D11 (Abnahme 30.11.2026)

Meilenstein M1 des [UI-Masterplans](../AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md) umfasst die Etappen E0 und E1. Grundlage: der [Fachplan der Etappe 1](../AVERETH_UI1_FACHPLAN_ETAPPE1_D8_D11_R1_R3.md) mit D4 und D8–D11 sowie F1, F5 und GPR1–GPR3. E0 ist eigens beschrieben: [E0_ST_1191.md](E0_ST_1191.md).

**Ergebnis:** Technisch abgenommen. User20 R3 ist behoben. Gezeigt wird das an den archivierten Antworten von M48–M50 (Rot auf .270, Grün auf .271). Node-Suite und beide Replays sind unverändert grün. Die Hostabnahme auf ST 1.19.1 ergibt: `travel271` 52/52, Standardlauf 393/398 (nur die fünf bekannten veralteten Prüfungen), `scene221` 33/33. Eine persönliche Spielfreigabe ist das nicht; sie bleibt ein eigener Schritt.

## Commits (Entwicklungsbranch `experiment/211-openrouter-helper-single-runner`)

| Commit | Inhalt |
|---|---|
| [fd3319ad](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/fd3319adc4d53e0373e20542db445af00c2b53b8) | E0: Pinntabelle ST 1.19.0/1.19.1, Host-Vertragsprobe |
| [e7d02bc4](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/e7d02bc4112d5127488df4b8b9a1b3cbff866eaf) | E1 C1–C3: User20 R3 mit D9 (Fallen des gegangenen Weges, mechanischer Halt, stimmige Zeilen) |
| [3a4160fc](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/3a4160fc39c015e8ede675ed93db390e8e1462e5) | E1 C4–C7: „Wege & Ziele“, typisierte Reise, `#go` auf dieselben Ziele, R1; Version 4.3.0-c.6.6.271 |
| [73c861a7](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/73c861a729d6e4ad0db165317239e8a9240f4c26) | Host-Smoke `travel271` |
| [6b9f9bdb](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/6b9f9bdb09ae9b4dc520c3182b1356d89c1f98f4), [8462d806](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/8462d8065bc1392b9a1c9ea11c12f376d0b234ae) | nur Werkzeuge, nach M1: Korrektur der Vertragsprobe; eindeutiger Selektor des Auswahl-Chips in zwei Smokes |

Produktstand .271 = 3a4160fc. Diff gegenüber .270 (Produkt, Tests, Werkzeuge): [diff_270_271.diff](diff_270_271.diff).

## Umgesetzt

**R3 mit D9 (C1–C3).**
- Jede verborgene Falle eines GO-Weges wird in Wegreihenfolge geprüft (GPR1): erst die Fallen auf dem Weg hinein, dann die des Raums (`dungeon.js trapsOnWay`).
- Eine vermiedene Falle hält den Weg nicht mehr an (D9). Erst die Falle, die ihn trifft, ist der Halt.
- Fallen hinter dem Halt werden nicht gewürfelt. Eine Falle, die ein früheres GO derselben Nachricht schon gewürfelt hat, wird nicht erneut gewürfelt.
- Fallenfolgen werden erst gebucht, wenn eine bestätigte Ankunft auf oder hinter ihrem Raum liegt. Die bloße Autorisierung reicht nicht (`world.js`).
- Der mechanische Halt (GPR2) beendet die Nachricht: Spätere Schritte desselben Zuges, also Zahlung, Übergabe, Abgabe und weitere Etappe, werden mit „NOT DONE — … the walk of step n stops in X …“ abgelehnt und nicht gebucht. Vorbild ist die unterbrochene Rast.
- Eine angehaltene Etappe bekommt kein PULSE-Fenster (Grund `halt`) und keine THE-ROAD-Zeile.
- R3a: Die GOES-Zeile sagt beim Halt ausdrücklich, dass das Ziel in dieser Antwort nicht erreicht wird.
- R3b: Erzählte Minuten jenseits des Halts werden abgelehnt (`past_stop`).
- R3c: Ein per ID benanntes Feature eines anderen Orts wird nicht kopiert (`elsewhere`).

**UI-1 (C4–C7).**
- „Wege & Ziele“ ersetzt „Bekannte Wege“: Zuerst kommt die Lage (unterwegs, Ausgänge, hinaus und weiter, hier, weiter weg), gezeigt wird nur, was Alaric kennt.
- Im Dungeon gibt es den kombinierten Rückweg (D10). Ziele kommen aus vier Quellen; vier werden gezeigt, die übrigen stehen unter „Mehr“ (GPR3). Bei zehn und mehr Zielen gibt es eine Suche.
- Ein Klick legt einen Entwurf an, standardmäßig „Text ist nur Rollenspiel“ ohne Planner (F5).
- Ein Stealth-Schalter im Chip (D11): „Leise gehen“ (Umfang Aktion) oder „Leise ankommen“ (Umfang Ziel).
- `#go <id>` erreicht jede zulässige Option, auch eine unter „Mehr“ (D4). Der GO-Handler prüft unverändert.
- Im gemischten Modus bindet der Planner eine Reiseauswahl nur nach Art und Ziel; der Host setzt seinen geprüften Befehl zurück (`hostGuided`).
- R1: Außerhalb eines Kampfes heißt der Bereich „Kampf beginnen“. Ziel- und Fähigkeitswahl markieren dort nur.

**Spielmechanisch relevante Punkte** (Masterplan §5.7): M1 D9 ist eine Kanonänderung und nun verbindlich, der [Design-Kanon §7](../../02_DESIGN_KANON.md#7-dungeon-design-langfristig-verbindliche-videospielstruktur) ist nachgezogen. M2 `past_stop` und M3 `elsewhere` sichern die Zustandsintegrität. M4 `#go` erreicht alle zulässigen Ziele. M5: Der kombinierte Rückweg bleibt nach bestehender Regel ohne PULSE-Fenster (F1, keine Balanceänderung). M6: Der Host setzt den Stealth-Umfang. M7: Der Planner kann Ziel, Tor, Eintritt und Stealth einer Reiseauswahl nicht ändern.

## Prüfung

| Prüfung | Ergebnis |
|---|---|
| Node-Suite (.271) | 3730/3730 |
| Historisches Replay (2235 Fälle) | 0 nicht akzeptiert (unverändert, keine neue Akzeptanzdatei) |
| Modernes Replay (298 Fälle) | 0 geändert |
| UI-1-Abnahmefälle (`tests/ui/ui1_travel.test.js`, `ui1_scenarios.test.js`) | 28/28, an den User20-Originalen und archivierten Spielständen |
| Host-Smoke `travel271`, ST 1.19.1 | 52/52 in der Wiederholung (erster Lauf 51/52 wegen eines Smoke-Fehlers in Schritt 8, siehe unten) |
| Isolierter Standardlauf, ST 1.19.1 | 393/398 · nur die fünf veralteten Prüfungen (A) aus [E0](E0_ST_1191.md) |
| `scene221`, ST 1.19.1 (User16-Präfixe von .271) | 33/33 |

**Rot/Grün User20 R3** (Fall 13, archivierte Antworten von M48–M50):
- Rot auf .270: Der Weg endet an der vermiedenen Falle in Abschnitt 2. Die Erzählung sagt dennoch Ankunft und Auszahlung an, 95 Minuten werden gebucht, und die Falle wird kopiert.
- Grün auf .271: Die vermiedene Falle hält nicht an, keine Falle wird kopiert. Ankunft, Abgabe und 90 cp werden gebucht.
- Gegenfälle 35, 37 und 43: Eine treffende Falle hält an, ohne Abgabe und ohne Minuten jenseits des Halts.
- Fälle 32, 33 und GPR1: Eine Antwort, die vor dem Fallenraum endet, bucht nichts von der Falle. Zwei Fallen eines Weges werden in Wegreihenfolge gewürfelt. Eine schon gewürfelte Falle wird nicht erneut gewürfelt.

**Werkzeugstand der Hostabnahme.** Zu .271 (73c861a7) kamen genau die Werkzeugteile von 6b9f9bdb (Vertragsprobe, Streaming-Pinnung) und 8462d806 (Selektor des Auswahl-Chips) hinzu. Der Bericht jedes Laufs weist sie als ungespeicherte Werkzeugänderung aus; am Produkt änderte sich nichts.

Der erste `travel271`-Lauf endete mit 51/52. Rot war `travel271_enterCard`, und das ist ein Fehler des Smokes: Schritt 8 klickte auf die Zusammenfassung des Panels „Wege & Ziele“, das seit Schritt 1 offen war, und schloss es damit. Der Screenshot `travel271_gate_1180.png` zeigt das zugeklappte Panel; die Karte „Eintreten: Old Crown Catacombs“ liest der Smoke nur aus einem offenen Panel. Seit d409daed öffnet `openPane` (`tools/st_live/hub_helpers.mjs`) einen Bereich nur, wenn er geschlossen ist. Vor .272 geschieht das über die Zusammenfassung des Bereichs. Die Wiederholung lief mit `travel271_smoke.mjs` und `hub_helpers.mjs` im Stand von 8462d806. Die Prüfung selbst blieb unverändert.

**Screenshots** (Hostlauf `travel271` auf .271, ST 1.19.1, Mockkampagne):
- [Wege & Ziele im Dungeon](shots/travel271_panel_inside_1180.jpg): kombinierter Rückweg, Ausgang, kein fernes Ziel.
- [Entwurf mit Stealth-Schalter](shots/travel271_draft_1180.jpg), auch [bei 820 px](shots/travel271_draft_820.jpg).
- [Am Tor nach `#go`](shots/travel271_gate_1180.jpg): „Eintreten“ als eigene Karte.

## Bekannt und offen

- Die Narrationsfassung beim Halt (R3a) ist offline nur am Prompt geprüft. Eine Probe mit echtem Modell braucht eine gesonderte Freigabe.
- F1: Ob der kombinierte Rückweg ohne PULSE-Fenster im Spiel zu bequem ist, beobachtet der persönliche Test.
- UI-1 Fall 45 (`tests/ui/ui1_scenarios.test.js`) vergleicht zwei Lesungen derselben Antwort und ist zeitabhängig: Die gemessene Dauer `ms` in `extract.applied` kann um eine Millisekunde abweichen. Auf .271 war die Suite grün (3730/3730); in späteren Läufen unter Last kippte der Fall. Korrigiert ist das im Testcommit afb36c39; der Vergleich nutzt jetzt `normalizeEvent` der Replay-Prüfung. Das Produkt ist unverändert, Einzelheiten stehen im M5-Bericht.
