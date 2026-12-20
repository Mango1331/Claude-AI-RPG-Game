# Avereth – unabhängiger GPT-Gegenreview K1–K5 (.327)

20.12.2026 · Technische Gegenprüfung und Spielgefühl · keine Produktimplementierung, kein Merge und keine persönliche Freigabe

## Urteil

**K1–K5 und die sieben Fachplanergänzungen wurden tatsächlich auf GD5 integriert; keine bloße Laborübernahme.** Das Paket ist substanziell und verbessert gerade den Zusammenhang von Kampf, Klassenentwicklung und freier Welt. Ein neuer reproduzierbarer Persistenzfehler (GPT-327-01) sollte vor dem persönlichen Test korrigiert werden. **Gezieltes Korrekturpaket, danach erneute technische Kurzabnahme. Keine erneute Forschungsrunde oder allgemeine Massensimulation erforderlich.** Die reguläre A0-Linie bleibt unberührt; keine automatische Übernahme von GD5 oder K1–K5.

## 1. Referenzen und Prüfgrenzen

| Zweck | Tatsächlicher Referenzstand |
|---|---|
| main vor Gegenreview | `2db8dcac95ca16b7116cda8a12002473cd7ff686` |
| Technisch geprüfte GD5-Basis | `418d98af5fbfe6df99265c36a1729395a3241df7` (.326) |
| K1–K5 Integrationskandidat | [`792454652e9c97cd9e17f12ed33c8e82f400db5d`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/792454652e9c97cd9e17f12ed33c8e82f400db5d) (.327), experiment/avereth-gd5-integration |
| A0 | `0f4fcb4c42590e5da72e155bc881ac9ca50f0f91` (.326), experiment/211-openrouter-helper-single-runner |
| Kampflabor | `8fe3d41d0cd743bf90ee8a8c9943b109b6f64fae`, experiment/avereth-kampflabor |

Verglichen mit GD5: 51 Commits, 118 geänderte Dateien. Referenzen: [Umsetzung](UMSETZUNG.md), [Fachplan-Gegenreview](GPT_FACHPLAN_GEGENREVIEW.md), [Masterplan](README.md), [Prüfbasis](PRUEFBASIS.md). Version im Produkt 4.3.0-c.6.6.327, Planner plan-c2.2-field.

Lokale Gegenprüfung: Rekonstruktion des Code-/Content-Baums auf der bereits geprüften GD5-Kopie; alle 118 geänderten Dateien des Vergleichs am gepinnten Kandidaten geholt und ihre Git-Blob-SHAs geprüft. Node 24.24.0. Kein eigenständiger Vollcheck des ausgelieferten Medienordners, kein Chromium/ST verfügbar; keine Behauptung einer vollständigen unabhängigen ST-Abnahme. Kein bezahlter Modellaufruf. Keine Aussage über die persönliche Installation.

## 2. Unabhängige Ausführung und Nachweiswürdigung

| Prüfung | Resultat | Einordnung |
|---|---|---|
| `node --test tests/v4/k*.test.js` | 116/116, 14 Testdateien, 0 Fehler/Skips | selbst ausgeführt |
| `node --test tests/v4/gd5*.test.js tests/v4/u38_bow_growth.test.js tests/v4/quest_families.test.js tests/v4/quest_field.test.js` | 86/86, 0 Fehler/Skips | selbst ausgeführte Anschluss-/Regressionsprobe |
| `node tools/sim/k5/trials.mjs 16` | 256 J1 + 1.504 Paarversuche; CSV stimmt exakt | selbst reproduziert; kontrollierte Bedingungen |
| `node tools/sim/armor_choices.mjs` | 1.620 Proben; CSV stimmt exakt | selbst reproduziert; keine Langzeitbalance |
| `node tools/sim/direction_shadow.mjs 48` | 1.728 Kämpfe; 864 Angebote je Wertung; Defense GD5 316, B1 660, B2 144, B1v 149 | selbst reproduziert; B1v umfasst 144 Guard-Fälle und 5 erhebliche Rüstungseinwirkungen, Hybrid+Offense 123 |
| `node tools/sim/k3.mjs` | vergleichbare F1- und G1-Versuche je 32 Seeds; Seil+Power: 32/32 Siege mit Dosen statt 31/32 Power allein, 65 vs 33 Züge und jeweils 384 STA | selbst reproduziert; zeigt taktischen Preis und begrenzten Zusatznutzen |
| Release-Suite auf exakt 792454652 | 1.428/1.428 Tests, 203 Dateien, rund 159 s | Codex-Nachweis auf main plausibilisiert, nicht doppelt ausgeführt |
| Isolierter ST 1.19.1 | 82/82, keine Seitenfehler, 63 geskriptete Modellantworten, keine bezahlten Aufrufe | Codex-Nachweis geprüft, nicht unabhängig im Browser wiederholt |

**202 unabhängige gezielte Produkttests grün.** Die zusätzlichen kontrollierten Simulationen bestätigen die dokumentierten Resultate, sind keine unabhängigen menschlichen Spielruns und kein Ersatz für Langzeitbalance. Ergebnisse unterschiedlicher Simulationstypen nicht als gleichwertige Vollkämpfe addieren. Insbesondere gibt es keine neue belastbare Gesamtbalance für C/D.

## 3. Abgleich der Fachpläne und FP-Ergänzungen

| Paket | Bewertung |
|---|---|
| K1 – Grundlagen, A1/B1v/C1+ | Produktpfade vorhanden. Reichweite vor unnötiger Annäherung; geordnete Projektion derselben realen Aktionsschritte, Herkunft der gefährdenden Quelle je Richtung/Person; nicht künstlich durch wiederholte Begegnung, schwache Beifänge oder spätere Rüstungs-/Waffenwahl aufwertbar. B1v klare Verbesserung gegenüber ungefiltertem Defense. |
| K2 – Gelände und Ziele, D1/E2 vor E1 | Echter Linienzustand, beidseitige Teildeckung; drei persistente Dosen statt zweitem fiktivem Inventar; dieselbe versiegelte Fracht, kein Gratislohn für bloße Übergabe. Zwei Questvarianten mit einmaligem Alternativabschluss. Freies Erkunden möglich. Ein neuer Fehler bei abgebrochenem Mehrgegnerkampf, siehe GPT-327-01. |
| K3 – Gegner, F1/G1 | Gegnerverhalten wirklich mechanisch: Inkfoot, Pitchback, Split Tusk, Chime und Thornjaw funktionieren unterschiedlich. Sichtung ist nicht gleich Wissen über die Signatur. Thornjaws einmaliger Zugriff, Seil als Hauptaktion und verbleibende Dosen greifen ineinander. Bewusster F/E-Pilot: Signaturen sind namentliche Elite-Fälle, kein flächendeckendes Bosssystem; Seil am konkreten Wagen, keine allgemeine Seilaktion. |
| K4 – Rettung, H1/I1 mit I3 | Guard/Ward für echte, sichtbare und erreichbare Hilfe/Partner oder selbst; tatsächliche Wirkung statt pauschal belegter Benutzung. Einwilligung, Initiative, Abreise, Wegdauer, Uhr, Störung, Ziel und Empfang getrennt. NPC-Reise auf vorhandener Uhr, ohne geheime zweite PC-Reise oder allgemeine Offscreen-Kampfsimulation; höchstens eine bekannte Straßenetappe plus lokaler Weg. Enger XP-Schutz für reine freiwillige Helfer-Kills statt neuer allgemeiner Strafquote, richtige Richtung. |
| K5 – Entwicklung, J1/K1/L1 | Freiwillige bezahlte Skillverbindung, an echte Treffer/gefährliche Kämpfe und gewähltes Paar gebunden; Nachfolger über Skillgeschichte anschließbar. Aktives Zusatzbudget und regulärer Angriff sind Alternativen, kein kostenloses Dauercombo-System. Rüstungsklassen ergeben weitere echte Entscheidungen ohne Klassensperre. Leicht/mittel/schwer: bestehender Sprintpreis 0/2/5 STA, schwer ab STR 15 noch 3; situationsgebundene AGI-basierte Schleichstrafe. Noch keine flächendeckend ausgewogene Wahl aller drei Rüstungsarten bewiesen. |

FP-01/02 (tatsächliche Wirkung, Gefahrenursprung, zwei unterschiedliche Gefahren): im Produkt implementiert und getestet. FP-03 (Schutzzuordnung): tatsächlich wirksame Schutzquellen, kein Doppelnutzen aus bloß angezeigtem Schutz. FP-04 (Erreichbarkeit, Sicht, Weltbesitz): gemeinsame Linien-/Sicht-/Objektpfade. FP-05 (unabhängiger NPC auf Weltzeit): umgesetzt; Zeitspur bleibt auch bei längerem Kampf bestehen, Zeitfenster und Empfang getrennt. FP-06 (Weiterentwicklung eines Paares): vorhandene Nachfolge-/Skillhistorie genutzt. FP-07 (Rüstungswahl): differenzierte Kosten und sichtbare Wirkung, nicht einfach schwere Rüstung für Rogue verboten. Keine Wiederöffnung bereits geprüfter Fachplanentscheidungen empfohlen.

## 4. Neuer Befund GPT-327-01 – Fracht bleibt nach Rückzug dauerhaft gesperrt

**P2 / vor persönlicher Spielabnahme korrigieren.** Ein echter spielmechanischer Persistenzfehler, kein allgemeines Sicherheits- oder Release-Versagen. Quelle: [battlefield.js:39–50](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/792454652e9c97cd9e17f12ed33c8e82f400db5d/avereth-engine/src/v4/battlefield.js#L39-L50) und [field_cargo.js:29–35](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/792454652e9c97cd9e17f12ed33c8e82f400db5d/avereth-engine/src/v4/field_cargo.js#L29-L35), `state.js:578`, `engine.js:persistCombat`.

**Reproduktion mit Produktpfaden** (gezielter Zustandsfixture, keine behauptete natürliche Modellspielrunde): Warrior Stufe 10, Heavy Slash + Guard, Seed 8101. Bell Vale mit sichtbar gebundenem Thornjaw (Wolf Elite L7, HP auf 1 als Testvorbereitung), Wagen durch `placeWagon` regulär mit drei Dosen erzeugt. Danach zusätzlich einen unabhängigen Keiler L4 durch Entity-/Scene-Events einsetzen. Beide zusammen via `playerTurn` bekämpfen. Thornjaw mit Heavy Slash töten, solange der Keiler lebt; Rückzug (bei Bedarf zweite Fluchtaktion). Danach Keiler per Scene-Event erneut eintreten lassen, dessen HP für die kurze Gegenprobe auf 1 setzen, Kampf beginnen und per Heavy Slash beenden. Letzter Zustand: PC lebt, Modus story, kein Encounter; beide Entitäten `dead`, Wagen `phase:site, stock:3, secured:false`. `recoveryBlocked` liefert weiterhin `foes`, `previewOnCopy(...,{type:'take',object:cargoRef})` verweigert. Reproduziert auch mit anderem Gegnerprofil.

**Ursache:** `rememberField` kehrt bei geflohenem oder besiegtem PC vor der Sicherungsbuchung zurück. Der Tod des gebundenen Wächters bleibt unabhängig davon als Weltzustand gespeichert. Spätere Konflikte enthalten ihn nicht mehr. Die dauerhafte Sicherung der Fracht und die temporäre Sicherheitsprüfung werden damit unzulässig gekoppelt. Eine normale Rückkehr nach Beseitigung der Gefahr kann nicht helfen.

**Korrekturziel (Implementierungsweg Codex überlassen):** Dauerhaft belegte Auflösung der konkreten Wächtergefahr unabhängig vom Ausgang des PC speichern bzw. bei Wiederkehr aus verifizierter kanonischer Quelle herstellen. Tatsächliche Bergung weiterhin nur mit vorhandenem Bestand, lebendem berechtigtem PC, Ortsbindung und ohne aktive/ausstehende Bedrohungen. Keine Fracht duplizieren, keinen später wieder gefährlichen lebenden Gegner übergehen, keine zusätzlichen Prämien oder künstlichen Kills. Regressionen: erst Wächter töten, Rückzug, dann Restgefahr beseitigen; erneut laden/refolden; lebender Wächter nach Rückzug bleibt blockiert; leere Fracht bleibt leer; nur einmal aufnehmen/abgeben; Questalternative unverändert. Normales beidseitiges Deckungsverhalten und Positionsgedächtnis nicht umdeuten. Gegenprobe vorzugsweise nahe den existierenden K2-Tests plus Host/Refold.

## 5. Anschlussaudit und Grenzen (keine neuen Freigabeblocker)

- Der gemeinsame Hostlauf „Die letzte Dosis“ ist wesentlich stärker als isolierte Mechaniktests: Reise und Fährte, freiwillige Hilfe, Deckung, Munition, Rettung/Alternative, Abgabe, Kauf, Rast und zweite Jagd bilden eine echte Folge im selben Zustand. Die Anschlussprüfung ist also inhaltlich vorhanden. E-Klassenoffer und längerfristige Hybridentwicklung wurden getrennt belegt; der gemeinsame Lauf prüft sie nicht als vollständige persönliche Kampagne.
- Die Orts-/Wagen-/Signaturprofile sind erweiterbar, aber noch nicht ein allgemeiner vollgenerativer Landschaftsbaukasten. Einige Ausgabe-/Questtexte und Profile sind konkret auf Bell Vale/Alderwatch bzw. die namentlichen Eliten zugeschnitten. Bei einer **späteren zweiten Region** prüfen, dass neue Orte/Empfänger über dieselben dynamischen Datenpfade laufen, keine kopierten Sonderfälle mit falschem Zieltext entstehen. Kein Auftrag, jetzt künstlich weitere Welten oder Bossmechaniken einzubauen.
- Klassenbelege: B1v bewahrt wichtiges tatsächliches Schutzverhalten ohne die alte passive Rüstungsdominanz. 149/864 ist keine Zielquote der Welt; Testprofil und begrenzte Angebotsgröße gelten. Die Herkunftsmaske wächst mit realen qualifizierenden Gefahren; Speicher-/Refold-Kosten erst bei längeren Runs/mehr Content messen.
- Rüstung/Skills: Einzelne Boss-/Schleichproben sind keine vollständige Aussage über den Nutzen der mittleren Rüstung oder Rotation im persönlichen Spiel. Es ist richtig, zunächst zu spielen und nicht sofort neue pauschale Penalties aufzuschlagen.
- Rettung: Die Wegprüfung ist bewusst konservativ und auf einen überschaubaren bekannten Reiseweg begrenzt. Keine allgemeine NPC-Weltsimulation. Nicht aus dem positiven Test eine beliebige Fernreise ableiten.

## 6. Empfehlung für den persönlichen User-Test nach der Korrektur

Astra Ultra war für das große Integrationspaket sinnvoll: viele abhängige Systeme, nachvollziehbare Einzelbelege, gemeinsam gespielter Hostpfad und gezielte Versuche zur Wahl zwischen Alternativen. Der nächste Auftrag braucht **keine** neue Kampfforschung. Ein kompakter Fix mit den genannten Regressionen, danach gezielte technische Abnahme und erst dann eine bewusste Spiel-Freigabe.

Erster Run vorzugsweise mit vertrautem Rogue oder Warrior; freiwillig Bell Vale finden, ohne direkt eine Testanleitung nachzuspielen. Beobachten: Kann man die Gegnerwarnung vor dem Zug verstehen, selbst einen Zug anders wählen, die Fracht retten oder ein anderes Ziel nehmen? Später eine E-Klassenwahl mit gewünschter Richtung und eine bezahlte kombinierte Technik im normalen Spiel beobachten. Guard/Ward, Rüstung, Hilfs-XP und Frist als Spielfeedback erfassen, nicht sofort umbalancieren. **Keine automatische A0-Übernahme**, C/D-Forschung und Feldschlachten bleiben gesondert. 
