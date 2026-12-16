# 07 · Entscheidungen, Integrationsvorschlag und Naturtest

[← Übersicht](README.md)

Nichts davon ist beschlossen. Die endgültige Entscheidung und jede Produktintegration folgen erst nach der **unabhängigen GPT-Gegenprüfung** und der **Freigabe durch den Nutzer**.

---

## 1. Entscheidungen für den Nutzer

| # | Frage | Optionen | Empfehlung | Begründung |
|---|---|---|---|---|
| **E1** | Kampfregie für einen persönlichen Naturtest freigeben? | ja / nein | **ja**, als Build vom Experimentierbranch | Die Messung zeigt den Hebel, die Erzählqualität ist ohne echtes Spiel nicht beurteilbar. AP-13/E7 sieht genau diesen Schritt vor. |
| **E2** | Standard nach dem Test | `narrated` bleibt · `hybrid` wird Standard · Wahl bei Kampagnenstart | **hybrid**, wenn der Naturtest die Erzählung der Wendepunkte trägt | 78 % der Kämpfe mit genau einer Erzählung, −26 % Modellzeit im Kampf, Freiheit über eigene Worte und Schalter |
| **E3** | Kanonregel zur unerzählten Kampfrunde | neue ENT-Regel (Vorschlag unten) · keine | **neue Regel** | KANON l.363 verlangt bei Bedrohung „Erzählung … oder Kampfsteuerung“; eine Runde ohne Prosa braucht eine ausdrückliche Grundlage. |
| **E4** | Kampfzeit | 0 wie heute (nur X bucht gelegentlich) · feste Minuten je Kampf beim Kampfende · Minuten je Runde | **feste Minuten je Kampf** (z. B. 1–2 min, Engine bucht) | Mit lokalen Runden steht die Uhr sonst ganz. Das betrifft PULSE und Effektdauern. Bisher liefert X Kampfzeit nur aus Prosa (Deckel 10 min). |
| **E5** | NPC-Initiative zwischen Wendepunkten | a) akzeptieren · b) strukturierte NPC-Entscheidung am Beat `wavering` (+1 kleiner Aufruf, Muster `party_decision`) · c) deterministische Moral | **a** jetzt, **b** prüfen, sobald ansprechbare Gegner häufiger sind | Im Archiv ging eine einzige wirksame Absicht verloren (junger Wolf `hold`). c) wurde bereits abgelehnt (C2-F3, ENT-28). |
| **E6** | Kampferöffnung im Hybridmodus | lokal (Experiment) · immer erzählt | **lokal** testen, im Naturtest gezielt bewerten | 20 der 28 hybrid-lokalen Züge sind Eröffnungen. Wird die Eröffnung erzählt, bleiben nur 8 lokale Züge und gut ein Viertel der Einsparung (246 s statt 900 s). Gegen Ansprechbare erzählt `opening` ohnehin. |
| **E7** | Rollenspielsatz einer lokalen Runde | ausblenden wie bei Gilde und Handel (Experiment) · in der Historie behalten | **ausblenden**; der Inhalt kommt über `combat_since` | Der Satz ist bei lokalen Runden der vom Composer erzeugte Satz, keine eigenen Worte. |
| **E8** | Form der Quittung | volles Zug-Panel (Experiment) · kompakte Zugbilanz mit Details auf Wunsch | **kompakt** | ENT-474 „Routinen erhalten kompakte Quittungen“ |
| **E9** | Schwellen der Beats | 25 % (Gefahr) / 50 % (wanken, Elite/Boss) · andere | **25/50** testen | Spielgefühl, kein Balancing; zentral in `THRESHOLDS` |
| **E10** | Kampfende im mechanischen Modus | lokal, der nächste Zug erzählt nach (Experiment) · immer erzählt | **lokal** (der Modus ist für Spieltests und Routinejagd) | Wer Erzählung am Ende will, wählt hybrid. |

**Vorschlag für die Kanonregel (E3), Formulierung zur Prüfung:**

> **Kampfregie.** Eine Kampfrunde aus dem HUD ohne eigene Worte darf ohne Erzählung, Planner und Extraktion gebucht werden, wenn der gewählte Kampfmodus es vorsieht und kein Wendepunkt aus gebuchten Daten die Erzählung verlangt. Die Runde erscheint auf der Bühne und als kompakte Quittung. Eigene Worte, der Wunsch „Runde erzählen“, Verhandlung, Systemfragen, Alarics Tod und Entwicklungen erzählen immer. Die Entscheidung trifft keine Modellfrage und keine Textprüfung. Nicht erzählte Runden erreichen den nächsten erzählten Zug vollständig. Ein erzählter Zug behält Extraktion und Firewall.

## 2. Status der Ergebnisse

| Ergebnis | Status | Beleg |
|---|---|---|
| Analyse der bestehenden Kampfarchitektur | **vollständig geprüft** (Code .302, Analysen R1–R6) | [01](01_ANALYSE_BESTEHENDE_KAMPFARCHITEKTUR.md) |
| Prototyp Kampfregie (Engine-Pfad) | **vollständig geprüft** für die getesteten Fälle (8 Tests, Node-Läufe, Replay) | [02](02_VARIANTEN_UND_EXPERIMENT.md), [03 §2](03_MESSUNGEN.md#2-gemessen-am-prototyp) |
| Prototyp in SillyTavern | **teilweise geprüft**: isolierte Sandbox mit Mock, 15/15; keine echte Sitzung | [03 §2.3](03_MESSUNGEN.md#23-sillytavern-sandbox-gemessen-isoliert-mock-antworten) |
| Replay über das Archiv (Aufrufe, Zeiten, X-Verluste) | **vollständig geprüft** (Zählung); Zeitersparnis **geschätzt** | [03 §3–4](03_MESSUNGEN.md#3-kampfregie-replay-über-das-archiv) |
| Beats `opening`, `wavering`, `cast`, `ally` | **teilweise geprüft**: nur synthetisch; das Archiv enthält solche Lagen nicht | [03 §6](03_MESSUNGEN.md#6-grenzen-der-messung) |
| Verhandlung und Kapitulation im Hybridmodus | **teilweise geprüft**: Code-Pfad (`negotiation` erzählt), keine Daten | [08](08_PRUEFUNG.md) |
| Erzählqualität, Wirkung von `combat_since` und `COMBAT BEAT` auf N | **offen** → Naturtest | §4 |
| reale Wartezeit mit Featherless | **offen** (geschätzt aus Aufnahmen) → Naturtest | §4 |
| kompakte Quittung, Kampfzeit, nachträglich erzählen | **zurückgestellt** (Folgearbeit) | [05 §5](05_ZIELARCHITEKTUR.md#5-folgearbeiten-nach-priorität) |
| vollständige historische Testsuite, Replay-Migration | **nicht ausgeführt** (auftragsgemäß) | – |
| vorbestehende Testfehler `r277_places`, `r281_context_register` F5a | **offen, nicht verursacht** (auf .302 identisch) | [03 §2.4](03_MESSUNGEN.md#24-tests-gemessen) |

## 3. Vorschlag für die spätere Produktintegration

**Voraussetzungen:** GPT-Gegenprüfung, E1–E10, Befunde aus [08](08_PRUEFUNG.md) behoben.

1. **Patch auf der Produktlinie** (eigene Nummer), Inhalt wie Branch `experiment/hybrid-combat-architecture`:
   - `src/v4/combat_director.js`
   - der Zweig in `runtime.js`
   - `combat_since` in `host.js`, `context.js`, `context_sources.js`
   - Einstellung und Schalter
   - Tests
2. **Standard zunächst `narrated`.** Ohne Einstellung ist das Verhalten byte-gleich zum Produkt: Es gibt keinen neuen Record ohne Modus, und der Kontext ist unverändert, weil `combat_since` leer bleibt.
   - **Keine Replay-Migration** und keine Referenzanpassung nötig.
   - Ausnahme: Die festgenagelte Quellenreihenfolge in `r281_context_register` erhält einen Eintrag.
3. **Kompakte Quittung** (E8) und, falls gewählt, **Kampfzeit** (E4) im selben Patch. Die Kampfzeit ändert Buchungen und braucht deshalb eigene Tests.
4. **Kanontext** (E3) und ENT-Einträge im Register.
5. **Umstellung des Standards auf `hybrid`** erst nach dem Naturtest, als eigene kleine Änderung (DEFAULTS).
6. **Tests bei Integration:**
   - `kampfregie.test.js`
   - die gezielte Auswahl aus [03 §2.4](03_MESSUNGEN.md#24-tests-gemessen)
   - `npm run smoke:st:isolated` und `kampfregie_probe.mjs` in der Sandbox
   - die volle Suite erst bei der regulären Abnahme
7. **Nicht Teil der Integration:** Handelsforschung, selektive Kontextübernahme, Kampfwerte, Balance, Extractor.

## 4. Plan für den gemeinsamen Naturtest

**Ziel:** beurteilen, was ohne echte Antworten nicht beurteilbar ist.

**Aufbau:**
- Persönliches Spiel (Featherless, Narrator-Preset mit Streaming wie .302).
- Build vom Experimentierbranch, eine neue Kampagne oder eine Kopie.
- Zwei Blöcke mit derselben Figur und ähnlichen Kämpfen: zuerst `narrated`, dann `hybrid`. Ein kurzer Block `mechanical` auf einer Routinejagd.
- Je Block mindestens:
  - 6 Kämpfe, davon 1 Gruppenkampf und 1 elite/boss,
  - wenn möglich ein ansprechbarer Gegner (Person),
  - wenn möglich ein Kampf mit Begleiter.
- **Bezahlte Aufrufe nur mit eigener Nutzerfreigabe.** Featherless-Nutzung nur durch den Nutzer selbst (ToS).

**Messen** (aus den Records, ohne Zusatzwerkzeug):
- Zeit Klick → Composer frei je Kampfeingabe
- erzählte Züge je Kampf
- Modellzeit je Kampf
- Anteil lokaler Runden
- X-Beiträge an erzählten Kampfzügen
- Verwerfungen erfundener Mechanik

**Prüffragen an den Nutzer:**
1. Fühlt sich der Kampf flüssiger an? Ist die Taktzeit lokaler Runden angenehm, oder fehlt eine Pause?
2. Erzählt N die stillen Runden natürlich in ein bis zwei Sätzen, ohne Schlag-für-Schlag-Wiederholung und ohne erfundene Treffer?
3. Bringen die Wendepunkte die richtigen Momente, oder fehlt etwas: Eröffnung, Gegnerreaktion, Begleiterkommentar?
4. Wird der Schalter „Runde erzählen“ genutzt? Ist er verständlich?
5. Wirkt die Quittung zu technisch (E8)?
6. Fehlen Weltdetails nach Kämpfen: Beute aus der Prosa, Überlebende, Haken, Zeugen?
7. Fühlt sich der mechanische Modus für Routinejagden richtig an?

**Abbruch oder Rückfall:** Erzählt N die stillen Runden wiederholt falsch, also mit Toten vor dem Tod oder zusätzlichen Treffern, häufiger als im erzählten Block, dann zurück zu `narrated` und den Block `combat_since` überarbeiten.
