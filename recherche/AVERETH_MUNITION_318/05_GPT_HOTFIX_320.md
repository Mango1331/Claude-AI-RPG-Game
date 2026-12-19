# Avereth .320 – abschließender Munitions-Hotfix

**19.12.2026 · ausdrücklich beauftragte Korrektur der drei Restbefunde** aus [der .319-Gegenreview](04_GPT_KORREKTUR_GEGENREVIEW_319.md).

- Produktbranch A0: `experiment/211-openrouter-helper-single-runner`.
- Basis `66a0deece3d8e7505f6f1af1c9cfbc84e0c1f973` (.319).
- Hotfix [`b2b42a16`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/b2b42a164781b8c5340970d1a177d211721b8572) · Engine `4.3.0-c.6.6.320`. Commit auf dem bestehenden Branch, Remote-HEAD verifiziert. Kein weiterer Branch.

## Umsetzung

| Restbefund | Lösung |
|---|---|
| G319-01 | Eindeutige normale Pfeilnamen (Arrow/Arrows, Standard Arrow(s), Common F-Rank Arrow(s)) werden über die gemeinsame Vorlagenauflösung, den Warenschlüssel und die Preistabelle als Standardpfeile erkannt. Kauf, Laden und Verschießen verwenden dieselbe Sorte wie der mechanische Handel. 1 Gold/Stück, +0, kein Effekt. Höhere Qualität/Ränge und nicht eindeutige Namen werden nicht zur Standardmunition umgedeutet. |
| G319-02 | `ammoFromName` erkennt den exakten kanonischen Effektzusatz in Klammern, den `quiverName` ausgibt. Bestehende Qualitäts- und Ranggrenzen gelten unverändert, auch Everfull erst ab C; beliebige Klammerprosa verleiht keinen Effekt. Das gleiche Profil und sein Preis bleiben bei erzähltem Angebot, Kauf und Ausrüstung erhalten. |
| G319-03 | Ist der Köcher nach einem legitim begonnenen Angriff wegen eines tatsächlich erhaltenen Pfeils noch voll, bleibt der Angriff gebucht. Der gewählte Nachfüllschritt kostet die Nebenaktion, bewegt null Pfeile und zeigt den Grund. Ein regulärer Schuss mit Verbrauch füllt normal nach. Allein oder vor dem Angriff in den vollen Köcher nachzufüllen bleibt unzulässig; keine neuen Pfeile oder Aktionen. |

Vier Funktionsdateien (`src/v4/items.js`, `src/v4/ammo.js`, `src/combat.js`, `src/display.js`), drei Regressionstests im vorhandenen `tests/v4/cp318_review.test.js`, Versionsabgleich in Manifest, Package, Util und README. Keine Änderung an Inhalts-/Balancetabellen, Modellverträgen oder gespeicherten Spielentscheidungen.

## Nachweis

- **Rot auf .319**: alle drei neuen Tests scheitern erwartungsgemäß (99 statt 3 Gold für drei Pfeile; Deep Quiver verliert Effekt; voller Spar-Köcher verwirft den Angriff).
- **Grün auf .320**: 105/105 gezielte Engine-Tests, darunter alle neun CP318/G319-Tests und die vorhandenen Ammo-, Gegenstands-, Gear-, MV317-, Richtpreis- und Handelstests.
- 4/4 Ammo-UI-Modelltests ohne Browser bestanden.
- Sechs Namensvarianten tatsächlich gekauft, geladen und verschossen; alle fünf magischen Köchereffekte über echte Angebote und Käufe geprüft, C-Rangsperre gegengeprüft; deterministisch erhaltener wie verbrauchter Pfeil im vollen Spar-Köcher getestet.
- Alle geänderten Ausgangsdateien und vorhandenen Testabhängigkeiten per Git-Blob mit .319 verglichen; ausschließlich die neun vorgesehenen Dateien im Produktcommit geändert, keine Löschungen. Veröffentlichte Blob-SHAs mit dem getesteten Stand identisch.
- Kein neuer vollständiger Release-, Chromium- oder isolierter ST-Test, keine Balance-Simulationen, keine Modellaufrufe und kein neues ZIP. Letzte vollständige dokumentierte technische Abnahme bleibt .319 (1.174/1.174, ST 80/80).

**Empfehlung:** .320 ist der gezielt geprüfte Kandidat für den nächsten persönlichen E-Rank-Bogen/Rogue-Usertest. Persönliche Installation nicht verändert, keine allgemeine Freigabe erklärt. Aus dem Produktbranch den vollständigen Erweiterungsordner `avereth-engine` aktualisieren; keine neue Karte, kein neues Preset, kein neues Lorebook erforderlich.
