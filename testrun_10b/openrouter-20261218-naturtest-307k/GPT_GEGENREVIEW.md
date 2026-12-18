# GPT-Gegenreview · OpenRouter-Naturtest .307k · 18.12.2026

**Urteil: Naturtest angenommen; GPT-GO für die gezielte Übernahme von G1/G2/G4 + N1/N2 auf A0 .310 (neuer Integrationsbuild, voraussichtlich .311).** Kein GO für eine bereits integrierte oder persönlich installierte Fassung; die Schlussabnahme der tatsächlichen Kombination steht aus. Keine Produktänderung und keine bezahlten Aufrufe durch GPT.

## Referenzen und Prüfgrenze

Live geprüft: main `8e427e4eefd7b4eff15fa56ce94ab1edb01f283b`, A0 `0c52c0c032078b13340b2e66095c244022a2b3fb` (.310), Korrekturbranch `ce45d06723bd2210252dfe934d15183e5bf9e726`. Getestet wurde ausschließlich `ac125e47ab64a3929dffb48defb01134b83f6107` (.307 mit G1/G2/G4). .308/.309/.310 und die nachträglichen N1/N2-Fixes wurden nicht live getestet. Persönliche Installation unbekannt.

Primärbelege: [Originalaufnahmen](kampagnen/), [Ledger](messung/account.jsonl), [Schlüsselstand](messung/balance.log), [Wartezeiten](auswertung/wartezeiten.tsv), [Klickdiagnose](auswertung/diag/diag.jsonl), [Claude-Abschlussbericht](ABSCHLUSSBERICHT.md), [Befunde](BEFUNDE.md), [Testabdeckung](TESTABDECKUNG.md). [Voriger GPT-Review](../openrouter-naturtest-307k-vorbereitung/GPT_GEGENREVIEW.md). [Korrekturdiff](https://github.com/Mango1331/Claude-AI-RPG-Game/compare/ac125e47...ce45d067).

Selbst geprüft: 8 gzip-Aufnahmen geparst und deren SHA-256 gegen Manifest abgeglichen (8/8); die vier fortgesetzten Präfixe stimmen schrittweise exakt mit den Endaufnahmen überein. Eingaben, Aktionen, Aufrufrollen, Zahlungen, ausgewählte Quest-/Kampf-/Reiseereignisse und Wartezeiten aus Originalen ausgewertet; relevante Implementierungsdiffs und neue Tests gelesen. Keine erneute vollständige Engine-Replay-, Node-, Browser- oder ST-Ausführung. Von Claude berichtete verify-/Browser-/Unit-Ergebnisse sind Fremdbelege. Der Offline-Engine-Replay bleibt nach dem ersten lokalen Kampfzug unbrauchbar; das ist nicht mit der live belegten Fortsetzung gleichzusetzen.

## 1. Testverfahren, Kosten und Leistung

| Kennzahl | Gegenprüfung |
|---|---|
| Umfang | 58 Krieger + 38 Schurke (Tod) + 50 Magier + 40 Ersatz-Schurke = 186 Eingaben, ohne doppelte Präfixe |
| Spielstil | 142 UI-Eingaben (76,3 %), 44 Freitext (23,7 %); kurze englische Ich-Aktionen, Warenkorb, Atlas, Kampf, Gespräche. Erheblich besser an Nutzerintention als .305. Claude ist informierter Tester, kein Blindtest. |
| Kosten | 263 eindeutige bezahlte Generationen, 0,180492968 USD laut Ledger; Schlüssel-Delta identisch. 0 bezahlte Spieleraufrufe; Aufnahmen dokumentieren local/claude, 0 Tokens/USD. Alle Modellantworten GLM-5.3-Flash/Wafer; Requests low. |
| Vergleich .305 | 0,000970 USD/Eingabe vs. 0,002562 USD inkl. damaliger Spieler-KI; ohne diese damals 0,001693 USD/Eingabe. Ca. 2,64× bzw. 1,74× weniger. Andere Kampagnen und Providerverhalten, kein isolierter Produkt-Performance-Nachweis. |
| Wartezeiten | 182 messbare eingabebuchende Schritte, Mittel 19,47 s, Median 17,6 s; vier Eingaben ohne nachfolgende Zeitmessung. Freitext 28,8 s Mittel / 26,4 s Median; erzählte UI 26,5 / 24,1 s; lokal 6,2 / 4,3 s. 438 weitere gemessene Bedienschritte im Median 2,9 s. Enthält Runner-/Anzeigeaufwand, nicht reine Engine-Zeit. |
| LLM | Narrator 98 (Ø 10,6 s), Extractor 99 (Ø 12,6 s), Planner 47 (Ø 2,7 s), Comment 18, Party 1. Keine Board-Modellrolle. Extractor length 2/99, Comment 3/18, Narrator 0/98. |

6 Brett-Klickmessungen liegen zwischen 2,0 und 3,1 s; das belegt eine schnelle sichtbare Bedienung, keine isolierte Messung der Generierungsfunktion. Die frühere LLM-Boardrunde entfällt. Lange Erzählzüge bleiben modellabhängig (p90 rund 43–45 s). Keine neue Modell-/Promptarchitektur empfehlen.

**Empfehlung für künftige Naturtests:** Dieses Verfahren beibehalten, nicht .305-Autoplayer. Eine bis zwei parallele isolierte ST-Instanzen, Claude/Codex selbst als Spieler, OpenRouter lediglich Produktrollen, kurze natürliche Sätze und überwiegende echte UI. Anzahl echter Eingaben statt Anzahl Klicks, Abbrüche/Präfixe sichtbar, Kosten/Zeiten je Rolle, feste Hard-Cap. 150–200 sinnvolle Eingaben sind für einen gezielten Naturtest ausreichend; nicht Budget oder Nachrichten künstlich ausschöpfen. Fehlende Toast-/Panel-Knöpfe bei nächster Runner-Verwendung günstig ergänzen; kein neuer Replay-Umbau oder Live-Test vor Integration.

## 2. Mechanik und Spielgefühl

- **G1 bestätigt im F-Spiel:** A1 S80 (Spill House) zahlt 135 g und 600 XP statt früher 475 g/1800 XP; A4 S37 Fundsache 115 g, S78 Versorgung 45 g; A3 S39 Schleim 30 g, S157 Boss 145 g. Insgesamt 9 abgeschlossene Aufträge, 8 ohne fragliche Teilung, 1 mit N1 (Gilde brutto korrekt). 8 Familien beobachtet, nicht alle abgeschlossen. E-/Proven bleibt im Live-Spiel unbelegt; die gezielte Rangkorrektur ist im Code und berichteten F/E-Gegenfall vorhanden. Für spätere Balance: Wege durch harte Gebiete höher vergüten als ungefährliche Arbeit, aber die Arbeit nicht pauschal wie Kampf bewerten. Alte Überbezahlung nicht wiederherstellen.
- **G2 bestätigt:** A1 S39/S43, A2 S101/S102 zeigen den kombinierten Annäherungs-/Angriffspfad. A2: tatsächlicher Nahkampf mit Bewegung und Treffer. Eigene Annäherung bei Charge/Long Lunge hat weiter einen legalen Weg; Komfortverbesserung nicht nötig für Integration.
- **G4 bestätigt live:** A1-Präfix 180 Schritte, vollständige Übereinstimmung im Endlauf; erster neuer gebuchter HUD-Zug S189 erreicht Dungeon-Teil 3. A3-Präfixe 32/33/34 identisch; nach R3 geht Spiel mit Reise/Questabgabe und weiteren Kampfrunden weiter. Keine neue Revisionsablehnung in diesen Fällen. Kein Beleg für vollständiges Engine-Replay.
- **Handel:** 11 bezahlte Kauf-/Verkaufsbestätigungen mit passenden `transaction.completed`- und PC-`coin.changed`-Beträgen (9 Käufe/Dienstleistungen, 2 Verkäufe; 4 Registrierungen separat). Beispiele: A1 S105 +18, A3 S52 +2, A4 S15 −25 für 1 Tonic + 1 Seil, S68 −8 für Lebensmittel. Der Wortlaut „two stamina tonics“ bleibt trotz korrekter Einermenge irreführend. Boot S108 ist eine echte fehlende Leistung trotz richtiger Kassenbuchung. Keine statistische 100%-Garantie aus dieser Stichprobe; **kein Anlass für erneute Handelsumstrukturierung**. Preisdrift bei Erzählerangeboten und ungebuchte Trinkgelder sind nicht dieselbe Fehlerklasse wie falsche UI-Buchung.
- **Kampf:** Der Rogue-Tod ist kein bewiesener Fehler. Mossback: 3 Gegner (45/81/63 HP), PC nach erster Runde 40/100 HP. Anders als in Claudes Kurzbericht gab es zwei gescheiterte Fluchtversuche (S105 HUD 97 > 50, S109 Freitext 71 > 50); zweite Runde lässt 3 HP, dritte beendet Kampf. Keine Zwangswarnung, Abschwächung oder Fluchtgarantie: Nutzer hielt F bisher eher für zu leicht und akzeptiert bewusst riskante Dungeons. Schwierigkeit, Solo vs. Gruppe und sichtbare Fluchtchance in Balance beobachten. Erzähler S109 wiederholt/erfindet einen zuvor nicht gebuchten Angriff („mud-drawer“); tatsächlicher Tod korrekt. Einzelner Immersionsbefund.
- Bewertung der Weltübernahme: nur 2 Extractor-Längenabbrüche (vs. erhebliche Provider-Probleme zuvor), mechanische Ergebnisse bleiben bestehen. Kurzkommentar 3/18 abgeschnitten, beim späteren Spielgefühl beobachten. Kein Anlass, Wortregeln und Sonderfälle aufzublähen.

## 3. N1/N2 Korrekturgegenreview

**N1 angenommen.** A3 S68: normale Gruppenvereinbarung statt Schutzstatus; S74: +135 g Gilde, −67 g Zahlung an Auftragsperson, UI 68 g. XP-Event je 450 für Spieler und Sammler (150 in Befundtabelle ist dessen Rest nach Level-ups, nicht sein XP-Anteil). Auf `ce45d067` filtert `contractWards` die gebundenen Wesen der Auftragsanker in `recordWork`, `vestQuest`, der regulären Teilung und `completeContract`. Kein Wortlisten- oder Modellpatch; der Fehlermechanismus des Originalfalls wird direkt unterbunden. Originalfixture und zwei gezielte Tests prüfen Neubuchung und eine schon erfasste Mitarbeit vor Abgabe. Echte Gefährten bleiben beteiligt. Nicht belegt oder beauftragt: nachträgliche Korrektur bereits ausbezahlter oder speziell vorab entstandener Ansprüche; keine Save-Migration vor Beta. Keine Erweiterung dieses Randfalls nötig.

**N2 angenommen.** Originaldiagnose bestätigt `covered:true`: Siegplatte fängt den Klick auf River Slime B ab. Der CSS-Fix lässt in `avs-fighting` die Klicks durch, Close/CTA bleiben aktiv; nächster Klick außerhalb der Platte im Kampffeld schließt über Pointerdown, Cleanup entfernt Listener. Außerhalb bleibt das frühere Quittungsverhalten unverändert. `.310` besitzt den passenden `stopResult`-Cleanup; keine konkurrierende Änderung an den beiden Rewards-Dateien. Der gezielte Test und Browserprobe sind laut Claude bestanden. Kein erneuter Live-Lauf nach dem Fix; historischer .305-Hänger plausibel gleicher Ursache, nicht sämtliche damaligen Hänger als bewiesen identisch behandeln.

## 4. Restbefunde und Priorität

| Thema | Entscheidung |
|---|---|
| N3 Boot | Beleg A4 S108: −2 g, service.granted/fulfilled ohne Reiseleistung, S112 270 Minuten. Gemäß Nutzerentscheidung erst mit Verkehrsmitteln bearbeiten; nicht in diesen Patch ziehen. |
| N4/N6/N9/E1 Handel | Erzählpreis, Menge im Namen, nur Auskunft, freie Gaben. Vorläufig beobachten, UI vorziehen. Mechanisch korrekt gebucht bedeutet nicht, dass die Erzählung immer korrekt ist. |
| N5 Questziel | A2 S73 improvisierte Raft-Kreatur getötet statt verankerter Slime; keine falsche Anrechnung. Zielerkennung/Erzählklarheit beobachten, nicht beliebige ähnliche Monster als Questziel buchen. |
| N7 Leihgabe | Eigentumsstatus fraglich; Nutzer muss nicht mit weiterer Sonderfallarchitektur aufgehalten werden. |
| N8 Reise | A3 S59 395 Min. nach Green Pennon, S69 60 Min. zur Gilde; tatsächlich entsprechend gebucht. Start-/Zielanker und alternative Routen nicht auf .310 rückgeprüft, daher nicht als gelöst oder gleicher Weg bewerten. Bei Bedarf gezielte Beobachtung auf aktuellem Atlas. |
| N10/M1/E2–E4 | Balance, Fluchtanzeige, einzelne Modell-/Erzählabweichungen: keine unmittelbaren Produktblocker. |
| R1/R2 | Runner verbessern, wenn nächster Run es braucht. Kein Rückgriff auf alte Batch-Korpora. |

## 5. Integrationsentscheidung

Aktuelle A0-Referenz ist .310, nicht die getestete .307. Gegenüber deren gemeinsamer Basis überschneiden sich die Dateipfade nur bei `src/v4/guild.js`, `docs/README.md`, `tests/suite.json`. Keine pauschale Rücknahme der Ausrüstungs-/UI-/Hoständerungen: die neue Ausstattung in der Gilde und alle neuen Testeinträge sowie leere Liste bekannter Fehler aus .310 erhalten. G1/G2/G4 und N1/N2 gezielt übernehmen; neue gezielte Tests dem bestehenden Thema zuordnen. Versionsnummer/Verträge am tatsächlichen Ziel-HEAD prüfen. Einmal `npm run test:release` nach fertiger Kombination, dazu gezielte ST-Browserprobe für N2 und Reload/Kampffortsetzung bei Bedarf; keine Korpusaufarbeitung, keine weiteren bezahlten Läufe, keine Wiederholung sämtlicher Teilmengen. Abweichung der zwei schon in .310 behobenen Altfälle nicht übernehmen. Integration/Abnahme technisch gesondert dokumentieren; danach persönlicher zusammenhängender Usertest sinnvoller als weiterer bezahlter Naturtest.

**GPT-GO ist eine Empfehlung zur Integration der geprüften Änderungen; keine persönliche Freigabe, kein Produktwrite.**