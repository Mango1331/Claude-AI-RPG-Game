# GPT-Gegenreview GD5 – Fachpläne und offene Designentscheidungen

Stand 20.12.2026. **Empfehlungen, keine Nutzerfreigaben, keine Produktimplementierung.** Grundlage main `bebfa90c8d3354d13fa1866c40943fd91f1d4db8`, [Entscheidungsvorlage](GD5_ENTSCHEIDUNGEN.md), sechs Einzelpläne und [Rastbelege](GD5_R_BELEGE.md). Vor Umsetzung den aktuellen freigegebenen Produktstand prüfen.

## Urteil und Prüfgrenze

Die sechs Fachpläne sind als abgegrenzte Pilotaufträge tragfähig. Besonders B (freie Jagd), D (steuerbare organische Entwicklung) und R (echter Aufenthaltsort) treffen das bisherige Nutzerfeedback wesentlich besser als isolierte Zusatzbelohnungen. C und E können daraus spielerische Entscheidungen machen. Keine weitere allgemeine Forschungsrunde erforderlich. Keine automatische Freigabe sämtlicher Werte oder gleichzeitige Umsetzung aller Pläne.

Geprüft: GD5-Sachpläne gegen Entscheidungsvorlage, Labordokumentation, lokale .326-Produktreferenz (A0), PULSE-/Rastcode und Register ENT-13/451. Git-Vergleich `6a247348af5cfd9a20f34f83ac76797eb6c6a02e` → `770c48af896247d015acfdec546cde270207e832`: sechs Commits, 18 neue Dateien ausschließlich unter `avereth-engine/tools/gd/rest`, keine Produktänderungen in diesem Diff. Die Originalfälle werden aus dem veröffentlichten Belegbericht beurteilt; keine neue vollständige Rekonstruktion des gesamten Nutzerarchivs. Keine erneute Vollsimulation von A–E, keine Live-Modelle.

**Eigenständige Wiederholung R:** die Originalprogramme `boundaries.mjs`, `pause.mjs`, `choices.mjs` des Folgebranches lokal auf dem vorhandenen .326-Prüfbaum ausgeführt. 32 × 128 = 4096 Verläufe; `pause.json` und `boundaries.json` bytegleich mit den Remote-Originalen. `choices.mjs` erfolgreich (Schattenrechnung, keine implementierte Zugangsregel). Sichtung der relevanten Handler bestätigt u.a. `pulseBegin` repeat, `dynamicReason` pause_block und `emitDecision` als Ursache der Blocklücke, `recoveryEvents` als Berechnung der gebuchten Erholung. Die Reproduktion validiert Versuch und Istverhalten, nicht die noch unimplementierten Entwürfe.

## R – Restentscheidungen zuerst

**R1 = B**, mit kleiner, erweiterbarer Ortsrolle und ohne zusätzliche spielerseitige Bürokratie. Zugang zum Ort, Recht zur Tätigkeit, Sicherheit und Erholung getrennt abfragen. Keine globale neue Ortsklassifikation. 
- Gilde: kurze kostenlose Erholung; keine lange oder nächtliche Erholung ohne tatsächlich geeigneten, erlaubten Schlafplatz. Eine nachts besetzte Gilde darf weiterhin Dienste anbieten; Schalterdienst ist kein Schlafrecht. Warten nur solange legitimer Aufenthalt möglich. Kein pauschales Gildenschlussintervall als Kanon behaupten.
- Laden: Aufenthalt nur während des tatsächlichen Zugangs; kurze Rast nur an legitimer Sitzgelegenheit. Ladenadresse auf der Straße ist kein Ladeninnenraum.
- Gasthaus: bestehende Zimmerleistung nutzen; Besitz/Gratisunterkunft/Gastrecht kostenlos, wenn wirklich belegt. Ganzer beanspruchter Zeitraum muss lückenlos gedeckt sein. Nicht erst im Nachhinein bezahlen.
- Draußen: weiterhin ohne Geld und Ausrüstung frei lagern, sofern keine konkrete Sperre oder bereits unmittelbare Bedrohung. Vorplatz und Wildnis nach tatsächlicher Szene unterscheiden. Dungeon weiterhin auch solo rastbar mit vorhandener Living-Begegnung; kein künstlicher Gegnerbestand.
- Keine Müdigkeit, Schlafschuld, Zeltpflicht, Pflichtmahlzeiten oder tägliche Kosten. Nichtrestendes Warten und Üben laufen auf derselben Weltuhr, ohne Erholungsgewinn; Zugang gilt auch für Übung. 
- 120 Minuten Bank (z.B. Gilde) als optionale, plausible Pilotgrenze, nicht weltweiter Wert. Wenn nötig gegen 4×30+1 und erneuten Eintritt absichern, aber nur ein kleiner aggregierter Zähler je stabiler Person/Ort/laufendem Zugangsintervall, kein umfassendes Aufenthaltsbuch. Keine zweite Rechteverwaltung neben bestehenden Zimmer-/Eigentumsrechten. Der Spieler sieht nur die verbleibende Zeit. Bankruhe und tatsächliches Schlafen unterscheiden; bloße Umbenennung in Meditation darf die Grenze nicht umgehen. Zugang und Nutzungsart separat betrachten.
- Zielzeit bewahren: „bis 06:00“ → bekannten realen Weg und bestätigte Unterkunft anbieten, Wegzeit abziehen. Preis, Ankunft, Gruppenrechte, Restzeit und ungefähre Gefahr vor einer verbindlichen Aktion zeigen. Keine automatische Verschiebung, Kosten oder Abkürzung. Erlaubte direkte Rast weiter in einem Schritt, HUD und Freitext dieselbe Autorität. Eine unbekannte Unterkunft oder unbekannter Preis ist keine Zusage.
- Technische Lücken unabhängig von Komfort: aktuell bucht bed45 bzw. bed0 volle 480 Minuten; bei direktem Handler ist `held` mit Feind kein hinreichender Zeitblocker; GO+Rast am Gasthaus ohne Zimmer bucht 5+475. Letztere sind kontrollierte Handlerfälle, der mögliche Composer-Filter ist separat zu verifizieren. R1 muss alle Eingabepfade abdecken; unzulässige Zeit, Erholung und Lernfortschritt dürfen auch per Extractor nicht nachgebucht werden.

**R2 = B**, bestehendes PULSE beibehalten, echte Wiederholungs-/Kettenlücke beheben. Bei vorab bekannter gleichartiger Gesamtzeit eine einzige Entscheidung über diese Zeit statt über den ersten kurzen Teil. Nicht rückwirkend rollen, keine zweite Gefahr aus Wache, Spur oder Werkstatt. Kein Würfeln pro Stunde (ENT-13 verworfen; ausdrücklich nicht durch diesen Plan ändern).
 
Reproduktion in 128 gepaarten Starts je 480 Minuten:

| Ort / Zustand | Unterbrechungen | Gefahrfenster |
|---|---:|---:|
| Gilde, Laden, Gastraum oder Zimmer (derzeit) | jeweils 0 | 0 |
| Stadtstraße | 7 | 0 |
| Wildnis Tag | 10 | 2 |
| Wildnis Nacht | 19 | 7 |
| Wildnis Nacht mit belegtem lokalem Bestand | 21 | 13 |
| Dungeon mit freiem Slot | 10 | 10 |
| Dungeon ohne freien Slot | 0 | 0 |

Das sind Stichproben auf kontrollierten Zuständen/Seeds, weder feste globale Wahrscheinlichkeiten noch tatsächlich ausgespielte Überfälle. Nacht und lokale Gefahrenkenntnis wirken in der aktuellen Engine. PULSE pauschalisiert die Dauer derzeit über den dominierenden Tagesabschnitt und Lage eines möglichen Unterbruchs, nicht über kumulative Stundenwahrscheinlichkeiten. Bei Seed 4 wird um 22 Uhr geplante 480-min-Rast nach 176 Minuten um 00:56 geschnitten; HP/MP/STA 83/26/100, 304 Restminuten nicht gebucht. Kurze erste Rast um 18:15 + spätere Verlängerung ergibt 10 statt 19 Unterbrechungen; 60/60/360 erzeugt 237 statt 128 Würfe über 128 Verläufe. R2-B beseitigt das zweite Problem, aber **nicht** jede spontan geänderte Nacht.

Zusatzprüfung vor Freigabe: natürlicher Mehrtages-/Dauerschlaf, wiederholte Ein-Stunden- und Tages-Nacht-Ketten; sicherstellen, dass ein zusammenhängender PULSE-Block nicht unbegrenzt Schutz gewährt. Falls hierfür neue Blockgrenzen nach beispielsweise einer vollständigen Rast/Nacht nötig wären, eigenständige Designoption mit Nutzerfreigabe, nicht verdeckt durch R2 einführen. Bestehende ENT-13 gilt. Keine neuen Uhrzeitwürfe im Pilot.

**Regenerationswerte:** ENT-451 ist ausdrücklich als Nutzerentscheidung/Planungsrichtung festgelegt: HP 10 %, MP 15 %, STA 50 % pro Stunde Rast; Reise HP 0 %, MP 5 %, STA 10 % pro gebuchter Stunde. .326 führt diese bereits aus (Registertext zur Umsetzung und Kanon User15-D1 noch älter). Nicht auf 25 %/0 % STA zurücksetzen; vor Integration Zielstand und Abnahmehistorie abgleichen und Dokumentation bei nachgewiesener Annahme aktualisieren. Regeneration bleibt vom neuen Hausrecht unabhängig. Keine zusätzlichen Schlafboni im Pilot. Rechenrundung und Vorschau müssen bei Unterbrechung übereinstimmen.

## Offene Entscheidungen A–E

| Wahl (lokale Kennung) | Empfehlung | Designpräzisierung |
|---|---|---|
| B1 – Entdeckung | B | Eigene Sichtung, Spuren, glaubwürdige Hinweise; örtliche Bestätigung; keine erzwungene Questannahme oder automatische Kenntnis aller versteckten Individuen. Normale Jagd bleibt immer möglich. |
| B2 – Wunden | B | Verwundetes Individuum behält Identität/Beute; kurze Schonfrist, danach langsame Erholung in real gebuchter Weltzeit. Keine Instantheilung, aber auch kein endloses Abtragen durch risikofreie Kurzangriffe. A als Kontrollversuch, Erholungswerte separat kalibrieren. |
| D1 – Entwicklung | B | Eigene Nutzung der tatsächlichen Waffe und Skills, freie Attributwahl, auch Rogue mit STR-Schwert oder Schwert-Mage. Kein früher Zwangsweg. Iron-Fehlklassifikation separat beheben. Eine bekannte gewünschte, bereits verdiente Richtung darf einen der drei Plätze sichern, keine Gratis-Spezialisierung. Zwei Kampfquellen sind ein Testminimum, kein Beweis, dass längerfristige Auswahl/Qualität balanciert ist; Attributinvestition und echte Erfahrung sichtbar machen. Kein Übungs-/Elitezwang. |
| D2 – Technik | B | Zunächst ein echtes, alternatives Stilpaar über vorhandenes Evolutionssystem; kein separates Signature-System. Standard und Alternative müssen je in mindestens einer realistischen Lage sinnvoll sein. |
| A1 – Gegner | B | Ein angekündigter gebundener Anlauf mit realer Antwortmöglichkeit, inkl. normaler Bewegungs-/Nebenaktionswahl; keine pauschalen ATK/Konterboni. Kein garantierter Schlag nach Tod/Flucht. Boss-/Gruppenausbau erst nach Soloerprobung und sichtbarer Animation/Log-Parität. |
| C1 – Material | B | Einzelner belegter Fund erschließt passende Wahl; keine Drei-Material-Pflicht und kein pauschal bester Trophäeneffekt. Gleichwertige, situationsabhängige Optionen innerhalb bestehender dynamischer Gearqualität/-ränge. Regal bleibt attraktiv. |
| C2 – Bezahlung | B, bedingt | Einmal bestätigten Gesamtbetrag (Materialanrechnung berücksichtigen) bei Auftrag zahlen, dann Abholung ohne zweite Zahlung. Einfacher als Raten. Nur akzeptieren, wenn Nachfolger/gleichwertiger Transfer oder vollständige belegte Rückabwicklung technisch zuverlässig und erreichbar ist. Sonst lediglich C1; nicht Material und Geld unrettbar binden. |
| E1 – Feldquest | B | Echte ODER-Bedingung und freiwillige Folge. Räumen muss später real eine passende kürzere Route öffnen; Eskorte darf anders helfen. Die bisherigen beiden 560-Minuten-Routen beweisen noch keine Wegwirkung. Ein Vertrag, eine Abrechnung, kein Pflicht-Folgeauftrag. |
| E2 – lokale Versorgung | A zunächst, B gezielte Folgeprobe; C als weitere Option | Die 12 G → 380 G/1690 XP aus lokalem Einkauf sind ein echter Fehlanreiz, aber zu niedrige pauschale Tarife verschließen das Regal. Erst getrennt XP testen; Gold nicht dauerhaft ausnehmen, später Aufwand/Warenwert modellieren und A/B/C auf Kaufkraft und Progression vergleichen. Keine rückwirkenden Preise, keine künstlichen Zusatzwege, keine generelle Kürzung anderer Familien. |

## Umsetzungsempfehlung

1. R0/D0: wahrheitsgetreue Anzeigen und unabhängige Iron-Korrektur. R1 direkt danach separat, weil der Gilden-Übernachtungsfehler bereits konkret aus dem Nutzertest belegt ist. R2 eigener Schalter/Test; keine neue Gefahrenrate. 
2. B1–B3 und D1: zwei unterschiedliche exemplarische Reviere, normale Jagd parallel, eigene Entwicklung verständlich und planbar machen. Kein neuer Gildenzwang. Eine natürliche Spielprobe ausliefern, noch keine Ausweitung auf alle Regionen/Monster.
3. A1/A2, dann D2: tatsächliches, sichtbares Gegenspiel (u.a. Fernkampf, Ausweichen, Blocken); nicht zugleich die neue Gegneraktion und neue Technik bewerten.
4. C1 Beratungs-Pilot; C2/C3 erst mit sicheren Ansprüchen und echter Zeit. E1/E2 separat an bestehende Questarchitektur anschließen, E3 Zahlenvergleich später.
5. Übergreifende Probe: Spur → Jagd → Rückzug/Rast → Wiederfund → Material → Auftrag → tatsächliche Zeit → Abholung → Ausrüstung → Kampf → eigener Klassenbeleg. Separat echte Wegalternative → Questabschluss → Wiederreise. Refold/Revision/HUD und Freitext; keine doppelte Gold-/XP-/Itembuchung, kein neuer Parallelzustand. 
   
Offene festzulegende Werte: Dauer öffentlicher Rastfenster und lokale Öffnung/Schlafrechte, Heilung der Bestie, ggf. belegte Klassenpraxis-Schwellen, konkrete Stileffekte, Werkstattfristen/Preise und Tarifwerte. Nutzerbeschlüsse erst nach expliziter Wahl ins Register/Kanon übernehmen.