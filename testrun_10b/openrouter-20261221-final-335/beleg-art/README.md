# Bühnenanschluss und Kampfvorschau

Ausgehend von `1e330921` enthalten `df55a385ba0e9bbf9b8a221ba94a954a6dc48a4d` und `37506df1dd121e94678c7b60834f8d32517411e1` die Änderungen in der Arbeitskopie von 4.3.0-c.6.6.334. Kein Versionswechsel und kein Push.

Die Bühnenprojektion erkannte nur klassische Jagden. Sie verwendet jetzt auch die sichtbare Spezies und den Rang aus erzeugten Jagden und Lagern. Öffentliche, noch gültige Bewaffnung oder die beim Gefecht belegte Ausrüstung ergänzt die bestehende NPC-Figur. Verborgene Ausrüstung und private Kampfvorlagen bleiben außen vor. Nine Keys bekommt die zum öffentlichen Aussehen passende Krabbe, obwohl die Kampfvorlage anders heißt. Keine neuen Zeichnungen. Die Freilandkulisse nutzt bei fehlendem Motiv das örtliche Atlasgelände. Das Palisadenbild blieb auf Innenräume beschränkt, da es eine Höhle zeigt. Ein erzähltes Gewölbe erhält die Kryptakulisse, ohne damit Dungeonmechanik zu erhalten.

## Vier archivierte D2-Züge

Die Originaleingabe wurde gegen den Stand unmittelbar davor erneut in der Engine ausgeführt. Angriffsreihenfolge und HP stimmten. Neu erzeugte Ereignisse ergaben nach JSON-Rundlauf und Wiedereinlesen jeweils den vollständigen validen Endzustand. Die Gegenprobe in lokalem Chromium lud die Bühne mit diesen Archivständen und wählte bei Iris und Wren den Angriff über die UI. Die folgenden Werte stehen in [checks.log](checks.log), [vorher-ui.log](vorher-ui.log), [nachher-ui.log](nachher-ui.log) und [iris-44.log](iris-44.log).

| Zug | Prüfung | HP | Weltkopien in preview |
| --- | --- | --- | --- |
| WrenRR M55 | Plumb als Elitehäuptling mit Speer, Wynne mit Bogen. Flächenangriff per Schamanenziel und Schritt erreichbar. Alle drei Gegner handeln je einmal. | 105 → 33 | 14 → 2 |
| IrisR M41 | Räuber mit Messer, Gewölbe auch M44 als Krypta. Doppelte Aktion vor der nächsten eigenen Wahl angekündigt. Räuber → Spieler → Räuber. | 70 → 17 | 2 → 1 |
| Pike M7 | Vor Kampfbeginn Müllerin und drei Schleime. Nur die Eröffnung aus dem Hinterhalt, keine Doppelwarnung. | 85 → 85 | 6 → 2 |
| Cairn M29 | Nine Keys als Boss mit Krabbenkörper. Nach dem Hinterhalt eine Gegneraktion, keine Doppelwarnung. | 115 → 96 | 4 → 2 |

Die Vorschau benennt mögliche Züge aus sichtbarer Initiative, einschließlich Gleichstand. Die echten Eröffnungsregeln bleiben unverändert. Ein reiner Annäherungsschritt, ein laufender Kampf und unsichtbare Gegner erzeugen keine irreführende Doppelwarnung. Ob ein Schritt das gewählte Flächenziel erreicht, entscheidet die reguläre Aktionsprüfung. Das Auslesen englischer Fehlermeldungen entfällt.

Ein bereits gewählter Angriff benötigt keine erneute Probe aller alternativen Ziele und Reichweiten. Messung nur für die vier einzelnen Aufrufe von `preview`, mit identischen Abhängigkeiten und getauschtem Vorschaucode. Die Zahl der Aufrufe von `structuredClone` für komplette Welten sank in Summe von 26 auf 7. Keine Aussage über die Laufzeit ganzer Züge. Für die noch offene Auswahl bleiben Alternativen verfügbar.

Pikes Schild lag bei 1400 × 1000 zuvor 28 Pixel unter der sichtbaren HUD-Kante, jetzt 3 Pixel darüber. Alle drei Plätze blieben bei sieben Breiten von 760 bis 1440 Pixeln ohne Scrollen erreichbar, siehe [hud.log](hud.log).

## Prüfung vor Zusammenführung

[art-check.json](art-check.json) enthält 84 bestandene Tests in zwölf Dateien, keine Auslassungen. In [quick.json](quick.json) zeigte die erste kombinierte Prüfung eine veraltete Erwartung für Sera. Ihr öffentlicher Bogen ist seit Zug 6 in der Gilde und am Tor belegt. Der angepasste Test prüft zusätzlich den unbewaffneten Schreiber. Weitere Gegenproben umfassen verdeckte Figuren, erloschene Fakten, erzeugte Lager vor und nach Ankunft, Wiederladen und Abreise sowie alle fünf erzeugten Ruinenbesetzungen.

Aus dem Verzeichnis `avereth-engine` lassen sich die Einzelprüfungen mit den hier abgelegten Hilfsdateien wiederholen. Die Bühnenprüfung nutzte den lokalen Chromium-Testadapter ohne Modell- oder Netzwerkzugriff. Die abschließende SillyTavern- und Releaseprüfung erfolgt separat im integrierten Stand.

```sh
node tools/test_profile.mjs quick --json -- stage_combat.test stage_portraits.test stage_scenery.test k_stage_browser.test wild_stage.test stage_portraits_cast.test stage_rig_cast.test stage_resident.test stage_visibility.test k1_projection.test r281_combat_choice.test wild_encounters.test
node /workspace/fpass/beleg-art/checks.mjs
node /workspace/fpass/beleg-art/stage.mjs --compare
node /workspace/fpass/beleg-art/hud.mjs
```
