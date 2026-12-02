# Avereth – Branch- und Archivstrategie

**Stand 02.12.2026 (Repository-Konsolidierung vollständig abgeschlossen).** Der lokale Nutzerlauf um 03:38 MEZ hat sieben historische Remote-Branches nach Sicherung gelöscht und zehn Tags angelegt. GPT hat die verbleibenden drei Branches und sämtliche zehn Tag-Ziele direkt auf GitHub verifiziert. Die ursprüngliche Cloud-Sitzung konnte wegen HTTP 403 keine Tags anlegen; dieser Hinderungsgrund ist durch den lokalen Lauf erledigt. Keine weitere Bereinigung beauftragt. [Originalprotokoll](recherche/konsolidierung_20261202/branch_cleanup.json) · [Bericht §3](recherche/AVERETH_REPOSITORY_KONSOLIDIERUNG_UND_TESTSTRATEGIE.md#3-branches)

## Drei dauerhafte Branches

| Branch | Zweck |
|---|---|
| **`main`** | Dokumentation, Projektverwaltung, Originalarchiv (Testläufe, Forschung, Reviews) |
| **`experiment/211-openrouter-helper-single-runner`** | einziger fortlaufender Entwicklungs- und Testbranch; Implementierungen direkt hier |
| **`experiment/211-scene-continuity`** | eingefrorene historische Referenz [`c2ddc780`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/c2ddc780d4c57b219f9cd7a1d134efceca7e459d); nicht bewegen |

## Archivierte Branches (Inventur und Abschluss 02.12.2026)

| Branch | HEAD | Eigene Commits gegenüber dem Entwicklungsbranch | Archiv-Tag |
|---|---|---|---|
| `Testrun-v1` | `06b53578` | 1 | `archive/heads/Testrun-v1` |
| `chatgpt/narrator-gm-tools-2026-10-02` | `717e2f7a` | 30 | `archive/heads/chatgpt/narrator-gm-tools-2026-10-02` |
| `claude/c-planner-prototype-2026-10-02-gpt-c666` (Produkt .200) | `0cd14806` | 0 (vollständig enthalten) | `archive/heads/claude/c-planner-prototype-2026-10-02-gpt-c666` und `archive/product-200-frozen` |
| `claude/exciting-cray-8hwydz` | `f3f86376` | 0 gegenüber `main` (vollständig in `main`) | `archive/heads/claude/exciting-cray-8hwydz` |
| `claude/pulse-package-a` | `60682c84` | 1 | `archive/heads/claude/pulse-package-a` |
| `experiment/architecture-prototype-201` | `80d5fcb8` | 1 | `archive/heads/experiment/architecture-prototype-201` |
| `experiment/dynamic-gm-model` | `d8baa91f` | 12 | `archive/heads/experiment/dynamic-gm-model` |

Zusätzliche Sicherungstags der Ausgangsstände: `archive/pre-consolidation-20261202/main` → `d5707a88`, `archive/pre-consolidation-20261202/dev` → `920d1d7b`. Den letzteren Stand sichern dauerhaft auch der Verlauf des Entwicklungsbranches und die Verweise auf den Commit.

## Ausführung (historischer Nachweis; bereits abgeschlossen)

```bash
node tools/maintenance/prune_remote_branches.mjs
```

```bash
node tools/maintenance/prune_remote_branches.mjs --apply --log branch_cleanup.json
```

Der erste Aufruf ist ein Dry Run; er prüft und ändert nichts. Das Werkzeug (Node-Port des früheren PowerShell-Skripts) bricht ab, wenn:

- die Remote-Branchliste von der Inventur abweicht;
- ein zu löschender Branch nicht mehr auf dem erwarteten SHA steht;
- ein vorhandener Tag anders zeigt.

Es überschreibt keinen Tag. Es löscht erst, wenn alle Tags remote verifiziert sind, und jede Löschung ist an den erwarteten SHA gebunden. Danach bestehen genau die drei dauerhaften Branches. Das [Protokoll des erfolgreichen lokalen Laufs](recherche/konsolidierung_20261202/branch_cleanup.json) ist archiviert. Die Befehle sind nur noch historischer Nachweis und müssen nicht erneut ausgeführt werden.

## Grundsätze

- Vor jeder Branchlöschung ein eindeutiger, remote verifizierter Archiv-Tag `archive/heads/<branch>`; bestehende Tags nie überschreiben; keine Löschung eines inzwischen veränderten Branches.
- Keine Umschreibung der Git-Historie, keine Force-Pushes von Produkt- oder Dokumentationsständen, keine dauerhaften neuen Entwicklungsbranches. Eine riskante Alternative nur in einem lokalen Worktree oder als temporärer Commit-/Tag-Snapshot.
- Keine Test-Originale, binären Archive, Forschungsberichte oder Produktcommits löschen. Aus dem aktiven Dateibaum entfernte Bestände bleiben über unveränderliche Commits erreichbar: Engine-Dokumente, historische Tests und Abnahmelisten am Commit `920d1d7b`, die alte V3-Engine-Kopie von `main` am Commit `d5707a88`.
- Aktuelle HEADs stehen als Snapshot im [Projektstand](03_AKTUELLER_PROJEKTSTAND.md) und werden vor neuer Arbeit live geprüft.

[Dauerhafte Arbeitsregeln](01_ARBEITSWEISE_GPT_CODEX.md) · [Branchaufnahme vom 24.11. (34 Branches)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/292a4372654f027fb579bf8e338ff9d25d981da7/05_BRANCH_HISTORIE_UND_ARCHIVBEWERTUNG.md) · [Fassung vor der Konsolidierung](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/d5707a88ac8ef0fe29cbc9b34376a0b475171f1c/05_BRANCH_HISTORIE_UND_ARCHIVBEWERTUNG.md)
