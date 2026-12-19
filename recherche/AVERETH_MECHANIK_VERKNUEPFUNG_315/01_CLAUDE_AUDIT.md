# Avereth – Mechanik-Verknüpfung und Spielerfluss · Claude-Audit auf .315

**Status: ZWISCHENSTAND 1 – Bestandsaufnahme läuft.** [Auftrag](../../testrun_10b/user-20261218-221805-315/AUFTRAG_CLAUDE_ABRUNDUNG.md) · [U37-Review](../../testrun_10b/user-20261218-221805-315/REVIEW.md) · [Codex-Matrix U37](../../testrun_10b/user-20261218-221805-315/CODEX_GEGENREVIEW_UND_PATCH.md)

Reine Analyse und Empfehlung, Claude (Opus 5.5). Kein Produktcode, kein Patch, keine Release-Version, keine Registrierung von Ideen, keine kostenpflichtigen Modellaufrufe.

## 1. Stand, Umfang, Methoden, Grenzen

- **Produktreferenz:** A0 `experiment/211-openrouter-helper-single-runner` bei [`f3717673`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/f3717673eba7b1d6e4d9ae3ed798fec39ddb7fa1) (.315 Fährte, Engine `4.3.0-c.6.6.315`). Lokaler, schreibgeschützt genutzter Worktree im Detached-HEAD-Zustand. Der Remote-HEAD von A0 stand bei Beginn und bei jedem Push noch auf diesem Commit. Codex' kommende .316-Änderungen sind **nicht** vorausgesetzt.
- **Dokumentationsbasis:** main `fca69813` (Auftrag `390828fa`). Seit Beginn kam Codex' Befundmatrix `7cfb4760` hinzu; sie wurde gelesen und nur für Querverweise genutzt.
- **Originale:** U37 `continuation-01` (M0–268, 134 Spielereingaben, 186 Ereignisblöcke), aus dem Archiv auf main entpackt. Eigene Auswertung der Eingabekanäle (HUD/#-Befehl/Freitext) und Befehlsstatus; kein erneuter Fold aller Events.
- **Methoden:** statischer Codeabgleich entlang der Spielerketten (UI-Einstieg → autoritativer Handler → Feedback → Anschlusshandlung) und gezielte Original-Belege. Die neun Ketten wurden breit über parallele Lese-Durchgänge erfasst; jeder hier aufgeführte MV-Befund ist von mir am Code nachgeprüft (Datei:Zeile). Offline-Proben und vorhandene Tests nur, wo sie einen Befund klären; sie sind beim Befund ausdrücklich genannt.
- **Grenzen:** Kein Browser, kein ST-Lauf, kein Mock-Host, keine Bildschirmbelege. Aussagen über Sichtbarkeit beruhen auf dem Render-Code, nicht auf beobachteter Darstellung. Keine Balance- oder Performancebewertung.

## 2. Wie der Spieler U37 tatsächlich bedient hat

Auswertung aller 134 Spielereingaben M0–268 nach Kanal (Skript im Scratchpad, nicht im Repo):

| Kanal | Anzahl | Inhalt |
|---|---:|---|
| HUD-/Bühnenauswahl | 96 | 31 Reisen, 28 Angriffe, 18 Quest-/Brettaktionen, 7 Bewegungen/Sprints, 4 Kombinationen, 5 Handel, 2 Entwicklungen, 1 Registrierung |
| #-Befehl (getippt oder UI-erzeugt) | 22 | 12 `#assign`, 7 `#rest`, 2 `#outfit`, 1 `#passives` |
| Freitext | 16 | 2 Erstellung; **6 Jagd-/Spurensuche** (M31/33/131/159/161/165); **4 Feldarbeit** (M225–231); **2 Beförderung** (M199/201); 2 Annäherung im Gelände (M35/37) |

85 Engine-Befehle wurden gebucht, **keiner abgelehnt**. Die Ketten scheitern also nicht an falschen Buchungen. Der Freitext häuft sich genau dort, wo es keinen Bedienweg gibt (Jagdsuche = U37-07, Feldarbeit = MV-02, Beförderung = U37-23). Zusammen mit der Codeprüfung ist das der Kern dieses Audits: Die Mechanik ist überwiegend vorhanden und korrekt, ihre **Anschlüsse** sind uneinheitlich.

## 3. Matrix der Spielerketten

Legende: ● vorhanden und gut verbunden · ◐ vorhanden, Lücke im Anschluss · ○ fehlt · – nicht geprüft. „MV“ = neuer Befund dieses Audits (§5), „U37“ = bekannter, Codex zugeordneter Befund.

| Kette | Einstieg → Handler | Status | Positiv belegt | Lücken |
|---|---|:-:|---|---|
| **Welt / Atlas / Reise** | Atlas, Bühne, Composer, Quest-Pin, Dungeonkarte, `#go` → eine Optionsquelle `travelOptions` (`travel_options.js:121`) → `go`/`journey.continue` | ◐ | Eine Quelle für alle Flächen. PULSE-Halt → „Continue to X“ → Restzeit stimmt (M208/224: 100 + 275 = 375 = Direktroute). | **MV-01** Reisezeit 60 min für Orte ohne Adresse (M180). MV-05 Atlas zeigt Weiterreise nur bei Dungeonzielen. MV-04 Reiseziele ohne HUD-Aufgabe. U37-01/08/22 |
| **Bevölkerung / Jagd / Erkundung** | Freitext → Planner `activity search` → `pulse.js huntSearch` + feste Populationen | ◐ | Freie Jagd ohne Quest findet Regionaltiere, alle 16 Körperbaupläne haben Beute (Probe). | MV-12 HUD-Annäherung nie leise. MV-15 Populationen nie im HUD. U37-03–07/09/12/21/25 |
| **Kampf / Taktik** | HUD/Bühne/Freitext → `runtime.plannedTurn` → `engine.combatTurn` → `combat.runCombat` | ◐ | Ein Handler für HUD und Freitext. Haupt-/Nebenaktion validiert, Munition und Kosten in Vorschau, lokale Runde schließt READY/Clear ab. | **MV-09** Waffe↔Skill: vier Wahrheiten. MV-08 Nebenaktion geht verloren. MV-10 Verfolgung als „Step“. MV-11 keine Beute nach Verhandlung. U37-02/18/24/26 |
| **Dungeon / Stealth / Quests** | Torkarte, Abschnitte (`sectionStep`), Stealth-Schalter bei `go` → `bookStealth` | ◐ | Torkarte, Zyklus, Erneuerung, Ausgang nach Boss (M98–100), Stealth auf Reise/Abschnitt in beiden Ausgängen belegt. | **MV-13** Rückweg nach Vorbeischleichen gesperrt. U37-30/31/32 |
| **Gilde / Aufträge / Progress** | Brett, Auftragsblatt, Pin → `quest.accept/turn_in/abandon`, `board.read` | ● | Alle 7 Annahmen und 6 Abgaben per UI, 6/6 Proofs. RECOVER-Übergabe automatisch, Abbruch mit Bestätigung. | **MV-02** Feldarbeit nur im Auftragsblatt. MV-03 Teilabrechnung nur per Chat. MV-06 zwei Herleitungen des Questziels. U37-10/11/23 |
| **Handel / Loot / Ausrüstung** | Tresen (`mountCounter`), Atelier-Anprobe → `#outfit`, Beute direkt ins Gepäck | ◐ | Kauf/Verkauf/Ausrüsten M185–245 korrekt, Goldkette stimmt. Vergleich mit Skillwirkung am Tresen. | MV-09 (Atelier-Anprobe). MV-14 Beute-Upgrade unbemerkt. MV-16 Proviant/Pfeile nie am Regal. U37-17/19/20 |
| **Charakter / Wachstum** | Atelier, Hub, Bühnenbuch → `#passives` bzw. `development.*`; `#assign`; Lernen über `activity train/study` | ◐ | Ein Angebotsmodell für drei Flächen, Lernen ohne Klassensperre, Insight mit Grund. | **MV-07** Skill-/Klassenwahl würfelt PULSE, „Later“ kostet einen Zug, `#class` kann nicht wählen. U37-13/14/16 |
| **Tageszeit / Rast / Weltzustand** | Bühne „Rest“ → Rastbereich → `#rest` → `activity` (`commands.js:1728`) | ◐ | Ein Handler, klare Panelzeile mit Erholung (M123). Brett, Fristen, Dungeon-Erneuerung zeitgebunden. | MV-17 keine Vorschau von Erholung/Ankunftszeit. U37-29 (Öffnungszeiten) |
| **UI / Engine / Narrator / Save** | HUD, Freitext und `#` → dieselben `HANDLERS`; Revisionsschutz `base_revision` | ● | Gemeinsamer Handlungsvertrag, Vorprüfung auf Kopie, Resume nach Reload nur der reservierten Eingabe. | MV-18 Rückfrage-Optionen nur als Text (M229/230). MV-07 Rückmeldung. U37-01/12/19/27 |

*(Zwischenstand 1: Befunde MV-01–18 sind nachgeprüft, ihre Ausarbeitung folgt im nächsten Stand.)*
