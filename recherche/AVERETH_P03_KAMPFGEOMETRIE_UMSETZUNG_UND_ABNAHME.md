# Avereth – P03 · Umsetzung und Abnahme

**14.12.2026 · Engine `4.3.0-c.6.6.290` · [Fachplan einschließlich GPT-Präzisierungen und Nutzerentscheidungen](AVERETH_P03_KAMPFGEOMETRIE_FACHPLAN.md)**

## AP0 · Technischer Abschluss der übernommenen .289

Auf `experiment/211-openrouter-helper-single-runner` und dem unveränderten Architekturzweig stand bereits [d53ae656](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d53ae6560809d10810da9ed609369e98f4ad0b34). Die dokumentierte Referenz `b4abc8ab` ist der Ausgangspunkt der Währungsumstellung. Im übernommenen Baum nennen beide Referenzdateien `b7e4dc9a`. Die Kette führt über `720e7466` (erste Goldreferenz, 1.348 Batch-Fingerabdrücke) und sieben einzeln geprüfte Korrekturen dorthin. Ein erneuter Vergleich in alter Währung hätte andere Änderungen mitgezählt.

- **Batch** · 2.235 Aufzeichnungen, 704 Unterschiede. Zu den 447 schon belegten Ausgaben kamen 257 Einzelprüfungen (163 mechanisch, 62 Protokoll, 32 Diagnose). Geprüft wurden Eingabe, gefalteter Vorzustand, erste Abweichung und Folgebuchungen. Beispiel `b18-rogue#293` – durch N10/PER überlebt die Schildkröte Piercing Thrust mit 3 HP. 115 XP und Beute entfallen folgerichtig. Bei `b16-rogue-sale#78` belegt die Antwort ein Gesamtgebot von 17 Gold für vier Pelze und neun Fänge. Es bleibt bis zur Zustimmung offen. Die zugehörige alte Testannahme fiel nach dem Referenzwechsel auf und wurde in AP5 korrigiert.
- **Modern** · 298 Aufzeichnungen. 19 offene Fälle (13 mit Weltänderung, sechs reine Ausgaben) und der geänderte bekannte Fehlerfall `vale-242#34` separat nachgeprüft. Dort sind zwei MEDIUM-Angaben beim Eintritt ausdrücklich belegt, das Weltergebnis bleibt gleich. 207 reine Promptänderungen, 49 reguläre Einzelannahmen, Fehlerfälle gesondert geführt. Die Klassifikation von `vale-242#24` und `#34` sowie neun unvollständige Altaufzeichnungen bleiben erhalten.
- **Nachweis** · [Prüflisten 2e38a8bd](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/2e38a8bd626ff7628bb1faacfbf4842bb7417020), beide Vergleiche ohne offene oder veraltete Belege. Erst danach Rebase auf `d53ae656` und [Abschluss fdfc745a](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/fdfc745acd35513625666b01317acaa6e5e069c5) vor AP1. Drei Referenz- und Foldprüfungen bestanden.
- **Prüfumgebung** · Erster Release-Lauf mit 538 Dateien und 4.880 von 4.900 grünen Prüfungen. Die 20 Browserprüfungen scheiterten zunächst am fehlenden Playwright-Browser. 19 bestanden beim ersten Nachlauf, der verbleibende Handelsfall mit dem zum Projekt passenden Chromium 151. Der isolierte ST-Lauf erreichte damit 77/77 nach einem HTTP-Fehler im ersten Browserlauf. Die vollständige gemeinsame Wiederholung folgt unten für .290. Keine neue Architekturserie, kein Merge.

## Was sich im Spiel ändert

**AP1 · Rechte und Kampfverlauf (`e7935203`).** `combat_roles.js` trennt gemeinsamen Einsatz und aktuell verfügbare Partner. Es zählen tatsächliche Teilnahme, Hilfe und deren Verlauf. Die Position allein gewährt weder XP, Vergütung, Beute, Questarbeit noch Gruppenbefehle. Eine ausgeschiedene Person kann für bereits erarbeitete Ansprüche maßgeblich bleiben. Für Flucht, Kapitulation, Teilfrieden und Ende gelten die bisherigen Zuständigkeiten. 57 gezielte Prüfungen vor Umstellung der Geometrie.

**AP2 · E1 und E2 (`e7b68b7b`).** Jede neue Begegnung des aktiven Spielpfads hat eine gemeinsame Linie. Mehrere Figuren dürfen zusammenstehen. Für beliebige Paare liefert `relation(line, von, zu)` die gerichtete Differenz, den absoluten Schrittbedarf und das Band. 0/1/2/≥3 entsprechen ENGAGED/SHORT/MEDIUM/LONG. Vier auf drei ist ein Schritt, beide Plätze liegen in LONG. Nur der Gehende verliert seine Deckung. Die Szene vor einem Kampf behält ihre belegten Bänder. Eintritt, Formation und P05 achten auf eigene Seiten und tatsächliche Helfertaten. 94 gezielte Prüfungen.

Ein Schritt näher verkürzt die wirkliche Entfernung. Zurückweichen vergrößert sie zu einer zulässigen Referenz, die vorher weniger als drei Schritte entfernt war. Keine Startwand. Ohne Ziel entscheidet die eindeutige sichtbare Gegnerseite, bei zwei möglichen Seiten der Spieler. Aus reinem Kontakt gilt die Grundrichtung. Zwei legale Schritte in derselben Richtung ergeben einen Kampfsprint als ganzen Zug. Ein weiterer Rückschritt bei LONG bleibt gesperrt. Flucht und Verfolgung behalten ihre eigenen Entscheidungen und Würfe.

**AP3 · Aktionsauflösung (`b70d122c`).** Schrittziel, absichtlich fehlender Fokus, Wegwahl und Angriffsanker sind getrennt. Ein Anker folgt der Figur, ein festes Band verlangt zusätzlich die passende Lage derselben Figur. Reihenfolge und schnellere Beteiligte entscheiden über die tatsächliche Reichweite. Ein schon hergestellter Kontakt erzeugt keinen Nullschritt. Ein abgelehnter eigener Zug kostet nichts, bereits ausgeführte fremde Züge bleiben bestehen. ENT-421 erlaubt nur die tatsächlich annähernde normale Bewegung bei ausschließlich fehlender Reichweite. Eine leere, zielfreie Nahfläche genügt dafür nicht. 225 gezielte Prüfungen.

- **GPT-P03-01** · Echter Hinterhalt behält genau eine Opening Action. Sonst entscheidet Initiative. Ein verborgener Angreifer wird mit dem ausgeführten Angriff auf Alaric sichtbar.
- **GPT-P03-02** · NPCs beurteilen Zielwahl, Erreichbarkeit, Sprint und Rückzug aus dem tatsächlichen Paarabstand.
- **GPT-P03-03** · Volle Deckung sperrt direkte Wahl. Physische Nebenwirkung eines zulässigen Wurfs im selben belegten Bereich bleibt möglich. Einzelangriffe treffen weiter ihr Ziel. Nahflächen prüfen den Platz des Handelnden, Bandflächen das Wirkungsband auf beiden Seiten. Bewusst anvisiertes friedliches Wild aktiviert die passende Population nach User31. `impactLine`, `areaCaught`, `caughtBy` und die Trefferprüfung trennen Position, Wirkungsform und zulässige Betroffene. Eine spätere Richtungsbegrenzung kann das Vorzeichen verwenden. Keine neuen Formen, Skills oder Balancewerte.


## AP4 · Übergabe an die Bühne

Produktpfade relativ zu `avereth-engine/`. [`src/ui/model/combat_view.js`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/70ccd880f0540d31bc3fb5afec30905bd0d2bec3/avereth-engine/src/ui/model/combat_view.js) bietet drei reine Sichten. AP4 `847fedf6`, 72 gezielte Prüfungen. Die bestehende Bedienung nutzt dieselbe Mechanik über `action_input.js`, `action_composer.js` und `combat_line.js`.

| Aufruf | Verwendung |
|---|---|
| `combatView(state, revision, content, {relativeTo})` | Phase, Begegnung, Szene, Runde, Zugfolge und aktuelle Figur. `figures` liefert Rolle, Zustand, Platz `x`, gerichtetes `dx`, Schritte und Band zur sichtbaren Bezugsfigur (Standard PC), Deckung, Pools und Initiative der Kampfbeteiligten. `menu`, `line` und `party` liefern Auswahl, begrenzte Übersicht und letzten bekannten Begleiterstand. Vor Aufstellung können Platz und Richtung fehlen. |
| `preview(state, revision, content, draft)` | Entwurf mit `base_revision`, `encounter`, optional `scene` und `selection`. Antwort `choose`, `refused`, `approach_only` oder `legal`. Je nach Fall Optionen, Richtungen, Bänder, Wirkungsort und mögliche Ziele, Wege, Kosten und vorher handelnde Figuren. Keine Schadens- oder Todesprognose. Ein Nachschritt steht unter dem Vorbehalt des fortdauernden Kampfes. |
| `resultView(state, revision, {events, opened, previousRevision})` | Gefalteter Zustand und Beleg genau einer gebuchten Nachricht, bei NPC-Eröffnung mit `opened`. Initiative und zeitlich geordnete Eintritte, Wege mit `from/via/to`, Aktionen, Kosten, Munition, Einzeltreffer mit HP und Abschluss. Bereits gezeigte Vorläufe überspringen. Ohne Beleg keine Animation. |

Die künftige Bühne muss für Figur, Liste und Tastatur denselben Entwurf führen. Bei `move` benennt `target` die Bewegungsreferenz, beim kompakten Angriff `move_target`. Ausdrückliches `null` bleibt zielfrei. `direction` bezeichnet mit `left/right` den tatsächlichen Weg. Im Entwurf bezeichnet `band` die feste Wahl, im Planner `expected_band`. Beim Absenden erneut validieren. Die Anzeige übernimmt die gebuchten Ergebnisse. Sie muss bei Swipe, Edit, Regenerate oder Laden überholte Entwürfe und Animationen verwerfen und Timeline-Schlüssel aus Revision, Begegnung und laufender Nummer nur einmal spielen. Die Schnittstelle selbst betreibt keinen Abspieler.

## AP5 · Prüfmatrix und Befunde

Die Nummern verweisen auf [§9 des Fachplans](AVERETH_P03_KAMPFGEOMETRIE_FACHPLAN.md). Neue Nachweise in [`tests/v4/p03_geometry.test.js`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/70ccd880f0540d31bc3fb5afec30905bd0d2bec3/avereth-engine/tests/v4/p03_geometry.test.js) ergänzen die nachstehend benannten Regressionen. Die Zählungen der Teilprüfungen überschneiden sich.

| Bereich | Geprüfte Wirkung und zugehörige Proben |
|---|---|
| G01–05 | Verschobener Ursprung, zwei Seiten, bewusste Zielfreiheit, zwei Späher am selben Platz, Rückzug −3 → −4 → −5, acht Schritte Abstand, Deckungsverlust trotz LONG → LONG. `user29_ap1_movement` und `user29_ap1_party_line`. |
| G06–09 | Vor der Wave zu A gehen erreicht B allein in MEDIUM. In umgekehrter Reihenfolge liegen beide in SHORT. Charge, feste Bindung und Anker, Kosten und Ablehnung, Initiative vor dem Zug. `user10_phase208`, `u28_band_scene`, `mechnt_charge`, `naturtest_hud_matrix` und `combat_targets`. |
| G10–12 | Szene, Sprint, verdeckte Beteiligte, Eröffnung, Deckung, Jagd und Kollateralwirkung. `combat_start`, `b278_camp`, `c66` bis `c667`, `design148_combat` und `user31_minipatch`. |
| G13–17 | Eintritt und Initiative, P05 und echte Hilfe, Ende der Teilnahme, Belohnung, offene Abreden, Flucht und Kapitulation. `k279_party`, `k279_reach`, `user29_ap1_helpers`, `r277_party_share`, `r280_party`, `r281_combat_choice` und `patch4`. Eine reine Zusage setzt Hild im Test auf −1, eine passende Nahkampftat auf +1. Beides begründet keinen Partyanteil. |
| G18–20 | User22 vor Nachricht 27 mit Dole und Hild. Der Schritt nach links und die Wave treffen nur A. Hild sprintet, B hat noch 5 HP. In Runde 3 ist Alaric dran. JSON-Read-back und Fold liefern denselben vollständigen Zustand und Folgezug. Vor dem Eintritt fehlt Hild. Getrennt geprüft wurden verdeckte Figuren, der bereits gezeigte Vorlauf, veraltete Entwürfe, Revision und die Bedienung der bestehenden HUDs. Die grafische G20-Abnahme bleibt dem UI-Auftrag vorbehalten. |

**Replay gegen `d53ae656`.** Die [Einzelbelege](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/70ccd880f0540d31bc3fb5afec30905bd0d2bec3/avereth-engine/tests/replay/reference) halten die erste Abweichung und ihre Folgen fest. 162 Batch-Ausgaben erhielten exakte Fingerabdrücke. In fünf davon änderten sich HP.

| Fall | Erste relevante Änderung und Folge |
|---|---|
| `b17-warrior#233` | Cleave erreicht nach dem Schritt beide Gegner. Alaric endet bei 214 statt 232 HP und 75 STA. |
| `b19-warrior#189` | Drei Gegner im Wirkungsbereich. Alaric endet bei 206 statt 218 HP und 90 STA. |
| `b17-rogue#181` | Razor Cut bleibt einzeln. Zwei weitere Käfer erreichen Alaric für ihre Gegenangriffe. Er endet bei 184 HP. |
| `b18-rogue#141` und `#143` | Annäherung und tatsächliche Reichweite der Schildkröten. Die Gegenangriffe lassen 95 statt 109 bzw. 94 statt 101 HP. |

**Korrekturen vor Abschluss.** Tote oder unlokalisierte Zuschauer erhalten keinen erfundenen Platz. Szenenpositionen von Zuschauern bleiben der Szene zugeordnet, jede Kampfposition bleibt durch die Zuständigkeitsprüfung geschützt. Bei `b18-warrior#303` bewegte der Ersatzpfad für alte Eingaben ohne Linie irrtümlich einen weiteren Eber. Der frühere Einzelbezug wurde für diese Aufzeichnungen wiederhergestellt und an `#213` und `#303` exakt nachgeprüft. In `heron-250#121` fehlte Platz 0 im Bewegungssatz vor dem Biss. Die korrigierte Erzählerreihenfolge ist im Einzelbeleg enthalten. Kein Annehmen unbekannter Weltänderungen per Regel.


**Abschlussprüfung auf [Produkt 70ccd880](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/70ccd880f0540d31bc3fb5afec30905bd0d2bec3).** Der erste P03-Lauf brachte 16 rote Prüfungen. Nach den Korrekturen bestanden 243 gezielte Prüfungen. Ein weiterer Lauf wurde nach einem Widerspruch zur leeren Nahfläche abgelöst, die 15 Zieltests bestanden anschließend. Im vollständigen `npm run test:release` am festen Produktstand liefen 539 Dateien, 4.913 von 4.914 Prüfungen direkt grün, keine übersprungen. Der Gesamtbefehl meldete wegen T10 einen Fehler. Beim Wiederaufbau eines Chats mit 5.041 Nachrichten lag ein Zeitabschnitt unter paralleler Last bei 414,6 ms. Der isolierte Nachlauf derselben Datei bestand mit 81,5 ms beim längsten Abschnitt (Grenze 200 ms) und 0,072 ms medianer Aktualisierung. Kein Grenzwert wurde verändert.

Beide Korpusvergleiche liefen am Produktstand durch. Batch 2.235 mit 162 Einzelannahmen. Modern 298 mit 105 reinen Planner-Promptänderungen und acht Einzelannahmen. Keine offenen oder veralteten Fälle, kein veränderter bekannter Fehler. Die abgesicherte Fortschreibung lief auf einer isolierten Kopie desselben Commits, damit der Release-Lauf weiter gegen .289 prüfte. [Referenzcommit 8208bb43](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/8208bb43d3c0921195dd02d8ecc19f052f471c28) enthält die neuen Referenzen, geleerte Prüflisten und den zusätzlichen Chromium-Test `hud01_approach` für beide Seiten im laufenden User22-Kampf. Sieben Nachprüfungen einschließlich der getrennten Auswahl von Weg und Wellenziel bestanden.


**SillyTavern 1.19.1 in markierter Sandbox.** `npm run smoke:st:check` und `npm run smoke:st:isolated`, Node 24.22.1, Chromium 151, lokaler Mockserver. Keine kostenpflichtigen Aufrufe, keine Naturserie oder Installation beim Nutzer.

- `campaign_current` auf dem Abschlussstand **78/78**. Neue Kampagne, Hild, Kampf, Speichern, Rücklesen, Laden, Fortsetzung, Swipe und zurück, Regenerate und Edit. Der Test unterscheidet den unzulässigen Nullschritt im Kontakt von einem legalen zielfreien Rückzug.
- `hud_matrix` zunächst **94/98**. In zwei SHORT-Fällen hatten schnellere Gegner bereits Kontakt hergestellt. Die Erwartung prüft jetzt den vorausgegangenen Schritt genau dieses Gegners und den gebuchten Angriff ohne zusätzliche Bewegung. Außerdem fehlten beim ersten Swipe die erwarteten Aufrufe und ST meldete einen veralteten Speicherstand (`Stale chat snapshot`). Gezielter Nachlauf **39/39** mit den beiden Fällen, allen drei Eingabewegen des MEDIUM-Vergleichs und Revision. Der Swipe erzeugte eine zweite Antwort, genau `narrator/extract`, identische Buchung, keinen Seitenfehler. Für die Kombination im langen Matrixlauf bleibt ein Timingrisiko.

- `line279` auf User22 M43 zuerst **47/49**. Die alte Erwartung setzte die Aufstellung vor User29 P05 voraus. Direktes Nachspielen auf `d53ae656` und `70ccd880` ergab in beiden Fällen dieselbe Folge. Der Chief sprintet auf 0, Alaric weicht nach dem Angriff auf −1 zurück, der Chief folgt einen Schritt und trifft in Runde 2 Alaric. Alle drei stehen danach gemeinsam auf −1. Der Hosttest prüft auch den Zwischenplatz, die Darstellung auf breitem und schmalem Bildschirm, Zielmarkierung, Doles Taktikentscheidung und Reload. Nachlauf **49/49**.

## Stand für den Gegenreview

[Produkt und geprüfte Fingerabdrücke 70ccd880](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/70ccd880f0540d31bc3fb5afec30905bd0d2bec3) · [regulärer Abschluss 03e9c921](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/03e9c9214d5829ba8d0381179cf99a1036cd73d6). Seit dem Produktcommit änderten sich ausschließlich Referenzdaten, Prüfungen und deren Dokumentation. Der Architekturzweig bleibt auf `d53ae656`.

[Kanon §5](../02_DESIGN_KANON.md#5-kampf-und-progression) und [Register ENT-463](../ideenregister/REGISTER.md#ent-463) und [ENT-464](../ideenregister/REGISTER.md#ent-464) enthalten die beiden Entscheidungen. Die Zurückstellung ist beendet. ENT-310 beschreibt die passive Übersicht des bestehenden HUDs. Die künftige Bühne richtet sich nach dem [Nutzerfeedback](AVERETH_UI_UX_LABOR_CODEX/USERFEEDBACK_01.md). Ihre Ausgestaltung und die persönliche Spielabnahme stehen aus.
