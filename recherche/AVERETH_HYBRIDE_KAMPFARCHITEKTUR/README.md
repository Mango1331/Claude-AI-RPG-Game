# Avereth · Hybride Kampfarchitektur: Grundlagenforschung und Experiment „Kampfregie“

**Forschungsbericht · 16.12.2026 · Basis .302 (`experiment/211-openrouter-helper-single-runner` @ `8a79798b`)**
**Experimentierbranch:** `experiment/hybrid-combat-architecture` @ `c610c7bb` (Prototyp, zweite Stufe nach dem GPT-Gegenreview, nicht integriert; erste Stufe `796b7155`)
**Kampfforschung III:** `experiment/combat-commentary` @ `9b011d93` (Kampfkommentar und adaptive Narration, abgeleitet von `c610c7bb`, nach dem GPT-Gegenreview korrigiert; bevorzugter Integrationskandidat, nicht integriert)
**Fachplan für die Übernahme:** [12 Fachplan Implementierung](12_FACHPLAN_IMPLEMENTIERUNG.md) (Etappen KI-0 bis KI-6, Schnittstellen zu Ausrüstung und Handel, Abnahme)
**Integriert in .303:** `experiment/211-openrouter-helper-single-runner` @ `91cd56d1`, Standard `adaptive` · [13 Integration .303](13_INTEGRATION_303.md) (Umsetzung, GPT-Korrekturen, Abnahme, Replay und Entscheidung N3 a; persönlicher Test KI-6 offen)

Keine bezahlten Modellaufrufe, keine Integration in den Produktbranch, keine Replay-Migration, keine vollständige historische Testsuite. Handelsforschung und selektive Kontextübernahme sind nicht berührt. Alle Empfehlungen sind Vorschläge für die **unabhängige GPT-Gegenprüfung** und die **Entscheidung des Nutzers**.

---

## Kurzfassung

1. **Die Kampfmechanik braucht kein Modell mehr.**
   - Die Engine löst jede Kampfeingabe vollständig und deterministisch in ≈ 0,1 ms auf. Ein ganzer Kampf mit XP, Beute, Quest und Erinnerung dauert 26 ms.
   - Die Bühne spielt ihn allein aus den Buchungen.
   - Trotzdem kostet jede Kampfeingabe heute einen Erzähler- und einen Extraktoraufruf hintereinander. Das sind im Median ≈ 6 s (II-B) bis ≈ 41 s (persönliches Spiel) Modellzeit je Kampfeingabe. So lange bleibt Senden gesperrt; die nächste Eingabe lässt sich nur vormerken. Wie viel davon der Spieler als Warten empfindet, ist nicht aufgezeichnet ([03 §3.2](03_MESSUNGEN.md#32-einordnung-geschätzt)).
2. **Der Extraktor liefert im Kampf wenig, aber nicht nichts.**
   - 50 % (Fixtures, 38 von 76) bis 65 % (II-B, 11 von 17) der Kampfeingaben bringen keinen X-Beitrag. Von 14 Runden in der Kampfmitte ohne eigene Worte brachten 4 einen, 2 davon mit Weltwert (eine Erinnerung, ein Haken).
   - Was die Welt aus einem Kampf braucht (Tote, XP, Beute, Gold, Quest- und Dungeonfortschritt, Kampferinnerung), bucht die Engine bereits selbst.
   - Wertvoll ist X vor allem am **Kampfende** und bei **eigenen Worten**.
3. **Das Experiment „Kampfregie“** fügt einen Schritt ein, der nach der Auflösung entscheidet, **wann** eine Runde erzählt wird.
   - Er liest nur gebuchte Daten: Wendepunkte wie Boss schwer verletzt, Begleiter fällt, letzter Gegner, Ansprechbare, Seitenwechsel, Kampfende, Tod, Entwicklung. Jeder Wendepunkt trägt ein Gewicht; der Modus wählt, welche Gewichte erzählt werden.
   - Kein Modell, keine Wortliste.
   - Was an diesem Moment geschieht, bleibt beim Erzähler. Eigene Worte und der Schalter „Runde erzählen“ erzählen immer.
   - Lokale Runden laufen über den vorhandenen Panel-Pfad von Gilde und Handel, in den Hybridmodi nur bei aktiver Bühne (`mechanical` auch ohne Bühne, dann nur als Systempanel). Der nächste erzählte Zug erhält die stillen Runden als kompakten Block `combat_since`. Er bleibt unter seiner Kappe, solange die Kampfenden hineinpassen; nur mehrere lokal beendete Kämpfe in `mechanical` können sie überschreiten ([02 §5.4](02_VARIANTEN_UND_EXPERIMENT.md#54-anschluss-an-die-erzählung-combat_since)).
   - Umfang (Stufe 1): ein Modul mit 297 Zeilen, 44 Zeilen Anbindung ohne Kommentare, keine neue Modellrolle. Ohne Einstellung bleibt alles wie heute (`narrated`, byte-gleich geprüft). Seit Stufe 2 weicht `narrated` nur im Text der Kampferinnerung ab ([09 §5](09_STUFE2_GEGENREVIEW_UND_KORREKTUREN.md#5-narrated-gegenüber-dem-produkt)).
4. **Ergebnis über das Archiv** (Replay des echten Regie-Codes, 93 Kampfeingaben, 50 Kämpfe):

   | Modus | lokal | Modellzeit im Kampf | Kämpfe mit genau einer Erzählung |
   |---|---|---|---|
   | `narrated` (heute) | 0 | 100 % | 44 % |
   | **`hybrid`** | **21** | **−21 %** | **64 %** |
   | `hybrid_strict` (Umfang N3: allein gegen Kreaturen) | 11 | −13 % | 60 % |
   | `mechanical` | 78 | −72 % | 14 % |

   - Eine lokale Runde ist in der Sandbox schon ohne Modellzeit ≈ 2,7–3,0 s früher ruhig als die erzählte Runde desselben Kampfes (n = 1).
   - Je Sitzung ist der Effekt klein (hybrid 2,7–3,9 % der Modellzeit), weil Kämpfe im Archiv kurz und selten sind. Der Gewinn liegt in der **Taktzeit des Kampfes**.
5. **Was verloren geht, ist benannt und klein, aber nicht null.**
   - Im Hybridmodus hätten 4 von 21 lokalen Zügen einen Weltbeitrag aus der Prosa verloren: ein Schwert, ein Horn mit Hornsignal, der Respekt eines Helfers. Eine wirksame NPC-Absicht geht nicht mehr verloren.
   - Damit sind die Abnahmebedingung „keine verlorenen relevanten Deltas“ (AP-13) und die vorgeschlagene Bedingung „gleiche Weltresultate“ (TECH-06) **nicht erfüllt**. Ob die Abweichung hinnehmbar ist, entscheidet der Nutzer ([07 E11](07_ENTSCHEIDUNGEN_UND_INTEGRATION.md)).
   - Lokale Runden schließen auch spontane NPC-Initiative aus der Prosa aus (Flucht, Kapitulation, Abwarten); sie bleibt an Wendepunkten und am Ende möglich. Was die Engine selbst entscheidet (Zurückhaltung nicht feindseliger Personen, laufende Flucht), bleibt. Eine künftige NPC-Kampf-KI der Engine ([KAMPF-25](../../ideenregister/REGISTER.md#kampf-25), vom Nutzer vorgemerkt) könnte die Lücke schließen; die Regie griffe ihre Buchungen ohne Änderung auf.
   - Das Kampfende bleibt erzählt; dort sitzen die meisten Weltbeiträge (15 von 44 Enden).
   - Der mechanische Modus verliert das Weltgedächtnis der Kampfenden aus der Prosa (19 von 78 lokalen Zügen) und brauchte vor jeder Freigabe einen Beuteschutz für lokale Kampfenden ([06](06_KOMPONENTEN_RISIKEN_GRENZEN.md)); seit Stufe 2 ist er vorhanden ([09 K3](09_STUFE2_GEGENREVIEW_UND_KORREKTUREN.md#k3--beuteschutz-nach-lokalem-kampfende-g1-cs-08-06-r12)).
6. **Nicht beurteilbar ohne echte Antworten:** Erzählqualität, Aufnahme von `combat_since` durch den Erzähler, gefühltes Tempo mit Featherless → [Naturtest](07_ENTSCHEIDUNGEN_UND_INTEGRATION.md#4-plan-für-den-gemeinsamen-naturtest).
7. **Adversarial geprüft, in zwei Runden:** 58 Befunde zu Prototyp und Zahlen (1 widerlegt), danach 39 Befunde zum überarbeiteten Bericht (4 widerlegt) und in einer Nachprüfung 14 weitere; alle nicht widerlegten sind eingearbeitet. Die Fehler im Prototyp sind bis auf den Beuteschutz nach lokalem Kampfende (CS-08, nur `mechanical`, zurückgestellt) und die nur teilweise behobene Kappe (KR-RT-07) behoben und getestet. Offen sind außerdem die kompakte Quittung, Datenlücken und zwei Grenzen der Regie ohne Weltfolgen (Kappe bei mehreren lokalen Kampfenden, Eröffnung bei verwundetem Einstieg) ([08](08_PRUEFUNG.md)). CS-08, die Kappe und die kompakte Quittung sind in Stufe 2 behoben (Punkt 8).
8. **Zweite Stufe nach dem GPT-Gegenreview** ([09](09_STUFE2_GEGENREVIEW_UND_KORREKTUREN.md)):
   - Lokale Runden führen das Antwortende selbst aus: Gildensiegel und Abgabebereitschaft, Dungeonebene, Wahrnehmung, Selbstvorstellung. Öffnet es einen Kampf, nimmt es jemanden auf oder korrigiert es etwas, wird die Runde in jedem Modus erzählt.
   - Beuteschutz nach lokalem Kampfende (CS-08): Die nächste erzählte Antwort kennt die Gaben, eine erneute Meldung wird abgelehnt (`engine_booked`), es entsteht kein Duplikat.
   - Systemzustände kommen aus einer Quelle (`turn_kind.js`). `combat_since` bleibt auch bei 12 lokal beendeten Kämpfen unter der Kappe.
   - Kompakte Quittung mit Bühne: 5–9 statt 13–33 Zeilen.
   - Längenhinweis (etwa 80–120 Wörter, kein Limit).
   - Kampfzeit: 10 s je Runde, mindestens 1 min, nur in den Regie-Modi.
   - Lesbare Kampferinnerung („4 gnasher lizards — killed“).
   - Markierungen als Schnittstelle für Ausrüstung und KAMPF-25.
   - Prüfung: 23/23 Kampfregie-Tests, 503/507 Nachbartests (4 vorbestehend), SillyTavern-Sandbox mit allen vier Modi, Speichern, Neuladen und Regenerate 32/32.
9. **Kampfforschung III: kompakter Kampfkommentar und adaptive Narration** ([10](10_KAMPFFORSCHUNG3_KOMMENTAR_UND_ADAPTIVE_NARRATION.md)):
   - Drei Antwortwege: A mechanisch, **B Kommentar** (30–80 Wörter nur aus den gebuchten Schritten, ein kurzer Aufruf ohne Planner und Extractor, ohne Autorität), C volle Narration.
   - Ein Regisseur, eine **Stimmentabelle**: Jeder Modus ordnet den Gewichten der Wendepunkte eine Stimme zu. Neu sind `commentary` und `adaptive` (soziale Momente, Bosse und bekannte Gesichter C, übrige Wendepunkte B, sonst A). Kein Modell und keine Wortliste entscheiden.
   - Machbar in SillyTavern über den vorhandenen Nebenweg (`v4Llm`): 278–604 Tokens statt ≈ 14.500 Tokens Erzählerkontext, keine neue Rolle, keine neue Persistenz. Der Kommentar läuft parallel zum Film und ist fail-soft. Regenerate holt einen neuen Kommentar ohne neue Buchung.
   - Archiv: `adaptive` gegenüber `hybrid` −26 % Aufrufe, −60 % Prompt-Tokens, ≈ −43 % Modellzeit (geschätzt). **82–88 % davon (Aufrufe, Tokens, Zeit) entstehen am kommentierten Ende von Routinekämpfen**; dort entfallen auch Weltbeiträge aus der Prosa (19 statt 5 Eingaben). Mit erzählten Enden bliebe ≈ −5 %.
   - Restbefund Kampfzeit bestätigt und behoben: Die Engine bucht in jedem Modus, X-Zeit in gefochtenen Runden wird abgelehnt.
   - Prüfung: 35/35 Kampfregie-Tests, 485/492 Nachbartests (7 vorbestehend, auf `c610c7bb` identisch), SillyTavern 18/18 und Regression 32/32. **Erzählqualität und Geschwindigkeit des Kommentars sind nicht natürlich validiert.**

10. **Abschluss der Kampfforschung III nach dem GPT-Gegenreview** ([11](11_KAMPFFORSCHUNG3_GEGENREVIEW_UND_ABSCHLUSS.md)):
   - Kampfzeit: Eine erzählte Antwort nach einem unerzählt beendeten Kampf verrechnet ihre Zeit zuerst gegen dessen gebuchte Minuten; Handlungen danach buchen weiter.
   - Soziale Erkennung auch für Kämpfe, die in einer Eingabe beginnen und enden.
   - Kein Kommentar erreicht mehr den Erzähler; er erhält nur bestätigte Kampfdaten.
   - Aussehen von Personen ohne veraltete Situation; Quittung mit Kommentar heißt „short commentary“.
   - 38/38 Kampftests mit zwei Gegenproben, SillyTavern 18/18.
   - **`adaptive` ist der bevorzugte Integrationskandidat**; gewöhnliche Monsterjagden enden kommentiert (E19 entschieden).

11. **Fachplan für die Übernahme** ([12](12_FACHPLAN_IMPLEMENTIERUNG.md)):
   - Übernahme des Kandidaten `9b011d93` auf A0 in sieben Etappen KI-0 bis KI-6, je mit Gate, gezielten Tests und Rückbau; eine Release-Abnahme am Abschlussstand, danach eine kurze natürliche Spielprobe.
   - Spielerseitig `adaptive`, `narrated`, `mechanical`; Korrekturmatrix zu Kampfzeit, Beute, Questfortschritt, sozialen Gegnern, Kontextübergabe und Zustandsintegrität.
   - Kampfschnittstelle für die spätere Ausrüstung (Krit, Element, Widerstand, Kosten, Effekte, Auslösegrenzen) und ein gemeinsamer Vertrag mit dem Handel für lokale Buchungen ohne Doppelbuchung.
   - Offene Nutzerentscheidungen: Kanonregel mit drei Stimmen (N1), Zeitpunkt des Standards `adaptive` (N2); im Abnahmeschritt die Freigabe einer Replay-Referenzänderung (N3).

12. **Integration .303** ([13](13_INTEGRATION_303.md)), 17.12.2026 nach N1 und N2 a:
   - Kandidat übernommen mit sechs GPT-Korrekturen: Kommentar höchstens 15 s, gleiche Buchung in allen Modi, Beuteschutz auch für verbrauchte oder verkaufte Gaben, vollständiger Record neben der verdichteten Übergabe, Rückfall per Revision, keine Ausrüstungsplatzhalter.
   - Kanonabsatz „Kampfregie“, ENT-499–502; Standard `adaptive` ab .303.
   - Abnahme ohne neue Fehlschläge gegenüber .302; Replay-Abweichungen nur in den Klassen E16/E22 (186 Batch-Fälle, 24 Modern-Einträge). Nach N3 a sind die 186 Batch-Fälle angenommen; Modern bleibt unverändert, weil die 24 Einträge schon vorher offen waren (ENT-503).

**Empfehlung** (Stand nach dem Abschluss, [11 §4](11_KAMPFFORSCHUNG3_GEGENREVIEW_UND_ABSCHLUSS.md#4-abschluss-der-kampfforschung-iii); Herleitung in [10 §8](10_KAMPFFORSCHUNG3_KOMMENTAR_UND_ADAPTIVE_NARRATION.md#8-empfehlung)):
- **`adaptive` wird bevorzugter künftiger Standard**, `narrated` und `mechanical` bleiben erhalten. Integration in einem gesonderten Auftrag nach dem [Fachplan](12_FACHPLAN_IMPLEMENTIERUNG.md); bis dahin starten die Experimentierbuilds mit `narrated`. **Seit .303 umgesetzt** ([13](13_INTEGRATION_303.md)).
- Spielgefühl, Erzählqualität und Wartezeit des blockierenden Kommentars werden im Spiel beobachtet.
- Vor einer Integration: Kanonregel zur unerzählten Kampfrunde mit drei Stimmen (E3), Entscheidung zu den benannten Verlusten (E11) und zur Kampferinnerung in allen Modi (E16). Kompakte Quittung (E8) und Kampfzeit (E4) sind seit Stufe 2 umgesetzt ([09 §8](09_STUFE2_GEGENREVIEW_UND_KORREKTUREN.md#8-entscheidungen-dieser-stufe-und-neue-fragen)). Der Fachplan fasst E3 und E11 in N1 zusammen und legt E16 als Fehlerkorrektur fest ([12 §8](12_FACHPLAN_IMPLEMENTIERUNG.md#8-nutzerentscheidungen)).

*Frühere Empfehlung (Kapitel 10, vor der Entscheidung des Nutzers):*
- **Standard bleibt `narrated`**, bis Naturtest, GPT-Gegenreview und Freigabe vorliegen (so sind auch beide Experimentierbuilds eingestellt).
- Persönlichen Naturtest mit Blöcken `narrated` → `hybrid` → `adaptive` durchführen; `hybrid_strict` als optionalen kurzen Block. `hybrid` und `adaptive` unterscheiden sich genau an den nicht sozialen Wendepunkten, so zeigt der Test, was der Kommentar wert ist.
- Danach: Tragen kommentierte Routine-Enden, wird `adaptive` Standardkandidat, sonst `hybrid`; der Kommentar wird dann zurückgezogen. Spielerseitig bleiben `narrated`, der Gewinner und `mechanical`.

## Inhalt

| Kapitel | Inhalt |
|---|---|
| [01 Analyse der bestehenden Kampfarchitektur](01_ANALYSE_BESTEHENDE_KAMPFARCHITEKTUR.md) | Ablauf, Engine gegenüber X, Erzähler, Bühne, Erweiterbarkeit, bindende Regeln, Nutzerstimmen |
| [02 Varianten und Experiment](02_VARIANTEN_UND_EXPERIMENT.md) | A/B/C, wer entscheidet wann erzählt wird, verworfene Alternativen, Kampfregie im Detail |
| [03 Messungen](03_MESSUNGEN.md) | gemessen, aufgezeichnet und geschätzt getrennt; Replay, Sandbox, Tests, Vergleichstabelle, Grenzen |
| [04 Spielgefühl und Spielerfreiheit](04_SPIELGEFUEHL_UND_SPIELERFREIHEIT.md) | Kampfabläufe je Modus, Tempo, Verständlichkeit, Freiheit, Hypothesen, klassische Muster |
| [05 Zielarchitektur](05_ZIELARCHITEKTUR.md) | Schichten, Invarianten, Modi, Erweiterungspunkte, Folgearbeiten |
| [06 Überflüssige Komponenten, Risiken, Grenzen](06_KOMPONENTEN_RISIKEN_GRENZEN.md) | was entfallen kann, was nicht; Risiken mit Gegenmitteln |
| [07 Entscheidungen und Integration](07_ENTSCHEIDUNGEN_UND_INTEGRATION.md) | E1–E14, Status je Ergebnis, Integrationsschritte, Plan für den Naturtest |
| [08 Prüfung](08_PRUEFUNG.md) | adversariale Prüfung des Prototyps, der Zahlen und des Berichts (zwei Runden), alle Befunde mit Urteil und Stand |
| [09 Zweite Stufe](09_STUFE2_GEGENREVIEW_UND_KORREKTUREN.md) | GPT-Gegenreview: Korrekturen (Antwortende lokal, Beuteschutz, eine Quelle, Kappe), Spielgefühl (Quittung, Länge, Kampfzeit, Erinnerung), Schnittstellen, Prüfresultate aller vier Modi in SillyTavern |
| [10 Kampfforschung III](10_KAMPFFORSCHUNG3_KOMMENTAR_UND_ADAPTIVE_NARRATION.md) | Kompakter Kampfkommentar und adaptive Narration: Machbarkeit in SillyTavern, Stimmentabelle, Vergleich der fünf Varianten, wo die Ersparnis liegt, Kampfzeit in allen Modi, Bewertung, Empfehlung, E18–E24 |
| [11 Abschluss III](11_KAMPFFORSCHUNG3_GEGENREVIEW_UND_ABSCHLUSS.md) | GPT-Gegenreview: Kampfzeit nach unerzähltem Ende, soziale Erkennung in einer Eingabe, nur bestätigte Daten an den Erzähler, Kommentarqualität; Stand der Entscheidungen, Integrationskandidat |
| [12 Fachplan Implementierung](12_FACHPLAN_IMPLEMENTIERUNG.md) | Zielbild und Invarianten, Übernahmeumfang, Etappen KI-0 bis KI-6 mit Gates, verbindliche Korrekturregeln, Schnittstelle zur Ausrüstung (ENT-498), Abstimmung mit dem Handel, Test- und Abnahmestrategie, Nutzerentscheidungen N1–N3, Vorlage für den Implementierungsauftrag; Abweichungen der Umsetzung markiert |
| [13 Integration .303](13_INTEGRATION_303.md) | Umsetzung KI-0 bis KI-5, GPT-Korrekturen, Schutzfälle T1–T13, Abschlussabnahme, Replay-Abweichungen und Entscheidung N3 a, Befunde, Schnittstellen zu Handel und Ausrüstung |
| [SICHTUNG.html](SICHTUNG.html) | Sichtung der Sandbox-Screenshots |
| [daten/](daten/README.md) · [werkzeuge/](werkzeuge/README.md) · [analyse/](analyse/README.md) | maschinenlesbare Ergebnisse, Offline-Skripte, Arbeitsnotizen R1–R8 |

## Vorgehen

1. **Analyse** des Produktcodes .302 in sechs Bereichen: Zugpipeline, Engine, Extraktion und Weltgedächtnis, Erzählerkontext, Bühne, frühere Forschung und Entscheidungen. Dazu eine externe Recherche zu klassischen RPG-Systemen und LLM-Spielleitern. Die Arbeitsnotizen R1–R8 liegen in [analyse/](analyse/README.md).
2. **Messung** offline über die archivierten Kampfzüge (II-B .298, persönliche Fixtures .270–.288). X-Kontrafaktum durch die echte Produkt-Extraktion.
3. **Prototyp** auf dem Experimentierbranch, mit gezielten Tests, Node-Läufen auf echten Kampfzuständen, Replay des echten Regie-Codes über das Archiv und einer isolierten SillyTavern-Probe mit Mock-Antworten.
4. **Adversariale Prüfung** in vier Bereichen (Pipeline und UI, Kampfsemantik, Kanon, Messdaten), jeweils mit Gegenprüfung. Danach Behebung, neuer Replay, neue Sandbox-Probe. Eine zweite Runde prüfte den überarbeiteten Bericht gegen Code und Daten (Zahlen, Code-Aussagen, Konsistenz) → [08](08_PRUEFUNG.md).

**Datengewichtung:** Maßstab für Spielgefühl und Wartezeit sind die persönlichen Läufe. II-B ist schneller und billiger, sein Stub-Spieler schrieb im Kampf aber nie eigenen Text.

## Branches

| Branch | Stand | Rolle |
|---|---|---|
| `experiment/hybrid-combat-architecture` | `c610c7bb` (Stufe 2), siehe [09 §10](09_STUFE2_GEGENREVIEW_UND_KORREKTUREN.md#10-stand-des-experimentierbranchs); Stufe 1 `796b7155`, siehe [08](08_PRUEFUNG.md#stand-des-experimentierbranchs) | Prototyp, Rückfalllösung |
| `experiment/combat-commentary` | `9b011d93`, siehe [11 §4](11_KAMPFFORSCHUNG3_GEGENREVIEW_UND_ABSCHLUSS.md#4-abschluss-der-kampfforschung-iii); `27c9fdc6` siehe [10 §10](10_KAMPFFORSCHUNG3_KOMMENTAR_UND_ADAPTIVE_NARRATION.md#10-stand-des-experimentierbranchs) | Kampfforschung III, in .303 integriert |
| `experiment/211-openrouter-helper-single-runner` | `91cd56d1` (.303), Basis `8a79798b` (.302) | Produkt mit Kampfregie, siehe [13](13_INTEGRATION_303.md) |
| Handels- und Kontext-Branches | unverändert | nicht berührt |
