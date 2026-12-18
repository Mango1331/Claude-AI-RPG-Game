# Frontier II · Fährte

Eigenständiger Kandidat für den Gegenreview. Keine Produktfreigabe. Quellstand und Basis stehen in BUILD.txt. Der Patch enthält die aktivierte Erweiterung als Differenz zu A0 .314 einschließlich aktiver Produkttests. Zur Reproduktion in einem Checkout von `386d95cb0c2079be7e0b89f6032cd8efddfa7bde` mit erreichbarem A0-Objekt unter Linux oder einer vergleichbaren Umgebung mit Git, Python 3.12 und tar in ein neues temporäres Verzeichnis exportieren.

```sh
out=$(mktemp -d)
python3 -B avereth-engine/tools/sim/f2/pack.py "$out/candidate" 386d95cb0c2079be7e0b89f6032cd8efddfa7bde
(cd "$out/candidate" && sha256sum -c SHA256SUMS)
```

Der Export enthält Frontier-II.zip, den unkomprimierten Patch, einen aktivierten Testordner und die Prüfnachweise. UNPACKED.sha256 enthält die Vergleichssummen dieser Originaldateien. ZIP-Bytes können je nach Kompressionsbibliothek abweichen. CHANGES.txt prüft die Einzeldateien des entpackten Testordners. Das ZIP enthält die vollständige Erweiterung (über 100 MiB) und wird aus den archivierten Quellen erzeugt. Die vorliegende Summenliste SHA256SUMS prüft die Dateien **hier im Ordner**.

Für eine unabhängige Prüfung statt des Packskripts aus einem lokalen Repo mit A0-Objekt im aktuellen Ordner ein Archiv in ein neues Ziel schreiben. Das Beispiel nimmt `d` als absoluten Pfad zu diesem Belegordner.

```sh
set -eu
(cd "$d" && sha256sum -c SHA256SUMS)
out=$(mktemp -d)
git archive 10653b2d6259a4f5f8efd0e5dc161f60a11a3115 avereth-engine | tar -xf - -C "$out"
gzip -dc "$d/Frontier-II.patch.gz" > "$out/Frontier-II.patch"
(cd "$out" && git apply --whitespace=error --check Frontier-II.patch && git apply --whitespace=error Frontier-II.patch && sha256sum -c "$d/CHANGES.txt")
```

RELEASE.txt und HOST.md dokumentieren den aktivierten Export. Der isolierte Host erkennt außerhalb des Arbeitsverzeichnisses keine Git-Kennung. EQUIVALENCE.txt ist die erste Prüfung aller V-Fälle mit je einem Start. EQUIVALENCE-road.txt überprüft die drei betroffenen Reihen nach der technischen Korrektur des Laborwegs erneut. Keine persönlichen Profile oder externen Modellaufrufe.
