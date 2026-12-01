# Avereth – Fachplan C: NPC-Persönlichkeit, Beziehungen und Begleiter

**30.11.2026 · Claude (Opus 5.5) · technischer Fach- und Implementierungsplan, keine Produktimplementierung, kein Auftrag.** Grundlage sind die bestätigten Nutzerentscheidungen C1–C12 mit den GPT-Präzisierungen. Der Plan ist eine Vorlage für spätere, gesondert beauftragte Etappen. C-F1–C-F7 und GPT-C-01–06 wurden am 30.11.2026 vom Nutzer bestätigt und im Register dokumentiert (§13). Der Plan ändert keinen Produktkanon und greift nicht in .277 ein.

[Forschung C](AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md) · [Nutzerentscheidungen C1–C12](AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md) · [Belege und Prototyp](AVERETH_FACHPLAN_C_NPC_UND_BEZIEHUNGEN/README.md) · [NPC-E2/E3-Fachplan](../patch_plans_10b/NPC_E2_E3_FACHPLAN.md) · [Forschung B](AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE.md) · [B-Entscheidungen](AVERETH_276_FORSCHUNG_B_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md) · [Fachplan B](AVERETH_FACHPLAN_B_WELT_UND_PULSE.md) · [Fachplan D](AVERETH_FACHPLAN_D_ABENTEUER_UND_QUESTARCHITEKTUR.md) · [Kanon](../02_DESIGN_KANON.md) · [Register](../ideenregister/REGISTER.md)

## Stand und Grenzen

| Referenz | Stand |
|---|---|
| Stabile Forschungsbasis | .276 `d2a4ba58` |
| Laufende Korrekturetappe | .277 auf `experiment/211-openrouter-helper-single-runner`, technisch abgenommen (Produkt `cd5a9536`; hier gelesen am Branch-Kopf `27bd6846` mit identischem Produkt); GPT-Diffreview: GO mit Beobachtungsvorbehalten; persönliche Freigabe und tatsächlicher User22-Stand nicht in diesem Plan verifiziert ([Abnahme](AVERETH_277_USER21_KORREKTUREN_ABNAHME_UND_INSTALLATION.md)). Relevant für C: K1.2 Namenswissen (`pcNamesKnown`, `pcNameSource`, Teilname `f.pc.surname`, `memoryText` mit bekanntem Etikett), K4 R2-07 `momentsWith` (geteilte Erinnerungen und selbst bezeugte Vertragsabgaben auf Personenkarte und `#npc`), R2-03 `companionsHere`. Nur gelesen. |
| `main` | Beginn bei `e777f81e`; vor Veröffentlichung abgeglichen mit Fachplan B, Fachplan D und der .277-Abnahme (`53710546`) |
| Register | NPC-04, NPC-06, NPC-08, NPC-12, NPC-13–NPC-16, PARTY-06 beschlossen, NPC-05 und NPC-10 zurückgestellt (ENT-87–ENT-98); WELT-05/06/12/22 beschlossen (Forschung B); PARTY-05/PROG-10 über E-N2-A an spätere C-/E-Erfahrung gebunden (ENT-108) |

Alle Änderungen setzen auf dem **abgenommenen .277-Stand** auf, nie parallel dazu. Zeilenangaben beziehen sich auf `d2a4ba58`, wo nicht anders vermerkt; für .277 nenne ich Funktionen. Keine Providerrequests, keine neuen Remote-Branches, kein Produktwrite.

---

## 0. Kurzfassung

1. **Grundsatz: projizieren, wo Daten vorhanden sind; bestehende Events minimal anreichern, wo Struktur fehlt; keine neue Gedächtnisdatenbank.** Von zwölf Bausteinen kommen sechs als reine Projektion aus, fünf brauchen ein optionales Feld in einem bestehenden Event oder einen abgeleiteten Fold-Index, einer (spätere Korrektur) ein kleines neues Ereignis.
2. **Mechanik und soziale Haltung werden getrennt.** Die vorhandene Haltungszahl bleibt die *mechanische Kampfhaltung* (Seite, Gewaltfreigabe, Envelope) und wird nur noch mit belegter Feindseligkeits- oder Bündnisursache bewegt. Soziale Haltung entsteht als **qualitative Haltungsnotiz** an der Erinnerung des Moments (Facette, kurze Notiz, Ursache, Beleg), ohne Zahl und ohne Kampfwirkung (C1, C2, C9).
3. **Gemeinsame Geschichte ist eine perspektivgebundene Projektion** (`sharedHistory`), die die .277-Funktion `momentsWith` erweitert: tatsächliche Kampfseite und Teilnahme aus den Kampfereignissen, Boss aus dem Kampfprofil, eigenes Schicksal aus dem Status, eigene Zahlung aus `party.claim`, selbst bezeugte Abgaben, erzählte persönliche Momente. Routine wird verdichtet, Wendepunkte bleiben einzeln (C4, C10).
4. **Persönlichkeit wächst organisch:** Die „spätere Begegnung“ für Anker misst eine *soziale* Begegnungsspanne statt jedes Raumwechsels; Begleiter können Gewohnheiten über mehrere Tage belegen; Beruf wird vor situativen Texten geschützt (C3).
5. **Ausgesprochene Absichten** werden als Thread der neuen Art `plan` gespeichert (Figur, Ort, Zeitfenster, Modus, Wortlaut); Thread-Updates erhalten Ort, Zeit und Bedingungen (C5).
6. **Ein Hinweis je Zug für B und C gemeinsam:** C nutzt den Hinweisplatz aus [Fachplan B](AVERETH_FACHPLAN_B_WELT_UND_PULSE.md) §2.4 (`hintSlot`, `src/v4/hints.js`, `auth.hint` im bestehenden `outcome.recorded`, Sperre über `s.hint_recent`). C liefert nur `cHints()` für anwesende Figuren sowie die Projektionen `sharedHistory` und `plansAt`, die B für Personenkandidaten liest. Kein eigenes Modul, keine eigene Sperre.
7. **Begleiter:** Ein kompakter Begleiterblock ersetzt Kopfeintrag und Rosterzeile der Partymitglieder; der Einladungsaufruf erhält Geschichte, Notizen, Anker und Anliegen der eingeladenen Figur (C11, C12).
8. **Budget:** Gemessen am vollständigen User21-Verlauf mit .277-Code überschreitet der Pflichtteil im Dungeon das 1400er-Budget schon heute (2059–2174 Tokens). Soziale Inhalte dürfen deshalb nicht als weitere Pflichtabschnitte hinzukommen. Die Kartenhygiene spart im Dungeon 21–31 Tokens je Gesprächspartnerblock; der Begleiterblock kostet +23 gegenüber Kopf und Roster. Netto −8 bis +2 Tokens im Dungeon, höchstens +35 in Stadtgesprächen. Keine zusätzlichen Modellaufrufe.
9. **Reihenfolge:** C-0 Karten- und Kontextkorrekturen → C-1 soziale Entwicklungsschicht → C-2 Absichten und Hinweis (zusammen mit B2, Fachplan B Paket 2) → C-3 Begleitererweiterungen → C-4 später (Korrektur, Pin, Bogen-Gedächtnis nur bei Bedarf).

---

## 1. Verbindliche Vorgaben und ihre Umsetzung im Plan

| Entscheidung | Kern | Baustein | Stufe |
|---|---|---|---|
| C1-B | fehlende Haltung nicht anzeigen; mechanische Feindseligkeit/Bündnis weiter eindeutig | §4.1 Kartenzeile „engine stance“ nur bei mechanischer Bedeutung | C-0 |
| C2-B | qualitative Notizen, getrennt von Kampfseite; alte `attitude`-Buchung auf Gewalt/Bündnis begrenzen | §4.1, §4.3 | C-1 |
| C3-A | D2/D3/D13 bleiben; Raumwechsel ist keine neue Begegnung; Rolle schützen | §4.4 | C-0 (Rolle), C-1 (Spanne) |
| C4-B | Geschichte aus gebuchten Erlebnissen, perspektivgebunden, auch `#npc` | §4.2 | C-0 |
| C5-B | belegte Absichten, Modus, Thread-Erhalt, Ablauf ohne Weltfolge | §4.6 | C-0 (Erhalt), C-2 (Absicht) |
| C6-B | ein optionaler Anlass, gemeinsamer Platz mit WELT-06, stabile Anlassidentität | §4.7, §8 | C-2 |
| C7-A | automatische Salienz, Pin später | §4.5 | C-0 |
| C8-B | gezielte Korrektur später | §4.10 | C-4 |
| C9-B | Zuneigung/Anziehung als Facette | §4.3 | C-1 |
| C10-B | Routine verdichten, Besonderes erhalten | §4.2 | C-0 |
| C11-B | freiwillige Anliegen | §4.8 | C-3 |
| C12-B | Geschichte bei Einladung | §4.9 | C-3 |

**Ausschlüsse (aus Kanon, Register und Auftrag):** keine Beziehungspunkte, Balken oder Zuneigungswährung (ENT-09, C2-B); keine Romanzenpfade; keine automatische Freundschaft aus Zeit, Kampf, Geschenk oder Flirt; keine autonomen Agenten, Tagespläne oder Uhren (ENT-08, ENT-56, ENT-66); keine zweite Gedächtnisdatenbank; kein zusätzlicher Modellaufruf; keine Privatquests (ENT-77); keine Änderung an Vergütung, XP, Besitz oder Zustimmung der Party (Kanon, ENT-32); keine Änderung des Namenswissens aus .277.

---

## 2. Geprüfte Ist-Pfade (.276 mit .277-Abweichungen)

| Bereich | Speicher und Event | Schreiber | Leser heute | Hook im Plan |
|---|---|---|---|---|
| Erinnerung | `state.memories[]` aus `memory.recorded {memory:{id, turn, minute, text, who, witnesses, seen, place, importance, kind, msg}}` | Extractor (`delta.js` `report.memory`, Art `narrated`), Engine (`meeting` 4, `episode` 2–3, `combat` 7 aus `engine.js` `fightMemory`) | `sharedMoments` (≥ 6), `memoriesOf`, `npcContinuity`, .277 `momentsWith` | §4.2 Kampffelder, §4.3 `regard` |
| Kampf | `encounter.started {encounter:{combatants:{id:{side, fixed:{type, …}}}}}`, `encounter.ended {summary:{defeated, escaped, xp_shares, pc_dead}}`; Fold verwirft `state.encounter` am Ende | Engine (`combat.js`) | Kampfblock; `fightMemory` schreibt nur Text und `who` (Verbündete **und** Gegner) | §4.2 strukturierte Kampferinnerung |
| Haltung | `relations["rel.<id>.attitude.pc"]` mit `value` −100…100 und Historie `why` | Extractor `attitude` (`delta.js` L638–652, ohne inhaltliche Prüfung) | `sideOf` (≥ 20 Verbündeter), `opensViolence` (≤ −20), Envelope, Kartentext | §4.1 |
| Wissen | `state.knowledge[who][about]` mit Quelle | Engine, Extractor `learn` | Karten „knows“; .277 Namenswissen | unverändert; §4.2 liest bezeugte Abgaben |
| Fakten, Anker | `fact.asserted` (funktional: `occupation`, `agenda`, `voice`, `manner`, `interest`) | Extractor `fact`; `anchorRefusal` (`world.js`) mit `sharedBefore` und `scene.since` | Kartenkopf, `agenda:`-Zeile | §4.4, §4.8 |
| Threads | `thread.set {thread:{id, text, kind, status, who, at, recall_at, player_words, report}}` | Extractor `thread` → `threadEvents` (`threads.js`) | Karte „between you“, `privateRecall`, Katalog `THREADS` | §4.6 |
| Party | `party.member` (Modus, Abrede, `lastSeen`), `party.agreement`, `party.claim`; `reduceParty` überschreibt den Datensatz je Person | Engine/Einladungsaufruf (`partyControl`, `party_actions.js` L150–187) | Kopfzeile „Present companions“, `partySummary` (Priorität 1) | §4.9 |
| Szene | `scene.since[id]` im Fold bei jedem neuen Eintritt (`state.js` `scene.entered`) | Fold | E3 `sharedBefore`, Katalog „LATER ENCOUNTER“ | §4.4 soziale Spanne |
| Kontext | `buildContext`: zwei Kompaktkarten (P0), Roster (P0), `present` (P1), `party` (P1), `npc_continuity` (P1), `relevant` (P2), `private_recall` mit eigenem Anteil | Engine | Narrator | §5 |
| Spieler | `#npc` und Personenkarten (`ui/model/people.js`): Rolle, Band, Awareness, Party, offene Absprachen, letzte Momente (.277: `momentsWith`); nie Haltung, Anker, Geheimnisse | Engine | Spieler | §6 |
| Turn | `outcome.recorded {outcome, situations}` vor dem Narrator (`engine.js`), Fold → `state.last.outcome` | Engine | Kontext | §4.7 `auth.hint` (Fachplan B) |

**Messbefund mit .277-Code** (Prototyp, vollständiger User21-Verlauf, Budget 1400/800):

| Zug | Ort | Pflichtteil | entfallen | Gesprächspartnerblock | Kopf + Roster der Party |
|---|---|---:|---|---:|---:|
| 15 | Dungeon, vor der Queen | **2059** | present, party, relevant, lore | 307 | 138 |
| 17 | Dungeon, nach dem Boss | **2174** | present, party, goals, relevant, lore | 306 | 120 |
| 19 | Gildenhalle, Abschied | 1338 | present, relevant, lore | 298 | – (aufgelöst) |
| 32 | Gildenhalle, zweite Abgabe | 1318 | relevant, lore | 133 | – |

Im Dungeon tragen allein `dungeon` (401–446) und `quests` (444–466) den Überlauf. Daraus folgt eine harte Planregel: **Soziale Inhalte ersetzen vorhandene Pflichtzeilen oder nutzen einen eng begrenzten eigenen Anteil; sie kommen nie als weiterer ungedeckelter Pflichtabschnitt hinzu.** Die Verdichtung von `dungeon`/`quests` ist Sache von Forschung F.

---

## 3. Architekturentscheidung: erweitern oder projizieren?

Drei Varianten wurden je Baustein verglichen:

- **P – Projektion:** Lesefunktion über vorhandenen Zustand. Kein neues Feld, kein neues Event. Revision und Replay automatisch korrekt.
- **F – Feldanreicherung:** optionales Feld in einem bestehenden Event oder abgeleiteter Fold-Index (Muster `scene.since`). Kein neuer Speicher, aber Schema- und Fingerprintänderung.
- **N – Neues Ereignis oder neuer Speicher:** nur, wo P und F fachlich nicht genügen.

| Baustein | P | F | N | Entscheidung |
|---|---|---|---|---|
| Fehlende Haltung ausblenden, mechanische Haltung zeigen (C1) | Kartentext | – | – | **P** |
| Kampfhaltung begrenzen (C2) | – | `attitude`-Meldung mit Pflichtfeldern `kind` und `evidence` | eigenes `stance`-Event | **F** (Pflichtfelder; Wert bleibt in `relations`) |
| Gemeinsame Geschichte (C4) | aus Erinnerungen, Wissen, Ansprüchen, Quests | Kampferinnerung mit strukturiertem `fight`-Feld; Partyspannen im Fold | eigenes Beziehungsjournal | **P + F** (`fightMemory`-Feld, `reduceParty`-Spannen) |
| Routine verdichten (C10) | Aggregation in der Projektion | – | – | **P** |
| Haltungsnotizen (C2, C9) | – | optionales `regard` an `memory` | neuer Typ `relations.regard` | **F** an `memory` (Variante R2 als Alternative, §4.3) |
| Anker organisch (C3) | Gewohnheitsbeleg über Erinnerungen | abgeleitete soziale Spanne im Fold | – | **F** (Fold-Index) |
| Rolle schützen (C3) | – | Regel im `fact`-Pfad | – | **F** (Regel) |
| Salienz (C7) | Ableitung aus Geschichte | – | gespeicherter Wert | **P** |
| Absichten (C5) | – | Thread-Art `plan` mit Feldern `window`, `mode`, `quote` | eigener Absichtenspeicher | **F** |
| Thread-Erhalt (C5) | – | Regel in `threadEvents` | – | **F** (Regel) |
| Anlass (C6) | C-Kandidaten aus Zustand | `auth.hint` in `outcome.recorded`, Projektion `s.hint_recent` (Fachplan B §2.2) | eigene Sperrtabelle | **P** (C) + **F** aus Fachplan B |
| Anliegen (C11) | `agenda` vorhanden | Extractorhinweis | Anliegen-Speicher | **P** (+ Hinweis) |
| Einladung mit Geschichte (C12) | Promptinhalt aus Projektionen | Situationsschlüssel um Geschichtsstand erweitern | – | **P + F** |
| Korrektur (C8) | – | – | `memory.disputed` | **N** (später) |

**Warum keine zweite Datenbank:** Alles Neue ist entweder abgeleitet (Projektion, Fold-Index) oder ein Feld an einem Event, das ohnehin den Moment bucht. Löscht ein Swipe die Nachricht, verschwinden Feld und Projektion mit ihr. Es gibt keinen Zustand, der neben dem Event-Log gepflegt werden müsste.

---

## 4. Bausteine

### 4.1 Mechanische Kampfhaltung getrennt von sozialer Haltung (C1, C2)

**Begriffe.** *Kampfhaltung* ist der bestehende Wert `relations["rel.<id>.attitude.pc"]`. Er steuert ausschließlich Mechanik: Seite bei Flächenangriffen (`sideOf` ≥ 20), Gewaltfreigabe (`opensViolence` ≤ −20) und World Envelope. *Soziale Haltung* sind die qualitativen Notizen aus §4.3. Keine der beiden liest die andere.

**Buchung der Kampfhaltung (F).** Die Meldungsart `attitude` erhält zwei Pflichtfelder:

```json
{"type": "attitude", "who": "npc.harl", "kind": "hostile | ally | stand_down",
 "why": "swore to gut him on sight after the robbery", "evidence": "\"Next time I see you, I'll gut you,\" Harl spat."}
```

| `kind` | Wirkung | Zulässig nur, wenn `evidence` … |
|---|---|---|
| `hostile` | Vorschlag: Wert auf höchstens −40, erst nach Schutzprüfung der Gewaltfreigabe | eine tatsächlich belegte mechanisch relevante Feindschaft der Figur selbst zeigt; bloße Drohung oder angekündigte Rache genügt nicht für unmittelbare Gewaltfreigabe (`narratedEvent`, `identifiesPerson`) |
| `ally` | Vorschlag: Wert auf mindestens +40, nach Schutzprüfung der Kampfseite | eine erklärte Zusage zeigt, an Alarics Seite zu kämpfen oder ihn zu verteidigen (außerhalb der Party) |
| `stand_down` | Wert auf 0, wenn bisher ≤ −20 oder ≥ 20 | ein erzähltes Ende der Feindschaft oder des Beistands |

Fehlt `kind` oder ist der Beleg nicht tragfähig, wird die Meldung mit Regel `attitude_social` abgelehnt; der Ablehnungstext verweist auf die Haltungsnotiz. Die bisherige numerische `delta` entfällt im Extractorvertrag. Bestehende Werte bleiben (neue Kampagnen sind ohnehin Pflicht, keine Migration). Der unmittelbare Angriffspfad (`hostile`-Delta und `attack_commitment`) bleibt gesondert geprüft. Dauerfeindschaft, Drohung, unmittelbare Angriffsabsicht und begonnener Kampf sind nicht gleichzusetzen. GPT-C-02: Vor der Umsetzung müssen `opensViolence`, `sideOf` und Envelope so abgeglichen werden, dass eine neue Haltungsbuchung keine zusätzliche ungewollte Gewaltfreigabe erzeugt; ±40 sind Vorschlagswerte, nicht bestätigte neue Kampfzahlen.

**Kartentext (P, C1).** `attitudeLabel` entfällt. Die Zeile „toward Alaric“ nennt Namenswissen (.277-Text unverändert), Awareness und – nur bei mechanischer Bedeutung – die Kampfhaltung:

```
  toward Alaric: knows him by name; ENGINE STANCE: hostile (may open violence)
  toward Alaric: has seen him, does NOT know his name
```

Partymitglieder erhalten keine Kampfhaltungszeile (ihre Seite ergibt sich aus der Mitgliedschaft).

**Schutzfälle.** Sympathie, Flirt, Dank, Respekt, Kränkung oder Groll ohne Gewalt-/Bündnisbeleg bewegen die Kampfhaltung nie (M-01–M-04 in §11). `sideOf` und `opensViolence` sollen mechanisch gültige Fälle erhalten. Ob reine Eingabekorrektur genügt oder eine kleine Abgrenzung der Verbraucher nötig ist, ist vor C-1 mit Rot/Grün zu belegen (GPT-C-02).

### 4.2 Gemeinsame Geschichte als perspektivgebundene Projektion (C4, C10)

**Ziel.** Für eine Person die tatsächlich gebuchten gemeinsamen Erlebnisse mit Alaric aus *ihrer* Sicht, kompakt, ohne neue Wahrheit. Sie erweitert .277 `momentsWith` und ersetzt sie nicht.

**Datenquellen und nötige Anreicherungen.**

| Quelle | Heute | Anreicherung |
|---|---|---|
| Erste Begegnung | `meeting`-Erinnerung (Wichtigkeit 4) | – |
| Partyzeit | `party.member`; `reduceParty` überschreibt den Datensatz | **F:** Fold ergänzt `members[id].spans[] = {from:{turn,minute,at}, to?}` beim Wechsel in und aus `left` (abgeleitet, kein Event) |
| Kämpfe | `fightMemory`: Text, `who` = Alaric + **alle** Mitkämpfer und Gegner | **F:** Kampferinnerung erhält `fight: {allies:[ids mit belegter tatsächlicher Teilnahme auf der Verbündetenseite, unabhängig von xp_shares], foes:[ids], bosses:[ids besiegt mit fixed.type boss/guardian], fates:{id: survived/died/fled/surrendered; kritische Zwischenzustände nur bei Beleg}, pc_dead}`; berechnet in `fightMemory` aus `enc.combatants[*].side`, `summary.xp_shares`, `summary.defeated`, Status |
| Aufträge | `quests[q].party_work`, `standard_workers`; Abgaben über .277-Wissen `f.pc.completed.<q>` (witnessed) | – |
| Eigene Zahlung | `party.claims[q/id].paid` | – |
| Eigene Wunden | gebuchte Fakten über die Person (`injury`, `wound`, `status`) | – |
| Persönliche Momente | `narrated`-Erinnerungen ≥ 6 mit Person und Alaric | Kennzeichen „individuell“: Person in `who`, nicht nur unter Zeugen |
| Wendepunkte | Erinnerungen ≥ 8, Erinnerungen mit Haltungsnotiz (§4.3) | – |
| Taten | [Fachplan D §12](AVERETH_FACHPLAN_D_ABENTEUER_UND_QUESTARCHITEKTUR.md#12-tatenbuch-n9-e-k1-e-k3): `career.deeds[key]` mit Personenbezug (z. B. Rettung) | – (lesen, sobald D umgesetzt; nur wenn die Person beteiligt oder Zeugin war) |
| Absprachen | `agreementsWith` | – |

**Struktur (Projektion, nicht gespeichert).**

```js
sharedHistory(state, id, { viewer = id }) => {
  met: { minute, place },
  party: { now: 'follow'|'wait'|null, spans: [{ from, to }], days },
  fights: { count, places: [...], boss: true|false, lastMinute, alliesLost: [ids] },   // nur Kämpfe mit id als ally
  contracts: [{ quest, title, worked: bool, sawTurnIn: bool, ownShare: cp|null }],
  wounds: [text],               // nur eigene, gebuchte
  turningPoints: [memoryId],    // einzeln erhalten (C10)
  lastPersonal: memoryId|null,  // jüngste individuelle erzählte Erinnerung
  agreements: { open: [...], settled }
}
```

**Perspektivregeln (GPT-Präzisierung).** Tatsächliche Teilnahme und Kampfseite aus den Encounter-Events bestimmen Mitstreiter, unabhängig von `xp_shares` (GPT-C-01). Gefallene, Geflohene und nicht XP-berechtigte Mitkämpfer bleiben Teil der Geschichte; bloße Zeugen sind keine Mitstreiter, Gegner nie Verbündete. „Alle überlebten“ nur bei belegtem Überleben aller; Flucht, Kapitulation, Tod und unklarer Ausgang nicht gleichsetzen. Kritische Zwischenzustände und Rettungen nur aus tatsächlichen Buchungen, kein neuer Downed-Zustand (C-F3-B). Boss nur aus `fixed.type`, nie aus Namen. Zahlung nur die eigene; die Zahlung anderer nur, wenn die Person die Abrechnung selbst bezeugt hat. Texte über Alaric mit `memoryText(state, m, viewer)` (.277: bekanntes Namensetikett). Keine geheimen Fakten, keine Erinnerungen, an denen die Person weder beteiligt noch Zeugin war.

**Verdichtung (C10).** Gewöhnliche Kämpfe, Reisestrecken und Abgaben werden gezählt und zusammengefasst; einzeln bleiben Wendepunkte, Kämpfe mit Boss oder gefallenem Verbündeten und Erinnerungen mit Haltungsnotiz. Nichts wird gelöscht; ein zielbezogener Abruf (`relevant`, Fokuswörter) kann einen einzelnen Kampfbericht zurückholen.

**Darstellung je Verbraucher.**

| Verbraucher | Form | Länge |
|---|---|---|
| Kompaktkarte (Narrator) | `shared with Alaric: …` aus Sicht der Person | ≤ 200 Zeichen |
| Begleiterblock (Narrator) | Kurzform: Kämpfe, Auftrag, ein Wendepunkt | ≤ 80 Zeichen |
| Ankunftskarte, KNOWN PEOPLE, B-Anknüpfung A6 | Kurzform | ≤ 80 Zeichen |
| Einladungsaufruf (§4.9) | Kurzform + Notizen | ≤ 200 Zeichen |
| `#npc` und Personenkarte (Spieler) | aus Alarics Sicht, nur Miterlebtes, keine Notizen | bis 5 Einträge (wie .277) |

**Kontextbeispiel (Prototyp, User21 Zug 19, .277-Code, echte Daten).**

Heute:
```
• Doran [npc.doran] — person, has been caught under a mineral slime before; knows their habits; older of two young men …
  toward Alaric: no established attitude; has seen him, does NOT know his name
  last meaningful: [Day 1, 12:03] Fight at Glimmerdeep Grotto › part 4 of level 1: the stranger with Doran (survived), …
  knows: the glimmerdeep_grotto_c1_l1_e1 1 status dead [witnessed]; the glimmerdeep_grotto_c1_l1_e1 2 status dead …
```
Nach C-0 (gleiche Daten, Rollenschutz noch nicht angewandt):
```
• Doran [npc.doran] — person, … older of two young men in matching boiled-leather vests …
  toward Alaric: has seen him, does NOT know his name
  shared with Alaric: met D1, 09:18, Adventurers' Guild hall; travelled in his party; 3 fights at his side (Glimmerdeep Grotto), the boss among them; Clear Glimmerdeep Grotto, Level 1: saw his turn-in; own wounds: red blistered stripe on his ankle …
  last personal: [D1, 09:18] the stranger met the rest of Doran's party: Brenna (…), Sera (maps and locks), and Tam …
  knows: Alaric appearance Human, about eighteen; Alaric completed contract Clear Glimmerdeep Grotto, Level 1
```
Der Schreiber in Zug 32 (zwei Abgaben, User21 R2-07) erhält „shared with Alaric: met D1, 09:15; Thin the Barrow Ghouls: saw his turn-in; Clear Glimmerdeep Grotto, Level 1: saw his turn-in“ (133 → 109 Tokens für den ganzen Block).

**Schutzfälle.** G-01–G-09 in §11, darunter Gegner nicht als Verbündeter, kein „all lived“ bei einem Gefallenen, Boss nur aus Profil, Zahlungswissen nur eigenes, abwesende Person ohne Abgabewissen, Name nur soweit erworben.

### 4.3 Qualitative Haltungsnotizen (C2, C9)

**Speicher – Variante R1 (empfohlen): Feld an der Erinnerung.** Die Notiz ist die Deutung des Moments aus Sicht einer Figur. Sie hängt an der `narrated`-Erinnerung dieses Moments:

```json
{"type": "memory", "text": "Brenna told Alaric he kept his head down in the Glimmerdeep fight — rarer than talent",
 "who": ["npc.brenna", "pc"], "imp": 7,
 "regard": {"holder": "npc.brenna", "facet": "respect", "note": "thinks he keeps his head in a fight",
            "evidence": "\"You kept your head down there. That's rarer than talent.\""}}
```

Gebucht wird wie heute ein `memory.recorded`; das Objekt trägt zusätzlich `regard: {holder, toward: "pc", facet, note}`. Revision entfernt beides zusammen.

**Variante R2 (Alternative): eigener Beziehungstyp** `relations["rel.<holder>.regard.pc"].notes[]` über ein neues `relation.noted`. Vorteil: Notiz ohne Erinnerungstext möglich. Nachteil: neue Eventart, Doppelbuchung von Moment und Deutung, Gefahr einer zweiten Beziehungsbank. **Nicht empfohlen**, solange jede Notiz an einen erzählten Moment gebunden sein soll (C2: „konkrete Ursache“).

**Facetten (geschlossen, nur technische Einordnung):** `trust`, `distrust`, `respect`, `contempt`, `gratitude`, `resentment`, `warmth`, `coolness`, `attraction`, `rivalry`, `fear`, `obligation`. Die Notiz selbst ist frei formuliert (≤ 80 Zeichen), ohne Zahlen.

**Prüfung im World-Pfad (`world.js` Fall `memory`, danach `delta.js`).**

| Regel | Ablehnung (`regard_*`) | Folge |
|---|---|---|
| `holder` ist lebende NPC-Person, in dieser Antwort anwesend und nicht `unaware` | `regard_holder` | Erinnerung bleibt, Notiz fällt |
| `evidence` ist wörtlich erzählte, nicht verneinte, nicht geplante, nicht erinnerte Stelle (`narratedEvent`) und identifiziert den Holder als Sprecher oder Handelnden (`identifiesPerson`) | `regard_evidence` | wie oben |
| keine Spielerzuschreibung: `evidence` stammt nicht aus der Spielereingabe | `regard_player` | wie oben |
| keine bloße Stimmung: Situationsmarker ohne Dauerbezug (Muster `anchor_mood`) | `regard_mood` | wie oben |
| Facette aus der Liste, Notiz ≤ 80 Zeichen, nennt keine Engine-Zustände (`stripOwned`) | `regard_value` | wie oben |
| höchstens eine Notiz je Holder und Antwort | `regard_scope` | weitere fallen |
| `toward` zunächst nur `pc` | `regard_target` | wie oben |

Die Erinnerung selbst durchläuft weiter alle bestehenden Firewalls (`stripOwned`, `pc_decision`, `trueDeaths`).

**Projektion `regardOf(state, holder)`.** Notizen des Holders, neueste zuerst; höchstens zwei mit unterschiedlicher Facette; eine ältere gegensätzliche Facette als „earlier“. Nie eine Summe.

```
  regard: respects his nerve since Glimmerdeep (D1); earlier: doubted the new mage was worth a share (D1)
```

**Ambivalenz, Konflikt, Versöhnung.** Gegensätzliche Facetten bestehen nebeneinander. Eine Versöhnung ist eine neue Notiz, deren Ursache den Konflikt nennt; die alte bleibt Historie. GPT-C-04: Aktuelle Bedeutung und zeitliche Perspektive unterscheiden; ausdrücklich überwundene Haltungen nicht als gegenwärtig ausspielen. Zeit allein verändert keine Notiz.

**Zuneigung und Romantik (C9).** `warmth` und `attraction` sind gewöhnliche Facetten mit denselben Regeln: nur aus eigenem Verhalten der Figur, nie aus Flirt allein, nie aus Alarics Gefühlen. Keine Stufen, keine Pflichtszene. Ablehnung und Abkühlung sind ebenso Notizen.

**Extractorhinweis (analog E3-V-1).** Nur wenn Personen mit gemeinsamer Geschichte anwesend sind, ergänzt der Katalog eine Zeile:

```
PEOPLE WITH HISTORY (present): npc.brenna [Brenna] · npc.doran [Doran]. If this reply SHOWS one of them changing
how they regard Alaric in their own words or conduct, add regard {holder, facet, note, evidence} to the memory of that
moment (facets: trust, distrust, respect, contempt, gratitude, resentment, warmth, coolness, attraction, rivalry, fear,
obligation). Politeness, a passing mood or what Alaric thinks of them is no regard.
```

≈ 60 Tokens, nur in solchen Zügen. Kein zusätzlicher Aufruf.

### 4.4 Persönlichkeitsanker organisch (C3)

**Soziale Begegnungsspanne (F, Fold-Index).** `scene.since` beginnt heute bei jedem Wiedereintritt, auch nach einem bloßen Raum- oder Ortswechsel mit Begleitern. Neu: `social.since[id]` beginnt bei **tatsächlicher sozialer Trennung und Wiederbegegnung**; bei längerfristiger Zusammenarbeit kann auch eine belegte neue Entwicklung eine neue relevante soziale Spanne begründen (C-F1-C):

- 120 Spielminuten Abwesenheit oder eine zwischenzeitliche Rast/Nacht ohne diese Person sind anfängliche technische Orientierungen, keine hinreichenden Persönlichkeitsbelege oder universellen Schwellen;
- gemeinsames Reisen (`arrive.with`, Party `follow`), Raumwechsel im Dungeon und kurze Abwesenheit setzen nichts neu.

`sharedBefore` und der Katalogvermerk „LATER ENCOUNTER“ lesen `social.since` statt `scene.since`.

**Gewohnheitsbeleg für Begleiter.** Wer lange ununterbrochen mitreist, hat nie eine „spätere Begegnung“. Ein späterer Gewohnheitsbeleg kann aus einer tatsächlichen neuen gemeinsamen Erfahrung entstehen; sechs Stunden und Rast/Nacht sind anfängliche Orientierungen, keine künstliche Warte- oder Trennpflicht. Damit bleibt D3 (nicht aus der ersten Reaktion) gewahrt, und D13 (höchstens eine Änderung je Merkmal und Spanne) gilt unverändert.

**Rollenschutz.** `occupation` beschreibt dauerhafte Rollen, auch mehrteilige oder längere Berufsangaben. Inhaltlich situative Tätigkeit oder vergangene Erfahrung wird als `doing` bzw. `experience` gespeichert, nicht als Berufswechsel. Keine starre Vier-Wörter-Grenze als alleinige Entscheidung (GPT-C-03). Ein echter Berufswechsel bleibt möglich, wenn die Erzählung ihn zeigt („now works the ferry“).

**Wendepunkte statt Persönlichkeitswechsel.** Eine einschneidende Erfahrung wird als Erinnerung ≥ 8 gebucht (bei Bedarf mit Haltungsnotiz) und auf der Karte einzeln geführt. Ein Anker ändert sich nur über den bestehenden D13-Weg.

**Schutzfälle.** A-01–A-05 in §11.

### 4.5 Automatische Salienz und Auswahl (C7)

**Salienz als Projektion.** `salience(state, id)` liefert eine Stufe, keinen Punktestand und nichts Sichtbares:

| Stufe | Bedingung (eine genügt) |
|---|---|
| 4 Begleiter | aktuelles Partymitglied |
| 3 Wichtig | frühere Partyzeit, Wendepunkt, Haltungsnotiz, offene Absprache, Plan (§4.6) oder ≥ 2 soziale Spannen mit persönlichem Moment |
| 2 Bekannt | Name bekannt oder Anker oder persönlicher Moment |
| 1 Kontakt | erste Begegnung |
| 0 Hintergrund | sonst |

**Verwendung.** (1) Gleichstand in `interlocutorScores`: Salienz, dann jüngster *persönlicher* Moment (nicht Kampfbericht), erst dann ID. (2) Rang der Ankunftskarten (Kontextpriorität); nie Rang oder Auslöser eines Hinweises (Fachplan B §6). (3) KNOWN PEOPLE: zusätzlich zu Genannten auch Stufe ≥ 3 mit Ortsbindung am aktuellen Ort. (4) Detailtiefe der Geschichte. Direkt angesprochene Personen und mechanisch notwendiger Kontext bleiben vorrangig.

**Kartenfelder in fester Reihenfolge** (Kompaktkarte, gekappt):

1. Kopf (Rolle, Anker vor Aussehen),
2. „toward Alaric“ (Namenswissen, Awareness, Kampfhaltung nur mechanisch, offene Absprache),
3. `regard` (≤ 2 Notizen),
4. `shared with Alaric`,
5. `last personal` (wenn nicht schon Wendepunkt in der Geschichte),
6. `knows` ohne Todesstatus von Kreaturen (außer Fokuswörter), ohne Namensfakten,
7. `also remembers`, `agenda` nur bei Platz.

`#npc pin` bleibt nach C7-A unbeauftragt.

### 4.6 Ausgesprochene Absichten, Treffpunkte und Verabredungen (C5)

**Thread-Art `plan` (F).** Die bestehende Thread-Vokabelliste erhält `plan`:

```json
{"type": "thread", "id": null, "kind": "plan", "status": "open",
 "who": ["npc.dann", "npc.sera"], "recall_at": "loc.alderwatch.two_stools",
 "window": {"day": 0, "part": "evening"}, "mode": "concrete",
 "quote": "Dann and Sera will look at the tracks tomorrow and be at the Two Stools by evening if Alaric wants in",
 "text": "Dann and Sera plan to be at the Two Stools this evening"}
```

| Feld | Bedeutung | Prüfung |
|---|---|---|
| `who` | die Planenden (NPCs) | lebend, Quelle anwesend oder belegter Übermittler (`reporter`) |
| `recall_at` | bekannter Ort | vorhandene Orts-ID, sonst kein `plan` |
| `window` | `day` (0 = heute, 1 = morgen …) und `part` (morning, midday, afternoon, evening, night) oder `null` | Engine rechnet in Spielminuten um; `null` bei Gewohnheit |
| `mode` | `concrete` (Termin), `habit` („most weeks“), `possibility` („might“) | `possibility` speichert nur bei Ortsbindung |
| `quote` | eigene Worte der Figur | `narratedEvent` oder Rede der Figur |

Status: `open` → `resolved` mit `resolution: fulfilled | cancelled | changed`. Ablauf ist **kein** Event: Nach Ende des Fensters zeigt die Projektion die Absicht als vergangen, ohne Folge. Eine Absicht ist keine Zusage an Alaric und kein Auftrag.

**Thread-Erhalt (Regel in `threadEvents`, C-0).** Für `request` und `plan` gilt wie für Absprachen: Der ursprüngliche Wortlaut bleibt `text`; eine Aktualisierung ohne Widerruf speichert ihre Fassung als `report` und übernimmt fehlende `recall_at`, `window`, `player_words` und Bedingungen vom Vorgänger. Nur ein ausdrücklicher Widerruf oder eine Änderung mit Beleg ersetzt Ort oder Zeit. User18 („Two Stools by evening“) behielte so Ort und Abendfenster.

**Verwendung.** (1) Ankunftskarte und KNOWN PEOPLE: „said they would be here this evening (Day 2)“ – NOT YET SHOWN. (2) Personenkandidaten der Wiederbegegnung ([Fachplan B §4.4](AVERETH_FACHPLAN_B_WELT_UND_PULSE.md#44-2d--anschlusshinweis-und-plausible-wiederbegegnung-welt-06-welt-12-u4)): Eine Absicht für diesen Ort und dieses Fenster erhöht über `plansAt(state, place, minute)` die Präferenz, nie die Anwesenheit. (3) Hinweisquelle `intent` für C6. **Nie** automatische Anwesenheit, Bewegung, Teleport oder Tagesplan.

**Kontextbeispiel (synthetisch, nach User18 M38–M87).**
```
ARRIVING AT the Two Stools — people known there (NOT YET SHOWN: present only if the story shows them here)
• Dann Weaver [npc.npcwiry_adventurer] — adventurer
  plan: said he and Sera would be here this evening if Alaric wants in on the mill-road sheep job (Day 2, evening)
  shared with Alaric: 1 fight at his side (millpond sluice); Cull the Millpond Gnashers: worked, own share 22 cp
```

### 4.7 Ein optionaler Initiative-Hinweis (C6) – C-Quellen für den gemeinsamen Hinweisplatz

**Ein Platz, ein Mechanismus.** [Fachplan B §2.4](AVERETH_FACHPLAN_B_WELT_UND_PULSE.md#24-gemeinsamer-hinweisplatz-mit-forschung-c-c6-u12) legt den gemeinsamen Hinweisplatz fest: `hintSlot` in `context.js`, Auswahlhilfen im neuen Lesemodul `src/v4/hints.js`, Buchung als `auth.hint {src, type, key, id}` im bestehenden `outcome.recorded`, Sperre über die Projektion `s.hint_recent`. C baut daneben nichts Eigenes und liefert nur `cHints()` (§8).

**C-Kandidaten aus vorhandenen Belegen:**

| Typ | Bedingung | Schlüssel (Format nach Fachplan B §2.4) | Beispielzeile |
|---|---|---|---|
| `agreement` | Partei anwesend, Absprache offen | `agreement:<id>@<status>` | open between them: Wat's free ride to Ashbridge |
| `intent` | Planender anwesend am Ort im Fenster (§4.6) | `intent:<id>@<turn>` | came as he said he would |
| `person` | neue soziale Spanne (§4.4) und ein individueller persönlicher Moment existiert | `person:<id>@<Zug der letzten gemeinsamen Erinnerung>` | last together: 3 fights at Glimmerdeep, D1 |
| `regard` (C-Ergänzung) | Haltungsnotiz `gratitude` oder `obligation` des Anwesenden | `regard:<holder>@<Zug der Erinnerung>` | owes him for the ford rescue |
| `warned` (C-Ergänzung) | Warnung oder Rat als Fakt der Person **mit gebuchtem Bezug** (Ort tatsächlich betreten, Auftrag tatsächlich abgegeben) | `warned:<fact>@<Zug des Bezugs>` | had warned him about Glimmerdeep; he came back |
| `agenda` (C-Ergänzung) | `agenda` der anwesenden Person (§4.8) | `agenda:<id>@<Zug des Fakts>` | wants a second opinion on Tam's bite |

Keine Wortliste ist allein Wahrheit: Dankbarkeit kommt aus der Haltungsnotiz, die Warnung braucht den gebuchten Bezug. Salienz erzeugt oder bevorzugt keinen Hinweis (Fachplan B §6).

**Reihenfolge und Wahl (aus Fachplan B §2.4 übernommen).** Fenster mit Halt: kein Hinweis. Sonstiges offenes Fenster: B-Kandidat, sonst ein C-Kandidat einer anwesenden Figur, der das Ereignis formen darf. Kein Fenster: nur ein C-Kandidat. Mit Fenster wählt der vorhandene Wurfwert, ohne Fenster eine deterministische Rangfolge. Für diese Rangfolge legt C fest: `agreement` → `intent` → `person` → `regard` → `warned` → `agenda`, dann jüngster Beleg, dann ID. Läuft ein Gespräch (Erkennung nach Fachplan B §4.5), liefert `cHints` nur Kandidaten des aktuellen Gesprächspartners.

**Sperre.** C-F7-B und GPT-B-04: Die gemeinsame abgeleitete B/C-Projektion hält die zuletzt angebotene Belegversion je relevanter Anlassidentität vor; das Herausfallen aus den letzten acht Schlüsseln erlaubt keine Wiederholung. Nur eine relevante neue Entwicklung erzeugt eine neue Version. Raumwechsel, `scene.since` und bloßer Zeitablauf nicht. Swipe und Regenerate erhalten den Hinweis mit dem Outcome; Revision entfernt ihn mit dem Zug. Keine zweite Sperre. Nur zusätzliche Engine-Anregungen werden begrenzt, nicht gewöhnliche NPC-Reaktionen.

**Formulierung** (Zeile im P0-Block `resolved` hinter der PULSE-Zeile, Fachplan B §2.4):
```
If it fits (optional; ignoring it is fine): Doran [npc.doran] — last together at Glimmerdeep (3 fights, the Queen);
he once said they come through Glassmere most weeks.
```
≈ 30–45 Tokens, nur in Zügen mit Hinweis (Fachplan B §2.6: 35–50). Ein ignorierter Hinweis ist keine Zusage und keine Handlung. Anwesende Figuren dürfen auch ohne Hinweis und ohne PULSE aus eigenen Motiven handeln (Vertrag).

### 4.8 Eigene freiwillige Anliegen (C11)

**Speicher (P).** Das vorhandene funktionale `agenda`-Faktum (`fact {s, p:"agenda", o}`; `o:"none"` beendet). Der Extractorhinweis aus §4.3 ergänzt für anwesende Personen mit Geschichte: „a goal they now pursue or give up: fact p agenda“. Für Begleiter typische Anliegen: Ausbildung, Ausrüstung, Erkundung, Heilung, persönliche Sache.

**Wirkung.** Kartenzeile „own concern: …“ (Begleiterblock, Kompaktkarte); Anlassquelle (§4.7); Inhalt des Einladungsaufrufs (§4.9). **Nie** Spielerauftrag, Privatquest, Turn-in, Belohnung, Ausgabe von Alarics Geld oder mechanische Änderung von Besitz und Skills. Mechanische Entwicklung (eigene Käufe, Lernen) bleibt Forschung E (ENT-108).

### 4.9 Begleiter als soziale Struktur und Partyentscheidungen (C11, C12)

**Begleiterblock (C-0).** Ersetzt den Kopfeintrag „Present companions …“ und die Rosterzeilen der Partymitglieder (bisher doppelt, ohne Soziales). Je anwesendem lebendem Mitglied eine Zeile:

```
COMPANIONS HERE (his party; their own records):
Sera [npc.sera] · rogue · Starter Dagger · follow · combat ready · LONG, aware · 3 fights at his side
Tam [npc.tam] · rogue · Starter Dagger · follow · combat ready · LONG, aware · 3 fights at his side; own wound: bitten on arm
Doran [npc.doran] · mage · Starter Arcane Staff · follow · combat ready · MEDIUM, aware
Brenna [npc.brenna] · warrior · Hand-axe · follow · combat ready · LONG, aware
HERE NOW — Glimmer Queen [mon.glimmerdeep_grotto_c1_l1_e3] MEDIUM, aware
```

Abwesende oder wartende Begleiter werden bei Relevanz mit letztem bekannten Standort und NOT PRESENT kompakt erinnert (C-F5-C); kein Kampfbeitritt, kein fremdes Wissen und keine volle Karte allein wegen Mitgliedschaft. Personen mit Kompaktkarte erhalten nur die Pflichtangaben (die Karte trägt ihr Soziales). Soziale Kurzangaben je Zeile ≤ 80 Zeichen: Anker, eigene Notiz (eine), Anliegen, Wendepunkt, Kurzgeschichte – in dieser Reihenfolge, nur Individuelles; eine Gruppenerinnerung, in der die Person nur mitgenannt ist, zählt nicht. Das Beispiel oben ist nach diesen Regeln aus den echten Zug-17-Daten gebildet; die Prototypausgabe im Belegordner zeigt noch die ungefilterte Gruppenvorstellung. Gemessen (Prototyp, Zug 15/17): Kopf + Roster heute 138/120 Tokens, Block 161/143 (+23). Der Block ist Pflichtteil, weil er die bisherigen Pflichtzeilen ersetzt.

**Unterschiedliche Haltungen in derselben Party** ergeben sich automatisch: Jede Zeile trägt die Notizen ihrer Figur.

**Einladungsaufruf mit Geschichte (C-3, C12).** Der bestehende Aufruf in `partyControl` (`party_actions.js`, Einladung: `{invitation, who, name, traits, occupation, role, temperament, place, terms, source, quests}`) erhält zusätzlich:

```json
"history": "met D1 at the Guild hall; travelled in his party; 3 fights at his side; Glimmerdeep: worked, own share 10 cp",
"regard": ["respects his nerve since Glimmerdeep", "earlier: doubted the new mage was worth a share"],
"anchors": {"manner": "looks people over without hurry"},
"concern": "wants to see the second chamber again",
"last_invitation": {"answer": "declined", "situation": "…", "turn": 41}
```

≈ +60 Tokens je Einladung, kein weiterer Aufruf. Systemsatz ergänzt: „Past experience with him may weigh either way; it never forces an answer.“ Bedingungen, Gegenangebot, Vergütung, XP, Besitz und Autonomie bleiben unverändert.

**Wiederholte Einladung.** Der vorhandene Situationsschlüssel (`party.agreement.situation`) berücksichtigt die für diese Einladung relevante belegte Änderung (GPT-C-05): z. B. neue Bedingungen, neues gemeinsames Ziel, belegter Meinungswechsel oder wesentlich veränderte persönliche Situation. Ein beliebiger weiterer Kampf, eine neue Notiz oder ein Zählerwechsel allein entsperrt die identische abgelehnte Einladung nicht.

**Austritt und Wiederaufnahme.** Gründe aus Notizen und Anliegen dürfen erzählt werden; mechanisch bleibt Austritt beim bestehenden ausdrücklichen Weg. Kein Schwellenwert erzeugt einen Austritt ([Party-Fachplan §3](../patch_plans_10b/FACHPLAN_PARTY_SYSTEM.md#3-profil-abrede-und-gemeinsame-reise): Austritt nur über eigene eindeutige Erklärung mit Beleg; bloße Antipathie ist kein Austritt). Ehemalige Begleiter kehren über U4, Absichten (`habit`/`concrete`) und Ankunftskarten mit Geschichte zurück.

**Später (C-3+, eigene Entscheidung):** Notizen zwischen Begleitern (`toward` ≠ `pc`), Meinungsverschiedenheit als erzählte Vorwarnung vor einem Bruch (BG3-Prinzip ohne Zahl), qualitative Entwicklungswünsche mit E.

### 4.10 Gezielte Korrektur belegbar falscher Erinnerungen (C8, später)

**N (C-4, zurückgestellt; C-F6-B).** Erst bei belegtem natürlichem Bedarf und gesonderter Entscheidung; bis dahin vorhandene Revisionen. Technischer Vorschlag: neues Ereignis `memory.disputed {memory, by: "player", reason, turn}` über einen nativen Befehl `#npc dispute <Eintrag>` aus der `#npc`-Liste. Wirkung: Die Erinnerung bleibt im Log und in der Historie, erscheint aber nicht mehr auf Narratorkarten, in `momentsWith` und in `sharedHistory`; `#npc` zeigt sie als „disputed“. Zurücknehmbar (`memory.undisputed`).

**Grenzen (C8).** Nur für Einträge, die der Spieler sieht und die nachweislich falsch gebucht sind (z. B. falsche Person, nie erzählter Vorgang). Nicht für Haltungsnotizen, gültige Absprachen, Schulden, Wissen anderer Figuren oder unangenehme, tatsächlich erzählte Geschichte. Ein Einspruch ändert keine mechanische Verpflichtung. Vor Umsetzung die Abgrenzung „falsche Buchung vs. Uneinigkeit“ als eigene Nutzerentscheidung vorlegen.

---

## 5. Kontext, Budget und Tokens

### 5.1 Regeln

1. **Ersetzen vor Hinzufügen.** Begleiterblock ersetzt Kopfeintrag und Roster; Geschichte ersetzt Kampfbericht und Monster-Wissenszeilen auf der Karte; die leere Haltungszeile entfällt.
2. **Zielgerichtet.** Geschichte, Notizen und Absichten erscheinen nur für Personen, die anwesend, angesprochen, als Ankunft erwartet oder Kandidat eines Anlasses sind. Nichts davon geht pauschal in jeden Prompt.
3. **Gedeckelte Längen.** Kompaktkarte ≤ 5 Zeilen à ≤ 210 Zeichen; Begleiterzeile ≤ 80 Zeichen Sozialanteil; Anlass ≤ 45 Tokens; Extractorhinweis ≤ 60 Tokens.
4. **Eigener Sozialanteil statt neuer Pflichtabschnitt** für alles, was nicht ersetzt: KNOWN PEOPLE mit Geschichte und Absichten laufen in einem Abschnitt mit eigenem Anteil nach dem Muster `private_recall` (anfängliche Orientierung: 180 Tokens / 13 %). Situationsabhängige Gewichtung nach Relevanz und Gesamtprompt statt starrer Quote (C-F2-B). Mechanisch notwendiger Kontext bleibt vorrangig; bei persönlichem Gespräch darf mehr relevante Geschichte erscheinen. Ausgelassene Abschnitte diagnostizieren.
5. **Messen statt schätzen.** Abnahme T-01–T-04 misst den vollständigen Prompt und die entfallenen Abschnitte mit dem PULSE-Messweg.

### 5.2 Gemessene Wirkung der Kartenhygiene (Prototyp, .277-Code, echte User21-Zustände)

| Zug | Gesprächspartnerblock heute → C-0 | Kopf+Roster der Party heute → Begleiterblock | Netto | Sozialanteil verfügbar |
|---|---:|---:|---:|---:|
| 15 (Dungeon) | 307 → 276 | 138 → 161 | −8 | 0 (Pflichtteil schon 2059) |
| 17 (Dungeon) | 306 → 285 | 120 → 143 | +2 | 0 (2174) |
| 19 (Gilde, Abschied) | 298 → 333 | – | +35 | 62 |
| 32 (Gilde, Schreiber) | 133 → 109 | – | −24 | 82 |

### 5.3 Zusätzliche Tokens je Stufe (Schätzung, vor Abnahme zu messen)

| Stufe | Narrator je Zug | Extractor je Zug | Einladungsaufruf | Modellaufrufe |
|---|---|---|---|---|
| C-0 | −30 bis +35 (meist neutral) | +≈20 (Rollenregel, Thread-Erhalt) | – | 0 |
| C-1 | +20–40 je Karte mit Notiz | +≈60 nur bei anwesender Geschichte | – | 0 |
| C-2 | +30–45 nur mit Anlass; +≈25 je Absicht auf Ankunftskarte | +≈40 (`plan`) | – | 0 |
| C-3 | +≈10–20 (Anliegen) | +≈10 | +≈60 je Einladung | 0 |

Bezug: User21 Narrator im Mittel ≈ 11 600, Extractor ≈ 15 500 Input-Tokens je Zug. Die Größenordnung unter 1 % je Rolle ist eine Schätzung, kein nachgewiesener Grenzwert; den Gesamtprompt der jeweiligen Stufe messen.

---

## 6. Wer sieht was

| Information | Spieler (`#npc`, Personenkarte) | Narrator (Karte der Person) | die Person selbst (ihre Karte bestimmt ihr Wissen) | andere NPCs | Extractor | Einladungsaufruf |
|---|---|---|---|---|---|---|
| Identität, Namenswissen (.277) | eigene Kenntnis der Person | ja | ja | nur Eigenes | Katalog | ja |
| Kampfhaltung (mechanisch) | nein (nur „hostile“ als Kampfstatus, wie heute) | nur wenn mechanisch bedeutsam | – | nein | nein | nein |
| Haltungsnotizen | **nein** | ja, nur die des Holders | ja | nein (nur, was sie bezeugt gehört haben, als Wissen) | Hinweiszeile | ja |
| Anker | nur tatsächlich wahrgenommene Eigenschaft als belegtes Erlebnis, keine interne Deutung | ja | ja | nein | „LATER ENCOUNTER“ | ja |
| Gemeinsame Geschichte | ja, aus Alarics Sicht, nur Miterlebtes | ja, aus Sicht der Person | ja | nein | nein | ja (Kurzform) |
| Persönliche Momente | letzte 3–5 (.277 `momentsWith`) | jüngster individuell + Wendepunkte | ja | nur bezeugte | nein | Kurzform |
| Absprachen | offene mit Alaric | offen/erledigt | ja | nur Parteien | `THREADS` | ja |
| Absichten (`plan`) | nur tatsächlich gehört oder aus belegter Quelle erfahren; Anwesenheit allein genügt nicht | ja, bei Ankunft/Anlass | ja | nur, wer sie gehört hat | `THREADS` | – |
| Eigenes Anliegen (`agenda`) | tatsächlich ausgesprochenes oder belegbar wahrgenommenes Anliegen darf sichtbar sein, keine geheime Absicht | ja | ja | nein | Hinweiszeile | ja |
| Geheimnisse | nein | „keeps secret“ | ja | nein | nein | nein |
| Anlass (C6) | nein | eine optionale Zeile | – | – | nein | – |

Grundsatz: Der Spieler sieht nur, was Alaric weiß und miterlebt hat; Verborgene Deutungen bleiben intern. Ausgesprochene Wünsche, Treffpunkte, wahrgenommene Eigenschaften und persönliche Erlebnisse dürfen als belegtes Spielerwissen erscheinen, später auch in Journal/NPC-Verzeichnis (GPT-C-06). Der Narrator erhält je Figur nur ihre eigene Sicht.

---

## 7. Spielsituationen über viele Begegnungen

Die folgenden Verläufe zeigen, was gebucht wird, was der Narrator erhält und was der Spieler sieht. Die Szenen sind Beispiele; jede Buchung setzt voraus, dass die Erzählung den Vorgang zeigt.

### 7.1 Brenna – vom Zweifel zum Respekt, mit Rückschlag

| # | Situation | Buchung | Narratorkarte danach | Spieler sieht |
|---|---|---|---|---|
| 1 | Erste Begegnung in der Gilde: „Hope you're worth the extra share.“ | `meeting`; Erinnerung (7) mit `regard {facet: distrust, note: "doubts the new mage is worth a share"}` | regard: doubts the new mage is worth a share | erste Begegnung, Gruppenvorstellung |
| 2 | Drei Kämpfe in Glimmerdeep, Queen besiegt | drei Kampferinnerungen mit `fight`-Feld; keine Notiz | shared: 3 fights at his side, the boss among them | Kämpfe in Glimmerdeep |
| 3 | Abschied: „You kept your head down there. That's rarer than talent.“ „We come through Glassmere most weeks.“ | Erinnerung (7) mit `regard {facet: respect}`; `plan {mode: habit, recall_at: Glassmere}` | regard: respects his nerve since Glimmerdeep; earlier: doubted … | Abschied |
| 4 | Zehn Tage später, Alaric betritt die Gildenhalle (Brenna nicht anwesend) | – | Ankunftskarte: NOT YET SHOWN, „comes through Glassmere most weeks“; U4 darf sie bevorzugen | – |
| 5 | Die Erzählung zeigt sie dort; Hinweis `person` | `auth.hint` | Hinweiszeile: last together at Glimmerdeep | Brenna begrüßt ihn (Erzählung) |
| 6 | Zweiter Auftrag; Alaric lässt Tam im Kampf zurück | Erinnerung (8) mit `regard {facet: resentment, note: "he left Tam behind at the ford"}` | regard: resents that he left Tam behind; respects his nerve since Glimmerdeep | Kampf, Rückzug |
| 7 | Einladung zur nächsten Gruppe | Einladungsaufruf mit Geschichte und beiden Notizen | – | Brenna lehnt ab oder stellt Bedingungen (ihre Entscheidung) |
| 8 | Alaric holt Tam aus der Gefangenschaft | Erinnerung (9) mit `regard {facet: gratitude, note: "he went back for Tam"}` | regard: grateful he went back for Tam; earlier: resented … | Rettung |

Keine Zahl, keine automatische Annäherung. Ambivalenz ist ab Schritt 6 sichtbar, Versöhnung entsteht in Schritt 8 aus einer Tat, nicht aus Zeit.

### 7.2 Der Schreiber – Berufsfigur über viele Wochen

| # | Situation | Buchung | Karte |
|---|---|---|---|
| 1 | Registrierung | `meeting`, Wissen Name (.277) | knows him by name |
| 2 | Warnung vor Glimmerdeep | Fakt `warned` | knows: warned that level one has killed people who went in alone |
| 3 | Abgabe Glimmerdeep, später Barrow Ghouls | bezeugte Abgaben (.277) | shared: two contracts turned in at his desk |
| 4 | Zweite und dritte Begegnung: trockener Rat beim Schreiben | Anker `voice`, `manner` (soziale Spanne neu: Tage dazwischen) | voice: dry, unhurried advice while he keeps writing |
| 5 | Alaric kehrt von einem gefährlichen Auftrag zurück | Hinweis `warned:<fact>@<Zug der Abgabe>` | Hinweiszeile: had warned him; he came back |
| 6 | Der Schreiber erwähnt einen neuen Aushang (Forschung D N10) | – (Gildenwissen, nicht C) | – |

Routineabgaben bleiben verdichtet („two contracts turned in“); jede einzelne bleibt im `#npc`-Panel abrufbar.

### 7.3 Gerettete Händlerin und ein Rivale – Dankbarkeit, Anziehung, Rivalität

| # | Situation | Buchung | Wirkung |
|---|---|---|---|
| 1 | Alaric rettet Marta vor Wegelagerern (Eskorte, Forschung D N8) | Erinnerung (9) mit `regard {facet: gratitude}` | Anlassquelle; Dankbarkeit freiwillig, kein Belohnungssystem (ENT-83) |
| 2 | Später in ihrer Stadt: sie bietet Lagerplatz an | Erzählung; Angebot über bestehende Handels-/Dienstwege | optional, Spieler entscheidet |
| 3 | Alaric flirtet; Marta weicht freundlich aus | keine Notiz oder `regard {facet: coolness}` | kein Zuneigungsgewinn aus Flirt |
| 4 | Wochen später zeigt sie selbst Interesse („walks him to the gate, lingers“) | `regard {facet: attraction}` | Narrator kennt die Facette; keine Stufe, keine Pflichtszene |
| 5 | Rivale Kell schnappt Alaric einen Auftrag weg | Erinnerung mit `regard {holder: Kell, facet: rivalry}` | Anlassquelle bei Wiedersehen |
| 6 | Kell begegnet ihm Monate später mit neuem Rang | Entwicklungsanlass nur über WELT-22 (abgeleitet, keine neue Tatsache); Rang nur mit Engine (Forschung E) | „has been away for months; may have moved on“ |
| 7 | Kell droht offen | `attitude {kind: hostile, evidence}` | erst jetzt Kampfhaltung (mechanisch) |

### 7.4 Eine lange Kampagne (≈ 200 Züge) – was wächst, was bleibt klein

| Größe | Entwicklung | Begrenzung |
|---|---|---|
| Erinnerungen | wachsen mit Erzählung | Karte zeigt nur jüngste individuelle + Wendepunkte; Rest über Abruf |
| Kampferinnerungen | eine je Kampf | Karte zeigt nur Aggregat |
| Haltungsnotizen | ≤ 1 je Figur und Antwort, real selten | Karte ≤ 2, unterschiedliche Facetten |
| Absichten | wenige | Projektion blendet abgelaufene aus |
| Kartengröße | konstant gedeckelt | Felder-Reihenfolge §4.5 |
| Extractorprompt | nur Hinweiszeilen bei Bedarf | ≤ 60 Tokens |

---

## 8. Gemeinsame Schnittstelle mit Forschung B

**Grundlage:** der parallel veröffentlichte [Fachplan B](AVERETH_FACHPLAN_B_WELT_UND_PULSE.md), §2.2 (Felder), §2.4 (Hinweisplatz), §4.4 (Wiederbegegnung), §4.6 (2F) und §6 (Schnittstellen). C übernimmt dessen Namen und Ablage und ergänzt nur die C-Seite. So entsteht **ein** System für plausible Wiederbegegnungen, NPC-Initiative und optionale Anschlusshinweise.

### 8.1 Was C an B liefert

```js
// src/v4/hints.js (Lesemodul aus Fachplan B 2F) – C-Teil
cHints(state, { presentIds, place, minute, window, interlocutor = null })
  => [{ src: 'C', type: 'agreement'|'intent'|'person'|'regard'|'warned'|'agenda', key, id, line }]

// src/knowledge.js – C-Projektionen, von B gelesen
sharedHistory(state, id, { viewer })   // §4.2; Kurzform ersetzt in B-Personenkandidaten `sharedMoments`
plansAt(state, place, minute)          // §4.6; offene `plan`-Threads für Ort und Fenster: Präferenz, nie Anwesenheit
regardOf(state, holder)                // §4.3; nur Zeilentext, nie Rang
```

`hintSlot(state, content, { window, exposure, presentIds })` (B) ruft `bHints()` und `cHints()` auf und wählt höchstens einen Eintrag.

### 8.2 Zuständigkeiten

| Teil | Gehört zu | Ort |
|---|---|---|
| Hinweisplatz `hintSlot`, Reihenfolge, Wahl mit Wurfwert | B (2F) | `context.js`, `hints.js` |
| Buchung `auth.hint`, Projektion `s.hint_recent` | B (§2.2) | `turn.js` `serializableAuth`, `state.js` |
| Thread-, Weltbeleg- und Personenkandidaten im Fenster | B (`bHints`, §4.4) | `hints.js` |
| C-Kandidaten anwesender Figuren | C (§4.7) | `cHints` in `hints.js` |
| Absicht als Präferenz für B-Personenkandidaten | C liefert `plansAt`, B wertet aus | `knowledge.js` → `hints.js` |
| Personenzeile mit echter Seite und Teilnahme | C (`sharedHistory`); B nutzt sie statt `sharedMoments` | `knowledge.js` |
| Ankunftskarten (`arrivalPeople`) | NPC-Seite (E2); liest dieselben Projektionen `plansAt` und `sharedHistory` | `context.js` |
| Salienz | C; nur Kontextpriorität, kein Hinweisrang (Fachplan B §6) | `knowledge.js` |
| Diagnose | `pulse.rolled`/`pulse.outcome` (B, 1E) und `auth.hint` | gemeinsam |

### 8.3 Abgrenzung

1. Gefahr und Hindernis eines PULSE-Fensters werden nie durch einen sozialen Hinweis verdrängt (Fachplan B §2.4 Nr. 1).
2. C baut keinen eigenen Hinweisplatz, keine eigene Sperre, kein eigenes Modul, keinen Fensterwürfel und keine Wiederkehrquote.
3. B-Personenkandidaten bleiben B: Wohn- oder Arbeitsbezug, Ausschluss von Party und Wartenden, Gebiet. C ergänzt nur Absicht (Präferenz) und Geschichte (Zeile).
4. Eine Person, deren Absicht `concrete` für diesen Ort und dieses Fenster gilt, ist für B ein bevorzugter Kandidat; sie erscheint trotzdem nur, wenn die Erzählung sie zeigt.
5. Hinweise erhöhen keine Salienz, Salienz erzeugt keinen Hinweis.

### 8.4 Abhängigkeiten und Reihenfolge (abgestimmt mit Fachplan B §8 und §11)

- C-0 (Geschichte, Salienz) kommt vor B2 (Fachplan B G-4: „nach K-3 und C Stufe 0“); B nutzt bis dahin `sharedMoments`.
- B2 (Paket 2) baut den Hinweisplatz zuerst mit B-Quellen; C-2 schließt `cHints` und `plansAt` an, sobald C5/C4 vorhanden sind. Fallen B2 und C-2 zeitlich zusammen, werden sie gemeinsam abgenommen.
- B3a (Gerüchte) und B3b (Entwicklungsstände) speisen später weitere B-Quellen in denselben Platz.
- Fachplan D (§11.1) nutzt dieselben Wege: Gerettete kehren über Absichten und einen Hinweis wieder, Dankbarkeit als Notiz (C2), ohne Quest- oder Belohnungsanspruch.

---

## 9. Gestaffelter Implementierungsplan

Jede Stufe ist ein eigener Build mit Rot/Grün auf dem Ausgangsstand, voller Node-Suite, gezielten Host-Smokes, neuer Mock-Kampagne mit Speichern, Neuladen, Fortsetzung und Revision im selben Build sowie unabhängigem Diffreview. Keine Save-Migration (Kanon §0). Replay-Fingerprints ändern sich in Narrator- und Extractorprompts; jede Änderung wird einzeln begründet.

### 9.1 C-0 – Karten- und Kontextkorrekturen (klein, ohne neue soziale Mechanik)

**Voraussetzung:** .277 nach GPT-Diffreview und Nutzerfreigabe, möglichst mit User22-Befund (K1.2 Namen, K4 R2-07 `momentsWith`). Danach, nicht parallel.

| Schritt | Datei / Funktion | Änderung |
|---|---|---|
| 0.1 | `src/context.js` `npcCard`, `compactNpcCard`, `attitudeLabel` | leere Haltung entfällt; Kampfhaltung nur bei ≥ 20 / ≤ −20 als „ENGINE STANCE“; Feldreihenfolge §4.5; „knows“ ohne Kreatur-Todesstatus außer Fokuswörter |
| 0.2 | `src/engine.js` `fightMemory` | strukturiertes `fight`-Feld (allies, foes, bosses, fates, pc_dead) |
| 0.3 | `src/party.js` `reduceParty` | abgeleitete `spans` je Mitglied (Fold) |
| 0.4 | `src/knowledge.js` neu `sharedHistory`; `momentsWith` (.277) unverändert weiterverwendet | Projektion §4.2 mit Perspektivregeln; Kurz- und Langform |
| 0.5 | `src/context.js` `buildContext` | Begleiterblock ersetzt Kopfeintrag und Roster der Partymitglieder; Kompaktkarte erhält `shared with Alaric` und `last personal` |
| 0.6 | `src/knowledge.js` neu `salience`; `src/context.js` `interlocutorScores`, `arrivalPeople`, `npcContinuity` | Gleichstand nach Salienz und persönlichem Moment; KNOWN PEOPLE auch Stufe ≥ 3 mit Ortsbindung; eigener Sozialanteil §5.1 |
| 0.7 | `src/v4/world.js` Fall `fact`, `content/deltas.json` `fact` | Rollenschutz `occupation` → `experience`/`doing` |
| 0.8 | `src/threads.js` `threadEvents` | Erhalt von `recall_at`, Zeit und Bedingungen für `request` (und später `plan`); Aktualisierung als `report` |
| 0.9 | `src/commands.js` `npc`, `src/ui/model/people.js` | `#npc`/Personenkarte zeigen die Kurzgeschichte aus Alarics Sicht zusätzlich zu `momentsWith` |
| 0.10 | `src/context.js` `buildContext().diagnostics` | vorhandene E0-Diagnose (im Host mit dem Narrationsstart gespeichert) um gelieferte Sozialfelder je NPC (Geschichte, Notiz, Absicht, Anlass) und entfallenen Sozialanteil ergänzen |

**Nicht in C-0:** Haltungsnotizen, `attitude`-Pflichtfelder, Absichten, Anlass, Einladungsänderung.

### 9.2 C-1 – Soziale Entwicklungsschicht

| Schritt | Datei / Funktion | Änderung |
|---|---|---|
| 1.1 | `content/deltas.json` `attitude`; `src/v4/world.js` Fall `attitude`; `src/delta.js` | Pflichtfelder `kind` und `evidence`; Ablehnung `attitude_social`; vorgeschlagene Umrechnung erst nach GPT-C-02-Schutzprüfung aller Gewaltverbraucher |
| 1.2 | `content/deltas.json` `memory`; `src/v4/world.js` Fall `memory`; `src/delta.js` `report.memory` | optionales `regard`; Regeln §4.3; Speicherung im `memory.recorded` |
| 1.3 | `src/knowledge.js` neu `regardOf` | Projektion, Ambivalenz, „earlier“ |
| 1.4 | `src/v4/catalog.js` Extractorkatalog | Zeile „PEOPLE WITH HISTORY“ (nur bei Bedarf) |
| 1.5 | `src/state.js` (Fold) neu `social.since`; `src/knowledge.js` `sharedBefore`; `src/v4/world.js` `anchorRefusal` | soziale Spanne; Gewohnheitsbeleg für Begleiter |
| 1.6 | Narratorvertrag v4 (NPC CONTINUITY) | ein Satz: „regard lines are that person's own view, not a score; play them, never announce them“ |

**Voraussetzung:** technisch abgenommenes C-0. Natürliche Bewährung sinnvoll; persönlicher Testzeitpunkt im Integrationsplan festlegen, nicht automatisch ein eigener Test je Teilstufe.

### 9.3 C-2 – Absichten, Treffpunkte und C-Hinweise (mit B2, Fachplan B Paket 2)

| Schritt | Datei / Funktion | Änderung |
|---|---|---|
| 2.1 | `content/deltas.json` `thread` (Art `plan`, Felder `window`, `mode`, `quote`); `src/v4/world.js` Fall `thread`; `src/threads.js` | Absichten §4.6 |
| 2.2 | `src/knowledge.js` neu `plansAt` | offene Absichten für Ort und Fenster (Präferenz für B, Ankunftskarte) |
| 2.3 | `src/v4/hints.js` (Modul aus Fachplan B 2F) | `cHints` (§4.7, §8.1) |
| 2.4 | `src/context.js` `arrivalPeople`, KNOWN PEOPLE | Ankunftskarte mit Absicht |
| 2.5 | Anschluss an `hintSlot`, `auth.hint`, `s.hint_recent` (Fachplan B 2F) | keine eigene Buchung, kein eigenes Modul; käme C-2 vor B2, wird 2F aus Fachplan B unverändert vorgezogen (zunächst nur mit C-Quellen), nicht nachgebaut |

**Voraussetzung:** C-1; gemeinsame Abnahme mit B2, wenn beide zeitlich zusammenfallen (Fachplan B §11 Schritt 3).

### 9.4 C-3 – Begleitererweiterungen

| Schritt | Datei / Funktion | Änderung |
|---|---|---|
| 3.1 | `src/v4/party_actions.js` `partyControl` (Einladung) | Felder `history`, `regard`, `anchors`, `concern`, `last_invitation` |
| 3.2 | `src/party.js` Situationsschlüssel | Geschichtsstand; Wiederholungssperre |
| 3.3 | Extractorhinweis `agenda`, Kartenzeile „own concern“ | §4.8 |
| 3.4 | optional nach eigener Entscheidung | Notizen zwischen Begleitern; erzählte Vorwarnung vor einem Bruch |

**Voraussetzung:** C-1; quantitative Entwicklung bleibt Forschung E (ENT-108).

### 9.5 C-4 – später und nur bei Bedarf

Gezielte Korrektur (§4.10, eigene Nutzerentscheidung zur Abgrenzung), `#npc pin` (C7-A: nach Bedarfsbeleg), modellgestütztes Bogen-Gedächtnis (NPC-10: nur nach Messung, dass Projektion nicht reicht). Autonome Agenten, Tagesroutinen und Uhren bleiben ausgeschlossen.

### 9.6 Reihenfolge im Überblick

```
.277 GPT-Diffreview + Freigabe ─► User22 ─► C-0 ─► C-1 ─► C-2 mit B2 ─► C-3 ─► (C-4 bei Bedarf)
                                             └─► B1 (Fachplan B Paket 1, unabhängig von C)
```

---

## 10. Schutzfälle

1. Gegner aus `fightMemory.who` werden nie als Mitstreiter gezählt.
2. Ein gefallener Verbündeter verhindert „all lived“ und bleibt auch ohne XP-Anteil in der gemeinsamen Geschichte; Flucht und Tod getrennt.
3. Boss nur aus Kampfprofil, nie aus Namen.
4. Zahlungswissen nur eigenes oder selbst bezeugtes.
5. Abwesende erhalten kein Abgabe-, Zahlungs- oder Geheimwissen.
6. Namen nur soweit erworben (.277), auch in Geschichte und Notizen.
7. Sympathie, Kränkung, Groll ohne Gewalt-/Bündnisbeleg bewegen die Kampfhaltung nicht, weder über `attitude` noch über Notizen.
8. Spielerbehauptungen („she likes me“) erzeugen keine Notiz.
9. Stimmung ist keine Notiz und kein Anker.
10. Raumwechsel ist keine neue soziale Begegnung (kein Anker, kein neuer Anlass).
11. Ein Anlass wird ohne relevante neue Belegversion auch nach acht anderen Hinweisen nicht wiederholt; ein ignorierter Anlass ist keine Handlung. Natürliche NPC-Reaktionen bleiben frei.
12. Absicht ist keine Anwesenheit, keine Bewegung, kein Auftrag; Ablauf erzeugt keine Weltfolge.
13. Thread-Update überschreibt Ort, Zeit und Bedingungen nur bei Widerruf mit Beleg.
14. Erneute Einladung nur nach tatsächlich neuer Entwicklung; keine erzwungene Zustimmung oder Ablehnung.
15. Kein sozialer Abschnitt verdrängt Pflichtangaben; im Dungeon entfällt der Sozialanteil zuerst.
16. Korrektur ändert keine mechanische Verpflichtung und keine Haltungsnotiz (C-4).
17. Geheimnisse, interne Deutungen, Haltungsnotizen und Kampfhaltungszahlen erscheinen nicht im Spieler-HUD. Belegte wahrgenommene Eigenschaften, ausgesprochene Anliegen und Treffpunkte dürfen als Spielerwissen sichtbar sein.

---

## 11. Abnahmematrix

Rot auf dem Ausgangsstand (abgenommenes .277), Grün auf dem Kandidaten. Echte Präfixe aus User21 (vollständiger Verlauf als .277-Fixture), User18 (.266) und NPC-Pilot 01, ergänzt um synthetische Gegenfälle.

| ID | Stufe | Fall | Erwartung |
|---|---|---|---|
| K-01 | C-0 | User21 Zug 17, vier Begleiter | jede Person hat Kompaktkarte oder Begleiterzeile; keine Zeile „no established attitude“ |
| K-02 | C-0 | drei gemeinsame Kämpfe, eine erzählte Erinnerung | `last personal` ist die erzählte Erinnerung; Kämpfe nur als Aggregat |
| K-03 | C-0 | „knows“ nach Dungeonkampf | keine Kreatur-Todeszeilen ohne Fokuswort |
| K-04 | C-0 | `occupation: has been caught under a mineral slime before` | Rolle bleibt „adventurer“; Erfahrung als eigener Fakt |
| K-05 | C-0 | User18 Request-Thread „Two Stools by evening“ mit späterem Hörensagen-Update | Ort und Abendfenster bleiben |
| K-06 | C-0 | Gleichstand zweier Begleiter | Auswahl nach Salienz/persönlichem Moment, nicht ID |
| K-07 | C-0 | Schreiber nach zwei Abgaben (User21 M78) | Geschichte nennt beide Abgaben; Doran/Sera nur die bezeugte erste |
| K-08 | C-0 | echter Berufswechsel erzählt („now works the ferry“) | `occupation` wird ersetzt; alte Rolle bleibt Historie |
| G-01 | C-0 | Kampf mit zwei Gegnern | Gegner nie in `fight.allies` |
| G-02 | C-0 | ein Verbündeter fällt | kein „all lived“; „X fell“ |
| G-03 | C-0 | Gegner heißt „the Boss Rat“, Profil `normal` | kein Boss |
| G-04 | C-0 | Begleiter abwesend bei Abrechnung | weiß nur eigene Zahlung |
| G-05 | C-0 | Person kennt nur Teilnamen (.277) | Geschichte nutzt nur diesen |
| G-06 | C-0 | Rettung im Kampf als Erinnerung ≥ 8 | einzeln erhalten, nicht verdichtet |
| G-07 | C-0 | Swipe der Antwort mit Kampf | Kampf und Geschichte verschwinden |
| G-08 | C-0 | `#npc` | Kurzgeschichte aus Alarics Sicht, keine Notiz, kein Anker |
| G-09 | C-0 | ehemalige Begleiterin nach Auflösung | „travelled in his party“ mit Spanne |
| M-01 | C-1 | „Thanks, friend“ ohne Bündnis | keine Kampfhaltung; ggf. Notiz `gratitude` |
| M-02 | C-1 | Drohung/Racheankündigung ohne unmittelbaren Angriff, daneben tatsächlicher mechanisch gültiger Gewaltfall | bloße Drohung erzeugt keine neue Gewaltfreigabe; legitimer Gewaltfall unverändert möglich (GPT-C-02) |
| M-03 | C-1 | zehn warme Notizen außerhalb der Party | `sideOf` bleibt `neutral` |
| M-04 | C-1 | Streit ohne Drohung | keine Kampfhaltung |
| M-05 | C-1 | alter Pfad: `attitude` mit numerischem `delta`, ohne `kind` | abgelehnt (`attitude_social`); Wert, `sideOf`, `opensViolence` unverändert |
| H-01 | C-1 | Brenna: „You kept your head down there …“ | eine Notiz `respect` mit Beleg |
| H-02 | C-1 | Spieler: „she clearly likes me“ | keine Notiz (`regard_player`) |
| H-03 | C-1 | „right now she is furious“ | keine Notiz (`regard_mood`) |
| H-04 | C-1 | `respect` und später `resentment` | beide sichtbar, keine Summe |
| H-05 | C-1 | zwei Notizen derselben Figur in einer Antwort | nur eine |
| H-06 | C-1 | Flirt ohne Reaktion der Figur | keine `attraction` |
| H-07 | C-1 | Revision der Antwort mit Notiz | Notiz verschwindet |
| A-01 | C-1 | Begleiter wechselt nur den Raum | keine neue soziale Spanne, kein Anker |
| A-02 | C-1 | Begleiter zeigt in späterer belegter Entwicklung dieselbe Gewohnheit | Anker zulässig (D3/D13 gewahrt); Zeitablauf allein kein Beleg |
| A-03 | C-1 | Erstbegegnung | kein Anker |
| A-04 | C-1 | Person nach tatsächlicher sozialer Trennung wieder da; Gegenfall bloßer Raumwechsel/Timer | echte Wiederbegegnung zählt, kein automatischer Persönlichkeitsbeleg |
| A-05 | C-1 | zweite Änderung desselben Ankers in derselben Spanne | abgelehnt (D13) |
| P-01 | C-2 | „we'll be at the Two Stools by evening“ | `plan` mit Ort und Fenster; keine Anwesenheit |
| P-02 | C-2 | „we might come by sometime“ ohne Ort | kein `plan` |
| P-03 | C-2 | Fenster abgelaufen | keine Folge, Historie bleibt |
| P-04 | C-2 | Absage erzählt | `resolved: cancelled` |
| P-05 | C-2 | Ankunft am Ort im Fenster | Ankunftskarte nennt Absicht, NOT YET SHOWN |
| P-06 | C-2 | Änderung erzählt („not tonight – tomorrow at the mill“), Planende abwesend | `resolved: changed` plus neue Absicht über Übermittler; keine Anwesenheit, keine Bewegung |
| I-01 | C-2 | zwei Kandidaten in einem Zug | genau ein Anlass |
| I-02 | C-2 | gleicher Schlüssel im Folgezug | kein erneuter Anlass |
| I-03 | C-2 | offenes PULSE-Fenster mit A2 und C-Anlass | B-Kandidat zuerst |
| I-04 | C-2 | laufendes Gespräch mit X, Anlass von Y | nicht gezeigt |
| I-05 | C-2 | Warnfakt ohne gebuchten Bezug | kein `warned`-Anlass |
| I-06 | C-2 | Spieler ignoriert Anlass | keine Buchung, keine Entscheidung für Alaric |
| I-07 | C-2 | Raumwechsel mit Begleiter nach gezeigtem `person`-Hinweis | kein neuer Schlüssel, kein erneuter Anlass |
| B-01 | C-3 | Einladung nach unfairer früherer Teilung | Prompt enthält Geschichte; beide Antworten möglich |
| B-02 | C-3 | identische erneute Einladung | gesperrt |
| B-03 | C-3 | erneute Einladung nach relevant geänderten Bedingungen, Gegenfall unbedeutender weiterer Kampf | relevante Änderung zulässig; unveränderte Einladung weiter gesperrt |
| B-04 | C-3 | Anliegen „wants a healer for the bite“ | `agenda`; kein Auftrag, keine Belohnung |
| S-01 | C-1 | Dank-Notiz bei offener Schuld (`party.claim` offen) | Schuld bleibt offen; keine Notiz ändert Forderung, Absprache oder Thread |
| S-02 | alle | `#npc`, Personenkarte, HUD | keine verborgene Notiz, interne Deutung, geheime Agenda, Kampfhaltungszahl oder Anlass sichtbar; belegte ausgesprochene Wünsche und Treffpunkte dürfen erscheinen |
| S-03 | C-1 | zwei Figuren mit Notizen anwesend | jede Karte trägt nur die Notizen ihres Holders |
| R-01 | alle | neue Kampagne, Speichern, Neuladen, Swipe, Regenerate | identische Projektionen |
| T-01 | alle | vollständiger Narratorprompt in Kampf und persönlichem Gespräch gemessen | C-0 +40 als Orientierung, situationsabhängiger Sozialanteil, begründete Relevanz; keine Verdrängung mechanischer Pflichtangaben |
| T-02 | alle | Extractorprompt gemessen | ≤ +80 Tokens |
| T-03 | alle | Modellaufrufe | 0 zusätzliche |
| T-04 | alle | Diagnose | entfallene Abschnitte und gelieferte NPC-Felder je Zug gespeichert |
| X-01 | C-2 | C-Quellen im Hinweisplatz aus Fachplan B | nur `cHints` neu; `hintSlot`, `auth.hint`, `s.hint_recent` aus B; keine zweite Personenrangfolge, keine zweite Sperre |
| X-02 | C-2 | B-Personenkandidat mit `concrete`-Absicht für Ort und Fenster | bevorzugt, aber NOT YET SHOWN; keine Anwesenheit |
| X-03 | C-0 | B-Personenzeile nach C-0 | nutzt `sharedHistory` (echte Seite) statt `sharedMoments`; Gegner nie als Mitstreiter |
| N-01 | nach C-0/C-1, Zeitpunkt im Integrationsplan | natürlicher persönlicher Test | Feedback zu Begleitern, Wiedersehen, Unterscheidbarkeit; gezählte Notizen, Anker und Anlässe |

---

## 12. Kosten, Risiken und Gegenmittel

| Risiko | Stufe | Gegenmittel |
|---|---|---|
| Extractor meldet zu viele oder gefällige Notizen (Sykophanz) | C-1 | Belegpflicht, eine Notiz je Figur und Antwort, Spielerzuschreibung abgelehnt, Messung der Notizen je Wiederkehr (N-01) |
| Extractor meldet weiter kaum Notizen | C-1 | Katalogzeile nur bei Geschichte; Erfolg wird an natürlichen Daten gemessen, kein Zwang |
| Kampfhaltung wird nie mehr gebucht, obwohl nötig | C-1 | Ablehnungstext nennt `kind`; Gegenfall M-02 |
| Budget im Dungeon | C-0 | Ersetzen statt Hinzufügen; Sozialanteil entfällt zuerst; Forschung F für `dungeon`/`quests` |
| Narrator liest Anlass als Pflicht | C-2 | „optional; ignoring it is fine“; ein Anlass je Zug; Sperre |
| Doppelte Systeme mit B | C-2 | Hinweisplatz nur aus Fachplan B 2F; C liefert `cHints`; X-01 |
| Wortlisten als Wahrheit (Zeitfenster, Warnung) | C-2 | strukturierte Felder vom Extractor (`window`), gebuchter Bezug für `warned` |
| Persönlichkeit friert zu früh ein | C-1 | D3/D13, soziale Spanne, Gewohnheitsbeleg |
| Replay-Fingerprints | alle | erwartete Promptänderungen einzeln begründen; Mechanik-Fingerprints unverändert außer `fight`-Feld und `plan` |
| Zusammenarbeit mit .277 | C-0 | erst nach Abnahme; gleiche Dateien |

Modellaufrufe: keine zusätzlichen. Speicher: keine neue Bank; zusätzliche Felder in `memory.recorded` (`fight`, `regard`), `thread.set` (`plan`-Felder), `outcome.recorded` (`auth.hint`, aus Fachplan B); abgeleitete Fold-Indizes `party.members[].spans`, `social.since` (C) und `s.hint_recent` (B).

---

## 13. Bestätigte Detailentscheidungen und GPT-Präzisierungen

**Nutzerentscheidung 30.11.2026:** C-F1-C, C-F2-B, C-F3-B, C-F4-A, C-F5-C, C-F6-B und C-F7-B sowie GPT-C-01–06 bestätigt. C1–C12 gelten weiter. Keine Produktimplementierung beauftragt. Variantenbuchstaben beziehen sich auf den GPT-Gegenreview.

### C-F1-C – Soziale Begegnung und belegte Persönlichkeitsentwicklung

Tatsächliche soziale Trennung oder belegte neue Entwicklung bei langfristiger Zusammenarbeit. 120 Spielminuten, Rast/Nacht und sechs Stunden sind anfängliche technische Orientierungen, keine universellen Spielregeln und kein alleiniger Ankerbeleg. Keine künstliche Trennung; D3/D13 und Gewohnheitsbeleg bleiben. [ENT-136](../ideenregister/REGISTER.md#ent-136).

### C-F2-B – Situationsabhängiges soziales Kontextbudget

Sozialanteil nach Relevanz, Situation und Gesamtprompt; 180 Tokens/13 % als Mess- und Planungsorientierung, nicht als feste Spielregel. Mechanisch notwendiger Kontext hat Vorrang, persönliche Gespräche können mehr relevante Geschichte erhalten. Keine zusätzlichen Modellaufrufe; tatsächliche Gesamtprompts messen. [ENT-137](../ideenregister/REGISTER.md#ent-137).

### C-F3-B – Gemeinsame Kampferlebnisse und belegte kritische Zustände

Tatsächliche Teilnahme und Kampfseite statt XP-Anspruch für gemeinsame Geschichte; mitkämpfende Gefallene und Geflohene bleiben erfasst, bloße Zeugen sind keine Mitstreiter. Kritische Zwischenzustände und Rettungen nur aus tatsächlich gebuchten Belegen. Kein neuer Downed-Zustand, keine Wiederbelebung. XP-Regeln bleiben unverändert. [ENT-138](../ideenregister/REGISTER.md#ent-138).

### C-F4-A – Absichten im bestehenden Thread-Katalog

Ausgesprochene Absichten zunächst im vorhandenen THREADS-Katalog. Eigene Kurzliste nur bei später belegtem Bedarf durch Modellverarbeitung oder Messung; keine zweite Datenbank, keine automatische Anwesenheit oder Bewegung. [ENT-139](../ideenregister/REGISTER.md#ent-139).

### C-F5-C – Abwesende Begleiter bei Relevanz kompakt erinnern

Anwesende Begleiter mit nötigem mechanischem Kontext; wartende oder abwesende bei Relevanz kompakt mit letztem bekanntem Standort und NOT PRESENT, keine vollständige Karte pro Zug, keine automatische Teilnahme oder fremdes Wissen. [ENT-140](../ideenregister/REGISTER.md#ent-140).

### C-F6-B – Gezielte Erinnerungskorrektur erst bei natürlichem Bedarf

Vorhandene Revisionen zunächst nutzen; C-4 erst nach belegtem Bedarf aus längeren natürlichen Kampagnen und gesonderter Nutzerentscheidung über falsche Buchung gegenüber Uneinigkeit. Keine freie Unterdrückung wahrer negativer Erinnerungen, gültiger Absprachen, Schulden, fremder Gedanken oder mechanischer Folgen. [ENT-141](../ideenregister/REGISTER.md#ent-141).

### C-F7-B – Gemeinsame B/C-Hinweissperre nach Belegversion

Eine gemeinsame aus vorhandenen Events abgeleitete Projektion; unveränderter Anlass bleibt auch nach mehr als acht anderen Hinweisen gesperrt. Nur relevante neue Belegversion ermöglicht erneute Engine-Anregung. Keine zweite Datenbank oder Einschränkung gewöhnlicher NPC-Autonomie. Entspricht bereits bestätigtem GPT-B-04. [ENT-142](../ideenregister/REGISTER.md#ent-142).

### GPT-Präzisierungen

- **GPT-C-01:** Gemeinsame Kampfgeschichte aus tatsächlicher Teilnahme und Seite, nicht XP-Berechtigung; Gefallene/Geflohene erhalten, reine Zeugen unterscheiden. Siehe C-F3-B.

- **GPT-C-02:** Qualitative soziale Haltung verändert keine Kampfmechanik. Dauerfeindschaft, Drohung, unmittelbare Angriffsabsicht und begonnener Kampf unterscheiden; keine automatische Gewaltfreigabe durch bloße Drohung oder mechanische Schwellenwertänderung. Vorgeschlagene ±40-Werte und alle Verbraucher von opensViolence, sideOf und Envelope erst am Produktpfad gezielt absichern; bestehende legitime Gewalt- und Bündnisfälle erhalten. [ENT-143](../ideenregister/REGISTER.md#ent-143).

- **GPT-C-03:** Beruf/mehrteilige dauerhafte Rolle schützen, situative Tätigkeit und vergangene Erfahrung getrennt speichern. Keine starre Vier-Wörter-Grenze als alleinige Entscheidungsgrundlage. Belegter Berufswechsel bleibt möglich. [ENT-144](../ideenregister/REGISTER.md#ent-144).

- **GPT-C-04:** Ambivalenz erhalten, Notizen chronologisch und nach belegter aktueller Bedeutung darstellen. Explizit überwundene oder durch spätere Ereignisse veränderte Haltung als Historie, nicht als zwingend aktuelle Sicht. Keine automatische Abwertung allein durch Zeitablauf. [ENT-145](../ideenregister/REGISTER.md#ent-145).

- **GPT-C-05:** Neue Entscheidung nur bei tatsächlich relevanter Änderung der Bedingungen, des gemeinsamen Ziels, einem belegten Meinungswechsel oder wesentlich veränderter persönlicher Situation. Beliebige neue Kämpfe, Notizen oder Zähleränderungen entsperren identische abgelehnte Einladungen nicht. Keine automatische Zustimmung oder zusätzlicher Modellaufruf. [ENT-146](../ideenregister/REGISTER.md#ent-146).

- **GPT-C-06:** Verborgene Deutungen, Gedanken, Notizen und geheime Absichten bleiben geschützt. Tatsächlich wahrgenommene Eigenschaften, ausgesprochene Wünsche, Treffpunkte und persönliche Momente dürfen als belegtes Spielerwissen angezeigt werden, später auch in NPC-Verzeichnis oder Journal. Keine Einsicht in fremde Gedanken oder Beziehungspunkte. [ENT-147](../ideenregister/REGISTER.md#ent-147).

**Zusätzliche Abnahmefälle:** Gefallener/geflohener Mitstreiter ohne XP; bloßer Zeuge; belegte kritische Rettung ohne neue Kampfmechanik; Drohung versus gültiger Angriff; längere Berufsbezeichnung; überwundene Haltung als Historie; persönlich relevanter Kontext ohne Verdrängung von Kampfpflichtdaten; wartender Begleiter mit letztem Standort; unveränderter Anlass nach mehr als acht anderen Hinweisen; tatsächlich relevanter versus beliebiger neuer Einladungsbeleg; wahrgenommene persönliche Information versus geheime Deutung.

Konkrete Schwellen, Längen und technische Ausgestaltung im späteren Auftrag messen. Absichten zunächst im bestehenden THREADS-Katalog (C-F4-A); C-4 erst nach Bedarfsbeleg und gesonderter Entscheidung. Übergreifende Buildfolge bleibt Integrationsplanung.

---

## 14. Registerbezug

Die bestätigten Detailentscheidungen und GPT-Präzisierungen sind über §13 im Register verankert; Umsetzungsstatus bleibt unverändert. Der Plan konkretisiert: NPC-13 (C-0), NPC-14 (C-0), NPC-15 (C-1), NPC-16 (C-2), PARTY-06 (C-3), NPC-04 (Salienz, C-0/C-1), NPC-06 (C-2), NPC-08 (C-4), NPC-10 (bleibt zurückgestellt), NPC-12 (C-1), WELT-06/WELT-12/WELT-22/WELT-05 (Schnittstelle §8), ENT-87–ENT-98 (C1–C12), ENT-108 (Begleiterzahlen bei E). Bei einer späteren Umsetzung werden Status und Belege dort gepflegt.

---

## Anhang: Belege

- [Prototyp und Ausgabe](AVERETH_FACHPLAN_C_NPC_UND_BEZIEHUNGEN/README.md): perspektivgebundene Geschichte, Kartenvergleich, Begleiterblock, Budgetdiagnose an User21 Zügen 15, 17, 19, 32 mit .277-Code.
- [Forschung C, Experimente 01–07](AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN/README.md).
- [.277 R2-07-Gegenreview](../testrun_10b/user-20261130-143042-276/fortsetzung_2/CODEX_GEGENREVIEW.md) (`momentsWith`).
- Code: `d2a4ba58` und .277-Stand `27bd6846` (nur gelesen).

---

<a name="wirtschaft-gegenstaende-progression-gegenreview-schnittstelle"></a>

## Ergänzung 01.12.2026 – bestätigter Wirtschafts-, Gegenstands- und Progressionsgegenreview

[Maßgeblicher Gegenreview und Nutzerentscheidungen](AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression) · [ENT-354](../ideenregister/REGISTER.md#ent-354)–[ENT-368](../ideenregister/REGISTER.md#ent-368). Die folgenden Schutzfälle und Paketzuordnungen sind bestätigte Planungspräzisierungen, keine zusätzliche Produktfreigabe. Die laufende .280-Arbeit zunächst am tatsächlichen Stand abgleichen; keine parallelen Produktwrites, keine Wiederholung bereits behobener Fälle. Vorherige Dungeon-/Quest-Präzisierungen ENT-344–353 gelten unverändert.

**Schnittstelle bestehender Partyautorität / E7 (WP2-A, I2/I4/I6):** Begleiterhandel ist eine kurzfristige Bestandskorrektur, keine Freigabe für autonome Shopping-Ausflüge, zusätzliche Ausrüstung oder selbständige Ausgabe von Alarics Geld. Ein tatsächlich freiwillig vereinbarter Handel prüft beide persönlichen Börsen, konkreten Besitz, Bestand, anwesende Gegenpartei, Preis und Einwilligung, bucht beide Seiten ohne Münzverlust oder -vermehrung. Kein freies Geschenk aus fremder Börse, keine neue Zustimmung durch reine Prosa, keine Veränderung bereits erworbener Partyansprüche (ENT-305/315). Eigene Anliegen/Absichten der Begleiter (C-3) sind keine automatische Handels- oder Lernvollmacht. Das konkrete Ausrüstungsprofil muss bei Besitzwechsel erhalten bleiben (E1/G §5); gewachsene NPC-Signaturen I4 erst im beauftragten E7-Wachstum behandeln. I6 nur Skillname statt Rohkennung im passenden UI-Paket; keine neue Mechanik. F5-Pflichtreferenzen umfassen bei relevantem Handel tatsächliche Gegenpartei/Positionen/Bestand, Perspektivgrenzen bleiben. C-1 bis C-3 werden durch diese Bestandskorrektur nicht zusätzlich beauftragt.

**Abnahme:** beide Handelsrichtungen, zu wenig Geld oder Besitz, abgelehnte/fehlende Zustimmung, keine Ware allein aus Erzählbehauptung, keine Veränderung fremder Ansprüche, Reload/Revision. E/Handelspaket nutzt gemeinsame bestehende Handler statt zweiter Partywirtschaft.
