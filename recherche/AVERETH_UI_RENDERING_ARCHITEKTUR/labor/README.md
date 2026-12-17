# Die Wiesen vor Ashbridge

[Labor im Browser](index.html) · [Rohmessungen](messwerte.json) · [Aufbau](#nachmessen)

Den Ordner herunterladen und `index.html` lokal öffnen. **Anhalten** friert die gemeinsame Uhr ein. Bei unveränderter Zeit zwischen SVG, Canvas und WebGL wechseln, dann mit **Einzelbild** weitergehen. **Kamera** vergrößert die Figuren und lässt außerhalb des Bildes gelegene Gruppen aus. Bei 300 oder 600 Elementen wechselt „Canvas · Formationen“ bei hinreichender Vergrößerung wieder zu Einzelbildern.

Eine synthetische Übung mit vier Originalmodellen aus [A0 .306](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/2a3df80ae9e1019c907a3dc617579408de0c63a6/avereth-engine/src/ui/stage). `export.mjs` ruft `rig` und `playRig` auf, erfasst die echten Gelenkspuren beim Zaubern, Schwerthieb, Axtschlag und Wolfssprung und tastet sie 20-mal pro Zyklus ab. Die Wiese ist das unveränderte `scenery/meadow.webp`. Die Wiederholung, Anordnung und Lichtspur dienen ausschließlich der Veranschaulichung. Die Szene kennt weder ST noch Kampfdaten.

## Vergleich

Alle Varianten verwenden ein 1.024 × 512 Pixel großes Feld, dieselbe feste CSS-Kulisse, Sortierung, Sichtprüfung, Uhr, Schatten und Lichtbolzen. Die ersten vier bekommen pro Bild dieselbe wiederverwendete Liste aus Motiv, Pose, Position und Maßstab. Bewegungsart und Kontur sind vergleichbar. Die Vektoransicht bleibt beim Heranzoomen scharf. Bei Bildkacheln sind Abtastung und Glättung sichtbar.

| Variante | Praktischer Aufbau | Grenze |
|---|---|---|
| SVG | Gruppen pro Figur. Nur geänderte Gelenke und Positionen schreiben. | Eigener DOM-Baum je Figur. Dieser Versuch spielt abgetastete Phasen ab. Der A0-Produktpfad mit WAAPI wird separat gemessen. |
| Canvas 2D | Einmalig alle Motive in einen Bildatlas zeichnen. Pro Bild ein `drawImage` je sichtbarer Figur bzw. Bolzen. | Erste Rasterung kostet Zeit. Neue Ausstattung oder Körperformen erfordern andere Kacheln. |
| WebGL 2 | Ein Texturatlas und ein dynamischer Instanzpuffer mit vier Zahlen je Instanz. Ein einziger `drawArraysInstanced`-Aufruf. | Eigene Shader, Alpha-Konventionen und Ressourcenverwaltung. Für einen Produkteinsatz fehlt u. a. die Wiederherstellung nach Kontextverlust. |
| PixiJS 8.14.3 | Texturfenster desselben Atlas, wiederverwendete Sprites, WebGL-Renderer, keine zweite Uhr. Die Messung zählt tatsächliche GL-Zeichenbefehle. | Zusätzliche Bibliothek und Initialisierung. Dieser Versuch nutzt weder Filter noch individuelle Materialien, welche das Batching aufteilen können. |
| Formationen | Canvas-Zusatzversuch. Unter 60 Pixeln Figurhöhe bis zu fünf gleichartige Figuren in einer Reihe als gemeinsames Bild, fünf Posen, höchstens 64 vorgehaltene Reihenbilder. | Weniger individuelle Phasen und verringerte Auflösung. Der Vergleich untersucht hier eine gestalterische Vereinfachung. |

## Ergebnisse

**Cloud, Chromium 156.0.8078.79 headless auf Linux, AMD EPYC 9V74, Kontingent 4 Kerne und 16 GiB.** Browser 1.120 × 840 CSS-Pixel, DPR 1. Die Zeichnung belegt intern 1.024 × 512, in der Seite 1.030 × 515 CSS-Pixel. Keine CPU-Drosselung per CDP. Kein zugängliches Hardware-Grafikgerät. [Serie A](messwerte.json) erzwang ANGLE mit **SwiftShader**, also softwarebasierte Grafik im GPU-Prozess. [Serie B](cpu.json) deaktivierte die Beschleunigung und den Software-GL-Pfad. Keine Ableitung von Laptop-FPS oder Hardware-GPU-Auslastung.

Pro Renderer eine neue Seite je Durchgang, pro Szene mindestens 320 ms Einlaufzeit und mindestens 1.600 ms Messfenster. Jeweils dieselbe Abfolge mit aufsteigender Figurenzahl, abschließend doppelte Vergrößerung. Die Reihenfolge der Renderer wurde für den zweiten SwiftShader-Durchgang umgekehrt. rAF-Intervalle enthalten auch Verzögerungen durch den Browser. Die JS-Zeit im JSON umfasst Projektion und Zeichenauftrag, asynchrone Rasterung und Ausgabe sind darin nicht vollständig enthalten. Zwei rAF nach Initialisierung sind ein Annäherungswert, kein Nachweis der physischen Bildausgabe. Durchlaufende Prozesse, Shader-Caches und Kaltstart beeinflussen den Vergleich. Die CPU-Prozente beziehen sich auf die Differenz der Prozesszeiten nach CDP, 100 % entsprechen einem Kern. RSS enthält geteilte und bereits belegte Seiten, der JS-Heap unterliegt der GC.

**SwiftShader.** Zellen zeigen Bildtakte pro Sekunde / p95 der Bildabstände in Millisekunden. Arithmetisches Mittel der beiden getrennten Werte. Bei weniger als 20 Abständen in einem Lauf entfällt p95 in den Tabellen. Bei 300 und 600 SVG-Figuren entstanden teils nur ein bis zwei Abstände pro Lauf. Das reicht allein für die Aussage, dass die Darstellung hier stockt.

| Elemente | SVG | Canvas | WebGL 2 | PixiJS | Canvas-Reihen |
|---|---|---|---|---|---|
| 2 | 8,7 / – | 56,6 / 25,0 | 58,8 / 16,7 | 38,9 / 50,0 | 56,3 / 25,0 |
| 10 | 4,5 / – | 45,2 / 41,7 | 56,6 / 33,3 | 29,1 / 58,4 | 54,7 / 25,0 |
| 30 | 3,9 / – | 35,4 / 50,0 | 50,7 / 33,3 | 24,6 / 75,0 | 46,3 / 50,0 |
| 100 | 1,9 / – | 38,0 / 50,0 | 41,3 / 41,7 | 23,9 / 75,0 | 56,9 / 25,0 |
| 300 | 0,5 / – | 31,2 / 50,0 | 24,5 / 66,7 | 17,1 / 100,1 | 51,0 / 33,3 |
| 600 | 0,5 / – | 26,5 / 58,4 | 27,7 / 66,7 | 14,3 / 150,0 | 48,8 / 33,4 |
| 600 · 2× | 0,9 / – | 25,5 / 75,1 | 30,5 / 58,3 | 12,5 / – | 44,5 / 41,6 |

**Start und Belastung bei 600 Elementen, einfache Vergrößerung.** Initiale Zeit bis zum zweiten Bildtakt nach Einsatzbereitschaft bei zwei Figuren, beide Läufe einzeln. Für die laufende Last Mittel der beiden Durchgänge. RSS der Prozesse getrennt lesen.

| Variante | Start 1 / 2 (ms) | CPU Renderer / GPU-Prozess (%) | RSS Renderer / GPU-Prozess (MiB) | JS-Heap (MiB) | Befehle je Bild |
|---|---|---|---|---|---|
| SVG | 1132 / 104 | 9 / 330 | 453 / 384 | 3,0 | 600 Gruppen + FX |
| Canvas | 3528 / 1773 | 11 / 380 | 245 / 244 | 4,9 | 602–604 Bilder |
| WebGL 2 | 1817 / 1645 | 8 / 387 | 235 / 270 | 4,9 | 1 GL |
| PixiJS | 1834 / 2248 | 6 / 388 | 245 / 361 | 7,2 | 1 GL |
| Canvas-Reihen | 1745 / 405 | 10 / 386 | 234 / 292 | 5,1 | 122–124 Bilder |

**Kontrolle mit deaktivierter Grafikbeschleunigung.** Ein Durchgang mit reinem CPU-Pfad und denselben Szenen.

| Elemente | SVG | Canvas | Canvas-Reihen |
|---|---|---|---|
| 2 | 60,0 / 16,7 | 59,4 / 16,7 | 59,4 / 16,7 |
| 10 | 58,1 / 16,8 | 60,0 / 16,7 | 60,0 / 16,8 |
| 30 | 40,8 / 50,0 | 59,4 / 16,8 | 55,0 / 16,8 |
| 100 | 21,8 / 66,7 | 60,0 / 16,7 | 58,8 / 16,7 |
| 300 | 3,8 / – | 56,3 / 33,3 | 58,8 / 16,8 |
| 600 | 3,4 / – | 50,6 / 33,3 | 59,4 / 16,8 |
| 600 · 2× | 6,1 / – | 58,1 / 16,8 | 54,4 / 33,3 |

**Was die Messung trägt.** Im reinen CPU-Lauf war die SVG-Probe bei zwei Personen nach 201 ms bereit, Canvas nach 657 ms, der Reihenversuch nach 567 ms. Im Duell und mit zehn Personen kam SVG hier auf rund 60 Bildtakte. Bei 30 Figuren sank der Wert auf 40,8. Unter SwiftShader zeigte bereits das SVG-Duell starke Ruckler. Diese Differenz zwischen zwei Softwarepfaden ist größer als viele Unterschiede zwischen den Bibliotheken. Ohne Gegenprobe auf realen Geräten wäre die Ablösung der heutigen Nahansicht spekulativ.

Bei 600 Elementen senkte der Reihenversuch die CPU-Zeit des Renderers von 102,6 % auf 39,0 % eines Kerns im CPU-Lauf. Die Rasterung einer Reihe wurde auf fünf Phasen reduziert und das Bild wiederverwendet. Mehrere Änderungen wirken hier gemeinsam. Die ersten drei Größen verwenden für beide Canvas-Varianten denselben Pfad. Ihre Abweichungen zeigen die Streuung. Bei doppelter Vergrößerung blieben nach der groben Sichtprüfung 286 Einzelbilder bzw. 310 Soldaten in 62 Reihen zum Zeichnen übrig. Teilweise angeschnittene Reihen werden als Ganzes verarbeitet.

**Kein Wechsel allein für Batching.** Beide GL-Varianten kamen mit einem Zeichenbefehl aus, doch der SwiftShader-Prozess verbrauchte bei 600 Elementen in beiden Fällen fast vier CPU-Kerne. Das ist eine CPU-Last im Grafikprozess. Aus dem Versuch folgt keine Rangfolge für reale GPUs. PixiJS bleibt interessant, wenn viele Materialien, Kameraebenen, veränderliche Texturen und Ressourcenverwaltung gemeinsam gebraucht werden. Für den aktuellen Satz ist der beobachtete Vorteil der vereinfachten Darstellung deutlicher. Die geeignete Grenze zwischen Einzel- und Reihenansicht muss mit tatsächlicher Szene, Farbe, lesbaren Silhouetten und Größenwechsel geprüft werden.

## Warum die Wahl vom Maßstab abhängt

- **Nahaufnahme.** Im Zweikampf sieht man sofort, wie die Kanten der vorgerasterten Figuren beim Vergrößern weicher werden. 20 Phasen in 1.480 ms entsprechen nur 13,5 neuen Gelenkposen pro Sekunde, selbst wenn der Browser 60 Bildtakte liefert. Für den Helden sind die durchgängige Gelenkbewegung, live wechselnde Ausrüstung und handgenaue Effektanker wertvoll. Die bestehenden Rezepte trennen bereits [Aufbau, Abgabe, Spur und Kontakt](../../AVERETH_UI_EXPERIMENT_IV/BAUKASTEN.md). Deshalb die Gelenke und Rezepte als Quelle behalten.
- **Gruppe.** Den vorderen Bereich mit wenigen vollständigen Figuren zeichnen. Entfernte oder ruhende Akteure können ein vorgegebenes Bild teilen. Bei Zoom oder aktiver Handlung in derselben Phase auf die volle Figur wechseln. Bildschlüssel müssten Körper, Ausrüstung, Haltung, Maßstab und Phase enthalten. Die Probe belegt die gemeinsame Projektion, keinen dynamischen Wechsel aller denkbaren Outfits.
- **Taktische Ansicht.** Kompakte Reihen und reduzierte Animationsphasen senken Zeichenaufwand. Für 1.000 Einheiten wären beispielsweise 200 Bilder aus fünf Figuren möglich. Das ist eine Zählung, keine Messung. Die Orientierung am projizierten Maßstab verhindert, dass die Qualität des gerade betrachteten Akteurs allein wegen der Zahl entfernter Einheiten sinkt.
- **Strategische Übersicht.** Ein Banner oder eine Silhouette pro Formation reicht für Richtung und Zugehörigkeit. Namen, Auswahl, Gebiet und weitere Informationen dürfen nur aus freigegebenen Projektionen stammen. Für eine solche Karte liegt die wichtigste Arbeit bei Sichtprüfung, Kamerakoordinaten und Auswahl. Sie braucht keine individuellen Gelenke pro Soldat.

Vier Körper, 20 Posen und ein Effekt belegen hier bereits 2.592 × 2.016 × 4 Byte, also **19,93 MiB pro RGBA-Bild**, vor zusätzlichen Kopien, Decodierung und Texturspeicher. 100 einzelne Kostümvarianten mit je 20 Posen dieser Kachelgröße würden rechnerisch rund 492 MiB pro Bewegungsart belegen. Der Versuch spricht für bedarfsgerecht erzeugte, platzbeschränkte Bildspeicher für tatsächlich sichtbare Wiederholungen und eine obere Speichergrenze pro Szene. Bei einem Ausbau zuerst leere Kachelränder beschneiden, Maßstufen getrennt backen und ungenutzte Bilder freigeben. Der feste Atlas dieses Labors bleibt ein Kostenbeispiel.

**Gestalterische Grenzen.** SVG eignet sich besonders für veränderbare Gelenke, Masken und scharfe Silhouetten. Canvas kann eine gemeinsame Spur, Bodenschatten und entfernte Reihen unmittelbar übereinanderlegen. Instanzdaten können später auch Farbe, Material oder Windversatz tragen. PixiJS nimmt die Pflege des Szenenbaums, der Sprite-Stapel und Texturen ab. Ein Wechsel zu unterschiedlichen Filtern oder Mischmodi je Figur kann diese Stapel wieder aufbrechen. Die Probe misst ein gemeinsames Material. Farbeffekte per Shader und individuelle Masken sind hier nur Perspektiven.

**Technik und Kosten.** Natives Canvas 2D, SVG und WebGL 2 benötigen keine zusätzliche ausgelieferte Bibliothek. Der kurze eigene WebGL-Pfad in [renderer.js](renderer.js) unterstützt nur die eine Textur und den festen Shader. PixiJS 8.14.3 ist MIT-lizenziert. Das konkrete minifizierte Distributionsskript umfasst 710.225 Byte, mit gzip -9 hier 197.621 Byte. Ein auf benötigte Module zugeschnittener Build könnte kleiner ausfallen. Bei einer Übernahme müssen die Lizenzhinweise der tatsächlichen Lieferung samt transitiver Abhängigkeiten geprüft und erhalten werden. Bibliothek und Paketcache bleiben außerhalb des Repositories. Eine eigene Desktop-Hülle könnte dieselben browserbasierten Zeichner einbetten. Auch dann sind Erzeugung und Freigabe der Bilder, Umschalten des Kontexts und DPI-Wechsel zu prüfen.

**Weitere Ansätze.** WebGPU wurde in diesem Chromium als `unavailable_software` gemeldet. Die PixiJS-Dokumentation empfiehlt für den produktiven Einsatz derzeit WebGL und bezeichnet den WebGPU-Pfad als experimentell. Eine zusätzliche Bindung an dessen Kontext und Shader wäre auf dieser Maschine nicht abnehmbar. Ein `OffscreenCanvas` in einem Worker käme für eine teure Atlaserzeugung infrage. Die CPU-Kosten, Speicherbelegung und Verzögerung bis zur ersten Kachel blieben dabei zu prüfen. Das Verschieben der Arbeit allein verringert die Rasterkosten nicht.

Technische Quellen zum Abgleich mit den eigenen Versuchen – [PixiJS zu Batching und Culling](https://pixijs.com/8.x/guides/concepts/performance-tips), [Rendererstatus](https://pixijs.com/8.x/guides/components/renderers), [getestetes Paket und Lizenz](https://www.npmjs.com/package/pixi.js/v/8.14.3), MDN zu [Instanzen](https://developer.mozilla.org/en-US/docs/Web/API/WebGL2RenderingContext/drawArraysInstanced), [WebGPU](https://developer.mozilla.org/en-US/docs/Web/API/WebGPU_API) und [OffscreenCanvas](https://developer.mozilla.org/en-US/docs/Web/API/OffscreenCanvas).

## Nachmessen

Die Offline-Sichtung benötigt für SVG, Canvas und WebGL lediglich den Ordner. Der Messlauf benötigt zusätzlich Node 24, Playwright und Chromium. `messen.cjs` erfüllt die Anfragen des Browsers aus den lokalen Dateien über Playwright. Die Cloud-Richtlinie sperrte direkte `file:`-Navigation in ihrem verwalteten Chromium. Für die Vollmessung das exakt verwendete Pixi-Paket in `.local` entpacken. Eine bestehende Playwright-Installation kann über `NODE_PATH` verwendet werden.

```bash
cd recherche/AVERETH_UI_RENDERING_ARCHITEKTUR/labor
mkdir -p .local
npm install --prefix .local --ignore-scripts --no-save playwright@1.62.1
export NODE_PATH="$PWD/.local/node_modules"
npm pack pixi.js@8.14.3 --ignore-scripts --pack-destination .local
tar -xzf .local/pixi.js-8.14.3.tgz -C .local package/LICENSE package/dist/pixi.min.js
export AVERETH_CHROMIUM_EXECUTABLE=/usr/bin/chromium
node messen.cjs .local/swiftshader.json
node messen.cjs --cpu .local/cpu.json
```

Der Export liegt bereits bei. Bei Bedarf reproduziert `node export.mjs /pfad/zu/avereth-engine` die beiden Ressourcen aus dem festen A0-Commit. Keine Netzaufrufe der Demo, keine Modellzugriffe. Der Profilaufruf im Produkt gehört gesondert zur Testarchitektur 2.0.
