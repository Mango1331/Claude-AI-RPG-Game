# Avereth .287 · Reguläre Architektur und konsolidierter Kandidat

[Entwicklungs- und Vergleichsbericht](../../recherche/AVERETH_CODEX_REGULAERE_ARCHITEKTUR_KONSOLIDIERUNG.md) · [Kampagnenübersicht](auswertung/tables/kampagnen.tsv) · [Schlussabrechnung](auswertung/schlussabrechnung.json)

**Nutzerseitig gesicherter Zwischenstand.** Vier einzelne Arme, 29 Eingaben, keine gespielten Partner desselben Seeds. K0 `2d12cdd2` ist technisch abgenommen. [Übergabe mit Prüfschritten und offenen Paaren](auswertung/abschluss/UEBERGABE.md)

Jeder Kampagnenordner enthält den vollständigen Chat, Eventexport, Spielmodell- und Testspielerkommunikation, Fehlversuche, Kostenprotokoll, Digest und Einzelmessungen. Das Manifest enthält die SHA des Produktstands und die SHA-256-Prüfsummen für die gespeicherten und unkomprimierten Dateien. Das Gesamtarchiv lässt sich im ausgecheckten Ordner mit `sha256sum -c MANIFEST.sha256` prüfen. XZ-Dateien lassen sich beispielsweise mit `xz -dc` lesen.

| Verzeichnis | Nachweis |
|---|---|
| [kampagnen](kampagnen/) | Originalverläufe auf festem Produktstand |
| [auswertung](auswertung/) | Vorabplan, Erst- und Zweitlesungen, Zuordnung nach Festschreibung, Spielbarkeit und paarweise gleich lange Ausschnitte |
| [technik](technik/) | Entwicklung und Schutzproben, gezielte Originalreproduktionen, Einzelbewertung der Replay-Differenzen, isolierter SillyTavern |
| [messung](messung/) | Kosten aller Versuche, Transportfehler und feste Providerroute |
| [werkzeuge](werkzeuge/) | Eingesetzter Runner, Kostenwächter, Fold-, Bewertungs- und Auswertungsskripte |
