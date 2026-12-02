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

## 6. Unabhängiger Gegenreview der Restkorrektur am 02.12.2026

**Prüfstand `b88e9476..30186455`, Produktabschluss `e2f1db16`, Dokumentationsbasis main `999356353c6d4b842d6598a0f077bdda63efa36f`. Engine .283, Narratorrevision .282.** Die ursprünglichen konkreten R1–R5-Fälle sind korrigiert und die kosmetische Gasthauserkennung K3 funktioniert. Die neuen Gegenproben zeigen eine neue Bedienregression R6 und eine vorbestehende zusätzliche Statuslücke R7. Architektur-GO bleibt bestehen. Vor der manuellen Bedienabnahme A8 empfehle ich eine gezielte Korrektur von R6. R7 ist als kleine Installerbeobachtung dokumentiert. Die endgültige Spielfreigabe bleibt beim Nutzer.

### 6.1 Selbst geprüft und ausgeführt

Statisch gelesen wurden die vollständigen vier geänderten Produktmodule `audio_engine.js`, `install_media.mjs`, `atmosphere.js`, `media_catalog.js`, ihre Diffs, Claudes Korrekturbericht §12, die neuen Korrekturtests, die gemeinsame Audio-Attrappe und der PowerShell-Einstieg. Die Hostverdrahtung über `atmosphere.update` wurde nachgelesen. Im Restpatch bleiben die mechanischen Module, Inhalte, Modellverträge und `index.js` unverändert.

| Eigene Prüfung | Ergebnis |
|---|---|
| `node --test tests/ui/e11_atmosphere*.test.js tests/ui/e5_background.test.js tests/ui/projection.test.js` auf dem vollständigen exportierten Engineordner von `30186455` | 82 Tests bestanden, 0 Fehler, 0 übersprungen, ca. 6,8 s |
| Neue Korrekturtests auf altem Produktcode | 22 Tests, davon 10 rot und 12 grün. Dazu aktuelle Tests/Fixtures mit den vier Produktmodulen von `b88e9476` kombiniert, ausschließlich in einer getrennten lokalen Vergleichskopie. Das ist eine Rotprobe mit neuen Tests am alten Code. |
| Eigene Gegenprobe automatisches Titelende → unveränderte Lage auffrischen → laufenden Titel sperren | Auf `b88e9476` korrekt, auf `30186455` falsche Anzeige und Sperre. R6 unten. |
| Eigene Installergegenprobe fehlende Quelle und nachweislich verändertes eigenes Ziel gleicher Größe | Vorschau/Installation jeweils 0, `--check-only` 1. Auf beiden Ständen gleich. R7 unten. |
| R4/T11 reale Dateisystemtests und ffmpeg-Konvertierung | Im oben genannten 82er-Lauf ausgeführt und bestanden. Linux, Node v24.22.3, ffmpeg vorhanden. |

Die Rotprobe bestätigt R1, die zwei R2-Fälle, die zwei R3-Fälle, den fremden Tempdatei-Fall, Benutzer `.`, R5 und den K3-Positivfall. Auch der neue OGG-Konvertierungs-/Konkurrenzschutztest wird rot. Dort ist ein Teil der Abweichung die bewusst geänderte Tempdateibenennung, wie Claude bereits dokumentiert. Die Testzahl ist keine Zahl unabhängiger Produktfehler.

[Reproduzierbare Gegenproben](abnahme_283/gpt_restpatch/probes.mjs) und Ergebnisse [aktueller Stand](abnahme_283/gpt_restpatch/probes_current.json), [Ausgangsstand](abnahme_283/gpt_restpatch/probes_baseline.json). Aufruf aus einem Checkout dieser Dokumentation mit `node recherche/abnahme_283/gpt_restpatch/probes.mjs /pfad/zum/avereth-engine` des gepinnten Produktstands. Das Werkzeug schreibt isolierte temporäre Testdateien, entfernt diese anschließend und gibt Beobachtungen als JSON aus. `pass: false` kennzeichnet die erwartete Abweichung. Der Prozess-Exitcode ist kein Abnahmestatus.

**Prüfgrenze** Der isolierte Medien-Smoke 50/50 ist Claudes archivierter Nachweis und wurde hier nicht wiederholt. Echte Medienwiedergabe, Windows, PowerShell-Ausführung, echte Browser-Autoplay-Sperre und A1–A12 bleiben offen. Die Audiogegenproben verwenden originale Produktfunktionen mit der vorhandenen FakeAudio-/Timer-Attrappe. Die 82 grünen vorhandenen Tests ersetzen die zwei negativen eigenen Gegenproben nicht.

### 6.2 Abgleich R1–R5 und K3

| Befund | Unabhängige Bewertung |
|---|---|
| R1 Stumm → nächster Titel → Entstummen | Ursprünglicher Fall behoben. Handwahl geht durch `sync`, der geschlossene Kanal fordert keine Datei an, Entstummen startet die gewählte Datei genau einmal. Auch ein beim Stummschalten noch laufender Start hinterlässt keinen blockierten Kanal. |
| R2 Ereignisse nach Wiederaufnahme | Ursprüngliche Fälle behoben. Ende/Fehler gehören zum Medienbeleg des Elements. Kurzer Titel nach Entstummen und nach Dynamic Audio setzt fort, Fehler führt zur nächsten Datei bzw. zum nächsten Titel. |
| R3 Chatwechsel bei pausiertem Kanal | Behoben. Stumme und durch Dynamic Audio pausierte alte Elemente werden entwertet. Entstummen startet im neuen Chat bei 0. Explizite Sperre und Lautstärke bleiben erhalten. Verspätete alte `play()`-Ergebnisse bestanden die Schutztests. |
| R4 fremde Arbeitsdateien und Benutzerpfad | Behoben für die Originalfälle. Exklusive eigene Tempdateien, konfliktfestes Ablegen der OGG und Verweigerung von `.`, `..` und verknüpften Benutzerordnern sind am Code und in realen Tempverzeichnissen belegt. Fremde vorbestehende Dateien und die Quelle bleiben erhalten. |
| R5 unvollständiges Pflichtpaket meldet Erfolg | Ursprüngliche Fälle behoben. Fehlende Pflichtdatei und Ziel mit falscher Größe liefern 1. Unverändertes vollständiges Ziel bleibt auch ohne Quelle zulässig. Optionale OGG-Fehler sind separat berichtet. Die zusätzliche Hash-/Statuslücke R7 bleibt. |
| K3 Gasthaus über belegten Wirt | Positivfall Copper Kettle, spätere Rückkehr und Gästezimmer mit Tavernenmusik bestanden. Anderer Ort, toter Wirt, ähnliche Wörter sowie Vorrang von Schmiede, Tempel, Hütte und Straße bestanden. Der Mechanikleser `placeTrade` ist unverändert. |

K3 hat die bereits von Claude dokumentierte kosmetische Grenze, dass ein mitreisender Wirt einen sonst unmarkierten fremden Innenraum zur Taverne machen kann. Das bleibt eine Beobachtung. Die E5-Handwahl während einer Bildladeanfrage aus §4 bleibt ebenfalls zurückgestellt. Die Prüfung begründet keinen allgemeinen E5-Umbau.

### 6.3 GPT-283-R6 – Nach automatischem Titelwechsel springt Anzeige und Sperrwahl zurück (P2)

**Neue Regression im Restpatch.** [Auswahl und unveränderte Kategorie](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/301864557f340e6f9664e99751de261c7650ebda/avereth-engine/src/ui/view/audio_engine.js#L326), [Sperre/Weiterwahl](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/301864557f340e6f9664e99751de261c7650ebda/avereth-engine/src/ui/view/audio_engine.js#L432), [Anzeige](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/301864557f340e6f9664e99751de261c7650ebda/avereth-engine/src/ui/view/audio_engine.js#L458).

**Eigener Ablauf** Stadtmusik startet mit Bard's Tale. Das Titelende schaltet automatisch zu Town Theme RPG. Eine gewöhnliche erneute Auffrischung derselben Lage lässt die tatsächliche Datei weiterlaufen. Die Diagnose und damit die Leiste nennen danach wieder Bard's Tale. Ein Klick auf „Sperren“ sperrt Bard's Tale und wechselt die Wiedergabe dorthin. Auf dem Ausgangsstand nennen Anzeige und Sperre korrekt Town Theme RPG.

**Ursache** `syncChannel` überschreibt `c.want` bei jeder Auffrischung mit der deterministischen Startauswahl `choice.track`, bevor der unveränderte laufende Kanal früh zurückkehrt. Das tatsächliche `c.track` und `c.file` behalten den fortgeschalteten Titel. Die neue Anzeige sowie Sperr- und Weiterwahl bevorzugen `want`. Der für stumme Kanäle eingeführte Auswahlspeicher verdrängt dadurch die laufende Auswahl nach automatischem Fortschalten.

**Spielwirkung** Wiedergabe und Anzeige widersprechen sich. Die Sperre fixiert einen anderen Titel, und die Weiterwahl kann am bereits spielenden Titel landen. Der normale automatische Titelwechsel mit anschließender Hostauffrischung genügt als Auslöser. Die Reproduktion verwendet einen kurzen Titel, um das Ende gezielt auszulösen. Der fehlerhafte Pfad liegt im anschließenden `sync` und hängt nicht von der realen Titellänge ab.

**Empfohlene Korrektur** Die Auswahl eines unverändert weiterlaufenden Kanals aus dem tatsächlichen aktiven bzw. bereits gewählten Titel erhalten. Eine während Stumm/Dynamic Audio geänderte Auswahl muss weiterhin wartend angezeigt und nach Freigabe gespielt werden. Anzeige, Sperre und Weiterwahl sollen dieselbe zutreffende Auswahl lesen. Kein neuer Audiokern erforderlich.

**Gezielte Abnahme** Automatisches Titelende und vorgezogenes Überblenden am Ende jeweils mit identischem `update`, danach Anzeige/Datei/Sperre abgleichen. `next` muss von diesem Titel weitergehen. Dazu R1 Stumm-Handwahl und R2/R3 als vorhandene Schutzfälle erhalten. Fachbezug UI-19/UI-I7 und ENT-391, zusätzliche Reviewerempfehlung.

### 6.4 GPT-283-R7 – Veränderte eigene Pflichtdatei ohne Quelle kann bei Installation Erfolg melden (P3, Statusbeobachtung)

**Vorbestehend auf `b88e9476` und `30186455`.** [Zielprüfung ohne Quelle](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/301864557f340e6f9664e99751de261c7650ebda/avereth-engine/tools/media/install_media.mjs#L177), [Pflichtprobleme nach Installation](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/301864557f340e6f9664e99751de261c7650ebda/avereth-engine/tools/media/install_media.mjs#L318), [separate Hashprüfung](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/301864557f340e6f9664e99751de261c7650ebda/avereth-engine/tools/media/install_media.mjs#L344).

**Eigene Dateisystemprobe** Ein synthetisches Bild mit vier Bytes wird installiert und sein Hash im Nachweis gespeichert. Danach fehlt die Quelldatei. Das unveränderte Ziel liefert richtig Erfolg. Wird das eigene Ziel anschließend mit vier anderen Bytes verändert, melden Vorschau und Installation weiterhin 0. `--check-only` liefert korrekt 1. Die veränderte Datei bleibt erhalten.

**Ursache** Ohne Quelle bewertet `checkTarget` eine gewöhnliche Datei anhand ihrer Größe als `present`. `requiredProblems` übernimmt diesen Status. `check()` erkennt die Hashabweichung als `changedRequired`. `main` verwendet diese Information für die Installation nicht zur Exitcodebildung, obwohl es die Nachprüfung bereits ausführt. Eine gleich große unregistrierte Datei kann ohne Quelle nicht weiter verifiziert werden. Hier liegt jedoch ein eigener gespeicherter Hash als Beleg vor.

**Einordnung** Die ursprünglichen R5-Fälle sind behoben. Dieser Zusatzfall betrifft die Vollständigkeitsmeldung nach einer früheren Installation mit späterer Änderung und fehlender Quelle. Es ist kein Verlust oder Überschreiben der Datei belegt. Die ausdrückliche Zielprüfung erkennt den Fall schon jetzt. Eine eigene weitere Patchrunde allein hierfür empfehle ich nicht. Bei einer ohnehin beauftragten Installerkorrektur die bereits vorhandenen Nachweis-/Prüfergebnisse auch für Vorschau und Installation berücksichtigen. Unveränderte Ziele ohne Quelle und optionale OGG bleiben zulässig. Fachbezug ENT-393/UI-19.

### 6.5 Abschluss und verbleibende Schritte

Die Restkorrektur behebt die ursprünglichen R1–R5-Fälle und K3. Ein neuer P2 R6 betrifft den normalen Bedienweg und sollte vor der manuellen A8-Abnahme gezielt korrigiert werden. Die P3-Statusbeobachtung R7 ist erhalten und kann bei einer ohnehin anstehenden Installerkorrektur mitbehandelt werden. Ein größerer Umbau und eine erneute vollständige Release-/Replayabnahme ergeben sich aus diesen Befunden nicht. Nach einer Korrektur genügen die gezielte Titel-/Bediengegenprobe und unmittelbar betroffene Schutztests gemäß 01. Die manuelle Medienprüfung und die endgültige persönliche Freigabe folgen gesondert.

## 7. Abschlussreview R6/R7 am 02.12.2026

**Technisches GO für den begrenzten Korrekturabschluss.** Geprüft wurde `30186455..6699fb75`, Produktcommit `9c25d4ea267d18c3cf9b6cb9af86f95bc3bda514`, Installationsreferenz `6699fb756f4ba2a88cd7fd55f60c01a02a7bdeaf`. Dokumentationsbasis main `8af927aa3601cf88444f1a7b850edf907f65d61d`. Die offenen R6/R7-Einträge aus §6 sind damit technisch geschlossen. Kein weiterer Pflichtkorrekturbefund in diesem Diff. Persönliche Spielfreigabe und manuelle Medienprüfung bleiben gesondert.

### 7.1 Eigene Prüfung

Den vollständigen Produktdiff der beiden Module, die neuen Tests, Claudes Abnahme §13 und das Paketprotokoll gelesen. Die neue `startOf`-Berechnung und die Weiterlauf-/Wiederaufnahmeentscheidung im Audiokern statisch geprüft. Beim Installer Statusbildung, Hashwiederverwendung, Problemliste und Rückgabewert nachgelesen. Im Produkt ändern sich nur `src/ui/view/audio_engine.js` und `tools/media/install_media.mjs`. Mechanikmodule, `index.js`, Inhalte und Verträge sind im Korrekturdiff unverändert. Engine .283, Narratorrevision .282 bestätigt.

| Selbst ausgeführte Prüfung | Ergebnis |
|---|---|
| `npm run test:quick -- e11_atmosphere_audio_engine e11_atmosphere_r283 e11_atmosphere_install` im vollständig exportierten Engineordner von `6699fb75` | **37/37**, 0 Fehler, 0 übersprungen, ca. 2,6 s. [Eigene Ausgabe](abnahme_283/r6r7_gpt_tests_6699fb75.txt). |
| Neue R6/R7-Tests gegen die beiden alten Produktmodule aus `30186455` in isolierter Vergleichskopie | **4/4 rot**, drei R6-Fälle und ein R7-Fall. Auswahl per `node --test --test-name-pattern='R6 |R7 ' tests/ui/e11_atmosphere_r283.test.js tests/ui/e11_atmosphere_install.test.js`. Aktuelle Tests/Fixtures, alte zwei Produktmodule. |
| Unveränderte eigene Gegenproben aus §6 am neuen Stand | **Beide `pass: true`**. Titelanzeige, Datei und Sperre Town Theme RPG stimmen überein. Unverändertes Ziel ohne Quelle liefert 0. Gleich groß verändertes eigenes Ziel liefert Vorschau/Installation/Prüfung jeweils 1 und bleibt erhalten. [Eigener Ergebnisbeleg](abnahme_283/r6r7_gpt_unabhaengig_6699fb75.json). |

Die Tests enthalten die vorhandenen R1–R5-/K3-Schutzfälle sowie Titelende, frühe Überblendung, Kampfrückkehr, Stumm-Handwahl und Dynamic Audio. Die Installerfälle laufen auf einem echten Linux-Dateisystem in isolierten Tempverzeichnissen, einschließlich ffmpeg-Konvertierung. Die Audioprüfungen benutzen die vorhandene Audio-/Timer-Attrappe mit originalem Produktcode. Die grünen Ergebnisse sind selbst ausgeführte gezielte Prüfungen.

### 7.2 Bewertung der Korrekturen

**R6 behoben.** Der fortlaufende oder pausierte Titel bleibt die ausgewiesene Auswahl. Eine tatsächlich neu wartende Auswahl kommt aus derselben `startOf`-Berechnung, die anschließend den Start bestimmt. Dadurch verwenden Anzeige, Sperre und Weiterwahl die zutreffende Auswahl. Die Reproduktion des alten Fehlers wechselt jetzt bei einem Klick auf „Sperren“ nicht mehr zum Starttitel zurück. Die neuen Tests belegen auch den unveränderten Titel nach Überblendung und Kampfrückkehr sowie eine wartende Handwahl bei Stumm und Dynamic Audio.

**R7 behoben.** Eine eigene Pflichtdatei ohne Quelle wird anhand ihres vorhandenen Nachweishashes geprüft. Der gemeinsame Status `changed` geht in die Pflichtprobleme ein. Die schon vorhandene zusätzliche Prüfung verwendet den gelesenen Hash wieder. Die Dateischutzregeln bleiben wirksam. Die geprüften Gegenfälle erhalten unveränderte vollständige Ziele ohne Quelle, fremde nicht verbuchte Dateien und die optionale Behandlung von OGG-Kopien.

Beide Änderungen beheben ihre gemeinsame technische Ursache innerhalb der vorhandenen Zuständigkeit. Der begrenzte Abnahmeumfang ist angemessen. Eine weitere Korrekturrunde oder ein breiter Wiederholungslauf ergibt sich aus diesem Review nicht.

### 7.3 Verbleibende praktische Abnahme

A1–A12 mit echten Medien, Windows/PowerShell-Ausführung, tatsächliche Browser-Autoplay-Sperre und Bild-/Klangeindruck bleiben offen. Der Medien-Smoke 50/50 am älteren IMM-Produktstand `e2f1db16` ist weiterhin Claudes berichteter Nachweis und wurde hier nicht wiederholt. Ebenso wurden keine vollständigen Release-/Replayprofile und keine Providerrequests ausgeführt. Die dokumentierten kosmetischen Beobachtungen aus §4/§6.2 bleiben erhalten. Nach ausdrücklicher Nutzerfreigabe kann die manuelle Medienprüfung auf der Installationsreferenz `6699fb75` erfolgen.
