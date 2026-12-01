# Messblatt Etappe 10 – Kontextkosten von B Paket 2 (offline)

Offline auf der CPU dieses Containers. Kein Modell, kein Provider, kein Netz, kein neues Messwerkzeug. Gemessen mit dem Produktwerkzeug `tools/context_measure.mjs` auf denselben 1.070 Zügen wie Etappe 8 (Replay-Korpus mit zehn Läufen plus User21).

Vergleich:
- **vorher:** Stand vor Etappe 10, `3fc13988`, per `git archive` in den Scratchbereich exportiert;
- **nachher:** Arbeitsbaum Etappe 10 (Teil A und B).

Beide Seiten mit Kontextplan v2 und 2.400 Tokens.

## Aufruf

```
git archive 3fc13988 avereth-engine | tar -x -C <scratch>/head
node tools/context_measure.mjs <scratch>/head/avereth-engine . --old-plan v2 --old-budget 2400 --new-plan v2 --new-budget 2400 --json <scratch>/e10_ab.json > ab_vor_e10_gegen_e10_v2_2400.json
```

Die Versionsangabe lautet auf beiden Seiten `4.3.0-c.6.6.280`. ENGINE_VERSION wird erst in Etappe 14 angehoben.

## Ergebnis auf den 1.070 Zügen

| Kennzahl | vorher | nachher |
|---|---|---|
| Tokens Mittel / Median / p95 / max | 2.318 / 2.260 / 3.054 / 4.278 | 2.318 / 2.260 / 3.054 / 4.278 |
| Züge mit geändertem Block | – | **1** (`user21#13`, +54) |
| verdrängte Pflichtabschnitte (M-P) | 0 | 0 |
| Überlaufzüge | 0 | 0 |
| neu verdrängte Abschnitte | – | keine |
| M-S / M-K außerhalb Kampf / M-E | 100 % / 100 % / 100 % | 100 % / 100 % / 100 % |

**Warum fast nichts sichtbar wird:** Die zehn Replay-Läufe stammen aus der Zeit vor PULSE und haben keinen Fensterwurf. User21 hat 11 Würfe mit genau einem offenen Fenster (Szene, meeting). Dieser Zug trägt jetzt die Spielart-Zeile von 2B; vorher hatte meeting keinen Cue, daher +54 Tokens.

**Hinweis- und Motivzeile (2A, 2C, 2D):**
- Sie werden im Spielerzug gebucht (`outcome.occasions`). Alte Records haben keine, deshalb erscheinen sie auf diesen Zügen nicht. Ihre Kosten lassen sich hier nicht messen.
- Größe je Zeile (`estimateTokens`, Szenarien aus `tests/v4/r281_b2.test.js` und `r281_hint_slot.test.js`):
  - Weltbeleg 47;
  - offene Angelegenheit bis 68 (Text auf 120 Zeichen gekürzt);
  - Person 52;
  - Motivzeile 25–60 (zwei Motive zu je höchstens 80 Zeichen).
- Höchstens zwei Zeilen je Zug, Quellkappe `occasions` 140 Tokens. Klasse K: Der Packer darf sie verdrängen, Pflichtangaben nie.
- Der Test begrenzt jede Zeile auf 90 Tokens.

## Cue-Zeile des Fensters je Art (2B, 2E)

Einmalige Rechnung mit den Produktfunktionen `eventCue`, `playOf` und `estimateTokens` über alle 4.000 Wurfwerte, die ein offenes Fenster haben kann (0,00–39,99). Das kleine Skript liegt nur im Scratchbereich und ist nicht eingecheckt. Rohwerte: [`cue_tokens_vor_nach.json`](cue_tokens_vor_nach.json).

Spalten:
- **vorher:** Cue von `3fc13988`;
- **nachher:** Spielart mit Haltung;
- **mit Ortsmotiv:** zusätzlich ein Ortsmotiv (hier `forest`);
- **2E:** Zusatzsatz im Gespräch.

| Art / Rahmen / Exposition | vorher | nachher | mit Ortsmotiv | 2E |
|---|---:|---:|---:|---:|
| meeting / street / scene | 0 | 54,4 | 69,6 | 31 |
| meeting / wild / scene | 0 | 54,5 | 69,6 | 31 |
| meeting / travel / travel | 0 | 40,5 | 55,5 | – |
| life / street / scene | 0 | 53,9 | 69,3 | 30,9 |
| life / inside / scene | 0 | 53,9 | 69,3 | 30,9 |
| trouble / street / scene | 0 | 52,3 | 67,3 | 31 |
| trouble / inside / scene | 0 | 52,3 | 67,3 | 31 |
| trace / wild / scene | 46,7 | 56 | 71 | 31 |
| trace / travel / travel | 27 | 41,3 | 56,3 | – |
| trace / street / scene | 46,7 | 56 | 71 | 31 |
| trace / dungeon / scene | 46,7 | 55,5 | 70,6 | 31 |
| strange / wild / scene | 0 | 54 | 69,2 | 30,9 |
| strange / travel / travel | 0 | 39,1 | 54,1 | – |
| strange / dungeon / scene | 0 | 53,5 | 68,7 | 30,9 |

Unverändert bleiben obstacle (drei Cues; ihre Reihenfolge entscheidet den Halt einer Etappe) und danger (Sichtbarkeitsregel).

**Lesart:**
- Die Cue-Zeile steht in PLAYER ACTIONS (Quelle `resolved`, P) und fällt nur bei einem offenen Fenster an.
- Für trace ersetzt sie den bisherigen Cue (+9 bzw. +24 mit Ortsmotiv). Für meeting, life, trouble und strange ist sie neu (+52 bis +70). Das liegt im Rahmen von Fachplan B §2.6: Spielart und Haltung ersetzen den heutigen Hinweis von etwa 47 Tokens, der Weltbeleg im Arttext bringt +5–15.
- Die .269-Chance (Kanon §8) öffnet je Wurf draußen 10–40 % der Fenster, im Ort 3–15 %. Der Mittelwert über alle Züge steigt nur in diesem Anteil.

## Nicht gemessen (offen)

- Fachplan B §10, Zeile „Kosten“: echte Host-Requests mit Promptgröße und weggefallenen Abschnitten (H/N). Das braucht einen Hostlauf mit neuen Records; nach Auftrag A3 nicht hier.
- Korpus mit PULSE-Fenstern neuer Records (Hinweis- und Motivzeile in natürlicher Häufigkeit). Ein solcher Korpus existiert noch nicht.
