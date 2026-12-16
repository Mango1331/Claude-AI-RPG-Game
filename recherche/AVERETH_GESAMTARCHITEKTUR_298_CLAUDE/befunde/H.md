# H · Externe Recherche: Spiel- und LLM-Architekturmuster (mit Abgleich an A0 6a32b6ca)

Teil des [Befundverzeichnisses](../BEFUNDE.md) der [Gesamtarchitekturprüfung A0 .298](../README.md). Prioritäten: Bereich → Prüfung → Ende.

## H-01

**Regelprompts sind groß, statisch und wachsen mit Patches; Anweisungsdichte bremst gerade kleine Modelle**

- Priorität: Bereich P2 → Prüfung P3 → **Ende P3** · Paket P (Prompts)
- Prüfurteil: **teilweise** · Relevanz im natürlichen Spiel: gering · Empfehlung tragfähig: ja · Kategorie tokens · Konfidenz des Bereichs mittel

**Problem.** Jeder Zug schickt rund 32.000 Tokens statischer Regeln:
- Planner-Story: 52.034 Zeichen (≈13k Tokens), 109 Regelzeilen; 18.122 Zeichen (35 %) davon betreffen Handel, auch wenn kein Handel stattfindet.
- Extractor: 38.199 Zeichen (≈9,5k Tokens), 73 Regeln.
- Erzählervertrag: 39.315 Zeichen, 134 Regelzeilen.
Viele Regeln tragen Buildmarken einzelner Livefehler; der Prompt ist zur Patchchronik geworden.

Externe Forschung zeigt:
- IFScale (NeurIPS 2025): Die Befolgung sinkt mit der Zahl gleichzeitiger Anweisungen, frühe Anweisungen werden bevorzugt, kleinere Modelle brechen früher ein.
- Context Rot (Chroma 2025): Längere Eingaben verschlechtern selbst einfache Aufgaben.
- Tam et al. 2024: Ein ausführliches Schema im Prompt kann die Leistung senken.
- ChatRPG: Beispiele steuern das Verhalten stärker als Regeltexte.

Die Kosten sind auf Wafer unerheblich. Ohne Cache (Featherless) bezahlt jeder Zug aber die volle Vorbefüllung, und die Zuverlässigkeit der günstigen Modelle leidet theoretisch an der Dichte. Diese Wirkung ist erwartet, nicht gemessen.

**Belege.**

- `src/v4/planner.js:376-390` – plannerSystem setzt den Storyprompt unbedingt aus interpreterSystem und RELATION-, UNLISTED-, CONTRACT-, HANDOVER-, ORDER-, LEARNING- und MECH-Regeln samt Beispielen zusammen. Nur fight, privateQuests und ruleset schalten Teile um; der Kampfprompt hat 21.018 statt 52.034 Zeichen. Der Mechanismus für situative Module existiert also schon.
- `src/v4/extract.js:179-197, 25-41` – Der Extractor-Systemprompt ist in jedem Zug gleich; Regeln wie die coin.gift-Regel umfassen jeweils mehrere hundert Zeichen.
- `content/narrator/Avereth_Narrator_Contract_v4.txt` – 39.315 Zeichen, 134 Regel- bzw. Listenzeilen, 22 Abschnitte.
- `https://arxiv.org/abs/2507.11538` – IFScale: Die Genauigkeit fällt mit der Anweisungsdichte (10–500). Auch die besten Modelle erreichen bei 500 Anweisungen nur etwa 68 %. Es gibt einen Vorrang früher Anweisungen; Modellgröße und Reasoning bestimmen das Abbaumuster.
- `https://research.trychroma.com/context-rot` – 18 Modelle werden mit wachsender Eingabelänge unzuverlässiger, auch bei trivialen Aufgaben; ähnliche Ablenker verstärken den Effekt.
- `https://arxiv.org/abs/2408.02442` – Formatvorgaben senken die Leistung beim Schlussfolgern; ohne ausführliches Schema im Prompt waren die Ergebnisse besser.
- `https://arxiv.org/html/2502.19519v1` – ChatRPG: Few-shot-Beispiele bewirkten konsistenten Toolgebrauch; schon der Wortlaut eines Beispiels verändert das Verhalten.

**Messung.** Prompts aus content/ mit plannerSystem/extractorSystem von A0 gebaut (scratch prompts.mjs, psplit.mjs), Zeilen nach Thema per Regex klassifiziert. Ergebnis Planner-Story: 52.034 Zeichen, 109 Aufzählungszeilen; Handel 47 Zeilen bzw. 18.122 Zeichen, Reise 11.537, Kampf 8.080, Quest 3.021. Extractor: 38.199 Zeichen, 73 Regeln. Die Wirkung auf die Befolgung ist nicht gemessen (keine Modellaufrufe).

**Vorarbeiten.** Bestätigt Architekturaudit .200 (recherche/ARCHITEKTUR_AUDIT_REDESIGN_ENTSCHEIDUNG_2026-11-16.md §1 Nr. 3: „große globale Regeln je Phase erneut vermittelt“); das gilt auf A0 weiter. Forschung F (.277) maß einen gemeinsamen Präfix von 89–92 %, prüfte die Regelzahl aber nicht. Neu sind der Bezug auf Instruction-Density-Forschung und die Themenanteile.

**Varianten.**

- **A** (optimieren): Situative Regelmodule nach Enginezustand, nicht nach Schlüsselwörtern. Beispiele: Gilden- und Questregeln nur in der Halle oder bei aktivem Vertrag, Reise-Fortsetzung nur bei JOURNEY READY. Die Module werden hinter den stabilen Kern gehängt, damit der Cache-Präfix erhalten bleibt, wie bereits beim Kampfmodus.
- **B** (vereinfachen): Regeldiät mit Ablationsprüfung. Jede Regel braucht einen benannten Fehlerfall und einen Test. Regeln, die ein Validator ohnehin erzwingt (parsePlan lehnt ab), werden gestrichen; Beispiele haben Vorrang vor Prosa. Zielgröße etwa ≤50 Regeln je Rolle. Geprüft wird offline auf aufgezeichneten Planner-Eingaben aus testrun_10b gegen die Basisausgabe; etwa 1.000 Planneraufrufe kosten auf Wafer rund 0,6 USD und brauchen Nutzerfreigabe.
- **C** (Alternative): Den Planner in einen kleinen Klassifikator und einen spezialisierten Mapper teilen. Verworfen, weil mehr Aufrufe.
- **D** (unverändert): Unverändert lassen. Auf Wafer sind Tokens billig und gecacht, und kein konkreter Fehler ist nachweislich der Dichte zuzuschreiben.

**Empfehlung des Bereichs (Variante B).** Eine Regeldiät mit messbarem Kriterium statt weiterer Sonderfallregeln. Zuerst den Planner kürzen (größter Anteil, Ausgabe nur ~100 Tokens). Das Gleichheitsmaß sind Befehle und Reparaturquote auf aufgezeichneten Eingaben gegenüber A0. Situative Module (A) nur dort, wo der Enginezustand das Thema sicher anzeigt. Handelsregeln nicht per Schlüsselwort abschalten (siehe H-02): Ein naives Gate verfehlt 8–12 % der Handelszüge.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| + | + | + | 0 | + | + | M | mittel |

**Prüfung (V1-modelle-latenz).** Geprüft: Promptgrößen nachgebaut: Planner-Story 52.034 Zeichen. Handelszeilen per Schlüsselwort selbst nachgezählt: 47 Zeilen bzw. 18.122 Zeichen (34,8 %), identisch. Extractor 38,3k, Erzählervertrag 39.315. Nach Buildmarken gesucht (Muster wie .2xx, UserNN, Pxx) in H-external-research/planner_system_story.txt, im gebauten Extractor-Systemtext und im Erzählervertrag: 0 Treffer, außer der Versionszeile 4.3.0-c.6.6.295. Natürliche Latenzkorrelation (plan_lat.py): Planner r(Prompt, ms) = 0,07, X 0,10. Planner nur in 92 von 367 Nutzerzügen.

*Korrekturen:* 'Jeder Zug schickt rund 32.000 Tokens statischer Regeln' gilt nur für Freitextzüge mit Planner (≈25 % im natürlichen Spiel). 'Viele Regeln tragen Buildmarken einzelner Livefehler' trifft auf die Prompttexte nicht zu; die Marken stehen in den Quellkommentaren. Die Wirkung der Anweisungsdichte ist nicht gemessen, die Literatur ist generisch. Auf Featherless ist die Vorbefüllung pauschal bezahlt, und die Latenz hängt dort kaum am Prompt. Die zitierten Reparaturquoten (H-02) stammen aus OpenRouter-Runnerläufen.

*Begründung der Prüfpriorität:* Die Regeldiät ist als Wartungsmaßnahme sinnvoll: Regeln wachsen pro Livefehler. Ein Nutzen im echten Spiel ist nicht belegt, und der Prüfweg kostet Budget. Mit A-05 zusammenlegen.

*Prüfhinweis zur Empfehlung:* B nur als gemeinsamer Punkt mit A-05, nach A-04 und mit dem genannten Gleichheitsmaß. Das Kriterium 'jede Regel braucht einen Fehlerfall und einen Test' ist gut. Zielgrößen wie ≤50 Regeln je Rolle nicht als Selbstzweck setzen.


## H-02

**Preisbelege aus dem Freitext sind die häufigste Reparaturursache; im CRPG-Standard bestimmt die Engine den Preis**

- Priorität: Bereich P2 → Prüfung P2 → **Ende P3** · Paket H (Handel)
- Prüfurteil: **teilweise** · Relevanz im natürlichen Spiel: gering · Empfehlung tragfähig: ja · Kategorie komplexitaet · Konfidenz des Bereichs mittel
- Endurteil abweichend: gehört zum Handelspaket (C3-01/C3-02); gleiche Datenlage.

**Problem.** A0 verlangt, dass der Planner Preise und Münzen des Spielers wörtlich belegt (price_evidence, agreed_gold, max_gold). Dazu kommen eine eingefrorene Belegprüfung, Bestätigungskarten und rund 3.100 Zeilen Handelscode.

In zwei OpenRouter-Naturtests (10./11.12.) lagen 65 % bzw. 46 % aller Planner-Reparaturen bei Handel und Preissemantik; das sind 3–6 % aller Züge mit Zusatzaufruf.

Natürliche Käufe nennen oft gar keinen Preis: „order soup and ale“, „ill take some supper“, „whatever you can do for it“. Schlüsselwort-Gates verfehlen genau diese Fälle.

Klassische CRPGs (Skyrim/UESP) lösen Handel ohne Textlesen von Preisen: Die Engine setzt den Preis (Grundwert × Fertigkeits- und Perkfaktor, Grenzen, Händlergold), der Spieler wählt und bestätigt. Bicking kritisiert bei Hidden Door rückwirkend auftauchende Münzen und empfiehlt, solche Fakten im Code zu erzwingen.

**Belege.**

- `src/v4/runtime.js:228, 296-325` – Eigener Reparatur- und Wiederherstellungspfad für Preiswortfehler (PRICE_WORDS_ERROR, unproven_price, consentClarify, Rückfrage zum Handel).
- `src/v4/finance_evidence.js:14-19` – Seit N9 B (ENT-425) eingefroren. Wo die Zustimmung offen ist, erzeugt die Engine stattdessen eine Bestätigungskarte (native_pay.js, purchaseCard, saleCard).
- `src/v4/trade.js, finance_evidence.js, counter.js, native_pay.js, trade_input.js, ui_trade.js, economy.js` – 1.311 + 753 + 217 + 146 + 216 + 192 + 310 ≈ 3.145 Zeilen Handel, dazu 35 % des Planner-Storyprompts.
- `02_DESIGN_KANON.md (Abschnitt Neue Architekturrichtung, ENT-417)` – Geplant: Einheitswährung Gold, HUD-/Freitextangebote, Gegenangebot statt ungewählter Buchung.
- `https://en.uesp.net/wiki/Skyrim:Commerce` – Die Engine berechnet den Preis aus dem Wert und Speech- bzw. Perkfaktoren (gerundet, Kauf ≥ 1,05× Wert, Verkauf ≤ Wert); Händler haben begrenztes Gold.
- `https://ianbicking.org/blog/2025/08/hidden-door-design-review-llm-driven-game` – Münzen und Gegenstände erscheinen rückwirkend; Empfehlung: Attribute und Fakten im Code festlegen, nicht dem Modell überlassen.

**Messung.** Auswertung der archivierten Anfrageprotokolle (chat-completions.jsonl.xz) zweier OpenRouter-Läufe, z-ai/glm-5.3-flash, wafer/us. Reparaturtext nach dem Muster „Your answer was not valid …“ per Regex klassifiziert (scratch repairs2.py).
- Mechanik-Naturtest: 124 Reparaturen auf 1.288 Pläne (9,6 %); Handel/Preis 80, Schema/Syntax 23, Bewegung 10, sonstige 11.
- Nutzertest: 83 auf 1.202 (6,9 %); Handel 38, Bewegung 18, sonstige 14, Schema 13.
Gate-Probe (tradectx.py): OFFERS im Katalog, HUD-Handel oder Geldwörter trafen 31–40 % der Züge. Erfasst wurden damit 88,5 % bzw. 91,7 % der Pläne mit buy/sell/pay/offer.*-Befehlen.
Einschränkung: Beide Läufe stammen vom Branch experiment/287 vor .298. Die Preiswortpfade sind auf A0 weiter vorhanden (runtime.js:228).

**Vorarbeiten.** Stützt ENT-417 und die eingeschlagene Richtung N9 B (Einfrieren, Bestätigungskarten) und ENT-430. Die Quantifizierung des Reparaturanteils ist neu. Kein Widerspruch; die Messung spricht dafür, ENT-417 vorzuziehen statt weiter am Belegleser zu arbeiten.

**Varianten.**

- **A** (optimieren): Belegprüfung und Bestätigungskarten beibehalten, nur die Handelsregeln im Plannerprompt kürzen.
- **B** (vereinfachen): Engine als einzige Preisautorität (ENT-417 vorziehen). Der Planner bildet nur noch die Absicht ab (buy, sell, accept mit Ware oder Angebot), ohne Preiswortbelege. Preise kommen aus gelisteten Angeboten oder der Engine-Preisformel. Fehlt ein bindendes Angebot oder nennt der Spieler eine abweichende Zahl, erzeugt die Engine ein Gegenangebot bzw. eine Karte. Erzählte Preise werden zu Angeboten, nie zu Buchungen.
- **C** (Alternative): Handel vollständig ins HUD verlagern (Menü wie im CRPG). Widerspricht „UI ergänzt Freitext“.
- **D** (unverändert): Unverändert lassen: Die Belegprüfung ist eingefroren und funktioniert.

**Empfehlung des Bereichs (Variante B).** ENT-417 als nächste Vereinfachung umsetzen: Preis kommt aus Angebot oder Engine, Zustimmung aus Freitext oder Karte, ohne Preiswortbelege im Planner. Danach die Preiswort-Reparaturpfade (runtime.js), die Handelsregeln im Planner und die Verwendung von finance_evidence für Spielerpreise zurückbauen. Fachlich geschützt bleiben: keine ungewählte Buchung, Preiswille als Obergrenze nur, wenn der Spieler eine Zahl nennt (dann reicht der Vergleich mit dem Angebotspreis), Spielerhoheit über die Annahme.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| + | + | + | + | + | ++ | L | mittel |

**Prüfung (V4-kampf-handel).** Geprüft: repairs2.py auf den chat-completions-Logs erneut ausgeführt: Mechanik-Naturtest 124 Reparaturen, davon 80 Handel/Preis, 23 Schema, 11 sonstige, 10 Bewegung; Nutzertest 83, davon 38 Handel. runtime.js:229 PRICE_WORDS_ERROR und :296–325 Reparatur- und consentClarify-Pfad bestätigt, ebenso finance_evidence.js:14–19 FROZEN. Zeilensumme der Handelsdateien 3.145 (wc -l). Zum Prompt-Anteil: Zeilen mit Handelswörtern machen 18.169 von 52.034 Zeichen des Planner-Storyprompts aus (34,9 %); die engere Zählung aus C3-10 ergibt 8,4k Zeichen, also etwa 16 %. Natürliches Spiel: Handelsreparaturen 0/7 seit .287; vorher 5/28, alle wegen Silber/Kupfer.

*Korrekturen:* Der Befund weist die Daten korrekt als OpenRouter-KI-Läufe auf experiment/287 aus. Der Regex-Klassifikator ist großzügig: Wörter wie offer, pay, buy, goods oder party_words zählen schon als Handel, die Werte 65 % und 46 % sind deshalb Obergrenzen. Auch '35 % des Planner-Storyprompts' ist eine Schlagwort-Obergrenze; eng gezählt sind es etwa 16 %. Die Zitate 'order soup and ale' usw. stammen aus KI-Läufen. Im natürlichen Spiel ist der wichtigste Reparaturgrund (Münzumrechnung) durch ENT-417 bereits beseitigt.

*Begründung der Prüfpriorität:* Als zusammengelegter Leitbefund mit C3-02 passend zur vom Nutzer schon vorgesehenen Handelsvereinfachung: Er vereinfacht und baut Schutzschichten ab, statt neue hinzuzufügen. Der Nutzen für das natürliche Spiel ist derzeit gering, weil dort kaum per Freitext gehandelt wird und es keine Handelsreparaturen mehr gibt. Kein P1.

*Prüfhinweis zur Empfehlung:* Variante B ist konsistent mit ENT-417 und den Leitplanken (keine ungewählte Buchung, Spieler nimmt an). Für Dienste ohne Engine-Preis (Mahlzeit, Zimmer) bleibt das erzählte Angebot nötig; der Gewinn liegt vor allem im Wegfall von price_evidence. Mit C3-02 zu einem Arbeitspaket zusammenlegen und vorher Reparaturgründe mitloggen.


## H-03

**Prompt-Caching ist auf den genutzten Routen kein Hebel mehr: kein Preisvorteil auf Wafer, kein Cache auf Featherless**

- Priorität: Bereich P4 → Prüfung P4 → **Ende P4** · Paket X (bewusst lassen)
- Prüfurteil: **bestätigt** · Relevanz im natürlichen Spiel: gering · Empfehlung tragfähig: ja · Kategorie performance · Konfidenz des Bereichs hoch

**Problem.** Die naheliegende Optimierung, das Erzählerpräfix für den Cache zu stabilisieren, lohnt sich derzeit nicht.
- Auf OpenRouter/Wafer kostet gecachte Eingabe praktisch so viel wie ungecachte (0,041 gegenüber 0,042 USD je 1 Mio. Tokens).
- Ein Spielzug kostet insgesamt etwa 0,0019 USD.
- Der Latenzgewinn eines Erzähler-Cachetreffers betrug im Median 0,3–1,0 s.
- Featherless meldet durchgehend cached_tokens = 0.

Die Erzählerprompts teilen mit dem Vorzug nur 4–4,5 % gemeinsames Präfix, weil die World-Info-Einträge vor dem 39k-Zeichen-Vertrag stehen. Planner und Extractor sind dagegen schon gut gecacht.

OpenRouter nutzt Sticky Routing nur, wenn ein Cache-Lesepreis günstiger ist, und nicht bei manueller Providerreihenfolge. Bei Anthropic und Gemini braucht Caching ausdrückliche cache_control-Marken.

**Belege.**

- `https://openrouter.ai/docs/guides/best-practices/prompt-caching.md` – Sticky Routing „only activates when the provider's cache read pricing is cheaper“ und „is not used when you specify a manual provider order“. Anthropic und Gemini brauchen cache_control. cached_tokens steht in prompt_tokens_details.
- `index.js:238-242; Anfrageaufbau des Erzählers` – Reihenfolge: Stil (2.209 Zeichen), World Info (wechselt je Zug), Vertrag (38.987), 7 Chatnachrichten, Engineblock (≈10.359). Die erste Abweichung zum Vorzug liegt in Nachricht 1 bei Zeichen 0.
- `docs/LOREBOOK.md:297; presets/Avereth Narrator V4 - Card before Lore.json` – Das Preset mit vertauschter Reihenfolge existiert und hob das Präfix von etwa 25 % auf 72 %; es wurde wegen Featherless (kein Cache) nicht zum Standard.
- `src/v4/extract.js:179` – Fester Teil zuerst (bewährt).

**Messung.** Zwei OpenRouter-Läufe (10.12. Mechanik-Naturtest: 3.988 Aufrufe mit Kostendaten; 11.12. Nutzertest: 3.834), z-ai/glm-5.3-flash, wafer/us, reasoning low.
- Cacheanteile Planner/Extractor/Erzähler: 83,0/74,5/31,6 % bzw. 86,3/77,5/38,8 %.
- Preise: Kleinste-Quadrate-Regression von upstream_inference_prompt_cost auf ungecachte und gecachte Tokens (scratch price.py), in beiden Läufen identisch: 0,042 USD/M ungecacht, 0,041 USD/M gecacht, 0,184 USD/M Ausgabe.
- Kosten gesamt 2,40 bzw. 2,28 USD für 1.244 bzw. 1.234 Erzählzüge.
- Median Erzähler-Latenz Treffer gegen Fehlschlag: 4.293 gegen 5.306 ms bzw. 2.646 gegen 2.931 ms (beobachtend, nicht kontrolliert).
- Längster gemeinsamer Präfix zum vorigen Aufruf derselben Rolle (prefix.py): Planner 87 %, Extractor 80 %, Erzähler 4,0–4,5 %.
- Featherless-Nutzerläufe .205–.288 (987 Aufrufe): 0 % Cache.

**Vorarbeiten.** Bestätigt AI_RPG_RECHERCHE_20261028 §4.8 („Caching ausgeschöpft, kein Hebel“) und den Beschluss in LOREBOOK.md:297. Widerspricht der Aussage in AVERETH_283_PERFORMANCE_VERTIEFUNG_CLAUDE.md:52, Caching auf Wafer wirke „auf die Kosten“: In den Läufen vom 10./11.12. ist der gecachte Preis praktisch gleich. Möglicherweise hat sich der Preis seit dem 02.12. geändert.

**Varianten.**

- **A** (optimieren): Das Preset „Card before Lore“ zum Standard machen.
- **B** (vereinfachen): World-Info-Einträge hinter den Vertrag oder in den Engineblock verlegen (Codeumbau).
- **C** (Alternative): Route mit echtem Cache-Rabatt wählen (z. B. DeepSeek, Anthropic, Gemini über OpenRouter, dort mit cache_control).
- **D** (unverändert): Unverändert lassen; nur die bestehende Reihenfolge fest zuerst bei Planner und Extractor bewahren.

**Empfehlung des Bereichs (Variante D).** Keine Architekturarbeit für Caching. Bei Prompt-Änderungen (H-01) bedingte Abschnitte stets hinter den stabilen Kern stellen. Das Preset „Card before Lore“ erst aktivieren, wenn die Nutzerroute einen Cache-Rabatt hat (Nutzerentscheidung, keine Codeänderung). Telemetrie optional um usage.cost ergänzen, damit Preisänderungen der Route sichtbar werden.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0 | S | niedrig |

**Prüfung (V1-modelle-latenz).** Geprüft: price.py auf 15 chat-completions-Dateien von openrouter-20261211-nutzertest neu gerechnet: n = 1.309, 0,042 USD/M ungecacht, 0,041 USD/M gecacht, 0,184 USD/M Ausgabe, wie angegeben. Featherless: cached_sum 0 in allen Rollen der Nutzertelemetrie (telemetry_all.json). Presetreihenfolge geprüft (siehe E-05).

*Korrekturen:* Keine wesentlichen. Die Kosten- und Latenzwerte stammen aus Runnerläufen (OpenRouter/Wafer); für das echte Spiel zählt nur die Featherless-Aussage (0 Cache).

*Begründung der Prüfpriorität:* Kein Hebel auf der genutzten Route. Deckt sich mit LOREBOOK.md:297 und E-05.

*Prüfhinweis zur Empfehlung:* D ist richtig. Die Regel 'bedingte Abschnitte hinter den stabilen Kern' bei jeder Promptänderung beachten.


## H-04

**Getrennten Extractor beibehalten; kein ST-Toolcalling, kein JSON-Anhang des Erzählers, kein Constrained Decoding**

- Priorität: Bereich P4 → Prüfung P4 → **Ende P4** · Paket X (bewusst lassen)
- Prüfurteil: **bestätigt** · Relevanz im natürlichen Spiel: gering · Empfehlung tragfähig: ja · Kategorie modellaufrufe · Konfidenz des Bereichs hoch

**Problem.** Populäre Alternativen zum Extractor-Aufruf passen nicht zu Avereth.

(1) SillyTavern-Function-Calling:
- muss vom Nutzer aktiviert werden;
- quiet-, continue- und impersonate-Prompts können keine Tools auslösen;
- jedes nicht-stealth Tool erzeugt eine Folgegenerierung;
- erfolgreiche Toolaufrufe werden als sichtbare Chatnachrichten gespeichert. Das kollidiert mit der Bindung der Ereignisse an Nachrichten und Swipes.

(2) Erzählung und Zustands-JSON in einem Aufruf (Orchestrated Reality, V3-Stil):
- Der Erzähler bräuchte zusätzlich ≈9,5k Tokens Extractor-Vokabular.
- Die Formatbindung senkt nach Tam et al. die Qualität beim Schlussfolgern; der zweistufige Weg schneidet besser ab.
- ChatRPG ging von einem kombinierten Agenten zu Erzähler plus Hintergrund-Archivist, weil der kombinierte langsamer war.
- Orchestrated Reality berichtet keine Messwerte und beobachtet Drift bei nicht im Schema erfassten Details.

(3) json_schema/Constrained Decoding:
- Die Unterstützung hängt am Endpunkt; der Strict-Modus wird je nach Anbieter nur als Hinweis behandelt.
- generateRaw(jsonSchema) gibt es nur bei Chat Completion, ohne Validierung, mit '{}' bei Fehlern.
- Schemafehler sind in A0 ohnehin selten.

**Belege.**

- `https://docs.sillytavern.app/for-contributors/function-calling/` – „Continuations, impersonation, and quiet prompts cannot trigger tool calls“. „Successful tool calls are saved as part of the visible chat history“. Stealth-Tools: keine Folgegenerierung. Muss vom Nutzer aktiviert werden; Rekursionsgrenze 5.
- `https://docs.sillytavern.app/for_contributors/writing-extensions.md` – generateRaw({systemPrompt, prompt, prefill, jsonSchema}): jsonSchema „only supported by the Chat Completion API“, Ausgaben werden nicht validiert, bei Fehlern '{}'.
- `https://openrouter.ai/docs/guides/features/structured-outputs` – Unterstützung „per endpoint“; require_parameters nötig; „Enforcement varies by provider“.
- `https://arxiv.org/abs/2408.02442` – JSON-Mode schnitt bei Reasoning-Aufgaben meist am schlechtesten ab, NL-to-Format besser.
- `https://arxiv.org/html/2502.19519v1` – ChatRPG v2 trennt Erzähler und Hintergrund-Archivist; der kombinierte Agent war ineffizient, weil die Zustandsupdates vor der Erzählung fertig sein mussten.
- `https://arxiv.org/abs/2606.16014` – Erzählung und JSON-Delta in einem Aufruf, aber „report no effect size“; Drift bei unterspezifizierten Details.
- `index.js:300-352` – Strukturierte Aufrufe gehen über den ST-Backendendpunkt mit Usage, sonst über generateRaw ohne jsonSchema.
- `src/v4/extract.js:13-16` – JSON Lines: Eine kaputte Zeile wird verworfen, alle übrigen bleiben.

**Messung.** Nutzertest 11.12. (1.237 Extraktionen, extnothing.py): nur 15,8 % lieferten ausschließlich nothing/answer; Median 3 Zeilen; 8 unlesbare von ≈4.200 Zeilen (0,2 %). Schema- und Syntax-Reparaturen des Planners: 23/1.288 (1,8 %) bzw. 13/1.202 (1,1 %) aller Planneraufrufe (repairs2.py, Regex-Obergrenze).

**Vorarbeiten.** Konsistent mit patch_plans_10b/architekturaudit_126/01_CLAUDE_AUDIT.md:270 (35 von 38 Reparaturfehlern semantisch), SOL_COUNTERREVIEW (Z.ai nur json_object) und der Reparaturquote von 1,8 % aus Studie .283. Das Audit .200 nannte die kombinierte Erzähl- und Ereignisausgabe einen „ernsthaften Prototypkonkurrenten“; nach dieser Recherche und den Messungen ist sie nicht zu empfehlen.

**Varianten.**

- **A** (optimieren): response_format json_object nur für den Planner auf unterstützten Endpunkten (require_parameters) testen.
- **B** (vereinfachen): Den Extractor überspringen, wenn die Antwort nichts Weltrelevantes enthält (deterministischer Filter).
- **C** (Alternative): Erzähler mit Tools oder mit JSON-Anhang statt separatem Extractor.
- **D** (unverändert): Unverändert lassen.

**Empfehlung des Bereichs (Variante D).** Architektur beibehalten. B spart höchstens rund 16 % der Extraktionen, und ein Filter würde Weltfolgen verlieren. A behebt höchstens 1–2 % der Planneraufrufe und hängt an der Route. C verschlechtert Erzählqualität, Swipe-Bindung und Tokenlast.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0 | S | niedrig |

**Prüfung (V1-modelle-latenz).** Geprüft: index.js:300-330 (strukturierte Aufrufe über /api/backends/chat-completions/generate mit stream:false, ohne jsonSchema), extract.js:10-18 (JSON Lines, kaputte Zeile verworfen, Rest bleibt). Natürliche Gegenprobe (extract_yield.py): 36 von 288 Extraktionen ohne Delta (12,5 %), passend zu den 15,8 % im Runner.

*Korrekturen:* Die Messzahlen stammen aus dem OpenRouter-Runner (11.12.). In den Nutzerdaten ist die Leerquote ähnlich (12,5 %).

*Begründung der Prüfpriorität:* Bestätigt die bestehende Architektur. Keine Änderung nötig.

*Prüfhinweis zur Empfehlung:* D ist richtig.


## H-05

**Event Sourcing ist lehrbuchgerecht umgesetzt; Snapshots und Upcasting sind jetzt unnötig, für die Beta ein Prüfpunkt an der Versionsgrenze**

- Priorität: Bereich P4 → Prüfung P4 → **Ende P4** · Paket X (bewusst lassen)
- Prüfurteil: **teilweise** · Relevanz im natürlichen Spiel: gering · Empfehlung tragfähig: ja · Kategorie datenmodell · Konfidenz des Bereichs hoch

**Problem.** Geprüft wurde, ob Snapshot plus Event-Tail, Upcasting oder Kompaktierung nötig sind.

Fold-Kosten: Ein voller Fold eines echten .288-Spielstands (199 Nachrichten, 1.742 Ereignisse) dauert im Median 11,4 ms. Selbst bei 5.000 Nachrichten sind das hochgerechnet nur wenige hundert Millisekunden je Fold. Die Speicherzeit wird von der ST-Ganzchatspeicherung bestimmt, nicht vom Fold.

Versionierung: A0 bindet Kampagnen an ihre Version wie Factorio seine Replays. Für Pre-Beta ist das richtig. Für eine spätere Save-Kompatibilität nennt die Literatur:
- Weak Schema oder Upcasting je Ereignistyp, nach Young aufwendig zu pflegen; A0 hat über 100 Ereignistypen (62 in state.js, 41 in domain.js).
- Copy-Replace.
- Snapshot an der Versionsgrenze; ein Roguelike-Entwickler wechselte deshalb von Replay-Saves zu Snapshots.

**Belege.**

- `src/v4/runtime.js:112-133` – campaignSupport lehnt fremde Pfade, Rulesets und ältere Builds ab: versionsgebunden.
- `src/host.js:179-183` – Der autoritative Pfad faltet immer ab Nachricht 0; ein Startpräfix nutzt nur die UI-Projektion.
- `src/state.js:155, src/v4/domain.js:60-81` – 62 bzw. 41 Reducerfälle; unbekannter Typ wirft (state.js:581).
- `https://forums.factorio.com/viewtopic.php?p=342664` – Factorio: Replays nur mit exakt der Erstellungsversion abspielbar; keine versionsübergreifenden Replays.
- `https://leanpub.com/read/esversioning` – Young: Typbasierte Versionierung, Weak Schema, Upcasting, Copy-Replace als „nuclear option“.
- `https://drwjf.github.io/roc/notes/11-oos` – Ein Roguelike wechselte von Ereignis-Replay zu vollständigen Zustandssnapshots, weil Replay-Saves bei Logikänderungen auseinanderliefen.

**Messung.** foldtime.mjs: foldChat von A0 auf testrun_10b/user-20261213-083903-288/snapshot_03/originals/chat.jsonl, 15 Wiederholungen, 4-Kern-Linux geteilt, Node v22.23.5. Ergebnis: Median 11,4 ms (min. 9,6, max. 24,2 ms), 0 Fehler, Zustand 224 KB. Dateianteile (filecomp.py): aktive Ereignisse 31 %, übrige Recordfelder 27 %, swipe_info-Kopien 31 %, Text ≈10 %.

**Vorarbeiten.** Bestätigt AI_RPG_RECHERCHE_20261028 §2 (nachrichtengebundener Fold strukturell überlegen) und Forschung F (.277: Fold billig, Speicherung teuer). Die 6-fache Faltung je Zug aus .277 kostet bei dieser Größe rund 70 ms; kein Handlungsbedarf.

**Varianten.**

- **A** (optimieren): Memoisierte Prefix-Folds auch im autoritativen Pfad.
- **B** (vereinfachen): Periodische Zustandssnapshots in Nachrichten als Ladebeschleuniger.
- **C** (Alternative): Zur Beta: Versionierter Zustandsprüfpunkt (campaign.checkpoint mit Zustandsschema-Version). Ein neuer Build setzt die Kampagne ab dem Prüfpunkt fort; die alten Ereignisse bleiben nur lesbare Historie und werden nicht hochgecastet. Nur ein Zustandsmigrator statt über 100 Upcaster.
- **D** (unverändert): Unverändert lassen (versionsgebunden, voller Fold).

**Empfehlung des Bereichs (Variante D).** Jetzt nichts ändern; Snapshots und Upcasting lösen kein vorhandenes Problem. Für die Beta Variante C als Entscheidungsvorlage festhalten. Bis dahin neue Ereignistypen weiter als fette Ergebnisereignisse anlegen, nicht als Befehle, die beim Fold Logik ausführen.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0 | S | niedrig |

**Prüfung (V2-performance-speicher).** Geprüft: runtime.js:112–133 campaignSupport, mit runtime.js:103 FLAGLESS_SINCE = 4.3.0-c.6.6.130 und :109 CONTRACT_SINCE = 4.3.0-c.6.6.132. host.js:179–184: der autoritative Pfad faltet ab 0. state.js:577–581: ein unbekannter Ereignistyp wirft. grep zählt 62 case-Zeilen in state.js. Eigene Foldzeit User30: 7,5 ms Median (Befund: 11,4 ms). Synthetisch 2.500 Nachrichten: 58,5 ms. Die externen Quellen (Factorio-Forum, Young, Roguelike-Notiz) habe ich nicht geprüft.

*Korrekturen:* Die Prämisse 'A0 bindet Kampagnen an ihre Version wie Factorio seine Replays' ist ungenau. campaignSupport lehnt nur Kampagnen ab, die vor 4.3.0-c.6.6.132 gestartet wurden oder einen anderen Runtime-, Pfad- oder Ruleset-Stand haben. .298 faltet also Ereignisse aus rund 166 älteren Builds mit neuen Reducern weiter. Die Kompatibilität sichern Replay-Tests, nicht eine Versionsbindung. Dass neue Kampagnen nach größeren Updates beginnen, ist Nutzerpraxis laut Kanon Z. 81, nicht technisch erzwungen. Die Folgerung (jetzt keine Snapshots und kein Upcasting) bleibt richtig. Die Fold-Hochrechnung für 5.000 Nachrichten (≈ 100–120 ms je Fold) ist plausibel.

*Begründung der Prüfpriorität:* Fold-Kosten und Ereignismodell verursachen heute kein Problem. Variante C ist eine Merkposition für die Beta-Entscheidung, keine Maßnahme.

*Prüfhinweis zur Empfehlung:* Die Empfehlung D ist richtig. In der Beta-Vorlage sollte stehen, dass A0 schon heute buildübergreifend faltet (ab .132). Der Prüfpunkt an der Versionsgrenze würde also eine bestehende implizite Kompatibilitätszusage ersetzen.


## H-06

**Der Erzähler sieht nur 4 Züge wörtlich; ältere Kontinuität hängt an verlustbehafteter Extraktion, obwohl wörtlicher Verlauf billig wäre**

- Priorität: Bereich P3 → Prüfung P3 → **Ende P3** · Paket P (Prompts)
- Prüfurteil: **bestätigt** · Relevanz im natürlichen Spiel: mittel · Empfehlung tragfähig: ja · Kategorie tokens · Konfidenz des Bereichs mittel

**Problem.** Der Erzählerprompt enthält im Median nur 7 Chatnachrichten (≈5.000 Zeichen) wörtlichen Verlauf, aber ≈39.000 Zeichen Vertrag und ≈10.000 Zeichen Engineblock. Grund ist die Einstellung historyTurns = 4.

Älteres Geschehen erreicht den Erzähler nur über extrahierte Fakten, Erinnerungen und Threads sowie höchstens 3 wörtliche Spielerepisoden. Nach Forschung F werden diese Abschnitte im Budget in langen Kampagnen oft verdrängt.

Neuere Gedächtnisforschung zeigt:
- Wörtliche Abschnitte schlagen verlustbehaftet extrahierte Artefakte deutlich (LoCoMo 43,9 gegen 28,0 %, LongMemEval-S 67,4 gegen 45,4 %).
- Strukturierte Artefakte zusätzlich zu wörtlichem Text kosten keine Genauigkeit.

Zum Preis: 6 weitere Züge (≈2.000 Tokens) kosten auf Wafer ≈0,00008 USD je Zug. Auf Featherless (kein Cache) kostet das Vorbefüllungszeit (erwartet, nicht gemessen). LLM-geschriebenes Gedächtnis (MemGPT/Letta) oder freie Zusammenfassungen passen nicht zum deterministischen Log, weil sie nicht mit Swipe und Bearbeitung zurückrollen.

**Belege.**

- `index.js:49, 548; src/host.js:727` – Vorgabe historyTurns: 4; projectPromptHistory behält im Prompt nur die letzten Austausche.
- `src/context.js:51-53, 59` – Engineblock-Budget 1.400 (Flex 2.400); MAX_EPISODES = 3, „the player's own words“: ältere Erzählertexte werden nicht wörtlich abgerufen.
- `recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md:330-347` – Begleiterblock in langen Kampagnen in 67–80 % der Züge verdrängt; der Verlauf (4 Züge) gilt dort als „begrenzt (gut)“.
- `https://arxiv.org/abs/2601.00821` – „Fidelity Before Structure“: wörtliche Abschnitte gegen Artefakte 43,9 zu 28,0 % (LoCoMo) und 67,4 zu 45,4 % (LongMemEval-S); Artefakte zusätzlich kosten nichts, als Ersatz verlieren sie.
- `https://arxiv.org/html/2410.10813v2` – LongMemEval: Assistenten und Long-Context-LLMs verlieren rund 30 % bei langem Gedächtnis.
- `https://zby.github.io/commonplace/agent-memory-systems/reviews/letta/` – Selbstverwaltetes Gedächtnis hängt ganz am Urteil des Modells und hat keine unabhängige Qualitätsbewertung.

**Messung.** narrcomp.py auf Phase 3 des Nutzertests (250 Erzähleranfragen): Median 7 Chatnachrichten, 4.992 Zeichen Verlauf; Systemanteil 55.402 Zeichen, davon Vertrag 38.987 und Engineblock ≈10.359 (Beispielzug 65). Die Kostenschätzung nutzt den gemessenen Wafer-Preis. Die Wirkung auf die Kontinuität ist nicht gemessen.

**Vorarbeiten.** Passt zu AI_RPG_RECHERCHE_20261028 §1 („größter Hebel: vorhandene Informationen besser nutzen“) und §4.4 (Bogen-Gedächtnis erst nach Messung). Forschung F bewertet die Begrenzung auf 4 Züge als gut. Die neuere Forschung und die gemessenen Preise sprechen dafür, das zu überprüfen.

**Varianten.**

- **A** (optimieren): Experiment ohne Codeänderung: historyTurns 4 gegen 8 im natürlichen OpenRouter-A/B (Kontinuitätsfehler, Latenz) sowie eine Featherless-Latenzprobe.
- **B** (vereinfachen): Wörtliche Episoden auch aus älteren Erzählerantworten (aktiver Swipe) über dieselben Entitäts- und Ortsschlüssel abrufen, die retrieval.js schon nutzt, mit Tagesstempel. Deterministisch, swipe-sicher, kein Zusatzaufruf.
- **C** (Alternative): LLM-Zusammenfassungen als an Nachrichten gebundene Ereignisse mit Hash des abgedeckten Bereichs (ungültig bei Änderung) mit einem Zusatzaufruf.
- **D** (unverändert): Unverändert lassen.

**Empfehlung des Bereichs (Variante A).** Zuerst den billigen Einstellungsversuch A machen. Nur wenn Kontinuitätsfehler zurückgehen und Featherless-Latenz tragbar bleibt, B prototypisch ergänzen. C und MemGPT-artiges Gedächtnis nicht verfolgen.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| + | - | - | + | 0 | 0 | S | niedrig |

**Prüfung (V1-modelle-latenz).** Geprüft: index.js:49 (DEFAULTS historyTurns: 4), :548 (projectPromptHistory mit keepTurns), host.js:720-728 (Doku: nur die letzten keepTurns Austausche), context.js:51-59 (Budget 1.400, MAX_EPISODES 3). Die Messung des Verlaufsanteils (narrcomp.py) stammt aus dem OpenRouter-Runner und wurde hier nicht wiederholt.

*Korrekturen:* Die Wirkung auf die Kontinuität ist nicht gemessen, ebenso die Latenz auf Featherless; der Befund sagt das selbst. historyTurns ist eine Nutzereinstellung. Der Nutzer kann 8 statt 4 im nächsten natürlichen Lauf selbst probieren, ohne Code und ohne Runnerbudget.

*Begründung der Prüfpriorität:* Billiger Einstellungsversuch, passend zum offenen Thema NPC-Recall (U33-Review). Nutzen offen.

*Prüfhinweis zur Empfehlung:* A ist sinnvoll, am billigsten als persönliche Einstellung im nächsten Lauf mit Blick auf Erzählerlatenz und Rückbezüge. B nur bei belegtem Kontinuitätsgewinn.


## H-07

**Deterministische Vorklassifikation oder kleine Router-Modelle bringen kaum Einsparung bei Spielerhoheitsrisiko**

- Priorität: Bereich P4 → Prüfung P4 → **Ende P4** · Paket X (bewusst lassen)
- Prüfurteil: **bestätigt** · Relevanz im natürlichen Spiel: gering · Empfehlung tragfähig: ja · Kategorie modellaufrufe · Konfidenz des Bereichs mittel

**Problem.** Geprüft wurde, ob ein Gate oder ein kleines Klassifikationsmodell Planneraufrufe einsparen kann.
- Nur 9,9–17,1 % der Pläne sind leer; nur in diesen Fällen könnte man den Planner auslassen.
- HUD-Auswahlen kommen fast immer mit Freitext (16 von 159 enthielten zusätzliche ungebundene Befehle).
- Der Planner braucht auf Wafer im Median 0,9–1,4 s.

Die erwartbare Ersparnis liegt bei ≈0,1–0,2 s je Zug im Mittel. Dem steht das Risiko gegenüber, eine Spielerhandlung zu übergehen. Das ist die Kernschutzregel Spielerhoheit. HyFunc (KDD '26) weist außerdem darauf hin, dass kleine Modelle bei der Funktionsauswahl schwächeln.

Der wirkliche Latenzhebel auf Featherless sind Route und Concurrency (4 Einheiten, seriell) sowie die Hostspeicherung, nicht die Zahl der Aufrufe.

**Belege.**

- `src/v4/runtime.js:988-1003` – Ein deterministischer Pfad existiert für eindeutige Fälle (#field/#go/#party, nativeAction) und umgeht den Planner.
- `src/v4/runtime.js:502-509` – HUD-Auswahl: Der Planner verankert nur, Menge und Preis setzt der Host.
- `https://www.arxiv.org/pdf/2602.13665` – HyFunc: kleine Modelle effizient, aber schwach bei der Funktionsauswahl; Kaskade statt Einzelmodell.
- `recherche/AVERETH_283_PERFORMANCE_VERTIEFUNG_CLAUDE.md:62` – Featherless: ein GLM-5.3-Flash-Aufruf belegt alle 4 Concurrency-Einheiten.

**Messung.** emptyplans.py und hudplans.py auf den Anfrageprotokollen.
- Leere Pläne: 219 von 1.284 (17,1 %, Mechanik-Naturtest), 119 von 1.197 (9,9 %, Nutzertest).
- HUD-gebundene Pläne: 159, davon 16 mit zusätzlichen Befehlen.
- Planner-Median 1.420 bzw. 936 ms (orcalls.py).
- Die Ersparnis ist hochgerechnet.

**Vorarbeiten.** Relativiert das Architekturaudit .200 §1 Nr. 4, das einen allgemeinen deterministischen Pfad für freie Eingaben anregte: Der messbare Gewinn ist klein.

**Varianten.**

- **A** (optimieren): Freitext-Gate für leere Pläne (reine Rede).
- **B** (vereinfachen): Kleines Routing-Modell vor dem Planner.
- **C** (Alternative): HUD-only-Züge ohne Planner.
- **D** (unverändert): Unverändert lassen.

**Empfehlung des Bereichs (Variante D).** Nicht verfolgen. Deterministische Wege nur dort, wo die Eingabe schon eindeutig strukturiert ist (#-Befehle, HUD-Klick ohne Freitext, falls die UI das künftig erlaubt).

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0 | S | niedrig |

**Prüfung (V1-modelle-latenz).** Geprüft: runtime.js:986-1003 (deterministische Pfade #party, #field und nativeAction, #go), :500-510 (HUD: der Host setzt sein geprüftes Kommando ein). Natürliche Werte: Planner Median 5,8 s (plan_lat.py, n = 92), leere Pläne 13 von 92 (plan_empty.py), Planner in 92 von 367 Zügen.

*Korrekturen:* Die Latenzen 0,9–1,4 s stammen aus dem OpenRouter-Runner. Auf Featherless dauert der Planner 5,8 s; die Ersparnis eines Leerplan-Gates läge bei ≈0,8 s je Planner-Zug bzw. ≈0,2 s je Zug. Das bleibt klein. 'Hostspeicherung' als Latenzhebel ist nicht belegt; nach E-06 sind die Speicherzeiten unbekannt.

*Begründung der Prüfpriorität:* Die Schlussfolgerung hält auch mit den natürlichen Werten.

*Prüfhinweis zur Empfehlung:* D ist richtig.


## H-08

**ECS, Gameplay Ability System, QBN und Treasure Classes nicht übernehmen; A0 hat die tragenden Konzepte bereits schlank**

- Priorität: Bereich P4 → Prüfung P4 → **Ende P4** · Paket X (bewusst lassen)
- Prüfurteil: **bestätigt** · Relevanz im natürlichen Spiel: keine · Empfehlung tragfähig: ja · Kategorie erweiterbarkeit · Konfidenz des Bereichs hoch

**Problem.** Geprüft wurde, ob Avereth von ECS, Unreals GAS (Attribute, Gameplay Effects, Tags), Quality-Based Narrative/Storylets, Radiant Quests oder Diablo-Treasure-Classes profitiert.

ECS: Der Nutzen liegt in cachefreundlicher Iteration über tausende Entitäten in Echtzeit. Avereth ist rundenbasiert, hat einen Spieler, wenige Entitäten je Szene und einen JSON-Zustand.

Die übrigen tragenden Konzepte hat A0 bereits:
- Daten statt Code für Fähigkeiten: Skills mit tags, aspects und effects, validiert und von der Forge erzeugt (wie GAS).
- Bausteine mit Bedingungen und gewichteter Auswahl: Questblöcke und Familien (wie Radiant Aliases mit Story Manager bzw. Storylets).
- Deterministische, datengetriebene Beute aus Monsterankern (wie Treasure Classes).

Ein weiterer Framework-Import brächte nur Umbauaufwand.

**Belege.**

- `src/v4/quests/blocks.js:57-62; src/v4/quests/families/*.js` – defineBlock-Registrierung; Familien mit 9–117 Zeilen; ein neuer Baustein ohne Kernänderung belegt (10_UMSETZUNG §1).
- `src/skills.js:19, 89-90` – Skill-Schema mit tags, aspects und effects; aspects sind bisher reine Metadaten („nothing in the engine acts on them“).
- `src/v4/loot.js:2-11` – Beute deterministisch aus Kampf und Gegner, event-sourced, aus monsters.json-Ankern.
- `https://ck.uesp.net/wiki/Radiant_Story` – Aliase werden beim Queststart vom Story Manager nach Bedingungen gefüllt.
- `https://emshort.blog/2019/11/29/storylets-you-want-them/` – Storylets: atomar, robust, kombinierbar, durch Qualitäten freigeschaltet.
- `https://dev.epicgames.com/documentation/en-us/unreal-engine/gameplay-effects-for-the-gameplay-ability-system-in-unreal-engine` – Gameplay Effects verändern Attribute und vergeben Tags; Tags steuern Aktivierung und Abbruch.
- `https://www.purediablo.com/d2wiki/Treasure_class` – Gewichtete, rekursive Drop-Tabellen mit Picks in Datendateien.

**Vorarbeiten.** Konsistent mit 10_UMSETZUNG_QUESTARCHITEKTUR (A2: ein Baustein an einer Stelle statt an sechs). Kein Widerspruch.

**Varianten.**

- **A** (optimieren): Ein allgemeines Effekt- und Tag-System nach GAS-Vorbild für Kampf, Passive und Gegenstände.
- **B** (vereinfachen): Ein Storylet- oder QBN-Kern für Puls- und Weltereignisse.
- **C** (Alternative): ECS-Umbau des Zustands.
- **D** (unverändert): Unverändert lassen; neue Inhalte über die vorhandenen Register.

**Empfehlung des Bereichs (Variante D).** Bestehende Registermuster (defineBlock, Skill-Schema, Loot-Anker) als Vorlage für neue Systeme verwenden, keine Frameworks importieren. Ein GAS-artiges Tag-System erst erwägen, wenn mehrere Systeme dieselben Zustandsmarken brauchen; heute gibt es etwa 10 Effektarten im Kampf.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 0 | 0 | S | niedrig |

**Prüfung (V6-buehne-tests-prozess).** Geprüft: quests/blocks.js:56-62 (defineBlock mit blockWhy-Prüfung), Familiendateien 9–117 Zeilen (clear.js/hunt.js 9, field.js 117), skills.js:19 (TOP_KEYS mit tags, aspects, effects) und :86-90 („nothing in the engine acts on them“), loot.js:1-12 (deterministisch, event-sourced, monsters.json-Anker) gelesen.

*Korrekturen:* Keine.

*Begründung der Prüfpriorität:* Negativbefund: Er verhindert künstliche Framework-Umbauten, die vorhandenen Registermuster genügen.

*Prüfhinweis zur Empfehlung:* Variante D ist richtig und entspricht dem Auftrag „kein perfekter Weltsimulator, Vereinfachung“.

