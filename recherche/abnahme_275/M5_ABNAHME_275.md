# M5 – Build .275: Personen und Party, Reviewkorrekturen, Endstand (Abnahme 30.11.2026)

Meilenstein M5 des [UI-Masterplans](../AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md) umfasst die Etappe E10 (Masterplan §6.9) und die Korrekturen aus dem adversarialen Review von M2–M5. Grundlage sind F9 und D3. Vorgänger: [M4, Build .274](../abnahme_274/M4_ABNAHME_274.md). E11 gehört nicht zum Auftrag (F10).

**Ergebnis:** Technisch vollständig abgenommen als Endstand .275 (Produkt d853050e): Node-Suite 3806/3806, beide Replay-Korpora ohne Änderung, alle 32 Host-Modi und der Revisions-Smoke auf SillyTavern 1.19.1 bestanden (bis auf die fünf veralteten Prüfungen und zufällige Autosave-Seitenfehler). Dazu gehören die Korrekturen aus dem adversarialen Review von .272–.275. Persönliche Spielfreigabe steht aus; bis dahin bleibt .270 die Spielversion.

## Commits (Entwicklungsbranch `experiment/211-openrouter-helper-single-runner`)

| Commit | Inhalt |
|---|---|
| [7348dc67](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/7348dc67db63aceb20c7c5b154bbe92b1c9544b9) | E10 mit Host-Smoke `people275`; Version 4.3.0-c.6.6.275 |
| [afb36c39](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/afb36c39a69008169e7aa73eaccc8abb5c349be4) | nur Test: UI-1 Fall 45 vergleicht die beiden Lesungen ohne die benannten Diagnosefelder (siehe unten) |
| [6715c2e3](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/6715c2e3e8382e5921d224550e2fe508c522458d) | nur Test: der Partybereich in seinem Klickpfad (Bestätigung beim Bezahlen einer Forderung, angerechnete Arbeit) |
| [230aa24a](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/230aa24a629635ca757c2c90aa97db0a9deb86ed), [99ad99b1](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/99ad99b1818ecd7f4637fd743d020f722a9edf67), [8deac0ba](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/8deac0bace1f1c31b6e714cdf37595b9ca7d0e37) | nur Werkzeuge: Kontrastprüfung der Mengenfelder nach D2, Ports der eigenen Sandbox in `narrator_streaming` (siehe [M2](../abnahme_272/M2_ABNAHME_272.md)) |
| [1b9b376e](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/1b9b376ee5498b3ca301fe0d2b419d9e3c73e401) | Reviewkorrekturen, erste und zweite Runde: Engine-Autorität, Geheimhaltung, Projektion, Host-Integration; neue und geschärfte Tests (Liste in der [Gesamtabnahme §3](../AVERETH_275_UI_E0_E10_GESAMTABNAHME_UND_INSTALLATION.md#3-adversarialer-regressionsreview-vor-dem-push)) |
| [d398bba3](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d398bba37d43e8c9090fc3839623c9c0dcb027d1) | nur Werkzeuge: Hostprüfungen der Korrekturen in `hub272`, `ops273`, `people275`, `growth274`, `travel271`; fehlende Bedienelemente als eigene Fehlprüfung; Wartestelle nach dem Swipe; Startschutz in `run_c.mjs` |
| [d853050e](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d853050e2a9e570df936bcdc0dec2921d8ea023a) | Reviewkorrekturen, dritte Runde: Wiederholung beim Lernen nach dem Gegenprüfer, keine Partytaktik für einen toten SC, Mengenregel der Übergabe als reine Funktion; **Endstand .275** |
| [588de253](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/588de2532e54d43280f88366f7afe8065c9933c4) | nur Tests: der Projektionstest zählt die Faltungen der Zugkarte ab Nachricht 0; die Absprachen im E10-Geheimhaltungstest sind die der Person mit jemand anderem |

Produktstand .275 = [d853050e](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d853050e2a9e570df936bcdc0dec2921d8ea023a), Version unverändert 4.3.0-c.6.6.275; Branch-Kopf [588de253](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/588de2532e54d43280f88366f7afe8065c9933c4) (nur Tests, Produkt identisch). Diffs: [.274 → .275](diff_274_275.diff) (Produkt, Tests, Werkzeuge) und [nur die Reviewkorrekturen, 8deac0ba → 588de253](diff_review_fixes.diff).

## Umgesetzt

**E10 – Personen der Szene (F9).**
- Eine Karte je Person oder Kreatur mit nur dem, was der Spieler weiß, so wie HUD und `#npc` es zeigen: die Szenenbezeichnung, die Tätigkeit aus dem HUD, Abstand, Aufmerksamkeit, Partystand, offene Absprachen und Schulden zwischen Alaric und ihnen (`agreementsWith`) und die letzten gemeinsamen Momente aus Alarics Erinnerung.
- Nie gezeigt werden Werte, Besitz, Haltung, geheime Fakten oder Anker. Ein Test ändert genau diese Speicher (Haltungsrelation in beide Richtungen, gehaltene Objekte, Ankerfakten, Erinnerungen und Fäden der Person) und verlangt dieselben Karten.
- Die Sprünge einer Karte sind die vorhandenen Aktionen:
  - „Ansprechen…“ setzt eigene Worte mit genau dieser Person ins Eingabefeld, im Muster `(Target: label, id.)`, das der Planner liest.
  - „Handel“ öffnet den Handelsbereich mit dieser Person.
  - „Geben…“ öffnet das Inventar mit dieser Person als Empfänger.
  - „Angreifen…“ markiert das Ziel unter „Kampf beginnen“. Das ist noch kein Angriff; ein schon gewählter Angriff folgt der Marke. Gegen eigene Gefährten und im laufenden Kampf wird es nicht angeboten (F3).
  - „Einladen“ ist die Anfrage der Party: Die Person entscheidet (`party_decision`), die Engine prüft.
- Bereich „Party“: Das Bezahlen einer Forderung fragt in derselben Zeile ein zweites Mal, weil Geld abfließt. Die jedem Gefährten angerechnete Auftragsarbeit wird angezeigt (`quest.party_work`). Warten, Folgen, Entlassen und Auflösen bleiben Organisation.

**Reviewkorrekturen.** Was der adversariale Review in .272–.275 bestätigte, ist im Endstand behoben, jeweils mit einem Test, der vorher rot und danach grün ist. Die Liste mit Befund, Bestätigung und Nachweis steht in der [Gesamtabnahme §3](../AVERETH_275_UI_E0_E10_GESAMTABNAHME_UND_INSTALLATION.md#3-adversarialer-regressionsreview-vor-dem-push).

**Spielmechanisch relevante Punkte** (Masterplan §5.7):
- E10: keine. Kein Klick schafft Zustimmung, Wissen oder eine Bindung. Die Karten lesen nur, was der Spieler schon über HUD und `#npc` sehen kann.
- Reviewkorrekturen: Die Systemaktion `#take` (F2) ist enger gefasst. Bei anwesendem Händler oder Verkäufer und bei Gegnern in der Nähe nimmt Alaric Dinge im Freitext; was er selbst abgelegt hat, nimmt er weiter sofort. Der [Kanon §9](../../02_DESIGN_KANON.md#9-ui-und-technische-komfortprinzipien) ist nachgezogen. Sonst ändern die Korrekturen nur Bedienwege und Anzeige.

## Prüfung

| Prüfung | Ergebnis |
|---|---|
| Node-Suite (.275, 7348dc67) | 3781/3782: ein zeitabhängiger Fehler von UI-1 Fall 45, siehe unten |
| Node-Suite (Endstand d853050e) | 3806/3806, ebenso auf dem Branch-Kopf 588de253 |
| Historisches Replay (2235 Fälle) | 0 nicht akzeptiert |
| Modernes Replay (298 Fälle) | 0 geändert |
| UI-Tests (`tests/ui`) | 104/104 (13 Dateien), davon neu `e3_hub` |
| Hostabnahme ST 1.19.1, alle 32 Modi und Revisions-Smoke (Endstand) | bestanden bis auf die fünf veralteten Prüfungen und zufällige Autosave-Seitenfehler; zwei Modi nachgelaufen ([Gesamtabnahme §4](../AVERETH_275_UI_E0_E10_GESAMTABNAHME_UND_INSTALLATION.md#4-gesamtabnahme-auf-275)) |

**UI-1 Fall 45.** Der Fall vergleicht die Events zweier Extraktionen derselben Antwort. `extract.applied` trägt die gemessene Dauer der Extraktion in Millisekunden. Unter Last unterschieden sich die beiden Lesungen nur in dieser Zahl (0 gegen 1 ms). Das passiert seit .271: 1 von 30 lokalen Wiederholungen auf .271 kippte. Der Vergleich nutzt jetzt `normalizeEvent` der Replay-Prüfung. Es lässt genau die benannten Diagnosefelder weg (`ms`, `version` von `extract.applied` und `cmd.interpreted`; `ms` von `extract.failed`), sonst nichts; das belegt die Replay-Prüfung A1. Danach bestanden 25 von 25 Wiederholungen. Am Produkt ändert sich nichts.

**Proben** (`e10_people`, `e10_party_pane`): Eine Karte hat nur die erlaubten Felder, die Bezeichnung der Szene sowie Absprachen und gemeinsame Momente wie `#npc`. Verborgene Fakten, seine Haltung, Werte, Besitz und Anker einer Person ändern nichts an den Karten. Die Sprünge sind die vorhandenen Aktionen: Handel nur mit einem Handelspartner, Einladen nur, wo `#party` es anbietet, kein Angriff auf einen Gefährten, im laufenden Kampf keine Sprünge. „Ansprechen“ setzt eigene Worte mit genau dieser Person; ein schon getippter Text bleibt vorn. Ein toter Alaric hat keine Partysteuerung.

**Hostabnahme im Einzelnen** (ST 1.19.1, isolierte Sandbox, Mockprovider): siehe [Gesamtabnahme §4](../AVERETH_275_UI_E0_E10_GESAMTABNAHME_UND_INSTALLATION.md#4-gesamtabnahme-auf-275). `people275` prüft im echten SillyTavern 48 Punkte: Karten, Sprünge ohne Event und ohne Aufruf, die Einladung als Anfrage, die Marke, der ein gewählter Angriff folgt, und dass ein offener Hinweis von „Kampf beginnen“ Systemaktionen und Rast vor dem Schreiben anhält.

**Screenshots:** [Personenkarten, 1180 px](shots/people275_present_1180.jpg) · [dieselben, 760 px](shots/people275_present_760.jpg) · [„Angreifen…“ markiert unter „Kampf beginnen“](shots/people275_attack_marked_1180.jpg) · [Charakter mit Lernen](shots/hub272_sheet_1180.jpg) · [Aufträge](shots/hub272_quests_1180.jpg) · [Übergabe mit Empfänger](shots/ops273_give_1180.jpg) · [Wege & Ziele im Dungeon](shots/travel271_panel_inside_1180.jpg)

## Bekannt und offen

- Die Bestätigung beim Bezahlen einer Partyforderung ist im Host nicht durchgespielt: Kein archivierter Spielstand enthält eine noch offene Forderung (in s08_handel zahlt der Schalter Ossens Anteil von 165 cp schon bei der Abgabe). Geprüft ist sie in `e10_party_pane` auf einer Kopie mit derselben Forderung als unbezahlt, über einen minimalen Ersatz der Elementaufrufe: Zeile mit „Abbrechen“ im Fokus, nichts gesendet, keine zweite Zeile, „Ja, zahlen“ sendet genau `#party pay <Forderung> 165`, eine geänderte Revision dazwischen sendet nichts. Rot auf .274 (3/3), grün auf .275.
- Offene Punkte aus dem Review: [Gesamtabnahme §9](../AVERETH_275_UI_E0_E10_GESAMTABNAHME_UND_INSTALLATION.md#9-bekannt-und-offen).
- Persönlicher Spieltest und Produktfreigabe stehen aus.
