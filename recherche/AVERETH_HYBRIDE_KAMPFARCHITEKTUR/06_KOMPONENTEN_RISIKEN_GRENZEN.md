# 06 · Möglicherweise überflüssige Komponenten, Risiken und Grenzen

[← Übersicht](README.md)

---

## 1. Was überflüssig werden kann und was nicht

**Kurzantwort: Die Kampfregie spart Aufrufe, nicht Code.** Solange `narrated` ein Modus bleibt (empfohlen), entfällt keine Produktkomponente sicher.

| Komponente | heute | mit Kampfregie (hybrid als Standard) | Urteil |
|---|---|---|---|
| X auf Kampfrunden ohne Wendepunkt | jede Runde | entfällt auf lokalen Runden | **Aufrufe** entfallen, der Code bleibt (erzählte Züge) |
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
| R1 | **Weltdetails aus der Prosa fehlen** auf lokalen Runden (Objekte, Haken, Zeugen) | hybrid 4/28 Züge, mechanisch 19/78 | Kampfende bleibt im Hybridmodus erzählt; `fightMemory` lesbar machen; mechanisch nur für Routine |
| R2 | **NPC-Initiative zwischen Wendepunkten fehlt** (Flucht, Aufgabe, Abwarten kommen nur aus X) | im Archiv 1 wirksame Absicht in 28 Zügen; mit mehr Personen als Gegnern häufiger | `wavering`/`opening` erzählen bei Ansprechbaren; später ggf. strukturierte NPC-Entscheidung am Beat (E5) |
| R3 | **Die Uhr steht im Kampf** (die Engine bucht keine Kampfzeit) | sicher; Wirkung auf PULSE und Effektdauern gering bis mittel | E4: feste Kampfzeit durch die Engine |
| R4 | **N nimmt `combat_since` schlecht auf**: erzählt Schlag für Schlag nach, ignoriert, erfindet zusätzliche Treffer | unbekannt | Naturtest; Block ist kurz, bindend, gekappt; Rückfall auf `narrated` |
| R5 | **Beat-Zeile verleitet zur Überdramatisierung** (wankender Gegner gibt immer auf) | unbekannt | Zeile verlangt nichts; Naturtest |
| R6 | **Kampferöffnung ohne Prosa wirkt nüchtern** | unbekannt; 20/28 lokale Züge | E6; reichere Duell-Inszenierung (Teil II S2) |
| R7 | **Kein nachträgliches Erzählen** einer lokalen Runde (Swipe tut nichts) | sicher | Schalter erzählt die nächste Runde samt stiller Runden; Folgearbeit (05 §5.4) |
| R8 | **Rollenspielsatz** einer lokalen Runde verschwindet aus der Prompt-Historie | sicher, Absicht | Inhalt kommt über `combat_since`; E7 |
| R9 | **Kanonkonflikt** (KANON l.363) bis zur Nutzerentscheidung | sicher | E3 |
| R10 | **Schwellen 25/50 %** passen nicht zum Spielgefühl | unbekannt | zentral in `THRESHOLDS`; Naturtest |
| R11 | **Beats für Ansprechbare, Verstärkung, Begleiter** sind nie an echten Daten beobachtet | sicher (Datenlücke) | synthetische Tests; Naturtest mit Person als Gegner |
| R12 | **Experiment-Standard `hybrid`** in `index.js` DEFAULTS: ein Build vom Branch verhält sich ohne Einstellung hybrid | nur Experiment | Integration zuerst mit `narrated` ([07 §3](07_ENTSCHEIDUNGEN_UND_INTEGRATION.md#3-vorschlag-für-die-spätere-produktintegration)) |

Befunde der adversarialen Prüfung zu Randfällen (Revisionen, mehrere Kämpfe zwischen zwei Antworten, Kappe, Standardpfad) stehen in [08](08_PRUEFUNG.md).

## 3. Grenzen dieser Forschung

1. **Keine echten Modellantworten.**
   - Erzählqualität, Aufnahme von `combat_since` und `COMBAT BEAT` sowie Abwechslung sind Hypothesen.
   - Wartezeiten mit Featherless sind aus Aufnahmen geschätzt.
2. **Sandbox mit Mock.** Gemessen ist der Ablauf in SillyTavern ohne Modellzeit, nicht das Gefühl einer echten Sitzung.
3. **Kleines, einseitiges Archiv.**
   - 50 Kämpfe, Median 2 Eingaben.
   - Keine Verhandlung, kein sapienter Gegner, keine Verstärkung, kein fallender Begleiter.
   - Nur ein menschlicher Spieler (Fixtures) und ein Stub (II-B).
4. **Kontrafaktische Drift.** Das Replay bewertet Züge auf dem Verlauf des **erzählten** Archivs. Ein echter Hybridlauf würfelt ab der ersten lokalen Runde anders, weil X Würfel verbraucht.
5. **Keine vollständige Testsuite**, keine Replay-Migration (auftragsgemäß). Zwei vorbestehende Testfehler bestehen auf .302 und im Experiment gleichermaßen.
6. **Klassenbalance und Kampfwerte** wurden nicht verändert und nicht neu bewertet.
