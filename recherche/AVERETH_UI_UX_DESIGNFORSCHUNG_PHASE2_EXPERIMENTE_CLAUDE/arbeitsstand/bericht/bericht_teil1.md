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

@@KURZFASSUNG@@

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
