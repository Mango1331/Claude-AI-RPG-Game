# Avereth .281 – unabhängiger GPT-Diffreview Etappe 11

**Unabhängiger Gegenreview – 01.12.2026. Nach Nutzerfreigabe auf main veröffentlicht.**

Prüfstand: [Etappe 11, 5cfdca91693d55cf1301e58338379c8c7b95f436](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/5cfdca91693d55cf1301e58338379c8c7b95f436). Ausgang: Etappe 10 `1f8f09d6`. GR2-Bericht und Korrekturdiffs nicht ausgewertet. Befunde betreffen den ursprünglichen Etappencommit, nicht zwingend den späteren HEAD. Keine Produktänderung, Register-/Kanonänderung, Freigabe oder bezahlte Modellaufrufe.

Soll: Fachplan C §§4.1–4.9, 5, 6, 8, 9.2–9.4 (3.1–3.3), 10, 11, 13; Fachplan B §§2.4/4.4; Gesamtauftrag .281, Etappe 11 (Dokumentationsstand main `84748956`). Etappenprotokoll und Nutzerentscheidungen F aus `ff97b940`. Codepfade nachfolgend relativ zu `avereth-engine/` im gepinnten Etappencommit.

## 1. Beibehalten

- Regard-Notizen an vorhandenen Erinnerungen (R1), keine Beziehungspunkte oder zweite Sozialdatenbank. Keine automatische Änderung von Ansprüchen, Belohnungen, Besitz oder Lernrecht.
- Soziale Haltung von Kampfhaltung trennen; gemeinsame mechanische Schwelle STANCE=20 statt unbestätigter ±40. Separate tatsächliche Angriffsprüfung erhalten.
- Soziale Begegnungsspanne aus Events ableiten; gemeinsame Raumwechsel erzeugen keine neue Begegnung. S10 ergänzen, nicht die Raumwechselkorrektur zurücknehmen.
- NPC-Absichten im bestehenden Thread-Katalog, keine autonome Bewegung/Anwesenheit oder Weltfolge bei Ablauf. Typisierte F12-Änderung statt CHANGE-Wortliste grundsätzlich richtig.
- Ein gemeinsamer B/C-Hinweisplatz mit einer optionalen Anlasszeile je Zug; B bei offenem Fenster bevorzugt, C auch ohne PULSE; Halt unterdrückt Hinweise. Schalter gemeinsam erhalten.
- Vorhandenen Einladungsaufruf um gemeinsame Geschichte, Notizen, Anker und Anliegen erweitern, kein zusätzlicher Aufruf, freie NPC-Entscheidung. Kein automatischer Eintritt/Austritt und keine neue XP-/Lohn-/Handelsmechanik.
- Narrator-Vertrag an einer Stelle erweitert; NOT YET SHOWN und Freiwilligkeit explizit. C-3 Schritt 3.4/C-4 korrekt außerhalb Umfangs.

## 2. Unabhängige Befunde

### GPT-281-E11-01 – P1-Prüfpriorität: mechanische Haltung, beliebiger Sprecher-/Handlungsbeleg genügt

`src/v4/world.js:779–795,2024–2037` stanceRefusal verlangt NPC hier, gültigen kind, shownBy.ok; hostile zusätzlich nur how=did. `src/knowledge.js:560–594` prüft kopierte Textstelle und Sprecher/ersten genannten Akteur, nicht mechanische Bedeutung. `src/delta.js:676–701` bucht -20/+20/0; `src/v4/envelope.js:35–67` und sideOf lesen diese Werte für Gewalt-/Seitenautorität. Separate attackCommitted-Prüfung bleibt erhalten.

Isolierte Gegenproben mit Original shownBy, util/findQuote/narratedEvent und extrahiertem stanceRefusal: „Maren folded her arms“, „Maren stood beside the door“, „Maren was struck by Alaric“, „Maren watched as Dole struck Alaric“ jeweils hostile → keine Ablehnung; „I will not fight for you,“ Maren said, mit ally → keine Ablehnung. Damit kann eine falsch typisierte, wörtlich belegte Meldung die Haltungsgrenze passieren. Kein vollständiger Welt-/Kampflauf durchgeführt.

Korrektur: S11/ENT-143 bereits entschieden. Herkunft, tatsächlichen Akteur, Ziel und Art mechanischer Autorität gemeinsam schützen; beliebiges Tun oder negierte Bündniszusage nicht mechanisch buchen. Bei uneindeutiger Autorität sozial belassen. Vorhandene typisierte Belege nutzen, keine neue allgemeine Prosa-Wortliste, kein zusätzlicher Modellaufruf, keine Balanceänderung. Rot/Grün: obige Fälle, echte legitime Fälle und nächste Antwort mit Envelope/sideOf. Dieselbe Belegschwäche für regard/plan prüfen; deren Konsequenz ist Kontext, nicht unmittelbare Kampfmechanik. Bloße Drohung ist bereits dokumentiert, nicht doppelt beauftragen.

### GPT-281-E11-02 – P2: bestehende Pläne umgehen Quellen- und Identitätsgrenze

`world.js:2107–2163`: neue plan-Meldung ohne target prüft Planende, Ort und speaks. Bei vorhandenem target prüft nur changed=true die Quellenautorität. Gewöhnliches Update/resolve läuft in `threads.js:197–216,230–253`; spezifische Identitäts-/Abschlussprüfung dort nur für promise/debt. Parteien werden vereinigt, resolved kann wieder open werden. Ein reporter führt im generischen Pfad zu open; belegte Absage über Übermittler wird nicht sauber modelliert.

Isolierte Original-threadEvents-Gegenprobe: unbelegte Absage eines offenen Plans von Maren wird resolved; gleiche ID ohne Beleg wieder open; Update who=[Dole] macht ihn zum zusätzlichen Planenden. World-Zweig hat hierfür keine entsprechende Plan-Schutzprüfung. Kein vollständiger Parser→World-Test.

Korrektur: gemeinsame plan-spezifische Autoritäts-/Chronologiegrenze für Erzeugen, Aktualisieren, Absagen, Erfüllen, Ändern. Gültige Partei bzw. belegter Übermittler; kein beliebiges Anhängen weiterer Planender oder Wiederöffnen des alten erledigten Plans. Neue Absicht als neue Identität, alte Geschichte erhalten. Unbestätigtes Hörensagen neben Plan halten, belegte Absage/Änderung unterscheiden. F12 typisiert erhalten. Test falscher Sprecher/Parteien, bloße ID, unbelegte und belegte direkte/übermittelte Absage, abgeschlossener Plan, legitime neue Absicht.

### GPT-281-E11-03 – P2: konkrete Zusage ohne Zeitfenster und Gewohnheit mit altem Termin

`extract.js:420–425,450–453` normalisiert unbrauchbares window zu null. `world.js:2146–2147` erlaubt concrete ohne Fenster; `knowledge.js:884–895` liest fehlendes Fenster als jederzeit passend. `threads.js:262–273` planChanged erbt altes Fenster unabhängig vom neuen mode.

Isolierte Gegenprobe: concrete ohne window erscheint auch nach sieben Tagen in plansAt. Gültiger concrete-Abendtermin wird zu habit geändert, erbt aber altes Fenster und ist am nächsten Tag nicht mehr current.

Korrektur: concrete braucht belastbares Zeitfenster; sonst keine unbefristete konkrete Zusage (als belegte Möglichkeit mit Ortsbezug erhalten oder keinen konkreten Plan buchen). Habit ohne altes einmaliges Fenster, possibility mit/ohne Fenster. Bewusstes Löschen gegenüber fehlender Angabe unterscheiden. Historische Pläne nicht umdeuten. Parser/World/Projektion, Moduswechsel, Ablauf und Mitternacht testen. Zusätzlich P-05: `context.js:1491–1500` nutzt Uhr vor erzählter Reise, nicht später gebuchte Ankunftszeit. Bei unbekannter Reisedauer konditional formulieren; keine neue Zeitautorität.

### GPT-281-E11-04 – P2: derselbe Anlass über B und C erneut angeboten

`hint_slot.js:174–193` bietet promise/debt als B-thread (`thread:<id>@<updated.turn>`), `275–287` als C-agreement (`agreement:<id>@<status>`). hintIdentity/hintLocked trennen Präfixe. Gleiches Ereignis umgeht damit gemeinsame Sperre. regardHints `319–329` nutzt neuen Turn auch bei exakt wiederholter Dank-/Verpflichtungsnotiz.

Isoliert bestätigt: B:thread:thread.t1.1@1 für „Maren promised a ride“ gesperrt; nächster Zug ohne Fenster liefert C:agreement:thread.t1.1@open. Exakt gleiche Dankesnotiz @3 gesperrt, @4 erneut angeboten.

Korrektur: kanonische Anlassidentität und relevante Belegversion für denselben Sachverhalt über B/C; Wiederholung allein entsperrt nicht. Mit E10-01 (unveränderte Thread-Buchung), E10-02 (Auswahl ≠ Auslieferung) gemeinsam lösen, kein zweiter Index. Test B→C, C→B, unveränderte Notiz, echte neue Ursache, andere unabhängige Absprache. intent.updated.turn von E10-01 mit erfasst.

### GPT-281-E11-05 – P2: gesperrte bevorzugte Person verdrängt freie Personen

`hint_slot.js:214–244` gibt bei passendem concrete plan nur erste passende Person zurück; hintSlot `380–391` filtert erst danach gesperrte. Isoliert: Maren und Dole plausibel, Marens aktueller concrete-Plan bevorzugt sie, aber person-Key gesperrt → kein Hinweis; ohne Plan liefert gleicher Wurf freien Dole.

Korrektur: freie zulässige Kandidaten vor Präferenz bestimmen; nächste passende Person bzw. gewöhnliche Kandidaten erhalten. Stärke X-02 gesondert, keine erzwungene Wiederbegegnung, kein zusätzlicher Wurf. Prüfen, ob echte neue Verabredung im gemeinsamen Versionsmodell neue relevante Entwicklung ist.

### GPT-281-E11-06 – P2: zwei verschiedene Gesprächspartner-Erkennungen

`context.js:1461–1476` interlocutorScores berücksichtigt letzte Antwort (+50); `hint_slot.js:349–361,400–405` talkingWith berücksichtigt nur aktuelle Eingabe/IDs, ohne letzte Antwort. hereFor `265–270` bei keinem interlocutor global. Isoliert: zwei NPCs, „I nod.“, keine personenbezogenen Befehle → null, obwohl Kontext bei in letzter Antwort genanntem NPC ≥50 erhält. Kein kompletter Hostdialog ausgeführt.

Korrektur: gemeinsame, bereits belegte Gesprächspartner-Erkennung verwenden; sprechenden NPC von bloßer Erwähnung im vorhandenen Erkennungsrahmen unterscheiden. Vor Hinweisfinish letzte Antwort/zulässigen Kontext übergeben, keine persistente Gesprächsdatenbank. Hostfall: A spricht, PC nickt, B hat alte Absprache → nur A oder kein C-Hinweis; bewusst B ansprechen, ohne Gespräch freie Auswahl. Mit E10-W2 abgleichen.

### GPT-281-E11-07 – P2: Gegenfacette automatisch überwunden, Einladung wieder entscheidbar

`knowledge.js:809–831,851–861` regardOf behandelt jede neuere Gegenfacette als Überwindung; regardTurn setzt Meinungswechsel-ID; `party.js:31–38` übernimmt sie in invitationSituation. ENT-145/GPT-C-04 und ENT-146/S9 verlangen tatsächlich überwundene Haltung bzw. relevante Änderung.

Isoliert: distrust „doubts his honesty about payment“ gefolgt von trust „trusts his knowledge of healing herbs“ → Zweifel an Ehrlichkeit werden Historie, regardTurn=m.2, Einladungsschlüssel ändert sich. Die beiden Facetten betreffen verschiedene Zusammenhänge und können gleichzeitig zutreffen.

Korrektur: Ambivalenz von belegter Überwindung unterscheiden; Gegenfacette in anderem Zusammenhang ist nicht automatisch Versöhnung oder relevante Einladungssituation. Bestehende Erinnerungen behalten, relevante Änderung aus belegtem Moment/Anlass, keine Punktwerte/Keywords. S9 bereits entschieden; bekannte Orts-/Levelschlüssel gemeinsam korrigieren. Test fachliches Vertrauen neben Geldmisstrauen, tatsächliche Wiedergutmachung, wiederholte Notiz, irrelevanter Kampf, relevante Konditionen.

### GPT-281-E11-08 – P3: Sozialindex wächst auch mit Kreaturen

`state.js:61–94,237–249` socialMet für jedes nicht-pc scene.entered im V4-Pfad, nicht nur NPC. socialParted und socialRest bearbeiten auch Kreaturen; keine Bereinigung terminaler/abgelaufener Kreaturen. Leser brauchen NPC-Spannen, nicht Monsterindividuen. Isolierte Gegenprobe: creature.x erhält since/from/apart, beim Rast-Event weiter bearbeitet. Kein Performance-Benchmark.

Korrektur: Sozialindex auf relevante NPC-Personen beschränken; allgemeine scene.since, Kreaturen-/Dungeonidentität und Historie nicht ändern. Terminale Einträge erst nach Leserprüfung bereinigen. Fold-Test mit vielen Kreatur-Eintritten/Resets plus NPC-Wiederkehr.

## 3. Bekannte Entscheidungen und Beobachtungen, nicht doppelt beauftragen

- S9: relevante Einladungsänderung statt bloßer Ort/Level oder pauschaler aktiver Questliste; S10: bedeutsame spätere gemeinsame Erfahrung ohne erzwungene Rast/Trennung, aktuelle Spanne stützt sich auf Zeit/Rast; S11: Gewaltbereitschaft/Bündnisautorität belegt, nicht bloße soziale Feindschaft. Bereits entschieden; keine neuen Designfragen daraus machen.
- E10-03: C-handle verwendet ebenfalls knownAs (`hint_slot.js:273`), Namens-/Wissensgrenze gemeinsam korrigieren, nicht doppelt zählen.
- E11-W1: X-02 Präferenzstärke, warned ohne typisierte Quelle, kurze Namen/uneindeutige Dialogtags, Kampfhaltung von Partymitgliedern, Salienz ≥2 Spannen, erlaubte Spieleranzeige ausgesprochener Anliegen, legacy agenda-Dopplung bereits im Etappenprotokoll offen. Nicht eigenmächtig ausbauen.
- E11-W2: laut Etappenbericht +166 Extractor-Tokens statt Fachplan-Grenze +80; +111 Narrator-Vertrags-Tokens. T-01 nicht natürlich gemessen. Keine neue Budget-/Vertragsentscheidung. Bestehende Host-/Mock-/natürliche Vergleiche für Gesamtprompts Gespräch/Kampf/Ankunft/Einladung, Verdrängung, tatsächliche Auslieferung, Kosten und Qualität nutzen; bezahlte Calls nur bei Freigabe.
- E11-W3: Präsenz, Zustand (insbesondere Gewahrsam/Party-Warten) und plausiblen aktuelleren Aufenthaltsbeleg bei planbasierten Kandidaten mit E10-03/E11-02 prüfen; Absicht gibt keine neuen Anwesenheitsrechte.

## 4. Prüfmethode und Grenzen

Fachpläne/Gesamtauftrag, Etappenprotokoll und F, gepinnter Commit und Diffs, World/Delta/Policy/Envelope, knowledge/threads/state, Kontext, Extractor/Katalog, hint_slot, party/party_actions, Tests r281_c1/c2/c3 und mechanische Invarianten gelesen. Gepinnte Originalfunktionen isoliert mit synthetischen Zuständen ausgeführt; Modulabhängigkeiten soweit nötig gestubbt. shownBy mit Original util/findQuote/narratedEvent, stanceRefusal aus World extrahiert. Keine vollständige lokale npm-Suite, kein echter Host-/natürlicher Lauf; keine neue Testanzahl als grün behauptet. Etappenprotokoll dokumentiert eigene 8+9+5 Tests und weitere grüne Suiten, nicht von GPT erneut ausgeführt.

**Fazit:** Architektur GO zur Beibehaltung; acht neue Befundgruppen (eine P1-Prüfpriorität, sechs P2, eine P3). Mechanische Haltung und Plan-Lebenszyklus zuerst integrierend prüfen; B/C-Sperre mit E10 konsolidieren. Prioritäten sind Arbeitsbewertungen. Vor einem Auftrag alle Befunde mit GR2 und tatsächlichem Abschluss-HEAD abgleichen, bereits erledigte nicht wieder beauftragen. Die lokale Entwurfsfassung wurde nach Claudes main-Push und ausdrücklicher Nutzerfreigabe unverändert in den fachlichen Befunden auf main übernommen.
