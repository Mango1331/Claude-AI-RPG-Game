# GD5 · Integrationsstand für das unabhängige GPT-Review

**20.12.2026 · Technischer Kandidat, keine Produktfreigabe.** Die sechs Fachpläne laufen zusammen in der Produktarchitektur ab [A0 .326](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/0f4fcb4c42590e5da72e155bc881ac9ca50f0f91). A0 bleibt an diesem Stand. Die vielen gekoppelten Änderungen und der ausdrückliche Prüfvorbehalt sind der Grund für den eigenen Branch `experiment/avereth-gd5-integration`. Die Versionsanzeige der Basis bleibt .326. Für Befunde immer den Commit mit angeben.

[Entscheidungen](GD5_ENTSCHEIDUNGEN.md) · [GPT-Gegenreview](GPT_GEGENREVIEW_GD5.md) · [Register ab ENT-522](../../ideenregister/REGISTER.md#ent-522) · [Etappenberichte im Produktbaum](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/ca5fd5a28c8f767723419265c937aa9feb656713/avereth-engine/docs/GD5.md)

[Prüfcommit ca5fd5a2](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/ca5fd5a28c8f767723419265c937aa9feb656713) · [Gesamtdiff seit A0](https://github.com/Mango1331/Claude-AI-RPG-Game/compare/0f4fcb4c42590e5da72e155bc881ac9ca50f0f91...ca5fd5a28c8f767723419265c937aa9feb656713) · [Zusatzprüfungen](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/ca5fd5a28c8f767723419265c937aa9feb656713/avereth-engine/tools/gd5_checks.mjs) · [Messdaten](GD5_ABNAHME.json)

## Auftrag und fester Vergleich

Der Nutzer hat alle B-Richtungen zur **Integration** gewählt. Bei E2 bleibt A im Produkt. B wird getrennt untersucht. Alle neu gewählten Detailwerte unten sind vorläufige Spieltestwerte. Keine neuen Ränge, keine neuen Pflichtressourcen, keine Änderung der Regeneration oder der Questtarife. Die Sachentscheidungen und die Grenze zur Freigabe stehen in ENT-522 bis ENT-527. GD1–GD4 und die damaligen Versuchsdaten bleiben historische Vergleichswerte.

| Etappe | Prüfschritt und Code | Ergebnis der Teilprüfung |
|---|---|---|
| 1 | [R0, D0 und Iron](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/129d66b1) | 213/213 |
| 2a | [Hausrecht](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/2424177c) | 509/511, nach Korrektur von Vorplatz und Hallenprobe 33/33 |
| 2b | [PULSE](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/e30aac7c) | 80/80 mit 128 gepaarten Starts |
| 3 | [B · freie Jagd](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/1d0bf805) | 47/47 |
| 4 | [D1 · verdiente Klasse](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/e850366b) | 214/215, korrigierte Belegprobe 24/24 |
| 5 | [A · Anlauf](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/f5e00439) | 175/177, nach Anpassung synthetischer Klassenprofile 7/7 |
| 6 | [D2 · Technikpaar](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/db948cf8) | 79/79 und 30/30 |
| 7 | [C · Werkstatt](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/5d2776a8) | 205/205 |
| 8 | [E · Feldvertrag und Wegwirkung](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/bb656e29) | 177/180, nach Korrektur des Ortsziels und Hallentests 192/192, Feldprobe 27/27 |
| 9a | [Verbund, Gegenproben und E2](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/892780c8) | 44/44 GD5 und Feldverträge, vier isolierte HUD-Lieferungen |
| 9b | [Gesamtprüfung](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/ca5fd5a28c8f767723419265c937aa9feb656713) | 1.303/1.303 · ST 80/81, danach 81/81 · Offline-Wiedergabe |

## Eine Reise durch die Systeme

Die [durchgehende Probe](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/892780c8/avereth-engine/tests/v4/gd5_chain.test.js) beginnt mit einem Warrior in Alderwatch, Seed 2. Die Probe stellt 500 G und 9.100 XP bereit, vergibt die freien Punkte über den normalen Handler und startet die Jagd auf L14. Damit ist die Finanzierung kein Ergebnis der Jagd. Die Wege buchen die Entfernung der Engine mit Ankunft, ohne zufällige Zwischenfälle. Die Kampfbefehle laufen durch die Kampfengine. Ein gemeinsames Ereignisprotokoll ab Startzustand wird am Ende als JSON neu gefaltet.

1. Pale Wicks auf der Karte finden, anreisen, die hohe Kerbe untersuchen, der Spur folgen. Zwei Mal 15 Minuten. Der Spieler kann nach der Sichtung noch abziehen.
2. Annäherung, Heavy Slash, erfolgreiche Flucht. Split Tusk hat 156 HP, der Spieler 61. Die Flucht bringt keinen Klassennachweis. In 180 Minuten freier Rast erholt sich das Tier auf 166, der Spieler auf 133. Dieselbe Fährte führt zur selben Entität. Der Sieg hinterlässt Haut und Stoßzahn.
3. Am Schmiedeschalter Red Nails das Schwert mit Rampart wählen. 180 G abzüglich 3 G für den Zahn, 177 G bestätigt. Bis zur Abholung vergehen 5 Minuten Weg, 1.430 Minuten außerhalb der Werkstatt und 5 Minuten zurück. Das Schwert ist exakt bei Fälligkeit abholbar, 323 G bleiben. Das Stück erhöht den Angriff in Nahkontakt.
4. Schwert ausrüsten, Iron vormerken, nochmals gewöhnlich jagen. Der Extractor liefert eine geskriptete reguläre Begegnung mit einem L11-Tier. Der zweite eigene Sieg belegt die Kampfrichtung, der Aufstieg auf L15 erlaubt die Wahl **Iron Warrior**. Das Neuladen reproduziert auch Wunde, Beutehistorie, Auftrag, Ausrüstung und Wahl. Gegenfall Seed 7 mit L8-Tier ergibt trotz L15 erst einen passenden Beleg.

Die reguläre SillyTavern-Kampagne prüft die Hostanbindung separat. Sie spielt diese spezielle Kette nicht per Browser nach. Zwei weitere Einstiege für eine unabhängige Prüfung sind die Friedensentscheidung bei Clovermeet und der Vertrag an The Low Press mit seinem späteren Rückweg.

## Was jeweils entscheidet

### [R](GD5_R_RAST.md) · ENT-522

Der direkte Weg bleibt `#rest`, daneben `#wait` ohne Heilung. Eine Gildenbank erlaubt 06–22 Uhr kumulativ 120 Minuten Ruhe je Halle und Tag. Warten setzt Aufenthalt voraus. Übung braucht denselben Zugang. Die besetzte Gilde darf nachts bedienen. Für den nachgewiesenen Ladeninnenraum gilt die Handelszeit 06–19 Uhr. Eine Adresse kann einen Vorplatz bezeichnen.

Das Gasthaus bietet der aktuellen Gruppe ein gemeinsames Zimmer zum lokalen Tabellenpreis für 1.440 Minuten an. Eine unspezifische Fremdleistung deckt nur den Spieler. Eine belegte Gastnacht kann die Gilde nach einer Eskorte gewähren. Nur explizit gedeckte Zeit wird gebucht. Bekannte Alternativen sind Auskünfte, Reise und Zahlung getrennte Entscheidungen. Draußen bleibt das Lager kostenlos. Die bestehenden Gefahren einschließlich Dungeon gelten fort.

**R2.** Die Folge 15 + 60 + 405 in derselben Nachricht hat bei gleicher Lage dasselbe Zeitfenster wie 480 Minuten. Der Schnitt landet im betroffenen Schritt, die Regeneration rundet je wirklich gebuchtem Teil.

Die Folge 60 + 60 + 360 + 1.440 + 1.440 als einzelne Befehle blieb im ruhigen Test bei einer Entscheidung für 3.360 Minuten. Das ist eine **offene Freigabefrage**. Eine spätere spontane Verlängerung kennt die erste Entscheidung noch nicht. Eine neue Grenze etwa nach einer vollen Nacht benötigt laut Gegenreview einen eigenen Nutzerbeschluss. Kein Stundenwurf.

### [B](GD5_B_REVIER.md) · ENT-523

Zwei feste Gebiete im vorhandenen regionalen Bestand. Clovermeet trägt die weiße Wachsspur von Inkfoot, Pale Wicks die Kerbe von Split Tusk. Hinweise werden erst nach Besuch oder über einen zuordenbaren passenden Ortsbericht sichtbar. Ein Hinweis beweist keinen Kontakt. Lokale Untersuchung und Verfolgung, gewöhnliche Jagd daneben. Der örtliche Anker bindet ein Eliteprofil am oberen Ende des lokalen Bands. Nach Schaden und Abwesenheit 120 Minuten Schonzeit und anschließend 5 % je voller Stunde. Beute bleibt am Individuum. Andere Gebiete, Mehrdeutigkeiten in freier Sprache und Langzeitbalance sind gesondert zu prüfen.

### [D](GD5_D_ENTWICKLUNG.md) · ENT-524

Skill, tatsächliche Waffenfamilie und Gegnerstufe beim Treffer sowie qualifizierte Defensivnutzung begründen Richtungen. Zwei geeignete gewonnene Kämpfe, für Hybrid zwei Quellen je Seite. Vergebene Punkte und Taten ordnen die Wahl. Enduring ist der allgemeine Ausdauerweg. `#class prefer Iron` reserviert erst nach Verdienst einen Platz. Der Wunsch ist vor dem Angebot veränderbar.

Derzeit kann die Anforderung eigener Siege reine Unterstützung benachteiligen. Bei geeigneter präziser, beweglicher Technik gibt es einen Anspruch mit zwei Entwicklungsoptionen. Der Vorgänger entfällt bei Wahl. Am Long-Lunge-Beispiel kosten die Varianten 8 und 10 STA im Grundprofil. Auf P5 blieben nach derselben physischen Antwort 44 HP und 93 STA bzw. 46 HP und 91 STA. Wer genau 7 STA hat, kann im Beispiel nur die sparsame Version verwenden. Gegen Magie hilft der physische Schutz nicht.

### [A](GD5_A_ANSTURM.md) · ENT-525

Das erste geprüfte Eliteprofil kann im Duell einmal aus MEDIUM nach SHORT anlaufen. Die Warnung braucht eine echte freie Antwort. Annäherung stoppt, Abstand führt zum Fehllauf, Stehenbleiben erlaubt die normale Bewegung mit Angriff und bestehender Abwehr. Die Regie verwendet die gebuchten Schritte. Der schnelle Testmagier erhält nach Flame Lance die Warnung und weicht aus. Bei langsamer Eröffnung handelt das Tier zuerst regulär. Die Bedrohung muss im persönlichen Spieltest auch bei schnellem Animationsablauf lesbar bleiben.

### [C](GD5_C_WERKSTATT.md) · ENT-526

Handel → Workshop oder `#workshop` am passenden Schalter. Beratung und verbindliche Bestätigung sind getrennt. Nur ein genau bestätigtes Angebot verbucht ein freies, belegtes Material und den angezeigten Preis.

Die Anrechnung ist auf 30 % des Tabellenpreises begrenzt. Fine F/E, 24 Stunden, vorhandene Ausrüstungseffekte, Pfeillose zu zehn Stück und leere Köcher. Abholung an der Werkstatt oder einem besetzten Gildenschalter. Beim Tod vor Fälligkeit Rückgabe von Geld und Material, ab Fälligkeit Herausgabe des Werkstücks. Bei Tod ist tagsüber auch die örtliche Verwahrung zuständig. Bei sonstiger Abwesenheit bleibt die Gildenübergabe ab Fälligkeit. Keine zweite Zahlung. Veraltete Angebote und doppelte Einlösung sind gesperrt.

### [E](GD5_E_VERTRAEGE.md) · ENT-527

An geeigneten benannten Zielen von `open` stehen DISABLE und BRING als vollständige Alternativen auf einem Aushang. Ohne gemessenen Wildnisabschnitt bleibt das Einzelziel. Der Späher reist nur bei gewähltem Geleit mit und bleibt am Ziel. Bei Abgabe erhält die aktuelle Gruppe für 24 Stunden Gastrecht in dieser Halle, falls kein Zimmer aktiv ist.

Räumen entfernt auf der passenden Verbindung den Umwegfaktor 1,3, auf 5 Minuten gerundet und mindestens 10 Minuten für den Abschnitt. Es bleibt ein Fußweg mit gewöhnlichem Risiko. The Low Press insgesamt 20 → 15 Minuten, beim Geleit allein 20 → 20. Das gilt auch rückwärts und nach Neuladen. Abbruch nimmt die Öffnung nicht zurück. Wer beides erledigt, bekommt einen Beleg mit beiden Wegen und genau eine Vollabrechnung am Ausgabeschalter. Ein belegter Abschluss kann ab dem nächsten Brett-Tag eine Bergung des Routenbuchs ergeben. Reguläre Konkurrenz, keine Pflicht und keine garantierte Listung. Abweichende Übergabekosten zwischen Alternativen sind im Pilot ausgeschlossen.

## E2 · Isolierte Tarifuntersuchung

[Rechenweg](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/892780c8/avereth-engine/tools/gd5_e2.mjs) mit `node tools/gd5_e2.mjs` im Engine-Ordner. Vier vollständig über die HUD-Auswahl ausgelöste Versorgungsverträge mit geskripteten Antworten in Alderwatch, je mit Einkauf vor und nach Annahme. Novice L1 Seed 7 und Proven L15 Seed 2, jeweils Warrior, 30 G nach Registrierung, 0 Rest-XP. Proven ist ein gesetzter Rangprüfpunkt. A ist die echte Abrechnung. B und C rechnen auf Kopien des Bogens unmittelbar vor Abgabe. Keine anderen Familien, keine Änderung bestehender Angebote.

| Rang und Fall | Einsatz | Brutto | Netto | Kasse | XP | Nach einem Auftrag | Stufe nach fünf gleichen XP-Beträgen |
|---|---:|---:|---:|---:|---:|---|---:|
| Novice A, B, C | 3 | 45 | 42 | 72 | 225 | L2 + 125 | 5 |
| Proven A | 12 | 380 | 368 | 398 | 1.690 | L16 + 190 | 19 |
| Proven B | 12 | 380 | 368 | 398 | 225 | L15 + 225 | 15 |
| Proven C | 12 | 190 | 178 | 208 | 225 | L15 + 225 | 15 |

- Jeweils 30 Minuten ab Brett. Bei Einkauf vor Annahme 0 statt 30 Minuten ab Annahme. Der Vorrat hat seinen Preis bereits gekostet. Ein Vertrag bleibt eine volle Leistung für die Gilde. Die letzte Spalte ist nur eine Hochrechnung der XP mit `awardXp`, keine Behauptung über fünf tatsächliche Listungen, Beförderung oder Reisemöglichkeiten.
- Faktor 1,5 einmal auf den XP-Betrag angewandt ergibt 338 statt 225, bei Proven A 2.535 statt 1.690. Von L15 ohne Rest entsprechend L15 + 338 bzw. L16 + 1.035. Nach fünf solchen XP-Beträgen L16 bzw. L22. Andere Start-XP erklären, weshalb ein historischer Lauf anders endet.
- Kaufkraft des [früheren 297-G-Vergleichsstücks](GD5_E_VERTRAEGE.md) bei sonst gleichen Preisen ohne Verkauf. A/B haben 101 G übrig, C fehlen 89 G. Für das 177-G-Schwert aus der Verbundprobe blieben bei **bereits vorhandenem** Zahn 221 bzw. 31 G. Novice hat in dieser Rechnung für keines der beiden genug Geld. Keine gleichzeitige Veräußerung des Werkstoffs angenommen.
- **Folgerung.** B bremst den Stufensprung und lässt die starke Goldquelle stehen. Das erleichtert die getrennte Bewertung. C schließt unmittelbar eine Ausrüstungsoption. Beide Beispielwerte brauchen weitere Spielbelege zum Verhältnis von lokalem Einkauf und riskanter Beschaffung. A bleibt vollständig erhalten.

## Technische Abnahme und kritischer Eigenreview

**Engine.** Node 24.22.1, `npm run test:release` mit 1.303/1.303 in 188 Dateien, 254,7 s. Keine Auslassungen, Abbrüche oder bekannten Fehler im Ergebnis. Gestartet auf bb656e29 mit den lokalen Produkt- und Teständerungen aus 892780c8. Nach der Prüfung kamen nur der eigenständige Prüflauf und Berichte hinzu. Die 44 gezielten Tests überschneiden sich mit dem Release-Profil. Beide Anzahlen nicht addieren.

**Host.** SillyTavern 1.19.1 in einer neu angelegten, markierten Sandbox mit lokalem Mock. Beim ersten Durchlauf 80/81 in 242 s. Die Browserkonsole meldete beim Bearbeiten einmal `Stale origin or records before write` aus `saveChatConditional`. Alle Einzelprüfungen zum Zustand vor und nach dem Editieren, zur Wiederaufnahme und zum Neuladen bestanden. Der Befund passt zu [TECH-17](../../ideenregister/REGISTER.md#tech-17) und dem [früheren Bericht](../AVERETH_ARCHITEKTURTRANSFORMATION_PAKET_5.md). Der Schreibschutz, der Host und die Smoke-Prüfung sind gegenüber A0 unverändert. Wiederholung auf 892780c8 ohne gleichzeitigen Release-Test 81/81 in 201 s, null Seitenfehler. Ein erfolgreicher Zweitlauf schließt ein sporadisches Speicherproblem nicht aus. Keine Fehlerunterdrückung.

**Modellverträge.** Die vorhandene Sandbox 1.19.0 wurde bei der Versionsprüfung ohne Kampagnenstart abgewiesen. In der eigenen 1.19.1-Sandbox liefen `campaign -- demo`, `verify`, `engine` und `replay` mit lokaler Aufzeichnung. 13 Entscheidungen, vier Eingaben, zwei Antworten, keine bezahlten Aufrufe. Die Zustandskennung steht in den Messdaten. Die Referenzaufnahme zeigt die allgemeine Hostkette. Natürliche Formulierungen und visuelle Lesbarkeit der neuen Optionen bleiben Gegenstand einer Spielprobe.

**Zusatzprüfungen.** Eine reservierte Nacht in Pip & Pint ab der Gildenhalle um 22 Uhr bucht 5 + 475 Minuten. Ohne Buchung oder bei Abmarsch um 05:58 Uhr zum selben Ziel 06:00 Uhr vergehen nur 5 Minuten. Die Werkstattprüfung mit abwesendem Hersteller ließ nach dessen Tod an der unbesetzten Halle keine Einlösung zu. Nach Dienstantritt des Gildenpersonals war je nach Ausfallzeit genau einmal Erstattung oder Abholung möglich. Bei unverändertem Brettbestand und 128 unabhängig eingesetzten Datumswerten in Alderwatch waren 16 Angebote mit vollständigen Alternativen unter den gewählten Kandidaten. Das misst keine Wahrscheinlichkeit in einer fortlaufenden Kampagne.

**Dauer einer Rast.** Am Startvorplatz ab 18:15 Uhr, je 128 Seeds und das Ende nach der ersten Unterbrechung, ergeben sich vier Unterbrechungen bei einer gewählten 480-Minuten-Pause. Bei erst nachträglich gewählten 60 + 60 + 360 oder 15 + 465 Minuten sowie bei zwei weiteren Tagen nach 60 + 60 + 360 jeweils eine. In jeder Reihe genau 128 Fenster. Dieser Ort und diese Zustände unterscheiden sich von der Wildnisprobe im GPT-Bericht. Der Vorteil der spontanen Verlängerung ist real. Für die spätere Wahl einer Grenze sollten eine abgeschlossene Nacht und ein ausdrückliches erneutes Aufschlagen des Lagers getrennt getestet werden.

**Ressourcen und Skalierung.** Der Atlas projiziert nur die sichtbare Spur. Für Routen werden belegte Passagen je Planer aus den Verträgen ermittelt. Auftragsangebote werden beim Aufruf am Schalter aus dem aktuellen Inventar gebildet. Keine stündliche Weltsimulation. Die zusätzlichen Durchläufe über Anker bei Zeitfortschritt und über Verträge für die Reiseplanung sollten mit alten, sehr großen Kampagnen profiliert werden. Der Pilot belegt funktionale Korrektheit in den genannten Fällen, keine Latenzgarantie.

## Prüfpunkte für GPT und Fortsetzung

1. Von der angegebenen Basis zum festen Prüfcommit vergleichen. In `avereth-engine` zuerst `npm run test:quick -- gd5 quest_field mv317_growth u38_bow_growth`, danach `node tools/gd5_checks.mjs` und `node tools/gd5_e2.mjs`. Vollprüfung und isolierter Host nach [01](../../01_ARBEITSWEISE_GPT_CODEX.md). Keine echte Modellverbindung und keine private Installation erforderlich. Für Wiederaufnahme am angegebenen Branchkopf beginnen und vorher beide Remote-Stände prüfen.
2. Besonders kritisch sind Zugangswechsel, unbekannte Angebote, Gruppenwechsel und absolute Zielzeit, veraltete Fährten und Mehrdeutigkeit, persönliche Beteiligung von Unterstützern, sichtbare Antwortzeit des Anlaufs sowie Materialbindung, Ausfall vor und nach dem Termin und Wegzeit nach Abbruch. Die Tabellen nennen gezielte Stichproben. Sie belegen keine allgemeine Balance.
3. Die neuen Auswahlfelder sind für bekannte Optionen bestimmt. Freie Handlungen laufen über die vorhandenen Planerbefehle und Prüfungen. Die Werkstatt verlangt für eine Zahlung die explizite Bestätigung über den Handel oder den exakt angezeigten Textbefehl. Narrator und Extractor dürfen keinen Auftrag, Wegvorteil, Lohn oder zusätzliche Beute erfinden. Eine Probe mit echten Modellen steht aus.
4. Übernahme, Produktversionsnummer, Blockgrenze bei Dauerrast und weitere Verteilung der Inhalte bleiben gesonderte Entscheidungen. Kein Merge, keine Installation in einem persönlichen Profil, keine automatische Freigabe.
