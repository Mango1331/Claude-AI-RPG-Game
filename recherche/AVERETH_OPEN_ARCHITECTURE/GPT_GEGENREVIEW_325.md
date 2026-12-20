# Avereth A0 .325 – unabhängiger GPT-Gegenreview
20.12.2026 · Keine Produktimplementierung

## Referenz und Urteil
- Main vor diesem Review: `a9707401f1789eb9c561adcf4894a12ee71a8808`.
- Produkt A0 `experiment/211-openrouter-helper-single-runner`: `47d63d409a376eb1556a2ee390ffbe676bcb3f84` (.325), gegenüber .324 `c3c9b12176365211140e4be44145059c14c23066` drei zusätzliche Commits, 44 geänderte Dateien.
- Claude-Experiment `experiment/avereth-open-architecture` unverändert bei `fd2484f031eab715f06935810325353c1afe1f2b`.
- Grundlage: [Integrationsbericht](INTEGRATION_325.md), [Experiment-Gegenreview](GPT_GEGENREVIEW.md), vorherige .324-Gegenreview, tatsächlicher Diff, Produktcode und Prüfarchive.

**GO für die Fortsetzung eines neuen bzw. aktuellen Spielruns; zwei begrenzte Restkorrekturen empfohlen.** Die Reiseoptimierung ist die wichtigste übernommene Verbesserung und fachlich richtig in den bestehenden ST-Ablauf integriert. Kein Bedarf an einem weiteren Architekturumbau, neuer Balance-Simulation oder Übernahme des separaten Clients. Eine vollständige Freigabe sämtlicher alter Entwicklungsangebote und Sonderfälle des Schalterpersonals ist noch nicht belegt.

## 1. Auftragsabgleich und Codeprüfung
- OA-GPT-01/02: Vertraute Wege nutzen die vorhandene Atlasplanung, einmalige normale Auflösung und Weltfortschreibung einschließlich PULSE statt eigener Spielregeln. Nur unveränderte generierte HUD-Einzelwege auf direkt belegten Strecken im letzten Verlauf. Die finale Verschärfung berücksichtigt auch klassifizierte Dungeons ohne Raumkarte, laufende Reisen, unbestätigte Gildenziele und Questreisen. Neue/ungeklärte Ziele, Erkundung, Gefahren, Dungeon, Kampf, Begleiter, Freitext, notwendige Weltantwort und offener PULSE bleiben erzählt. Die voreingestellte Zusammenfassung lässt sich pro Weg und global deaktivieren. Bühne und Karten folgen der Buchung; keine Animationsabhängigkeit der Weltbuchung.
- Gildenpersonal: bestehender `staffGuildDesk` statt zweitem Erzeugungsmechanismus, Wiederkehr derselben öffentlichen Person auch für Mitglieder; vakante oder mehrdeutige Besetzung erzeugt keinen Ersatz. Brettlesung nur nach bestätigter Ankunft, mit vorhandener Brettlogik. Eine Inkonsistenz bei lokalen Transaktionen bleibt (GPT-325-02).
- OA-GPT-03 E1–E6: sinnvoll begrenzter 6000-Token-Notversuch nach leerem Length-Abbruch, keine unbeschränkte Wiederholung; offener Extraktionshinweis wird nicht schon durch fremde oder bloß autorisierte Aktion als erledigt behandelt. Aktuelle HP-Grenze, sauberere Szenenbezeichnungen und Belege, Stadt-Ausgangstext, Brett-/Tagesbezug und Kontextbudget stimmen mit der Zielsetzung überein. Kein Beweis einer garantierten Modelltreue.
- GPT-324-01/02: dynamische Skill-Auflösung über ID/Name vereinheitlicht und der ursprüngliche direkte alte E-Rang-Fall behoben. Die Kompatibilität umfasst noch nicht alle früher erzeugbaren Angebote (GPT-325-01).
- OA-GPT-04–06: HUD und Lesbarkeit, direkte Rückweg-Hilfe und aufklappbare Kampfrunden sinnvoll übernommen. Keine zusätzliche Aktionspalette mit unvollständiger Aktionsabdeckung oder unzuverlässiger Freitextausführung. Separate GameSession, Save-Server, Offline-Client und ungelöste experimentelle Speicher-Konkurrenz bewusst nicht in ST gezogen. Keine Änderung der Balanceparameter oder Entwicklungsgrenzen.

## 2. Belege und unabhängige Prüfung
| Prüfung | Ergebnis | Herkunft |
|---|---|---|
| Release | 1271/1271, 181 Dateien, 147995 ms | Codex-Originalarchiv [release.json](325/release.json), letzter Commit |
| ST-Kampagne | 81/81, 63 geskriptete Modellaufrufe, keine Seitenfehler | [ST.json](325/ST.json), vor letzter Reiseverschärfung auf d33ebff |
| ST-Reisevergleich | 10/10, zwei geskriptete Aufrufe, keine Seitenfehler | [ST-Reise.json](325/ST-Reise.json), letzter Commit |
| Zusätzliche GPT-Tests | 138/138 in 16 Dateien, ca. 3,03 s | unabhängig ausgeführt |
| GPT-Wegvergleich | 1 Aufwärmpaar + 9 Messpaare, identische Ergebnisse | unabhängig ausgeführt |

Die eigenen 138 Prüfungen umfassen `tests/v4/{arch4_failsoft,local_travel,online_block,ap04_booked_since,u38_bow_growth,u38_chains,u38_start_styles,mv317_combat,stage_guild_routine}.test.js` und `tests/ui/{stage_presentation,stage_portraits,stage_portraits_cast,stage_rig,stage_rig_cast,stage_recipes,stage_resident}.test.js`. Stand aus selektivem lokalen .322-Prüfbaum mit allen 85 ausgewählten geänderten Textdateien bis .325, fehlenden Test-/Content-Dateien und geprüften relevanten Blob-Hashes ergänzt; kein vollständiger frischer Repository-Checkout. Anfängliche Fehler wegen unvollständigem bzw. veraltetem Prüfmaterial (u. a. Preise) nach Abgleich der Dateien behoben; das Ergebnis bezieht sich auf den korrigierten Prüfbaum.

Im [Reiseverlauf](325/Reiseverlauf.json) sind Zielanzeige, 45 Spielminuten, derselbe Clerk, einmalige Questabgabe mit 30 Gold und 115 XP, Neuladen und die erzwungene Erzählung separat dokumentiert. Die Standard-ST-Kampagne wurde nicht auf dem letzten Commit wiederholt; gezielte Reise- und Release-Tests dagegen schon. Keine erneute eigene Browser-/ZIP-Vollprüfung und keine realen Modellaufrufe, daher keine Aussage über subjektives Spielgefühl oder tatsächliche Anbieter-Latenz.

### Performance
Das Originalskript [perf.mjs](325/perf.mjs) wurde mit aktiver Bühne und beiden echten Modusoptionen wiederholt (nur Kennzeichnung des lokalen Prüfbaums angepasst).

| | Alle Wege erzählen | Bekannte Wege zusammenfassen |
|---|---:|---:|
| HUD-Eingaben | 12 | 12 |
| Erzählte Züge | 6 | 5 |
| Modellaufrufe | 12 | 10 |
| Modellierte Wartezeit | 168,912 s | 140,760 s |

Ersparnis auf genau dieser Strecke: 16,7 % Aufrufe, 28,152 s geschätzte Wartezeit anhand historischer U38-Medianwerte (17.747 ms Narrator, 10.405 ms Extractor). Kein gemessener Live-Tempo-Gewinn und keine allgemeine Prozentprognose. Der vollständige gefaltete Weltzustand war in jedem Paar gleich bis auf Index/ID der lokalen Reiseerinnerung. Endzustand Tag 1, 11:06 Uhr, Stufe 2, 60 Gold. Der später durch PULSE geöffnete Kontakt blieb in beiden Varianten erzählt. Damit ist der zuvor kritisierte ungleiche Bühnen-Vergleich des Experiments in der integrierten Fassung korrigiert.

## 3. Restbefunde
### GPT-325-01 – ältere Kombinationen und Nachfolgetechniken können bei Annahme blockieren (mittel, Altspielstand)
`src/v4/skill_growth.js` um Zeile 280: `resolvedSkill` wird bei Annahme nur aufgerufen, wenn `offer.replaces && offer.replaces === offer.skill.base_skill`. Alte Kombinationsangebote besitzen kein `replaces`; bei einer späteren Rangentwicklung einer dynamischen Technik ist `replaces` die dynamische ID, `base_skill` dagegen weiterhin die ursprüngliche Grundtechnik.

Unabhängige synthetische, aber über die echten Produktionsfunktionen generierte Gegenprobe: Rogue mit Razor Cut und Guard, drei passende unterschiedliche Kampfnachweise über `growth.noted`, danach `skillEvidence`, `skillDrafts`, `offerSkills`. Der .322-Katalog erzeugt `Guarded Razor Cut` ohne Waffenfamilien und ohne Ersetzung. Der frühere `acceptSkill` bucht das Angebot, .325 verweigert es wegen fehlender Übereinstimmung der Waffenfamilie mit der Grundtechnik. Nach Ergänzung der tatsächlich geerbten Bindung liefert `skillDefErrors` keine Fehler. Nach früherer Annahme der Kombination, P5/E und zwei weiteren passenden Kampfnachweisen entsteht `Ascendant Guarded Razor Cut`, `base_skill=rogue.razor_cut`, `replaces=dyn.guarded_razor_cut`: auch diese alte gültige Entwicklung wird in .325 verweigert. Der alte Katalog entspricht dem .322-Blob; die alten Dateien `skill_growth.js`, `skill_composer.js`, `skills.js` stimmen in den Hashes auch mit .324 überein. Es handelt sich nicht um einen neu erzeugten .325-Skill und nicht um einen beobachteten Fehler im persönlichen Run.

Korrektur: für nachvollziehbar gültige alte Entwicklungs- und Kombinationsangebote konsistente Bindungsauflösung unabhängig von der Gleichheit der beiden IDs. Nachweise, Ersetzung und Grundtechnik weiterhin verifizieren; explizit falsche Waffenfamilie und sonstige abweichende Voraussetzungen unverändert ablehnen. Regressionen: Kombination, Weiterentwicklung eines dynamischen Skills, direkte Rangentwicklung, falsche explizite Bindung, einmalige Annahme, Save/Reload. Keine Änderung frischer Skill-Angebote oder Balance.

### GPT-325-02 – lokaler Gildenbeleg bei verdeckter Person (mittel, seltener Sonderzustand)
`src/v4/guild_routine.js` verlangt für Annahme/Abgabe/Promotion nur `deskStaff(state).length === 1`. `deskStaff` prüft zwar wahrnehmende anwesende NPCs und Rollen, aber nicht die in `shop_staff.js` mit `staffedDesk`/ `onDuty` verwendeten Ausschlüsse für Verdeckung und weitere Verfügbarkeitsmerkmale. Die Aussage des Integrationsberichts, dass ausschließlich eine verfügbare Schalterperson lokale Transaktionen ermöglicht, ist zu weitgehend.

Reproduzierbare Gegenprobe auf der vorhandenen Glassmere-Route (`tests/v4/walk_route.js`): Chat vor der Abgabe abschneiden (`slice(0,25)`), den bereits vorhandenen eindeutigen Clerk durch zusätzliches gültiges Testevent `scene.concealed` im letzten Ortswechsel verdecken. Fold ohne Fehler, `staffedDesk=false`, `deskStaff` liefert trotzdem den NPC. Den gleichen echten HUD-Abgabebefehl über `playHud` ausführen: null Modellaufrufe, lokales Panel, Quest abgeschlossen, +30 Gold/+115 XP. Der Testzustand wurde gezielt konstruiert; kein solcher Verlauf in den Originalarchiven behauptet.

Korrektur: dieselbe fachlich geeignete Verfügbarkeitsprüfung für lokale Transaktionen nutzen wie für die öffentliche Schalterbindung. Bestehende gültige benannte/rollenbasierte Fälle erhalten, bei verdeckter/abwesender/mehrdeutiger Person den lokalen Abschluss ablehnen und reguläre Klärung zulassen; öffentliches Brett weiterhin unabhängig. Tests mit vorhandener Person und den genannten Sonderzuständen, ohne zusätzlichen NPC. Normale Wiederkehr/Abgabe und PULSE müssen grün bleiben.

## 4. Empfehlung
Beide Sonderfälle in einem kleinen Korrekturpaket schließen, vorzugsweise im nächsten ohnehin geplanten Patch. Für den frischen F-Rank-Spielrun ist GPT-325-01 nicht relevant, solange keine alten ungebuchten Entwicklungsangebote mitgeführt werden. GPT-325-02 betrifft einen gezielt erzeugten Sonderzustand, nicht die normale bereits geprüfte Gildenroute. Keine erneute große Simulation und kein zweiter Architekturversuch für diese Integration nötig. Persönlicher User-Test: insbesondere wiederholt bekannte Wege, Erzähl-Override, unbekannte Ausflüge, spontane PULSE-Kontakte, Brett/Clerk nach Rückkehr sowie subjektive Lesbarkeit der Kampfrunden. Das eigenständige Client-Experiment getrennt behalten.
