# Werkstatt und Nachweise

[Übersicht](README.md) · [Bearbeitbare Karten](karten/) · [Zeichenquellen](quelle/)

## Was aus welcher Quelle kommt

Bei Beginn stand `main` auf `26301049`. Die reguläre Produktlinie stand auf `bc4de733`, die UI-Studie auf `52a197ec`. Die Welterweiterung berührt ausschließlich Dokumentation und Forschungsdateien.

| Grundlage | Verwendung und Grenze |
|---|---|
| [Kanon](../../02_DESIGN_KANON.md), [ENT-409](../../ideenregister/REGISTER.md#ent-409), [ENT-410](../../ideenregister/REGISTER.md#ent-410), [Ortsgedächtnis im Produkt](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/bc4de7331ba1bf06d8bac366860411d689489c7f/avereth-engine/src/v4/place_book.js) | Eine Siedlung und ein einzelner Ort in ihr bleiben unterscheidbar. Ortsnamen und vorhandene Erinnerung dienen dem Wiederfinden. Freie Narration, Save und Revision gehen einer Kartenskizze vor. Die Zeichenquellen sind keine Ortsverwaltung. |
| [ENT-478 bis 480](../../ideenregister/REGISTER.md#ent-478), [ENT-482/483](../../ideenregister/REGISTER.md#ent-482), [Atlas](../AVERETH_WELTERWEITERUNG_PHASE_1/03_ATLAS.md) | Ebenen 1 und 2 sind fest. Die Ansicht über ein Gebiet oder einen Ort wechselt nur zur jeweils zugänglichen Ebene. Unterhalb davon verbinden sich vorbereitete und kampagneneigene Orte. Die allgemeine Kontinentansicht und die Besuchsvoraussetzung der Landeskarten bleiben erhalten. |
| [Ashbridge im Produkt](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/bc4de7331ba1bf06d8bac366860411d689489c7f/avereth-engine/content/lore.json#L387-L416) und [Mossback](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/bc4de7331ba1bf06d8bac366860411d689489c7f/avereth-engine/content/lore.json#L532-L570) | Mauerstadt am langsamen Fluss, Stein aus dem östlichen Bruch, Brücke mit geschwärztem Balken, Berührung bei der Heimkehr, Kronzoll, Gildenhalle, Gerberei, Knochenleim und Gewerbe. Start am öffentlichen Straßenrand möglich. Lagebeschreibung, Palisade, Kontrollinstanz und F/E-Bestand von Mossback bleiben bestehen. |
| [Lorebook v0.15](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/bc4de7331ba1bf06d8bac366860411d689489c7f/avereth-engine/lorebook/Avereth_World_Lore_v0.15.json) · Einträge zu Ashbridge, Duskreach, Jägerhäusern, „Ash of the Bridge“, Dominion und Court | Stadtgeschichte und Viertel bleiben offen. Ob ein Drache, ein Eid, eine hölzerne Brücke oder die Eschen am Ufer den Namen erklären, wird nicht festgelegt. Die Kulturen der Monsterreiche bieten Spielraum für die neuen Entwürfe der Landesprofile. Die Datei wird als Quelle gelesen. Ein Installationsstand des Nutzers ist damit nicht belegt. |
| [Fachplan I](../AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md) mit [03](../AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR/03_KULTUR_UND_LOREBOOK.md), [04](../AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR/04_SIEDLUNGSKARTEN.md), [05](../AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR/05_REGIONEN_UND_WEGNETZ.md), [06](../AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR/06_FUNDSTAETTEN_UND_LEGENDEN.md), [07](../AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR/07_DUNGEONS_I-P7.md) | ENT-202/213/288/289 geben Motive, Zielrichtung und Bezüge vor. Copper Kettle, Burnt Orchards, Quarrymen’s Hut, Broken Shrine und Cairn Hollow greifen ältere Vorschläge auf. Platzierung und Ausgestaltung werden hier erprobt. Howling Cleft und Scarp Hold sind auf der angenommenen Landeskarte bereits verortet. Das erteilt keine Freigabe für experimentelle Gegnerwerte, Belohnungen oder Zugangsproben. |
| [Zensus Forschung I](../AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/10_ZENSUS_NATUERLICHER_WELTINHALTE.md), [WELT-33](../../ideenregister/REGISTER.md#welt-33), [Fachplan G](../AVERETH_FACHPLAN_G_SPIELVIELFALT_UND_WELTANKER.md) | Wiederkehrende Jagd- und Wegorte rechtfertigen Platz für die Kampagne. Ein häufiger Name kann aus einem Prompt stammen. Darum wird kein ganzes Testviertel festgeschrieben. Beuteankauf und Werkstatt liegen nahe der Gilde, erzwingen aber keinen Verkaufsweg. |

Alle weiteren Namen, Quartiere, neuen Einrichtungen und Episoden sind redaktionelle Vorschläge. Der zweite GPT-Review wurde als Anregung im laufenden Nutzerauftrag behandelt. Die Entscheidungsvorlage trennt seine Auswertung von den angenommenen Ergänzungen.

## Geografische Übertragung

Die [Landesquelle](../AVERETH_WELTERWEITERUNG_PHASE_2/quelle/dusk.txt) liefert vier unverrückte Bezugspunkte. Die Umrechnung für die Karte der Mark lautet `u = (x − 1156) × 29`, `v = (y − 820) × 29`. Bei 1,25 km je Zeicheneinheit des Kontinents entsprechen 232 Einheiten der Umlandzeichnung 10 km. Geländetönung, Höhenlinien und Felszeichen interpretieren das Relief ohne berechnete Höhenmeter. Die Flussmittellinien kommen aus der angenommenen Zeichnung. Die Wege folgen den Richtungen des Landesblatts mit lokalem Spielraum für Kurven und Abzweige.

| Landesziel | x / y | Lage zu Ashbridge, gerundete Luftlinie |
|---|---|---|
| Ashbridge | 1174 / 847 | Vereinigung von Greywater und Crag Beck |
| Mossback Warrens | 1186 / 847 | 15 km östlich |
| Scarp Hold | 1200 / 844 | 33 km östlich, leicht nördlich |
| Howling Cleft | 1194 / 827 | 35 km nordöstlich |

Die Stadt ist ein zeichnerisch vergrößertes eigenes Blatt. Die Position der Brücke, die Reihenfolge der Ufer, der Zufluss aus Nordost und die sechs Ausgänge koppeln beide Karten. Die Viertel sind keine neuen Großregionen. Eine Deckung einzelner Grundrisse mit dem Stadtsymbol wäre bei diesen Maßstäben unsinnig. Die Ansicht von oben und die Vogelschau teilen die Straßen. Die zweite projiziert die Tiefenachse mit dem Faktor 0,82 und richtet Mauern und Dächer getrennt auf. Die generierten Häuser füllen die Umgebung redaktioneller Anker. Sie sind keine fest definierten Geschäfte. Die Papierstruktur übernimmt das eingebettete Korn aus Phase 2.

## Bearbeiten und prüfen

Jede SVG kann direkt in Inkscape bearbeitet werden. Die Ebenen trennen u. a. Gelände, Wasser, Bebauung, Markierungen, Schrift und Rahmen. Text bleibt editierbar, wiederkehrende Bauteile sind teilweise Symbolinstanzen. Für das Erscheinungsbild der PNGs Liberation Serif und Liberation Sans verwenden. Beim Neuzeichnen aus der Quelle werden die gleichnamigen SVGs überschrieben. Individuelle Nacharbeit in einer Kopie behalten.

- [werk.py](quelle/werk.py) enthält Palette, Kartensymbole, Papier, Rahmen und Legenden.
- [stadt.py](quelle/stadt.py) enthält die Stadtzeichnung und die beiden beispielhaften Wissensstände. [riss.py](quelle/riss.py) zeigt Varianten mit geringerer Vorbereitung.
- [umland.py](quelle/umland.py) enthält Felsvignetten, Höhenstudie, Siedlungszeichen, Lebensräume und die lokalen Wege.
- [pult.html](quelle/pult.html) und [pult.py](quelle/pult.py) verpacken die zehn SVGs als selbständige Betrachtungskopie. Erforderlich ist ein moderner Browser mit DecompressionStream. Die separat vorliegenden PNGs und SVGs funktionieren unabhängig davon.

Für einen Neuaufbau im Phase-3-Ordner benötigen die Skripte die beiden älteren Forschungsordner in ihrer bisherigen Lage, Python 3 mit GDAL/OGR, lxml, NumPy, SciPy, contourpy und Pillow, Node.js für die bestehende Geografie sowie Inkscape für die Exporte.

```bash
/usr/bin/python3 -B quelle/stadt.py
/usr/bin/python3 -B quelle/umland.py
/usr/bin/python3 -B quelle/riss.py
for f in karten/*.svg
do
  inkscape "$f" --export-png-color-mode=RGB_8 -o "${f%.svg}.png"
  inkscape "$f" -w 820 -o "vorschau/$(basename "$f" .svg).png"
done
/usr/bin/python3 -B quelle/pult.py
/usr/bin/python3 -B quelle/pruefen.py
python3 -B quelle/pulttest.py
```

[Die statische Prüfung](quelle/pruefen.py) gleicht SVG-IDs und Verweise, zehn Exporte und Vorschauen, den Inhalt der HTML-Kopie, Beschriftungen, ausgewählte verborgene Ziele und Zuwege, Flussvereinigung, Schafsfurt, Toranschlüsse und regionale Lage ab. [Der optionale Browsertest](quelle/pulttest.py) verwendet Playwright und Chromium im Offline-Modus mit 1360 × 905 und 390 × 800 Pixeln. Er prüft alle elf Auswahlmöglichkeiten für zehn Bilder, Zoom, Verschieben, Legende und die Abwesenheit externer Anfragen. Der Grundriss kommt in zwei Vergleichen vor.

Die Umgebung sperrt die direkte Navigation zu lokalen Dateiadressen in Chromium. Für die Funktionsprobe wurde derselbe HTML-Inhalt ohne Netzwerk direkt in eine leere Browserseite eingelesen. Das Öffnen per Doppelklick auf dem Rechner des Nutzers und andere Browser sind ungeprüft. Die Karten sind keine Messung realer Reisezeiten, die zwei Wissensstände kein Test des Save-Systems. Die gestalterische Abnahme bleibt beim Nutzer.
