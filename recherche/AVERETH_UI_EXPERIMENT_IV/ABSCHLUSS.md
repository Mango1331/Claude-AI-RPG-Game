# Abschluss der ersten UI-Phase · IV Plus

15.12.2026 · [ST-Installationspaket](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cedc7aef047655cba55b608a4596893874ba9ac7/recherche/AVERETH_UI_EXPERIMENT_IV/pakete/Avereth-UI-290-IV-Plus-Abschluss.zip) · [Prüfstand mit 94 Szenen](GALERIE.md) · [Persönliche Auswahl](USERFEEDBACK_ABNAHME.md) · [Messwerte und Einzelergebnisse](ABSCHLUSS.json)

**Stand zur unabhängigen Gegenprüfung.** Das Paket enthält den Produktstand [`9e570721aabceacf93bc7629e9032a10c7e60193`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/9e570721aabceacf93bc7629e9032a10c7e60193/avereth-engine) aus `experiment/290-ui-stage`. Die persönliche Freigabe steht aus. Die reguläre .290 auf `experiment/211-openrouter-helper-single-runner` bleibt auf `bc4de7331ba1bf06d8bac366860411d689489c7f`. Keine Übernahme und keine Beta-Freigabe.

## Kurze Gegenprobe

1. Im [Prüfstand](pruefstand/index.html) **Mage → Arcane Wave · zwei Bänder** öffnen. **A merken** drücken und **Druckfront** wählen. Nur A und B im mittleren Band werden getroffen. Der vordere Gegner C bleibt unbehelligt.
2. Unter **Rogue** beide Einträge zu **Long Lunge** vergleichen. Mit Annäherung siehst du einen einzigen Weg und den Sprungausfall. Aus der Nähe kommt der weite Ausfall ohne zusätzlichen Ortswechsel.
3. Unter **Ausrüstung** den schießenden Rogue, den Warrior mit Dolch und Schild und die drei Savant-Szenen vergleichen. Dazu in ST mit den [Bildern aus der Zielwahl](bilder/Abnahme/selection.jpg) prüfen, welche Information bereits vor dem Senden sichtbar ist.

![Bodenentladung und Druckfront mit derselben Zielwahl](bilder/Abnahme/Varianten.jpg)

## Was das Spiel jetzt zeigt

### Standardanimationen

| Fähigkeit oder Aktion | Standard | Interner Schlüssel |
|---|---|---|
| Mage · Arcane Wave | Bodenentladung | `rift` |
| Warrior · Cleave | Fallender Bogen | `falling` |
| Warrior · Deflect | Anheben | `high` |
| Rogue · Razor Cut | Quer vor der Brust | `cross` |
| Rogue · Piercing Thrust | Tief angesetzt | `low` |
| Rogue · Long Lunge mit Annäherung | Sprungausfall | `spring` |
| Rogue · Long Lunge bereits nah | Weiter Ausfall | `deep` |
| Allgemeines Ausweichen | Abtauchen | `duck` |

Die Vorgabe ist an die feste Fähigkeitskennung oder das allgemeine Ausweichen gebunden. Andere Fähigkeiten behalten die erste IV-Variante. Eine später erlernte Fähigkeit kann dieselbe Bewegungsform frei verwenden. Die Varianten, [Effektteile](BAUKASTEN.md) und der blaue Barriereschimmer bleiben erhalten. Die Bezeichnung Arcane Wave bleibt bestehen.

Bei Long Lunge enden beide Angriffe im Nahband. Der Abstand im Trefferbeleg allein würde die beiden Fälle verwechseln. Die Bühne prüft deshalb den unmittelbar vorausgehenden Weg der Aktion. Figur, Ziel, Runde und Aktionsplatz müssen übereinstimmen. Es muss eine tatsächliche Ortsänderung vor dem Angriff vorliegen. Ein separater Schritt, Verfolgung, fremder Weg oder Stillstand genügt nicht. Die Auswahl erzeugt keine Bewegung in der Engine.

### Ausrüstung und Klassenentwicklung

GPT-IV-01 ließ sich nachstellen. In der normalen Szene konnte der freie Klassenname den Mage auf die allgemeine Reisefigur zurücksetzen. Die Projektion übernimmt jetzt die Grundklasse aus `sheet.class`. Die Beschriftung verwendet weiterhin `className`. Die Optik bleibt im bestehenden Kampagneneintrag. Der Test umfasst alle drei Grundklassen und auch einen mehrdeutigen Namen mit mehreren Klassenwörtern.

![Fünf Ausrüstungssituationen je Grundklasse](bilder/Ausruestung.jpg)

Die Bühne liest dieselben getragenen Gegenstände wie die Engine über `weaponOf` und `itemOf`. Bei frei benannten Ausrüstungsstücken entscheidet die bekannte Familie. Ein passender Name kann die Form präzisieren, etwa vom allgemeinen Nahkampf zum Speer. Ohne erkennbaren Untertyp steht eine Schablone für die Familie, etwa eine Keule für schwere Nahkampfwaffen. Unbekannte Einzelanfertigungen erhalten daher keine garantierte eigene Silhouette. Eine leere Waffenhand bleibt leer.

- [Rogue mit Bogen](bilder/Abnahme/equip-rogue.jpg) schießt bei **Bow Shot** mit der gebuchten Munition. [Warrior mit Dolch](bilder/Abnahme/equip-warrior.jpg) schneidet beim physischen Basisangriff. Der [Mage mit Schwert](bilder/Abnahme/equip-mage.jpg) führt bei **Weapon Strike** einen Schwertschlag aus. Sein magischer Basisangriff bleibt magisch.
- Axt, Keule, Speer, Stab, Fokus und Faust verwenden die vorhandenen passenden Hieb-, Stoß- oder Faustbewegungen. Robe, Stoff ohne Rüstung, leichte und schwere Rüstung unterscheiden sich in der Form. Ein [ausgerüsteter Schild](bilder/Abnahme/shield.jpg) wechselt bei belegten Händen auf den Rücken. Die persönlichen Farben bleiben erhalten.
- [Leybound Savant in der Szene](bilder/Abnahme/savant.jpg) und [im Charakterbogen](bilder/Abnahme/profile.jpg) zeigen denselben entwickelten Mage. Im Handel sind die Hände für das Geschäft frei.

### Wahrnehmung vor dem Angriff

Die Szene und die Zielwahl beziehen ihren Wert aus derselben Sichtbarkeitsprüfung. Bei sichtbaren Gegnern kennzeichnen Augenform, Text und Tooltip die vier Fälle **Ahnungslos**, **Misstrauisch**, **Hat Alaric bemerkt** oder **Unbekannt**. Fehlende und unbekannte Angaben liefern keine Zusage für einen Hinterhalt. Verborgene Gegner bleiben ausgeblendet. Erst ein Treffer mit `crit.ambush` erhält den Hinweis „Hinterhalt“. Es gibt keine geschätzten Chancen.

[Szene vor der Wahl](bilder/Abnahme/awareness.jpg) · [Vorbereitung nach dem Markieren](bilder/Abnahme/selection.jpg)

![Vier sichtbare Wahrnehmungszustände in einer isolierten ST-Probe](bilder/Abnahme/awareness.jpg)

## Prüfung und Grenzen

Die Änderungen seit dem [vorigen Installationsstand](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cedc7aef047655cba55b608a4596893874ba9ac7/recherche/AVERETH_UI_EXPERIMENT_IV/pakete/Avereth-UI-290-IV-Plus.zip) betreffen im Produkt genau 19 Dateien unter `avereth-engine/src/ui/`. Außerhalb davon liegen Tests und Prüfwerkzeuge. Im Archiv änderten sich daneben nur die Startanleitung und die Prüfsummenliste. Inhalt, Importdateien, Regelwerk, Ereignisformat, Modellanbindung und alle bisherigen Ressourcen sind gleich geblieben.

Nach [01](../../01_ARBEITSWEISE_GPT_CODEX.md) decken das UI-Profil, die isolierte Integration und gezielte Aktionsproben die geänderten Grenzen ab. Schaden, Preise, Reichweiten, Kosten, Treffer, Progression, Rüstungsregeln und narrative Verarbeitung wurden nicht geändert. Die [bestehenden Abnahmebelege](TESTS.md) bleiben erhalten. Deshalb wurde kein weiterer kompletter Release- oder Replay-Lauf angesetzt.

| Probe | Ergebnis und Aussage |
|---|---|
| `npm run test:ui` | **456/456** in 81 Dateien, keine Auslassung, 140,7 s. T10 mit 5.041 Nachrichten bestand diesmal mit 0,164 ms Median beim Aktualisieren und 46,8 ms größtem Rekonstruktionsabschnitt. Der frühere Ausreißer bleibt in der Historie. Eine Einzelmessung garantiert keine konstante Laufzeit. |
| Gezielte Wiederholung nach Anpassung der Prüfhilfen | **19/19** aus `stage_final_*.test.js`, `stage_iv_gestures.test.js` und `stage_recipes.test.js`. Darunter beide Annäherungsfälle, unpassende Wege, geteilte Bewegungsformen, Munitionsbeleg, unveränderte Ergebnisse und versteckte Gegner. Diese Tests sind im Profil bereits enthalten. |
| `node tools/st_live/isolated.mjs --mode stage` | **47/47** unter ST 1.19.1. Darunter Erstellung, freie Eingabe, Kampf, reine Zielwahl, laufende Erzählung, Abbruch, Reload, langes Gespräch und schmale Ansicht. Die bewusst ausgelöste Stoppmeldung wurde erwartet. ST meldete unter anderem eine übersprungene Wischanimation und ergänzte fehlende Swipe-Metadaten. Die Prüfungen für Swipe und Wiederherstellung bestanden. |
| `node tools/st_live/stage_final.mjs` | **10/10** in drei separaten Testchats. Bereitstellung der Gegenstände über Testereignisse, An- und Ablegen über die Erweiterung, erneutes Laden jeder Klasse. Profil und Bühne behalten den Namen. Von fünf eingespielten Gegnern erscheinen nur vier. Das Markieren ändert weder Revision noch Ereigniszahl. Kein Modell- oder Testtreiberaufruf in dieser Probe. |
| Chromium und [Galerie](GALERIE.md) | **94/94** Szenen mit Vergleich zu III, ohne Browserfehler. Je acht Kostüm- und Ausrüstungsproben. Prüfung der Grundfigur, Ausrüstung und Farben beim Übergang, dazu Pause, Einzelteile, Schimmer und schmale Ansicht mit 390 × 844 Pixeln. Bei allen acht Entscheidungen beide Alternativen angeklickt und zum Standard zurückgekehrt. Alle elf früheren Filme angespielt und A/B-Vergleich geprüft. |
| Entpacktes ST-Paket | **10/10** mit mitgelieferter Karte, Mage-Start, Leser, Kampfziel, Atlas, Inventar und Profil. Die 314 vom isolierten Treiber installierten Laufzeitdateien stimmten bytegenau mit dem Archiv überein. Das Regelwerk lief einschließlich PULSE ohne erzwungenes Ergebnis. Alle 344 Prüfsummen stimmten vor und nach der Probe. |

**Befunde während der Prüfung.** Der alte Stand verfehlte die neuen Vorgaben für die Startvarianten und die Grundfigur mit freiem Klassennamen. In der neuen Galerie war zuerst beim Handel eine zweite, ältere Kopie der Ausgangsfigur sichtbar. Die Handelsprobe übernimmt jetzt in beiden Ansichten dieselbe Figur. Der erste Profiltest berücksichtigte die Großschreibung der ST-Überschrift nicht. Der Vergleich ist jetzt unabhängig von der Schreibweise. Beim Fortspielen benötigte das zunächst verkürzte Testprofil außerdem eine vollständige Klasseneigenschaft. Die Probe prüft das vollständige Profil mit `classDefErrors`. Diese Korrekturen am Prüfaufbau ändern die ausgelieferte Erweiterung nicht.

### Zusätzliche ST-Probe mit dem Leybound Savant

Drei voneinander unabhängige Kopien aus [User33](../../testrun_10b/user-20261215-024428-290/MANIFEST.md) erhielten dasselbe validierte Testprofil, eine silberne Flechtfrisur, violette Augen, grüne Kleidung, Schwert, schwere Rüstung und Schild. Die Klasse wurde als Ereignis eingesetzt. Die Probe belegt keine natürliche Entwicklung bis zur benötigten Stufe.

In einer angepassten lokalen Ausführung des [ST-Aufnahmeablaufs](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/52a197ec1e58612e0ff33ba2f5db356296ed1939/avereth-engine/tools/st_live/stage_film.mjs) wurde die ursprüngliche Eingabe je Szene über die Bühne ausgeführt. Vor der Eingabe, während der Bewegung, danach und nach dem Laden prüfte der Browser Grundfigur, Waffe, Rüstung, Schild, silberne Haare und violette Augen. Alle **12 Beobachtungen** stimmten. Die Prüfung kontrolliert die Darstellung in drei Testzuständen. Die Gegenstände und die Entwicklung verändern diese Ausgangszustände gegenüber dem Archiv. Ein unveränderter mechanischer Nachlauf der Originalkampagne war hier kein Prüfkriterium.

| Ausgangspunkt | Während der Aktion | Nach der Aktion |
|---|---|---|
| M11 | [Reise](bilder/Abnahme/during11.jpg) | Figur und Ausrüstung nach Ankunft und Reload erhalten |
| M15 | [Kampf und Flame Lance](bilder/Abnahme/during15.jpg) | [Savant nach Kampfende und Reload](bilder/Abnahme/reload15.jpg) |
| M75 | [Verkauf für 49 Gold](bilder/Abnahme/during75.jpg) | Figur und Ausrüstung nach dem Verkauf und Reload erhalten |

Jeweils genau zwei lokal beantwortete Anfragen für Erzählung und Extraktion, keine weitere Anfrage für die Darstellung. Sämtliche ST-Proben liefen in markierten Wegwerfinstallationen. Keine persönliche Installation, keine Anfragen an Modellanbieter und keine Kosten. Eine natürliche Kampagne, Antwortzeiten eines Anbieters und die visuelle Beurteilung auf dem persönlichen Gerät bleiben außerhalb dieser Prüfung.

## Installieren und vergleichen

**[ST-ZIP · Avereth-UI-290-IV-Plus-Abschluss.zip](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cedc7aef047655cba55b608a4596893874ba9ac7/recherche/AVERETH_UI_EXPERIMENT_IV/pakete/Avereth-UI-290-IV-Plus-Abschluss.zip)** · 345 Dateien, 44.120.324 Bytes. Enthalten sind die Erweiterung mit 34 Kulissen und Klangbank, alle drei Importdateien, `START-HIER.md` und `SHA256SUMS.txt`.

SHA-256 `47820c7d33b6d339233cf7c09f93c42288a6d19b9a10f55a0dc305c4a26a648c`

1. ST schließen und den bisherigen Ordner `avereth-engine` außerhalb des Erweiterungsverzeichnisses sichern. Die ZIP entpacken und den vollständigen neuen Erweiterungsordner unter `SillyTavern/data/<Benutzer>/extensions/` ablegen. Wer IV Plus schon eingerichtet hat, kann die drei Importe behalten.
2. Für eine frische Testinstallation nach `START-HIER.md` zuerst Weltinfo, danach Chat-Completion-Preset und Charakterkarte aus `Import` übernehmen. Die Verknüpfung der Weltinfo prüfen. Für eigene Spielzüge gelten die normalen Kosten der gewählten Verbindung.
3. ST neu starten und den Browser vollständig neu laden. In einer Testkampagne **✦ Bühne** öffnen. Für die Rückkehr zur vorherigen Fassung bei beendetem ST den gesicherten Ordner wieder einsetzen. Die Versionsnummer .290 allein unterscheidet diese Pakete nicht.

**Offline-Prüfstand** · `Avereth-IV-Plus-Abschluss-Spielproben.zip` mit 140 Dateien, 89.893.764 Bytes. SHA-256 `20e22b3ac816c5ec998889bb569de86b9694617e270dc65a5033eeb4c5c37a6e`. Die [Quellen des Prüfstands](pruefstand/index.html), [Bedienung](GALERIE.md) und elf früheren Filme liegen hier im Ordner. Der Prüfstand wird separat entpackt. `pruefstand/index.html` öffnet die aktuellen Varianten, `index.html` das Filmarchiv. Der Prüfbrowser sperrt `file://`. Die Tests verwendeten die lokalen Dateien über einen lokalen Server bzw. eine abgefangene Testadresse. Bei einer solchen Sperre im entpackten Ordner `python3 -m http.server 8765 --bind 127.0.0.1` starten und `http://127.0.0.1:8765/pruefstand/index.html` aufrufen.

Beide Archive können aus diesem Verzeichnis neu erzeugt werden. Der zweite Parameter des ersten Befehls ist der Ausgabeort. Der lokale UI-Checkout muss den angegebenen Produktcommit enthalten.

```sh
python3 -I paket.py /pfad/zum/UI-Checkout /tmp/Avereth-UI-290-IV-Plus-Abschluss.zip --abschluss
python3 -I spielproben.py /tmp/Avereth-IV-Plus-Abschluss-Spielproben.zip
```

## Referenzen und weitere Pflege

Beim ersten Abruf entsprachen `main` (`5bfc8312`), der UI-Branch (`5a562c09`), das bisherige Installationspaket (`217958ba`) und die reguläre Linie (`bc4de733`) den angegebenen Referenzen. Die zwischenzeitlichen Arbeiten an Weltgrundlagen und Kartenstudien auf `main` blieben unberührt. Die früheren Pakete [IV](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cedc7aef047655cba55b608a4596893874ba9ac7/recherche/AVERETH_UI_EXPERIMENT_IV/pakete/Avereth-UI-290-IV.zip) und [IV Plus](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cedc7aef047655cba55b608a4596893874ba9ac7/recherche/AVERETH_UI_EXPERIMENT_IV/pakete/Avereth-UI-290-IV-Plus.zip) sowie die Aufnahmen bleiben verfügbar.

| Teilpaket | Verifizierter Commit auf dem UI-Branch |
|---|---|
| Standards und Long Lunge | [0309334f](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/0309334fd6854a7279c262a9876c2145dd790c40) |
| Wahrnehmung und Hinterhalt | [827b88d4](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/827b88d43f67f19b39836d558660c9a9f2dadb55) |
| Ausrüstung, Grundfigur und Produktstand der ZIP | [9e570721](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/9e570721aabceacf93bc7629e9032a10c7e60193) |
| ST-Prüfung | [57f4d772](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/57f4d772755ed82e5ee6223e65f67b0707f87cb0) |
| Prüfstand und acht Ausrüstungsproben | [7a24f58e](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/7a24f58e4094564a3a9a2c63a9ce7419708bcee8) |
| Validiertes Klassenprofil der ST-Probe | [52a197ec](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/52a197ec1e58612e0ff33ba2f5db356296ed1939) |

Die letzten drei Commits ändern ausschließlich Prüfwerkzeuge. [ENT-477](../../ideenregister/REGISTER.md#ent-477) hält die Auswahl fest. Feinarbeit an Cleave und Frisuren bleibt für die normale Pflege offen. Arcane Eruption bleibt eine Namensidee. Als nächster größerer Schwerpunkt sind [Quests, Weltkarte und Spielinhalte](../DISKUSSION_USER_GPT_WELTERWEITERUNG_QUESTS_WELTKARTE_20261215.md) vorgesehen.
