# GPT-Gegenreview – Atlas IV (17.12.2026)

Prüfstand: experiment/atlas-iv `e41f9cfd21096bdb59eb60bd663931e9d55f9aad`, Basis A0 .305 `004374b8c5ed41af05048f100067b34067d7086e`. Main beim Review: `a7e186e5`. Grundlagen: [Nutzerzielbild](../ATLAS_IV_NUTZERDISKUSSION.md), [Codex-Bericht](README.md), [Prüfergebnis](pruefung.json). Eigene Prüfung: Produktdiff, relevante Atlas-/Engine-Module, unabhängige Node-Stichprobe der tatsächlichen Ortsdaten und Sichtung der Original-UI-Bilder. Keine Wiederholung der automatisierten Suite, keine Live-Provider-Aufrufe.

## Ergebnis

- **Ein Atlas: erfüllt.** Alte Gemälde-/Ortsbuchoberfläche samt separater Platzierungs- und Illustrationslogik entfernt. Gemeinsame Ortsidentität, vier Ebenen, Suche, Favoriten, Verlauf, Reiseentwürfe, Questziele und Dungeonplan.
- **Räumlicher Fokus: erfüllt.** Region mit Teilgebieten und direkt angrenzenden Regionen, Stadt mit Vierteln und deren räumlichen Nachbarn. Fokuswechsel ist keine Reisebuchung. Gemeinsame Grenzen statt bloßer Listen, Brücken in Ashbridge berücksichtigt. Die Screenshots zeigen die erwartete Bedienung und einen klaren visuellen Fortschritt.
- **Grundversorgung: erfüllt.** 42 Städte mit 132 Vierteln, alle fünf Standardladenrollen vorhanden, 65 Dörfer mit abgestufter Ausstattung. Public directory und Shop-Personal sind Engine-seitig verbunden; keine bloß dekorativen Pins, keine Personal-/Warenbuchung durch Kartenansicht. Die bisherigen Handelsrollen bleiben erhalten, Jagdbedarf führt Bogenhandel und Trophäenankauf zusammen.
- **Reise: Bestand geschützt.** Keine Änderung am Straßengraphen, Routing, PULSE oder Reisezeiten. In routes_data.js ändert sich nur die Zuordnung öffentlicher Service-Tags. Kartenprojektion und Ortsverzeichnis werden erweitert.
- **Nachweisumfang angemessen:** Codex meldet 76/76 gezielte Prüfungen (13 Dateien, ca. 86 s); reale Chromium-Komponenten mit kontrollierten Engine-Antworten sowie fünf besuchte Standardgeschäfte in Alderwatch. Das ist keine echte persönliche ST-/Provider-Kampagne, für dieses Paket aber eine sinnvolle technische Abnahmebasis.

## AT4-GPT-01 – Funktionales Adelsviertel fehlt (kleiner fachlicher Rest)

Bei der unabhängigen Auswertung der 42 tatsächlichen Stadtvorlagen existiert **kein einziges Noble District**. In towns.js wird Noble erst bei der Klassifikation übrig gebliebener Viertel berücksichtigt; die tatsächlichen Daten laufen an dieser Zuordnung vorbei. In Ashbridge entstehen z. B. zwei Residential Districts (Hearth Row und Kingsyard), die Verwaltung landet im Guild District. Der Nutzer nannte das Adelsviertel ausdrücklich als funktionales Beispiel, gerade für größere Städte. Empfehlung: sinnvolle Vorlagenzuordnung für die großen Städte/Hauptstädte ergänzen; in kleinen Städten zusammengefasste Civic-/Noble-Funktion soweit passend. Keine Pflicht für jedes Dorf, keine neue Stadtgeometrie, keine neue Adelsmechanik. Ein kompakter Datencheck genügt.

## Empfehlung

Atlas IV ist wesentlich näher am expliziten Nutzerziel als Atlas II/III und stellt eine tatsächliche Zusammenführung statt weiterer paralleler UI dar. Kein neuer Atlas-Forschungsauftrag. AT4-GPT-01 gezielt korrigieren, anschließend nach persönlichem GO den Kandidaten mit neuer Produktversion in A0 übernehmen. Nur die relevante kleine Atlas-/Ortsdatenprüfung und bei Integration einen passenden aktuellen Quick-Check; keine historischen Batches oder Vollmatrizen. Die persönliche Sichtung bleibt sinnvoll. Der Review bestätigt weder Installation noch Nutzerfreigabe. Andere Themen des aktuellen Usertests bleiben außerhalb dieses Auftrags.
