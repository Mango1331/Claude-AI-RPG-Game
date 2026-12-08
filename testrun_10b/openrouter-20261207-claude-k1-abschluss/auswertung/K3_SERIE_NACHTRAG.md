# Nachtrag zur K3-Serie (vor der ersten Provideranfrage von K3-24041b festgelegt)

K3-24041 endete nach 17 Eingaben als Harness-Ende: Die Spielerrolle bekam HTTP 429 vom Provider, „remote completion unknown“. Der Runner sendet absichtlich keine Wiederholung. Das ist ein Transportabbruch der Studie, kein Produktfehler. K3-24041 bleibt unverändert archiviert und gelesen.

K3-24041b ist eine getrennt bezeichnete Wiederholung auf demselben Commit `ac67d8aa` mit gleichem Seed, gleicher Persona, gleichem Runner und Port 8925. Sie ersetzt K3-24041 nicht, so wie K1-24041b K1-24041 nicht ersetzt. Anteil 0,30 USD; die globale Obergrenze bleibt unverändert. Sie startet sofort neben den drei laufenden K3-Läufen (vier gleichzeitig wie in den bisherigen Serien).

## Ergänzung (00:28 UTC)

Am 08.12.2026 um etwa 00:26:50 UTC lieferte der Provider eine kurze 429-Welle, die drei Läufe gleichzeitig traf:

| Lauf | Eingaben | Ende |
|---|---|---|
| K3-24041 | 17 | Harness: Spieler 429, keine Wiederholung |
| K3-24046 | 16 | Harness: Spieler 429, keine Wiederholung |
| K3-24049 | 16 | `extractor_failed`: Erzähler/Extraktor 429, „remote completion unknown“, keine Wiederholung |

Alle drei bleiben unverändert archiviert. Nach einer Beobachtungszeit ohne weitere 429 (K3-24041b bis Eingabe 4, K3-24042 bis Eingabe 18) starten zwei weitere, getrennt bezeichnete Wiederholungen auf `ac67d8aa`:

- K3-24046b auf Port 8926;
- K3-24049b auf Port 8927.

Anteil je 0,30 USD; die globale Obergrenze bleibt 2,95 USD. Damit laufen wieder vier Läufe gleichzeitig.

## Ergänzung 2 (00:36 UTC)

| Lauf | Eingaben | Ende | Einordnung |
|---|---|---|---|
| K3-24049b | 5 | `extractor_failed`: Der Extraktorbericht von Eingabe 5 ist kein gültiges JSON. Einem Delta mit verschachteltem Objekt fehlt die schließende Klammer. Die Reparaturantwort wiederholt den Fehler. | Natürliches Ende (wiederholter Modellfehler, `VERGLEICHSPLAN.md`). Der Lauf zählt im Vergleich, es gibt keine Wiederholung. A0-24041 endete auf dieselbe Weise und wurde ebenfalls nicht wiederholt. |
| K3-24042 | 28 | `ui`: Die Verbindung zum Provider brach während eines Aufrufs ab (Wächter: „error terminated“, Abschluss unbekannt). Der Runner sendet keine Wiederholung. | Transportabbruch der Studie wie bei K1-24041. Der Lauf bleibt unverändert archiviert und gelesen. |

K3-24042b ist eine getrennt bezeichnete Wiederholung auf `ac67d8aa` mit demselben Seed, derselben Persona und demselben Runner, auf Port 8928. Ihr Anteil beträgt 0,30 USD; die globale Obergrenze bleibt 2,95 USD. Sie ersetzt K3-24042 nicht. Weitere Transportabbrüche werden auf dieselbe Weise behandelt, solange das Budget es erlaubt. Ein natürliches Ende wird nicht wiederholt.

## Ergänzung 3 (01:04 UTC)

| Lauf | Eingaben | Ende | Einordnung |
|---|---|---|---|
| K3-24041b | 80 | regulär (`done`) | – |
| K3-24046b | 79 | Testspieler meldet „fertig“ (`incomplete`, 1/2 Meilensteine) | natürliches Ende |
| K3-24042b | 76 | `harness`: Spielerrolle HTTP 429, „remote completion unknown“, keine Wiederholung | Transportabbruch der Studie |

Nach der Regel aus Ergänzung 2 startet K3-24042c als getrennt bezeichnete Wiederholung auf `ac67d8aa` (gleicher Seed, gleiche Persona, gleicher Runner, Port 8929). Ihr Anteil beträgt 0,30 USD. Der Stand vor dem Start liegt bei etwa 2,49 USD (Wächter, mit Holds), die globale Obergrenze bleibt 2,95 USD mit 0,03 Schlussreserve. K3-24042c ersetzt K3-24042 und K3-24042b nicht; alle drei werden gelesen. Danach gibt es keine weitere Wiederholung: Endet auch K3-24042c durch Transport, bleibt es dabei.

## Ergänzung 4 (01:06 UTC, nachträglicher Vermerk, keine neue Festlegung)

K3-24042c endete nach 3 Eingaben, weil die Erzählerrolle bei Eingabe 3 HTTP 429 bekam (`ui`, keine Antwort). Nach Ergänzung 3 gibt es keine weitere Wiederholung.

**Abweichung.** `json-repro/PROBE.md` sah vor, die JSON-Probe erst nach dem Ende aller K3-Läufe auszuführen. Ich habe K3-24042c danach beschlossen und die Probe trotzdem zeitgleich ausgeführt, von 01:04 bis 01:06 UTC. Das Wächterlog zeigt die Anfragen beider Läufe verschränkt, mit höchstens zwei gleichzeitigen Anfragen. Die Probe bekam selbst zwei 429; die 429 von K3-24042c fiel um 01:04:47 in dieses Fenster. Dass die Probe zum Abbruch beigetragen hat, ist nicht auszuschließen.

K3-24042c bleibt archiviert, wird gelesen und als Transportabbruch ausgewiesen. Inhaltlich trägt der Lauf zum Vergleich praktisch nichts bei: 2 Erschaffungseingaben und 1 Eingabe ohne Antwort.
