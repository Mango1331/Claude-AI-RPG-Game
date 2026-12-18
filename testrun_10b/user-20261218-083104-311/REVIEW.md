# U36 – Persönlicher Usertest .311: GPT-Review und Feinschliff-Sammlung

**18.12.2026 · Glassmere, Warrior Alaric Red · bis M60 · A0 .311.** [Quellenmanifest](MANIFEST.md) · [Feedback 1](feedback/01.txt) · [Feedback 2](feedback/02.txt) · [Feedback 3](feedback/03.txt).

**Nutzerentscheidung nach dem Review:** Befunde und Spielgefühl zunächst aus weiteren natürlichen Usertests sammeln. Erst anschließend einen zusammenhängenden mittleren bis größeren „Kleinigkeiten“-Patch beauftragen. Kein isolierter Sofortpatch, keine neue Architektur-, Produkt- oder persönliche Installationsfreigabe. Balancing und neue Mechaniken separat anhand des Adventure Simulation Labs untersuchen. Dieses Dokument ist ein Sammel- und Prüfstand, kein Implementierungsauftrag.

## 1. Technischer Spielverlauf und Gegenprüfung

30 Spielereingaben (26 mit `turn.begun`, vier Attributzuweisungen), 61 Chatnachrichten M0–60, 460 Events in 44 Exportblöcken, alle Eventblöcke identisch mit dem Chat. 08:31–08:59 MEZ (Zeitstempel; tatsächliche Bedienung/Reviewpausen nicht isoliert). GLM-5.3-Flash low; ST 1.19.1. Produktreferenz A0 [5beeb9e7](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/5beeb9e77a235e91e4f35de2025a620cbb541d66), Build im Export .311; exakter lokaler Installations-SHA nicht belegt.

Warrior (Quick Slash + Cleave), Gildenregistrierung 20 Gold aus 50, Annahme der Glimmer Queen, Reise, vier Dungeonabschnitte, drei siegreiche Begegnungen (vier Beetles, ein Ooze, Queen), Rast, Rückreise und mechanische Gildenabgabe. XP 990 + 450 + 1800 + 1688 = 4928, Stufe 10/F, 175 Gold (30 + 145), am Bossende 13/115 HP, keine weitere Heilung im Kampf. Stufe 10 wird erst mit der Auftragsabgabe erreicht. E-Aufstieg, Handel und Bestandswechsel nicht gespielt; keine Schlussfolgerung zu deren Zuverlässigkeit. Der Spieler hat keinen Tod/Rücksprung erprobt.

### Performance und Modellpfade

| Messung | Ergebnis |
|---|---:|
| Engine-Verarbeitung, 30 Eingaben | Ø 15,42 ms, Maximum 27 ms |
| Normale Vollnarration N + X, 13 Fälle | Ø 24,17 s; Median 24,01 s; 15,10–39,22 s |
| Narrator | Ø 16,31 s |
| Extractor | Ø 7,86 s; 13/13 applied, 5 einzelne Deltas abgewiesen |
| ST-Requestzählung | 30: 13 Narrator + 13 Extractor + 3 Kurzkommentare + 1 Passivbenennung |
| Eingaben ohne Modellaufruf | 14/30; 13 Vollnarrationen und 3 Kommentar-Eingaben |
| Erster Gildenbesuch/Board (M5) | 5 Quest-created in Engine-Gesamtschritt 15,7 ms; keine isolierte Generatorzeit |

Laufzeiten erfassen die protokollierten Phasen, nicht verlässlich jede UI-/Wartezeit bis zur nächsten möglichen Eingabe. Kein Vergleich auf identischer Hardware/Szenario; 30-s-Zielwert aus Nutzerdiskussion dient nur Orientierung. Alle Extractor-Aufrufe erfolgreich, kein Planner-Request in dieser Aufnahme. Keine eigene Browser-, Replay- oder Testausführung.

### Kampfnarration: konkret beobachtete Fälle

| Nachricht | Befund |
|---|---|
| M17/M19, M27/M29 | Ambush mechanisch; Siege mit kurzem Kommentar (4,053 bzw. 4,459 s), kein Extractor |
| M43/M45 | Queen-Runden 1/2 rein mechanisch |
| M47 | Runde 3; Boss unter 50 % HP: `combat_cue.reason=social`, `champion`-Beat, N 11,856 + X 3,241 s, X ohne Deltas |
| M49 | Runde 4; 13/115 HP, `peril`-Beat, Engine 20 ms, Kommentar-Timeout 15.000 ms, Ergebnis dennoch mechanisch veröffentlicht |
| M51/M52 | Runde 5, Sieg, Growth-Angebot und Dungeonabschluss: vollständige Narration, zusätzlich Aufruf zur Passivbenennung; X ohne Deltas |

Codeabgleich `src/v4/combat_director.js`: Adaptive A (lokal), B (Kurzkommentar, 1 Request, kein X), C (Vollnarration mit X); `socialBeat` hebt Boss-`champion` auf social, `peril` bei 25 %, `COMMENT_TIMEOUT_MS=15000`. Boss ist kein intelligenter Gegner: Glimmer Queen `sapient:false`. Fehler ist nicht die reine Schadensrechnung, sondern die Wartezeit des optionalen Kommentars. Exakter sichtbarer Animationsbeginn mangels Browsertrace nicht messbar. 

### Schleichen und Annäherung

M14 Eintritt Beetles mit Stealth AGI 5/PER 5, 50 %, Wurf 40, Erfolg; M15 vier Positionen MEDIUM→SHORT, kein `encounter.started`, kein neuer Stealthcheck, trotzdem N+X 16,586 s. M17 erst Bewegung + Cleave mit `encounter.started`, Opening Ambush und korrektem garantierten kritischen Angriff; gegnerische Folgezüge. M24 Ooze Stealth 73,68 %, Erfolg, M25 Annäherung N+X 18,438 s, M27 Ambush. M38 Queen Stealth 76,19 %, Wurf 86, fehlgeschlagen (aware); M39/M41 Position/ Sprint N+X 17,212 / 24,006 s, M43 erster Angriff ohne Ambush. Insgesamt rund 76,24 s Modellzeit in vier reinen Positionsaktionen. Kein mechanischer vorzeitiger Kampfstart in diesem Run. Ob die UI davor inkonsistent Opening-Aktionskombinationen anzeigt, bleibt offen.

### Questqualität und Lösbarkeit

M5 Board: `quest.a_slate_crow_in_slatefold` hat DEFEAT 1 slate crow bei Broken Leaves, 30 Gold; Ziel im Zustand vorhanden, Nutzer konnte es dem Aushang nicht entnehmen. `rescue` M5 „Before the fever rises · Moult Shelf“ hat BRING sick gatherer lebend zur Gilde, 135 Gold; Nutzer moniert fehlenden plausiblen Abenteurerbedarf, kein Defekt der Zahlung belegt. `capture` „A living specimen · Starshade“, Bark Walker Stufe 12–14, 525 Gold, BRING; Nutzer kennt keinen Lösungsweg. Code `src/v4/field.js` fieldOptions bietet bei sichtbarem lebendem Auftragstier „Lebend fangen“, `src/v4/field_action.js` fieldEvents: AGI easy check, 10 Minuten, Erfolg setzt custody:pc, `bringEvents` führt Tier bei Reise mit. Es existiert also ein mechanischer Fangweg, keine tatsächliche Fangprobe in U36; nicht mit Schwächen/Surrender verwechseln. Handlungsweg sichtbar machen, Gestaltung/Wert der trivialen Fangprobe später untersuchen.

## 2. Zusammengeführtes Nutzerfeedback und GPT-Empfehlungen

Priorität dient späterer Bündelung, keine unmittelbare Patchfreigabe. „Belegt“ = Event/Code/Log; „Spielerbeobachtung“ = persönlich sichtbar, ohne eigene UI-Reproduktion; „Idee“ = neue Designoption.

| ID | Bereich / Priorität | Beobachtung und Empfehlung |
|---|---|---|
| U36-01 | UI Reise / hoch | Spielerbeobachtung: Zwischen Ende Narration und Weltabgleich springt Bühne kurz zum Ausgangsort, dann zur Ankunft. Übergang/letzten gültigen Zustand bis autorisierter Ankunft halten; PULSE-Abbruch respektieren. |
| U36-02 | UI NPC / mittel | Clerk sieht kampfbereit aus. Glaubwürdig rollenbezogene Zivilkleidung statt generischer Kampfoutfits. |
| U36-03 | UI Figuren / niedrig | Hände unbewaffneter NPCs gefallen nicht; gezielter optischer Feinschliff. |
| U36-04 | Quest-UI / hoch | Slate Crow-Ziel vorhanden, im Aushang nicht verständlich. Konkrete Ziele aller Familien sichtbar machen (nicht nur Verhalten/Atmosphäre). |
| U36-05 | Questdesign / mittel | Sick gatherer plausibler begründen (warum Abenteurer, Gefahr/Entfernung/Hilfe), keine belanglosen Aufgaben. F/E und tatsächlich verfügbare Mechanik maßgeblich; keine neue Questarchitektur. |
| U36-06 | Questdesign / mittel | Live capture ist implementiert, aber Lösung nicht am Aushang erkennbar. Zugang verständlich darstellen; Fangmechanik später sinnvoller (Risiko/Schwächung/Items optional) bewerten, keine ungeauftragte Erweiterung. |
| U36-07 | Positiv | Automatische englische Sätze bei mechanischen Abwicklungen gefallen. Erhalten; keine pauschalen Sprechblasen für Narrator-Dialoge. |
| U36-08 | UI Minimap / mittel, Idee | Nutzer wünscht Ankunft/Anim-Ende ca. 3–5 s vor Abschluss der üblichen Reise-Wartezeit. An Beobachtungen adaptieren, ohne Ankunft vorzutäuschen; bei PULSE nur tatsächlichen Haltepunkt darstellen. Bei schneller Antwort nicht künstlich warten. |
| U36-09 | Stealth / Designidee | Zweiter Check bei näherem Schleichen; Erfolg bleibt unentdeckt, Misserfolg führt mechanisch zu Entdeckung; keine pauschale Zusatzprobe jeder kleinen Animation. Vor Implementierung konkrete Regel festlegen, intelligente Gegner situativ narrativ reagieren lassen. |
| U36-10 | Kampfvorbereitung / hoch | Belegt: einfache HUD-Annäherung/Sprint vor Kampf löst N+X aus, auch bei ahnungslosen Monster-Gegnern. Mechanische Pfade für Positions-/Awareness-Änderung, ohne Erzählerzwang, soweit keine echte narrative Weltreaktion erforderlich ist. |
| U36-11 | Opening / Prüfpunkt | Vermuteter vorzeitiger Kampfstart nicht bestätigt. U36 zeigt korrektes Ambush beim tatsächlichen Angriff. UI-/Aktionsauswahl und erlaubte Kombinationen aus Annäherung+Angriff gezielt prüfen; kein blindes Patchen des Starts. |
| U36-12 | UI Performance / mittel | Allgemeines Ruckeln deutlich besser; Kampfanimationen okay, kurz beim erstmaligen Aufbau neuer Szenen. Nur initialen Aufbau untersuchen; Langzeitperformance noch unbelegt. |
| U36-13 | Skillbalancing / Idee | Basic Attack 5 STA, Quick Slash 5 STA. `content/classes.json`: Basic 4+1,25×STR+ATK, Quick 6+0,875×STR+0,625×AGI+ATK. Bei STR13/AGI16/ATK10 30,25 vs. 37,375 Rohschaden (~24 %). Basic kann bei STR-lastigen Builds stärker sein; Vorteil für Basic über geringere Kosten (z. B. 2–3 STA als Kandidat) mit Simulation prüfen. Keine Wertänderung jetzt. |
| U36-14 | Hybridregie / hoch | Boss-HP-Schwelle löst N+X auch für nicht sapienten Gegner aus (M47). Regel prüfen: einfache und nicht intelligente Gegner mechanisch oder verkürzter Kommentar; vollständige Narration bei tatsächlicher Weltveränderung, Gespräch, relevanten intelligenten Figuren, Growth nur soweit nötig. |
| U36-15 | Hybridregie / hoch | M49 optionaler Kommentar blockiert 15 s (Timeout). Mechanik und Animationsbeginn unmittelbar; optionalen Kommentar nicht zur Freigabebedingung machen, alte Antworten bei Folgeaktion/Swipe nicht falsch einbuchen. |
| U36-16 | UI Popup / niedrig | Spielerbeobachtung: Level „10“ bricht als „1“ / „0“ um. Layout gezielt für mehrstellige Level prüfen. |
| U36-17 | Balance / Beobachtung | Level 1→10 in einem Dungeonauftrag (4928 XP), Bosskampf knapp mit 13 HP; vier Beetles und Ooze früh, 1 h Rast. Gute Stichprobe für gemeinsame F/E-Kalibrierung, noch kein allgemeiner Zielwert; Bossoptionen/Skillwahl/Regeneration untersuchen, wenn Simulation bereit. |

## 3. Sammelstand für späteren Feinschliff

- **Mechanikkorrekturen:** U36-10/11/14/15; U36-09 ist Vorschlag und benötigt Designentscheidung.
- **Questgenerierung/-darstellung:** U36-04/05/06 gemeinsam, bestehende Architektur beibehalten, konkrete lösbare und plausible F/E-Aufträge.
- **UI/Animation:** U36-01/02/03/08/12/16; positives U36-07 erhalten.
- **Balancing:** U36-13/17 als Beleg und Kandidaten an die gemeinsame Simulation übergeben; keine neuen Fähigkeiten oder Balancewerte bereits freigegeben.
- Weitere Userfeedbacks in ihrem jeweiligen Run sammeln und hier bzw. im zukünftigen Sammelauftrag referenzieren. Keine doppelte Befundzählung und keine Wiederholung der früheren Architektur- oder Volltests aus diesem Review.

**Abgrenzung:** statische Code-/Logprüfung, persönliche Sichtbeobachtungen des Nutzers, keine unabhängigen eigenen Produkttests. Keine Produktänderung, keine Abnahme, kein GPT-GO; Nutzer möchte erst weitere Feinschliffe sammeln.
