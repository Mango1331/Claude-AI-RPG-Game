# Avereth · Spielbühne III

15.12.2026 · [Paketstand `b27ca6c6`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/b27ca6c688d962d7d7fad643cbfb4ee66149d534/avereth-engine) · [Diff ab Runde II](https://github.com/Mango1331/Claude-AI-RPG-Game/compare/f3e7d6c534975ed05835bb2e0086e462f1a9099a...b27ca6c688d962d7d7fad643cbfb4ee66149d534) · [Gegenprüfung User33](../../testrun_10b/user-20261215-024428-290/CODEX_GEGENREVIEW.md)

**Die größte sichtbare Änderung liegt zwischen zwei Eingaben.** In [M15](filme/M15.mp4) bleibt Alaric von der Auswahl bis zum Fall des Wolfs derselbe Magier. In [M29](filme/M29.mp4) trifft eine zusammenhängende Welle drei Goblins. Auf dem [Rückweg zur Gilde](filme/M17.mp4) läuft er während der Verarbeitung durch die Landschaft. Die Tür öffnet erst, wenn die Ankunft feststeht.

[Filmarchiv und Bildvergleiche](GALERIE.md) · [72 lokale Proben](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cedc7aef047655cba55b608a4596893874ba9ac7/recherche/AVERETH_UI_EXPERIMENT_III/pruefstand/index.html) · [Fähigkeiten und Baukasten](ANIMATIONEN.md) · [Technische Ergebnisse](#abnahme) · [Offene Punkte](#grenzen)

![Alaric löst die Lanze im Steinbruch](bilder/M15.jpg)

## Installation

[Installationspaket herunterladen](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cedc7aef047655cba55b608a4596893874ba9ac7/recherche/AVERETH_UI_EXPERIMENT_III/pakete/Avereth-UI-290-III.zip) · [Separater Medienkatalog](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cedc7aef047655cba55b608a4596893874ba9ac7/recherche/AVERETH_UI_EXPERIMENT_III/pakete/Avereth-III-Medien.zip) · [Prüfsummen und Wiederherstellung](#herkunft-und-wiederherstellung)

Auf der GitHub-Dateiseite lädt **Download raw file** das Archiv. Für das Spiel genügt das Installationspaket.

**Von Bühne I oder II.** ST beenden. Den alten Ordner `avereth-engine` außerhalb der Erweiterungen sichern. Den vollständigen gleichnamigen Ordner aus `Avereth-UI-290-III.zip` an seine Stelle unter `SillyTavern/data/<Benutzer>/extensions/` setzen. Die `manifest.json` liegt direkt darin. ST neu starten und den Browser mit Strg + Umschalt + R neu laden. Karte, Preset, Weltinfo, persönliche Hintergründe, Musik und Chats können bleiben. Das optionale Medienarchiv ist zum Anschauen und Anhören gedacht.

**Neue Einrichtung.** Die ZIP enthält in `Import` die Weltinfo, das Chat-Completion-Preset und die V4-Karte. `START-HIER.md` führt durch den Import und die Zuordnung des Lorebooks. Das Paket enthält weder ST noch Zugangsdaten. Für das eigentliche Spiel ist eine eigene Modellverbindung erforderlich. Die Spielproben laufen unabhängig davon.

**Im Spiel.** Über der Eingabe **✦ Bühne** wählen. Über **⚙** Kulissen, Bewegung, Kampfregie und Tempo einstellen. Für den ersten Vergleich empfehle ich **Figuren · Choreografie** bei **1×**. Eine frühere Vorliebe für Spektakel oder eine andere Geschwindigkeit kann im Browser noch gespeichert sein. Unter **♫** die Effekte separat anhören, regeln oder stummschalten. Falls die persönliche Medienbibliothek bevorzugt wird, stehen zwei Modi für eigene ST-Bilder zur Verfügung. **ST** führt zurück zur klassischen Ansicht.

**Nur ansehen.** `Avereth-III-Spielproben.zip` vollständig entpacken und `index.html` öffnen. Oben rechts liegt der interaktive Prüfstand. `Avereth-III-Medien.zip` besitzt einen eigenen [Bild- und Tonkatalog](bilder/medien.jpg). Browser mit gesperrtem lokalen Dateiaufruf können die Inhalte [lokal über HTTP](GALERIE.md) laden.

## Stand und Belege

Beim Einstieg zeigten die Remotes auf [main `79804965`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/79804965f2cc9676b2473074e1adecd0b54875e8), [Bühne `f3e7d6c5`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/f3e7d6c534975ed05835bb2e0086e462f1a9099a) und [regulär `bc4de733`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/bc4de7331ba1bf06d8bac366860411d689489c7f). Gegenüber [Paket II](../AVERETH_UI_EXPERIMENT_II/README.md) enthielt der damalige Bühnenkopf nur eine Präzisierung der Navigationsprobe. Das [Quellenmanifest](../../testrun_10b/user-20261215-024428-290/MANIFEST.md) ordnet die persönliche Probe `4b246b8f` zu. Aus dem Export allein lässt sich der lokale Installationsstand nicht kryptografisch belegen.

Die [unabhängige Prüfung](../../testrun_10b/user-20261215-024428-290/CODEX_GEGENREVIEW.md) gleicht das persönliche Feedback, den [GPT-Befund](../../testrun_10b/user-20261215-024428-290/REVIEW.md), die aktive JSONL, den separaten Ereignisexport und die Darstellung im Programm ab. 83 Nachrichten, 41 Eingaben, 68 nicht leere Ereignislisten, 654 übereinstimmende Ereignisse. Wichtige Unterschiede für die Umsetzung sind PULSE mit tatsächlicher Ankunft in M18, der Eliterang des Chief in M59, der Richtwert der Trophäe und die erst späteren Einnahmen in M75 und M81. Für eine echte Bossauszeichnung ergänzt s10 die persönliche Probe.

Die sechs Fachaufträge betrafen Schauplätze und Reise, Figuren, Ton und Lichteffekte, Atlas und Fähigkeitsabläufe, Bedienung und Auszeichnungen sowie Gildenwissen und unabhängige Filmprüfung. Die gemeinsame Integration verband sie mit den vorhandenen Hostereignissen. Alle 34 Produktcommits von Runde III wurden auf `experiment/290-ui-stage` gesichert. Elf gehören zu A, 23 zu B einschließlich Aufnahme und Prüfstand. Die [Vorgaben dieser Runde](../../02_DESIGN_KANON.md#9-ui-und-technische-komfortprinzipien) sind im [Ideenregister](../../ideenregister/REGISTER.md#ui-31) als ENT-473 bis ENT-475 verknüpft. Keine Übernahme in die reguläre Linie.

## A · Medien und Komfort

Abschluss von A auf [`2b7bbe6f`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/2b7bbe6f/avereth-engine). [Bedienung](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/b27ca6c688d962d7d7fad643cbfb4ee66149d534/avereth-engine/docs/BUEHNE_III_A.md) · [Zuordnung aller 34 Kulissen](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/b27ca6c688d962d7d7fad643cbfb4ee66149d534/avereth-engine/docs/KULISSEN_III.md)

**Bild.** Das neue Standardpaket deckt Wege, Landschaften, Stadt, Viertel, Markt, Gilde, bewohnte Räume, mehrere Dungeonarten, Eingänge und besondere Räume ab. 34 einzelne WebP-Bilder zu 1536 × 1024 ersetzen in dieser Darstellung den starken Ausschnitt aus kleinen Kacheln. Bei breiten Fenstern ergänzen weich auslaufende Ränder die begrenzte scharfe Ebene. Eigene Bilder können mit begrenztem Beschnitt oder vollständig erscheinen. Das Paket schreibt nichts in persönliche ST-Medienordner. Die Zuordnung nutzt bekannte Orte und Tageszeit. Ein besonderer Gegnerraum braucht einen erkennbaren Anlass.

![Die 34 Kulissen](bilder/Kulissen-III.jpg)

**Besetzung.** 18 neue gegliederte Kreaturenmotive, darunter Palisade Chief, Moss Shaman, Glimmer Queen, Gallery Warden und Ossuary Lord. Zwei weitere Bildtafeln ergänzen acht Stadtfiguren und acht Tiere. Die separate Schattenrisswahl entfällt. Bekannte Spezies und belegte Angriffe gehen vor bloßen Rollenwörtern. M28 zeigt deshalb Goblin Scouts mit Speer, Messer, Messer. In M42 ist die Reihenfolge Messer, Messer, Speer. Der Chief führt eine Axt. Unbekannte Ausrüstung wird weder aus Beute noch aus dem Besitz anderer Figuren hergeleitet.

**Ton.** 46 eigens synthetisierte Klänge in einer lokalen WAV-Bank, Mono, 32 kHz, 16 Bit. Magie, Bewegungen, unterschiedliche Waffen, Treffer, Abwehr, Tore, Quests, Handel, Siege und Entwicklung haben kurze eigene Einsätze. Die erste Bediengeste gibt Audio frei. Effekte starten bei 45 von 100. Musik, Umgebung und Effekte haben getrennte Regler. Ein Flächentreffer vervielfacht den Klang nicht pro Ziel. Ein später eintreffender Ladevorgang darf keinen veralteten Einsatz nachholen. [Klangaufbau im Produkt](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/b27ca6c688d962d7d7fad643cbfb4ee66149d534/avereth-engine/tools/media/build_sfx.py)

**Bedienung.** Registrierung, Annahme, gewöhnliche Übergabe und Umsatz bekommen kleine Quittungen. Siege, Stufen, Klassen- und Fähigkeitsentwicklung, Elite-, Boss- und Sonderbeute bekommen eine große Tafel. Beide bleiben bis zum Schließen, Buchsprung oder einer passenden Ablösung. Andere Bereiche bleiben bedienbar. „Punkte verteilen“ übernimmt die geprüfte Vorschau mit einem ausdrücklichen Klick. Revisionsprüfung, Restpunkte, Zurücksetzen und Schutz vor Doppelsenden bleiben. Ohne aktiven Auftrag verschwindet die Questkarte außerhalb der Gilde. Die Wahl der Bühnenansicht wird pro geeigneter Kampagne lokal gemerkt.

**Wege und Karte.** Im Bühnenmodus entfallen die doppelten alten Angriffs- und Zielwahlen sowie der bisherige Reiter „Wege und Ziele“. Bis zu vier direkte Wege, Schleichen und **Alle Wege** führen zum vorhandenen Entwurf. Die vollständige Liste unter **Atlas → Wege** enthält auch Tor, Eintritt, Weitergehen, Abstieg, Ausgang, Rückweg und kombinierte Ausreise. Der Ortsbaum springt vom Dungeon direkt zur bekannten Gildenhalle. Erst die Reisewahl legt einen Entwurf an. Der klassische Eingabeweg bleibt erhalten.

Die neue Spielkarte ordnet eigene SVG-Zeichnungen und bereits vorhandene Marker in lesbareren Gruppen an. Nach der ersten leeren Stadtansicht und einem zweiten Versuch mit überlappenden Dächern entstanden kleinere Häuserblöcke. Der graue Hintergrund an den Markern verschwand im isolierten ST. Die gestrichelten Linien zeigen vergangene Stationen, keine neu erschlossenen Wege. Weitere Stile und die Zoomwahl bleiben erhalten. Die feste Kontinentkarte mit Stadtvierteln und Händlern bleibt ein [künftiger Wunsch](../../ideenregister/REGISTER.md#welt-33).

**Gilde.** M7, M9, M19, M23 und M65 aus frischen Kopien bis zur jeweiligen Vorgängernachricht erneut gewählt. Jeweils identische Ereignislisten, null Modellaufrufe und fehlerfreies Neuladen. M18 und M64 zeigen bereits gemeinsame Erlebnisse. Eine konkrete Lücke ließ sich in M25 und bei einer ergänzenden Frage auf dem Stand M64 nachstellen. Die 170 Zeichen der Kurzkarte endeten im alten Wolfsauftrag. Bei tatsächlicher Kürzung und vorheriger gemeinsamer Abgabe hat nun die aktive, selbst bezeugte Annahme beim anwesenden Gildenpersonal Vorrang. Nur die eine Wissenszeile änderte sich. M11, M17, M63 und M69 blieben bytegleich. Keine weitere Notiz, kein neues Ereignis, keine Änderung der Kartengrenzen. Ob ein neues Modell das Wissen aufgreift, ist offen.

## B · Animation

**Von der Auswahl bis zum Ergebnis.** Die normale Szene, die Zielwahl, die laufende Begegnung und die Ergebnisfolge verwenden gemeinsame Figuren und gemessene Fußpunkte. Die Bühne hält die gewählte Aufstellung beim Senden, übernimmt sie für die Kamerafahrt und gibt sie nach der letzten Aktion zurück. Diese Übergabe funktioniert auch bei einem Hinterhalt ohne dauerhaften Kampfzustand. Beim Übergang vom Treffer in den Fall bleiben die Gelenkwinkel erhalten. Die drei Regieeinstellungen nutzen dieselben Ergebnisse. Die neue Voreinstellung kombiniert die ausgearbeiteten Figuren mit den Licht- und Bewegungsspuren.

**Bewegung.** Zwei Gelenksegmente pro Gliedmaße, Fußwechsel, Blick, Lidschlag und nachlaufende Stoffe tragen die menschlichen Figuren. Der Wolf läuft vierbeinig, der Kristallkäfer wechselt Dreibeingruppen, Schleim federt, Geister schweben. Die [Bildfolge der Welle](bilder/iii-b-ensemble.png) zeigt das Ausholen ohne die Lichtschicht. Der [Vergleich der Zauber](bilder/Zaubervergleich.jpg) erklärt die Wahl einer gemeinsamen Front. Weitere Korrekturen betreffen den Platz vor der Stabspitze, die Länge des Feuerschweifs und das verzögerte Einblenden der HP-Karten.

**Alle aktiven Techniken.** Das aktive Ruleset 2 ersetzt Teile der historischen Klassenlisten. Die [vollständige Zuordnung](ANIMATIONEN.md) nennt für jede der 18 Wahlfähigkeiten und jeden der drei Basisangriffe Geste, Form, Ton und Zeiten. Dazu kommen waffenabhängige Angriffe, Schritt, Sprint, Abwehr, Ausweichen und bestätigte Absorption. Bei wiederholten Treffern bleibt der Kostenabzug einmalig. Die optische Reaktion folgt jeder tatsächlich gebuchten HP-Stufe. Ein Flächenangriff hat eine Freisetzung und genau die sichtbaren betroffenen Ziele.

**Künftige Fähigkeiten.** Ein festes Rezept hat Vorrang. Ansonsten kombinieren die vorhandenen strukturierten Angaben unter anderem Schadensart, Effektarten, Reichweite, Aspekte und Komplexität mit der tatsächlichen Ereignisfolge. So werden Geste, Form, Farbe, Größe, zeitlicher Verlauf, Trefferbild und Klang gewählt. Als letzte Stufe dienen die sichtbare Waffe, eine neutrale Bewegung oder die Ruhepose. Ember Seed, Frost Arc, Twin Needles und Storm Shell prüfen Feuerprojektil, Eisfläche, zwei Treffer und Barriere über echte Testkämpfe. Es wurden keine dieser Fähigkeiten zum Spielkatalog hinzugefügt.

**Tempo.** Für 15 Originalfolgen aus User32 und User33 wächst die geplante Spielzeit bei 1× von 95,17 auf 164,30 s. Das sind 73 % mehr. Bei 2× dauern sie zusammen 82,15 s, rund 14 % weniger als früher bei 1×. Die Zahl der Bewegungen, Vorbereitung, Flug, Einschlag, Rückstoß und Fall bestimmen den einzelnen Ablauf. 3×, reduzierte Bewegung, Aus und Überspringen bleiben verfügbar. Die Engine wartet auf keine Mindestdauer.

**Reise und Übergänge.** Ein akzeptierter Reiseauftrag kann während der Erzählung eine eigene Szene öffnen. Das bekannte Ziel bleibt lesbar, die Erzählung in der Lesespalte erreichbar. Alaric läuft auf einer eigenen Bodenebene vor wechselnden Bildern mit separaten Ebenen für Böschung, Arkaden, Randsteine, Licht und Staub. Für Schleichen, Innenwege, Treppen, Rückkehr und Torwechsel gibt es eigene Bewegungen. Die Bestätigung aus dem Weltabgleich entscheidet über Ankunft, tatsächlichen Zwischenhalt oder Verbleib. Die [Sichtproben](GALERIE.md) enthalten beide PULSE-Fälle, den langen Weg, die verworfene reine Kamerafahrt und die letzte Korrektur des Reisebeginns.

**Warten und Handeln.** In der gewöhnlichen Verarbeitung schreiben Feder und Lichtspur mit der gemeldeten Phase weiter. Es gibt keine geschätzte Wartezeit. Für die Theke müssen ein eindeutiger abgeschlossener Handel, sichtbare Beteiligte und passende Warenbewegungen vorliegen. Münzen und Goldton benötigen die echte Zahlung. Anfragen, Dienste oder uneindeutige Zuordnungen bleiben bei der gewöhnlichen Zwischenphase. Die Übergabe folgt der Quittung bei 1× um etwa 1,33 s. Bei Ablösung fällt der späte Ton aus.

**Auszeichnungen.** Nach der letzten Kampfphase folgen Siegespose, Siegel, Lichter und gegebenenfalls Banner, Stufenfolge und das besondere Stück. Das vollständige Ergebnis bleibt lesbar. M33 zeigt 3, 4 und 5. M59 zeigt die Elitebeute, s10 den Ossuary Lord. Kleine Karten lassen die Münzen knapp ansteigen. Das Schließziel bleibt während der Ausblendung der Theke fest.

**Abbruch und Beleggrenze.** Die Zwischenphase gehört zum konkreten Chat, zur Eingabenachricht und ihrem bestätigten Stand. Ein bloßes Wiederlesen startet keine frühere Geräuschfolge. Abbruch, Überarbeitung, Swipe, Regenerate, Neuladen und Wechsel setzen laufende Darstellung und Ton zurück. Eine ungültige oder veraltete Antwort kann keine Ankunft nachholen. Die Anzeige bucht weder Wege noch Treffer oder Erträge. Kampfwerte, Preise, XP, Beute, Regel- und Speicherformate bleiben unverändert.

## Abnahme

Die Abnahme trennt die komplette Produktprüfung von der letzten kleinen Bildkorrektur. `npm run test:release` lief auf dem festgehaltenen [`c1bc9d5c`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/c1bc9d5c4f45a560f46513f87049e2ffd14f9c7e). Der Node-Teil ist mit 5045/5045 ohne Fehler und ohne ausgelassene Tests abgeschlossen. Beide [Korpusvergleiche](RELEASE.log.txt) sind grün. Unter 2235 Batch-Fällen blieb genau der vorher akzeptierte Fingerabdruck `b18-warrior#293`. 298 moderne Fälle ohne offene Abweichungen. Die neun unvollständig aufgezeichneten Pfade und 37 ungenutzten Folgeaufzeichnungen sind Grenzen des vorhandenen Korpus. Keine Referenzänderung. [Der einzige nachfolgende Unterschied](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/b27ca6c688d962d7d7fad643cbfb4ee66149d534) ist das erste Zeichnen des Reisewegs vor der Überblendung samt Browsertest. Für diesen Unterschied wurden der Reise- und Präsentationstest, beide betroffenen Filme, die Hostabnahme und die Pakete auf dem neuen Stand geprüft.

| Prüfung | Ergebnis | Umfang |
|---|---:|---|
| A, integrierte Auswahl | 79/79 | Im ersten Zwischentest fehlte `meadow.webp` noch. Nach vollständigem Bildsatz alle 34 Dateien geprüft. |
| A, Gildengedächtnis | 83/83 | Fünf direkte Buchungen und Vergleich bekannter Wissensstände. Unter 128 gespeicherten Kontexten 33 Gildenfälle, davon zwölf mit aktiver bezeugter Annahme. 0/12 Abweichungen zur Ausgangsfassung dort. |
| A, isolierte ST-Zwischenstände | 16/16 und 10/10 | Ortsbaum, Wege, transparente Hoverfläche, beide realen Dungeonmotive sowie kleine und große Karten und Punkteverteilung. |
| B, Rezepte und Regie | 37/37 | Unter anderem 21 aktive Techniken, Waffenvarianten, Baukasten und Trefferfolgen. |
| B, Figuren und Effekte | 24/24 und 5/5 | Gelenke, Rollen, Zauber, Zielzuordnung und Barrieren. Die Teilauswahlen überschneiden sich. |
| B, Handel und Auszeichnungen | 15/15 | Zahlungen, unentschiedene Anfragen, Quittungen, Abstufungen und Abbruch. |
| Letzte Reisekorrektur | 9/9 | `node --test tests/ui/stage_voyage.test.js tests/ui/stage_presentation.test.js` mit Chromium. Der erste Bildpunkt und die Figurenposition werden synchron vor dem ersten Animationsaufruf geprüft. |
| ST 1.19.1, Paketstand | 47/47 und 78/78 | `node tools/st_live/isolated.mjs --mode stage,campaign_current` im markierten Testordner. Bühne einschließlich Swipe, Regenerate, Stop, Bearbeitung, Reload und Rückkehr sowie die aktuelle lokale Testkampagne. |
| ST, Medien und User32 auf Paketstand | 17/17 und 24/24 | Darstellungsvarianten, getrennte Regler, vier Fenstergrößen, Speicherwiederaufnahme, acht Besuchsstände, Entwürfe, Reload und klassische Alternative. |
| Vollständige Spielzüge | 7/7 und 2/2 erneut | Ursprüngliche Auswahl und passende Buchungen aus User33. M17 und M55 nach letzter Korrektur neu gefilmt. |
| Installierte ZIP | 10/10 | 290 installierte Laufzeitdateien bytegleich. Erschaffung, Freitext, Rast bei 760 × 640, Fokus, Lesespalte und Rückkehr. Paketkarte geladen, `pulse.force` unverändert. |
| Lokaler Prüfstand | 72/72 | Szenenwahl bei 3×, Ausgabe und Abschluss bzw. Erscheinen der Quittung. Keine fehlenden Dateien oder Seitenfehler. Alle 18 MP4 gestartet, 54 Bilder und 46 Tondateien des zusätzlichen Medienkatalogs geladen. |

[Hostprüfungen](HOST.json) · [Filmzeiten und Ton](FILME.json) · [Browserproben](PROBEN.json) · [Langzeitprobe](REISE.json)

Die isolierten Hosts verwenden lokale Modellantworten. Keine persönliche Installation, keine kostenpflichtige natürliche Abnahme und keine neue Architekturtestreihe. In der Testumgebung blockiert die Browserrichtlinie den direkten `file://`-Aufruf. Die vollständige Browserprüfung lieferte die Dateien direkt über lokale Testrouten aus. Zusätzlich öffnete ein reiner lokaler HTTP-Server den frisch entpackten Spielproben-Ordner in Chromium. M29 und der Wechsel zum Vergleichsfilm, das erste Web-Audio-Signal, Wechsel aus einer laufenden Reise in Handel und Kampf, Stumm und Überspringen funktionierten. Der Doppelklick auf dem persönlichen Rechner wurde nicht erprobt.

## Herkunft und Wiederherstellung

Die 34 Kulissen und zwei transparenten Figurentafeln wurden aus eigenen Beschreibungen für Avereth mit OpenAI ImageGen erstellt und lokal als WebP vorbereitet. Die Erweiterung verwendet außerdem die bisherigen Illustrationen und Atlasmarker. Vektorkörper, Gelenkbewegungen, Canvas-Effekte, Kartenelemente, Türen und Klänge sind eigene Arbeiten. Die Klangbank verwendet keine Fremdsamples. Die mitgelieferten Schriften Alegreya, Cinzel und Inter behalten ihre SIL-Open-Font-Lizenzen im jeweiligen Ordner `fonts`. Es werden weder fremde Spielfiguren noch persönliche ST-Dateien mitgeliefert. Während des Spiels gibt es keine Bild-, Ton- oder Animationsanfragen. Der Prüfstand wird einmalig mit esbuild 0.25.12 aus Anzeigeprojektionen und Darstellungsmodulen erzeugt. [Bauanleitung](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/b27ca6c688d962d7d7fad643cbfb4ee66149d534/avereth-engine/tools/stage_gallery/README.md)

Der Bericht auf main enthält die Galerie, die Testbelege, die beiden geprüften ZIP-Dateien als feste Anlagen und die Paketwerkzeuge. Der bearbeitete Produktstand bleibt auf dem Experimentbranch. Die Spielproben liegen hier entpackt vor und werden zusätzlich als eigenes Archiv übergeben. Aus dem Repository-Wurzelverzeichnis mit dem festgeschriebenen Git-Objekt lassen sich [Installation](paket.py) und [Medien](medien.py) wiederherstellen. Python 3, Git und für die Vektoren Node ab 22 genügen.

```sh
git fetch origin experiment/290-ui-stage
python3 -I recherche/AVERETH_UI_EXPERIMENT_III/paket.py . Avereth-UI-290-III.zip
python3 -I recherche/AVERETH_UI_EXPERIMENT_III/medien.py . Avereth-III-Medien.zip
```

| Übergabe | Bytes | SHA-256 |
|---|---:|---|
| `Avereth-UI-290-III.zip` | 44 068 957 | `700275859f8f0e489ab5f2e65f7daf8700db1c46ada6b692808e1301d7d24e7e` |
| `Avereth-III-Spielproben.zip` | 81 513 965 | `914f0912be68988617094fb2ed97ec23a9d178ea0e4471c6c117faa62bd1bb35` |
| `Avereth-III-Medien.zip` | 16 076 839 | `4196b03ba33cf08b13aae05a8019ba549e7105b3845d4219a875dcf3ffaeccc5` |

Die Installations-ZIP wurde zweimal bytegleich erzeugt. Vor und nach der Installation stimmten alle 320 Einträge aus `SHA256SUMS.txt`. Das Zusatzarchiv enthält die WebP-Dateien, 18 aus den Vektormodulen exportierte SVG-Ruheposen, 46 einzeln abspielbare WAVs, Bildzuordnung und Index. Seine 102 Prüfsummen stimmen. Die verketteten PCM-Daten der Einzeldateien ergeben exakt die ursprüngliche Klangbank.

## Grenzen

- In gedrängten Sprintkreuzungen können sich kurze Zeit HP-Karten und Requisiten überlagern. In schmalen Fenstern haben lesbare Werte und Schließen Vorrang vor Schmuck. Eine kleine Quittung kann einen Teil des Status verdecken.
- Der variable Boden ist stilisiert. Kein garantierter Bodenkontakt bei jeder Skalierung. Seltenere Tiere, die gemalten NPCs und Händler haben keine vollständigen eigenen Gliedmaßenanimationen. Die Spielfigur am Tisch hat bewegliche Gelenke.
- Bei langen Reisen wiederholen sich Motive. Der belastete Messrechner lieferte in der 65-Sekunden-Probe rund 11,6 Bildaufrufe pro Sekunde. Eine persönliche Sicht- und Hörprobe unter realer Modellwartezeit bleibt wertvoll.
- Die Darstellung kennt keinen durchgehend belegten Restwert jeder Barriere. Sie zeigt den Aufbau und die tatsächliche Absorption. Der Baukasten deckt vorhandene Formen ab. Neue Aspektkombinationen können dieselbe Grundform teilen.
- Mehr als acht Stufen rotieren mit den letzten acht Zahlen im Siegel. Die vollständige Folge steht im Text. Auf der Theke stehen höchstens fünf Warenbilder und sechs symbolische Münzen. Verbindlich sind die Textwerte.
- Die Gildenkarte bleibt auf fünf Fakten und 170 Zeichen beschränkt. Weitere lange oder gleichzeitige Aufträge können gekürzt werden. Das spätere Antwortverhalten eines natürlichen Modells wurde nicht gemessen.
- Fest angelegte Geografie, Stadtviertel und Händler, endgültige Ablösung alter Anzeigen und reguläre Übernahme bleiben gesonderte Entscheidungen. Die Engineversion lautet in beiden Linien `4.3.0-c.6.6.290`. Maßgeblich für diese Probe ist der Commit.

> **Rohdaten aus dem Dateibaum entfernt (Dokumentationskonsolidierung, 17.12.2026).** 57 Dateien (84.5 MiB; `*.webp`, `*.css`, `*.png`, `*.txt`, `*.woff2`) liegen nur noch in der Git-Historie. Letzter vollständiger Stand: Commit `cedc7aef`; Originalpfade, Größen und Blob-SHA stehen in [entfernt.tsv](../AVERETH_DOKUMENTATIONSKONSOLIDIERUNG/entfernt.tsv). Wiederherstellen: `git checkout cedc7aef -- <pfad>`. Auswertungen, Manifeste und Prüfsummen bleiben hier.
