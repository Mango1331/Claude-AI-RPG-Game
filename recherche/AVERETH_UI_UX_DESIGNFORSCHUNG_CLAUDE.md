# Avereth – Kreative UI-/UX-Forschung und RPG-Oberflächenkonzeption (Claude)

**Stand:** 14.12.2026 · **Art:** Forschungs- und Konzeptbericht · **Status:** **Nicht freigegebene Forschungs- und Designideen.** Nichts in diesem Bericht ist beschlossen. Der Bericht legt kein Zieldesign fest und ändert keine Entscheidung aus Kanon, UI-Masterplan oder Register.

**Produktreferenz:** Entwicklungszweig `experiment/287-architecture-simplification` auf Commit `9bef629d` (Engine `4.3.0-c.6.6.289`, User30-Korrekturpatch .289). Remote-Stand am 14.12.2026 geprüft: Der Zweig stand auf `9bef629d`, `main` auf `5f7ea704`. Gelesen wurde in einem schreibgeschützten Arbeitsbaum. Am Entwicklungszweig, am Produktcode und an der Mechanik wurde nichts geändert.

**Was dieser Auftrag nicht enthielt:** keine Produktimplementierung, keine funktionale Oberfläche, keine Mechanikänderung und keine kostenpflichtigen OpenRouter-Aufrufe. Die Screenshots der echten Oberfläche stammen aus einer isolierten SillyTavern-Sandbox mit Mock-Anbieter (0 bezahlte Aufrufe). Das persönliche ST-Profil wurde nicht berührt.

**Begleitmaterial** im Ordner [`AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE/`](AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE/):
- `mockups/` – zehn statische HTML-Konzeptmockups und eine Galerie (`mockups/index.html`). Sie laufen ohne Netz und brauchen keine Webfonts.
- `bilder/` – gerenderte Ansichten der Mockups (1440 × 900).
- `ist/` – sieben Aufnahmen der aktuellen Oberfläche aus der Sandbox.

---

## Inhalt

0. [Kurzfassung](#0-kurzfassung)
1. [Auftrag, Methode und Datenlage](#1-auftrag-methode-und-datenlage)
2. [Leitplanken: was gilt und was daraus für Oberflächen folgt](#2-leitplanken)
3. [A · Bewertung der aktuellen Oberfläche](#a-bewertung-der-aktuellen-oberfläche)
4. [B · Fünf Gesamtvisionen](#b-fünf-gesamtvisionen)
5. [C · Sammlung einzelner Ideen](#c-sammlung-einzelner-ideen)
6. [D · Eigene Designempfehlungen](#d-eigene-designempfehlungen)
7. [E · Vorschläge für die experimentelle Designphase](#e-vorschläge-für-die-experimentelle-designphase)
8. [F · Anhänge: Registerbezug, Detailstudien, Quellen](#f-anhänge)

---

## 0. Kurzfassung

1. **Avereths Oberfläche hat ein seltenes Fundament.** Die Engine bucht den mechanischen Ausgang, *bevor* der Erzähler schreibt. Die Oberfläche zeigt ausschließlich Spielerwissen und trennt sauber zwischen Entwurf, typisiertem Zug und Systemaktion. Ehrgeizige Spieloberflächen sind deshalb ohne zweite Wahrheit möglich, weil die Wahrheit bereits strukturiert vorliegt. In LLM-Spielen ist das selten (vgl. die Hidden-Door-Analyse: „commit to outcomes before prose“).
2. **Der größte Verlust ist räumlich.** Erzählung, Status, Hub, Zugkarte und Kampf teilen sich eine schmale ST-Spalte. Bei einem 1180 px breiten Fenster ist sie rund 590 px breit. Ein geöffneter Reiter lässt oft nur etwa 200 px für den Text, während die Seitenflächen leer bleiben. Fast alles erscheint als gleichförmige Textkartenliste ohne visuelle Hierarchie. Große Momente wie Rang E, Klassenwahl oder Skill-Entwicklung wirken dadurch klein, und der Kampf liest sich wie ein Formular.
3. **Der Spieler spielt mechanikorientiert.** Er wählt rund 60 % seiner Züge über das HUD und 36 von 40 Reisen per Knopf. Narration liest er nicht immer vollständig, und Reise- und Ortsfehler beendeten 8 von 19 Tests. Die Oberfläche muss deshalb die Spielschleife tragen und die Erzählung die Stimmung. Beide brauchen eigenen Raum und dürfen nicht um dieselbe Zeile konkurrieren.
4. **Empfohlene Richtung: „Rahmen – Bühne – Bücher“.** Ein schlanker, fester **Rahmen** zeigt Identität, Ressourcen, Ort, Zeit und Ziel. Eine situative **Bühne** in der Mitte vereint Erzählung, Szene und genau die gerade sinnvollen Handlungen. Große, ruhige **Bücher** übernehmen alles, was man nachschlägt: Charakter, Inventar, Atlas, Chronik und Journal, Personen, Bestiarium. Die Umsetzung erfolgt in drei Stufen: (1) **Layout A+** innerhalb der heutigen Entscheidungen in ST, (2) nach einer Entscheidung zu D1 eine **Vollbild-Spielfläche** als Overlay über ST, (3) der **eigene Client** des Endgoals.
5. **Die zehn stärksten Einzelideen:**
   - Handlungsmarke statt künstlichem Spielersatz (UX-10)
   - Mechanik-Puls, also Ergebnis zuerst (UX-12)
   - Stichwort-Links in der Erzählung (UX-11)
   - Situative Modusleiste (UX-20)
   - Bücher als große Fenster (UX-110 mit UX-50, UX-62, UX-70)
   - Aufstieg als Zeremonie (UX-60)
   - Kampfbühne auf Distanzbändern (UX-30)
   - Schematischer Atlas mit Reisedauer (UX-40/41)
   - Wartezeit als Bühne mit ehrlicher Phasenanzeige (UX-90/91)
   - Anzeigeprofile Immersion / Abenteuer / Kommandotisch (UX-100)
6. **Die Engine hält viel mehr, als die Oberfläche zeigt.** Erinnerungen mit Wichtigkeit und Wendepunkten, Absichten und Fäden mit Fristen, die Ortshierarchie mit „gehört/besucht“ und Quelle, Reisedauern aus Regeln, Laufbahn und Taten, Gildenfortschritt, Herkunft und Rang von Gegenständen sowie Dungeon-Räumungen liegen bereits vor. Sie sind heute nur als `#`-Befehl, Systemzeile oder gar nicht sichtbar (Tabelle A.3).
7. **Konflikte mit bestehenden Entscheidungen** sind markiert, nicht vorweggenommen. Vision B und Stufe 2 berühren **D1** (nur Layout A, kein Seitenpanel). Eine Kampfbühne außerhalb der Nachricht berührt **F3**. Der Ersatz der Alt-HUDs berührt **F4**. Vision A (helles Pergament) prüft die Grenzen von **D2**. Alle anderen Vorschläge passen in die geltenden Regeln.
8. **Bewusst nicht verfolgen:**
   - frei verschiebbare Fenster überall
   - UI-Inhalte aus zusätzlichen LLM-Aufrufen
   - echte Geografie oder erfundene Kartengeometrie
   - sichtbare verborgene NPC-Werte
   - Autoloot oder Auto-Weiter
   - Tagesaufgaben und Zeitdruck-Belohnungen
   - Traglast
   - Iframe-„Frontend-Karten“
   - Smartphone-Optimierung zum jetzigen Zeitpunkt
9. **Nächster Schritt (Vorschlag):** In einer eigenen experimentellen Phase drei klickbare Prototypen am selben Szenario vergleichen: Layout A+, Abenteuer-Rahmen und Chronik. Dazu zwei A/B-Studien (Kampfbühne, Mechanik-Puls). Gemessen wird in der Sandbox mit aufgezeichneten Zügen, ohne bezahlte Aufrufe. Am Ende stehen zwölf offene Entscheidungen (E.3), die sich mit Prototypen klären lassen.

---

## 1. Auftrag, Methode und Datenlage

### 1.1 Grundlage

Gelesen wurden die Pflichtdokumente sowie die Arbeitsgrundlagen zur Oberfläche:
- **Pflichtdokumente:** [01](../01_ARBEITSWEISE_GPT_CODEX.md), [02 Kanon](../02_DESIGN_KANON.md), [03](../03_AKTUELLER_PROJEKTSTAND.md), [04](../04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md), [07](../07_ROADMAP_NACH_10B_ENTWURF.md) und [08 Endgoal](../08_ENDGOAL.md) (unverbindlich).
- [UI-Masterplan](AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md) mit den Entscheidungen D1–D11 und F1–F12.
- [UI01-Designsystem](AVERETH_UI01_DESIGNSYSTEM_UND_BEDIENKONZEPT.md).
- Die GPT-Sammlung [AVERETH_HUD_UI_DESIGN_INSPIRATION.md](AVERETH_HUD_UI_DESIGN_INSPIRATION.md). Sie diente als Ausgangspunkt; Abschnitt F.2 zeigt, was dieser Bericht übernimmt, verbindet oder ergänzt.
- Das [Ideenregister](../ideenregister/register.json) mit den Einträgen UI-01 bis UI-30 und UI-I1 bis UI-I8.
- **Nutzertests:** User30 (`testrun_10b/user-20261213-083903-288/`, inklusive Originalfeedback), das [Spielerprofil](AVERETH_NUTZERTEST_SPIELERPROFIL.md) und frühere Feedbacks U21–U30.

### 1.2 Codebasis

Der Code wurde am festen Stand `9bef629d` gelesen. Die Pfade unten beziehen sich auf `avereth-engine/`.

| Bereich | Dateien |
|---|---|
| Oberfläche | `src/ui/model/panes.js`, `src/ui/view/hub.js`, `src/ui/model/turn_changes.js`, `src/ui/view/combat_line.js`, `src/ui/projection.js` |
| HUD und Anzeige | `src/hud.js`, `src/display.js` |
| Befehle und Wissen | `src/commands.js`, `src/knowledge.js` |
| Spielwelt | `src/v4/*`, `content/*.json` |
| Stilvorgaben | `style.css` (Tokens `--av-*`), `docs/HUD_STYLE.md`, `docs/ATMOSPHAERE_MEDIEN.md` |

### 1.3 Echte Oberfläche

Die echte Oberfläche wurde in der isolierten ST-Sandbox geprüft:
- **Aufruf:** `npm run smoke:st:check`, danach `tools/st_live/isolated.mjs` mit den Modi `hub272`, `growth274`, `people275`, `line279`, `fix276` und `atmosphere`.
- **Testbasis:** ST 1.19.1, Mock-Anbieter, keine bezahlten Aufrufe.
- **Ergebnis:** `hub272` 48/48, `growth274` 52/52, `fix276` 68/68 und `atmosphere` 50/50 liefen ohne Fehler.
  - `people275` scheiterte mit 47/48 an der Prüfung `people275_attackMarkFollowsDraft`.
  - `line279` scheiterte mit 47/49 an `line279_reachLive` und `line279_lineRendered`.
  - Diese beiden Fehlschläge wurden **nicht untersucht**, weil das außerhalb dieses Auftrags liegt. Es kann sich um veraltete Erwartungen älterer Smokemodi nach .288/.289 handeln. **Hinweis an den Projektstand:** Das sollte ein eigener technischer Auftrag prüfen.
- **Grenze der Aufnahmen:** In der Sandbox fehlen die lokalen Mediendateien. Die Atmosphärenleiste zeigt deshalb „keine Datei gefunden“. Beim Spieler mit installierten Medien stehen dort Titel, die Meldung erscheint aber, sobald Dateien fehlen.

### 1.4 Externe Recherche

Die externe Recherche umfasste rund 45 Spiele- und UX-Quellen sowie die Erweiterungs-API von SillyTavern 1.19.1, ihre Releasenotes und Drittanbieter-Erweiterungen mit spielartiger Oberfläche. Quellen sind mit **[V]** (Seite gelesen) oder **[S]** (nur über Suchauszug belegt) markiert; die vollständige Liste steht in F.4.

### 1.5 Visuelle Konzeptarbeit

Es entstanden fünf Gesamtvisionen und fünf Detailstudien als statische HTML-Mockups. Sie verwenden die vorhandenen Designtokens, damit Vorschläge als Weiterentwicklung lesbar bleiben. Alle Grafiken sind Platzhalter aus CSS und SVG; Silhouetten stehen für spätere, vorbereitete Bildsätze.

### 1.6 Kennzeichnung

Neue Ideen tragen die Arbeitskennung **UX-nn**. Sie sind bewusst **keine Registerkennungen**: Registereinträge werden erst nach gemeinsamer Auswertung vergeben (F.1).

---

## 2. Leitplanken

### 2.1 Was bindet (Auszug)

| Quelle | Regel | Bedeutung für Oberflächen |
|---|---|---|
| Auftrag §7 / Kanon | Die Engine ist mechanische Wahrheit, der Erzähler liefert Narration und Atmosphäre. | Die UI zeigt nur Gebuchtes oder aus bekannten Regeln Ableitbares. Keine UI-eigene Mechanik, kein abweichender Zustand. |
| Kanon §9 | Nur bekannte Enginefakten; kein Autoloot, keine Spoiler; Brettkarten erfinden keine Aufträge; Entwürfe senden nie selbst; Gegnerprüfung vor stillen Verwaltungsaktionen. | Jede Anzeige braucht eine Quelle im Spielerwissen. Jede Aktion ist entweder Entwurf, typisierter Zug oder F2-Systemaktion. |
| Kanon §10 | Unerwünscht: Pflicht-„Weiter“, Traglast, NPC-Wegfindung, unnötige LLM-Aufrufe, autonome Handlungen der Spielfigur. | Keine UI-Funktion darf zusätzliche LLM-Aufrufe brauchen oder die Spielfigur selbst handeln lassen. |
| D1 | Ausschließlich Layout A; kein Seitenpanel, keine Breitenumschaltung. | Visionen B und D sowie Stufe 2 der Empfehlung erfordern eine **Neubewertung von D1**. Vision E bleibt innerhalb von D1. |
| D2 | Bronze/Gold auf warmem dunklem Grund. | Alle Mockups nutzen diese Tokens. Vision A (helles Pergament nur im Buchinneren) ist ein Grenzfall zur Prüfung. |
| D3, D5, F6 | Sofort oder Entwurf je nach Handlungsart; Zugkarte nur bei Änderungen; Klartext und Zahlen sichtbar, Würfe aufklappbar. | Sie werden übernommen und an mehreren Stellen weitergedacht (UX-12, UX-13). |
| F2 | Verwaltungsaktionen ohne Narration. | Attribut-Stepper, Ausrüsten und Aufnehmen bleiben Systemaktionen mit Vorschau. |
| F3 | Die Kampfsteuerung bleibt in der letzten Kampfnachricht. | Eine Kampfbühne *innerhalb* der Nachricht passt; eine Bühne *über* dem Chat erfordert eine **Neubewertung von F3**. |
| F4 | Alt-HUDs eingeklappt behalten; Ausblendoption erst nach persönlicher Erfahrung. | Das Statusband (UX-01) wäre die Grundlage für diese spätere Entscheidung. |
| F8, F9 | Dungeonkarte schematisch und nur bekannt; NPC-Karten nur mit Spielerwissen. | Atlas und Personenbuch folgen exakt diesen Regeln. |
| F11 | Desktop und Fenster ab 760 px; keine eigene Smartphone-Optimierung. | Alle Entwürfe sind für 1180–1440 px gezeichnet und brauchen eine schmale Fassung ab 760 px. |
| Masterplan-Leitregeln | Nur, wo handelbar; eingeklappte Einzeiler; ein offenes Panel; höchstens 6–8 Hauptaktionen; nichts doppelt; Öffnen und Lesen ändern nichts; Freitext immer vollständig. | Diese Regeln sind der Maßstab für die situative Modusleiste (UX-20). |

### 2.2 Sechs Wahrheitsregeln für jede neue Oberfläche

Diese Regeln sind aus dem Kanon abgeleitet und als Prüfliste für spätere Entwürfe gedacht; sie sind noch nicht beschlossen.

1. **Quelle oder nichts:** Jede Zahl, jede Markierung und jeder Name stammt aus der Projektion des Enginezustands oder aus einer festen Regel in `rules.json`. Wo nur eine Schätzung möglich ist, steht „Vorschau aus bekannten Werten“ und das Unbekannte ist benannt (etwa „Ziel-Abwehr unbekannt“).
2. **Gezeigt heißt gewusst:** Erscheint etwas sichtbar, muss Alaric es wissen. Für Verborgenes gibt es keine Platzhalter, die Wissen verraten (keine „???“-Slots für ungesehene Gegner).
3. **Lesen ist folgenlos:** Öffnen, Blättern, Überfahren und Suchen ändern nie den Spielzustand.
4. **Drei Sendearten bleiben sichtbar:** sofort (Engine), Entwurf ✎ (Text in die Eingabe) und Systemaktion. Die Oberfläche zeigt immer, welche gilt.
5. **Keine LLM-Abhängigkeit:** Keine Anzeige braucht einen eigenen Modellaufruf. Ausnahme ist das bestehende Hintergrundbild nach D6.
6. **Freitext ist gleichrangig:** Jede Fläche lässt Raum für die eigene Eingabe, und keine Ansicht verdeckt sie.

---

## A. Bewertung der aktuellen Oberfläche

### A.1 Was funktioniert und erhalten bleiben sollte

| Stärke | Beleg | Warum erhalten |
|---|---|---|
| **Wahrheitsdisziplin** | Projektion (`src/ui/projection.js`), Faltung aus dem Ereignislog, keine zweite Zustandsbank | Darauf beruhen alle Ideen dieses Berichts. |
| **Drei Sendewege** | Entwurf ✎, typisierter Zug „Aktion senden“, Systembefehl mit `systemPreview` | Spielerhoheit bleibt erhalten, der Komfort hoch. |
| **Spielerwissen-Filter** | Personenkarten, Ortsanzeige „nur durch Bericht bekannt“ | Diese Grundlage tragen Atlas, Personenbuch und Bestiarium. |
| **Bronze-/Gold-System** | Tokens `--av-*`, Lob in U21 | Wiedererkennbare Identität; jede Vision baut darauf auf. |
| **Zugkarte** „Was hat sich geändert?“ | `turn_changes.js`, F6 | Ein guter Kern für den „Mechanik-Puls“ (UX-12). |
| **Typisierte Reisen** | 36 von 40 Reisen per Knopf; Reise ohne Planner | Sie sparen Zeit und Kosten und verhindern Fehldeutungen. |
| **Dungeonkarte** | F8, „cool“ (U21) | Ein ehrliches Vorbild für den Atlas. |
| **Kampflinie** | `combat_line.js`, Bänder ENGAGED…LONG, Geisterpositionen | Der visuelle Keim der Kampfbühne. |
| **Atmosphäre** | 97 Hintergründe, 15 Musikstücke, 11 Ambience-Spuren, nur lokal | Großer Immersionshebel und gelobt (U25). |
| **Systemaktionen** | F2 (#take/#equip/#rest …) | Schnell und ohne Erzählballast. |

### A.2 Wo Spielspaß, Immersion oder Komfort verloren gehen

Die Bildbelege stammen aus der Sandbox und liegen in `ist/`.

1. **Eine Spalte für alles.** In ST bleibt die Erzählspalte bei 1180 px Fensterbreite rund 590 px breit, die Seitenflächen sind leer. Das HUD-Pane nimmt bis zu 46 % der Höhe ein, dazu kommen Statusleiste, Zugkarte und eingeklappte Alt-HUDs. Bei offenem Reiter bleiben oft nur 150–250 px für den Text (siehe `ist_02`, `ist_04`). **Folge:** Lesen und Handeln verdrängen sich gegenseitig.
2. **Hierarchie fehlt.** Ziele, Aufträge, Personen, Inventar und Angebote erscheinen als gleich gewichtete Textkarten-Raster. Was dringend, neu, gefährlich oder wertvoll ist, erkennt man erst beim Lesen (`ist_02`: 19 Ziele gleich groß, Dungeon und Gasthaus gleichrangig).
3. **Große Momente sind klein.** Rang E, Klassenwahl und Skill-Entwicklung stehen als Karte im Reiter „Charakter“ neben „Lernen und Üben“ (`ist_04`). Meilensteine erscheinen als einfarbige Systemzeilen (`display.js`, z. B. Zeile 162 „POWER RANK E …“, 465 „CLASS EVOLVED …“). Gerade für einen Spieler, der auf „L15/E“ hinspielt, fehlt der Belohnungsmoment.
4. **Der Kampf ist ein Formular.** Die Kampfnachricht ist eine Monospace-Tabelle mit Knopfgruppen (`ist_06`). Die Kampflinie (`ist_07`) zeigt, wie viel verständlicher ein Bild ist, bleibt aber ein Streifen. Treffer, Gefahr und Wendung haben kein visuelles Gewicht; der Spieler wünschte „HP-Dramatik“ wie im Videospiel (U28:13).
5. **Doppelte Statusschichten.** Statusleiste, Charakter- und Weltpanel in alten Nachrichten (F4), Zugkarte und Systemzeilen zeigen teils dieselben Werte an verschiedenen Orten. Das widerspricht der eigenen Leitregel „nichts doppelt“.
6. **Der Chat wird mit Mechanik verschmutzt.** HUD-Handlungen erscheinen als generierte Spielersätze („I head for Weiter nach Adventurers' Guild hall, Alderwatch.“, User30). Lange hatten sie einen deutsch-englischen Sprachmix, behoben in .289/B4. Der Chatverlauf liest sich dadurch weder wie ein Roman noch wie ein Protokoll.
7. **Das Gedächtnis der Welt bleibt unsichtbar.** Chronik, Journal, abwesende Personen, Laufbahn und Bestiarium existieren in den Daten, sind aber nur per `#log`, `#journal`, `#npc` oder `#feats` lesbar (A.3). Die Welt erinnert sich, der Spieler sieht es nicht.
8. **Wartezeit ist tote Zeit.** In den Nutzertests wurden im Schnitt 58 s pro Zug gemessen, höchstens 197 s. Der Spieler wünschte sich im Schnitt unter 1 Minute (U23:9). Die Oberfläche zeigt in dieser Zeit wenig: keine Phase, keine Szene, keinen Nutzwert.
9. **Technik in bester Lage.** Medienmeldungen („keine Datei gefunden · Einstellungen › Mediendateien prüfen“) stehen zweimal mitten im Status (`ist_01`). Solche Meldungen gehören einmalig in die Einstellungen.
10. **Kaum „Juice“.** Gold, XP, Treffer und Entdeckungen kommen ohne Bewegung, Ton oder Übergang. Feedback ist für das Spielgefühl ein bekannter Hebel („Juice it or lose it“); im Kampf und bei Belohnungen fehlt er am deutlichsten.

**Ist-Aufnahmen** (Sandbox, Mock, 1180 px):

| | |
|---|---|
| ![](AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE/ist/ist_01_erzaehlung_hud_zu.jpg) `ist_01` Erzählung mit geschlossenem Hub: Statusleiste, Medienhinweise, Reiterzeile. | ![](AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE/ist/ist_02_wege_und_ziele.jpg) `ist_02` „Wege & Ziele“ offen: flaches Kartenraster, Text auf Restfläche. |
| ![](AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE/ist/ist_04_charakter_angebote.jpg) `ist_04` Charakter-Reiter: Klassenwahl und Skill-Entwicklung als kleine Karten. | ![](AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE/ist/ist_06_kampf_in_nachricht.jpg) `ist_06` Kampf in der Nachricht: Tabelle und Knopfgruppen. |
| ![](AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE/ist/ist_07_kampflinie.jpg) `ist_07` Kampflinie (.279): Bänder und Geisterpositionen. | ![](AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE/ist/ist_05_gildenhalle_auftraege.jpg) `ist_05` Gildenhalle: Aufträge als Textkarten. |

Außerdem liegt `ist_03_anwesende.jpg` bei (Reiter „Anwesende“ mit Personenkarten).

### A.3 Ungenutzte und unterschätzte Enginedaten

| Daten (Engine) | Fundort (`avereth-engine/`) | Heute sichtbar | Ungenutztes Potenzial |
|---|---|---|---|
| Erinnerungen mit `importance` 1–10, Art, Ort und Zeugen | `state.memories`; `src/commands.js:398` (`#log`) | nur `#log`-Text | **Chronik** mit Tagesleiste und Filtern (UX-64, d3) |
| Wendepunkte (Wichtigkeit ≥ 8) | `src/knowledge.js:875` | nein | Hervorgehobene Chronikeinträge, Lebensbilanz (UX-66) |
| Absichten `{goal,status,since,quote,why}`, Fäden `{lead,deadline,sign}` | `src/commands.js:456` (`#journal`), Weltpanel `src/hud.js:212` (3 Zeilen) | Auszug | **Journal** mit Fristuhren (d3). `thread.plan` bleibt dem Erzähler vorbehalten. |
| Ortshierarchie (`parent`), `known: reported/visited`, Berichte `{by,how,where}`, Ortsfolge | `src/v4/domain.js`, `src/v4/travel_options.js:174` | Text „nur durch Bericht bekannt“ | **Atlas** mit „gehört von …“ (UX-40) |
| Ortsverlauf (16 Einträge) | `src/state.js:245` (`scene.history`) | nein | „Zuletzt besucht“ und Rückweg-Knopf |
| Reisedauer-Regeln (`go_min_same_settlement` 15, `go_min_elsewhere` 60) | `content/rules.json` (travel) | nein | Dauer und Ankunftszeit an jedem Ziel (UX-41) |
| Gemeinsame Geschichte, Momente | `src/knowledge.js:843` (`sharedHistory`) | Personenkarte (anwesend) | **Personenbuch** inklusive Abwesender (UX-50) |
| Party „zuletzt gesehen“ | `src/party.js:634` (roh: Orts-ID und „minute N“) | als Rohtext | Lesbar formulieren: „Markt, Tag 9 mittags“ |
| Laufbahn: Taten, Statistiken, Stil, Klassen- und Skillverlauf | `src/v4/feats.js`; `state` `class_history`/`skill_history` | `#feats` | **Laufbahn-Zeitstrahl**, Titel (UX-64) |
| Meilensteine (Rang, Gilde, neue Skills, Klassenentwicklung, Meisterschaft) | `src/display.js:162,181,456,465,542` | Systemzeilen | **Zeremonien** (UX-60/61) |
| Gildenbeförderung (erledigt/benötigt) | `src/v4/guild.js:2292` (`promotion`) | Systemzeile | Fortschrittsanzeige am Brett (UX-65) |
| Dungeon-Räumungen („display only“) | `src/v4/living.js:261` | nie | „Zuletzt geräumt“ auf der Dungeonkarte (UX-47) |
| Gegenstand: Rang, Qualität, Herkunft (`source.how: loot`), `fresh_until` | `src/ui/model/panes.js:127` | Name und Menge | Inventarraster mit Badge und Herkunft (UX-70) |
| Gegnerwirkungen, Encounter-Log (20) | `src/commands.js` (`#combat`) | `#combat` | Wirkungs-Icons und Kampfprotokoll (UX-33/36) |
| Ortscharakter, Lore-Einträge, Fraktionen | `src/context.js` (Erzählerkontext) | nein | Öffentliches Wissen im Buch „Wissen“, nur gefilterte Teile |
| Anker am Ort mit Spielerfilter | `src/v4/anchors.js:180` (`anchorsHere(…,{audience:'player'})`) | kein Abnehmer | „Bemerkenswert hier“ in der Szene |
| Attributpunkte | `#assign` | Hinweistext | Stepper mit Vorschau (UX-62) |

**Nie zeigen** (Kanon/F9): Haltungs- und Zuneigungswerte, eigene Anliegen und Pläne von NPCs, ihre `salience`, geheime Fakten, Erzählerpläne in Fäden, verborgene Gefahren auf Wegen (D10).

### A.4 Spielerprofil und was daraus folgt

| Beobachtung | Folgerung für die Oberfläche |
|---|---|
| 60 % HUD-Züge (81/134); User30: 74 HUD, 45 Freitext, 13 `#` | Handlungen brauchen einen festen Platz, eine Tastatur-Bedienung und klare Hierarchie. Die Modusleiste und eine Schnellleiste (UX-20/24) haben Vorrang. |
| Kurzer englischer Freitext mit Sternchen; selbst getippte `#`-Befehle | Präfix-Chips (UX-21), Befehlspalette (UX-25) und Autovervollständigung für Ziele (UX-26) |
| Liest nicht jede Narration vollständig (U28b:5) | Mechanik-Puls (UX-12) und Stichwort-Hervorhebung neuer Dinge (UX-17); die Erzählung wird dadurch freiwillig und kein Pflichtlesen. |
| Reise- und Ortsfehler beendeten 8 von 19 Tests | Atlas, Reiseplan und Zielvervollständigung. Das zeigt den eigentlichen Wert der Karte: weniger Abbrüche. |
| Ritual Gilde → Brett → Dungeon | Gildenbrett (UX-73), angeheftetes Ziel, Reisedauer, Dungeonkarte mit Räumungen |
| Wünsche: Karte mit großen Orten und Unterorten (U24:5, U28b:8), HP-Dramatik (U28:13), dunkler durchscheinender Chat (UI-28), Ambient-Mix (U23:2), Wartezeit unter 1 min (U23:9), mehrere Angebote zusammen, gleiche Beute stapeln, „HUD overhaul … Claude als UI-Designer“ (U29b:5) | Jeder Wunsch hat in C mindestens eine Idee. Die Wartezeit lässt sich mechanisch nicht verkürzen, gefühlt aber deutlich (UX-90/91). |

---

## B. Fünf Gesamtvisionen

Jede Vision ist ein in sich stimmiges Gesamtbild, keine Sammlung. Die Visionen schließen sich teilweise aus; in D steht, wie sie sich kombinieren lassen. Die nummerierten Marken in den Bildern sind jeweils unter dem Bild erklärt.

### B.1 Vision A · „Chronik“ – das Spiel als lebendes Buch

![Vision A](AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE/bilder/v1_chronik_buch.jpg)
*Mockup: `mockups/v1_chronik_buch.html`*

**Leitbild.** Avereth *ist* eine erzählte Welt; also wird die Oberfläche ein illuminiertes Buch, das während des Spielens entsteht. Linke Seite: Erzählung im Buchsatz mit Initiale. Rechte Seite: die Szene als Vignette, Anwesende, Handlungsvorschläge als nummerierte Buchoptionen und die eigene „Feder“ (Freitext). Mechanik steht als **Randnotiz** neben dem Absatz, der sie ausgelöst hat. Menüs sind **Lesezeichenbänder**: Chronik, Personen, Orte, Aufträge, Bestiarium, Alaric. Ein Rang erscheint als Wachssiegel auf der Seite.

**Gefühl:** ruhig, literarisch, hochwertig – Pentiment trifft Sorcery!/80 Days. **Bedienung:** Blättern ← →, Lesezeichen 1–6, Optionen I–IV per Taste, Stichwort-Tooltip mit Personenkarte. **Visuelle Hierarchie:** Text zuerst, Mechanik am Rand, Status als schmale Fußleiste.

**Marken:**
1. Die HUD-Handlung wird zum Zwischentitel im Buchsatz statt zu einem künstlichen Spielersatz.
2. Engine-Ergebnisse stehen als Randnotiz neben dem auslösenden Absatz: Zeit, bindendes Angebot, neu bekannter Ort.
3. Stichwort-Tooltip mit Personenkarte, nur Spielerwissen.
4. Lesezeichen-Bänder ersetzen die Reiterzeile.
5. Vorschläge als Buchoptionen; jede trägt „sofort · Engine“, „Entwurf ✎“ oder „Lesezeichen“.
6. Angeheftetes: Auftrag und Faden mit Fristuhr.

**Mehrwert:** Höchste Immersion; die Erzählung bekommt endlich Platz und Würde; Chronik und Lesezeichen machen das Gedächtnis der Welt greifbar.
**Risiken:** Für einen mechanikorientierten Spieler kann die Buchmetapher zu langsam wirken. Helle Seiten brauchen eine Kontrastprüfung bei langen Sitzungen, und die Grenze zu **D2** (warmer *dunkler* Grund) ist berührt. Doppelseiten brauchen Breite; unter 1100 px muss das Buch einseitig werden.
**Kompatibilität:** Die Wahrheitsregeln sind voll erfüllt. Eine dunkle Pergament-Variante wäre D2-konform. In ST ist die Vision nur als Vollbild-Overlay möglich, also mit Bezug zu **D1**.
**Abhängigkeit:** jetzt möglich (Daten vorhanden); Overlay-Technik nötig; im eigenen Client am natürlichsten.

### B.2 Vision B · „Abenteurer-Rahmen“ – klassischer CRPG-Rahmen

![Vision B](AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE/bilder/v2_abenteurer_rahmen.jpg)
*Mockup: `mockups/v2_abenteurer_rahmen.html`*

**Leitbild.** Avereth sieht aus wie ein Rollenspiel: Links steht die Charakterspalte (Porträt, Ressourcen, Party, angehefteter Auftrag, Wirkungen), in der Mitte die Erzählung, rechts die Szenenspalte (Anwesende mit Aktionen, „Am Boden“, nahe Wege). Darunter liegen Eingabe und eine Schnellleiste. Oben sitzt ein fester Rahmen mit Ortspfad, Sonnenbogen der Tageszeit, Gold und Büchern per Taste.

**Gefühl:** vertraut (Baldur's Gate, Pillars, Divinity), kompetent, „alles im Griff“. **Bedienung:** Maus und Tastatur, Bücher per Taste (M/J/C/I/P), Hotbar 1–8. **Visuelle Hierarchie:** Ressourcen links und Szene rechts sind ständig sichtbar, die Erzählung bleibt in der Mitte auf ruhiger Breite.

**Marken:**
1. Fester Rahmen mit Ortspfad, Tageszeit, Gold und Büchern.
2. Charakterspalte mit Hinweis-Chips („Klassenentwicklung wählbar“, „5 freie Punkte“).
3. HUD-Handlung als Handlungsmarke.
4. Zugergebnis als „Hauptbuchzeile“ mit anschließender Entscheidung (Annehmen…/Gegenangebot ✎).
5. Szenenspalte: Personen mit ihren Handlungen, Bodenobjekte, nahe Wege mit Wissensstand.
6. Situative Schnellleiste (Handel, Rast, Wege) plus Skill-Slots, außerhalb des Kampfes gedimmt, sowie Verbrauchsgüter.

**Mehrwert:** Nutzt breite Bildschirme, macht Handeln mühelos und bedient das Spielerprofil am direktesten.
**Risiken:** Drei Spalten wirken leicht wie ein Dashboard, und die Erzählung kann zur Nebensache werden. Unter 1100 px braucht es klappbare Spalten.
**Kompatibilität:** widerspricht **D1** (Seitenpanel, Breite). Die Scope-Regel „ein offenes Panel“ wäre neu zu fassen.
**Abhängigkeit:** jetzt möglich als Vollbild-Overlay in ST (Mundi-Muster, siehe F.3); natürlicher Kandidat für den eigenen Client.

### B.3 Vision C · „Bühne“ – die Szene als Tableau

![Vision C](AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE/bilder/v3_buehne_kampf.jpg)
*Mockup: `mockups/v3_buehne_kampf.html` (Kampf; außerhalb des Kampfes zeigt dieselbe Bühne Hintergrund und Anwesende als stehende Figuren)*

**Leitbild.** Die obere Bildschirmhälfte ist eine **Bühne**: Ortshintergrund, Figuren als Platzhalter für spätere Sprites, Namensplaketten mit Ressourcen. Im Kampf stehen die Figuren auf einem perspektivischen Boden aus **Distanzbändern** (ENGAGED, SHORT, MEDIUM, LONG). Die Reichweite des gewählten Skills leuchtet auf dem Boden, eine Initiativ-Leiste läuft oben, Schadenszahlen schweben. Darunter folgen Erzählung, Skillkarten mit ehrlicher Vorschau und die Bewegungsaktionen.

**Gefühl:** filmisch und taktisch (Darkest Dungeon, Into the Breach, Visual Novel). **Bedienung:** Ziel anklicken, Skillkarte wählen, Vorschau prüfen, „Aktion senden“; Freitext ist jederzeit möglich. **Visuelle Hierarchie:** Gefahr und Lage zuerst, Erzählung als Kommentar zur Lage.

**Marken:**
1. Initiative.
2. Boden mit Bändern; Reichweite des gewählten Skills hervorgehoben.
3. Ziel mit schwebender Schadenszahl.
4. Geist der vorherigen Position (aus der Kampflinie bekannt).
5. Box „Letzte Runde (Engine)“ mit gebuchten Ergebnissen.
6. Skillkarten mit Reichweite, Kosten und Meisterschaft.
7. Vorschau nur aus bekannten Werten („Wirkung erst nach Engine-Buchung · Ziel-Abwehr unbekannt“).

**Mehrwert:** Löst „Kampf als Formular“ und „HP-Dramatik“ zugleich. Ist die Brücke zur 2D-Darstellung aus dem Endgoal.
**Risiken:** Die Bänder sind eindimensional. Seiten, Flanken und Deckung zwischen Gegnern sind heute nicht modelliert und dürfen nicht erfunden werden. Die Bühne zeigt nur, was die Engine führt. Sprites brauchen einen eigenen Bildsatz.
**Kompatibilität:** Als **vergrößerte Kampfnachricht** bleibt sie F3-konform. Als feste Bühne über dem Chat erfordert sie eine **Neubewertung von F3**.
**Abhängigkeit:** Mit den heutigen Bändern jetzt möglich. **P03 (relative Kampfdistanz)** würde sie deutlich reicher machen (Paarabstände, Fluchtwege). Sprites sind eine Asset-Frage.

### B.4 Vision D · „Kartentisch“ – die Welt als Heimat

![Vision D](AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE/bilder/v4_kartentisch_atlas.jpg)
*Mockup: `mockups/v4_kartentisch_atlas.html`*

**Leitbild.** Der Hauptbildschirm ist eine **schematische Karte** des aktuellen Reiches. Städte erscheinen als Knoten mit Unterorten, besuchte Wege fest, gehörte gestrichelt mit Quelle („gehört von Ossen“), Gerüchte unverortet am Rand. Rechts liegt angedockt die Erzählspalte mit Status, Tageszeitring, Szene („Hier“) und Zielen in Reichweite samt Dauer. Ein Klick auf einen Ort erzeugt einen **Reiseplan**: Route, Etappen, Ankunftszeit aus Engine-Regeln, Auftrag dort, „Wegereignis möglich“ ohne Spoiler, sowie die Knöpfe „Aufbrechen“ und „✎ Als Entwurf“.

**Gefühl:** Entdecker, Expeditionsleitung (80 Days, Sunless Sea, Slay-the-Spire-Karte). **Bedienung:** Karte ist Eingabe; Klick = Plan, Doppelklick = Aufbrechen; Zoomstufen Welt › Region › Stadtansicht. **Visuelle Hierarchie:** Wo bin ich, was kenne ich, wohin will ich?

**Marken:**
1. Reiche als Reiter; nur gehörte Reiche gestrichelt.
2. Stadt als Knoten mit Unterorten (Wunsch U24:5).
3. Gehörter Ort mit Quelle.
4. Reiseplan mit Engine-Reisedauer, Ankunft, Auftrag und „Entwurf/Aufbrechen“.
5. Angedockte Erzählung, Szene und Ziele in Reichweite.
6. Tageszeitring mit Dämmerungsabstand.

**Mehrwert:** Wirkt direkt gegen die häufigste Abbruchursache (Orts- und Reisefehler). Macht organisches Ortswissen sichtbar und Erkundung zum Spielziel.
**Risiken:** Ohne Koordinaten muss die Lage **berechnetes Layout** sein: Baum, Nachbarschaft und Etappenzahl. Das Layout darf nicht wie echte Geografie wirken, daher steht auf der Karte immer „Schematisch“. Die Erzählung ist hier bewusst Nebenfläche; für narrative Szenen braucht es einen Wechsel zur Bühne.
**Kompatibilität:** Seitenpanel und Breite berühren **D1**. Die Datenregeln (organisches Ortswissen, keine Mikrogeografie, keine erfundene Geometrie wie F8) sind erfüllt, wenn das Layout nur topologisch ist.
**Abhängigkeit:** jetzt möglich (Daten vorhanden). Regionen statt Jagdspuren (U30-ABS:42) bräuchten Weltdaten.

### B.5 Vision E · „Layout A+“ – situative Oberfläche innerhalb der heutigen Entscheidungen

![Vision E](AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE/bilder/v5_layout_a_plus.jpg)
*Mockup: `mockups/v5_layout_a_plus.html`*

**Leitbild.** Dieselbe ST-Spalte wie heute, aber diszipliniert:
- ein **Statusband** oben (eine Zeile, sticky), das die verstreuten Statusschichten ersetzt;
- ein **halbtransparenter dunkler Chat** mit sichtbarem Hintergrund an den Rändern (UI-28);
- **Handlungsmarken** statt Spielersätzen und eine **Ergebniszeile** unter der Erzählung;
- eine **situative Modusleiste** direkt über der ST-Eingabe, die je nach Enginezustand ihren Inhalt wechselt: Stadt, Reise, Handel, Kampf-Hinweis, Dungeon, Rast, Gespräch.
Größere Inhalte öffnen als **Bücher** im ST-Popup (`large`), nicht in der Spalte. Damit bleibt der Erzähltext stets in voller Höhe.

**Gefühl:** wie heute, nur aufgeräumt; „das Spiel weiß, was ich gerade tun kann“. **Bedienung:** Modusleiste mit höchstens 6 Aktionen; Bücher per Knopf oder Taste. **Visuelle Hierarchie:** Erzählung, dann Ergebnis, dann Handlungsmöglichkeiten.

**Marken:**
1. Statusband.
2. Halbtransparente Spalte mit sichtbarem Hintergrund.
3. Handlungsmarke und Ergebniszeile.
4. Modusleiste mit Bücher-Knöpfen.
5. Rechts der Katalog, wie die Leiste in allen Modi aussieht. Im Kampf verweist sie nur auf die Kampfnachricht (F3).

**Mehrwert:** Der größte Gewinn je Aufwand; Erzählraum und Hierarchie entstehen ohne Grundsatzentscheidung. Die Vision bereitet jede größere Vision vor, weil Modusleiste, Bücher und Statusband in A–D wiederkehren.
**Risiken:** Die Schmalheit der Spalte bleibt. Die Vision bringt wenig Spektakel; die großen Momente brauchen zusätzlich Zeremonien (UX-60).
**Kompatibilität:** passt zu D1–D6 und F2–F9. F4 (Alt-HUDs) bekommt mit dem Statusband eine Grundlage für die spätere Ausblendentscheidung.
**Abhängigkeit:** jetzt möglich.

### B.6 Vergleich der Visionen

| | A Chronik | B Rahmen | C Bühne | D Kartentisch | E Layout A+ |
|---|---|---|---|---|---|
| **Spielspaß** | ●●○ | ●●● | ●●● | ●●● | ●●○ |
| **Immersion** | ●●● | ●●○ | ●●● | ●●○ | ●●○ |
| **Komfort / Übersicht** | ●●○ | ●●● | ●●○ | ●●● | ●●● |
| **Visueller Mehrwert** | ●●● | ●●○ | ●●● | ●●● | ●○○ |
| **Passt zum Spielerprofil** | ●○○ | ●●● | ●●○ | ●●● | ●●○ |
| **Konflikte mit Entscheidungen** | D1, D2-Grenzfall | D1 | F3 (außerhalb Nachricht) | D1 | keine |
| **Abhängigkeit** | Overlay | Overlay | Sprites; P03 hilfreich | Overlay | keine |
| **Grobaufwand** | L | L | L–XL | L | M |

---

## C. Sammlung einzelner Ideen

**Bewertung:** S = Spielspaß, I = Immersion, K = Komfort, V = visueller Mehrwert. Jeweils 1 bis 3 Punkte als Einschätzung, nicht gemessen.

**Architektur:**
- ✓ passt direkt.
- R = passt mit der genannten Regel.
- E = berührt eine bestehende Entscheidung und braucht eine Nutzerentscheidung.

**Abhängigkeit:**
- jetzt = mit heutigen Daten.
- P03 = profitiert deutlich von der relativen Kampfdistanz.
- Asset = braucht einen vorbereiteten Bild- oder Tonsatz.
- Mech = braucht neue Engine-Daten (eigener Auftrag).
- Client = sinnvoll erst mit eigenem Client.

**Aufwand:** S, M, L oder XL (grob; kein Hauptkriterium).

### C.1 Rahmen, Status und Orientierung

| ID | Idee | Kern | S | I | K | V | Arch. | Abh. | Aufw. | Bezug |
|---|---|---|---|---|---|---|---|---|---|---|
| UX-01 | **Statusband** | Eine Zeile oben, die stehen bleibt: Porträt, HP/MP/STA/XP, Ortspfad, Tageszeit, Gold, Hinweis-Glocke. Ersetzt Statusleiste und die Statusanteile der Alt-HUDs. | 1 | 1 | 3 | 2 | ✓ (F4 beachten) | jetzt | M | UI-01, UI-04, F4 |
| UX-02 | **Ortspfad** | Reich › Stadt › Ort · Detail. Jede Stufe ist klickbar und öffnet den Atlas auf dieser Ebene. | 1 | 2 | 3 | 1 | ✓ | jetzt | S | UI-I1 |
| UX-03 | **Sonnenbogen / Tageszeitring** | Tageszeit als Bogen; Abstand bis zur Dämmerung; Satt-Status | 1 | 3 | 2 | 3 | ✓ | jetzt | S | Roadwarden |
| UX-04 | **Geisterbalken und HP-Dramatik** | Verlust oder Gewinn seit dem letzten Zug als heller Geist. Unter 25 % HP pulsiert der Bildschirmrand einmal rot, ein Herzschlag-Ambience setzt ein und die HP-Leiste wächst. Reduced-motion wird beachtet. | 2 | 2 | 2 | 3 | ✓ | jetzt | S–M | U28:13 |
| UX-05 | **Hinweis-Glocke** | Alles, was „auf dich wartet“, an einer Stelle: freie Punkte, Klassenwahl, offenes Angebot, Auftrag bereit. Klick führt zum Ort der Entscheidung. | 1 | 1 | 3 | 1 | ✓ | jetzt | S | UI-26 |
| UX-06 | **Technikmeldungen aus der Hauptfläche** | Medienfehler einmalig in die Einstellungen, nicht in den Status | 0 | 1 | 2 | 2 | ✓ | jetzt | S | UI-I7 |
| UX-07 | **Globale Tasten** | C/I/J/M/P für Bücher, 1–8 Schnellleiste, Esc schließt, Enter sendet. Nur aktiv, wenn die Texteingabe keinen Fokus hat. | 1 | 0 | 3 | 0 | ✓ | jetzt | S–M | Datenlücke „keine Hotkeys“ |

### C.2 Erzählung und Text

| ID | Idee | Kern | S | I | K | V | Arch. | Abh. | Aufw. | Bezug |
|---|---|---|---|---|---|---|---|---|---|---|
| UX-10 | **Handlungsmarke statt Spielersatz** | Eine HUD-Handlung erscheint im Chat als kompakte Marke („⟶ Alaric bietet … · über HUD“). Der Satz für den Prompt bleibt unverändert in `mes`, nur die Anzeige ändert sich (`extra.display_text`). | 1 | 2 | 2 | 2 | R: Prompt und Ereignis unverändert | jetzt | S–M | UI-07, UI-29, B4 |
| UX-11 | **Stichwort-Links** | Bekannte Personen, Orte und Dinge in der Erzählung bekommen eine farbcodierte Unterstreichung. Überfahren zeigt eine Karte, Klick öffnet das Buch. Umsetzbar über den ST-`MessageFormatter`-Hook (1.19). | 2 | 3 | 3 | 2 | R: nur Spielerwissen und Namensregeln; nur exakte Treffer | jetzt | M | UI-I3, Sunless Skies, CK3 |
| UX-12 | **Mechanik-Puls (Ergebnis zuerst)** | Sobald die Engine gebucht hat, erscheint ein Streifen mit Treffern, Kosten, Zeit, neuem Wissen und Bewegung; die Erzählung folgt. Einstellbar: „sofort“, „nach der Erzählung“ oder „nur im Kampf“. Was die Erzählung enthüllen soll (Wahrnehmung, Fallen), bleibt verdeckt. | 2 | 1 | 3 | 2 | R: nur Gebuchtes; Spoilerschutz | jetzt | M | UI-03, F6, Hidden Door |
| UX-13 | **Hauptbuchzeile** | Die Zugkarte wird zur Ergebniszeile direkt unter der Erzählung, mit Details zum Aufklappen und der passenden Folgeentscheidung (Annehmen…, Gegenangebot ✎). | 1 | 1 | 3 | 2 | ✓ (D5/F6) | jetzt | M | UI-03 |
| UX-14 | **Lesetypografie** | Prosa-Schrift, 60–75 Zeichen je Zeile, Absatzabstand, Rede farbig, Initiale am Kapitelanfang | 1 | 2 | 2 | 2 | ✓ | jetzt | S | UI-28 |
| UX-15 | **Kapitel** | Tageswechsel oder großer Ortswechsel wird zur Kapitelzeile („Tag 9 · Alderwatch“). Ältere Züge lassen sich je Kapitel einklappen. | 1 | 3 | 2 | 2 | ✓ | jetzt | M | Chronik |
| UX-16 | **Dunkler, durchscheinender Chat** | Hintergrund an den Rändern sichtbar, Text auf dunklem Glas | 1 | 3 | 1 | 3 | ✓ | jetzt | S | **UI-28 (gewünscht)** |
| UX-17 | **Neu-Glanz** | Ein in diesem Zug neu bekannter Name oder Ort leuchtet einmal kurz auf, dann wird er zum Stichwort | 1 | 2 | 2 | 2 | ✓ | jetzt | S | Doom's Suite „Glint Words“ |
| UX-18 | **Sprechermarken** | Porträtchip am Rand bei wörtlicher Rede | 1 | 2 | 1 | 2 | R: nur, wenn die Engine den Sprecher belegt; sonst nicht | Mech | M | – |

### C.3 Handeln und Eingabe

| ID | Idee | Kern | S | I | K | V | Arch. | Abh. | Aufw. | Bezug |
|---|---|---|---|---|---|---|---|---|---|---|
| UX-20 | **Situative Modusleiste** | Leiste über der Eingabe; der Modus folgt dem Enginezustand (Stadt, Reise, Handel, Kampf-Hinweis, Dungeon, Rast, Gespräch); höchstens 6 Aktionen, Rest unter „Mehr“ | 2 | 1 | 3 | 2 | ✓ (Leitregeln) | jetzt | M | UI-07, UI-08 |
| UX-21 | **Präfix-Chips „Frei / Sagen / Tun“** | Formen nur den eigenen Text (Anführungszeichen, Sternchen); die Deutung bleibt beim Planner | 1 | 1 | 2 | 1 | R: keine neue Mechanik | jetzt | S | AI Dungeon |
| UX-22 | **Buchoptionen** | Drei bis vier Handlungsvorschläge als nummerierte Optionen (I–IV, Tasten 1–4) mit sichtbarer Sendeart | 2 | 2 | 3 | 1 | ✓ (D3) | jetzt | S–M | Sorcery!, 80 Days |
| UX-23 | **Kontextmenü auf Stichworten** | Rechtsklick auf Person, Ort oder Ding: Ansprechen ✎, Untersuchen ✎, Geben…, Angreifen ✎, Hingehen | 2 | 1 | 3 | 1 | R: Entwürfe außer F2 | jetzt | M | UI-24, UI-25 |
| UX-24 | **Schnellleiste 1–8** | Situative Felder, Verbrauchsgüter und Skills (außerhalb des Kampfes gedimmt); vom Spieler belegbar | 2 | 1 | 3 | 2 | R: nie automatische Nutzung | jetzt | M | GPT-Idee B |
| UX-25 | **Befehlspalette (Strg + K)** | Unscharfe Suche über alle Aktionen, Ziele und Gegenstände; liefert Entwurf, Zug oder Systembefehl mit Vorschau | 1 | 0 | 3 | 1 | ✓ | jetzt | M | Profil: tippt `#` |
| UX-26 | **Ziel-Vervollständigung** | Im Freitext schlägt `@` bekannte Orte und Personen vor; reduziert Ortsfehler | 1 | 0 | 3 | 0 | R: nur bekannte IDs; Auflösung bleibt bei Planner/`#go` | jetzt | M | D4, UI-25 |
| UX-27 | **Vorschlagskarte** | Gestaltete Karte „So übernehmen / Bearbeiten / Verwerfen“ | 1 | 1 | 3 | 1 | ✓ | jetzt | S | **UI-09** |

### C.4 Kampf

| ID | Idee | Kern | S | I | K | V | Arch. | Abh. | Aufw. | Bezug |
|---|---|---|---|---|---|---|---|---|---|---|
| UX-30 | **Kampfbühne auf Distanzbändern** | Figuren auf Bandboden, Reichweite des gewählten Skills, Geisterpositionen, Initiativ-Leiste | 3 | 3 | 2 | 3 | ✓ in der Nachricht / **E (F3)** darüber | jetzt; **P03** reicher | L | UI-01, UI-24 |
| UX-31 | **Skillkarten mit ehrlicher Vorschau** | Reichweite ✓/✗, Kosten, Rest-MP, P-Stufe; „Wirkung erst nach Buchung“ | 2 | 1 | 3 | 2 | ✓ | jetzt | M | UI-01 |
| UX-32 | **Angekündigte Gegnerabsichten** | Symbol über dem Gegner, *wenn* die Engine eine wahrnehmbare Absicht bucht (Ausholen, Zaubern) | 3 | 2 | 3 | 2 | R: nur wahrnehmbar und gebucht | Mech | M | Slay the Spire |
| UX-33 | **Kampfprotokoll** | Runden und gebuchte Ereignisse, Würfe zum Aufklappen | 1 | 1 | 2 | 1 | ✓ (F6) | jetzt | S–M | `#combat` |
| UX-34 | **Treffer-Juice** | Schwebende Zahlen, Trefferblitz, leichtes Rütteln; respektiert Reduced-Motion | 3 | 2 | 1 | 3 | ✓ | jetzt | S–M | Juice it or lose it |
| UX-35 | **„Was weiß Alaric?“** | Taktikhinweis ohne LLM: bekannte Gegnerfakten aus dem Bestiarium; „S² außer Reichweite“; „Ossen hält S¹ fest“ | 2 | 1 | 3 | 1 | ✓ | jetzt | S | U22:4 |
| UX-36 | **Wirkungs-Icons** | Gegner- und eigene Wirkungen als Symbole an der Figur | 1 | 1 | 2 | 2 | ✓ | jetzt | S | Datenlücke |
| UX-37 | **Kampfabschluss-Karte** | Ergebnis, XP, Zeit und Verletzungen; „Am Boden ansehen“ statt Autoloot | 3 | 2 | 2 | 2 | R: kein Autoloot | jetzt | M | UI-03 |

### C.5 Welt, Karte und Reise

| ID | Idee | Kern | S | I | K | V | Arch. | Abh. | Aufw. | Bezug |
|---|---|---|---|---|---|---|---|---|---|---|
| UX-40 | **Atlas (topologisch)** | Reich › Stadt › Ort; besucht, gehört (mit Quelle) und Gerücht unterschieden; berechnetes Layout mit Stempel „Schematisch“ | 3 | 3 | 3 | 3 | R: keine erfundene Geometrie | jetzt | M–L | **UI-I1**, U24:5, U28b:8 |
| UX-41 | **Reisedauer und Ankunft** | An jedem Ziel Dauer aus `rules.json` und Ankunftszeit; Warnung „Ankunft nach Einbruch der Dunkelheit“ | 1 | 1 | 3 | 1 | ✓ | jetzt | S | Datenlücke |
| UX-42 | **Reiseplan** | Route, Etappen, Auftrag dort, „Wegereignis möglich“ (allgemein), Aufbrechen oder Entwurf | 2 | 2 | 3 | 2 | R: D10, keine verborgenen Gefahren | jetzt | M | UI-08 |
| UX-43 | **Stadtansicht** | Stadtteile als Knoten um den Ortskern; Unterorte per Klick | 2 | 2 | 3 | 3 | R | jetzt | M | U24:5 |
| UX-44 | **Regionen statt Jagdspuren** | Jagdgründe als benannte Regionen gruppiert | 2 | 2 | 2 | 2 | R | Mech | M | U30-ABS:42 |
| UX-45 | **Entdeckungsmoment** | Ein neuer Ort erscheint auf der Karte mit kurzer Tinten-Animation und Stempel „entdeckt“ | 3 | 3 | 1 | 3 | ✓ | jetzt | S–M | BotW-Karte |
| UX-46 | **Szenen-Vignette** | Hintergrundbild als gerahmte Vignette mit Ort, Wetter und Tageszeit; in Layout A+ über der Erzählung | 1 | 3 | 1 | 3 | ✓ (D6) | jetzt | S | UI-19 |
| UX-47 | **Dungeonkarte mit Räumungen** | „Zuletzt geräumt Tag 6“ an Abschnitten und Ebenen | 1 | 2 | 2 | 1 | ✓ (F8) | jetzt | S | `living.js` |

### C.6 Personen

| ID | Idee | Kern | S | I | K | V | Arch. | Abh. | Aufw. | Bezug |
|---|---|---|---|---|---|---|---|---|---|---|
| UX-50 | **Personenbuch** | Verzeichnis aller Bekannten, auch Abwesender: zuletzt gesehen (lesbar), gemeinsame Momente, Wendepunkte, „Name unbekannt“ | 2 | 3 | 3 | 2 | R: F9, nie Haltungswerte | jetzt | M | **UI-I3** |
| UX-51 | **Porträtsystem** | Generische Porträtsätze je Rolle und Volk, fest per NPC-ID zugeordnet; Initialen als Rückfall | 2 | 3 | 1 | 3 | R: rein visuell, keine neuen Fakten | Asset | M–L | ST Expressions |
| UX-52 | **Porträtreihe „Anwesend“** | Anwesende als Porträtreihe zwischen Chat und Eingabe; Klick öffnet Karte und Aktionen | 2 | 2 | 2 | 3 | ✓ | jetzt | M | Doom's Suite |
| UX-53 | **„Gemeinsam erlebt“** | `sharedHistory` als Liste auf jeder Personenkarte | 1 | 3 | 1 | 1 | ✓ | jetzt | S | Persona, Pillars |

### C.7 Progression und große Momente

| ID | Idee | Kern | S | I | K | V | Arch. | Abh. | Aufw. | Bezug |
|---|---|---|---|---|---|---|---|---|---|---|
| UX-60 | **Aufstieg als Zeremonie** | Rang, Klassenwahl und Skill-Entwicklung als eigener Bildschirm mit Vorher/Nachher, Bilanz sowie „Später entscheiden“ | 3 | 3 | 2 | 3 | R: Engine bucht; Vorschau aus Formeln | jetzt | M | UI-03, UI-26 |
| UX-61 | **Level-up-Moment** | Goldener Lauf über die XP-Leiste, Chip „+5 Punkte“, Stepper öffnet sich | 3 | 2 | 2 | 3 | ✓ | jetzt | S | – |
| UX-62 | **Attribut-Stepper** | ± je Attribut mit Vorschau abgeleiteter Werte; der entstehende Befehl (`#assign int 3 wil 2`) ist sichtbar | 2 | 1 | 3 | 2 | ✓ (F2) | jetzt | S–M | Datenlücke |
| UX-63 | **Meisterschaft P1–P5** | Fortschritt je Skill; „noch N Einsätze“, falls die Engine eine Schwelle führt | 2 | 1 | 2 | 2 | R: nur belegte Schwellen | jetzt | S | – |
| UX-64 | **Laufbahn-Zeitstrahl** | Taten, Klassen- und Skillverlauf, Titel aus `feats` | 2 | 3 | 1 | 2 | ✓ | jetzt | M | `feats.js` |
| UX-65 | **Gildenfortschritt** | „Beförderung 3/5“ am Brett und im Charakterbuch | 2 | 1 | 3 | 1 | ✓ | jetzt | S | `guild.js` |
| UX-66 | **Lebensbilanz** | Zahlen der abgeschlossenen Rangstufe bei jedem Rangaufstieg | 2 | 3 | 1 | 2 | ✓ | jetzt | S | Darkest Dungeon |

### C.8 Inventar, Handel und Gilde

| ID | Idee | Kern | S | I | K | V | Arch. | Abh. | Aufw. | Bezug |
|---|---|---|---|---|---|---|---|---|---|---|
| UX-70 | **Inventarraster** | Gleiche Dinge gestapelt, Rang-Badge, Herkunft und Frische, Filter und Suche | 2 | 1 | 3 | 3 | ✓ | jetzt | M | **UI-I5, UI-I8**, Stapelwunsch |
| UX-71 | **Ausrüstungsvergleich** | Beim Überfahren grüne und rote Differenzen gegen das Angelegte | 1 | 0 | 3 | 1 | ✓ | jetzt | M | UI-I5 |
| UX-72 | **Handelsfenster** | Trennt bindend und nicht bindend, mit Waage, Verlauf und Sammelangebot als Entwurf | 2 | 2 | 3 | 2 | R: Preise nur aus Erzählung und Engine | jetzt | M | HANDEL, Wunsch „mehrere Angebote“ |
| UX-73 | **Gildenbrett als Pinnwand** | Zettel mit Rangsiegeln; Aufträge über dem eigenen Rang gedimmt statt versteckt; Annehmen oder Nachfragen ✎ | 2 | 3 | 2 | 3 | R: Brett erfindet keine Aufträge (§9) | jetzt | M | QUEST |
| UX-74 | **„Am Boden“-Liste** | Nach dem Kampf Einzel- und Alles-Aufnehmen (F2 `#take`) | 1 | 1 | 3 | 1 | ✓ | jetzt | S | Kein Autoloot |

### C.9 Atmosphäre und Spielgefühl

| ID | Idee | Kern | S | I | K | V | Arch. | Abh. | Aufw. | Bezug |
|---|---|---|---|---|---|---|---|---|---|---|
| UX-80 | **Ambient-Mixer** | Eigene Regler für Musik, Ambience und Effekte; Stummtaste | 1 | 2 | 2 | 1 | ✓ | jetzt | S | U23:2, UI-I7 |
| UX-81 | **Wetter- und Tageszeit-Overlays** | Regenpartikel, Abendtönung und Nachtvignette über dem Hintergrund | 1 | 3 | 0 | 3 | ✓ | jetzt | M | Doom's Suite |
| UX-82 | **UI-Klänge** | Blättern, Münzen, Siegel; zurückhaltend und abschaltbar | 2 | 2 | 1 | 1 | ✓ | Asset | S | Juice |
| UX-83 | **Belebte Hintergründe** | Animierte WebP für Schlüsselorte (Fackeln, Regen) | 1 | 3 | 0 | 3 | ✓ | Asset | M | ST-Hintergründe |
| UX-84 | **Gefahrenmusik-Übergang** | Überblendung bei Kampfbeginn und -ende | 2 | 3 | 0 | 1 | ✓ | jetzt | S | IMM .283 |

### C.10 Zeit und Warten

| ID | Idee | Kern | S | I | K | V | Arch. | Abh. | Aufw. | Bezug |
|---|---|---|---|---|---|---|---|---|---|---|
| UX-90 | **Ehrliche Phasenanzeige** | Engine ✓ · Erzählung ◐ · Welt nachtragen ○, mit vergangener Zeit | 1 | 1 | 3 | 1 | ✓ | jetzt | S | UI-02 |
| UX-91 | **Wartekarten** | Während der Erzählung: Spielerwissen aus Bestiarium, Journal oder Personen, das zum Ort passt (ohne LLM) | 2 | 2 | 2 | 1 | ✓ | jetzt | S–M | Ladebildschirm-Tipps |
| UX-92 | **Szene lebt beim Warten** | Ambience wird lauter, leichte Parallaxe; der Text schreibt sich mit Cursor | 1 | 2 | 1 | 2 | ✓ | jetzt | S | – |
| UX-93 | **Abbrechen sichtbar** | Klarer Stopp und Hinweis auf die Folgen (Swipe-Semantik) | 0 | 0 | 2 | 0 | ✓ | jetzt | S | UI-21 |

### C.11 Komfort, Einstellungen und Zugänglichkeit

| ID | Idee | Kern | S | I | K | V | Arch. | Abh. | Aufw. | Bezug |
|---|---|---|---|---|---|---|---|---|---|---|
| UX-100 | **Anzeigeprofile** | **Immersion** (wenig Zahlen, viel Bild), **Abenteuer** (Standard), **Kommandotisch** (dicht, alle Zahlen, Tastatur). Dieselben Daten, nur andere Dichte. | 2 | 2 | 3 | 2 | ✓ | jetzt | M | **UI-I6**, GPT-Idee H, FM27 |
| UX-101 | **Schrift, Kontrast und Bewegung** | Schriftgrößen, hoher Kontrast, Reduced-Motion (ST 1.17 unterstützt es) | 0 | 0 | 3 | 0 | ✓ | jetzt | S | UI-22 |
| UX-102 | **Einheitliche UI-Sprache** | UI-Sprache wählbar (DE/EN) und abgestimmt auf die Erzählsprache; keine gemischten Labels in Spielersätzen | 1 | 2 | 3 | 0 | ✓ | jetzt | M | B4 (.289) |
| UX-103 | **Erstkontakte** | Kurze, einmalige Hinweise beim ersten Auftauchen eines Elements | 1 | 0 | 2 | 0 | ✓ | jetzt | S–M | – |
| UX-104 | **„Was kann ich hier tun?“** | Ein Knopf zeigt Modusleiste, Bücher und einen Freitext-Hinweis; nichts wird gesendet | 1 | 0 | 3 | 0 | ✓ | jetzt | S | – |

### C.12 Technik in SillyTavern (ermöglichend)

| ID | Idee | Kern | Arch. | Abh. | Aufw. | Bezug |
|---|---|---|---|---|---|---|
| UX-110 | **Bücher als ST-Popup** | `Popup` mit `large`/`transparent`: große Fenster ohne Spaltenumbau | ✓ | jetzt | S–M | ST `popup.js` |
| UX-111 | **Darstellung per `MessageFormatter`-Hook** | Stichworte und Handlungsmarken aus Daten rendern; überlebt Bearbeiten, Swipe und Neuladen | ✓ | jetzt (ST ≥ 1.19) | M | ST 1.19.0 |
| UX-112 | **UI außerhalb `.mes_text`** | Bedienflächen neben dem Text verankern, Zustand aus `message.extra` (folgt Swipes) | ✓ | jetzt | M | Release-Quelltext |
| UX-113 | **Vollbild-Spielfläche als Overlay** | Eigene Oberfläche (`position: fixed`) über ST; ST erzeugt weiter Text, verwaltet Swipes und streamt; alle ST-Importe gebündelt in einem Brückenmodul | **E (D1)** | jetzt | L–XL | Mundi |
| UX-114 | **Clientfähiges Oberflächenmodell** | Projektion und Ansichtsmodelle getrennt halten, damit Ansichten später in einen eigenen Client wandern | ✓ | Client | M | 08 Endgoal |

### C.13 Langfristig und experimentell

| ID | Idee | Kern | S | I | K | V | Arch. | Abh. | Aufw. | Bezug |
|---|---|---|---|---|---|---|---|---|---|---|
| UX-120 | **Lagerfeuer-Rast** | Rastbildschirm: Gefährten ums Feuer, gemeinsame Momente, Rastdauer, Wache | 2 | 3 | 1 | 3 | R: Rastregeln unverändert | Asset | M–L | Darkest Dungeon, Wildermyth |
| UX-121 | **Bestiarium mit Wissensstufen** | Gesehen → bekämpft → besiegt → Eigenheiten bekannt; nur aus Encounter-Daten | 2 | 2 | 2 | 2 | R | jetzt | M | **UI-I4**, Hades-Kodex |
| UX-122 | **Gerüchtewand** | Gerüchte, Orte und Personen als verbundene Zettel; nur berichtete Fakten | 3 | 3 | 2 | 3 | R | jetzt | L | Outer Wilds |
| UX-123 | **„Was bisher geschah“** | Beim Laden einer Sitzung ein Rückblick aus Erinnerungen und Wendepunkten (ohne LLM) | 1 | 2 | 3 | 1 | ✓ | jetzt | M | – |
| UX-124 | **Erkundungsbühne mit Sprites** | Szene im Visual-Novel-Stil: Hintergrund mit stehenden Figuren der Anwesenden | 2 | 3 | 1 | 3 | E (D1) | Asset | L | 08 Endgoal |
| UX-125 | **Flächiger Kampf** | Mehrachsige Positionen, Flanken, Deckungsobjekte | 3 | 3 | 1 | 3 | R | **P03** + Mech | XL | 07 |
| UX-126 | **Zitate vorlesen** | ST-TTS im Modus „nur Zitate“ (Konfiguration, keine Entwicklung) | 1 | 2 | 1 | 0 | ✓ | jetzt | S | ST TTS |

---

## D. Eigene Designempfehlungen

> Ausdrücklich nicht freigegeben. Die folgenden Abschnitte sind meine fachliche Empfehlung als Grundlage für die gemeinsame Auswertung.

### D.1 Beste Gesamtkombination: „Rahmen – Bühne – Bücher“

Die Visionen sind keine Alternativen im Entweder-oder; sie haben **gemeinsame Bausteine**. Die stärkste Kombination nimmt aus jeder Vision das, was dort am besten wirkt:

| Schicht | Aufgabe | Stammt aus | Beständig? |
|---|---|---|---|
| **Rahmen** | Wer bin ich, wie geht es mir, wo bin ich, wann ist es, was ist mein Ziel? | E (Statusband), B (Ortspfad, Tageszeit, Bücher per Taste) | immer sichtbar, eine Zeile |
| **Bühne** | Was geschieht jetzt, was kann ich tun? Erzählung, Szene und die situative Modusleiste; im Kampf die Kampfbühne | A (Erzählung mit Würde, Randnotizen und Puls), C (Kampfbühne), E (Modusleiste) | wechselt mit dem Modus |
| **Bücher** | Nachschlagen und Planen ohne Zeitdruck: Charakter, Inventar, Atlas, Chronik und Journal, Personen, Bestiarium | A (Lesezeichen und Chronik), D (Atlas), Detailstudien d2–d4 | auf Abruf, groß, Lesen bleibt folgenlos |

Dazu kommen **Momente**: Zeremonien für Rang, Klasse, Entwicklung und Entdeckung, außerdem HP-Dramatik. Sie unterbrechen den Rhythmus bewusst, aber nur bei echten Meilensteinen.

**Stufenweg (Vorschlag):**

1. **Stufe 1 · Layout A+ in ST (ohne Entscheidungskonflikt).**
   - Statusband (UX-01), Handlungsmarke (UX-10), Ergebniszeile und Puls (UX-12/13)
   - Modusleiste (UX-20), Bücher als ST-Popup (UX-110)
   - Charakterbuch mit Stepper (UX-62), Chronik- und Journalbuch (UX-64, d3), Personenbuch (UX-50)
   - Atlas als Buch (UX-40/41), Zeremonien (UX-60/61)
   - Durchscheinender Chat (UX-16), Phasenanzeige (UX-90), HP-Dramatik (UX-04)

   *Wirkung:* Die Erzählung bekommt wieder volle Höhe, große Momente werden groß, die Welt wird sichtbar. Keine Grundsatzentscheidung nötig.
2. **Stufe 2 · Vollbild-Spielfläche als Overlay über ST (nach Entscheidung zu D1, ggf. F3).** Rahmen, Bühne und Bücher erhalten den ganzen Bildschirm (Mundi-Muster); ST bleibt Motor für Generierung, Swipes und Streaming. Hier entsteht die Kampfbühne in voller Größe (UX-30), die Erkundungsbühne (UX-124) und der Kartentisch als Modus (Vision D).
3. **Stufe 3 · Eigener Client (Endgoal).** Dieselben Ansichtsmodelle (UX-114) ziehen um; dazu kommen Sprites, flächiger Kampf mit P03 (UX-125) und belebte Szenen.

### D.2 Die innovativsten Ideen

1. **Mechanik-Puls (UX-12).** Er nutzt eine Eigenschaft, die die meisten LLM-Spiele nicht haben: Das Ergebnis steht fest, bevor die Prosa entsteht. Die Wartezeit wird damit zum Spannungsbogen („−86! … und jetzt *wie* es geschah“). Der Spoilerschutz bleibt bei der Engine, weil sie bucht, was wahrnehmbar ist.
2. **Handlungsmarke statt Spielersatz (UX-10).** Der Chat wird lesbar wie ein Roman und ehrlich wie ein Protokoll, ohne den Prompt zu verändern.
3. **Stichwort-Links aus Spielerwissen (UX-11).** Die Erzählung wird zur Benutzeroberfläche: Jedes bekannte Ding ist ein Einstieg in Wissen und Handlung, und Unbekanntes bleibt unmarkiert. Das macht organisches Wissen *fühlbar*.
4. **Randnotizen der Chronik (Vision A).** Die Mechanik steht neben dem Satz, der sie verursacht hat. Erzählung und Spielwerte trennen sich räumlich, bleiben aber kausal verbunden.
5. **„Gehört von Ossen“ auf der Karte (UX-40).** Der Atlas zeigt nicht nur Orte, sondern *woher* das Wissen stammt. Das ist bei Kartenansichten selten und passt exakt zu Avereths Wissensmodell.

### D.3 Was nicht weiterverfolgt werden sollte

| Nicht verfolgen | Grund |
|---|---|
| Frei verschiebbare und skalierbare Fenster überall (MovingUI-Stil) | Die nötigen ST-Funktionen liegen nicht in `getContext` und sind bruchgefährdet. Feste, gut gestaltete Profile (UX-100) bieten mehr Nutzen bei weniger Risiko. |
| UI-Inhalte aus zusätzlichen Modellaufrufen (Zusammenfassungen, Tipps, Porträt-Beschreibungen live) | Kanon §10 (unnötige LLM-Aufrufe), Kosten, Wartezeit, Halluzinationsrisiko in der Wahrheitsfläche |
| Echte Geografie, Koordinaten, gemalte Landkarte mit erfundener Lage | Keine Koordinaten in der Engine; widerspricht F8 und dem Grundsatz „keine Mikrogeografie“. Gemalte Atmosphärenkarten nur als Hintergrund *hinter* schematischen Markern. |
| Sichtbare Zuneigungs- und Haltungsbalken von NPCs | F9, Kanon: verborgenes Wissen bleibt verborgen; zerstört NPC-Autonomie |
| Autoloot, automatisches Annehmen, Auto-Weiter, Pflicht-„Weiter“ | Kanon §9/§10, Spielerhoheit |
| Tagesaufgaben, Anmeldebelohnungen, Zeitdruck-Belohnungen | Keine Spielmechanik der UI; Druckmechanik gegen das Spielgefühl (vgl. Reviewerempfehlung in Forschung G gegen Echtzeit-Events und Countdowns) |
| Traglast- und Gewichtsanzeige | Kanon §10 |
| HTML/JS-„Frontend-Karten“ in Iframes in Nachrichten | Sicherheitswarnung des Projekts selbst (Schlüsseldiebstahl), Leistung, Bruch mit der Projektion |
| Zweite Kampfsteuerung im Aktionsbereich, solange F3 gilt | F3; sonst entstehen zwei Wahrheitsorte |
| Smartphone-Optimierung jetzt | F11; zuerst Desktop-Gestalt finden |
| 3D oder Live2D für Figuren | Hoher Aufwand, geringer Mehrwert gegenüber guter 2D-Darstellung; erst im eigenen Client prüfen |

### D.4 Aus Spielerperspektive

Ich habe die Mockups bewusst aus Sicht eines Spielers gebaut, der abends eine Stunde spielt, gern auf L15/E hinarbeitet und nicht jede Zeile liest. Drei Dinge würden *meine* Lust am Weiterspielen am meisten steigern:

1. **Sofort wissen, was passiert ist,** und dann genießen, *wie* es erzählt wird (UX-12, UX-13).
2. **Die Welt sehen, die ich mir erspielt habe:** Karte, Personen, Chronik und Laufbahn. Erst das macht 9 Spieltage zu einer Geschichte (UX-40, UX-50, UX-64).
3. **Große Momente spüren:** Rang E darf sich wie Rang E anfühlen (UX-60, UX-04, UX-34).

Was mich als Spieler heute am meisten bremst: dass ich nach jeder Handlung im Hub suchen muss, wo ich weitermache, und dass der Text verschwindet, sobald ich handle.

---

## E. Vorschläge für die experimentelle Designphase

### E.1 Was man zuerst visuell ausprobieren sollte

| Nr. | Experiment | Frage | Form | Kosten |
|---|---|---|---|---|
| X1 | **Drei Gesamtprototypen am selben Szenario**: Layout A+ (E), Abenteuer-Rahmen (B), Chronik (A) | Welche Anordnung trägt Erzählung *und* Handlung am besten? | Klickbare Prototypen mit aufgezeichneten Zügen (User30-Daten, Mock-Anbieter), Szenario: Markt → Handel → Reise → Dungeon-Kampf → Rang E | keine bezahlten Aufrufe |
| X2 | **Kampfbühne A/B**: vergrößerte Kampfnachricht (F3-konform) gegen Bühne über dem Chat | Reicht „in der Nachricht“, oder braucht der Kampf eine feste Bühne? | Zwei Varianten derselben Runde (V3) | gering |
| X3 | **Mechanik-Puls an/aus** | Steigert Ergebnis-zuerst die Spannung oder nimmt es sie? | Gleiche fünf Züge mit „sofort“, „nach der Erzählung“ und „nur Kampf“ | gering |
| X4 | **Atlas auf echten Daten** | Ist ein rein topologisches Layout lesbar und hilfreich gegen Ortsfehler? | Nur lesender Prototyp aus der Projektion eines echten Spielstands | mittel |
| X5 | **Zeremonie** | Wie viel Unterbrechung ist angenehm? | Varianten: Vollbild, Karte im Chat, Glocke allein | gering |
| X6 | **Dichteprofile** | Wie viele Zahlen will der Spieler im Alltag sehen? | Gleiche Szene in Immersion, Abenteuer und Kommandotisch | gering |

### E.2 Alternativen für den direkten Vergleich

- **Anordnung:** Spalte (E) · drei Spalten (B) · Buch (A) · Karte als Heimat (D)
- **Kampf:** Tabelle + Linie (heute) · vergrößerte Nachricht mit Bandboden · Bühne über dem Chat
- **Nachschlagen:** Reiter in der Spalte (heute) · ST-Popup · Vollbild-Buch
- **HUD-Handlung im Chat:** Spielersatz (heute) · Handlungsmarke · Zwischentitel im Buchsatz
- **Ergebnisanzeige:** Zugkarte (heute) · Hauptbuchzeile · Randnotiz · Puls-Streifen
- **Kartenstil:** Knotenkarte (Metro) · Pergament mit schematischen Markern · Stadtschaubild

### E.3 Offene Entscheidungen, die Prototypen klären sollen

| Nr. | Offene Entscheidung | Berührt | Prototyp |
|---|---|---|---|
| OE-1 | Bleibt die Spielfläche in der ST-Spalte (Layout A+), oder gibt es eine Vollbild-Spielfläche? | **D1** | X1 |
| OE-2 | Wo lebt der Kampf: in der Nachricht oder auf einer festen Bühne? | **F3** | X2 |
| OE-3 | Standard für den Mechanik-Puls: sofort / nach der Erzählung / nur im Kampf? | F6 | X3 |
| OE-4 | Erscheinen HUD-Handlungen im Chat als Marke oder als Satz? (Prompt bleibt gleich) | UI-07, UI-29 | X1 |
| OE-5 | Öffnen Bücher als Popup oder bleiben Reiter in der Spalte? | Leitregel „ein offenes Panel“ | X1 |
| OE-6 | Helles Pergament im Buchinneren erlaubt, oder durchgehend dunkel? | **D2** | X1 (Vision A) |
| OE-7 | Kartenstil: Knoten oder Pergament mit Markern; Stadtansicht ja/nein? | F8-Analogie | X4 |
| OE-8 | Welches Dichteprofil ist Standard? | UI-I6 | X6 |
| OE-9 | Stichwort-Links: immer, nur beim Überfahren oder abschaltbar? | Namensregeln | X1 |
| OE-10 | Porträts: Initialen, generische Bildsätze oder Einzelbilder je NPC? | Asset-Aufwand | eigener Bildtest |
| OE-11 | Ab wann werden Alt-HUDs ausgeblendet, wenn das Statusband steht? | **F4** | X1 |
| OE-12 | UI-Sprache: an die Erzählsprache gekoppelt oder frei wählbar? | B4 | – |

### E.4 Vorgehen in der experimentellen Phase (Vorschlag)

1. **Szenario einfrieren:** etwa zwölf Züge aus User30 (Markt bis Rang E) als Mock-Antworten. Prototypen spielen diese Züge ab, ohne bezahlte Aufrufe.
2. **Prototypen als eigenständige Seiten** (wie die Mockups hier, aber klickbar) lesen einen exportierten Projektionsstand. Damit gibt es noch keine Produktänderung; erst nach Auswahl folgt ein Fachplan.
3. **Persönlicher Vergleichstest** mit fünf kurzen Fragen je Prototyp: Wo war ich? Was konnte ich tun? Was ist passiert? Wie hat es sich angefühlt? Was hat gefehlt? Dazu werden die Klickwege beobachtet.
4. **Entscheidungsvorlage** mit OE-1 bis OE-12, danach Fachplan „UI-Stufe 1“ nach den Regeln von 01. Registereinträge folgen erst nach dieser Auswertung (F.1).

---

## F. Anhänge

### F.1 Registerbezug (nicht angewendet)

Dieser Bericht legt **keine** Registereinträge an. Bei der Auswertung schlage ich folgende Zuordnung vor. Neue Kennungen vergibt das Register erst bei Anwendung (der höchste UI-Eintrag ist heute UI-30).

| Bestehender Eintrag | Status heute | Ideen dieses Berichts |
|---|---|---|
| UI-01 Lesbares HUD, Kampf-/Skillanzeige | umgesetzt | UX-01, UX-30, UX-31 (Weiterentwicklung) |
| UI-03 Ereignis- und Systemkarten | teilweise | UX-12, UX-13, UX-37, UX-60, UX-61 |
| UI-07 Aktionsbereich | umgesetzt | UX-10, UX-20, UX-22–UX-26 |
| UI-08 Rast, Warten, Reise | teilweise | UX-41, UX-42, UX-90 |
| UI-09 Vorschlagskarte | vorgeschlagen | UX-27 |
| UI-19 Hintergrundbilder | umgesetzt | UX-46, UX-81, UX-83 |
| UI-21 Swipe-Semantik | zur Entscheidung | UX-93 |
| UI-22 Restpunkte / Zugänglichkeit | zurückgestellt | UX-101 |
| UI-24 Weitere typisierte Aktionen | zurückgestellt | UX-23, UX-30 |
| UI-25 Zielknöpfe | vorgeschlagen | UX-23, UX-26 |
| UI-26 E-HUD, Rangaufstiegshinweis | teilweise | UX-05, UX-60 |
| **UI-28 Dunkler durchscheinender Chat** | **gewünscht** | **UX-16** (direkt umsetzbar) |
| UI-29 Bindungsfehler HUD/Worte | teilweise | UX-10 |
| UI-I1 Welt- und Reisekarte | vorgeschlagen | UX-02, UX-40–UX-45 |
| UI-I2 Abenteuerjournal | teilweise | UX-15, UX-64, UX-123, Detail d3 |
| UI-I3 NPC-Verzeichnis | teilweise | UX-11, UX-50–UX-53 |
| UI-I4 Bestiarium | vorgeschlagen | UX-35, UX-121 |
| UI-I5 Ausrüstungsvergleich | teilweise | UX-70, UX-71 |
| UI-I6 Konfigurierbare HUDs | teilweise | UX-100 |
| UI-I7 Musik und Ambience | umgesetzt | UX-06, UX-80, UX-84 |
| UI-I8 Inventarsuche | vorgeschlagen | UX-70 |
| *ohne Eintrag* | – | Neue Kandidaten: UX-12 Mechanik-Puls, UX-10 Handlungsmarke, UX-11 Stichwort-Links, UX-20 Modusleiste, UX-60 Zeremonie, UX-62 Attribut-Stepper, UX-72 Handelsfenster, UX-73 Gildenbrett, UX-91 Wartekarten, UX-113 Vollbild-Overlay, UX-122 Gerüchtewand |

### F.2 Verhältnis zur GPT-Inspirationssammlung

Die Sammlung [AVERETH_HUD_UI_DESIGN_INSPIRATION.md](AVERETH_HUD_UI_DESIGN_INSPIRATION.md) war Ausgangspunkt.

| GPT-Idee | Übernommen als | Verändert, ergänzt oder verbunden |
|---|---|---|
| A Persistentes RPG-HUD | UX-01 Statusband, Vision B | Als *eine* Zeile; Alt-HUDs (F4) als Ablöseziel |
| B Skill-Leiste | UX-24, UX-31 | Mit ehrlicher Vorschau; außerhalb des Kampfes gedimmt |
| C Visuelle Kampfarena | UX-30, Vision C | Auf Distanzbändern; Grenze zu P03 markiert; F3-Varianten |
| D Hierarchische Karte | UX-40–45, Vision D | Quelle des Wissens („gehört von“), Reisedauer aus Regeln, Stempel „Schematisch“ |
| E Progressionsmomente | UX-60–66, Detail d1 | Bilanz aus der Chronik, „Später entscheiden“ |
| F Charakter- und Ausrüstungsfenster | Detail d2 | Stepper mit sichtbarem Befehl, Laufbahn |
| G Kleine Extras | in C verteilt | – |
| H Anzeigeprofile | UX-100 | An FM27-Dichtemodi angelehnt; FM26 als Warnung vor erzwungener Umstellung |
| **Neu in diesem Bericht** | | Mechanik-Puls, Handlungsmarke, Stichwort-Links, Modusleiste, Bücher als Popup, Chronik und Journal aus Erinnerungen, Handels- und Gildenansichten nach Bindungsregeln, Wartezeit als Bühne, Phasenanzeige, ST-Techniken (Formatter-Hook, `display_text`, Overlay), Stufenweg |

### F.3 Was SillyTavern 1.19.1 trägt und was nicht

| Möglichkeit | Stabil? | Nutzen für Avereth |
|---|---|---|
| `SillyTavern.getContext()` (Ereignisse, Chat, `extra`, Popup, Slash-Befehle, Makros, Generierung) | **stabil beworben** | Grundlage aller Stufe-1-Ideen |
| `Popup` mit `large`/`wide`/`transparent`, `customButtons`, `onClosing` | stabil | Bücher (UX-110) |
| `MessageFormatter`-Hooks (`beforeRegex`/`afterRegex`/`afterMarkdown`, synchron, vor DOMPurify) | seit 1.19.0 im Release | Stichworte und Marken (UX-111); laufen bei *jedem* Rendern, müssen also billig sein |
| `extra.display_text` (Anzeige ≠ `mes`) | stabil | Handlungsmarke (UX-10) ohne Promptänderung |
| `extra` wird je Swipe in `swipe_info` geklont | stabil | Projektionsdaten folgen Swipes |
| Hintergründe (`#bg1`, animiertes WebP), `FORCE_SET_BACKGROUND` | stabil | Vignette, Overlays (UX-46/81/83) |
| Visual-Novel-Modus, Expressions | stabil | nur Vorbild; eigene Bühne ist sauberer |
| MovingUI (`dragElement`) | **nicht** in `getContext`, interner Import | fragil; nicht verwenden (D.3) |
| Einfügen in `.mes_text` | wird bei Bearbeiten, Swipe und Übersetzen überschrieben | Bedienflächen außerhalb verankern (UX-112) |
| Laden eines Chats | sendet keine `RENDERED`-Ereignisse je Nachricht | nach `CHAT_CHANGED`/`MORE_MESSAGES_LOADED` neu dekorieren oder Formatter-Hook nutzen |
| HTML in Nachrichten | DOMPurify, Klassenpräfix `custom-`, „Forbid External Media“ standardmäßig an | keine externen Ressourcen; alles lokal (wie bei IMM) |
| Vollbild-Overlay (Mundi: `position:fixed`, ein Brückenmodul) | bewährtes Muster | Stufe 2 (UX-113) |

Beobachtete Muster aus Drittanbieter-Erweiterungen:
- RPG Companion und Doom's Enhancement Suite: Szenen-Tracker *außerhalb* des Textes, Porträtreihe, Wetterpartikel.
- ScenePulse: versteckte Datenblöcke mit Streaming-Verberger.
- Mundi: komplette Spieloberfläche mit Karte, Uhr und VN-Szene über ST.

Die drei bewährten Wege sind somit Panels außerhalb von `.mes_text`, datengetriebenes Rendern per Formatter und eine Vollbild-Ebene. Viele Tracker brauchen zusätzliche LLM-Aufrufe; Avereth braucht das nicht, weil die Engine die Daten bereits strukturiert führt. Darin liegt ein klarer Vorteil.

### F.4 Quellen

**Interne Quellen** (Stand `main` `5f7ea704`, Produktcode `9bef629d`):
- Projektdokumente:
  - [01 Arbeitsweise](../01_ARBEITSWEISE_GPT_CODEX.md)
  - [02 Design-Kanon](../02_DESIGN_KANON.md) (§9, §10)
  - [03 Projektstand](../03_AKTUELLER_PROJEKTSTAND.md)
  - [04 Ideenkatalog](../04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md)
  - [07 Roadmap](../07_ROADMAP_NACH_10B_ENTWURF.md)
  - [08 Endgoal](../08_ENDGOAL.md)
- UI-Grundlagen:
  - [UI-Masterplan](AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md) (D1–D11, F1–F12, Leitregeln)
  - [UI01-Designsystem](AVERETH_UI01_DESIGNSYSTEM_UND_BEDIENKONZEPT.md)
  - [GPT-Inspirationssammlung](AVERETH_HUD_UI_DESIGN_INSPIRATION.md)
- Nutzertests:
  - [Spielerprofil](AVERETH_NUTZERTEST_SPIELERPROFIL.md)
  - [User30-Ordner](../testrun_10b/user-20261213-083903-288/README.md) (Originalfeedback, Chat-JSONL, Reviews)
  - [.289-Umsetzungsbericht](AVERETH_USER30_KORREKTURPATCH_289_UMSETZUNG_UND_ABNAHME.md) (B4 Sprachmix)
- [Ideenregister](../ideenregister/register.json)
- Code (`avereth-engine/`, Commit `9bef629d`):
  - UI: `src/ui/model/panes.js`, `src/ui/view/hub.js`, `src/ui/view/combat_line.js`, `src/ui/model/turn_changes.js`, `src/ui/projection.js`
  - HUD, Befehle und Wissen: `src/hud.js`, `src/display.js`, `src/commands.js`, `src/knowledge.js`, `src/party.js`, `src/state.js`
  - Spielwelt: `src/v4/{guild,living,feats,anchors,travel_options,domain}.js`
  - Inhalte und Stil: `content/{rules,classes,gear,lore}.json`, `style.css`, `docs/HUD_STYLE.md`, `docs/ATMOSPHAERE_MEDIEN.md`, `docs/ST_SMOKE_ISOLATED.md`
- Sandbox-Lauf vom 14.12.2026 (Mock, ST 1.19.1): Ergebnisse siehe 1.3. Die Ausgaben lagen nur im Arbeitsbereich dieser Sitzung; ins Repository übernommen wurden die sieben Aufnahmen in `ist/`.

**Spiele, UX und Gestaltung** ([V] gelesen, [S] Suchauszug):
- Sunless-Skies-UI-Redesign [V] https://gamedeveloper.com/design/reading-by-gaslight-a-look-inside-sunless-skies-ui-redesign
- Football Manager 27 Dichtemodi [V] https://www.footballmanager.com/fm27/features/fm27-clearer-interface-smoother-navigation · FM26-Rücknahme [S] https://www.invenglobal.com/articles/27990/from-ui-rollback-to-tactical-overhaul-how-fm27-reclaimed-its-core
- FFXIV HUD-Layout [S] https://na.finalfantasyxiv.com/uiguide/know/know-hud/hud-layout.html · WoW Edit Mode [S] https://worldofwarcraft.blizzard.com/en-us/news/23841481
- Persona-5-Menüs [S] https://www.pcgamer.com/games/rpg/persona-series-director-says-atluss-flashy-menus-are-actually-really-annoying-to-design · Confidants [S] https://www.digitaltrends.com/gaming/persona-5-romance-confidants-guide-tips/
- King of Dragon Pass, Berater [V] https://loading.journals.publicknowledgeproject.org/index.php/loading/article/download/166/201/1073
- Dead Space, diegetisches UI [S] https://gamedeveloper.com/design/video-designing-i-dead-space-i-s-immersive-user-interface · Metro Exodus [S] https://twinfinite.net/features/fast-facts-we-learned-about-metro-exodus/
- Inscryption [S] https://en.wikipedia.org/wiki/Inscryption · Pentiment-Schriften [S] https://www.pcgamer.com/how-pentiments-hand-crafted-fonts-give-pen-and-ink-a-voice
- Disco Elysium aktive Proben [V] https://discoelysium.com/devblog/2016/10/06/active-skill-checks · UI-Spalte [V] https://80.lv/articles/disco-elysium-working-on-ui-design · Thought Cabinet [S] https://shacknews.com/article/114772/how-the-thought-cabinet-works-in-disco-elysium
- Baldur's Gate 3 Reaktionen [S] https://bg3.wiki/wiki/Reactions · D&D-Systeme [V] https://www.gamedeveloper.com/design/what-works-and-doesn-t-work-about-baldur-s-gate-3-s-use-of-d-d-systems
- Fire Emblem Three Houses, Zeitkosten [V] https://www.millenium.org/guide/336228.html?page=2
- Roadwarden-Devlogs [V] https://assemble-entertainment.itch.io/roadwarden/devlog/133874/taking-a-fresh-look-roadwarden-devlog · [S] https://assemble-entertainment.itch.io/roadwarden/devlog/87053/waking-up-with-a-head-full-of-ideas-roadwarden-devlog
- AI Dungeon Modi [S] https://help.aidungeon.com/faq/how-to-play · Story Cards [S] https://help.aidungeon.com/faq/story-cards · AI Roguelite [S] https://store.steampowered.com/app/1889620/AI_Roguelite
- Hidden Door [S] https://www.engadget.com/how-do-you-prevent-an-ai-generated-game-from-losing-the-plot-170002788.html · Design-Review „commit to outcomes before prose“ [V] https://ianbicking.org/blog/2025/08/hidden-door-design-review-llm-driven-game
- Friends & Fables Kampf v3 [S] https://fables.gg/patch-notes/combat-v3
- Slay the Spire Absichten [S] https://www.lesswrong.com/posts/MEimkSwwuRgiPaZaY/review-slay-the-spire · Karte [V] https://megacrit.com/news/2024-11-07-neowsletter-issue-4
- Into the Breach, Klarheit [V] https://gamedeveloper.com/design/-i-into-the-breach-i-dev-on-ui-design-sacrifice-cool-ideas-for-the-sake-of-clarity-every-time-
- Tom Kail, Lesen in Strategiespielen [V] https://gamedeveloper.com/design/reading-in-strategy-games
- Darkest Dungeon Affliction [V] https://gamedeveloper.com/design/game-design-deep-dive-i-darkest-dungeon-s-i-affliction-system · Ränge [S] https://darkestdungeon.wiki.gg/wiki/Glossary
- Griftlands Verhandlung [S] https://www.gameskinny.com/tips/griftlands-what-are-negotiations-and-how-do-they-work/
- Citizen Sleeper, Uhren [V] https://www.gamedeveloper.com/business/how-citizen-sleeper-was-inspired-by-tabletop-rpgs-and-gig-work
- Wildermyth [S] https://www.vice.com/en/article/wildermyth-review/ · Hades-Kodex [S] https://medium.com/@Nat.Rowley/how-hades-creates-a-responsive-underworld-915715a7c2a
- Sorcery!-Postmortem [S] https://gamedeveloper.com/business/postmortem-i-steve-jackson-s-sorcery-i-series-by-inkle · 80 Days [V] https://gamedeveloper.com/business/-i-80-days-i-building-the-perfect-text-adventure-for-mobile
- Breath-of-the-Wild-Karte (Stamen) [V] https://stamen.com/cartographers-play-video-games-a-review-of-the-map-in-the-legend-of-zelda-breath-of-the-wild/ · Sunless Sea [S] https://pcgamer.com/sunless-sea-review
- Guild Wars 2 Events [S] https://wiki.guildwars2.com/wiki/Event · Outer Wilds Ship Log [V] https://nh.outerwildsmods.com/guides/ship-log
- RimWorld Erzähler [S] https://rimworldwiki.com/wiki/Storyteller · Konsolenumsetzung [S] https://www.dualshockers.com/bringing-rimworld-from-pc-to-console-interview/
- WoW Gegenstandsqualität [S] https://warcraft.wiki.gg/wiki/Item_Quality · Elden Ring Erzählung [S] https://www.gamedeveloper.com/game-platforms/narrative-design-in-elden-ring
- Fallen London Qualitäten [S] https://community.failbettergames.com/t/the-fallen-london-deck-storylet-structure/11053 · Emily Short, Storylets [S] https://emshort.blog/2017/07/25/montage-and-other-effects-in-storynexus/
- Return of the Obra Dinn [S] https://en.wikipedia.org/wiki/Return_of_the_Obra_Dinn · Heaven's Vault [S] https://www.pcgamer.com/heavens-vault-review/
- Crusader Kings 3 Tooltips [S] https://admin-forum.paradoxplaza.com/forum/developer-diary/ck3-dev-diary-16-tutorials-and-tooltips-and-encyclopedias-oh-my.1345581 · Victoria 3 UX [S] https://admin-forum.paradoxplaza.com/forum/developer-diary/victoria-3-dev-diary-29-user-experience.1506484
- Caves of Qud Geschichte [S] https://wiki.cavesofqud.com/wiki/Sultan_history · Witcher 3 Heuristiken [S] https://medium.com/super-jump/applying-usability-heuristics-to-the-witcher-3-wild-hunt-f5b56cfb2530
- Pillars of Eternity 2, Skriptszenen [S] https://www.gamepressure.com/pillars-of-eternity-2/scripted-interactions/z3ae58 · Divinity OS2 Oberfläche [S] https://www.gamepressure.com/originalsinii/interface/z491a9 · Kingdom Come [S] https://twinfinite.net/2017/06/ways-kingdom-come-deliverance-all-in-historical-setting/
- Juice it or lose it (GDC) [S] https://gdcvault.com/play/1016487/
- Fagerholt & Lorentzon, Taxonomie diegetischer UI [S] https://publications.lib.chalmers.se/records/fulltext/111921.pdf
- Hodent, The Gamer's Brain [S] https://www.routledge.com/The-Gamers-Brain-How-Neuroscience-and-UX-Can-Impact-Video-Game-Design/Hodent/p/book/9780367638184
- Nielsen-Heuristiken [S] https://www.nngroup.com/articles/ten-usability-heuristics/ · Progressive Disclosure [S] https://nngroup.com/articles/progressive-disclosure/
- Game UI Database (Abruf mit 403 abgelehnt, nicht ausgewertet) https://www.gameuidatabase.com/

**SillyTavern** (geprüft gegen Release 1.19.1; [V] Dokumentation oder Quelltext gelesen, [S] nur Auszug, „teils unbestätigt“ wie markiert):
- Erweiterungen schreiben [V] https://docs.sillytavern.app/for-contributors/writing-extensions/
- Quelltext [V]:
  - `st-context.js` https://github.com/SillyTavern/SillyTavern/blob/release/public/scripts/st-context.js
  - `events.js` https://github.com/SillyTavern/SillyTavern/blob/release/public/scripts/events.js
  - `popup.js` https://github.com/SillyTavern/SillyTavern/blob/release/public/scripts/popup.js
  - `message-formatter.js` https://github.com/SillyTavern/SillyTavern/blob/release/public/scripts/message-formatter.js
  - `backgrounds.js` https://github.com/SillyTavern/SillyTavern/blob/release/public/scripts/backgrounds.js
  - `RossAscends-mods.js` https://github.com/SillyTavern/SillyTavern/blob/release/public/scripts/RossAscends-mods.js
  - `script.js` https://github.com/SillyTavern/SillyTavern/blob/release/public/script.js
- Releasenotes [V] https://github.com/SillyTavern/SillyTavern/releases
- Dokumentation [V]:
  - Visual Novel https://docs.sillytavern.app/usage/user-settings/visual-novel/
  - Expressions https://docs.sillytavern.app/extensions/expression-images/
  - Dynamic Audio https://docs.sillytavern.app/extensions/dynamic-audio/
  - TTS https://docs.sillytavern.app/extensions/tts/
  - STscript und Quick Replies https://docs.sillytavern.app/usage/st-script/
  - Regex https://docs.sillytavern.app/extensions/regex/
  - UI-Anpassung https://docs.sillytavern.app/usage/core-concepts/uicustomization/
  - Benutzereinstellungen https://docs.sillytavern.app/usage/user-settings/
  - Video Background Loader https://github.com/SillyTavern/Extension-VideoBackgroundLoader
- Drittanbieter:
  - RPG Companion (teils unbestätigt) https://github.com/SpicyMarinara/rpg-companion-sillytavern
  - Doom's Enhancement Suite https://github.com/DangerDaza/Dooms-Enhancement-Suite
  - ScenePulse https://github.com/xenofei/SillyTavern-ScenePulse
  - BlazeTracker https://github.com/lunarblazepony/BlazeTracker
  - SimTracker https://github.com/prolix-oc/SillyTavern-SimTracker
  - Mundi https://github.com/tjalis/Mundi
  - PocketTavern https://github.com/brabro1/SillyTavern-PocketTavern
  - ProbablyTooManyTabs https://github.com/IceFog72/SillyTavern-ProbablyTooManyTabs
  - Guinevere UI https://github.com/Bronya-Rand/Guinevere-UI-Extension
  - Prome VN https://github.com/Bronya-Rand/Prome-VN-Extension
  - Tavern Helper https://github.com/N0VI028/JS-Slash-Runner
  - html-inject https://github.com/zHdna/SillyTavern-html-inject
  - Timelines https://github.com/city-unit/SillyTavern-Timelines
  - Lumiverse https://github.com/prolix-oc/Lumiverse
- Browser-Autoplay [V] https://developer.chrome.com/blog/autoplay · https://developer.chrome.com/blog/web-audio-autoplay

### F.5 Dateien dieses Berichts

| Datei | Inhalt |
|---|---|
| `AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md` | dieser Bericht |
| `AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE/mockups/index.html` | Galerie aller Mockups |
| `…/mockups/_mock.css` | gemeinsames Stylesheet der Mockups (Tokens wie `--av-*`; kein Produktcode) |
| `…/mockups/v1_chronik_buch.html` · `v2_abenteurer_rahmen.html` · `v3_buehne_kampf.html` · `v4_kartentisch_atlas.html` · `v5_layout_a_plus.html` | Gesamtvisionen A–E |
| `…/mockups/d1_aufstieg_zeremonie.html` · `d2_charakterbuch.html` · `d3_chronik_journal.html` · `d4_handel_gildenbrett.html` · `d5_zug_rhythmus.html` | Detailstudien (siehe F.6) |
| `…/bilder/*.jpg` | gerenderte Mockups (1440 × 900) |
| `…/ist/ist_01 … ist_07.jpg` | Aufnahmen der aktuellen Oberfläche (Sandbox, Mock) |

### F.6 Detailstudien

**d1 · Aufstieg als Zeremonie** – ![d1](AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE/bilder/d1_aufstieg_zeremonie.jpg)

Marken:
1. Rangsiegel
2. Ausgewählte Wahlkarte (noch nicht gebucht)
3. Vorher/Nachher aus bekannten Formeln
4. Bilanz aus der Chronik und Hinweis auf die bereite Skill-Entwicklung
5. Endgültig wählen oder „Später entscheiden“; das Angebot bleibt im Charakterbuch

Unten folgt der Ablauf danach: Engine bucht → Erzählung würdigt → Wendepunkt in der Chronik → Charakterbuch. Die Namen „Spellweaver's Insight“, „Mage Warden“ und „Ascendant Flame Lance“ stammen aus der Sandbox-Fixture; im Spiel bildet die Engine die Namen je Charakter.

**d2 · Charakterbuch** – ![d2](AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE/bilder/d2_charakterbuch.jpg)

Marken:
1. Ausrüstungsfigur mit Rang-Badges (Felder nach `gear.json`: Waffe, Nebenhand, Rüstung, Kleidung, Köcher, Behälter)
2. Attribut-Stepper (STR/VIT/AGI/INT/PER/WIL)
3. Vorschau abgeleiteter Werte; der Befehl `#assign` ist sichtbar (F2)
4. Meisterschaft P1–P5
5. Laufbahn mit Wendepunkt

Die abgeleiteten Werte haben verschachtelte Herleitungs-Tooltips nach CK3-Art, nur aus Regeln.

**d3 · Chronikbuch** – ![d3](AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE/bilder/d3_chronik_journal.jpg)

Marken:
1. Aufträge (angeheftet zuerst)
2. Absichten mit Zitat des Spielers
3. Fäden mit Fristuhr (Pläne bleiben verborgen)
4. Tagesleiste mit Wendepunkt-Strichen
5. Hervorgehobener Wendepunkt
6. Personenverzeichnis inklusive Abwesender und „Name unbekannt“

**d4 · Handel und Gildenbrett** – ![d4](AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE/bilder/d4_handel_gildenbrett.jpg)

Marken:
1. Gestapeltes Gepäck mit Herkunft und Frische
2. Nicht bindende Aussagen klar getrennt vom bindenden Angebot
3. Handelsverlauf und Sammelangebot als Entwurf
4. Beförderungsfortschritt (`promotion`)
5. Zettel mit Rangsiegel; „über deinem Rang“ gedimmt

Das Fenster legt keine Preise fest. Es zeigt Gebuchtes und formuliert Gegenangebote als Text, entsprechend der Bindungsregel „a price stands only as the story names it“ (`src/v4/world.js`).

**d5 · Zugrhythmus** – ![d5](AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE/bilder/d5_zug_rhythmus.jpg)

Der Zug in vier Takten:
1. Senden: Handlungsmarke, Phase „Engine prüft“
2. Mechanik-Puls mit Spoilerschutz und Einstellung
3. Die Welt schreibt: Szene, Cursor, Wartekarte aus Spielerwissen, Zeit
4. Fertig: kompakte Zugkarte, „Welt nachgetragen ✓“, HP-Dramatik unter 25 %

---

*Ende des Berichts. Alle Vorschläge sind nicht freigegebene Forschungs- und Designideen. Die eigentliche experimentelle UI-Entwicklung erfolgt nach gemeinsamer Auswertung in einem separaten Auftrag.*
