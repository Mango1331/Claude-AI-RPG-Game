# Avereth – UI-/UX-Designforschung II: Vertiefung, Neubewertung und experimentelle Prototypen (Claude)

**Stand:** 14.12.2026 · **Art:** Forschungsbericht mit bedienbaren Prototypen · **Status:** **ZWISCHENSTAND – auf Wunsch vor dem Abschluss gesichert.** Die letzte Prüfrunde (94 Befunde, Kapitel 9.6) ist erst zum Teil eingearbeitet; wo ein Befund dort einer Aussage hier widerspricht, gilt der Befund. Fortsetzung: [`ARBEITSSTAND_FORTSETZUNG.md`](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/ARBEITSSTAND_FORTSETZUNG.md). **Nicht freigegebene Forschungs- und Designergebnisse.** Nichts hier ist beschlossen. Der Bericht legt kein Zieldesign fest. Kanon, UI-Masterplan, Register und frühere Layoutentscheidungen gelten unverändert, bis du anders entscheidest.

**Produktreferenz:** Entwicklungszweig `experiment/287-architecture-simplification` auf Commit `9bef629d` (Engine .289). Gelesen wurde in einem schreibgeschützten Arbeitsbaum; der Zweig selbst blieb unberührt. Die Prototypen bündeln diese unveränderte Engine.

**Grundlagen, die eigenständig bleiben:** [Phase-1-Bericht](AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md) und [GPT-Review](AVERETH_UI_UX_DESIGNFORSCHUNG_GPT_REVIEW.md) sind unverändert. Wo dieser Bericht ihnen widerspricht, steht es ausdrücklich da.

**Eingehaltene Grenzen:** keine Änderung am Produktzweig, an deiner Spielinstallation, an Mechanik oder Register. Keine kostenpflichtigen OpenRouter-Aufrufe; in den Prototypen gibt es überhaupt keinen Modellaufruf. Keine generierten Bilder. Alle Experimente liegen isoliert im Ordner dieses Berichts.

**Begleitmaterial** im Ordner [`AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/`](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/):
- `prototypen/` – die bedienbaren Prototypen. **Start: `prototypen/index.html` per Doppelklick öffnen.** Kein Server, keine Installation, kein Netz.
- `bilder/` – 29 Aufnahmen aus den Prototypen.
- `werkzeuge/` – Ansichtsmodelle und Bauskript, mit denen die Prototypen aus der Engine neu erzeugt werden können.
- `REGISTER_NEUBEWERTUNG.md` mit `register_details/` und `daten/` – die vollständige Neubewertung des Ideenregisters und der historischen Entscheidungen (Kapitel 2). **Nicht angewendet.**
- `PRUEFPROTOKOLL_GPT_PUNKTE.md` und `QUELLEN.md` – Prüfprotokolle und Quellen (Kapitel 9).
- `ARBEITSSTAND_FORTSETZUNG.md` und `arbeitsstand/` – offener Stand, alle Befunde der Schlussprüfung und die Bausteine des Berichts zum Weiterarbeiten.

---

## Inhalt

0. [Kurzfassung](#0-kurzfassung)
1. [Einschätzung des GPT-Reviews](#1-einschätzung-des-gpt-reviews)
2. [Neubewertung von Register und historischen Entscheidungen](#2-neubewertung-von-register-und-historischen-entscheidungen)
3. [Neue Recherche](#3-neue-recherche)
4. [Visionen](#4-visionen)
5. [Experimente – auch die gescheiterten](#5-experimente--auch-die-gescheiterten)
6. [Bewertung der Prototypen](#6-bewertung-der-prototypen)
7. [Empfehlungen](#7-empfehlungen)
8. [Offene Entscheidungen für dich](#8-offene-entscheidungen-für-dich)
9. [Anhänge](#9-anhänge)

---

## 0. Kurzfassung

> **Zwischenstand.** Der Bericht ist vollständig gegliedert und geschrieben, die Prototypen laufen. Eine abschließende Prüfung über alle Kapitel hat 94 Befunde ergeben. Die Prototyp-Befunde mit Wissenslecks sind behoben, die meisten Textbefunde noch nicht eingearbeitet (Kapitel 9.6, Liste in `ARBEITSSTAND_FORTSETZUNG.md`). Einige Aussagen unten sind daher zu absolut oder in Zahlen ungenau. Die Kernaussagen, Empfehlungen und offenen Entscheidungen bleiben davon unberührt.

**Was du bekommst.** Zu diesem Bericht gehören bedienbare Prototypen, die du im Browser öffnest: `AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/prototypen/index.html`. Sie laufen auf der echten Engine .289 und auf echten Zügen aus User30, ohne Modellaufruf, ohne Server und ohne Installation. Du kannst eine Kampfbühne bedienen, handeln, rasten, aufbrechen, aufsteigen, einen Charakter erstellen und in Büchern blättern. Jede Anzeige ist markiert: Engine, Prototypzug, Fixture oder Demo.

**GPT-Review (Kapitel 1).** Alle zehn technischen Punkte habe ich unabhängig nachgeprüft. Alle zehn stimmen, an drei Stellen ist das Review sogar zu milde. Ein Beispiel: Die Reisezeit ist nicht einmal eine Mindestzeit, sondern eine Pauschale, die für den Nachbarort wie für eine ferne Hauptstadt gilt. Die gestalterische Richtung des Reviews habe ich gebaut und ausprobiert. Sie trägt. In einem Punkt widerspreche ich: Eine anklickbare Kampfbühne ist keine „parallele Kampfsteuerung“, solange alle Einstiege in denselben einen Entwurf und dieselbe Engine-Prüfung münden. Meine Phase-1-Empfehlung „zuerst A+ produktiv“ ziehe ich zurück.

**Register (Kapitel 2).** Alle 205 Einträge und 110 historische Entscheidungen sind neu bewertet und adversarial geprüft. Mit einer großen Oberfläche gewinnen 41 Einträge an Bedeutung, vor allem Welt- und Personenwissen, das die Engine längst hat und der Spieler nirgends sieht. 22 werden einfacher, 7 würden durch ein neues Konzept ersetzt, einer ist in heutiger Form nicht mehr nötig. Automatisch erfüllt wird nichts. Neun Entscheidungen, darunter D1, F3, ENT-310 und ENT-40, würde ich dir zur Neufassung vorlegen, falls du dich für einen Spielrahmen entscheidest. Die übrigen 405 Registerentscheidungen habe ich zusätzlich sichten und gegenprüfen lassen (2.8). 229 davon sind für die Oberfläche wichtig, keine wird durch sie gegenstandslos. Besonders die 31 verworfenen oder ausgeschlossenen ziehen klare Grenzen gegen Scheinmechanik: keine Siegchancen in Prozent, keine Beziehungsbalken, keine Absichtssymbole in jedem Zug, keine Ankunft vor der Erzählung. Sichtung und Prüfer haben 23 Stellen in Bericht und Prototyp gemeldet. Zwei davon waren keine echten Konflikte, die übrigen 21 sind behoben. **Alle Entscheidungen bleiben verbindlich, das Register ist unverändert.**

**Visionen (Kapitel 4).** Vier Entwürfe sind entstanden: Hybrid-Rahmen, Visual-Novel-Bühne, lebendes Diorama und JRPG-Modusbildschirme. Eine Jury mit drei Rollen hat sie bewertet: Spieler, Architektur und Kunst. Meine Synthese nenne ich **„Avereth-Proszenium“**. Ein fester Rahmen mit fünf Konstanten umfasst eine Wechselbühne und eine feste Lesespalte. Rechts steht ein Fokusflügel, der alles, was die Bühne zeigt, auch als Liste führt. Dazu kommen Bücher für Charakter, Inventar, Personen, Chronik und Atlas. Die Erzählung wird zur Stimme, nicht zur Landkarte: Was gilt, zeigt die Bühne. Man liest die Prosa, weil sie das Spiel lebendig macht, nicht um herauszufinden, was passiert ist. Eine Faktenprüfung hat 45 Angaben der Entwürfe an Engine und User30 nachgeprüft. Ein Befund betrifft alle Bühnenideen: In deinem Profil ist Streaming aus. Die Erzählung erscheint im Median erst rund 27 s nach dem Senden. Genau diese Wartezeit kann die Bühne mit Ergebnissen füllen, die schon gebucht sind.

**Experimente (Kapitel 5).** 22 Experimente, davon vier gescheitert und eines nur eingeschränkt brauchbar:
- Freitext ohne Planer funktioniert nicht.
- Die Reisezeit als „Untergrenze“ war falsch.
- Ein Atlas mit allen Wegen gleichzeitig wird als Geografie missverstanden.
- Das Visual-Novel-Leseband zerhackt die Prosa.
- 760 px Breite reichen nur als Rückfall.

Im eigenen Prototyp habe ich außerdem Wissenslecks gefunden und behoben. Das ist der beste Beleg dafür, wie leicht eine neue Fläche Verborgenes verrät. Die späteren Prüfungen fanden dort noch gut ein Dutzend kleinerer eigener Fehler, darunter erfundene Rastdauern, ein Schleichhaken, der nach dem Aufbruch gesetzt blieb, ein Pflichtklick nach dem Sieg und Personen, die verborgen hätten bleiben müssen. Außerdem fehlte der Kampfbühne die Nebenaktion, die der Kanon jedem Zug erlaubt. Alles ist behoben und in Kapitel 5 als Nachtrag beschrieben.

**Empfehlungen (Kapitel 7).**
1. Zielbild ist das Proszenium, ohne Umweg über A+. Ein Rahmen um das echte ST-Chatfenster ist technisch machbar.
2. Die Kampfbühne ist der größte Hebel. Fast alle Daten liefert die Engine schon.
3. Vor jeder neuen Fläche braucht es eigene Spielersicht-Modelle mit Whitelist und Tests.
4. Die Zugphasen gehören sichtbar in den Rahmen, sonst wirkt jede verspätete Buchung wie ein Fehler.
5. Als Nächstes: eine zweite isolierte Prototyprunde mit echten Zeiten und einem Stiltest der Figuren, dann ein Rahmen-Experiment in der ST-Sandbox.

**Gefunden, nicht behoben.** Das heutige HUD zeigt unter „Visible · not in the fight yet“ auch verdeckte Gegner (`hud.js` 326–334). Die Personenkarten (`peopleModel`) filtern verborgene Personen ebenfalls nicht. Die Rollenregel ist in vier Dateien uneinheitlich. Alle drei betreffen Spielerwissen und sind klein; die letzten beiden kamen in User30 nicht vor (Kapitel 7.4).

**Deine Entscheidungen (Kapitel 8).** Die wichtigsten sind E1 (Spielrahmen statt nur Layout A) und E2 (Kampfbühne als Kampfsteuerung). Am besten beantwortest du sie, nachdem du die Prototypen ausprobiert hast.

---

## 1. Einschätzung des GPT-Reviews

### 1.1 Gesamturteil

Das GPT-Review ist eine gute und in den technischen Punkten zutreffende Prüfung. Alle acht Präzisierungen (FP-01 bis FP-08) und beide Registerbefunde (§5) habe ich unabhängig gegen den Code von .289, die Mockup-Quellen und das Register geprüft. **Alle zehn sind bestätigt.** An drei Stellen ist das Review sogar noch zu milde oder ungenau; die Präzisierungen stehen in 1.2.

Die gestalterische Hypothese des Reviews – B als durchgehender Rahmen, C als wechselnde Bühne, D als großer Atlas, Bücher aus A/E – habe ich nicht einfach übernommen, sondern gebaut und ausprobiert. Sie trägt. Ich erweitere sie um drei Dinge, die erst im bedienbaren Prototyp sichtbar wurden (Kapitel 4 und 7):

- **Die Bühne ist die Steuerfläche.** Figuren anklicken heißt Ziel wählen. Das ist keine „parallele Kampfsteuerung“, solange alles in denselben einen Entwurf und dieselbe Engine-Prüfung mündet.
- **Das System ist der Rahmen.** Avereth hat ein kanonisches, privates „System“ (`rules_text.json`, Abschnitt `system`). Damit hat ein Videospielrahmen eine erzählerische Begründung: exakte Fenster sprechen als System, Atlas, Chronik und Personenbuch sind Alarics eigene Aufzeichnungen.
- **Die Zugphasen gehören sichtbar in den Rahmen.** Gebucht, Erzählung, Weltabgleich, gespeichert. Ohne diese Leiste ist jede Animation eine Behauptung.

### 1.2 Technische Prüfpunkte

| Punkt | GPT-Aussage (kurz) | Urteil | Was die Prüfung ergänzt | Folge für die Oberfläche |
|---|---|---|---|---|
| **FP-01** Projektion ≠ Spielerwissen | `createProjection` ist ein Fold-Cache, keine spoilerfreie Quelle | bestätigt | Spielerwissen entsteht nur in den Ansichtsmodellen (`people.js` mit Feld-Whitelist, `dungeon_map.js`, `panes.js`, `travel_options.js`). Zusätzliche Lecks: `knowledgeOf` gibt `claim.truth` heraus; der rng-Seed liegt im gefalteten Zustand (macht PULSE und Reiseereignisse vorhersagbar); `s.places` enthält unbekannte Orte; die Rollenregel ist uneinheitlich (`people.js`, `panes.js`, `hud.js` lesen `occupation` ungefiltert, `hint_slot.js` nur öffentlich oder bekannt). | Jede neue Fläche bekommt ein eigenes Spielersicht-Modell mit Whitelist und Invarianztest (Muster e9/e10). Chronik aus dem Zustand **des damaligen Zuges**. |
| **FP-02** Reisezeit | `arrivalFloor` liefert Mindest-/Basiszeit 15/60 min, keine ETA | bestätigt, **GPT noch zu milde** | Es ist nicht einmal eine Mindestzeit: ein PULSE-Halt bucht die halbe Pauschale, und Alaric kommt nicht an. Die Werte stehen unter `rules.time.engine_clock` und sind als „Prototype C only … no balance“ markiert. 60 min gelten für den Nachbarort wie für eine ferne Hauptstadt. | Keine ETA, keine Ankunftsuhrzeit, keine Distanzbalken. Höchstens „nah“ oder „Reise“ mit dem Hinweis „Engine-Pauschale ohne Distanz“. Mein Prototyp hatte erst „≥ 60 min Untergrenze“ – das war falsch und ist korrigiert (Experiment X8). |
| **FP-03** Zug vs. Erzählung | Nicht alles ist vor der Erzählung entschieden | bestätigt | Vor der Erzählung fest: Würfe, PULSE, Münzen und Waren bei Annahme, Verträge, Aktivitätszeit. Erst danach (Extraktor): Personen, Fakten, Angebote, Ankünfte. Käufe können auch nachträglich gebucht werden (Limit, Kauf nach Ankunft). Vieles ist schon gebaut: `action_status.js`, die settled-Regel in `turn_changes.js`, der Projektionsstempel. | Phasenleiste mit mindestens: gebucht · Erzählung · Weltabgleich · gespeichert. Im Prototyp gebaut (Bild 14). |
| **FP-04** P03 ist kein 2D-System | Relative Bänder, keine XY-Taktik | bestätigt | P03 heißt „Einheitliches relatives Bandsystem“: die vorhandene 1-D-Partylinie (`enc.line`, x −3…3) für alle Kämpfe; rund 80 Stellen nutzen `enc.line` zugleich als Gruppenschalter. Vision C ist für Partykämpfe **heute schon** gedeckt, nur Solokämpfe bräuchten P03. | Zwei Studien trennen: heute (Solo: Bänder zu Alaric; Party: 7-Punkt-Linie) und optionale P03-Skizze. Keine Flanken, keine Deckungsgeometrie. |
| **FP-05** Mockdaten | User30 endete L13/F; Inkonsistenzen | bestätigt, **Goldrichtung umgekehrt** | 130 Gold ist der richtige Fixturewert, falsch sind die 60 Gold – und das auch in v1, nicht nur v2/d3. Weitere Fehler: Klassenwahl gleichzeitig erledigt und offen, MP-Kosten nach Spellweaver unverändert, drei verschiedene HP/MP-Stände, Rangsiegel in d4 widersprechen `rank_power` (Novice=F, Proven=E, Veteran=D). Die Mockup-Inhalte stammen aus den UI-Szenario-Fixtures (`tests/ui/fixtures/scenarios.json.gz`), nicht aus User30. | Alle Prototypen dieses Berichts lesen aus denselben Daten: echte User30-Züge plus klar markierte Fixtures für Party und Rang E. Keine handgeschriebene Zahl. |
| **FP-06** Handel | Anzeige gruppieren, IDs erhalten, revalidieren | bestätigt | `tradeDraft` friert die Auswahl ein und wird dreimal geprüft (Senden, Handler, Buchungsgrenze). Pro Nachricht ist nur **eine** HUD-Auswahl möglich – ein Warenkorb über mehrere Angebote wäre also mehrere Züge mit je einem Erzähler- und Extraktoraufruf. | Mengenwahl je Position, Summe live aus `tradeDraft`, nicht bindende Gebote sichtbar anders. Im Prototyp gebaut (Bilder 09, 10). |
| **FP-07** Pflichtwartezeit / d5 | d5 sperrt die Eingabe gegen UI-02 | bestätigt | Das Produkt sperrt nur Senden und Aktionen, nie das Tippen (`actionStatusView`). Masterplan: „Eingabefeld immer bedienbar“. | Textfeld bleibt in jeder Phase tippbar. Im Prototyp so umgesetzt: Senden ist während einer Kampfwiedergabe gesperrt, der Text bleibt Entwurf. |
| **FP-08** Rote Ist-Smokes | people275 und line279 offen | bestätigt | Beide sind historische Testmodi; seit der Konsolidierung vom 02.12.2026 laufen nur noch `campaign_current`, `trade_hud` und `hud_matrix`. Zuletzt grün in .279/.280. Nirgends als veraltet dokumentiert. | Die Ist-Aufnahmen der Kampflinie nicht als Referenz verwenden, bis die beiden Modi gezielt nachgeprüft sind. Keine allgemeine Reparaturrunde. |
| **§5a** fehlende UI-Einträge | F.1 unvollständig | bestätigt | Das Register hat 28 Einträge (20 UI, 8 UI-I). UI-05 und UI-20 sind stillgelegt, UI-10 bis UI-17 nie vergeben. Es fehlten UI-02, UI-04, UI-06, UI-18, UI-23, UI-27, UI-30. | Vollständiger Abgleich in Kapitel 2 und `REGISTER_NEUBEWERTUNG.md`. |
| **§5b** verkürzte Einträge | UI-21, 22, 25, 26 | bestätigt | UI-21 ist Revisionssemantik („anders erzählen“ vs. „letzte Antwort ersetzen“ vs. sichtbarer Rücksprung), nicht nur ein Abbruchknopf. UI-26 umfasst Gefahrenzeile, Rangaufstieg, Begleiterrang und „F-Gegner halbe XP“. | dito |

Die vollständigen Prüfprotokolle mit Dateistellen liegen in Anhang 9.3.

### 1.3 Die übrigen Punkte des Reviews

| Review-Punkt | Meine Haltung | Begründung aus Prototyp oder Recherche |
|---|---|---|
| §2 Vision A als Journal, nicht als Dauerform | **übernommen** | Die Variante „Erzählung als Buch“ (Bild 26) liest sich schön, versteckt aber die Bühne. Als Chronik und Rückblick stark, als Alltag zu träge. |
| §2 Vision B als Alltagskandidat | **übernommen, präzisiert** | Bei 1600 px trägt der Rahmen. Unter 1100 px muss er auf Reiter umschalten (Bild 27). Die Mitte gehört der Bühne und der Erzählung, nicht den Seitenleisten. |
| §2 Vision C „keine parallele Kampfsteuerung“ | **teilweise widersprochen** | Im Prototyp gibt es drei Einstiege – Figur anklicken, Skillkarte rechts, Ziffer in der Aktionsleiste. Alle füllen denselben Entwurf, alle laufen durch `validateActionSelection`. Das fühlt sich nicht doppelt an, sondern wie ein Spiel. Die Grenze ist: **ein** Entwurf, **ein** Sendepfad. |
| §2 Vision D als Modus, nicht Dauerfläche | **übernommen** | Als Overlay (Taste M) funktioniert der Atlas. Als Dauerfläche wäre er zu groß für die Information, die die Engine hat (kein Koordinatensystem). |
| §2 E/A+ als Vergleich, nicht als Zwischenstufe | **übernommen – ich revidiere Phase-1-D.1** | In Phase 1 hatte ich A+ als produktiven ersten Schritt empfohlen. Nach dem Prototyp halte ich das für einen Umweg: Die Recherche zeigt, dass ein Rahmen **um das echte ST-Chatfenster** (`#sheld`) technisch mittel aufwendig und risikoarm ist. Damit fällt der Hauptgrund für eine Zwischenstufe weg. Entscheidung bei dir (Kapitel 8). |
| §6 Spielmodus statt Panel | **gebaut** | Die Spielfläche ist genau das: fester Rahmen, Hauptfläche wechselt zwischen Szene, Kampf, Handel und Rast. |
| §6 2D-Vertical-Slice | **teilweise gebaut** | Papiertheater-Silhouetten (SVG), Choreografie aus gebuchten Records, Wiederholen ohne Buchung. Keine Sprites – dafür fehlen Assets; freie CC0-Quellen sind in Kapitel 3 benannt. |
| §6 Szenenillustration mit Hotspots | **gebaut** | Brett, Handel, Rasten, Wege und Personen als anklickbare Punkte auf der Bühne. |
| §6 Karte mit zwei Horizonten | **übernommen** | Heute: schematischer Wissensatlas. Später: gemalte Kulisse nur nach einer Weltmodellentscheidung. |
| §6 Laufbahn ab Erstellung | **gebaut** | Charaktererstellung, Aufstiegszeremonie und Klassenwahl laufen über die echten Engine-Pfade. |
| §6 Schneller Alltag | **teilweise** | Mengenwahl im Handel und Annahme vom Brett: ja. Beute-Stapel, Shift-Mehrfachauswahl, Verkaufsfilter: nicht gebaut. |
| §6 Sitzungsrückkehr | **nicht gebaut** | Als Idee in Kapitel 7, Daten liegen vor (Chronik, letzter Zug). |
| §6 Kräftigere Farbvarianten | **nicht gebaut** | Bewusst zurückgestellt; die Prototypen bleiben im D2-Stil, damit der Vergleich der Strukturen nicht von Farbe überlagert wird. |
| §6 Eigener Client als Fernziel | **neu belegt** | Der Prototyp zeigt nebenbei: Die Engine läuft unverändert im Browser – Faltung, Ansichtsmodelle und echte Buchung, ohne SillyTavern, in rund 200 ms bis zur Bedienbarkeit. Was fehlt, sind Persistenz, Generierung und Revision. |
| §7 P1–P6 | **weitgehend abgedeckt** | P1 (Hybrid vs. A+): ja, per Designschalter. P2 (Kampf, Progression): ja. P3 (Atlas): ja. P4 (Handel, Gilde, Inventar): teilweise. P5 (Bücher, Erstellung): ja. P6 (Zugrhythmus, Revision): Phasen und Vortippen ja, Swipe/Edit/Reload nein. |

### 1.4 Was ich an meinem Phase-1-Bericht korrigiere

1. **UX-41 „Ankunftszeit an jedem Ziel“** wird zu „Reiseart (nah/Reise) mit Engine-Pauschale, ohne Uhrzeit“. Die Quelle in A.3 war falsch angegeben (`time.engine_clock`, nicht `travel`).
2. **E.1/E.4 „Markt bis Rang E aus User30“** war falsch. User30 endete auf Stufe 13, Rang F. Die Mockup-Inhalte stammen aus den UI-Szenario-Fixtures der Engine (`tests/ui/fixtures/scenarios.json.gz`).
3. **Die zehn Mockups** haben die in FP-05 genannten Inkonsistenzen. Sie bleiben als Phase-1-Material unverändert stehen; für Vergleiche gelten jetzt die Prototypen.
4. **Mockup d5** sperrte die Eingabe. Das widerspricht UI-02 und dem Masterplan. Verworfen.
5. **F.1** war unvollständig. Ersetzt durch Kapitel 2.
6. **D.1-Empfehlung „zuerst A+ produktiv“** ziehe ich zurück (siehe 1.3).
7. **Die roten Smokes** hatte ich nur berichtet, nicht eingeordnet. Sie sind historische Modi ohne Dokumentation (FP-08).
8. **UX-62 (Attribut-Stepper)** hatte ich als regelkonform (✓) und „jetzt“ umsetzbar eingestuft. Das übersah ENT-40: Du hast die Verteilfläche nach User21 entfernt, eine Rückkehr braucht deine ausdrückliche Entscheidung. Das ist jetzt Frage E6.
9. **UX-37 (Kampfabschluss-Karte)** sprach nur von „Am Boden ansehen statt Autoloot“. Sie ließ die Beute aus, die die Engine selbst bucht (MON-03, `engineGrantGroups` in `loot.js`). Eine Kampfbilanz muss beide Herkünfte zeigen (2.4, „Beutebilanz mit Herkunftsspur“).

---

## 2. Neubewertung von Register und historischen Entscheidungen

Ich habe alle 205 Einträge des Ideenregisters neu bewertet, außerdem 110 historische Layout- und Bedienentscheidungen: 57 aus der Entscheidungsliste des Registers und 53 aus UI-Masterplan und Design-Kanon (Kürzel MP-, K9-, K10-). Die übrigen 405 Registerentscheidungen habe ich danach auf ihre Bedeutung für die Oberfläche gesichtet (2.8). Die Frage war jedes Mal dieselbe: Was wird aus diesem Eintrag, wenn Avereth eine umfassende Spieloberfläche bekommt?

**Das Register selbst ist unverändert.** Die vollständige Bewertung steht in [`REGISTER_NEUBEWERTUNG.md`](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/REGISTER_NEUBEWERTUNG.md). Die Einzelbegründungen je Eintrag liegen in `register_details/`, eine maschinenlesbare Fassung in `daten/register_neubewertung.json`. Beide sind ausdrücklich als „nicht angewendet“ markiert. Ob und wie etwas davon ins Register kommt, ist Frage E14 in Kapitel 8.

### 2.1 Vorgehen

1. **Bewertung in sechs Gruppen.** Je ein Agent bewertete eine Gruppe: UI-A, UI-B, Kampf/Monster/Party, Handel/Quest/Entwicklung, Welt/NPC/Planung sowie Technik/Prozess zusammen mit den historischen Entscheidungen. Grundlage waren das Register, der Engine-Code .289, der Phase-1-Bericht, das GPT-Review, der UI-Masterplan und der Design-Kanon. Jeder Eintrag bekam eine Hauptkategorie, Nebenkategorien, den UI-Bezug, ein mögliches Bedienkonzept, eine Prototyp-Situation, die betroffene alte Einschränkung und Code- oder Dokumentbelege.
2. **Adversariale Prüfung.** Je Gruppe stellte ein zweiter Agent die Bewertungen gegen dieselben Quellen und suchte gezielt Fehler: falsche Codezeilen, falsche Registerstände, zu optimistische Kategorien, Verstöße gegen Spielerwissen oder Engine-Wahrheit.
3. **Nachprüfung.** Die erste Prüfstufe sah je Gruppe nur die ersten 60.000 Zeichen. Dadurch blieben 45 Einträge am Ende großer Gruppen zunächst ungeprüft. Eine zweite Prüfrunde in drei Stapeln hat sie vollständig gelesen.
4. **Einarbeitung.** Registerstatus und Titel stammen wörtlich aus `register.json`. Prüfkorrekturen sind eingearbeitet, wo sie sich eindeutig anwenden ließen. Die übrigen stehen als Prüfvermerk am Eintrag. ⚠ markiert Einträge, deren Text noch einen als *faktisch falsch* gemeldeten Punkt enthält. Dort gilt der Vermerk, nicht der Text.

### 2.2 Ergebnis in Zahlen

Deine fünf Kategorien habe ich um drei ergänzt, die beim Bewerten nötig wurden: „unverändert relevant“, „außerhalb der UI“ und „nicht UI-relevant“. Ohne sie hätte ich Mechanik- und Prozesseinträge in eine UI-Kategorie zwingen müssen.

| Kategorie | Einträge | Was das heißt |
|---|---:|---|
| **gewinnt an Bedeutung** | 41 | Eine große Oberfläche macht die Idee wichtiger oder überhaupt erst sichtbar: Atlas, Bücher, Personenbuch, Bestiarium, Party-Rahmen, Ortswissen, Gerüchte, Funde. |
| **wird einfacher** | 22 | Platz, feste Orte und Direktwahl lösen frühere Kompromisse: Zielknöpfe bei Mehrdeutigkeit, Kampflinie, Ausrüstungsvergleich, Händlerpositionen, Dungeonkarte. |
| **durch neues Konzept ersetzen** | 7 | Die Funktion bleibt, die heutige Form fällt weg: HUD in der Nachricht → Rahmen und Kampfbühne; Ereigniskarten im Chat → Hauptbuchzeile und Zeremonie; Aktionsbereich mit Reitern → Handlungszone. |
| **in heutiger Form nicht mehr nötig** | 1 | UI-22, der Sammeleintrag der Restpunkte aus .275/.276. Er wird zum Abnahmekatalog des neuen Rahmens statt zur Wartungsliste des alten HUD. |
| **automatisch erfüllt** | 0 | Die Bewertungsagenten hatten zwei Einträge so eingestuft (UI-28 und HANDEL-02), dazu NPC-08 als Nebenkategorie. Die Prüfung hat alle drei zurückgestuft: Jeder braucht eigene Arbeit. |
| unverändert relevant | 11 | Gilt in jeder Oberfläche gleich, etwa der Einladungsweg an der Person (PARTY-02) oder Engine-Texte im Kampf (KAMPF-23). |
| außerhalb der UI | 88 | Mechanik, Erzählung oder Weltlogik. Die UI zeigt höchstens an, was die Engine entschieden hat. |
| nicht UI-relevant | 35 | Prozess, Werkzeuge, interne Datenstrukturen. |

Dass „automatisch erfüllt“ am Ende leer ist, halte ich für ein ehrliches Ergebnis. Eine neue Oberfläche erfüllt nichts von selbst. Selbst der dunkle, leicht durchscheinende Erzählhintergrund (UI-28) braucht eine eigene Kontrastprüfung je Bildmotiv.

Zu den 110 historischen Entscheidungen:

| Bewertung | Anzahl |
|---|---:|
| bleibt verbindlich, unverändert | 61 |
| bleibt verbindlich, gilt sinngemäß im neuen Rahmen | 36 |
| Änderung später empfohlen – bis zu deiner Entscheidung verbindlich | 9 |
| würde mit neuer UI gegenstandslos – bis zu deiner Entscheidung verbindlich | 1 |
| außerhalb der UI | 3 |

### 2.3 Die wichtigsten Befunde

**Was ersetzt würde.** Die sieben Einträge der Kategorie „ersetzen“ sind genau die Formen, die aus der ST-Chatspalte stammen:
- UI-01: lesbares HUD und Statusleiste über der Eingabe → Rahmen mit Porträt und Balken.
- UI-03: Ereignis- und Systemkarten im Chat → Hauptbuchzeile unter der Erzählung und Zeremonie für die großen Momente.
- UI-07: Aktionsbereich mit Reitern, die sich beim Erzählen schließen (ENT-71) → feste Handlungszone mit Eingabe und Aktionsleiste.
- UI-09: Vorschlagskarte statt Reparaturrunden → einheitliche Klärungskarte, nur wenn die Engine tatsächlich nachfragt.
- UI-24: Kampf als Vorrang-Panel (F3 b) → Kampfbühne.
- UI-27: gröbere Orts- und Dungeonanzeige → semantischer Zoom im Atlas.
- UI-I6: konfigurierbare HUDs → drei Dichteprofile des Rahmens.

**Was an Bedeutung gewinnt.** Die meisten Gewinner liegen nicht in der UI-Domäne, sondern in Welt, NPC und Quest. Zehn WELT-Einträge zählen dazu, darunter Gerüchte (WELT-05), Ortskenntnis (WELT-23), Weltanker (WELT-24), Siedlungseigenart (WELT-25) und Regionsgerüst (WELT-28). Die Engine weiß darüber schon viel. Heute fehlt nur ein Ort, an dem der Spieler es sieht. Atlas, Chronik und Personenbuch wären diese Orte.

**Registerstände, die nicht mehr stimmen.** Die Prüfung hat mehrere Einträge gefunden, deren Status im Register hinter dem Code zurückliegt. Beispiele:
- UI-25: Zielknöpfe bei Mehrdeutigkeit. Der Planner liefert die Kandidaten schon strukturiert (`ambiguous_target`).
- UI-26: Die Daten für den Rest der Gefahrenzeile liegen vor.
- PARTY-02: Die Personenkarte hat seit E10 einen Knopf „Einladen“. User21 hat die Einladung über das Party-Pane benutzt.

Das sind Kandidaten für eine Registerpflege, unabhängig von jeder neuen Oberfläche.

**Was die Prüfung korrigiert hat.** Die Bewertungsagenten haben oft gute Ideen geliefert, aber auch Fakten verdreht. Einige Korrekturen sind für die Gestaltung wichtig:
- Der **Rangbuchstabe eines Gegners ist für den Spieler nicht sichtbar.** Das „F“ in „Wild Boar F“ ist der Szenenbuchstabe, kein Rang. Eine Gefahrenplakette mit Gegnerrang wäre ein Leck.
- **Es gibt nur Gold** als Währung (ENT-417). Einige Bewertungen rechneten mit Silber oder Kupfer; diese Beträge sind auf Gold vereinheitlicht.
- **Nur die Klassenwahl lässt sich verschieben** (PROG-04), nicht jedes Entwicklungsangebot.
- **Kreaturen greifen schon heute magisch auf Entfernung an** (Spirit, Goblin caster). Offen ist nur der Waffenfernkampf.
- **Gehörte Verabredungen** (NPC-16) dürfen nur aus der Fadenansicht kommen, die der Spieler schon in `#journal` sieht. Die Rohdaten der NPC-Pläne bleiben dem Erzähler vorbehalten.
- Viele Codebelege stammten aus veralteten Registerzeilen und zeigten in .289 auf andere Stellen. Sie sind korrigiert.

### 2.4 Ideen, die im Register fehlen

Die Bewertungsagenten haben 58 Ideen gemeldet, die im Register fehlen. Viele davon überschneiden sich. Zusammengefasst sind es diese Themen:

Ein Prüfagent hat die 58 Meldungen mit Register und Phase-1-Ideen verglichen und zu **43 Themen** zusammengeführt:

| Einordnung | Themen |
|---|---:|
| wirklich neu | 11 |
| teilweise schon im Register | 28 |
| schon in Phase 1 | 3 |
| vollständig im Register | 1 |

Die vollständige Liste mit Belegen steht in `REGISTER_NEUBEWERTUNG.md` Abschnitt 5.

**Wirklich neu:**

| Idee | Kern | heute machbar? | Bemerkung |
|---|---|---|---|
| **Bühnenmodus-Automat** mit Vorrangtabelle und Enthüllungszeitpunkt | Die Bühne wechselt deterministisch aus dem gefalteten Zustand. Der Wechsel kommt erst, wenn die Erzählung den neuen Zustand enthüllt hat. | ja, mit Engine-Daten | Drei Gruppen haben das unabhängig vorgeschlagen. Es ist die „Bühnenregie“ der Synthese (4.4). Es kollidiert mit Masterplan §6.4 („nichts öffnet sich von selbst“) und ENT-71 und setzt deshalb E1 voraus. |
| **Choreografie gebuchter Ereignisse** | Gebuchte Treffer, Proben und Zustandswechsel laufen als kurze, überspringbare Bewegungsfolge ab. | ja | Ebenfalls dreifach vorgeschlagen. Die Kampfbühne des Prototyps macht genau das (Bilder 04, 05). |
| **Gesehen-Status** für Momente und Hinweise | Neue Einträge in Chronik und Personenbuch sind markiert, bis man sie angesehen hat. | ja, rein lokal | Kommt nie in den Prompt. |
| **Lokale Spielernotizen und Lesezeichen** | Eigene Notizen an Orten und Personen. | ja, rein lokal | Muss klar als Spielernotiz erkennbar sein, nicht als Spielwissen. Ein Lesezeichen an einer Person ist kein NPC-Pin im Sinne von ENT-93 und wirkt nicht auf die Engine. |
| **Ansprüche und Quittungen** | Bezahlte, noch offene Leistungen wie Zimmer oder Bad bleiben sichtbar. | ja | Heute verfallen die Zahlungskarten (`native_pay.js` 53–59). |
| **Kassenbuch** | Gebuchte Ein- und Ausgaben mit Bilanz. | ja | geringer Aufwand, mäßige Wirkung |
| **Regelbuch und Glossar** | lesbare Regeln aus `content/rules.json` und `rules_text.json` | ja | Nur mit Allowlist. Chancen, Schwellen und Prozente nicht zeigen (ENT-43, Kanon .279 K2). |
| **Stabile Atlas-Anordnung** | Bekannte Orte behalten ihre Lage, damit eine mentale Karte entsteht. | ja | Durch ENT-416 und ENT-424 derzeit zurückgestellt |
| **Kodex** aus gebuchtem Spielerwissen | Nachschlagewerk zu Orten, Völkern, Kreaturen | braucht eine Lesefunktion | Die World-Info-Lore ist Erzählerwissen und darf nicht ungefiltert erscheinen. |
| **Leistungsbudget je Bühnenmodus** | feste Grenzen für Renderzeit, Assetgröße, Animationsdauer | ja | Nötig, sobald Choreografie und Figurenkatalog wachsen |
| **Offene Bestellungen und Abholungen** | bestellte Waren mit Termin und Ort | nein, braucht Mechanik | zurückstellen, sonst behauptet die UI eine Mechanik |

**Im Register angelegt, jetzt aber konkret.** Diese Themen stehen schon im Register, die Meldungen machen sie erst baubar. Einen Teil davon zeigt der Prototyp schon: Figuren, Kampfbühne, Party-Rahmen, Hotspots, Gildenbrett und Bossauftritt.
- Asset- und Figurenkatalog mit Archetyp-Rückfall. Der Schlüssel darf nichts verraten, was die Erzählung noch nicht enthüllt hat.
- Geometrietreue Kampfbühnen-Varianten für Solo, Party-Linie und Zustand vor dem Kampf.
- Party-Rahmen und Partybuch, ohne Prozentregler.
- Interaktive Szene: bekannte Merkmale als Hotspots, ohne erfundene Koordinaten. Dreifach vorgeschlagen.
- Reisebühne mit Etappenband und Halt.
- Torbühne für Living Dungeons statt einmaliger Systemkarte.
- Gildenschalter. Die Abgabe braucht erst QUEST-16.
- Wissensstempel an Preisen und Brett, damit alte Preise nicht als aktuell erscheinen.
- Herkunftsnachweis für Entwicklungsangebote.
- Beutebilanz mit Herkunftsspur.
- Bossauftritt erst nach Sichtung.

**Ergänzungen des Kritikagenten.** Der Abschlusskritiker hat 13 weitere Ideen beigesteuert, die in keiner Gruppe standen. Sie leiten sich jeweils aus Registerentscheidungen ab:
- **Wartebühne mit ehrlicher Phasenanzeige.** Im Prototyp ist das die Phasenleiste.
- **Rastbühne aus Engine-Fakten.** Wache, genutzter Schutz und Erholung erscheinen nur, wenn sie gebucht sind (ENT-130, ENT-131). Feuer und Regen nur bei belegtem Merkmal (ENT-388).
- **Todesbühne mit Rücksprung.** Sie bietet „letzten Zug anders erzählen“ oder den Abschluss der Kampagne. Eine Rettung gibt es nicht (ENT-12).
- **Kampagnenauftakt** als Folge aus Titel, grafischer Erstellung und Titelkarte der Startstadt.
- **Gildenplakette** mit Kerben je Gildenrang als Emblem des Rahmens (ENT-278).
- **Tatenbuch ohne Sammelliste** (ENT-06, ENT-251).
- **Atlas-Zoom nach Ortsbaum** mit Wegen nach Wegstufe, ohne Maßstab (ENT-199, ENT-424).
- **Haltungsseite als datierte Zitatspur** statt Beziehungsbalken (NPC-15, ENT-09, ENT-145).
- **Bewegungs- und Barrierefreiheitsprofil.** Das ist Frage E18.
- **Telegraph und Verbündeter auf Zeit.** Eine Vorwarnung gibt es nur für gebuchte angekündigte Angriffe (KAMPF-04).
- **Wetter- und Tageszeitschicht** nur aus Fakten.
- **Trennungsvorschau beim Return Stone** (ENT-345).
- **Revisionsfeste Bühne.** Bei Swipe und Revision springen auch Animationen und Klänge auf den gültigen Stand zurück.

**Zurückstellen, weil sie Mechanik bräuchten:**
- **Gehörte Verabredungen von NPCs.** Sie brauchen eine typisierte Hörquelle, die es nicht gibt. NPC-Absichten dürfen nie als Auftrag oder Termin erscheinen (ENT-91, ENT-97).
- **Offene Bestellungen.**
- **Landschaftsabhängige Atmosphäre.** Die Engine bucht keinen Landschaftstyp je Ort.

**Wissensrisiken.** Bei vier Ideen muss die Gestaltung ausdrücklich auf das Spielerwissen achten:
- Figurenkatalog: Die Festlegung darf nicht vor der Enthüllung durchscheinen.
- PULSE-Reaktionsoptionen: Erscheinen sie nur nach PULSE-Zügen, verraten sie die Mechanik.
- Ankunftskarte: erst nach der Erzählung.
- Atlas-Diagnose: nur im Entwicklermodus.

**Ein Konflikt mit Festlegungen:** Ereignisklänge als dritter Audiokanal widersprechen UI-I7 und ENT-387 (zwei Kanäle). Ohne neue Entscheidung bleiben sie Klangtupfer im Musikkanal (E25).

### 2.5 Alte Einschränkungen aus der HUD- und ST-Zeit

Gemeldet wurden 77 Einschränkungen, die aus der Chatspalte, dem HUD in der Nachricht oder aus SillyTavern stammen. Sie gehen auf wenige Wurzeln zurück:

Ein Prüfagent hat die 77 Meldungen auf **24 Wurzeln** zurückgeführt. Die Wurzeln fallen in vier Klassen. Die Klasse entscheidet, wer eine Einschränkung aufheben kann:

| Klasse | Wurzeln | Aufheben kann sie … |
|---|---|---|
| **(a) Deine Entscheidungen, unabhängig vom Host** | Masterplan D1 (nur Layout A), F3 (Kampfsteuerung nur in der letzten Kampfnachricht), F4 (Alt-HUDs in den Antworten), ENT-310 und Kanon K4 (Kampflinie passiv), ENT-40 (Verteilfläche entfernt), ENT-71 (Reiter schließen beim Erzählen), Leitregel 2 (ein Hauptpanel, 6–8 Hauptaktionen, offen höchstens 46 % Fensterhöhe), Masterplan §6.1 (kein Popup, kein MessageFormatter, keine Quick Replies) | nur du, unter anderem mit E1, E2, E6, E9 und E21 |
| **(b) ST-Grenzen, die schon ein Overlay aufhebt** | Platz in der Chatspalte (760 px), HUD in `.mes_text` (DOMPurify, Überschreiben bei Edit und Swipe), Hintergrund über `#bg1`, Deckkraft aus dem ST-Theme, Tasten (ST belegt Pfeile und Escape), Lage der Audioleiste | ein Overlay (Stufe 2 aus Phase 1) |
| **(c) ST-Dienste, die erst ein eigener Client ablöst** | Swipe und Edit als einzige Revision, World Info und `setExtensionPrompt`, Begrüßung mit Makros, Character Description, Versionspin 1.19.1, Sendestrecke über `#send_form` | erst ein eigener Client (Stufe 3) |
| **(d) Code ohne bindende Entscheidung** | Brett, Tor und Reise als Einmal-Systemkarten; Handel mit Einzelauswahl; Verhandeln verwirft die Auswahl; verfallende Zahlungskarten; Party und Personen nur als Reiter bzw. nur für Anwesende; Erstellung als Systempanel; Tests an ST-DOM-Selektoren | eine Codeänderung, heute schon. Mehrere typisierte Auswahlen je Nachricht (UI-30) bräuchten zusätzlich eine Engine-Entscheidung |

Am häufigsten genannt wurden Leitregel 2, F3, das HUD in der Nachricht, die Party nur als Reiter und die Engine-Ausgabe als Einmalnachricht (je 5 Meldungen).

**Daraus folgt:** Ein großer Teil der Einschränkungen ist keine Engine-Wahrheit. Er folgt aus D1 und aus dem ST-Host.
- Klasse (d) ließe sich sofort angehen, ohne eine deiner Entscheidungen zu berühren.
- Klasse (b) fällt mit einem Overlay, Klasse (c) erst mit einem eigenen Client.
- Ein Grundsatz bleibt in jeder Form bestehen: „ein Zug = eine Nachricht = ein Record“. Das ist Engine-Architektur, kein Host-Zwang. Ändern kann sich nur seine Darstellung.

**Falsch zitierte Quellen.** Die Prüfung fand in den Meldungen 17 schiefe oder falsche Quellenangaben. Die drei schwersten:
- **AE 67** verkehrt die Quelle: „große Ansichten nur als ST-Popup“. Der Masterplan schließt die Popup-API gerade aus.
- **AE 26** nennt die Auftragsliste „nur als Textpanel per `#quests`“. In .289 gibt es längst den Reiter „Aufträge“.
- **AE 31** sagt, der Partystatus sei nicht gleichzeitig sichtbar. Die Statusleiste zeigt Begleitermarken mit Modus und HP.

Diese Fehlmeldungen sind in der Wurzeltabelle schon berücksichtigt. Zwei Einwände der Meldungen treffen dagegen meinen Phase-1-Bericht (UX-62 und UX-37). Sie stehen jetzt in 1.4.

**Alle diese Einschränkungen gelten weiter, bis du anders entscheidest.** Die Tabelle in `REGISTER_NEUBEWERTUNG.md` Abschnitt 6 nennt zu jeder den Umstand, unter dem sie wegfallen würde.

### 2.6 Historische Entscheidungen: was sich ändern könnte

Neun Entscheidungen würde ich dir zur Neufassung vorlegen, **wenn** du dich für einen Spielrahmen entscheidest. Bis dahin bleiben alle verbindlich.

| Entscheidung | Heute | Möglicher Ersatz | Frage in Kapitel 8 |
|---|---|---|---|
| **MP-D1**, ENT-25 (Layout-B-Teil), K9-G | ausschließlich Layout A; Kanon §9 schreibt das fest | Spielrahmen mit Bühne und Büchern; A+ als Rückfall für schmale Fenster | E1 |
| **MP-F3**, **ENT-310** | Kampfbedienung nur in der letzten Kampfnachricht; Kampflinie passiv | Kampfbühne als einzige Kampfsteuerung, Kampfnachricht als Protokoll | E2 |
| **ENT-40** | Verteilfläche nach User21 entfernt; nur `#assign` | Attribut-Stepper als Systemaktion mit sichtbarem `#assign` | E6 |
| **MP-6.3-TASTEN** | keine globalen Kürzel | Spieltasten nur bei offenem Rahmen und ohne Textfokus | E7 |
| **MP-6.3-DECKUNG** | Flächen 94–96 % deckend | dunkles Glas mit geprüftem Kontrast je Bildmotiv | E8 |
| **MP-6.1** | MessageFormatter und Popup-API nicht genutzt | beide zulassen; Quick Replies, Function Calling, Tracker weiter nicht | E9 |

Eine Entscheidung würde mit einer neuen Oberfläche gegenstandslos: **MP-D7** (das erste Produktpaket). Sie ist mit E1 (.271) erledigt.

Zwei Entscheidungen hatte der Bewertungsagent ebenfalls als gegenstandslos eingestuft: **MP-F4** (Alt-HUDs) und **MP-6.3-RAUM**. Die Prüfung hat das zurückgenommen, weil der kompakte Rückfallmodus beide weiter braucht. Sie stehen jetzt unter „gilt sinngemäß im neuen Rahmen“.

Die 36 Entscheidungen der Gruppe „gilt sinngemäß“ zeigen, wie viel aus dem bisherigen Ausbau mitwandert: das Bronze-Designsystem (D2), die eine Zielquelle für `#go` (D4), die Zugkarte nur bei Änderungen (D5), die Wahrheitsregeln für Spielerwissen. **Ein neuer Rahmen wäre kein Neuanfang, sondern ein Umzug.**

### 2.7 Wie belastbar die Neubewertung ist

- **Prüfumfang:** 174 Korrekturen. 121 davon sind eingearbeitet, 53 stehen als Vermerk am Eintrag. Nach Schwere: 52 *faktisch falsch*, 73 *fragwürdig*, 49 *Ergänzung*.
- **Schwächste Gruppe ist Technik/Prozess.** Im ersten Nachprüfstapel (TECH-08…26, PROZ-01…04) kamen nur 2 von 23 Einträgen ohne Korrektur durch. 12 der 14 ⚠-Markierungen betreffen TECH- und PROZ-Einträge. Diese Gruppe ist für die Oberfläche am wenigsten wichtig. Für eine Registerpflege sollte sie trotzdem noch einmal von Hand gelesen werden.
- **MON-08** war in der Prüfeingabe mitten im Text abgeschnitten. Es ist bewertet, aber nicht nachgeprüft.
- **13 weitere Entscheidungen** hat der Prüfer als UI-relevant genannt, die hier nicht einzeln bewertet sind, darunter ENT-306, ENT-428, ENT-94 sowie MP-GPR1 und MP-GPR2. Sie sind in `REGISTER_NEUBEWERTUNG.md` Abschnitt 7 aufgelistet.
- **Abschlusskritik:** Ein Kritikagent hat die gesamte Neubewertung zum Schluss auf Lücken geprüft. Die Einträge sind vollständig. Die große Lücke lag bei den Entscheidungen: Bewertet waren zunächst nur 57 der 462 Registerentscheidungen. Die übrigen 405 habe ich daraufhin sichten lassen (2.8). Der Kritiker fand außerdem stark überlappende Ideenlisten (zusammengeführt in 2.4) und einen Konflikt: Ein dritter Audiokanal für Ereignisklänge widerspricht UI-I7 und ENT-387. Er hat außerdem auf ENT-388 hingewiesen: Lagerfeuer und Regen nur aus belegtem Ortsmerkmal oder Wetterfakt, „eine Rast allein genügt nicht“. Mein Prototyp hatte bei jeder Rast im Freien ein flackerndes Feuerleuchten gezeigt. Das ist jetzt ein ruhiges, kühles Rastlicht, und die Rastzeile in 4.6 nennt die Grenze. Vier Einzelbewertungen sollten noch einmal von Hand gelesen werden: PLAN-06, PROG-15, PROG-17 und PROG-18. Sein vollständiger Bericht steht in `REGISTER_NEUBEWERTUNG.md` Abschnitt 8.

- **Agenten sind keine Spieler.** Die Kategorien beruhen auf Code und Dokumenten, nicht auf gespielten Abenden. Ob eine Idee wirklich an Bedeutung gewinnt, zeigt erst das Spiel.

### 2.8 Die übrigen 405 Registerentscheidungen

Bis hierher waren 57 der 462 Registerentscheidungen bewertet. Die Abschlusskritik hat das als größte Lücke benannt. Deshalb haben sechs Sichtungsagenten die übrigen 405 in Stapeln von 67 bis 68 gelesen. Ihre Frage: Bindet diese Entscheidung eine künftige Oberfläche, und ändert eine neue Oberfläche etwas an ihr? Drei adversariale Prüfer haben je zwei Stapel gegen Register, Engine-Code, Prototyp und Bericht gehalten. Sie haben 42 Korrekturen geliefert und 11 weitere Konflikte gefunden. Alle Einzelurteile stehen in `REGISTER_NEUBEWERTUNG.md` Abschnitt 9 und in `daten/register_neubewertung.json`.

| Ergebnis | Anzahl |
|---|---:|
| gesichtet | 405 |
| für die Oberfläche wichtig | 35 ja, 194 teilweise |
| nicht UI-relevant (reine Mechanik, Technik, Prozess) | 176 |
| davon wichtig und **unverändert gültig** | 122 |
| wichtig, gilt **im neuen Rahmen** weiter (andere Form, gleiche Regel) | 21 |
| Regel liegt **außerhalb der Oberfläche** (Mechanik oder Erzählung), die Oberfläche darf sie nur nicht vortäuschen | 86 |
| durch eine neue Oberfläche gegenstandslos | 0 |
| zur Neufassung vorzulegen | 0 |

Nach Art sind es 363 festgelegte, 33 verworfene, 5 ausgeschlossene, 3 ersetzte und 1 archivierte Entscheidungen. Anders als bei den 110 Layoutentscheidungen in 2.6 würde ich hier **keine** zur Neufassung vorlegen. Diese Entscheidungen regeln Welt, Mechanik und Wissen. Eine größere Oberfläche macht sie nicht überflüssig, sie macht sie sichtbarer.

**Die wichtigste Wirkung kommt von den verworfenen Entscheidungen.** 31 verworfene oder ausgeschlossene Entscheidungen sind UI-relevant. Zusammen bilden sie einen Zaun gegen Scheinmechanik: Eine reiche Spieloberfläche lädt dazu ein, Werte zu zeigen, die es in Avereth absichtlich nicht gibt. Die Grenzen in Kurzform:

| Was eine neue Oberfläche nicht zeigen darf | Entscheidungen |
|---|---|
| Sieg- oder Trefferchancen in Prozent, AP-Pool, Geländefelder, Fluchtanzeige mit Erfolgsversprechen. Haupt- und Nebenaktion je Zug sind dagegen Kanon (§5). | ENT-43 |
| Absichtssymbole für jeden Gegner in jedem Zug. Nur starke Angriffe dürfen angekündigt werden, wenn die Engine sie bucht (KAMPF-04). | ENT-19 |
| Moral-, Temperament- oder Fluchtbalken bei Gegnern und Personen. | ENT-28 |
| Beziehungs-, Sympathie- oder Loyalitätswerte, Herzen, Rufpunkte, Gerüchtestufen. | ENT-09, ENT-20, ENT-32 |
| Einfärbung von Gegnern, Aufträgen oder Gebieten nach Alarics Stufe. | ENT-05, ENT-29 |
| Traglast, Gewicht, Haltbarkeit, Hunger, Durst. | ENT-01, ENT-29 |
| Händlerlager, Shopkatalog, Bank, Kredit, Börse. Preise, Stück- und Teilpreise nie aus der Prosa errechnet. | ENT-23, ENT-36, ENT-42 |
| „Alles bezahlen“ oder Automatik für kleine Beträge: Jede Zahlung einzeln. | ENT-41 |
| Eine Ankunft, Titelkarte oder einen Ortswechsel vor dem Weltabgleich. Kein Raumwechsel ohne eigenen Schritt. | ENT-24, ENT-404 |
| Heimlichkeitsleiste, Geräuschanzeige, Dauerschleichen. Der gebuchte Wahrnehmungszustand einer Person bleibt erlaubt. | ENT-39 |
| Countdowns, Echtzeitereignisse, Pity-Zähler, Neu-Würfeln. | ENT-161 |
| Hauptquest-Leiste, Kapitel- und Aktfolge, Trophäen, Logbuch für Privatquests. Angenommene Aufträge und Alarics eigene Ziele dürfen angeheftet werden. | ENT-02, ENT-06 |
| Skill- oder Klassenbäume mit gesperrten künftigen Knoten, feste Freischaltleitern je Rang. | ENT-03, ENT-255 |
| Wiederbelebung, Zustand „am Boden“, Ersatzheld. Nach dem Tod gibt es nur Systemkarte und Revision. | ENT-12 |
| Pflicht-Fortsetzungen, Handlungen, die die Oberfläche selbst für Alaric auslöst, unnötige Modellaufrufe, eine zweite Prosa für Kino- oder Untertitelmodus. | ENT-29, ENT-21, ENT-11 |
| Einen gespeicherten Bühnenmodus: Er wird bei jedem Zeichnen neu abgeleitet und nie an die Engine zurückgegeben. | ENT-10, ENT-08 |
| Seitenkammern, Schleifen oder Abzweige auf der Dungeonkarte. | ENT-30 |
| Tagespläne von Personen und Szenen, die die Uhr auslöst. Markttage, Feste und gehörte Verabredungen bleiben erlaubt. | ENT-56 |

**Konflikte mit Bericht und Prototyp.** Sichtung und Prüfer haben zusammen 23 Stellen gemeldet. Zwei davon haben die Prüfer widerlegt: K-B3-01 (Die Stelle schlägt keine festen Reisedauern vor); ENT-446 (Als Entscheidungskonflikt trägt der Befund nicht). Beide Stellen habe ich trotzdem geschärft. Die übrigen 21 sind behoben, im Bericht oder im Prototyp (ENT-19, ENT-24, ENT-29, ENT-39, ENT-51, ENT-143, ENT-144, ENT-238, ENT-278, ENT-412, ENT-424, ENT-455, K-B5-01, K-B5-02, K-B5-03, N-B56-01, N-B56-02, N-B56-03, N-B56-04, N-B56-05). Die meisten waren meine eigenen Fehler:

- **Im Bericht:** sichtbare Gegnerabsichten als „spätere Mechanik“ ohne Grenze (ENT-19, ENT-238); eine vorgeschlagene frühere Ankunftsbuchung in E20 (ENT-24, ENT-412); Entfernungsklassen und Reisedauern auf einer Karte ohne Verweis auf die verworfenen Entscheidungen (ENT-424); eine Rang-Insignie am Kostüm (ENT-278); Links aus der Prosa ohne gesicherte Identität (K-B5-03); eine Wartezeit, die am ersten Token gemessen war (ENT-51); eine Partylinie, die als gebaut gemeldet war, aber nicht gezeichnet ist (N-B56-04).
- **Im Prototyp:** ein Schleichhaken, der nach dem Aufbruch gesetzt blieb (ENT-39); eine Flucht, die still zum gemeinsamen Rückzug wurde (K-B5-01); Punkteverteilung mitten im Kampf (K-B5-02); Figuren, die über ihre Bandzelle hinausrückten (ENT-455); eine Siegkarte mit Pflichtklick (ENT-29); Gefährten, die die Zugleiste als Gegner markierte (ENT-143); Berufe nach der laxen Regel in Szene und Handel (ENT-144); eine Lilie statt des festgelegten Gildenzeichens (ENT-278); verborgene Personen, die Bühne und Personenspalte gezeigt hätten (N-B56-01); eine Fluchttaste, die im Partykampf den Rückzug wählte (N-B56-02); abgeschnittene Pflichthinweise der Engine, etwa „trägt nur Alaric“ beim Return Stone (N-B56-03, ENT-345).
- **Ein Fehler des Sichters selbst:** Er hatte ENT-43 so gelesen, als sei eine getrennte Haupt- und Nebenaktion verworfen. Der Prüfer hat das korrigiert (Kanon §5, Nebenaktionswahl im HUD). Dabei fiel auf, dass meine Kampfbühne die Nebenaktion gar nicht anbot. Das ist jetzt gebaut und geprüft (X5).

**Lücken, die keine Konflikte sind.** Der Prototyp baut einige beschlossene Dinge nicht nach. Das widerspricht keiner Entscheidung, ist aber für eine spätere Umsetzung wichtig: Befehle an Gefährten auf der Kampfbühne (ENT-306), das Aufgeben eines Lernziels (ENT-356), Aufgeben und Teilabrechnung von Aufträgen, Nebenaktions-Fähigkeiten und die freie Rastdauer.

**Hinweis zur Registerpflege.** Bei ENT-450 und ENT-451 steht im Register „nicht umgesetzt“. `rules.json` in .289 enthält aber schon die User29-Werte: Erholung der Ausdauer bei Rast 50 % je Stunde, auf Reisen 10 % je Stunde, Behandlung 30 %. Der Status ist vermutlich veraltet. Ich habe ihn nicht geändert; das Register bleibt unverändert.

---

## 3. Neue Recherche

Vier Stränge, jeweils mit externen Quellen und mit Gegenprüfung im Code von .289 und SillyTavern 1.19.1: Kampfbühne und Animation, Präsentation der Erzählung, Karte/Erstellung/Bücher, lokale Medien und Vollbild in ST. Insgesamt rund 270 Quellen; die wichtigsten stehen in Anhang 9.4. Hier nur, was die Gestaltung wirklich verändert.

### 3.1 Kampfbühne und Animation

**Avereths Animationsvokabular ist klein, vollständig gebucht – und kennt kein Verfehlen.** Jede Kampfaktion steht als Record in `enc.log` bzw. `outcome.recorded`: Runde, Akteur, Art (attack, skill, move, sprint, flee, hold, sidestep, item, surrender_offer), Ziel, Kosten mit Vorher/Nachher, Treffer mit `hp_before`, `hp_after`, `absorbed`, `crit`, `defeated`, Bewegungen mit Bandkette. Daraus folgt ein Dutzend Cue-Arten: Ausfall/Zauber, Projektil, Einschlag, Barriere, Resistenz, Deckung, Besiegt, Hinterhalt-Krit, Heilung, Bandwechsel, Sprint/Flucht, Halten, Kapitulation. **Eine „Verfehlt“- oder „Ausgewichen“-Animation darf es nicht geben, solange die Engine so etwas nicht bucht.**

Die Muster, die sich in der Recherche als richtig für Avereth erwiesen haben:

| Muster | Vorbild | Übertragung |
|---|---|---|
| **Endzustand zuerst (FLIP)** | Paul Lewis, „FLIP your animations“ | Der DOM zeigt sofort den gefalteten Endzustand; die Animation spielt nur rückwärts aus den Vorher-Werten hinein. Bricht sie ab oder wird übersprungen, stimmt die Anzeige trotzdem. |
| **Replay ohne Nebenwirkung** | Fowler, Event Sourcing; Nystrom, Engine/UI-Trennung | `foldChat` ist das Replay, der Abspieler das stumme Gateway. Animiert wird nur die Erstwiedergabe neuer Records; bei Laden, Swipe, Edit nur der Endzustand. |
| **Hit-Stop nach Wucht, gedeckelt** | Smash (Hitlag), Sakurai | Halte-Segment 50–160 ms nach `final/max_hp`. Gibt Gewicht ohne Assets. |
| **Shake sparsam** | Eiserloh (GDC 2016); Gegenvortrag „Don't Juice It“ | Nur der Bühnencontainer, höchstens 4–6 px, nur bei großem Schaden, Krit, Besiegt. |
| **Klarheit vor Spektakel** | Into the Breach (Justin Ma) | Vorschau nur aus Engine-Trockenläufen. Gegnerabsichten nur, wenn die Engine eine wahrnehmbare Absicht bucht; im Register heißt das: nur starke Angriffe ankündigen (KAMPF-04), keine Absicht in jedem Zug (ENT-19). |
| **Zielpfeil, Absichtssymbol** | Slay the Spire | Ein irreführendes Signal ist schlechter als keines. |
| **Reihen statt Raster** | Darkest Dungeon | Engster Verwandter der Bänder. Unterschied: Avereths Band ist ein Abstand **zu Alaric**, kein fester Platz. |
| **Puppenspiel statt Frame-Animation** | Battle Brothers | Gleiten, Zucken, Kippen genügt. Für ein Hobbyprojekt der realistische Weg. |
| **Bewegungsprofile** | MDN prefers-reduced-motion, WCAG 2.3.1 | Drei Profile: Voll, Ruhig, Aus. Höchstens drei Blitze pro Sekunde. Information nie nur in Bewegung. |

**Technik:** Web Animations API (`element.animate`, `finished`, `finish()`, `updatePlaybackRate`) als Rückgrat ohne Bibliothek; ein einziges Canvas für Partikel mit Leerlauf-Stopp; Spritesheets per CSS `steps()` erst, wenn Assets da sind. Freie Assets: Kenney (CC0, ohne Namensnennung), game-icons.net (CC BY 3.0), 0x72 und LPC für Pixel-Sprites.

**Zwei harte Befunde für die Oberfläche:**
- Ein **Kampf in einer einzigen Nachricht** ist nach dem Falten kein `s.encounter` mehr. Eine Bühne muss ihn aus den Zug-Events darstellen, wie es `combatSituation` für die Musik schon tut – sonst sieht sie die häufigsten Kämpfe nie.
- **Ziel-Eindeutigkeit ist getestet** (`hud10_target.test.js`): Bei genau einem Gegner darf die Wahl des Skills allein das Ziel setzen, bei zweien muss der Spieler sichtbar wählen. Das ist das Abnahmemuster für jede neue Kampfoberfläche. Der Prototyp verhält sich genau so.

### 3.2 Präsentation der Erzählung

**Heute gibt es keinen sichtbaren Stream.** In deinem Profil ist Streaming aus (ENT-256: „beschlossen, im Profil nicht aktiv“). In User30 liefen alle 208 Modellanfragen ohne Stream. Der erste Text erscheint deshalb mit der fertigen Erzählung, im Median rund 27 s nach dem Senden (86 Züge). Für jede Bühnenidee heißt das: Die Wartezeit ist heute lang und leer, und genau dort kann die Bühne gebuchte Ergebnisse zeigen. Würdest du Streaming einschalten, käme der Text ungefähr im Lesetempo: Stilles Lesen liegt bei etwa 240–260 Wörtern pro Minute (Brysbaert 2019, 190 Studien), der Anbieter lieferte in User23 umgerechnet 5–14 Wörter pro Sekunde (gemessen ohne Stream). Bremsen brächte also nichts. Eine Nutzerstudie mit 297 Teilnehmenden (arXiv 2504.20365) fand 600 Wörter/min am angenehmsten; rückwärts oder zufällig erscheinender Text schnitt deutlich schlechter ab. Die oft genannten „4–6 s bis zum ersten Token“ sind eine Hypothese aus dem .283-Bericht, nicht gemessen.

**SillyTavern-Smooth-Streaming verzögert die Pipeline** (nur relevant, wenn Streaming an ist). Laut Quelltext (`sse-stream.js`) wartet es 20 ms je Zeichen, 500 ms nach Satzende. Bei etwa 1.300 Zeichen ergibt das mindestens rund 37 s Anzeigedauer; der Weltabgleich beginnt bis zu rund 20 s später. Für Avereth sollte es aus bleiben; eine Diagnose könnte darauf hinweisen. (Rechnung aus dem Quelltext, nicht gemessen.)

**Untertitel taugen nicht für Prosa.** Untertitelnormen (BBC, Netflix) erlauben 2 Zeilen mit 38–42 Zeichen bei 15–20 Zeichen/s. 300 Wörter Prosa wären rund 22 Untertitel und 85–115 s fest getakteter Text. Mein Prototyp hat die Untertitel-Variante trotzdem gebaut (Bild 23) – und bestätigt das Ergebnis: Sie fühlt sich nach Visual Novel an, aber sie zerhackt die Erzählung.

Was stattdessen trägt:

| Form | Vorbild | Wofür in Avereth |
|---|---|---|
| **Lesespalte**, wächst nach unten, Farbe nur für Interaktives | Disco Elysium, Sunless Skies, Roadwarden | Standard. Die Mitte von Vision B ist im Kern eine solche Spalte. |
| **Zugblock „Marke → Ergebnis → Prosa“** | Hidden Door („Commit to outcomes before prose“) | Das gebuchte Ergebnis füllt die Wartezeit bis zur Erzählung (heute im Median rund 27 s). Avereth bucht ohnehin vor der Erzählung. |
| **Leseanker am Zuganfang** statt Mitscrollen | Game Accessibility Guidelines | Einmal zum Zuganfang rollen, dann nicht mehr nachziehen; „▼ weiter“-Pille. |
| **Bühnenseite (ADV), vom Spieler geblättert** | Ren'Py ADV | Nur als Kino-Modus für Kampf und große Szenen, nie Standard. |
| **Doppelseite (NVL)** | Ren'Py NVL, Pentiment | Chronik und Rückblick. |
| **Stichwort-Links** aus Spielerwissen | Tyranny „lore links“, Glint Words | Über den `MessageFormatter`-Hook von ST 1.19.1, nur in der Anzeige; `mes` und Prompt bleiben unverändert. |
| **Ehrliche Fassungsanzeige** | AI Dungeon (Retry-Zähler) | „Fassung 2/3 · gebuchtes Ergebnis unverändert“ beim Swipe. |

**Neue Idee mit großer Wirkung:** *Entwurf vormerken während des Weltabgleichs.* Die für den Überflieger spürbarste Wartezeit (Weltabgleich: in User30 im Median 15 s, bei Ankünften 17 s; in User20 23,5 s) wird zur Planungszeit. Senden bleibt gesperrt und manuell, mit Neuprüfung gegen `base_revision`. Braucht eine fachliche Freigabe der Sperrregel.

### 3.3 Karte, Erstellung und Bücher

**Karte.**
- **Topologisch, nicht geografisch.** Ernest Adams und die U-Bahn-Pläne: Wenn nur Verbindungen zählen, zeigt ein Netz sie klarer als eine Landkarte. Avereths Daten sind topologisch (Ortsbaum, bekannte Wege, Dungeonabschnitte). Eine gemalte Kulisse darunter wäre eine Weltaussage (Sunless Sea: „internally coherent“, nicht maßstäblich) und braucht eine Weltmodellentscheidung.
- **Wissen als Belohnung.** 80 Days hat anfangs alle Routen gezeigt – „simply wasn't fun“. Avereths `place.reported` mit Quelle (erzählt, Karte, Gerücht, schriftlich) ist genau das Gegenmodell. Jeder neue Ort kann ein kurzer Entdeckungsmoment mit Quellsiegel sein.
- **Die Karte als Reiseprotokoll.** Sorcery! (Ingold: „the single best design decision“). Eine Tintenspur der tatsächlich gegangenen Wege wäre ehrlich und schön. Die Daten dafür liegen aber nicht fertig vor: `place.visited` hält nur den ersten Besuch fest und fehlt an den meisten Orten (in User30 an 36 von 44, auch an der Gildenhalle). Die Spur müsste aus den bestätigten Ankünften (`createSceneHistory`) und der Uhr abgeleitet werden. Eine Entfernung zeigt sie nicht, weil die Reisezeit pauschal ist (15/60 min, ENT-424).
- **Stufenzoom mit Beschriftung je Stufe.** Stamen über Breath of the Wild. Die Stufen sind Avereths Ortsarten (Reich, Gebiet, Siedlung, Ort, Dungeon, Ebene).
- **Dungeonkarte im Darkest-Dungeon-Stil.** Fackel als Standort, Kachelkette, Symbole nur für Bekanntes. Nicht übernehmen: das Gesamtlayout mit unbekannten Räumen (verrät die Länge der Ebene).

**Charaktererstellung.** Die Startwerte sind fest (alle 5, je +1 auf zwei Lieblingswerte der Klasse), Name und Herkunft auch (`campaign_start.json`: Alaric Red). Wählbar sind nur Klasse und zwei von sechs Startskills. Daraus folgt: kein Würfelritual, kein Punktekauf. Übertragbar sind Archetypkarten (Disco Elysium), ein „Vorschlag“-Knopf (Solasta) und die sichere Vorschau aus `deriveCharacter`. Nicht übertragbar: eine Vorschau künftiger Klassen (Pathfinder WotR) – Avereths Entwicklung entsteht aus Taten, jede Zukunftsvorschau wäre erfunden.

**Der wichtigste Einzelbefund dieses Strangs:** Avereth hat ein **kanonisches System**. `rules_text.json`, `system.0`: „The System is Alaric's private, neutral, computer-like RPG interface“. Es antwortet nur aus bekanntem Zustand, sonst „UNKNOWN or NOT TRACKED“; Systembefehle kosten keine Spielzeit. Statusfenster im Stil von Solo Leveling sind in dieser Welt also **diegetisch richtig** – die Oberfläche ist das System. Avereths Werte STR, VIT, AGI, INT, PER, WIL und die 5 Punkte pro Stufe entsprechen fast genau Solo Leveling. Daraus wird in Kapitel 4 eine Leitidee.

**Aufstieg und Bücher.** Feier nach Seltenheit dosieren: Stufenaufstieg klein, P-Stufe und Skill-Evolution mittel, Rang F→E und Klassenwahl groß. Nur Gebuchtes zeigen, immer überspringbar. Für Entwicklungsangebote eine „Warum“-Zeile aus `growth.evidence.why`. Für Lernziele und Passive ein „Kabinett“ nach dem Thought Cabinet (Disco Elysium), aber ohne neue Regeln. Für den Handel ein zweispaltiges Kontor (Divinity: Original Sin 2), aber ohne Waage-Knopf und ohne Rabattstern – Preise erzeugt nur die Engine.

### 3.4 Lokale Medien und Vollbild in SillyTavern

**Medienbestand:** 123 Dateien, 787 MiB – 97 Hintergründe, 15 Musikstücke, 11 Ambient-Spuren. Zwölf Bildpaare sind byte-gleich; es gibt also 85 verschiedene Motive (Markt und Straße sind dasselbe Bild). Gilde, Markt, Gasthaus und Dungeon sind gut abgedeckt. **Es fehlen** Figuren, Porträts, Gegnerbilder, Icons, Effekt-Sprites, Geräuscheffekte, Stinger sowie eigene Kampf- und Lagerkulissen. Genau dort hätte eine Bühne den größten Hebel.

**Die Bildwahl ist schon richtig gebaut:** eine neunstufige, deterministische Kette in `background.js`, nur aus bestätigten Zuständen. Jede Bühne sollte genau dieses Bild wiederverwenden, statt selbst zu wählen. Der Prototyp tut das, wenn du über „Eigene Medien“ deinen Medienordner lädst.

**Vollbild in ST – die wichtigste technische Leitplanke:**
- Ein **Spiegel-Overlay** (eigene Nachrichtenliste, Nachbau von Swipe, Edit, Revision, HUD) ist teuer (L–XL) und riskant.
- Ein **Rahmen um das echte `#sheld`** ist mittel aufwendig und risikoarm: `body.av-game`, Rahmenelemente im z-index-Band 1000–1999, das echte Chatfenster wird per CSS in die Mitte gesetzt.
- **`#sheld` nie mit `display:none` verstecken.** Die Erzähler-Wiederherstellung prüft „beschäftigt“ über `#mes_stop.offsetParent`; ST bricht mit Escape nur ab, wenn `#mes_stop` sichtbar ist. Versteckt man das Chatfenster, drohen stille Doppelgenerierungen.
- Die **Kampfauswahl ist an die letzte Kampfnachricht im Chat gebunden.** Eine Bühne braucht genau einen kleinen Eingriff: eine Auswahl-API im Composer (`select({skill, target, band, aim})`), damit es weiter nur einen Entwurf und einen Sendepfad gibt.

**Zwei Lecks, die die Recherche gefunden hat:**
1. Im **Prototyp-Export** gab `combatView` Stufe, Rang, Körperbau und Modell jedes Gegners heraus. Angezeigt wurde davon nichts, aber die Figurenwahl nutzte Körperbau und Modell. **Korrigiert:** Die Felder sind entfernt, die Figurenart kommt aus der Personenkarte, verborgene Gegner und Gegner in voller Deckung erscheinen nicht.
2. Im **Produkt-HUD** filtern die Zeilen „Visible · not in the fight yet“ (`hud.js` 326–334) nur nach Band und Tod, nicht nach `scene.concealed` und voller Deckung – anders als `fight_help.js`. Das ist ein möglicher Wissensleck im Produkt. Nicht geändert, nur berichtet.

---

## 4. Visionen

### 4.1 Ausgangslage

Vision B, der Abenteurer-Rahmen, hat dich in Phase 1 am meisten angesprochen. Das GPT-Review schlägt vor, B als Rahmen zu nehmen, C als wechselnde Bühne, D als großen Atlas und A/E als Bücher. Ich bin auf zwei Wegen weitergegangen:

1. **Gebaut:** Die Spielfläche im Prototyp ist diese Kombination, bedienbar mit echten Engine-Daten. Über ⚙ Design lassen sich vier Gegenentwürfe umschalten: Erzählbühne mit Untertiteln, Modusbildschirme, Layout A+ und Erzählung als Buch (Bilder 23–26).
2. **Weitergedacht:** Vier Visionsentwürfe aus vier bewusst verschiedenen Richtungen, jeweils mit allen Modi, Übergängen, Datenquellen und ehrlichen Schwächen. Die Entwürfe hat ein Workflow erzeugt. Eine Jury mit drei Rollen hat sie danach vollständig gelesen und bewertet, eine Faktenprüfung ihre Zahlen nachgezählt.

**Ein Vorbehalt vorweg:** Alle vier Entwürfe greifen zur Theater- und Scherenschnitt-Metapher. Das ist kein unabhängiger Beleg, denn alle hatten dieselbe Recherche als Eingabe (Lotte Reiniger, Darkest Dungeon, Papiertheater). Die Metapher hat sich trotzdem als nützlich erwiesen, weil sie die Architektur erklärt: **Die Engine bucht, die Bühne spielt ab, der Erzähler spricht.** Ob Scherenschnitt auch der richtige *Stil* ist, bleibt deine Entscheidung (Kapitel 8).

### 4.2 Die vier Entwürfe

| | V1 „Proszenium“ | V2 „Bühnenstück“ | V3 „Theatrum“ | V4 „Schauplätze“ |
|---|---|---|---|---|
| **Richtung** | Hybrid: B-Rahmen + Wechselbühne | Erzählbühne im Visual-Novel-Stil | lebendes 2D-Diorama | eigener Vollbildschirm je Modus (JRPG/CRPG) |
| **Kernidee** | Fester Rahmen, Bühne wechselt das Bühnenbild, die **Lesespalte wandert nie** („Fixstern“) | Vollflächige Bühne, Erzählung als **Leseband**, nach Absätzen geblättert; Engine als **Souffleur** | Diorama mit Bühnenplätzen und Puppen; **„Nur was leuchtet, existiert“**; Theaterzettel als Listen-Zwilling | Je Situation ein Schauplatz mit Ritualübergängen; **die Ankunft ist das Freigabesignal** |
| **Wo lebt die Erzählung?** | immer in derselben Spalte unter der Bühne | im Leseband über der Rampe, 2–7 Seiten je Zug | Lesespalte unter der Bühne, Kino-Modus zuschaltbar | je Modus an einem anderen festen Platz |
| **Stärkste Idee** | Bühnenregie als reine Funktion mit Vorrang und Hysterese; Flügel klappen im Kampf zu Leisten | Souffleurkasten: gebuchte Ergebnisse steigen vor der Erzählung auf; Inspizientenpult als Phasenanzeige | Gazevorhang als Spoilerschutz; Bühnenarbeiter während des Weltabgleichs; Dungeon als Ameisenhaufen-Schnitt | **Kampfvignette**: Kämpfe, die im selben Zug enden, öffnen keinen Kampfbildschirm |
| **Größte Schwäche** | Bei 1180 px eng; Bühne hinkt der Prosa nach (User30: Median 17 s, 7–39 s) | 3–6 Blätterklicks je Zug summieren sich | Bühnenplätze werden als Raumwahrheit gelesen; hoher Asset-Bedarf | Die Erzählung wandert; Übergangsermüdung |

**V1 „Proszenium“** ist die Verfeinerung der GPT-Hypothese und widerspricht ihr an einer Stelle deutlich: „Bühne als Hauptbereich“ ist zu ungenau. Der Hauptbereich ist ein festes Paar aus Bühne (Bild, Lage, Ziel) und Lesespalte (Stimme). Je Modus ändert sich nur das Höhenverhältnis: Platz 34 %, Kampf 58 %, Reise 70 %. Der Ort der Erzählung ändert sich nie. Jede Fläche beantwortet genau eine Frage: Kopf *Wo und wann?*, links *Wer bin ich?*, Bühne *Was ist jetzt?*, Spalte *Was geschah?*, rechts *Worauf schaue ich?*, unten *Was kann ich tun?*, Bücher *Was weiß ich?*

**V2 „Bühnenstück“** rechnet ehrlich vor, wie sich LLM-Prosa in einer Textbox anfühlt. 300 Wörter wären in einem klassischen VN-Fenster 8–9 Klicks und als Untertitel etwa 22 Einblendungen; beides ist untauglich. Geblättert wird darum nach Absätzen: 4 Seiten bei 300 Wörtern, Mit eingeschaltetem Streaming füllte sich der Stapel schneller, als man liest; ohne Streaming, wie in deinem Profil, liegt ohnehin der ganze Text auf einmal vor. Das ist das beste Argument *für* einen Kino-Modus und zugleich das beste *gegen* ihn als Standard.

**V3 „Theatrum“** formuliert drei Bühnengesetze, die ich für jede Variante übernehmen würde:
1. **Nur was leuchtet, existiert.** Klickbar ist nur, was eine Engine-ID und eine Aktion hat. Die gemalte Kulisse reagiert nie auf die Maus.
2. **Bühnenplätze sind Rollen, keine Koordinaten.** Räumlich wahr sind nur die Bänder (als Tiefe) und im Partykampf die 7-Punkt-Linie.
3. **Die Bühne spielt nur ab, sie entscheidet nie.** Sie zeichnet sofort den Endzustand. Animation läuft nur bei der Erstwiedergabe und bucht nichts.

**V4 „Schauplätze“** hat die User30-Aufzeichnung ausgezählt und daraus die wichtigste Datenerkenntnis dieser Phase gewonnen. Die Faktenprüfung hat die Zahlen nachgezählt (Kapitel 4.3).
- **Ankünfte bucht der Weltabgleich.** Ein harter Ortswechsel mit Bildschirmwechsel würde während der ganzen Erzählung den alten Ort zeigen. Nachgezählt für User30 bis Nachricht 198: Alle 31 Ankünfte und alle 32 Reisezeiten stehen im Antwort-Record, auch bei Reisen über das HUD. Nur gekoppelte Wege („hingehen und kaufen“, `bookCoupledWay`) bucht die Engine schon im Spielerzug; das kam dort nicht vor.
- **10 von 13 Kämpfen in User30 begannen und endeten im selben Spielerzug** (nachgezählt). Drei liefen über mehrere Züge. Ein klassischer Kampfbildschirm wäre fast immer nur Ein- und Ausblenden ohne Entscheidung.
- **Daraus folgt die Kampfvignette:** Ein Kampf, der im selben Zug endet, läuft als Gefechtsfenster im aktuellen Ort. Die volle Kampfbühne kommt nur, wenn der Spieler entscheiden muss.

Mein Prototyp bestätigt das von der anderen Seite: Wählt man im Atlas ein anderes Ziel als damals, bleibt Alaric am alten Ort, bis ein Weltabgleich die Ankunft bucht.

### 4.3 Urteil der Jury und Faktenprüfung

Drei Jury-Agenten haben alle vier Entwürfe vollständig gelesen, dazu die Prototypbefunde aus Kapitel 5 und 6. Jede Rolle hatte einen eigenen Blick: **Spieler** (Spielgefühl an einem langen Abend), **Architektur** (Engine-Wahrheit, Spielerwissen, Machbarkeit in ST) und **Kunst** (Bildsprache, Lesbarkeit, Assets). Bewertet wurde von 1 bis 5. In der Tabelle steht der Mittelwert, dahinter die drei Einzelwerte (Spieler/Architektur/Kunst).

| Kriterium | V1 Proszenium | V2 Bühnenstück | V3 Theatrum | V4 Schauplätze |
|---|---|---|---|---|
| Spielgefühl | 4,0 (4/4/4) | 3,2 (3,5/3/3) | **5,0** (5/5/5) | 4,2 (4,5/4/4) |
| Alltag über Stunden | **4,3** (4/5/4) | 2,0 (2/2/2) | 3,3 (3/4/3) | 3,2 (3,5/3/3) |
| Lesbarkeit der Erzählung | **4,3** (4/5/4) | 2,0 (2/2/2) | 3,5 (3,5/4/3) | 2,5 (2,5/3/2) |
| Architektur und Wahrheit | 4,5 (4,5/4/5) | 2,7 (3/2/3) | 3,2 (3,5/3/3) | **5,0** (5/5/5) |
| Umsetzbarkeit in ST | **4,0** (4/4/4) | 2,0 (2/2/2) | 2,8 (2,5/3/3) | 3,0 (3/3/3) |
| Tauglich für einen eigenen Client | 4,0 (4/4/4) | 3,8 (3,5/4/4) | **5,0** (5/5/5) | 4,5 (4,5/4/5) |
| **Summe (max. 30)** | **25,2** | 15,7 | 22,8 | 22,3 |

**Worin sich alle drei Rollen einig sind:**
- **V1 ist das beste Grundgerüst.** Rahmen, Lesespalte als Fixstern, feste Bedeutungen der Aktionsleiste, höchstens ein Umbau je Zug.
- **V4 liefert die besten Regeln.** Sie ist die einzige Vision, die die Zugphasen gemessen hat. Daraus folgen Kampfvignette, Schwellenzustand bis zur Ankunft, Ritual nur beim Erstbesuch und höchstens ein Ritual je Zug.
- **V3 hat das stärkste Spielgefühl.** Von dort kommen „Nur was leuchtet, existiert“, der Listen-Zwilling, das Regiebuch mit Never-Liste und Alarics Kostüm als Laufbahn. V3 hängt aber am stärksten an Assets.
- **V2 ist als Alltagsform durchgefallen.** Das Leseband kostet 3–6 Blätterklicks je Zug, mein Prototyp (X19) bestätigt das. Als Kino-Modus für Gefecht und Zeremonie bleibt sie wertvoll. Ebenso der „billige Effekt“: Papiertheater-Fall, Zielchips per Klick.
- **Einstimmig verworfen:**
  - das Leseband als Standard;
  - der wandernde Erzählplatz;
  - Bühnenplätze nach Beruf, weil sie als Lage gelesen werden und an der uneinheitlichen Rollenregel hängen;
  - eine Zielkulisse im Vorlauf, weil die Ankunft erst der Weltabgleich bucht;
  - das Sprecher-Spotlight aus einer internen Engine-Heuristik;
  - eine große Kampfbühne für jeden Kampf;
  - Dauerbewegung neben der Lesespalte.

**Wo die Rollen verschieden gewichten:**
- **Spieler:**
  - Alaric soll auch im Alltag sichtbar auf der Bühne stehen.
  - Die Lesespalte soll sich auf Handlungsmarke, Hauptbuchzeile und ersten Absatz einklappen lassen.
  - Der rechte Flügel soll eine Liste aller Anwesenden sein, nicht nur ein Inspektor nach Auswahl.
- **Architektur:**
  - Ein Teil ließe sich ohne Bruch von D1 bauen: Spielersicht-Modelle, Zugphasen-Chip, Bücher. Das ist in 7.3 aufgenommen.
  - Die Handlungsmarke darf nicht in `extra.display_text` schreiben.
  - Rast hat zwei Wege, mit und ohne Erzählung.
  - Kreaturfiguren dürfen nur nach dem angezeigten Namen gewählt werden.
  - Chronik und Rückblenden brauchen einen eigenen Zwischenspeicher.
- **Kunst:**
  - Das Theater bleibt interne Architektursprache, sichtbar soll ein CRPG sein.
  - Höchstens drei Materialien: gemalte Hintergründe, Figuren mit einer Lichtlogik, Bronze-UI.
  - Schwarze Silhouetten verschwinden auf Nacht- und Dungeonbildern ohne Lichtkegel.
  - Pixel-Sprites passen nicht zu den gemalten Hintergründen.
  - Drei Bühnenhöhen genügen statt sechs.
  - Ein Ein-Zug-Kampf bekommt einen Kampf-Stinger statt voller Kampfmusik.
  - Rotierende Hintergründe stören die Bühnenkontinuität.
  - Beschriftungen auf der Bühne mischen Sprachen.

**Was ich daraufhin geändert habe:**
- **Synthese (4.4):**
  - Lesespalte neben der Bühne, wie im Prototyp erprobt.
  - Flügel klappen nur im Gefecht ein.
  - Figurenwahl nur nach dem angezeigten Namen; Regiebuch.
  - Mehr Bausteine übernommen: Kostüm, Zielchips, Revisionssprache, Bühnenprobe.
- **Prototyp:** Die Kunst-Jury fand in Bild 04 überlappende Gegner im selben Band und in Bild 02 ein Skelett auf LONG groß im Vordergrund. Beides ist behoben (X5).
- **Bericht:** Handlungsmarke und Rast sind präzisiert (4.5, 4.6). Kapitel 8 hat neue Fragen E17–E25.

**Grenzen dieser Jury:** Die Jury besteht aus Agenten, nicht aus Spielern. Sie hat dieselben Quellen gelesen wie die Visionsentwürfe. Ihr Urteil ersetzt deinen Abend mit den Prototypen nicht. Eine erste Jury-Runde in einem früheren Workflow hatte wegen einer abgeschnittenen Eingabe nur V1 und V2 gesehen. Ihre Bewertung ist hier nicht verwendet.

**Faktenprüfung.** Ein vierter Agent hat 45 Zahlen- und Funktionsangaben aus den vier Entwürfen nachgeprüft: an der Engine .289, am Medienkatalog und an User30, mit eigenen Zählskripten, nur lesend. 27 Angaben sind bestätigt, 13 teilweise richtig, 5 falsch.

- **Bestätigt sind alle Zählungen aus User30**, auf die sich V4 und die Jury stützen. Sie gelten für den Zwischenstand bis Nachricht 198 (99 Eingaben). Der ganze Lauf ging bis Nachricht 264.
  - 31 Ankünfte, alle im Antwort-Record, also erst nach der Erzählung gebucht.
  - 13 Kämpfe, alle im Spielerzug gebucht. 10 davon beginnen und enden im selben Zug.
  - Stufenaufstiege nur im Spielerzug.
  - 3 Rasten, alle als Systemfenster ohne Erzählung.
  - 5 von 7 Nachrichten mit neuem Angebot sind Antworten, also Weltabgleich.
  - Auch das Medienpaket stimmt: 97 Hintergründe, davon 85 verschiedene Bilder, 15 Musikstücke, 11 Umgebungsklänge.
- **Die Zeiten stimmen nur zum Teil.**
  - **„4–6 s bis zum ersten Token“ ist falsch.** Der Wert ist eine Hypothese aus dem .283-Bericht und wurde nie gemessen. In deinem Profil ist Streaming aus, in User30 liefen alle 208 Modellanfragen ohne Stream. Die Erzählung erscheint deshalb als Ganzes, im Median rund 27 s nach dem Senden.
  - Der Weltabgleich dauerte in User30 im Median 15 s, bei Ankünften 17 s. Die oft zitierten 23,5 s stammen aus User20.
  - Vom Senden bis zur gebuchten Ankunft vergehen im Median 49 s.
- **Echte Fehler in den Entwürfen:**
  - `place.visited` enthält nur den ersten Besuch und fehlt an den meisten Orten. Ein „zuletzt hier: Tag 6“ lässt sich daraus nicht lesen.
  - V1 bis V3 lassen bei Reisen Tintenspur, Sonnenbogen oder Wanderband schon vor der Erzählung zur Ankunft laufen. Ankunft und Reisezeit bucht aber erst der Weltabgleich.
  - V1 nennt die Rast einen erzählten Zug. Über das HUD ist sie eine Systemaktion und wird nur erzählt, wenn sich ein PULSE-Fenster öffnet.
  - V2 nennt als Rastdauern die Lerndauern. Die echten Voreinstellungen sind 30 min, 1 h, 2 h, bis Tagesanbruch (06:00), bis zum Morgen (08:00) und eine eigene Dauer.
  - `atmosphereSituation` verspricht nur eng, nichts Verborgenes zu lesen, und wird nur auf Reinheit getestet. `combatSituation` liest den Boss-Typ aus verborgenen Kampfdaten. Für die Musik ist das so gewollt. Als Bühnenweiche oder Boss-Titelkarte bräuchte es eine eigene Wissensprüfung.
- **Widerspruch zu den gebauten Prototypen.** V2 und V3 wählen Figuren nach Monsteranker, Körperbau oder Beruf aus den Wahrheitsdaten. Genau diese Quellen hatte ich im Prototyp als Wissensleck entfernt (X22). Körperbau-Kategorien wie „Vierbeiner“ gibt es in der Engine nicht.

**Was ich daraufhin geändert habe:**
- Alle Aussagen über einen „Vorlauf bis zum ersten Token“ beziehen sich jetzt auf die tatsächliche Wartezeit bis zur Erzählung (3.2, 4.4, 4.5, 7.3). Die Frage E10 empfiehlt deshalb „Bühne sofort“ als Standard, solange Streaming aus ist.
- Die Reisezeile in 4.6 zeigt während der Reise nur das gewählte Ziel. Ankunft und Spur kommen erst nach dem Weltabgleich.
- Die Tintenspur in 3.3 ist als abzuleitende Funktion markiert.
- Die V4-Zahlen in 4.2, 7.5 und bei E20 und E25 nennen die nachgezählten Werte.
- Im Prototyp hatte ich selbst Rastdauern erfunden („4 Stunden“). Er nutzt jetzt dieselben Voreinstellungen wie das Produkt, Bild 17 ist neu aufgenommen.
- Die Ergebnisse der Faktenprüfung stehen vollständig in `daten/faktenpruefung_visionen.json`.

### 4.4 Synthese: „Avereth-Proszenium“

Aus den vier Entwürfen, der Jury und dem gebauten Prototyp ergibt sich für mich eine Kombination. Sie ist **ein Vorschlag zum Ausprobieren, keine Festlegung**. Kapitel 8 listet, was du entscheiden müsstest.

**Grundgerüst (aus V1, getragen von B):**
- **Rahmen mit fünf Konstanten** (V4), in jedem Modus an derselben Stelle: Kopf mit Ort, Zeit und Zugphase; linker Flügel „Ich“ mit Werten, Party, Ziel und Wirkungen; Eingabe mit Aktionsleiste; Buchknöpfe; Anker zum letzten Zug.
- **Mitte: Bühne und Lesespalte als festes Paar.** Die Lesespalte ist der Fixstern: gleiche Position, gleiche Breite (60–75 Zeichen), gleicher Satz. Erprobt ist im Prototyp die Anordnung **Bühne links, Lesespalte rechts in voller Höhe** (X19). V1 hatte die Spalte unter der Bühne vorgesehen; diese Variante ist nicht gebaut. Die Bühne ändert ihre Größe nur an Zuggrenzen, nie unter dem lesenden Auge. Die Spalte lässt sich auf Handlungsmarke, Hauptbuchzeile und ersten Absatz einklappen („Überflieger“), weil „Erzählung aus“ im Prototyp überraschend gut trug. Technisch wäre die Spalte in ST der umgelegte `#chat`, damit Streaming, Swipe und Bearbeiten nativ bleiben.
- **Rechter Flügel „Fokus“** (V1 und V3 kombiniert): im Normalfall „Hier“ (Boden, Merkmale, nahe Wege), bei Auswahl ein Inspektor mit genau den Aktionen dieses Dings. Zugleich ist er der **Listen-Zwilling** der Bühne (V3): Alles, was die Bühne zeigt, steht hier als Text mit denselben Aktionen. Das sichert Tastaturbedienung, das Bewegungsprofil „Aus“ und den schnellen Überflieger.
- **Atmende Flügel** (V1): Nur wenn nach dem Zug im Kampf entschieden werden muss, klappen sie zu 64-px-Leisten zusammen. Auf Reisen nicht: Jeder Layoutsprung kostet Orientierung, und der Breitengewinn lohnt sich nur im Gefecht (beide Jury-Rollen).
- **Rückfallschalter:** „Rahmen aus“ führt zurück zu Layout A, „Bühne aus“ lässt nur Rahmen, Spalte und Listen stehen (V1, V4).

**Regie (aus V1 und V4):**
- Eine **Bühnenregie** als reine, getestete Funktion: Projektion + letzter Zug + Zugphase + Blickfokus → Modus. Vorrang: Erstellung > Kampf > Reise unterwegs > Rast > Handel > Dungeon > Gilde > Markt > Platz. Hysterese: Ein beendeter Kampf hält die Bühne bis zur nächsten Spieleraktion, ohne Pflichtklick: Jede Aktion löst sie (Kanon §10, kein erzwungenes Weiter). Erstellung und Kampf erzwingen ihre Bühne, alles andere darf der Spieler anheften.
- **Kampfvignette statt Pflicht-Kampfbildschirm** (V4): Ein Ein-Zug-Kampf spielt als Choreografie im aktuellen Ort ab. Die volle Kampfbühne mit Zielwahl öffnet nur, wenn der Kampf nach dem Zug noch läuft.
- **Schwellenzustand und Ankunft als Freigabe** (V4): Nach dem Aufbruch wird die alte Kulisse unscharf, ein Weg-Banner nennt das Ziel. Die Titelkarte des neuen Orts kommt mit dem Weltabgleich, also genau dann, wenn man wieder handeln kann. Titelkarte nur beim Erstbesuch, sonst ein Ortschip.
- **Übergänge in drei Stärken** (V4): Schnitt (Laden, Swipe, Revision), Blende (lokal, Wiederbesuch), Ritual (Weltwechsel, Kampf, Zeremonie). Kein Übergang bremst die Eingabe.

**Wahrheitsregeln (aus V3, im Prototyp erprobt):** die drei Bühnengesetze aus 4.2, dazu die Regeln, die der Prototyp schon einhält. Jede Fläche bekommt ein eigenes Spielersicht-Modell mit Whitelist. Die Rollen der Figuren kommen nach der strengen Regel aus `hint_slot.js`: nur öffentliche oder Alaric bekannte Berufe. Kreaturfiguren werden nur nach dem angezeigten Namen gewählt, nie nach Monsteranker, Körperbau oder Modell: Anker sind Werteschablonen, eine Silhouette danach könnte eine stärkere Variante verraten (X22). Verdeckte Gegner und Gegner in voller Deckung erscheinen nicht. Dazu kommt aus V3 das **Regiebuch** (cueSheet): eine reine Funktion mit Whitelist und Never-Liste, die für einen unbekannten Ereignistyp keinen Effekt erzeugt, plus ein Test auf Endzustandsgleichheit nach jeder Animation.

**Zwei Register** (alle vier Entwürfe): das **System** (Glas und Gold, exakt, privat, kanonisch in `rules_text.json` system.0) für Werte, Inventar, Aufstieg und Erstellung. **Alarics Notizbuch** (Leder und Tinte, subjektiv, mit Quellsiegeln) für Atlas, Chronik, Personen und Gerüchte. Der Stilwechsel sagt dem Spieler, wie verlässlich eine Angabe ist.

**Einzelne Ideen, die ich übernehmen würde:**

| Idee | aus | warum |
|---|---|---|
| Kreide und Siegel im Kontor: bindende Angebote gesiegelt, nicht bindende als Kreide („genannt – nicht kaufbar“) | V4 | macht FP-06 und den User30-Befund (Nachricht 197) ohne Erklärtext sichtbar |
| Gazevorhang bzw. Einstellung „Bühne sofort / mit der Erzählung“ (E10) | V3, V1 | schützt Spannung (Fallen, Wahrnehmung, PULSE-Halt), ohne den Text zu verzögern |
| „Tinte trocknet“ statt Platzhalter-Figuren während des Weltabgleichs | V1 | ehrlich gegenüber FP-03; neue Personen treten danach mit Neu-Glanz auf |
| Dungeon als Seitenschnitt, Dunkelheit hinter dem letzten bekannten Abschnitt | V1, V3 | entspricht exakt dem linearen Abschnittsmodell; verrät keine Länge |
| Rastplatz als Gedächtnisort: gemeinsame Momente glimmen als Funken | V1, V4 | Weltgedächtnis als Abendritual, ohne Modellaufruf. Ein Lagerfeuer nur bei belegtem Ortsmerkmal (ENT-388) |
| Reisezettel am Kartenknoten | V1, V4 | Atlas wird Reisetagebuch |
| Der Rahmen baut sich auf (nach der Erstellung, später der Party-Flügel beim ersten Begleiter) | V1 | Einführung durch Enthüllung statt Tutorial |
| Zeremonie wartet auf Stille (öffnet erst, wenn Erzählung fertig und Eingabe leer) | V1 | der größte Moment unterbricht nie das Lesen oder Tippen |
| Name ↔ Figur: Hover über einen Namen in der Prosa lässt die Figur aufleuchten und umgekehrt | V2, V3 | verbindet Erzählung und Bühne, ohne Text zu verändern. Nur bei eindeutiger Identität (siehe unten) |
| Rückblende-Bühne bzw. „Bühnenfotos“ in der Chronik aus dem damaligen Zustand | V2, V3 | Chronik ohne gespeicherte Bilder und ohne späteres Wissen |
| Kino-Modus (Absatzseiten) nur für Kampf und große Szenen, nie Standard | V2 | Atmosphäre, wo sie trägt; Lesekomfort im Alltag |
| Kostüm als Laufbahn: Klasse und angelegte Ausrüstung als Ebenen an Alarics Figur, nur aus gebuchter Klasse und `item.equipped`. Als Rangzeichen nur die Gildenplakette mit Kerben je Gildenrang; der Machtrang (F, E …) bleibt eine Systemanzeige und wird kein Abzeichen an der Figur (ENT-278) | V3 | „meine Figur lebt in der Welt“ – von beiden Jury-Rollen unter die besten Bausteine gewählt |
| Zeigen statt Tippen: Klick auf Figur, Namen oder Requisit setzt einen Zielchip mit ID im bestehenden Muster „(Target: …)“ | V2 | Freitext bleibt frei, das Ziel wird trotzdem eindeutig. Aus der Prosa nur bei eindeutiger Identität; sicherer ist der Klick auf Figur oder Liste |
| Revisionssprache: „Würfe bleiben, Erzählung und Weltabgleich neu“ (Swipe) gegen „Ab hier neu spielen“ | V2, V1 | macht die heute unsichtbare Swipe-Semantik lesbar |
| Billiger Effekt mit Wirkung: Besiegte klappen wie im Papiertheater um, Akt-Karte beim Tageswechsel | V2 | kaum Aufwand, viel Spielgefühl |
| Bühnenprobe-Werkzeug: alle Figuren, Posen und Rückfälle auf einer Seite, mit Bericht über fehlende Assets | V3 | macht den Asset-Stand prüfbar, bevor er im Spiel auffällt |

**Was ich verwerfen würde:**
- **Das Leseband als Standardform der Erzählung** (V2): Bei 3–6 Klicks je Zug wird es über einen Abend zur Klickarbeit. Mein Variantenvergleich (X19, Bild 23) bestätigt das.
- **Den wandernden Erzählplatz** (V4): Die Prosa an fünf Orten zerreißt das Lesen und den Rückblick.
- **Eine Kampfbühne für jeden Kampf** (V4 widerlegt sich hier selbst und hat das richtig erkannt).
- **Den Atlas als Dauer-Hauptfläche** (V1, GPT-Review §2): Die Engine kennt keine Koordinaten. Als Buch und Reisebühne trägt der Atlas, als Dauerfläche wäre er leer.
- **Bühnenplätze nach Beruf ohne Kennzeichnung** (V3): Ein Händler links vom Brunnen wird als Lage gelesen. Wenn überhaupt, dann mit festen Vorlagen und dem Stempel „Bühnenkonvention“.

### 4.5 Die neue Rolle der Erzählung

Die wichtigste Verschiebung dieser Phase betrifft nicht den Rahmen, sondern die Erzählung:

- **Die Erzählung ist die Stimme, nicht die Landkarte.** Was gebucht ist, zeigt die Bühne: Ort, Personen, Kampf, Preise, Zeit. Die Prosa trägt Stimmung, Deutung, Stimmen, Gerüche. Man muss sie meist nicht lesen, um zu wissen, was gilt. Man liest sie, weil sie das Spiel lebendig macht. **Ausnahme:** Gewöhnliche Suche, Jagd, Erkundung und Fährten gehören dem Erzähler (ENT-446, ENT-443). Ihr Ergebnis steht nur in der Prosa, die Zugkarte zeigt dafür keine Probe. Eine eingeklappte Spalte („Überflieger“) muss deshalb mindestens den ersten Absatz zeigen, und eine Ansicht nur mit Zugkarte verliert solche Funde.
- **Ein Zug ist ein Block.** Handlungsmarke → Puls bzw. Hauptbuchzeile (sobald gebucht) → Prosa → Folgeentscheidung. Die Ansicht ankert am Blockanfang, nicht am Textende. Die Handlungsmarke ist eine reine Anzeige aus `extra.avereth_action_input`. In `extra.display_text` darf die Ansicht nicht schreiben: Dieses Feld verwaltet die Runtime selbst, etwa für den Marker inaktiver Revisionen und die Panelanzeige (`runtime.js` 1021, 1216, 1243, 1685–1690). Ob HUD-Handlungen im Chat als Marke oder weiter als englischer Spielersatz erscheinen, ist Frage E17.
- **Die Bühne spielt die Wartezeit, die Prosa erzählt das Wie.** Bis die Erzählung erscheint, vergehen heute im Median rund 27 s, weil Streaming in deinem Profil aus ist (ENT-256). Diese Zeit füllt die Choreografie der Ergebnisse, die der Spielerzug schon gebucht hat: Treffer, Kauf, Rast, Aufbruch. Tote Wartezeit wird zum Spannungsbogen, ohne künstliche Verzögerung. Was erst der Weltabgleich bucht (Ankunft, Reisezeit, neue Personen und Angebote), zeigt die Bühne erst danach.
- **Die Erzählung wird zur Navigationsfläche.** Namen, Orte und Gegenstände aus Spielerwissen werden zu Stichwort-Links (ST-MessageFormatter). Ein Klick öffnet die Karte im Fokusflügel. Nach dem Weltabgleich werden neu gebuchte Namen zu Links. **Grenze:** Ein Name im Text ist noch keine Identität (ENT-333). Ein Link entsteht nur, wenn der Name im Spielerwissen genau einer ID gehört. Bei Namensvettern, mehreren gleichnamigen Gegnern oder Stücken gibt es keinen Link, und erst recht keinen Zielchip. Dann wählt der Spieler auf der Bühne oder in der Liste. Gebaut ist das noch nicht.
- **Die Erzählung bleibt eine einzige Quelle.** Spalte, Kino-Modus und Chronik sind Ansichten derselben ST-Nachricht. Swipe, Bearbeiten und Streaming bleiben nativ.
- **Ehrliche Grenze:** Die Bühne hinkt der Prosa bei neuen Personen und Angeboten hinterher, weil erst der Weltabgleich sie bucht. Das ist richtig so und muss als „Tinte trocknet“ sichtbar sein, nicht als Fehler wirken.

### 4.6 Die Spielsituationen im Einzelnen

| Situation | Bühne zeigt | Erzählung | Bedienung | heute möglich | später mit Mechanik |
|---|---|---|---|---|---|
| **Kampf** | Bandboden (Solo relativ zu Alaric; Party auf der echten 7-Punkt-Linie), Figuren mit HP-Balken, Zugleiste, Choreografie aus `enc.log` | Lesespalte; Kino-Modus optional; die Choreografie läuft zuerst | Figur anklicken = Ziel; Skillkarte = Reichweite leuchtet, Vorschau mit Kosten; Fläche = Getroffene vorab; Enter sendet; alles durch `validateActionSelection` | **ja, gebaut für den Solokampf** (Bilder 03–08). Die Partylinie liefert die Engine heute schon (`combatLine`, im Prototyp als `line` exportiert); gezeichnet ist sie im Prototyp noch nicht, es gibt keine Aufzeichnung mit Partykampf | Paarabstände im Solokampf (P03; laut ENT-307 erst nach Klärung der Bewegungsregeln), Ankündigung starker Angriffe (KAMPF-04). Absichtssymbole in jedem Zug sind verworfen (ENT-19) |
| **Erkundung (Ort)** | Ortsbild als Prospekt, Anwesende als Figuren, Hotspots (Brett, Tresen, Wege, Rast) | Lesespalte | Klick auf Hotspot = genau die Engine-Option; Figur = Personenkarte mit Aktionen | **ja, gebaut** (Bild 01) | feste Bühnenanker für Lore-Orte |
| **Erkundung (Dungeon)** | Seitenschnitt der Abschnitte, Dunkelheit dahinter, bekannte Gefahren und Riegel | Lesespalte; Raumchronik an den Kammern | Weiter-/Rückweg-Taste, „leise gehen“, Kammer anklicken | **ja** (Dungeonkarte gebaut, Bild 13; Seitenschnitt nicht) | Raumdaten (Ausgänge nach Seite, Größe, Licht) |
| **Handel** | Kontor: links Alarics Bündel nach IDs, rechts gesiegelte Angebote, daneben die Kreidetafel | Gesprächsstreifen; verbindlich ist nur, was gesiegelt ist | Mengenwahl je Position bis zur Restmenge; Summe aus `tradeDraft`; „Wo steht das?“ markiert den Textbeleg | **ja, gebaut** (Bilder 09, 10) | Warenkorb über mehrere Angebote (heute eine Auswahl je Nachricht, FP-06) |
| **Rast** | Kammer oder Rastplatz, Gefährten im Halbkreis, Zeitraffer. Feuer und Regen nur aus belegtem Ortsmerkmal bzw. Wetterfakt (ENT-388), Wache und Schutz nur, wenn gebucht (ENT-130, ENT-131) | keine bei ungestörter Rast; groß und mittig bei Unterbrechung | Dauerwahl über die Systemaktion `#rest`. Rast ist kein einheitlicher Zugtyp: Bleibt das PULSE-Fenster zu, ist `#rest` ein Systemfenster ohne Erzählung; öffnet es sich, wird daraus ein erzählter Zug (`native_actions.js` 148–161). Die Rastbühne braucht beide Wege | **ja, gebaut** (Bild 17, nur der Weg ohne Erzählung) | Wachplan als gebuchter Wert |
| **Reise** | Atlas als Buch zum Planen; während eines Reisezugs Schwellenzustand: alte Kulisse unscharf, Weg-Banner mit dem gewählten Ziel (aus `auth.gos`); Ankunft, Reisezeit und Tintenspur erst nach dem Weltabgleich | Reisezettel am Ziel | Ziel anklicken → Reisekarte → Aufbrechen; Zeit nur als „nah/Reise, Engine-Pauschale ohne Distanz“ | **ja, gebaut** (Bilder 11–12, 14) | gemalte Regionalkarte nur als Kulisse; Wege nach Wegstufe (ENT-199), keine festen Reisedauern (ENT-220), keine Entfernungsklassen (ENT-424, verworfen) |
| **Dialog** | Gegenüber als Halbfigur, Merkzettel aus Spielerwissen | Mittelspalte | Themenchips legen nur Entwürfe ✎ an | teilweise (Personenbuch gebaut) | Sprecherbelegung für wörtliche Rede |
| **Aufstieg** | Zeremonie in drei Stufen (Lauf am XP-Ring → System-Fenster → eigene Bühne für Rang/Klasse) | Bildunterschrift | Stepper mit Live-Vorschau (widerspricht ENT-40, siehe E6); Annehmen bestätigt; „Später“ immer möglich | **ja, gebaut** (Bilder 15, 16) | – |
| **Erstellung** | Erwachen als System-Sequenz: Klassenpodeste, Skillkarten, Charakterbogen | keine | Reiter-Stepper, jede Wahl bis zur Bestätigung folgenlos | **ja, gebaut** (Bild 28) | Namenswahl wäre eine Kanonänderung |

### 4.7 Und ein eigener Client?

Alle vier Entwürfe lassen sich so bauen, dass die teuren Teile in einen späteren eigenen Client wandern: Spielersicht-Modelle, Bühnenregie, Choreograf, Bühnenvorlagen und Bücher. Die Prototypen dieses Berichts sind bereits ein Beleg dafür: Sie laufen ohne ST, nur mit der Engine und dem Chat. **Ein eigener Client ist damit kein Umbau der Engine, sondern ein anderer Behälter für dieselben Teile.** Vorgezogen werden muss davon nichts. Was in ST gebaut wird, sollte nur sauber getrennt sein: Modell, Regie und Ansicht in eigenen Modulen, die ST-Brücke klein und abschaltbar.

---

## 5. Experimente – auch die gescheiterten

Jedes Experiment lief isoliert im Ordner dieses Berichts, ohne Modellaufruf. „Gelungen“ heißt: Es funktioniert auf echten Daten und ist im Prototyp bedienbar. „Gescheitert“ heißt: Der Ansatz wurde verworfen oder eine Annahme war falsch.

### 5.1 Übersicht

| Nr. | Experiment | Ergebnis |
|---|---|---|
| X1 | Engine im Browser ohne SillyTavern | **gelungen** |
| X2 | Vorberechneter Entscheidungsbaum | **gescheitert**, durch X1 ersetzt |
| X3 | Freitext ohne Planer über den alten Textinterpreter | **gescheitert** |
| X4 | Aufzeichnung folgen oder echt neu buchen | **gelungen**, nach einer Korrektur |
| X5 | Kampfbühne auf Bändern mit Choreografie | **gelungen**, nach drei Korrekturen |
| X6 | Flächenzauber mit Vorschau der Getroffenen | **gelungen** |
| X7 | Niederlage und Sieg als große Momente | **gelungen** |
| X8 | Reisezeit als „Untergrenze“ | **gescheitert**, Aussage korrigiert |
| X9 | Atlas mit allen Wegen gleichzeitig | **gescheitert**, vereinfacht |
| X10 | Aufbruch über den Atlas | **gelungen**, zeigt FP-03 |
| X11 | Dungeonkarte | **gelungen** |
| X12 | Handel mit Mengenwahl | **gelungen** |
| X13 | „Wo steht das?“ – Textbeleg in der Erzählung | **gelungen** |
| X14 | Systembefehle als Systemfenster | **gelungen** |
| X15 | Aufstiegszeremonie mit Vorschau | **gelungen**, mit Lücke |
| X16 | Klassenwahl als Schwelle | **gelungen** (Fixture) |
| X17 | Grafische Charaktererstellung | **gelungen**, Namensfeld korrigiert |
| X18 | Bücher und Chronik | **gelungen**, Chronik zu langsam |
| X19 | Fünf Präsentationsvarianten im Vergleich | **gemischt** |
| X20 | 760 px | **eingeschränkt brauchbar** |
| X21 | Eigene Medien laden | **gelungen** |
| X22 | Wissenslecks im eigenen Prototyp | **gefunden und korrigiert** |

### 5.2 Die Experimente im Einzelnen

**X1 – Engine im Browser (gelungen).** Die unveränderte Engine .289 samt Inhalten wird mit esbuild zu einem klassischen Skript gebündelt (1,8 MB) und läuft per Doppelklick aus dem Dateisystem. Dazu kommen 14 Spielstände aus User30 und den Fixtures (2,0 MB). Bis zur Bedienbarkeit vergehen rund 200–230 ms, die Faltung eines Spielstands mit 199 Nachrichten dauert 20–35 ms. Gebucht wird über genau den Pfad, den das HUD benutzt: `prepareGenerationAsync` mit einer `avereth_action_input`-Nachricht. **Bedeutung über den Prototyp hinaus:** Die Engine ist vom Host sauber genug getrennt, um ohne SillyTavern zu falten und zu buchen. Für einen späteren eigenen Client ist das eine gute Nachricht; Persistenz, Generierung und Revision fehlen dort natürlich.

**X2 – Vorberechneter Entscheidungsbaum (gescheitert).** Der erste Ansatz war, in Node für jede Szene die möglichen Züge vorzurechnen und als JSON auszuliefern. Das explodiert schon nach zwei Kampfrunden (vier Ziele × fünf Fähigkeiten × Bewegungen), und jeder Zweig braucht eine eigene Faltung. Verworfen zugunsten von X1, das beliebig viele Zweige live rechnet.

**X3 – Freitext ohne Planer (gescheitert).** Versuch, getippten Text direkt über den alten Textinterpreter (`playerTurn` aus `engine.js`) zu buchen. Die Ergebnisse wichen vom Produktpfad ab, weil Interceptor-Schritte und Revisionslogik fehlen. Ergebnis: Nur der HUD-Pfad ist produktgleich. **Freitext braucht im Spiel den Planer**, also einen Modellaufruf. Der Prototyp lässt deshalb als Freitext nur die aufgezeichnete Eingabe zu (Schaltfläche „⟳ aufgezeichnete Eingabe“) und sagt das offen.

**X4 – Aufzeichnung folgen oder neu buchen (gelungen nach Korrektur).** Wählst du dasselbe wie der Spieler damals, spielt der Prototyp die echte Erzählung und den echten Weltabgleich ab. Wählst du etwas anderes, bucht die Engine echt neu; Erzählung und Weltabgleich bleiben offen und sind so markiert. Der erste Vergleich war zu grob: „nur das Zimmer“ wurde als „Zimmer und Bad“ erkannt. Jetzt werden auch Positionen, Mengen und Heimlichkeit verglichen.

**X5 – Kampfbühne (gelungen nach drei Korrekturen).** Gegner stehen nach ihrem Band zu Alaric (Nahkampf, kurz, mittel, weit), Alaric links. Fähigkeit wählen → gültige Ziele leuchten (Engine-Prüfung) → Ziel anklicken → Vorschau mit Kosten und dem englischen Satz, den das HUD senden würde → Ausführen. Danach spielt die Bühne die gebuchten Records ab: Sprints, Zauberflug, Einschlag, Schadenszahlen, Balken, Fallen (Bilder 03–05). „Zug abspielen“ wiederholt ohne Buchung.
Gescheitert war zunächst zweierlei. Figuren im selben Band standen übereinander und waren nicht mehr klickbar. Und sprintende Gegner blieben an ihrer alten Stelle stehen. Danach gab es einen Mindestabstand je Band und das Ziel der Bewegung aus dem Endzustand. Die Jury hat in Bild 04 trotzdem noch überlappende Namensschilder gefunden („Goblin D / in B“, „mittelmittel“): Der Mindestabstand verteilte Gegner desselben Bands entlang der Distanzachse, und das liest sich als „näher“ oder „weiter“. Die dritte Korrektur staffelt Gleichstand jetzt in die Tiefe: eine vordere und eine hintere Reihe, die hintere kleiner und mit dem Namensschild oben; die Bandbeschriftung steht nur einmal je Band. Dieselbe Regel gilt jetzt auf der Ortsbühne: Ein Gegner mit gebuchtem Band steht dort nach diesem Band in der Tiefe. Vorher stand das Skelett auf LONG in Bild 02 groß im Vordergrund. **Lehre:** Die x-Achse ist Distanz und nichts anderes. Ohne Abstände zwischen Gegnern (die Engine kennt im Solokampf keine) muss die Bühne Gleichstand in der Tiefe auflösen, ohne eine Reihenfolge zu behaupten. *Nachtrag nach der Registersichtung:* Bei einer Party machte die Bühne jede Flucht still zum gemeinsamen Rückzug. Die Engine bietet beide getrennt an, und die Fluchtregel bleibt unverändert (ENT-372). Jetzt übernimmt die Bühne genau die gewählte Aktion. Außerdem rückten bei vier Goblins in einem Band die äußeren Figuren über die Grenze in die Nachbarzelle. Das zeigte eine Lage, die die Engine im Solokampf nicht kennt (ENT-307, ENT-455). Jetzt bleiben alle Figuren innerhalb ihrer Bandzelle. *Nachtrag nach der Gegenprüfung:* Die Bühne kannte nur eine Aktion je Zug. Kanon §5 erlaubt aber eine Haupt- und eine Nebenaktion in frei gewählter Reihenfolge, und das Produkt-HUD bietet dafür eine eigene Nebenaktionswahl (`action_composer.js`). Jetzt erscheint unter einem gewählten Angriff die Zeile „Nebenaktion: keine · Ausweichen · Näher gehen · Zurückweichen“ mit dem Schalter „zuerst/danach“. Die Bühne setzt daraus dieselbe Phase zusammen wie das HUD, und die Engine prüft sie als Ganzes. Die Klickprüfung bucht Angriff plus Ausweichen und findet beide Records in der gewählten Reihenfolge (Bild 03 zeigt die Zeile). Nicht gebaut sind Nebenaktions-Fähigkeiten und das eigene Schrittziel neben einem Flächenangriff.

**X6 – Flächenzauber (gelungen).** Arcane Wave lässt sich auf eine Figur oder auf ein Band zielen. Die getroffenen Gegner zeigt die Engine vorab (`validateActionSelection` → `preview.targets`), nicht die Oberfläche (Bild 06). In Runde 2 trifft die Welle auf das Nahkampfband alle vier Goblins.

**X7 – Niederlage und Sieg (gelungen).** Am Spielstand von Runde 2 führen Ausweichen, Fliehen und Zurückweichen zu Alarics Tod (der Spieler wählte damals die Welle) – der Prototyp zeigt „GEFALLEN“ mit Neustart (Bild 08). Flame Lance auf den Gallery Warden gewinnt wie in der Aufzeichnung den Bosskampf: Sieg, Stufe 7, Beute (Bild 07). Beides sind echte Buchungen der Engine, keine Inszenierung. *Nachtrag nach der Gegenprüfung:* Die Siegkarte verlangte zuerst einen Klick auf „Weiter“, bevor Szene, Handel oder Rast wieder bedienbar waren. Das ist eine Pflicht-Fortsetzung, die der Kanon ausschließt (§10). Jetzt kehrt die Szene sofort zurück. Das Ergebnis steht als Banner nur über der Bühnenfläche, fängt keine Klicks ab und verschwindet nach neun Sekunden; die Klickprüfung prüft das. Außerdem markierte die Zugleiste jeden Kämpfer außer Alaric als Gegner, im Partykampf also auch Gefährten. Sie folgt jetzt der Kampfseite der Engine. Diese zweite Korrektur ist nur im Code geprüft, denn keine Aufzeichnung enthält einen Partykampf.

**X8 – Reisezeit als „Untergrenze“ (gescheitert).** Der Atlas zeigte zuerst „≥ 60 min Untergrenze“. Die unabhängige Prüfung (FP-02) ergab: Ein PULSE-Halt bucht die halbe Pauschale, und Alaric kommt nicht an. „Mindestens“ war also falsch. Jetzt steht dort „Reise · Pauschale 60 min“ mit dem Hinweis, dass es keine Distanz und keine Ankunftszeit ist. Ein guter Beleg dafür, dass schon eine Zahl auf einer Karte eine Behauptung ist.

**X9 – Atlas mit allen Wegen (gescheitert, vereinfacht).** Der erste Atlas zog von Alarics Standort Linien zu jedem erreichbaren Ziel. Das ergab ein Spinnennetz – genau das „spaghetti-maze“, das 80 Days beschreibt. Jetzt leuchten erreichbare Orte nur auf, und erst das gewählte Ziel bekommt einen Weg. Die Legende ist einklappbar (Bild 11). **Offen bleibt:** Ein radialer Baum wird trotz Kennzeichnung als Geografie gelesen. Für den Atlas ist ein klar schematisches Layout (Ebenen, Zoomstufen, Ortspfad) ehrlicher als ein „schöner“ Baum.

**X10 – Aufbruch über den Atlas (gelungen).** Klick auf ein Ziel, „Aufbrechen“, optional „ungesehen bleiben“. Wählt man das aufgezeichnete Ziel, folgt der Prototyp der Aufzeichnung bis nach Hollowbrook. Bei einem neuen Ziel bucht die Engine den Aufbruch (`turn.begun`, `cmd.interpreted`, `cmd.resolved`, `pulse.rolled`, `outcome.recorded`), aber **der Ort ändert sich nicht**: Die Ankunft bucht erst der Weltabgleich nach der Erzählung. Der Prototyp sagt das in der Phasenleiste und in einer Meldung (Bild 14). Das ist FP-03 im Kleinen. *Nachtrag nach der Registersichtung:* Der Haken „ungesehen bleiben“ blieb nach dem Aufbruch gesetzt, und jeder weitere Aufbruch, auch über Hotspots und Layout A+, ging dann heimlich los. Das wäre Dauerschleichen, das ENT-39 ausschließt. Jetzt gilt der Haken wie im Produkt nur für den einen Aufbruch.

**X11 – Dungeonkarte (gelungen).** Aus `dungeonMapModel`: Ebenen, Abschnitte, Notizen, und für Unerkundetes gestrichelte Stummel, die erst die Engine beim Betreten auswürfelt (Bild 13).

**X12 – Handel mit Mengenwahl (gelungen).** Im Gasthaus: nur das Zimmer, Menge 1 → „I buy 1 × room for the night from innkeeper, broad woman for 15 gold in total.“ → Münzen −15 (Bild 09). Die bedingte dritte Position lehnt die Engine ab. In der Gildenhalle lehnt sie die Fibel ab: „Gesamtpreis 80 gold übersteigt dein Guthaben.“ Jede Summe und jede Ablehnung kommt aus `tradeDraft`, nicht aus der Oberfläche.

**X13 – „Wo steht das?“ (gelungen).** Am Markt sind beide Gebote des Händlers nicht bindend („the bid does not bind“). Ein Klick markiert die Stelle in der Erzählung, auf die sich das Angebot stützt: „Thirty-seven gold for all of it …“ (Bild 10). So wird sichtbar, warum ein genannter Preis nicht kaufbar ist.
Dabei fiel ein **echter Befund** auf: In Nachricht 197 tippte der Spieler „deal … accept 39 gold“. Die Erzählung beschreibt den Verkauf, die Engine bucht „Verkauf nicht erfolgt“. Erzählung und Buchung widersprechen sich. Für FP-06 ist das die beste Illustration: Eine Oberfläche, die nur der Prosa glaubt, würde einen Verkauf anzeigen, den es nicht gibt.

**X14 – Systembefehle (gelungen).** Rast, Punkte verteilen, Anlegen, Ablegen, Benutzen laufen als `#rest`, `#assign`, `#equip`, `#unequip`, `#use`, `#drop` mit exakter Objekt-ID. Die Engine bucht ohne Erzählung und liefert ein Systemfenster zurück; der Prototyp legt es wie der Host als Panel-Nachricht ab. „Rast bis Tagesanbruch“ im Gastzimmer ergibt genau die Aufzeichnung: 790 Minuten, HP 23→100. *Nachtrag nach der Faktenprüfung:* Meine Rastauswahl hatte eigene Dauern („4 Stunden“). Jetzt bietet sie dieselben Voreinstellungen wie das Produkt: 30 min, 1 h, 2 h, bis Tagesanbruch, bis zum Morgen. Bei einer Rast im Freien zeigte die Bühne außerdem ein flackerndes Feuer, obwohl kein Feuer gebucht war (ENT-388). Jetzt erscheint dort nur ein ruhiges Rastlicht.

**X15 – Aufstiegszeremonie (gelungen, mit Lücke).** Freie Punkte mit + und − verteilen, Vorschau der abgeleiteten Werte live aus `deriveCharacter` (5 Punkte auf INT und WIL: MP +32, MDEF +1), dann `#assign int 3 wil 2` (Bild 15). **Lücke:** Die Zugkarte der Engine (`turnChanges`) zeigt nach `#assign` nichts. Eine Zeremonie hat danach kein gebuchtes „vorher → nachher“, das sie zeigen könnte. Kleiner Befund, Kandidat für später. **Achtung, Entscheidungsbezug:** Diese Verteilfläche widerspricht ENT-40. Nach deinem User21-Feedback wurde die integrierte Verteilfläche in .277 entfernt; erhalten blieben nur `#assign`, Punktestand und Hinweis. Wieder eingeführt wird sie laut Register „nur nach ausdrücklicher Nutzerentscheidung“. Im Prototyp ist der Stepper deshalb nur ein Experiment: Er prüft, ob eine Zeremonie mit Live-Vorschau dein damaliges Urteil ändert. Wenn nicht, bleibt es bei `#assign` (Kapitel 8). *Nachtrag nach der Registersichtung:* Die Verteilfläche ließ sich auch im Kampf öffnen, obwohl die Engine dort nicht verteilt (ENT-356, ENT-357). Jetzt ist der Knopf im Kampf gesperrt und nennt den Grund. Der Code liest dafür `growthModel.calm`. In den aufgezeichneten Kämpfen gab es keine freien Punkte, deshalb ist das nur im Code geprüft, nicht im Ablauf gezeigt.

**X16 – Klassenwahl (gelungen mit Fixture).** In User30 gab es keine Klassenwahl, daher eine markierte Fixture. Annahme von „Spellweaver's Insight“ bucht `class.evolved` und `decision.closed` (Bild 16).

**X17 – Charaktererstellung (gelungen, korrigiert).** Klasse wählen, zwei von sechs Startskills wählen, Werte live aus dem echten Erstellungsablauf (Bild 28). Der erste Entwurf hatte ein Namensfeld mit dem Hinweis, den Namen übernehme die Engine aus dem Gespräch. **Das war falsch:** Der Name ist in `campaign_start.json` fest gesetzt (Alaric Red). Jetzt zeigt der Prototyp ihn fest an; eine Namenswahl wäre eine Kanonänderung.

**X18 – Bücher (gelungen, Chronik zu langsam).** Charakter, Inventar, Chronik, Personen, Aufträge öffnen in je rund 260 ms (Bilder 18–22). Die Chronik braucht 520–615 ms, weil sie jeden Zug einzeln faltet, um Wissen nicht zurückzuschreiben. Im Produkt liefert `projection.turns()` dasselbe ohne Neuberechnung.

**X19 – Präsentationsvarianten (gemischt).** Über den Designschalter (⚙) lassen sich Layout und Erzählform am selben Spielstand umstellen:

| Variante | Eindruck | Urteil |
|---|---|---|
| **Hybrid** (Rahmen + Bühne + Spalte) | Wirkt wie ein Spiel, alles in Reichweite. Die Erzählspalte nimmt der Bühne Fläche. | stärkste Grundform |
| **Erzählbühne mit Untertiteln** (Bild 23) | Visual-Novel-Gefühl, sehr filmisch. Bei 200–400 Wörtern aber zerhackt und klickintensiv. | nur als Kino-Modus |
| **Modusbildschirme** (Bild 24) | Im Kampf sehr stark: Bühne groß, nur das Nötige. Für Stadt und Handel zu karg. | stark für Kampf |
| **Layout A+** (Bild 25) | Funktional, bekannt, wenig Spielgefühl. | Vergleichsmaßstab |
| **Erzählung als Buch** (Bild 26) | Schön zu lesen, aber die Bühne verschwindet. | für Chronik/Rückblick |
| **Erzählung aus** | Überraschend brauchbar für schnelles HUD-Spiel: Bühne und Zugkarte genügen. Aber Such-, Jagd- und Fährtenergebnisse stehen nur in der Prosa (ENT-446) und gehen hier verloren. | als Option für Überflieger, nur mit erstem Absatz |

**X20 – 760 px (eingeschränkt).** Mit Reitern für Charakter, Szene und Seite funktioniert der Rahmen, aber die Bühne wird eng (Bild 27). Als Rückfall für schmale Fenster reicht es.

**X21 – Eigene Medien (gelungen).** Über „Eigene Medien“ lässt sich ein lokaler Avereth-Medienordner wählen. Hintergrund, Musik und Ambient wählt dann die Medienlogik der Engine (`chooseBackground`, `audioChoice`, `trackFile`), dieselbe wie im Spiel. Ohne Ordner zeigen die Prototypen gezeichnete Platzhalter.

**X22 – Wissenslecks im eigenen Prototyp (gefunden und korrigiert).**
- `combatView` exportierte Stufe, Rang, Körperbau und Modell der Gegner; die Figurenwahl nutzte Körperbau und Modell. → entfernt; die Art kommt aus der Personenkarte; Verborgene und Gegner in voller Deckung erscheinen nicht.
- Das Personenbuch zeigte Berufe nach der laxen Regel. → jetzt die strenge Regel aus `hint_slot.js` (nur öffentlich oder Alaric bekannt).
- Das Inventar zeigte rohe Objekt-IDs. → „Stück 1/4“; die ID steht nur noch im Tooltip und im gesendeten Befehl.
- *Nachtrag nach der Gegenprüfung der Registersichtung:* Die strenge Rollenregel galt nur im Personenbuch. Szene, Figurenwahl und Handelsfenster übernahmen den Beruf ungefiltert aus `peopleModel`. → `views.mjs` setzt jetzt für alle Personen die strenge Regel, die Engine-Datei ist neu gebaut (ENT-144). In allen 14 Aufzeichnungen gibt es an keiner Nachricht einen Unterschied zwischen beiden Regeln; das Leck ist also bisher nur möglich, nicht beobachtet. Das gilt genauso für das Produkt (7.4).
- *Nach der dritten Gegenprüfung:* Bühne, Personenspalte und Kampfvorbereitung nahmen Personen ungefiltert aus `peopleModel`. Verborgene Gegner und Gegner in voller Deckung wären dort erschienen, nur die laufende Kampfbühne filterte sie. → `views.mjs` filtert jetzt überall `scene.concealed` und volle Deckung, auch in der Zugleiste. In den Aufzeichnungen war nur Alaric selbst je verborgen; das Leck war also möglich, aber nicht beobachtet. Das Produkt hat dieselbe Lücke (7.4).
- *Ebenfalls nach der dritten Gegenprüfung:* Die Kampfbühne kürzte jedes Engine-Label vor der ersten Klammer. Dort stehen aber Pflichthinweise: beim Return Stone „trägt nur Alaric“ (ENT-345), beim Sprint „ganzer Zug, zwei Bänder“, beim Ausweichen „−25 % Distanzschaden“. → Sie stehen jetzt als zweite Zeile am Knopf und in „Gewählt“. Die Flucht-Taste wählte im Partykampf den gemeinsamen Rückzug, weil die Engine ihn zuerst anbietet. → Sie wählt jetzt die Einzelflucht, und die Markierung folgt dem Engine-Schlüssel statt der Art. Das Inventar zeigt den Benutzen-Knopf und den Hinweis der Engine jetzt wie das HUD (sofort oder als erzählter Zug), und das Charakterbuch nennt Lernziele mit ihrem Label statt mit der internen ID.
- *Ebenfalls nach der Gegenprüfung:* Der Atlas markierte Gildenhallen mit einer Lilie (⚜), die Kulisse der Halle trug ein rotes und ein blaues Banner. ENT-278 legt das Gildenzeichen aber fest: Schwert und Stab gekreuzt hinter rundem Schild, Bronze auf Dunkelgrün. Atlas, Legende und Kulisse zeigen jetzt eine vereinfachte Form genau dieses Zeichens. Ein Platzhalter in fremder Wappenform hätte sich leicht festgesetzt.
- *Ebenfalls nach der Gegenprüfung:* Der Knopf „Einladen“ an einer Person hatte keine Wirkung. Jetzt sendet er wie das Produkt `#party invite <id>`. Die Engine verlangt dafür eine Entscheidung der Person durch das Modell (`party_decision`). Der Prototyp sagt das offen und bucht nichts, statt eine Antwort zu erfinden.
- *Ebenfalls nach der Gegenprüfung:* Das Handelsfenster zeigte rohe Objekt-IDs unter den Waren. → Die ID steht jetzt im Tooltip. Sichtbar wird sie nur, wenn zwei Zeilen gleich heißen und sonst nicht zu unterscheiden wären (Bilder 09–10 neu aufgenommen).
- *Nachtrag nach der Registersichtung:* Der Zielknopf an einem Auftrag erschien für jedes Auftragsziel, auch für einen Ort, den Alaric noch nicht kennt. → jetzt nur für bekannte Orte oder angebotene Wege, wie im Produkt (`hub.js`). Ein reservierter Fundort bleibt so verborgen (ENT-174, ENT-177, ENT-219).
- Ein Rest bleibt bewusst: Die Prototypen enthalten die vollständigen aufgezeichneten Chats, also auch Verborgenes und den rng-Seed. Für deine eigene Aufzeichnung ist das harmlos – SillyTavern hat denselben Chat im Browser. Angezeigt wird nur, was die Ansichtsmodelle freigeben.

**Historischer Befund am Rand:** In der Aufzeichnung stehen englische Aktionssätze mit deutschen Kartenbeschriftungen, etwa „I head for Weiter nach charcoal-burner's hut.“ (Nachrichten 21, 25, 85, 87, 91). .289 hat das bereits behoben (`action_text.js`, Kommentar „User30 .289 (B4, C30-10)“). Neue Prototypzüge erzeugen korrekte englische Sätze.

---

## 6. Bewertung der Prototypen

### 6.1 Was du ausprobieren kannst

`prototypen/index.html` öffnen (Doppelklick genügt). Von dort führen Kacheln zu 14 Spielständen. Alles läuft lokal, ohne Modellaufruf, ohne Speichern: Jeder Prototypzug lebt nur im Browser-Tab, Neuladen setzt zurück.

| Szene | Herkunft (Chat bis Nachricht) | Was sich dort lohnt |
|---|---|---|
| Gildenhalle | User30, bis Nachricht 13 | Brett lesen, Auftrag annehmen, Fibel kaufen wollen (wird abgelehnt), Atlas (M), Rast |
| Goblins in Sicht | User30, bis Nachricht 41 | „Kampf beginnen“, Fähigkeit 2, Goblin C anklicken, Enter – Choreografie ansehen |
| Kampf, Runde 2 | User30, bis Nachricht 43 | Arcane Wave aufs Nahkampfband (wie damals) oder Ausweichen (tödlich) |
| Stufe 4 | User30, bis Nachricht 47 | Aufstieg verteilen mit Live-Vorschau |
| Gasthaus | User30, bis Nachricht 59 | Nur das Zimmer kaufen statt Zimmer und Bad |
| Gastzimmer | User30, bis Nachricht 65 | Rast bis Tagesanbruch (folgt der Aufzeichnung) |
| Catacombs Teil 3 | User30, bis Nachricht 89 | Dungeonkarte, Unerkundetes |
| Gallery Warden | User30, bis Nachricht 95 | Bosskampf mit Sieg |
| Aufbruch | User30, bis Nachricht 107 | Atlas, Ziel wählen, Aufbrechen |
| Hart & Hide I/II | User30, bis Nachricht 193 bzw. 197 | Nicht bindende Gebote, „Wo steht das?“ |
| Endstand | User30, bis Nachricht 199 | Alle Bücher (C, I, J, P, Q) |
| Mit Gefährten | Engine-Fixture | Partydarstellung (in User30 gab es keine Gefährten) |
| Rang E: Klassenwahl | Engine-Fixture | Klassenwahl annehmen (User30 endete auf Stufe 13, Rang F) |
| Charaktererstellung | Engine-Erstellungsablauf | Klasse und zwei Startskills |

Tasten: 1–8 Aktionsleiste · Enter ausführen · Esc abbrechen · C I J P Q M für die Bücher und den Atlas · ⚙ Designschalter (Layout, Erzählform, Hintergrund, Animation, Dichte).

### 6.2 Bilder

| | |
|---|---|
| ![](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/bilder/01_szene_gildenhalle.jpg) **01** Szene: Rahmen, Bühne mit Hotspots, Erzählspalte, Aktionsleiste | ![](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/bilder/02_szene_katakombe.jpg) **02** Dungeon: Kulisse, Ausgänge, Kartenzugang |
| ![](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/bilder/03_kampf_zielwahl_vorschau.jpg) **03** Kampf: Fähigkeit gewählt, gültige Ziele, Engine-Prüfung, Satz fürs HUD | ![](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/bilder/04_kampf_choreografie.jpg) **04** Choreografie aus gebuchten Records |
| ![](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/bilder/05_kampf_zugergebnis.jpg) **05** Nach dem Zug: Kampfverlauf mit Rechenweg | ![](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/bilder/06_kampf_flaechenvorschau.jpg) **06** Flächenzauber: Getroffene laut Engine |
| ![](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/bilder/07_kampf_sieg.jpg) **07** Sieg mit Stufe und Beute | ![](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/bilder/08_kampf_gefallen.jpg) **08** Niederlage |
| ![](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/bilder/09_handel_gasthaus_menge.jpg) **09** Handel mit Mengenwahl | ![](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/bilder/10_handel_markt_textbeleg.jpg) **10** Nicht bindendes Gebot, Textbeleg markiert |
| ![](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/bilder/11_atlas_reich_ziel.jpg) **11** Atlas: Ziel gewählt, nur dieser Weg | ![](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/bilder/13_atlas_dungeon.jpg) **13** Dungeonkarte |
| ![](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/bilder/14_zug_phasen_reise.jpg) **14** Zugphasen: gebucht, Erzählung und Weltabgleich offen | ![](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/bilder/15_aufstieg_zeremonie.jpg) **15** Aufstieg mit Live-Vorschau |
| ![](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/bilder/16_klassenwahl.jpg) **16** Klassenwahl (Fixture) | ![](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/bilder/17_rast.jpg) **17** Rast |
| ![](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/bilder/20_buch_chronik.jpg) **20** Chronik | ![](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/bilder/19_buch_inventar.jpg) **19** Inventar |
| ![](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/bilder/23_variante_vn_untertitel.jpg) **23** Erzählbühne mit Untertiteln | ![](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/bilder/24_variante_modus_kampf.jpg) **24** Modusbildschirm Kampf |
| ![](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/bilder/25_variante_a_plus.jpg) **25** Layout A+ | ![](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/bilder/28_charaktererstellung.jpg) **28** Charaktererstellung |

Alle 29 Aufnahmen liegen in `bilder/`.

### 6.3 Bewertung nach Bereichen

Das ist mein Urteil aus dem Bauen und Durchspielen, **kein Nutzertest**. Dein eigenes Urteil am eigenen Bildschirm zählt mehr.

| Bereich | Spielgefühl | Übersicht | Klarheit der Handlung | Klickaufwand | Korrektheit | Gesamturteil |
|---|---|---|---|---|---|---|
| **Kampfbühne** | hoch – erstmals ein sichtbarer Kampf | gut | sehr gut: gültige Ziele leuchten, Vorschau mit Kosten | 2–3 Klicks, Doppelklick 1 | Engine prüft jede Wahl | **überzeugend** |
| **Flächenzauber** | hoch | gut | sehr gut: Getroffene vorab | 3 Klicks | Engine-Vorschau | **überzeugend** |
| **Sieg/Niederlage** | hoch | gut | gut | 0 | gebucht | **überzeugend** |
| **Szene mit Hotspots** | mittel–hoch | gut | gut | 1 | Hotspots aus Engine-Optionen | **überzeugend, braucht Assets** |
| **Handel** | mittel | gut | sehr gut: Bindung sichtbar | 2–3 | `tradeDraft` | **überzeugend** |
| **Textbeleg** | niedrig (Werkzeug) | gut | sehr gut | 1 | Belegspannen der Engine | **überzeugend als Komfort** |
| **Aufstieg** | mittel | gut | gut | 5–10 | Vorschau aus Formeln | **gut, Zugkarte fehlt; widerspricht ENT-40** |
| **Klassenwahl** | hoch | gut | gut | 1 | gebucht | **überzeugend** |
| **Rast** | mittel (Nachtfall-Animation) | gut | gut | 2 | Systembefehl | **gut** |
| **Atlas** | mittel | mittel | gut nach X9 | 2–3 | Ortswissen echt, Lage Demo | **brauchbar, Layout offen** |
| **Dungeonkarte** | mittel | gut | gut | 1 | `dungeonMapModel` | **gut** |
| **Bücher** | mittel | sehr gut | gut | 1 | Ansichtsmodelle | **gut** |
| **Chronik** | mittel–hoch | gut | gut | 1 | zugweise gefaltet | **gut, zu langsam** |
| **Zugphasen** | – | gut | sehr gut | 0 | ehrlich offen | **notwendig** |
| **Charaktererstellung** | mittel | gut | gut | 3–4 | echter Ablauf | **gut** |
| **Erzählung als Untertitel** | hoch kurz, niedrig lang | schlecht | schlecht | viele | – | **nur Kino-Modus** |

**Was mich am meisten überzeugt hat:** die Kampfbühne mit Engine-Prüfung. Zum ersten Mal sieht man, wo die Gegner stehen, wen man treffen kann und was es kostet – und trotzdem behauptet die Oberfläche nichts, was die Engine nicht gebucht hat.

**Was am wenigsten überzeugt hat:** der radiale Atlas. Er sieht nach Karte aus, ist aber keine. Hier ist die ehrlichere Form (Ortspfad, Ebenen, Liste mit Siegeln) wahrscheinlich die bessere.

**Was sich als unverzichtbar herausstellte:** die Phasenleiste. Ohne sie wirkt jede gebuchte, aber noch nicht erzählte Änderung wie ein Fehler.

### 6.4 Was echt ist und was Demo

| Element | Quelle |
|---|---|
| Werte, Balken, Münzen, Uhr, Ort | Engine: Faltung des Chats, `statusModel` |
| Personen, Rollen, Handlungen | Engine-Daten über ein eigenes Spielersicht-Modell (`werkzeuge/views.mjs`): Aktionen aus `peopleModel`, Rollen nach der strengen Regel aus `hint_slot.js` |
| Kampf: Gegner, HP, Bänder, Fähigkeiten, Kosten, gültige Ziele, Flächenvorschau | Engine: `availableActions`, `validateActionSelection`, Kampfzustand gefiltert |
| Kampfverlauf, Schaden, Sieg, Tod | Engine: `outcome.recorded` |
| Handel: Positionen, Summen, Bindung, Ablehnungen | Engine: `tradeDraft`, `offerRows` |
| Wege, Ziele, Atlas-Ortswissen, Dungeonkarte | Engine: `travelOptions`, `knownPlace`, `dungeonMapModel` |
| Aufstiegsvorschau, Angebote, Klassenwahl | Engine: `deriveCharacter`, `growthModel`, `development.accept` |
| Systemfenster (Rast usw.) | Engine: Systembefehle |
| Englische Aktionssätze | Engine: `naturalText` |
| Erzählung und Weltabgleich bei gleicher Wahl | Aufzeichnung User30 |
| Erzählung und Weltabgleich bei anderer Wahl | **offen** (bräuchte Modell) |
| Bühnenbilder, Silhouetten, Effekte | **Demo** (ersetzbar durch eigene Medien) |
| Lage der Orte im Atlas | **Demo** (Engine kennt keine Koordinaten) |
| Party- und Rang-E-Szenen | **Fixture** aus den Engine-Testdaten |

### 6.5 Messwerte und Tests

- **Laden bis bedienbar:** 205–229 ms (4 Spielstände, Chromium).
- **Faltung:** 8–35 ms je Spielstand (13 bis 199 Nachrichten).
- **Bücher:** rund 260 ms; Chronik 520–615 ms.
- **Automatische Klickprüfung:** 19 Abläufe in Playwright (Kampfbeginn, Haupt- plus Nebenaktion, Fläche, Tod, Boss, Handel, Markt, Aufstieg, Klassenwahl, zwei Rasten, zwei Atlasreisen, Dungeonkarte, Bücher, Auftrag, Varianten, 760 px, Erstellung). Alle bestanden, 0 Konsolenfehler. Zuletzt nach den Korrekturen aus Fakten- und Registerprüfung erneut gelaufen; die zweite Atlasreise prüft jetzt auch, dass „ungesehen bleiben“ nach dem Aufbruch zurückgesetzt ist, und der Bosskampf, dass nach dem Sieg kein Klick nötig ist.
- **Modellaufrufe:** 0. Der Prototyp ersetzt den Modellzugang durch eine Funktion, die jeden Aufruf ablehnt und protokolliert.

### 6.6 Was nicht gebaut wurde

- **Swipe, Edit, Neu laden, Revision:** Die Prototypen haben keinen Chatverlauf zum Bearbeiten. P6 ist nur zur Hälfte abgedeckt (Phasen und Vortippen ja).
- **Freitext:** braucht den Planer (X3).
- **Echte Sprites, Porträts, Klänge:** keine Assets vorhanden; Silhouetten sind Platzhalter.
- **Figuren vor deinen echten Hintergründen:** nicht gezeigt. Die Prototypen können deinen Medienordner laden (X21), aber deine Bilder liegen nicht im Repository. Alle Aufnahmen dieses Berichts zeigen deshalb gezeichnete Platzhalter. Genau hier liegt das wichtigste ungeprüfte Versprechen (Hinweis der Kunst-Jury):
  - Bleiben dunkle Silhouetten auf Nacht- und Dungeonbildern lesbar?
  - Stehen die Figuren auf dem Boden des jeweiligen Motivs oder schweben sie?
  - Was bleibt von einem 16:9-Bild übrig, wenn die Bühne nur ein Drittel der Höhe hat?
  
  Das gehört in den Stiltest (Kapitel 7.3, Schritt 1).
- **Beute-Stapel, Mehrfachauswahl, Verkaufsfilter:** nur das Grundinventar.
- **Sitzungsrückkehr („Wo war ich?“):** nur als Idee.
- **Einbau in SillyTavern:** bewusst nicht. Der nächste technische Schritt wäre ein Rahmen-Experiment in der ST-Sandbox (Kapitel 7).

---

## 7. Empfehlungen

Alles in diesem Kapitel ist ein **Vorschlag**. Ob und wann etwas ins Produkt kommt, entscheidest du (Kapitel 8). Bis dahin gelten D1, F3, ENT-310, ENT-40 und die übrigen Festlegungen unverändert.

### 7.1 Kurz gesagt

1. **Zielbild:** das „Avereth-Proszenium“ aus Kapitel 4.4. Rahmen B mit fünf Konstanten, darin eine Wechselbühne neben einer festen Lesespalte, rechts ein Fokusflügel als Listen-Zwilling der Bühne, dazu die Bücher. Kampf, Handel, Reise und Rast sind Bühnenbilder im selben Rahmen, keine getrennten Oberflächen.
2. **Kein Umweg über A+.** Ich revidiere meine Phase-1-Empfehlung. Ein Rahmen um das echte ST-Chatfenster ist technisch machbar und risikoarm (Kapitel 3.4). A+ bleibt als Rückfall für schmale Fenster, nicht als Zwischenstufe.
3. **Die Kampfbühne ist der größte Hebel** und zugleich am besten vorbereitet. Fast alle Daten liefert die Engine schon (Records, Bänder, Vorschau, Zielprüfung). Sie braucht deine Entscheidung zu F3 und ENT-310 und eine kleine Auswahl-API im Composer.
4. **Vor jedem Produktschritt: Spielersicht-Modelle.** Das Leck im heutigen Produkt (Kapitel 3.4) und die Lecks in meinem eigenen Prototyp (X22) zeigen: Ohne eigene, gefilterte Modelle je Fläche verrät jede neue Oberfläche früher oder später Verborgenes.
5. **Die Zugphasen gehören sichtbar in den Rahmen.** Ohne sie wirkt jede gebuchte, aber noch nicht erzählte Änderung wie ein Fehler.

### 7.2 Was heute geht – und was später Mechanik braucht

| Baustein | Mit heutigen Engine-Daten | Braucht eine kleine lesende Engine-Funktion | Braucht neue Mechanik oder eine Weltmodellentscheidung |
|---|---|---|---|
| Rahmen, Werte, Party, Ziel, Wirkungen | ✓ (`statusModel`, `questsModel`) | | |
| Zugphasen-Leiste | ✓ (`action_status`, settled-Regel in `turn_changes`) | | |
| Kampfbühne Solo (Bänder relativ zu Alaric) und Party (7-Punkt-Linie) | ✓ Solo gebaut; Party: Daten vorhanden (`combatLine`), im Prototyp nicht gezeichnet | | Paarabstände im Solokampf (P03, erst nach Klärung der Bewegungsregeln, ENT-307); Ankündigung starker Angriffe (KAMPF-04). Absichtssymbole in jedem Zug sind verworfen (ENT-19) |
| Zielwahl per Klick, Reichweite, Flächenvorschau | ✓ (`validateActionSelection`, gebaut) | Auswahl-API im Composer (ST-seitig, keine Mechanik) | |
| Kampfvignette für Ein-Zug-Kämpfe | ✓ (`enc.log`, Kampf aktiv nach dem Zug ja/nein) | | |
| Szene mit Hotspots und Figuren | ✓ (`travelOptions`, Personenaktionen, Brett, Rast) | einheitliche Rollenregel (strenge Regel aus `hint_slot.js` für alle Flächen) | feste Bühnenanker für Lore-Orte |
| Handel mit Mengen, Bindung, Textbeleg | ✓ (`tradeDraft`, gebaut) | | Warenkorb über mehrere Angebote (heute eine Auswahl je Nachricht) |
| Rast mit Zeitraffer | ✓ (`#rest`, gebaut) | Vorschau „bei voller Dauer: HP/MP/STA“ mit derselben Formel wie die Erholung | Wachplan als gebuchter Wert |
| Atlas als Wissensbuch mit Quellsiegeln | ✓ (`knownPlace`, `travelOptions`) | | eine gemalte Regionalkarte nur als Kulisse. Wege nach Wegstufe statt Kilometer (ENT-199), keine festen Reisedauern auf der Karte (ENT-220). Entfernungsklassen hast du verworfen, „keine Atlasarbeit“ (ENT-424) |
| Dungeon-Seitenschnitt | ✓ (`dungeonMapModel`) | | Raumdaten (Ausgänge nach Seite, Größe, Licht) |
| Chronik je Zug mit damaligem Wissen | ✓ (gebaut) | Zwischenspeicher je Zug (heute 520–615 ms) | |
| Aufstiegszeremonie in drei Stufen | ✓ (Level-, Skill-, Rang- und Klassenereignisse) | Zugkarte nach `#assign` (heute leer, X15) | |
| Klärungsrückfragen als Knöpfe | | Kandidaten-IDs in den Rückfragen der Handler (heute nur Text) | |
| Stichwort-Links in der Erzählung | ✓ (Spielerwissen, ST-MessageFormatter) | | |
| Sitzungsrückkehr („Wo war ich?“): letzter Zug, Ort, Ziel, offene Angebote als Programmheft-Seite ohne Modellaufruf | ✓ (Chronik, `questsModel`, letzter Zug) | | |
| Sprechblasen mit Sprecher | | | Sprecherbelegung für wörtliche Rede |
| Erzählung als Kino-Modus | ✓ (reine Ansicht) | | |
| Figuren, Porträts, Klänge | Assets nötig (CC0 oder eigene) | | |

### 7.3 Vorgeschlagene Reihenfolge

Das ist eine Reihenfolge für **Forschung und Entscheidung**, keine Implementierungsfreigabe.

**Schritt 0 – Du probierst die Prototypen aus.** `prototypen/index.html` öffnen, die Szenen durchspielen, die Varianten über ⚙ umschalten. Deine Eindrücke entscheiden die Fragen in Kapitel 8 besser als jeder Bericht.

**Schritt 1 – zweite Prototyprunde, isoliert wie diese.**
- **Abspiel-Harness mit echten Zeiten:** Wartezeit bis zur Erzählung (heute ohne Streaming im Median rund 27 s), wahlweise ein Stream im gemessenen Anbietertempo, Weltabgleich mit der gemessenen Verzögerung (User30: Median 15 s). Erst damit lassen sich Lesespalte, Vortippen, „Tinte trocknet“ und das Hinterherhinken der Bühne wirklich erleben.
- **Bühnenregie als reine Funktion mit Tabellentests,** dazu Kampfvignette und Schwellenzustand bei Reisen.
- **Stil-A/B am selben Kampf, vor deinen echten Hintergründen** (mit deinem Medienordner, X21): Scherenschnitt mit Lichtkegel, CSS-Token, Pixel-Sprites (CC0). Erst danach Assets sammeln. Die Kunst-Jury rechnet damit, dass Pixelfiguren vor den gemalten Hintergründen aufgeklebt wirken; das sollte der Test zeigen, nicht ein Bericht.
- **Messgrößen:** Modellaufrufe (Soll 0), Bühnenumbauten je Zug (Soll ≤ 1), Höhenwechsel während des Lesens (Soll 0), Zeit bis zur nächsten Aktion, Klicks je Zug.

**Schritt 2 – Rahmen-Experiment in der ST-Sandbox.** Ein markierter Sandbox-Build, nie deine Spielinstallation:
- der Rahmen um das echte `#sheld` (nie `display:none`);
- die Composer-Auswahl-API;
- ein Spielabend mit Mock-Modell, um Swipe, Bearbeiten, Stop und Doppelgenerierung zu prüfen.

**Möglicher Zwischenschritt – was auch ohne Bruch von D1 ginge** (Vorschlag der Architektur-Jury). Einige Bausteine bringen schon in Layout A etwas und verbauen nichts:
- Spielersicht-Modelle mit Whitelist und Invarianztests;
- der Zugphasen-Chip an der Statuszeile;
- Zeremonien und Bücher als ST-Popup (braucht deine Antwort auf E9);
- die Kampfbühne als Darstellung in der letzten Kampfnachricht. Das wäre F3-konform. Anklickbare Figuren statt der heutigen Zielknöpfe brauchen aber eine Neufassung von ENT-310 (E2).

Jeder dieser Bausteine wandert später unverändert in den Rahmen. Ob du diesen Weg willst oder lieber direkt über E1 entscheidest, ist offen.

**Schritt 3 – Produkt, nach deinen Entscheidungen zu D1 und F3.** In dieser Reihenfolge, weil jede Stufe für sich spielbar bleibt:
1. Spielersicht-Modelle mit Whitelist und Invarianztests, als Grundlage für alles Weitere;
2. Rahmen mit Zugphasen;
3. Kampfbühne als einzige Kampfsteuerung;
4. Bücher (Charakter, Inventar, Personen, Chronik);
5. Atlas als Buch;
6. Szenenbühne mit Hotspots;
7. Zeremonien;
8. Assets und Klang.

**Langfristig – eigener Client.** Kein Engine-Umbau nötig: Die Prototypen laufen schon heute ohne ST, nur mit Engine und Chat. Wer in ST sauber trennt (Modell, Regie, Ansicht, kleine Brücke), baut damit gleichzeitig am Client.

### 7.4 Befunde für die Produktpflege

Diese Punkte sind beim Forschen aufgefallen. Sie sind **nicht** behoben (keine Produktänderungen in diesem Auftrag) und gehören in eine normale Produktrunde, falls du sie dort haben willst:

- **Leck im heutigen HUD:** In `hud.js` (Zeilen 326–334) erscheint unter „Visible · not in the fight yet“ auch, wer verdeckt ist oder in voller Deckung steht.
- **Dasselbe Leck in `peopleModel`:** Die Personenkarten (`people.js`, genutzt von `hub.js`) lesen nur `scene.present` und filtern weder `scene.concealed` noch volle Deckung. `atmosphere.js` filtert dagegen. Eine ungesehen eingetroffene Gruppe stünde als Personenkarte da. In User30 kam das nicht vor (nur Alaric selbst war je verborgen), möglich ist es.
- **Uneinheitliche Rollenregel:** `people.js`, `panes.js` und `hud.js` lesen den Beruf ungefiltert; nur `hint_slot.js` beachtet „öffentlich oder bekannt“ (FP-01). In den 14 Aufzeichnungen weicht an keiner Nachricht die laxe von der strengen Regel ab; auch das ist also möglich, aber nicht beobachtet.
- **Weitere Projektionslecks:** `knowledgeOf` gibt `claim.truth` heraus; der rng-Seed liegt im gefalteten Zustand; `s.places` enthält unbekannte Orte (FP-01). Für die heutige Oberfläche harmlos, für jede neue Fläche eine Falle.
- **Historische Smoke-Modi:** `people275` und `line279` laufen seit 02.12.2026 nicht mehr und sind nirgends als veraltet markiert (FP-08).
- **Zugkarte nach `#assign`** ist leer (X15).
- **Erzählung und Buchung widersprechen sich** in User30, Nachricht 197–198 (Verkauf erzählt, nicht gebucht). Das ist kein UI-Fehler, aber ein gutes Testbeispiel für Handel.

### 7.5 Was ich nicht empfehle

- **A+ als produktive Zwischenstufe.** Doppelter Umbau, wenig Spielgefühl (X19).
- **Erzählung als Untertitel oder VN-Leseband als Standard.** Zerhackt Prosa, kostet Klicks (X19, V2). Als Kino-Modus für Kampf und Zeremonien ja.
- **Ein Kampfbildschirm für jeden Kampf.** In User30 endeten 10 von 13 Kämpfen im selben Zug (V4, nachgezählt).
- **Den Atlas als Dauerfläche** oder mit Distanzen und Ankunftszeiten. Die Engine kennt weder Koordinaten noch Reisedauern (FP-02, X8, X9).
- **Bühnenpositionen, die wie Raumwahrheit aussehen.** Nur Bänder und die Partylinie sind räumlich wahr.
- **Sprites oder Porträts sammeln, bevor der Stil entschieden ist.**
- **P03 oder andere Mechanik vorziehen, nur damit die Bühne schöner wird.** Die Bühne zeigt, was die Engine bucht, nicht umgekehrt.
- **Generative Bilder im Spiel.** Weder nötig noch gewünscht. Die vorhandenen 85 Motive plus Silhouetten tragen eine Bühne.

---

## 8. Offene Entscheidungen für dich

Hier steht, was **nur du** entscheiden kannst. Jede Frage nennt die heute geltende Festlegung, die Optionen und meine Empfehlung. Nichts davon ist vorentschieden. Am besten beantwortest du die Fragen nach dem Ausprobieren der Prototypen.

### 8.1 Grundsatzfragen

| # | Frage | Heute gilt | Optionen | Meine Empfehlung |
|---|---|---|---|---|
| **E1** | Soll Avereth einen **vollflächigen Spielrahmen** bekommen statt nur Layout A? | D1: ausschließlich Layout A (ENT-25) | a) Layout A bleibt · b) A+ als Zwischenstufe · c) Rahmen-Experiment in der ST-Sandbox, danach Entscheidung · d) direkt Rahmen im Produkt | **c)** – erst die Sandbox (Kapitel 7.3, Schritt 2), dann D1 neu fassen |
| **E2** | Soll die **Kampfbühne die Kampfsteuerung** sein (Ziel per Klick auf die Figur)? | F3: Kampfbedienung in der letzten Kampfnachricht; ENT-310: passive Übersicht ohne Zielknöpfe | a) bleibt wie heute · b) Bühne als einzige Kampfsteuerung, Kampfnachricht wird Protokoll · c) beides parallel | **b)** – ein Entwurf, ein Sendepfad, eine Steuerfläche. c) wäre die „parallele Kampfsteuerung“, vor der das GPT-Review zu Recht warnt |
| **E3** | Wo lebt die **Erzählung**? | Chat-Spalte von ST | a) feste Lesespalte neben der Bühne (im Prototyp erprobt) oder darunter (nicht gebaut) · b) VN-Leseband als Standard · c) je Modus ein anderer Platz · d) a) mit zuschaltbarem Kino-Modus und einklappbarer Spalte („Überflieger“) | **d)**, Spalte neben der Bühne. Eingeklappt zeigt sie mindestens den ersten Absatz, weil Such- und Fährtenergebnisse nur in der Prosa stehen (ENT-446) |
| **E4** | Welcher **Figurenstil**? | – (keine Figuren) | a) Scherenschnitt mit Goldkante · b) CSS-Token/Kartenfiguren · c) Pixel-Sprites (CC0) · d) gemalte Porträts | **erst ein Stil-A/B** am selben Kampf (Kapitel 7.3, Schritt 1). Meine Vermutung: a) wirkt über den vorhandenen Hintergründen am geschlossensten |
| **E5** | **Modusbildschirme** oder durchgehender Rahmen? | – | a) durchgehender Rahmen mit Wechselbühne · b) eigene Vollbildschirme je Modus · c) Rahmen, nur Kampf mit eigener großer Bühne | **a)**, mit atmenden Flügeln im Kampf |

### 8.2 Einzelfragen zu bestehenden Festlegungen

| # | Frage | Heute gilt | Meine Empfehlung |
|---|---|---|---|
| **E6** | Soll beim Aufstieg eine **Verteilfläche mit Live-Vorschau** zurückkommen? | ENT-40: nach deinem User21-Feedback entfernt; nur `#assign` | Probier sie im Prototyp (Szene „Stufe 4“). Wenn sie dich nicht umstimmt, bleibt es bei `#assign`. Ich habe keine starke Präferenz. |
| **E7** | **Globale Spieltasten** (1–8, C I J P Q M)? | Masterplan §6.3: keine globalen Kürzel, die ST belegt | Nur bei offenem Spielrahmen und ohne Textfokus, abschaltbar |
| **E8** | **Deckende Flächen** (94–96 %) oder dunkles Glas über Bildern? | Masterplan §6.3 | Glas mit geprüftem Kontrast je Bildmotiv; Lesespalte bleibt deckend |
| **E9** | Dürfen **MessageFormatter** und **Popup-API** von ST genutzt werden? | Masterplan §6.1: nicht genutzt | Ja, für Stichwort-Links und Bücher. Quick Replies, Function Calling und Tracker weiter nicht |
| **E10** | **Spannung vs. Sofortinfo:** Soll die Bühne gebuchte Ergebnisse (Treffer, Fallen) zeigen, bevor die Erzählung sie erzählt? | – | Einstellung „Bühne sofort / mit der Erzählung / erst nach dem Lesen“. Standard „sofort“, solange Streaming aus ist: sonst stünde die Bühne im Median rund 27 s still. Mit Streaming wäre „mit dem ersten Text“ der bessere Standard |
| **E11** | Soll man in der Charaktererstellung den **Namen** wählen können? | `campaign_start.json`: Alaric Red, fest | Kanonfrage, keine UI-Frage. Ich würde den Namen fest lassen |
| **E12** | **Atlas-Form**: radial, Ortspfad mit Listen oder Kartentisch? | – | Ortspfad + Ebenen + Liste mit Quellsiegeln für den Alltag, Kartentisch nur während einer Reise. Der radiale Atlas hat am wenigsten überzeugt |
| **E13** | Soll ein **Entwurf während des Weltabgleichs vorgemerkt** werden können (Senden bleibt gesperrt)? | Sperrregel aus `actionStatusView` | Ja, mit Neuprüfung gegen `base_revision`. Braucht eine fachliche Freigabe |
| **E17** | Wie erscheint eine **HUD-Handlung im Chat**: als kurze Handlungsmarke oder weiter als englischer Spielersatz? | englischer Spielersatz; `extra.display_text` verwaltet die Runtime | Handlungsmarke als reine Anzeige aus `avereth_action_input`, ohne in `display_text` zu schreiben. Der Spielersatz bleibt, was das Modell liest |
| **E18** | **Bewegung und Rituale:** Profil Voll, Ruhig oder Aus als Standard? Titelkarten nur beim Erstbesuch, immer oder nie? | – | Standard „Ruhig“, Titelkarte nur beim Erstbesuch, höchstens ein Ritual je Zug. Jede Animation endet mit jeder Taste und verdeckt nie Text |
| **E19** | **Rechter Flügel:** kompakte Liste aller Anwesenden mit Aktionen (bewusst doppelt zur Bühne) oder nur ein Inspektor nach Auswahl? | Leitregel „nichts doppelt“ | Liste mit Inspektor darüber. Häufige Handlungen bleiben ein Klick; die Liste ist zugleich der Weg ohne Bühne und ohne Maus |
| **E20** | Ist der ehrliche **Reise-Schwellenzustand** (die Ankunft erscheint erst mit dem Weltabgleich; in User30 waren alle 31 Ankünfte in der Antwort gebucht, im Median 49 s nach dem Senden) erträglich? | FP-03: Die Ankunft wird nach der Erzählung gebucht. ENT-24 (verworfen): keine Ankunft vor der Erzählung. ENT-412: nur gekoppelte Wege werden vorab gebucht | Erst am Prototyp spüren. Wenn er stört, nur die Darstellung verbessern: Weg-Banner mit Ziel, Titelkarte bei der Ankunft. Eine frühere Ankunftsbuchung hast du verworfen (ENT-24). Laut Register wird sie nur bei mindestens 3 Verlusten je 100 GO-Schritte wieder geöffnet, also aus Messdaten, nicht aus einem Eindruck am Prototyp |
| **E21** | Ab wann werden die **Alt-HUDs** in den Antworten ausgeblendet, wenn ein Rahmen steht? | F4 und ENT-72: Charakter- und Partypanel ausgeblendet, Weltpanel bleibt | Mit dem Rahmen auch das Weltpanel ausblenden, im Rückfallmodus A wieder zeigen |
| **E22** | Ein **zweites Register** (kühles System-Glas) neben Bronze und Gold? | D2: ein Bronze-/Gold-Designsystem | Als Studie ja (Kapitel 4.4, „Zwei Register“). Erst nach dem Stiltest entscheiden |
| **E23** | Sollen **Hintergründe generischer Orte beim Wiederbesuch** weiter wechseln, oder steht jeder Ort fest auf seinem Bild? | ENT-385 (O1-B): generische Nebenorte rotieren bei bestätigter neuer Ankunft | Auf einer Bühne fällt ein wechselndes Bild stärker auf als heute im Hintergrund. Ich würde es nach dem Stiltest am Prototyp entscheiden, nicht vorher |
| **E24** | **Gesichter:** nur Alaric, Party und von dir selbst besetzte NPCs, generische Rollenporträts oder gar keine Gesichter? | – (keine Porträts außer Alaric) | Alaric und Party mit Porträt, alle anderen als Figur mit Identitätsmarke (Farbe, Initial). Eine Besetzungsliste für wichtige NPCs nur als Option |
| **E25** | Soll ein **Kampf, der im selben Zug endet**, nur einen kurzen Kampfklang über der Ortsmusik bekommen statt voller Kampfmusik? | Musikwahl nach Situation (`audio_select.js`) | Ja, als Klangtupfer im Musikkanal mit kurzem Absenken. Sonst wechselt die Musik bei den meisten Kämpfen (User30: 10 von 13) binnen Sekunden hin und zurück. Ein eigener dritter Kanal für Ereignisklänge widerspräche UI-I7 und ENT-387 (zwei Kanäle) und bräuchte eine eigene Entscheidung |

### 8.3 Register und Produktpflege

| # | Frage | Meine Empfehlung |
|---|---|---|
| **E14** | Soll die **Registerneubewertung** (Kapitel 2, `REGISTER_NEUBEWERTUNG.md`) ins kanonische Register übernommen werden: Kategorien, fehlende Ideen, Prüfvermerke? | Erst nach E1 und E2. Vorher würde sie Entscheidungen vorwegnehmen. Die fehlenden Ideen mit Wert „hoch“ könnten schon jetzt als Forschungseinträge aufgenommen werden. |
| **E15** | Sollen die **Produktbefunde** aus 7.4 (HUD-Leck und Personenkarten-Leck, Rollenregel, Smoke-Modi, `#assign`-Zugkarte) in die nächste Produktrunde? | Ja, zumindest die beiden Lecks und die Rollenregel. Alle drei sind klein und betreffen Spielerwissen. |
| **E16** | Sollen die Prototypen als Werkzeug weiterleben, etwa als Testbühne für neue Engine-Versionen? | Ja. Mit dem Bauskript und der Klickprüfung lassen sie sich für jede Engine-Version neu erzeugen. Sie zeigen sofort, ob die Ansichtsmodelle noch tragen. |

---

## 9. Anhänge

### 9.1 Dateien im Begleitordner

Alles liegt in [`AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/`](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/).

| Pfad | Inhalt |
|---|---|
| `README.md` | Kurzanleitung: was wo liegt und wie man die Prototypen startet |
| `prototypen/index.html` | **Startseite der Prototypen**: Kacheln zu 14 Spielständen und zur Charaktererstellung, Legende „echt/Demo“ |
| `prototypen/spielflaeche.html` | die Spielfläche (Rahmen, Bühne, Erzählung, Aktionsleiste, Bücher, Atlas, Kampf, Handel, Rast, Aufstieg) mit Designschaltern |
| `prototypen/charaktererstellung.html` | grafische Charaktererstellung über den echten Erstellungsablauf |
| `prototypen/js/*.js`, `prototypen/css/proto.css` | Prototyp-Code: `kern` (Laden, Faltung, Senden, Phasen), `kampf`, `handel`, `atlas`, `buecher`, `aufstieg`, `figuren` (SVG-Silhouetten), `erstellung`, `varianten` |
| `prototypen/engine/avereth_engine_289.js` | die **unveränderte** Engine .289 samt Ansichtsmodellen als ein Skript, damit alles per Doppelklick läuft |
| `prototypen/engine/chats.js` | die aufgezeichneten Spielverläufe (User30 sowie zwei Engine-Testfixtures) |
| `werkzeuge/views.mjs` | die **Spielersicht-Modelle** der Prototypen (Kampf, Personen, Atlas, Chronik, Inventar). Hier sitzt der Filter, der Verborgenes zurückhält. |
| `werkzeuge/build_prototyp.mjs`, `engine_entry.template.mjs` | Bauskript: erzeugt `prototypen/engine/` aus einem Engine-Checkout neu |
| `werkzeuge/klickpruefung.cjs` | die automatische Klickprüfung (19 Abläufe, Playwright) |
| `bilder/` | 29 Aufnahmen aus den Prototypen (1920 px) |
| `REGISTER_NEUBEWERTUNG.md` | Neubewertung aller 205 Registereinträge und 110 historischen Entscheidungen, Sichtung der übrigen Registerentscheidungen, fehlende Ideen, alte Einschränkungen, Prüfvermerke und Abschlusskritik. **Nicht angewendet.** |
| `register_details/*.md` | ausführliche Bewertung je Eintrag in sechs Gruppen: Bedienkonzept, Prototyp-Situation, Architekturhinweis, Belege |
| `daten/register_neubewertung.json` | dieselbe Neubewertung maschinenlesbar, für eine spätere Registerpflege. **Nicht angewendet.** |
| `daten/faktenpruefung_visionen.json` | die 45 nachgeprüften Zahlen- und Funktionsangaben der vier Entwürfe mit Urteil und Beleg (4.3) |
| `PRUEFPROTOKOLL_GPT_PUNKTE.md` | die vollständigen Prüfprotokolle zu FP-01 bis FP-08 und §5 |
| `QUELLEN.md` | alle externen und internen Quellen der Recherche |

### 9.2 Datenherkunft und Nachbau

**Engine:** `experiment/287-architecture-simplification` auf `9bef629d`, Version .289. Gelesen wurde in einem schreibgeschützten Arbeitsbaum. Gebündelt sind `src/` und `content/` unverändert, ergänzt nur um `werkzeuge/views.mjs`. Das Bauskript schreibt ausschließlich nach `prototypen/engine/`.

**Spielverläufe:**
- **User30:** der archivierte Testlauf (Snapshot 03, Nachrichten 0–198 mit 99 Spielerzügen; der ganze Lauf endete auf Stufe 13, Rang F; der Prototyp-Ausschnitt bis Nachricht 198 steht auf Stufe 11, Rang F). Je Nachricht bleiben nur Name, Rolle, Text und `extra` erhalten. Beim Bau wird geprüft, dass die Faltung der gekürzten Nachrichten dasselbe Ergebnis liefert wie die Faltung des Originals.
- **Party** und **Charakter/Rang E:** Engine-Testfixtures aus `tests/ui/fixtures/scenarios.json.gz` (s09, s10). Sie sind in der Oberfläche blau als „Fixture“ markiert, weil User30 keine Gefährten hatte und Rang E nie erreicht hat.

**Was ein Prototypzug tut:** Er hängt eine Spielernachricht mit `extra.avereth_action_input` an (dieselbe Form wie das HUD) und ruft `prepareGenerationAsync` der Engine auf. Die Engine bucht Würfe, Kampf, Handel und Systembefehle selbst. Den Modellzugang ersetzt eine Funktion, die jeden Aufruf ablehnt und zählt (Ergebnis: 0 Aufrufe). Erzählung und Weltabgleich übernimmt der Prototyp nur dann aus der Aufzeichnung, wenn die Wahl genau der damaligen entspricht. Sonst bleiben beide sichtbar **offen**.

**Nachbau:**

```bash
cd recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/werkzeuge
```

```bash
AVERETH_ENGINE=<engine-checkout>/avereth-engine ESBUILD=<pfad>/esbuild node build_prototyp.mjs
```

```bash
node klickpruefung.cjs
```

### 9.3 Prüfprotokolle zu den GPT-Punkten

Siehe [`PRUEFPROTOKOLL_GPT_PUNKTE.md`](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/PRUEFPROTOKOLL_GPT_PUNKTE.md): je Punkt Befund, Folge für die Oberfläche und Belegstellen im Code .289.

### 9.4 Quellen

Das vollständige Verzeichnis steht in [`QUELLEN.md`](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/QUELLEN.md). Die für die Empfehlungen wichtigsten:

| Thema | Quelle | wofür |
|---|---|---|
| Lesetempo | Brysbaert 2019, Metaanalyse zur Lesegeschwindigkeit (gwern.net/doc/psychology/linguistics/2019-brysbaert.pdf) | Stream kommt schon fast im Lesetempo; Bremsen bringt nichts |
| Textdarstellung | Nutzerstudie zu Text-Einblendung, arXiv 2504.20365 | kein Rückwärts- oder Zufallseinblenden; eher schnell |
| Untertitelnormen | Netflix-Untertitelrichtlinien (backlothelp.netflix.com) | warum Untertitel für Prosa nicht taugen |
| ST-Streaming | SillyTavern 1.19.1, `public/scripts/sse-stream.js` (lokal) | Smooth Streaming verzögert die Pipeline |
| ST-Stichwort-Links | SillyTavern 1.19.1, `public/scripts/message-formatter.js` (lokal) | Erzählung als Navigationsfläche |
| Animation | MDN Web Animations API; Aerotwist „FLIP your animations“ | Endzustand zuerst, Animation als Schminke |
| Bewegung reduzieren | MDN `prefers-reduced-motion`; WCAG 2.1 „Three Flashes“ | Bewegungsprofile, keine Blitze |
| Kampfbühne | Darkest Dungeon (Wiki) | Seitenansicht, Bänder, Querschnitt |
| Freie Assets | Kenney (CC0), game-icons.net (CC BY 3.0), 0x72 DungeonTileset II | Stil-A/B ohne eigene Zeichnungen |
| Erzählfenster | Disco Elysium (UI-Artikel bei 80.lv), Roadwarden-Devlog | Lesespalte neben Bild |
| Karte als Tagebuch | inkle, Postmortem Sorcery! (Game Developer) | Reiseerzählung am Ort |
| Erstellung | Solasta Dev-Update 14; Pathfinder WotR | Vorschlagsknopf, Vorschau nur des Sicheren |
| Engine | `avereth-engine` .289 (`9bef629d`): `src/ui/projection.js`, `src/ui/model/*`, `src/action_input.js`, `src/v4/*`, `content/rules_text.json` | alle Engine-Befunde dieses Berichts |

### 9.5 Prüfprotokoll der Prototypen

| Prüfung | Werkzeug | Ergebnis |
|---|---|---|
| 19 bedienbare Abläufe (Kampfbeginn, Haupt- plus Nebenaktion, Fläche, Tod, Boss, Handel, Markt, Aufstieg, Klassenwahl, zwei Rasten, zwei Atlasreisen, Dungeonkarte, Bücher, Auftrag, Varianten, 760 px, Erstellung) | `klickpruefung.cjs` | 19 ohne Absturz und ohne Konsolenfehler, auch nach der letzten Korrekturrunde; harte Erwartungen nur in 3 Abläufen (Nebenaktion, Boss, zweite Atlasreise), die übrigen protokollieren ihre Werte |
| Ladezeit, Faltung, Bücher | Messskript (Chromium) | bedienbar nach 205–229 ms; Faltung 8–35 ms; Chronik 520–615 ms. Die „~260 ms“ für die übrigen Bücher waren ein Messartefakt (fester Wartewert); laut Schlussprüfung öffnen sie in wenigen Millisekunden, die Chronik in rund 300 ms. Neue Messung offen. |
| Lecksuche: interne Kennungen im sichtbaren Text | Durchlauf aller Szenen und Bücher | keine Roh-IDs sichtbar (nach Korrektur im Inventar, X22) |
| Lecksuche: verborgene Gegner, Stufen, Ränge | Prüfung des Kampf-Ansichtsmodells | Verborgene (`scene.concealed`) gefiltert, volle Deckung wird wie im Produkt gezeigt; Stufe, Rang, Körper und Modell entfernt (X22). Der Rechenweg im Kampfverlauf nannte bis zur Schlussprüfung DEF/MDEF/ATK der Gegner und ist entfernt. |
| Rollenregel | Abgleich mit `hint_slot.js` | nur öffentliche oder Alaric bekannte Berufe |
| Modellaufrufe | Zähler im Ersatz-Modellzugang | ausgeführt: 0. Angefordert wird ein Modell z. B. beim Einladen (party_decision); der Ersatzzugang lehnt ab und meldet es. Nicht automatisch ausgelesen. |
| Schreibzugriffe | Prototyp hat keinen Speicherpfad | kein Spielstand wird gespeichert; nur die Designeinstellungen (Layout, Erzählform) liegen im localStorage des Browsers |
| Bilder | Renderlauf (deviceScaleFactor 2) | 29 Aufnahmen, 0 Fehler. **Teils aus früheren Ständen:** 00, 13–17 und 28 stammen aus älteren Läufen (Bild 14 zeigt noch das alte Banner), und keines zeigt die Korrekturen der Schlussprüfung. Neuaufnahme offen. |
| Bericht und Register | adversarialer Prüf-Workflow | siehe Kapitel 2.7 und 9.6 |

### 9.6 Schlussprüfung des Berichts (Zwischenstand)

Nach dem Zusammensetzen haben fünf unabhängige Prüfagenten den ganzen Bericht samt Begleitmaterial gegen Engine .289, User30, Register, Kanon und die Prototypen gelesen. Sie hatten fünf Blickwinkel: Technik und Fakten, Visionen, Prototypen, Register und Konsistenz. Sie haben **94 Befunde** gemeldet. Die meisten sind kleine Ungenauigkeiten: falsche Zählungen, doppelt belegte Abkürzungen wie „E1“, zu absolute Formulierungen. Einige wiegen schwerer:

- **Ein echtes Leck im Prototyp:** Der aufklappbare Rechenweg im Kampfverlauf zeigte DEF, MDEF und ATK der Gegner, die das Produkt nur über `#audit` zeigt. **Behoben**, der Kampfverlauf zeigt jetzt nur Schaden, TP und Wortlaut.
- **Weitere Lecks im Produkt, über 7.4 hinaus:** `sceneHandle` (scene_handles.js:37/54) bildet den Namen Unbenannter aus dem ersten Beruf ohne Sichtbarkeitsprüfung. `personLabel` (catalog.js:49) setzt im Handelsentwurf sogar den echten Namen ein, den Alaric nicht kennt. Dazu zeigen „Present“ im World-Panel und die Kopfzahlen des HUD (hud.js 164, 190–201, 397) verborgene Personen. Alles ist im Code möglich, aber in den drei Aufzeichnungen nicht beobachtet.
- **Volle Deckung ist kein Wissensleck:** Die Gegnertabelle des Produkts zeigt sie. Nur `scene.concealed` ist verborgen. Der Prototyp folgt dem jetzt. Ob Figuren in voller Deckung zu sehen sein sollen, bleibt eine offene Gestaltungsfrage.
- **Überzeichnete Aussagen:** Ein Rahmen um `#sheld` ist nicht erprobt, sondern nach Quelltextlektüre „mittel aufwendig, mechanisch risikoarm, im Layout mittleres Risiko“. Einige Zeilen in 4.6 tragen „gebaut“, obwohl nur Teile gebaut sind. Die Partylinie ist im Prototyp nicht gezeichnet, Fixture-Daten dafür gibt es aber.
- **Spannungen mit verbindlichen Festlegungen, die 2.6 nicht mitzählt:** E19 gegen Leitregel 3, E21 gegen ENT-72/MP-F4, E22 gegen MP-D2, E23 gegen ENT-385, Bühnenregie gegen Masterplan §6.4/ENT-71. Außerdem die „Akt-Karte“ gegen ENT-02, die „Haltungsseite“ gegen NPC-15/ENT-25, gezählte „Momente“ gegen ENT-09 und die fehlende Frage zu UI-21 (Revisionssemantik).

**Stand bei Abbruch:** 5 Befunde sind im Prototyp behoben, 5 teilweise. Alle übrigen sind offen und noch **nicht** in den Text eingearbeitet. Die vollständige Liste mit dem Korrekturvorschlag und Stand je Befund steht in [`ARBEITSSTAND_FORTSETZUNG.md`](AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/ARBEITSSTAND_FORTSETZUNG.md). Bis zur Einarbeitung gilt: **Wo ein Befund dort einer Aussage dieses Berichts widerspricht, hat der Befund Vorrang.** Die Bilder stammen teils aus früheren Ständen. Bild 14 zeigt zum Beispiel noch das alte Banner, und keines zeigt die Korrekturen aus dieser letzten Runde.
