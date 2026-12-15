# Was Avereth schon weiß

15.12.2026 · Untersuchung des [UI-Branches 52a197ec](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/52a197ec1e58612e0ff33ba2f5db356296ed1939/avereth-engine). Die Produktdateien stimmen mit dem [geprüften Paket 9e570721](../AVERETH_UI_EXPERIMENT_IV/ABSCHLUSS.md) überein. Bei Beginn stand die reguläre .290 bei `bc4de733`, die Dokumentation bei `b64ebb85` einschließlich der parallel entwickelten Welt. Alle folgenden Pfade im Spiel sind relativ zu `avereth-engine`.

## Eine Frage, die im heutigen Buch vier Orte hat

Alaric kommt mit einer Axt aus dem Bau. Welche Form hätte sie in seiner Hand, was gäbe er dafür auf und beträfe das seinen vertrauten Zauber? Sein Inventar zeigt die Gegenstandsdifferenz, sein Profil die Endwerte, die Fähigkeit ihre Skalierung und die Bühne die getragene Waffe. Ziel der Studie ist, diese eine Entscheidung am Fundstück zu ermöglichen.

| Bereits vorhandene Grundlage | Was sie leistet und wo noch Arbeit liegt |
|---|---|
| `src/ui/stage/books-hero.js`, `src/ui/model/status.js` und `growth.js` | Werte, Ressourcen, Gilden- und Machtrang, aktive Effekte, passive Merkmale, Fortschrittsbalken, Angebote, Übungen und Lernen sind vorhanden. Das kleine Siegel zeigt wenig vom Kostüm. Ein Pfeil bei Attributen erklärt den Gesamtwert nur teilweise. |
| `src/commands.js`, `src/derived.js`, `src/passives.js` | Die echte Punkteplanung prüft eine vollständige Zuweisung und zeigt schon vorher und nachher. Die Studie stellt zusätzlich die Auswirkung auf eine konkrete Technik daneben. Attributbonus, aktiver Klassenbonus, Ausrüstung und passive Beiträge können sich gegenseitig oder über Rundungen beeinflussen. |
| `src/skills.js`, `src/v4/skill_growth.js`, `src/v4/class_growth.js` | P1 bis P5, PP, Komplexität, definierte Effekte, Lernquellen, Entwicklungsangebote und Vorgänger sind verfügbar. Eine Benutzung ist kein garantierter Punkt. P5 allein verspricht keine Entwicklung. Für eine Evolution zählen auch zwei verschiedene geeignete Begegnungen, ein valides Angebot und die Zustimmung. Ein E-Machtrang ab Stufe 15 ist unabhängig von der Annahme der Klassenwahl. Das Klassenmerkmal zählt außerhalb der vier Passivplätze. |
| `src/ui/model/panes.js`, `src/v4/items.js` und `native_actions.js` | Das Produkt trennt Getragenes und Gepäck, zählt Einheiten und bietet Vergleich, Ausrüsten, Ablegen, Benutzen, Geben und Fallenlassen situationsbezogen an. Vier breite Gruppen reichen bei wenigen Stücken. Beispiel aus M61 – ein Wolfspelz steht unter Verbrauchsgütern. Der Objekt-Typ Ressource eignet sich zusätzlich als Suchfacette. |
| `src/ui/stage/portraits.js`, `rig.js`, `combat-recipes.js` und `combat-effects.js` | Die persönliche Figur, die Schablonen und die Bewegungen aus IV Plus können dieselben Anzeigen versorgen. Eine Vorschau kann eine echte Bewegung an einer Übungsmarke zeigen. Für Schadenszahlen, Kostenabzug oder Sieg braucht es weiterhin den Spielbeleg. |
| `src/ui/stage/look-store.js` und `src/host.js` | Optik gehört zur jeweiligen Kampagne. Ein Entwicklungsrückblick darf nur die aktive, gültige Ereignisfolge lesen. Ein alter Chat allein belegt keine nachträglich gewählte Frisur. |

## Gemeinsame Datenbasis der Entwürfe

M bezeichnet die Anzahl gelesener Chatnachrichten ohne ST-Kopf. Die beiden Kampagnen sind getrennt. Es gibt keinen Sprung zwischen ihnen in einer einzigen Biografie.

| Stand | Beleg und Zweck |
|---|---|
| Ankunft | [User33](../../testrun_10b/user-20261215-024428-290/MANIFEST.md), M5. Mage Stufe 1, drei Fähigkeiten und ein Beuteleintrag. Der leere Vergleich bleibt leer. |
| Nach dem Sieg | Derselbe [User33](../../testrun_10b/user-20261215-024428-290/REVIEW.md), M61. Stufe 8, fünf freie Punkte, elf Positionen, davon fünf anlegbar. Zwei gleich benannte Messer haben getrennte Identitäten. Die tatsächlich gefundene Häuptlingsaxt erhöht ATK und kostet den Magiebonus des Stabs. Der Rang F und das Profil zählen. „Crude“ im Namen ist kein Ersatz für ein vorhandenes Qualitätsfeld. |
| Vor der Wahl | [Mastery in s10_charakter](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/52a197ec1e58612e0ff33ba2f5db356296ed1939/avereth-engine/tests/ui/fixtures/scenarios.json.gz), M83. Stufe 22, E, bisherige Klasse Mage. Die Entwicklung von Flame Lance und zwei alternative Klassenprofile sind tatsächlich offen. |
| Neue Klasse | Dasselbe Szenario, M89. Die Weiterentwicklung der Fähigkeit ist in M84, die Klassenentscheidung in M86 belegt. Spellweaver's Insight, vier Fähigkeiten, zehn freie Punkte, 18 Positionen. Rimed Aegis Ward stammt aus einem Fähigkeitsstein. Dieser technische Altstand belegt keinen natürlichen Zeitbedarf bis E. |
| Volles Gepäck | **Künstliche Erweiterung** von M89 auf 98 Positionen, zwölf aktive Techniken und drei Passive. 80 einzeln benannte Gegenstände aus der echten F/E-Tabelle. Vier validierte dynamische Prüfdefinitionen des Animationslabors, vier zusätzliche Katalogtechniken, gesetzte PP und drei geprüfte Passivdefinitionen. Weder Erwerbsfolge noch Verteilung bilden die Wirtschaft ab. |
| Warrior und Rogue | Zwei technische Startkampagnen mit jeweils zwei gewählten Techniken neben dem Basisangriff. Gleiche Menüs mit anderer Körperform und anderer Bewegungsfamilie. |

[Projektion und Prüfkriterien](quelle/daten.mjs) · Die Figuren tragen für den Vergleich bewusst gewählte IV-Plus-Kostüme. Die Inhalte kommen aus den genannten Kopien. Die Projektion übernimmt keine Chattexte, NPC-Interna, versteckten Bestände oder ungeöffneten zukünftigen Angebote. Getragene historische Stücke ohne eigenes Qualitätsfeld bekommen keine nachträglich aus dem Namen abgeleitete Stufe.

## Bezug zu Entscheidungen und Forschung

- [Kanon §§5, 8 und UI](../../02_DESIGN_KANON.md), [Vision](../../08_ENDGOAL.md) und [Register](../../ideenregister/register.json). Besonders PROG-03/04/14/15, UI-18/24/31, UI-I5 und UI-I8, ENT-475–477. Die Figur gehört zum freien Rollenspiel. Ein Klick darf keinen nicht gewählten Zug erzeugen.
- [Fachplan E](../AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT.md), [Wirtschaft und Objektprofile](../AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md) und [Langzeitforschung J](../AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md). Qualität und Rang getrennt lesen. Ein Wert am Objekt ist kein aktuelles Händlerangebot. Keine D–S-Prognose, keine erfundenen Affixe und keine garantiert folgenden Klassen.
- [Früheres Labor](../AVERETH_UI_UX_LABOR_CODEX/README.md), [Befunde](../AVERETH_UI_UX_LABOR_CODEX/BEFUNDE.md) und [Animationsbaukasten](../AVERETH_UI_EXPERIMENT_IV/BAUKASTEN.md). Insbesondere den Raum der Bühne, das Buch und den direkten Zugriff noch einmal am identischen Fall prüfen.
- [Rückmeldung User33](../../testrun_10b/user-20261215-024428-290/REVIEW.md) und [persönliche Sichtprobe](../AVERETH_UI_EXPERIMENT_IV/USERFEEDBACK_ABNAHME.md). Punkteverteilung beim Aufstieg gefiel, größere Funde sollen bis zur bewussten Rückkehr lesbar sein. Der Vorbehalt bei „Welle“ motiviert eine Vorschau, die genau das betroffene Band zeigt.
- [Persönliches Feedback User32](../../testrun_10b/user-20261214-180151-290/Userfeedback%20Spielgef%C3%BChl%2820261214-173139%29.txt). Der Wunsch, Getragenes samt Effekten bereits bei der Figur zu sehen, ist teilweise in der alten Bühne umgesetzt. Die neue Probe führt vom belegten Platz aus direkt zu möglichen Alternativen und zum Ergebnis für die eigene Spielweise.
