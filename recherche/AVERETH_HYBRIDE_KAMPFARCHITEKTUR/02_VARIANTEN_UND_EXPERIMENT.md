# 02 · Varianten, Auswahlfrage und das Experiment „Kampfregie“

[← Übersicht](README.md) · Code: Branch `experiment/hybrid-combat-architecture` @ `796b7155` (Basis `8a79798b`, .302)

---

## 1. Die drei Konzepte

| | A · mechanisch | B · hybrid | C · erzählt (heute) |
|---|---|---|---|
| **Kampfrunde** | Engine + Bühne + Quittung | Engine + Bühne + Quittung, **Erzählung an Wendepunkten** | Engine + Bühne + Erzählung je Eingabe |
| **N/X je Kampf** | 0, ausgenommen eigene Worte, Tod, Entwicklung | 1 (meist das Ende) bis wenige | 1 je Eingabe |
| **Spielerfreiheit** | eigene Worte öffnen die Erzählung | eigene Worte öffnen die Erzählung; Schalter „Runde erzählen“ | voll |
| **Welt aus X** | nur bei erzählten Ausnahmen | an Wendepunkten und am Kampfende | jede Runde |
| **Genre-Vorbild** | Dragon Quest, Pokémon, Darkest Dungeon (Vorlagenzeilen und Bühne) | Pillars/Pathfinder (Auto-Pause), Persona (Hold-up-Fenster), Pokémon-Meilensteine | Tabletop-Spielleiter je Zug |

C bleibt als Variante erhalten. Die Kampfregie lässt `narrated` unverändert und macht es zur Vorgabe, in der Engine wie im Experimentierbuild.

Zwischen B und C liegt eine engere Spielart von B, **B′ · `hybrid_strict`**: lokal nur, wenn Alaric allein gegen Kreaturen ohne eigenen Kopf kämpft. Das ist genau der Umfang, den der Nutzer für einen ersten Versuch freigegeben hat (N3, AP-13, U34-07): Gefährten, Personen, humanoide Gegner sowie jede Flucht oder Verfolgung werden erzählt.

## 2. Wer entscheidet, wann erzählt wird?

Geprüft wurden vier Wege:

| Weg | Urteil | Grund |
|---|---|---|
| **Modell fragt** (Router, Vorklassifikation) | **ausgeschlossen** | ENT-471 „Keine Modellfrage zur Wahl des Antwortwegs“; H-07; kostet selbst einen Aufruf |
| **Textheuristik** (Wortlisten, Großschreibung, Dialogzeichen) | **ausgeschlossen** | ENT-27/TECH-06; Auftrag „keine wachsende Sammlung von Wortlisten und Sonderfällen“ |
| **nur Spielerwahl je Runde** | zu wenig | Der Spieler weiß vor der Runde nicht, dass der Boss gleich unter die Hälfte fällt oder der Begleiter zu Boden geht. Ein Knopf, den man jede Runde bedienen muss, widerspricht KANON l.85 („Keine zusätzlichen Pflichtbestätigungen, künstlichen Zwischenschritte …“). |
| **nur Automatik** | zu wenig | Die Automatik nimmt dem Spieler das letzte Wort darüber, wann ihm eine Szene wichtig ist. |

**Gewählt wird eine dreistufige Lösung ohne Modell und ohne Text:**

1. **Der Spieler wählt den Grundmodus** in den Einstellungen: `narrated`, `hybrid`, `hybrid_strict` oder `mechanical`.
2. **Die Engine erkennt Wendepunkte (Beats)** deterministisch, und zwar nur aus gebuchten Daten:
   - Seiten, HP-Anteile, besiegt, geflohen, kapituliert
   - Typ elite/boss, Sapienz bzw. Ansprechbarkeit, Neuankömmlinge, Entwicklung, Kampfende
3. **Der Spieler übersteuert in jeder Runde**, und zwar mit zwei Wegen:
   - **Eigene Worte** (Freitext, HUD mit eigenem Text) erzählen immer.
   - Der Schalter **„Runde erzählen“** im Composer erzählt auch ohne eigenen Text. Er gilt nur für diese eine Sendung.

Dabei wird der Text nicht gelesen.
- Ob eigene Worte vorliegen, folgt aus der Struktur der Eingabe: `mode`, `generated` und `text === label` setzt der Composer selbst, wenn er den Satz erzeugt.
- Was der Spieler schreibt, wird nicht klassifiziert. **Jede** Abweichung vom erzeugten Satz gilt als eigene Worte.

## 3. Varianten im Offline-Replay

Grundlage sind die archivierten Kampfeingaben aus II-B und den persönlichen Fixtures. Zahlen siehe [03](03_MESSUNGEN.md).

**Situationslisten aus der ersten Messrunde (R7)** [geschätzt aus Aufzeichnungen]:
- **A1:** keine N/X auf Start und Mitte; am Ende eine Erzählung.
- **A2:** wie A1, plus X am Ende.
- **B1:** N/X bei Start, Ende, Freitext, Flucht, elite/boss.
- **B2:** B1 plus Gruppen und humanoide Gegner.
- **B3:** B1 ohne reinen Kampfstart.

Ergebnis: **B1/B2 sparen fast nichts** (5 % bzw. 2 % der Kampfmodellzeit in II-B). Die archivierten Kämpfe sind sehr kurz (Median 2 Eingaben, 43–50 % Ein-Zug-Kämpfe), fast jeder Kampfzug ist also Start oder Ende.

**Die Kampfregie fragt deshalb nicht nach der Lage des Zugs, sondern nach dem Ereignis in der Runde.**
- Ein Kampfstart gegen Bestien ist kein Wendepunkt. Ein Kampfstart gegen Ansprechbare ist einer.
- Das Kampfende ist im Hybridmodus immer einer, im mechanischen Modus nur bei Tod oder Entwicklung.
- Die Eröffnungsrunde wird gegen den Kampf bei voller Stärke gemessen (`baseline`: alle Kämpfer bei `max_hp`). Fallen in ihr schon drei von vier Gegnern, ist das ein Wendepunkt (`last`).
- Die tatsächlichen HP vor dem Kampf liest die Regie **nicht**. Wer schon an oder unter der jeweiligen Schwelle in einen Kampf geht (Alaric und Gefährten 25 %, Elite- und Boss-Gegner 50 %, Ansprechbare 50 %/25 %), löst `peril`, `ally_peril`, `champion` oder `hurt` deshalb schon in der Eröffnung aus, auch wenn in ihr nichts geschieht (Test `kampfregie.test.js`; Folgearbeit [05 §5](05_ZIELARCHITEKTUR.md#5-folgearbeiten-nach-priorität)).

## 4. Verworfene oder zurückgestellte Alternativen

| Alternative | Status | Grund |
|---|---|---|
| **Auto-Resolve / Runden-Warteschlange** („kämpfe bis zum Ende“) | zurückgestellt | ENT-465 „eine Eingabe höchstens eine Buchung“, Kanon §10 l.375 „Keine autonomen freiwilligen PC-Handlungen“. Die Engine könnte es (ein Kampf in 26 ms), aber das braucht eine eigene Nutzerentscheidung. |
| **Sammel-Erzählung + Sammel-Extraktion am Kampfende** (A2) | als Modus `mechanical` + Ende enthalten | Die Kampfregie erzählt das Ende im Hybridmodus ohnehin. Eine Extraktion über mehrere Antworten würde den Ereignisvertrag „eine Antwort, ein Record“ brechen (R3 §7.6). |
| **Bark-/Einzeiler-Bank** (Darkest Dungeon, Hades) | zurückgestellt | Vorlagentexte wären neue Sonderfälle; eine LLM-Bank wäre eine neue Modellrolle (KANON l.20). Die Bühne zeigt die Ergebnisse bereits. |
| **Deterministische Moral** (Gegner geben auf, fliehen) | **nicht gebaut** | ENT-28 und Kanon l.375 verwerfen Temperament- und Fluchtschleifen. C2-F3 hat die deterministische Antwort auf Kapitulationsangebote nicht empfohlen und den heutigen Stand bewusst beibehalten (Problemliste l.465). Im Experiment wird ein ansprechbarer Gegner, der schwer verletzt ist, nur **erzählt** (Beat `talker`, neutraler Text „is badly hurt“). Ob er aufgibt, entscheidet weiterhin der Erzähler, und X bucht es. |
| **Kurze Kampferzählung** (Längenvorgabe 80–120 Wörter) | offen, orthogonal | Spart nach der Steigung aus 01 §5 (110–127 ms/Wort) grob 15–18 s je erzähltem Zug (≈ 240 → 100 Wörter; R4 §5.3 schätzte für 220 → 100 Wörter grob 10–13 s). Ohne echte Antworten nicht beurteilbar → [Naturtest](07_ENTSCHEIDUNGEN_UND_INTEGRATION.md#4-plan-für-den-gemeinsamen-naturtest). |
| **Hintergrund-Erzählung** parallel zur nächsten Runde | verworfen | Featherless läuft strikt seriell (4/4 Einheiten). Dazu kommen Revisionsfragen. |
| **X-lite im Kampf** (kleineres Schema) | verworfen | C2-F2: Die Latenz von X hängt an der Ausgabelänge, nicht am Prompt. `compact` ist gemessen ohne Gewinn (KMA/02). |
| **Synthetische Antwortnachricht** statt Systempanel (Swipe = „jetzt erzählen“) | Folgearbeit | eleganter für „nachträglich erzählen“, berührt aber `processReplyAny`, `lastReplyIndex` und die Prompt-Historie. Siehe [05 §5](05_ZIELARCHITEKTUR.md#5-folgearbeiten-nach-priorität). |


## 5. Das Experiment „Kampfregie“

### 5.1 Ablauf

Mit `combatNarration` = `hybrid`, `hybrid_strict` oder `mechanical`:

```
HUD-Kampfaktion (ohne eigene Worte)
  └─ prepareGenerationAsync → executeMappedTurn → runCombat                     (unverändert)
       └─ nur bei einem Kampf-Outcome:
          combatCue(before, after, record, input, mode, stage, content)          (neu, 1–4 ms)
            ├─ lokal:    r.command = {panels:[Quittung], llm:null}               → bestehender Panel-Pfad:
            │            r.combat_local = {v, mode, reason, beats, ms}              kein N, kein X, Bühne narrated=false
            └─ erzählt:  r.combat_cue = {v, mode, reason, beats}                 → normaler Zug (N, X unverändert)
                         (nur wenn Beats den Zug tragen; aus anderen Gründen erzählte Züge: kein combat_cue)
                          host.turnBlock: combat_since = untoldRounds(…) + Beats → Engine-Block des Erzählers
```

- **Die Engine entscheidet nur, *wann* erzählt wird.** *Was* geschieht, wie Gegner reagieren und ob jemand aufgibt, bestimmt an erzählten Zügen weiterhin der Erzähler, und X bucht es wie heute.
- **Die Kehrseite:** In einer lokalen Runde kann auch niemand spontan handeln. Flucht, Kapitulation, Abwarten und das Eingreifen eines Helfers entstehen auf dem HUD-Pfad aus einer Absicht, die X aus der Prosa liest (`combat.js:1137–1147`, `world.js:2549–2557`). Ohne sie handelt die Engine nur in zwei Fällen von selbst: Ein sapienter Gegner, der weder verletzt noch feindselig ist, hält sich zurück (`combat.js:1130–1131`); eine begonnene Flucht setzt sich fort (`combat.js:1136`). Dazu folgen Alarics Gefährten seinem HUD-Befehl „Gemeinsamer Rückzug“ (`combat.js:1304–1313`). Sonst kämpft ein Gegner zwischen zwei Wendepunkten weiter, bis die Engine ihn besiegt oder der nächste erzählte Zug kommt ([06](06_KOMPONENTEN_RISIKEN_GRENZEN.md), [07 E5](07_ENTSCHEIDUNGEN_UND_INTEGRATION.md)).
- **An einem erzählten Zug ändert sich nichts außer dem Engine-Block.** X läuft (ENT-260). Firewall, Verhandlung und Revisionen bleiben unverändert.
- **Lokale Runden** nutzen ausschließlich den vorhandenen Panel-Pfad von Gilde und Handel. Es gibt keinen neuen Speicher, keinen neuen Nachrichtentyp und keinen neuen Revisionsweg.

### 5.2 Gründe, aus denen erzählt wird (Reihenfolge)

| Grund | Bedingung |
|---|---|
| `mode` | Modus `narrated` (Produktverhalten) |
| `own_words` | keine HUD-Eingabe, eigener Text oder Schalter „Runde erzählen“ |
| `no_round` | kein Kampf-Outcome, Kampf nicht begonnen, Aktion unzulässig ohne gespielte Runde |
| `refused` | Alarics Aktion war unzulässig, die übrigen Kämpfer haben aber gehandelt |
| `no_fight` | weder vorher noch nachher ein Kampf |
| `no_stage` | Hybridmodi ohne aktive Bühne (klassische Ansicht): Ohne Film soll keine Runde nur als Systempanel erscheinen |
| `system` | Befehl, Aktionsfehler, Zielfrage, verweigerte Phase, Party-Aufruf |
| `negotiation` | Verhandlung vorher oder nachher offen, Verhandlungsergebnis, Party-Antwort |
| `empty` | keine Records und kein Ende |
| `growth` / `always` | Beat mit Gewicht `always`: Entwicklung gebucht oder angeboten (Forge-Bezug, wie heute erzählt), **Alarics Tod** |
| `beat` | (hybrid, hybrid_strict) mindestens ein Beat mit Gewicht `beat` |
| `scope` | (nur hybrid_strict) mindestens ein Beat mit Gewicht `scope` |

Sonst bleibt die Runde lokal. Der Modus legt nur fest, welche Gewichte erzählt werden (`TOLD`):

| Modus | erzählte Gewichte |
|---|---|
| `mechanical` | `always` |
| `hybrid` | `always`, `beat` |
| `hybrid_strict` | `always`, `beat`, `scope` |

### 5.3 Beat-Register (`BEATS` in `combat_director.js`)

Die drei Regie-Modi (`hybrid`, `hybrid_strict`, `mechanical`) berechnen dieselben Beats; `narrated` und Züge, die schon aus einem früheren Grund (§5.2) erzählt werden, berechnen keine. Eine lokale Runde speichert die Beats ohne `scope` in `r.combat_local.beats` (der Cue führt sie als `seen`). In der Eröffnungsrunde ist der Vergleichsstand der Kampf bei voller Stärke (§3).

| Beat | Gewicht | Feuert, wenn … (nur gebuchte Daten) |
|---|---|---|
| `closing` | `beat`; bei `pc_dead` `always` | `outcome.ended` |
| `opening` | `beat` | ein Kampf beginnt und `negotiators(after)` ist nicht leer, es sind also ansprechbare Gegner beteiligt |
| `cast` | `beat` | ein Kämpfer kommt außerhalb der Eröffnung neu hinzu (`joined`), entkommt (`escaped`), kapituliert (`surrendered`), legt nach Bedingungen die Waffen nieder (`stood_down`) oder wechselt die Seite (`turned`) |
| `ally` | `beat` | ein Verbündeter fällt (`ally_down`, nur bei 0 HP oder besiegt, nicht bei Flucht) oder unterschreitet 25 % HP (`ally_peril`) |
| `peril` | `beat` | Alaric unterschreitet 25 % HP |
| `talker` | `beat` | ein ansprechbarer Gegner unterschreitet 50 % oder 25 % HP (`hurt`), oder ein Kamerad scheidet aus, während Ansprechbare stehen (`turning`). Der Text ist neutral („X is badly hurt“, „X escaped; Y still stands“) und nennt keine Reaktion. |
| `champion` | `beat` | elite/boss unterschreitet 50 % HP oder fällt |
| `last` | `beat` | der letzte Gegner einer Gruppe von mehr als einem |
| `growth` | `always` | Entwicklung gebucht oder angeboten |
| `company` | `scope` | Gefährten kämpfen an Alarics Seite |
| `minds` | `scope` | ein Gegner mit eigenem Kopf: Personenbogen, sapiente Kreatur oder humanoider Anker |
| `flight` | `scope` | Flucht, Sprint Alarics, fliehende oder entkommene Kämpfer, `pc_escaped` |

- **Erweiterung:** Eine neue Mechanik, die erzählt werden soll (Boss-Phase, Verstärkung, Umgebungswirkung, Gegnerrolle), bekommt **einen** Eintrag mit einer Testfunktion über gebuchte Daten und einem Gewicht. Der restliche Pfad ändert sich nicht.
- **Grenze der Erweiterbarkeit:** Die Gründe vor den Beats (§5.2) lesen Felder des Runtime-Records (`command`, `action_error`, `target_question`, `own_phase_refused`, `party_call(s)`) sowie Verhandlungszustand und Outcome (`encounter.negotiation`, `negotiation_result`, `party_answer`). Ein neues Feld dieser Art bleibt lokal, solange es dort nicht nachgetragen ist ([08](08_PRUEFUNG.md), C9).
- **Schwellen** stehen zentral in `THRESHOLDS` (25 %, 50 %/25 %, 50 %). Ihre Wahl ist eine Spielgefühl-Frage für den Naturtest, kein Balancing.
- Stufenaufstiege sind **kein** `always`-Beat. Im Hybridmodus fallen sie mit dem erzählten Kampfende zusammen; im mechanischen Modus erscheinen sie im Block `combat_since` des nächsten erzählten Zugs ([07 E13](07_ENTSCHEIDUNGEN_UND_INTEGRATION.md)).

### 5.4 Anschluss an die Erzählung: `combat_since`

- **Quelle:** Die nicht erzählten Runden seit der letzten erzählenden Antwort liest `untoldRounds` aus den Records (`r.combat_local`). Antworten auf `#system`-Fragen und leere Antworten zählen nicht als Erzählung, die Runden davor gehen also nicht verloren. `combatSinceBlock` macht daraus einen kompakten Block.
- **Registrierung:** Der Block ist als Kontextquelle registriert (`context_sources.js`: Klasse P, Kappe 420 Tokens, zwischen `chronicle` und `resolved`). Er hält die Kappe ein, solange die Kampfenden hineinpassen: Erst stehen weniger Runden einzeln, dann werden weniger Schlagabtausche aufgeführt. **Kampfenden** (Schicksale, XP, Stufen, PP, Sonderbelohnung, Beute) werden nie gekürzt. Mehrere lokal beendete Kämpfe zwischen zwei Antworten (nur `mechanical`) können die Kappe deshalb überschreiten (im Versuch mit zusammengesetzten Records: zweimal s09 414 Tokens, s07 + s09 474, zweimal s07 535). Die Kontextpackung kürzt den Block nicht, sie meldet die Überschreitung nur (`overCap`). Systemanfragen erhalten den Block nicht.
- **Schaden** steht als tatsächlich verlorene HP; was eine Barriere abfing, steht dahinter („Ossen 27 (+60 absorbed)“).
- **Mehrere Kämpfe** zwischen zwei Antworten erhalten je einen Abschnitt („Fight 1:“, „Fight 2:“), jeder mit seinem eigenen Ende.
- **Beispiel 1** aus der Sandbox-Probe, Boss-Kampf s07 im Hybridmodus (Runde 1 lokal, Runde 2 erzählt wegen `champion`):

```
COMBAT SINCE THE LAST REPLY — one turn of his (rounds 1–2), resolved by the engine and already shown on the stage;
no reply has told them (binding: these steps, this damage in HP lost († dead) and no others; fold them into one or
two sentences as what has happened, never again blow by blow, then go on with this turn):
- R1: Ossuary Lord sprints closer · Alaric Flame Lance -> Ossuary Lord 161 (MP 451->437) · Ossen Flame Lance -> Ossuary Lord 107
- R2: Ossuary Lord moves closer · Ossuary Lord Rending claws -> Ossen 89
COMBAT BEAT (why this round is told; no order): Ossuary Lord (boss) is badly hurt. How those involved take it is the
narrator's to show, within the resolved steps.
```

- **Beispiel 2**, derselbe Boss-Kampf s07 im mechanischen Modus, Alaric aber jede Runde mit Basic Attack (5 Eingaben, keine Entwicklung; `werkzeuge/drive.mjs mechanical s07_kampf:75:mage.basic_attack`), ganz lokal bis zum Ende. Mit Flame Lance wie in Beispiel 1 wird Runde 3 wegen `growth` erzählt ([04](04_SPIELGEFUEHL_UND_SPIELERFREIHEIT.md)). Der nächste erzählte Zug erhält (361 Tokens):

```
COMBAT SINCE THE LAST REPLY — 5 turns of his (rounds 1–5), resolved by the engine and already shown on the stage; …
tell the end of the fight and its aftermath briefly):
- R1–3 in short: Alaric -> Ossuary Lord 219, Ossen -> Ossuary Lord 205, Ossuary Lord -> Ossen 89, Ossuary Lord -> Alaric 75
- R4: Ossuary Lord Rending claws -> Ossen 51 † · Alaric Basic Attack -> Ossuary Lord 83
- R5: Ossuary Lord Rending claws -> Alaric 88 · Alaric Basic Attack -> Ossuary Lord 33 †
- The fight ENDED in these rounds (no reply has told its end): Ossuary Lord dead, Ossen dead; Alaric 61/275 HP (badly
  wounded); +3610 XP (encounter pool 3610 XP: Alaric 3610); LEVEL UP -> Level 21, Level 22 (+5 free Stat Points each;
  resources are not refilled); Skill Proficiency Basic Attack +18 PP.
- SPECIAL REWARD (engine-booked, already in his pack; no new find): …
- LOOT (automatic at the fight's end, already in his pack; it took no time; no new find): Return Stone, E-Rank Ghoul Lord Claw ×1, …
```

- **Faltung:** Ältere Runden werden auf „wer an wen wie viel“ verdichtet, nach Schaden sortiert; Gefallene, Flucht, Kapitulation, Seitenwechsel und Gegenstände bleiben als Notiz erhalten. Die letzten Runden stehen einzeln (bis zu vier, unter Budgetdruck weniger).
- **Rolle der Beat-Zeile:** Sie begründet die Erzählung, ist aber **keine Anweisung**. Was die Beteiligten tun, bleibt beim Erzähler, „within the resolved steps“. Beats mit Gewicht `scope` stehen nicht in der Zeile; sie beschreiben nur den Umfang, keinen Moment.

### 5.5 Bedienung

- **Einstellung** „Kampfregie“: Erzählt (jede Runde, Standard) · Hybrid · Hybrid eng (N3: allein gegen Kreaturen) · Mechanisch. Der Tooltip beschreibt jeden Modus mit seinen Ausnahmen. Ohne gespeicherten Schlüssel gilt `narrated`, auch für bestehende Profile.
- **Bühne:** Die beiden Hybridmodi gelten nur bei aktiver Bühne. In der klassischen Ansicht wird jede Runde erzählt (`no_stage`). Der mechanische Modus läuft auch ohne Bühne, dann nur als Systempanel.
- **Composer:** Der Schalter „Runde erzählen“ erscheint nur bei einem Kampfentwurf und in den Modi hybrid, hybrid_strict und mechanisch. Er setzt sich nach jeder Sendung zurück. Screenshot: [bilder/kr-hybrid-r1-draft.jpg](bilder/kr-hybrid-r1-draft.jpg).
- **Lokale Runde:** Die Spielernachricht wird wie bei Gilde und Handel ausgeblendet (`is_system`), dazu kommen Systempanel, Bühnenfilm, Turn-Card und Belohnungsplakette.
- **Swipe, Continue, Regenerate:** Swipe und Continue auf das Panel tun nichts (`abort`), wie bei Gilde und Handel. Regenerate löscht in SillyTavern das Panel; die Engine erkennt das und postet dasselbe Panel erneut, ohne neue Buchung und ohne Modellaufruf.

### 5.6 Umfang

| Datei | Änderung |
|---|---|
| `src/v4/combat_director.js` | **neu**, 297 Zeilen (Regie, Beats, Quittung, `combat_since`) |
| `src/v4/runtime.js` | +20/−2 Zeilen im HUD-Zweig nach `executeMappedTurn` und bei Regenerate |
| `src/host.js`, `src/context.js`, `src/context_sources.js` | +18 Zeilen (letzte erzählende Antwort, Block berechnen, einfügen, registrieren) |
| `index.js`, `src/ui/stage/frame.js` | Einstellung, Tooltip, Bühnenstatus an die Engine |
| `src/action_composer.js`, `frame.css`, `style.css` | Schalter „Runde erzählen“ |
| `tests/v4/kampfregie.test.js` | **neu**, 11 Tests (329 Zeilen) |
| `tests/v4/r281_context_register.test.js` | neue Quelle in der festgenagelten Reihenfolge |
| `tools/st_live/kampfregie_probe.mjs` | **neu**, isolierte SillyTavern-Probe mit Mock-Antworten (17 Prüfungen) |

- Anbindung außerhalb von Modul, Tests und Werkzeugen: 59 eingefügte Zeilen (eine davon leer, 14 Kommentarzeilen, 44 Codezeilen); 6 Zeilen geändert.
- **Unverändert:** Kampfwerte, Klassenbalance, Fortschrittskurven, Engine-Regeln, Extractor, Firewall, Verhandlung, Bühne (Film), Persistenz und Revisionen.
- **Nicht angefasst:** Handelsforschung und selektive Kontextübernahme. Der Branch zweigt von `8a79798b` ab und berührt keine Handels- oder Kontext-Branches.
