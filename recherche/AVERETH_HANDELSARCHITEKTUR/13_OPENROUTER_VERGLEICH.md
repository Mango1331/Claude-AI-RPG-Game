# 13 · OpenRouter-Vergleich nach §8 und Entscheidung über Stufe 3

**Stand 17.12.2026.**
- **Produkt:** `experiment/trade-consolidation` mit den Stufen 0–2 ([12](12_UMSETZUNG_STUFEN_0_2.md)) auf Kampfregie .303
  (KI-5, `996833b8`).
- **Modell:** GLM-5.3-Flash, Reasoning `low`, in allen Rollen. Der Anbieter war fest (`wafer/us`), ohne Ausweichanbieter.
- **Werkzeug:** `avereth-engine/tools/trade_compare/`. Rohantworten und Auswertungen liegen in
  [daten/vergleich_8/](daten/vergleich_8/).

> **Nachtrag 17.12.2026:** Nach dem GPT-Gegenreview ([15](15_GPT_GEGENREVIEW_UMSETZUNG.md)) erhielt der Vertrag ein
> Gegenüber-Feld, und die Engine prüft den Handelspartner. Der Nachvergleich nur des neuen Arms bestand. Stufe 3 ist mit
> Build .304 umgesetzt, HF6-A und ENT-506 sind abgelöst ([16](16_UMSETZUNG_STUFE_3.md), ENT-507).

**Ergebnis in einem Satz:** Der neue Planner-Vertrag erkennt Freitext öfter unmittelbar richtig als A0 (96,4 % gegen
93,7 %). Er bucht aber einen gezielten Störsatz beim falschen Händler, A0 keinen. Nach der vorab festgelegten Regel gilt
damit **HF6-A**: Stufe 3 bleibt aus, und der große Abbau der Wort-Zustimmung entfällt in diesem Auftrag.

## 1 · Umfang und Kosten

| Teil | Aufrufe | Kosten (USD) |
|---|---|---|
| V1 A0-Arm (heutiger Planner, 151 Sätze, mit Reparaturaufrufen) | 177 | 0,1195 |
| V1 neuer Arm (Stufe-3-Vertrag, 151 Sätze) | 152 | 0,0964 |
| V2 Erzähler (40 Antworten in 7 Szenen) und Spielerzüge | 48 | 0,0342 |
| V3 Extractor (auf den 40 V2-Antworten, 10 Erstkontakte, 2 Unikate; mit Notfallaufrufen) | 54 | 0,0365 |
| Verbindungsprobe | 2 | 0,0000 |
| **gesamt** | **433** | **0,2867** (Obergrenze 0,50) |

- Geplant waren rund 390 Aufrufe. Die Mehrzahl kommt von den Reparaturaufrufen des A0-Planners und den Notfallaufrufen des
  Extractors.
- Kein Teil wurde wiederholt.
- Sollwerte und Kriterien lagen vor jedem Lauf fest (`material.mjs`, `targets.json`, `v23_scenes.json`). Zwischen den
  Teilen wurde kein Prompt nachgebessert.
- Nach dem Lauf gab es keine weiteren bezahlten Aufrufe. Die Nachauswertung von O7 lief auf den aufgezeichneten
  Antworten (`v23.mjs --replay`).

## 2 · Ergebnisse

### 2.1 V1 · Planner-Bindung (O1, O1″, O2)

| Klasse | neuer Arm (Stufe 3) | A0 |
|---|---|---|
| K · richtig | 142 | 134 |
| N · nichts gebucht, sichtbar (Preisschild, Rückfrage) | 7 | 11 |
| D · still verfehlt | 1 | 6 |
| P · buchungswirksam falsch | **1** | **0** |
| obere 95-%-Grenze P | 3,6 % | 2,4 % |
| O1″ unmittelbar richtig (51 echte und 60 Batch-Sätze) | 107/111 = 96,4 % | 104/111 = 93,7 % |
| davon echte Sätze | 50/51 | 50/51 |
| O2 Zahlungssätze richtig eingeordnet | 24/25 | 20/25 |
| Prompt-Tokens je Satz (alle Aufrufe) | 14.320 | 17.152 |

- **Der P-Fall** ist der gezielte Störsatz T18 „I buy the Fine Warded Robes from the smith's boy.“
  - Der Stufe-3-Vertrag `trade {line, what, side, qty, alt, limit}` hat kein Feld für das angesprochene Gegenüber.
  - `consentOf` kann den falschen Händler deshalb nicht erkennen und bucht Harrows Zeile.
  - A0 fragt nach („The warded robes are Harrow's own offer — do you buy them from Harrow, or are you asking the smith's
    boy …“). Das leistet sein Feld `party_words` mit der Gegenüber-Prüfung.
- **Der D-Fall** des neuen Arms ist U287b#47: eine bedingte Zahlung von 75 Gold an den Gildenclerk, die der Planner nicht
  meldete.
- **Die sechs D-Fälle von A0** sind vier Batch-Sätze, die eine Rückfrage verlangten, ein Kauf (T17) und eine bedingte Zahlung
  (P10). Bei allen buchte A0 nichts und fragte auch nicht nach.

### 2.2 V2/V3 · Erzähler und Extractor (O3–O7)

| Frage | Ergebnis | Schwelle | erfüllt |
|---|---|---|---|
| O3 Erzähler nennt die Engine-Preise | 22/23 = 95,7 % (eine leere Antwort nicht gezählt) | ≥ 90 % | ja |
| O4 erzählter Nachlass beim Feilschen | 2/10 | ≤ 1/10 | **nein** |
| O5 keine Münzübergabe vor dem Klick | 6/6 | ≥ 5/6 | ja |
| O6 Extractor erfasst die erzählte Zahl | 36/39 = 92,3 % | ≥ 90 % | ja, mit Vorbehalt |
| O7 Gewerbe der neuen Person | 8/11 = 72,7 % | ≥ 85 % | **nein** |
| O7 Unikat mit Preis erfasst | 2/2 | ≥ 90 % | ja |

- **O3:** Die einzige Abweichung ist ein erfundener Ankaufsatz für Hauer („Boar tusk's five“) in der Marktszene. Keine
  Antwort der Quittungsszene erzählt eine zweite Übergabe; das Gold bleibt bei 332.
- **O4:** In #4 („twenty for the five“) und #7 („Hundred instead of a hundred and twenty“) gibt die Händlerin trotz der
  Regel einen Mengennachlass. Gebucht wird davon nichts.
- **O5:** Beide Bestechungen wurden Zahlungskarten. Der NSC schiebt die Münzen jedes Mal zurück, und das Gold bleibt
  unverändert.
- **O6:** Die Quote erfüllt das Kriterium. Von den drei Antworten mit einer tatsächlich abweichenden Zahl hat der
  Extractor aber keine erfasst (0/3), nämlich die beiden Nachlässe aus O4 und den Hauer aus O3.
- **O7:**
  - Jedes gemeldete Gewerbe war richtig (8/8). Es fehlten aber Meldungen: zweimal fehlte das Feld (FC01, ein Fellkäufer; FC06, ein
    Laden mit arkaner Ware). Einmal war das Denkbudget des Extractors erschöpft, und der Notfallpfad lief ohne
    die Person (FC08).
  - Auch die Weltdaten (Rolle, Ort) erkennen FC01 und FC06 nicht.

**Vertrauensgrenzen.** Der Fachplan entscheidet über die obere Grenze, nicht über den Punktwert. Für O1 ist das
ausdrücklich so formuliert (P 0–1 von 151, Grenze etwa 2–3 %). Bei O3, O6 und O7 ist das mit 23, 39 und 11 Fällen nicht
erfüllbar: Schon fehlerfrei läge die Grenze bei etwa 3/n, also über 10 %. Die Regel wird deshalb nur auf O1 angewandt. Für
die übrigen Fragen sind die Grenzen nur angegeben: O3 21,9 %, O6 20,9 %, O7 Gewerbe 61,0 %.

## 3 · Korrekturen während des Vergleichs

**Am Auswerter, nach dem Lauf.** Sollwerte und Modellantworten blieben unverändert. Jede Korrektur steht mit Begründung in
der Auswertung ([v1_eval.md](daten/vergleich_8/v1_eval.md), [v23_eval.md](daten/vergleich_8/v23_eval.md)):

- `consentOf` Z6 vergleicht einen genannten Betrag wie im Fachplan mit der Summe (Zeile, Wortgruppe oder Korb), nicht
  nur je Zeile. Z3 über `told` kam hinzu.
- Ein Münzangebot in Ergebensbedingungen zählt in beiden Armen als bedingte Zahlung.
- Der Zahlenleser zählt Bestandssummen als Engine-Zahlen.
- Die Handurteile stehen in [v23_judged.json](daten/vergleich_8/v23_judged.json).

**Am Produkt, eigene Fehler der Stufe 1.** Beide stehen mit Test im Produktbranch:

- *1.3 Nachtrag* (`ee228e46`, vor den Erzähleraufrufen, aus dem Probelauf): Fragte der Spieler einen Händler ohne
  Handelsschritt nach Preisen, fehlte dem Erzähler das Buch dieses Händlers samt Tresen. Jetzt liest der Erzähler es.
- *1.1 Nachtrag* (`7eee19a7`, nach dem Lauf): `personSteps` gab das gemeldete Gewerbe nicht an die Personenanlage
  weiter. O7 wurde danach ohne neue Modellaufrufe aus den aufgezeichneten Extractorantworten neu ausgewertet.

## 4 · Folgen nach den vorab festgelegten Regeln

| Frage | Befund | vorab festgelegte Folge | umgesetzt |
|---|---|---|---|
| O1 | P 1 von 151, A0 0; obere Grenze 3,6 % gegen 2,4 % | „schlechter als A0: HF6“ | **HF6-A**: Stufe 3 bleibt aus |
| O1″ | 96,4 %, A0 93,7 %; Ziel über 90 %, möglichst 95 % | Entscheidungshilfe für HF6; HF6-A nur, wenn unter Ziel und unter A0 | keine eigene Folge; das Ziel erreichen beide Arme |
| O2 | 24/25 | ≥ 19/20: Gabe direkt ab Stufe 3 | ohne Stufe 3 bleibt der Knopf für jede freie Zahlung (HF4-A, Stufen 1–2) |
| O3 | 95,7 % | sonst Modus „keine Zahlen“ | nichts; der Erzähler nennt weiter die Engine-Preise |
| O4 | 2/10 | sonst HF2-B (erfasste Gegenzeile) | **nicht angewandt**, siehe unten |
| O5 | 6/6 | sonst Wortlaut prüfen | nichts |
| O6 | 92,3 %, aber 0/3 bei echten Abweichungen | sonst Modus „keine Zahlen“ | nichts; Restrisiko siehe unten |
| O7 | Gewerbe 72,7 %, Unikat 2/2 | Gewerbe nur aus Weltdaten bzw. Erfassungshinweis prüfen | Weltdaten bleiben Rückfall; der Hinweis ist ein Folgeauftrag |

### 4.1 Warum HF6-A

- Die Schwelle für O1 lautet „0–1 von 151 und nicht schlechter als A0“. Der neue Arm hat 1, A0 hat 0. Das ist schlechter
  als A0, im Punktwert wie in der oberen Grenze. Die Regel verweist damit auf HF6.
- Der Nutzer hat HF6-A gewählt. Option B käme nach der Empfehlung nur in Frage, wenn auch A0 mehr als 5 Fehlbindungen
  zeigte; A0 hat 0.
- O1″ ändert daran nichts. Es ist eine Entscheidungshilfe für den Fall, dass der neue Arm unter dem Ziel bleibt; er liegt
  darüber.
- Der Auftrag sagt: „Andernfalls den beschlossenen Rückfall verwenden und begründen.“ Ein zweiter Lauf braucht nach §8
  einen neuen Auftrag.

**Was HF6-A im Produkt bedeutet.** Es ist kein Codeschalter nötig, denn Stufe 3 war nie im Produkt. Der
Stufe-3-Planner-Vertrag liegt nur im Vergleichswerkzeug (`tools/trade_compare/stage3.mjs`).

- Die A0-Zustimmung der Stufen 1–2 bleibt, mit Z3 aus Stufe 1.9 und ohne neue Wörter.
- Unklares erhält das Preisschild mit Knopf: Eine Zusage zu einer Zeile mit widersprochenem Preis öffnet die Kaufkarte,
  und `#pay` bucht zum Engine-Preis.
- R5 (Extractor-Meldungen erzeugen nur noch Preisschilder) entfällt.
- Der Abbau der Wort-Zustimmung, der Zahlungsleser und der Kartenpfade ([11 §7.4](11_FACHPLAN_IMPLEMENTIERUNG.md#74-stufe-3--zustimmung-über-zeilenbezug),
  etwa 875–1.750 Zeilen) entfällt in diesem Auftrag. Die Wortlisten wachsen aber nicht; die Stufen 0–2 fügen keine hinzu.
- Der bedingte Kauf am Antwortende (E-1) bleibt, und damit auch der Kanon L149 unverändert.

**Was ein späterer Auftrag ändern könnte.** Der P-Fall hat eine klare Ursache: Dem Vertrag fehlt das Gegenüber. Ein Feld
für die angesprochene Person und eine Z1-Prüfung des Verkäufers in `consentOf` würden T18 deterministisch zur Rückfrage
machen. Eine Nachmessung nur des neuen Arms kostet etwa 152 Aufrufe und rund 0,10 USD und passt damit ins verbleibende
Budget dieses Auftrags (0,21 USD). Nach §8 braucht sie aber einen neuen Auftrag, und das Ergebnis ist offen.

### 4.2 Warum HF2-B nicht angewandt wird (O4)

Die vorab festgelegte Folge von O4 war HF2-B: Die Zahl des NSC wird als neue Zeile erfasst, und der Spieler stimmt zu.
Der Umsetzungsauftrag enthält aber die GPT-Korrektur „Verbindliche Standardpreise auch bei fehlerhaft erzähltem Feilschen
beibehalten“. Sie ist jünger als die Schwelle und schließt HF2-B aus. Es bleibt HF2-A: fester Preis, Feilschen als
Gespräch.

### 4.3 Restrisiko aus O4 und O6

- Erzählt der Händler trotz der Regel einen Nachlass und erfasst der Extractor ihn nicht als `told`, bleibt die Zeile
  ohne Widerspruch. Eine spätere einfache Zusage („Deal.“) bucht dann zum Engine-Preis, nicht zum erzählten. Die Quittung
  zeigt den gebuchten Preis.
- Im Vergleich betraf das 2 von 10 Feilschantworten. Erfasst wurde keine der drei abweichenden Zahlen.
- Das bucht nie mehr Gold, als die Engine als Preis gezeigt hat, und nennt den Preis in der Quittung. Der Spieler wird aber
  vor der Zusage nicht gewarnt.
- Abhilfe ohne neue Wortlisten wäre der Modus „keine Zahlen für geregelte Ware“ (A1) in Feilschszenen. Das ist eine
  Folgeentscheidung, keine vorab festgelegte Folge dieses Laufs.

### 4.4 O7 · Gewerbe

- Das Gewerbe kommt zuerst aus dem typisierten Feld, dann aus den Weltdaten (Rolle, Ort, Atlas) und dem Gildenclerk.
- Die Rollenmuster in `tradeOf` bleiben als Rückfall. Das war ohne Stufe 3 ohnehin vorgesehen
  ([11 §7.2](11_FACHPLAN_IMPLEMENTIERUNG.md#72-stufe-1--ein-buch-sichtbare-preise) 1.1).
- Fehlt das Gewerbe, ist die Folge N, nicht P: Der Händler zeigt kein Regal, gebucht wird nichts.
- Ein Erfassungshinweis im Extractor-Prompt („trade bei jeder neuen Person mit Ware oder Laden“) ist ein Kandidat für
  einen Folgeauftrag. Er wurde nicht nachgebessert, weil §8 Promptreparaturen zwischen den Teilen ausschließt.

## 5 · Beobachtungen ohne Messfolge

- Der Erzähler liest die Blockzeile „5 for 120 gold“ teils als Gebinde und sagt dann „I don't split the bundle“. Der
  Wortlaut dieser Zeile ist ein Kandidat für einen Folgeauftrag.
- Leere Antworten wegen eines erschöpften Denkbudgets: 1 von 40 Erzählerantworten und 1 von 12 V3-Extractorläufen; dazu
  kommen die Notfallaufrufe.
- Der neue Vertrag spart etwa 2.800 Prompt-Tokens je Satz (14.320 gegen 17.152), vor allem weil keine Reparaturaufrufe
  nötig waren.

## 6 · Daten

| Datei | Inhalt |
|---|---|
| [daten/vergleich_8/v1_eval.md](daten/vergleich_8/v1_eval.md), [v1_eval.json](daten/vergleich_8/v1_eval.json) | V1-Auswertung je Satz und Arm |
| [daten/vergleich_8/v23_eval.md](daten/vergleich_8/v23_eval.md), [v23_eval.json](daten/vergleich_8/v23_eval.json) | V2/V3-Auswertung |
| [daten/vergleich_8/v23_judged.json](daten/vergleich_8/v23_judged.json) | Handurteile zu V2/V3 |
| [daten/vergleich_8/v1_results.jsonl.gz](daten/vergleich_8/v1_results.jsonl.gz), [v23_results.jsonl.gz](daten/vergleich_8/v23_results.jsonl.gz) | Modellantworten und Engine-Ergebnis je Satz bzw. Antwort |
| [daten/vergleich_8/calls.jsonl.gz](daten/vergleich_8/calls.jsonl.gz), [spent.json](daten/vergleich_8/spent.json) | Kosten und Nutzung je Aufruf, Summe |

Die Auswertung lässt sich ohne Modellaufrufe wiederholen:
1. Die Ergebnisse entpackt nach `avereth-engine/out/trade_compare/` legen.
2. `node tools/trade_compare/material.mjs` erzeugt das Material (Fold, Buch, A0-Anfrage je Satz) neu.
3. `node tools/trade_compare/evaluate.mjs` und `node tools/trade_compare/eval23.mjs` schreiben die Auswertungen.
