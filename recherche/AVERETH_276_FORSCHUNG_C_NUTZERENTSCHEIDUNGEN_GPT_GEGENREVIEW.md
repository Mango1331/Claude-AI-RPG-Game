# Avereth .276 – Forschung C: Nutzerentscheidungen nach unabhängigem GPT-Gegenreview

**30.11.2026 · bestätigt durch den Nutzer · fachliche Zielentscheidungen, kein Implementierungsauftrag, keine Produktimplementierung.** Forschungsbasis `.276` (`d2a4ba58`). Die laufende .277-Etappe K1–K4 und User22 bleiben getrennt. R2-07 ist ein separater Minimalfix; die größere C-Architektur wird erst danach geplant. Produktkanon 02 und aktueller Besitzstand bleiben unverändert. Laufender Status ausschließlich im [zentralen Register](../ideenregister/REGISTER.md).

[Forschung C: Abschlussbericht](AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md) · [Belege, Experimente und Registervorschlag](AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN/README.md) · [Forschung B](AVERETH_276_FORSCHUNG_B_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md) · [Forschung D](AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md) · [User21 Abschlussreview](../testrun_10b/user-20261130-143042-276/fortsetzung_2/REVIEW_2.md).

## Bestätigung des Nutzers (Wortlaut)

> Meine Designentscheidungen zu Forschung C:
> C1: B – Nicht ausdrücklich anzeigen
> C2: B – Qualitative Haltungsnotizen
> C3: A – Persönlichkeit organisch entwickeln
> C4: B – Aus gebuchten Erlebnissen
> C5: B – Belegte Absichten speichern
> C6: B – Ein optionaler Anlass
> C7: A – Automatische Salienz, Pin später
> C8: B – Gezielte Korrektur, später
> C9: B – Qualitative Facette
> C10: B – Routinen verdichten, Besonderes erhalten
> C11: B – Eigene freiwillige Anliegen
> C12: B – Gemeinsame Geschichte berücksichtigen
> Übernehme auch die zugehörigen GPT-Präzisierungen und dokumentiere die Entscheidungen im zentralen Register auf main. Noch keine Produktimplementierung.

## Evidenz und Bewertung

Claude berichtet 1 Haltungsbuchung/447 persönliche Extraktionen (vor letzter User21-Fortsetzung), 26/41 Begleiterplätze ohne eigene Karte, 12/20 Kompaktkarten mit Kampfbericht als letztem bedeutsamen Moment, 3/15 wiederkehrende NPCs mit Ankern. Die letzte User21-Fortsetzung liefert weitere 13 Extraktionen ohne Haltung. Die sieben Offline-Experimente liefen laut Bericht zweimal mit byteidentischen Ausgaben. GPT las den vollständigen Hauptbericht, ausgewählte Experimentskripte (insb. 01/03/05 und Korpuszusammenfassung), den Registervorschlag und relevante Produktpfade (`context.js`, `engine.js`/fightMemory, `delta.js`, `policy.js`, `scene_handles.js`, `party_actions.js`, `state.js`, `world.js`, Envelope) statisch. Keine Wiederholung der sieben Offline-Läufe, keine vollständige unabhängige externe Quellenprüfung und keine neue Messung natürlicher Prosaqualität. Tokenwerte sind Schätzungen und müssen am späteren Kandidaten über den vollständigen Prompt gemessen werden.

Die gemeinsame Haltungszahl beeinflusst in .276 sowohl Narration als auch Kampfseite/Gewaltberechtigung. Diese Kopplung ist nachgewiesen; ihre kausale Bedeutung für die seltenen Buchungen ist nicht isoliert bewiesen. Der Clerk kennt beide Questabgaben (User21 R2-07); das Auswahl-/Speicherproblem wird mit dem bereits laufenden Minimalfix und später mit gemeinsamer Geschichte adressiert.

<a name="architektur"></a>

## GPT-Präzisierungen für die spätere Fachplanung

- Gemeinsame Geschichte aus tatsächlichen Ereignissen und aus der Perspektive genau dieser Figur: `fightMemory.who` umfasst auch Gegner, nicht nur Verbündete. Daher tatsächliche Teilnahme und Seite, individuelle Kenntnis, bezeugte Zahlung, tatsächliches Überleben, Bossstatus und Verletzung prüfen; keine Namensregex, keine Schlussfolgerung „all lived“ aus nur einem Überlebenden und keine Offenlegung von Informationen anderer Personen. Kenntnis des korrekten Teilnamens bleibt erhalten.
- Qualitative Notizen und mechanische Haltung strikt trennen. Auch alte `attitude`-Extraktion/Buchung auf wirklich gewalt-/bündnisrelevante Tatsachen begrenzen. Nicht aus gewöhnlicher Sympathie Verbündete, nicht aus gewöhnlichem Streit Gewalttäter machen. Bestehende mechanische Schutzregeln und tatsächliche Kampfseite beibehalten.
- `scene.since` kann bei Ortswechsel zurückgesetzt werden; deshalb weder neue dauerhafte Persönlichkeitsanker noch neue identische Initiative-Anlässe allein aus Raumwechsel ableiten. Hinweis auf konkrete Anlassidentität und echte soziale Begegnung stützen; nicht auf Wortlisten als alleinigen Beleg. Kein zweiter PULSE-Mechanismus; gemeinsame Hinweisstelle mit B, aber natürliche Initiative bereits anwesender Figuren auch ohne PULSE zulässig.
- Keine pauschale Verdrängung relevanter Pflichtinformationen durch weitere P0-Karten. Kompakte individuelle Begleiterzeilen, zielbezogene Auswahl und gemeinsame Geschichte unter kontrolliertem Budget, inklusive Messung verdrängter Abschnitte; keine zweite Datenbank oder zusätzliche Aufrufe. Gewöhnliche Kampfberichte verdichten, besondere bezeugte Kampfhandlungen weiter individuell abrufbar.
- Korrekturfunktion später nur für belegbar falsche Buchungen, niemals frei editierbare Haltung, Schuld, gültige Abrede oder unangenehme tatsächlich geschehene Geschichte. Individuelle Zustimmung und Schutz gegen wiederholtes Erzwingen einer Einladung bleiben erhalten.

## Verbindliche Auslegung der Nutzerentscheidungen

<a name="c1"></a>

### C1-B – Fehlende soziale Haltung nicht ausdrücklich anzeigen

Fehlende Haltungsnotiz ist keine festgestellte Neutralität oder Gleichgültigkeit. Leere soziale Haltung in NPC-Karten weglassen; Narrator spielt aus aktuellem Geschehen, belegter Geschichte, Ankern und Persönlichkeit. Tatsächlich bestehende mechanische Feindseligkeit, Bündnis, Awareness, bekannte Identität/Namensetikett und Wissensgrenzen weiter eindeutig liefern; nichts davon kaschieren.

Register: [ENT-87](../ideenregister/REGISTER.md#ent-87) · [NPC-13](../ideenregister/REGISTER.md#npc-13) · [NPC-15](../ideenregister/REGISTER.md#npc-15).

<a name="c2"></a>

### C2-B – Qualitative Haltungsnotizen getrennt von Kampfseite und Gewaltberechtigung

Kurze datierte qualitative Notiz aus eigenem tatsächlich gezeigtem Verhalten oder Worten der wahrnehmenden Figur, mit konkreter Ursache und Dauerrelevanz. Geschlossene Facettenliste als technische Einordnung (trust/distrust, respect/contempt, gratitude/resentment, warmth/coolness, attraction, rivalry, fear, obligation); freie Formulierung, keine Zahlen, Balken oder Zuneigungswährung. Mehrere widersprüchliche Facetten zugleich möglich; höchstens eine Notiz je Figur und Antwort, die jüngsten passenden unterschiedlichen Facetten priorisieren. Kein automatischer Vertrauensgewinn pro Kampf, Geschenk, Höflichkeit, Nähe oder Spielerbehauptung. Vorhandener Gedächtnis-/Eventpfad, Revision entfernt die Note mit Quelle. Notizen verändern nie mechanische Haltung. Auch bisherigen attitude-Extractor-/Buchungspfad auf nachweislich gewalt- oder bündnisrelevante Vorgänge begrenzen; Sympathie, Kränkung oder Groll allein begründen weder Seite noch Gewalt. Keine bloße neue Promptzeile, kein Umschalten der bestehenden Kampfseite durch Notiz; bestehende mechanisch gültige Fälle schützen. Die Architekturkopplung ist belegt, ihr Anteil an der bisherigen Extraktionshäufigkeit nicht isoliert bewiesen. H-A (häufigere Buchung der alten Zahl) und H-C (mehrdimensionale Zahlen) werden nicht übernommen.

Register: [ENT-88](../ideenregister/REGISTER.md#ent-88) · [NPC-04](../ideenregister/REGISTER.md#npc-04) · [NPC-15](../ideenregister/REGISTER.md#npc-15) · [ENT-09](../ideenregister/REGISTER.md#ent-09).

<a name="c3"></a>

### C3-A – Persönlichkeit organisch aus tatsächlichem Spiel entwickeln

D2/D3/D13 für dauerhafte Anker beibehalten; tatsächlich gezeigte Eigenschaften der Erstbegegnung als Beschreibung oder belegten persönlichen Moment bewahren, nicht als neue feste Charakterwerte. Dauerhafte Anker benötigen tragfähigen späteren Gewohnheitsbeleg; technischer Raumwechsel allein ist keine neue soziale Begegnung. Keine automatisch gewürfelte Persönlichkeit, kein vorläufiges Pflichtprofil, keine Interessen aus bloßer Wortwiederholung. Wendepunkte und spätere nachvollziehbare Veränderungen zulassen, ohne einzelne Stimmung als dauerhafte Eigenschaft festzuschreiben. Beruf/Rolle nicht durch situative Beschreibung überschreiben; tatsächlich gezeigte Berufswechsel bleiben möglich.

Register: [ENT-89](../ideenregister/REGISTER.md#ent-89) · [NPC-03](../ideenregister/REGISTER.md#npc-03) · [NPC-13](../ideenregister/REGISTER.md#npc-13) · [NPC-15](../ideenregister/REGISTER.md#npc-15).

<a name="c4"></a>

### C4-B – Gemeinsame Geschichte aus gebuchten Erlebnissen

Deterministische, kompakte, perspektivgebundene Geschichte aus bestehenden Events und Fakten; für anwesende und glaubwürdig wiedergetroffene Personen mit relevanter gemeinsamer Geschichte, auch in #npc/Personenkarte nur als Alarics tatsächlich bekanntes Miterlebtes. Eigene Begleiterzeile je anwesendem lebendem Begleiter ohne Kompaktkarte; relevante persönliche Momente, Absprachen, tatsächliche gemeinsame Unternehmungen, bezeugte Questabgaben, gegebenenfalls Folgen und Wendepunkte. Echte Kampfseiten/Teilnahme statt bloßer who-Liste aus fightMemory; Gegner nicht als Mitstreiter einordnen, Überleben/Boss/Verletzung aus belegtem mechanischem Zustand und Ereignissen statt Namensregex, Anteil/Zahlung nur nach individuellem Wissen und wahrgenommenem Vorgang, keine geheimen Fakten oder fremde Erinnerungen. Eigentliches Namenswissen und seen/witnessed-Schutz aus .277 wahren. Keine zweite Zustandsbank, kein zusätzlicher Modellaufruf. R2-07 minimal in .277 bleibt separat; später auf abgenommenem Fix aufbauen, nicht konkurrierend doppeln.

Register: [ENT-90](../ideenregister/REGISTER.md#ent-90) · [NPC-13](../ideenregister/REGISTER.md#npc-13) · [NPC-14](../ideenregister/REGISTER.md#npc-14) · [NPC-10](../ideenregister/REGISTER.md#npc-10) · [UI-I3](../ideenregister/REGISTER.md#ui-i3) · [NPC-02](../ideenregister/REGISTER.md#npc-02) · [PARTY-01](../ideenregister/REGISTER.md#party-01).

<a name="c5"></a>

### C5-B – Belegte ausgesprochene NPC-Absichten und Treffpunkte speichern

Konkrete eigene Aussage der Figur über Plan/Ort und gegebenenfalls Zeitfenster mit Quelle, bekannter Identität und nachvollziehbarem Zeitpunkt festhalten; konkrete Verabredung, gewöhnliche Gewohnheit und unverbindliche Möglichkeit unterscheiden. Gewohnheit ist kein garantierter Termin, vage Möglichkeit kein bindender Plan. Thread-Updates erhalten bisherige weiterhin gültige Orte, Zeiten und Bedingungen; tatsächlicher Widerruf, Änderung oder Erfüllung bleibt möglich. Abgelaufene Absicht nur Historie, keine neue Weltfolge aus Zeitablauf. Nur plausible Wiederkehrpräferenz gemäß U4 und eigener Ortsbindung; keine gesetzte Anwesenheit, kein Teleport, keine automatische Bewegung, keine Tagesplan-/NPC-Uhren-Simulation. Ausgesprochene Absicht nicht als Privatquest oder bindenden Auftrag an Alaric behandeln.

Register: [ENT-91](../ideenregister/REGISTER.md#ent-91) · [NPC-13](../ideenregister/REGISTER.md#npc-13) · [NPC-16](../ideenregister/REGISTER.md#npc-16) · [NPC-07](../ideenregister/REGISTER.md#npc-07) · [WELT-12](../ideenregister/REGISTER.md#welt-12) · [ENT-60](../ideenregister/REGISTER.md#ent-60) · [ENT-66](../ideenregister/REGISTER.md#ent-66).

<a name="c6"></a>

### C6-B – Ein optionaler Initiative-Anlass aus vorhandenen Weltbelegen

Maximal ein passender Hinweis je geeignetem Zug aus belegten Absprachen, konkreter Absicht, persönlichem Moment, Dankbarkeit, eingetroffenem belegtem Anlass oder Wiedersehen; gemeinsamer Hinweisplatz mit WELT-06/U12. Wirkliche soziale Begegnung und stabile Anlassidentität als Wiederholungssperre, nicht nur scene.since oder Raumwechsel. Neue relevante Entwicklung darf neuen Anlass bilden; ignorierter Hinweis ist keine Zusage oder Handlung. Keine Wortlisten als alleinige Wahrheit über Dankbarkeit/Warnung; tatsächliche Quelle, Ort, Zeit, Wahrnehmung und aktuelle Relevanz prüfen. Narrator frei, Hinweis nicht zu nutzen. Anwesende NPCs dürfen auch ohne PULSE-Fenster aus eigenen Motiven reden und handeln; kein zweites Ereignisfenster, kein neuer Würfel oder Modellaufruf, keine automatische Wiederkehr, kein Pflichtgespräch, kein Questzwang.

Register: [ENT-92](../ideenregister/REGISTER.md#ent-92) · [NPC-06](../ideenregister/REGISTER.md#npc-06) · [NPC-16](../ideenregister/REGISTER.md#npc-16) · [WELT-06](../ideenregister/REGISTER.md#welt-06) · [WELT-12](../ideenregister/REGISTER.md#welt-12) · [WELT-22](../ideenregister/REGISTER.md#welt-22) · [ENT-68](../ideenregister/REGISTER.md#ent-68).

<a name="c7"></a>

### C7-A – Automatische Salienz zuerst, NPC-Pin später bei Bedarf

Wichtigkeit für Kontextauswahl aus tatsächlicher Beziehungsgeschichte, gemeinsamen bedeutsamen Erlebnissen, offenen Absprachen, belegten Ankern/Notizen und Wiederkehr ableiten; bei Gleichstand sinnvolle persönliche Relevanz statt Alphabet. Kein neuer sozialer Punktestand, keine automatischen Freundschaften oder Anwesenheit/Begegnungsquote. Direkt angesprochene Person und mechanisch notwendiger Kontext bleiben vorrangig. #npc pin erst nach natürlichem Bedarfsbeleg erneut entscheiden; falls später freigegeben, nur Kontextpriorität, sichtbar und aufhebbar, kein Mehrspeicher oder Beziehungseffekt.

Register: [ENT-93](../ideenregister/REGISTER.md#ent-93) · [NPC-04](../ideenregister/REGISTER.md#npc-04) · [NPC-05](../ideenregister/REGISTER.md#npc-05) · [NPC-13](../ideenregister/REGISTER.md#npc-13) · [NPC-14](../ideenregister/REGISTER.md#npc-14).

<a name="c8"></a>

### C8-B – Gezielte protokollierte Korrektur belegbar falscher Erinnerungen später

Bis dahin Swipe/Edit. Später nur für tatsächlich sichtbare und nachweislich falsch gespeicherte gemeinsame Erinnerung oder Absprache einen nachvollziehbaren Einspruch/Korrekturpfad mit Herkunft und Historie planen. Echte unangenehme Erfahrungen, Schuld, gültige Abrede und gegnerische oder negative Sicht einer Figur dürfen nicht nach Belieben ausgeblendet, umgeschrieben oder mechanisch annulliert werden. Kein freies NPC-Wissen-Editieren, keine Einsicht in geheime Gedanken, keine Korrektur der Haltungsnotizen durch den Spieler. Vor Umsetzung Abgrenzung falscher Buchung vs. inhaltlicher Uneinigkeit und Auswirkungen auf bestehende Abreden festlegen; kein pauschales Ignorieren aller bestrittenen Fakten. Keine rückwirkende Änderung mechanischer Verpflichtungen durch bloßen Anzeige-/Gedächtniseinspruch.

Register: [ENT-94](../ideenregister/REGISTER.md#ent-94) · [NPC-08](../ideenregister/REGISTER.md#npc-08) · [UI-I3](../ideenregister/REGISTER.md#ui-i3).

<a name="c9"></a>

### C9-B – Zuneigung und Romantik als qualitative Facetten

Freundschaft, Wärme, Respekt, Zuneigung und Anziehung aus tatsächlich gezeigter eigener Reaktion der Figur entwickeln; freie Ablehnung, Nicht-Erwiderung, Abkühlung und Ambivalenz bleiben. Alarics Gefühle und Entscheidungen ausschließlich beim Spieler. Kein automatischer Beziehungsgewinn aus Flirt, Geschenk, Hilfe oder gemeinsamer Zeit; keine Romanzenpfade, Stufen, Währungen oder Pflichtszenen. Verborgene Notizen nur für den entsprechenden NPC-/Narratorkontext; das Spielerpanel zeigt nur tatsächlich wahrnehmbare/belegte Erlebnisse. Keine mechanische Kampfwirkung.

Register: [ENT-95](../ideenregister/REGISTER.md#ent-95) · [NPC-12](../ideenregister/REGISTER.md#npc-12) · [NPC-15](../ideenregister/REGISTER.md#npc-15) · [ENT-09](../ideenregister/REGISTER.md#ent-09).

<a name="c10"></a>

### C10-B – Routineereignisse verdichten, besondere persönliche Momente erhalten

Deterministisch gebuchte Routinen, wiederholte gewöhnliche Kämpfe, Reisezeit und Auftragsabgaben in kompakter Geschichte zusammenfassen; relevante persönliche Momente und Wendepunkte wie Rettung, außergewöhnlicher gemeinsamer Erfolg, schwerer Konflikt, gebrochene Zusage oder Geständnis einzeln erhalten. Besonders bedeutsame Kampfmomente nicht pauschal wegfiltern; zielbezogener Abruf kann technische Kampfdetails zurückholen. Verblassen heißt ausschließlich Auswahl und Darstellung, niemals Loglöschung, automatische Abschwächung von Beziehungen oder Tilgung realer Folgen. Keine neue Modellzusammenfassung. Spielrelevantes Wissen, tatsächliche Zeit und Perspektive bewahren.

Register: [ENT-96](../ideenregister/REGISTER.md#ent-96) · [NPC-12](../ideenregister/REGISTER.md#npc-12) · [NPC-13](../ideenregister/REGISTER.md#npc-13) · [NPC-14](../ideenregister/REGISTER.md#npc-14) · [NPC-15](../ideenregister/REGISTER.md#npc-15) · [NPC-10](../ideenregister/REGISTER.md#npc-10).

<a name="c11"></a>

### C11-B – Eigene freiwillige Anliegen von Begleitern

Tatsächlich etablierte, freiwillige Anliegen einer Figur (agenda; Ausbildung, Ausrüstung, Erkundung oder persönliche Sache) können erzählt, verändert, aufgegeben oder beendet werden. Hilfe durch Alaric ist optional, kein automatisch angelegter Spielerauftrag, Privatquest, Turn-in oder garantierte Belohnung. Keine ungefragte Ausgabe seines Geldes oder eigenmächtige mechanische Veränderung von Besitz und Skills. Meinungsverschiedenheit und eigenständige Motivation durch Figur; tatsächliche individuelle Einwilligung, Party-/Kampfregeln und eigene Mittel wahren. Quantitative Entwicklung mit Forschung E abstimmen.

Register: [ENT-97](../ideenregister/REGISTER.md#ent-97) · [PARTY-06](../ideenregister/REGISTER.md#party-06) · [PARTY-05](../ideenregister/REGISTER.md#party-05) · [PROG-10](../ideenregister/REGISTER.md#prog-10) · [QUEST-12](../ideenregister/REGISTER.md#quest-12) · [ENT-77](../ideenregister/REGISTER.md#ent-77).

<a name="c12"></a>

### C12-B – Gemeinsame Geschichte bei Partyeinladungen berücksichtigen

Bestehenden individuellen Einladungsaufruf um relevante gemeinsame Geschichte, belegte qualitative Notizen, Anker und eigene Anliegen der betreffenden Figur ergänzen, nicht um geheimes Wissen Dritter oder Gruppenabstimmung. Frühere gute oder schlechte Erfahrung kann Entscheidung beeinflussen, niemals automatische Zustimmung/Ablehnung oder Austritt erzwingen. Tatsächlich veränderte relevante Situation oder Beziehung darf erneute Einladung plausibel machen, ohne Schutz gegen identische Wiederholungen, Spam oder bloßes Re-Rollen einer Ablehnung zu verlieren. Keine weiteren Modellaufrufe; Einladungsbedingungen, Gegenangebot, NPC-Autonomie, XP, Besitz und Anteile unverändert.

Register: [ENT-98](../ideenregister/REGISTER.md#ent-98) · [PARTY-06](../ideenregister/REGISTER.md#party-06) · [NPC-14](../ideenregister/REGISTER.md#npc-14) · [NPC-15](../ideenregister/REGISTER.md#npc-15) · [NPC-16](../ideenregister/REGISTER.md#npc-16) · [PARTY-01](../ideenregister/REGISTER.md#party-01) · [ENT-70](../ideenregister/REGISTER.md#ent-70).

## Empfohlene Entwicklungsfolge (nicht beauftragt)

1. .277 K1–K4, einschließlich R2-07 soweit bestätigt und umgesetzt, gemeinsam abnehmen; anschließend User22. Keine C-Erweiterung in den laufenden Patch hineinziehen.
2. C Stufe 0: Kartenhygiene, gemeinsame Geschichte, Begleiterzeilen, Salienz, Rollen- und Treffpunktschutz; bestehende Eventquellen zuerst besser nutzen. Nur auf dem dann abgenommenen Produktstand planen.
3. C Stufe 1: qualitative Haltungsnotizen, Wendepunkte und klar getrennte mechanische Kampfhaltung. Erst nach fachlicher Planung und gesondertem Auftrag.
4. C Stufe 2 mit B2: ausgesprochene Absichten, Wiederbegegnungen, optionale Initiative aus tatsächlichen Anlässen; B-Gerüchte/Weltentwicklung entsprechend ihren Abhängigkeiten. Keine automatisch erzeugte Anwesenheit oder NPC-Uhr.
5. C Stufe 3: freiwillige Begleiteranliegen, relevanter Beziehungskontext im bestehenden Einladungsaufruf, Wiederaufnahme und Entwicklung; quantitative Aspekte mit Forschung E.
6. C Stufe 4 (später/bei Bedarf): gezielte protokollierte Korrektur fachlich planen; Pin und modellgestütztes Bogen-Gedächtnis nur nach erneut belegtem Bedarf und Nutzerentscheidung. Autonome Agenten, Tagesroutinen und Fraktionsuhren nicht freigegeben.

Die Stufen sind eine fachliche Empfehlung und keine festen Buildnummern oder Pflichtzahl persönlicher Tests. Überschaubare Änderungen können nach Nutzerfreigabe gemeinsam abgenommen werden. Die neuen Questfamilien aus D und Balanceentscheidungen aus E bleiben gesondert.

## Spätere Abnahme

Die Matrix aus Bericht §15 bleibt Grundlage; ergänzende negative Gegenproben: Gegner in fightMemory nicht als Verbündeter; abwesender Begleiter erhält kein Zahlungs-/Geheimwissen; tatsächlicher Boss statt Namensmuster; teilweise Überlebende statt pauschal all lived; Name nur soweit erworben; bedeutsame Rettung im Kampf bleibt individuell; keine automatische Gewalt- oder Seitenänderung aus sozialen Notizen, auch über alten attitude-Pfad; kein falscher Daueranker oder wiederholter gleicher Hinweis bei Raumwechsel; konkrete Absicht vs. vage Aussage, Änderung, Absage und Ablauf ohne Anwesenheit; Rollenwechsel und nichtdestruktive Threadupdates; erneute Einladung erst bei tatsächlicher relevanter Veränderung; echte Schuld nicht aus Erinnerung entfernen. Gesamte Promptgröße und tatsächlich ausgelieferte Pflichtfelder messen; keine bloße Summe der Zusatzzeilen als Laufzeitbeleg. Neue Kampagne, Replay/Revision/Reload im selben Build, gezielte Hostprüfungen, unabhängiger Diffreview und natürliche Bewährung. Kein Providerbudget oder neuer Implementierungsauftrag durch diesen Beschluss.

## Registerpflege

Die fünf neuen Sachideen aus Claudes Pflegevorschlag werden als NPC-13–16 und PARTY-06 übernommen; tatsächlicher Umsetzungsstatus bleibt nicht umgesetzt. Die zwölf Nutzerentscheidungen erhalten ENT-87–ENT-98 in C1–C12-Reihenfolge. Die drei nur vorgeschlagenen Entscheidungsgedächtnis-Zeilen (Vorschlag C: ENT-87 Mehrfachzahlen, ENT-88 Persönlichkeitssaatgut, ENT-89 häufigere alte Haltung) werden nicht zusätzlich als redundante Reviewer-Zeilen angelegt: Inhalte sind in ENT-88 (C2) bzw. ENT-89 (C3) ausdrücklich als nicht gewählte Ansätze erhalten. Die ursprüngliche Vorschlagsdatei bleibt unveränderter historischer Beleg; ihre ENT-IDs waren noch keine vergebenen kanonischen IDs. Nicht blind erneut anwenden. Alle bisherigen IDs, Aliase und historischen Zuordnungen bleiben unverändert. Forschung E ist veröffentlicht, aber nicht mit dieser Entscheidung übernommen.
