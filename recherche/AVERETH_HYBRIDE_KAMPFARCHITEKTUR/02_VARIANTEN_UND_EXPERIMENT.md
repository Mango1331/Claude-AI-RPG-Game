# 02 · Varianten, Auswahlfrage und das Experiment „Kampfregie“

[← Übersicht](README.md) · Code: Branch `experiment/hybrid-combat-architecture` (Basis `8a79798b`, .302)

---

## 1. Die drei Konzepte

| | A · mechanisch | B · hybrid | C · erzählt (heute) |
|---|---|---|---|
| **Kampfrunde** | Engine + Bühne + Quittung | Engine + Bühne + Quittung, **Erzählung an Wendepunkten** | Engine + Bühne + Erzählung je Eingabe |
| **N/X je Kampf** | 0, ausgenommen eigene Worte, Tod, Entwicklung | 1 (meist das Ende) bis wenige | 1 je Eingabe |
| **Spielerfreiheit** | eigene Worte öffnen die Erzählung | eigene Worte öffnen die Erzählung; Schalter „Runde erzählen“ | voll |
| **Welt aus X** | nur bei erzählten Ausnahmen | an Wendepunkten und am Kampfende | jede Runde |
| **Genre-Vorbild** | Dragon Quest, Pokémon, Darkest Dungeon (Vorlagenzeilen und Bühne) | Pillars/Pathfinder (Auto-Pause), Persona (Hold-up-Fenster), Pokémon-Meilensteine | Tabletop-Spielleiter je Zug |

C bleibt als Variante erhalten. Die Kampfregie lässt `narrated` unverändert und macht es zur Engine-Vorgabe.

## 2. Wer entscheidet, wann erzählt wird?

Geprüft wurden vier Wege:

| Weg | Urteil | Grund |
|---|---|---|
| **Modell fragt** (Router, Vorklassifikation) | **ausgeschlossen** | ENT-471 „Keine Modellfrage zur Wahl des Antwortwegs“; H-07; kostet selbst einen Aufruf |
| **Textheuristik** (Wortlisten, Großschreibung, Dialogzeichen) | **ausgeschlossen** | ENT-27/TECH-06; Auftrag „keine wachsende Sammlung von Wortlisten und Sonderfällen“ |
| **nur Spielerwahl je Runde** | zu wenig | Der Spieler weiß vor der Runde nicht, dass der Boss gleich wankt oder der Begleiter fällt. Ein Knopf, den man jede Runde bedienen muss, widerspricht KANON l.85 („Keine zusätzlichen Pflichtbestätigungen, künstlichen Zwischenschritte …“). |
| **nur Automatik** | zu wenig | Die Automatik nimmt dem Spieler das letzte Wort darüber, wann ihm eine Szene wichtig ist. |

**Gewählt wird eine dreistufige Lösung ohne Modell und ohne Text:**

1. **Der Spieler wählt den Grundmodus** in den Einstellungen: `narrated`, `hybrid` oder `mechanical`.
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

## 4. Verworfene oder zurückgestellte Alternativen

| Alternative | Status | Grund |
|---|---|---|
| **Auto-Resolve / Runden-Warteschlange** („kämpfe bis zum Ende“) | zurückgestellt | ENT-465 „eine Eingabe höchstens eine Buchung“, Kanon §10 l.375 „Keine autonomen freiwilligen PC-Handlungen“. Die Engine könnte es (ein Kampf in 26 ms), aber das braucht eine eigene Nutzerentscheidung. |
| **Sammel-Erzählung + Sammel-Extraktion am Kampfende** (A2) | als Modus `mechanical` + Ende enthalten | Die Kampfregie erzählt das Ende im Hybridmodus ohnehin. Eine Extraktion über mehrere Antworten würde den Ereignisvertrag „eine Antwort, ein Record“ brechen (R3 §7.6). |
| **Bark-/Einzeiler-Bank** (Darkest Dungeon, Hades) | zurückgestellt | Vorlagentexte wären neue Sonderfälle; eine LLM-Bank wäre eine neue Modellrolle (KANON l.20). Die Bühne zeigt die Ergebnisse bereits. |
| **Deterministische Moral** (Gegner geben auf, fliehen) | **nicht gebaut** | C2-F3 abgelehnt, ENT-28. Im Experiment wird ein ansprechbarer Gegner, der wankt, nur **erzählt** (Beat `wavering`). Ob er aufgibt, entscheidet weiterhin der Erzähler, und X bucht es. |
| **Kurze Kampferzählung** (Längenvorgabe 80–120 Wörter) | offen, orthogonal | Spart ≈ 10–13 s je erzähltem Zug (R4 §5.3). Ohne echte Antworten nicht beurteilbar → [Naturtest](07_ENTSCHEIDUNGEN_UND_INTEGRATION.md#4-plan-für-den-gemeinsamen-naturtest). |
| **Hintergrund-Erzählung** parallel zur nächsten Runde | verworfen | Featherless läuft strikt seriell (4/4 Einheiten). Dazu kommen Revisionsfragen. |
| **X-lite im Kampf** (kleineres Schema) | verworfen | C2-F2: Die Latenz von X hängt an der Ausgabelänge, nicht am Prompt. `compact` ist gemessen ohne Gewinn (KMA/02). |
| **Synthetische Antwortnachricht** statt Systempanel (Swipe = „jetzt erzählen“) | Folgearbeit | eleganter für „nachträglich erzählen“, berührt aber `processReplyAny`, `lastReplyIndex` und die Prompt-Historie. Siehe [05 §5](05_ZIELARCHITEKTUR.md#5-folgearbeiten-nach-priorität). |

## 5. Das Experiment „Kampfregie“

### 5.1 Ablauf

Mit `combatNarration` = `hybrid` oder `mechanical`:

```
HUD-Kampfaktion (ohne eigene Worte)
  └─ prepareGenerationAsync → executeMappedTurn → runCombat                     (unverändert)
       └─ combatCue(before, after, record, input, mode)                          (neu, 1–3 ms)
            ├─ lokal:    r.command = {panels:[Quittung], llm:null}               → bestehender Panel-Pfad:
            │            r.combat_local = {v, mode, reason, beats?, ms}             kein N, kein X, Bühne narrated=false
            └─ erzählt:  r.combat_cue = {v, mode, reason, beats}                 → normaler Zug (N, X unverändert)
                          host.turnBlock: combat_since = untoldRounds(…) + Beats → Engine-Block des Erzählers
```

- **Die Engine entscheidet nur, *wann* erzählt wird.** *Was* geschieht, wie Gegner reagieren und ob jemand aufgibt, bestimmt an erzählten Zügen weiterhin der Erzähler, und X bucht es wie heute.
- **An einem erzählten Zug ändert sich nichts außer dem Engine-Block.** X läuft (ENT-260). Firewall, Verhandlung und Revisionen bleiben unverändert.
- **Lokale Runden** nutzen ausschließlich den vorhandenen Panel-Pfad von Gilde und Handel. Es gibt keinen neuen Speicher, keinen neuen Nachrichtentyp und keinen neuen Revisionsweg.

### 5.2 Gründe, aus denen erzählt wird (Reihenfolge)

| Grund | Bedingung |
|---|---|
| `mode` | Modus `narrated` (Produktverhalten) |
| `own_words` | keine HUD-Eingabe, eigener Text oder Schalter „Runde erzählen“ |
| `no_round` | kein Kampf-Outcome, Kampf nicht begonnen, Aktion unzulässig |
| `no_fight` | weder vorher noch nachher ein Kampf |
| `system` | Befehl, Aktionsfehler, Zielfrage, verweigerte Phase, Party-Aufruf |
| `negotiation` | Verhandlung vorher oder nachher offen, Verhandlungsergebnis, Party-Antwort |
| `empty` | keine Records und kein Ende |
| `growth` / `always` | Beat mit `always`: Entwicklung gebucht oder angeboten (Forge-Bezug, wie heute erzählt), **Alarics Tod** |
| `beat` | (nur hybrid) mindestens ein Beat |

Sonst bleibt die Runde lokal.

### 5.3 Beat-Register (`BEATS` in `combat_director.js`)

| Beat | Feuert, wenn … (nur gebuchte Daten) |
|---|---|
| `closing` | `outcome.ended`; bei `pc_dead` mit `always` |
| `opening` | ein Kampf beginnt und `negotiators(after)` ist nicht leer, es sind also ansprechbare Gegner beteiligt |
| `cast` | ein Kämpfer kommt neu hinzu (`joined`), entkommt (`escaped`) oder kapituliert (`surrendered`) |
| `ally` | ein Verbündeter fällt (`ally_down`) oder unterschreitet 25 % HP (`ally_peril`) |
| `peril` | Alaric unterschreitet 25 % HP |
| `wavering` | ein ansprechbarer Gegner unterschreitet 50 % HP, oder ein Kamerad fällt, während Ansprechbare stehen (`turning`) |
| `champion` | elite/boss unterschreitet 50 % HP oder fällt |
| `last` | der letzte Gegner einer Gruppe von mehr als einem |
| `growth` | Entwicklung gebucht oder angeboten (`always`) |

- **Erweiterung:** Eine neue Mechanik, die erzählt werden soll (Boss-Phase, Verstärkung, Umgebungswirkung, Gegnerrolle), bekommt **einen** Eintrag mit einer Testfunktion über gebuchte Daten. Der restliche Pfad ändert sich nicht.
- **Schwellen** stehen zentral in `THRESHOLDS` (25 %/50 %). Ihre Wahl ist eine Spielgefühl-Frage für den Naturtest, kein Balancing.

### 5.4 Anschluss an die Erzählung: `combat_since`

- **Quelle:** Die nicht erzählten Runden seit der letzten Antwort liest `untoldRounds` aus den Records (`r.combat_local`). `combatSinceBlock` macht daraus einen kompakten Block.
- **Registrierung:** Der Block ist als Kontextquelle registriert (`context_sources.js`: Klasse P, Kappe 420 Tokens, zwischen `chronicle` und `resolved`).
- **Beispiel** aus der Sandbox-Probe, Boss-Kampf s07:

```
COMBAT SINCE THE LAST REPLY — one turn of his (rounds 1–2), resolved by the engine and already shown on the stage;
no reply has told them (binding: these steps, this damage († defeated) and no others; fold them into one or two
sentences as what has happened, never again blow by blow, then go on with this turn):
- R1: Ossuary Lord sprints 2 → 1 → 0 · Alaric Flame Lance -> Ossuary Lord 161 (MP 451->437) · Ossen Flame Lance -> Ossuary Lord 107
- R2: Ossuary Lord moves 0 → -1 · Ossuary Lord Rending claws -> Ossen 89
COMBAT BEAT (why this round is told; no order): Ossuary Lord (boss) is badly hurt. How those involved take it is the
narrator's to show, within the resolved steps.
```

- **Faltung:** Ältere Runden werden auf „wer an wen wie viel, wer fiel“ verdichtet, die letzten vier stehen einzeln.
- **Kampfende in einer lokalen Runde:** Endet der Kampf lokal, hängt der Block das Ende an: Besiegte, Geflohene, Alarics Zustand als Wort, XP, Stufe, Fähigkeitsfortschritt, Sonderbelohnung und Beute.
- **Rolle der Beat-Zeile:** Sie begründet die Erzählung, ist aber **keine Anweisung**. Was die Beteiligten tun, bleibt beim Erzähler, „within the resolved steps“.

### 5.5 Bedienung

- **Einstellung** „Kampferzählung“: Hybrid (Wendepunkte erzählt) · Erzählt (jede Runde) · Mechanisch (nur Bühne). Im Experiment steht der Standard auf `hybrid`; in der Engine fehlt der Schlüssel und es gilt `narrated`.
- **Composer:** Der Schalter „Runde erzählen“ erscheint nur bei einem Kampfentwurf und in den Modi hybrid/mechanisch. Er setzt sich nach jeder Sendung zurück. Screenshot: [bilder/kr-hybrid-r1-draft.jpg](bilder/kr-hybrid-r1-draft.jpg).
- **Lokale Runde:** Die Spielernachricht wird wie bei Gilde und Handel ausgeblendet (`is_system`), dazu kommen Systempanel, Bühnenfilm, Turn-Card und Belohnungsplakette. Swipe oder Regenerate auf das Panel tun nichts (`abort`), wie bei Gilde und Handel.

### 5.6 Umfang

| Datei | Änderung |
|---|---|
| `src/v4/combat_director.js` | **neu**, 218 Zeilen (Regie, Beats, Quittung, `combat_since`) |
| `src/v4/runtime.js` | +15 Zeilen im HUD-Zweig nach `executeMappedTurn` |
| `src/host.js`, `src/context.js`, `src/context_sources.js` | +9 Zeilen (Block berechnen, einfügen, registrieren) |
| `index.js` | Einstellung (Standard und Auswahl) |
| `src/action_composer.js`, `frame.css`, `style.css` | Schalter „Runde erzählen“ |
| `tests/v4/kampfregie.test.js` | **neu**, 8 Tests (209 Zeilen) |
| `tests/v4/r281_context_register.test.js` | neue Quelle in der festgenagelten Reihenfolge |
| `tools/st_live/kampfregie_probe.mjs` | **neu**, isolierte SillyTavern-Probe mit Mock-Antworten |

- **Unverändert:** Kampfwerte, Klassenbalance, Fortschrittskurven, Engine-Regeln, Extractor, Firewall, Verhandlung, Bühne (Film), Persistenz und Revisionen.
- **Nicht angefasst:** Handelsforschung und selektive Kontextübernahme. Der Branch zweigt von `8a79798b` ab und berührt keine Handels- oder Kontext-Branches.
