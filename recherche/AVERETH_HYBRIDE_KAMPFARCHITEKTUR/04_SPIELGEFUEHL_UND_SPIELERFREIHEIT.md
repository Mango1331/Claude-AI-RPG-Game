# 04 · Wirkung auf Spielgefühl und Spielerfreiheit

[← Übersicht](README.md) · Zahlen: [03 Messungen](03_MESSUNGEN.md) · Bilder: [SICHTUNG.html](SICHTUNG.html)

**Vorbehalt.** Ohne echte Modellantworten lassen sich Erzählqualität und das gefühlte Tempo mit einem echten Anbieter nicht beurteilen. Alles dazu ist hier als **Hypothese** markiert und als Prüffrage für den [Naturtest](07_ENTSCHEIDUNGEN_UND_INTEGRATION.md#4-plan-für-den-gemeinsamen-naturtest) aufgenommen.

---

## 1. Wie sich ein Kampf anfühlt, je Modus

**Beispiel A: Solo-Jagd gegen drei Wölfe**, vier HUD-Eingaben, keine eigenen Worte, Bühne aktiv.

| Eingabe | erzählt (heute) | hybrid | hybrid_strict | mechanisch |
|---|---|---|---|---|
| 1 Eröffnung | Film → N-Prosa → X → frei | Film + Quittung → frei | Film + Quittung → frei | Film + Quittung → frei |
| 2 erster Wolf fällt | Film → N → X | Film + Quittung | Film + Quittung | Film + Quittung |
| 3 letzter Wolf steht allein | Film → N → X | **Film → N → X** (Beat `last`) | **Film → N → X** (`last`) | Film + Quittung |
| 4 Kampfende | Film → N → X | **Film → N → X** (Beat `closing`); N fasst die stillen Runden in ein bis zwei Sätzen zusammen und erzählt das Ende | wie hybrid | Film + Quittung + Belohnung; N erzählt die Runden und das Ende beim **nächsten** erzählten Zug |

Gegen Banditen statt Wölfe (Personen, `minds`) oder mit einem Gefährten (`company`) erzählt `hybrid_strict` jede Runde wie heute; `hybrid` bliebe bei Runde 1 und 2 lokal, außer die Banditen sind ansprechbar (dann erzählt schon die Eröffnung, `opening`).

**Beispiel B: Boss mit Begleiter (s07, Ossuary Lord und Ossen)**, aus der Sandbox-Probe.
- **Hybrid:**
  - Runde 1 lokal.
  - Runde 2 erzählt, weil der Boss unter 50 % fällt (`champion`).
  - Runde 3 erzählt Ende und Entwicklung.
  - Zusammen 2 statt 3 erzählter Züge.
- **Mechanisch:**
  - Runden 1 und 2 lokal.
  - Runde 3 wird nur erzählt, weil eine Fähigkeit greift (`growth`).

**Beispiel C: Gruppenkampf (s09, Sera, Dann Weaver und vier Gnasher-Echsen)**.
- **Hybrid:** Die Eröffnungsrunde tötet drei der vier Echsen und wird deshalb erzählt (`last`); Runde 2 erzählt das Ende. Hier spart hybrid nichts.
- **hybrid_strict:** beide Runden erzählt (Gefährten, `company`).
- **Mechanisch:** beide Runden lokal.
  - Stufenaufstieg, Beute und Fähigkeitsfortschritt zeigen Quittung und Belohnungsplakette ([Bild](bilder/kr-mechanical-r2-after.jpg)).
  - Den Kampf erzählt der nächste erzählte Zug („The fight ENDED in these rounds …“).

## 2. Tempo

### 2.1 Gemessen in der Sandbox (Mock antwortet sofort)

Gemessen wird die Wandzeit ab dem Klick auf „Aktion senden“, je Bedingung **ein** Lauf (n = 1). Der Mock-Erzähler antwortet sofort, der Mock-Extraktor nach ≈ 0,3 s; die Zahlen zeigen also im Wesentlichen den Ablaufanteil ohne Modellzeit.
- **„ruhig“:** Die Generierung ist beendet, ST hat gespeichert, und das Messwerkzeug hat danach 300 ms Ruhe abgewartet.
- **„Welt“:** Der Weltabgleich ist abgeschlossen, oder die letzte Nachricht ist ein Systempanel.

| Zug | Weg | gebucht | Ergebnisanzeige der Bühne | ruhig | Welt fertig |
|---|---|---|---|---|---|
| hybrid R1 (Boss s07) | lokal | 1,32 s | 1,94 s | **5,07 s** | 5,37 s |
| mechanisch R1 (Gruppe s09) | lokal | 0,80 s | 1,30 s | **3,95 s** | 4,16 s |
| mechanisch R2 (Gruppe, Ende) | lokal | 0,87 s | 1,35 s | **3,42 s** | 3,43 s |
| hybrid R2 (Boss, Beat `champion`) | erzählt | 1,30 s | 1,99 s | 7,80 s | 7,84 s |
| hybrid R3 (Boss, Ende + Entwicklung) | erzählt | 1,85 s | 2,27 s | 7,56 s | 7,58 s |
| Schalter R1 (Boss, „Runde erzählen“) | erzählt | 1,37 s | 1,95 s | 7,72 s | 7,74 s |
| Schalter R2 (Boss) | erzählt | 1,61 s | 2,46 s | 8,04 s | 8,10 s |
| erzählt R1 (Boss, Modus `narrated`) | erzählt | 1,49 s | 2,13 s | 8,02 s | 8,09 s |

- **Befund [gemessen, n = 1]:** In derselben Runde desselben Kampfes (s07 R1) ist die lokale Runde ≈ 2,7–3,0 s früher ruhig als die erzählte (5,07 s gegenüber 7,72 s mit Schalter und 8,02 s im Modus `narrated`). Vergleiche über verschiedene Kämpfe (etwa die mechanische Gruppenrunde mit 3,4 s) sind hier bewusst nicht gezogen.
- **Ursache:** Der erzählte Weg speichert zweimal mehr und wartet auf die Prüfung der Extraktion (1,4–1,9 s in den Weltzeiten der Probe, dazu ≈ 0,3 s Mock-Extraktor).
- **Restaufwand lokal (Optimierung, kein Blocker):**
  - Bis zur Buchung vergehen 0,8–1,3 s, weil Bind-Save und ST-Generate durchlaufen.
  - Bis „ruhig“ vergehen 3,4–5,1 s, davon 0,3 s Messwerkzeug.
  - Dieser Teil ist für Gilde und Handel heute derselbe.

### 2.2 Geschätzt mit aufgezeichneter Modellzeit

Zu den gemessenen Ablaufzeiten kommt bei jedem erzählten Zug die Modellzeit von N und X dazu. Der Composer bleibt gesperrt, bis N erzählt hat **und** X fertig ist („Weltabgleich läuft“); die nächste Eingabe lässt sich in dieser Zeit nur vormerken. N läuft gestreamt, der Spieler liest also schon während N. N + X seriell ist deshalb die **Obergrenze** der gefühlten Wartezeit und zugleich etwa die Sperrzeit bis zur Freigabe; wie viel davon als Warten empfunden wird, ist nicht aufgezeichnet.

| Datenquelle | Summe der Mediane von N und X je Kampfeingabe (User34: Mittel) | lokal (Ablauf, Sandbox) | erzählt, Obergrenze (Ablauf ≈ 8 s + N + X) |
|---|---|---|---|
| II-B (OpenRouter, GLM-5.3-Flash) | 4,5 s + 2,0 s ≈ 6,6 s | ≈ 3,5–5 s | ≈ 15 s |
| persönliche Fixtures (.270–.288) | 24,3 s + 12,7 s ≈ 37,0 s | ≈ 3,5–5 s | ≈ 45 s |
| User34 (.298, Featherless) | 29,8 s + 15,4 s = 45,2 s (Mittel) | ≈ 3,5–5 s | ≈ 53 s |

**Je Kampf** [geschätzt aus dem Replay, 50 archivierte Kämpfe]:

| | erzählt | hybrid | hybrid_strict | mechanisch |
|---|---|---|---|---|
| erzählte Kampfeingaben je Kampf | 1,86 | **1,44** | 1,64 | 0,30 |
| Anteil Kämpfe mit genau einer Erzählung | 44 % | **64 %** | 60 % | 14 % |
| eingesparte N+X-Zeit (aufgezeichnete Fixtures-/II-B-Zeiten) | – | **21 %** | 13 % | 72 % |
| lokale Eröffnungen / übrige lokale Züge | – | 13 / 8 | 8 / 3 | 39 / 39 |

**Hypothese für den Naturtest:** Im Hybridmodus wird der Kampf häufiger zur „Folge schneller Runden mit einem erzählten Abschluss“. Das entspricht dem Wunsch aus S5 („zehn Slimes …“); den Umfang von U34-07 (nur allein gegen Kreaturen) trifft genau `hybrid_strict`. Ob die erste Runde **ohne** Prosa zu nüchtern wirkt, ist offen ([07 E6](07_ENTSCHEIDUNGEN_UND_INTEGRATION.md)): 13 der 21 hybrid-lokalen Züge sind Kampferöffnungen.

### 2.3 Solo und Gruppe

- **Gruppen-Filme** dauern bei 1× bis ≈ 30 s (R5). Damit wird in einer lokalen Gruppenrunde **der Film** zur Taktzeit, nicht mehr das Modell. Tempo 2×/3×, „Reduziert“ und Überspringen gibt es bereits (ENT-469/475). Es gibt keine künstliche Pause.
- **Solo-Runden** sind kurz (Basic Attack ≈ 2,7 s). Lokal folgen sie dicht aufeinander, das betrifft U34-08 „kurze Duelle zu abrupt“.
  - Die Kampfregie ändert nichts an der Inszenierung.
  - Abhilfe wäre eine reichere Duell-Inszenierung, kein Warten (Teil II S2).
- **Vorbereitung während der Animation:**
  - Nach einer lokalen Runde ist der Composer frei, sobald gespeichert ist; der Film darf noch laufen.
  - Tastenkürzel wählen schon während des Films (R5 §4).
  - Senden bricht den Film ab („Überspringen durch Handeln“).
  - Das entspricht ENT-469/475 ohne neue Vormerk-Logik.
  - **Nicht geprüft:** ob sich das Abbrechen des Films durch Senden in einer echten Sitzung gut anfühlt → Naturtest.

## 3. Verständlichkeit der Ergebnisse

- **Lokale Runde:** Sie zeigt Film, Zugbilanz, Turn-Card „Was hat sich geändert?“ und bei Sieg die Belohnungsplakette. Dazu kommt das Systempanel mit den Zeilen des bisherigen Zug-Panels ([Bild](bilder/kr-hybrid-r1-after.jpg)).
- **Befund:** Das Panel ist **lang und technisch**: HP aller Kämpfer, Reichweiten, Ressourcen.
  - ENT-474 verlangt für Routinen „kompakte Quittungen“.
  - **Vorschlag:** Die Quittung zeigt die Zugbilanz-Zeilen der Bühne (eine Zeile je Schritt, `combatResult().timeline[].text`) und das Kampfende. Das volle Panel steht hinter „Details“ (Folgearbeit, [05 §5](05_ZIELARCHITEKTUR.md#5-folgearbeiten-nach-priorität)).
- **Turn-Card:** Sie zeigt heute keinen Schaden an Gegnern, keine Besiegten und keine Gefährten-HP (R5 §5.5). Bei erzählten Zügen ersetzt die Prosa diese Information, bei lokalen fehlt sie in der Karte. Film und Panel tragen sie.

## 4. Spielerfreiheit

| Aspekt | Wirkung | Status |
|---|---|---|
| Freitext im Kampf | unverändert: Planner → Engine → N → X | geprüft (Tests, Probe) |
| HUD-Aktion mit eigenem Text | immer erzählt (`own_words`); im Modus `hud_free` mit Planner wie heute | geprüft |
| HUD-Aktion ohne Text, Wunsch nach Erzählung | Schalter „Runde erzählen“, gilt nur für diese Sendung | geprüft (Probe `askTold`, `askNotSticky`) |
| Kapitulation, Verhandlung, Party-Befehle | immer erzählt bzw. Systempfad wie heute (`negotiation`, `system`) | Code geprüft; **keine Archivdaten** |
| Befehle an Begleiter in eigenen Worten | erzählt; von 11 archivierten HUD-Zügen mit eigenem Text im Kampf sind 7 solche Befehle und 4 Rede mit dem Boss | Replay geprüft |
| **Rollenspielsatz einer lokalen Runde** | Wie bei Gilde und Handel wird die Spielernachricht `is_system`, verschwindet also aus der Prompt-Historie. N erfährt die Runde über `combat_since`. | Absicht, aber Entscheidungspunkt ([07 E7](07_ENTSCHEIDUNGEN_UND_INTEGRATION.md)) |
| Nachträglich erzählen | Swipe und Continue auf eine lokale Quittung tun nichts (wie bei Gilde und Handel); Regenerate stellt dieselbe Quittung wieder her. Die **nächste** Eingabe kann mit dem Schalter erzählt werden und erzählt die stillen Runden mit. | Folgearbeit |
| Klassische Ansicht ohne Bühne | Hybridmodi erzählen dort jede Runde; nur `mechanical` zeigt Runden als Systempanel | geprüft (Test) |

**Erzählerische Freiheit des Narrators an erzählten Zügen:**
- Unverändert bleiben Vertrag, Engine-Bindung (`RESOLVED`), Firewall und X.
- Neu sind:
  - die **Bindung an die stillen Runden** (dieselbe Art Bindung wie `RESOLVED`),
  - die **Beat-Zeile** als Begründung ohne Anweisung („How those involved take it is the narrator's to show“).
- NPC-Initiative, Verhandlungsangebote, Flucht, Hilferufe und neue Wesen bleiben dem Erzähler überlassen, **wenn erzählt wird**. In lokalen Runden entsteht nichts davon neu aus der Erzählung; die Engine setzt nur eine begonnene Flucht fort und lässt nicht feindselige, unverletzte Personen sich zurückhalten (05 Invariante 2). Die Wahl, *wann* erzählt wird, entscheidet damit auch, *ob* NPCs zwischen zwei Wendepunkten aus eigenem Antrieb handeln können ([07 E5](07_ENTSCHEIDUNGEN_UND_INTEGRATION.md)).

**Was an lokalen Runden fehlt** [Replay, kontrafaktisch, [03 §4](03_MESSUNGEN.md#4-was-auf-lokalen-runden-verloren-ginge)]:
- **Spontane NPC-Reaktionen** aus der Prosa: Im Hybridmodus nur wirkungslose `attack`-Absichten. Der junge Wolf, der einmal abwartete (`hold`), wird seit der Korrektur erzählt (`last`); im mechanischen Modus ginge seine Absicht verloren.
- **Ausgeschmückte Weltdetails:** 4 von 21 hybrid-lokalen Zügen trugen einen Beitrag mit Weltwert, nämlich ein rostiges Schwert, ein Goblin-Horn mit Hornsignal-Haken (zwei Züge) und den Respekt eines Holzfällers. In `hybrid_strict` bleibt davon nur das Schwert (1 von 11).
- **Kampfzeit:** Die Uhr steht im Kampf heute schon still, außer X bucht ein `time`-Delta.

## 5. Abwechslung und Erzählqualität (Hypothesen für den Naturtest)

1. **Wendepunkte statt Wiederholung.**
   - Heute erzählt N jede Runde mit ≈ 240 Wörtern, auch die dritte gleichartige Wolfsrunde.
   - In der Kampfregie bekommt N weniger, aber begründete Anlässe: Boss schwer verletzt, Begleiter fällt, letzter Gegner, Ende.
   - Hypothese: Die Erzählung wird abwechslungsreicher und seltener redundant.
2. **Weniger erfundene Treffer.**
   - Die Bindung „fold them into one or two sentences … never again blow by blow“ und die Faltung älterer Runden geben N weniger Gelegenheit, zusätzliche Hiebe zu erfinden (KMA/05: ≈ 38 erfundene Treffer).
   - Gegenhypothese: N ignoriert den Block oder erzählt ihn doch Schlag für Schlag.
3. **Beat-Zeile.**
   - Risiko: Überdramatisierung, oder der Erzähler lässt den schwer verletzten Gegner immer aufgeben.
   - Dagegen: Die Zeile verlangt nichts und nennt keine Reaktion („is badly hurt“). Ob jemand aufgibt, bleibt eine Erzählentscheidung, und X bucht sie wie heute.
4. **Ende in lokaler Runde (mechanisch).**
   - Der nächste erzählte Zug ist oft ein Story-Zug, etwa „Ich durchsuche die Leichen“.
   - Ob N das Kampfende dort natürlich nachholt, ist offen.

## 6. Einordnung in klassische RPG-Muster (aus R8)

| Muster | Vorbild | in der Kampfregie |
|---|---|---|
| Auflösen → Zeigen → Erzählen getrennt | alle langlebigen Systeme | Engine → Bühne/Quittung → N nur an Beats |
| Auto-Pause-Prädikate | Pillars of Eternity, Pathfinder | Beat-Register aus gebuchten Daten |
| Gesprächsfenster an Zustandsschwellen | Persona Hold-up, Griftlands Panik, OSR-Moral | `talker` (`hurt`/`turning`) und `opening` öffnen die Erzählung, keine Moral-Automatik |
| Meilenstein-Einwürfe | Pokémon-Arenaleiter, BG3-Bosse | `champion`, `last`, `ally`, `peril` |
| Sammelerzählung am Kampfende | Wildermyth, D&D-Rückblick | `closing` + `combat_since` |
| Präsentation überspringbar, Eingabe wartet nie | Bravely 4×, Trails Turbo | vorhanden (ENT-469/475) |
| „Du kannst immer etwas versuchen“ | D&D, BG3 | eigene Worte erzählen immer |
| Erzähler entscheidet nicht über den Weg | (Fallgrube „LLM-Router“) | ENT-471 eingehalten |
