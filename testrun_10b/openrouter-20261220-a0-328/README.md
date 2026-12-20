# Avereth · A0 mit GD5 und K1–K5

20.12.2026 · Gezielte Integration in SillyTavern 1.19.1. Der Verzeichnisname nennt den ersten Integrationsstand .328. Der Bericht weist die tatsächlich getesteten Stände einzeln aus.

[Bericht und Empfehlung](ABSCHLUSSBERICHT.md) · [Review des Ausgangsstands](../../recherche/AVERETH_KAMPFLABOR/GPT_UMSETZUNG_GEGENREVIEW_327.md) · [Umsetzung .327](../../recherche/AVERETH_KAMPFLABOR/UMSETZUNG.md) · [frühere Betriebsweise](../openrouter-20261218-naturtest-307k/BETRIEBSNOTIZEN.md)

## Herkunft

- A0 vor dem Auftrag war [`0f4fcb4c`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/0f4fcb4c42590e5da72e155bc881ac9ca50f0f91). Die unveränderte Historie des geprüften GD5-Kandidaten `792454652` enthält sämtliche Änderungen dieser Linie. Git-Vergleich der exklusiven Commits 0 links und 64 rechts.
- [`a3d0db2d7`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/a3d0db2d7) berichtigt GPT-327-01 auf GD5. [A0 .328](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/f62a077469ebf7bf894a1c42751a2395113b1958) übernimmt die ganze Folge per Fast-forward. [A0 .329](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/ba3013fb3229fc52ea2d783b8dfb36a167603c7d) korrigiert die Auswahl im Handel.
- Die Preis- und Tarifstudien, das eigenständige Clientexperiment und die Forschungswerkzeuge auf dem Kampflaborbranch wurden nicht in den Spielpfad aufgenommen. Der beschlossene GD5-Umfang behält den regulären Tarif bei.
- Die Spracheingaben und die Entscheidungen am Bildschirm stammen von Codex. OpenRouter liefert die tatsächlich aufgerufenen Spielrollen. Eine menschliche Rückmeldung wird nicht unterstellt. Kein Langzeitlauf, keine Massenprüfung. Die kontrollierten Anfangslagen sind im Bericht aufgeschlüsselt.

## Produkt zum Testen

**[4.3.0-c.6.6.331 · vollständiges ZIP](https://github.com/Mango1331/Claude-AI-RPG-Game/archive/ef040b5c7caeed4d54b89a38cf1821c136005ace.zip)** · [festgeschriebener Stand](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/ef040b5c7caeed4d54b89a38cf1821c136005ace/avereth-engine) · [Installation](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/ef040b5c7caeed4d54b89a38cf1821c136005ace/avereth-engine/README.md#installation). Aus dem entpackten GitHub-Archiv den vollständigen Ordner `avereth-engine` in einem separaten Profil verwenden, ST neu laden und einen frischen V4-Chat beginnen. Der parallel erzeugte reine Ordnerexport per `git archive HEAD avereth-engine` hat 1.299 ZIP-Einträge und SHA-256 `6275a052f68adc9e67fb541992fccc1992c055cd0fa546053d03ec6d310650d6`. Dieser Hash gilt nur für den Ordnerexport. Keine persönliche Installation.

Auf .328 gab es zwei Vorläufe. Der Hauptpfad nutzt .329, die ergänzenden Szenen .330. Die abschließende .331 entfernt ausschließlich den doppelten Sprintpreis im Entwurf und ergänzt den Regressionstest und Versionsangaben. Kein nachträglicher Sprachlauf auf .331.

## Belege und Grenzen

- [Originalarchive](ORIGINALE.tar.gz) enthalten `live/NNN.debit.json` mit tatsächlich abgehender Nutzlast und Reservierung, `live/NNN.reply.json` mit unveränderter Providerantwort, HTTP-Status und Eingangszeit. Keine Zugangsdaten, HTTP-Header oder persönliche Installation. `logs/` enthält Host-Fingerabdrücke, Anweisungen pro Schritt, gzip-komprimierte Chatprojektionen einschließlich Engine-Events, Bildschirmtexte, Speicherprüfung, UI-Aktionen und Zustandshashes. Für C–E liegen bei freigeschalteter Anforderung zusätzlich `*-original.json.gz` mit den aktiven ST-Nachrichten einschließlich `extra` vor. Es handelt sich um den aktiven Chat, keinen vollständigen ST-Benutzerexport mit allen Swipes. `*.log` beschreibt den technischen Verlauf. `tools/` dokumentiert Testadapter und kontrollierte Aufbauten. `free/*.json` enthält kostenlose Bildschirmproben außerhalb von ST.
- [Ereignisindex](EREIGNISSE.json) mit 72 Prüfpunkten einschließlich Eröffnungen, Zwischenklicks und abgebrochenen Vorläufen. `rows[].events` zeigt die neu hinzugekommenen Ereignisarten. Volle Nutzdaten stehen im jeweiligen `logs/<Kennung>.json.gz` bei `chat[].extra.avereth.events`. `command.load` beginnt einen separaten Zustand. Ein negatives `delta` beim Laden ist die Differenz der Chatlängen. `calls` zählt alle bis dahin reservierten Aufrufe, einschließlich der Vorgängerserien.
- [83 ausgewählte Original-PNGs](screenshots/) in der aufgenommenen Auflösung. Buchstabe und Zahl entsprechen dem Ereignisindex, der Zusatz nach dem Bindestrich nennt den Bildschritt innerhalb des laufenden Films. Ausgelassene Bilder sind keine Zeitmessung. Benannte Bilder ohne Schrittcode zeigen isolierte Chromium-Proben. Bei einzelnen vorbereiteten Geschichten stammen alte „Incomplete world update“-Zeilen aus lokal vorgegebenen Antworten im Aufbau.
- [Kostenbuch](KOSTEN.json), [technische Ergebnisse](pruefung/) und [Bericht](ABSCHLUSSBERICHT.md). Das Archiv wird durch [SHA256SUMS](SHA256SUMS) abgesichert.

### Aufbau und Wiederholung ohne Modellkosten

Der Test verwendet die Repository-Helfer `tools/st_live/live/desktop.mjs`, `stage_player.mjs` und `campaign_calls.mjs`. SillyTavern 1.19.1, Commit `82b64a45c34facbc98ff4b9f33c067d3ccab6a17`, Chromium 156.0.8078.79, Node 24.22.1, isolierte temporäre Benutzer, Avereth V4, Narrator-V4-Preset, Planner aktiv, vier Verlaufsturns. Die Aktionen laufen gegen die gerenderte Oberfläche. Die Testdaten werden beim Laden eingespielt. Auswertung und Screenshots erfolgen nach echten Aktionen, bei Kämpfen zusätzlich während der Wiedergabe. Die Kennungen und Abgrenzungen für die Rekonstruktion sind:

| Serie | Testaufbau |
|---|---|
| A/B | .328, Erstversuche mit dem auf 31 Nachrichten gekürzten Bell-Vale-Aufbau ab Gilde. A00 öffnet die spätere Szene zur Orientierung. A02 bekam die bezahlte Plannerantwort wegen eines fehlenden Aufrufzählers im Adapter nicht ausgeliefert. B01 buchte die Eingabe, die ST-Verarbeitung brach bei unklarem Abschluss ab. Kein automatischer Neuversuch. Beide aus der Spielbewertung ausgeschlossen. |
| C/D | .329, dieselbe vorbereitete Ausgangslage. C01 vollständige Anreise. C02 endete durch den zu kurzen Beobachtungszeitraum zwischen Erzähler und Extraktion, Speicherung nicht bestätigt. D00 übernimmt C01 mit identischem Zustandshash. D01 wiederholt die Suche mit längerer Überwachung. D14 und D15 stimmen nach einem ST-Neuladen überein. |
| E00–09 | .330, `guardFight` mit Seed 3 vor Schutzwahl, `link` aus `k5_links` vor der verknüpften Aktion, `swap` mit zusätzlichem Dolch und Bogenöffnung. |
| E10–29, E38–39 | `gd5_chain`, Seed 2, finanzierter Stufe-14-Krieger, vorbereitete Ankünfte ohne Zufallswege. `split` vor Flucht, `smith` vor Auftrag, `claim` bei Fälligkeit, `iron` vor E-Klassenwahl. `style` separat aus `k5_styles` mit gezielt vorbereiteter Entwicklung. E23 öffnet nur die Bestätigung. E38/39 laden denselben Abholpunkt neu und bestätigen. |
| E30–37, E40–46 | E30 historischer Testchat .218, keine Bühnenabnahme. `sweep` und `spring` nutzen den Jagdaufbau mit geändertem Ziel, bis das echte Warnfenster offen ist. `armor330` verwendet die Schalterereignisse des Testladens in einem frisch erzeugten Rogue-Chat, 5.000 Testgold. |

**Offline-Replay** · Im lokalen Git-Checkout des Produktbranches auf `ef040b5c7caeed4d54b89a38cf1821c136005ace` aus dem Repository-Stamm ausführen. `RUN` ist ein leeres Arbeitsverzeichnis und `ARCHIV` der Pfad zur entpackbaren Archivdatei aus diesem Ordner. Der Code verwendet weder ST noch Modellzugriff.

```bash
mkdir -p "$RUN/base328" "$RUN/base" "$RUN/base330"
tar -xzf "$ARCHIV" -C "$RUN"
git archive f62a077469ebf7bf894a1c42751a2395113b1958:avereth-engine | tar -xf - -C "$RUN/base328"
git archive ba3013fb3229fc52ea2d783b8dfb36a167603c7d:avereth-engine | tar -xf - -C "$RUN/base"
git archive 37e57d79b439d6ecd60b346e70d43aea9d4fe43a:avereth-engine | tar -xf - -C "$RUN/base330"
cd avereth-engine
env -u OPENROUTER_API_KEY node "$RUN/tools/meter.mjs" test
env -u OPENROUTER_API_KEY node "$RUN/tools/verify.mjs" > "$RUN/offline.json"
cmp "$RUN/results.json" "$RUN/offline.json"
```

Alle 72 Zustandsrekonstruktionen validieren. Die persistierte Kopie stimmte an 71 Punkten, nur C02 blieb offen. Bei den 24 gewerteten, zustandsändernden Eingaben (C01 und die 23 Eingaben aus D und E) konnte `campaign_engine` Ereignisse und Zustand schrittweise reproduzieren. 16 davon mit abgeschlossener Modellsequenz, 8 rein lokal. Die Narrator-Nachricht wird dabei eingelesen, der Text nicht neu erzeugt. Grundlage ist der jeweils belegte Chat vor der Eingabe. Bei HUD-Auswahlen müssen die Revisionsnachweise der vorherigen Nachrichten erhalten bleiben. Daher wird der Originalpräfix vor der Aktion gegen Projektion und Zustand geprüft. E41 nutzt dazu die bereits in E46 enthaltenen vorherigen Nachrichten. A02 und C02 haben erwartungsgemäß kein vollständiges Eingabe-Replay. B01 reproduziert nur die gebuchte Eingabe.

## Aufrufe und Budget

| Rolle | Aufrufe | Eingabe | Ausgabe | USD |
|---|---:|---:|---:|---:|
| Planner | 9 | 135.869 | 2.695 | 0,006107466 |
| Narrator | 17 | 201.170 | 9.570 | 0,010146148 |
| Extractor | 16 | 186.251 | 18.647 | 0,011122006 |
| Forge | 1 | 331 | 119 | 0,000035798 |
| **Gesamt** | **43** | **523.621** | **31.031** | **0,027411418** |

554.652 Tokens einschließlich Vorläufen. Die Änderung der separat abgefragten OpenRouter-Schlüsselnutzung entspricht exakt der Summe aller 43 `usage.cost`-Felder. Jeweils `z-ai/glm-5.3-flash` auf Wafer, keine Ausweichroute, kein Spielermodell. 001, 002 und 006–007 sind auch bei abgebrochener Verarbeitung voll enthalten. Keine weitere Berechnung für den lokalen ST-Smoke.

**Schutz vor dem Absenden.** Nur ein lokales Gateway mit flüchtiger Adresse hatte Zugang zum Schlüssel. Gemeinsames dauerhaftes Kostenbuch über sämtliche Neustarts. Ausschließlich freigeschaltete Spielrollen, Einzelantwort, kein Streaming. Eingabe als Byteobergrenze mit Nachrichtenpuffer plus Ausgabemaximum unter dem 200.000-Token-Budget je Slot. Anbietergrenzen 0,042 USD pro Million Eingabe- und 0,184 pro Million Ausgabetokens, keine Grundgebühr. Selbst 200.000 Tokens zum höheren Satz ergeben 0,0368 USD. Vor jeder Anfrage wurde ein eigener Slot für 0,04 USD unwiderruflich angelegt. Höchstens 47 Slots ergeben 1,88 USD gegenüber dem Nutzerlimit 2 USD. Nach 43 Slots und 1,72 USD rechnerischer Bindung wurde beendet. Fehler und unvollständige Antworten geben keinen Slot zurück. Keine Weiterleitung bei fehlender Deckung, unzulässiger Rolle oder ungeklärter vorheriger Anfrage.
