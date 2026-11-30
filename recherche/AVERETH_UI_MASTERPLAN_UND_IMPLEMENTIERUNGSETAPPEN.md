# Avereth Engine – UI-Masterplan und Implementierungsetappen (29.11.2026)

**Stand 30.11.2026:** E0–E10 umgesetzt (Builds .271–.275). Der Endstand .275 ist technisch vollständig abgenommen, die persönliche Spielfreigabe steht aus, E11 ist nicht beauftragt: [Gesamtabnahme und Installation](AVERETH_275_UI_E0_E10_GESAMTABNAHME_UND_INSTALLATION.md).

Zentrale Arbeitsgrundlage für alle folgenden UI-Implementierungsaufträge. Ergänzende Fachpläne:

- [Fachplan der Etappe 1: UI-1 mit User20 R1/R3 und D8–D11](AVERETH_UI1_FACHPLAN_ETAPPE1_D8_D11_R1_R3.md)
- [Aktionskatalog UI-3: Handler, Autorisierung, Typen A–D](AVERETH_UI3_AKTIONSKATALOG.md)
- [Gesammelte Entscheidungsvorlage F1–F12](AVERETH_UI_ENTSCHEIDUNGSVORLAGE_OFFENE_FRAGEN.md)

## 1. Zweck, Stand und Lesart

- **Planung, kein Produkt.** Dieser Auftrag hat nichts am Entwicklungsbranch, an der Version, am geltenden Kanon oder am persönlichen SillyTavern-Profil geändert und keine Provideranfrage ausgelöst.
- **Produktbasis:** `4.3.0-c.6.6.270`, Branch `experiment/211-openrouter-helper-single-runner`, Commit `5ae062b93819102ac056a87f4a4e15c6f1f6749c`. Der Remote-HEAD wurde vor Arbeitsbeginn geprüft und stimmt. Alle Zeilenangaben beziehen sich auf diesen Commit. Dateinamen ohne Pfad liegen unter `avereth-engine/src/` oder `src/v4/`; `commands.js` meint `src/v4/commands.js`.
- **Belege:** Codeanalyse auf einer losgelösten lokalen Kopie von .270 und des UI-01-Prototyps, Offline-Gegenproben und Messungen (§12). Aussagen sind als **nachgewiesen** (am Code, an Originaldaten oder durch einen Lauf belegt) oder **erwartet** gekennzeichnet, wo es darauf ankommt.
- **Freigaben:** Jede Etappe braucht einen eigenen ausdrücklichen Implementierungsauftrag. Vorher folgen der unabhängige GPT-Gegenreview dieses Plans und die Nutzerentscheidung über F1–F12.
- **Stand 29.11.2026 (Nachtrag):** Der GPT-Gegenreview liegt vor, F1–F12 sind entschieden, und der Nutzer hat die vollständige etappenweise Implementierung **E0–E10** (Meilensteine M1–M5) in einem Auftrag freigegeben. Beschlüsse, Präzisierungen GPR1–GPR5 und Abgrenzung: **§3a**. Die Freigabezeile oben ist damit für E0–E10 erfüllt; E11 bleibt unbeauftragt.

## 2. Kurzfassung

1. **Eine technische Grundlage für alle Pakete.** Jede Bedienfläche zeigt nur Zustand aus dem gefalteten Eventlog und schickt Spielerentscheidungen über genau eine Sendestrecke: den vorhandenen Composer mit geprüfter, revisionsgebundener Auswahl. Es gibt keine zweite Zustandsbank, keinen neuen Buchungsweg und keinen zusätzlichen Modellpflichtaufruf.
2. **Drei Eingabewege, bewusst gewählt.** Systemaktion (kein Modellaufruf), typisierter Zug (kein Planner) und Freitext (wie bisher). Der größte Zeithebel liegt nicht beim Planner, sondern darin, reine Verwaltung als Systemaktion laufen zu lassen (§7, F2).
3. **Erstes Produktpaket (E1):** Wege & Ziele mit typisierter Reiseauswahl, `#go` für alle zulässigen Ziele, kombinierter Rückweg aus dem Dungeon, ein Stealth-Schalter, „Kampf beginnen“ und das R3-Paket mit D9. Die Abnahmematrix wächst von 29 auf 46 Fälle.
4. **Empfohlene Reihenfolge danach:** Fundament und Anzeige zuerst (Designsystem, gemeinsame Projektion, Statusleiste und Tabs, Zugkarte, Hintergründe), dann die typisierten Aktionen in drei Schritten, dann Dungeonkarte und NPC-/Partyfläche. Die Anzeige-Etappen ändern weder Handler noch Prompts und lassen Replay-Fingerprints unberührt.
5. **Fünf spielbare Meilensteine** mit persönlichem Test (M1–M5) statt eines Tests je technischer Etappe.
6. **Zwölf offene Fragen** in einer Vorlage. Nur F1 berührt E1 und blockiert es nicht.

| Etappe | Inhalt | Meilenstein |
|---|---|---|
| E0 | UI-0: Host-Basis SillyTavern 1.19.1 | Vorbedingung |
| E1 | UI-1: Wege & Ziele, R1, R3 mit D9–D11 | **M1** |
| E2 | UI-D: Designsystem, Restyle, gemeinsame Projektion | |
| E3 | UI-H: Statusleiste und Tab-Hub (Layout A) | |
| E4 | UI-2: Zugkarte | |
| E5 | UI-4: Hintergründe | **M2** |
| E6 | UI-3a: Aufträge, Gildenbrett, Rast bis zum Morgen | |
| E7 | UI-3b: Inventar, Ausrüstung, Boden | **M3** |
| E8 | UI-3c: Charakterentwicklung, Lernen, Umgebung, Zahlungskarte | |
| E9 | UI-5: Dungeonkarte | **M4** |
| E10 | UI-6: NPC- und Partyfläche | **M5** |
| E11 | optional: Charaktererstellung über Auswahlkarten | |

## 3. Verbindliche Entscheidungen D1–D11

Zwischen Nutzer, GPT und Claude abgestimmt; nicht erneut zur Diskussion gestellt.

| # | Entscheidung | Umsetzung im Plan |
|---|---|---|
| D1 | Ausschließlich Layout A; Layout B entfällt | §6.4; keine Breitenumschaltung, kein Seitenpanel, Einstellung `uiLayout` entfällt |
| D2 | Ein Bronze-/Gold-Designsystem auf warmem dunklem Grund; Prototyp als Gestaltungsgrundlage | §6.3 |
| D3 | Sofortaktion oder Entwurf nach Art der Handlung; keine pauschalen Bestätigungen | §5.3; Sendeart je Aktion im Aktionskatalog |
| D4 | `#go` für alle zulässigen bekannten Ziel-IDs; gemeinsame Zielvalidierung mit der typisierten Auswahl | §6.2, Fachplan E1 §3.3 |
| D5 | Zugkarte nur bei Änderungen oder wichtigen Hinweisen | §6.5 |
| D6 | Automatische Hintergründe mit manuellem Vorrang | §6.7 |
| D7 | Erstes Produktpaket: UI-1, die nötigen Designbausteine und User20 R1 | E1 |
| D8 | User20 R3 im selben Produktbuild wie UI-1 | E1, Fachplan §4 |
| D9 | Nach erfolgreichem Ausweichen vor einer Falle geht die autorisierte Reise weiter, sofern keine neue Spielerentscheidung nötig ist; weitere Gefahren bleiben wirksam | **beschlossene spätere Kanonänderung.** Im Kanon als [GEPLANT] vermerkt; der geltende Kanon wird erst mit dem freigegebenen Produktpaket angepasst. Fachplan §4.4 |
| D10 | Kombinierte Dungeon-Rückreisen schon mit UI-1; die bestehende Wegprüfung bleibt maßgeblich; die UI verrät keine verborgenen Gefahren | Fachplan §3.2 |
| D11 | Ein Stealth-Schalter: lokal und im Dungeon „Leise gehen“ (`scope: action`), über Land „Leise ankommen“ (`scope: destination`) | Fachplan §3.4 |

## 3a. Implementierungsauftrag vom 29.11.2026: F1–F12 und GPT-Präzisierungen GPR1–GPR5

**Auftrag:** vollständige etappenweise Umsetzung E0–E10 mit den Meilensteinen M1–M5 (vorgesehene Builds .271–.275) auf `experiment/211-openrouter-helper-single-runner`. Nach bestandener technischer Abnahme einer Etappe geht die Arbeit ohne erneute Freigabe zur nächsten. Nicht enthalten: E11, natürliche kostenpflichtige Modellserien, Produktmerge, Installation im persönlichen Profil. Der abschließende unabhängige GPT-Gegenreview und die persönliche Spielfreigabe bleiben eigene Schritte. D1–D11 (§3), F1–F12 und GPR1–GPR5 sind verbindlich und werden nicht erneut zur Abstimmung gestellt.

**Entscheidungen F1–F12** (Optionen in der [Entscheidungsvorlage](AVERETH_UI_ENTSCHEIDUNGSVORLAGE_OFFENE_FRAGEN.md)):

| # | Entscheidung |
|---|---|
| F1 | PULSE auf dem kombinierten Dungeon-Rückweg: bestehende Regel (`dungeon_leg`) bleibt; im persönlichen Spieltest beobachten. Keine Änderung der PULSE-Balance. |
| F2 | Sichere reine Verwaltungsaktionen laufen ohne Narration, Planner und Extraktion: Ausrüsten, Ausrüstung ablegen, freie Bodenobjekte aufnehmen, Gegenstände fallen lassen, gewöhnliche Heilmittel und Nahrung außerhalb des Kampfes, Attributpunkte. **Nicht** pauschal als Systemaktion: Übergaben mit NPC-Beteiligung, Handel, Skill Stones, Return Stones, Lernen, Training, Hindernisse und andere Handlungen mit relevanter Weltreaktion. Rast behält ihre PULSE- und Zeitregeln. Der Freitextweg bleibt für sämtliche Handlungen. |
| F3 | Die Kampfbedienung bleibt in der letzten aktiven Kampfnachricht; der Aktionsbereich erhält im Kampf keine zweite Kampfsteuerung. |
| F4 | Charakter-, Welt- und Party-HUDs bleiben vorerst erhalten und standardmäßig eingeklappt; ältere werden dezenter und mit Zeitstand gezeigt. Keine vorzeitige Entfernung; über eine Ausblendoption wird nach persönlicher Spielerfahrung entschieden. |
| F5 | Neue typisierte erzählerische Aktionen nutzen standardmäßig `hud_roleplay` ohne Planner; der gemischte Modus bleibt wählbar. Kampf- und Handelseinstellungen bleiben unverändert. |
| F6 | Zugkarte: Klartext und wichtige tatsächliche Zahlen direkt sichtbar (insbesondere Schaden, Erholung, Zeit, XP, Münzen); Würfe, Chancen abgeschlossener Proben und technische Details aufklappbar. |
| F7 | Hintergründe nach vollständigem Vorschlag: manueller Vorrang, Tageszeitvarianten (Tag, Abend, Nacht), Ortsfunktionen aus der vorhandenen Gewerbezuordnung (Option b), kampagnenspezifische Zuordnung generierter Orts-IDs. |
| F8 | Dungeonkarte schematisch, ausschließlich bekannte Abschnitte, Räume und Verbindungen mit spielerbekannten Anmerkungen; keine verborgenen Gefahren, keine erfundene Geometrie. |
| F9 | NPC-Karten nur mit Spielerwissen wie HUD und `#npc`; NPC-Autonomie bleibt vollständig. |
| F10 | Charaktererstellung später und optional; E11 ist nicht Teil dieses Auftrags. |
| F11 | Zielgeräte: Desktop und schmale Fenster ab 760 px; kleinere Fenster möglichst funktionsfähig, keine eigene Smartphone-Optimierung. |
| F12 | E0 vollständig gegen ST 1.19.1 abnehmen, danach 1.19.1 als technische Testbasis. Das persönliche ST-Profil wird nicht verändert. |

**Präzisierungen aus dem unabhängigen GPT-Gegenreview (Bestandteil des Auftrags):**

| # | Präzisierung | Wirkt auf |
|---|---|---|
| GPR1 | **Fallen entlang tatsächlich durchlaufener Wege.** Jede Falle ist eindeutig ihrem Raum oder Übergang zugeordnet; mehrere Fallen im selben Raum und Fallen an Übergängen werden in Wegreihenfolge geprüft. Dieselbe Falle wird bei mehreren GO-Etappen eines Zuges nicht doppelt geprüft. Fallen hinter einem tatsächlichen Halt werden weder gewürfelt noch gebucht. Fallenfolgen werden nur bei bestätigtem Durchgang gebucht; die bloße Autorisierung eines Ziels beweist keine Passage, und keine unbestätigte Zwischenbewegung wird erfunden. | E1 (Fachplan §4.4) |
| GPR2 | **Mechanischer Halt.** Ein feststehender Halt begrenzt nicht nur die Narrator-Anweisungen, sondern auch spätere Befehle und Buchungen desselben Zuges: Zahlungen, Besitzübertragungen, Questabgaben und weitere Reiseetappen. Vorbild ist das Verhalten bei unterbrochener Rast. Keine vor der Narration gebuchte Folgehandlung hinter einem feststehenden Halt. | E1 |
| GPR3 | **Zielmenge und Darstellung.** Die vier Ziele des kombinierten Rückwegs sind eine Darstellungsgrenze, keine mechanische. Weitere zulässige Ziele aus den beschlossenen Quellen sind unter „Mehr“ erreichbar, und `#go` lehnt kein zulässiges Ziel ab, nur weil es nicht sichtbar ist. Verborgene Fallen und Gefahren beeinflussen weder Zielmenge noch Reihenfolge, Beschriftung oder Sperrzustand. | E1 (Fachplan §3.2) |
| GPR4 | **Revisionssichere Projektion.** Gültigkeit nicht allein nach Chatlänge und letzter Nachricht: tatsächliche Record- und Revisionsänderungen invalidieren, auch mitten in einem langen Chat. Fortsetzbarer Fold nur auf nachweislich gültigen Präfixen; fehlerhafte Präfixe werden nicht fortgesetzt; bei Unsicherheit wird vollständig neu gefaltet. Der autoritative Spielzug bleibt unabhängig vom UI-Cache. | E2 (§5.4) |
| GPR5 | **Systemaktionen und Nebenwirkungen.** Gleiche unmittelbare Handlerbuchung ist nicht automatisch ein gleicher Spielzug. Je neuer Systemaktion geprüft: Ressourcen und Inventar, Zeit und PULSE, Auftrags- und Lernfortschritt, NPC-Autonomie, nachgelagerte Welt- und Wachstumsverarbeitung, Speichern, Reload und Revision. Nur Handlungen, deren vollständige Wirkung ohne Modellverarbeitung fachlich korrekt ist, werden schnelle Systemaktionen. Erfolgreiche, abgelehnte und teilweise ausgeführte Systemaktionen sind in der UI unmittelbar verständlich. | E6–E8 |

**Kanon:** Angepasst wird nur, was als beschlossene fachliche Änderung tatsächlich umgesetzt ist, insbesondere D9 (mit E1) und F2 (mit E7/E8). Abnahmeberichte der Meilensteine liegen unter `recherche/abnahme_271/` bis `recherche/abnahme_275/`.

## 4. Leitregeln und Zuständigkeiten

**Leitregeln für jede Fläche** (Nutzerentscheidung vom 29.11.2026, [ST-UI-Analyse](ST_UI_HUD_REISEN_ANALYSE_20261129.md)):

1. Nur wo handlungsfähig; bekannte Sperren mit Grund statt stillem Verstecken.
2. Zugeklappt mit Einzeiler, ein offenes Hauptpanel, höchstens sechs bis acht Hauptaktionen, Rest unter „mehr“ oder Suche.
3. Nichts doppelt: Anzeige zeigt Zustand, Panels zeigen Handlungen.
4. Öffnen, Lesen, Wählen und Abbrechen ändern nie das Spiel und lösen nie einen Aufruf aus.
5. Freitext bleibt jederzeit vollwertig.
6. Spielspaß, natürliche Handlungsfreiheit und konsistenter Zustand gehen vor vollständiger Typisierung.

**Zuständigkeiten (Architektur A bleibt):**

| Schicht | darf | darf nicht |
|---|---|---|
| **UI** (`src/ui/**`, Composer) | gefalteten Zustand lesen, Auswahl anbieten, Entwurf anlegen, über den Composer senden | Ereignisse erzeugen, Zustand speichern, Modelle aufrufen, verborgene Daten lesen |
| **Host** (`index.js`, `host.js`, `action_persistence.js`, `revisions.js`) | Eingabe an den Spielerzug binden, Revisionen und Speichern führen, Sperren melden | Spielregeln entscheiden |
| **Engine** (`src/v4/**`, `engine.js`, `state.js`) | Auswahl prüfen, Befehle ausführen, Ereignisse buchen, Zustand falten | sich auf UI-Annahmen verlassen: jede Auswahl wird beim Senden neu geprüft |
| **Planner** | Freitext und im gemischten Modus die Zusatzhandlungen deuten | Ziel, Art oder Bedingungen einer typisierten Auswahl ändern |
| **Narrator** | innerhalb der bestätigten Mechanik erzählen | – (unverändert) |
| **Extractor** | erzählte Weltfolgen melden | – (unverändert) |
| **Helfer** (`party_decision`, Brett, Forge) | NPC-Entscheidung, Tagesbrett, Benennung | durch einen Klick ersetzt werden |

## 5. Gemeinsame technische Grundlage

### 5.1 Bestand, auf dem alles aufbaut (nachgewiesen)

- **Zustand:** `foldChat(chat, end)` (`host.js:96`) faltet die aktiven Nachrichten von vorn. Ein defekter Fold blockiert jeden autoritativen Schritt (`foldBlock`, `host.js:148`).
- **Records:** Der Spielerzug trägt Plan, Autorisierung und Ereignisse vor der Erzählung (`outcome.auth.gos`, `conditionals`, `resolutions`). Die Antwort trägt die gebuchten Weltfolgen, Ablehnungen, den Stand des Weltabgleichs und das gespeicherte Anzeige-Markup (`panel`, `hud`). Das HUD unter einer älteren Antwort ist also der gespeicherte Stand von damals.
- **Eine Sendestrecke:** `installActionComposer` (`action_composer.js:11`) hält je Chat einen Entwurf mit `base_revision`, reserviert ihn beim Senden, bindet ihn an genau die entstandene Spielernachricht und speichert (`:383–415`).
- **Auswahlprüfung:** `validateActionSelection` (`action_input.js:82`) prüft beim Wählen und der Laufzeitpfad erneut vor der Ausführung (`runtime.js:904–912`). Eine veraltete Auswahl wird ohne Zug abgelehnt („Die Welt hat sich seit der Auswahl geändert“).
- **Sperren:** `actionView()`/`actionBlocked()` (`index.js:124`, `:159`) über `actionStatusView` (`action_status.js:2`): unbekannter Remoteabschluss, offene Speicherung, laufender oder fehlgeschlagener Weltabgleich, unbestätigte Erzählung, geänderte gebuchte Eingabe. Dazu `generating` im Composer.
- **Kosten heute:** Der Composer bekommt seinen Zustand als `()=>foldChat(ctx().chat).state` (`index.js:953`). Jeder Aufruf von `state()` ist ein voller Fold, und `actionPrefix` (`action_input.js:23`) serialisiert für jeden Revisionsstempel den ganzen Chat. Ein abgeschlossener Freitextzug faltet den Chat zwölfmal. Es gibt keinen Zwischenspeicher für den Zustand. Messwerte in §7.
- **Ausfälle des Folds:** Die Oberfläche liest nur `state` und beachtet `failures` nicht; den Block prüft allein der Zugpfad.

### 5.2 Modulzuschnitt

```text
avereth-engine/
  style.css                     1 Tokens · 2 Bausteine (.av-*) · 3 Flächen · 4 Regeln für gespeichertes Altmarkup
  src/v4/travel_options.js      Zielquelle (auch vom Laufzeitpfad für #go genutzt)
  src/action_input.js           Tabelle der Auswahltypen (§5.3)
  src/action_composer.js        Entwurf, Bestätigung, Senden, Bindung: die eine Sendestrecke
  src/ui/projection.js          gemeinsame Zustandsprojektion (§5.4)
  src/ui/model/*.js             reine Funktionen ohne DOM: status, travel, quests, inventory, present, party,
                                turn_changes, background, dungeon_map
  src/ui/view/*.js              DOM: components, hub, panes/*, turncard, background_layer, dungeon_map_svg
```

Zwei Regeln, die ein Test durchsetzt:

- **Lesegrenze:** Module unter `src/ui/` importieren keine schreibenden Funktionen (`applyEvent`, Ereigniserzeugung, Speichern) und keine Funktionen, die Verborgenes preisgeben (`firstStop`, `pendingSpring`, `trackOf`/`trackLength`, `aheadEvents`, Kataloge mit `hidden` oder `extractor`). Ein Node-Test liest die Import-Zeilen und prüft sie gegen eine Erlaubnisliste.
- **Modell vor Ansicht:** Was eine Fläche zeigt, berechnet eine reine Funktion aus `(state, content)`. Sie läuft in Node gegen archivierte Spielstände; die Ansicht setzt nur Markup.

### 5.3 Typisierte Aktionen: eine Tabelle, drei Wege, drei Sendearten

**Eine Tabelle der Auswahltypen.** Mit E1 bekommt `action_input.js` eine Tabelle `Typ → {Felder, Prüfung, Absenkung, Bindungsfelder, hostgeführt}`. `go` ist der erste Eintrag. Die vorhandenen Kampf-, Handels- und Auftragstypen bleiben in ihrem bewährten Code und werden nicht zwangsweise umgezogen. Alle späteren Typen (Aktionskatalog) kommen nur noch über die Tabelle dazu.

**Hostgeführte Typen.** Bei `trade.*` und `go` bestimmt der Host die Einzelheiten (Menge und Preis bzw. Tor, Eintritt, Stealth). Im gemischten Modus bindet der Planner nur die Stelle im Plan; der Host setzt danach seinen geprüften Befehl ein und behält `seq` und `needs`. Diese Rückübernahme entsteht in E1 einmal für alle hostgeführten Typen (`runtime.js:486–497`).

**Drei Wege** (Kosten in §7):

| Weg | wofür | Beispiel |
|---|---|---|
| Systemaktion | reine Verwaltung ohne Weltreaktion; derselbe Handler über `native_actions.js` | Ausrüsten, Rast, Attributpunkte |
| Typisierter Zug | Handlungen mit Weltreaktion; `action_input`, Standard „Text ist nur Rollenspiel“ | Reise, Kampf, Abgabe |
| Freitext | alles Deutungsbedürftige; im gemischten Modus zusammen mit einer Auswahl | Gespräch, Verhandlung, Suche |

**Drei Sendearten (D3):** *sofort* (gesendet, wenn das Eingabefeld leer ist, wie heute „Annehmen“), *Entwurf* (Chip und bewusstes Senden), *Bestätigung* (zweiter Schritt in derselben Zeile, nur bei Verlust von Besitz oder Geld oder endgültiger Charakterentscheidung).

**Eine Funktion für alle Panels.** Jede Fläche übergibt dem Composer eine Aktionsbeschreibung `{label, sub, tags, disabled?, send, confirm?}` mit `send` als Systembefehl, Auswahl oder Textentwurf. `propose()` im Composer prüft einheitlich: Sperren, laufende Erzählung, vorhandener Entwurf oder Text, Gültigkeit der Auswahl, Revisionsstempel, gegebenenfalls Bestätigung. Damit gelten Doppelsende-Schutz, Revisionsbindung und Sperrtexte für jede neue Fläche ohne eigenen Code.

### 5.4 Gemeinsame Zustandsprojektion und Cache

**Ziel:** Statusleiste, Panels, Zugkarte, Hintergrund und Karte lesen denselben einmal gefalteten Zustand. Es bleibt bei einer Wahrheit: Die Projektion ist ein Zwischenspeicher des Folds, keine zweite Zustandsbank. Der autoritative Zugpfad faltet weiter selbst (`prepareGenerationAsync`), und jede Auswahl wird dort neu geprüft.

**Schnittstelle (`src/ui/projection.js`):**

| Funktion | liefert |
|---|---|
| `current(chat)` | Zustand, Fehler und Schlüssel des Chatkopfs, zwischengespeichert |
| `turn(chat, antwortIndex)` | das kleine Änderungsmodell eines Zuges (für die Zugkarte), zwischengespeichert |
| `invalidate(abIndex)` / `invalidate('all')` | verwirft Zwischenstände ab einer Nachricht |
| `verify(chat)` | Prüfmodus: vergleicht mit einem vollen `foldChat` und meldet jede Abweichung |

**Aufbau:**

1. **Gültigkeit.** Ein Stand gilt bis zur nächsten Invalidierung. Invalidiert wird überall dort, wo der Host Records oder Revisionen ändert: Chatwechsel (alles), Edit, Swipe, Löschen und `MESSAGE_UPDATED` (ab der Nachricht), gebuchter Spielerzug, eingegangene Antwort, abgeschlossener oder fehlgeschlagener Weltabgleich, Systemaktion (ab dem letzten Spielerzug). Zusätzlich vergleicht jeder Lesezugriff eine billige Kopfprobe: Chat-Identität, Länge und von der letzten Nachricht Text-Hash, Swipe-Nummer, Ereigniszahl und Stand des Weltabgleichs. Eine verpasste Invalidierung führt so zu einem neuen Fold, nicht zu einer falschen Anzeige.
2. **Was gehalten wird.** Der Kopfzustand mit Fehlern und Ausfällen des Folds, der Zustand vor dem letzten Spielerzug und der je Stand einmal berechnete Revisionsstempel. `actionPrefix` bleibt in seiner Definition unverändert, wird aber nicht mehr bei jedem Neuzeichnen berechnet. Regelmäßige Stützpunkte braucht es nicht, weil ein voller Fold auch bei 843 Nachrichten unter 30 ms bleibt (§7). Für Zugkarten wird nicht der Zustand aufbewahrt, sondern nur das fertige Änderungsmodell.
3. **Fortsetzbarer Fold.** `foldChat` bekommt einen optionalen Startpunkt `{state, index}` und läuft sonst unverändert. Der autoritative Pfad ruft weiter ohne Startpunkt. So gibt es keine zweite Fold-Schleife, die auseinanderlaufen könnte. Die vorhandene Funktion `fold(events, base)` (`state.js:62`) eignet sich dafür nicht: Sie bricht beim ersten fehlerhaften Ereignis ab, während `foldChat` es überspringt.
4. **Zustand ist nur lesbar.** Der gefaltete Zustand teilt an zwei Stellen Arrays mit den Records (`searches[].focus`, `dungeons[id].deferred`; gemessen). Zwischenstände werden deshalb mit `structuredClone` kopiert, und keine Fläche verändert einen Zustand.
5. **Prüfmodus.** In allen Node-Tests und ST-Smokes läuft `verify` mit. Ein Regressionstest fährt alle archivierten Chats Nachricht für Nachricht durch und vergleicht Projektion und vollen Fold.

**Nutzen für andere Panels:** Jeder Neuaufbau des Hubs, der Reiseoptionen, der Anwesenden und des Hintergrunds braucht keinen eigenen Fold mehr. Auch der Composer selbst liest ab E2 aus der Projektion.

**Warum schon in E2:** E3 bis E5 und alle Panels hängen davon ab. In E2 gibt es noch keine neue Fläche, also lässt sich der Cache in einem Build allein gegen den vollen Fold abnehmen.

### 5.5 Lebenszyklus und Sperren

| Ereignis | Verhalten jeder Fläche |
|---|---|
| Edit einer Spielernachricht | Projektion ab dort verworfen; Entwurf verfällt über `base_revision`; Zugkarte des betroffenen Zuges entfällt, bis neu gespielt ist |
| Swipe, Regenerate | nur die aktive Revision zählt; Zugkarte und Hintergrund folgen ihr; der PULSE- und Fallenwurf bleibt derselbe (am Spielerzug gebunden) |
| Löschen | Projektion ab dort verworfen; Panels zeigen den neuen Kopf |
| Reload | nichts wird aus dem Entwurf erraten: nur eine exakt gespeicherte Reservierung wird zu Ende gebunden (`action_composer.js:420`); alle Anzeigen entstehen neu aus dem Fold |
| Chatwechsel | Entwürfe sind je Chat getrennt (`originKey`); offenes Panel und Filter werden zurückgesetzt; Hintergrund folgt dem neuen Chat |
| Erzählung läuft | Panels lesbar, Aktionen gesperrt mit „Erzählung läuft.“ |
| Weltabgleich läuft oder fehlgeschlagen, Speicherung offen, Remoteabschluss unbekannt | Aktionen gesperrt mit dem Text aus `actionStatusView`; die Zugkarte zeigt „Weltabgleich läuft“ bzw. „fehlgeschlagen“ |
| Defekter Fold | heute blockiert nur der Zugpfad (`foldBlock`), die Oberfläche bemerkt ihn nicht. Neu: Die Projektion liefert die Ausfälle mit, `propose()` lehnt jede Aktion mit dem Hinweis des Hosts ab |
| Systemaktion (`#rest`, `#party …`) | heute wird der Composer danach nicht neu gezeichnet (`index.js:481–490`, am Code gelesen). Neu: Auch dieser Pfad invalidiert die Projektion und zeichnet Statusleiste und Panel neu |
| Ältere Nachrichten | reine Ansicht; Knöpfe in älteren Kampf- und Brettnachrichten sind keine Eingabefläche (`action_composer.js:177`) |

Neue Flächen bauen keine eigenen Sperren, sondern nutzen `propose()` (§5.3).

### 5.6 Prompt- und Aufrufneutralität

- E2 bis E5, E9 und E10 ändern keinen Handler und keinen Prompt. Ihre Replay-Fingerprints bleiben unverändert; das ist Abnahmekriterium.
- E1 ändert Fassungen vorhandener Narrator-Zeilen (R3a, D9) und fügt dem Planner einen Satz zur Bindung der Reiseauswahl hinzu. Die Revisionszeile des Narrator Contract wird angehoben.
- E6 bis E8 fügen keinen Prompttext hinzu: Die neuen Auswahltypen haben dieselben Felder wie ihre Planner-Befehle und nutzen die vorhandene allgemeine Bindungszeile.
- Keine Fläche erzeugt einen Modellaufruf durch Öffnen, Lesen, Wählen oder Abbrechen. Alle Smokes prüfen den Zähler der Provideraufrufe.

### 5.7 Spielmechanisch relevante Punkte

Ausdrücklich gekennzeichnet, damit sie nicht als Nebenfolge einer Oberfläche durchrutschen:

| # | Punkt | Art | Etappe |
|---|---|---|---|
| M1 | D9: vermiedene Falle hält den Weg nicht mehr an | Kanonänderung, beschlossen | E1 |
| M2 | Erzählte Minuten jenseits eines Halts werden nicht gebucht (`past_stop`) | Zustandsintegrität | E1 |
| M3 | Ein per ID benanntes Feature eines anderen Orts wird nicht kopiert (`elsewhere`) | Zustandsintegrität | E1 |
| M4 | D4: `#go` erreicht ohne Planner alle zulässigen bekannten Ziele; der GO-Handler prüft unverändert | größere Reichweite des Kontrollkanals | E1 |
| M5 | D10: kombinierter Rückweg ist nach bestehender Regel ohne PULSE-Fenster | bestehende Regel, bequemer erreichbar (F1) | E1 |
| M6 | D11: der Host setzt den Stealth-`scope`; über Land heißt Stealth „leise ankommen“ | Festlegung der Bedeutung | E1 |
| M7 | Im gemischten Modus kann der Planner Ziel, Tor, Eintritt und Stealth einer Reiseauswahl nicht ändern | Spielerhoheit | E1 |
| M8 | Verwaltung als Systemaktion: keine Erzählung, kein PULSE-Wurf in diesem Zug; typisiertes Aufnehmen berührt Kanon §9 | Bedienweg, braucht F2 | E7, E8 |
| M9 | „Geben“ bucht bei anwesendem Empfänger sofort, ohne Annahmeprüfung des NPC | Bestand; die UI ändert es nicht, macht es aber per Knopf erreichbar und verlangt deshalb eine Bestätigung | E7 |
| M10 | Rast „bis Tagesanbruch/Morgen“ nutzt die vorhandenen Engine-Zeiten 06:00 und 08:00 | keine neue Regel | E6 |
| – | UI-D, UI-H, UI-2, UI-4, UI-5, UI-6 | reine Anzeige und Bedienung, keine Mechanik | E2–E5, E9, E10 |

## 6. Die Pakete

### 6.1 UI-0 – SillyTavern-Kompatibilität

- **Stand (nachgewiesen im UI-01-Bericht):** ST 1.19.1 mit unverändertem .270: `native_world` 31/31, Revisions-Smoke im Browser 313/313. Die übrigen Smokes liefen auf 1.19.1 noch nicht.
- **Heute genutzte Host-Schnittstellen (.270):** Ereignisse `CHAT_CHANGED`, `MESSAGE_RECEIVED`, `MESSAGE_SENT`, `MESSAGE_EDITED`, `MESSAGE_SWIPED`, `MESSAGE_DELETED`, `MESSAGE_UPDATED`, `GENERATION_STARTED/AFTER_COMMANDS/ENDED/STOPPED`, `CHAT_COMPLETION_SETTINGS_READY`, `STREAM_TOKEN_RECEIVED`; der Generate-Interceptor; DOM-Anker `#send_form`, `#send_textarea`, `#send_but`, `#chat .mes[mesid] .mes_text`, `#bg1`; `extra.display_text`; `chatMetadata` (lesend für die Hintergrundsperre, schreibend nur für die vorhandene Eingabereservierung); `saveChat`, `reloadCurrentChat`, `generate`, `saveSettingsDebounced`.
- **Neu ab E4:** `CHARACTER_MESSAGE_RENDERED` und `USER_MESSAGE_RENDERED`, damit die Zugkarte nach jedem Rendern wieder eingesetzt wird. .270 nutzt diese Ereignisse nicht.
- **Vorbehalt:** Reihenfolge und Verhalten der ST-Ereignisse sind hier aus dem Avereth-Code gelesen, nicht am ST-Quelltext geprüft. Die Vertragsprobe aus E0 belegt sie im Browser.
- **Nicht genutzt und nicht geplant:** MessageFormatter, Quick Replies, Function Calling, Tracker-Erweiterungen, Popup-API (Bestätigungen stehen in der Auswahlzeile).
- **Neu in E0:** eine kleine Host-Vertragsprobe, die genau diese Anker und Ereignisse im isolierten ST prüft. Sie meldet früh, wenn ein ST-Update eine Annahme bricht.
- **Persönliches Profil:** wird nicht angefasst. Umstellung auf 1.19.1 ist eine Nutzerentscheidung (F12).

### 6.2 UI-1 – Wege & Ziele mit User20 R1 und R3

Vollständig im [Fachplan der Etappe 1](AVERETH_UI1_FACHPLAN_ETAPPE1_D8_D11_R1_R3.md) auf Grundlage des [Abnahmeplans](AVERETH_UI1_ENTSCHEIDUNG_UND_ABNAHMEPLAN.md). Kernpunkte:

- gemeinsame, rein lesende Zielquelle; typisierte Auswahl `go`; `#go` über dieselbe Menge; Entwurf und bewusstes Senden; Standard „Text ist nur Rollenspiel“; gemischter Modus mit Rückübernahme; keine doppelten GO;
- kombinierter Rückweg mit höchstens vier Zielen aus vorhandenen Quellen; nie ein Hinweis auf verborgene Gefahren;
- Tor, Eintreten und Gebühr getrennt; Party folgt oder wartet ohne Zustimmung per Klick; ein Stealth-Schalter;
- „Kampf beginnen“ statt „Weitere Aktionen / Ziele“; Zielwahl greift nie an;
- R3: widerspruchsfreie Anweisungen beim Halt, Zeit nur bis zum Halt, Feature-Identität vor Namensgleichheit, D9 mit mehreren Fallen, keine Abgabe ohne Ankunft, keine Zeit je Raum.

### 6.3 UI-D – Einheitliches Designsystem

**Grundlage:** Tokens und Bausteine des Prototyps (D2), ohne Webfonts und ohne CDN.

| Bereich | Festlegung |
|---|---|
| Farben | Tinte `--av-ink`/`-dim`/`-faint`; Flächen `--av-panel`/`-2`/`-3` (deckend 94–96 %, damit Hintergrundbilder die Lesbarkeit nie berühren); Linien `--av-line`/`-strong`; Akzente Gold, Bronze, Leder |
| Ressourcen | HP rot, MP blau, STA grün, XP gold; immer mit Zahl und Beschriftung, nie nur Farbe |
| Zustände | gut, schlecht, Warnung, Hinweis, gedämpft; „gehört“ gestrichelt; „Dungeon“ rot; „Auftrag/Ziel“ gold |
| Typografie | Fließtext in der ST-Schrift; Titel in Systemserifen; Zahlen tabellarisch; Größen relativ zur ST-Schrift |
| Rahmen und Abstände | Radius 8/5 px; 1-px-Linie; ein Abstandsraster; Schatten nur für das offene Panel |
| Symbole | wenige Unicode-Zeichen je Tab und Änderung, immer mit Text oder `aria-label` |
| Balken | HP, MP, STA, XP als `role="meter"` mit Wertattributen |
| Bausteine | Panel, Karte (Option, Auftrag, Person, Gegenstand), Tab, Auswahl-Chip, Änderungs-Chip, Tag, Badge, Knopf (Standard, leise, klein, Senden), Feld, Liste, Hinweiszeile, Bestätigungszeile, Aufklapper, Leerzustand |
| Auswahl und Fokus | `aria-pressed` mit Goldkante und innerem Schein; Fokus als doppelter Ring; beides unabhängig vom ST-Theme |
| Deaktivierte Aktionen | 45 % deckend, `disabled` plus sichtbare Grundzeile (nicht nur Tooltip). Gezeigt wird eine gesperrte Aktion nur, wenn sie in der Lage naheliegt und der Grund Spielerwissen ist; sonst erscheint sie nicht |
| Aktuell und historisch | Aktuell ist nur, was über der Eingabe steht. Markup in Nachrichten ist Verlauf: ab der vorletzten Antwort gedämpft und mit Zeitstand; Knöpfe in älteren Nachrichten sind inaktiv |
| Fenstergrößen | ab 1100 px volle Zeilen; 760–1100 px Statusleiste zweizeilig; unter 760 px Tabs nur als Symbole; das offene Panel höchstens 46 % der Fensterhöhe mit eigenem Scrollen; das Eingabefeld wird nie verdeckt |
| Tastatur | Tab-Reihe als `tablist` mit Pfeiltasten; Esc schließt das Panel und gibt den Fokus zurück; jede Aktion ohne Maus erreichbar; keine globalen Tastenkürzel, die ST belegen |
| Bewegung | 140 ms Einblenden; `prefers-reduced-motion` schaltet ab |

**Flächen im Restyle (E2), ohne Änderung an Markup und Mechanik:** Charakter- und Welt-HUD, System- und Zugpanel, Kampf-HUD mit Ziel- und Fähigkeitswahl, Gildenbrett, Handel, Party, Rast, Zahlungskarte, Zielrückfrage, Statuszeile.

**Gespeichertes Altmarkup:** Das HUD-Markup älterer Antworten liegt in den Records. Das Restyle greift deshalb nur über die vorhandenen Klassen (auch mit dem `custom-`-Präfix von ST). Records werden nicht umgeschrieben; neues Markup kommt nur additiv und nur in neuen Records.

**Schon in E1 eingeführt und danach unverändert weiterverwendet:** Tokens, Optionskarte, Tag, Auswahl-Chip, Fokus- und Sperrzustand, Panelrahmen. Sie hängen an der Klasse `.av-ui`, nicht an der Lage im Composer, und überstehen den Umzug in den Hub (E3) ohne Änderung.

**Kleine Fehler, die E2 mitnimmt:** Party-Einladeliste zeigt unbenannte Personen als „null“ (`ui_party.js:75`, `party_actions.js:49`; richtige Bezeichnung ist `sceneHandle`); Handel wählt den Gefährten vor (Ursache im Aktionskatalog §3.4).

### 6.4 UI-H – Zentraler Aktionsbereich (nur Layout A)

- **Statusleiste** dauerhaft über der Eingabe: Name, Stufe, Klasse, Rang, Gildenrang; HP, MP, STA, XP als Balken; Münzen; Ort mit Siedlung; Tag, Uhrzeit, Tagesabschnitt (aus `dayPart`, derselben Quelle wie PULSE); Hinweis auf freie Attributpunkte und offene Angebote. Mit Party zusätzlich je Begleiter eine kleine Marke (F4).
- **Eine Tab-Reihe, ein offenes Panel.** Tabs: Wege & Ziele, Aufträge, Anwesende, Inventar, Party, Handel, Rasten, Karte (ab E9), Charakter. Zähler und Aufmerksamkeitsmarken am Tab. Beim Laden ist kein Panel offen; nichts öffnet sich von selbst.
- **Kontext:** Ein Tab fehlt, wenn es ihn in der Lage nicht gibt (Handel ohne Gegenüber, Karte außerhalb eines Dungeons). Er ist gesperrt mit Grund, wenn er nur vorübergehend nicht geht (Kampf, laufende Erzählung).
- **Kampf hat Vorrang:** Im Kampf sind Reise, Rast, Handel und Aufträge gesperrt; die Kampfsteuerung bleibt in der letzten Kampfnachricht (F3).
- **Freitext:** Das Eingabefeld bleibt immer frei. Ein Entwurf steht als Chip in der Auswahlzeile; „Aktion senden“ ist der normale ST-Sendeweg.
- **Keine parallelen Flächen:** „Bekannte Wege“ entfällt mit E1. Rast, Party und Handel werden als dieselben DOM-Knoten mit denselben IDs zu Panels; ihre Logik bleibt. Aufträge, Inventar, Anwesende und Charakter kommen in E3 als Anzeige mit den schon vorhandenen Aktionen; die neuen typisierten Aktionen folgen in E6 bis E8.
- **Platz für die Erzählung:** geschlossen höchstens Statusleiste und Tab-Reihe; offen höchstens 46 % der Fensterhöhe.
- **Bindung:** Alle Aktionen laufen über `propose()` (§5.3); alle Inhalte kommen aus der Projektion (§5.4).

### 6.5 UI-2 – Zugkarte und gemeinsame Zustandsprojektion

**Was die Karte zeigt** (nur wenn es etwas zu zeigen gibt, D5):

| Gruppe | Quelle |
|---|---|
| Ort, Zeit, HP/MP/STA, XP, Stufe, Münzen | Vergleich des Zustands vor der Spielernachricht mit dem nach der Antwort (beide Records gemeinsam) |
| Inventar, Ausrüstung, Fähigkeiten | derselbe Vergleich |
| Auftragsfortschritt und Abgabebereitschaft | Vergleich der Aufträge; `ready`, Status, Zähler |
| Anwesende, neue und gegangene Begegnungen | Vergleich von `scene.present` am selben Ort |
| **Reiseunterbrechung und nicht erreichtes Ziel** | `outcome.auth.gos` des Spielerzugs (Ziel, `stop`) gegen `scene.moved` und die Ablehnungen der Antwort (`type: expected`, `rule: arrival_evidence`; Regeln aus `NOT_ARRIVED_RULES`, `display.js:4`) |
| **Verfallene Konditionale** | `cmd.expired` der Antwort, über `seq` verbunden mit `outcome.resolutions` des Spielerzugs (Art des Schritts) |
| Proben mit Folge | `check.recorded` (Ergebnis im Klartext, F6) |
| Weltabgleich läuft oder fehlgeschlagen | `extraction.status` der Antwort |
| Spielrelevante Ablehnung | `action_error` des Spielerzugs; abgelehnte Zahlung, Kauf, Abgabe, Ankunft im Klartext |
| Technische Einzelheiten | alle übrigen Ablehnungen nur unter „Details (n)“ |

**Abnahmefall User20 M50** (aus den archivierten Records, belegt): Spielerzug mit GO zur Gildenhalle, `stop: l1_s2`, und Abgabe als Konditional; Antwort mit `scene.moved` nach `l1_s2`, Ablehnung `expected/arrival_evidence` für Schritt 2, `cmd.expired` für Schritt 3, `check.recorded` mit Erfolg. Die Karte muss zeigen: Ort „part 2 of level 1“; „Reise unterbrochen: Gildenhalle nicht erreicht“; „Auftrag nicht abgegeben“; „Falle ausgewichen“; die gebuchte Zeit; MP. Der Prototyp zeigte nur Ort, Zeit und MP. Die archivierten .270-Records bleiben Testfall, auch wenn D9 diese Lage im neuen Build seltener macht.

**Regeln:**

- Reine Ableitung: nichts wird gespeichert, kein `display_text` geändert, kein Modell gefragt. Die Karte wird nach dem Rendern in die Nachricht gesetzt und nach jedem Neu-Rendern wieder.
- Sie zeigt Wirkungen, nie künftige Chancen.
- Nur die aktive Revision bekommt eine Karte.
- Das vorhandene Systempanel (UNDERSTOOD, ENGINE REFUSED, NOT ARRIVED) bleibt; die Karte ergänzt es.
- Der Chip „Keine mechanische Änderung“ des Prototyps entfällt.

**Cache:** nach §5.4. Beim Laden entstehen die letzten zwölf Karten in einem Durchlauf; jede neue Antwort kostet einen kleinen Nachfold vom Zustand vor dem Spielerzug.

### 6.6 UI-3 – Weitere mechanische Bedienflächen

Vollständig im [Aktionskatalog](AVERETH_UI3_AKTIONSKATALOG.md): je Aktion Handler, Prüfung, Typ A–D, Zugart und Sendeart. Zuschnitt in drei Etappen:

- **E6:** Brett lesen, Abgabe, Aufgabe, „Zum Ziel“, Rast bis Tagesanbruch oder Morgen, Reihenfolge der Handelspartner.
- **E7:** Ausrüsten und Ablegen, Vergleichstext, erweitertes Benutzen, Aufnehmen, Fallenlassen, Geben.
- **E8:** Attributpunkte, Entwicklungsangebote und Klassenwahl, Skill Stone, Manual und Lehrer, bekannte Hindernisse als Entwurf, Zahlungskarte.

Leitlinie: Keine neue Mechanik für die UI. Jede Aktion nutzt einen Handler, der heute schon bucht. Was eine NPC-Entscheidung oder eine Deutung der Absicht braucht, bleibt Entwurf.

### 6.7 UI-4 – Automatische Hintergrundbilder

- **Quelle:** nur der bestätigte, aktive Ortszustand (`scene.at` der aktiven Revision), nie ein Entwurf und nie inaktiver Verlauf.
- **Kandidatenkette:** nach F7; je Stufe zuerst die Tageszeitfassung (`dayPart`: Tag 6–19 Uhr, Abend 19–22 Uhr, Nacht 22–6 Uhr). Unterwegs zählt auch der Reichshalt (`scene.at` ist das Reich, `scene.place` „On the way to …“) und der benannte Halt aus .270.
- **Kampagnenspezifische IDs:** Orts-IDs aus der Erzählung sind Slugs erzählter Namen und gelten nur in ihrer Kampagne. Eigene Zuordnungen dafür werden mit der Kampagnenkennung (Seed) gespeichert; Lore-Orte und Dungeonabschnitte haben feste IDs und gelten überall.
- **Technik:** eigene Ebene über `#bg1`; nur exakte Dateinamen im ST-Hintergrundordner (`jpg`, `png`, `webp`); ein Bild wird erst nach erfolgreichem Laden gezeigt; fehlt es, gilt der nächste Kandidat, zuletzt keine Änderung.
- **Manueller Vorrang:** eigene Zuordnung je Ort vor jeder Automatik; die ST-Sperre des Chats (`custom_background`) blendet die Ebene aus; wählt der Spieler in ST von Hand einen Hintergrund, tritt die Ebene bis zum nächsten bestätigten Ortswechsel zurück; eine Einstellung schaltet die Automatik ab.
- **Wechsel:** bei bestätigtem Ortswechsel, Wechsel des Tagesabschnitts, Reload, Swipe, Edit, Löschen und Chatwechsel. Kein Zeitgeber.
- **Privat und lokal:** Bilder und Zuordnungen bleiben im Profil des Spielers; nichts davon gelangt ins Repository, in einen Prompt oder zu einem Provider. Geschrieben wird nur in die Erweiterungseinstellungen, und nur auf ausdrückliche Nutzeraktion.
- **Nicht enthalten:** Bildgenerierung, Übermittlung von Bildern an Sprachmodelle, Ambient-Ton.

### 6.8 UI-5 – Dungeonkarte und Orientierung

- **Quelle ist dieselbe wie bei `#map`:** bekannte Räume (`roomKnown`), bekannte Wege (`exitsFrom` ohne verborgene), besucht (`visited`), Ebenen, Standort. `mapText` (`dungeon.js:396`) bleibt; ein Test hält Karte und Text deckungsgleich.
- **Form:** schematische Kette je Ebene (F8). Ein Living Dungeon ist eine lineare Abschnittsfolge ohne Geometrie; eine räumliche Zeichnung würde Lage behaupten, die die Engine nicht kennt. Ältere Gebäude mit erzählten Räumen werden als allgemeiner Graph gezeigt.
- **Hervorgehoben:** Tor, Standort, bekannter Rückweg zum Ausgang, Abstieg, bekanntes Siegel, bekannte Sperre auf einem Weg.
- **Unerkundet:** ein Stummel nur am eigenen Standort, wo die Abschnittsregel einen nächsten Schritt kennt (`sectionStep`). Nie die Gesamtlänge einer Ebene.
- **Anmerkungen aus Spielerwissen:** nach F8.
- **Verbindung mit Wege & Ziele:** Ein Klick auf einen erreichbaren Knoten erzeugt den Reiseentwurf derselben Option; die Karte hat keinen eigenen Reiseweg.
- **Schutz:** Das Kartenmodell liest keine verborgenen Features oder Wege, keine ungetroffenen Begegnungen, keine Slots, keine Streckenlänge (Lesegrenze §5.2). Ein Test verändert genau diese verborgenen Daten im Zustand und verlangt eine unveränderte Karte. Eine Sperre erscheint nur, wenn ihr Feature nicht verborgen ist (`blockerOf` prüft das selbst nicht).
- **Keine zweite Architektur:** nichts wird gespeichert, kein Modell erzeugt eine Karte.

### 6.9 UI-6 – NPC- und Partyoberfläche

- **Anwesende:** Karten für Personen und Kreaturen der Szene mit der vorhandenen Bezeichnung (`sceneHandle`: bekannter Name, sonst Rolle oder Aussehen mit Buchstabe), Tätigkeit wie im HUD, Wahrnehmung, Partystatus, offene Absprachen und Schulden (`agreementsWith`), letzte gemeinsame Erinnerungen. Umfang nach F9; nichts aus Werten, Inventar, Haltung, geheimen Fakten oder Ankern.
- **Gesprächseinstieg:** Es gibt keinen typisierten Gesprächsbefehl, und es wird keiner eingeführt. „Ansprechen“ legt einen englischen, frei änderbaren Entwurf mit eindeutiger Person an (vorhandenes Muster „(Target: Bezeichnung, ID.)“, `action_composer.js:335`). Der Planner muss die Person dann nicht mehr raten.
- **Von der Karte aus:** Handel öffnet das Handelspanel mit dieser Person; Geben öffnet das Inventar mit diesem Empfänger; Angreifen öffnet „Kampf beginnen“ mit markiertem Ziel und greift nicht an; Einladen stellt die Anfrage.
- **Party:** das vorhandene Panel als Pane. Mitglieder mit tatsächlichen Werten, bei Abwesenheit dem letzten bekannten Stand („zuletzt gesehen“, `partyView`); Vereinbarungen, Vergütung und offene Ansprüche mit „Auszahlen“ (`#party pay`, Bestätigung); Gegenangebot annehmen (`#party accept`).
- **NPC-Autonomie bleibt vollständig:** Einladung und Taktik sind Anfragen; die Entscheidung trifft wie heute der `party_decision`-Aufruf und wird von der Engine geprüft (`party_actions.js:105–107`, `:159–166`). Warten, Folgen, Entfernen und Auflösen sind nach Kanon gewöhnliche Organisation und bleiben Verwaltung. Kein Klick erzeugt Zustimmung, Wissen oder eine Beziehungsänderung.
- **Gemeinsame Reise und Questteilnahme:** Anzeige, wer folgt und wer wartet, und welche Auftragsarbeit angerechnet ist (`party_work`). Keine neue Regel.
- **Kein neues Beziehungssystem.**

## 7. Performance und Spielerlebnis

**Messgrundlage (nachgewiesen):**

- Wartezeiten im persönlichen Test User20 (Median/Maximum): Planner 6,2/29,7 s; Narration 26,6/49,3 s; Extraktion 23,5/64,3 s.
- Im Modus „Auswahl + Rollenspiel“ entfällt der Planner (`runtime.js:935–938`; User20: acht typisierte Eingaben ohne Planner).
- Systemaktionen kommen ohne Erzählung und Weltabgleich aus, solange kein PULSE-Fenster aufgeht (`native_actions.js:27–32`).
- Der fehlende GO ist mit 12 von 27 der häufigste Planner-Fehler (Phase 1).
- Ein abgeschlossener Freitextzug faltet heute zwölfmal den ganzen Chat: sechsmal im Zugpfad (an sechs User20-Zügen im Replay gezählt) und sechsmal für die Oberfläche (dreimal `renderDebug` mit je zwei Folds; am Code gelesen, nicht im Browser gemessen).
- Fold- und Projektionskosten (Node 22, unverändertes .270, Mediane aus drei Läufen, Schwankung etwa ±30 %; [Messprotokoll](ui_masterplan/ergebnisse/fold_messung_270.txt)):

| Chat | Nachrichten | ein voller Fold | 24 Präfix-Folds (Zugkarten des Prototyps, je Neuaufbau) | ein Durchlauf mit Zwischenständen für 12 Karten | ein weiterer Zug auf einem Zwischenstand | Revisionsstempel `actionPrefix` | Größe des Zustands |
|---|---|---|---|---|---|---|---|
| User20 (.270) | 53 | 3 ms | 30–49 ms | 8–11 ms | 0,5 ms | 6–10 ms | 58 KB |
| User18 (.266) | 93 | 6–11 ms | 86–143 ms | 13–15 ms | 0,7–1,2 ms | 10–14 ms | 104 KB |
| guild-mage (.153) | 353 | 10–17 ms | 221–259 ms | 41–61 ms | 2–3 ms | 29–47 ms | 305 KB |
| guild-warrior (.154) | 843 | 20–28 ms | 538–659 ms | 106–152 ms | 4–6 ms | 74–118 ms | 650 KB |

Folgerungen aus der Messung:

1. Ein einzelner Fold ist billig, auch bei 843 Nachrichten. Die Projektion braucht deshalb keine Stützpunkte, sondern nur den Kopfzustand und den Zustand vor dem letzten Spielerzug.
2. Teurer als der Fold ist der Revisionsstempel, der den ganzen Chat mit allen Records serialisiert. Er wird heute bei jedem Neuzeichnen des Composers berechnet und künftig einmal je Stand.
3. Die Zugkarten des Prototyps kosten ohne Cache je Neuaufbau das 20- bis 25-Fache eines Folds. Bei langen Kampagnen wird das bei jedem Rendern spürbar; mit einem Durchlauf beim Laden und einem Nachfold je Antwort bleibt es bei wenigen Millisekunden.
4. Der Rechner des Spielers ist langsamer als dieser Lauf: Die im Spiel aufgezeichneten Fold-Zeiten der beiden langen Chats liegen bei 28–36 ms.
5. Gegenüber den Modellwartezeiten sind alle diese Kosten klein. Der Cache dient der flüssigen Bedienung (Tab-Wechsel, Tippen im Suchfeld, Rendern), nicht der Zuglänge.

| Paket | Planner entfällt | vermiedene Korrektur- und Leerzüge | braucht weiter Modelldeutung | Helfer bleibt | Fold und Rendering | bei mehreren hundert Nachrichten | Klick- und Unterbrechungsrisiko |
|---|---|---|---|---|---|---|---|
| UI-1 mit R3 | bei jeder gewählten Reise im Rollenspielmodus (**nachgewiesen** am Prototyp: 7/7 Gleichheitsproben, UI-01-Bericht §5) | Fehlziele und fehlende GO; der Folgezug nach einem Halt bei vermiedener Falle (User20 T23) (**erwartet**) | Zusatzhandlungen im gemischten Modus; neue und mehrdeutige Orte | – | Zielquelle je Neuaufbau, reine Funktion | linear in der Zahl bekannter Orte; Suche ab zehn Zielen | ein Klick mehr als heute „Bekannte Wege“ (Entwurf statt Sofortsenden), dafür kein Fehlklick-Zug |
| UI-D | – | – | – | – | nur CSS | keine | keines |
| UI-H | – | weniger Nachschlagen per `#status`, `#bag`, `#quests` (**erwartet**) | – | – | ein Panelaufbau je Ereignis aus der Projektion | hängt an §5.4; ohne Cache wäre jeder Aufbau ein voller Fold | Tabs statt mehrerer Aufklapper: gleich oder weniger |
| UI-2 | – | Züge aus Missverständnis („bin ich angekommen?“, „ist abgegeben?“) (**erwartet**; User20 T23 als Beleg für den Bedarf) | – | – | Prototyp ohne Cache: 6–128 ms je Neuaufbau bei 15–111 Nachrichten (**nachgewiesen**); mit Cache ein Durchlauf beim Laden, danach ein kleiner Nachfold je Antwort | ohne Cache wächst der Aufbau quadratisch mit sichtbaren Karten mal Chatlänge; mit Cache linear beim Laden | keines; Karte erscheint nur bei Inhalt |
| UI-3 | je typisierter Handlung; als Systemaktion zusätzlich Narration und Extraktion (F2) | Planner-Fehlgriffe bei Objekt- und Auftragsidentität (**erwartet**) | Gespräch, Verhandlung, Suche, Hindernisse | Brett-Generator (erster Blick des Tages), Forge-Benennung, `party_decision` | Panelmodelle aus der Projektion | Inventar- und Auftragslisten sind klein | Bestätigung nur bei Besitz, Geld, endgültiger Entscheidung; sonst kein Zusatzklick |
| UI-4 | – | – | – | – | ein Bildwechsel je Ortswechsel; Vorabladen eines Bildes | keine | keines; rein kosmetisch |
| UI-5 | über den Reiseentwurf | weniger `#map` und Orientierungsfragen (**erwartet**) | – | – | SVG aus wenigen Knoten | Dungeons sind klein (User20: 4 + 2 Abschnitte) | keines |
| UI-6 | bei Einladung, Taktik und Verwaltung schon heute; neu bei „Geben“ und Handel von der Karte aus | falsche Personenzuordnung im Planner (**erwartet**) | jedes Gespräch | `party_decision` für Einladung und Taktik | Personenkarten aus der Projektion | Zahl der Anwesenden ist klein | keines; Anfragen bleiben Anfragen |

**Nicht typisieren, um Spielfluss zu schützen:** Gespräche, Verhandlungen, freie Suche und kreative Lösungen bleiben Sprache. Kein Panel erzwingt einen Zwischenschritt, den der Freitext nicht hätte.

**Messgrößen für den nächsten persönlichen Test:** Anteil typisierter Reisen; verbleibende Bewegungsabsichten im Freitext und deren Planner-Fehler (Phase-1-Klassen); Zahl der Systemaktionen; Züge ohne Fortschritt je Sitzung; Nutzung des kombinierten Rückwegs (F1).

## 8. Roadmap: Etappen und Meilensteine

### 8.1 Abhängigkeiten und Begründung der Reihenfolge

- **E1 zuerst** (D7, D8): größter spielerischer Nutzen, Tests vorbereitet. Es nimmt nur die Bausteine mit, die es braucht.
- **E2 vor E3:** Der Hub braucht das vollständige Designsystem und die Projektion. Die Projektion wird in E2 ohne neue Fläche abgenommen (§5.4).
- **E3 bis E5 sind reine Anzeige** und werden als ein spielbarer Meilenstein getestet. Der GPT-Diffreview hat ein einfaches Kriterium: kein Handler, kein Prompt, keine geänderte Buchung.
- **UI-2 vor UI-3:** Die Zugkarte macht die Wirkung der späteren typisierten Aktionen sichtbar und hilft bei deren Abnahme.
- **UI-4 ist unabhängig** und klein; es hängt nur an der Projektion und kann innerhalb von M2 jederzeit vorgezogen werden.
- **UI-3 in drei Schritten**, jeweils mit eigener Gleichheitsprobe; E7 und E8 warten auf F2.
- **UI-5 und UI-6** brauchen Hub und Reiseoptionen bzw. Inventar und Handel; untereinander sind sie tauschbar.

**Spielbare Meilensteine:** M1 = E0+E1 · M2 = E2–E5 · M3 = E6+E7 · M4 = E8+E9 · M5 = E10 (und E11, falls gewünscht). Wer früher sehen will, kann nach E3 einen Zwischentest machen; nötig ist er nicht.

### 8.2 Etappenblätter

Die zwölf Punkte je Etappe: 1 Ziel und Umfang · 2 Dateien · 3 genutzte Enginefunktionen · 4 neue Komponenten · 5 Abhängigkeiten · 6 Risiken und Gegenbeispiele · 7 Abnahmekriterien · 8 Regressionstests · 9 Node-, Replay- und ST-Läufe · 10 Zwischencommits · 11 Auswirkung auf das persönliche Profil · 12 Kriterien für den GPT-Diffreview.

Für alle Etappen gilt zusätzlich: Node-Suite und beide Replays laufen bei jedem Zwischencommit (zusammen rund vier Minuten, §9); jeder Commit wird sofort gepusht und der Remote-HEAD geprüft; kein Test läuft gegen das persönliche Profil; Provideraufrufe in allen Smokes gleich null.

#### E0 – UI-0: Host-Basis

| | |
|---|---|
| 1 | Alle isolierten Smokes auf ST 1.19.1 gegen unverändertes .270; Host-Vertragsprobe; danach Pin der Sandbox auf 1.19.1. Keine Produktänderung |
| 2 | `tools/st_live/sandbox.mjs:12–13` (Version und Commit des Hosts), `continuity_revision_smoke.mjs:19` (eigener Commit-Pin), neue Probe unter `tools/st_live/` |
| 3 | keine |
| 4 | Host-Vertragsprobe (§6.1) |
| 5 | keine; Vorbedingung für die H-Abnahme von E1 auf 1.19.1 |
| 6 | Einzelne Smokes tragen veraltete Erwartungen (bei .269 fünf bekannte in npc169/172). Gegenprobe: derselbe Smoke auf 1.19.0 muss dasselbe Ergebnis geben, sonst ist es kein Hostbefund |
| 7 | paarweise gleiches Ergebnis auf 1.19.0 und 1.19.1; Vertragsprobe grün; 0 Provideraufrufe |
| 8 | entfällt (kein Produktcode) |
| 9 | `npm run smoke:st:check`, `smoke:st:isolated` in allen Modi, `continuity_revision_smoke`, `action_hud_smoke`, `trade_hud_smoke`, `party217_smoke`, `stealth_smoke`, `ui_smoke` |
| 10 | ein Commit (nur `tools/`); Rücksetzpunkt ist .270 |
| 11 | keine; Empfehlung F12 |
| 12 | nur Werkzeugdateien geändert; Logs beider ST-Versionen archiviert; nicht ausgeführte Smokes als nicht ausgeführt berichtet |

#### E1 – UI-1: Wege & Ziele, R1, R3 (M1)

| | |
|---|---|
| 1 | Nach [Fachplan](AVERETH_UI1_FACHPLAN_ETAPPE1_D8_D11_R1_R3.md) §2: Reiseauswahl, „Kampf beginnen“, R3 mit D9 |
| 2 | Fachplan §5 |
| 3 | `dungeonGo`, `wayBetween`, `exitsFrom`, `sectionStep`, `gateState`, `journeyReady`, `routePlaces`, `knownPlace`, `following`, `pendingSpring`, `applySpring`, `viaStop`, `allowedArrival`, `executeMappedTurn`, `reconcileHudPlan` |
| 4 | `travel_options.js`; Auswahltyp `go` und Typentabelle; Rückübernahme hostgeführter Typen; Bausteine aus §6.3; Fallenschleife |
| 5 | E0 für die H-Abnahme auf 1.19.1 |
| 6 | Narrator folgt den neuen Zeilenfassungen nicht (nur mit Modellprobe belegbar); Fallenlogik verschiebt die Würfelreihenfolge in bestehenden Replays; kombinierter Rückweg ohne PULSE (F1); Gegenbeispiele in den Fällen 32, 33, 36, 38 |
| 7 | Fälle 1–46 der Matrix; Rot auf .270 und Grün auf dem Kandidaten für User20 M48–M50; Zielquelle verrät nichts Verborgenes |
| 8 | neue Tests zu Zielquelle, Auswahl, Bindung, Fallen, Zeit, Feature-Identität; User20-Fixture aus den Originalen |
| 9 | Node-Suite; historisches und modernes Replay mit begründeter `accepted_*`-Datei; ST: `continuity_revision_smoke`, `native_world`, `action_hud_smoke`, `stealth_smoke`, neuer Reise-Smoke (Fälle 23–28, 45) |
| 10 | C1–C8 nach Fachplan §6; C1–C3 sind allein abnahmefähig |
| 11 | neuer Build zu installieren; keine Migration, gespeicherte Ereignisse falten unverändert. Laufende Kampagne (User20) kann weiterlaufen; bereits gebuchte Züge ändern sich nicht |
| 12 | kein zweiter GO-Handler, kein neuer Befehl im Planner-Vertrag; Zielquelle rein lesend; Planner-Prompt nur um den einen Bindungssatz erweitert; jede Fingerprint-Änderung einzeln begründet; D9 und Kanontext stimmen überein |

#### E2 – UI-D: Designsystem, Restyle, gemeinsame Projektion

| | |
|---|---|
| 1 | Vollständiges Designsystem; Restyle aller vorhandenen Flächen ohne Markup- und Mechanikänderung; Projektion nach §5.4, zunächst nur vom Composer genutzt; „null“-Fehler der Party; Reihenfolge der Handelspartner |
| 2 | `style.css`; `src/ui/view/components.js`; `src/ui/projection.js`; `src/host.js` (fortsetzbarer Fold); `index.js` (Zustandsquelle des Composers, Invalidierung); `src/ui_party.js:62,75`; `src/v4/party_actions.js:49` (nur Anzeige-Bezeichnungen); `src/ui_trade.js:120–123`; `docs/HUD_STYLE.md` |
| 3 | `foldChat`, `activeMessage`, `rec`, `sceneHandle`; `traderHere` (`planner.js:193`, heute modulintern, lesend bereitzustellen) |
| 4 | Projektion mit Prüfmodus; Bausteinbibliothek; Import-Grenztest |
| 5 | E1 (Tokens und erste Bausteine liegen vor) |
| 6 | Cache liefert einen veralteten Zustand; ST-Themes überschreiben Farben; Altmarkup ohne erwartete Klassen bleibt im alten Stil; Bezeichnungen in `party_actions.js`, die in Ereignisse oder Systemzeilen eingehen, dürfen nicht mitgeändert werden (Replay) |
| 7 | Projektion gleich dem vollen Fold für jeden Präfix aller archivierten Chats; die Oberfläche faltet je Zug höchstens dreimal statt sechsmal (einmal je geändertem Stand) und berechnet den Revisionsstempel einmal je Stand; Bildvergleich der 17 Szenen; Kontrast, Fokus, 820 px, helles ST-Theme |
| 8 | Projektions-Regression; Import-Grenztest; Party-Bezeichnung; Partnerreihenfolge |
| 9 | Node-Suite; beide Replays ohne jede Abweichung; ST: `ui_smoke`, `action_hud_smoke`, `trade_hud_smoke`, `party217_smoke`, `continuity_revision_smoke` mit Prüfmodus; Screenshot-Lauf |
| 10 | C1 Projektion mit Tests · C2 Composer liest aus der Projektion · C3 Restyle · C4 kleine Fehler. C1–C2 und C3 sind unabhängig rücksetzbar |
| 11 | neuer Build; rein optisch und intern. Wer ein eigenes ST-Theme nutzt, sieht die Avereth-Flächen trotzdem im Bronze-/Gold-Stil |
| 12 | Replays unverändert; kein Handler, kein Prompt; Records nicht umgeschrieben; `foldChat` ohne Startpunkt verhält sich bitgleich |

#### E3 – UI-H: Statusleiste und Tab-Hub

| | |
|---|---|
| 1 | Layout A nach §6.4: Statusleiste, Tab-Reihe, ein offenes Panel; vorhandene Panels als Panes; Aufträge, Inventar, Anwesende, Charakter als Anzeige mit den vorhandenen Aktionen |
| 2 | `src/ui/view/hub.js`, `panes/*.js`; `src/ui/model/{status,quests,inventory,present}.js`; `src/action_composer.js` (Einhängen, `propose()`); `index.js`; `style.css` |
| 3 | `characterRows`, `guildRankOf`, `deriveCharacter`, `className`, `formatCoin`, `formatClock`, `dayPart`, `placeName`, `settlementOf`, `sceneHandle`, `membersOf`, `partyView`, `questVisible`, `goalText`, `contractReady`, `readyText`, `carriedObjects`, `availableActions`, `hudRows`, `equipmentComparison` |
| 4 | Hub; `propose()` als gemeinsame Aktionsstrecke; Panelmodelle |
| 5 | E2 |
| 6 | Umhängen vorhandener Panels bricht ihre internen Abfragen oder die Selektoren der Smokes (IDs bleiben deshalb); Panel verdeckt Erzählung oder Eingabe; Tabs brechen bei schmaler Breite um; im Kampf zwei Flächen zugleich (F3); nach Systemaktionen bleibt die Statusleiste stehen, wenn dieser Pfad nicht neu zeichnet (§5.5) |
| 7 | genau ein Panel offen; nichts öffnet sich selbst; Statuswerte gleich dem Fold nach jedem Ereignis; Sperrtexte wie `actionStatusView`; vollständige Tastaturbedienung; Öffnen und Schließen ohne Ereignis und ohne Aufruf; Eingabefeld immer bedienbar |
| 8 | Modelltests gegen archivierte Stände; Lebenszyklus-Test nach §5.5 |
| 9 | Node-Suite; Replays unverändert; ST: neuer Hub-Smoke (Tabs, Tastatur, Swipe, Edit, Regenerate, Reload, Chatwechsel, laufende Erzählung, offener Weltabgleich), dazu alle vorhandenen HUD-Smokes; Screenshot-Lauf aller Szenen in drei Breiten |
| 10 | C1 `propose()` und Hub-Gerüst · C2 Statusleiste · C3 vorhandene Panels als Panes · C4 Anzeige-Panes |
| 11 | neuer Build; die Bedienung ändert sich sichtbar (Tabs statt Aufklapper). Keine Datenänderung |
| 12 | keine doppelte Aktionsfläche; alle Aktionen über `propose()`; Panes lesen nur aus der Projektion; Replays unverändert; D1 eingehalten (kein Layout-Schalter) |

#### E4 – UI-2: Zugkarte

| | |
|---|---|
| 1 | Zugkarte nach §6.5 mit Cache der Änderungsmodelle |
| 2 | `src/ui/model/turn_changes.js`; `src/ui/view/turncard.js`; `src/ui/projection.js` (`turn`); `index.js`; `style.css` |
| 3 | `rec`, `activeMessage`, `stepsOf`, `NOT_ARRIVED_RULES`, `placeName`, `sceneHandle`, `formatCoin`, `itemLabel`, `deriveCharacter` |
| 4 | Änderungsmodell; Kartenansicht |
| 5 | E2; E3 nicht zwingend |
| 6 | falsche Zuordnung von Ursache und Wirkung bei mehrteiligen Zügen; Karte für eine inaktive Revision; Systemnachrichten zwischen Spielerzug und Antwort; Meta-Wissen (Chancen); ST rendert Nachrichten neu und verliert die Karte |
| 7 | User20 M50 wie in §6.5; keine Karte ohne Inhalt; technische Ablehnungen nur unter Details; Weltabgleich läuft und fehlgeschlagen sichtbar; Karte folgt Swipe, Edit, Regenerate; höchstens ein Durchlauf beim Laden und ein Nachfold je Antwort |
| 8 | Modelltests aus archivierten Records: User20 M50, PULSE-Halt, abgelehnte Ankunft, Kauf, Kampfende, Stufenaufstieg, Auftrag bereit, Rastunterbrechung |
| 9 | Node-Suite; Replays unverändert; ST: Karten-Smoke mit Laufzeitmessung an einem kurzen und dem längsten archivierten Chat; Screenshot-Lauf |
| 10 | C1 Modell mit Tests · C2 Ansicht und Cache · C3 Smoke |
| 11 | neuer Build; Einstellung zum Abschalten der Karte |
| 12 | nichts gespeichert, kein `display_text` geändert; keine Chance angezeigt; Modell importiert nur lesende Funktionen; Messwerte belegt |

#### E5 – UI-4: Hintergründe (M2)

| | |
|---|---|
| 1 | Hintergrund je Ort nach §6.7 und F7 |
| 2 | `src/ui/model/background.js`; `src/ui/view/background_layer.js`; `index.js` (Einstellungen, Ereignisse); `style.css`; bei F7 b) eine lesende Funktion in `src/v4/settlement.js` |
| 3 | `lineage`, `trueDungeonOf`, `dungeonOf`, `settlementOf`, `settlementSize`, `dayPart`, `hallOf`, Kampagnen-Seed |
| 4 | Kandidatenkette; Bildebene; Zuordnungsliste in den Einstellungen und Knopf „Bild für diesen Ort“ |
| 5 | E2 |
| 6 | Elternbild verdeckt Tor und Innenraum; fehlende Datei erzeugt Flackern oder Netzfehler; große Bilder; Ebene verdeckt einen von Hand gewählten ST-Hintergrund; helle Bilder (Flächen bleiben deckend) |
| 7 | Kette je Lage richtig; Sperre und Handwahl haben Vorrang; fehlende Datei ohne sichtbaren Effekt; Wechsel bei Ort, Tagesabschnitt, Reload, Swipe, Chatwechsel; nie aus einem Entwurf; keine Schreibzugriffe außer der Zuordnung auf Nutzeraktion; kein Aufruf |
| 8 | Modelltests je Lage (Stadt, Dorf, Straße, Innenraum, Gildenhalle, Reichshalt, Wildnis, Tor, innen, Nacht, Abend, eigene Zuordnung, generierte ID in zwei Kampagnen) |
| 9 | Node-Suite; Replays unverändert; ST: Hintergrund-Smoke mit erzeugten Testbildern (vorhanden, fehlend, Sperre, Handwahl, Kampagnenwechsel); Screenshot-Lauf |
| 10 | C1 Modell · C2 Ebene und Ereignisse · C3 Einstellungen |
| 11 | neuer Build. Bilder legt der Spieler selbst in seinen ST-Hintergrundordner; die Namensliste steht in der Patchnote. Ohne Bilder ändert sich nichts |
| 12 | kein Bild im Repository; keine ST-Einstellung und keine Chat-Metadaten geschrieben; kein Prompt berührt; Replays unverändert |

#### E6 – UI-3a: Aufträge, Gildenbrett, Rast

| | |
|---|---|
| 1 | Brett lesen, Abgabe, Aufgabe, „Zum Ziel“, Rast bis Tagesanbruch oder Morgen nach Aktionskatalog §3.1 und §3.3 |
| 2 | `src/action_input.js` (Typentabelle); `src/action_composer.js`; `src/ui/model/quests.js`, `panes/quests.js`, `panes/rest.js`; `src/v4/native_actions.js`; `src/hud.js` (Brettkarte, nur neue Records) |
| 3 | `board.read`, `quest.turn_in`, `quest.abandon` (`commands.js:1713`, `:1644`, `:1685`); `contractReady`, `readyText`, `defeatTally`, `previewQuestAcceptance` als Muster einer Vorschau auf einer Kopie; `untilMinutes`; `pauseSafety` |
| 4 | drei Auswahltypen; Vorschau der Abgabe; Bestätigungszeile |
| 5 | E3; E4 empfohlen |
| 6 | erster Blick aufs Brett ruft den Generator und dauert; Abgabe verteilt Partyanteile sofort; Aufgabe ist endgültig; abgabebereit durch Engine-Zähler oder durch die Erzählung (`quest.ready`); Abgabe an anderer Halle als der annehmenden ist erlaubt |
| 7 | typisierte Auswahl, geplanter Freitext und, wo vorhanden, Systembefehl ergeben dieselben Ereignisse; Abgabe nur in einer Halle; keine Auszahlung ohne Ankunft; Aufgabe nur nach Bestätigung; „bis zum Morgen“ bucht dieselben Minuten wie der Planner-Befehl mit `until` |
| 8 | Gleichheitsproben je Typ; Gegenproben nicht bereit, falsche Lage, Kampf, veraltete Auswahl |
| 9 | Node-Suite; Replays unverändert; ST: Auftrags-Smoke, `board159_smoke`, Rast mit PULSE-Unterbrechung (`pulse164_smoke`) |
| 10 | C1 Typen und Tests · C2 Rast · C3 Pane |
| 11 | neuer Build; keine Migration |
| 12 | kein neuer Handler; Typen haben dieselben Felder wie die Planner-Befehle; Generatoraufruf unverändert; Replays unverändert |

#### E7 – UI-3b: Inventar, Ausrüstung, Boden (M3)

| | |
|---|---|
| 1 | Aktionskatalog §3.2; Zugart nach F2 |
| 2 | `src/action_input.js`; `src/v4/native_actions.js`; `src/ui/model/inventory.js`, `panes/inventory.js`, Bodenliste im Anwesende-Pane; `src/hud.js` („Take…“ bleibt für Objekte mit Hüter) |
| 3 | `take`, `drop`, `give`, `use`, `equip`, `unequip` (`commands.js:1097`, `:1165`, `:1182`, `:1209`, `:1762`, `:1811`); `groundAccess`, `carriedObjects`, `heldUnits`, `equipmentComparison`, `restoreOf`, `rankRefusal` |
| 4 | Auswahltypen `take`, `drop`, `give`; `#unequip`; erweitertes Benutzen-Menü |
| 5 | E6 (Tabelle und Bestätigungszeile); Freigabe F2 |
| 6 | „Geben“ bucht ohne Annahmeprüfung; Mengen und Stapelteilung; ausgerüstete und auftragsgebundene Stücke; Ware eines Händlers und Objekte mit Hüter; nach einer GO derselben Nachricht ist Aufnehmen gesperrt; Systemaktionen ohne Erzählung nehmen Stimmung |
| 7 | Gleichheitsproben je Typ; Systemaktion ohne Modellaufruf; Aufnehmen nur freier Bodenobjekte; Geben nur an Anwesende und nur nach Bestätigung; im Kampf nur die vorhandenen Kampfnutzungen |
| 8 | Gegenproben Hüter, verschlossener Behälter, Händlerware, Menge über Bestand, Kampf |
| 9 | Node-Suite; Replays unverändert; ST: Inventar-Smoke mit Revisionen |
| 10 | C1 Systemaktionen · C2 Auswahltypen · C3 Pane |
| 11 | neuer Build; keine Migration |
| 12 | Kanon §9 (TAKE) nur nach F2 berührt und dann im Kanon nachgezogen; keine Zustimmung eines NPC durch Klick; kein neuer Handler |

#### E8 – UI-3c: Charakterentwicklung, Lernen, Umgebung, Zahlungskarte

| | |
|---|---|
| 1 | Aktionskatalog §3.4 (Zahlungskarte, Engine-Angebote), §3.5, §3.6, §3.7 |
| 2 | `src/action_input.js`; `src/ui/view/panes/sheet.js`; `src/ui/model/growth.js`; `src/display.js` (Zahlungskarte, nur neue Records) |
| 3 | `#assign`/`assignStat`; `acceptPassive`, `acceptSkill`, `acceptClass`; `stoneActivation`; `learningActivity`, `openGoals`, `teachingCommitment`; `featuresAt`, `featureText`; `#pay` |
| 4 | Verteilfläche für Attributpunkte; Auswahltypen für Angebote; `study`/`train`; Entwürfe für Hindernisse |
| 5 | E7 |
| 6 | Annehmen und Ablehnen sind endgültig; Ersatz eines Passivs bei vollen Slots; Forge-Benennung läuft danach als Aufruf; Lernen ohne Dauer; Lehrer ohne Lehrzusage; Lernen darf keine Systemaktion werden, weil der native Pfad `withGrowth` nicht aufruft; Hindernisversuch braucht Deutung |
| 7 | Gleichheitsproben; jede endgültige Entscheidung nur nach Bestätigung; `#assign` als ein atomarer Befehl; keine Fläche für Verborgenes |
| 8 | Gegenproben volle Slots, Kampf, fehlende Quelle, Rang |
| 9 | Node-Suite; Replays unverändert; ST: Entwicklungs-Smoke |
| 10 | C1 Attributpunkte · C2 Angebote · C3 Lernen · C4 Umgebung und Zahlungskarte |
| 11 | neuer Build; keine Migration |
| 12 | keine Preis- oder Zustimmungslogik in der UI; kein neuer Handler; Forge- und Brettaufrufe unverändert |

#### E9 – UI-5: Dungeonkarte (M4)

| | |
|---|---|
| 1 | Karte nach §6.8 und F8 |
| 2 | `src/ui/model/dungeon_map.js`; `src/ui/view/dungeon_map_svg.js`; `panes/map.js`; `style.css` |
| 3 | `roomKnown`, `visited`, `exitsFrom`, `roomsOf`, `dungeonText`, `sectionStep`, `featuresAt`, `hudRows`/`floorText`, `positionOf`, `mapText` als Vergleich |
| 4 | Kartenmodell; SVG-Ansicht ohne Bibliothek; Tab „Karte“ |
| 5 | E3; E1 (Reiseoption je Knoten) |
| 6 | Verrat verborgener Daten (Fallen, Wege, Begegnungen, Länge der Ebene); behauptete Geometrie; ältere Spielstände mit erzählten Räumen; verborgene Sperre auf bekanntem Weg |
| 7 | Karte und `#map` nennen dieselben Räume und Wege; Karte unverändert, wenn verborgene Daten im Zustand geändert werden; Standort, Rückweg, Abstieg, Siegel richtig; Klick ergibt denselben Entwurf wie die Reiseoption |
| 8 | Modelltests an User20 (vor und nach der Falle), einem Zustand mit zwei Ebenen und einem älteren Gebäude; Geheimhaltungstest |
| 9 | Node-Suite; Replays unverändert; ST: Karten-Smoke; Screenshot-Lauf |
| 10 | C1 Modell und Geheimhaltungstest · C2 Ansicht · C3 Verbindung zum Reiseentwurf |
| 11 | neuer Build; keine Migration |
| 12 | Importliste des Kartenmodells; kein gespeicherter Kartenzustand; keine modellgenerierte Karte; Replays unverändert |

#### E10 – UI-6: NPC- und Partyfläche (M5)

| | |
|---|---|
| 1 | §6.9 und F9 |
| 2 | `src/ui/model/{present,party}.js`; `panes/present.js`, `panes/party.js`; `src/ui_party.js` |
| 3 | `sceneHandle`, `playerLabel`, `statusOf`, `agreementsWith`, `memoriesOf`, `partyControls`, `tacticOptions`, `partyView`, `membersOf`, `claimsOf`, `agreementsOf`, `nativePartyControl` |
| 4 | Personenkarte; Sprungziele zu Handel, Inventar, Kampfeinstieg; Party-Pane mit Ansprüchen |
| 5 | E3, E6, E7 |
| 6 | Anzeige von Daten, die Alaric nicht kennt; ein Klick, der wie eine Zustimmung wirkt; Einladung eines schon ablehnenden NPC; Begleiter abwesend (letzter bekannter Stand) |
| 7 | Karten zeigen nur die Felder aus F9; Einladung und Taktik lösen genau die vorhandene Anfrage aus; Verwaltung ohne Aufruf; keine Änderung an Wissen oder Haltung durch die Fläche |
| 8 | Modelltest mit Erlaubnisliste der Felder; Party-Gleichheitsproben gegen `#party` |
| 9 | Node-Suite; Replays unverändert; ST: `party217_smoke` und neuer Anwesende-Smoke |
| 10 | C1 Modelle · C2 Anwesende · C3 Party |
| 11 | neuer Build; keine Migration |
| 12 | NPC-Autonomie unberührt; kein neuer Befehl, kein neues Beziehungsdatum; Helferaufrufe unverändert |

#### E11 – optional: Charaktererstellung über Auswahlkarten

Karten für Klasse und zwei Starterfähigkeiten, die die gewöhnliche Erstellungsnachricht senden (Aktionskatalog §3.9). Kein Engineeingriff. Abnahme: dieselben Ereignisse wie die getippte Eingabe; neue Kampagne startet im isolierten ST einschließlich Makroauflösung. Nur auf ausdrücklichen Wunsch (F10).

## 9. Test- und Abnahmestrategie

**Ebenen** (aus dem UI-1-Abnahmeplan, für alle Etappen):

| Ebene | prüft | Mittel |
|---|---|---|
| **M** Modell | was eine Fläche anzeigt | reine Funktionen gegen archivierte Spielstände |
| **P** Vorbereitung | Befehle, Ereignisse vor der Erzählung, PULSE, Narrator-Anweisungen | `prepareGenerationAsync` mit Planner-Mock |
| **Z** voller Zug | Weltbuchung, Ankunft, Zeit, Ressourcen, Aufträge und Reload | archivierte oder synthetische Erzählung und Extraktion; danach serialisieren, neu einlesen, neu falten |
| **H** Host | echte Oberfläche, Bindung, native Speicherung, Revisionen | isoliertes ST mit Mock-Provider im Browser |
| **R** Replay | keine unbegründete Abweichung | `replay:check`, `replay:modern` |
| **S** Bild | Gestaltung | Screenshot-Lauf fester Szenen in drei Breiten |
| **N** natürliches Modell | Wirkung auf Erzählung | nur nach gesonderter Nutzerfreigabe |

**Wiederverwendbare Prüfmuster:**

- **Gleichheitsprobe** für jeden Auswahltyp: geplanter Freitext mit Mock-Planner, Systembefehl (wo vorhanden) und typisierte Auswahl ergeben vom selben Startzustand dieselben Ereignisse, abgesehen von Eingabezitaten. Im Rollenspielmodus gibt es keinen Planner-Aufruf.
- **Bindung und Spielerhoheit:** veraltete Auswahl, Doppelsenden, widersprechender Text, geänderter Text, Chatwechsel während der Bindung.
- **Rot/Grün am Original:** Jeder behobene Befund läuft zuerst rot auf dem Ausgangscommit, dann grün auf dem Kandidaten, mit den archivierten Antworten.
- **Lebenszyklus:** Swipe, Edit, Regenerate, Löschen, Reload, Chatwechsel für jede neue Fläche (H) und für die Projektion (M/Z mit den Host-Funktionen `onSwipedV4`, `onEditedV4`).
- **Geheimhaltung:** Für Zielquelle, Karte und Personenkarten wird verborgener Zustand verändert; die Anzeige muss gleich bleiben.
- **Aufrufzähler:** Öffnen, Lesen, Wählen, Abbrechen: null Ereignisse, null Aufrufe.

**Fingerprints:** Historische und moderne Replays ändern sich nur mit einzeln begründetem Eintrag in einer neuen `accepted_*`-Datei. Für E2 bis E5, E9 und E10 ist jede Abweichung ein Fehler.

**Laufzeiten (nachgewiesen in dieser Umgebung, unverändertes .270):** Node-Suite 3702/3702 in 103 s; historisches Replay 2235 Fälle, 0 nicht akzeptiert, in 106 s; modernes Replay 298 Fälle, 0 geändert, in 19 s. Diese drei Läufe sind billig und laufen bei jedem Zwischencommit. Gespart wird bei den teuren Läufen:

| Lauf | wann |
|---|---|
| Node-Suite, beide Replays | jeder Zwischencommit |
| ST-Smokes der berührten Fläche | je Etappe |
| vollständiger ST-Satz und Screenshot-Lauf | je Meilenstein |
| Leistungsmessung an kurzem und längstem archiviertem Chat | E2, E4 und je Meilenstein |
| persönlicher Spieltest | je Meilenstein |
| natürliche Modellprobe | nur nach Freigabe; sinnvoll für R3a in E1 |

**Lange Kampagnen:** Messpunkte sind ein kurzer Chat, User20 und der längste archivierte Chat. Abnahmegrößen: Folds je Zug, Zeit bis zur bedienbaren Oberfläche nach Chatwechsel, Zeit je Neuaufbau des Hubs, Speicher der Projektion.

**SillyTavern:** ausschließlich die markierte Sandbox (`smoke:st:check`, `smoke:st:isolated`). Fehlt Browser oder Host, wird der Lauf als nicht ausgeführt berichtet. Kein Test berührt das persönliche Profil.

## 10. Offene Entscheidungen

Zwölf Fragen in der [Entscheidungsvorlage](AVERETH_UI_ENTSCHEIDUNGSVORLAGE_OFFENE_FRAGEN.md), jeweils mit Optionen, Wirkung, Aufwand und Empfehlung. Spielmechanisch von Belang sind F1 (PULSE auf dem kombinierten Rückweg) und F2 (Verwaltung ohne Erzählung, typisiertes Aufnehmen). E1 kann ohne weitere Entscheidung beauftragt werden.

## 11. Dokumentenlandkarte

| Rolle | Dokument |
|---|---|
| **Aktiv: Gesamtplan** | dieser Masterplan |
| **Aktiv: Etappe 1** | [Fachplan E1](AVERETH_UI1_FACHPLAN_ETAPPE1_D8_D11_R1_R3.md) auf Grundlage des [UI-1-Abnahmeplans](AVERETH_UI1_ENTSCHEIDUNG_UND_ABNAHMEPLAN.md) |
| **Aktiv: UI-3** | [Aktionskatalog](AVERETH_UI3_AKTIONSKATALOG.md) |
| **Aktiv: Entscheidungen** | [Vorlage F1–F12](AVERETH_UI_ENTSCHEIDUNGSVORLAGE_OFFENE_FRAGEN.md) |
| Fachquelle | [ST-UI/HUD-Analyse mit GPT-Gegenreview §7 und Paketplan §8](ST_UI_HUD_REISEN_ANALYSE_20261129.md) |
| Fachquelle | [User20: GPT-Review](../testrun_10b/user-20261129-173129-270/REVIEW_01_270.md) · [Claude-Gegenreview](../testrun_10b/user-20261129-173129-270/CODEX_GEGENREVIEW.md) · [Probekorrektur R3](../testrun_10b/user-20261129-173129-270/claude_gegenreview/probe_fix_r3.diff) |
| **Historischer Prototyp** (Gestaltungsvorlage, kein Umsetzungsplan) | [UI-01-Bericht](AVERETH_UI01_DESIGNSYSTEM_UND_BEDIENKONZEPT.md) · [Diff, Screenshots, Werkzeuge](ui01_design/README.md). Layout B ist entfallen; der Prototyp-Code enthält die Befunde UI-R1 bis UI-R6 noch |
| Kanon | [Design-Kanon](../02_DESIGN_KANON.md): D9 und der UI-Ausbau sind als [GEPLANT] vermerkt; verbindlich wird beides erst mit dem jeweiligen Produktpaket |

## 12. Belege und Reproduktion dieses Auftrags

Werkzeuge und Ergebnisse: [`ui_masterplan/`](ui_masterplan/README.md).

| Beleg | Ergebnis |
|---|---|
| Remote-HEADs | Entwicklungsbranch `5ae062b9` (.270), `main` vor diesem Commit `30f78253` |
| Node-Suite auf unverändertem .270 | 3702/3702, 103 s |
| Historisches und modernes Replay | 2235 Fälle, 0 nicht akzeptiert, 106 s · 298 Fälle, 0 geändert, 19 s |
| Kombinierter Rückweg als eine GO (User20 M48) | Halt `l1_s2`, widersprüchliche Zeilen, PULSE `dungeon_leg` (Fachplan E1 §7) |
| Records von User20 M49/M50 | Datenquellen der Zugkarte (§6.5) |
| Handler- und Autorisierungsaudit | Aktionskatalog |
| Fold- und Projektionsmessung | §7 |
| Dungeon-, NPC-, Party- und Ortsdaten | §6.7–§6.9, Entscheidungsvorlage F7–F9 |

Nicht ausgeführt: ST-Smokes im Browser (in diesem Auftrag ohne Belang, da kein Produktstand entstand) und jede Probe mit echtem Modell.
