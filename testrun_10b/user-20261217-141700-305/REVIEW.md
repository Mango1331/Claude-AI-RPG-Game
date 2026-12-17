# User35 – Persönlicher Usertest .305 · GPT-Review

17.12.2026 · Alaric Red, Mage · Ashbridge/Mossback Warrens · Seed 1354905196.
Quellen: [Manifest](MANIFEST.md), vier lokale Originaluploads (Chat, Events, Spielerfeedback, ST-Log); nicht auf main veröffentlicht. Produktreferenz für statische Prüfung: A0 [004374b8](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/004374b8); tatsächlicher Installations-SHA nicht belegt. Keine Implementierung, neue Freigabe, Live-Modellaufrufe oder Produkttests.

## 1. Technische Auswertung

### Verlauf und Beleggrenzen

67 Chatnachrichten M0–66 (M = nullbasierter Index ohne Header), 33 Spielereingaben, 26 turn.begun einschließlich Erschaffung, sechs lokale #assign und ein #outfit; 22 Eingaben mit gespeichertem action_input (HUD), restliche lokale Befehle gesondert. Alle 48 Eventblöcke sind mit dem Chat konsistent; 572 Events, nicht doppelt gezählt. Engine 4.3.0-c.6.6.305, plan-c2.0-book, extract-6.3-atlas. Numerische Ergebnisse aus Eventexport, keine Browseraufzeichnung/Save-Neuladung. Profil adaptive in den Kampf-Records nachgewiesen.

| Turn | Vorgang | Bewertung |
|---|---|---|
| 1–3 | Mage, Flame Lance/Arcane Wave; Gildenankunft | Grundschleife funktioniert; Board 5 Angebote, 3 neue Familien neben Slime/Chief. |
| 4–5 | Registrierung, Annahme der Slime-Quest | Gildenbuchung 50→30 Gold, Guild Plate, Vertrag aktiv; mechanisch ohne LLM. |
| 6–8 | Miller’s Run, drei Slimes, Sieg in zwei Runden | 55 min Reise; 3 Gegner regelkonform besiegt, 540 XP, Stufe 3, 3 Gel, Siegel READY, Arcane Wave +18 PP. |
| 9–12 | Rückkehr, Abgabe, Rast, Chief-Vertrag | 55 min Rückweg; 30 Gold und 173 XP, Quest completed, Stufe 4. Kein Doppelbezahlen; 120-min-Rast und zweite Annahme erfolgreich. |
| 13–14 | Reise zum Tor, dann Eintritt Mossback | 20 + 15 min; Level 1, Abschnitt 1. |
| 15–17 | Scout-Gruppe, drei Runden | 3 Gegner besiegt, 683 XP, 16 HP erlitten; Arcane Wave und Basic Attack je +18 PP. |
| 18–24 | Rast, Abschnitte 2–4, Warriors, Chief | Abschnitt 2 bewusst ruhiger Fund-/Spurenraum, dann 3 Warriors (893 XP), Chief mit Flame Lance/Überraschung 129 Schaden (126 HP), 585 XP. Ebene 1 cleared, Quest READY, nicht abgegeben. |
| lok. M61–62 | Überlegenes F-Orb angelegt | item.equipped und object.consumed; MATK 10→18. |
| 25–26 | Abstieg und Kampf gegen 3 E-Goblins | Stufe 8 gegen 16/17/18, 3 Gegner bleiben nach Ambush am Leben; 54/40/47 Gegenschaden, HP 99→45→5→0, pc_dead=true. Keine wiederholte Buchung oder Fehlinterpretation belegt. |

**Abgrenzung Handel:** Registrierung und Questvergütung bestanden; kein Shopkauf, kein Verkauf, kein Feilschen und keine kombinierte Freitextzahlung. Deshalb keine Aussage über Abnahme des Handelsumbaus .304.

### Kampfregie: echter Vorteil, präzise Grenze

| T | Stimmenpfad | Ursache / Befund |
|---|---|---|
| 7,15,21 | A – mechanisch | Je 5 ms Engine-Record; keine P/N/X-Aufrufe; Auftakt/Ambush. |
| 8 | B – Short Commentary | 407 Input, 85 Output, 63 Wörter, 5.247 s; keine Extraktion; Abschluss + Beute + READY gebucht. |
| 16,17,22,24 | C – voll erzählt | combat_cue reason=social (letzter Goblin bzw. Kampfende). |
| 26 | C – voll erzählt | Tod, reason=always. |

5/9 Kampfaktionen nutzen noch N+X, aber 4/9 sparen den normalen Vollpfad. Für die fünf C-Runden zusammen 129.566 Prompt- und 2.162 Completion-Tokens; kombinierte N/X-Zeit je Runde Median 18,34 s, bis 40,89 s (Chief). Beim einzelnen B-Kommentar 492 Tokens gesamt; gegenüber dem Median eines N+X-Paares sehr stark reduziert, kein kontrollierter A/B-Latenzvergleich. Normale Goblins hatten fixed.sapient=false, werden in combat_director.js durch minded() trotzdem über humanoid-Anker als sozial klassifiziert. Das ist die implementierte .303-Regel, kein defekter Router. T16/17/22 sowie Tod T26 hatten X-Resultat mit null Deltas. T24 X mit drei Deltas und einem rejected. Empfehlung U35-01: Regie behalten; gezielte spätere Designpräzisierung statt Umbau: generische, nicht ansprechbare/unerinnerte Monster nicht allein wegen Körperform als sozial behandeln; normale letzte Gegner und Abschluss ggf. B, echte Personen/Verhandlung, bekannte Gesichter, Begleiter, Boss, relevante Weltantwort und Tod weiter C. Keine automatische Änderung der akzeptierten Regel; keine Abschaltung des Extractors in C.

### Modelle, Streaming und Performance

ST-Log: 29 Requests; 14 N (max_tokens 4096), 14 X (4000), ein B (220), **kein Planner-Request**. Alle Modellnamen zai-org/GLM-5.3-Flash, reasoning_effort low; aktiver Stil enthält „Let a local detail carry the setting“. Featherless nach Nutzerkontext. N 12 nonstream und 2 stream (T13,14); danach wieder nonstream. Alle 27 nonstream-Abschlüsse stop, keine leere X-Antwort; bei zwei Streaming-N fehlen abschließende Usage-Daten im Serverlog. N: 162.273 Input / 4.731 Output (12 mit Usage); X: 167.604 / 4.608 (alle 14); B: 407 / 85. **Mindestens 330.284 Input- und 9.424 Output-Tokens**, keine erfundene Summe für Streaming. N-Median 20,90 s (14 Records, 11,83–28,06), X-Median 13,95 s (2,96–37,65), modellbezogene Recordzeiten zusammen 464,775 s inkl. B; nicht identisch mit tatsächlich erlebter Wartezeit. Im Stream erste Tokens nach 5,502 bzw. 2,897 s (Chat-M30/34); kompletter N-Text nach 28,51 bzw. 22,45 s gemessen im ST-Chat. Kein Beleg für Browser-FPS und keine isolierte Messung der UI-Transitions. Gegen den parallelen OpenRouter-Befund ~30 % leere X liefert dieser Featherless-Run einen positiven Gegenbeleg unter gleichem Modellnamen/low, beweist aber keine identische Modellinstanz oder Providerursache. Kein Grund nach diesem Sample, Featherless-Limits zu ändern.

### Nutzerseitige Wartezeit (Nachtrag)

Aus den 33 Aktionsrecords: 18 rein mechanisch (15 sonstige, 3 Kampfrunden; engine_ms 2–24 ms als Bereich über alle 33 Aktionen), eine Short-Commentary-Aktion und 14 N+X-Aktionen. Die Zeitwerte messen den Modellpfad aus den Records, **nicht** Browser-Button-Freigabe oder Animationsdauer. Der nächste normal aufzulösende Zug wartet gegebenenfalls auf den laufenden World-Job und dessen Save (index.js, Interceptor-Barriere); Lesen bzw. Tippen kann parallel zur Extraktion möglich sein, eine UI-Freigabe wurde nicht getraced.

| Aktionsart | Anzahl | Ø N+X/B | Median | Bereich |
|---|---:|---:|---:|---:|
| Mechanisch ohne Modell | 18 | 0 s Modellzeit | 0 s | Engine im Millisekundenbereich |
| Short Commentary | 1 | 5,25 s | 5,25 s | Einzelmessung |
| Kampf voll erzählt (inkl. Tod) | 5 | 22,64 s | 18,34 s | 14,79–40,89 s |
| Reise/Dungeon-Erkundung | 9 | 38,48 s | 36,43 s | 29,59–57,08 s |
| Voller N+X-Pfad | 14 | 32,82 s | 36,04 s | 14,79–57,08 s |

Über alle 33 Aktionen Ø 14,08 s reine Modellwartezeit als rechnerischer Wert (inkl. 18 Null-Modell-Aktionen und finalem Tod), insgesamt 464,775 s, keine tatsächlich gemessene Input-to-ready-Zeit. Die 15 Modellaktionen Ø 30,99 s. Langsamster Zug T9 Rückweg zur Gilde: N 19,43 s + X 37,65 s. Engpass ist weiterhin N/X, nicht die Engine-Buchung. Für echte Input-to-ready-Messungen künftig UI-Timestamps (Send, erste Token, N fertig, X/Save fertig, UI ready) erfassen; keine zusätzlichen Tests allein dafür jetzt veranlassen.

### Korrekturbedarf / Schutz und Spielzustand

- **U35-02 – Balancing/Spieltransparenz (P1, kein nachgewiesener Engine-Bug):** mossback Level 1 F, Level 2 E, genau so in content/lore.json festgelegt; living.js spansFor und etablierte Instanz: Minions 1–5 bzw. 15–19. Aufstieg von 3 F-Warriors (Level 1/3/5) und Chief L4 unmittelbar auf E-Warriors L16–18. Der Player ist L8, 99/115 HP, DEF3, INT33, VIT5, mit gerade verbessertem MATK18; 90/98/89 Schaden reichen jeweils nicht. Nicht Gegner auf Spielerlevel skalieren oder Tod als Regression werten. **Nutzerentscheidung nach Review (17.12.):** Kein zusätzlicher Warnhinweis, kein Rang-/Gefahrenhinweis beim Abstieg und keine zusätzliche UI dafür; der Spieler wusste, dass er dort wahrscheinlich sterben würde. Die ursprüngliche GPT-Empfehlung einer Zusatzanzeige ist ausdrücklich verworfen. Im Fokus bleibt vielmehr der bekannte Eindruck zu leichter F-Kämpfe; später gezielt mit mehreren Klassen und dem bestehenden F-Balancing abgleichen, nicht E abschwächen. Chief L4 fiel durch fokussierten Magier/Stealth in einer Attacke. Direkter Vergleich mit anderen Klassen fehlt.
- **U35-03 – Erzähler und Quittungen:** T9 nimmt der Clerk den Slip und setzt zur Abgabe an, obwohl nur Reise beauftragt. pc_inventory-Schutz verwirft die Übertragung, T10 wirkliche Abgabe 1×. T24 erzählt Einstecken des gebrochenen Speers; gebuchte Beute ist Orb + 1 Gold; Speer war wertlos, Extractor verwirft neue Trophäe. T17 „The engine's taking“ als unnötige Meta-Sprache. Kein Wirtschaftszustandsfehler, aber gebuchte Loot-/Quittungsfakten besser erzählen, nicht erneut narrativ abwickeln. Kein umfassendes Wort-Hardcoding; bei normalem Monster bevorzugt schmale B-Stimme nach U35-01.
- **U35-04 – Outfit UI (P2):** M61 zeigt technisch kodierten #outfit-Befehl, stammt aus native_actions.js. Buchung funktioniert. Tatsächlicher N-Request T25 enthält bereits lesbare OUTFIT CHANGE since last scene … weapon → superior F-Rank orb (ST-Log dekodiert Zeile 10288), host.js outfitChange; Erzähler nennt den Orb in T25. Es ist folglich kein belegter Narrator-Verständnisfehler. Internen Cmd-/Replay-Vertrag behalten, sichtbaren Spielertext aus gebuchtem Ergebnis lesbar anzeigen; bei nächsten N-Aufrufen keine Raw-Befehle als Spielerprosa einschleusen.
- 8 delta.rejected: 2 ambient/presence-NPCs, 4 Dungeonpassagen/-raumduplikate, 2 Inventartransfers; keine fehlgeschlagene Extraktion. Rejections sind Schutzarbeit, nicht pauschal Fehler. 9 PULSE-Rolls alle geschlossen; keinerlei PULSE-Ereignisabnahme möglich. Gildenangebot 5 Einträge: außer Slime und Chief drei unterschiedliche Familien/konkrete Orte (Plover Farm, Old Quarry, Wicker Pool), die nicht gespielt wurden. Kein Beleg für deren Abschluss.

## 2. Spielgefühl und Bühnenfeedback (Nutzerfeedback + GPT-Empfehlungen)

- **U35-05 (P1 UI):** Short Commentary im Kampfende dunkelgrau – wie reguläre Narration gut lesbar gestalten, nicht wie technisch kursiv/grau dargestellte Quittung. index.js postPanel erzeugt Systemmessage mit avereth_comment, Prosa zwischen Sternchen, separatem Panel. Gezielt diesen Marker stylen (auch Dark Theme); keine Änderung an Buchung, Prosa-Historie oder Extraktion. Nur Nutzerbeobachtung zur Farbe, kein Browsertrace.
- **U35-06 (P1 UI):** Erste Reise mit Streaming T13 zeigte nach Erzählerende kurz wieder die Gildenbühne, dann korrekt Dungeon. Event- und Requestbeleg: tatsächlich T13 Streaming; Ziel endgültig loc.mossback_warrens. Kurzzeitige alte Szene nicht aus Eventlog reproduzierbar. UI sollte bestehende Reisebühne/Übergang halten bis autoritative Zielprojektion bereit ist, statt Rücksprung zur Ursprungsszene. Stale callbacks durch Revisions-/Chat-/Turn-ID invalidieren. Keine Änderung der Reisebuchung oder PULSE; eng mit Atlas IV abstimmen.
- **U35-07 (P2 UI):** Sieg-Popup um kleine PP-Anzeige je benutzter Fähigkeit erweitern, Progress von from.pp zu to.pp mit need aus skill.progress; bei Proficiency-Sprung Ring/Balken bis Schwelle füllen, P-Stufe anzeigen, Rest-PP korrekt weiterführen. T8 0→18/75, T17 18→36/75 und Basic 0→18/50, T22 36→54/75, T24 Flame 0→18/75. Keine neue Mechanik, kein zweites Belohnungssystem; reduzierte Bewegung respektieren, nichts blockieren. Bestehendes rewards-model.js verarbeitet neue/entwickelte Fähigkeit, nicht gewöhnliche PP-Fortschritte in der betrachteten Funktion.
- **U35-08 (P1/P2 UI):** Ruckler beim Aktion-Senden, Animation→Narration, Szenenwechsel, Tab-Hintergrund. Nutzer auf durchschnittlichem Laptop mit Firefox, Chrome und GPT-App. Messung aus Logs belegt nur LLM-Zeiten, nicht Rendering-Jank. Kleiner Bühnen-Performancepass nach Atlas IV: Profiler an genau diesen Übergängen, überflüssige DOM-/SVG-Neubauten/Mehrfach-Timer, Filter/Blur, Layout-Thrashing, Resize/Scroll beobachten, nur konkrete Kosten entfernen; Sichtbarkeitspause und catch-up aus gebuchtem Zustand beim Tab-Fokus, keine endlos abwartende Animation, keine doppelten Animationen/Ticks, keine globale Neuentwicklung. Kurzer Vorher/Nachher-Nachweis an identischer Szene. Keine Schönheitseinbuße als Selbstzweck.
- **U35-09 (P1 kleiner UI-Fix):** Tod verlinkt weiterhin „Chronik lesen“ (surface.js, data-avs-open=chronicle). Heldenatelier mit Chronik-Seite öffnen statt alter Buchansicht. Einen kurzen Blick auf weitere veraltete Einstiege/Doppelungen werfen, nur tatsächlich ersetzte Pfade entfernen; kein Vollaudit der Bühne nötig.
- **U35-10 (Design-Idee, nicht entschieden):** Short Commentary auch bei rein mechanisch erfolgreich gebuchten Guild-/Handelsaktionen oder Rast ohne geöffneten PULSE nutzen. Der jetzige kostenlose Pfad sollte sofort bleiben; nur optional/kontextuell eine kurze kosmetische Stimme mit gebuchten Fakten, ohne P/X, ohne Wiederbuchung; nicht für jedes #assign, jede Quittung oder jede Kleinaktion Pflicht-Narration reintroduzieren. Bei PULSE, echten NPC-Gesprächen oder Verhandlung normaler Kontext. Zunächst einzelner A/B-Spielgefühlvergleich und nicht gleichzeitig mehrere neue LLM-Pfade. Kein stiller Wechsel des Standards.

### Atlas-Feedback parallel

Die zusätzliche Nutzerdiskussion über Vereinigung der Karten, funktionale Stadtviertel, Standardläden und räumliche Nachbargebiete ist bereits im separaten [Atlas-IV-Auftrag](../../recherche/AVERETH_LEBENDIGE_SPIELBUEHNE/ATLAS_IV_NUTZERDISKUSSION.md) beschrieben. Nicht doppelt als neue Architekturarbeit zählen. UI-Änderungen koordinieren, insbesondere T13 und Tod/Atelier, ohne laufende Atlas-Arbeit aufzublähen.

## 3. Empfehlung zur nächsten Arbeitsfolge

1. OpenRouter .305 abwarten, dann gemeinsame kleine mechanische Befundliste. Kein neuer Handelsumbau allein aufgrund dieses Runs.
2. Bestehende Kampfregie beibehalten, Prüfung der breiten humanoid-Klassifizierung als schmale Anschlussaufgabe.
3. Atlas IV weiterführen; UI-Restpaket aus U35-04–09 (Farben, PP, veralteter Link, lesbare Outfit-Aktion, Übergänge/Performance) gebündelt auf dessen Stand; kein Zusatzhinweis am Dungeonabstieg (Nutzerentscheidung U35-02). Nur zielgerichtete Tests (TA2), kein historischer Batch/kein mehrfacher Gesamtlauf. U35-10 eine getrennte, kleine optionale Designprobe.
4. Keine Produktfreigabe aus einem einzelnen erfolgreichen Verlauf. Nicht geprüfte Bereiche (Handel im Laden, andere Klassen, neue Questfamilien, PULSE-Ereignisse, Reload/Swipe) bleiben offen.
