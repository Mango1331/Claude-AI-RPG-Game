# Bewertung J2 · Fünf Handelsvarianten aus Sicht Engine-Zuverlässigkeit, Komplexität, Wartbarkeit

Stand 16.12.2026. Prüfer J2. Grundlage: Notizen R1–R8, Entwürfe V1–V5 unter `…/trade/design/`, Code A0 `.300 (8a840f39):avereth-engine` (8a840f39, 4.3.0-c.6.6.300).
In A0 und im Doku-Repo wurde nichts geändert (`git status --short` leer). Keine Modell- oder Netzaufrufe.
Die einzigen ausgeführten Skripte sind zwei Offline-Proben aus `probe_V2` (`e4_l14_pre.mjs`, `e1_ledger_probe.mjs`). Beide lesen nur.

Kennzeichnung:
- **[C]** selbst im Code gelesen bzw. Probenausgabe selbst gesehen
- **[N]** aus R1–R8 übernommen
- **[E]** eigene Wertung

Punkteskala 1–5, 5 = am besten fürs Produkt. Bei `modellaufrufe` und `kontext_tokens` heißt 5 = wenigste bzw. kleinste, bei `sonderfaelle` 5 = wenigste, bei `migration_integration` 5 = geringster Aufwand.

---

## 0. Urteil vorab

1. **Keine Variante verhindert die Divergenz zwischen Erzählung und Buch vollständig.** Solange ein Erzählmodell frei schreibt, kann es Preise nennen oder Übergaben erzählen, die das Buch nicht kennt.
   - Strukturell lässt sich nur eines erzwingen: **kein Buchungsfakt entsteht aus Prosa**, und die verbindlichen Zahlen stehen **vor** der Erzählung fest.
   - Dann ist das Buch immer richtig, und der Rest der Divergenz ist ein sichtbarer Erzählfehler statt einer stillen Fehlbuchung.
   - Das schaffen nur **V1** und **V5** (bis auf NSC→Spieler-Geschenke). V2 und V4 behalten einen zweiten Buchungszeitpunkt nach der Extraktion. V3 bucht gerade aus dem Erzählertext (Inline-Tag).
2. **Alle fünf Entwürfe konvergieren auf dieselben drei typisierten Felder:**
   - `owner` am Objekt,
   - `sku`/`goods` am Objekt bzw. an der Zeile,
   - ein Gewerbe-Enum statt Wortlisten für die Händlererkennung.

   Das bestätigt R8 §5 (fehlende typisierte Fakten an drei Stellen). Die Konvergenz ist der belastbarste Befund dieser Runde.
   - `owner` ist zweimal unabhängig geprobt:
     - V2-Patch: 8 Zeilen, `npm test current` 5.017/5.017 grün [C, `probe_V2/e2_full_current.log`];
     - V4-Prototyp: 39 Diff-Zeilen, Stufe K 1.141/1.142, der eine Fehler ist der vorbestehende U28 [C, `probe_V4/out_tierK_v4_owner2.txt`, Diff selbst gezählt].
   - Das sollte variantenunabhängig zuerst kommen.
3. **Die eigentliche Architekturentscheidung ist schmal.** Wer setzt den Preis von Standardware und Standarddiensten, **bevor** erzählt wird? Und darf irgendeine Buchung aus Erzählerprosa entstehen?
   - V1/V5: Engine-Tabelle, keine Prosabuchung.
   - V2: Engine zuerst, Erzähler für den Rest, zweiter Buchungszeitpunkt.
   - V3: Erzähler im Band, Buchung aus Tag.
   - V4: heutiger Weg, aufgeräumt.
4. **Rangfolge aus meinem Blickwinkel:** V1 > V5 > V2 > V4 > V3. V1 und V5 liegen nah beieinander. Ihr Unterschied ist vor allem eine Produktentscheidung: Bleibt der Handelszug voll erzählt, oder wird er zur Quittung mit Händlerstimme? Die Zuverlässigkeit unterscheidet sie kaum.
5. **Empfohlene Pfropfung:**
   - V4-Bausteine (owner, quoteBook, sku/label, Transaktionskopf mit `kind`/`lines`) als Stufe 0,
   - dann V1-Fenster vor der Planung für typisierte Händler,
   - mit der V2-Rückfallregel „NSC-Antworten buchen nie direkt, sie werden ein neuer Vorschlag, dem der Spieler zustimmt“.

   Damit entfällt der zweite Buchungszeitpunkt, ohne Erzählfreiheit für Unikate aufzugeben.

---

## 1. Prüfmaßstab (mein Blickwinkel)

| Frage | Warum sie zählt |
|---|---|
| Entsteht ein Gold- oder Besitzfakt aus Prosa? | Jeder Prosapfad braucht Belegleser. `finance_evidence.js` hat 78 Regex-Literale und 27 `RegExp()` [N R8 §1.13] und ist der Churn-Treiber. |
| Wie viele Buchungszeitpunkte? | Heute drei plus Theke [N R3]. Jeder zusätzliche Zeitpunkt verdoppelt die Revisionsfälle (Spieler- vs. Antwortrecord). |
| Wer liefert Warenidentität und Preis, typisiert oder erschlossen? | B03, B07, L14, I334 und River Blade gehen auf erschlossene Identität bzw. Autorität zurück [N R8 §5]. |
| Welche neuen Klassifikationsschritte eines günstigen Modells entstehen? | Lehre aus der Reiseforschung: „Engpass darf nicht bloß vom Extractor zum Planner wandern“ [N R6 §5.3]. |
| Ist das Kernversprechen offline testbar? | Deterministisch vor der Erzählung heißt mit Planner-Stub testbar. Alles, was an Erzählertreue hängt, ist nur live messbar. |
| Größe des Umbaus und Alles-oder-nichts-Risiko | Lehre F4 [N R6 §5.5]: Fusion bzw. allgemeines Vorabbuchen scheiterte historisch am Umbaurisiko. |
| Bleiben Wortlisten? | ENT-309 (typisiert statt Wortliste). Die .300-Fixes sind überwiegend Wortlisten [N R5]. |

---

## 2. Stichproben der Codebehauptungen

| Behauptung | Variante | Ergebnis |
|---|---|---|
| `openEquipmentStock` mit Tages-ID, Kommentar „consumed stock stays consumed for this day, including replay“ (`items.js:647-668`) | V1 | **bestätigt** [C]. Händlererkennung dort über zwei Regexe auf Ortsname und Rolle (Z. 650, 656). |
| `prepareGeneration` verwendet den Spielerrecord bei gleichem `input_hash` wieder (`host.js:301-313`) | V1, V2 | **bestätigt** [C]. Grundlage aller Vor-Erzählungs-Buchungen. |
| P5: Regenerate bucht nicht doppelt, Edit rechnet neu | V1 | **bestätigt** [C, `out_p5_revision.txt`]: tx [24] → [24] → Edit [48]. |
| P2: L14-Fenster bucht 48, Messer „30 short“ | V1 | **bestätigt, aber eingeschränkt** [C]. Die Probe nutzt einen **gepflanzten** Schmied `npc.v1.glassmere_smith`. Der kritische Schritt, die Händleretablierung vor der Erzählung, ist **nicht** geprobt. |
| L14: Vor der Erzählung idx 8 gibt es keinen Schmied, Eingabe idx 7 „I walk up to the smith in the market …“ | V2 | **bestätigt** [C, `e4_l14_pre.mjs` selbst ausgeführt]. Gilt für alle Engine-zuerst-Varianten. |
| `rules.settlements.trades` hat Gewerbeschlüssel | V1, V2 | **bestätigt**, aber jeder Schlüssel trägt ein `words`-Regex (`content/rules.json:483-492`) [C]. Das ist eine **vierte** Wortliste neben `ROLE_TRADES`, `GEAR_WORDS` und dem `openEquipmentStock`-Regex. Das Enum existiert; heute wird es über Wörter getroffen. |
| 20 `coin.changed`-Emitstellen in 9 Dateien, 12 `transaction.completed` | V2 | **bestätigt** [C, grep]. |
| Kopf = Posten in II-B (E1) | V2 | **bestätigt** [C, Probe selbst ausgeführt]: ivo 8/10, linn 3/3, mara 1/1. Die zwei Ausnahmen sind Beute. Die Probe zeigt aber nur, dass **heutige** Events abbildbar sind, nicht dass die neue Vertragsmaschine funktioniert. |
| `owner`-Patch 8 Zeilen, 5.017/5.017 grün | V2 | **bestätigt** [C, Patch und Log gelesen]. |
| `extractReport` liest `<avereth>` inline, `V4_OUTPUT_LINE` verbietet den Block (`context.js:514`), Test 5: 6/9 ohne Block (`context.js:1665`) | V3 | **bestätigt** [C]. Dazu Audit 126 (`patch_plans_10b/architekturaudit_126/01_CLAUDE_AUDIT.md:355`): „Kein Zurück zu … Inline-Reports: Die GLM-Belege aus Test 5 sprechen dagegen.“ [C] |
| Bandtreffer im Korpus 38/92 (0,6–1,6) bzw. 51/92 (0,5–2,0) | V3 | **bestätigt** [C, `out_p7*.txt`]. Achtung: Die Referenzen sind teils fragwürdig, z. B. „plate armor ref 72“, und die Prosa entstand ohne V3-Preisführer. Es ist eine Basisrate, keine Vorhersage. |
| Prototyp-Urteil asymmetrisch | V3 | **nicht gebaut**. Laut Entwurf meldet der Prototyp beide Seiten als `REFUSED`. |
| Routine verlangt Label = Spielertext (`runtime.js:968-975`) | V4, V5 | **bestätigt** [C, Z. 970: `trade.label === actionInput.text`]. |
| „Projected stock becomes a real offer only together with a successful booking“ (`commands.js:2602ff.`) | V5 | **bestätigt** [C]. |
| Thekensperre `available()` (`counter.js:69-74`) | alle | **bestätigt** [C]. V3 lässt sie bestehen (S14), die anderen beseitigen sie. |
| V4-Prototyp 39 Zeilen, ungegatet, Tier K grün | V4 | **bestätigt** [C, Diff selbst gezählt: 39 Zeilen `<`/`>` in catalog/commands/domain/world]. Die Owner-Regel greift im Prototyp schon ab `rulesetOf >= 2`. |
| V5 Probe D: Bett + Essen −19 Gold, 0 Aufrufe | V5 | **bestätigt, aber eingeschränkt** [C]. Gebucht wird ein **handgebautes** Angebot `offer.test.stay` („Bed for one night 15g“). Belegt ist die Buchungsgrenze, nicht der Dienstkatalog. |
| V5: `finance_evidence` ≈ 680 von 753 Zeilen entfallen, `giftFree` bleibt | V5 | **zweifelhaft** [C]. `giftFree` (`world.js:4104-4175`) ruft `findQuote`, `clauseOf` und `moneyLiteral` aus `finance_evidence.js` (Import `world.js:58`). Diese Helfer und ihre Textwerkzeuge bleiben also. |
| V2: `finance_evidence.js` „entfällt ganz“ | V2 | **widersprüchlich** [C/E]. V2 behält Erzählerverträge mit „prüft Literal im Text“ und NSC-Geschenke mit `said`. Das ist genau die Zitatprüfung dieser Datei. Die „≈ 30 Zeilen über `goldEvidence`“ sind nicht belegt; `goldEvidence` allein hat laut R1 ≈ 125 Zeilen. |

---

## 3. Variante für Variante

### V1 · Engine-Angebot zuerst

**Divergenz strukturell?** Für Standardware und -dienste ja: Fensterpreis und Buchung stehen vor der Erzählung im Spielerrecord. Aus Prosa wird nichts gebucht, außer NSC→PC-Geschenken über `giftFree`. Rest-Divergenz: Der Erzähler missachtet das Fenster. Dann stimmt das Buch, und die Prosa ist sichtbar falsch. V1 nennt das ehrlich.

**Atomarität und Doppelbuchung:**
- Die Buchungsgrenze bleibt unverändert, `bookPurchase`/`bookSale` (P1–P4 mit A0-Code [C]).
- Jede Zeile bucht für sich, mehrere Schritte nicht atomar. Das ist wie heute und kanonkonform (A5).
- Doppelbuchung bei Regenerate ist ausgeschlossen (P5).

**Eigentum, Identität, Revision:**
- `owner` und `sku`/`goods` am Objekt.
- Fenster-ID deterministisch je Tag; Feilschwurf je Spielernachricht.
- Revision ist für den Hauptpfad belegt. Für erst erzählte Händler kommt das Fenster einen Zug später, sauber im nächsten Spielerrecord.

**Sonderfälle und Wortlisten:**
- Fallen weg: Extractor-`offer`/`bid`, `sameArticle`/`sameWant`, PRICES, GEAR MARKET doppelt, `counterQuotes` als zweite Quelle, `GEAR_WORDS`.
- Neu und typisiert: `go{trade}`, `person.trade`-Enum, `haggle`, `curio`, `commission`.
- Bleiben: CLARIFY bei unbekanntem SKU-Namen, `giftFree`, Karten für Unklares.

**Churn-Risiko:**
- Niedrig, weil der Prosa-Preisleser wegfällt.
- Neuer Churn-Herd: die Inhaltstabelle `market.json`. Preispflege ist aber Datenpflege, keine Codepflege.

**Testbarkeit:** hoch. Fenster, Buchung, Feilschen und Revision sind deterministisch und mit Planner-Stub testbar; vier von sechs Experimenten sind schon gelaufen.

**Was mich nicht überzeugt:**
- **Händleretablierung vor der Erzählung (N5)** ist der tragende, aber ungeprüfte Schritt. Die Engine soll auf `go{trade:'smith'}` einen Schmied anlegen. Das widerspricht W9 („Siedlungscharakter erzeugt keine NPCs, Waren oder Preise“) und ist ein neuer Entitätsschöpfer.
  - P2 hat ihn umgangen (gepflanzter Schmied).
  - Ohne ihn kostet jeder neu erzählte Händler einen Zug, und genau im L14-Muster bleibt die Divergenz im Erstzug.
- **Abdeckung:** Rudd I331 3/8 [C, `out_cov.txt`]. Räucheraal, Käse und Salzfleisch wären nicht kaufbar. Das ist Spielgefühl, aber auch Zuverlässigkeit: Der Spieler fragt nach Käse, die Prosa bietet Käse an, die Engine lehnt ab.
- B07 „ohne Migration erledigt“ (P4) gelingt beim Altvertrag nur, weil der kanonische SKU-Name „travel rations“ zufällig dasselbe `headOf` hat wie „rations“. Das ist weiter Namensgleichheit; strukturell sauber ist erst `goods` am Vertrag.
- „Kein neuer Codepfad“ für S16 ist geschönt: Tageshash-Rotation, Regionsfaktor und `curio` sind Code.
- Die Tokenersparnis (−1.150 Extractor, −700 bis −1.100 Planner) ist nicht gemessen (X6 offen).

**Tödliche Schwäche:** Der erste Kontakt mit einem frei erzählten Händler. Entweder die Engine schöpft den Händler (Kanonbruch W9, ungetestet), oder der Erstzug bleibt divergent. Gelingt die Gewerbeklassifikation durch das günstige Modell nicht zuverlässig, steht der Spieler in lebendigen Szenen vor „hier ist nichts zu kaufen“.

### V2 · Vertragsbuch

**Divergenz strukturell?** Teilweise.
- Was die Engine bepreist, steht vorher fest und wird nie überschrieben.
- Für alles andere bleibt der Extractor Vertragsquelle (`deal.offer`/`answer`/`gift`), und es gibt einen **zweiten Buchungszeitpunkt** nach der Extraktion.
- V2 nennt ihn selbst die Bruchstelle. Die Divergenz wird besser protokolliert, nicht verhindert.

**Atomarität:**
- Am stärksten von allen: `settle()` bucht alle zugestimmten Verträge eines Schritts auf einer Kopie, alle oder keinen.
- Kopf = Summe der Posten, vom Fold geprüft.
- Die Invariante „kein `coin.changed` ohne Kopf in derselben Nachricht“ ist ein ausgezeichnetes Test-Orakel.

**Aber:** „Alle oder keiner“ je Ortsschritt steht in Spannung zu A5 („Positionen werden einzeln abgerechnet, ein Teilkauf lässt den Rest bestehen“). Es erzeugt Rückfragen („Zimmer nicht verfügbar; Felle und Seil trotzdem?“), also zusätzliche Spielerzüge.

**Eigentum und Identität:** wie V1 und V4; `owner` per Fold abgeleitet, ohne neues Eventfeld (bewiesen). Die Gegenprobe aus V2 ist wertvoll: `owner` als Eventfeld bricht Tiefenvergleichstests, also ableiten statt anhängen.

**Revision:**
- Zwei Buchungszeitpunkte heißen zwei Revisionsregime: Spielerrecord fest, Antwortrecord je Swipe.
- Das funktioniert heute schon so (V3 P4 zeigt es), aber jedes NSC-Ja ist swipe-abhängig.
- E6 ist offen.

**Sonderfälle:**
- Das Datenmodell beseitigt viele; die Zuordnung 75 + 15 + 41 von 136 ist Wertung.
- Neu kommen hinzu:
  - Korridor 70–130 % für Engine-Artikel,
  - Fragezeichenregel (Trinkgeld vs. Angebot),
  - `links`-Regel gegen das Rückschenken gerade gekaufter Ware,
  - `give` an die Schreiberin als Zustimmung zum Lohnvertrag,
  - zwölf Vertragsarten mit je eigener Wirkung.
- Das ist typisiert, aber ein großes Regelwerk.

**Churn und Wartbarkeit:**
- Das Endbild hat eine Buchungsfunktion, ein Primitiv, eine Invariante. Das ist sehr gut.
- Der Weg dahin ersetzt `offers`, `decisions`, Kartenrouten, `transaction.completed` als eigenständiges Event und alle Engine-Zahler: Gilde, Gruppe, Beute, Kapitulation, Fracht. Das sind auch die Pfade, die heute 13/13 korrekt buchen.
- Das ist das F4-Risiko „alles oder nichts“, das die Reiseforschung ausdrücklich als gescheitert notiert.

**Was mich nicht überzeugt:**
- Netto −2.000 bis −2.900 Zeilen ist die optimistischste und am schwächsten gestützte Schätzung der Runde. `finance_evidence` entfällt nicht ganz (siehe §2). `native_pay` entfällt nur mit N3.
- Ohne N2 (Grundbedarfstabelle) und N6 (Gewerbesitz) ist V2 im Erstkontakt laut eigenem Text „heutige Angebote, umbenannt“.
- „−3 bis −4 k Token je Textzug“ ist nicht gemessen.

**Tödliche Schwäche:** Der zweite Buchungszeitpunkt bleibt ein Extractor-Befund eines günstigen Modells (Antwortzuordnung, E5). Kombiniert mit dem größten Umbau aller Varianten, auch an fehlerfreien Pfaden, ist das maximaler Aufwand für eine Divergenzklasse, die bestehen bleibt. Die eigene Rückfallregel (NSC-Antwort wird nur Vorschlag) ist besser als der Hauptentwurf.

### V3 · Erzähler schlägt vor (Inline-Tag), Engine prüft gegen Band

**Divergenz strukturell?** Umgekehrt gelöst: Das Buch folgt der Prosa, wenn Tag, Prosa und Band übereinstimmen. Sonst wird nicht gebunden.
- Das ersetzt „Prosa 8, Buch 80“ durch „Prosa: verkauft, Buch: nicht gebucht“.
- Beides ist Divergenz. Die zweite Form ist für den Spieler eher schlimmer, weil die erzählte Übergabe nicht im Inventar ankommt (V3 §2.1 nennt das selbst).

**Atomarität:** wie heute, Position für Position nach der Erzählung, mit Reihenfolge Verkauf vor Kauf.

**Revision:**
- Belegt (P4): Swipe ersetzt, Zurück stellt wieder her.
- Neu ist ein **Swipe-Shopping**-Exploit: Weil die Buchung am Antwortrecord hängt, kann der Spieler bis zum günstigsten Preis im Band swipen. V3 nimmt das nach A2 hin.
- Aus meiner Sicht ist das ein Zuverlässigkeitsmangel: Der Preis ist nicht mehr eine Eigenschaft der Welt, sondern des Würfelns mit dem Modell.

**Zustimmung:**
- K5 macht „Ich nehme einen Heiltrank“ zu einer Vorabzustimmung bis zum Bandrand: Referenz 24, Band 13–40.
- Der Spieler zahlt bis 40, ohne den Preis gesehen zu haben.
- Das berührt A9 („vor Bestätigung nichts abbuchen“) und ist im P-Bereich heikel.

**Sonderfälle und Wortlisten:**
- Der Tag-Leser braucht Normalisierung: Strings, Aliase, Groß- und Kleinschreibung, Formatdrift; P3 hat 3 bekannte Korrekturen.
- Der Prosaabgleich braucht wieder einen Zahlenleser in der Prosa, mit Zahlwörtern und Kupfer/Silber-Erkennung. Der Prototyp bindet „copper“ noch als 1 Gold.
- Dazu eine Heuristik gegen doppelte Geschenkerzählung („gleiches Paar in den letzten drei Antworten“).
- Das ist `finance_evidence` in neuer Form, nicht dessen Abschaffung.
- Die Thekensperre bleibt.

**Churn:** hoch. Es entsteht ein neuer Formatvertrag mit dem Erzählmodell, den das Projekt nach Test 5 bewusst verlassen hat. Jeder Modellwechsel verschiebt die Tag-Treue.

**Testbarkeit:** Das Kernversprechen (Tag vorhanden, Prosa = Tag, im Band) ist offline nicht prüfbar, nur mit bezahlten Läufen. Auch die Basisrate spricht dagegen: 41–55 % im Band, 6/9 Antworten ohne Block in Test 5.

**Stärke, die übertragbar ist:**
- Das **asymmetrische Band**: Ein für den Spieler günstiger Preis außerhalb wird abgelehnt, ein ungünstiger braucht ausdrückliche Zustimmung. Das ist ein sauberer, wortlistenfreier Plausibilitätsrahmen für erzählerbepreiste Ware.
- Ebenso „Mechanik nur mit Typ, Typ nur mit Band“ als Grundregel.

**Tödliche Schwäche:** Die Buchung hängt an der Strukturtreue günstiger Erzählmodelle für einen Inline-Block, den Audit 126 und `V4_OUTPUT_LINE` ausdrücklich ausschließen. Bei der gemessenen Basisrate würde rund die Hälfte der Handelszüge in Ablehnung oder Swipe enden. Das widerspricht A2 und V2 (Kanon „günstige Modelle“).

### V4 · Konservative Konsolidierung

**Divergenz strukturell?** Nein, und der Entwurf sagt das ehrlich (§0.5, §8).
- Er macht sie für bekannte Händler selten: `quoteBook` vor der Erzählung, Freitext gleich Theke.
- Er macht sie beim Erstkontakt sichtbar: „River Blade · 80 g (erzählt 8 g)“.
- In II-B hatten 0 von 4 Erzählangeboten vorher eine Projektion (P1). Die Hauptbelegfälle bleiben also offen: L14 Erstbesuch, L77, T88 M198, Kupfer.

**Atomarität und Doppelbuchung:** wie heute. Der Transaktionshelfer `coinTransfer` mit `kind`/`lines` und die Invariante „jedes `coin.changed` hat eine Transaktion im selben Record“ sind die leichte Form der V2-Invariante. Das ist sehr gut übertragbar.

**Eigentum:**
- Prototyp belegt: Tier K grün; B03 wird `pending` mit Übergabe-Conditional statt still frei.
- Die REQUESTS-Form ist weicher als V2s harte Ablehnung. Ich halte sie für besser, weil eine Fehlzuordnung von `owner` dann nur eine Rückfrage kostet.

**Identität:**
- `sku`/`label` beseitigen I334 (Wortüberlappung) und River Blade.
- Aber `skuOf` für Nicht-Ausrüstung (`item/<Normname>`) und `goodsClass` per Regex bei der Erzeugung bleiben Namensurteile. P3: „salt pork in a sealed crock“ und „dried peas“ ergeben „not food“.
- Die Wortliste wird früher und sichtbarer, aber nicht abgeschafft.
- `tradeOf` bündelt die Händlererkennung, bleibt aber wortbasiert, solange kein typisiertes `trade` kommt. Der Entwurf lässt das offen.

**Sonderfälle und Churn:**
- Die B-Gruppe (≈ 700 Zeilen Zustimmungsheuristik), `finance_evidence` (753), Karten und Extractor-Angebotspfad bleiben.
- Netto +50 bis +150 Zeilen.
- Die Churnquelle (Prosa-Preisleser, Wortlisten) bleibt vollständig bestehen.
- Neu kommt das Band ×0,5–×2 hinzu. Bei der gemessenen Basisrate (55 % im Band) würde das Band in vielen Fällen auf den Listenpreis zurückfallen. Das erzeugt die sichtbaren Abweichungshinweise, die A2 vermeiden will. E6 hat genau dieses Abbruchkriterium.

**Testbarkeit:** hoch für das, was gebaut wird; Prototyp vorhanden.

**Tödliche Schwäche:** V4 behandelt Symptome an der richtigen Stelle, lässt aber die Ursache stehen: Preis, Ware und Händler entstehen beim Erstkontakt weiter in der Erzählung. Die Codebasis bleibt bei ≈ 7.000 Zeilen mit Prosa-Belegleser, und der Churn auf Handelsdateien (2/25/33/42 Commits Sep–Dez) setzt sich fort. Als Endzustand löst V4 den Forschungsauftrag nicht; als Stufe 0 ist es das beste Angebot der Runde.

### V5 · Handel als Spielmodus

**Divergenz strukturell?** Am weitesten von allen.
- Es gibt einen Preis (Engine), einen Buchungszeitpunkt (vor der Erzählung), atomar je Gegenpartei.
- In reinen Handelszügen läuft kein Extractor; der Erzähler spricht nur Quittungsfakten.
- Es bleibt der „ungehorsame Erzähler“, der trotzdem Preise oder Waren nennt. Der Kurzmodus mit ≈ 150 Token macht das seltener als in V1.

**Atomarität:** Korb je Gegenpartei atomar, Gegenparteien unabhängig, Teilerfolg sichtbar auf der Quittung. Das ist näher an A5 als V2s „alle oder keiner“.

**Eigentum, Identität, Revision:**
- `owner`, `sku`, `goods` am Objekt.
- Feilschwurf als reine Funktion von (Seed, Händler, Ware, Tag), also swipe- und editfest (Prototyp E [C]).
- Revisionen der Routine sind schon getestet (`stage_trade_routine`); der Kurzmodus ist ungetestet.

**Sonderfälle:** wenige und typisiert. Neu sind Blindgrenze, Temperament-Hash, Kuriosum-Wochenbudget, `venue:`-Gegenpartei, Ticket, Anfertigung und Mahlzeitwirkung. Keine Wortliste.

**Churn:** Am niedrigsten im Code, weil der Prosa-Preisleser, die Kartenrouten und der klassische HUD-Handel wegfallen. Neuer Churn-Herd ist der Content-Katalog, also Daten.

**Was mich nicht überzeugt:**
- „Die L14-Divergenz entfällt, weil der Narrator keine Preisliste mehr verfasst“ setzt voraus, dass der Erzähler das Verbot befolgt. Beim Erstkontakt mit einem frei erzählten Schmied gibt es noch keinen Archetyp. Ivo s331 (8 erzählte Zeilen) zeigt, dass günstige Erzähler dann Preislisten schreiben. Ergebnis: Prosa-Preisliste ohne Buchbarkeit, „handelt nicht“. Härter als V1.
- `finance_evidence` ≈ −680 ist überzeichnet (siehe §2: `giftFree` braucht `findQuote`/`clauseOf`/`moneyLiteral`).
- Der **Kurzmodus** ist ein neuer Laufzeitzweig, der den Extractor überspringt. Die Klassifikation „reiner Handelszug“ trifft der Planner. Irrt er, gehen Weltfakten des Zugs verloren: neue NSC, Gerüchte, Haltung. Das ist ein neues stilles Fehlerbild außerhalb des Handels.
- Direkte Zahlung ohne Karte, „NSC kann bezahltes Geld nicht ablehnen“. Eine als Zahlung gelesene Frage ist eine P-Fehlbuchung, deren Rückweg nur Edit ist. Das teilen V1/N6, V2/N3, V4/N1 und V3/K4; bei V5 kommt die fehlende Ablehnungsmöglichkeit hinzu.
- Probe D belegt die Buchungsgrenze mit einem handgebauten Dienstangebot, nicht den Dienstkatalog.
- Der Kanonbruch ist der größte: U0–U4, vor allem U2 gegen ENT-481 „narrative Besonderheiten bewahren“, die ausdrückliche Nutzerformulierung.

**Tödliche Schwäche:** Die Erzähl-Katalog-Grenze. Alles, was die Prosa an Händlern, Waren, Sonderpreisen oder Gefälligkeiten erfindet und nicht im Katalog steht, wird ein sichtbarer „Prosa verspricht, Engine lehnt ab“-Bruch. Dazu kommt der bewusste Verlust erzählerischer Handelsfreiheit, die der Nutzer in ENT-481 ausdrücklich schützen wollte. Zuverlässig ja, aber womöglich ein anderes Spiel als gewünscht.

---

## 4. Szenarienmatrix aus Zuverlässigkeitssicht

Legende:
- **G** = strukturell gelöst, Buch und Inventar stimmen ohne Modelltreue.
- **B** = bedingt gelöst, hängt an einer Klassifikation oder an Erzähltreue.
- **O** = bleibt offen bzw. wie heute.

| S | V1 | V2 | V3 | V4 | V5 |
|---|---|---|---|---|---|
| S1 Heiltrank Freitext | G, wenn Planner Zeilen-ID setzt (P1; „Heiltrank“ ohne ID ergibt sonst WANTS) | G bei Händler mit `trade` | B: Tag-Treue; implizite Zustimmung bis Bandrand 40 | G bei bekannter Alchemistin (Prototyp), sonst O | G mit Archetyp, 2 Aufrufe |
| S2 SUPPLY | G über `goods` (Altvertrag nur per `headOf`-Zufall) | G mit N2, sonst B (Extractor-Klasse) | B: Typwahl des Erzählers | B: `goods` per Regex bei Erzeugung (Pökelfleisch fällt durch) | G |
| S3 Verkauf | G, Teilmengen brauchen `units` (P3b) | G für bekannte Käufer; Erzählgebot 37 nicht erfasst, Prosa ≠ Buch | B: 37/42 nur offen, mit Zustimmung verkauft für 42 | G für bekannte Käufer; T88 M198 erzählte Zahlung bleibt `overreach` | G (Probe C) |
| S4 L14 | B: Händleretablierung (N5) ungetestet | B: N6, sonst ein Zug Divergenz | B: Preisführer; ohne 0/4 | O beim Erstbesuch, sichtbar statt still | B: Erstkontakt ohne Archetyp ergibt „handelt nicht“ |
| S5 Feilschen | G (Wurf, P6), Händlerangebot ohne Spielergebot wirkungslos | B: zweiter Buchungszeitpunkt (E5) | B: Tag ≤ Grenze bucht nach Erzählung | O wie heute, B-Gruppe bleibt | G (Wurf), kein inhaltliches Gegenangebot |
| S6 Gasthaus/L77 | G mit Diensttabelle, wenn der Planner `buy{meal}` setzt | G mit N2, sonst O | B: Zweizug ohne stehende Zeilen | O (L77 bleibt `overreach`) | G (Dienstkatalog; Probe nur Grenze) |
| S7 Trinkgeld/Kupfer | G mit N6; Kupfer verschwindet nur bei `trainer`-Fenster | G mit N3; Frage vs. Zahlung per Fragezeichen | B: Metallerkennung fehlt noch | B mit N1; Kupfer bleibt Modellfehler | G, aber NSC kann nicht ablehnen |
| S8 Questlohn | G (unverändert) | G, aber unnötiger Umbau eines 13/13-Pfads | G; Lohn-`give` im selben Zug wird verworfen | G (unverändert) | G (unverändert) |
| S9 Geschenk | G PC→NSC; NSC→PC bleibt Prosabeleg | B: NSC-Gabe nach Extraktion | B: Doppelerzählungs-Heuristik | O wie heute + `owner` | G symmetrisch; NSC→PC bleibt Prosabeleg |
| S10 Kombination | B: 6 Planner-Schritte für ein günstiges Modell | G atomar netto; „alle oder keiner“ erzwingt Rückfrage | B: Tag muss alle 3 tragen | B: Zimmer ohne Wirtzeile pending | G Korb je Gegenpartei |
| S11 Abbruch | G, keine Sperre | G | O: Sperre bleibt | G, Sperre fällt | G |
| S12 Besitz | G (`owner`) | G (geprobt) | G (`owner`) | G (geprobt, REQUESTS) | G (`owner`) |
| S13 Unikat/Anfertigung | B: ein Zug Verzögerung, Seltenheitsformel | G: Erzählervertrag + `due`-Posten | B: kreativ ohne Mechanik | B: Andockpunkt, nicht gebaut | B: nur Händler mit `curio`-Slot |
| S14 UI/Freitext | G identisch | G für stehende Verträge | B: Sperre, Tag-Zeilen | G für bekannte Händler | G identisch |
| S15 Revision | G (P5) | B: zwei Regime, E6 offen | G (P4) + Swipe-Shopping | B: E4 offen (Kauf auf weggeswipte Zeile) | G Routine; Kurzmodus ungetestet |
| S16 Erweiterung | G Inhalt | G Posten/SKU | B: Referenz je Warengruppe, keine Region | O (Erzähler) | G Inhalt |
| **Summe G/B/O** | **13/3/0** | **12/4/0** | **3/12/1** | **6/5/5** | **14/2/0** |

Zur Zählung:
- Die Summen sind Zählungen meiner Einordnung, keine Messung.
- Die richtige Zeilenwahl des Planners ist für alle Freitextvarianten gemeinsame Voraussetzung (Kernfrage 1). Sie zählt deshalb nicht als B.
- Ebenso zählen ausstehende Nutzerentscheidungen (N2, N6 …) nicht als B, sondern sind in der Zelle genannt.
- Ergebnis: V1, V5 und mit Abstand V2 buchen fast alle Pflichtszenarien ohne Erzähl- oder Extraktortreue richtig. V3 hängt fast überall an ihr, V4 lässt ein Drittel offen.
- V2 bekommt die vielen G nur mit N2 und N6. Ohne sie fallen S1, S2, S4 und S6 auf B bzw. O.

---

## 5. Punkte

| Kriterium | V1 | V2 | V3 | V4 | V5 |
|---|---:|---:|---:|---:|---:|
| zuverlaessigkeit_buchungen | 4 | 4 | 2 | 3 | 5 |
| komplexitaet_wartbarkeit | 4 | 3 | 2 | 2 | 4 |
| sonderfaelle | 4 | 3 | 2 | 2 | 4 |
| modellaufrufe | 4 | 3 | 3 | 3 | 5 |
| kontext_tokens | 4 | 3 | 3 | 2 | 5 |
| geschwindigkeit | 4 | 3 | 3 | 3 | 5 |
| spielerkomfort | 4 | 4 | 2 | 3 | 3 |
| erzaehlerische_freiheit | 2 | 4 | 5 | 4 | 1 |
| erweiterbarkeit | 5 | 5 | 3 | 2 | 4 |
| ui_freitext_zusammenspiel | 5 | 4 | 3 | 4 | 5 |
| migration_integration | 3 | 1 | 3 | 5 | 2 |

Gewichtung (in der Begründung, nicht in den Punkten):
- Mein Blickwinkel gewichtet Zuverlässigkeit, Wartbarkeit, Sonderfälle und Testbarkeit doppelt.
- Ein P-Fehler bei Geld oder Besitz lässt sich nicht mit billigeren Aufrufen verrechnen (R6 §5.2).
- Daraus ergibt sich die Rangfolge V1 > V5 > V2 > V4 > V3.
- V5 hätte bei reiner Addition knapp die höchste Summe. Ich setze V1 trotzdem davor, aus drei Gründen:
  - V5 braucht zusätzlich den Kurzmodus-Laufzeitzweig mit Extractor-Überspringen. Das ist ein neues stilles Fehlerbild außerhalb des Handels.
  - V5 reagiert auf jede Lücke im Erstkontakt härter („handelt nicht“).
  - V5 bricht die ausdrückliche Nutzerformulierung von ENT-481. Ein Architekturgewinn, der die Produktvorgabe verfehlt, ist kein Wartbarkeitsgewinn.

---

## 6. Beste Übernahmen zwischen den Varianten (Pfropfungen)

1. **`owner` als Fold-Ableitung ohne neues Eventfeld** (V2-Patch, 8 Zeilen) mit **REQUESTS statt harter Ablehnung** (V4-Prototyp). Variantenunabhängig zuerst. Danach E2 auf dem Korpus: falscher Schutz bei Begutachtung, Reparatur, Gruppenverwahrung.
2. **Transaktionskopf als Invariante** (V2) in der leichten Form `coinTransfer` + `transaction.completed {kind, lines, via}` (V4). Dazu der Prüfer „kein `coin.changed` ohne Kopf im selben Record“ in `tools/replay/mechanical_invariants.mjs`. Das gibt das Test-Orakel ohne den V2-Umbau.
3. **Eine Preisprojektion für alle Leser** (V4 `quoteBook`) mit **Freitext-Materialisierung projizierter Zeilen** (V4-Prototyp). Schließt S1/S3/S14 für bekannte Händler sofort und ist die Vorstufe des V1-Fensters.
4. **Fenster vor der Planung mit Tages-ID im Spielerrecord** (V1). Verallgemeinert `openEquipmentStock` und zieht es vor den Planner; bisher läuft es nach der Erzählung, `world.js:3388`. Löst D6 und das „Bestand erst nach der Erzählung“-Problem.
5. **Gewerbe-Enum statt Wortlisten** (V1/V5 `person.trade`, V2 `go{trade}`). Die Schlüssel existieren schon in `rules.settlements.trades`; es fallen deren `words`-Regexe weg, dazu `ROLE_TRADES`, `GEAR_WORDS` und das Ortsregex in `openEquipmentStock`.
6. **`goods` am Objekt aus der Zeile, kein Namensurteil bei der Prüfung** (V2 E3, 7/7). Einzeilig in `goodsWhy`.
7. **V2-Rückfallregel:** NSC-Antworten (Zusage, Gegenangebot) buchen nie direkt, sie werden ein neuer Vorschlag mit ID, dem der Spieler zustimmt. Damit entfällt der zweite Buchungszeitpunkt in V2 und V4. Kosten: ein Zug je Verhandlung, nur bei erzählerbepreister Ware.
8. **Asymmetrisches Band für erzählerbepreiste Ware** (V3): Spielergünstig außerhalb wird abgelehnt, spielerungünstig braucht ausdrückliche Zustimmung. Das ist ein sauberer Rahmen, wo die Engine keinen Katalogpreis hat und der Erzähler weiter frei bepreisen soll (Unikate, Sonderdienste). Lesen weiter über den Extractor, **nicht** über einen Inline-Tag.
9. **Feilschen als deterministischer Wurf je (Händler, Ware, Tag)** (V5/V1, P6 auf 39.360 Fällen ohne Verletzung) für Katalogware, plus erzählte Gegenangebote über Regel 7 für Nicht-Katalogware.
10. **BOOKED/NOT BOOKED je Befehl im Erzählerkontext** (V4) und **Quittungsmodus** (V5) als Erzählervertrag. Billig, generisch, senkt die Rest-Divergenz.
11. **Korb je Gegenpartei atomar, Teilerfolg sichtbar** (V5) statt „alle oder keiner“ je Ortsschritt (V2).
12. **`venue:`-Gegenpartei** (V5) für Schankfenster, Anleger und Tor. Beantwortet die offene Schalterfrage C2-286.
13. **Anfertigung als Vertrag mit fälligem Posten** (V2 `leg.due`) bzw. Objekt mit `holder:smith, owner:pc, ready_at` (V4). Mit `owner` braucht es keine neue Buchungsart.

**Daraus folgender Vorschlag für eine Hybridlinie (Wertung):**
- **Stufe 0:** 1 + 2 + 3 + 6, entspricht V4 ohne Band.
- **Stufe 1:** 4 + 5, das V1-Fenster für typisierte Händler, mit einer kleinen, vom Nutzer einzeln freigegebenen Tabelle für Grundwaren und Dienste.
- **Stufe 2:** 7 + 8 + 9 für alles außerhalb des Katalogs.
- Ob der Handelszug danach voll erzählt bleibt (V1) oder zum Quittungsmodus wird (V5), legt man dem Nutzer als eigene Entscheidung vor. Mechanisch ist es dieselbe Architektur.

---

## 7. Kernfragen, die nur ein Experiment klären kann

1. **Planner-Abbildung auf geschlossene Zeilen:** Wählt ein günstiger Planner bei sichtbarem Katalog die richtige Zeilen-ID, SKU und Menge?
   - Prüffälle: „Heiltrank“, „River Blade“, „das Jagdmesser“, „zwei von drei Federn“, „drei Rationen“.
   - Gilt für V1, V2, V4 und V5.
   - Schwelle ≥ 95 %. Eine falsche Zeile ist ein P-Fehler.
2. **Händlerklassifikation beim Erstkontakt:**
   - Setzen Planner (`go{trade}`) bzw. Extractor (`person.trade`) das Gewerbe-Enum zuverlässig, z. B. bei L14 „walk up to the smith“, Rudd & Sons, Gildenschreiberin, Wirt?
   - Wie viele II-B-Handelsabsichten hätten damit vor der Erzählung einen Händler?
   - Entscheidet über V1/V5 gegenüber V4.
3. **Erzähltreue bei vorgegebenen Zahlen:**
   - Wie oft nennt ein günstiger Erzähler trotz Fenster, Quittung oder BOOKED-Zeile einen anderen Preis, erzählt eine ungebuchte Übergabe oder bietet Nicht-Katalogware an?
   - Getrennt nach vollem Erzählzug (V1) und Quittungsmodus (V5).
   - Davon hängt ab, ob „sichtbarer Erzählfehler statt Fehlbuchung“ spielbar ist.
4. **Katalogabdeckung und Verlustempfinden:**
   - Welcher Anteil erzählter Standardwaren und -dienste in II-B und User30–33 deckt eine kleine Tabelle mit 25–40 Einträgen? V1-Demo 20/25, Rudd 3/8.
   - Und empfindet der Nutzer die nicht kaufbaren Farbwaren als Verlust? Das ist nur im Spieltest beantwortbar.
5. **`owner`-Semantik ohne falschen Schutz:**
   - Auf den 88 `object.moved` des Batch-Korpus und den Originalen: Wie oft entsteht Eigentum beim NSC, wo keines gemeint war (Begutachtung, Reparatur, Zeigen, Gefährtenverwahrung)?
   - Hält REQUESTS diese Fälle klein?
6. **Direkte Zahlung ohne Karte:** Wie oft liest der Planner eine Frage oder ein Angebot („One gold for this afternoon?“) als Zahlung? Das bestimmt, ob N1/N3/N6/U3 ohne Karte P-sicher ist.
7. **Zweiter Buchungszeitpunkt (nur, wenn er bleibt):**
   - Ordnet der Extractor NSC-Antworten in ≥ 90 % genau einem offenen Vorschlag zu (V2 E5)?
   - Wenn nicht, gilt Regel 7 aus §6 verbindlich.
8. **Spielgefühl Feilschen:** Fühlt sich ein deterministischer Wurf mit Erzählstimme besser an als erzähltes Verhandeln mit Band? Nur ein Nutzertest kann das beantworten.
9. **Kurzmodus (nur V5):** Welcher Anteil der als „reiner Handel“ klassifizierten Züge enthält Weltfakten, die ohne Extractor verloren gingen?
10. **Inline-Tag (nur V3):** Tag vorhanden ≥ 95 %, Prosa = Tag ≥ 98 %, im Band ≥ 90 % auf dem Zielmodell. Die Basisrate (41–55 % im Band, 6/9 ohne Block) spricht dagegen; ohne bezahlten Lauf ist V3 nicht freizugeben.
