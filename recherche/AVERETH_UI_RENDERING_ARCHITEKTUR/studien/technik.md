# Was einen Hieb glaubwürdig macht

[Zum Architekturbericht](../README.md) · [Klingenwacht](atelier/index.html) · [Drachenfurt](tusche/index.html) · [Messskript](../fuss.mjs)

**Der größte messbare Gewinn dieser Bewegungsstudie liegt am Standfuß.** Beim weiten Hieb sank die maximale Abweichung des Knöchels von 2,56 auf 0,77 Zeichnungseinheiten. Das gelang im bestehenden SVG-Modell mit denselben Schlüsselposen und Zeitpunkten. Für die Gestaltung lohnt es sich, Körper, Ausrüstung und Stoff getrennt zu beurteilen.

## Ein Standfuß, zwei Rechenwege

Avereth verwendet bereits inverse Kinematik (IK). Aus der Lage von Hüfte und Knöchel berechnet `rig-form.js` die Winkel der beiden Beinsegmente. A0 löst das für jede gezeichnete Pose und interpoliert anschließend Hüfte und Gelenkwinkel einzeln. Selbst bei zwei identischen Fußzielen kann der Knöchel dazwischen einen Bogen beschreiben. Dieses Rutschen ist in der [Arbeit von Kovar, Schreiner und Gleicher](https://graphics.cs.wisc.edu/Papers/2002/KSG02/) beschrieben. Die folgende Lösung ist auf Avereths ebene Zweibeiner zugeschnitten.

Im Experiment prüft `plantedFeet` in `rig.js` benachbarte Posen. Nur wenn derselbe Knöchel bei waagerechter Sohle am selben Bodenpunkt steht, berechnet der Clip die Beinwinkel **nach** der Interpolation der Hüftposition an den vorhandenen Zwischenpunkten erneut. Die vorgegebenen Posen bleiben gleich. Gehen, Rennen, Schleichen, Sturz und andere Körpermodelle wie der Wolf bleiben ausgenommen. Die Berechnung erfolgt beim Aufbau der Gelenkspuren.

| Bewegung mit Schwert | Anteil der Bewegung | Knöchelziel (x, y) | A0 max. | Experiment max. |
|---|---:|---:|---:|---:|
| Kampfbereitschaft | 0–100 % | 48, 187 | 0,435 | 0,010 |
| Hohe Deckung | 50–68 % | 124, 187 | 0,082 | 0,008 |
| Querschlag | 46–65,5 % | 117, 187 | 0,746 | 0,043 |
| Überkopfhieb | 48–67 % | 131, 187 | 0,726 | 0,199 |
| Weiter Hieb von oben | 44,5–67 % | 131, 187 | 2,556 | 0,766 |

**Nachmessen.** [fuss.mjs](../fuss.mjs) mit Node 24.22.1 über `node fuss.mjs /pfad/zu/avereth-engine` einmal auf [Atlas IV / A0](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/2a3df80ae9e1019c907a3dc617579408de0c63a6/avereth-engine) und einmal auf dem [Experiment](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/experiment/ui-rendering-architecture/avereth-engine) aufrufen. Das Skript liest die von `playRig` erzeugten Transformationsspuren eines Kriegers ohne Eintrittsblende oder zusätzliche Zeitverschiebung. Je 1.001 gleichmäßig verteilte Zeitpunkte pro Intervall, lineare Zwischenwerte, zwei Beinsegmente à 42 Einheiten. Gemessen ist der größte euklidische Abstand zum Sollpunkt im lokalen 160 × 200 großen Bildraum. Zwischen den Stützpunkten bleibt ein Restfehler. Der Versuch erfasst weder Bildschirmpixel noch Bildrate oder alle Bewegungsvarianten.

## Worauf bei der Sichtung achten

1. **Proportion und Gewicht.** In der [Klingenwacht](atelier/index.html) „Schritt“ und „Gelenke“ wählen. Zuerst Becken, Standbein, Ferse und Abrollen verfolgen. Im „Schwung“ soll die Last sichtbar über das stützende Bein wandern, bevor die Klinge ausläuft. Für unterschiedliche Staturen Schulterbreite, Becken, Rumpf und Gliedmaßen zusammen entwerfen. [ANSUR II](https://www.openlab.psu.edu/datasets/ansur2/) zeigt die Vielfalt realer Maße einer begrenzten militärischen Stichprobe. [Fukuchi et al., Abb. 2, 3 und 6](https://pmc.ncbi.nlm.nih.gov/articles/PMC5922232/) zeigen gemessene Gelenkwinkel und Bodenkräfte beim Gehen. Beides dient als Anschauung, keine feste Kopfhöhenformel.
2. **Hand und Ausrüstung.** In einer angehaltenen Pose Waffe und Rüstung wechseln. Finger sollen den Griff umschließen, Panzerplatten an den Gelenken überlappen. Für Einhänder führt die Hand die Waffe. Am Zweihänder folgt die zweite Hand einem weiteren Griffpunkt per [Zweigelenk-IK](https://esotericsoftware.com/spine-ik-constraints). Nahe der Streckgrenze Beugerichtung stabil halten. [Ein- und Zweihandgriffe](https://esotericsoftware.com/blog/Holding-Items-Spine-Tips-10) und [kombinierte Skins](https://esotericsoftware.com/spine-runtime-skins) erklären, wie wenige Griffarten mit vielen Gegenständen auskommen. Die sichtbaren Teile stammen im Spiel aus derselben bestätigten Ausrüstungsrevision.
3. **Stoff und Silhouette.** In der [Drachenfurt](tusche/index.html) von „Atemzug“ zu „Lichtklinge“ wechseln. Die Seide entsteht aus zwei veränderlichen Konturen. Das passt zu Tusche und frei fließenden Säumen. Für bestickten Stoff kann ein [gewichtetes Dreiecksnetz](https://esotericsoftware.com/spine-weights) das Muster mitführen. Zusätzliche [Eckpunkte an Biegezonen](https://esotericsoftware.com/blog/mesh-creation-tips-vertex-placement) und [durchgezeichnete verdeckte Flächen](https://esotericsoftware.com/blog/How-to-cut-your-assets-for-animation) vermeiden Knicke und Löcher. Starre Klingen behalten ihre Form.
4. **Rhythmus.** [Ausholen](https://esotericsoftware.com/blog/Anticipation-Animating-with-Spine-7), rasche Beschleunigung und [Nachschwingen](https://esotericsoftware.com/blog/Follow-through-and-overlapping-action-Animating-with-Spine-8) brauchen unterschiedliche [Zeitkurven](https://esotericsoftware.com/spine-graph). In Avereth darf der Umhang gedämpft nachlaufen. Griff, Geschoss, Ton und belegte Trefferreaktion behalten ihre gemeinsamen Zeitmarken. Überspringen beendet die Darstellung sofort.

## Was andere Teams konkret gelöst haben

| Primärquelle | Vorgehen im Spiel | Übertragung auf Avereth |
|---|---|---|
| [Battle Brothers · Entwicklungstagebuch 5](https://battlebrothersgame.com/dev-blog-5-concept-art-explaining-battle-brothers-character-art-style/) | Das Team erprobte animierte Ganzkörperfiguren. Wegen der vielen Waffenhaltungen und Rüstungen wechselte es zu Büsten mit austauschbaren Köpfen, Helmen und Waffen. | Für die [taktische Übersicht](../labor/README.md) Identität, Waffe und Seite erkennbar halten. Die volle Gelenkfigur lohnt sich besonders im Duell. |
| [The Battle for Wesnoth · AnimationWML](https://wiki.wesnoth.org/AnimationWML) | Der dokumentierte Bogenschuss koordiniert Figur, Pfeil und Klang relativ zum Kontaktzeitpunkt. Treffer und Fehlschlag wählen unterschiedliche Klänge. | Ein Kontaktpunkt pro bestätigtem Ereignis in `combat-timeline.js`. Unterschiedliche Materialien und Gesten können dasselbe Rezept verwenden. |

## Werkzeugentscheidung

| Werkzeug | Sinnvoller Einsatz | Grenze |
|---|---|---|
| SVG und Canvas 2D | Gelenke und austauschbare Teile im Browser, gezeichnete Konturen und Licht. Erste Wahl für den nächsten Figurenentwurf. | Eigene Werkzeuge für Posen, Überdeckung und Abnahme erforderlich. Keine zusätzliche Laufzeitlizenz. |
| [PixiJS Mesh](https://pixijs.com/8.x/guides/components/scene-objects/mesh) | Texturierte Stoffe, Bänder und größere Sprite-Gruppen. | Gelenksteuerung bleibt eigene Arbeit. [PixiJS 8.14.3, MIT](https://raw.githubusercontent.com/pixijs/pixijs/v8.14.3/LICENSE) verlangt bei Weitergabe den Erhalt der Lizenz- und Urheberhinweise. Das [Labor](../labor/README.md) misst Sprites, keine verformten Stoffe. |
| [Spine](https://esotericsoftware.com/blog/Skins-for-equipped-items-Spine-Tips-11) | Visueller Editor für Gewichte, Ausrüstung und [Sekundärbewegungen](https://esotericsoftware.com/spine-physics-constraints). Bei vielen extern erstellten Kostümen interessant. | [Editorvertrag § 2](https://esotericsoftware.com/spine-editor-license) und [Laufzeitlizenz](https://esotericsoftware.com/spine-runtimes-license) prüfen. Für Vertrieb ohne einzelne Spielerlizenzen gelten u. a. gültige Editorlizenz bei Erstellung und Änderungen, Mitlieferung der Lizenz und Grenzen für verändernde Dritte. Relevant für öffentliche Forks. |
| [Godot Skeleton2D](https://docs.godotengine.org/en/stable/tutorials/animation/2d_skeletons.html) | Visuelles Gewichten von Polygonen in einem späteren eigenständigen Client. | Eigene Szenen und Eingabeintegration nötig. [MIT und Drittkomponenten](https://godotengine.org/license/) einschließlich der jeweiligen Hinweise berücksichtigen. |

Die Quellen belegen Verfahren und Lizenzbedingungen. Die Studien verwenden eigene Zeichnungen. Für Spine und Godot wurde kein Laufzeitvergleich durchgeführt.
