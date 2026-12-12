# User29 – Claude-Gegenreview der GPT-Reviews (Phase B)

Stand: 2026-12-12 · Run `testrun_10b/user-20261212-092111-287/` · Produktreferenz `e8f4cf8c319db1d9e04684b99497808b8bd0f57b` (Engine `4.3.0-c.6.6.287`)

Dieser Gegenreview baut auf meinem unabhängigen [Claude-Runreview](CLAUDE_RUNREVIEW.md) auf (Phase A, auf main `0b2ca3a7`). Er wurde **vor** dem Lesen der GPT-Dokumente veröffentlicht und danach nicht mehr verändert. Erst danach habe ich gelesen:
- [GPT-Review 01](REVIEW.md);
- [GPT-Review 02](REVIEW_02.md), einschließlich der Namenspool-Ergänzung;
- [PATCH_VORMERKUNG.md](PATCH_VORMERKUNG.md);
- das Run-README.

Wo Phase A sich als unvollständig oder falsch erwies, steht die Korrektur in §2.

**Rahmen:**
- keine Produktänderung;
- keine Modellanfragen;
- keine Provider-, Browser- oder ST-Läufe;
- keine Tests gegen persönliche SillyTavern-Daten;
- keine Kanonänderung, keine Freigabe.

Alle Offline-Prüfungen nutzen den Engine-Code der Referenz (Experiment-Worktree, nur gelesen) auf Kopien der Originalarchive. GPT-Reviews und Originale bleiben unverändert.

**Beleg-Kennzeichnung:**
- **[S]** statisch am Code geprüft;
- **[O]** durch Originaldaten bestätigt;
- **[R]** offline selbst reproduziert;
- **[F]** nur aus früheren Berichten übernommen;
- **[N]** nicht prüfbar.

## 1. Kurzfazit

Die beiden GPT-Reviews sind **sachlich weitgehend korrekt** und an mehreren Stellen präziser als mein Phase-A-Bericht. Das gilt vor allem für:
- den bestehenden, aber modellabhängigen Heilpfad (U29-13);
- die HUD-Hypothese zum ersten Inn (U29-05);
- die Idee, die vorhandene Bewegung ohne Ziel zu nutzen (U29-02).

Alle drei habe ich offline bestätigt, zum Teil sogar stärker als GPT sie formuliert.

**Widerspruch beziehungsweise Präzisierung:**
- **U29-14 (Tam):** Die Ursache ist **nicht nur** die vom Extraktor mitgeschickte ID. Der Zweig für den exakten Namensabgleich in `resolvePersonRef` bindet einen einzigen gleichlautenden Namen **ohne jeden weiteren Beleg**. Auch ohne ID verschmilzt „Tam“ mit dem nie getroffenen Holzfäller [R]. Das ist eine Lücke gegenüber dem bestehenden Kanon ENT-333 („Namensgleichheit allein genügt nicht“). Eine **Identitätskorrektur braucht deshalb keine neue Designentscheidung**; ein Namenspool hilft gegen diesen Fehler allein nicht.
- **U29-07 (Anteil des Holzfällers):** GPT stuft den Fall als Beobachtung ein. Mechanisch steht aber der Anspruch „75 gold owed to npc.woodcutter_oak“ nach der Hinterlegung von 75 Gold beim Schreiber (#49) weiter in **36 von 41** Narrator-Prompts bis #152; nur einige Prompts aktiver Kampfrunden lassen den Block aus [O]. Der Fehler ist nicht nur ein verdrehter Erinnerungs-Thread, sondern eine offene Doppelverpflichtung. Er gehört zur Kategorie „kleine Designentscheidung plus Korrektur“, nicht zur reinen Beobachtung.
- **U29-05 (zweites Inn):** Die „Preisabweichung HUD/Narrator“ ist offline erklärbar. Das HUD konnte am Szenenort nur das 10-Gold-Angebot zeigen; das 6-Gold-Angebot gehörte zum zuvor erzählten anderen Haus [R]. Das ist kein falscher Anzeigepreis, sondern ein fehlender Hinweis.

GPT hat mehrere Punkte nicht erfasst, die ich in Phase A gefunden habe (§4):
- ein falscher Todesschutz mit falscher Narrator-Korrektur;
- zwei kleine Kampfpanel-Fehler;
- das Questbrett ohne Kenntnis erledigter Aufträge;
- doppelte Belohnungsfläschchen;
- den positiven Nachweis von U28-17.

**Empfohlener nächster Patch (nicht freigegeben, Details in §9), klein und allgemein:**
- Handel: Vorbehalt pro Klausel und HUD-Standardauswahl;
- Identität: exakter Name nur mit Beleg;
- bezahlte Heilung deterministisch;
- „Näher gehen“ im HUD auch ohne Ziel;
- einige Kleinkorrekturen.

Bänder-Vereinheitlichung, Sprint außerhalb des Kampfes, NPC-Kampfhilfe, Namenspool, STA-Balance und HUD-Overhaul sind Nutzerentscheidungen (§8).

## 2. Korrekturen an meinem eigenen Runreview (Phase A)

| Phase-A-Aussage | Korrektur | Beleg |
|---|---|---|
| C29-03/F13: „Keine Leistungsart verändert Ressourcen“ | **Unvollständig.** `src/v4/world.js:2501ff` (`case 'recover'`) lässt für Alaric eine vom Extraktor gemeldete Erholung zu, wenn im selben Zug eine bezahlte Leistung `healing`, `lodging` oder `meal` gewährt wurde. Die Menge wählt das Modell. In #152 meldete der Extraktor keine `recover`-Zeile (nur `person`, `time`, `thread`), deshalb blieb die HP bei 2. Die Lücke ist also: **kein deterministischer** Heileffekt; ein Pfad existiert, hängt aber vom Modell ab. GPT U29-13 lag hier richtig. | [S][O] |
| C29-05: „75 gold owed“ steht „von #85 bis #152“ im Narrator-Prompt | **Bereich falsch angegeben** (Request- mit Nachrichtenindex verwechselt). Richtig: ab #46 (direkt nach der Abgabe), nach der Zahlung #49 in 36 von 41 Narrator-Prompts bis #152. Die Aussage verschärft sich dadurch. | [O] |
| C29-04: Ursache ist „personIdentity übernimmt `d.id` direkt“ | **Zu eng.** Offline mit der Originalzeile: Auch ohne `id` (nur `ref: npc.tam_boy`, `name: Tam`) entsteht `scene.entered npc.tam`. Grund: `resolvePersonRef` (`src/v4/identity.js`) gibt bei genau einem exakten Namenstreffer sofort `existing` zurück (`pick(exact)`). Die Belegpflicht (getroffen, anwesend, Party, Rückkehr, bekannter Name, gleicher Ort) gilt nur für **Kurznamen**. Beide Wege müssen geschützt werden. | [R][S] |
| F5: „Das Zimmer wäre ab #76 kaufbar gewesen“ | **Richtig im Zustand, aber für den Spieler verdeckt.** Offline: Ab #76 öffnet das Handelsfenster standardmäßig `offer.t70.3`. Darin steht nur noch das unverbindliche Abendessen, auswählbar ist nichts. Das verbindliche Zimmer (`offer.t76.4`) ist erst die zweite Option der Quellenauswahl (`src/ui_trade.js` drawSources: `offers[0]`). Das erklärt das Feedback „hat nur Bath erkannt“ und den gefühlten Softlock. | [R][S] |
| F6: „Das HUD filtert auf den Szenenort“ | **Bestätigt und präzisiert.** Vor #81 zeigt das HUD für den einzigen anwesenden Handelspartner genau `offer.t80.6` (10 Gold). `offer.t80.5` (6 Gold) liegt am anderen Ort und ist zu Recht nicht kaufbar. | [R] |

Die übrigen Phase-A-Aussagen bleiben bestehen. Ergänzung zu C29-11: Ein gewöhnlicher Flächenangriff rekrutiert nur Gegner oder ausdrücklich Angegriffene in seinem Band (`src/engine.js`, Kommentar über `caughtBy`). Das Risiko, dass Cleave die Goblin-Kinder trifft, ist daher gering [S].

## 3. Prüfung der GPT-Befunde

### Übersicht

| ID | GPT-Aussage (kurz) | Urteil | Begründung (Kurzform) |
|---|---|---|---|
| U29-01 | Registrierungsgebühr abgelehnt, Schutz wirkt, kein Patch | **bestätigt** | identisch mit meinem F1 [O]. Ergänzung: die Panelzeile „ENGINE REFUSED“ für erwartbare Schutzfälle als kleine Anzeigeverbesserung |
| U29-02 | Relative Bänder ohne Party: Designgrenze; UI-Zugang zur Bewegung ohne Ziel prüfen | **mit Präzisierung bestätigt** | Bewegung ohne Ziel offline reproduziert: Sie hätte beide Späher vor #97 auf ENGAGED gebracht [R]. Hindernis ist allein das HUD (`needsTarget: dir==='closer'`, `src/action_input.js:486`) [S]. |
| U29-03 | NPC-Hilfe nur per Party, autonomer Verbündeter nicht belegt | **bestätigt** | Ally-Beitritt nur für folgende Party-Mitglieder (`src/engine.js:765–768`) [S] |
| U29-04 | Passive-Annahme deterministisch vorhanden, Umweg über Planner unnötig | **bestätigt** | `#passives accept` bucht absichtlich nichts (`src/commands.js:45–53`, N4 CMD-01) [S]; Annahme über `development.accept`/`passive.accept` [S]. Kosten: 1 Zug, 3 Anfragen, 1 Weltpuls [O]. |
| U29-05 (01) | Vorbehalt satzweit; HUD-Erstauswahl als Hypothese | **bestätigt, HUD-Hypothese reproduziert** | `openConditionNear` [S][R]; Standardauswahl `offers[0]` mit null auswählbaren Zeilen ab #76 [R] |
| U29-05 (01) | Abendessen wegen `currency_missing` abgelehnt | **teilweise bestätigt** | Kern bestätigt: Eine bloße Zahl ohne Goldwort im eigenen Satz wird nicht als Preis anerkannt [R]. Der konkrete Reason-Code steht nicht in den Originaldaten (nur „a price the reply does not name“). Meine Teilaufrufe liefern je nach Pfad `reported_not_in_reply` oder `no_action_anchor`. |
| U29-05 (02) | Preisabweichung nicht belegt, zwei Angebote mögliche Erklärung | **mit Präzisierung bestätigt** | Die Erklärung ist offline belegt: Am Szenenort gab es nur das 10-Gold-Angebot [R]. Der Narrator nannte beide Häuser in einer Antwort [O]. Kein falscher Preis. |
| U29-06 | Eber vorzeitig tot erzählt, Schutz wirkt | **bestätigt** | `quest_count`-Ablehnung #32 [O] |
| U29-07 | Anteil: Thread verdreht, sonst Beobachtung | **teilweise bestätigt, Priorität widersprochen** | Thread inhaltlich gemischt: Verwahrung und Empfänger stimmen, der Handelnde („Oak left“) ist falsch. Wichtiger: `party.claim` bleibt `paid: 0`, und „75 gold owed“ steht nach der Zahlung in 36 von 41 Narrator-Prompts bis #152 [O]. `payClaim` verlangt die Anwesenheit des Mitglieds [S]. |
| U29-08 | Positive Belege, U28-03 Teilbeleg | **bestätigt** | U28-03 5× belegt [O]. „Hütte im HUD unter Duskreach“ nicht prüfbar [N]. |
| U29-09 | HUD-Overhaul als getrenntes UX-Projekt | **bestätigt** | siehe §6.5 |
| U29-10 | STA/MP-Formeln und Erholung | **bestätigt** | `recoveryEvents` und `travelManaEvent` [S]; Daten #53 und #117 passen [O] |
| U29-11 | Bossbalance, Passive spielentscheidend; Dialogzüge sind HUD-RP | **bestätigt** | HP-Folge [O]. HUD-IR an #125/#129/#131/#135 vorhanden (Angriffe mit `source: hud`) [O]. Gegenrechnung ohne Passive grob nachvollzogen. |
| U29-12 | Sprint nur im Kampf | **bestätigt** | `src/engine.js:364` [S]; HUD bietet Sprint nur mit `state.encounter` an (`src/action_input.js:488`) [S] |
| U29-13 | Bezahlte Behandlung ohne HP; Pfad braucht Recover-Delta; 30 % deterministisch | **bestätigt** | Recover-Pfad [S]. Extraktor #152 ohne `recover` [O]. Arithmetik floor(165 · 0,30) = 49 stimmt. |
| U29-14 | Tam-Verwechslung; Auflösungspfad offen; Namenspool D + A + Identitätsschutz | **mit Präzisierung bestätigt, Ursache korrigiert** | Exakter Namenszweig bindet ohne Beleg [R][S]. Der Identitätsschutz setzt einen bestehenden Kanon um (ENT-333) und ist unabhängig von der Namensvariante dringlich. |
| U29-15 | Dungeon-Erzählkontinuität, Engine hält Struktur | **bestätigt, offene Frage geklärt** | `dungeon.booked` außerhalb des Dungeons ist die Fortschreibung der Simulation der anderen Abenteurergruppen bis Minute `to` (`src/v4/living.js:1017`) [S]: korrekt, kein Fehler |
| U28-02-R1 | Hinweis „festes Band“ verspricht zu viel | **bestätigt** | `singlePcAction` prüft das Band des repräsentativen Zielgegners (`BAND_LOST`), nicht „wer im Band steht“ (`src/combat.js:1572ff`). Der Text in `aimHint` (`src/action_composer.js:335ff`) formuliert allgemeiner [S]. In User29 nicht ausgeübt: Der Spieler nutzte nur Gegneranker („Cleave → B · trifft: A, B“) [O]. |

### Details mit Widerspruch oder Ergänzung

**U29-02, Präzisierung.**
- Die Engine kennt die Bewegung ohne Ziel bereits:
  - außerhalb des Kampfes: `approachedBy`/`sceneStep` bewegen ohne Ziel alle sichtbaren Gegner, sonst alle taktisch Anwesenden;
  - im Kampf ohne Linie: `repositionPc` ohne `focusId` bewegt alle lebenden Gegner;
  - mit Party-Linie: `projectedStep` ohne Ziel bewegt, wenn nur eine Richtung existiert. [S]
- Offline-Vergleich:

  | Szene | gezielt | ohne Ziel |
  |---|---|---|
  | vor #97 (Späher) | nur A SHORT→ENGAGED | **beide** ENGAGED |
  | vor #109 (Speerträger) | nur A | A ENGAGED, B MEDIUM→SHORT |
  | vor #19 (Eber und Holzfäller) | nur der Eber | nur der Eber; der Holzfäller bleibt, weil Zuschauer nicht mitbewegt werden |

  [R]
- Der Späherfall wäre damit gelöst, der Holzfällerfall nicht. Für diesen fehlt außerhalb einer Party-Linie jede Information, ob der Begleiter vor oder hinter Alaric steht.
- GPTs Vorbehalt „nicht blind alle Bänder verschieben“ ist richtig. Die Bewegung ohne Ziel verschiebt aber nur Gegner und ist bereits Engine-Semantik, keine neue Regel.

**U29-05, Ergänzung zur kleinsten Korrektur.**
- Die vorhandene Funktion `clauseOf` (`src/v4/finance_evidence.js:164`, schon für Übergaben genutzt, ENT-365) trennt den Satz aus #70 richtig [R]:
  - „Room's eight gold“ → Klausel ohne `unless`;
  - „dinner's two“ → ohne `unless`;
  - „stabling's nothing to you unless …“ → mit `unless`.
- Gegenprobe: In „Room's eight gold if you pay now, dinner's two“ bleibt die Bedingung korrekt am Zimmer [R].
- Aber eine reine Klauselprüfung würde „Room's eight gold, if you pay now.“ verlieren (Bedingung in der nächsten Klausel). Deshalb lautet die Regel (§6.2): Die Bedingung gilt für die eigene Klausel und für eine unmittelbar folgende Klausel, die **mit** dem Bedingungswort beginnt. Eine Klausel mit eigenem Subjekt oder eigener Ware bindet nicht.

**U29-07, Widerspruch zur Priorität.**
- Die Engine hat den Zweck der Zahlung im Planner-Ergebnis vorliegen: „for: the woodcutter's share of the boar contract, left here for him to collect“ (#47) [O].
- Trotzdem wird der Anspruch nicht berührt, und der Narrator erfährt von #56 bis #152 in 36 Prompts „75 gold owed“ [O].
- Sobald Oak wieder auftaucht, droht eine Doppelzahlung oder eine falsche Erzählung. Das ist ein natürlicher Fall in normalen Kampagnen (abwesender Helfer bei der Abgabe), also eher Gruppe 3 (zusammenhängende Designentscheidung) als reine Beobachtung.

**U29-14, Ursache.** Siehe §2 und §6.4.

## 4. Von GPT nicht erfasste Befunde aus Phase A

| Claude-ID | Befund | Gruppe | Beleg |
|---|---|---|---|
| C29-06 | `COUNTED_DEAD` liest einen Aktivsatz als Tod: „the young Guild man felled the boar“ → Erinnerung verworfen, **falsche CORRECTION** im nächsten Narrator-Prompt | 2 | [R][O][S] |
| C29-07 | Kampfpanel nennt bei Flächenangriffen das erste getroffene Ziel statt des gewählten Ankers (`src/display.js:539`) | 2 | [O][S] |
| C29-08 | „(partial cover: -25%)“ auch auf ENGAGED, obwohl Teildeckung dort nicht wirkt (`display.js:401` vs. `combat.js:361`); Rechnung korrekt | 2 | [O][S] |
| C29-09 | Brett Tag 2 ohne „kürzlich erledigt“: erledigte Hüttenprüfung erneut ausgeschrieben; Warrens-Lohn 60 → 120 | 2 | [O] |
| C29-10 | Sonderbelohnung (2 Tonika) zusätzlich als Story-Objekt am Boden | 4 | [O] |
| C29-11 | Goblin-Kinder als Kreaturen mit Kampfprofil (`threat: false`) | 4 | [O] |
| C29-12 | Kleinkram: „SHOP — merchant:“, „spearmans“, `</think>` 1×, `#rest`-Systemtext mit Narrator-Anweisungen | 4 | [O] |
| U28-17 | ACTIVE SCENE für Slot-Kreaturen positiv bestätigt (#96, #108, #124) | 6 | [O] |

## 5. Technische Prüfungen

| Nr | Prüfung | Ergebnis | Art |
|---|---|---|---|
| T1 | `openConditionNear` gegen Satz und gegen `clauseOf` auf dem Originaltext #70 | Satz: Zimmer und Abendessen gesperrt; Klausel: nur Stallung | [R] |
| T2 | Handels-HUD: `localOffers`, Standardquelle, `offerRows` vor #71, #72, #77, #79 und #81 | Standardquelle ab #72 ohne auswählbare Zeile; Zimmer erst als zweite Quelle; #81 nur 10 Gold | [R] |
| T3 | Preisbeleg „Dinner's two on top of that“ (`reportedPrice`, `priceEvidence`) mit und ohne „gold“ | ohne Goldwort nicht verifiziert, mit „two gold“ verifiziert | [R] |
| T4 | `sceneStep` gezielt und ohne Ziel vor #19, #97 und #109 | siehe §3 U29-02 | [R] |
| T5 | `applyWorld` mit der Original-Extraktorzeile #152 und Varianten ohne `id` bzw. ohne `ref` | alle Varianten: `scene.entered npc.tam` | [R] |
| T6 | `stripFalseDeaths` mit „young Guild man felled/killed“ und „Alaric felled“ | die ersten beiden falsch abgelehnt | [R] |
| T7 | Erholungsformel gegen Daten (#53, #117) | stimmt: +20 % HP bzw. +50 STA in 120 min | [O][S] |
| T8 | Heilpfad `recover` bei bezahlter Leistung | vorhanden, modellabhängig; #152 ohne `recover` | [S][O] |
| T9 | `payClaim`/`settleQuest` | Auszahlung nur an anwesende Mitglieder; abwesende bleiben offen | [S] |
| T10 | Sprint-Sperre außerhalb des Kampfes, HUD-Sprint nur mit Encounter | bestätigt | [S] |
| T11 | `startLine` | alle Nicht-„rear“-Teilnehmer auf der Plus-Seite; einziger Formationswert `rear` | [S] |
| T12 | `dungeon.booked` | Simulation anderer Gruppen, kein Präsenzfehler | [S] |
| T13 | ST-Log: 138 Anfragen (60 Narrator, 60 Extraktor, 13 Planner, 3 Brett, 1 NPC-Entscheidung, 1 Passivname), alle `stop` | bestätigt | [O] |

Es gab keine Produktänderung, keine Suiten und keine Replays historischer Läufe. Die Offline-Aufrufe arbeiten mit `foldChat` auf Kopien und mit Funktionen der Referenz, ohne Modell. T5 umgeht den Parser `parseExtraction` und ruft `applyWorld` direkt auf; die erzeugten Events entsprechen denen des Originals.

## 6. Vertiefte Designfragen

### 6.1 Relative Kampfbänder, Annäherung, Sprint, NPC-Hilfe

**Bestand:**
- Außerhalb einer Party-Begegnung gilt je Entität ein PC-relatives Band.
- Im Party-Kampf gilt eine 1-D-Linie (`enc.line.x`), die nur bei folgenden Mitgliedern entsteht (`initEncounter`).
- Bewegung ohne Ziel existiert in allen drei Modi.
- Das HUD erzwingt für „Näher gehen“ und „Sprint heran“ ein Ziel.
- ENT-307 (Nutzer, 01.12.2026) stellt die Vereinheitlichung von Solo- und Gruppengeometrie ausdrücklich zurück, „erst nach fachlicher Klärung der Bewegung und Grenzen“. Ein allgemeiner Sprint in der bestehenden Geometrie ist laut Präzisierung zulässig.

**Varianten:**

| Variante | Inhalt | Löst | Löst nicht | Aufwand / Risiko |
|---|---|---|---|---|
| **V1 HUD-Zugang** | „Näher gehen“ mit optionalem Ziel. Bei einem Flächenangriff mit Annäherung den Schritt ohne Fokus senden. Vorschau „rückt allen sichtbaren Gegnern näher“. | Späher/Speerträger-Cleave; Annäherung ohne Zielwahl | Begleiter vor/hinter, Sprint außerhalb des Kampfes | **klein**: Composer, `needsTarget`, Vorschau, HUD-Test; keine neue Regel, ENT-307-konform |
| **V2 kleine Erweiterung** | V1 plus Sprint außerhalb des Kampfes als zwei Szenenschritte in einer Eingabe (Wiederverwendung von `sceneStep`) plus Startseite der Party-Linie für Begleiter ohne Formation | zusätzlich Sprint-Wunsch; Begleiter nicht mehr „hinter dem Eber“ | Seitenwissen ohne Party; NPC-Hilfe | **mittel**: Sprint braucht Regeln für Kampfbeginn, Wahrnehmung und Puls; Startseite ändert bestehende Party-Kämpfe (Replays) |
| **V3 volle Vereinheitlichung** | jede taktische Szene als 1-D-Linie; Szenenpositionen als x mit Seite | konsistente Geometrie für alle | — | **groß**: Der Extraktor müsste Seiten („vor/hinter“) melden. Das ist modellabhängig, sonst sind Seiten geraten. Betrifft Positionen, Prompts, HUD, Fold und Replays und steht im Konflikt mit dem Zurückstellen in ENT-307. |

- **Empfehlung:** V1 jetzt. V2 erst nach einem Spieltest mit V1, und nur der Sprint, falls dann noch gewünscht. V3 nicht ohne ausdrücklichen neuen Nutzerbeschluss.
  - Gewöhnliches Reisen und Erzählen bleiben ohne Bandbewegung; V1 und V2 greifen nur, wenn taktische Gegner anwesend sind (`tactical`).
  - Die Startseite der Party-Linie (Begleiter ohne Formation auf die Gegenseite der Gegner, also „bei oder hinter mir“) wäre ein eigener kleiner Punkt. Sie verändert aber bestehendes Party-Verhalten und braucht eine Entscheidung (§8 E1).
- **Temporäre NPC-Kampfhilfe ohne Party.** Zwei schlanke Wege; beide brauchen eine eigene Entscheidung, nicht im nächsten Patch:
  - (a) eine Abrede „nur dieser Kampf“: bestehende Einladung und NPC-Entscheidungsanfrage, kein Anteil, endet mit dem Kampf, XP und Beute getrennt;
  - (b) eine deterministische Schutzregel: ein bewaffneter, freundlicher, anwesender NPC, den die Bedrohung selbst betrifft, tritt als `ally` für diesen Kampf bei.
  - (a) wahrt die Zustimmung des NPCs, kostet aber eine Anfrage und einen Zug. (b) ist natürlicher, braucht aber eine klare Auslöseregel.
  - Empfehlung (a) als ersten Schritt; den Beitrittspfad `addCombatant(…'ally'…)` gibt es bereits.

### 6.2 Inn und gewöhnlicher Handel

| Beobachtung | Art | Kleinste allgemeine Korrektur |
|---|---|---|
| #70–#75: Zimmer und Abendessen unverbindlich wegen „unless“ zur Stallung | **echte Sperre** (Fehler) | Vorbehalt binden: eigene Klausel, plus direkt folgende Klausel, die mit dem Bedingungswort beginnt (`clauseOf` vorhanden). Konsens, Preis- und Eigentumshoheit unverändert. |
| #76–#78: Zimmer verbindlich, HUD öffnet das Restangebot ohne auswählbare Zeile | **verwirrende Bedienung** | Standardquelle = erstes lokales Angebot mit mindestens einer auswählbaren Zeile; Angebote ohne auswählbare Zeile zuletzt und als „nicht verbindlich“ markiert. Nur `ui_trade.js`. |
| #76: „Dinner's two on top of that“ ohne Goldwort | Usability, Preisbeleg | **nicht** im ersten Schritt lockern. Das Nachfragen funktioniert; eine Übernahme der Währung aus dem Vorsatz wäre eine Lockerung der Preisautorität und bräuchte eine eigene Entscheidung. |
| #80: zwei Häuser in einer Antwort | Modellverhalten plus fehlender Hinweis | optionaler HUD-Hinweis „weiteres offenes Angebot: … (anderer Ort)“; keine Kaufbarkeit an fremden Orten |
| Mehrere Leistungen (Zimmer, Essen, Bad) | funktioniert, sobald verbindlich: Bad und Zimmer wurden einzeln gekauft | keine neue Zahlungsarchitektur |

Bewusst **nicht**: ein zusammengelegtes Warenkorb-Modell, eine automatische Kombination mehrerer Angebote, gelockerte Konsens- oder Besitzregeln.

### 6.3 Regeneration und Heilung

- **Formeln** [S][O]: Rast oder Schlaf pro Stunde HP 10 %, MP 15 %, STA 25 % des Maximums, abgerundet, gedeckelt. Reise: nur MP 5 %/h mit Bruchteilübertrag (`travel_mp_fraction`). Level-up und `#assign` füllen nicht auf.
- **Befund:** STA ist bei Rast nicht knapp (voll in 4 h). Spürbar ist: **ohne Rast nichts**, auch über lange Reise und Stadtzeit.

| Variante STA | Inhalt | Für | Gegen | Aufwand |
|---|---|---|---|---|
| A | STA-Erholung auf gebuchter Reisezeit, analog `travelManaEvent` (z. B. 10 %/h) | trifft genau den Fall „90 min Weg, nichts kommt zurück“; Rast bleibt wichtiger | Wert ist Balance | klein: Regelwert plus Verallgemeinerung der vorhandenen Funktion |
| B | Rast-STA 25 → 50 %/h (GPT-Option) | trivial | hilft nur mit `#rest`; Ressource wird bei Rast fast bedeutungslos | trivial |
| C | unverändert | — | Spielerreibung bleibt | — |

- **Empfehlung:** A. HP bewusst **nicht** über Reisen, damit Heilung, Tränke und Rast Gewicht behalten.

**Bezahlte Heilung:**
- Eine kleine deterministische Engine-Regel genügt.
- Bei `service.granted` mit Leistung `healing` für Alaric (ohne `patient` oder `patient: pc`) bucht die Engine im selben Kaufzug **einmalig** `resource.changed hp` um floor(MaxHP · p), gedeckelt am Maximum, mit Verweis auf die Leistungs-ID. Für p wünscht der Nutzer etwa 30 %.
- **Doppelbuchung verhindern:** Eine `recover`-Zeile des Extraktors zur selben Leistung im selben Zug wird dann abgewiesen (analog `engine_recovery` bei Rast).
- **Folgetermine** („look tomorrow“) heilen nicht erneut, außer bei neu gekaufter Leistung.
- **Save, Load und Revision:** Das Ereignis liegt im Kaufzug selbst (#151), nicht in der Narration. Swipe oder Regenerate der Narration ändern es nicht; ein Edit der Kaufnachricht bucht deterministisch neu.
- **Party-Patienten:** Der bestehende Pfad für Party-Mitglieder bleibt; die Regel kann für `patient` gleich gelten.
- Keine allgemeine Neubalancierung, kein Medizin-Subsystem.

### 6.4 NPC-Namensvielfalt und Identitätsschutz

**Tam-Fall (bestätigt):**
- #20 legt `npc.tam` an (name „Tam“, met: false, Holzfäller, liegt im Lager).
- #152 meldet der Extraktor `{ref:"npc.tam_boy", id:"npc.tam", name:"Tam", role:"physicker's boy", here:true}`.
- Die Engine bindet an `npc.tam` – über `d.id` und, auch ohne ID, über den exakten Namenszweig von `resolvePersonRef`.
- Die Belegregeln von ENT-323/ENT-333 (getroffen, anwesend, Party, Rückkehr, bekannter Name, gleicher Ort) werden im exakten Zweig nicht angewandt. [R][S]

**Kleinste Identitätskorrektur (ohne neue Architektur, ohne stille Umbenennung, ohne Zusatzaufruf):**
- Ein exakter Namenstreffer bindet nur mit Beleg.
- Ohne Beleg – nie getroffen, nicht anwesend, nicht in der Party, kein `at` an diesem Ort, keine typisierte Rückkehr – entsteht ein Namensvetter.
- Das ist dieselbe Regel, die heute für Kurznamen gilt.
- Für `d.id` zusätzlich: Meldet dieselbe Zeile eine abweichende neue `ref` und ist die bekannte Person nie getroffen und abwesend, gilt dieselbe Prüfung.
- **Risiko:** Eine Person, von der Alaric nur gehört hat und die er zum ersten Mal trifft (z. B. Tam im Holzfällerlager), würde ohne ID-Angabe als Namensvetter angelegt.
  - Gegenmittel: die bestehende Ortsregel (`usual`), die typisierte Rückkehr, und dass der Extraktor bekannte Personen normalerweise mit ID meldet.
  - In der ID-Variante bleibt die Bindung bestehen, solange keine widersprechende `ref` kommt.
  - Dieser Rest ist kleiner als der heutige Fehler. Ich empfehle einen gezielten Fixture-Test mit vier Fällen: Tam-Junge, Tam im Lager, Vorstellung eines namenlosen Anwesenden, echter Namensvetter.

**Namensvielfalt (Varianten A–E):**

| Variante | Urteil |
|---|---|
| A Regel allein | billig, aber schwach; das Modell bevorzugt dieselben Namen (Tam, Bren, Marta in diesem Lauf) |
| B alle vergebenen Namen im Prompt | hilft gegen Wiederholung in einer Kampagne, nicht gegen Gleichförmigkeit zwischen Kampagnen; Liste wächst |
| C Engine vergibt Namen | widerspricht spontanen Narrator-Figuren; braucht Umbenennung oder Vorab-Zuordnung → verworfen |
| **D kleine Kandidatenauswahl aus lokalem Pool** | **empfohlen**, zusammen mit A und dem Identitätsschutz oben |
| E prozedural | später optional, kein Bedarf jetzt |

Präzisierungen zu GPTs D:
1. **Pool-Größe.** 4.000 Einträge sind nicht nötig. Pro Kampagne werden typischerweise 10–40 Personen benannt. Eine kuratierte, zum Setting passende Liste mit etwa **300–500 Vornamen je Kategorie und 200–300 Nachnamen** reicht für Vielfalt über viele Kampagnen. Qualität und Stimmigkeit sind wichtiger als Menge; regionale Pools können später ENT-277 folgen.
2. **Auswahl** deterministisch aus Kampagnen-Seed und Zugnummer, getrennt vom Kampf-RNG. Derselbe Zug liefert bei Swipe oder Regenerate dieselben Kandidaten. Keine Reservierung im Zustand nötig: Gebunden ist ein Name erst, wenn eine Person mit ihm angelegt wird.
3. **Ausschluss** aller Vor- und Rufnamen bestehender Personen (auch toter), des Spielercharakters und fester Kanonnamen. Je Kategorie **4–6 Kandidaten**, also etwa 30–50 zusätzliche Prompt-Tokens.
4. **Mehrere neue Personen in einer Antwort:** Die Kandidaten sind verschieden. Wiederholt das Modell trotzdem, greift der Identitätsschutz.
5. **Namenswissen** bleibt unberührt: Alaric kennt Namen nur aus legitimer Quelle; das HUD zeigt nichts zusätzlich.
6. **Spätere Benennung** bisher namenloser Personen bleibt über den bestehenden Pfad (gleiche ID) möglich.

**Reihenfolge:** zuerst der Identitätsschutz (Kanonlücke, klein), dann D + A als eigener kleiner Schritt nach Entscheidung (§8 E8).

### 6.5 HUD

**Kurzfristig (klein, ohne Neugestaltung):**
1. „Näher gehen“ ohne Pflichtziel (V1);
2. Handelsquelle mit auswählbaren Zeilen zuerst;
3. Passive per Befehl oder Knopf annehmen (§8 E6);
4. Kampfpanel: gewählter Anker statt erstes Ziel (C29-07), Deckungshinweis nur außerhalb von ENGAGED (C29-08);
5. U28-02-R1-Text;
6. erwartbare Schutzablehnungen nur in `#audit` statt „ENGINE REFUSED“ im Panel;
7. optional ein Hinweis auf Angebote an anderem Ort.

**Getrennt davon der HUD-Overhaul** als Gestaltungsprojekt:
1. Bestandsaufnahme aller heutigen HUD-Funktionen und Pfade (nativ, HUD, Freitext);
2. drei bedienbare Entwürfe mit unterschiedlichem Schwerpunkt (z. B. kompakt, Kampf zuerst, Karte zuerst), mobil und Desktop;
3. Spielerprobung;
4. dann Auswahl.

Mechanische Zuständigkeiten bleiben unverändert. Kurzfristige Korrekturen sollen den Overhaul nicht vorwegnehmen und keine Wegwerfarbeit sein. Alle sieben Punkte oben sind Logik- oder Textänderungen, die jedes spätere Layout übernehmen kann.

## 7. Zusammengeführte Priorisierung (Claude und GPT)

| Gruppe | Punkte |
|---|---|
| **1 Wichtige Korrekturen für normales Spiel** | Inn-Bindung pro Klausel (U29-05 / C29-02) · Handels-HUD-Standardquelle (U29-05) · Identität: exakter Name nur mit Beleg (U29-14 / C29-04) · bezahlte Heilung deterministisch (U29-13 / C29-03; Prozentwert = Entscheidung) · „Näher gehen“ ohne Pflichtziel (U29-02 / C29-01 V1) |
| **2 Nützliche kleinere Verbesserungen** | Passive per Befehl (U29-04; Entscheidung E6) · U28-02-R1-Hinweistext · Todesschutz-Aktivsatz (C29-06) · Kampfpanel-Anker und Deckungsetikett (C29-07/08) · Schutzablehnungen nur in `#audit` (U29-01) · Brett-Eingabe „kürzlich erledigt“ und Schema-Toleranz (C29-09) · Hinweis auf Angebote anderer Orte |
| **3 Zusammenhängende Designentscheidungen** | Anspruch bei abwesendem Mitglied (U29-07 / C29-05) · Sprint außerhalb des Kampfes (U29-12) und Startseite der Party-Linie · NPC-Kampfhilfe ohne Party (U29-03) · STA-Erholung außerhalb der Rast (U29-10) · Namenspool D + A (U29-14) |
| **4 Beobachtung ohne Patchbedarf** | Registrierungsablehnung als Schutz (U29-01) · vorzeitige Toterzählung (U29-06) · Dungeon-Erzähldetails (U29-15) · Belohnungsfläschchen doppelt (C29-10) · Goblin-Kinder (C29-11) · Kleinkram (C29-12) · Fortschrittstempo L1→L8 · Abendessen ohne Goldwort |
| **5 Spätere Komfort-, HUD- und Erweiterungsprojekte** | HUD-Overhaul (U29-09) · volle Geometrie-Vereinheitlichung (V3) · prozedurale Namen (E) · regionale Namenspools (ENT-277) |
| **6 Positive Befunde** | Integrität: 0 Fold-Fehler, 138/138 `stop` · Quest- und Dungeonfluss bis Abgabe · Passive-Prüfung und Wirkung (U29-11) · U28-03 und U28-17 natürlich bestätigt · HUD-Käufe korrekt · Schutzregeln (39 von 41 Ablehnungen sinnvoll) · niedrige Planner-Quote durch HUD-Spiel |

## 8. Erforderliche Nutzerentscheidungen

Aufwand: **S** klein (Stunden), **M** mittel (ein Patchtag), **L** groß (mehrtägig). Technische Detailfragen sind bewusst weggelassen.

**E1 – Bänder und Annäherung**
- Varianten:
  - V1 HUD ohne Pflichtziel (S);
  - V2 plus Sprint außerhalb des Kampfes und Begleiter-Startseite (M);
  - V3 volle Vereinheitlichung (L, hebt das Zurückstellen in ENT-307 auf).
- Für V1: löst den Cleave-Fall sofort, keine neue Regel. Gegen V1: Begleiterlage und Sprint bleiben offen.
- **Empfehlung:** V1 jetzt, V2 nach einem Spieltest, V3 zurückgestellt.

**E2 – Sprint außerhalb des Kampfes**
- (a) ja, als zwei Szenenschritte in einer Eingabe, nur mit taktischen Gegnern;
- (b) nein, „Näher gehen“ zweimal genügt.
- Für (a): weniger Züge bei Annäherung. Gegen (a): neue Regeln für Kampfbeginn und Wahrnehmung.
- **Empfehlung:** (a), aber erst nach E1-V1. Aufwand M.

**E3 – NPC-Kampfhilfe ohne Party**
- (a) Abrede „nur dieser Kampf“ ohne Anteil (M);
- (b) deterministische Schutzregel (M);
- (c) vorerst nicht.
- **Empfehlung:** (c) für den nächsten Patch, danach (a).

**E4 – Bezahlte Heilung**
- Wert p: 30 % (Nutzervorschlag), 25 % oder abhängig von der Leistung.
- Einmalig je Leistung, ohne Folgeheilung bei Nachkontrolle.
- **Empfehlung:** 30 % einmalig, S.

**E5 – STA außerhalb der Rast**
- A Reise-STA ~10 %/h (S); B Rast 50 %/h (S); C unverändert.
- **Empfehlung:** A; den Wert nach einem Spieltest feinjustieren.

**E6 – Passive annehmen**
- (a) `#passives accept <Name>` und später ein HUD-Knopf, beide engine-only ohne Narration und Puls (S);
- (b) unverändert eigene Worte.
- Für (a): Der ausdrückliche Befehl ist ebenso eine eigene Entscheidung wie `#pay`; spart einen Zug und 3 Anfragen. Gegen (a): weicht von der N4-Festlegung „nur eigene Worte“ ab.
- **Empfehlung:** (a).

**E7 – Anteil eines abwesenden Mitglieds**
- (A) Die Gilde verwahrt den Anteil bei der Abgabe automatisch; Alaric erhält nur seinen Teil; die Panelzeile nennt die Verwahrung (S–M).
- (B) ausdrückliche Aktion „Anteil hinterlegen“ am Schalter (M).
- (C) unverändert, nur Warnung bei Zahlung an Dritte (S).
- Für A: natürlich, keine Zusatzzüge, keine offene Schuld. Gegen A: nimmt die Wahl, persönlich zu übergeben.
- **Empfehlung:** A für Gildenaufträge.
- Unabhängig davon sollte der Fall in diesem Lauf (bereits gezahlt) künftig nicht mehr als „owed“ erscheinen. Ob alte Chats nachträglich geglättet werden, ist eine eigene Frage; ich empfehle nein (Historie bleibt).

**E8 – Namen**
- Identitätsschutz ohne Entscheidung (Kanon ENT-333).
- Für die Vielfalt: D + A mit kuratiertem Pool (~300–500 je Kategorie), oder B-light (Namen der Kampagne im Prompt), oder vorerst nichts.
- **Empfehlung:** D + A als eigener Schritt nach dem nächsten Patch. Aufwand M, vor allem die Pflege der Liste.

**E9 – HUD-Overhaul**
- Zeitpunkt und Form: nach dem nächsten Patch als eigene Gestaltungsrunde mit drei Entwürfen.
- **Empfehlung:** ja, getrennt.

## 9. Empfehlung nächster Patchumfang (ohne Freigabe)

Ein überschaubarer Patch, alle Punkte allgemein und ohne neue Architektur:

1. **Handel:** Vorbehalt pro Klausel (`openConditionNear` mit `clauseOf` und Folgeklausel-Regel). Handels-HUD: Standardquelle mit auswählbaren Zeilen, Restangebote zuletzt. Test: Originalfälle #70, #76, #78 und #80/#81 sowie Schutzfälle mit echten Bedingungen („if you pay now“, „unless you want the big room“).
2. **Identität:** exakter Namenstreffer nur mit Beleg; `d.id` mit widersprechender neuer `ref` gleich behandeln. Test: Tam #152 und die drei Gegenfälle aus §6.4.
3. **Heilung:** deterministische einmalige HP-Gabe bei bezahlter `healing`-Leistung (Wert nach E4) und Ausschluss doppelter Extraktor-Erholung im selben Zug.
4. **Annäherung:** „Näher gehen“ ohne Pflichtziel; Flächenangriff mit Annäherung sendet den Schritt ohne Fokus. Test: Originalfälle #97 und #109.
5. **Kleinkorrekturen:**
   - U28-02-R1-Text;
   - Kampfpanel-Anker und Deckungsetikett;
   - Todesschutz-Aktivsatz;
   - optional `#passives accept <Name>` (nach E6).

Nicht im Patch: E2, E3, E5, E7, E8-Pool, E9 und die Geometrie-Vereinheitlichung. E7 kann nach Entscheidung als kleiner Zusatz folgen.

Prüfumfang je Punkt: gezielte Fixtures aus den Originaldaten plus bestehende Teilsuiten des betroffenen Bereichs. Dazu eine isolierte ST/HUD-Prüfung (nur `smoke:st:isolated`/`check`) für die Punkte 1 und 4. Keine Modellanfragen nötig.

## 10. Grenzen

- Die lokale Installations-SHA des Spielers bleibt unbelegt.
- Was der Spieler im HUD tatsächlich sah, habe ich nur über Zustand und Code rekonstruiert, ohne Browserlauf und ohne Screenshots [N].
- Die genaue Ablehnungsregel für „Dinner's two on top of that“ ist nur teilweise verfolgt (siehe §3).
- Die Balancewerte (30 %, 10 %/h) sind Vorschläge, nicht im Spiel erprobt.
- Die Gegenrechnung „ohne Passive tot in Runde 5“ habe ich nur überschlägig mit GPTs Werten nachvollzogen.
