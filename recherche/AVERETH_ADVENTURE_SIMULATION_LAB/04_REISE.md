# 04 · Etappe 3: Reise auf dem gemeinsamen Zustand

Stand 18.12.2026 · Commit `5ef916bd` auf [`experiment/adventure-simulation-lab`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/experiment/adventure-simulation-lab/avereth-engine/tools/sim/travel) · Grundlage: [Reise-Fachplan](../AVERETH_REISESIMULATION/01_FACHPLAN.md) §3 und §5 · **Werkzeug, keine Produktfreigabe**

## Funktionsumfang

`journey(abenteurer, {to, prefer, travel, danger, deadlineMinute})` reist auf dem echten Zustand des Abenteurers. Das Reiselabor liefert weiterhin Planwerte (`simulate`). `journey` ergänzt die gebuchten Folgen, die der Fachplan in §5 vorsieht.

| Schritt | Engine-Funktion | Laboranteil |
|---|---|---|
| Plan | `travelPlan` auf seinem Wissen | Unbekannte Ziele erhalten eine synthetische Meldung (`place.updated` → `reported`). Ein fester Startort je Fall wird ohne Zeit gesetzt. |
| PULSE | `roadPulse` ab dem bisherigen Fortschritt | Die Entscheidung wird als `pulse.rolled` gebucht und verbraucht nur die Fenster der tatsächlich gereisten Minuten. |
| Zeit | `travelTimeEvents` | Nur gereiste Minuten. MP und STA der Reisenden erholen sich, HP nicht. Am Halt wird die Passage mitgeführt (`passageAt`). |
| Gefahr | `fight()` auf dem Spielzugpfad (Etappe 2) | Die Gegner wählt im Produkt die Erzählung. Hier gilt eine gekennzeichnete Tabelle je Wegart (`road-foes`). Das Level folgt der Content-Regel `level_selection` oder als Variante dem PC-Level. |
| Hindernis | – | Verzögerung von 30 Minuten (`obstacle-delay`, Laborannahme). |
| Entscheidung am Halt | Rast als `recoveryEvents` plus Zeit | Nach Profil: Umkehr nach Flucht oder unter `turnBackAt` ohne Trank, sonst Rast unter `restBelow`, sonst weiter. |
| Weiter, Umkehr | `travelPlan` aus der gespeicherten Passage | Rest des Weges oder Rückweg, beide von der Engine berechnet. Zurückbleibende Gegner verlassen die Szene. |
| Ankunft | `arrivalEvents` | Bewegung samt Gefährten, Passage geschlossen. |
| Frist | – | Ankunft, Puffer, verspätet. |

**Varianten** laufen über den Profilplaner des Reiselabors (`atlas.mjs`, `profiles.mjs`) auf demselben Zustand und sind als `travel-profile` markiert:
- Pferd, Kutsche, Hirsch und andere Bodenreittiere.
- AGI-Tempo zu Fuß; die Gruppe geht im Tempo ihres langsamsten Mitglieds.

Wasser und Luft brauchen ausdrücklich gerichtete Verbindungen und bleiben beim Planwert des Reiselabors.

Jedes Ergebnis nennt seine Laborannahmen und ist ohne Annahmen `product`, sonst `lab`.

## Prüfungen gegen den Fachplan

| Fachplanforderung | Ergebnis |
|---|---|
| Zeitbilanz §5: Halt plus Rest ergibt die Planzeit, Kampf und Rast zählen getrennt | Erfüllt. Beispiel: 745 + 335 = 1080 Reiseminuten, dazu Kampf 1 min und Rast getrennt. Bei drei Halten: 3 + 159 + 865 + 53 = 1080. |
| Umkehr §3: nur der gereiste Teil zurück | Erfüllt. Rückweg gleich Hinweg, auch über mehrere Halte (161 + 369 + 529 hin = 223 + 461 + 375 zurück = 1059). |
| PULSE §3: nur verbrauchte Prüfungen | Erfüllt. Nach der Ankunft ist kein Straßenfenster offen. Die Fehlserie führt die Engine. |
| Regeneration §3: nur gereiste Minuten, MP und STA | Erfüllt. HP steigen nur durch Rast. |
| Ressourcen durchgehend, kein Auffüllen vor Kämpfen | Erfüllt. Der Kampf übernimmt HP, Tränke und Gefährten des Abenteurers. |
| Fahrzeug ohne passende Kante | Erfüllt. Pferd und Kutsche nach Blackgate: kein Weg, da es nur Überlandschätzungen ohne Fahrspalte gibt. Auf der Straße nach Asterhall braucht das Pferd 35 statt 70 Minuten. |

## Funktionsnachweis

Lauf: Krieger L5 mit 2 Heiltränken ab Glassmere, Frist 1500 Minuten, 12 Seeds je Zelle. Je Profil zwei Strecken (Straße, Überland) und Varianten. 180 Reisen in 1,1 s.

**Nachgerechnet mit Commit `8efc87aa`.** Bis dahin griff bei einem Reisehalt nur der erste Gegner einer Gruppe an (Fehler im Spielzugpfad des Labors, siehe [03](03_KAMPF.md#kreuzprobe)). Jetzt eröffnet jeder Gegner einzeln wie im Produkt. Die Reisen mit Content-Gegnern ändern sich kaum, weil dort meist ein einzelnes Tier steht. Bei Gegnern auf PC-Level rasten die Profile länger und kommen öfter zu spät; `draufgänger` stirbt in der Hälfte der Reisen.

| Strecke · Variante | Profil | angekommen | Tod | Minuten (Median) | Halte / Kämpfe | Rast h | verspätet |
|---|---|---|---|---|---|---|---|
| Asterhall, Straße, zu Fuß (70 min) | alle drei | 100 % | 0 % | 70 | 0–0,1 | 0 | 0 % |
| Asterhall, Straße, Pferd | alle drei | 100 % | 0 % | 35 | 0 | 0 | 0 % |
| Blackgate, Überland (1245 min) | `natürlich` | 100 % | 0 % | 1277 | 2,6 / 2,0 | 2,1 | 25 % |
| | `vorsichtig` | 100 % | 0 % | 1276 | 1,5 / 1,0 | 1,0 | 17 % |
| | `draufgänger` | 100 % | 0 % | 1262 | 2,0 / 1,4 | 0 | 0 % |
| Blackgate, AGI-Tempo (1115 min) | `natürlich` | 100 % | 0 % | 1147 | 2,1 / 1,4 | 2,2 | 17 % |
| Blackgate, Gegner auf PC-Level (Variante) | `natürlich` | 58 % | 42 % | 1261 | 1,5 / 1,0 | 2,7 | 83 % |
| | `vorsichtig` | 92 % | 8 % | 1426 | 1,8 / 1,3 | 4,3 | 42 % |
| | `draufgänger` | 50 % | 50 % | 1132 | 1,3 / 1,1 | 1,1 | 58 % |

„Verspätet“ zählt jede Reise, die nicht vor der Frist ankommt, Tod eingeschlossen.

In einer gezielten Probe kehrten 4 von 40 Reisen um (Krieger L6 `vorsichtig` ohne Trank, Gegner auf PC-Level).

**Befund:** Die Profile unterscheiden sich wie vorgesehen. `vorsichtig` rastet mehr und stirbt bei harten Gegnern seltener (8 % gegen 42 bis 50 %), kommt dafür später an. `draufgänger` rastet nicht und hält bei Content-Gegnern die Frist immer ein.

## Änderung an der Kampfheuristik

Die Fluchtregel aus Etappe 2 verlangte, dass die Gegner „mehr als drei Treffer“ entfernt sind. Selbst `vorsichtig` floh damit praktisch nie, und eine Umkehr nach Flucht kam nicht vor. Neu gilt: Unter der Fluchtschwelle des Profils und ohne Trank flieht er, wenn er das Rennen verliert, also mehr Züge zum Sieg braucht, als er bei der eingehenden Schadenserwartung übersteht.

Die Kreuzprobe bleibt ohne Abweichung. Die F/E-Baseline in [03](03_KAMPF.md) ist nachgeführt.

## Bedienung und Testumfang

Im Verzeichnis `avereth-engine`:

```bash
node tools/sim/cli.mjs run tools/sim/configs/e3_journeys.json --workers auto
```

```bash
node --test tools/sim/travel/journey.test.mjs
```

Fallschlüssel siehe `tools/sim/README.md`, Abschnitt „Reise“.

**Werkzeugtest `journey.test.mjs`: 5/5 grün.**
- Zeitbilanz mit Halt.
- Umkehr: Rückweg gleich Hinweg, Passage geschlossen.
- PULSE-Fenster verbraucht; keine HP durch Reisen.
- Varianten markiert, Produktreise bleibt `product`.
- Runner-Aufgabe.

**Gesamttest aller Laborwerkzeuge: 25/25.** Kreuzprobe Kampf nach der Heuristikänderung (5 Profile × 5 Kategorien × 8 Seeds): ohne Abweichung.

## Grenzen

- Die Gegner einer Gefahr sind eine Laborannahme. Die Content-Regel `level_selection` setzt für Siedlungsnähe und gewöhnliche Wildnis Level 1–3. Für höhere PC-Level wirken diese Gegner kaum, deshalb gibt es die Variante „PC-Level“.
- Bevölkerungen der Regionen sind zu Kampagnenbeginn leer und werden erst durch die Erzählung gebucht. Die Tabelle ersetzt sie.
- Hindernisse sind nur eine Verzögerung. Umwege und andere Lösungen sind Sache der Erzählung.
- Fahrpreise bucht diese Etappe nicht. Die Kasse für Fahrten (`bookPurchase`) folgt mit Etappe 4, zusammen mit Einkauf und Preisen.
- Wasser- und Luftreisen gibt es nur als Planwert des Reiselabors.
- Gefährten reisen mit und gehen in das Tempo ein. Anwerben und Reittierbesitz sind nicht abgebildet.

## Nächster Schritt

Etappe 4 (Wirtschaft W1): Einkauf und Preise auf dem Zustand (`coinMove`, Gegenstände, Ausrüstung), Markt und Strategien aus dem Wirtschaftslabor, Fahrpreise, Todespolitik (Rücksprung oder Ende), statistischer Kampf nur als gekennzeichneter Schnellmodus.
