# Avereth – Fachplan B: Lebendige Welt und PULSE

**30.11.2026 · technischer Fachplan (Claude), keine Produktimplementierung, keine Kanon- oder Registeränderung, keine Änderung am laufenden .277-Auftrag.**

| Angabe | Stand |
|---|---|
| Stabile Planungsbasis | `.276` · [`d2a4ba58`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d2a4ba580d5c4f5113994746bf5f48b801e61443) |
| .277, separat berücksichtigt | auf `experiment/211-openrouter-helper-single-runner` · Branch-Kopf [`27bd6846`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/27bd6846c8f2d901b9a35c1a7540af19e992fba7), Produkt `cd5a9536`; K1–K4 während dieser Planung [technisch abgenommen](AVERETH_277_USER21_KORREKTUREN_ABNAHME_UND_INSTALLATION.md), GPT-Diffreview steht aus |
| Fachliche Grundlage | [Forschung B](AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE.md) · [bestätigte Nutzerentscheidungen U1–U12 mit GPT-Präzisierungen](AVERETH_276_FORSCHUNG_B_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md) · Register [ENT-57–ENT-68](../ideenregister/REGISTER.md#ent-57) |
| Schnittstellen | [Forschung C, C1–C12](AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md) · [Forschung D, N1–N14](AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md) · [Fachplan D](AVERETH_FACHPLAN_D_ABENTEUER_UND_QUESTARCHITEKTUR.md) (§8.1, §11) |
| Belege dieses Plans | [Machbarkeitsproben](AVERETH_FACHPLAN_B_WELT_UND_PULSE/README.md) auf dem .276-Code (offline, ohne Modell) |

**Status der Aussagen:**
- **[C]** im Code gelesen
- **[P]** mit einer Offline-Probe auf .276 gezeigt
- **[E]** Entwurf dieses Plans (Vorschlag, noch nicht umgesetzt)

Alle Zielregeln sind durch U1–U12 entschieden; dieser Plan öffnet keine davon erneut. Er legt fest, **wie** sie technisch umgesetzt werden können, und nennt die wenigen Detailfragen, die erst bei der technischen Planung sichtbar wurden (§12).

---

## 0. Kurzfassung

**Drei Pakete**, wie in der Entscheidungsvorlage empfohlen:

| Paket | Inhalt | Art | Voraussetzung |
|---|---|---|---|
| **1 – Spielfluss** | 1A Reisehalt nur bei Gefahr/Hindernis mit korrekter Buchung von Unterwegs-Ereignissen (U1) · 1B kombinierte Dungeonreisen hin und zurück (U2) · 1C offene Stadtorte (U7) · 1D Wache und geschütztes Lager (U6) · 1E Diagnosefelder | 1C, 1E und der Wetterschutz aus 1D sind kleine eigenständige Korrekturen; 1A/1B sind ein zusammenhängender mittlerer Umbau der Reisechronologie | abgenommene .277 |
| **2 – Lebendigere Ereignisse** | Weltbeleg, Spielarten und Ortsmotive, Motivgedächtnis, Anschlusshinweis, plausible Wiederbegegnung, Gesprächsschutz, gemeinsamer Hinweisplatz mit C (U4, U5, U12) | größerer Baustein, reine Kontext- und Auswahllogik | Paket 1 (1E) |
| **3 – Organische Weltentwicklung** | 3A lokale Gerüchte · 3B abgeleitete Entwicklungsstände · 3C Siedlungskalender (U9, U8) | größere spätere Bausteine | 3A nach Paket 2; 3B nach natürlichem Bedarf; 3C mit Forschung G |

**Zentrale Architekturentscheidungen** (Begründung in §9):
1. **Halt und Fenster werden getrennt.** `pulse.rolled` erhält `halt: true|false`. Nur ein Halt bucht den .181-Reisestopp und sperrt spätere Schritte; ein offenes harmloses Fenster ist ein **Unterwegs-Ereignis**.
2. **Unterwegs-Ereignisse werden an einem Durchgangspunkt gebucht.** Die Reise geht danach zum Ziel weiter. Die Probe zeigt: Heute landen solche Begegnungen am Startort oder werden verworfen. Der Mechanismus „Zwischenankunft, dann Ziel“ funktioniert bereits.
3. **Das Reisefenster wird am Übergang in den Überlandteil entschieden.** Auf dem Hinweg geschieht das vor Tor, Gebühr, Dungeonreservierung und Fallen, und zwar im Handler wie bei der Rast (Paket C). Auf dem Rückweg geschieht es nach den Fallen des bekannten Dungeonwegs. Ein späteres Zurücknehmen der bereits gebuchten Reservierung wäre das verworfene Muster ENT-44.
4. **Stadtorte werden über Merkmale klassifiziert, nicht über eine neue Ortsart.** Die Reihenfolge ist: Ortsart → Tags → gewährtes Quartier → optionales Extraktionsmerkmal → begrenzte Namenswörter als letzte Stufe, wobei Gebäudewörter Vorrang haben.
5. **Die Wache wirkt auf Wahrnehmung und Vorbereitung**, mit vorhandener Erkennungsprüfung gegen Verborgenheit; Häufigkeit und Arten bleiben unverändert. **Ein geschütztes Lager** macht Wetter zu einem nicht unterbrechenden Ereignis, statt die Art zu sperren; so steigt der Gefahrenanteil nicht.
6. **Ein gemeinsamer Hinweisplatz** für B (Weltbeleg, Anschluss, Wiederbegegnung) und C (Initiative). Er hat höchstens eine Zeile je Zug und eine stabile Anlassidentität als Wiederholungssperre. Gezeigte Hinweise werden als Projektion aus `outcome.recorded` gefaltet; es gibt keine neue Zustandsbank.
7. **Gerüchte und Entwicklungsstände werden beim Kontakt abgeleitet**, nicht fortgeschrieben. Buchung erfolgt nur über die vorhandenen Wege (`learn` mit `how: rumor`, `reportPlace`).

**Kosten:** keine zusätzlichen Modellaufrufe, kein zweiter Würfel, keine Hintergrundprozesse. Zusätzliche Narrator-Token fallen fast nur bei offenen Fenstern an (§2.6).

---

## 1. Basis, Abgrenzung und .277

### 1.1 Leitplanken aus U1–U12 und Kanon

- Ein deterministisches Fenster je geeignetem Zug; keine zweite Ereigniswürfelmechanik; Chance, Arten und Dungeonformel bleiben unverändert (U3, ENT-59).
- Keine autonome Vollsimulation, keine Uhren (U10), keine zweite Zustandsbank (ENT-08), keine Pflichtquest (ENT-06).
- Spielerhoheit: kein automatischer Handel, kein Betreten, Folgen oder Umweg (U1); ein ignorierter Hinweis ist keine Handlung (C6).
- Gerüchte bleiben Hörensagen, nie Privat- oder Geheimwissen, keine Engine-Verfälschung (U9, ENT-20).

### 1.2 Was .277 für B ändert (separat, nicht Teil dieses Plans)

Geprüft per Diff `d2a4ba58..27bd6846` [C]:

| .277-Änderung | Bezug zu B | Folge für diesen Plan |
|---|---|---|
| K1.4 eine Eintrittsgruppe für jeden Dungeontorpfad (`living.js` `entryCompany`/`entryGroup`) | kombinierte Dungeonreisen (1B) | Gruppengröße am Tor kommt künftig aus `entryGroup`; 1B ruft bei Halt `livingGo` gar nicht auf, also auch keine Gruppenprüfung |
| K3 organisches Ortswissen: Weltorte sind `known: 'unknown'`, bis ein Bericht, das Board oder die Ankunft sie bekannt macht (`known.js`, `place_book.js`, `domain.js` `seedPlaces`) | Unterwegs-Hinweise (1A), Gerüchte (3A) | Ein Gerücht über einen Weltort läuft über `reportPlace` (`unknown` → `reported`). Kandidaten für Hinweise nur aus Orten, die Alaric kennt |
| K4 First Strike abgeschafft; offene Angriffe in normaler Initiative, ein echter Hinterhalt behält seine Eröffnungsaktion (`combat.js`) | Wache (1D) | Der Vorteil der Wache setzt am **Hinterhalt** und an der **Entfernung** an, nicht an First Strike |
| K1.2 Namenswissen nur aus einer Quelle im Zug; `seenBy` | Gerüchte (3A), Wiederbegegnung (2D) | Hörensagen über Alaric nennt seinen Namen nur, wenn die Quelle ihn kannte |
| K1.3 Schleichen mit eigener Party: Begleiter sind keine Beobachter | Wache (1D) | Wächter aus der eigenen Party zählen auf Alarics Seite |
| K2 UI-Ortsarten (Anzeige), K1.1 Partyvergütung, R2-08 lokale Annäherung | – | keine B-Wirkung |

**Empfehlung:** Paket 1 erst auf dem freigegebenen .277-Stand implementieren (nach GPT-Diffreview und Nutzerfreigabe). Die Zeilenangaben dieses Plans beziehen sich auf .276. In `commands.js` (`go`-Handler, `livingGo`) und `living.js` liegen .277-Änderungen genau an den Stellen, die 1B berührt.

---

## 2. Gemeinsame Architektur

### 2.1 Begriffe

| Begriff | Bedeutung | technisch |
|---|---|---|
| Fenster | das eine PULSE-Ergebnis des Zugs: offen oder geschlossen, mit grober Art | `pulse.rolled` (Bestand) |
| **Halt** | ein offenes Fenster, das die Reise oder Rast **anhält**: Reise bei echter `danger` oder tatsächlich blockierendem `obstacle`, Rast wie Paket C | neu: `pulse.rolled.halt`, `auth.pulse.halt` |
| **Unterwegs-Ereignis** | offenes Reisefenster ohne Halt (`meeting`, `trace`, `strange`) | neu: `pulse.rolled.passing` |
| Weltbeleg | worauf ein Ereignis zeigt: Population, Slot, früheres Geschehen, Fund, Atmosphäre | neu: `pulse.rolled.anchor` (Diagnose) |
| Hinweis | höchstens eine optionale Anknüpfung je Zug (B oder C) | neu: `auth.hint` im vorhandenen `outcome.recorded` |
| Motiv | kurze Beschreibung eines tatsächlich gebuchten Vorfalls | neu: `pulse.outcome.motif` |

### 2.2 Event- und Fold-Erweiterungen (alle in vorhandenen Events)

| Event | Neues Feld | Herkunft | Fold |
|---|---|---|---|
| `pulse.rolled` | `halt`, `passing`, `anchor {type, ref}`, `cue` (Spielart-Kennung), `hint` (falls aus B) | `pulse.js` `settle`/`lineFor` | `s.pulse.recent[]` speichert zusätzlich `halt` |
| `pulse.outcome` | `motif` (≤ 80 Zeichen: erster gebuchter Thread, Ort, Merkmal oder Personenbeschreibung dieses Zugs), `hint_used` (Heuristik, nur Diagnose) | `world.js` beim bestehenden `pulse.outcome` | `s.pulse.recent[turn].motif` (Projektion; heute ist `pulse.outcome` zustandslos) |
| `outcome.recorded` | `auth.hint {src: 'B'\|'C', type, key, id}` | `serializableAuth` in `turn.js` | neue Projektion `s.hint_recent` (die letzten 8 Schlüssel mit Zug und Minute) |

Alle neuen Felder sind optional. Ältere Kampagnen brauchen keine Migration; die Projektionen entstehen beim Falten neu. Eine neue Zustandsbank ist das nicht: Die Projektion ist aus dem Eventlog reproduzierbar, wie heute `s.pulse.counts`.

### 2.3 Kanonische Chronologie eines Zugs mit Reise

| # | Schritt | Wer | Heute (.276) [C/P] | Ziel (Paket 1) [E] |
|---|---|---|---|---|
| 1 | Planreihenfolge, statische Ausschlüsse | `pulseBegin` | unverändert | unverändert |
| 2 | **erste Exposition beansprucht das Fenster** | Pause: `pulseClaimPause` vor Zeitbuchung; Reise: am Zugende | Rast: Bestand. **Reise: `pulseClaimLeg` am Übergang in den Überlandteil** (Hinweg: vor `livingGo`; Rückweg: nach den Fallen des Dungeonwegs; sonst bei Etappenautorisierung) |
| 3 | bei **Halt**: Reise endet unterwegs | `world.js` `bookRoadStop` (.181) bei jedem offenen Fenster | nur bei `halt`; Tor, Gebühr, Reservierung, Fallen und alle späteren Schritte entfallen (`NOT DONE — road halted`) |
| 4 | Tor, Gebühr, Kapazität | `livingGo` → `gateCheck` | unverändert, nur ohne Halt |
| 5 | Dungeonreservierung (DUNGEON AHEAD) | `livingGo` → `aheadEvents` im Spielerzug | unverändert, nur ohne Halt; schließt das Reisefenster nicht mehr aus |
| 6 | Fallen des Weges (D9) in Wegreihenfolge | `go`-Handler `trapsOnWay` | unverändert; auf dem Hinweg hinter dem Überlandteil |
| 7 | spätere Schritte | `afterTravel`-Bedingungen, `ctx.halt`, `interruptedAt` | zusätzlich gesperrt durch `ctx.pulse.haltedAt` |
| 8 | Antwort: Unterwegs-Ereignis | heute Fehlbuchung (§3.1) | **Durchgangspunkt** vor der ersten lokalen Meldung unterwegs, danach normale Ankunft |
| 9 | Antwort: Ankunft, Fallenfolgen, Slotverbrauch | `world.js` | unverändert |
| 10 | Diagnose | `pulse.outcome` | plus `motif` |

Probe [`u2_order.json`](AVERETH_FACHPLAN_B_WELT_UND_PULSE/u2_order.json) [P]: Bei „I head into the Old Crown Catacombs“ bucht der Spielerzug schon `dungeon.established` und `dungeon.ahead`. PULSE meldet danach `dungeon_ahead`, und selbst ein erzwungenes Gefahrenfenster wird nicht gewürfelt. Schritt 2 muss deshalb vor Schritt 5 liegen.

### 2.4 Gemeinsamer Hinweisplatz mit Forschung C (C6, U12)

**Regel:** höchstens **eine** zusätzliche optionale Engine-Hinweiszeile je geeignetem Zug. Gewöhnliche NPC-Reaktionen, Dialog und autonome Handlungen sind dadurch nicht beschränkt (GPT-B-04).

**Reihenfolge:**
1. Offenes Fenster mit Halt, also Gefahr oder Rastunterbrechung: kein Hinweis. Das Ereignis selbst dominiert.
2. Sonstiges offenes Fenster: B-Kandidat (Anschluss oder Wiederbegegnung), sonst ein C-Kandidat (Anliegen einer **anwesenden** Figur), der das Ereignis bilden darf.
3. Kein Fenster: nur ein C-Kandidat (natürliche Initiative anwesender Figuren). Diese ist laut C6 ausdrücklich ohne PULSE zulässig.

**Anlassidentität (`key`):**

| Quelle | Schlüssel |
|---|---|
| Thread | `thread:<id>@<updated.turn>` |
| Person | `person:<id>@<letzte gemeinsame Erinnerung, Zug>` |
| Absprache | `agreement:<id>@<status>` |
| Absicht (C5) | `intent:<id>@<turn>` |
| Weltbeleg | `anchor:<slot\|population\|place>:<id>` |

**Sperre:** Ein bereits angebotener unveränderter Anlass wird nicht allein durch Herausfallen aus den letzten acht Schlüsseln erneut angeboten (GPT-B-04). Eine abgeleitete Projektion der letzten angebotenen Belegversion je relevanter Identität ist mit C abzustimmen; keine zweite Datenbank. Ändert sich der Thread oder entsteht eine neue gemeinsame Erinnerung, entsteht auch ein neuer Schlüssel und damit ein neuer zulässiger Anlass („neue relevante Entwicklung“, C6). Ein Raumwechsel oder `scene.since` allein erzeugt keinen neuen Schlüssel (C-Präzisierung).

**Auswahl** ohne neuen Würfel:
- mit Fenster: über den vorhandenen Wurfwert, nach dem Muster von `eventCue` (`roll × 100 mod n`)
- ohne Fenster: deterministische Rangfolge

**Schnittstelle als Funktion:**

`hintSlot(state, content, { window, exposure, presentIds }) → { src, type, key, id, line } | null`

B liefert `bHints()`, C liefert `cHints()`. Die Zeile steht im vorhandenen P0-Block `resolved` hinter der PULSE-Zeile.

### 2.5 Firewall und Wissensgrenzen

- **Unverändert:** Neue Figuren greifen nur im offenen danger-Fenster an, niemand nimmt etwas weg, der Rückkehrschutz bekannter NPCs gilt (`world.js` 293–316, 649, 4042) [C].
- Ein Hinweis ist nie Anwesenheit. Personenkandidaten tragen „NOT YET SHOWN“; Anwesenheit entsteht nur aus erzählter und extrahierter Ankunft wie bei der Ankunftskarte.
- Hinweise nutzen nur Alaric bekanntes Wissen. Ein NPC, der etwas anspricht, braucht einen plausiblen Erwerbsweg (Zeuge, Bericht, öffentliches Geschehen).

### 2.6 Kontextbudget

Gemessen in Forschung B mit `estimateTokens` [P]:
- Envelope: 47–57 Token
- ruhige Reisezeile: 68 Token
- offene Zeile: 92–110 Token
- Hinweis-Prototyp: im Mittel 47 Token

Geplante Zusätze [E]:

| Baustein | Token | Wann |
|---|---:|---|
| Unterwegs-Zeile statt Haltezeile | ≈ ±0 | offenes Reisefenster |
| Weltbeleg im Arttext | +5–15 | offenes Fenster mit Beleg |
| Spielart und Haltung | ersetzt heutigen Hinweis (47) | offenes Fenster |
| Motivzeile | +25–35 | offenes Fenster, nur wenn ein unabhängiges Motiv droht |
| Hinweisplatz | ≈ 35–50 | höchstens einmal je Zug |
| Gerüchtezeile (Paket 3) | ≈ 30–45 | nur im Gespräch mit kontaktreicher Person |

Obergrenze je offenem Fenster: PULSE-Zeile plus höchstens zwei kurze Zusatzzeilen. Die Abnahme misst echte Host-Requests und weggefallene Abschnitte, nicht nur die Summe der Zusatzzeilen (C-Präzisierung).

---

## 3. Paket 1 – PULSE-Korrekturen und Spielfluss

### 3.1 1A · Reisehalt nur bei Gefahr und Hindernis (U1, ENT-57)

**Befund [P]** ([`u1_passing.json`](AVERETH_FACHPLAN_B_WELT_UND_PULSE/u1_passing.json)): Ein offenes `meeting` auf dem Weg zu den Mossback Warrens. Die Antwort erzählt einen Händler unterwegs und danach die Ankunft:

| Extraktionsvariante | Ergebnis heute |
|---|---|
| A Person ohne Ortsangabe, dann `arrive` | Händler und Gerücht werden **in der Gildenhalle (Startort)** gebucht |
| B Person mit Straßenort als Szene, dann `arrive` | beides als `scene_context` **verworfen** |
| C `arrive` am Straßenort, Person, `arrive` am Ziel | **korrekt**: Händler und Gerücht an der Kreuzung, Alaric am Ziel |
| D Person `present: false`, dann `arrive` | Person ohne Ort, Gerücht in der Gildenhalle |

Heute verhindert nur der .181-Halt diese Fehlbuchung, weil jedes offene Fenster anhält. U1 braucht deshalb eine Buchungsregel für Unterwegs-Ereignisse, keine bloße Promptänderung.

**Technische Änderungen [E]:**

| Modul | Änderung |
|---|---|
| `pulse.js` `settle` | `halt = open && (exposure === 'travel' ? dangerOrBlockingObstacle : !!interrupt)` (GPT-B-02: die konkrete blockierende Spielart wird vor abhängigen Buchungen bestimmt; bloßes Wetter oder passierbare Schwierigkeiten sind kein Halt); `passing = open && exposure === 'travel' && !halt`. Beides in `pulse.rolled` und `auth.pulse` |
| `pulse.js` `lineFor` (travel) | Haltezeile wie heute, nur bei `halt`; Hindernis heißt dort ausdrücklich „the way is blocked“. **Neue Unterwegs-Zeile** für `passing` (unten) |
| `pulse.js` neu `pulseClaimLeg` | Gegenstück zu `pulseClaimPause`: Die erste Reiseexposition entscheidet bei der Etappenautorisierung. `pulseFinish` übernimmt den Anspruch und würfelt nicht neu. Ein Halt setzt `P.haltedAt = seq` |
| `commands.js` `resolveCommands` | spätere Schritte nach `ctx.pulse.haltedAt` wie `cutShort`: `refused`, Grund `road halted`, Zeile „NOT DONE — … stopped on the road in step N“ |
| `world.js` Reisestopp (1127–1183) | `stopRoad` verlangt `pulse.halt` statt `pulse.open`. Bei Halt sind Ankünfte hinter dem Halt unzulässig; das ist neu und analog zu D9 `go.stop`. Heute lässt .181 ein trotzdem gemeldetes `arrive` gewinnen |
| `world.js` neu `bookPassingPoint` | bei `passing`: vor der ersten lokalen Meldung, die nicht ausdrücklich am Startort spielt, wird der Durchgangspunkt gebucht (Ortsauflösung wie `stopPlaceFor`, .270 G2: genannter Straßenort, sonst Reichsstraße). Anders als `bookRoadStop` bleibt eine spätere `arrive` am Ziel zulässig. Fehlt ein `arrive`, muss der bestehende Ankunftspfad eine eindeutig erzählte Weiterreise möglichst zuverlässig erfassen; nur bei tatsächlich fehlendem Ankunftsbeleg bleibt Alaric unterwegs. Kein Pflicht-Continue, keine erfundene Ankunft (GPT-B-01) |
| `movement.js` 75 | Abschnittsvorschau des Dungeons: `!pulse.halt` statt `!pulse.open` |
| `context.js` `arrivalPeople` | keine Ankunftskarte bei `pulse.halt`; bei `passing` bleibt sie |
| `travel_continuation.js` | unverändert (liest `interrupt`) |

**Unterwegs-Zeile (Entwurf):**

> `THE ROAD — PULSE (the engine's; day): on this leg toward X he notices ONE thing in passing: <Arttext>. It does not stop the journey: carry it on to X in this reply. Tell where on the way it happens. He does not trade, follow, enter or turn aside for it unless he chose that himself; what he makes of it later is his decision.`

Das ist etwa so lang wie die heutige offene Zeile.

**Extraktion:** keine Pflichtänderung. Die Zeile bittet um einen Ortsbezug, und die Probe zeigt, dass eine benannte Zwischenankunft korrekt verarbeitet wird (Variante C). Fehlt sie, setzt die Option `bookPassingPoint` den Punkt selbst.

**Schutzfall GPT-B-01:** Ein tatsächlicher Abschied am Startort bleibt dort; nicht allein die Position einer Meldung in der Antwort als Beleg für den Durchgangspunkt verwenden. Bei unklarer Szenenbindung keine erfundene Ortsverlagerung. Abnahme prüft Start, Durchgangspunkt und Ziel chronologisch.

**Zeit:** am Durchgangspunkt keine Reisezeit-Untergrenze. Die Untergrenze gilt wie heute bei der Ankunft am Ziel; erzählte Zeit wird nicht doppelt gebucht.

### 3.2 1B · Kombinierte Dungeonreisen hin und zurück (U2, ENT-58)

**Befund [C/P]:**
- Hinweg „I head into …“ aus der Stadt: `livingGo` bucht Etablierung und Reservierung im Spielerzug, danach meldet PULSE `dungeon_ahead`. Der Überlandteil ist fensterfrei; die Reisezeile sagt „uneventful“.
- Rückweg aus dem Dungeoninneren: `dungeon_leg` (F1-a).

**Varianten:**

| Variante | Idee | Bewertung |
|---|---|---|
| **V-a Früher Etappenanspruch** | `pulseClaimLeg` vor `livingGo` beim Hinweg, nach den Fallen beim Rückweg | **empfohlen**: gleiches Muster wie Paket C (vor der Buchung entscheiden); keine Rücknahme; eine Begegnungsreferenz je Zug bleibt gewahrt |
| V-b Reservierung nach `pulseFinish` verschieben | `aheadEvents` erst am Zugende | verschiebt eine bewährte Dungeonregel quer durch alle Handler; größeres Regressionsrisiko für D9, Gate und R3a |
| V-c Reservierung beibehalten, bei Halt verwerfen | nachträgliches Freigeben des Slots | verworfenes Muster (ENT-44: buchen und zurücknehmen); bricht die Invariante „eine Referenz je Zug“ |

**Ablauf V-a, Hinweg** (Stadt → erster Abschnitt):
1. Im `go`-Handler vor `livingGo`: `pulseClaimLeg` mit dem Rahmen Reise.
2. **Halt:** `livingGo` wird nicht aufgerufen (keine Etablierung nötig, kein Gate-Angebot unterwegs, keine Reservierung). Keine Fallen, `go.halt = 'road'`, spätere Schritte gesperrt. Antwortzeile: Halt unterwegs.
3. **Kein Halt** (geschlossen oder unterwegs): `livingGo` wie heute (Tor, Gebühr, Kapazität mit .277 `entryGroup`, DUNGEON AHEAD). Danach Fallen in Wegreihenfolge.
4. `dynamicReason` schließt diesen Zug nicht mehr mit `dungeon_ahead` aus, weil der Anspruch schon besteht. Andere DUNGEON-AHEAD-Züge innerhalb des Dungeons bleiben ausgeschlossen (U3).
5. Ein Unterwegs-Ereignis und die Dungeonbegegnung können in derselben Antwort stehen. Das Unterwegs-Ereignis ist keine Begegnungsreferenz.

**Ablauf V-a, Rückweg** (Abschnitt → Stadt):
1. Fallen des bekannten Weges hinaus in Wegreihenfolge (D9, Bestand). Ein fangender Fallenhalt beendet den Weg im Dungeon; es gibt kein Reisefenster (`halt`, Bestand).
2. Sonst `pulseClaimLeg` für den Überlandteil: Rahmen Reise, Zählbereich `outdoor`. `dungeon_leg` entfällt als Ausschluss.
3. `governs`: Für die Reiseexposition gilt die PULSE-Firewall für Neuankömmlinge **außerhalb** des Dungeons. Innerhalb gilt weiter die Dungeon-Firewall (`dungeon_foe`, Slots).
4. **Halt:** Stopp an der Straße außerhalb des Tors (Ortsauflösung wie .270 G2, nie im Dungeon). **Unterwegs:** Durchgangspunkt, dann Stadt.

**Betroffene Module:** `commands.js` (`go`-Handler: Reihenfolge `pulseClaimLeg`/`livingGo`/Fallen), `pulse.js` (`dynamicReason`: `dungeon_leg` entfällt, `dungeon_ahead` nicht nach Anspruch, `governs` je Exposition), `world.js` (Stopp außerhalb des Tors), Kanon §2/§7/§8 (F1-a ersetzen).

### 3.3 1C · Offene Stadtorte und sichere Unterkünfte (U7, ENT-63)

**Befund [C/Z/P]:**
- `outdoorsInTown` kennt nur die Ortsarten `settlement`/`district`. Die Ortsart `site` umfasst Gebäude (Gildenhalle, Gasthaus) **und** offene Plätze (Marktplatz, Tor, Stadtrand).
- 45 von 234 historischen „inside“-Würfen lagen an offenen Orten. Eine Rast am Stadtrand gilt als sichere Unterkunft.

**Verbraucher der Klassifikation** [C]:

| Verbraucher | Wirkung |
|---|---|
| `pulse.js` `sceneFrame` | Chance 3 → 5 %; Arten trouble und trace möglich |
| `pulse.js` `pauseSafety` | Rast dort `street`: trouble kann unterbrechen, danger und obstacle bleiben ausgeschlossen |
| `settlement.js` `crowdCount` (über `runtime.js` 735) | **Zuschauer im Kampf** (Flächenangriff unter Leuten) |
| `settlement.js` `settlementLife` | Straßenbeschreibung, Gewerbeliste |
| `ui/model/rest.js`, `action_composer.js` | Rastzeile im Bedienfeld |

**Varianten:**

| Variante | Idee | Bewertung |
|---|---|---|
| K-a neue Ortsart `square` | Schema und alle Ortsverbraucher ändern | zu breit (Ortsbuch, Bewegungsnachweis, Extraktion) |
| **K-b Merkmal statt Ortsart** | `townExposure(s, at) → 'street' \| 'open' \| 'inside'` mit belegten Merkmalen in fester Reihenfolge | **empfohlen** |
| K-c nur Wortliste | Namenswörter wie Dachwörter | widerspricht der U7-Präzisierung „Merkmale vor Wortliste“ |

**Reihenfolge von K-b:**
1. Ortsart `settlement`/`district` → `street`; `interior` → `inside`.
2. Tags: `guild_hall` → `inside`; **neu** `open` → `open`.
3. Gewährtes Quartier hier (`services` lodging, 24 h) → `inside`.
4. **Beschlossen (D5-A):** Extraktionsmerkmal `open: true|false` für neue Orte der Art `site` in einer Siedlung. Das Muster ist `equipment` (.269). Es ist eine kleine Schemaänderung mit Replayfolgen.
5. **Letzte Stufe:** Namenswörter aus `rules.json` `settlement.open_words` (square, market, marketplace, gate, bridge, quay, dock, harbour, wharf, ferry, verge, green, yard, crossroads, street, lane, row), ganze Wörter. **Gebäudewörter haben Vorrang** (shop, store, smithy, forge, workshop, inn, tavern, alehouse, house, hall, chapel, temple, warehouse, office). So bleibt „weapon shop on the market square“ ein Innenraum. Ein Marktstand (stall) zählt als offen.

**Saat:** `seedPlaces` setzt beim Stadtrand (`verge`) künftig `tags: ['open']`. Das betrifft nur neue Kampagnen; ältere bekommen das Merkmal über Stufe 5.

**Verbraucher:** `sceneFrame`, `pauseSafety`, `crowdCount` und `settlementLife` behandeln `open` wie `street`. Für `crowdCount` ist das eine Kampfwirkung (Zuschauer auf tatsächlich belebten offenen Plätzen), nicht automatisch eine Menschenmenge an jedem offenen Ort (D1-A). Gezielte Abnahme; unbekannte Ortsangabe bedeutet nicht automatisch sichere Unterkunft.

**Außerhalb der Siedlung:** Wildnis- und Reiseregeln wie heute.

**Echte Innenräume:** unverändert geschützt.

### 3.4 1D · Wache und geschütztes Lager (U6, ENT-62)

**Befund [C]:**
- Ein Begleiter mit Taktik `watch` bekommt keine Erholung (`commands.js` 1067). PULSE liest `watch` nirgends.
- Ein Hinterhalt gegen Alaric setzt voraus, dass der Angreifer beim Angriff als verborgen gebucht ist (`combat.js` 205–208; in .277 unverändert).
- Die Entfernung neuer Figuren kommt aus der Extraktion (`band`).

**Wache, Varianten:**

| Variante | Wirkung | Bewertung |
|---|---|---|
| W-a deterministisch | Bei Wache werden Neuankömmlinge des unterbrechenden Gefahrenfensters nie als verborgen gebucht; Mindestentfernung MEDIUM | einfach, aber eine Garantie (U6: „keine Garantie“) |
| **W-b Erkennungsprüfung** | Meldet die Antwort die Gruppe als verborgen oder schleichend, prüft die **vorhandene** Erkennung des wachen Wächters (PER-basiert, `checkChance` und Würfelstrom wie Stealth/Detection) gegen die Verborgenheit der Gruppe. Erfolg: rechtzeitige Entdeckung, Vorbereitung und ggf. Wegfall der Verborgenheit; Entfernung nach belegter räumlicher Lage, keine garantierte Mindestdistanz und kein First Strike. Misserfolg: wie heute | **empfohlen**: mechanisch wirksam, keine Garantie, keine Chancenänderung |
| W-c Wache senkt die Chance | – | durch U6 ausgeschlossen |

**Wer wacht:**
- ein anwesender Begleiter mit Taktik `watch`, im Modus `follow` und am Leben (Bestand)
- oder Alaric selbst bei ausdrücklich gewähltem Wachbleiben und Beobachten (`wait` mit belegter Wachabsicht, keine Erholung; D2-A). Gewöhnliches Warten zählt nicht automatisch.

Der Kreis der Wächter wird bei der Entscheidung in `pulseClaimPause` als `interrupt.watch: [ids]` festgehalten, deterministisch und vor der Erholungsbuchung.

**Geopferte Erholung:** bleibt wie heute beim Wächter. Keine Schichten, kein Lagersystem.

**Ort der Prüfung:** `world.js` beim ersten Neuankömmling des unterbrechenden danger-Fensters, im bestehenden Pfad `envelopeAllows`/`scene.concealed`. Es ist kein zweiter PULSE-Wurf, sondern die vorhandene Wahrnehmungsmechanik.

**Geschütztes Lager:**
- Neue Sicherheitsstufe `sheltered` zwischen `safe` und `exposed`.
- Belegt durch Schutzwörter im Ortsnamen (overhang, lee, hollow, cave mouth, thicket, lean-to; `rules.json` `pulse.pause.shelter_words`) oder ein tatsächlich verwendetes Zelt bzw. eine Plane (Besitz allein genügt nicht; D3-B). Aufbau im selben Rastzug möglich, keine Pflichtaktion. Natürlicher Schutz muss zur tatsächlichen Lage passen.
- **Wirkung:** Ein tatsächlich durch den Schutz abgefangenes Wetterereignis (`obstacle`) geschieht, **unterbricht aber nicht**: Er bleibt trocken, und das Unwetter zieht draußen vorbei. danger und strange unterbrechen wie bei `exposed`.
- **Bewusst nicht** über `PAUSE_BARRED`: Das Sperren von `obstacle` würde dessen Gewicht auf die übrigen Arten verteilen und den Gefahrenanteil erhöhen [C: `kindOf`].
- Ein Dach in der Wildnis (`roofed`, Paket C) bleibt Kanon und `safe`.

### 3.5 1E · Diagnose

`pulse.rolled`: `halt`, `passing`, `cue`, `anchor`; `pulse.outcome`: `motif`, Durchgangspunkt gebucht ja/nein, Ankunft nach Unterwegs-Ereignis ja/nein, Wache geprüft und Ergebnis. Nur Auswertung (WELT-15), keine Autorität.

---

## 4. Paket 2 – Lebendigere Ereignisse (U4, U5, U12)

### 4.1 2A · Weltbeleg (WELT-19)

Neue Funktion `anchorFor(s, content, d)`. Sie liefert je Art und Rahmen höchstens einen Beleg; gewählt wird über den vorhandenen Wurfwert, ohne neuen Würfel.

| Art | Mögliche Belege (nur belegter Zustand) | Ausgeschlossen |
|---|---|---|
| trace (Dungeon) | Art des nächsten freien **Minion**-Slots dieser Ebene und dieses Zyklus (`living.js` `wanderSlot`/`nextSlot`) | Guard, Boss, Anzahl, Stufen, Raumstruktur |
| trace/danger (draußen) | etablierte Population des Gebiets (`places[].population`, Lebensraum der Abstammungskette) | erfundene Arten; Stufen bleiben Gebietswerte |
| trace/strange | früheres Geschehen an diesem Ort: Erinnerung, Thread oder Kampfstelle mit `at` im selben Gebiet | Geheimes, fremdes Privatwissen |
| meeting/trace | harmlose Lebewesen einer Population mit `threat: false` | Angriff (Firewall) |
| trace | bekannter, nicht verborgener Fund oder Ortsmerkmal (`features` sichtbar) | verborgene Fallen oder Hindernisse |
| alle | Atmosphäre, ausdrücklich gleichberechtigt | – |

Der Arttext erhält dann eine Ergänzung wie „it may point to the reed-flat wolves known in this area“. **Kein** Beleg ist Pflicht, und Neues bleibt gleichberechtigt (U12).

### 4.2 2B · Spielarten und Ortsmotive (WELT-20)

`rules.json` `pulse.cues[kind]` mit 6–10 Spielarten je Art. Beispiele:
- meeting: Bitte, Warnung, Angebot, Irrtum, Durchreisende, Handwerk
- life: Ausrufer, Markt, Prozession, Streit zweier Händler
- strange: Licht, Klang, Zeichen

Dazu `pulse.place_motifs` je Ortsmerkmal aus Ortsnamen oder Ortsart: Furt/Fluss, Wald, Straße bei der Stadt, Dorf, Hafen, Markt, Hügel, Ruine.

- **Haltung:** Jede Spielart nennt die Möglichkeiten „ignore / observe / follow up“ (Spielerhoheit).
- **Auswahl:** über den vorhandenen Wurfwert, wie heute `CUES`. Es gibt kein Kartenstapel-Gedächtnis (in Forschung B schlechter als der Artenschutz).
- **Seltenes:** eine seltene Spielart „etwas Bemerkenswertes“ für trace und strange in Wildnis und Dungeon, deterministisch etwa 1 von 20 offenen Fenstern. Gemeint ist ein Ort, Wunder oder Zeichen, keine freie Beute (Abgrenzung G, WELT-07).

### 4.3 2C · Motivgedächtnis (U12)

- **Inhalt:** eine weiche Zeile mit den letzten zwei **tatsächlichen** Vorfällen aus `s.pulse.recent[].motif`: „Recent incidents (do not repeat an unrelated motif): …“.
- **Wann:** nur bei offenem, passendem Fenster.
- **Zusammenhängende Wiederholung ist erwünscht:** Ist der Weltbeleg oder Hinweis dieses Fensters derselbe Thread oder dieselbe Population, entfällt die Zeile.
- Es gibt keine harte Sperre und keine Textanalyse.

### 4.4 2D · Anschlusshinweis und plausible Wiederbegegnung (WELT-06, WELT-12, U4)

Der Prototyp aus Forschung B (`proto_seeds.mjs`) wird nach den GPT-Präzisierungen enger gefasst.

**Thread-Kandidaten:**
- offen
- Art passt zur Fensterart (Tabelle aus Forschung B §9.4)
- **gleiches Gebiet** (`areaOf`: Siedlung oder äußerer Wildnisort), **nicht Reichsnähe**
- örtliche Arten (`sign`, `threat`) nur, solange `threadCurrent` sie führt (Verblassregeln)
- `promise`/`debt` nur bei sozialen Arten und nur mit anwesender oder ortsansässiger Partei
- nie `secret`

**Personen-Kandidaten:**
- lebend und abwesend, nicht in Alarics Party (auch nicht wartend)
- Wohn- oder Arbeitsbezug zu diesem Ort: `residence`-Fakt, `entity.at` in derselben Siedlung, Ort mit eigener Rolle. Auf Reisen nur am Reiseziel oder bei Rollen, die reisen (Fuhrmann, Händler, Abenteurer), über vorhandene `occupation`-Fakten
- gemeinsame bedeutsame Erinnerung
- kein jüngerer Beleg eines anderen Aufenthalts
- Zustand beachten: Status `dead`/gefangen schließt aus; schwere Verletzung nur als Hinweis auf den Zustand
- C5-Absichten (künftig `NPC-16`) erhöhen die Präferenz, nicht die Anwesenheit

**Formulierung:**
- Person: „NOT YET SHOWN — if a person fits, it may be <Name>, <Rolle>, last known at <Ort>; only if the story shows them here.“
- Angelegenheit: „If it fits, this can grow from an open matter he knows of (…); else something new.“

**Erwartung:** In kurzen und neuen Kampagnen gibt es oft keinen Kandidaten. Das ist erwünscht: Neues hat Vorrang, wo nichts Bestehendes passt.

### 4.5 2E · Weicher Schutz laufender Gespräche (U5, ENT-61)

**Erkennung ohne neuen Zustand:**
- Szenenexposition ohne Reise- oder Pausenbefehl
- mindestens eine anwesende Figur mit Gesprächsbezug: `interlocutorScores` ≥ 50, also in der Eingabe genannt oder in der letzten Antwort sprechend
- keine anwesende Bedrohung

**Wirkung im Fenster:**

| Art | Zeilenzusatz |
|---|---|
| meeting/life/trouble/trace/strange | „Keep the conversation first: this happens at the edge of the scene or is noticed in passing; it does not take the conversation over.“ |
| danger | unverändert (begründete Gefahr darf unterbrechen) |

Kein PULSE-Ausschluss, keine Chancenänderung, kein Gesprächsmodus.

### 4.6 2F · Hinweisplatz und C-Schnittstelle

Umsetzung von §2.4:
- `hintSlot` in `context.js`
- Auswahlhilfen in einem neuen kleinen Modul `src/v4/hints.js`, das nur liest
- Projektion `s.hint_recent` in `state.js` beim Event `outcome.recorded`

---

## 5. Paket 3 – Organische Weltentwicklung (U9, U8)

### 5.1 3A · Lokale Gerüchte beim Kontakt (WELT-05, ENT-65)

**Varianten:**

| Variante | Idee | Bewertung |
|---|---|---|
| G-a Ausbreitungssimulation | Wissen wandert über Zeit zwischen NPCs | ausgeschlossen (U9/U10, ENT-08) |
| **G-b Ableitung beim Kontakt** | beim Gespräch mit einer kontaktreichen Person: „was man hier gehört haben kann“ aus belegten öffentlichen Vorgängen | **empfohlen** |
| G-c Engine-Gerüchte mit gewürfelter Wahrheit (Ironsworn-Leiter) | – | entscheidet Weltwahrheit über erfundenen Inhalt; nicht vorgesehen (ENT-20) |

**`publicMatters(s, settlementId, now)`** liefert Kandidaten mit Quelle und Zeit [E]:

| Quelle | Bedingung |
|---|---|
| Thread mit `at` im Gebiet der Siedlung oder ihrer nahen Wege | Art `threat`/`mystery`/`rumor`/`request`; älter als `rumor_min_age` (Vorschlag 6 Spielstunden); nicht `secret` |
| Erinnerung oder Kampf mit Zeugen | mindestens ein **ortsansässiger** Zeuge (Wohnort oder Arbeitsort in der Siedlung) oder ein öffentlicher Ort (Straße bzw. offener Platz nach 1C) |
| Bericht an der Gilde | eine Abgabe enthält den Bericht (N4) → Gildenpersonal kennt den berichteten Inhalt |
| Ortsbericht | Ort `reported`/`visited` mit Bericht im Gebiet |

**Ausgeschlossen:** Privatwissen Alarics, Gedanken, Geheimes, Inhalte ohne Zeugen. Nur der tatsächlich öffentlich wahrnehmbare Teil eines Ereignisses ist Kandidat, nicht der gesamte Engine-Record (GPT-B-05). Alarics Name nur, wenn eine Quelle ihn kannte (.277 K1.2).

**Kontakt:**
- Gespräch nach 2E mit einer Person, die plausiblen Informationszugang hat; kontaktreiche Rollen sind bevorzugte, aber nicht exklusive Quellen (D4-C).
- Rollen wie Wirt, Händler, Gildenpersonal, Fährmann und Torwache sind Relevanzsignale. Andere Personen zählen bei nachvollziehbarem Erlebnis oder Informationsweg; keine abschließende Berufsliste.
- Ein Gerücht je Gespräch und Siedlung, mit Sperre über `s.hint_recent` (Schlüssel `rumor:<quelle>@<turn>`).

**Zeile (Entwurf):**

> `LOCAL TALK (hearsay, not engine truth; she may mention it if it fits): folk here say <kurzer Satz aus der Quelle>.`

**Buchung:**
- Wird das Gerücht erzählt, extrahiert der Extractor wie heute `learn` mit `how: rumor`. Daraus wird `suspects` (`delta.js` 581–610).
- Ein genannter Weltort läuft über `reportPlace` (`unknown`/`reported`, .277).
- Die Engine verändert den Inhalt nie. Falsche Versionen entstehen nur aus erzählten Behauptungen.

**D-Schnittstelle (N10):** `publicMatters` ist der „B-Wissenspfad“ der Gilde. [Fachplan D §11.2](AVERETH_FACHPLAN_D_ABENTEUER_UND_QUESTARCHITEKTUR.md) führt diese Quelle in `localMatters` als „öffentliche lokale Gerüchte nach U9, sobald B sie bucht“. Gemeint ist hier die abgeleitete Liste mit Herkunft. Eine Wissensbuchung der Thekenperson ohne erzählten Vorgang entsteht dadurch nicht (U9); D7-C bestätigt beide Wege: belegte direkte Mitteilung oder plausibel öffentlich verbreitete Lage mit Quelle, Zeit, örtlicher Zuständigkeit und glaubwürdigem Informationsweg. Der Boardgenerator darf höchstens eine kurze, ID-gebundene Lage als optionale Grundlage eines Folgeauftrags nutzen (QUEST-10). Bedingung: Die Gilde kennt die Lage nachvollziehbar, entweder durch einen Bericht oder durch ein öffentliches Geschehen in ihrer Siedlung. Es gibt keine Neugenerierung des Boards wegen eines Gerüchts und keinen Pflichtauftrag.

### 5.2 3B · Abgeleitete Entwicklungsstände (WELT-22) – erst bei natürlichem Bedarf

- **Zweck:** Zeitbezug für offene Angelegenheiten.
- **Ableitung ohne Uhr:** aus `thread.since/updated` und der aktuellen Spielzeit, zum Beispiel „seit 3 Tagen offen; soweit Alaric weiß, unverändert“.
- **Erlaubnis:** „eine plausible örtliche Reaktion darf gezeigt werden (Suche, Gespräch, Vorsicht), wenn sie passt“.
- **Grenze:** Das Alter allein bestimmt keinen Ausgang, keine Verschlimmerung und keine neuen Tatsachen. Was geschieht, wird erzählt und gebucht; damit setzt `thread.updated` einen neuen Stand.
- **Ausgabe:** innerhalb der Gerüchtezeile oder des Hinweises, nie als eigener P0-Abschnitt.
- **Bedarfsbeleg (Vorschlag):** In natürlichen Läufen bleiben offene `threat`/`mystery`-Threads über einen Spieltag hinweg unerwähnt, obwohl Alaric im Gebiet ist.

### 5.3 3C · Begrenzter Siedlungskalender (WELT-21) – später mit Forschung G

`settlementCalendar(seed, settlementId, day, size)` ist eine reine Funktion und braucht deshalb keinen Speicher; widerspruchsfrei bei jedem Aufruf.

| Element | Vorschlag |
|---|---|
| Markttag | Stadt täglich, Kleinstadt an festen Wochentagen, Dorf alle ~10 Tage; Verschiebung aus Seed und Siedlung |
| Fest | 1 je ~30 Tage, ein Tag |
| Händlerzug | Stadt/Kleinstadt alle ~12–20 Tage für 2 Tage |

**Ausgabe:** eine Zeile in `SETTLEMENT LIFE`, und life-Spielarten bevorzugen den Kalender. Es entstehen keine NPCs, Waren, Preise oder Aufträge automatisch. Was die Erzählung daraus macht, wird normal gebucht.

**Parameter:** mit dem Stadtgrundgerüst (WELT-13, Forschung G) festlegen. Der Zwischenstand von Forschung G enthält bereits einen Offline-Prototyp für Kalender und fahrende Händler als reine Funktionen ([`g03_kalender_wanderhaendler.mjs`](AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN/skripte/g03_kalender_wanderhaendler.mjs)). 3C übernimmt dessen Funktion und Parameter nach dem Abschluss von G, statt eine zweite Kalenderlogik zu bauen.

---

## 6. Schnittstellen zu Forschung C und D

| Schnittstelle | B liefert | C/D liefert | Regel |
|---|---|---|---|
| Hinweisplatz (C6/U12) | `bHints`: Anschluss, Wiederbegegnung, Weltbeleg | `cHints`: Absprache, Absicht (C5), persönlicher Moment, Dankbarkeit | ein Hinweis je Zug; Anlassidentität; anwesende Figuren handeln auch ohne PULSE |
| Absichten und Treffpunkte (C5) | Wiederbegegnung nutzt Absicht als Präferenz | `NPC-16`: belegte Absicht mit Ort und Zeitfenster | keine Anwesenheit, kein Teleport, abgelaufene Absicht ist Historie |
| Gemeinsame Geschichte (C4) | Personenkandidaten nutzen „gemeinsame bedeutsame Erinnerung“ | C4-Projektion mit echter Seite und Teilnahme | B nutzt C4, sobald vorhanden; bis dahin `sharedMoments` |
| Salienz (C7) | – | Kontextpriorität | Hinweise erhöhen keine Salienz und umgekehrt |
| Gerüchte → Gildenwissen (N10, Fachplan D §11.2) | `publicMatters(s, settlement, now)`: abgeleitete öffentliche Lagen mit Herkunft (Event-IDs, Ort, Zeit, ortsansässige Zeugen) | D-Funktion `localMatters(s, branch)` nimmt sie als Quelle „öffentliche lokale Gerüchte nach U9“ auf; Folgeauftrag im variablen Platz (N1) | keine allwissende Gilde: nur Lagen der eigenen Siedlung mit Zeugen oder öffentlichem Ort und Mindestalter; höchstens ein Folgeauftrag je Board; veröffentlichte Ziele bleiben unverändert |
| Halt → Abenteuerziele (N8, N2, Fachplan D §8.1) | `pulse.rolled.halt`, `auth.pulse.halt`, `ctx.pulse.haltedAt`; Ankünfte hinter dem Halt lehnt `world.js` ab | Einrastprüfer `latchObjectives` stoppt an PULSE- und Fallenhalten; HANDOVER/BRING/REACH | keine Übergabe, Abgabe oder Einrastung hinter einem Halt; ein Unterwegs-Ereignis verhindert die Ankunft nicht, und ein Durchgangspunkt, der selbst Ankerort ist, darf einrasten |
| Unterwegs-Hinweise → Erkundung (D) | Ort nach Bericht oder Thread am Durchgangspunkt | FIND/REACH-Ziele auf bestehenden IDs | ein Hinweis wird nie von selbst Auftrag |

---

## 7. Ablauf- und Spielbeispiele

| # | Situation | Engine | Erzählung und Buchung |
|---|---|---|---|
| E1 | „Ich gehe zur Mühle“ (andere Siedlung), offenes `meeting`, Tag | `passing`, kein Halt | Köhler am Wegrand erzählt von einem Wolfsriss. Durchgangspunkt „Charcoal track“, Köhler und `rumor`-Thread dort, Ankunft an der Mühle in derselben Antwort |
| E2 | „Ich gehe zu den Warrens und zahle dort die Gebühr“, offenes `danger` | Halt, `haltedAt=1` | Fünf Bewaffnete versperren die Straße. Stopp auf der Duskreach-Straße. Schritt 2 „NOT DONE — stopped on the road“. Kein Gate-Angebot, keine Reservierung |
| E3 | „I head into the Catacombs“ aus der Gildenhalle, Fenster geschlossen | Anspruch vor `livingGo`, kein Halt | wie heute: Tor, DUNGEON AHEAD, Fallen in Wegreihenfolge |
| E4 | dasselbe, offenes `strange` | `passing` + DUNGEON AHEAD | Ein Irrlicht über dem Friedhofsweg. Durchgangspunkt, dann erster Abschnitt mit der reservierten Begegnung |
| E5 | Rückweg aus Ebene 1, Abschnitt 4 in die Stadt; eine Falle am Weg wird vermieden, `obstacle` | Fallen zuerst, dann Anspruch, Halt | Ein Sturzbach hat die Brücke vor dem Tor fortgerissen. Stopp draußen vor dem Tor, nicht im Dungeon |
| E6 | Rast am Stadtrand bei Nacht, offenes `trouble` | Sicherheit `street` (1C), unterbricht | Jemand macht sich an seinem Bündel zu schaffen. Rast nach X min unterbrochen, kein Diebstahl in dieser Antwort |
| E7 | Nachtlager, Doran hält Wache, offenes `danger`, Antwort meldet schleichende Wölfe | W-b-Prüfung Doran (PER) | Erfolg: Wölfe auf MEDIUM gesehen, kein Hinterhalt, Doran ohne Erholung. Misserfolg: Hinterhalt möglich wie heute |
| E8 | Lager unter einem Felsüberhang, offenes `obstacle` | `sheltered` | Der Sturm zieht über den Überhang; die Rast läuft voll |
| E9 | Gespräch mit dem Clerk, offenes `life` | Gesprächsschutz | Ein Ausrufer verkündet draußen eine Ratsversammlung; das Gespräch läuft weiter |
| E10 | Zurück an den Reusen, offenes `trace` | Hinweis Thread „Tomas vermisst“ | „If it fits …“: ein Korb am Ufer. Oder etwas Neues |
| E11 | Ashbridge-Straße, offenes `meeting` | Personenkandidat Wirt der Copper Kettle (Wohnort Ashbridge, gemeinsame Erinnerung) | „NOT YET SHOWN“: Er kann auf Besorgung erscheinen. Anwesend erst durch Erzählung und Extraktion |
| E12 | Zwei Tage nach dem Wolfskampf, Gespräch mit dem Wirt | 3A: öffentlich (Fischer als Zeugen) | „LOCAL TALK: man sagt, ein vernarbter Wolf so groß wie ein Ochse streife noch durch das Schilf“. Erzählt → `suspects` |

---

## 8. Kleine eigenständige Korrekturen und größere Bausteine

| Kennung | Inhalt | Größe | Eigenständig? |
|---|---|---|---|
| K-1 | 1C Stadtorte (`townExposure`, Saat-Tag, Wörter als letzte Stufe) | klein | ja |
| K-2 | 1D geschütztes Lager (`sheltered`, Wetter unterbricht nicht) | klein | ja |
| K-3 | 1E Diagnosefelder | klein | ja (Voraussetzung für Paket 2) |
| K-4 | Ankunftskarte und Abschnittsvorschau bei Halt unterdrücken | sehr klein | gemeinsam mit 1A |
| G-1 | 1A Halt nach Art, Durchgangspunkt, `haltedAt` | mittel | eigenständig vor 1B möglich |
| G-2 | 1B früher Etappenanspruch, kombinierte Wege | mittel–groß | nach G-1 |
| G-3 | 1D Wache mit Erkennungsprüfung | mittel | ja |
| G-4 | Paket 2 vollständig (Hinweisplatz mit C) | groß | nach K-3 und C Stufe 0 |
| G-5 | 3A Gerüchte | mittel–groß | nach G-4 |
| G-6 | 3B Entwicklungsstände | mittel | nach Bedarfsbeleg |
| G-7 | 3C Kalender | mittel | mit Forschung G |

---

## 9. Architekturentscheidungen

| AE | Entscheidung | Verworfene Alternativen | Grund |
|---|---|---|---|
| AE-1 | `halt` getrennt von `open` | nur Prompt ändern | U1 verlangt Engine-Unterscheidung; `world.js` und `commands.js` müssen den Halt kennen |
| AE-2 | Durchgangspunkt für Unterwegs-Ereignisse | Buchung am Startort (heute, Variante A); als entfernte Person ohne Ort (D); Extraktionspflicht | einziger Weg mit korrektem Ort und weiter möglicher Ankunft (Variante C funktioniert schon) |
| AE-3 | früher Etappenanspruch (V-a) | Reservierung verschieben (V-b); buchen und zurücknehmen (V-c) | gleiches Muster wie Paket C; kein Rollback; eine Referenz je Zug |
| AE-4 | Rückweg: Fallen vor Überlandfenster | Fenster vor Fallen | Chronologie des Weges: erst der Dungeonweg, dann die Straße |
| AE-5 | `townExposure` mit Merkmalsreihenfolge | neue Ortsart; reine Wortliste | U7-Präzisierung; geringster Eingriff ins Ortsbuch |
| AE-6 | Wache über Erkennung gegen Verborgenheit | Chancenänderung; deterministische Garantie | U6: Folgen statt Häufigkeit, keine Garantie; .277 First-Strike-frei |
| AE-7 | Wetterschutz als nicht unterbrechendes Ereignis | Art sperren | Sperren würde den Gefahrenanteil erhöhen |
| AE-8 | Hinweisplatz als Projektion aus `outcome.recorded` | neue Hinweisbank; eigenes Event | keine zweite Zustandsbank; reproduzierbar |
| AE-9 | Auswahl über vorhandenen Wurfwert | eigener Würfel; Modellwahl | kein zweiter Würfel, kein Modellaufruf |
| AE-10 | Gerüchte abgeleitet beim Kontakt | Ausbreitung, Uhren | U9/U10; nachvollziehbarer Informationsweg |

---

## 10. Abnahmematrix und Schutzfälle

D = Unit/Replay · H = isolierter ST-Host-Smoke · N = natürlicher Lauf. Rot auf dem Ausgangscommit, Grün auf dem Kandidaten.

| Paket | Prüfung | D | H | N |
|---|---|---|---|---|
| alle | genau ein `pulse.rolled` je geeignetem Zug; gleicher Wurf bei Swipe, Regenerate, Edit, Reload; Würfelstrom unverändert; Chance und Artenverteilung unverändert (U3) | ✓ | ✓ | – |
| alle | neue Felder optional; Fold neuer Kampagne innerhalb des jeweiligen Builds; Save/Reload und Revision identisch; keine historische Kompatibilitätspflicht | ✓ | ✓ | – |
| 1A | echte Gefahr/tatsächlich blockierendes Hindernis auf Reise: Stopp (.181/.270), spätere Schritte `road halted`, gemeldete Ankunft hinter dem Halt **abgelehnt** (neu) | ✓ | ✓ | ✓ |
| 1A | `meeting`/`trace`/`strange`: Ankunft in derselben Antwort möglich; Begegnung am Durchgangspunkt; **Variante A der Probe: Händler nicht mehr in der Gildenhalle**; Variante B nicht mehr verworfen | ✓ | ✓ | ✓ |
| 1A Schutz | ausdrücklich am Startort gemeldete Abschiedsmeldung bleibt am Startort; kein Handel, Folgen oder Betreten ohne Spielerwahl; keine Ankunftskarte bei Halt | ✓ | – | ✓ |
| 1B | Hinweg mit Halt: kein `dungeon.ahead`, kein Gate-Angebot, keine Fallenwürfe, keine Gebühr | ✓ | ✓ | ✓ |
| 1B | Hinweg ohne Halt: Gate, Gebühr, Kapazität (.277 `entryGroup`), DUNGEON AHEAD, Fallen in Wegreihenfolge wie heute; Unterwegs-Ereignis und Dungeonbegegnung in einer Antwort | ✓ | ✓ | ✓ |
| 1B | Rückweg: fangende Falle zuerst (kein Fenster); sonst Überlandfenster; Halt draußen vor dem Tor, nie im Dungeon | ✓ | ✓ | ✓ |
| 1B Schutz | höchstens eine Begegnungsreferenz je Zug; DUNGEON-AHEAD-Züge im Dungeon weiter ohne Wurf; keine Slot-Verbrauchsänderung | ✓ | – | – |
| 1C | Stadtrand, Marktplatz, Tor, Brücke `open`; „weapon shop on the market square“ und Gildenhalle `inside`; Rast am Stadtrand `street`; echte Zimmer `safe` | ✓ | ✓ | – |
| 1C Schutz | `crowdCount` auf offenen Plätzen: Zuschauer nur bei Flächenangriffen unter Leuten, gezielter Kampf unverändert | ✓ | ✓ | – |
| 1D | Wache: Erkennungsprüfung nur bei gemeldeter Verborgenheit; Erfolg: rechtzeitige Entdeckung, kein garantierter Mindestabstand; Misserfolg wie heute; Chance unverändert; Wächter ohne Erholung | ✓ | ✓ | ✓ |
| 1D | geschütztes Lager: abgefangenes Wetter läuft ohne Unterbrechung, anderes blockierendes Hindernis bleibt wirksam; danger/strange unterbrechen; Dach in der Wildnis bleibt `safe` | ✓ | – | ✓ |
| 2A | Dungeon-Spur nennt höchstens die Minion-Art; nie Guard, Boss, Anzahl, Stufen, Räume; draußen nur etablierte Populationen; ohne Beleg heutiger Text | ✓ | – | ✓ |
| 2B/2C | Spielart aus vorhandenem Wurf; Motivzeile nur bei unabhängigem Motiv; zusammenhängende Wiederholung bleibt erlaubt | ✓ | – | ✓ |
| 2D | Thread nur aus demselben Gebiet; verblasste örtliche Threads nie; `promise`/`debt` nur sozial; Person nur mit Wohn- oder Arbeitsbezug und gemeinsamer Erinnerung, „NOT YET SHOWN“, nie Party, Tote oder anderswo Belegte | ✓ | ✓ | ✓ |
| 2E | Gespräch: Ereignis am Rand; danger unterbricht weiter | ✓ | – | ✓ |
| 2F | höchstens ein Hinweis je Zug; gleicher Schlüssel nicht erneut; neue Entwicklung erlaubt neuen Anlass; Raumwechsel allein nicht | ✓ | – | ✓ |
| 3A | nur öffentliche Vorgänge mit ortsansässigem Zeugen oder öffentlichem Ort, Mindestalter, nie `secret`, nie Privatwissen; Name nur mit Quelle; Buchung nur als `rumor` → `suspects`; Weltort über `reportPlace` | ✓ | ✓ | ✓ |
| 3A/D | Gilde nutzt nur `publicMatters` mit Gildenquelle; höchstens ein Folgeauftrag; kein Reroll | ✓ | – | – |
| 3B | Alter erzeugt keine Tatsache; Stand nur als Kontext | ✓ | – | ✓ |
| 3C | Kalender je Seed/Siedlung/Tag konstant; keine erzeugten NPCs, Waren oder Preise | ✓ | – | ✓ |
| Kosten | echte Host-Requests: Promptgröße und weggefallene Abschnitte vorher/nachher; keine zusätzlichen Modellaufrufe | – | ✓ | ✓ |

**Replay:** Paket 1 ändert Weltergebnisse historischer offener Reisefenster harmloser Art; Grund ist der fehlende Zwangsstopp. Diese Fälle laufen nach der Save-Regel ohne Kompatibilitätspflicht als eigene Abnahmekategorie (wie .269). Paket 2 ändert nur Narratorprompts.

---

## 11. Empfohlene Implementierungsreihenfolge

1. **.277 abschließen:** GPT-Diffreview, danach User22 nach Nutzerfreigabe. B wird nicht in .277 gezogen.
2. **Build B1 (Paket 1):** K-3 Diagnose → G-1 Halt und Durchgangspunkt mit K-4 → G-2 kombinierte Wege → K-1 Stadtorte → K-2 geschütztes Lager → G-3 Wache. Je Schritt Rot/Grün, am Ende Node-Suite, gezielte Host-Smokes (Reise, Dungeon hin und zurück, Rast) und neue Kampagne mit Revision.
   - Kanon nach Abnahme nachziehen: §2 Ausnahme .181 → Halt nur Gefahr/Hindernis plus Unterwegs-Ereignis; §7/§8 F1-a → U2; §8 Rastsicherheit (`street`, `sheltered`, Wache).
3. **Build B2 (Paket 2)** gemeinsam mit C Stufe 0/2: Hinweisplatz zuerst mit B-Quellen, C-Quellen anschließen, sobald C5/C4 vorhanden. Paket 1 und 2 werden getrennt implementiert und technisch abgenommen (D6-A). Persönlicher Spieltest nicht nach jedem Teilpaket verpflichtend.
4. **Build B3a (Gerüchte)** nach natürlichen Läufen mit B2; Abstimmung mit D Phase 2 (N10).
5. **B3b (Entwicklungsstände)** erst nach Bedarfsbeleg. **B3c (Kalender)** mit Forschung G.

Jeder Build bekommt einen unabhängigen GPT-Diffreview und eine Nutzerfreigabe. Feste Buildnummern sind nicht beschlossen.

---

## 12. Bestätigte Detailentscheidungen und GPT-Präzisierungen

**Nutzerentscheidung 30.11.2026:** Alle sieben GPT-Empfehlungen und GPT-B-01–05 bestätigt. U1–U12 bleiben gültig. Variantenbuchstaben beziehen sich auf den GPT-Gegenreview. Keine Produktimplementierung beauftragt.

### D1-A – Zuschauer an tatsächlich belebten offenen Stadtorten

Offene Stadtplätze wie Straßen behandeln, Zuschauer aber nur bei plausibel tatsächlicher Belebung; kein automatischer Menschenandrang am verlassenen Platz. Gezielter Kampf unverändert, Flächenwirkung nach bestehender Mechanik. [ENT-129](../ideenregister/REGISTER.md#ent-129).

### D2-A – Alaric kann ausdrücklich selbst Wache halten

Bewusst gewähltes Wachbleiben und Beobachten, nicht jedes Warten, ermöglicht die vorhandene Wahrnehmungsprüfung. Wachende verzichten auf Erholung. Erfolg kann Hinterhalt verhindern und Vorbereitung verbessern, ohne garantierte Mindestdistanz oder First Strike; räumlich belegte Lage bleibt maßgeblich. [ENT-130](../ideenregister/REGISTER.md#ent-130).

### D3-B – Tatsächlich genutzter Wetterschutz bei Rast

Natürlicher oder baulicher Schutz und tatsächlich verwendetes Zelt/Plane können Wetterfolgen mindern. Besitz oder bloßer Ortsname allein ist kein sicherer Nutzungsbeleg. Aufbau kann Teil derselben Rast sein, kein Pflichtzug. Nur Wetter, nicht jedes Hindernis, wird dadurch nicht unterbrechend; Gefahr bleibt möglich. [ENT-131](../ideenregister/REGISTER.md#ent-131).

### D4-C – Gerüchte aus allen plausiblen Wissensquellen

Berufe wie Wirt, Händler, Gildenpersonal, Fährmann und Torwache bevorzugen, nicht als abschließende Zugangsliste. Andere Personen mit eigenem Erlebnis oder plausibler Informationskette ebenfalls zulassen. Nur tatsächlich öffentlich wahrnehmbare Teile eines Ereignisses, keine vollständigen Engine-Records, keine Privatkenntnis oder automatische Wissensbuchung. [ENT-132](../ideenregister/REGISTER.md#ent-132).

### D5-A – Offene Stadtorte über gespeichertes Merkmal klassifizieren

Kleines strukturiertes Merkmal für belegte offene/innere Orte; vorhandene Ortsarten, Tags und explizite Merkmale vor Namensheuristik. Fehlende Angabe ist nicht automatisch ein sicherer Innenraum; gesicherte Innenräume behalten Schutz. Verbraucher gezielt prüfen. [ENT-133](../ideenregister/REGISTER.md#ent-133).

### D6-A – Mechanische PULSE-Grundlage vor Ereignisausbau separat abnehmen

Paket 1 getrennt von Paket 2 implementieren und technisch abnehmen; Paket 2 mit C koordinieren. Keine Pflicht zu persönlichem Spieltest nach jedem Teilpaket; Buildreihenfolge übergreifend später festlegen. Durchgangsort nur bei belegter Unterwegs-Situation, Abschied am Start bleibt dort; belegte Weiterreise ohne künstlichen Pflichtzug, keine erfundene Ankunft. Halt nur bei echter Gefahr oder tatsächlicher Blockade mit neuer Spielerentscheidung, vor späteren Buchungen. [ENT-134](../ideenregister/REGISTER.md#ent-134).

### D7-C – Gildenwissen mit nachvollziehbarer öffentlicher oder direkter Quelle

Direkte belegte Berichte und plausibel verbreitete öffentliche Ereignisse der eigenen Siedlung können Folgeaufträge begründen; Öffentlichkeit, Informationsweg, verstrichene Zeit und Zuständigkeit beachten. Kandidat mit Herkunft, keine automatische Kenntnisbuchung der Thekenperson, keine geheimen Details. Gemeinsamer B/C-Hinweisplatz begrenzt nur zusätzliche Anregung, niemals natürliche NPC-Reaktion. Unveränderten Anlass nicht nach Ablauf der letzten acht Schlüssel wieder anbieten. [ENT-135](../ideenregister/REGISTER.md#ent-135).

### GPT-Präzisierungen

- **GPT-B-01:** Durchgangsort korrekt binden, Abschied bleibt am Startort; eindeutig erzählte Ankunft im bestehenden Pfad zuverlässig erfassen, keine Pflichtnachricht und keine erfundene Ankunft.
- **GPT-B-02:** Nur tatsächliche Blockade bzw. echte Gefahr hält an; passierbare Schwierigkeiten nicht. Engine entscheidet vor abhängigen Buchungen.
- **GPT-B-03:** Wache verbessert Erkennung und Vorbereitung, keine garantierte Mindestdistanz oder neue Eröffnungsaktion; tatsächliche Lage wahren.
- **GPT-B-04:** Ein zusätzlicher gemeinsamer Hinweis begrenzt nicht die Autonomie. Unveränderten Anlass auch nach acht anderen Hinweisen nicht automatisch wieder anbieten; abgeleitete Belegversion mit C abstimmen.
- **GPT-B-05:** Gerüchte nur aus öffentlich wahrnehmbaren Teilen eines Vorgangs ableiten, kein vollständiger Engine-Record und kein implizites Geheimwissen.

**Zusätzliche Abnahmefälle:** unbelebter Platz; gewöhnliches Warten vs. Wache; Zelt nur im Besitz vs. tatsächlich benutzt; passierbares vs. blockierendes Hindernis; nahe entdeckter Gegner; Startabschied und belegte Zielankunft; unveränderter Anlass nach mehr als acht Hinweisen; mehrere organische NPC-Reaktionen; private Details eines öffentlichen Kampfes; direkte und plausibel öffentliche Gildenquelle. Kalenderparameter mit G und gemeinsame Implementierungsreihenfolge bleiben gesondert zu klären.

---

## 13. Register und Pflege

- **Betroffene Einträge:**
  - WELT-01, WELT-02, WELT-03, WELT-05, WELT-06, WELT-11, WELT-12, WELT-15, WELT-19, WELT-20, WELT-21, WELT-22, QUEST-10
  - Entscheidungen ENT-57 bis ENT-68
- **Pflegeempfehlung:** Bei der nächsten Registerpflege jeweils `siehe` auf diesen Fachplan setzen. Der Umsetzungsstand bleibt „nicht umgesetzt“.
- **Neue Ideen:** Dieser Plan führt keine neuen Ideen ein. Die Detailfragen D1–D7 gehören nach ihrer Entscheidung als Präzisierung zu den bestehenden Einträgen.
- **Register:** D1–D7 und GPT-Präzisierungen sind nach Nutzerbestätigung in den oben verlinkten ENT-Einträgen erfasst. Umsetzungsstatus unverändert.

---

<a name="dungeon-quest-gegenreview-schnittstelle"></a>

## Ergänzung 01.12.2026 – bestätigter Dungeon-/Quest-Gegenreview

[Maßgeblicher Gegenreview und Nutzerentscheidungen](AVERETH_FABLE_REVIEW_DUNGEONS_QUESTS_EREIGNISARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-dungeon-quest-review) · [ENT-344](../ideenregister/REGISTER.md#ent-344)–[ENT-353](../ideenregister/REGISTER.md#ent-353). Die folgenden Anforderungen sind für die spätere Umsetzung dieses Plans verbindliche Präzisierungen, keine zusätzliche Produktfreigabe. Die laufende .280-Arbeit nach Nutzerangabe zuerst an ihrem tatsächlichen Stand abgleichen; keine parallelen Produktwrites, keine Wiederholung bereits behobener Fälle.

**Paket 1 / laufender Reise-Restauftrag (ENT-311):** B1–B3 und GPT-DQ-04 gehören an die Schnittstelle der autoritativen GO-Etappe, nicht an einen neuen PULSE-Wurf. Auf bekannten Dungeonwegen den ersten tatsächlichen Halt (Begegnung am belegten Abschnitt oder auslösende Falle) in Wegreihenfolge ermitteln. Kein Reservieren, Würfeln, Ankommen oder Ausführen späterer Schritte hinter dem Halt. Vorherige sichere Abschnitte kompakt durchlaufen, Ausweichen an Falle erlaubt Fortsetzung; Eintritt/Tor/Siegel, legitime Heimlichkeit und wandernde Minions erhalten. Die konkrete Etageninstanz und Rückkehr bestehender Individuen sind Dungeon-Grundlage (B1–B3/B5/R8), siehe Fachplan D und E. Die offene Reise-/PULSE-Korrektur .280 nicht um einen konkurrierenden eigenen Reisehandler erweitern; falls bereits abgeschlossen, fokussierten Folgeauftrag vor Dungeontest vorsehen.

**Abnahme:** Hin- und Rückweg mit erneuerter Begegnung und Falle davor/dahinter, erfolgreiche Fallenprobe, echter Halt und nachfolgender Befehl, kombinierte Überland-/Dungeonreise; keine neue Chance, keine zusätzliche Pflichtnachricht, keine ungefragte Attacke. R9/Verteilung weiter beobachten.
