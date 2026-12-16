# 08 · Adversariale Prüfung des Prototyps und der Zahlen

[← Übersicht](README.md)

**Gegenstand:** der Berichtsentwurf (Doku-Branch `claude/friendly-brown-nnmtsd` @ `da429892`) und der Experimentierbranch @ `5f9d2d4a`.
**Ergebnis:** 58 Befunde, davon 38 bestätigt, 19 teilweise bestätigt, 1 widerlegt. Alle Fehler im Prototyp sind behoben und getestet (`796b7155`), alle Zahlen im Bericht neu erhoben (Replay v3). Offen oder zurückgestellt sind 6 Punkte, die keine Codefehler der Kampfregie sind (§3).

Dies ist eine Eigenprüfung. Sie ersetzt nicht die unabhängige GPT-Gegenprüfung, die vor jeder Entscheidung vorgesehen ist.

---

## 1. Methode

- **Vier Prüfbereiche**, je ein Prüfer mit dem Auftrag, Fehler zu **finden**, und ein zweiter mit dem Auftrag, jeden Befund **zu widerlegen** (8 Agenten):

  | Bereich | Kürzel | Befunde |
  |---|---|---|
  | Pipeline, Host und UI (Revisionen, Neuladen, Systemantworten, Einstellungen, Probe) | KR-RT | 11 |
  | Kampfsemantik (Beats, Schicksale, Schaden, mehrere Kämpfe, Ende) | CS | 18 |
  | Kanon und Entscheidungen (Umfang, NPC-Initiative, Bühne, Quittung) | C | 11 |
  | Messdaten und Zahlen des Berichts | M | 18 |

- Jeder Befund wurde mit eigenen Skripten am Code und an den Daten nachgestellt (Node, Szenario-Fixtures, Archiv). Ein Befund gilt als **bestätigt**, wenn der Gegenprüfer ihn reproduzierte, als **teilweise**, wenn der Kern stimmt, Schwere oder Folgerung aber überzogen sind, und als **widerlegt**, wenn er nicht hält.
- Danach: Behebung im Experimentierbranch, neue Tests, neuer Replay über das Archiv (`werkzeuge/cue_replay3.mjs`), neue Sandbox-Probe, Neufassung aller Kapitel.

## 2. Befunde, Urteil und Stand

**Stand:** behoben = Code geändert und getestet · korrigiert = Bericht geändert · dokumentiert = als Grenze, Risiko oder Entscheidung aufgenommen · zurückgestellt / offen = siehe §3.

### 2.1 Pipeline, Host und UI

| # | Befund | Urteil | Stand |
|---|---|---|---|
| KR-RT-01 | Regenerate auf das Panel einer lokalen Runde löscht es und stellt nichts wieder her | bestätigt | **behoben**: die Engine postet dasselbe Panel neu, ohne Buchung und Aufruf; Test und Sandbox-Prüfung `hybridRegenerateKeepsPanel` |
| KR-RT-02 | Eine `#system`-Antwort oder eine leere Antwort gilt als „letzte Antwort“; die stillen Runden davor erreichen den Erzähler nie, und Systemanfragen erhalten den Block | bestätigt | **behoben**: `lastToldIndex` überspringt solche Antworten; Systemanfragen ohne Block; Test |
| KR-RT-03 | Mechanisch: zwei Kämpfe zwischen zwei Antworten werden nach Rundennummer vermischt, das Ende des ersten (XP, Beute, Stufe) verschwindet | bestätigt | **behoben**: ein Abschnitt je Kampf mit eigenem Ende; Test |
| KR-RT-04 | „Kein Modellaufruf“ wird nicht erzwungen: ein werfender Stub wird geschluckt, die Probe zählt nur Erzähleraufrufe | bestätigt | **behoben**: zählender Stub in den Tests, Probe zählt alle Aufrufe jedes Zwecks |
| KR-RT-05 | Standard für bestehende Installationen ist `hybrid` und gilt sofort, auch mitten im Kampf | teilweise | **behoben**: Standard `narrated` |
| KR-RT-06 | „Bucht, was eine erzählte Runde bucht“ gilt nur für die Spielernachricht; die Buchungen am Antwortende entfallen bei lokalen Runden | bestätigt | **dokumentiert**: [05 §2](05_ZIELARCHITEKTUR.md#2-invarianten), [06 R13](06_KOMPONENTEN_RISIKEN_GRENZEN.md#2-risiken), Folgearbeit 05 §5; Testaussage auf Spieler-Events eingeschränkt |
| KR-RT-07 | Die Kappe von 420 Tokens für `combat_since` wird nicht eingehalten (Gruppenkampf 588) | teilweise | **behoben**: der Block hält die Kappe selbst ein; Test mit zehn Kämpfern über acht Runden |
| KR-RT-08 | Tooltip „Mechanisch: … auch das Ende“ stimmt nicht, Tod und Entwicklung werden erzählt | bestätigt | **behoben**: neuer Tooltip je Modus |
| KR-RT-09 | Die Neulade-Prüfungen der Probe sind fast trivial | teilweise | **behoben**: Neuladen **mit** unerzählter Runde (`hybridReloadUntold`) vergleicht Ausblendung, Record, Panel und Block |
| KR-RT-10 | Jeder HUD-Zug (Reise, Handel, Gilde) läuft in den neuen Modi zusätzlich durch die Regie | teilweise | **behoben**: Regie nur bei einem Kampf-Outcome |
| KR-RT-11 | Chronik und Erzählerhistorie überspringen lokale Runden ganz | bestätigt | **dokumentiert** (Designfrage): 05 §2, Folgearbeit 05 §5 |

### 2.2 Kampfsemantik

| # | Befund | Urteil | Stand |
|---|---|---|---|
| CS-01 | wie KR-RT-02 (Systemantwort verdeckt stille Runden) | bestätigt | **behoben** |
| CS-02 | „Bindender“ Schaden ignoriert Barrieren (`final` statt verlorener HP) | bestätigt | **behoben**: verlorene HP, dahinter „(+N absorbed)“ |
| CS-03 | Ein kapitulierter Gegner heißt in der Endzeile „defeated“ | bestätigt | **behoben**: Schicksal aus dem Engine-Zustand (dead / fled / surrendered / stood down by terms) |
| CS-04 | Beat-Texte nennen Geflohene oder Kapitulierte „down“ bzw. „fell“ | bestätigt | **behoben**: `ally_down`/`champion_down` nur bei 0 HP oder besiegt; Flucht und Kapitulation als `cast` |
| CS-05 | wie KR-RT-03 (zwei Kämpfe vermischt) | teilweise | **behoben** |
| CS-06 | In der Eröffnungsrunde feuert kein Zustands-Beat (kein Vorher-Zustand) | bestätigt | **behoben**: Eröffnung gegen den Kampf bei voller Stärke; Test |
| CS-07 | Ein Seitenwechsel gibt keinen Beat, der Block verliert `turned` | bestätigt | **behoben**: `cast`/`turned`, im Block „(turns on Alaric)“ |
| CS-08 | Endet ein Kampf lokal, fehlt dem nächsten erzählten Zug der Schutz gegen doppelte Beute | bestätigt | **zurückgestellt**: nur `mechanical`; P1-Voraussetzung vor dessen Freigabe ([05 §5](05_ZIELARCHITEKTUR.md#5-folgearbeiten-nach-priorität)) |
| CS-09 | wie KR-RT-07 (Kappe) | teilweise | **behoben** |
| CS-10 | „Tod und Entwicklung immer erzählt“ deckt Stufenaufstiege nicht; im mechanischen Modus bleibt der Tod eines Gefährten lokal | teilweise | **dokumentiert**: Entscheidung [07 E13](07_ENTSCHEIDUNGEN_UND_INTEGRATION.md); Stufenaufstieg steht im Block `combat_since` |
| CS-11 | Personen fliehen, kapitulieren oder verhandeln nur über erzählte Absichten; lokale Runden erzeugen keine | teilweise | **teilweise behoben**: zweite Schwelle 25 %, `turning` bei jedem ausscheidenden Kameraden, `hybrid_strict` erzählt jede Runde gegen Personen; Rest ist Entscheidung [07 E5](07_ENTSCHEIDUNGEN_UND_INTEGRATION.md) |
| CS-12 | Gefaltete Zeile heißt „R1–1“ und verliert alle Ereignisse außer Treffern | bestätigt | **behoben**: „R1“, Notizen für Gefallene, Flucht, Kapitulation, Seitenwechsel, Gegenstände |
| CS-13 | Schritte verlieren Bedeutung (rohe Koordinaten, Fähigkeitseffekte fehlen) | bestätigt | **behoben**: „closes in“, „sprints closer“, Effekte gekürzt |
| CS-14 | Die Endzeile lässt Fakten weg, die der erzählte Pfad an derselben Stelle nennt | bestätigt | **behoben**: XP mit Pool-Anteilen, Stufensatz, PP auch der Gefährten, LP, Sonderbelohnung, Beute |
| CS-15 | Gemischte Sprache, ungenaue Modusbeschreibung | bestätigt | **behoben** |
| CS-16 | Der „erzählte Zug“ im Test des mechanischen Modus ist kein echter | bestätigt | **behoben**: echter Folgezug über `prepareGenerationAsync` |
| CS-17 | Beats für Ansprechbare nur synthetisch getestet; kein Fixture hat einen sapienten Gegner | bestätigt | **offen** (Datenlücke) → Naturtest |
| CS-18 | Grund `no_round` steht auch für tatsächlich gespielte Runden | teilweise | **behoben**: Grund `refused` |

### 2.3 Kanon und Entscheidungen

| # | Befund | Urteil | Stand |
|---|---|---|---|
| C1 | Der Hybridumfang ist breiter als der freigegebene Umfang N3/AP-13/U34-07 (Gruppe, Personen, Flucht bleiben lokal) | teilweise | **behoben**: Modus `hybrid_strict` mit genau diesem Umfang; Entscheidung [07 E12](07_ENTSCHEIDUNGEN_UND_INTEGRATION.md) |
| C2 | Die Wahl, *wann* erzählt wird, entscheidet auch, *was* geschehen kann: lokale Runden schließen NPC-Initiative aus | teilweise | **dokumentiert**: 05 Invariante 2, Kanonvorschlag E3, Entscheidung E5 |
| C3 | wie CS-06 (Eröffnung) | bestätigt | **behoben** |
| C4 | Für eine unerzählte Kampfrunde unter Bedrohung gibt es noch keine Kanongrundlage, der Experimentstandard liefert sie aber aus | teilweise | **behoben** (Standard `narrated`); Grundlage bleibt Entscheidung [07 E3](07_ENTSCHEIDUNGEN_UND_INTEGRATION.md) |
| C5 | TECH-06 „gleiche Weltresultate“ und AP-13 „keine verlorenen relevanten Deltas“ sind nicht erfüllt, ohne dass eine Entscheidung den Verlust abfragt | teilweise | **dokumentiert**: neue Entscheidung [07 E11](07_ENTSCHEIDUNGEN_UND_INTEGRATION.md); Widerspruch zur Absicht `hold` in 03 aufgelöst |
| C6 | Der lokale Pfad hängt nicht an der aktiven Bühne; in der klassischen Ansicht wird Kampf zu langen Systempanels | bestätigt | **behoben**: Hybridmodi nur mit aktiver Bühne (`no_stage`); Entscheidung [07 E14](07_ENTSCHEIDUNGEN_UND_INTEGRATION.md) |
| C7 | Die Quittung ist das volle Zug-Panel, nicht die kompakte Quittung aus ENT-474 | teilweise | **zurückgestellt**: [07 E8](07_ENTSCHEIDUNGEN_UND_INTEGRATION.md), P1 vor Integration |
| C8 | wie KR-RT-07 (Kappe) | teilweise | **behoben** |
| C9 | Beats und Vorbedingungen bilden eine wachsende Sonderfallliste mit Kopplung an Runtime-Felder; Stufenaufstieg fehlt in `growth` | teilweise | **teilweise behoben**: Gewichte und `TOLD` statt Moduszweigen; Kopplung dokumentiert (05 §4), Stufenaufstieg als Entscheidung E13 |
| C10 | wie KR-RT-05 (Standard) | bestätigt | **behoben** |
| C11 | Beat `wavering` ist eine HP-Schwelle, als Moral formuliert; C2-F3 wird als „abgelehnt“ zitiert, was nicht stimmt | bestätigt | **behoben**: Beat `talker` mit neutralem Text; C2-F3-Zitate in 01, 02, 05, 07 berichtigt, Grundlage ist ENT-28 |

### 2.4 Messdaten und Zahlen

| # | Befund | Urteil | Stand |
|---|---|---|---|
| M1 | Kopfzahlen stammen aus einem überholten Replay (doppelt gezählte Pilotaufnahme, alter Regie-Code) | teilweise | **korrigiert**: Replay v3 ohne Pilot mit dem Code `796b7155` |
| M2 | „N 81 Aufrufe“ zählt nur Aufrufe mit Zeit | bestätigt | **korrigiert**: 93 gelaufen, 81 mit Zeit, überall getrennt |
| M3 | Fixture-Modellzeit je Kampfzug (37,9 s) und Sitzungssumme sind durch u28 zu niedrig | bestätigt | **korrigiert**: 41,8 s ohne u28; Sitzungssumme mit Hinweis |
| M4 | „Der Erzähler erfindet Mechanik: 17 Verwerfungen“: Zahl stimmt, mehrere sind Überlesungen von X | bestätigt | **korrigiert** (01, 03) |
| M5 | „Runden in der Kampfmitte ohne eigene Worte bringen praktisch nie etwas“ ist überzogen: 4 von 14 | bestätigt | **korrigiert** (README, 01) |
| M6 | Zusatzkosten an erzählten Zügen sind größer als der Block allein (≈ 2 % statt ≈ 1 %) | teilweise | **korrigiert** (03 §3.3) |
| M7 | „Wartezeit“ behandelt N + X als Wartezeit des Spielers; Fixture- und II-B-Erzählerzeit sind verschiedene Größen | bestätigt | **korrigiert**: Obergrenze, Größen benannt (01, 03, 04) |
| M8 | Vergleichstabelle zählt den Sandbox-Anteil doppelt | bestätigt | **korrigiert** (03 §5, 04 §2.2) |
| M9 | „Die Prozentwerte unterschätzen die Einsparung“ hat die falsche Richtung | bestätigt | **korrigiert**: Anteile sänken leicht, absolute Werte stiegen |
| M10 | „≈ 39 s je lokaler Runde“ teilt durch alle Runden, obwohl nicht alle Erzählerzeit haben | bestätigt | **korrigiert**: N und X getrennt geteilt (≈ 44 s) |
| M11 | Kontrafaktische Verlustzählungen als „gemessen“ gekennzeichnet; antwortseitige Engine-Ereignisse nicht gezählt | bestätigt | **korrigiert**: als Replay/kontrafaktisch gekennzeichnet; Gildensiegel gezählt (17 von 44) |
| M12 | Kategorienzahlen der Verluste im mechanischen Modus um eins daneben | bestätigt | **korrigiert** |
| M13 | „12 HUD-Züge mit eigenem Text im Kampf“ enthält eine Story-Aktion vor dem Kampf | teilweise | **korrigiert**: 11 HUD + 1 Freitext |
| M14 | „3–4,5 s früher ruhig“ beruht auf Einzelläufen und mischt Kämpfe | bestätigt | **korrigiert**: gleicher Kampf, gleiche Runde, n = 1: ≈ 2,7–3,0 s |
| M15 | Blockzahl `combat_since` im mechanischen Modus um eins daneben | bestätigt | **korrigiert**: Replay mit Host-Semantik |
| M16 | „Etwa 30 Zeilen Anbindung“ untertreibt | **widerlegt** | keine Änderung nötig; nach den Korrekturen neu gezählt: 44 Zeilen ohne Kommentare |
| M17 | „78 % der Kämpfe mit genau einer Erzählung“ ohne die Basis 44 % | bestätigt | **korrigiert**: neue Zahl 64 % immer mit Basis 44 % |
| M18 | Arbeitsnotiz R6 schreibt `object.marked` an Kampfenden X zu; es ist das Gildensiegel der Engine | bestätigt | **korrigiert**: Hinweis in [analyse/](analyse/README.md); Bericht behandelt das Siegel als Engine-Buchung |

## 3. Offen und zurückgestellt

| Punkt | Stand | wo |
|---|---|---|
| Beuteschutz nach lokalem Kampfende (CS-08) | zurückgestellt; nur `mechanical` | 05 §5 P1, 06 R12 |
| Kompakte Quittung (C7) | zurückgestellt; vor Integration | 07 E8 |
| Buchungen am Antwortende bei lokalen Runden (KR-RT-06) | dokumentiert; Folgearbeit | 05 §2, 06 R13 |
| Chronik ohne lokale Runden (KR-RT-11) | Designfrage | 05 §5 |
| Ansprechbare Gegner nur synthetisch geprüft (CS-17) | offen, Datenlücke | Naturtest |
| NPC-Initiative zwischen Wendepunkten (C2, CS-11) | Entscheidung | 07 E5 |

Dazu kommt ein Punkt, den die Prüfung nicht gefunden hat, der Replay aber zeigt: Ob eine Gildenabgabe ohne das `quest.ready` der Prosa gelingt, ist ungeprüft (06 R14, nur `mechanical`).

## Stand des Experimentierbranchs

`experiment/hybrid-combat-architecture` auf `origin`, Basis `8a79798b` (.302):

| Commit | Inhalt |
|---|---|
| `b6039999` | Kampfregie: lokale HUD-Kampfrunden ohne Erzähler und Extraktor |
| `5f9d2d4a` | Schalter sichtbar, Tod und Wachstum immer erzählt, ST-Sandbox-Probe |
| `796b7155` | Befunde der adversarialen Prüfung behoben (dieses Kapitel) |

Diff gegenüber `8a79798b`: 13 Dateien, +854/−7 (Modul 297, Tests 329, Probe 166, Anbindung 58 Zeilen, davon 44 ohne Kommentare).

**Prüfungen auf `796b7155`:**

| Prüfung | Ergebnis |
|---|---|
| `tests/v4/kampfregie.test.js` | 11/11 |
| gezielte Auswahl (`combat context runtime host narrator party loot stage kampfregie action`, 97 Dateien) | 545/546; der eine Fehlschlag (`r281_context_register` F5a) ist auf `8a79798b` identisch (534/535 bei 96 Dateien) |
| UI-Profil (92 Dateien) | 516/516 |
| `r277_places` (außerhalb der Auswahl) | schlägt auf beiden Ständen gleich fehl, vorbestehend |
| `narrated` gegen `8a79798b` | Kontext und Record byte-gleich (10/10 Einträge, mit und ohne Einstellung) |
| SillyTavern-Sandbox `kampfregie_probe.mjs` (Mock, isoliert) | 17/17 |
| Replay v3 über das Archiv | [03 §3](03_MESSUNGEN.md#3-kampfregie-replay-über-das-archiv), Daten in [daten/](daten/README.md) |

Nicht ausgeführt (auftragsgemäß): vollständige historische Testsuite, Replay-Migration, Referenzanpassung, bezahlte Modellaufrufe.
