# Avereth · Arbeitsstand des Bühnenexperiments

**Ausgangspunkt UI-0, 14.12.2026.** [Auftrag](../AVERETH_UI_EXPERIMENT_MASTER_AUFTRAG.md) auf main `d60b8da3`, [Nutzerentscheidungen](../AVERETH_UI_UX_LABOR_CODEX/USERFEEDBACK_01.md). [Experiment](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/experiment/290-ui-stage) nach Prüfung der Remote-HEADs von `bc4de7331ba1bf06d8bac366860411d689489c7f` angelegt und remote verifiziert. Reguläre Linie bleibt dort. Erster Prüfstand ist die unveränderte .290. Installation und Prüfung des neuen Kandidaten stehen noch aus.

| Bereich | Bestand und Zugang im Experiment | Zuständigkeit |
|---|---|---|
| UI-1 | ST 1.19.1, echter Verlauf, Eingabe, Sperren, Revision, Abbruch, Speicherweg, Rückkehr, Atmosphärenleiste, Tastatur | Lead |
| UI-2 | combatView, Vorschau, Anker/Band, Solo, Gruppe, Helfer, Eintrittsbelege, Wirkung | combat mit gemeinsamem Composer des Lead |
| UI-3 | Wege und Ziele, Dungeon, Ortswissen, Unterorte und Chronik | atlas |
| UI-4 | Status, Bogen, Entwicklung, #assign, Ausrüstung, Inventar, Party, Anwesende und Chronik | books |
| UI-5 | Brett, Auftragskarten, Annahme und Abgabe, Handel und Gegenangebote | guild |
| UI-6 | Kulissen, Figuren, Bewegung, Medien, Lesefläche und Rückfall auf vorhandene Reiter einschließlich Rast und Einstellungen | Lead |
| Sicht / Host | Gemeinsame Projektionen, Gegentests zu Namen und Verborgenheit, echte markierte ST-Installation mit lokalen Modellantworten | visibility und sandbox |
| UI-7 bis UI-9 | Eigenständige Bedienproben, gezielte Verbesserungen, fester Kandidat, Release mit aktiver Replay-Referenz und ST | Lead und Testspieler |

[94 Abschlussbefunde](../AVERETH_UI_UX_LABOR_CODEX/BEFUNDE.md) bleiben einzeln nachverfolgbar. T0–T3, V0–V4, P0–P1 und P9 betreffen Sicht und Kampf. P2–P18 betreffen daneben Komfort und Nachweise. T4–T9 und V5–V16 begrenzen frühere Aussagen und Vergleichsannahmen. R0–R20 und K0–K26 werden nur insoweit übernommen, wie Kanon und spätere Nutzerwahl sie tragen. Alte Laborergebnisse sind keine Produktabnahme.

**Geplanter Einstieg bei UI-0.** Spielrahmen und gemeinsamen Entwurf einhängen. Danach Module an denselben Host binden. Prüfstände mit langer Erzählung, vielen Figuren, Furt, Gilde, Handel, Gruppe auf beiden Seiten, Dungeon und 760 px. Kein paralleler Spielstand, kein kostenpflichtiger Anbieter.

## UI-1 bis UI-6 · Erster zusammenhängender Stand

Auf [dfcc537a](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/dfcc537a1cb9d151ea006779618f98636af4d154/avereth-engine) liegen Entwurfszugang 98189aba, Wissensgrenzen bee9535c, Rahmen 2378e767, Kampf de8757f7, Atlas e3504c30, Bücher e8e786ee und Gilde dfcc537a. Alle sieben Zwischenstände auf dem Remote geprüft. Erste echte ST-Sitzungen mit Code aus diesen Etappen bei noch laufender Arbeit, keine Abschlussmessung an der SHA.

- Anwesende und verborgene Figuren in vier echten Ansichten geprüft, darunter SVG, Titel und Attribute. Im Teststand erst nach Bekanntwerden sichtbar. Abwesende verwenden lastSeen.
- Zwei Mal Verstand, einmal Zähigkeit, Abbruch, Doppelklick auf Bestätigung. ST buchte einmal #assign mit drei Punkten und unveränderten HP/MP. Erste Kampfbuchung 72 auf 56 MP vor Ende der verzögerten Erzählung. Der Atlas zeigt das Gästezimmer gemäß älterem Datenbestand direkt unter Alderwatch. Die Unterkunft an der Mitre and Key ist kein Beweis für einen anderen Elternort.
- **Bei UI-6 noch offen** sind der unter 1000 px zusammenbrechende Rahmen des echten Hosts, veraltete Speicheranforderung unter Parallelstart, vollständige Abschlussläufe, Galerie und unabhängige Rollentests. Nach der beobachteten Überlastung auf zwei CPU-Kernen Hosttests zeitlich staffeln.

### Übertragung der 94 Befunde

Die Nummern verweisen auf die [Einzelnachweise und ihren historischen Status](../AVERETH_UI_UX_LABOR_CODEX/BEFUNDE.md). Jede Nummer hat hier einen Verwendungszweck. Die damaligen Korrekturen am Forschungsbericht sind keine heutigen Tests.

| Nummern | Verwendung in .290 |
|---|---|
| T0–T2, V2, P0–P1, P11, K11, K21 | Sichtprojektionen, Wahrnehmung vor Präsenz, sichtbare Bezeichner in Entwurf und Buch, DOM-Gegenproben |
| T3, V0–V1, V3–V4, P4, P9, K12 | P03, Handlungsentwurf, Gegenprobe für Eintritt und Gruppe. Gebuchte Änderungen während der Erzählung. |
| T4, V5, V8, V11–V12, V16, P13, P15, R8, R10–R11, R18, K6–K7, K14, K16, K24 | Eingebetteter Rahmen, echte Lesespalte und Revision, Werkzeuge, Rückweg und Medien |
| T5, V6–V7, V13–V14, P7–P8, R2, R7, R14–R15, K2, K26 | Ankunft aus Verlauf, Unterorte, bekannte Fakten, Pauschalen und leise Reise, echte Rast im Reiter |
| T6, V9–V10, V15, K3, K17, K23 | Lokale Motive und zwei Zeichenstile, Vergleich in ST. Keine Stimmenzählung für ästhetische Fragen. |
| T7–T9, P2–P3, P5–P6, P10, P12, P14, P16–P18, K0–K1, K4, K8–K10, K15, K19–K20, K22, K25 | Vergleichs- und Messgrenzen, Originalstände exklusiv geschnitten, Mocks und Agentenproben getrennt dokumentieren. Keine Latenzableitung aus Wörtern. |
| R0–R1, R3–R6, R9, R12–R13, R16–R17, R19–R20, K5, K13, K18 | Register- und Quellenkorrekturen behalten. Keine neue Kosten-, Gesinnungs- oder Weltsimulation. |

## UI-7 und UI-8 · Spielproben und Rücklauf

Die [acht Agentenberichte](AGENTEN.md) dokumentieren Spielstände, Handgriffe, Buchungen und Grenzen. Der Lead hat den integrierten Stand und die Endprüfungen übernommen. Die Umsetzung blieb auf dem Experimentbranch. Auf main wurden die sechs Nutzerentscheidungen als UI-31 und ENT-465 bis ENT-470 in Register und Kanon nachgeführt.

| Stand | Rücklauf |
|---|---|
| d6ac2290 | Isolierter Bühnendurchlauf mit tatsächlichen Eingaben, verzögerter Erzählung und Revision |
| 4bb51bd2 und de2cd774 | ST-Dokumenthöhe, eingeklappte Lesespalte, Rollenbilder, Ortsnamen und Gegenparteien |
| 478d7360 | G20 im echten Host, effektive Kosten, Einzelziel und Gruppeneintritt |
| 1c0f345e | Manuelle Fortsetzung eines gesperrten Erststarts, zwei Tonregler, kleine Werkzeugfläche, Fokus nach Entfernen |
| a13ab5a1 | Freigegebene Zielnamen in der reduzierten Konfliktansicht erhalten. Bei vollständigem Zustand weiterhin Sichtwissen prüfen. |
| d137b9ba | Die Attributvorschau verlässt die UI-Schicht. Der Befehl liefert der Ansicht nur abgeleitete Werte, Befehl und Restpunkte. 14 Projektions- und Buchtests erfolgreich. |

## UI-9 · Gesamtprüfung und Nachlauf

[Kandidat d137b9ba](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/d137b9ba15ab4cb0a047ad5541657531bab18a0a/avereth-engine) aus 14 veröffentlichten Experimentcommits. [Archivwerkzeug](paket.py) und [Zusatzprobe der Kampfausgänge](ausgaenge.mjs). Gegen das entpackte Archiv 10/10 einschließlich der 198 bytegleichen Laufzeitdateien. Die Nachprüfung der Punkteverteilung in ST ergab 10/10 einschließlich Neuladen. Die Gesamtprüfung mit der aktiven Referenz blieb auf diesem Commit. Standardkampagne 78/78, G20 5/5, Medien 15/15 und tatsächlicher Kartenimport 14/14.

**Auslieferung [e056ebac](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/e056ebac3832e01deed14cee914f9aea30adcc6b/avereth-engine).** Der 15. Commit lässt „Neu“ am rechten Rand und blendet „Stopp“ daneben ein. Ein zu schneller Klick wurde vorher vom bestehenden Doppelklickschutz als ungewollte andere Handlung aufgefasst. Die übrigen Änderungen dieses Commits betreffen die Teststeuerung beim Abbruch und einen wechselnden Testmarker an derselben Handelsware. Alle 45 Bühnenprüfungen, fünf zusätzliche Stoppprüfungen, zehn Handels- und Schutztests sowie die zehn Prüfungen des neuen ZIPs sind erfolgreich.

[Galerie](GALERIE.md) · [Prüfmerkmale der Hostläufe](PROBEN.json) · [Stopp-Nachweis](stopp.mjs)

**Abschluss und Fortsetzung.** [Abschlussbericht mit Anleitung und Befundgrenzen](../AVERETH_UI_EXPERIMENT_ABSCHLUSS.md). 4.954 von 4.956 Einzeltests auf d137b9ba, beide betroffenen Handelsprüfungen in gezielten Nachläufen bestanden. Batch 2.235 mit dem bekannten P03-Beleg und Modern 298 ohne offene Abweichung. Keine Fortschreibung der Referenz. [849b30f3](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/849b30f367297a0b6ea47db3ee2218261eaf3e85) ergänzt gegenüber dem Paket nur den H1-Test für die öffentliche Rollenbezeichnung im Verhandlungssatz. 22/22 einschließlich der Wissensgegenprobe. Der Produktcode entspricht e056ebac. Für GPT und Claude stehen unabhängige Gegenreviews an. Danach persönliche Spielprobe und ausdrückliche Entscheidung über die Übernahme. Kein Merge.
