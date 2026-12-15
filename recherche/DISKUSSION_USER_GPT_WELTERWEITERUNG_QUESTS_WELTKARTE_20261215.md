# Avereth – User-GPT-Diskussion: nach UI-Phase 1, Quests und Weltkarte

15.12.2026 · Gemeinsame Überlegungen von Nutzer und GPT zur nächsten Entwicklungsrichtung.

**Status: bewusst unverbindlicher Diskussionsstand und vorgeschlagener Leitfaden für spätere Aufträge.** Keine fertige Fachplanung, keine Änderung des Design-Kanons, keine Implementierungs- oder Mergefreigabe. Die Nutzerwünsche geben die derzeitigen Präferenzen wieder, nicht bereits geltende neue Produktregeln. Claude und Codex sollen ausdrücklich eigene Ideen entwickeln, experimentieren und vom Leitfaden abweichen dürfen, wenn daraus ein überzeugenderes Spielerlebnis entsteht. Begründete Alternativen sind erwünscht. Bestehende verbindliche Regeln bleiben bis zu einer ausdrücklich freigegebenen Änderung gültig.

## 1. Ende der ersten großen UI-Phase und neuer Schwerpunkt

**Nutzer:** Sobald die laufende Animationsvertiefung IV einschließlich der kleinen optischen Charaktererstellung abnahmebereit ist und die notwendige Abnahme erfolgt, soll die erste große Phase der UI-Entwicklung abgeschlossen sein. Danach nicht mehr ausschließlich oder dauerhaft an der UI arbeiten.

Die Oberfläche weiter pflegen: Minifixes, optische Korrekturen, Optimierungen, kleine Spielereien und passende Komfortideen aus dem Ideenregister zusammen mit gewöhnlichen Patches. Größere UI-Aufgaben gelegentlich einschieben, wenn sie einen sinnvollen Mehrwert bieten. Die neue Animationsgrundlage ist Besitzstand, kein Anlass, sämtliche gestalterischen Fragen vor jeder Inhaltsweiterentwicklung vollständig zu lösen.

Neuer Schwerpunkt: Avereth als Spiel ausbauen, mehr abwechslungsreiche Inhalte und Spielspaß statt einer weiteren allgemeinen Engine- oder UI-Grundlagenphase. Die ersten beiden ausdrücklich gewünschten Inhaltsbereiche sind **Quests und Weltkarte: vorbereiten, ausfüllen und in einen gut spielbaren Zustand bringen.**

### Parallele Arbeit

Nutzer möchte zwei Codex-Arbeitsstränge und zusätzlich Claude nutzen, sobald dessen Kontingent wieder verfügbar ist:

- Laufende Produktpflege: Minifixes, UI-Korrekturen, kleinere Verbesserungen und sinnvolle Spielereien.
- Welterweiterung: Inhalte und Spielspaß, zunächst insbesondere Quests und die ausgearbeitete Weltkarte.
- Claude zusätzlich für kreative Forschung, Konzepte und größere Untersuchungen.

**GPT-Vorschlag:** Codex 1 übernimmt laufende Produktpflege; Codex 2 bereitet Geografie, Weltkarte und feste Siedlungsinhalte vor; Claude könnte zuerst die kreative Questforschung übernehmen und später weitere größere Konzepte oder Gegenreviews. Keine starre Rollenteilung. Die Agenten können sich je nach Kontingent, Ergebnissen und Aufgabenlage anders aufteilen. Bei paralleler Implementierung getrennte, ausdrücklich beauftragte Arbeitsstände bzw. Worktrees und abgestimmte Schnittstellen verwenden, um Konflikte zu vermeiden. Keine neuen Remote-Branches oder automatische Übernahme durch diese Diskussion.

## 2. Quests – derzeitiger Leitgedanke des Nutzers

### 2.1 Freieres Gildenbrett

Das bisherige Brett mit stark vorgegebener Zusammensetzung soll nicht mehr der Maßstab für die ganze Questentwicklung sein. Der Nutzer möchte nicht mehr alle fünf Plätze nach einem festen Questprofil vorschreiben.

Gewünschte Richtung:

- Ein Dungeonräumungsauftrag soll grundsätzlich zur Verfügung stehen, wenn ein entsprechendes Dungeonziel im aktuellen Zyklus tatsächlich räumbar ist.
- Mindestens ein Jagdauftrag oder ein anderer Auftrag, bei dem ein Kampf zur Erfüllung erforderlich ist. Der Dungeon allein soll nach dem GPT-Verständnis nicht die einzige verlässliche Kampfmöglichkeit sein.
- Die übrigen Angebote sollen wesentlich freier und kreativer gestaltet werden.
- Fünf Angebote sind weiterhin eine mögliche Richtgröße, keine neue feste Quote für jede Questfamilie. Die Anzahl, Mischung und sinnvolle Behandlung eines vorübergehend fehlenden Dungeonauftrags dürfen untersucht werden.

### 2.2 Dungeonauftrag und Reset-Zyklus

**Nutzer:** Wenn der Zyklus durch ist, soll der Dungeonauftrag vom Board heruntergenommen werden, statt einen aktuell bereits geräumten Dungeon als unmittelbar ausführbare Räumung anzubieten.

**GPT-Präzisierung als möglicher Lösungsweg:** Sobald die betreffende angebotene Ebene im aktuellen Zyklus tatsächlich geräumt wurde, verschwindet das noch nicht angenommene Räumungsangebot vom Brett. Das gilt auch bei Fremdräumung. Nach einer tatsächlichen Erneuerung der Ebene kann ein geeignetes Räumungsangebot wieder bereitstehen. Maßgeblich ist der gebuchte Etagenzustand, nicht bloß eine geschätzte Resetzeit. Keine neue Modellrunde allein zum Ausblenden des erledigten Angebots.

Angenommene Aufträge, bereits erworbener eigener Clear-Credit, Abgabe und Vergütung sollen dabei nicht verloren gehen. Die geeignete Behandlung bereits angenommener, noch nicht erfüllter Verträge über einen fremden Clear und Reset hinweg ist Gegenstand der späteren Untersuchung. Bestehende Funktionalität schützen; nicht aus dieser Idee allein neue mechanische Regeln ableiten.

### 2.3 Abenteuer statt bloßer Besichtigung

Der Nutzer empfindet den momentanen variablen Aufsuchauftrag (hinlaufen, anschauen, zurückgehen) als zu langweilig. Nicht nur mehr Titel für denselben Ablauf erfinden, sondern interessantere tatsächliche Ziele, kleine Geschichten und spielerische Entscheidungen.

**Gemeinsame Sammlung möglicher Richtungen, keine verpflichtende Liste zu implementierender Questfamilien:**

- Jagden auf bestimmte Monster, besondere oder gefährliche Einzelgegner.
- Eine besetzte Ruine zurückerobern, eine Bedrohung im Umland beseitigen.
- Aufklärung und Erkundung mit einem interessanten konkreten Ergebnis, z.B. die Ursache verschwundener Nutztiere aufdecken und beseitigen.
- Vermisste Abenteurergruppen bzw. Expeditionen finden und retten.
- Händler, Reisende oder Siedlungen schützen; Banditenangriffen begegnen.
- Lieferungen, Eskorten oder eine verdächtige Lieferung untersuchen.
- Mehrstufige Abenteuer, kausale Folgeaufträge, unterschiedliche Lösungswege.
- Seltene, besondere oder lohnendere Aufträge, regionale und reichsspezifische Geschichten.
- Einzelne vorgefertigte besondere Questgeschichten neben dynamisch generierten Aufträgen.

Nicht jede Quest benötigt einen Kampf. Aber sie sollte eine interessante Ausgangslage und ein tatsächliches Ziel bieten. Kreative Narration, offene Lösungswege und Abwechslung sind wichtiger als ein großer Katalog kleinteiliger mechanischer Ausnahmen. Insbesondere vor einer Wiederaufnahme von Bergung/Beschaffung die früheren Schwierigkeiten und die bewusst pausierte RECOVER-Familie berücksichtigen; nicht ungefragt alte problematische Profile wieder aktivieren.

### 2.4 Schwierigkeitsgrade und Varianz

**Nutzer:** Die Level der Aufträge sollen innerhalb ihres Rangs deutlich zufälliger sein, nicht mehr nach festen vorgeschriebenen Levelgruppen verteilt. Im F-Rang ausdrücklich eine größere Varianz von Level 1 bis hin zu Level 12/13 ermöglichen. Auch schwierigere Aufträge dürfen früh sichtbar sein.

Der bestehende F-/Novice-Rahmen ist Level 1–14. Dieser Rangrahmen ist für den vorgeschlagenen Entwurf die allgemeine Grenze; keine künstliche Skalierung aller Gegner oder Angebote auf Alarics aktuelles Level. Die Welt darf gefährliche Inhalte besitzen, die man erst später sinnvoll angeht.

**Letzte Nutzerergänzung:** Die bisherige Level-1-Pflicht für einen Einstiegsauftrag soll gelockert werden auf einen Auftrag **unter Level 5**, also Level 1–4. Der Nutzer hält solche Herausforderungen bei klugem Vorgehen in der Regel für bewältigbar. Im Gespräch wurde dies auf das erste Brett einer neuen Kampagne bezogen: mindestens ein entsprechender Einstiegs-Kampfauftrag; die übrigen Aufträge frei im F-Rahmen. Kein fest erzwungener Level-1-Wolf und keine zusätzlichen Pflichtgruppen 4–7, 8–11 oder 12–14.

**GPT-Beispiel, keine neuen festen Levelverteilungen:**

| Angebot | Tag 1 | Tag 2 |
|---|---:|---:|
| Dungeon | Level 7 | Im Reset, nicht ausgeschrieben |
| Jagd | Level 2 | Level 11 |
| Rettungsmission | Level 9 | Level 4 |
| Besonderer Gegner | Level 13 | Level 12 |
| Eskorte | Level 5 | Level 2 |

Die Angaben illustrieren nur mögliche Abwechslung. Die echte Schwierigkeit einer Aufgabe muss nachvollziehbar sein (tatsächliche Gegnerzahl, Stufe, Gefahr, Gebiet und Ziel). Ein niedriges Level allein macht eine große Gruppe nicht zu einem fairen Einstieg. Dungeonaufträge sollen weiterhin ihre tatsächliche Etagengefahr widerspiegeln, nicht eine unabhängige zufällige Stufe behaupten. Ob eine einfache ranggebundene Auswahl, eine gewichtete Zufallsverteilung oder eine andere bessere Lösung gewählt wird, bleibt offen.

### 2.5 Abgrenzung zum heutigen Produkt

Der verbindliche Kanon §6 und die vorhandene Produktlogik enthalten noch die bisherige Brettverteilung (drei Jagden, eine Räumung, ein variabler Vertrag bzw. entsprechende Ersatzjagden), die Startbrett-Level-1-Regel und das bisherige Verhalten gelisteter Räumungsaufträge über den Tagesablauf. In `content/rules.json` stehen die Rangspannen und die bisherigen Board-Leitlinien; `src/v4/guild.js`, `contract_terms.js`, `living.js` bilden wichtige vorhandene Grundlagen.

Die hier skizzierte Änderung der Räumungsangebote und des Einstiegs widerspricht bewusst Teilen der bisherigen Regeln. Der spätere Fachauftrag soll diese Punkte untersuchen und geeignete Änderungen zur Nutzerfreigabe vorschlagen. Noch keine verbindliche Neufassung des Kanons. Bestehende mechanische Autorität, tatsächliche Ziele, Quittungen, Schutz vor Doppelzahlung und Questfortschritt bleiben bis zu einer konkreten Entscheidung erhalten. Formale Gildenquests sind von freien Weltvorgängen zu unterscheiden.

## 3. Weltkarte – ausgearbeiteter Kontinent Avereth

**Nutzer:** Die Weltkarte soll fertig vorbereitet und ausgefüllt werden. Sie soll sich langfristig wie eine echte grafische 2D-Videospielkarte anfühlen, nicht lediglich wie ein atmosphärisches Bild oder schematischer Atlas. Große Orte und Strukturen können stärker vorgegeben werden; kleinere Orte und Erlebnisse weiterhin dynamisch entstehen.

**GPT-Vorschlag:** Die fünf vorhandenen Reiche bilden die Grundlage. Keine neue Welt neben dem bestehenden Avereth erfinden, sondern vorhandenen Kanon, Lorebook, Regionen, Siedlungen, Dungeons und Weltanker zusammenführen und sinnvoll ausbauen.

| Ebene | Mögliche vorbereitete Weltinhalte |
|---|---|
| Kontinent | Kohärente Landmasse, Meere, Gebirge, Flüsse, klare Reichsgrenzen und nachvollziehbare Nachbarschaften |
| Reiche | Hauptstädte und wichtige Städte; kulturelle, wirtschaftliche und landschaftliche Eigenarten |
| Regionen | Landschaften, wichtige Straßen und Reiseverbindungen, Gefahrengebiete und unterschiedliche Monsterpopulationen |
| Städte | Wiedererkennbare Stadtstruktur und sinnvolle Viertel, Gildenhalle, Markt, Gaststätte, Händler, Schmiede, Alchemist und weitere passende Einrichtungen |
| Wildnis | Monstergebiete, Ruinen, Dungeons, besondere Schauplätze, Fundstätten und Legenden |

Vorbereitete Orte sollen nicht nur Namen auf der Karte sein, sondern tatsächlich erreichbare, sinnvoll zugeordnete Spielinhalte bieten. Größere Städte dürfen feste Marktviertel, Händler für Monsterbeute, Schmiede oder Alchemisten haben; nicht jede Siedlung muss sämtliche Einrichtungen besitzen. Die regionalen Unterschiede der bestehenden Reiche sollen spürbar werden. Konkrete Anzahl, Geografie, Detailtiefe, Kartentechnik, Wegnetz und Siedlungsgestaltung bleiben Gegenstand der kreativen Planung.

Die vorhandene Trennung von Weltbestand und Ortskenntnis ist eine gute Grundlage: vorbereitete Weltorte müssen nicht schon bei Kampagnenstart vollständig bekannt sein. Bei kleineren Schauplätzen, NPCs und Begegnungen kann der Narrator weiterhin organisch gestalten. Nicht alle Gebäude, Wege im Inneren oder Mikro-Orte müssen im Voraus definiert werden. Einmal etablierte Orte sollen wiedererkennbar bleiben.

Eine echte Kartenansicht mit Navigation, sichtbaren bekannten Orten, aktueller Position und Questbezug soll aus einer konsistenten Weltgrundlage entstehen. Die genaue Darstellung und Bedienung dürfen neu erprobt werden; vorhandener Atlas und Bühnenregie sind dabei Ausgangspunkte, keine vorgeschriebenen Endlösungen.

## 4. Zusammenspiel und spätere Möglichkeiten

Quests und Weltkarte gehören zusammen: Ein vorbereiteter Kontinent kann regionale Abenteuer, lokale Gefahren, bekannte Dungeons, besondere Gegner, wiederkehrende Auftraggeber und gezielte Reiseanlässe liefern. Die Questgestaltung soll anschließend auf die Weltgrundlage zurückgreifen können, statt für jede Aufgabe neue losgelöste Orte zu erfinden.

Weitere von GPT genannte mögliche spätere Spielinhalte: mehr Dungeonarten, örtliche Monsterpopulationen, individuellere Händler und Dienstleistungen, neue Ausrüstungs- und Lernmöglichkeiten, kulturelle Unterschiede zwischen den Reichen, besondere Orte und Legenden. Diese sind Reserveideen, nicht zusätzliche Anforderungen an den ersten Auftrag.

## 5. Arbeitsauftrag erst aus der Forschung ableiten

Die spätere Beauftragung soll ausdrücklich kreative Freiheit lassen. Vorhandene Fachpläne und die heutigen Ideen sind Ausgangsmaterial, keine unveränderliche Spezifikation. Claude und Codex dürfen Alternativen vorschlagen, Richtungen verwerfen, vorhandene Mechaniken vereinfachen oder anders kombinieren, wenn sie überzeugendere, abwechslungsreichere und tatsächlich spielbare Ergebnisse finden.

Wichtige Maßstäbe zur Bewertung der Vorschläge: Spielspaß, interessante Entscheidungen, glaubwürdige Schwierigkeit, zusammenhängende Welt, gute Bedienbarkeit und möglichst wenig unnötige mechanische Sonderregeln oder zusätzliche Modellwartezeit. Ergebnisse, wesentliche Abweichungen und deren Gründe für den Nutzer dokumentieren. Eine Forschungs- oder Experimentierfreiheit ist keine Freigabe zur eigenmächtigen Änderung verbindlicher Spielregeln im regulären Produkt.

### Bestehende Quellen zum Einstieg

- [Arbeitsweise und Freigaben](../01_ARBEITSWEISE_GPT_CODEX.md), [Design-Kanon §§6–8](../02_DESIGN_KANON.md#6-quests-und-gilde), [Endgoal](../08_ENDGOAL.md).
- [Spielbühne IV einschließlich Plus](AVERETH_UI_EXPERIMENT_IV/README.md): aktuelle UI-Entwicklungsrunde, persönliche Freigabe gesondert.
- [Fachplan D – Abenteuer und Questarchitektur](AVERETH_FACHPLAN_D_ABENTEUER_UND_QUESTARCHITEKTUR.md).
- [Fachplan G – Spielvielfalt und Weltanker](AVERETH_FACHPLAN_G_SPIELVIELFALT_UND_WELTANKER.md).
- [Fachplan I – Weltgestaltung und Contentarchitektur](AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md).
- [Ideenregister](../ideenregister/REGISTER.md): insbesondere QUEST-01/02/04/05/06/08/09/10/15, WELT-13/23/24/25/28/29/30/33; Status und ältere Entscheidungen vor Auftragsbeginn erneut abgleichen.

**Dokumentationsgrenze:** Diese Datei bündelt die anschließende User-GPT-Diskussion nach dem UI-Auftrag, keine neue Abnahme der UI und keine Produktänderung. Bei der Dokumentation wurde der parallel veröffentlichte Main-Stand IV Plus (`8e7ef1f2`) berücksichtigt. Keine Tests oder Modellaufrufe hierfür erforderlich. Keine kanonische Statusänderung, kein neuer Auftrag, kein Merge.
