# Avereth · Labor für Ausrüstungsforschung

**18.12.2026 · [Fachplan I + II auf Basis von A0 .308](09_FACHPLAN.md) · [Prüfauftrag an GPT](10_GPT_GEGENREVIEW_AUFTRAG.md)**

Nur die Dokumentation wurde fortgeführt. Das ursprüngliche Labor und seine Ergebnisse bleiben auf dem früheren Stand.

Experiment auf A0 .302 bei `8a79798bb7c0203bcf61bc8af0b1c000827ff5e0`. Ausschließlich Entwürfe. Der Spielcode bleibt unverändert. Kein LLM, keine Installation und kein Zugriff auf Chats. Die [veröffentlichte Sichtung und die Berichte](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/main/recherche/AVERETH_AUSRUESTUNGSFORSCHUNG) liegen auf main.

## Bedienproben

Die drei HTML-Dateien sind vollständige Offline-Einstiege mit gemeinsamem Katalog und Navigation. Lokal öffnen. Die eingebetteten Figuren stammen aus dem Bühnenrenderer, dazu kommen drei Kulissen und die drei Schriften mit Lizenztexten im HTML. Die Gegenstandssymbole entstehen in art.js.

- [Anprobe](Anprobe.html) · Vor dem Wechsel den Feindkontakt lösen und wiederherstellen, dann 9/10 vorbelegen. Ein aktiver Bonus wird teilweise verdrängt. Ein Vergleich wird nur im Speicher dieser Seite gehalten.
- [Überfahrt](Ueberfahrt.html) · Drei getrennte Fundwege. „Im Atelier vergleichen“ verändert nur die Vorschau.
- [Rangprobe](Rangprobe.html) · Das gleiche Stück in vier Modellen ansehen. Unter „Auftrag“ Tauglas und eine Reihenfolge von Zaubern wählen. Vergleiche fünf Arcane Bolts bei 40 MP mit elf Flame Lances bei 165 MP.

A prüft vorhandene Effektformen. B und C sind Textentwürfe. Die Vergleichsrechnung enthält nur ATK, MATK, DEF, MDEF und deren aktive A-Zuschläge. Keine aktive Kampfmechanik, Besitzbuchung oder echte Ausrüstungsintegration.

## Nachvollziehen

Im Ordner labor/gear auf diesem Branch mit Node 24, Python 3 und Pandoc. Für die Bedienprobe zusätzlich Playwright für Python und Chromium. Als Ziel einen **leeren Ausgabeordner mit Kopien der fünf Kapitel 01–05** aus dem Forschungsordner auf main vorbereiten. Der Bau ersetzt nur die HTML-Ausgaben und die beiden erzeugten Kataloge. Kein Netz nötig.

```sh
node probe.mjs
python3 bauen.py /pfad/zur/ausgabe
python3 sichttest.py /pfad/zur/ausgabe/Sichtung.html
```

Die beiden PSV-Dateien enthalten je Zeile die mit einem senkrechten Strich getrennten Autorenfelder. probe.mjs liest sie, prüft die Referenzen und ruft die unveränderten Funktionen aus A0 auf. Mit --export liefert es die geprüften Grundprofile, Wirkungen und statischen Figuren für bauen.py. Die drei HTML-Versionen öffnen jeweils einen anderen Bereich des gleichen Lesekatalogs. Der Test lädt die Inhalte direkt in den Offline-Browser, sperrt Netzzugriff und prüft auf ungewollte externe Requests.

Vor einer Übernahme sind insbesondere die Gegenproben im Kapitel 05, die Ergebnisse der parallelen Arbeiten, ein unabhängiger Review und die ausdrückliche Nutzerentscheidung offen.
