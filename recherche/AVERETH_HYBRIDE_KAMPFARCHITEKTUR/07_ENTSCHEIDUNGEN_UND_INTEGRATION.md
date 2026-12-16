# 07 · Entscheidungen, Integrationsvorschlag und Naturtest

[← Übersicht](README.md)

Nichts davon ist beschlossen. Die endgültige Entscheidung und jede Produktintegration folgen erst nach der **unabhängigen GPT-Gegenprüfung** und der **Freigabe durch den Nutzer**.

---

## 1. Entscheidungen für den Nutzer

| # | Frage | Optionen | Empfehlung | Begründung |
|---|---|---|---|---|
| **E1** | Kampfregie für einen persönlichen Naturtest freigeben? | ja / nein | **ja**, als Build vom Experimentierbranch | Die Messung zeigt den Hebel, die Erzählqualität ist ohne echtes Spiel nicht beurteilbar. AP-13/N3 (Problemliste E7) sieht genau diesen Schritt vor. Der Build startet mit `narrated`; umgestellt wird in den Einstellungen („Kampfregie“). |
| **E2** | Standard nach dem Test | `narrated` bleibt · `hybrid` · `hybrid_strict` · Wahl bei Kampagnenstart | **`hybrid` oder `hybrid_strict`** (siehe E12), wenn der Naturtest die Erzählung der Wendepunkte trägt | Kämpfe mit genau einer Erzählung: heute 44 %, hybrid 64 %, hybrid_strict 60 %. Modellzeit im Kampf −21 % bzw. −13 %. Freiheit über eigene Worte und Schalter. |
| **E3** | Kanonregel zur unerzählten Kampfrunde | neue ENT-Regel (Vorschlag unten) · keine | **neue Regel** | KANON l.363 nennt bei Bedrohung „Erzählung … oder Kampfsteuerung“; ob „Kampfsteuerung“ eine Runde ohne Prosa deckt, ist Auslegung. Eine ausdrückliche Grundlage ist sauberer. |
| **E4** | Kampfzeit | 0 wie heute (nur X bucht gelegentlich) · feste Minuten je Kampf beim Kampfende · Minuten je Runde | **feste Minuten je Kampf** (z. B. 1–2 min, Engine bucht) | Mit lokalen Runden steht die Uhr sonst ganz. Das betrifft PULSE und Effektdauern. Bisher liefert X Kampfzeit nur aus Prosa (Deckel 10 min). |
| **E5** | NPC-Initiative zwischen Wendepunkten | a) akzeptieren · b) strukturierte NPC-Entscheidung am Beat `talker` (+1 kleiner Aufruf, Muster `party_decision`) · c) deterministische Moral | **a** jetzt, **b** prüfen, sobald ansprechbare Gegner häufiger sind | Lokale Runden schließen Flucht, Aufgabe, Abwarten und Eingreifen aus der Erzählung aus; was die Engine selbst tut (Zurückhaltung nicht feindseliger, unverletzter Personen, Fortsetzung einer begonnenen Flucht), bleibt (05 Invariante 2). Im Archiv ging im Hybridmodus keine wirksame Absicht verloren, aber das Archiv hat keine Personen als Gegner. `hybrid_strict` erzählt solche Kämpfe ohnehin jede Runde. c) widerspricht ENT-28 und Kanon l.375. Neu vorgemerkt ist [KAMPF-25](../../ideenregister/REGISTER.md#kampf-25) (NPC-Kampf-KI, künftige Forschung „nach Abschluss und Abgleich der hybriden Kampfarchitektur“): Entkommt, kapituliert oder wechselt ein Kämpfer durch eine solche Engine-KI die Seite, nimmt die Kampfregie das ohne Änderung über `cast` als Wendepunkt auf. Die Lücke von E5 ließe sich dann von der Engine-Seite schließen; wie sich das zu ENT-28 verhält, klärt jene Forschung. |
| **E6** | Kampferöffnung im Hybridmodus | lokal (Experiment) · immer erzählt | **lokal** testen, im Naturtest gezielt bewerten | 13 der 21 hybrid-lokalen Züge sind Eröffnungen (473 von 719 s Ersparnis). Wird die Eröffnung erzählt, bleiben 8 lokale Züge und ≈ ein Drittel der Ersparnis (246 s). Gegen Ansprechbare erzählt `opening` ohnehin, und eine Eröffnung mit Wendepunkt (drei von vier Gegnern fallen) ebenfalls. |
| **E7** | Rollenspielsatz einer lokalen Runde | ausblenden wie bei Gilde und Handel (Experiment) · in der Historie behalten | **ausblenden**; der Inhalt kommt über `combat_since` | Der Satz ist bei lokalen Runden der vom Composer erzeugte Satz, keine eigenen Worte. |
| **E8** | Form der Quittung | volles Zug-Panel (Experiment) · kompakte Zugbilanz mit Details auf Wunsch | **kompakt** | ENT-474 „Routinen erhalten kompakte Quittungen“. Vor jeder Integration. |
| **E9** | Schwellen der Beats | Gefahr 25 % · Ansprechbare 50 % und 25 % · elite/boss 50 % · andere | **so** testen | Spielgefühl, kein Balancing; zentral in `THRESHOLDS` |
| **E10** | Kampfende im mechanischen Modus | lokal, der nächste Zug erzählt nach (Experiment) · immer erzählt | **lokal** (der Modus ist für Spieltests und Routinejagd); Freigabe erst mit Beuteschutz (CS-08) | Wer Erzählung am Ende will, wählt einen Hybridmodus. |
| **E11** | Verlust erfundener Weltdetails auf lokalen Runden hinnehmen? | ja, mit erzähltem Kampfende · nur im engen Umfang (`hybrid_strict`) · nein (`narrated` bleibt) | **ja für den Naturtest**; endgültig danach | AP-13 verlangt „keine verlorenen relevanten Deltas“, TECH-06 (vorgeschlagen) „gleiche Weltresultate“. Beides ist nicht erfüllt: hybrid verliert auf 4 von 21 lokalen Zügen einen Weltbeitrag (Schwert, Horn mit Haken, Respekt eines Helfers), hybrid_strict auf 1 von 11. Alle sind Erfindungen des Erzählers, keine Folgen gebuchter Mechanik. |
| **E12** | Umfang des Hybridmodus | `hybrid` (Wendepunkte, auch in Gruppen und gegen Personen) · `hybrid_strict` (N3: lokal nur allein gegen Kreaturen) | **beide im Naturtest**; bei Gleichstand `hybrid_strict`, weil es der freigegebene Umfang ist | hybrid spart fast doppelt so viel (21 gegenüber 11 lokalen Zügen) und erzählt Gruppen und Personen trotzdem an ihren Wendepunkten. hybrid_strict hält den Umfang von N3/U34-07 und lässt die NPC-Initiative gegen Personen unberührt. |
| **E13** | Stufenaufstieg als immer erzählter Moment? | nein (Experiment) · ja | **nein** für die Hybridmodi (fällt dort mit dem erzählten Kampfende zusammen); für `mechanical` offen | Im mechanischen Modus erscheint ein Stufenaufstieg im Block `combat_since` des nächsten erzählten Zugs und auf der Belohnungsplakette, aber in keinem eigenen erzählten Zug. Eine Fähigkeit oder ein Angebot (`growth`) erzählt dagegen immer. |
| **E14** | Hybridmodi ohne Bühne | nur mit aktiver Bühne (Experiment) · auch in der klassischen Ansicht | **nur mit Bühne** | AP-13 spricht von „lokal animierten“ Runden. Ohne Film bliebe in der klassischen Ansicht nur ein langes Systempanel. |

**Stand nach Stufe 2** ([09 §8](09_STUFE2_GEGENREVIEW_UND_KORREKTUREN.md#8-entscheidungen-dieser-stufe-und-neue-fragen)): E4 (Kampfzeit, 10 s je Runde) und E8 (kompakte Quittung) sind umgesetzt, die Voraussetzung von E10 (Beuteschutz) ist erfüllt. Neu sind E15 (Weltantwort am Antwortende erzählt in jedem Modus), E16 (Kampferinnerung in allen Modi) und E17 (Längenhinweis nicht in `narrated`).

**Stand nach Kampfforschung III** ([10 §9](10_KAMPFFORSCHUNG3_KOMMENTAR_UND_ADAPTIVE_NARRATION.md#9-entscheidungen-dieser-stufe)): Neu sind E18 (Kommentar als Stimme B, nur innerhalb von `adaptive`), E19 (Ende eines Routinekampfs erzählt oder kommentiert; entscheidet, ob B gebraucht wird), E20 (Standard nach dem Naturtest: `adaptive` oder `hybrid`), E21 (spielerseitig nur `narrated`, Gewinner, `mechanical`), E22 (einheitliche Kampfzeit auch in `narrated`, Produktänderung), E23 (Goblins und humanoide Gegner als „denkend“) und E24 (Kommentar blockierend). E2 und E12 hängen damit an E19; E4 gilt seit III in allen Modi.

**Stand nach dem Abschluss der Kampfforschung III** ([11 §4](11_KAMPFFORSCHUNG3_GEGENREVIEW_UND_ABSCHLUSS.md#4-abschluss-der-kampfforschung-iii)): Der Nutzer hat `adaptive` als bevorzugten künftigen Standard und Integrationskandidaten gewählt (E2, E20); gewöhnliche Monsterjagden enden kommentiert (E19), der Kommentar bleibt blockierend (E24). Kandidat `experiment/combat-commentary` @ `9b011d93`. Die Integration folgt in einem gesonderten Auftrag.

**Stand nach dem Fachplan** ([12 §8](12_FACHPLAN_IMPLEMENTIERUNG.md#8-nutzerentscheidungen)): E3 und E11 werden in N1 (Kanonregel mit drei Stimmen) zusammengefasst. Neu ist N2 (Zeitpunkt des Standards `adaptive`), im Abnahmeschritt N3 (Replay-Referenz). Die übrigen offenen Punkte, darunter E5, E6, E9, E13, E14 und E16, legt der Plan mit Begründung fest. Der Integrationsvorschlag in §3 ist durch die Etappen in [12 §3](12_FACHPLAN_IMPLEMENTIERUNG.md#3-etappen) ersetzt.

**Vorschlag für die Kanonregel (E3), Formulierung zur Prüfung:**

> **Kampfregie.** Eine Kampfrunde aus dem HUD ohne eigene Worte darf ohne Erzählung, Planner und Extraktion gebucht werden, wenn der gewählte Kampfmodus es vorsieht, in den Hybridmodi die Bühne sie zeigt und kein Wendepunkt aus gebuchten Daten die Erzählung verlangt. Die Runde erscheint als kompakte Quittung und, bei aktiver Bühne, auf der Bühne. Eigene Worte, der Wunsch „Runde erzählen“, Verhandlung, Systemfragen, Alarics Tod und Entwicklungen erzählen immer. Die Entscheidung trifft keine Modellfrage und keine Textprüfung. Nicht erzählte Runden erreichen den nächsten erzählten Zug vollständig. Ein erzählter Zug behält Extraktion und Firewall. In nicht erzählten Runden entsteht keine neue Absicht von Nichtspielerfiguren aus der Erzählung; sie handeln nur nach den Regeln der Engine. Flucht, Aufgabe und Eingreifen aus der Erzählung bleiben an erzählten Wendepunkten und am Kampfende möglich.

## 2. Status der Ergebnisse

| Ergebnis | Status | Beleg |
|---|---|---|
| Analyse der bestehenden Kampfarchitektur | **vollständig geprüft** (Code .302, Analysen R1–R8; Zahlen aus der Prüfung korrigiert) | [01](01_ANALYSE_BESTEHENDE_KAMPFARCHITEKTUR.md), [analyse/](analyse/README.md) |
| Prototyp Kampfregie (Engine-Pfad) | **vollständig geprüft** für die getesteten Fälle (11 Tests, Node-Läufe, Replay, adversariale Prüfung mit Behebung) | [02](02_VARIANTEN_UND_EXPERIMENT.md), [03 §2](03_MESSUNGEN.md#2-gemessen-am-prototyp), [08](08_PRUEFUNG.md) |
| Modus `narrated` gleich dem Produkt | **vollständig geprüft**: Kontext und Record byte-gleich zu .302, mit und ohne Einstellung | [03 §2.4](03_MESSUNGEN.md#24-tests-gemessen) |
| Prototyp in SillyTavern | **teilweise geprüft**: isolierte Sandbox mit Mock; Stufe 1 17/17; **Stufe 2 alle vier Modi mit Speichern, Neuladen und Regenerate 32/32**; keine echte Sitzung | [03 §2.3](03_MESSUNGEN.md#23-sillytavern-sandbox-gemessen-isoliert-mock-antworten), [09 §6.1](09_STUFE2_GEGENREVIEW_UND_KORREKTUREN.md#61-sillytavern-alle-vier-modi) |
| Replay über das Archiv (Aufrufe, Zeiten, X-Verluste) | **vollständig geprüft** (Zählung, vier Modi); Zeitersparnis **geschätzt**; Verluste kontrafaktisch | [03 §3–4](03_MESSUNGEN.md#3-kampfregie-replay-über-das-archiv) |
| Beats `opening`, `talker`, `cast`, `ally` | **teilweise geprüft**: nur synthetisch; das Archiv enthält solche Lagen nicht | [03 §6](03_MESSUNGEN.md#6-grenzen-der-messung) |
| Verhandlung und Kapitulation in den Hybridmodi | **teilweise geprüft**: Code-Pfad (`negotiation` erzählt), keine Daten | [08](08_PRUEFUNG.md) |
| Buchungen am Antwortende bei lokalen Runden | Stufe 2: **lokal ausgeführt**; vollständig geprüft für Siegel, Abgabebereitschaft und Kontext, teilweise für Wahrnehmung und Selbstvorstellung | [09 K1](09_STUFE2_GEGENREVIEW_UND_KORREKTUREN.md#k1--antwortende-bei-lokalen-runden-g2-g3-früher-kr-rt-06-06-r13r14-z-c12) |
| Gildenabgabe ohne `quest.ready` aus der Prosa | Stufe 2: Abgabebereitschaft ohne Prosa **vollständig geprüft** (synthetisch); die Übergabe am Schalter selbst nicht ausgeführt | [09 K1](09_STUFE2_GEGENREVIEW_UND_KORREKTUREN.md#k1--antwortende-bei-lokalen-runden-g2-g3-früher-kr-rt-06-06-r13r14-z-c12) |
| Erzählqualität, Wirkung von `combat_since` und `COMBAT BEAT` auf N | **offen** → Naturtest | §4 |
| reale Wartezeit mit Featherless | **offen** (geschätzt aus Aufnahmen) → Naturtest | §4 |
| kompakte Quittung, Kampfzeit | Stufe 2: **umgesetzt, vollständig geprüft**; Wirkung auf das Spielgefühl offen → Naturtest | [09 §3](09_STUFE2_GEGENREVIEW_UND_KORREKTUREN.md#3-spielgefühl-und-performance) |
| nachträglich erzählen, Chronik | **zurückgestellt** (Folgearbeit) | [05 §5](05_ZIELARCHITEKTUR.md#5-folgearbeiten-nach-priorität) |
| Beuteschutz nach lokalem Kampfende | Stufe 2: **vollständig geprüft** (Tests mit Kontrolle, SillyTavern) | [09 K3](09_STUFE2_GEGENREVIEW_UND_KORREKTUREN.md#k3--beuteschutz-nach-lokalem-kampfende-g1-cs-08-06-r12) |
| Kampfkommentar und `adaptive` (Kampfforschung III) | **vollständig geprüft** in Node (35/35, 485/492 mit 7 vorbestehenden) und im Archiv-Replay (Zählung); **teilweise geprüft** in SillyTavern (Mock, 18/18); Erzählqualität und Geschwindigkeit **offen** (nicht natürlich validiert) | [10 §6](10_KAMPFFORSCHUNG3_KOMMENTAR_UND_ADAPTIVE_NARRATION.md#6-prüfresultate) |
| Kampfzeit in jedem Modus, keine doppelte Buchung durch X | III: **vollständig geprüft** (Node, ST-Regression); Randfälle dokumentiert | [10 §5](10_KAMPFFORSCHUNG3_KOMMENTAR_UND_ADAPTIVE_NARRATION.md#5-kampfzeit-restbefund-und-korrektur) |
| vollständige historische Testsuite, Replay-Migration | **nicht ausgeführt** (auftragsgemäß) | – |
| vorbestehende Testfehler `r277_places`, `r281_context_register` F5a; in Stufe 2 außerdem `fix182` P2-5, `living_world` Scarp Hold, `quest_families` 15 min | **offen, nicht verursacht** (auf .302 bzw. `796b7155` identisch) | [03 §2.4](03_MESSUNGEN.md#24-tests-gemessen), [09 §7](09_STUFE2_GEGENREVIEW_UND_KORREKTUREN.md#7-vorbestehende-fehler-nur-dokumentiert) |

## 3. Vorschlag für die spätere Produktintegration

**Voraussetzungen:** GPT-Gegenprüfung, Entscheidungen E1–E14, offene Befunde aus [08](08_PRUEFUNG.md) bewertet.

1. **Patch auf der Produktlinie** (eigene Nummer), Inhalt wie Branch `experiment/hybrid-combat-architecture`:
   - `src/v4/combat_director.js`
   - der Zweig in `runtime.js` (Regie, Panel-Wiederherstellung bei Regenerate)
   - `combat_since` in `host.js`, `context.js`, `context_sources.js`
   - Einstellung, Schalter, Bühnenstatus
   - Tests und Sandbox-Probe
2. **Standard zunächst `narrated`.** Ohne Einstellung ist das Verhalten byte-gleich zum Produkt: Es gibt keinen neuen Record ohne Modus, und der Kontext ist unverändert, weil `combat_since` leer bleibt.
   - **Keine Replay-Migration** und keine Referenzanpassung nötig.
   - Ausnahme: Die festgenagelte Quellenreihenfolge in `r281_context_register` erhält einen Eintrag.
3. **Kompakte Quittung** (E8) und, falls gewählt, **Kampfzeit** (E4) im selben Patch. Die Kampfzeit ändert Buchungen und braucht deshalb eigene Tests.
4. **Systemzustände aus einer Quelle** (05 §4): die Prüfung „Systemzug?“ aus der Runtime statt einer Liste in der Regie.
5. **`mechanical` nur mit Beuteschutz** (CS-08) und nach Prüfung der Gildenabgabe ohne `quest.ready` (R14); sonst den Modus im Produkt zunächst nicht anbieten.
6. **Kanontext** (E3) und ENT-Einträge im Register.
7. **Umstellung des Standards** auf `hybrid` oder `hybrid_strict` erst nach dem Naturtest, als eigene kleine Änderung (DEFAULTS).
8. **Tests bei Integration:**
   - `kampfregie.test.js`
   - die gezielte Auswahl aus [03 §2.4](03_MESSUNGEN.md#24-tests-gemessen)
   - `npm run smoke:st:isolated` und `kampfregie_probe.mjs` in der Sandbox
   - die volle Suite erst bei der regulären Abnahme
9. **Nicht Teil der Integration:** Handelsforschung, selektive Kontextübernahme, Kampfwerte, Balance, Extractor.

## 4. Plan für den gemeinsamen Naturtest

**Ziel:** beurteilen, was ohne echte Antworten nicht beurteilbar ist.

**Aufbau:**
- Persönliches Spiel (Featherless, Narrator-Preset mit Streaming wie .302).
- Build vom Experimentierbranch, eine neue Kampagne oder eine Kopie. **Bühne aktiv**; der Build startet mit `narrated`, die Modi werden in den Einstellungen unter „Kampfregie“ gewählt.
- Drei Blöcke mit derselben Figur und ähnlichen Kämpfen: zuerst `narrated`, dann `hybrid`, dann `hybrid_strict`. Ein kurzer Block `mechanical` nur auf einer Routinejagd ohne Gildenauftrag (wegen R12/R14).
- **Seit Kampfforschung III empfohlen** ([10 §8](10_KAMPFFORSCHUNG3_KOMMENTAR_UND_ADAPTIVE_NARRATION.md#8-empfehlung)): Build von `experiment/combat-commentary`, Blöcke `narrated` → `hybrid` → `adaptive`; `hybrid_strict` als optionaler kurzer Block. Zusätzliche Prüffragen: Trägt ein kommentiertes Ende eines Routinekampfs? Fehlt danach etwas in der Welt? Stört die Wartezeit des Kommentars? Widerspricht er dem Gebuchten?
- Je Block mindestens:
  - 6 Kämpfe, davon 1 Gruppenkampf und 1 elite/boss,
  - wenn möglich ein ansprechbarer Gegner (Person),
  - wenn möglich ein Kampf mit Begleiter.
- **Bezahlte Aufrufe nur mit eigener Nutzerfreigabe.** Featherless-Nutzung nur durch den Nutzer selbst (ToS).

**Messen** (aus den Records, ohne Zusatzwerkzeug):
- Zeit Klick → Composer frei je Kampfeingabe
- erzählte Züge je Kampf; bei Zügen, die ein Beat trägt, Grund und Beats aus `combat_cue` (`reason`, `beats`); andere erzählte Züge (eigene Worte, Schalter, Systemzug, Verhandlung, Modus `narrated`) haben kein `combat_cue`, ihr Grund folgt aus Eingabe und Record
- Modellzeit je Kampf
- Anteil lokaler Runden, davon Eröffnungen
- X-Beiträge an erzählten Kampfzügen
- Verwerfungen erfundener Mechanik

**Prüffragen an den Nutzer:**
1. Fühlt sich der Kampf flüssiger an? Ist die Taktzeit lokaler Runden angenehm, oder fehlt eine Pause?
2. Erzählt N die stillen Runden natürlich in ein bis zwei Sätzen, ohne Schlag-für-Schlag-Wiederholung und ohne erfundene Treffer?
3. Bringen die Wendepunkte die richtigen Momente, oder fehlt etwas: Eröffnung, Gegnerreaktion, Begleiterkommentar?
4. Fehlen spontane Reaktionen der Gegner zwischen den Wendepunkten (Flucht, Aufgabe, Abwarten)? Unterscheidet sich das zwischen `hybrid` und `hybrid_strict` spürbar (E5, E12)?
5. Wird der Schalter „Runde erzählen“ genutzt? Ist er verständlich?
6. Wirkt die Quittung zu technisch (E8)?
7. Fehlen Weltdetails nach Kämpfen: Beute aus der Prosa, Überlebende, Haken, Zeugen (E11)?
8. Fühlt sich der mechanische Modus für Routinejagden richtig an?

**Abbruch oder Rückfall:** Erzählt N die stillen Runden wiederholt falsch, also mit Toten vor dem Tod oder zusätzlichen Treffern, häufiger als im erzählten Block, dann zurück zu `narrated` und den Block `combat_since` überarbeiten.
