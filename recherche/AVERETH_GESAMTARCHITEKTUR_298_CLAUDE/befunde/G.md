# G – Bilanz früherer Architekturentscheidungen und Forschungsbilanz

Teil des [Befundverzeichnisses](../BEFUNDE.md) der [Gesamtarchitekturprüfung A0 .298](../README.md). Prioritäten: Bereich → Prüfung → Ende.

## G-01

**Das additive Muster „eine Korrektur pro Beobachtung“ kehrt nach dem Rückbau zurück**

- Priorität: Bereich P1 → Prüfung P2 → **Ende P2** · Paket R (Regeln/Prosa-Leser)
- Prüfurteil: **bestätigt** · Relevanz im natürlichen Spiel: gering · Empfehlung tragfähig: ja · Kategorie komplexitaet · Konfidenz des Bereichs hoch

**Problem.** F5 und die Fable-Ursache U5 (additive Reparaturform 8:1) waren die Kernursachen, die §13 beheben sollte. Die Arch-Pakete 1–5 haben das für eine Phase geschafft. Die vier Korrekturrunden danach liefen aber wieder bei etwa 8:1 Einfügung zu Löschung. Die Zahl benannter Wortmuster über Prosa stieg erneut, ebenso die Zahl der Ablehnungsgründe. Die Fable-Arbeitsregeln („Der zweite Fix an derselben Stelle ist ein Strukturfall“, „Jeder Patch nennt, was er entfernt“, „Kein neues positives Vokabular“) und die Endbedingung aus §13 („keine neue Ablehnungsregel für D-, V- oder S-Folgen“) stehen nur in Dokumenten. Kein Test und keine Prüfung setzt sie durch. Das Versprechen aus §0, eine neue Ablehnungsregel für die offene Welt solle technisch nicht mehr möglich sein, ist nicht eingelöst.

**Belege.**

- `git diff --shortstat 851f6278..720e7466 -- src ':(exclude)src/ui'` – Arch-Pakete 1–5: +4.708/−4.945, netto −237
- `git diff --shortstat 720e7466..d53ae656 -- src ':(exclude)src/ui'` – Korrekturrunden KR2, Mechanik, N und N10/User28–31: +5.813/−739, das sind 7,9:1
- `git diff --shortstat d53ae656..6a32b6ca -- src ':(exclude)src/ui'` – Phase .289 bis A0: +5.371/−2.403. Ausgeglichener, aber nur wegen des Brett-Rückbaus (guild.js −1.156)
- `Benannte Wortmuster (Methode wie recherche/AVERETH_279_FABLE_CODE_REVIEW/muster_zaehlen.sh)` – 214 bei 646f13ad (.279), 228 bei 851f6278 (.287), 275 bei d53ae656, 269 bei A0. Von .287 bis .289 kamen 53 hinzu und 5 fielen weg, von .289 bis A0 fielen 6 weg und keines kam hinzu
- `src/v4/world.js` – 5.629 Zeilen bei .287, 5.885 bei A0. Ablehnungsgründe stiegen von 76 bei 720e7466 auf 84 bei A0, reject() von 153 auf 163
- `src/v4 gesamt` – 32.126 Zeilen bei .287, 38.213 bei A0. Testdateien stiegen von 677 auf 960, Testcode .287 bis A0 +65.197/−13.225

**Messung.** git diff --shortstat je Phase über src ohne ui. Benannte-Muster-Zählung nach der Methode des Code-Reviews .279 je Commit über git show. reject/snap-Zählung per grep über git show. Siehe measurements.

**Vorarbeiten.** Bestätigt ARCHITEKTUR_AUDIT_10B_FABLE U5 und Regel 1–6 sowie AVERETH_279 V1, wonach Wortmuster über Prosa die häufigste Fehlerquelle sind (7 von 19 Bugs). Widerspricht der Annahme aus §13.10, die Endbedingung werde durch die Struktur selbst gesichert. Die Phase .289 bis A0 zeigt zugleich, dass struktureller Ersatz wirkt: Das Brett ohne Modellaufruf hat Code wirklich entfernt.

**Varianten.**

- **A** (optimieren): Eine Ratchet-Prüfung als gezielter Test. (1) Die Zahl benannter Wortmuster in src/v4 darf nicht steigen, ohne dass ein Eintrag in einer Ausnahmeliste mit P-Größe und Begründung steht. (2) Jeder im Code benutzte reject-Grund muss klassifiziert sein, und neue D/V/S-Gründe brechen den Test (siehe G-02). Dazu kommt eine Pflichtzeile „entfernt:“ in Patch-Notizen.
- **B** (vereinfachen): Ein einmaliger Konsolidierungsschnitt vor II-B. Prosa-Leser werden zusammengelegt, und die Muster aus den Korrekturrunden werden gegen die Fälle geprüft, die sie absichern sollten.
- **C** (Alternative): Prosa-Leser grundsätzlich durch Engine-Buchung ersetzen. P-Änderungen laufen nur über HUD, Native-Aktion oder den Planvertrag. Der Erzähltext wird für P gar nicht mehr gelesen, nur noch als Hinweis.
- **D** (unverändert): Unverändert lassen und auf Reviewdisziplin vertrauen. Die Historie zeigt, dass das allein nicht hält.

**Empfehlung des Bereichs (Variante A).** Zuerst Variante A, weil sie billig und sofort wirksam ist und den Trend sichtbar macht. Die Muster- und Grundzählung als Ratchet-Test ist eine einzelne Testdatei. Variante C gezielt dort einsetzen, wo es schon Buttons gibt (Handel, siehe G-03). Das ist kein Anlass für einen großen Umbau, sondern für einen Mechanismus, der die beschlossene Architektur gegen das Rückfallmuster schützt.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| + | 0 | 0 | + | ++ | ++ | M | niedrig |

**Prüfung (V6-buehne-tests-prozess).** Geprüft: Eigene git-Zählung im Repo: git diff --shortstat (src ohne ui und assets) 851f6278..720e7466 +4.708/−4.945, 720e7466..d53ae656 +5.813/−739 (7,9:1), d53ae656..6a32b6ca +5.371/−2.403 – exakt wie im Befund. Musterzählung mit der Methode aus recherche/AVERETH_279_FABLE_CODE_REVIEW/muster_zaehlen.sh selbst ausgeführt: benannte Muster 214 (646f13ad), 228 (851f6278), 231 (720e7466), 275 (d53ae656), 269 (6a32b6ca); Regex-Stellen 343/364/370/449/473. Commit-Liste 720e7466..d53ae656: 97 src-Commits, darunter viele Einzelbeobachtungs-Fixes („Mechanik-Naturtest BUY-01/PRICE-01/02/HUD-06/07/10 …“, „Nutzertest N3–N8“). Größte Zuwächse: world.js +1.082, commands.js +640, action_input.js +365.

*Korrekturen:* Präzisierungen: Die Arch-Pakete 1–5 haben die benannten Muster nicht gesenkt (228→231), nur Code netto entfernt. Die Korrekturrunden waren größtenteils vom Nutzer beauftragt (User29/30-Patches, ENT-427 Mechanikrunde) und enthalten neben Einzelfixes auch Features (N10 PER/Jagdsuche, Populationen). Von .289 bis A0 sanken die benannten Muster um 6, die Regex-Stellen stiegen aber um 24, überwiegend in src/ui/stage (figures.js +10, cast-types.js +7) und quests/counter (+7). Eine Sperre nur auf benannte Konstanten ist deshalb leicht durch Inline-Regex zu umgehen.

*Begründung der Prüfpriorität:* Belegtes, wiederkehrendes Prozessrisiko für die Weiterentwicklung, aber ohne direkte Spielerwirkung. Die jüngste Phase zeigt bereits die Umkehr durch strukturellen Ersatz (Brett). P1 wäre angesichts der Nutzerfreigabe vom 14.12. und des fehlenden Spielerschadens zu hoch.

*Prüfhinweis zur Empfehlung:* Tragfähig sind Teil (2) (jeder benutzte Ablehnungsgrund klassifiziert, identisch mit G-02 Teil 1, nur einmal umsetzen) und die Pflichtzeile „entfernt:“. Die Mustersperre höchstens als Bericht und nicht als harter Test, weil die Metrik leicht zu umgehen ist und sonst eine weitere Schutzschicht entsteht.


## G-02

**27 benutzte Ablehnungsgründe ohne Klasse fallen auf P zurück, D-Evidenzprüfungen haben den Rückbau überlebt**

- Priorität: Bereich P2 → Prüfung P2 → **Ende P2** · Paket R (Regeln/Prosa-Leser)
- Prüfurteil: **bestätigt** · Relevanz im natürlichen Spiel: mittel · Empfehlung tragfähig: ja · Kategorie test · Konfidenz des Bereichs hoch

**Problem.** §13.8 sollte die sprachlichen Evidenzprüfungen für D/V/S-Folgen entfernen. Die Prüfungen auf dauerhafte Wesenszüge (anchor_*) und auf Ansehensnotizen (regard_*) arbeiten aber weiter mit shownBy und moodOnly über die Prosa und lehnen D-Fakten ab. Dauerhafte Weltinformation, die nach §13.1 nur erweitert und nie ersetzt wird, wird damit wieder per Beweislast verworfen. Diese Gründe stehen nicht in DVS_RULES und werden deshalb in pCorrections stillschweigend als P behandelt. Der Klassifikationstest vergleicht nur DVS_RULES mit der Paket-1-Liste in klassifikation.json. Er prüft nicht, ob jeder benutzte Grund klassifiziert ist. Er ist grün, obwohl 27 Gründe fehlen und 9 klassifizierte gar nicht mehr vorkommen.

**Belege.**

- `src/v4/reply_hints.js:9-15` – Laut Kommentar ist jeder andere Grund P. DVS_RULES enthält 25 Gründe, darunter die nicht mehr benutzten area, creature_continuity, npc_continuity, npc_presence, population und scene_context
- `src/v4/world.js:974-988 (regardRefusal)` – regard_mood über moodOnly(note) und regard_evidence über shownBy(...) („the evidence does not show their own words or conduct“). Angewendet wird das bei world.js:2527-2530 per reject(), die Ansehensnotiz geht verloren
- `src/v4/world.js:350-372 (anchorRefusal)` – anchor_first_contact („a lasting trait only from a later encounter“), anchor_development, anchor_value und anchor_mood. Angewendet wird das bei world.js:2416 per reject()
- `tests/v4/arch4_failsoft.test.js:320-322` – Prüft nur DVS_RULES gegen tests/corpus/target/klassifikation.json (Basis A0 851f6278, klassifikation-p1). Lauf: 17/17 grün
- `../werkzeuge/G-prior-ledger/unclassified_reasons.py` – 97 Gründe in world.js und firewall.js, davon 70 klassifiziert und 27 nicht. Unklassifiziert sind unter anderem anchor_* (6), regard_* (7), identity_ambiguous, namesake, possible_engine_duplicate, purchase_unbooked, search_failed und same_as_unmatched
- `git show 851f6278 und 720e7466 von src/v4/world.js` – regard_evidence, anchor_first_contact, stanceShown, moodOnly und attackCommitted standen unverändert schon vor und nach dem Rückbau-Paket 5

**Messung.** Ein Skript zählt die reject-Gründe in world.js und firewall.js und vergleicht sie mit klassifikation.json. Zusätzlich lief einmal node --test tests/v4/arch4_failsoft.test.js: 17 von 17 grün. Wie oft regard_* oder anchor_* in echten Läufen greifen, wurde nicht gemessen. In User33 gab es 15 delta.rejected, ohne Aufschlüsselung nach diesen Gründen.

**Vorarbeiten.** §13.8-Rückbautabelle (Evidenzprüfungen entfernen) und §13.10 Endbedingung. AVERETH_251 sagt „keine neuen Pflichtfelder/Validatoren“. Der Abschlussbericht zum Rückbau meldete narration_evidence als nur noch für P relevant. Das stimmt für diese Datei, aber nicht für die Evidenzprüfungen in world.js.

**Varianten.**

- **A** (optimieren): (1) Testinvariante: Jeder in world.js und firewall.js benutzte Grund steht in klassifikation.json. Klassifizierte, aber tote Gründe werden entfernt. (2) regard_evidence, regard_mood, anchor_first_contact und anchor_mood auf snap umstellen oder streichen: Die Notiz wird übernommen, höchstens gekürzt. Nur Formprüfungen bleiben, also Länge, keine Zahlen und kein Engine-Zustand.
- **B** (vereinfachen): Ansehens- und Wesenszug-Notizen als V-Klasse führen: Die letzte Erzählung gilt, ohne jede Evidenzprüfung.
- **C** (Alternative): Ansehen und Wesenszüge ganz aus dem Extraktorvertrag nehmen und aus gebuchten Ereignissen ableiten.
- **D** (unverändert): Unverändert lassen. Die D-Evidenzprüfungen bleiben dann still als P geführt.

**Empfehlung des Bereichs (Variante A).** Teil (1) sofort umsetzen, das ist eine einzelne Testergänzung mit Aufwand S. Teil (2) als kleines Paket mit gezielten Tests. Bei jeder Prüfung muss nachgewiesen werden, welche P-Größe sie schützt. Wo keine genannt werden kann, gilt die Endbedingung aus §13, und die Prüfung fällt weg.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| + | 0 | 0 | + | + | + | S | niedrig |

**Prüfung (V6-buehne-tests-prozess).** Geprüft: reply_hints.js:9-15 (DVS_RULES, 25 Gründe, alle übrigen gelten als P) und :28-41 (pCorrections behält Korrekturen unklassifizierter Gründe als P im nächsten Narratorkontext). world.js:350-372 (anchorRefusal mit ANCHOR_HABIT, moodOnly), :974-986 (regardRefusal mit moodOnly, shownBy). unclassified_reasons.py ausgeführt: 97 benutzt, 70 klassifiziert, 27 unklassifiziert, 9 klassifiziert aber ungenutzt – reproduziert. node --test tests/v4/arch4_failsoft.test.js: 17/17 grün; der Test :320-323 vergleicht nur DVS_RULES mit klassifikation.json. Eigene Messung (rules_per_msg.py, dedupliziert je Antwort) in Nutzerläufen: regard_evidence in 4/79 (.287), 2/77 plus 1 regard_value (.287), 5/100 (.288) und 2/35 (.290 User32) Antworten, 0 in User33.

*Korrekturen:* Keine sachlichen Fehler. Ergänzung: Die Ablehnungen treten im natürlichen Spiel tatsächlich auf (etwa 2–6 % der Antworten in User28–32). Ansehensnotizen von NPCs gehen dort also verloren, und die zugehörige Korrektur landet als P-Korrektur im nächsten Erzählerkontext.

*Begründung der Prüfpriorität:* Gezielte, billige Lücke (Teil 1: ein Test, Aufwand S). Teil 2 berührt den ausdrücklichen Nutzerwunsch, dass NPCs gemeinsame Erlebnisse erinnern, und entspricht §13.8.

*Prüfhinweis zur Empfehlung:* Teil 1 sofort; dabei die 9 toten Einträge aus klassifikation.json und DVS_RULES streichen (Vereinfachung). Teil 2 als kleines Paket: regard_evidence, regard_mood, anchor_first_contact und anchor_mood auf Einrasten umstellen oder streichen, nur Formprüfungen behalten. Das entfernt Prosa-Leser, statt neue hinzuzufügen.


## G-03

**Prosa-Evidenz wandert in den Finanz-, Handels- und Agency-Pfad, entgegen den Einfrier- und Vereinfachungsbeschlüssen**

- Priorität: Bereich P2 → Prüfung P3 → **Ende P3** · Paket H (Handel)
- Prüfurteil: **teilweise** · Relevanz im natürlichen Spiel: gering · Empfehlung tragfähig: nein, siehe Prüfhinweis · Kategorie verantwortung · Konfidenz des Bereichs mittel

**Problem.** Der Rückbau hat die sprachliche Evidenz aus der offenen Welt entfernt. Im P-Pfad für Geld, Handel und Agency ist sie aber stark gewachsen, mit neuen Wortmustern für Münzen, Gebühren, Preiswörter, Warenwörter und Aufgabe von Verträgen. Das widerspricht ENT-425, ENT-430 und ENT-435, nach denen der Finanzleser eingefroren und vereinfacht werden sollte. ENT-456 meldet ihn als „vollständig vereinfacht“. Es widerspricht auch dem Rat aus .251, den Agency-Guard einzufrieren. Der Planer braucht zudem eine eigene Reparaturschleife für Preiswörter. Gleichzeitig hat der Nutzer die Handels-Buttons ausdrücklich gelobt. Für Käufe gibt es also einen strukturellen Buchungsweg, der die Prosa-Leser großteils überflüssig machen könnte.

**Belege.**

- `src/v4/finance_evidence.js` – 420 Zeilen bei .261, 463 bei .287, 753 bei .289 und A0. 12 Commits seit .287 (KR2-05/06/08, P5, D3, User29 AP2, User30 AP3 Handelsvereinfachung)
- `src/v4/trade.js` – 666 Zeilen bei .261, 861 bei .287, 1.309 bei .289, 1.311 bei A0. native_pay.js wuchs von 56 auf 146
- `src/v4/agency.js:122, :141-142` – Neue Regex-Konstanten HERE_TO, GIVE_UP und CONTRACT_NOUN. agency.js wuchs von 414 Zeilen bei .261 über 437 bei .287 auf 511 bei A0, mit 10 Commits seit .261
- `Musterzählung .287 bis A0` – Von den neu benannten Mustern kommen 11 aus finance_evidence.js und 8 aus trade.js, außerdem je 4 aus economy.js, world.js und commands.js
- `src/v4/runtime.js:229, :277-295` – PRICE_WORDS_ERROR-Regex. Bei reinen Preiswort-Fehlern folgt ein weiterer 'plan_recovery'-Aufruf mit maxTokens 4000
- `src/v4/world.js:4843-4973` – Nach Paket 5 kamen die neuen Ablehnungsgründe purchase_unbooked, possible_engine_duplicate und search_failed hinzu

**Messung.** Zeilen je Datei über git show für die Commits 4b637c98, 851f6278, d53ae656 und 6a32b6ca. Commit-Zahl per git log --oneline. Herkunft neuer Muster aus der Musterzählung. Wie oft die Preiswort-Reparatur zur Laufzeit greift, wurde nicht gemessen.

**Vorarbeiten.** ENT-425, ENT-430 und ENT-435 (Finanzleser einfrieren und vereinfachen) wurden nur teilweise eingehalten. AVERETH_251 riet, den Agency-Guard einzufrieren und keine neuen Ausnahmen aufzunehmen. AVERETH_279 V1 nennt Wortmuster als Hauptquelle von Fehlern. Die Questforschung 07 zeigt, dass der Ersatz durch Engine-Entscheidung beim Brett funktioniert hat.

**Varianten.**

- **A** (optimieren): Finanz- und Agency-Leser einfrieren und per Ratchet-Test aus G-01 absichern. Keine neuen Muster ohne genannte P-Größe.
- **B** (vereinfachen): Kauf und Verkauf werden nur noch über HUD/Native gebucht. Erzählte Käufe ohne Buchung erzeugen nur den vorhandenen Hinweis purchase_unbooked. Preiswort-Leser und Preiswort-Reparatur im Planer werden auf den Rest reduziert, für den es keinen Button gibt.
- **C** (Alternative): Ein eigenes Handelsfenster als einziger Geldweg. Prosa beschreibt nur noch.
- **D** (unverändert): Unverändert lassen.

**Empfehlung des Bereichs (Variante B).** Variante B als Pilot im Handelspfad, weil der Nutzer genau diese Buttons gelobt hat. Vorher messen, wie viele Käufe in User31 bis User33 über Buttons und wie viele über Prosa liefen. Erst danach Leser entfernen. Bis dahin mindestens Variante A.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| + | + | + | 0 | + | ++ | L | mittel |

**Prüfung (V6-buehne-tests-prozess).** Geprüft: Zeilen per git show: finance_evidence.js 420/463/753/753, trade.js 666/861/1.309/1.311, agency.js 414/437/511/511, native_pay.js 56/56/146/146 (4b637c98/851f6278/d53ae656/6a32b6ca) – bestätigt. agency.js:122 (HERE_TO), :141-142 (GIVE_UP, CONTRACT_NOUN) bestätigt. runtime.js:228-298 und :305-320 gelesen. Register: ENT-425, ENT-430, ENT-435, ENT-456 im Wortlaut. Eigene Zählung (trade_paths.py) der Transaktionen im Spielerrecord: HUD trade.accept 3/3/2/1/2 gegenüber Freitext 1/1/1/1/0 in den Läufen .287/.287/.288/.290/.290.

*Korrekturen:* (1) ENT-425/430/435 sind keine Einfrierbeschlüsse. ENT-435 gibt den Finanzleser ausdrücklich für gezielte Vereinfachung frei („keine Pflicht, den alten Stand festzuhalten“). ENT-456 (User30 A3, Nutzerentscheidung) hat genau die neuen Sprachregeln beauftragt (konzessive Wörter, „the whole lot“, Gebote als Alternativen). Der Zuwachs ist also beschlossen und macht den Handel nachgiebiger. Er widerspricht den Beschlüssen nicht, auch wenn das Ergebnis mehr Code ist. (2) Falsch: Bei reinen Preiswort-Fehlern folgt kein weiterer Aufruf. runtime.js:277-282 parst die vorhandene Reparaturantwort lokal neu (unprovenEvidence). Der plan_recovery-Aufruf mit maxTokens 4000 (runtime.js:~295) gilt nur für zwei leere Antworten (10B-4a). Ein preisbezogener plan_repair existiert seit Build .142 (runtime.js:305-320), ist also nicht neu.

*Begründung der Prüfpriorität:* Wachstum real, aber vom Nutzer beauftragt. Buttons dominieren im natürlichen Spiel ohnehin; ein Rückbau würde Freitextkäufe einschränken.

*Prüfhinweis zur Empfehlung:* Variante B (Kauf/Verkauf nur noch über HUD, erzählte Käufe nur Hinweis) widerspricht „UI ergänzt Freitext“ (ENT-409/410) und ENT-430 (Planer und Extraktor im natürlichen Handelsgespräch vertrauen); dafür bräuchte es eine ausdrückliche Kanonänderung. Vertretbar ist nur Variante A: keine neuen Muster ohne genannte P-Größe, Rückbau einzelner Leser nur bei belegter Nichtnutzung.


## G-04

**Altpfad-Rückbau (TECH-03, 261-B2) ist offen, gewachsen und jetzt durch die Pre-Beta-Politik ungehindert möglich**

- Priorität: Bereich P2 → Prüfung P3 → **Ende P3** · Paket L (Altpfade (TECH-03))
- Prüfurteil: **teilweise** · Relevanz im natürlichen Spiel: keine · Empfehlung tragfähig: nein, siehe Prüfhinweis · Kategorie altlast · Konfidenz des Bereichs hoch

**Problem.** Claude-261 empfahl am 27.11. den Rückbau von Ruleset 1, Pfad A und V3 (B2) und danach die Entflechtung von world.js (C2). Im Register steht TECH-03 als „nicht umgesetzt/zurückgestellt“. Seitdem sind die Altzweige weiter gewachsen. campaignSupport lässt Kampagnen ab .132 zu, deshalb müssen world.js und commands.js Lesezweige für Altdatensätze mitführen. Nach der Pre-Beta-Politik vom 30.11. gibt es keine Speicherkompatibilität über Versionen. Der Grund für die Rückstellung ist damit entfallen. Die Testkonsolidierung empfiehlt bereits, die Lesezweige für Altdatensätze in einen Offline-Replay-Adapter zu verlegen.

**Belege.**

- `src/v4/runtime.js:103-133` – FLAGLESS_SINCE .130 und CONTRACT_SINCE .132. campaignSupport lehnt V3, Pfad A und Ruleset≠2 ab, lässt aber Builds ab .132 zu
- `src/v4/world.js (rulesetOf/cPath oder !c)` – 42/82 Stellen bei .261, 49/91 bei .287, 56/118 bei A0
- `src/v4/commands.js (rulesetOf/cPath oder !c)` – 40/26 Stellen bei .261, 50/27 bei .287, 64/36 bei A0
- `src gesamt bei A0` – 275 rulesetOf in 36 Dateien, 127 cPath, 52 Prüfungen auf 'v3' und etwa 164 Kommentarmarker zur Rückwärtskompatibilität (grobe Regex)
- `src/v4/runtime.js (Modellrollen)` – interpret und interpret_repair aus dem aufgegebenen Pfad A sind weiter im Code
- `recherche/AVERETH_TESTKONSOLIDIERUNG/02` – Lesezweige world.js:1597 und :2812, domain.js:332 und sections.js:53 sollen in den Offline-Replay-Adapter

**Messung.** grep-Zählungen über git show für die Commits 4b637c98, 851f6278 und 6a32b6ca. Der Effekt auf Laufzeit und Fehlerrate ist nicht gemessen und nur theoretisch begründet: weniger Pfade, weniger Bedingungsvarianten.

**Vorarbeiten.** AVERETH_261 B2 und C2 halten wir weiter für richtig. TECH-03 bleibt zurückgestellt. Durch die Pre-Beta-Regel (01_ARBEITSWEISE) entfällt das Gegenargument. Der Replay-Korpus mit Batch 2.235 und Modern 298 Fällen stammt aus alten Builds und ist der eigentliche Grund für die Lesezweige.

**Varianten.**

- **A** (optimieren): CONTRACT_SINCE auf den aktuellen Vertrag anheben (z. B. plan-c1.0-atlas oder .289). Lesezweige für Altdatensätze in einen Offline-Replay-Adapter unter tools/ oder tests/ verlegen. Pfad A (interpret/interpret_repair) und V3-Prüfungen entfernen.
- **B** (vereinfachen): Zusätzlich world.js nach dem Rückbau in Übernahme-Teilmodule je Delta-Familie zerlegen (261-C2).
- **C** (Alternative): Replay-Korpus verwerfen und auf neue Läufe ab .289 neu aufbauen (261-A2), danach Altzweige ganz löschen.
- **D** (unverändert): Unverändert lassen.

**Empfehlung des Bereichs (Variante A).** Variante A vor II-B. Die Pre-Beta-Politik erlaubt es, und jede weitere Korrekturrunde verdoppelt sonst die Bedingungspfade. Variante B erst danach, Variante C nur nach Nutzerentscheidung zum Replay-Korpus.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| + | 0 | 0 | 0 | ++ | ++ | L | mittel |

**Prüfung (V5-altlasten).** Geprüft: Zählungen per git show exakt reproduziert: world.js rulesetOf / (cPath|!c) 42/82 (.261, 4b637c98), 49/91 (.287, 851f6278), 56/118 (A0); commands.js 40/26, 50/27, 64/36. Seit .287 +68/−29 rulesetOf-Zeilen in src. TECH-03 im Register: 'nicht umgesetzt / zurückgestellt (Roadmap), seit 30.11. neu abzuwägen'; Leitplanke: gemeinsame Funktionen, Delivery/Escort und Mechaniktests erhalten. LLM.interpret runtime.js:76, ask 'interpret'/'interpret_repair' 204/214. TESTKONSOLIDIERUNG/02 ('Anteile trennen') bestätigt die Empfehlung eines Offline-Adapters, allerdings mit Vorbehalten.

*Korrekturen:* 1) 'Durch die Pre-Beta-Politik ungehindert möglich' ist falsch. Nach der Pre-Beta-Regel (30.11.) hat der Nutzer am 01.12. ENT-353 beschlossen ('Eindeutige Altpfade nur mit passendem Paket bereinigen … keine flächendeckende Legacy-Bereinigung'), dazu ENT-316 (keine flächendeckenden Refactorings ohne konkreten Nutzen) und ENT-318 (Wartung bündeln). Kanon §0, ENT-128 und QUEST-02 schützen Delivery/Escort, und TECH-03 ist zurückgestellt. Ein eigenes Rückbaupaket braucht eine ausdrückliche Nutzerentscheidung. 2) Forschung F (AVERETH_277…md:700) maß den Laufzeitnutzen mit null. Das fehlt im Befund. 3) 'Vor II-B' heißt, das zu prüfende Produkt unmittelbar vor dem Pilot zu ändern, eher danach. 4) Zutreffend ist, dass der Replay-Korpus und nicht das Kampagnenfenster die Lesezweige erzwingt. Das spricht gegen die Erwartung, dass ein Anheben von CONTRACT_SINCE allein viel entfernt.

*Begründung der Prüfpriorität:* Dublette von F-02/A-04. Eigenständig wertvoll ist nur die Verlaufsevidenz (Wachstum der Weichen), und die stützt F-02.

*Prüfhinweis zur Empfehlung:* Inhaltlich in F-02 aufgehen lassen. Die Reihenfolge 'vor II-B' und die Annahme freier Bahn ohne Nutzerentscheidung nicht übernehmen.


## G-05

**§13-Abnahmeziele nie erreicht, Messlatte nachträglich gesenkt, kein messbares Kriterium für II-B**

- Priorität: Bereich P2 → Prüfung P3 → **Ende P3** · Paket W (Wartezeit)
- Prüfurteil: **teilweise** · Relevanz im natürlichen Spiel: gering · Empfehlung tragfähig: ja · Kategorie test · Konfidenz des Bereichs hoch

**Problem.** §13.10.2 setzte harte Ziele: mindestens 95 % sofort erfolgreich, mindestens 99 % gerettet, 0 P-Fehlbuchungen, mindestens 90 % NPC-Wiederverwendung und 100 % Revision. §13.10.4 erlaubte höchstens zwei Korrekturrunden. In jeder Messung wurden die Ziele verfehlt, außer bei NPC-Wiederverwendung und Revision. Beide Korrekturrunden wurden verbraucht, das Ergebnis war NO-GO. Statt eines Abbruchs oder einer Neubewertung folgte eine weitere Mechanikrunde (ENT-427). ENT-434 stufte die Ziele zu Langfristzielen herab und setzte ein Personaltest-Kriterium von mindestens 85 % sofort. Am Ende entschied die persönliche Spielprobe User31. Die Ziele waren für eine natürliche Stichprobe mit n=1–2 Vergleichen und einem Flash-Modell zu starr. Die nachträgliche Absenkung zeigt aber, dass ein belastbarer Messrahmen fehlt. Für die nächste Phase gibt es kein messbares Kriterium. Der Nutzer verlangt zudem Tests mit dem echten HUD (ENT-426), die Naturtests liefen aber über Texteingabe.

**Belege.**

- `recherche/AVERETH_ARCHITEKTUR_NATURTEST_ABSCHLUSS.md` – Vergleichsstand d75211ce: 80,4 % sofort, 38,0 % gerettet, 9 P-Fehlbuchungen. K13 84,4 %, K14 71,9 %. NPC-Wiederverwendung 91,5 %, Revision 2.142/2.142. NO-GO für den Personaltest
- `ideenregister/register.json ENT-427 und ENT-434` – ENT-427 brachte eine weitere Mechanikrunde nach den verbrauchten Korrekturrunden, auch K17 verfehlte §13.10.2. ENT-434 erklärt die Ziele zu Langfristzielen, Personaltest bei mindestens 85 % sofort. N8 erreichte 89,2 % sofort und 57,5 % gerettet
- `testrun_10b/user-20261214-061727-289/snapshot_02/REVIEW.md §7` – Freigabe der Architektur als neuer Standard durch die persönliche Spielprobe am 14.12.2026, ausdrücklich ohne Anspruch auf Fehlerfreiheit
- `recherche/AVERETH_ARCHITEKTUR_NATURTEST_GPT_USERFEEDBACK.md` – Künftige Tests sollen über das echte HUD laufen. Engine-Aufrufe pro Zug 2,73 bis 2,94, Reparaturen pro Zug 0,176 bis 0,091

**Vorarbeiten.** Widerspruch innerhalb der eigenen Planung: §13.10.4 begrenzt auf zwei Runden, ENT-427 und ENT-434 umgehen das. Die Entscheidung ist nachvollziehbar, weil der Nutzer die Freigabe gegeben hat. Für spätere Messungen fehlt dadurch aber eine verbindliche Messlatte.

**Varianten.**

- **A** (optimieren): Ein neues, kleines Messset für II-B. Harte Schranke: 0 P-Fehlbuchungen und 100 % Revision. Sofort- und Rettungsquote, Aufrufe und Reparaturen pro Zug sowie Wartezeit pro Zug werden als Trend erhoben, nicht als Schranke. Gemessen wird auf dem echten HUD-Pfad mit festem Modell und Seed-Szenen.
- **B** (vereinfachen): Nur noch persönliche Spielproben als Abnahme, mit festem Formular.
- **C** (Alternative): Die alten §13.10.2-Ziele mit stärkerem Modell erneut als Schranke ansetzen.
- **D** (unverändert): Ohne messbares Kriterium weitermachen.

**Empfehlung des Bereichs (Variante A).** Variante A, als Nutzerentscheidung vorlegen. Die Ablehnungsquote soll Diagnose sein und keine Schranke mehr, weil Ablehnungen nach §13 meist harmlos sind. In User33 gab es 15 delta.rejected ohne Blockade. Wartezeit gehört als Messgröße hinein, weil sie die erklärte Top-Priorität des Nutzers ist.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| + | 0 | 0 | 0 | 0 | + | S | niedrig |

**Prüfung (V6-buehne-tests-prozess).** Geprüft: AVERETH_ARCHITEKTUR_NATURTEST_ABSCHLUSS.md:23-26, :40-41, :125-133 (80,4 %, 38,0 %, 91,5 %, 2.142/2.142, NO-GO) bestätigt. Register ENT-427 und ENT-434 im Wortlaut gelesen. 12_PILOTPLAN_II_B.md vollständig gelesen.

*Korrekturen:* „Für die nächste Phase gibt es kein messbares Kriterium“ stimmt so nicht. ENT-434 legt vorläufige messbare Kriterien fest: ≥85 % unmittelbar erfolgreich, Wiederherstellung gemessen, keine produktbedingten Abbrüche, keine relevanten geschützten Fehlbuchungen, alle Speicher- und Revisionsprüfungen bestanden. Dazu gibt es Raster und Aggregation (RUBRIC.md, nu_aggregate.py). 12_PILOTPLAN_II_B definiert harte Haltebedingungen (unsicherer Save, Identitätsverlust, fehlende Abrechnung, doppelte Zahlung) und getrennte Zählung von Klicks, Eingaben und Modellaufrufen. Die Absenkung war eine dokumentierte Nutzerentscheidung (D7 B) und keine stille Änderung. Variante A wiederholt im Kern ENT-434. Neu und berechtigt ist nur eines: Wartezeit pro Zug ist nirgends Messgröße, obwohl sie die erklärte Top-Priorität ist.

*Begründung der Prüfpriorität:* Der Messrahmen existiert in Grundzügen. Ergänzungswürdig ist nur die Wartezeit als Trendgröße der II-B-Auswertung.

*Prüfhinweis zur Empfehlung:* Nur als kleine Ergänzung umsetzen: Wartezeit (Planner/Narrator/Extractor je Zug) als Trend in die vorhandene II-B-Auswertung aufnehmen, sonst ENT-434 und den Pilotplan unverändert lassen. Kein neues Messset.


## G-06

**Die Prämisse „Extraktor läuft parallel zum Lesen, Rollen nicht zusammenlegen“ gilt auf der aktuellen Route nicht**

- Priorität: Bereich P2 → Prüfung P3 → **Ende P3** · Paket W (Wartezeit)
- Prüfurteil: **teilweise** · Relevanz im natürlichen Spiel: mittel · Empfehlung tragfähig: nein, siehe Prüfhinweis · Kategorie performance · Konfidenz des Bereichs mittel

**Problem.** AVERETH_261 riet ab, Rollen zusammenzulegen oder den Erzähler eigene Deltas schreiben zu lassen. Die Begründung war, dass der Extraktor parallel zum Lesen läuft (0,4 s Median-Wartezeit nach dem letzten Text auf der Streaming-Route). Auf der real genutzten Featherless-Route gilt das nicht. Die Rollen laufen nacheinander (4/4 Concurrency), der Extraktor stellt einen großen Teil der Zugzeit, und es gibt kein Caching. Der Nutzer nennt die Wartezeit ausdrücklich die wichtigste Baustelle („WICHTIG ist größter leerlauf im Moment“). Die Gegenmaßnahmen sind seit Wochen offen: Extraktor-Route E-3, Kürzung der Extraktorausgabe TECH-22, Wartezeitziele TECH-09 und gebuchte Ergebnisse während der Erzählung animieren (ENT-469/475).

**Belege.**

- `testrun_10b/user-20261215-024428-290 (User33, Build .290, Featherless)` – 26 Erzähler/Extraktor-Paare. Erzähler Median 24,95 s (max 94,96 s), Extraktor Median 17,98 s (max 37,47 s), cached 0
- `recherche/AVERETH_283 (Performance)` – Der Extraktor macht in User23 41,5 % der Zugzeit aus. Featherless erlaubt 4/4 Concurrency, die Rollen laufen deshalb nacheinander. Die Extraktor-Route ist der stärkste Einzelhebel (Wafer Median 3,7 s gegen etwa 20 s), E-3 offen
- `recherche/AVERETH_277 Forschung F` – Extraktor Median 29,7 s auf Featherless, die Latenz folgt der Ausgabelänge. Prompts sind zu 81–84 % präfixgleich, trotzdem 0 gecacht
- `ideenregister/register.json TECH-09, TECH-22, ENT-469, ENT-475` – Wartezeitziele: nicht umgesetzt, gewünscht. Extraktorkürzung: nicht umgesetzt. Gebuchte Ergebnisse animieren: beschlossen
- `src/v4/runtime.js:1339-1420` – Die Extraktion startet nach der Erzählung als eigener Aufruf

**Vorarbeiten.** Widerlegt für die Featherless-Route die Annahme aus AVERETH_261 D zur Wartezeit von 0,4 s. Die Grundentscheidung, Erzähler und Extraktor getrennt zu halten, bleibt aus Gründen der Verlässlichkeit vertretbar. Ihr Kostenargument hängt aber an der Route.

**Varianten.**

- **A** (optimieren): Getrennte Rollen behalten und gezielt beschleunigen. Eigene, schnelle Extraktor-Route (E-3) mit Messung offline aus vorhandenen Logs. Ausgabe kürzen (TECH-22). Gebuchte Ergebnisse schon während der Erzählung animieren (ENT-469/475).
- **B** (vereinfachen): Extraktor überspringen, wenn eine HUD- oder Native-Aktion alles Mechanische bereits gebucht hat (TECH-06).
- **C** (Alternative): Der Erzähler schreibt die Weltzeilen selbst am Textende. Das bedeutet eine Rolle weniger, braucht aber neue Messungen zu Qualität und P-Treue.
- **D** (unverändert): Unverändert lassen.

**Empfehlung des Bereichs (Variante A).** Variante A mit B als Ergänzung. Variante C erst prüfen, wenn A und B die Wartezeit nicht ausreichend senken. Der Bereich Performance sollte die Messung übernehmen.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| 0 | ++ | 0 | + | 0 | 0 | M | mittel |

**Prüfung (V1-modelle-latenz).** Geprüft: User33 REVIEW.md:28 (26 Paare, N 24,95 s, X 17,98 s, Maxima) bestätigt. AVERETH_261_GESAMTARCHITEKTUR…:35/302 (0,4 s; Zusammenlegung abgelehnt, weil X 'überwiegend parallel zum Lesen' laufe). Die 0,4 s sind bereits korrigiert in AVERETH_261_CLAUDE_BEWERTUNG_GPT_GEGENREVIEW…:20/94 (3,9 s bei einem X-Aufruf). Natürliche Zeitstempel (slack.py): Gesamt Median 100 s Abstand bei X 16,5 s. User33 allein 57,5 s Abstand, 33 s Puffer, 2 von 25 unter 3 s. ENT-475 (REGISTER.md:7167) und 03_AKTUELLER_PROJEKTSTAND.md:31 (Bühne IV Plus seit .291 auf A0); presentation.js spielt voyage/interlude bis zum Ende des Weltabgleichs. runtime.js:1339-1420 bestätigt.

*Korrekturen:* 'Die Prämisse gilt auf der aktuellen Route nicht' ist für den Eingabepfad nicht belegt. Die Zeitstempel zeigen das Gegenteil: X läuft auch auf Featherless überwiegend parallel zu Lese- und Entscheidungszeit. Richtig ist nur, dass X absolut viermal länger dauert als auf der Runner-Route und die Bühne bis X-Ende wartet. Die 0,4 s aus 261 waren schon in 261 selbst auf 3,9 s korrigiert. 'Gegenmaßnahmen seit Wochen offen' stimmt für ENT-469/475 nicht: Beide stammen vom 14./15.12., ENT-475 ist auf A0 umgesetzt. Variante B (X nach HUD-Aktionen überspringen) widerspricht D-05 und A-07: 48–70 % der HUD-Kampfzüge liefern Ereignisse.

*Begründung der Prüfpriorität:* Inhaltlich in E-02 (Route) und E-03 (Streaming) enthalten. Die eigene Kernaussage hält der Messung nicht stand.

*Prüfhinweis zur Empfehlung:* A ist teils schon erledigt (ENT-475) und deckt sich sonst mit E-02 (ENT-257) bzw. TECH-22 (kleiner Gewinn). B ist ohne Offline-Beleg nicht zulässig. Mit E-02 zusammenführen.


## G-07

**Fehlerbehandlung asymmetrisch: Der Planer hat bis zu vier Aufrufe, der Extraktor genau einen Notfall**

- Priorität: Bereich P3 → Prüfung P4 → **Ende P4** · Paket X (bewusst lassen)
- Prüfurteil: **teilweise** · Relevanz im natürlichen Spiel: keine · künstlich · Empfehlung tragfähig: nein, siehe Prüfhinweis · Kategorie modellaufrufe · Konfidenz des Bereichs mittel

**Problem.** §13.7 und F4 haben für den Extraktor eine schlanke Fehlerbehandlung durchgesetzt: genau ein Notfallaufruf, danach Standardresultate. Der Planer hat dagegen eine Kaskade behalten. Auf den ersten Aufruf folgen eine Transport-Recovery, eine Reparatur, eine dritte Recovery mit maxTokens 4000 und eine Sonderreparatur für Preiswörter. Im ungünstigsten Fall kostet ein Zug dadurch mehrere zusätzliche Aufrufe, und die Wartezeit steigt. Der Effekt ist heute klein, weil der HUD/Native-Pfad den Planer meist umgeht (User33: 4 Planeraufrufe bei 41 Eingaben). Das Muster widerspricht aber dem Grundsatz „Standardergebnis statt Wiederholung“.

**Belege.**

- `src/v4/runtime.js:233` – Erster Aufruf ask(llm, req.messages, 'plan')
- `src/v4/runtime.js:243` – Zweiter Aufruf 'plan_recovery'
- `src/v4/runtime.js:268` – Aufruf 'plan_repair'
- `src/v4/runtime.js:277-295` – Sonderzweig für PRICE_WORDS_ERROR und dritter Aufruf 'plan_recovery' mit maxTokens 4000
- `src/v4/runtime.js:1339-1420` – Der Extraktor macht dagegen genau einen 'extract_emergency'

**Vorarbeiten.** Folgt aus §13.10.4 und F4. Die Planer-Kaskade wurde im Rückbau nicht angefasst.

**Varianten.**

- **A** (optimieren): Höchstens ein Folgeaufruf im Planer, danach ein definiertes Standardergebnis, etwa „nicht ausgeführt“ mit Hinweis wie bei notExecuted. Den Preiswort-Zweig mit G-03 zurückbauen.
- **B** (vereinfachen): Planer nur noch für freie Eingaben ohne HUD. Bei Fehler wird die Eingabe als reine Rede behandelt.
- **C** (Alternative): Planer und Extraktor auf einen gemeinsamen Fehlervertrag bringen.
- **D** (unverändert): Unverändert lassen, weil der Planer selten läuft.

**Empfehlung des Bereichs (Variante A).** Variante A mit Aufwand S. Vorher Logs auswerten, wie oft plan_recovery oder plan_repair in User31 bis User33 tatsächlich gefeuert hat.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| 0 | + | + | 0 | 0 | + | S | niedrig |

**Prüfung (V1-modelle-latenz).** Geprüft: runtime.js:230-324 durchgesehen. Transportfehler: genau ein plan_recovery, dann Rückgabe (Z.238-252, Kommentar 'No normal repair after that retry, no fourth call'). Ungültige Antwort: plan_repair (Z.268), danach plan_recovery mit maxTokens 4000 nur, wenn erste und zweite Antwort leer waren (Z.288-302). Der PRICE_WORDS-Zweig (Z.276-280) parst ohne Aufruf neu. Die Hinweis-Reparatur läuft nur bei !repaired (Z.310). Höchstens 3 Planner-Aufrufe. Extractor: extract und extract_emergency (Z.1392/1403). Natürliche Daten (user_repairs.py): 0 plan_recovery, 8 plan_repair in 247 Planner-Zügen.

*Korrekturen:* 'Bis zu vier Aufrufe' ist falsch; es sind höchstens drei. Die 'Sonderreparatur für Preiswörter' ist kein Modellaufruf. Die Asymmetrie ist teils begründet: Scheitert der Planner, geht die Handlung des Spielers verloren, für X gibt es Standardergebnisse. Der dritte Aufruf deckt einen gemessenen Fehlerfall ab (.187: 16 von 192 erste Pläne leer am Tokenlimit).

*Begründung der Prüfpriorität:* Im natürlichen Spiel wurde die Kaskade nie über zwei Aufrufe hinaus gebraucht. Der Preis-Anteil gehört zu A-02/H-02.

*Prüfhinweis zur Empfehlung:* Keine eigene Maßnahme. Die Preis-Hinweisreparatur in A-02/H-02 behandeln. Die Recovery für doppelt leere Antworten nicht ohne Beleg streichen.


## G-08

**Design-Kanon nach der Freigabe nicht bereinigt, widersprüchliche Altregeln zur Währung**

- Priorität: Bereich P3 → Prüfung P3 → **Ende P3** · Paket R (Regeln/Prosa-Leser)
- Prüfurteil: **bestätigt** · Relevanz im natürlichen Spiel: keine · Empfehlung tragfähig: nein, siehe Prüfhinweis · Kategorie altlast · Konfidenz des Bereichs hoch

**Problem.** ENT-415 (Wahl 9B) verschob die Bereinigung des Kanons bewusst auf die Zeit nach der Abnahme. Die Abnahme erfolgte am 14.12., der Kanon ist aber weiter gewachsen und enthält überholte Regeln. Das Münzsystem gilt dort weiter als regulär, obwohl Gold als Einheitswährung beschlossen und umgesetzt ist. Für Arbeiten unter dem Grundsatz „belege jeden Befund am Kanon“ ist das ein Risiko: Falsche Kanonregeln führen zu falschen Patches.

**Belege.**

- `/home/user/Claude-AI-RPG-Game/02_DESIGN_KANON.md:22` – „Das bestehende Münzsystem gilt im regulären A0; die Einheitswährung wird im Experiment erprobt“
- `/home/user/Claude-AI-RPG-Game/02_DESIGN_KANON.md:151` – Fordert weiterhin ganze Kupfermünzen („half a silver = 5 cp“)
- `/home/user/Claude-AI-RPG-Game/02_DESIGN_KANON.md` – 110.486 Byte. Bei §13 waren es 91 KB. Abschnitte zu .221 und .245 sind noch enthalten
- `Testsuite A0` – 144 von 667 Testdateien enthalten silver oder copper. Ob alle Alt-Tests sind, wurde nicht geprüft

**Messung.** wc -c und grep über den Kanon und das Testverzeichnis. Die Inhaltsdateien (lore.json, rules.json, deltas.json) enthalten ebenfalls silver oder copper, wurden aber nicht im Detail geprüft.

**Vorarbeiten.** ENT-415 bzw. 9B (Bereinigung nach der Abnahme) und 6A (Tests für aufgegebene Einschränkungen entfernen) sind fällig und nicht umgesetzt.

**Varianten.**

- **A** (optimieren): Kanon-Bereinigung jetzt durchführen: veraltete Build-Abschnitte und die Münzregeln entfernen und nach den Klassen P/D/V/S gliedern.
- **B** (vereinfachen): Den Kanon auf eine kurze Verfassung kürzen und Details als Verweis auf Tests führen.
- **C** (Alternative): Die Bereinigung als Abschlussschritt jeder Freigabe verpflichtend machen.
- **D** (unverändert): Unverändert lassen.

**Empfehlung des Bereichs (Variante A).** Variante A mit Aufwand S, mit C als Prozessregel. Zusammen mit 6A die Alt-Tests zu Silber und Kupfer durchsehen.

| Zuverl. | Perf. | Tokens | Spielspaß/-freiheit | Erweiterb. | Komplexitätsabbau | Aufwand | Risiko |
|---|---|---|---|---|---|---|---|
| + | 0 | 0 | 0 | + | + | S | niedrig |

**Prüfung (V6-buehne-tests-prozess).** Geprüft: 02_DESIGN_KANON.md direkt gelesen (HEAD b0de3a13, 110.486 Byte). Zeile 22 (Absatz „[GEPLANT · Fachplan freigegeben am 08.12.2026 · ENT-411–417]“) enthält wörtlich „Das bestehende Münzsystem gilt im regulären A0; die Einheitswährung wird im Experiment erprobt.“ Zeile 151 („[VERBINDLICH ab .281 …]“) verlangt „exakt in ganze Kupfermünzen umrechnen (half a silver = 5 cp …)“. Gegenprobe Produkt: content/commands.json „Money is in gold, the only coin … never converted“, content/deltas.json gleichlautend. ENT-415 (Kanonbereinigung nach erfolgreicher Annahme) gelesen; die Annahme erfolgte am 14.12.

*Korrekturen:* Kanonbefund korrekt. Zur Zählung: grep findet 82 von 666 Test-.js-Dateien mit silver/copper (151 Dateien einschließlich Fixtures), nicht 144/667. Die Treffer in content/*.json sind korrekte Gold-only-Regeln, keine Altlast. Die Empfehlung, „zusammen mit 6A die Alt-Tests zu Silber und Kupfer durchzusehen“, ist eine historische Testinventur. Die verbietet der Auftrag; viele dieser Tests nutzen bewusst historische Eingaben über tools/gold.

*Begründung der Prüfpriorität:* Eine als VERBINDLICH markierte, aber überholte Kanonregel kann Agentenarbeit fehlleiten. Die Bereinigung der zwei Stellen ist trivial; eine große Kanonumstrukturierung ist nicht nötig.

*Prüfhinweis zur Empfehlung:* Nur die zwei Währungsstellen (Zeile 22, 151) als überholt kennzeichnen bzw. auf ENT-417 verweisen. Keine Neugliederung nach P/D/V/S im selben Zug und keine Durchsicht der Alt-Tests (Migrations- und Inventurverbot).

