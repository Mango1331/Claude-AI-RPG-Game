# Avereth .281 – unabhängiger GPT-Diffreview Etappe 7 (Lernen und Attributverteilung)

**01.12.2026 · Ausgang `a098266051af8966888061ca72b1aac95a1c1fcb` · Etappe 7 `e2de7f9daadde89133f674e40c5ebcf5525f52d7` · punktueller Quellabgleich am ursprünglichen Etappe-9-Commit `091d9cf94bb053e8b0a508eb63deaf8589338933`.**

[Etappendiff](https://github.com/Mango1331/Claude-AI-RPG-Game/compare/a098266051af8966888061ca72b1aac95a1c1fcb...e2de7f9daadde89133f674e40c5ebcf5525f52d7) · [Implementierungsprotokoll am ursprünglichen Etappe-7-Stand](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/e2de7f9daadde89133f674e40c5ebcf5525f52d7/avereth-engine/docs/BUILD_281_ETAPPEN.md) · [Gesamtauftrag](AVERETH_281_OPUS_GESAMTAUFTRAG_KONSOLIDIERTE_IMPLEMENTIERUNG.md) · [Wirtschaftsreview](AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md) · [GPT Etappe 1](AVERETH_281_GPT_ETAPPE_01_DIFFREVIEW.md) · [GPT Etappe 2](AVERETH_281_GPT_ETAPPE_02_DIFFREVIEW.md) · [GPT Etappe 3](AVERETH_281_GPT_ETAPPE_03_DIFFREVIEW.md) · [GPT Etappe 4](AVERETH_281_GPT_ETAPPE_04_DIFFREVIEW.md) · [GPT Etappe 5](AVERETH_281_GPT_ETAPPE_05_DIFFREVIEW.md) · [GPT Etappe 6](AVERETH_281_GPT_ETAPPE_06_DIFFREVIEW.md).

## 0. Unabhängigkeit und Ergebnis

Claudes interner Gegenreview 1–9 und dessen Korrekturdiff wurden nicht gelesen. Reviewbasis: ursprünglicher Etappendiff (16 Dateien), Etappenauftrag, Implementierungsprotokoll, Wirtschaftsreview B9–12/S8, konkrete Registerentscheidungen ENT-356/357, zugehörige Produktpfade, tatsächliche Contentregeln und neue Regressionstests. Main bei Reviewbeginn `029550aedb69e68a8ae60e2265d712c966d5b44d`, Entwicklungs-HEAD `1f8f09d65542ffb37893896ee37ae769b8abd387` (Etappe 10). Keine eigene Produktimplementierung, kein neuer Beschluss, kein Registerwrite, keine Freigabe und keine zusätzlichen Provideranfragen.

**Ergebnis:** Gemeinsame Lern-/Finalisierungsarchitektur, Lernaufgabe, LP-Caps und Kampfgrenze beibehalten. Sechs Befundgruppen E7-01–06, E7-W1 Beobachtung für spätere Spielweise-/Klassenentwicklung. Fünf isolierte Funktions-/Buchungs-/Fold-Befunde, ein statischer UI-Befund; E7-02 enthält den bereits bekannten Rest zur gewöhnlichen Tätigkeit. E7-03 beschreibt eine schon vorhandene zu weite Unterrichtsautorisierung, die durch den neuen Lehrerersatz weitere Wirkung erhält. Keine neue Lernarchitektur, keine neue Balance und kein zusätzlicher regulärer Modellaufruf. Der bestehende Forge-Pfad bleibt.

**Prüfgrenze:** Ausführung gepinnter Originalfunktionen in isoliertem JavaScript mit Original-Content, synthetischen Testzuständen und kontrollierten Import-/Reducerbindungen. Kein vollständiger Node-Checkout, kein eigener Gesamttest, kein ST-/Providerlauf. Die Fold-Proben führen die tatsächlich relevanten Original-Reducerzweige und applyFolded aus, jedoch keine komplette UI-/Host-Revision mit Chatnachrichten. Erreichbarkeit/Häufigkeit konkreter Modellantworten und vollständige Revision sind getrennt zu bestätigen. Gemeldete Node-/Replayzahlen bleiben Berichte des Implementierers.

## 1. Besitzstand und Abnahme

| Beauftragter Bereich | Einordnung |
|---|---|
| B9 | developmentFeats liest tatsächliche growth.session.parts statt unerreichbarer alter minutes/day-Felder; einmal je goal-ID und Tag. W1 zum Wiederbeginn und bekannten Skills. |
| B10 / ENT-356 | #abandon schließt aktive/bereite Ziele ohne Skill/Evidenz; neuer Platz, alter LP-Stand im done-Eintrag, verbrauchte Servicekeys bleiben geschützt. Rebind und Grant auf privater Kopie atomar. Gleichwertigkeit und tatsächliche Lehrquelle noch E7-01–04. |
| B11 | Fortsetzung eines einzigen offenen Ziels; mehrere ohne eindeutiges Ziel werden vor Zeitbuchung geklärt, ohne Ziel gewöhnliche Tätigkeit. E7-02 zur ausdrücklichen abweichenden Auswahl. |
| B12 / ENT-357 | #assign verweigert laufenden/bevorstehenden Kampf, UI-/Freitexthinweise angepasst, normale Verteilung außerhalb wie bisher. Eigene Funktionsprobe bestätigt. Revisionsrest E7-05. |
| S8 | inFight/after gemeinsam genutzt; übrige Entwicklungs-/Ranghelfer unverändert. Kein pauschales Refactoring. |

Berichtet von Opus: r281_learning 6 Tests auf 502b4c76 rot, am Kandidaten 6/6; 83 betroffene Dateien 800/800; 36 Dateien mit #assign-Fixtures 525/525; Replay-Nebentests 55/55; replay.test.js 31/33 (zwei bereits seit HEAD bekannte Abweichungen). Gruppen nicht als unabhängige Gesamtsumme addieren. B19-mage#175 verändert durch career.recorded beim Primer-Studium. GPT hat die Testassertionen anhand des Etappencommits geprüft, diese Suites nicht erneut ausgeführt. Zusätzliche eigene Proben unten. Die vorhandenen Regenerate-Proben und Fold bis vor die Änderung sind gute Regressionen; sie löschen jedoch nicht gezielt eine bereits genutzte Lernquelle aus einem früheren Teil des weiterhin gefalteten Logs.

Additive Zustandsänderung growth.bound, abandoned/former. Vertragsversionen unverändert (extract-5.30, delta-1.20, cmd-1.10, board-5.5, plan-c0.3); Engine-/Narratorversionsanhebung erst Etappe 14. Gleicher Build muss korrekt gefaltet/revidiert werden, keine versionsübergreifende Save-Migration.

## 2. Unabhängige Restbefunde

### GPT-281-E7-01 – Signaturgleichheit ist nicht vollständige mechanische Gleichwertigkeit [hoch, Funktions-/Lernbuchungsprobe]

growth.js:313–326 equalManual verwendet techniqueSignature(sourceTarget) für die Ersatzquelle, 464–481 lernt danach mit dem bisherigen Ziel weiter. skill_composer.js:66 techniqueSignature sortiert tags und aspects. composeTags behält dagegen die Reihenfolge; composeSkill:100–123 nutzt t.tags[0] als primäre Disziplin für Skalierung und ggf. Kosten-/Schadensart.

Probe am gepinnten Original-itemProfile/profileOf, sourceTarget, equalManual, learningActivity, composeSkill, techniqueSignature, tatsächlichem rules/classes/gear/npc-Content, Original-growth.applyGrowthEvent für private Lernkopie. Synthetisches Ward-Ziel, 20/100 LP, 80 Minuten eigenes Training dieses Tages, PC Mage. Alte Quelle nicht gehalten; Ersatzquelle vorhanden:

| Profil | Signatur | Composer-Ergebnis |
|---|---|---|
| F ward, Arcane/Control | ["F","ward",["Arcane","Control"],[]] | Runic Ward, barrier base 5 + 1.2 × INT, 6 MP |
| F ward, Control/Arcane | gleich | Binding Ward, barrier base 5 + 1.2 × WIL, 6 MP |

equalManual = true; explizite study-Auswahl des anders geordneten Handbuchs bucht growth.bound, growth.session 60 min, growth.progress +15 auf 35 LP. Das mechanisch andere Handbuch wird als Quelle des unveränderten ursprünglichen Ziels gebucht. Dies ist ein konkreter Widerspruch zu ENT-356; gleiche Namens-/Tagmenge ist nicht zwingend gleicher Lerninhalt. Lehrerprüfung für E verwendet ebenfalls die Signatur (teacherNow:202ff.); die konkrete E-Lehrer-Variante ist hier nicht separat ausgeführt.

Empfehlung: tatsächliche Quellengleichwertigkeit einschließlich primärer Disziplin/Skalierung sichern. Nicht global techniqueSignature austauschen, ohne die bestehende Absicht der Technik-Dedup-/Evolutionsregeln zu prüfen. Reihenfolge der Aspekte nur insoweit relevant, wie sie tatsächlich mechanisch wirkt; keine zusätzliche Fähigkeit erzeugen, kein neuer Composer. Schutz mit genau gleichem Exemplar, anderer Primärdisziplin, anderem Rang/Aspekt, gleicher Anzeigename, Lehrerprofil und legitimen Skill-Dedup-Grenzen.

### GPT-281-E7-02 – Fortsetzung und ausdrücklich abweichende Lernhandlung nicht sauber getrennt [hoch, isolierte Handlerprobe; gewöhnliche Tätigkeit bereits bekannt]

v4/commands.js:1259ff. schickt jedes train/study bei mindestens einem offenen Ziel an learningActivity, auch mit konkret anderslautendem what. growth.js:375–403 fallback auf genau ein Ziel, unabhängig von what. Eine material-Auswahl wird in 464ff. nur als ungeeignet zurückgewiesen, wenn die ursprüngliche Quelle fehlt. Bei explizit gewähltem bestehenden learn-ID und weiterhin gehaltenem Original kann das gewählte andere Handbuch ignoriert werden (auch explizite weitere Zielattribute bei bereits aufgelöster learn-ID sind nicht überall neu abgeglichen; kein eigener Runtime-Beleg dafür).

Original-learningActivity/Reducer-Probe im Aufbau E7-01, ursprüngliches Ward-Handbuch wieder im Besitz, anderes Fire-Bolt-Handbuch ebenfalls vorhanden:
- {kind:study, learn:learn.1, material:obj.wrong, minutes:60} → resolved, Quelle altes Ward-Handbuch, +15 LP (20→35).
- {kind:train, what:"running laps", quote:"I run laps for an hour", minutes:60, kein learn/teacher/material} → resolved, ebenfalls Ward-Handbuch, +15 LP.
- Bei fehlendem Original und ausdrücklich ungleicher Ersatzquelle besteht der neue ablehnende Pfad und wird vom neuen Test abgedeckt.

Keine vollständige natürlich erzeugte Planner-/Host-Reproduktion. Das ist die Buchungsfolge für so gelieferte, plausibel geformte Befehle; nicht jede explizite neue Trainingsart fällt tatsächlich in diesen Pfad (Planner kann einen konkreten Skill oder Stat wählen). Der Etappenbericht kennt die Schwierigkeit, gewöhnliches Training bei offenem Ziel auszudrücken. Nicht doppelt als völlig neuer Auftrag behandeln.

Empfehlung: echte implizite Fortsetzung und eindeutig andere Handlung im bestehenden typed intent trennen; ausdrücklich gewählte Quelle/Ziel bei Widerspruch nicht ignorieren. Gezielte Klärung ohne Zeitbuchung bei unauflösbarer Auswahl; gewöhnliches Training nicht ungefragt in Lernen umdeuten. Keine neue pauschale Wortliste, kein zusätzlicher Modellaufruf. ENT-356, Spielerautonomie und tatsächliche Tätigkeit. Mit E7-01 und den Quell-/Absichtsgrenzen aus E2/E4/E5 koordinieren.

### GPT-281-E7-03 – Unterrichtsbeleg einer anderen Technik genügt für Lehrerersatz [hoch, isolierte Lernbuchungs-/Quellenprobe; geerbte Lücke]

growth.js:181–188 teachingCommitment sucht service:'training' mit by=id und ungenutztem Schlüssel, nicht den vereinbarten Unterrichtsinhalt. teacherNow prüft Anwesenheit, Ausbildung und Disziplinen (bei E zusätzlich Techniksignatur). learningActivity:446–461 nutzt den Beleg für das gewählte Ziel und bindet im growth.session den Lehrer; grantSource:337ff. akzeptiert danach goal.teachers als legitimen Ersatz des fehlenden Handbuchs. domain.js:78–85/241–246 verknüpft gebuchte Services, soweit eindeutig, mit offer/line. Deren Inhalt ist vorhanden, wird bei teachingCommitment nicht ausgewertet.

Probe am Original-learningActivity, teachingCommitment, teacherNow, grantSource und Growth-Reducer, tatsächlichem Content. NPC Mage mit training:'trained', passenden Disziplinen, anwesend, keine alternative Lehrzusage (truth-Adapter für leere Tatsachenmenge). Ein ungenutzter Beleg svc.bolt referenziert offer.1/l1 ("lesson in fire bolt"). PC hat offenes Ward-Ziel, 20 LP, Originalquelle fehlt. Train learn.1 mit NPC 60 min → resolved, growth.session kind teacher source.basis service key svc.bolt, +30 LP (20→50). Nach Entfernen des noch gehaltenen möglichen Ersatzhandbuchs liefert grantSource für dasselbe Ziel rebind Lehrer mit genau diesem Beleg, why:'booked lessons'. Kein vollständiger späterer Grant oder natürlicher Kauf-/Hostlauf in dieser Probe. Die neue Regel setzt gebuchte tatsächliche Lektionen voraus, aber der aktuelle Buchungsweg kann eine andere spezifisch vereinbarte Lektion als Einwilligung benutzen. Das erweitert den Einfluss der schon zuvor bestehenden schwachen Zuordnung.

Nicht jeden allgemein vereinbarten Unterricht nachträglich auf einen engen Skill festlegen. Tatsächlich konkret vereinbarte Ausbildung nicht ohne neue Zustimmung umwidmen; echte allgemeine oder ausdrücklich neu vereinbarte Ausbildung bleibt möglich. Lehrerqualifikation, konkrete Belegidentität, aktuelle Zustimmung und tatsächliche Zeitbuchung gemeinsam prüfen. Neue Bindung nur aus entsprechender Lektion, kein bloßer anwesender oder versprechender Lehrer. Mit E5-Handels-/Dienstleistungsidentität abstimmen. ENT-356 und NPC-Autonomie. Keine neue Unterrichtswirtschaft oder Pflichtzahl zusätzlicher Lektionen.

### GPT-281-E7-04 – Gespeicherter Lernabschluss überlebt den Wegfall der Quellenbindung [hoch, isolierte Original-Finalisierungs-/Fold-Probe]

growth.js:finalizeGrowth 653ff. prüft legitime Ersatzquelle, bindet auf Kopie, grant prüft und bucht Skill vollständig. applyGrowthEvent growth.bound:734ff. verlangt nur existentes Ziel und ersetzt dessen source; es prüft bei Replay weder Besitz noch Gleichwertigkeit. state.js:319ff. skill.learned/skill.defined übernehmen den gebuchten Skill. host.js:102–126 absoluteMismatch/applyFolded prüft weder growth.bound noch Quellenabhängigkeit. Neue Prüferregel mechanical_invariants.mjs prüft bei growth.bound gehaltene Material-ID bzw. Lehrer im goal.teachers, aber nicht die tatsächliche Technikgleichheit. Der normale Fold ruft diesen Replay-Prüfer nicht als Teil jedes Events auf.

Eigene Probe: vollständiger Original-finalizeGrowth mit Original-Composer und Original-defineSkill/learnSkill, Original-growth.applyGrowthEvent, aus state.js extrahierte relevante unveränderte Reducerzweige (growth, skill.learned, skill.defined, stat.assigned), Original-host.absoluteMismatch/applyFolded. Content rules/classes/gear/npc wie oben, synthetischer bereiter Ward-Lernzustand 100/100, gebundenes Original fehlt, gehaltene tatsächlich gleichwertige Kopie obj.copy. Finalisierung erzeugt ohne Fehler:
1. growth.bound learn.1 an obj.copy
2. skill.defined dyn.runic_ward
3. skill.learned dyn.runic_ward
4. growth.closed learn.1

Dieselben gespeicherten Events werden auf drei Varianten des Ausgangszustandes angewendet:

| Vorzustand der gespeicherten Events | Fold-Fehler | Ergebnis |
|---|---|---|
| obj.copy tatsächlich vorhanden und gleichwertig | keiner | dyn.runic_ward gelernt, Ziel geschlossen |
| obj.copy fehlt (modelliert entfallenen früheren Erwerb) | keiner | identischer Skill, Ziel geschlossen |
| obj.copy hat nun fn bolt (modelliert geändertes früheres Profil) | keiner | identischer Skill, Ziel geschlossen |

Kontrolle: normale erneute finalizeGrowth-Entscheidung auf dem Zustand ohne Kopie liefert failed "he needs Ward manual in hand..." statt eines Skills. So ist die fehlende Abhängigkeit am relevanten Fold-Pfad unabhängig gezeigt. Das ist ausdrücklich keine komplette ST-Reproduktion mit echter früher gelöschter Nachricht: Präfix-/Ereignisprobe, keine Aussage, dass jede Host-Edit-Art genau diese Ereignisse unverändert stehen lässt.

Empfehlung: mit dem existierenden F0/F4a/T6-Integritätsschutz zusammenführen. Gezielte gleiche-Build-Revisionsproben mit entfallenem Erwerb, geändertem Profil, entfallener Lehrerlektion/gebuchter Zustimmung, ggf. entferntem früheren LP-Ereignis (growth.progress trägt absolutes total; hierfür keine eigene Probe), und legitimer Revision. Nicht nachträglich einen anderen Lernweg autorisieren oder alte gespeicherte Skills pauschal neu berechnen. Vor weiterem autoritativen Zug einen nicht mehr gültigen Beleg sichtbar machen und entsprechend vorhandener Fold-Policy stoppen. Das Modell hat hier keine Reparaturautorität. ENT-356/367; kein neuer allgemeiner Eventlog-Entwurf.

### GPT-281-E7-05 – #assign-Live-Grenze wirksam; gefaltete Buchung nach geändertem Kampfzustand nicht geschützt [hoch für Revisionsprüfung, isolierte Befehls-/Fold-Probe]

Positiv: Original-runCommands/#assign, splitCommands, parseAssign, progression.assignStat, inFight, stat.assigned-Reducer und applyFolded in Probe ausgeführt. Ausgang INT 7, VIT 6, 5 freie Punkte, HP 20. #assign INT 3 VIT 2:
- ruhig: zwei Events, INT 10, VIT 8, 0 freie Punkte, HP 20.
- encounter: keine Events, INT 7/VIT 6 und 5 freie Punkte, HP 20, klare Ablehnungsnotiz.
- pending_combat mit einer Verpflichtung: dasselbe Ablehnungsergebnis.

Das erfüllt die unmittelbare B12-/ENT-357-Grenze. Planner-/Freitext-/HUD-Hinweisänderungen statisch und über berichtete Schutztests nachvollzogen, nicht selbst als DOM-Interaktion ausgeführt.

Revisionsprobe: bereits gebuchtes stat.assigned PC VIT +3 auf synthetischen Zustand mit laufendem encounter und 5 freien Punkten angewendet (entspricht einer vorher außerhalb des Kampfes gebuchten Entscheidung, deren frühere Spielsituation verändert wurde). Original-applyFolded akzeptiert sie, VIT 6→9, freie Punkte 5→2, kein Fehler. absoluteMismatch schützt nur gegen Überziehen des Punktekontos. Mechanischer Replay-Prüfer weist eine solche Mutation zurück; unmittelbare Befehlsgrenze verhindert sie bei neu ausgeführtem #assign. Vollständige Host-/ST-Revision mit diesem Vorgang bleibt Gegenprobe, nicht als beobachtete Spielregression ausgeben.

Mit E7-04 und F0/F4a/T6 prüfen; keine Änderung an Attributwerten, Fortschrittskosten, Initiative oder Ressourcenauffüllung. Wenn gespeicherte Zuweisung wegen einer tatsächlich erreichbaren Präfixrevision nicht mehr möglich ist, vorhandene Integritäts-/Stopppolicy anwenden statt Kampf-Snapshot still anzupassen. Keine neue Kampfmechanik. ENT-357/367.

### GPT-281-E7-06 – Ähnliche Lernziele im neuen Abandon-HUD nicht eindeutig dargestellt [mittel, statischer UI-Befund]

ui/model/growth.js growthModel projiziert goals als {id:g.id,label:g.target?.name || g.target?.fn || g.id}. Zwei verschiedene Ward-Ziele (z.B. Rang, Disziplinen, Aspekte) können daher beide sichtbares label ward haben; Passive-Ziele ggf. nur learn-ID. ui/view/hub.js:229ff. rendert dieselbe Bezeichnung bei Weiterlernen, Aufgeben und Bestätigungsfrage. Die interne ID wird tatsächlich über data-av-goal-abandon-yes und action_composer korrekt als #abandon <id> gesendet. Kein Fehler der Buchungs-ID nachgewiesen; irreversible Auswahl für Spieler nicht ausreichend unterscheidbar. Neuer UI-Test prüft die HTML-Existenz und Bestätigungstext eines einzelnen Ziels, kein gleichnamiger Mehrziel- oder DOM-Klicktest.

Empfehlung: technisch eindeutige ID beibehalten und visuell genügend konkrete Zielbeschreibung (Technik/Rang/Disziplin/Aspekte, Quelle, LP-Stand) für die Auswahl und Bestätigung, auch bei Passivzielen. Keine neue Bedienarchitektur. ENT-356/spielerbestimmte Aufgabe.

## 3. E7-W1 – Trainingsstil und tatsächliche Lernarbeit (Beobachtung, keine neue Balanceentscheidung)

devFeats liest positive parts für goal-ID und Tag; derselbe source wird einmal gewertet, tatsächliche neue goal-ID zählt neu. Das ist zunächst die implementierte Regel, keine doppelte Wiederverwertung derselben LP. Neu ist die Möglichkeit, am selben Tag dasselbe Ziel durch #abandon neu zu eröffnen. Original-learningActivity, abandonGoal, Growth-Reducer, developmentFeats und applyCareerEvent auf synthetischer Uhr mit je 5 echten Trainingsminuten für dasselbe Ward-Ziel:
- learn.1: +1 LP, style Arcane/Control je 1; Aufgabe.
- learn.2: +1 LP, style je 2; Aufgabe.
- learn.3: +1 LP, style je 3; Aufgabe.
Die LP des aufgegebenen Ziels werden **nicht** übernommen. Die tatsächliche Minutenbuchung im Host (einschließlich Dauerumrechnung/-begrenzung) wurde nicht geprüft, nur Funktionsprobe. Es ist legitime zusätzliche Zeit, aber der diskrete Stilzähler kann für kurzen Wiederbeginn anders wirken als für zusammenhängendes Training desselben Ziels am selben Tag. Außerdem enthält ein tatsächliches Training eines bekannten Skills growth.session {skill:...,parts}, nicht goal; dieser Stilpfad bleibt außen vor. Keine neue Style-Regel aus diesem Befund ableiten. Im Rahmen E4/E6/Fachplan G und der noch offenen Klassenwirkung prüfen, ob "je Ziel" fachlich die konkrete Zielinstanz oder dieselbe Technik an einem Tag meint und ob bekanntes Skilltraining ebenfalls zählt; tatsächliche historische Arbeit nicht löschen, kein LP-Reuse. Kein eigener Pflichtpatch oder neue Mindestdauer.

## 4. Bewusst offene Punkte und Abgrenzung

- Bereits im Etappenprotokoll offen: freie Textaufgabe statt System/GUI; keine neue Agency-Wortliste beauftragt. Mehrere gleichwertige Kopien deterministisch per ID, spätere Anwesenheit des tatsächlich unterrichtenden Lehrers nicht für jeden Abschluss nötig, #abandon auch während Kampf via Systembefehl zulässig, HUD im Kampf ausgeblendet. Keine davon eigenmächtig in neue Regel umsetzen.
- Ersatz einer ursprünglich lehrergebundenen Quelle, expliziter Wechsel bei noch vorhandenem Manual, und tatsächliche Lehrtätigkeit (E7-02/03) gezielt am Nutzerentscheid prüfen. Ausgangs-B10 betrifft primär nicht mehr gehaltenes Manual; keine pauschale neue Freigabe jeder Quellenumschreibung.
- S8-Rest, Passive-Stil, alte vollständige Suite und DOM-Klickpfad bleiben wie beauftragt offen. W1 nicht in Pflichtpatch umdeuten.
- Punktueller Byteabgleich mit ursprünglichem Etappe-9-Commit vor Claudes internem Review: growth.js, skill_composer.js, feats.js, src/commands.js, v4/commands.js und state.js vollständig identisch; absoluteMismatch/applyFolded und withGrowth in relevanten Abschnitten identisch. Keine Aussage zu späteren Korrekturen.

## 5. Restzuordnung

E7-01/02/03 zusammen als tatsächliche Technik-/Quellen-/Lernabsicht, E7-04/05 im gemeinsamen gezielten F0/F4a/T6-Revisionsschutz mit bereits vorliegenden E1/E6-W2 und weiteren Integritätsbefunden, E7-06 als kleiner eindeutiger HUD-Auswahlrest. E7-W1 beobachten, nicht automatisch umgewichten. Keine neue Balance, keine zusätzlichen regulären Modellaufrufe, keine allgemeine Save-Migration, kein zweiter Skill-Composer oder zweite Lernwahrheit. Stabilisierungsstand Etappen 0–7 ist keine Freigabe. Etappen 8 und 9 zuerst unabhängig prüfen; danach Gegenreview und tatsächlichen Endcode vergleichen, nur noch bestätigte verbleibende Ursachen konsolidieren.
