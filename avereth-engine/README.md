# Avereth Engine

**Kandidat 4.3.0-c.6.6.338 · A0 · experiment/211-openrouter-helper-single-runner**

.338 · PULSE B. Gewöhnliche Szenen nutzen die regionale Erzählung ohne Ereigniswurf. Reise, Rast, Dungeon und gebundene Jagd behalten ihre Sonderregeln. Ein Angriff kann eine abwartende Gruppe zur Verteidigung oder Flucht bewegen.

U42 · Hunt & Scout bietet nur regionale Arten an. Erkunde das Gebiet über den Atlas oder zu Fuß. Lager und Dungeonzugänge werden von außen entdeckt. Ein Angriff kann auch zunächst friedliche Gruppenmitglieder auf den Plan rufen. Die Vorschau unterscheidet mögliche Gegner und tatsächliche Treffer.

U41 · Bei unklarem Providerstatus bleiben rein lokale Angriffe ohne Begleittext oder Erzählung möglich. Vor einer weiteren Anfrage den Provider prüfen. **Allow one request…** erlaubt nach Bestätigung einen Versuch in diesem Chat. **Apply again** liest die letzte Antwort erneut. Wer weiterspielt, behält den gebuchten Zug. Ein erneuter Ausfall erfordert eine neue Bestätigung.

Die Korrekturen betreffen außerdem ungebuchte Eingaben, Anwesenheit nach Reisen, Dungeonbesetzung und Erzählkontext. Die Importinhalte D2, Weltbuch und V4-Preset sind gegenüber .335 unverändert. Für die nächste persönliche Probe nach dem Review einen frischen Chat verwenden. Alte Buchungen bleiben erhalten.

## Installation des Kandidaten

1. Einen separaten SillyTavern-Desktop-Testordner verwenden. Den entpackten Ordner `avereth-engine` vollständig in `SillyTavern/data/<user>/extensions/` einsetzen. Alte Erweiterung vorher außerhalb des Erweiterungsverzeichnisses aufbewahren. Anschließend ST neu starten und den Browser neu laden.
2. Eine eigene Erzählerkarte verwenden. Ihr Feld **Description** vollständig durch [den D2-Vertrag](content/narrator/Avereth_Narrator_Contract_v4.txt) ersetzen. In der zweiten Zeile muss `Contract revision: exploration-D2` stehen. [Das Weltbuch](lorebook/Avereth_World_Lore_v0.15.json) neu importieren und dieser Karte genau einmal zuweisen. Bei einer korrekten .335-Einrichtung können Karte, Weltbuch und Preset beibehalten werden.
3. [Avereth Narrator V4](presets/Avereth%20Narrator%20V4.json) importieren und in Chat Completion wählen. Die eigene Verbindung in ST einrichten. Erweiterung, Weltbuch, Karte und Preset gehören zusammen. Keine Zugangsdaten im Paket. Externe optionale Atmosphärenmedien sind für die Spielfunktionen entbehrlich.
4. Eine neue Kampagne mit der Persona **Alaric** beginnen. Vorhandene Spielstände getrennt aufbewahren. Es gibt keine nachträgliche Neubuchung alter Spielzüge. Der aktuelle Stand verwendet `plan-c2.5`, `extract-H.3`, `envelope-2` und `delta-2.7-company`.

Bei OpenRouter über den benutzerdefinierten ST-Endpunkt mit GLM 5.3 Flash im Feld für den zusätzlichen Request-Body ausdrücklich `reasoning_effort: low` setzen. Das Preset allein überträgt diese Einstellung dort nicht zuverlässig. Die Einstellung gilt für die verwendete Modellverbindung und gehört weder in die Erzählerkarte noch ins Weltbuch. Ohne sie blieb in den Vergleichsläufen zum Teil kein Platz für eine sichtbare Antwort.

## Historische Hinweise zur Produktbasis

- Bei einer Kampfwahl den Entwurf aufklappen. Er zeigt Schrittfolge, mögliche Antworten und Folgekosten. Im Nahkampf mit einer angekündigten Haltung kann Abstand helfen oder gerade einen Sprung ermöglichen.
- In Alderwatch auf einem erneuerten Novice-Brett ab Stufe 5 nach „Medicine at Bell Vale“ schauen. Auch ohne Auftrag in Bell Vale die Spur am Kräuterbeutel untersuchen. Für eine unabhängige Reise unter „Invites & help“ die Flucht zum Ziel vorschlagen. Bestand und Herkunft der Arznei gelten auch bei einer Rückkehr. Nach dem Kampf selbst bergen und bei der Gilde übergeben. Die Auszahlung separat über „Turn in“ wählen oder ausdrücklich zusammen mit der Übergabe verlangen.
- Für eine freiwillige Verbindung geeignete Waffen- und Zaubertechniken gegen dieselbe echte Gefahr hintereinander einsetzen. Fortschritt und Auswahl über `#skills link`, deaktivieren mit `#skills link off`. Die normale Technik bleibt verfügbar.
- [A0-Spieltest und Installation](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/main/testrun_10b/openrouter-20261220-a0-328) · [Umsetzung, Nachweise und Grenzen von .327](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/main/recherche/AVERETH_KAMPFLABOR/UMSETZUNG.md)

**.321 · [U38-Patch: Startstile, Köcher-Slot, Wachsamkeit, Selbstpraxis, Stadtmengen](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/main/testrun_10b/user-20261219-100943-320/CLAUDE_U38_UMSETZUNG_321.md)**

- Startstile je Klasse aus den Daten (`campaign_start.json` → `starter_styles`): Rogue Dolch oder Bogen mit eigenem Kit (Bogen: Kurzbogen, getragener Köcher mit 20 Pfeilen) und eigenem Skillpool; Warrior und Mage unverändert. Weitere Stile kommen ohne Codeänderung hinzu.
- Waffenbindung aus den Daten (`weapon_families`), auch für entwickelte Skills; Bogentechniken sammeln PP, der einfache Bogenschuss bricht in harten Kämpfen zu einem eigenen Schuss durch (kein PP-Farmen).
- Der Köcher ist ein Ausrüstungsplatz der Anprobe (Vorschau „Pfeile griffbereit 5/5 → 8/20“, bestätigen, ablegen); Köcher-Knöpfe lesbar, gesperrt mit sichtbarem Grund.
- Kampfende: „Pfeile: X von N einsammelbar“ (auch 0 von N); kurzer Hinweis, wenn er Pfeile zurücklässt.
- Der erste wahrnehmbare Angriff weckt nahe feindliche Gegner desselben Orts (kein Gruppen-ID nötig); echter Hinterhalt, Abseitige, Ahnungslose in der Ferne und Neutrale bleiben außen vor.
- Selbstpraxis eines bekannten Skills läuft wie eine Rast sofort (`#practice <Skill> <Minuten>`), mit PULSE; PP nur für die tatsächlich geübte Zeit; mit falscher Waffe abgelehnt.
- Große Städte führen Alltagsware in Stadtmengen (Pfeile 60, Rationen 25); Beschaffungsaufträge sagen, dass Kosten nicht erstattet werden; Bündelpreise („12 for 6“) werden richtig gelesen.

**.320 · Munitions-Hotfix** · Normale erzählte Pfeile zählen als Standardmunition (1 Gold), kanonische magische Köcher behalten ihren Effekt, und ein magisch erhaltener Pfeil lässt den gebuchten Angriff trotz vollem Köcher bestehen. Keine Balance- oder Vertragsänderung.

**.319 · [Korrekturen nach Gegenreview](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/main/recherche/AVERETH_MUNITION_318/03_CLAUDE_KORREKTUREN_319.md)** · Munition und Köcher fertig verbunden

- Nachfüllen ist eine echte Nebenaktion neben einem Schuss, in beiden Reihenfolgen und für jede Pfeilsorte in der Reserve.
- Auch Anschleichen mit Hinterhalt und Schüsse auf Dinge nehmen die gewählte Pfeilsorte.
- Beschworene Pfeile sind auch im erzählten Handel unverkäuflich.
- Pfeile und Köcher, die die Geschichte nennt, erhalten das Profil und den Richtpreis der Engine.
- Frost- und Widerhakenpfeile wirken bis zum Ende des nächsten eigenen Zugs und schon auf den zweiten Treffer eines Mehrfachschusses.

**.318 · [Munition und Köcher](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/main/recherche/AVERETH_MUNITION_318/01_UMSETZUNGSBERICHT.md)** · Pfeile und Köcher als dynamische Ausrüstung

- Pfeile haben Rang (F–S), Qualität und bei hoher Qualität einen Effekt (Durchschlag, Frost, Widerhaken). Preis und Bonusschaden folgen den Ausrüstungsfaktoren. Der einfache F-Pfeil kostet weiter 1 Gold und gibt +0. Gleiche Pfeile stapeln, verschiedene bleiben getrennt. Pfeilmacher führen bessere Pfeile und Köcher, jeder Waffenschmied einen einfachen Köcher. Gefallene Bogenschützen hinterlassen manchmal ein Bündel besserer Pfeile.
- Köcher sind Ausrüstung mit Rang, Qualität, Kapazität und Effekten. Im Kampf ist nur der Köcherinhalt griffbereit, der Rest liegt im Beutel. Ohne Köcher sind 5 Pfeile griffbereit. Auffüllen ist außerhalb des Kampfes frei, im Kampf eine Nebenaktion (bis 5 Pfeile). Magische Köcher geben mehr Platz, sparen Pfeile, verstärken bestimmte Pfeile oder erzeugen ab Rang C einen feinen Pfeil pro Spielstunde.
- Bogenangriffe zeigen eine kompakte Pfeilleiste. Die zuletzt gewählte Sorte bleibt aktiv, Spezialpfeile werden nie von selbst verschossen. Inventar und Heldenatelier zeigen den Köcher mit Laden, Entladen und Auffüllen.
- Nach einem Kampf lässt sich ein Teil der Pfeile mit einer Aktion einsammeln. Beim Verlassen des Ortes sind sie verloren.

**.317 · [Mechanik-Verknüpfung](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/main/recherche/AVERETH_MECHANIK_VERKNUEPFUNG_315/05_CLAUDE_UMSETZUNGSBERICHT.md)** · Bestehende Systeme greifen sichtbarer ineinander

- Reise und Welt: Orte innerhalb einer kartierten Landschaft haben echte Wegzeiten. Ein Rückweg durch einen Raum mit zurückgelassenen Gegnern endet dort und führt nicht hindurch. Rast lässt sich mit Vorschau wählen. Der Weltbereich zeigt Auftragsziele und Abgabehallen in der Reiseliste („Quest“, „Turn-in“).
- Kampf: Waffengebundene Techniken brauchen die passende Waffe und Munition, alle anderen bleiben frei. Ein Kampfsprint kostet in jeder Form dieselben Rüstungs-STA und nennt die Fluchtchance. Kapitulierte sind nie Standardziel. Eine Nebenaktion lässt sich vor oder nach der Hauptaktion wählen.
- Wachstum: Klassen- und Skillangebote lassen sich über das System annehmen, ablehnen oder vertagen, ohne Zeit oder Begegnungswurf. Mit substanziell neuer Praxis gibt es vor der endgültigen Wahl neue Optionen, kein Gratis-Neuwurf. Die Belohnung nennt Kämpfe ohne PP mit Grund.
- Aufträge und Handel: Teilbelohnungen sind ein eigener Knopf am Tresen. Feldarbeit steht auch im Auftragsbereich und am Pin. Händler mit älteren Spielständen schließen nachts mit ihrem Laden. Der Gemischtwarenhändler führt Reiseproviant zum Richtpreis. Gesammelte Kristalle finden Käufer. Ein Handbuch, das ein offenes Lernziel braucht, warnt vor Verkauf und Ablegen. Rückfragen bieten ihre Optionen als Knöpfe an, die nur das Eingabefeld füllen.

**.316 · [U37-Korrekturen](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/main/testrun_10b/user-20261218-221805-315/CODEX_GEGENREVIEW_UND_PATCH.md)** · F/E-Teststand nach Fährte

- Auf der Bühne führen auch bekannte Wege tiefer in den Dungeon. Wer an den Wachen vorbeischleicht, kann den Anführer an seinem Platz treffen. Für einen Räumungsauftrag zählen die Wachen weiterhin.
- Ein waches Rudel kann schon beim Annähern reagieren. „Hold position“ lässt den eigenen Zug verstreichen. Unter „Items“ kannst du im Kampf eine mitgeführte Waffe ziehen. Wähle die Waffe vor oder nach dem Angriff, um die Reihenfolge festzulegen. Wechsel und Schritt konkurrieren um die Nebenaktion.
- Die Rüstungskarte zeigt die Kosten eines Kampfsprints. Leicht kostet keine Ausdauer, mittel 2 STA, schwer 5 STA und ab STR 15 noch 3 STA. Es gibt keine Klassensperre. „Growth“ zeigt, welche Techniken und Erfahrungen deine Angebote geprägt haben.
- Im Atlas kannst du in bereits bereisten Ländern auch eine Landschaft ohne konkretes Auftragsziel ansteuern. Vor Ort führen Erkundung und passende Jagdspuren weiter. Die Gefahr der Gegend und das Risiko für deine Figur stehen getrennt.
- Das Guild Board zeigt den Weg zur Beförderung. Am Tresen kannst du auch bei zu wenig Gold verhandeln. Der Preis ändert sich erst mit einem neuen verbindlichen Angebot. Das gewählte Animationstempo bleibt beim nächsten Kampf erhalten.

**.315 · [Fährte](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/main/recherche/AVERETH_GESAMTBALANCING_F_E_CODEX/FRONTIER_II/SPIELTEST.md)** · Persönlicher F/E-Spieltest. Storm Step, Thunderstone und Twin Fang erweitern die Auswahl der zwei Starttechniken. Guard, Schritt und Trank teilen sich die Nebenaktion. Neue Jagdgebiete, Unterricht, Ausrüstung und Passive begleiten den Weg nach E. Die endgültige Balancebewertung folgt nach dem Spieltest.

**.314 · [PULSE II](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/main/recherche/AVERETH_PULSE_II/README.md#integration)** · 51 Begegnungsfamilien in sieben Ländern. Gelände, örtliche Fauna und Tageszeit prägen die Begegnungen. Die bisherigen Zeitfenster und Haltregeln bleiben bestehen. Auf unbekannten Wegen kann man die Gestalt einer Gefahr erkennen, ohne das Gebiet aufzudecken.

**.313 · Rendering II** · Die Bühne verwendet vorbereitete Gelenkspuren und die letzten vier Paketkulissen erneut. Beim Szenenwechsel erfasst sie die bisherige Kameraposition vor dem Umbau.

**.312 · [Feinschliff U36](docs/U36.md)** · Adaptive Kampfregie, englische Spieleroberfläche, Aufträge, Kampfbesetzung und Reiseübergänge.

**.311 · [Korrekturen aus den Naturtests](docs/KORREKTUR_307_G1_G2_G4.md)** · Questvergütung nach Aufgabe, Annäherung vor dem Kampf, Fortsetzen nach lokalen Kampfrunden, kein Anteil für Auftragspersonen, Siegfenster gibt die Kampffiguren frei.

**.310 · [Referenzprüfungen](docs/TESTS.md#3--bekannte-fehler)** · Scarp Hold, Gildenweg und [isolierter ST-Start](docs/ST_SMOKE_ISOLATED.md). Spielregeln wie in .309.

**.309 · [Ausrüstung I + II](docs/BUILD_309_AUSRUESTUNG.md)** · F/E-Merkmale, Fundorte und Gegenstandsinspektion

**.308 · Nachtfalter** · [Atlas, Reise, Zauber und englische NPC-Bestätigungen](docs/BUILD_308_NACHTFALTER.md)

**.307 · Spielbühne und Rendering** · [Figuren, Reiseübergang und Sieganzeige](docs/BUILD_307_BUEHNE.md)

**.306 · Atlas IV** · [Gemeinsamer Weltatlas, Stadtviertel und Reisen](docs/BUILD_306_ATLAS_IV.md)

**.305 · Codekonsolidierung Phase 1** (Altarchitekturen entfernt; sauberer Kampagnenneustart: Chats älterer Builds werden mit Begründung abgewiesen) · Bericht auf `main`: `recherche/AVERETH_CODEKONSOLIDIERUNG/05_UMSETZUNG_PHASE_1.md`

**.302 · Narrator-Streaming und Erinnerungsfilter auf .301** (Spielbühne und Atlas II/III mit den Quest- und Technikkorrekturen aus .300) · [Installation, Bedienung und isolierte Tests](docs/BUEHNE_290.md) · [.302 und ST-Einstellungen für den Test](docs/BUILD_302_STREAMING_ERINNERUNG.md)

Deterministische Spiel-Engine für die Avereth-Kampagne als **SillyTavern-Extension**. Der Planner interpretiert die Spielerhandlung, die Engine bucht deterministische Fakten (Regeln, Würfel, Besitz, Geld, Kampf, Quests, Zeit), der Erzähler erzählt, der Extraktor erfasst gültige Weltfolgen. Keine Abhängigkeiten, kein Server, keine Datenbank; läuft im Browser (SillyTavern) und in Node (Tests).

Auf der regulären Entwicklungslinie `experiment/211-openrouter-helper-single-runner` gilt Build `4.3.0-c.6.6.334`. Das Gildenbrett entsteht lokal ohne Modellaufruf. [Build .302](docs/BUILD_302_STREAMING_ERINNERUNG.md) · [Integration .301](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/main/recherche/AVERETH_LEBENDIGE_SPIELBUEHNE/INTEGRATION_301.md) · [Questarchitektur .296](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/main/recherche/AVERETH_QUESTFORSCHUNG/12_GEGENREVIEW_INTEGRATION.md). [Entscheidung und Abnahme auf main](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/main/recherche/AVERETH_LEBENDIGE_WELT/06_UMSETZUNG.md) · [Feinschliff I](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/main/recherche/AVERETH_FEINSCHLIFF_I/README.md)

Solo, Party und Kampfhilfe nutzen dieselbe Positionslinie. Planner `plan-c2.3-handover`, Erzählerkarte `4.3.0-c.6.6.295`, Extractor `extract-6.6-life`, Deltas `delta-2.6-fauna`, Brett `board-engine-1`. Die Schnittstelle für die Bühne steht in `src/ui/model/combat_view.js`.

## Installation

**Von .320 auf .321** den vollständigen Erweiterungsordner ersetzen und SillyTavern neu laden. Karte, Preset, Lorebook und bestehende Chats bleiben kompatibel; die Startstile gelten für neu erstellte Figuren.

**Von .319 auf .320** den vollständigen Erweiterungsordner ersetzen und SillyTavern neu laden. Karte, Preset, Lorebook und bestehende Chats bleiben kompatibel.

**Von .318 auf .319** den vollständigen Erweiterungsordner ersetzen und SillyTavern neu laden. Karte, Preset und Lorebook bleiben bestehen. Bestehende Chats laufen weiter.

**Von .317 auf .318** den vollständigen Erweiterungsordner ersetzen und SillyTavern neu laden. Karte, Preset und Lorebook bleiben bestehen. Bestehende Chats laufen weiter: einfache Pfeile wandern in den Köcher, soweit er sie fasst. Ohne Köcher sind nur noch 5 Pfeile griffbereit, der Rest liegt im Beutel.

**Von .316 auf .317** den vollständigen Erweiterungsordner ersetzen und SillyTavern neu laden. Karte, Preset und Lorebook bleiben bestehen. Bestehende Chats laufen weiter; für einen vergleichbaren Test empfiehlt sich ein eigener neuer Chat. Historische Buchungen werden nicht rückwirkend korrigiert.

**Von .315 auf .316** den vollständigen Erweiterungsordner ersetzen und SillyTavern neu laden. Karte, Preset und Lorebook bleiben bestehen. Für einen vergleichbaren Test empfiehlt sich ein eigener neuer Chat. Historische Buchungen werden nicht rückwirkend korrigiert.

**Von .314 auf .315** den vollständigen Erweiterungsordner ersetzen und SillyTavern neu laden. Karte, Preset und Lorebook bleiben bestehen. Für Fährte eine neue Kampagne in einem eigenen Chat beginnen. Neue feste Vorkommen werden beim Start angelegt. Bestehende Testchats getrennt aufbewahren.

**Von .313 auf .314** den vollständigen Erweiterungsordner ersetzen und SillyTavern neu laden. Karte, Preset und Lorebook bleiben bestehen. PULSE II greift ab dem nächsten passenden Fenster. Frühere Begegnungen behalten ihre gespeicherten Ergebnisse.

**Von .312 auf .313** den vollständigen Erweiterungsordner ersetzen und SillyTavern neu laden. Karte, Preset, Lorebook und laufende Kampagnen bleiben unverändert.

**Auf .312** den vollständigen Erweiterungsordner ersetzen und SillyTavern neu laden. Karte, Preset und Lorebook bleiben bestehen. .311-Kampagnen können weitergespielt werden. Bestehende Aufträge behalten ihre Texte und Vergütung. Für einen frischen Eindruck ein neues Brett lesen.

**Auf .310 (Ausrüstung ab .309)** den vollständigen Erweiterungsordner ersetzen und SillyTavern neu laden. Keine Änderung an Karte, Preset oder Lorebook. Für alle Fundchancen eine neue Kampagne beginnen. [Details zum Wechsel](docs/BUILD_309_AUSRUESTUNG.md)

**Von .305 bis .307 auf .308** den vollständigen Erweiterungsordner ersetzen und SillyTavern neu laden. Kampagnen ab .305 lassen sich fortsetzen. Erzählerkarte, Preset und Lorebook bleiben unverändert. [Details zum Wechsel](docs/BUILD_308_NACHTFALTER.md)

**.305:** nur den Erweiterungsordner vollständig ersetzen und eine neue Kampagne beginnen. Erzählerkarte, Preset und Lorebook sind gegenüber .304 unverändert, ein Neuimport ist nicht nötig. Chats älterer Builds werden abgewiesen (keine Spielstandkompatibilität vor der Beta).

Für .302 den vollständigen Erweiterungsordner einschließlich der Karten, Schriften und Bühnenbilder ersetzen und das V4-Preset neu importieren (Narrator-Streaming an). Erzählerkarte und Lorebook sind gegenüber .300 unverändert; die Verbindung braucht weiter `reasoning_effort: low` in den Include Body Parameters. [Anleitung](docs/BUEHNE_290.md) · [ST-Einstellungen .302](docs/BUILD_302_STREAMING_ERINNERUNG.md)

Grundsätzlich:

- den Ordner `avereth-engine/` vollständig nach `SillyTavern/data/<user>/extensions/avereth-engine/` kopieren (nicht darüberkopieren). „Install extension“ per Repository-Adresse funktioniert nicht, weil `manifest.json` im Unterordner liegt;
- Description der Erzählerkarte = `content/narrator/Avereth_Narrator_Contract_v4.txt`, Preset `presets/Avereth Narrator V4.json`;
- Lorebook `lorebook/Avereth_World_Lore_v0.15.json` als Character Lore der Karte;
- für eine unabhängige Probe eine neue Kampagne beginnen. Bestehende V4-Chats vor dem Wechsel sichern und nach der Anleitung oben prüfen. Vor der Beta gibt es keine allgemeine Kompatibilitätsgarantie.
- **Medienpaket (ab .283, optional):** Bilder, Musik und Umgebungsgeräusche liegen nur lokal und werden mit `tools/media/Install-AverethMedia.ps1` (Vorschau, dann `-Ausfuehren`) in die SillyTavern-Benutzerordner kopiert; Anleitung und Bedienung in [docs/ATMOSPHAERE_MEDIEN.md](docs/ATMOSPHAERE_MEDIEN.md). Der Erzählervertrag bleibt der von .282 (`Contract revision: 4.3.0-c.6.6.282`).
- **Experiment .288 (User29-Verbesserungspatch, `experiment/287-architecture-simplification`):** Engine `4.3.0-c.6.6.288`, Erzählervertrag `Contract revision: 4.3.0-c.6.6.288` (eine Karte mit dem bisherigen Vertrag `4.3.0-c.6.6.282` wird als veraltet gemeldet; neu einzusetzen ist `content/narrator/Avereth_Narrator_Contract_v4.txt`), Extractor `extract-6.1-exp-u29`, Brett `board-5.9`. Intern technisch geprüft, nicht für Spieltests freigegeben; Inhalt und Grenzen in [docs/BUILD_288_USER29_VERBESSERUNGSPATCH.md](docs/BUILD_288_USER29_VERBESSERUNGSPATCH.md).
- **Experiment .289 (User30-Korrekturpatch, `experiment/287-architecture-simplification`):** Engine `4.3.0-c.6.6.289`, Erzählervertrag unverändert `Contract revision: 4.3.0-c.6.6.288` (eine Karte mit dem Vertrag von .288 bleibt aktuell), Extractor `extract-6.2-exp-u30`, Brett `board-5.9`. Reise/PULSE, menschliche Gegnergruppen, Handelsvereinfachung, Populationen und Gruppenjagd sowie die B-Korrekturen. Dazu kommt die Testeinstellung „Test: XP-Multiplikator neuer Kampagnen“ (Standard 1; nur für neu gestartete Kampagnen). Intern technisch geprüft, nicht für Spieltests freigegeben; Inhalt, Aktivierung des XP-Faktors und Grenzen in [docs/BUILD_289_USER30_KORREKTURPATCH.md](docs/BUILD_289_USER30_KORREKTURPATCH.md).

Seit .305 gibt es genau ein Kampagnenprotokoll: Runtime V4, Planner-Pfad C, Ruleset 2, ohne private Quests. Runtime V3, Pfad A, Ruleset 1, private Quests und der alte Kontextplan sind entfernt; eine Kampagne eines älteren Builds (vor `4.3.0-c.6.6.305`) wird mit Begründung abgewiesen und muss neu begonnen werden. Die Steuerroute für `#`-Befehle, Erstellung und Tod (`route: 'v3'` in `src/ir.js`, `engine.playerTurn`) gehört zum aktuellen Protokoll. Historische V3-Fixtures sind seit der Testarchitektur 2.0 archiviert (Archivstand `a4b83ba0`, [docs/TESTS.md](docs/TESTS.md)).

## Aufbau

| Pfad | Inhalt |
|---|---|
| `index.js`, `style.css`, `manifest.json` | SillyTavern-Einstieg |
| `src/` | Engine-Kern (`engine.js`, `host.js`, `state.js` …), V4-Runtime `src/v4/`, UI `src/ui/` |
| `content/`, `lorebook/`, `presets/`, `regex/`, `schemas/` | Spielinhalte, Erzählervertrag, Lorebook, Presets, Schemas |
| `tests/` | aktive Node-Testsuite; Themen und Kurzsatz in `tests/suite.json` |
| `tools/` | Testprofile (`test_profile.mjs`), Naturtest-Kampagnen und Offline-Replay (`st_live/live/campaign.mjs`), isolierter SillyTavern-Smoke und Live-Runner (`st_live/`), Simulator (`sim/`), P0-Werkzeuge |
| `docs/` | aktive Engine-Dokumentation; historische Dokumente am Commit `920d1d7b` ([Index](docs/README.md)) |

## Tests

```bash
cd avereth-engine
npm run test:quick            # kurzer Schutzsatz über alle Kernthemen
npm run test:quick -- handel  # gezielt: ein Thema aus tests/suite.json oder Dateien, deren Pfad den Text enthält
npm run test:release          # vollständige aktive Suite (= npm test)
npm run smoke:st:isolated     # SillyTavern in der Sandbox (Mockprovider): Standardkampagne campaign_current
```

Profile, Themen, Archiv und Hostintegration: [docs/TESTS.md](docs/TESTS.md). Welche Prüfung zu welcher Änderung gehört, regelt die Arbeitsweise auf `main`.

**SillyTavern-Tests niemals auf persönliche Daten richten.** Für Abnahmen nur `npm run smoke:st:check`, `npm run smoke:st:isolated` und `npm run smoke:st:clean` (markierte Sandbox).

Die frühere ausführliche README mit der Entwicklungschronik seit Runtime V3 liegt am Commit [`920d1d7b`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/920d1d7b8e4e5bcf0927bbdf91431c52473b4310/avereth-engine/README.md).
