# Forschung C – Belegordner: NPC-Tiefe, Persönlichkeit, Beziehungen und Begleiterentwicklung

**Status: abgeschlossen (30.11.2026).** [Abschlussbericht](../AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md) · [Externe Recherche (Langfassung)](EXTERNE_RECHERCHE.md) · [Registerpflegevorschlag](REGISTERVORSCHLAG.md) ([JSON](register_vorschlag.json), [Anwendungsskript](register_vorschlag_anwenden.py)). Forschung, keine Implementierung, kein Kanon, keine Registeränderung.

Produktbasis `.276` = `d2a4ba580d5c4f5113994746bf5f48b801e61443` (isolierter Worktree). Keine Providerrequests, kein Produktwrite, keine Änderung an `experiment/211-openrouter-helper-single-runner`.

## Reproduktion

```bash
git worktree add /tmp/prod276 d2a4ba580d5c4f5113994746bf5f48b801e61443
```

```bash
ENGINE=/tmp/prod276/avereth-engine ENTPACKT=/tmp/forschung_c_entpackt bash recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN/skripte/run_experimente.sh
```

`ENTPACKT` ist ein neues leeres Verzeichnis außerhalb des Repositorys (dort werden User12-, User18- und NPC-Pilot-Originale entpackt). Zwei vollständige Durchläufe des finalen Standes am 30.11.2026 (getrennte Entpackverzeichnisse) ergaben byte-identische Ausgaben (19 Dateien).

| Experiment | Skript | Ausgabe | Frage |
|---|---|---|---|
| 01 | `skripte/exp01_kartenrekonstruktion.mjs` | `ausgaben/exp01_*.json` | Welche NPC-Informationen erreichen den Narrator je Zug (rekonstruierter Engine-Block .276, Budget 1400/800)? |
| 02 | `skripte/exp02_korpus_extraktion.py`, `exp02_zusammenfassung.py` | `ausgaben/exp02_*.json` | Wie oft werden Haltungen, Anker, Erinnerungen, Absprachen und Namenswissen in allen archivierten Eventlogs gebucht? |
| 03 | `skripte/exp03_gemeinsame_geschichte.mjs` | `ausgaben/exp03_User21_*.json` | Prototyp: deterministischer Rückblick „gemeinsame Geschichte“ und Begleiterzeile; Tokens gegenüber heute |
| 04 | `skripte/exp04_haltung_in_erinnerungen.py` | `ausgaben/exp04_haltung.json` | Steckt Haltungsinformation bereits in Erinnerungen/freien Fakten statt in `attitude`? |
| 05 | `skripte/exp05_initiative_anlaesse.mjs` | `ausgaben/exp05_*.json` | Lassen sich optionale Initiative-Anlässe deterministisch aus vorhandenen Daten ableiten? |
| 06 | `skripte/exp06_threadtext_drift.py` | `ausgaben/exp06_threadtext.json` | Überschreiben Thread-Updates Treffpunkt/Zeit persönlicher Anliegen? |
| 07 | `skripte/exp07_anker_quote.py` | `ausgaben/exp07_anker.json` | Anteil wiederkehrender NPCs mit Persönlichkeitsanker |

Nachweisgrenzen: Rekonstruktionen älterer Chats mit dem .276-Code sind eine Näherung (gefaltet ohne Fehler, aber nicht der damals gesendete Prompt). Wortlisten in 04/06 sind grobe Indikatoren. OpenRouter-Läufe teilen teilweise gespeicherte Startverläufe; 02b/07 entdoppeln dafür. Kumulative Exporte desselben Chats werden verworfen; bei persönlichen Läufen auch ein früherer Export desselben Spielstands mit mindestens halbem gemeinsamem Anfang (User18 .265 in .266).
