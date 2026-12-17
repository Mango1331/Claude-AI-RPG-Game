# Avereth · Lebendige Welt

**Produktstand .295 auf A0** · [Umsetzung und technische Abnahme](06_UMSETZUNG.md) · [ST-Paket](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cedc7aef047655cba55b608a4596893874ba9ac7/recherche/AVERETH_LEBENDIGE_WELT/Avereth-295-ST.zip) · [Installation](INSTALLATION.md) · [Jagdgründe](07_JAGDGRUENDE.md) · [Dungeons](08_DUNGEONS.md)

E1 B, E2 A und E3 B sind als ENT-491 bis ENT-493 beschlossen. Der [Fachplan](05_FACHPLAN.md) verbindet das [Gegenreview](#gpt-gegenreview-und-nutzerentscheidungen--15122026) mit der Umsetzung. Die folgenden Empfehlungen, Messungen und offenen Fragen dokumentieren den Forschungsstand vor der Übernahme.

**Forschung und Entscheidungsvorlage zur integrierten .293.** Kein Produktpatch, keine neue Freigabe und keine Änderung am Kanon. Ausgangspunkt sind der geprüfte [main-Stand 58e30bf5](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/58e30bf5e0619385c4125c599e4670f8e2381bfe) und der produktive Branch `experiment/211-openrouter-helper-single-runner` auf [c6940e92](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/c6940e92d779ca91fb9ed93b2af1813688634d8e). Das Heldenatelier, die aktuelle Replay-Basis, der Atlas und der Handel sind enthalten. Alle neuen Proben liefen lokal ohne Modellaufrufe.

## Empfehlung in einer Minute

Der größte Gewinn liegt darin, dass **derselbe Ort bei der Rückkehr noch erkennbar ist und andere Entscheidungen ermöglicht**. Ein Schild der Osttorschmiede sollte zum bekannten Betrieb passen. Eine Spur in den kalten Höhen sollte zu einer anderen Jagd führen als eine Spur vor Ashbridge. Ein Träger und ein Schamane können die Reihenfolge der Angriffe wichtiger machen als fünf gleiche Ziele.

1. Zuerst eine bestätigte Abweichung beheben lassen. Die im Atelier aktuelle Mitgliedschaft `Proven` steht im selben Spielstand als `Novice` in der Erzählerzeile. Ausrüstungswechsel, verteilte Punkte, Klasse und Skillentwicklung sind dagegen weitgehend belegt. Keine zweite Gedächtnisquelle aus der persönlichen Chronik machen.
2. Feste Ortsidentitäten und wenige passende Merkmale an die vorhandenen Orts- und Wissensprüfungen binden. Die 392 Teilgebiete sind geografisch anschlussfähig. Gefahr, Tierlisten und mögliche Monsterfamilien der Autorenfassung sind keine aktiven Populationen. Ein Schmiedesymbol ist noch kein Verkäufer.
3. Zuerst bei gleichbleibendem Ereignisfenster Begegnungsinhalte unterscheiden. Eine neue Population kann schon durch ihre bloße Existenz das Gefahrgewicht verändern. Diesen Effekt separat testen.
4. Gemischte Zweier- und Dreierplätze zuerst versuchen. Die vierte gleichartige Kreatur ließ zwei Solo-Konfigurationen im Versuch vollständig scheitern. Die Bühnenlogik konnte acht Ziele adressieren, die Regie plante bei 1× dafür im Beispiel 58,4 Sekunden bis zum Ende der ersten Folge. Keine feste Gegnergrenze daraus ableiten.

## Bericht und Messdaten

- [1 · Kampf, Spielbühne und Dungeons](01_KAMPF_UND_DUNGEONS.md) mit 9.840 Kämpfen, 14 Bühnenfällen und zwölf Tagen Dungeonzeit auf einer Kopie.
- [2 · Atlas, Handel, Heldenatelier und Gedächtnis](02_SPIELWELT_UND_HELD.md) mit Archivbefunden und dem Fall Ossen.
- [3 · Lorebook, Charakterkarte, Preset und Modellverträge](03_ERZAEHLKONTEXT.md) mit echten Blockauszügen und einer Kostenrechnung.
- [4 · Populationen, PULSE und acht konkrete Jagdgründe](04_POPULATIONEN.md) mit 240.000 Aufrufen der vorhandenen Gruppengrößenfunktion.
- [Interaktiver Prüfstand „Acht Jagdgründe“](Jagdgruende.html). Auf GitHub die HTML-Datei herunterladen und lokal öffnen. Die Beispiele enthalten keine spielbaren Aufträge oder Kampagnendaten.
- [Lokale Programme und Rohdaten](labor). Die Programme importieren die vorhandene Produktversion oder lesen die Forschungsdaten. Sie schreiben keine Kampagne.

## Was zuerst beauftragt werden könnte

Jedes Paket ist ein Vorschlag. Keines setzt einen neuen Spielzug, eine Atlaspflicht oder einen weiteren Modellaufruf voraus.

| Reihenfolge | Kleiner, eigenständig abnehmbarer Umfang | Erfolgskriterium |
|---|---|---|
| 1 · Tatsachen im Erzählzug | Gildenrang auf denselben aktuellen Beleg stützen. Historische Verpflichtung gegenüber einem gefallenen Begleiter kennzeichnen. Doppelte Klassenaussagen an u85 vergleichen. | Vor und nach Beförderung, Tod, Reload und Revision stimmen Gegenwart und Vergangenheit. Keine erlernte Fähigkeit aus einem Angebot. |
| 2 · Ashbridge und Umland | Feste Ortsbindung für Stadt, Osttorbetrieb, Landschaft und Mossback, organischen Steinbruchweg daneben erhalten. Karten- und Lore-Begriffe in #1, #2, #29, #47–49 und V4 gemeinsam eingrenzen. | U33 zeigt weiter den alten Händler. Spiel ohne diesen Händler kann Flint & Bell entdecken. Kein vorzeitiger Shop, keine falsche Ankunft, kein verborgener Marker. |
| 3 · Alltag und Population | Plover Reach, Timber Mile, The Cold Ribs und Long Exhale in der bevorzugten Variante A. Zunächst Profile nur lesend gegen denselben Zustand auflösen. Dann nur ausdrücklich geprüfte Arten binden. | Keine still neue Gefahr durch Massenanlage. Funde behalten Alter, Gruppe und Rückkehr. Gleiche Gebiete bei PC L1 und L20 liefern denselben fachlichen Bestand. Kein zweiter Hinweis oder Wurf. |
| 4 · Gemischter Platz | Eine neue, vorher freigegebene Minionbelegung mit zwei nahen Gegnern und einer Magierrolle. Kontaktgruppe, einzelner starker Gegner und eine größere seltene Gruppe als Kontrollen. | Jeder Gegner einmal anwählbar, Zahl und Wirkung je Band korrekt, keine Zusatzaktion aus Prosa. Überlebende, Fremdräumung, Erneuerung, Credit und einmalige Belohnung in derselben Instanz konsistent. |
| 5 · Erst nach den Piloten | Natürliche Spielverläufe und Kosten vergleichen. Anschließend geeignete Betriebe, Körper und Dungeonorte redaktionell ergänzen. | Weniger widersprüchliche Ortsnamen, mehr unterschiedliche sinnvolle Entscheidungen. Keine Zunahme von Fehlzielen, erzwungenen Halten, Wiederholungen oder Beute ohne Gegenleistung. |

**Wirtschaftliche Gegenprobe für Paket 4.** In der Bühnenprobe liegen bei Erfolg je weiterer normaler L3-Kreatur potenziell 200 Kampf-XP. Als separate Rechenannahme bringe jeder zweite zusätzliche Körper genau ein angenommenes Material mit Basis 12 Gold. Direkter Ankauf zu 75 % ergibt 9 Gold je Stück, also im Mittel 9 Gold mehr bei zwei zusätzlichen Körpern. Bei 20 vollständig gewonnenen vergleichbaren Begegnungen wären es 180 Gold vor Folgekosten. Das ist eine Sensitivitätsrechnung mit erfundener Ausbeute, keine gemessene Droprate. In echten Verläufen Händler, Eignung, Preisbasis, Beute, Heilmittel und Gruppenteilung aus den Buchungen nehmen. Das spricht dafür, zunächst vorhandene Körper anders zusammenzustellen.

**Was der erste Pilot bewusst auslässt.** Weltweite Wanderungssimulation, fortlaufende Bestandszähler je Tierart, neue Handelslager, vollständige Stadtpopulation, Dungeonlabyrinthe, Zusatzwellen, neue Klassen- oder XP-Regeln. Die laufende Gildenquest-Forschung bleibt eigenständig. Ihre Kontaktfläche sind belegte Orts-, Populations-, Instanz- und Ergebnisreferenzen. Kein Vorschlag zu Brett, Vergabe oder Queststruktur.

## Drei inzwischen entschiedene Gestaltungsfragen

1. **Wie soll Gefahr für Spieler lesbar werden?** Empfehlung für sichtbare Spuren, glaubwürdige Aussagen und bekannte Gruppen- oder Stufenhinweise. Die vier Autorenwerte bleiben intern. Eine alternative grobe öffentliche Gefahrenbeschreibung würde die Reiseplanung erleichtern, bräuchte aber eine Wissensquelle und Schutz vor unverdientem Wissen über seltene Wesen.
2. **Soll ein gefährliches Gebiet auch häufiger unterbrechen?** Zunächst A wählen und nur die Besetzung ändern. Wenn ein natürlicher Spieltest trotz deutlicher Einzelfälle zu wenig Unterschied zeigt, B separat gegen die unveränderte PULSE-Regel prüfen. Die Alternative verändert ausdrücklich die bisherige Gewichtung und braucht eine Entscheidung.
3. **Welche Kämpfe dürfen außergewöhnlich lang sein?** Empfehlung für größere Gruppen als erkennbare besondere Situation mit vorheriger Gelegenheit zur Vorbereitung, soweit die Szene das erlaubt. Wer große Gefechte häufiger auch auf normalen Wegen möchte, sollte zuerst die gezeigten Unterschiede zwischen Soloklassen, Begleitern und der Darstellungsdauer bewerten. Keine feste Obergrenze und kein Zwang zur Gruppe.

Die aktuell widersprüchliche Rangzeile, die Trennung von Atlas und Reisen sowie die Rolle der Chronik sind keine neuen Grundsatzentscheidungen. Die ersten beiden sind durch vorhandene Autoritäten auflösbar, die Chronik bleibt Anzeige.

## Quellen und Gewichtung

- [Arbeitsweise](../../01_ARBEITSWEISE_GPT_CODEX.md), [Kanon](../../02_DESIGN_KANON.md), [Projektstand](../../03_AKTUELLER_PROJEKTSTAND.md) und [Register](../../ideenregister/REGISTER.md) für geltende Regeln und bestätigte Entscheidungen. [Architektur `13](../AVERETH_ARCHITEKTUR_VEREINFACHUNG_UND_NARRATIONSUEBERNAHME.md) für geschützte Mechanik, dauerhaftes Gedächtnis, veränderliche Welt und freie Szene.
- [Spielbühne IV Plus](../AVERETH_UI_EXPERIMENT_IV/ABSCHLUSS.md), [Handel](../AVERETH_HANDEL_291/UEBERNAHME.md), [Atlas](../AVERETH_ATLAS/UEBERNAHME.md), [Heldenatelier](../AVERETH_WERKSTATT_CHARAKTER/UEBERNAHME.md). Bei Unterschieden gilt für Aussagen über den Iststand der tatsächlich geprüfte Produktcode.
- [Kontinent](../AVERETH_WELTERWEITERUNG_PHASE_1/README.md), [Länder](../AVERETH_WELTERWEITERUNG_PHASE_2/README.md), [Ashbridge](../AVERETH_WELTERWEITERUNG_PHASE_3/README.md), [Erweiterung](../AVERETH_WELTERWEITERUNG_PHASE_3B/README.md), [3C](../AVERETH_WELTERWEITERUNG_PHASE_3C/README.md) und [überarbeiteter Kartentisch](../AVERETH_ATLAS/README.md) als Autorenquellen. [Diskussion](../DISKUSSION_USER_GPT_WELTERWEITERUNG_QUESTS_WELTKARTE_20261215.md) als Anliegen, ohne fremde laufende Forschung zu verwenden.
- [B](../AVERETH_FACHPLAN_B_WELT_UND_PULSE.md) für das gemeinsame Fenster, [E](../AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT.md) für Dichte und Expeditionskosten, [F](../AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md) für Abruf und Leistungsgrenzen, [G](../AVERETH_FACHPLAN_G_SPIELVIELFALT_UND_WELTANKER.md) und [I](../AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md) für wiederverwendbare Weltanker. Die [älteren Dungeonprofile](../AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR/07_DUNGEONS_I-P7.md) für Howling Cleft und Scarp Hold sind Kandidaten für spätere Übernahme. Ihre Einträge im Atlas allein aktivieren diese Entwürfe nicht.

**Grenzen.** Neue Versuche messen Engine-Ergebnisse, Kontexttext und Darstellungsdaten. Kein Test tatsächlicher Modellbefolgung, kein neuer ST-Spieldurchlauf und keine Spielerbewertung des Spaßes. Die beobachteten Unterschiede liefern überprüfbare Gründe für den nächsten Test.


## GPT-Gegenreview und Nutzerentscheidungen · 15.12.2026

Review des Forschungsstands `b4c53226` auf Basis der fünf Berichte. Technische Forschungsrichtung positiv bewertet; Simulationen und Browserprüfstand nicht unabhängig wiederholt. Die nachfolgenden drei Designentscheidungen wurden vom Nutzer ausdrücklich übernommen. Die übrigen GPT-Empfehlungen sind vor Umsetzung fachlich gegenzuprüfen.

| Entscheidung | Beschluss |
|---|---|
| E1 – Gefahr sichtbar | B: Bekannte grobe Gefahrenstufe zusätzlich im Atlas anzeigen, aus belegtem Wissen; keine omnisciente Autorenansicht, keine Offenlegung unbekannter seltener Arten. Spuren und Aussagen bleiben wichtig. |
| E2 – Häufigkeit | A: Zunächst Begegnungszusammensetzung regional unterscheiden, bestehende PULSE-Häufigkeit nicht bewusst erhöhen. Den impliziten Gewichtssprung durch neu angelegte Populationen gesondert absichern. B später nur nach Entscheidung. |
| E3 – Gruppengröße | B: Art, Lebensraum und Situation bestimmen die Gruppe; größere gewöhnliche Rudel oder Lager sind zulässig, nicht nur seltene Sonderbegegnungen. Keine pauschale Erhöhung, feste Gegnerobergrenze oder PC-Level-Skalierung. Gefahr möglichst vor Bindung an den Kampf erkennbar. |

### GPT-Feedback für die Umsetzung

- Gemeinsamer kompakter Ortsindex und dynamischer Kontext sind die bevorzugte Richtung. Nach einem technisch erfolgreichen Pilot die gesamte vorbereitete Geografie anbinden, nicht dauerhaft bei vier Pilotgebieten bleiben. Feste Identitäten, Elternbezüge und Spielerwissen schützen; organische lokale Orte erhalten. Kein automatischer Shop, NPC, Dungeon oder Reisevorgang aus einem Kartensymbol.
- Kreative redaktionelle Ausarbeitung für alle 98 Landschaften mit sinnvollen lokalen Abweichungen der 392 Teilgebiete. Gewöhnliche Tiere, regionale Monster, Gruppen, Einzelgänger, seltene Individuen und verschiedene Gefahrenursachen. Vorhandene Arten/Körperprofile prüfen; keine erfundenen mechanischen Fähigkeiten. Keine vollständige Ökosimulation oder Massenanlage aktiver Populationen.
- Dungeonvielfalt vertiefen: gemischte Rollen und Gruppen, unterschiedliche Dungeontypen und Besetzungen, weitere tatsächlich ausgearbeitete Dungeonziele, F/E und Perspektiven höherer Ränge. Die 33 Kartenanker sind keine 33 aktiven Instanzen. Bestehende Reset-, Fremdclear-, Credit- und Belohnungsregeln schützen. Die Laborwerte sind keine allgemeine Balancefreigabe. XP, Beute und Wirtschaft gegenprüfen.
- Lange Regiefolgen (acht Gegner im Beispiel 58,4 s bei 1x) als konkreten Komfortbefund an den parallelen Feinschliff weitergeben; gleichartige Animationen ggf. bündeln, mechanische Reihenfolge und vollständiges Protokoll erhalten. Keine konkurrierende UI-Implementierung.
- Gildenrang aus gemeinsamer aktueller Autorität lesen (Proven statt veraltetem Novice); historische Aussagen erhalten. Kurze situationsabhängige Rückschau auf bestätigte lokale Ausrüstungswechsel prüfen. Ossen-Fäden historisch kennzeichnen, keine zweite Gedächtnisquelle aus Chronik oder Sternen. Keine allgemeine Gedächtnisarchitektur.
- Lorebook #1, #2, #29, #47–49 sowie weitere tatsächlich betroffene Einträge, V4-Vertrag, Charakterkarte, dynamischen Kontext, Planner/Extractor und Design-Kanon konsistent an die feste Weltgrundlage anpassen. Geografie auf festen Ebenen respektieren, lokale Kreativität erhalten. Preset/Temperatur/Stil grundsätzlich beibehalten; redundante und überholte Regeln gezielt entfernen. Importdateien synchronisieren, keine doppelte Lore, keine unnötigen zusätzlichen Modellaufrufe.
- Kreative Inhaltsvertiefung und anschließende gestufte Implementierung sind vom Nutzer beauftragt. Piloten sind technische Zwischenabnahmen, kein dauerhaftes Inhaltslimit. Wesentliche neue Balance- oder Grundsatzentscheidungen gesondert vorlegen. Laufende Questforschung und Feinschliff schützen. Natürliche Modellbefolgung und persönlicher Usertest bleiben offen.

> **Rohdaten aus dem Dateibaum entfernt (Dokumentationskonsolidierung, 17.12.2026).** 1 Dateien (98.5 MiB; `*.zip`) liegen nur noch in der Git-Historie. Letzter vollständiger Stand: Commit `cedc7aef`; Originalpfade, Größen und Blob-SHA stehen in [entfernt.tsv](../AVERETH_DOKUMENTATIONSKONSOLIDIERUNG/entfernt.tsv). Wiederherstellen: `git checkout cedc7aef -- <pfad>`. Auswertungen, Manifeste und Prüfsummen bleiben hier.
