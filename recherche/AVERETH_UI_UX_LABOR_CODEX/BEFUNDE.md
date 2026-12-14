# Abschluss der 94 Befunde aus Phase II

Grundlage ist die [nummerierte Schlussprüfung](../AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/ARBEITSSTAND_FORTSETZUNG.md). Die damaligen Berichte, Programme und Bilder bleiben als Quelle erhalten. Für die Weiterarbeit gelten die Korrekturen unten und die [neuen Ergebnisse](README.md). Doppelte Hinweise haben dieselbe Belegstelle. Es gab keine neue unabhängige Prüfrunde.

**Labor** bezeichnet eine Änderung oder eine bestätigte Lösung in der Forschungskopie. **Geklärt** ersetzt die frühere Aussage. **Begrenzt** nennt die verbleibende Beweis- oder Funktionsgrenze. **Entscheidung** kennzeichnet eine offene Produktwahl mit gültigem Rückfall. Kein Status bedeutet eine Korrektur im Produkt.

Die wichtigsten Gegenproben stehen in [grenzen.cjs](werkzeuge/grenzen.cjs) und [klickpruefung.cjs](werkzeuge/klickpruefung.cjs). Die [Ansichtsmodelle](werkzeuge/views.mjs), [Zugvergleiche](prototypen/js/replay.js) und [Bilder](bilder/) lassen sich direkt daneben prüfen.

## T · Technik und Quellen

| ID | Status | Ergebnis |
|---|---|---|
| T0 | Labor | Die .289-Pfade `people.js`, `panes.js`, `hud.js`, `sceneHandle` und `personLabel` bis `tradeDraft` können Beruf oder wahren Namen verraten. `perspective` berücksichtigt den bekannten Namen und nur öffentliche oder Alaric bekannte Berufe wie `hint_slot`. Gegenprobe mit privatem Beruf, geändertem Namen, Kauf und Anfrage. |
| T1 | Labor | Der .289-Befund umfasst „Present“, Kopfzahl und „Visible · not in the fight yet“. Die Kopie entfernt Verborgene vor Personenliste, Kampf und Zählung. Der ST-Altbestand behält das Risiko. |
| T2 | Entscheidung | `scene.concealed` sperrt die Anzeige. Volle Deckung betrifft die Sichtlinie. Die Bühne folgt vorläufig der Kampftabelle und markiert volle Deckung. Die einheitliche Darstellung gehört zur Zielwahl. |
| T3 | Geklärt | Vor der Prosa können Würfe, PULSE, angenommene Waren und Münzen, Verträge, Aktivitätszeit, gekoppelte Ankünfte, Jagdfunde und Engine-Angebote feststehen. Erzählte Personen, Fakten, Angebote und offene Ankünfte folgen dem Abgleich. Maßgeblich ist das einzelne Ereignis. |
| T4 | Labor | [ST 1.19.1](st/README.md) mit echtem sichtbarem Chat und Formular ausgeführt. MovingUI, alternative Themes, weitere Versionen und das vollständige Layout bleiben ungetestet. |
| T5 | Geklärt | In User30 fehlt `visited` an 9 von 17 tatsächlich betretenen Orten, darunter Gilde, Gasthaus und Markt. |
| T6 | Begrenzt | Im Manifest haben zwölf Bildpaare identische Bytezahlen. 85 verschiedene Motive sind eine Schätzung ohne Hashvergleich. Für die Gilde ist ein Motiv verzeichnet. Keine Sichtprüfung der lokalen Originale. |
| T7 | Labor | Drei Aufzeichnungen lieferten die ursprünglichen 14 Schnitte. Kein geheimer Beruf darin. Der künstlich gesetzte Privatfall und die öffentliche Gegenprobe machen den Unterschied prüfbar. |
| T8 | Geklärt | ST Smooth Streaming bei Fokus und Tempo 50 laut Quelltext mit 20 ms je Zeichen, 250 ms nach Komma oder Zeilenumbruch und 500 ms nach Satzende. 35–45 s für 1.300 Zeichen wären eine Schätzung. |
| T9 | Geklärt | User23 ohne Stream liefert umgerechnet 300–840 Wörter pro Minute gegenüber 240–260 als Leseannahme. Daraus folgt keine gemessene Zeit bis zum ersten Token. Keine künstliche Drosselung. |

## V · Entwürfe und Bildsprache

| ID | Status | Ergebnis |
|---|---|---|
| V0 | Labor | Keine aus der Zeichnung ablesbare Entfernung. [Stage](prototypen/js/stage.js) verteilt Plätze pro sichtbarer Besetzung. Reichweite kommt aus der geprüften Wahl. |
| V1 | Labor | Für gleiche Besetzung bleiben die Plätze gleich. Bei Besetzungswechsel darf neu gruppiert werden. Bandtext und echte Gruppenlinie sind die mechanischen Angaben. |
| V2 | Labor | Modus aus sichtbarer Situation und Bedienzustand. Die Gegenprobe vergleicht das gesamte Situationsmodell einschließlich Modus. Kein automatischer Bossalarm aus geheimen Werten. „Boss“ im Einstieg ist eine redaktionelle Szenenwahl. |
| V3 | Entscheidung | Direkte Zielwahl berührt ENT-310 und MP-F3. Bis zur Freigabe bleibt die Produktlinie passiv. |
| V4 | Labor | User30 enthält keinen Partykampf. s09 enthält ein Start-Ereignis, keinen fortsetzbaren offenen Zwischenstand. „Aufstellung“ liest dessen sieben Felder aus Nachricht 31 und kennzeichnet den Rückblick. |
| V5 | Geklärt | Ausprobierbar sind Atlas, Aufbruch, Phasen, Aufstiegsvorschau, Auswahl und Bücher. Ein automatisch laufendes Reisetagebuch, ausformulierte Wegbanner und ein Ausrüstungssystem für Kostüme bleiben Ideen. |
| V6 | Begrenzt | Kein automatisches Erstbesuchsritual. Dafür wären gebuchte Ankünfte mit revisionsfester Historie nötig, siehe T5. |
| V7 | Geklärt | Für Spuren, Suchergebnisse, rein erzählte Folgen und spätere Extraktion bleibt die Prosa unverzichtbar. Beide Hauptentwürfe lassen sie sichtbar. |
| V8 | Labor | [Drei Szenen je Breite](daten/spielfluss.json) einschließlich Kampf. Die Lesespalte bleibt pro Entwurf bei 760, 1024, 1180, 1440 und 1920 px gleich breit. |
| V9 | Geklärt | Drei Juryrollen. Alle drei befürworteten das Kostüm. Für die Seitenflächen gilt die differenzierte Zuordnung in K3. |
| V10 | Geklärt | Regiebuch von Architektur- und Spielerrolle, Papiertheater-Fall von der Spielerrolle. Das sind Einzelvoten. |
| V11 | Geklärt | V1 klappt Seiten bei Kampf und Reise ein, die Synthese nur beim Kampf. Das Labor hält den Text stabil. Median des Weltabgleichs bei Ankünften 17 s, insgesamt 15 s, Maximum insgesamt 52 s. |
| V12 | Geklärt | V2 sieht ein Leseband unter der Bühne vor. Vier Seiten bei 300 Wörtern sind eine Rechnung. Ohne Stream erscheint der gesamte Text gemeinsam. |
| V13 | Geklärt | Nur eine erzählte Rast hat Erzählwartezeit. Systemrast kann sofort abschließen. Streaming war im untersuchten Profil aus, ENT-256 sieht die Aktivierung vor. |
| V14 | Geklärt | ENT-220 und ENT-424 gelten. Die Pauschalen 15 und 60 Minuten und feste Routen begründen keine universelle Reisedauer oder neue Entfernungsklassen. |
| V15 | Geklärt | 45 Angaben aus Entwürfen, Jury und Auftrag, davon 42 aus den Entwürfen. Vier Stunden als Rastvorgabe stammen aus V2 und V4. |
| V16 | Geklärt | Der Rahmenversuch benötigt weder ST-MessageFormatter noch Popup-API. MP §6.1 bleibt gültig. Eine spätere Nutzung wäre eine eigene Änderung. |

## P · Prototyp und Nachweis

| ID | Status | Ergebnis |
|---|---|---|
| P0 | Labor | `outcomeOf` liefert nur freigegebene Felder. Auch `raw_text` enthielt Angriffs- und Verteidigungsdaten. Beide Rohpfade einschließlich `steps` entfallen. Sicht vor dem Zug begrenzt Log und Effekte. |
| P1 | Labor | Historisch bekannte Personen dürfen im Buch bleiben. Verborgene erhalten kein „hier“. `present` liefert nur Boden und Merkmale. Test mit verborgenem Handelspartner. |
| P2 | Labor | Zeit bis zum richtigen sichtbaren Buchreiter samt Inhalt. Bei 199 Nachrichten Chronik 340–408 ms, übrige 17–112 ms in den beiden Läufen. Verlauf erst bei Bedarf berechnen. |
| P3 | Labor | 19 frühere Abläufe plus abgelehnte Modellanforderung und Ein-Zug-Kampf. [Bühne](daten/klicks.json) und [Foliant](daten/foliant.json) jeweils 21 bestanden. |
| P4 | Labor | Beide Bühnen nutzen `Stage.places` mit eigener Gruppierung für Verbündete. Die Bänder beschriften die Figuren unabhängig von ihrer Anordnung. |
| P5 | Labor | 00–28 mit [render.cjs](werkzeuge/render.cjs) neu aufgenommen, auch 13, 14, 16 und 28. |
| P6 | Labor | Der Test liest angeforderte Zwecke. `party_decision` beim Einladen wird abgewiesen, Chat unverändert. Offline keine Modellausführung. ST nutzt separat einen lokalen Mock. |
| P7 | Labor | Die Atlaswahl nutzt die Engine-Beschriftung zum leisen Gehen bzw. Ankommen. Beim erneuten Öffnen ist der Haken aus. |
| P8 | Labor | Atlas zeigt die Grundzeit als Pauschale gemäß `arrivalFloor`. Die Einteilung „nah/Reise“ am Knoten entfällt. |
| P9 | Labor | „Sieg“ ist eine UI-Wertung aus `encounter.ended`, mit separaten Fällen für Flucht und Verhandlung. Plätze, Hotspots und Flugbahn sind Grafik. [Replay](prototypen/js/replay.js) vergleicht die vollständige Wahl. |
| P10 | Labor | Für jeden benannten Klickfall gibt es eine Erwartung. Ein Fehlwert, unbekannter Test oder Browserfehler liefert einen Fehlerstatus. Beispiel Kauf, 193 → 178 Gold. |
| P11 | Labor | Ansprechen übernimmt den sichtbaren Namen. Gleichnamige Verkaufsposten tragen Ordnungsnummern. „Textbeleg der Buchung“ präzisiert die Herkunft. Befehle und interne Bindungen können weiterhin IDs benötigen. |
| P12 | Labor | `AV.refresh` misst Faltung und Lagebild vor dem Rendern. Je 20 erfasste Werte, zusammen 2–55 ms. [Messskript](werkzeuge/klickpruefung.cjs) und Rohdaten liegen bei. |
| P13 | Geklärt | `localStorage` hält Designoptionen. Der Spielversuch lebt im Tab. Szenenwechsel und Neuladen verwerfen eigene Buchungen. |
| P14 | Geklärt | 05 zeigt den Kampfverlauf. 09 zeigt die Mengenwahl vor der Annahme. Der Goldabzug ist die Erwartung im Test `handel`. |
| P15 | Labor | Bei 760 px öffnen „Held“ und „Szene“ die Seitenflächen. Rast und Handel nach oben versetzt, lange Hinweise umbrechen lassen. Mittelpunkte der Figuren in drei Prüfszenen erreichbar. Kein allgemeiner Mobilnachweis. |
| P16 | Labor | 28 nummerierte Bilder in 1600 × 900 und Bild Nr. 27 in 760 × 820, dazu zwölf Paarbilder, fünf Grafikvergleiche und fünf ST-Aufnahmen in 1550 × 940. Insgesamt 51 Bilder. |
| P17 | Geklärt | [Abschlussbericht](README.md), Skripte und [Testdaten](daten/) ersetzen den offenen Protokollverweis für diese Fortsetzung. |
| P18 | Geklärt | `end` ist die Anzahl der Nachrichten. Gilde 13 umfasst 0–12, Endstand 199 umfasst 0–198. |

## R · Register, Bindungen und Konflikte

Es gilt die frühere [Registerneubewertung](../AVERETH_UI_UX_DESIGNFORSCHUNG_PHASE2_EXPERIMENTE_CLAUDE/REGISTER_NEUBEWERTUNG.md) als Vorschlag. Die folgenden Korrekturen aktualisieren ihre Lesart.

| ID | Status | Ergebnis |
|---|---|---|
| R0 | Geklärt | 405 zusätzlich gesichtete Entscheidungen in fünf Stapeln zu 68 und einem zu 65. |
| R1 | Geklärt | 23 Meldungen, zwölf aus der Sichtung und elf aus der Prüfung, an 20 Stellen. K-B3-01 und ENT-446 widerlegt. ENT-39, K-B5-01, K-B5-02 und ENT-455 bereits korrigiert angetroffen. ENT-278 betraf Text und Prototyp, Urteil damals unklar, danach geändert. Übrige laut Nachtrag bearbeitet, siehe R17. |
| R2 | Labor | Atlas setzt `stealth` beim Öffnen, Zielwechsel und Aufbruch zurück. Schließen und Wiederöffnen ist im Klicktest enthalten. Der Hinweis beim Gruppenrückzug steht in der Aktionsleiste. Keine vollständige Prüfung aller Gruppenlagen. |
| R3 | Geklärt | ENT-450/451 bezogen sich auf vorläufige Experimentwerte. Seit User31 gilt die Architektur als Standard. Das allein bestätigt weder jede Zahl noch den Übernahmestand des Mini-Patches. |
| R4 | Geklärt | Teilfortschritte in .289 betreffen den Einladeknopf von PARTY-02, Planner-Kandidaten für UI-25 und den Begleiterrang in `partyView` für UI-26. Eine Gefahrenzeile bleibt gesondert zu beurteilen. |
| R5 | Geklärt | Kein neuer Mechanikbedarf heißt noch keine Freigabe. HANDEL-17 bleibt gemäß ENT-441 zurückgestellt, der Partyreiter hängt an D1, die Erstellung an F10 und Masterplan-E11. |
| R6 | Geklärt | Eine Haltungsseite oder verdichtete Gesinnungsanzeige scheidet gemäß NPC-15 und ENT-25 F9c aus. Keine neue Zitatspur ohne Beschluss. |
| R7 | Geklärt | Eine mögliche Tageskarte nennt nur Tag, Zeit und Ort. ENT-02 schließt Akt- und Kapitelnummern aus. |
| R8 | Geklärt | Zusätzlich zur alten Liste gelten die Sendesperre, die Regel gegen Dopplung, ENT-72 und MP-F4 sowie ENT-385. Die Versuche mit Entwürfen und Doppelanzeigen ändern diese Regeln nicht. |
| R9 | Geklärt | Von 13 weiteren Entscheidungen erfasste Phase II elf. [MP-GPR1/2](../AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md) bleiben verbindlich. Fallen nur auf durchlaufenen Wegen in Reihenfolge, jede einmal. Ab mechanischem Halt keine Folgeaktionen oder vorweggenommene Ankunft zeigen. Keine neue Fallenmechanik getestet. |
| R10 | Entscheidung | UI-21 unterscheidet ersetzte Antwort, neue Erzählung und Rücksprung. Der ST-Versuch dokumentiert die heutige Revision. „Szene neu laden“ nach Tod setzt ausschließlich die Laborprobe zurück. Kein neues Wiederbelebungsrecht. |
| R11 | Entscheidung | Ein erzwungener Moduswechsel oder selbstöffnende Bücher würden MP §6.4 und ENT-71 berühren. Empfehlung ist ein stabiler Rahmen mit manuellen Büchern. |
| R12 | Geklärt | E14a ist reine Pflege von Status, Codebelegen und Prüfvermerken. E14b betrifft Kategorien und neue Ideen nach der Designwahl. Beides bleibt außerhalb dieses Auftrags. |
| R13 | Labor | Personenbuch mit ungezählten Erinnerungen gemäß ENT-09. Keine Punktzahl oder Summierung pro Person. |
| R14 | Begrenzt | Gehörte Verabredungen gemäß ENT-56 benötigen eine typisierte Hörquelle. Bis dahin nur bestehende Fäden und belegte Absprachen, keine Rekonstruktion aus Vermutungen. |
| R15 | Geklärt | Elf WELT-Einträge gewinnen an Bedeutung. |
| R16 | Geklärt | Alle vier früheren Zuschreibungen „automatisch erfüllt“ wurden zurückgestuft. NPC-08 und UI-22 waren Nebenzuordnungen. |
| R17 | Begrenzt | Keine unabhängige Wiederprüfung aller alten Textkorrekturen. Die technischen Wiederholungen und ihre Grenzen sind hier ausdrücklich ausgewiesen. |
| R18 | Geklärt | Das bisherige Vollbildhindernis folgt aus „nur Layout A“. D1 enthält kein eigenständiges wörtliches Vollbildverbot. |
| R19 | Geklärt | Wörtliche Titel und Status beziehen sich auf die 205 Registerzeilen. Historische Entscheidungstitel in §4 sind teilweise gekürzt. |
| R20 | Geklärt | MP-D7 betraf das erste Produktpaket. Erledigt mit Masterplan-Etappe E1 in .271. Keine neue Freigabe daraus ableiten. |

## K · Querverweise und redaktionelle Korrekturen

| ID | Status | Ergebnis |
|---|---|---|
| K0 | Geklärt | Der Abschluss folgt der Belegkette in P17 und R17. Der historische Platzhalter ist keine Prüfbestätigung. |
| K1 | Labor | Der gesamte Bildsatz wurde erneuert, siehe P5 und P16. |
| K2 | Geklärt | Elf WELT-Einträge, siehe R15. |
| K3 | Geklärt | Kostüm von allen drei Rollen geschätzt. Die Aussage über Flügel bezieht sich auf Spieler- und Kunstrolle. Die Kunstrolle lehnte die Lösung mit sechs Bühnenhöhen ab. Die präzisere Einzelzuordnung geht V9 vor. |
| K4 | Labor | P3 nennt den neuen Umfang. Die alten 19 enthielten je zwei Rast- und Reiseproben sowie Erstellung, Bücher und schmale Ansicht. |
| K5 | Geklärt | Die pauschale Zahl „21 behoben“ vermischt bereits korrigierte, doppelt gemeldete und widerlegte Punkte. Aufschlüsselung in R1. |
| K6 | Geklärt | Zusätzlich zu R8 berühren die zweite Stilebene MP-D2 und die automatische Regie ENT-71. |
| K7 | Geklärt | 760 px war die Fensterbreite des Versuchs. Die tatsächliche Lesefläche dort ist rund 306 bzw. 321 px breit, siehe V8. |
| K8 | Geklärt | X2 scheitert an der Verzweigung schon nach zwei Kampfrunden. X19 ist als optionaler Lesemodus interessant. Die Hauptwege nutzen Faltung und fortlaufende Prosa. |
| K9 | Geklärt | Die Hochrechnung betrifft Durchsatz, siehe T8 und T9. Kein gemessener Stream. |
| K10 | Labor | Damals zwölf User30-Schnitte und zwei Fixture-Schnitte, jetzt 17 und drei. Quelle und Status stehen unten am Eingabefeld. Offene Phasen bleiben offen, Tab-Buchungen sind flüchtig. |
| K11 | Labor | Die strengere Sicht steckt im Laboradapter `views.mjs`. Die ursprünglichen .289-Anzeigen behalten ihre Einschränkungen, siehe T0 und T1. |
| K12 | Geklärt | Spielrahmen und zentrale Kampfsteuerung sind Empfehlungen unter Freigabevorbehalt. UI-22 bleibt als Quelle für Abnahmekriterien erhalten. |
| K13 | Geklärt | Masterplan-E10 bezeichnet .275, Masterplan-E1 bezeichnet .271. „Frage E…“ bezieht sich hier stets auf die alte Entscheidungsliste der Forschung. |
| K14 | Geklärt | Bild 23 zeigt Blättern nach Absätzen im Leseband. Normgerechte Untertitel waren nur eine Rechnung. |
| K15 | Geklärt | Drei Ausgangsaufzeichnungen mit mehreren Schnitten, siehe T7 und K10. |
| K16 | Labor | Der zuvor hypothetische ST-Rahmen wurde praktisch untersucht. Umfang und Grenzen siehe T4 und [ST-Daten](daten/st-rahmen.json). |
| K17 | Geklärt | Warmes Bronze-Gold und kühles Systemglas wären zwei Stilebenen. Die helle Leseseite im Labor ist ein Experiment. MP-D2 bleibt gültig. |
| K18 | Geklärt | Fünfmal 68 plus 65, siehe R0. |
| K19 | Geklärt | Nachrichtenbereich mit exklusivem Ende, siehe P18. |
| K20 | Geklärt | Weltabgleich nach User30 im Median 15 s, bei Ankünften 17 s mit Spanne 7–39 s. Die 23,5 s gehörten zu User20. |
| K21 | Geklärt | Das Offenlegen Verborgener ist ein möglicher Produktfehler laut Code. Kein beobachteter Fall in User30. Die Gegenprobe verändert Testdaten. |
| K22 | Geklärt | Für das damalige Urteil zählen die zwei markierten Abweichungen. Eine dritte ist dort nicht eindeutig belegt. Die vier neuen UI2-Punkte werden getrennt geführt. |
| K23 | Geklärt | X19 enthält fünf Darstellungen plus „Erzählung aus“. Im neuen Vergleich gibt es zwei Hauptentwürfe. |
| K24 | Geklärt | Begriffe stehen im [Prüfprotokoll](PRUEFUNG.md#begriffe). ST-Chat und Eingabe sichtbar lassen, damit die Host-Erkennung für laufende Generierung funktioniert. Die Negativvariante mit verstecktem Chat wurde nicht getestet. |
| K25 | Geklärt | Die Seitenrechnung und die Streamingannahme sind getrennt und nur einmal erklärt, siehe V12. |
| K26 | Geklärt | Die Nachweise verweisen auf Dateien, Versuche und IDs. Tageszeit und wechselnde Zeilennummern dienen nicht als Referenz. |
