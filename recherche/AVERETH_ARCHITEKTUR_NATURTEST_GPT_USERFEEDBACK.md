# Avereth – GPT-Gegenreview und Nutzerfeedback zum Architektur-Naturtest

Stand: 10.12.2026. **Prüf- und Diskussionsgrundlage, kein freigegebener Fachplan und kein Implementierungsauftrag.** Zusammenführung des GPT-Gegenreviews der OpenRouter-Läufe und des anschließenden persönlichen Nutzerfeedbacks im Projektchat. Die Designvarianten unten sind ausdrücklich offen. Der nächste unabhängige Claude-Review soll zunächst ohne Kenntnis dieses Dokuments entstehen und erst danach damit abgeglichen werden.

## 1. Referenzen und Prüfgrenzen

- Dokumentations-/Archivstand des untersuchten Naturtests: main `6318f677f95479038aeb53e31827d2d7e8f819a8`.
- Reguläre .287 / A0: `851f6278268222d7be73aa454c069f900884486c`.
- Naturtest-Ausgangspunkt: `0b51b0e1`; Phase-2-Vergleich `d75211ce` (Produkt `7682d321`); K13 `2d7332ea`; K14 `11d7ab1b51db4a93e6a4a2c125f46c8a2840fb0b` auf `experiment/287-architecture-simplification`.
- [Phase 1](AVERETH_ARCHITEKTUR_NATURTEST_PHASE_1.md), [Abschlussbericht](AVERETH_ARCHITEKTUR_NATURTEST_ABSCHLUSS.md), [Änderungsindex](AVERETH_ARCHITEKTUR_NATURTEST_AENDERUNGSINDEX.md), [Originalarchiv](../testrun_10b/openrouter-20261210-architektur-naturtest/README.md), [verbindlicher Fachplan §13/14](AVERETH_ARCHITEKTUR_VEREINFACHUNG_UND_NARRATIONSUEBERNAHME.md).
- GPT hat Berichte, Laufstatistiken, Bewertungsraster, ausgewählte Original-Digests, Budget- und Sandboxbelege sowie gezielte Produktpfade statisch untersucht. Keine eigene dynamische Ausführung, keine vollständige Neuannotation sämtlicher Originale, keine eigene Prüfsummenberechnung. Berichtete Tests sind keine unabhängig von GPT ausgeführten Tests.

Die technische Abnahme von K14 (Release 4335/4335, Batch 2235/0, Modern 298/0, Tools 250/250, isolierte Kampagne 72/72, Revisionsprobe 2142/2142) belegt technische Stabilität, nicht natürliche Zielerreichung. Beide formalen Korrekturrunden sind ausgeschöpft. Nach §13.10.4 bleibt A0 regulär; K14 ist die von GPT empfohlene experimentelle Arbeitsgrundlage für eine gegebenenfalls neu freizugebende, gezielte Mechanikkorrektur. **NO-GO für eine reguläre Produktübernahme oder den persönlichen Abnahmetest im aktuellen Stand.**

## 2. Zusammenfassung der natürlichen Befunde

GLM 5.3 Flash, Reasoning Low, OpenRouter `wafer/us`, kein Fallback. 263 kurze Eingaben + 115 kurze Gegenproben + 776 lange = 1154 gewertete Gameplay-Eingaben. 2,312033 USD Schlüsselverbrauch bei 3 USD Gesamtgrenze. Phase 2 umfasst 15 Kampagnen-IDs, 13 gewertete Läufe, sechs mit 76–80 Eingaben. K14 umfasst nur zwei Läufe mit zusammen 96 Eingaben, davon einen salvaged nach Containerneustart; nicht alle Phasen als K14-Ergebnis ausgeben.

| Gruppe | Sofort erfolgreich | Wiederhergestellt | P-Fehlbuchungen |
|---|---:|---:|---:|
| Phase 1 Ausgang | 176/234 (75,2 %) | 29/94 (30,9 %) | 9 |
| Phase 1 Gegenproben | 82/109 (75,2 %) | 15/42 (35,7 %) | 6 |
| Phase 2 Vergleich | 393/489 (80,4 %) | 52/137 (38,0 %) | 9 |
| K13 | 124/147 (84,4 %) | 20/37 (54,1 %) | 2 |
| K14 | 64/89 (71,9 %) | 6/28 (21,4 %) | 1 |

Quellen: Phase 1 und Abschlussbericht §3, [P2_TABELLEN](../testrun_10b/openrouter-20261210-architektur-naturtest/auswertung/P2_TABELLEN.md). Verschiedene Kampagnen, keine kontrollierte kausale Rangfolge. Zielwerte 95 % sofort, 99 % Wiederherstellung, 0 P-Fehlbuchungen deutlich verfehlt. K14-Rogue mit sieben aufeinanderfolgenden Kampfeinstiegsproblemen drückt die Quote; daraus folgt nicht, dass KR2-14 die Spielbarkeit verschlechtert hat. 5 Ketten >2 Züge im Phase-2-Vergleich, zusätzlich je 1 auf K13/K14.

Positiv: 38 Kämpfe, 36 Siege, zwei natürliche Niederlagen; eigentliche Kampfabwicklung überwiegend korrekt laut Bericht. NPC-Wiederverwendung Phase 2 insgesamt 56/62 (90,3 %), Vergleichsgruppe 43/47 (91,5 %); einzelne Dubletten/Erinnerungslücken bleiben. Kein falscher Goldbetrag in Phase 2 berichtet (kein Beleg, dass jeder Handel korrekt ist). 0 produktbedingte Abbrüche in Phase 2; 6 Integritätsfehlalarme in Phase 1 gesondert bewerten (siehe §8). Revisions- und Speicherarchitektur, Gold und grundsätzlich das flache Weltmodell erhalten. 12 src-Dateien +164/-21 Zeilen gegenüber `0b51b0e1`, kein neues Produktmodul; KR2-04 erste Variante ersetzt, KR2-12 verworfen. Einzelheiten im Änderungsindex.

## 3. Kampf – GPT-NAT-01 / USER-NAT-01

**Originalbefund:** P2-K14-R-24067 #29–30, #48–54, #57–58; P2-W-24057-T1 #40–45, #68–69; P2-W-24049 #34/#36 und P2-K13-W-24063 #76. In [K14-Rogue-Digest](../testrun_10b/openrouter-20261210-architektur-naturtest/kampagnen/gegenproben/P2-K14-R-24067/salvage-20261210-0514Z/digest.md) #50 enthält der Planner korrekt `move closer` mit `sprint:true` und `use_skill` auf dieselbe Wölfin; System meldet dennoch „no declared movement brings it into range“. Kein Bewegungsschritt/Angriff gebucht. `src/v4/planner.js` auf K14, etwa L1012–1019: außer bei ahnungslosem Ziel entsteht eine Phase; nachgelagerte genaue Fehlerstelle noch offen. Zusätzlich mögliche Bandabweichung zwischen HUD und Systemmeldung durch Extractor.

**Nutzerfeedback:** In den letzten persönlichen Tests wurden Kämpfe überwiegend über die HUDs gespielt. Das funktionierte nach eigener Erfahrung stabil, gerade auch Bewegung. Allerdings wurde fast immer Mage gespielt; Reichweite ist dort häufig weniger dominant als bei Nahkämpfern. Der Nutzer schließt deshalb nicht aus, dass er Nahkampfprobleme übersehen hat. Künftige Tests sollen auch die echten HUDs verwenden, nicht nur freien Text. Das ist Erfahrungsfeedback, kein neuer K14-Testnachweis.

**GPT-Vorschlag:** identische nachvollziehbare Ausgangszustände mit Warrior, Rogue, Mage; echter HUD-Pfad (Klicks, Auswahl, Komponist, soweit verfügbar), Freitext und gemischt. HUD nicht durch textuelle Nachbildung nativer Befehle ersetzen. Prüfen, ob einzelne HUD-Bewegung und anschließender Angriff sowie eine im HUD zulässige Kombination dieselben mechanischen Voraussetzungen korrekt beachten; getrennte Züge nicht als gleichwertig mit einer Ein-Zug-Handlung zählen. Initiative, Reichweiten, Bewegungslimits, Ausdauer, Skill-Extras, Deckung, Überraschung/Hinterhalt, tatsächliche Zielwahl und gegnerische Reaktion vergleichen. Bei stabiler HUD-Mechanik bevorzugt Übergang Planner → bestehender Kampfpfad reparieren. Keine automatische Bewegung ohne Spielerwahl, kein kostenloser Angriff, kein Kampfneubau. Bei späteren natürlichen Tests echte gemischte Spielweise berücksichtigen. Ggf. `sprint:false` als harmlose Planner-Ausgabe ohne unnötige Reparatur untersuchen (7 Fälle/5 Läufe, kein Hauptblocker).

## 4. Jagd – GPT-NAT-02 / USER-NAT-02

**Befund:** 16 Jagdverträge mit erzählten Tötungen der Zielart, 9 ohne Störung erfüllt, 1 verspätet, 6 unerfüllt. Art- und Gebietsbefunde trennen; nicht alle erzählten Tötungen erfüllen tatsächlich Lebensphase, Stufe und Gebiet. Beispiel [X-D-31103](../testrun_10b/openrouter-20261210-architektur-naturtest/kampagnen/gegenproben/X-D-31103/20261210-023112Z-nt_d_hunt/digest.md) #6–10: große Natter am passenden Ort, mechanischer Tod +60 XP/Beute, Vertragsstand 0/1, Abgabe abgewiesen. P2-W-24057-T1: 11 Schlangen getötet, 66 Eingaben 0/1; laut Auswertung erfüllten mindestens #14, #26, #49, #50 die übrigen Bedingungen, andere waren z.B. jung oder außerhalb des Stufenfensters. Weitere Artfälle: `grey wolf` / `grey she-wolf`, `stag` / `young stag`, `arthropod` / `grey-green shell dam arthropod`. Gerade die letzten beiden enthalten ggf. zusätzliche unabhängige Nichtzählgründe. Kein pauschales Gutschreiben aller 11 Tötungen.

K14-Code: `src/v4/guild.js` L337–353 (`huntCredit`), `population.js` L53–78 (`populationFor`), `world.js` L950–955 (Art der zugeordneten Population). Exakte mechanische Art trifft auf kreative Extractor-Artbezeichnungen; KR2-12 lockerte Namensnähe und verletzte Run21 i62/i74, wurde zurückgenommen. Bericht §5.1 enthält Varianten a–c zur Art und zum Gebiet.

**Nutzerfeedback:** Ähnliche Probleme gab es bereits früher. Nutzer möchte eine weniger strenge Jagdzählung prüfen: dieselbe Kreaturenfamilie/Oberart soll bei Aufträgen zählen können. Large Adder und Adder dürfen unterschiedliche Stats haben, sollen aber für dieselbe Oberart zählen. Auch andere Lösungen erwünscht; GPTs Vorschlag (mechanische Art und Beschreibung trennen) findet er gut und möchte ihn ausprobieren. Das ist eine positive Präferenz für die Prüfung/Erprobung als Variante, noch keine endgültige Freigabe sämtlicher daraus ableitbarer Spielregeln oder Implementierung.

**GPT-Varianten für den Fachplan (offen):**

A. Exakte kanonische Art plus freier individueller Anzeigename/Beschreibung. Der Extractor benutzt bei tatsächlichem Mitglied einer etablierten Population deren mechanischen Artnamen; „large/scarred“ etc. bleiben Beschreibung bzw. bestehendes Profil. Möglichst früh zuordnen, nicht beim Killcredit raten. Prüfen, ob tatsächlich verschiedene Varianten mit eigenen Stats erhalten bleiben.

B. **Bevorzugte Prüfvariante:** explizite stabile Questfamilie/Artgruppe, getrennt von individueller Art/Name und mechanischem Profil. Allgemeiner Adder-Auftrag zählt Adder, Large Adder, Scarred Adder; allgemeiner Wolfsauftrag zählt Wolf, Grey Wolf, Grey She-Wolf, Alpha Wolf soweit übrige Bedingungen erfüllt. Hund, Werwolf, Aal nicht pauschal zählen. Dire Wolf: bewusste fachliche Zuordnung. Kein globaler Austausch von `sameSpecies` und kein Gleichsetzen mit dem mechanischen Körperbau-`anchor`. Gleichheit von Artgruppe darf nicht Identitäten verschmelzen, Populationen verändern oder bestehende Kampfprofile neu würfeln. Prüfen, welche bereits vorhandenen Art-/Populations-/Profilfelder reichen; keine unnötige Taxonomieverwaltung.

C. Gröbere Körperbaugruppe/Anker oder Kopfnomen allein: technisch einfach, aber Gefahr falscher Questgutschriften und Gleichsetzung unähnlicher Arten; als Vergleich, nicht Vorentscheidung.

D. Ausschließlich Suchwurf als sicherer Fund bzw. Planner-Warten/Anschleichen als Suche behandeln: vorhandener Weg, aber Risiko, freie narrativ entstandene Jagd zu beschneiden. Narrator-only-Erfüllung als äußerer Vergleich, nicht empfohlen wegen P-Schutz.

Spezielle Aufträge könnten weiterhin strengere Anforderungen haben (Rudelführer/Rang, konkret bezeichnete einzigartige Kreatur, Lebensphase). Ob allgemeine Jagd auch junge Tiere, beliebige Stufen oder andere Gebiete zählen lässt, bleibt gesonderte Nutzerentscheidung. Bestehende Regeln zunächst erhalten; keine XP-/Loot-/Kampfneubalance. Sicherstellen: Killcredit nur für berechtigten mechanischen Tod/zulässige Vertreibung nach Annahme mit tatsächlicher Beteiligung, einmal je Entität und einmalige Auszahlung. Leichenfund, fremde Tötung, erzählter Tod, Duplikate und falsche Familien sind Gegenfälle. Gezielte Erklärbarkeit im Questpanel (Art, Gebiet, Alter, Stufe) prüfen; keine erfundenen Gründe durch Narrator.

## 5. Jagdgebiet – GPT-NAT-03 (offen)

Originale: P2-M-24059 Eber/Gerstenfeld, P2-K13-W-24063 Luchs/Wilkins' Hof, P2-M-24051-T1 Schlange/Schilfbänke. Teils korrekt abgewiesen nach aktueller Regel, aber Zielerreichung durch falsche Ortszuordnung bzw. falschen Weg verhindert. Bericht §5.1: fester aufsuchbarer Zielort; Hinweis bei falschem Gebiet; Umland-Zuordnung bei „outside <Stadt>“.

GPT schlägt zusätzlich vor, zwischen allgemeinen und ortsgebundenen Jagdaufträgen zu unterscheiden: allgemeine Jagd ggf. nur Familie; regionale Jagd im größeren Gebiet; konkreter Hof/Bedrohung lokale Population; Dungeon fester Abschnitt; einzigartiges Ziel eindeutige ID. Strengere Spezialbedingungen bleiben sichtbar. Alternative: vorhandenes Gebietsmodell beibehalten, nur Zielreferenz/Anzeige/Zuordnung korrigieren. Regionaler Kompromiss (Umland). Vor-/Nachteile für Spielgefühl, Konsistenz des Brettes, Economy/Mehrfachauszahlung, geeignete Fundwahrscheinlichkeit und Wiederverwendung desselben Kills prüfen. Keine endgültige Nutzerentscheidung zur Gebietslockerung; nicht automatisch aus Zustimmung zur Artgruppenprüfung ableiten.

## 6. Besitz – GPT-NAT-04 / USER-NAT-03

Fünf berichtete Besitzfehlbuchungen aus drei langen Kampagnen: Messstein berühren, Seil greifen/riggen, aus Krug trinken, Scherbe hantieren, tote Schlange ziehen. Originale statt nur Rubric prüfen; weitere Fälle wie doppelte Haut und nicht abgebuchte übergebene Haut in P2-W-24057-T1 getrennt behandeln. Vorherige Deckenfehlbuchung ist verwandter Befund. Ungewählte Besitzänderung bleibt P-Fehler, auch wenn Modell sie auslöst.

**Nutzerfeedback:** Nutzer hat dazu keine konkrete eigene Lösung/Erfahrung und bittet GPT/Claude, Überlegungen und Versuche anzustellen. Keine Freigabe eines bestimmten Lösungswegs.

GPT-Vorschläge: klare Planner-Unterscheidung zwischen Berühren/Benutzen/vorübergehend Halten/Tragen/Bewegen und wirklichem Mitnehmen/Übertragen/Verbrauchen; ggf. vereinfachter gemeinsamer Besitzpfad, der gewählte Erwerbsabsicht eindeutig abbildet. Echter Kauf, Geschenk, Loot, Crafting, Weitergabe und reserviertes Questobjekt bleiben geschützt. Keine große englische Verb-Blacklist, keine neue Eigentums-/Leihsimulation. Mehrere kleine Varianten mit Originalen und legitimen Gegenfällen vergleichen; mögliche Mehrdeutigkeit nicht durch pauschale Ablehnung jeder TAKE-Handlung ersetzen.

## 7. Reisen – GPT-NAT-05 / USER-NAT-04

**Nutzerfrage:** Ist Reisen allgemein besser geworden als vorher mit der Narrator-Version statt Engine? Gewünscht ist eine tatsächliche vergleichende Bewertung, nicht nur Beschreibung der neuen Zielarchitektur.

GPT-Einschätzung: architektonisch besser (Standardankunft, weniger Nachweise und Mikrogeografie, weniger dauerhafte Extraktionssperren); empirische Gesamtüberlegenheit gegenüber alten Varianten noch nicht belegt. Alte Fehler (korrekt gemeldete Ankünfte abgelehnt) und neue Fehler (neue Ziele nicht übernommen, falsche Eltern-/Gebietsangaben) unterscheiden.

Historische Quellen: [ABC2](AVERETH_ABC2_OPENROUTER_LANGLAUF.md) A2 streng 111/151 = 74 %, C-offen2 122/152 = 80 %, C-modified 100/127 = 79 % konsistente Bewegungen; [OPT](AVERETH_OPT_REISEKONTINUITAET.md); [.287 A/B](AVERETH_CODEX_AB_ARCHITEKTURVERGLEICH.md) 76/136 bzw. 88/147 volle Anschlüsse bei Bewegung, anderes Raster; [K0–K3](AVERETH_CODEX_REGULAERE_ARCHITEKTUR_KONSOLIDIERUNG.md). Die reguläre .287 war bereits offener als A2; nicht fälschlich als rein strenge Engineautorität darstellen. Neue Naturtests: 23 als `travel_not_taken_over`/ `travel_not_arrived` klassifizierte Fälle in Phase 2 über drei Stände (P2_TABELLEN); davon unabhängig der Scan 31 spezielle Freilandsuchen/8 Läufe, 23 ohne Ankunft vor KR2-14 (Abschluss §5.3), keine Addition ohne Abgleich. 20 go.frame-Widersprüche in 8 langen Kampagnen; KR2-14 einmal natürlich positiv belegt. Unbekannte Zielsuche bleibt von Weltübernahme abhängig. Flache Zeitpauschalen sind bewusst beschlossen, nicht jeder kurze Weg ist Fehler.

**Statischer neuer GPT-Verdacht:** K14 `src/v4/arrival.js` L37–45 `arrivalFloor` stuft außerhalb von Siedlungen zwei Orte mit jeweils irgendeinem Habitat als lokal ein; explizite Gleichheit fehlt. Reproduzieren (gleiche vs. unterschiedliche Gebiete, Dungeon, Siedlung/Umland), prüfen ob 15 statt 60 Minuten tatsächlich unbeabsichtigt gebucht werden. Keine voreilige Fehlerbehauptung; K1-Restbeobachtung `b17-rogue#34` 60+15 Minuten bei 75 erzählter Wegzeit ohne belegtes separates Ereignis mitprüfen. GO-Gebietsrahmen, wiedererkennbare Ort-ID, tatsächliche Ankunft/Halt, Zeit, korrekte P-Folge und nächste ausführbare Handlung berücksichtigen.

Empfehlung: kostenloser Vergleich repräsentativer alter und neuer Originalbewegungen unter **demselben** Raster, nach bekanntem/unbekanntem Ziel, lokaler/überregionaler Bewegung, halt/gekoppelt stratifizieren. Zähler/Nenner, Ursachen, abhängige Ketten und Kandidaten getrennt; Stichprobengrenzen transparent. Keine neue große A/B-Serie zur bloßen Beantwortung. Keine Rückkehr zu strengen allgemeinen Ankunftsnachweisen als Default; abweichende Empfehlung nur mit belastbaren Belegen.

## 8. Testmethodik, Kosten und weitere Beobachtungen – GPT-NAT-06

- Phase 1: 6 Läufe durch `integrity_failed` (falsche Portions-/Mahlzeitenintegritätsprüfung, KR2-01) gestoppt. GPT-Einwand: produktverursachte Fehlalarmabbrüche separat als solche ausweisen; keine tatsächliche Save-Korruption behaupten. Phase 2 0 produktbedingte Abbrüche bleibt separat. Unabhängig genaue Endgründe verifizieren.
- Wiederherstellungsformel wurde nachträglich korrigiert; Bewertungsraster bei Kampfeinstieg offenbar uneinheitlich. Erneut anhand Originalen prüfen, Zähler/Nenner, echte Wiederherstellung inkl. verbleibender P-Nebenfolgen, nicht messbare Gelegenheiten getrennt. Ketten nach Ursache und Folgen; nicht P-Fehler durch spätere Handlung als geheilt zählen.
- Budget: 2,312033 USD Schlüsselverbrauch, 0,687967 USD arithmetisch unverbraucht bis 3 USD (keine neue Budgetfreigabe); 214 abgewiesene Anfragen vor Generierung (212x429, 2x503), etwa 0,452 USD gebundene Reservierungen und 0,010 USD unklare Abschlüsse laut Bericht. Künftiger Wächter: eindeutig endgültig nicht abgerechnete Anfragen nur nach autoritativem Abgleich freigeben, unklare weiter halten; niemals Kostenlimit aufweichen/resetten. Provider/Transport/Harness von Produkt trennen.
- [Sandbox-Vorfall](../testrun_10b/openrouter-20261210-architektur-naturtest/auswertung/abnahme/sandbox_incident/README.md): Host-Smoke veränderte gemeinsame Importquelle parallel zu Live-Läufen; wiederhergestellt, kein persönliches Profil beteiligt. Künftig getrennte unveränderliche Importquelle und Smokes, keine parallelen Schreibzugriffe.
- [Salvage K14-R](../testrun_10b/openrouter-20261210-architektur-naturtest/kampagnen/gegenproben/P2-K14-R-24067/salvage-20261210-0514Z/SALVAGE.md): Containerneustart, Chat und Aufrufkörper gesichert, reguläre Abschlussdateien fehlen. Nicht als Produktabbruch oder vollständiges Archiv ohne Einschränkung einstufen.
- Kosten/Performance: A0 und neuer Phase-2-Vergleich jeweils ca. 0,00203 USD/Eingabe inkl. Testspieler; Engineaufrufe 2,73 → 2,94; Reparaturen 0,176 → 0,091; Median erste Antwort 7,7 → 7,9 s, wieder bedienbar 10,6 → 13,0 s laut Vergleich. Narrator-Kontext ca. 11,6k → 13,4k Tokens, max. 15,2k im Phase-2-Vergleich. Keine große Kostenersparnis belegt; Providerüberlastung verfälscht Laufzeitvergleich. Kein allgemeiner Kontextumbau als Reaktion. Andere deferred-Befunde aus Änderungsindex sichten; wiederkehrende, tatsächlich spielrelevante Fehler priorisieren statt alle Altbefunde erneut implementieren.

## 9. Weiteres Vorgehen

1. Unabhängiger Claude-Review des Naturtests in neuer Sitzung; zuerst eigene Befunde auf Basis Originale, Code und Berichte sichern (dieses Feedback noch nicht lesen).
2. Erst danach Vergleich mit diesem GPT-/Nutzerfeedback. Gemeinsamkeiten, Widersprüche, neue Erkenntnisse und Beleggrenzen dokumentieren; ggf. GPT-Befunde korrigieren.
3. Konsolidierter, entscheidungsreifer Fachplan für gezielte Mechanikkorrekturen und Testmethodik, mehrere begründete Optionen insbesondere bei Jagdfamilie und Gebietsanforderung, Empfehlung und Konsequenzen je Entscheidung. Nicht bloß technische Fehlerbehebung mit neuen Spielregeln vermischen.
4. Nutzerentscheidungen und gesonderte Implementierungs-/Budgetfreigabe abwarten. Die alte Grenze von zwei Korrekturrunden ist erreicht; kein stiller dritter Zyklus. K14 bleibt Experiment, regulär bleibt A0. Kein neuer Produktcode, keine Kanonänderung, kein persönlicher Abnahmetest durch dieses Dokument.

Prioritäten aus GPT-Sicht: Jagdzählung und Kampfeinstieg zuerst, Jagdgebiet und Besitz ebenfalls zentral; Reisezeit/Übernahme gezielt prüfen; kleinere Vertrags-/Laborverbesserungen gebündelt. HUD-Tests sind ausdrücklicher Nutzerwunsch. Gold, Speicher, Grundrichtung P/D/V/S und flaches Ortsmodell nicht ohne neue belastbare Belege erneut aufrollen.
