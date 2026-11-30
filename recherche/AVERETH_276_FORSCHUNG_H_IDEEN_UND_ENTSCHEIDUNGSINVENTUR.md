# Avereth .276 – Forschung H: Ideen- und Entscheidungsinventur

**Unabhängiger Forschungsauftrag B zum Thema H der [Roadmap](../07_ROADMAP_NACH_10B_ENTWURF.md#forschungsvorrat-ag-30112026) · 30.11.2026 · Status: Forschung, keine Implementierungsfreigabe, keine Kanon-, Roadmap- oder Katalogänderung.**

Produktbasis .276 [`d2a4ba58`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/d2a4ba580d5c4f5113994746bf5f48b801e61443) (`4.3.0-c.6.6.276`), Test-HEAD [`572fc297`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/572fc29714f4f3437ef6abf87d7eed1e41efb639). `main` bei Auftragsbeginn `f8a2047e`, vor der Analyse `3f74ac91`, eigener Zwischenstand `5459eab8`. Während der Arbeit eingegangene fremde H-Commits (`d950439d`, `6c96667d`, `b60b07cb`) blieben unverändert. Belege, Register und Prüfskripte: [Belegordner](AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/README.md).

## 0. Ergebnis in Kürze

| Register | Anzahl |
|---|---:|
| Quellen (Commit + Pfad) | 82 |
| historische Kennungen, jede genau einmal zugeordnet | 409 |
| kanonische Einträge `H-…` | 98 |
| · umgesetzt | 18 |
| · teilweise | 31 |
| · offen | 24 |
| · zurückgestellt | 21 |
| · ungeklärt | 4 |
| Entscheidungsgedächtnis `V-…` | 38 |
| · verworfen | 28 |
| · ersetzt | 4 |
| · ausgeschlossen | 5 |
| · archiviert | 1 |

1. **Kein großer Verlust, aber ein spürbarer Schwund an Einzelideen.** Die meisten historischen Ideen sind umgesetzt, an ein Gate gebunden oder ausdrücklich entschieden. Von den 80 nicht vollständig umgesetzten Einträgen haben jedoch **45 keinen eigenen Eintrag mehr in 04, 07 oder Kanon**; 29 davon sind auch nicht thematisch über die Forschungsgebiete A–G gedeckt (§4.3), darunter Spielerwünsche aus den Originalrückmeldungen. Ein belegter Fall: Die Roadmapzeile „Kampfbewegung und Aktionsökonomie“ (Angriff mit Annäherung, Teilbewegung, Konter) stand am 28.11. noch in 07 und fehlt seit dem 30.11. ersatzlos.
2. **Drei sachliche Widersprüche in heute maßgeblichen oder häufig verlinkten Texten** (§6): Die 33er-Roadmap nennt #71 „ausdrücklich verworfen“, obwohl die Idee seit 22.10. durch Patch 9 ersetzt und umgesetzt ist. Der Kanon §8 beschreibt die PULSE-Eskalation mit der Paket-A-Formel, das Produkt rechnet seit .269 additiv mit 40-%-Kappe. Der Kanon verweist für PULSE D auf „Roadmap W5/W6/W7“, die es dort nicht mehr gibt. Dazu kehrte der auf Nutzerwunsch entfernte Attributpunkte-Editor mit E8 in neuer Form zurück, ohne dokumentierte Bestätigung (§6.4).
3. **Kennungen kollidieren systematisch.** D1/D2, G1, R1–R4, C1, K1, M1, E4/E5, P1 und A–H tragen je nach Quelle zwei bis fünf Bedeutungen; selbst „E4“ heißt NPC-Salienz, UI-Etappe und E-Skill-Erwerb. Jede Kürzung der Übersichten hat bisher neue Kennungen erzeugt, ohne die alten zuzuordnen (§2.2, §6.5).
4. **Mehrere zurückgestellte Ideen haben ihr historisches Gate inzwischen erreicht** (§7): Monster-Signaturfähigkeiten und Summons waren an „Main/Minor und F→E“ gebunden (beides seit .208/.263 erfüllt). Die Legacy-Bereinigung T3 verliert durch die Spielstandsentscheidung vom 30.11. ihr größtes Hindernis. PULSE Paket D ist mit .269 bereits teilweise geschehen.
5. **Empfehlung** (§9, §10): kanonische H-Kennungen als stabile Klammer, eine kompakte Bereichstabelle in 04 statt der heutigen Stichwortliste, Statusspalte im Fachplanarchiv-Index, das Register mit Prüfer als Detailquelle. Kanon nur redaktionell und nur nach Nutzerentscheidung nachziehen. Ein einbaufertiger Textvorschlag für 04 liegt im [Belegordner](AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/VORSCHLAG_04_IDEENKATALOG.md).

## 1. Auftrag, Methode und Grenzen

**Auftrag (Startpaket H):** historische Listen und Quellen systematisch klassifizieren, verworfene Entscheidungen und unerledigte Ideen mit Commit/Quelle kennzeichnen, eine kompakte aktuelle Übersicht plus Detailbelege liefern, UI-I1–I8 und A–G bewahren, einen Vorschlag zur Ideenkatalogpflege machen. Keine Produktänderung, kein Providerrequest, keine Änderung an Kanon, Roadmap oder 04.

**Vorgehen:**

1. **Quellen an festen Commits.** Vollständige Historie von `main` geholt (1.133 Commits) und alle historischen Listen an ihren gepinnten Ständen gelesen: 141-Index mit K01–K20 und Reviews (27.10., `0ebf4496`), erste Archivierung und #71-Klärung (21./22.10.), Katalog mit §7a–7e (30.10., `7994fa42`), 33 Kandidaten W/Q/K/T (04.11., `834fcd33`), Katalog und Roadmap 05.11. (`55d20eaf`), Zielbild 08 und Stände 19.–22.11. (`292a4372`), Roadmap 28.11. (`5138718a`) sowie 04/07/Kanon am aktuellen `main`.
2. **Fachquellen.** Drei Leseagenten extrahierten aus allen ~60 Fachplänen (`patch_plans_10b/`), 27 älteren Forschungsberichten und der UI-/E-Rang-Linie jede offene, zurückgestellte, verworfene oder ersetzte Idee mit Fundstelle und dokumentiertem Status (zusammen rund 350 Tabellenzeilen und 60 Querverweise). Sie bewerteten nur Dokumente, nicht Code.
3. **Codeprüfung am Produkt.** Für jeden als „umgesetzt“, „ungeklärt“ oder strittig geführten Kernpunkt eine Stichprobe per `git grep` am Produktcommit, ohne Checkout ([22 Belege C01–C22](AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/codebelege_ausgabe.md), Skript reproduzierbar).
4. **Spielerwünsche.** Die Originalrückmeldungen des Nutzers aus User01–User20 (rund 4.000 Wörter, nicht die Reviews) selbst gelesen und jeden Wunsch mit Bezug zu einer historischen Idee eingeordnet (16 Kennungen `SU…`).
5. **Register und Gegenprobe.** Alle Funde in ein maschinenlesbares Register ([`inventar.json`](AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/inventar.json)). Der [Prüfer](AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/pruefe_inventar.py) erzwingt: jede historische Kennung genau einmal zugeordnet, Status aus dem Vokabular, offener Rest bei jedem nicht umgesetzten Eintrag, Beleg vorhanden, Quellcommit und -pfad auflösbar. Der erste Lauf fand vier vergessene Kennungen (u. a. K02); sie sind jetzt zugeordnet. Die [vollständige Zuordnung](AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/ZUORDNUNG.md) wird daraus erzeugt.

**Statusvokabular:** **umgesetzt** (Kern im Produkt .276 belegt) · **teilweise** (Teil umgesetzt, Rest benannt) · **offen** (Kandidat ohne Gate) · **zurückgestellt** (ausdrücklich an Bedingung gebunden) · **verworfen / ersetzt / ausgeschlossen / archiviert** (nur im Entscheidungsgedächtnis) · **ungeklärt** (nicht sicher bestimmbar; nicht geraten).

**Grenzen:**

- **Die 141 Einzelpunkte existieren nicht in Git.** Schon die erste Archivierung (21.10.) bewahrt nur einen thematischen Index der Bereiche 01–13 … 131–141; der Quellenhinweis nennt die früheren ChatGPT-Chats als Original. Klassifiziert sind deshalb die 115 erhaltenen Stichworte (einschließlich #71), nicht 141 Nummern. Nur #71 ist als Einzelnummer belegt.
- Restzeilen aus Fachplänen tragen ihren Dokumentstatus; nicht jede einzeln ist am Code geprüft. Kernaussagen „umgesetzt“ und alle Widersprüche sind am Code oder an Abnahmen nachgeprüft.
- Keine Laufzeittests, keine Spielstände, keine natürlichen Daten. Das Register beschreibt .276.

## 2. Ist-Zustand: Wie Ideen und Entscheidungen heute aufbewahrt werden

### 2.1 Ablageschichten

| Schicht | Rolle laut [Arbeitsweise](../01_ARBEITSWEISE_GPT_CODEX.md#dokumentation-nur-beim-etappenabschluss) | Befund zu H |
|---|---|---|
| [04 Ideenkatalog](../04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md) | unpriorisierte Ideen und Entscheidungsspuren | 6 Ideenzeilen, UI-I1–I8, eine Stichworttabelle „Historische Ideen und Entscheidungsgedächtnis“ mit 18 Stichworten **ohne Status** |
| [07 Roadmap](../07_ROADMAP_NACH_10B_ENTWURF.md) | Fachrichtungen, Forschung A–H | sechs Themenzeilen, A–H als Forschungsrahmen; keine Einzelideen |
| [02 Kanon](../02_DESIGN_KANON.md) | verbindliche Regeln, [GEPLANT]/[OFFEN] | eine [GEPLANT]-Zeile (PULSE D), §10 als Ausschlussliste |
| [Fachplanarchiv](../patch_plans_10b/README.md) | historische Pläne | ~60 Pläne nach Thema, **ohne Statusspalte**; „Archivierung bedeutet nicht Verwerfung“ |
| [Forschungsarchiv](archiv/README.md) | Berichte, Reviews | ~170 Berichte, offene Varianten nur im Text |
| Abnahmeberichte (§6 „Beobachtung“) | Restbefunde je Build | R3/R4, N1–N22, GPT-03/04 nur dort |
| Git-Archivstände | gekürzte Vorfassungen | Detailstatus nur an gepinnten Commits |

Die Ablage ist bewusst knapp: 04 und 07 sollen kurz bleiben, Details liegen in Originalen. Das funktioniert für Entscheidungen mit Kanonfolge gut. Für **nicht entschiedene Einzelideen** fehlt dagegen eine Stelle, die Status und Fundstelle zusammenhält.

### 2.2 Verdichtungszyklen

| Datum (Commit) | Was geschah | Kennungen danach | Folge |
|---|---|---|---|
| 21.10. (`5522d053`) | 141er-Katalog als thematischer Index archiviert, 20 Kandidaten | K01–K20, Bereiche 01–141 | Einzelpunkte nur noch im Chat |
| 22.10. (`91d2f47f`) | #71-Ablehnung durch Patch-9-Entscheidung ersetzt | – | Index behält „verworfen“ |
| 30.10. (`7994fa42`) | Katalog mit Recherche §7a, Lebenszyklus §7c, AoE §7d, Jagden §7e | §-Nummern | Ideen nur im Fließtext |
| 04.11. (`834fcd33`) | 33 Kandidaten mit Aufwand, Gates und Zuordnungstabelle zum 141er-Index | W1–W10, Q1–Q9, K1–K9, T1–T5 | einzige echte Gesamtzuordnung; #71 fälschlich „verworfen“ |
| 05.11. (`55d20eaf`) | Katalog 05.11., NPC E0–E5, Stealth S1/S2 | E0–E5 | E-Nummern weichen von der NPC-Analyse ab |
| 19.–22.11. (`292a4372`) | .200-Zielbild, Kurzstatus aller 33 IDs | dieselben | letzte Statusliste der 33 |
| 28.11. (`5138718a`) | Roadmap auf fünf Entscheidungszeilen gekürzt | – | IDs nur noch über Archivlink |
| 30.11. (`3f74ac91`) | 6 Ideen, UI-I1–I8, 18 Stichworte, Forschung A–H | UI-I1–I8, A–H | Kampfbewegung/Konter fällt heraus |

Jeder Zyklus hat die Texte erhalten (gepinnte Links), aber **den Status nicht fortgeschrieben**. Ein Leser eines Archivstands kann nicht erkennen, welche Aussagen inzwischen überholt sind (§6).

### 2.3 Die heutige Stichworttabelle in 04, klassifiziert

| Stichwort (04, 30.11.) | Kanonischer Eintrag | Status .276 |
|---|---|---|
| NPC-/Fraktionsuhren | H-B03 Begrenzte NPC-/Fraktionsuhren | zurückgestellt |
| nachvollziehbare Gerüchte | H-B04 Gerüchte und Wissensverbreitung | teilweise |
| Story Sifting | H-B05 Story Sifting | offen |
| plausible Tagesroutinen | H-B06 Plausible kleine Tagesroutinen | zurückgestellt |
| NPC-Favoriten | H-C03 Salienz, Beziehungsentwicklung und … | zurückgestellt |
| Standard-Engine-Shops | H-E08 Engine-Shops / Standardsortiment | zurückgestellt |
| Stealth S2 (heimliche Suche/TAKE) | H-K12 Stealth S2 | offen |
| kreative World-Skills | H-K11 Skills als Weltoperationen | teilweise |
| Summons | H-K10 Summons | offen |
| Bossphasen | H-K05 Ausführbare Signaturfähigkeiten, Resistenzen, … | offen |
| Monsterkulturen | H-K04 Sapienz, Populationen, Lage und Monsterkulturen | teilweise |
| erweiterte AoE-Geometrie | H-K09 Erweiterte AoE-Geometrie | zurückgestellt |
| überlappende Jagden ohne Doppelcredit | H-D05 Überlappende Jagden und spezifische Ziele | zurückgestellt |
| natürliche Explorationsfunde | H-D10 Erkundungs- und Fundbeute außerhalb von Kämpfen | teilweise |
| Questvarianten | H-D02 Höhere Gildenquests mit zusätzlichen … | teilweise |
| Lebenszyklus abgeschlossener Gegner | H-F02 Gegner-Lebenszyklus, stabile Handles, … | zurückgestellt |
| Kontextverdichtung | H-F05 Prompt-/Kontextpflege und Kontextverdichtung | zurückgestellt |
| sichere Fastpaths | H-F04 Engine-only-Ansichten und … | teilweise |

## 3. Frühere Inventur- und Lösungsansätze

| Ansatz | Leistung | Grenze |
|---|---|---|
| 141er-Index + 20 Kandidaten (21.–27.10.) | rettete Themen und Beschlüsse aus dem Chat; Reviews §4 mit Begründungen | keine Einzelnummern; Status statisch |
| 33er-Gesamtliste mit Zuordnungstabelle (04.11.) | einzige vollständige Brücke 141 → W/Q/K/T, mit Aufwand, Gates und Gegenreview | ausdrücklich „keine neue Vollinventur“; seit 22.11. nicht fortgeschrieben |
| Kurzstatus der 33 IDs (21.11.) | Statuszeile je ID auf .204 | mit der Kürzung am 28.11. aufgegeben |
| Archivregister mit Leitsatz „Archivierung ist keine Verwerfung“ (30.11.) | verhindert stilles Verwerfen | gibt keinen Status je Plan |
| Arbeitsregel „unbekannten Status nicht erraten (Forschung H)“ | richtiges Prinzip | ohne Werkzeug abhängig von manueller Sorgfalt |

Das Register dieser Forschung setzt dort an, wo die 33er-Liste aufhörte: Es ordnet alle bekannten Kennungen (nicht nur 33) einem Eintrag zu und macht die Zuordnung prüfbar.

## 4. Kompakte aktuelle Übersicht

### 4.1 Nicht vollständig umgesetzte Einträge

Kurzform; Belege, historische Kennungen und Leitplanken je Eintrag stehen in der [Zuordnung](AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/ZUORDNUNG.md#kanonische-einträge-im-detail). Spalte „F“ ist das Forschungsgebiet A–G.

**A · Bedienung und UI**

| ID | Eintrag | Status | Offener Rest | Wiederaufnahme · Leitplanke | F |
|---|---|---|---|---|---|
| H-A04 | Journal und Quest-Historie | teilweise | erweitertes Abenteuerjournal UI-I2 aus vorhandenen Records; Q5 als Ganzes siehe H-A03/H-A05/H-A07 | keine zweite Zustandsquelle | A |
| H-A05 | Fokuszeile / angeheftetes Ziel | teilweise | frei vom Spieler angeheftetes Reise-/Questziel | – | A |
| H-A07 | Schematische Welt- und Reisekarte | offen | nur bekannte Orte und Verbindungen | keine erfundene Geometrie, keine unbekannten Orte | A |
| H-A08 | NPC-Verzeichnis | offen | Übersicht bekannter Personen (Rolle, Erlebnisse, letzter Ort); heute #npc einzeln und Personenkarten F9 | nur Spielerwissen (F9) | A |
| H-A09 | Bestiarium (entdeckte Monster, erworbenes Wissen) | offen | Ansicht aus vorhandenem Wissen | nicht mit der verworfenen Bestiarium-Datenbank M-A verwechseln | A |
| H-A10 | Ausrüstungsvergleich | teilweise | erweiterter Vergleich UI-I5 | keine zweite Berechnung | A |
| H-A11 | Konfigurierbare HUDs und Debug- vs. Spieleransicht | teilweise | Ausblendoption F4 c, frei konfigurierbare Dichte UI-I6 | nach Spielerfahrung (F4) | A |
| H-A12 | Optionale Musik und Umgebungsgeräusche | zurückgestellt | lokale abschaltbare Audiowiedergabe | eigene Nutzerentscheidung; Sprachausgabe (TTS) ist verworfen | A |
| H-A13 | Inventarsuche und Filter | offen | Suche/Filter in langen Kampagnen auf Basis von E7 | – | A |
| H-A14 | Todesmeldung CHARACTER DEAD | teilweise | eigene Karte mit Swipe-Hinweis nicht belegt (ungeprüft im Spiel) | kein Knopf ohne echte Funktion | A |
| H-A15 | E11 grafische Charaktererstellung | zurückgestellt | Auswahlkarten senden die gewöhnliche Erstellungsnachricht | optional, unbeauftragt | A |
| H-A16 | Restbefunde .275/.276 (C2–C14, N1–N22, GPT-03/04, T6, Umgebungen) | offen | R3/R4-Befunde, Zwischenfortschritt in Zugkarte, Mengenwahl bei Stapeln, Touch/Screenreader/Zoom | Auswertung User21; Forschung A nur zielgerichtet | A |
| H-A18 | „So übernehmen / Bearbeiten / Nicht übernehmen“ statt Reparaturrequests | offen | Auswahlkarte nur bei echtem Konflikt; seit .200 nicht weiterverfolgt, Reparaturlast durch Claim+State .252 gesenkt | nur bei wieder belegter Reparaturlast | A |
| H-A19 | Zielknöpfe bei mehrdeutigem Ziel | offen | Rückfrage direkt mit Zielknöpfen beantworten, auch vor Kampfbeginn | kein automatischer Angriff auf den „nächsten“ Gegner | A |
| H-A20 | Weitere typisierte Aktionen (Suche, Verkauf, Registrierung, Engine-Angebote, Untersuchen, Mengenwähler) | offen | Katalogvorschläge ohne Umsetzung; „Untersuchen“ erst bei Bedarf | keine Typisierung sozialer Handlungen, keine Spielerwürfe per Knopf | A |
| H-A21 | Forschungsideen des Gegenreviews .275 §9 (Laufweg als ein Wert, Aktionsverzeichnis, Obhut, Projektion) | offen | Architekturvereinfachungen ohne Auftrag | – | A |
| H-A23 | Rast, Warten und Schnellreise als Systemweg | teilweise | kein #wait-Befehl, keine modellfreie Schnellreise, Rast am Reisehalt ungeklärt | kein Teleport; Rast behält PULSE- und Zeitregeln | A |
| H-A24 | E-HUD: Gefahrenzeile, Rangaufstiegshinweis, Begleiterrang | teilweise | Rangaufstiegshinweis (halbe XP) und Begleiterrang nicht belegt | – | A/E |

**B · Welt und PULSE**

| ID | Eintrag | Status | Offener Rest | Wiederaufnahme · Leitplanke | F |
|---|---|---|---|---|---|
| H-B02 | PULSE Paket D: Auswertung und Feinjustierung | teilweise | weitere Auswertung; F1 Option b; offene §10-Fragen (Reset nach Kampf, Stadt nachts, Abklingzeit) | natürliche Daten User21; Forschung B · Kanon §8 beschreibt noch die Paket-A-Formel (Drift, siehe Bericht §6) | B |
| H-B03 | Begrenzte NPC-/Fraktionsuhren | zurückgestellt | wenige Uhren je Region mit kleinen engine-eigenen Folgen | nach belastbarer E2/E3-/PULSE-Evidenz · Uhr bildet Absicht ab, kein Drehbuch; nie XP/Geld/Kampf | B |
| H-B04 | Gerüchte und Wissensverbreitung | teilweise | Weitergabe zwischen NPCs über Ort/Beruf/Beziehung mit Verzögerung | bei nachgewiesenem Bedarf · keine Engine-Verfälschungen, kein globaler Ruf, Geheimnisse nie | B/C |
| H-B05 | Story Sifting (natürliche Anschlussgeschichten als Erzählhinweis) | offen | höchstens ein Hinweis je Zug aus gebuchten Events | nie gebucht, keine Quest, keine neue Wahrheit | B |
| H-B06 | Plausible kleine Tagesroutinen | zurückgestellt | wenige typische Orte/Zeiten für Stammpersonal | nur bei belegtem Kontinuitätsbedarf · keine NPC-Tagesablauf-Simulation (V3 .251) | B/C |
| H-B07 | Fremde Abenteurergruppen und wiederkehrende Abenteurer | teilweise | wiederkehrende Abenteurer außerhalb von Dungeons | – | B/G |
| H-B08 | Szenenpassende PULSE-Ereignisse und bekannte Personen | offen | zwei offene Nutzerentscheidungen (bekannte Personen bevorzugen, Gesprächsschutz weich/hart); A1–A3 als Plan | natürliche Beobachtung; Forschung B | B |
| H-B09 | Stadt-Grundgerüst / Stadtgenerator | offen | größenabhängige Viertel als späteres Paket | keine feste Viertelzahl | B |

**C · NPC und Party**

| ID | Eintrag | Status | Offener Rest | Wiederaufnahme · Leitplanke | F |
|---|---|---|---|---|---|
| H-C02 | Vertieftes NPC-Gedächtnis: Absprachen und Persönlichkeitsanker (E2-B/E3) | teilweise | B1-Kompaktkopf und D12 nur als Plan; Ankeränderung natürlich kaum belegt; Beziehungswandel siehe H-C03 | – | C |
| H-C03 | Salienz, Beziehungsentwicklung und zweistufiges NPC-Gedächtnis (E4, Pin) | zurückgestellt | automatische Wichtigkeit, begründeter Beziehungswandel, optional #npc pin; sechs Designentscheidungen offen | natürliche E2/E3-Evidenz (seit .183 teilweise vorhanden); Forschung C · keine Beziehungspunkte, keine zweite Dossierbank | C |
| H-C04 | NPC-Eigeninitiative und Agenden (E5) | zurückgestellt | begrenzte Absichten mit kleinen Folgen während Abwesenheit | nach E4 und PULSE-Evidenz · keine Tick-Agenten je NPC | C |
| H-C05 | Bogen-Gedächtnis (Zusammenfassung an Szenenbrüchen) | zurückgestellt | Event mit Quell-IDs, verfällt mit Quelle | nach Messung der Abruflücken | C |
| H-C06 | Natürlicher NPC-Langzeittest und Spielgefühlmessung | teilweise | objektive Metriken (unsichtbare Wände je 100 Eingaben, 5-Gramme) nicht als Werkzeug | User21-Auswertung, Forschung F · LLM-Bewerter kein Abnahmekriterium | C/F |
| H-C07 | NPC-Gedächtnis-Einsicht und enge Korrektur über #npc | offen | Herkunft sichtbar, Korrektur der letzten unabhängigen Absprache | nur Spielerwissen (F9); keine frei editierbaren JSON-Pfade; Geheimnisse getrennt | C |
| H-C08 | Party, dauerhafte Begleiter und Begleiterentwicklung | teilweise | Party-Obergrenze, Wachstum der Begleiter, E-Söldner, Mehrfacheinladung in einem Zug | natürliches Spiel; Forschung C | C |
| H-C09 | Offene Kontinuitätsbefunde (U19-P1–P3, indirekte Wiedererkennung) | zurückgestellt | NPC-Ressourcen im Gespräch, Identitätsbeschreibung, Awareness, met_evidence | weitere natürliche Evidenz · keine Wortlisten, keine Munitionsmechanik | C |

**D · Abenteuer, Quests, Dungeons, Erkundung**

| ID | Eintrag | Status | Offener Rest | Wiederaufnahme · Leitplanke | F |
|---|---|---|---|---|---|
| H-D02 | Höhere Gildenquests mit zusätzlichen prüfbaren Zielen und Meilensteinen | teilweise | Pflicht-/optionale/alternative Teilziele für E/D über Zielbausteine; RECOVER/DEFEND | E-Erfahrung; Forschung D · keine starre Plotkette, keine Privatquest-Formalisierung | D/E |
| H-D03 | Neue Abenteuerfamilien (Aufklärung, Schutz, Rettung, Beschaffung/Bergung, organische Abenteuer) | offen | Questfamilien als Gerüst; nur Jagd/Clearance aktiv | Fachentscheidung nach Forschung D | D |
| H-D04 | Wiederaufnahme ruhender Lieferung/Eskorte | zurückgestellt | neue Angebote nach Agency-/Übergabe-Gegenfällen | Fachentscheidung (offene Nutzerentscheidung .261) · Mechanik nicht als Legacy entfernen | D |
| H-D05 | Überlappende Jagden und spezifische Ziele (Rudelalpha) | zurückgestellt | jeder Kill höchstens einem Vertrag; spezifisches vor allgemeinem Ziel | Nutzerwunsch vom 30.10. vorhanden; Kill-Kreditmodell fehlt · keine Doppelzahlung | D |
| H-D06 | Alternative Lösungswege, Folgeaufträge, regionale Identität, Qualitätsfilter | teilweise | kausale Folgeaufträge, regionale Identität | – | D |
| H-D07 | Gildenboard beim Eintreffen; Gerüchte als Inspiration lokaler Aufträge | offen | Board früher erzeugen | Boardlesen erzeugt keine Monster/Ortswechsel | D |
| H-D08 | Dungeonvielfalt (Ebenen, Ressourcen, Resetvarianten, seltene Ereignisse, Hort) | teilweise | Varianten, Hort-Abschnitt, natürliche Ebenen-/Bossbelege | Forschung D/G · keine Seitenkammern (D1a), kein Drei-Kampf-Skript | D/G |
| H-D10 | Erkundungs- und Fundbeute außerhalb von Kämpfen | teilweise | L2 Fundvariation, seltene ortsgebundene Funde, Elite-/Minibossmaterial | Forschung G · keine Gratisbeute, kein freier Lootkatalog | D/G |

**K · Kampf und Monster (Forschung E/G)**

| ID | Eintrag | Status | Offener Rest | Wiederaufnahme · Leitplanke | F |
|---|---|---|---|---|---|
| H-K02 | Monsterkörper, Bewaffnung und anatomische Beute | teilweise | A2-4 (zurückgestellt), Fernkampfreichweite bewaffneter Kreaturen, Standard-Loadouts als Option | kein globaler Art→Anker-Lock | E/G |
| H-K04 | Sapienz, Populationen, Lage und Monsterkulturen | teilweise | Sapienz mit Beleg, Lageanlässe, sapiente Anführer, Artkarte M-E | Forschung E/G · keine Moralzahl, keine Ökosimulation | E/G |
| H-K05 | Ausführbare Signaturfähigkeiten, Resistenzen, Bossphasen, angekündigte Angriffe | offen | zuerst ein Signaturtyp mit Gegenmöglichkeit | historisches Gate „nach Main/Minor und F→E“ ist seit .208/.263 erfüllt · nur mit Enginewirkung | E/G |
| H-K06 | Flucht und Verfolgung (natürliche Abnahme C0, Optionen C1–C3) | teilweise | natürliche End-to-End-Abnahme; Fluchtwerte/Gruppenmalus | nur bei reproduzierter Lücke · kein neues Chase-Minispiel | E |
| H-K07 | Kapitulation, Verhandlung und Zusatzwurf | teilweise | Zusatz-/Verhandlungswurf | nur bei spielerischem Mehrwert (keine Freigabe) | E |
| H-K08 | Angriff mit Annäherung, Teilbewegung, Konter, Reihenfolge Bewegung→Zauber | offen | Varianten A/B ohne Umsetzungsnachweis; Konter/Lauer in keinem Build | HUD-/Freitextblockaden im Spiel · keine stille Teilbuchung der Bewegung | E |
| H-K09 | Erweiterte AoE-Geometrie (Mehrband, Sektoren, Cluster) | zurückgestellt | einzelne Mehrband-Skills | konkreter Spielbedarf · Band-AoE nicht neu bauen | E/G |
| H-K10 | Summons | offen | Hypothese: ein Wesen, Befehl kostet Minor | historisches Gate Main/Minor seit .208 erfüllt · keine Gratisaktionen | E/G |
| H-K11 | Skills als Weltoperationen (Licht, Barriere, Umwelt) | teilweise | Effekt-Tags (Licht, Barriere, Aufdecken) auf vorhandene Delta-Typen über Hindernisse hinaus | kein freier Modellcode | E/G |
| H-K12 | Stealth S2 (heimliche Suche/TAKE) und weitere leise Handlungen | offen | S2 wartet auf persönlichen Spieltest | keine Diebstahl-/Geräuschsimulation | E |
| H-K13 | Kampfbalance-Prüfpunkte (Sidestep/Solo, T31 Cleave+Guard, Gruppen) | offen | Prüfplan ohne Zahländerung | natürliche Daten; Forschung E | E |
| H-K14 | Offene Nutzerentscheidungen der Monsterdesign-Analyse | offen | acht Entscheidungen plus zehn Fragen unbeantwortet | – | E/G |
| H-K15 | Veraltete Combat-Promptregel nach Gruppencombat (K02) | ungeklärt | sollte gegen 10B-Umsetzungen geprüft werden; Prompts seither mehrfach neu gefasst, kein Befund dokumentiert | – | E |
| H-K16 | Erstschlag, Gegnerinitiative und Gegnerverhalten | teilweise | Gegner, die bereits angreifen, eröffnen; einfache Monstertaktik (nicht jeder rennt zum Spieler) | Beobachtung User21; Forschung E · keine Gegner-KI-Simulation | E |
| H-K17 | Bewegliche schwache Gegner gegen Fernkampf-Dominanz | offen | einzelne schwache Arten mit zwei Bändern Bewegung oder Mobilitätsfähigkeit | Balance-Forschung E · kein pauschaler Nerf aus Einzelfall | E |

**E · Progression, Wirtschaft, Handel**

| ID | Eintrag | Status | Offener Rest | Wiederaufnahme · Leitplanke | F |
|---|---|---|---|---|---|
| H-E02 | Skill-Synergien | ungeklärt | nie spezifiziert; kein Code, kein Fachplan | – | E |
| H-E04 | F→E-Balance, Ausrüstungskalibrierung und Wirtschaft | teilweise | Kaufkraft beobachten, Materialwert-Drift vor D, F-fine-Schild | E-Erfahrung User21; Forschung E | E |
| H-E05 | D–S-Ränge, B+-Kapazität und Klassenrichtung | zurückgestellt | qualitative Rangschritte, E-Einstieg je Startstadt | E-Spielerfahrung | E |
| H-E06 | NPC-Statangleichung und Rare+-Wachstum | teilweise | Rare+-Statwachstum: .195 „keine neue Regel“, späterer Wunsch ungeklärt | – | E |
| H-E07 | Tatenbuch und Bossstärke | teilweise | Bossstärke und Tatenbuchstufen für Siege über stärkere Gegner (Spielerwunsch 06.11.) | – | E |
| H-E08 | Engine-Shops / Standardsortiment | zurückgestellt | Alternativentwurf mit sechs offenen Designentscheidungen; Lootankauf, endliche Lager | ausdrücklich zurückgestellt (Review .207, Kanon §2); belegte Handelsreibung · kein Fallback für ungültige Extraktion, keine zwei Preisquellen | E |
| H-E09 | Bekannte Angebote direkt nutzen, kleine Zahlungen | teilweise | Kleinzahlung ohne Kartenbestätigung, #buy | – | E |
| H-E10 | Preis-/Planner-Paket P1a–P1g und Preisellipse P9 | ungeklärt | Status P1a–e/P1g und P9 nach .183 nicht dokumentiert | – | E/F |
| H-E11 | Batch28-Identitätsrest (Reparaturrückgabe erzeugt neues Objekt) | ungeklärt | keine spätere Reproduktion dokumentiert | – | E |
| H-E12 | Handwerk/Crafting | zurückgestellt | nur als spätere Erweiterung erwähnt, kein Fachplan | eigene Planung; Forschung G (seltene Materialien) | E/G |

**F · Technik, Performance, Architektur**

| ID | Eintrag | Status | Offener Rest | Wiederaufnahme · Leitplanke | F |
|---|---|---|---|---|---|
| H-F02 | Gegner-Lebenszyklus, stabile Handles, kompakte Zählung | zurückgestellt | Messung von Entity-/Fold-/Promptwachstum | nur bei gemessenem Wachstum (Forschung F) · Slot-/Bossnachweise nie vor dauerhaftem Ergebnis löschen | F |
| H-F03 | Messung und Optimierung von Aufrufen, Latenz und Kosten | teilweise | Zeit je Handlung gegen die Wartezeitziele des Nutzers (20/30/40/<60 s, unverbindlich), X-Länge/Reasoning, kleines Planner-/X-Modell | Forschung F | F |
| H-F04 | Engine-only-Ansichten und Planner-/Extractor-Skip | teilweise | reines Board-Lesen als Engine-Panel (Paket A), X-Skip als Versuch | Forschung F | F |
| H-F05 | Prompt-/Kontextpflege und Kontextverdichtung | zurückgestellt | T7, szenenabhängige Module, Raumfakten-Abruf | belegter Nutzen; Forschung F · keine Kürzung als Selbstzweck | F |
| H-F06 | Weniger Modellaufrufe durch Zusammenlegung (2 vs. 3 Aufrufe, Combat-Extractor-lite, kompaktes X) | zurückgestellt | nur als isoliertes Experiment mit identischen Weltresultaten | gemessener Nutzen · keine Heuristik aus Narratortext | F |
| H-F07 | foldChat-Messung und kurzlebige Memoisierung | zurückgestellt | Messung vor Cache | nur bei gemessenem Engpass | F |
| H-F08 | Historische Architektur aufräumen (Ruleset 1, V3/V4-A, roadLine, Privatquest-Reste) | offen | 181 Ruleset-Weichen (41 Altpfade), Altklassen-Content, 78/356 Testdateien berühren Altpfade | Nutzungsinventar; durch Spielstandsentscheidung 30.11. neu bewertbar · gemeinsam genutzte Pfade (Delivery/Escort) nicht entfernen; Mechaniktests erhalten | F |
| H-F09 | Explorative Architekturvergleiche (Gen4, Resolver, Craft) | teilweise | weitere Vergleiche nur als isolierte Messung | ausdrücklicher Auftrag | F |
| H-F10 | G1 Planner-Einordnung | zurückgestellt | fehlender GO, Halt vor Tür; Wiederöffnungskriterium für Variante C | Kostenfreigabe (~160 Planner-Aufrufe) | F |
| H-F11 | R3a echte Narrationsprobe | zurückgestellt | echte Modellprobe der Haltzeilen | gesonderte Providerfreigabe | F |
| H-F12 | Agency-Guard und Guard-Bilanz messen, vereinfachen | offen | Guard einfrieren, messen, Regeln entfernen oder halten; Angriffsautorität als positive Quelle | Messung; Forschung F | F |
| H-F14 | Restpunkte ohne Verbraucher (Knochenverbrauch aus Prosa, Naturgefahren/Stürze) | zurückgestellt | automatische Objektlöschung aus Prosa; faire Sturz-/Todesregeln | belegter Spielbedarf | F |

**Q · Qualitätssicherung**

| ID | Eintrag | Status | Offener Rest | Wiederaufnahme · Leitplanke | F |
|---|---|---|---|---|---|
| H-Q02 | Kreative Freiheit testen, abgelehnte Deltas, Latenz und Promptwachstum je Release | teilweise | feste Release-Latenzprüfung, Kennzahl unsichtbare Wände | Forschung F | F |

### 4.2 Umgesetzte Einträge

- **Bedienung und UI:** H-A01 Systemkarten, Zugkarte und hervorgehobene Ereignisse (Boardkarten/Etage .157, Zugkarte D5 .272, Korrekturen .276) · H-A02 Kampf-HUD: Gruppenkampf, Defense/Utility, Kosten vor Aktion, HP-Wahrheit, typisierte Kampfaktion (9A-HUD, Action-HUD .201–.209, .263-Skillanzeige) · H-A03 Optionale Aktionsvorschläge statt Quick Replies (eigener Aktionsbereich) (Aktionsbereich mit Reitern E0–E10; ST-Quick-Replies bewusst nicht verwendet) · H-A06 Schematische Dungeonkarte (F8 .274; Reste N13/C13 siehe H-A16) · H-A17 Automatische Anzeige des Weltabgleichs mit Vortippen (.203 Weltabschlussstatus) · H-A22 Agency-Regel in der tatsächlich verwendeten Character Description (Narratorvertrag v4 als Description (.265 ff.))
- **Welt und PULSE:** H-B01 PULSE als ein Ereignisfenster je Zug inkl. ROAD AHEAD, Rast- und Dungeonunterbrechung (Pakete A/C/B .162–.168; seit .269 additive Chance mit Kappe)
- **NPC und Party:** H-C01 NPC-Identität, Wiederbegegnung und Dienstleistungsrollen (E0/E1 .158, E2-A .169–.171, met am Zielort .192, Schalterzeuge .252)
- **Abenteuer, Quests, Dungeons, Erkundung:** H-D01 Gildenboard-Grundsystem (Erfüllbarkeit, Engine-Fortschritt, READY/Abgabe, keine Trophäen, Tagesboard, q.dungeon) (Patch 8.x, .157, .208) · H-D09 Dungeon-Grundstruktur (System-Dungeon, Gate-Info, Ebenenstand, Rangwarnung, sichere Rückwege) (Patch 8, .157, .190) · H-D11 Reiseabsicht, Bewegungsarten, sinnvolle Suche, persistente Orte (Ortsbuch .190, Ortsidentität .264, Szene/Wahrnehmung .221, Reisefortsetzung)
- **Kampf und Monster (Forschung E/G):** H-K01 Haupt- und Nebenaktion je Zug (.208 Engine, .209 kompakte Auswahl) · H-K03 Bossloot V1 (.193/.194)
- **Progression, Wirtschaft, Handel:** H-E01 Organische Klassen-, Skill- und Passiveentwicklung (Patch 9A–9D, .263 Rank-Evolution) · H-E03 Lootqualität, automatische Beute, Sammelverkauf, plausible Werte (Autoloot, Qualitätsstufen, Gebotsverkauf mehrerer Teile)
- **Technik, Performance, Architektur:** H-F01 Architektur- und Gerüstgrundsätze (bindender Zustand, Fakten vs. Behauptungen, Spielerwissen, Fehlerbehandlung) (V4-C, Fail-soft .105–.110, Claim+State .252) · H-F13 Narratorfreiheit und tolerantere Weltfolgen statt Sonderfall-Validatoren (Claim+State .252, Spielerhoheit/Reisefluss .265)
- **Qualitätssicherung:** H-Q01 Qualitätspraxis (Golden-Tests aus Logs, Regressionen, Replay, A/B, Livetests) (Replaykorpora, isolierte ST-Smokes, natürliche Serien)

### 4.3 Verlustrisiko: nur noch in Archiv oder Einzelbericht auffindbar

45 der 80 Einträge aus §4.1 haben keinen eigenen Eintrag in 04, 07 oder Kanon. Davon sind 16 wenigstens thematisch durch eine Forschungszeile A–G gedeckt (z. B. E5 durch C „Eigeninitiative“, Lieferung/Eskorte durch D). **29 sind nur noch in Archivständen, Fachplänen, Abnahmeberichten oder Spielerrückmeldungen auffindbar:**

| ID | Eintrag | Status | Wo zuletzt geführt |
|---|---|---|---|
| H-A05 | Fokuszeile / angeheftetes Ziel | teilweise | 141-Punkte-Index, 20 Kandidaten K01–K20, Reviews §2–§6 |
| H-A14 | Todesmeldung CHARACTER DEAD | teilweise | 141-Punkte-Index, 20 Kandidaten K01–K20, Reviews §2–§6 |
| H-A18 | „So übernehmen / Bearbeiten / Nicht übernehmen“ statt Reparaturrequests | offen | Spielfluss-Zielbild .200 |
| H-A19 | Zielknöpfe bei mehrdeutigem Ziel | offen | E-Balance-Vertiefung .262 |
| H-A20 | Weitere typisierte Aktionen (Suche, Verkauf, Registrierung, Engine-Angebote, Untersuchen, Mengenwähler) | offen | Fachplan Handels-HUD .207 · UI-Aktionskatalog |
| H-A21 | Forschungsideen des Gegenreviews .275 §9 (Laufweg als ein Wert, Aktionsverzeichnis, Obhut, Projektion) | offen | Gegenreview .275 |
| H-A23 | Rast, Warten und Schnellreise als Systemweg | teilweise | 141-Punkte-Index, 20 Kandidaten K01–K20, Reviews §2–§6 · 33 Roadmap-Kandidaten W/Q/K/T mit Sol-Gegenreview · Ortssteuerung .245 · +2 |
| H-A24 | E-HUD: Gefahrenzeile, Rangaufstiegshinweis, Begleiterrang | teilweise | E-Balance-Vertiefung .262 |
| H-B07 | Fremde Abenteurergruppen und wiederkehrende Abenteurer | teilweise | 141-Punkte-Index, 20 Kandidaten K01–K20, Reviews §2–§6 |
| H-B09 | Stadt-Grundgerüst / Stadtgenerator | offen | Diskussion Ort/Reise 29.11. · User16 Orts-/Szenenarchitektur |
| H-C07 | NPC-Gedächtnis-Einsicht und enge Korrektur über #npc | offen | Analyse .200 Vereinfachung · Spielfluss-Zielbild .200 |
| H-C09 | Offene Kontinuitätsbefunde (U19-P1–P3, indirekte Wiedererkennung) | zurückgestellt | GPT .268/User19 · Ortssteuerung .245 |
| H-K02 | Monsterkörper, Bewaffnung und anatomische Beute | teilweise | 33 Roadmap-Kandidaten W/Q/K/T mit Sol-Gegenreview · Fachplan Monster A1/A2 · Ideenkatalog 30.10. mit §7/7a–7e · +2 |
| H-K06 | Flucht und Verfolgung (natürliche Abnahme C0, Optionen C1–C3) | teilweise | 33 Roadmap-Kandidaten W/Q/K/T mit Sol-Gegenreview · Kampfwerte Gruppen/Flucht |
| H-K08 | Angriff mit Annäherung, Teilbewegung, Konter, Reihenfolge Bewegung→Zauber | offen | Fachplan Angriff mit Annäherung .192 · Fachplan Tagesboard/Kampfaktionen .208 · Roadmap 21.11. · +1 |
| H-K14 | Offene Nutzerentscheidungen der Monsterdesign-Analyse | offen | Ideenkatalog 30.10. mit §7/7a–7e · Monsterdesign-Analyse |
| H-K15 | Veraltete Combat-Promptregel nach Gruppencombat (K02) | ungeklärt | 141-Punkte-Index, 20 Kandidaten K01–K20, Reviews §2–§6 |
| H-K16 | Erstschlag, Gegnerinitiative und Gegnerverhalten | teilweise | Spielerfeedback 05.11. · Spielerfeedback 06.11. · Spielerfeedback User18 Teil 4 |
| H-K17 | Bewegliche schwache Gegner gegen Fernkampf-Dominanz | offen | Spielerfeedback User05 Phase C |
| H-E02 | Skill-Synergien | ungeklärt | 141-Punkte-Index, 20 Kandidaten K01–K20, Reviews §2–§6 |
| H-E06 | NPC-Statangleichung und Rare+-Wachstum | teilweise | Roadmap 21.11. |
| H-E07 | Tatenbuch und Bossstärke | teilweise | Roadmap 21.11. · Spielerfeedback 06.11. |
| H-E10 | Preis-/Planner-Paket P1a–P1g und Preisellipse P9 | ungeklärt | Architektur-Gegenreview 10B · Roadmap 21.11. · Validierungsarchitektur .251 |
| H-E11 | Batch28-Identitätsrest (Reparaturrückgabe erzeugt neues Objekt) | ungeklärt | 33 Roadmap-Kandidaten W/Q/K/T mit Sol-Gegenreview |
| H-F07 | foldChat-Messung und kurzlebige Memoisierung | zurückgestellt | 141-Punkte-Index, 20 Kandidaten K01–K20, Reviews §2–§6 |
| H-F08 | Historische Architektur aufräumen (Ruleset 1, V3/V4-A, roadLine, Privatquest-Reste) | offen | 33 Roadmap-Kandidaten W/Q/K/T mit Sol-Gegenreview · Architektur .126 konsolidiert · Architekturaudit 10B |
| H-F09 | Explorative Architekturvergleiche (Gen4, Resolver, Craft) | teilweise | 33 Roadmap-Kandidaten W/Q/K/T mit Sol-Gegenreview |
| H-F12 | Agency-Guard und Guard-Bilanz messen, vereinfachen | offen | Architektur-Gegenreview 10B · Architekturaudit 10B · Validierungsarchitektur .251 |
| H-F14 | Restpunkte ohne Verbraucher (Knochenverbrauch aus Prosa, Naturgefahren/Stürze) | zurückgestellt | Fachplan Tagesboard/Kampfaktionen .208 · Review Fix .161 |

Besonders anfällig sind Punkte, die in einem Bericht als „später“ oder „Beobachtung“ stehen und danach keine Folgezeile bekamen, etwa die Nutzerentscheidungen der Monsteranalyse (acht seit 28.10. unbeantwortet) und die U19-Befunde.

## 5. Entscheidungsgedächtnis

Verworfene, ersetzte und ausgeschlossene Ansätze dürfen nicht still zurückkehren. Wiederöffnen nur mit neuer Nutzerentscheidung, wo nicht anders angegeben.

| ID | Art | Ansatz | Grund | Seit · Wiederöffnen |
|---|---|---|---|---|
| V-01 | ersetzt | #71 Umstellung der Startklassen | Als isolierte Katalogidee am 21.10. „ignorieren“; am 22.10. durch Patch-9-Nutzerentscheidung ersetzt: neue Kampagnen haben Warrior/Mage/Rogue (9A, .33–.35). Die 33er-Roadmap nennt #71 trotzdem „ausdrücklich verworfen“. | 22.10.2026 / .33 |
| V-02 | verworfen | Harte Traglast / Packverwaltung | bürokratisch; Kanon §4/§10 | neue Nutzerentscheidung |
| V-03 | verworfen | Waffenhaltbarkeit / Reparaturpflicht | nicht empfohlen; Schmiedeszene bleibt freiwilliges Rollenspiel | neue Nutzerentscheidung |
| V-04 | verworfen | Hunger und Durst | Bedürfnisbürokratie | neue Nutzerentscheidung |
| V-05 | verworfen | Geskriptete Kampagne, Pflicht-Hauptquest, starres Dungeon-Drehbuch | Spielerhoheit; stabile lokale Konflikte erlaubt | neue Nutzerentscheidung |
| V-06 | verworfen | Starrer Narrator-Längen-Cap (150 Wörter) | Richtwert statt Cap; Bosskampf darf länger sein | neue Nutzerentscheidung |
| V-07 | verworfen | Persistentes turn.mode-Feld / Router-Framework | abgeleitetes Ausführungsprofil statt neuem Zustandsfeld | neue Nutzerentscheidung |
| V-08 | verworfen | Persistenter Fold-Cache | Replay-Risiko; höchstens kurzlebig nach Messung | neue Nutzerentscheidung |
| V-09 | verworfen | Combat-Extractor-lite per Dialog-/Großbuchstabenheuristik | Eignung nur aus autorisierten Aktionen vor der Narration | neue Nutzerentscheidung |
| V-10 | verworfen | Gegner-Intent bei jedem Zug als Großumbau | nur besonders starke Angriffe ankündigen | neue Nutzerentscheidung |
| V-11 | verworfen | Globale Temperamentmaschine / Fluchtloops | keine globale Zwangsregel | neue Nutzerentscheidung |
| V-12 | verworfen | Vektordatenbank als Pflicht, parallele ST-Memory, dauerlaufende LLM-Agenten | Swipe-Festigkeit, Kosten, zweite Wahrheit | neue Nutzerentscheidung |
| V-13 | ausgeschlossen | Katalog unerwünschter Auswüchse (Kanon §10, 33er §4) | Pflicht-Continues, Beweistrophäen, Traglast, versteckte Levelanpassung, Farm-Nerfs ohne Beschluss, NPC-Vollsimulation, zweite Zustandsbank, Autopilot, feste Skillbäume, formale Privatquests | neue Nutzerentscheidung |
| V-14 | verworfen | Beziehungs-/Sympathiepunkte, automatische attitude aus Flirt | Kanon E3: kein Beziehungs- oder Temperamentspunktesystem; F9 c | neue Nutzerentscheidung |
| V-15 | archiviert | Dynamische GM-Alpha und Transaktionskoordinator B/C1 | natürlicher Test: Funktionsverlust; Prüfstrenge verfehlte Ziel | 17.11.2026 · keine Wiederaufnahme ohne neuen Auftrag |
| V-16 | verworfen | User15-D2 (sichtbarer Kostenbonus auf P2) | Nutzerentscheidung; Faktor bleibt | neue Nutzerentscheidung |
| V-17 | ausgeschlossen | Dungeon-Seitenkammern und Schleifen (D1a) | lineare Abschnittsfolge verbindlich seit .190 | neue Nutzerentscheidung |
| V-18 | ausgeschlossen | Bedingtes Mitgehen (D2 .190) | „Ich folge ihr“ ist GO | neue Nutzerentscheidung |
| V-19 | verworfen | Einheitlicher Ankunftsbeleg A4 (D4) | nicht umgesetzt; nur im natürlichen Lauf prüfbar | neue Nutzerentscheidung |
| V-20 | verworfen | PULSE nach Zeitexposition/Hybrid und separater Reisewurf | Nutzerentscheidung 04.11.: nachrichtenbasiert, ein Gate | neue Nutzerentscheidung |
| V-21 | ersetzt | λ-Gefahrenmodell je Minute für Rast/Warten | durch PULSE Paket C (ein Fenster vor der Buchung) ersetzt | neue Nutzerentscheidung |
| V-22 | verworfen | Layout B (Seitenpanel ab 1240 px) | doppelte Information, nur breite Bildschirme (D1) | neue Nutzerentscheidung |
| V-23 | verworfen | Sprachausgabe (TTS) | Nutzerentscheidung 29.11. | neue Nutzerentscheidung |
| V-24 | verworfen | SillyTavern-Fremdfunktionen im Zug | Zusatzaufrufe, zweiter modellgeschriebener Zustand | neue Nutzerentscheidung |
| V-25 | verworfen | „Engine bucht zuerst“ / vorab gebuchte Ankunft | Nutzerentscheidung 29.11.: Architektur A bleibt; Planner-Fehlerquote zu hoch | Wiederöffnungskriterium Phase 1 §7.4 |
| V-26 | verworfen | Personenkarten mit Persönlichkeitsankern oder Haltung | wirkt wie Tracker; Kanon schließt Beziehungssystem aus (F9 b/c) | neue Nutzerentscheidung |
| V-27 | verworfen | Räumliche Dungeonkarte | behauptet Geometrie, die die Engine nicht kennt (F8 b) | neue Nutzerentscheidung |
| V-28 | verworfen | Monster: Bestiarium-Datenbank, LLM-Statblock je Art, Ökosimulation, Moralzahl | zweite Wahrheit; Reskin auf Ankern genügt | neue Nutzerentscheidung |
| V-29 | ausgeschlossen | Party-Ausschlüsse | Ziel natürliche Kooperation (D1–D12) | neue Nutzerentscheidung |
| V-30 | verworfen | Validierungs- und Architektur-Ausschlüsse (.251/.261) | verschiebt Fehlerklassen, verliert Autorität | neue Nutzerentscheidung |
| V-31 | verworfen | Balance ohne Datenbeleg (Bossbuff, Rüstungsnerf, Rüstungsgewicht) | Simulation zeigt keinen Nutzen | neue Nutzerentscheidung |
| V-32 | ersetzt | Nicht gewählte E-Rang-Varianten | durch E-Fachentscheidungen .263 ersetzt | neue Nutzerentscheidung |
| V-33 | verworfen | PULSE-Frequenzhebel ohne Beleg | kein belegter Vorteil; .269 änderte die Formel erst nach User19 | neue Nutzerentscheidung |
| V-34 | verworfen | Shopangebote über canon:true, Pflicht-Verhandlungsphase | Flag hat andere Bedeutung; keine dritte Verhandlungsmechanik | neue Nutzerentscheidung |
| V-35 | verworfen | Stille Teilbuchung der Bewegung bei Angriff mit Annäherung | würde Zug und Risiko ändern | neue Nutzerentscheidung |
| V-36 | verworfen | Satzparser und neue Sonderwortlisten für Bewegung | Spielerhoheit .265; Swipe statt Validator | neue Nutzerentscheidung |
| V-37 | ausgeschlossen | Stealth-Ressource, Geräuschtabelle, Observer-KI, Dauerstealth | keine Simulationsbürokratie | neue Nutzerentscheidung |
| V-38 | ersetzt | Separater Attributpunkte-Editor | Nutzer: HUD unnötig (User18); .267 entfernte den Editor; E8 (.274) baut wieder eine Verteilfläche im Charakterbereich, die genau ein #assign erzeugt. Ob das dem Wunsch entspricht, ist nicht ausdrücklich bestätigt. | .267 / .274 · im Spieltest User21 bestätigen oder entfernen |

**Verwechslungsgefahr bei gleichen Wörtern:** Das offene UI-I4 „Bestiarium“ (Ansicht entdeckter Monster) ist nicht die verworfene Bestiarium-Datenbank M-A (V-28). Das zurückgestellte UI-I7 „Musik“ ist nicht die verworfene Sprachausgabe (V-23). Die offene Idee „Engine-Shop“ (H-E08) ist kein verworfener Notfall-Fallback, aber auch kein Bestandteil des geltenden Handelsdesigns (Kanon §2).

## 6. Widersprüche, Drift und Kennungskollisionen

### 6.1 #71: „verworfen“ steht noch dort, wo zuerst gesucht wird

Der 141er-Index (`0ebf4496` §3) und die 33er-Roadmap (`834fcd33` §4: „historische Idee #71 zur Änderung der Startklassen ist ausdrücklich verworfen“) nennen #71 verworfen. Bereits am 22.10. ([`91d2f47f`](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/91d2f47f8a74e5cc3065445c81f78b5f272a4745/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md)) ersetzte die Patch-9-Nutzerentscheidung diese Ablehnung: neue Kampagnen haben genau Warrior, Mage und Rogue (9A, .33–.35; [Codebeleg C01](AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/codebelege_ausgabe.md)). Die 33er-Roadmap ist jünger als die Klärung und wiederholt den alten Satz. Wer heute dem Link „33 historische Roadmap-Kandidaten“ aus 04 folgt, liest eine falsche Entscheidung. **Status: ersetzt (V-01).**

### 6.2 Kanon §8 beschreibt eine PULSE-Formel, die das Produkt nicht mehr rechnet

Kanon §8 (Paket A, seit .162): „Nach jedem echten erfolglosen Wurf steigt die nächste Chance relativ und gedeckelt (`min(60 %, 1,75 × Basis, Basis × (1 + 0,15 × Fehlwürfe))`).“ Das Produkt .276 rechnet außerhalb von Dungeons seit .269 anders: `rules.pulse.additive` mit Grundwert 3, Umgebung (innen +0, Straße +2, Reise +7, Wildnis +12), Abend/Nacht +2/+5 nur auf Reise und in der Wildnis, +1 je Fehlwurf bis +10, Kappe 40 % (`PULSE_VERSION = 2`; Quelle im Content: „design decision of 29.11.2026“, [Abnahme .269](AVERETH_269_USER19_PULSE_KONTINUITAET_ABNAHME.md)). Der Kanon erwähnt .269 nirgends. Das ist **Dokumentationsdrift, kein Produktfehler**: Die Entscheidung ist getroffen, nur nicht in den Kanon übernommen. Gleichzeitig ist damit „PULSE Paket D“ teilweise erledigt (H-B02).

### 6.3 Verwaiste und veraltete Verweise

- Kanon §8 `[GEPLANT] PULSE Paket D` verweist auf „Roadmap W5/W6/W7“; die aktuelle Roadmap enthält keine W-Kennungen mehr.
- Mehrere Fachplanköpfe nennen den Stand ihrer Entstehung als Status: Main/Minor „weiterhin nicht implementiert“ (umgesetzt .208), Finanzpläne „noch keine Implementierung“ (umgesetzt .142/.143), Bossloot „noch keine Implementierung“ (umgesetzt .193/.194), Board-Paket A „zurückgestellt“ neben inzwischen vorhandenen Boardkarten. Das ist für historische Dokumente korrekt; problematisch ist nur, dass der Archivindex keinen Gegenstatus nennt.
- Der Engine-Board-Fachplan nennt sich „zurückgestellt“, obwohl Boardkarten (.157) und kurze Boardnarration (.160) Teile abdecken. Wie weit Paket A überholt ist, ist offen (H-F04).

### 6.4 Ein ausdrücklich abgelehnter Wunsch kehrte über einen späteren Plan zurück

Bei User18 schrieb der Nutzer zum Attributpunkte-HUD: „die brauche ich auch gar nicht da es schneller ist den befehl selber einzutippen. kann also raus“. .267 entfernte daraufhin den separaten Punkteeditor (AP8). Die UI-Etappe E8 (.274) baut wieder eine Verteilfläche im Charakterbereich, die genau ein `#assign` erzeugt. Die neue Form behebt die damaligen Kritikpunkte (eigene HUD-Zeile, unzuverlässige Aktualisierung) vermutlich, eine ausdrückliche Bestätigung des Nutzers ist aber nicht dokumentiert. Genau diesen Fall soll ein Entscheidungsgedächtnis sichtbar machen (V-38): im Spieltest User21 bestätigen oder wieder entfernen.

### 6.5 Kennungskollisionen

| Kennung | Bedeutungen (Quelle) |
|---|---|
| D1, D2 | User15-Entscheidungen (.219) · UI-Entscheidungen D1–D11 · Party D1–D12 · Ortsbuch D1–D6 (.190) · NPC-Entscheidungen D1–D13 |
| E4, E5 | NPC-Etappen (Roadmap: E4 Salienz+Beziehung, E5 Eigenleben; NPC-Analyse: E4 Salienz, E5 Beziehung, E6 Eigenleben) · UI-Etappen E0–E11 · E-Skill-Erwerb (.261) |
| G1 | Planner-Einordnung (.270) · Geheimhaltungsbefund G1–G4 (.275) · E-Variante G1 F+4 (.261) |
| R1–R4 | Schweregrade (.275) · User20-Befunde R1/R3 · R1–R9 (.262) · R1–R3 (.267/.268) · R1/R2 (.245) |
| K1 | Main/Minor (33er) · K01–K20 (141er) · K1–K13 (.275) · K7 (.261) |
| C1–C14 | Reviewbefunde (.275) · Zwischencommits C1–C8 (UI-Fachplan) · Chase-Optionen C0–C3 · Monster-Paket C1–C4 |
| M1 | UI-Meilensteine M1–M5 · mechanisch relevante Punkte M1–M10 (UI-Masterplan §5.7) |
| P1 | Preis-/Planner-Paket P1a–P1g · P1 Anwesenheitsregel (.251) · P1–P2 (.275) |
| A–H | Forschungsgebiete · ST-UI-Bereiche A–I · PULSE-Pakete A–D · Monster-Pakete A–C |

Innerhalb eines Berichts sind die Kennungen eindeutig; über Berichte hinweg nicht. Für einen neuen Chat, der „E4“ oder „G1“ sucht, ist das eine reale Fehlerquelle. Das Register löst dies durch quellengebundene Kennungen (`RUIEV.F3b`, `33.K1`, `K20.K01`).

## 7. Gate-Analyse: Was sich seit der Zurückstellung geändert hat

| Eintrag | Historisches Gate (Quelle) | Stand .276 | Folge |
|---|---|---|---|
| H-K05 Monster-Signaturen, Resistenz, Bossphasen | „erst nach Main/Minor und F→E-Scaling“ (Katalog 30.10. §7b, Monsteranalyse) | Main/Minor .208, E-Rang .263 | **Gate formal erfüllt**; entscheidungsreif für Forschung E/G (zuerst ein Signaturtyp) |
| H-K10 Summons | „Balance erst mit Main/Minor“ (Recherche §4.7), „nach K1“ (33er K6) | K1 umgesetzt; Party existiert | **Gate erfüllt**; Abgrenzung zu Begleitern nötig |
| H-C03 E4 Salienz/Beziehung | „erst nach realen E2/E3-Daten“ (Roadmap 21.11.) | E3 natürlich belegt seit .183, Kontinuität User19/.269 | **teilweise erfüllt**; sechs NPC-Designentscheidungen offen |
| H-B02 PULSE Paket D | „nach natürlichen Läufen“ (Kanon §8) | User19 → .269 additive Formel | **teilweise erledigt**; Kanon nicht nachgezogen (§6.2) |
| H-F08 Legacy-Bereinigung T3 | „nach Nutzungsinventar; keine Altformatmigration“ (33er T3) | Spielstandsentscheidung 30.11. hebt Kompatibilitätspflicht auf | **Hindernis kleiner**; 181 Ruleset-Weichen (41 Altpfade), 78 von 356 Testdateien berühren Altpfade ([C03](AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/codebelege_ausgabe.md)) |
| H-A23 Rast/Warten/Schnellreise | „nach W6/W7“ (33er Q3) | PULSE C umgesetzt, F2-Systemaktionen | **erfüllt**; Rest: `#wait`, modellfreier Rückweg |
| H-D05 Überlappende Jagden | „nur bei Spielerwunsch und Kill-Kreditregel“ (33er Q8) | Nutzerwunsch 30.10. dokumentiert | **halb erfüllt**; Kreditmodell fehlt |
| H-F02 Gegner-Lebenszyklus | „nur bei gemessenem Wachstum“ (33er T2) | nie gemessen | **nicht erfüllt**; Messung könnte Forschung F liefern |
| H-E05 D–S-Ränge | „nach E-Erfahrung“ | User21 läuft | **nicht erfüllt** |

Ein erreichtes Gate ist keine Freigabe. Es heißt nur: Der damalige Grund für das Warten besteht nicht mehr, die Idee kann wieder priorisiert werden.

## 8. Offene Probleme und Entwicklungsmöglichkeiten

1. **Status wird nicht fortgeschrieben.** Kürzungen bewahren Text, nicht Status. Ohne Statusklammer entstehen weiter Widersprüche wie §6.1.
2. **Kanon und Produkt driften bei Parametern.** §6.2 zeigt, dass eine beschlossene Wertänderung (.269) den Kanon nicht erreichte. Eine kleine Abgleichsfrage je Etappenabschluss („Hat dieser Build eine Kanonzahl geändert?“) würde genügen.
3. **Kennungen sind nicht global eindeutig** (§6.4). Neue Serien sollten ein Quellenpräfix tragen.
4. **Fachplanarchiv ohne Status.** Ein Leser kann nicht erkennen, ob ein Plan umgesetzt, teilweise umgesetzt oder offen ist; die Köpfe der Pläne nennen ihren Entstehungsstand.
5. **Die 141er-Originale fehlen.** Eine Wiederbeschaffung aus den ChatGPT-Projektchats wäre die einzige Möglichkeit, Einzelnummern zu prüfen. Nach dieser Inventur ist der Nutzen gering: Alle erhaltenen Stichworte sind zugeordnet.
6. **Vier ungeklärte Einträge** (Synergien, K02-Promptregel, Preis-/Planner-Paket P1a–e/g und P9, Batch28-Identitätsrest) lassen sich nur mit Aufwand klären oder sind vermutlich überholt. Sie sollten ausdrücklich geschlossen oder einer Forschung zugewiesen werden, statt weiter mitzulaufen.

## 9. Alternativen für die Katalogpflege

| Variante | Inhalt | Aufwand | Wirkung auf Drift | Lesbarkeit (Nutzer, GPT) | Risiko |
|---|---|---|---|---|---|
| A Status quo | Bericht H als Nachschlagewerk, 04 unverändert | keiner | keine; Schwund setzt sich fort | Stichworte ohne Status | Ideen verschwinden weiter bei Kürzungen |
| **B Bereichstabelle in 04** | 04-Abschnitt „Entscheidungsgedächtnis“ durch eine Tabelle je Forschungsgebiet mit H-IDs, Status-Kürzel und Gate ersetzen; Entscheidungen als Kurzliste | ein Dokumentationscommit | gut, solange 04 bei Etappenabschluss gepflegt wird | hoch: ein Blick zeigt Status | Handpflege kann vergessen werden |
| **C Register als Datenquelle** | B plus `inventar.json` und Prüfer als laufende Detailquelle; Prüfer bei Etappenabschluss | gering je Etappe | sehr gut: unvollständige Zuordnung fällt auf | GPT liest 04, Details per Link | Werkzeugpflege; JSON für Menschen sperrig |
| **D Statusspalte im Fachplanarchiv** | in `patch_plans_10b/README.md` je Plan „umgesetzt/teilweise/offen (H-ID)“ | ein Commit | beseitigt §6.3 | hoch | keine; Pläne bleiben unverändert |
| E GitHub Issues/Projects | Ideen als Issues | mittel | gut | für ChatGPT-Projekte schlecht lesbar | zweite Ablage außerhalb von Git-Dateien |
| F Statusbanner in historischen Plänen | jeden Plankopf ergänzen | hoch | gut | hoch | verletzt „Historische Pläne behalten Inhalt“ |

## 10. Empfehlungen und offene Nutzerentscheidungen

**Empfehlung:** B + D jetzt, C als leichte Begleitung. Die H-Kennungen werden die stabile Klammer; alte Kennungen bleiben als Aliase im Register. Kanon nur redaktionell und nur nach Entscheidung. Keine automatische Wiederaufnahme von Ideen, deren Gate erreicht ist.

| Nr. | Entscheidung | Empfehlung | Folge bei Zustimmung |
|---|---|---|---|
| U-H1 | Pflegemodell für 04 | B + D, C begleitend | ein Dokumentationscommit nach §11 |
| U-H2 | Kanon §8 an .269 angleichen und Verweis „Roadmap W5/W6/W7“ ersetzen | ja, rein redaktionell | Kanon nennt die additive Formel als geltende Fassung; keine neue Regel |
| U-H3 | #71 in 04 ausdrücklich als „ersetzt durch Patch 9 (Warrior/Mage/Rogue)“ vermerken | ja | Link zur 33er-Liste mit Warnhinweis |
| U-H4 | Kampfbewegung/Konter (H-K08) wieder als Idee führen oder schließen | wieder führen | Zeile in 04, Forschung E |
| U-H5 | Ungeklärte und verbraucherlose Einträge schließen (H-E02 Synergien, H-K15 K02, H-E11 Batch28, H-F14 Knochenverbrauch/Stürze, H-A18 „So übernehmen“) | schließen als „nicht weiter verfolgt“, Begründung im Register | weniger Ballast; Wiederaufnahme bei neuem Befund |
| U-H6 | Gate-erreichte Einträge einer Forschung zuweisen | H-K05/H-K10 → E/G, H-C03 → C, H-F08/H-F02 → F | Startmaterial für spätere Aufträge, keine Freigabe |
| U-H7 | Quellenpräfix für neue Kennungsserien (z. B. `UI-D1`, `NPC-E4`, `PL-G1`) | ja, nur für neue Serien | weniger Kollisionen; alte Texte bleiben |
| U-H8 | Wer pflegt das Register? | der Implementierer beim Etappenabschluss, GPT prüft im Gegenreview | Prüfer läuft vor dem Dokumentationscommit |
| U-H9 | Zusammenführung der parallelen H-Berichte (B, D und der dritte Auftrag) | ein Register; Kennungsschema nach Lesbarkeit wählen, alte Kennungen als Aliase; dieses `inventar.json` mit Prüfer als technische Grundlage | eine abgestimmte Statusliste, keine drei konkurrierenden Übersichten |
| U-H10 | Attributpunkte-Verteilfläche aus E8 behalten, obwohl der Nutzer bei User18 das Attributpunkte-HUD entfernt haben wollte (V-38)? | im Spieltest User21 bewusst bewerten | Bestätigung oder kleiner UI-Rückbau; Eintrag im Entscheidungsgedächtnis |

## 11. Implementierungs- und Abnahmeplan (Dokumentation)

Alle Schritte sind reine Dokumentationsarbeit auf `main`, je nach Entscheidung einzeln umsetzbar. Kein Produktcode, keine Tests am Spiel.

| Schritt | Inhalt | Voraussetzung |
|---|---|---|
| S0 | Parallele H-Berichte zu einem Register zusammenführen; verbleibende Statusabweichungen festlegen | U-H9 |
| S1 | 04: Abschnitt „Historische Ideen und Entscheidungsgedächtnis“ durch den [Textvorschlag](AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/VORSCHLAG_04_IDEENKATALOG.md) ersetzen; UI-I1–I8 und die sechs Ideenzeilen unverändert lassen, je um H-ID ergänzt | U-H1, U-H3, U-H4 |
| S2 | `patch_plans_10b/README.md`: Statusspalte mit H-ID je Plan | U-H1 (D) |
| S3 | Kanon §8: Paket-A-Formel als historisch kennzeichnen, .269-Formel als geltend, Verweis auf PULSE-Plan und H-B02 | U-H2 |
| S4 | Register fortschreiben: Entscheidungen aus U-H5/U-H6 eintragen, Prüfer laufen lassen, `ZUORDNUNG.md` neu erzeugen | U-H5, U-H6 |
| S5 | 01 Arbeitsweise, Abschnitt Dokumentation: „Bei Etappenabschluss H-Status in 04 und Register fortschreiben; Prüfer ausführen; geänderte Kanonzahlen nachziehen“ | U-H8 |

**Abnahmematrix:**

| Nr. | Kriterium | Prüfung |
|---|---|---|
| AK1 | Jede historische Kennung genau einmal zugeordnet | `pruefe_inventar.py` meldet OK |
| AK2 | Kein offener Eintrag geht verloren | Anzahl offen/teilweise/zurückgestellt/ungeklärt vor und nach dem Umbau gleich (heute 80) oder jede Differenz durch U-H5 begründet |
| AK3 | UI-I1–I8, A–H und die sechs Ideenzeilen bleiben mit ihren Kennungen erhalten | Diff von 04 |
| AK4 | Keine [VERBINDLICH]-Regel inhaltlich geändert | Diff von 02 nur in §8-Formulierung und Verweis (falls U-H2) |
| AK5 | Alle Links auflösbar | Prüfer mit `--bericht` auf 04, Bericht und Zuordnung |
| AK6 | Kein verworfener Ansatz als offen geführt | Abgleich der V-Liste mit der 04-Tabelle |
| AK7 | Findbarkeit | Ein neuer GPT-Chat findet zu fünf Stichproben („Konter“, „Summons“, „#71“, „PULSE-Formel“, „Bestiarium“) Status und Quelle mit höchstens zwei Links ab 04 |
| AK8 | Unabhängige Prüfung | GPT-Gegenreview des Dokumentationsdiffs |

## 12. Verhältnis zu den parallelen H-Berichten

Am 30.11. bearbeiteten drei unabhängige Aufträge das Thema H mit eigenen Dateinamen: dieser Bericht (Auftrag B), [Auftrag D](AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md) (abgeschlossen `b60b07cb`) und [`…_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN`](AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md) (bei Abschluss dieses Berichts Zwischenstand `d950439d`, deshalb nicht verglichen). Keine fremde Datei wurde verändert.

**Reihenfolge:** Die eigene Klassifikation war vollständig und als Zwischenstand gepusht (`5459eab8`), bevor ich Bericht D gelesen habe (Kurzfassung, §6–§8, Bilanz seines Belegs A). Danach habe ich jede Abweichung an den Quellen selbst nachgeprüft, nicht übernommen.

**Übereinstimmung ohne Abstimmung:** 141er nur als Blockindex erhalten; Kanon §8 hinter .269 zurück; veralteter Main/Minor-Status in Übersichten; Kennungskollisionen (E4, D1, K1/K01); reines Board-Lesen weiterhin erzählt; kein Summon- und kein Monster-Signaturcode; Batch28-Rest ungeklärt; Tagesroutinen nur erzählerisch; Empfehlung eines kanonischen Registers mit Aliasspalte, kurzer Sicht in 04 und Pflegeregel vor jeder Kürzung. Auch bei den Spielerwünschen decken sich die Funde (Erstschlag/Gegnerinitiative, bewegliche schwache Gegner, Mehrfacheinladung, Wartezeitziele).

**Statusvergleich der 33 Kandidaten:** Zunächst stimmten 25 von 33 überein, alle 8 Abweichungen lagen in Nachbarkategorien. Nach Nachprüfung habe ich fünf eigene Einstufungen korrigiert: Q1 auf „zurückgestellt“ (ausdrücklich zurückgestellt im Review .207), Q6 auf „teilweise“ (Proven-/E-Verträge seit .263), T5 auf „teilweise“ (Prototypen durchgeführt und archiviert), W2 und Q5 durch gröbere Zuordnung. Jetzt stimmen 30 von 33. Verbleibend: K2 (D: umgesetzt, hier: teilweise, H-K02); K8 (D: umgesetzt, hier: teilweise, H-E04); K7 (D: teilweise, hier: zurückgestellt, H-K09). Hier bleibt die vorsichtigere Einstufung, weil K8 eine *endgültige* Balance verlangt (die .263-Entscheidungen stehen ausdrücklich unter Beobachtung), K7 genau die Erweiterung über die vorhandene Band-AoE meint und bei K2 A2-4 und die Fernkampfreichweite bewaffneter Kreaturen zurückgestellt sind.

**Korrektur durch den Hinweis von D:** `ability_world` (Patch 6) setzt einen Skill auf ein Hindernis oder eine Gefahr am Ort mit Engine-Probe um. H-K11 steht deshalb auf „teilweise“ (eigener Codebeleg C21).

**Nur hier:** #71-Widerspruch in der 33er-Liste (§6.1), verwaister Kanonverweis W5/W6/W7 (§6.3), Wegfall der Kampfbewegungszeile zwischen 28.11. und 30.11. (§0), Rückkehr des Attributpunkte-Editors (§6.4), Gate-Analyse (§7) und das maschinengeprüfte Register mit Generator. **Nur bei D:** Board-Einstieg als Sandbox-Frage, Party-Onboarding, mehrere Absichten je Nachricht, verbindliches Erstgebot, Kopfzeilenbefund des Kanons. Diese Punkte habe ich nicht unabhängig bewertet.

**Folgerung:** Zwei unabhängige Inventuren kommen in der Sache zum selben Bild; Unterschiede betreffen Nachbarkategorien und den Zuschnitt der Einträge. Das spricht für eine harte Statusdefinition („zurückgestellt“ nur bei ausdrücklicher Verschiebung, „umgesetzt“ nur ohne benannten Rest) und für **ein** zusammengeführtes Register (U-H9). Die Kennungsschemata unterscheiden sich (hier `H-A01` nach Forschungsgebiet, bei D Domänenwörter wie `WELT-`); der Prüfer arbeitet mit beiden, weil Kennungen nur Daten sind.

## 13. Quellen

- Register, Zuordnung, Codebelege und Textvorschlag: [Belegordner](AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/README.md)
- Historische Listen: [141er-Index 27.10.](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0ebf4496f185a69ebac235a337ab9dd2e2b470c7/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md) · [Katalog 30.10.](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/7994fa42b115f21b705c0b770e2b4e31fde67f77/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md) · [33 Kandidaten 04.11.](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/834fcd33de0f5043becf981bb16d675a6cdf0f73/07_ROADMAP_NACH_10B_ENTWURF.md) · [Katalog 05.11.](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/55d20eaf65f521a25ea3e85cfa3390e215270683/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md) · [Roadmap 21.11.](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/292a4372654f027fb579bf8e338ff9d25d981da7/07_ROADMAP_NACH_10B_ENTWURF.md) · [Zielbild 08](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/292a4372654f027fb579bf8e338ff9d25d981da7/08_SPIELFLUSS_VEREINFACHUNG_200_ANALYSEBRIEF_2026-11-17.md) · [Roadmap 28.11.](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/5138718a53cae6eac92eeb695ebbba660f4cca2a/07_ROADMAP_NACH_10B_ENTWURF.md)
- Aktuell: [04](../04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md) · [07](../07_ROADMAP_NACH_10B_ENTWURF.md) · [Kanon](../02_DESIGN_KANON.md) · [Fachplanarchiv](../patch_plans_10b/README.md) · [Forschungsarchiv](archiv/README.md) · [Abnahme .276](AVERETH_276_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

## 14. Abschlussvermerk

| Teil | Stand |
|---|---|
| 33 Kandidaten W/Q/K/T, K01–K20, Kataloge 21.10.–30.11., Zielbild 08, Roadmaps 21.11./28.11./30.11. | **vollständig klassifiziert**, Kernpunkte am Code geprüft |
| 141er-Sammlung | **nur auf Stichwortebene möglich** (115 Stichworte); Einzelnummern fehlen in Git |
| Fachpläne und ältere Forschungsberichte | **vollständig inventarisiert** mit Dokumentstatus; Kernaussagen und Widersprüche am Code nachgeprüft, nicht jede Restzeile |
| Spielerwünsche User01–User20 | **Originale gelesen**, Wünsche mit Bezug zu historischen Ideen eingeordnet; keine vollständige Wunschliste aller Komfortdetails |
| Register und Prüfer | **geprüft**: 409 Kennungen eindeutig zugeordnet, alle Links und Commits auflösbar |
| Katalogpflege | **Vorschlag**, nicht angewendet; Entscheidungen U-H1–U-H10 offen |
| Produkt, Kanon, Roadmap, 04 | **unverändert** |
