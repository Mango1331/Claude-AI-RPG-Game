# Avereth – unabhängige GPT-Gegenreview zum Mechanik-Verknüpfungs-Audit (.315 → .316)

**Stand:** 19.12.2026 · Fachreview, keine Produktimplementierung, keine Releasefreigabe.  
**Gegenstand:** [01_CLAUDE_AUDIT.md](01_CLAUDE_AUDIT.md) (Blob `f2c79eddd9c5975fe439eb3c84d936af72f3b962`), U37 und das neue Codex-Korrekturpaket.

## 1. Referenzen und Vorgehen

- Historische Produktbasis/U37: A0 `f3717673eba7b1d6e4d9ae3ed798fec39ddb7fa1`, Build `.315`.
- Claude hat den zwischenzeitlichen A0-Stand `9e433fbf` gelesen, nicht getestet.
- GPT: Original-Chat und Eventexport des vollständigen U37 (M0–268), Nutzerfeedback, Claudes Bericht und relevante Produktpfade der historischen Basis sowie A0 `d90dac27cba54976a6efae137ed85d9fc54e0f3b` (C2) geprüft. Anschließend die beiden weiteren Produktcommits `876c82e0` und `9437b814a0d6b165a0779358e540acc8f6c71049` (Build .316) über den Diff C2→Releasekandidat abgeglichen. Der letzte Diff ändert weder Routen- noch Kampfauflösung, aber den Composer, die Vorschau der gezogenen Waffe und die Animation. Zu diesem Remote-Abgleich war main `6c9271bd8091849b4a5600308ee0c5d9ff992199`.
- Codex-Zwischenbericht: [CODEX_GEGENREVIEW_UND_PATCH.md](../../testrun_10b/user-20261218-221805-315/CODEX_GEGENREVIEW_UND_PATCH.md) (gelesener Blob `5f222e757b7c581d45cd27f122197097efbd8145`). Nachtrag: der inzwischen aktualisierte Bericht (Blob `ef503eb7484f6156047acfd3f37fe37b3311d191`) dokumentiert 1109/1110 bei `9437b814` (keine Freigabe), danach A0 `2449bca04f95fa7edb65c8144cbcb2e3bf3017f8`: gemeinsamer Feldarbeits-/Attempt-Schutz in commands.js und aktualisierte Regressionen, 46/46 gezielt laut Codex. Den Ein-Commit-Diff geprüft. Die Schlussprüfung auf diesem SHA war zum letzten Abgleich noch offen. Das ändert die Restbefunde nicht, stärkt jedoch MV-02s Forderung, die vorhandenen Feldaktionen nur anzuschließen.
- Eigenständige Stichprobe am echten, unveränderten Routenmodul mit aus den Original-Events bis M180 rekonstruiertem Ortsbestand und originalen Zeitregeln (siehe §2). Kein vollständiger Fold des gesamten Runs, kein neuer OpenRouter-Aufruf, kein Browser-Smoke und keine eigenständige Gesamt-Abnahme des .316-Patches. Befunde außer dieser Routenprobe beruhen auf Originaldaten und statischem Code-/Diff-Abgleich. Aussagen über mögliche Spielerfolgen sind keine ausgeführten Replays.

**Urteil:** Der Audit erfüllt den Auftrag sehr gut: vorhandene Mechaniken und ihre Schnittstellen statt neuer großer Systeme; insbesondere freie Reisen, Feldarbeit, Wachstum und Kampf-Regelkonsistenz. Die 19 IDs sind nicht 19 voneinander unabhängige Fehler, sondern teilweise UX-Ergänzungen, Regelentscheidungen und Überschneidungen mit U37. Claudes Befundliste inhaltlich übernehmen, aber die Folgepakete gegen .316 neu abgrenzen. **Nicht parallel auf A0 schreiben. Erst Codex-Abschluss und Gegenreview .316, dann ein klar begrenztes Folgepatch-Bündel.** Keine neue globale Balance-Simulation erforderlich.

## 2. Originalfälle und unabhängig ausgeführte Routenprobe

Der letzte U37-Export enthält M0–268 (269 Nachrichten, 134 Nutzereingaben: 96 strukturierte Aktionsauswahlen, 22 Hash-Eingaben, 16 Freitext). Die 85 `cmd.resolved`-Events verteilen sich auf 48 `resolved` und 37 `authorized`; keine Ablehnung in dieser Teilmenge. **Authorized ist keine Garantie für eine gebuchte Aktion.** Es gibt außerdem verworfene Weltdeltas (28) sowie z. B. M229 mit Rückfrage ohne ein solches Command-Event. Das stützt die insgesamt gute Bedienbarkeit und Claudes Positivfälle, nicht eine allgemeine Fehlerfreiheit.

M158: Ashbridge-Gildenhalle → Shelter Fringe, 315 Spielminuten. M162: Der Narrator erzeugt den Willow Stand als Kind von Shelter Fringe; kurze lokale Bewegung (15 Minuten) und Suche (10 Minuten). M180: Willow Stand → Gildenhalle, nur 60 Minuten. M208/224: Bei der Reise nach Boar Brow sind 100 von 375 Minuten verbucht, anschließend 275 Restminuten; M234 Rückweg 375. Die Fortsetzungsbuchung ist ein erhaltenswerter Positivfall.

**Tatsächlich ausgeführte GPT-Probe:** Aus `campaign.started`, `place.created` und `place.updated` bis M180 die Ortsdaten rekonstruiert; `src/v4/routes.js::travelPlan` und `geography.js::navigationAddress` der .315 mit `content/rules.json` geladen. Für die sechs frischen Reiseabfragen (kein laufender Passage-Zustand) ergab sich:

| Von → nach | Minuten | Routenart |
|---|---:|---|
| Gildenhalle → Shelter Fringe | 315 | town/wild |
| Shelter Fringe → Gildenhalle | 315 | wild/town |
| Shelter Fringe → Willow Stand | 15 | estimate |
| Willow Stand → Shelter Fringe | 15 | estimate |
| Gildenhalle → Willow Stand | 60 | estimate |
| Willow Stand → Gildenhalle | 60 | estimate |

Die kartierte Adresse des Elternorts lautet `dusk-10c`, der Kindort hat keine `navigationAddress`. Damit ist MV-01 unabhängig reproduziert, in **beiden** Richtungen. Ursache: `end()` nutzt `navigationAddress`, dessen Sonderfälle keine allgemeinen Kindorte erfassen; `routePlanner` fällt bei fehlendem Anker auf `baseMinutes` zurück. Die Elternauflösung `surroundings` existiert, wird dafür aber nicht generell eingesetzt. Die 60 Minuten sind kein allgemeiner Wert für alle unbekannten Orte (lokal 15 Minuten, weitere Sonderfälle).

## 3. Einzelgegenreview

Die Hinweise sind Ergänzungen zum Originalaudit; positive Befunde und ursprüngliche Nutzerentscheidungen bleiben erhalten. A0-spezifische Aussagen unten beziehen sich auf den geprüften C2-Zustand plus die drei nachfolgenden Diffs, nicht auf eine durchgeführte .316-Releaseabnahme.

| ID | Bewertung / zusätzlicher Abnahmepunkt |
|---|---|
| MV-01 | **Bestätigt, höchste Priorität.** Siehe §2. Nächsten sinnvollen kartierten Elternanker verwenden, nicht blind bis zum Reich hochlaufen. Lokale Zu-/Abgänge sinnvoll buchen, keine erfundene Geometrie, keine doppelte lokale Strecke. Beide Richtungen, mehrstufige Kinder, echte Dungeon-/Stadtsonderfälle und völlig unkartierte Gebiete testen. UI-Zeit, Buchung, PULSE-Halt und gespeicherte Restzeit dieselbe Routengrundlage. Bestehende Passage nicht rückwirkend neu berechnen. C1 änderte bereits eine andere Atlas-Auflösung; deshalb neuer Baseline-Fall. |
| MV-05 | **Bestätigt:** `atlas-model.js` setzt ongoing nur für continue, Ziel aus approaching. `travel_options.js` kennt bereits underway/Weiterreise. Also nicht „keine Weiterreise“, sondern fehlendes deutliches Ziel/Restweg im Atlas. Aktive gültige Passage vor veraltetem Annäherungsziel bevorzugen; mehrere Intents nicht vermischen. |
| MV-04 | **Bestätigt, aber mehr als Button.** `intent.drop` beendet aktive/pausierte Intents, nicht automatisch `scene.passage` oder approaching. Reiseziel aufgeben ≠ abgebuchte Wegstrecke zurücksetzen. Zielaufgabe, Fortsetzen, Umkehren oder Umleiten klar trennen; aktuellen Halt, bereits bezahlte Minuten und Weglogik wahren. Keinen Teleport oder automatische Questaufgabe einführen. |
| MV-17 | **Sinnvoll:** Reise-/Rastvorschau früh mit MV-01 koppeln. Ankunftszeit unter Vorbehalt eines Halts, Erholung aus tatsächlichen HP/MP/STA/Rastregeln, Tageswechsel und volle Werte beachten. „Bis vollständig erholt“ wäre eine eigene Regel, nicht bloß Anzeige; kein automatischer unendlicher Rastlauf. |
| MV-02 | **Hoher Komfortgewinn:** Feldoptionen nicht nur im Gilden-/Questblatt. Codex A1/B2 und 2449bca0: typisierte Feldarbeit und Pin-Suche sind jetzt vorhanden; bestehende Aktion lokal anschließen, alle passenden aktiven Verträge zeigen statt willkürlich einen zu wählen. Dieselbe Engine-Aktion, kein zweiter Buchungs-/PULSE-Pfad, gültiger Zustand/Revision und Gefahr beachten. |
| MV-03 | **Bestätigt.** Bei erreichter Teilmenge und unmöglichem Vollabschluss existiert automatische Teilabrechnung; freiwilliger früher Abschluss braucht explizite Wahl. Warnung vor endgültigem Verzicht auf Restbelohnung, tatsächliche Gold-/XP-/Party-Abrechnung und kein zweiter Claim. |
| MV-06 | **Bestätigter Konsistenzgewinn.** Questziel aus gemeinsamer kanonischer Domänenfunktion abbilden, nicht Engine von UI-Modell abhängig machen. Mehrere Ziele, ready/Abgabe, unbekannte Orte. Gildenreise existiert schon in Atlas-Shortcuts/Travel Options; nur kontextuellen Anschluss ergänzen, nicht die freie Welt wieder an Gilde binden. |
| MV-07 | **Bestätigt.** `#passives` als Verwaltungsöffnung ist bereits PULSE-frei, Annahme/Later nicht konsequent. Reine Angebotsannahme (Skill, Passiv, Klasse) ohne PULSE, Zeit- und RNG-Verbrauch; kurze Erzählung erhalten, Later lokal ohne Zug. Gemischte echte Weltaktion weiter regulär behandeln; keine zusätzliche lange Erzähler-/Extractor-Runde nur für einen Menütext verlangen. `#class` optional als Zugang zur gleichen Auswahl, keine zweite Regel. |
| MV-08 | **Teilüberlappt B4.** Composer berücksichtigt inzwischen zuerst gewählte Annäherung/Waffenwechsel, und U37-Hold. Andere Nebenaktionen bleiben zu prüfen. Aus `combatSlot` und geordneter Auswahl ableiten statt weitere Sonderfälle; genau eine Haupt- plus Nebenaktion im erlaubten Umfang, transparente Reihenfolge. Eine alleinige Nebenaktion kann den eigenen Zug beenden: UI muss das vorher sagen, Gegnerzug nicht verschlucken. |
| MV-09 | **Bestätigt, hochprioritär nach Waffenwechsel.** NPC-`npcWeaponAllows` und Spieler-`resolveAttack`/ `skillAction` sind nicht gleichwertig. Munition wird im Spielerpfad abhängig von Bogen verbraucht; das ist keine vollständige Waffen-Kompatibilitätsprüfung gelernter Skills. Die .316-B4-Tests prüfen insbesondere den intrinsischen `weapon.bow_shot`, die zuletzt gezogene Waffe in der Vorschau und Timeline, nicht die analoge Sperre für den *gelernten* Ranger Aimed Shot. Eine gemeinsame Ausrüstungs-Kompatibilitätsregel (explizite Waffenfamilie, Träger für Munition, tatsächlich waffengebundene Skills) plus gesonderte aktuelle Munitionsprüfung für PC/NPC/UI/Atelier. Keine pauschale Sperre freier Magie, Support oder ungebundener Aktionen mit Bogen; keine Klassensperre. Gelernte Skills bleiben gelernt, sind ggf. aktuell nicht einsetzbar. Beide Waffenwechsel-Reihenfolgen mit korrektem Verbrauch und atomar ungültiger Phase testen. |
| MV-10 | **Bestätigt:** Verfolgung ist mechanisch anders als normales Näherkommen. Fliehenden Gegner und Verfolgungsoption als solche sichtbar machen, Erfolg nur aus zulässiger bekannter Information abschätzen; keine versteckten RNG-Ergebnisse verraten oder beim Anzeigen würfeln. |
| MV-11 | **Bestätigt:** `negotiatedEnd` überspringt normalen Loot auch für zuvor getötete Gegner. Nur berechtigte tote und noch nicht geplünderte Gegner; lebend geflohene/kapitulierte nicht automatisch plündern. Verhandelte ausdrückliche Beuteabsprachen und bereits verarbeitete Belohnung respektieren. |
| MV-12 | **Bestätigt, nach A2 wichtiger:** HUD-Movement bietet manner nicht explizit, Freitext kennt leise Bewegung. Ein vorhandener Sneak-Pfad in die Auswahl; lokale Bewegung vs. Reiseabsicht unterscheiden, Heimlichkeit/Hinterhalt nur wenn Wahrnehmung, Reichweite usw. erfüllt. Fehlschlag und Sprint können Entdeckung auslösen. Keine automatische garantierte Eröffnung. |
| MV-13 | **Bestätigt, getrennt von A1-Boss-Slots:** `wayBetween`/`dangerAt` blockieren die Auswahl/den Befehl für den gefährlichen Rückweg statt ihn regulär an die Begegnung heranzuführen. Vorhandenes `encounterOnWay` als Vorbild, erster echter Gefahrenpunkt hält (nicht durch Gegner hindurch), tatsächliche threat-Semantik statt nur Kopfzahl. Kein Umgehen von Boss-/Party-/Quest-Schutz und kein Teleport. Bei „Exit and continue“ auch Zielumfang, Halt und Reststrecke korrekt ausweisen. |
| MV-14 | **Teilüberlappt B3/B5:** Beutevergleich mit aktuellen Rollenwerten, Effekten, Rüstungskategorie, Penalties und Slots; nicht nur ATK/MATK. Verbesserungen sichtbar, nicht automatisch ausrüsten. Verkaufspreis als Richtwert klar von realem Angebot trennen. Dass der Spieler den Schild nicht nutzte, beweist nicht, dass die Anzeige ihn daran hinderte. |
| MV-15 | **Teilüberlappt C1:** Regionale Populationen aus Spielerwissen integrieren. C1 hat bekanntes Risiko/Berichte und bisherige Kämpfe angeschlossen; nicht blind alle globalen Populationsfilter ändern. Nur habitatbezogene bekannte Hinweise (gesichtet, besiegt, verlässlich berichtet); unbekannte Familien/Stufen nicht offenlegen, aus keiner Sichtung nicht absolute Abwesenheit ableiten. Kein Spawn-Versprechen. |
| MV-16 | **Bestätigt:** vorhandene Handels-/Preislogik verbindet Proviant und Standardpfeile nicht durchgängig mit Ladenbestand. Feste passende Verkäufer und kleine Pfeilbündel; echte Bestände, Preise, Kauf/Verkauf, Rang, Verbrauch, Ladenschließung und SUPPLY-Fälle prüfen. Preis aus realer Contentökonomie ableiten, kein Arbitragegewinn, keine Expansion des gesamten Handelssystems. |
| MV-18 | **Sinnvoll:** Rückfrage-Optionen sind derzeit Text. Auf strukturierter letzter Rückfrage aufbauen, nicht beliebigen Narrator-Text parsen. Auswahl editierbar, Kontext erhalten, keine automatische Buchung/Sendung; Swipe/Revision und veraltete Buttons schützen. |
| MV-19 | **Teilweise reine Anzeige, teilweise Regel:** Lokalisierungsreste/Help und unnütze Bewegungsoptionen korrigieren (mehrere Ziele mit unterschiedlicher Distanz beachten). Kapitulierte Gegner sind eine eigene Entscheidung: Einzelangriff vs. Phasenprüfung behandeln sie verschieden. Absichtlicher Angriff darf nicht mit automatischem Standardziel verwechselt werden; eine bisher erlaubte bewusste Aktion nicht stillschweigend zur UI-Korrektur verbieten. Entscheidung E6 unten. |

## 4. Abgleich mit Codex und Präzisierung der Folgeaufträge

Claudes §6/7 waren zum damaligen Zwischenstand sachgerecht. **Sie sind keine abschließende Restliste für .316.**

- C1 ergänzt Gebietsreisen und bekannte Risikoinformationen. MV-01 bleibt tatsächlich relevant; die ursprüngliche Behauptung, Paket 1 sei unabhängig vom U37-Patch, gilt nicht mehr uneingeschränkt für Atlas/Travel-Options/UI. MV-04/05/15/17 auf dem finalen Stand prüfen.
- C2 setzt außerdem Ladenöffnungszeiten mechanisch um. Die §6-Empfehlung „usual hours“ als vorläufige UI-Lösung ist damit überholt, sofern dieser Patch in der Gegenreview bestätigt wird. Keine doppelte Öffnungszeitenimplementierung.
- B4 und letzter Waffenwechsel-Diff verbessern den Ablauf und zeigen die Waffe zum Zeitpunkt des Angriffs korrekt in der Vorschau/Animation. MV-08/09 sind ausdrücklich **Restfälle**, nicht Auftrag, Waffenwechsel neu zu bauen.
- A1/A2 schützen Dungeon-Slots und offene Annäherung. Leise Bewegung und Passage durch einen bekannten Gefahrenraum sind andere Verknüpfungen, aber müssen dieselben Schutzfälle wahren.
- Rüstungsfreiheit und Entwicklung aus der Spielweise sind ausdrückliche U37-Ziele. Keine Klassenverbote für Skills/Ausrüstung oder neue starre Klassenpfade als Behelf einführen.

**Vorgeschlagene Reihenfolge nach technischer .316-Gegenreview, mit einer gemeinsamen abschließenden Abnahme statt sieben Vollsuiten:**

1. **Reise-/Zeitwahrheit und Fortsetzung** (01/04/05/17) – reproduzierbarer Kernfehler, Voraussetzung für freie Welt; gemeinsam spezifizieren, kleinen Routenfix zuerst committen. Kein unkontrolliertes Löschen der Passage.
2. **Taktische Konsistenz und Stealth** (09 zuerst, 08/10/11, 12/13) – neue Waffenwechsel-Freiheit tatsächlich regelkonsistent nutzbar machen; leise Bewegung und Rückkehr durch Dungeon-Gefahr. Gezielt beide Aktionsreihenfolgen und Gegnerreaktionen prüfen.
3. **Restliche Verknüpfungen am vorhandenen UI und Engine-API** (02/03/06/07/14/15/16/18/19) – am Ort handeln, Questabschluss, Charakterentwicklung, Beute/Handel, lesbare Rückfragen. Nur offene Teile gegenüber .316 bearbeiten. E6 bewusst getrennt, falls noch nicht entschieden.

Dies ist eine Priorisierung, keine automatische Genehmigung oder Aufforderung an Claude, Codex' Produktbranch parallel zu ändern. Aus bestehenden Komponenten und Mechaniken einen spielbaren Fluss machen, keine große Architektur-Neuentwicklung. Spätere Fallen/Verstecke, frei wählbare Jagdbeute, C/D-Ränge, Schlachtfelder und neue Systeme bleiben eigene Themen. Testung nach docs/TESTS.md: gezielte deterministische Regressionen je Anschluss, am Ende einmal passende Release-Suite und kurzer integrierter Nutzerpfad. Keine neuen kostenpflichtigen LLM-Runs oder umfangreichen Balance-Simulationen für diesen begrenzten Umfang.

## 5. Empfehlungen zu Nutzerentscheidungen (nicht als bereits freigegeben behandeln)

| Frage | GPT-Empfehlung |
|---|---|
| E1 · Waffenbindung | **Ja, präzisiert.** Gleiche relevante Kompatibilität für PC/NPC. Gelernte Bogenskills verlangen tatsächlich Bogen+Munition; gebundene Nahkampfskills die passende Waffe. Ungebundene Fähigkeiten bleiben unabhängig, Klassenfreiheit bleibt erhalten. |
| E2 · Loot nach Kapitulation | **Ja.** Nur tatsächlich vorher getötete, noch nicht geplünderte Gegner, vorbehaltlich ausdrücklicher Einigung. |
| E3 · Wachstum | **Ja.** Reine Verwaltungsaktion ohne PULSE und Leerzug, kurze Erzählung der Annahme, Later lokal. Gemischte echte Weltaktion weiterhin regulär. |
| E4 · Dungeon-Rückweg | **Ja.** Reise bis zum ersten echten Gefahrenraum ermöglichen, dort aufhalten und entscheiden; keine sichere Durchquerung garantieren. |
| E5 · Proviant/Pfeile | **Ja.** In geeigneten Läden normale Regalware, kleine Bündel und plausibler Preis aus bestehender Wirtschaft. Kein neuer globaler Wirtschaftstest. |
| E6 · bewusster Angriff auf Kapitulierte (GPT-Ergänzung zu MV-19) | **Empfehlung:** Nicht versehentlich als Standardziel und nicht stillschweigend verbieten. Bisher beabsichtigt zulässigen bewussten Angriff eindeutig behandeln; für Einzel-/Kombipfad dieselbe Regel, mögliche Konsequenzen und keine Doppel-XP. Falls hier ein generelles Verbot gewünscht wird, eigens entscheiden. |

## 6. Schlussbewertung

Claude hat genau die gewünschte Art von Arbeit geliefert: Die Mechaniken werden nicht neu erfunden, sondern auf fehlende Übergänge untersucht. Besonders MV-01, MV-09 und MV-12/13 rechtfertigen den Auftrag unabhängig von Komfortverbesserungen. Die Stärken des Nutzertests (strukturierte Bedienung, nachvollziehbare Quest-/Reisebuchung, etablierte Gildenprozesse) erhalten. Die gröbste Korrektur des Berichts ist die Abgrenzung zum inzwischen weiterentwickelten Codex-Stand, nicht die grundsätzliche Diagnose. Die offene .316-Produktgegenreview ist durch dieses Dokument **nicht** ersetzt. Kein Produktcode geändert.
