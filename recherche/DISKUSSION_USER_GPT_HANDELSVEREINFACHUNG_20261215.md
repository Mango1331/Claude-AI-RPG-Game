# Avereth – Nutzer-GPT-Feedback: Handel wie Gildenroutine

**15.12.2026 · vorbereiteter Folgeauftrag an Codex · noch keine Produktimplementierung.**

## 1. Nutzerentscheidung und Reihenfolge

Der Nutzer nimmt die gemeinsame Feedbackrichtung zur Handelsvereinfachung für die weitere Planung an. Erst das Charakter- und Fähigkeitenbuch fertigstellen und persönlich abnehmen. Danach wird die Handelsvereinfachung als gesonderter Codex-Auftrag bearbeitet, während auf Claude für die Questforschung gewartet wird. Die Questforschung soll dadurch nicht vorgezogen oder ersetzt werden. Die Annahme dieses Feedbacks ist keine sofortige Implementierungs-, Installations- oder Übernahmefreigabe. Der konkrete Codex-Auftrag und sein Ausgangsstand werden nach der Abnahme festgelegt.

Register: [HANDEL-19](../ideenregister/REGISTER.md#handel-19), [ENT-481](../ideenregister/REGISTER.md#ent-481).

## 2. Ausgangspunkt und Spielgefühl

Die neue Bühne hat bereits direkte Gildenroutine etabliert (ENT-471). Der GPT-Abgleich der archivierten OpenRouter-Naturtests vom 11.12. und des UI-Produktstands `52a197ec` führt zu derselben Idee für gewöhnlichen Handel:

- Viele gewöhnliche Käufe und Verkäufe sind Routine: Ware auswählen, Anzahl bestimmen, Preis erkennen, bestätigen und eine Quittung erhalten. Dafür braucht es nicht jedes Mal ein ausformuliertes Gespräch oder eine Modellentscheidung.
- Die interessanten Händlermomente bleiben erzählerisch: besondere Fundstücke, persönliche Beziehungen, Beratung, Gerüchte, überraschende Angebote, Konflikte, Verhandlungen.
- Die Engine besitzt bereits Preis-, Besitz-, Mengen- und Guthabenschutz sowie die eigentlichen Kauf-/Verkaufsbuchungen (u. a. `bookPurchase` und `bookSale`). Preise und konkrete Sortimente sind aber nicht für alle Waren bereits als verbindlicher lokaler Katalog vorhanden. Eine lokale Oberfläche allein löst diese Lücke nicht.

Das ist eine qualitative Auswertung der damaligen Befunde, keine neue Messreihe und keine Behauptung, dass alle bisherigen Handelszüge ersetzbar wären. Ausgangspunkt ist die bestehende Spiellogik, nicht ein neues Wirtschaftsspiel.

## 3. Angenommene Designrichtung

| Situation | Zielbild |
|---|---|
| Händler betreten, kennenlernen, verlassen; Freitext | Reguläre Narration mit Geschichte, Gegenüber und Atmosphäre |
| Gewöhnliches vorhandenes Sortiment ansehen | Direkte Anzeige bekannter, am Ort und beim Händler plausibel verfügbarer Waren samt Preis |
| Standardware kaufen, eigener gewöhnlicher Besitz verkaufen | Auswahl, Menge, Gesamtpreis, Guthaben und ausdrückliche Bestätigung; lokal über die Engine buchen, kurze sichtbare Quittung |
| Feilschen, besondere Angebote, Aufträge oder individuelle Gegenstände | Narrator für Gespräch und Besonderheit, Engine für die verbindliche mechanische Buchung |
| Eigeninitiative, besondere Ereignisse, Unterbrechungen | PULSE und reguläre Erzählung bleiben aktiv |

Die explizit gewählte Routine soll ohne unnötige Planner-/Narrator-/Extractor-Runde auskommen, sofern die Engine alle Voraussetzungen schon kennt. Kein zusätzliches Modell zur Entscheidung über den Antwortweg. Ein normaler Einkauf ist keine narrative Pflichtschleife. Umgekehrt darf eine kreative Händlerbegegnung nicht auf eine reine Menüinteraktion reduziert werden. Freitext bleibt vollwertig.

### Beispiel (nur Gestaltungsvorschlag)

Händleransicht mit Kauf-/Verkaufswahl, Warenliste, Stückpreis, verfügbarer Menge, eigenem Gold, Mengenwahl, Gesamtsumme und einer klaren Bestätigung. Erfolgreicher Kauf/Verkauf zeigt die tatsächliche Veränderung von Besitz und Gold als kurze Bühnenquittung. Gespräch/Feilschen bleibt direkt erreichbar. Kein festes visuelles Layout oder eigener zweiter Inventarspeicher ist beschlossen.

## 4. Preis- und Sortimentsfragen – gezielt prüfen, nicht vorschnell festschreiben

Normale Waren sollen möglichst nachvollziehbare Preisgrundlagen und bekannte Sortimente haben. Bestehende Engineprofile und Werte wiederverwenden. Orte und Händlertypen dürfen glaubwürdig differieren; besondere Ware und tatsächlich erzählte Gegenangebote bleiben möglich. ENT-417 (Gold und gemeinsame Handelsoberfläche), ENT-429 (änderbare Angebote, angenommener Preis geschützt), ENT-430 (eindeutige Geschäfte direkt) und ENT-439 (Listenpreis ist Orientierung bei erzähltem Handel) gelten bis zu einer ausdrücklichen abweichenden Entscheidung weiter. Ein sofort ausführbarer lokaler Standardpreis ist daher nicht automatisch ein verbindlicher Einheitspreis für jedes narrative Geschäft.

Codex soll insbesondere prüfen, welche Standardwaren bereits einen belastbaren Preis haben, wann eine konkrete Gegenpartei das Angebot freigibt, wie An-/Verkaufspreis und Verfügbarkeit einfach abgebildet werden und wie bestehende Angebote, Teilmengen und Gegenangebote mit demselben Buchungsweg zusammenpassen. Fehlende Grundlagen zuerst sichtbar machen; keine still erfundenen Preislisten oder Änderungen an der Progressionsbalance.

Kein flächendeckender Wirtschaftssimulator, kein kompliziertes regionales Markt- und Lagerwirtschaftssystem, keine dynamischen Lieferketten oder automatischer Ausbau sämtlicher Händler. Diese Richtung ist enger als das alte alternative Engine-Shop-Gesamtprojekt HANDEL-01.

## 5. Später mögliche Erweiterungen (GPT-Prüfideen, nicht entschieden)

Übernachtung, Verpflegung, Standardheilung, Munition und Standard-Skill-Stones bzw. gewöhnliche Lernleistungen könnten nach demselben Muster direkte Routine sein, sofern sie eindeutige bekannte Preise, Voraussetzungen und Folgen besitzen. Die konkreten Dienste, Preiswerte, Verfügbarkeit, ggf. Zeitverbrauch und Lernmechanik sind nicht mit diesem Feedback freigegeben. Erst gegen die abgenommene Charakter-/Fähigkeitenwerkstatt und die bestehende Dienstleistungs-/Gildenlogik prüfen. Keine Vermischung mit besonderen Heiler-, Handwerker- oder Lehrerbegegnungen.

## 6. Leitplanken für den späteren Codex-Auftrag

- Den dann tatsächlich abgenommenen Produktcommit und die betroffenen Handels-, Bühnen-, Ereignis- sowie Save-/Revisionspfade ermitteln. Die Produktreferenz `52a197ec` ist historischer Diskussionsstand, keine Vorgabe für den späteren Checkout.
- Zuerst eine kleine technische Ist-Analyse und einen konkreten Umsetzungszuschnitt vorlegen: welche Routine lokal möglich ist, welche Preis-/Sortimentsdaten fehlen, welche Entscheidungen offen sind. Die vorhandene Engine-Buchungsgrenze und das Eventlog benutzen; keine alternative Geld-/Inventarverwaltung im UI.
- Eindeutige Auswahl, reale Gegenpartei/Anwesenheit, reale Ware bzw. bestätigtes Angebot, Menge und Bestand, akzeptierter Preis, Guthaben und Zustimmung erhalten (ENT-354/360/361). Keine doppelte Buchung; keine Buchung durch bloßes Ansehen. Bei echter Unklarheit bisherigen narrativen bzw. Bestätigungspfad verwenden.
- PULSE, besondere Begegnungen, laufende Ereignisse sowie Freitext nicht still umgehen. Direktbuchung darf keinen unabhängigen zweiten Fortschritt erzeugen; Save/Reload, Edit, Swipe und Regenerate müssen innerhalb des Builds konsistent bleiben (ENT-470).
- Kleine repräsentative Gegenproben zu Routinekauf/-verkauf, fehlendem Guthaben/Bestand, Mengen, Preisänderung/Gegenangebot, PULSE/Unterbrechung, Freitext, Revision sowie Quittung. Abnahmestrategie aus [01](../01_ARBEITSWEISE_GPT_CODEX.md#abnahmestrategie); keine kostenpflichtigen Modellläufe ohne gesonderte Freigabe.
- Mit der Questarbeit nur parallelisieren, soweit keine konkurrierenden Produktwrites auf demselben Branch entstehen. Questregeln, Weltkarten und Charakterbuch nicht nebenbei ändern.

## 7. Quellen und Abgrenzung

- [OpenRouter-Nutzer-Naturtest vom 11.12., Kampagnen und Digests](../testrun_10b/openrouter-20261211-nutzertest/) sowie [GPT-Userfeedback](AVERETH_ARCHITEKTUR_NATURTEST_GPT_USERFEEDBACK.md).
- [Spielbühne II – direkte Gildenroutine](AVERETH_UI_EXPERIMENT_II/README.md), [Runde IV – Reise und Handel](AVERETH_UI_EXPERIMENT_IV/REISE_UND_HANDEL.md).
- [UI-Produktreferenz des Gesprächs](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/52a197ec/avereth-engine).
- [Designkanon](../02_DESIGN_KANON.md), [Register](../ideenregister/REGISTER.md), [Charakterwerkstatt](AVERETH_WERKSTATT_CHARAKTER/BESTAND.md).

Heute ist ausschließlich die Feedbackrichtung und Reihenfolge dokumentiert. Die Detailentscheidungen und der spätere Produktauftrag werden gesondert behandelt.
