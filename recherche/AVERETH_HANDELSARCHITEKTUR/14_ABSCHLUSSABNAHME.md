# 14 · Abschlussabnahme der Stufen 0–2 und Vorlagen zur Freigabe

**Stand 17.12.2026.**
- **Kandidat:** `experiment/trade-consolidation` @ `e9929a83` mit den Stufen 0–2 ([12](12_UMSETZUNG_STUFEN_0_2.md)). Stufe 3 bleibt
  nach HF6-A aus ([13](13_OPENROUTER_VERGLEICH.md)). Nach der Abnahme ist der Kandidat als Fast-Forward in den Produktbranch
  `experiment/211-openrouter-helper-single-runner` übernommen.
- **Ausgangsbuild:** `91cd56d1`, die Kampfregie .303 aus KI-5 mit den angenommenen Kampf-Replay-Abweichungen. Die
  Fehlermenge dieses Builds ist die Basis (Fachplan §9.6).

> **Nachtrag 17.12.2026:** Die offenen Punkte aus §5 sind in [16](16_UMSETZUNG_STUFE_3.md) entschieden und umgesetzt:
> - Die Replay-Annahmen sind nach Prüfung der Korrekturfolgen nur für die 15 unveränderten Fälle eingetragen; die
>   übrigen bleiben offen ([17](17_TESTANPASSUNGSBEDARF.md)).
> - Die elf Richtpreise sind freigegeben.
> - Stufe 3 ist umgesetzt.
> - Build .304.
>
> Der Gewerbe-Hinweis (O7) und die Gebinde am Tresen sind in HU-06 enthalten.

## 1 · Technische Abnahme

Die Abnahme lief einmal am Kandidaten: das Release-Profil (`core`, `ui`, `replay`, `host`, Replay-Check und Modern-Korpus)
und die isolierte SillyTavern-Probe.

| Prüfung | Kandidat | KI-5-Basis | Bewertung |
|---|---|---|---|
| Core | 4.235 Tests, 12 Fehler | 12 Fehler, dieselben Namen | bestanden: keine neue Fehlstelle; alle 12 liegen außerhalb des Handels (Reise, Ort, PULSE, Quest, Kontext) |
| UI | 518/518 | – | bestanden |
| Host | 8/8 | – | bestanden |
| Replay-Klasse | 429 Tests, 11 Fehler | 10 Fehler | Der zusätzliche Fehler war TAKE-01 #28, eine Folge der Preisautorität. Der Test ist angepasst und besteht ([12 §3](12_UMSETZUNG_STUFEN_0_2.md#3--tests)); die übrigen 10 sind dieselben wie auf KI-5 |
| Replay-Check gegen die Referenz | 530 abweichend, 186 angenommen, 344 offen | 433 abweichend, 186 angenommen, 247 offen | 97 neue Abweichungen, alle Handel, siehe §2 |
| Modern-Korpus | 256 offen | 241 offen, 15 angenommen | 15 Einträge werden offen (Extractor-Vertrag), siehe §2.3 |
| SillyTavern, `campaign_current` | 77/77 | – | bestanden |
| SillyTavern, `stage` | 54/55 | 54/55, dieselbe Meldung | keine neue Fehlstelle; siehe unten |
| SillyTavern, `hud_matrix` | 98/98 | – | bestanden |

**Bühnenprobe.** Die eine fehlende Prüfung ist `noUnexpectedBrowserError`. SillyTavern 1.19.1 meldet beim Klick auf
„Stop“ während des Streamings „signal is aborted without reason“ (`StreamingProcessor.onStopStreaming`). Die Probe
lässt dort nur die Meldung „Clicked stop button“ zu. Die Prüfung `stop` selbst besteht. Einmal auf dem Ausgangsbuild KI-5
(`996833b8`) wiederholt, zeigt dieselbe Probe denselben Fehler (54/55). Er gehört damit zur Basis und wurde als
unabhängiger Altfehler nicht repariert. Bericht: [daten/smoke_st_isolated.md](daten/smoke_st_isolated.md).

Die Replay-Klasse enthält auch den Test „four quick runs match apart from accepted records“. Er schlägt schon auf KI-5
fehl, weil dort 247 Abweichungen offen sind. Mit dem Handel steigt die Zahl der offenen Abweichungen; sie sind in §2 einzeln
belegt.

## 2 · Replay-Abweichungen

### 2.1 Batch-Korpus

Der Vergleich lief Fall für Fall gegen KI-5 (`replay.mjs --check`, beide Stände mit derselben Referenz). Ergebnis:
- 114 Fälle unterscheiden sich vom KI-5-Ergebnis.
- 97 davon waren auf KI-5 referenzgleich und weichen jetzt ab.
- 17 waren schon auf KI-5 offen und ändern sich.
- Keiner der 186 angenommenen Kampffälle ist betroffen.

Ursachen der 97 neuen Abweichungen:

| Ursache | Fälle | Kategorie | was sich ändert |
|---|---|---|---|
| KH-AUTH | 44 | protocol | Der Zug hält seinen Handelspartner (`outcome.auth.trade`), an einer freien Zahlungskarte steht die optionale Antwort `card` (`expected_keys`). Buchung, Welt und Text bleiben gleich |
| KH-WARE | 34 | mechanical | Gekaufte Objekte tragen `ware {key, line, seller}`, verkaufte ihren Käufer (`object.moved sold_to`), Angebotszeilen ihren Schlüssel. Mengen, Preise und Gold bleiben gleich |
| KH-TOLD | 13 | semantic | Eine erzählte Zahl für Ware mit Engine-Preis wird `told`; es gilt der Engine-Preis, mit Preisschild statt „PRICE CONFIRMED“. Beispiele: b19-mage#142 Trank 40 → 24; b17-warrior#134 Verkauf 40 → 48 (Engine-Ankauf) |
| KH-ANKAUF | 4 | semantic | Ein Verkaufswunsch ohne Preis wird die Ankaufszeile der Engine (Preisschild); der Gildenclerk kauft Monsterressourcen |
| KH-AMPLE | 1 | semantic | Das offene Regal bleibt stehen (`ample`) und legt keinen weiteren Satz derselben Waffen an |
| KH-HINT | 1 | semantic | b17-mage#177: `auth.trade` nennt den Partner der gebuchten Behandlung; der optionale Hinweis zu einer anderen Person entfällt |

- Die 78 Fälle der Kategorien `mechanical` und `protocol` wurden einzeln geprüft. Sie unterscheiden sich nur in den
  genannten Feldern.
- Die 19 semantischen Fälle sind gewollte Folgen der Stufen 1.2–1.5 nach HF1-A, HF2-A und GPT-Korrektur 4. Jeder hat
  Fingerabdruck und Begründung.
- Unter den 17 schon offenen Fällen ist b16-rogue-sale#79: Der Verkauf bucht jetzt zum Engine-Ankauf (42) statt zum
  bedingten erzählten Preis (17).

### 2.2 Vorschlag zur Annahme

Die 97 Fälle stehen als Vorschlag in [daten/replay_annahmen_vorschlag.json](daten/replay_annahmen_vorschlag.json). Jeder
Fall hat Fingerabdruck, Kategorie, Ursache und Begründung, im Format von `tests/replay/reference/accepted.json`. Dazu
kommt die Liste der 17 geänderten offenen Fälle.

Die Referenz selbst ist **nicht geändert**. Den Eintrag in `accepted.json` hat die Sitzung nicht ausgeführt: Er ist eine
Referenzänderung, und die braucht nach dem Auftrag eine ausdrückliche Freigabe. Vorbild ist die Annahme der
Kampfabweichungen nach N3 a ([ENT-503](../../ideenregister/REGISTER.md#ent-503)): gezielte Annahme je Fall, kein Rebase.

### 2.3 Modern-Korpus

- Mit dem Handel sind 256 Einträge offen, auf KI-5 241 offen und 15 angenommen.
- 169 Einträge ändern sich gegenüber KI-5:
  - 15 waren auf KI-5 angenommen. Sie unterscheiden sich nur in den Prompts der Extraktion, also im neuen Vertrag
    `delta-2.4-trade`.
  - 154 waren schon offen.
- Kein Eintrag, der auf KI-5 referenzgleich war, wird offen.
- Wie bei ENT-503 bleiben diese Einträge offen, bis die Referenz ausdrücklich abgelöst wird.

## 3 · Richtpreise zur Balancing-Durchsicht

Nach HF3-A schlägt die Implementierung Werte aus vorhandenen Daten vor. Die Tabelle ist ausgeliefert, aber **nicht
freigegeben** (`content/prices.json`, `approved: false`). Ohne Freigabe gilt wie bisher der erzählte Preis.

**Wie die Werte wirken, wenn sie freigegeben sind:**
- Ein Dienst, dessen Art der Extractor schon typisiert meldet (`lodging`, `meal`, `bath`, `laundry`, `healing`), bekommt
  den Richtpreis als Engine-Preis. Ebenso eine Grundware mit genau dem Katalognamen (Einzahl oder Mehrzahl).
- Nennt die Erzählung einen anderen Betrag, gilt der Richtpreis. Der erzählte Betrag wird `told`, und das Preisschild
  erscheint, zum Beispiel: „PREISSCHILD — Wren · supper · 3 Gold (erzählt: 2 Gold; es gilt der Engine-Preis)“.
- Eine Zusage im Folgezug bucht dann nicht sofort; sie bekommt eine Preisschildkarte, deren Knopf zum Richtpreis bucht.
  Nennt der Spieler den Richtpreis selbst oder kauft er am Tresen oder im HUD, bucht der Zug sofort.
- Werte lassen sich ohne Codeänderung anpassen.

**Grundlage:** der Median der erfassten Erzählerpreise je Einheit aus dem Korpus der Forschung
([daten/corpus_prices.json](daten/corpus_prices.json), 144 Zeilen, Builds .29x) und die nie freigegebene DEMO-Tabelle des
Prototyps.

| Schlüssel | Vorschlag | Korpus (Median, n, Spanne) | DEMO | Anmerkung |
|---|---|---|---|---|
| Unterkunft (Bett oder Zimmer, eine Nacht) | **7 Gold** | 7 · n 18 · 1–15 (Quartile 2 / 8,5) | 3 | Schlafplatz und Zimmer zusammen; „Bett mit Abendessen“ lag bei 20 (n 5) |
| Mahlzeit | **3 Gold** | 3 · n 13 · 1–4 | 2 | Frühstück meist 1, Abendessen 2–4 |
| Bad | **2 Gold** | 2 · n 3 · 1–5 | 1 | |
| Wäsche | **1 Gold** | – | – | ohne Korpusbeleg, wie der billigste Dienst |
| Wundversorgung | **6 Gold** | 6 · n 7 · 2–30 | 4 | starke Streuung nach Schwere |
| Fackel | **1 Gold** | Kerze 1 | 1 | |
| Seil | **2 Gold** | – | 2 | DEMO: fünfzig Fuß |
| Reiseration | **1 Gold** | Zwieback 1 je Tagesration · n 2 | 1 | |
| Lampenöl | **2 Gold** | 2 (ein Krug) · n 1 | 1 | |
| Schlafrolle | **3 Gold** | – | 3 | im Fachplan „Decke“ |
| Wasserschlauch | **2 Gold** | 2 · n 1 | 2 | |

**Nicht in der Tabelle.** Der Fachplan schlug 15–40 Einträge mit Abstufungen vor; aktiv sind 11. Für die Abstufungen gibt
es im Extractor-Vertrag kein typisiertes Feld. Sie ließen sich nur über Wortlesung unterscheiden, und neue Wortlisten
schließt der Auftrag aus. Die Folge der einen Stufe je Dienst: Nach der Freigabe kostet ein erzähltes „Eckzimmer für 12“
7 Gold, ebenso ein Heuboden. Das Preisschild macht jede Abweichung sichtbar.

| Abstufung | Wert, falls ein typisiertes Feld kommt | Beleg |
|---|---|---|
| Schlafplatz (Heuboden, Gemeinschaftsbett) | 2 | Korpus 1–2 |
| Zimmer gut | 12 | Korpus 10–15 |
| Mahlzeit gut | 4 | Korpus 4 |
| Getränk (Ale) | 1 | Korpus 1 · n 3 |
| Stall, Eintritt, Botengang, einfache Reparatur | offen | Reparatur und Schleifen im Korpus 1–8 |
| Unterricht (je Nachmittag) | offen | kein Korpusbeleg; Unterricht hat eigene Prüfungen |
| Fähre | – | zurückgestellt bis zur Reisearchitektur (H22) |

**Für dieselbe Durchsicht, nicht geändert:**
- **Rüstung gegen Waffe:** Rüstung kostet weit weniger als eine Waffe derselben Qualität. Schwere Rüstung kostet
  48/64/72/88/104 Gold von crude bis exceptional, leichte Rüstung 32/48/56/72/88, Schilde 40/56/64/72/88, Waffen
  48/80/140/260/480.
- **Tränke:** Heiltrank 24, Manatrank 20, Stärkungstrank 15 (Katalogwerte). Im Korpus wurde ein Heiltrank einmal für 40
  erzählt.
- **Faktoren:** Effektaufschlag, Gewerbe- und Regionalfaktor sind vorbereitet und neutral. Wer sie setzt, sollte den
  GEAR-MARKET-Text zugleich anpassen, denn er nennt die Grundpreise ohne Faktoren.

**Optionen:**
- A: die Werte wie vorgeschlagen freigeben (`approved: true`);
- B: einzelne Werte ändern, dann freigeben;
- C: die Tabelle vorerst aus lassen (heutiger Stand).

## 4 · Was der Spieler nach dem Update merkt

- **Am Händler** steht nach seiner Antwort der Engine-Preis. Nennt der Händler einen anderen Betrag, zeigt das Preisschild
  den gültigen Preis. Ein „Deal.“ zu diesem anderen Betrag bucht nicht, sondern bietet einen Knopf zum Engine-Preis an.
- **Beute** verkauft sich zu festen Ankaufswerten (75 % Monsterressourcen, 50 % sonst). Der Gildenclerk kauft
  Monsterressourcen.
- **Das Regal** steht nach dem Ausverkauf sofort wieder da. Eine erzählte Ware verdrängt es nicht mehr.
- **Ein Klick** im klassischen Handels-HUD oder auf der Bühne bucht sofort mit einer Quittung, ohne erzählten Zug. Der
  nächste erzählte Zug weiß davon und bucht nichts doppelt.
- **Verkauftes** lässt sich nicht mehr gratis zurücknehmen. Gibt der Käufer es zurück oder schenkt es, gehört es wieder dem
  Spieler.
- **Eine abgelehnte Zahlung** schließt ihre Karte; es bleibt kein Knopf, der doch zahlt.
- **Freitext** bucht weiter wie heute, meist als Zusage zu einem stehenden Angebot (HF6-A).
- **Neue Kampagne:** Der Extractor-Vertrag ist neu (`delta-2.4-trade`).

## 5 · Offene Nutzerentscheidungen und Folgeaufträge

1. **Replay-Annahmen:** die 97 Handelsabweichungen aus §2.2 gezielt in `tests/replay/reference/accepted.json` eintragen
   (wie N3 a, kein Rebase). Mit dieser Annahme gehört der Build die Nummer `.304` (Manifest, Paket, `ENGINE_VERSION`,
   Patchnote), weil `accepted.json` die Engine-Angabe trägt.
2. **Richtpreise:** A, B oder C aus §3, dazu der Hinweis zu Rüstung und Waffe.
3. **Optionaler Folgeauftrag Stufe 3:** Gegenüber-Feld im Stufe-3-Vertrag und Z1-Prüfung des Verkäufers, danach eine
   Nachmessung nur des neuen Arms (etwa 152 Aufrufe, rund 0,10 USD). Bei Erfolg folgen Stufe 3 und ihr Abbau.
4. **Kleinere Kandidaten** für spätere Aufträge, ohne Messfolge aus diesem Lauf:
   - ein Erfassungshinweis für das Gewerbe neuer Personen (O7);
   - der Wortlaut der Blockzeile „5 for 120 gold“, den der Erzähler teils als Gebinde liest;
   - der Modus „keine Zahlen“ in Feilschszenen, falls das Restrisiko aus O4/O6 im Spiel stört
     ([13 §4.3](13_OPENROUTER_VERGLEICH.md#43-restrisiko-aus-o4-und-o6)).

Ausrüstungsmechanik und Handwerksintegration bleiben separate Folgeaufträge.
