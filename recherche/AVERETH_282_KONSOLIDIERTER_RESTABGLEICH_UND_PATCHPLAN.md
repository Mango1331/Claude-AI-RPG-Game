# Avereth .282 – konsolidierter Restabgleich nach .281 und Patchplan

**01.12.2026 · statischer Restabgleich und Patchplanung · keine Produktänderung, keine neue Version, keine Freigabe.**

Dieser Bericht gleicht alle bisherigen Befunde aus den beiden internen Claude-Gegenreviews und den beiden konsolidierten GPT-Ergänzungen mit dem finalen Produktstand .281 ab. Er ordnet die Nutzerentscheidungen S1–S15 dem Code zu und bündelt den Rest zu einem Korrekturplan für den voraussichtlichen Build .282. Es ist **kein** dritter vollständiger Code-Gegenreview und **keine** erneute technische Gesamtabnahme. Die Implementierung wird gesondert beauftragt.

**Fortschreibung 01.12.2026 nach unabhängiger GPT-Prüfung des Patchplans:** Der Nutzer hat E1-B, E2-A mit GPT-Präzisierung, E3-C sowie GPT-282-01 bis GPT-282-04 ausdrücklich bestätigt. [§9](#bestaetigte-nutzerentscheidungen-282) ist verbindliche Ergänzung und hat bei Abweichungen Vorrang vor der ursprünglichen Claude-Entscheidungsvorlage und den damaligen statischen Bewertungen. Die ursprüngliche Fassung bleibt unverändert in [Commit aa6f2624](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/aa6f262419f7b5e0e2b759e746b1cf06260190af/recherche/AVERETH_282_KONSOLIDIERTER_RESTABGLEICH_UND_PATCHPLAN.md) erhalten. Die Nutzerentscheidungen stehen im zentralen Register ENT-378–384. Keine Produktänderung oder Abnahme durch diesen Nachtrag.

**Geprüfte Stände (Remote-HEADs vor Beginn und vor dem Push bestätigt):**

| Zweck | Stand |
|---|---|
| Produkt .281 (technisch abgenommen) | [`8d49ec3a`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/8d49ec3a641b91af00cadb2067ab9e6faa7044df) |
| Entwicklungsbranch `experiment/211-openrouter-helper-single-runner` | [`6fcf20f6`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/6fcf20f64b041893060d10f097b3f44f10c5f305): gegenüber `8d49ec3a` nur das Etappenprotokoll (+135 Zeilen GPT-GR2), kein Produktcode |
| main (Dokumentation, Register mit S1–S15) | [`cf9c4c21`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/cf9c4c2190325c1b448f9453d677dbd7ccc49206) |

**Quellen:** [Etappenprotokoll .281](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6fcf20f64b041893060d10f097b3f44f10c5f305/avereth-engine/docs/BUILD_281_ETAPPEN.md) mit [Claude-GR1](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6fcf20f64b041893060d10f097b3f44f10c5f305/avereth-engine/docs/BUILD_281_ETAPPEN.md#L871), [GPT-GR1](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6fcf20f64b041893060d10f097b3f44f10c5f305/avereth-engine/docs/BUILD_281_ETAPPEN.md#L1149), [S1–S15](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6fcf20f64b041893060d10f097b3f44f10c5f305/avereth-engine/docs/BUILD_281_ETAPPEN.md#L1323), [Claude-GR2](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6fcf20f64b041893060d10f097b3f44f10c5f305/avereth-engine/docs/BUILD_281_ETAPPEN.md#L1576), [Etappe 14](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6fcf20f64b041893060d10f097b3f44f10c5f305/avereth-engine/docs/BUILD_281_ETAPPEN.md#L1653) und [GPT-GR2](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6fcf20f64b041893060d10f097b3f44f10c5f305/avereth-engine/docs/BUILD_281_ETAPPEN.md#L1870). Dazu [Abnahme .281 §9/§10](AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md#9-entscheidungsbedarf), [Gesamtauftrag .281](AVERETH_281_OPUS_GESAMTAUFTRAG_KONSOLIDIERTE_IMPLEMENTIERUNG.md), [Register](../ideenregister/REGISTER.md) (ENT-369–377; ergänzt ENT-136/143/146/356/363), [Kanon](../02_DESIGN_KANON.md) und [Arbeitsweise](../01_ARBEITSWEISE_GPT_CODEX.md). Die archivierten GPT-Einzelreviews wurden nicht erneut herangezogen, da keine Unklarheit es erforderte.

**Vorrang:** [03](../03_AKTUELLER_PROJEKTSTAND.md) und Teile der Abnahme .281 entstanden vor dem GPT-Abgleich der Etappen 10–13. Wo sie abweichen, gilt der jüngere Stand (GPT-GR2 und dieser Bericht). Beispiel: 03 nennt den GPT-Diffreview .281 noch als ausstehend. Er liegt inzwischen als GPT-GR1/GR2 vor.

---

## 1. Gesamtergebnis

**Umfang des Abgleichs:** 111 ursprüngliche Befundkennungen (Claude-GR1 15, GPT-GR1 52, Claude-GR2 19 eigenständige, GPT-GR2 25), dazu die 49 Punkte aus §9 der Abnahme, die offenen Punkte der Etappenprotokolle und S1–S15. Jede Kennung ist in §2 genau einmal zugeordnet. Keine ist durch die Zusammenführung verloren gegangen.

**Befunde nach Status:**

| Herkunft | vollständig behoben | teilweise, Rest | weiterhin offen | Beobachtung | zurückgestellt | nicht beurteilbar |
|---|---|---|---|---|---|---|
| Claude-GR1 (15) | 15 | – | – | – | – | – |
| Claude-GR2 (19 eigenständige) | 17 | 1 (Nr. 16) | – | 1 (Nr. 17, Grenze) | – | – |
| GPT-GR1 (52) | 1 | 10 | 37 | 3 | – | 1 |
| GPT-GR2 (25) | – | 12 | 10 | – | 3 | – |

**Lesart:** „Weiterhin offen“ heißt, dass der beanstandete Funktionspfad seit dem Befund unverändert ist. Ein im natürlichen Spiel nachgewiesener Fehler ist damit nicht gemeint. Die GPT-Kennzeichnung F (isoliert reproduziert) oder S (statischer Widerspruch) steht in der Matrix. Bei S-Befunden ist vor der Korrektur die Erreichbarkeit klein nachzuweisen. Die 37 + 10 offenen GPT-Kennungen haben **zwölf gemeinsame Ursachen**. Sie werden in zwölf Korrekturpaketen bearbeitet (K1–K12, §4); dazu kommt K13 für Kleinpunkte.

**Stichproben am finalen Code** (statisch, nur ausgewählte Pfade, `8d49ec3a`):

| Befund | Fundstelle | Ergebnis |
|---|---|---|
| E1-01 | `domain.js:283–292` | `quest.created` ersetzt weiterhin den ganzen Vertrag. Neu ist nur die Audit-Zeile. |
| E3-01 | `living.js:254–258` | `creditContracts` läuft auch bei `current() === false`. |
| GPT-GR2 C.2, P1 | `world.js:810–821` | `stanceRefusal` prüft weiter nur `shownBy.ok` und `how === 'did'`. |
| GPT-GR2 C.4, P1 | `world.js:4006–4035` | `bindReported` nimmt an, sobald irgendein `auth.take` existiert. Ob es der zugehörige TAKE-Schritt ist, wird nicht geprüft. |
| GPT-GR2 C.4 (E12-02) | `guild.js:190–214` | `acceptContract` prüft die Verfügbarkeit der Sache bei der Annahme nicht. |
| GPT-GR2 C.5 | `world.js:3832` | Eine Abgabe wird verschoben, wenn `contractReady` (Vollerfüllung) nicht erfüllt ist, auch wenn eine Teilabrechnung zulässig wäre. |

Die übrigen Pfade aus GPT-GR1 wurden bis Etappe 11 (`5cfdca91`) abgeglichen. Gegenüber dem Endstand zeigt der Diff `5cfdca91..8d49ec3a`, dass sie unverändert sind (unter anderem `reachedBefore`, Fallback-USE, `objectNew`, `makeResolver`, `pcSaysName`, `heldWeapon`, `growth.js`). Ausnahme ist die Katalogprojektion: GR2 Nr. 19 hat sie für Teilkäufe korrigiert.

**S1–S15** (Einzelheiten in §3):

| Lage | S-Kennungen |
|---|---|
| bereits erfüllt | S5, S8 (Kern), S12, S15 |
| Erhaltentscheidungen, nichts zu bauen | S3, S4 |
| teilweise erfüllt | S9, S10, S11 |
| Änderung nötig | S1, S2, S6, S7, S13, S14 |

S2 (Sprint) soll ohne größere Geometriearchitektur umgesetzt werden. **GPT-282-01:** `stepLine` ist nur der Gruppenpfad; der Solokampf nutzt relative Bänder. Beide vorhandenen Geometrien schützen. **GPT-282-02:** `fixed.sapient` allein reicht für S1 nicht (Kreaturen tragen in .281 pauschal `false`). Siehe K9 und §9.

**Patchplan .282** (§4, §7):

| Kategorie | Pakete |
|---|---|
| A: Pflicht vor der natürlichen Spielabnahme | K1–K11. Die P1-Punkte stecken in K2 und K3 (Gegenstandsautorität bei Questankern) sowie in K4 (mechanische Kampfhaltung). |
| B: mitnehmbar | K12 und K13 |

Die ursprünglich drei nötigen Nutzerentscheidungen (§5) sind jetzt **entschieden: E1-B, E2-A mit GPT-Präzisierung, E3-C**. Hinzu kommen GPT-282-01–04 (§9). Keine erneute Abstimmung dieser Punkte; K12c ist fachlich bestätigt. Andere Detailfragen bleiben gemäß der ursprünglichen Zuordnung erledigt, beobachtet oder zurückgestellt.

**Realistischer Umfang:** etwa so groß wie die Stabilisierungsetappen 1–7 von .281, aber ohne neue Fachfunktionen. Die neuen Spielregeln S1/S2, S6/S7, S13 und S14 sind bestätigt. Es entstehen keine zweite Zustandsarchitektur, keine Wortlisten und keine zusätzlichen Modellaufrufe.

---

## 2. Vollständigkeitsmatrix

Historischer statischer Restabgleich am Produkt .281. OD zu E1/E2/E3 bezeichnet die ursprünglich offene Frage; die spätere Nutzerentscheidung in §9 schließt sie fachlich, nicht technisch.

**Statuskürzel:**

| Kürzel | Bedeutung |
|---|---|
| **VB** | vollständig behoben |
| **TB** | teilweise behoben, konkreter Rest |
| **WO** | weiterhin offen |
| **NE** | durch bestätigte Nutzerentscheidung geklärt |
| **BP** | reiner Beobachtungspunkt |
| **ZR** | bewusst zurückgestellt |
| **OD** | noch offene Designentscheidung |
| **NB** | am finalen Code nicht abschließend beurteilbar |

„→ Kx“ verweist auf das Korrekturpaket in §4, „RS“ heißt: nur Regressionsschutz. F, S und B sind GPTs Belegart.

### 2.1 Claude-Gegenreview 1 (15 Befunde, `3fc13988`)

| Befund | Status | Begründung | Paket |
|---|---|---|---|
| ENT-350 Partyarbeit vor Annahme (`sinceTaken`) | VB | Früherer Turn korrigiert. Gleicher Zeitpunkt und Surrender laufen als GPT C.1 (E3-05). | RS in K1 |
| ENT-311 `auth.pulse.leg` | VB | GPT-Zustimmung; Rest der Chronologie läuft als E2-03. | RS in K8 |
| ENT-347 Abgelaufene per `enter` | VB | `bringIn` korrigiert. Die Namensvariante ist nur statisch geprüft. | RS (Probe) in K8 |
| ENT-358 USE nach Kauf | VB | Der TAKE-Identitätsrest läuft als E5-01/02. | RS in K2 |
| ENT-355 Begleiter ohne Börse | VB | – | RS in K6 |
| ENT-360/361 Kauf am Reiseziel | VB | – | RS in K6 |
| ENT-354 Gebot je Zeile | VB | Die Auswahlgrenze läuft als E5-03/08. | RS in K6 |
| Lernfortsetzung mit `what` | VB | Ausdrücklich andere Quelle läuft als E7-02. | RS in K10 |
| ENT-359 „and a half <Ware>“ | VB | Weitere Zahlenfälle laufen als E5-05. | RS in K6 |
| KURZNAME_OHNE_BELEG | VB | Resolverrest läuft als E9-01/02. | RS in K5 |
| NAMENSWISSEN_AUS_AUFLOESUNG | VB | Der ID-Pfad `person.named` ist eigener Rest (§2.6). | RS in K5 |
| OBJEKT_ZWEITES_STUECK | TB (GPT C.2) | Legitimes zweites Stück erhalten. Die Belegform `handedOn` reicht laut GPT nicht. | K2 |
| ORTSERWAEHNUNG_NAMENSWORT | VB | Rest E9-05 (Lieferziele, Ahnenkette). | RS in K11 |
| V3_ALTBUDGET | VB | – | RS in K11 |
| Katalogkopf-Register | VB | Die Laufzeitkappe ist ein eigener Rest (E8-07). | RS in K11 |

OBJEKT_ZWEITES_STUECK ist als Claude-Korrektur „behoben“. Der Rest wird unter E9-03 geführt; in §1 zählt dieser Befund daher zu den behobenen.

### 2.2 GPT-Ergänzung zu Gegenreview 1 (52 Befundgruppen)

| Kennung | Art | Status am Endcode | Kurzbegründung | Paket |
|---|---|---|---|---|
| E1-01 Vertragswiederanlage | S | TB | F0 diagnostiziert und der Prüfer lehnt ab, aber der Fold ersetzt weiter (`domain.js:290`) | K1 |
| E1-02 aktive Record-/Textzuordnung | S | NB | Hostfall nicht bestätigt; erst klein reproduzieren | K1 |
| E1-03 Vorzustandsabhängigkeiten | S | WO | `absoluteMismatch` ohne encounter.ended-ID, `quest.status.from`, XP/Level, Beförderung | K1 |
| E1-04 LAN ohne Web Locks | B | BP | Single-Tab-Vorgabe genügt, kein F12-2 | C |
| E2-01/02 Haltegrenze `reachedBefore`/`road_halt` | S | WO | Pfade unverändert | K8 |
| E2-03 Rest `startOf` | S | TB | `leg` gebaut, Start noch geplant statt bestätigt | K8 |
| E2-04 Mitreise `companions`/`arrive` | S | WO | – | K8 |
| E2-05 Zeit/`bookRoadTime`, früh gemeldete Gruppe | S/B | WO | – | K8 |
| E3-01 einmaliger gültiger Clear | S | WO | `living.js:258` ohne `current()` | K1 |
| E3-02 abgelaufene Gegner | – | VB | Nur die Namensvariante als Schutzprobe | RS in K8 |
| E3-03 Dungeon-GO-Halt am Endpunkt, `viaStop` | S | WO | Gemeinsame Haltidentität mit E2-01/02 | K8 |
| E3-04 reservierte Begegnung nach Reset | S | WO | Bindung an `freshPart` unverändert | K8 |
| E3-05 Rest Partyarbeit (gleicher Zeitpunkt, Surrender, fehlende Marke) | F | TB | – | K1 |
| E3-06 R8/erzwungener Reset, Eintrittsgruppe | B | BP | Darstellungsfrage §9 Nr. 1 | C |
| E4-01/02 Empfänger leiser Rede, Dokumentbezug | F | WO | `pcNameRecipients` unverändert | K5 |
| E4-03 sachfremde Zitatbestätigung | F | WO | `spokeBeforeLeaving` unverändert | K4 |
| E4-04 verkürzte Spielerquote | F | WO | `invitationShare` | K4 |
| E4-05 Kampfband am Routinggegner | S/B | BP | Kein unzulässiger Angriff belegt | Schutzprobe in K9 |
| E5-01/02 TAKE-Identität und Menge | F/S | TB | Kaufware korrigiert, Fallback-USE bytegleich | K2 |
| E5-03/08 gewählte und erreichte Handelspositionen | F/S | WO | `tradeTarget`, `acceptanceWhy` | K6 |
| E5-04 Begleiterbestand aggregieren | F | WO | – | K6 |
| E5-05 Zahlenvollständigkeit | F | WO | 2500, negativ, Präzision | K6 |
| E5-06 Geldübergabe tatsächlich erfolgt | F | WO | giftFree-Evidenz | K6 |
| E5-07 unveränderter Preis + neue Zeile setzt Rest zurück | F | WO | `world.js:4377` | K6 (mit S13) |
| E6-01 Waffenprofil erhalten | F | WO | `engine.js:624–635 heldWeapon` | K7 (mit S6) |
| E6-02/05 konkretes Objekt bleibt konkret | F | WO | – | K7 |
| E6-03 getragenes Stück trotz Verkauf | F | WO | – | K7 |
| E6-04 Erlösanspruch übertragener Beute | F | WO | Etappe 6 offen, `proceeds` | K7 |
| E7-01/03 Gleichwertigkeit, konkrete Lektion | F | WO | `growth.js` unverändert | K10 |
| E7-02 Rest: ausdrücklich andere Lernquelle | F | TB | – | K10 |
| E7-04/05 Revisionsschutz Lernen/Attribute | F | WO | – | K1 |
| E7-06 Abandon-Beschriftung im HUD | S | WO | Mittel | K10 (B-Teil) |
| E8-01/03/07 Pflichtfelder vor Erzeugung, Entfalldiagnose, Kappensemantik | F/S | WO | – | K11 |
| E8-02 Handelsprojektion | F | TB | Teilkauf-Rest durch GR2 Nr. 19 gelöst; `any_price` vor `max_cp` (`context.js:922`), Paketgebot, veraltetes Gebot offen | K6 |
| E8-04 lokales Roster | F | WO | Kein Commit seit GR1 berührt das lokale Roster (`living.js`: nur Etappe-12-Teile) | K8 |
| E8-05 Perspektivkennzeichnung | F | WO | `whereLines`, `witnessed`, `propText` | K5 |
| E8-06 Darstellungsstufe nach Lieferbarkeit | F/S | WO | – | K11 |
| E9-01/02 Eindeutigkeit bis zur Buchung | F/S | WO | `makeResolver` zuerst; `ref` voller Name | K5 (mit E1) |
| E9-03 Rest Objektidentität (C.2) | F | TB | – | K2 (mit E2) |
| E9-04 Mindestnamenslänge, Lernquelle im Verzeichnis | F/S | WO | – | K11 |
| E9-05 Ortsreferenz und Daten (Lieferziel, Ahnenkette) | F/S | TB | GR1 schützt Namenswörter | K11 |
| E9-06 P/X-OFFERS Rest und Bedingung | F | TB | Rest gelöst (GR2 Nr. 19); Bedingung, `binding:false` und anderweitig verschwundenes Los offen | K6 |
| E1-W3-a/E6-W1 Boss-/Wächterreferenz | B | OD | §9 Nr. 11 | D |
| E6-W2 `pieceReturn` ohne Objekt-ID | B | BP | Mit K7 prüfen | RS in K7 |
| E7-W1 Stilfortschritt je Ziel-ID | B | ZR | Klassenentwicklung später | D |
| E4-W1 Anteil- und Zeitphrasen | B | BP | Nur bei derselben Ursache | mit K4 |
| E3-W1 Ressourcen beim Kalenderreset | B | ZR | G/E-Ausbau | D |
| E8-W1/E9-W2 Abnahmestärke der Messung (C.3) | – | BP | Kein Bedarf für 3200 | C |
| E9-W1 Ausrüstungsauskunft ohne Händler | B | BP | §9 Nr. 24 | C |

### 2.3 Claude-Gegenreview 2 (20 Nummern, 19 eigenständig, `eb7bf81a`)

| Nr. | Status | Rest bzw. Anschluss |
|---|---|---|
| 1 Partyanspruch/Hälfte | VB | §9 Nr. 44 per Kanon geklärt (§5.2). Vorgelagerte Mitwirkung E12-04 → K3 |
| 2/18 getragenes RECOVER-Objekt | VB | RS in K3 |
| 3 Teilabrechnung abseits der Halle | VB | Abgabezeitpunkt C.5 → K3 |
| 4 Ankerbindung prüft Halter | VB | TAKE-Ermächtigung C.4 → K2/K3 |
| 5 Neuausschreibung mit abgegebenem Anker | VB | Annahme eines vorhandenen Listings → K3 |
| 6 HUD-T1 | VB | RS |
| 7 ungelesene Ausschreibung | VB | RS |
| 8 Absprache doppelt (B/C) | VB | Versionssemantik → K12 |
| 9 Panelzüge | VB | Auslieferungsgrenze → K12 |
| 10 Gefahrenfenster | VB | Nicht dominierende Fenster → K12 |
| 11 Einladungssperre (S9) | VB | Gegenfacette C.3 → K4 |
| 12 geheimer Wohnort/Beruf | VB | `knownAs` C.1 → K5 |
| 13 Envelope-Gewaltwortlaut (S11) | VB | Mechanik C.2 → K4 |
| 14 kurze Rast | VB | Mindestdauer per Kanon zurückgestellt (§5.2) |
| 15 höchstens zwei Anlasszeilen | VB | RS |
| 16 Plan ohne Gehörtsein | TB | Hörweite ohne typisierte Quelle → ZR (§6); Lebenszyklus → K4 |
| 17 Planfenster zur Abfahrtszeit | BP (Grenze) | Ankunftsintervall ZR; keine konkrete Zusage ohne Fenster → K4 |
| 19 Katalog nach Teilkauf | VB | Anderweitig verschwundenes Los → K6 |
| 20 CONTRACT_V2_RULES | VB | RS |

**GR2 „Offen für Etappe 14“** (Suite, Replay und Fingerabdrücke wurden in Etappe 14 erledigt):

| Punkt | Status | Paket |
|---|---|---|
| Teilabrechnung eines getragenen RECOVER-Objekts, nur statisch | NB | Schutzprobe in K3 |
| kombinierter Wunsch mit Gilden-Kandidatenziel, nur statisch | NB | Schutzprobe in K3 |
| Panelzug über `prepareGenerationAsync`, nur statisch | NB | Schutzprobe in K12 |
| Geschwisterort bei der Ankerbindung, nur statisch | NB | Schutzprobe in K3 |
| Hindernisfenster trägt weiter einen Hinweis (C §8.3) | BP | C |
| `FITS.danger` unerreichbar | WO (Bereinigung) | K13 |
| Importzyklus `anchors.js` → `contract_terms.js` (TDZ) | WO (technisch, klein) | K13 |
| Prüfer kennt alte Array-Einladungsschlüssel nicht | WO (klein) | K13 |
| Plan-Hörtest hängt von Delta-Reihenfolge ab | WO | K4 |
| Notiz `q.ready`/„Outcome achieved“ bei v2-Erinnerung | NB | Schutzprobe in K3 |
| Modern-Replay-Prompt-Fingerabdrücke | NB | Bewusst nicht ausgeführt; Abnahme .282 (§7) |

### 2.4 GPT-Ergänzung zu Gegenreview 2 (25 Befundgruppen)

| Kennung | Prio/Art | Status | Kurzbegründung | Paket |
|---|---|---|---|---|
| E10-01 Hinweisversion (`updated.turn`, regard-Turn) | P2/F | WO | Erneut am Abschlussstand bestätigt | K12 |
| E10-02 Auslieferung ≠ Auswahl/Sperre | P2/F/S | TB | Nr. 9 und Nr. 15 gebaut; Sperre vor `packPlan` | K12 |
| E10-03 Rest `knownAs` mit Ersatztext | P2/F/S | TB | Nr. 12 gebaut | K5 |
| E10-04 harmlose Population aus totem Einzeltier | P2/F | TB | Nr. 10 begrenzt; Fenstertyp `meeting` offen | K12 (A-Anteil) |
| E10-05 `motifOf` ohne Vorfallzuordnung | P2/F | WO | – | K12 |
| E10-06 `motifLine` für anderen Thread | P2/F | TB | Nr. 10 begrenzt | K12 |
| E11-01 mechanische Belegautorität Kampfhaltung (C.2) | **P1**/F | TB | Wortlaut Nr. 13 gebaut; `stanceRefusal` unverändert | **K4** |
| E11-02 Plan-Lebenszyklus | P2/F/S | TB | Nr. 16 nur für neue Pläne | K4 |
| E11-03 Planzeitfenster | P2/F/S | TB | Nr. 17 dokumentiert | K4 |
| E11-04 Rest regard-/Thread-Version | P2 | TB | Nr. 8 gebaut | K12 |
| E11-05 Kandidatenreihenfolge (gesperrt verdrängt frei) | P2/F | WO | – | K12 |
| E11-06 Gesprächspartnererkennung | P2/F/S | WO | `talkingWith` ≠ `interlocutorScores` | K12 |
| E11-07 Gegenfacette als Meinungswechsel (C.3) | P2/F | TB | Nr. 11 gebaut; `regardTurn` unverändert | K4 (S9) |
| E11-08 Sozialindex führt Kreaturen | P3/F | ZR | Wachstumsschutz | D (Bündel F-Skalierung) |
| E12-01 TAKE-Ermächtigung bei Ankerbindung (C.4) | **P1**/F | TB | Halter Nr. 4 gebaut; `bindReported` unverändert | **K2/K3** |
| E12-02 Annahme eines vorhandenen Listings nach Verlust | P2/F/S | TB | Neue Listings Nr. 5 gebaut; `acceptContract` ohne Verfügbarkeitsprüfung | K3 |
| E12-03 Ankeridentität vor Namensgleichheit | P2/F | WO | `findAnchor` | K3 |
| E12-04 Mitwirkung zur Zielzeit | P2/S | WO | `recordWork` mit späterer Gruppe | K3 |
| E12-05 Gildenbericht an alle Wahrnehmenden | P2/S | WO | `guild.js:751–767` ohne `deskStaff` | K5 |
| E12-06 Rest Abgabezeitpunkt (C.5) | P2/S | TB | Nr. 3/20 gebaut; `world.js:3832` | K3 |
| E12-07 READY nach Besitzverlust | P2 | WO | Etappe 12 offen | K3 |
| E12-08 `foundEvents` ohne Such-/Ortsbeleg | P3/F/B | ZR | Vor D1b absichern, kein jetziger Blocker | D |
| E13-01/02 Ankunftskette der Siedlungszeile | P2/F | WO | `settlement.js:288–301` | K8 (Projektion) |
| E13-03 Aggregatkappe `settlement_character` | P3 | ZR | Vor Inhaltsausbau | D |

GPT-GR2-Beobachtungen ohne Paket:

| Punkt | Status | Einordnung |
|---|---|---|
| E10-W1–W3, E11-W1–W3 | BP | – |
| E11-W3 Plan-Kandidaten und aktuellere Aufenthaltsbelege | – | Schutzfall in K12 |
| E13-W1/W2 Startstadt | OD | Frage E3 |
| E13-W3, E12 §4 | BP | Eigentümerfeld, Ankeretagen, Anker-Thekenfakt, Teilabrechnungsknopf, X-02, `warned` → D |
| GPT-D-04 XP bei überlappenden Mehrzielverträgen | OD | D (§6) |

### 2.5 §9 der Abnahme .281 (49 Punkte): Endstand

| Nr. | Punkt | Endstand |
|---|---|---|
| 1 | R8 Darstellung Altgegner | BP; nicht für .282 nötig |
| 2 | leise Sprechformen nur typisiert | ZR; bestehende Grenze genügt (whisper mit benanntem Empfänger) |
| 3 | Schrift bei genau einer weiteren Person | Bleibt so; Dokumentbezug wird in K5 (E4-02) geschärft |
| 4 | Feldform V1 | BP (§6) |
| 5 | Munition typisiert | ZR |
| 6 | Bandgrenze Leichen | NE S5, erfüllt (§3) |
| 7 | „a silver and a half“ = 15 cp | Per GPT-Probe als richtig bestätigt; bleibt, keine Frage |
| 8 | Angebotsablauf | NE S13 → K6 |
| 9 | ehemalige Abenteurer | NE S8, erfüllt |
| 10 | gezeigte Waffe ohne Rang | NE S7 → K7 |
| 11 | Bossgrenze ohne Bossslot | OD, ZR (Balance, D) |
| 12 | I3-Rest `equipment: null` mit Waffenwort | WO klein → K7 |
| 13 | Kreaturwaffenrang F | Bleibt F (B7: Rang des Stücks), keine Frage |
| 14 | I1 F-Waffenwerte | NE S6 → K7 |
| 15 | Abandon im Freitext | NE S15, erfüllt |
| 16 | Training ohne Lernen | Bleibt „andere Tätigkeit“; ZR |
| 17 | Lehrerersatz durch jede gebuchte Lektion | Per ENT-356 geklärt: konkret vereinbarte Lektion → K10 |
| 18 | `#abandon` im Kampf | NE S12, erfüllt |
| 19 | mehrere gleichwertige Handbücher: erstes nach ID | Bleibt (technisch deterministisch) |
| 20 | Regelkontingent 800 gegen GEAR MARKET | BP (§6) |
| 21 | C-F2-B 180/270 | BP, als Diagnose belassen |
| 22 | PRESENT 12 | BP |
| 23 | kompakter Extractor-Markt | BP |
| 24 | Ausrüstungsauskunft ohne Händler | BP |
| 25 | plausible Rückkehr per `person.new` | Teil von E9-01/02 → K5 |
| 26 | zweites gleichnamiges Stück am Ort ohne Behälter | **OD → Frage E2** |
| 27 | Geschenk als `object.new` unter TAKE | **OD → Frage E2** |
| 28 | ENT-323 Belegbegriff | Prinzip bestätigt (GPT A); Rest Namensvettern → Frage E1 |
| 29 | reisende Rollen | ZR (D) |
| 30 | Dauerfeindschaft nur in Worten | NE S11 → K4 |
| 31 | Gewohnheitsbeleg ohne Rast | NE S10 → K4 |
| 32 | Kampfhaltung von Partymitgliedern | Bestehende Regel bleibt (Partei entscheidet Seite); in K4 nur abgesichert |
| 33 | X-02 Stärke | ZR |
| 34 | `warned` | ZR |
| 35 | Ort/Stufe im Einladungsschlüssel | NE S9, in GR2 Nr. 11 umgesetzt |
| 36 | T-02 +166 Tokens | BP, angenommen |
| 37 | GPT-D-04 XP-Aufteilung | ZR (D) |
| 38 | Etagenbindung von Ankerorten | ZR (D1b) |
| 39 | §8.5 Ankerstatus als Thekenwissen | ZR (D1b) |
| 40 | Startstadt Kurzform oder voll | **OD → Frage E3** (nur für B) |
| 41 | Lorebook #47–49 | **OD → Frage E3** |
| 42 | Crownheart, Cinder Throne, Thornheart | ZR |
| 43 | Länge der Siedlungszeile | BP |
| 44 | vestierte Hälfte ohne Zahlung | Per ENT-121 O5-C geklärt (§5.2) |
| 45 | neu verhandelte Absprache als Version | Per ENT-92 geklärt (§5.2) → K12 |
| 46 | Rast-Mindestdauer | ZR (aktuelle Dauerregel bleibt; S10 ohne Zwangsrast) |
| 47 | „außer Hörweite“ | ZR (bräuchte Extractor-Feld) |
| 48 | Ankunftsintervall | ZR; in K4 nur „keine unbefristete konkrete Zusage“ |
| 49 | `distinct_from` bei zwei Namensvettern | **OD → Frage E1** |

### 2.6 Übrige offene Punkte der Etappenprotokolle (nicht in §9)

| Herkunft | Punkt | Endstand |
|---|---|---|
| Etappe 1 | M6 allgemein (35/861 Löschpunkte), `OPEN_M6` M37 | ZR (F1/F12-3) |
| Etappe 1 | S6 „Band gleich Linie“ | BP |
| Etappe 1 | historische S1-Doppelorte in der Statuszeile | BP |
| Etappe 1 | T6-Grenze `guild.promoted` | WO → K1 (= Beförderungsgrundlage in E1-03) |
| Etappe 2 | PULSE-Schritt nicht festgehalten | VB (GR1 ENT-311) |
| Etappe 2 | Escort/Delivery liest `travel` | → K8 (E2-04) |
| Etappe 2 | Torzählung beim Alleingehen | VB (Etappe 3 R2-04) |
| Etappe 3 | Partyarbeit vor Annahme | VB/TB (GR1, C.1 → K1) |
| Etappe 3 | doppelter `party_work` bei Altspielstand | ZR (keine Save-Pflicht) |
| Etappe 3 | Story-`quest.close failed` | BP |
| Etappe 3 | `party217` nicht ausgeführt | NB |
| Etappe 3 | Return-Stone-Hinweis bei Freitext | BP (§10) |
| Etappe 3 | Gang von außen in einen Raum mit offener Begegnung | NB → Schutzprobe K8 |
| Etappe 4 | breite `unchangedAnswer` | bewusst, BP |
| Etappe 4 | „likely go fifty-fifty“ | bewusst konservativ |
| Etappe 4 | `watch` auf sleep/rest | BP |
| Etappe 4 | ältere Planner-Antworten ohne Felder | ZR (keine Save-Pflicht) |
| Etappe 4 | Composer-DOM, Hostprobe zwei Begleiter | NB → Abnahme .282 |
| Etappe 5 | Handbuch im selben Besuch erneut kaufbar | ZR (unbegrenzter Gildenbestand) |
| Etappe 5 | Teillos im Katalog | VB (GR2 Nr. 19) |
| Etappe 5 | Zielort-`max_cp` ohne Wortbeleg | VB (GR1 ENT-360/361) |
| Etappe 5 | Begleiter-getragene Ausrüstung im Angebot | → K7 (E6-03) |
| Etappe 5 | Legacy-Doppelbuchung privater Aufträge | ZR |
| Etappe 5 | Stone im selben Zug, pcLine-Pfeile | BP |
| Etappe 6 | Schnappschuss von `heldWeapon`/F-Kits | → K7 |
| Etappe 6 | gehaltene Objekte beim Materialisieren | → K7 (S8-Rest) |
| Etappe 6 | `floors[n].reference` | ZR (E2) |
| Etappe 6 | Jagdspannen | ZR |
| Etappe 6 | Begleiterobjekte ohne Rang, `proceeds` | → K7 (E6-04) |
| Etappe 7 | HUD-Klickpfad ohne DOM-Test | NB → Abnahme |
| Etappe 7 | S8-Helferrest | ZR |
| Etappe 7 | passive Ziele ohne Stil | ZR |
| Etappe 7 | `#abandon` nur per ID | bleibt (S15); Beschriftung E7-06 → K10 |
| Etappe 8 | P-Richtwert 33 % | BP |
| Etappe 8 | `ownFled`, LEVEL-Zyklus zurückgestellter Ebene | NB → Schutzprobe K8 |
| Etappe 8 | `b16-rogue-sale#71` Kauf + Lesen ergibt NOT LEARNING | NB → gezielte Gegenprobe K10 |
| Etappe 9 | OBJECTS-Kurzzeile mit Menge | BP |
| Etappe 9 | Personen vom Hörensagen | BP |
| Etappe 10 | Gefangenschaft nur als Gewahrsam, Personen nur in sozialen Fenstern | ZR |
| Etappe 11 | Sprechermodell (≤ 3 Buchstaben, Zitate ohne Tag) | → K5/K11 (Tam-Fall E8-06) |
| Etappe 11 | Salienz „≥ 2 Spannen“ | ZR |
| Etappe 11 | Edit nicht eigens geprüft | NB → Abnahme |
| Etappe 11 | Spieleransicht des Anliegens | ZR |
| Etappe 11 | `agenda` doppelt bei `contextPlan` aus | WO klein → K13 |
| Etappe 12 | T07-Eigentümerfeld | ZR |
| Etappe 12 | T02 nur im nicht offenen Profil | → K3 (S14) |
| Etappe 12 | UI-Knopf Teilabrechnung | ZR |
| Etappe 12 | `quest.close`-Text in `deltas.json` | WO klein → K13 |
| Etappe 12 | Reihenfolge Teilabrechnung vor Aufgabe | → K3 (C.5) |
| Etappe 12 | Fold von `q.clear` | NB → Schutzprobe K3 |
| Etappe 12 | G-K4 ohne Nutzer | VB (Siedlungs-Druck-Saat) |
| Etappe 13 | mehrzügige Reise mit Zeile je GO-Zug | → K8 (E13-01/02) |
| Etappe 13 | `institutions`/`site`/`trades` ungelesen | ZR |
| GR1 | `person.named` per ID ohne Quelle | WO → K5 |
| GR1 | Ortsbuch `{new: "the Pewter"}` | WO → K11 |
| GR1 | Planner-Zeilen außerhalb CATALOG | ZR |
| GR1 | Notiz delta-1.20 veraltet | WO (Doku) → K13 |
| GR1 | HUD-Teilverkauf und ENT-347 per Name nur statisch | NB → Schutzproben K6/K8 |
| Etappe 14 | ST281-1 | VB (Smoke-Skript) |
| Etappe 14 | ST281-B1 „Zum Ziel“ | WO klein (B) → K13 |
| Etappe 14 | I14a-1 `temperament: undefined` | BP |
| Etappe 14 | Altkorpus `npc.npcgatewoman` | BP, kein Fehler |

---

## 3. Umsetzungsabgleich S1–S15 am finalen Code

Alle 15 Entscheidungen sind bestätigt und im Register dokumentiert (ENT-369–377; Ergänzungen in ENT-136/143/146/356/363). Hier steht nur, was der Code heute tut und was .282 ändern muss. Der statische Registercheck `python3 -I ideenregister/register.py` lief fehlerfrei. Er gab nur Warnungen zu im flachen Klon fehlenden historischen Commits aus.

| S | Regel (Kurzform) | Endcode .281 | Bedarf .282 | Paket |
|---|---|---|---|---|
| S1 | Intelligente Gegner dürfen gefährliche Fernkämpfer gezielt verfolgen; Tiere bevorzugen Erreichbare | `party_line.js lineTarget`: Ist der letzte Angreifer unerreichbar, weicht **jeder** Gegner auf einen erreichbaren aus (.279 K3). `sapient` wird dort nicht unterschieden. | Ein taktisch intelligenter Akteur (bestehende geeignete Profil-/Kampfmerkmale, nicht allein `fixed.sapient`; GPT-282-02) darf einen gefährlichen Fernangreifer als Ziel behalten, auch wenn ein anderes erreichbar ist. Er nähert sich mit S2 an. Die Tierregel (instinktiv, erreichbar) bleibt. Erklärte Ziele und Schutzziele behalten Vorrang. Keine Pflichtverfolgung, kein Aggrowert. | K9 |
| S2 | Sprint als Ganzzugaktion: zwei legale Bandschritte, sonst nichts | Nicht vorhanden. Es gibt nur einen Bewegungsschritt (`moveAction`/`stepLine`, `autoNormalMove`). | Neue Aktion `sprint` für Spieler (Befehl/HUD), Begleiter (Taktik) und Gegner (Entscheidung) als zwei legale Bandschritte in beiden bestehenden Kampfpfaden (GPT-282-01). Keine Teilbuchung bei unzulässigem zweiten Schritt, keine Flucht, kein Angriff oder weitere Aktion. **Keine** neue Geometrie. Betrifft voraussichtlich Kommando- und Planner-Vokabular (cmd-1.11, plan-c0.4). | K9 |
| S3 | keine Bindung, kein Abfangen, keine Gelegenheitsangriffe | nicht gebaut | nichts bauen; Sprint löst keine Reaktion aus | RS K9 |
| S4 | Flucht und Fluchtmalus unverändert | unverändert | Sprint ist keine Flucht und ändert keinen Malus | RS K9 |
| S5 | außerhalb des Kampfes genügt der gemeinsame Ort für Leichen-TAKE | `commands.js:1486–1495`: Leiche in `scene.present`, sonst abgelehnt; keine Bandgrenze | **erfüllt.** Nur Schutzprobe: im laufenden Kampf weiter über Kampfpfade, kein Autoloot, verschlossener Behälter, ferne Leiche | RS K2 |
| S6 | gleiche Waffenwertetabelle für Spieler und NPCs | `engine.js heldWeapon` und `commands.js:2106` rufen `itemProfile` ohne `balance` auf (alte Kurve); Markt, Fund und Belohnung mit `balance` (I1) | Gleiche Tabelle für denselben Rang, dieselbe Qualität und denselben Typ, unabhängig vom Träger. Gemeinsam mit E6-01 (Rang/Qualität bewahren). Gezielte Balancegegenprobe (F-Gegner mit „fine sword“) | K7 |
| S7 | unspezifizierte Erstwaffe rangpassend | `engine.js:556–558`: der `armed`-Fakt ersetzt die E-Kit-Waffe durch ein ungerangtes F-Profil | Nennt der `armed`-Text nur die Waffenart (kein Rang, keine Qualität, kein Material), entsteht bei der Erstausstattung das rangpassende Stück dieser Art (`starterPiece`). Ausdrücklich etablierte Stücke bleiben. Kein Aufwerten bei Levelaufstieg, Wiederkehr oder Besitzwechsel. | K7 |
| S8 | ehemalige Abenteurer bekommen rangpassende Erstausstattung | `engine.js:547`: Abenteurer- oder fehlende Rolle → E-Kit; keine Ausschlussregel | **erfüllt (Kern).** Rest: tatsächlich gehaltene Objekte beim Materialisieren zählen nicht als „etabliert“ (Etappe 6 offen). Mit K7 schließen, Kommentar und Kanon nachziehen. | K7 |
| S9 | erneute Einladung nur bei relevanter Änderung | GR2 Nr. 11: Ort, Stufe und fremder Auftrag gebaut; `ownChange` nutzt `regardTurn`, die Gegenfacette zählt pauschal (C.3) | Meinungswechsel nur bei belegter Überwindung **im selben Sachzusammenhang**; Notizen anderer Themen gelten nebeneinander | K4 |
| S10 | bedeutsame spätere gemeinsame Erfahrung begründet Anker auch ohne Trennung | `state.js socialRest`: neue Spanne nur nach 6 h gemeinsam plus Rast/Nacht; `anchorRefusal` verlangt eine neue Spanne | Eine belegte bedeutsame spätere gemeinsame Erfahrung ermöglicht einen Anker auch ohne Trennung; Ereignistyp oder Routinekampf allein genügt nicht. Entwicklungsmöglichkeit von Händlerbegegnung trennen (GPT-282-03); keine Zwangsrast, kein Zeitablauf allein, D3/D13 bleiben. | K4 |
| S11 | soziale Feindschaft ≠ mechanische Kampfhaltung | Wortlaut GR2 Nr. 13 gebaut; `stanceRefusal` nimmt passives Erleiden, beliebiges Handeln und negierte Zusage an (C.2) | Belegautorität des gemeldeten `kind` (P1) | K4 |
| S12 | `#abandon` auch im Kampf | erlaubt; `#assign` im Kampf gesperrt | **erfüllt**, RS | RS K10 |
| S13 | Angebote je Begegnung verbindlich; später neuer Preis erlaubt | `world.js:4357–4377`: eine neue Preismeldung schließt offene Zeilen jederzeit als `repriced` (auch im laufenden Gespräch); E5-07 | Innerhalb derselben tatsächlichen Händlerbegegnung keine willkürliche Neubepreisung offener Positionen; neue persönliche Entwicklungsmöglichkeiten/Ankerspannen sind keine neue Begegnung (GPT-282-03), kein neues Zeitlimit. Eine vom Spieler verhandelte Senkung bleibt (§5.2). Unveränderte Positionen behalten Identität und `sold`. Spätere Begegnung: neuer Preis zulässig. Annahmen, Restmengen und Preisgrenzen geschützt. | K6 |
| S14 | geeigneter Anfängerauftrag nur auf dem Startbrett | `guild.js:1355`: im offenen Schwierigkeitsprofil (Standard `count_hunt_clear_v`, F progressiv) kehrt `boardQuotaError` **vor** der Novice-Intro-Prüfung zurück; T02 offen | Nur das **erste** Brett einer neuen Kampagne verlangt mindestens eine Einstiegsjagd (`introHunt`). Tatsächlich gültigen Einsteigerauftrag auch bei ungeeigneter Antwort und Ersatzjagd absichern, vorhandene regelkonforme Ersatzmöglichkeiten zuerst nutzen; kein zusätzlicher regulärer Aufruf (GPT-282-04). Spätere Bretter unverändert, keine PC-Skalierung. | K3 |
| S15 | Abandon nur über HUD und `#abandon` | so gebaut | **erfüllt**; Beschriftung E7-06 im bestehenden Pfad | RS K10 |

---

## 4. Zusammengeführte Korrekturpakete

**Gliederung:** Die Pakete folgen gemeinsamen Ursachen und Produktpfaden, nicht den Kennungen. Bereits behobene Ursachen erscheinen nur als Regressionsschutz.

**Aufwandsklassen:**

| Klasse | Umfang |
|---|---|
| XS | wenige Zeilen |
| S | eine Funktion oder ein Modul, wenige Tests |
| M | mehrere Module, eigene Testdatei, Hostprobe |
| L | Querschnitt mit mehreren Hostproben |

**Grundsätze für alle Pakete:** keine Wortliste, kein Zusatzaufruf, keine zweite Zustandsarchitektur, keine Save-Migration. Neue Kampagnen eines Builds müssen konsistent bleiben. Vor jedem S-Befund steht eine kleine Rotprobe; ist er nicht erreichbar, wird er als BP dokumentiert statt korrigiert.

### K1 – Event-/Fold-Integrität und Revisionssicherheit (A · M)

- **Ursache:** Der Fold prüft einige Vorzustände (Münze, XP, Kampf, freie Punkte), aber nicht alle Voraussetzungen, von denen eine Buchung abhängt. Zwei Reducer schreiben ohne Prüfung, ob die Voraussetzung gilt.
- **Befunde:**
  - E1-01, E1-03, E3-01, E7-04/05, E3-05 (C.1);
  - T6-Grenze `guild.promoted` (Etappe 1);
  - E1-02 erst nach Reproduktion; E6-W2 als Schutzfall.
- **Änderungen:**
  1. `domain.js quest.created`: Eine identische Wiederholung bleibt wirkungslos. Eine widersprüchliche Wiederholung ersetzt einen fortgeschrittenen Vertrag nicht mehr (Bedingungen, Fortschritt, Anker, `clear_credit` bleiben); sie wird als `absoluteMismatch` bzw. Audit gemeldet. Die freie ID-Vergabe bleibt.
  2. `living.js dungeon.cleared`: `creditContracts` nur bei `current()` und nur für die erste gültige Räumung der Instanz. Historische, einmal verdiente Gutschriften bleiben.
  3. `host.js absoluteMismatch` um die fehlenden Vorzustände erweitern. Nur reine Lesevergleiche am vorhandenen FoldBlock, keine Neubewertung späterer Spielerhandlungen:
     - `encounter.ended` mit laufender Kampf-ID;
     - `quest.status.from`;
     - `level.up` mit XP-Voraussetzung;
     - `guild.promoted` mit Grundlage;
     - `growth.bound`/`skill.learned` mit der gebundenen Quelle im Vorzustand;
     - `stat.assigned` nicht während `encounter`/`pending_combat`.
  4. `living.js sinceTaken`: Reihenfolge über die Eventposition (Record und `seq`) statt Turn/Minute. Surrender bekommt dieselbe Endmarke wie ein Tod. Ein neuer Record ohne Marke zählt nicht mehr pauschal; alte Records lesen wie bisher.
  5. E1-02: zuerst eine Hostprobe (aktiver alter Spielerrecord mit abweichendem `text_hash`). Nur wenn erreichbar, eine gezielte Erkennung in `inputRecordError` vor der Buchung. Kein Vollscan je Zug, kein F12-Vorgriff.
- **Module:** `v4/domain.js`, `v4/living.js`, `host.js`, `validate.js`, `tools/replay/mechanical_invariants.mjs`; Reducer in `growth.js`/`state.js` nur lesend.
- **Zu erhalten:**
  - kein Fold-Stopp bei wirkungsloser Wiederholung (ENT-340);
  - M3′/M4′/M5 und die User22-M6-Korrekturen;
  - Regenerate ohne Modellaufruf;
  - Swipe zurück bytegleich;
  - erworbene Gutschrift bleibt bei Fremdräumung (ENT-344/350).
- **Abhängigkeit:** keine; Grundlage für K2/K3.
- **Abnahme:**
  - Je Ursache Rot/Grün.
  - Hostrevision (Edit, Swipe, Regenerate) vor und nach der Folgeaktion mit Präfix-Fold für: Clear nach Reset, Lernabschluss mit entferntem Handbuch, Attributvergabe vor Kampfbeginn, Vertragswiederanlage nach Annahme.
  - `scanChat`/`validateState` leer.
  - Korpus der 44 Chats ohne neuen Verstoß.

### K2 – Besitzautorität und Gegenstandsidentität (A · M · Grundlage des P1-Punkts C.4)

- **Ursache:** Ein autorisierter TAKE-Schritt wird an mehreren Stellen unterschiedlich gelesen:
  - `useItem`-Fallback (`takenByStep`);
  - `objectNew`/`objectMove`;
  - der frühe Ankerpfad `bindReported`.

  Geprüft werden nur „irgendein TAKE“, ein Name oder ein Halter. Konkrete Schrittidentität, aktuelle Besitzlage, Behälterzustand und Menge fehlen.
- **Befunde:**
  - E5-01/02, E9-03/C.2 und GR1 OBJEKT_ZWEITES_STUECK (Belegform);
  - E12-01 (TAKE-Teil von C.4);
  - §9 Nr. 26/27 (Frage E2), S5 (RS).
- **Änderung:** Ein Leser „autorisierter Besitzwechsel dieses Zuges“. Er bindet TAKE-Index und -Name (`auth.take`, `takeNames`), Objekt-ID, Quelle bzw. Halter, Behälterzustand und Menge. Er wird aus den vorhandenen Daten von `commands.js`/`world.js` gebildet, ohne neues Event und ohne zweiten Resolver. Ihn nutzen:
  - `useItem` (aktueller Halter vor Verbrauch, Menge);
  - `objectNew`/`objectMove` (E2-A: belegte getrennte Quelle/Identität oder tatsächliche Mehrmenge; bloße höhere gemeldete Menge ist kein Bestand; eigenständig belegtes Geschenk auch neben unabhängigem TAKE zulässig, nicht als TAKE-/USE-Autorisierung);
  - `bindReported` (nur der TAKE, der diese Sache meint; geschlossener Behälter verweigert; Fund ≠ Besitz: ohne passenden TAKE bleibt sie gefunden, nicht genommen).
- **Module:** `v4/commands.js` (`useItem`, TAKE-Handler), `v4/world.js` (`objectNew`, `objectMove`, `bindReported`), `v4/anchors.js` (nur Aufruf).
- **Zu erhalten:**
  - mehrere echte TAKE im selben Zug;
  - freiwillige Geschenke;
  - legitimes zweites Stück (kein pauschales Namensverbot);
  - Kaufware ist kein TAKE (GR1);
  - Leiche am gemeinsamen Ort (S5);
  - Aufnahme der Ankersache im selben oder späteren Zug;
  - kein Duplikat oder Respawn bei Revision.
- **Abhängigkeit:** K1; Frage E2.
- **Abnahme:**
  - Rot/Grün für: zwei bedingte USE desselben Fallback-Objekts; fremder TAKE („a copper coin“) bindet nicht das Messingsiegel; Siegel in verschlossener Truhe; gleiche Laterne „at his belt“ ohne neue Quelle; Tischfund doppelt im selben Reply.
  - Schutz: Leiche im Kampf und außerhalb; Messer beim Schmied; Wrens Tasche.
  - Je eine Hostprobe mit Swipe und Regenerate.

### K3 – Questanker, Zielerfüllung, Partyarbeit, Abrechnung und Startbrett (A · M · P1 C.4)

- **Ursache:** Vertrag v2 prüft Verfügbarkeit, Identität und Zeitpunkt jeweils an einem anderen Ort als der Buchung, für die sie gelten.
- **Befunde:**
  - E12-01 (Ankerteil, mit K2), E12-02, E12-03, E12-04, E12-06/C.5, E12-07;
  - S14 (T02);
  - GR2-Schutzfälle: getragene Teilabrechnung, Gildenkandidat, Geschwisterort, `q.ready`-Notiz, `q.clear`-Fold.
- **Änderungen:**
  1. `guild.js acceptContract`: derselbe Verfügbarkeitsleser wie `variableListingWhy`. Ist die Sache inzwischen abgegeben, zerstört oder verbraucht, ist die Annahme nicht möglich; das Listing wird über `listingsGone` zurückgezogen. Kein Materialisieren, kein pauschaler Fehlschlag bei Verkauf.
  2. `anchors.js findAnchor/establishAnchorEvents`: Explizite Identität geht vor Name+Art+Ort. Abweichende Spezifikation oder fremder Eigentümer verschmilzt nicht. Bei Brettvalidierung greift die Ersatzjagd, sonst eine nachvollziehbare Ablehnung.
  3. `world.js` Partyarbeit: `recordWork` mit den Mitgliedern, die zur Zeit der Zielposition (Latch, `scene.moved`) anwesend, lebend und mitwirkend waren. Spätere Abgabe ändert sie nicht; erworbene Ansprüche bleiben.
  4. `world.js:3827–3863` Abgabe: bei Hallenankunft dieselbe Abrechnungsprüfung wie `contractSettlement` am autorisierten Abgabezeitpunkt. Spätere Leistung legitimiert keine frühere Abgabe; keine automatische Zahlung; O4-C unverändert.
  5. READY-Anzeige (`slipMarks`) aus dem aktuellen Zustand, die Historie bleibt (E12-07).
  6. S14/GPT-282-04: `boardQuotaError` verlangt `introHunt` auf dem ersten Brett der Kampagne, auch im offenen Profil. Tatsächlich gültigen Anfängerauftrag über vorhandene geeignete Ersatzmöglichkeiten bzw. einen eng begrenzten regelkonformen Ersatzpfad sicherstellen, auch wenn Generatorantwort und `fallback_hunt` ungeeignet sind. Eine bloße Ablehnung erfüllt die Garantie nicht. Habitat-, Konflikt-, Brett- und Wissensprüfung erhalten, keine zusätzlichen regulären Modellaufrufe, spätere Bretter unverändert. Grenze offenlegen, falls nur ein größerer Umbau die Garantie erreichen würde.
- **Module:** `v4/guild.js`, `v4/anchors.js`, `v4/objectives.js`, `v4/world.js`, `v4/contract_terms.js`; `party_rewards.js` nur lesend.
- **Zu erhalten:**
  - ENT-121 (Hälfte vom tatsächlich Gezahlten);
  - GR2 Nr. 1–7 und 20;
  - Teilabrechnung nur auf Wahl oder bei Unmöglichkeit;
  - Ersatzjagd aus derselben Antwort (ENT-117);
  - Brettwissen R1;
  - keine Questfamilie neu.
- **Abhängigkeit:** K1, K2.
- **Abnahme:**
  - Rot/Grün je Änderung.
  - Integrierende Hostkampagne (Erweiterung von `r281_campaign` oder `r281_d1a_acceptance`) mit: Annahme nach anderweitiger Abgabe; gleichnamigem Weltanker; Partywechsel zwischen Ziel und Abgabe; Teilabgabe mit weiterem Ortswechsel im selben Record; Verlust nach READY; neuer Kampagne mit offenem Profil → Einstiegsjagd auf dem ersten Brett auch bei vollständig fehlendem oder ungültigem Einsteigerangebot einschließlich ungeeigneter Ersatzjagd; keine neue L1-Pflicht auf dem zweiten Brett.

### K4 – Soziale und mechanische Autorität (A · M · P1 C.2; S9, S10, S11)

- **Ursache:** Typisierte soziale Meldungen werden auf „Textstelle stammt von der Person“ geprüft, nicht darauf, ob der Inhalt das gemeldete `kind` belegt. Das betrifft Haltung, Meinungswechsel und Pläne.
- **Befunde:**
  - E11-01/C.2 (P1), E11-07/C.3, E11-02, E11-03;
  - E4-03, E4-04, E5-06 (Übergabe tatsächlich erfolgt; Handlungsautorität);
  - Plan-Hörtest-Reihenfolge (GR2 offen);
  - S9, S10, S11; §9 Nr. 32 nur als Schutz.
- **Änderungen:**
  1. `stanceRefusal` (`world.js:810`): Der Beleg muss eine Handlung der Person **als Handelnde** gegen das Ziel zeigen (hostile) bzw. eine nicht verneinte Zusage oder Handlung (ally/stand_down). Passiv-Konstruktionen, beliebige Handlungen und negierte Aussagen genügen nicht. Gebaut über die vorhandenen Sprecher-, Akteurs- und Polaritätsprüfungen in `knowledge.js shownBy`/`spokeBeforeLeaving` (Polarität aus GPT-280-04), nicht über neue Wörter. Bei Unklarheit bleibt die Meldung sozial (`attitude_social`).
  2. `party.js ownChange`/`knowledge.js regard`: Überwindung nur durch eine Gegenfacette **zum selben Sachbezug** (Gegenstand der Notiz), sonst stehen Notizen nebeneinander; `regardTurn` nur dann (S9).
  3. Pläne: Update, Abschluss und Wiederöffnung verlangen dieselbe zulässige Partei bzw. denselben Übermittler wie die Anlage. Hörensagen ist keine feste Zusage. `concrete` ohne gültiges Fenster wird höchstens als Möglichkeit geführt. Beim Moduswechsel zu `habit` kein geerbtes Datum. Hörtest unabhängig von der Delta-Reihenfolge.
  4. S10/GPT-282-03: Ein tatsächlich bedeutsames gemeinsames Ereignis kann einen späteren Ankerbeleg ermöglichen (Typenliste §5.2 als Kandidaten, nicht als automatischer ausreichender Gewohnheitsbeleg). Persönlichkeitsentwicklung von echter Begegnung, insbesondere Händlerbegegnung, trennen. Nicht durch Zeit allein, kein neuer Anker allein durch Routinekampf.
  5. `spokeBeforeLeaving`, `invitationShare`, giftFree: sachfremde Zitate und verkürzte Quoten bestätigen nichts; Geldübergabe nur bei vollzogener, nicht verneinter Handlung.
- **Module:** `v4/world.js`, `knowledge.js`, `party.js`, `threads.js`, `state.js`, `v4/party_actions.js`, `v4/finance_evidence.js`/`economy.js` (nur Übergabeklausel).
- **Zu erhalten:**
  - echte Feindschaft durch Taten;
  - Drohung bleibt abgelehnt;
  - `attackCommitted` unverändert;
  - ENT-143, GR2 Nr. 11/13/14/16;
  - 60:40 verworfen, dann 50:50 bleibt Einladung (K2 .279);
  - Partymitglied: die Partei entscheidet die Seite (§9 Nr. 32);
  - F12 `changed` typisiert;
  - kein Prosa-Classifier.
- **Abhängigkeit:** keine. Sie ist inhaltlich an K5 gekoppelt (Sprecher- und Personenerkennung).
- **Abnahme:**
  - Integrierend Parser → World → Fold → Envelope/`sideOf` im Folgezug für „Maren folded her arms“ (hostile), „Maren was struck by Alaric“, „I will not fight for you“ (ally): keine Kampfhaltung. Schutz: Maren schlägt zu → hostile.
  - S9: Zweifel an der Bezahlung, danach Vertrauen in Kräuterwissen → gleicher Schlüssel.
  - S10: Begleiter ohne Trennung, bedeutsamer gemeinsamer Kampf mit belegter Entwicklung → Anker möglich; Routinekampf ohne Gewohnheitsbeleg und Zeitablauf allein nicht. S13: kein Preisreset allein durch Entwicklungsmöglichkeit.
  - Plan: Absage durch falsche Partei abgelehnt.

### K5 – Personenidentität und Wissensprojektion (A · M; Frage E1)

- **Ursache:** Die Identitätsbindung (Resolver, Rückkehr, `distinct_from`) und die perspektivische Projektion (wer was weiß) laufen noch über mehrere Lesarten. `makeResolver`/`idOf` wählt vor `resolvePersonRef` den ersten Treffer. Projektionen lesen die Weltwahrheit statt der Spielerperspektive.
- **Befunde:**
  - E9-01/02, §9 Nr. 25/28/49 (E1);
  - E8-05, E10-03/C.1;
  - E4-01/02, E12-05;
  - GR1 `person.named` per ID;
  - Sprecher ≤ 3 Buchstaben (Etappe 11, gemeinsam mit K11).
- **Änderungen:**
  1. Mehrdeutigkeit bleibt bis zur endgültigen Buchung (Fact, Enter, Leave, Memory). `makeResolver` nutzt dieselbe Entscheidung wie `resolvePersonRef`; `ref` = voller Name wird gegen `distinct_from` geprüft. Keine dritte Person bei Unsicherheit. Namensvettern nach E1-B: mehrere explizit ausgeschlossene plausible Kandidaten, nur bei belegter vollständiger Abgrenzung Neuanlage, sonst Mehrdeutigkeit mit allen Kandidaten. Bestehende Einzel-ID für eindeutige Fälle erhalten.
  2. `knownAs`, `whereLines`, `witnessed`, `propText`: nur die kanonische Identitäts- und Wissensprojektion (bekannter Name oder Spielerlabel, letzter belegter Ort statt aktuelle Weltposition, nur gewusste Fakten). Verborgenes Weltwissen bleibt als solches markiert.
  3. `pcNameRecipients`: Pronomen behält die `quiet`-Grenze; ein Dokument nur bei Bezug auf dieselbe Mitteilung.
  4. Gildenbericht nur an `deskStaff` bzw. tatsächliche Empfänger mit sachlichem Bezug.
  5. `person.named` per ID schreibt `known_name` nur mit Quelle.
- **Module:** `identity.js`, `v4/world.js` (`idOf`, `person.named`), `v4/hint_slot.js` (`knownAs`), `context.js` (`whereLines`, `witnessed`), `knowledge.js`, `v4/guild.js:751ff`.
- **Zu erhalten:**
  - GR1 KURZNAME/NAMENSWISSEN;
  - Rückkehr User22 Dole/Embla;
  - Nr. 12;
  - P/X dürfen technische Welt-IDs binden;
  - kein neues Aliasregister;
  - Mithören über normale Wissenswege.
- **Abhängigkeit:** Frage E1.
- **Abnahme:**
  - zwei Dole Merrow (beide anwesend, beide abwesend);
  - Replay `b18-rogue#366` (Tam) nach E1;
  - Maren Black ohne bekannten Namen → kein Name im Hinweis;
  - Doran am aktuellen geheimen Ort → letzter belegter Ort;
  - Flüstern per Pronomen;
  - Menü statt Zettel;
  - Schreiber und unbeteiligter Abenteurer in der Halle.

### K6 – Handel: Positionen, Zahlen, Verbindlichkeit und eine Projektion (A · M; S13)

- **Ursache:** Buchungsgrenze und Projektion lesen Handelspositionen unterschiedlich. Die Auswahl wertet spätere oder fremde Verkäufe mit. Eine Neubepreisung kennt weder Positionsidentität noch Begegnung.
- **Befunde:**
  - E5-03/08, E5-04, E5-05, E5-07;
  - E8-02 (Rest), E9-06 (Rest), GR2 Nr. 19 (anderweitig verschwundenes Los);
  - S13; RS ENT-354/355/359/360/361.
- **Änderungen:**
  1. `tradeTarget` wertet nur Verkäufe derselben Gegenpartei bis zur nächsten Buchungsgrenze bzw. zum nächsten Halt aus. `acceptanceWhy` nimmt mehrere Zeilen-IDs nur bei vom Spieler genannter Auswahl oder einem Paket mit Gesamtpreis an.
  2. Begleiterbestand: Vor dem Eventstapel werden alle Mengen je Halter und Vorlage aggregiert; Überdeckung wird abgelehnt.
  3. `coinEvidence`: Unvollständige oder nicht sichere Beträge (Tausender-Komposita, Vorzeichen, über `MAX_SAFE_INTEGER`) sind „unklar“, nie eine Teilzahl.
  4. Neubepreisung (`world.js:4357ff`): Unveränderte Positionen behalten ID und `sold`. Innerhalb derselben tatsächlichen Händlerbegegnung (S13) keine willkürliche Neubepreisung offener Positionen. Eine echte spätere Begegnung darf neu bepreisen; eine neue Anker-/Entwicklungsmöglichkeit allein nicht (GPT-282-03). Wirksam ausgehandelte Preisänderungen bleiben möglich.
  5. Eine Projektion für N/P/X/HUD aus denselben Daten: `max_cp` vor `any_price` (`context.js:922`), Paket nur bei Gesamtgebot, veraltetes Gebot ausgeblendet, `binding:false`/Bedingung sichtbar, verschwundenes Los nicht als volles Los.
- **Module:** `v4/commands.js` (`tradeTarget`, `bookPurchase`), `v4/trade.js`, `v4/world.js` (Angebote), `economy.js`, `v4/catalog.js`, `v4/interpret.js`, `context.js`.
- **Zu erhalten:**
  - closeLines und Restpreis (GR1);
  - Teilkauf und Restanzeige (GR2 Nr. 19);
  - HUD-Kauf;
  - Preisgrenze U4;
  - „a silver and a half“ = 15 cp;
  - kein Engine-Shop, kein Zeitlimit, keine Lagerwirtschaft.
- **Abhängigkeit:** K2 (Besitz); bei der Begegnungsgrenze lose mit K4/`state.social`.
- **Abnahme:**
  - GPT-Proben Paket 2 Fangs + 2 Hides (späterer Händler, nach GO);
  - „Deal, I'll take it“ bei drei Zeilen;
  - Pfeile 2+2 bei Bestand 3;
  - „two thousand five hundred copper“;
  - Wasserflasche 3/9 + Brot;
  - willkürliche Preiserhöhung im Gespräch abgelehnt, nach echter späterer Begegnung erlaubt, bei fortlaufendem Kontakt kein automatischer Preisreset durch Zeitablauf oder Ankerentwicklung;
  - Katalog, TRADE HERE NOW und HUD gleich.

### K7 – Ausrüstungsprofile und konkrete Stücke (A · S–M; S6, S7, S8-Rest)

- **Ursache:** Die Profilpfade ersetzen konkrete Identität durch Vorlage oder Namen. Für NPC-Waffen gilt eine andere Wertetabelle.
- **Befunde:** E6-01, E6-02/05, E6-03, E6-04, E6-W2; §9 Nr. 12; S6, S7, S8-Rest (gehaltene Objekte beim Materialisieren).
- **Änderungen:**
  1. `heldWeapon`: Rang, Qualität und Wert aus dem Text bzw. dem gehaltenen Objekt bleiben erhalten; dieselbe Tabelle (`balance`) wie für den Spieler (S6). Ungerangte Waffenart bei Erstausstattung eines Abenteurers → `starterPiece` der Art im eigenen Rang (S7).
  2. Gehaltenes konkretes Objekt beim Materialisieren zählt als etablierte Ausrüstung (S8-Rest).
  3. equip/unequip: Konkrete Objekte behalten ID, `source` und `delivery_origin` (kein Vorlagentausch). `use:tool` ohne `profile:null` wird nicht über den Vorlagennamen ausrüstbar.
  4. Verkauf eines getragenen Stücks nur mit Ablegen im selben Eventstapel, sonst verweigert. Keine ungefragte Entwaffnung.
  5. `proceeds` bei objektgebundener Beute vermerken.
  6. I3-Rest: `equipment: null` mit Waffenwort im Namen.
- **Module:** `engine.js`, `v4/items.js`, `v4/commands.js` (equip, `:2106`), `party.js`, `v4/loot.js`, `surrender.js`, `npcgen.js` (nur Übernahme).
- **Zu erhalten:**
  - B7 (Rang des Stücks, nie des Trägers);
  - Kreaturwaffen F;
  - nur einmal beim ersten `sheet_set`;
  - kein Aufwerten;
  - D+ gesperrt;
  - E-Qualitätsgewichte 10/60/25/5/0;
  - keine neue Balance außer der Tabellenangleichung (S6).
- **Abhängigkeit:** K2.
- **Abnahme:**
  - „fine E-Rank long sword“ bleibt E/fine/ATK20/Wert350;
  - F-Gegner mit „fine sword“ hat ATK wie Marktware (Balancegegenprobe in einem kleinen Kampf);
  - E-Abenteurerin mit „a sword“ → E-Langschwert;
  - mit „her grandfather's rusty sword“ → etabliertes Stück;
  - Starterdolch equip/unequip behält ID;
  - Begleiterschwert-Verkauf ohne Ablegen abgelehnt.

### K8 – Reisechronologie, Dungeon-Roster und Ankunftskette (A · M–L)

- **Ursache:** Halt, Ankunft und Start werden je Leser aus verschiedenen Teilen der Antwort gebildet. Es fehlt eine gemeinsame, geordnete Liste tatsächlich autorisierter Schritte samt Halt. Dazu kommen das lokale Roster und die Projektion der Siedlungszeile.
- **Befunde:**
  - E2-01/02, E2-03 (Rest), E2-04, E2-05;
  - E3-03, E3-04, E8-04;
  - E13-01/02 (`characterOccasion`, `arrivalPeople`);
  - Schutzfälle: ENT-347 per Name, Raum mit offener Begegnung, `ownFled`/LEVEL-Zyklus.
- **Änderungen:**
  1. Eine Schritt- und Haltidentität je Antwort, als Erweiterung des vorhandenen `leg`, keine zweite Geometrie. Lesen sie: `reachedBefore` (frühere Ankunft vs. Rückkehr nach Halt), `road_halt` (`forcedHere` vor der Prüfung), Dungeon-GO mit Begegnung am Endpunkt als Halt, `viaStop`, `startOf` (bestätigter Start), `companions`/`arrive`, `bookRoadTime` (nur ausgeführte Schritte).
  2. Bei nicht erreichtem Start entsteht weder eine Gruppe am falschen Ort noch ein Unterwegspunkt.
  3. Reservierte Begegnung an die erreichte Instanz binden, auch in besuchter Sektion nach Reset (E3-04).
  4. ENCOUNTER STANDING HERE und DUNGEON AHEAD rendern nur `openEncountersAt` dieser Stelle.
  5. `characterOccasion` und `arrivalPeople` lesen die geordneten autorisierten Ankunftsschritte (inklusive `journey.continue`). Halt und Verweigerung gelten in ihrer Reihenfolge; höchstens eine Zeile.
- **Module:** `v4/world.js` (`leg`, `reachedBefore`, `bookLegPoint`, `companions`, `arrive`), `v4/pulse.js`, `v4/commands.js` (`stepCompany`), `v4/living.js` (Roster/Reservierung), `context.js`, `v4/settlement.js`.
- **Zu erhalten:**
  - GPT-280-01/02, ENT-311/313;
  - Return Stone versetzt nur Alaric;
  - Wegreihenfolge B3;
  - echte externe Weltfolgen;
  - Escort/Delivery-Gruppe;
  - kein Pflichtturn je Raum;
  - Nr. 15 (höchstens zwei Anlasszeilen).
- **Abhängigkeit:** K1.
- **Abnahme:**
  - GO/GO mit Halt dazwischen;
  - zwei Arrive-Deltas nach erster Gefahr;
  - gemeinsam → allein auf derselben Straße;
  - Dungeon-GO auf Begegnungsraum;
  - Reset mit bekannter Sektion ohne `creature.new`;
  - Roster A/B/C/expired (nur A);
  - Blackgate über `journey.continue`;
  - Rundreise B→A;
  - Halt vor bzw. nach B;
  - je Fall Swipe und Regenerate.

### K9 – Kampf: Zielwahl und Sprint (A · M; S1, S2, GPT-282-01/02, S3/S4 als Schutz)

- **Ursache:** Ein Kiting-Gegenmittel fehlt. Die Ausweichregel für unerreichbare Angreifer (.279 K3) gilt für alle Akteure gleich.
- **Befunde:** S1, S2 (User22 U2/U3, KAMPF-09/10); E4-05/B.9 als Schutzprobe.
- **Änderungen:**
  1. Neue Aktion `sprint`: zwei legale Bandschritte sowohl auf der Partylinie (`stepLine`) als auch in der bestehenden relativen Solokampfgeometrie. Beide Schritte vor dem Commit auf Legalität prüfen; kein Angriff, keine weitere Aktion, keine unbeabsichtigte Flucht oder Teilbuchung bei illegalem Sprint.
     - Spieler: HUD und Befehl; Planner-Vokabular `move` mit Sprint-Kennung oder eigener Art, voraussichtlich cmd-1.11/plan-c0.4.
     - Begleiter: Taktik und Entwurf.
     - Gegner: Entscheidung „verfolgen“, wenn das Ziel mit einem Schritt unerreichbar ist.
  2. `lineTarget`: Taktisch intelligente Akteure dürfen einen gefährlichen Fernangreifer gezielt verfolgen, auch wenn ein anderes Ziel erreichbar ist. `fixed.sapient` allein erfasst in .281 keine Kreatur; geeignete bestehende Kampf-/Profilmerkmale nutzen (Goblin Chief als tatsächlicher User22-Fall), ohne die Sapienz-, Lore- oder Gewaltarchitektur zu ändern. Keine Pflichtverfolgung; instinktive Kreaturen behalten die Erreichbarkeitsregel. Erklärte Ziele und Schutzziele haben weiter Vorrang.
  3. Statische Vorprüfung: beide vorhandenen Geometrien getrennt erhalten (GPT-282-01). Zeigt sich bei der Umsetzung doch größerer Architekturbedarf, wird der konkrete Umfang vor dem Bau vorgelegt, nicht eigenmächtig vereinfacht oder ausgeweitet.
- **Module:** `combat.js` (`npcTurn`, `moveAction`, `pcAction`), `party_line.js`, `v4/group_combat.js`, `content/commands.json`, `v4/planner.js`, `action_input.js`, `ui/model` (Aktionsentwurf).
- **Zu erhalten:**
  - S3 (keine Bindung, kein Abfangen, keine Gelegenheitsangriffe);
  - S4 (Flucht und Malus unverändert);
  - First Strike bleibt abgeschafft;
  - Legalität und Deckung;
  - GPT-280-05/06 (Band/Ziel, Führung je Option);
  - Simulation .279 K3 als Orientierung.
- **Abhängigkeit:** keine.
- **Abnahme:**
  - Kleine Kampfgegenproben (keine umfassende Simulation):
    - Magier auf LONG gegen Banditenführer und gegen den Goblin Chief (User22) mit Begleiter in Reichweite → gezielte Verfolgung ist taktisch möglich; kein Zwang zur Verfolgung jedes Magiers;
    - Wolf greift den Erreichbaren an;
    - Spieler-Sprint weg von einem Nahkämpfer in Solo- und Gruppenkampf: zwei legale Schritte, kein Angriff und keine weitere Aktion; keine Teilbuchung bei illegalem zweiten Schritt, kein Verlassen des Kampfes;
    - Sprint an der Kante abgelehnt;
    - Fliehen unverändert.
  - Eine Kiting-Probe (Magier vs. intelligenter Nahkämpfer über drei Runden) ohne dominante Endlosschleife.
  - Schutzprobe E4-05.

### K10 – Lernen und Quellenbindung (A-klein · S)

- **Befunde:** E7-01/03, E7-02 (Rest), §9 Nr. 17; E7-06 (B-Anteil); Gegenprobe `b16-rogue-sale#71`; S12/S15 als Schutz.
- **Änderungen:**
  1. Gleichwertigkeit berücksichtigt die primäre Disziplin bzw. die skalierende Eigenschaft. Die Signatur für Skill-Deduplizierung bleibt unverändert; es gibt eine eigene Vergleichsfunktion.
  2. Ein Lehrerersatz nur mit gebuchter Lektion **dieses Ziels** (konkrete Technik).
  3. Ausdrücklich gewählte andere Quelle bei offenem Ziel: wird sie nicht übernommen, folgt Klärung ohne Lernzeit, kein stilles Weiterlernen am Original.
  4. HUD-Abandon-Beschriftung mit Technik, Rang, Disziplin und LP.
- **Module:** `v4/growth.js`, `v4/commands.js` (Weiche), `ui/view` (Abandon-Dialog).
- **Abnahme:**
  - Ward INT vs. WIL abgelehnt;
  - Fire Bolt gekauft, Ward ohne Lehrerersatz;
  - falsches Handbuch gewählt → Klärung;
  - zwei Ward-Ziele unterscheidbar;
  - Kauf + Lesen im selben Zug mit alter Planner-Antwort klein nachstellen; nur bei bestätigtem Fehler korrigieren.

### K11 – Kontextschutz und Kataloge (A · M)

- **Ursache:** `packPlan` schützt gebaute P-Abschnitte. Fakten, die schon vor dem Packen entfallen, und gekürzte Karten nach der Auswahl werden nicht erkannt.
- **Befunde:** E8-01/03/07, E8-06, E9-04, E9-05 (Rest); GPT-GR1 C.3 (`known:false` als Kandidat); GR1 Ortsbuch „the Pewter“; Tam (≤ 3 Buchstaben).
- **Änderungen:**
  1. Mechanisch relevante Fakten (aktuelle Eingänge im Korrekturblock, `item`-Flag bei relevantem Besitz, harte Fakten, aktive Questdaten im NPC-Kampf, Trade-Regel) werden vor der Erzeugung als Pflicht erkannt; Entfälle mit Grund.
  2. Kappen werden je Quelle als echte Grenze oder Richtwert gekennzeichnet.
  3. Bei nicht lieferbarer Vollkarte entsteht eine kurze Ersatzstufe mit ID, Abwesenheit und notwendigen Lern-, Besitz- und Rollenmerkmalen.
  4. Verzeichnisschutz ohne Mindestnamenslänge für ausdrücklich gebundene Referenzen; offene Lernquelle und aktive Lieferziele geschützt, mitsamt Ahnenkette.
  5. Widerlegte Orte (`known:false`) sind keine Kandidaten.
  6. Ortsbuch: `{new}` mit gelistetem Label → bestehende ID.
- **Module:** `context.js`, `context_sources.js`, `v4/catalog.js`, `v4/place_book.js`, `v4/interpret.js`.
- **Zu erhalten:**
  - Budget 2.400 und Regelkontingent 800;
  - Kappen PLACES 24, ANCESTRY 24, OBJECTS 16, QUESTS 6, PRESENT 12;
  - Schalter aus bytegleich;
  - V3-Budget;
  - kein Wiederaufbau paralleler Kanäle;
  - kein neues Aliasregister.
- **Abnahme:**
  - Originalproben 6 Eingänge → 6;
  - „I study the Primer of Ward“ → `item` true;
  - S-roster 405 bei flex 400 mit Diagnose;
  - 25 present gegen Kappe 12;
  - Tam als NOT HERE;
  - „I study my primer“ bindet Technikprofil;
  - Old Ferry als Lieferziel;
  - widerlegter Ort;
  - Pewter;
  - `r281_context_*` und M-Sem 86/86 unverändert;
  - Offline-Messung auf den 1.070 Zügen ohne neue Überläufe.

### K12 – Hinweisplatz, PULSE-Motive, Siedlungsidentität (B; Teil A-klein · S–M; Frage E3 nur für 12c)

- **12a, Hinweisplatz:** E10-01, E10-02, E11-04 Rest, E11-05, E11-06; Schutz E11-W3, Panelpfad (GR2).
  - Die Sperre gilt nur bei tatsächlich ausgelieferter Gelegenheit. Auswahl, Lieferung und Nutzung werden getrennt erfasst, revisionsstabil an der vorhandenen Requestgrenze.
  - Versionsschlüssel aus fachlicher Entwicklung statt `updated.turn`: Eine neu verhandelte Absprache mit geänderten typisierten Bedingungen ist eine neue Version (ENT-92), Umformulierung nicht.
  - Freie Kandidaten vor Planpräferenz.
  - Eine gemeinsame Gesprächspartnererkennung (`interlocutorScores`).
- **12b, PULSE-Motive:** E10-04 (**A-klein**), E10-05, E10-06.
  - Population aus totem oder historischem Einzelwesen → neutrales Motiv statt „harmless … do not attack“.
  - `motifOf` gibt `null`, wenn kein Vorfall eindeutig zuordenbar ist.
  - `motifLine` nur bei maßgeblichem Zusammenhang.
- **12c, Startstadt (E3-C bestätigt):** einmalige kompakte Startvorstellung mit Spezialität, Wahrzeichen und Brauch, ohne Erstbesuchsbehauptung und ohne neuen Besuchszähler; danach Kurzform bei Wiederkehr. Lorebook #47–49 nur bei direkten Widersprüchen angleichen.
- **Module:** `v4/hint_slot.js`, `threads.js`, `v4/turn.js`, `state.js` (`outcome.recorded`), `v4/pulse.js`, `context.js`, `v4/settlement.js`.
- **Zu erhalten:** Nr. 8/9/10/12/15; ein Würfel; Chance, Art und PULSE-Verteilung; kein Pflichtsockel; kein Zusatzaufruf; Schalter `hintSlot`.
- **Abnahme:**
  - Budgetentfall → keine Sperre;
  - unverändertes mystery-Update @1 bleibt gesperrt;
  - identische Dankesnotiz ebenso;
  - Maren gesperrt → Dole angeboten;
  - „I nod“ mit zwei Personen;
  - toter Eber → neutral;
  - Ankunft mit Market Square ohne Vorfall → kein Motiv;
  - Swipe und Regenerate gleich.

### K13 – Kleine Restpunkte und Dokumentation (B · XS–S)

- **Bereinigung:**
  - `FITS.danger` unerreichbar;
  - Importzyklus `anchors.js` → `contract_terms.js` auflösen (kein TDZ beim Erstimport);
  - Prüfer liest alte Array-Einladungsschlüssel;
  - `agenda` doppelt bei `contextPlan` aus.
- **Dokumentation und Text:**
  - Notiz delta-1.20 (Auflösung mit Beleg);
  - `quest.close`-Text in `deltas.json` (Vertrag v2 ohne failed);
  - Kommentar `engine.js:542` (S8).
- **UI:** „Zum Ziel“ für den Ankerort eines Vertrags v2 im Auftragsbereich (ST281-B1, aus `questsModel.target`).

---

## 5. Ursprüngliche Entscheidungsvorlage (E1–E3 inzwischen entschieden)

### 5.1 Zur Entscheidung vorgelegt (historische Varianten)

Die ursprünglichen Varianten bleiben als Entscheidungsbelege erhalten. Verbindlich sind die bestätigten Varianten und Präzisierungen in §9; insbesondere ist die ursprüngliche Geschenk-Einschränkung bei E2-A nicht die endgültige Regel.

**E1 – Neuer gleichnamiger Rufname bei zwei bekannten Namensvettern (`distinct_from`; §9 Nr. 49, Nr. 28; Paket K5).**

**Lage:** Alaric kennt Tam Weldon und Tam Breech. Der Extractor meldet einen neuen „Tam“ mit `distinct_from: tam_weldon`. Heute bleibt das mehrdeutig (`npc_identity`), die Korrekturzeile empfiehlt aber gerade `distinct_from`. Das ist ein Widerspruch zwischen Engine und eigener Korrekturanweisung (Replay `b18-rogue#366`).

| Variante | Inhalt | Vorteile | Nachteile |
|---|---|---|---|
| A | `distinct_from` gilt als Neulingserklärung gegen **alle** Treffer | kein Vertragswechsel; Korrekturzeile stimmt sofort | Ein zurückkehrender Tam Breech würde als dritter Tam angelegt (Duplikat, gegen ENT-333, „keine dritte Person bei Unsicherheit“) |
| **B (empfohlen)** | `distinct_from` darf mehrere IDs tragen. Neuling nur, wenn alle gleichnamigen Bekannten ausgeschlossen sind; sonst bleibt es mehrdeutig. Die Korrekturzeile nennt alle Kandidaten. | Erhält legitime Mehrdeutigkeit **und** ermöglicht echte Neulinge; deckt sich mit GPT-GR1 B.3 und ENT-323/333 | kleine Vertragsänderung (delta-1.21, Extractor-Notiz); ältere Antworten mit Einzel-ID bleiben bei zwei Kandidaten mehrdeutig |
| C | so belassen, nur die Korrekturzeile ändern (bei mehreren Kandidaten nicht `distinct_from` empfehlen, sondern klären) | kein Code im Resolver | Ein echter dritter Tam ist dann im Spiel praktisch nicht anlegbar |

**Empfehlung B:** Sie ist die einzige Variante, die weder Duplikate erzeugt noch legitime Namensvettern verhindert. Der Aufwand ist klein (Schema-Array, eine Schleife im Resolver, Korrekturtext).

**E2 – Herkunftsbeleg neuer Gegenstände: Ort ohne Behälter und Geschenk unter TAKE (§9 Nr. 26, 27; GPT-GR1 C.2; Paket K2).**

**Lage:**
- Ein zweites gleichnamiges Stück am **Ort ohne Behälter** wird heute abgelehnt; bei Personen genügt seit GR1 `handedOn`, was GPT für zu schwach hält.
- Ein Geschenk als `object.new` an Alaric im TAKE-Zug ist nicht von einer TAKE-Ankunft unterscheidbar.
- K2 braucht eine einheitliche Regel.

| Variante | Inhalt | Vorteile | Nachteile |
|---|---|---|---|
| **A (empfohlen)** | Ohne neues Feld: ein weiteres Stück nur mit **eigener Quelle** (anderer Halter, anderer Behälter `in`, anderer Ort) **oder ausdrücklicher Mehrmenge** (`qty` > 1 bzw. Mengenwort im Objekt). Sonst gilt es als dasselbe Stück. Gleiche Regel für Personen und Orte. Geschenke an Alaric bleiben unter TAKE nur gültig, wenn sie dem autorisierten Schritt zugeordnet sind (K2); ein freies Geschenk außerhalb eines TAKE läuft wie bisher über GIVE. | keine Vertragsänderung, keine Modellabhängigkeit; schließt die GPT-Restfälle (Laterne „at his belt“, doppelter Tischfund) | Ein zweites Stück, das die Erzählung nur beschreibend („another lantern“) ohne Menge meldet, bleibt abgelehnt (konservativ, korrigierbar per Korrekturzeile) |
| B | typisiertes Herkunftsfeld an `object.new` (`origin: found / handed / made / bought`) | eindeutige Herkunft auch für Geschenke | delta-Vertragsänderung; Modell muss es liefern; ohne Feld derselbe Rückfall wie A |
| C | `in` am Ort als Pflichtquelle für jedes zweite Stück öffnen (Vokabular erweitern) | einfach | lässt bloß verschiedene Behälterworte als Beleg zu, kein echter Identitätsbeleg |

**Empfehlung A:** Sie erfüllt ENT-333 („kein Namensverbot, aber Identitätsbeleg“) mit vorhandenen Daten. B kann nach der natürlichen Abnahme folgen, falls A dort Fehlablehnungen zeigt.

**E3 – Startstadt beim Kampagnenstart und Lorebook #47–49 (§9 Nr. 40, 41; GPT-GR2 D; nur für K12c, Kategorie B).**

**Lage:** Die Startstadt gilt als besucht und erhält nur die Kurzform. Specialty, purpose, Druck-Saat und Haltung erreichen den Erzähler nie, auch nicht das Aal-Gegengewicht aus ENT-202. Eine volle Zeile widerspräche dem Lorebook #47–49 („local details remain open“) direkt.

| Variante | Inhalt | Vorteile | Nachteile |
|---|---|---|---|
| A | so belassen (Kurzform) | kein Eingriff, kein Lorebook-Konflikt | Eigenart der Startstädte bleibt im ersten Eindruck unsichtbar |
| B | volle Erstbesuchszeile im ersten Story-Zug, Lorebook #47–49 gleichzeitig anpassen | volle Wirkung | „first visit“-Formulierung ist falsch für Einheimische; Lorebookänderung nötig |
| **C (empfohlen)** | einmalige **kompakte Startvorstellung** im ersten Story-Zug (specialty, landmark, custom; ohne „first visit“; kein neuer Besuchszähler), danach Kurzform; Lorebook #47–49 nur dort angleichen, wo es der Zeile direkt widerspricht | Eigenart sichtbar, korrekte Perspektive, kleiner Eingriff | kleine Content-/Lorebook-Änderung |

**Empfehlung C** (wie GPT-GR2 D). Ohne Entscheidung bleibt A, und K12c entfällt. Das blockiert kein A-Paket.

### 5.2 Bewusst nicht als Frage gestellt (innerhalb des Kanons entschieden)

| Punkt | Festlegung für .282 | Grundlage |
|---|---|---|
| §9 Nr. 44: vestierte Hälfte, Vertrag endet ohne Zahlung | Kein Schuldanspruch, Hälfte von 0 | ENT-121 O5-C (Hälfte des tatsächlich Gezahlten; GR2 Nr. 1) |
| §9 Nr. 45: neu verhandelte offene Absprache | Neue Version nur bei geänderten typisierten Bedingungen (Ort, Zeit, Partei, Gegenleistung), nicht bei Umformulierung | ENT-92 („neue relevante Entwicklung darf neuen Anlass bilden“) |
| S10: „bedeutsame gemeinsame Erfahrung“ | Feste, typisierte Ereignisse, die beide betreffen (siehe unten). Keine Prosa, kein Zeitablauf, keine erste Reaktion. Die Liste ist im Code geschlossen und registriert. | S10-B, ENT-136, D3/D13 |
| S13: Verhandlung | Eine vom Spieler angestoßene Preissenkung bleibt in derselben Begegnung zulässig; eine einseitige Erhöhung offener Positionen nicht | S13-B („kein willkürlicher Preiswechsel“) |
| S1: „gefährlicher Fernkämpfer“ | Hat diesen Akteur in dieser Begegnung aus Fernreichweite getroffen bzw. bedroht ihn mit Fernaktion; „intelligent“ = vorhandenes `sapient` | S1-B, ENT-273 |
| §9 Nr. 7, 13, 17, 19, 32, 46 | siehe Matrix §2.5 | Kanon bzw. bestehende Entscheidung |

Die Ereignisse für S10 sind mögliche Kandidaten für spätere bedeutsame Erfahrungen, keine automatisch ausreichenden Ankerbelege und keine Händlerbegegnungsgrenze (GPT-282-03, §9):
- ein beendeter Kampf, an dem beide teilgenommen haben;
- eine Vertragsabrechnung mit Mitwirkung der Person;
- ein überstandener PULSE-Halt in derselben Gruppe.

---

## 6. Bewusst zurückgestellte Arbeiten und Beobachtungspunkte

### C – Beobachtungspunkte für die natürliche Spielabnahme

1. Kontext 2.400 und Regelkontingent 800 gegen GEAR MARKET (§9 Nr. 20); Sozialorientierung als Diagnose (Nr. 21); PRESENT 12 (Nr. 22); kompakter Extractor-Markt (Nr. 23); Ausrüstungsauskunft ohne Händler (Nr. 24, E9-W1); P-Richtwert in 33 % der Züge überschritten.
2. Lieferung neuer typisierter Felder durch die Modelle: `activity.watch`/`shelter` (Nr. 4), `changed`, `memory.regard`, `plan`, Haltung mit Art und Beleg, `object.new.anchor`, `quest.turn_in.partial`; nach .282 zusätzlich Sprint und gegebenenfalls `distinct_from` als Liste.
3. Kiting nach S1/S2: Rundenlänge und Dominanz; ob S3 später nötig wird.
4. Reise, Dungeon (R4/R6/R9/V1, R8 Nr. 1, E3-06), Return-Stone-Hinweis bei Freitext.
5. Handel: S13 im Gesprächsfluss, Begleiterhandel; Wirtschaftsreview T7.
6. E-Erstausrüstung nach S6/S7 (Stärke neuer E-Abenteurer und F-Gegner mit Qualitätswaffen).
7. Hinweisplatz, PULSE und Siedlungszeile (Länge Nr. 43, T-02 Nr. 36); Hindernisfenster mit Hinweis.
8. Startbrett (S14) und D1a-Brettlänge (T17 nur offline).
9. E1-04 Single-Tab; I14a-1 `temperament: undefined`; Altkorpus-Hinweis „npcgatewoman“.
10. Abnahmestärke F5a/F5b (C.3): reale Rollenprompts und Providergrenze unverifiziert.

### D – Bewusst später (kein Bestandteil von .282)

- F12/F6, M6 allgemein und `OPEN_M6` (F1/F12-3); LAN-Mehrtab (F12-2).
- E2 mit oberen F-Dungeons, `floors[n].reference`, Bossgrenze ohne Bossslot (§9 Nr. 11, E6-W1), Jagdspannen in Dungeons, Ressourcen beim Kalenderreset (E3-W1).
- D1b–D3: `foundEvents`-Absicherung (E12-08) vor D1b, Etagenbindung von Ankerorten (Nr. 38), Ankerstatus als Thekenwissen (Nr. 39), Eigentümerfeld T07, Teilabrechnungsknopf, GPT-D-04 XP-Aufteilung (Nr. 37).
- B Paket 3, C-3 Schritt 3.4 und C-4: `warned` (Nr. 34), X-02 (Nr. 33), Salienz ≥ 2 Spannen, Spieleransicht des Anliegens, reisende Rollen (Nr. 29), Hörweite (Nr. 47), Ankunftsintervall (Nr. 48), Rast-Mindestdauer (Nr. 46).
- Sozialindex nur für NPCs (E11-08), Aggregatkappe Siedlungszeile (E13-03): als P3-Wachstumsschutz mit der nächsten F-Skalierung.
- Weitere Siedlungen (Crownheart, Cinder Throne, Thornheart; Nr. 42), organischer Katalog, `institutions`/`site`/`trades`.
- Munition typisiert (Nr. 5), weitere leise Sprechformen (Nr. 2), Stilfortschritt je Ziel (E7-W1), passive Ziele ohne Stil, S8-Helferrest, Handbuchbestand, Legacy-Doppelbuchung, neue Questfamilien, D-Rang.

---

## 7. Empfohlene Implementierungs- und Abnahmereihenfolge

| Schritt | Pakete | Begründung |
|---|---|---|
| 1 | **K1** Integrität | Grundlage für jede Revisionsprobe der Folgepakete |
| 2 | **K2** Besitzautorität | gemeinsamer Leser für K3, K6 und K7; E2-A mit GPT-Präzisierung bestätigt |
| 3 | **K3** Questanker, Abrechnung, Startbrett | P1 C.4 vollständig; S14 vor der neuen Kampagne |
| 4 | **K4** Soziale/mechanische Autorität | P1 C.2; S9–S11 |
| 5 | **K6** Handel, **K7** Ausrüstung | nutzen K2; S6/S7/S13 |
| 6 | **K8** Reise/Dungeon/Ankunftskette | unabhängig von 2–5, aber nach K1 |
| 7 | **K5** Identität/Wissen | E1-B bestätigt |
| 8 | **K9** Kampf S1/S2 | eigenständig; Vertragsanhebung cmd/plan einmal |
| 9 | **K10** Lernen, **K11** Kontext | K11 zuletzt, weil er die Projektionen von K5–K8 schützt |
| 10 | B: **K12**, **K13** | nach Kapazität; K12b-Populationsanteil zusammen mit K11, E3-C fachlich bestätigt |

**Prüfregime** (schlanker als .281, bewusst ohne zweite Reviewkaskade):
- **Rot/Grün je Ursache:** Rot an einer Kopie von `8d49ec3a`, die neue Testdatei `r282_<paket>`.
- **Gezielte Schutzsätze je Paket** über Namens- und Importgrep, wie in .281.
- **Ein interner Gegenreview** nach K1–K11, mit drei lesenden Reviewern ohne Implementiererzusammenfassung. Schwerpunkte sind Besitz/Anker/Abrechnung, Autorität/Identität sowie Reise/Kampf.
- **Danach ein unabhängiger GPT-Diffreview** `8d49ec3a → .282`.
- **Abschluss einmal:**
  - volle Node-Suite;
  - Replay mit neuer Abnahmeliste `accepted_r282.json` (jede Abweichung einer Ursache zugeordnet);
  - Modern-Replay-Prompt-Fingerabdrücke (in .281 offen);
  - `r281_campaign` erweitert um Startbrett, Sprint, Ankerannahme nach Verlust und Teilabgabe;
  - ein ST-Lauf mit Mock-Provider (`campaign281`, erweitert um Sprint und Startbrett).
- **Keine** Providerrequests, kein Langlauf, keine persönliche Spielfreigabe in diesem Schritt.
- **Vertragsversionen** je höchstens einmal: voraussichtlich cmd-1.11 und plan-c0.4 (K9), delta-1.21 (E1-B bestätigt; E2-A ohne neues Herkunftsfeld), board-5.7 nur falls K3 den Brettprompt ändert. Narratorvertrag möglichst unverändert; eine Sprint-Zeile nur, falls die Erzählung sie nachweislich braucht.

Danach folgt nach gesonderter Budgetfreigabe die natürliche OpenRouter-Abnahme als neue Kampagne mit den Beobachtungspunkten aus §6 C.

---

## 8. Nachvollziehbare Prüfgrenzen

- **Art der Prüfung:** ausschließlich statisch. Gelesen wurden die im Kopf genannten Quellen und an `8d49ec3a` die Funktionspfade in §1 sowie die S-relevanten Stellen:
  - `party_line.js lineTarget`, `combat.js npcTurn`/`moveAction`;
  - `engine.js` Erstausrüstung und `heldWeapon`, `v4/items.js itemProfile`;
  - `v4/commands.js` Leichen-TAKE;
  - `v4/world.js` Angebote, Neubepreisung, `stanceRefusal`, `bindReported`, Abgabe;
  - `v4/guild.js acceptContract`/`boardQuotaError`;
  - `state.js` soziale Spanne, `v4/living.js` Gutschrift, `host.js absoluteMismatch`, `v4/domain.js quest.created`, `context.js` Entscheidungszeile.
- **Diffabgleich** `5cfdca91..8d49ec3a` (34 Quelldateien): Es wurde geprüft, ob die späteren Etappen GPT-GR1-Pfade berührt haben. Berührt hat sie nur GR2 Nr. 19 (Katalog nach Teilkauf). Die GPT-GR2-Befunde hat GPT selbst am Abschlussstand nachgeprüft; sie wurden nicht erneut isoliert ausgeführt.
- **Nicht ausgeführt** (gemäß Auftrag): Node-Suite, Replay, SillyTavern, Kampagnen, Kampfsimulationen, Einzelreproduktionen, Provideranfragen, zusätzliche Agentenreviews. Einzige Ausführung war `python3 -I ideenregister/register.py` (Dokumentationscheck: OK; nur Warnungen zu im flachen Klon fehlenden Commits).
- **Grenzen der Statusangaben:**
  - „Weiterhin offen“ heißt: Der Pfad ist unverändert und GPTs Probe gilt fort.
  - S-Befunde sind vor einer Korrektur klein auf Erreichbarkeit zu prüfen (in K1–K8 jeweils so vorgesehen).
  - NB-Punkte haben eine benannte Gegenprobe im jeweiligen Paket.
- **S2-Einschätzung** (keine Geometrieerweiterung nötig): Sie beruht auf der vorhandenen Linien- und Schrittlogik. Ob Planner und Extractor Sprint zuverlässig liefern, ist erst in der natürlichen Abnahme belegbar.
- **Kein Ersatz für bestehende Belege:** Claudes 4215/4215 Node-Tests, 383 neu abgenommene Replay-Records und 62/62 Mock-Smokes von .281 werden weder bestritten noch als eigene Ausführung ausgegeben.
- **Keine Änderungen** an Produktcode, Kanon, Register, Version oder Branches; nur dieser Bericht und der Eintrag im Forschungsindex auf main.

---

<a name="bestaetigte-nutzerentscheidungen-282"></a>

## 9. Bestätigte Nutzerentscheidungen und unabhängige GPT-Präzisierungen zum .282-Patchplan

**01.12.2026 · ausdrücklich bestätigt:** „Meine Entscheidungen: E1-B, E2-A, E3-C. GPT-282-01 bis GPT-282-04 übernehmen.“ Dieser Abschnitt präzisiert den statischen Restabgleich. Er ersetzt keine ursprünglichen Befunde, erklärt keinen Rest als technisch erledigt und hat im beauftragten Umfang Vorrang vor abweichenden Formulierungen in §§1–8. Der frühere Plan ist in [aa6f2624](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/aa6f262419f7b5e0e2b759e746b1cf06260190af/recherche/AVERETH_282_KONSOLIDIERTER_RESTABGLEICH_UND_PATCHPLAN.md) nachvollziehbar. S1–S15 gelten unverändert, soweit hier lediglich ihre Auslegung und technische Reichweite geklärt werden.

| Entscheidung | Register | Verbindliche Vorgabe |
|---|---|---|
| E1-B | [ENT-378](../ideenregister/REGISTER.md#ent-378) | `distinct_from` kann mehrere konkret benannte IDs ausschließen. Neuanlage nur bei belegter Abgrenzung von allen plausiblen gleichnamigen Bekannten, ansonsten Mehrdeutigkeit und Korrektur mit allen Kandidaten. Kein Namenswissen aus Identität, keine pauschale Neulingserklärung. |
| E2-A mit GPT-Präzisierung | [ENT-379](../ideenregister/REGISTER.md#ent-379) | Vorhandene Herkunfts-, Identitäts-, Mengen- und Besitzdaten nutzen. Eigenständige tatsächliche Quelle oder wirklich zusätzlich belegtes Stück bzw. Mehrmenge nötig; bloße erhöhte Menge, wiederholte Beschreibung oder beliebige Behälterworte genügen nicht. Freiwilliges, eigenständig belegtes Geschenk ist auch im Zug eines anderen TAKE zulässig; nicht als dessen Erwerb oder USE-Ermächtigung zählen. Keine neue Herkunftsvokabel. |
| E3-C | [ENT-380](../ideenregister/REGISTER.md#ent-380) | Einmalig kompakte Startstadtvorstellung im ersten Story-Zug (Spezialität, Wahrzeichen, Brauch), ohne falsches „first visit“, ohne neuen Besuchszähler; danach Kurzform bei tatsächlicher Wiederkehr. Lorebook #47–49 nur bei direkten Widersprüchen angleichen. Keine weiteren Siedlungen oder Contentpakete. |
| GPT-282-01 | [ENT-381](../ideenregister/REGISTER.md#ent-381) | Sprint in bestehender Solo- und Gruppenkampfgeometrie. Zwei legale Schritte als Ganzzug, keine Teilbuchung bei Ablehnung, kein Angriff, keine weitere Aktion oder Flucht. Geometrievereinheitlichung bleibt zurückgestellt. |
| GPT-282-02 | [ENT-382](../ideenregister/REGISTER.md#ent-382) | Taktische Intelligenz auch bei geeigneten Kreaturen (Goblin Chief) aus vorhandenen Kampf-/Profilmerkmalen bestimmen, nicht allein aus `fixed.sapient`. Tiere behalten erreichbare Ziele; intelligente Gegner dürfen gefährliche Fernkämpfer verfolgen, nicht zwangsläufig. Keine Sapienz-/Lore-/Gewaltneuregelung. |
| GPT-282-03 | [ENT-383](../ideenregister/REGISTER.md#ent-383) | Bedeutsame spätere gemeinsame Erfahrung kann Persönlichkeitsanker ermöglichen, garantiert keinen. D3/D13 erhalten. Keine automatische neue Händlerbegegnung und kein Preisreset wegen persönlicher Entwicklung, Routinekampf oder Zeitablauf. |
| GPT-282-04 | [ENT-384](../ideenregister/REGISTER.md#ent-384) | Startbrettgarantie tatsächlich erfüllen, auch bei fehlendem/ungültigem Einsteigerangebot einschließlich ungeeigneter Ersatzjagd. Regelkonformer Ersatz unter bestehenden Prüfungen, keine zusätzlichen regulären Aufrufe, keine Änderung späterer Bretter. Ablehnung allein ist keine Erfüllung. |

**Eigene statische GPT-Prüfung des Plans:** `combat.js` legt `enc.line` bei Mitgliedern an (um Zeile 216); `repositionPc` und `moveAction` besitzen separate relative Solo-Pfade (um 797–850). `creatureCombatant` setzt `fixed.sapient: false` (um 90); `npcTurn` benutzt vorhandene Profil-/Humanoidmerkmale (um 1121ff.). `state.js socialRest` (um 88ff.) verwaltet soziale Spannen, die ursprüngliche K6-Planung würde dieselbe Grenze für Angebotspreise verwenden. `v4/guild.js boardQuotaError` (um 1352ff.) und die bisherigen Ersatz-/Reparaturpfade sind kein Nachweis einer Startbrettgarantie in allen Generatorantworten. Keine neue Ausführung von Produktprüfungen durch GPT. Die im Plan genannten isolierten Belege und Claudes Abnahme bleiben eigene Quellen; das Register enthält Entscheidungen, nicht neue Testergebnisse.

**Verbindliche Umsetzungshilfen für die beauftragte Korrektur:** K2/K3 schützen TAKE/USE und tatsächlichen Besitz sowie D1a-Questanker gemeinsam. K4/K6 trennen Ankereignis von realer Begegnung, K5 nutzt E1-B, K9 umfasst beide vorhandenen Kampfpfade und den Goblin-Fall, K3 die tatsächliche Startbrettgarantie, K12c die bestätigte Startvorstellung. Keine zusätzlichen Wiederholungstests vor Beginn. Bei noch nicht erreichbarkeitsbestätigten S/NB-Befunden erst die kleinste sachliche Rotprobe im jeweiligen Implementierungspaket; kein Patch auf bloßen Verdacht. Die vier GPT-Punkte sind Präzisierungen desselben Plans, kein neues Paket K14–K17.

**Auftrags-/Freigabestand:** Die Designfragen E1–E3 sind nicht mehr offen. Die Implementierung von .282 wird mit gesonderter Übergabe des Claude-Auftrags beauftragt; technische Abnahme, unabhängiger Diffreview, natürliche Budgetfreigabe und persönliche Spielfreigabe bleiben getrennt. Keine Beta, kein Produktmerge, kein neues Konto-/Providerbudget.
