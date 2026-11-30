# Forschung J · Beleg 11 – Registervorschlag (nicht angewendet)

**30.11.2026 · Claude · Vorschlag, keine Registeränderung.** Nach 01 (Ideen- und Entscheidungsregister) dürfen Änderungen nur in `ideenregister/register.json` erfolgen, und Reviewer-Empfehlungen sind keine Nutzerentscheidungen. Der Auftrag schließt eigenmächtige Register- und Kanonentscheidungen aus. Dieser Beleg beschreibt deshalb nur, **was** nach einer Nutzerentscheidung eingetragen werden könnte. `register.json` bleibt unverändert; `python3 -I ideenregister/register.py` läuft auf dem unveränderten Stand fehlerfrei. [Hauptbericht](../AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md)

## 1. Forschungsbereich

Das Register kennt die Bereiche A–H. **Vorschlag:** Bereich **J „Langzeitprogression D–S“** ergänzen und in den unten genannten Einträgen im Feld `forschung` neben E/G führen. Eine Kennung „I“ wurde vom Auftrag nicht verwendet.

## 2. Ergänzungen bestehender Einträge (nur Beobachtung/Belege, kein Statuswechsel)

| Eintrag | Ergänzung in `beobachtung` | Beleg |
|---|---|---|
| PROG-02 | Forschung J: Drei-Achsen-Modell (Zugang, Vertiefung, Wirkungsgrad); D+ weiter zurückgestellt | Hauptbericht §5 |
| PROG-05 | Forschung J: Affordanzmatrix (ability_world + Affordanzen + Aspekt-Tags), 24 Absichten eindeutig klassifiziert (J06); kein zweites Skillsystem | Beleg 05, J06 |
| PROG-07 | Forschung J: Teamkombination über Kombinationsmarke (B-11) als spätere Erweiterung des Kombinationsdurchbruchs | Beleg 04 |
| PROG-08 | Forschung J: Modelle T-0–T-F für O-B1; T-B (Zugangsbeleg) und T-C (Lehrbedingung) als spätere Option, keine Punkte | Beleg 08 |
| PROG-14 | Forschung J: Rangprofile D–S und Leitfragen beantwortet; S nicht vorplanen | Beleg 02 |
| PROG-15 | Forschung J: wachsendes Erbstück widerspricht G5-B („fest bei Entstehung“); Alternative Umarbeitung = neue Entstehung | Beleg 08 |
| KAMPF-04 | Forschung J (J04): Ankündigung nur auf ENGAGED ist durch die freie Nebenaktion wertlos; Weitschlag ohne D-Antwort ist Strafe; erste Signatur besser Ansturm oder Rudeltaktik | Beleg 07 |
| KAMPF-05 | Forschung J: gerufene Einheit (B-07) mit Befehl als Nebenaktion, keine XP/Beute/Taten, endet bei Kampfunfähigkeit des Rufers | Beleg 04 |
| KAMPF-06 | Forschung J: Kandidaten Kettenschlag, Durchschlag, Zweibandwelle im geschlossenen area-Schema; weiterhin „bei konkretem Bedarf“ | Beleg 04 |
| KAMPF-12 | Forschung J: Lauern, Riposte und Parade als vorbereitete Reaktion (B-04) mit Hauptaktion als Preis | Beleg 04 |
| KAMPF-15 | Forschung J: keine Zusatzaktion in Domains oder Reaktionen ohne eigene Entscheidung | Beleg 06 |
| MON-07 | Forschung J: Populationsbesonderheiten als Träger von Signaturen und Wahrnehmungsprofil | Beleg 07 |
| PROG-10 | Forschung J: Begleiterentwicklung über dieselben Belegregeln, Alaric als Lehrer (B-22) | Beleg 03 |

## 3. Mögliche neue Sachideen (nächste freie Nummern, Status „nicht umgesetzt“, Entscheidung „vorgeschlagen“ durch Reviewer)

```json
[
 {"id": "PROG-17", "domaene": "PROG", "titel": "Rang von Hindernissen, Fundstätten und Proben statt fester Schwierigkeit",
  "status": "nicht umgesetzt", "entscheidung": {"stand": "vorgeschlagen", "durch": "Reviewer (Claude, Forschung J, 30.11.2026)", "hinweis": "vor D-Inhalten prüfen"},
  "rest": "Merkmale und Proben tragen einen Rang; Schwierigkeit relativ zum Rang. J01: feste very_hard-Proben gelingen ab D zu 84–88 %, bei S zu 93–95 %.",
  "leitplanke": "Rang gehört dem Weltobjekt, nie dem PC (ENT-05); keine Werte ohne Kalibrierung", "forschung": "J/E",
  "siehe": ["PROG-02", "PROG-05", "PROG-14", "ENT-05"], "belege": [["Forschung J, Prototyp J01", "recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/ausgaben/j01_weltproben.md"]]},
 {"id": "MON-08", "domaene": "MON", "titel": "Rangbezogene Wahrnehmung von Kreaturen (Profilwert oder Wahrnehmungssignatur)",
  "status": "nicht umgesetzt", "entscheidung": {"stand": "vorgeschlagen", "durch": "Reviewer (Claude, Forschung J, 30.11.2026)", "hinweis": ""},
  "rest": "Kreaturen ohne PER nutzen den Vorschlagswert 5 (checks.js); Heimlichkeit gegen Kreaturen gelingt ab D zu 94 %, bei S zu 97,5 % (J01).",
  "leitplanke": "Profil der Art/Population, keine PC-Skalierung", "forschung": "J/E", "siehe": ["KAMPF-04", "MON-07", "KAMPF-08"]},
 {"id": "KAMPF-18", "domaene": "KAMPF", "titel": "Verbündetenziel für bestehende Schutz-, Heil- und Stärkungswirkungen",
  "status": "nicht umgesetzt", "entscheidung": {"stand": "vorgeschlagen", "durch": "Reviewer (Claude, Forschung J, 30.11.2026)", "hinweis": "ENT-168: Schutz von Verbündeten als spätere qualitative Erweiterung, nicht in F/E"},
  "rest": "temp_def, barrier, heal, restore, next_attack_buff auf Verbündete (B-01); größter Hebel im Katalog (J03).", "forschung": "J/E", "siehe": ["ENT-168", "ENT-106", "PROG-08"]},
 {"id": "KAMPF-19", "domaene": "KAMPF", "titel": "Abfangen und Linie halten als Schutzrolle",
  "status": "nicht umgesetzt", "entscheidung": {"stand": "vorgeschlagen", "durch": "Reviewer (Claude, Forschung J, 30.11.2026)", "hinweis": ""},
  "rest": "Dazwischentreten (Reaktion mit Umleitung, B-04/B-05), Linie halten (B-21) auf der Partylinie; messbare Schutzbeiträge für E-K3.", "forschung": "J/E", "siehe": ["KAMPF-12", "ENT-106", "ENT-171"]},
 {"id": "KAMPF-20", "domaene": "KAMPF", "titel": "Zustände und Kontrolle mit Wirkungsschwelle nach Rang",
  "status": "nicht umgesetzt", "entscheidung": {"stand": "vorgeschlagen", "durch": "Reviewer (Claude, Forschung J, 30.11.2026)", "hinweis": ""},
  "rest": "geschlossene Zustandsliste (B-02), erzwungene Bewegung (B-03), Schwelle je Wirkung (B-19), keine globale Resistenz.", "forschung": "J/E", "siehe": ["KAMPF-04", "PROG-14"]},
 {"id": "PROG-18", "domaene": "PROG", "titel": "Domain als angekündigtes Gesetzesfeld ohne numerische Rangunterdrückung (Architektur)",
  "status": "nicht umgesetzt", "entscheidung": {"stand": "vorgeschlagen", "durch": "Reviewer (Claude, Forschung J, 30.11.2026)", "hinweis": "Domains nicht freigegeben (ENT-102)"},
  "rest": "B+, Ankündigung, ein Gesetz aus geschlossener Regelstellenliste, Unterhalt, Kollaps, Zusammenstoß; J05 13/13; J02: core.19-Unterdrückung entwertet niedrigere Ränge.", "forschung": "J", "siehe": ["PROG-02", "PROG-14", "KAMPF-15"]},
 {"id": "TECH-19", "domaene": "TECH", "titel": "Historischen Domain-Regeltext core.19 im Regelabruf kennzeichnen",
  "status": "nicht umgesetzt", "entscheidung": {"stand": "vorgeschlagen", "durch": "Reviewer (Claude, Forschung J, 30.11.2026)", "hinweis": "Beobachtung, kein Fehler im heutigen Spiel"},
  "rest": "rules_text core.19 (Core v1.21 #19) liegt im BM25-Index für #system-Fragen (context.js ruleParagraphs) und beschreibt nicht geltende Domainzahlen.", "forschung": "J", "siehe": ["PROG-02"]}
]
```

## 4. Mögliche Reviewer-Ablehnung (keine Nutzerentscheidung)

```json
{"id": "ENT-195", "titel": "Universelle numerische Rangunterdrückung in Domains (core.19) und feste Freischaltleiter je Rang",
 "art": "verworfen", "entscheider": "Reviewer (Claude, Forschung J, 30.11.2026)", "gueltig": "gilt",
 "grund": "Reviewerempfehlung, keine Nutzerentscheidung: J02 zeigt, dass ×0,65 vor subtraktiver Verteidigung 39–83 % mindert und niedrigere Ränge aus B-Kämpfen nimmt (E-Beitrag gegen B 28 % → 11 %); feste Freischaltleiter widerspricht ENT-102/PROG-14 (keine Freischaltlisten).",
 "reaktivierung": "nur durch ausdrückliche Nutzerentscheidung", "siehe": ["PROG-02", "PROG-14", "ENT-102"]}
```

## 5. Nicht vorgeschlagen

Keine Statusänderung bestehender Einträge, keine Nutzerentscheidung im Namen des Nutzers, keine Kanonänderung, keine Änderung an `04`, `REGISTER.md` oder `ZUORDNUNG.md`.
