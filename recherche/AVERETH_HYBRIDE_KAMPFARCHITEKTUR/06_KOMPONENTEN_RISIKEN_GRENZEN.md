# 06 · Möglicherweise überflüssige Komponenten, Risiken und Grenzen

[← Übersicht](README.md)

---

## 1. Was überflüssig werden kann und was nicht

**Kurzantwort: Die Kampfregie spart Aufrufe, nicht Code.** Solange `narrated` ein Modus bleibt (empfohlen), entfällt keine Produktkomponente sicher.

| Komponente | heute | mit Kampfregie (hybrid oder hybrid_strict als Standard) | Urteil |
|---|---|---|---|
| X auf Kampfrunden ohne Wendepunkt | jede Runde | entfällt auf lokalen Runden (hybrid 21 von 93, hybrid_strict 11) | **Aufrufe** entfallen, der Code bleibt (erzählte Züge) |
| Narrator-Vertrag „Narrate only the resolved Round“ | jede Runde | gilt nur noch an erzählten Zügen; dazu kommt `combat_since` | bleibt, ggf. Formulierung ergänzen |
| `BOOKED SINCE THE LAST REPLY` für Kampf | liefert für Kampf nichts | `combat_since` übernimmt | keine Änderung nötig |
| Wahrheits-Firewall `combat_truth.js` (englische Regex-Familien für Tote und Zauber) | jede Kampfantwort | weniger Kampfprosa, also weniger Anlässe | **bleibt** für erzählte Züge; weniger Last |
| Vormerkung während X | jede Runde | entfällt praktisch auf lokalen Runden, bleibt bei erzählten | bleibt |
| Planner bei HUD + eigenem Text (`hud_free`) | wie heute | wie heute | bleibt |
| Temperament-KI (`combat.js:1155–1190`), Altpfade `enc.line`/`ctx.c`, vier Eröffnungspfade, `damagePreview` als Handkopie | toter oder doppelter Code (C2-F1/F4/F6) | **unabhängig** von der Regie | kann gesondert entfernt oder geordnet werden (AP-33), nicht Teil dieses Vorschlags |
| Variante B als Situationsliste (R7 B1–B3) | – | durch Beat-Register ersetzt | nie gebaut |

**Würde `narrated` künftig ganz entfallen** (nicht empfohlen), könnte der Erzählvertrag für Kampfrunden schlanker werden. Firewall und X blieben trotzdem für jede erzählte Antwort nötig.

## 2. Risiken

| # | Risiko | Wahrscheinlichkeit / Wirkung | Gegenmittel |
|---|---|---|---|
| R1 | **Weltdetails aus der Prosa fehlen** auf lokalen Runden (Objekte, Haken, Zeugen, Erinnerungen) | hybrid 4/21 Züge, hybrid_strict 1/11, mechanisch 19/78 [Replay, kontrafaktisch]; verletzt AP-13/TECH-06 im Wortlaut | Kampfende bleibt in den Hybridmodi erzählt; `fightMemory` lesbar machen; mechanisch nur für Routine; Nutzerentscheidung E11 |
| R2 | **NPC-Initiative zwischen Wendepunkten fehlt** (Flucht, Aufgabe, Abwarten, Eingreifen von Helfern kommen auf dem HUD-Pfad aus X; von selbst nur Zurückhaltung eines nicht feindseligen, unverletzten sapienten Gegners und Fortsetzung einer Flucht; Gefährten folgen Alarics gemeinsamem Rückzug) | im Hybridmodus keine wirksame Absicht verloren (21 Züge), im mechanischen 1 (78 Züge); mit Personen als Gegnern häufiger. Das Verhalten der NPCs hängt damit vom Modus ab. | `talker`, `opening`, `last`, `champion`, `peril`, `ally` öffnen die Erzählung; `hybrid_strict` erzählt jede Runde gegen Gegner mit eigenem Kopf; später ggf. strukturierte NPC-Entscheidung am Beat (E5) oder eine NPC-Kampf-KI der Engine ([KAMPF-25](../../ideenregister/REGISTER.md#kampf-25)) |
| R3 | **Die Uhr steht im Kampf** (die Engine bucht keine Kampfzeit) | sicher; Wirkung auf PULSE und Effektdauern gering bis mittel | E4: feste Kampfzeit durch die Engine |
| R4 | **N nimmt `combat_since` schlecht auf**: erzählt Schlag für Schlag nach, ignoriert, erfindet zusätzliche Treffer | unbekannt | Naturtest; Block ist kurz und bindend, gekappt, solange die Kampfenden hineinpassen (mehrere lokale Kampfenden in `mechanical` können die Kappe überschreiten, [02 §5.4](02_VARIANTEN_UND_EXPERIMENT.md#54-anschluss-an-die-erzählung-combat_since)); Rückfall auf `narrated` |
| R5 | **Beat-Zeile verleitet zur Überdramatisierung** (schwer verletzter Gegner gibt immer auf) | unbekannt | Zeile verlangt nichts und nennt keine Reaktion; Naturtest |
| R6 | **Kampferöffnung ohne Prosa wirkt nüchtern** | unbekannt; 13 von 21 lokalen Zügen (hybrid) | E6; reichere Duell-Inszenierung (Teil II S2) |
| R7 | **Kein nachträgliches Erzählen** einer lokalen Runde (Swipe und Continue tun nichts, Regenerate stellt die Quittung wieder her) | sicher | Schalter erzählt die nächste Runde samt stiller Runden; Folgearbeit (05 §5) |
| R8 | **Rollenspielsatz** einer lokalen Runde verschwindet aus der Prompt-Historie; lokale Runden haben keine Chronikseite | sicher, Absicht | Inhalt kommt über `combat_since`; E7; Chronik als Folgearbeit |
| R9 | **Kanonkonflikt** (KANON l.363) bis zur Nutzerentscheidung | sicher | E3 |
| R10 | **Schwellen** passen nicht zum Spielgefühl | unbekannt | zentral in `THRESHOLDS`; Naturtest |
| R11 | **Beats für Ansprechbare, Verstärkung, Seitenwechsel, Begleiter** sind nie an echten Daten beobachtet | sicher (Datenlücke): alle Gegner im Archiv und in den Szenarien sind Kreaturen | synthetische Tests; Naturtest mit Person als Gegner |
| R12 | **Doppelte Beute nach lokalem Kampfende** (nur `mechanical`): der Extraktor des nächsten erzählten Zugs kennt die Engine-Gaben nicht mehr | Mechanismus nachgewiesen, Doppelbuchung nicht beobachtet | P1-Voraussetzung vor jeder Freigabe von `mechanical` (05 §5, CS-08) |
| R13 | **Aufgeschobene Buchungen am Antwortende** (Gildensiegel „READY“, Wahrnehmung, offene Beitritte) | Siegel: 17 von 44 lokalen Kampfenden (mechanisch) aufgeschoben; Wahrnehmung, Selbstvorstellung und Beitritte an jeder lokalen Runde aufgeschoben, ohne beobachteten Unterschied | Folgearbeit 05 §5; im Hybridmodus nur Wahrnehmung, Selbstvorstellung und offene Beitritte aufgeschoben (21 lokale Runden), das Gildensiegel nicht, weil Kampfenden erzählt werden |
| R14 | **Gildenauftrag ohne `quest.ready` aus der Prosa** | ungeprüft: 7 lokale Kampfenden (mechanisch) verlören das `quest.ready` der Antwort | vor Freigabe von `mechanical` prüfen, ob jede Abgabe ohne dieses Delta gelingt |
| R15 | **Neue Systemzustände** im Runtime-Record bleiben lokal, wenn die Regie sie nicht kennt | gering, wächst mit neuen Funktionen | eine Prüfung „Systemzug?“ aus der Runtime (05 §4, C9) |
| R16 | **Eröffnung bei verwundetem Einstieg** erzählt unnötig: Die Regie misst die Eröffnungsrunde gegen volle Stärke, nicht gegen die HP vor dem Kampf | sicher, sobald Alaric oder ein Gefährte mit höchstens 25 % HP, ein Elite- oder Boss-Gegner mit höchstens 50 % oder ein ansprechbarer Gegner mit höchstens 50 % in einen Kampf geht; Wirkung: weniger Ersparnis, kein Verlust | Folgearbeit 05 §5 (Eröffnungsbasis aus den tatsächlichen HP) |

Befunde der adversarialen Prüfung zu Randfällen (Revisionen, mehrere Kämpfe zwischen zwei Antworten, Kappe, Systemantworten, Standardwert) und ihre Behebung stehen in [08](08_PRUEFUNG.md).

## 3. Grenzen dieser Forschung

1. **Keine echten Modellantworten.**
   - Erzählqualität, Aufnahme von `combat_since` und `COMBAT BEAT` sowie Abwechslung sind Hypothesen.
   - Wartezeiten mit Featherless sind aus Aufnahmen geschätzt.
2. **Sandbox mit Mock.** Gemessen ist der Ablauf in SillyTavern ohne Modellzeit, nicht das Gefühl einer echten Sitzung.
3. **Kleines, einseitiges Archiv.**
   - 50 Kämpfe, Median 2 Eingaben.
   - Keine Verhandlung, kein sapienter Gegner, keine Verstärkung, kein Seitenwechsel, kein fallender Begleiter.
   - Nur ein menschlicher Spieler (Fixtures) und ein Stub (II-B).
4. **Kontrafaktische Drift.** Das Replay bewertet Züge auf dem Verlauf des **erzählten** Archivs. Ein echter Hybridlauf würfelt ab der ersten lokalen Runde anders, weil X Würfel verbraucht; spätere Züge, die auf X-Beiträge lokaler Runden aufbauen, gäbe es so nicht. Die Regie-Folge ist robust, die Verlustzählungen sind Näherungen.
5. **Keine vollständige Testsuite**, keine Replay-Migration (auftragsgemäß). Zwei vorbestehende Testfehler bestehen auf .302 und im Experiment gleichermaßen: `r281_context_register` F5a (gleicher Digest) und `r277_places` (Ortsbeschreibung mit „· 60 Min.“).
6. **Klassenbalance und Kampfwerte** wurden nicht verändert und nicht neu bewertet.
