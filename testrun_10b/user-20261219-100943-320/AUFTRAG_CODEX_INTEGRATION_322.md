# Avereth – Codex-Auftrag: Integration der sechs Startstile und U38-Restkorrekturen (.322)

**Ziel:** Die sechs kreativen Startstile samt neuen Skills auf der fertig geprüften technischen Grundlage .321 produktiv integrieren, sämtliche noch offenen einschlägigen Befunde beider GPT-Gegenreviews beheben und einen zusammenhängenden spielbaren Kandidaten für den nächsten persönlichen F/E-Usertest liefern. Kein neuer Kreativ-, Gesamtbalance- oder Architekturauftrag.

## 1. Basis und Quellen

Repository: [Mango1331/Claude-AI-RPG-Game](https://github.com/Mango1331/Claude-AI-RPG-Game).
- A0: `experiment/211-openrouter-helper-single-runner`, .321 `76e8846327036e0fe2ad6332daa7114797ba2dd0`; main vor Auftragscommit `91425ebda160bd2d236a1b5f5a22560ac7d6a3d2`. HEADs live kontrollieren; nur auf aktuellem regulären Produktbranch arbeiten, keine konkurrierenden Produktwrites.
- [Codex-Kreativentwurf](CODEX_KREATIVE_STARTSTILE.md) und vollständige [STARTSTILE_CODEX-Daten/Laborproben](STARTSTILE_CODEX/).
- [GPT-Gegenreview der Startstile (CS-01–04)](GPT_CODEX_STARTSTILE_GEGENREVIEW.md).
- [Claude-Umsetzung .321](CLAUDE_U38_UMSETZUNG_321.md), insbesondere §8 Übergabe.
- [GPT-Gegenreview .321 (U38-GPT-321-01–03)](GPT_CLAUDE_UMSETZUNG_GEGENREVIEW_321.md), bei Bedarf [ursprünglicher U38-Review](REVIEW.md) und Originale.
- [Arbeitsweise](../../01_ARBEITSWEISE_GPT_CODEX.md), [Projektstand](../../03_AKTUELLER_PROJEKTSTAND.md) und `avereth-engine/docs/TESTS.md`.

Bereits gelöste Befunde nicht neu implementieren. Laborbrücken sind Belege, **kein** zusätzlicher Produktionspfad.

## 2. Die kreative Integration

Alle sechs vorgeschlagenen Konzepte übernehmen, möglichst entsprechend den getesteten Kits/Skillpools/Rezepten:

| Grundklasse | Startstil | Neue Technik |
|---|---|---|
| Rogue | Blindside | Blind Angle |
| Rogue | Reedwatch | Reedline Shot |
| Warrior | Bell Ward | Bell Catch |
| Warrior | Long Measure | Wake Cut |
| Mage | Waybinder | Folded Road |
| Mage | Kiln Walker | Forked Ember |

Datengetriebene Startauswahl über .321: genau ein Stil, zwei frei wählbare Poolskills, automatischer Basic, 50 Gold und passende einmalige Ausrüstung. Reedwatch mit einsatzbereitem Köcher und 20 Standardpfeilen. Keine Klassen-/Waffen-/Rüstungssperre oder festgeschriebene spätere Klasse; echte Entwicklung anhand des Spielverhaltens. Runebook als tatsächlich ausrüstbarer Fokus, zunächst vorhandene Focus-Familie und getestete Werte; kein zweites Magiesystem und keine verbrauchbare Lernquelle daraus machen. Gear, Skill- und UI-Texte dazu konsistent.

Die bisherigen passenden Skills, insbesondere Aimed Shot/Quick Shot/Focus Aim, nicht verlieren: sinnvolle spätere reguläre Lernmöglichkeiten statt überladener Startpools. Die Laufzeit-Skills Twin Fang/Storm Step/Thunderstone an ihrer tatsächlichen Quelle berücksichtigen (fieldTechniques/fieldProfile); keine überschriebenen Doppeldefinitionen oder ungewollte automatische Poolerweiterungen. Finale Pooldaten und Beschreibungen müssen den tatsächlich geladenen Skillwerten entsprechen.

## 3. Gemeinsame Anschlusskorrekturen (Pflicht)

1. **CS-01 – Bindungen:** .321 hat Waffenfamilienvererbung bereits eingeführt. Offhand-Kontext klein und gemeinsam ergänzen: Bell Catch erfordert Schild, Wake Cut freie Nebenhand. Alle sechs Skillbindungen in tatsächlichem Content und statischen/dynamischen Definitionen durchsetzen, **auch in Rang-, Evolutions-, Durchbruch- und Kombinationsnachfolgern** (Voraussetzung der Basistechnik). Reedline-Munition und vorgesehenen Crit-Vertrag konsistent erhalten. Gemeinsame Regeln für Kampf/HUD/Freitext, NPCs soweit relevant, Praxis/Lernen, Atelier und projiziertes Gear/Handel. Unzulässige Aktionen buchen keine Kosten oder Wirkungen. Kein allgemeines Griffmodell, keine Spezial-ID-Abfragen.

2. **CS-02 + U38-GPT-321-03 – echte Lernquellen:** Die sechs konkreten Techniken dürfen nicht nur als Startskills existieren. Mindestens eine reale regulär zugängliche Quelle je Technik: kanonischer Skillverweis über vorhandene Quellenprofile/Warenschlüssel, Handel oder Loot, Lernziel, Quellen- und Rangprüfung bis zum Grant; keine Laborform_`*`-Abkürzungen und kein paralleles Lernsystem. Verschiedene Techniken eindeutig, keine Doppelvergabe bereits gelernter/entwickelter Form. Jede Grundklasse kann legitime Techniken lernen; Waffen-/Offhand-Bedingungen bleiben nachvollziehbar. Generischen `shot`-Baukasten im Planner/commands-Kontext und regulären Angebot-/Lehrerpfad vervollständigen. Prüfe echten Kauf oder Fund → Lernen → Skillnutzung → Reload, auch klassenübergreifend und bei falscher Quelle.

3. **CS-03 + U38-GPT-321-02 – Progression:** Sämtliche finalen Startskills und die erhaltenen Bogentechniken auf tatsächliche P5→E-Angebote prüfen. Aimed Shot und Power Shot scheitern in .321 wegen implizitem C1; C2 für Aimed/Power/Twin Shot als bevorzugte einheitliche Lösung übernehmen, wenn die realen Kosten-/Feature-Bänder passen, die 75 statt 50 PP bewusst dokumentieren. Auch Evasive Step (35 % vs. dynamische 25 %-Grenze) und die übrigen Starter auf sinnvolle gültige Entwicklung prüfen. Nicht pauschal nerfen, den Validator global lockern oder eine neue F/E-Balance berechnen; falls eine Alttechnik einen echten Designkonflikt verursacht, gezielt lösen oder begründet offen ausweisen statt stille Sackgasse. Rang und Entwicklung der sechs neuen Skills im echten Growth-Weg nachweisen, nicht nur den Definition-Validator aufrufen.

4. **U38-GPT-321-01 – Selbstpraxis:** Gleiche tatsächliche Selbstpraxis (bekannter Skill train/study ohne echte Lernquelle) muss dieselben Waffen-/Offhand-, Zeit-, PULSE- und Sicherheitsregeln benutzen wie `#practice`. Reproduziere beide Fälle: Fan of Blades mit Bogen als study gibt bisher +18 PP; Aimed Shot via Planner neben sichtbarem wachsamen Keiler gibt bisher 60 Minuten/+18 PP trotz verweigertem Systembefehl. Diese Umgehungen schließen, echte Lehrer/Materialien/neue Lernziele, geschützte Rast/Praxis, Tageslimit und gemischte Weltaktionen schützen. Keine Wortlisten.

5. **CS-04 + UI-Rest:** Claudes mehrdeutige Stilwahl ist bereits gelöst; gegen finale Pools erneut prüfen (keine stille falsche Kitvergabe). Alle sechs finalen Stile, genaue Waffen-/Offhandbedingungen, Skillformeln/-kosten/-Effekte und passende Lernmöglichkeiten in bestehenden Oberflächen verständlich zeigen. Tatsächlichen Händlerkauf im Browser abschließen; kleine von Claude benannte UI-Fehler gezielt verbessern (englisches „Leer“/falsches Schildsymbol bei leeren Slots, Negotiate-Wortumbruch, falsche Fletcher-Tresenüberschrift). Keine neue UI-Architektur. U38 i120 bleibt begründet offen.

## 4. Abnahme und Abschluss

- Gezielte Rot/Grün-Proben für die offenen Befunde; vorhandene 30 U38-Tests, Munitionsregressionen und positive Schutzfälle erhalten. Vorab Filter mit `npm run test:quick -- <Filter> --list` prüfen; während Entwicklung gezielt `regeln`, `kampf`, `welt`, `handel`, `buehne` bzw. betroffene Testdateien.
- Alle finalen Startskill-Paare (Referenzlabor 97 Paare; tatsächliche Anzahl aus finalem Content ausweisen) über echte Erstellung prüfen, einschließlich mehrdeutiger Wahl, Startkit einmalig, Ablehnung unzulässiger Kombinationen. Kurze repräsentative F-Kampf-/Waffenwechselproben aller sechs Stile, neue Voraussetzungen, Erwerb & Nutzung aller sechs neuen Techniken, mindestens eine echte klassenübergreifende Lernkette, P5/E-Growth, PULSE sowie Save/Refold über Systemgrenzen. **Keine neuen großen Balance-Simulationen.**
- Verbindliche echte Desktop-Browser-Gegenprobe mit tatsächlicher Produktbühne 1440×900 und 760×900: alle sechs Stile und Auswahl, Skillbedingungen und Effekte, Köcher/Outfit, Praxis und vollständiger Kauf am Tresen; kein Überlauf, konsistente Buchungen. Nicht ausgeführte Prüfungen ausdrücklich kennzeichnen, keine UI-Abnahme allein aus Modelltests.
- Am finalen Kandidaten einmal `npm run test:release` und `npm run smoke:st:isolated` (Mock, isolierte Sandbox; kein persönlicher Chat, keine bezahlten Provideraufrufe). Save/Reload, Swipe/Regenerate und relevante neue Pfade prüfen. Keine redundanten Releases pro Teilschritt.
- Alle Zwischenpakete regulär pushen. Nächste freie Buildnummer (.322 falls frei); Manifest/Versionen konsistent, Produkt direkt auf A0. Abschlussbericht im U38-Ordner auf main mit konkreter Disposition CS-01–04 + U38-GPT-321-01–03, finalen 6 Kits/Pools/Skillwerten inkl. begründeten Abweichungen, echten Prüfergebnissen/Restlücken, Commit und aktualisierbarem ZIP mit Prüfsumme, sofern regulär erzeugbar. Projektstand aktualisieren.
- Keine automatische Nutzer-/Beta-Freigabe, keine Änderung der persönlichen Installation, keine C/D-Ränge, Schlachtfelder, zusätzlichen Gear-Slots oder allgemeine Balance-Neuberechnung. GPT-Gegenreview vor persönlichem Test.

**Empfohlene Codex-Einstellung:** Extra hoch bzw. hoch, kein Ultra nötig. Neuer Chat oder bestehender Codex-Chat mit Zugriff auf tatsächlichen Entwurf und aktuelle A0-Basis.
