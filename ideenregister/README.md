# Ideen- und Entscheidungsregister – Kurzanleitung

Einzige gepflegte Quelle für Ideen, Umsetzungsstand und historische Designentscheidungen. Verbindliche Regeln: [01 · Ideen- und Entscheidungsregister](../01_ARBEITSWEISE_GPT_CODEX.md#ideen-und-entscheidungsregister). Entstehung: [Konsolidierung der Forschung H](../recherche/AVERETH_276_FORSCHUNG_H_KONSOLIDIERUNG.md).

| Datei | Rolle | Bearbeiten? |
|---|---|---|
| [`register.json`](register.json) | Daten: Einträge, Entscheidungen, historische Kennungen, Quellen | **ja – nur hier** |
| [`register.py`](register.py) | Prüfung und Erzeugung | nur bei Werkzeugbedarf |
| [`REGISTER.md`](REGISTER.md) | erzeugte Detailansicht aller Einträge und Entscheidungen | nein |
| [`ZUORDNUNG.md`](ZUORDNUNG.md) | erzeugte Zuordnung von Aliasen und historischen Kennungen | nein |
| [`../04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md`](../04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md) | erzeugte kompakte Übersicht | nein |

## Befehle (aus dem Repository-Wurzelverzeichnis)

```bash
python3 -I ideenregister/register.py
```

```bash
python3 -I ideenregister/register.py --schreiben
```

Der erste Befehl prüft nur und meldet veraltete erzeugte Dateien; der zweite prüft und erzeugt `04`, `REGISTER.md` und `ZUORDNUNG.md` neu. Für die Commitprüfung der historischen Quellen braucht es die vollständige main-Historie (`git fetch --unshallow origin main`); `--ohne-git` überspringt sie.

## Einen Eintrag pflegen

1. Passenden Eintrag in `register.json` suchen (Titel, Alias oder historische Kennung; `ZUORDNUNG.md` hilft). Nur wenn die Idee fachlich eigenständig ist, einen neuen Eintrag anlegen: nächste freie Nummer der Domäne, nie eine stillgelegte Kennung.
2. Felder:
   - `status`: `umgesetzt`, `teilweise`, `nicht umgesetzt` oder `ungeklärt`. Bei `teilweise` Besitzstand und Rest nennen; bei `umgesetzt` keinen Rest (Beobachtungen in `beobachtung`).
   - `entscheidung.stand`: `beschlossen`, `gewünscht`, `vorgeschlagen`, `zur Entscheidung`, `zurückgestellt` oder `abgelehnt`; `entscheidung.durch` nennt, wer: **Nutzer** und **Kanon** sind verbindlich, „Reviewer (GPT/Claude/Codex/…)“, „Fachplan“, „Katalog“ oder „Roadmap“ sind Empfehlungen.
   - `einwaende` (Reviewer-Einwände), `spielerwunsch`, `bedingung`, `leitplanke`, `forschung` (A–H, darf sich ändern), `codebelege`, `belege` (`[Text, wurzelrelatives Ziel oder URL]`), `siehe`.
3. Verworfene, ersetzte oder festgelegte Ansätze gehören als `ENT-NN` in `entscheidungen` (`art`, `entscheider`, `gueltig`, `grund`, `reaktivierung`).
4. `python3 -I ideenregister/register.py --schreiben` ausführen und die erzeugten Dateien zusammen mit `register.json` committen.

Minimalbeispiel eines neuen Eintrags:

```json
{"id": "WELT-19", "domaene": "WELT", "titel": "Kurzbezeichnung der Idee", "status": "nicht umgesetzt",
 "entscheidung": {"stand": "gewünscht", "durch": "Nutzer (Spielerfeedback User21)", "hinweis": ""},
 "besitzstand": "", "rest": "", "beobachtung": "", "bedingung": "", "leitplanke": "", "einwaende": [], "spielerwunsch": "User21 …",
 "forschung": "B", "codebelege": [], "siehe": [], "klassifikation": "", "kennungen": [], "aliase": [],
 "belege": [["Usertest 21, Feedback", "testrun_10b/…/USER_FEEDBACK_REVIEW.md"]]}
```

Ein Registereintrag ist keine Implementierungsfreigabe.
