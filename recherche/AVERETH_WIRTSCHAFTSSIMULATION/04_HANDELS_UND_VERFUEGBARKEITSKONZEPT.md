# 04 · Handels- und Verfügbarkeitskonzept

**Status (18.12.2026):** Die Richtungen U1–U13 sind nach dem GPT-Gegenreview übernommen ([05 §8](05_FACHPLAN.md#8-nutzerentscheidungen), [06](06_STELLUNGNAHME_GPT_REVIEW.md)). Nichts davon ist im Produkt umgesetzt. Preise, Takte und Anteile sind Kandidaten, keine Festlegung. Simulationszahlen stammen, wo nicht anders vermerkt, vom Prototyp vor der Korrektur. Korrigierte Werte aus der kleinen Teilmenge stehen dabei ([Gegenproben](daten/checks/CHECKS.md)).

**Leitlinie: einfach und innerhalb der bestehenden Handelsarchitektur.**
- Jede Erweiterung ist ein Angebot im bestehenden Angebotsbuch, mit Engine-Preis und Engine-Buchung (§13).
- Jedes Angebot hat eine stabile Identität: Kampagne, Ort oder Händler, Periode.
- Klasse und Rang des Spielers bestimmen, was er nutzen und kaufen darf. Den Bestand erzeugen sie nicht.

[← Übersicht](README.md) · [01 Bestand](01_BESTAND_UND_BEFUNDE.md) · [03 Simulation](03_SIMULATION_UND_EXPERIMENTE.md) · [05 Fachplan](05_FACHPLAN.md)

## 1. Ziel und Grundsätze

**Ziel:**
- Spieler sollen Ausrüstung als lohnende, planbare Investition erleben. Heute kaufen sie fast nichts ([01 B1](01_BESTAND_UND_BEFUNDE.md#7-befunde)).
- Gute Ware soll Orten, Regionen und Gelegenheiten zugeordnet sein, sodass Reisen, Aufträge und seltene Funde einen Grund haben.
- Das Gold soll in freiwillige, sinnvolle Käufe fließen statt sich anzuhäufen.

**Grundsätze:**

| Nr. | Grundsatz | Quelle |
|---|---|---|
| G1 | **Alles bleibt im Angebotsbuch.** Jede Handelsform erzeugt gewöhnliche Angebote mit Engine-Schlüssel und Preis über `priceOf`. Gekauft wird über die bestehende Zustimmung. Es gibt keinen zweiten Transaktionsweg und keine zweite Handelsengine. | Handelsarchitektur Stufe 3, Diskussion |
| G2 | **Rotation statt Lager.** Welche Ware ein Händler führt, ist eine reine Funktion aus Kampagnen-Seed, Ort, Händler und Periode, wie der heutige Tagesschlüssel. Es gibt keine Lagerbuchhaltung und keine endlichen Bestände außer Einzelstücken. | ENT-23, ENT-64 |
| G3 | **Vier getrennte Achsen:** Rang, Qualität, Effekt, Einzigartigkeit. Jede Achse hat eigene Verfügbarkeitsregeln. Ein Unikat ist nicht automatisch außergewöhnlich und nicht automatisch Auktionsware. | Diskussion |
| G4 | **Keine neue LLM-Pflicht.** Der Erzähler darf Händler beschreiben. Sortiment, Preis, Lieferstand und Gebote führt die Engine. | Diskussion |
| G5 | **Freiwillig.** Keine Pflichtkäufe, kein Verschleiß, keine Reparatur, keine Zwangssenke, keine Skalierung am Vermögen. | ENT-109, HANDEL-09 |
| G6 | **Sichtbar.** Ein Angebot, das der Spieler nicht findet, existiert für ihn nicht. Jede Stadt zeigt ihre Händler und deren bekannte Angebote ohne neue Erzählung. | B1, HANDEL-02 |
| G7 | **Rangfest.** Alle Regeln sind über Rangtabellen formuliert, nicht über F/E-Sonderfälle, damit D–S ohne Umbau folgen. | HANDEL-09, PROG-13/14 |

## 2. Ortsstufen: Grundsortiment

| Stufe | Atlas | Ausrüstung (eigener Rang) | Qualität | Rotation | Sonst |
|---|---|---|---|---|---|
| **Dorf** | 65 Dörfer | Grundarten der örtlichen Tradition (WELT-25), sonst einfache Waffe und leichte Rüstung | roh, gewöhnlich | dauerhaft | Grundversorgung (Essen, Unterkunft, Heilkräuter, einfache Tränke); **Fundstück** (§5) |
| **Kleinstadt** | Atlasstädte ohne Hauptstadtrang, kleinere Hälfte nach Dienstzahl | **alle Grundarten**: Waffen, Fokus, schwere und leichte Rüstung, Schild | gewöhnlich, fein | dauerhaft | Gilde, Heiler, Tränke; Fundstück |
| **Stadt** | übrige Atlasstädte | alle Grundarten | fein, überragend | wöchentliche Auswahl: nicht jede Grundart in jeder Qualität gleichzeitig | Spezialisten mit Meisterstück; **Auftragsarbeit** (§4); Reisehändler-Halt |
| **Hauptstadt** | 8 Adels- bzw. Hauptstädte | alle Grundarten | fein bis außergewöhnlich | wöchentlich | Auftragsarbeit mit Effektwahl; **Auktion** (§6); Skill-Steine |
| **Regionalbörse** | je Reich eine Stadt mit passendem Dienstprofil (§3) | Spezialgrundarten der Region | überragend, außergewöhnlich (eigener Rang, §7) | wöchentlich | Effektwahl aus dem Regionalpool; Regionalfaktor < 1 |

**Kernpunkte:**
- **Alle Standard-Grundarten ab der Kleinstadt (U6).** Das schließt die Sortimentslücke für Magier und Schurken (B3).
  - Erster Lauf: LE am F-Ende 1,00 → 1,83, erster Kauf L9 → L7 ([03 E2](03_SIMULATION_UND_EXPERIMENTE.md#e2-strategien-und-sortimentsvarianten)).
  - Korrigierte Teilmenge: 1,42 → 1,61, erster Kauf L8 → L7. Die Richtung hält, der Abstand ist kleiner.
- **Das Grundsortiment bleibt in größeren Städten.** Stadt und Hauptstadt haben dauerhaft alles, was die Kleinstadt hat. Die wöchentliche Auswahl betrifft nur die zusätzlichen, höheren Qualitäten.
- **Sichtbarkeit:** sichtbare Standardläden in jeder Stadt und eine Warenübersicht in Atlas und HUD (mit dem Marktaushang, §12 H).
- **Qualität wächst mit der Ortsgröße.** Roh und gewöhnlich sind überall, fein ab Kleinstadt, überragend ab Stadt, außergewöhnlich nur in Hauptstadt, Regionalbörse, Auftrag, Auktion oder als Fund. So entspricht es der Diskussionsvorlage (häufig / selektiv / seltener), ohne feste Wahrscheinlichkeiten.
- **Die bestehenden Spezialisten bleiben** und werden zur Stadtstufe. Ihr Tagesschlüssel bleibt die Rotationsmechanik; nur die Auswahl der Grundarten und Qualitäten kommt aus der Ortsstufe.

## 3. Regionale Spezialitäten

Die Regionen leiten sich aus den Atlasdiensten ab ([01 §4](01_BESTAND_UND_BEFUNDE.md#4-atlas-und-orte)):

| Reich | Spezialgrundarten | Effektpool der Börse | Begründung |
|---|---|---|---|
| Valedorn Crown | Kriegswaffe, schwere Rüstung, Schild | rampart, bridge, breath | 10 Schmieden, 10 Märkte, Arenen |
| Caelreth | Arkanfokus, Skill-Steine | deepglass, scholar, ember, last light | Juweliere, Skill-Stone-Börse, Ratskuppeln |
| Duskreach | Schild, schwere Rüstung | stillwater, anchor, backlight | Schmieden, Arkanläden, Grenzfesten |
| Ashen Scale Dominion | schwere und leichte Rüstung, Tränke | breach, ferryman, anchor | Alchemisten, Heiler |
| Verdant Fang Court | leichte Rüstung, Bögen, Kriegswaffe | ambush, breath, ferryman | Wildläden, Baumhallen |

- **An der Börse:**
  - außergewöhnliche Spezialware;
  - Effekt wählbar aus dem Regionalpool;
  - Regionalfaktor 0,9: der `priceOf`-Regionalfaktor, heute neutral.
- **Außerhalb der Region:** Die Spezialware gibt es nur als Auftrag, Auktionslos oder beim Reisehändler.
- **Wirkung in der Simulation:**
  - Eine Reise zur Börse bringt ~1 LE mehr als der beste lokale Kauf zum selben Budget.
  - Sie kostet ~3,8 Level Reisezeit.
  - Sparer erreichen am E-Ende LE 3,35 statt 2,18 ([03 E4](03_SIMULATION_UND_EXPERIMENTE.md#e4-reisen-aufträge-auktionen)). Korrigiert: 4,25. Dort wählt der Spieler unter allen Börsen, die nächste liegt im Heimatreich der Kampagne.
- **An Orte gebunden, keine Heimatregion je Klasse (U7, WIRT-GPT-05):**
  - Die Spezialware gehört zur Börse eines Reichs. Jede Klasse kann jede Börse nutzen.
  - Welche Börse naheliegt, hängt vom Ort des Spielers ab, nicht von der Klasse.
  - Ware bis überragend bleibt in jeder Stadt erreichbar.

## 4. Auftragsarbeit bei Handwerkern

Grundlage sind ENT-153, ENT-181 und ENT-497. Die Auftragsarbeit ist der **wichtigste neue Kaufweg**: In der Simulation ist sie der stärkste freiwillige Kaufweg und der stärkste Fortschritt.
- Erster Lauf: 71 % des E-Einkommens fließen in Ausrüstung, LE am E-Ende 4,21 ([03 E2](03_SIMULATION_UND_EXPERIMENTE.md#e2-strategien-und-sortimentsvarianten)).
- Korrigiert, mit sicherer Restzahlung: 73 % und LE 4,15.

| Element | Empfehlung |
|---|---|
| Ort | vor allem größere Städte (Stadt, Hauptstadt), bei Spezialisten der Grundart (U9) |
| Wahl | Grundart, Qualität bis außergewöhnlich (Stadt: bis überragend), **ein Effekt aus dem Pool der Grundart**, nur in Hauptstadt und Regionalbörse |
| Preis | `priceOf` der fertigen Ware × (1 + Auftragsaufschlag); Kandidat 15–35 % je Qualität |
| Material | Trophäen und Materialien werden angerechnet, Kandidat bis 30 % (W6). Das gibt der Beute einen Zweck: Verkauf bringt heute nur 2–7 % der Einnahmen. |
| Anzahlung | nur so hoch wie nötig (Labor-Kandidat 50 %), Rest bei Abholung. Setzt HANDEL-15 (Anzahlungen, zurückgestellt) um. Der offene Rest ist für andere Käufe reserviert. |
| Zustände | Angebot → angenommen (Material und Anzahlung gebucht) → in Arbeit → fertig → übergeben; belegter Ausfall nach ENT-181 |
| Lieferzeit | **0,5–2 Spieltage als Kandidat** (Tempotakt). Kalendertakt 3–8 Tage ist im heutigen Tempo kaum nutzbar (B7): Dann gab es in der Simulation einen Auftrag je Lauf. Endgültige Dauer gemeinsam mit Reise und Tempo (W8). |
| Abholung | Liegt ein fertiges Stück bereit, zeigt es sich im HUD. Abholen ist ein eigener Schritt: Die Restzahlung wird nur mit genug Gold gebucht, die Übergabe erst danach. Fehlt Gold, wartet das Stück beim Meister (Kandidat: kein Verfall). Kein Negativsaldo, keine Gratis-Ausrüstung ([05 §3.5](05_FACHPLAN.md#35-buchungsregeln-für-kaufwege)). |
| Rang | eigener Rang (Rangschloss §7) |

**Abgrenzung:** keine Hintergrund-Handwerkssimulation (ENT-181). Der Lieferstand folgt aus Annahmezeit und vereinbarter Dauer. Das spätere eigene Handwerk (ENT-497) bleibt ein eigener Auftrag.

## 5. Spezialhändler, Fundstücke und Reisehändler

### 5.1 Meisterstück (vorhanden)

Ein Stadtmeister führt ein Einzelstück des nächsten Rangs, Bestand 1. Das bleibt so. Neu: Er unterliegt dem Rangschloss (§7, Variante „+1 beim Meister“).

### 5.2 Fundstücke außerhalb großer Städte

**Neu:** seltene, überraschende Funde in Dorf und Kleinstadt.
- **Zufall:** Je Siedlung und Woche entscheidet ein deterministischer Wurf aus Seed, Ort und Woche über **ein** Einzelstück. Kandidat: 10–20 % je Woche.
- **Ware:** überragend oder außergewöhnlich, mit Herkunft: Erbstück, Nachlass eines Abenteurers, Gesellenstück, Fund aus der Umgebung.
- **Preis:** normal über `priceOf`, Bestand 1.
- **Sichtbarkeit:** Es erscheint als Angebot des örtlichen Händlers oder Wirts. Ein Gerücht im Gildenaushang macht es auffindbar (G6).
- **Zweck:** Das Dorf wird nicht zum Hauptstadtersatz, bekommt aber einen Grund für einen Abstecher. Die Diskussion fordert genau das („seltene überraschende Funde auch außerhalb großer Städte“).

### 5.3 Siedlungstradition

Ein Dorf mit Handwerkstradition (WELT-25: Jäger-, Bergbau-, Weberdorf) führt *eine* Grundart eine Qualitätsstufe höher als seine Stufe, etwa feine leichte Rüstung im Jägerdorf. Das ist billig in den Daten und bringt sichtbare Vielfalt.

### 5.4 Reisehändler

- **Fahrplan:** feste Routenknoten nach ENT-183, darunter Zeltlager und Ränder. Die Ankunft ist eine Funktion des Spieltags; tatsächliches Weltgeschehen hat Vorrang.
- **Waren:**
  - 3–5 Effektstücke aus der Herkunftsregion, überragend oder außergewöhnlich;
  - Rangspanne des **Händlers und seiner Route**, nicht des Spielers. Ob ein Spieler ein Stück des nächsten Rangs kaufen darf, regelt das Rangschloss als Zugang (§7);
  - Kandidat Preisfaktor 1,1.
- **Takt (U11):** **Wenige** nachvollziehbare Routen und Halte. Die echte Weltlage hat Vorrang. Ein Halt alle 3–4 Spieltage je Stadt ist ein Kandidat. Ein einzelner Händler mit 14-Tage-Runde erreicht im heutigen Tempo kaum einen Spieler.
- **Wirkung in der Simulation:**
  - Erster Lauf: Ein Sofortkäufer mit Reisehändler erreicht am E-Ende LE 3,16 statt 2,18, mit 44 % seines E-Einkommens für Ausrüstung, ohne Reise.
  - Korrigiert: Die Lose sind nicht mehr auf den PC zugeschnitten. LE 2,87 statt 2,61, 30 % des E-Einkommens.

## 6. Auktionen

| Element | Empfehlung |
|---|---|
| Ort und Takt | **Jede Hauptstadt hält eine Wochenauktion an einem eigenen Wochentag** (ENT-279). Mit 8 Hauptstädten auf verschiedenen Tagen liegt im Reiseradius von ~1,5 Tagen etwa alle 2 Tage eine Auktion. Die Simulation bildet das mit einer Auktion alle 2 Tage am Auktionsort ab (V5). |
| Katalog | Zum Wochenbeginn fest, deterministisch aus Seed, Stadt und Woche, **vorab einsehbar**. 4–6 Lose: Effektstücke außergewöhnlich, regionsfremde Spezialware, Skill-Steine, seltene Materialien, gelegentlich ein benanntes Stück (§9) |
| Mindestgebot | Kandidat 70 % des Richtwerts |
| Mitbieter | 2–6 NPC-Bieter je Los mit **festen Obergrenzen**, gezogen aus Seed und Los. Es gibt keine NPC-Konten, kein Weiterverkauf, keine Marktsimulation. |
| Ablauf | Gebot in Stufen (Kandidat 5 %). Die Engine bucht Zuschlag, Zahlung und Übergabe als gewöhnliches Angebot mit Zustimmung. Kein Modellaufruf. |
| Nachvollzug | Gebote und Obergrenzen nach dem Zuschlag im Protokoll sichtbar (nachvollziehbare Gebote laut Diskussion) |
| Wirkung | Tempotakt: Siegquote 62 %, LE am E-Ende 3,47. Korrigiert, mit Losrängen des Auktionsorts statt des PC: Siegquote 62 %, LE 2,91. Ein einzelner Wochentermin: Siegquote 3 % (B7). |

**Entscheidung U10:** optional und getrennt. Es gibt Wochenauktionen geeigneter Hauptstädte an versetzten Terminen, mit transparentem Katalog und festen simulierten Obergrenzen. Es gibt keine NPC-Börse und keine Marktsimulation (ENT-23). Nicht jeder F-Spieler muss eine Auktion erleben. Takt und Reiseaufwand werden gemeinsam bewertet, eine künstliche Verkürzung ist keine Pflicht.

**Hinweis D-Inversion:** Auktionslose des nächsten Rangs (D) wirken heute besonders billig, weil D-Ware unter E-Preisen liegt. Auktionen mit Rang +1 erst nach der D-Tabelle (PROG-13).

## 7. Rangschloss

Heute gibt es keines: Ein F-Charakter kann das E-Meisterstück kaufen. Optionen:

| Option | Regel | Wirkung |
|---|---|---|
| a · keines (Ist) | jede Ware jedem | Ein reicher F-Spieler überspringt den Rang. Die Gold-zu-Kraft-Umrechnung wird schwer kontrollierbar. |
| **b · eigener Rang** | Regal-, Rotations- und Auftragsware bis zum eigenen Gildenrang | Reise und Sparen innerhalb des Rangs gewinnen an Wert. Kein Überspringen über Gold. |
| c · +1 nur über besondere Wege | wie b; dazu Meisterstück, Reisehändler und Auktion auch Rang +1 | Seltene Vorgriffe bleiben möglich und besonders. |

**Entscheidung U8: b für das Grundsortiment, c für die Sonderwege.**
- **Anlegen bleibt frei:** Funde, Beute und Geschenke jeden Rangs sind tragbar.
- **Zugangsregel:** Das Schloss betrifft nur den Händlerverkauf. Glaubwürdig ist das als Gildenausweis: Händler verkaufen Ware höheren Rangs nur gegen Nachweis.
- **Bestand unabhängig vom Spieler (WIRT-GPT-05):**
  - Das Schloss ist eine Zugangsregel auf den vorhandenen Bestand. Es erzeugt keinen Bestand.
  - Der Weltmarkt wird nicht nach dem Rang des Spielers erzeugt. Beim Rangaufstieg wird nichts neu gewürfelt.
  - Ein Stück des nächsten Rangs liegt sichtbar im Laden und wird mit dem Aufstieg kaufbar.

## 8. Preis für besondere Effekte

**Problem:**
- Heute kosten Effekte nichts (ENT-516).
- Ein einheitlicher Prozentaufschlag je Effekt ist inkonsistent ([03 E5](03_SIMULATION_UND_EXPERIMENTE.md#e5-effektbepreisung)). Derselbe Effekt ist auf einer Waffe 5–10× so viel Gold wert wie auf einer Rüstung, weil das Gold je Kampfwert der Plätze verschieden ist.

**Empfehlung, Methode:**
1. **Stärke** messen: LE-Gewinn des Effekts bei der Klasse, die die Grundart trägt. Er enthält die **situative Nutzung** über den Bedingungsanteil, der später aus dem Tactical Lab kommt.
2. **Gleichwert:** So viel Gold, wie dasselbe LE über Qualität am selben Platz kostet. Damit folgt der Effektpreis automatisch einer späteren Preisänderung des Platzes (U4).
3. **Stärkeklasse** statt Einzelwert: stark, mittel, situativ. Daraus wird ein Faktor je Rang × Platzgruppe × Stärkeklasse. Das passt in die bestehende multiplikative Struktur von `priceOf`.
4. **Seltenheit** über den Kaufweg, nicht über den Effekt:
   - Effektwahl (Auftrag, Börse) kostet den Auftragsaufschlag.
   - Auktionen finden ihren Preis selbst.
   - Zufallseffekte auf Rotationsware kosten nur den Gleichwert.
5. **Kaufkraft** als Grenze: Der Aufschlag eines einzelnen Effekts bleibt unter einem festen Anteil des Rangeinkommens. Heute liegt der Gleichwert bei 0–18 % (Median 1,5 %), also weit unter jeder Grenze.

**Kandidatenwerte** (Gleichwert-Median in Gold für überragende Ware; Spannweite in Klammern):

| Stärkeklasse | Effekte | Waffe/Fokus F | Waffe/Fokus E | Rüstung/Schild F | Rüstung/Schild E |
|---|---|---|---|---|---|
| stark | bridge, deepglass, ferryman | ~70 | ~300 | ~15 (8–21) | ~35 (24–54) |
| mittel | breath, rampart, scholar, stillwater | ~35 (29–47) | ~120 (95–150) | ~7 (5–8) | ~16 (13–35) |
| situativ | anchor, backlight, breach, ember, ambush, last light | ~15 (9–21) | ~30 (18–42) | ~3 (1–4) | ~14 (5–17) |

**Zusätzlich:**
- **Zwei Prüffälle, nicht streichen:** *Counterweight* (`balance_v1`) auf Kriegswaffe und *Last Light* auf schwerer Rüstung zeigen im LE-Modell keinen Nutzen. LE ist ein vereinfachtes Rotationsmodell (WIRT-GPT-06). Deshalb kein Streichen auf Modellbasis (U12). Erst mit Engine und Tactical Lab prüfen. Nachweislich nutzlose Kombinationen werden dann entfernt oder sinnvoll korrigiert, ohne künftige Builds auszuschließen.
- **Kandidatenwerte:** Die Werte oben stammen aus dem LE-Proxy und sind nur Größenordnungen. Endgültige Werte erst mit den Auslöseraten aus dem Tactical Lab (U3).
- **Kein Gleichpreis als Ziel:** Gleiches Gold je LE für jede Preisreihe ist ausdrücklich kein Ziel.

## 9. Unikate und benannte Stücke

- **Unikate** (Floodwatch, Night's Due und künftige) sind **nie** Regal-, Rotations- oder Auftragsware. Ihre Quelle ist ihre Herkunft: Dungeon, Boss, Quest, Weltereignis (ENT-240).
- Unikate sind an **keine Qualität und keinen Kaufweg** gebunden (Diskussion). Ein Unikat darf ausnahmsweise als Auktionslos erscheinen, wenn seine Herkunft das erklärt, etwa ein Nachlass. Die Auktion ist aber nicht der reguläre Weg.
- **Benannte Stücke** sind eine optionale Zwischenstufe: gewöhnliche Ware mit Namen, Herkunft und zwei Effekten aus dem Pool. Sie erscheinen als Auktionslos, Fundstück oder Questbelohnung, nie im Regal. Ob es sie geben soll, gehört zu ENT-240 (Merkmalbudget) und ist offen.

## 10. Rotation und Nachschub

| Kanal | Bestand | Rotation |
|---|---|---|
| Regal (Verbrauchsgüter) | ample, wie heute | sofort |
| Grundsortiment Dorf und Kleinstadt | ample | dauerhaft |
| Spezialist Stadt und Hauptstadt | je Schlüssel 1 | Tagesschlüssel (wie heute); Auswahl der Grundarten und Qualitäten wöchentlich |
| Meisterstück, Fundstück | 1 | Meisterstück einmalig; Fundstück je Woche neu gewürfelt |
| Regionalbörse | je Schlüssel 1 | wöchentlich |
| Reisehändler | je Los 1 | je Halt |
| Auktion | je Los 1 | je Auktionstag |
| Auftrag | auf Bestellung | – |

**Identität und Kauf:**
- Jeder Bestand hat einen festen Schlüssel aus Kampagne, Ort oder Händler, Periode und Los.
- Gekauft bleibt gekauft, bis die Periode wechselt. Ein Einzelstück bleibt für immer verkauft. Das ist die heutige Regel für den Tagesschlüssel.
- Es gibt kein Lager, das sich leert oder auffüllt (ENT-23).

## 11. Was bewusst nicht überall erhältlich ist

| Ware | Wo | Warum |
|---|---|---|
| Außergewöhnliche Qualität | Hauptstadt, Regionalbörse, Auftrag, Auktion, Fund | Spitzenware braucht einen Weg; sonst kein Reise- und Sparziel |
| Effektwahl | Auftrag (Hauptstadt), Regionalbörse | Wahl ist der eigentliche Luxus |
| Ware des nächsten Rangs | Meister, Reisehändler, Auktion (Rangschloss c) | Vorgriff bleibt selten |
| Regionale Spezialware außergewöhnlich | Regionalbörse des Reichs; sonst Auftrag, Auktion, Reisehändler | Identität der Reiche, keine Klassenheimat |
| Skill-Steine | Caelreth (Börse), Hauptstädte, Auktion | heute schon an die Skill-Stone-Börse geknüpft |
| Unikate | nur Herkunft | ENT-240 |
| Hochwertige Tränke | Alchemistenregion billiger, Hauptstadt normal | Ashen Scale als Ziel für Verbrauchsgüter |

Überall erhältlich bleiben Grundversorgung, roh und gewöhnlich F/E im eigenen Rang ab der Kleinstadt und alle Grundarten.

## 12. Alternativen und kreative Erweiterungen

| Idee | Kern | Nutzen | Konflikt oder Risiko | Empfehlung |
|---|---|---|---|---|
| **A** Ortsstufen mit allen Grundarten | §2 | schließt B3; früher erster Kauf | gering | **Kern** (W3) |
| **B** Regionalbörsen | §3 | Reisegrund, Weltidentität | Reisezeit gegen Tempo | **Kern** (W6) |
| **C** Auftragsarbeit im Tempotakt | §4 | stärkste freiwillige Senke, Wunschstück | Lieferzeit gegen Glaubwürdigkeit | **Kern** (W4) |
| **D** Reisehändler mit Fahrplan | §5.4 | Überraschung, Randorte | Fahrplanpflege | Ergänzung (W6) |
| **E** Versetzte Wochenauktionen | §6 | Spitzenware, Gold binden | ENT-23; Komplexität | optional (W7, U10) |
| **F** Fundstücke in Dorf und Kleinstadt | §5.2 | seltene Funde außerhalb großer Städte | gering | **Kern** (W3) |
| **G** Siedlungstradition | §5.3 | sichtbare Vielfalt | Atlasdaten je Siedlung | Ergänzung (W3) |
| **H** Marktaushang | Gildenboard zeigt bekannte Händler und Angebote der Stadt | Sichtbarkeit (B1) | gering, baut auf HANDEL-02 auf | **Kern** (W3) |
| **I** Materialanrechnung | Trophäen senken den Auftragspreis | Beute bekommt Zweck | Beutewert | mit W4 |
| **J** Sammleraufträge | NPC sucht bestimmte Trophäe, zahlt über Ankauf | Beuteziel, Reiseanlass | Goldquelle statt Senke | später, mit Questfamilien |
| **K** Markttage und Feste | Sonderstände, Reisehändler, Wettbewerbe an Festtagen (ENT-64) | Lebendigkeit | Kalender | mit W6/W7 |
| **L** Rangaufstieg mit Gildengutschein | Die Gilde gibt beim Rangaufstieg einen Gutschein für ein Stück des neuen Rangs | garantierter Ausrüstungsschritt | neue Goldquelle, verringert Kaufanreiz | nicht vorgesehen (U1 b: freiwillige Käufe, keine zusätzliche Goldquelle nötig) |
| **M** Effekt neu würfeln (Verzauberer) | Gold gegen neuen Zufallseffekt | Senke | **Lootbox-Nähe (ENT-22 verwirft Lootbox-Mechanik)**; ENT-497 Handwerk offen | als Wurf verwerfen; als **Wahl** im Auftrag enthalten |
| **N** Schwarzmarkt / Hehler | Ware ohne Herkunft, Ankauf von Bedenklichem | Grauzone, Rollenspiel | braucht Legalität, Ruf, Fraktionen; nicht F/E | später (D+, mit Welt und Fraktionen) |
| **O** Pfandleihe, Kredit, Bank, Tausch | | | **ENT-23 verworfen** | nein |
| **P** Stammkundenrabatt | Nachlass nach wiederholten Käufen | Bindung | braucht ein Beziehungsmodell; Rabattsperre (HANDEL-07) | später |

## 13. Einbettung in die bestehende Handelsarchitektur

| Kanal | Bestehender Baustein | Neu nötig |
|---|---|---|
| Ortsstufen | Spezialistenlager, Tagesschlüssel, `gearOfferProfile`, `priceOf` | Sortimentstabelle je Stufe und Grundart (Daten); Stufe der Siedlung aus dem Atlas |
| Regionalbörse | Regionalfaktor in `priceOf` (heute neutral), Atlasdienste | Regionsprofil (Daten); Effektwahl als Angebotszeile |
| Fundstück, Meisterstück | Einzelstück mit Bestand 1 (vorhanden) | Wochenwurf (Funktion), Herkunftstext als Datenfeld |
| Auftrag | Angebotsbuch, Zustimmung, `mintGear` | Auftragszustand (ENT-181), Anzahlung (HANDEL-15), Lieferzeit, Abholung mit gedeckter Restzahlung als eigener Schritt |
| Reisehändler | Angebot an Person und Ort | Fahrplanfunktion (ENT-183) |
| Auktion | Angebot, Zustimmung | Katalogfunktion, Gebotsablauf, Obergrenzen je Los |
| Effektpreis | Effektaufschlag in `priceOf` (vorhanden, 0) | Stärkeklasse je Effekt und Faktortabelle (Daten) |
| Rangschloss | Gildenrang im Zustand | Zugangsprüfung beim Kauf; der Bestand bleibt unabhängig vom Spieler |
| Marktaushang | Board im HUD (HANDEL-02) | Liste bekannter Angebote |

Alles bleibt **Daten plus Erzeugungsfunktion**. Kauf, Preis, Besitz und Buchung laufen über die vorhandenen Wege.

Erzeugungsfunktionen sind deterministisch aus (Kampagne, Ort oder Händler, Periode). Sie kennen den Spieler nicht. Ein späteres eigenes Handwerk (ENT-497) bleibt ein eigener Auftrag und ist kein Teil der Auftragsanfertigung.

## 14. Erwartete Wirkung (Simulation, vorläufig)

> Die Tabelle stammt vom ersten Lauf. Die korrigierte Teilmenge mit 20 Seeds, Median über 3 Klassen bestätigt die Richtung:
>
> | Kennzahl | Ist (V0, Sofortkäufer) | V4 Auftraggeber |
> |---|---|---|
> | Gold am F-Ende | 306 | 302 |
> | Ausrüstungsanteil am E-Einkommen | 29 % | 73 % |
> | LE am E-Ende | 2,61 | 4,15 |
>
> V6 wurde nicht neu gerechnet ([06](06_STELLUNGNAHME_GPT_REVIEW.md)).

| | Ist (V0, Sofortkäufer) | Konzept ohne Auktion (V4 Auftraggeber) | Konzept vollständig (V6, Tempotakt) |
|---|---|---|---|
| Gold Ende F / E | 337 / 1.758 | 272 / 613 | 354 / 1.185 (Sofortkäufer), 1.005 (Sparer) |
| Ausrüstungsanteil F / E | 42 % / 31 % | 39 % / 71 % | 38 % / 48 % |
| LE Ende E | 1,82 | 4,21 | 3,84–4,33 |
| Reisen | keine | keine | Sparer und Auktionsjäger |

**Lesart:**
- Das Konzept bindet Gold in Ausrüstung, ohne Zwang: Ein Spieler, der nicht kauft, behält seinen Überschuss.
- Die Spanne der Kampfkraft zwischen Nicht-Käufern und Käufern wächst deutlich (LE 0 gegen ~4 am E-Ende). Ob das gewollt ist, ist Teil der gemeinsamen F/E-Kalibrierung mit Kampf und Progression (U1, U2).
