# Avereth A0 .332 – unabhängiger GPT-Gegenreview der Abschlusskorrektur

20.12.2026 · A0 `experiment/211-openrouter-helper-single-runner` · `4.3.0-c.6.6.332` · [3172da4b54c741471c7f18df249f2da5e6c7d1bc](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/3172da4b54c741471c7f18df249f2da5e6c7d1bc). Verglichen mit .331 `ef040b5c7caeed4d54b89a38cf1821c136005ace`: zwei Commits, 44 Dateien geändert. Main zum Prüfstart `6969c23a2d43560c1ceac875a776ffcc8e1e2a42`. [Codex-Bericht](KORREKTUR_332.md) · [voriger Review](GPT_GEGENREVIEW_331.md).

**Urteil: Integration unverändert tragfähig; Bühne und Zusatzkorrekturen weitgehend GO. GPT-331-01 im ursprünglichen Fall behoben, aber der mechanische Schutz ist im Host noch umgehbar (GPT-332-01, P2). Vor persönlichem F/E-Test empfehle ich eine letzte eng begrenzte Korrektur, GPT-332-02 (P3) bei Gelegenheit im selben Commit. Keine neue Forschung, keine Balanceänderung, keine weiteren bezahlten Modelltests.**

## Unabhängige Nachweise

- 44/44 geänderte Dateien in der lokalen Rekonstruktion des finalen Commits auf ihre Git-Blob-SHA geprüft. Originalarchiv SHA-256 `13cbed25a0f59d1ea6821e40022ed48e63c5ff032aec86fdc5b7b7cd6fa5b10e`.
- Mit Node 24.24: 223/223 gezielte Tests bestanden (220 im ersten Lauf, Awareness-Datei nach Ergänzen zweier zunächst lokal fehlender unveränderter Testhilfen separat 3/3). Der erste lokale Importfehler war kein Produktbefund. K-Reihen, GD5, Bogen/Growth, Questfamilien/Feld, Atelier, Kampffilm, Produktverträge und Awareness.
- Offlineteil von `pruefung/332/a332replay.mjs` lokal erneut ausgeführt (Browser-Import und Browserabschnitt ausgelassen, sonst unveränderte Prüflogik): 72 gefaltete und validierte Archivprojektionen, Ergebnis byteidentisch zu [replay.json](pruefung/332/replay.json). Kein bezahlter Modellaufruf.
- Codex-Full-Release auf finaler SHA: [1.434/1.434, 203 Dateien, keine Skips](pruefung/332/332release.json). [ST 82/82](pruefung/332/st.json) mit lokalem Anbieter und 63 lokalen Antworten. Der dokumentierte [frühere ST-Lauf 80/82](pruefung/332/st-forge.json) auf derselben SHA zählt laut Bericht Forge-Namensaufruf + Reparatur fälschlich als Narrator. Das ist eine bekannte Schwäche der Harness-Klassifizierung, kein belegter Produktfehler; kein Grund für eine weitere bezahlte Runde. Diese vollständigen Release-/ST-Läufe wurden nicht unabhängig wiederholt.
- Persönlich betrachtet: [D07-Secured](pruefung/332/D07-Secured-760.png), [D07start](pruefung/332/D07start-760.png), [Left-of](pruefung/332/Left-of-760.png), [ST-D04](pruefung/332/ST-D04.png), [ST-D13](pruefung/332/ST-D13.png), [ST-E46-new](pruefung/332/ST-E46-new.png). Lokale Browserausführung nicht möglich (Chromium-Binary fehlt). Daher Sichtprüfung gespeicherter Screenshots, kein eigener Live-Bühnenlauf und keine neue Aussage zur Reaktion eines echten Narrators.

## Ursprüngliche Befunde

| Befund | Urteil |
|---|---|
| GPT-331-01 | Original D14 nachweislich korrigiert: Übergabe 1/3, Quest aktiv, 60 Gold. Separater HUD-Abschluss bzw. ausdrücklich kombinierter Abschluss: 195 Gold, einmalig 1.050 XP, Rettungspfad; erneute Auszahlung unverändert. **Restlücke siehe GPT-332-01**. |
| GPT-331-02 | GO. D05/D07/E02 und Gilde liefern dasselbe öffentliche Modell von Ise; im Archiv konsistenter Zopf, violette Kleidung, keine Doppelanwesenheit. Kontinuitätsfakten in Narrator-Kontext und Extractor-Katalog; Sprachverhalten echter Modelle weiterhin persönlich beobachten. |
| GPT-331-03 | GO. Geprüfte schmale Filmframes zeigen Wagon-Pin oberhalb der Figuren, Spitze zur Position, getrennte HP-Schilder, kein Abschneiden am linken Bildrand. Standbild zeigt Gelände zwischen echten Zielen. Die Änderung ist rein visuell; Mechanik und Positionsautorität bleiben erhalten. |

Zusätzlich: acht Archivlabels ohne technische IDs bytegleich reproduziert; Rohtext, Input-Hash und Buchungen bleiben erhalten. Rüstungskategorie, Sprintdelta 0 → 5 STA und Schleichmalus nur einmal; sichtbarer Rüstungswechsel in ST-E46. Wachsamkeit mit Ablauf, expliziter Stealth-Zustand und Concealment haben Vorrang. Rast-/Atlasentwurf und Dolchhinweis aus Code und Codex-Nachweisen plausibel; nicht eigenständig live ausgeführt.

## GPT-332-01 · P2 · Abrechnungsschutz hängt vom Planner-Befehlsmix ab

`src/v4/commands.js`, `separateSettlement`: Ohne `give` im Befehlsarray wird sofort true zurückgegeben. Mit `give` wird der gesamte Text auf Schlagworte geprüft; auch eine Frage oder erst für morgen angekündigte Abgabe erfüllt diese Prüfung. Spielerabsicht soll nicht davon abhängen, ob der Planner zufällig eine weitere Zeile ausgegeben hat.

**Reproduziert** mit vor D14 gefaltetem Originalchat und dem echten Planner-JSON `live/027.reply.json` über `prepareGenerationAsync` (lokaler Callback, kontrollierte Varianten, kein neuer Modellaufruf). In allen folgenden Zeilen akzeptiert der Host genau eine Planner-Antwort und gibt action=context zurück.

| Text / Planner-Variante | Queststatus | Gold | Fracht |
|---|---|---:|---|
| Original D14, beide Originalbefehle | aktiv | 60 | received |
| Original D14, nur Original-quest.turn_in, seq=1, needs entfernt | **completed** | **195** | **carried** |
| Original D14 + »Tomorrow I will turn in the contract.«, beide Originalbefehle | **completed** | **195** | received |
| Original D14 + »Can I turn in the contract?«, beide Originalbefehle | **completed** | **195** | received |
| Original D14 + »I also claim my reward.«, beide Originalbefehle | completed (korrekt) | 195 | received |

Die ersten beiden Texte sind inhaltlich identisch; beim falschen Einzelbefehl wird die Rettungsbelohnung ausgezahlt, obwohl der Koffer weiter beim Spieler liegt. Die Rettungsalternative an sich ist zulässig und bereits bereit. Der Fehler ist die unerwünschte Abrechnung, **nicht** das Erfordernis einer Frachtabgabe für den Rettungspfad. Nicht alle Einzelabgaben blockieren und nicht den Rettungspfad an die Fracht knüpfen! 

**Minimaler Folgeauftrag:** Mechanische Abrechnung an eine gegenwärtige erkennbare Abgabe-/Auszahlungsabsicht binden, auch bei turn-in-only aus eindeutigem Übergabetext; Fragen, bloße Ankündigungen und Verneinungen im konkreten Fall nicht als Auftrag verbuchen. Bestehende direkte HUD-Abgabe, echte kombinierte Abgabe, berechtigte Teilabgabe, Namensvariante, beide Reihenfolgen und Rettungsalternative schützen. Keine allgemeine Freitext-Regex-Sammlung als Ersatz des Planner-Vertrags; begrenzte Gegenproben und im Mehrdeutigkeitsfall sichere separate Bestätigung. Neue Testfälle über den Host wie oben, keine bloßen Promptänderungen. Die Proben belegen mögliche Verarbeitung, nicht, dass OpenRouter solche Varianten im Original tatsächlich ausgegeben hätte.

## GPT-332-02 · P3 · Hilfe-Befehl semantisch falsch beschriftet

`src/host.js`, `showPlayerCommand`: Ein normales `#party help <NPC>` ohne Fluchtziel wird ebenfalls »Offer to cover an escape« genannt (lokale Funktionsprobe). `src/v4/party_actions.js`, `helpRequest` unterscheidet gewöhnliche Bitte um Kampfhilfe von einer Rettung mit Ziel. Lediglich lesbare Aktion entsprechend tatsächlichem Befehl bzw. gebuchtem Ereignis unterscheiden, z. B. »Ask for help« und »Offer to cover an escape«. Rohbefehl und Audit nicht ändern. Kein mechanischer Restfehler und für sich kein Freigabeblocker.

## Nächster Schritt

GPT-332-01 eng korrigieren, GPT-332-02 direkt mitnehmen, gezielte Host-Gegenproben, regulären Release-Test, auf A0 veröffentlichen und dokumentieren. Danach persönliche Spielprobe starten (neuer V4-Chat, vollständiger Produktordner); keine erneute vollumfängliche OpenRouter-Runde, Massensimulation oder Fachplanung. Keine weiteren bloß kosmetischen Themen vor dem Usertest öffnen. Persönliche Freigabe und tatsächliche Installation weiterhin ausstehend.

Keine Produktänderung durch GPT; die obigen Proben wurden lokal mit Originalen und kontrollierten Varianten ausgeführt.
