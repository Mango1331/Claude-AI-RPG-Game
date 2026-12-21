# GPT-Abschlussreview A0 .336 · U41

21.12.2026 · [U41-Originalreview](REVIEW.md) · [Codex-Gegenreview](CODEX_GEGENREVIEW_336.md) · [Umsetzung](KORREKTUR_336.md) · [Nachweise](nachweise-336/README.md)

**GO für die nächste persönliche Spielprobe. Kein weiterer Pflichtpatch vor dem Usertest.** Technische Empfehlung, keine eigenmächtige persönliche oder allgemeine Produktfreigabe. Referenz A0 `experiment/211-openrouter-helper-single-runner`, `4.3.0-c.6.6.336` [f5e9b49c](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/f5e9b49c9cafe0452dfb551ab50be90a640cc7e2), drei Commits direkt ab .335 `567ebaa7`, 23 geänderte Produktdateien. Dokumentationsbasis main `ebeed164`. Narrator-Vertrag exploration-D2 unverändert, Extractor extract-H.2. Manifest, package.json und ENGINE_VERSION stimmen überein.

## 1. Fehlerkorrekturen und Anschlussprüfung

| U41 | Gegenreview des tatsächlichen Codes und der Nachweise | Urteil |
|---|---|---|
| 01 · Provider-Sperre | `request_control.js`: persistierte Unknown-Lease bleibt erhalten, Freigabe an Provider, Chat, fehlgeschlagene Request-ID und Tab gebunden, Vergleich und Verbrauch unter derselben Transportsperre. Kein stilles Zurücksetzen beim Reload, kein automatisches Wiederholen nach 524, neuer Fehler erfordert neue ausdrückliche Bestätigung. Alte verspätete Transportabschlüsse können die fremde/neue Lease nicht entfernen. `index.js`, Status und Composer trennen Modellversand, lokale Auswahl und Speicherung; laufende/ausstehende Weltübernahme hat Vorrang. `runtime.js` setzt bei Unknown nur vorgefertigte unkommentierte mechanische Angriffe durch, und bucht keinen unvollständigen Nicht-Panel-Zug. Der bestehende Kampfhandler bleibt Autorität. | **P0 behoben**; verbleibende Providerunsicherheit sichtbar. |
| 02 · Torwache | `world.js`: Ausgangskontakte bleiben nach Standardankunft bzw. weiteren Reiseabschnitten am Ausgang, `here:true`, Position und Awareness allein transportieren nicht. Explizites gemeinsames Reisen und Treffen bleiben möglich; Übergabe vor Abreise bleibt erhalten. Kein Wächter-Spezialfall. Nachweis der korrigierten Kette Tor → Kampf → Sieg → Rückkehr mit derselben NPC-ID und nur pc als Kampfzeuge. | **Behoben.** |
| 03 · Inventar/Tote/Boss | M28 war schon mechanisch geschützt; Loot-Hinweis präzisiert. M61: Todeshinweis unmittelbar neben Zielabschnitt; neue Prüfung auch für passive Kreaturmeldungen anhand aktueller gemischter Roster, kein neuer angreifbarer toter Ooze. Fremde Gruppe nicht als Alias für einen einzelnen Boss übernehmen; einzelne legitime Fledermaus bleibt möglich. Bossbesetzung bei erster Begegnung ausdrücklich im Kontext. | Mechanische Schutzlücken gezielt geschlossen; Erzählqualität im Naturtest beobachten. |
| 04 · M45 | Der ungebuchte Text wird sichtbar als nicht gespielt markiert. Neue Auswahl nach Abbruch wird an echte Eingabe/Revision gebunden, keine freie Ersatzaktion bei fehlender Bindung. Ursache des ursprünglichen fehlenden Hostvorgangs bleibt unbekannt. Statt einer automatischen Nachbuchung wird bewusst ein neuer Angriff gewählt. | Sicherer Wiederaufnahmeweg nachgewiesen. |
| 05 · lange Narration | Siehe Zeitvergleich unten. Eingespart wird wiederholtes JSON-Parsing im lokalen Statuspfad; keine zusätzlichen Planer- oder Modellaufrufe und kein ungezielter Performanceumbau. | Provider-Latenz nicht als korrigiert ausgeben. |
| 06 · Begrüßung | Persönliche alte Begrüßung nennt Silber, Engine buchte korrekt 50 Gold. D2 und bestehende Lore/Preset müssen nicht neu importiert werden, wenn .335 korrekt eingerichtet war. | Neutralen Starttext bei Bedarf verwenden. |
| Zusatz M12, M6/M32 | Bei unterbrochener Reise keine Objektplatzierung am unerreichten Ziel; bestätigter lokaler Halt oder nicht gebuchter Hinweis auf Realm-Ebene. Zweiter knapper bekannter Personenhinweis bei Namenlosen verbessert Wiedererkennung ohne neue Geschlechtsannahmen. | Sinnvolle allgemeine Korrekturen, keine neue Mechanik. |

## 2. Belege aus Original und isoliertem ST

Die drei lokalen U41-Originale erneut gehasht: alle SHA-256 stimmen mit den raw_sha256 des [MANIFEST](originale/MANIFEST.json) überein. Chat-Hash `7207adc9…` stimmt zugleich mit dem origin sämtlicher fünf Bühnenprotokolle überein. M65 ist keine fehlgeschlagene mechanische Ankunft; der einzelne Boss ist bereits korrekt gebucht. Der damalige persönliche Klickpfad und der Zustand des entfernten Requests sind nicht rekonstruierbar.

Selbst ausgewertete [Bühnenprotokolle](nachweise-336/README.md) (von Codex erzeugt, nicht erneut im eigenen Browser abgespielt):

- [.335](nachweise-336/335/run.json): N200/X524/X524, danach „No further retries allowed“. Fold bleibt unverändert. Damit ist der alte zweite Ausfall als wirkliche Bedienfalle reproduziert.
- [.336 lokal](nachweise-336/lokal/run.json): N200/X524; Boss markiert, Attack gewählt und gesendet, **kein dritter Request**, genau eine Runde. HP 74 → 52, MP 188; Queen 145 → 104 laut Buchungsnachweis. Warnung bleibt bewusst erhalten. Reload identisch.
- [.336 erzählt](nachweise-336/boss/run.json): N200/X524/X524 → erneute Freigabe → N200/X200 → nativer ST-Swipe N200/X200. Die beiden Fehler und Bestätigungen ändern den Fold nicht; Attack und Swipe sowie die lokale Variante enden im exakt gleichen Fold `ca62b01ace27…`; Reload identisch. Der einzige Unterschied zum ursprünglichen Ankunfts-Fold ist der zusätzliche Regiehinweis in last.outcome.extra.
- [Tor](nachweise-336/tor/run.json): Watcher zunächst am Eingang; innen nur die drei Käfer, nach Kampf nur pc als Zeuge, nach Rückkehr genau die bekannte Wache. Reload identisch.
- [Eingabe](nachweise-336/eingabe/run.json): auf Zwischencommit 51afa8be M45 unverändert ohne Buchung, M46 einmalige lokale Runde, kein Modellaufruf. Getrennte abschließende Releaseabnahme auf f5e9b49c. Alle fünf Protokolle melden keine pageErrors.

## 3. Eigene gezielte Tests, keine Wiederholung der langen Abnahme

Alle 23 geänderten Dateien am exakten Produktcommit abgerufen, relevante Quelldifferenzen und Tests untersucht. Syntaxprüfung aller geänderten JS-Dateien erfolgreich. Node 24.24.0: `node --test tests/v4/action_request_control.test.js` **11/11 bestanden** (ca. 0,14 s). Vier eigene kurze Assertionsgruppen auf genau diesem Modul zusätzlich grün:

1. Persistierte alte .335-Lease mit retryUsed:true ist in .336 über ihre konkrete ID auch in neuem Chat ausdrücklich freigebbar; anderer Chat/Instanz bleibt gesperrt, erneut 524 wird korrekt gebucht.
2. Reload bewahrt die Unknown-Lease; abgebrochener Versuch vor Dispatch verbraucht weder Anbieteraufruf noch Freigabe.
3. Doppelklick/Doppelversand auf die einmalige Freigabe führt nur zu einem tatsächlich versendeten HTTP-Aufruf, andere Instanz sieht nach Abschluss den freien Slot.
4. Unknown-Status lässt lokal nur generierte HUD-Angriffe ohne Narration zu; nicht Reise, Freitext oder erzwungene Narration.

**Fremde Testnachweise:** 77/77 gezielte Tests, [Release 1552/1552](nachweise-336/release.log) auf f5e9b49c (177,7 s), [isoliertes ST 82/82](nachweise-336/st.json) auf f5e9b49c (181 s, 0 Seitenfehler, alle 63 Requests zur lokalen Simulation). Kontrollprobe 429/429/200 und Fremdtab/alte Freigabe belegt. Keine eigenen Gebühren, kein Langrun, keine eigene erneute Browserabnahme oder Vollsuite; das Paket wurde nicht selbst entpackt, der geprüfte Paketnachweis nennt Commit, SHA-256, CRC und 1.244 übereinstimmende Git-Dateien.

## 4. Restgrenzen (keine Usertest-Blocker)

- Der Anbieter kann weiterhin 524/429, lange TTFT oder unbestätigten Abschluss liefern. U40/U41 Narrator-Median 15,077 → 23,872 s, Maximum 24,483 → 199,398 s; beim größten Ausreißer 182,131 s bis zum ersten Token. Enginezeit Median 22 → 15 ms. Ohne Servermetriken weder Queue, Netzwerk noch Modell als alleinige Ursache bewiesen. Lokaler Statuscache 100 → 1 Dekodierungen ist keine Prognose für externe Wartezeiten.
- Rückfallweg ist kein allgemeiner Offline-Modus. Bei ausstehender Buchung, nicht mechanischer Aktion, freiem Text oder Narration muss der Spieler den Provider prüfen und ausdrücklich freigeben. Web Locks in einem sicheren Browserkontext (localhost/HTTPS) bzw. nur ein Tab empfohlen. Erfolgreicher simuliert-nichtgestreamter Bossweg ist kein Nachweis natürlicher Featherless-Verfügbarkeit.
- Kleine statische Regiegrenze: `living.js::aheadEvents` sammelt die neue DEPARTURE-Zeile, gibt bei bereits bekanntem offenem Encounter (standing-Branch) jedoch ein eigenes lines-Array zurück. Der M61/M65-Neubetretungsfall ist korrigiert; für bekannte Räume kann der zusätzliche Hinweis fehlen. Kein mechanischer Spawnfehler belegt. Ferner zeigt fix-proben.txt bei einer großen passiven Worker-Gruppe keinen neuen Actor, aber auch keine Ablehnung; das vorhandene Hintergrundfauna-Verfahren kann eine erzählerische Tatsache buchen. Nicht als generelle Garantie fehlerfreier Dungeonprosa werten. Beide beobachten statt erneut umzubauen.
- Alte U41-Zeugen, falsch platzierte Funde und Prosa werden nicht rückwirkend entfernt. Eine vollständige Save-Migration .335 → .336 ist nicht zugesichert. Originalrun archiviert; neuer Chat als saubere persönliche Referenz.
- Freie Welt, eigenständige Begegnungen und Start-/F/E-Progression in natürlichem Spiel bleiben offen; U41 war kein repräsentativer Test der Weltmechaniken. PULSE/Envelope, Quest- oder Kampfbalance vor dem Test nicht noch einmal verändern.

## 5. Nächste persönliche Probe

Installationskandidat `Avereth-4.3.0-c.6.6.336-f5e9b49c.zip` gemäß [Installation](KORREKTUR_336.md#abschluss-und-installation). ST schließen, Erweiterungsordner vollständig austauschen, ST neu starten und Version prüfen. Bestehende D2-Charakterbeschreibung, Lore und Preset bei korrekter .335-Konfiguration behalten; keine doppelten Zuordnungen. Frischer Chat. Falls die alte Provider-Lease beim Neustart sichtbar ist: Anbieter prüfen, einmalige Freigabe bewusst verwenden, nicht Speicher löschen. Kein künstlich provozierter Fehler nötig.

Priorität: natürliches Spielen und freie Reise über die Startregion hinaus, Jagd/Begegnungen, neue Orte und Rückkehr. Gelegentlich Zielwahl, Angriff, Swipe und Save prüfen; wenn ein Dungeon erreichbar ist, funktionsfähige Torwache und Bossbegegnung beobachten. Bei langen Wartezeiten N vs X, TTFT und Fehlermeldung im Log belassen. Keine Pflicht, die fünf alten U41-Kämpfe erneut zu spielen. Test bis zu einem sinnvollen Zwischenstand oder einem echten Blocker. Anschließend Originale wie üblich archivieren.

**Empfehlung: GO .336 für Usertest, persönliche Freigabe durch den Nutzer. Keine weitere Korrektur- oder Forschungsrunde ohne neue Spielbefunde.**
