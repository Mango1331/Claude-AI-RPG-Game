# Beleg 08 · Übernahmefertiger Pflegevorschlag für das Ideen- und Entscheidungsregister

**Forschung E · 30.11.2026 · Claude.** Das zentrale Register (`ideenregister/register.json`), Kanon und Roadmap wurden **nicht** geändert. Dieser Vorschlag ist für den GPT-Gegenreview und die anschließenden Nutzerentscheidungen bestimmt. [Hauptbericht §13](../AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md#13-zuordnung-zum-ideenregister)

## Anwendung

```bash
python3 -I recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/register_patch.py --pruefen
```

```bash
python3 -I recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/register_patch.py --anwenden && python3 -I ideenregister/register.py --schreiben
```

[`register_patch.py`](register_patch.py) ergänzt nur (nie kürzen), ist wiederholbar ohne Doppelungen, erhält die JSON-Formatierung des Registers (Einrückung 1) und vergibt neue Kennungen **zur Laufzeit** als nächste freie Nummer der Domäne und überspringt Kennungen, die andere übernahmefertige Vorschläge im Repository reservieren (`recherche/*/register_vorschlag.json`, derzeit Forschung C: NPC-13–16, PARTY-06, ENT-87–89). **Probeläufe** in Wegwerfkopien von main (`3cb700a2` + diese Dateien): allein → OK (149 Einträge, 86 Entscheidungen); **zusammen mit Forschung C in beiden Reihenfolgen** → OK (154 Einträge, 89 Entscheidungen); alle Belege und Anker auflösbar.

Die Einträge sind als **Empfehlung (Reviewer Claude)** gekennzeichnet, nicht als Nutzerentscheidung (01 Registerregeln).

## 1. Ergänzungen bestehender Einträge

| Kennung | Feld | Inhalt (Kurzform) |
|---|---|---|
| PROG-01 | beobachtung, belege | Tempo rangunabhängig; Solo-F1 L1 → L5 natürlich; Tränke ungenutzt; Einkommensdelle F → E |
| PROG-02 | rest, belege | D-Tabelle vor D Pflicht; einheitlicher Wirtschaftsfaktor; R2 zur Entscheidung |
| PROG-04 | beobachtung | Meisterschaft langsamer als Level; keine natürliche Evolution bis L10 |
| PROG-07 | beobachtung | Synergie besteht als Kombinationsdurchbruch (Statusänderung „ungeklärt“ → „teilweise“ dem Gegenreview überlassen) |
| PROG-08 | beobachtung | Tatkandidaten (Erstbezwingung, Solo-Etage) und ungeeignete Zähler; N9 bleibt |
| PROG-10, PARTY-05 | beobachtung | Begleiterprofil 0,6–1,0 des PC; E-NPCs mit F-Startausrüstung |
| QUEST-04 | beobachtung, belege | Modelle M0–M6; Empfehlung M1 + ein Bossgefolgsmann für neue Etagen; bestehende Etagen unverändert |
| QUEST-01, QUEST-13 | beobachtung | Belohnungsmodell R-A, Teilstufe T1 (E-B1/E-B2) |
| MON-04 | einwaende | stärkere Einzelbosse wirkungslos gegen Gruppen (SIM) |
| KAMPF-04 | beobachtung | Bossgefolge: Tränke relevant, auf E solo zu hart |
| KAMPF-09 | beobachtung | Ergebnisse unabhängig von einer Abschaffung des First Strike |
| KAMPF-11 | beobachtung | Solo-Aktionsverhältnis, Fokusfeuer wirkungslos, Rastdisziplin |
| HANDEL-04 | beobachtung | Verkaufsstreuung ×1,6–×32; Richtwert sichtbarer statt Sperre |
| HANDEL-08 | beobachtung | Material als freiwillige Senke ab D (W6) |
| ENT-33, ENT-59 | belege | Simulationsbelege (Bossbuff wirkungslos; Ressourcendruck ohne PULSE-Änderung) |

## 2. Neue Einträge (Kennungen im Probelauf)

| Probelauf-ID | Titel | Stand | Bezug |
|---|---|---|---|
| PROG-11 | Dungeonetagen für die obere Bandhälfte (F L10–14, E L25–29) | zur Entscheidung | E-D1/E-D2 |
| PROG-12 | Einkommensdelle am F→E-Übergang | zur Entscheidung | E-W2 |
| PROG-13 | D-Waffen- und Preistabelle vor jeder D-Freigabe | vorgeschlagen | E-R2 |
| PROG-14 | Qualitative Rangschwellen D–S (Modell R2) | zur Entscheidung | E-R1 |
| QUEST-14 | Questlevel einer Etagenräumung aus der Etage ableiten | vorgeschlagen | E-W3 |
| HANDEL-09 | Wirtschaftsrahmen D+ (W1/W2/W4/W5/W6) | zur Entscheidung | E-W1/E-W4 |
| PARTY-07 (PARTY-06 ist von Forschung C reserviert) | Rangpassende Ausrüstung neu materialisierter E-NPCs | vorgeschlagen | E-N1 |

**Abgrenzung zu Forschung C:** C schlägt die soziale Begleiterschicht (PARTY-06) vor und verweist Zahlen, Level und Ausrüstungsbalance ausdrücklich an E (PROG-10, PARTY-05). Dieser Vorschlag ergänzt dort nur quantitative Beobachtungen und den kleinen Konsistenzpunkt E-NPC-Ausrüstung; kein konkurrierender sozialer Entwurf.

## 3. Bewusst nicht als neue Einträge

- **Belohnungsmodelle R-A/R-B/R-C, Teilstufen T1–T3:** gehören zu QUEST-01/QUEST-13 (Ergänzung oben), keine eigene Kennung.
- **Dungeonmodelle M0–M6:** gehören zu QUEST-04.
- **Geometrische Rangmacht (R1), Licht/Nahrung/Patrouillen, Gefährten-XP nach Beitrag, Fertigkeitsrost:** von Claude **nicht empfohlen**; als Entscheidungsgedächtnis (ENT) erst aufnehmen, wenn der Nutzer sie ausdrücklich verwirft (01: Empfehlungen werden nicht automatisch zu Nutzerentscheidungen).
- **First Strike:** eigener GPT-Befund R2-05 aus User21-Fortsetzung; hier nur Abhängigkeitsnotiz (KAMPF-09).

## 4. Forschungsindex

Der Forschungsindex [`recherche/README.md`](../README.md) erhält eine Sammelzeile zu diesem Bericht (mit diesem Commit ergänzt). Kanon (02) und Roadmap (07) bleiben unverändert; ein Vorschlag für die Roadmapzeile „E Progression F–S und Wirtschaft“: *„Forschung E abgeschlossen (Bericht 276): Entscheidungen E-D1 … E-B3 offen; E-Beobachtungsprogramm vor D; D+ weiter nicht freigegeben.“*
