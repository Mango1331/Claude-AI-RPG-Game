# Entwürfe D1–D5 und Richterbewertung

Fünf unabhängig ausgearbeitete Gesamtentwürfe und die Bewertung durch drei Richter: Spielspaß, Zuverlässigkeit, Projektpassung. Die Zusammenfassung und die Synthese stehen in [Kapitel 02](../02_ANSAETZE_UND_VERGLEICH.md).

| Datei | Ansatz |
|---|---|
| [D1 · Engine-Baukasten](DESIGN_D1_ENGINE_BAUKASTEN.md) | deterministisches Brett, Saattafeln, Pläne, Wendungskarten, acht Prüfsteine |
| [D2 · Freie Generierung](DESIGN_D2_FREIE_GENERIERUNG.md) | Modell schreibt nach Grammatik, Validierungsleiter |
| [D3 · Handgefertigt](DESIGN_D3_HANDGEFERTIGT.md) | Buch mit Modulen, Chronik, Fassungen, Ketten |
| [D4 · Weltlagen](DESIGN_D4_WELTLAGEN.md) | regionale Lagen, die Taten bewegen |
| [D5 · Zuverlässigkeitskern](DESIGN_D5_ZUVERLAESSIGKEITSKERN.md) | vier Prüffragen, Bühnengesetz, Erfüllbarkeitsnachweis |
| [Richterbewertung](RICHTER.md) | Punkte, Synthese, offene Entscheidungen, Faktenfehler je Richter |

## Bekannte Fehler in den Entwürfen

Die Entwürfe sind Arbeitsstände. Die Richter haben sie am Code und an den Notizen geprüft. Diese Punkte sind falsch oder ungeprüft und im Prototyp korrigiert:

- **ENT-440** ist die Nutzerentscheidung E6 B: Kauf oder Rückkauf des echten Gegenstands bindet. D1 §4.6/§6.3 und D2 nennen es „hinfällig“ oder „entfällt“.
- **`clearable()`** in D5: Bedingung 4 ist zu streng. Unmöglich ist die Gutschrift erst, wenn Fremde mehr als die Hälfte **und** den Kopf haben.
- **`companyAt`** gibt es nur in der Antwortphase, und es erfasst nur Gruppenmitglieder (D1 Geleit).
- **D3 §4.6:** Swipe-Sicherheit gilt nur mit der Einphasen-Regel, weil Ankünfte auch in der Antwortphase entstehen.
- **D3** zählt „elf Bausteine“, die Tabelle hat neun Prüfsteine und drei Modifikatoren.
- **D1** führt die Ratte als Startkandidaten, obwohl `hunt_groups` sie in Gruppen von 1–4 bringt.
- **D4** zitiert ENT-84 statt ENT-83 (mechanische Belohnungen).
- **Räumungsreferenz L5** ist ungeprüft (ENT-169 offen, R6 nennt L4 für zwei Ebenen).
- **D5** stützt sich auf `hiddenAtStake` und `quarry.js findIndividual`. Beides ist in den Notizen nicht belegt.
- **D5 Vorrangfrist, D4 STELLEN und Zeituhren, D3 Glanzstufe** wurden verworfen. Die Gründe stehen in [02 §3](../02_ANSAETZE_UND_VERGLEICH.md).
