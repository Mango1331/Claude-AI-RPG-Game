# Avereth – Branch- und Archivstrategie

**Historische Branchbereinigung abgeschlossen am 02.12.2026; Rollenabgleich 12.12.2026.** Der damalige lokale Nutzerlauf löschte sieben historische Remote-Branches nach Sicherung und legte zehn Tags an. GPT verifizierte die damaligen drei Branches und zehn Tag-Ziele. Der anfängliche HTTP-403-Hinderungsgrund war damit erledigt. [Originalprotokoll](recherche/konsolidierung_20261202/branch_cleanup.json) · [Bericht §3](recherche/AVERETH_REPOSITORY_KONSOLIDIERUNG_UND_TESTSTRATEGIE.md#3-branches).

## Drei dauerhafte Branches

| Branch | Zweck |
|---|---|
| **`main`** | Dokumentation, Projektverwaltung, Originalarchiv (Testläufe, Forschung, Reviews) |
| **`experiment/211-openrouter-helper-single-runner`** | reguläre fortlaufende Entwicklungs- und Testlinie (A0), seit 14.12.2026 wieder aktiver Produktbranch, aktueller Stand in [03](03_AKTUELLER_PROJEKTSTAND.md) |
| **`experiment/211-scene-continuity`** | eingefrorene historische Referenz [`c2ddc780`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/c2ddc780d4c57b219f9cd7a1d134efceca7e459d); nicht bewegen |

## Genehmigte temporäre UI-Experimentphase (14.12.2026)

Nutzerentscheidung: Codex legt für die umfangreiche kreative UI-Implementierung `experiment/290-ui-stage` ab `bc4de7331ba1bf06d8bac366860411d689489c7f` an; siehe [Masterauftrag](recherche/AVERETH_UI_EXPERIMENT_MASTER_AUFTRAG.md). Die reguläre .290-Linie bleibt währenddessen unverändert. Kein automatischer Merge, keine parallelen Claude-Produktänderungen. Anlage durch Codex vorgesehen; diese Dokumentationspflege erzeugt den Branch nicht. Vor Übernahme unabhängiger Review und persönliche Test-/Übernahmeentscheidung.

**Übernahme am 15.12.2026.** Nach positivem GPT-Review und ausdrücklicher Nutzerfreigabe wurde `experiment/291-trade-stage` (`0c17b4f7`) einschließlich `experiment/290-ui-stage` (`52a197ec`) auf A0 übernommen. Beide Experimentstände bleiben als Referenz erhalten. [Stand .291 · `c1ab5d84`](recherche/AVERETH_HANDEL_291/UEBERNAHME.md)

## Weitere vorhandene Referenzbranches

**Übernahme 14.12.2026:** Auf ausdrückliche Nutzerentscheidung wurde die reguläre Linie per Fast-Forward von `851f6278268222d7be73aa454c069f900884486c` auf `d53ae6560809d10810da9ed609369e98f4ad0b34` aktualisiert (148 Commits voraus, 0 dahinter); Remote-HEAD verifiziert. Kein Force-Push, keine Historienumschreibung. Der alte Stand bleibt als Vorfahr erhalten. Der Architekturbranch bleibt auf demselben Abschlusscommit als Referenz. Die technische Konsolidierung der .289 ist mit AP0 abgeschlossen. [P03 und seine Replay-Abnahme](recherche/AVERETH_P03_KAMPFGEOMETRIE_UMSETZUNG_UND_ABNAHME.md) liegen auf der regulären Linie. Die früheren Reise-/Vergleichsexperimente sind beendet; ihre Originale und Commitreferenzen bleiben erhalten.

| Branch | Rolle |
|---|---|
| `experiment/287-architecture-simplification` | abgeschlossene Architektur-Referenz `d53ae656`; in A0 übernommen, nicht parallel weiterentwickeln |
| `experiment/285c-open-arrival` | historischer C-Pilot `a22d03a5`; nicht weiterentwickeln |
| `experiment/abc2-reise` | ABC2/OPT, letzter Experimentcommit `337acff1`; nicht als Produktdownload verwenden |
| `experiment/287-codex-step-bound-world-effects` | B3 `e4215721`, abgeschlossener Vergleich, nicht weiterentwickeln ohne Auftrag |
| `experiment/287-codex-ab-control-optimisation` | K0–K3, Abschluss K3 `ac67d8aa`, technisch geprüft, keine Gesamtübernahme. [Bericht](recherche/AVERETH_CODEX_REGULAERE_ARCHITEKTUR_KONSOLIDIERUNG.md) |
| `claude/ecstatic-tesla-y7f14h` | vorhandener Claude-Arbeits-/Dokumentationsbranch, beim Abgleich auf `383a19d4` (damaliger main); kein Produktbranch |

**Nachtrag 17.12.2026 – weitere belegte Forschungs- und Experimentreferenzen:** siehe [03](03_AKTUELLER_PROJEKTSTAND.md) für die jeweils laufende Arbeit. Die folgenden Remote-HEADs wurden live geprüft; kein Branch wird hierfür bewegt.

| Branch | Stand und Funktion |
|---|---|
| `experiment/299-living-stage` | `5f7e3048` Bühne/Atlas, in .301 integriert |
| `experiment/combat-commentary` | `9b011d93` bevorzugter Kampfkandidat; Fachplan, noch keine Integration |
| `experiment/hybrid-combat-architecture` | `c610c7bb` vorherige Kampfforschung, Referenz |
| `experiment/trade-architecture` | `e3399c5f` Handelsversuch; kein Prototypmerge empfohlen |
| `experiment/gear-research` | `0d3af7fb` Ausrüstungsforschung, keine mechanische Integration |
| `experiment/context-model-architecture` | `c1a49aee` Kontext-/Modellforschung, nur zwei Teilübernahmen auf .302 |
| `experiment/quest-architecture` | `11075d98` Questarchitektur-Referenz |
| `experiment/test-modernisierung` | `3bfbed87` Testmodernisierungs-Referenz |

Daneben existieren Claude-Arbeitsbranches; ihr lokaler Sitzungsstatus ist unbekannt. Nicht allein aus Namen oder Alter auf Löschbarkeit schließen.

Bei der damaligen Fast-Forward-Pflege vom 14.12. wurden keine weiteren Branches oder Tags bewegt, erzeugt oder gelöscht. Künftige Löschungen ausschließlich nach gesondertem Auftrag, geprüfter Sicherung und SHA-gebundener Löschung.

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

Es überschreibt keinen Tag. Es löscht erst, wenn alle Tags remote verifiziert sind, und jede Löschung ist an den erwarteten SHA gebunden. Nach dem damaligen Lauf bestanden genau die drei dauerhaften Branches. Das [Protokoll des erfolgreichen lokalen Laufs](recherche/konsolidierung_20261202/branch_cleanup.json) ist archiviert. Die Befehle sind nur noch historischer Nachweis und müssen nicht erneut ausgeführt werden.

## Grundsätze

- Vor jeder Branchlöschung ein eindeutiger, remote verifizierter Archiv-Tag `archive/heads/<branch>`; bestehende Tags nie überschreiben; keine Löschung eines inzwischen veränderten Branches.
- Keine Umschreibung der Git-Historie, keine Force-Pushes von Produkt- oder Dokumentationsständen, keine neuen dauerhaften Entwicklungsbranches ohne ausdrückliche Entscheidung. Eine riskante Alternative nur in einem lokalen Worktree oder als temporärer Commit-/Tag-Snapshot.
- Keine Test-Originale, binären Archive, Forschungsberichte oder Produktcommits löschen. Aus dem aktiven Dateibaum entfernte Bestände bleiben über unveränderliche Commits erreichbar: Engine-Dokumente, historische Tests und Abnahmelisten am Commit `920d1d7b`, die alte V3-Engine-Kopie von `main` am Commit `d5707a88`.
- Aktuelle HEADs stehen als Snapshot im [Projektstand](03_AKTUELLER_PROJEKTSTAND.md) und werden vor neuer Arbeit live geprüft.

[Dauerhafte Arbeitsregeln](01_ARBEITSWEISE_GPT_CODEX.md) · [Branchaufnahme vom 24.11. (34 Branches)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/292a4372654f027fb579bf8e338ff9d25d981da7/05_BRANCH_HISTORIE_UND_ARCHIVBEWERTUNG.md) · [Fassung vor der Konsolidierung](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/d5707a88ac8ef0fe29cbc9b34376a0b475171f1c/05_BRANCH_HISTORIE_UND_ARCHIVBEWERTUNG.md)
