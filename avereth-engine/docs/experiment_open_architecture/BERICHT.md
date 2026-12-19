# Avereth – Open Architecture & Product Experiment · Abschlussbericht

Branch `experiment/avereth-open-architecture`, Basis `experiment/211-openrouter-helper-single-runner` @ `65b5d621`
(Build 4.3.0-c.6.6.322). Der reguläre Produktbranch ist unverändert. Keine Datei der Figuren-, Rig-, Animations- oder
Bühnenarbeit von Codex wurde geändert. Bis zum ersten Abschluss gab es keinen kostenpflichtigen Modellaufruf; alle Messungen
dort stammen aus Skripten und Aufzeichnungen. Danach wurden Online-Tests mit einer Obergrenze von 1 $ freigegeben: verbraucht
wurden **0,12 $** (Abschnitt 5.7).

---

## 0. Kurzfassung

**Die These:** Avereths stärkster Teil ist die deterministische, ereignisbasierte Engine. Das Produkt lässt aber jeden Spieler
auf Sprachmodelle warten, auch bei Zügen, deren Ergebnis die Engine schon vollständig kennt. Außerdem kann man das Spiel nur
innerhalb von SillyTavern spielen. Das Experiment dreht die Abhängigkeit um: **Engine zuerst, offline bewiesen.**

Gebaut wurde Folgendes:

1. **`GameSession`** (`src/session/`): Avereths Zugschleife ohne SillyTavern. Sie nutzt dieselbe Runtime und dasselbe
   Transkript- und Speicherformat wie ST, mit Import und Export als ST-JSONL. Hinzu kommen eine Warteschlange,
   Fingerprint-Prüfung beim Laden, Rückspulen mit Branch, Telemetrie pro Rolle und ein Gateway mit Zeitlimits.
2. **Ein eigenständiger Browser-Client** (`client/`): Titelbildschirm, Charaktererschaffung, Erzähl-Log mit Kampfrunden-Karten,
   eine **Jetzt-Leiste** (die 7 nützlichsten Aktionen auf den Tasten 1–7), eine Aktionssuche (Strg+K), getippte Befehle
   auch ohne Modell („go to the guild hall“, „rest a while“) und der bestehende Hub.
   Außerdem gilt eine Lesbarkeitsuntergrenze: kein Text unter 14 px, keine Bedienfläche unter 44 px. Dazu kommt ein Server
   ohne Abhängigkeiten (`client/serve.mjs`). Ein API-Schlüssel gelangt nie in den Browser.
3. **Ein vollständiger Offline-Modus:** Ein deterministischer „Weltautor“ übernimmt die Antworten des Extraktors, ein
   „Chronist“ ersetzt den Erzähler. **Die ganze Kernschleife läuft mit 0 Modellaufrufen:** Erschaffung → Gilde →
   Registrierung → Auftrag → Reise → Suche → Kampf → Rückweg → Abgabe → Stufe 2. Das gilt in allen drei Startstädten und ist
   durch Tests abgesichert, auch durch einen echten Browser-Test: ein getippter Befehl, dann nur Zifferntasten.
4. **Genau eine Engine-Änderung, in ST standardmäßig aus:** *Lokale Reise* an bereits besuchte Orte. Dazu gehört ein
   *Gildenschreiber*, der nach einer lokalen Rückkehr den Tresen besetzt. Ohne ihn scheitern Abgabe und Registrierung.
   Die Spielregeln in SillyTavern bleiben ohne Konfigurationsänderung unverändert; das belegen ein Wächtertest und alle 1238
   alten Tests. In ST sichtbar geändert sind nur zwei Anzeigefehler: der Heldenname statt „Alaric“ und eine Pluralform.

5. **Ein Online-Lauf mit echtem Modell** (0,12 $ von 1 $ freigegeben) hat den eigenständigen Host und den Client erstmals
   gegen das Projektmodell geprüft. Gefunden und behoben: Der Client schickte ohne Einstellung keine Reasoning-Vorgabe,
   deshalb scheiterten 5 von 6 Weltlesungen. Dazu kamen sechs Wortlautfehler im Engine-Block, die auch SillyTavern
   betreffen, und mehrere Bedienfehler. Nach den Korrekturen wurden **18 von 18 Weltlesungen** übernommen
   (Abschnitt 5.7).

Messbar gilt:

- Release-Suite: **1238/1238 → alle alten Tests grün, plus 83 neue**.
- Kernschleife offline: **0 Modellaufrufe**, Median unter 150 ms pro Zug.
- Referenzroute online: **16 → 12 Modellaufrufe** und **225 s → 169 s** simulierte Wartezeit.
- Eine Kampfrunde über die GUI kostet **2 → 0 Aufrufe**.
- Eine Aktion starten: **1 Taste** statt 3–4 Klicks.
- Lesbarkeitsaudit des Clients: **0 Verstöße**.
- Online mit echtem Modell, gleiche GUI-Route: **27 → 16 Aufrufe, 0,0161 $ → 0,0092 $**; erzählter Zug im Browser nach
  den Korrekturen im Median **17,5 s statt 87,6 s**.

---

## 1. Bewertung der ursprünglichen Architektur

### Was trägt (und unbedingt bleiben muss)

- **Ereignisbasierte, deterministische Engine.** Zustand = `foldChat(chat)`. Jede Spielerwirkung ist ein gebuchtes Ereignis
  am Chat-Eintrag. Würfel sind zählerbasiert und Beute ist positionsgehasht, deshalb reproduzieren Swipes und Replays exakt.
  Die Engine rechnet 10–20 ms pro Zug, das sind 0,045 % der Zugzeit (MESSUNGEN.md). Diese Stärke wird kaum genutzt: Sie ist im
  Produkt nur als Teil eines LLM-Zugs erreichbar.
- **Klare Autoritätsgrenze** (ENT-409/410, P/D/V/S): Die Engine besitzt die Mechanik, der Erzähler die Szene, und der Extraktor
  schreibt Weltgedächtnis zurück, abgesichert durch eine Firewall. Dieses Modell hat die frühere Regel-Spirale (F1–F8)
  beendet. Ich halte es für richtig.
- **Inhalt als Daten:** Content-Packs, Questfamilien, Atlas, Preise und Lorebook. Erweiterungen landen in Daten, nicht im
  Code.
- **Testkultur:** 1238 Tests ohne Abhängigkeiten, Profile, eine Liste bekannter Fehler mit exakten Signaturen. Die Tests laufen
  über den echten Host-Pfad mit einem geskripteten Modell. Ohne diese Basis wäre das Experiment nicht möglich gewesen.
- **Das ST-Transkript ist zugleich Ereignislog und Spielstand.** Ein neuer Event-Store würde nichts gewinnen: Ein Fold dauert
  6–15 ms pro 200 Züge.

### Wo das Produkt Potenzial verschenkt

| Befund | Beleg | Folge für Spieler |
|---|---|---|
| **Jeder erzählte Zug ist seriell und teuer:** Planer → Engine → Erzähler → Extraktor | Median 45,2 s Modellzeit pro Zug (Erzähler 23,9 s, Extraktor 16,6 s, Planer 5,8 s), Featherless-Flatrate ohne Cache | Wer mitten in einer Aufgabe ist, wartet bei jeder Kleinigkeit |
| **Wege werden immer erzählt**, auch der zehnte Gang in dieselbe Gildenhalle | U38: 18 HUD-Wege, alle erzählt, 588 s Erzähler- und Extraktorzeit nur für Wege | Kein Rhythmuswechsel zwischen Routine und Neuem |
| **Kampfrunden über die GUI werden ohne Bühne erzählt.** `combatCue` → `no('no_stage')` | U36-22: 92,7 s für 3 Runden | Taktische Kämpfe werden zäh |
| **Der Host ist mit SillyTavern verwoben.** Ein Generate-Interceptor, Klicks schreiben in `#send_textarea` und lösen `#send_but` aus, Aktionen werden über ST-Events gebunden | index.js:396–556, action_composer.js:229–293, 907–937 | Kein eigenständiges Produkt, keine Offline-Prüfung der Kernschleife, jede ST-Änderung ist ein Risiko |
| **Drei gestapelte UI-Schichten im ST-DOM** (Chat-HTML, Composer, Bühne) | 22,8 k JS-Zeilen UI, 19 `!important` und 57 `body.avs-*`-Regeln in frame.css | Ein Lesbarkeitsziel ist schwer erreichbar: Texte von 9,8–13 px, Buttons von 29 px |
| **Der Kern ist nur mit bezahlten Modellaufrufen spielbar** | Ein Extraktor, der nur `nothing` antwortet, bucht `extract.failed`; Gefahren entstehen nur durch Extraktorzeilen | Weder Tests noch Spieler kommen ohne Schlüssel weiter |
| **Speichern pro Zug:** ≥ 3 verifizierte Rundreisen des ganzen Chats (GET/POST/GET) | ST-Host | Unnötige Last bei langen Kampagnen |
| **Kleinere Produktfehler:** „Alaric“ als festes Fallback an 5 Stellen, „pendings Offere“ im Hub, Board-„Annehmen“ nur in `#chat` | combat_view.js:30, hub.js:30, action_composer.js:822 | Wirkt unfertig |

Mein Gesamturteil: **Die Engine ist reifer als das Produkt um sie herum.** Der größte Hebel liegt nicht in neuer Mechanik und
auch nicht in neuer Optik. Er liegt darin, dass das Produkt seine Engine ernster nimmt: lokal entscheiden, was lokal
entschieden ist, und das Modell dort einsetzen, wo es Neues erzählt.

---

## 2. Die größten Potenziale (priorisiert)

1. **Lokale Auflösung bekannter Routine.** Wege an Orte, an denen man schon war, Kampfrunden über die GUI, Gilden-Routine und
   Jagdsuche. Die Engine kennt das Ergebnis jeweils schon vollständig, und der Erzähler fügt nichts Spielrelevantes hinzu.
   *Umgesetzt:* Wege (neu) und Kampfrunden (Host-Schalter). Gilden-Routine und Jagdsuche gab es schon.
2. **Ein eigener Host, der beweisbar dasselbe Spiel spielt.** Er ist Voraussetzung für Offline-Spiel, Lesbarkeit und eine
   saubere Eingabe. Außerdem ist er die Grundlage, um ST später zu einem dünnen Adapter zu machen. *Umgesetzt als
   `GameSession` mit Client.*
3. **Ein Kern, der ohne Modell spielbar ist.** Das dient als Produktmodus (Zug-Spiel, Reise ohne Netz) und als Prüfstand:
   Jede Regeländerung ist ohne bezahlten Aufruf durchspielbar. *Umgesetzt (Weltautor + Chronist).*
4. **Ein Aktionskatalog statt verstreuter Buttons.** Eine Lesart dessen, was gerade sinnvoll ist, speist Jetzt-Leiste,
   Strg+K und die Zuordnung von Freitext. *Umgesetzt.*
5. **Lesbarkeit als prüfbare Untergrenze statt als Stilfrage.** *Umgesetzt als Testgatter im Browser-Test.*
6. **Später:** ein einziger Orchestrator (ST als Adapter über `GameSession`), sobald ein Paritäts-Replay grün ist. Dazu ein
   Freitext-Schnellpfad für reine Verwaltungsaktionen. *Nicht umgesetzt, siehe 4.*

---

## 3. Was geändert wurde und warum

### 3.1 Engine (geteilt mit ST, dort standardmäßig aus)

| Änderung | Datei | Warum | ST-Schutz |
|---|---|---|---|
| **Lokale Reise** an Orte mit `known==='visited'`, `place.visited` oder in `scene.history`. Ausgenommen sind Dungeons, Begegnungen, offene Kämpfe, folgende Gruppenmitglieder, eigene Worte des Spielers und offene PULSE-Fenster. Prüfung: `localTurnEnd` (dasselbe `applyWorld` wie bei einer leeren Antwort) muss ohne Korrektur am Ziel enden. Sonst fällt der Zug *unverändert* in die Erzählung zurück, und `travel_told` nennt den Grund. | `src/v4/local_travel.js` (neu), `runtime.js` (+4) | U38: 5 von 18 Wegen gehen an bekannte Orte, das sind 165,6 s Wartezeit. Der Rückweg in die Gilde ist Routine. | Setting `travelNarration`: Standard `'always'` (= ST heute). Nur die Session setzt `'visited'`. |
| **Gildenschreiber am Tresen:** Nach Ankunft in einer Gildenhalle ohne sichtbares Tresenpersonal betritt zuerst ein bekannter Schreiber wieder die Szene. Nur wenn es keinen gibt, legt die Engine einen an (`source.why='desk'`). | `src/v4/shop_staff.js` (+30), `world.js` (+2) | Die Ankunft setzt `present` zurück. Nach einer lokalen Rückkehr fehlt der Schreiber, und Abgabe sowie Registrierung scheitern mit „No guild clerk in sight“. Offline gäbe es nie einen. | Inhaltsflag `rules.guild.staff_desk`: setzt nur `standaloneContent()` der Session, Pack und Testinhalte bleiben unverändert |
| Spielername statt „Alaric“ in der Kampfansicht | `ui/model/combat_view.js` | Fehlerbehebung | neutral |
| „1 pending offer / 2 pending offers“ | `ui/view/hub.js` | Fehlerbehebung | neutral |
| `take()` im Composer: Ein Host ohne ST-Nachrichtenereignisse übernimmt die reservierte Eingabe selbst | `action_composer.js` (+10) | Damit der Client denselben Composer unverändert nutzen kann | wird in ST nie aufgerufen |
| **Aktionskatalog** (reine Lesart): Kampf, Gilde (Registrierung, Brett, Annahme, Abgabe), Jagd, Wege, Rast, Angebote, Gespräch. Rangfolge, `inputFor` (exakter `naturalText`, damit lokale Pfade greifen) und `matchText` (Freitext → Aktion) | `ui/model/action_catalog.js` (neu) | Eine Quelle für Jetzt-Leiste, Strg+K und Freitext-Zuordnung | neu, von ST nicht verwendet |

`tests/session/st_guard.test.js` prüft, dass `index.js` weder `travelNarration` noch `staff_desk` kennt, dass die Testinhalte
das Flag nicht tragen und dass Session-Tests keine fremde URL erreichen.

### 3.2 `GameSession` – der zweite Host (`src/session/`, ~1150 Zeilen)

- **Zugschleife** über die echte Runtime (`prepareGenerationAsync` → Beleg oder Erzählung → `processReplyAny` →
  Weltlesung). Statusmaschine `idle → resolving → narrating → reading → idle`. **Eine** Warteschlange für Züge, Swipes,
  Rückspulen, Neu-Erzählen und Neu-Lesen. Ein Neustart bricht laufende Erzählungen über eine Epoche sauber ab, späte
  Schreibvorgänge werden verworfen.
- **Spielstand = ST-Transkript + Meta**: Revision, Fingerprint des gefalteten Zustands, Version. Laden verweigert neuere
  Formate. Liefert der Fold einen anderen Fingerprint, wird mit Warnung weitergespielt statt abgebrochen. Import und Export als
  ST-JSONL. Rückspulen behält den verworfenen Zweig.
- **Gateway** (OpenAI-kompatibel): Zeitlimit bis zum ersten Byte und Leerlauf-Limit pro Chunk, Fehlercodes `LLM_TIMEOUT` und
  `LLM_CANCELLED`. Der Erzählerprompt ist „cache-first“ aufgebaut: der stabile Teil vorne.
- **Telemetrie pro Rolle** (Planer, Erzähler, Extraktor, Forge, Kommentar), dazu Phasenzeiten und Speicherungen.
- **Offline-Weltautor** (`offline.js`): beantwortet die `expected_keys` der Engine deterministisch. Tätigkeiten bekommen die
  Engine-Minuten, Nehmen gilt als genommen, Bezahlen bleibt unbezahlt, der Tresen wird vom anwesenden Schreiber bedient. Für
  eine offene Gefahren-PULSE-Gruppe schreibt er eine Kreaturenzeile innerhalb von `fitsDanger`. Antworten durchlaufen dieselbe
  Firewall wie Modellantworten.
- **Chronist** (`chronicle.js`): ein kurzer Erzähltext aus Ereignissen und Ergebnis, *nicht* aus dem Engine-Block (der alte
  Regex-Ansatz meldete bei einem PULSE-Halt trotzdem eine Ankunft). Er unterscheidet Ankunft beim ersten Besuch und bei der
  Rückkehr und nennt Uhrzeit, Tätigkeit, Quest, Stufenaufstieg, Gold, Gefahr, anwesende Personen und Brett. Höchstens fünf
  Sätze, Varianten deterministisch aus `hash32`.

### 3.3 Server und Client (`client/`, ~1600 Zeilen)

- **`serve.mjs`** (ohne Abhängigkeiten): statische Dateien, Speicherstände, `/api/config` und `/api/llm` als Proxy. **Der
  Schlüssel bleibt auf dem Server.** Der Direkt-aus-dem-Browser-Modus ist nur mit `?dev` sichtbar. Schreiben mit veralteter
  Revision liefert 409 („in einem anderen Fenster geöffnet“).
- **Titel → Neue Kampagne (Stadt, Klasse, Startstil) → Spiel.** Fortsetzen, Laden und Import.
- **Log:** Jede Spielerzeile zeigt sofort gebuchte Chips (Ort, Zeit, HP, XP, Gold, Beute, Auftrag). Darunter steht der
  Chronik- oder Erzähltext. `#`-Befehlszeilen sind unsichtbar. Belege erscheinen in Proportionalschrift statt als
  Monospace-Block.
- **Kampfrunden-Karte:** pro Schritt eine Zeile, z. B. „Lantern Mouse → you · Bite · −4 HP (36/40)“. Dazu eine Abschlusszeile
  mit XP. Die Rohdaten der Engine liegen zugeklappt darunter.
- **Jetzt-Leiste:** die bis zu 7 nützlichsten Katalogeinträge mit Tastenkappe **1–7**. Sie reagiert nur, wenn kein Textfeld
  fokussiert ist. Ansichten öffnen den Hub-Bereich; Gesprächsentwürfe füllen das Eingabefeld.
- **Strg+K** durchsucht alle Aktionen, Ansichten (Bogen, Inventar, Aufträge, Karte), Infos, Rast und Sitzungsbefehle.
  **Alt+Ziffer ist entfernt**, weil es unter Linux den Browser-Tab wechselt.
- **Offline-Ehrlichkeit:** Aktionen, die ein Modell brauchen (Gespräch, Lehren), sind mit Begründung deaktiviert.
- **Getippte Befehle offline:**
  - Beginnt der Text mit einem Verb, das die *Art* einer Aktion nennt („go/walk“, „attack“, „search/hunt“, „rest“, „turn
    in“, „read the board“), spielt der Client diese Aktion. Ein Hinweis zeigt, wie der Text gelesen wurde: `"rest a while"
    → Rest for an hour`.
  - Ein Satz, der nur ein Wort mit einer Aktion teilt, wird als Vorschlag angeboten; ein zweites Enter spielt ihn.
  - Registrieren und Auftrag annehmen werden immer zuerst vorgeschlagen, nie direkt gespielt.
  - Alles andere wird *nicht* stumm verworfen; ein Hinweis unter dem Eingabefeld erklärt, was geht.
- **Lesbarkeitsuntergrenze:** Text mindestens 14 px (auch für `small`, `kbd` und Hub-Metadaten), Bedienflächen mindestens
  44 px, sichtbarer Fokus. Der Hub wird *wiederverwendet* und nur über Tokens umgestaltet.
- **Bühne, Atlas, Atelier und Bücher sind nicht eingebunden.** Die DOM-IDs (`#chat`, `#send_form`) bleiben kompatibel, ein
  späteres Einhängen ist möglich, sobald der Figuren-Overhaul von Codex fertig ist.

### 3.4 Werkzeuge und Tests

- `tools/session_perf.mjs`: Referenzroute vorher, nachher und offline; U38-Wegeanalyse; Speicherkosten. Ohne Modellaufruf.
- `tools/package_client.sh`: baut das Testpaket.
- `client/start.sh` und `start.cmd`: starten den Offline-Server ohne Schlüssel in der Umgebung.
- Neues Testthema `sitzung` (8 Dateien, 63 Tests), unter anderem:
  - **Offline-Schleife** in drei Städten;
  - eine **Gefahr unterwegs offline**: Der Weltautor besetzt das gezogene Tier, der Kampf läuft lokal bis zum Ende;
  - **getippte Befehle** auf einem festen Katalog;
  - **Lokale Reise** mit Ereignis- und Fold-Gleichheit gegen den erzählten Pfad, außerdem Abgabe nach lokaler Rückkehr durch
    *denselben* Schreiber und Gegenproben (PULSE, Dungeon, eigene Worte, Gruppe, Nehmen);
  - **Schreiber und Erzählkontext:** Der Schreiber, den die Geschichte der Halle gab, kommt zurück. Es gibt nur einen
    Schreiber pro Halle, nie einen in ihren Räumen. Der nächste erzählte Zug erfährt vom lokalen Weg;
  - **Sitzungsintegrität** (Warteschlange, Epochen, Rückspulen und Wiederherstellen, Versions- und Fingerprint-Prüfung);
  - **Gateway** (Zeitlimits, abgeschnittene Antworten);
  - **Server** (409, keine Schlüssel im Browser);
  - **Browser-End-to-End:** echter Chromium, nur Zifferntasten.

### 3.5 Interne Gegenprüfung (vor der unabhängigen)

Drei Prüfer (Engine/ST, Session/Offline, Client) haben den Experiment-Diff unabhängig durchgesehen. Jeder Befund ist mit
einem Skript reproduziert. Ein vierter Prüfer hat versucht, jeden zu widerlegen: 14 hat er bestätigt, 3 waren zu dem
Zeitpunkt schon behoben. **Alle 17 sind behoben.** Für 14 gibt es Tests, die vor der Korrektur fehlschlagen.
Ohne eigenen Test sind drei: der Kampfkommentar (die Stimme „comment“ lässt sich ohne Modell nicht gezielt auslösen), die
frühen Chips und der Satz bei einem passierbaren Hindernis.

| Schwere | Befund | Korrektur |
|---|---|---|
| hoch | **Script-Injektion:** Board-Fragmente wurden aus `display_text` übernommen, in dem auch die Modellantwort bzw. der Inhalt einer importierten Datei steht | Allowlist-Neuaufbau (nur Tags und Attribute aus hud.js), der Antworttext wird vorher herausgeschnitten |
| hoch | **Der Server lieferte `client/local.config.json` aus**, also den Schlüssel | Schlüsseldatei, versteckte Dateien und Spielstände sind nie statisch erreichbar |
| hoch | **Enter verlor die Markierung „generiert“ einer GUI-Wahl**: Wege, Gildenroutine und Runden wurden mit Enter erzählt, mit der Maus nicht | Enter sendet direkt statt eines synthetischen Klicks |
| hoch | Ein **Kampfkommentar**, der nach der nächsten Wahl eintraf, machte diese Wahl ungültig | Der Kommentar schmückt nur, solange nichts nachkam |
| mittel | **DNS-Rebinding:** Host und Origin wurden nicht geprüft | Nur IP-Adressen und `localhost` werden bedient |
| mittel | **Zweiter, namenloser Gildenschreiber** nach jeder lokalen Rückkehr, obwohl die Geschichte einen Schreiber eingeführt hatte | Der Schreiber der Geschichte kommt zuerst zurück; einer pro Halle, nie in ihren Räumen |
| mittel | Offline: eine **benannte Population** wurde als schwacher Stellvertreter besetzt; **Banditen** wurden behauptet, ohne zu erscheinen; ein **passierbares Hindernis** hieß „blockiert“ | Besetzung nur, wenn die Welt genau diese Population bindet; die Chronik erzählt nur, was gebucht ist |
| mittel | **Rückspul-Zweig**: eine ID, die der Server ablehnt; der Fehler wurde verschluckt | gültige ID, Fehlermeldung statt Schweigen |
| mittel | **Jetzt-Leiste**: Gehaltene Taste oder Doppelklick buchten zweimal | Taste mit Wiederholung ignoriert, keine zweite Auslösung, solange der Zug läuft |
| mittel | Ein Zug rendert **das ganze Log neu** (18 von 25 Einträgen) | höchstens die betroffenen Einträge (≤ 4) |
| niedrig | Nach einem lokalen Weg wiederholte der nächste Erzählzug **„he did not get to X“** und erfuhr nichts vom Weg | `BOOKED SINCE` nennt den Weg; das veraltete Turn-End entfällt |
| niedrig | Frühe Chips zählten den Spieler-Record **doppelt** (XP ×2) | Antwort = null für frühe Chips |
| niedrig | Rückspulen während der Erzählung: Zweig mit halber Antwort und falschem Fingerprint | Antwort ohne Record entfernt, eigener Fingerprint |
| niedrig | Neu-Erzählen zeigte „idle“ während des Weltlesens | Status „reading“ |
| niedrig | Gildenschreiber auch in Räumen einer Halle | nur in der Halle selbst |

Zusätzlich hat die eigene Sichtprüfung der Screenshots zwei Fehler gefunden:

- „rest a while“ wurde als „Recover a surveyor's compass“ gelesen. Jetzt entscheidet das Verb über die *Art* der Aktion,
  nicht ein Titelwort.
- Ein abgelehnter Freitext schloss den offenen Hub-Bereich. Jetzt wird er wiederhergestellt.

Der Browser-Test war welt-abhängig: Etwa jeder fünfte Lauf schlug fehl, weil manche Welten zwei Jagden brauchen. Er spielt
jetzt eine feste Welt (`?seed=5`).

---

## 4. Verworfene Alternativen

Ein Designpanel mit drei unabhängigen Blickwinkeln (Spieldesign, UX, Architektur) und einem Richter hat die Kandidaten
bewertet. Verworfen bzw. zurückgestellt wurden:

| Alternative | Grund |
|---|---|
| **Freitext-Schnellpfad für Verwaltungsaktionen** (Ausrüsten, Benutzen) | Hängt an Zitatspannen des Planers, die nur ein bezahltes Modell liefert; ohne Live-Aufrufe nicht validierbar. Die GUI bucht diese Aktionen bereits ohne Aufruf. **Erster Kandidat für die nächste Runde.** |
| **Schalter „Schnell/Erzählt“ pro Zug** | Ein dritter Weltautor-Modus online ist eine Produktentscheidung. Die vier lokalen Pfade decken die häufigen Fälle mit einer Regel ab. |
| **Deterministischer Welt-Tick** (Karawanen, Preis- und Bedrohungsdrift) | Widerspricht WELT-21/22 und ENT-155 („keine Hintergrundsimulation“, „keine Tick-Prozesse“). |
| **Regionale Preisfaktoren** | ENT-417/441: „keine Neubalance“. |
| **Datengetriebene Slot-Registry** | 14 Stellen, darunter das Atelier (Codex); das Spielersymptom (Köcher) ist seit .321 behoben. |
| **ST-Interceptor jetzt durch `GameSession` ersetzen** | Der richtige Endzustand, aber ST bleibt in diesem Experiment unverändert. Vorbedingung ist ein grünes Paritäts-Replay. |
| **Neuer Event-Store mit Upcastern / JSONL-Anhängeformat** | Das Transkript *ist* das Log. Speichern kostet 14–30 ms bei 1,2–1,4 MB, also kein Bedarf. |
| **Volle Bühne im Client v1** | frame.css übernimmt `#sheld`/`#chat` mit 19 `!important`; die 29-px-Buttons des Ateliers liegen im Shadow DOM; die Dateien gehören Codex. |
| **Hub-Bereiche neu bauen** | hub.js und der Composer decken alle Aktionen mit Engine-Vorprüfung ab. Neu ist nur, was fehlte. |
| **Prompt-Cache-Marker, Prompt-Verschlankung, Extraktor-Modellwechsel** | Ohne bezahlte Aufrufe nicht prüfbar. In .203 kostete ein Prompt-Merge semantischen Recall (87,4 % → 67,3 %). |
| **Extraktor-Sperre aufheben / Planer und Extraktor parallel** | Kausalität: Der Planer muss die gebuchte Welt lesen. |
| **Offline soziale PULSE, Gruppen- und Kapitulationsverhandlungen** | Brauchen autorisierte Inhalte oder ein Modell; offline sind sie mit Begründung deaktiviert. |
| **Brett-Vielfaltsquote (U37-10)** | Vom Nutzer als „Vorschlag, nicht beschlossen“ markiert. |
| **Größere `bookedSince`-Obergrenze** | Würde den Erzähler-Vertrag in ST ändern und ist live nicht prüfbar. Als Risiko notiert. |

---

## 5. Nachweisbare Verbesserungen

### 5.1 Tests

| | Basis `65b5d621` | Experiment |
|---|---|---|
| Release-Profil | 1238/1238, 132,8 s | **1321/1321**, 141,8 s (nach dem Online-Lauf; vorher 1301/1301) |
| davon unverändert alte Tests | 1238 | 1238, keiner gelockert oder entfernt |
| Thema `sitzung` (neu) | – | 69 Tests in 9 Dateien, davon 4 im Browser (1 End-to-End offline, 3 online gegen einen Schein-Anbieter) |
| Online-Befunde (neu) | – | 20 Tests in `online_block`, `arch4_failsoft`, `ap04_booked_since`, `session`, `gateway_prompt`, `client_online`; jede Prüfung einer Korrektur scheitert auf dem Stand davor, dazu eine Gegenprobe |

### 5.2 Modellaufrufe und Wartezeit (Referenzroute, `tools/session_perf.mjs`)

Die Route verläuft wie in U38: Gildenhalle → Registrierung → Auftrag → Reise → Suche → Kampf → Rückweg → Abgabe → Stadt → Gilde.
Die Wartezeit ist mit den U38-Medianen simuliert: Erzähler 17,7 s, Extraktor 10,4 s.

| | Eingaben | Modellaufrufe | erzählte Züge | simulierte Wartezeit | gleiches Ergebnis |
|---|---|---|---|---|---|
| **vorher** (ST heute: jeder Weg erzählt, ohne Bühne jede GUI-Runde erzählt) | 13 | **16** (8 E + 8 X) | 8 | **225,2 s** | ja |
| **nachher** (Session online: `visited`, lokale Runden) | 12 | **12** (6 + 6) | 6 | **168,9 s** (−25 %) | ja |
| **offline** | 12 | **0** | 6 (Chronik) | **0 s** | ja |

Die Route braucht nachher eine Eingabe weniger: Das Brett erscheint bei Ankunft direkt im Log, „Brett lesen“ entfällt.

Warum die übrigen Wege erzählt bleiben, protokolliert die Engine pro Zug in `travel_told`:

- viermal Erstbesuch (Gildenhalle, Umland, Stadttor, Stadtmitte);
- einmal ein offenes PULSE-Fenster.

**Neue Orte werden weiterhin erzählt; das ist gewollt.**

**U38 (letzter persönlicher Playtest):** 18 HUD-Wege. Davon führen **5 an Orte, an denen der Spieler schon stand**. Diese
5 kosteten in der Aufzeichnung **165,6 s** von 587,9 s Erzähler- und Extraktorzeit für Wege; mit der lokalen Reise entfällt
diese Zeit. Der Richter schätzte mit lockereren Kriterien mindestens 7 Wege. Ich zähle konservativ:

- Rückwege aus Dungeons bleiben erzählt;
- Wege mit eigenen Worten des Spielers bleiben erzählt.

**Kampf:** Eine GUI-Runde kostet **2 → 0 Aufrufe** (U36-22: 3 Runden ≈ 92,7 s → lokal je ≈ 30 ms Engine).

### 5.3 Offline

- Kernschleife in **Alderwatch, Glassmere und Ashbridge**: Erschaffung → Registrierung → Auftrag → Reise → Suche →
  Kampf → Rückweg → Abgabe → **Stufe 2**. **0 Modellaufrufe**, gültiger Zustand, Fingerprint vor und nach
  Speichern/Laden gleich, Median pro Zug unter 150 ms.
- **Im Browser:** ein getippter Befehl („go to the guild hall“), danach Zifferntasten bis zur Abgabe, Stufe 2, eine
  Kampfrunden-Karte, keine `#`-Zeile, keine Seitenfehler und keine HTTP-Fehler.
- **Gefahr unterwegs offline:** Ein auf der Straße gezogenes Wildschwein wird vom Weltautor besetzt. Es steht in der Szene
  und ist angreifbar; der Kampf läuft lokal bis zum Ende, mit 0 Aufrufen und gültigem Zustand.
- Lange Kampagne, 200 Züge offline: Zug etwa 65–80 ms, kompletter Fold 6–8 ms.

### 5.4 Bedienung und Lesbarkeit

| Messgröße | ST-Bühne / Chat heute | Client |
|---|---|---|
| Interaktionen bis zur wichtigsten Aktion | 3–4 (Hub-Reiter → Bereich → Button → Senden) | **1 Taste** (Jetzt-Leiste) |
| Tastatur-Schleife bis Stufe 2 | nicht möglich (Zifferntasten nur im Kampf auf der Bühne) | **9 Tasten** im gemessenen Lauf (Test-Obergrenze 20, je nach Welt), 0 Mausereignisse |
| Text unter 14 px | 9,8–13 px im Hub, 29-px-Buttons im Atelier | **0** (Browser-Audit im Test) |
| Bedienflächen unter 44 px | mehrere | **0** |
| `#`-Befehlszeilen / Monospace-Systemblöcke im Log | sichtbar | **keine**; Belege als lesbare Zeilen |
| Kampfrunde verständlich | Engine-Block oder Erzählprosa | Rundenkarte: Schritt, Schaden, verbleibende HP, XP |
| Offline-Freitext | – | Befehle werden gespielt („rest a while“ → Rast), Sätze vorgeschlagen oder mit Hinweis abgelehnt |
| Name des Helden in Kampfansicht | „Alaric“ fest | Name des Spielers |

### 5.5 Speichern

| | ST heute | Session |
|---|---|---|
| Schreibvorgänge pro Zug | ≥ 3 verifizierte Rundreisen des ganzen Chats | **1 pro abgeschlossenem Schritt** |
| U38-Größe (131 Nachrichten, 1,16 MB) | – | 14 ms Hauptthread (Clone + Stringify) |
| 200 Züge (405 Nachrichten, 1,39 MB) | – | 17 ms |
| Rekonstruktion | Fold | Fold **plus Fingerprint-Vergleich beim Laden** |

### 5.6 Endlauf (Stand `9bcfbd61`)

| Lauf | Ergebnis |
|---|---|
| `npm run test:release` | **1301/1301**, 122,6 s, 0 Fehler, 0 Abbrüche, 0 Skips |
| `node --test tests/session/*.test.js` | 63/63, darunter der Browser-Test (feste Welt `?seed=5`, mehrfach wiederholt) |
| `node tools/session_perf.mjs` | Route: vorher 16 Aufrufe (225,2 s), nachher 12 (168,9 s), offline 0; gleiches Ergebnis. Engine-Median 26–42 ms pro Eingabe; Speichern U38 14 ms, 200 Züge 17 ms |
| Testpaket entpackt, Server ohne Schlüssel | Neue Kampagne, Erschaffung, getippter Befehl „go to the guild hall“ → Gildenhalle; 0 Aufrufe, keine Seitenfehler, kein HTTP-Fehler; `/client/local.config.json` → 404; Spielstand geschrieben |
| `npm run smoke:st:isolated` (gepinntes SillyTavern 1.19.1 in einer Sandbox, Mock-Provider) | **OK, Kampagne `campaign_current` 81/81 Prüfungen**, Exit 0, kein Schlüssel, persönliche Installation unberührt |

### 5.7 Online-Lauf mit echtem Modell (nach dem Bericht, mit Freigabe)

Nach Abgabe des Berichts wurden Online-Tests mit einer Obergrenze von **1 $** freigegeben. Alle bezahlten Aufrufe liefen
über einen eigenen Kosten-Wächter vor OpenRouter. Der Wächter:

- fixiert die Route des Projektprofils (`tools/st_live/live/openrouter.mjs`: Anbieter Wafer, keine Ausweichanbieter);
- schreibt jeden Aufruf mit Tokens, Kosten und Zeiten mit, samt Anfrage und Antwort;
- lehnt ab 0,90 $ jeden weiteren Aufruf ab.

Der Schlüssel lag nur beim Proxy der Umgebung, nie im Browser oder im Repository.

**Verbraucht: 0,12 $ in 193 Aufrufen** (Obergrenze 1 $; 191 über den Wächter, 2 direkte Prüfaufrufe).

| Lauf | Werkzeug | Aufrufe | Kosten | Ergebnis |
|---|---|---|---|---|
| run1, Session „nachher“ | `tools/session_online.mjs` | 29 | zusammen 0,052 $ | 25 Eingaben, 11/11 Weltlesungen übernommen, Stopp, Rückspulen, Speichern → Laden mit gleichem Fingerprint |
| run2, Session „vorher“ (wie ST heute) | `tools/session_online.mjs --only before` | 27 | (gleichzeitig) | gleiches Ergebnis (Stufe 3, 60 Gold) |
| browser1, Client mit Standardeinstellungen | `tools/client_online.mjs` | 22 | (gleichzeitig) | **5 von 6 Weltlesungen gescheitert** (siehe unten), sonst ohne Seitenfehler |
| Routenvergleich (A/B, 3 × 20 Aufrufe) und 4 Einzelprüfungen | Skript im Scratchpad | 64 | 0,041 $ | kein klarer Vorteil einer Route, solange der Anbieter schnell ist |
| browser2, Client nach den Korrekturen | `tools/client_online.mjs` | 20 | 0,011 $ | **7 von 7 Weltlesungen übernommen**, 0 Notaufrufe, Neuladen identisch |
| run3, Session „nachher“ nach den Korrekturen | `tools/session_online.mjs --only after` | 28 | 0,017 $ | 22 Eingaben, **11/11 Weltlesungen übernommen**, 0 Notaufrufe; erzählter Zug im Median 14,8 s, erste Wörter nach 5,7 s; „Go to Glassmere“ aus der Halle wird jetzt als Weg in die Straßen erzählt; Speichern → Laden gleich |

**Route vorher/nachher mit echtem Modell** (dieselben 16 GUI-Eingaben, Session im ST-Profil gegen Session-Standard):

| | Modellaufrufe | erzählte Züge | Modellzeit | Kosten |
|---|---|---|---|---|
| vorher (jeder Weg und jede GUI-Runde erzählt) | 27 | 13 | 487 s | 0,0161 $ |
| nachher (`visited`, lokale Runden) | **16** | **7** | **386 s** | **0,0092 $** |
| Änderung | −41 % | −46 % | −21 % | −43 % |

Ein erzählter Zug kostet 0,0012–0,0015 $. Ein lokaler Zug kostet 0 Aufrufe und 23–56 ms Engine-Zeit.

Die simulierte Ersparnis aus 5.2 (−25 % Wartezeit) bestätigt sich in der Richtung. Die Modellzeit sinkt hier nur um
21 %, weil der Anbieter während der Läufe zeitweise langsam war:

- zwischen 16:05 und 16:25 UTC liefen 17 von 24 Erzähleraufrufen im langsamen Modus (Median 32,9 s statt 6,2 s);
- dadurch lag der Median pro erzähltem Zug bei 43 s; der letzte persönliche ST-Playtest lag bei 45,2 s.

Ein Routenvergleich gegen 17:00 UTC (fixierter Anbieter, Durchsatz-Sortierung, freie Wahl; je 10 Erzähler- und 10 Extraktoraufrufe)
fand **keinen** belastbaren Unterschied: Alle drei Varianten landeten bei Wafer, das inzwischen wieder schnell war
(Erzähler-Median 5,2 / 4,6 / 4,8 s). Die fixierte Route bleibt deshalb unverändert.

**Prompt-Cache:** 69–83 % der Erzähler-Prompttokens kamen aus dem Cache. Das spart beim günstigen Anbieter nur etwa
1,4 % der Kosten, verkürzt aber die Zeit bis zum ersten Wort.

#### Befunde

38 Befunde aus vier Blickwinkeln, jeder einzeln gegengeprüft:

- 33 bestätigt;
- 3 widerlegt (WR-4: der vorgesehene Ausweichweg; WR-6 und COST-2: Doppelungen mit anderer Ursache);
- 2 unsicher (WR-5, als NF-4 bestätigt und behoben; OBS-1 per Direktaufruf widerlegt: OpenRouter liefert Kosten und
  Reasoning-Tokens auch ohne Zusatzflag).

Die wichtigsten Befunde und ihre Behebung:

| Befund | Wirkung im Lauf | Behebung | Test, der vorher scheitert |
|---|---|---|---|
| **B1/WR-1** Client sendet ohne Einstellung keine Reasoning-Vorgabe | Extraktor verbraucht 4000 Reasoning-Tokens, 11 von 12 Aufrufen enden mit `length`; 5 von 6 Weltlesungen scheitern; erzählter Zug im Median 87,6 s | Client sendet die Vorgabe des Presets (`low`) bei jedem Aufruf, der Server reicht sie weiter | `client_online.test.js` |
| **WR-2/B9** Notaufruf nach Erschöpfung wiederholt dieselbe Anfrage | zwei identische leere Antworten | Notaufruf mit Hinweis „nicht abwägen“ und 6000 Tokens (`runtime.js`, E1) | `arch4_failsoft.test.js` |
| **WR-5/NF-4** veraltete Korrektur „left open … action 1“ | Erzähler hört sie noch Züge später | eigener Wortlaut für gescheiterte Lesung; die Zeile entfällt, sobald ein späterer Schritt derselben Art gebucht ist (E2) | `arch4_failsoft.test.js`, Aufzeichnung als Fixture |
| **NF-1** „Go to Glassmere“ aus der Gildenhalle | Geschichte lässt den Helden in der Halle, Engine bucht ihn auf die Straße | GO-, gekoppelte GO- und WAY-TIME-Zeile sagen „out of … into the streets of …“ (E5) | `online_block.test.js` |
| **NF-2** erfundene Belohnungen und „neue“ Aushänge | „The capture pays best“, obwohl er am wenigsten zahlt | Regelzeile an der Liste, Belohnungen der Engine, wenn das Brett heute gelesen wurde (E6) | `online_block.test.js` |
| **NF-6** Max-HP nach Stufenaufstieg | Block widerspricht sich (72/85 unter 72/95) | STATE NOW nimmt das Maximum aus dem Bogen (E3) | `online_block.test.js` |
| **NF-7** abgeschnittene Bezeichnungen | „the the biggest of them, heavy-shouldered, i“ | ein Artikel, Schnitt an Wort- oder Satzteilgrenze, Szenenkennung bei gleichem Bild (E4) | `online_block.test.js` |
| **NF-5** Lore-Aktivierung anders als ST | fremde Reichs-Lore in 13 Glassmere-Anfragen | ganzes Wort, Suchtiefe 2, Budget wie ST; Paritätstest gegen die ST-Simulation (60 Zufallsfälle) | `gateway_prompt.test.js` |
| **NF-9** abgebrochene Erzählung | Buchungen gälten als „already shown“ | Eingabe wird markiert; nächster Zug hört „BOOKED, NOT YET TOLD“ | `session.test.js` |
| **B2/B6** Knöpfe unter der entstehenden Antwort | „kleines leeres Kästchen“, anklickbar | keine Knöpfe beim Erzählen, Cursor in der Zeile | `client_online.test.js` |
| **B3/WR-3/B5** „Apply again“ unter jeder gescheiterten Antwort | Knöpfe ohne Wirkung, doppelte Chips | nur an der neuesten Antwort; sonst ein ruhiger Hinweis mit Grund | `client_online.test.js` |
| **B4/WR-7, B7, B8** Statuszeile und Fortsetzen | „1 waiting“ beim einzigen Zug; Weltlesung fehlte in der Zeit; nach Neuladen kein Weg zur Erzählung | ehrliche Zeile (Weltlesung, „engine only“, „not told“); „This turn was not told yet. [Narrate it]“; Fortsetzen landet am Ende | `client_online.test.js` |
| **WR-10/B11** Werkzeuge zeigten die Fehler nicht | browser1 meldete einen sauberen Lauf | beide Werkzeuge zählen Weltlesungen und brechen bei erschöpftem Reasoning mit Exit 1 ab | – |

Nach den Korrekturen (browser2):

| | browser1 (vorher) | browser2 (nachher) |
|---|---|---|
| Weltlesungen übernommen | 1 von 6 | **7 von 7** |
| Extraktoraufrufe mit `length` | 11 von 12 | **0 von 7** (höchstens 2230 Reasoning-Tokens) |
| Notaufrufe des Extraktors | 6 | **0** |
| erzählter Zug, Median (Wandzeit im Browser) | 87,6 s | **17,5 s** (max. 25,0 s) |
| erste Wörter sichtbar, Median | 12,6 s | **6,2 s** |
| lokaler Schritt, Median | 139 ms | 181 ms |
| Seitenfehler / fehlgeschlagene Anfragen | 0 / 0 | 0 / 0 |
| Neuladen: Revision und Fingerprint gleich | ja | ja |

Die schnellere Wandzeit hat zwei Ursachen, die sich nicht sauber trennen lassen: Die gescheiterten Lesungen mit ihren
Notaufrufen fallen weg, und der Anbieter lief bei browser2 im schnellen Modus. Die Weltlesungen sind dagegen eindeutig
der Effekt der Korrektur: Jeder Extraktoraufruf trug jetzt die Vorgabe `low`.

Der Weg in die Straßen (E5) wirkt in run3: Die Zeile lautet „GOES — out of Adventurers' Guild hall into the streets of
Glassmere“, und die Geschichte führt den Helden aus der Halle auf den Platz. Im ersten Lauf blieb er in der Halle.

Die Gildenbrett-Regel wirkt im Lauf: Auf die Frage nach Arbeit nennt die Schreiberin alle vier Belohnungen richtig
(200/110/135/135 Gold), und „The grotto pays best“ stimmt. Die „Narrate again“-Fassung derselben Szene erfindet aber
weiter einen Aushang-Rhythmus („Fresh notices go up by the hour“). Das ist Modellrauschen, das eine Regelzeile nicht
vollständig verhindert.

**Nicht behoben, bewusst:**

- **WR-4:** Scheitert die Lesung einer erzählten erfolgreichen Jagd, erreichen die gezeigten Tiere die Welt nie. Der Spieler
  sucht erneut. Das ist der vorgesehene Ausweichweg; seit den Korrekturen scheitern Lesungen kaum noch.
- **WR-8, NF-8:** Modellfehler in sonst treuen Antworten: ein nicht erzählter Weg, falsche Anzahlen, Positionen, Uhrzeiten.
- **WR-9:** Eine Lesung brauchte 3754 von 4000 Tokens. Der Notaufruf hat jetzt 6000; in den Nachläufen lag das Maximum bei 2836.
- **LAT-2/LAT-3:** Ob Reasoning `minimal` für den Erzähler reicht, braucht ein Qualitätsurteil über viele Antworten. Das
  wäre eine größere bezahlte Messung und ist nicht gemacht.
- Die Überschrift `CORRECTIONS` steht weiter über Zeilen, die keine Korrekturen sind (zum Beispiel BOOKED SINCE). Eine
  Umbenennung ändert jeden Erzählerprompt in ST und gehört in einen eigenen Playtest.

**Endlauf nach dem Online-Lauf:**

| Lauf | Ergebnis |
|---|---|
| `npm run test:release` | **1321/1321**, 141,8 s, 0 Fehler, 0 Abbrüche, 0 Skips |
| `node --test tests/session/*.test.js` | **69/69**, darunter 4 Browser-Tests |
| `npm run smoke:st:isolated` | **OK, Kampagne `campaign_current` 81/81 Prüfungen**, Exit 0, kein Schlüssel |
| browser2 / run3 (bezahlt) | 7/7 und 11/11 Weltlesungen übernommen, 0 Seitenfehler, Neuladen und Laden mit gleichem Fingerprint |

**Beide Hosts:** Alle Engine-Korrekturen (E1–E6) liegen in der geteilten Engine und wirken auch in SillyTavern. NF-9 betrifft
nur den eigenständigen Host: ST behält gestoppte Antworten und setzt die Marke nie. Der isolierte ST-Smoke danach:
**OK, Kampagne `campaign_current` 81/81 Prüfungen**.

---

## 6. Nachteile und Risiken

1. **Online ist nur kurz getestet.** Drei Läufe mit einem Modell über einen Anbieter, zusammen 0,12 $ (5.7). Die Weltlesung
   und die Bedienung sind jetzt belegt, die Erzählqualität über lange Sitzungen nicht. Modellfehler bleiben (falsche
   Anzahlen, erfundene Aushang-Rhythmen), und der Anbieter wechselt zeitweise in einen langsamen Modus (Median 32,9 s statt
   6,2 s pro Erzählung). Online bleibt im Client als *Beta* gekennzeichnet. **SillyTavern bleibt vorerst der primäre
   Online-Host.**
2. **Lokale Wege verlieren Erzählung.** Das ist gewollt, aber bei langen lokalen Strecken sieht der nächste erzählte Zug wegen
   `bookedSince` (Obergrenze 4 Zeilen) nur die letzten Buchungen. Der Engine-Block enthält die aktuelle Szene, daher ist der
   Schaden gering. Eine höhere Obergrenze ist verworfen (siehe 4).
3. **Der Gildenschreiber ist eine Host-Regel.** Er existiert nur, wenn die Session das Flag setzt. Würde ST die lokale Reise
   übernehmen, müsste ST auch das Flag übernehmen. Sonst fehlt nach einer lokalen Rückkehr der Schreiber, *genau wie heute*
   nach einer Rückkehr ohne Erzählung.
4. **Die Chronik ist knapp und wiederholt sich auf Dauer.** Der Variantenpool ist klein. Sie ist ein Statusbericht in
   Prosaform, kein Erzähler.
5. **Menschliche Gefahren offline.** Tiere auf der Straße besetzt der Weltautor; das ist getestet. Bei Gefahren durch
   Personen, etwa Banditen, hält die Straße offline nur an („Something hostile bars the way“). Es erscheint niemand, denn
   dafür bräuchte es ein Modell oder autorisierte Inhalte.
6. **Freitext offline:** Nur Befehle, die einer Aktion des Katalogs entsprechen, werden gespielt. Es gibt keinen Planer
   ohne Modell, und Gespräche bleiben online.
7. **Zwei Hosts für eine Runtime.** Solange ST und Session parallel existieren, kann Verhalten auseinanderlaufen. Das
   Paritäts-Replay (U38 über beide Hosts) ist **nicht gebaut**; das ist die wichtigste offene Lücke vor einer Übernahme.
8. **Lange Importe:** Das Log rechnet Chips nur für die letzten Einträge neu, misst aber keine Kampagnen mit mehr als 500
   Zügen.
9. **Nicht umgesetzt aus dem Bauplan:**
   - `withdraw()` für vorausgeschriebene Eingaben;
   - ein `resolved`-Ereignis vor der Erzählung;
   - Todesdialog;
   - grafische Erschaffungskarten;
   - Szenenbanner;
   - Phasenleiste mit Zeitvergleich;
   - vollständiges Audit über 14 Zustände (geprüft sind die Zustände der Spielschleife).

---

## 7. Empfehlungen zur Übernahme

In dieser Reihenfolge, jeder Schritt einzeln reversibel:

1. **Sofort übernehmbar, ohne Risiko:** die Fehlerbehebungen (Spielername statt „Alaric“, Pluralform im Hub). Außerdem
   `local_travel.js` und `deskClerk` als *Code*: Beide sind in ST ohne Konfigurationsänderung wirkungslos, und der
   Wächtertest belegt das.
   **Ebenso die Engine-Korrekturen aus dem Online-Lauf (E1–E6, 5.7):** Sie ändern nur, was der Erzähler liest, und den
   Notaufruf des Extraktors. Sie sind einzeln getestet, und der ST-Smoke bleibt grün. In ST sollte man trotzdem einen
   Playtest abwarten, weil sich der Wortlaut jedes Erzählerprompts ändert.
2. **In ST testweise einschalten:** `travelNarration: 'visited'` **zusammen mit** `rules.guild.staff_desk` in einem
   Playtest (U39). Danach entscheiden, ob Rückwege ohne Erzählung sich gut anfühlen. Messgröße: Wartezeit pro Weg und das
   Spielergefühl.
3. **Den Client als Offline-Produkt und Prüfstand nutzen:** jede Regeländerung zusätzlich durch die Offline-Schleife laufen
   lassen (`node --test tests/session/offline_loop.test.js`, < 10 s, ohne Schlüssel).
4. **Paritäts-Replay bauen** (U38 über den ST-Pfad und die Session im ST-Profil, Fingerprints pro Zug vergleichen). Erst
   wenn es grün ist, ST als dünnen Adapter über `GameSession` umbauen. Dann gibt es einen Orchestrator statt zwei.
5. **Danach:** Freitext-Schnellpfad für Verwaltungsaktionen (mit Live-Messung), die Bühne von Codex in den Client einhängen,
   Prompt-Präfix-Wiederverwendung messen.

**Nicht übernehmen**, ohne länger live zu spielen: den Online-Modus des Clients als Ersatz für ST. Der kurze Online-Lauf
zeigt, dass der Weg funktioniert und günstiger ist (−43 % Kosten auf derselben Route). Über Erzählqualität und lange Sitzungen
sagt er wenig.

---

## Anhang A – Messbefehle

```
cd avereth-engine
npm run test:release                                   # Release-Profil
node --test tests/session/*.test.js                    # Thema sitzung
node tools/session_perf.mjs --json perf.json           # Route, U38, Speichern
sh client/start.sh                                     # Offline-Client auf http://127.0.0.1:8417
sh tools/package_client.sh                             # Testpaket
# Online, KOSTENPFLICHTIG: nur über einen Proxy, der den Schlüssel ergänzt und eine Kostengrenze erzwingt
node tools/session_online.mjs --endpoint <proxy>/v1/chat/completions --out <dir> [--only after|before]
node tools/client_online.mjs  --endpoint <proxy>/v1/chat/completions --out <dir>
```

## Anhang B – Commits

| Commit | Inhalt |
|---|---|
| `c13520c1` | Session-Kern: Avereths Zugschleife ohne SillyTavern |
| `01cdcf77` | Server, Offline-Chronik, GUI-Vorausschreiben |
| `598e0c2c` | Client, Session-Härtung, lokale Reise |
| `dd3e97e0` | Offline-Weltautor, Ereignis-Chronik, Gildenschreiber, Aktionskatalog |
| `76c2d6b2` | Jetzt-Leiste, Rundenkarten, Lesbarkeitsuntergrenze, Messungen |
| `143da127` | Startskripte, README, Paketbau, Screenshots |
| `96b6aaf5` | Review-Korrekturen: Schreiber der Geschichte, Kontext nach lokalem Weg; getippte Befehle offline |
| `32306862` | Befehle nach Art der Aktion, Hub bleibt nach Ablehnung offen, Offline-Gefahr als Test |
| `3b494d57` | Review-Korrekturen: Client-Sicherheit, Enter behält GUI-Wahl, ehrliche Offline-Gefahren, Session-Status |
| `9bcfbd61` | Tests: Personengefahr offline, Doppelklick auf die Jetzt-Leiste |
| `d6a7163c` | Abschlussbericht und interaktive Vorschau |
| `539237c9` | Online-Lauf: Reasoning-Vorgabe für jeden Aufruf, Lore wie SillyTavern, Online-Werkzeuge |
| `18d2ffcd` | Client online: keine Knöpfe an entstehenden Antworten, „Apply again“ nur, wo es wirkt |
| `17671acf` | Weltlesung nach Reasoning-Erschöpfung (E1), veraltete Offen-Zeile (E2) |
| `14f0650a` | Review-Korrekturen zu E2, README Online (Beta) |
| `0d3d3db5` | Engine-Block-Wortlaut E3–E6 |
| `2c4f18ba` | Review-Korrekturen zu E4–E6, abgebrochene Erzählung als nicht erzählt (NF-9) |
| (letzter) | Statuszeile nach Abbruch, Bericht und Vorschau zum Online-Lauf |

## Anhang C – Medien

`media/01_titel.jpg` … `media/13_zugstatistik.jpg`: eine Offline-Kampagne vom Titel bis zur Abgabe. Dazu kommen ein
getippter Befehl, ein abgelehnter Satz und die Zugstatistik. `media/14_online_erzaehlt.jpg` … `media/16_online_nach_neuladen.jpg`:
der Online-Lauf nach den Korrekturen (entstehende Antwort ohne Knöpfe, Brett mit den Belohnungen der Engine, nicht erzählter
Zug nach dem Neuladen). Die interaktive Vorschau liegt in `preview.html`.
