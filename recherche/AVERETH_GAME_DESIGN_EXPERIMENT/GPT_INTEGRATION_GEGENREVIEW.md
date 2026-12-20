# GPT-Gegenreview · GD5-Integration (20.12.2026)

**Urteil: sehr gute technische Gesamtintegration, Korrekturkandidat, noch keine Produktfreigabe.** Keine Produktänderung durch GPT. Vor einem persönlichen Spieltest die unten bezeichneten Anschlussfehler korrigieren und die offenen Rastregeln entscheiden. Kampf-Forschung darf die bestätigten technischen Bausteine als Forschungsbasis verwenden, aber Produktänderungen nicht parallel auf denselben Arbeitsstand schreiben.

## Referenzen und Prüfgrenze

- Dokumentationsstand main `cb3088bc58cbe9d0ce4380d163996b6d9d36feb8` vor diesem Bericht.
- A0 .326 `0f4fcb4c42590e5da72e155bc881ac9ca50f0f91`; Prüfbranch `experiment/avereth-gd5-integration`, HEAD `ca5fd5a28c8f767723419265c937aa9feb656713`; Produktverbund bis `892780c8389e64c427aa76b5b4abf5f069a5794f`. Versionsanzeige weiterhin .326; nicht mit A0 verwechseln.
- Grundlage: die sechs Fachpläne, GPT_GEGENREVIEW_GD5.md, GD5_INTEGRATION.md, GD5_ABNAHME.json, Produktdiff und Etappenberichte. 11 Commits, 68 geänderte Dateien; die geänderten Dateien wurden auf Remote-Blob-Hashes geprüft. Zusätzliche unveränderte Schlüsseldateien (turn.js, hub.js, planner.js, pulse.js, growth.js, trade_input.js) gegen den festen HEAD abgeglichen.
- Eigene lokale Reproduktion auf einer Rekonstruktion des Prüfstands aus einem vorhandenen Cache und den Remote-Dateien: **66/66** gezielte GD5-/Feld-/Growth-/Bogen-Tests; **44/44** angrenzende Quest-/UI-/PULSE-/Freitext-/Handelstests nach Austausch eines älteren lokalen trade_input.js. Beide Zusatzprüfungen gd5_checks.mjs und gd5_e2.mjs erfolgreich, Zahlen stimmen mit Codex überein. Kein vollständig verifizierter Git-Checkout aller unveränderten Dateien und kein eigener vollständiger Release-/ST-Lauf. Die zunächst fehlende lokale test_profile.mjs wurde durch direkte node --test-Aufrufe umgangen; keine Behauptung, das vollständige Release-Profil selbst erneut ausgeführt zu haben.
- Codex dokumentiert 1303/1303 (188 Dateien), ST 80/81 mit sporadischem TECH-17-Speicherschutzbefund, Wiederholung 81/81; lokale Offline-Kampagne, keine kostenpflichtigen Modellaufrufe. Das ist gute Evidenz, kein Beweis gegen sporadische Hostfehler oder über das natürliche Freitext-Spiel. Eigene Anschlussproben unten nutzen geskriptete Planer/Extractor-Antworten und reale Handler/Fold, keine Modellantworten.

## Etappenabnahme

| Etappe | GPT-Bewertung |
|---|---|
| 1 R0/D0 | Vorschauen und echte Buchung verbunden; Entwicklungsbelege nicht bloß Angriffs-/Attributzähler. Gute Basis. |
| 2 R1/R2 | Zugang, Zimmer und Gildenbank grundsätzlich integriert. Die Grenzen zu Antwortverarbeitung, Anschlussaktivitäten und Reise/PULSE sind noch nicht vollständig geschlossen (01,03,04); offene Entscheidungen R-A/R-B. |
| 3 B | Zwei feste Elite-Individuen, Sichtbarkeit/Spuren/Verfolgung und Wiederbegegnung; kein Beleg für weltweite Skalierung. Pilot akzeptabel. |
| 4 D1 | Verdienst, Vorwahl ohne garantierten Anspruch, Hybrid und Enduring; Unterstützung als offene Forschungsfrage, nicht durch künstliche Klassenbelege kaschieren. |
| 5 A | Ein echtes Anlauf-Telegraphing im Pilotduell, reaktive Wahl, normale Engine-Angriffe; allgemeine Boss-/Gruppen- und visuelle Timing-Erweiterung bewusst noch ausstehend. |
| 6 D2 | Gemeinsamer Anspruch mit zwei Varianten und Ersetzung. Engine und Heldenatelier funktionieren, alte Charakteransicht unvollständig (02). |
| 7 C | Materialbindung, Zahlung/Bestätigung, Fälligkeit, Erstattung nach Tod, alternative Abholung. Eigene Probe: 10 Fine F Piercing Arrows (+1, piercing 2, 5 G Stückwert) und ein Fine F Keen Rack Quiver (25 Kapazität, Effekt) erzeugen valide Gegenstände ohne Zustandsfehler. Keine allgemeine Preis- oder Effektfreigabe. |
| 8 E | Echte Alternativen, Beleg/Einmalabrechnung und Wegwirkung 20→15 Minuten statt rein erzählerischem Erfolg. Kleine Folgeangebotslücke 05. |
| 9 Verbund/E2 | Sinnvolle Ende-zu-Ende-Kette Jagd→Material→Werkstatt→Ausrüstung→Klassennachweis; Startmittel 500 G/9100 XP gestellt, kein Beweis einer natürlichen Ökonomie. E2 richtigerweise getrennt, kein Tarifpatch. |

## Befunde (Korrekturauftrag)

### GD5-GPT-01 · P1 · Ablehnung einer Rast erreicht den Extractor-Schutz nicht

`src/v4/commands.js:1864–1874` setzt bei verweigertem Aufenthalt oder bereits verstrichener Zielzeit `ctx.auth.stayDenied`. `src/v4/world.js:2035,2906,3097` verwendet dieses Flag für Zeit, Recovery und Activity. `src/v4/turn.js:34` serialisiert es jedoch nicht in turn.pending.auth. Die Schutzlogik ist damit über der Planer/Antwort-Grenze unvollständig. Reproduktion 22:00 in der unberechtigten Gilde: Planer verweigert 'sleep until dawn', null Minuten. Danach geskriptete Extractor-Antwort mit fünf Minuten Schlaf-Evidenz: `time.advanced (narration,5)`. 120 bzw. 480 Minuten wurden in der Probe von anderen Schutzregeln blockiert; keine Heilung beobachtet. Nicht behaupten, dass acht Stunden Schlaf schon möglich sind.

**Korrektur:** Ablehnung im Reply-Vertrag zuverlässig persistieren; möglichst schrittbezogen (zulässige gleichzeitige Reise/Ereignisse und andere tatsächlich autorisierte Aktionen nicht blockieren). Regression: 0 abgelehnte Minuten/Recovery auch nach Antwort und Neuladen, abgelaufene absolute Zielzeit, erlaubte Reise plus abgelehnte Rast, teilweise erlaubte Aktionen, alte Pending-Datensätze.

### GD5-GPT-02 · P2 · Zweite Skillentwicklung im Charakter-HUD fehlt

`src/ui/model/growth.js` liefert beide Optionen, `src/ui/stage/books-hero.js` stellt sie dar; `src/ui/view/hub.js:245–257` behandelt Optionen nur bei Klasse. Der angebotene reale P5-Long-Lunge-Anspruch hat Ascendant und Guarded, aber sheetHtml enthält lediglich die erste ID; die alternative .guard-ID fehlt. Die alte Charakteransicht ist weiterhin angeschlossen. Zusätzlich bietet `skillOfferLines` je Variante accept/decline an, die Probe `#skills decline <alternative-ID>` wird nicht erkannt; auch die Handler unterscheiden gemeinsamen Anspruch und Varianten nicht überall konsistent.

**Korrektur:** beide Optionen samt Vergleich und expliziter Bestätigung in allen aktiven UI-Pfaden und Freitext-/Systembefehlen; gemeinsames Ablehnen des Anspruchs klar benennen, keine scheinbare Einzelablehnung anbieten. Regression: jede Variante in beiden Oberflächen wählen, alten Skill genau einmal ersetzen, keine zweite Wahl, eindeutige Ablehnung und Reload. Nicht neue Skillfamilien in diesen kleinen Fix hineinziehen.

### GD5-GPT-03 · P2 · Geschlossener Innenraum: Lücke für stationäre Arbeit

`src/v4/commands.js:1864` prüft Hausrecht lediglich für PAUSE_KINDS/LEARNING. In einem bei 22 Uhr als geschlossen belegten Ladeninnenraum (Red Nails, open:false) werden rest/wait/train mit 0 Minuten verweigert, aber work/craft/errand jeweils mit 480 Minuten gebucht. Dies ist kein nachgewiesener Heilungsexploit, sondern widerspricht konsistentem Aufenthaltsrecht und erlaubt Zeitsprünge.

**Korrektur:** stationäre Tätigkeiten, die einen Aufenthalt benötigen, gegen denselben gültigen Zugang und die Dauer prüfen; echte Erlaubnis, Nachtdienst und legitime Arbeit respektieren. Nicht pauschal jede Handlung oder Reise sperren. Tests für die drei Tätigkeiten, gültige Erlaubnis und Überschreitung der Öffnungszeit.

### GD5-GPT-04 · P2 · Lokale Reise + ungeschützter Schlaf kann das falsche PULSE-Fenster benutzen

Reproduktion um 22:00: Gilde → Red Nails als unbesetzte Ladenadresse (Vorplatz) + sleep until dawn in derselben Eingabe. Gebucht 5 min Reise + 475 min Schlaf; einzige PULSE-Exposure travel. Gegenprobe Gilde → Stadtplatz bzw. Verge + Schlaf: ebenfalls 5+475, aber PULSE-Exposure pause (street/night). `src/v4/pulse.js:237–243`: bei vorhandenen legs kann pulseClaimPause kein neues Pausenfenster beanspruchen. Das ist nicht automatisch völlige Gefahrlosigkeit – Reise kann selbst Risiko haben –, aber der gewählte lange Außenaufenthalt ist nicht als solcher erfasst. Im Plan darf anschließende sichere Rast kombiniert werden; eine gefährliche Rast braucht korrekte Exposition.

**Korrektur:** bei Kombination sicherer Reise/Ankunft und gefährlicher Rast an korrekter Stelle anhalten bzw. die Rast als eigenes bewusstes Risikofenster anbieten, ohne doppelte Würfe für eine identische Handlung. Mindestens gepaarte Seed-Proben für Stadtplatz, Ladenfront, Wildnis, sichere Zimmer, echten Reisehalt, Standalone-Pause; Zeit und Recovery ausschließlich für vollzogene Minuten.

### GD5-GPT-05 · P3 · Ausgelaufener Folgeauftrag bleibt permanent gesperrt

Codebefund (keine separat ausgeführte Vollkette): `src/v4/quests/families/recover.js:24` und `src/v4/quests/core.js:427–433` sperren bei jedem vorhandenen Vertrag mit derselben predecessor-ID, unabhängig vom Status. GD5_E_VERTRAEGE.md erlaubt erneutes reguläres Angebot bei korrekt ausgelaufenem Aushang und fortbestehendem Bedarf. Prüfen, ob ausgelaufene Einträge tatsächlich erhalten bleiben; bei Bedarf Status-/Bedarfsprüfung statt unbedingtem Existenztest. Kein Doppelangebot, keine Wiederholung nach Erfüllung, keine garantierte Listung. Kleiner Fix, keine Erweiterung der Questarchitektur.

## Zwei bewusste Designentscheidungen (nicht als versteckte Fehler zählen)

**R-A — mehrtägiger Außenaufenthalt.** Eigene Ausführung von gd5_checks bestätigt 128 gepaarte Starts ab 18:15: 480 min am Stück 4 Unterbrechungen; 60+60+360 bzw. 15+465 je 1; zwei weitere Tage nach 60+60+360 weiterhin 1. Je 128 Fenster. Unterschied und mehrtägige Verlängerung sind real und im Integrationsbericht offen dokumentiert. Empfehlung: keine Stundenwürfe. Eine bewusste Rastentscheidung umfasst maximal 24h; bei bewusst verlängerter Rast, die eine bislang nicht geprüfte Nacht erreicht, und nach Ablauf eines solchen Blocks ist ein neuer gewöhnlicher Gefahrencheck erforderlich. Kleine Unterteilungen innerhalb desselben bereits geprüften Fensters lösen keinen neuen Würfel aus. Kein nachträgliches Umwürfeln. Sichere Unterkunft bleibt sicher solange Recht besteht. Die genaue Grenzregel vor Umsetzung vom Nutzer bestätigen; Testfilter für Tag→Nacht, Nacht→Morgen, mehrere Tage, Reload, verlassenes/neues Lager.

**R-B — Gilde nachts.** Eigene Probe 22→06 mit wait: 480 min ohne Heilung gebucht; pausePlan meldet 1440 zugängliche Minuten. Gildenbank ist 06–22 und 120 min/Tag begrenzt, aber gewöhnliches Warten/Übung ist bei Hallen ohne explizites Hausrecht praktisch durchgehend möglich. Ob die Halle nachts öffentlich zugänglich ist, wurde bewusst nicht allgemein festgelegt. Für das vom Nutzer gewünschte Spielgefühl empfehlen wir als Pilot 06–22 öffentliche Öffnung auch für gewöhnlichen Aufenthalt/Praxis, außer ausdrücklich besetzter Nachtdienst oder nachgewiesenes Gastrecht/Zugang. Nachts draußen kostenlos mit Risiko oder in berechtigter Unterkunft. Kein erzwungener Gasthauskauf; regulärer Schalterdienst bleibt bei nachgewiesenem Betrieb verfügbar. Nutzerentscheidung, nicht als bereits beschlossene Regel umsetzen.

## E2 und Weiterarbeit

E2 bestätigt bei vier geskripteten HUD-Versorgungsfällen 3→45 G/225 XP (Novice) und 12→380 G/1690 XP (Proven). 225 XP als Variante B reduziert nur XP; C reduziert auch Gold auf 190 G. Kein Beleg für flächendeckende Wirtschaftsbalance oder fünf tatsächlich hintereinander angebotene Aufträge. A bleibt im Produkt. Kein isolierter Balancepatch und keine unnötigen neuen Massensimulationen vor dem nächsten Nutzertest.

**Empfehlung:** einen kompakten Codex-Korrekturauftrag für 01–05 und die vom Nutzer bestätigten Rastentscheidungen, fokussierte Regressionen, einmal Gesamt-Release und anschließende ST-Prüfung, danach Gegenreview und ausdrückliche Produktfreigabe. Keine neuen größeren Features in den Fix. Danach Kampf-Forschung mit D1/D2/A/B als Grundlage: alternative Spielstile, Nachweise für defensive/unterstützende Klassen, Lesbarkeit telegraphierter Angriffe, Verknüpfung zwischen Skills, Waffen, Gegnern und tatsächlichen Entscheidungen; offene Forschung auf separatem Branch. Der aktuelle Stand rechtfertigt Forschung, nicht den Austausch der persönlichen Spielinstallation.
