# Avereth – unabhängige GPT-Gegenreview .324

19.12.2026 · A0 `experiment/211-openrouter-helper-single-runner` · Produkt `c3c9b12176365211140e4be44145059c14c23066` · Basis .323 `cd2985d28ce861d1434055a5d26a191f50212e6b` · Dokumentationsbasis main `b067b84f7c4582fa204f0f35c0b604c62d680498`.

**Urteil: GO für die Fortsetzung des aktuellen persönlichen Waybinder-Spiels auf .324.** Die vier beauftragten Korrekturen sind technisch tragfähig. Zwei eng begrenzte Kompatibilitätsbefunde für alte entwickelte Skills verbleiben; sie blockieren diesen F-Rank-Spielstand nicht. Keine uneingeschränkte Freigabe sämtlicher historischer E-Spielstände.

## Prüfgrundlage und Belege

- Remote-Stand und unmittelbaren .323→.324-Diff geprüft. Alle 21 geänderten Dateiinhalte des lokalen Prüfstands gegen ihre Git-Blob-Hashes verifiziert; keine Produktänderungen.
- Codex-Befunde mit [Integrationsbericht](CODEX_INTEGRATION_324.md), [Release-JSON](324/release.json), [ST-JSON](324/ST.json) und [Browser-JSON](324/Browser.json) abgeglichen.
- Eigene unabhängige fokussierte Node-Prüfung: 99/99 bestanden (4,21 s), über stage_portraits, stage_portraits_cast, stage_recipes, stage_resident, stage_rig, stage_rig_cast, stage_combat_motion, stage_guild_routine, u38_chains, u38_bow_growth, u38_start_styles, mv317_combat.
- Anders als Codex standen hier die privaten Originaldaten des .323-Laufs zur Verfügung. Original-JSONL (Avereth Engine Test v4 – 2026-12-19@17h06m25s874ms), sieben Nachrichten nach dem Header, unverändert in den echten Lade-/Faltpfad gegeben. Keine Veröffentlichung der privaten Originaldatei. Anschließende Modellantworten für die Gegenprobe kontrolliert geskriptet.
- Keine Wiederholung der vollständigen Release-Suite oder des isolierten Browser-/ST-Laufs durch GPT, keine kostenpflichtigen Modellaufrufe und keine neuen Balance-Simulationen. Die ursprünglichen vollständigen Prüfergebnisse sind ausdrücklich Codex-Nachweise, nicht GPT-eigene Wiederholungen.

## U39-01 – Glassmere-Gildenpersonal: bestanden

Originalzustand: `loc.glassmere.guild_hall`, Szene ausschließlich `pc`, 50 Gold, kein Clerk. Die Erzählung beschrieb den Clerk, die erfolgreiche Extraktion erfasste ihn nicht. Die mechanischen Gildenfunktionen waren damit nicht erreichbar. Kein Nachweis, dass .323 diese strukturelle Lücke neu verursacht hätte.

Die Änderung in shop_staff.js und world.js verwendet die vorhandene Personal-/Schalterarchitektur erst nach der bestätigten Ankunft und den Personendeltas. Stable ID, vorhandene Mitarbeiter haben Vorrang; bekannte Abwesenheit, Tod, Verdeckung und Mehrdeutigkeit werden nicht durch Duplikate übergangen. Keine künstliche Besetzung bei bloßem Preview, Durchreise, Kampf oder bestehender Mitgliedschaft.

**Eigene Gegenprobe mit echtem alten Spielstand:** Erstes freies Ansprechen (`I introduce myself at the counter.`) gefolgt von einer geskripteten normalen Antwort ohne Personendelta erzeugt `npc.guild_desk_d92234c5` (öffentliche Rolle Guild clerk), mit `entity.created`, `scene.entered`, `scene.awareness`. Kein Goldabzug, kein automatisches Registrieren. Anschließende kontrollierte Namensnennung bindet Mara an dieselbe Identität. Der echte mechanische Befehl guild.register bucht exakt einmal `coin.changed`, `guild.registered`, `object.created` für die Platte; 50→30 Gold; Wiederholung abgewiesen. Keine Modellaufrufe in der mechanischen Registrierung; Replay ohne Faltfehler.

**Anwendung:** .324 installieren, im bestehenden Chat in der Gildenhalle einmal den Schalter ansprechen, danach Clerk auswählen und Register – 20 Gold ausführen. Kein Neustart des Runs und kein Zurückspulen nötig. Laden alleine schreibt den alten Verlauf nicht um. Natürliche Modellantwort in der realen Nutzerinstallation bleibt der persönliche Spieltest.

## U39-02 – Runenbuch: technisch bestanden

Poseabhängige Modi belt/carry/open ersetzen die doppelte Darstellung; die Pose ist Teil des Render-Keys, Reise nutzt eine Tragpose, das offene Buch wird mit der freien Hand kombiniert. Aus der Originalspielstand-Figur wurden die drei Modi direkt gerendert: belt und carry jeweils ohne offenen Buch-/Fokusanker, je eine geschlossene Requisite; open genau ein Buch-/Effektanker, kein zweiter Fokus. Eigene Animations-/Rig-Tests grün. Codex-Browser-JSON dokumentiert Gilde, Alltag, Reise, Ruhe, Zauber und Atelier mit jeweils variierenden Frames, 0 Fehlern und einem Klick auf Register. Damit technisch plausibel; der ästhetische Eindruck und flüssige Übergang im persönlichen Spiel bleiben gesondert zu beurteilen.

## GPT-322-01 – Waffenfamilien: Hauptbefund behoben

Zehn Klingen-/Stichtechniken bekommen explizite Waffenfamilien im Katalog, einschließlich Razor Cut (Dolch/Schwert). Heavy Slash und Cleave unterstützen außerdem die vorhandene schwere Familie (einschließlich Äxten und Streitkolben). Keine pauschale Klassensperre. Lehre und Kampfnutzung greifen auf Ausrüstungsvoraussetzungen zu. Alte entwickelte Skills ohne eigene Bindung erben die Bindung über skillOf, ohne historische Events umzuschreiben. Damit Hauptbefund behoben; zwei kleine Altstands-Randfälle unten.

## GPT-322-02 – Skill Stone: bestanden

lessonGearNeed wird bereits vor der Aktivierung geprüft, nicht erst beim Abschluss. Falsche Ausrüstung verursacht weder Aktivierungsauftrag, Zeitfortschritt noch Steinverbrauch. Wechsel zur passenden Waffe in demselben Zug erlaubt genau einen Lernvorgang/Verbrauch; Zurückwechseln vor dem Abschluss bleibt durch die Schlussprüfung geschützt. Gezielte Tests einschließlich Altpfade grün.

## Verbleibende Befunde

**GPT-324-01 – Niedrig: Anzeige alter entwickelter Skills bei Namensauflösung.** src/content.js: skillOf projiziert die neue Familienbindung, skillsNamed/findSkill geben bei dynamisch gespeicherten Definitionen aber den Rohdatensatz zurück. Reproduziert mit einer unter .323 gültigen E-Entwicklung von Razor Cut, `dyn.ascendant_razor_cut` / Ascendant Razor Cut. .324 skillOf nach ID: precision, melee; findSkill nach Name: keine weapon_families. skillDetails nach ID zeigt „Requires a dagger or a sword“, nach Name fehlt die Zeile. Kein nachgewiesener Kampf-Bypass; zentraler mechanischer Lookup verwendet die ID-Projektion. Empfehlung: gemeinsamen aufgelösten Katalogpfad für Namens- und ID-Auflösung verwenden, ohne Rohdaten umzuschreiben; Regression Name/ID-Parität.

**GPT-324-02 – Mittel, nur bei bereits offenen alten Entwicklungsangeboten:** src/v4/skill_growth.js acceptSkill übergibt offer.skill unverändert an defineSkill; src/skills.js skillDefErrors vergleicht die Familienbindung mit der jetzt gebundenen Grundtechnik strikt. Gegenprobe: dieselbe unter .323 validierte Entwicklung Ascendant Razor Cut ohne weapon_families wird unter .324 abgelehnt („base_skill: retain the technique’s weapon, offhand, ammunition and damage type“); mit geerbter aktueller Familienbindung validiert sie wieder. Bei einem vor Update erzeugten noch offenen Angebot kann daher die Annahme blockieren. Empfehlung: fehlende Bindung gezielt aus der Grundtechnik beim Buchen alter Angebote auflösen, explizit abweichende Bindungen weiterhin ablehnen; Annahme/Verbrauch/Entscheidungsschluss einmalig testen. Keine Balanceänderung oder allgemeine Lockerung der Skillvalidierung.

Beide Befunde betreffen ältere entwickelte Skills bzw. offene Angebote, nicht den konkret überprüften neuen Waybinder. Zusammen in einem kleinen späteren Kompatibilitätspatch korrigieren, nicht den persönlichen Test dafür stoppen.

## Testnachweise und Freigabe

| Nachweis | Ergebnis |
| --- | --- |
| GPT gezielte Node-Gegenprüfung | 99/99 grün |
| GPT echter .323-Originalchat + kontrollierte Fortsetzung | Clerk wiederhergestellt, Registrierung genau einmal, Gold 50→30 |
| Codex Release, sauberer .324-Commit | 1251/1251, 179 Dateien, 227,179 s, 0 Fehler/Skip/TODO |
| Codex isolierter ST 1.19.1, gleicher sauberer Commit | 81/81, 222 s, 0 Seitenfehler, 63 geskriptete Modellaufrufe |
| Codex Browser-Prüfprotokoll | 6 Posen/Szenen, 0 Fehler; Register-Klick 1 |

**Empfehlung:** aktuellen Spielstand nach Update fortsetzen. Keine weiteren Simulationen, kein großer Iterationsauftrag. Nur die beiden konkret nachgewiesenen Altstands-Skillbefunde für den nächsten kleinen Patch vormerken. Keine Produktänderung, kein Merge nach main oder Freigabe eines anderen Produktcommits durch diese Review.
