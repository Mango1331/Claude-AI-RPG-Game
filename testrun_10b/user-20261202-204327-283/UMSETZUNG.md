# User24 · Umsetzung Reise und Handels-HUD (Claude, 03.12.2026)

Umsetzung des [Fachplans](FACHPLAN_REISE_UND_HANDELS_HUD.md) mit ENT-400. Remote-HEADs vor Beginn und vor jedem Schreiben geprüft:
- Entwicklungsbranch `606540fb`, unverändert.
- `main` war von `083bc334` auf `06045f09` gewachsen (Performance .283, anderer Ordner). Diese Änderungen bleiben erhalten.

## Ergebnis

**Produktcommit [`2dcdcd7a`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/2dcdcd7afc0d5896c9cb98fa2c54b329559654ec)** auf `experiment/211-openrouter-helper-single-runner`. Paketprotokoll: `avereth-engine/docs/BUILD_283_USER24_KORREKTUREN.md`.

| Stand | Revision |
|---|---|
| Engine | `4.3.0-c.6.6.283`, unverändert wie beim User23-Paket |
| Planner | **`plan-c0.5`** (vorher `plan-c0.4`): Die Zeile LOCAL REACH nennt den Weg aus dem Ort hinaus in die Siedlung selbst. |
| Erzähler | Karte unverändert, `Contract revision: 4.3.0-c.6.6.282`. **Geändert** sind die Aufgabenzeilen des Engine-Kontexts (LOCAL APPROACH/GOES + FINDS im gemeinsamen Fall) und Korrekturtexte. |
| Extraktor, Befehle | `extract-5.31`, `cmd-1.10`, unverändert |

## Abnahme nach §3

Regressionen in `tests/v4/r283_user24.test.js`, Fixture `user24_originals.json.gz`: Originalchat M0–M62 ohne Kontodaten, archivierte Extractorantworten M52–M62. **Auf `606540fb` sind 7 von 8 Tests rot.** M59 ist ein Schutzfall und auf beiden Ständen grün.

| Probe | Ergebnis am Produktcommit |
|---|---|
| **R1** Original M61/M62 | Runtime mit archivierter Plannerantwort, unveränderter Prosa und archivierter Extraktion. Ein Planner- und ein Extractoraufruf, ein PULSE-Wurf, Suchzeit 10 min einmal, Weg 15 min. **Endort Physikerladen, Händler anwesend, nächster Katalog am Laden, 132 cp, Beute unverändert, keine Korrektur.** Der gespeicherte Chat faltet zum selben Zustand. Mit nur den ersten zwei Absätzen und derselben Extraktion steht er in Glassmere, ohne Händler, mit der Korrektur „Alaric is out in Glassmere, not inside physiker's shop … from outside“. |
| **R2** Außenvariante | Ankunft in Glassmere: gebucht, keine Ablehnung. Neue Straße als offener Ort: `loc.glassmere.tanners_row`. Standpunkt ohne Ankunft: Bad, **kein Straßenstandpunkt**, Korrektur „still at bathhouse … way out into Glassmere is not confirmed“, nie „did not voluntarily travel“. |
| **R3** GO zur Stadt + Suche | Suche im selben Zug aufgelöst (vorher „arrival pending“). Ein Aufruf, ein Wurf, 10 min einmal. Innenende Laden mit Händler, Außenende Glassmere. LOCAL REACH im Bad nennt den Weg hinaus (OR282-Prüfung angepasst). |
| R3 Gegenproben | Ausdrückliches Bleiben: Bad, alte FINDS-Zeile. Fester Laden als GO: Bad, „another shop than lantern-stone seller's shop“ (vorher als Zwischenhalt gebucht) bzw. „not where his step goes“. Fester Laden als Fokus: Bad, Korrektur zum eigenen Weg. Schmiedsuche: Glassmere („no shop of what he looks for“). Abends: Glassmere („closed now“). Suche allein und Ausgang allein: kein gemeinsamer Weg. |
| **H1** M58 | Gerendert: zwei Dienstzeilen „1 for 8 cp · bath“ und „1 for 5 cp · bath“ ohne Mengenfeld. „Kaufen“ deaktiviert, Hinweis „Keine direkt wählbare Position: Dienste und Gebühren werden im Gespräch vereinbart. Schreib als normale Chatnachricht …“. „Verhandeln“ aktiv. Klick auf „Kaufen“: keine Übergabe; Zustand unverändert. |
| **H1** M52 | Gerendert: fünf Primer mit Menge 0, Hinweis „Bei der gewünschten Ware eine Menge eintragen.“. Menge 1 aktiviert **„Kaufen · 80 cp“**. |
| **H1** M59 | Archivierte Plannerantwort und Reparatur, dann M60-Extraktion: genau eine Transaktion über 8 cp, Geld 140 → 132. |
| **H2** | Gemischtes Angebot: Warenzeilen bleiben wählbar, 1 Primer = 80 cp, Dienstzeile mit eigenem Grund. Paketgebot (User08 `offer.t60.3`): Los ohne Felder, ganz gültig. `trade_hud_207` und `r281_trade` grün. |

Gerenderter Panelcheck: [`umsetzung/panel_u24.cjs`](umsetzung/panel_u24.cjs) mit Chromium 158 auf dem lokalen Testhost der [Gegenreview](gegenreview/handel/serve.cjs) und dem Originalchat. Bedienung über echte Eingaben (Aufklappen, Auswahl, Klick, Menge). [Ergebnis](umsetzung/panel_u24.json), Bildschirmfotos [M58](umsetzung/panel_m58.png) und [M52](umsetzung/panel_m52.png).

## Prüfungen

| Prüfung | Ergebnis |
|---|---|
| Rot/Grün `r283_user24` | 606540fb: 7 rot, 1 grün. 2dcdcd7a: 8/8 |
| `npm run test:quick -- r283_user24 r282_or282 trade_hud_207 r281_trade` + Plannerversionstests | 12 Dateien, 113/113 |
| `npm run test:core` | 356 Dateien, 3668/3668 |
| `npm run test:replay` | Replay-Tests 65/65; Batch 2.235 Fälle, 31 bekannte Abweichungen unverändert abgenommen, keine neue. Modern siehe unten; nach Abnahme 0 offen. |
| Hostlauf | nicht ausgeführt, kein Hostbezug |

## Replay-Abweichungen (Modern, gegen `606540fb` geprüft)

| Fall | Klasse | Begründung |
|---|---|---|
| `lantern-244#80` | Protokoll (nur `corrections.0`) | Eigene genehmigte Annäherung, Ankunft nicht bestätigt: Korrektur nennt den eigenen Weg statt „did not voluntarily travel“. Ereignisse und Welt gleich. |
| `linden-246#78` | Protokoll (nur `corrections.0`) | Ebenso („upstairs“, Zimmer abgelehnt) |
| `rook-250#16` | Protokoll (nur `corrections.0`) | Ebenso („the market“ von der alten Brücke) |
| `hearth-243#57`, `hearth-243#81` | Prompt | Bereits abgenommene Fälle; nur der Plannerprompt (LOCAL REACH) hat sich geändert. Ausgabe und Welt sind gleich `606540fb`. |

Alle 98 gegen `606540fb` geänderten `plan`/`plan_repair`-Prompts (89/9) unterscheiden sich nur in der LOCAL-REACH-Zeile; Erzähler- und Extractorprompts des Korpus sind unverändert. Eingetragen in `modern_accepted.json`. **Keine Abweichung ist zustandswirksam.** Die Referenz wurde nicht neu geschrieben: `--rebase` nach dem unabhängigen Review.

## Restbefunde für den unabhängigen Diffreview

1. **Ausgang ohne Suche:** Ein Fokus „into Glassmere“ allein bleibt die alte lokale Annäherung. Die Stadt selbst ist dann kein Endpunkt; er bleibt im Bad, jetzt mit Korrektur zum eigenen Weg statt „did not voluntarily travel“.
2. **Reiner GO zur eigenen Stadt ohne Suche:** unverändert. Er kann einen nicht gewählten Laden samt Händler buchen und gibt zugleich die unpassende Korrektur `arrival_evidence` („An arrival was reported without its arrive event“).
3. **Herabstufung nach außen:** Die allgemeine `scene_context`-Korrektur („do not invent a completed journey“) steht zusätzlich neben der eigenen Korrektur. Das ist inhaltlich verträglich, aber doppelt.
4. **Straßen- oder Ladenlimit:** Die Engine prüft es nur über Fokus, Ziel und Erzählauftrag, ohne Wortlisten. Führt die Erzählung trotz „nur schauen“ in einen passenden offenen Laden mit Empfang, wird der Innenraum gebucht.
5. **Öffnungszeiten:** `tradeOpenNow` folgt der FINDS-Zeile: tagsüber alle Gewerbe, abends und nachts nur Gasthäuser. Eigene Öffnungszeiten je Laden gibt es nicht.
6. **„Drinnen“:** Die Klausel prüft Ortsname mit Name oder „he“ (Konvention aus `reportedContinuation`) oder zitierte Reaktion nach der Ankunft. Für eine Figur mit „she“ trüge nur der Namensweg.
7. **Plannerfehler:** Ein fälschlich angelegter Ausgang trotz „ich bleibe“ ergibt weiterhin die Wegaufgabe. Die Welt bucht nur, was erzählt und gedeckt ist.
8. **Wortlaut der LOCAL-REACH-Zeile:** Sie nennt „out of <hier>“ auch auf offenen Orten wie dem Marktplatz; harmlos.
9. **Nicht Teil des Auftrags:** Ideenregister (WELT-09/ENT-400) nicht fortgeschrieben, keine persönliche Installation oder Spielfreigabe. PULSE M60, Startbrett, Glimmerdeep und Reisekarte sind unberührt.
