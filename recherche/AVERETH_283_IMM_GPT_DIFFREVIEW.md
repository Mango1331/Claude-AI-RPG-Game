# Avereth .283 – unabhängiger GPT-Code-/Diffreview IMM

**02.12.2026 · statische Codeprüfung und gezielte eigene Gegenproben. Architektur-GO, noch kein GO zur persönlichen Nutzung/Installation; ein kleiner Restpatch empfohlen. Keine Produktänderung, kein Providerrequest, keine neue Fachentscheidung.**

## 1. Referenzen und Prüfgrenze

- Ausgang: `375a9c03530f62fe013950ba4bcfdc968c41169d` (.282 plus Repository-Konsolidierung), Produktabschluss `9fce942990b09747224dad56b35086e321700da8`, geprüfter Entwicklungs-HEAD `b88e947680436554502e0b95365354b4419ff2b2`.
- Dokumentation: main `99d9e8933f1640b0cc4dc8fb1542186a201bc010`; [bestätigter IMM-Fachplan](AVERETH_FACHPLAN_IMM_AUDIOVISUELLE_ATMOSPHAERE.md) einschließlich §11.0 (680d7d45), [Claude-Abnahme](AVERETH_283_IMM_ABNAHME_UND_INSTALLATION.md), [Abnahmebelege](abnahme_283/README.md).
- [Vollständiger Commitvergleich](https://github.com/Mango1331/Claude-AI-RPG-Game/compare/375a9c03530f62fe013950ba4bcfdc968c41169d...b88e947680436554502e0b95365354b4419ff2b2): 9 Commits, 36 geänderte/ergänzte Dateien. Statisch geprüft: Medienkatalog, Manifest, Situation/Rotation, Hintergründe, Audioauswahl/-wiedergabe, Leiste/CSS/Hub, Hostverdrahtung, Fold-/Record-Lesegrenze, Installer inklusive PowerShell-Einstieg, ausgewählte T7/T11-Tests und Host-Smoke-Pfade.
- Eigene Gegenproben: Audio-Module aus dem gepinnten Produktcode (Imports als Abhängigkeiten übergeben, unveränderte Funktionskörper), Claudes vorhandene Clock/FakeAudio-Rig und echter Katalog/Manifest; vier zusätzliche Abläufe ausgeführt. Installer-Code mit isolierter In-Memory-Dateisystemattrappe ausgeführt; zwei konkrete temporäre Dateikollisionszweige zusätzlich mit Node und echten temporären Dateien geprüft. Das ist keine neue vollständige Node-Suite, kein echter Browser-/Windows-/PowerShell-Lauf. Kein lokaler vollständiger Git-Checkout verfügbar (Netzwerkzugriff des lokalen Prüfcontainers nicht möglich).
- Claudes UI-/ST-/Replay-Abnahmen anhand der archivierten Auszüge und Smoke-Prüfliste nachvollzogen, **nicht erneut ausgeführt**. Medieninhalte, Browser-Autoplay mit echtem Benutzerprofil, tatsächliche Audioformate/Wiedergabe, lokale Installation und A1–A12 offen.

## 2. Positive Prüfung und Fachplanabgleich

| Etappe | GPT-Bewertung |
|---|---|
| M0 | Der Produktdiff hält die Architekturgrenze ein. Außer UI nur Versionskonstante in util.js sowie Hostverdrahtung/CSS/Manifest/package; Content, Mechanik, Verträge, Lorebook, Presets, Regex unverändert. ENGINE_VERSION .283, Narratorrevision .282. Keine neue Modellrolle, keine mechanischen Events. |
| M1 | Eigener Abgleich der 123 Manifestpfade und Bytezahlen mit dem IST-Original: 0 fehlende, 0 zusätzliche, 0 abweichende Einträge; 825.607.056 Byte; 97 Bilder, 15 Musik, 11 Umgebung; 6 optionale OGG-Kopien. Laufzeitkatalog 49 Familien, 23 Pools, 26 Titel. Quell-/Zielordner stimmen. Normales Kopieren und Überspringen vorhandener identischer Dateien sind sachgerecht; Sicherheits-/Statusreste R4/R5. |
| M2 | Bestätigte Zustände und gültige Nachrichten (messageEvents/Projektion/Fold) statt Prosa oder Zusatz-Events. Generische Rotation aus bestätigten Ankünften, feste Stadt-/Dungeonfamilien, manuelle Zuordnungen, Aliase und Motivschlüssel, Tagesvarianten. Letzter Aufenthalt je Nachricht ist zulässige Vereinfachung (§4.7). Keine neuen wesentlichen Rotationsbefunde beim statischen Review. |
| M3 | Getrennte Vorrangtabellen, Boss aus Typ/Teilnahme, Kampf ändert nur Musik, Raum-Stille, Wasser-/Lager-/Wetterbelege. Kein Modellaufruf. Gasthaus über innkeeper: Claude-Befund bestätigt, siehe §4. |
| M4 | Grundarchitektur zweier Kanäle, A/B-Wechsel, Generation/Elementbesitz, Fallbacks, lokale Präferenzen, Dynamic-Audio-Polling sinnvoll. Drei konkret reproduzierte Lebenszykluslücken R1–R3. |
| M5 | Leiste unter Statusbar, lokale Bedienung, schmale Containeransichten. Stumm + nächster Titel ist ein tatsächlich erreichbarer Bedienweg (R1), nicht bloß ein interner API-Aufruf. |
| M6 | Umfang gemäß gestrafftem Plan richtig. 262/262 UI, 50/50 isolierter Medien-Smoke, 2235 Batch-Fälle ohne Abweichung, 298 Modern-Fälle ohne offene oder neu abgenommene Abweichung. Belege gelesen; Modern weiterhin Beobachtungsreferenz, keine neue Vollabnahme erforderlich. |

T10: Claudes archivierte Messung bei 5041 Nachrichten/2480 Ankünften: unveränderter Kopf 0,075 ms (inkl. Projektionslesen 1,032 ms), Anhängen 4,33 ms plus 4,44 ms Projektionsfold, letzte Revision 5,12 ms, vollständiger Aufbau 2343,9 ms in 60 Zeitscheiben (max. 52,5 ms). Guter normaler Pfad; keine Behauptung, sämtliche Änderungen/reale Langzeitverläufe seien unter 5 ms. Kein Optimierungsauftrag daraus.

## 3. Neue GPT-Befunde

### GPT-283-R1 – Stumm + nächster Titel lässt Kanal stumm hängen (P1 für IMM-Bedienung)

[Audio-Kern L156–188, 274–285, 387–395](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/b88e947680436554502e0b95365354b4419ff2b2/avereth-engine/src/ui/view/audio_engine.js#L156) · [Leiste](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/b88e947680436554502e0b95365354b4419ff2b2/avereth-engine/src/ui/view/atmosphere_bar.js).

**Eigene Gegenprobe:** Mit vorhandener Rig Stadtmusik starten, 3000 ms, Musik stumm, 600 ms, next('music'), Promises abarbeiten, entstummen, 3000 ms. Der stumme Kanal fordert eine zusätzliche Datei an; Status wird loading, der verspätete Erfolg wegen muted verworfen und das neue Element entleert. Beim Entstummen bleibt Status loading/Level 0, **kein Musik-Element spielt**, bis eine andere Kategorie/geeignete Bedienaktion den Zustand wieder verlässt. Das passiert mit vollständigem Originalkatalog und normalen Bedienelementen. Erwartung §8.3: Stumm hält Wiedergabe an, Auswahl darf sich ändern; Entstummen spielt die aktuelle Auswahl. Kein zusätzlicher Medienstart, solange blockiert.

Ursache: next ruft play direkt auf, die Sperre wird erst nach play geprüft; syncChannel hält loading derselben Kategorie für einen gültigen laufenden Start. Korrektur: Handwahl über denselben Zustand-/Startpfad wie andere Auswahlen, vor Medienanforderung Stumm/Aus/Host/Dynamic-Audio prüfen; bei verworfenem Start keinen dauerhaften loading-Zustand hinterlassen. Schutz: laufender alter Titel, normale Auswahl, keine zusätzliche Anfrage bei Stumm/Aus; nach Entstummen gewünschter Titel genau einmal.

### GPT-283-R2 – Fortsetzen entwertet die eigenen End-/Fehler-Callbacks (P1/P2)

[Audio-Kern L174–181, 226–253, 317–323](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/b88e947680436554502e0b95365354b4419ff2b2/avereth-engine/src/ui/view/audio_engine.js#L174).

stop(keep=true) und resume erhöhen Generation/Elementbesitz, resume bindet onended/onerror/onloadedmetadata aber nicht für die neue Generation. Die ursprünglichen Closures ignorieren gültige Ereignisse. **Zwei eigene Gegenproben:** nach Stumm/Entstummen (a) künstlicher kurzer Titel (3 s) endet: kein Folgetitel, Status playing ohne spielendes Musik-Element; (b) onerror nach Resume: 0 neue Requests, failed bleibt leer, Status playing. Lange Titel können über onTick rechtzeitig fortgeschaltet werden; deshalb ist nicht jedes Titelende betroffen. Dieselbe resume-Funktion wird nach Dynamic Audio benutzt. Korrektur: bei Wiederaufnahme gültige Ereignis-Handler neu binden oder Lebensdauer der geladenen Datei sauber von Steuerungsgeneration trennen; Fehlerfolge und Ende auch nach Resume. Bestehende Schutzfälle gegen alte play-Promises erhalten.

### GPT-283-R3 – Chatwechsel bei pausiertem Kanal übernimmt alten Titel samt Zeit (P2)

[Audio-Kern L360–365, 282–287](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/b88e947680436554502e0b95365354b4419ff2b2/avereth-engine/src/ui/view/audio_engine.js#L360).

**Eigene Gegenprobe:** Stadtmusik auf 42 s, stumm, Chatwechsel mit neuem Seed aber Stadt-Kategorie, entstummen. 0 neue Requests, altes Element spielt ab 42 s weiter. Bei Chatwechsel leert der Kern nur playing/loading/waiting, nicht muted/dynamic. Widerspricht §6.8 (neue Lage; Rückkehrmerker/Handwahl verwerfen, Sperre behalten). Kein Spielzustandsfehler. Korrektur zusammen mit R1/R2: Chatwechsel entwertet auch pausierte/ausstehende Medieninstanz; persistente Sperre, Lautstärke und Stumm bleiben. Proben mit stumm/dynamic, gleicher Kategorie, neuem Seed, verzögertem Resume.

### GPT-283-R4 – Installer kann fremde temporäre Datei löschen/überschreiben (P1 vor Installerfreigabe)

[install_media.mjs L139–143, 254–268](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/b88e947680436554502e0b95365354b4419ff2b2/avereth-engine/tools/media/install_media.mjs#L139).

OGG-Pfad: existiert die temporäre Datei `<ziel>.ogg.avereth-part` bereits, wird korrekt ein Konflikt ausgelöst, der catch-Zweig löscht aber genau diese **vorbestehende** Datei, obwohl kein Konvertierer aufgerufen wurde. Voller Installer mit Dateisystemattrappe: Fremddatei vorab vorhanden, Fehler „inzwischen vorhanden“, Datei anschließend weg. Zusätzlich derselbe Kollisions-/catch-Zweig mit Node und echter Datei im temporären Testordner reproduziert. `writeRecord` schreibt ferner in festen Namen `avereth_media_install.json.tmp` ohne Exklusivitäts-/Linkprüfung; bei vorbestehender Datei geht ihr Inhalt verloren (separate isolierte Node-Probe). Das widerspricht ENT-393/GPT-IMM-05, nicht fremde Dateien zu vereinnahmen/entfernen. Es ist **kein Beleg**, dass normale Bilder/Originale bei Standardinstallation gelöscht werden. Optionaler OGG-Pfad und temporäre Dateien sind betroffen.

Korrektur: eindeutige eigene, exklusiv angelegte temporäre Datei(en) und nur eigene nachgewiesene Schreibreste aufräumen; vorhandene Datei/Link unberührt, Zielkonflikt sauber berichten, Nachweis atomar schreiben. Test: vorbestehende Tempdatei, fehlgeschlagene eigene Konvertierung, konkurrierende/abweichende Datei, normaler Erfolg, Quell- und Fremddateien unverändert. Kleiner zusätzlicher Pfadschutz im selben Modul: USER_RE akzeptiert '.'; targetOf('/st','.') akzeptiert /st/data selbst als Nutzerordner (eigene Modulprobe mit Dateisystemattrappe). '.' und '..' bzw. nicht strikt unterhalb data liegende Nutzerziele verweigern.

### GPT-283-R5 – Unvollständige Installation/Prüfung kann Exitcode 0 liefern (P2)

[install_media.mjs L412–432](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/b88e947680436554502e0b95365354b4419ff2b2/avereth-engine/tools/media/install_media.mjs#L412).

Zwei eigene Modulproben mit Dateisystemattrappe: erforderliche Quelldatei und Zieldatei fehlen, --execute meldet Exitcode 0; nicht vereinnahmte Zieldatei falscher Größe, --check-only meldet Exitcode 0 trotz size_differs. Der Textbericht enthält die Mängel, es ist also keine stille Buchung oder Datenvernichtung. Fehlerstatus soll erforderliche fehlende/falsche/foreign Zieldateien und nicht ausgeführte notwendige Kopien umfassen (vorhandene korrekte Ziele trotz fehlender Quelle differenziert bewerten). Dry Run bleibt lesend und darf seinen Plan ausgeben; keine unnötige Komplettsperre für andere korrekte Dateien. OGG bleibt optional.

## 4. Claude-Befund und bewusst zurückgestellte Punkte

- Zustimmung zum Gasthausbefund (§8.1 Claude): placeTrade verwendet die gemeinsamen Gewerbewörter mit Wortgrenzen; innkeeper fällt nicht unter inn. Spielerwirkung: neutrales Bild und Stadtmusik statt Tavernenatmosphäre. Empfehlung: kleiner rein kosmetischer Erkennungspfad aus belegtem Wirt-Beruf im vorhandenen UI-Leser (oder nach Beweis der ausschließlich kosmetischen Aufrufer in placeTrade), **nicht** das von Shop-Suche/Mechanik mitverwendete Content-Vokabular ändern. Nutzerentscheidung, kein Blocker; keine globale Wortliste.
- E5-Vorbestand: während einer laufenden Bildladeanfrage kann ST-Handwahl die Ebene zurücktreten lassen, ohne das Ticket zu erhöhen; Abschluss der alten Ladeanfrage kann die Ebene wieder anzeigen. Derselbe Pfad steht schon in .282. Nur Beobachtung für A6, keine zusätzliche generelle E5-Korrekturrunde ohne natürlichen Befund.
- Web Audio: Plan nennt linearRampToValueAtTime, Produkt setzt Gain in 50-ms-Schritten (auch bei Web Audio). Funktionale Überblendung ist belegt; hörbare Qualität erst manuell prüfen, kein Umbau allein wegen API-Wahl. Tatsächlicher Dateivorrat/Schleifenpunkte, Autoplay-Sperre, Dynamic Audio real, Windows-Installation offen.
- Beide Replay-Vergleiche bestätigen mechanische Unverändertheit innerhalb ihres Korpus; keine Aussage über natürliche .282-Befunde oder persönliche Spielfreigabe .283. Keine zusätzlichen OpenRouter-Runs für IMM.

## 5. Empfehlung

**Kein Architekturumbau, keine neue Fachplanung.** R1/R2/R3 als eine Audiokorrektur (ein gemeinsamer Lebenszyklus), R4/R5 als eine kleine Installatorkorrektur. Gasthaus nur auf Nutzerentscheidung, E5-Beobachtung und Klang-/Performancefeinschliff zunächst zurückstellen. Rot/Grün auf genau diesen Pfaden, betroffene Audio-/Installations-/Leistentests; bei Hostverdrahtung ein gezielter Medien-Smoke. Kein erneutes vollständiges Release/Node-/Replay-Paket allein für diese eng abgegrenzten Korrekturen; bei einer tatsächlichen Änderung der Host-/Mechanikgrenze gemäß 01 ergänzen. Keine Produktänderung durch GPT und keine automatische persönliche Freigabe. Danach A1–A12 mit echten Medien in neuer Kampagne nach ausdrücklicher Nutzerfreigabe.
