# Befundverzeichnis · Gesamtarchitekturprüfung A0 .298 (Claude)

Zurück zum [Hauptbericht](README.md) · [Messungen](MESSUNGEN.md) · [Werkzeuge](werkzeuge/README.md)

Dieses Verzeichnis ist aus den strukturierten Bereichsergebnissen und den Prüfurteilen erzeugt (`werkzeuge/gen_befunde.mjs`). Es enthält alle 87 Befunde der zehn Prüfbereiche und 19 Ergänzungen aus der adversarialen Prüfung. Die Texte der Bereiche sind sinngemäß unverändert; Korrekturen der Prüfung stehen jeweils darunter und haben Vorrang.

**Lesart der Prioritäten:** *Bereich* ist die Einstufung des prüfenden Bereichs, *Prüfung* die der adversarialen Gegenprüfung, *Ende* das Urteil dieses Berichts (nur bei C3-01, C3-02 und H-02 abweichend, Begründung im Eintrag). P1 = dringend, im natürlichen Spiel schädlich; P2 = hoher Wert, als Nächstes; P3 = sinnvoll, wenn das Gebiet ohnehin berührt wird; P4 = nicht tun oder bewusst lassen. Es gibt nach der Prüfung **keinen P1-Befund**.

**Bewertung:** ++ deutlich besser · + besser · 0 neutral · − schlechter. Aufwand S/M/L. *Relevanz* bezieht sich auf das natürliche Spiel (persönliche Läufe User23–33), nicht auf den KI-Runner. *künstlich* markiert Befunde, die nach der Prüfung kein echtes Problem beschreiben.

**Bereiche:** A · Engine und Modellarchitektur · E · Performance und Ressourcenverbrauch (Messungen) · B · Weltzustand und Weltgedächtnis · C1 · Quests und Gilde (Questarchitektur als Vorbild) · C2 – Kampf, Fähigkeiten und Charakterentwicklung · C3 · Inventar, Ausrüstung, Loot und Handel; Gruppen und NPC-Begleitung; Reisen und Weltinteraktionen · D · Spielbühne, direkte Befehle und Freitext · G – Bilanz früherer Architekturentscheidungen und Forschungsbilanz · F – Technische Altlasten und Testarchitektur · H · Externe Recherche: Spiel- und LLM-Architekturmuster (mit Abgleich an A0 6a32b6ca)

**Themenpakete:** W = Wartezeit · S = Speicherung · O = Orte/Identität · Q = Quests/Gilde · H = Handel · K = Kampf/Progression · L = Altpfade (TECH-03) · R = Regeln/Prosa-Leser · T = Tests/Release · U = Bühne/UI · P = Prompts · X = bewusst lassen

## Übersicht nach Endpriorität

Verteilung der 87 Bereichsbefunde nach Endurteil: P2 12 · P3 47 · P4 28 (vor der Prüfung: P1 4 · P2 35 · P3 34 · P4 14). Prüfurteile: teilweise 47 · bestätigt 40.

| ID | Paket | Befund | Bereich → Prüfung → Ende | Urteil | Relevanz | künstlich |
|---|---|---|---|---|---|---|
| [A-04](befunde/A.md#a-04) | L | Pfad A, Ruleset 1, V3-Zweige und tote Wiederverwendungsparameter leben in Runtime, Planner und Tests weiter | P2 → P2 → **P2** | teilweise | keine |  |
| [C1-01](befunde/C1.md#c1-01) | L | v1-Gildenvertragspfad: zweiter Richter ohne Erzeuger | P2 → P2 → **P2** | bestätigt | gering |  |
| [F-02](befunde/F.md#f-02) | L | Das Kompatibilitätsfenster ab .132 und die Ruleset-1-Korpora erzeugen bei jeder Vertragsänderung neuen Altcode im Produkt | P2 → P2 → **P2** | teilweise | gering |  |
| [F-03](befunde/F.md#f-03) | L | V3 und Pfad A sind im Produkt abgeschaltet, aber Einstellungen, README, rund 700 Zeilen Code und 432 Tests halten sie scheinbar am Leben | P2 → P2 → **P2** | bestätigt | gering |  |
| [B-03](befunde/B.md#b-03) | O | Personenidentität hängt an der exakten Orts-ID: Wiederkehrer werden doppelt angelegt | P2 → P2 → **P2** | bestätigt | hoch |  |
| [C1-04](befunde/C1.md#c1-04) | Q | Fangen, Geleiten mit Auftrag und Bewachen nur per #field oder Button erreichbar | P2 → P2 → **P2** | teilweise | hoch |  |
| [G-01](befunde/G.md#g-01) | R | Das additive Muster „eine Korrektur pro Beobachtung“ kehrt nach dem Rückbau zurück | P1 → P2 → **P2** | bestätigt | gering |  |
| [G-02](befunde/G.md#g-02) | R | 27 benutzte Ablehnungsgründe ohne Klasse fallen auf P zurück, D-Evidenzprüfungen haben den Rückbau überlebt | P2 → P2 → **P2** | bestätigt | mittel |  |
| [E-01](befunde/E.md#e-01) | S | Verifizierte Ganzchat-Speicherung ist der größte lokale Kostenblock und wächst linear | P2 → P2 → **P2** | bestätigt | mittel |  |
| [F-01](befunde/F.md#f-01) | T | Die exakte Goldreferenz über historische Korpora ist Release-Pflicht und auf A0 rot, obwohl alle Invarianten halten | P1 → P2 → **P2** | teilweise | keine |  |
| [E-02](befunde/E.md#e-02) | W | Spürbare Wartezeit ist Modellzeit; der Weltabgleich sperrt die nächste Eingabe im Median 16,6 s | P2 → P2 → **P2** | teilweise | hoch |  |
| [E-03](befunde/E.md#e-03) | W | Das ausgelieferte Erzähler-Preset schaltet Streaming aus, obwohl ENT-256 Streaming als persönliche Einstellung festlegt | P2 → P2 → **P2** | bestätigt | hoch |  |
| [A-02](befunde/A.md#a-02) | H | Planner-Reparaturaufrufe, wo die Engine deterministisch entscheiden könnte: 44 % betreffen Geldbelege | P2 → P3 → **P3** | teilweise | gering |  |
| [C3-01](befunde/C3.md#c3-01) | H | Sechs Handelseingänge mit eigenen Vorprüfungen auf einer Buchungsgrenze; .291 rein additiv, Freitextkauf bucht nie direkt | P1 → P2 → **P3** | teilweise | gering |  |
| [C3-02](befunde/C3.md#c3-02) | H | Preisnachweis im Planner-Vertrag treibt die Reparaturen bei Handelszügen | P1 → P2 → **P3** | teilweise | gering |  |
| [C3-03](befunde/C3.md#c3-03) | H | Prosa-Nachweisschicht über sieben Module (über 325 Regexe), eingefroren, aber tragend und durch Tests festgeschrieben | P2 → P3 → **P3** | teilweise | gering |  |
| [C3-04](befunde/C3.md#c3-04) | H | Drei Besitzdarstellungen: Vorlagen-IDs im Bogen, gespiegelte Objekte und Ausrüstung als String oder Stück | P2 → P3 → **P3** | teilweise | gering |  |
| [C3-05](befunde/C3.md#c3-05) | H | Rangwerte an drei Stellen mit auseinanderlaufenden Kurven | P2 → P3 → **P3** | teilweise | gering |  |
| [C3-06](befunde/C3.md#c3-06) | H | Händlererkennung der Theke per Rollen-Regex trifft etwa 30 %; Atlas-Diensttypen und Tag-Haken werden nicht genutzt | P2 → P3 → **P3** | teilweise | mittel |  |
| [C3-07](befunde/C3.md#c3-07) | H | Dienstarten als 48 verstreute Verzweigungen; eine Registry nach dem Muster der Quest-Blöcke fehlt | P2 → P3 → **P3** | teilweise | gering |  |
| [G-03](befunde/G.md#g-03) | H | Prosa-Evidenz wandert in den Finanz-, Handels- und Agency-Pfad, entgegen den Einfrier- und Vereinfachungsbeschlüssen | P2 → P3 → **P3** | teilweise | gering |  |
| [H-02](befunde/H.md#h-02) | H | Preisbelege aus dem Freitext sind die häufigste Reparaturursache; im CRPG-Standard bestimmt die Engine den Preis | P2 → P2 → **P3** | teilweise | gering |  |
| [C2-F4](befunde/C2.md#c2-f4) | K | Effektarten über viele Stellen verstreut, Verteidigungsliste sechsfach kopiert | P3 → P3 → **P3** | bestätigt | keine |  |
| [C2-F5](befunde/C2.md#c2-f5) | K | Doppelte Angebots- und Annahmelogik der Progression, bis zu vier Forge-Anfragen nacheinander | P3 → P3 → **P3** | bestätigt | gering |  |
| [C2-F6](befunde/C2.md#c2-f6) | K | Kampforchestrierung steckt im V3-Modul engine.js, mit vier gleichartigen Eröffnungswegen | P3 → P3 → **P3** | teilweise | gering |  |
| [C2-F7](befunde/C2.md#c2-f7) | K | Kampfsimulation meldet 13 % Unentschieden als Werkzeugartefakt | P3 → P3 → **P3** | bestätigt | keine |  |
| [B-05](befunde/B.md#b-05) | L | Kompatibilitätszweige und Ruleset-1-Testbasis für nicht mehr unterstützte Kampagnen | P2 → P3 → **P3** | teilweise | keine |  |
| [C1-02](befunde/C1.md#c1-02) | L | Private Aufträge sind in jeder unterstützten Kampagne unerreichbar, und eine Umstellung auf v2 ist nicht zu empfehlen | P3 → P3 → **P3** | bestätigt | keine |  |
| [C2-F1](befunde/C2.md#c2-f1) | L | Tote Ruleset-1- und Nicht-C-Pfade in Kampf, Inhalten und Tests | P2 → P3 → **P3** | teilweise | keine |  |
| [G-04](befunde/G.md#g-04) | L | Altpfad-Rückbau (TECH-03, 261-B2) ist offen, gewachsen und jetzt durch die Pre-Beta-Politik ungehindert möglich | P2 → P3 → **P3** | teilweise | keine |  |
| [B-01](befunde/B.md#b-01) | O | Faktenabfragen ohne Index: quadratisches Wachstum von Katalog und Kontext | P2 → P3 → **P3** | teilweise | gering |  |
| [B-02](befunde/B.md#b-02) | O | Zu viele Namens- und Referenzauflöser mit verschiedener Normalisierung: Erkennung hängt vom Pfad ab | P2 → P3 → **P3** | teilweise | mittel |  |
| [B-06](befunde/B.md#b-06) | O | Dieselbe Tatsache wird mehrfach gehalten und kann widersprüchlich werden (Status, Beruf, Vertrag, Inventar) | P3 → P3 → **P3** | teilweise | gering |  |
| [C3-09](befunde/C3.md#c3-09) | O | Reiselogik steckt im GO-Handler (443 Zeilen) und in world.js; camp.js als Sonderfall mit 47 Regexen | P3 → P3 → **P3** | bestätigt | gering |  |
| [A-05](befunde/A.md#a-05) | P | Der Planner-Systemprompt ist der alte Interpreter-Prompt plus Zusatzblöcke: ≈12,1k statische Tokens, unabhängig vom Zustand | P3 → P3 → **P3** | teilweise | gering |  |
| [C1-03](befunde/C1.md#c1-03) | P | Extractor-Prompt trägt bei jedem Aufruf etwa 1.850 Zeichen Regeln nur für v1 und private Aufträge | P2 → P3 → **P3** | bestätigt | mittel |  |
| [H-01](befunde/H.md#h-01) | P | Regelprompts sind groß, statisch und wachsen mit Patches; Anweisungsdichte bremst gerade kleine Modelle | P2 → P3 → **P3** | teilweise | gering |  |
| [H-06](befunde/H.md#h-06) | P | Der Erzähler sieht nur 4 Züge wörtlich; ältere Kontinuität hängt an verlustbehafteter Extraktion, obwohl wörtlicher Verlauf billig wäre | P3 → P3 → **P3** | bestätigt | mittel |  |
| [C1-05](befunde/C1.md#c1-05) | Q | Veteran und Elite: Pool an allen Hallen leer, Lohnbänder enden bei Level 29 | P3 → P3 → **P3** | bestätigt | gering |  |
| [C1-07](befunde/C1.md#c1-07) | Q | Vertragsnachlauf an vier Stellen in unterschiedlicher Reihenfolge und Vollständigkeit | P3 → P3 → **P3** | bestätigt | gering |  |
| [C1-08](befunde/C1.md#c1-08) | Q | SUPPLY: Lohn richtet sich nach dem Questlevel, nicht nach dem Warenwert, und gekaufte Ware zählt | P3 → P3 → **P3** | bestätigt | mittel |  |
| [C1-09](befunde/C1.md#c1-09) | Q | Brettmischung: Auf 59,5 % der Novice-Bretter gibt es nur Kampf | P3 → P3 → **P3** | bestätigt | mittel |  |
| [A-01](befunde/A.md#a-01) | R | Einstellungs- und Planbelege werden per Wortlisten über die Erzählprosa geprüft und verwerfen fast alle NPC-Einstellungen | P2 → P3 → **P3** | teilweise | gering |  |
| [A-03](befunde/A.md#a-03) | R | Neben dem Planner lesen mehrere deterministische Leser denselben Spielertext, teils ohne Wirkung | P2 → P3 → **P3** | teilweise | gering |  |
| [B-04](befunde/B.md#b-04) | R | world.js applyWorld ist eine Gottfunktion von 5.438 Zeilen | P2 → P3 → **P3** | bestätigt | keine |  |
| [B-10](befunde/B.md#b-10) | R | Event-Schema und Datenmodell-Doku weichen stark vom Code ab | P4 → P3 → **P3** | bestätigt | keine |  |
| [F-04](befunde/F.md#f-04) | R | applyWorld ist ein Monolith mit 5.436 Zeilen und 63 gemeinsam genutzten Sammlungen und wächst trotz Arbeitsregel weiter | P2 → P3 → **P3** | bestätigt | keine |  |
| [F-06](befunde/F.md#f-06) | R | Die Hälfte des Kommentartexts ist Build- und Review-Historie statt Regelbegründung | P3 → P3 → **P3** | bestätigt | keine |  |
| [G-08](befunde/G.md#g-08) | R | Design-Kanon nach der Freigabe nicht bereinigt, widersprüchliche Altregeln zur Währung | P3 → P3 → **P3** | bestätigt | keine |  |
| [D-02](befunde/D.md#d-02) | S | Wiederherstellung verdichteter Antworten faltet für jede Zeile ab Chatanfang (quadratisch) | P2 → P3 → **P3** | teilweise | gering |  |
| [F-05](befunde/F.md#f-05) | T | Der Testbestand ist nach Build-Historie organisiert und spricht drei abgelöste Modellverträge; Produktumbauten ziehen Dutzende Testdateien mit | P2 → P3 → **P3** | teilweise | keine |  |
| [C3-11](befunde/C3.md#c3-11) | U | Zwei Handelsoberflächen: das alte HUD-Panel neben der Bühnentheke | P3 → P3 → **P3** | bestätigt | gering |  |
| [D-01](befunde/D.md#d-01) | U | Gleiche eindeutige Handlung kostet je nach Einstieg 0 oder N+X: UI-Flags entscheiden statt der Engine | P2 → P3 → **P3** | teilweise | gering |  |
| [D-04](befunde/D.md#d-04) | U | Mischmodus hud_free: großer Abgleichsapparat, praktisch ungenutzt, aber Standard | P3 → P3 → **P3** | bestätigt | gering |  |
| [C2-F2](befunde/C2.md#c2-f2) | W | Volle Weltextraktion bei jeder Kampfantwort blockiert den nächsten Zug | P2 → P3 → **P3** | teilweise | gering |  |
| [D-05](befunde/D.md#d-05) | W | Extractor nach Kampfzügen aus dem HUD liefert oft nichts, kostet aber volle X-Zeit und sperrt Aktionen | P3 → P3 → **P3** | bestätigt | gering |  |
| [E-06](befunde/E.md#e-06) | W | Hostzeit für Speichern und Rücklesen landet nur in der Browserkonsole; die realen Persistenzkosten sind aus Exporten nicht messbar | P3 → P3 → **P3** | bestätigt | gering |  |
| [G-05](befunde/G.md#g-05) | W | §13-Abnahmeziele nie erreicht, Messlatte nachträglich gesenkt, kein messbares Kriterium für II-B | P2 → P3 → **P3** | teilweise | gering |  |
| [G-06](befunde/G.md#g-06) | W | Die Prämisse „Extraktor läuft parallel zum Lesen, Rollen nicht zusammenlegen“ gilt auf der aktuellen Route nicht | P2 → P3 → **P3** | teilweise | mittel |  |
| [F-07](befunde/F.md#f-07) | L | Ein paarlauf-freier Toter-Code-Rest ist klein, aber billig zu entfernen | P4 → P4 → **P4** | teilweise | keine | ja |
| [B-09](befunde/B.md#b-09) | O | Statische Weltdaten in sechs Quellen, verbunden über Namensgleichheit | P3 → P4 → **P4** | teilweise | keine | ja |
| [C3-10](befunde/C3.md#c3-10) | P | Statische Handelsregeln kosten etwa 1.600 Token pro Extraktionsaufruf und etwa 2.000 Token im Planner | P3 → P4 → **P4** | teilweise | keine | ja |
| [C1-06](befunde/C1.md#c1-06) | Q | defineBlock: Breite angemessen, aber drei Urteilskanäle, ein Richter mit Weltwirkung und lückenhafte Doku | P3 → P4 → **P4** | teilweise | keine | ja |
| [C1-10](befunde/C1.md#c1-10) | Q | Übertragbarkeit: Die Prinzipien sind großteils schon übertragen, offen sind nur Händler-Grundbestand und NPC-Anliegen | P3 → P4 → **P4** | teilweise | gering | ja |
| [C1-11](befunde/C1.md#c1-11) | Q | Kleinkram: toter Helfer, ungenutzte Importe, Erzählregel 'no monsters' gegen Feld-Spawns | P4 → P4 → **P4** | bestätigt | gering |  |
| [A-06](befunde/A.md#a-06) | R | Lange Übersetzungsketten von der Modellantwort zur Buchung, getragen von wenigen sehr langen Funktionen | P3 → P4 → **P4** | teilweise | keine |  |
| [C3-12](befunde/C3.md#c3-12) | R | Kleine Altlasten: Kanon §151 Kupfer, purse_cp-Name, irreführender Name explicitTravel, Thekentags ohne Erzeuger | P4 → P4 → **P4** | bestätigt | keine |  |
| [F-08](befunde/F.md#f-08) | R | Ablehnungslogik ist über freie Strings in vielen Schichten verteilt; HUD-Sonderfälle und die V4-zu-V3-Delegation prüfen doppelt | P3 → P4 → **P4** | teilweise | keine | ja |
| [B-07](befunde/B.md#b-07) | S | Weltgedächtnis wächst unbegrenzt, gut ein Fünftel davon sind tote namenlose Kreaturen | P3 → P4 → **P4** | teilweise | keine | ja |
| [B-08](befunde/B.md#b-08) | S | Event-Payloads zu einem großen Teil Audit, Reducer lesen dennoch daraus | P3 → P4 → **P4** | bestätigt | keine | ja |
| [F-09](befunde/F.md#f-09) | T | Kein Paketschritt: Die Installation kopiert einen Ordner mit 160 MB samt Tests, Werkzeugen und Ausgaben | P3 → P4 → **P4** | teilweise | keine | ja |
| [D-03](befunde/D.md#d-03) | U | Parallele Darstellungsschichten für dasselbe Zugergebnis | P3 → P4 → **P4** | teilweise | gering | ja |
| [D-06](befunde/D.md#d-06) | U | Zustellart (still / Quittung außer bei PULSE / erzählt) ist über viele Stellen verstreut | P3 → P4 → **P4** | teilweise | keine | ja |
| [D-07](befunde/D.md#d-07) | U | Im Bühnenmodus bleiben mehrere vollständige Einstiege für dieselbe Handlung | P3 → P4 → **P4** | teilweise | gering | ja |
| [A-07](befunde/A.md#a-07) | X | Die Aufrufzahl je Zug ist schlank; Zusammenlegungen oder heuristische Skips bringen wenig und kosten Sicherheit | P4 → P4 → **P4** | teilweise | mittel |  |
| [B-11](befunde/B.md#b-11) | X | Voll-Fold je autoritativem Schritt bewusst beibehalten | P4 → P4 → **P4** | bestätigt | keine |  |
| [C2-F3](befunde/C2.md#c2-f3) | X | Kapitulation/Verhandlung: Prosa-Entscheidung des Erzählers, geprüft über englische Grammatik-Heuristiken | P3 → P4 → **P4** | bestätigt | keine |  |
| [C2-F8](befunde/C2.md#c2-f8) | X | Forge: kein Änderungsbedarf | P4 → P4 → **P4** | bestätigt | keine |  |
| [C3-08](befunde/C3.md#c3-08) | X | Gruppensonderkonditionen per Prosanachweis (74 Regexe) bei sehr geringer Nutzung | P3 → P4 → **P4** | bestätigt | gering |  |
| [E-04](befunde/E.md#e-04) | X | Engine-CPU je Zug ist kein Engpass; sie wächst linear durch wiederholte Ganzchat-Prüfungen | P4 → P4 → **P4** | bestätigt | gering |  |
| [E-05](befunde/E.md#e-05) | X | 75–85 % der Eingabe-Tokens je Zug sind statischer Text; auf der genutzten Route ohne Wirkung auf Latenz und Kosten | P4 → P4 → **P4** | bestätigt | gering |  |
| [G-07](befunde/G.md#g-07) | X | Fehlerbehandlung asymmetrisch: Der Planer hat bis zu vier Aufrufe, der Extraktor genau einen Notfall | P3 → P4 → **P4** | teilweise | keine | ja |
| [H-03](befunde/H.md#h-03) | X | Prompt-Caching ist auf den genutzten Routen kein Hebel mehr: kein Preisvorteil auf Wafer, kein Cache auf Featherless | P4 → P4 → **P4** | bestätigt | gering |  |
| [H-04](befunde/H.md#h-04) | X | Getrennten Extractor beibehalten; kein ST-Toolcalling, kein JSON-Anhang des Erzählers, kein Constrained Decoding | P4 → P4 → **P4** | bestätigt | gering |  |
| [H-05](befunde/H.md#h-05) | X | Event Sourcing ist lehrbuchgerecht umgesetzt; Snapshots und Upcasting sind jetzt unnötig, für die Beta ein Prüfpunkt an der Versionsgrenze | P4 → P4 → **P4** | teilweise | gering |  |
| [H-07](befunde/H.md#h-07) | X | Deterministische Vorklassifikation oder kleine Router-Modelle bringen kaum Einsparung bei Spielerhoheitsrisiko | P4 → P4 → **P4** | bestätigt | gering |  |
| [H-08](befunde/H.md#h-08) | X | ECS, Gameplay Ability System, QBN und Treasure Classes nicht übernehmen; A0 hat die tragenden Konzepte bereits schlank | P4 → P4 → **P4** | bestätigt | keine |  |

## Ergänzungen aus der Prüfung

N-Befunde stammen aus den sechs Prüfbatches, K-Befunde aus der Vollständigkeitsprüfung. K-05 bis K-14 bestätigen überwiegend gut gelöste Systeme, die die Bereiche nur beiläufig behandelt hatten.

| ID | Paket | Befund | Priorität | Herkunft | Hinweis |
|---|---|---|---|---|---|
| [N-01](#n-01) | H | Theke-Ankauf scheitert an der Ortsprüfung bei erzählten Aufkäufern ohne Ladenwort im Ortsnamen (Kernschleife Jagen und Verkaufen) | **P2** | Verifikation | ergänzt C3-06; im Hauptbericht Hauptbefund HB-4. |
| [N-02](#n-02) | O | „Mein Zimmer“ wird trotz gebuchter Unterkunft eigener Ort unter der Stadt (Ursache der Wirt-Duplikate) | **P2** | Verifikation | Ursache von B-03; im Hauptbericht mit B-03 zusammengeführt. |
| [N-03](#n-03) | Q | Inhaltsdecke bei Level 21–25: schon das obere Proven-Band hat keine passenden Jagden | **P3** | Verifikation | ergänzt C1-05. |
| [N-04](#n-04) | O | Jagdzählung im Katalog wiederholt Ganzfaktenscans je toter Kreatur (konkreter Hotspot hinter B-01) | **P3** | Verifikation | konkreter Hotspot hinter B-01. |
| [N-05](#n-05) | W | Wartezeit-Telemetrie misst die falsche Stelle: wait_ms erfasst nur die nie erreichte Interceptor-Barriere, nicht die erlebte Sendesperre | **P3** | Verifikation |  |
| [K-01](#k-01) | O | Deutscher Atlas-Freitext im englischen Erzählerblock (LOCAL SETTING) und Widerspruch zu den Populationen | **P2** | Vollständigkeitsprüfung |  |
| [K-02](#k-02) | Q | Gedächtnis des Gildenschreibers bei lokalen Gildenroutinen (ausdrückliche Nutzerfrage aus User33) | **P3** | Vollständigkeitsprüfung |  |
| [K-03](#k-03) | K | Beute-Ziehungen sind gekoppelt (FNV-1a über die unteren Bits); H hat es gemeldet, C2/C3 haben es nicht aufgenommen, C3 lobt die Beute | **P3** | Vollständigkeitsprüfung |  |
| [K-04](#k-04) | H | Natürliche Spieldaten zu Handel und Planner-Reparaturen fehlen bei C3, A und H (Gewichtung Runner gegen echtes Spiel) | **P2** | Vollständigkeitsprüfung | Gewichtungsbefund; im Endurteil von C3-01, C3-02 und H-02 umgesetzt. |
| [K-05](#k-05) | X | PULSE und Hinweisplatz (pulse.js, hint_slot.js): nur beiläufig erwähnt, geprüft und gut gelöst | **P4** | Vollständigkeitsprüfung |  |
| [K-06](#k-06) | X | Dungeon-Zyklen (living.js: Reset, Verfall, NPC-Gesellschaften): nicht geprüft, gut gelöst, im Naturspiel nie ausgelöst | **P4** | Vollständigkeitsprüfung |  |
| [K-07](#k-07) | X | Populationen: nur über das Gildenbrett (C1) berührt, geprüft und schlank | **P4** | Vollständigkeitsprüfung |  |
| [K-08](#k-08) | U | NPC-Aussehen und Geschlecht auf der Bühne (User31/User32 U32-04): von keinem Bereich geprüft, auf A0 weitgehend gelöst | **P4** | Vollständigkeitsprüfung |  |
| [K-09](#k-09) | X | Charaktererstellung: kaum erwähnt, gut gelöst | **P4** | Vollständigkeitsprüfung |  |
| [K-10](#k-10) | X | Tod und Neustart: nicht geprüft, schlank gelöst | **P4** | Vollständigkeitsprüfung |  |
| [K-11](#k-11) | U | UI-Speicher und Browser-Leistung: von E nur als Zeit gemessen, Speicher ungeprüft; statisch unauffällig | **P4** | Vollständigkeitsprüfung |  |
| [K-12](#k-12) | P | Erzählervertrag und Lorebook: nur als Größe geprüft (E-05, H-01), inhaltlich konsistent | **P4** | Vollständigkeitsprüfung |  |
| [K-13](#k-13) | U | Offene Übergabe aus D: Gelangen HUD- und Panel-HTML älterer Antworten in den Verlauf von Erzähler oder Planner? Geklärt: nein | **P4** | Vollständigkeitsprüfung |  |
| [K-14](#k-14) | X | NPC-Begleiter: durch C3 ausreichend abgedeckt, im Naturspiel kaum genutzt | **P4** | Vollständigkeitsprüfung |  |

## Querbefunde der Prüfung

Die Prüfer haben Dubletten, Widersprüche und Zusammenhänge zwischen Befunden festgehalten. Sie sind im Hauptbericht in die Themenpakete eingeflossen.

- *V1-modelle-latenz*: ZENTRALER WIDERSPRUCH A-07 gegen E-02, E-06, D-05 und G-06, geklärt. (1) Der Spieler kann während des Weltabgleichs nicht senden. Er kann nur einen Entwurf tippen. Belegkette: action_status.js:7 (worldRunning → blocked) → index.js:136-141 und :173-178 → action_composer.js:696-739. Ein Capture-Listener auf den #send_but-Klick und auf Enter ruft preventDefault und stopImmediatePropagation auf. Gesperrt sind auch HUD-Aktionen und #-Befehle, nur Slash-Befehle bei Faltungssperre nicht. (2) wait_ms misst nur, wie lange der Generate-Interceptor (index.js:449-469) auf einen noch laufenden worldJob wartet. Weil die UI vorher sperrt, wird diese Barriere im natürlichen Spiel nie erreicht. Das Feld fehlt deshalb in allen 404 Nutzer-perf-Records; es ist nicht 0. A-07 deutet das falsch als 'vollständig verdeckt'. (3) 'Der Spieler wartet im Median 16 s' (E-02) ist aber ebenfalls zu stark. 16,5 s ist die Sperrdauer. Laut Zeitstempeln (verify/V1-modelle-latenz/slack.py, 280 natürliche Übergänge) sendet der Spieler im Median 100 s nach Erzählungsende, nie vor X-Ende und nur in 6 % der Fälle binnen 10 s nach der Freigabe; im Kampf in 4 von 63. (4) Der von U33 genannte 'größte Leerlauf' (Feedback Z.15/21/53: 'Wartezeit auf den weltstatus', 'Bühnenbild … muss das auf weltabgleich warten') liegt vor allem in zwei Abschnitten. Erstens vor dem Text: Planner und Erzähler im Median 26,6 s, p90 70 s, ohne Streaming. Zweitens in der Bühne: Hintergrund und Ergebnis bleiben bis X-Ende stehen (index.js:1080-1083 settlingReply). An der Sendesperre liegt er kaum.
- *V1-modelle-latenz*: Datenherkunft der Telemetrie. Natürliches Spiel (Featherless, GLM-5.3-Flash, cached 0, persönliche Ordner User23–User33, .283–.290; Fixtures User20–User30): E-02 (Erzähler 23,9 s, X 16,6 s), A-05 (Planner-Latenz), A-07, G-06 (U33-Zahlen), D-05 und C2-F2 (Kampf-X). KI-Runner (OpenRouter/Wafer, openrouter-20261210-mechanik-naturtest und openrouter-20261211-nutzertest, Branch experiment/287): die Reparaturquoten in A-02 (8,3 %, 217 bzw. 294 Fälle), H-02 (9,6 % bzw. 6,9 %) und die von H-01 übernommenen Zahlen, außerdem H-03, H-04, H-06 und H-07 (Planner 0,9–1,4 s). Natürliche Gegenwerte: Planner-Reparatur 8 von 247 Planner-Zügen (3,2 %, davon 7 von 8 Geld), Planner-Median 5,8 s, X-Leerquote 12,5 %.
- *V1-modelle-latenz*: Prompt-Cluster A-05 (P3), H-01 (P2), E-05 (P4), H-03 (P4). Die Prioritäten widersprechen sich, aber die Daten passen zusammen. Auf Featherless sind Tokens pauschal bezahlt, es gibt keinen Cache, und die Latenz hängt an der Ausgabe (natürlich: r(Prompt, ms) = 0,07 Planner und 0,10 X). Kürzen bringt dort also weder Kosten- noch Latenzgewinn. Übrig bleibt ein Wartungs- und möglicher Qualitätsgrund, der nicht gemessen ist. Empfehlung: ein einziger P3-Punkt 'Planner-Prompt nach Zuständigkeit ordnen bzw. Regeldiät', nach A-04, mit A/B, situative Blöcke hinter dem festen Kern.
- *V1-modelle-latenz*: Preis-Reparatur-Cluster A-02, G-07 und H-02. Alle drei beschreiben den Planner-Preisbelegpfad (runtime.js:229/276-280/307-321). Die Fehlerzahl in G-07 (vier Aufrufe) ist falsch, maximal sind es drei. Im echten Spiel ist das Problem klein (8 Zusatzaufrufe in allen persönlichen Läufen .205–.290). Es gehört in die eine Handelsentscheidung ENT-417/H-02, nicht in drei Einzelpatches.
- *V1-modelle-latenz*: Kampf-X-Cluster A-07, D-05 und C2-F2. Die Zahlen widersprechen sich nur scheinbar, weil sie Verschiedenes messen: rohe Deltas 70 % (A-07, 38 von 54), angenommene Ereignisse 48–60 % (D-05), 'mechanisch relevant' 11 % (C2-F2, 4 von 35). Die Prompt-These von C2-F2 widerspricht dem ausgabegetriebenen Latenzbefund aus E-02. Gemeinsamer nächster Schritt ist allein das Offline-Replay aus D-05.
- *V1-modelle-latenz*: E-02 Variante B und G-06 (ENT-469/475 'offen'): Die gewünschte Überbrückung durch Zwischenfilme ist auf A0 seit .291 (Bühne IV Plus) umgesetzt. presentation.js spielt voyage bzw. interlude vom Senden bis zum Ende des Weltabgleichs (frame.js:288-290, 390-394). U33 (.290) hat das noch nicht gesehen. Das nächste natürliche Nutzerurteil zur Wartezeit sollte vor dem budgetierten Routenvergleich (ENT-257) kommen.
- *V1-modelle-latenz*: A-03 stützt sich auf 'E4b ist auf A0 erledigt'. Das ist falsch: 02_DESIGN_KANON.md:93 'E4b ist noch nicht freigegeben', recherche/archiv/README.md:191 'E4b bleibt gesperrt'. localApproach zu entfernen ist eine E4b-Nutzerentscheidung.
- *V1-modelle-latenz*: E-03 wird durch die ST-Logs der persönlichen Läufe bestätigt: User26 34/34, User29 70/70, User30 130/130 Anfragen mit stream:false. Streaming ist damit der kostenloseste Hebel auf die größte erlebte Wartezeit (≈27 s vor dem Text). Er hat Vorrang vor X-Kompaktierung (C2-F2, D-05) und vor Promptkürzungen.
- *V2-performance-speicher*: Rangfolge der lokalen Kosten bei jeder realistischen Länge: Persistenz (E-01, User30 ≈ 1,1 s Client-CPU, real ≈ 2–2,5 s Hostzeit je Zug) liegt deutlich über Engine und Fold (E-04/B-11/H-05: 17 ms Browser-Median, Fold 7,5 ms) und über den Faktenabfragen (B-01: Katalog < 7 ms). Nur E-01 rechtfertigt mittelfristig Arbeit. Alle übrigen Performancebefunde sind P3/P4.
- *V2-performance-speicher*: B-11, E-04 und H-05 sagen dasselbe: voller Fold beibehalten, keine Snapshots oder inkrementeller Fold. Im Bericht zu einem Punkt zusammenführen.
- *V2-performance-speicher*: B-01 ↔ C1 (Quests/Gilde): Der gemessene quadratische Hotspot liegt in guild.js (defeatTally/huntAllocation/huntMisses über tote Kreaturen × Fakten; catalog.js:373 ruft defeatTally doppelt auf). Ein lokaler Fix dort bringt −72 % bei ×10 mit hashgleicher Ausgabe und ist einfacher als ein globaler Index in knowledge.js.
- *V2-performance-speicher*: B-07 widerspricht B-01 indirekt: Die empfohlene Variante B ('Index der Lebenden') hilft dem gemessenen Hotspot nicht. Die Jagdzählung muss tote Kreaturen durchlaufen.
- *V2-performance-speicher*: E-01 (K3) und B-08 beschreiben dieselbe Verdopplung: syncSwipe (host.js:44–47) kopiert den ganzen Record samt narration.context nach swipe_info, das sind 28,9 % der User30-Datei. Die Größenfrage ist in E-01 zu bündeln; B-08 sollte keine eigene Größenmaßnahme ableiten.
- *V2-performance-speicher*: E-06 ist nur als Abnahmemessung für E-01 sinnvoll. save_readback_ms erfasst ohnehin nur die applied-Speicherung, nicht dirty, pending und die nativen Saves.
- *V2-performance-speicher*: D-02 betrifft die Ladezeit beim Öffnen oder Wechseln eines Chats, E-01 und E-04 die Zugzeit. Beides nicht vermischen. D-02 ist bei ST-Standardkürzung linear in N, nicht quadratisch.
- *V2-performance-speicher*: H-05-Korrektur betrifft auch F/G: A0 faltet Kampagnen ab Build .132 buildübergreifend (runtime.js:109). Aussagen, Kampagnen seien strikt versionsgebunden, sind entsprechend zu präzisieren.
- *V4-kampf-handel*: Datenbasis aller quantitativen Handelsbefunde (C3-01, C3-02, C3-06, H-02): Sämtliche Zahlen (0/113, 33,8 %, 81 % Geldfelder, 65 %/46 %, 30 % Händlererkennung) stammen aus KI-geführten OpenRouter-Läufen vom 10./11.12. auf experiment/287 mit Planner plan-c0.8-exp-arch4. Im C3-Bericht heißen sie fälschlich 'Naturtestdaten'. A0 nutzt einen neueren Planner (User33 .290: plan-c0.9-p03) und enthält die Handelskorrekturen aus .288–.290. Im natürlichen Spiel (User28/29/30/32/33, 290 Züge) gibt es 43 Handelszüge, davon 35 über HUD/Bühne und 8 über Freitext (5 davon Registrierungszahlung); Handelsreparaturen 0/7. In den KI-Läufen lief dagegen keiner von 424 Handelszügen über HUD. Natürliche Daten ab .291 (Theke) fehlen vollständig. Vor einem Handelsumbau sollte der nächste persönliche Test Theke-, HUD- und Freitext-Handel getrennt zählen.
- *V4-kampf-handel*: C3-01, C3-02, H-02 und C3-10 beschreiben denselben Komplex: Preisbelege im Planner und mehrere Eingänge in die Buchung. C3-02 und H-02 empfehlen praktisch dieselbe Variante B. Zusammenlegen zu einem P2-Arbeitspaket 'Handelsvereinfachung' (passt zu HANDEL-19/ENT-481); C3-10 und C3-03 sind Folgeschritte, keine eigenen Maßnahmen.
- *V4-kampf-handel*: Widerspruch C3-02 B ↔ C3-03 B: C3-02 B will Beträge künftig deterministisch per playerPrice/moneyLiteral aus finance_evidence lesen. Die Prosa-Leseschicht bleibt damit tragend und wandert nur vom Planner-Validator in die Engine; der Abbau, den C3-03 B verspricht, findet dafür nicht statt. Das muss im Arbeitspaket offen benannt werden.
- *V4-kampf-handel*: Spannung C3-01 B (keine Vorabzustimmung per Freitext) ↔ Nutzerentscheidung vom 15.12. ('Freitext bleibt vollwertig', DISKUSSION_USER_GPT_HANDELSVEREINFACHUNG_20261215.md §3/§6) und ENT-354/360/361: Die Vorabzustimmung buchte in 14 von 42 KI-Fällen noch im selben Zug. Ein Wegfall verschlechtert den Freitext und braucht eine ausdrückliche Nutzerentscheidung.
- *V4-kampf-handel*: Im natürlichen Spiel hat schon ENT-417 (Gold-only) die frühere Hauptursache von Handelsreparaturen beseitigt: 5 von 28 Freitext-Handelszügen in .205–.283 wurden repariert, alle wegen Silber/Kupfer bzw. agreed_cp; seit .287 waren es 0/7. Der zusätzliche Nutzen von C3-02/H-02 für das echte Spiel ist deshalb klein. Das Hauptargument ist Codeabbau.
- *V4-kampf-handel*: C3-05 und C3-06 entsprechen den offenen Beobachtungspunkten 2 und 4 aus AVERETH_HANDEL_291/UEBERNAHME.md. Sie sind dem Nutzer bekannt und für den nächsten Test vorgesehen. Die Priorität sollte sich nach diesen Beobachtungen richten und nicht vorab steigen.
- *V4-kampf-handel*: C2-F3 (Kapitulation) und C3-08 (Gruppensonderkonditionen) haben dasselbe Muster: englische Prosa-Regexe für NPC-Entscheidungen bei natürlicher Nutzung von null. In den user-*-Läufen gibt es 0 combat.negotiation-Ereignisse und nur Standard-Gruppenbedingungen. Konsistente Empfehlung für beide: einfrieren, kein Umbau bis zum nächsten Anfassen; Zielbild party_decision ohne UI-Ersatz des Freitexts.
- *V3-identitaet-quests*: B-03 und B-02: Eine gemeinsame Namensnormalisierung (B-02) behebt die Wiederkehrer-Duplikate nicht. Ursache in .288 ist die Ortsidentität: madeDestination legt „my room“ trotz gebuchter Unterkunft als eigene site an (world.js:1699-1727). Eine Rollenbindung auf Siedlungsebene wäre wieder eine neue Heuristik und widerspräche dem Ziel von B-02, weniger Heuristiken zu haben.
- *V3-identitaet-quests*: C1-04, C1-07 und C1-11: Wird für Feldaktionen ein Planner-Weg gebaut, laufen sie über den Story-Zug in turn.js. Dort fehlen slipMarks, und Fenster werden nur bei window oder work geprüft (turn.js:114-121). Damit wird die vereinheitlichte Nachlauffunktion aus C1-07 erst relevant. Ebenso muss der Erzählsatz „A contract brings no monsters of its own“ (C1-11) angepasst werden, sonst erzählt der Erzähler gegen engine-gesetzte Besetzer und Alarmtiere.
- *V3-identitaet-quests*: C1-05, C1-09 und Nutzerfeedback .288 (feedback.txt:5: „Quests sind immer noch sehr gleich … die meisten sind auch nur für low Level“): Beide Klagen hängen am Weltinhalt (Populationsstufen und -zahl), nicht am Brettcode. Im ganzen Atlas liegt kein Wildprofil über Level 25, im Proven-Radius der Hallen keines über Level 21.
- *V3-identitaet-quests*: C1-10 und ENT-417/HANDEL-01: Der vorgeschlagene kanonische Händler-Grundbestand kollidiert mit der zurückgestellten Entscheidung HANDEL-01 und mit „keine separate Shop-/Lagerwirtschaft“ in ENT-417. C1-08 Variante C (kanonischer Rationspreis) sollte deshalb nur über die in ENT-417 geplanten Standardwaren-Preise laufen, nicht über ein neues Shop-System.
- *V3-identitaet-quests*: C1-03 und C1-01: Die einfachste Form der Prompt-Entlastung ist das Entfernen zusammen mit dem v1-Vertragspfad. Variante A von C1-03 fügt worldVocab eine weitere Bedingung hinzu und ist nur als Übergang sinnvoll.
- *V3-identitaet-quests*: B-06 und deltas.json: Für Hindernisse hat der Extractor eine eigene feature-Zeile (status active\|destroyed), aber keinen milderen Zustand. Deshalb landete „flooded ford eased“ als Fakt auf feat.1. Wer Engine-ID-Fakten abweist, sollte im Snap auf die feature-Zeile verweisen.
- *V6-buehne-tests-prozess*: D-01, D-06 und D-07 beschreiben dieselbe Sache aus drei Blickwinkeln: Bühne und Werkzeug-Hub bzw. Aushangkarte als parallele Einstiege. Der Kanon regelt das bereits (ENT-471 lokal nur für Bühnenwahlen, ENT-472 Redundanz auf der Bühne reduzieren, klassische Ansicht bleibt, ENT-473). Im Bühnen-Default ist die Redundanz verborgen (frame.js:52, frame.css:65/179). Höchstens eine gemeinsame Nutzerfrage, kein Engine-Umbau und keine Zustelltabelle.
- *V6-buehne-tests-prozess*: Ein weiterer UI-modusabhängiger Engine-Zweig im Sinn von D-01: index.js:374 übergibt readGuildOnArrival = body.classList.contains('avs-active'), sodass guild_routine.js:25-37 das Brett bei Ankunft nur im Bühnenmodus liest. Auch das deckt ENT-471, es zeigt aber, dass die Bühnenausnahmen mehrere Einspeisepunkte haben. Ein Grund für Variante A von D-01 ist das trotzdem nicht.
- *V6-buehne-tests-prozess*: F-01 gegen den Prozessstand: Das Invarianten-Replay erfüllt das bereits festgelegte Ablösekriterium (README der Testkonsolidierung, Schritt 6: injizierte Fehler mindestens gleich gut erkennen) nach der eigenen Mutationsprobe von F nicht (0/425 geleerte Records, 0/148 entfernte Zeitereignisse, 54/174 Ortsereignisse). Die Notiz in tests/replay/reference/accepted.json („seit N10 nicht angenommen, 83 offen“) ist veraltet und hat F-01 zur Annahme einer abgekürzten Abnahme verleitet; die Rebases .289/.290/.292 hatten 0 offene Fälle.
- *V6-buehne-tests-prozess*: G-01 Variante A Teil (2) und G-02 Teil (1) sind dieselbe Maßnahme (Vollständigkeitstest der Ablehnungsklassifikation); nur einmal umsetzen. Dabei die 9 toten DVS-/Klassifikationseinträge streichen.
- *V6-buehne-tests-prozess*: G-03 Variante B und G-01 Variante C (Prosa für P gar nicht mehr lesen, Käufe nur per HUD) kollidieren mit dem Kanongrundsatz „UI ergänzt Freitext“ (ENT-409/410) und ENT-430. Im natürlichen Spiel dominieren HUD-Käufe zwar (11 gegen 4 Freitext-Transaktionen in fünf Nutzerläufen), Freitextkäufe kommen aber weiter vor.
- *V6-buehne-tests-prozess*: F-05 (port-on-touch mit Löschen) und G-08 (Alt-Tests zu Silber/Kupfer durchsehen) enthalten beide eine Migration bzw. Inventur alter Tests und verstoßen damit gegen den Auftrag; nur ihre vorwärtsgerichteten Teile sind verwertbar.
- *V6-buehne-tests-prozess*: G-08 und F-06 haben dieselbe Wurzel: Historischer Text steht an autoritativen Stellen. Der Kanon (Zeile 22, 151) nennt noch Kupfermünzen, und Codekommentare tragen veraltete Beispielwerte (planner.js:61-62 „3 cp“). Beides kann KI-Agenten zu falschen Patches verleiten.
- *V6-buehne-tests-prozess*: G-05 und die Wartezeit-Argumente aus D-01/D-06: Wartezeit ist die erklärte Top-Priorität (User33), aber in keinem Messrahmen (ENT-434, II-B-Pilotplan) eine Messgröße. Das ist die einzige echte Lücke, die G-05 aufdeckt.
- *V5-altlasten*: Dublettengruppe TECH-03 (Altpfad-Rückbau): A-04 (Runtime/Planner/Harness), B-05 (Welt/Reducer), C2-F1 (Kampf), F-02 (Fenster/Epoche), F-03 (Abgrenzung V3/Pfad A, UI), G-04 (Verlauf) und teilweise C1-02 (private Aufträge) beschreiben dasselbe Problem. Vorschlag: ein Entscheidungspaket. Schritt 0 Nutzerentscheidung (TECH-03 neu bewerten, Ausnahme zu ENT-353). Schritt 1 Testbasis: harness.js:132 settings:{} → Pfad C, loadContent → Produktinhalt, Schutzfälle portieren. Schritt 2 Epoche plus Entscheidung zu Batch- und Modern-Korpus. Schritt 3 Löschen entlang der F-03-Grenzkarte. Leitbefunde: F-02 (Mechanismus) und F-03 (Grenze).
- *V5-altlasten*: Dublette applyWorld: B-04 und F-04 haben identische Fakten. Per acorn exakt reproduziert: world.js:394-5829 = 5.436 Z., 167 Top-Level-Helfer, 29 let, 62 Sammlungen, 1.670 Z. direkte Anweisungen, Switch 1968-2979. A-06 verweist darauf. Alles fällt unter TECH-03 'Entflechtung world.js' (zurückgestellt). Formal eine Funktion, faktisch ein Closure-Modul mit geteiltem veränderlichem Zustand. Ohne Spielerwirkung. Eine eigenständige Zerlegung lohnt erst nach bzw. zusammen mit dem Validator-Rückbau nach ENT-409/410.
- *V5-altlasten*: Grenze gemeinsamer Kern / Altzweig (Kanon §0). Gemeinsam: engine.js playerTurn (runtime.js:587 c:true; 1036 Steuerzüge), delta.js reportToEvents (world.js:991, 13 Schlüssel), interpret.js-Helfer (planner.js:5/40, catalog.js:23, runtime.js:50 narrowConsent), guardCommands (runtime.js:419/433), playerTurnV4 (native_actions.js:154). Echter Altzweig: runtime.js:1038-1069 und interpretMessage 201-229; interpret.js parseInterpretation, interpreterRequest, repairMessage, interpreterUser; die V3-Schlüssel innerhalb von reportToEvents (time, location/place, concealed, believe, items, quests, coin, check), erreichbar nur über engine.js:1269 narratorReply; host.js-V3-Funktionen; Ruleset-<2-Zweige; Temperament-KI in combat.js:1153-1192. Die Grenze verläuft also innerhalb von reportToEvents, das kann reach.mjs auf Funktionsebene nicht sehen.
- *V5-altlasten*: Widerspruch A-04 zu F-03: A-04 nennt interpret.js 'stillgelegt' und zählt guardCommands und playerTurnV4 zum toten Interpreterzweig. Alle drei sind produktiv genutzt. Ein Rückbau nach A-04-Wortlaut würde gemeinsame Funktionen entfernen, also genau den Fehler, vor dem Kanon §0 warnt.
- *V5-altlasten*: Widerspruch F-02 zu den Daten: Der Batch-Korpus (tests/replay/corpus, 10 Läufe) ist V4-C/Ruleset 2 (.120-.125, mit F-Flags), nicht Ruleset 1. Ein R1-Rückbau berührt daher weder Batch- noch Modern-Gold. Dagegen tragen alle Batch-Läufe plan-c0.1-Records, und Antwortfälle laufen auf dem gespeicherten Spielerrecord (replay.mjs:1-5). legacyMap (runtime.js:1437, eingeführt in .294) und der linienlose Kampfzweig (engine.js:859-887, 03_REPLAYS.md:41) sind im verbindlichen Gold-Replay aktiv. Diese Kompatibilitätszweige erzwingt der Korpus, nicht das Kampagnenfenster. Ihr Entfernen braucht abgenommene Abweichungen und einen Rebase mit ausdrücklicher Freigabe.
- *V5-altlasten*: Zulässigkeit des Rückbaus. Kanon §0 und 01 'Spielstände vor der Beta' erlauben, Altkampagnen nicht zu unterstützen, und verbieten neue Kompatibilitätsschichten ('keine zusätzlichen Schichten allein dafür'). Zugleich gilt: ENT-353 (Nutzer, 01.12.) 'nur mit passendem Paket, keine flächendeckende Legacy-Bereinigung'; ENT-316/318 keine flächendeckenden Refactorings, Wartung bündeln; ENT-128/QUEST-02/Kanon §0 Delivery/Escort ruhend erhalten; TECH-03 zurückgestellt; Replay-Rebase nur mit Freigabe; Mechaniktests und Schutzfälle erhalten. Eindeutig tote Kleinteile (previous-Parameter, engine.js foldChat, Temperament-KI, private Aufträge) dürfen mit dem jeweils passenden Paket gehen. Ein eigenes Rückbaupaket (A-04 'vor weiteren Mechanikpaketen', G-04 'vor II-B', C2-F1 B) braucht eine Nutzerentscheidung.
- *V5-altlasten*: A-04 Variante B ('campaignSupport auch in prepareGenerationAsync prüfen') steht gegen den Grundsatz 'Vereinfachung vor Schutzschichten'. Der Host prüft bereits an jedem Eintritt (index.js:433, 652, 796, 373, 758). Die Testlast entsteht durch Harness-Vorgaben, nicht durch die fehlende Prüfung.
- *V5-altlasten*: B-05 zu G-04 (cPath): In C-Kampagnen laufen alle mechanisch aufgelösten Züge mit c:true (runtime.js:587, 608; native_actions.js:155). c=false haben nur Steuerzüge, die als Panel oder system_answer (runtime.js:1213) ohne Extraktion enden, und die erzählte Antwort nach Alarics Tod. Die !cPath-, ctx.c-false- und !auth.c-Zweige sind damit praktisch Pfad-A-Zweige. G-04s Zählung ist als Näherung vertretbar, die Einschränkung in B-05 ist überzeichnet. Die Steuerzug-Behandlung selbst (runtime.js:1035-1037) bleibt nötig.
- *V5-altlasten*: C1-01 hängt an F-02: Wird CONTRACT_SINCE auf mindestens .296 angehoben, sind v1-Verträge im Produkt tot. Kanon §0 und ENT-128 verlangen trotzdem eine gesonderte Entscheidung. Das Batch-Gold enthält v1-Verträge (68/105 gz mit v1-Markern), und cargoProvenance schreibt bei jedem give/drop Ereignisfelder. Der Rückbau ändert also Gold-Ausgaben.
- *V5-altlasten*: C1-02 und B-05/A-04: tests/helpers.js:57-60 (Game) und harness.js:45-48 löschen private_quests bei Ruleset 1. Damit läuft die gesamte loadContent-Testbasis mit formalen Privataufträgen, nicht nur die fünf legacyPrivateQuests-Dateien. Die Testumstellung auf Produktinhalt und das Stilllegen privater Aufträge gehören zusammen.
- *V5-altlasten*: C2-F6 und P03: AVERETH_P03_KAMPFGEOMETRIE_FACHPLAN.md:78 dokumentiert, dass nur combatTurn helpers an initEncounter übergibt; das gilt auf A0 weiterhin. Das ist ein stärkerer Beleg für die Duplikation als die (falsche) Churn-Angabe des Befunds. Eine Vereinheitlichung muss aber die Eintrittszeitpunkte erhalten.
- *V5-altlasten*: Bereits vorhandene Pläne: F-03 Variante A ist im Code als offenes 'package E' angekündigt (index.js:259). TESTKONSOLIDIERUNG/02 empfiehlt bereits den gezielten Abbau von legacyPlanner/unpinned (settings.js:13, campaignPath) und das Verlagern nur nachweislich historischer Lesarten in einen Offline-Adapter. Es warnt dabei ausdrücklich vor q.clear (domain.js:332), das B-05 löschen will.
- *V5-altlasten*: Zählabweichungen zwischen den Befunden sind regexbedingt und ändern keine Aussage. Ruleset-Vergleiche: 163 (B-05), 215 (F-02), 216 (A-04), 275 rulesetOf-Erwähnungen (G-04); eigene Zählung rund 202 Vergleiche (151× '>= 2'), 271 Zeilen in 36 Dateien. Legacy-Testdateien: 74 (F-02), 88 (C2-F1, eigene Zählung, nur loadContent), 107 (A-04/B-05, inklusive gemischter Dateien).

## Einzelbefunde je Bereich

- [A · Engine und Modellarchitektur](befunde/A.md) · 7 Befunde
- [E · Performance und Ressourcenverbrauch (Messungen)](befunde/E.md) · 6 Befunde
- [B · Weltzustand und Weltgedächtnis](befunde/B.md) · 11 Befunde
- [C1 · Quests und Gilde (Questarchitektur als Vorbild)](befunde/C1.md) · 11 Befunde
- [C2 – Kampf, Fähigkeiten und Charakterentwicklung](befunde/C2.md) · 8 Befunde
- [C3 · Inventar, Ausrüstung, Loot und Handel; Gruppen und NPC-Begleitung; Reisen und Weltinteraktionen](befunde/C3.md) · 12 Befunde
- [D · Spielbühne, direkte Befehle und Freitext](befunde/D.md) · 7 Befunde
- [G – Bilanz früherer Architekturentscheidungen und Forschungsbilanz](befunde/G.md) · 8 Befunde
- [F – Technische Altlasten und Testarchitektur](befunde/F.md) · 9 Befunde
- [H · Externe Recherche: Spiel- und LLM-Architekturmuster (mit Abgleich an A0 6a32b6ca)](befunde/H.md) · 8 Befunde

## Ergänzungen im Einzelnen

### N-01

**Theke-Ankauf scheitert an der Ortsprüfung bei erzählten Aufkäufern ohne Ladenwort im Ortsnamen (Kernschleife Jagen und Verkaufen)**

- Priorität **P2** · Paket H (Handel) · Herkunft: Verifikation · ergänzt C3-06; im Hauptbericht Hauptbefund HB-4.

**Belege.** src/v4/counter.js:146–148: counterQuotes liefert Ankauf-Quoten (resale) nur, wenn neben shopKind auch venue zutrifft. venue verlangt einen trade:-Tag, ein passendes place.sub, place.kind shop/market/workshop/store/stall oder ein Ladenwort im Namen; 'buyer' gehört nicht dazu. Natürlicher Fall aus User30 .288 (snapshot_03/originals/chat.jsonl, T88): Ort 'Hart & Hide — Buyer of Beast Parts' mit kind 'site', tags [], Rolle 'monster-parts buyer'. Rekonstruktion mit verify/V4-kampf-handel/shop_case.mjs: shopKind = 'loot', venue = false. Folge: keine deterministische Ankaufquote, nur bereits erzählte Gebote erscheinen; der Verkauf fällt auf trade.ask → Narrator-Gebot zurück. Genau diesen Ankauf von Monsterteilen soll .291 bedienen ('Aufkäufer', README AVERETH_HANDEL_291); das Jagen und Verkaufen ist der Kernzyklus dieses Spielers (User28 REVIEW_02: 'Jagd-Verkauf-Schleife'). Minimale Abhilfe ohne neue Schicht: Ist die Rolle eindeutig (kind ≠ 'goods'), entfällt die Ortsprüfung, oder 'buyer' kommt in die venue-Wörter. Vor der Umsetzung im nächsten persönlichen .291+-Test beobachten (Beobachtungspunkt 4).

### N-02

**„Mein Zimmer“ wird trotz gebuchter Unterkunft eigener Ort unter der Stadt (Ursache der Wirt-Duplikate)**

- Priorität **P2** · Paket O (Orte/Identität) · Herkunft: Verifikation · Ursache von B-03; im Hauptbericht mit B-03 zusammengeführt.

**Belege.** world.js:1699-1727 madeDestination legt ein GO {new} ohne Rücksicht auf lodgedAt (domain.js:592) als {name, kind:'site', parent: town} an. planner.js:121 (Regel 7e) weist an, „I go up to my room“ als go {"new":"my room"} auszugeben. tests/replay/r286_continuity.test.js:233-236 erwartet auf A0 für {new:'my room'} weiterhin 'place not known yet'. Arch-Paket 2 §13.3.3 legt nur ein vom Extractor gemeldetes interior mit dem Gasthaus zusammen (fix150_batch23.test.js:104-121). Natürlicher Lauf .288/User30: In msg 62 wird loc.alderwatch.my_room als site unter Alderwatch angelegt, obwohl s.lodging = the_mitre_and_key (bis 3977) und die Erzählung ihn in den Schankraum führt. Folgen: In msg 64 entsteht ein zweiter Wirt (roleBound findet den ersten nicht), in msg 68 wird der Wirt nach my_room verschoben. Kleinste Korrektur: Zimmerwort (commands.js:105 ROOM_WORDS) und lodgedAt(s, start) ergeben start.

### N-03

**Inhaltsdecke bei Level 21–25: schon das obere Proven-Band hat keine passenden Jagden**

- Priorität **P3** · Paket Q (Quests/Gilde) · Herkunft: Verifikation · ergänzt C1-05.

**Belege.** Eigener Lauf veteran.mjs (verify/V3-identitaet-quests): Von 782 Wildprofilen des Atlas hat keines ein Mindestlevel ≥ 30, das Maximum ist Level 25. Im Proven-Radius 4 liegt das höchste Populationslevel je Halle bei 17 bis 21. Die Inhaltsdungeons reichen nur bis Rang E. rank_levels Proven ist 15–29. Spieler zwischen Level 22 und 29 bekommen also nur Aufträge unter ihrem Level, und Level 30 (Voraussetzung für Veteran) wird schwer erreichbar. Nutzerfeedback .288: „die meisten sind auch nur für low Level“.

### N-04

**Jagdzählung im Katalog wiederholt Ganzfaktenscans je toter Kreatur (konkreter Hotspot hinter B-01)**

- Priorität **P3** · Paket O (Orte/Identität) · Herkunft: Verifikation · konkreter Hotspot hinter B-01.

**Belege.** catalog.js:373 ruft defeatTally je aktivem Auftrag zweimal auf. guild.js:265–268: status(e) = truth(...) wird je Wesen bis zu dreimal im Filter ausgewertet. guild.js:278: jede defeatTally berechnet huntAllocation neu. guild.js:402/406 und :427–428 rufen truth(s, e.id, 'status') je toter Kreatur auf, jeweils mit vollem Faktenscan. Stack-Stichprobe (verify/V2-performance-speicher/b01_callers.mjs) auf dem User30-Zustand: ≈ 85 % der 1.097 Faktenscans je buildCatalog+extractorCatalog kommen aus guild.js. Prototyp b01_localfix.mjs (Statusfakt einmal je Zustand, nur guild.js) mit hashgleicher Katalogausgabe: ×5 89→25 ms, ×10 348→97 ms. Heute bei User30 3–6 ms, also ohne Spielwirkung. Optional bei der nächsten Arbeit an guild.js.

### N-05

**Wartezeit-Telemetrie misst die falsche Stelle: wait_ms erfasst nur die nie erreichte Interceptor-Barriere, nicht die erlebte Sendesperre**

- Priorität **P3** · Paket W (Wartezeit) · Herkunft: Verifikation

**Belege.** index.js:449-469 setzt waited nur, wenn ein neuer Zug den Interceptor erreicht, während ein worldJob läuft. runtime.js:894-901 speichert es nur dann als perf.wait_ms. action_composer.js:696-739 verweigert das Senden aber schon vorher in der UI. Ergebnis: In 404 natürlichen perf-Records fehlt wait_ms vollständig (telemetry_all.json wait_n = 0; extract_yield.py n = 0). Ob und wie lange der Spieler an der Sperre wartet, lässt sich nur indirekt über Zeitstempel schätzen (verify/V1-modelle-latenz/slack.py: 6 % der Übergänge binnen 10 s nach Freigabe). Genau diese Lücke erzeugte den Widerspruch A-07 gegen E-02. Kleine Abhilfe ohne neue Speicherung, analog E-06 Variante A: abgewiesene Sendeversuche während worldRunning (Anzahl, Zeit vom ersten Versuch bis zur Freigabe) und die Dauer von Erzählungsende bis Freigabe beim nächsten Spielerzug in dessen perf übernehmen. Das liefert die Entscheidungsgrundlage für den budgetierten Routenvergleich ENT-257.

### K-01

**Deutscher Atlas-Freitext im englischen Erzählerblock (LOCAL SETTING) und Widerspruch zu den Populationen**

- Priorität **P2** · Paket O (Orte/Identität) · Herkunft: Vollständigkeitsprüfung

**Bedeutung.** Betrifft jeden erzählten Zug an einem Atlasort im echten Spiel. Der Erzählerblock ist englisch, bekommt aber deutsche Beschreibungen und deutsche Tiernamen aus den UI-Platten. Daneben steht die englische Liste ESTABLISHED WORLD POPULATIONS, die teils andere Tiere nennt. Das ist eine siebte, ungeprüfte Naht zwischen Weltdaten und Prompt. Kein Bereich hat local_context.js geprüft; B-09 nennt sechs Datenquellen, aber weder die Sprachmischung noch den Prompt. Das Modul kam am 15.12. (8a967050) nach dem letzten Naturlauf (User33, .290). Es gibt daher keine Spieldaten zur Wirkung. Die einfachste Lösung ist Weglassen: Beschreibung und Tiere aus der Erzählerzeile streichen oder beim Atlas-Export übersetzen (tools/atlas/world.mjs). Eine neue Schutzschicht ist nicht nötig.

**Belege.** src/v4/local_context.js:46-62 (localBrief nimmt row.description und im Wildgebiet row.animals auf); src/context.js:1266-1269 (world_area, Priorität 0, direkt vor world_populations). geography_data.js:140: Alderwatch hat „Obstgärten und Erlen versorgen Alderwatch mit Most und Fassholz.“ Eigene Zählung: 1.148 von 1.495 Atlasbeschreibungen und 313 Tierfelder sind deutsch. Eigenes Skript werkzeuge/verify/VK-vollstaendigkeit/local_brief.mjs, Ausgabe für vale-01a: „Here · Alder Head / Crownless Horns / Firn, Hochweiden und Eisabbrüche / Schneehühner, Hermeline / local risk dangerous“. Bereich E hat eine A0-Wiederholung von User30 (Zug 197) erzeugt; deren Erzähleranfrage enthält genau diese deutsche Zeile (werkzeuge/E-performance/data/dump_u30/req_197.json). Widerspruch: Bei dusk-02 Thornfell sagt die Beschreibung „…eine Kammlinie für die Luchse frei“ (geography_data.js:527), die Population dort ist aber „cleft wolf“ (habitats.js, landscapes.dusk[1]). Wirkung im Spiel nicht gemessen.

### K-02

**Gedächtnis des Gildenschreibers bei lokalen Gildenroutinen (ausdrückliche Nutzerfrage aus User33)**

- Priorität **P3** · Paket Q (Quests/Gilde) · Herkunft: Vollständigkeitsprüfung

**Bedeutung.** Der Nutzer wollte ausdrücklich geprüft haben, ob Registrierung, Annahme und Abgabe ohne Erzähler beim Clerk als gemeinsame Interaktion gespeichert werden. D und G haben die Frage nur weitergereicht, niemand hat sie beantwortet. Das Ergebnis: Das Wissen wird korrekt gebucht (Name, Rang, angenommener und abgeschlossener Auftrag). Eine Episode (memory.recorded) entsteht aber nicht. Die Zeilen „shared with Alaric“ und „last personal“ der NPC-Karte bleiben deshalb beim letzten erzählten Besuch stehen. Wird D-01 umgesetzt, laufen mehr Züge lokal und die Lücke wächst. Es gibt zwei Möglichkeiten: dem Nutzer die Antwort als gewollt dokumentieren, oder in localGuildPanel ein festes Episodenereignis ohne Prosa buchen.

**Belege.** src/v4/guild_routine.js:57-76 (localGuildPanel bucht nur slipMarks, kein memory.recorded); src/v4/guild.js:40-48 (witnessEvents → knowledge.gained) und :93-95 (Namenswissen). User33-Chat (testrun_10b/user-20261215-024428-290): knowledge.gained für den Clerk bei den Spielernachrichten 8, 10, 20, 24 und 66. Die lokalen [SYSTEM // GILDE]-Antworten 9, 11, 21, 25 und 67 haben keine Episode. memory.recorded über den Clerk gibt es nur bei den erzählten Antworten 7, 19 und 65. Kanon 02_DESIGN_KANON.md:171: Die Karte zeigt „shared with Alaric“ und „last personal“ aus Erinnerungen. Nutzerfeedback User33: „…sollte man schauen ob die trotzem beim clerk im Gedächtnis richtig gespeichert wurden“.

### K-03

**Beute-Ziehungen sind gekoppelt (FNV-1a über die unteren Bits); H hat es gemeldet, C2/C3 haben es nicht aufgenommen, C3 lobt die Beute**

- Priorität **P3** · Paket K (Kampf/Progression) · Herkunft: Vollständigkeitsprüfung

**Bedeutung.** Bei drei Körperplänen sind die Mengen der beiden Materialien vollständig gekoppelt. Das ist ein echtes Determinismus-Artefakt mit kleiner Spielwirkung. rng.js beschreibt es selbst. Die Bereinigung kostet eine Zeile (mixedIndex statt roll % n), ändert aber die Replay-Fingerabdrücke. Sie gehört deshalb zur Entscheidung über die Replay-Epoche (F-01, F-02, B-05) und rechtfertigt keinen eigenen Umbau.

**Belege.** src/v4/loot.js:21-26 (roll(key) % n) und :130 (Schlüssel `${seed}|${m.key}`); src/rng.js:22-30 (dokumentierte Kopplung, alte Ziehungen bleiben nur wegen der Replay-Fingerabdrücke). content/monsters.json loot.anchors: serpent fang/venom, skeleton bone/dust und slime gel/core haben je zwei zweiwertige Mengen. Eigene Messung über 20.000 Seeds (werkzeuge/verify/VK-vollstaendigkeit/loot_coupling2.mjs): bone und dust sind immer gleich (50,1/0/0/49,9 %), fang/venom und gel/core immer entgegengesetzt. Chance-Ziehungen mit % 1000 sind unauffällig (P(beide) 0,249 gegen 0,252).

### K-04

**Natürliche Spieldaten zu Handel und Planner-Reparaturen fehlen bei C3, A und H (Gewichtung Runner gegen echtes Spiel)**

- Priorität **P2** · Paket H (Handel) · Herkunft: Vollständigkeitsprüfung · Gewichtungsbefund; im Endurteil von C3-01, C3-02 und H-02 umgesetzt.

**Bedeutung.** C3-01 und C3-02 (beide P1), A-02 und H-02 stützen sich auf OpenRouter-Läufe des Runners .287 (Handelsreparaturquote 33,8 %). In den persönlichen Läufen gibt es dieses Problem praktisch nicht. Nach der Vorgabe des Auftraggebers verliert damit das Reparaturargument für das echte Spiel sein Gewicht. C3-01 bleibt höchstens als Komplexitätsbefund bestehen (sechs Eingänge), C3-02 gehört eher in P3.

**Belege.** Eigene Zählung über die fünf Aufnahmen User28–User33 (testrun_10b/user-20261212-025145-287, -092111-287, -20261213-083903-288, -20261214-180151-290, -20261215-024428-290): 274 Spielernachrichten, 64 'plan'-Aufrufe, 1 'plan_repair', 0 reparierte Handelszüge. Handelsbefehle in den Plänen: offer.accept 6, pay 1, buy 1. 157 Eingaben liefen über hud_roleplay. Das bestätigt Es eigene Telemetrie: plan_repair 3,9 % der Planner-Aufrufe, 6 Reparaturen auf 783 Aufrufe.

### K-05

**PULSE und Hinweisplatz (pulse.js, hint_slot.js): nur beiläufig erwähnt, geprüft und gut gelöst**

- Priorität **P4** · Paket X (bewusst lassen) · Herkunft: Vollständigkeitsprüfung

**Bedeutung.** PULSE war ausdrücklich Teil des Auftrags, B und C1 nennen es nur in leave_alone. Die eigene Prüfung zeigt ein deterministisches Ereignisfenster mit kleinem Zustand. Es wird im Naturspiel selten geöffnet und dann fast immer erzählt; Ablehnungen gibt es nicht. Der Nutzer schätzt es als Auslöser für Erzählung. Es gibt keinen Änderungsbedarf. Der Hinweisplatz greift selten; ohne Nutzerurteil gibt es keinen Rückbau.

**Belege.** src/v4/pulse.js:1-30 (Ziehung aus seed|turn, kein Modellaufruf), src/v4/domain.js:160-172 (recent per slice(-4), pulse.outcome nur Motiv). User28–33: 131 pulse.rolled, 11 offen (meeting 4, life 2, trace 1, danger 1, obstacle 1, strange 1), narrated 'likely' 10/11, rejected_pulse 0. pulse.* macht 4,2 % der Ereignisbytes in User30 aus (21.405 von 507.117). Der Hinweisplatz (hint_slot.js, 516 Zeilen) bot in 150 Ausgängen 11 Hinweise an, hint_used=true dreimal. Nutzerfeedback User32: „…es sei den PULSE aktiviert dann normal“.

### K-06

**Dungeon-Zyklen (living.js: Reset, Verfall, NPC-Gesellschaften): nicht geprüft, gut gelöst, im Naturspiel nie ausgelöst**

- Priorität **P4** · Paket X (bewusst lassen) · Herkunft: Vollständigkeitsprüfung

**Bedeutung.** Der Zyklus aus Reset nach Spieltagen, Verfall liegengebliebener Dinge und konkurrierenden Abenteurergruppen ist Weltsimulation. Er ist aber deterministisch (Hash aus Seed, Dungeon und Zyklus), kapselt sich in einem Modul und kostet keinen Modellaufruf. In keinem aufgezeichneten Chat gab es je einen Reset. Ein Langlauf wäre also die erste echte Probe. Die Unit-Tests sollten deshalb bleiben. Darüber hinaus gibt es keinen Änderungsbedarf.

**Belege.** src/v4/living.js:1-56 (Modell, Determinismus), :967-983 (decayEvents), :986-1037 (partyEvents, dungeon.booked). Eigene Zählung über alle JSONL in testrun_10b (werkzeuge/verify/VK-vollstaendigkeit/dungeon_count.py): dungeon.reset 0; dungeon.party 21 nur in sechs älteren Nutzerläufen (.204–.283), 0 in User28–33; dungeon.cleared 11. Tests: 7 Dateien mit dungeon.reset, darunter tests/v4/patch83.test.js.

### K-07

**Populationen: nur über das Gildenbrett (C1) berührt, geprüft und schlank**

- Priorität **P4** · Paket X (bewusst lassen) · Herkunft: Vollständigkeitsprüfung

**Bedeutung.** Populationen hängen statisch an Gebieten. Es gibt keine Bestandszählung und keine Ökologie. Eine Kreatur, die die Erzählung meldet, übernimmt die Engine ohne Ablehnung. Das entspricht der Vorgabe „kein perfekter Weltsimulator“. Es gibt keinen Änderungsbedarf.

**Belege.** src/v4/population.js (110 Zeilen): populationsOf :44-49 aus gebuchten und regionalen Profilen; takeOver :101-110 („Never a refusal“). Die deutschen Atlas-Familien werden auf englische Arten abgebildet (habitats.js:116-163 families, regionalProfiles).

### K-08

**NPC-Aussehen und Geschlecht auf der Bühne (User31/User32 U32-04): von keinem Bereich geprüft, auf A0 weitgehend gelöst**

- Priorität **P4** · Paket U (Bühne/UI) · Herkunft: Vollständigkeitsprüfung

**Bedeutung.** Die Identität von NPCs schließt die sichtbare Figur ein. A0 leitet Kostüm und Geschlecht aus den gespeicherten traits ab. Für Schreiber gibt es zusätzlich eine Sonderregel, die das Pronomen in der Erzählprosa sucht. Das ist das Muster aus G-01 im UI. Die Zählung in G-01 schließt src/ui aus, das Lesen von Prosa bleibt aber auf ein Modul beschränkt. Kein Handlungsbedarf; neue Regex-Sonderfälle sollten nicht dazukommen.

**Belege.** src/ui/stage/portraits.js:15-19 (costume aus traits), :20-41 (deskCostume: Pronomensuche nur für clerk/registrar), :106-112; src/ui/stage/figures.js:11-40. Eigene Zählung User28–33: 35 NPCs, 27 mit Geschlechtswort in den traits, 8 ohne, darunter zwei Schreiber („sorting papers behind the long counter“). Nur portraits.js liest im UI Prosa für das Aussehen (grep .mes in src/ui).

### K-09

**Charaktererstellung: kaum erwähnt, gut gelöst**

- Priorität **P4** · Paket X (bewusst lassen) · Herkunft: Vollständigkeitsprüfung

**Bedeutung.** Die Erstellung hat zwei feste Schritte. Sie läuft als System-Panel ohne Erzähler- und Modellaufruf und lief in allen 28 aufgezeichneten Kampagnen durch. Kein Änderungsbedarf.

**Belege.** src/creation.js (47 Zeilen); src/engine.js:139-143, :158-159 (Panel, llm null). creation.completed in 28 Chats (dungeon_count.py).

### K-10

**Tod und Neustart: nicht geprüft, schlank gelöst**

- Priorität **P4** · Paket X (bewusst lassen) · Herkunft: Vollständigkeitsprüfung

**Bedeutung.** Der Tod beendet die Kampagne. Zurück geht es über Swipe oder Löschen, also über das Ereignislog ohne eigenen Mechanismus. Die Bühne zeigt dazu ein Endbild. Kleiner Rest: Weitere Nachrichten nach dem Tod gehen weiter an Erzähler und Extraktor, weil die Route 'dead' kein Panel setzt. Das kostet nur Modellaufrufe, im Naturspiel kam kein Tod vor. Kein Änderungsbedarf.

**Belege.** src/engine.js:140-141 (Notiz „The campaign has ended … Swipe/delete messages to revise“), :158-159 (Panel nur bei creation); src/ir.js:46 (Route 'dead'); src/v4/runtime.js:957-959; src/ui/stage/surface.js:49 („Die Reise ist zu Ende…“). In User28–33 gab es keinen SC-Tod.

### K-11

**UI-Speicher und Browser-Leistung: von E nur als Zeit gemessen, Speicher ungeprüft; statisch unauffällig**

- Priorität **P4** · Paket U (Bühne/UI) · Herkunft: Vollständigkeitsprüfung

**Bedeutung.** Der Auftrag nennt den UI-Speicher ausdrücklich. Statisch sind alle großen Puffer begrenzt, und Beobachter werden wieder gelöst. Das Atlas-Ruckeln aus User32 (U32-01) ist auf A0 behoben, der Zoom wird gespeichert. Die offene Frage aus D zu renderDebug ist geklärt: Der Aufruf kostet wenig. Den Browser-Heap konnte ich ohne Browser nicht messen.

**Belege.** src/ui/projection.js:79-81 (Kopf plus höchstens zwei Checkpoints); src/ui/stage/world/view.js:6-46 (höchstens drei dekodierte Platten mit revokeObjectURL); ResizeObserver.disconnect in atlas.js:617, voyage.js:36, combat-scene.js:312, world/view.js:543, frame.js:323, encounters.js:115, combat-motion.js:70; atlas.js:26-27 (keine Scrollbar-Maße im Layout) und :129 (preference 'atlas.zoom'). renderDebug (index.js:837-857), eigene Messung auf User30 mit debug_cost.mjs: validateState 0,37 ms, Ereigniszählung 0,13 ms je Aufruf.

### K-12

**Erzählervertrag und Lorebook: nur als Größe geprüft (E-05, H-01), inhaltlich konsistent**

- Priorität **P4** · Paket P (Prompts) · Herkunft: Vollständigkeitsprüfung

**Bedeutung.** Das Lorebook ist mit „nur Gold“ (ENT-417) konsistent, der Vertrag v4 nennt weder Silber noch Kupfer. Der Vertrag liegt in der Charakterkarte. Er hat sich seit dem 1.12. siebenmal geändert, und jede Änderung verlangt ein manuelles Ersetzen nach einem Toast-Hinweis. Ein Nutzerproblem ist dazu nicht belegt. Kein Änderungsbedarf.

**Belege.** lorebook/Avereth_World_Lore_v0.15.json: 75 Einträge, 55.262 Zeichen, 2 konstant. Die einzige Währungsstelle lautet „copper and silver are metals and materials, never money“. content/narrator/Avereth_Narrator_Contract_v4.txt ohne silver/copper. src/util.js:14 (NARRATOR_CONTRACT_REVISION .295); index.js:844-846 (Hinweis zum Ersetzen der Karte); git log --since=2026-12-01 auf der Vertragsdatei: 7 Commits.

### K-13

**Offene Übergabe aus D: Gelangen HUD- und Panel-HTML älterer Antworten in den Verlauf von Erzähler oder Planner? Geklärt: nein**

- Priorität **P4** · Paket U (Bühne/UI) · Herkunft: Vollständigkeitsprüfung

**Bedeutung.** Der Token-Bereich hat die Frage nicht aufgenommen. Die Prüfung im Code zeigt, dass Panel und HUD nur in extra.display_text stehen und die Prompts mes verwenden. Gut gelöst.

**Belege.** src/host.js:666-676 („renders extra.display_text instead of mes, while prompts keep using mes“); src/hud.js:13; src/v4/persist_view.js:17-20.

### K-14

**NPC-Begleiter: durch C3 ausreichend abgedeckt, im Naturspiel kaum genutzt**

- Priorität **P4** · Paket X (bewusst lassen) · Herkunft: Vollständigkeitsprüfung

**Bedeutung.** Die Abdeckung durch C3 reicht aus (party.js, party_decision, C3-08). Die Nutzung ist gering, eine weitere Prüfung ist nicht nötig.

**Belege.** Eigene Zählung User28–33: party.member 2 und party.agreement 1, nur in User29 (user-20261212-092111-287); C3-08 (74 Regexe, 55 Testdateien).

## Gegenprüfung der Positivurteile

Die Vollständigkeitsprüfung hat die Lobpunkte der Bereiche einzeln nachgeprüft.

| System | Urteil | Beleg |
|---|---|---|
| A: Begrenzte Wiederholungsbudgets, Planner höchstens 3 Aufrufe | bestätigt; G-07 („bis zu vier Aufrufe“) ist dagegen überzogen | src/v4/runtime.js:233-321. Der Transportpfad endet nach dem zweiten Aufruf (:243-253). Der Reparaturpfad hat höchstens plan, plan_repair (:268) und plan_recovery mit 4000 Tokens (:295). Die Hinweis-Reparatur (:312) läuft nur, wenn noch nicht repariert wurde. Je Nachricht sind es also höchstens 3 Aufrufe. unlisted.js ruft kein Modell auf. |
| A leave_alone: Rollentrennung, weil die „Extraktionslatenz heute verdeckt“ sei | Die Empfehlung (keine Fusion) mag stimmen, die Begründung ist für das echte Spiel widerlegt | src/action_status.js:7: worldRunning → blocked:true („Weltabgleich läuft“). User33: X-Median 17,98 s (REVIEW.md:28). Nutzerfeedback: „WICHTIG ist größter leerlauf im Moment“. Das deckt sich mit E-02 und G-06. |
| F: Ownership-Tabelle nur als Testinvariante, im Produkt ausgeschaltet | teilweise falsch | Die Datei src/ownership.js gibt es nicht, gemeint ist src/v4/ownership.js (483 Zeilen). Nur die Assertion ist aus (world.js:86 OWNERSHIP_ASSERT=false). Die Prosa-Filter desselben Moduls (stripOwned, wrongClaim, claimedStatus, ownedClause, clausesOf; ownership.js:327-483) laufen im Produkt über world.js:41, firewall.js:22 und combat_truth.js:16. |
| C3: Deterministische, datengetriebene Beute (loot.js) | teilweise: deterministisch ja, die Ziehungen sind aber gekoppelt | loot.js:21-26 nutzt roll % n. Gemessen: bone/dust, fang/venom und gel/core zu 100 % gekoppelt (loot_coupling2.mjs). rng.js:22-30 dokumentiert das Problem. |
| E: Robustheit der Modellantworten (plan_repair 3,9 %) | bestätigt; schwächt die P1-Einstufung von C3-02 | Eigene Zählung User28–33: 64 plan, 1 plan_repair, 0 reparierte Handelszüge. |
| B/E/D: UI-Projektion als Cache mit begrenztem Speicher | bestätigt | projection.js:79-81 hält den Kopf und höchstens zwei Checkpoints, structuredClone je Änderung. |
| B: Gekappte Ringpuffer | bestätigt | src/state.js:567 searches slice(-40), :571 deeds slice(-30); domain.js:162 pulse.recent slice(-4). |
| C1: Firewall gegen Vertragsabschluss durch den Extraktor | bestätigt | src/v4/firewall.js:314-327 (guild_completion, guild_failure für terms_v 2). |
| C3: Kauf- und Verkaufsentscheidungen verfallen nach jeder C-Antwort | bestätigt | src/v4/world.js:3135-3136 (decision.closed, status expired). |
| H: Lore-Brücke als nicht eingefügtes, aber gescanntes Extension-Prompt | bestätigt | index.js:238-242 (Position -1/NONE, scan=true). |
| E: Promptwachstum gedeckelt | bestätigt | index.js:49 DEFAULTS: historyTurns 4, catalogCaps true, contextBudget 2400. Ausnahme: Die neue world_area-Zeile bringt deutschen Atlas-Text mit (siehe Lücke 1). |
| D: Die UI ruft kein Modell auf, keine fetch-Aufrufe außer für Assets | bestätigt mit einer harmlosen Ausnahme | fetch in src/ui nur sfx.js:59, world/view.js:10/25 und background_layer.js:17 (ST-API /api/backgrounds/all, kein Modell). |
| B/C1: PULSE klein, abgeleitet, deterministisch | bestätigt durch Spieldaten | 131 Ziehungen, 11 offen, 10 erzählt, 0 rejected_pulse in User28–33; 4,2 % der Ereignisbytes. |
| B: Atlas wird erst bei Nennung materialisiert | bestätigt | src/v4/world.js:312 (place.created mit atlas: address.id), place_book.js:99-110. |
| C2: Forge nur für Prosa | bestätigt | src/v4/forge.js hat 111 Zeilen; Aufrufe runtime.js:740 (forge/forge_repair). |
| E gegen F: Erreichbarkeit der Module | Widerspruch in der Zählweise, ohne Wirkung | E: „54 von 262 Modulen statisch nicht erreichbar“. F: „alle 263 statisch erreichbar“. Der Unterschied sind die dynamischen Lader (src/ui/stage/frame.js:17, atlas.js:636). Für Befunde ohne Bedeutung. |

**Gesamtnotiz der Vollständigkeitsprüfung.** Die zehn Bereiche decken den Auftrag breit und meist gründlich ab. Lücken gibt es vor allem an drei Stellen. Erstens wurden Systeme der Weltsimulation (PULSE, Dungeon-Zyklen, Populationen, Hinweisplatz) nur beiläufig gelobt. Meine Prüfung bestätigt das Lob mit Spieldaten; Änderungsbedarf gibt es dort nicht. Zweitens hat niemand Code geprüft, der nach dem letzten Naturlauf auf A0 kam: local_context.js bringt deutschen Atlas-Text und abweichende Tierangaben in den englischen Erzählerblock. Das ist die einzige neue Lücke mit P2. Sie ist billig zu beheben, am einfachsten durch Weglassen. Drittens sind Übergaben zwischen den Bereichen versandet. Die Nutzerfrage zum Gedächtnis des Schreibers (D→B) beantworte ich so: Wissen ja, Episode nein, P3. Die Beutekopplung (H→C) habe ich gemessen, P3, gebündelt mit der Replay-Epoche. Die Frage zu display_text und renderDebug (D) ist geklärt und unkritisch.

Wichtigster Querbefund zur Gewichtung: Die Handelsbefunde C3-01 und C3-02 (P1) sowie A-02 und H-02 stützen sich auf den OpenRouter-Runner .287. Im natürlichen Spiel von User28 bis User33 gab es 64 Planner-Aufrufe, 1 Reparatur und 0 reparierte Handelszüge. Nach der Vorgabe des Auftraggebers sollte C3-02 auf P3 sinken. C3-01 trägt höchstens als Komplexitätsbefund.

Beim Lob fand ich drei Fehler: G-07 nennt fälschlich vier Planner-Aufrufe (es sind höchstens drei); A begründet die Rollentrennung mit „verdeckter Extraktionslatenz“, was User33 widerlegt; F bezeichnet ownership.js als reine Testinvariante, obwohl seine Prosa-Filter im Produkt laufen.

Nicht prüfbar waren der Browser-Heap (kein Browser) und die Läufe des OpenRouter-Runners, die nicht als JSONL vorliegen. Meine Zählungen zu Dungeon und PULSE beruhen auf den JSONL-Chats unter testrun_10b.

Eigene Skripte liegen unter werkzeuge/verify/VK-vollstaendigkeit/: events.py, dungeon_count.py, local_brief.mjs, loot_coupling.mjs, loot_coupling2.mjs und debug_cost.mjs.
