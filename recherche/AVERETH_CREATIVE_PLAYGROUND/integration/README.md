# Avereth · Nachtfalter auf A0 als .308

**18.12.2026 · [Build 4.3.0-c.6.6.308 · `0d9f8acf7`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/0d9f8acf704e925ebb512d81a40371b5e28e6461)** · [Installation](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0d9f8acf704e925ebb512d81a40371b5e28e6461/avereth-engine/docs/BUILD_308_NACHTFALTER.md) · [ENT-515](../../../ideenregister/REGISTER.md#ent-515)

Der Nutzer bestätigte die positive abschließende GPT-Gegenreview und die eigene Sichtung und gab [`integration/nachtfalter` · `31e058153`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/31e058153c3a64cf6f8382886764a5951f990fe9/avereth-engine) zur Integration frei. A0 (`experiment/211-openrouter-helper-single-runner`) übernahm den Stand von [`.307` · `ddcf289b9`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/ddcf289b958dddd59578342a038788f296694846) per Fast-Forward. Der anschließende Buildcommit ändert nur die Versionsangaben und die Produktdokumentation. **Weitere spektakuläre Zauberanimationen werden im Zuge der Rangerweiterungen entwickelt.**

[**Interaktive Sichtung**](Sichtung.html) · [Änderungen seit der persönlichen Sichtung](https://github.com/Mango1331/Claude-AI-RPG-Game/compare/f92ec335e225caa978577cef79b099e57a99e2d7...31e058153c3a64cf6f8382886764a5951f990fe9) · [Kandidat gegenüber .307](https://github.com/Mango1331/Claude-AI-RPG-Game/compare/ddcf289b958dddd59578342a038788f296694846...31e058153c3a64cf6f8382886764a5951f990fe9) · [Prüfwerkzeuge](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/31e058153c3a64cf6f8382886764a5951f990fe9/avereth-engine/tools/nachtfalter) · [Erste Sichtung mit Narrator-Experiment](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/416a3223edca66260b00aaa523a1ad493101a79a/recherche/AVERETH_CREATIVE_PLAYGROUND/integration)

## Direkt ausprobieren

[Sichtung.html](Sichtung.html) auf GitHub über **Download raw file** vollständig speichern und lokal im Desktop-Browser öffnen. Die Datei enthält Karten, Figuren, Schriften, Bühnenmodule und die für die Beispiele erforderlichen Belege. Sie braucht weder Spielstand noch Server. Die Phasentasten, die Zeitlupe und die Schleife gehören zur Sichtung.

1. Unter **Magie** dieselbe Phase für Basic Attack, Arcane Bolt, Flame Lance und Arcane Wave wählen. **Nachhall** hält jede Szene an einem passenden Zeitpunkt an. **Weiter** setzt die Wiedergabe fort. Der Regler erlaubt auch Rücksprünge.
2. **Arcane Ward**, **Focused Ward** und **Blink** in Zeitlupe vergleichen. Danach **Absorption** und **Heiltrank** wählen. Vor und nach der Wirkung die HP prüfen.
3. Unter **Gespräche** dieselbe Aktion mehrfach anklicken. Jede der acht Buchungen zeigt drei englische Varianten. Mit **×** lässt sich die Bestätigung sofort schließen.
4. Über [Atlas IV](atlas.jpg) die Schmiede, das Schauglas, ein Nachbarviertel und die Weltkarte aufrufen. Unter **Weg nach Matwick** die Strecke ansehen, dann in [Reise](halt.jpg) den bestätigten Halt zeigen.

## Was nach der Sichtung gilt

**NPCs · ENT-513 ersetzt ENT-511.** Die animierten Porträts bleiben. Ein bestätigter Spielerzug kann eine kurze englische Aussage auslösen. Sie wird weder in den Chat noch ins Modellgedächtnis geschrieben. Der Narrator bleibt im Chat. Die frühere Auswertung direkter Rede, die Seitenfolge und die nur dafür eingeführten Stream-Aufrufe sind entfernt. `index.js` ist wieder bytegleich mit A0 .307. Das Experiment bleibt über [`f92ec335e`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/f92ec335e225caa978577cef79b099e57a99e2d7/avereth-engine/src/ui/stage) zugänglich.

| Buchung | Voraussetzung für die Darstellung |
|---|---|
| Gildeneintritt und Aufstieg | Registrierung oder Beförderung und passender Rangwechsel. Ein eindeutiger öffentlich sichtbarer Gildenschreiber darf als Porträt erscheinen. Sonst bleibt es beim Gildenzeichen. |
| Brett, Annahme und Abgabe | Bestätigtes Brettlesen bzw. passender Vertragswechsel am Ort. Eine Teilabrechnung hat eigene Aussagen. |
| Kauf und Verkauf | Eindeutiger Vorgang mit sichtbarer Gegenpartei, passender Ware und Geldbewegung bei positivem Preis. Eine Gildengebühr ist kein Warenkauf. |
| Dienstleistung | Zur Transaktion passender Leistungsbeleg. Eigene Varianten für Unterkunft, Unterricht, Mahlzeit und Behandlung. Die Bestätigung verspricht weder eine abgeschlossene Rast noch einen Heilwert oder einen bestimmten Patienten. |

Die Sichtung verwendet lokale Szenariobelege. Für den Verkauf bucht `bookSale` die erworbene Ration in einer Kopie zurück. Für den Gildenaufstieg wird das registrierte Ereignis aus `s07_kampf` nach dem dort dokumentierten Ortswechsel am Schalter abgespielt. Im Spiel werden keine Dialoge aus Chatverläufen nachträglich rekonstruiert.

| [Kauf in der Bühnenprobe](stage-rede.jpg) · Porträt in der Sichtung | Questannahme in der Bühnenprobe |
|---|---|
| ![Englische Kaufbestätigung mit Porträt in der Sichtung](rede.jpg) | ![Gildenangestellte bestätigt den Vertrag auf Englisch](stage-contract.jpg) |

**Magie · ENT-514.** Verbindlich sind der Grundangriff und der aktive Pool aus `campaign_start.json` für Regelwerk 2. Die frühere Angabe von acht aktiven Magierfähigkeiten war falsch. Die Klassendatei enthält zusätzlich Arcane Burst aus dem alten Pool. Aktuell belegt Arcane Wave diesen Platz. Beim Bau der Sichtung wird die Auswahl mit dem aktiven Angebot verglichen. Alle sieben Aktionen haben Rang F.

| Aktion | Vom Aufbau zum Abklingen |
|---|---|
| [Basic Attack](funke.jpg) | Ein Lichtpunkt am Stab, ein schmaler Schuss und wenige kurze Funken neben der Schadenszahl. |
| [Arcane Bolt](knoten.jpg) | Der violette Knoten geht in ein geflochtenes Geschoss über. Am Ziel lösen sich drei Fäden aus der ursprünglichen Form. |
| [Flame Lance](lanze.jpg) | Die Spitze setzt sich beim Kontakt in Flugrichtung fort. [Glut und Funken](feuer.jpg) steigen aus der Einschlagstelle auf. |
| [Arcane Wave](welle.jpg) | Am Boden zeichnet sich die Breite der Gruppe ab. Erst beim Kontakt bricht die Welle auf. Unter den Zielen mit HP-Verlust schließt sich eine gemeinsame Lichtnaht. |
| [Arcane Ward](schild.jpg) | Licht läuft über die gewölbte blaue Schale und verliert sich an ihrem Rand. |
| [Focused Ward](linse.jpg) | Ein goldener Kompass verdichtet sich zu einer schmalen Linse. Für beide Schilde gilt weiterhin die bestehende Prüfung, ob ein Schutz im Endzustand fortbesteht. |
| [Blink](blink.jpg) | Schräge Lichtspuren schließen sich am Ausgangspunkt und lösen sich am gebuchten Ziel auf. Ohne bestätigten Positionswechsel erscheint kein Sprungeffekt. |

| Arcane Bolt | Blink |
|---|---|
| ![Violetter Knoten am Ziel](knoten.jpg) | ![Lichtspuren hinter Alaric](blink.jpg) |

Die Komponenten für Aufbau, Flug, Kontakt und Nachhall bleiben kombinierbar. Der vorige Rangakzent ersetzte bei der Flammenlanze die Glut durch Blüten und bei der Welle den Ausklang durch Prismen. Rang und Komplexität dürfen jetzt den Aufbau und passende Geschossformen verzieren. Blüten sind der Natur, Prismen der Erde zugeordnet. Eis behält seinen Reif. Trefferzeiten, Ziele, Kosten, Kampfpartitur und Aktionsdauer bleiben unverändert.

Drei zusätzliche Szenen zeigen die fachlichen Grenzen. Beim [abgefangenen Biss](absorption.jpg) bleiben 80 HP erhalten. Vollständige Absorption unterdrückt den individuellen Schadensnachhall, teilweise Absorption verkleinert und verkürzt ihn. Beim [Heiltrank](heilung.jpg) löst `itemAction` in einem separaten Testkampf den Anstieg von 66 auf 80 HP aus. Das Licht steigt nur bei einem positiven, zum Vorher- und Nachherwert passenden HP-Beleg am Anwender auf. Der Trank ist ein Gegenstand. [Frost Arc](eis.jpg) ist ein zusätzliches Testrezept. Beide erweitern das Magierangebot nicht.

**Unverändert · ENT-510 und ENT-512.** Atlas IV behält seine vier Ebenen, Relief, Miniaturen und ortsbezogenen Übergänge. Das Schauglas illustriert eine bekannte Adresse und kann die vorhandene freigegebene Aktion auslösen. Die Kronstraße hat drei Abschnitte mit 60, 55 und 60 Minuten. Der bestätigte PULSE-Halt liegt bei 87 von 175 Minuten im zweiten Abschnitt. Der Reiseablauf pausiert unter einem geöffneten Buch. Details und frühere Messgrenzen stehen im [ersten Bericht](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/416a3223edca66260b00aaa523a1ad493101a79a/recherche/AVERETH_CREATIVE_PLAYGROUND/integration). Gegenstandsdrehung und Explosionsansichten bleiben für eine spätere Ausrüstungs- und Handwerksarbeit im [Playground](../README.md) vorgemerkt.

## Frühere Kandidatenprüfungen und Grenzen

Die Dateifilter wurden mit `node tools/test_profile.mjs quick --list -- …` vorab geprüft. Alle drei Läufe der Testarchitektur 2.0 endeten mit Exitcode 0, ohne Fehler, Abbruch, Skip oder TODO.

| Stand und Umfang | Ergebnis |
|---|---|
| Dialogänderungen, im Commit `1fd2568cd` gesichert · `stage_interlude.test` | 6/6 in 1,1 s |
| Magieänderungen, im Commit `5906ce9a9` gesichert · sieben Dateien einschließlich `stage_iv_parts.test` | 33/33 in 2,3 s |
| Nach Sichtkorrektur von Blink, Funken, Glut und Dialogen · `31e058153` · nur die drei betroffenen Dateien | 17/17 in 2,4 s |

Insgesamt 39 unterschiedliche Fälle aus acht Dateien. Die 17 Nachprüfungen sind darin enthalten. Die ersten beiden Läufe prüften jeweils den lokalen Stand unmittelbar vor dem zugehörigen Commit.

**Chromium 156.0.8078.79 · Linux · 1280 × 800.** Die lokale Bühnenprobe prüfte Handel, Beitritt, Annahme, Schließen, inaktivierte Zeile, erneute Übergabe, fehlende Narrator-Sprechblase und die verdeckte Reise. Die HTML-Probe prüfte vier Kartenebenen, Nachbar, Adresse, drei Wegabschnitte, Halt, zehn Kampfszenen mit vier Phasen, sichtbaren Nachhall, Rücksprung, HP-Werte und acht Buchungen mit jeweils drei englischen Varianten. Keine gemeldeten Browserfehler und keine HTTP-Anfragen der Sichtung. Playwright lud den vollständigen HTML-Inhalt über `setContent` in ein leeres Dokument. Das direkte Öffnen per Dateimanager und eine reale SillyTavern-Sitzung sind damit nicht geprüft.

Bei der Kandidatenprüfung gab es keine neue Leistungsmessung, Release-Suite, ST-Kampagne oder Modellanfrage. [Frühere Messwerte](vergleich.json) und [ungefiltertes Quick-Protokoll](test-quick.txt) gehören zur ersten Kandidatenrunde. Sie belegen keine Leistung oder Gesamtabnahme von `31e058153`.

<details>
<summary>Reproduktion im Ordner <code>avereth-engine</code></summary>

Für den HTML-Bau wird extern bereitgestelltes esbuild 0.25.12 über `ESBUILD_MODULE` oder die lokale Modulauflösung verwendet. Die Browserprobe nutzt das vorhandene Playwright und Chromium.

```sh
npm run test:quick -- stage_interlude.test
npm run test:quick -- stage_iv_parts.test stage_fx.test stage_iv_magic.test stage_recipes.test stage_combat_motion.test stage_final_takes.test stage_iv_aegis.test
# Gezielter Nachlauf nach der Sichtkorrektur
npm run test:quick -- stage_fx.test stage_iv_magic.test stage_interlude.test
node tools/nachtfalter/build.mjs /tmp/Sichtung.html
node tools/nachtfalter/check.mjs /tmp/Sichtung.html
```

SHA-256 der veröffentlichten HTML-Datei

`9e6e2b9380b330797161f32e8e39e1d7b39e81b595a6b5e442ca2ec345dcfdda`

</details>

## Release-Abnahme .308

Einmaliger ungefilterter Lauf von `npm run --silent test:release -- --json` gemäß Testarchitektur 2.0 am sauberen A0-Commit `0d9f8acf7` mit Node 24.22.1 und Chromium 156.0.8078.79. **Bestanden** mit Exitcode 0 in 183,085 Sekunden. Alle 156 Dateien wurden erfasst. Von 1.043 Fällen bestanden 1.041. Keine neuen Fehler, Abbrüche, übersprungenen Tests oder TODOs.

| Registrierter Altfall | Unveränderte Fehlersignatur |
|---|---|
| `tests/v4/living_world.test.js:178` · Scarp Hold | Am ersten Begegnungsplatz waren 0 Gegner im Spiel, erwartet wurden 3. |
| `tests/v4/quest_families.test.js:513` · Gildenweg | Der Fußweg dauerte 5 Minuten, erwartet wurden 15. |

## Integration und Installation

Der [ursprüngliche Prüfauftrag](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/ef889f11f3bb9cb8efba7e9e2a530f260c2bc939/recherche/AVERETH_CREATIVE_PLAYGROUND/integration/README.md#auftrag-zur-abschließenden-gpt-gegenreview) bleibt in der Historie erhalten. [Claudes separater Korrekturbranch `ac125e47a`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/ac125e47ab64a3929dffb48defb01134b83f6107) und der laufende OpenRouter-Naturtest blieben unberührt. Es gab keine weiteren Forschungs-, Optimierungs- oder Testläufe für die Integration.

Die persönliche Installation blieb unverändert. Für den Umstieg von .307 SillyTavern schließen, die bisherige Erweiterung separat sichern und den gesamten Ordner `SillyTavern/data/<Benutzer>/extensions/avereth-engine/` durch [`avereth-engine/` aus .308](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/0d9f8acf704e925ebb512d81a40371b5e28e6461/avereth-engine) ersetzen. SillyTavern starten, mit Strg+F5 neu laden und die Version prüfen. Erzählerkarte, Preset, Lorebook und Verbindungseinstellungen bleiben erhalten. Die Protokollgrenze bleibt .305.
