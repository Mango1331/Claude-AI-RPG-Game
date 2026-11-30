# Forschung H – Belegordner

Belege zum Bericht [Forschung H: Ideen- und Entscheidungsinventur](../AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR.md). Status: Forschung, keine Freigabe und keine Kanonänderung.

| Datei | Inhalt |
|---|---|
| [ZUORDNUNG.md](ZUORDNUNG.md) | Alle historischen Kennungen mit ihrem kanonischen Eintrag, Status, offenem Rest und Belegen; automatisch erzeugt |
| [inventar.json](inventar.json) | Maschinenlesbares Register: Quellen (Commit + Pfad), historische Kennungen, kanonische Einträge `H-…`, Entscheidungsgedächtnis `V-…` |
| [pruefe_inventar.py](pruefe_inventar.py) | Prüfer und Generator: jede Kennung genau einmal zugeordnet, Status aus dem Vokabular, offener Rest benannt, Belege vorhanden, Quell-Commits und Pfade auflösbar; erzeugt `ZUORDNUNG.md`; prüft auf Wunsch Links eines Berichts |
| [VORSCHLAG_04_IDEENKATALOG.md](VORSCHLAG_04_IDEENKATALOG.md) | Einbaufertiger, nicht angewendeter Ersatz für den 04-Abschnitt „Historische Ideen und Entscheidungsgedächtnis“, aus dem Register erzeugt |
| [codebelege.sh](codebelege.sh) | 22 reproduzierbare Codeprüfungen per `git grep` am Produktcommit `d2a4ba58` (.276), ohne Checkout |
| [codebelege_ausgabe.md](codebelege_ausgabe.md) | Ausgabe des Codebelegskripts |

## Reproduktion

Aus dem Repository-Wurzelverzeichnis, mit vollständiger Historie von `main` und dem Produktcommit:

```bash
git fetch origin main experiment/211-openrouter-helper-single-runner
```

```bash
python3 -I recherche/AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/pruefe_inventar.py --bericht recherche/AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR.md recherche/AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/ZUORDNUNG.md recherche/AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/VORSCHLAG_04_IDEENKATALOG.md
```

```bash
bash recherche/AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/codebelege.sh
```

## Grenzen

- Die ursprünglichen 141 Einzelpunkte stehen nicht in Git, nur ihr thematischer Index (Quellenhinweis im Archiv vom 27.10.). Zugeordnet sind daher die erhaltenen Stichworte, nicht Einzelnummern (Ausnahme #71).
- Spielerwünsche stammen aus den Originalrückmeldungen User01–User20 (nicht aus Reviews).
- Statusangaben aus Fachplänen und Berichten wurden mit drei Leseagenten extrahiert und für alle als „umgesetzt“ oder „ungeklärt“ geführten Kernpunkte am Code oder an Abnahmen nachgeprüft. Nicht jede Restzeile eines Fachplans ist einzeln am Code verifiziert; solche Reste tragen den Dokumentstatus.
- Keine Produktänderung, kein Providerrequest, keine Laufzeittests. Das Register beschreibt .276, nicht spätere Builds.
