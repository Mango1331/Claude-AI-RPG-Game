# Avereth .307 Korrekturkandidat · OpenRouter-Naturtest · 18.12.2026

[Abschlussbericht](ABSCHLUSSBERICHT.md) · [Befunde](BEFUNDE.md) · [Testabdeckung](TESTABDECKUNG.md) · [Kosten](KOSTEN.json) · [Betriebsnotizen](BETRIEBSNOTIZEN.md) · [Rohbeobachtungen](auswertung/BEOBACHTUNGEN_roh.md)

## Herkunft und Abgrenzung

- **Produkt:** Korrekturkandidat `ac125e47` auf Branch `claude/a0-307-korrektur-g1-g2-g4`, Basis A0 .307 `ddcf289b`.
  - Er enthält G1 (Vergütung nach Aufgabe, inklusive Restkorrektur GPT-K307-01), G2 (mechanischer Nahkampfeinstieg) und G4 (Revisionsstempel ohne Zeitfelder), siehe `avereth-engine/docs/KORREKTUR_307_G1_G2_G4.md` auf dem Branch.
  - Engine `4.3.0-c.6.6.307`, src-Hash `0017384a…`, content `53782dac…`. Alle Stempel stehen im Kopf jeder Aufnahme unter `head.versions`.
  - Alle Aufnahmen haben denselben Runner-Hash `360bad62…`.
  - Während des Laufs wurden keine Produktdateien geändert. **Keine Integration auf A0.**
- **Laufzeit:** Node 24, markierte SillyTavern-Sandbox 1.19.1 `82b64a45…` unter `/tmp/avereth-st-sandbox-2` und `-3`, höchstens zwei Browser gleichzeitig. Chromium aus Playwright, kein persönliches Profil.
- **Modell (nur Produktrollen):** `z-ai/glm-5.3-flash` über OpenRouter, ausgeliefert ausnahmslos als `z-ai/glm-5.3-flash-20260826`.
  - Rollen: narrator, plan, extract, comment, party_decision.
  - Provider: `order/only [wafer/us]`, ohne Fallback, `max_price {prompt 0.042, completion 0.184}`, `reasoning_effort:"low"`.
  - Alle 263 Generationen kamen von Wafer.
- **Testspieler:** Claude hat alle Spielerentscheidungen selbst getroffen, als **wissender Tester**: Die Korrekturen G1/G2/G4 und die .305-Befunde waren bekannt.
  - Es gab keine bezahlten Testspieleraufrufe. Spielerschritte stehen als `local/claude` mit 0 Tokens und 0 USD in den Aufnahmen.
  - Gespielt wurde mit kurzen englischen Ich-Sätzen. UI hatte Vorrang: Kampf über die Kampfoberfläche, Reisen über den Atlas, Quests über Gilde und Questbuch, Handel über Angebot, Warenkorb und Menge.
  - Eindeutig gewählte Klickfolgen wurden gebündelt.
- **Runner:** Er beruht auf dem .305-Adapter (`werkzeuge/adapter307k.patch`, sha256 `29e5d288…`). Hinzu kommt die lokale Spielermailbox nach dem Muster vom 16.12.: Der Runner schreibt `MAIL.view`, Claude antwortet über `werkzeuge/tools/play.py` mit `MAIL.choice`.
  - Import-Hooks, die keine Runner-Datei ändern:
    - `timeout.mjs`: Klickfrist 30 s;
    - `rawchat.mjs`: roher ST-Chat je Checkpoint;
    - ab A3-r2 zusätzlich `diag.mjs`: Diagnose bei Klick-Timeout, nur Tooling.
- **Kosten:** Hartgrenze 3,00 USD, Runner-Deckel 2,95 USD. Verbraucht wurden **0,180493 USD**. Ledger, Summe der verify-Aufnahmen und Zuwachs der Schlüsselnutzung stimmen exakt überein.
- **Keine freigegebenen Referenzen.** Die Aufnahmen sind Testmaterial.

## Inhalt

| Ordner | Inhalt |
|---|---|
| `kampagnen/` | Aufnahmen im Format `avereth-stage-2` (gzip-JSONL: head, step, end) plus `*.rawchat.json.gz` (roher ST-Chat beim letzten Checkpoint).<br>**Ausgewertete Endstände:**<br>– `A1-krieger-r` (enthält A1, 58 Eingaben)<br>– `A2-schurke` (38, Tod)<br>– `A3-magier-r3` (enthält A3, A3-r und A3-r2, 50 Eingaben)<br>– `A4-ersatz` (40)<br>`A1-krieger` ist das Präfix für den G4-Normalfall. `A3-magier`, `A3-magier-r` und `A3-magier-r2` sind Teilaufnahmen, die am Klick-Hänger N2 abbrachen. |
| `kampagnen/spielerzeiten/` | `*.timing.jsonl` je Lauf: `{id, shown, chosen}` in Epoch-ms. Daraus lassen sich die Wartezeit bis zur nächsten Eingabe und Claudes Entscheidungszeit getrennt berechnen. |
| `messung/` | `account.jsonl` (Reservierung und Abrechnung je Aufruf, mit Generation-ID, Provider und Usage), `balance.log` (Schlüsselnutzung bei Start und Ende), `logs/` (Runner-Logs je Lauf). |
| `auswertung/` | `auswertung.json` (Wartezeiten nach Zugart, Rollen, Tokens, finish=length), `wartezeiten.tsv` (jeder Schritt), `steps.json.gz` (Schrittfakten), `BEOBACHTUNGEN_roh.md` (laufende Notizen während des Spiels), `diag/` (Klick-Timeout-Diagnose und Screenshot zu N2). |
| `werkzeuge/` | `adapter307k.patch`, `cfg/` (exakte Kampagnen- und Resume-Konfigurationen), `tools/` (`play.py`, `run.sh`, `stub.sh`, Hooks, `balance.mjs`, `status.sh`, `count.mjs`, `dump.mjs`, `analyse.py`). Pfade sind auf `/home/user/run307` und `/home/user/a2` geschrieben. |
| `technische_vorlaeufe/` | Kostenlose Stub-Probe der Spielermailbox (`probe.gz`, 9 Entscheidungen, verify ok) und Routencheck. |

## Offline nachvollziehen

Im Checkout von `ac125e47` aus dem Wurzelverzeichnis `git apply <Archiv>/werkzeuge/adapter307k.patch` ausführen. Danach in `avereth-engine` arbeiten, ohne Netzwerk:

```sh
unset OPENROUTER_API_KEY
C=tools/st_live/live/campaign.mjs
R=/absoluter/pfad/zu/testrun_10b/openrouter-20261218-naturtest-307k
node "$C" verify "$R/kampagnen/A1-krieger-r.gz"
(cd "$R" && sha256sum -c MANIFEST.sha256)
```

| Aufnahme | verify | Schritte | Eingaben | USD |
|---|---|---|---|---|
| A1-krieger | ok | 180 | 50 | 0,03974 |
| A1-krieger-r | ok | 209 | 58 | 0,04325 (inkl. Präfix) |
| A2-schurke | ok | 110 | 38 | 0,04256 |
| A3-magier-r3 | ok | 159 | 50 | 0,05154 (inkl. Präfix) |
| A4-ersatz | ok | 147 | 40 | 0,04315 |
| A3-magier, -r, -r2 | unvollständig (Abbruch N2); mit `read` lesbar | 32/33/34 | – | – |

Der Offline-Modus `engine` (mit dem Ankunfts-Hook vom 16.12.) weicht bei allen vier Endständen am ersten lokalen Kampfzug ab. Ursache ist eine Werkzeuggrenze, kein G4-Fehler: Der Engine-Replay erzeugt für HUD-lokale Kampfeingaben eine leere Ereignisliste (`hash([])` = `4f53cda18c`). Details in [BEFUNDE.md](BEFUNDE.md) R2.
