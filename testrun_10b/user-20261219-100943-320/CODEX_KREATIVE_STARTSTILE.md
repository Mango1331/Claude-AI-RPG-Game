# Avereth · Sechs Wege aus Glassmere

[Auftrag](AUFTRAG_CODEX_KREATIVE_STARTSTILE.md) · [U38](REVIEW.md) · [Kits](STARTSTILE_CODEX/kits.json) · [Baukasten](STARTSTILE_CODEX/skills.json)

**Technischer Zwischenstand vom 19.12.2026** · Isolierter Offline-Entwurf auf A0 .320 `b2b42a16`. Die erste Probe mit 86 Paaren wurde an den Zwischenstand U38 P1 angepasst. Dessen zwei zusätzlich geteilte Feldtechniken ergeben 97 Paarwahlen. Alle 37 Poolpositionen ließen sich in der Laborprobe spielen. [Datenexport](STARTSTILE_CODEX/content.json) und [Messwerte](STARTSTILE_CODEX/results.json) sind reproduzierbar. Die abschließende Empfehlung folgt. Keine Produktänderung oder Freigabe.

## Was aus der Recherche übrig bleibt

Öffentlich gelesene Regel- und Entwicklerseiten, Abruf 19.12.2026. Übernommen werden Entscheidungsfragen. Zahlen, Formulierungen und Techniken stammen aus dem Avereth-Entwurf.

| Quelle und Beobachtung | Übertragung |
|---|---|
| [Pathfinder 2e · Raise a Shield](https://2e.aonprd.com/Actions.aspx?ID=2316) bindet das aktive Verteidigungsfenster an einen getragenen Schild und eine Aktion. | Bell Catch kostet einen Angriff. Wann lohnt es sich, die Magie des Gegners abzufangen und die eigene Antwort vorzubereiten? Der Schild selbst bleibt normale Ausrüstung. |
| [Pathfinder 2e · Step](https://2e.aonprd.com/Actions.aspx?ID=2304) gibt einer kleinen gezielten Bewegung einen anderen Nutzen als dem schnellsten Weg. | Wake Cut trifft vor dem Kontakt. Ein Schritt zurück hält die eigene Linie offen. Die vorhandenen Bänder genügen, ohne neue Reaktionsangriffe oder ein Raster. |
| [D&D Free Rules · Rogue, Cunning Action](https://www.dndbeyond.com/sources/dnd/free-rules/character-classes) macht die Verwendung der Nebenaktion zum Teil des Klassenrhythmus. | Evasive Step konkurriert beim Bogenschützen mit Nachladen und Ziehen. Der Dolch kann einen ganzen Zug in einen besseren Winkel investieren. Keiner der Schritte setzt die Gegnerwahrnehmung zurück. |
| [D&D Free Rules · Weapon Mastery, Charakterklassen](https://www.dndbeyond.com/sources/dnd/free-rules/character-classes) koppelt die verfügbaren Techniken an die geführte Waffe und erlaubt spätere Neuorientierung. | Die Startwahl bestimmt das erste Werkzeug. Ein späterer Tausch lässt Können bestehen und prüft die Voraussetzungen vor der nächsten Anwendung. |
| [Final Fantasy XIV · Red Mage, Dualcast](https://na.finalfantasyxiv.com/jobguide/redmage/) verändert nach einer Aktion das Zeitfenster der Folgeaktion. | Blind Angle und Bell Catch legen genau einen Angriff vor. Das Risiko besteht darin, das Fenster durch Bewegung, Heilung oder fehlende Reichweite zu verlieren. Keine zweite Gratisaktion. |
| [Final Fantasy XIV · Black Mage, Ley Lines](https://na.finalfantasyxiv.com/jobguide/blackmage/) gibt der Position eines Magiers einen Preis. | Die Buchmagie erkauft eine geschützte Positionsänderung mit dem laufenden Angriff. Der Stab nimmt die kurze Distanz für sofortige Wirkung in Kauf. Kein neues Bodenobjekt, keine zweite Manaleiste. |

## Reproduktion

Vom Repository-Stamm mit beiden Git-Objekten und Node 24 (geprüft mit 24.22). Die beiden `git archive`-Aufrufe exportieren unveränderte Snapshots in ein neues temporäres Verzeichnis. Keine Installation oder Branchumschaltung.

```bash
lab=testrun_10b/user-20261219-100943-320/STARTSTILE_CODEX
tmpdir=$(mktemp -d)
mkdir "$tmpdir/base" "$tmpdir/p1"
git archive b2b42a164781b8c5340970d1a177d211721b8572 avereth-engine | tar -xf - -C "$tmpdir/base"
git archive 7e836165695572edde8c434e303f977e766d407c avereth-engine | tar -xf - -C "$tmpdir/p1"
node "$lab/probe.mjs" "$tmpdir/base/avereth-engine" "$tmpdir/p1/avereth-engine" --verify
```

[probe.mjs](STARTSTILE_CODEX/probe.mjs) vergleicht den generierten Export mit `content.json` und bei `--verify` jeden Ergebniswert mit `results.json`. Ohne Schalter kommen die Daten auf stdout. Ohne zweiten Enginepfad entfällt die P1-Prüfung. [export.mjs](STARTSTILE_CODEX/export.mjs) gibt mit dem ersten Enginepfad den Content auf stdout aus. Kein Provider, kein ST, kein Dateischreiben durch den Lauf.
