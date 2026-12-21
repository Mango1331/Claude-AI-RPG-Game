# Kapitulation und erneutes Lesen · GPT-D2-02

**Teilstand `7995afa7ec06d2aa0b433cad2ded6003e0847e3f` auf D2 + H.** Der unveränderte IrisR-Beleg aus M44 beendet den Kampf im Offline-Replay jetzt mit **17 HP**. Die beiden ursprünglichen Modellantworten waren bytegleich. Bereits die erste reicht. Der Räuber erhält einmal 50 Gold und zwei alte Hauer. Beutel, gewöhnliche Hauer und 35 XP bleiben bei Alaric. Zug 21, Minute 822 und Zufallszähler 15 bleiben erhalten. Im Original scheiterte die Übernahme zweimal. Der Spieler brach M47 ab und starb durch den nächsten Angriff. Das ursprüngliche Archiv bleibt unverändert.

## Ursache und Änderung

Die Kapitulation hat einen eigenen Vertrag. Der Leser schickte den ungültigen Auftrag unverändert erneut. Beide langen Zitate enthielten den vollständigen Schlusssatz „The robber accepts the offer.“. Ein Zitat ersetzte Absatzgrenzen, das andere kürzte einen Absatz mit Auslassungspunkten. Die Engine wertet die bereits vorhandenen Entscheidungsstellen aus. Sie kürzt beide Belege nur auf eine einzige eindeutig zugeordnete, vollständige und in beiden Feldern wörtlich enthaltene Annahme. Der gemeinsame Prüfer kontrolliert das offene Angebot, die Beteiligten, Gegenforderungen, Widersprüche und Besitz vor der Buchung erneut. Unbelegte Zustimmung wird nie ergänzt. Die Übergabe bleibt bei `negotiationReaction` und `surrenderTransfers`.

Bei einem weiterhin ungültigen Vorschlag nennt der einzige reguläre Ersatzversuch den konkreten Fehler und fragt nach einem kurzen Sprecherbeleg. Nur nach leerer Antwort am Längenlimit erhöht sich das Ausgabelimit von 6400 auf 8000. Ein Vertragsfehler belegt keinen Ausfall des gewöhnlichen Extractors H. Für diese Probe gab es keine neuen Modellaufrufe und keine Messung von Providerlaufzeit oder Kosten.

Die UI bindet das erneute Lesen an einen eigenen Aktionsstatus und prüft Chat und Antwort auch über den Speichervorgang hinweg. **Apply again** liest dieselbe Antwort. **Retell** ruft die Neuerzählung auf. Vor **End negotiations** warnt die Bühne vor der sofortigen Kampffortsetzung. Der Kampagnenrunner stellt nur die freigegebene Leseaktion bereit. Providerfreigabe und Speicherwiederholung bleiben ausgenommen. Ein fehlgeschlagener Schritt bleibt mit Kosten in der Aufzeichnung. Nur ein unmittelbar gewähltes, erfolgreiches erneutes Lesen derselben Antwort lässt den Lauf weitergehen. Ein fehlender oder fehlerhafter Abschluss bleibt gesperrt.

## Anschlussproben

- **Originalkontrolle** · Vor der Änderung reproduzierte das archivierte `bericht-iris/replay.mjs` auf `1e330921` den dortigen `beleg.json` ohne Differenz. [Neues Replay](replay.mjs) prüft die SHA-256-Werte von Rohchat, Belegjournal und Antwort. [Ergebnis](replay.json) mit Fold, JSON-Reload und `validateState`. Dasselbe Ergebnis nach M44 und nach dem erfolglosen Folgeversuch M46. Nach M47 gesperrt. Genau ein `transaction.completed` und ein `object.moved`.
- **Abwandlungen** · Fehlerhafter Teilnehmerbeleg mit anschließendem korrigiertem Zitat ergibt denselben Zustand. Andere Stimme, falsche ID, widersprüchliche Entscheidung, neue Forderung und fehlender Beleg lassen das Angebot offen. Ein kontrolliertes Gegenangebot über 40 Gold belässt 50 Gold und beide Hauer zunächst beim Spieler. Erst die HUD-Zustimmung bucht genau 40 Gold. Übrig bleiben 10 Gold und beide Hauer.
- **[Bühne](angebot.png) und [DOM-Spieler](buehne.json)** · Chromium, 1440 × 900. Bei absichtlich unbrauchbarem Teilnehmerbeleg sieht und klickt der Runner den echten Composer-Knopf. Die unveränderte archivierte Antwort durchläuft `reopenExtraction` und `runExtraction` und ergibt denselben Zustand. Der Kampagnenreplay verarbeitet den Ersatz ohne zusätzlichen Spielerzug. Das lokale Bühnenlabor stellt die Host-Hülle und den Speicher bereit. Das Bild belegt die Bedienung auf diesem Teilstand, vor den parallelen Bühnenänderungen. Die isolierte ST-Abnahme gehört zum Gesamtkandidaten.
- **[Gezieltes Profil](quick.json)** · 40/40, keine übersprungenen Tests. Verhandlungs-HUD, erste Übernahme, Wiederholung, falsche oder mehrdeutige Sprecher, Preisänderung, geänderte Antwort, Längenlimit und Runner-Bedienung. Start, Lernen, PULSE und Beuteverteilung haben keine eigene geänderte Regel. Der gespeicherte Kampfzustand bleibt die Quelle für Folgen, Zeit und Eigentum.

## Reproduktion

Aus dem betreffenden Ordner `avereth-engine` mit Node 24, lokalem Playwright und Chromium. `BELEG` bezeichnet diesen Nachweisordner, `IRIS` den Ordner `testrun_10b/openrouter-20261221-d2-extractor/kampagnen/IrisR` auf main. Ohne letztes Argument entfällt die Bühnenprobe.

```sh
node tools/test_profile.mjs quick --json -- arch4_failsoft.test.js live_runner/campaign.test.js mv317_composer.test.js
mkdir -p /tmp/iris-probe
node "$BELEG/replay.mjs" . "$IRIS" /tmp/iris-probe | diff -u "$BELEG/replay.json" -
```
