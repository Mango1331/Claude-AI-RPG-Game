# User31 .289 – GPT-Zwischenreview 02 / Tod am E-Boss

14.12.2026 · [Review 01](../REVIEW.md) · [Neues Nutzerfeedback](Userfeedback%20Spielgef%C3%BChl(20261214-110915).txt). Export endet mit gebuchtem PC-Tod; Nutzerentscheidung zum formalen Abschluss/etwaiger Revision offen. Keine Produktfreigabe. Referenz .289 / 9bef629d. Keine Originalexporte auf Git (wie zuvor ausdrücklich gewünscht). Keine Implementierung, bezahlten Aufrufe oder eigene Live-Reproduktion.

## 1. Kumulative Daten und Ergebnis

| Merkmal | Stand 01 | Stand 02 gesamt | Neu |
|---|---:|---:|---:|
| Nachrichten inkl. M0 | 159 | 247 | 88 |
| Nutzereingaben | 79 | 123 | 44 |
| turn.begun | 74 | 112 | 38 |
| Eventrecords | 145 | 223 | 78 |
| Events | 1317 | 2044 | 727 |
| ST-Requests / Responses | 163/162 | 244/243 | 81/81 |
| Siege / besiegte Gegner | 9/11 | 16/21 | 7/10 |
| Questabschlüsse | 6 | 7 | 1 |

Alter Eventexport ist exakter Record-Präfix; alle 223 Records stimmen mit eingebetteten Chat-Events überein; alter Nachrichtentextpräfix unverändert. Log 243 Responses mit finish_reason stop; eine offene Anfrage bereits im ersten Export. Beide Originalstände lokal eingelesen, keine erneute Engine-Faltung. XP gesamt 12.305, Level 16/E, Rest-XP 305, 867 Gold, Novice, Tag 5 08:30, HP 0/155, MP 419/591, STA 100. Faktor 1,0 durch fehlendes xp_multiplier und Nutzerbestätigung (Einstellung nicht gesetzt). Keine Regression der XP-Funktion festgestellt.

**Meilenstein erreicht:** L15/E und tatsächliche Klassenentwicklung, E-Dungeon-Kampf. Kein Proven-Aufstieg und kein E-Gildenbrett, da keine Rückkehr nach Erreichen von E. Keine vollständige Abnahme aller Systeme. Zwei Verkäufe (M163–166, M169–172) korrekt für 92 und 60 Gold; 565→717, keine doppelte Zahlung. M199 reguläre Abgabe 150 Gold/1125 XP; 867 Gold. Erneuter Dungeonzyklus mit neuen Gegnern, Level 1 erneut geräumt (M229/230), Vertrag READY, nicht abgegeben. Level 2 betreten. 

## 2. U31-01 – Arcane Wave: statische Ursache jetzt konkret belegt

M183/184: Suchergebnis again:true verwendet die lebenden alten Individuen mon.crthornfellsounder_2 und _3, MEDIUM, unaware; beide in M148 ausdrücklich entity.updated threat:false, kein späteres Überschreiben bis zum Angriff. Nutzer erhält laut Feedback "Kein erreichbares Angriffsband." Einzelangriffe Flame Lance M185/M187 möglich. M191/192: neue enginegenerierte mon.wild_boar.hunt.89 und _2, beide MEDIUM, kein threat:false und kein awareness-Event; M193 Arcane Wave auf MEDIUM erfolgreich, trifft beide, eines besiegt, anderes überlebt mit 9 HP; M195 Basic Attack beendet Kampf.

Code .289: scene_handles.js tacticalHere({friendly:false}) schließt Kreaturen mit threat:false aus, sofern weder threats noch laufende Kampfbindung. sideOf liefert damit neutral. action_input.js availableActions zeigt beide als Ziele, markiert sie aber nicht hostile; actionBands filtert ausschließlich t.hostile und liefert keine Bandoption. Das erklärt den unterschiedlichen HUD-Befund unabhängig von Reichweite, HP oder Mana. Der Fehler in der Auswahl ist am Quelltext und Eventverlauf nachvollziehbar, ein ausführbarer Rot-Test steht noch aus. Auch uniqueAreaAim und tatsächliche Flächentreffer (skillAreaTarget/caughtBy) beachten: nicht einfach nur das HUD freischalten, wenn Buchung anschließend andere Ziele trifft.

**Kleiner Patch:** ausdrückliche Jagd-/Angriffszielwahl auf nicht feindliche Wildtiere muss möglich sein, einschließlich ausdrücklich gewähltem Flächenband und konsistenter Vorschau/Treffer. Keine generelle Umklassifizierung friedlicher NPCs, Nutztiere oder Verbündeter. Bestehende Regeln zu neutralen Zielen, bewusster Zielwahl und Kollateralschaden getrennt prüfen; enger Rot/Grün-Test M148, M184 vs M192, aktive Kampfphase und Nichtziel. Nutzer entscheidet gegebenenfalls über tatsächliche Änderung der AoE-Regel. Keine Reichweitenänderung.

## 3. U31-02 – Kreaturenidentität: positive Gegenprobe

M183 zeigt Wiederverwendung der beiden überlebenden ursprünglichen Wildschweine (_2/_3) samt Profil (66/90 Max-HP), again:true. M185/187 beide regulär besiegt. Damit funktioniert der gewöhnliche erneute Jagd-/Suchpfad bereits. M151/152 aus Review01 bleibt bestätigter Sonderfall einer unmittelbaren erzählten Verfolgung über neu erfundenes GO-Ziel (neue Sau). Nicht pauschal alle Kreaturen gleichen Typs zusammenführen. Zielgerichtet Verfolgung und Wiederfinden prüfen; Jagdpfad, neue Individuen und Populations-/Altersregeln erhalten.

## 4. Klassenentwicklung: funktioniert, fachliche Auswahl prüfen

M233: Ghast (L19 gegenüber PC L14) per Ambush 235 Schaden bei 184 HP, XP 2380, L15 und L16 in demselben Zug; Giant Slayer (gap 5, extraordinary win). Zwei Vorschläge: Leybound Savant (Rare, arcane, MATK +12, Arcane-MP-Kosten -15%, Max MP +35); Battlecaster's Resolve (Rare, offense, ATK +12, Martial-STA-Kosten -15%, Max STA +35). M235 Akzeptanz Leybound Savant als class.evolved; #class M240 bestätigt Trait, History, Legacy 2, 0/4 Passive-Slots. M243/245 tatsächliche Flame-Lance-Kosten 13 statt zuvor 15 MP und MATK 22 statt 10. Kein zusätzliches Skilllernen, keine zweite Klasse oder Passive, keine automatische Auffüllung.

Code class_growth.js directions/classDrafts/offerClass: Engine bewertet bekannte Skill-Tags, tatsächlich verwendete Stile, Attributinvestition (über 5 ×0,08), relevante Passive-Boni und deeds; mechanische Richtung/Traits aus festgelegten Formeln, 2–3 mögliche Richtungen (höchstens 3; Hybrid/Endurance-Fallback). Namens-/Flavor-Text kann Modell liefern; keine freie Generierung mechanischer Traits. Erfasste Karriere 16 Siege, 21 Gegner, 3 stärkere Gegner, 1 außergewöhnlicher Sieg, Arcane 19/offense 19. feats.js classQuality: Giant-Feat allein reicht für Rare; alternativ kontextgedeckelte Feat-Schwellen; erste Evolution maximal Rare. Base Class und Favored Stats bleiben Mage INT/WIL. Höhere Evolutionen/Domains nicht implementiert.

**Designprüfpunkt U31-03:** jeder offensive Zauber erhöht auch generischen offense-Stil; deswegen als zweite Richtung ein physisch/martial ausgerichteter Trait trotz reiner Mage-Praxis. Technisch beabsichtigte Formel, nicht fehlerhafte Buchung. Prüfen, ob diese Auswahl für die tatsächliche Spielweise sinnvoll ist und ob stärker unterschiedliche magische Spezialisierungen später Spaß machen. Keine große Klassenüberarbeitung im Mini-Patch; aktuelle fachliche Regeln/Ideen separat kompakt darlegen und Nutzerentscheidung einholen.

## 5. U31-04 – Stealth erfolgreich, dennoch kein Ambush

M228 Gallery Warden: Stealth AGI16/PER5, 76,19%, Roll98 failure, aware, kein Ambush. M232 Ghast: Roll73 success, unaware→unaware, Ambush erfolgreich (M233). M242 Ossuary Lord: Narrator erklärt vorherige Entdeckung ausdrücklich ("eyes ... On him", spricht ihn an, zählt zuvor getötete Untote). Extractor bucht aware. Engine-Stealth AGI16/PER5, 76,19%, Roll76 success, concealment PC, aware→suspicious. checks.js stealthEvents implementiert genau diese Unterscheidung: Erfolg setzt bereits aware auf suspicious, sonst unaware. M243 started.reason "target awareness: suspicious -> no Ambush"; kein Boss-Sonderimmunität belegt. **Kein Fehler der Ambush-Berechnung nach aktuellem Zustand.**

Prüfbedarf in der Reihenfolge: world.js bucht arrival stealth erst nach vollständiger Zielpopulation und Erzähldeltas. Bei schleichender Erstanreise kann Narrator durch vorherige Entdeckung die Qualität des späteren Erfolgs beeinflussen. Ist die Entdeckung des Bosses durch etablierte Kenntnis oder plausible Wahrnehmung gedeckt, oder unterläuft die Narration die gewählte Schleichhandlung? Der Boss behauptet Wissen über frühere Tötungen; keine unabhängige Bestätigung dieser Wissensquelle. Kein automatischer Anspruch auf Ambush und kein pauschales Boss-Nerf. Ein enger Gegenversuch zur Erstanreise ist sinnvoll, keine zwingende Korrektur ohne Bestätigung. UI später SUCCESS + suspicious/no Ambush klar zeigen.

Boss L21 E, 500 HP, ATK85, Init23 gegen PC18. M243 Sprint, PC trifft 164, Boss trifft 74 (140→66 HP); M245 PC trifft 190 (336→146), Boss trifft 89 (66→0). Tod enginekonform gebucht. M246 schildert Tod; "reserve ... bleeding dry" passt nicht zu 419/591 MP, kleiner Prosa-Ausreißer. Kein Grund den Kampf allein deshalb umzubuchen. Persönlichkeit des Bosses explizit positiv im Nutzerfeedback. Separater Designhinweis: Profil fixed.sapient:false trotz sprechendem Boss, keine daraus entstandene konkrete Fehlbuchung; später NPC-/Boss-Design prüfen, nicht Mini-Patch erzwingen.

## 6. Empfehlung

Meilenstein des persönlichen Runs erreicht. Kleine Korrektur für U31-01 und den konkreten Verfolgungsfall U31-02; U31-04 gezielt prüfen und nur bei nachgewiesenem Fehler ändern. Klassenmechanik separat besprechen, nicht automatisch umbauen. Technische Gegenprüfung danach, keine weitere große Architektur-Runde. Proven/E-Board bleibt gezielte offene Probe, nicht als bestanden ausgeben. Formale Beendigung/Freigabe/Übernahme durch Nutzer. Danach UI-Prototypen gemeinsam ausprobieren und Nutzerfeedback sammeln; ST vorerst behalten, portable UI bevorzugen. Keine neue Aboentscheidung in diesem Review.

Prüfgrenze: vollständige lokale JSONL/Eventauswertung, Logzählung, gezielte statische Codeprüfung von action_input.js, scene_handles.js, class_growth.js, feats.js, checks.js und world.js. Kein eigener Fold, keine reproduzierenden Tests, keine Exporte auf Git; für Gegenprüfung direkt mitgeben.

## 7. Ausdrückliche Nutzerfreigabe – 14.12.2026

Der Nutzer erklärt nach User31: „ich finde mit dem test auch die architektur offiziell als neuer standart freigegeben“. Damit ist die persönliche Architektur-Spielabnahme abgeschlossen und die auf .289 / `9bef629d216704946edf94c91f113906797ae87b` erprobte Architektur die verbindliche Grundlage der weiteren Entwicklung. Der Run ist als Abnahmebeleg abgeschlossen. Die vorstehende frühere Aussage einer offenen Nutzerfreigabe ist damit überholt. Kein Anspruch auf Fehlerfreiheit, keine Beta-/Gesamtproduktfreigabe. Die bekannten Einzelbefunde U31-01/02 und gezielte Prüfung U31-04 bleiben für den vorgesehenen Mini-Patch; Klassenwahl als gesonderte Designfrage, Proven/E-Board nicht erprobt. Technische Abnahme/Übernahme in die reguläre Linie bleiben getrennte Schritte nach Arbeitsweise. Keine neue allgemeine Architektur-Forschung oder Langtestserie; anschließend P03 und UI-Entwicklung gemäß Roadmap. Kein Merge oder Produktänderung durch diesen Eintrag.
