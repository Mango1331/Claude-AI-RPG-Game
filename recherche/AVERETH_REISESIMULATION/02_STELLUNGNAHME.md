# Stellungnahme zum GPT-Gegenreview der Reisesimulation

[Review auf main](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cd079601c36ed902c0fdf020c7f82f1992c462af/recherche/AVERETH_REISESIMULATION/README.md#gpt-gegenreview--18122026) · [Korrigierter Fachplan](01_FACHPLAN.md) · [Gezielte Laborkorrektur](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/6ebfb4ec57726baa24eb5dbb75c67f5ad801ddf8)

**Ich übernehme alle sechs Empfehlungen.** Zwei Entscheidungen ändern den bisherigen Entwurf wesentlich. Die Tierinitiative erhält einen festen Bezugspunkt. Eine gewöhnliche bezahlte Fahrt beginnt direkt mit der Buchung am Einstieg. Die vorgeschlagene Reihenfolge gilt für die spätere Entwicklung.

| Befund | Bewertung und Konsequenz |
|---|---|
| REISE-GPT-01 | **Korrigiert.** Der gleichstufige Vergleich sollte die Kampfskalierung begrenzen, hat aber bei normalen Tieren jede Entwicklung herausgerechnet. Der feste Körperplananker lässt den individuellen Wert wirken. Die begrenzte Kurve schützt vor unbegrenztem Wachstum. Initiative bleibt eine Näherung. Bei hohen Werten verringert die Sättigung die Unterschiede. Ob die Streuung spielerisch ausreicht, bleibt offen. |
| REISE-GPT-02 | **Vereinfacht.** N3 belegt zwei Fehlerquellen. Ein Verkauf war ohne ausführbare Fahrt möglich und ein Ladeauftrag konnte den Anspruch textlich schließen. Ein zusätzlicher Fahrkartenbestand würde beides allein nicht verhindern. Die Kasse braucht einen geprüften Fahrtbeginn und eine eindeutige Bindung an den Plan. Bei Halt bleibt diese Bindung bestehen. Ein dauerhaftes Restguthaben kommt allenfalls im Ausnahmefall in Betracht. |
| REISE-GPT-03 | **Übernommen.** In .311 lehnt der Planer bei gespeicherter Passage andere Modi als Fuß ab. Bei der Wende verwendet er vorberechnete Fußminuten. Daher müssen Vollkantenzeit, Fortschritt, Gruppe und bezahlter Abschnitt gemeinsam erhalten bleiben. Vorschau und Ausführung verwenden dieselbe Auswahl. Ändert sie sich, muss vor Beginn neu bestätigt werden. |
| REISE-GPT-04 | **Übernommen.** Eine Bezeichnung wie „Fährsteig“ kann zu einem Fußpfad gehören. Explizite Typen und Rechte an den betroffenen Kanten verhindern falsche Freigaben. Die bisherigen Wege bleiben ohne gezielten Änderungsgrund bestehen. |
| REISE-GPT-05 | **Präzisiert.** Das langsamste eigenständig reisende Mitglied begrenzt die Gruppe. Ein sitzender Fahrgast beeinflusst die Platzbelegung, seine AGI erst wieder den Fußweg. Solo und ein bis zwei Gefährten sind der erste Vergleichsbereich. Der Vertrag in § 5 trennt Prognose, gebuchte Etappen und Kampf- beziehungsweise Rastfolgen. |
| REISE-GPT-06 | **Übernommen.** Gerichtete Netzverbindungen und getrennte Zugangsrechte verhindern erfundene Rückwege oder frei gewählte Landeplätze. Ein magisches Bodenreittier kann dasselbe Landprofil nutzen. Wasser und Luft brauchen geeignete Ereigniskontexte. Ihre bisherigen Zeitvergleiche belegen keine Ereignisraten. |

## Gezielt nachgeprüft

Nur REISE-GPT-01 änderte eine bereits ausführbare Modellannahme. Auf `experiment/travel-simulation-lab` wurde das Profil mit den betroffenen Prüfungen und der Anleitung korrigiert. Die Referenz ist jetzt `anchor.init` aus dem Content. Für das Pferd gilt 12, für den Hirsch 14. Bei konstanter Initiative 18 bleibt der Faktor an allen sieben Ranguntergrenzen 1,08. Das Level liefert keinen weiteren Bonus.

**Alderwatch → Chalkhill**, jeweils über Crownheart und Maltrow, 22,25 km. Die Zeiten sind Laborwerte unter der bisherigen Versuchskurve.

| Fall | Individuum / Referenz | Faktor | Reisezeit | Ersparnis gegenüber 255 min zu Fuß |
|---|---:|---:|---:|---:|
| Pferd L1 | 12 / 12 | 1,000 | 160 min | 95 min |
| Pferd L90 | 65 / 12 | 1,275 | 125 min | 130 min |
| Hirsch L8, `strong` | 21 / 14 | 1,080 | 185 min | 70 min |

Der Hirsch ist der einzige Fall der bisherigen 22 Beispielkonfigurationen mit einem Tier oberhalb Stufe 1. Seine alte Zeile mit 21 / 19 und 195 Minuten bleibt für `2f1fec63` nachvollziehbar. Jetzt ergeben sich 185 Minuten und im Mittel 4,11 statt 4,33 Prüfkandidaten. Das Pferd L90 ist eine gezielte Gegenprobe. Die fünfminütige Rundung je Abschnitt kann kleinere Tempounterschiede verdecken.

**Ein Prüflauf** im Ordner `avereth-engine` mit `node --test tools/sim/travel/lab.test.mjs` ergab 9/9 bestandene Tests. Der N3-Test reproduziert weiterhin den Fehler der Produktbasis .311. Er bestätigt keine Produktkorrektur. Die übrigen Empfehlungen betreffen die spätere Integration. Kein erneuter Lauf aller Szenarien, keine vollständige Abnahme, kein Merge.
