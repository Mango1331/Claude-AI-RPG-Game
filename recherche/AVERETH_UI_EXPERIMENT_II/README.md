# Avereth · Spielbühne II

**14. Dezember 2026 · Experiment .290 für SillyTavern 1.19.1**

[Filmvergleich und Bilder](GALERIE.md) · [Installation](#installation) · [Gegenprüfung User32](../../testrun_10b/user-20261214-180151-290/CODEX_GEGENREVIEW.md) · [Abnahme](#abnahme) · [Offene Punkte](#offene-punkte)

[![Flame Lance im ersten und letzten Zug des Wolfskampfs](bilder/M19-actor-spell.jpg)](filme/M19-actor.mp4)

**Mein Vorschlag für die persönliche Probe ist „Figuren“ bei 1× und das Gemälde im Atlas.** Im [Wolfskampf](filme/M19-actor.mp4) sieht man jetzt erst, wie der Wolf die Entfernung schließt, dann die Reaktion des Magiers und schließlich den Fall. Bei der [ersten Skelettwelle](filme/M33-actor.mp4) lohnt sich der Wechsel auf [„Klar“](filme/M33-clear.mp4). Dort ist leichter zu verfolgen, wer vor und nach Alaric angreift. Den größten Unterschied zu Runde I zeigen [Gegenangriff](filme/M55-actor.mp4) und [Stabfund](filme/M57-actor.mp4) direkt hintereinander.

Für eine persönliche Entscheidung würde ich die zweite Runde zuerst unabhängig prüfen lassen. Die Erzählzeit mit einem echten Modell, die Lesbarkeit größerer Gruppen im eigenen Fenster und die Wirkung der lokalen Gildenantworten bleiben offen. Die reguläre Entwicklungslinie bleibt bei `bc4de733`.

## Installation

**[Produktcommit `4b246b8f56f40eab91c59db5bffcbcd6674bc0f7`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/4b246b8f56f40eab91c59db5bffcbcd6674bc0f7/avereth-engine)** auf `experiment/290-ui-stage`. Version `4.3.0-c.6.6.290`. Die Versionsnummer allein unterscheidet die beiden Bühnenpakete und die reguläre Linie nicht.

Das übergebene **Avereth-UI-290-II.zip** enthält 251 Dateien, 27.945.674 Byte. SHA-256 `d57828d8298b74b5acc7f2a2247099a6639dcfab3f8bedbf179aca315e2cf24d`. Alle 250 Prüfsummen in `SHA256SUMS.txt` stimmen. Ein zweiter Bau war bytegleich.

1. ST beenden. Den bisherigen Ordner `avereth-engine` vollständig außerhalb der Erweiterungen sichern. Für diese Probe möglichst eine separate ST-Kopie und eine neue Einzelkampagne verwenden.
2. Den vollständigen Ordner `avereth-engine` aus der ZIP an die bisherige Stelle unter `SillyTavern/data/<Benutzer>/extensions/` setzen. Die `manifest.json` liegt direkt in `avereth-engine`. Persönliche Daten, Chats und Medien bleiben in ihren eigenen Verzeichnissen.
3. **Keine Änderung an Narrator-Vertrag, Extractor, Preset oder Lorebook gegenüber dem ersten Bühnenpaket nötig.** Bei bestehender Einrichtung nichts neu importieren. Für eine neue Einrichtung enthält `Import/` die optionale V2-Charakterkarte, das Narrator-Preset und das Lorebook. Die Reihenfolge steht in `START-HIER.md`.
4. ST neu starten, die Browserseite mit Strg + Umschalt + R laden, die neue Kampagne öffnen und **✦ Bühne** wählen. Vor dem ersten Senden die eigene Modellverbindung prüfen. Auch die Erschaffung und reguläre Erzählzüge können beim gewählten Anbieter Kosten verursachen.
5. Unter **⚙** Kampfregie und Geschwindigkeit wählen. **ST** führt zur klassischen Ansicht zurück. Für eine Rückkehr zur vorherigen Erweiterung ST beenden und den gesicherten Ordner einsetzen. Experimentchats getrennt halten. Es gibt keine Zusage zur Migration zwischen Builds.

[Bedienungsanleitung](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/4b246b8f56f40eab91c59db5bffcbcd6674bc0f7/avereth-engine/docs/BUEHNE_290.md) · [Medien](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/4b246b8f56f40eab91c59db5bffcbcd6674bc0f7/avereth-engine/docs/ATMOSPHAERE_MEDIEN.md) · [Reproduzierbarer Paketbau](paket.py)

Wie in Runde I enthält main den Prüfbericht, das Paketwerkzeug und die Belege. Die ausführbare Installation wird als ZIP zur Probe übergeben. Für eine unabhängige Wiederherstellung aus einem lokalen Git-Checkout mit dem genannten Produktobjekt genügt folgender Aufruf im Dokumentationscheckout.

```sh
python3 -I recherche/AVERETH_UI_EXPERIMENT_II/paket.py /pfad/zum/produktcheckout Avereth-UI-290-II.zip
sha256sum Avereth-UI-290-II.zip
```

## Gegenprüfung und Auftrag

Beim Start per Git geprüft waren [main `4c622cc3`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/4c622cc3027814de524ee9544d9ba0fde07db9d6), [Bühne `849b30f3`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/849b30f367297a0b6ea47db3ee2218261eaf3e85) und [reguläre Linie `bc4de733`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/bc4de7331ba1bf06d8bac366860411d689489c7f). Zwischen [Paket I `e056ebac`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/e056ebac3832e01deed14cee914f9aea30adcc6b) und `849b30f3` liegt nur eine Testpräzisierung. Beim persönlichen Run belegt der Export .290. Der installierte Git-Stand ist daraus nicht eindeutig bestimmbar. [Produktdiff der zweiten Runde](https://github.com/Mango1331/Claude-AI-RPG-Game/compare/849b30f367297a0b6ea47db3ee2218261eaf3e85...4b246b8f56f40eab91c59db5bffcbcd6674bc0f7).

Der [GPT-Erstreview](../AVERETH_UI_EXPERIMENT/GPT_REVIEW.md) hat die drei wesentlichen Ursachen richtig eingegrenzt. Die alte Karte verteilte bekannte Orte je Stil anders. Der Kampf zeichnete den Endstand, bevor die kleinen Bewegungsbelege erschienen. Die Oberflächenwahl lebte nur im geöffneten Fenster. In der [Vorstudie](bilder/vorstudie.jpg) ist der Wolf beim vermeintlichen Treffer schon von der Weide verschwunden. Die alten Laborproben bleiben für das Aufstiegsbild, die getrennten Bücher und die Lesespalte wertvoll. Die sechs [Nutzerentscheidungen](../AVERETH_UI_UX_LABOR_CODEX/USERFEEDBACK_01.md) gelten weiter.

Der [erste](../../testrun_10b/user-20261214-180151-290/REVIEW.md) und [zweite GPT-Review](../../testrun_10b/user-20261214-180151-290/snapshot_02/REVIEW.md) treffen die mechanischen Ergebnisse weitgehend. Beim Abgleich der Originale fand ich zwei frühere Anzeichen. M6 benennt bereits die Feder der Schreiberin. M34 lässt sprachlich noch drei Skelette stehen, obwohl B in M33 gefallen ist. Die Identität des letzten Skeletts lässt sich mechanisch sicherer bestimmen als seine Beschreibung in M36. Das in M58 erwähnte Schwert wurde nie ins Inventar gebucht. [Originalabgleich und Gegenversuche](../../testrun_10b/user-20261214-180151-290/CODEX_GEGENREVIEW.md) dokumentieren auch die Handelssumme, die Rastunterbrechung, die Ortsstruktur und die Zeugen.

Für diese Runde beauftragte der Nutzer die Erprobung direkter Gildenroutine unter Erhalt von PULSE und Freitext sowie die Reduktion der alten Reiter bei weiter verfügbarem „Wege & Ziele“. Diese Vorgaben gelten für das Experiment. Die grafischen Varianten, die Vorauswahl und die genaue Ausführung der Bedienung bleiben Vorschläge. [Register UI-31](../../ideenregister/REGISTER.md#ui-31) · [Kanon §9](../../02_DESIGN_KANON.md#9-ui-und-technische-komfortprinzipien).

## Kampfregie

### Drei Ansätze am selben Treffer

| A · Spektakel | B · Klar | C · Figuren |
|---|---|---|
| [![Breiter, leuchtender Feuerspeer](bilder/M19-flash-spell.jpg)](filme/M19-flash.mp4) | [![Ruhigere Lanze](bilder/M19-clear-spell.jpg)](filme/M19-clear.mp4) | [![Angriff vom Stab aus](bilder/M19-actor-spell.jpg)](filme/M19-actor.mp4) |
| [![Zwei Lichtbahnen](bilder/M33-flash-spell.jpg)](filme/M33-flash.mp4) | [![Getrennte HP und Reihenfolge](bilder/M33-clear-hit.jpg)](filme/M33-clear.mp4) | [![Zwei Skelettreaktionen](bilder/M33-actor-hit.jpg)](filme/M33-actor.mp4) |
| Der große Lichtschweif wirkt vor der dunklen Weide besonders kräftig. Bei dicht stehenden Gegnern überstrahlt er zeitweise die gemalten Körper. | Ruhiger Hintergrund, Akteursfolge und kleinerer Effekt machen den Angriff gut lesbar. Wie bei A kippt das gemalte Motiv im Ganzen. | Der Wolf läuft, knickt ein und bleibt liegen. Die Lanze beginnt an der Stabspitze. Beim Warden ist der Wechsel von Annäherung zu Gegenangriff am klarsten. Der Übergang zurück zu den gemalten Figuren fällt auf. |

**Entscheidung.** C ist voreingestellt. A und B bleiben wählbar. Der frühe Filmversuch zeigte zu helles Licht über den Ziffern, eine vom Stab gelöste Lanze und schwebende oder abgewandte gemalte Gegner. Die spätere Regie trennt Licht von Zahl und HP, legt den Ursprung an die Stabspitze und korrigiert Bodenlinie und Blickrichtung. Bei drei Nachbarn auf derselben Position ist der Abstand kleiner. Das hilft bei M35, der Hieb muss im Bild weiterhin eine sichtbare Lücke überbrücken.

Die fünf [Figuren der Bewegungsstudie](filme/figuren.mp4) verwenden eigene segmentierte Zeichnungen. Menschen beugen Knie und Ellenbogen nach Fuß- und Handziel. Der Wolf hat versetzte Vorder- und Hinterläufe und eigene Bewegungen für Kiefer, Ohr und Rute. Beim Fall sinkt der Körper über die einknickenden Beine. Klassen, Kostüme und Waffen illustrieren das Motiv. Der Werteblock zeigt die tatsächliche Ausrüstung. Andere Arten können auf vorbereitete gemalte Motive zurückfallen.

### Was während der Erzählung läuft

Für U32-06, U32-13 und U32-14 stellt die Bühne aus den gebuchten Ereignissen den zum Zug passenden Beginn wieder her. Das funktioniert auch, wenn der Encounter schon beendet ist. Die Regie liest Wege samt Zwischenpositionen, Aktion, reale Treffer, einzelne HP-Stufen, Status und Abschluss. Ziele einer Welle werden gleichzeitig getroffen. Mehrere Schläge auf ein Ziel behalten ihre Reihenfolge. Eine gewählte Referenz allein erzeugt keinen Treffer. Verdeckte Gegner bleiben ausgefiltert. Bei fehlendem Todesbeleg lautet der Abschluss „Besiegt“.

Leere große Abstände können im Bild auf drei freie Plätze verkürzt werden. Koordinate und Band bleiben beschriftet. Die Zahl über dem Wolf zeigt den gebuchten Schaden 39, der HP-Balken sinkt von 23 auf 0. Bei Barrieren werden Absorption und HP-Verlust unterschieden. Die Zugbilanz bleibt zum Nachlesen. Die Einstellung erlaubt 1×, 2×, 3×, reduzierte oder ausgeschaltete Bewegung. Überspringen endet direkt beim Ergebnis. Ein abgebrochener Ablauf soll keine Belohnung in den nächsten Chat tragen.

| User32 | Aus den Originalereignissen geprüft | Figurenablauf bis zum Ausklang | Alte Narration |
|---|---|---:|---:|
| [M19](filme/M19-actor.mp4) | Wolf +2 → +1 → 0, 16 MP, Fall und 90 XP | 7,03 s | 17,42 s |
| [M33](filme/M33-actor.mp4) | C rückt vor. SHORT trifft A 36 → 6 und B 30 → 0. Alaric endet bei 43 HP. | 11,51 s | 26,29 s |
| [M35](filme/M35-actor.mp4) | ENGAGED trifft A 6 → 0 und C 48 → 19. C trifft Alaric 43 → 28. | 4,78 s | 25,82 s |
| [M37](filme/M37-actor.mp4) | C 19 → 0, 630 XP, Stufe 2 → 3 → 4 | 4,46 s | 30,33 s |
| [M55](filme/M55-actor.mp4) | Warden +3 → +2 → +1, 116 → 58 HP, Schritt auf 0, Alaric 79 → 54 | 7,46 s | 33,58 s |
| [M57](filme/M57-actor.mp4) | Warden 58 → 0 bei 64 Schaden, Ebene abgeschlossen, 945 XP | 4,38 s | 59,42 s |

Die Zeiten der Filme stammen aus der gemessenen Wiedergabe. Die rechte Spalte stammt aus der früheren persönlichen Sitzung. Sie ist kein Geschwindigkeitsversprechen. Gerade M57 lässt noch viel tatsächliche Wartezeit übrig. Den Start **während** der Narration belegen zusätzlich die neu ausgeführten Hostproben mit absichtlich angehaltener Antwort. Die Filmwiedergabe allein könnte das nicht zeigen.

[Projektion](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/4b246b8f56f40eab91c59db5bffcbcd6674bc0f7/avereth-engine/src/ui/model/combat_view.js) · [Zeitleiste](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/4b246b8f56f40eab91c59db5bffcbcd6674bc0f7/avereth-engine/src/ui/stage/combat-timeline.js) · [Figuren](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/4b246b8f56f40eab91c59db5bffcbcd6674bc0f7/avereth-engine/src/ui/stage/rig-motion.js) · [Ablauf](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/4b246b8f56f40eab91c59db5bffcbcd6674bc0f7/avereth-engine/src/ui/stage/combat-motion.js) · [Filmmessung](FILME.json)

## Atlas und Ortsbezug

| [Bekannte Welt](bilder/r2-world.jpg) | [Alderwatch und Gildenhalle](bilder/r2-target.jpg) |
|---|---|
| ![Fünf bekannte Reiche im Teststand](bilder/r2-world.jpg) | ![Die Gilde im Stadtbild](bilder/r2-target.jpg) |
| [Umland und Weide](bilder/r2-region.jpg) | [Old Crown Catacombs](bilder/r2-vault.jpg) |
| ![Weide mit Auftragsmarke](bilder/r2-region.jpg) | ![Vier Räume, Eingang und Rückweg](bilder/r2-vault.jpg) |

**Gestaltung.** Für U32-07 und GPT-UI-01 hat jede Ebene eine eigene Aufgabe. Der Kontinent zeigt bekannte Reiche mit eigenen Motiven. Im Reich werden Siedlungen und markante Orte erkennbar, das Umland zeigt einen engeren Ausschnitt. Stadtmauer, Gassen, Fluss und Dächer unterscheiden die Stadt von der Landschaft. Der Dungeon zeichnet bekannte Räume, Ebenen, Korridore und den Rückweg. Der [Archivplan](bilder/r2-archive.jpg) zeigt von außerhalb die bekannten Verbindungen ohne simulierten Standort, aktuelle Belegung oder Schritte in der Ferne.

Das [Gemälde](bilder/r2-land.jpg) ist meine Wahl für die Erkundung. Der [Kupferstich](bilder/r2-ink.jpg) trennt Schilder am stärksten vom Grund. Die [Sternenkarte](bilder/r2-sky.jpg) betont Standort und Ziel. Alle drei nutzen dieselben Positionen. Neue Orte kommen auf Blättern mit je sechs Plätzen hinzu. Das Anhängen eines siebten oder dreizehnten Ortes ändert die vorhandenen Anker nicht. Bei einer anderen Fenstergröße, Umsortierung oder geänderten Elternzuordnung kann sich das Bild verschieben. Die Landschaften sind wiederverwendbare Illustrationen. Auch eine sichtbar gemalte Straße begründet weder eine Reisemöglichkeit noch eine Entfernung.

**Bedienung.** „Mein Ort“, „Stadt“, „Umland“, „Gilde“, „Ziel“ und „Abgabe“ hängen vom aktuellen Wissen ab. Eine Auswahl zeigt Wege und Einzelheiten. Der zweite Klick oder „Unterorte öffnen“ führt tiefer. Bei mehreren Zielen öffnet sich die Liste. Die Auftragskarte behält Fortschritt, Bedingungen und Ertrag. Die Reise von der Weide über [Gilde](bilder/r2-guild.jpg) und [Reiseentwurf](bilder/r2-draft.jpg) erzeugte erst beim Senden [genau einen Zug](bilder/r2-arrived.jpg). Die Wahl im Atlas wird gegen `travelOptions` geprüft.

**Warum die Karte bei 100 % sprang.** In der alten Fassung maß der `ResizeObserver` die Fläche mit ihren eigenen Scrollleisten. Beim Einblenden schrumpfte die nutzbare Fläche. Die Karte wurde kleiner, die Leisten verschwanden und der nächste Messdurchgang vergrößerte das Bild wieder. Gebrochene Skalierung begünstigte den Wechsel. Der Zeichenweg überschrieb zusätzlich den gewählten Zoom. Jetzt liefert der Außenrahmen das Maß, innen wird unabhängig gescrollt. Zwei Pixel Spielraum fangen Rundung ab. Nur die Zoomsteuerung ändert die Auswahl zwischen 60 und 200 %.

| Messung zu U32-01 | Ausgangsstand | Runde II |
|---|---:|---:|
| Bei 100 % in fünf aufeinanderfolgenden Bildern wechselnde Geometrie | 24 von 36 Größen | 0 von 36 |
| Beobachtete Änderungen der direkten Kindelemente der Karte | 98 | 1 |
| 1440 × 840 nach Wahl von 120 % | zurück auf 100 % | 120 % blieben erhalten |

Chromium mit eingeblendeten Scrollleisten, produktiven Modulen, User32 nach M14 und Gerätefaktor 1,25. Breiten 1355 bis 1390, Höhen 755 bis 759. Nach je 100 ms wurden fünf Bilder geprüft. Bei 1355 × 755 wechselte die alte Fläche zwischen 974 × 519 und 964 × 508. Eine Zusatzprobe mit acht Konfigurationen und je 80, 100 und 120 % verfolgte je 18 Bilder. Die 24 gewählten Zoomwerte blieben erhalten. Das misst die Stabilität dieses Layouts. Die Bildrate des persönlichen Rechners ist unbekannt. [Messdaten](ATLAS.json) · [Produktiver Browsertest](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/4b246b8f56f40eab91c59db5bffcbcd6674bc0f7/avereth-engine/tests/ui/stage_atlas_round2.test.js).

**Laden, Markt und Zimmer.** Der Extraktor nennt M64 das Viertel als Elternort des Geschäfts. Die Ortsregeln ordnen beide der Stadt zu. Eine Umhängung würde Identität und Wiedererkennung weiterer Orte berühren. Der Atlas lässt das gebuchte Verhältnis bestehen und ergänzt die anklickbare [vorherige Station](bilder/r2-trader.jpg) aus dem sichtbaren Reiseverlauf. So kommt man zum [Markt](bilder/r2-market.jpg) zurück. Die flache Hierarchie selbst bleibt auch beim älteren Zimmerfall aus User30 offen.

## Figuren und direkte Aktionen

![Anwesende in der Weideszene](bilder/pasture.jpg)

- **U32-02, 04 und 17.** Ein Klick auf die [Gildenkraft](bilder/clerk.jpg) bietet je nach Situation Ansprechen, Registrieren, Handeln, Einladen oder „Mehr …“ zum Personenbuch. Wechsel, Klick daneben und Esc schließen das Menü. Vorhandener Text wird geschützt. Ansprechen bereitet den Text vor. Einladen und die ausdrücklich gewählte Registrierung können sofort senden.
- Die 40 vorbereiteten Motive berücksichtigen bekannte Rollen, beobachtete Merkmale und Spezies. Der Hütehund erhält sein eigenes Bild, der [Gallery Warden](bilder/warden.jpg) das des gerüsteten Skeletts. Für die Schreiberin ohne strukturierten Hinweis hilft die erste eindeutige aktive Textstelle mit belegtem Einzelbezug. Direkte Rede, verworfene Antworten und unklarer Bezug tragen diese Zuordnung nicht. Eine spätere widersprüchliche Anrede allein wechselt das Bild nicht.
- Das ist eine begrenzte Auswahlregel für die Illustration. Ein anderes Kostüm erzeugt keinen Fakt. Unbekannte Merkmale lassen ein neutrales oder allgemeines Motiv stehen. Die Rollenbilder können sich wiederholen. Ein neues Merkmalsfeld für den Extractor erschien bei diesen Originalen entbehrlich. [Bildauswahl](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/4b246b8f56f40eab91c59db5bffcbcd6674bc0f7/avereth-engine/src/ui/stage/portraits.js).
- **U32-11, 12 und 19.** [Eintreten](bilder/gate.jpg), [weitergehen](bilder/passage.jpg), Ausgang, Weg zum Ziel, Rückweg zur Halle und Abgabe nutzen die vorhandenen Optionen. Ein gebuchtes Angebot führt [direkt zum Handel](bilder/market.jpg). Auswahl und Mengen bleiben bei gleichbleibenden Konditionen im offenen Buch. Geänderte Bedingungen verlangen eine neue Auswahl. Gewöhnliche Transfers werden kurz eingeblendet. Preise und Handelsregeln bleiben bestehen.

## Beute, Fortschritt und offene Bücher

![Das Fundstück, angelegte Ausrüstung und die tatsächliche Punktzahl](bilder/M57-actor-reward.jpg)

**U32-03, 08 und 18.** Der kompakte Status zeigt Ausrüstung, wichtige Effekte, freie Punkte und Entwicklungsmöglichkeiten. Die Ausrüstung führt ins Inventar. Normale Beute, eine Annahme oder ein Verkauf kommen kurz ins Bild. Mehrfachaufstiege, Fähigkeiten, Klassenwahl, Ränge und abgeschlossene Ebenen erhalten eine eigene große Anzeige. Die Stufen werden einzeln hervorgehoben. Außergewöhnliche Funde stehen mit ihren gebuchten Werten im Vordergrund. Kleine identische Funde werden zusammengefasst. Das Inventar bleibt vollständig. Die Einblendungen sind schließbar und erscheinen bei reduzierter Bewegung statisch.

Bei M57 bleibt der Startstab mit MATK +10 links angelegt. Der feine neue Stab mit MATK +14, der Return Stone und der Knochen sind Beute. Der Richtwert 140 ist kein Geldeingang. Erst M61 bringt bei der [Abgabe](filme/M61-actor.mp4) 160 Gold und 1.125 XP. Zehn neue Punkte ergeben zusammen mit den vorhandenen zehn **20 frei**.

| [Während des Abgleichs](bilder/r2-warden-busy.jpg) | [Nach der Antwort](bilder/r2-warden-ready.jpg) |
|---|---|
| ![Drei Punkte geplant, Prüfen gesperrt](bilder/r2-warden-busy.jpg) | ![Dieselbe Vorschau, Prüfen wieder offen](bilder/r2-warden-ready.jpg) |

**U32-05 und 15.** Buch, Tab, Suche, passende Auswahl, Scrollposition und Entwürfe bleiben beim üblichen Wechsel von Erzählung zu Weltabgleich und Abschluss erhalten. Entfallene Optionen erfordern eine Neuwahl. Im Test blieb die Verteilung VIT +1, INT +2 bei neuer Revision mit sieben von zehn unverplanten Punkten offen. Maximale HP 110 → 115, maximale MP 148 → 164. Die aktuellen 54 HP, 92 MP und 100 STA wurden durch die Verteilung nicht aufgefüllt.

Die Vorbereitung ist unverbindlich. Eine automatische Warteschlange könnte nach dem Weltabgleich einen anderen Preis, Empfänger oder Punktebestand vorfinden. Deshalb wartet der letzte Prüfschritt auf die Freigabe. Eine überholte Bestätigung verfällt. Im Test änderte Abbrechen nichts, ein Doppelklick auf Bestätigen erzeugte genau einmal `#assign VIT 1 INT 2` und zwei passende Attributereignisse. Nach Reload standen unverändert 495 Ereignisse und sieben freie Punkte. Schließen, Chatwechsel, Neuladen und das Ersetzen einer früheren Eingabe können einen unbestätigten Entwurf beenden.

**U32-16 und GPT-UI-03.** In der Bühne sind redundante alte Reiter und historische Doppelanzeigen eingeklappt. „Wege & Ziele“ bleibt bei Werkzeuge. „HUD“ zeigt die ausgeblendeten Nachrichtenanteile wieder. „ST“ führt zurück in die klassische Ansicht. Die historische Nachricht wird dafür nicht umgeschrieben. Eine Wiederholung in der Prosa selbst kann weiterhin vorkommen. Lesebreite, HUD-Wahl, Figurenstil, Bewegung, Regie, Tempo, Kartenstil und Zoom liegen bei erlaubter lokaler Speicherung im Browser und gelten dort auch für andere Kampagnen.

## Gildenroutine

**U32-09.** Der Spieler klickt ausdrücklich in der bestätigten Halle. Nur eine gültige, unveränderte Bühnenauswahl ohne persönlichen Textzusatz kann eine lokale Systemantwort erhalten. Die Engine führt zuerst den normalen Zug mit den vorgesehenen Prüfungen aus. Bei offenem PULSE, Begegnung, ausstehender Weltreaktion oder nicht eindeutig erledigter Auswahl bleibt der reguläre Erzählweg erhalten. Ein zusätzlicher Modellaufruf zur Entscheidung entfällt. Freitext und klassische Eingaben bleiben möglich.

| Handlung im installierten Testhost | Beobachtung | Lokale Modellaufrufe |
|---|---|---|
| Neue Anreise ab M5 | Vor Ankunft keine Offenlegung. Nach dem Ortswechsel vier Aushänge und vier Ortsaktualisierungen. | Je einmal Brett, Narrator, Extractor |
| Registrierung ab M7 per Doppelklick | Ein Zug, 50 → 30 Gold, Novice, Power Rank F, Guild Plate, Rufname beim zuständigen Clerk. Reload stabil. | 0 |
| Älteres ungelesenes Brett und Annahme | Alte Aushänge lesen, Wolf auswählen. Von vier bleiben drei verfügbar. Je ein Zug. | 0 |
| Abgabe M23 | Ein Siegel, +45 Gold, +173 XP, Stufe 2. Reload stabil. | 0 |
| Abgabe M61 | Ein Siegel, +160 Gold, +1.125 XP, Stufe 6 → 8. Reload stabil. | 0 |
| Registrierung mit offenem PULSE | Separater Teststand mit Seed 32, Wurf 3,73 unter 4 %. Genau eine Abbuchung. | Je einmal Narrator und Extractor |

Die neue Anreise verwendet das vorbereitete Testbrett des lokalen Servers. Die **erste Erzeugung oder Reparatur** von Aushängen kann weiterhin ein Modell erfordern. Das Lesen vorhandener Aushänge nutzt die normale Offenlegung von Auftrag und Orten. Sie folgt der bestätigten Ankunft in der aktiven Bühne. Das Laden eines alten Chats bucht nichts nach. Auf alten Ständen gibt es „Brett lesen“. Ein typisierter Routinezug setzt die nötigen Dokumentensiegel auch bei lokaler Antwort.

**Namenswahl als überprüfbare Auslegung.** Bei erstem Kontakt lernt die ausgewählte zuständige Person den Rufnamen Alaric. Andere Anwesende erhalten dadurch keinen Namensfakt. War der volle Name dem Clerk wie vor M9 schon bekannt, steht Alaric Red im Register. Die direkte Registrierung verrät den Familiennamen nicht von sich aus. Bei mehreren geeigneten Personen wählt der Spieler das Gegenüber. Ein belegtes Texteingabefeld verhindert die direkte Abbuchung. [Buchungsweg](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/4b246b8f56f40eab91c59db5bffcbcd6674bc0f7/avereth-engine/src/v4/guild_routine.js) · [Gildenprobe](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/4b246b8f56f40eab91c59db5bffcbcd6674bc0f7/avereth-engine/tools/st_live/stage_guild.mjs).

## Herkunft und Einsatz

Die acht Kulissen, 40 Miniaturen, acht Belohnungssymbole und sechs Atlasdateien sind für Avereth vorbereitete lokale Illustrationen aus OpenAI ImageGen. Die ersten Kulissen und Schriften stammen aus dem Avereth-Labor. In Runde II kamen drei Tafeln mit 24 Motiven, eine Tafel mit acht Gegenstandssymbolen und die sechs Atlasdateien hinzu. Für die beweglichen Figuren entstanden eigene SVG-Pfade und Gelenkbewegungen, für die Effekte lokale Canvas-Zeichnungen und für die Verzierungen SVG und CSS. Die Schriften Alegreya, Cinzel und Inter liegen mit ihren [SIL-OFL-Lizenztexten und Urheberangaben](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/4b246b8f56f40eab91c59db5bffcbcd6674bc0f7/avereth-engine/src/ui/stage/fonts) im Paket.

Es wurden keine fremden Spielgrafiken, Sprites, externen Effektbibliotheken oder persönlichen ST-Medien mitverteilt. Keine Grafik wird im Spiel generiert. Optional eingerichtete persönliche Medien bleiben lokal. Die Screenshots und Filme sind Aufnahmen der beschriebenen Versuche. Die Spielproben-ZIP enthält die Mediensammlung getrennt vom Installationsordner.

## Abnahme

Geprüft wurde in getrennten, markierten ST-Installationen **1.19.1**, Node 24.22.1, Chromium 156.0.8078.79 und Playwright. Die Steuerung arbeitet über den Browser mit dem eingebauten Mockserver. Die Filmaufnahme verwendet FFmpeg mit H.264. Keine persönliche ST-Installation wurde verändert. Keine kostenpflichtige Modellanfrage, keine neue allgemeine Architekturtestreihe, keine Neugewichtung von Kampf, Gegnern, XP, Beute oder Preisen und kein Merge.

Die getrennten Arbeitspakete der spezialisierten Agenten umfassten Kampfregie, bewegliche Figuren, Atlas, Bücher und Belohnungen, Gilde und Handel sowie eine unabhängige Sichtprüfung der Originalfälle. Ich habe die Änderungen im gemeinsamen Experimentbranch zusammengeführt, die Szenenbedienung und Motivauswahl bearbeitet und die Integration, Paketprüfung und Messbelege abgeglichen. In 18 Produktcommits zwischen `849b30f3` und `4b246b8f` wurden die Zwischenstände fortlaufend gesichert.

### Prüfungen im Host

| Versuch | Ergebnis | Aussage |
|---|---:|---|
| Standardkampagne `campaign_current` | 78/78 | Neue Kampagne auf .290, Fortschritt, ST-Sicherung, Fortsetzung und Revision |
| Bühne, gezielter Nachlauf | 46/46 | Originaleingabe, ausgewählte Aktion und Text, laufende Narration, Skip, Weltabgleich, Swipe, Regenerate, Stopp, Edit, Reload, Rückweg zu ST sowie älterer User30-Verlauf |
| Gruppe G20 | 5/5 | Rita und Dole treten ein. Hild, Dole, Schritt, Band, Folgerunde, Welle, 3×, Skip und Reload wurden im installierten Host erprobt. |
| User32-Vergleichsfilme | 15/15 und 10/10 | Historische Ereignisse ohne neue Modellanfrage oder zusätzliche Buchung. Die zweite Serie wiederholt sieben ausgewählte Filme. |
| Atlas auf dem Paketstand | 13/13 | Rückreise, Auftrag, Abgabe, Ortswechsel, Einstellungen, aktive und archivierte Ebene, Markt und kleines Fenster |
| Personen und Direktzugriff auf dem Paketstand | 23/23 | Acht Ausschnitte aus User32, Wechsel und Schließen der Handlungen, Entwürfe, Angebote, Browser-Reload und klassische Reiter |
| Neue Ausführung ab M56 | 12/12 | Zusätzlicher Versuch mit vorübergehend angehaltenem Extractor. Eingabe, Übernahme, Punktebuch, Doppelbestätigung und Reload |
| Gildenabläufe und separate Ankunft | 7/7 und 3/3 | Lokaler Weg, echte PULSE-Entscheidung mit gesetztem Test-Seed, Dokumente und Offenlegung. Zwei getrennte Ausführungen vor Zusammenführung des Testtreibers |
| Medien und Fenster auf dem Paketstand | 15/15 | Künstliches Testbild, zwei stumme WAVs, getrennte Kanäle, Tastatur und erste Speichersicherung. 760 × 740, 760 × 820, 980 × 770 und 1440 × 900 |
| Ausgelieferte ZIP | 10/10 | Erschaffung, Freitext, Ausstieg, Rast auf 760 × 640, Fokus, Sichtkonsistenz, unverändertes PULSE und 223 bytegleiche installierte Laufzeitdateien |

[Einzelprüfungen](HOST.json) · [Werte, Revisionen und lokale Aufrufe](MESSWERTE.json) · [Aufnahmen und Zuordnung](GALERIE.md)

In der Bühnenprobe kostete Flame Lance **einmal 16 MP**. Während der Narration, nach dem Abgleich sowie nach Swipe und Regenerate standen 56 MP. Edit und Reload ergaben beide 72 MP, 28 Ereignisse und `bab0bb83`. Die Regie war bei zurückgehaltener Antwort beobachtbar. Die 6.891 ms in der Messdatei schließen die Steuerungs- und Hostzeit ein. Ein älterer Chat mit 199 Nachrichten und 1.742 Ereignissen behielt nach zwölf Inventaröffnungen 136 Bühnenelemente. Die Lesespalte wechselte zwischen 512 und 928 Pixeln und ließ sich einklappen. Das ist eine kurze Bedienprobe. Langzeitverhalten und Speicherverbrauch bei sehr langen Sitzungen sind offen.

### Fehler und Nachläufe

- Beim kombinierten ST-Lauf brach der Teil `stage` nach 40 bestandenen Schritten ab. Seit dem Ausrüstungsknopf öffnet neben der Navigation ein zweiter Knopf das Inventar. Playwright verweigerte die mehrdeutige Auswahl. Der Teil `campaign_current` bestand separat im selben Lauf. Im gezielten Bühnenlauf aus dem archivierten Produktstand adressiert der Test die Navigation ausdrücklich. Alle 46 Prüfungen blieben aktiv und bestanden. Der [Testnachtrag `f3e7d6c5`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/f3e7d6c534975ed05835bb2e0086e462f1a9099a) enthält ausschließlich diese eine präzisierte Auswahl in `tools/st_live/stage_journey.mjs`. Die Laufzeit ist identisch mit dem Paketstand. Für den Bühnenlauf bitte den Testnachtrag verwenden.
- Der erste Paketversuch meldete acht von zehn erfolgreichen Prüfungen. Der Standardtreiber setzte in der installierten Kopie seine PULSE-Fixtures und änderte dabei genau `content/rules.json`. Die ZIP selbst enthielt `force: null`. Für den zweiten Versuch las ein separater Prüftreiber die mitgelieferte V2-Karte, verglich Begrüßung, Vertragsinhalt und Weltinfo und unterließ das Überschreiben der Regeln. Alle zehn Prüfungen bestanden. Die für den Browser benötigten Entwicklerwerkzeuge gehören nicht zum installierten Paket.
- Im ersten Punkteversuch stimmten der Name der angehaltenen Anfrage, die angenommene MP-Zahl und die Messfläche nicht mit dieser Szene überein. Der korrigierte Treiber führte M57 ab M56 neu aus. Die neue Wahl kostete 16 MP, der Warden fiel von 58 auf 0 und die Vorschau blieb beim Wechsel von 491 auf 493 Ereignisse bestehen. Die Verteilung erzeugte die beiden weiteren Ereignisse. Die Standbilder dieses Versuchs entstanden vor der letzten Beschriftung des Richtwerts.
- Der verwaltete Browser sperrte direkte `file:`-Navigation. Der Galerietest lud die entpackten Dateien über einen lokalen HTTP-Server. Die Ansicht braucht keinen externen Dienst. Geprüft wurden alle 13 Videodateien, die Bildauswahl, der Wechsel der Variante während der Wiedergabe und am Haltepunkt, die nebeneinanderliegenden Phasenbilder sowie Fensterbreiten von 320 bis 1440 Pixeln. Diese Breitenangabe bezieht sich auf die Galerie.

### Freigabeprüfung und Wiederholung

Auf dem sauberen Produktstand `4b246b8f` bestand `npm run test:release` vollständig mit Exitcode 0. **4.991 von 4.991 Tests** aus 550 Dateien, keine Abbrüche und keine übersprungenen Tests. Die Suite samt beiden Vergleichen dauerte 1.589,7 Sekunden. [Auszug aus dem Abschlussprotokoll](RELEASE.log.txt).

- **Batch** verglich 2.235 Fälle mit `70ccd880`. Genau eine Abweichung entspricht dem bereits ausdrücklich akzeptierten Ergebnis [b18-warrior#293](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/4b246b8f56f40eab91c59db5bffcbcd6674bc0f7/avereth-engine/tests/replay/reference/accepted.json). Keine offene oder überholte Ausnahme.
- **Modern** verglich 298 Fälle mit derselben Referenz. Keine offene Abweichung, kein geänderter bekannter Fehler. Der Korpus weist weiterhin neun unvollständig aufgezeichnete Pfade und 37 ungenutzte Folgeantworten aus. Referenzdateien und Ausnahmen blieben unverändert.
- Die ST-Vorabprüfung `npm run smoke:st:check` bestand. Standardkampagne und korrigierte Bühnenprüfung sind getrennt belegt. Der Testnachtrag änderte keinen ausgelieferten Inhalt. Es folgte keine zweite Vollserie.

Der **Film- und Bildordner** ist zusätzlich als `Avereth-II-Spielproben.zip` gebündelt. 138 Dateien, 43.414.297 Byte, SHA-256 `b9e7fd4704248b1cab1b9f0955430d30798d9acea7eb4f20923e744c81379bd9`. Zum Ansehen vollständig entpacken und `index.html` öffnen. Das [Filmverzeichnis](GALERIE.md) bietet einzelne Links. Die separate Sammlung kommt nicht in den Erweiterungsordner.

Zur Wiederholung in einer Entwicklungskopie sind die [Testanleitung](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/4b246b8f56f40eab91c59db5bffcbcd6674bc0f7/avereth-engine/docs/TESTS.md) und [Sandbox-Anleitung](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/4b246b8f56f40eab91c59db5bffcbcd6674bc0f7/avereth-engine/docs/ST_SMOKE_ISOLATED.md) maßgeblich. Die Originaldatei wird als externer Pfad übergeben. Der Test liest den zweiten Export mit geprüftem SHA-256. Nur eigens angelegte und markierte ST-Kopien verwenden. Die Hosttests ersetzen dort Testchats. Das Installationspaket selbst benötigt diese Tools und die User32-Originale nicht.

```sh
# In avereth-engine, mit eingerichteter Testumgebung
npm run test:release
npm run smoke:st:check
node tools/st_live/isolated.mjs --mode stage,campaign_current

# Nach Einrichtung der markierten Testkopie und mit der User32-JSONL in USER32_JSONL
export AVERETH_ST_DIR="$AVERETH_ST_SANDBOX/SillyTavern"
node tools/st_live/stage_presence.mjs "$USER32_JSONL"
node tools/st_live/stage_visits.mjs "$USER32_JSONL"
node tools/st_live/stage_atlas.mjs "$USER32_JSONL"
node tools/st_live/stage_guild.mjs "$USER32_JSONL"
node tools/st_live/stage_combat.mjs
node tools/st_live/stage_media.mjs
node tools/st_live/stage_replay.mjs "$USER32_JSONL" 19,33 flash,clear,actor
node tools/st_live/stage_replay.mjs "$USER32_JSONL" 35 clear,actor
node tools/st_live/stage_replay.mjs "$USER32_JSONL" 37,55,57,61 actor
```

## Offene Punkte

1. **Gegenprüfung durch GPT.** Besonders die Sichtfilter des Kampfanfangs, den Übergang in die Belohnung, die Belegprüfung beim Wiederholen einer Gildenhandlung und den Unterschied zwischen verfügbarer und bereits gelesener Brettinformation prüfen. Die [Hostwerte](MESSWERTE.json) ermöglichen den Vergleich mit der neuen Ausführung. Die aus dem ersten Paket bekannten historischen Save- und Revisionsgrenzen bleiben relevant.
2. **Anschließende persönliche Spielprobe.** Eine neue Kampagne beginnen. Das Speichern der Zoomstufe bei eigener Bildschirmskalierung, die Welle in einer Gruppe, die Rückkehr zur Gilde und die Punkteverteilung während einer echten Antwort ausprobieren. Bei der Registrierung entscheiden, ob die voreingestellte Weitergabe des Rufnamens passend wirkt. Auf die wahrgenommene Länge von normalen und besonderen Belohnungen achten.
3. **Gestaltung.** Der Wechsel von gemalter Szene zu beweglicher Figur ist sichtbar. Seltenere Kreaturen teilen sich Motive. Körper können sich kurz verdecken, besonders beim Kreuzen. Bei großen Gruppen und wenig Platz bleibt die Liste hilfreich. Die Karten haben illustrativen Charakter und keine individuelle Topografie für jede Stadt. Der tatsächliche Elternort von Marktgeschäft und Zimmer bleibt bestehen.
4. **Anwesenheit und Prosa.** U32-10 bleibt ein Beobachtungspunkt. Die [Gegenprobe](ANWESENHEIT.json) zeigt, dass zwei Abgänge die Zeugenschaft ändern, ohne den Kampf zu verändern. Hörkontakt, Fernsicht und die Wahrnehmung des Spielers durch andere sind damit noch nicht getrennt modelliert. M18 lässt die Sicht vom Hang offen. Ich habe weder eine automatische Entfernung noch einen neuen Validator für Anreden, gefallene Skelette oder erzählte Zusatzbeute eingeführt.
5. **Freigabestand.** Die nächste Gegenprüfung und die persönliche Runde stehen aus. Übernahme in die reguläre Linie, endgültiger Entfall der alten Anzeigen und Beta-Freigabe sind eigene Entscheidungen.
