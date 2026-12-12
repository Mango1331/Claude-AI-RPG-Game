# Avereth – Ideen- und Entscheidungsregister (Detailansicht)

> **Erzeugt aus [`register.json`](register.json) mit `python3 -I ideenregister/register.py --schreiben`. Nicht von Hand bearbeiten.** Kompakte Übersicht: [04](../04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md) · Zuordnung historischer Kennungen: [ZUORDNUNG.md](ZUORDNUNG.md).

## Begriffe

| Umsetzung | Bedeutung |
|---|---|
| umgesetzt | Kern im Produkt belegt (Code oder Kanon mit Abnahme). Natürliche Bewährung ist damit nicht behauptet. |
| teilweise | Ein Teil ist umgesetzt; Besitzstand und offener Rest sind benannt. |
| nicht umgesetzt | Im Produkt nicht vorhanden. |
| ungeklärt | Aus Quellen und Code nicht sicher bestimmbar; nicht geraten. |

| Entscheidung | Bedeutung |
|---|---|
| beschlossen | Nutzer oder Kanon hat die Umsetzung bzw. Regel beschlossen. |
| gewünscht | Der Nutzer hat den Wunsch oder die Richtung geäußert; Umfang und Umsetzung sind nicht beschlossen. |
| vorgeschlagen | Nur von GPT, Claude, Codex, Sol, Fable, einem Fachplan oder einer Ideenliste vorgeschlagen; keine Nutzerentscheidung. |
| zur Entscheidung | Ausdrücklich als offene Nutzerentscheidung markiert. |
| zurückgestellt | Ausdrücklich vertagt (Nutzer, Kanon, Roadmap oder Reviewer); die Bedingung steht im Eintrag. |
| abgelehnt | Vom Nutzer oder Kanon abgelehnt; Einzelheiten im Entscheidungsgedächtnis. |

**Wer entscheidet:** Nutzer und Kanon sind verbindlich; „Reviewer (…)“, „Fachplan“, „Analyse“, „Katalog“ und „Roadmap“ bezeichnen Empfehlungen oder Planstände, keine Nutzerentscheidungen.

**Forschung:** aktuelle Zuordnung zu den Forschungsbereichen A UI-Gesamtqualität, B Lebendige Welt und PULSE, C NPC-Tiefe und Beziehungen, D Neue Abenteuerfamilien, E Progression F–S und Wirtschaft, F Performance, G Explorative Spielideen, H Historische Ideen und Entscheidungen (abgeschlossen), I Weltgestaltung und Contentvielfalt, J Langzeitprogression D–S. Sie kann sich ändern; die Kennung bleibt.

## WELT – Welt, PULSE und Orte

<a name="welt-01"></a>

### WELT-01 · PULSE: ein deterministisches Ereignisfenster je geeignetem Zug

- **Umsetzung:** umgesetzt · **Entscheidung:** beschlossen – Nutzer (Pakete A/C/B .162–.168; Zählweise .269 (ENT-47)) · **Forschung:** B
- **Besitzstand:** Pakete A (.162), C (.164), B (.167); seit .269 additive Chance außerhalb von Dungeons; Pakete A/C/B .162–.168; seit .269 additive Chance mit Kappe
- **Beobachtung:** Fable F4 und V5: temporäre unseen-Verborgenheit kann über Fenster hinaus wirken; Halt- und Unterwegs-Anweisungen konsolidieren. .280 (502b4c76): F4 behoben (das unseen des Fensters gilt nur in seiner Antwort, ENT-312); V5 behoben (Haltanweisung ohne Ankunft, kein doppelter Unterwegs-Hinweis). Die dreifache Nennung des Halts bleibt. .281 (Etappe 10): Fachplan B Paket 2 nutzt das eine Fenster und seinen Wurf; kein zweiter Würfel; Chance, Artenverteilung und Dungeonformel unverändert.
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `src/v4/pulse.js:340–344` · `content/rules.json pulse.additive`
- **Quellenhinweise aus Bericht D:** W5, 6a, 141#44–56, PULSE A/B/C/D, U08/U12/U19
- **Aliase:** `INV:H-B01`, `REG:WELT-01`
- **Historische Kennungen:** `33.W5`, `141.TRV.03`, `141.TRV.04`, `141.TRV.06`
- **Siehe:** [WELT-15](#welt-15), [ENT-47](#ent-47), [ENT-311](#ent-311), [ENT-312](#ent-312)
- **Belege:** [Kanon §8](../02_DESIGN_KANON.md#8-welt-lore-und-organische-klassen) · [PULSE-Plan](../patch_plans_10b/PULSE_W5_W7_TECHNISCHER_UMSETZUNGSPLAN.md) · [Codebeleg C18](../recherche/AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/codebelege_ausgabe.md) · [Bericht D §3 (WELT-01)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#31-welt-pulse-orte) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_279_FABLE_CODE_REVIEW.md#bestaetigte-nutzerentscheidungen-fable-code-review) · [Abnahme .280 (technische Restkorrekturen, 502b4c76)](../recherche/AVERETH_280_TECHNISCHE_RESTKORREKTUREN_ABNAHME_UND_INSTALLATION.md#2-abdeckungsmatrix) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="welt-02"></a>

### WELT-02 · ROAD AHEAD als Reiserahmen des PULSE-Fensters, Reisehalt

- **Umsetzung:** umgesetzt · **Entscheidung:** beschlossen – Nutzer (Forschung B, 30.11.2026) (U1-B/U2-B; umgesetzt in .278 (B1); .279 GPT-278-01/02 korrigiert) · **Forschung:** B
- **Besitzstand:** Reiserahmen des einen PULSE-Fensters; Reisehalt .181; .278 B1 (U1/U2, ENT-57/58): Halt nur bei Gefahr oder einem den Weg versperrenden Hindernis, sonst Unterwegs-Ereignis mit Weiterreise in derselben Antwort und Durchgangspunkt; spätere Schritte nach einem Halt abgelehnt (road halted); Überlandfenster auch auf dem Weg zu einem Dungeon und zurück, vor Tor, Reservierung und Fallen .279 (GPT-278-01/02): Halt an den unterbrochenen Reiseschritt gebunden (go.halt), auch auf bereits begonnener Straße und beim Verlassen eines Dungeons; Neuankömmling ohne Ortsangabe nur nach erzählter Chronologie unterwegs.
- **Beobachtung:** Fable .279 F1/F2/F3/F5, V4/V5: korrekt gemeldeter Halt kann Gefahrengruppe verlieren, Fortsetzung fehlt, lokaler Vorschritt verschiebt Halteort, Wegwortprüfung irrt. Gemeinsame autoritative Etappe; mit GPT-279-05 abgleichen, Restbehebung offen. Korrekturpaket GPT-279 (eddeb001): GPT-279-05 behoben. Ein vor dem Aufbruch erzählter Neuer bleibt trotz Halt am Ausgangsort; die Bezeichnung des Neuen („road guard“) ist kein Wegwort; nach dem Satz der Ankunft Erzählte stehen am Ziel. F5 damit abgedeckt, Fables Probe noch nicht wiederholt; F1–F4 und F6 offen. Dungeon B3: tatsächliche Etappe und erster Halt einschließlich Encounter/Falle an dieselbe autoritative Reisegrundlage anbinden; bereits laufende .280 nicht doppelt bearbeiten. .280 (502b4c76): F1–F3 und F5 behoben: eine Etappe bestimmt Fenster, Start, Halt und Fortsetzung (V4); die Meldung des Halts ist der Halt; das bekannte Ziel bleibt nach Halt oder Unterwegs-Ereignis; der Ort eines Neuen kommt aus der Meldung (Extractorregel 44), keine Wegwörter mehr. GPT-280-01/02 (.280 502b4c76): autoritative Etappe gewählt, aber Halte-/Passingpfade lesen noch letztes GO und sammeln expected.with aller GO; benannter Nicht-Realm-Halt kann eine nachfolgende falsche Ankunft als ok bestätigen, ohne dass der PC teleportiert wird. Gezielte Gegenproben vor Freigabe, mit ENT-311/313/349 koordinieren. Keine erneute PULSE-Balancearbeit. .281 (Etappe 2 508e6a3d; Gegenreview 1): GPT-280-01/02 und Fable W7 behoben: ein je Antwort einmal gebildeter Etappenwert (world.js leg) für Gruppe, Halt, Unterwegs-Punkt, Ankunft, Fortsetzung und Tor; die ausstehende Markierung fällt erst am Start der Etappe; ein benannter Halt bestätigt nur sich (stopAlias); auth.pulse.leg hält den Schritt, über den PULSE entschied. GPT-Gegenreview 1 B.2 (chronologische Haltegrenze, bestätigter Etappenbeginn) für den Korrekturpatch nach .281.
- **Bedingung:** Beschlossene Zielregel, Umsetzung gesondert zu beauftragen.
- **Leitplanke:** Ein Fenster je geeignetem Zug; D9, tatsächliche Ankunft, Gate und Slotidentität erhalten; kein vorzeitiger Encounterverbrauch, keine spätere Buchung nach Halt.
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `src/v4/pulse.js settle/travelObstacle/pulseClaimLeg` · `src/v4/commands.js go, resolveCommands (road halted)` · `src/v4/world.js stopRoad/passPoint/bookPassingPoint`
- **Quellenhinweise aus Bericht D:** W6, K12
- **Aliase:** `REG:WELT-02`
- **Historische Kennungen:** `33.W6`, `K20.K12`, `S141.4.2.hash`
- **Siehe:** [ENT-14](#ent-14), [ENT-57](#ent-57), [ENT-58](#ent-58), [ENT-311](#ent-311), [ENT-309](#ent-309), [ENT-349](#ent-349)
- **Belege:** [Bericht D §3 (WELT-02)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#31-welt-pulse-orte) · [Nutzerentscheidung und GPT-Präzisierung U1](../recherche/AVERETH_276_FORSCHUNG_B_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#u1) · [Nutzerentscheidung und GPT-Präzisierung U2](../recherche/AVERETH_276_FORSCHUNG_B_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#u2) · [Forschung B (Abschlussbericht)](../recherche/AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE.md) · [Abnahme .278](../recherche/AVERETH_278_B1_C0_ABNAHME_UND_INSTALLATION.md) · [Abnahme .279 (GPT-278-01/02)](../recherche/AVERETH_279_USER22_278_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md#k6) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_279_FABLE_CODE_REVIEW.md#bestaetigte-nutzerentscheidungen-fable-code-review) · [Abnahme .279 §9 (Korrekturpaket GPT-279, eddeb001)](../recherche/AVERETH_279_USER22_278_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md#gpt-279) · [Dungeon-/Quest-Gegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_DUNGEONS_QUESTS_EREIGNISARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-dungeon-quest-review) · [Abnahme .280 (technische Restkorrekturen, 502b4c76)](../recherche/AVERETH_280_TECHNISCHE_RESTKORREKTUREN_ABNAHME_UND_INSTALLATION.md#2-abdeckungsmatrix) · [Unabhängiger GPT-Diffreview .280 und Restabgleich](../recherche/AVERETH_280_GPT_DIFFREVIEW.md) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="welt-03"></a>

### WELT-03 · Gefahr bei Rast und Warten außerhalb sicherer Unterkunft

- **Umsetzung:** umgesetzt · **Entscheidung:** beschlossen – Nutzer (Forschung B, 30.11.2026) (Paket C bleibt Besitzstand; U7-B umgesetzt in .278 (B1)) · **Forschung:** B
- **Besitzstand:** Paket C .164, Dungeon .167; .278 B1 (U7, ENT-63/129/133): offene Stadtorte über gespeicherte Merkmale (Art, Tags, Quartier, arrive.open, zuletzt Name; Gebäudewort auch am Ende eines Namens) mit Straßenrahmen, keine sichere Unterkunft; Zuschauer nur an plausibel belebten Plätzen
- **Beobachtung:** Fable F6: offene Ortsnamen ohne explizites open können als Gebäude gelten. Schutz/Sicherheit aus echten Ortsmerkmalen, gemeinsamer Fallback mit Ortsklassifikation. .280 (502b4c76): F6 behoben: das Kopfnomen des Namens entscheidet, gemeinsam mit dem Dach einer Pause draußen.
- **Bedingung:** Umsetzung gesondert zu beauftragen.
- **Leitplanke:** Echte Innenräume bleiben geschützt, Siedlungsgrenze beachten; keine pauschale Wortliste, Nebenwirkungen gemeinsamer Ortsklassifikation prüfen.
- **Spielerwunsch:** User02/04/08 (Rastgefahr)
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `src/v4/settlement.js townExposure/crowdCount/settlementLife` · `src/v4/pulse.js pauseSafety/sceneFrame` · `content/rules.json settlements open_words/building_words/building_endings`
- **Quellenhinweise aus Bericht D:** W7, 6a, U02/U04/U08
- **Aliase:** `REG:WELT-03`
- **Historische Kennungen:** `33.W7`, `S141.6a.rast`
- **Siehe:** [WELT-11](#welt-11), [ENT-63](#ent-63), [WELT-13](#welt-13), [ENT-311](#ent-311), [ENT-309](#ent-309)
- **Belege:** [Bericht D §3 (WELT-03)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#31-welt-pulse-orte) · [Nutzerentscheidung und GPT-Präzisierung U7](../recherche/AVERETH_276_FORSCHUNG_B_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#u7) · [Forschung B (Abschlussbericht)](../recherche/AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE.md) · [Abnahme .278](../recherche/AVERETH_278_B1_C0_ABNAHME_UND_INSTALLATION.md) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_279_FABLE_CODE_REVIEW.md#bestaetigte-nutzerentscheidungen-fable-code-review) · [Abnahme .280 (technische Restkorrekturen, 502b4c76)](../recherche/AVERETH_280_TECHNISCHE_RESTKORREKTUREN_ABNAHME_UND_INSTALLATION.md#2-abdeckungsmatrix)

<a name="welt-04"></a>

### WELT-04 · Begrenzte NPC- und Fraktionsuhren

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** zurückgestellt – Nutzer (Forschung B, 30.11.2026) (U10-A: echte Uhren erst bei belegtem Bedarf; abgeleitete Entwicklung separat WELT-22) · **Forschung:** B/C
- **Offener Rest:** wenige Uhren je Region mit kleinen engine-eigenen Folgen
- **Bedingung:** Nach kleineren Weltentwicklungsmaßnahmen und natürlichem Bedarfsbeleg erneut entscheiden.
- **Leitplanke:** Uhr bildet Absicht ab, kein Drehbuch; nur kleine engine-eigene Folgen, nie XP/Geld/Kampf; Uhr bildet Absicht ab, kein Drehbuch; nie XP/Geld/Kampf
- **Abweichende Einstufung der Quellberichte:** HIS stufte „offen“ ein; INV und REG „zurückgestellt“. Entschieden nach Roadmap 21.11. (ausdrückliche Vertagung): zurückgestellt.
- **Quellenhinweise aus Bericht D:** W8, AIR §4.2
- **Aliase:** `INV:H-B03`, `REG:WELT-04`, `HIS:IK-B03`
- **Historische Kennungen:** `33.W8`, `141.NPC.09`, `04.mem.uhren`
- **Siehe:** [NPC-06](#npc-06), [ENT-56](#ent-56), [WELT-22](#welt-22), [ENT-66](#ent-66)
- **Belege:** [Recherche §4.2](../recherche/AI_RPG_RECHERCHE_20261028.md#42-npc--und-fraktionsuhren) · [Codebeleg C15](../recherche/AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/codebelege_ausgabe.md) · [Bericht D §3 (WELT-04)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#31-welt-pulse-orte) · [Bericht HIS §4 (IK-B03)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [Nutzerentscheidung und GPT-Präzisierung U10](../recherche/AVERETH_276_FORSCHUNG_B_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#u10) · [Forschung B (Abschlussbericht)](../recherche/AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE.md)

<a name="welt-05"></a>

### WELT-05 · Gerüchte und Wissensweitergabe außerhalb der Szene

- **Umsetzung:** teilweise · **Entscheidung:** beschlossen – Nutzer (Forschung B, 30.11.2026) (U9-B: Gerüchte zuerst, ohne auf Passivitätsbeleg warten zu müssen; kein Implementierungsauftrag) · **Forschung:** B
- **Besitzstand:** Quellenwissen told/rumor/inferred mit Haltung „suspects“ innerhalb der Szene; Gerücht als Quelle („suspects“), Orte „by rumour“, Dungeon-Hörensagen
- **Offener Rest:** Kontaktgebundene optionale Gerüchte aus belegten öffentlichen lokalen Vorgängen mit plausibler Quelle und Zeit; echte Weitergabe erst bei erzähltem Vorgang buchen.
- **Bedingung:** Spätere Weltentwicklungs-Etappe, vor WELT-22.
- **Leitplanke:** Kein Privat-/Geheimwissen, keine engine-erfundene Verfälschung, kein globaler Ruf oder Ausbreitungssimulation. Hörensagen bleibt Hörensagen.
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `src/delta.js:581–610`
- **Quellenhinweise aus Bericht D:** W9, AIR §4.3
- **Aliase:** `INV:H-B04`, `REG:WELT-05`, `HIS:IK-B04`
- **Historische Kennungen:** `33.W9`, `141.NPC.08`, `04.mem.geruechte`
- **Siehe:** [ENT-20](#ent-20), [ENT-65](#ent-65), [WELT-22](#welt-22), [ENT-82](#ent-82), [QUEST-10](#quest-10)
- **Belege:** [Recherche §4.3](../recherche/AI_RPG_RECHERCHE_20261028.md#43-wissensverbreitung-außerhalb-der-szene) · [Codebeleg C14](../recherche/AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/codebelege_ausgabe.md) · [Bericht D §3 (WELT-05)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#31-welt-pulse-orte) · [Bericht HIS §4 (IK-B04)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [Nutzerentscheidung und GPT-Präzisierung U9](../recherche/AVERETH_276_FORSCHUNG_B_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#u9) · [Forschung B (Abschlussbericht)](../recherche/AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE.md) · [Forschung D (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR.md) · [Nutzerentscheidung und GPT-Präzisierung N10](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n10)

<a name="welt-06"></a>

### WELT-06 · Story Sifting: einzelner Anschlusshinweis aus echten Events

- **Umsetzung:** umgesetzt · **Entscheidung:** beschlossen – Nutzer (Forschung B, 30.11.2026) (U12-B: optionale Anknüpfungen, sofern passend) · **Forschung:** B
- **Besitzstand:** .281 (Fachplan B Paket 2, Etappe 10 1f8f09d6; 2D/2F): ein gemeinsamer Hinweisplatz (hint_slot.js) mit höchstens einem optionalen Hinweis je Zug und Sperre nach Belegversion als Projektion aus outcome.recorded (hint_recent), keine zweite Datenbank; Anschlusshinweis aus einem offenen Thread desselben Gebiets mit passender Art und Verblassen, promise/debt nur sozial mit Partei, nie secret; neben Halt oder Gefahr kein Hinweis; Schalter hintSlot (Standard an) nimmt nur optionale Zeilen heraus.
- **Beobachtung:** Forschung C: NPC-Initiative-Hinweise teilen denselben einzigen Hinweisplatz je Zug. .281: Gegenreview 2 Nr. 8/9/10/15 korrigiert (ein Schlüssel je Absprache für B und C, Panelzüge ohne Hinweis, Gefahrenfenster der Szene ohne Hinweis, höchstens zwei Anlasszeilen). Kosten offline: Hinweis 47–68, Motivzeile 25–60 Tokens; Host- und natürliche Kosten sowie Erzählqualität nicht gemessen.
- **Bedingung:** Mit .281 beauftragt und umgesetzt (Fachplan B Paket 2); natürliche Bewährung ausstehend.
- **Leitplanke:** Nie gebuchte neue Wahrheit, keine Pflichtquest, keine erzwungene Wiederholung. Prototyp-Reichsnähe und Lebensdauer lokaler Threads nicht ungeprüft übernehmen. C6: gemeinsamer Hinweisplatz; anwesender NPC kann unabhängig von PULSE natürlich reagieren. Anlassbezogene Wiederholungssperre, kein zweiter Würfel.
- **Quellenhinweise aus Bericht D:** W10, AIR §4.5, FB203 §8
- **Aliase:** `INV:H-B05`, `REG:WELT-06`, `HIS:IK-B05`
- **Historische Kennungen:** `33.W10`, `04.mem.sifting`
- **Siehe:** [ENT-20](#ent-20), [ENT-68](#ent-68), [WELT-19](#welt-19), [WELT-20](#welt-20), [NPC-16](#npc-16), [ENT-92](#ent-92)
- **Belege:** [Recherche §4.5](../recherche/AI_RPG_RECHERCHE_20261028.md#45-story-sifting-nur-als-erzählhinweis) · [Codebeleg C15](../recherche/AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/codebelege_ausgabe.md) · [Bericht D §3 (WELT-06)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#31-welt-pulse-orte) · [Bericht HIS §4 (IK-B05)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [Nutzerentscheidung und GPT-Präzisierung U12](../recherche/AVERETH_276_FORSCHUNG_B_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#u12) · [Forschung B (Abschlussbericht)](../recherche/AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE.md) · [Forschung C (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md) · [Nutzerentscheidung und GPT-Präzisierung C6](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c6) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="welt-07"></a>

### WELT-07 · Erkundungs- und Fundvielfalt außerhalb von Kämpfen

- **Umsetzung:** teilweise · **Entscheidung:** beschlossen – Nutzer (Forschung G, 30.11.2026) (G1/G2 Zielrichtung; keine Implementierungsfreigabe) · **Forschung:** G
- **Besitzstand:** Campausstattung L1 und Suche .204, sichtbare Bodenfunde .157
- **Offener Rest:** L2 Fundvariation, seltene ortsgebundene Funde, Elite-/Minibossmaterial; Weltanker v1 und sichtbare Funde ohne unnötigen Suchwurf.
- **Beobachtung:** Forschung G: L2 als Weltanker vorgeschlagen (WELT-24); Zensus G01: 32 erzählte Objekte, fast nur Alltagsdinge, keine Fundstätte mit Wert.
- **Bedingung:** Forschung G
- **Leitplanke:** keine Gratisbeute, kein freier Lootkatalog
- **Spielerwunsch:** User01/02/04/07 (Höhlen, Banditenlager, Campplündern)
- **Quellenhinweise aus Bericht D:** Q4-Teil, K13, L2, U01/U02/U04/U07P2
- **Aliase:** `INV:H-D10`, `REG:WELT-07`, `HIS:IK-G03`
- **Historische Kennungen:** `K20.K13`, `33.Q4`, `S0511.explorationsbeute`, `S1911.elitematerial`, `S2811.L2`, `FPCAMP.L2`, `04.erkundung`, `04.mem.funde`, `SU01.loot`, `SU07.camp`, `SU0611.welt`
- **Siehe:** [MON-06](#mon-06), [ENT-85](#ent-85), [QUEST-01](#quest-01), [WELT-24](#welt-24), [ENT-149](#ent-149)
- **Belege:** [Camp/Suche](../patch_plans_10b/USER07_C_CAMPAUSSTATTUNG_UND_SUCHE.md) · [33 Kandidaten Q4](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/834fcd33de0f5043becf981bb16d675a6cdf0f73/07_ROADMAP_NACH_10B_ENTWURF.md) · [Bericht D §3 (WELT-07)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#31-welt-pulse-orte) · [Bericht HIS §4 (IK-G03)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [Forschung D (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR.md) · [Nutzerentscheidung und GPT-Präzisierung N13](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n13) · [Forschung D Beleg 06 (Registervorschlag)](../recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR/06_REGISTERVORSCHLAG.md) · [Forschung G (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md) · [Forschung G Beleg 02](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN/02_NATUERLICHE_BELEGE.md) · [Bestätigte Forschung-G-Entscheidung](../recherche/AVERETH_276_FORSCHUNG_G_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#g2)

<a name="welt-08"></a>

### WELT-08 · Monster-Sapienz, Lageanlässe, Populationen, sapiente Anführer, Monsterkulturen

- **Umsetzung:** teilweise · **Entscheidung:** vorgeschlagen – Reviewer (Monsteranalyse 28.10.) (Nutzerentscheidungen der Monsteranalyse §7 offen (MON-05)) · **Forschung:** G
- **Besitzstand:** Populationen .132; Temperament und Kapitulation intelligenter NPC-Gegner; Population/Lebensstadium und örtliche Gefahr (.261–.263)
- **Offener Rest:** Kreaturen im Kampf stets sapient:false; Paket C (C1–C4); Sapienz mit Beleg, Lageanlässe, sapiente Anführer, Artkarte M-E
- **Beobachtung:** Forschung G: sapiente Monstergesellschaften als Begegnung (G-41) mittelfristig Narratorführung; Populationsbesonderheit als MON-07 vorgeschlagen. Forschung I: Lücke am .277-Code bestätigt (envelope.js sapient = kind !== 'creature'; surrender.js nur npc). Sapienzstufen S0–S5 als Lore, M-S1/M-S2 entsprechen C1/C4 der Monsteranalyse; zuerst Narratorführung, dann kleines Enginepaket bei natürlichem Bedarf (I-M1). Fachplan I §9/Beleg 08: konkrete Pfadmatrix für spätere Sapienz, Verhandlung, Wissen und Handel; kein sofortiger Umbau, Tat-/Zuständigkeitsprüfung gemäß ENT-212.
- **Bedingung:** Forschung E/G
- **Leitplanke:** keine Moralzahl, keine Ökosimulation
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `src/combat.js:88` · `src/v4/population.js`
- **Quellenhinweise aus Bericht D:** K3, MON C1–C4
- **Aliase:** `INV:H-K04`, `REG:WELT-08`, `HIS:IK-G01`
- **Historische Kennungen:** `33.K3`, `04.monster`, `04.mem.kulturen`, `RMON.C`
- **Siehe:** [MON-05](#mon-05), [KAMPF-07](#kampf-07), [MON-07](#mon-07), [ENT-209](#ent-209), [ENT-210](#ent-210), [ENT-211](#ent-211), [ENT-212](#ent-212), [ENT-222](#ent-222), [ENT-285](#ent-285), [ENT-293](#ent-293), [ENT-300](#ent-300), [ENT-301](#ent-301)
- **Belege:** [Monsteranalyse Paket C](../recherche/MONSTERDESIGN_ANALYSE_20261028.md) · [E-Rang (Population)](../recherche/AVERETH_263_E_RANK_FACHENTSCHEIDUNGEN.md) · [Bericht D §3 (WELT-08)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#31-welt-pulse-orte) · [Bericht HIS §4 (IK-G01)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [Forschung G (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md) · [Forschung I, Beleg 05](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/05_MONSTEROEKOLOGIE_UND_SAPIENZ.md) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md#bestaetigte-nutzerentscheidungen-forschung-i) · [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview](../recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-i)

<a name="welt-09"></a>

### WELT-09 · Orts- und Bewegungsflexibilität (Reiseabsicht, Bewegungsarten, Suche, Ortsbuch)

- **Umsetzung:** umgesetzt · **Entscheidung:** beschlossen – Nutzer (.190–.265) · **Forschung:** User21
- **Besitzstand:** Ortsbuch .190, Szene/Wahrnehmung .221, Ortswahl .245, Ortsidentität .264, Reisefluss .265; Ortsbuch .190, Ortsidentität .264, Szene/Wahrnehmung .221, Reisefortsetzung; .277 (R2-08): redundantes within eines lokalen Szenenfokus kanonisiert, fremder Ort als CANNOT GO OR282-B03/C05: eine lokale Reichweite (movement.js localReach) für Planner (LOCAL REACH), Erzähler (LOCAL APPROACH) und Weltübernahme: ein Ort der Siedlung oder ein Standpunkt hier; darüber hinaus eine Reise. (Produkt 825860c6; unabhängiger GPT-Gegenreview §15 bestätigt, OR282-Restabschluss §17 auf 8e94fc35) .285 (fcb0343e): einheitliche Reise-, Orts- und Szenenbuchung nach Fachplan 3.1 (E0–E4a). .286 (851cb84a): offene Bewegungsautorität mit verbindlichen Ausnahmen (ENT-402) und Kontinuitätsregeln ohne Schalter (ENT-403). Restkorrektur GPT-286-01 in bcfd7a58: gemeinsame Schwellenprüfung für Ankunft und D1, keine vorzeitige Rast hinter bereits versperrtem Zugang; gewöhnliche lokale Ein-Zug-Rast bleibt. Abschließender GPT-Gegenreview: GO für User26. Nur Experimentstand `experiment/287-architecture-simplification`, nicht im regulären Stand A0 `851f6278`: N10-01 `7d692727` gewöhnliche Jagdsuche ohne PER-Probe, sichtbare Spuren ohne Probe, fortgesetzte Jagd erreicht das Tier (ENT-443). N10.1 `d257bf64`: Suche ohne Würfel, PER-Probe nur für verborgene Dinge (ENT-446).
- **Beobachtung:** Strengeempfinden bei .270 in User21 beobachten; Resolver-Konsolidierung (Review .190) nur bei Befund Fable F2/F3/F7, W12: Reiseabsicht und Mitreisende nicht in allen Pfaden konsistent; bekannte unterbrochene Etappe fortsetzbar, kein unfreiwilliges Zurücklassen. Explizites Alleingehen bleibt. .280 (502b4c76): F2, F3 und F7 behoben (Fortsetzung, Etappe nach lokalem Schritt, folgende Begleiter gehen auf jedem Schritt mit, ENT-313). GPT-280-01/02: bei mehrteiliger Reise, vorangehender nicht bestätigter Etappe, benanntem Halt, Fortsetzung und ausdrücklich alleingehen dieselbe tatsächliche Etappe für Ziel, Mitreise und Ankunft verwenden. Nur statisch geprüft; Host-/Rot-Grün-Gegenproben ausstehend. .281 (Etappen 2/3, ENT-313): Mitreise nach einer Regel für GO, Rückweg, Fortsetzung und Torgang; „allein weiter“ nimmt keine Folgenden mit; beim ausdrücklichen Alleingehen zählt das Tor nur Alaric; ob ein lokaler Ansatz zu nahen Orten außerhalb einer Siedlung führen darf, ist offene Fachfrage (OR282; heute Reise) User24 (.283), M61/M62: ausdrücklich aus dem Bad hinausgehen und Händler suchen; Erzähler betritt den nur gemeldeten Laden, die Ortsprüfung verwirft den Eintritt und der Fold behält das Bad. Der gewählte Ausgang geht verloren. Mit Originalantwort reproduziert und unabhängig gegengeprüft. Nutzerklarstellung ENT-400: Der erzählte Eintritt ist hier zulässig. Der belegte Fehler ist der im Bad verbliebene Spielstand. User24: Ladeneintritt trotz ausdrücklicher Weggrenze in einer technischen Gegenprobe. Auf Spielerentscheidung im natürlichen Spiel beobachten (ENT-401). .286: im persönlichen Spiel beobachten – falsche ferne bekannte Id innerhalb einer Siedlung oder eines Landes (nur Drittsiedlungsgrenze), Schlaf ohne needs-Verknüpfung, Aufnahme und Weitergabe desselben neuen Gegenstands in einer Nachricht (Abnahme .286 §11).
- **Spielerwunsch:** User24: Bei offener Händlersuche bevorzugt Geschäfte zeigen und wählen lassen. Ein passender erzählter Ladeneintritt im selben Zug ist ebenfalls willkommen (ENT-400).
- **Quellenhinweise aus Bericht D:** K10, U05C–U20, O1/O2
- **Aliase:** `INV:H-D11`, `REG:WELT-09`
- **Historische Kennungen:** `141.TRV.01`, `141.TRV.02`, `141.TRV.05`, `141.TRV.07`, `141.TRV.08`, `K20.K10`, `FP190O.resolver`, `SU05C.raeume`
- **Siehe:** [WELT-23](#welt-23), [ENT-69](#ent-69), [ENT-311](#ent-311), [ENT-313](#ent-313), [ENT-400](#ent-400), [ENT-401](#ent-401), [ENT-402](#ent-402), [ENT-403](#ent-403), [ENT-404](#ent-404), [ENT-405](#ent-405), [ENT-407](#ent-407), [ENT-408](#ent-408), [ENT-443](#ent-443), [ENT-446](#ent-446)
- **Belege:** [Kanon §2](../02_DESIGN_KANON.md#2-zuständigkeiten-von-llm-und-engine) · [Kanon §4](../02_DESIGN_KANON.md#4-allgemeines-pacing-und-quality-of-life) · [Bericht D §3 (WELT-09)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#31-welt-pulse-orte) · [Nutzerentscheidung und GPT-Präzisierung E1](../testrun_10b/user-20261130-143042-276/PATCHENTSCHEIDUNG_277.md#e1) · [Claude-Gegenreview User21-Fortsetzung (R2-05–08)](../testrun_10b/user-20261130-143042-276/fortsetzung_2/CODEX_GEGENREVIEW.md) · [Abnahme und Installation .277](../recherche/AVERETH_277_USER21_KORREKTUREN_ABNAHME_UND_INSTALLATION.md) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_279_FABLE_CODE_REVIEW.md#bestaetigte-nutzerentscheidungen-fable-code-review) · [Abnahme .280 (technische Restkorrekturen, 502b4c76)](../recherche/AVERETH_280_TECHNISCHE_RESTKORREKTUREN_ABNAHME_UND_INSTALLATION.md#2-abdeckungsmatrix) · [Unabhängiger GPT-Diffreview .280 und Restabgleich](../recherche/AVERETH_280_GPT_DIFFREVIEW.md) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md) · [Serienbericht .282 §14 (OR282-Korrektur)](../recherche/AVERETH_282_NATUERLICHE_OPENROUTER_SPIELTESTSERIE.md#14-eigene-neubewertung-und-gezielte-korrektur-or282-claude) · [Unabhängiger OR282-Codegegenreview und Abschluss (§15–§17)](../recherche/AVERETH_282_NATUERLICHE_OPENROUTER_SPIELTESTSERIE.md#17-unabhängige-gpt-restabnahme-c01) · [User24: gewählter Ausgang und offene Händlersuche](../testrun_10b/user-20261202-204327-283/REVIEW.md) · [User24: Klarstellung des Spielers nach dem Gegenreview](../testrun_10b/user-20261202-204327-283/USER_FEEDBACK_REVIEW.md#haendlerwahl) · [User24: Spielerentscheidung nach dem technischen Fixreview](../testrun_10b/user-20261202-204327-283/USER_FEEDBACK_REVIEW.md#weggrenze) · [Abnahme .286 (offene Reisearchitektur)](../recherche/AVERETH_286_REISEKONSOLIDIERUNG_ABNAHME.md) · [Optimierung und GPT-Gegenreview OPT](../recherche/AVERETH_OPT_REISEKONTINUITAET.md) · [Abschließender GPT-Gegenreview .286 und User26-Installation](../recherche/AVERETH_286_REISEKONSOLIDIERUNG_ABNAHME.md#15-abschließender-gpt-gegenreview-und-vorbereitung-user26-06122026) · [Abnahme .287 (lokale Szene, Jagdsuche)](../recherche/AVERETH_287_USER26_KORREKTUREN_ABNAHME.md)

<a name="welt-10"></a>

### WELT-10 · Fail-forward bei Hindernissen; faire, vorher erkennbare Natur- und Sturzgefahren

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** gewünscht – Nutzer (Spielerfeedback) (Fachplan .208 §2 stellte tödliche Sturzsimulation zurück) · **Forschung:** G
- **Spielerwunsch:** User09
- **Quellenhinweise aus Bericht D:** U09, Fachplan .208 §2
- **Aliase:** `REG:WELT-10`, `HIS:IK-G06`
- **Historische Kennungen:** `FP208.natur`
- **Belege:** [Fachplan .208](../patch_plans_10b/FACHPLAN_208_TAGESBOARD_UND_KAMPFAKTIONEN.md) · [Bericht D §3 (WELT-10)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#31-welt-pulse-orte) · [Bericht HIS §4 (IK-G06)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen)

<a name="welt-11"></a>

### WELT-11 · Vorsicht beim Rasten: Wache und geschütztes Lager

- **Umsetzung:** umgesetzt · **Entscheidung:** beschlossen – Nutzer (Forschung B, 30.11.2026) (U6-B umgesetzt in .278 (B1): Gefahrenfolgen, nicht Häufigkeit) · **Forschung:** B
- **Besitzstand:** .278 B1 (U6, ENT-62/130/131): Wache (Begleitertaktik oder Alaric ausdrücklich) mit Wahrnehmungsprobe gegen eine Gefahr der Rast, Hinterhalt nur ungesehen (unseen); Wachende ohne Erholung; Wetterschutz bei tatsächlichem Lager (Überhang, Höhle, Dach, aufgeschlagenes eigenes Zelt) lässt Wetterhindernisse draußen
- **Beobachtung:** watch kostet auf .276 Regeneration, PULSE berücksichtigt es nicht. Dachwortschutz ist bestehender Rastbestand, keine Abnahme des neuen Verhaltens. Fable F4/F6 und V1/W8: temporäres unseen von echter Verborgenheit trennen, Ortsmerkmale statt Namensunterstrings; falsche Wach-/Schutzdeutung als Befund, typisierte Evidenz später gezielt. Wach-Gegenwert unverändert. .280 (502b4c76): F4 und F6 behoben; V1 (Wach- und Unterstandswörter, typisierte Felder) bleibt offen. .281 (Etappe 4 a98e8fcc): V1 behoben: Wache und Unterstand als typisierte Planner-Felder activity.watch und activity.shelter (Objekt-ID, Menge, Halter in der folgenden Gruppe) statt Wortmuster; ohne Feld weder Wache noch Zeltschutz; Regel unverändert.
- **Bedingung:** Umsetzung gesondert zu beauftragen.
- **Leitplanke:** Keine Senkung der PULSE-Chance, kein zweiter PULSE-Wurf, keine pauschale Sicherheit vor Monstern, kein Dauerstealth oder komplexes Lagersystem.
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `src/v4/pulse.js shelterOf/watchersOf/pulseClaimPause` · `src/v4/world.js comesUnseen` · `content/rules.json pulse.pause.watch/shelter_words`
- **Quellenhinweise aus Bericht D:** AIR Z. 64
- **Aliase:** `REG:WELT-11`
- **Siehe:** [WELT-03](#welt-03), [ENT-39](#ent-39), [ENT-62](#ent-62), [ENT-312](#ent-312), [ENT-309](#ent-309)
- **Belege:** [Recherche 28.10. §4.1](../recherche/AI_RPG_RECHERCHE_20261028.md#41-gefahr-bei-rast-warten-und-reise-nutzerfeedback-6a) · [Bericht D §3 (WELT-11)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#31-welt-pulse-orte) · [Nutzerentscheidung und GPT-Präzisierung U6](../recherche/AVERETH_276_FORSCHUNG_B_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#u6) · [Forschung B (Abschlussbericht)](../recherche/AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE.md) · [Abnahme .278](../recherche/AVERETH_278_B1_C0_ABNAHME_UND_INSTALLATION.md) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_279_FABLE_CODE_REVIEW.md#bestaetigte-nutzerentscheidungen-fable-code-review) · [Abnahme .280 (technische Restkorrekturen, 502b4c76)](../recherche/AVERETH_280_TECHNISCHE_RESTKORREKTUREN_ABNAHME_UND_INSTALLATION.md#2-abdeckungsmatrix) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="welt-12"></a>

### WELT-12 · PULSE: bekannte Personen bevorzugen; Gespräche vor neuen Anlässen schützen

- **Umsetzung:** teilweise · **Entscheidung:** beschlossen – Nutzer (Forschung B, 30.11.2026) (U4-B und U5-B; U12-B zur passenden Weltverankerung) · **Forschung:** B
- **Besitzstand:** .281 (Fachplan B Paket 2, Etappe 10 1f8f09d6; 2D/2E): plausible Wiederbegegnung als optionaler Hinweis am gemeinsamen Hinweisplatz (NOT YET SHOWN, erst die erzählte Ankunft) für eine lebende, abwesende, nicht zur Party gehörende und nicht in Gewahrsam befindliche Person mit gemeinsamer Erinnerung, zuletzt im Gebiet bzw. am Etappenziel; eine ausgesprochene Absicht (C-2, X-02) erhöht nur die Präferenz; weicher Gesprächsschutz als Zusatzsatz zur Spielart bei Gesprächspartner im Szenenfenster ohne Bedrohung, Gefahr unverändert.
- **Offener Rest:** Wiederbegegnung reisender Rollen (Fuhrmann, Händler) unterwegs nur über eine typisierte Quelle möglich (Entscheidungsbedarf Etappe 10; keine Wortliste über occupation, ENT-309); schwere Verletzung außerhalb des Kampfes als Zustandshinweis nicht typisiert.
- **Beobachtung:** Plan A (Rückkehrschutz) bereits umgesetzt: world.js 293–316, 649, 4042; Präferenz und Gesprächsschutz noch nicht. Forschung C: gemeinsame Geschichte und Salienz liefern das Beziehungssignal; ausgesprochene Absichten die Ortsbindung. .281: Stärke der Präferenz X-02 als Entscheidungsbedarf (Etappe 11); Gegenreview 2 Nr. 12: geheimer Wohnort oder Beruf nie im Personenhinweis.
- **Bedingung:** Rest nach Nutzerentscheidung bzw. typisierter Quelle; natürliche Bewährung ausstehend.
- **Leitplanke:** Keine feste Quote, kein Teleport, keine automatische Anwesenheit, kein neuer Gesprächszustand; Motivvarianten separat WELT-20. Belegte Absicht erhöht nur plausible Wiederkehrpräferenz, keine Anwesenheitsgarantie; Kontextsalienz ist keine Begegnungsquote.
- **Quellenhinweise aus Bericht D:** PUL §10.1/10.2, NPC-B1-Plan
- **Aliase:** `INV:H-B08`, `REG:WELT-12`, `HIS:IK-B02`
- **Historische Kennungen:** `RPULSENPC.B`, `RPULSENPC.C`, `FPPULSEA.A`
- **Siehe:** [WELT-16](#welt-16), [WELT-20](#welt-20), [ENT-60](#ent-60), [ENT-61](#ent-61), [ENT-68](#ent-68), [NPC-14](#npc-14), [NPC-16](#npc-16), [ENT-90](#ent-90), [ENT-91](#ent-91), [ENT-92](#ent-92)
- **Belege:** [Tiefenanalyse 15.11.](../recherche/PULSE_NPC_E2_E3_SPIELGEFUEHL_TIEFENANALYSE_2026-11-15.md) · [PULSE/NPC-Analyse §9/§10](../recherche/PULSE_NPC_E2_E3_SPIELGEFUEHL_TIEFENANALYSE_2026-11-15.md) · [Fachplan PULSE-NPC A](../patch_plans_10b/FACHPLAN_PULSE_NPC_A_BEGEGNUNGSBUCHUNG_2026-11-15.md) · [Bericht D §3 (WELT-12)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#31-welt-pulse-orte) · [Bericht HIS §4 (IK-B02)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [Nutzerentscheidung und GPT-Präzisierung U4](../recherche/AVERETH_276_FORSCHUNG_B_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#u4) · [Nutzerentscheidung und GPT-Präzisierung U5](../recherche/AVERETH_276_FORSCHUNG_B_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#u5) · [Nutzerentscheidung und GPT-Präzisierung U12](../recherche/AVERETH_276_FORSCHUNG_B_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#u12) · [Forschung B (Abschlussbericht)](../recherche/AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE.md) · [Forschung C (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md) · [Nutzerentscheidung und GPT-Präzisierung C4](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c4) · [Nutzerentscheidung und GPT-Präzisierung C5](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c5) · [Nutzerentscheidung und GPT-Präzisierung C6](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c6) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="welt-13"></a>

### WELT-13 · Städte-Grundgerüst / Stadtgenerator; Offline-Prüfung des Ortsgraphen

- **Umsetzung:** teilweise · **Entscheidung:** gewünscht – Nutzer (Nutzeridee Mauer + Distrikte (Diskussion 29.11.)) · **Forschung:** G
- **Besitzstand:** Gewerbe je Siedlungsgröße (settlement.js); Szene als Standard, `scene.approaching` (.269)
- **Offener Rest:** Generator für Mauer/Distrikte, Ortsgraph-Prüfung; größenabhängige Viertel als späteres Paket
- **Beobachtung:** Forschung G: Siedlungseigenart als WELT-25 vorgeschlagen (wirkt beim ersten Besuch). Forschung I: Siedlungsbaukasten mit zehn Siedlungsarten, zwölf Gesellschaftsformen und größenabhängigem Viertel-Rahmen ohne feste Viertelzahl.
- **Leitplanke:** keine feste Viertelzahl
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `src/v4/settlement.js`
- **Quellenhinweise aus Bericht D:** DOR, CRAFT #4
- **Aliase:** `INV:H-B09`, `REG:WELT-13`, `HIS:IK-B10`
- **Historische Kennungen:** `RDISK.stadt`, `RUSER16.B`
- **Siehe:** [WELT-21](#welt-21), [ENT-64](#ent-64), [WELT-25](#welt-25)
- **Belege:** [Diskussion 29.11.](../recherche/DISKUSSION_ORT_REISE_ENGINE_ZUERST_20261129.md) · [User16](../recherche/AVERETH_USER16_ORTS_UND_SZENENARCHITEKTUR_ENTSCHEIDUNGSVORLAGE.md) · [Bericht D §3 (WELT-13)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#31-welt-pulse-orte) · [Bericht HIS §4 (IK-B10)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [Nutzerentscheidung und GPT-Präzisierung U8](../recherche/AVERETH_276_FORSCHUNG_B_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#u8) · [Forschung G (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md) · [Forschung I, Beleg 03](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/03_SIEDLUNGSBAUKASTEN.md)

<a name="welt-14"></a>

### WELT-14 · Obhut von Bodenobjekten als Zustand (Diebstahl, Fundsachen, Lager)

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** vorgeschlagen – Reviewer (Gegenreview .275 §9) (Architekturfrage) · **Forschung:** G
- **Quellenhinweise aus Bericht D:** F275 §9
- **Aliase:** `REG:WELT-14`
- **Belege:** [Bericht D §3 (WELT-14)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#31-welt-pulse-orte)

<a name="welt-15"></a>

### WELT-15 · PULSE Paket D: Auswertung und Feinjustierung

- **Umsetzung:** teilweise · **Entscheidung:** zurückgestellt – Nutzer (Forschung B, 30.11.2026) (U3-A: keine weitere Chancenänderung; übrige Paket-D-Optionen nicht freigegeben.) · **Forschung:** B
- **Besitzstand:** .269 änderte Chance und Zählweise außerhalb des Pakets (ENT-47); .269: additive Chance (Basis 3, Umgebung, Tageszeit, +1 je Fehlwurf bis +10, Kappe 40 %) nach User19
- **Offener Rest:** Weitere natürliche Auswertung; Abklingzeit/Häufung, Stadt-danger nachts, Reset nach Kampf, Lernen als geeigneter Zug, „Rast, dann Reise“ weiterhin nicht beschlossen. U2 ersetzt F1-a als künftige Zielregel, siehe WELT-02. Diagnose zu Arten, Weltbelegen, Anknüpfung und tatsächlichen Folgen als Auswertung in Forschung B.
- **Bedingung:** Weitere natürliche Daten; keine weitere Chancenänderung ohne Entscheidung.
- **Leitplanke:** Kanon §8 seit 6823a292 an .269 angeglichen; U3-A lässt Dungeonformel und Ausschlüsse unverändert.
- **Aliase:** `INV:H-B02`, `HIS:IK-B01`
- **Historische Kennungen:** `KAN.pulseD`, `S2111.pulseD`, `R269.pulse`, `SU19.pulse`, `RUIEV.F1b`, `FPPULSE.10`
- **Siehe:** [WELT-01](#welt-01), [ENT-47](#ent-47), [WELT-02](#welt-02), [ENT-58](#ent-58), [ENT-59](#ent-59)
- **Belege:** [PULSE-Umsetzungsplan Paket D](../patch_plans_10b/PULSE_W5_W7_TECHNISCHER_UMSETZUNGSPLAN.md) · [Abnahme .269 (additive Formel)](../recherche/AVERETH_269_USER19_PULSE_KONTINUITAET_ABNAHME.md) · [PULSE-Plan §6/§10](../patch_plans_10b/PULSE_W5_W7_TECHNISCHER_UMSETZUNGSPLAN.md) · [Codebeleg C22](../recherche/AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/codebelege_ausgabe.md) · [Bericht HIS §4 (IK-B01)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [Nutzerentscheidung und GPT-Präzisierung U2](../recherche/AVERETH_276_FORSCHUNG_B_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#u2) · [Nutzerentscheidung und GPT-Präzisierung U3](../recherche/AVERETH_276_FORSCHUNG_B_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#u3) · [Forschung B (Abschlussbericht)](../recherche/AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE.md)

<a name="welt-16"></a>

### WELT-16 · Fremde Abenteurergruppen und wiederkehrende Abenteurer

- **Umsetzung:** teilweise · **Entscheidung:** vorgeschlagen – Katalog (141er) · **Forschung:** B/G
- **Besitzstand:** Abenteurergruppen auf Dungeonebenen; benannte fremde Gruppen in Living Dungeons, fremde Clears ohne PC-Credit
- **Offener Rest:** wiederkehrende Abenteurer außerhalb von Dungeons
- **Beobachtung:** Forschung G: etablierte Dungeon-Gesellschaften als bekannte Gruppen unterwegs (Narrator) und gefallene Gesellschaft als Zyklusmerkmal/Anker (G-04/G-38).
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `src/v4/living.js:414`
- **Aliase:** `INV:H-B07`, `HIS:IK-B08`
- **Historische Kennungen:** `141.NPC.10`, `141.DUN.12`
- **Siehe:** [WELT-12](#welt-12), [ENT-60](#ent-60), [QUEST-04](#quest-04), [WELT-24](#welt-24)
- **Belege:** [Codebeleg C19](../recherche/AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/codebelege_ausgabe.md) · [Kanon §7](../02_DESIGN_KANON.md#7-dungeon-design-langfristig-verbindliche-videospielstruktur) · [Bericht HIS §4 (IK-B08)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [Nutzerentscheidung und GPT-Präzisierung U4](../recherche/AVERETH_276_FORSCHUNG_B_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#u4) · [Forschung G (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md)

<a name="welt-17"></a>

### WELT-17 · Routenbewertung / Gefahrenkarte (sicherer, normaler, gefährlicher Weg)

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** vorgeschlagen – Nutzer (PULSE-Designidee User19) (in .269 ausdrücklich nicht umgesetzt) · **Forschung:** B
- **Offener Rest:** braucht kanonische Geografie, Verkehr und Wachen
- **Beobachtung:** Forschung B: bekannter Weg −3 Prozentpunkte mit geringer simulierter Wirkung; keine Änderung der Routenbewertung beschlossen. Forschung I: Wegstufen und Wegkanten (WELT-28) wären die geforderte kanonische Geografie; Routenbewertung selbst bleibt offen.
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `content/rules.json pulse.additive.note „No route rating“`
- **Aliase:** `HIS:IK-B07`
- **Belege:** [Abnahme .269](../recherche/AVERETH_269_USER19_PULSE_KONTINUITAET_ABNAHME.md) · [Bericht HIS §4 (IK-B07)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [Forschung B (Abschlussbericht)](../recherche/AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE.md) · [Forschung I, Beleg 01](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/01_GEOGRAFIE_UND_REISE.md)

<a name="welt-18"></a>

### WELT-18 · Wetter und Ressourcen als PULSE-Modifikatoren

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** zurückgestellt – Reviewer (Claude 15.11.) („jetzt nicht begründet“) · **Forschung:** B
- **Beobachtung:** U6 betrifft Gefahrenfolgen beim Rasten, keine neuen Wettermodifikatoren der PULSE-Chance.
- **Aliase:** `HIS:IK-B09`
- **Belege:** [Tiefenanalyse 15.11. §2](../recherche/PULSE_NPC_E2_E3_SPIELGEFUEHL_TIEFENANALYSE_2026-11-15.md) · [Bericht HIS §4 (IK-B09)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [Nutzerentscheidung und GPT-Präzisierung U6](../recherche/AVERETH_276_FORSCHUNG_B_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#u6)

<a name="welt-19"></a>

### WELT-19 · PULSE-Fenster an passende Weltbelege binden (Vorschattung)

- **Umsetzung:** umgesetzt · **Entscheidung:** beschlossen – Nutzer (Forschung B, 30.11.2026) (U12; Zielrichtung, keine Implementierungsfreigabe) · **Forschung:** B/G
- **Besitzstand:** .281 (Fachplan B Paket 2, Etappe 10 1f8f09d6; 2A): Weltbeleg des offenen Fensters, höchstens einer, gewählt mit dem eigenen Wurf, nur gebuchter Zustand: im Dungeon höchstens die Art des nächsten freien Minions, draußen eine etablierte Population des Gebiets (bei meeting nur eine harmlose), ein sichtbares Ortsmerkmal, ein früherer eigener Kampf am Ort; Atmosphäre gleichberechtigt; erste B-Quelle des Hinweisplatzes; Diagnose in pulse.rolled/auth.pulse.
- **Beobachtung:** 8/18 Prototyp-Kandidaten, darunter mindestens eine unplausible Wiederbegegnung; kein Beleg natürlicher Erzählqualität. Forschung G: Weltanker (WELT-24) als Ziele der Vorschattung vorgeschlagen. .281: Kampfstelle als Beleg nur statisch geprüft; Weltanker als Ziele der Vorschattung erst mit G-M1 (WELT-24).
- **Bedingung:** Mit .281 beauftragt und umgesetzt (Fachplan B Paket 2); natürliche Bewährung ausstehend.
- **Leitplanke:** Spuren dürfen auch Atmosphäre bleiben. Keine verborgenen Gegner, Bossidentitäten, Raumstrukturen, garantierte Folgehandlung oder neue Buchung durch den Hinweis; Neues bleibt gleichberechtigt.
- **Siehe:** [ENT-68](#ent-68), [WELT-01](#welt-01), [WELT-06](#welt-06), [WELT-07](#welt-07), [WELT-24](#welt-24)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung U12](../recherche/AVERETH_276_FORSCHUNG_B_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#u12) · [Forschung B (Abschlussbericht)](../recherche/AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE.md) · [Forschung G (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="welt-20"></a>

### WELT-20 · PULSE-Vielfalt innerhalb der Arten und weiches Motivgedächtnis

- **Umsetzung:** umgesetzt · **Entscheidung:** beschlossen – Nutzer (Forschung B, 30.11.2026) (U12; Zielrichtung, keine Implementierungsfreigabe) · **Forschung:** B/G
- **Besitzstand:** .281 (Fachplan B Paket 2, Etappe 10 1f8f09d6; 2B/2C): Spielarten je Art (rules.json pulse.cues, 7–8 für meeting, life, trouble, trace, strange) mit Haltung ignore/watch/follow up, seltene bemerkenswerte Spielart (rare_cue, etwa 1 von 20, trace/strange in Wildnis und Dungeon, nie Wertvolles) und Ortsmotive (place_motifs über Kopfnomen und Ortsdaten), alles aus dem Fensterwurf; Motivzeile mit den letzten zwei tatsächlichen Vorfällen, entfällt bei gleichem Thread oder gleicher Population; Diagnosefelder Weltbeleg, Motiv und genutzter Hinweis.
- **Beobachtung:** Artenschutz funktioniert bereits (.276); Motivwiederholung ist davon verschieden. Forschung G: seltene rein erzählerische Spielarten ohne Wert (G-01); mechanischer Wert nur aus Weltankern (G02-Farmhebel). .281: obstacle und danger behalten ihre Cues; Chance, Artenverteilung und Dungeonformel unverändert. Zusatzkosten je offenem Fenster offline 9–70 Tokens (Messblatt E10); natürliche Wirkung nicht gemessen.
- **Bedingung:** Mit .281 beauftragt und umgesetzt (Fachplan B Paket 2); natürliche Bewährung ausstehend.
- **Leitplanke:** Keine feste Quote oder neue PULSE-Würfe; unabhängige Motivwiederholungen vermeiden, tatsächliche zusammenhängende Wiederholungen ausdrücklich erlauben. Gewöhnliches Weltleben, neue und bekannte Ereignisse bleiben gleichberechtigt.
- **Siehe:** [ENT-68](#ent-68), [WELT-01](#welt-01), [WELT-12](#welt-12), [WELT-15](#welt-15), [WELT-24](#welt-24), [ENT-161](#ent-161), [ENT-148](#ent-148)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung U12](../recherche/AVERETH_276_FORSCHUNG_B_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#u12) · [Forschung B (Abschlussbericht)](../recherche/AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE.md) · [Forschung G (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md) · [Bestätigte Forschung-G-Entscheidung](../recherche/AVERETH_276_FORSCHUNG_G_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#g1) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="welt-21"></a>

### WELT-21 · Markttage, Feste und Händlerzüge als begrenzter Siedlungskalender

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** beschlossen – Nutzer (Forschung B, 30.11.2026) (U8; Zielrichtung, keine Implementierungsfreigabe) · **Forschung:** B/G
- **Offener Rest:** Wenige konsistent abgeleitete besondere lokale Tage aus Seed, Siedlung und Spieltag.
- **Beobachtung:** Forschung G: G03: reisende Händler als reine Fahrplanfunktion (deterministisch, ohne Zustand) möglich; Fest in einer Tagessitzung 2–7 % sichtbar, Händler-Wiedersehen nach 10–30 Spieltagen; Siedlungseigenart (WELT-25) zuerst empfohlen. Fachplan I §4.5: Wochentage Hearthday bis Restday als reine Funktion des Spieltags; keine automatische Händler-Schließung. Lorebook-Endkandidat v0.15 (d847e975, nicht installiert): Wochentage und Feste nur als Erzählerwissen (CALENDAR, CUSTOM); Day 1 ist ein Hearthday, Feste bleiben Erinnerung oder Vorbereitung; kein Siedlungskalender, keine Engine-Zeile; Restday schließt weder Händler noch Gildenhalle. Nutzerbewertung 06.12.2026 (Lorebook-Bericht §10): Feste und Jahreszeiten bleiben vorerst erzählerische Weltgestaltung, der Wochentag als Engine-Zeile eine spätere kleine Erweiterung (ENT-279); kein Auftrag.
- **Bedingung:** Später mit Forschung G/Stadtgrundgerüst; nicht erster PULSE-Patch.
- **Leitplanke:** Keine Hintergrundsimulation, keine automatisch gebuchten konkreten NPCs, Waren, Preise oder Aufträge; tatsächliche Ereignisse erzählen und buchen.
- **Siehe:** [ENT-64](#ent-64), [WELT-13](#welt-13), [WELT-25](#welt-25), [ENT-155](#ent-155), [ENT-208](#ent-208), [ENT-279](#ent-279)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung U8](../recherche/AVERETH_276_FORSCHUNG_B_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#u8) · [Forschung B (Abschlussbericht)](../recherche/AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE.md) · [Forschung G (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md) · [Forschung G Prototyp G03](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN/ausgaben/g03_kalender_wanderhaendler.json) · [Bestätigte Forschung-G-Entscheidung](../recherche/AVERETH_276_FORSCHUNG_G_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#g8) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md#bestaetigte-nutzerentscheidungen-forschung-i) · [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview](../recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-i) · [Abschlussbericht Lorebook v0.15 §3, §10](../recherche/AVERETH_LOREBOOK_V015_ABSCHLUSSBERICHT_2026-12-06.md#10-offene-fragen-bewertung-durch-den-nutzer-06122026)

<a name="welt-22"></a>

### WELT-22 · Abgeleitete Entwicklungsstände offener Angelegenheiten

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** beschlossen – Nutzer (Forschung B, 30.11.2026) (U9; Zielrichtung, keine Implementierungsfreigabe) · **Forschung:** B/C
- **Offener Rest:** Nach Gerüchten schrittweise situationsgebundene Entwicklungsanlässe aus vorhandenem Thread und verstrichener Spielzeit ableiten.
- **Beobachtung:** C: erst später optionaler Entwicklungsanlass für tatsächliche Wiederkehr; Alter allein erzeugt keine neue Tatsache.
- **Bedingung:** Nach WELT-05 und natürlichem Bedarfsbeleg.
- **Leitplanke:** Alter allein ist kein Ausgang, keine Verschlimmerung und keine neue Tatsache. Keine Tick-Prozesse oder neue Zustandsbank; tatsächliche Folgen erst durch plausiblen erzählten und gebuchten Vorgang; keine Pflichtquest.
- **Siehe:** [ENT-65](#ent-65), [WELT-04](#welt-04), [WELT-05](#welt-05), [WELT-06](#welt-06), [QUEST-10](#quest-10), [ENT-92](#ent-92), [NPC-16](#npc-16)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung U9](../recherche/AVERETH_276_FORSCHUNG_B_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#u9) · [Forschung B (Abschlussbericht)](../recherche/AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE.md) · [Forschung C (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md) · [Nutzerentscheidung und GPT-Präzisierung C6](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c6)

<a name="welt-23"></a>

### WELT-23 · Organische Ortskenntnis getrennt vom Weltbestand (Startwissen)

- **Umsetzung:** umgesetzt · **Entscheidung:** beschlossen – Nutzer (User21/.277, 30.11.2026) (E1-B; umgesetzt in .277 (technisch abgenommen; GPT-Diffreview ausstehend)) · **Forschung:** B/G
- **Besitzstand:** .277 (K3): neue Kampagne kennt Standort, Startstadt mit Gildenhalle und Reich; übrige Orte bestehen mit fester Identität als „unknown“ und werden nur durch Bericht (place.reported), gelesenes Gildenbrett oder Ankunft bekannt (Ereignisse, revisionssicher). Resolver ohne zweiten Ort gleichen Namens; Wege & Ziele, #go und Modellkataloge nur Bekanntes; Freitext darf zu einem genannten Ort aufbrechen.
- **Beobachtung:** Auf .276 zeigt Weiter weg bereits Asterhall und Glimmerdeep, obwohl die Begrüßung nur Glassmere und Caelreth nennt. Fable F13: Erstmeldung eines unbekannten Orts doppelt gebucht (reportPlace); kleiner Idempotenzfix offen. .280 (502b4c76): F13 behoben: die erste Ortsmeldung einmal. .281 (Etappen 1/12): habitatPlace nutzt das Ortsbuch, „the X“ ergibt keinen zweiten Jagdort neben X; Brett und Jagdorte werden erst mit bestätigtem Lesen Spielerwissen (R1, ENT-351); die Annahme eines ungelesenen Angebots bucht Lesen und Ort (Gegenreview 2 Nr. 7).
- **Bedingung:** Natürliche Bewährung in User22 beobachten (meldet der Extractor erzählte Orte; findet der Spieler genug Ziele).
- **Leitplanke:** Kanonische Weltidentitäten behalten; Narrator kann Auskunft geben; keine Pflichtsuche, keine Duplikate oder Spoiler. K3 bei größerem Eingriff gesondert entscheiden.
- **Siehe:** [WELT-09](#welt-09), [ENT-69](#ent-69), [ENT-74](#ent-74), [ENT-85](#ent-85), [QUEST-09](#quest-09), [ENT-318](#ent-318)
- **Belege:** [User21 GPT-Erstreview](../testrun_10b/user-20261130-143042-276/REVIEW.md) · [User21 unabhängiger Gegenreview](../testrun_10b/user-20261130-143042-276/CODEX_GEGENREVIEW.md) · [User21 Spielerfeedback](../testrun_10b/user-20261130-143042-276/originals/feedback.txt) · [Nutzerentscheidung und GPT-Präzisierung E1](../testrun_10b/user-20261130-143042-276/PATCHENTSCHEIDUNG_277.md#e1) · [Forschung D (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR.md) · [Nutzerentscheidung und GPT-Präzisierung N2](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n2) · [Nutzerentscheidung und GPT-Präzisierung N13](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n13) · [Abnahme und Installation .277](../recherche/AVERETH_277_USER21_KORREKTUREN_ABNAHME_UND_INSTALLATION.md) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_279_FABLE_CODE_REVIEW.md#bestaetigte-nutzerentscheidungen-fable-code-review) · [Abnahme .280 (technische Restkorrekturen, 502b4c76)](../recherche/AVERETH_280_TECHNISCHE_RESTKORREKTUREN_ABNAHME_UND_INSTALLATION.md#2-abdeckungsmatrix) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="welt-24"></a>

### WELT-24 · Weltanker: verborgene Fundstätten, Besonderheiten und Legenden als Weltbestand

- **Umsetzung:** teilweise · **Entscheidung:** beschlossen – Nutzer (Forschung G, 30.11.2026) (G1-B, G2-B, G12-B; Zielrichtung, keine Implementierungsfreigabe) · **Forschung:** G
- **Besitzstand:** .281 (Etappe 12 87016676, G-M0/G-K4): ein Ankerkern (anchors.js, gefalteter Bestand s.anchors) für D und G mit Etablierung, Bindung, Fund-Schnittstelle, Sichtbarkeit je Publikum, Ownership und Validierung; Typbezeichnung der Ortsanker site; Anker überstehen den generischen Dungeonreset, echter Verlust bleibt; gemeinsame gemischte Auswahl rng.js mixed* mit Gleichverteilungstest. Genutzt von D1a (Orts- und Objektanker).
- **Offener Rest:** Weltanker unabhängig von Gildenaufträgen (G-M1 Fundstätten, außergewöhnliche Individuen, Meister, Händler, Legenden): stabile, nicht beliebig neu erzeugbare Weltidentitäten mit Inhalt aus geschlossenem Gebietsrang-Katalog (Ausrüstung, Material, Trank, Wissen, Lehrquelle, später echter Dungeon); Hinweise durch Gerüchte, Karten, Spuren und NPCs; sichtbare Funde direkt, verborgene mit belegter Erkundung/Suche; einmalig. Langfristig wenige feste Legendenanker.
- **Beobachtung:** G01: 17 persönliche Läufe ohne Fundstätte, ohne im Spiel entdeckten Dungeon, nur F-Funde. G02: weltverankerte Besonderheiten Farmhebel 0,13–0,17 gegenüber 4,5–5,1 bei Fensterspielarten mit Wert. Forschung I: Katalog von Fundstätten- und Schauplatztypen mit Abgrenzung echter Dungeon/Fundstätte/gewöhnlicher Ort/Habitat; Legenden L0–L6 mit Überresten als Weltanker. Fachplan I: gewöhnliche organische Orte und Funde bleiben möglich; besondere Fundstätten und einzigartige Belohnungen über D/G-Anker. D/G-Ankerobjekte und besondere Fundstätten vor generischer Resetbereinigung schützen; explizite tatsächliche Zerstörung bleibt möglich. R5 vor D1a/G-M6 abnehmen; Gründungsbelohnung dauerhaft einmalig. .281: Ankerorte in Dungeons (Etagenbindung) werden derzeit abgelehnt, Entscheidungsbedarf Etappe 12; Importzyklus anchors.js → contract_terms.js nur vermerkt (Gegenreview 2).
- **Bedingung:** Ankerkern seit .281; G-M1 bis G-M6 nach natürlicher Bewährung von D1a und ausgeschriebenen Inhalten (Auftrag .281 §2).
- **Leitplanke:** Kein zweiter PULSE-Wurf, kein Fund ohne tatsächlichen Weltvorgang, keine unnötigen Suchwürfe für offen zugängliche Beute, keine neue Chance allein durch Ortsumbenennung/Erfindung, keine Spoiler, keine Pflichtfolge, keine PC-Skalierung; Revision entfernt Fund, Bindung, Wissen und Tat.
- **Spielerwunsch:** User01, User02, User04, User07 (Loot außerhalb von Kämpfen, Banditenverstecke, Wunder in der Welt)
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `src/v4/known.js (.277) 12, 29–43, 68–90` · `src/v4/features.js:254 searchFinds` · `src/v4/living.js:166 establishEvents`
- **Siehe:** [WELT-07](#welt-07), [WELT-19](#welt-19), [WELT-23](#welt-23), [QUEST-01](#quest-01), [QUEST-04](#quest-04), [QUEST-12](#quest-12), [PROG-08](#prog-08), [MON-07](#mon-07), [ENT-30](#ent-30), [ENT-68](#ent-68), [ENT-69](#ent-69), [ENT-74](#ent-74), [ENT-148](#ent-148), [ENT-149](#ent-149), [ENT-159](#ent-159), [ENT-223](#ent-223), [ENT-224](#ent-224), [ENT-303](#ent-303), [ENT-351](#ent-351)
- **Belege:** [Forschung G (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md) · [Forschung G Beleg 02 (natürliche Belege, Fundzensus G01)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN/02_NATUERLICHE_BELEGE.md) · [Forschung G Prototyp G02 (Seltenheitsmodelle)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN/ausgaben/g02_seltenheitsmodelle.json) · [Fachplan D §6 (Anker)](../recherche/AVERETH_FACHPLAN_D_ABENTEUER_UND_QUESTARCHITEKTUR.md) · [Nutzerentscheidung und GPT-Gegenreview](../recherche/AVERETH_276_FORSCHUNG_G_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#g1) · [Forschung I, Beleg 06](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/06_DUNGEONS_UND_BESONDERE_ORTE.md) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md#bestaetigte-nutzerentscheidungen-forschung-i) · [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview](../recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-i) · [Dungeon-/Quest-Gegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_DUNGEONS_QUESTS_EREIGNISARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-dungeon-quest-review) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="welt-25"></a>

### WELT-25 · Siedlungseigenart: feste lokale Identität jeder Siedlung

- **Umsetzung:** teilweise · **Entscheidung:** beschlossen – Nutzer (Forschung G, 30.11.2026) (G8-B; Zielrichtung, keine Implementierungsfreigabe) · **Forschung:** G
- **Besitzstand:** .281 (Etappe 13 fdb3ae4c, G-K2/I-P3): content/lore.json locations[].character für Ashbridge, Alderwatch und Glassmere (Startstädte) sowie Asterhall und Blackgate wörtlich aus Fachplan I Beleg 04 §4, Schema mit geschlossenen Feldern; settlement.js settlementCharacter als einziger Lesepunkt; volle Zeile bei erster Ankunft (Druck-Saat über mixedIndex), Kurzform bei Wiederkehr von außen, Startstadt gilt als besucht; Kontextquelle settlement_character (K, Kappe 160); keine Events, kein Zustandsfeld. .282 (K12 f73e834d; E3-C): Startstadt einmal kompakt im ersten Story-Zug (Spezialität, Wahrzeichen, Brauch), ohne „first visit“, ohne Besuchszähler; Lorebook #47–49 angeglichen.
- **Offener Rest:** Crownheart (Wochentage, I-P1), Cinder Throne und Thornheart (Monstersitz, Gewerbe, M-S offen); Katalog organisch entstandener Siedlungen (O-G12-A); Lesen von institutions, site und trades; Zeilenlänge beobachten.
- **Beobachtung:** Forschung I: G-K2-Vorschläge für alle acht Inhaltssiedlungen und ein 16×16×16-Katalog für organische Siedlungen (O-G12-A). Fachplan I §5: acht Siedlungskarten als G-K2-Basis, Startstädte zuerst; gemischte deterministische Katalogwahl, stabile und veränderliche Merkmale getrennt. .281: Zeile voll 95–130, kurz 46–67 Tokens (Planwerte 25–45 bzw. 12–18); Korpus im Mittel +3,25 Tokens je Zug. E3-C ist entschieden, nicht erneut offen; keine zusätzliche Siedlungsstufe.
- **Bedingung:** Vor dem begrenzten Kalender (WELT-21), weil sie bei jedem ersten Besuch wirkt (G03); Nutzerentscheidung bestätigt; fachliche Ausarbeitung und Freigabe ausstehend.
- **Leitplanke:** Keine automatisch gebuchten NPCs, Waren, Preise oder Aufträge; Eigenart ist Weltlage und Angebotsrahmen, Buchung nur durch tatsächlichen Vorgang (U8-Grundsatz).
- **Spielerwunsch:** User21 (Glassmere als Großstadt erkennbar)
- **Siehe:** [WELT-13](#welt-13), [WELT-21](#welt-21), [HANDEL-09](#handel-09), [QUEST-10](#quest-10), [ENT-64](#ent-64), [ENT-155](#ent-155), [ENT-200](#ent-200), [ENT-201](#ent-201), [ENT-202](#ent-202), [ENT-221](#ent-221), [ENT-290](#ent-290), [ENT-295](#ent-295), [ENT-380](#ent-380)
- **Belege:** [Forschung G (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md) · [Forschung G Prototyp G03 (Kalender/Händler)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN/ausgaben/g03_kalender_wanderhaendler.json) · [Nutzerentscheidung und GPT-Gegenreview](../recherche/AVERETH_276_FORSCHUNG_G_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#g8) · [Forschung I, Beleg 03](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/03_SIEDLUNGSBAUKASTEN.md) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md#bestaetigte-nutzerentscheidungen-forschung-i) · [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview](../recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-i) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md) · [Bestätigte Nutzerentscheidungen E1–E3 und GPT-282-01–04 (01.12.2026)](../recherche/AVERETH_282_KONSOLIDIERTER_RESTABGLEICH_UND_PATCHPLAN.md#bestaetigte-nutzerentscheidungen-282) · [Abnahme .282 §3 (Stand der Nutzerentscheidungen)](../recherche/AVERETH_282_KONSOLIDIERTE_KORREKTUREN_ABNAHME_UND_INSTALLATION.md#3-stand-der-nutzerentscheidungen)

<a name="welt-26"></a>

### WELT-26 · Freiwillige Zwischenzeit auf ausdrücklichen Spielerwunsch

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** zurückgestellt – Reviewer (GPT, Forschung G, 30.11.2026) (Als spätere Idee erhalten (G13-A); keine fachliche oder Produktfreigabe.) · **Forschung:** G
- **Offener Rest:** G-42: längere Zwischenzeit für Lernen, Erholung oder Aufenthalt; keine erzwungenen Zeitsprünge oder automatische Hintergrundsimulation.
- **Bedingung:** Späterer Bedarfsbeleg und gesonderte Nutzerentscheidung.
- **Leitplanke:** Kanon, Spielerhoheit und NPC-Autonomie wahren; kein zusätzlicher Modellaufruf ohne Entscheidung.
- **Siehe:** [PROG-04](#prog-04), [ENT-56](#ent-56), [ENT-66](#ent-66)
- **Belege:** [Forschung G (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md) · [GPT-Gegenreview und Registerentscheidung](../recherche/AVERETH_276_FORSCHUNG_G_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#g13)

<a name="welt-27"></a>

### WELT-27 · Regionale Folgen besonderer Bossereignisse

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** zurückgestellt – Reviewer (GPT, Forschung G, 30.11.2026) (Als spätere Idee erhalten (G13-A); keine fachliche oder Produktfreigabe.) · **Forschung:** G
- **Offener Rest:** G-43: lokale erzählerische Folgen gebuchter Bossereignisse, später ggf. mechanisch bei gesondertem Nachweis. Keine automatische Weltänderung durch bloßen Zeitablauf.
- **Bedingung:** Späterer Bedarfsbeleg und gesonderte Nutzerentscheidung.
- **Leitplanke:** Kanon, Spielerhoheit und NPC-Autonomie wahren; kein zusätzlicher Modellaufruf ohne Entscheidung.
- **Siehe:** [QUEST-04](#quest-04), [KAMPF-04](#kampf-04), [WELT-22](#welt-22)
- **Belege:** [Forschung G (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md) · [GPT-Gegenreview und Registerentscheidung](../recherche/AVERETH_276_FORSCHUNG_G_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#g13)

<a name="welt-28"></a>

### WELT-28 · Regionsgerüst und Wegnetz mit Wegstufen (Gerüst + organisches Wachstum)

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** beschlossen – Nutzer (Forschung I, 30.11.2026) (I-G1, I-G2, I-G3, I-G4, I-G5, GPT-I-01, GPT-I-02 bestätigt; Planungsrichtung, keine Implementierungsfreigabe.) · **Forschung:** I
- **Offener Rest:** Wenige kanonische Landschaften (Ortsart region, im Startbaum unknown) je Reich; feste Wegkanten mit Wegstufe W0–W5 statt Kilometern für Hauptwege; organische Orte hängen sich mit near an Landschaft/Siedlung; organische Wegkanten entstehen beim ersten gereisten Abschnitt und gelten für Hin- und Rückweg.
- **Beobachtung:** Forschung I: .277-Ortsbaum ist flach (Reich → Siedlung/Dungeon), Ortsart region ungenutzt, Board-Habitate direkt unter dem Reich, Reisezeit nur erzählt (Untergrenze 15/60 Min.). Kein Fachplan B–E legt Entfernungen fest. Fachplan I §6: echte Regionseltern, Inhaltskanten und geeignete direkte Reiseprojektion; Wegwissen aus legitimer Quelle, nicht allein bekannten Endpunkten. Startgerüst und Gewässernamen bestätigt. Flexible Wegstufen, bisherige Antwortkappe; Wildnis-Untergrenze mit I-P5.
- **Bedingung:** Nach G-M0/D1a und .278; Detailfachplanung, Reise-/PULSE-Grenzen prüfen.
- **Leitplanke:** Keine Kilometer, kein Pathfinding, keine automatische Reise oder Schnellreise (ENT-16), keine Spoiler unbekannter Orte (ENT-69), keine Änderung bestehender Inhaltsorte und Einstiegsdungeons, kein neuer PULSE-Wurf.
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `src/v4/domain.js PLACE_KINDS, seedPlaces` · `src/v4/guild.js bookBoard (Habitat-Elternort)` · `content/rules.json time.engine_clock`
- **Siehe:** [WELT-09](#welt-09), [WELT-13](#welt-13), [WELT-17](#welt-17), [WELT-23](#welt-23), [WELT-24](#welt-24), [UI-I1](#ui-i1), [UI-08](#ui-08), [ENT-16](#ent-16), [ENT-69](#ent-69), [ENT-195](#ent-195), [ENT-196](#ent-196), [ENT-197](#ent-197), [ENT-198](#ent-198), [ENT-199](#ent-199), [ENT-219](#ent-219), [ENT-220](#ent-220), [ENT-280](#ent-280), [ENT-281](#ent-281), [ENT-283](#ent-283), [ENT-288](#ent-288), [ENT-289](#ent-289), [ENT-292](#ent-292), [ENT-294](#ent-294), [ENT-296](#ent-296), [ENT-297](#ent-297), [ENT-298](#ent-298)
- **Belege:** [Forschung I, Beleg 01 Geografie und Reise](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/01_GEOGRAFIE_UND_REISE.md) · [Forschung I, Beleg 02 Kartenentwürfe](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/02_KARTENENTWUERFE.md) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md#bestaetigte-nutzerentscheidungen-forschung-i) · [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview](../recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-i)

<a name="welt-29"></a>

### WELT-29 · Reichsrichtungen, Teilkulturen und Kulturkarten als Lore

- **Umsetzung:** teilweise · **Entscheidung:** beschlossen – Nutzer (Forschung I, 30.11.2026) (I-K1, I-K2, I-K3, I-K4, I-K5, I-K6, GPT-I-08 bestätigt; Planungsrichtung, keine Implementierungsfreigabe.) · **Forschung:** I
- **Besitzstand:** Endkandidat Lorebook v0.15 auf experiment/211 d847e975 (Basis .286 bcfd7a58; erster Kandidat 8d6c0d52, GPT-Gegenreview GPT-L15-01–03 eingearbeitet), nicht abgenommen und nicht installiert; abschließendes GPT-Gegenreview ausstehend, Installation erst nach User26. Jedes der fünf Reiche hat im REALM-Eintrag einen WAYS-Absatz als Tendenz: Bauweise, Gültigkeit von Versprechen, Fragen an Fremde, Haltung zu Abenteurern, Namensmuster; +65 bis +136 Token je Reich. Dazu neun Teilkulturen mit engen eigenen Schlüsseln (Tempelwächter, Flussvolk, große Häuser, Kollegien, Grenzhaine, Marken/Ostforts, Moor- und Hügelvolk, Jägerlogen, Grenzmärkte/Eidsteine), Landfrömmigkeit, Feste als Erinnerung, Gildenwappen/Guild plate nach ENT-278 und die gemeinsame Woche nach ENT-279 (nur Lore). Kein neuer konstanter Eintrag; Reichs- und Stadtnamen lösen keine Detailkarte aus. Bräuche als Gewohnheit ohne Anspruch, Garantie oder neues Hindernis (GPT-L15-01: z. B. Zollmarke, Gastrecht, Marktfrieden). Gemessen: +35 Token je Erzählergeneration gegenüber v0.14 (cl100k, 2.646 Generationen).
- **Offener Rest:** Abnahme und Installation von v0.15; Engine-Zeile für den Wochentag als spätere kleine Erweiterung (ENT-279, kein Auftrag); regionale Namensmuster zunächst natürlich erproben, keine Namensregel im Vertrag (Nutzerbewertung 06.12.2026); weitere Teilkulturen nur bei Bedarf.
- **Beobachtung:** Fachplan I §4: kurze Reichszusätze, enge Teilkultur-Schlüssel; Lore Bridge macht Reichseinträge faktisch häufig/konstant, tatsächliche Gesamtkontextkosten prüfen. Einheitliche Gildensymbole, größere reichsbezogene Namenspools, Stadttext bestätigt.
- **Bedingung:** Konkrete Kulturkarten und Tokenmessung am Host; Wappen/Plakette und Kalendernamen ausarbeiten.
- **Leitplanke:** Keine Monokultur und kein Einzelklischee je Reich; keine Ruf- oder Haltungszahl (ENT-09, ENT-20); keine politische Hintergrundsimulation (ENT-08, ENT-66).
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `lorebook/Avereth_World_Lore_v0.15.json (experiment/211 d847e975)`
- **Siehe:** [WELT-25](#welt-25), [WELT-08](#welt-08), [ENT-08](#ent-08), [ENT-09](#ent-09), [ENT-20](#ent-20), [ENT-66](#ent-66), [ENT-203](#ent-203), [ENT-204](#ent-204), [ENT-205](#ent-205), [ENT-206](#ent-206), [ENT-207](#ent-207), [ENT-208](#ent-208), [ENT-226](#ent-226), [ENT-277](#ent-277), [ENT-278](#ent-278), [ENT-282](#ent-282), [ENT-286](#ent-286), [ENT-299](#ent-299), [ENT-302](#ent-302)
- **Belege:** [Forschung I, Beleg 04 Reiche und Kulturen](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/04_REICHE_UND_KULTUREN.md) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md#bestaetigte-nutzerentscheidungen-forschung-i) · [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview](../recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-i) · [Abschlussbericht Lorebook v0.15 §3–§4](../recherche/AVERETH_LOREBOOK_V015_ABSCHLUSSBERICHT_2026-12-06.md#3-neue-inhalte) · [Abschlussbericht Lorebook v0.15 §10–§11 (GPT-Gegenreview, Nutzerbewertung)](../recherche/AVERETH_LOREBOOK_V015_ABSCHLUSSBERICHT_2026-12-06.md#11-abschluss-nach-dem-gpt-gegenreview-06122026)

<a name="welt-30"></a>

### WELT-30 · Legendeninhalte als Überlieferungen vor dem Legendenanker

- **Umsetzung:** teilweise · **Entscheidung:** beschlossen – Nutzer (Forschung I, 30.11.2026) (I-L1, I-L2, GPT-I-05, GPT-I-06 bestätigt; Planungsrichtung, keine Implementierungsfreigabe.) · **Forschung:** I
- **Besitzstand:** Endkandidat Lorebook v0.15 auf experiment/211 d847e975 (Basis .286 bcfd7a58; erster Kandidat 8d6c0d52, GPT-Gegenreview GPT-L15-01–03 eingearbeitet), nicht abgenommen und nicht installiert; abschließendes GPT-Gegenreview ausstehend, Installation erst nach User26. L1 The Ash of the Bridge und L2 The Grey Ford Company als Überlieferungen mit mehreren Versionen und Trägern, enge Schlüssel mit organischem Erstanlass ohne Legendennamen (z. B. blackened beam und blackened old beam aus Brauch und Wahrzeichen von Ashbridge, called Ashbridge, ballad, roll of the lost; nicht old timber bridge, bard, minstrel), Order 180; Schutzsatz: kein Relikt, Erbe, Überlebender, Beweis, Schatz oder Ort, bevor das Spiel ihn etabliert.
- **Offener Rest:** L0 und L3 mit I-P6; L4–L6 in Reserve; Weltwahrheit erst über G-L2/D3-Anker; Überreste als Weltanker (G-M1).
- **Beobachtung:** Forschung I: Es gibt heute keine einzige konkrete Legende im Bestand; Architektur G-L2/D3/B 3A ist geplant. Fachplan I §7: drei Stufen Überlieferung, Überreste und Legendenanker über D/G. L1/L2 früh, L0/L3 mit I-P6; keine automatische Hauptquest.
- **Bedingung:** Überlieferung zuerst L0–L3; tatsächliche Weltwahrheiten und einmalige Funde erst über D/G-Anker.
- **Leitplanke:** Keine automatisch ausgelöste Hauptquest (ENT-02), keine Pflichtkette (ENT-159), keine Engine-Verfälschung (ENT-20), unauflösbare Legenden erlaubt.
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `lorebook/Avereth_World_Lore_v0.15.json (experiment/211 d847e975)`
- **Siehe:** [WELT-24](#welt-24), [QUEST-12](#quest-12), [ENT-02](#ent-02), [ENT-20](#ent-20), [ENT-159](#ent-159), [ENT-216](#ent-216), [ENT-217](#ent-217), [ENT-223](#ent-223), [ENT-224](#ent-224), [ENT-291](#ent-291), [ENT-303](#ent-303)
- **Belege:** [Forschung I, Beleg 07 Legenden](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/07_LEGENDEN_UND_HISTORISCHE_KONTINUITAET.md) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md#bestaetigte-nutzerentscheidungen-forschung-i) · [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview](../recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-i) · [Abschlussbericht Lorebook v0.15 §3](../recherche/AVERETH_LOREBOOK_V015_ABSCHLUSSBERICHT_2026-12-06.md#3-neue-inhalte) · [Abschlussbericht Lorebook v0.15 §10–§11 (GPT-Gegenreview, Nutzerbewertung)](../recherche/AVERETH_LOREBOOK_V015_ABSCHLUSSBERICHT_2026-12-06.md#11-abschluss-nach-dem-gpt-gegenreview-06122026)

<a name="welt-31"></a>

### WELT-31 · Gesehene, nicht bekämpfte Anwesende fehlen nach Rückzug und Rückkehr (RETURN-01)

- **Umsetzung:** teilweise · **Entscheidung:** beschlossen – Nutzer (Auftrag „Gezielter Abschlusskorrekturpatch N9 vor persönlichem Usertest“, 11.12.2026) (ENT-441 (N9-01); umgesetzt nur im Experimentstand, keine Produktübernahme.) · **Forschung:** –
- **Besitzstand:** Nur Experimentstand `experiment/287-architecture-simplification`, nicht im regulären Stand A0 `851f6278` (empfohlener Stand N9 `62ab7868`): N9-01 `8a34bd0b`: Der Abschied von einem Ort schreibt für eine gesehene, nicht bekämpfte lebende Kreatur `left.standing: true` (`arrival.js`, `living.js` returnStone); `witnessedOccupants` stellt sie bei seiner Rückkehr wieder in die Szene. Identität, Lebenspunkte und Zustand bleiben, keine Wiederbelebung, keine Kopie; Tote, Geflohene und Entfernte bleiben außen vor. Tests `nutzertest_n9_return` (rot auf N8, grün).
- **Offener Rest:** Natürliche Bewährung steht aus (persönlicher Usertest).
- **Beobachtung:** Nutzertest 11.12.2026 (nach dem Einfrieren von N8): P3-R-43002-N8-T1 #37–#41 – eine gesehene, nicht bekämpfte Bossgegnerin fehlte nach Rückzug und Rückkehr in der Szene; der Auftrag war nicht abschließbar (blockierend, einmal).
- **Siehe:** [ENT-432](#ent-432), [ENT-441](#ent-441)
- **Belege:** [Nutzertest, Abschlussbericht](../recherche/AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md) · [Nutzertest, Änderungsindex](../recherche/AVERETH_NUTZERTEST_AENDERUNGSINDEX.md) · [Archiv Nutzertest](../testrun_10b/openrouter-20261211-nutzertest/README.md) · [N9 Abschlusskorrektur](../recherche/AVERETH_N9_ABSCHLUSSKORREKTUR.md)

<a name="welt-32"></a>

### WELT-32 · Ortskontinuität: bekannte Orte, Zimmer und Höfe entstehen als neue Orte (Ortsdrift)

- **Umsetzung:** teilweise · **Entscheidung:** beschlossen – Nutzer (Auftrag „Gezielter Abschlusskorrekturpatch N9 vor persönlichem Usertest“, 11.12.2026) (ENT-441 (N9-03, nur echte Rückkehrprobleme); keine Geografie- oder Namensarchitektur.) · **Forschung:** –
- **Besitzstand:** Nur Experimentstand `experiment/287-architecture-simplification`, nicht im regulären Stand A0 `851f6278` (empfohlener Stand N9 `62ab7868`): N9-03 `52a13458`: Ein bekannter Ort in der Engine-Schreibweise „Name, Siedlung“ (N4-M-42009 #4: zweite Gildenhalle) und der Teil vor dem Komma eines bekannten Ortsnamens – auch des eigenen Standorts (N4-M-42009 #10: neuer Ort im Mühlhof) – sind dieser Ort (`place_book.js` resolvePlaceRef). Wahrzeichen, generische Köpfe, andere Siedlung und „außerhalb von“ bleiben neue Orte.
- **Offener Rest:** Elternwahl erzählter Orte (P3-M-43003-N8 #25 Steinbruchweg als Stadtort, N4-M-42009 #15 Heilerhütte unter dem Mühlhof) und die Wiederverwendungsquote (N8 11/20) nicht neu gemessen; harmlose Abweichungen hinnehmbar (ENT-432, ENT-409).
- **Beobachtung:** Nutzertest 11.12.2026: Rückkehr zu einem bekannten Ort mit derselben Identität auf N8 nur 11 von 20 (Personen 115 von 118). Beispiele: N4-M-42009 #15/#18 Heilerhütte „in Alderwatch“ unter dem Mühlhof, #77 Schankraum als neuer Stadtort statt des Gasthauses; N2-M-42003 #13/#23 und N2-R-42002 #60/#63 nahe Orte auf Reichsebene (+60 min); N6-R-42010-T1 Ortsdrift ohne Schritt, gebucht am wirklichen Ort. Klasse 2; die Reibung nimmt mit der Kampagnenlänge zu.
- **Leitplanke:** Keine neue Identitätsarchitektur (ENT-432), keine Mikrogeografie (ENT-409); harmlose Ungenauigkeiten sind hinnehmbar.
- **Siehe:** [ENT-432](#ent-432), [ENT-423](#ent-423), [ENT-409](#ent-409), [WELT-09](#welt-09), [ENT-441](#ent-441)
- **Belege:** [Nutzertest, Abschlussbericht](../recherche/AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md) · [Nutzertest, Änderungsindex](../recherche/AVERETH_NUTZERTEST_AENDERUNGSINDEX.md) · [Archiv Nutzertest](../testrun_10b/openrouter-20261211-nutzertest/README.md) · [N9 Abschlusskorrektur](../recherche/AVERETH_N9_ABSCHLUSSKORREKTUR.md)

## NPC – NPC-Gedächtnis und Beziehungen

<a name="npc-02"></a>

### NPC-02 · Stabile NPC-Identität, Wiederbegegnung und Rollenwissen

- **Umsetzung:** umgesetzt · **Entscheidung:** beschlossen – Nutzer (User21/.277, 30.11.2026) (R2-02; umgesetzt in .277 (technisch abgenommen; GPT-Diffreview ausstehend); .279 K1 umgesetzt (technisch abgenommen; GPT-Diffreview ausstehend)) · **Forschung:** –
- **Besitzstand:** E0–E2, met am erreichten Ort .192; E0/E1 .158, E2-A .169–.171, met am Zielort .192, Schalterzeuge .252. .277 (K1.2): Rufname/Nachname/voller Name getrennt, Erwerb nur aus Quelle im Zug (eigene Worte, anwesender Kenner, genanntes eigenes Dokument), kein Leak durch Anwesenheit oder Beitritt; Karten und memoryText mit dem bekannten Namen. .279 (K1, User22 R2): ein Quellenmodell für eigene Worte, Rede eines anwesenden Kenners und gelesenes Dokument (read:<Dokument>); schweigender Kenner, nur erwähnte oder getragene Plakette keine Quelle; enge Lesart einer harmlosen Subjektvertauschung im Extractor (extract-5.29); Identitätszeile im Begleiterblock. .282 (K5 e9ab1b67, Gegenreview; E1-B, delta-1.21): distinct_from als ID oder Liste auf jedem Pfad; neue Person nur, wenn jeder gleichnamige Bekannte ausgeschlossen ist, sonst Rückfrage mit allen Kandidaten; Rufname bindet keinen ausgeschlossenen Namensvetter; Hinweise nennen Unbekannte nach Erscheinung.
- **Beobachtung:** User21: Doran kennt plausibel Red, keine Namensbuchung; Disband löscht nichts. GPT korrigiert memoryText()-Verbraucher mit; keine neutrale Verdeckung der Identitätszeile. C setzt korrektes Namensetikett und Quelle aus R2-02 voraus. Kein konkurrierender Namenspatch. Extractor-Namensregel (Quelle, „from“ beim Lesen) in User22 natürlich beobachten. User22 M8/M10/M12/M24/M52 mit den Originalantworten nachgespielt. Nachspiel-Artefakt M12 (zweite Person neben dem namenlosen Schreiber) ist eine Folge der älteren Antwort. Fable F8–F10, V2, W1/W4–W6 und GPT-279-02–04: Gedanken/Negation/Farbwort als Namensquelle, Nachname in Erinnerungen, Sprecher-/Leserfehler. Gemeinsame Evidenz und perspektivische Darstellung, keine weitere separate Wortliste. R6 Namensvetter beobachten. Korrekturpaket GPT-279 (eddeb001): GPT-279-02–04 behoben. Ein Dokument trägt nur, was sein Datensatz nennt, und muss als geschehen gelesen erzählt sein, auch im allgemeinen Lernpfad. Zitate gehören dem Sprecher ihres Begleitsatzes. Die gemeldete Aussage selbst muss vor dem Abschied liegen. F8–F11 offen. Fachplan F: 2/2 Kurznamen-Rückkehrproben erzeugen Doppelperson; voller Name kann Rückkehr blockieren. F-P5-A mit legitimer Identitätsbindung, gleichnamige neue Personen und distinct_from erhalten; Namenswissen getrennt. .280 (502b4c76): F8–F11 und die GPT-Gegenproben behoben: eine Selbstvorstellung (pcSaysName) für Engine und Lernpfad, eine Liste der Namensprädikate, Leser und Sprecher aus dem eigenen Satzteil bzw. Begleitsatz mit Sprechverb, Aussage vor Abschied im Sinn (thread.said), voller Name als ein Platzhalter. V2 (übersehene Quellen) bleibt Beobachtung. GPT-280-03: .280 pcSaysName gemeinsam, konkrete Empfängerentscheidung noch verschieden (Engine discloseName berücksichtigt told/Vokativ, Lernpfad nur spoken + Anwesenheit). Eindeutige leise Anrede, legitimes Mithören, schriftliche Quelle und Verbergung gezielt prüfen; kein pauschales Empfänger-/Wortlistenverbot. .281 (Etappen 4/9, Gegenreview 1): GPT-280-03/04 behoben (eine Empfängerfunktion pcNameRecipients für Engine und Lernpfad; ein wörtliches said bindet Sprecher und Zeit, nicht den Inhalt); Personenauflösung vor den Kappen (identity.js resolvePersonRef): Kurzname nur mit Beleg, Nachname allein bindet nicht, Mehrdeutigkeit ohne neue Person, distinct_from erhalten, kein Namenswissen aus der Auflösung (ENT-323/333). Belegbegriff als Entscheidungsbedarf; GPT-Gegenreview 1 B.3 für den Korrekturpatch nach .281. E1-B/ENT-378 ist entschieden; Auflösung mit mehreren konkret ausgeschlossenen Namensvettern ist .282-Rest, keine erneute Grundsatzfrage.
- **Quellenhinweise aus Bericht D:** W3-Kern, K09, U16, U79
- **Aliase:** `INV:H-C01`, `REG:NPC-02`
- **Historische Kennungen:** `33.W3`, `K20.K09`, `141.NPC.01`, `141.NPC.05`, `141.NPC.06`
- **Siehe:** [NPC-11](#npc-11), [ENT-90](#ent-90), [NPC-14](#npc-14), [ENT-276](#ent-276), [ENT-309](#ent-309), [ENT-314](#ent-314), [ENT-323](#ent-323), [ENT-333](#ent-333), [ENT-378](#ent-378)
- **Belege:** [Kanon §3](../02_DESIGN_KANON.md#3-figurenhoheit-erzählstil-und-autonomes-worldbuilding) · [NPC-Analyse](../recherche/NPC_KONTINUITAET_ANALYSE_20261104.md) · [Bericht D §3 (NPC-02)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#32-npc-und-party) · [User21 GPT-Erstreview](../testrun_10b/user-20261130-143042-276/REVIEW.md) · [User21 unabhängiger Gegenreview](../testrun_10b/user-20261130-143042-276/CODEX_GEGENREVIEW.md) · [Beschlossener .277-Zuschnitt, Auftrag vorbereitet](../testrun_10b/user-20261130-143042-276/PATCHENTSCHEIDUNG_277.md#pakete) · [Forschung C (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md) · [Nutzerentscheidung und GPT-Präzisierung C4](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c4) · [Abnahme und Installation .277](../recherche/AVERETH_277_USER21_KORREKTUREN_ABNAHME_UND_INSTALLATION.md) · [Abnahme .279 (K1)](../recherche/AVERETH_279_USER22_278_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md#k1) · [User22 Erstreview](../testrun_10b/user-20261130-195255-277/REVIEW.md) · [User22 Gegenreview §2](../testrun_10b/user-20261130-195255-277/CODEX_GEGENREVIEW.md) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_279_FABLE_CODE_REVIEW.md#bestaetigte-nutzerentscheidungen-fable-code-review) · [Abnahme .279 §9 (Korrekturpaket GPT-279, eddeb001)](../recherche/AVERETH_279_USER22_278_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md#gpt-279) · [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview und Featherless-Recherche](../recherche/AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-f) · [Abnahme .280 (technische Restkorrekturen, 502b4c76)](../recherche/AVERETH_280_TECHNISCHE_RESTKORREKTUREN_ABNAHME_UND_INSTALLATION.md#2-abdeckungsmatrix) · [Unabhängiger GPT-Diffreview .280 und Restabgleich](../recherche/AVERETH_280_GPT_DIFFREVIEW.md) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md) · [Bestätigte Nutzerentscheidungen E1–E3 und GPT-282-01–04 (01.12.2026)](../recherche/AVERETH_282_KONSOLIDIERTER_RESTABGLEICH_UND_PATCHPLAN.md#bestaetigte-nutzerentscheidungen-282) · [Abnahme .282 §3 (Stand der Nutzerentscheidungen)](../recherche/AVERETH_282_KONSOLIDIERTE_KORREKTUREN_ABNAHME_UND_INSTALLATION.md#3-stand-der-nutzerentscheidungen)

<a name="npc-03"></a>

### NPC-03 · Absprachen und Persönlichkeitsanker (E2-B/E3)

- **Umsetzung:** umgesetzt · **Entscheidung:** beschlossen – Nutzer (D1–D13 (09.11.), .172–.183) · **Forschung:** C
- **Besitzstand:** Absprachen .172/.173, Anker voice/manner/interest .174, V-1 .183; E2-B .172/.173, E3 .174, V-1 .183; .282 (K4 9d196a55; S10/GPT-282-03): eine bedeutsame spätere gemeinsame Erfahrung in derselben Spanne (gemeinsam durchgestandener Kampf ohne Flucht/Kapitulation der Person, abgerechnete Vertragsarbeit) ermöglicht einen Anker nur mit gezeigter Gewohnheit.
- **Beobachtung:** Belegprüfung der Anker modellabhängig (P3); Ankeränderung natürlich kaum belegt; Kompaktkopf B1 im Code vorhanden (.200), D12 siehe NPC-11, Beziehungswandel siehe NPC-04 Forschung C bestätigt D2/D3/D13; technischer Raumwechsel allein ist kein neuer Gewohnheitsbeleg. Neue Zielregeln ändern den umgesetzten E2/E3-Besitzstand noch nicht. S10-B in ENT-136 präzisiert: spätere bedeutsame gemeinsame Erfahrung auch ohne Trennung/Rast; tatsächlichen Pfad prüfen. GPT-282-03/ENT-383: spätere bedeutsame gemeinsame Erfahrung ermöglicht, garantiert aber keinen Anker; keine Preisneubindung durch Entwicklungsereignis.
- **Quellenhinweise aus Bericht D:** E3
- **Aliase:** `INV:H-C02`, `REG:NPC-03`
- **Historische Kennungen:** `33.W2`, `S0511.E2E3`, `FPNPCB1.B1`, `FPNPC.D12`
- **Siehe:** [ENT-89](#ent-89), [NPC-13](#npc-13), [NPC-15](#npc-15), [ENT-136](#ent-136), [ENT-383](#ent-383)
- **Belege:** [Kanon §3](../02_DESIGN_KANON.md#3-figurenhoheit-erzählstil-und-autonomes-worldbuilding) · [NPC-Fachplan](../patch_plans_10b/NPC_E2_E3_FACHPLAN.md) · [Bericht D §3 (NPC-03)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#32-npc-und-party) · [Forschung C (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md) · [Nutzerentscheidung und GPT-Präzisierung C3](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c3) · [Nutzerentscheidungen S1–S15 (GR1)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6fcf20f64b041893060d10f097b3f44f10c5f305/avereth-engine/docs/BUILD_281_ETAPPEN.md#L1323) · [Bestätigte Nutzerentscheidungen E1–E3 und GPT-282-01–04 (01.12.2026)](../recherche/AVERETH_282_KONSOLIDIERTER_RESTABGLEICH_UND_PATCHPLAN.md#bestaetigte-nutzerentscheidungen-282) · [Abnahme .282 §3 (Stand der Nutzerentscheidungen)](../recherche/AVERETH_282_KONSOLIDIERTE_KORREKTUREN_ABNAHME_UND_INSTALLATION.md#3-stand-der-nutzerentscheidungen)

<a name="npc-04"></a>

### NPC-04 · Salienz und Beziehungsentwicklung wichtiger NPCs (zweistufiges Gedächtnis, E4)

- **Umsetzung:** teilweise · **Entscheidung:** beschlossen – Nutzer (Forschung C, 30.11.2026) (C2-B/C4-B/C7-A/C10-B: Salienz und qualitative Beziehungen statt Punktesystem; kein Implementierungsauftrag) · **Forschung:** C
- **Besitzstand:** .278 C-0 (C7-A): automatische Salienz (4 Begleiter, 3 wichtig, 2 bekannt, 1 getroffen, 0 Hintergrund) für Auswahl und Gleichstand; gemeinsame Geschichte über NPC-14; .281 (C-1, Etappe 11): Haltungsnotizen über NPC-15, soziale Spanne
- **Offener Rest:** Salienzstufe nach mehreren sozialen Spannen („≥ 2 Spannen“) nicht gebaut; Pin bleibt zurückgestellt (NPC-05).
- **Beobachtung:** User21: trotz warmer gemeinsamer Erlebnisse kein Einstellungsevent; kein .277-Auftrag, Forschung C. Forschung C: Ursache User21 = Extraktionsdesign + Kampfhebel-Repräsentation + Auswahl, keine defekte Speicherung.
- **Bedingung:** C0/C1 auf abgenommenem Produktstand nach .277/User22; tatsächliche Erzählqualität noch zu prüfen.
- **Leitplanke:** kein Beziehungs- oder Punktesystem (ENT-09); keine Beziehungspunkte, keine zweite Dossierbank Salienz verändert nur Informationsauswahl, nicht Weltanwesenheit oder Haltung. Kein automatisches Beziehungsscoring.
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `src/knowledge.js salience`
- **Quellenhinweise aus Bericht D:** W2-Rest, E4 (NPC), „NPC-Favoriten“, Entwurf 27.10., NKA §5.9
- **Aliase:** `INV:H-C03`, `REG:NPC-04`, `HIS:IK-C01`
- **Historische Kennungen:** `S141.3b.zweistufig`, `S0511.E4`, `04.mem.favoriten`, `141.NPC.07`, `RNPCK.7`
- **Siehe:** [NPC-05](#npc-05), [NPC-12](#npc-12), [ENT-09](#ent-09), [NPC-13](#npc-13), [NPC-15](#npc-15), [ENT-88](#ent-88), [ENT-90](#ent-90), [ENT-93](#ent-93), [ENT-96](#ent-96), [NPC-14](#npc-14)
- **Belege:** [NPC-Analyse §6/§7](../recherche/NPC_KONTINUITAET_ANALYSE_20261104.md) · [141-Archiv §3b](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0ebf4496f185a69ebac235a337ab9dd2e2b470c7/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md) · [Codebeleg C07](../recherche/AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/codebelege_ausgabe.md) · [Bericht D §3 (NPC-04)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#32-npc-und-party) · [Bericht HIS §4 (IK-C01)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [User21 unabhängiger Gegenreview](../testrun_10b/user-20261130-143042-276/CODEX_GEGENREVIEW.md) · [Forschung C (Abschlussbericht)](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md) · [Forschung C (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md) · [Nutzerentscheidung und GPT-Präzisierung C2](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c2) · [Nutzerentscheidung und GPT-Präzisierung C4](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c4) · [Nutzerentscheidung und GPT-Präzisierung C7](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c7) · [Nutzerentscheidung und GPT-Präzisierung C10](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c10) · [Abnahme .278](../recherche/AVERETH_278_B1_C0_ABNAHME_UND_INSTALLATION.md) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="npc-05"></a>

### NPC-05 · Spieler markiert wichtige NPCs (`#npc pin`)

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** zurückgestellt – Nutzer (Forschung C, 30.11.2026) (C7-A: automatische Salienz zuerst; Pin nur bei belegtem Bedarf; kein Implementierungsauftrag) · **Forschung:** C
- **Offener Rest:** Später optionaler #npc pin ausschließlich für Kontextpriorität, sichtbar/aufhebbar; keine zusätzlichen Erinnerungen, Beziehung oder Begegnungsquote.
- **Bedingung:** Nach natürlicher Bewährung C0–C2 bei konkretem verbleibendem Abrufproblem erneut entscheiden.
- **Spielerwunsch:** User01 (Befehl zum Merken wichtiger NPCs)
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `src/commands.js (#npc nur Infopanel)`
- **Quellenhinweise aus Bericht D:** `#NPC Name`, D7, U01 Z24
- **Aliase:** `REG:NPC-05`
- **Historische Kennungen:** `S141.3b.npcbefehl`, `S0511.npcpin`, `SU01.npcbefehl`
- **Siehe:** [ENT-93](#ent-93), [NPC-13](#npc-13), [NPC-14](#npc-14)
- **Belege:** [Bericht D §3 (NPC-05)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#32-npc-und-party) · [Forschung C §7.6, C7](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md#c7) · [Forschung C (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md) · [Nutzerentscheidung und GPT-Präzisierung C7](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c7)

<a name="npc-06"></a>

### NPC-06 · NPC-Eigeninitiative mit kleinen gebuchten Folgen (E5)

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** beschlossen – Nutzer (Forschung C, 30.11.2026) (C5-B/C6-B: konkrete Absichten und sparsame Initiative statt Abwesenheitssimulation; kein Implementierungsauftrag) · **Forschung:** C/B
- **Offener Rest:** Über NPC-16 umsetzen: ausgesprochene Absichten, Treffpunkte und ein optionaler geteilter Hinweisplatz; glaubwürdige Entwicklungen bei Wiederkehr nach WELT-22, nur tatsächliche neue Weltvorgänge buchen.
- **Beobachtung:** Forschung C: `agenda` im Korpus 2-mal; Initiative über ausgesprochene Absichten und einen Hinweisplatz statt Simulation (NPC-16).
- **Bedingung:** C Stufe 2 zusammen mit B2; keine automatische Offscreen-Simulation.
- **Leitplanke:** keine Tick-Agenten je NPC (ENT-08)
- **Quellenhinweise aus Bericht D:** W4, E5 (heute), E6 (NKA)
- **Aliase:** `INV:H-C04`, `REG:NPC-06`, `HIS:IK-C02`
- **Historische Kennungen:** `33.W4`, `S0511.E5`
- **Siehe:** [WELT-04](#welt-04), [NPC-16](#npc-16), [ENT-91](#ent-91), [ENT-92](#ent-92), [WELT-06](#welt-06), [WELT-22](#welt-22)
- **Belege:** [Roadmap 21.11. §2](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/292a4372654f027fb579bf8e338ff9d25d981da7/07_ROADMAP_NACH_10B_ENTWURF.md) · [.261 §8](../recherche/AVERETH_261_CLAUDE_BEWERTUNG_GPT_GEGENREVIEW_UND_NAECHSTE_SCHRITTE.md) · [Bericht D §3 (NPC-06)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#32-npc-und-party) · [Bericht HIS §4 (IK-C02)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [Forschung C §8](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md#8-eigeninitiative-und-lebendige-npcs) · [Forschung C (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md) · [Nutzerentscheidung und GPT-Präzisierung C5](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c5) · [Nutzerentscheidung und GPT-Präzisierung C6](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c6)

<a name="npc-07"></a>

### NPC-07 · Plausible kleine Tagesroutinen

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** zurückgestellt – Nutzer (Forschung C, 30.11.2026) (C5-B: keine automatisch abgeleiteten Tagesroutinen; konkrete ausgesprochene Pläne separat NPC-16; kein Implementierungsauftrag) · **Forschung:** B/C
- **Offener Rest:** wenige typische Orte/Zeiten für Stammpersonal
- **Bedingung:** nur bei belegtem Kontinuitätsbedarf
- **Leitplanke:** nur als erzählerischer Hinweis; keine NPC-Tagesablauf-Simulation (V3 .251)
- **Einwand:** Reviewer (GPT .251, Claude 04.11.): keine Tagespläne als Engine-Zustand (ENT-56) – Reviewereinwand, keine Nutzerentscheidung
- **Quellenhinweise aus Bericht D:** W3-Option, 141#57–70
- **Aliase:** `INV:H-B06`, `REG:NPC-07`, `HIS:IK-B06`
- **Historische Kennungen:** `141.NPC.02`, `04.mem.routinen`
- **Siehe:** [ENT-56](#ent-56), [ENT-91](#ent-91), [NPC-16](#npc-16)
- **Belege:** [33 Kandidaten W3](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/834fcd33de0f5043becf981bb16d675a6cdf0f73/07_ROADMAP_NACH_10B_ENTWURF.md) · [.251 §7 (V3 verworfen)](../recherche/AVERETH_251_CLAUDE_VALIDIERUNGSARCHITEKTUR_ANALYSE_UND_PLAN.md) · [Bericht D §3 (NPC-07)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#32-npc-und-party) · [Bericht HIS §4 (IK-B06)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [Forschung C (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md) · [Nutzerentscheidung und GPT-Präzisierung C5](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c5)

<a name="npc-08"></a>

### NPC-08 · NPC-Gedächtnis einsehbar und gezielt korrigierbar

- **Umsetzung:** teilweise · **Entscheidung:** beschlossen – Nutzer (Forschung C, 30.11.2026) (C8-B: begrenzte gezielte Korrektur später; kein Implementierungsauftrag) · **Forschung:** C/A
- **Besitzstand:** #npc-Infopanel, Personenkarten mit Spielerwissen (UI-I3 nur lesend)
- **Offener Rest:** Protokollierte Korrektur nachweislich falscher, dem Spieler sichtbarer gemeinsamer Erinnerung oder Absprache, Herkunft/Revision/Historie erhalten. Vor Umsetzung zwischen falscher Buchung, strittiger Deutung und tatsächlicher Verpflichtung unterscheiden. Kein Löschen echter Schuld, Zusage oder negativer Erfahrungen; keine Geheimniseinsicht oder Manipulation der Haltung.
- **Beobachtung:** Forschung C: protokollierter Einspruch für sichtbare gemeinsame Momente/Absprachen empfohlen (C8-B, Stufe 4), kein freies Bearbeiten.
- **Bedingung:** Spätere gesonderte Fachplanung nach natürlicher Bewährung C0–C2; bis dahin Swipe/Edit.
- **Leitplanke:** Nur Spielerwissen, kein freies Editieren von JSON oder NPC-Wissen, kein pauschales Ausblenden tatsächlich geschehener Spielgeschichte oder Annullieren gültiger Mechanik durch Einspruch.
- **Quellenhinweise aus Bericht D:** .200-Zielbild §6, A200 §5/§9
- **Aliase:** `INV:H-C07`, `REG:NPC-08`, `HIS:IK-C07`
- **Historische Kennungen:** `Z08.6`, `R200.memoryeditor`
- **Siehe:** [UI-I3](#ui-i3), [ENT-94](#ent-94)
- **Belege:** [Analyse .200 §9](../recherche/ANALYSE_200_VEREINFACHUNG_UND_NARRATORFREIHEIT_2026-11-17.md#9-bestätigtes-ziel-und-noch-offene-ausgestaltung) · [Zielbild 08 §6](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/292a4372654f027fb579bf8e338ff9d25d981da7/08_SPIELFLUSS_VEREINFACHUNG_200_ANALYSEBRIEF_2026-11-17.md) · [Analyse .200 §5](../recherche/ANALYSE_200_VEREINFACHUNG_UND_NARRATORFREIHEIT_2026-11-17.md) · [Bericht D §3 (NPC-08)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#32-npc-und-party) · [Bericht HIS §4 (IK-C07)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [Forschung C §7.9, C8](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md#c8) · [Forschung C (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md) · [Nutzerentscheidung und GPT-Präzisierung C8](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c8)

<a name="npc-10"></a>

### NPC-10 · Bogen-Gedächtnis: verdichtete Beziehungsgeschichte an Szenenbrüchen

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** zurückgestellt – Nutzer (Forschung C, 30.11.2026) (C4-B/C10-B: deterministische Geschichte zuerst; modellgestütztes Bogen-Gedächtnis nicht jetzt; kein Implementierungsauftrag) · **Forschung:** C/F
- **Offener Rest:** Event mit Quell-IDs, verfällt mit Quelle
- **Beobachtung:** Forschung C: deterministische gemeinsame Geschichte (NPC-14) zuerst; extern (LoCoMo) schneiden Sitzungszusammenfassungen schwächer ab als Einzelaussagen.
- **Bedingung:** Erneute Entscheidung nur bei belegter Lücke nach natürlicher Bewährung der deterministischen Auswahl.
- **Aliase:** `INV:H-C05`, `HIS:IK-C03`
- **Historische Kennungen:** `S3010.7a.bogen`
- **Siehe:** [TECH-05](#tech-05), [NPC-14](#npc-14), [ENT-90](#ent-90), [ENT-96](#ent-96)
- **Belege:** [Recherche §4.4](../recherche/AI_RPG_RECHERCHE_20261028.md#44-bogen-gedächtnis-ebene-4-erst-nach-der-messung-aus-3b) · [Bericht HIS §4 (IK-C03)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [Forschung C §7.2/§7.4](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md#74-gemeinsame-geschichte-als-deterministische-kartenzeile-prototyp-exp-03) · [Forschung C (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md) · [Nutzerentscheidung und GPT-Präzisierung C4](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c4) · [Nutzerentscheidung und GPT-Präzisierung C10](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c10)

<a name="npc-11"></a>

### NPC-11 · Kontinuitäts-Restbefunde (P3, nur bei natürlichem Befund)

- **Umsetzung:** teilweise · **Entscheidung:** zurückgestellt – Reviewer (GPT/Claude) (kein Vorabpatch) · **Forschung:** C
- **Besitzstand:** Kontinuität .210–.269
- **Offener Rest:** belegfreier enter-Pfad (D12), Teillieferung relevant (V-2), Schalterbuchung ohne Verb (V-3), „last meaningful“ (K3), parteilose Absprachen (K5), unbenannte NPCs (K6), U19-P1–P3, getrennter Verbündeter nach Sichtverlust; NPC-Ressourcen im Gespräch, Identitätsbeschreibung, Awareness, met_evidence
- **Beobachtung:** Forschung C: Rollenüberschreibung (`occupation`) und Verlust von Treffpunkt/Zeit bei Thread-Updates als Stufe-0-Punkte in NPC-13 gebündelt. C0-Kartenhygiene, Rollen-/Treffpunktschutz in NPC-13; allgemeine übrige Restbefunde bleiben unverändert zurückgestellt. R2-07 ist separater .277-K4-Befund. GPT-280-03/04: tatsächliche Namenshörer und Aussageinhalt mit ENT-314 vereinheitlichen; thread.said belegt Zitat/Sprecher/Zeitpunkt, bei verbatim wird aber die Prüfung gegenteiliger Zusammenfassung übersprungen (verneinte Zusage vor Abschied). Neue Schutzprobe, keine allgemeine Thread-NLP-Neuarchitektur. F12 wie beschlossen C1/C2.
- **Bedingung:** gezählte Fehlfälle in natürlichen Läufen; weitere natürliche Evidenz
- **Leitplanke:** keine Wortlisten, keine Munitionsmechanik
- **Aliase:** `INV:H-C09`, `HIS:IK-C06`
- **Historische Kennungen:** `R268.U19`, `R245.wiedererkennung`
- **Siehe:** [NPC-13](#npc-13), [ENT-89](#ent-89), [ENT-90](#ent-90), [ENT-91](#ent-91), [ENT-96](#ent-96), [NPC-14](#npc-14)
- **Belege:** [Kontinuitätsaudit](../recherche/NPC_E2_E3_KONTINUITAETSAUDIT_OPUS55.md) · [GPT .268](../recherche/AVERETH_268_GPT_GEGENREVIEW_UND_USER19_BEOBACHTUNG.md) · [.245](../recherche/AVERETH_245_ORTSSTEUERUNG_UND_SPIELTESTS.md) · [Bericht HIS §4 (IK-C06)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [Forschung C §3.2](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md#32-schwächen-verifiziert-nach-ursache) · [Forschung C (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md) · [Nutzerentscheidung und GPT-Präzisierung C3](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c3) · [Nutzerentscheidung und GPT-Präzisierung C4](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c4) · [Nutzerentscheidung und GPT-Präzisierung C5](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c5) · [Nutzerentscheidung und GPT-Präzisierung C10](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c10) · [Unabhängiger GPT-Diffreview .280 und Restabgleich](../recherche/AVERETH_280_GPT_DIFFREVIEW.md)

<a name="npc-12"></a>

### NPC-12 · Reichweite von Flirt und Romantik; bewusstes Verblassen unwichtiger Momente

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** beschlossen – Nutzer (Forschung C, 30.11.2026) (C9-B/C10-B: qualitative Zuneigung, Verblassen als Auswahl; kein Implementierungsauftrag) · **Forschung:** C
- **Offener Rest:** Qualitative Facetten nach NPC-15; Routinen deterministisch verdichten, persönliche und außergewöhnliche Momente einzeln erhalten (NPC-13/14).
- **Bedingung:** C Stufen 0/1; keine Romanzenmechanik oder automatische Abkühlung.
- **Leitplanke:** keine automatische Zuneigung aus Flirt (ENT-09) Kein automatischer Gefühlsgewinn, keine Zeitdrift oder Löschung von Erinnerungen, keine Zuneigungswährung. NPC- und Spielerautonomie, Geheimnisgrenzen und Kampfwirkungstrennung.
- **Aliase:** `HIS:IK-C04`
- **Siehe:** [NPC-15](#npc-15), [ENT-88](#ent-88), [ENT-95](#ent-95), [ENT-96](#ent-96), [NPC-13](#npc-13), [NPC-14](#npc-14)
- **Belege:** [NPC-Kontinuitätsanalyse](../recherche/NPC_KONTINUITAET_ANALYSE_20261104.md) · [Bericht HIS §4 (IK-C04)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [Forschung C §7.5/§7.11](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md#c9) · [Forschung C (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md) · [Nutzerentscheidung und GPT-Präzisierung C2](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c2) · [Nutzerentscheidung und GPT-Präzisierung C9](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c9) · [Nutzerentscheidung und GPT-Präzisierung C10](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c10)

<a name="npc-13"></a>

### NPC-13 · Kartenhygiene: persönliche Momente, Begleiterzeilen, Rollen- und Treffpunktschutz

- **Umsetzung:** umgesetzt · **Entscheidung:** beschlossen – Nutzer (Forschung C, 30.11.2026) (C1-B/C3-A/C7-A/C10-B; C5-Treffpunktschutz; kein Implementierungsauftrag) · **Forschung:** C
- **Besitzstand:** .278 C-0 (C1-B, C3-A, C5-B, C7-A, C10-B): keine leere Haltung, Engine-Haltung ab ±20 nach dem Namenswissen; last personal vor Kampfbericht, Kreaturtod nur bei Fokuswort; Begleiterblock je anwesendem Mitglied; Gleichstand nach Salienz und persönlichem Moment; Rollenschutz (experience/doing, Berufswechsel ersetzt); Request-Erhalt (Update als report)
- **Beobachtung:** User21 (.276, rekonstruiert): 26/41 Begleiterplätze ohne Karte, 12/20 Kompaktkarten mit Kampfbericht und Monster-Todeszeilen, „no established attitude“ 20-mal im Prompt; Korpus: 44/237 Berufswerte situativ; 3 von 5 ersetzten persönlichen Thread-Texten verloren Ort/Zeit (User18 „Two Stools by evening“, GPT .266 R9–R16 „Treffpunktsemantik“). Fable F11/F12: doing-Fakten bleiben dauerhaft, gemischte Berufsangaben falsch gelesen; Treffpunktänderung durch Wortliste fehlerhaft. Tätigkeitsspeicherung gezielt korrigieren, typisierte Änderung mit C1/C2 planen. .280 (502b4c76): F11 behoben (Tätigkeit mit der Szene, Rollenteil einer gemischten Beschreibung); F12 bleibt C1/C2. .281 (Etappe 11): F12 behoben: Treffpunktänderung als typisiertes changed, Wortliste CHANGE entfernt.
- **Bedingung:** C Stufe 0 nach .277-Abnahme und User22; gemeinsamer späterer Fachplan mit NPC-14. Keine feste Buildnummer oder Zahl zusätzlicher Usertests beschlossen.
- **Leitplanke:** D2/D3/D13, Wissensgrenzen, tatsächliche Namensetiketten und sichtbarer Spielerbesitzstand wahren. Keine neuen Modellaufrufe, keine zweite Datenbank, keine pauschale Budgeterhöhung; +79/+94 Tokens im Prototyp sind Schätzung, tatsächliche Gesamtpromptkosten und verdrängte Felder messen. Mechanisch notwendige Abschnitte nicht verdrängen.
- **Spielerwunsch:** User01, User18, User21 (Kontinuität, Begleiter)
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `src/context.js L196–262 npcCard, L810/L822 focusNpcIds, L1111–1124 interlocutorScores` · `src/engine.js L1001–1016 fightMemory (Wichtigkeit 7)` · `src/knowledge.js L48 FUNCTIONAL occupation` · `src/context.js npcCard/compactNpcCard/companionLines/interlocutorScores` · `src/v4/world.js roleReading` · `src/threads.js threadEvents (KEEPS, CHANGE)`
- **Siehe:** [NPC-04](#npc-04), [NPC-11](#npc-11), [NPC-14](#npc-14), [PARTY-06](#party-06), [ENT-87](#ent-87), [ENT-89](#ent-89), [ENT-91](#ent-91), [ENT-93](#ent-93), [ENT-96](#ent-96), [NPC-03](#npc-03), [NPC-16](#npc-16), [ENT-309](#ent-309), [ENT-314](#ent-314), [ENT-318](#ent-318)
- **Belege:** [Forschung C §2.3 (Experiment 01)](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md#23-was-den-narrator-erreicht-cd) · [Forschung C §15 Fachplan Stufe 0](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md#151-stufe-0--kartenhygiene-und-gemeinsame-geschichte) · [Experiment 06 Thread-Texte](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN/ausgaben/exp06_threadtext.json) · [GPT .266 R9–R16](../testrun_10b/user-20261128-163231-265/REVIEW_06_266_FINAL.md) · [Forschung C (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md) · [Nutzerentscheidung und GPT-Präzisierung C1](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c1) · [Nutzerentscheidung und GPT-Präzisierung C3](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c3) · [Nutzerentscheidung und GPT-Präzisierung C5](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c5) · [Nutzerentscheidung und GPT-Präzisierung C7](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c7) · [Nutzerentscheidung und GPT-Präzisierung C10](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c10) · [GPT-Präzisierungen und Abnahmegrenzen](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#architektur) · [Forschung C Registerpflegevorschlag (Reviewer)](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN/REGISTERVORSCHLAG.md) · [Abnahme .278](../recherche/AVERETH_278_B1_C0_ABNAHME_UND_INSTALLATION.md) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_279_FABLE_CODE_REVIEW.md#bestaetigte-nutzerentscheidungen-fable-code-review) · [Abnahme .280 (technische Restkorrekturen, 502b4c76)](../recherche/AVERETH_280_TECHNISCHE_RESTKORREKTUREN_ABNAHME_UND_INSTALLATION.md#2-abdeckungsmatrix) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="npc-14"></a>

### NPC-14 · Gemeinsame Geschichte als deterministische Kartenzeile

- **Umsetzung:** umgesetzt · **Entscheidung:** beschlossen – Nutzer (Forschung C, 30.11.2026) (C4-B: gemeinsame Geschichte aus tatsächlich belegtem Erleben; kein Implementierungsauftrag; .279 GPT-278-03 umgesetzt) · **Forschung:** C
- **Besitzstand:** .277 (R2-07, Minimalfix): Personenkarte und #npc zeigen bezeugte Vertragsabgaben (witnessed-Kenntnis des completed_contract) neben geteilten Erinnerungen; keine erfundene Erinnerung, Gehörtes zählt nicht.; .278 C-0 (C4-B, C10-B, ENT-138/147): sharedHistory/historyText – perspektivgebundene Geschichte aus Kennenlernen, Partyspannen, Kampfdatensatz (Seiten, Gefallene, Boss nach Profil), Verträgen mit eigenem Anteil; Narratorkarte, Begleiterblock, KNOWN PEOPLE, #npc und Personenkarte (Alarics Sicht) .279 (GPT-278-03): Kampfdatensatz mit Teilnahmespannen (fate_at, when, joined_log); eine Person kennt je Kampf nur, was in ihre eigene Teilnahme fällt; gezeigter eigener Anteil ist stets Alarics persönliche Zahlung.
- **Beobachtung:** Prototyp Experiment 03 (User21): Kompaktkarten etwa gleich groß, Begleiterzeilen +79/+94 Tokens; Spielwirkung nicht gemessen. User21-Fortsetzung (GPT R2-07): Schreiber kennt beide Abgaben, hat aber nur die Erstsichtung als gemeinsame Erinnerung; ein minimaler .277-Fix wäre Teilmenge dieses Eintrags. Fable G3 bestätigt reine Projektion; W14 ungenutzte Felder und V6 teure Auswahl mit F5 prüfen. Bestehende Perspektivregeln erhalten. .281: V6/W14 behoben (F5a: erst bewerten, dann Text bauen; npcContinuity linear); Einladung (C-3) und Begleiterblock lesen die Geschichte.
- **Bedingung:** C Stufe 0 nach .277-Abnahme und User22; vorhandenen R2-07-Fix berücksichtigen, nicht doppeln.
- **Leitplanke:** Teilnahme/Kampfseite explizit prüfen, Gegner nicht zu Mitstreitern machen, Boss/Überleben/Verletzung mechanisch belegen statt Namensregex; Zahlungen nur nach tatsächlicher Wahrnehmung, keine geheimen oder fremden Informationen. Identität/Namenswissen/seen und Revision schützen. Keine Gefühlsbehauptung, neue Bank oder Modellzusammenfassung.
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `src/knowledge.js sharedHistory/historyText/salience` · `src/engine.js fightRecord` · `src/party.js reduceParty spans` · `src/commands.js npc` · `src/ui/model/people.js history`
- **Siehe:** [NPC-10](#npc-10), [NPC-13](#npc-13), [UI-I3](#ui-i3), [WELT-12](#welt-12), [ENT-90](#ent-90), [ENT-93](#ent-93), [ENT-96](#ent-96), [ENT-98](#ent-98), [NPC-02](#npc-02), [PARTY-01](#party-01), [ENT-316](#ent-316)
- **Belege:** [Forschung C §7.4](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md#74-gemeinsame-geschichte-als-deterministische-kartenzeile-prototyp-exp-03) · [Entscheidung C4](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md#c4) · [Experiment 03](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN/skripte/exp03_gemeinsame_geschichte.mjs) · [User21-Fortsetzung, GPT R2-07](../testrun_10b/user-20261130-143042-276/fortsetzung_2/REVIEW_2.md) · [Forschung C (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md) · [Nutzerentscheidung und GPT-Präzisierung C4](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c4) · [Nutzerentscheidung und GPT-Präzisierung C7](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c7) · [Nutzerentscheidung und GPT-Präzisierung C10](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c10) · [Nutzerentscheidung und GPT-Präzisierung C12](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c12) · [GPT-Präzisierungen und Abnahmegrenzen](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#architektur) · [Forschung C Registerpflegevorschlag (Reviewer)](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN/REGISTERVORSCHLAG.md) · [Claude-Gegenreview User21-Fortsetzung (R2-05–08)](../testrun_10b/user-20261130-143042-276/fortsetzung_2/CODEX_GEGENREVIEW.md) · [Abnahme und Installation .277](../recherche/AVERETH_277_USER21_KORREKTUREN_ABNAHME_UND_INSTALLATION.md) · [Abnahme .278](../recherche/AVERETH_278_B1_C0_ABNAHME_UND_INSTALLATION.md) · [Abnahme .279 (GPT-278-03)](../recherche/AVERETH_279_USER22_278_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md#k6) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_279_FABLE_CODE_REVIEW.md#bestaetigte-nutzerentscheidungen-fable-code-review) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="npc-15"></a>

### NPC-15 · Haltung als belegte qualitative Sicht, entkoppelt von der Kampfzahl

- **Umsetzung:** umgesetzt · **Entscheidung:** beschlossen – Nutzer (Forschung C, 30.11.2026) (C2-B/C9-B/C10-B: qualitative Haltung ohne Kampfwirkung; kein Implementierungsauftrag) · **Forschung:** C
- **Besitzstand:** .281 (Fachplan C Stufe C-1, Etappe 11 5cfdca91): Gewaltgrenze: report.attitude bucht nur mit kind (hostile/ally/stand_down) und Beleg, sonst attitude_social; Kampfhaltung genau ±20 bzw. 0 (kleinster Wert an der Schwelle, ENT-143); Haltungsnotizen memory.regard (Variante R1) mit regard-Prüfung, Projektion regardOf ohne Summe, überwundene Notiz als „earlier“; soziale Spanne state.social (Raumwechsel keine Begegnung); Extractor-Zeile PEOPLE WITH HISTORY nur bei Bedarf; ein Absatz im Narratorvertrag (NPC CONTINUITY). Gegenreview 2 Nr. 13/14: Envelope „harm or hostility in deed“, Rast zählt mit Dauer. .282 (K4, Gegenreview; S9/S11): Kampfhaltung nur mit eigener, nicht verneinter, gegen Alaric oder seine Seite gerichteter Tat (eigenes „his“ kein Ziel; Zusage, etwas zu verhindern, keine Verneinung); Meinungswechsel nur im selben Sachbezug.
- **Beobachtung:** Korpus: persönliche Läufe 1 Haltungsbuchung in 447 Extraktionen, OpenRouter 8 eindeutige in 729 (gleiches Modell); User21: Erzählung zeigte Anerkennung, Extractor meldete nichts; 10/82 soziale Erinnerungen enthalten Haltungssprache. .281: Entscheidungsbedarf Dauerfeindschaft nur in Worten, Gewohnheitsbeleg ohne Rast, Kampfhaltung von Partymitgliedern, Mindestdauer einer Rast; Extractor-System +166 Tokens statt Planwert ≤ +80 (T-02); T-01 nicht natürlich gemessen. Die vorher offenen Fragen Dauerfeindschaft nur in Worten und Gewohnheitsbeleg ohne Rast sind durch S11-B/ENT-143 und S10-B/ENT-136 entschieden; Mindestdauer und Haltung von Partymitgliedern getrennt offen. Mechanischer Nachweis bleibt. GPT-282-03/ENT-383: soziale Entwicklung nicht mit Händlerbegegnung gleichsetzen.
- **Bedingung:** Natürliche Bewährung und spätere Abnahme ausstehend; kein zusätzlicher Provideraufruf.
- **Leitplanke:** Keine Beziehungszahlen/Balken, kein automatisches Vertrauen aus Geschenk, Kampf, Höflichkeit oder Spielerzuschreibung. Nur tatsächliche eigene wahrgenommene Reaktion mit Ursache und Dauerrelevanz; höchstens eine Notiz je Figur/Antwort, Revision mit Quelle. Qualitative Notiz nie im Spieler-HUD und nie Einfluss auf sideOf/opensViolence/Envelope. Normale Gewalt- und Einwilligungsschutzfälle erhalten. Keine Kampfwirkung gewöhnlicher Sympathie oder Kränkung.
- **Spielerwunsch:** User01 (Beziehungen ausbauen)
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `src/delta.js L638–652 attitude` · `src/v4/scene_handles.js L193–198 sideOf` · `src/policy.js L12–19 opensViolence` · `content/deltas.json L409 attitude`
- **Siehe:** [NPC-04](#npc-04), [NPC-12](#npc-12), [ENT-09](#ent-09), [NPC-13](#npc-13), [ENT-87](#ent-87), [ENT-88](#ent-88), [ENT-89](#ent-89), [ENT-95](#ent-95), [ENT-96](#ent-96), [NPC-14](#npc-14), [ENT-143](#ent-143), [ENT-136](#ent-136), [ENT-383](#ent-383)
- **Belege:** [Forschung C §7.2](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md#72-repräsentation-von-haltung--alternativen) · [Forschung C §4.3 User21](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md#43-user21-warum-vier-begleiter-nach-einem-gemeinsamen-dungeon-ohne-haltung-blieben) · [Entscheidung C2](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md#c2) · [Experiment 02](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN/ausgaben/exp02_zusammenfassung.json) · [Forschung C (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md) · [Nutzerentscheidung und GPT-Präzisierung C1](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c1) · [Nutzerentscheidung und GPT-Präzisierung C2](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c2) · [Nutzerentscheidung und GPT-Präzisierung C3](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c3) · [Nutzerentscheidung und GPT-Präzisierung C9](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c9) · [Nutzerentscheidung und GPT-Präzisierung C10](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c10) · [GPT-Präzisierungen und Abnahmegrenzen](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#architektur) · [Forschung C Registerpflegevorschlag (Reviewer)](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN/REGISTERVORSCHLAG.md) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md) · [Nutzerentscheidungen S1–S15 (GR1)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6fcf20f64b041893060d10f097b3f44f10c5f305/avereth-engine/docs/BUILD_281_ETAPPEN.md#L1323) · [Bestätigte Nutzerentscheidungen E1–E3 und GPT-282-01–04 (01.12.2026)](../recherche/AVERETH_282_KONSOLIDIERTER_RESTABGLEICH_UND_PATCHPLAN.md#bestaetigte-nutzerentscheidungen-282) · [Abnahme .282 §3 (Stand der Nutzerentscheidungen)](../recherche/AVERETH_282_KONSOLIDIERTE_KORREKTUREN_ABNAHME_UND_INSTALLATION.md#3-stand-der-nutzerentscheidungen)

<a name="npc-16"></a>

### NPC-16 · Ausgesprochene Absichten, Treffpunkte und ein optionaler Initiative-Hinweis

- **Umsetzung:** teilweise · **Entscheidung:** beschlossen – Nutzer (Forschung C, 30.11.2026) (C5-B/C6-B: ausgesprochene Pläne und ein geteilter optionaler Hinweisplatz; kein Implementierungsauftrag) · **Forschung:** C/B
- **Besitzstand:** .281 (Fachplan C Stufe C-2, Etappe 11 5cfdca91): Absicht als Thread-Art plan (window, mode, said) im bestehenden Katalog, Projektion plansAt für Ort und Fenster, Ankunftskarte mit Absicht; geänderte Verabredung als typisiertes changed mit deterministischer Prüfung von Identität, Chronologie, Legalität und Autorität, Wortliste CHANGE entfernt (Fable F12); C-Quellen agreement, intent, person, regard und agenda am gemeinsamen Hinweisplatz mit einer Sperre (Gegenreview 2 Nr. 8: ein Schlüssel je Absprache); Präferenz einer Person mit Absicht (X-02).
- **Offener Rest:** Anlass warned (Warnung) nicht gebaut; „außer Hörweite“ ohne typisierte Quelle (Gegenreview 2 Nr. 16, Entscheidungsbedarf); Planfenster nach Ankunfts- statt Aufbruchszeit (Gegenreview 2 Nr. 17, als Grenze dokumentiert); abgeleitete Weiterentwicklung mit WELT-22.
- **Beobachtung:** Korpus: `agenda` 2-mal gebucht; 17 von 81 NPCs persönlicher Läufe mehrfach anwesend; Prototyp Experiment 05: 0–3 Hinweise je persönlicher Kampagne, 8/37 Züge im sozialen Langlauf; User18: Treffabsicht ging verloren. Fable F12/V1: ausdrückliche belegte Änderung eines Treffpunkts statt CHANGE-Wortliste mit C-Paketen abstimmen. .280 (502b4c76): F12 in .280 nicht bearbeitet (C1/C2 zugeordnet). .281: Stärke von X-02 als Entscheidungsbedarf (Etappe 11); Edit nicht eigens geprüft.
- **Bedingung:** C Stufe 2 mit B2 (U4/U5/U12) und nach sinnvoller C0/C1-Grundlage; abgeleitete Weiterentwicklung erst mit WELT-22.
- **Leitplanke:** Keine automatische Anwesenheit, Teleport, Quote, Tick, Tagesplan oder neuer PULSE-Wurf. Kein Pflichtgespräch oder Spielerauftrag. Narrator frei, Hinweis zu ignorieren; anwesende NPCs dürfen unabhängig von PULSE natürlich reden/handeln. Keine Wortlisten als alleiniger Nachweis für Warnung oder Dankbarkeit; tatsächliche Wahrnehmung, Quelle, Zeit und Ort beachten.
- **Spielerwunsch:** User02, User16, User18 (NPC greift Angelegenheit selbst auf)
- **Siehe:** [NPC-06](#npc-06), [WELT-06](#welt-06), [WELT-12](#welt-12), [WELT-22](#welt-22), [ENT-60](#ent-60), [ENT-68](#ent-68), [ENT-91](#ent-91), [ENT-92](#ent-92), [NPC-13](#npc-13), [ENT-309](#ent-309), [ENT-318](#ent-318)
- **Belege:** [Forschung C §8](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md#8-eigeninitiative-und-lebendige-npcs) · [Entscheidung C5](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md#c5) · [Entscheidung C6](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md#c6) · [Experiment 05](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN/skripte/exp05_initiative_anlaesse.mjs) · [Forschung C (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md) · [Nutzerentscheidung und GPT-Präzisierung C5](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c5) · [Nutzerentscheidung und GPT-Präzisierung C6](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c6) · [GPT-Präzisierungen und Abnahmegrenzen](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#architektur) · [Forschung C Registerpflegevorschlag (Reviewer)](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN/REGISTERVORSCHLAG.md) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_279_FABLE_CODE_REVIEW.md#bestaetigte-nutzerentscheidungen-fable-code-review) · [Abnahme .280 (technische Restkorrekturen, 502b4c76)](../recherche/AVERETH_280_TECHNISCHE_RESTKORREKTUREN_ABNAHME_UND_INSTALLATION.md#2-abdeckungsmatrix) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

## PARTY – Party und Begleiter

<a name="party-01"></a>

### PARTY-01 · Dauerhafte Party, gemeinsamer Kampf, Teilung

- **Umsetzung:** umgesetzt · **Entscheidung:** beschlossen – Nutzer (User21/.277, 30.11.2026) (R2-01/E2-B; umgesetzt in .277 (technisch abgenommen; GPT-Diffreview ausstehend); .279 K2/K5 umgesetzt (technisch abgenommen; GPT-Diffreview ausstehend)) · **Forschung:** –
- **Besitzstand:** Dauerhafte Party mit Kampf-/Quest-XP, Standardteilung und Sonderansprüchen (.217–.267). .277 (K1.1): einheitliche Anteilsklasse in recordWork/vestQuest/settleQuest (feeAgreement: nur Abrede mit eigener Vergütung ist Sonderanspruch), Sachbeute-Abrede lässt Geldanteil, Dedupe; User21 5 × 10 cp. .279 (K2, User22 R3): nicht buchbare Anteile (60:40, Prozent, Drittel) bleiben Gespräch (party_share, PARTY DISCUSSION), nie als anderer Anteil gespeichert oder ausgezahlt; Gegenvorschlag des gewöhnlichen gleichen Anteils ist die gewöhnliche Einladung (eigene Entscheidung der Person); Sprechervertrag mit Rufnamen; Begleiter, der weggeht, bleibt Mitglied (NOT PRESENT). OR282-C03: Abgabe bei Ankunft meldet Auszahlung und Anteile wie die Theke (guild.js settlementSplit), bedingte Abgabe nennt die Anteile vorab; bereits gezahlte Anteile als „Already settled“ im Katalog und als Hinweis auf der Zahlungskarte; zusätzliche Gabe bleibt möglich. (Produkt 825860c6; unabhängiger GPT-Gegenreview §15 bestätigt, OR282-Restabschluss §17 auf 8e94fc35)
- **Beobachtung:** Fable F7/F14/F18/F19, V3/R7 und GPT-279-01: beide Rekrutierungspfade, falsche Anteilsablehnungen und fifty-fifty-Untertyp, Vergütung nach Austritt, Abschied/HUD konsistent. FV1 und FV2 bestätigt; vereinbarte Führung direkt mit eigener Handlung, neue Anfrage weiterhin autonom; keine Prozentarchitektur. Umsetzung nach Restabgleich offen. Korrekturpaket GPT-279 (eddeb001): GPT-279-01 behoben. Ein nicht buchbarer Anteil bleibt Gespräch, gleich ob der Planner invite oder offer meldet; sein Gegenvorschlag zählt nach seinem eigenen Zitat. F7, F18/F19 und V3 offen. Dungeon B5/R7: Partyarbeitsschlüssel aus tatsächlicher Etageninstanz; Return Stone versetzt nur Alaric, tatsächliche Trennung vorab transparent und konsistent buchen. Wirtschaftsreview I2: Begleiterhandel aus tatsächlich persönlicher Börse und konkretem Besitz beider Parteien, kein Münzerzeugen/-verlust. WP2-A kurzfristig, kein autonomes Shopping oder neue E7-Freigabe. B6 Munition pro Besitzer; B7 echte Ausrüstungsidentität. .280 (502b4c76): F7, F14, F18, F19, R7 und V3 behoben: Anteile nur im Anteilskontext, gemischt bleibt Gespräch; eine Buchung beim Austritt für Abschied und Entfernen, vor der Abgabebereitschaft der gewöhnliche Anteil (FV1); Anweisung innerhalb vereinbarter Führung ohne Modellaufruf und Zug (FV2). GPT-280-01/06/07: pro tatsächlicher GO-Etappe Mitreise/solo/with; bei gemischten Führungsabreden UI pro gewähltem Begleiter (Engine entscheidet bereits pro Person), Entwurf nur nach tatsächlich gebuchter Anweisung neu binden. Anteilsschutz-Gegenprobe: odds im gleichen Teilsatz überspringt auch eine ausdrücklich benannte 60%-Vergütung; nachgelagerte Annahme prüfen, keine Prozentarchitektur. VestOnLeave und gewöhnlicher Früh-Austrittsanspruch sind .280-Besitzstand laut Abnahme. .281 (Etappen 3–5 und 12, Gegenreviews): GPT-280-06/07 und Fable W3 behoben (Führung je gewähltem Begleiter; eine Einordnung der Anteilswörter shareOf); Begleiterhandel aus beiden Börsen und konkretem Besitz (I2, ENT-355); Partyarbeit an der Etageninstanz und erst nach der Annahme; Return Stone lässt Begleiter mit Status zurück (ENT-345); Hälfte-Abrede bei Teilabrechnung auf den gezahlten Betrag. Entscheidungsbedarf: Anspruch aus einer vestierten Hälfte-Abrede bei Vertragsende ohne Zahlung; GPT-Gegenreview 1 E4-04/E5-04 für den Korrekturpatch nach .281.
- **Spielerwunsch:** User14, User18
- **Quellenhinweise aus Bericht D:** U14, U18
- **Aliase:** `REG:PARTY-01`
- **Siehe:** [ENT-70](#ent-70), [ENT-274](#ent-274), [ENT-305](#ent-305), [ENT-306](#ent-306), [ENT-309](#ent-309), [ENT-313](#ent-313), [ENT-315](#ent-315), [ENT-345](#ent-345), [ENT-348](#ent-348), [ENT-350](#ent-350), [ENT-355](#ent-355), [ENT-362](#ent-362)
- **Belege:** [Kanon „Dauerhafte Party“](../02_DESIGN_KANON.md#dauerhafte-party-ab-der-serie-236244-verbindlich) · [Bericht D §3 (PARTY-01)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#32-npc-und-party) · [User21 GPT-Erstreview](../testrun_10b/user-20261130-143042-276/REVIEW.md) · [User21 unabhängiger Gegenreview](../testrun_10b/user-20261130-143042-276/CODEX_GEGENREVIEW.md) · [Beschlossener .277-Zuschnitt, Auftrag vorbereitet](../testrun_10b/user-20261130-143042-276/PATCHENTSCHEIDUNG_277.md#pakete) · [Nutzerentscheidung und GPT-Präzisierung E2](../testrun_10b/user-20261130-143042-276/PATCHENTSCHEIDUNG_277.md#e2) · [Abnahme und Installation .277](../recherche/AVERETH_277_USER21_KORREKTUREN_ABNAHME_UND_INSTALLATION.md) · [Abnahme .279 (K2)](../recherche/AVERETH_279_USER22_278_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md#k2) · [User22 Gegenreview §3](../testrun_10b/user-20261130-195255-277/CODEX_GEGENREVIEW.md) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_279_FABLE_CODE_REVIEW.md#bestaetigte-nutzerentscheidungen-fable-code-review) · [Abnahme .279 §9 (Korrekturpaket GPT-279, eddeb001)](../recherche/AVERETH_279_USER22_278_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md#gpt-279) · [Dungeon-/Quest-Gegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_DUNGEONS_QUESTS_EREIGNISARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-dungeon-quest-review) · [Wirtschafts-/Gegenstands-/Progressionsgegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression) · [Abnahme .280 (technische Restkorrekturen, 502b4c76)](../recherche/AVERETH_280_TECHNISCHE_RESTKORREKTUREN_ABNAHME_UND_INSTALLATION.md#2-abdeckungsmatrix) · [Unabhängiger GPT-Diffreview .280 und Restabgleich](../recherche/AVERETH_280_GPT_DIFFREVIEW.md) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md) · [Serienbericht .282 §14 (OR282-Korrektur)](../recherche/AVERETH_282_NATUERLICHE_OPENROUTER_SPIELTESTSERIE.md#14-eigene-neubewertung-und-gezielte-korrektur-or282-claude) · [Unabhängiger OR282-Codegegenreview und Abschluss (§15–§17)](../recherche/AVERETH_282_NATUERLICHE_OPENROUTER_SPIELTESTSERIE.md#17-unabhängige-gpt-restabnahme-c01)

<a name="party-02"></a>

### PARTY-02 · Party-Onboarding: wann und wie einladen

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** gewünscht – Nutzer (Spielerfeedback) · **Forschung:** A
- **Spielerwunsch:** User18
- **Quellenhinweise aus Bericht D:** U18 Z3, Z15
- **Aliase:** `REG:PARTY-02`
- **Belege:** [Bericht D §3 (PARTY-02)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#32-npc-und-party)

<a name="party-03"></a>

### PARTY-03 · Mehrfacheinladung in einem Zug

- **Umsetzung:** umgesetzt · **Entscheidung:** gewünscht – Nutzer (Spielerfeedback) · **Forschung:** A/C
- **Besitzstand:** User21 .276 M19–20: #party invite npc.brenna,npc.sera,npc.tam, drei eigene Einladungsentscheidungen und Beitritte; im aktuellen Produkt und natürlichen Test belegt.
- **Beobachtung:** Mehrfachauswahl ist Besitzstand, nicht automatische Gruppeneinladung. Letztere bleibt eigene Erweiterung.
- **Spielerwunsch:** User18 (wie bei #assign)
- **Quellenhinweise aus Bericht D:** U18_02 Z1
- **Aliase:** `REG:PARTY-03`
- **Historische Kennungen:** `SU18A.mehrfach`
- **Belege:** [Bericht D §3 (PARTY-03)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#32-npc-und-party) · [User21 GPT-Erstreview](../testrun_10b/user-20261130-143042-276/REVIEW.md) · [User21 unabhängiger Gegenreview](../testrun_10b/user-20261130-143042-276/CODEX_GEGENREVIEW.md) · [User21 Spielerfeedback](../testrun_10b/user-20261130-143042-276/originals/feedback.txt)

<a name="party-04"></a>

### PARTY-04 · P7: Party-Rückübersetzung im X-Vertrag vereinfachen

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** zurückgestellt – Nutzer (bis natürliche E-Kampagne) · **Forschung:** F/C
- **Quellenhinweise aus Bericht D:** V252C Z. 126
- **Aliase:** `REG:PARTY-04`
- **Belege:** [Validierung .252](../recherche/AVERETH_252_VALIDIERUNGSVEREINFACHUNG_ABNAHME.md) · [Bericht D §3 (PARTY-04)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#32-npc-und-party)

<a name="party-05"></a>

### PARTY-05 · Begleiter: Abfangen, Warten, Obergrenze, eigenes Wachstum, Nachlass, E-Söldner

- **Umsetzung:** teilweise · **Entscheidung:** vorgeschlagen – Fachplan/Reviewer · **Forschung:** C
- **Besitzstand:** .217–.244 dauerhafte Party, Begleiter-XP, Beuteteilung
- **Offener Rest:** Party-Obergrenze, Wachstum der Begleiter, E-Söldner, Mehrfacheinladung in einem Zug
- **Beobachtung:** Soziale Entwicklung nach PARTY-06 beschlossen, quantitative Optionen bleiben Forschung E. E-N1 plausible E-NPC-Erstausrüstung PARTY-07; E-N2 weitere mechanische Entwicklung nach C-/E-Erfahrung. Keine automatische Angleichung oder ungefragte Nutzung von Alarics Geld. I2 kurz korrigieren; I4 Signaturtechnik für gewachsene NPCs mit E7 und tatsächlicher Entwicklung, keine automatische Zusatzfähigkeit oder neue Balance. S3-A: kein Abfangen im Korrekturpatch; spätere Forschung unverändert.
- **Bedingung:** natürliches Spiel; Forschung C
- **Quellenhinweise aus Bericht D:** PSF §4/§10/§12, Party-Fachplan Z. 138/148
- **Aliase:** `INV:H-C08`, `REG:PARTY-05`
- **Historische Kennungen:** `RPARTY.offen`, `R261CL.begleiter`
- **Siehe:** [PROG-10](#prog-10), [PARTY-06](#party-06), [ENT-97](#ent-97), [ENT-98](#ent-98), [ENT-107](#ent-107), [ENT-108](#ent-108), [PARTY-07](#party-07), [ENT-355](#ent-355), [ENT-371](#ent-371)
- **Belege:** [Kanon Party](../02_DESIGN_KANON.md#dauerhafte-party-ab-der-serie-236244-verbindlich) · [Party-Fachplanung §12](../recherche/AVERETH_PARTY_SYSTEM_FACHPLANUNG.md) · [Bericht D §3 (PARTY-05)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#32-npc-und-party) · [Forschung C §9](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md#9-begleiter-und-party-als-langfristige-soziale-struktur) · [Forschung C (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md) · [Nutzerentscheidung und GPT-Präzisierung C11](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c11) · [Nutzerentscheidung und GPT-Präzisierung C12](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c12) · [Forschung E (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md) · [Nutzerentscheidung und GPT-Präzisierung E-N1](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-n1) · [Nutzerentscheidung und GPT-Präzisierung E-N2](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-n2) · [Forschung E Beleg 4](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/04_KLASSEN_SKILLS_TATEN_BEGLEITER.md) · [Wirtschafts-/Gegenstands-/Progressionsgegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression) · [Nutzerentscheidungen S1–S15 (GR1)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6fcf20f64b041893060d10f097b3f44f10c5f305/avereth-engine/docs/BUILD_281_ETAPPEN.md#L1323)

<a name="party-06"></a>

### PARTY-06 · Soziale Begleiterschicht: eigene Anliegen, Beziehungskontext bei Einladung, Wiedersehen

- **Umsetzung:** teilweise · **Entscheidung:** beschlossen – Nutzer (Forschung C, 30.11.2026) (C11-B/C12-B: eigene Anliegen und Kontext bei Einladung; kein Implementierungsauftrag) · **Forschung:** C/E
- **Besitzstand:** .281 (Fachplan C Stufe C-3, Schritte 3.1–3.3, Etappe 11 5cfdca91): der eine Einladungsaufruf erhält aus Sicht der Person history, regard, anchors, concern und last_invitation, dazu den Satz, dass frühere Erfahrung beides bewirken kann und nichts erzwingt; Wiederholungssperre löst nur eine eigene relevante Änderung (Gegenreview 2 Nr. 11: Schlüssel aus Status, Zielen, Bedingungen und eigener Änderung; Ort, Stufe und fremde Aufträge lösen nichts; Altschlüssel ohne Migration); eigenes Anliegen bleibt der Fakt agenda mit einer Lesart ownConcern in Kompaktkarte, Begleiterblock, Hinweisplatz und Einladung; kein Handels-, Lern-, Quest- oder Münzpfad liest es.
- **Offener Rest:** C-3 Schritt 3.4 (Notizen zwischen Begleitern, erzählte Vorwarnung vor einem Bruch; eigene Entscheidung); Spieleransicht des ausgesprochenen Anliegens (ENT-147 erlaubt sie) nicht gebaut; quantitative Entwicklung mit E.
- **Beobachtung:** Einladungsaufruf erhält heute Merkmale, Beruf, Kampftemperament, Ort, Bedingungen und Aufträge, keine Beziehungsgeschichte; Party-Abschnitt entfiel in User21 in jedem Dungeonzug. E-N2 stellt zusätzliche mechanische Entwicklung zurück; C11/C12 bleiben beschlossen und erzeugen keine automatischen Skill-, Ausrüstungs- oder Statänderungen. .281: Bei ausgeschaltetem Kontextplan v2 kann ein Anliegen doppelt erscheinen; der Prüfer kennt alte Array-Einladungsschlüssel nicht (Gegenreview 2, offen). S9-B ist in ENT-146 ausdrücklich bestätigt; GR2 Nr. 11 Orts-/Levelteil belegt. Relevanz tatsächlicher Meinungsänderung bleibt Prüfpunkt.
- **Bedingung:** Nach NPC-15; Zahlen und Ausrüstung mit Forschung E.
- **Leitplanke:** Individuelle Zustimmung, Besitz, Vergütung, XP und Autonomie unverändert (Kanon, ENT-32, ENT-70); kein Haltungsgrenzwert erzeugt allein einen Austritt; keine Begleiter-Privatquests (ENT-77). Keine ungefragte Ausgabe von Alarics Geld, keine automatische Ausrüstungs-/Skilländerung oder Zustimmung/Ablehnung aus Haltungsnotiz; geheime Informationen Dritter nicht in Entscheidungsprompt.
- **Spielerwunsch:** User21 („wenn es um Schüler oder Gefährten geht“)
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `src/v4/party_actions.js L163–164 Einladungsentscheidung`
- **Siehe:** [PARTY-05](#party-05), [PROG-10](#prog-10), [QUEST-12](#quest-12), [ENT-77](#ent-77), [NPC-15](#npc-15), [ENT-97](#ent-97), [ENT-98](#ent-98), [NPC-14](#npc-14), [NPC-16](#npc-16), [PARTY-01](#party-01), [ENT-108](#ent-108), [PARTY-07](#party-07), [ENT-146](#ent-146)
- **Belege:** [Forschung C §9](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md#9-begleiter-und-party-als-langfristige-soziale-struktur) · [Entscheidung C11](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md#c11) · [Entscheidung C12](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md#c12) · [Forschung C (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md) · [Nutzerentscheidung und GPT-Präzisierung C11](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c11) · [Nutzerentscheidung und GPT-Präzisierung C12](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c12) · [GPT-Präzisierungen und Abnahmegrenzen](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#architektur) · [Forschung C Registerpflegevorschlag (Reviewer)](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN/REGISTERVORSCHLAG.md) · [Forschung E (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md) · [Nutzerentscheidung und GPT-Präzisierung E-N2](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-n2) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md) · [Nutzerentscheidungen S1–S15 (GR1)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6fcf20f64b041893060d10f097b3f44f10c5f305/avereth-engine/docs/BUILD_281_ETAPPEN.md#L1323)

<a name="party-07"></a>

### PARTY-07 · Rangpassende Ausrüstung neu materialisierter E-NPCs

- **Umsetzung:** teilweise · **Entscheidung:** beschlossen – Nutzer (Forschung E, 30.11.2026) (E-N1; Zielrichtung, keine Implementierungsfreigabe) · **Forschung:** E
- **Besitzstand:** .281 (E1-N1, Etappe 6 a0982660): eine Person mit Starterkit-Vorlage, eigenem Level im E-Band und keiner anderen etablierten Rolle als adventurer erhält beim ersten entity.sheet_set einmalig Waffe und Rüstung ihrer Klasse als E-Stücke; Qualität je Slot deterministisch nach 10/60/25/5/0 (gear.json instances.npc_starter_quality.E), Werte wie ein E-Angebot, Profil-Schnappschuss; eine gezeigte Waffe (armed) hat Vorrang; kein zweiter Satz, kein Aufwerten, kein PC-Scaling; D und höher ohne Gewichte gesperrt. .282 (K7 95dfdb09; S6–S8): eine Waffenwertetabelle für Spieler und NPCs, gezeigte Waffe mit vollem Profil; nur nach Art benannte Erstwaffe eines (auch ehemaligen) Abenteurers rangpassend; beim ersten Bogen gehaltene Objekte sind die Ausrüstung.
- **Offener Rest:** F-Kits ohne Profil-Schnappschuss bleiben technischer Rest; Stärke neuer E-Abenteurer und F-Gegner mit Qualitätswaffen beobachten.
- **Beobachtung:** rulesetTwoSheet materialisiert Ausrüstung aus Vorlage/Override, Statentwicklung separat; E-NPC-Vorlagen können F-Startausrüstung tragen. E1: B7/I1/I5/S3 gemeinsames Profil getragenes Stück ↔ konkreter Besitz; Rang/Qualität/Herkunft unabhängig vom Träger, keine Aufwertung bei Aufstieg oder Neuvergabe bei Rückkehr. ENT-107/170 bleiben maßgeblich; Tabellenauswahl gesonderte Balancefrage. .281: GPT-Gegenreview 1 B.6 (E6-01: Rang und Qualität einer etablierten Waffe im NPC-Blatt) für den Korrekturpatch nach .281. S6–S8 (ENT-373–375) entschieden; nicht als bereits vollständig umgesetzt werten.
- **Bedingung:** Kleiner späterer Konsistenzpunkt nach .277, gesonderter Auftrag.
- **Leitplanke:** Kein PC-Scaling, kein automatisches Umrüsten bekannter NPCs, keine Erzeugung weiterer Gegenstände bei Wiederkehr/Partybeitritt/Reload. Vermögen, Herkunft und individuelle Zustimmung bleiben.
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `src/npcgen.js:114–149 rulesetTwoSheet`
- **Siehe:** [PROG-10](#prog-10), [PARTY-05](#party-05), [PARTY-06](#party-06), [PROG-03](#prog-03), [ENT-107](#ent-107), [ENT-364](#ent-364), [ENT-373](#ent-373), [ENT-374](#ent-374), [ENT-375](#ent-375)
- **Belege:** [Forschung E (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md) · [Forschung E Registerpflegevorschlag (Reviewer)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/08_REGISTER_PFLEGEVORSCHLAG.md) · [Forschung E Beleg 4](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/04_KLASSEN_SKILLS_TATEN_BEGLEITER.md) · [Begleiterdaten](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/daten/companion_results.json) · [Nutzerentscheidung und GPT-Präzisierung E-N1](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-n1) · [GPT-Präzisierungen und Abnahmegrenzen](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#gegenreview) · [Wirtschafts-/Gegenstands-/Progressionsgegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md) · [Nutzerentscheidungen S1–S15 (GR1)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6fcf20f64b041893060d10f097b3f44f10c5f305/avereth-engine/docs/BUILD_281_ETAPPEN.md#L1323) · [Abnahme .282 §3 (Stand der Nutzerentscheidungen)](../recherche/AVERETH_282_KONSOLIDIERTE_KORREKTUREN_ABNAHME_UND_INSTALLATION.md#3-stand-der-nutzerentscheidungen)

<a name="party-08"></a>

### PARTY-08 · Reit- und Begleittiere als freiwillige spätere Möglichkeit

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** zurückgestellt – Reviewer (GPT, Forschung G, 30.11.2026) (Als spätere Idee erhalten (G13-A); keine fachliche oder Produktfreigabe.) · **Forschung:** G
- **Offener Rest:** G-40: domestizierte Tiere/Monster oder Reittier; eigener Party-/Reisefachplan nötig, keine Mechanik freigegeben.
- **Bedingung:** Späterer Bedarfsbeleg und gesonderte Nutzerentscheidung.
- **Leitplanke:** Kanon, Spielerhoheit und NPC-Autonomie wahren; kein zusätzlicher Modellaufruf ohne Entscheidung.
- **Siehe:** [PARTY-05](#party-05), [PARTY-06](#party-06), [WELT-08](#welt-08), [ENT-239](#ent-239)
- **Belege:** [Forschung G (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md) · [GPT-Gegenreview und Registerentscheidung](../recherche/AVERETH_276_FORSCHUNG_G_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#g13) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j)

## KAMPF – Kampf und Aktionen

<a name="kampf-01"></a>

### KAMPF-01 · Haupt- und Nebenaktion je Zug inkl. Charge-Extraband und NPC-Taktik

- **Umsetzung:** umgesetzt · **Entscheidung:** beschlossen – Nutzer (designbeschlossen, .208) · **Forschung:** –
- **Besitzstand:** .208 Engine, .209 kompakte Auswahl
- **Beobachtung:** Fable F17: Eröffnungsvorschau kann falsches Band versprechen; FV4 unterscheidet Gegnerziel und bewusstes räumliches Band. FV2 vereinbarte Führung kombinierbar, tatsächliche NPC-Aktion bleibt eigener Initiative zugeordnet. .280 (502b4c76): F17 nach FV4 und V3 nach FV2 behoben. GPT-280-05/06: bei einzelner Flächenattacke wird explizites Band nicht bis Ausführung gebunden (expected_band nur phase); Zielwahl nicht still auf anderes Band umdeuten. Gemischte taktische Führung mit erhaltenem Entwurf und eigener Initiative prüfen. ENT-306/308 unverändert; keine Geometrie-/Kiting-/Balanceänderung. S2-C (ENT-370) ergänzt eine allgemeine Ganzzugoption; bestehende Main-/Minor-Regeln bleiben im bisherigen Umfang unverändert. Umsetzung noch zu prüfen. GPT-282-01/ENT-381: Ganzzug-Sprint auch im Solokampf; beide Schritte legal, keine Zusatzaktion, keine neue Geometrie.
- **Quellenhinweise aus Bericht D:** K1, .192-D, U06/U11
- **Aliase:** `INV:H-K01`, `REG:KAMPF-01`
- **Historische Kennungen:** `33.K1`
- **Siehe:** [ENT-306](#ent-306), [ENT-308](#ent-308), [ENT-370](#ent-370), [ENT-381](#ent-381)
- **Belege:** [Kanon §5](../02_DESIGN_KANON.md#5-kampf-und-progression) · [Codebeleg C12](../recherche/AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/codebelege_ausgabe.md) · [Bericht D §3 (KAMPF-01)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#33-kampf-monster-progression) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_279_FABLE_CODE_REVIEW.md#bestaetigte-nutzerentscheidungen-fable-code-review) · [Abnahme .280 (technische Restkorrekturen, 502b4c76)](../recherche/AVERETH_280_TECHNISCHE_RESTKORREKTUREN_ABNAHME_UND_INSTALLATION.md#2-abdeckungsmatrix) · [Unabhängiger GPT-Diffreview .280 und Restabgleich](../recherche/AVERETH_280_GPT_DIFFREVIEW.md) · [Nutzerentscheidungen S1–S15 (GR1)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6fcf20f64b041893060d10f097b3f44f10c5f305/avereth-engine/docs/BUILD_281_ETAPPEN.md#L1323) · [Bestätigte Nutzerentscheidungen E1–E3 und GPT-282-01–04 (01.12.2026)](../recherche/AVERETH_282_KONSOLIDIERTER_RESTABGLEICH_UND_PATCHPLAN.md#bestaetigte-nutzerentscheidungen-282)

<a name="kampf-02"></a>

### KAMPF-02 · Flucht und Verfolgung (Chase)

- **Umsetzung:** teilweise · **Entscheidung:** beschlossen – Nutzer (Mechanik seit .154; C1–C3 nur Optionen) · **Forschung:** User21
- **Besitzstand:** pcFlee/escapeRoll/chase; pcFlee/escapeRoll/chase im Kampf
- **Offener Rest:** natürliche End-to-End-Abnahme (C0), Optionen C1–C3; natürliche End-to-End-Abnahme; Fluchtwerte/Gruppenmalus
- **Beobachtung:** S4-A (ENT-372) erhält die bestehenden Fluchtregeln und den Fluchtmalus.
- **Bedingung:** Befund in User21; nur bei reproduzierter Lücke
- **Leitplanke:** kein neues Chase-Minispiel
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `src/combat.js:1348–1351`
- **Quellenhinweise aus Bericht D:** Q4-Teil, Chase-Plan Z1–Z14
- **Aliase:** `INV:H-K06`, `REG:KAMPF-02`, `HIS:IK-E08`
- **Historische Kennungen:** `S33.q4.c0`, `S33.q4.c13`, `S33.q4.menschentest`, `FPKAMPFW.flucht`
- **Siehe:** [ENT-372](#ent-372)
- **Belege:** [33 Kandidaten Q4 Ist-Stand](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/834fcd33de0f5043becf981bb16d675a6cdf0f73/07_ROADMAP_NACH_10B_ENTWURF.md) · [Codebeleg C11](../recherche/AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/codebelege_ausgabe.md) · [Bericht D §3 (KAMPF-02)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#33-kampf-monster-progression) · [Bericht HIS §4 (IK-E08)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [Nutzerentscheidungen S1–S15 (GR1)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6fcf20f64b041893060d10f097b3f44f10c5f305/avereth-engine/docs/BUILD_281_ETAPPEN.md#L1323)

<a name="kampf-04"></a>

### KAMPF-04 · Signaturbaukasten: Status, Resistenz/Schwäche, angekündigte Angriffe, Flug, Rudeltaktik, Bossphasen

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** vorgeschlagen – Reviewer (Monsteranalyse 28.10.) (Gate (Main/Minor, F→E) erfüllt; Nutzerentscheidungen der Monsteranalyse offen) · **Forschung:** G/E/J
- **Offener Rest:** zuerst ein konterbarer Signaturtyp; zuerst ein Signaturtyp mit Gegenmöglichkeit
- **Beobachtung:** M5/M6 mit je zwei Gefolgsleuten auch bei Guardian erschweren E-Solospiel erheblich; abgeschwächte artgerechte Variante mit optional einem Bossgefolgsmann noch zu prüfen. Keine Freigabe neuer Signatur-/Bossphasenmechanik durch E-R1/D1. Forschung G: Bosssignatur (G-15) und außergewöhnliche Individuen (MON-07) als Anwendungsfälle. Forschung J (J04): Ankündigung nur auf ENGAGED ist durch die freie Nebenaktion wertlos; Weitschlag ohne D-Antwort ist Strafe; erste Signatur besser Ansturm oder Rudeltaktik
- **Bedingung:** historisches Gate „nach Main/Minor und F→E“ ist seit .208/.263 erfüllt
- **Leitplanke:** nur mit Enginewirkung
- **Einwand:** GPT (Gegenreview Monsteranalyse, 28.10.): zuerst nur ein Signaturtyp mit Enginewirkung und taktischer Gegenmöglichkeit; ein Körperteil als Beute erzwingt keinen Kampfeffekt
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `src/combat.js:413 (Resistenz nur über Passive)`
- **Quellenhinweise aus Bericht D:** K4, K17, MON B1/B3/B4, 141#14–28/71–87
- **Aliase:** `INV:H-K05`, `REG:KAMPF-04`, `HIS:IK-G02`
- **Historische Kennungen:** `33.K4`, `K20.K17`, `141.DUN.07`, `141.PRG.10`, `04.mem.bossphasen`, `RMON.B`
- **Siehe:** [MON-05](#mon-05), [ENT-19](#ent-19), [ENT-99](#ent-99), [ENT-102](#ent-102), [ENT-106](#ent-106), [PROG-11](#prog-11), [PROG-14](#prog-14), [MON-07](#mon-07), [ENT-238](#ent-238), [ENT-247](#ent-247)
- **Belege:** [Monsteranalyse Paket B](../recherche/MONSTERDESIGN_ANALYSE_20261028.md) · [Codebeleg C10](../recherche/AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/codebelege_ausgabe.md) · [Bericht D §3 (KAMPF-04)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#33-kampf-monster-progression) · [Bericht HIS §4 (IK-G02)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [Forschung E (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md) · [Nutzerentscheidung und GPT-Präzisierung E-D1](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-d1) · [Nutzerentscheidung und GPT-Präzisierung E-R1](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-r1) · [Nutzerentscheidung und GPT-Präzisierung E-K3](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-k3) · [Forschung E Beleg 2](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/02_KAMPF_DUNGEON_SOLO_PARTY.md) · [Forschung G (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md) · [Forschung J, Registervorschlag und Belegzuordnung](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/11_REGISTERVORSCHLAG.md) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j)

<a name="kampf-05"></a>

### KAMPF-05 · Summons

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** vorgeschlagen – Reviewer (Recherche 28.10.) (Gate „nach Main/Minor“ erfüllt) · **Forschung:** E/G/J
- **Offener Rest:** Hypothese: ein Wesen, Befehl kostet Minor
- **Beobachtung:** Forschung J: gerufene Einheit (B-07) mit Befehl als Nebenaktion, keine XP/Beute/Taten, endet bei Kampfunfähigkeit des Rufers
- **Bedingung:** historisches Gate Main/Minor seit .208 erfüllt
- **Leitplanke:** ein Wesen, Befehl = Nebenaktion, keine Gratisaktionen
- **Einwand:** GPT-Einwand (Recherche 28.10., angenommen): nur Prototyp-Hypothese, keine Balance ohne Aktionsökonomie
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `src/combat.js:75 (nur Kommentar)`
- **Quellenhinweise aus Bericht D:** K6, AIR §4.7
- **Aliase:** `INV:H-K10`, `REG:KAMPF-05`, `HIS:IK-E05`
- **Historische Kennungen:** `33.K6`, `04.mem.summons`
- **Siehe:** [ENT-239](#ent-239)
- **Belege:** [Recherche §4.7](../recherche/AI_RPG_RECHERCHE_20261028.md#47-summons-und-begleiter) · [Codebeleg C09](../recherche/AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/codebelege_ausgabe.md) · [Bericht D §3 (KAMPF-05)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#33-kampf-monster-progression) · [Bericht HIS §4 (IK-E05)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [Forschung J, Registervorschlag und Belegzuordnung](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/11_REGISTERVORSCHLAG.md) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j)

<a name="kampf-06"></a>

### KAMPF-06 · Erweiterte AoE (Mehrband, Sektor, Geometrie)

- **Umsetzung:** teilweise · **Entscheidung:** zurückgestellt – Kanon (Kanon §9: erst bei konkretem Bedarf) · **Forschung:** E/J
- **Besitzstand:** Band-AoE, eindeutiges Band .157, extra_band
- **Offener Rest:** einzelne Mehrband-Skills
- **Beobachtung:** Forschung J: Kandidaten Kettenschlag, Durchschlag, Zweibandwelle im geschlossenen area-Schema; weiterhin „bei konkretem Bedarf“ Fable W11: gemeinsame Geometrie später nach fachlicher Klärung; aktuell Solo und Gruppe mechanisch unverändert. FV4 explizites räumliches Band vs Gegnerziel. .280 (502b4c76): FV4 für die Kampferöffnung umgesetzt (gewählter Gegner folgt, gewähltes Band bleibt). .281 (Etappe 4): GPT-280-05 behoben: Ziel- oder Bandwahl bleibt auch beim Einzelangriff ohne Nebenaktion gebunden (expected_band), kein stiller Zielersatz, Entwurfsetikett „Ziel“ bzw. „Band“. GPT-Gegenreview 1 B.9 (Band am nominellen Routinggegner) beobachten.
- **Bedingung:** konkreter Spielbedarf
- **Leitplanke:** Band-AoE nicht neu bauen
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `src/skills.js (area, extra_band)`
- **Quellenhinweise aus Bericht D:** K7, U01 Z4/Z14, U05B
- **Aliase:** `INV:H-K09`, `REG:KAMPF-06`, `HIS:IK-E06`
- **Historische Kennungen:** `33.K7`, `S3010.7d.mehrband`, `S3010.7d.sektoren`, `04.mem.aoe`
- **Siehe:** [ENT-246](#ent-246), [ENT-307](#ent-307), [ENT-308](#ent-308), [ENT-317](#ent-317)
- **Belege:** [Katalog 30.10. §7d](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/7994fa42b115f21b705c0b770e2b4e31fde67f77/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md) · [Bericht D §3 (KAMPF-06)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#33-kampf-monster-progression) · [Bericht HIS §4 (IK-E06)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [Forschung J, Registervorschlag und Belegzuordnung](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/11_REGISTERVORSCHLAG.md) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_279_FABLE_CODE_REVIEW.md#bestaetigte-nutzerentscheidungen-fable-code-review) · [Abnahme .280 (technische Restkorrekturen, 502b4c76)](../recherche/AVERETH_280_TECHNISCHE_RESTKORREKTUREN_ABNAHME_UND_INSTALLATION.md#2-abdeckungsmatrix) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="kampf-07"></a>

### KAMPF-07 · Kapitulation, Verhandlung und Zusatzwurf

- **Umsetzung:** teilweise · **Entscheidung:** zurückgestellt – Nutzer (Zusatzwurf ausdrücklich ohne Freigabe (04)) · **Forschung:** E
- **Besitzstand:** Surrender und Übergabe .214/.215, Teilfrieden; .214/.215 Surrender, Narratorentscheidung
- **Offener Rest:** Zusatz-/Verhandlungswurf, Verhandlung mit Monstern (an WELT-08), mehrstufige Abreden
- **Bedingung:** nur bei spielerischem Mehrwert (keine Freigabe) N6-B beschließt nur spätere vertragsspezifische gewaltfreie Ergebnisse; keine Freigabe des Zusatzwurfs oder allgemeiner Änderungen an Jagd-, Clear- oder Kampf-XP-Regeln.
- **Spielerwunsch:** User13
- **Quellenhinweise aus Bericht D:** 04-Zeile, U13
- **Aliase:** `INV:H-K07`, `REG:KAMPF-07`, `HIS:IK-E09`
- **Historische Kennungen:** `04.kapitulationswurf`, `R214.wurf`
- **Siehe:** [ENT-78](#ent-78), [QUEST-09](#quest-09)
- **Belege:** [.215](../recherche/AVERETH_215_KAPITULATION_AUTORISIERUNG.md) · [Codebeleg C19](../recherche/AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/codebelege_ausgabe.md) · [Bericht D §3 (KAMPF-07)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#33-kampf-monster-progression) · [Bericht HIS §4 (IK-E09)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [Forschung D (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR.md) · [Nutzerentscheidung und GPT-Präzisierung N6](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n6) · [Forschung D Beleg 06 (Registervorschlag)](../recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR/06_REGISTERVORSCHLAG.md)

<a name="kampf-08"></a>

### KAMPF-08 · Stealth außerhalb des Kampfes: S2 heimliche Suche/TAKE und weitere leise Handlungen

- **Umsetzung:** teilweise · **Entscheidung:** zurückgestellt – Nutzer (bis nach persönlichem Test (Fachplan 05.11.)) · **Forschung:** G
- **Besitzstand:** S1 schleichende Bewegung (.156), Detection am erreichten Ort; D11 (.271)
- **Offener Rest:** S2 heimliche Suche/TAKE, leises Überwinden von Hindernissen (attempt mit Detection), heimliches drop/give/use
- **Beobachtung:** R2-03-Beobachterfehler in S1 wird getrennt in KAMPF-16 korrigiert; S2 und vollständiges Gruppenschleichen nicht beauftragt.
- **Leitplanke:** keine Diebstahl-/Geräuschsimulation
- **Spielerwunsch:** User07
- **Abweichende Einstufung der Quellberichte:** REG „offen“ (nur S2 betrachtet), INV „offen“ mit S1 als Kontext. Zusammengeführt als eine Idee mit Besitzstand S1 und Rest S2: teilweise.
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `src/v4/planner.js:86`
- **Quellenhinweise aus Bericht D:** S2, U07P2
- **Aliase:** `INV:H-K12`, `REG:KAMPF-08`, `HIS:IK-G04`
- **Historische Kennungen:** `S0511.stealthS2`, `04.mem.s2`, `FPSTEALTH.weitere`
- **Siehe:** [ENT-39](#ent-39), [KAMPF-16](#kampf-16)
- **Belege:** [Fachplan S1/S2](../patch_plans_10b/PATCH_STEALTH_ACTION_MANNER.md) · [Bericht D §3 (KAMPF-08)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#33-kampf-monster-progression) · [Bericht HIS §4 (IK-G04)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [User21 unabhängiger Gegenreview](../testrun_10b/user-20261130-143042-276/CODEX_GEGENREVIEW.md)

<a name="kampf-09"></a>

### KAMPF-09 · Gegnerinitiative, First Strike, Tier- vs. Intelligenzverhalten

- **Umsetzung:** umgesetzt · **Entscheidung:** beschlossen – Nutzer (User21-Fortsetzung R2-05, 30.11.2026) (First Strike für beide Seiten abgeschafft (ENT-116); umgesetzt in .277 (technisch abgenommen; GPT-Diffreview ausstehend); .279 K3 reach umgesetzt (technisch abgenommen; GPT-Diffreview ausstehend); S1–S4 für den Korrekturpatch entschieden (ENT-369–372).; S1/S2 mit GPT-282-01/02 in .282 umgesetzt (technisch abgenommen; GPT-Diffreview ausstehend); S3/S4 erhalten) · **Forschung:** G/E
- **Besitzstand:** .208: Haupt-/Nebenaktion, echter Hinterhalt getrennt. .277 (R2-05): kein First Strike mehr; offene Angriffe in regulärer Initiative mit den Bändern des eigenen Zuges, erklärte Phase übertragen, unmögliche Eröffnung bucht nichts, Hinterhalt unverändert; auch zugesagte NPC-Angriffe warten auf ihren Zug. .279 (K3, User22 R5): Zielwahl nach tatsächlicher Reichweite (reach): ein unerreichbarer letzter Angreifer weicht einem in diesem Zug erreichbaren Gegner (Legalität des Produkts als Trockenlauf); Vergeltung in Reichweite, erklärte Ziele, Schutz, instinktive Ausnahme unverändert. .282 (K9 a737bef2, Gegenreview f8044bb9; Produkt c31c7847): Sprint als Ganzzug aus zwei legalen Bandschritten für Alaric (Befehl, HUD), Begleiter und Gegner auf Gruppenlinie und im relativen Solokampf, ohne Teilbuchung, Flucht oder Angriff; ein Gegner, den ein Schritt nicht in Reichweite bringt, sprintet heran; taktische Akteure (Charakterbogen, humanoider Körperbau, sapient – Goblin Chief) dürfen einen gefährlicheren Fernangreifer verfolgen, nie Pflicht; Tiere nehmen den Erreichbaren; Schutzbefehle und erklärte Ziele gehen vor; Sprint auf Fliehende ist die Verfolgung mit Wurf. Nur Experimentstand `experiment/287-architecture-simplification`, nicht im regulären Stand A0 `851f6278`: N10-02 `fe8ee839` Initiative = floor(AGI + PER × 0,5) für Kämpfer mit Kernwerten, Monster mit direkter Initiative unverändert (ENT-444).
- **Beobachtung:** E simuliert engage ohne First Strike und ohne echten Ambush; kein A/B-Nachweis gleicher Ergebnisse mit beiden Eröffnungsregeln. K4 im separaten User21-Auftrag; endgültige Balance am abgenommenen .277+-Stand prüfen. K3.4-Simulation (.279): Chief-Duo nur Bewegung 120→0, Angriffe auf den Begleiter 60→207, Mage 0 % LP-Verlust; mit Mage bei 10 MP Begleitertod 0→53 %. E-V2-Kandidatenetagen (F_party, 72 Zellen) unverändert. Fable G1/G2 bestätigt einheitliche Linienrechnung und Angriffs-Trockenlauf; R3 Begleiterlast und R4 Deckung nach Zielwechsel beobachten. Keine Sprint-/Bindungs-/Abfangänderung; FV3/FV4. .280 (502b4c76): FV4 umgesetzt; FV3 (gemeinsame Geometrie) bleibt späterer Arbeit. U2/U3 jetzt mit S1–S4 entschieden; bestehender .279-Reach-Besitzstand und bisherige Simulation sind kein Nachweis der neuen Regeln. Die statische .282-Planprüfung zeigt: enc.line nur bei Party; creatureCombatant fixed.sapient false. S1/S2 nicht bloß über diese beiden Merkmale implementieren.
- **Bedingung:** Spielgefühl/Balance ohne First Strike in User22 beobachten (langsamer F-Rang gegen viele schnellere Gegner); Forschung E
- **Leitplanke:** keine Gegner-KI-Simulation
- **Spielerwunsch:** User02, User04, User18
- **Quellenhinweise aus Bericht D:** U02 Z7, U04 Z3, U18_04 Z5
- **Aliase:** `INV:H-K16`, `REG:KAMPF-09`
- **Historische Kennungen:** `SU0511.firststrike`, `SU0611.firststrike`, `SU18B.ki`
- **Siehe:** [ENT-99](#ent-99), [KAMPF-11](#kampf-11), [PROG-11](#prog-11), [KAMPF-17](#kampf-17), [ENT-116](#ent-116), [ENT-273](#ent-273), [ENT-307](#ent-307), [ENT-308](#ent-308), [ENT-316](#ent-316), [ENT-317](#ent-317), [ENT-369](#ent-369), [ENT-370](#ent-370), [ENT-371](#ent-371), [ENT-372](#ent-372), [ENT-381](#ent-381), [ENT-382](#ent-382), [ENT-444](#ent-444)
- **Belege:** [Abnahme .208 (offener Erstschlag)](../recherche/ABNAHME_208_TAGESBOARD_UND_KAMPFAKTIONEN.md) · [User18](../testrun_10b/user-20261128-163231-265/USER_FEEDBACK_04.txt) · [Bericht D §3 (KAMPF-09)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#33-kampf-monster-progression) · [Forschung E (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md) · [Nutzerentscheidung und GPT-Präzisierung E-D1](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-d1) · [Forschung E Beleg 2](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/02_KAMPF_DUNGEON_SOLO_PARTY.md) · [User21 Fortsetzung: Claude-Gegenreview K4](../testrun_10b/user-20261130-143042-276/fortsetzung_2/CODEX_GEGENREVIEW.md) · [GPT-Abschlussreview User21-Fortsetzung](../testrun_10b/user-20261130-143042-276/fortsetzung_2/REVIEW_2.md) · [Claude-Gegenreview User21-Fortsetzung (R2-05–08)](../testrun_10b/user-20261130-143042-276/fortsetzung_2/CODEX_GEGENREVIEW.md) · [Abnahme und Installation .277](../recherche/AVERETH_277_USER21_KORREKTUREN_ABNAHME_UND_INSTALLATION.md) · [Abnahme .279 (K3)](../recherche/AVERETH_279_USER22_278_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md#k3) · [User22 Gegenreview §4](../testrun_10b/user-20261130-195255-277/CODEX_GEGENREVIEW.md) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_279_FABLE_CODE_REVIEW.md#bestaetigte-nutzerentscheidungen-fable-code-review) · [Abnahme .280 (technische Restkorrekturen, 502b4c76)](../recherche/AVERETH_280_TECHNISCHE_RESTKORREKTUREN_ABNAHME_UND_INSTALLATION.md#2-abdeckungsmatrix) · [Nutzerentscheidungen S1–S15 (GR1)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6fcf20f64b041893060d10f097b3f44f10c5f305/avereth-engine/docs/BUILD_281_ETAPPEN.md#L1323) · [Bestätigte Nutzerentscheidungen E1–E3 und GPT-282-01–04 (01.12.2026)](../recherche/AVERETH_282_KONSOLIDIERTER_RESTABGLEICH_UND_PATCHPLAN.md#bestaetigte-nutzerentscheidungen-282) · [Abnahme .282 §3 (Stand der Nutzerentscheidungen)](../recherche/AVERETH_282_KONSOLIDIERTE_KORREKTUREN_ABNAHME_UND_INSTALLATION.md#3-stand-der-nutzerentscheidungen)

<a name="kampf-10"></a>

### KAMPF-10 · Bewegliche, verwundbare Gegner (z. B. Magier) gegen Fernkampf-Dominanz

- **Umsetzung:** teilweise · **Entscheidung:** gewünscht – Nutzer (Spielerfeedback) · **Forschung:** E
- **Besitzstand:** .282 (S2, K9): Sprint für alle Kämpfer als allgemeines Gegenmittel gegen das Kiting zurückweichender Fernkämpfer (Gegner erreichen den Magier deutlich früher).
- **Offener Rest:** einzelne schwache Arten mit eigener Mobilitätsfähigkeit; Kampfdauer nach S1/S2 in der natürlichen Abnahme beobachten
- **Beobachtung:** S2-C (ENT-370) entscheidet allgemeinen Sprint; der ursprüngliche Wunsch nach spezifischen beweglichen Gegnertypen ist damit nicht zusätzlich beauftragt. GPT-282-01/02 gelten für allgemeinen Sprint und taktische Zielwahl; keine zusätzlichen beweglichen Gegnertypen beauftragt.
- **Bedingung:** Balance-Forschung E
- **Leitplanke:** kein pauschaler Nerf aus Einzelfall
- **Spielerwunsch:** User05
- **Quellenhinweise aus Bericht D:** U05C Z3
- **Aliase:** `INV:H-K17`, `REG:KAMPF-10`
- **Historische Kennungen:** `SU05C.squishy`
- **Siehe:** [ENT-369](#ent-369), [ENT-370](#ent-370), [ENT-381](#ent-381), [ENT-382](#ent-382)
- **Belege:** [User05 Phase C](../testrun_10b/archiv/user-20261118-011503/originals/phase_c_user_feedback.txt) · [Bericht D §3 (KAMPF-10)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#33-kampf-monster-progression) · [Nutzerentscheidungen S1–S15 (GR1)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6fcf20f64b041893060d10f097b3f44f10c5f305/avereth-engine/docs/BUILD_281_ETAPPEN.md#L1323) · [Bestätigte Nutzerentscheidungen E1–E3 und GPT-282-01–04 (01.12.2026)](../recherche/AVERETH_282_KONSOLIDIERTER_RESTABGLEICH_UND_PATCHPLAN.md#bestaetigte-nutzerentscheidungen-282) · [Abnahme .282 §3 (Stand der Nutzerentscheidungen)](../recherche/AVERETH_282_KONSOLIDIERTE_KORREKTUREN_ABNAHME_UND_INSTALLATION.md#3-stand-der-nutzerentscheidungen)

<a name="kampf-11"></a>

### KAMPF-11 · Kampfbalance-Prüfpunkte: Sidestep-Dominanz, Blink-Zweck, Solo-Aktionsverhältnis, Cleave+Guard

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** vorgeschlagen – Reviewer (Codex/Claude .208) (vor Zahländerung messen) · **Forschung:** E
- **Offener Rest:** Prüfplan ohne Zahländerung
- **Beobachtung:** Aktionsökonomie und rechtzeitige Rast wichtige Hebel. Fokus-Test variiert primär PC-Zielpriorität, nicht koordinierte Gegnerfokussierung; einige Vergleiche kombinieren Rast und Tränke. Sehr hohe Gruppenräumquote ist keine Unverwundbarkeit. PP/Level/Beute und echte Ambush-Eröffnung später berücksichtigen.
- **Bedingung:** natürliche Daten; Forschung E
- **Quellenhinweise aus Bericht D:** MM208 §2
- **Aliase:** `INV:H-K13`, `REG:KAMPF-11`, `HIS:IK-E04`
- **Historische Kennungen:** `R208MM.sidestep`, `FPBATCH22.T31`
- **Siehe:** [KAMPF-13](#kampf-13), [ENT-99](#ent-99), [ENT-106](#ent-106), [PROG-11](#prog-11)
- **Belege:** [.208-Vergleich](../recherche/AVERETH_208_MAJOR_MINOR_RPG_VERGLEICH_BALANCE_2026-11-24.md) · [Bericht D §3 (KAMPF-11)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#33-kampf-monster-progression) · [Bericht HIS §4 (IK-E04)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [Forschung E (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md) · [Nutzerentscheidung und GPT-Präzisierung E-D1](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-d1) · [Nutzerentscheidung und GPT-Präzisierung E-K3](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-k3) · [Forschung E Beleg 2](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/02_KAMPF_DUNGEON_SOLO_PARTY.md) · [GPT-Präzisierungen und Abnahmegrenzen](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#gegenreview)

<a name="kampf-12"></a>

### KAMPF-12 · Kampfbewegung: Angriff mit Annäherung, Teilbewegung außerhalb des Kampfes, Konter/Lauer, volle Ambush-Phase

- **Umsetzung:** teilweise · **Entscheidung:** vorgeschlagen – Fachplan .192 (Variante A durch .208 entschärft) · **Forschung:** E/J
- **Besitzstand:** Bandschritt als Nebenaktion (.208)
- **Offener Rest:** Entscheidungskarte „reicht nicht“ (A), Teilbewegung (B), Konter/Lauer (C), Ambush-Kombination; Varianten A/B ohne Umsetzungsnachweis; Konter/Lauer in keinem Build
- **Beobachtung:** Forschung J: Lauern, Riposte und Parade als vorbereitete Reaktion (B-04) mit Hauptaktion als Preis Fable W11/F17: spätere gemeinsame Geometrie erst nach Bewegungsentscheidung; keine neue Begrenzung für Solokampf. .280 (502b4c76): F17 behoben; die Vorschau nennt Gegner, die vorher handeln können.
- **Bedingung:** HUD-/Freitextblockaden im Spiel
- **Leitplanke:** keine stille Teilbuchung der Bewegung
- **Quellenhinweise aus Bericht D:** .192-A/B/C, Main/Minor-Plan Z. 174
- **Aliase:** `INV:H-K08`, `REG:KAMPF-12`, `HIS:IK-E02`
- **Historische Kennungen:** `S2111.angriffannaeherung`, `S2811.konter`, `FP192.A`, `FP192.B`, `FP192.CD`, `FP208.kiten`
- **Siehe:** [ENT-37](#ent-37), [ENT-229](#ent-229), [ENT-238](#ent-238), [ENT-307](#ent-307), [ENT-317](#ent-317)
- **Belege:** [Fachplan .192](../patch_plans_10b/FACHPLAN_KAMPF_BEWEGUNG_ANGRIFF_192.md) · [Fachplan .208](../patch_plans_10b/FACHPLAN_208_TAGESBOARD_UND_KAMPFAKTIONEN.md) · [Bericht D §3 (KAMPF-12)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#33-kampf-monster-progression) · [Bericht HIS §4 (IK-E02)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [Forschung J, Registervorschlag und Belegzuordnung](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/11_REGISTERVORSCHLAG.md) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_279_FABLE_CODE_REVIEW.md#bestaetigte-nutzerentscheidungen-fable-code-review) · [Abnahme .280 (technische Restkorrekturen, 502b4c76)](../recherche/AVERETH_280_TECHNISCHE_RESTKORREKTUREN_ABNAHME_UND_INSTALLATION.md#2-abdeckungsmatrix)

<a name="kampf-13"></a>

### KAMPF-13 · Fluchtmalus −10 → −5 je weiterem Verfolger; Gruppen-Burst

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** vorgeschlagen – Fachplan (Kampfwerte .71/.72) (historischer Balancekandidat) · **Forschung:** E
- **Beobachtung:** S4-A (ENT-372): historische Alternative jetzt ausdrücklich nicht im Korrekturpatch umsetzen.
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `src/combat.js:1350`
- **Quellenhinweise aus Bericht D:** PATCH_KAMPFWERTE Schritt 3/4
- **Aliase:** `REG:KAMPF-13`
- **Siehe:** [ENT-372](#ent-372)
- **Belege:** [Kampfwerte-Plan](../patch_plans_10b/PATCH_KAMPFWERTE_GRUPPEN_FLUCHT.md) · [Bericht D §3 (KAMPF-13)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#33-kampf-monster-progression) · [Nutzerentscheidungen S1–S15 (GR1)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6fcf20f64b041893060d10f097b3f44f10c5f305/avereth-engine/docs/BUILD_281_ETAPPEN.md#L1323)

<a name="kampf-14"></a>

### KAMPF-14 · Echte ortsgebundene Deckung als PC-Nebenaktion

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** vorgeschlagen – Fachplan .208 (vorerst Seitwärtsschritt) · **Forschung:** E
- **Quellenhinweise aus Bericht D:** Fachplan .208 Z. 54
- **Aliase:** `REG:KAMPF-14`
- **Belege:** [Bericht D §3 (KAMPF-14)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#33-kampf-monster-progression)

<a name="kampf-15"></a>

### KAMPF-15 · Aktionsökonomie-Erweiterungen: Flucht plus defensive Nebenaktion, spätere Minor-Skills, schnellerer Nahkampf

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** zurückgestellt – Fachplan (Main/Minor) (braucht neue Nutzerentscheidung) · **Forschung:** E/J
- **Beobachtung:** Forschung J: keine Zusatzaktion in Domains oder Reaktionen ohne eigene Entscheidung
- **Aliase:** `HIS:IK-E03`
- **Siehe:** [KAMPF-12](#kampf-12), [ENT-248](#ent-248), [ENT-250](#ent-250)
- **Belege:** [Bericht HIS §4 (IK-E03)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [Forschung J, Registervorschlag und Belegzuordnung](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/11_REGISTERVORSCHLAG.md) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j)

<a name="kampf-16"></a>

### KAMPF-16 · Schleichprobe ohne eigene kooperierende Begleiter als Beobachter

- **Umsetzung:** umgesetzt · **Entscheidung:** beschlossen – Nutzer (User21/.277, 30.11.2026) (R2-03; umgesetzt in .277 (technisch abgenommen; GPT-Diffreview ausstehend)) · **Forschung:** C/G
- **Besitzstand:** .277 (K1.3): eigene anwesende Party keine Gegenbeobachter, Awareness unverändert; nur Begleiter: automatisch ohne Wurf; scene.concealed-Verbraucher (Karte, Erinnerung, Erstsicht, Name) behandeln die Party als sehend.
- **Beobachtung:** User21: Sera statt Queen als PER-Gegenseite; allgemeiner Fehler auch ohne Gegner.
- **Bedingung:** Gezielte Umsetzung und Abnahme nach gesondertem Start des Claude-Auftrags.
- **Leitplanke:** Alleingang und übrige Beobachterregeln unverändert. Kein Gruppenschleichen, keine zusätzlichen individuellen Proben oder bewusstes Verbergen vor der Party.
- **Siehe:** [KAMPF-08](#kampf-08), [PARTY-01](#party-01)
- **Belege:** [User21 GPT-Erstreview](../testrun_10b/user-20261130-143042-276/REVIEW.md) · [User21 unabhängiger Gegenreview](../testrun_10b/user-20261130-143042-276/CODEX_GEGENREVIEW.md) · [Beschlossener .277-Zuschnitt, Auftrag vorbereitet](../testrun_10b/user-20261130-143042-276/PATCHENTSCHEIDUNG_277.md#pakete) · [Abnahme und Installation .277](../recherche/AVERETH_277_USER21_KORREKTUREN_ABNAHME_UND_INSTALLATION.md)

<a name="kampf-17"></a>

### KAMPF-17 · Zusammengehörige Gegnergruppe über mehrere Distanzbänder; Zielwahl sichtbarer Nichtkämpfer

- **Umsetzung:** umgesetzt · **Entscheidung:** beschlossen – Nutzer (User21-Fortsetzung R2-06, K4-Auftrag 30.11.2026) (umgesetzt in .277 (technisch abgenommen; GPT-Diffreview ausstehend)) · **Forschung:** –
- **Besitzstand:** .277 (R2-06): creature.new mit bands (ein Band je Individuum, delta-1.16): eine Gruppe über mehrere Bänder, individuelle Positionen, kein Cluster bei verteilter Gruppe; keine Gruppierung nach Art/Population/Nähe. Kampf-HUD: sichtbarer angreifbarer Nichtkämpfer (kein Gefährte) als Ziel wählbar, Eintritt erst durch den gesendeten Angriff.
- **Beobachtung:** User21 M64–M67: zwei Ghule einer Grabung als getrennte creature.new (B SHORT, C MEDIUM), Kampf gegen B endete, C sah zu; HUD ohne Zielknopf für C.
- **Bedingung:** Natürliche Nutzung von bands durch den Extractor in User22 beobachten.
- **Leitplanke:** Keine Gruppen-KI, keine automatische Gruppierung; neutrale, abseits bleibende oder fliehende Wesen bleiben draußen.
- **Siehe:** [KAMPF-09](#kampf-09), [KAMPF-12](#kampf-12)
- **Belege:** [GPT-Abschlussreview User21-Fortsetzung](../testrun_10b/user-20261130-143042-276/fortsetzung_2/REVIEW_2.md) · [Claude-Gegenreview User21-Fortsetzung (R2-05–08)](../testrun_10b/user-20261130-143042-276/fortsetzung_2/CODEX_GEGENREVIEW.md) · [Abnahme und Installation .277](../recherche/AVERETH_277_USER21_KORREKTUREN_ABNAHME_UND_INSTALLATION.md)

<a name="kampf-18"></a>

### KAMPF-18 · Verbündetenziel für bestehende Schutz-, Heil- und Stärkungswirkungen

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** beschlossen – Nutzer (Forschung J, 30.11.2026) (J-O2, GPT-J-03, GPT-J-05 bestätigt; Planungsrichtung, keine Implementierungs- oder D+-Freigabe.) · **Forschung:** J/E
- **Offener Rest:** temp_def, barrier, heal, restore, next_attack_buff auf Verbündete (B-01); größter Hebel im Katalog (J03).
- **Bedingung:** Gesonderte Freigabe, passende natürliche Erfahrung und Kalibrierung; bestehende F/E-Freigaben bleiben unverändert.
- **Siehe:** [ENT-168](#ent-168), [ENT-106](#ent-106), [PROG-08](#prog-08), [ENT-229](#ent-229), [ENT-246](#ent-246), [ENT-248](#ent-248)
- **Belege:** [Forschung J, ursprünglicher Registervorschlag](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/11_REGISTERVORSCHLAG.md) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j)

<a name="kampf-19"></a>

### KAMPF-19 · Abfangen und Linie halten als Schutzrolle

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** beschlossen – Nutzer (Forschung J, 30.11.2026) (J-O2, GPT-J-03, GPT-J-05 bestätigt; Planungsrichtung, keine Implementierungs- oder D+-Freigabe.) · **Forschung:** J/E
- **Offener Rest:** Dazwischentreten (Reaktion mit Umleitung, B-04/B-05), Linie halten (B-21) auf der Partylinie; messbare Schutzbeiträge für E-K3.
- **Beobachtung:** S3-A (ENT-371) stellt Abfangen/Linie halten im aktuellen Korrekturpaket zurück; die spätere Schutzrollenplanung bleibt erhalten.
- **Bedingung:** Gesonderte Freigabe, passende natürliche Erfahrung und Kalibrierung; bestehende F/E-Freigaben bleiben unverändert.
- **Siehe:** [KAMPF-12](#kampf-12), [ENT-106](#ent-106), [ENT-171](#ent-171), [ENT-229](#ent-229), [ENT-246](#ent-246), [ENT-248](#ent-248), [ENT-371](#ent-371)
- **Belege:** [Forschung J, ursprünglicher Registervorschlag](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/11_REGISTERVORSCHLAG.md) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j) · [Nutzerentscheidungen S1–S15 (GR1)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6fcf20f64b041893060d10f097b3f44f10c5f305/avereth-engine/docs/BUILD_281_ETAPPEN.md#L1323)

<a name="kampf-20"></a>

### KAMPF-20 · Zustände und Kontrolle mit Wirkungsschwelle nach Rang

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** beschlossen – Nutzer (Forschung J, 30.11.2026) (J-O2, J-O6, GPT-J-03, GPT-J-06 bestätigt; Planungsrichtung, keine Implementierungs- oder D+-Freigabe.) · **Forschung:** J/E
- **Offener Rest:** geschlossene Zustandsliste (B-02), erzwungene Bewegung (B-03), Schwelle je Wirkung (B-19), keine globale Resistenz.
- **Bedingung:** Gesonderte Freigabe, passende natürliche Erfahrung und Kalibrierung; bestehende F/E-Freigaben bleiben unverändert.
- **Siehe:** [KAMPF-04](#kampf-04), [PROG-14](#prog-14), [ENT-229](#ent-229), [ENT-233](#ent-233), [ENT-246](#ent-246), [ENT-249](#ent-249)
- **Belege:** [Forschung J, ursprünglicher Registervorschlag](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/11_REGISTERVORSCHLAG.md) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j)

<a name="kampf-21"></a>

### KAMPF-21 · Kampfbalance auf niedrigen Stufen: Gruppen gegen Helden der Stufe 2–4

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** abgelehnt – Nutzer (Nutzerentscheidungen E1–E6 nach dem GPT-Gegenreview, 11.12.2026) (ENT-437 (E3 A): bisherige Schwierigkeit beibehalten; keine Absenkung der Gegnerstärke und keine Neubalance allein aufgrund der LLM-Läufe. Tatsächliche Kampf- und Fluchtfehler bleiben korrigierbar.) · **Forschung:** E
- **Offener Rest:** Frage: Sollen Gruppen auf niedrigen Stufen deutlicher gewarnt, schwächer oder seltener sein, oder bleibt es beim Risiko des Spielers?
- **Beobachtung:** Nutzertest 11.12.2026: fünf Tode in Phase 2 und 3 (Mage dreimal, Rogue und Warrior je einmal), alle auf Stufe 2–4, meist gegen Gruppen. N3-M-42006 #37 und N3-R-42005-T1 #24 (Gruppen mehrerer schnellerer Gegner; Novizenbrett mit Gruppenjagden Stufe 4–7); P3-W-43001 auf N7 (produktbedingt, SURR-01, in N8 behoben); P3-M-43003-N8 #34 (weitergekämpft bei 16/90 HP gegen einen unverletzten Goblin-Speerträger); P3-M-43003-N8-T3 #38 (Stufe 2 allein gegen vier Wölfe nach Warnung). Flucht wurde in jedem Kampfbild angeboten; Schaden und Initiative waren regelgerecht.
- **Leitplanke:** Keine Balanceänderung ohne Nutzerentscheidung.
- **Siehe:** [KAMPF-11](#kampf-11), [PROG-01](#prog-01), [QUEST-05](#quest-05), [ENT-437](#ent-437)
- **Belege:** [Nutzertest, Abschlussbericht](../recherche/AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md) · [Nutzertest, Änderungsindex](../recherche/AVERETH_NUTZERTEST_AENDERUNGSINDEX.md) · [Archiv Nutzertest](../testrun_10b/openrouter-20261211-nutzertest/README.md) · [Nutzertest, GPT-Gegenreview und E1–E6 (§17)](../recherche/AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md)

<a name="kampf-22"></a>

### KAMPF-22 · Schleichen und Überfall: wann ein gelungenes Schleichen einen Hinterhalt ergibt

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** zurückgestellt – Nutzer (Auftrag „Gezielter Abschlusskorrekturpatch N9 vor persönlichem Usertest“, 11.12.2026) (ENT-441: nicht Teil der Abschlusskorrektur N9.) · **Forschung:** G
- **Offener Rest:** Frage: Wann ergibt ein gelungenes Schleichen einen Überfall?
- **Beobachtung:** Nutzertest 11.12.2026: gelungenes Schleichen ohne Überfall, weil der Extraktor das Ziel als aufmerksam („aware“) bucht (N2-R-42002 #14/#48, N3-R-42005 #18–#20; Klasse 2, nicht geändert). Geltende Regel des Kanonentwurfs: kein Hinterhalt ohne gebuchte Unaufmerksamkeit.
- **Bedingung:** Umsetzung bewusst zurückgestellt (Auftrag N9, 11.12.2026): nicht Voraussetzung für den persönlichen Usertest auf N9; Aufnahme erst nach dem Usertest und der Nutzerentscheidung.
- **Siehe:** [KAMPF-08](#kampf-08), [KAMPF-12](#kampf-12), [KAMPF-16](#kampf-16), [KAMPF-09](#kampf-09), [ENT-441](#ent-441)
- **Belege:** [Nutzertest, Abschlussbericht](../recherche/AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md) · [Nutzertest, Änderungsindex](../recherche/AVERETH_NUTZERTEST_AENDERUNGSINDEX.md) · [Archiv Nutzertest](../testrun_10b/openrouter-20261211-nutzertest/README.md) · [N9 Abschlusskorrektur](../recherche/AVERETH_N9_ABSCHLUSSKORREKTUR.md)

<a name="kampf-23"></a>

### KAMPF-23 · Kampfbeginn und Kampfmeldungen: HUD-Annäherung im ersten Kampfzug, „no movement was declared“, falsche „killed none“-Korrekturen

- **Umsetzung:** teilweise · **Entscheidung:** beschlossen – Nutzer (Auftrag „Gezielter Abschlusskorrekturpatch N9 vor persönlichem Usertest“, 11.12.2026) (ENT-441 (N9-02, nur die HUD-Annäherung); Kampfmeldungen bewusst zurückgestellt.) · **Forschung:** –
- **Besitzstand:** Nur Experimentstand `experiment/287-architecture-simplification`, nicht im regulären Stand A0 `851f6278` (empfohlener Stand N9 `62ab7868`): N9-02 `71251a0c`: „Näher gehen“ mit Kampffertigkeit beim ersten Kampfbeginn – ein vom Spieler gewählter Schritt wird auch in der Eröffnungsrunde ausgeführt, in der `state.encounter` noch fehlt (`combat.js` approachInstead prüft den aufgelösten Kampf statt des Zustands); der Angriff folgt nur in Reichweite, keine ungewählte Bewegung, Reichweite, Ressourcen und Initiative unverändert. HUD-Matrix im isolierten Browser einschließlich P3-W-43001-N8 #79 grün.
- **Offener Rest:** Irreführende Kampfmeldungen („no movement was declared“ bei „wrench free“, falsche „killed none“-Korrekturen) bewusst zurückgestellt (ENT-441).
- **Beobachtung:** Nutzertest 11.12.2026 (nach dem Einfrieren von N8): P3-W-43001-N8 #79 „Näher gehen → Heavy Slash“ im ersten Kampfzug, der Schritt fiel weg, falscher Grund, eine Zusatzeingabe. P3-R-43002-N8-T3 #20 und #42: „wrench free“ als Rückzug mit der Meldung „no movement was declared“, obwohl ENGAGED angezeigt wird. Falsche „killed none“-Korrekturen ohne Buchungsfolge: P3-M-43003-N8-T1 #51, P3-R-43002-N8-T3 #30/#31, früher N6-R-42010-T1 und N6-R-42010.
- **Siehe:** [ENT-421](#ent-421), [ENT-433](#ent-433), [ENT-441](#ent-441)
- **Belege:** [Nutzertest, Abschlussbericht](../recherche/AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md) · [Nutzertest, Änderungsindex](../recherche/AVERETH_NUTZERTEST_AENDERUNGSINDEX.md) · [Archiv Nutzertest](../testrun_10b/openrouter-20261211-nutzertest/README.md) · [N9 Abschlusskorrektur](../recherche/AVERETH_N9_ABSCHLUSSKORREKTUR.md)

## MON – Monster und Beute

<a name="mon-01"></a>

### MON-01 · Monsterkörper, Bewaffnungsquelle und anatomische Beute

- **Umsetzung:** teilweise · **Entscheidung:** beschlossen – Nutzer (A1 .184, A2 .186) · **Forschung:** G
- **Besitzstand:** A1 .184, A2-1–3 .186
- **Offener Rest:** A1-β (Körperteilvokabular), A2-4 (Ausrüstung in DUNGEON AHEAD), Kreatur-Fernkampf D2, Standard-Loadouts, Entwaffnen; A2-4 (zurückgestellt), Fernkampfreichweite bewaffneter Kreaturen, Standard-Loadouts als Option
- **Beobachtung:** B6: echte Munition aus beiden Inventarformen pro Besitzer abfragen und konsumieren; keine pauschale neue Kreaturen-Fernkampfmechanik. .281 (Etappen 5/6): B6 behoben (Munition je Besitzer aus einer Abfrage, genau einmal verbraucht); Kreaturwaffen tragen den Rang des Stücks (sonst F), Bestätigung als Entscheidungsbedarf. GPT-282-02/ENT-382: vorhandene taktische Merkmale auch für intelligente Kreaturen nutzen, ohne Sapienz-/Artarchitektur umzubauen.
- **Leitplanke:** kein globaler Art→Anker-Lock
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `src/v4/loot.js:101` · `src/engine.js:557`
- **Quellenhinweise aus Bericht D:** K2, A1/A2
- **Aliase:** `INV:H-K02`, `REG:MON-01`, `HIS:IK-G05`
- **Historische Kennungen:** `33.K2`, `S2111.a24`, `S3010.7b.loadouts`, `RMON.A`, `FPMON.D2`, `FPMON.beta`
- **Siehe:** [ENT-362](#ent-362), [ENT-382](#ent-382)
- **Belege:** [Kanon §4 A1/A2](../02_DESIGN_KANON.md#4-allgemeines-pacing-und-quality-of-life) · [Fachplan A1/A2](../patch_plans_10b/FACHPLAN_MONSTER_ANATOMIE_LOOT_A1_A2.md) · [Bericht D §3 (MON-01)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#33-kampf-monster-progression) · [Bericht HIS §4 (IK-G05)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [Wirtschafts-/Gegenstands-/Progressionsgegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md) · [Bestätigte Nutzerentscheidungen E1–E3 und GPT-282-01–04 (01.12.2026)](../recherche/AVERETH_282_KONSOLIDIERTER_RESTABGLEICH_UND_PATCHPLAN.md#bestaetigte-nutzerentscheidungen-282)

<a name="mon-02"></a>

### MON-02 · Besondere Belohnung Elite/Guardian/Boss (Bossloot V1)

- **Umsetzung:** umgesetzt · **Entscheidung:** beschlossen – Nutzer (U1–U11, .193/.194) · **Forschung:** –
- **Besitzstand:** .193/.194
- **Beobachtung:** R4/R6: Verlust von Loot bei verhandeltem Ende nur beobachten/gezielt prüfen; Erstbelohnungsbeleg je Dungeon/Etage/Rolle unabhängig von aktiven Gegnern und begrenzter Historie erhalten, kein zusätzlicher Erstsieg durch Reset.
- **Quellenhinweise aus Bericht D:** Bossloot V1, U1–U11
- **Aliase:** `INV:H-K03`, `REG:MON-02`
- **Historische Kennungen:** `S2111.bossloot`
- **Siehe:** [MON-06](#mon-06), [ENT-348](#ent-348), [ENT-353](#ent-353)
- **Belege:** [Kanon §4](../02_DESIGN_KANON.md#4-allgemeines-pacing-und-quality-of-life) · [U1–U11](../patch_plans_10b/GEGENREVIEW_BOSSLOOT_GPT_ENTSCHEIDUNGEN_2026-11-15.md) · [Bericht D §3 (MON-02)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#33-kampf-monster-progression) · [Dungeon-/Quest-Gegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_DUNGEONS_QUESTS_EREIGNISARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-dungeon-quest-review)

<a name="mon-03"></a>

### MON-03 · Lootqualität, automatische Beute, Sammelverkauf, Wertbereiche

- **Umsetzung:** umgesetzt · **Entscheidung:** beschlossen – Kanon · **Forschung:** –
- **Besitzstand:** Autoloot, Qualitätsstufen, Gebotsverkauf mehrerer Teile; .282 (K2 addd9f5e, E2-A): zweites gleichnamiges Stück nur mit eigener Evidenz; freie Behälterworte, Mengen oder Wiederholungen genügen nicht, auch nicht gegen ein Stück in fremder Hand; ein TAKE nimmt nur das Ding seiner Worte.
- **Beobachtung:** Reset erzeugt keinen Tod, keine Lootberechtigung und keine XP. Historische Beute- und Kampfbelege erhalten; R4 (vor Waffenstillstand tatsächlich besiegte Gegner) weiter beobachten. B7/B8/B14: tatsächliches Ausrüstungsprofil, erreichbare Leiche mit vorhandenen Gegenständen, Stapel gruppiert darstellen; Einmaligkeit, Besitzer, Herkunft, Quest- und Erlösbindung schützen. Keine neue automatische Zusatzbeute. .281 (Etappen 3/5/6): Ablauf ist kein Loot (ENT-347); TAKE von einer Leiche in der Szene (B8); Beute im Rang des Stücks, nie des Trägers (B7); B14 zurückgestellt. GPT-Gegenreview 1 E6-04 (Erlösanspruch an übertragener Beute) offen. S5-A/ENT-363: zugänglicher gemeinsamer Ort außerhalb des Kampfes genügt für bewusstes TAKE von getöteten Gegnern; kein Autoloot und keine Hindernis-/Besitzlockerung. Produktabgleich ausstehend. E2-A/ENT-379 schützt konkrete Stückidentität, getrennte Herkunft, tatsächliche Mehrmenge und unabhängig belegte Geschenke im TAKE-Zug; kein Zusatzloot.
- **Abweichende Einstufung der Quellberichte:** REG „teilweise“ (Blockebene), INV „umgesetzt“. Entschieden: umgesetzt (Qualitätsstufen, Autoloot, Gebotsverkauf mehrerer Teile im Handels-HUD .207).
- **Quellenhinweise aus Bericht D:** 141#71–87
- **Aliase:** `INV:H-E03`, `REG:MON-03`
- **Historische Kennungen:** `141.PRG.11`, `141.PRG.12`, `141.PRG.13`, `141.PRG.14`
- **Siehe:** [ENT-347](#ent-347), [ENT-363](#ent-363), [ENT-364](#ent-364), [ENT-366](#ent-366), [ENT-379](#ent-379)
- **Belege:** [Kanon §4](../02_DESIGN_KANON.md#4-allgemeines-pacing-und-quality-of-life) · [Bericht D §3 (MON-03)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#33-kampf-monster-progression) · [Dungeon-/Quest-Gegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_DUNGEONS_QUESTS_EREIGNISARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-dungeon-quest-review) · [Wirtschafts-/Gegenstands-/Progressionsgegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md) · [Nutzerentscheidungen S1–S15 (GR1)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6fcf20f64b041893060d10f097b3f44f10c5f305/avereth-engine/docs/BUILD_281_ETAPPEN.md#L1323) · [Bestätigte Nutzerentscheidungen E1–E3 und GPT-282-01–04 (01.12.2026)](../recherche/AVERETH_282_KONSOLIDIERTER_RESTABGLEICH_UND_PATCHPLAN.md#bestaetigte-nutzerentscheidungen-282) · [Abnahme .282 §3 (Stand der Nutzerentscheidungen)](../recherche/AVERETH_282_KONSOLIDIERTE_KORREKTUREN_ABNAHME_UND_INSTALLATION.md#3-stand-der-nutzerentscheidungen)

<a name="mon-04"></a>

### MON-04 · Stärkere Floor- und Endbosse

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** gewünscht – Nutzer (Spielerfeedback) (seit 22.11. nicht mehr geführt) · **Forschung:** E
- **Spielerwunsch:** User04, User06
- **Einwand:** Reviewer: kein pauschaler Bossbuff ohne Datenbeleg (ENT-33)
- **Einwand:** Forschung E + GPT: getestete M2-Variante ist für Gruppen wenig wirksam (veränderte Stärke und Zahl); kein allgemeiner Ausschluss starker Einzelgegner. Optionales artgerechtes Gefolge und verteilte Begegnungen als neue Etagenrichtung, kein pauschaler Bossbuff.
- **Quellenhinweise aus Bericht D:** U04 Z13, AK195
- **Aliase:** `REG:MON-04`
- **Historische Kennungen:** `S2111.bossstaerke`, `SU0611.boss`
- **Siehe:** [ENT-33](#ent-33), [PROG-08](#prog-08), [ENT-99](#ent-99), [ENT-101](#ent-101), [PROG-11](#prog-11)
- **Belege:** [Bericht D §3 (MON-04)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#33-kampf-monster-progression) · [Forschung E (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md) · [Nutzerentscheidung und GPT-Präzisierung E-D1](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-d1) · [Nutzerentscheidung und GPT-Präzisierung E-D3](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-d3) · [Forschung E Beleg 2](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/02_KAMPF_DUNGEON_SOLO_PARTY.md) · [GPT-Präzisierungen und Abnahmegrenzen](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#gegenreview)

<a name="mon-05"></a>

### MON-05 · Artkonsistenz, Artkarte, Content-Ehrlichkeit; Nutzerentscheidungen der Monsteranalyse

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** zur Entscheidung – Nutzer (Monsteranalyse §7 (acht Entscheidungen, u. a. Artkarte, Sapienz-Modell, Paket B vorziehen)) · **Forschung:** G
- **Offener Rest:** A3 Artkonsistenz, A4 Elite-Text ohne Mechanik, M-E Artkarte; acht Entscheidungen plus zehn Fragen unbeantwortet
- **Beobachtung:** Forschung G: Bestiarium (UI-I4) als Spielerwissen statt Artendatenbank; Populationsbesonderheiten als Einträge. Forschung I (Beleg 11): MA-01, MA-02, MA-09–MA-12 und MA-14 sind durch A1 (.184) und A2 (.186) de facto beantwortet, MA-07 und MA-16 teilweise; offen bleiben MA-03–MA-06, MA-08, MA-13, MA-15, MA-17, MA-18.
- **Einwand:** GPT (Gegenreview Monsteranalyse, 28.10.): keine starre Artkonsistenz und kein globaler Art→Anker-Lock
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `content/monsters.json:546 (elite_boss_text)` · `src/content.js:245`
- **Quellenhinweise aus Bericht D:** MON A3/A4/M-E, A1-γ
- **Aliase:** `INV:H-K14`, `REG:MON-05`
- **Historische Kennungen:** `RMON.ME`, `S3010.7b.nutzerentsch`, `RMON.7`
- **Siehe:** [WELT-08](#welt-08), [KAMPF-04](#kampf-04), [MON-07](#mon-07)
- **Belege:** [Monsteranalyse §7/§10.6](../recherche/MONSTERDESIGN_ANALYSE_20261028.md) · [Bericht D §3 (MON-05)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#33-kampf-monster-progression) · [Ideenarchiv 30.10. §7b](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/7994fa42b115f21b705c0b770e2b4e31fde67f77/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md#7b-vertiefende-externe-recherche-a--monsterökologie-und-creature-design-28102026) · [Forschung G (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md) · [Forschung I, Beleg 11](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/11_HISTORISCHE_ENTWUERFE.md)

<a name="mon-06"></a>

### MON-06 · Bossloot-Erweiterungen: Schatzkammer/Hort, benannte Unikate, Passive Stone ab E, höherer Rang, menschliche Elite

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** zurückgestellt – Nutzer (Bossloot U1–U11) (eigener E+-Fachplan) · **Forschung:** E/G
- **Beobachtung:** Forschung G: Hort als seltenes Dungeon-Zyklusmerkmal (G04: ≈ 22 cp Mehrwert je Zyklus bei 30 % Merkmalschance) und benannte Unikate über PROG-15.
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `src/v4/commands.js:1285–1286`
- **Quellenhinweise aus Bericht D:** Bossloot-Varianten C/E, Plan Z. 377–382
- **Aliase:** `REG:MON-06`, `HIS:IK-E12`
- **Historische Kennungen:** `FPBOSS.hort`, `FPBOSS.U8`, `FPBOSS.unikate`
- **Siehe:** [MON-02](#mon-02), [PROG-08](#prog-08), [PROG-15](#prog-15), [QUEST-04](#quest-04), [ENT-158](#ent-158)
- **Belege:** [Bericht D §3 (MON-06)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#33-kampf-monster-progression) · [Bericht HIS §4 (IK-E12)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [Forschung G (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md) · [Forschung G Prototyp G04](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN/ausgaben/g04_dungeon_zyklusmerkmale.json) · [Bestätigte Forschung-G-Entscheidung](../recherche/AVERETH_276_FORSCHUNG_G_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#g11)

<a name="mon-07"></a>

### MON-07 · Außergewöhnliche Individuen in Populationen (Populationsbesonderheit, Rang-Irrläufer)

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** beschlossen – Nutzer (Forschung G, 30.11.2026) (G3-B; Zielrichtung, keine Implementierungsfreigabe) · **Forschung:** G/J
- **Offener Rest:** Eine etablierte Population trägt mit kleiner fester Chance (Seed + Population) ein außergewöhnliches Individuum mit Elite-Profil und einem sichtbaren Merkmal; Zeichen vorab erkennbar (Spuren, Schäden, Gerücht). Später ein seltener höherrangiger Irrläufer (E in F-Gebiet) nach gleicher Regel. Möglicher späterer Einzelzielvertrag (DEFEAT_ONE, Fachplan D). Höherrangige Irrläufer sind noch nicht für die erste Stufe freigegeben; gesondert ausgestalten, mit erkennbarer Gefahr und Ausweich-/Rückzugsmöglichkeiten.
- **Beobachtung:** G01: außerhalb von Dungeons 40 normale Kreaturenprofile, 0 Elite, 0 Boss. Forschung I: regionale Kandidaten für Populationsbesonderheiten je Beispielregion (Beleg 05 §7). Forschung J: Populationsbesonderheiten als Träger von Signaturen und Wahrnehmungsprofil
- **Bedingung:** Nutzerentscheidung bestätigt; fachliche Ausarbeitung und Freigabe ausstehend. nach Weltanker v1 oder gemeinsam damit.
- **Leitplanke:** Kein Nemesis, kein Wachstum über bloße Zeit (ENT-22, ENT-65), keine PC-Skalierung (ENT-05); Elite nur als feste Festlegung, nie aus Prosa (Designation Lock); Kampf nach normalen Regeln; Bossloot-Elitestufe unverändert.
- **Spielerwunsch:** User04 („einzelne high Level f Gegner“, „es ist zu einfach“)
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `src/v4/population.js:13–58` · `content/monsters.json elite, elite_boss_text`
- **Siehe:** [WELT-08](#welt-08), [WELT-24](#welt-24), [KAMPF-04](#kampf-04), [QUEST-03](#quest-03), [MON-02](#mon-02), [ENT-05](#ent-05), [ENT-22](#ent-22), [ENT-65](#ent-65), [ENT-79](#ent-79), [ENT-150](#ent-150), [ENT-231](#ent-231)
- **Belege:** [Forschung G (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md) · [Forschung G Beleg 01 (Ist-Zustand)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN/01_IST_ZUSTAND_CODEBELEGE.md) · [Nutzerentscheidung und GPT-Gegenreview](../recherche/AVERETH_276_FORSCHUNG_G_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#g3) · [Forschung I, Beleg 05](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/05_MONSTEROEKOLOGIE_UND_SAPIENZ.md) · [Forschung J, Registervorschlag und Belegzuordnung](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/11_REGISTERVORSCHLAG.md) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j)

<a name="mon-09"></a>

### MON-09 · Artkarten als Lore mit Sapienzstufe, getrennt vom Körperplan

- **Umsetzung:** teilweise · **Entscheidung:** beschlossen – Nutzer (Forschung I, 30.11.2026) (I-M1, I-M2, I-M3, I-M4, GPT-I-04 bestätigt; Planungsrichtung, keine Implementierungsfreigabe.) · **Forschung:** I
- **Besitzstand:** Endkandidat Lorebook v0.15 auf experiment/211 d847e975 (Basis .286 bcfd7a58; erster Kandidat 8d6c0d52, GPT-Gegenreview GPT-L15-01–03 eingearbeitet), nicht abgenommen und nicht installiert; abschließendes GPT-Gegenreview ausstehend, Installation erst nach User26. Acht Artkarten als Lore (Goblins, Kobolds, Ogres, Wolves, Boars, Crystal beetles and mineral slimes, River pike and eels, Snappers and water serpents) sowie The restless dead und Spirits: Körper, Sapienz als Tendenz getrennt vom Kampf, Sozialform, Bedarf, Zeichen, Verhältnis zu Menschen, Gründe gegen Kampf. Keine Werte, kein Event, Starterdungeons unverändert; Wildschweinkarte mit einem Regex-Schlüssel, der den Bridge-Ort „boar's head“ auslässt, ein echtes Wildschwein dort aber erkennt (GPT-L15-03).
- **Offener Rest:** Abnahme und Installation; Brettschutz I-M4 Stufe 1 und mechanische Sapienz (M-S1/M-S2) nur mit eigenem Auftrag; weitere Arten bei Bedarf.
- **Beobachtung:** Fachplan I §9: mechanische Sapienz bei Bedarf, getrennt von Kampfverhalten und Körperplan; Starterdungeons mechanisch unverändert. Enger Board-Schutz als Vorstufe, keine Speziesimmunität.
- **Bedingung:** Lore zuerst bei wiederkehrenden Arten; mechanische M-S1/M-S2 bei natürlichem Bedarf und gesondertem Auftrag.
- **Leitplanke:** Kein Bestiarium als Inhaltsdatenbank, keine Ökosimulation, keine Moral-/Temperamentzahl (ENT-22); Bestiarium bleibt Spielerwissen (UI-I4).
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `src/v4/envelope.js actorTraits (sapient = kind !== 'creature')` · `lorebook/Avereth_World_Lore_v0.15.json (experiment/211 d847e975)`
- **Siehe:** [WELT-08](#welt-08), [MON-05](#mon-05), [MON-07](#mon-07), [UI-I4](#ui-i4), [ENT-22](#ent-22), [ENT-209](#ent-209), [ENT-210](#ent-210), [ENT-211](#ent-211), [ENT-212](#ent-212), [ENT-222](#ent-222), [ENT-253](#ent-253), [ENT-285](#ent-285), [ENT-293](#ent-293), [ENT-300](#ent-300), [ENT-301](#ent-301)
- **Belege:** [Forschung I, Beleg 05 Monsterökologie](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/05_MONSTEROEKOLOGIE_UND_SAPIENZ.md) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md#bestaetigte-nutzerentscheidungen-forschung-i) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j) · [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview](../recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-i) · [Abschlussbericht Lorebook v0.15 §3, §6](../recherche/AVERETH_LOREBOOK_V015_ABSCHLUSSBERICHT_2026-12-06.md#3-neue-inhalte) · [Abschlussbericht Lorebook v0.15 §10–§11 (GPT-Gegenreview, Nutzerbewertung)](../recherche/AVERETH_LOREBOOK_V015_ABSCHLUSSBERICHT_2026-12-06.md#11-abschluss-nach-dem-gpt-gegenreview-06122026)

<a name="mon-08"></a>

### MON-08 · Rangbezogene Wahrnehmung von Kreaturen (Profilwert oder Wahrnehmungssignatur)

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** beschlossen – Nutzer (Forschung J, 30.11.2026) (J-O4, GPT-J-02, GPT-J-10 bestätigt; Planungsrichtung, keine Implementierungs- oder D+-Freigabe.) · **Forschung:** J/E
- **Offener Rest:** Kreaturen ohne PER nutzen den Vorschlagswert 5 (checks.js); Heimlichkeit gegen Kreaturen gelingt ab D zu 94 %, bei S zu 97,5 % (J01).
- **Bedingung:** Gesonderte Freigabe, passende natürliche Erfahrung und Kalibrierung; bestehende F/E-Freigaben bleiben unverändert.
- **Leitplanke:** Profil der Art/Population, keine PC-Skalierung
- **Siehe:** [KAMPF-04](#kampf-04), [MON-07](#mon-07), [KAMPF-08](#kampf-08), [ENT-231](#ent-231), [ENT-245](#ent-245), [ENT-253](#ent-253)
- **Belege:** [Forschung J, ursprünglicher Registervorschlag](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/11_REGISTERVORSCHLAG.md) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j)

## PROG – Progression und Ränge

<a name="prog-01"></a>

### PROG-01 · F→E-Balance, XP und Startwerte

- **Umsetzung:** teilweise · **Entscheidung:** beschlossen – Nutzer (E-Fachentscheidungen .263; XP nicht zu wenig (ENT-48)) · **Forschung:** E
- **Besitzstand:** 5+0 .195, E-Rang .263; E-Waffen F×1,4, Richtpreise, XP-Rangabstand (.263)
- **Offener Rest:** natürliche Beobachtung in User21; Kaufkraft beobachten, Materialwert-Drift vor D, F-fine-Schild E-Beobachtung in längerer natürlicher Kampagne: Klassen, PP/Evolution, XP-Teilung, Eröffnung/Hinterhalt, Solo/Party, Rast/Verbrauchsmittel und tatsächliche Kaufkraft. F-fine-Schild ist bereits belegter Besitzstand PROG-03.
- **Beobachtung:** User21-Dungeonbalance in QUEST-04 erhalten; kein pauschaler Bossbuff, keine Änderung der PULSE-Chance, keine Neubalance in .277. Forschung D: Lohn-/XP-Spannen und Teilstufen, Nichtkampf-Faktoren, Gegenstandsbelohnungen und Kaufkraft mit E abstimmen; N14 kein Gildencredit bei Teilstufe, N9 neue Taten ohne Klassenwirkung. Keine Balancefreigabe. Forschung E: bei gleichstufigen gewöhnlichen Vergleichsgegnern rechnerisch 1,67 Kills/Level, nicht tatsächliches Spieltempo. Fünf natürliche Mage-Solo-F1-Räumungen ab L1/L2 bis L5; User21 L3→L7 durch Ghoul-Jagd, kein natürlicher E-Beleg. Tränke im betrachteten natürlichen Dungeonspiel ungenutzt. Neue Begegnungen erhöhen XP/Beute, kein XP-Nerf. F→E-Einkommensdelle siehe PROG-12. WP4-A: Attributpunkte im aktiven Kampf nicht verteilen, danach unverändert freie Verteilung; keine Balance- oder XP-Anpassung. B6 tatsächliche Munition; B9 bestehende Lernbelege reparieren. .281 (Etappe 7): WP4-A umgesetzt (#assign und alle Wege im Kampf abgelehnt); B9 Trainingsabschnitte zählen für die Spielweise; keine Balanceänderung.
- **Bedingung:** Natürliche F-/E-Erfahrung insbesondere nach .277-Kampfkorrekturen; keine D+-Freigabe.
- **Abweichende Einstufung der Quellberichte:** REG „umgesetzt als Fachentscheidung“, INV/HIS „teilweise“. Entschieden: teilweise (Beobachtung offen).
- **Quellenhinweise aus Bericht D:** K8, U01 Z20, U04 Z13
- **Aliase:** `INV:H-E04`, `REG:PROG-01`
- **Historische Kennungen:** `33.K8`
- **Siehe:** [ENT-48](#ent-48), [QUEST-04](#quest-04), [ENT-83](#ent-83), [ENT-86](#ent-86), [QUEST-13](#quest-13), [QUEST-01](#quest-01), [ENT-99](#ent-99), [ENT-100](#ent-100), [ENT-105](#ent-105), [ENT-110](#ent-110), [PROG-11](#prog-11), [PROG-12](#prog-12), [QUEST-14](#quest-14), [ENT-357](#ent-357)
- **Belege:** [E-Entscheidungen](../recherche/AVERETH_263_E_RANK_FACHENTSCHEIDUNGEN.md) · [E-Gegenreview](../recherche/AVERETH_263_UNABHAENGIGER_GEGENREVIEW.md) · [Bericht D §3 (PROG-01)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#33-kampf-monster-progression) · [User21 unabhängiger Gegenreview](../testrun_10b/user-20261130-143042-276/CODEX_GEGENREVIEW.md) · [Forschung D (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR.md) · [Nutzerentscheidung und GPT-Präzisierung N11](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n11) · [Nutzerentscheidung und GPT-Präzisierung N14](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n14) · [Forschung E (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md) · [Nutzerentscheidung und GPT-Präzisierung E-D1](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-d1) · [Nutzerentscheidung und GPT-Präzisierung E-D2](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-d2) · [Nutzerentscheidung und GPT-Präzisierung E-K2](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-k2) · [Nutzerentscheidung und GPT-Präzisierung E-W2](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-w2) · [Forschung E Beleg 1](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/01_IST_ZUSTAND_F_E_CODEBELEGE.md) · [Forschung E Beleg 6](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/06_NATUERLICHE_BELEGE.md) · [User21 Fortsetzung: Originalevents](../testrun_10b/user-20261130-143042-276/fortsetzung_2/originals/events_M49_M78.json) · [Wirtschafts-/Gegenstands-/Progressionsgegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="prog-02"></a>

### PROG-02 · Ränge D–S, B+-Passivkapazität, Wirtschaft vor D

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** zurückgestellt – Nutzer (D+ weiterhin zurückgestellt; E-R1/R2/W1/W4 nur langfristige Zielrichtung, keine Produktfreigabe) · **Forschung:** E/J
- **Offener Rest:** Qualitative Rangrichtung und D-Waffen-/Preistabelle beschlossen, konkrete D–S-Mechanik nicht freigegeben (PROG-13/14). Wirtschaftsrahmen HANDEL-09; offene Materialkalibrierung, Skill-Ranggrenzen D–S, B+-Passivkapazität, Rare Defense und E-Einstiege je Startstadt gesondert prüfen.
- **Beobachtung:** Forschung J: Drei-Achsen-Modell (Zugang, Vertiefung, Wirkungsgrad); D+ weiter zurückgestellt
- **Bedingung:** Ausreichende natürliche E-Erfahrung und ausdrückliche Nutzerfreigabe vor D; B/A/S eigene Fachentscheidungen.
- **Quellenhinweise aus Bericht D:** K9, C261 §10.9
- **Aliase:** `INV:H-E05`, `REG:PROG-02`, `HIS:IK-E01`
- **Historische Kennungen:** `R261CL.wirtschaft`, `33.K9`, `KAN.bplus`
- **Siehe:** [ENT-102](#ent-102), [ENT-103](#ent-103), [ENT-109](#ent-109), [ENT-112](#ent-112), [PROG-13](#prog-13), [PROG-14](#prog-14), [HANDEL-09](#handel-09), [ENT-228](#ent-228), [ENT-236](#ent-236), [ENT-242](#ent-242), [ENT-243](#ent-243), [ENT-254](#ent-254)
- **Belege:** [E-Fachentscheidungen](../recherche/AVERETH_263_E_RANK_FACHENTSCHEIDUNGEN.md) · [Roadmap](../07_ROADMAP_NACH_10B_ENTWURF.md) · [E-Entscheidungen](../recherche/AVERETH_263_E_RANK_FACHENTSCHEIDUNGEN.md) · [Bericht D §3 (PROG-02)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#33-kampf-monster-progression) · [Bericht HIS §4 (IK-E01)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [Forschung E (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md) · [Nutzerentscheidung und GPT-Präzisierung E-R1](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-r1) · [Nutzerentscheidung und GPT-Präzisierung E-R2](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-r2) · [Nutzerentscheidung und GPT-Präzisierung E-W1](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-w1) · [Nutzerentscheidung und GPT-Präzisierung E-W4](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-w4) · [Forschung E Beleg 3](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/03_RANGPROGRESSION_F_BIS_S.md) · [Forschung E Beleg 5](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/05_WIRTSCHAFT_UND_BELOHNUNGEN.md) · [Forschung J, Registervorschlag und Belegzuordnung](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/11_REGISTERVORSCHLAG.md) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j)

<a name="prog-03"></a>

### PROG-03 · Rang-/Qualitätskalibrierung der Ausrüstung (F/E)

- **Umsetzung:** umgesetzt · **Entscheidung:** beschlossen – Nutzer (F-fine-Schild .198; E-Waffenwerte .263) · **Forschung:** –
- **Besitzstand:** f_shield_fine_def 5 (.198); e_weapon_values 20/25/31 (.263)
- **Beobachtung:** E hat explizite Waffentabelle, D braucht eigene vollständige Kalibrierung (PROG-13); bestehende F-/E-Werte unverändert. E1 B7/I1/I5/S3: konsistente Ausrüstungsprofile und alte Namensaliaspfade; keine pauschale NPC-Wertanhebung. D-Tabelle vor D-Freigabe bleibt eigener Auftrag. .281 (Etappe 6): S3, B7 und I5 behoben, I3 teilweise (Rest: equipment null mit Waffenwort), I1 nur protokolliert; ein Profilpfad (items.js) für alle sechs Stellen, Profil-Schnappschuss am getragenen Stück. GPT-Gegenreview 1 B.6 für den Korrekturpatch nach .281. S6-B (ENT-373) präzisiert Tabellenwahl; einheitliche Waffenwerte bei identischem Profil prüfen, keine pauschale Neubalance.
- **Abweichende Einstufung der Quellberichte:** REG „offen (F-exceptional 22 > E-exceptional 20)“, INV „teilweise“. Am Code entschieden: umgesetzt; der Rangbruch besteht seit .263 nicht mehr. Weiter reichende Variante „Umfassend“ gehört zu PROG-02.
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `content/gear.json:672–680` · `src/v4/items.js:286`
- **Quellenhinweise aus Bericht D:** Analyse .195, Bossloot-Gegenreview Z. 71
- **Aliase:** `REG:PROG-03`
- **Historische Kennungen:** `S2111.ruestkalib`, `R195.schild`
- **Siehe:** [PROG-02](#prog-02), [ENT-103](#ent-103), [PROG-13](#prog-13), [ENT-364](#ent-364), [ENT-373](#ent-373), [ENT-374](#ent-374)
- **Belege:** [E-Fachentscheidungen](../recherche/AVERETH_263_E_RANK_FACHENTSCHEIDUNGEN.md) · [Bericht D §3 (PROG-03)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#33-kampf-monster-progression) · [Forschung E (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md) · [Nutzerentscheidung und GPT-Präzisierung E-R2](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-r2) · [Wirtschafts-/Gegenstands-/Progressionsgegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md) · [Nutzerentscheidungen S1–S15 (GR1)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6fcf20f64b041893060d10f097b3f44f10c5f305/avereth-engine/docs/BUILD_281_ETAPPEN.md#L1323)

<a name="prog-04"></a>

### PROG-04 · Organische Skills, Klassen, Passive und Evolution

- **Umsetzung:** umgesetzt · **Entscheidung:** beschlossen – Nutzer (Patch 9, .263) · **Forschung:** –
- **Besitzstand:** Patch 9A–9D, .263 Rank-Evolution
- **Beobachtung:** LP-/Lernraten nur falls Lernen unpraktisch Meisterschaft langsamer als Level; P5 bei 18 PP/Kampf und 50/75/100 PP je Stufe mindestens 12/17/23 qualifizierte Kämpfe pro Skill. User21-Fortsetzung zwei weitere PC-Beförderungen (Basic Attack P2/22 PP, Flame Lance P2/15 PP), zuvor User15. Keine natürliche Evolution, kein natürlicher E-Beleg. E-K2 PP unverändert beobachten; E-K1/K3 neue Klassenwirkung nicht jetzt. B1/B9–B12: konkrete bedingte Gegenstandsverwendung, tatsächliche Trainingsabschnitte, eindeutig gemeintes Fortsetzen, gleichwertige legitime Quelle und ausdrückliche Aufgabe (WP3-B); Attribute nur außerhalb Kampf (WP4-A). Lernen vor E4/E6, keine automatische neue Klassenwirkung oder LP-Verwertung. .281 (Etappe 7 e2de7f9d): B9–B12 behoben: Trainingsabschnitte für die Spielweise, Fortsetzung des einen offenen Ziels bzw. Rückfrage ohne Zeitverbrauch, gleichwertige Quelle (growth.bound), #abandon mit HUD-Knopf, Attributverteilung nicht im Kampf. Entscheidungsbedarf: Aufgabe im Freitext, Training ohne Lernbezug, Lehrerersatz, #abandon im Kampf, mehrere gleichwertige Handbücher. GPT-Gegenreview 1 B.7 für den Korrekturpatch nach .281. S12-A/S15-A in ENT-356 entscheiden #abandon auch im Kampf und nur über HUD/Systembefehl, nicht Freitext. Lehrerersatz, Training ohne Lernbezug und mehrere Handbücher getrennt betrachten.
- **Quellenhinweise aus Bericht D:** K14, K15, S-B
- **Aliase:** `INV:H-E01`, `REG:PROG-04`
- **Historische Kennungen:** `K20.K14`, `K20.K15`, `141.PRG.02`, `141.PRG.03`, `141.PRG.04`, `141.PRG.06`, `141.PRG.07`, `141.PRG.09`, `141.ALT.02`, `FPBATCH22.lp`
- **Siehe:** [ENT-03](#ent-03), [ENT-04](#ent-04), [ENT-104](#ent-104), [ENT-105](#ent-105), [ENT-106](#ent-106), [PROG-07](#prog-07), [PROG-08](#prog-08), [ENT-356](#ent-356), [ENT-357](#ent-357), [ENT-358](#ent-358), [ENT-362](#ent-362)
- **Belege:** [Kanon §8](../02_DESIGN_KANON.md#8-welt-lore-und-organische-klassen) · [Kanon §5](../02_DESIGN_KANON.md#5-kampf-und-progression) · [Bericht D §3 (PROG-04)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#33-kampf-monster-progression) · [Forschung E (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md) · [Nutzerentscheidung und GPT-Präzisierung E-K1](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-k1) · [Nutzerentscheidung und GPT-Präzisierung E-K2](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-k2) · [Nutzerentscheidung und GPT-Präzisierung E-K3](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-k3) · [Forschung E Beleg 4](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/04_KLASSEN_SKILLS_TATEN_BEGLEITER.md) · [User21 Fortsetzung: Originalevents](../testrun_10b/user-20261130-143042-276/fortsetzung_2/originals/events_M49_M78.json) · [Wirtschafts-/Gegenstands-/Progressionsgegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md) · [Nutzerentscheidungen S1–S15 (GR1)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6fcf20f64b041893060d10f097b3f44f10c5f305/avereth-engine/docs/BUILD_281_ETAPPEN.md#L1323)

<a name="prog-05"></a>

### PROG-05 · Eigene Welteffektarten für Skills (über ability_world hinaus)

- **Umsetzung:** teilweise · **Entscheidung:** vorgeschlagen – Reviewer (Recherche 28.10.) („später eigenständig designen“) · **Forschung:** G/J
- **Besitzstand:** ability_world: Skill auf Ding/Hindernis mit Kosten und Prüfwurf (seit Patch 6); Patch 6 `ability_world`: bekannter Skill auf Hindernis/Gefahr am Ort mit Engine-Probe und gebuchten Kosten
- **Offener Rest:** typisierte kreative Welteffektarten (Licht, Barriere, Objekte bewegen, Wege öffnen); Aspekte ohne Enginewirkung; Effekt-Tags (Licht, Barriere, Aufdecken) auf vorhandene Delta-Typen über Hindernisse hinaus
- **Beobachtung:** Forschung G: Kuriositäten als features mit Engineprüfung (G-09). Forschung J: Affordanzmatrix (ability_world + Affordanzen + Aspekt-Tags), 24 Absichten eindeutig klassifiziert (J06); kein zweites Skillsystem
- **Leitplanke:** kein freier Modellcode
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `src/combat.js:783` · `src/engine.js:232` · `src/skills.js:86–89`
- **Quellenhinweise aus Bericht D:** K5, K16, AIR §4.6
- **Aliase:** `INV:H-K11`, `REG:PROG-05`, `HIS:IK-E07`
- **Historische Kennungen:** `33.K5`, `K20.K16`, `141.PRG.05`, `04.mem.worldskills`
- **Siehe:** [ENT-232](#ent-232)
- **Belege:** [Recherche §4.6](../recherche/AI_RPG_RECHERCHE_20261028.md#46-skills-als-weltoperationen) · [Codebeleg C21](../recherche/AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/codebelege_ausgabe.md) · [Bericht D §3 (PROG-05)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#33-kampf-monster-progression) · [Bericht HIS §4 (IK-E07)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [Forschung G (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md) · [Forschung J, Registervorschlag und Belegzuordnung](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/11_REGISTERVORSCHLAG.md) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j)

<a name="prog-07"></a>

### PROG-07 · Skill-Synergien und Elitefähigkeiten

- **Umsetzung:** teilweise · **Entscheidung:** vorgeschlagen – Katalog (141er) (nur Blockebene überliefert) · **Forschung:** E/J
- **Besitzstand:** Organischer Kombinationsdurchbruch in src/v4/skill_growth.js: zwei bekannte Skills nacheinander in drei passenden anspruchsvollen Kämpfen können geprüftes Entwicklungsangebot begründen; Annahme und Beleg-/Wirkungsgrenzen bleiben.
- **Offener Rest:** Allgemeine Skill-Synergien/Elitefähigkeiten über diesen Durchbruch hinaus nicht spezifiziert oder beschlossen. Kein separates Synergiesystem beauftragt.
- **Beobachtung:** GPT-Codeprüfung bestätigt Teilbesitzstand .276; natürliche Bewährung einer Kombination bisher nicht nachgewiesen. Forschung J: Teamkombination über Kombinationsmarke (B-11) als spätere Erweiterung des Kombinationsdurchbruchs
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `src/v4/skill_growth.js:92 combination, 165–173 Kombinationsbelege`
- **Quellenhinweise aus Bericht D:** 141#71–87
- **Aliase:** `INV:H-E02`, `REG:PROG-07`
- **Historische Kennungen:** `141.PRG.08`
- **Siehe:** [KAMPF-04](#kampf-04), [ENT-105](#ent-105), [PROG-04](#prog-04), [ENT-229](#ent-229)
- **Belege:** [141-Index 71–87](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0ebf4496f185a69ebac235a337ab9dd2e2b470c7/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md) · [Bericht D §3 (PROG-07)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#33-kampf-monster-progression) · [Forschung E (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md) · [Nutzerentscheidung und GPT-Präzisierung E-K2](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-k2) · [Forschung E Beleg 4](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/04_KLASSEN_SKILLS_TATEN_BEGLEITER.md) · [Forschung J, Registervorschlag und Belegzuordnung](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/11_REGISTERVORSCHLAG.md) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j)

<a name="prog-08"></a>

### PROG-08 · Tatenbuch: bedeutsame Taten als Entwicklungsbeleg

- **Umsetzung:** teilweise · **Entscheidung:** beschlossen – Nutzer (Forschung D, 30.11.2026) (N9-B: bedeutsame Abenteuerleistungen zunächst ohne Klassenwirkung; kein Implementierungsauftrag) · **Forschung:** E/G/J
- **Besitzstand:** Karriere-Statistik und kontextgebundene Feats (#feats, Patch 9D)
- **Offener Rest:** bedeutsame Taten als Entwicklungsbeleg (solo, Erstbezwingung, Stufenabstand); Tatenbuchstufen für Siege über Höherstufige Phase 2: echte bedeutsame Abenteuerleistungen mit stabilen Tatschlüsseln einmal aufzeichnen; nicht jeden Botengang als außergewöhnliche Tat. Keine automatische neue Wirkung auf classQuality(). E-K1 besondere neue Taten zunächst ohne Klassenwirkung. E-K3 später belegte außergewöhnliche individuelle Gruppenleistung (Schutz/Kontrolle/Rettung/Taktik) als mögliche eigene Nachweisart, ohne heutige ≥50%-Schadensregel zu senken. Kein Rare-Credit aus bloßer Teilnahme.
- **Beobachtung:** Forschung G: Tatenkandidaten: Erstlokalisierung eines Weltankers, freiwillige Erschwernis ohne Bonus, Meisterprüfung (G-13/G-27). Forschung J: Modelle T-0–T-F für O-B1; T-B (Zugangsbeleg) und T-C (Lehrbedingung) als spätere Option, keine Punkte B4/B5/R6: Taten und echte Erst-/Räumungsleistung aus dauerhaften konkreten Belegen und stabiler Etageninstanz, keine doppelte Tat/Quest-XP und keine automatische Klassenwirkung. B9: bestehende career.style-Trainingsbelege aus growth.session.parts korrekt und einmalig auswerten, kein neuer Taten-/Rare-Automatismus; vor E4/E6/J.
- **Bedingung:** Aufzeichnung nach D N9/Phase 2, kein classQuality()-Seiteneffekt; konkrete Klassenwirkung und Gruppennachweise erst nach natürlicher E-Erfahrung gesondert entscheiden.
- **Leitplanke:** Keine ungeplante Rare-/Legendary-Freigabe durch neue feats; vorhandene Klassenregeln unverändert. Abenteuer-XP und Tatenbuch deduplizieren, Kampf-XP unverändert.
- **Spielerwunsch:** User04
- **Abweichende Einstufung der Quellberichte:** REG „offen“, INV „teilweise“. #feats existiert seit 9D → teilweise.
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `src/v4/feats.js`
- **Quellenhinweise aus Bericht D:** U04 Z13, 07 (292a4372), Bossloot-Plan
- **Aliase:** `INV:H-E07`, `REG:PROG-08`
- **Historische Kennungen:** `S2111.tatenbuch`
- **Siehe:** [MON-04](#mon-04), [MON-06](#mon-06), [TECH-02](#tech-02), [ENT-79](#ent-79), [ENT-81](#ent-81), [ENT-83](#ent-83), [QUEST-03](#quest-03), [QUEST-12](#quest-12), [ENT-104](#ent-104), [ENT-106](#ent-106), [PROG-04](#prog-04), [WELT-24](#welt-24), [ENT-161](#ent-161), [ENT-157](#ent-157), [ENT-237](#ent-237), [ENT-251](#ent-251), [ENT-348](#ent-348), [ENT-350](#ent-350), [ENT-353](#ent-353)
- **Belege:** [Roadmap 21.11. §1](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/292a4372654f027fb579bf8e338ff9d25d981da7/07_ROADMAP_NACH_10B_ENTWURF.md) · [Bericht D §3 (PROG-08)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#33-kampf-monster-progression) · [Forschung D (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR.md) · [Nutzerentscheidung und GPT-Präzisierung N7](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n7) · [Nutzerentscheidung und GPT-Präzisierung N9](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n9) · [Nutzerentscheidung und GPT-Präzisierung N11](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n11) · [Forschung D Beleg 06 (Registervorschlag)](../recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR/06_REGISTERVORSCHLAG.md) · [Forschung E (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md) · [Nutzerentscheidung und GPT-Präzisierung E-K1](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-k1) · [Nutzerentscheidung und GPT-Präzisierung E-K3](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-k3) · [Forschung E Beleg 4](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/04_KLASSEN_SKILLS_TATEN_BEGLEITER.md) · [Forschung G (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md) · [Bestätigte Forschung-G-Entscheidung](../recherche/AVERETH_276_FORSCHUNG_G_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#g10) · [Forschung J, Registervorschlag und Belegzuordnung](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/11_REGISTERVORSCHLAG.md) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j) · [Dungeon-/Quest-Gegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_DUNGEONS_QUESTS_EREIGNISARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-dungeon-quest-review) · [Wirtschafts-/Gegenstands-/Progressionsgegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression)

<a name="prog-09"></a>

### PROG-09 · E-Einstiege je Startstadt (Glassmere, Alderwatch, Ashbridge)

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** zur Entscheidung – Nutzer (Kanonorte offen) · **Forschung:** E
- **Beobachtung:** Forschung I: neue eigenständige obere F-Dungeons je Startregion könnten als Brücke zu E-Einstiegen dienen; keine Entscheidung.
- **Quellenhinweise aus Bericht D:** C261 §10.6
- **Aliase:** `REG:PROG-09`
- **Historische Kennungen:** `R261CL.startstadt`
- **Belege:** [Bericht D §3 (PROG-09)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#33-kampf-monster-progression) · [Forschung I, Hauptbericht](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md)

<a name="prog-10"></a>

### PROG-10 · NPC-Wachstum: Statangleichung und Rare+

- **Umsetzung:** teilweise · **Entscheidung:** vorgeschlagen – Roadmap 21.11. (Rare+-Wachstum offen) · **Forschung:** C/E/J
- **Besitzstand:** Menschliche NPCs Basis 5, fünf Punkte je Level (.197); menschliche NPCs Basis 5 und 5 Punkte je Level (.197)
- **Offener Rest:** Rare+-Wachstum, NPC-Lernvorhaben, Annahme von Klassen-/Passive-Angeboten; Rare+-Statwachstum: .195 „keine neue Regel“, späterer Wunsch ungeklärt NPC-Signatur-Evolutionen, weitere Lern-/Kauf- und Rare+-Entwicklung gesondert nach C-/E-Daten; keine Stat-/Levelangleichung am PC.
- **Beobachtung:** Forschung C: qualitative Begleiterentwicklung als Wendepunkte/Wünsche (PARTY-06); Zahlen bleiben Forschung E. F-Begleiter im simulierten Vergleich oft nahe PC, ab E strukturell schwächer; keine natürliche E-Abnahme. Rangpassende Erstausrüstung PARTY-07, weitere Entwicklung E-N2 erst nach C/E. Forschung J: Begleiterentwicklung über dieselben Belegregeln, Alaric als Lehrer (B-22) I4: Unterschied frischer/gewachsener NPCs bei Signaturtechnik mit E7 untersuchen, tatsächliche Entwicklung und Autonomie; nicht ungefragt bei Levelaufstieg ausrüsten/Skill gewähren.
- **Bedingung:** Weitere mechanische Entwicklung nach natürlicher C-/E-Erfahrung; soziale Anliegen PARTY-06 und Erstausrüstung PARTY-07 separat.
- **Aliase:** `INV:H-E06`, `HIS:IK-C05`
- **Historische Kennungen:** `S2111.rareplus`
- **Siehe:** [PARTY-05](#party-05), [PARTY-06](#party-06), [ENT-97](#ent-97), [ENT-107](#ent-107), [ENT-108](#ent-108), [PARTY-07](#party-07), [ENT-236](#ent-236)
- **Belege:** [Kanon §5 (.195/.197)](../02_DESIGN_KANON.md#5-kampf-und-progression) · [Roadmap 21.11. §1](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/292a4372654f027fb579bf8e338ff9d25d981da7/07_ROADMAP_NACH_10B_ENTWURF.md) · [Bericht HIS §4 (IK-C05)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [Forschung C (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md) · [Nutzerentscheidung und GPT-Präzisierung C11](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c11) · [Forschung C Registerpflegevorschlag (Reviewer)](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN/REGISTERVORSCHLAG.md) · [Forschung E (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md) · [Nutzerentscheidung und GPT-Präzisierung E-N1](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-n1) · [Nutzerentscheidung und GPT-Präzisierung E-N2](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-n2) · [Forschung E Beleg 4](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/04_KLASSEN_SKILLS_TATEN_BEGLEITER.md) · [Forschung J, Registervorschlag und Belegzuordnung](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/11_REGISTERVORSCHLAG.md) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j) · [Wirtschafts-/Gegenstands-/Progressionsgegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression)

<a name="prog-11"></a>

### PROG-11 · Dungeonetagen für die obere Bandhälfte (F L10–14, E L25–29)

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** beschlossen – Nutzer (Forschung E, 30.11.2026) (E-D1/E-D2/E-D3; Zielrichtung, keine Implementierungsfreigabe) · **Forschung:** E
- **Offener Rest:** Zusätzliche statisch etablierte anspruchsvollere F-/E-Etagen oder Dungeons; M1 als Grundrichtung, optional artgerechtes einzelnes Bossgefolge, kein starres Fünf-Kämpfe-Profil. Bestehende Etagen behalten ihre Profile.
- **Beobachtung:** Rollenfenster reichen bis ca. 60 % des Rangbands. Empfohlene obere Etage mit genau einem optionalen Gefolgsmann nicht direkt getestet. Forschung I: ausgearbeitete Vorschläge neuer oberer F-Dungeons nach E2-Checkliste (Hauptbericht §8.4), Spannen nur als V2-Ausgangswerte. Fachplan I §8/P1b: Zyklusalternation ist ein E2-Kalibrierfaktor. Gemischte Lesart für neue Dungeons beschlossen; Startermechanik unverändert. E2/obere F-/E-Dungeons erst nach Lebenszyklus-Schutz B1–B3/B5/R8. Gefolge und gemischte Gegner individuell, wirkliche Auflösungsbedingungen statt neuer Balanceänderung.
- **Bedingung:** Nach .277/K4-Abnahme und gezielter F-/E-/Rogue-Beobachtung; konkretes Etagenprofil separat kalibrieren; mit D/G und F-Kosten abstimmen.
- **Leitplanke:** Keine PC-/Gruppenskalierung, globale role_spans-Anhebung, pauschaler Bossbuff, PULSE-Eingriff oder neuer Levelzugangsriegel. Entwicklung, XP, Beute, Verbrauchsmittel und Aufwand mitprüfen; keine kompensatorische XP-Kürzung.
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `content/rules.json living.role_spans` · `src/v4/living.js:72 spansFor`
- **Siehe:** [QUEST-04](#quest-04), [PROG-01](#prog-01), [KAMPF-11](#kampf-11), [ENT-99](#ent-99), [ENT-100](#ent-100), [ENT-101](#ent-101), [ENT-213](#ent-213), [ENT-214](#ent-214), [ENT-215](#ent-215), [ENT-225](#ent-225), [ENT-284](#ent-284), [ENT-285](#ent-285), [ENT-295](#ent-295), [ENT-300](#ent-300)
- **Belege:** [Forschung E (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md) · [Forschung E Registerpflegevorschlag (Reviewer)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/08_REGISTER_PFLEGEVORSCHLAG.md) · [Forschung E Beleg 2](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/02_KAMPF_DUNGEON_SOLO_PARTY.md) · [Experiment V, Wachstum](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/daten/grow_results.json) · [Nutzerentscheidung und GPT-Präzisierung E-D1](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-d1) · [Nutzerentscheidung und GPT-Präzisierung E-D2](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-d2) · [Nutzerentscheidung und GPT-Präzisierung E-D3](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-d3) · [GPT-Präzisierungen und Abnahmegrenzen](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#gegenreview) · [Forschung I, Hauptbericht](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md#bestaetigte-nutzerentscheidungen-forschung-i) · [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview](../recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-i) · [Dungeon-/Quest-Gegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_DUNGEONS_QUESTS_EREIGNISARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-dungeon-quest-review)

<a name="prog-12"></a>

### PROG-12 · Einkommensdelle am F→E-Übergang (Proven L15–17 unter Novice L12–14)

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** zurückgestellt – Nutzer (Forschung E, 30.11.2026) (E-W2; Zielrichtung, keine Implementierungsfreigabe) · **Forschung:** E
- **Offener Rest:** Richtwertdifferenz beobachten; weder Proven-Lohn jetzt anheben noch Delle endgültig festschreiben. Alternative 300–450 cp bleibt Vorschlag.
- **Beobachtung:** F L12–14: 350–600 cp; E L15–17: 100–200 cp. Modellierte Einkommen, kein natürlicher E-Wirtschaftsbeleg.
- **Bedingung:** Natürliche E-Erfahrung: Auftragssortiment, F-Aufträge nach Beförderung, Risiko/Aufwand, Netto-Kaufkraft, Verkäufe/Parteianteile und Lernzugang.
- **Leitplanke:** Keine automatische Lohnerhöhung durch Rang. Keine aktuellen Wertänderungen.
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `content/rules.json guild.outdoor_boards`
- **Siehe:** [PROG-01](#prog-01), [HANDEL-09](#handel-09), [ENT-110](#ent-110)
- **Belege:** [Forschung E (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md) · [Forschung E Registerpflegevorschlag (Reviewer)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/08_REGISTER_PFLEGEVORSCHLAG.md) · [Forschung E Beleg 5](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/05_WIRTSCHAFT_UND_BELOHNUNGEN.md) · [Forschung E Beleg 6](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/06_NATUERLICHE_BELEGE.md) · [Nutzerentscheidung und GPT-Präzisierung E-W2](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-w2) · [GPT-Präzisierungen und Abnahmegrenzen](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#gegenreview)

<a name="prog-13"></a>

### PROG-13 · D-Waffen- und Preistabelle vor jeder D-Freigabe

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** beschlossen – Nutzer (Forschung E, 30.11.2026) (E-R2/E-W4; Zielrichtung, keine Implementierungsfreigabe) · **Forschung:** E
- **Offener Rest:** Explizite vollständige D-Waffentabelle je Qualität und Familie, D-Preistabelle, Prüfung von Rüstung, Schild, Beuteprofilen, Profilauflösung und Handel. Waffen etwa ×1,4, Wirtschaft etwa ×2,5 als Orientierung.
- **Beobachtung:** Generische D-Fortschreibung ergibt laut Beleg bei exceptional ATK 29 statt E 31 und niedrigeren Richtpreis; itemProfile besitzt eigene E-Tabelle. Fables D/E-Fallbackabweichung bereits abgedeckt: vor D explizite vollständige Tabellen, keine F/E-Balanceänderung.
- **Bedingung:** Vor gesondert freizugebender D-Entwicklung; natürliche E-Erfahrung.
- **Leitplanke:** Keine aktuellen F/E- oder Bestandswertänderungen; keine globale Formel jetzt. Kein D-Profil unter gleichwertigem E-Profil durch generischen Rückfall; D+ nicht freigegeben.
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `src/v4/items.js:241–322 itemProfile/valueOf/gearRetailPrice`
- **Siehe:** [PROG-02](#prog-02), [PROG-03](#prog-03), [HANDEL-09](#handel-09), [PROG-14](#prog-14), [ENT-103](#ent-103), [ENT-112](#ent-112)
- **Belege:** [Forschung E (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md) · [Forschung E Registerpflegevorschlag (Reviewer)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/08_REGISTER_PFLEGEVORSCHLAG.md) · [Forschung E Beleg 1](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/01_IST_ZUSTAND_F_E_CODEBELEGE.md) · [Forschung E Beleg 3](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/03_RANGPROGRESSION_F_BIS_S.md) · [Preistabelle](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/daten/econ_table.json) · [Nutzerentscheidung und GPT-Präzisierung E-R2](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-r2) · [Nutzerentscheidung und GPT-Präzisierung E-W4](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-w4) · [GPT-Präzisierungen und Abnahmegrenzen](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#gegenreview) · [Wirtschafts-/Gegenstands-/Progressionsgegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression)

<a name="prog-14"></a>

### PROG-14 · Qualitative Rangschwellen D–S statt linearer Fortschreibung (Modell R2)

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** beschlossen – Nutzer (Forschung E, 30.11.2026) (E-R1; Zielrichtung, keine Implementierungsfreigabe) · **Forschung:** E/J
- **Offener Rest:** Moderate Zahlen mit qualitativen Unterschieden; D mögliche Vertiefung, C außergewöhnliche Technik/regionale Bedeutung, B Half-Divine und mögliche neue Mechanik, A/S Seltenheit/Weltwirkung als Leitbilder.
- **Beobachtung:** Theoretische Fortschreibung zeigt relative Annäherung; D–S-Qualitätsmechanik nicht simuliert oder abgenommen. Forschung J: Rangprofile D–S und Leitfragen beantwortet; S nicht vorplanen
- **Bedingung:** Konkrete D-Planung erst nach E-Erfahrung und Freigabe; B+-Mechanik, Slots, A/S und möglicher späterer R3-Zahlensprung gesondert entscheiden.
- **Leitplanke:** Keine starre Freischaltliste, Skill-/Klassenbäume, universelle geometrische Rangmacht oder dynamische PC-Skalierung; keine endgültige D–S-Kalibrierung.
- **Siehe:** [PROG-02](#prog-02), [PROG-13](#prog-13), [KAMPF-04](#kampf-04), [ENT-102](#ent-102), [ENT-228](#ent-228), [ENT-234](#ent-234), [ENT-244](#ent-244), [ENT-247](#ent-247)
- **Belege:** [Forschung E (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md) · [Forschung E Registerpflegevorschlag (Reviewer)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/08_REGISTER_PFLEGEVORSCHLAG.md) · [Forschung E Beleg 3](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/03_RANGPROGRESSION_F_BIS_S.md) · [Nutzerentscheidung und GPT-Präzisierung E-R1](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-r1) · [GPT-Präzisierungen und Abnahmegrenzen](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#gegenreview) · [Forschung J, Registervorschlag und Belegzuordnung](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/11_REGISTERVORSCHLAG.md) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j)

<a name="prog-15"></a>

### PROG-15 · Unikatmerkmal im gemeinsamen Effektvokabular (einzigartige Ausrüstung)

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** beschlossen – Nutzer (Forschung G, 30.11.2026) (G5-B, G6-B; Zielrichtung, keine Implementierungsfreigabe) · **Forschung:** G/J
- **Offener Rest:** Erste F/E-Einführung: Ein Stück aus außergewöhnlicher Herkunft (Trophäen-Anfertigung, Weltanker, Hort) trägt höchstens ein Merkmal aus dem vorhandenen Effektvokabular (core_stat_bonus nur always, stat_bonus, max_bonus, cost_reduction, resist; Bedingungen wie Passive) mit Budget ordinary bzw. rare; als weitere Quelle in effectSources neben Passiven und Klassenmerkmal unter den gemeinsamen Gesamtgrenzen; nur getragen wirksam. Trophäen-Unikate durch Weltinhalt begrenzt (heute höchstens fünf Erstsieg-Rollen). Höhere Ränge später gesondert entscheiden. Echte Ausrüstungspfade (An-/Ablegen, Tausch, Weitergabe, Kampf, Ressourcen, Caps) prüfen.
- **Beobachtung:** G06: effectErrors validiert 4/4 sinnvolle und lehnt 4/4 falsche Merkmale ab; passiveTotals hält die Gesamtgrenze bei zusätzlichem Unikat. G06 simuliert Effektquelle über Passivenstruktur, keine vollständige Ausrüstungsintegration; sein Caps-Beispiel enthält zwei Effekte an einem simulierten Stück. Forschung J: wachsendes Erbstück widerspricht G5-B („fest bei Entstehung“); Alternative Umarbeitung = neue Entstehung G §5 vor Unikaten S3/B7 gemeinsame Ausrüstungstransformation mit vollständigem Profil, keine Neugenerierung/Verluste bei Loot/Tausch. B14 keine Verschmelzung verschiedener besonderer Merkmale. .281 (Etappe 6): Der Profilpfad hält spätere Merkmalsfelder über Besitzwechsel; G-K1 nicht gebaut.
- **Bedingung:** Nutzerentscheidung bestätigt; fachliche Ausarbeitung und Freigabe ausstehend. mit HANDEL-08/HANDEL-09 und E-Wirtschaftsfachplan.
- **Leitplanke:** Keine parallele Bonusengine (Kanon §8), keine freien Modellwirkungen, kein Neu-Würfeln, kein Lootbox-Mechanismus (ENT-22); Merkmal bei Entstehung fest.
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `src/passives.js:81 effectErrors, :161 effectSources, :170 passiveTotals` · `content/gear.json instances.quality`
- **Siehe:** [MON-06](#mon-06), [HANDEL-08](#handel-08), [HANDEL-09](#handel-09), [PROG-03](#prog-03), [PROG-04](#prog-04), [ENT-22](#ent-22), [ENT-152](#ent-152), [ENT-153](#ent-153), [ENT-240](#ent-240), [ENT-364](#ent-364), [ENT-366](#ent-366)
- **Belege:** [Forschung G (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md) · [Forschung G Prototyp G06 (Unikate unter Caps)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN/ausgaben/g06_unikat_caps.json) · [Forschung G Prototyp G05 (Materialfluss)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN/ausgaben/g05_materialfluss.json) · [Nutzerentscheidung und GPT-Gegenreview](../recherche/AVERETH_276_FORSCHUNG_G_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#g5) · [Forschung J, Registervorschlag und Belegzuordnung](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/11_REGISTERVORSCHLAG.md) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j) · [Wirtschafts-/Gegenstands-/Progressionsgegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="prog-16"></a>

### PROG-16 · Meister und besondere Lehrquellen als Weltanker

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** beschlossen – Nutzer (Forschung G, 30.11.2026) (G7-B; Zielrichtung, keine Implementierungsfreigabe) · **Forschung:** G
- **Offener Rest:** Wenige feste Lehrpersonen mit besonderer Technik (E-Rang oder seltene Disziplin) an festen Orten, mit eigener im Spiel ausgesprochener Bedingung; die Engine prüft nur Belegbares (Tat, P-Stufe, bezeugte Handlung, Lehrzusage) über bestehende Lehrerprüfung. Dazu Lehrstätten (Akademie, Tempel) und Lehrquellen als Fund eines Weltankers. Bedingungen individuell und optional; nicht jeder Meister verlangt Prüfung oder Auftrag.
- **Beobachtung:** G §6/Lehrer: WP3-B legitimer Quellenwechsel, echte Technik/Rang/Lehrzusage und Arbeit, Aufgabe ohne automatischen Skill; Lernpaket vor Ausbau. .281 (Etappe 7): Lernpaket (WP3-B) als Voraussetzung umgesetzt; Meister nicht gebaut.
- **Bedingung:** Nutzerentscheidung bestätigt; fachliche Ausarbeitung und Freigabe ausstehend. nach Tatenbuch (Fachplan D §12) und WELT-24.
- **Leitplanke:** NPC-Autonomie (darf ablehnen), keine Skriptquest, keine Lehrerpunkte/Ruf (ENT-09/ENT-20), Lernregeln (LP, Zeit, Affinität, E-Technik nur mit E-Lehrer) unverändert.
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `src/v4/growth.js:119 teacherTags, :135 trainingOfferWhy, :180 teacherNow`
- **Siehe:** [PROG-04](#prog-04), [PROG-08](#prog-08), [WELT-24](#welt-24), [NPC-16](#npc-16), [PARTY-06](#party-06), [ENT-09](#ent-09), [ENT-20](#ent-20), [ENT-154](#ent-154), [ENT-356](#ent-356)
- **Belege:** [Forschung G (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md) · [Forschung G Beleg 03 (externe Konzepte K29–K31)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN/03_EXTERNE_RECHERCHE.md) · [Nutzerentscheidung und GPT-Gegenreview](../recherche/AVERETH_276_FORSCHUNG_G_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#g7) · [Wirtschafts-/Gegenstands-/Progressionsgegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="prog-17"></a>

### PROG-17 · Rang von Hindernissen, Fundstätten und Proben statt fester Schwierigkeit

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** beschlossen – Nutzer (Forschung J, 30.11.2026) (J-O3, GPT-J-02 bestätigt; Planungsrichtung, keine Implementierungs- oder D+-Freigabe.) · **Forschung:** J/E
- **Offener Rest:** Merkmale und Proben tragen einen Rang; Schwierigkeit relativ zum Rang. J01: feste very_hard-Proben gelingen ab D zu 84–88 %, bei S zu 93–95 %.
- **Bedingung:** Gesonderte Freigabe, passende natürliche Erfahrung und Kalibrierung; bestehende F/E-Freigaben bleiben unverändert.
- **Leitplanke:** Rang gehört dem Weltobjekt, nie dem PC (ENT-05); keine Werte ohne Kalibrierung
- **Siehe:** [PROG-02](#prog-02), [PROG-05](#prog-05), [PROG-14](#prog-14), [ENT-05](#ent-05), [ENT-230](#ent-230), [ENT-245](#ent-245)
- **Belege:** [Forschung J, Prototyp J01](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/ausgaben/j01_weltproben.md) · [Forschung J, ursprünglicher Registervorschlag](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/11_REGISTERVORSCHLAG.md) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j)

<a name="prog-18"></a>

### PROG-18 · Domain als angekündigtes Gesetzesfeld ohne numerische Rangunterdrückung (Architektur)

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** beschlossen – Nutzer (Forschung J, 30.11.2026) (J-O7, J-O8, J-O15, GPT-J-07 bestätigt; Planungsrichtung, keine Implementierungs- oder D+-Freigabe.) · **Forschung:** J
- **Offener Rest:** B+, Ankündigung, ein Gesetz aus geschlossener Regelstellenliste, Unterhalt, Kollaps, Zusammenstoß; J05 13/13; J02: core.19-Unterdrückung entwertet niedrigere Ränge.
- **Bedingung:** Gesonderte Freigabe, passende natürliche Erfahrung und Kalibrierung; bestehende F/E-Freigaben bleiben unverändert.
- **Siehe:** [PROG-02](#prog-02), [PROG-14](#prog-14), [KAMPF-15](#kampf-15), [ENT-234](#ent-234), [ENT-235](#ent-235), [ENT-242](#ent-242), [ENT-250](#ent-250)
- **Belege:** [Forschung J, ursprünglicher Registervorschlag](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/11_REGISTERVORSCHLAG.md) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j)

## QUEST – Aufträge und Dungeons

<a name="quest-01"></a>

### QUEST-01 · Neue Abenteuer- und Questfamilien (Aufklärung, Schutz, Rettung, Beschaffung/Bergung, organische Abenteuer)

- **Umsetzung:** teilweise · **Entscheidung:** beschlossen – Nutzer (Forschung D, 30.11.2026) (N1/N2/N4/N13: Zielbausteine und neue Familien gestaffelt; kein Implementierungsauftrag) · **Forschung:** D
- **Besitzstand:** .281 (Fachplan D Stufe D1a, Etappe 12 87016676): variabler Boardplatz (Profil count_hunt_clear_v: 3 Jagden + 1 Räumung + 1 variabel bzw. 4 + 1) mit Ersatzjagd aus derselben Antwort; Vertrag v2 am bestehenden Vertragsobjekt (contract_terms.js) mit den Zielbausteinen REACH und RECOVER und Adaptern DEFEAT/CLEAR (objectives.js); Orts- und Objektanker; Einrastprüfer in Eventreihenfolge, nie hinter einem Halt; Abgabe als Bericht; Teilstufe T1; Lohnorientierung R-A als kalibrierbare Inhaltswerte; board-5.6. User23 R1 (63c3aaf9, GPT-Teilabnahme; Rest abgeschlossen in 606540fb mit unabhängiger GPT-Bestätigung): READY eines Vertrags v2 aus goalState für Systemzeile (Siegel READY, auch ohne Story-Meldung, erneut nach OPEN AGAIN), Erzählgedächtnis (Outcome achieved nur bei erfülltem Ziel) und Erzählerkorrektur; Story-Fertigmeldung/„done“ zu offenem Baustein abgewiesen. R1-Rest (606540fb, nach GPT-Gegenreview): guild.js questNotes – Erzählgedächtnis und #quests zeigen bei v2 „Outcome achieved“ nur bei erfülltem Ziel und eine frühere „done“-Notiz eines wieder offenen Bausteins als „open again (done earlier; …)“.
- **Offener Rest:** Phase 1 FIND (Suche, D1b); Phase 2 BRING/HANDOVER/DEFEAT_ONE (Rettung, Eskorte, Lieferung, Einzelziel), Folgeaufträge und Tatenbuch; Phase 3 GUARD/LEARN und gewaltfreie Lösungen; weitere Belohnungen mit E (N11).
- **Beobachtung:** Nur Jagd und Clear aktiv; ruhende Profile gesondert. Prototyp 38/38 aus separatem Ledger; natürlicher Generator-/Narrator-/Extractorpfad nicht bewiesen. .281: Echte Generatorantwort ohne Provider nicht gemessen (T17 nur Prompt und Antwortschätzung); Entscheidungsbedarf XP-Aufteilung bei überlappenden Mehrzielverträgen (GPT-D-04), Etagenbindung von Ankerorten, Status gebundener Anker als Thekenwissen. User23 .283: R1 bestätigt – quest.ready-Erinnerung an Gartenparzellen erzeugt eine falsche Systemzeile READY, während D1a-REACH am anderen Ankerort offen bleibt. Aufträge-Tab und Abgabesperre lesen den korrekten Stand; am richtigen Ort M22 schon vor zusätzlichem Anschauen erfüllt. Empfehlung: bestehende formale Erfüllungsinformation konsistent anzeigen, keine neue Untersuchungspflicht. Unabhängiger Gegenreview/Patchentscheidung offen; User23 Claude-Gegenreview: R1 bestätigt und erweitert – die Story-Fertigmeldung erreicht auch das Erzählgedächtnis („Outcome achieved“, „REACH …: done“ neben „not yet reached“), keine Erzählerkorrektur bei offenem v2-Baustein, formale Erfüllung erzeugt selbst keine READY-Zeile User23-Korrektur 63c3aaf9: GPT-Teilabnahme – Originalfall und formale READY-Systemmeldung korrigiert; P2-R1-Rest: zuvor gültiges formales quest.progress done gelangt nach erneutem Offen weiter als aktuell erledigt ins Narratorgedächtnis, weil nur Outcome-Notizen ausgefiltert werden. Neue Kampagne, gültiger Gegenstandstransfer, Zustandsprüfung und Neufalten ohne Fehler; eigener Sollassert rot. Gleiche Notizprojektion wie R1, kein Satzbau-/Synonymfix und keine Migration. #quests zeigt im selben Zustand die alte Outcome-Notiz (bereits offengelegter Leserrest). Kein Gesamt-GO. User23-Abschluss 606540fb: ursprüngliche GPT-Restprobe unverändert Rot auf 63c3aaf9, Grün auf 606540fb; 25 gezielte Tests grün. P2-R1-Rest behoben, technisches GO für R1/S14, kein weiterer Pflichtpatch. P3-Beobachtung: #quests kann bei korrekt abgeschlossenem RECOVER-Vertrag completed neben einer als open again projizierten Fortschrittsnotiz zeigen, weil die Gilde den Gegenstand übernommen hat; Status, einmalige Auszahlung und aktiver Narratorkontext bleiben korrekt. Bei späterer ohnehin beauftragter Leserpflege beachten, keine zusätzliche Fixrunde.
- **Bedingung:** D1b–D3 nach natürlicher Bewährung von D1a (Auftrag .281 §2); keine Balancefreigabe.
- **Leitplanke:** Situation statt Skript, 1–3 gebundene Zielbedingungen; tatsächlicher Weltbeleg und freie Methoden, keine Privatquests, keine Beweistrophäen, keine zusätzlichen Pflichtschritte/Modellaufrufe. Rang folgt Schwierigkeit, nicht starr Familie. Keine feste Nichtkampf-XP-Quote, kein automatischer Mehrlohn je technischem Zielbaustein; Konditionen vor Annahme, nicht nachträglich willkürlich ändern. Keine D+-Freigabe.
- **Quellenhinweise aus Bericht D:** Q6, K07, 141#29–43, C261 §9
- **Aliase:** `INV:H-D03`, `REG:QUEST-01`, `HIS:IK-D02`
- **Historische Kennungen:** `141.QST.01`, `04.abenteuerfamilien`
- **Siehe:** [QUEST-09](#quest-09), [QUEST-02](#quest-02), [ENT-73](#ent-73), [ENT-74](#ent-74), [ENT-76](#ent-76), [ENT-78](#ent-78), [ENT-83](#ent-83), [ENT-85](#ent-85), [QUEST-05](#quest-05), [QUEST-10](#quest-10), [QUEST-12](#quest-12), [QUEST-13](#quest-13), [WELT-23](#welt-23), [ENT-113](#ent-113), [ENT-114](#ent-114), [ENT-115](#ent-115), [HANDEL-09](#handel-09)
- **Belege:** [Forschung D](../07_ROADMAP_NACH_10B_ENTWURF.md#forschungsvorrat-ag-30112026) · [Kanon §6](../02_DESIGN_KANON.md#6-quests-und-gilde) · [Bericht D §3 (QUEST-01)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#34-quests-handel-planung) · [Bericht HIS §4 (IK-D02)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [Forschung D (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR.md) · [Nutzerentscheidung und GPT-Präzisierung N1](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n1) · [Nutzerentscheidung und GPT-Präzisierung N2](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n2) · [Nutzerentscheidung und GPT-Präzisierung N4](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n4) · [Nutzerentscheidung und GPT-Präzisierung N6](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n6) · [Nutzerentscheidung und GPT-Präzisierung N11](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n11) · [Nutzerentscheidung und GPT-Präzisierung N13](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n13) · [Prototyp, 38/38 laut Offline-Ausgabe](../recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR/prototyp/ausgabe.txt) · [Forschung D Beleg 06 (Registervorschlag)](../recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR/06_REGISTERVORSCHLAG.md) · [Beschlossene Zielarchitektur und Abnahmegrenzen](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#architektur) · [Forschung E (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md) · [Nutzerentscheidung und GPT-Präzisierung E-B1](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-b1) · [Nutzerentscheidung und GPT-Präzisierung E-B2](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-b2) · [Nutzerentscheidung und GPT-Präzisierung E-B3](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-b3) · [Forschung E Beleg 5](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/05_WIRTSCHAFT_UND_BELOHNUNGEN.md) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md) · [User23: unabhängiger Runreview, R1](../testrun_10b/user-20261202-141141-283/REVIEW.md) · [User23: Claude-Gegenreview](../testrun_10b/user-20261202-141141-283/CODEX_GEGENREVIEW.md) · [User23: Korrektur R1/S14](../testrun_10b/user-20261202-141141-283/KORREKTUR_R1_S14.md) · [User23: unabhängiger GPT-Gegenreview der Korrekturen 63c3aaf9](../testrun_10b/user-20261202-141141-283/KORREKTUR_R1_S14.md#gpt-gegenreview) · [User23: R1-Restkorrektur](../testrun_10b/user-20261202-141141-283/KORREKTUR_R1_S14.md#r1-rest) · [User23: unabhängige GPT-Restabnahme 606540fb](../testrun_10b/user-20261202-141141-283/KORREKTUR_R1_S14.md#gpt-restabnahme)

<a name="quest-02"></a>

### QUEST-02 · Delivery/Escort-Angebote gezielt reaktivieren

- **Umsetzung:** teilweise · **Entscheidung:** beschlossen – Nutzer (Forschung D, 30.11.2026) (N8-B: Rückkehr als neue Bausteine, Phase 2; kein Implementierungsauftrag) · **Forschung:** D
- **Besitzstand:** Lieferung/Eskorte im Code erhalten, ruhend
- **Offener Rest:** HANDOVER: Empfänger-ID, Gildenfracht mit Provenienz, autorisierte Übergabe als Quittung; BRING: Personen-ID, freiwillige/legitim gebuchte Mitreise und tatsächliche Ankunft. Keine Altprofil-Reaktivierung. Engine-Unmöglichkeit bei nicht mehr erfüllbarem Ziel; kein Pfand.
- **Beobachtung:** V1: ENT-80 und ENT-128 bleiben bindend. Altpfade erst nach D2a-Bewährung gesondert stilllegen; gemeinsam genutzte Mechanismen erhalten. S1/S7/S9: eindeutige Altpfade nur mit passendem Paket; ENT-80/128 alte Liefer-/Eskortepfade bis gesonderter Entscheidung nach D2a erhalten.
- **Bedingung:** Phase 2 nach Zielbausteinen und natürlicher Bewährung, geeigneten PULSE-Reisen/Personenkontinuität; gesondert beauftragen.
- **Leitplanke:** Ruhende Altmechanik nicht ungefragt entfernen. Keine Namen-/Rollenregex für neue Verträge, keine automatische Mitreise, Übergabe oder Buchung hinter Halt; Partyanteil nur tatsächliche Mitwirkung, keine pauschale Rollensperre.
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `src/v4/runtime.js:778` · `src/v4/guild.js:720`
- **Quellenhinweise aus Bericht D:** Q7
- **Aliase:** `INV:H-D04`, `REG:QUEST-02`, `HIS:IK-D01`
- **Historische Kennungen:** `33.Q7`, `141.QST.08`, `R261B.offen`
- **Siehe:** [ENT-80](#ent-80), [ENT-84](#ent-84), [QUEST-09](#quest-09), [QUEST-13](#quest-13), [PARTY-01](#party-01), [WELT-02](#welt-02), [ENT-353](#ent-353), [ENT-368](#ent-368)
- **Belege:** [Kanon §0/§6](../02_DESIGN_KANON.md#0-aktuelle-kompatibilitätsentscheidung) · [Codebeleg C05](../recherche/AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/codebelege_ausgabe.md) · [Bericht D §3 (QUEST-02)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#34-quests-handel-planung) · [Bericht HIS §4 (IK-D01)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [Forschung D (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR.md) · [Nutzerentscheidung und GPT-Präzisierung N8](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n8) · [Nutzerentscheidung und GPT-Präzisierung N12](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n12) · [Forschung D Beleg 06 (Registervorschlag)](../recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR/06_REGISTERVORSCHLAG.md) · [Dungeon-/Quest-Gegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_DUNGEONS_QUESTS_EREIGNISARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-dungeon-quest-review) · [Wirtschafts-/Gegenstands-/Progressionsgegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression)

<a name="quest-03"></a>

### QUEST-03 · Überlappende Jagden und Spezialziele ohne Doppelcredit

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** beschlossen – Nutzer (Forschung D, 30.11.2026) (N7-B: spezifisch vor allgemein in Phase 2; kein Implementierungsauftrag) · **Forschung:** D
- **Offener Rest:** Einzelziel und Populationsjagd parallel, jeder Kill nur einmal. Nur zuvor tatsächlich anrechenbare Einzelziele aus der allgemeinen Zählmenge entfernen (Alter/Level/Population/Zeit/Mitwirkung); Annahme, Tod und Ende in Ereignisreihenfolge, kein Neuverteilen nach Abbruch. Nichtexklusive unabhängige Aufträge dürfen je Auftraggeber zahlen; Abenteuerleistung/Quest-XP/Tatenbuch derselben Tat höchstens einmal.
- **Beobachtung:** Prototyp S9 zeigt Grundrichtung, subtrahiert aber bisher anhand Populationszugehörigkeit statt vollständiger Anrechenbarkeit. R-A verändert N7 nicht: Kampf-XP separat, identische tatsächliche Abenteuerleistung höchstens einmal Abenteuer-XP und Tatenbuch. B5: Exklusivziel (Dungeon/Etage bzw. stabile Jagdzielbindung) von Leistung einer konkreten Etageninstanz trennen; D2 prüft zykluswechselnde slot.ref und Reihenfolge Annahme/Leistung/Ende.
- **Bedingung:** Phase 2; gesonderter Auftrag und Gegenproben auch für Alpha außerhalb der Jagd-Levelspanne, Altersklasse, gleiche Züge, Abbruch, Replay.
- **Leitplanke:** Keine doppelte Gutschrift, keine doppelte exklusive Vergütung. Kampf-XP unverändert, keine pauschale Subtraktion oder neuer Farmnerf.
- **Quellenhinweise aus Bericht D:** Q8
- **Aliase:** `INV:H-D05`, `REG:QUEST-03`, `HIS:IK-D03`
- **Historische Kennungen:** `33.Q8`, `S3010.7e.alpha`, `S3010.7e.kreditreihenfolge`, `04.mem.jagden`, `KAN.ueberlappung`
- **Siehe:** [ENT-79](#ent-79), [ENT-81](#ent-81), [QUEST-09](#quest-09), [PROG-08](#prog-08), [ENT-113](#ent-113), [QUEST-01](#quest-01), [ENT-348](#ent-348), [ENT-350](#ent-350)
- **Belege:** [Katalog 30.10. §7e](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/7994fa42b115f21b705c0b770e2b4e31fde67f77/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md) · [Kanon §6](../02_DESIGN_KANON.md#6-quests-und-gilde) · [Bericht D §3 (QUEST-03)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#34-quests-handel-planung) · [Bericht HIS §4 (IK-D03)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [Forschung D (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR.md) · [Nutzerentscheidung und GPT-Präzisierung N7](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n7) · [Nutzerentscheidung und GPT-Präzisierung N9](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n9) · [Prototyp, 38/38 laut Offline-Ausgabe](../recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR/prototyp/ausgabe.txt) · [Forschung D Beleg 06 (Registervorschlag)](../recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR/06_REGISTERVORSCHLAG.md) · [Forschung E (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md) · [Nutzerentscheidung und GPT-Präzisierung E-B1](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-b1) · [Dungeon-/Quest-Gegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_DUNGEONS_QUESTS_EREIGNISARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-dungeon-quest-review)

<a name="quest-04"></a>

### QUEST-04 · Dungeonvielfalt (Varianten, seltene Ereignisse, Resetvarianten)

- **Umsetzung:** teilweise · **Entscheidung:** vorgeschlagen – Roadmap · **Forschung:** D/G
- **Besitzstand:** Abschnitte .190, Reset je Rang, Wanderbegegnung .167; Abschnittsfolge B5, Zyklen, Wanderminion (PULSE B)
- **Offener Rest:** Varianten, Hort-Abschnitt, natürliche Ebenen-/Bossbelege E-D1/D2/D3: zusätzliche anspruchsvollere obere F-/E-Etagen mit verteilten Begegnungen und optionalem artgerechtem Gefolge in PROG-11; bestehende Etagenprofile unverändert. Andere Varianten und Hort eigene offene Themen.
- **Beobachtung:** User21-Nutzerziel: starker F-Rank soll solo mit Rast/Verbrauchsmitteln bewältigen, geeignete Gruppe aus 3–4 vergleichsweise leicht; mehr über Abschnitte verteilte Begegnungen als mögliche Richtung. Fünfergruppe im natürlichen Run bewältigte sechs Gegner in drei Kämpfen ohne Rast. Kein Balancebeschluss für .277. SIM M1 zeigt zusätzliche Abnutzung, aber auch zusätzliche XP/Beute. Hohe Gruppenräumquote ist keine Unverwundbarkeit. Empfohlenes oberes Profil mit einem Gefolgsmann nicht direkt getestet; Rogue-Ambush und K4 beeinflussen Kalibrierung. Forschung G: Gründungsmerkmal je Dungeon zuerst, neue Dungeons aus Weltankern, Zyklusmerkmal später (G04: kein natürlicher Reset im persönlichen Korpus; fest je Seed+Dungeon+Zyklus, nicht farmbar). Vor neuen Dungeonprofilen E2/G-M6/I-P7 vorhandene Lebenszyklusfehler B1–B3/B5 und R8 abnehmen; Wanderbegegnungen behalten ihren tatsächlich gebuchten Ort. .281 (Etappe 3): Lebenszyklusfehler B1–B3/B5 und R8 behoben (technisch geprüft, keine natürliche Bewährung); E2, G-M6 und I-P7 weiter zurückgestellt. User24 (.283): In Glimmerdeep F1 belegten die Grey Pennants im ersten Zyklus das Käferpaar vor Eintritt. Für den Mage blieben zwei Kämpfe mit vier Aktionen. Wiederholtes Spielerfeedback zu Leere und geringer Anforderung; keine Balanceentscheidung.
- **Bedingung:** Forschung E/G/D; neue Etagen erst auf abgenommenem .277+-Kampfstand mit späterem Fachplan.
- **Leitplanke:** Verzweigungen nur mit Kanonänderung (Kanon §7 D1a, ENT-30); keine Seitenkammern (D1a), kein Drei-Kampf-Skript Keine globale role_spans-Anhebung, PULSE-/XP-Änderung oder PC-/Party-Skalierung; echte Weltbelege statt starrer Kampfanzahl.
- **Quellenhinweise aus Bericht D:** Q9, 141#14–28
- **Aliase:** `INV:H-D08`, `REG:QUEST-04`, `HIS:IK-D04`
- **Historische Kennungen:** `33.Q9`, `141.DUN.04`, `141.DUN.08`, `141.DUN.09`, `S2111.b5boss`
- **Siehe:** [ENT-30](#ent-30), [ENT-99](#ent-99), [ENT-100](#ent-100), [ENT-101](#ent-101), [ENT-111](#ent-111), [PROG-11](#prog-11), [QUEST-14](#quest-14), [WELT-24](#welt-24), [TECH-18](#tech-18), [ENT-151](#ent-151), [ENT-346](#ent-346)
- **Belege:** [Kanon §7](../02_DESIGN_KANON.md#7-dungeon-design-langfristig-verbindliche-videospielstruktur) · [Bossloot §2 C](../patch_plans_10b/FACHPLAN_BOSSLOOT_BESONDERE_BELOHNUNGEN.md) · [Bericht D §3 (QUEST-04)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#34-quests-handel-planung) · [Bericht HIS §4 (IK-D04)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [User21 Spielerfeedback](../testrun_10b/user-20261130-143042-276/originals/feedback.txt) · [User21 unabhängiger Gegenreview](../testrun_10b/user-20261130-143042-276/CODEX_GEGENREVIEW.md) · [Forschung E (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md) · [Nutzerentscheidung und GPT-Präzisierung E-D1](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-d1) · [Nutzerentscheidung und GPT-Präzisierung E-D2](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-d2) · [Nutzerentscheidung und GPT-Präzisierung E-D3](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-d3) · [Nutzerentscheidung und GPT-Präzisierung E-W3](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-w3) · [Forschung E Beleg 2](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/02_KAMPF_DUNGEON_SOLO_PARTY.md) · [GPT-Präzisierungen und Abnahmegrenzen](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#gegenreview) · [Forschung G (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md) · [Forschung G Prototyp G04](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN/ausgaben/g04_dungeon_zyklusmerkmale.json) · [Bestätigte Forschung-G-Entscheidung](../recherche/AVERETH_276_FORSCHUNG_G_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#g4) · [Dungeon-/Quest-Gegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_DUNGEONS_QUESTS_EREIGNISARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-dungeon-quest-review) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md) · [User24: Etageninstanz, NPC-Vorarbeit und Spielgefühl](../testrun_10b/user-20261202-204327-283/USER_FEEDBACK_REVIEW.md)

<a name="quest-05"></a>

### QUEST-05 · Boardzusammensetzung, Qualitätsfilter, Folgetag

- **Umsetzung:** teilweise · **Entscheidung:** beschlossen – Nutzer (Forschung D, 30.11.2026) (N1-B: ein variabler Platz als Einführungsregel; kein Implementierungsauftrag) · **Forschung:** D
- **Besitzstand:** Boardvalidierung und Qualitätsfilter, Tagesboard mit Folgetag (.208), 4 Jagden + 1 Dungeonräumung; .281 (Fachplan D Stufe D1a, Etappe 12 87016676): variabler Platz statt einer Jagd (3 Jagden + 1 Räumung + 1 variabel bzw. 4 + 1), Einstiegsjagd bleibt unter den Jagden, Ersatzjagd aus derselben Antwort, sonst vier gültige Angebote, ohne zusätzlichen Aufruf; Schalter boardVariable (Standard an) nur für neue Bretter. .282 (K3 addd9f5e, Gegenreview; S14/GPT-282-04, board-5.7): das erste Brett einer neuen Kampagne trägt tatsächlich eine Einstiegsjagd; fehlt sie in Antwort und Ersatzjagd, setzt die Engine ohne weiteren Aufruf unter allen Brettprüfungen eine ein (nie am Ort der Ersatzjagd im variablen Platz); ohne geeigneten Ort Notiz „S14 limit“; spätere Bretter unverändert. User23 S14 (63c3aaf9, ENT-377): erste Startbrettantwort, die allein an der Einstiegsanforderung scheitert, nimmt die Engine-Einstiegsjagd ohne Reparaturaufruf, wenn das Brett unter allen Prüfungen gültig wird; andere Ablehnungen und spätere Bretter unverändert.
- **Offener Rest:** Tageswechsel und Folgetag; Startbrettlänge in der natürlichen Abnahme beobachten.
- **Beobachtung:** D1a: Tagesablauf unverändert; stabile Auswahl auch bei fremder Räumung. Vorbereitete Angebote/Orte von tatsächlicher Anzeige und Wissen trennen. .281: Die frühere Sandbox-Frage nach einem Pflicht-Einstiegsauftrag ist durch S14-B für das Startbrett entschieden; eine freiere Boardzusammensetzung ist nicht freigegeben. S14-B keine dauerhafte L1-Pflicht oder PC-Skalierung; keine weitere Boardfreigabe. Nicht allein Boardablehnung oder vorhandenen Reparaturpfad als Beweis der Garantie ansehen; User23 Claude-Gegenreview: erste Brettantwort war mit der Einstiegsjagd der Engine bereits gültig; die Reparatur vor dem Engine-Ersatz kostete eine zweite Generatoranfrage (54 s) – Nutzerentscheidung, ob der Engine-Ersatz bei alleinigem Einstiegsgrund sofort greift (ENT-377) User23-Korrektur 63c3aaf9: S14 von GPT unabhängig bestätigt (Originalantwort ein Aufruf; Schutz der anderen Ablehnungen und späteren Bretter). Keine gemessene neue Providerlatenz.
- **Bedingung:** Phase 1 mit QUEST-01; keine dauerhafte Quote.
- **Leitplanke:** Tagesboard-Stabilität, bestehende Erfüllbarkeits-/Qualitätsfilter und Ranggrenzen erhalten.
- **Spielerwunsch:** User07
- **Quellenhinweise aus Bericht D:** K08, U07 Z25–29
- **Aliase:** `REG:QUEST-05`
- **Historische Kennungen:** `141.QST.14`, `K20.K08`
- **Siehe:** [QUEST-08](#quest-08), [ENT-73](#ent-73), [QUEST-01](#quest-01), [ENT-344](#ent-344), [ENT-351](#ent-351), [ENT-377](#ent-377), [ENT-384](#ent-384)
- **Belege:** [Bericht D §3 (QUEST-05)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#34-quests-handel-planung) · [Forschung D (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR.md) · [Nutzerentscheidung und GPT-Präzisierung N1](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n1) · [Forschung D Beleg 06 (Registervorschlag)](../recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR/06_REGISTERVORSCHLAG.md) · [Dungeon-/Quest-Gegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_DUNGEONS_QUESTS_EREIGNISARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-dungeon-quest-review) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md) · [Nutzerentscheidungen S1–S15 (GR1)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6fcf20f64b041893060d10f097b3f44f10c5f305/avereth-engine/docs/BUILD_281_ETAPPEN.md#L1323) · [Bestätigte Nutzerentscheidungen E1–E3 und GPT-282-01–04 (01.12.2026)](../recherche/AVERETH_282_KONSOLIDIERTER_RESTABGLEICH_UND_PATCHPLAN.md#bestaetigte-nutzerentscheidungen-282) · [Abnahme .282 §3 (Stand der Nutzerentscheidungen)](../recherche/AVERETH_282_KONSOLIDIERTE_KORREKTUREN_ABNAHME_UND_INSTALLATION.md#3-stand-der-nutzerentscheidungen) · [User23: Claude-Gegenreview](../testrun_10b/user-20261202-141141-283/CODEX_GEGENREVIEW.md) · [User23: Korrektur R1/S14](../testrun_10b/user-20261202-141141-283/KORREKTUR_R1_S14.md) · [User23: unabhängiger GPT-Gegenreview der Korrekturen 63c3aaf9](../testrun_10b/user-20261202-141141-283/KORREKTUR_R1_S14.md#gpt-gegenreview)

<a name="quest-06"></a>

### QUEST-06 · Board bei Ankunft erzeugen; Gerüchte als Auftragsinspiration

- **Umsetzung:** teilweise · **Entscheidung:** beschlossen – Nutzer (Auftrag .287 nach User26-Review und GPT-Gegenreview GPT-U26-01–04, 07.12.2026; GPT-Restreview GPT-287-01) (Tagesbrett beim gewährten Weg zur Gildenhalle vor der Ankunftserzählung, als Weltbestand ohne Wissen und ohne Annahme; wo Ziel oder Tag vorher nicht feststehen, vor der nächsten Erzählung in der Halle nach der bestätigten Ankunft (GPT-287-01). Lesen macht bekannt. Seriell; der Erzähler kennt Zahl und allgemeine Arten, nie Inhalte. ENT-406.) · **Forschung:** D
- **Besitzstand:** .287 (Produkt 0f3ef322, GPT-287-01 b4abc8ab): runtime.js arrivalBoard erzeugt das fehlende Tagesbrett seines Rangs beim gewährten Weg zur Halle (Freitext, HUD, #go, Ziel), vor N, wenn das Zeitlimit des Zugs Mitternacht nicht überschreiten kann; sonst, und für eine erst bei der Ankunft feststehende Halle oder einen Tageswechsel in der Halle, vor der nächsten Erzählung in der Halle, in der er steht (standing), ohne Lesung. „Zur Gilde und Brett lesen“ über Mitternacht zeigt keine Aushänge des Abreisetags (NOT CONFIRMED). guild.js postBoard bucht nur den Weltbestand (kein board.shown, Jagdorte unbekannt); context.js boardState nennt Zielgilde, Zahl und Arten oder „not confirmed“; READS: Lesen macht bekannt, nicht verfügbar. Ein gescheiterter eigener Versuch gilt einmal je Halle, Rang und Tag (guild.tried), die Lesung fragt erneut. Kein Aufruf bei stehendem Brett, für einen Gildenkandidaten, für eine Halle, die er verlässt, oder bei weiteren Gildenzügen desselben Tages.
- **Offener Rest:** Gerüchte als Auftragsinspiration und kausale Folgeaufträge aus Gildenwissen: QUEST-10. Parallele Erzeugung zur Erzählung nicht umgesetzt (Nutzerentscheidung seriell).
- **Beobachtung:** R1: tatsächliches Spielerwissen erst mit bestätigtem Lesen oder legitimer Quelle; vorherige Weltbestandsanlage ist nicht dasselbe wie Kenntnis. Keine allgemeine Vorverlagerung der Boarderzeugung beschlossen. User23: tatsächlicher Auslöser weiterhin Boardlesen; erster Read benötigt zwei Generatorantworten (112,8 s). Vorverlegung verlagert zunächst Wartezeit und spart nicht automatisch Aufrufe. In M6 keine falsche Behauptung eines leeren Boards nachgewiesen. User26 (.286): Erzähler beschrieb das noch nicht erzeugte Brett als leer; erste Lesung zwei Generatoraufrufe (167,5 s). .287: ein Aufruf im Ankunftszug, Wartezeit dorthin verlagert; natürliche Bewährung offen.
- **Leitplanke:** Boardlesen erzeugt keine Monster/Ortswechsel
- **Spielerwunsch:** User18; User23: Board schon beim Gildenbetreten erzeugen, damit Erzählung und andere Abenteurer keine unpassenden Aufträge vorwegnehmen.
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `src/v4/runtime.js arrivalBoard/postArrival/boardFor (.287, GPT-287-01)` · `src/v4/domain.js sameDay, board.failed → guild.tried (GPT-287-01)` · `src/v4/commands.js board.read: Ankunftstag unbestätigt (GPT-287-01)` · `src/v4/guild.js postBoard (.287)` · `src/context.js boardState (.287)` · `src/v4/runtime.js:751–757 (Board nur beim Lesen, bis .286)`
- **Quellenhinweise aus Bericht D:** 04 „Gildenboard“, U18 Z11
- **Aliase:** `INV:H-D07`, `REG:QUEST-06`
- **Historische Kennungen:** `04.gildenboard`, `R266.board`
- **Siehe:** [QUEST-10](#quest-10), [WELT-05](#welt-05), [ENT-82](#ent-82), [ENT-351](#ent-351), [ENT-406](#ent-406)
- **Belege:** [User18 .266](../recherche/AVERETH_266_USER18_PARTY_SPIELFLUSS_ABNAHME.md) · [Bericht D §3 (QUEST-06)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#34-quests-handel-planung) · [Forschung D (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR.md) · [Nutzerentscheidung und GPT-Präzisierung N10](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n10) · [Forschung D Beleg 06 (Registervorschlag)](../recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR/06_REGISTERVORSCHLAG.md) · [Dungeon-/Quest-Gegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_DUNGEONS_QUESTS_EREIGNISARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-dungeon-quest-review) · [User23: Wunsch nach früherem Board, Entscheidungslage](../testrun_10b/user-20261202-141141-283/USER_FEEDBACK_REVIEW.md) · [Abnahme .287 (Gildenbrett, GPT-U26-01–04)](../recherche/AVERETH_287_USER26_KORREKTUREN_ABNAHME.md) · [User26: Brett vor dem Lesen falsch leer, Claude-Gegenreview §3](../testrun_10b/user-20261207-020724-286/CLAUDE_GEGENREVIEW.md) · [Abnahme .287 §17 (GPT-287-01)](../recherche/AVERETH_287_USER26_KORREKTUREN_ABNAHME.md#17-gpt-restkorrekturen-gpt-287-0104)

<a name="quest-07"></a>

### QUEST-07 · Dungeon-Cull-Credit mit Ortsbezug

- **Umsetzung:** umgesetzt · **Entscheidung:** beschlossen – Nutzer (Patch 8.3) · **Forschung:** –
- **Beobachtung:** Resetablauf nicht als Kill/Flucht/Credit zählen; Jagdmengen über Zyklen R9 beobachten, keine pauschale Mengenänderung.
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `src/v4/guild.js:128`
- **Quellenhinweise aus Bericht D:** K03
- **Aliase:** `REG:QUEST-07`
- **Historische Kennungen:** `K20.K03`
- **Siehe:** [ENT-346](#ent-346), [ENT-347](#ent-347)
- **Belege:** [Bericht D §3 (QUEST-07)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#34-quests-handel-planung) · [Dungeon-/Quest-Gegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_DUNGEONS_QUESTS_EREIGNISARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-dungeon-quest-review)

<a name="quest-08"></a>

### QUEST-08 · Gildenboard-Grundsystem (Erfüllbarkeit, Fortschritt, READY/Abgabe, keine Trophäen, Tagesboard)

- **Umsetzung:** umgesetzt · **Entscheidung:** beschlossen – Nutzer · **Forschung:** –
- **Besitzstand:** Patch 8.x, .157, .208 User23 R1 (63c3aaf9): READY-Anzeige v2 folgt dem formalen Siegel; Story-quest.ready allein zeigt bei v2 nichts mehr. R1-Rest 606540fb: gemeinsame zustandsabhängige Notizprojektion für Narrator und #quests, unabhängig bestätigt.
- **Beobachtung:** N14-B: bestehende volle Gildenbeförderung unverändert; spätere Teilstufen zählen nicht zur Beförderung (QUEST-13), keine Änderung am aktuellen Produkt. E-W3 beschließt spätere Ableitung stabilen Etagen-Questlevels; Boardbesitzstand bleibt bis gesonderter Umsetzung. E-B2 wahrt N14 (kein Gildencredit für Teilerfolg). Fachplan F F0: quest.created überschreibt vorhandene ID im Reducer; Anlage vor Buchung absichern, tatsächliche widersprüchliche Doppelanlage abweisen; legitime Wiederverwendung und Idempotenz schützen. Kein Statuswechsel. Dungeon B4/B6/R1/R2: stabile gewöhnliche Clear-Aufträge, dauerhafter Credit statt gekürztem clears-Log, konsistentes READY, Veröffentlichung/Wissen und Statusübergänge in D1a; B6 bei Umsetzung unmittelbar mit Gutschrift-Schutz. Kein Statuswechsel durch Dokumentation. U1/U2: echte Lohnübergabe und bereits mechanisch gebuchte Gilden-/Handelszahlung trennen. Keine zweite Auszahlung. .281 (Etappen 1, 3 und 12): Räumungsaufträge über Resets aktiv, Gutschrift aus Events (ENT-344/350); ein Weg mit Grund für verschwindende Angebote (listingsGone); doppelte Vertragsanlage diagnostiziert statt still überschrieben (F0); Brettwissen erst mit Lesen (R1), Statusübergänge im Reducer (R2), Auftragsobjekte überstehen den Reset (R5), Laufzeitleser und stabiler Vertragsschlüssel (V3). GPT-Gegenreview 1 E1-01 (destruktive Wiederanlage im Reducer) offen. S14-B (ENT-377) gilt für das Startbrett; vorhandene Brettvalidierung und Ersatzjagd schützen. GPT-282-04/ENT-384: tatsächlicher gültiger Ersatz für erstes Brett; kein Umgehen von Habitat-/Konflikt-/Wissensregeln. User23 .283: R1 bestätigt – quest.ready-Erinnerung an Gartenparzellen erzeugt eine falsche Systemzeile READY, während D1a-REACH am anderen Ankerort offen bleibt. Aufträge-Tab und Abgabesperre lesen den korrekten Stand; am richtigen Ort M22 schon vor zusätzlichem Anschauen erfüllt. Empfehlung: bestehende formale Erfüllungsinformation konsistent anzeigen, keine neue Untersuchungspflicht. Unabhängiger Gegenreview/Patchentscheidung offen; User23 Claude-Gegenreview: READY-Systemzeile und Erzählgedächtnis aus der formalen Prüfung (wie Siegel und Aufträge-Tab) empfohlen; kein Untersuchungszwang User23-Korrektur 63c3aaf9: GPT-Teilabnahme – Originalfall und formale READY-Systemmeldung korrigiert; P2-R1-Rest: zuvor gültiges formales quest.progress done gelangt nach erneutem Offen weiter als aktuell erledigt ins Narratorgedächtnis, weil nur Outcome-Notizen ausgefiltert werden. Neue Kampagne, gültiger Gegenstandstransfer, Zustandsprüfung und Neufalten ohne Fehler; eigener Sollassert rot. Gleiche Notizprojektion wie R1, kein Satzbau-/Synonymfix und keine Migration. #quests zeigt im selben Zustand die alte Outcome-Notiz (bereits offengelegter Leserrest). Kein Gesamt-GO. User23-Abschluss 606540fb: ursprüngliche GPT-Restprobe unverändert Rot auf 63c3aaf9, Grün auf 606540fb; 25 gezielte Tests grün. P2-R1-Rest behoben, technisches GO für R1/S14, kein weiterer Pflichtpatch. P3-Beobachtung: #quests kann bei korrekt abgeschlossenem RECOVER-Vertrag completed neben einer als open again projizierten Fortschrittsnotiz zeigen, weil die Gilde den Gegenstand übernommen hat; Status, einmalige Auszahlung und aktiver Narratorkontext bleiben korrekt. Bei späterer ohnehin beauftragter Leserpflege beachten, keine zusätzliche Fixrunde.
- **Aliase:** `INV:H-D01`
- **Historische Kennungen:** `141.QST.02`, `141.QST.05`, `141.QST.06`, `141.QST.07`, `141.QST.10`, `141.QST.12`, `S141.4.1.questgen`
- **Siehe:** [ENT-86](#ent-86), [QUEST-13](#quest-13), [ENT-111](#ent-111), [ENT-114](#ent-114), [QUEST-14](#quest-14), [ENT-340](#ent-340), [ENT-344](#ent-344), [ENT-350](#ent-350), [ENT-351](#ent-351), [ENT-365](#ent-365), [ENT-377](#ent-377), [ENT-384](#ent-384)
- **Belege:** [Kanon §6](../02_DESIGN_KANON.md#6-quests-und-gilde) · [Tagesboard .208](../recherche/ABNAHME_208_TAGESBOARD_UND_KAMPFAKTIONEN.md) · [Codebeleg C13](../recherche/AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/codebelege_ausgabe.md) · [Forschung D (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR.md) · [Nutzerentscheidung und GPT-Präzisierung N14](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n14) · [Forschung E (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md) · [Nutzerentscheidung und GPT-Präzisierung E-W3](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-w3) · [Nutzerentscheidung und GPT-Präzisierung E-B2](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-b2) · [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview und Featherless-Recherche](../recherche/AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-f) · [Dungeon-/Quest-Gegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_DUNGEONS_QUESTS_EREIGNISARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-dungeon-quest-review) · [Wirtschafts-/Gegenstands-/Progressionsgegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md) · [Nutzerentscheidungen S1–S15 (GR1)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6fcf20f64b041893060d10f097b3f44f10c5f305/avereth-engine/docs/BUILD_281_ETAPPEN.md#L1323) · [Bestätigte Nutzerentscheidungen E1–E3 und GPT-282-01–04 (01.12.2026)](../recherche/AVERETH_282_KONSOLIDIERTER_RESTABGLEICH_UND_PATCHPLAN.md#bestaetigte-nutzerentscheidungen-282) · [User23: unabhängiger Runreview, R1](../testrun_10b/user-20261202-141141-283/REVIEW.md) · [User23: Claude-Gegenreview](../testrun_10b/user-20261202-141141-283/CODEX_GEGENREVIEW.md) · [User23: Korrektur R1/S14](../testrun_10b/user-20261202-141141-283/KORREKTUR_R1_S14.md) · [User23: unabhängiger GPT-Gegenreview der Korrekturen 63c3aaf9](../testrun_10b/user-20261202-141141-283/KORREKTUR_R1_S14.md#gpt-gegenreview) · [User23: unabhängige GPT-Restabnahme 606540fb](../testrun_10b/user-20261202-141141-283/KORREKTUR_R1_S14.md#gpt-restabnahme)

<a name="quest-09"></a>

### QUEST-09 · Höhere Aufträge: Pflicht-/optionale/alternative Meilensteine, alternative Lösungswege

- **Umsetzung:** teilweise · **Entscheidung:** beschlossen – Nutzer (Forschung D, 30.11.2026) (N2/N3/N4/N7/N13: feste Zielbedingungen statt Schrittketten; kein Implementierungsauftrag) · **Forschung:** D
- **Besitzstand:** Vertreiben zählt (drive_off); Proven-Aufträge (.263); .281 (D1a, Etappe 12): Vertrag v2 mit REACH/RECOVER und Adaptern DEFEAT/CLEAR, Einrasten in Eventreihenfolge seit Annahme und nie hinter einem Halt, Statusübergänge im Reducer (Abschluss nur aus aktiv), optionale Teilstufe T1, R-A ohne Zuschlag je Baustein
- **Offener Rest:** FIND (Phase 1, D1b); BRING/HANDOVER/DEFEAT_ONE Phase 2; GUARD/LEARN und spezifische gewaltfreie Ergebnisse Phase 3; alternative Vollbedingungen; begrenzte Gegenstandsbelohnungen (QUEST-13/QUEST-01).
- **Beobachtung:** D1a: CLEAR-Beleg auf tatsächliche Etageninstanz und Eventposition beziehen, dauerhafte Gutschrift, Statusübergänge/Idempotenz, R1 und R5. D2: zyklusübergreifende Jagdkonflikte (stabile Zielbindung statt wechselnder slot.ref) fachlich präzisieren; Überlappungsregeln nicht ändern. DQ1: normale Verträge nicht wegen fremder Räumung unerfüllbar. D1a/D2: tatsächliche Identität und Menge bei TAKE/USE/HANDOVER, zugängliche Leiche, Anker-/Questbindung und Eigentum bei Handel/Verbrauch schützen; B15 und B13, kein Erfolg aus bloßer Prosa.
- **Bedingung:** Staffelung QUEST-01; Teilvergütung und XP mit E; keine Umsetzung beauftragt.
- **Leitplanke:** Keine starre Plotkette, keine Privatquest-Formalisierung, kein Questskriptinterpreter, keine zweite Zustandsbank oder Erzählbehauptung als Erfolg. Ziel, Anker und Frist nach Veröffentlichung unveränderlich; alle Ereignisse revisionssicher. Ergebnis muss dem Auftragstext entsprechen. Questtyp, volle Belohnung und eventuelle Teilstufe bei Veröffentlichung festlegen; kein dynamischer Bonus durch spätere Schwierigkeiten, kein Doppel-Abenteuer-XP.
- **Aliase:** `INV:H-D02`
- **Historische Kennungen:** `K20.K07`, `33.Q6`, `S141.5.zielbausteine`, `04.mem.questvarianten`, `141.QST.09`
- **Siehe:** [QUEST-01](#quest-01), [ENT-74](#ent-74), [ENT-75](#ent-75), [ENT-76](#ent-76), [ENT-78](#ent-78), [ENT-79](#ent-79), [ENT-80](#ent-80), [ENT-85](#ent-85), [ENT-86](#ent-86), [QUEST-02](#quest-02), [QUEST-03](#quest-03), [QUEST-13](#quest-13), [ENT-113](#ent-113), [ENT-114](#ent-114), [ENT-115](#ent-115), [ENT-348](#ent-348), [ENT-350](#ent-350), [ENT-351](#ent-351), [ENT-363](#ent-363)
- **Belege:** [141-Archiv §5](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0ebf4496f185a69ebac235a337ab9dd2e2b470c7/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md) · [33 Kandidaten Q6](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/834fcd33de0f5043becf981bb16d675a6cdf0f73/07_ROADMAP_NACH_10B_ENTWURF.md) · [E-Rang (Proven-Verträge)](../recherche/AVERETH_263_E_RANK_FACHENTSCHEIDUNGEN.md) · [Forschung D (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR.md) · [Nutzerentscheidung und GPT-Präzisierung N2](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n2) · [Nutzerentscheidung und GPT-Präzisierung N3](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n3) · [Nutzerentscheidung und GPT-Präzisierung N4](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n4) · [Nutzerentscheidung und GPT-Präzisierung N6](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n6) · [Nutzerentscheidung und GPT-Präzisierung N7](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n7) · [Nutzerentscheidung und GPT-Präzisierung N8](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n8) · [Nutzerentscheidung und GPT-Präzisierung N13](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n13) · [Nutzerentscheidung und GPT-Präzisierung N14](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n14) · [Prototyp, 38/38 laut Offline-Ausgabe](../recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR/prototyp/ausgabe.txt) · [Beschlossene Zielarchitektur und Abnahmegrenzen](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#architektur) · [Forschung D Beleg 06 (Registervorschlag)](../recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR/06_REGISTERVORSCHLAG.md) · [Forschung E (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md) · [Nutzerentscheidung und GPT-Präzisierung E-B1](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-b1) · [Nutzerentscheidung und GPT-Präzisierung E-B2](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-b2) · [Nutzerentscheidung und GPT-Präzisierung E-B3](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-b3) · [Dungeon-/Quest-Gegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_DUNGEONS_QUESTS_EREIGNISARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-dungeon-quest-review) · [Wirtschafts-/Gegenstands-/Progressionsgegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="quest-10"></a>

### QUEST-10 · Board mit Weltbezug: kausale Folgeaufträge, regionale Identität

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** beschlossen – Nutzer (Forschung D, 30.11.2026) (N10-B: örtliche Anliegen als optionale Folgeaufträge; kein Implementierungsauftrag) · **Forschung:** D
- **Offener Rest:** ID-gebundene kurze lokale Anliegen aus belegtem Wissen der zuständigen Gilde (auch glaubwürdig weitergegebene öffentliche Gerüchte) als optionale Eingabe für höchstens einen Folgeauftrag je Board; regionale Identität weiterentwickeln. Weiterhin bestehende Lage nach Aufgabe neu ausschreibbar, ohne Doppelvergütung.
- **Bedingung:** Phase 2 nach Zielbausteinen und geeignetem B-Wissenspfad.
- **Leitplanke:** Keine allwissende Gilde, kein privater Thread ohne Informationsquelle, keine Pflichtquote, kein Reroll bestehender Tagesboards oder rückwirkende Zieländerung. Bei variabler Einführungsquote kein zusätzlicher Pflichtplatz.
- **Aliase:** `INV:H-D06`, `HIS:IK-D05`
- **Historische Kennungen:** `141.QST.11`, `141.QST.13`
- **Siehe:** [QUEST-06](#quest-06), [ENT-82](#ent-82), [ENT-84](#ent-84), [WELT-05](#welt-05), [WELT-22](#welt-22), [QUEST-05](#quest-05), [QUEST-13](#quest-13)
- **Belege:** [Boardprüfung .208](../recherche/ABNAHME_208_TAGESBOARD_UND_KAMPFAKTIONEN.md) · [Bericht HIS §4 (IK-D05)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [Forschung D (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR.md) · [Nutzerentscheidung und GPT-Präzisierung N10](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n10) · [Nutzerentscheidung und GPT-Präzisierung N12](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n12) · [Forschung D Beleg 06 (Registervorschlag)](../recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR/06_REGISTERVORSCHLAG.md)

<a name="quest-11"></a>

### QUEST-11 · Living-Dungeon-Grundstruktur (System-Dungeon, Gate, Ebenen, Rangwarnung, sichere Rückwege)

- **Umsetzung:** umgesetzt · **Entscheidung:** beschlossen – Nutzer (User21/.277, 30.11.2026) (R2-04; umgesetzt in .277 (technisch abgenommen; GPT-Diffreview ausstehend)) · **Forschung:** –
- **Besitzstand:** Patch 8, .157, .190. .277 (K1.4): eine Eintrittsgruppe (entryGroup/entryCompany) für Torkarte, Torblick, OPEN/FULL, Gebührenangebot, Reiseoptionen, Eintrittsprüfung und Ankunft; Gezählte gehen mit hinein, außer „allein“.
- **Beobachtung:** User21 zeigt 1 statt 5; tatsächlicher Eintritt zulässig, Gegenprobe zeigt falsches OPEN bei Fremdbelegung 2. Fable Dungeon B1–B3/B5/R8 auf eddeb001 statisch gegengeprüft; Nutzer bestätigt ENT-346–ENT-349: erneute Begegnung mit vorhandenen Gegnern, Ablauf ohne Scheinsieg, konkrete Etageninstanz, Wegreihenfolge. DQ1/DQ2 (ENT-344/ENT-345): Fremdräumung lässt gewöhnliche Verträge bestehen, Return Stone persönlich mit sichtbarer Trennung. Vor persönlichem Dungeontest gezielt abnehmen; .280 läuft bereits laut Nutzer, Umfang erst mit deren tatsächlichem Stand abgleichen. Keine bestätigte Behebung. B1: bedingte Verwendung Return Stone muss persönliche Regel ENT-345 und tatsächliche Schritte/Halt erhalten; kein ungefragter Partytransport. .281 (Etappe 3 8ac9d9df): B1–B6, R7, R8, V2, V4 und V5 behoben: Etageninstanz (ENT-348), Überlebende (ENT-346), Ablauf ohne Scheinsieg (ENT-347), Wegreihenfolge mit Begegnung als Halt (ENT-349), Return Stone persönlich (ENT-345), Tor zählt beim Alleingehen nur Alaric; Gegenreview 1: Abgelaufene auch per enter abgewiesen. Entscheidungsbedarf R8 (Darstellung anwesender Altgegner beim erzwungenen Reset); GPT-Gegenreview 1 B.2 (E3-03/04, E8-04) für den Korrekturpatch nach .281.
- **Aliase:** `INV:H-D09`
- **Historische Kennungen:** `141.DUN.01`, `141.DUN.02`, `141.DUN.03`, `141.DUN.06`, `141.DUN.11`
- **Siehe:** [ENT-344](#ent-344), [ENT-345](#ent-345), [ENT-346](#ent-346), [ENT-347](#ent-347), [ENT-348](#ent-348), [ENT-349](#ent-349), [ENT-352](#ent-352), [ENT-353](#ent-353), [ENT-358](#ent-358)
- **Belege:** [Kanon §7](../02_DESIGN_KANON.md#7-dungeon-design-langfristig-verbindliche-videospielstruktur) · [User21 GPT-Erstreview](../testrun_10b/user-20261130-143042-276/REVIEW.md) · [User21 unabhängiger Gegenreview](../testrun_10b/user-20261130-143042-276/CODEX_GEGENREVIEW.md) · [Beschlossener .277-Zuschnitt, Auftrag vorbereitet](../testrun_10b/user-20261130-143042-276/PATCHENTSCHEIDUNG_277.md#pakete) · [Abnahme und Installation .277](../recherche/AVERETH_277_USER21_KORREKTUREN_ABNAHME_UND_INSTALLATION.md) · [Dungeon-/Quest-Gegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_DUNGEONS_QUESTS_EREIGNISARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-dungeon-quest-review) · [Wirtschafts-/Gegenstands-/Progressionsgegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="quest-12"></a>

### QUEST-12 · Persönliche Vorhaben: ausdrücklich gesetzte Ziele ohne Privatquest

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** beschlossen – Nutzer (Forschung D, 30.11.2026) (N5; Zielrichtung, keine Implementierungsfreigabe) · **Forschung:** D/G
- **Offener Rest:** Optional ein selbst gewähltes Ziel auf vorhandenen IDs/Mechanik, als Orientierung und ggf. Tatenbuch; Erkenntnis oder erreichte Lage ist Abschluss ohne Gildenabgabe.
- **Beobachtung:** Forschung G: Vorhaben auf Weltankern, Meistern und Legenden (G-28); angebotene Startvorhaben nicht beschlossen (G9-B).
- **Bedingung:** Später in Phase 3, nach Bewährung der Zielbausteine.
- **Leitplanke:** Keine automatische Anlage aus beiläufiger Absicht, NPC-Bitte oder Extractor; kein Geld, keine automatischen XP, kein Rangcredit, kein formaler Privatvertrag oder Arbeitsnachweis.
- **Siehe:** [QUEST-01](#quest-01), [PROG-08](#prog-08), [UI-I2](#ui-i2), [ENT-06](#ent-06), [ENT-77](#ent-77), [WELT-24](#welt-24), [PROG-16](#prog-16), [ENT-156](#ent-156)
- **Belege:** [Forschung D (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR.md) · [Forschung D Beleg 06 (Registervorschlag)](../recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR/06_REGISTERVORSCHLAG.md) · [Nutzerentscheidung und GPT-Präzisierung N5](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n5) · [Forschung G (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md) · [Bestätigte Forschung-G-Entscheidung](../recherche/AVERETH_276_FORSCHUNG_G_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#g9)

<a name="quest-13"></a>

### QUEST-13 · Vordefinierter Teilerfolg, Fehlschlag und Gildenbeförderung

- **Umsetzung:** umgesetzt · **Entscheidung:** beschlossen – Nutzer (Forschung D, 30.11.2026) (N3/N12/N14; Zielrichtung, keine Implementierungsfreigabe) · **Forschung:** D
- **Besitzstand:** .281 (Fachplan D Stufe D1a, Etappe 12 87016676; Gegenreview 2 Nr. 1/3/6/20): Teilstufe T1 bei Verträgen v2 vorab veröffentlicht, 50 % von Geld und Quest-XP, abgerundet und bei Veröffentlichung fixiert; Abrechnung nur auf ausdrückliche Wahl oder bei unmöglichem Vollziel durch autorisierte Abgabe der erreichten Teilstufe (quest.turn_in.partial, auch im HUD); Unmöglichkeit allein zahlt nie (N12); Aufgabe ohne Abrechnung; Beförderung nur bei vollem Ergebnis (N14); halbe Partyabrede auf den tatsächlich gezahlten Betrag; keine Gegenstandsbelohnung bei Teilabschluss.
- **Beobachtung:** Fremde Räumung allein ist bei gewöhnlichem Clear-Vertrag keine endgültige Unmöglichkeit; keine automatische Teilabrechnung. Wirklich unerfüllbare andere Vertragsziele bleiben nach N12 maßgeblich. .281: Optionaler Entwurf „Teilerfolg abrechnen“ (Fachplan D, P3) fehlt; Entscheidungsbedarf: Anspruch aus einer beim Austritt vestierten Hälfte-Abrede, wenn der Vertrag danach ohne Zahlung endet (Gegenreview 2 Nr. 1).
- **Bedingung:** Teilstufen weiterer Familien mit D1b–D3; natürliche Bewährung ausstehend.
- **Leitplanke:** Keine automatische Beendigung erreichbarer Vollziele, keine nachträgliche Teilstufe, keine Doppelzahlung oder wiederholte Vergütung abgegoltener Leistung. Kein anteiliges Rangpunktesystem. Vollständige Erfüllung nach bestehenden Regeln.
- **Siehe:** [QUEST-01](#quest-01), [QUEST-09](#quest-09), [QUEST-08](#quest-08), [PROG-01](#prog-01), [ENT-75](#ent-75), [ENT-84](#ent-84), [ENT-86](#ent-86), [ENT-113](#ent-113), [ENT-114](#ent-114), [PARTY-01](#party-01), [ENT-344](#ent-344)
- **Belege:** [Forschung D (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR.md) · [Forschung D Beleg 06 (Registervorschlag)](../recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR/06_REGISTERVORSCHLAG.md) · [Nutzerentscheidung und GPT-Präzisierung N3](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n3) · [Nutzerentscheidung und GPT-Präzisierung N12](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n12) · [Nutzerentscheidung und GPT-Präzisierung N14](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n14) · [Forschung E (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md) · [Nutzerentscheidung und GPT-Präzisierung E-B1](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-b1) · [Nutzerentscheidung und GPT-Präzisierung E-B2](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-b2) · [Forschung E Beleg 5](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/05_WIRTSCHAFT_UND_BELOHNUNGEN.md) · [Dungeon-/Quest-Gegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_DUNGEONS_QUESTS_EREIGNISARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-dungeon-quest-review) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="quest-14"></a>

### QUEST-14 · Questlevel einer Etagenräumung aus der Etage ableiten

- **Umsetzung:** teilweise · **Entscheidung:** beschlossen – Nutzer (Forschung E, 30.11.2026) (E-W3; Zielrichtung, keine Implementierungsfreigabe) · **Forschung:** E
- **Besitzstand:** .281 (E1-W3/W3-a, Etappe 6 a0982660): neue Räumungsverträge erhalten als Referenz die untere Grenze der festen Bossspanne der Ebene (living.js clearReference; ohne Bossspanne die Wächter- oder Dienerspanne), die Generatorzahl kommt ins audit; Spannen aus dungeon.established bzw. derselben Ableitung; auf einer F-Ebene 5/standard; Lohn, Jagden, gebuchte Verträge und Brettprompt unverändert.
- **Offener Rest:** Questtyp je Ebene aus belegter Schwierigkeit: das Feld floors[n].reference.qtype fehlt in Inhalt und establishEvents (E2), daher derzeit immer standard.
- **Beobachtung:** Natürliche F1-Räumungsaufträge 50–180 cp und stark variierende XP; keine kontrollierte Vergleichbarkeit. Fable R3: E1/W3-a feste Etagenreferenz und plausible flexible Vergütung; Jagden getrennt kalibrieren, keine starre allgemeine Lohnkappe beschlossen. .281: Entscheidungsbedarf: Eine Ebene ohne Bossslot erhält trotzdem die Bossgrenze (F: 5 statt Wächtergrenze 4). Jagden in Dungeons (Spannenregel, Lohnkappe) nicht beauftragt.
- **Bedingung:** Typ mit dem E2-Etagenprofil (zurückgestellt, Auftrag .281 §2).
- **Leitplanke:** Keine Hidden-Slot-/Boss-Spoiler, keine Änderung früher gebuchter Verträge oder XP-Formel; gleiche Etage nicht willkürlich verschieden bewerten.
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `src/v4/guild.js:567–589 questXp` · `src/v4/living.js spansFor`
- **Siehe:** [QUEST-08](#quest-08), [QUEST-04](#quest-04), [PROG-01](#prog-01), [ENT-111](#ent-111)
- **Belege:** [Forschung E (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md) · [Forschung E Registerpflegevorschlag (Reviewer)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/08_REGISTER_PFLEGEVORSCHLAG.md) · [Forschung E Beleg 5](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/05_WIRTSCHAFT_UND_BELOHNUNGEN.md) · [Forschung E Beleg 6](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/06_NATUERLICHE_BELEGE.md) · [Nutzerentscheidung und GPT-Präzisierung E-W3](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-w3) · [GPT-Präzisierungen und Abnahmegrenzen](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#gegenreview) · [Dungeon-/Quest-Gegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_DUNGEONS_QUESTS_EREIGNISARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-dungeon-quest-review) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="quest-15"></a>

### QUEST-15 · Bergungsverträge: erzählter Fund außerhalb des Suchgebiets oder als Kopie des reservierten Gegenstands

- **Umsetzung:** teilweise · **Entscheidung:** beschlossen – Nutzer (Auftrag „Designvereinfachungen, nutzerorientierter OpenRouter-Naturtest und experimentelle Weiterentwicklung“, 10.12.2026; D4) (ENT-431 (D4, Variante C mit Nutzerpräzisierung); umgesetzt nur im Experimentstand, keine Produktübernahme. Zuvor Reviewer-Vorschlag aus dem Mechanik-Naturtest.) · **Forschung:** D
- **Besitzstand:** Nur Experimentstand `experiment/287-architecture-simplification`, nicht im regulären Stand A0 `851f6278` (D4 `74c12d66`/`7d7046c7`, N2-06 in N2 `65d26460`, empfohlener Stand N8 `b7dc9559`): Story-Funde eines Quest-Ankers ohne Suchgebietsprüfung; Bindeweg `held` (`recovery.js`); `object.new` mit `for_quest` bindet die reservierte Identität statt einer Kopie; REACH fällt aus dem vollen Ziel eines Bergungsauftrags; sein eigener TAKE eines Behälters, in dem die Antwort den Gegenstand zeigt, zählt als Zugriff (N2-06).
- **Offener Rest:** Übernahme in einen regulären Stand (nicht beschlossen; A0 `851f6278` unverändert); Übergabe am Schalter (QUEST-16), gekaufter Gegenstand (QUEST-17), Bindung eines aufgehobenen Gegenstands (QUEST-18). Seit N9-04 (ENT-442, `670d8bfb`) bieten neue Gildenbretter keine Bergungsaufträge an; Mechanik, Code und Tests bleiben, bestehende Aufträge unverändert. Wiederaufnahme auf Grundlage von D4, E2 und E6.
- **Beobachtung:** Mechanik-Naturtest: häufigste wiederkehrende Blockade (`reserved_quest_object`): 15 Befunde auf K8–K15 in M3-R-32061, M3-R-32061-T1 und M4-G-31012, dazu M1-G-31012, M3-M-32045 und M3-M-32051. Der Fund liegt in einem Nachbarort (Hütte, Hof, Lichtung) oder ist eine Kopie; die Abgabe scheitert mit „has not been found“. Einmal wurde die Kopie als Besitz gebucht (M4-G-31012 #8). Fortschreibung 11.12.2026: Durch ENT-431 (D4) entschieden und im Experimentstand umgesetzt. Nutzertest: Fund anderswo gebunden (N3-W-42004 #78/#79), Funde am Verlustort ohne REACH abgegeben (N4-M-42009, P3-R-43002-N8-T3 #74–#77, 60 Gold einmal); keine bloße Erwähnung als Fund, keine Kopie, keine doppelte Auszahlung.
- **Leitplanke:** Keine neue Mikrogeografie ohne Nutzerentscheidung (ENT-409).
- **Siehe:** [QUEST-01](#quest-01), [ENT-409](#ent-409), [ENT-431](#ent-431), [ENT-119](#ent-119), [QUEST-16](#quest-16), [QUEST-17](#quest-17), [QUEST-18](#quest-18), [ENT-442](#ent-442)
- **Belege:** [Mechanik-Naturtest, Abschlussbericht](../recherche/AVERETH_MECHANIK_NATURTEST_UND_OPTIMIERUNG.md) · [Mechanik-Naturtest, Änderungsindex (Nicht umgesetzt)](../recherche/AVERETH_MECHANIK_NATURTEST_AENDERUNGSINDEX.md) · [Nutzerentscheidungen D1–D7](../recherche/AVERETH_NUTZERTEST_D1_D7_ENTSCHEIDUNGEN.md) · [Nutzertest, Abschlussbericht](../recherche/AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md) · [N9 Abschlusskorrektur](../recherche/AVERETH_N9_ABSCHLUSSKORREKTUR.md)

<a name="quest-16"></a>

### QUEST-16 · Übergabe des Auftragsgegenstands an den Schreiber am Schalter (GIVE-DESK)

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** beschlossen – Nutzer (Nutzerentscheidungen E1–E6 nach dem GPT-Gegenreview, 11.12.2026) (ENT-436 (E2 A); beschlossen, nicht implementiert.) · **Forschung:** D
- **Offener Rest:** Varianten: (A) Die Übergabe an den Schreiber am Schalter ist die Abgabe. (B) Die Engine bucht sie nicht als Geschenk und nennt den Weg zur Abgabe. (C) Die Abgabe zählt auch einen Gegenstand, den der Schreiber von ihm erhalten hat.
- **Beobachtung:** Nutzertest 11.12.2026: „*i hand it over*“ wurde zum Geschenk an den Schreiber; danach war die Abgabe „not in his hands“ und der Auftrag praktisch unerfüllbar (P3-R-43002 #23/#24 und P3-M-43003 #32 auf N7; früher M3-R-32061-T1 #12). D4 (ENT-431) lässt die Frage ausdrücklich offen.
- **Bedingung:** Umsetzung bewusst zurückgestellt (Auftrag N9, 11.12.2026): nicht Voraussetzung für den persönlichen Usertest auf N9; Aufnahme erst nach dem Usertest und der Nutzerentscheidung.
- **Leitplanke:** Keine doppelte Abgabe oder Auszahlung; der Auftragsgegenstand bleibt eindeutig (ENT-431).
- **Siehe:** [ENT-431](#ent-431), [QUEST-15](#quest-15), [QUEST-08](#quest-08), [ENT-379](#ent-379), [ENT-436](#ent-436)
- **Belege:** [Nutzertest, Abschlussbericht](../recherche/AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md) · [Nutzerentscheidungen D1–D7](../recherche/AVERETH_NUTZERTEST_D1_D7_ENTSCHEIDUNGEN.md) · [Nutzertest, Änderungsindex](../recherche/AVERETH_NUTZERTEST_AENDERUNGSINDEX.md) · [Archiv Nutzertest](../testrun_10b/openrouter-20261211-nutzertest/README.md) · [Nutzertest, GPT-Gegenreview und E1–E6 (§17)](../recherche/AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md) · [N9 Abschlusskorrektur](../recherche/AVERETH_N9_ABSCHLUSSKORREKTUR.md)

<a name="quest-17"></a>

### QUEST-17 · Gekaufter Bergungsgegenstand (Rückkauf beim Hehler) als Fund über Besitz

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** beschlossen – Nutzer (Nutzerentscheidungen E1–E6 nach dem GPT-Gegenreview, 11.12.2026) (ENT-440 (E6 B); beschlossen, nicht implementiert.) · **Forschung:** D
- **Offener Rest:** Frage: Bindet ein gekaufter Gegenstand mit dem Namen des Auftragsgegenstands über Besitz an den Auftrag?
- **Beobachtung:** Nutzertest 11.12.2026: D4 bindet nur Funde, nie Gekauftes (Schutzfall „gekauftes Siegel“ in `tests/v4/d4_recovery.test.js`). Ein natürlicher Fall ist im Bericht nicht verzeichnet.
- **Bedingung:** Umsetzung bewusst zurückgestellt (Auftrag N9, 11.12.2026): nicht Voraussetzung für den persönlichen Usertest auf N9; Aufnahme erst nach dem Usertest und der Nutzerentscheidung.
- **Leitplanke:** Nie Schein, nie doppelt, keine Kopie (ENT-431).
- **Siehe:** [ENT-431](#ent-431), [QUEST-15](#quest-15), [QUEST-16](#quest-16), [ENT-440](#ent-440)
- **Belege:** [Nutzertest, Abschlussbericht](../recherche/AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md) · [Nutzerentscheidungen D1–D7](../recherche/AVERETH_NUTZERTEST_D1_D7_ENTSCHEIDUNGEN.md) · [Nutzertest, Änderungsindex](../recherche/AVERETH_NUTZERTEST_AENDERUNGSINDEX.md) · [Nutzertest, GPT-Gegenreview und E1–E6 (§17)](../recherche/AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md) · [N9 Abschlusskorrektur](../recherche/AVERETH_N9_ABSCHLUSSKORREKTUR.md)

<a name="quest-18"></a>

### QUEST-18 · Bindung eines aufgehobenen Auftragsgegenstands (Variante von N2-06)

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** zurückgestellt – Nutzer (Auftrag „Gezielter Abschlusskorrekturpatch N9 vor persönlichem Usertest“, 11.12.2026) (ENT-441: nicht Teil der Abschlusskorrektur N9.) · **Forschung:** D
- **Offener Rest:** Ursache laut Bericht: Die Firewall verwarf den Extraktorbericht als `pc_inventory`; `foundInTake` verlangt `for_quest`, der Bericht trug `anchor`; `namesThing` verlangt das Wort im Namen.
- **Beobachtung:** Nutzertest 11.12.2026 (nach dem Einfrieren von N8): P3-R-43002-N8-T1 #49 – ein Kompass wurde aufgehoben, aber nicht an den Auftrag gebunden; der Auftrag war nicht abgebbar. Der Kernfall N2-06 (Fund in einem selbst genommenen Bündel, N1-G-41004-T1 #9) ist im Experimentstand behoben. Mit dem Kartenverfall (HANDEL-17) eine der zwei wiederkehrenden Fehlerfamilien auf N8.
- **Bedingung:** Umsetzung bewusst zurückgestellt (Auftrag N9, 11.12.2026): nicht Voraussetzung für den persönlichen Usertest auf N9; Aufnahme erst nach dem Usertest und der Nutzerentscheidung.
- **Leitplanke:** Bloße Erwähnung ist kein Fund; keine Kopie (ENT-431).
- **Siehe:** [ENT-431](#ent-431), [QUEST-15](#quest-15), [ENT-441](#ent-441)
- **Belege:** [Nutzertest, Abschlussbericht](../recherche/AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md) · [Nutzertest, Änderungsindex](../recherche/AVERETH_NUTZERTEST_AENDERUNGSINDEX.md) · [Archiv Nutzertest](../testrun_10b/openrouter-20261211-nutzertest/README.md) · [N9 Abschlusskorrektur](../recherche/AVERETH_N9_ABSCHLUSSKORREKTUR.md)

## HANDEL – Handel und Zahlungen

<a name="handel-01"></a>

### HANDEL-01 · Engine-Shops mit Katalog als Alternativentwurf; Standardsortiment

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** zurückgestellt – Kanon (Kanon §2: separat zu entscheidender Alternativentwurf) · **Forschung:** E
- **Offener Rest:** Designfragen D1–D6 des Fachplans; Alternativentwurf mit sechs offenen Designentscheidungen; Lootankauf, endliche Lager
- **Beobachtung:** Wirtschaftsreview: keine Engine-Shop-Neuarchitektur als Antwort auf Angebots-/Bestandsfehler; bestehende Ablehnung/Status unverändert.
- **Bedingung:** ausdrücklich zurückgestellt (Review .207, Kanon §2); belegte Handelsreibung
- **Leitplanke:** nie als Fallback für ungültige Belege (ENT-36); kein Fallback für ungültige Extraktion, keine zwei Preisquellen
- **Einwand:** Sol (Gegenreview 04.11.): Engine-Shops sind kein Stabilitätszwang, nur bei tatsächlich störender Handelsreibung
- **Quellenhinweise aus Bericht D:** Q1, Board-/Offer-Plan B, U08 Z11
- **Aliase:** `INV:H-E08`, `REG:HANDEL-01`, `HIS:IK-E10`
- **Historische Kennungen:** `33.Q1`, `141.NPC.03`, `141.NPC.04`, `KAN.shop`, `04.mem.shops`, `Z08.3`, `R200.sortiment`, `R200.betrieb`, `FPSHOP.lager`, `FPSHOP.ankauf`, `FPSHOP.6entsch`, `FPBOARD.B`, `FPFIN.ankauf`
- **Siehe:** [ENT-36](#ent-36), [HANDEL-06](#handel-06), [ENT-368](#ent-368)
- **Belege:** [Fachplan Engine-Shops](../patch_plans_10b/FACHPLAN_ENGINE_SHOPS.md) · [Kanon §2](../02_DESIGN_KANON.md#2-zuständigkeiten-von-llm-und-engine) · [Bericht D §3 (HANDEL-01)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#34-quests-handel-planung) · [Bericht HIS §4 (IK-E10)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [33 Kandidaten §5 (Sol)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/834fcd33de0f5043becf981bb16d675a6cdf0f73/07_ROADMAP_NACH_10B_ENTWURF.md#5-sol-gegenreview-und-empfohlene-priorisierung) · [Wirtschafts-/Gegenstands-/Progressionsgegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression)

<a name="handel-02"></a>

### HANDEL-02 · Bekannte Boards und Angebote ohne erneute Erzählung

- **Umsetzung:** teilweise · **Entscheidung:** beschlossen – Nutzer (Dopplung tolerieren (ENT-50)) · **Forschung:** F
- **Besitzstand:** strukturiertes Board im HUD, native Annahme/Handelsaktionen
- **Offener Rest:** erneutes Lesen ohne Erzählung; shop.read (Paket B)
- **Beobachtung:** User24 (.283): Fest bepreiste Bäder werden als Angebot angezeigt, haben aber im Panel keine wählbare Position. Der Hinweis fordert dennoch eine Auswahl. Freitextzahlung korrekt; UI-Befund mit den Originaldaten im Browser reproduziert.
- **Quellenhinweise aus Bericht D:** Q2, K01, Board-Plan A
- **Aliase:** `REG:HANDEL-02`, `HIS:IK-F05`
- **Historische Kennungen:** `33.Q2`, `S141.6.shopfast`, `K20.K01`, `141.PRF.03`, `FPBOARD.A`, `SU0611.board`
- **Siehe:** [ENT-50](#ent-50), [TECH-15](#tech-15)
- **Belege:** [Bericht D §3 (HANDEL-02)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#34-quests-handel-planung) · [Bericht HIS §4 (IK-F05)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [User24: bestehendes Angebot im Handels-Tab](../testrun_10b/user-20261202-204327-283/REVIEW.md)

<a name="handel-03"></a>

### HANDEL-03 · Kleinzahlungen ohne zweite Bestätigung, Ausgabengrenze, Standardtavernen

- **Umsetzung:** teilweise · **Entscheidung:** gewünscht – Nutzer (Richtung bestätigt (Analyse .200 §9); Grenzen offen) · **Forschung:** F
- **Besitzstand:** #pay-Karte, Handels-HUD, Bett 24 h; Handels-HUD, gebundene Annahme, #pay-Karte
- **Offener Rest:** Kleinzahlung ohne Kartenbestätigung, #buy
- **Beobachtung:** Fable Wirtschaftsreview B2/B3/U1/U2/U4: Beträge exakt lesen, freie Zahlungskarte #pay unverändert, echte Löhne/Übergaben nicht als Verkauf behandeln. Keine Kleinzahlungsausnahme neu beschlossen.
- **Spielerwunsch:** User08, User12
- **Quellenhinweise aus Bericht D:** .200-Zielbild §3, A200 §4/§9
- **Aliase:** `INV:H-E09`, `REG:HANDEL-03`
- **Historische Kennungen:** `04.handel`
- **Siehe:** [HANDEL-07](#handel-07), [ENT-359](#ent-359), [ENT-361](#ent-361), [ENT-365](#ent-365)
- **Belege:** [Handels-HUD .207](../recherche/ABNAHME_207_HANDELS_HUD.md) · [Kanon §2 #pay](../02_DESIGN_KANON.md#2-zuständigkeiten-von-llm-und-engine) · [Bericht D §3 (HANDEL-03)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#34-quests-handel-planung) · [Wirtschafts-/Gegenstands-/Progressionsgegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression)

<a name="handel-04"></a>

### HANDEL-04 · Erstgebot direkt verbindlich; eine Preisquelle und Preistransparenz

- **Umsetzung:** teilweise · **Entscheidung:** gewünscht – Nutzer (Spielerfeedback) · **Forschung:** F/D
- **Besitzstand:** .282 (K6 95dfdb09, Gegenreview; S13/GPT-282-03): ein Angebot bindet je Begegnung – keine Preiserhöhung offener Positionen durch denselben Verkäufer in derselben Begegnung (auch nicht nach Rast in fortlaufender Anwesenheit), Senkung möglich, spätere Begegnung darf neu bepreisen. OR282-C01: die Antwort des Verkäufers auf seine eigene offene Kaufanfrage eines anderen Loses (trade.js purchaseLines) ist eine eigene Position, weder Neubepreisung noch Preisschutzfall der stehenden; jede andere Meldung derselben Position behält S13. (Produkt 825860c6; unabhängiger GPT-Gegenreview §15 bestätigt, OR282-Restabschluss §17 auf 8e94fc35) OR282-C01-Rest (8e94fc35, nach GPT §15.2): die Antwort auf seine Bestellung, die eine stehende Dienstleistungsposition umfasst, trägt deren Leistungsart, wo sie selbst keine nennt (bezahltes Bett im Zustand). Unabhängige Restabnahme §17: Originalpaket einmal 4 cp, service.granted lodging, bezahlte Unterkunft mit Kaufbezug nach Fold, sichere Rast; eigenständiger Schlaf ohne weitere Zahlung. Keine allgemeine Sperre einer weiteren Nacht.
- **Offener Rest:** Erstgebot als einzige Preisquelle über Begegnungen hinweg und Preistransparenz nicht gebaut; ein Paket ohne vorherige Bestellung fällt unter den Preis der stehenden Position (OR282-C01-Grenze)
- **Beobachtung:** Verkaufspreise stark variabel (historisch etwa ×1,6 bis ×32 des Richtwerts); Richtwerttransparenz als mögliche Richtung, keine Preisdeckel- oder Buchungssperre beschlossen. Flexible tatsächliche Preise und Zustimmung bleiben. Wirtschaftsreview B2/S5: gemeinsamer Münzleser unterstützt exakt darstellbare Bruchteile/Tausender; einheitlicher verbindlicher Preis, keine stillen Rundungen. S13-B (ENT-376) ist verbindliche Teilentscheidung zur Angebotsgültigkeit innerhalb einer Begegnung; weitergehende Transparenz/Erstgebotsgestaltung nicht automatisch beschlossen. GPT-282-03/ENT-383: eine neue persönliche Entwicklungsmöglichkeit setzt verbindliche Angebote nicht zurück.
- **Spielerwunsch:** User12
- **Quellenhinweise aus Bericht D:** U12 Z23–37, R263
- **Aliase:** `REG:HANDEL-04`
- **Siehe:** [ENT-109](#ent-109), [ENT-112](#ent-112), [HANDEL-09](#handel-09), [ENT-354](#ent-354), [ENT-359](#ent-359), [ENT-360](#ent-360), [ENT-376](#ent-376), [ENT-383](#ent-383)
- **Belege:** [Bericht D §3 (HANDEL-04)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#34-quests-handel-planung) · [Forschung E (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md) · [Nutzerentscheidung und GPT-Präzisierung E-W1](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-w1) · [Nutzerentscheidung und GPT-Präzisierung E-W4](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-w4) · [Forschung E Beleg 5](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/05_WIRTSCHAFT_UND_BELOHNUNGEN.md) · [Wirtschafts-/Gegenstands-/Progressionsgegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression) · [Nutzerentscheidungen S1–S15 (GR1)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6fcf20f64b041893060d10f097b3f44f10c5f305/avereth-engine/docs/BUILD_281_ETAPPEN.md#L1323) · [Bestätigte Nutzerentscheidungen E1–E3 und GPT-282-01–04 (01.12.2026)](../recherche/AVERETH_282_KONSOLIDIERTER_RESTABGLEICH_UND_PATCHPLAN.md#bestaetigte-nutzerentscheidungen-282) · [Abnahme .282 §3 (Stand der Nutzerentscheidungen)](../recherche/AVERETH_282_KONSOLIDIERTE_KORREKTUREN_ABNAHME_UND_INSTALLATION.md#3-stand-der-nutzerentscheidungen) · [Serienbericht .282 §14 (OR282-Korrektur)](../recherche/AVERETH_282_NATUERLICHE_OPENROUTER_SPIELTESTSERIE.md#14-eigene-neubewertung-und-gezielte-korrektur-or282-claude) · [Serienbericht .282 §16 (C01-Restkorrektur)](../recherche/AVERETH_282_NATUERLICHE_OPENROUTER_SPIELTESTSERIE.md#16-restkorrektur-c01-nach-dem-gpt-codegegenreview-claude) · [Unabhängiger OR282-Codegegenreview und Abschluss (§15–§17)](../recherche/AVERETH_282_NATUERLICHE_OPENROUTER_SPIELTESTSERIE.md#17-unabhängige-gpt-restabnahme-c01)

<a name="handel-05"></a>

### HANDEL-05 · Mengenwahl: frei gemischte Mengen, Stapel, Teilmengen, Rest eines Angebots, Warenkorb über Angebote

- **Umsetzung:** teilweise · **Entscheidung:** vorgeschlagen – Fachplan Handels-HUD .207 (P2-UX) · **Forschung:** A
- **Besitzstand:** Mengenwähler im Handels-HUD .207; .281 (Etappe 5, ENT-354/360): Zeilenstatus je Position (settled, sold), Teilkauf und Neubepreisung lassen übrige Positionen und den Rest bestehen, genannte Menge vor Muster, bestätigter Vorrat an der Buchungsgrenze; Gegenreview 2 Nr. 19: Katalog zeigt nach Teilkauf den Rest
- **Offener Rest:** Verhandeln übernimmt HUD-Teilmengen nicht; Warenkorb über mehrere Angebote; Stapelanzeige (B14, ENT-366).
- **Beobachtung:** Wirtschaftsreview B3–B5/B16/U3/U4/U6: WP1-B und gemeinsame Handelsgrenze beschlossen. Unabhängige Positionen/echte Pakete trennen, Restbestand und Repricing, explizite Mengen/Preisgrenzen und bestätigten Vorrat schützen. B14 zunächst Gruppenanzeige, Identitäten/Ansprüche erhalten; I2 persönliche Gegenpartei. Kein automatischer Ablauf nach beliebiger Frist. Kurzfristiges Stabilisierungspaket nach .280-Abgleich, keine bestätigte Behebung. .281: GPT-Gegenreview 1 E5-03/07/08 (Positionswahl über spätere Verkäufe, Rest bei unverändertem Preis mit neuer Zeile) für den Korrekturpatch nach .281. S13-B (ENT-376) klärt Angebotsdauer: spätere Begegnung erlaubt neues Angebot, innerhalb der Begegnung verbindlich; Teilmengen und tatsächlich gebundener Preis erhalten. GPT-282-03/ENT-383: Neubepreisung nur bei echter späterer Begegnung bzw. wirksam ausgehandelt, nicht durch neue Ankerspanne.
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `src/ui_trade.js:49`
- **Quellenhinweise aus Bericht D:** Handels-HUD-Plan, U08H §6.2, GPT-04
- **Aliase:** `REG:HANDEL-05`
- **Historische Kennungen:** `FP207.mengen`, `FP207.verhandeln`
- **Siehe:** [ENT-354](#ent-354), [ENT-355](#ent-355), [ENT-360](#ent-360), [ENT-361](#ent-361), [ENT-366](#ent-366), [ENT-376](#ent-376), [ENT-383](#ent-383)
- **Belege:** [Bericht D §3 (HANDEL-05)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#34-quests-handel-planung) · [Wirtschafts-/Gegenstands-/Progressionsgegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md) · [Nutzerentscheidungen S1–S15 (GR1)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6fcf20f64b041893060d10f097b3f44f10c5f305/avereth-engine/docs/BUILD_281_ETAPPEN.md#L1323) · [Bestätigte Nutzerentscheidungen E1–E3 und GPT-282-01–04 (01.12.2026)](../recherche/AVERETH_282_KONSOLIDIERTER_RESTABGLEICH_UND_PATCHPLAN.md#bestaetigte-nutzerentscheidungen-282) · [OR282: Paketbestellung/Unterkunft abgeschlossen, HUD-Dienste mit Menge > 1 bleiben gesonderter Komfortpunkt](../recherche/AVERETH_282_NATUERLICHE_OPENROUTER_SPIELTESTSERIE.md#17-unabhängige-gpt-restabnahme-c01)

<a name="handel-06"></a>

### HANDEL-06 · Engine-Ankauf für Standardloot; native Kaufkarte

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** zurückgestellt – Fachplan (Finanz) („später gesondert“) · **Forschung:** F
- **Quellenhinweise aus Bericht D:** Finanzplan „Später“
- **Aliase:** `REG:HANDEL-06`
- **Siehe:** [HANDEL-01](#handel-01)
- **Belege:** [Bericht D §3 (HANDEL-06)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#34-quests-handel-planung)

<a name="handel-07"></a>

### HANDEL-07 · Preis-/Planner-Belegpaket P1a–e/P1g, Rabattsperre mit geprüftem Betrag, pay ohne Verbliste (E-2), Schlaf nur mit Buchung (E-4)

- **Umsetzung:** teilweise · **Entscheidung:** zurückgestellt – Nutzer (Stabilisierung .185: Z4/Z5 bewusst zurückgestellt; E-2 „nur bedingt ja“) · **Forschung:** F
- **Besitzstand:** P1f: begrenzte Reparaturanweisung nach leerer Planner-Antwort (.187) OR282-A01/B01: kanonische Registrierungsgebühr aus seinen Worten: der eigene Zweck des Befehls darf direkt hinter dem Geld stehen, die Empfängerquote wird auch außerhalb des Geldsatzes in derselben Nachricht gesucht; Frage, fremdes Zitat, falscher Betrag zahlen weiter nichts. (Produkt 825860c6; unabhängiger GPT-Gegenreview §15 bestätigt, OR282-Restabschluss §17 auf 8e94fc35)
- **Offener Rest:** Belegpaket; Rabattsperre fällt heute durch übereinstimmendes agreed_cp; Status P1a–e/P1g und P9 nach .183 nicht dokumentiert
- **Beobachtung:** Wirtschaftsreview B2–B5/B16/U1–U4/U6: typisierte + konkrete Evidenz, ausdrückliche Preisgrenze nicht verlieren, Anrede/Rabattkommentar nur eng korrigieren. Erfundene oder doppelte Zahlungen, unbestätigte Preisänderungen weiterhin ablehnen. Keine neue Wortliste oder pauschale Felderfreigabe. .281 (Etappe 5): U4 behoben (dreiwertige Preisgrenzenevidenz; eine unbelegte Grenze ist keine Vorabzustimmung und nie any_price; Untergrenze beim Verkauf); exakter Münzleser (ENT-359).
- **Bedingung:** nur bei Handelsreibung in User21
- **Abweichende Einstufung der Quellberichte:** INV „ungeklärt“, HIS „zurückgestellt, nicht umgesetzt“. Quelle REVIEW_STABILIZATION_185 („bewusst zurückgestellten Z4/Z5“) und unveränderter Code (trade.js:123–124): Entscheidung zurückgestellt; da P1f als Reparaturanweisung in .187 umgesetzt ist, Umsetzung „teilweise“.
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `src/v4/trade.js:123–124`
- **Aliase:** `INV:H-E10`, `HIS:IK-E11`
- **Historische Kennungen:** `S2111.p1`, `ROPUS.P1`, `R251.P9`
- **Siehe:** [ENT-354](#ent-354), [ENT-359](#ent-359), [ENT-360](#ent-360), [ENT-361](#ent-361), [ENT-365](#ent-365)
- **Belege:** [Review Stabilisierung .185](../patch_plans_10b/REVIEW_STABILIZATION_185_PRODUKTDIFF_GPT.md) · [Opus-Gegenreview §5.3](../recherche/ARCHITEKTUR_GEGENREVIEW_10B_OPUS55.md) · [Opus §5.3](../recherche/ARCHITEKTUR_GEGENREVIEW_10B_OPUS55.md) · [Payment .183](../recherche/PAYMENT_TIEFENANALYSE_183.md) · [Bericht HIS §4 (IK-E11)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [Wirtschafts-/Gegenstands-/Progressionsgegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md) · [Serienbericht .282 §14 (OR282-Korrektur)](../recherche/AVERETH_282_NATUERLICHE_OPENROUTER_SPIELTESTSERIE.md#14-eigene-neubewertung-und-gezielte-korrektur-or282-claude) · [Unabhängiger OR282-Codegegenreview und Abschluss (§15–§17)](../recherche/AVERETH_282_NATUERLICHE_OPENROUTER_SPIELTESTSERIE.md#17-unabhängige-gpt-restabnahme-c01)

<a name="handel-08"></a>

### HANDEL-08 · Handwerk/Crafting aus Trophäen und Materialien

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** beschlossen – Nutzer (Forschung G, 30.11.2026) (G6-B Zielrichtung, konkrete Mechanik nicht freigegeben) · **Forschung:** E/G
- **Offener Rest:** nur als spätere Erweiterung erwähnt, kein Fachplan W6 als langfristige Wirtschaftsrichtung: Materialien/Trophäen später für glaubwürdige freiwillige Anfertigung/Dienste. Keine konkrete Craftingmechanik freigegeben. Freiwillige Anfertigung mit Materialverbrauch, Preis, Zeit und Übergabe; keine Grindvorgabe.
- **Beobachtung:** Forschung G: freiwillige Anfertigung bei Handwerkern bestätigt (G6-B); G05: Material je Räumung 8–55 cp, zwei bis drei Räumungen je Stück lediglich Simulationshypothese, keine Grindvorgabe; Trophäen-Unikate über PROG-15. G §5: vor Crafting/Anfertigung gemeinsame Ausrüstungsprofil- und Bestandspfade E1 prüfen; Herkunft und echte Materialmengen erhalten.
- **Bedingung:** Eigene Fachplanung G/E nach tatsächlicher Kaufkraft; keine verpflichtende Geldsenke.
- **Aliase:** `INV:H-E12`
- **Historische Kennungen:** `FPBOSS.handwerk`
- **Siehe:** [ENT-109](#ent-109), [HANDEL-09](#handel-09), [PROG-15](#prog-15), [ENT-153](#ent-153)
- **Belege:** [Bossloot §8](../patch_plans_10b/FACHPLAN_BOSSLOOT_BESONDERE_BELOHNUNGEN.md) · [Forschung E (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md) · [Nutzerentscheidung und GPT-Präzisierung E-W1](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-w1) · [Forschung E Beleg 5](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/05_WIRTSCHAFT_UND_BELOHNUNGEN.md) · [Forschung G (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md) · [Forschung G Prototyp G05](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN/ausgaben/g05_materialfluss.json) · [Bestätigte Forschung-G-Entscheidung](../recherche/AVERETH_276_FORSCHUNG_G_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#g6) · [Wirtschafts-/Gegenstands-/Progressionsgegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression)

<a name="handel-09"></a>

### HANDEL-09 · Wirtschaftsrahmen D+: einheitlicher Rangfaktor, Sortiment nach Ort, seltene Spitzenstücke, freiwillige Senken

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** beschlossen – Nutzer (Forschung E, 30.11.2026) (E-W1/E-W4; Zielrichtung, keine Implementierungsfreigabe) · **Forschung:** E/G
- **Offener Rest:** W1/W2/W4/W5/W6: konsistente Rangrichtwerte, ortsabhängiges Sortiment, glaubwürdig seltene Spitzenware, freiwillige Dienste/Lernen/Anfertigung/Zugang und Materialverwendung; etwa ×2,5 als Orientierung bis B.
- **Beobachtung:** Wirtschaftsrechnung setzt Verkauf und theoretische Beuteteilung voraus; kein Nachweis verfügbarer Münzen. Forschung G: Spezialisten als Inhalt (G-17), seltene Materialklassen aus Weltankern (G-25).
- **Bedingung:** Vor D-Freigabe Wirtschaftsfachplan auf Basis natürlicher E-Kaufkraft; W6 mit G, weitere Belohnungen mit D/E; A/S gesondert.
- **Leitplanke:** Kein Pflicht-Engine-Shop, globale Marktverwaltung, Preisdeckel, Zwangssenken oder Scaling am PC-Vermögen. Keine rückwirkenden Preis-/Materialänderungen, außergewöhnliche tatsächliche Ware darf verkauft werden. Einzelwerte nach Herkunft, Seltenheit und Verwendung.
- **Siehe:** [HANDEL-01](#handel-01), [HANDEL-04](#handel-04), [HANDEL-08](#handel-08), [PROG-02](#prog-02), [PROG-12](#prog-12), [PROG-13](#prog-13), [ENT-109](#ent-109), [ENT-112](#ent-112), [WELT-24](#welt-24), [WELT-25](#welt-25)
- **Belege:** [Forschung E (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md) · [Forschung E Registerpflegevorschlag (Reviewer)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/08_REGISTER_PFLEGEVORSCHLAG.md) · [Forschung E Beleg 5](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/05_WIRTSCHAFT_UND_BELOHNUNGEN.md) · [Wirtschaftsszenarien](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/daten/econ_model.json) · [Nutzerentscheidung und GPT-Präzisierung E-W1](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-w1) · [Nutzerentscheidung und GPT-Präzisierung E-W4](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-w4) · [GPT-Präzisierungen und Abnahmegrenzen](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#gegenreview) · [Forschung G (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md)

<a name="handel-10"></a>

### HANDEL-10 · Zusage zur Gildengebühr: Gebührenkarte im HUD oder Lesart von Zustimmung und Übergabe mit genau dem Gebührenbetrag

- **Umsetzung:** teilweise · **Entscheidung:** beschlossen – Nutzer (Auftrag „Designvereinfachungen, nutzerorientierter OpenRouter-Naturtest und experimentelle Weiterentwicklung“, 10.12.2026; D1) (ENT-428 (D1, Variante C); umgesetzt nur im Experimentstand, keine Produktübernahme. Zuvor Reviewer-Vorschlag aus dem Mechanik-Naturtest.) · **Forschung:** –
- **Besitzstand:** Nur Experimentstand `experiment/287-architecture-simplification`, nicht im regulären Stand A0 `851f6278` (D1 `f15fd527`, REG-01 in N3 `a8fe547c`, empfohlener Stand N8 `b7dc9559`): Zahlung der bekannten Gildengebühr ohne Frage, Zweifel, Ablehnung, Bedingung oder Aufschub meldet direkt an (`feeConsent`); Frage oder unklare Zusage öffnet die Registrierungskarte (`#pay <id>`, bei offener Karte auch eigene Zahlworte); eine verworfene erzählte Gebühr öffnet das Kanonangebot zum Kanonpreis.
- **Offener Rest:** Übernahme in einen regulären Stand (nicht beschlossen; A0 `851f6278` unverändert).
- **Beobachtung:** Mechanik-Naturtest: Nennt der Schreiber die Gebühr nur in der Erzählung, zahlen „Here's twenty gold“ und „Yes … twenty gold“ nicht; das kanonische Gebührenangebot entsteht erst mit `guild.register`. Auf dem Endstand K17/K18 kosteten 3 von 5 Gildenanmeldungen 1–4 Zusatzeingaben (M4-E-31025-T1 #5, M4-G-31027 #6/#7, M4-A-31029 #7); vorher B-05 (M3-R-32049-T1 #4) und M1-A-31001 #8. „I pay the twenty gold“ wirkt sofort. Fortschreibung 11.12.2026: Durch ENT-428 (D1) entschieden und im Experimentstand umgesetzt. Nutzertest: angemeldet in 10 von 11 (Phase 1), 12 von 12 (Phase 2) und 9 von 9 Läufen auf N8, je genau einmal 20 Gold, 0 Fehlbuchungen. Der Erzähler schiebt gelegentlich einen Schritt vor die Zahlung, die Karte verfällt (N3-M-42007 #4–#7, HANDEL-17). Der frühere Berichtsvorschlag (Gebührenkarte) ist damit erledigt.
- **Leitplanke:** Der eingefrorene Finanzleser bleibt ohne Nutzerentscheidung unverändert; keine zweite Lesart in `commands.js`, keine Wortliste.
- **Siehe:** [ENT-425](#ent-425), [UI-24](#ui-24), [ENT-428](#ent-428), [HANDEL-17](#handel-17)
- **Belege:** [Mechanik-Naturtest, Abschlussbericht](../recherche/AVERETH_MECHANIK_NATURTEST_UND_OPTIMIERUNG.md) · [Mechanik-Naturtest, Änderungsindex (Nicht umgesetzt)](../recherche/AVERETH_MECHANIK_NATURTEST_AENDERUNGSINDEX.md) · [Archiv Mechanik-Naturtest](../testrun_10b/openrouter-20261210-mechanik-naturtest/README.md) · [Nutzerentscheidungen D1–D7](../recherche/AVERETH_NUTZERTEST_D1_D7_ENTSCHEIDUNGEN.md) · [Nutzertest, Abschlussbericht](../recherche/AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md)

<a name="handel-11"></a>

### HANDEL-11 · Preiswächter „kein höherer Preis in derselben Begegnung“: eine Regel „dieselbe Ware“

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** abgelehnt – Nutzer (Auftrag „Designvereinfachungen, nutzerorientierter OpenRouter-Naturtest und experimentelle Weiterentwicklung“, 10.12.2026; D2) (Gegenstandslos durch ENT-429 (D2): PRICE-01/02/03 werden nicht durch weitere Wortähnlichkeitsheuristiken fortgeführt; im Experimentstand gibt es keinen Wächter „kein höherer Preis in derselben Begegnung“ mehr. Im regulären Stand A0 `851f6278` besteht der Preiswächter unverändert.) · **Forschung:** –
- **Beobachtung:** Mechanik-Naturtest: PRICE-01 (Paket gegen Einzelposition) und PRICE-02 (nächster Kandidat) sind umgesetzt. Rest PRICE-03 (X-41): Eine neue Ware mit gemeinsamen Gattungswörtern („jar“, „salve“) wurde am Preis einer stehenden festgehalten (M2-F-31021 #5, K17); kein Gold bewegt. Abgelehnter Vorschlag (Mechanik-Naturtest): verschieden, wenn beide Seiten je ein eigenes Schlüsselwort tragen. Risiko: Eine beschreibende Zusatzangabe könnte eine verbotene Erhöhung durchlassen; vor einer Umsetzung natürlich prüfen. Fortschreibung 11.12.2026: Durch ENT-429 (D2) gegenstandslos. Nutzertest: Preiswächter derselben Ware nicht mehr aufgetreten; keine höhere Abbuchung als angenommen.
- **Leitplanke:** Keine weitere Wortheuristik ohne natürliche Gegenprüfung.
- **Siehe:** [ENT-425](#ent-425), [ENT-429](#ent-429), [ENT-376](#ent-376)
- **Belege:** [Mechanik-Naturtest, Abschlussbericht](../recherche/AVERETH_MECHANIK_NATURTEST_UND_OPTIMIERUNG.md) · [Mechanik-Naturtest, Änderungsindex (Nicht umgesetzt)](../recherche/AVERETH_MECHANIK_NATURTEST_AENDERUNGSINDEX.md) · [Nutzerentscheidungen D1–D7](../recherche/AVERETH_NUTZERTEST_D1_D7_ENTSCHEIDUNGEN.md) · [Nutzertest, Abschlussbericht](../recherche/AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md)

<a name="handel-12"></a>

### HANDEL-12 · Bedingte Formulierungen im Handel machen ein klares Geschäft unverbindlich (COND-01/FIN-UNV)

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** beschlossen – Nutzer (Nutzerentscheidungen E1–E6 nach dem GPT-Gegenreview, 11.12.2026) (ENT-435 (E1 C); beschlossen, nicht implementiert.) · **Forschung:** –
- **Offener Rest:** Vorschlag COND-01: Eine Bedingung, die nur sein eigenes Ja ist („if you say yes“, „if you agree“), ist mit seiner Zustimmung erfüllt (`CONDITIONAL_IF` in `finance_evidence.js`). Rot/Grün am Original N6-R-42010-T1 #41→#42; Schutzfälle („if the appraiser says yes“, „if the hides are dry“, „if you can bring the claws“) bleiben offen. Nicht übernommen, weil der Schutztest „N9 B: the finance reader is frozen“ rot wird. Entwurf, Test und Fixture im Archiv unter `auswertung/proposals/COND-01/`.
- **Beobachtung:** Nutzertest 11.12.2026: „if you've it“, „if the walker wants a bed“, „ten if you eat less“ machten ein klares Geschäft unverbindlich. Auf N8 viermal (P3-W-43001-N8 #22, P3-R-43002-N8-T1 #61, P3-M-43003-N8-T1 #48, P3-M-43003-N8-T3 #21), davor N6-R-42010-T1 #41/#42 und N2-W-42001-T1 #36/#37 („if you can stand up at the table“: Abendessen für 5 Gold abgelehnt). Folge: je eine Zusatzeingabe, einmal 5 Gold mehr bezahlt, keine Fehlbuchung.
- **Bedingung:** Umsetzung bewusst zurückgestellt (Auftrag N9, 11.12.2026): nicht Voraussetzung für den persönlichen Usertest auf N9; Aufnahme erst nach dem Usertest und der Nutzerentscheidung.
- **Leitplanke:** Der Finanzleser bleibt eingefroren (ENT-425; nach D3 neuer SHA-Stand); eine Änderung nur mit Nutzerentscheidung. Echte Bedingungen Dritter oder einer Sache bleiben offen; keine Wortliste.
- **Siehe:** [ENT-425](#ent-425), [ENT-430](#ent-430), [ENT-435](#ent-435)
- **Belege:** [Nutzertest, Abschlussbericht](../recherche/AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md) · [Nutzertest, Änderungsindex](../recherche/AVERETH_NUTZERTEST_AENDERUNGSINDEX.md) · [Nutzerentscheidungen D1–D7](../recherche/AVERETH_NUTZERTEST_D1_D7_ENTSCHEIDUNGEN.md) · [Archiv Nutzertest](../testrun_10b/openrouter-20261211-nutzertest/README.md) · [Nutzertest, GPT-Gegenreview und E1–E6 (§17)](../recherche/AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md) · [N9 Abschlusskorrektur](../recherche/AVERETH_N9_ABSCHLUSSKORREKTUR.md)

<a name="handel-13"></a>

### HANDEL-13 · Stückwaren: Stückpreis ohne Vorratsgrenze statt Vorrat 1

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** beschlossen – Nutzer (Nutzerentscheidungen E1–E6 nach dem GPT-Gegenreview, 11.12.2026) (ENT-438 (E4 B); beschlossen, nicht implementiert.) · **Forschung:** –
- **Offener Rest:** Variante: qty 1 ohne verknüpftes Objekt ist ein Stückpreis ohne Vorratsgrenze.
- **Beobachtung:** Nutzertest 11.12.2026: Der Extraktor las „rope by the fathom 1“ als Vorrat 1 („only 1 of rope is on offer“, N1-T-41004 #7). Nicht geändert.
- **Bedingung:** Umsetzung bewusst zurückgestellt (Auftrag N9, 11.12.2026): nicht Voraussetzung für den persönlichen Usertest auf N9; Aufnahme erst nach dem Usertest und der Nutzerentscheidung.
- **Leitplanke:** Gemeinsame Handelsgrenze und Vorrat (ENT-360) bleiben ohne Nutzerentscheidung unverändert.
- **Siehe:** [ENT-360](#ent-360), [HANDEL-05](#handel-05), [ENT-430](#ent-430), [ENT-438](#ent-438)
- **Belege:** [Nutzertest, Abschlussbericht](../recherche/AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md) · [Nutzertest, Änderungsindex](../recherche/AVERETH_NUTZERTEST_AENDERUNGSINDEX.md) · [Nutzerentscheidungen D1–D7](../recherche/AVERETH_NUTZERTEST_D1_D7_ENTSCHEIDUNGEN.md) · [Nutzertest, GPT-Gegenreview und E1–E6 (§17)](../recherche/AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md) · [N9 Abschlusskorrektur](../recherche/AVERETH_N9_ABSCHLUSSKORREKTUR.md)

<a name="handel-14"></a>

### HANDEL-14 · Listenpreis gewöhnlicher F-Ausrüstung ersetzt den erzählten Preis

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** beschlossen – Nutzer (Nutzerentscheidungen E1–E6 nach dem GPT-Gegenreview, 11.12.2026) (ENT-439 (E5 B); beschlossen, nicht implementiert.) · **Forschung:** E
- **Offener Rest:** Frage: Bleibt der Enginepreis gewöhnlicher F-Ausrüstung bindend, wenn der Händler einen anderen Preis nennt?
- **Beobachtung:** Nutzertest 11.12.2026: Beil 6 → 80 und Neubau-Dolch 3 → 80 (N1-T-41004 #5/#10), Messer und Beil 80 (N1-TX-41004-T1 #6). Kanonentwurf §5: Standardwaren behalten Engineprofil und Enginepreis.
- **Bedingung:** Umsetzung bewusst zurückgestellt (Auftrag N9, 11.12.2026): nicht Voraussetzung für den persönlichen Usertest auf N9; Aufnahme erst nach dem Usertest und der Nutzerentscheidung.
- **Siehe:** [ENT-429](#ent-429), [HANDEL-04](#handel-04), [HANDEL-09](#handel-09), [ENT-439](#ent-439)
- **Belege:** [Nutzertest, Abschlussbericht](../recherche/AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md) · [Nutzerentscheidungen D1–D7](../recherche/AVERETH_NUTZERTEST_D1_D7_ENTSCHEIDUNGEN.md) · [Nutzertest, Änderungsindex](../recherche/AVERETH_NUTZERTEST_AENDERUNGSINDEX.md) · [Nutzertest, GPT-Gegenreview und E1–E6 (§17)](../recherche/AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md) · [N9 Abschlusskorrektur](../recherche/AVERETH_N9_ABSCHLUSSKORREKTUR.md)

<a name="handel-15"></a>

### HANDEL-15 · Anzahlungen auf Bestellungen

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** zurückgestellt – Nutzer (Auftrag „Gezielter Abschlusskorrekturpatch N9 vor persönlichem Usertest“, 11.12.2026) (ENT-441: nicht Teil der Abschlusskorrektur N9.) · **Forschung:** –
- **Offener Rest:** Frage: Soll eine Anzahlung auf eine Bestellung buchbar sein?
- **Beobachtung:** Mechanik-Naturtest: Anzahlungsbestellung nicht buchbar (M2-F-31019 t11–t13). Nutzertest 11.12.2026: bewusst nicht in D3 (ENT-430) aufgenommen.
- **Bedingung:** Umsetzung bewusst zurückgestellt (Auftrag N9, 11.12.2026): nicht Voraussetzung für den persönlichen Usertest auf N9; Aufnahme erst nach dem Usertest und der Nutzerentscheidung.
- **Siehe:** [ENT-430](#ent-430), [ENT-441](#ent-441)
- **Belege:** [Nutzertest, Abschlussbericht](../recherche/AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md) · [Nutzerentscheidungen D1–D7](../recherche/AVERETH_NUTZERTEST_D1_D7_ENTSCHEIDUNGEN.md) · [Nutzertest, Änderungsindex](../recherche/AVERETH_NUTZERTEST_AENDERUNGSINDEX.md) · [Mechanik-Naturtest, Abschlussbericht](../recherche/AVERETH_MECHANIK_NATURTEST_UND_OPTIMIERUNG.md) · [N9 Abschlusskorrektur](../recherche/AVERETH_N9_ABSCHLUSSKORREKTUR.md)

<a name="handel-16"></a>

### HANDEL-16 · Handelsbuchung: Lohn neben einem Verkauf (WAGE-01) und Annahme eines schon bezahlten Angebots (OFFER-PAID)

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** zurückgestellt – Nutzer (Auftrag „Gezielter Abschlusskorrekturpatch N9 vor persönlichem Usertest“, 11.12.2026) (ENT-441: nicht Teil der Abschlusskorrektur N9.) · **Forschung:** –
- **Offener Rest:** WAGE-01: `coinRefusal` vergleicht die Beträge nicht. OFFER-PAID: `offer.accept` ohne Prüfung „schon bezahlt“.
- **Beobachtung:** Nutzertest 11.12.2026 (nach dem Einfrieren von N8): P3-R-43002-N8-T3 #51 – 5 Gold Lohn neben einem Verkauf über 2 Gold an denselben Geber still als „schon gebucht“ verworfen, 5 Gold verloren. P3-R-43002-N8-T1 #59 – Annahme eines schon bezahlten Angebots mit der Ausgabe „CANNOT BUY null“; falsche Ablehnung, Zustand richtig.
- **Bedingung:** Umsetzung bewusst zurückgestellt (Auftrag N9, 11.12.2026): nicht Voraussetzung für den persönlichen Usertest auf N9; Aufnahme erst nach dem Usertest und der Nutzerentscheidung.
- **Siehe:** [ENT-430](#ent-430), [HANDEL-17](#handel-17), [ENT-441](#ent-441)
- **Belege:** [Nutzertest, Abschlussbericht](../recherche/AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md) · [Nutzertest, Änderungsindex](../recherche/AVERETH_NUTZERTEST_AENDERUNGSINDEX.md) · [Archiv Nutzertest](../testrun_10b/openrouter-20261211-nutzertest/README.md) · [N9 Abschlusskorrektur](../recherche/AVERETH_N9_ABSCHLUSSKORREKTUR.md)

<a name="handel-17"></a>

### HANDEL-17 · Verfall von Zahlungs- und Quittungskarten bei Bestätigung mit Worten

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** zurückgestellt – Nutzer (Auftrag „Gezielter Abschlusskorrekturpatch N9 vor persönlichem Usertest“, 11.12.2026) (ENT-441: nicht Teil der Abschlusskorrektur N9.) · **Forschung:** –
- **Offener Rest:** Karten verfallen, wenn der Spieler mit Worten statt über die Karte bestätigt; die Quittungskarte zeigt keinen Betrag.
- **Beobachtung:** Nutzertest 11.12.2026: P3-W-43001-N8 #22–#24 (Tempel, 1 Gold) und #43–#46 (Huldas, 8 Gold) nicht gebucht, Ziele jeweils aufgegeben. Früher: Registrierungskarte durch einen Messschritt des Erzählers verfallen (N3-M-42007 #4–#6); Restrisiko nach RCPT-01: Verfall der Karte mit der nächsten Handlung. Mit der Bindung aufgehobener Auftragsgegenstände (QUEST-18) eine der zwei wiederkehrenden Fehlerfamilien auf N8.
- **Bedingung:** Umsetzung bewusst zurückgestellt (Auftrag N9, 11.12.2026): nicht Voraussetzung für den persönlichen Usertest auf N9; Aufnahme erst nach dem Usertest und der Nutzerentscheidung.
- **Siehe:** [ENT-425](#ent-425), [ENT-428](#ent-428), [ENT-430](#ent-430), [HANDEL-16](#handel-16), [ENT-441](#ent-441)
- **Belege:** [Nutzertest, Abschlussbericht](../recherche/AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md) · [Nutzertest, Änderungsindex](../recherche/AVERETH_NUTZERTEST_AENDERUNGSINDEX.md) · [Archiv Nutzertest](../testrun_10b/openrouter-20261211-nutzertest/README.md) · [N9 Abschlusskorrektur](../recherche/AVERETH_N9_ABSCHLUSSKORREKTUR.md)

## PLAN – Planner, Validierung und Spielerhoheit

<a name="plan-01"></a>

### PLAN-01 · Mehrere Absichten in einer Nachricht zuverlässig umsetzen

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** gewünscht – Nutzer (Spielerfeedback) (laut User12-Review „wichtigstes Signal“) · **Forschung:** User21
- **Spielerwunsch:** User12, User18
- **Quellenhinweise aus Bericht D:** U12 Z25/Z35, U18_02 Z3
- **Aliase:** `REG:PLAN-01`
- **Belege:** [Bericht D §3 (PLAN-01)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#34-quests-handel-planung)

<a name="plan-02"></a>

### PLAN-02 · Smalltalk nicht als Mechanik deuten

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** gewünscht – Nutzer (Spielerfeedback) · **Forschung:** User21
- **Spielerwunsch:** User02, User12
- **Quellenhinweise aus Bericht D:** U02 Z30/32, U12 Z15
- **Aliase:** `REG:PLAN-02`
- **Belege:** [Bericht D §3 (PLAN-02)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#34-quests-handel-planung)

<a name="plan-03"></a>

### PLAN-03 · G1: Planner-Regeln für fehlenden GO und Halt an der Schwelle

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** zurückgestellt – Nutzer (29.11.; Kostenfreigabe nötig) · **Forschung:** –
- **Offener Rest:** fehlender GO, Halt vor Tür; Wiederöffnungskriterium für Variante C
- **Bedingung:** Kostenfreigabe (~160 Planner-Aufrufe)
- **Quellenhinweise aus Bericht D:** G1, „vierte Richtung“ U11E
- **Aliase:** `INV:H-F10`, `REG:PLAN-03`
- **Historische Kennungen:** `ROAD.G1`, `RPH1.C`
- **Belege:** [Phase 1 Planner](../recherche/AVERETH_PHASE1_PLANNER_RAEUMLICHE_AUTORITAET.md) · [Phase 1 §7](../recherche/AVERETH_PHASE1_PLANNER_RAEUMLICHE_AUTORITAET.md) · [Bericht D §3 (PLAN-03)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#34-quests-handel-planung)

<a name="plan-04"></a>

### PLAN-04 · Agency-Regel in der tatsächlich verwendeten Character Description

- **Umsetzung:** umgesetzt · **Entscheidung:** beschlossen – Nutzer (Richtung bestätigt (Analyse .200 §9)) · **Forschung:** –
- **Besitzstand:** Narratorvertrag v4 als Description (.265 ff.)
- **Aliase:** `INV:H-A22`
- **Historische Kennungen:** `Z08.7`
- **Belege:** [Narrator-Contract-AB .265](../recherche/AVERETH_265_NARRATOR_CONTRACT_AB_VERGLEICH.md)

<a name="plan-05"></a>

### PLAN-05 · Agency-Guard und Validierungsreste (P5/P6, Angriffsautorität als Quellentabelle, owner-Feld, Ablehnungsvertrag, Eröffnungslage, Suche am Ziel)

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** vorgeschlagen – Reviewer (Fable/Opus/Claude) (Etappe F der Validierung nicht ausgeführt) · **Forschung:** F
- **Offener Rest:** Guard einfrieren, messen, Regeln entfernen oder halten; Angriffsautorität als positive Quelle
- **Beobachtung:** Forschung F: Messwerkzeuge geliefert; natürliche T2-Messung je Route bleibt offen. Fable V1/W1–W6: typisierte Planner-/Extractor-Meldung plus Quellen- und Autoritätsprüfung statt wachsender paralleler Wortlisten; konkrete Schutzfälle erhalten. Keine globale Entkernung der Firewall. .281: typisierte Felder statt Wortlisten an belegten Stellen (activity.watch/shelter, changed, Zahlungsevidenz); Agency-Guard selbst unverändert.
- **Bedingung:** T2-Messung je Route; Messung; Forschung F
- **Einwand:** GPT (Fable-Audit §14.6): die Arbeitsregel „zweiter Fix = Strukturfall“ ist zu kategorisch
- **Aliase:** `INV:H-F12`, `HIS:IK-F09`
- **Historische Kennungen:** `R251.P6`, `RFABLE.V2`, `R251.P5`, `ROPUS.KE`, `ROPUS.O3O4`
- **Siehe:** [ENT-263](#ent-263), [ENT-309](#ent-309), [ENT-314](#ent-314), [ENT-318](#ent-318)
- **Belege:** [Validierungsarchitektur .251](../recherche/AVERETH_251_CLAUDE_VALIDIERUNGSARCHITEKTUR_ANALYSE_UND_PLAN.md) · [.251 P5/P6](../recherche/AVERETH_251_CLAUDE_VALIDIERUNGSARCHITEKTUR_ANALYSE_UND_PLAN.md) · [Fable V2/V8](../recherche/ARCHITEKTUR_AUDIT_10B_FABLE.md) · [Bericht HIS §4 (IK-F09)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-forschung-f) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_279_FABLE_CODE_REVIEW.md#bestaetigte-nutzerentscheidungen-fable-code-review) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="plan-06"></a>

### PLAN-06 · Narratorfreiheit und tolerantere Weltfolgen statt Sonderfall-Validatoren

- **Umsetzung:** teilweise · **Entscheidung:** beschlossen – Nutzer (Kanon §1 ab .265; Claim + State .252) · **Forschung:** A/C
- **Besitzstand:** Claim+State .252, Spielerhoheit/Reisefluss .265
- **Offener Rest:** weitere Routineautonomie (Mitgehen in Nebenräume, Fakten ohne Wortlautbeweis); erweiterte Routineautonomie, „Anders erzählen“ als eigene Bedienung
- **Beobachtung:** Fable V1/V2: Bedeutung vom zuständigen Modell, Engine prüft Identität, Beleg, Chronologie und Autorität; Zitat allein genügt nicht. Keine zusätzlichen Pflichtzüge.
- **Abweichende Einstufung der Quellberichte:** INV „umgesetzt“ (Grundsatz), HIS „teilweise“ (Rest benannt). Entschieden: teilweise mit Besitzstand .252/.265.
- **Aliase:** `INV:H-F13`, `HIS:IK-A05`
- **Historische Kennungen:** `141.ALT.08`, `Z08.toleranz`, `Z08.5`, `S1911.astra`, `R200.anderserzaehlen`, `R200.alpha`, `FPHUD200.routine`
- **Siehe:** [UI-09](#ui-09), [UI-21](#ui-21), [ENT-309](#ent-309), [ENT-314](#ent-314)
- **Belege:** [Kanon §1](../02_DESIGN_KANON.md#1-spielerfahrung-und-prioritätensystem) · [Abnahme .252](../recherche/AVERETH_252_VALIDIERUNGSVEREINFACHUNG_ABNAHME.md) · [.265](../recherche/AVERETH_265_SPIELERHOHEIT_UND_REISEFLUSS.md) · [Bericht HIS §4 (IK-A05)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_279_FABLE_CODE_REVIEW.md#bestaetigte-nutzerentscheidungen-fable-code-review)

<a name="plan-07"></a>

### PLAN-07 · Eine Ankunftsantwort je Schritt (A4)

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** zurückgestellt – Nutzer (D4 (14.11.): nicht umgesetzt; „eine Modellprobe wert“) · **Forschung:** F
- **Bedingung:** Modellprobe mit Kostenfreigabe
- **Abweichende Einstufung der Quellberichte:** INV „verworfen“ (V-19), HIS/Rohsichtung „zurückgestellt“. Kanon §2: „nicht umgesetzt (D4)“, Architekturnotiz .190: „worth one model probe“ → zurückgestellt, nicht verworfen.
- **Aliase:** `INV:V-19`
- **Historische Kennungen:** `KAN.D4`
- **Belege:** [Kanon §2](../02_DESIGN_KANON.md#2-zuständigkeiten-von-llm-und-engine) · [Review .190](../patch_plans_10b/REVIEW_BUILD190_GESAMTARCHITEKTUR_OPUS.md)

## UI – Bedienung und Anzeige

<a name="ui-01"></a>

### UI-01 · Lesbares HUD, Kampf- und Skillanzeige, aktive Aufträge, Designsystem

- **Umsetzung:** umgesetzt · **Entscheidung:** beschlossen – Nutzer (User21/.277, 30.11.2026) (User21 UI-01b/04/05/09/10, E4-C; umgesetzt in .277 (technisch abgenommen; GPT-Diffreview ausstehend); .279 K4 umgesetzt (technisch abgenommen; GPT-Diffreview ausstehend)) · **Forschung:** –
- **Besitzstand:** 9A-HUD, Action-HUD .201–.209, .263-Skillanzeige. .277 (K2): Ortsarten, kompakte Dungeonziele mit Details, Charakterreiter ohne Doppelungen mit aufklappbaren Skills, Verteilfläche entfernt (#assign bleibt), Kampfabschluss nur PC-Fortschritt, alte Charakter-/Party-HUDs standardmäßig ausgeblendet (Einstellung zum Wiedereinblenden). .279 (K4, U4): Kampflinie im Kampf-HUD (breit Linie mit Bändern, Stapeln und Bewegung seit seiner letzten Aktion, schmal Liste; Markierung von Ziel und Reichweite), alle Bänder aus lineBand; „Taktik anfragen“ im Aktionsentwurf.
- **Beobachtung:** Bronze-/Gold-Design und HP/MP/STA-Balken ausdrücklich gelobt; bleiben unverändert. Fable §6/F16/U1: passive kompakte Positionsübersicht statt zweiter Zielauswahl, keine HP-Dopplung; echte Vorposition. Solo nur relative Bänder. Verdecktes altes HUD nicht unnötig erzeugen, historische Darstellung erhalten. Korrekturpaket GPT-279 (eddeb001): ENT-310 umgesetzt. Die Kampflinie ist eine passive Übersicht (Marken und Namen, keine Knöpfe, keine HP); die Auswahl in der Tabelle hebt die Marke hervor. F16 offen. WP4-A im HUD/Befehl konsistent anzeigen; U7 System-TAKE .276 bleibt bewusst strenger, I6 Skillname statt Roh-ID als kleiner Komfortpunkt. .280 (502b4c76): F16 behoben (erste gebuchte Position); U1 behoben (Altpanel nur mit seiner Einstellung erzeugt). GPT-280-05/06: Ziel- vs. Bandwahl im Entwurfslabel und Ausführung auch ohne Minor, Führungsstatus pro gewählter Person statt asked.every; Entwurf nicht für legitime kostenlose Anweisung verlieren und nur nach nachgewiesener Anweisung neu binden. F16/Altpanel-Grundfix bleibt. Kein neues UI-Großpaket.
- **Quellenhinweise aus Bericht D:** K05, Q5, 141#88–101, U01–U18
- **Aliase:** `INV:H-A02`, `REG:UI-01`
- **Historische Kennungen:** `K20.K05`, `141.UI.04`, `141.UI.05`, `141.UI.06`, `141.UI.07`, `Z08.1`, `141.QST.03`, `33.Q5`
- **Siehe:** [ENT-40](#ent-40), [ENT-72](#ent-72), [ENT-275](#ent-275), [ENT-310](#ent-310), [ENT-317](#ent-317), [ENT-357](#ent-357)
- **Belege:** [Abnahme .209](../recherche/ABNAHME_209_KOMPAKTES_AKTIONS_HUD.md) · [Kanon §5](../02_DESIGN_KANON.md#5-kampf-und-progression) · [Bericht D §3 (UI-01)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#35-bedienung) · [User21 GPT-Erstreview](../testrun_10b/user-20261130-143042-276/REVIEW.md) · [User21 unabhängiger Gegenreview](../testrun_10b/user-20261130-143042-276/CODEX_GEGENREVIEW.md) · [Beschlossener .277-Zuschnitt, Auftrag vorbereitet](../testrun_10b/user-20261130-143042-276/PATCHENTSCHEIDUNG_277.md#pakete) · [Nutzerentscheidung und GPT-Präzisierung E4](../testrun_10b/user-20261130-143042-276/PATCHENTSCHEIDUNG_277.md#e4) · [User21 Spielerfeedback](../testrun_10b/user-20261130-143042-276/originals/feedback.txt) · [Abnahme und Installation .277](../recherche/AVERETH_277_USER21_KORREKTUREN_ABNAHME_UND_INSTALLATION.md) · [Abnahme .279 (K4)](../recherche/AVERETH_279_USER22_278_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md#k4) · [User22 Gegenreview §8](../testrun_10b/user-20261130-195255-277/CODEX_GEGENREVIEW.md) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_279_FABLE_CODE_REVIEW.md#bestaetigte-nutzerentscheidungen-fable-code-review) · [Abnahme .279 §9 (Korrekturpaket GPT-279, eddeb001)](../recherche/AVERETH_279_USER22_278_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md#gpt-279) · [Wirtschafts-/Gegenstands-/Progressionsgegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression) · [Abnahme .280 (technische Restkorrekturen, 502b4c76)](../recherche/AVERETH_280_TECHNISCHE_RESTKORREKTUREN_ABNAHME_UND_INSTALLATION.md#2-abdeckungsmatrix) · [Unabhängiger GPT-Diffreview .280 und Restabgleich](../recherche/AVERETH_280_GPT_DIFFREVIEW.md)

<a name="ui-02"></a>

### UI-02 · Weltabgleich-/Speicherstatus mit Vortippen

- **Umsetzung:** umgesetzt · **Entscheidung:** beschlossen – Nutzer (.203) · **Forschung:** A
- **Besitzstand:** .203 Weltabschlussstatus
- **Beobachtung:** Ehrlichkeit der Anzeige in User21 beobachten
- **Quellenhinweise aus Bericht D:** .200-Zielbild §4, U05C Z9, U17 Z1
- **Aliase:** `INV:H-A17`, `REG:UI-02`
- **Historische Kennungen:** `Z08.4`
- **Belege:** [Codebeleg C17](../recherche/AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/codebelege_ausgabe.md) · [Bericht D §3 (UI-02)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#35-bedienung)

<a name="ui-03"></a>

### UI-03 · Ereignis- und Systemkarten (Zugkarte, Quest bereit, Clear, Level-up, Tod)

- **Umsetzung:** teilweise · **Entscheidung:** beschlossen – Nutzer · **Forschung:** A
- **Besitzstand:** Boardkarten/Etage .157, Zugkarte D5 .272, Korrekturen .276; Tod in Ergebnis- und Statuszeile; keine kostenlose Rettung
- **Offener Rest:** eigene Todeskarte CHARACTER DEAD; eigene Karte mit Swipe-Hinweis nicht belegt (ungeprüft im Spiel)
- **Leitplanke:** kein Knopf ohne echte Funktion
- **Quellenhinweise aus Bericht D:** K04
- **Aliase:** `INV:H-A01`, `INV:H-A14`, `REG:UI-03`
- **Historische Kennungen:** `K20.K04`, `141.UI.01`, `141.UI.03`, `141.DUN.10`, `S141.4.2.pctod`
- **Belege:** [Abnahme .276](../recherche/AVERETH_276_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md) · [Codebeleg C19](../recherche/AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/codebelege_ausgabe.md) · [141-Archiv §4.2](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0ebf4496f185a69ebac235a337ab9dd2e2b470c7/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md) · [Bericht D §3 (UI-03)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#35-bedienung)

<a name="ui-04"></a>

### UI-04 · Ziel- und Fokuszeile

- **Umsetzung:** umgesetzt · **Entscheidung:** beschlossen – Nutzer · **Forschung:** –
- **Besitzstand:** Spielerziele per intent.set (GOALS im HUD), „Wege & Ziele“ .271; aktive Aufträge mit Ziel, „Wege & Ziele“
- **Beobachtung:** Anheften eines Ziels per Klick wäre zusätzlicher Komfort
- **Abweichende Einstufung der Quellberichte:** INV „teilweise“ (Rest: frei angeheftetes Ziel), REG „umgesetzt“. Spielerziele lassen sich seit intent.set festlegen → umgesetzt; Anheften per Klick wäre Komfort.
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `content/commands.json intent.set`
- **Quellenhinweise aus Bericht D:** K06
- **Aliase:** `INV:H-A05`, `REG:UI-04`
- **Historische Kennungen:** `K20.K06`, `141.UI.08`, `141.QST.04`
- **Belege:** [M1 „Wege & Ziele“](../recherche/abnahme_271/M1_ABNAHME_271.md) · [Bericht D §3 (UI-04)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#35-bedienung)

<a name="ui-06"></a>

### UI-06 · Schematische Dungeonkarte

- **Umsetzung:** umgesetzt · **Entscheidung:** beschlossen – Nutzer (User21/.277, 30.11.2026) (User21 UI-08; umgesetzt in .277 (technisch abgenommen; GPT-Diffreview ausstehend)) · **Forschung:** –
- **Besitzstand:** F8 .274; .277: deckende Kästen, Wege enden am Rand, Beschriftung höchstens zwei Zeilen („Teil n“). Reste N13/C13 siehe H-A16.
- **Quellenhinweise aus Bericht D:** Q5
- **Aliase:** `INV:H-A06`, `REG:UI-06`
- **Historische Kennungen:** `141.DUN.05`
- **Siehe:** [UI-I1](#ui-i1), [ENT-25](#ent-25)
- **Belege:** [M4 .274](../recherche/abnahme_274/M4_ABNAHME_274.md) · [Codebeleg C19](../recherche/AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/codebelege_ausgabe.md) · [Bericht D §3 (UI-06)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#35-bedienung) · [User21 GPT-Erstreview](../testrun_10b/user-20261130-143042-276/REVIEW.md) · [User21 unabhängiger Gegenreview](../testrun_10b/user-20261130-143042-276/CODEX_GEGENREVIEW.md) · [Beschlossener .277-Zuschnitt, Auftrag vorbereitet](../testrun_10b/user-20261130-143042-276/PATCHENTSCHEIDUNG_277.md#pakete) · [User21 Spielerfeedback](../testrun_10b/user-20261130-143042-276/originals/feedback.txt) · [Abnahme und Installation .277](../recherche/AVERETH_277_USER21_KORREKTUREN_ABNAHME_UND_INSTALLATION.md)

<a name="ui-07"></a>

### UI-07 · Aktionsbereich, Entwürfe, typisierte Züge, Systemaktionen

- **Umsetzung:** umgesetzt · **Entscheidung:** beschlossen – Nutzer (User21/.277, 30.11.2026) (User21 UI-03/07, E3-B; umgesetzt in .277 (technisch abgenommen; GPT-Diffreview ausstehend)) · **Forschung:** –
- **Besitzstand:** Aktionsbereich mit Reitern E0–E10; ST-Quick-Replies bewusst nicht verwendet. .277: Entwürfe (✎) von Auswahl/Rückfrage (…) unterschieden mit Legende, Party-Checkboxen nebeneinander, Reiter schließen beim Start erzählter Züge (Systemaktion, Entwurf, Bestätigung, Fehlversuch lassen offen).
- **Beobachtung:** Fable F15/F17, V3, §6.2: Taktik-UI von englischem Narratorinhalt trennen, im Entwurf nur Kampf; Initiativevorschau und explizite Zielsemantik, Führung vs neue Anfrage. UI-Modell erhalten. Fachplan F F0: randomUUID ohne Fallback bei nicht sicherem LAN-Kontext; geeignete ID-Erzeugung und ehrliche Einschränkung tabübergreifender Locks. Keine zusätzliche Produktfreigabe. .280 (502b4c76): F15, F17 und V3 behoben: Taktikanfrage im Entwurf nur im Kampf, „Anweisen“ bei vereinbarter Führung mit behaltenem Entwurf, englische Erzählerzeile. .281: Entwurfsetikett „Ziel“/„Band“ und Taktikanfrage je gewähltem Begleiter (Etappe 4), Knopf „Aufgeben…“ für Lernziele (Etappe 7), Zielzeilen und Teilabrechnung bei unmöglichem Vollziel im HUD (Etappe 12, Gegenreview 2 Nr. 6); Composer und HUD-Klickpfade ohne DOM-Test.
- **Quellenhinweise aus Bericht D:** K20, .200-Zielbild §1
- **Aliase:** `INV:H-A03`, `REG:UI-07`
- **Historische Kennungen:** `K20.K20`, `141.UI.11`
- **Siehe:** [TECH-15](#tech-15), [ENT-71](#ent-71), [ENT-306](#ent-306), [ENT-308](#ent-308), [ENT-310](#ent-310), [ENT-330](#ent-330), [ENT-340](#ent-340)
- **Belege:** [Gesamtabnahme .275](../recherche/AVERETH_275_UI_E0_E10_GESAMTABNAHME_UND_INSTALLATION.md) · [ST-UI-Analyse](../recherche/ST_UI_HUD_REISEN_ANALYSE_20261129.md) · [Bericht D §3 (UI-07)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#35-bedienung) · [User21 GPT-Erstreview](../testrun_10b/user-20261130-143042-276/REVIEW.md) · [User21 unabhängiger Gegenreview](../testrun_10b/user-20261130-143042-276/CODEX_GEGENREVIEW.md) · [Beschlossener .277-Zuschnitt, Auftrag vorbereitet](../testrun_10b/user-20261130-143042-276/PATCHENTSCHEIDUNG_277.md#pakete) · [Nutzerentscheidung und GPT-Präzisierung E3](../testrun_10b/user-20261130-143042-276/PATCHENTSCHEIDUNG_277.md#e3) · [User21 Spielerfeedback](../testrun_10b/user-20261130-143042-276/originals/feedback.txt) · [Abnahme und Installation .277](../recherche/AVERETH_277_USER21_KORREKTUREN_ABNAHME_UND_INSTALLATION.md) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_279_FABLE_CODE_REVIEW.md#bestaetigte-nutzerentscheidungen-fable-code-review) · [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview und Featherless-Recherche](../recherche/AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-f) · [Abnahme .280 (technische Restkorrekturen, 502b4c76)](../recherche/AVERETH_280_TECHNISCHE_RESTKORREKTUREN_ABNAHME_UND_INSTALLATION.md#2-abdeckungsmatrix) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ui-08"></a>

### UI-08 · Rast, Warten und Reise als Systemweg

- **Umsetzung:** teilweise · **Entscheidung:** beschlossen – Nutzer · **Forschung:** A/B
- **Besitzstand:** #rest, „Bis zum Abend“, #go, Wege & Ziele; #rest mit Dauer/„until dawn“, „Bis zum Abend“, #go auf alle bekannten Ziele (D4), kombinierter Rückweg D10
- **Offener Rest:** allgemeiner #wait, modellfreier Rückweg, Rast am Reisehalt; kein #wait-Befehl, keine modellfreie Schnellreise, Rast am Reisehalt ungeklärt
- **Leitplanke:** kein Teleport (ENT-16); kein Teleport; Rast behält PULSE- und Zeitregeln
- **Quellenhinweise aus Bericht D:** Q3
- **Aliase:** `INV:H-A23`, `REG:UI-08`
- **Historische Kennungen:** `33.Q3`, `S141.6.wait`, `S141.6.fasttravel`, `141.TRV.09`, `141.ALT.07`, `R245.rueckweg`, `RSTUI.rasthalt`, `SU15.rest`
- **Belege:** [Codebeleg C07](../recherche/AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/codebelege_ausgabe.md) · [Codebeleg C08](../recherche/AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/codebelege_ausgabe.md) · [Kanon §9 F2](../02_DESIGN_KANON.md#9-ui-und-technische-komfortprinzipien) · [Bericht D §3 (UI-08)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#35-bedienung)

<a name="ui-09"></a>

### UI-09 · Vorschlagskarte „So übernehmen / Bearbeiten / Verwerfen“ statt Repairrunden; nachträgliches Ortswahlfeld

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** vorgeschlagen – Reviewer (Analyse .200) (weitgehend durch Kanon §1 (.265) und Claim + State (.252) entschärft) · **Forschung:** A
- **Offener Rest:** Auswahlkarte nur bei echtem Konflikt; seit .200 nicht weiterverfolgt, Reparaturlast durch Claim+State .252 gesenkt
- **Bedingung:** nur bei wieder belegter Reparaturlast
- **Quellenhinweise aus Bericht D:** .200-Zielbild §2, A200 §5
- **Aliase:** `INV:H-A18`, `REG:UI-09`, `HIS:IK-A01`
- **Historische Kennungen:** `Z08.2`
- **Siehe:** [PLAN-06](#plan-06)
- **Belege:** [Zielbild 08 §2](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/292a4372654f027fb579bf8e338ff9d25d981da7/08_SPIELFLUSS_VEREINFACHUNG_200_ANALYSEBRIEF_2026-11-17.md) · [Analyse .200 §5](../recherche/ANALYSE_200_VEREINFACHUNG_UND_NARRATORFREIHEIT_2026-11-17.md) · [Codebeleg C16](../recherche/AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/codebelege_ausgabe.md) · [Bericht D §3 (UI-09)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#35-bedienung) · [Bericht HIS §4 (IK-A01)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen)

<a name="ui-18"></a>

### UI-18 · E11 grafische Charaktererstellung

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** zurückgestellt – Nutzer (F10: optional, nicht beauftragt) · **Forschung:** A
- **Offener Rest:** Auswahlkarten senden die gewöhnliche Erstellungsnachricht
- **Bedingung:** optional, unbeauftragt
- **Quellenhinweise aus Bericht D:** UI-Masterplan
- **Aliase:** `INV:H-A15`, `REG:UI-18`
- **Historische Kennungen:** `ROAD.E11`
- **Belege:** [UI-Masterplan E11](../recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md) · [Bericht D §3 (UI-18)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#35-bedienung)

<a name="ui-19"></a>

### UI-19 · Hintergrundbilder je Ort

- **Umsetzung:** umgesetzt · **Entscheidung:** beschlossen – Nutzer (E5 und Fachplan IMM, 02.12.2026) (IMM1–IMM12 nach bestätigtem Inhalt; O1-B/O2-B, GPT-IMM-01/02/05; Gasthaus über belegten Wirt ENT-399; umgesetzt in Build .283 (technische Abnahme 9fce9429; Restkorrektur nach GPT-Diffreview e2f1db16, GPT-Restpatchreview mit R7-Korrektur 9c25d4ea, Installationsreferenz 6699fb75; begrenzter GPT-Abschlussreview §7 erledigt; weitere manuelle A1–A12-Fälle offen). Aktualisierung User23: GPT-Abschlussreview §7 bereits abgeschlossen; funktionierende Bilder persönlich berichtet.) · **Forschung:** –
- **Besitzstand:** E5: automatische Hintergrundprojektion des bestätigten Orts und der Tageszeit, manuelle Zuordnungen, ST-Sperre und Handwahl (seit .272). .283 IMM (9fce9429, M0–M6): Laufzeitkatalog src/ui/model/media_catalog.js (49 Motivfamilien, 23 Pools, 32 Aliase) über alle 97 IST-Bilder; rein lesendes Situationsmodell src/ui/model/atmosphere.js; Kette §5.1 in src/ui/model/background.js: feste Familien für Ashbridge/Alderwatch/Glassmere über exakte Orts-ID, stabile Familie für Crownheart/Asterhall/Blackgate/Thornheart/Cinder Throne, feste Dungeonfamilien bzw. stabil je Wurzel, Funktionspools (Gildenhalle, Gästezimmer, Gewerbe, Tempel, Bibliothek, Hütte), Bücherladen/Friedhof/Moor nur über den eigenen Ortsnamen (GPT-IMM-02), Dorf ∪ Kleinstadt für erzählte Siedlungen (O2-B), Rotation je bestätigter Ankunft und Pool auch beim Wiederbesuch ohne direkte Motivwiederholung (O1-B, GPT-IMM-01), Tageszeit als Variante derselben Familie; Szenenhistorie je Projektionskopf ohne neuen Zustand. Lokaler Installer tools/media (Manifest der 123 IST-Dateien, Nachweis mit SHA256, GPT-IMM-05). Restkorrektur nach GPT-Diffreview (e2f1db16): Gasthaus über belegten Wirt rein kosmetisch im UI-Leser (innkeeperHere, Wortliste im Medienkatalog; placeTrade, Händlersuche und Content unverändert; ENT-399); Installer mit eindeutigen, exklusiv angelegten Arbeitsdateien, nur eigene Reste werden entfernt, Benutzer nur als echter Ordner direkt unter data/, Rückgabewert 1 bei unvollständigen Pflichtdateien (GPT-283-R4/R5). R7 nach dem GPT-Restpatchreview (9c25d4ea): eine vom Installer angelegte, seither veränderte Pflichtdatei ohne Quelle (SHA256 im Nachweis) ergibt auch in Vorschau und Installation Rückgabewert 1; unveränderte Ziele ohne Quelle und optionale OGG unverändert.
- **Beobachtung:** Technisch abgenommen nach Fachplan §11.0 (T1–T11, test:ui 262/262, Medien-Smoke 50/50, replay:check 2235/2235 und replay:modern 298/298 ohne Abweichung). Offen: manuelle Prüfung A1–A12 mit echten Medien; Install-AverethMedia.ps1 selbst nicht ausgeführt (Node-Kern geprüft). Gasthausbefund (placeTrade erkennt „innkeeper“ wegen der Wortgrenze nicht) in der Restkorrektur rein kosmetisch behoben (ENT-399); ohne belegten Wirt bleibt ein Gasthaus ohne Gasthauswort Innenraum. GPT-Diffreview: Architektur-GO; GPT-283-R4/R5 in der Restkorrektur behoben (Rot/Grün, gezielte Tests 73/73, Medien-Smoke 50/50); GPT-Restpatchreview: R1–R5 und K3 bestätigt; R7 in 9c25d4ea korrigiert (GPT-Gegenprobe am Stand 30186455 rot, danach grün; Installertests 14/14); begrenzter unabhängiger GPT-Abschlussreview §7 abgeschlossen (eigene gezielte Tests 37/37, neue Regressionen am alten Code 4/4 rot, beide eigenen Gegenproben grün). Medieninhalte, Lizenzen und SHA256 der Medien nicht geprüft; große Medien bleiben lokal außerhalb der Engine, nicht in Git. User23 berichtet funktionierende Bilder und Musik. Kein vollständiger Dateizählungs-, Revisions- oder Medieninhaltstest übermittelt; restliche manuelle Prüffälle weiter offen.
- **Bedingung:** Installation und Spielfreigabe nur nach ausdrücklicher Nutzerfreigabe.
- **Leitplanke:** Kein neues mechanisches Orts-, Wetter- oder Weltmodell, keine zusätzlichen Events, Würfe, Prompts oder Modellaufrufe. Bildwahl bleibt kosmetisch; feste Städte und Dungeons bleiben stabil, Tageszeit innerhalb derselben Motivfamilie.
- **Quellenhinweise aus Bericht D:** ST-UI-Analyse
- **Aliase:** `REG:UI-19`
- **Siehe:** [ENT-385](#ent-385), [ENT-386](#ent-386), [ENT-387](#ent-387), [ENT-389](#ent-389), [ENT-390](#ent-390), [ENT-393](#ent-393), [UI-I7](#ui-i7), [ENT-399](#ent-399)
- **Belege:** [Bericht D §3 (UI-19)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#35-bedienung) · [Bestätigte Nutzerentscheidungen O1–O4 und GPT-IMM-01–05 (02.12.2026)](../recherche/AVERETH_FACHPLAN_IMM_AUDIOVISUELLE_ATMOSPHAERE.md#bestaetigte-nutzerentscheidungen-imm) · [Abnahme und Installation .283 (IMM), Restkorrektur §12, R6/R7 §13](../recherche/AVERETH_283_IMM_ABNAHME_UND_INSTALLATION.md) · [GPT-Diffreview .283 (Architektur-GO, GPT-283-R1–R5) und Restpatchreview §6 (R6/R7)](../recherche/AVERETH_283_IMM_GPT_DIFFREVIEW.md) · [Unabhängiger IMM-Abschlussreview R6/R7](../recherche/AVERETH_283_IMM_GPT_DIFFREVIEW.md#7-abschlussreview-r6r7-am-02122026) · [User23: erste persönliche IMM-Erfahrung](../testrun_10b/user-20261202-141141-283/USER_FEEDBACK_REVIEW.md)

<a name="ui-21"></a>

### UI-21 · Welt-Swipe-Semantik: „letzte Antwort ersetzen“ vs. „anders erzählen“, sichtbarer Rücksprung

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** zur Entscheidung – Nutzer (Analyse .200 §7/§9) · **Forschung:** A
- **Quellenhinweise aus Bericht D:** A200 §7/§9
- **Aliase:** `REG:UI-21`, `HIS:IK-A02`
- **Belege:** [Bericht D §3 (UI-21)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#35-bedienung) · [Bericht HIS §4 (IK-A02)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen)

<a name="ui-22"></a>

### UI-22 · .275/.276-Restpunkte (R3 C2–C14, R4 N1–N22, GPT-01–05, T6, Bildschirmleser/Zoom)

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** zurückgestellt – Nutzer (nach Spieltest User21) · **Forschung:** A
- **Offener Rest:** R3/R4-Befunde, Zwischenfortschritt in Zugkarte, Mengenwahl bei Stapeln, Touch/Screenreader/Zoom
- **Beobachtung:** Fable U2–U6/W10/W13: Zugkarten-Details bei Neuzeichnung, Skilltext-Dopplung, Weltpanel, HUD-Einstellungen, Scrollverhalten; gezielt beobachten bzw. bei passender UI-Wartung beheben.
- **Bedingung:** Auswertung User21; Forschung A nur zielgerichtet
- **Quellenhinweise aus Bericht D:** K276 §6, G276, F275
- **Aliase:** `INV:H-A16`, `REG:UI-22`
- **Historische Kennungen:** `R275GR.C`, `R275GR.N`, `R276GPT.0304`, `R275GA.T6`, `R276.umgebung`
- **Siehe:** [ENT-318](#ent-318)
- **Belege:** [Abnahme .276 §6](../recherche/AVERETH_276_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md#6-verbleibende-beobachtungs--und-komfortpunkte) · [Gegenreview .275 §4](../recherche/AVERETH_275_FABLE_UNABHAENGIGER_MASTERPLAN_GEGENREVIEW.md) · [GPT .276](../recherche/AVERETH_276_GPT_DIFFREVIEW.md) · [Bericht D §3 (UI-22)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#35-bedienung) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_279_FABLE_CODE_REVIEW.md#bestaetigte-nutzerentscheidungen-fable-code-review)

<a name="ui-23"></a>

### UI-23 · Aktionsverzeichnis als Grundlage für UI-I1–I8; Turn-Inspector / Debug-Ansicht

- **Umsetzung:** teilweise · **Entscheidung:** vorgeschlagen – Reviewer (Gegenreview .275 §9) · **Forschung:** A
- **Besitzstand:** #audit/#log
- **Offener Rest:** Architekturvereinfachungen ohne Auftrag
- **Quellenhinweise aus Bericht D:** F275 §9, CRAFT #2
- **Aliase:** `INV:H-A21`, `REG:UI-23`
- **Historische Kennungen:** `141.UI.02`, `R275GR.9`
- **Belege:** [Gegenreview .275 §9](../recherche/AVERETH_275_FABLE_UNABHAENGIGER_MASTERPLAN_GEGENREVIEW.md) · [Bericht D §3 (UI-23)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#35-bedienung)

<a name="ui-24"></a>

### UI-24 · Weitere typisierte Aktionen: Kampf als Vorrang-Panel (F3 b), Untersuchen, Suche, Verkauf, Registrierung, Engine-Angebote, Popup-Dialog

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** zurückgestellt – Nutzer (F3 b: erst nach M2-Test bzw. bei Bedarf) · **Forschung:** A
- **Offener Rest:** Katalogvorschläge ohne Umsetzung; „Untersuchen“ erst bei Bedarf
- **Leitplanke:** keine Typisierung sozialer Handlungen, keine Spielerwürfe per Knopf
- **Quellenhinweise aus Bericht D:** UIF, UI01, UI3 §3.4–3.5
- **Aliase:** `INV:H-A20`, `REG:UI-24`, `HIS:IK-A03`
- **Historische Kennungen:** `RUIEV.F3b`, `RUI3.typen`
- **Belege:** [Aktionskatalog §3](../recherche/AVERETH_UI3_AKTIONSKATALOG.md) · [Fachplan .207 Stufe 3](../patch_plans_10b/FACHPLAN_207_HANDELS_HUD.md) · [Bericht D §3 (UI-24)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#35-bedienung) · [Bericht HIS §4 (IK-A03)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen)

<a name="ui-25"></a>

### UI-25 · Zielknöpfe bei mehrdeutigem Ziel

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** vorgeschlagen – Reviewer (.262) · **Forschung:** A
- **Offener Rest:** Rückfrage direkt mit Zielknöpfen beantworten, auch vor Kampfbeginn
- **Leitplanke:** kein automatischer Angriff auf den „nächsten“ Gegner
- **Aliase:** `INV:H-A19`
- **Historische Kennungen:** `R262.ziel`
- **Belege:** [.262 §10](../recherche/AVERETH_262_CLAUDE_E_BALANCE_VERTIEFUNG_UND_ENTSCHEIDUNGSVORLAGE.md) · [.245](../recherche/AVERETH_245_ORTSSTEUERUNG_UND_SPIELTESTS.md)

<a name="ui-26"></a>

### UI-26 · E-HUD: Gefahrenzeile, Rangaufstiegshinweis, Begleiterrang

- **Umsetzung:** teilweise · **Entscheidung:** beschlossen – Nutzer (.263) · **Forschung:** A/E
- **Besitzstand:** .263 Gefahren-/Skill-/Ausrüstungsanzeigen
- **Offener Rest:** Hinweis „F-Gegner nur halbe XP“; Rangaufstiegshinweis (halbe XP) und Begleiterrang nicht belegt
- **Aliase:** `INV:H-A24`
- **Historische Kennungen:** `R262.hud`
- **Belege:** [.262 §10](../recherche/AVERETH_262_CLAUDE_E_BALANCE_VERTIEFUNG_UND_ENTSCHEIDUNGSVORLAGE.md) · [Kanon §9 (.263-Anzeigen)](../02_DESIGN_KANON.md#9-ui-und-technische-komfortprinzipien)

<a name="ui-27"></a>

### UI-27 · Gröbere Orts- und Dungeonanzeige (Schalter/Nischen als Szenendetail)

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** zurückgestellt – Reviewer (Analyse .200) (kein Orts-/Dungeonumbau) · **Forschung:** A
- **Aliase:** `HIS:IK-A04`
- **Belege:** [Bericht HIS §4 (IK-A04)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen)

<a name="ui-28"></a>

### UI-28 · Dunkler, geringfügig durchscheinender Chathintergrund

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** gewünscht – Nutzer (spontanes Feedback User23, 02.12.2026) (Konkreter Transparenzwert und Umsetzung offen; zuerst bestehende ST-Theme-Einstellungen prüfen, kein Engine-CSS-Auftrag.) · **Forschung:** A
- **Offener Rest:** Gewünschte dunkle Lesefläche mit nur leicht durchscheinenden Hintergrundfarben abstimmen bzw. vorhandene Theme-Einstellung nutzen.
- **Beobachtung:** IMM-Hintergrundbilder auf .283 vorhanden (UI-19); eigene Einstellung für die Transparenz der Chatfläche nicht implementiert. Persönliches Theme im Upload nicht enthalten. Keine Profiländerung oder pauschale Transparenzregel durch den Review.
- **Bedingung:** Lesbarkeit erhalten; bestehende SillyTavern-Themesteuerung zuerst nutzen.
- **Leitplanke:** Rein kosmetisch; keine Änderung von Spielzustand oder Modellkontext.
- **Spielerwunsch:** Dunkler Chat, minimal durchsichtig, nur etwas Farbe aus dem neuen Hintergrundbild; Darstellung ausprobieren.
- **Abweichende Einstufung der Quellberichte:** Komfortwunsch
- **Siehe:** [UI-19](#ui-19), [UI-I7](#ui-i7)
- **Belege:** [User23: spontanes Feedback und getrennte Bewertung](../testrun_10b/user-20261202-141141-283/USER_FEEDBACK_REVIEW.md)

<a name="ui-i1"></a>

### UI-I1 · Schematische Welt- und Reisekarte

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** vorgeschlagen – Nutzer (Ideenvorrat 30.11.) (Erweiterungsidee, kein Implementierungsauftrag) · **Forschung:** A
- **Möglicher Nutzen / Leitplanke (wortgleich):** Bekannte Siedlungen, Orte und tatsächlich bekannte Verbindungen außerhalb von Dungeons; bessere Orientierung und Reiseentwürfe, keine erfundene Geometrie oder Offenlegung unbekannter Orte.
- **Offener Rest:** Weltkarte bekannter Orte und Verbindungen
- **Beobachtung:** Forschung I: schematische Kartenentwürfe als Autorenartefakt; im Spiel nur Projektion aus Spielerwissen. User24 (.283): Vorschlag des Spielers, im Reise-HUD zuerst übergeordnete Ziele zu zeigen und von dort wie im Dungeon eine Ortsansicht mit den jeweils bekannten Unterorten zu öffnen. Ziel ist mehr Platz bei vielen bekannten Wegen. Keine Umsetzungsentscheidung.
- **Leitplanke:** keine erfundene Geometrie, keine unbekannten Orte
- **Aliase:** `INV:H-A07`
- **Historische Kennungen:** `UI-I1`, `141.UI.09`
- **Siehe:** [UI-06](#ui-06)
- **Belege:** [04 UI-Ideenvorrat (vor Umstellung)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/b60b07c/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md#ui-ideenvorrat-nach-275-30112026) · [Forschung I, Beleg 02](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT/02_KARTENENTWUERFE.md) · [User24: spontaner Vorschlag zur hierarchischen Reisekarte](../testrun_10b/user-20261202-204327-283/USER_FEEDBACK_REVIEW.md)

<a name="ui-i2"></a>

### UI-I2 · Erweitertes Abenteuerjournal

- **Umsetzung:** teilweise · **Entscheidung:** vorgeschlagen – Nutzer (Ideenvorrat 30.11.) (Erweiterungsidee, kein Implementierungsauftrag) · **Forschung:** A/G
- **Möglicher Nutzen / Leitplanke (wortgleich):** Erlebte Ereignisse, offene Handlungsstränge, Zusagen und Ziele leichter wiederfinden; aus den bestehenden Records ableiten, keine zweite Zustandsquelle.
- **Besitzstand:** #journal, #quests; #journal (Ziele, bekannte Orte, offene/erledigte Fäden), Aufträge-Bereich E6
- **Offener Rest:** erweitertes Journal; erweitertes Abenteuerjournal UI-I2 aus vorhandenen Records; Q5 als Ganzes siehe H-A03/H-A05/H-A07
- **Beobachtung:** Forschung G: Journal als Lebensbilanz: Taten, gefundene Anker, Lehrer, Unikate (G-29), ohne Zähler.
- **Leitplanke:** keine zweite Zustandsquelle
- **Quellenhinweise aus Bericht D:** K11
- **Aliase:** `INV:H-A04`, `REG:UI-05`
- **Historische Kennungen:** `K20.K11`, `141.UI.10`, `UI-I2`
- **Siehe:** [ENT-77](#ent-77), [QUEST-12](#quest-12), [WELT-24](#welt-24), [ENT-156](#ent-156)
- **Belege:** [04 UI-Ideenvorrat (vor Umstellung)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/b60b07c/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md#ui-ideenvorrat-nach-275-30112026) · [Codebeleg C06](../recherche/AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/codebelege_ausgabe.md) · [Bericht D §3 (UI-05)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#35-bedienung) · [Forschung D (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR.md) · [Nutzerentscheidung und GPT-Präzisierung N5](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n5) · [Forschung G (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md) · [Bestätigte Forschung-G-Entscheidung](../recherche/AVERETH_276_FORSCHUNG_G_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#g9)

<a name="ui-i3"></a>

### UI-I3 · NPC-Verzeichnis

- **Umsetzung:** teilweise · **Entscheidung:** vorgeschlagen – Nutzer (Ideenvorrat 30.11.) (Erweiterungsidee, kein Implementierungsauftrag) · **Forschung:** A
- **Möglicher Nutzen / Leitplanke (wortgleich):** Übersicht bereits kennengelernter Personen, bekannte Rollen, gemeinsame Erlebnisse und letzter bekannter Aufenthaltsort; keine verborgene Haltung oder internen Persönlichkeitsdaten.
- **Besitzstand:** #npc, Personenkarten mit Spielerwissen
- **Offener Rest:** Verzeichnis; Korrektur siehe NPC-08; Übersicht bekannter Personen (Rolle, Erlebnisse, letzter Ort); heute #npc einzeln und Personenkarten F9
- **Beobachtung:** C4 gemeinsame bekannte Geschichte auch in #npc/Personenkarte; kein Vollregister privater NPC-Gedanken. Verzeichnis darüber hinaus weiterhin Ideenvorrat.
- **Leitplanke:** nur Spielerwissen (F9)
- **Quellenhinweise aus Bericht D:** U18_04 Z11
- **Aliase:** `INV:H-A08`, `REG:NPC-09`
- **Historische Kennungen:** `UI-I3`
- **Siehe:** [NPC-08](#npc-08), [NPC-14](#npc-14), [ENT-90](#ent-90), [ENT-94](#ent-94)
- **Belege:** [04 UI-Ideenvorrat (vor Umstellung)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/b60b07c/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md#ui-ideenvorrat-nach-275-30112026) · [Bericht D §3 (NPC-09)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#32-npc-und-party) · [Forschung C (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md) · [Nutzerentscheidung und GPT-Präzisierung C4](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c4) · [Nutzerentscheidung und GPT-Präzisierung C8](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c8)

<a name="ui-i4"></a>

### UI-I4 · Bestiarium

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** vorgeschlagen – Nutzer (Ideenvorrat 30.11.) (Erweiterungsidee, kein Implementierungsauftrag) · **Forschung:** A/G
- **Möglicher Nutzen / Leitplanke (wortgleich):** Entdeckte Monster und tatsächlich erworbenes Wissen über sie; keine vorzeitige Offenlegung unbekannter Werte, Fähigkeiten oder Begegnungen.
- **Offener Rest:** Ansicht aus vorhandenem Wissen
- **Beobachtung:** Forschung G: Bestiarium mit Populationsbesonderheiten als Spielerwissen (G-29).
- **Leitplanke:** Spieleransicht erworbenen Wissens, keine Arten-Inhaltsdatenbank (ENT-22); nicht mit der verworfenen Bestiarium-Datenbank M-A verwechseln
- **Aliase:** `INV:H-A09`
- **Historische Kennungen:** `UI-I4`
- **Siehe:** [ENT-22](#ent-22), [MON-07](#mon-07), [ENT-156](#ent-156)
- **Belege:** [04 UI-Ideenvorrat (vor Umstellung)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/b60b07c/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md#ui-ideenvorrat-nach-275-30112026) · [Forschung G (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md) · [Bestätigte Forschung-G-Entscheidung](../recherche/AVERETH_276_FORSCHUNG_G_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#g9)

<a name="ui-i5"></a>

### UI-I5 · Erweiterter Ausrüstungsvergleich

- **Umsetzung:** teilweise · **Entscheidung:** vorgeschlagen – Nutzer (Ideenvorrat 30.11.) (Erweiterungsidee, kein Implementierungsauftrag) · **Forschung:** A/G
- **Möglicher Nutzen / Leitplanke (wortgleich):** Verständlicher Vergleich von getragenen und verfügbaren Gegenständen, vorhandenen Werten und relevanten Auswirkungen; keine zweite Berechnung der Spielmechanik.
- **Besitzstand:** Grundvergleich im Inventar; E7-Vergleichstext
- **Offener Rest:** erweiterter Vergleich; erweiterter Vergleich UI-I5
- **Beobachtung:** Forschung G: Beobachtung: Bossloot-Sonderwaffen wurden in User15/18/21 nicht angelegt; in User22 beobachten (G11).
- **Leitplanke:** keine zweite Berechnung
- **Aliase:** `INV:H-A10`
- **Historische Kennungen:** `UI-I5`
- **Siehe:** [ENT-158](#ent-158)
- **Belege:** [04 UI-Ideenvorrat (vor Umstellung)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/b60b07c/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md#ui-ideenvorrat-nach-275-30112026) · [E-HUD .262](../recherche/AVERETH_262_CLAUDE_E_BALANCE_VERTIEFUNG_UND_ENTSCHEIDUNGSVORLAGE.md) · [Forschung G (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md) · [Bestätigte Forschung-G-Entscheidung](../recherche/AVERETH_276_FORSCHUNG_G_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#g11)

<a name="ui-i6"></a>

### UI-I6 · Individuell konfigurierbare HUDs

- **Umsetzung:** teilweise · **Entscheidung:** vorgeschlagen – Nutzer (Ideenvorrat 30.11.) (Erweiterungsidee, kein Implementierungsauftrag) · **Forschung:** A
- **Möglicher Nutzen / Leitplanke (wortgleich):** Anzeigeumfang, historische HUDs und Informationsdichte nach Spielerpräferenz anpassen; F4 zunächst wie beschlossen beibehalten.
- **Besitzstand:** #audit als Prüfansicht; F4 ältere HUDs eingeklappt/gedämpft
- **Offener Rest:** individuell konfigurierbare Anzeige (F4 b/c: ältere HUDs ausblenden, Einstellung immer/nur ältere/nie)
- **Beobachtung:** E4-C: gezielte Standard-Ausblendung redundanter alter HUDs beschlossen; vollständige individuelle HUD-Konfiguration darüber hinaus bleibt Ideenvorrat.
- **Bedingung:** nach Spielerfahrung (F4)
- **Aliase:** `INV:H-A11`
- **Historische Kennungen:** `UI-I6`, `RUIEV.F4c`
- **Siehe:** [UI-23](#ui-23), [ENT-72](#ent-72)
- **Belege:** [04 UI-Ideenvorrat (vor Umstellung)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/b60b07c/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md#ui-ideenvorrat-nach-275-30112026) · [F4](../recherche/AVERETH_UI_ENTSCHEIDUNGSVORLAGE_OFFENE_FRAGEN.md) · [Codebeleg C06](../recherche/AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/codebelege_ausgabe.md) · [Nutzerentscheidung und GPT-Präzisierung E4](../testrun_10b/user-20261130-143042-276/PATCHENTSCHEIDUNG_277.md#e4)

<a name="ui-i7"></a>

### UI-I7 · Optionale Hintergrundmusik und Umgebungsgeräusche

- **Umsetzung:** umgesetzt · **Entscheidung:** beschlossen – Nutzer (Fachplan IMM, 02.12.2026) (Bestätigte IMM1–IMM12 nach Inhalt, O3-A/O4-B und GPT-IMM-01–05; umgesetzt in Build .283 (technische Abnahme 9fce9429; Restkorrektur GPT-283-R1–R3 e2f1db16, GPT-Restpatchreview mit R6-Korrektur 9c25d4ea, Installationsreferenz 6699fb75; begrenzter GPT-Abschlussreview §7 erledigt; weitere manuelle A1–A12-Fälle offen). Aktualisierung User23: GPT-Abschlussreview §7 bereits abgeschlossen; persönliche Funktion jetzt positiv berichtet, konkrete Mischungswünsche noch offen.) · **Forschung:** A
- **Möglicher Nutzen / Leitplanke (wortgleich):** Atmosphärische, abschaltbare lokale Audiowiedergabe, ggf. nach bestätigter Szene oder Kampf; getrennt vom bereits implementierten Hintergrundbildsystem.
- **Besitzstand:** .283 IMM (9fce9429): zwei unabhängige lokale Kanäle Musik und Umgebung (src/ui/view/audio_engine.js) mit Vorrangtabellen (src/ui/model/audio_select.js): Kampf/Boss nur Musik und Boss nur bei Gegnertyp boss, Dungeon, Gilde, Taverne, Nacht, Markt, Dorf, Stadt, Reise/abends, Wildnis; Umgebung nach Ort, Nacht, Wasser über Ortsnamen, Lagerfeuer und Regen nur mit aktuellem strukturiertem Beleg (O4-B); A/B-Überblendung 2–3 s, kein Neustart bei gleicher Kategorie, Rückkehr nach Kampf an der Merkstelle, Autoplay-Warten, Fehlerfolge, Generations- und Besitzermarken gegen veraltete asynchrone Schritte (GPT-IMM-03), Dynamic Audio auch während eigener Wiedergabe erkannt (GPT-IMM-04); schwarz-goldene aufklappbare Leiste unter der Statusleiste mit Lautstärke, Stumm, Sperre, Titelwahl, Automatik, Aus (O3-A, src/ui/view/atmosphere_bar.js); Einstellungen pro Gerät (localStorage), „Mediendateien prüfen“. Restkorrektur nach GPT-Diffreview (e2f1db16, GPT-283-R1–R3): Medienbeleg je Element (Titelende, Ladefehler und Metadaten wirken auch nach Entstummen oder Dynamic Audio), Handwahl und Wiederaufnahme über einen gemeinsamen Auswahlweg mit Prüfung von Stumm/Aus/Dynamic Audio vor jeder Medienanfrage, Chat-/Kampagnenwechsel entwertet auch pausierte und ausstehende Kanäle (Rückkehrmerker, Handwahl verworfen; Lautstärke, Stumm und Sperren bleiben); Gasthaus über belegten Wirt → Tavernenmusik (ENT-399). R6 nach dem GPT-Restpatchreview (9c25d4ea): der gewählte Titel bleibt nach automatischem Wechsel (Titelende, vorgezogene Überblendung, Kampfrückkehr, Rotation) der laufende bzw. pausierte; startOf bestimmt ohne Seiteneffekt den Titel des nächsten Starts; Leiste, Sperre und Weiterwahl lesen dieselbe Auswahl; eine bei Stumm oder Dynamic Audio getroffene Wahl wartet sichtbar.
- **Beobachtung:** Technisch abgenommen (T5–T9, Medien-Smoke im echten SillyTavern 1.19.1 mit Kleinstdateien 50/50: Kampf und Rückkehr, Dynamic Audio Pause nach 157–311 ms und Wiederaufnahme nach 775–942 ms, Aus ohne geladenes Element). Headless-Chromium blockierte Autoplay nicht; Wartezustand nur mit Attrappen geprüft (A7 offen). Klang, Laufzeiten, Lautheit, Schleifen und Lizenzen nicht geprüft; keine absolute Nullüberlappung mit Dynamic Audio behauptet. GPT-Diffreview: Architektur-GO; GPT-283-R1–R3 in der Restkorrektur behoben (Rot/Grün je Befund, T7 unverändert grün, Medien-Smoke am Produktstand e2f1db16 50/50: Dynamic Audio Pause nach 318 ms, Wiederaufnahme nach 308 ms); echte Medienwiedergabe nicht ausgeführt; GPT-Restpatchreview: R1–R3 bestätigt; R6 (Anzeige, Sperre und Weiterwahl nach automatischem Titelwechsel) in 9c25d4ea korrigiert (GPT-Gegenprobe am Stand 30186455 rot, danach grün; drei Rot-/Grün-Fälle; T7/R283 grün); Bedienung von Hand (A8) bleibt offen; begrenzter unabhängiger GPT-Abschlussreview §7 abgeschlossen (eigene gezielte Tests 37/37, neue Regressionen am alten Code 4/4 rot, beide eigenen Gegenproben grün). User23: Bild/Musik funktionieren laut Spieler; echte Wiedergabe damit erstmals persönlich berichtet. Keine Mediendateien oder Lautheitsmessung vorhanden. Auswahlprobe Siedlung→Gilde, keine zwei Reisen; tatsächliche Titelabfolge unbekannt. Keine pauschale A1–A12-Abnahme.
- **Bedingung:** Installation und Spielfreigabe nur nach ausdrücklicher Nutzerfreigabe; Sprachausgabe (TTS) bleibt verworfen.
- **Leitplanke:** Zwei unabhängige Kanäle, optionale lokal gespeicherte Einstellungen. Kampf ändert grundsätzlich nur die Musik. Kein Spielzug wartet auf Medien, keine Modellrequests oder Prompt-Tokens. Keine fremden ST-Einstellungen ändern, keine Mediendateien in Git.
- **Spielerwunsch:** User23: Umgebung im Mix oft zu leise, bei ruhiger Reisemusik besser; Orte wie Schmiede eventuell nur mit Umgebung. Zwei Musikstarts beim ersten Gang nicht störend, ggf. nur Ankunftsort. Konkrete Mischungs-/Ortsregel nicht beschlossen.
- **Aliase:** `INV:H-A12`
- **Historische Kennungen:** `UI-I7`
- **Siehe:** [ENT-385](#ent-385), [ENT-387](#ent-387), [ENT-388](#ent-388), [ENT-391](#ent-391), [ENT-392](#ent-392), [ENT-393](#ent-393), [UI-19](#ui-19), [ENT-399](#ent-399)
- **Belege:** [04 UI-Ideenvorrat (vor Umstellung)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/b60b07c/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md#ui-ideenvorrat-nach-275-30112026) · [ST-UI-Analyse §2](../recherche/ST_UI_HUD_REISEN_ANALYSE_20261129.md) · [Bestätigte Nutzerentscheidungen O1–O4 und GPT-IMM-01–05 (02.12.2026)](../recherche/AVERETH_FACHPLAN_IMM_AUDIOVISUELLE_ATMOSPHAERE.md#bestaetigte-nutzerentscheidungen-imm) · [Abnahme und Installation .283 (IMM), Restkorrektur §12, R6/R7 §13](../recherche/AVERETH_283_IMM_ABNAHME_UND_INSTALLATION.md) · [GPT-Diffreview .283 (Architektur-GO, GPT-283-R1–R5) und Restpatchreview §6 (R6/R7)](../recherche/AVERETH_283_IMM_GPT_DIFFREVIEW.md) · [Unabhängiger IMM-Abschlussreview R6/R7](../recherche/AVERETH_283_IMM_GPT_DIFFREVIEW.md#7-abschlussreview-r6r7-am-02122026) · [User23: persönliche Atmosphäre und Klangwünsche](../testrun_10b/user-20261202-141141-283/USER_FEEDBACK_REVIEW.md)

<a name="ui-i8"></a>

### UI-I8 · Inventarsuche und Filter

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** vorgeschlagen – Nutzer (Ideenvorrat 30.11.) (Erweiterungsidee, kein Implementierungsauftrag) · **Forschung:** A
- **Möglicher Nutzen / Leitplanke (wortgleich):** Gegenstände auch in langen Kampagnen schnell finden, z. B. nach Kategorie, Name oder Auftragsbezug; baut auf E7 auf.
- **Offener Rest:** Suche/Filter in langen Kampagnen auf Basis von E7
- **Beobachtung:** B14: erst Gruppendarstellung mechanisch gleichwertiger Stapel mit tatsächlichen IDs/Quantitäten; keine Pflicht zu echter Verschmelzung.
- **Aliase:** `INV:H-A13`
- **Historische Kennungen:** `UI-I8`
- **Siehe:** [ENT-366](#ent-366)
- **Belege:** [04 UI-Ideenvorrat (vor Umstellung)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/b60b07c/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md#ui-ideenvorrat-nach-275-30112026) · [Wirtschafts-/Gegenstands-/Progressionsgegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression)

<a name="ui-29"></a>

### UI-29 · Verständliche Meldung bei Bindungsfehlern zwischen HUD-Auswahl und Worten (HUD-B09)

- **Umsetzung:** teilweise · **Entscheidung:** beschlossen – Nutzer (Auftrag „Designvereinfachungen, nutzerorientierter OpenRouter-Naturtest und experimentelle Weiterentwicklung“, 10.12.2026; D6) (ENT-433 (D6, Variante C); umgesetzt nur im Experimentstand, keine Produktübernahme. Zuvor Reviewer-Vorschlag aus dem Mechanik-Naturtest.) · **Forschung:** A
- **Besitzstand:** Nur Experimentstand `experiment/287-architecture-simplification`, nicht im regulären Stand A0 `851f6278` (D6 `f28ad574`/`315f6773`, HUD-18 in N5 `4f58f7d3`, HUD-19 in N6 `adb2d3ca`, empfohlener Stand N8 `b7dc9559`): Meldung „Nicht ausgeführt – HUD-Auswahl und Text widersprechen sich …“ mit Auswahl, Textzitat, Widerspruch und Korrekturwegen, interne Ursache als `code`; leere Zusatzfelder, offener Kapitulationsadressat und leerer Plan mit vollständiger Bindung blockieren nicht mehr.
- **Offener Rest:** Übernahme in einen regulären Stand (nicht beschlossen; A0 `851f6278` unverändert); HUD-Grundregeln (UI-30).
- **Beobachtung:** Mechanik-Naturtest: Passen HUD-Auswahl und getippte Worte nicht zusammen, sieht der Spieler nur die interne Zeile („Unbekannte Felder in der Auswahlbindung“, „Der Plan hat Ziel, Fähigkeit oder Gegenstand der Auswahl verändert“); M3-W-32063 #17, M4-E-31008 #17, M4-G-31015-T1 #15/#16. Die Ablehnung ist nach der Bindungsregel richtig, gebucht wird nichts. Fortschreibung 11.12.2026: Durch ENT-433 (D6) entschieden und im Experimentstand umgesetzt; D6 vereinfacht zusätzlich den Abgleich bei Planerrauschen. Nutzertest Phase 2: 8 echte Widersprüche richtig abgelehnt, mit Auswahl, Widerspruch und Korrekturweg, 0 Fehlbuchungen; Erklärungslücken führten zu HUD-18/HUD-19.
- **Leitplanke:** Bei echtem Widerspruch entscheidet die Engine nicht selbst; Rollenspieltext neben HUD-Aktionen bleibt erlaubt (ENT-433). Ursprünglich: Bindungsregel unverändert, nur die Rückmeldung.
- **Siehe:** [ENT-426](#ent-426), [ENT-433](#ent-433), [UI-30](#ui-30)
- **Belege:** [Mechanik-Naturtest, Abschlussbericht](../recherche/AVERETH_MECHANIK_NATURTEST_UND_OPTIMIERUNG.md) · [Mechanik-Naturtest, Änderungsindex (Nicht umgesetzt)](../recherche/AVERETH_MECHANIK_NATURTEST_AENDERUNGSINDEX.md) · [Nutzerentscheidungen D1–D7](../recherche/AVERETH_NUTZERTEST_D1_D7_ENTSCHEIDUNGEN.md) · [Nutzertest, Abschlussbericht](../recherche/AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md)

<a name="ui-30"></a>

### UI-30 · HUD-Grundregeln nach D6: Nebenaktion plus getippter Angriff, Gesten bei einer HUD-Kapitulation, Einladung und Angriff in einer Nachricht

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** zurückgestellt – Nutzer (Auftrag „Gezielter Abschlusskorrekturpatch N9 vor persönlichem Usertest“, 11.12.2026) (ENT-441: nicht Teil der Abschlusskorrektur N9.) · **Forschung:** A
- **Offener Rest:** Fragen: (1) HUD-Nebenaktion als Hauptauswahl plus getippter Angriff automatisch kombinieren (D6-Variante V3, nicht umgesetzt)? (2) Gesten bei einer HUD-Kapitulation („I drop my knife“) als Rollenspiel statt Gegenleistung? (3) Einladung und Angriff in einer Nachricht trotz „eine Art je Nachricht“?
- **Beobachtung:** Nutzertest 11.12.2026: Die Kapitulation mit fallengelassener Waffe bleibt im Experimentstand eine erklärte Ablehnung (D6-Restrisiko). Einladung und Angriff in einer Nachricht: N2-M-42003 #51, unverändert.
- **Bedingung:** Umsetzung bewusst zurückgestellt (Auftrag N9, 11.12.2026): nicht Voraussetzung für den persönlichen Usertest auf N9; Aufnahme erst nach dem Usertest und der Nutzerentscheidung.
- **Leitplanke:** Bei echtem Widerspruch entscheidet die Engine nicht selbst (ENT-433).
- **Siehe:** [ENT-433](#ent-433), [UI-29](#ui-29), [KAMPF-07](#kampf-07), [KAMPF-01](#kampf-01), [ENT-441](#ent-441)
- **Belege:** [Nutzertest, Abschlussbericht](../recherche/AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md) · [Nutzerentscheidungen D1–D7](../recherche/AVERETH_NUTZERTEST_D1_D7_ENTSCHEIDUNGEN.md) · [Nutzertest, Änderungsindex](../recherche/AVERETH_NUTZERTEST_AENDERUNGSINDEX.md) · [N9 Abschlusskorrektur](../recherche/AVERETH_N9_ABSCHLUSSKORREKTUR.md)

## TECH – Technik und Performance

<a name="tech-01"></a>

### TECH-01 · Modellaufrufe, Latenz und Kosten je Handlung messen und senken

- **Umsetzung:** teilweise · **Entscheidung:** beschlossen – Nutzer (fortlaufend; Forschung F) · **Forschung:** F
- **Besitzstand:** Patch 8.2a, .203-Serie (Streaming, Board-Slotrepair), Rollenmessung
- **Offener Rest:** Zeit je Handlung gegen die Wartezeitziele des Nutzers (20/30/40/<60 s, unverbindlich), X-Länge/Reasoning, kleines Planner-/X-Modell
- **Beobachtung:** Forschung F: echte Modelllatenz und geschätzte Offline-Hostkosten getrennt; reale Speicheranzahl und sichere Folgeeingabe noch messen. Fachplan F: fünf statt drei Speicherungen je Zug im Code, ca. 56 s bei 5.000 Nachrichten hochgerechnet, keine Hostmessung. User22 durchschnittlich P 13.442/N 11.394/X 15.148 Eingabetokens. 32K als konservative Tarifannahme; Gesamtkontext pro Rolle und Reserven messen. User23: 19 narrative Antworten mit Komponentensumme Mittel 57,73 s, Median 49,09 s, Maximum 197,27 s, 7/19 über 60 s. Maximalzug: zweimal Brett 112,78 s plus Narrator 72,57 s; Extraktorspitze 77,50 s. 48 physische Requests; Engine_ms berichtet 2–25 ms. Eigene Offlineauswertung, keine Browser-TTFT- oder Providerursachenmessung; User23 Claude-Gegenreview: Maßstab des Nutzers ist die Zeit bis zur nächsten möglichen Eingabe (Weltabgleich sperrt die Eingabe): Mittel 58 s, Median 49 s, 7/19 über 60 s, einmal 197 s; Extraktion 42 % dieser Zeit, 6 der 7 Züge über 60 s nur ihretwegen; Ausreißer M12 erstes Brett, davon 54 s vermeidbare Brettreparatur
- **Bedingung:** Forschung F
- **Spielerwunsch:** User23: Durchschnitt unter einer Minute, keine Drei-Minuten-Spitzen; 30/40 Sekunden früheres Wunschziel; zunächst vorhandene Performanceforschung abgleichen, ggf. gezielt ergänzen. Kein neuer kostenpflichtiger Mess-/Forschungsauftrag.
- **Quellenhinweise aus Bericht D:** T1, K19, 141#102–117, U05/U07
- **Aliase:** `INV:H-F03`, `REG:TECH-01`
- **Historische Kennungen:** `33.T1`, `141.PRF.10`, `141.PRF.11`, `141.PRF.12`, `141.PRF.14`, `S3010.7.zeitjehandlung`, `S3010.7.erzlaenge`, `S141.7.p82`
- **Siehe:** [ENT-256](#ent-256), [ENT-257](#ent-257), [ENT-263](#ent-263), [ENT-319](#ent-319), [ENT-321](#ent-321), [ENT-341](#ent-341), [ENT-343](#ent-343)
- **Belege:** [Messungen](../testrun_10b/durchschnittsmessungen/README.md) · [Performance .203](../recherche/AVERETH_203_PERFORMANCE_EFFIZIENZ_UNABHAENGIGE_RECHERCHE_2026-11-19.md) · [Bericht D §3 (TECH-01)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#36-technik-und-prozess) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-forschung-f) · [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview und Featherless-Recherche](../recherche/AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-f) · [User23: neue natürliche Zeit-/Requestbasis](../testrun_10b/user-20261202-141141-283/PERFORMANCE.md) · [User23: Claude-Gegenreview](../testrun_10b/user-20261202-141141-283/CODEX_GEGENREVIEW.md)

<a name="tech-02"></a>

### TECH-02 · Gegner-Lebenszyklus und kompakte Zählung

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** zurückgestellt – Roadmap (nur bei gemessenem Wachstum; Migrationssorge seit 30.11. entfallen) · **Forschung:** F
- **Offener Rest:** Messung von Entity-/Fold-/Promptwachstum
- **Beobachtung:** Forschung F: Wachstum gemessen; kompakte Gegnerzählung bleibt zurückgestellt.
- **Bedingung:** nur bei gemessenem Wachstum (Forschung F)
- **Leitplanke:** Slot-/Bossnachweise nie vor dauerhaftem Ergebnis löschen
- **Quellenhinweise aus Bericht D:** T2
- **Aliase:** `INV:H-F02`, `REG:TECH-02`, `HIS:IK-F01`
- **Historische Kennungen:** `141.ARC.05`, `33.T2`, `S3010.7c.handles`, `04.mem.lebenszyklus`
- **Siehe:** [PROG-08](#prog-08), [TECH-23](#tech-23)
- **Belege:** [Katalog 30.10. §7c](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/7994fa42b115f21b705c0b770e2b4e31fde67f77/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md) · [Bericht D §3 (TECH-02)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#36-technik-und-prozess) · [Bericht HIS §4 (IK-F01)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-forschung-f)

<a name="tech-03"></a>

### TECH-03 · Altpfad-Rückbau (Ruleset 1, V3/V4-A, Pfad A, Privatquest-Reste) und Entflechtung world.js

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** zurückgestellt – Roadmap (nach Nutzungskarte; seit 30.11. neu abzuwägen) · **Forschung:** F
- **Offener Rest:** 192 Ruleset-Weichen in 28 Dateien; vom C-Pfad mitbenutzte Altmodule; Testfixtures; 181 Ruleset-Weichen (41 Altpfade), Altklassen-Content, 78/356 Testdateien berühren Altpfade
- **Beobachtung:** Forschung F: Altpfad-Rückbau neu abwägbar, Nutzen primär Wartung, kein Rewrite. Fable V4/V7/W1–W14: gemeinsame Halte-/Evidenz-/Anteilspfade dort konsolidieren, wo konkrete Fehler vorliegen; tote First-Strike-/UI-Reste bei passender Arbeit, keine flächendeckende Refaktorierung.
- **Bedingung:** Nutzungsinventar; durch Spielstandsentscheidung 30.11. neu bewertbar
- **Leitplanke:** gemeinsam genutzte Funktionen nicht als Legacy entfernen (Kanon §0); gemeinsam genutzte Pfade (Delivery/Escort) nicht entfernen; Mechaniktests erhalten
- **Quellenhinweise aus Bericht D:** T3, B2/E, B261
- **Aliase:** `INV:H-F08`, `REG:TECH-03`, `HIS:IK-F02`
- **Historische Kennungen:** `33.T3`, `FPARCH.B2E`, `RFABLE.V6V8`
- **Siehe:** [ENT-262](#ent-262), [ENT-316](#ent-316), [ENT-318](#ent-318)
- **Belege:** [Beleg 03 §3 (HIS)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN/03_GEGENPROBEN_LINKS_AUFFINDBARKEIT_LEGACY.md#3-umfang-der-altformat-pfade-im-produktcode-276) · [Architektur .126 §B2/E](../patch_plans_10b/PATCH_ARCHITEKTUR_126_KONSOLIDIERT.md) · [Codebeleg C02](../recherche/AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/codebelege_ausgabe.md) · [Codebeleg C03](../recherche/AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/codebelege_ausgabe.md) · [Codebeleg C04](../recherche/AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/codebelege_ausgabe.md) · [Bericht D §3 (TECH-03)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#36-technik-und-prozess) · [Bericht HIS §4 (IK-F02)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-forschung-f) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_279_FABLE_CODE_REVIEW.md#bestaetigte-nutzerentscheidungen-fable-code-review)

<a name="tech-04"></a>

### TECH-04 · Explorative Architekturvergleiche (Gen4, Resolver, Craft, dynamischer GM)

- **Umsetzung:** umgesetzt · **Entscheidung:** beschlossen – Nutzer (als isolierte Versuche; Produktpfad archiviert (ENT-15)) · **Forschung:** F
- **Besitzstand:** Prototypen B/C1 und Dynamic-GM als isolierte Versuche (archiviert 17.11.), Modell-A/B .203/.268
- **Beobachtung:** weitere Vergleiche nur als ausdrücklicher Auftrag und isolierte Messung
- **Bedingung:** ausdrücklicher Auftrag
- **Abweichende Einstufung der Quellberichte:** INV „teilweise“, REG „erforscht/ersetzt“, HIS „ersetzt“. Entschieden: als Forschung umgesetzt, als Produktpfad archiviert (ENT-15).
- **Quellenhinweise aus Bericht D:** T5
- **Aliase:** `INV:H-F09`, `REG:TECH-04`
- **Historische Kennungen:** `33.T5`
- **Siehe:** [ENT-15](#ent-15)
- **Belege:** [33 Kandidaten T5](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/834fcd33de0f5043becf981bb16d675a6cdf0f73/07_ROADMAP_NACH_10B_ENTWURF.md) · [Experimentarchiv](../recherche/ARCHITEKTUR_EXPERIMENTE_ARCHIV_2026-11-17.md) · [Bericht D §3 (TECH-04)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#36-technik-und-prozess)

<a name="tech-05"></a>

### TECH-05 · Kontext- und Tokenökonomie: Promptpflege, Kontextverdichtung, T7, Fold-Messung

- **Umsetzung:** teilweise · **Entscheidung:** zurückgestellt – Roadmap (bis belegter Engpass; Forschung F) · **Forschung:** F
- **Besitzstand:** Kontextabschnitte mit Budget (buildContext), Narrator-Vertrag v4, Messwerkzeuge .203
- **Offener Rest:** T7, szenenabhängige Module, Raumfakten-Abruf; Messung vor Cache
- **Beobachtung:** Forschung I I-P0: konkrete Promptbeispiele wiederholen sich als Weltinhalt; GPT-I-09 bestätigt gezielte Neutralisierung ohne Vertragsverlust, eigener Produktauftrag. GPT-I-08: Kontextkosten gegen F prüfen. Forschung F: gemessene Katalog- und Kontextverdrängung; F5 situationsabhängiges Budget, feste Anweisungen separat; .278/.279 nachmessen. Fachplan I: tatsächliches Reed-Flats-Board-Echo, Lieferbeispiele derzeit unerreichbar; I-P0 neutralisiert gezielt. Lore Bridge und branch_register als technische Beobachtung für spätere Kontextpflege. Fachplan F: flexibles Enginebudget getrennt vom Providerfenster; Qualität und Relevanz vor pauschaler Tokenkürzung, World Info und Gesamtprompt messen. GEAR MARKET situationsbezogen; F5 konkretisiert Umsetzung. .281: F5a/F5b umgesetzt (TECH-24); I-P0 neutralisiert die Promptbeispiele ohne Vertragsverlust (Etappe 12). User23: 19 narrative Antworten mit Komponentensumme Mittel 57,73 s, Median 49,09 s, Maximum 197,27 s, 7/19 über 60 s. Maximalzug: zweimal Brett 112,78 s plus Narrator 72,57 s; Extraktorspitze 77,50 s. 48 physische Requests; Engine_ms berichtet 2–25 ms. Eigene Offlineauswertung, keine Browser-TTFT- oder Providerursachenmessung.
- **Bedingung:** belegter Nutzen; Forschung F; nur bei gemessenem Engpass
- **Leitplanke:** keine Kürzung als Selbstzweck
- **Spielerwunsch:** User23: Durchschnitt unter einer Minute, keine Drei-Minuten-Spitzen; 30/40 Sekunden früheres Wunschziel; zunächst vorhandene Performanceforschung abgleichen, ggf. gezielt ergänzen. Kein neuer kostenpflichtiger Mess-/Forschungsauftrag.
- **Quellenhinweise aus Bericht D:** T7, AIR §4.4, Arch. 126 Z. 171
- **Aliase:** `INV:H-F05`, `INV:H-F07`, `REG:TECH-05`, `HIS:IK-F04`
- **Historische Kennungen:** `141.PRF.04`, `141.PRF.05`, `141.PRF.06`, `141.PRF.08`, `141.PRF.15`, `S2811.T7`, `S3010.7a.kontext`, `04.mem.kontext`, `ROAD.kontext`, `FPU07B.raumfakten`, `141.PRF.09`
- **Siehe:** [NPC-10](#npc-10), [ENT-226](#ent-226), [ENT-227](#ent-227), [ENT-252](#ent-252), [TECH-24](#tech-24), [ENT-261](#ent-261), [ENT-266](#ent-266), [ENT-267](#ent-267), [ENT-282](#ent-282), [ENT-287](#ent-287), [ENT-302](#ent-302), [ENT-322](#ent-322), [ENT-325](#ent-325), [ENT-341](#ent-341), [ENT-343](#ent-343)
- **Belege:** [T7](../recherche/USER07_T7_PROMPTS_KONTEXT_UND_TOKENVERBRAUCH.md) · [Roadmap (Kontextumbau erst bei Nutzen)](../07_ROADMAP_NACH_10B_ENTWURF.md) · [.261 §8](../recherche/AVERETH_261_CLAUDE_BEWERTUNG_GPT_GEGENREVIEW_UND_NAECHSTE_SCHRITTE.md) · [Bericht D §3 (TECH-05)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#36-technik-und-prozess) · [Bericht HIS §4 (IK-F04)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md#bestaetigte-nutzerentscheidungen-forschung-i) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-forschung-f) · [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview](../recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-i) · [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview und Featherless-Recherche](../recherche/AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-f) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md) · [User23: neue natürliche Zeit-/Requestbasis](../testrun_10b/user-20261202-141141-283/PERFORMANCE.md)

<a name="tech-06"></a>

### TECH-06 · Extractor-Skip / Combat-Extractor-lite / kompakter X-Output

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** vorgeschlagen – Reviewer (nur kontrollierter Versuch mit Nutzerzustimmung) · **Forschung:** F
- **Offener Rest:** nur als isoliertes Experiment mit identischen Weltresultaten
- **Beobachtung:** Forschung F: 1.082 natürliche X-Antworten; Nullfelder und Räumungs-quest.ready als Kandidaten; 24/24 weltgleiche Offline-Gegenprobe, semantischer A/B offen.
- **Bedingung:** gemessener Nutzen
- **Leitplanke:** keine Heuristik aus Narratortext
- **Einwand:** Reviewer (21.10.): nicht per Dialog- oder Großbuchstabenheuristik entscheiden (ENT-27); Einsparung liegt möglicherweise nur in Promptanweisungen, daher nur als A/B
- **Quellenhinweise aus Bericht D:** K18, A200 §6.4
- **Aliase:** `INV:H-F06`, `REG:TECH-06`, `HIS:IK-F03`
- **Historische Kennungen:** `R200.xskip`, `K20.K18`, `S3010.7.xkompakt`, `S2111.x2`
- **Siehe:** [ENT-27](#ent-27), [TECH-22](#tech-22), [ENT-260](#ent-260), [ENT-268](#ent-268)
- **Belege:** [.261 §9](../recherche/AVERETH_261_GESAMTARCHITEKTUR_EFFIZIENZ_UND_BETA_REIFE_CLAUDE.md) · [T7 (X2)](../recherche/USER07_T7_PROMPTS_KONTEXT_UND_TOKENVERBRAUCH.md) · [Bericht D §3 (TECH-06)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#36-technik-und-prozess) · [Bericht HIS §4 (IK-F03)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-forschung-f)

<a name="tech-07"></a>

### TECH-07 · Provider-Caching A/B

- **Umsetzung:** umgesetzt · **Entscheidung:** beschlossen – Nutzer (erforscht .203) · **Forschung:** F
- **Beobachtung:** Ergebnis in Forschung F weiterführen Forschung F: Präfixstabilität ca. 81–84 % geschätzt, keine gemeldeten Cache-Treffer in User21/22; Route/Tarifvergleich separat freigeben. Featherless Chat öffentlich 32K Gesamtfenster, /v1/plan-Dokumentationsbeispiel 49.152; tatsächliche Kontogrenze ungeprüft. Developer-Modellgrenze nicht mit Chat-Tarif verwechseln. Kein automatischer Providerwechsel; ENT-257 getrennt budgetiert.
- **Quellenhinweise aus Bericht D:** 141#102–117, P5
- **Aliase:** `REG:TECH-07`
- **Historische Kennungen:** `141.PRF.07`
- **Siehe:** [ENT-257](#ent-257), [ENT-272](#ent-272), [ENT-343](#ent-343), [ENT-342](#ent-342)
- **Belege:** [Bericht D §3 (TECH-07)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#36-technik-und-prozess) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-forschung-f) · [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview und Featherless-Recherche](../recherche/AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-f)

<a name="tech-08"></a>

### TECH-08 · Alte Einzelbefunde ohne Folgebeleg (Batch28-Objektidentität, K02-Promptregel, Finanz-Audit §11-2/3/5)

- **Umsetzung:** ungeklärt · **Entscheidung:** zur Entscheidung – Nutzer (schließen oder bis zur Reproduktion offen halten) · **Forschung:** –
- **Offener Rest:** sollte gegen 10B-Umsetzungen geprüft werden; Prompts seither mehrfach neu gefasst, kein Befund dokumentiert; keine spätere Reproduktion dokumentiert
- **Bedingung:** Testfall in natürlichem Lauf
- **Aliase:** `INV:H-K15`, `INV:H-E11`, `REG:TECH-08`, `HIS:IK-F07`
- **Historische Kennungen:** `K20.K02`, `S33.batch28`
- **Belege:** [141-Archiv §3a](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0ebf4496f185a69ebac235a337ab9dd2e2b470c7/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md) · [33 Kandidaten §4](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/834fcd33de0f5043becf981bb16d675a6cdf0f73/07_ROADMAP_NACH_10B_ENTWURF.md) · [33 Kandidaten §1](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/834fcd33de0f5043becf981bb16d675a6cdf0f73/07_ROADMAP_NACH_10B_ENTWURF.md) · [Bericht D §3 (TECH-08)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#36-technik-und-prozess) · [Bericht HIS §4 (IK-F07)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen)

<a name="tech-09"></a>

### TECH-09 · Wartezeitziele je Zugart (20/30/40/< 60 s)

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** gewünscht – Nutzer (Spielerfeedback) (unverbindliches Ziel, keine SLA) · **Forschung:** F
- **Beobachtung:** Forschung F: Hostwartezeit bei langen Chats prognostiziert, reale E2E-Zeit noch messen; Wartezeitziele unverbindlich.
- **Spielerwunsch:** User07, User12
- **Quellenhinweise aus Bericht D:** U07P2 Z3, U12 Z39, User07 T5
- **Aliase:** `REG:TECH-09`
- **Historische Kennungen:** `SU07.latenz`
- **Siehe:** [ENT-51](#ent-51), [ENT-263](#ent-263)
- **Belege:** [Bericht D §3 (TECH-09)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#36-technik-und-prozess) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-forschung-f)

<a name="tech-10"></a>

### TECH-10 · Vergleichstest mit anderer KI-RPG-Plattform

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** vorgeschlagen – Reviewer (Recherche 28.10.) (optional) · **Forschung:** F
- **Quellenhinweise aus Bericht D:** AIR §6
- **Aliase:** `REG:TECH-10`
- **Belege:** [Bericht D §3 (TECH-10)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#36-technik-und-prozess)

<a name="tech-11"></a>

### TECH-11 · Modell-/Schema-Experimente: kleineres Modell je Rolle, Ausgabeschema, Antwortlänge/Reasoning, Zusammenlegung von Aufrufen

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** vorgeschlagen – Reviewer (optional A/B; Ein-Aufruf-Variante von Claude nicht empfohlen) · **Forschung:** F
- **Beobachtung:** Forschung F §5.3: Rollen getrennt halten; Modell-/Formatversuche nur mit gemessener Qualität und gesonderter Budgetfreigabe.
- **Einwand:** Claude (.261): Narration und Deltas in einem Aufruf nicht empfohlen
- **Quellenhinweise aus Bericht D:** B261, V251G
- **Aliase:** `REG:TECH-11`, `HIS:IK-F10`
- **Historische Kennungen:** `R261B.xlaenge`, `R203.xmodell`, `R261G.D1`, `141.PRF.13`, `R251.V2`
- **Siehe:** [ENT-257](#ent-257), [ENT-260](#ent-260), [ENT-272](#ent-272)
- **Belege:** [Bericht D §3 (TECH-11)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#36-technik-und-prozess) · [Bericht HIS §4 (IK-F10)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-forschung-f)

<a name="tech-12"></a>

### TECH-12 · Eigenständige Anwendung statt ST-Erweiterung

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** zurückgestellt – Reviewer (Claude .261) („allenfalls, wenn ST-Grenzen real stören“) · **Forschung:** –
- **Quellenhinweise aus Bericht D:** B261
- **Aliase:** `REG:TECH-12`
- **Belege:** [Bericht D §3 (TECH-12)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#36-technik-und-prozess)

<a name="tech-13"></a>

### TECH-13 · AGENTS.md für Content-Arbeit mit Coding-Agents

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** vorgeschlagen – Reviewer (Craft-Recherche) · **Forschung:** –
- **Quellenhinweise aus Bericht D:** CRAFT #9
- **Aliase:** `REG:TECH-13`
- **Belege:** [Bericht D §3 (TECH-13)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#36-technik-und-prozess)

<a name="tech-14"></a>

### TECH-14 · Architektur- und Gerüstgrundsätze (bindender Zustand, Endzustände, Fakten vs. Behauptungen, Spielerwissen)

- **Umsetzung:** umgesetzt · **Entscheidung:** beschlossen – Kanon (Kanon §2) · **Forschung:** –
- **Besitzstand:** V4-C, Fail-soft .105–.110, Claim+State .252
- **Beobachtung:** Forschung F: mechanische Wahrheit bleibt Eventlog/Fold; Revisionsschutz erhalten. Wirtschaftsreview T2/T6: beide Inventarformen und echte Gegenstandsautorität; aktuelle Host-Revisionsprobe vor Folgecommit, keine stille Delta-/Absolutwertkorrektur. F4a/ENT-353. .281 (Etappe 1): T6 bestätigt und behoben: coin.changed und xp.changed gegen Vorwert und Änderung gefaltet, eine entfernte frühere Buchung sperrt vor dem nächsten Commit; F4a siehe TECH-23.
- **Aliase:** `INV:H-F01`
- **Historische Kennungen:** `141.ARC.01`, `141.ARC.02`, `141.ARC.03`, `141.ARC.04`, `141.ARC.06`, `141.ARC.07`, `141.ARC.08`, `141.ARC.09`, `141.ARC.10`, `141.ALT.01`
- **Siehe:** [TECH-20](#tech-20), [TECH-21](#tech-21), [TECH-25](#tech-25), [ENT-262](#ent-262), [ENT-264](#ent-264), [ENT-362](#ent-362), [ENT-367](#ent-367), [ENT-368](#ent-368)
- **Belege:** [Kanon §2](../02_DESIGN_KANON.md#2-zuständigkeiten-von-llm-und-engine) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-forschung-f) · [Wirtschafts-/Gegenstands-/Progressionsgegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="tech-15"></a>

### TECH-15 · Modellfreie Systemansichten und -aktionen (Panels, F2-Systemaktionen)

- **Umsetzung:** teilweise · **Entscheidung:** beschlossen – Nutzer (F2 .273) · **Forschung:** F
- **Besitzstand:** #-Befehle, Panels ohne LLM, F2-Verwaltungsaktionen; #-Befehle als Panels, F2-Systemaktionen ohne Erzählung (.273), Board-Generator nur bei Bedarf/Tagesboard
- **Offener Rest:** weitere sichere Fastpaths; reines Board-Lesen als Engine-Panel (Paket A), X-Skip als Versuch
- **Beobachtung:** .281: neue Systembefehle #audit (Etappe 1) und #abandon (Etappe 7).
- **Bedingung:** Forschung F
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `src/v4/native_actions.js`
- **Aliase:** `INV:H-F04`
- **Historische Kennungen:** `K20.K19`, `141.PRF.01`, `141.PRF.02`, `S141.6.questpanel`, `04.mem.fastpaths`
- **Siehe:** [HANDEL-02](#handel-02), [UI-07](#ui-07)
- **Belege:** [Kanon §9 F2](../02_DESIGN_KANON.md#9-ui-und-technische-komfortprinzipien) · [Board-Fachplan Paket A](../patch_plans_10b/PATCH_ENGINE_BOARD_AND_TRADE_OFFERS.md) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="tech-16"></a>

### TECH-16 · Architektur-Restarbeiten: Chatspeicher-Diät, Langzeitlauf > 300 Nachrichten, Katalog-Skalierungstest, Invarianten-Prüfer

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** zurückgestellt – Reviewer (Claude .261) · **Forschung:** F
- **Beobachtung:** Forschung F: 9 synthetische Profile bis 5.000 Nachrichten, 41 Momentaufnahmen, Invariantenprüfer als Forschungswerkzeug; Produktintegration noch offen. F1/F2/F4/F6 konkretisieren Teilvorhaben.
- **Bedingung:** gemessener Bedarf (Forschung F)
- **Aliase:** `HIS:IK-F08`
- **Siehe:** [ENT-252](#ent-252), [TECH-20](#tech-20), [TECH-21](#tech-21), [TECH-23](#tech-23), [TECH-25](#tech-25), [ENT-258](#ent-258), [ENT-269](#ent-269)
- **Belege:** [Gesamtarchitektur .261](../recherche/AVERETH_261_GESAMTARCHITEKTUR_EFFIZIENZ_UND_BETA_REIFE_CLAUDE.md) · [Bericht HIS §4 (IK-F08)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-forschung-f)

<a name="tech-17"></a>

### TECH-17 · Technik-Beobachtungsfälle: eng gehaltene Parser, Inventarverbrauch aus Prosa, „Stale origin“, Zitatfilter am Dungeoneintritt, ST-Generationstyp loggen, Runner no_result

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** zurückgestellt – Reviewer (nur bei Wiederholung) · **Forschung:** F
- **Offener Rest:** automatische Objektlöschung aus Prosa; faire Sturz-/Todesregeln
- **Beobachtung:** B1/B13/B15/U5: bedingter USE an tatsächlichen TAKE/ID/Menge, keine Nullmengen und keine gleichnamige Neugenerierung; Leichenzugang nur am belegten Ort. F5 legitime getrennte Identitäten, kein pauschales Gleichnamensverbot. .281 (Etappen 5/9): B1/B13/B15 (USE an TAKE-Schritt, ID und Menge; Mengen ab 1) und U5 (eigenes Gepäck keine TAKE-Quelle) behoben.
- **Bedingung:** belegter Spielbedarf
- **Aliase:** `INV:H-F14`, `HIS:IK-F11`
- **Historische Kennungen:** `FPFIX161.G2`
- **Siehe:** [ENT-358](#ent-358), [ENT-363](#ent-363)
- **Belege:** [Review .161 G2](../patch_plans_10b/REVIEW_FIX161_USER_QOL_GPT.md) · [Fachplan .208](../patch_plans_10b/FACHPLAN_208_TAGESBOARD_UND_KAMPFAKTIONEN.md) · [Bericht HIS §4 (IK-F11)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [Wirtschafts-/Gegenstands-/Progressionsgegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="tech-18"></a>

### TECH-18 · Lesart seltener Hashziehungen absichern

- **Umsetzung:** umgesetzt · **Entscheidung:** vorgeschlagen – Reviewer (Claude, Forschung G, 30.11.2026) (Forschung G; keine Nutzerentscheidung, keine Implementierungsfreigabe) · **Forschung:** G
- **Besitzstand:** .281 (G-K4, Etappe 12 87016676): gemeinsame gemischte Auswahlfunktion rng.js mixed* für neue seltene Ziehungen mit Gleichverteilungstest; bestehende Ziehungen unverändert; erster Nutzer: Druck-Saat der Siedlungseigenart (mixedIndex, Etappe 13).
- **Beobachtung:** Hohe Bits von FNV-1a korrelieren bei Schlüsseln mit variablem Ende (mittlerer Nachbarabstand 0,04 statt 0,33); PULSE und Bossloot nicht betroffen. Fachplan I P1/P1b: FNV-1a % 2^k kann Felder koppeln; 24/24 getestete Dungeonanzahl-Folgen alternieren. Gemeinsame gemischte Lesart nur für neue Contentziehungen, keine globale Hashänderung. .281: ENT-295 (Fachplan I) bestätigt die gemeinsame gemischte Contentauswahl als Nutzerentscheidung.
- **Bedingung:** Weitere Nutzer mit WELT-24, MON-07 und QUEST-04-Merkmalen.
- **Leitplanke:** Keine Änderung bestehender Ziehungen (Replay-/Fingerprintstabilität).
- **Codebelege (.276 `cd5a9536`, `avereth-engine/`):** `src/util.js:59 hash32` · `src/v4/pulse.js:68 draw`
- **Siehe:** [WELT-24](#welt-24), [MON-07](#mon-07), [QUEST-04](#quest-04), [ENT-160](#ent-160), [ENT-277](#ent-277), [ENT-284](#ent-284), [ENT-295](#ent-295)
- **Belege:** [Forschung G (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md) · [Forschung G Beleg 01 §5](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN/01_IST_ZUSTAND_CODEBELEGE.md) · [Nutzerentscheidung und GPT-Gegenreview](../recherche/AVERETH_276_FORSCHUNG_G_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#g13) · [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview](../recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-i) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="tech-19"></a>

### TECH-19 · Historischen Domain-Regeltext core.19 im Regelabruf kennzeichnen

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** beschlossen – Nutzer (Forschung J, 30.11.2026) (J-O14 bestätigt; Planungsrichtung, keine Implementierungs- oder D+-Freigabe.) · **Forschung:** J
- **Offener Rest:** rules_text core.19 (Core v1.21 #19) liegt im BM25-Index für #system-Fragen (context.js ruleParagraphs) und beschreibt nicht geltende Domainzahlen.
- **Bedingung:** Spätere beauftragte Wartung, kein Patch jetzt.
- **Siehe:** [PROG-02](#prog-02), [ENT-241](#ent-241)
- **Belege:** [Forschung J, ursprünglicher Registervorschlag](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/11_REGISTERVORSCHLAG.md) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j)

<a name="tech-20"></a>

### TECH-20 · F1 – gemeinsamer inkrementeller Revisionsdienst

- **Umsetzung:** teilweise · **Entscheidung:** beschlossen – Nutzer (Forschung F, 30.11.2026) (Registerübernahme und bestätigte Planungsrichtung; Paketumfang, Reihenfolge und Implementierung gesondert beauftragen.) · **Forschung:** F
- **Besitzstand:** F-P11 auf Build .284 (0fe1ba53). In neuen V4-Kampagnen bleiben HUD-Präfix und Entwurfsbindung beim Wechsel zwischen Arbeits- und Speicherform stabil. Reale Eingabe-, Swipe- und Weltänderungen werden weiterhin erkannt.
- **Offener Rest:** Ein inkrementeller Fingerabdruck je Nachricht, gemeinsamer Dienst für die vier Ganzchat-Pfade, kanonische Berechnung möglichst einmal. Unveränderten Präfix und Änderungen an beliebigen alten Nachrichten, Swipes und Records sicher erkennen.
- **Beobachtung:** Ganzchat-Fingerabdrücke und wiederholte Voll-Folds als messbarer Engpass; 5.000-Nachrichten actionPrefix 567 ms (offline). Fachplan F: Prototyp 5,3 ms warme Abfrage statt 691 ms actionPrefix bei 5.000 Nachrichten, Vollabgleich 723 ms; fremde In-place-Mutation ohne Revisionswechsel nicht erkannt. Aktualitätsnachweis vor autoritativer Buchung, gleichwertiger Persistenzbeweis; actionPrefix mit F12-1 abstimmen. T6: Revisionsdienst mit aktueller Delete/Edit/Swipe/Regenerate-Gegenprobe, abhängige Geld-/XP-Buchungen prüfen; Cache darf still inkonsistenten Verlauf nicht als gültig erklären. GPT-280-06: rebaseKept auf tatsächlich gebuchten passenden Anweisungsrecord und unveränderte Chat-/Entwurfsrevision beschränken; fremdes Edit/Swipe/fehlgeschlagenen Send als gezielte Host-Schutzprobe, kein nachgewiesener realer Datenverlust. F12/F6 Schutz bleibt.
- **Bedingung:** Verify gegen bisherige Funktionen, In-place-Änderungen, asynchrone Antworten, parallele Schreiber, Hosttests; F1/F2 zusammen planen.
- **Leitplanke:** Keine schwächere Integritätsprüfung, kein Vertrauen allein in Revisionszähler oder Länge.
- **Siehe:** [TECH-14](#tech-14), [TECH-16](#tech-16), [TECH-21](#tech-21), [TECH-25](#tech-25), [ENT-262](#ent-262), [ENT-264](#ent-264), [ENT-321](#ent-321), [ENT-329](#ent-329), [ENT-337](#ent-337), [ENT-338](#ent-338), [ENT-339](#ent-339), [ENT-367](#ent-367)
- **Belege:** [Forschung F, Paketplanung §9.7](../recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-forschung-f) · [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview und Featherless-Recherche](../recherche/AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-f) · [Wirtschafts-/Gegenstands-/Progressionsgegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression) · [Unabhängiger GPT-Diffreview .280 und Restabgleich](../recherche/AVERETH_280_GPT_DIFFREVIEW.md) · [Produktumsetzung F12-1 und Gegenproben auf .284](../recherche/AVERETH_283_PERFORMANCE_VERTIEFUNG_CLAUDE.md#umsetzung-f12-1)

<a name="tech-21"></a>

### TECH-21 · F2 – verifizierte Persistenz und rekonstruierbare historische Anzeigen

- **Umsetzung:** teilweise · **Entscheidung:** beschlossen – Nutzer (Forschung F, 30.11.2026) (Registerübernahme und bestätigte Planungsrichtung; Paketumfang, Reihenfolge und Implementierung gesondert beauftragen.) · **Forschung:** F
- **Besitzstand:** F12-1 auf Build .284 (0fe1ba53). Die letzten 20 aktiven Antworten behalten ihre Anzeige. Ältere Anzeigen, Swipes und Editrevisionen sind aus Zustand und Renderangaben rekonstruierbar. Native und Engine-Speicherungen prüfen die tatsächlich geschriebene Form.
- **Offener Rest:** F12-2: weniger Klone und Signaturen je Speicherung sowie effizienter Integritätsnachweis bei unverändertem Schutz. K1-Wiederaufnahme, K2-Einzeleffekt und eine etwaige Diagnosekürzung sind gesondert zu beurteilen.
- **Beobachtung:** Ein verifizierter Save bei 5.000 Nachrichten in Offline-CPU-Modell ca. 10,5 s; ca. 35 s Hostaufwand je Zug als Schätzung, nicht End-to-End-Messung. Fable U1: verstecktes altes HUD wird weiterhin gerendert und im Record gespeichert (User21 ca. 96 kB); historische Rekonstruktion und spätere Aktivierung schützen, F2 berücksichtigen. Fachplan F: 143/143 historische Anzeigen auf .277 rekonstruierbar, 50–62 % Anzeigen inkl. Swipes; Offline-Entlastung −43 % Speicherzeit. Fünf Speicherungen je Zug aus Code abgeleitet; Hostwartezeit nicht gemessen. 20 Antworten als Richtwert; Diagnose-/Originaldaten erhalten, aktueller Renderer/Revisionspfad prüfen; weniger Saves nur mit Beweis. HTTP-Fallback ohne falsches Lock-Versprechen. Dungeon-Historie, Leistungs-/Erstsiegbelege und Revisionen sind mechanische Daten, keine kürzbaren alten Anzeigen; F12/F6 nicht zur Entfernung solcher Belege nutzen. T5/T6: alte Angebote/PP-Schlüssel/career.seen mechanisch relevante Historie nicht blind kürzen; Revisionsbeweis/gleichwertige Einmaligkeit erhalten. .280 (502b4c76): Fable U1 umgesetzt (Altpanel nicht mehr gespeichert); die Persistenzarbeit von F2 bleibt offen. GPT-280-Review U1: Altpanel wird bei worldOnly nicht mehr gespeichert/gerendert, characterRows und Vorschau aber noch berechnet. Gemessene Speicherentlastung nicht mit vollständiger CPU-Vermeidung verwechseln; bei F12/F5 bündeln, kein eigener Patch.
- **Bedingung:** F1/F2 gemeinsam planen; echte ST-Speicherrennen, Fehler und Reload/Swipe/Edit/Regenerate; Hostmessung bei 1.000/2.500/5.000 Nachrichten. Getrennte Ablage nur bei verbleibendem nachgewiesenem Bedarf und gesonderter Entscheidung.
- **Leitplanke:** Keine zweite Wahrheit, kein Verlust von Events, Prosa, Swipe-Records oder Belegen; Revisionsnummer/Dateigröße allein unzureichend.
- **Siehe:** [TECH-16](#tech-16), [TECH-14](#tech-14), [TECH-20](#tech-20), [ENT-258](#ent-258), [ENT-259](#ent-259), [ENT-263](#ent-263), [ENT-264](#ent-264), [ENT-265](#ent-265), [ENT-271](#ent-271), [ENT-310](#ent-310), [ENT-318](#ent-318), [ENT-320](#ent-320), [ENT-321](#ent-321), [ENT-329](#ent-329), [ENT-330](#ent-330), [ENT-335](#ent-335), [ENT-336](#ent-336), [ENT-338](#ent-338), [ENT-339](#ent-339), [ENT-341](#ent-341), [ENT-353](#ent-353), [ENT-367](#ent-367)
- **Belege:** [Forschung F, Paketplanung §9.7](../recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-forschung-f) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_279_FABLE_CODE_REVIEW.md#bestaetigte-nutzerentscheidungen-fable-code-review) · [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview und Featherless-Recherche](../recherche/AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-f) · [Dungeon-/Quest-Gegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_DUNGEONS_QUESTS_EREIGNISARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-dungeon-quest-review) · [Wirtschafts-/Gegenstands-/Progressionsgegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression) · [Abnahme .280 (technische Restkorrekturen, 502b4c76)](../recherche/AVERETH_280_TECHNISCHE_RESTKORREKTUREN_ABNAHME_UND_INSTALLATION.md#2-abdeckungsmatrix) · [Unabhängiger GPT-Diffreview .280 und Restabgleich](../recherche/AVERETH_280_GPT_DIFFREVIEW.md) · [Produktumsetzung F12-1 und Gegenproben auf .284](../recherche/AVERETH_283_PERFORMANCE_VERTIEFUNG_CLAUDE.md#umsetzung-f12-1)

<a name="tech-22"></a>

### TECH-22 · F3 – kontrollierte Extractor-Ausgabekürzung

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** beschlossen – Nutzer (Forschung F, 30.11.2026) (Registerübernahme und bestätigte Planungsrichtung; Paketumfang, Reihenfolge und Implementierung gesondert beauftragen.) · **Forschung:** F
- **Offener Rest:** Räumungs-quest.ready gezielt vermeiden; Zählverträge mit alternative und erzählte Ziele schützen. Nullfelder und situative Vokabulare separat prüfen; keine pauschale Streichung historisch abgelehnter Deltas.
- **Beobachtung:** User22-Offline-Gegenprobe: 24/24 weltgleich; 20/24 vollständig gleich nach Vergleichsnormalisierung, vier Unterschiede in Ablehnungsdaten; 22/24 Originalreplay, Modellverhalten offen. Fachplan F korrigiert physische Nullfelder auf 3,8–4,1 % (vorher normalisierte Records), theoretisch ca. 0,4 s. Verschachtelte Nullfelder nur schemakonform auffüllen (F0); bezahlte F3A-Formatprobe zurückgestellt, später klein und separat freigeben; quest.ready mit D1a abstimmen. .281 (Etappe 1): F0-Parserteil umgesetzt (verschachtelte Nullfelder: Weglassen gleich null, Pflichtfelder bleiben Fehler); F3A weiter zurückgestellt (ENT-326/342).
- **Bedingung:** Gegenprobe auf aktuellem Produktstand, bezahlter semantischer A/B erst mit gesonderter Budgetfreigabe; Party- und Namenskorrekturen berücksichtigen.
- **Leitplanke:** Firewall und Weltfolgen unverändert, kein Extractor-Skip für erzählte Züge, keine Modellzusammenlegung.
- **Siehe:** [TECH-06](#tech-06), [TECH-11](#tech-11), [ENT-260](#ent-260), [ENT-268](#ent-268), [ENT-272](#ent-272), [ENT-326](#ent-326), [ENT-340](#ent-340), [ENT-342](#ent-342)
- **Belege:** [Forschung F, Paketplanung §9.7](../recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-forschung-f) · [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview und Featherless-Recherche](../recherche/AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-f) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="tech-23"></a>

### TECH-23 · F4 – gestaffelte universelle Invarianten- und Langzeitprüfung

- **Umsetzung:** teilweise · **Entscheidung:** beschlossen – Nutzer (Forschung F, 30.11.2026) (Registerübernahme und bestätigte Planungsrichtung; Paketumfang, Reihenfolge und Implementierung gesondert beauftragen.) · **Forschung:** F
- **Besitzstand:** .281 (F4a Stufen 1 und 2, Etappe 1 6a0d62f4, je Etappe erweitert): linearer Prüfer checkRecord/checkChat (tools/replay/mechanical_invariants.mjs), Logscan createLogScan mit LOG_KEYS und validateState-Regionen STATE_REGIONS (Inventarspiegel, Identität, Anspruch, Roster, Ablauf, Gutschrift, Ausrüstung, Anker, Positionen); Mutationstests und Revisionsmetamorphosen über die echten Handler; optionales #audit; 44 Chats mit 3.835 Records ohne Verstoß; Mehrzeit in npm test ca. +1,8 s.
- **Offener Rest:** Stufe 3 (Langzeit- und Auditwerkzeuge, Generator als modellbasierter Test) und Tatschlüssel; offene Prüfbefunde OPEN_M6 (Kampfschnappschuss gegen Bogen) und M6 allgemein (35 von 861 Löschpunkten ganz, aber ungültig); Band gleich Linie (S6) nicht untersucht.
- **Beobachtung:** F-Prototyp: 5.000 Nachrichten, 252 Zustände, 4.960 Record-Prüfungen, 26 Fortsetzungen, 0 Verletzungen; synthetisch, kein vollständiger Hosttest. Fachplan I: risikogerechte Contentabnahme; keine vollständige Mock-Kampagne für jedes kleine Lorepaket ohne konkreten Bedarf. Fable 153 gezielte Tests grün trotz 19 reproduzierter Defekte: Schutzfälle über tatsächliche Pfadvarianten statt Wiederholung aller Serien; Restauftrag mit gezielten Rot/Grün-Fällen. Fachplan F: schnelle lineare Prüfungen, echte Edit-/Swipe-Handler, paketbezogene Schutzfälle, optional #audit. Idempotente Schutzmechanismen nicht pauschal in Fold-Sperren umwandeln; keine vollständige Wiederholung aller Langläufe. F0 vor F4a. F4a: passende Invarianten für tatsächliche Etageninstanz, aktive vs. abgelaufene Roster, eindeutige Räumungs-/Arbeitsbelege, keine Scheinsiege und keine Creditverluste; gezielte Schutzfälle, keine pauschale historische Vollprüfung. F0/F4a: positive ganzzahlige Objektmengen, tatsächliche Besitz- und Munitionstransfers, doppelte Zahlung/Bestand, Geldwert- und XP-Abhängigkeit bei aktueller Revision gezielt prüfen. T6 Fixturebefund .277 kein vollständiger aktueller Hostnachweis; kein Großaudit. GPT-280-01–07: kurze gezielte Rot/Grün-/Host-Schutzproben auf 502b4c76, keine pauschale Wiederholung der 4008 Bestandstests je Befund; Gesamtprüfung am Ende eines beauftragten Folgepakets. T6 Wirtschaftsreview weiterhin als eigener F0/F4a aktueller Revisionsschutzfall. .281: GPT-Gegenreview 1 B.1 (E1-01–03, E3-01, E7-04/05: Vertragswiederanlage, Record-/Textzuordnung, weitere Vorzustandsabhängigkeiten, Lern- und Attributrevision) für den Korrekturpatch nach .281.
- **Bedingung:** Mutationstests und echte Revisionsschutzfälle ergänzen; schnelle Suite getrennt von vollständigen langen Läufen; keine Laufzeitabhängigkeit oder Langzeitprüfung pro Spielzug.
- **Leitplanke:** Evidenzklassen getrennt; echte Schutzfälle statt bloßer grüner Zähler.
- **Siehe:** [TECH-16](#tech-16), [TECH-14](#tech-14), [ENT-269](#ent-269), [ENT-270](#ent-270), [ENT-304](#ent-304), [ENT-318](#ent-318), [ENT-319](#ent-319), [ENT-328](#ent-328), [ENT-332](#ent-332), [ENT-336](#ent-336), [ENT-340](#ent-340), [ENT-341](#ent-341), [ENT-347](#ent-347), [ENT-353](#ent-353), [ENT-367](#ent-367), [ENT-368](#ent-368)
- **Belege:** [Forschung F, Paketplanung §9.7](../recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-forschung-f) · [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview](../recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-i) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_279_FABLE_CODE_REVIEW.md#bestaetigte-nutzerentscheidungen-fable-code-review) · [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview und Featherless-Recherche](../recherche/AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-f) · [Dungeon-/Quest-Gegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_DUNGEONS_QUESTS_EREIGNISARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-dungeon-quest-review) · [Wirtschafts-/Gegenstands-/Progressionsgegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression) · [Unabhängiger GPT-Diffreview .280 und Restabgleich](../recherche/AVERETH_280_GPT_DIFFREVIEW.md) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="tech-24"></a>

### TECH-24 · F5 – situationsbezogenes Kontext- und Katalogbudget

- **Umsetzung:** teilweise · **Entscheidung:** beschlossen – Nutzer (Forschung F, 30.11.2026) (Registerübernahme und bestätigte Planungsrichtung; Paketumfang, Reihenfolge und Implementierung gesondert beauftragen.) · **Forschung:** F
- **Besitzstand:** .281 F5a (Etappe 8 65286c80): Kontextquellen-Register (45 Quellen), Pflichtfelder nie verdrängt, Regelkontingent 800, flexibles Budget 2.400 (Schalter contextPlan; aus: Packverfahren .280 mit 1.400), eine gemeinsame Personenauswahl, geschützte situative Pflichtangaben, Diagnose jedes Entfalls. F5b (Etappe 9 091d9cf9): Personen- und Gegenstandsauflösung vor den Kappen, gestufte P/X-Verzeichnisse mit geschützter Stufe (PLACES 24, ANCESTRY 24, OBJECTS 16, QUESTS 6, PRESENT 12; Schalter catalogCaps), GEAR MARKET situativ (extract-5.31). Offline auf 1.070 Zügen: 0 Überläufe (vorher 237), KNOWN PEOPLE außerhalb von Kämpfen 100 % (vorher 54,6 %), M-Sem 86/86 (vorher 75/86); Wachstum 5.000/1.000 Planner ×1,08, Extractor ×1,06 (Zählgrößenprobe).
- **Offener Rest:** Host- und Gesamtpromptmessung je Rolle mit World Info, Ausgabe- und Reasoningreserve sowie ein echter 5.000er-Lauf; Providergrenze verifizieren (ENT-343); Entscheidungsbedarf Regelkontingent gegen GEAR MARKET, C-F2-B als Diagnose oder Kappe, PRESENT-Startwert, kompakter Extractor-Markt.
- **Beobachtung:** Auf .277 in synthetischen Profilen bei kleiner Szene 67–80 % Begleiterblock-Verdrängung in den letzten 30 untersuchten Zügen; C-0 noch nicht langzeitgemessen. Fachplan I §10: Kontextabnahme umfasst auch World Info, nicht nur Enginebudget; Wissensgrenzen bei Elternpfaden und Routen berücksichtigen. Fable V6: npcContinuity baut teure Geschichte für alle abwesenden Personen vor Auswahl (synthetisch ca. 370 ms bei 300 Personen/4.000 Erinnerungen); erst Relevanz bewerten, dann benötigten Text bauen. W14 unnötige Felder; mit F5 prüfen. Fachplan F: Pflichtsockel 1.466–1.675 Tokens, Personenkontinuität nur 0–16 % der Züge mit Kandidaten, Begleitermechanik seit C-0 vollständig. npcContinuity auf .279 final ca. 0,55–0,59 s je Aufruf bei 5.000 Nachrichten. Quellenregister, Relevanz vor Textbau, legitime Identitätsauflösung vor Katalogkappen. Nach Featherless-Recherche F-P4 A+: 1.400 als Vergleich, 2.400 als erster flexibler Budgetkandidat, 3.200 bei belegtem Bedarf und gemessenem Gesamtkontext. Kein starres Sparbudget oder Profilwechsel. F5a/F5b: aktuell benötigtes Roster und legitime Encounter-/Ortsreferenzen als geschützte mechanische Information, keine Katalogkappe darf ihre Verwendung verhindern; keine Spoiler oder alten aktiven Gegner aus Archiv. F5a/F5b: relevante Handelsposition/Paket/Preisgrenze, Besitzreferenz und separate gleichnamige Objekte/Lehrquellen schützen; keine pauschale Katalogkürzung, T5 Wachstum nach Bedarf messen. .281: GPT-Gegenreview 1 B.8/C.3 (Pflichtfelder vor Erzeugung, echte Entfalldiagnose, Darstellungsstufe, Grenzen der Messaussagen) für den Korrekturpatch nach .281. E1-B/E2-A (ENT-378/379) präzisieren Identitätsauflösung vor den Kappen. Bestehende Resolver/Quellen verwenden; die Umsetzung ist noch nicht geprüft.
- **Bedingung:** Aktuelle C-0/.279-Basis messen, Langläufe 1.000/2.500 Nachrichten und geeignete 5.000-Stichproben; F5-Ziel ≤10 % verworfener relevanter Begleiter-/Kontinuitätsabschnitte als Planungsprüfmaß, keine Pflichtangabe verdrängt.
- **Leitplanke:** Keine Wissenslecks, kein Verlust erreichbarer Ziele/Objekte, keine Pflichtzüge; situationsrelevante Quest-/Populationsdaten behalten.
- **Siehe:** [TECH-05](#tech-05), [ENT-226](#ent-226), [ENT-252](#ent-252), [TECH-23](#tech-23), [ENT-261](#ent-261), [ENT-266](#ent-266), [ENT-267](#ent-267), [ENT-270](#ent-270), [ENT-282](#ent-282), [ENT-296](#ent-296), [ENT-302](#ent-302), [ENT-304](#ent-304), [ENT-316](#ent-316), [ENT-318](#ent-318), [ENT-319](#ent-319), [ENT-322](#ent-322), [ENT-323](#ent-323), [ENT-324](#ent-324), [ENT-325](#ent-325), [ENT-331](#ent-331), [ENT-332](#ent-332), [ENT-333](#ent-333), [ENT-334](#ent-334), [ENT-341](#ent-341), [ENT-343](#ent-343), [ENT-346](#ent-346), [ENT-352](#ent-352), [ENT-368](#ent-368), [ENT-378](#ent-378), [ENT-379](#ent-379)
- **Belege:** [Forschung F, Paketplanung §9.7](../recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-forschung-f) · [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview](../recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-i) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_279_FABLE_CODE_REVIEW.md#bestaetigte-nutzerentscheidungen-fable-code-review) · [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview und Featherless-Recherche](../recherche/AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-f) · [Dungeon-/Quest-Gegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_DUNGEONS_QUESTS_EREIGNISARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-dungeon-quest-review) · [Wirtschafts-/Gegenstands-/Progressionsgegenreview: bestätigte Entscheidungen und Paketzuordnung](../recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md) · [Bestätigte Nutzerentscheidungen E1–E3 und GPT-282-01–04 (01.12.2026)](../recherche/AVERETH_282_KONSOLIDIERTER_RESTABGLEICH_UND_PATCHPLAN.md#bestaetigte-nutzerentscheidungen-282)

<a name="tech-25"></a>

### TECH-25 · F6 – inkrementeller autoritativer Fold

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** beschlossen – Nutzer (Forschung F, 30.11.2026) (Registerübernahme und bestätigte Planungsrichtung; Paketumfang, Reihenfolge und Implementierung gesondert beauftragen.) · **Forschung:** F
- **Offener Rest:** Autoritativen Pfad aus geprüften, abgeleiteten Stützpunkten fortsetzen; bei Zweifel vollständiger Fold. Keine persistente zweite Wahrheit.
- **Beobachtung:** Offline 66–94 % kürzere Foldzeit bei 1.000–5.000 Nachrichten, bytegleich an 600 geprüften Grenzen; bei 5.000 nur ca. 1,1 s geschätzte Ersparnis je Zug. Fachplan F: F6 erst nach F12 und tatsächlichem absolutem/relativem Hostnutzen. 25 % Engineanteil bei 2.500 Nachrichten nur Orientierung; sichere Revision und Voll-Fold-Rückfall.
- **Bedingung:** Nach F1, verlässlicher Invalidierung und Messung verbleibenden Nutzens; M2/Verify gegen Voll-Fold, periodische Vollprüfung, Reload/Swipe/Edit/Regenerate.
- **Leitplanke:** Nicht vor Revisionssicherheit; kein Rewrite; gesonderter Implementierungsauftrag.
- **Siehe:** [TECH-16](#tech-16), [TECH-14](#tech-14), [TECH-20](#tech-20), [ENT-258](#ent-258), [ENT-262](#ent-262), [ENT-264](#ent-264), [ENT-271](#ent-271), [ENT-327](#ent-327), [ENT-337](#ent-337), [ENT-342](#ent-342)
- **Belege:** [Forschung F, Paketplanung §9.7](../recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-forschung-f) · [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview und Featherless-Recherche](../recherche/AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-f)

<a name="tech-26"></a>

### TECH-26 · Erzähler: durchgesickertes Modelldenken bei Abbruch an der Längengrenze

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** vorgeschlagen – Reviewer (Claude, Nutzertest 11.12.2026) (Produktfehler für eine nächste Runde, ohne neue Grundregel behebbar; kein Implementierungsauftrag.) · **Forschung:** –
- **Offener Rest:** Schutz läge im Host-Streaming; nur live prüfbar.
- **Beobachtung:** Nutzertest 11.12.2026: P3-M-43003-N8 #10 (`finish=length`, etwa 17 000 Zeichen); früher Wortsalat bei `finish=length` in N2-R-42002 #71 und N3-M-42006 #6. Wirkung auf die Lesbarkeit, keine Buchungsfolge.
- **Belege:** [Nutzertest, Abschlussbericht](../recherche/AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md) · [Nutzertest, Änderungsindex](../recherche/AVERETH_NUTZERTEST_AENDERUNGSINDEX.md) · [Archiv Nutzertest](../testrun_10b/openrouter-20261211-nutzertest/README.md)

## PROZ – Prozess und Qualitätssicherung

<a name="proz-01"></a>

### PROZ-01 · Natürliche Langzeittests und Spielgefühl-Metriken

- **Umsetzung:** teilweise · **Entscheidung:** beschlossen – Nutzer (Arbeitsweise; Metriken nicht als Werkzeug) · **Forschung:** F/User21
- **Besitzstand:** Persönliche Usertests User01–User23 mit Originalarchiven/Reviews; zuletzt User23 .283, M0–M44, 22 Eingaben, 41 Eventrecords/335 Events. Installierter Git-Commit unbekannt, angeleitete Referenz 8e94fc35. User21 .276 und User22 .277 bleiben erhalten. OpenRouter-Serie A–C .282 mit 594 neuen Eingaben separat als KI-geführte Serie; Gegenreview zu User23 noch offen.
- **Offener Rest:** „unsichtbare Wände“ je 100 Eingaben, 5-Gramm-/Motivwiederholung, Zeit je Handlung; objektive Metriken (unsichtbare Wände je 100 Eingaben, 5-Gramme) nicht als Werkzeug
- **Bedingung:** User21-Auswertung, Forschung F
- **Leitplanke:** LLM-Bewerter kein Abnahmekriterium
- **Quellenhinweise aus Bericht D:** W1
- **Aliase:** `INV:H-C06`, `REG:NPC-01`, `REG:PROZ-01`, `HIS:IK-F06`
- **Historische Kennungen:** `33.W1`, `33.T4`, `S141.3b.test`, `S3010.7a.spielgefuehl`, `RAIR.4.9`
- **Siehe:** [ENT-53](#ent-53)
- **Belege:** [Testindex](../testrun_10b/README.md) · [Recherche §4.9](../recherche/AI_RPG_RECHERCHE_20261028.md#49-spielgefühl-messen) · [Bericht D §3 (NPC-01)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#32-npc-und-party) · [Bericht D §3 (PROZ-01)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#36-technik-und-prozess) · [Bericht HIS §4 (IK-F06)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#4-kompakte-aktuelle-übersicht-offene-und-zurückgestellte-ideen) · [User22: letzter archivierter persönlicher Run](../testrun_10b/user-20261130-195255-277/README.md) · [OpenRouter-Serie A–C .282](../testrun_10b/openrouter-20261202-282-naturserie/README.md) · [Nutzerauftrag 02.12.2026: Dokumentation und Neuinstallationsanleitung für den nächsten Usertest](../recherche/AVERETH_283_USER23_INSTALLATION_UND_AENDERUNGEN.md) · [User23: Quellen, Manifest und unabhängiger GPT-Review](../testrun_10b/user-20261202-141141-283/README.md)

<a name="proz-02"></a>

### PROZ-02 · QS-Praxis (Golden-/Replaytests, Regressionen, Livetests)

- **Umsetzung:** umgesetzt · **Entscheidung:** beschlossen – Nutzer (seit 30.11. ohne Pflicht zu historischen Kampagnen (ENT-54); seit 02.12. Abnahmestrategie mit Testprofilen, rollierender Replay-Referenz und Standardkampagne (ENT-394–398)) · **Forschung:** –
- **Besitzstand:** Replaykorpora, isolierte ST-Smokes, natürliche Serien; Testprofile (tools/test_profile.mjs), aktive Replay-Referenz tests/replay/reference (Produkt .282), Standardkampagne campaign_current OR282-Werkzeug (643fc298): Präsenz einer Absprache zum Ereigniszeitpunkt (npc_pulse.mjs), Spielereingaben fortgesetzter Läufe (report.mjs).
- **Beobachtung:** Nutzerpriorität OR282: KI-Runner-Effekte, menschliche Spielweise/HUD, belegte Zustands-/Autorisierungsfehler und Wortlautabweichungen trennen. Neue Formulierungen allein eröffnen keine weitere Patchrunde; ein eigener Regressionstest nur bei anderem Fehlermechanismus. Abschlussreview §17 technisch GO, nächste Phase natürlicher persönlicher Test.
- **Quellenhinweise aus Bericht D:** 141#131–141, F275 §9
- **Aliase:** `INV:H-Q01`, `REG:PROZ-02`
- **Historische Kennungen:** `141.QS.01`, `141.QS.02`, `141.QS.03`, `141.QS.04`, `141.QS.08`, `141.QS.10`, `141.QS.11`
- **Siehe:** [ENT-394](#ent-394), [ENT-395](#ent-395), [ENT-396](#ent-396), [ENT-397](#ent-397), [ENT-398](#ent-398)
- **Belege:** [Arbeitsweise Testfolge](../01_ARBEITSWEISE_GPT_CODEX.md#testfolge) · [Bericht D §3 (PROZ-02)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#36-technik-und-prozess) · [Konsolidierungsbericht](../recherche/AVERETH_REPOSITORY_KONSOLIDIERUNG_UND_TESTSTRATEGIE.md) · [Serienbericht .282 §14 (OR282-Korrektur)](../recherche/AVERETH_282_NATUERLICHE_OPENROUTER_SPIELTESTSERIE.md#14-eigene-neubewertung-und-gezielte-korrektur-or282-claude) · [OR282: menschliche Relevanz, begrenzte Abnahme und Abschlussregel](../recherche/AVERETH_282_NATUERLICHE_OPENROUTER_SPIELTESTSERIE.md#13-neubewertung-nach-menschlicher-spielweise-hud-und-tatsächlicher-fehlerursache)

<a name="proz-03"></a>

### PROZ-03 · R3a: echte Narrationsprobe mit Modell

- **Umsetzung:** nicht umgesetzt · **Entscheidung:** zurückgestellt – Nutzer (gesonderte Kostenfreigabe) · **Forschung:** A
- **Offener Rest:** echte Modellprobe der Haltzeilen
- **Bedingung:** gesonderte Providerfreigabe
- **Aliase:** `INV:H-F11`
- **Historische Kennungen:** `ROAD.R3a`
- **Belege:** [Abnahme .276 §6](../recherche/AVERETH_276_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md#6-verbleibende-beobachtungs--und-komfortpunkte)

<a name="proz-04"></a>

### PROZ-04 · Weitere Prüfarten: kreative Freiheit, abgelehnte Deltas, Latenz/Promptwachstum je Release

- **Umsetzung:** teilweise · **Entscheidung:** vorgeschlagen – Katalog (141er) · **Forschung:** F
- **Besitzstand:** #audit, Messordner
- **Offener Rest:** feste Release-Latenzprüfung, Kennzahl unsichtbare Wände
- **Bedingung:** Forschung F
- **Aliase:** `INV:H-Q02`
- **Historische Kennungen:** `141.QS.05`, `141.QS.06`, `141.QS.07`, `141.QS.09`, `RSTUI.timelines`
- **Belege:** [Codebeleg C06](../recherche/AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/codebelege_ausgabe.md) · [Messungen](../testrun_10b/durchschnittsmessungen/README.md)

## Entscheidungsgedächtnis

<a name="ent-01"></a>

### ENT-01 · Harte Traglast, Waffenhaltbarkeit, Hunger/Durst

- **Art:** verworfen · **Entscheider:** Kanon · **Gültigkeit:** gilt
- **Inhalt/Grund:** bürokratisch, kein Spielwert (141er 118–130; Kanon §4/§10)
- **Aliase:** `INV:V-02`, `INV:V-03`, `INV:V-04`, `REG:VERW-01`, `HIS:EV-02`
- **Historische Kennungen:** `141.ALT.03`, `141.ALT.04`, `141.ALT.05`
- **Belege:** [Kanon §10](../02_DESIGN_KANON.md#10-explizit-unerwünschte-auswüchse) · [Codebeleg C20](../recherche/AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/codebelege_ausgabe.md) · [141-Index 118–130](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0ebf4496f185a69ebac235a337ab9dd2e2b470c7/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md) · [33 Kandidaten §1](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/834fcd33de0f5043becf981bb16d675a6cdf0f73/07_ROADMAP_NACH_10B_ENTWURF.md) · [Bericht D §4 (VERW-01)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#4-entscheidungsgedächtnis-verworfen-ersetzt-festgelegt) · [Bericht HIS §5 (EV-02)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#51-verworfene-und-ersetzte-ansätze)

<a name="ent-02"></a>

### ENT-02 · Geskriptete Kampagne, Pflicht-Hauptquest, starres Dungeon-Drehbuch

- **Art:** verworfen · **Entscheider:** Kanon · **Gültigkeit:** gilt
- **Inhalt/Grund:** freie High-Fantasy-Entwicklung (Kanon §7/§10)
- **Aliase:** `INV:V-05`, `REG:VERW-02`, `HIS:EV-03`
- **Historische Kennungen:** `141.ALT.06`, `S141.4.2.questketten`
- **Belege:** [Kanon §10](../02_DESIGN_KANON.md#10-explizit-unerwünschte-auswüchse) · [141-Archiv §4.2](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0ebf4496f185a69ebac235a337ab9dd2e2b470c7/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md) · [Bericht D §4 (VERW-02)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#4-entscheidungsgedächtnis-verworfen-ersetzt-festgelegt) · [Bericht HIS §5 (EV-03)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#51-verworfene-und-ersetzte-ansätze)

<a name="ent-03"></a>

### ENT-03 · Feste spätere Skill- und Klassenbäume

- **Art:** verworfen · **Entscheider:** Kanon · **Gültigkeit:** gilt
- **Inhalt/Grund:** organische Entwicklung (Kanon §8)
- **Aliase:** `REG:VERW-03`, `HIS:EV-04`
- **Siehe:** [ENT-04](#ent-04), [PROG-04](#prog-04)
- **Belege:** [Bericht D §4 (VERW-03)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#4-entscheidungsgedächtnis-verworfen-ersetzt-festgelegt) · [Bericht HIS §5 (EV-04)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#51-verworfene-und-ersetzte-ansätze)

<a name="ent-04"></a>

### ENT-04 · #71 Umstellung der Startklassen

- **Art:** ersetzt · **Entscheider:** Nutzer · **Gültigkeit:** gilt · **Seit:** 22.10.2026 / .33
- **Inhalt/Grund:** 21.10. als isolierte Katalogidee „ignorieren“; am 22.10. durch die Nutzerentscheidung zu Patch 9 ersetzt: drei Startklassen Warrior/Mage/Rogue (.33–.35). Die frühere Ablehnung ist nur noch Entscheidungsgeschichte; die 33er-Liste (04.11.) nennt #71 fälschlich weiter „verworfen“.
- **Aliase:** `INV:V-01`, `HIS:EV-01`, `REG:PROG-06`
- **Historische Kennungen:** `141.PRG.71`, `S1022.71`
- **Siehe:** [PROG-04](#prog-04), [ENT-03](#ent-03)
- **Belege:** [Klärung 22.10.](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/91d2f47f8a74e5cc3065445c81f78b5f272a4745) · [Kanon §8](../02_DESIGN_KANON.md#8-welt-lore-und-organische-klassen) · [Klärung 22.10.](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/91d2f47f8a74e5cc3065445c81f78b5f272a4745/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md) · [33er-Roadmap §4 (veraltet)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/834fcd33de0f5043becf981bb16d675a6cdf0f73/07_ROADMAP_NACH_10B_ENTWURF.md) · [Codebeleg C01](../recherche/AVERETH_276_FORSCHUNG_H_IDEEN_UND_ENTSCHEIDUNGSINVENTUR/codebelege_ausgabe.md) · [Bericht HIS §5 (EV-01)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#51-verworfene-und-ersetzte-ansätze) · [Bericht D §4 (PROG-06)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#4-entscheidungsgedächtnis-verworfen-ersetzt-festgelegt)

<a name="ent-05"></a>

### ENT-05 · PC-Level-Skalierung von NPCs, Monstern und Boards

- **Art:** verworfen · **Entscheider:** Kanon · **Gültigkeit:** gilt
- **Inhalt/Grund:** Stärke folgt Ort/Population (Kanon §5/§10)
- **Aliase:** `REG:VERW-04`, `HIS:EV-18`
- **Belege:** [Bericht D §4 (VERW-04)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#4-entscheidungsgedächtnis-verworfen-ersetzt-festgelegt) · [Bericht HIS §5 (EV-18)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#51-verworfene-und-ersetzte-ansätze)

<a name="ent-06"></a>

### ENT-06 · Formale Privatquests, Arbeitsnachweise, Trophäen

- **Art:** verworfen · **Entscheider:** Kanon · **Gültigkeit:** gilt
- **Inhalt/Grund:** nur Gildenquests formal (Kanon §4/§6)
- **Aliase:** `REG:VERW-05`, `HIS:EV-16`
- **Belege:** [Bericht D §4 (VERW-05)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#4-entscheidungsgedächtnis-verworfen-ersetzt-festgelegt) · [Bericht HIS §5 (EV-16)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#51-verworfene-und-ersetzte-ansätze)

<a name="ent-07"></a>

### ENT-07 · Pflichtmenüs, Autopilot-PC, Pflicht-Continues, Bestätigung jeder unsicheren Weltfolge

- **Art:** verworfen · **Entscheider:** Kanon · **Gültigkeit:** gilt
- **Inhalt/Grund:** Spielerhoheit und Tempo (Kanon §1/§10)
- **Aliase:** `REG:VERW-06`, `HIS:EV-17`
- **Belege:** [Bericht D §4 (VERW-06)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#4-entscheidungsgedächtnis-verworfen-ersetzt-festgelegt) · [Bericht HIS §5 (EV-17)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#51-verworfene-und-ersetzte-ansätze)

<a name="ent-08"></a>

### ENT-08 · Laufende LLM-Agenten, NPC-Vollsimulation, zweite Zustands-/Memorybank, Vektor-DB als Pflicht

- **Art:** verworfen · **Entscheider:** Kanon + Reviewerkonsens · **Gültigkeit:** gilt
- **Inhalt/Grund:** eine Zustandsquelle aus dem Eventlog; Kosten und Integrität
- **Aliase:** `INV:V-12`, `REG:VERW-07`, `HIS:EV-11`, `HIS:EV-19`
- **Historische Kennungen:** `S3010.7a.nichtverfolgen`
- **Siehe:** [ENT-09](#ent-09)
- **Belege:** [Recherche §5](../recherche/AI_RPG_RECHERCHE_20261028.md) · [Bericht D §4 (VERW-07)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#4-entscheidungsgedächtnis-verworfen-ersetzt-festgelegt) · [Bericht HIS §5 (EV-11)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#51-verworfene-und-ersetzte-ansätze) · [Bericht HIS §5 (EV-19)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#51-verworfene-und-ersetzte-ansätze)

<a name="ent-09"></a>

### ENT-09 · Beziehungs-/Sympathiepunkte, automatische Zuneigung aus Flirt

- **Art:** verworfen · **Entscheider:** Kanon · **Gültigkeit:** gilt
- **Inhalt/Grund:** E3-Entscheidung D2 (Kanon §3)
- **Aliase:** `INV:V-14`, `HIS:EV-15`
- **Historische Kennungen:** `S0511.attitude`
- **Siehe:** [NPC-04](#npc-04), [NPC-12](#npc-12)
- **Belege:** [Kanon §3](../02_DESIGN_KANON.md#3-figurenhoheit-erzählstil-und-autonomes-worldbuilding) · [NPC-Fachplan §1](../patch_plans_10b/NPC_E2_E3_FACHPLAN.md) · [Bericht HIS §5 (EV-15)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#51-verworfene-und-ersetzte-ansätze)

<a name="ent-10"></a>

### ENT-10 · Persistentes turn.mode-Feld / großes Router-Framework

- **Art:** verworfen · **Entscheider:** Reviewer (Konsens 21.10.) · **Gültigkeit:** gilt
- **Inhalt/Grund:** abgeleitete Ausführungsprofile genügen
- **Aliase:** `INV:V-07`, `REG:VERW-08`, `HIS:EV-06`
- **Historische Kennungen:** `S141.2.turnmode`
- **Belege:** [141-Archiv §2](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0ebf4496f185a69ebac235a337ab9dd2e2b470c7/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md) · [Bericht D §4 (VERW-08)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#4-entscheidungsgedächtnis-verworfen-ersetzt-festgelegt) · [Bericht HIS §5 (EV-06)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#51-verworfene-und-ersetzte-ansätze)

<a name="ent-11"></a>

### ENT-11 · Starrer Narrator-Längen-Cap (150 Wörter)

- **Art:** verworfen · **Entscheider:** Reviewer (Konsens 21.10.) · **Gültigkeit:** gilt
- **Inhalt/Grund:** Richtwerte statt Cap
- **Aliase:** `INV:V-06`, `REG:VERW-09`, `HIS:EV-05`
- **Historische Kennungen:** `S141.4.2.laengencap`
- **Belege:** [141-Archiv §4.2](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0ebf4496f185a69ebac235a337ab9dd2e2b470c7/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md) · [Bericht D §4 (VERW-09)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#4-entscheidungsgedächtnis-verworfen-ersetzt-festgelegt) · [Bericht HIS §5 (EV-05)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#51-verworfene-und-ersetzte-ansätze)

<a name="ent-12"></a>

### ENT-12 · Kostenlose Rettung beim PC-Tod; Wiederbelebung, Downed-Zustand, Ersatzheld

- **Art:** verworfen · **Entscheider:** Nutzer (bestätigt) · **Gültigkeit:** gilt
- **Inhalt/Grund:** Systemkarte und Swipe genügen
- **Aliase:** `REG:VERW-10`, `HIS:EV-08`
- **Belege:** [Bericht D §4 (VERW-10)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#4-entscheidungsgedächtnis-verworfen-ersetzt-festgelegt) · [Bericht HIS §5 (EV-08)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#51-verworfene-und-ersetzte-ansätze)

<a name="ent-13"></a>

### ENT-13 · PULSE nach Zeitexposition, Hybrid, λ-Zeitrate; Reisegate ausweiten

- **Art:** verworfen · **Entscheider:** Nutzer · **Gültigkeit:** gilt · **Seit:** 04.11.2026
- **Inhalt/Grund:** nachrichtenbasiertes PULSE (Nutzer 04.11.); λ-Modell durch Paket C ersetzt
- **Aliase:** `INV:V-20`, `INV:V-21`, `REG:VERW-11`, `HIS:EV-12`
- **Historische Kennungen:** `S33.pulse.zeit`, `RAIR.4.1`
- **Belege:** [33 Kandidaten W5/W6](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/834fcd33de0f5043becf981bb16d675a6cdf0f73/07_ROADMAP_NACH_10B_ENTWURF.md) · [Recherche §4.1](../recherche/AI_RPG_RECHERCHE_20261028.md#41-gefahr-bei-rast-warten-und-reise-nutzerfeedback-6a) · [Kanon §8 Paket C](../02_DESIGN_KANON.md#8-welt-lore-und-organische-klassen) · [Bericht D §4 (VERW-11)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#4-entscheidungsgedächtnis-verworfen-ersetzt-festgelegt) · [Bericht HIS §5 (EV-12)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#51-verworfene-und-ersetzte-ansätze)

<a name="ent-14"></a>

### ENT-14 · Eigenständiger ROAD-AHEAD-Encounterwurf

- **Art:** ersetzt · **Entscheider:** Nutzer · **Gültigkeit:** gilt
- **Inhalt/Grund:** durch das eine PULSE-Fenster ersetzt (04.11.)
- **Aliase:** `REG:VERW-12`, `HIS:EV-13`
- **Siehe:** [WELT-02](#welt-02)
- **Belege:** [Bericht D §4 (VERW-12)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#4-entscheidungsgedächtnis-verworfen-ersetzt-festgelegt) · [Bericht HIS §5 (EV-13)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#51-verworfene-und-ersetzte-ansätze)

<a name="ent-15"></a>

### ENT-15 · Dynamischer GM / Architekturalpha, Hybrid B/C1 als Produktpfad

- **Art:** archiviert · **Entscheider:** Nutzer · **Gültigkeit:** gilt
- **Inhalt/Grund:** als Produktpfad nicht weiterverfolgt (17.11.)
- **Aliase:** `INV:V-15`, `REG:VERW-13`, `HIS:EV-21`
- **Historische Kennungen:** `S2111.dyngm`
- **Siehe:** [TECH-04](#tech-04)
- **Belege:** [Experimentarchiv](../recherche/ARCHITEKTUR_EXPERIMENTE_ARCHIV_2026-11-17.md) · [Bericht D §4 (VERW-13)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#4-entscheidungsgedächtnis-verworfen-ersetzt-festgelegt) · [Bericht HIS §5 (EV-21)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#51-verworfene-und-ersetzte-ansätze)

<a name="ent-16"></a>

### ENT-16 · Teleport bzw. universelle Schnellreise

- **Art:** verworfen · **Entscheider:** Kanon · **Gültigkeit:** gilt
- **Inhalt/Grund:** kompakte bekannte Wege statt Teleport (Kanon §7)
- **Aliase:** `REG:VERW-14`, `HIS:EV-23`
- **Siehe:** [UI-08](#ui-08)
- **Belege:** [Bericht D §4 (VERW-14)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#4-entscheidungsgedächtnis-verworfen-ersetzt-festgelegt) · [Bericht HIS §5 (EV-23)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#51-verworfene-und-ersetzte-ansätze)

<a name="ent-17"></a>

### ENT-17 · TTS, Bildgenerierung im Zug, Function Calling, ST-Quick-Replies, modellbefüllte Tracker, Spielerwürfe per Knopf

- **Art:** verworfen · **Entscheider:** Nutzer (TTS 29.11.) / Analyse · **Gültigkeit:** gilt
- **Inhalt/Grund:** Quick Replies durch eigenen Aktionsbereich ersetzt
- **Aliase:** `INV:V-23`, `INV:V-24`, `REG:VERW-15`, `REG:UI-20`, `HIS:EV-22`
- **Historische Kennungen:** `RSTUI.tts`, `RSTUI.fremd`
- **Siehe:** [UI-07](#ui-07)
- **Belege:** [ST-UI-Analyse](../recherche/ST_UI_HUD_REISEN_ANALYSE_20261129.md) · [ST-UI-Analyse §2/§7](../recherche/ST_UI_HUD_REISEN_ANALYSE_20261129.md) · [Bericht D §4 (VERW-15)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#4-entscheidungsgedächtnis-verworfen-ersetzt-festgelegt) · [Bericht D §4 (UI-20)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#4-entscheidungsgedächtnis-verworfen-ersetzt-festgelegt) · [Bericht HIS §5 (EV-22)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#51-verworfene-und-ersetzte-ansätze)

<a name="ent-18"></a>

### ENT-18 · User15-D2 (P2-Regel für Basic Attack)

- **Art:** verworfen · **Entscheider:** Nutzer · **Gültigkeit:** gilt
- **Inhalt/Grund:** bestehende Kostenreduktion bleibt
- **Aliase:** `INV:V-16`, `REG:VERW-16`, `HIS:EV-20`
- **Historische Kennungen:** `KAN.user15D2`
- **Belege:** [Kanon .219](../02_DESIGN_KANON.md#reise-und-skillfortschritt-ab-219) · [Bericht D §4 (VERW-16)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#4-entscheidungsgedächtnis-verworfen-ersetzt-festgelegt) · [Bericht HIS §5 (EV-20)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#51-verworfene-und-ersetzte-ansätze)

<a name="ent-19"></a>

### ENT-19 · Gegner-Intent jeden Zug als Großumbau

- **Art:** verworfen · **Entscheider:** Reviewer (Konsens 21.10.) · **Gültigkeit:** gilt
- **Inhalt/Grund:** nur starke Angriffe ankündigen (KAMPF-04)
- **Aliase:** `INV:V-10`, `REG:VERW-17`, `HIS:EV-07`
- **Historische Kennungen:** `S141.4.2.intent`
- **Siehe:** [KAMPF-04](#kampf-04)
- **Belege:** [141-Archiv §4.2](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0ebf4496f185a69ebac235a337ab9dd2e2b470c7/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md) · [Bericht D §4 (VERW-17)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#4-entscheidungsgedächtnis-verworfen-ersetzt-festgelegt) · [Bericht HIS §5 (EV-07)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#51-verworfene-und-ersetzte-ansätze)

<a name="ent-20"></a>

### ENT-20 · Gerüchte-Stufenabstieg, globaler Ruf, Story Sifting als gebuchter Thread

- **Art:** verworfen · **Entscheider:** Reviewer (Korrektur 28.10.) · **Gültigkeit:** gilt
- **Inhalt/Grund:** nur Quellenwissen und Erzählhinweise
- **Aliase:** `REG:VERW-18`
- **Siehe:** [WELT-05](#welt-05), [WELT-06](#welt-06)
- **Belege:** [Bericht D §4 (VERW-18)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#4-entscheidungsgedächtnis-verworfen-ersetzt-festgelegt)

<a name="ent-21"></a>

### ENT-21 · Planner abschaffen, Rollen zusammenlegen, Ein-Agent mit Tool-Calls, DB statt Event-Sourcing, zweiter Prosa-Pass; weitere Validierungs-/Architekturausschlüsse

- **Art:** verworfen · **Entscheider:** Reviewer (.251/.261) · **Gültigkeit:** gilt
- **Inhalt/Grund:** verschiebt Fehlerklassen, verliert Autorität
- **Aliase:** `INV:V-30`, `REG:VERW-19`
- **Historische Kennungen:** `R251.aus`, `R261G.aus`
- **Belege:** [.251 §6/§7](../recherche/AVERETH_251_CLAUDE_VALIDIERUNGSARCHITEKTUR_ANALYSE_UND_PLAN.md) · [.261 §9](../recherche/AVERETH_261_GESAMTARCHITEKTUR_EFFIZIENZ_UND_BETA_REIFE_CLAUDE.md) · [Bericht D §4 (VERW-19)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#4-entscheidungsgedächtnis-verworfen-ersetzt-festgelegt)

<a name="ent-22"></a>

### ENT-22 · Großes Arten-Bestiarium als Inhaltsdatenbank (M-A), LLM-Statblock je Art, Ökosimulation, Moral-/Temperamentzahl, Lootbox-Mechanik, Nemesis

- **Art:** verworfen · **Entscheider:** Reviewer (Monsteranalyse) / Kanon (Temperamentloops) · **Gültigkeit:** gilt
- **Inhalt/Grund:** Ankermodell genügt. Abgrenzung: UI-I4 ist eine Spieleransicht erworbenen Wissens, keine Artendatenbank.
- **Aliase:** `INV:V-28`, `REG:VERW-20`, `HIS:EV-30`
- **Historische Kennungen:** `RMON.MF`
- **Siehe:** [UI-I4](#ui-i4)
- **Belege:** [Monsteranalyse §5](../recherche/MONSTERDESIGN_ANALYSE_20261028.md) · [Bericht D §4 (VERW-20)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#4-entscheidungsgedächtnis-verworfen-ersetzt-festgelegt) · [Bericht HIS §5 (EV-30)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#51-verworfene-und-ersetzte-ansätze)

<a name="ent-23"></a>

### ENT-23 · Endliche Händlerlager, Bank, Kredit, Tausch, NPC-Börsen, Marktsimulation als Reparatur

- **Art:** verworfen · **Entscheider:** Fachplan / Reviewer · **Gültigkeit:** gilt
- **Inhalt/Grund:** Nichtziel des Handelsdesigns
- **Aliase:** `REG:VERW-21`, `HIS:EV-27`
- **Belege:** [Bericht D §4 (VERW-21)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#4-entscheidungsgedächtnis-verworfen-ersetzt-festgelegt) · [Bericht HIS §5 (EV-27)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#51-verworfene-und-ersetzte-ansätze)

<a name="ent-24"></a>

### ENT-24 · „Engine bucht zuerst“: Vorabbuchung, Umkehr der Ankunftsregel, Ankunft vor Erzählung

- **Art:** verworfen · **Entscheider:** Nutzer · **Gültigkeit:** gilt · **Seit:** 29.11.2026
- **Inhalt/Grund:** Architektur A bleibt (29.11.)
- **Wiederaufnahme nur:** nur bei ≥ 3 Verlusten je 100 GO
- **Aliase:** `INV:V-25`, `REG:VERW-22`, `HIS:EV-34`
- **Historische Kennungen:** `RDISK.vorab`
- **Belege:** [Diskussion 29.11.](../recherche/DISKUSSION_ORT_REISE_ENGINE_ZUERST_20261129.md) · [Phase 1](../recherche/AVERETH_PHASE1_PLANNER_RAEUMLICHE_AUTORITAET.md) · [Bericht D §4 (VERW-22)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#4-entscheidungsgedächtnis-verworfen-ersetzt-festgelegt) · [Bericht HIS §5 (EV-34)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#51-verworfene-und-ersetzte-ansätze)

<a name="ent-25"></a>

### ENT-25 · Layout B, Engine-Tag für Ortsfunktionen (F7 c), räumliche Dungeonkarte (F8 b), Anker/Haltung auf Personenkarten (F9 b/c)

- **Art:** verworfen · **Entscheider:** Nutzer · **Gültigkeit:** gilt
- **Inhalt/Grund:** Nutzer wählte jeweils Variante a (D1, F1–F12)
- **Aliase:** `INV:V-22`, `INV:V-26`, `INV:V-27`, `REG:VERW-23`, `HIS:EV-35`
- **Historische Kennungen:** `RUI01.layoutB`, `RUIEV.F9bc`, `RUIEV.F8b`
- **Siehe:** [ENT-46](#ent-46)
- **Belege:** [UI-01 §4](../recherche/AVERETH_UI01_DESIGNSYSTEM_UND_BEDIENKONZEPT.md) · [Kanon §9 D1](../02_DESIGN_KANON.md#9-ui-und-technische-komfortprinzipien) · [F9](../recherche/AVERETH_UI_ENTSCHEIDUNGSVORLAGE_OFFENE_FRAGEN.md) · [F8](../recherche/AVERETH_UI_ENTSCHEIDUNGSVORLAGE_OFFENE_FRAGEN.md) · [Bericht D §4 (VERW-23)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#4-entscheidungsgedächtnis-verworfen-ersetzt-festgelegt) · [Bericht HIS §5 (EV-35)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#51-verworfene-und-ersetzte-ansätze)

<a name="ent-26"></a>

### ENT-26 · Persistenter, replay-riskanter Fold-Cache

- **Art:** verworfen · **Entscheider:** Reviewer · **Gültigkeit:** gilt
- **Inhalt/Grund:** höchstens kurzlebiger Cache
- **Aliase:** `INV:V-08`, `HIS:EV-09`
- **Historische Kennungen:** `S141.4.2.foldmemo`
- **Belege:** [141-Archiv §4.2](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0ebf4496f185a69ebac235a337ab9dd2e2b470c7/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md) · [Bericht HIS §5 (EV-09)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#51-verworfene-und-ersetzte-ansätze)

<a name="ent-27"></a>

### ENT-27 · Combat-Extractor-lite per Dialog-/Großbuchstabenheuristik

- **Art:** verworfen · **Entscheider:** Reviewer · **Gültigkeit:** gilt
- **Inhalt/Grund:** Methode verworfen; Experiment selbst offen (TECH-06)
- **Aliase:** `INV:V-09`, `HIS:EV-10`
- **Historische Kennungen:** `S141.4.2.xlite`
- **Siehe:** [TECH-06](#tech-06)
- **Belege:** [141-Archiv §4.2](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0ebf4496f185a69ebac235a337ab9dd2e2b470c7/04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md) · [Bericht HIS §5 (EV-10)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#51-verworfene-und-ersetzte-ansätze)

<a name="ent-28"></a>

### ENT-28 · Globale Temperamentmaschine / Fluchtloops

- **Art:** verworfen · **Entscheider:** Kanon · **Gültigkeit:** gilt
- **Inhalt/Grund:** Temperament als Neigung (Kanon §10)
- **Aliase:** `INV:V-11`, `HIS:EV-24`
- **Historische Kennungen:** `141.NPC.11`
- **Belege:** [Kanon §10](../02_DESIGN_KANON.md#10-explizit-unerwünschte-auswüchse) · [Bericht HIS §5 (EV-24)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#51-verworfene-und-ersetzte-ansätze)

<a name="ent-29"></a>

### ENT-29 · Katalog unerwünschter Auswüchse

- **Art:** ausgeschlossen · **Entscheider:** Kanon · **Gültigkeit:** gilt
- **Inhalt/Grund:** Kanon §10 als Grundsatzliste
- **Aliase:** `INV:V-13`
- **Historische Kennungen:** `S33.4.nichtgewuenscht`, `KAN.10`
- **Belege:** [Kanon §10](../02_DESIGN_KANON.md#10-explizit-unerwünschte-auswüchse) · [33 Kandidaten §4](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/834fcd33de0f5043becf981bb16d675a6cdf0f73/07_ROADMAP_NACH_10B_ENTWURF.md)

<a name="ent-30"></a>

### ENT-30 · Dungeon-Seitenkammern und Schleifen (D1a)

- **Art:** ausgeschlossen · **Entscheider:** Nutzer · **Gültigkeit:** gilt
- **Inhalt/Grund:** Living Dungeons als lineare Abschnittsfolge (14.11., Kanon §7)
- **Aliase:** `INV:V-17`
- **Historische Kennungen:** `KAN.D1a`
- **Siehe:** [QUEST-04](#quest-04)
- **Belege:** [Kanon §7](../02_DESIGN_KANON.md#7-dungeon-design-langfristig-verbindliche-videospielstruktur)

<a name="ent-31"></a>

### ENT-31 · Bedingtes Mitgehen (D2 .190)

- **Art:** ausgeschlossen · **Entscheider:** Nutzer · **Gültigkeit:** gilt
- **Inhalt/Grund:** „Ich folge ihr“ ist GO (Kanon §2)
- **Aliase:** `INV:V-18`
- **Historische Kennungen:** `KAN.D2`
- **Belege:** [Kanon §2](../02_DESIGN_KANON.md#2-zuständigkeiten-von-llm-und-engine)

<a name="ent-32"></a>

### ENT-32 · Party-Ausschlüsse (Verträge reparieren, Default-Ja/Nein, XP an Anwesende, Gruppeninventar, Loyalitätsdatenbank, Agency lockern)

- **Art:** ausgeschlossen · **Entscheider:** Nutzer · **Gültigkeit:** gilt
- **Inhalt/Grund:** natürliche Kooperation (D1–D12)
- **Aliase:** `INV:V-29`, `HIS:EV-31`
- **Historische Kennungen:** `RPARTY.aus`
- **Belege:** [Party §12](../recherche/AVERETH_PARTY_SYSTEM_FACHPLANUNG.md) · [Bericht HIS §5 (EV-31)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#51-verworfene-und-ersetzte-ansätze)

<a name="ent-33"></a>

### ENT-33 · Balance ohne Datenbeleg (pauschaler Bossbuff, Rüstungsnerf, Rüstungsgewicht)

- **Art:** verworfen · **Entscheider:** Reviewer / Arbeitsweise · **Gültigkeit:** gilt
- **Inhalt/Grund:** nur mit Messbefund
- **Aliase:** `INV:V-31`
- **Historische Kennungen:** `R195.aus`
- **Siehe:** [MON-04](#mon-04)
- **Belege:** [.195 §7.4](../recherche/AUSRUESTUNG_KAMPFBALANCE_ANALYSE_195_2026-11-15.md) · [Forschung E Beleg 2](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/02_KAMPF_DUNGEON_SOLO_PARTY.md) · [GPT-Präzisierungen und Abnahmegrenzen](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#gegenreview)

<a name="ent-34"></a>

### ENT-34 · Nicht gewählte E-Rang-Varianten

- **Art:** ersetzt · **Entscheider:** Nutzer · **Gültigkeit:** gilt
- **Inhalt/Grund:** E-Fachentscheidungen .263
- **Aliase:** `INV:V-32`
- **Historische Kennungen:** `R263.ersetzt`
- **Belege:** [E-Entscheidungen](../recherche/AVERETH_263_E_RANK_FACHENTSCHEIDUNGEN.md)

<a name="ent-35"></a>

### ENT-35 · PULSE-Frequenzhebel ohne Beleg

- **Art:** verworfen · **Entscheider:** Reviewer · **Gültigkeit:** gilt
- **Inhalt/Grund:** Änderungen nur nach natürlichen Daten
- **Aliase:** `INV:V-33`
- **Historische Kennungen:** `RPULSENPC.aus`
- **Siehe:** [WELT-15](#welt-15)
- **Belege:** [PULSE/NPC §8/§10](../recherche/PULSE_NPC_E2_E3_SPIELGEFUEHL_TIEFENANALYSE_2026-11-15.md)

<a name="ent-36"></a>

### ENT-36 · Engine-Shop als Notfallback; Shopangebote über canon:true; Pflicht-Verhandlungsphase

- **Art:** verworfen · **Entscheider:** Fachplan / Reviewer · **Gültigkeit:** gilt
- **Inhalt/Grund:** keine Fallbackbuchung ungültiger Belege
- **Aliase:** `INV:V-34`, `HIS:EV-14`
- **Historische Kennungen:** `FPSHOP.canon`
- **Siehe:** [HANDEL-01](#handel-01)
- **Belege:** [Engine-Shops §5.2](../patch_plans_10b/FACHPLAN_ENGINE_SHOPS.md) · [Board-Fachplan](../patch_plans_10b/PATCH_ENGINE_BOARD_AND_TRADE_OFFERS.md) · [Bericht HIS §5 (EV-14)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#51-verworfene-und-ersetzte-ansätze)

<a name="ent-37"></a>

### ENT-37 · Stille Teilbuchung der Bewegung bei Angriff mit Annäherung

- **Art:** verworfen · **Entscheider:** Fachplan .192 · **Gültigkeit:** gilt
- **Inhalt/Grund:** keine verdeckte Buchung
- **Aliase:** `INV:V-35`
- **Historische Kennungen:** `FP192.still`
- **Siehe:** [KAMPF-12](#kampf-12)
- **Belege:** [Fachplan .192 §3](../patch_plans_10b/FACHPLAN_KAMPF_BEWEGUNG_ANGRIFF_192.md)

<a name="ent-38"></a>

### ENT-38 · Satzparser und neue Sonderwortlisten für Bewegung

- **Art:** verworfen · **Entscheider:** Arbeitsweise · **Gültigkeit:** gilt
- **Inhalt/Grund:** keine Wortlisten für Einzelfälle
- **Aliase:** `INV:V-36`
- **Historische Kennungen:** `R265.satzparser`
- **Belege:** [Kanon §1](../02_DESIGN_KANON.md#1-spielerfahrung-und-prioritätensystem) · [Arbeitsweise](../01_ARBEITSWEISE_GPT_CODEX.md#spielerhoheit-im-review-und-bei-der-implementierung)

<a name="ent-39"></a>

### ENT-39 · Stealth-Ressource, Geräuschtabelle, Observer-KI, Dauerstealth

- **Art:** ausgeschlossen · **Entscheider:** Fachplan · **Gültigkeit:** gilt
- **Inhalt/Grund:** S1 eng; S2 offen (KAMPF-08)
- **Aliase:** `INV:V-37`, `HIS:EV-29`
- **Historische Kennungen:** `FPSTEALTH.aus`
- **Siehe:** [KAMPF-08](#kampf-08)
- **Belege:** [Stealth §7](../patch_plans_10b/PATCH_STEALTH_ACTION_MANNER.md) · [Bericht HIS §5 (EV-29)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#51-verworfene-und-ersetzte-ansätze)

<a name="ent-40"></a>

### ENT-40 · Separater Attributpunkte-Editor

- **Art:** ersetzt · **Entscheider:** Nutzer · **Gültigkeit:** gilt · **Seit:** .267 / .274
- **Inhalt/Grund:** User18: separates HUD unnötig; .267 entfernte den Editor (AP8). Die integrierte Verteilfläche im Charakterbereich (E8, .274) war Bestandteil des vom Nutzer am 29.11. beauftragten UI-Masterplans E0–E10 – kein Verstoß gegen eine Nutzerentscheidung. Ob die integrierte Darstellung dauerhaft bleibt, wird nach User21 entschieden. User21-Feedback und bestätigte .277-Zielrichtung vom 30.11.2026: integrierte Verteilfläche entfernen, #assign, Punktestand und Hinweis behalten. Umgesetzt in .277: Verteilfläche entfernt, #assign, Punktestand und Hinweis erhalten.
- **Wiederaufnahme nur:** Erneute Einführung nur nach ausdrücklicher Nutzerentscheidung.
- **Aliase:** `INV:V-38`
- **Historische Kennungen:** `SU18C.assignhud`
- **Siehe:** [UI-01](#ui-01), [ENT-72](#ent-72)
- **Belege:** [Abnahme .267](../recherche/AVERETH_267_USER18_KONSOLIDIERUNG_ABNAHME.md) · [UI-Masterplan E8](../recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md) · [.267 AP8](../recherche/AVERETH_267_USER18_KONSOLIDIERUNG_ABNAHME.md) · [M4 E8](../recherche/abnahme_274/M4_ABNAHME_274.md) · [User21 Spielerfeedback](../testrun_10b/user-20261130-143042-276/originals/feedback.txt) · [Beschlossener .277-Zuschnitt, Auftrag vorbereitet](../testrun_10b/user-20261130-143042-276/PATCHENTSCHEIDUNG_277.md#pakete) · [Nutzerentscheidung und GPT-Präzisierung E4](../testrun_10b/user-20261130-143042-276/PATCHENTSCHEIDUNG_277.md#e4) · [Abnahme und Installation .277](../recherche/AVERETH_277_USER21_KORREKTUREN_ABNAHME_UND_INSTALLATION.md)

<a name="ent-41"></a>

### ENT-41 · Zahlungen: Bagatellschwelle, „alles bestätigen“, Bestätigung per Worten oder zweitem pay, Geschenkdeckel, Betragsduplikatsperre, weitere Verbmuster

- **Art:** verworfen · **Entscheider:** Fachplan / Reviewer · **Gültigkeit:** gilt
- **Inhalt/Grund:** natives #pay <ID> (.144)
- **Aliase:** `HIS:EV-25`
- **Siehe:** [HANDEL-03](#handel-03)
- **Belege:** [Bericht HIS §5 (EV-25)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#51-verworfene-und-ersetzte-ansätze)

<a name="ent-42"></a>

### ENT-42 · Preise aus Prosa errechnen (Bündel/Stück, Teilpreise), Ankauf über value_cp

- **Art:** verworfen · **Entscheider:** Kanon · **Gültigkeit:** gilt
- **Inhalt/Grund:** Endsumme für das Los (Kanon §2)
- **Aliase:** `HIS:EV-26`
- **Belege:** [Bericht HIS §5 (EV-26)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#51-verworfene-und-ersetzte-ansätze)

<a name="ent-43"></a>

### ENT-43 · Kampf: Main + Minor + Gratisschritt, Main→Minor-Tausch, Aktionsart aus Tags/LLM, AP-Pool/Geländesystem, Prozent-Siegchancen, garantierte Flucht

- **Art:** verworfen · **Entscheider:** Fachplan · **Gültigkeit:** gilt
- **Inhalt/Grund:** Kanon §5
- **Aliase:** `HIS:EV-28`
- **Siehe:** [KAMPF-01](#kampf-01)
- **Belege:** [Bericht HIS §5 (EV-28)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#51-verworfene-und-ersetzte-ansätze)

<a name="ent-44"></a>

### ENT-44 · PULSE-Umsetzungsvarianten (Wurf in playerTurnV4, Wandergegner-Spawner, wandernder Guard, Rast voll buchen und zurücknehmen, Commit nach Extraktion, 5–8-Nachrichten-Takt, Chancen nach Modellurteil)

- **Art:** verworfen · **Entscheider:** Fachplan / Reviewer · **Gültigkeit:** gilt
- **Inhalt/Grund:** PULSE-Pläne 07.–15.11.
- **Aliase:** `HIS:EV-32`
- **Siehe:** [WELT-01](#welt-01)
- **Belege:** [Bericht HIS §5 (EV-32)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#51-verworfene-und-ersetzte-ansätze)

<a name="ent-45"></a>

### ENT-45 · Technik: pauschal höheres Tokenbudget, Auto-Respawn, automatische Reparatur alter Saves, reichsweites Kill-Zählen, X parallel oder auslassen, Selbsthosting

- **Art:** verworfen · **Entscheider:** Diverse Reviewer · **Gültigkeit:** gilt
- **Inhalt/Grund:** keine Migrationspflicht (Kanon §0)
- **Aliase:** `HIS:EV-36`
- **Belege:** [Bericht HIS §5 (EV-36)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#51-verworfene-und-ersetzte-ansätze)

<a name="ent-46"></a>

### ENT-46 · Bedienung .200: isolierter Skill-Button, Menüs je Halbsatz, Sequenzeditoren, Pflichtcheckbox, typisierter Gesprächsbefehl, Lernen als Systemaktion, Zeitreise-/Reroll-Editor

- **Art:** verworfen · **Entscheider:** Analyse .200 / UI-Entscheidungen · **Gültigkeit:** gilt
- **Inhalt/Grund:** Layout A und Aktionsbereich
- **Siehe:** [ENT-25](#ent-25), [UI-07](#ui-07)
- **Belege:** [Bericht HIS §5](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#5-entscheidungsgedächtnis)

<a name="ent-47"></a>

### ENT-47 · PULSE-Zählweise: relative globale Serie → additive Chance mit Bereichszählern

- **Art:** festgelegt · **Entscheider:** Nutzer · **Gültigkeit:** gilt · **Seit:** 29.11.2026 / .269
- **Inhalt/Grund:** Am 07.11. wurden getrennte Zähler und absoluter Bonus im Umsetzungsplan verworfen; am 29.11. beschloss der Nutzer für .269 die additive Chance außerhalb von Dungeons (Grundwert 3 + Rahmen + Abend/Nacht bei Reise/Wildnis + 1 je Fehlwurf bis 10, Kappe 40 %) mit getrennten Zählbereichen. Dungeons behalten die relative Serie. Die Ablehnung vom 07.11. ist Entscheidungsgeschichte.
- **Siehe:** [WELT-01](#welt-01), [WELT-15](#welt-15)
- **Belege:** [Abnahme .269](../recherche/AVERETH_269_USER19_PULSE_KONTINUITAET_ABNAHME.md) · [Kanon §8](../02_DESIGN_KANON.md#8-welt-lore-und-organische-klassen)

<a name="ent-48"></a>

### ENT-48 · XP ist nicht zu wenig; kein Farmnerf ohne Beschluss

- **Art:** festgelegt · **Entscheider:** Nutzer (Spielerfeedback User01) · **Gültigkeit:** gilt
- **Inhalt/Grund:** Spielerentscheidung; Quelle laut Bericht D: U01 Z20; Kanon §5
- **Aliase:** `REG:FEST-01`
- **Belege:** [Bericht D §4 (FEST-01)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#4-entscheidungsgedächtnis-verworfen-ersetzt-festgelegt)

<a name="ent-49"></a>

### ENT-49 · CLARIFY statt Narrator-Token bei Unklarheit beibehalten

- **Art:** festgelegt · **Entscheider:** Nutzer (Spielerfeedback User01) · **Gültigkeit:** gilt
- **Inhalt/Grund:** Spielerentscheidung; Quelle laut Bericht D: U01 Z8
- **Aliase:** `REG:FEST-02`
- **Belege:** [Bericht D §4 (FEST-02)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#4-entscheidungsgedächtnis-verworfen-ersetzt-festgelegt)

<a name="ent-50"></a>

### ENT-50 · Board-Dopplung durch den Narrator tolerieren, solange keine relevante Zeit verloren geht

- **Art:** festgelegt · **Entscheider:** Nutzer (Spielerfeedback User07) · **Gültigkeit:** gilt
- **Inhalt/Grund:** Spielerentscheidung; Quelle laut Bericht D: U07 Z10
- **Aliase:** `REG:FEST-03`
- **Belege:** [Bericht D §4 (FEST-03)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#4-entscheidungsgedächtnis-verworfen-ersetzt-festgelegt)

<a name="ent-51"></a>

### ENT-51 · Keine Mikrooptimierung für wenige Tokens; Streaming ist keine Wartezeitlösung

- **Art:** festgelegt · **Entscheider:** Nutzer (Spielerfeedback User07) · **Gültigkeit:** gilt
- **Inhalt/Grund:** Spielerentscheidung; Quelle laut Bericht D: U07 Z8, Z12–13
- **Aliase:** `REG:FEST-04`
- **Belege:** [Bericht D §4 (FEST-04)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#4-entscheidungsgedächtnis-verworfen-ersetzt-festgelegt)

<a name="ent-52"></a>

### ENT-52 · Paraphrase der Spielerrede: beobachten

- **Art:** festgelegt · **Entscheider:** Nutzer (Spielerfeedback User12) · **Gültigkeit:** gilt
- **Inhalt/Grund:** Spielerentscheidung; Quelle laut Bericht D: U12 Z11
- **Aliase:** `REG:FEST-05`
- **Belege:** [Bericht D §4 (FEST-05)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#4-entscheidungsgedächtnis-verworfen-ersetzt-festgelegt)

<a name="ent-53"></a>

### ENT-53 · Abnahme über natürliche Spielfolgen statt nur grüner Einzeltests

- **Art:** festgelegt · **Entscheider:** Arbeitsweise (01) · **Gültigkeit:** gilt
- **Inhalt/Grund:** Arbeitsweise; Quelle laut Bericht D: U16 Z9; `01`
- **Aliase:** `REG:FEST-06`
- **Belege:** [Bericht D §4 (FEST-06)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#4-entscheidungsgedächtnis-verworfen-ersetzt-festgelegt)

<a name="ent-54"></a>

### ENT-54 · Spielstände nur innerhalb eines Builds bis zur Beta

- **Art:** festgelegt · **Entscheider:** Nutzer (30.11.) · **Gültigkeit:** gilt
- **Inhalt/Grund:** Nutzerentscheidung 30.11.; Quelle laut Bericht D: Kanon §0
- **Aliase:** `REG:FEST-07`
- **Belege:** [Bericht D §4 (FEST-07)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#4-entscheidungsgedächtnis-verworfen-ersetzt-festgelegt)

<a name="ent-55"></a>

### ENT-55 · Keine eigene Smartphone-/Touch-Optimierung

- **Art:** festgelegt · **Entscheider:** Nutzer (F11) · **Gültigkeit:** gilt
- **Inhalt/Grund:** Nutzerentscheidung (F11); Quelle laut Bericht D: UIM; K276 §6
- **Aliase:** `REG:FEST-08`
- **Belege:** [Bericht D §4 (FEST-08)](../recherche/AVERETH_276_FORSCHUNG_H_IDEENREGISTER_UND_KATALOGPFLEGE.md#4-entscheidungsgedächtnis-verworfen-ersetzt-festgelegt)

<a name="ent-56"></a>

### ENT-56 · Uhr als Drehbuch; LLM-Bewerter als Abnahmekriterium; Tagespläne als Engine-Zustand

- **Art:** verworfen · **Entscheider:** Reviewer (Recherche 28.10., GPT .251) · **Gültigkeit:** gilt
- **Inhalt/Grund:** Reviewereinwand, keine Nutzerentscheidung
- **Aliase:** `HIS:EV-33`
- **Siehe:** [WELT-04](#welt-04), [NPC-07](#npc-07), [ENT-20](#ent-20)
- **Belege:** [Bericht HIS §5 (EV-33)](../recherche/AVERETH_276_FORSCHUNG_H_HISTORISCHE_IDEEN_UND_ENTSCHEIDUNGEN.md#51-verworfene-und-ersetzte-ansätze)

<a name="ent-57"></a>

### ENT-57 · Reisefenster: Halt nur bei Gefahr und tatsächlichem Hindernis

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung B, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung B)
- **Inhalt/Grund:** U1-B: Gefahr und ein tatsächlich den Weg blockierendes Hindernis halten an; harmlose Begegnungen, Funde und Seltsames werden unterwegs bemerkt. Gewählte Reise läuft ohne zusätzliche Pflichtnachricht bis zum zulässigen Ziel weiter. Kein automatischer Handel, Betreten, Folgen oder Umweg. Die Engine unterscheidet offenes Fenster und angeordneten Halt (auch world.js/roadStop), keine bloße Promptänderung. Umgesetzt in .278 (Fachplan B Paket 1; technisch abgenommen, GPT-Diffreview ausstehend).
- **Siehe:** [WELT-02](#welt-02), [WELT-01](#welt-01)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung U1](../recherche/AVERETH_276_FORSCHUNG_B_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#u1) · [Forschung B (Abschlussbericht)](../recherche/AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE.md) · [Abnahme .278](../recherche/AVERETH_278_B1_C0_ABNAHME_UND_INSTALLATION.md)

<a name="ent-58"></a>

### ENT-58 · PULSE auf dem Überlandweg zum Dungeon und zurück

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung B, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung B)
- **Inhalt/Grund:** U2-B: Der gewöhnliche Überlandteil würfelt in beiden Richtungen. Zusammen mit U1: nur ein tatsächlicher Halt unterbricht, harmlose Fenster verhindern den gewählten zulässigen Dungeoneintritt nicht. Chronologische Reihenfolge von Weg, D9-Fallen, Ankunft und Dungeonreservierung erhalten; bei Halt keine spätere Etappe, Abgabe oder Zahlung buchen und keine Dungeonreferenz vorzeitig verbrauchen. Kein zweiter PULSE-Wurf, keine neue Eintrittsentscheidung und keine zusätzlichen Pflichtnachrichten. Ersetzt F1-a für einen künftigen Build, nicht den Besitzstand .276. Umgesetzt in .278 (Fachplan B Paket 1; technisch abgenommen, GPT-Diffreview ausstehend).
- **Siehe:** [WELT-02](#welt-02), [WELT-15](#welt-15), [QUEST-11](#quest-11), [ENT-14](#ent-14)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung U2](../recherche/AVERETH_276_FORSCHUNG_B_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#u2) · [Forschung B (Abschlussbericht)](../recherche/AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE.md) · [Abnahme .278](../recherche/AVERETH_278_B1_C0_ABNAHME_UND_INSTALLATION.md)

<a name="ent-59"></a>

### ENT-59 · Dungeon-PULSE-Chance unverändert

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung B, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung B)
- **Inhalt/Grund:** U3-A: Bisherige Dungeonformel (Basis 15 %, relative gedeckelte Serie) und Ausschlüsse für DUNGEON AHEAD bleiben. Auch die sonstige .269-Chance und Artenschutz bleiben zunächst unverändert; keine pauschale Dungeongefahr-/Frequenzänderung aus Simulationen. Dungeonbalance gesondert an Population, Begegnungsverteilung und Ressourcen beobachten.
- **Siehe:** [WELT-15](#welt-15), [WELT-01](#welt-01)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung U3](../recherche/AVERETH_276_FORSCHUNG_B_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#u3) · [Forschung B (Abschlussbericht)](../recherche/AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE.md) · [Forschung E Beleg 2](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE/02_KAMPF_DUNGEON_SOLO_PARTY.md) · [GPT-Präzisierungen und Abnahmegrenzen](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#gegenreview)

<a name="ent-60"></a>

### ENT-60 · Plausible Wiederbegegnung bekannter NPCs

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung B, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung B)
- **Inhalt/Grund:** U4-B: Sparsame optionale Präferenz in geeigneten Fenstern; plausibler Ort/Zeitraum, gemeinsame Erinnerung, tatsächliche Verfügbarkeit und bestehende Identität, Verletzungen, Persönlichkeit und Beziehungen beachten. Keine Quote, kein Teleport, keine automatische Anwesenheit oder Quest; neue Personen ausdrücklich möglich. Beschlossene Zielregel, noch nicht implementiert oder beauftragt. Umgesetzt in .281 (Etappe 10, 2D: Wiederbegegnung als optionaler Hinweis; Kanon §8); reisende Rollen unterwegs als Entscheidungsbedarf. GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [WELT-12](#welt-12), [WELT-16](#welt-16)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung U4](../recherche/AVERETH_276_FORSCHUNG_B_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#u4) · [Forschung B (Abschlussbericht)](../recherche/AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE.md) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-61"></a>

### ENT-61 · Weicher Schutz laufender Gespräche

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung B, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung B)
- **Inhalt/Grund:** U5-B: Gewöhnliche Ereignisse respektieren den Gesprächsfluss, können am Rand geschehen oder unaufdringlich erwähnt werden. Begründete tatsächliche Gefahr kann unterbrechen. Kein genereller PULSE-Ausschluss, kein neuer Gesprächsmodus-Zustand. Beschlossene Zielregel, noch nicht implementiert oder beauftragt. Umgesetzt in .281 (Etappe 10, 2E: Zusatzsatz zur Spielart; Kanon §8). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [WELT-12](#welt-12)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung U5](../recherche/AVERETH_276_FORSCHUNG_B_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#u5) · [Forschung B (Abschlussbericht)](../recherche/AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE.md) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-62"></a>

### ENT-62 · Wache und geschütztes Lager beeinflussen Gefahrenfolgen

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung B, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung B)
- **Inhalt/Grund:** U6-B: Wache erhält einen mechanisch wirksamen Vorteil für rechtzeitige Wahrnehmung und Vorbereitung, nicht für die PULSE-Chance. Keine Garantie, jeden Gegner zu entdecken oder alle sofort kampfbereit zu machen; vorhandene Kampf-/Wahrnehmungsmechanik, tatsächlicher Wachposten und geopferte Regeneration müssen zusammenpassen. Geschütztes Lager schützt plausibel vor Wetter, nicht automatisch vor Monstern. Kein Dauerschleichen, zweiter PULSE-Wurf oder komplexes Lagersystem. Umgesetzt in .278 (Fachplan B Paket 1; technisch abgenommen, GPT-Diffreview ausstehend).
- **Siehe:** [WELT-11](#welt-11), [WELT-03](#welt-03), [ENT-39](#ent-39)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung U6](../recherche/AVERETH_276_FORSCHUNG_B_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#u6) · [Forschung B (Abschlussbericht)](../recherche/AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE.md) · [Abnahme .278](../recherche/AVERETH_278_B1_C0_ABNAHME_UND_INSTALLATION.md)

<a name="ent-63"></a>

### ENT-63 · Offene Stadtorte korrekt klassifizieren

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung B, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung B)
- **Inhalt/Grund:** U7-B: Tatsächlich offene Marktplätze, Stadttore, Brücken, Häfen und Stadtrand innerhalb der Siedlung werden als Außenbereiche behandelt; keine pauschale sichere Unterkunft. Außerhalb der Siedlung gelten passende Wildnis-/Reiseregeln; echte Innenräume behalten Schutz. Vorhandene Ortsarten und belegte Merkmale vor neuer Wortliste/Ortsdatenbank; shared outdoorsInTown-Verbraucher (u. a. Zuschauer im Kampf) und Nebenwirkungen gezielt prüfen. Umgesetzt in .278 (Fachplan B Paket 1; technisch abgenommen, GPT-Diffreview ausstehend).
- **Siehe:** [WELT-03](#welt-03), [WELT-01](#welt-01), [WELT-13](#welt-13)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung U7](../recherche/AVERETH_276_FORSCHUNG_B_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#u7) · [Forschung B (Abschlussbericht)](../recherche/AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE.md) · [Abnahme .278](../recherche/AVERETH_278_B1_C0_ABNAHME_UND_INSTALLATION.md)

<a name="ent-64"></a>

### ENT-64 · Begrenzter Siedlungskalender, später

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung B, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung B)
- **Inhalt/Grund:** U8-B: Wenige deterministisch aus Kampagnen-Seed, Siedlung und Spieltag ableitbare Markttage, Feste und Händlerzüge, gemeinsam mit Forschung G/Stadtgrundgerüst, nicht erster PULSE-Patch. Keine permanente Simulation oder automatische Erzeugung konkreter NPCs, Waren, Preise oder Aufträge; tatsächliche Weltfolgen nur glaubwürdig erzählt und gebucht. Beschlossene Zielregel, noch nicht implementiert oder beauftragt.
- **Siehe:** [WELT-21](#welt-21), [WELT-13](#welt-13)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung U8](../recherche/AVERETH_276_FORSCHUNG_B_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#u8) · [Forschung B (Abschlussbericht)](../recherche/AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE.md)

<a name="ent-65"></a>

### ENT-65 · Gerüchte zuerst, Weltentwicklung schrittweise

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung B, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung B)
- **Inhalt/Grund:** U9-B: Zunächst sparsame Gerüchte beim plausiblen Kontakt aus belegten öffentlichen lokalen Ereignissen mit Zeit und möglichem Informationsweg; keine Geheimnisse, kein Privatwissen, keine Engine-Verfälschungen, keine allwissenden NPCs; bestehende Quellen/Haltungen nutzen, erst erzählte Weitergabe buchen. Danach bei natürlichem Bedarf abgeleitete Entwicklungsstände aus vorhandenen Threads und Zeitstempeln. Alter allein beweist weder Verschlimmerung noch Tod, Stärke, Ausgang oder andere Tatsachen. Neues Geschehen braucht plausiblen erzählten und gebuchten Vorgang. Keine Pflichtquest; Forschung D kann belegte Anliegen später nutzen. Beschlossene Zielregel, noch nicht implementiert oder beauftragt.
- **Siehe:** [WELT-05](#welt-05), [WELT-22](#welt-22), [WELT-04](#welt-04), [QUEST-10](#quest-10), [ENT-20](#ent-20)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung U9](../recherche/AVERETH_276_FORSCHUNG_B_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#u9) · [Forschung B (Abschlussbericht)](../recherche/AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE.md)

<a name="ent-66"></a>

### ENT-66 · Echte Fraktions- und NPC-Uhren zurückgestellt

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung B, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung B)
- **Inhalt/Grund:** U10-A: Kein neues Uhrensystem und keine autonome Fraktionssimulation jetzt. Erst bei belegtem Bedarf nach kleineren Weltentwicklungsmaßnahmen neu entscheiden; kein Drehbuch, keine laufenden Agenten, keine zweite Zustandsbank.
- **Siehe:** [WELT-04](#welt-04), [NPC-06](#npc-06), [ENT-08](#ent-08), [ENT-56](#ent-56)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung U10](../recherche/AVERETH_276_FORSCHUNG_B_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#u10) · [Forschung B (Abschlussbericht)](../recherche/AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE.md)

<a name="ent-67"></a>

### ENT-67 · Forschung B in das zentrale Register übernehmen

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung B, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung B)
- **Inhalt/Grund:** U11-A: Neue Befunde, Vorschläge, beschlossene und zurückgestellte Ansätze mit Quellen und getrenntem Umsetzungs-/Entscheidungsstand im einzigen Register pflegen; historische Belege und Kennungen erhalten. Kein Implementierungsauftrag durch einen Eintrag.
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung U11](../recherche/AVERETH_276_FORSCHUNG_B_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#u11) · [Forschung B (Abschlussbericht)](../recherche/AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE.md)

<a name="ent-68"></a>

### ENT-68 · Weltverankerung passend und freiwillig

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung B, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung B)
- **Inhalt/Grund:** U12-B: Weltbelege, passende optionale Anknüpfungen, vielfältige Motive und kleines abgeleitetes Motivgedächtnis: Fortsetzung, Neues und gewöhnliches Weltleben sind gleichberechtigt ohne feste Quote. Höchstens ein passender Anschlusshinweis, räumlich/zeitlich und hinsichtlich Wissensquelle plausibel, keine erzwungene Wiederkehr oder neue Wahrheit. Spuren können auf Population/Slot, vergangenes Geschehen, harmlose Kreatur, Entdeckung oder Atmosphäre verweisen; keine verborgenen Gegner/Boss-/Raumspoiler. Zusammenhängende Wiederholung ist erwünscht, nur unabhängige Motivdopplung vermeiden; Hinweise auf die letzten zwei tatsächlichen Vorfälle weich und nur bei geeigneten offenen Fenstern. Keine zusätzlichen Modellaufrufe, keine zweite Zustandsbank; Diagnose zu Auswertung, nicht Autorität. Beschlossene Zielregel, noch nicht implementiert oder beauftragt. Umgesetzt in .281 (Etappe 10, 2A–2D; Kanon §8). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [WELT-06](#welt-06), [WELT-12](#welt-12), [WELT-19](#welt-19), [WELT-20](#welt-20), [WELT-07](#welt-07), [ENT-20](#ent-20)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung U12](../recherche/AVERETH_276_FORSCHUNG_B_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#u12) · [Forschung B (Abschlussbericht)](../recherche/AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE.md) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-69"></a>

### ENT-69 · Organische Ortsentdeckung statt allgemeinem Regionswissen

- **Art:** festgelegt · **Entscheider:** Nutzer (User21/.277, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (User21/.277)
- **Inhalt/Grund:** E1-B: Alaric kennt zunächst seinen tatsächlichen Standort, die in der Begrüßung genannte Startstadt und das Reich. Die örtliche Gilde ist ohne verpflichtende Suchzüge öffentlich auffindbar. Andere Ziele erst durch belegten Bericht, Gespräch, Karte, Gildeninformation oder Erkundung bekannt. Weltbestand, Spielerwissen, Narratorwissen und Erreichbarkeit getrennt; gemeinsame Wissensgrundlage für HUD, Freitext, #go und typisierte Auswahl. Keine doppelten Ortsidentitäten oder neuen Pflichtzüge; Ortswissen revisionssicher. K3 nur bei überschaubarem Eingriff in .277, sonst Ursache und Fachentscheidung gesondert vorlegen. Umgesetzt in .277 (technisch abgenommen; GPT-Diffreview ausstehend).
- **Siehe:** [WELT-23](#welt-23), [WELT-09](#welt-09)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung E1](../testrun_10b/user-20261130-143042-276/PATCHENTSCHEIDUNG_277.md#e1) · [User21 unabhängiger Gegenreview](../testrun_10b/user-20261130-143042-276/CODEX_GEGENREVIEW.md) · [Abnahme und Installation .277](../recherche/AVERETH_277_USER21_KORREKTUREN_ABNAHME_UND_INSTALLATION.md)

<a name="ent-70"></a>

### ENT-70 · Gewöhnlicher Geldanteil trotz reiner Sachbeutevereinbarung

- **Art:** festgelegt · **Entscheider:** Nutzer (User21/.277, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (User21/.277)
- **Inhalt/Grund:** E2-B: Gildenvergütung und Sachbeute sind getrennt. Questbezogene Abrede ohne finanziellen Sonderanspruch zählt bei tatsächlicher Arbeit gewöhnlich. Nur ausdrücklich angenommene, belegte abweichende Vergütung verändert den Geldanspruch; eine ausschließlich als Bezahlung vereinbarte Sachbeute kann ihn ausschließen, aber niemals stillschweigend. Keine neue Vertragsarchitektur, wenn die Ausnahme nicht sicher im bestehenden Modell ausdrückbar ist. Abwesenheit, Tod, Austritt, erworbene Ansprüche und frühere Zahlung bewahren. Umgesetzt in .277 (technisch abgenommen; GPT-Diffreview ausstehend).
- **Siehe:** [PARTY-01](#party-01)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung E2](../testrun_10b/user-20261130-143042-276/PATCHENTSCHEIDUNG_277.md#e2) · [User21 unabhängiger Gegenreview](../testrun_10b/user-20261130-143042-276/CODEX_GEGENREVIEW.md) · [Abnahme und Installation .277](../recherche/AVERETH_277_USER21_KORREKTUREN_ABNAHME_UND_INSTALLATION.md)

<a name="ent-71"></a>

### ENT-71 · Aktionsreiter beim Start erzählter Züge schließen

- **Art:** festgelegt · **Entscheider:** Nutzer (User21/.277, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (User21/.277)
- **Inhalt/Grund:** E3-B: Nach erfolgreichem Start eines erzählten Zuges schließen, nicht erst nach Narration/Extraktion. Systemaktionen und Verwaltungsketten, Entwürfe, noch ausstehende Bestätigung und Fehlversuche lassen Reiter offen. Doppelklick-, Tastatur- und Generierungsschutz bewahren. Umgesetzt in .277 (technisch abgenommen; GPT-Diffreview ausstehend).
- **Siehe:** [UI-07](#ui-07)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung E3](../testrun_10b/user-20261130-143042-276/PATCHENTSCHEIDUNG_277.md#e3) · [User21 unabhängiger Gegenreview](../testrun_10b/user-20261130-143042-276/CODEX_GEGENREVIEW.md) · [Abnahme und Installation .277](../recherche/AVERETH_277_USER21_KORREKTUREN_ABNAHME_UND_INSTALLATION.md)

<a name="ent-72"></a>

### ENT-72 · Redundante alte HUDs ausblenden, Weltwissen erhalten

- **Art:** festgelegt · **Entscheider:** Nutzer (User21/.277, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (User21/.277)
- **Inhalt/Grund:** E4-C: Redundante alte Charakter- und Party-HUDs standardmäßig ausblenden, gespeicherte historische Zustände nicht löschen. Optionale vollständige Wiederanzeige möglich. Einzigartige Weltinformationen zugänglich halten; vorher tatsächliche Felder vergleichen. Kampf-/Systemmeldungen, Kampfsteuerung, Zugkarte und nötiger Status bleiben. Charakterreiter auf Attribute/Kampfwerte, kompakte aufklappbare Fähigkeiten, Passive/Effekte konzentrieren; Verteilfläche entfernen, freie Punkte und #assign bleiben (ENT-40). Umgesetzt in .277 (technisch abgenommen; GPT-Diffreview ausstehend).
- **Siehe:** [UI-01](#ui-01), [UI-I6](#ui-i6), [ENT-40](#ent-40)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung E4](../testrun_10b/user-20261130-143042-276/PATCHENTSCHEIDUNG_277.md#e4) · [User21 unabhängiger Gegenreview](../testrun_10b/user-20261130-143042-276/CODEX_GEGENREVIEW.md) · [Abnahme und Installation .277](../recherche/AVERETH_277_USER21_KORREKTUREN_ABNAHME_UND_INSTALLATION.md)

<a name="ent-73"></a>

### ENT-73 · Ein variabler Platz im Gildenboard

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung D, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung D)
- **Inhalt/Grund:** N1-B: Zunächst ein variabler Platz für neue geeignete Abenteuerfamilien statt reiner Jagdbelegung (z. B. drei Jagden, eine geeignete Räumung, ein variables Angebot); bestehender sinnvoller F-Einstieg bleibt. Wenn kein sinnvoller neuer Auftrag vorliegt, Jagd als Ersatz, kein zusätzlicher Modellaufruf allein für die Quote. Kein dauerhafter Zwang zur Quote oder zur Füllung mit unplausiblen Aufgaben. Langfristig freiere ortsabhängige Zusammensetzung nur nach Bewährung und neuer Entscheidung. Board bei Ankunft und L1-Pflicht sind nicht mitentschieden. Beschlossene Zielrichtung, keine Implementierungsfreigabe. Umgesetzt in .281 (Etappe 12: Profil count_hunt_clear_v, 3+1+1 bzw. 4+1, Schalter boardVariable; Kanon §6). GPT-Diffreview und natürliche Abnahme ausstehend. Präzisierung S14-B (01.12.2026): Die frühere offene Frage zum Anfängerauftrag ist jetzt entschieden; nur auf dem Startbrett einer neuen Kampagne garantieren (ENT-377). Spätere regionale Bretter bleiben frei von einer erzwungenen L1-Quote.
- **Siehe:** [QUEST-05](#quest-05), [QUEST-01](#quest-01), [ENT-377](#ent-377), [ENT-384](#ent-384)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung N1](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n1) · [Forschung D (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR.md) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md) · [Bestätigte Nutzerentscheidung S1–S15 (GR1, 01.12.2026)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6fcf20f64b041893060d10f097b3f44f10c5f305/avereth-engine/docs/BUILD_281_ETAPPEN.md#L1323)

<a name="ent-74"></a>

### ENT-74 · Stabile Questidentitäten bei Veröffentlichung binden

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung D, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung D)
- **Inhalt/Grund:** N2-B: Ziele mit stabilen Orts-, Personen- und Objekt-IDs bereits bei Veröffentlichung fixieren; vorhandene Identitäten wiederverwenden. Bei fehlendem Bezug darf ein Anker die Identität und plausible Ausgangslage festhalten, nicht die tatsächliche Begegnung vorwegnehmen. Bei Vermissten nur belegte letzte bekannte Umgebung offenlegen; genauer Aufenthaltsort, Lage, Verletzungen und Bereitschaft bleiben offen, sofern nicht bereits belegt. Personen/Objekte erst durch gültige Weltvorgänge antreffen/entdecken; kein automatisches Erscheinen, kein sofort sicht- oder aufhebbares Objekt, kein Erzeugen von Questmonstern, keine Veränderung etablierter Weltfakten, Eigentümer oder Ortswechsel durch Boardlesen. Weltbestand, Narratorwissen und Spielerwissen gemäß ENT-69 trennen. Keine zweite Zustandsbank; Annahme durch Spieler. Beschlossene Zielrichtung, keine Implementierungsfreigabe. Umgesetzt in .281 für Orte und Objekte (Etappe 12, Anker site/object; Kanon §6); Personenanker nicht gebaut. GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [QUEST-01](#quest-01), [QUEST-09](#quest-09), [WELT-23](#welt-23), [ENT-69](#ent-69)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung N2](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n2) · [Forschung D (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR.md) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-75"></a>

### ENT-75 · Optionale vordefinierte Teilstufe für geeignete Verträge

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung D, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung D)
- **Inhalt/Grund:** N3-B: Höchstens eine klar vor Annahme veröffentlichte Teilstufe, nur wenn fachlich sinnvoll. Bei voller Möglichkeit bleibt der Auftrag offen; nur ausdrücklich gewählte Abrechnung/Aufgabe an der Gilde beendet ihn als Teilerfolg. Ist voller Erfolg unmöglich, bleibt eine erreichte Teilstufe einlösbar. Keine nachträgliche erzählte Teilvergütung, keine automatische Beendigung oder Zahlung. Geld- und XP-Anteile erst mit Forschung E festlegen, keine Beispielwerte als Balance übernehmen. N14: kein voller Beförderungscredit. Beschlossene Zielrichtung, keine Implementierungsfreigabe. Umgesetzt in .281 (Etappe 12: T1 vorab veröffentlicht, Abrechnung nur auf Wahl oder bei unmöglichem Vollziel; Kanon §6). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [QUEST-09](#quest-09), [QUEST-13](#quest-13)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung N3](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n3) · [Forschung D (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR.md) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-76"></a>

### ENT-76 · Erkundungsabgabe ist zugleich der Bericht

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung D, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung D)
- **Inhalt/Grund:** N4-B: Gewöhnliche autorisierte Abgabe des Gildenauftrags an zuständiger Gilde umfasst den natürlichen Bericht ohne separates Schriftstück, Berichtobjekt, zusätzliche Pflichtaktion oder Beweistrophäe. Wissen des Empfängers nur aus tatsächlich belegtem und auftragsbezogen mitgeteiltem Inhalt, kein Privat-/Geheimwissen und keine automatischen erfundenen Erkenntnisse. Erkundung nur gemäß N13 erfüllen. Freie Vorhaben benötigen keinen Turn-in. Beschlossene Zielrichtung, keine Implementierungsfreigabe. Teilweise umgesetzt in .281 (Etappe 12: Abgabe als Bericht; Status gebundener Anker als Thekenwissen als Entscheidungsbedarf; Kanon §6). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [QUEST-01](#quest-01), [QUEST-09](#quest-09), [WELT-05](#welt-05), [ENT-06](#ent-06)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung N4](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n4) · [Forschung D (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR.md) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-77"></a>

### ENT-77 · Optionale persönliche Vorhaben später

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung D, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung D)
- **Inhalt/Grund:** N5-B: Nur ausdrücklich vom Spieler gesetztes optionales Vorhaben mit einem überprüfbaren Ziel auf bestehender Identität, als Orientierung und ggf. Tatenbuch, ohne automatischen Lohn, XP, Rangcredit, formalen Auftrag oder Turn-in. Nicht aus beiläufigem Wunsch, NPC-Bitte, Erzähler oder Extractor automatisch erzeugen. Vorhandene freie Absprachen, Threads und Reiseabsichten bleiben. Später, erst nach Bewährung der Zielbausteine und ohne neues Privatquestsystem. Beschlossene Zielrichtung, keine Implementierungsfreigabe.
- **Siehe:** [QUEST-12](#quest-12), [UI-I2](#ui-i2), [ENT-06](#ent-06)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung N5](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n5) · [Forschung D (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR.md)

<a name="ent-78"></a>

### ENT-78 · Vertragsspezifische gewaltfreie Lösungen später

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung D, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung D)
- **Inhalt/Grund:** N6-B: Eigene klar ausgeschriebene und überprüfbare Endbedingungen für dafür geeignete Aufträge in Phase 3. Z. B. tatsächlicher dauerhafter Rückzug, belegte Kapitulation, Rettung durch Heimlichkeit/Verhandlung; bloße Flucht aus einem Kampf oder erzählter Abzug belegt keine dauerhafte Sicherheit. Bisherige Tötungsaufträge, Dungeon-Clear-Regeln und Kampf-XP unverändert; Kapitulation gibt weiterhin kein Kill-/Defeat-XP. Keine allgemeine Umdeutung von Flucht, keine Freigabe des zurückgestellten Verhandlungszusatzwurfs. Konkrete Abschlussbedingungen später fachlich präzisieren. Beschlossene Zielrichtung, keine Implementierungsfreigabe.
- **Siehe:** [QUEST-01](#quest-01), [QUEST-09](#quest-09), [KAMPF-07](#kampf-07)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung N6](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n6) · [Forschung D (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR.md)

<a name="ent-79"></a>

### ENT-79 · Spezifisches Einzelziel vor allgemeiner Jagd; Tat einmal

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung D, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung D)
- **Inhalt/Grund:** N7-B: Phase 2: jeder individuelle Kill höchstens einem aktiven Jagdvertrag zuordnen, Einzelziel vor Populationsjagd. Nur tatsächlich für die konkrete allgemeine Jagd anrechenbare Individuen (Population, Alter, Level, Zeitraum, Mitwirkung und weitere bestehende Voraussetzungen) aus deren Menge ausschließen; nicht pauschal einen Zähler subtrahieren. Annahme-/Todes-/Endereignisse in tatsächlicher Reihenfolge beachten; späterer Abbruch verteilt nichts neu. Keine Doppelgutschrift oder nachträgliche Killverschiebung. Unabhängige Auftraggeber dürfen ausgewählte nichtexklusive Ziele (z. B. Erkundung) parallel vergüten; dieselbe tatsächliche Leistung darf dabei nicht mehrfach Abenteuer-XP oder Tatenbuchfortschritt erzeugen. Kampf-XP des Encounters und reguläre vorhandene Kampfregeln unverändert. Kein globaler XP-Nerf; eindeutiger Tatschlüssel und tatsächlicher neuer Beleg erforderlich. Beschlossene Zielrichtung, keine Implementierungsfreigabe.
- **Siehe:** [QUEST-03](#quest-03), [QUEST-09](#quest-09), [PROG-08](#prog-08)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung N7](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n7) · [Forschung D (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR.md)

<a name="ent-80"></a>

### ENT-80 · Lieferung und Eskorte als neue Bausteine in Phase 2

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung D, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung D)
- **Inhalt/Grund:** N8-B: HANDOVER mit tatsächlicher autorisierter Übergabe genau der Gildenfracht an die richtige Empfänger-ID; Besitz beim Empfänger allein genügt nicht. BRING mit tatsächlicher gemeinsamer Ankunft der identifizierten Person, ihre Autonomie und Mitreise erhalten. Keine Wiederaktivierung alter Profile, deren Code bis zu gesonderter Stilllegungsentscheidung erhalten bleibt. Kein zusätzliches Pfand. Verkauf, Zerstörung oder Öffnen bei ausdrücklich versiegelter Fracht kann den Auftrag unerfüllbar machen; keine automatische Geldstrafe oder neues Schuldensystem. Auftraggeber, Schützling oder Empfänger erhält keinen Anteil allein wegen seiner Rolle/Anwesenheit; tatsächliche freiwillige Mitwirkung folgt den bestehenden Partyregeln, keine pauschale Rollensperre. U1/U2-PULSE-Halte und D9 beachten, keine Übergabe hinter einem Halt. Beschlossene Zielrichtung, keine Implementierungsfreigabe.
- **Siehe:** [QUEST-02](#quest-02), [PARTY-01](#party-01), [ENT-58](#ent-58), [ENT-70](#ent-70)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung N8](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n8) · [Forschung D (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR.md)

<a name="ent-81"></a>

### ENT-81 · Neue bedeutsame Abenteuerleistungen ohne Klassenwirkung aufzeichnen

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung D, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung D)
- **Inhalt/Grund:** N9-B: Phase 2: tatsächliche besondere Abenteuerleistungen mit stabilem Tatschlüssel einmal im bestehenden Tatenbuch/Karrierebestand aufzeichnen (nicht jeden Botengang/gewöhnliche Ortsentdeckung als außergewöhnlich zählen). Aufzeichnung darf classQuality() oder Rare-/Legendary-Freigaben nicht nebenbei ändern; vorhandene Feat-Wirkungen unverändert, geeignete neutrale Daten oder explizite Abgrenzung nutzen. Spätere Wirkung auf Klassenqualität, Solo-Bosstaten und Ranggrenzen in E gesondert entscheiden. Beschlossene Zielrichtung, keine Implementierungsfreigabe.
- **Siehe:** [PROG-08](#prog-08), [PROG-04](#prog-04), [QUEST-03](#quest-03)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung N9](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n9) · [Forschung D (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR.md)

<a name="ent-82"></a>

### ENT-82 · Kausale Folgeaufträge aus belegtem Gildenwissen

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung D, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung D)
- **Inhalt/Grund:** N10-B: Phase 2: örtliche Anliegen, die der Gilde nachvollziehbar bekannt geworden sind, optional als kurze ID-gebundene Grundlage für höchstens einen Folgeauftrag je Board. Quellen können Alaric, andere Einwohner oder plausibel weitergegebene öffentliche Gerüchte sein; Gilde nicht allwissend, keine ungeklärten privaten Threads oder geheimen Fakten ohne Quelle. Kein Pflichtauftrag/keine Pflichtquote, keine erneute Boardgenerierung bloß wegen eines neuen Gerüchts, veröffentlichte Ziele bleiben unverändert. Falls beide Regeln greifen, ein solcher Auftrag innerhalb des variablen Platzes statt zusätzliche Pflichtstelle. U9-Gerüchte/Weltentwicklung und N2-Anker beachten. Beschlossene Zielrichtung, keine Implementierungsfreigabe.
- **Siehe:** [QUEST-10](#quest-10), [QUEST-06](#quest-06), [WELT-05](#welt-05), [WELT-22](#welt-22), [ENT-65](#ent-65)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung N10](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n10) · [Forschung D (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR.md)

<a name="ent-83"></a>

### ENT-83 · Weitere Belohnungsarten später mit Forschung E

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung D, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung D)
- **Inhalt/Grund:** N11-B: Vertraglich zugesicherte mechanische Belohnungen (z. B. Gegenstand, Lehrerzugang, besondere Kontakte/Ortskenntnis) getrennt von natürlichen Weltfolgen behandeln. Konkrete Vergütung, Rang, XP, Werte, Herkunft und Freigabe mit E abstimmen; keine freie mechanische Belohnungserfindung durch Narrator. Eine gerettete Person darf aus Dankbarkeit später freiwillig helfen, ohne neues Belohnungssystem. Kein Belohnungs- oder Wirtschaftsumbau jetzt. Beschlossene Zielrichtung, keine Implementierungsfreigabe.
- **Siehe:** [QUEST-01](#quest-01), [PROG-01](#prog-01), [PROG-08](#prog-08)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung N11](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n11) · [Forschung D (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR.md)

<a name="ent-84"></a>

### ENT-84 · Fehlschlag: natürliche Weltfolgen statt künstlicher Strafen

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung D, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung D)
- **Inhalt/Grund:** N12-B: Tatsächlich unmöglich gewordener Auftrag kann endgültig scheitern, ohne automatische Geld-/Rang-/Rufstrafe; belegte Weltfolgen, Verlust und NPC-Reaktion bleiben. Bereits vereinbarte und erreichte Teilstufe bleibt einlösbar, sonst keine Questvergütung. Neue Ausschreibung einer weiterhin bestehenden Lage möglich, ohne Wiedervergütung bereits abgegoltener Leistungen und ohne automatische Übertragung alter Einrastungen. Freiwilliger Abbruch und Scheitern klar auseinanderhalten. Beschlossene Zielrichtung, keine Implementierungsfreigabe. Umgesetzt in .281 (Etappe 12, N12: Unmöglichkeit ohne Zahlung; Gegenreview 2 Nr. 2/18; Kanon §6). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [QUEST-13](#quest-13), [QUEST-10](#quest-10)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung N12](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n12) · [Forschung D (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR.md) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-85"></a>

### ENT-85 · Erkundung, Entdeckung und Aufklärung nach tatsächlichem Ziel unterscheiden

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung D, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung D)
- **Inhalt/Grund:** N13-B: Phase 1 nur Aufträge zulassen, deren ausgeschriebener Zweck durch REACH, FIND, RECOVER bzw. die bestehenden Zielbausteine tatsächlich geprüft werden kann. Ankunft genügt für bewusstes Aufsuchen, Lokalisierung braucht belegte Entdeckung, Aufklärung einer Ursache braucht wirkliche Erkenntnis (später LEARN); bloßer Ortsbesuch oder Gerücht genügt dafür nicht. FIND verlangt belegte Begegnung und Identifikation, nicht nur Anwesenheit unbekannter Person. Keine obligatorischen Such-/Beweis-/Hinweisfolgen. Schwierigkeit, Gefahrenlage und Aufwand bestimmen F/E, keine starre Familien-Rangzuordnung. Methoden offen; keine falsche Versprechung einer komplexen Untersuchung durch bloßen REACH-Vertrag. Beschlossene Zielrichtung, keine Implementierungsfreigabe. In .281 für REACH und RECOVER umgesetzt (Etappe 12); FIND und LEARN nicht gebaut. GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [QUEST-01](#quest-01), [QUEST-09](#quest-09), [WELT-07](#welt-07)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung N13](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n13) · [Forschung D (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR.md) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-86"></a>

### ENT-86 · Nur vollständige Vertragserfüllung zählt zur Gildenbeförderung

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung D, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung D)
- **Inhalt/Grund:** N14-B: Erfüllung, Geld, Quest-XP, Gildenbeförderung und Tatenbuch getrennt behandeln. Ein abgerechneter Teilerfolg kann vorher vereinbarte Teilvergütung und anteilige Quest-XP erhalten, aber keinen vollständigen oder anteiligen regulären Beförderungscredit. promotion() darf nicht allein jeden completed-Status zählen, wenn result/tier eine Teilstufe ausweist. Machtrang und Gildenrang, bisherige volle Vertragsgutschriften und bestehende Beförderungsanforderungen bleiben. Kein neues Beförderungspunktesystem. Beschlossene Zielrichtung, keine Implementierungsfreigabe. Umgesetzt in .281 (Etappe 12: Beförderung nur bei vollem Ergebnis; Kanon §6). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [QUEST-13](#quest-13), [QUEST-08](#quest-08), [PROG-01](#prog-01)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung N14](../recherche/AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#n14) · [Forschung D (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR.md) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-87"></a>

### ENT-87 · Fehlende soziale Haltung nicht ausdrücklich anzeigen

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung C, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung C)
- **Inhalt/Grund:** C1-B: Fehlende Haltungsnotiz ist keine festgestellte Neutralität oder Gleichgültigkeit. Leere soziale Haltung in NPC-Karten weglassen; Narrator spielt aus aktuellem Geschehen, belegter Geschichte, Ankern und Persönlichkeit. Tatsächlich bestehende mechanische Feindseligkeit, Bündnis, Awareness, bekannte Identität/Namensetikett und Wissensgrenzen weiter eindeutig liefern; nichts davon kaschieren. Beschlossene Zielrichtung, keine Implementierungsfreigabe.
- **Siehe:** [NPC-13](#npc-13), [NPC-15](#npc-15)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung C1](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c1) · [Forschung C §14 – C1 (ursprüngliche Optionen)](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md#c1)

<a name="ent-88"></a>

### ENT-88 · Qualitative Haltungsnotizen getrennt von Kampfseite und Gewaltberechtigung

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung C, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung C)
- **Inhalt/Grund:** C2-B: Kurze datierte qualitative Notiz aus eigenem tatsächlich gezeigtem Verhalten oder Worten der wahrnehmenden Figur, mit konkreter Ursache und Dauerrelevanz. Geschlossene Facettenliste als technische Einordnung (trust/distrust, respect/contempt, gratitude/resentment, warmth/coolness, attraction, rivalry, fear, obligation); freie Formulierung, keine Zahlen, Balken oder Zuneigungswährung. Mehrere widersprüchliche Facetten zugleich möglich; höchstens eine Notiz je Figur und Antwort, die jüngsten passenden unterschiedlichen Facetten priorisieren. Kein automatischer Vertrauensgewinn pro Kampf, Geschenk, Höflichkeit, Nähe oder Spielerbehauptung. Vorhandener Gedächtnis-/Eventpfad, Revision entfernt die Note mit Quelle. Notizen verändern nie mechanische Haltung. Auch bisherigen attitude-Extractor-/Buchungspfad auf nachweislich gewalt- oder bündnisrelevante Vorgänge begrenzen; Sympathie, Kränkung oder Groll allein begründen weder Seite noch Gewalt. Keine bloße neue Promptzeile, kein Umschalten der bestehenden Kampfseite durch Notiz; bestehende mechanisch gültige Fälle schützen. Die Architekturkopplung ist belegt, ihr Anteil an der bisherigen Extraktionshäufigkeit nicht isoliert bewiesen. H-A (häufigere Buchung der alten Zahl) und H-C (mehrdimensionale Zahlen) werden nicht übernommen. Beschlossene Zielrichtung, keine Implementierungsfreigabe. Umgesetzt in .281 (Etappe 11, C-1: memory.regard R1, Projektion ohne Summe, attitude nur mit Art und Beleg; Kanon §3). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [NPC-04](#npc-04), [NPC-15](#npc-15), [ENT-09](#ent-09)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung C2](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c2) · [Forschung C §14 – C2 (ursprüngliche Optionen)](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md#c2) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-89"></a>

### ENT-89 · Persönlichkeit organisch aus tatsächlichem Spiel entwickeln

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung C, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung C)
- **Inhalt/Grund:** C3-A: D2/D3/D13 für dauerhafte Anker beibehalten; tatsächlich gezeigte Eigenschaften der Erstbegegnung als Beschreibung oder belegten persönlichen Moment bewahren, nicht als neue feste Charakterwerte. Dauerhafte Anker benötigen tragfähigen späteren Gewohnheitsbeleg; technischer Raumwechsel allein ist keine neue soziale Begegnung. Keine automatisch gewürfelte Persönlichkeit, kein vorläufiges Pflichtprofil, keine Interessen aus bloßer Wortwiederholung. Wendepunkte und spätere nachvollziehbare Veränderungen zulassen, ohne einzelne Stimmung als dauerhafte Eigenschaft festzuschreiben. Beruf/Rolle nicht durch situative Beschreibung überschreiben; tatsächlich gezeigte Berufswechsel bleiben möglich. Beschlossene Zielrichtung, keine Implementierungsfreigabe. Teilweise in .281 (Etappe 11: ein Raumwechsel ist keine neue soziale Begegnung); Gewohnheitsbeleg ohne Rast als Entscheidungsbedarf. GPT-Diffreview und natürliche Abnahme ausstehend. Präzisierung S10-B: Belegte spätere gemeinsame Erfahrung kann bei durchgehender Anwesenheit genügen; keine künstliche Trennung/Rast. Siehe ENT-136.
- **Siehe:** [NPC-03](#npc-03), [NPC-13](#npc-13), [NPC-15](#npc-15), [ENT-136](#ent-136), [ENT-383](#ent-383)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung C3](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c3) · [Forschung C §14 – C3 (ursprüngliche Optionen)](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md#c3) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md) · [Bestätigte Nutzerentscheidung S1–S15 (GR1, 01.12.2026)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6fcf20f64b041893060d10f097b3f44f10c5f305/avereth-engine/docs/BUILD_281_ETAPPEN.md#L1323)

<a name="ent-90"></a>

### ENT-90 · Gemeinsame Geschichte aus gebuchten Erlebnissen

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung C, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung C)
- **Inhalt/Grund:** C4-B: Deterministische, kompakte, perspektivgebundene Geschichte aus bestehenden Events und Fakten; für anwesende und glaubwürdig wiedergetroffene Personen mit relevanter gemeinsamer Geschichte, auch in #npc/Personenkarte nur als Alarics tatsächlich bekanntes Miterlebtes. Eigene Begleiterzeile je anwesendem lebendem Begleiter ohne Kompaktkarte; relevante persönliche Momente, Absprachen, tatsächliche gemeinsame Unternehmungen, bezeugte Questabgaben, gegebenenfalls Folgen und Wendepunkte. Echte Kampfseiten/Teilnahme statt bloßer who-Liste aus fightMemory; Gegner nicht als Mitstreiter einordnen, Überleben/Boss/Verletzung aus belegtem mechanischem Zustand und Ereignissen statt Namensregex, Anteil/Zahlung nur nach individuellem Wissen und wahrgenommenem Vorgang, keine geheimen Fakten oder fremde Erinnerungen. Eigentliches Namenswissen und seen/witnessed-Schutz aus .277 wahren. Keine zweite Zustandsbank, kein zusätzlicher Modellaufruf. R2-07 minimal in .277 bleibt separat; später auf abgenommenem Fix aufbauen, nicht konkurrierend doppeln. Beschlossene Zielrichtung, keine Implementierungsfreigabe.
- **Siehe:** [NPC-13](#npc-13), [NPC-14](#npc-14), [NPC-10](#npc-10), [UI-I3](#ui-i3), [NPC-02](#npc-02), [PARTY-01](#party-01)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung C4](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c4) · [Forschung C §14 – C4 (ursprüngliche Optionen)](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md#c4)

<a name="ent-91"></a>

### ENT-91 · Belegte ausgesprochene NPC-Absichten und Treffpunkte speichern

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung C, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung C)
- **Inhalt/Grund:** C5-B: Konkrete eigene Aussage der Figur über Plan/Ort und gegebenenfalls Zeitfenster mit Quelle, bekannter Identität und nachvollziehbarem Zeitpunkt festhalten; konkrete Verabredung, gewöhnliche Gewohnheit und unverbindliche Möglichkeit unterscheiden. Gewohnheit ist kein garantierter Termin, vage Möglichkeit kein bindender Plan. Thread-Updates erhalten bisherige weiterhin gültige Orte, Zeiten und Bedingungen; tatsächlicher Widerruf, Änderung oder Erfüllung bleibt möglich. Abgelaufene Absicht nur Historie, keine neue Weltfolge aus Zeitablauf. Nur plausible Wiederkehrpräferenz gemäß U4 und eigener Ortsbindung; keine gesetzte Anwesenheit, kein Teleport, keine automatische Bewegung, keine Tagesplan-/NPC-Uhren-Simulation. Ausgesprochene Absicht nicht als Privatquest oder bindenden Auftrag an Alaric behandeln. Beschlossene Zielrichtung, keine Implementierungsfreigabe. Umgesetzt in .281 (Etappe 11, C-2: Thread-Art plan, plansAt, Ankunftskarte; Treffpunktänderung typisiert, F12; Kanon §3); Hörweite und Ankunftsfenster als Grenzen (Gegenreview 2 Nr. 16/17). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [NPC-13](#npc-13), [NPC-16](#npc-16), [NPC-07](#npc-07), [WELT-12](#welt-12), [ENT-60](#ent-60), [ENT-66](#ent-66)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung C5](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c5) · [Forschung C §14 – C5 (ursprüngliche Optionen)](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md#c5) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-92"></a>

### ENT-92 · Ein optionaler Initiative-Anlass aus vorhandenen Weltbelegen

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung C, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung C)
- **Inhalt/Grund:** C6-B: Maximal ein passender Hinweis je geeignetem Zug aus belegten Absprachen, konkreter Absicht, persönlichem Moment, Dankbarkeit, eingetroffenem belegtem Anlass oder Wiedersehen; gemeinsamer Hinweisplatz mit WELT-06/U12. Wirkliche soziale Begegnung und stabile Anlassidentität als Wiederholungssperre, nicht nur scene.since oder Raumwechsel. Neue relevante Entwicklung darf neuen Anlass bilden; ignorierter Hinweis ist keine Zusage oder Handlung. Keine Wortlisten als alleinige Wahrheit über Dankbarkeit/Warnung; tatsächliche Quelle, Ort, Zeit, Wahrnehmung und aktuelle Relevanz prüfen. Narrator frei, Hinweis nicht zu nutzen. Anwesende NPCs dürfen auch ohne PULSE-Fenster aus eigenen Motiven reden und handeln; kein zweites Ereignisfenster, kein neuer Würfel oder Modellaufruf, keine automatische Wiederkehr, kein Pflichtgespräch, kein Questzwang. Beschlossene Zielrichtung, keine Implementierungsfreigabe. Umgesetzt in .281 (Etappe 11: C-Quellen agreement, intent, person, regard und agenda am gemeinsamen Hinweisplatz; Kanon §3); warned nicht gebaut. GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [NPC-06](#npc-06), [NPC-16](#npc-16), [WELT-06](#welt-06), [WELT-12](#welt-12), [WELT-22](#welt-22), [ENT-68](#ent-68)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung C6](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c6) · [Forschung C §14 – C6 (ursprüngliche Optionen)](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md#c6) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-93"></a>

### ENT-93 · Automatische Salienz zuerst, NPC-Pin später bei Bedarf

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung C, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung C)
- **Inhalt/Grund:** C7-A: Wichtigkeit für Kontextauswahl aus tatsächlicher Beziehungsgeschichte, gemeinsamen bedeutsamen Erlebnissen, offenen Absprachen, belegten Ankern/Notizen und Wiederkehr ableiten; bei Gleichstand sinnvolle persönliche Relevanz statt Alphabet. Kein neuer sozialer Punktestand, keine automatischen Freundschaften oder Anwesenheit/Begegnungsquote. Direkt angesprochene Person und mechanisch notwendiger Kontext bleiben vorrangig. #npc pin erst nach natürlichem Bedarfsbeleg erneut entscheiden; falls später freigegeben, nur Kontextpriorität, sichtbar und aufhebbar, kein Mehrspeicher oder Beziehungseffekt. Beschlossene Zielrichtung, keine Implementierungsfreigabe.
- **Siehe:** [NPC-04](#npc-04), [NPC-05](#npc-05), [NPC-13](#npc-13), [NPC-14](#npc-14)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung C7](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c7) · [Forschung C §14 – C7 (ursprüngliche Optionen)](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md#c7)

<a name="ent-94"></a>

### ENT-94 · Gezielte protokollierte Korrektur belegbar falscher Erinnerungen später

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung C, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung C)
- **Inhalt/Grund:** C8-B: Bis dahin Swipe/Edit. Später nur für tatsächlich sichtbare und nachweislich falsch gespeicherte gemeinsame Erinnerung oder Absprache einen nachvollziehbaren Einspruch/Korrekturpfad mit Herkunft und Historie planen. Echte unangenehme Erfahrungen, Schuld, gültige Abrede und gegnerische oder negative Sicht einer Figur dürfen nicht nach Belieben ausgeblendet, umgeschrieben oder mechanisch annulliert werden. Kein freies NPC-Wissen-Editieren, keine Einsicht in geheime Gedanken, keine Korrektur der Haltungsnotizen durch den Spieler. Vor Umsetzung Abgrenzung falscher Buchung vs. inhaltlicher Uneinigkeit und Auswirkungen auf bestehende Abreden festlegen; kein pauschales Ignorieren aller bestrittenen Fakten. Keine rückwirkende Änderung mechanischer Verpflichtungen durch bloßen Anzeige-/Gedächtniseinspruch. Beschlossene Zielrichtung, keine Implementierungsfreigabe.
- **Siehe:** [NPC-08](#npc-08), [UI-I3](#ui-i3)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung C8](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c8) · [Forschung C §14 – C8 (ursprüngliche Optionen)](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md#c8)

<a name="ent-95"></a>

### ENT-95 · Zuneigung und Romantik als qualitative Facetten

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung C, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung C)
- **Inhalt/Grund:** C9-B: Freundschaft, Wärme, Respekt, Zuneigung und Anziehung aus tatsächlich gezeigter eigener Reaktion der Figur entwickeln; freie Ablehnung, Nicht-Erwiderung, Abkühlung und Ambivalenz bleiben. Alarics Gefühle und Entscheidungen ausschließlich beim Spieler. Kein automatischer Beziehungsgewinn aus Flirt, Geschenk, Hilfe oder gemeinsamer Zeit; keine Romanzenpfade, Stufen, Währungen oder Pflichtszenen. Verborgene Notizen nur für den entsprechenden NPC-/Narratorkontext; das Spielerpanel zeigt nur tatsächlich wahrnehmbare/belegte Erlebnisse. Keine mechanische Kampfwirkung. Beschlossene Zielrichtung, keine Implementierungsfreigabe.
- **Siehe:** [NPC-12](#npc-12), [NPC-15](#npc-15), [ENT-09](#ent-09)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung C9](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c9) · [Forschung C §14 – C9 (ursprüngliche Optionen)](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md#c9)

<a name="ent-96"></a>

### ENT-96 · Routineereignisse verdichten, besondere persönliche Momente erhalten

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung C, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung C)
- **Inhalt/Grund:** C10-B: Deterministisch gebuchte Routinen, wiederholte gewöhnliche Kämpfe, Reisezeit und Auftragsabgaben in kompakter Geschichte zusammenfassen; relevante persönliche Momente und Wendepunkte wie Rettung, außergewöhnlicher gemeinsamer Erfolg, schwerer Konflikt, gebrochene Zusage oder Geständnis einzeln erhalten. Besonders bedeutsame Kampfmomente nicht pauschal wegfiltern; zielbezogener Abruf kann technische Kampfdetails zurückholen. Verblassen heißt ausschließlich Auswahl und Darstellung, niemals Loglöschung, automatische Abschwächung von Beziehungen oder Tilgung realer Folgen. Keine neue Modellzusammenfassung. Spielrelevantes Wissen, tatsächliche Zeit und Perspektive bewahren. Beschlossene Zielrichtung, keine Implementierungsfreigabe.
- **Siehe:** [NPC-12](#npc-12), [NPC-13](#npc-13), [NPC-14](#npc-14), [NPC-15](#npc-15), [NPC-10](#npc-10)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung C10](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c10) · [Forschung C §14 – C10 (ursprüngliche Optionen)](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md#c10)

<a name="ent-97"></a>

### ENT-97 · Eigene freiwillige Anliegen von Begleitern

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung C, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung C)
- **Inhalt/Grund:** C11-B: Tatsächlich etablierte, freiwillige Anliegen einer Figur (agenda; Ausbildung, Ausrüstung, Erkundung oder persönliche Sache) können erzählt, verändert, aufgegeben oder beendet werden. Hilfe durch Alaric ist optional, kein automatisch angelegter Spielerauftrag, Privatquest, Turn-in oder garantierte Belohnung. Keine ungefragte Ausgabe seines Geldes oder eigenmächtige mechanische Veränderung von Besitz und Skills. Meinungsverschiedenheit und eigenständige Motivation durch Figur; tatsächliche individuelle Einwilligung, Party-/Kampfregeln und eigene Mittel wahren. Quantitative Entwicklung mit Forschung E abstimmen. Beschlossene Zielrichtung, keine Implementierungsfreigabe. Umgesetzt in .281 (Etappe 11, C-3 3.3: agenda mit einer Lesart ownConcern in Karte, Begleiterblock, Hinweis und Einladung; kein Handels-, Lern-, Quest- oder Münzpfad liest es; Kanon §3). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [PARTY-06](#party-06), [PARTY-05](#party-05), [PROG-10](#prog-10), [QUEST-12](#quest-12), [ENT-77](#ent-77)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung C11](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c11) · [Forschung C §14 – C11 (ursprüngliche Optionen)](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md#c11) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-98"></a>

### ENT-98 · Gemeinsame Geschichte bei Partyeinladungen berücksichtigen

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung C, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung C)
- **Inhalt/Grund:** C12-B: Bestehenden individuellen Einladungsaufruf um relevante gemeinsame Geschichte, belegte qualitative Notizen, Anker und eigene Anliegen der betreffenden Figur ergänzen, nicht um geheimes Wissen Dritter oder Gruppenabstimmung. Frühere gute oder schlechte Erfahrung kann Entscheidung beeinflussen, niemals automatische Zustimmung/Ablehnung oder Austritt erzwingen. Tatsächlich veränderte relevante Situation oder Beziehung darf erneute Einladung plausibel machen, ohne Schutz gegen identische Wiederholungen, Spam oder bloßes Re-Rollen einer Ablehnung zu verlieren. Keine weiteren Modellaufrufe; Einladungsbedingungen, Gegenangebot, NPC-Autonomie, XP, Besitz und Anteile unverändert. Beschlossene Zielrichtung, keine Implementierungsfreigabe. Umgesetzt in .281 (Etappe 11, C-3 3.1: invitationContext mit history, regard, anchors, concern und last_invitation, ein Aufruf; Kanon §3). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [PARTY-06](#party-06), [NPC-14](#npc-14), [NPC-15](#npc-15), [NPC-16](#npc-16), [PARTY-01](#party-01), [ENT-70](#ent-70)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung C12](../recherche/AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#c12) · [Forschung C §14 – C12 (ursprüngliche Optionen)](../recherche/AVERETH_276_FORSCHUNG_C_NPC_TIEFE_UND_BEZIEHUNGEN.md#c12) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-99"></a>

### ENT-99 · Verteilte Begegnungen + optionales Bossgefolge

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung E, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung E)
- **Inhalt/Grund:** E-D1-A: Neue anspruchsvollere Etagen nach M1-Grundrichtung: mehr artgerechte, sinnvoll über Abschnitte verteilte Begegnungen, gelegentlich ein passender Gefolgsmann beim Boss (abgeschwächtes M5). Kein Pflichtgefolge, keine universelle Raum-/Kampffolge. Starker angemessen entwickelter Solist soll mit vernünftiger Vorbereitung, Rast und Ressourcenmanagement bewältigen können; geeignete Gruppe aus 3–4 vergleichsweise leicht. Kein pauschaler Bossbuff, keine PC-/Party-Skalierung und keine Änderung der Dungeon-PULSE-Chance. M2 nur als getestete Variante wenig wirksam; M3/M5/M6 belasten Rogue und E-Solisten. Konkrete neue obere Etage mit genau einem Gefolgsmann nicht direkt simuliert. Erst auf abgenommenem .277+-Kampfstand mit regulärer Initiative, gemeinsamer Gruppenbindung, tatsächlichem Ambush und realistischem Level-/PP-/Ausrüstungswachstum für alle Klassen kalibrieren. Mehr Gegner erhöhen auch XP, Beute und Modellaufrufe; vorhandene XP-Regeln bleiben, kein kompensatorischer Nerf. Simulationsquoten und Rasten/Tränke sind Orientierung, keine festgeschriebenen Zahlen. Beschlossene Zielrichtung, keine Implementierungsfreigabe und keine D+-Freigabe.
- **Siehe:** [PROG-11](#prog-11), [QUEST-04](#quest-04), [MON-04](#mon-04), [KAMPF-04](#kampf-04), [KAMPF-11](#kampf-11), [ENT-59](#ent-59)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung E-D1](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-d1) · [Forschung E (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md)

<a name="ent-100"></a>

### ENT-100 · Neue anspruchsvollere Etagen/Dungeons für die obere Ranghälfte

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung E, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung E)
- **Inhalt/Grund:** E-D2-A: Zusätzliche statische Weltinhalte für starke F-Abenteurer (Orientierung L10–14) und später obere E-Bandhälfte (L25–29), eigene fest etablierte Etagen-/Populationsprofile statt globaler Anhebung von role_spans. Neue Etagen oder Dungeons, keine Pflichtfolge. Gebiet, Ökologie und Individuen bestimmen Schwierigkeit, nicht PC-Level, Party oder Entfernung. Kein neuer starrer Levelzugangsriegel; bestehende Gate-/Kapazitäts-/Zugangsregeln und glaubwürdige Gefahrenhinweise bleiben. Konkrete Spannen, Anzahl, Verteilung, Boss-/Guardian-Gestaltung erst im Fachplan; D+ nicht freigegeben. Beschlossene Zielrichtung, keine Implementierungsfreigabe und keine D+-Freigabe.
- **Siehe:** [PROG-11](#prog-11), [QUEST-04](#quest-04), [PROG-01](#prog-01)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung E-D2](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-d2) · [Forschung E (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md)

<a name="ent-101"></a>

### ENT-101 · Bestehende F1- und E2-Dungeons erhalten

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung E, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung E)
- **Inhalt/Grund:** E-D3-A: Bestehende Etagen/Schwierigkeit, etablierte Gegnerprofile, Slot-/Zyklusidentitäten und Welthierarchie nicht global auf M1 umstellen. Einstiegsinhalte für neue Charaktere und freiwillige Herausforderungen erhalten. Allgemeine K4-Kampfkorrekturen aus .277 bleiben getrennt wirksam; keine Forderung nach exakt identischen simulierten Kampfergebnissen über verschiedene Produktregeln. Neue anspruchsvollere Varianten als eigener Weltinhalt; kein neuer PULSE- oder Balancepatch jetzt. Beschlossene Zielrichtung, keine Implementierungsfreigabe und keine D+-Freigabe.
- **Siehe:** [QUEST-04](#quest-04), [PROG-11](#prog-11), [ENT-33](#ent-33)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung E-D3](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-d3) · [Forschung E (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md)

<a name="ent-102"></a>

### ENT-102 · Moderate Zahlenentwicklung plus qualitative Rangschwellen D–S

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung E, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung E)
- **Inhalt/Grund:** E-R1-A: Modell R2 als langfristige Designrichtung: moderater numerischer Unterbau, qualitative Spezialisierung und neue nachvollziehbare mechanische Möglichkeiten statt ausschließlich größerer Zahlen. F Grundlagen, E Spezialisierung, D mögliche Vertiefung, C herausragende Techniken/regionale Bedeutung, B mögliche Half-Divine-Entwicklung gemäß Lore, A/S außergewöhnliche Seltenheit/Weltwirkung sind Leitbilder, keine festen Freischaltlisten oder Klassenbäume. Keine universelle geometrische Rangmacht (R1); begrenzte größere quantitative Sprünge ab B (R3) später ergebnisoffen prüfen. Keine endgültigen D–S-Formeln, Signatur-/Domänenregeln, B+-Slotzahl oder Freigabe weiterer Ränge. Ausreichende natürliche E-Erfahrung und gesonderte Nutzerentscheidung vor D. Beschlossene Zielrichtung, keine Implementierungsfreigabe und keine D+-Freigabe.
- **Siehe:** [PROG-02](#prog-02), [PROG-14](#prog-14), [KAMPF-04](#kampf-04)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung E-R1](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-r1) · [Forschung E (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md)

<a name="ent-103"></a>

### ENT-103 · Waffenprogression etwa ×1,4 als langfristige Orientierung

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung E, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung E)
- **Inhalt/Grund:** E-R2-A: Geltende F/E-Tabellen erhalten; ungefähr 1,4-facher Waffenwert je weiterem Rang als rechnerische Planungsrichtung, keine jetzt anzuwendende globale Formel oder verbindliche D–S-Tabelle. Vor jeder D-Freigabe explizite D-Tabelle pro Familie/Qualität mit konsistenten Werten und Preisen, inklusive Prüfung von Rüstung, Schild, Beute, Profilauflösung und Handel. Kein generischer Rückfall unter E; gespeicherte Einzelstücke und Angebote bleiben. A/S-Besonderheiten und qualitative Rangwirkung gesondert kalibrieren. Keine automatische Aufwertung. Beschlossene Zielrichtung, keine Implementierungsfreigabe und keine D+-Freigabe.
- **Siehe:** [PROG-13](#prog-13), [PROG-03](#prog-03), [PROG-02](#prog-02), [HANDEL-09](#handel-09)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung E-R2](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-r2) · [Forschung E (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md)

<a name="ent-104"></a>

### ENT-104 · Bedeutsame Taten aufzeichnen, Klassenwirkung später entscheiden

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung E, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung E)
- **Inhalt/Grund:** E-K1-A: N9 bleibt: neue bedeutsame Abenteuerleistungen mit stabilem Tatschlüssel und tatsächlichem Beleg einmal aufzeichnen, zunächst ohne neue Wirkung auf classQuality(). Geeignete spätere Kandidaten: außergewöhnliche Solo-Etage/Erstbezwingung, persönlicher Sieg über erheblich Stärkere, außergewöhnliche Überlebens-, Schutz-, Erkenntnis-, Rettungs- oder Erkundungsleistung. Keine bloßen Kill-/Auftrags-/Tageszähler oder Pflichtlisten. Bestehende Feats und Normal-/Rare-Freigabe unverändert. Konkrete D+/Rare-/Legendary-Wirkung und Abstufungen erst nach natürlicher E-Erfahrung und neuer Entscheidung. Beschlossene Zielrichtung, keine Implementierungsfreigabe und keine D+-Freigabe.
- **Siehe:** [PROG-08](#prog-08), [PROG-04](#prog-04), [ENT-81](#ent-81)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung E-K1](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-k1) · [Forschung E (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md)

<a name="ent-105"></a>

### ENT-105 · Meisterschaftstempo zunächst beobachten

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung E, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung E)
- **Inhalt/Grund:** E-K2-A: PP, Affinitäten, Kampfqualifikation, Kosten, Beförderungsbedarf und Evolution unverändert. Levelanstieg in beobachteten F-Läufen schneller als Skill-Meisterschaft; keine natürliche Evolution belegt. Bei 18 PP je qualifiziertem Kampf benötigen vier Beförderungen à 50/75/100 PP mindestens 12/17/23 qualifizierte Kämpfe desselben Skills (mit Übertrag). Letzte User21-Fortsetzung: Basic Attack P2/22 PP, Flame Lance P2/15 PP, zusätzlich zur früher berichteten User15-Beförderung. Längere natürliche F→E-Kampagne mit tatsächlicher Skillnutzung, Lernangeboten, PP und Rank-Evolution beobachten; erst bei belegtem Missverhältnis neu entscheiden. Kein XP-/PP-Eingriff. Beschlossene Zielrichtung, keine Implementierungsfreigabe und keine D+-Freigabe.
- **Siehe:** [PROG-04](#prog-04), [PROG-01](#prog-01), [PROG-07](#prog-07), [ENT-48](#ent-48)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung E-K2](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-k2) · [Forschung E (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md)

<a name="ent-106"></a>

### ENT-106 · Später außergewöhnliche individuelle Gruppenleistungen anerkennen

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung E, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung E)
- **Inhalt/Grund:** E-K3-B: Langfristig neben persönlichen offensiven Leistungen auch außergewöhnliche individuelle Schutz-, Kontroll-, Rettungs- oder taktische Beiträge in Gruppen anerkennen können, sofern mechanisch überprüfbar. Die bestehende persönliche Schadensregel ≥50 % bei gegnerbezogenen Feats und bisherige E-Klassenregeln bleiben bis zu gesonderter Entscheidung unverändert; keine ausdrückliche Solo-Pflicht und keine pauschale Senkung des Schwellenwerts. Kein Rare-/Legendary-Credit allein aus Anwesenheit, gemeinsamem Bosssieg oder Prosa. Individuelle kausale Beiträge, Gefahr, Einmaligkeit und nachweisbare Wirkung später klären. Keine neue Klassenwirkung aus N9 jetzt. Beschlossene Zielrichtung, keine Implementierungsfreigabe und keine D+-Freigabe.
- **Siehe:** [PROG-08](#prog-08), [PROG-04](#prog-04), [KAMPF-04](#kampf-04), [ENT-81](#ent-81)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung E-K3](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-k3) · [Forschung E (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md)

<a name="ent-107"></a>

### ENT-107 · Plausible rangpassende Ausrüstung neu materialisierter E-NPCs

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung E, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung E)
- **Inhalt/Grund:** E-N1-A: Kleiner späterer Konsistenzpunkt: neu materialisierte E-Abenteurer können zu Herkunft, Tätigkeit und Ausstattung passende E-Ausrüstung erhalten statt stets F-Vorlagenwerte. Kein Anspruch jedes E-NPC auf E-Gear; arme, ehemalige oder nicht aktiv kämpfende Personen können F-/gewöhnliche Gegenstände besitzen. Kampfstärke, Beruf, Vermögen und Besitz getrennt. Gültige konkrete Profile/IDs, bekannte NPC-Ausrüstung, Besitz, Einwilligung, Preise und Herkunft erhalten. Materialisierung, Partybeitritt, Wiederkehr, Reload und Revision dürfen keine wiederholte Beute-/Aufwertungserzeugung bewirken. Kein PC-Scaling. Beschlossene Zielrichtung, keine Implementierungsfreigabe und keine D+-Freigabe. Umgesetzt in .281 (Etappe 6, E1-N1: einmalig beim ersten Blatt, Rolle adventurer und E-Level; Kanon §5); offen: ehemalige oder arme Abenteurer ohne typisierte Quelle, gezeigte Waffe ohne Rang. GPT-Diffreview und natürliche Abnahme ausstehend. Präzisierung 01.12.2026: S7-B/S8-A (ENT-374/375) betreffen rangpassende erste Ausstattung auch bei nicht näher spezifizierter Waffe und ehemaligen Abenteurern; konkret etablierte andere Ausrüstung bleibt vorrangig.
- **Siehe:** [PARTY-07](#party-07), [PARTY-05](#party-05), [PROG-10](#prog-10), [PROG-03](#prog-03), [ENT-374](#ent-374), [ENT-375](#ent-375)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung E-N1](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-n1) · [Forschung E (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md) · [Bestätigte Nutzerentscheidung S1–S15 (GR1, 01.12.2026)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6fcf20f64b041893060d10f097b3f44f10c5f305/avereth-engine/docs/BUILD_281_ETAPPEN.md#L1323)

<a name="ent-108"></a>

### ENT-108 · Weitere Begleiterentwicklung nach C-/E-Erfahrung entscheiden

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung E, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung E)
- **Inhalt/Grund:** E-N2-A: Individuelle XP/PP, Attributverteilung, Ausrüstung, Autonomie und tatsächliche Ansprüche beibehalten. Weitere mechanische Lern-/Signatur-/Rank-Evolutionen, Rare+-Entwicklung, Ausrüstungskäufe aus eigenen Mitteln und langfristige Entwicklung erst auf Basis natürlicher C-/E-Erfahrung gesondert planen. Soziale Anliegen und Entscheidungskontext gemäß PARTY-06 bleiben beschlossen, ersetzen keine Lern-/Kaufbelege. Keine automatische Angleichung an Alaric, kein ungefragter Einsatz seines Geldes. Beschlossene Zielrichtung, keine Implementierungsfreigabe und keine D+-Freigabe.
- **Siehe:** [PROG-10](#prog-10), [PARTY-05](#party-05), [PARTY-06](#party-06), [PARTY-07](#party-07), [ENT-97](#ent-97), [ENT-98](#ent-98)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung E-N2](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-n2) · [Forschung E (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md)

<a name="ent-109"></a>

### ENT-109 · Wirtschaftsrahmen W1/W2/W4/W5/W6 kombinieren

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung E, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung E)
- **Inhalt/Grund:** E-W1-A: Konsistente rangbezogene Richtwerte (W1), orts- und anbietergerechte Sortimente (W2), seltene hochwertige Stücke mit glaubwürdiger Herkunft (W4), freiwillige Ausgaben für Lernen/Anfertigung/Zugang/Dienste (W5), Verwendung von Materialien/Trophäen für spätere Anfertigung (W6). Höherwertige Ware nicht grundsätzlich unverkäuflich: tatsächlich etablierte spezialisierte Händler und glaubwürdige Einzelstücke möglich, keine beliebige Verfügbarkeit. Keine globale Angebot-/Nachfragesimulation, Pflicht-Engine-Shops, Preisdeckel, Zwangssenken/Unterhaltspflicht oder Scaling nach PC-Level/Vermögen. Verbindlicher F-Gear-Preis und variable E-/Verkaufspreise bleiben gemäß Kanon. Konkrete D+-Werte, Crafting, regionale Anbieter, weitere Dienste und Spitzenstücke gesondert planen; A/S-Seltenheit offen. Beschlossene Zielrichtung, keine Implementierungsfreigabe und keine D+-Freigabe.
- **Siehe:** [HANDEL-09](#handel-09), [HANDEL-01](#handel-01), [HANDEL-04](#handel-04), [HANDEL-08](#handel-08), [PROG-02](#prog-02), [ENT-36](#ent-36)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung E-W1](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-w1) · [Forschung E (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md)

<a name="ent-110"></a>

### ENT-110 · Einkommensdelle F→E erst nach natürlichem E-Spiel entscheiden

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung E, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung E)
- **Inhalt/Grund:** E-W2-C: Bestehende Lohnrichtwerte nicht ändern. F L12–14 350–600 cp gegenüber E L15–17 100–200 cp sind belegte Richtwertdifferenz; riskante F-Arbeit darf mehr als einfache E-Arbeit zahlen. Ein dauerhaftes Kaufkraft-/Zugangsproblem ist natürlich unbelegt. Beobachten: tatsächlich wählbare F-/Proven-Aufträge nach Beförderung, Risiko/Anzahl/Weg, Verkaufserlöse, Parteianteile, Lehrer-/Ausrüstungszugang und tatsächliche Ausgaben. A (frühe Proven-Richtung etwa 300–450 cp) bleibt spätere Alternative, nicht freigegeben. Beschlossene Zielrichtung, keine Implementierungsfreigabe und keine D+-Freigabe.
- **Siehe:** [PROG-12](#prog-12), [PROG-01](#prog-01), [HANDEL-09](#handel-09)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung E-W2](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-w2) · [Forschung E (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md)

<a name="ent-111"></a>

### ENT-111 · Questlevel von Dungeonaufträgen aus festem Etagenprofil ableiten

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung E, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung E)
- **Inhalt/Grund:** E-W3-A: Kleine spätere Konsistenzkorrektur: mechanischen Referenzwert einer Räumung aus fest etabliertem Etagenprofil, nicht freier Board-Levelwahl oder zufällig gezogenem exaktem aktuellem Bosslevel ableiten. Questtyp nach tatsächlich belegter und bekanntmachbarer Schwierigkeit. Keine Offenlegung verborgener Gegner/Slots; veröffentlichte Konditionen unveränderlich, Revision konsistent. Lohn innerhalb glaubwürdiger Richtwerte flexibel, Auftraggeber und tatsächliche zusätzliche Arbeit können Unterschiede begründen. Gleiche mechanische Etage soll nicht wegen freier Zahlwahl stark unterschiedliche Quest-XP erzeugen. Kämpfe, XP-Regeln, Etagenprofile, bereits angenommene Verträge, Gate und Beförderung unverändert. Beschlossene Zielrichtung, keine Implementierungsfreigabe und keine D+-Freigabe. Umgesetzt in .281 für Räumungen (Etappe 6, E1-W3; Kanon §6); Typ derzeit standard, solange das E2-Etagenfeld fehlt. GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [QUEST-14](#quest-14), [QUEST-08](#quest-08), [QUEST-04](#quest-04), [PROG-01](#prog-01)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung E-W3](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-w3) · [Forschung E (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-112"></a>

### ENT-112 · Wirtschaftlicher Rangfaktor etwa ×2,5 als spätere Orientierung

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung E, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung E)
- **Inhalt/Grund:** E-W4-A: Gemeinsame langfristige Rangorientierung für gewöhnliche Löhne, Materialwerte und Ausrüstungspreise (historische Orientierung bis B), um Kaufkraft nicht ungewollt zu entwerten. Kein exakt gleicher Faktor für jedes Material: Seltenheit, Verwendung, tatsächliche Qualität/Herkunft rechtfertigen Unterschiede. Aktuelle F/E-Materialwerte und gespeicherte Preise/Angebote nicht rückwirkend ändern; konkrete Angleichung vor D gesondert mit natürlicher E-Kaufkraft ausarbeiten. Keine Preisdeckelung/Marktverwaltung. A/S-Ökonomie nicht verbindlich hochrechnen. Wirtschaftsmodelle mit angenommenem Verkauf, theoretischer Beuteteilung und erwartetem Bossloot sind Szenarien, kein tatsächliches Münzeinkommen. Beschlossene Zielrichtung, keine Implementierungsfreigabe und keine D+-Freigabe.
- **Siehe:** [HANDEL-09](#handel-09), [PROG-02](#prog-02), [PROG-13](#prog-13), [PROG-12](#prog-12)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung E-W4](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-w4) · [Forschung E (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md)

<a name="ent-113"></a>

### ENT-113 · R-A für neue Questfamilien, alternative Belohnungen später

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung E, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung E)
- **Inhalt/Grund:** E-B1-A: Für Forschung D Phase 1 als Ausgangsmodell R-A: vorhandene Lohnrichtwerte mit plausibler familien-/aufgabenbezogener Orientierung, vorhandene Quest-XP-Formel und Typ nach tatsächlicher Schwierigkeit und belegter Gefahr. Berichtsfaktoren 0,5–1,4 und Beispielwerte sind Kalibrierungsvorschläge, keine starre Familie/Rang-Regel oder feste Geld-/XP-Grenze. Nichtkampf nicht automatisch geringer bewerten: anspruchsvolle Ermittlung/Rettung kann mehr wert sein als gewöhnliche Jagd. 34–68 % gegenüber einer Jagd sind nur Beispiel mit drei gleichstufigen Normalgegnern. Zusätzliche Zielbausteine erzeugen nicht automatisch +0,2 Lohn; wirklicher Aufwand, Risiko und Ziel statt technischer Anzahl. XP-Typ/Vergütung vor Annahme fixieren, spätere Schwierigkeiten ändern Vertrag nicht automatisch. Kampf-XP separat, dieselbe Abenteuerleistung höchstens einmal Abenteuer-XP/Tatenbuch (N7), keine Doppelvergütung. R-C als spätere optionale Ergänzung ab Forschung D Phase 2 (nicht Rang D): tatsächlich gebuchter Lernzugang, Gegenstand, Ortskenntnis oder Kontakt aus nachvollziehbarer Quelle; keine frei erfundenen mechanischen Belohnungen. R-B nicht als starre Weltstundenformel übernehmen. Beschlossene Zielrichtung, keine Implementierungsfreigabe und keine D+-Freigabe. Umgesetzt in .281 als kalibrierbare Inhaltswerte rules.guild.board.variable (reach 0,6–0,8, recover 0,7–1,0; Etappe 12; Kanon §6). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [QUEST-01](#quest-01), [QUEST-09](#quest-09), [QUEST-03](#quest-03), [QUEST-13](#quest-13), [ENT-79](#ent-79), [ENT-83](#ent-83), [ENT-85](#ent-85)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung E-B1](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-b1) · [Forschung E (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-114"></a>

### ENT-114 · Optionale vordefinierte Teilstufe: 50 % Geld und 50 % Quest-XP

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung E, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung E)
- **Inhalt/Grund:** E-B2-A: T1 als erster Standard für geeignete Verträge: optional vorab definierte Teilstufe mit 50 % des vereinbarten Geldlohns und 50 % voller Quest-XP; konkrete ganzzahlige Beträge, Rundung und stabile Teilungsreihenfolge im Fachplan eindeutig festlegen. Kein Zwangsteilerfolg. Abrechnung nur nach tatsächlich erreichter Teilbedingung und gewähltem Teilabschluss beziehungsweise nach N3/N12 bei unmöglichem Vollziel; vorher weiter Vollerfüllung versuchen. Kein voller oder anteiliger Beförderungscredit (N14), keine automatische Zahlung, Doppelvergütung oder künstliche Rang-/Geldstrafe. T2/T3 erst bei Bedarf neu entscheiden; historische Verträge unverändert. Beschlossene Zielrichtung, keine Implementierungsfreigabe und keine D+-Freigabe. Umgesetzt in .281 (Etappe 12: 50 % von Geld und Quest-XP, abgerundet, bei Veröffentlichung fixiert; Kanon §6). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [QUEST-13](#quest-13), [QUEST-09](#quest-09), [QUEST-08](#quest-08), [PARTY-01](#party-01), [ENT-75](#ent-75), [ENT-84](#ent-84), [ENT-86](#ent-86)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung E-B2](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-b2) · [Forschung E (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-115"></a>

### ENT-115 · Gewöhnliche Gegenstandsbelohnungen im Vertragsrang, zunächst höchstens fine

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung E, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung E)
- **Inhalt/Grund:** E-B3-A: Für gewöhnliche neue Gildenverträge und erste Einführung: tatsächlicher Gegenstand aus glaubwürdiger Herkunft/Bestand eines berechtigten Auftraggebers, gültiges Engineprofil im Vertragsrang, zunächst höchstens fine. Vorab zugesicherte Kondition, keine freie Erfindung mechanischer Werte oder nachträgliche Aufwertung. Bossloot, vorhandene Beute und garantierter Erstfund bleiben unverändert. Kein dauerhaftes allgemeines Verbot höherwertiger Questbelohnungen: außergewöhnliche seltene Ausnahmen später gesondert fachlich begründen und freigeben, nicht aus gewöhnlichem Board würfeln. Weitere Belohnungsarten und konkrete Werte mit D/E abstimmen. Beschlossene Zielrichtung, keine Implementierungsfreigabe und keine D+-Freigabe.
- **Siehe:** [QUEST-01](#quest-01), [QUEST-09](#quest-09), [PROG-03](#prog-03), [HANDEL-09](#handel-09), [ENT-83](#ent-83)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung E-B3](../recherche/AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#e-b3) · [Forschung E (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md)

<a name="ent-116"></a>

### ENT-116 · First Strike für beide Seiten abgeschafft

- **Art:** festgelegt · **Entscheider:** Nutzer (User21-Fortsetzung R2-05, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (User21-Fortsetzung)
- **Inhalt/Grund:** R2-05: First Strike (seit c.6.6.7) entfällt für Alaric und NPCs. Offene Angriffe folgen der regulären Initiative und werden im eigenen Zug mit den Bändern dieses Zuges ausgeführt; gewählte Angriffe, Ziele und kombinierte Haupt-/Nebenaktion werden korrekt auf den regulären Zug übertragen. Echte Ambush Opening Actions bleiben einschließlich Krit. Historischer Anlass (Flächenangriff unter aufschließenden Gegnern) und Schutzfälle berücksichtigt: Unmögliches beim Erklären bucht nichts, unterwegs unmöglich Gewordenes bucht nichts und lässt neu wählen. Umgesetzt in .277 (technisch abgenommen; GPT-Diffreview ausstehend).
- **Siehe:** [KAMPF-09](#kampf-09)
- **Belege:** [GPT-Abschlussreview User21-Fortsetzung](../testrun_10b/user-20261130-143042-276/fortsetzung_2/REVIEW_2.md) · [Claude-Gegenreview User21-Fortsetzung (R2-05–08)](../testrun_10b/user-20261130-143042-276/fortsetzung_2/CODEX_GEGENREVIEW.md) · [Abnahme und Installation .277](../recherche/AVERETH_277_USER21_KORREKTUREN_ABNAHME_UND_INSTALLATION.md)

<a name="ent-117"></a>

### ENT-117 · Variabler Boardplatz: Ersatzjagd ohne zusätzlichen Aufruf

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan D, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan D)
- **Inhalt/Grund:** O1-B: Ersatzjagd aus derselben Generatorantwort; wenn auch diese ungültig ist, vier gültige Angebote. Kein zusätzlicher Aufruf für die Quote. Beschlossene Zielrichtung, keine Implementierungsfreigabe. Umgesetzt in .281 (Etappe 12, board-5.6: fallback_hunt derselben Antwort, sonst vier Angebote; Kanon §6). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [QUEST-05](#quest-05), [ENT-73](#ent-73), [ENT-377](#ent-377), [ENT-384](#ent-384)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_D_ABENTEUER_UND_QUESTARCHITEKTUR.md#17-bestätigte-detailentscheidungen-und-gpt-präzisierungen) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-118"></a>

### ENT-118 · Questanker als reservierte Identität

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan D, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan D)
- **Inhalt/Grund:** O2-B: Orte nach .277 im Weltbestand; Personen, Objekte und Einzelkreaturen als reservierte Identität bis zum zulässigen Weltvorgang. Keine vorweggenommene Begegnung oder sichtbarer Fund. Vorhandene Identitäten haben Vorrang. Beschlossene Zielrichtung, keine Implementierungsfreigabe. Umgesetzt in .281 für Orte und Objekte (Etappe 12; Kanon §6); Personen und Einzelkreaturen nicht gebaut. GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [QUEST-01](#quest-01), [ENT-74](#ent-74)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_D_ABENTEUER_UND_QUESTARCHITEKTUR.md#17-bestätigte-detailentscheidungen-und-gpt-präzisierungen) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-119"></a>

### ENT-119 · Organisch erweiterbares Suchgebiet

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan D, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan D)
- **Inhalt/Grund:** O3-B: Ab D1b können belegte, ankerbezogene Hinweise den Suchbereich erweitern. Keine neue Zielidentität, keine zwingende Spurenfolge oder Pflichtgespräche. Beschlossene Zielrichtung, keine Implementierungsfreigabe. Fortschreibung 11.12.2026: Für gewöhnliche Bergungsaufträge im Experimentstand durch ENT-431 (D4) überholt; das Suchgebiet ist dort nur ein erzählerischer Hinweis. ENT-119 bleibt Zielrichtung für Aufträge mit echter Ortspflicht. Der reguläre Stand A0 `851f6278` ist unverändert.
- **Siehe:** [QUEST-01](#quest-01), [ENT-85](#ent-85), [ENT-431](#ent-431), [QUEST-15](#quest-15)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_D_ABENTEUER_UND_QUESTARCHITEKTUR.md#17-bestätigte-detailentscheidungen-und-gpt-präzisierungen) · [Nutzerentscheidungen D1–D7](../recherche/AVERETH_NUTZERTEST_D1_D7_ENTSCHEIDUNGEN.md)

<a name="ent-120"></a>

### ENT-120 · Aufgabe und Teilabrechnung getrennt

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan D, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan D)
- **Inhalt/Grund:** O4-C: Aufgabe allein beendet ohne Abrechnung. Erreichte Teilstufe und Betrag anbieten; ausdrücklich gewählte Abrechnung beendet den Vertrag. Ein klar formulierter kombinierter Wunsch genügt im selben Zug. Bei unmöglichem Vollziel ist die autorisierte Abgabe der erreichten Teilstufe möglich, keine automatische Zahlung durch Weltvorgang. Beschlossene Zielrichtung, keine Implementierungsfreigabe. Umgesetzt in .281 (Etappe 12; Gegenreview 2 Nr. 3/6/20: Aufgabe ohne Abrechnung, T1 im HUD bei unmöglichem Vollziel, Regeltext angeglichen; Kanon §6). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [QUEST-13](#quest-13), [ENT-75](#ent-75), [ENT-114](#ent-114)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_D_ABENTEUER_UND_QUESTARCHITEKTUR.md#17-bestätigte-detailentscheidungen-und-gpt-präzisierungen) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-121"></a>

### ENT-121 · Teilabrechnung nach angenommener Partnervergütung

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan D, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan D)
- **Inhalt/Grund:** O5-C: Gewöhnlich bleibt der vereinbarte Festbetrag bestehen; ausdrücklich vereinbarte Bedingungen (z. B. volle Erfüllung) gelten. Hälftige Beteiligung am tatsächlich erzielten Erlös. Keine neue Vertragsarchitektur oder nachträgliche Kürzung. Bereits entstandene Ansprüche und Zahlungen bleiben. Beschlossene Zielrichtung, keine Implementierungsfreigabe. Umgesetzt in .281 (Etappe 12 K1.1; Gegenreview 2 Nr. 1: Hälfte vom tatsächlich gezahlten Betrag; Kanon §6); Anspruch nach Austritt bei Vertragsende ohne Zahlung als Entscheidungsbedarf. GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [PARTY-01](#party-01), [ENT-70](#ent-70), [ENT-114](#ent-114)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_D_ABENTEUER_UND_QUESTARCHITEKTUR.md#17-bestätigte-detailentscheidungen-und-gpt-präzisierungen) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-122"></a>

### ENT-122 · Suchziel auch ohne bekannten Namen

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan D, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan D)
- **Inhalt/Grund:** O6-B: Person kann anhand belegter Beschreibung, Rolle oder eindeutiger Merkmale gesucht werden; stabile interne ID, keine erfundene Namenskenntnis. Beschlossene Zielrichtung, keine Implementierungsfreigabe.
- **Siehe:** [QUEST-01](#quest-01), [ENT-85](#ent-85)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_D_ABENTEUER_UND_QUESTARCHITEKTUR.md#17-bestätigte-detailentscheidungen-und-gpt-präzisierungen)

<a name="ent-123"></a>

### ENT-123 · Leistungsschlüssel mit konkretem Beleg und Leistungsbezug

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan D, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan D)
- **Inhalt/Grund:** O7-A: Konkretes Belegevent statt Tag; dieselbe tatsächliche Leistung höchstens einmal Abenteuer-XP und Tat. Wiederholte Ankunft allein ist keine neue wertvolle Leistung. Zweck, neue Erkenntnis und tatsächliche Handlung entscheiden; bei teilweise überlappenden Mehrzielverträgen nur neue Leistung vergüten, Aufteilung vor Einführung fachlich präzisieren. Beschlossene Zielrichtung, keine Implementierungsfreigabe.
- **Siehe:** [QUEST-03](#quest-03), [QUEST-09](#quest-09), [PROG-08](#prog-08), [ENT-79](#ent-79), [ENT-81](#ent-81)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_D_ABENTEUER_UND_QUESTARCHITEKTUR.md#17-bestätigte-detailentscheidungen-und-gpt-präzisierungen)

<a name="ent-124"></a>

### ENT-124 · Zunächst keine Gegenstandsbelohnung bei Teilabschluss

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan D, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan D)
- **Inhalt/Grund:** O8-A: Nur vorab vereinbarte anteilige Münzen und Quest-XP. Gesonderte kleinere Gegenstandsbelohnung später ausdrücklich entscheiden; keine automatische Halbierung oder Ersatzware. Beschlossene Zielrichtung, keine Implementierungsfreigabe. Befolgt in .281 (Etappe 12: keine Gegenstandsbelohnung bei Teilabschluss; Kanon §6). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [QUEST-09](#quest-09), [ENT-114](#ent-114), [ENT-115](#ent-115)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_D_ABENTEUER_UND_QUESTARCHITEKTUR.md#17-bestätigte-detailentscheidungen-und-gpt-präzisierungen) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-125"></a>

### ENT-125 · Enginegeprüfte und frei ausgestaltete Teilziele

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan D, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan D)
- **Inhalt/Grund:** O9-C: Zulässige Bausteinkombinationen je Familie mit eigenständig wertvollem Teilziel; konkrete Ausgestaltung frei. Keine Pflichtteilstufe oder bloße Wegstrecke als Belohnungsgrund. Beschlossene Zielrichtung, keine Implementierungsfreigabe. In .281 für die Familien reach und recover umgesetzt (Etappe 12: variableListingWhy, Teilstufe nur mit eigenständiger Teilleistung). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [QUEST-09](#quest-09), [QUEST-13](#quest-13), [ENT-75](#ent-75)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_D_ABENTEUER_UND_QUESTARCHITEKTUR.md#17-bestätigte-detailentscheidungen-und-gpt-präzisierungen) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-126"></a>

### ENT-126 · Ermittlungen zuerst verankert, langfristig auch offen

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan D, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan D)
- **Inhalt/Grund:** O10-C: Erste mechanisch überprüfbare Ermittlungsfamilie D3 mit verankerter Wahrheit (L-1). Langfristig auch hybride oder offene Ursachen aus tatsächlichem Weltgeschehen; gesondert planen und freigeben, kein vorab festgeschriebenes Weltdrehbuch. Beschlossene Zielrichtung, keine Implementierungsfreigabe.
- **Siehe:** [QUEST-01](#quest-01), [QUEST-09](#quest-09), [ENT-85](#ent-85)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_D_ABENTEUER_UND_QUESTARCHITEKTUR.md#17-bestätigte-detailentscheidungen-und-gpt-präzisierungen)

<a name="ent-127"></a>

### ENT-127 · Gewaltfreie Lösungen nur bei passenden Vertragszielen

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan D, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan D)
- **Inhalt/Grund:** O11-B: Vorab ausgeschriebene überprüfbare Endbedingungen pro geeigneter Vertragsart; keine Umdeutung gewöhnlicher Tötungsaufträge. Konkrete Bedingungen ab D3 fachlich festlegen. Beschlossene Zielrichtung, keine Implementierungsfreigabe.
- **Siehe:** [QUEST-09](#quest-09), [ENT-78](#ent-78)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_D_ABENTEUER_UND_QUESTARCHITEKTUR.md#17-bestätigte-detailentscheidungen-und-gpt-präzisierungen)

<a name="ent-128"></a>

### ENT-128 · Alte Liefer- und Eskortepfade erst nach Bewährung prüfen

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan D, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan D)
- **Inhalt/Grund:** O12-B: Gemeinsame Mechanismen erhalten; Stilllegung nach D2a-Bewährung und gesonderter Entscheidung. Keine vorzeitige Entfernung. Beschlossene Zielrichtung, keine Implementierungsfreigabe.
- **Siehe:** [QUEST-02](#quest-02), [ENT-80](#ent-80)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_D_ABENTEUER_UND_QUESTARCHITEKTUR.md#17-bestätigte-detailentscheidungen-und-gpt-präzisierungen)

<a name="ent-129"></a>

### ENT-129 · Zuschauer an tatsächlich belebten offenen Stadtorten

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan B, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan B)
- **Inhalt/Grund:** D1-A: Offene Stadtplätze wie Straßen behandeln, Zuschauer aber nur bei plausibel tatsächlicher Belebung; kein automatischer Menschenandrang am verlassenen Platz. Gezielter Kampf unverändert, Flächenwirkung nach bestehender Mechanik. Umgesetzt in .278 (Fachplan B Paket 1; technisch abgenommen, GPT-Diffreview ausstehend).
- **Siehe:** [WELT-03](#welt-03), [ENT-63](#ent-63)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_B_WELT_UND_PULSE.md#12-bestätigte-detailentscheidungen-und-gpt-präzisierungen) · [Abnahme .278](../recherche/AVERETH_278_B1_C0_ABNAHME_UND_INSTALLATION.md)

<a name="ent-130"></a>

### ENT-130 · Alaric kann ausdrücklich selbst Wache halten

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan B, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan B)
- **Inhalt/Grund:** D2-A: Bewusst gewähltes Wachbleiben und Beobachten, nicht jedes Warten, ermöglicht die vorhandene Wahrnehmungsprüfung. Wachende verzichten auf Erholung. Erfolg kann Hinterhalt verhindern und Vorbereitung verbessern, ohne garantierte Mindestdistanz oder First Strike; räumlich belegte Lage bleibt maßgeblich. Umgesetzt in .278 (Fachplan B Paket 1; technisch abgenommen, GPT-Diffreview ausstehend). Seit .281 (Etappe 4, Fable V1) über das typisierte Planner-Feld activity.watch statt Wortmuster; Regel unverändert. GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [WELT-11](#welt-11), [ENT-62](#ent-62)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_B_WELT_UND_PULSE.md#12-bestätigte-detailentscheidungen-und-gpt-präzisierungen) · [Abnahme .278](../recherche/AVERETH_278_B1_C0_ABNAHME_UND_INSTALLATION.md) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-131"></a>

### ENT-131 · Tatsächlich genutzter Wetterschutz bei Rast

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan B, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan B)
- **Inhalt/Grund:** D3-B: Natürlicher oder baulicher Schutz und tatsächlich verwendetes Zelt/Plane können Wetterfolgen mindern. Besitz oder bloßer Ortsname allein ist kein sicherer Nutzungsbeleg. Aufbau kann Teil derselben Rast sein, kein Pflichtzug. Nur Wetter, nicht jedes Hindernis, wird dadurch nicht unterbrechend; Gefahr bleibt möglich. Umgesetzt in .278 (Fachplan B Paket 1; technisch abgenommen, GPT-Diffreview ausstehend). Seit .281 (Etappe 4, Fable V1) über das typisierte Planner-Feld activity.shelter (Objekt, Menge, Halter in der folgenden Gruppe) statt Wortmuster; Regel unverändert. GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [WELT-03](#welt-03), [WELT-11](#welt-11), [ENT-62](#ent-62)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_B_WELT_UND_PULSE.md#12-bestätigte-detailentscheidungen-und-gpt-präzisierungen) · [Abnahme .278](../recherche/AVERETH_278_B1_C0_ABNAHME_UND_INSTALLATION.md) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-132"></a>

### ENT-132 · Gerüchte aus allen plausiblen Wissensquellen

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan B, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan B)
- **Inhalt/Grund:** D4-C: Berufe wie Wirt, Händler, Gildenpersonal, Fährmann und Torwache bevorzugen, nicht als abschließende Zugangsliste. Andere Personen mit eigenem Erlebnis oder plausibler Informationskette ebenfalls zulassen. Nur tatsächlich öffentlich wahrnehmbare Teile eines Ereignisses, keine vollständigen Engine-Records, keine Privatkenntnis oder automatische Wissensbuchung. Beschlossene Zielrichtung, keine Implementierungsfreigabe.
- **Siehe:** [WELT-05](#welt-05), [ENT-65](#ent-65)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_B_WELT_UND_PULSE.md#12-bestätigte-detailentscheidungen-und-gpt-präzisierungen)

<a name="ent-133"></a>

### ENT-133 · Offene Stadtorte über gespeichertes Merkmal klassifizieren

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan B, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan B)
- **Inhalt/Grund:** D5-A: Kleines strukturiertes Merkmal für belegte offene/innere Orte; vorhandene Ortsarten, Tags und explizite Merkmale vor Namensheuristik. Fehlende Angabe ist nicht automatisch ein sicherer Innenraum; gesicherte Innenräume behalten Schutz. Verbraucher gezielt prüfen. Umgesetzt in .278 (Fachplan B Paket 1; technisch abgenommen, GPT-Diffreview ausstehend).
- **Siehe:** [WELT-03](#welt-03), [ENT-63](#ent-63)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_B_WELT_UND_PULSE.md#12-bestätigte-detailentscheidungen-und-gpt-präzisierungen) · [Abnahme .278](../recherche/AVERETH_278_B1_C0_ABNAHME_UND_INSTALLATION.md)

<a name="ent-134"></a>

### ENT-134 · Mechanische PULSE-Grundlage vor Ereignisausbau separat abnehmen

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan B, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan B)
- **Inhalt/Grund:** D6-A: Paket 1 getrennt von Paket 2 implementieren und technisch abnehmen; Paket 2 mit C koordinieren. Keine Pflicht zu persönlichem Spieltest nach jedem Teilpaket; Buildreihenfolge übergreifend später festlegen. Durchgangsort nur bei belegter Unterwegs-Situation, Abschied am Start bleibt dort; belegte Weiterreise ohne künstlichen Pflichtzug, keine erfundene Ankunft. Halt nur bei echter Gefahr oder tatsächlicher Blockade mit neuer Spielerentscheidung, vor späteren Buchungen. Befolgt in .278: Paket 1 ohne Ereignisausbau umgesetzt und getrennt technisch abgenommen (GPT-Diffreview ausstehend); Paket 2 folgt gesondert mit C-2. Befolgt: Paket 2 in .281 (Etappe 10) gesondert nach Paket 1 umgesetzt. GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [WELT-02](#welt-02), [WELT-06](#welt-06), [WELT-15](#welt-15), [ENT-57](#ent-57), [ENT-58](#ent-58), [ENT-68](#ent-68)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_B_WELT_UND_PULSE.md#12-bestätigte-detailentscheidungen-und-gpt-präzisierungen) · [Abnahme .278](../recherche/AVERETH_278_B1_C0_ABNAHME_UND_INSTALLATION.md) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-135"></a>

### ENT-135 · Gildenwissen mit nachvollziehbarer öffentlicher oder direkter Quelle

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan B, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan B)
- **Inhalt/Grund:** D7-C: Direkte belegte Berichte und plausibel verbreitete öffentliche Ereignisse der eigenen Siedlung können Folgeaufträge begründen; Öffentlichkeit, Informationsweg, verstrichene Zeit und Zuständigkeit beachten. Kandidat mit Herkunft, keine automatische Kenntnisbuchung der Thekenperson, keine geheimen Details. Gemeinsamer B/C-Hinweisplatz begrenzt nur zusätzliche Anregung, niemals natürliche NPC-Reaktion. Unveränderten Anlass nicht nach Ablauf der letzten acht Schlüssel wieder anbieten. Beschlossene Zielrichtung, keine Implementierungsfreigabe.
- **Siehe:** [WELT-05](#welt-05), [WELT-06](#welt-06), [NPC-06](#npc-06), [QUEST-10](#quest-10), [ENT-65](#ent-65), [ENT-68](#ent-68), [ENT-82](#ent-82), [ENT-92](#ent-92)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_B_WELT_UND_PULSE.md#12-bestätigte-detailentscheidungen-und-gpt-präzisierungen)

<a name="ent-136"></a>

### ENT-136 · Soziale Begegnung und belegte Persönlichkeitsentwicklung

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan C, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan C)
- **Inhalt/Grund:** C-F1-C: Tatsächliche soziale Trennung oder belegte neue Entwicklung bei langfristiger Zusammenarbeit. 120 Spielminuten, Rast/Nacht und sechs Stunden sind anfängliche technische Orientierungen, keine universellen Spielregeln und kein alleiniger Ankerbeleg. Keine künstliche Trennung; D3/D13 und Gewohnheitsbeleg bleiben. Beschlossene Zielrichtung, keine Implementierungsfreigabe. Umgesetzt in .281 (Etappe 11: soziale Spanne state.social, Raumwechsel keine Begegnung; Gegenreview 2 Nr. 14: Rast mit Dauer, Nacht immer; Kanon §3); Mindestdauer und Gewohnheitsbeleg ohne Rast als Entscheidungsbedarf. GPT-Diffreview und natürliche Abnahme ausstehend. Präzisierung S10-B (01.12.2026): Auch bei dauerhafter gemeinsamer Anwesenheit darf eine bedeutsame spätere gemeinsame Erfahrung einen Persönlichkeitsanker begründen. Keine erzwungene Trennung/Rast, kein Anker allein durch Zeitablauf oder erste Reaktion; D3/D13 bleiben. Rast-Mindestdauer ist eine getrennte offene Detailfrage. Umsetzung am .281-Endcode abgleichen. GPT-282-03/ENT-383: Entwicklungsmöglichkeit nach bedeutsamer gemeinsamer Erfahrung von Händlerbegegnung trennen; Routinekampf allein ist kein ausreichender Gewohnheitsbeleg.
- **Siehe:** [NPC-03](#npc-03), [NPC-04](#npc-04), [NPC-13](#npc-13), [ENT-89](#ent-89), [ENT-383](#ent-383)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_C_NPC_UND_BEZIEHUNGEN.md#13-bestätigte-detailentscheidungen-und-gpt-präzisierungen) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md) · [Bestätigte Nutzerentscheidung S1–S15 (GR1, 01.12.2026)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6fcf20f64b041893060d10f097b3f44f10c5f305/avereth-engine/docs/BUILD_281_ETAPPEN.md#L1323) · [Bestätigte Nutzerentscheidungen E1–E3 und GPT-282-01–04 (01.12.2026)](../recherche/AVERETH_282_KONSOLIDIERTER_RESTABGLEICH_UND_PATCHPLAN.md#bestaetigte-nutzerentscheidungen-282)

<a name="ent-137"></a>

### ENT-137 · Situationsabhängiges soziales Kontextbudget

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan C, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan C)
- **Inhalt/Grund:** C-F2-B: Sozialanteil nach Relevanz, Situation und Gesamtprompt; 180 Tokens/13 % als Mess- und Planungsorientierung, nicht als feste Spielregel. Mechanisch notwendiger Kontext hat Vorrang, persönliche Gespräche können mehr relevante Geschichte erhalten. Keine zusätzlichen Modellaufrufe; tatsächliche Gesamtprompts messen. Umgesetzt in .278 (C-0): Sozialanteil von KNOWN PEOPLE nach Situation (kein Anteil im Kampf, 180 Tokens/13 %, im Gespräch ×1,5), hinter Pflichtangaben, eigener Erinnerung und Szenenabschnitten; Diagnose je Zug; gemessen an 1070 Zügen (technisch abgenommen, GPT-Diffreview ausstehend). Seit .281 im Kontextplan v2 als Diagnose (Etappe 8); die Orientierung wurde in 60 von 148 Zügen überschritten, Entscheidungsbedarf (Kanontext oder Kappe). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [NPC-04](#npc-04), [NPC-13](#npc-13), [TECH-05](#tech-05), [ENT-93](#ent-93), [ENT-96](#ent-96)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_C_NPC_UND_BEZIEHUNGEN.md#13-bestätigte-detailentscheidungen-und-gpt-präzisierungen) · [Abnahme .278](../recherche/AVERETH_278_B1_C0_ABNAHME_UND_INSTALLATION.md) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-138"></a>

### ENT-138 · Gemeinsame Kampferlebnisse und belegte kritische Zustände

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan C, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan C)
- **Inhalt/Grund:** C-F3-B: Tatsächliche Teilnahme und Kampfseite statt XP-Anspruch für gemeinsame Geschichte; mitkämpfende Gefallene und Geflohene bleiben erfasst, bloße Zeugen sind keine Mitstreiter. Kritische Zwischenzustände und Rettungen nur aus tatsächlich gebuchten Belegen. Kein neuer Downed-Zustand, keine Wiederbelebung. XP-Regeln bleiben unverändert. Umgesetzt in .278 (C-0): Kampfdatensatz mit Seiten, Schicksalen, Boss nach Profil und Beinahe-Tod aus der Buchung; XP-Regeln unverändert (technisch abgenommen, GPT-Diffreview ausstehend).
- **Siehe:** [NPC-14](#npc-14), [PARTY-01](#party-01), [ENT-90](#ent-90), [ENT-96](#ent-96), [ENT-12](#ent-12)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_C_NPC_UND_BEZIEHUNGEN.md#13-bestätigte-detailentscheidungen-und-gpt-präzisierungen) · [Abnahme .278](../recherche/AVERETH_278_B1_C0_ABNAHME_UND_INSTALLATION.md)

<a name="ent-139"></a>

### ENT-139 · Absichten im bestehenden Thread-Katalog

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan C, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan C)
- **Inhalt/Grund:** C-F4-A: Ausgesprochene Absichten zunächst im vorhandenen THREADS-Katalog. Eigene Kurzliste nur bei später belegtem Bedarf durch Modellverarbeitung oder Messung; keine zweite Datenbank, keine automatische Anwesenheit oder Bewegung. Beschlossene Zielrichtung, keine Implementierungsfreigabe. Umgesetzt in .281 (Etappe 11: Absichten als Thread-Art plan im bestehenden THREADS-Katalog; Kanon §3). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [NPC-16](#npc-16), [ENT-91](#ent-91)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_C_NPC_UND_BEZIEHUNGEN.md#13-bestätigte-detailentscheidungen-und-gpt-präzisierungen) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-140"></a>

### ENT-140 · Abwesende Begleiter bei Relevanz kompakt erinnern

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan C, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan C)
- **Inhalt/Grund:** C-F5-C: Anwesende Begleiter mit nötigem mechanischem Kontext; wartende oder abwesende bei Relevanz kompakt mit letztem bekanntem Standort und NOT PRESENT, keine vollständige Karte pro Zug, keine automatische Teilnahme oder fremdes Wissen. Umgesetzt in .278 (C-0): Begleiterblock und AWAY-Zeile mit letztem bekanntem Ort und NOT PRESENT nur bei Erwähnung (technisch abgenommen, GPT-Diffreview ausstehend).
- **Siehe:** [NPC-13](#npc-13), [NPC-14](#npc-14), [PARTY-06](#party-06), [ENT-90](#ent-90), [ENT-97](#ent-97)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_C_NPC_UND_BEZIEHUNGEN.md#13-bestätigte-detailentscheidungen-und-gpt-präzisierungen) · [Abnahme .278](../recherche/AVERETH_278_B1_C0_ABNAHME_UND_INSTALLATION.md)

<a name="ent-141"></a>

### ENT-141 · Gezielte Erinnerungskorrektur erst bei natürlichem Bedarf

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan C, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan C)
- **Inhalt/Grund:** C-F6-B: Vorhandene Revisionen zunächst nutzen; C-4 erst nach belegtem Bedarf aus längeren natürlichen Kampagnen und gesonderter Nutzerentscheidung über falsche Buchung gegenüber Uneinigkeit. Keine freie Unterdrückung wahrer negativer Erinnerungen, gültiger Absprachen, Schulden, fremder Gedanken oder mechanischer Folgen. Beschlossene Zielrichtung, keine Implementierungsfreigabe.
- **Siehe:** [NPC-08](#npc-08), [ENT-94](#ent-94)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_C_NPC_UND_BEZIEHUNGEN.md#13-bestätigte-detailentscheidungen-und-gpt-präzisierungen)

<a name="ent-142"></a>

### ENT-142 · Gemeinsame B/C-Hinweissperre nach Belegversion

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan C, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan C)
- **Inhalt/Grund:** C-F7-B: Eine gemeinsame aus vorhandenen Events abgeleitete Projektion; unveränderter Anlass bleibt auch nach mehr als acht anderen Hinweisen gesperrt. Nur relevante neue Belegversion ermöglicht erneute Engine-Anregung. Keine zweite Datenbank oder Einschränkung gewöhnlicher NPC-Autonomie. Entspricht bereits bestätigtem GPT-B-04. Beschlossene Zielrichtung, keine Implementierungsfreigabe. Umgesetzt in .281 (Etappe 10: hint_recent aus outcome.recorded; Gegenreview 2 Nr. 8: ein Schlüssel je Absprache; Kanon §3/§8). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [NPC-06](#npc-06), [NPC-16](#npc-16), [WELT-06](#welt-06), [ENT-92](#ent-92), [ENT-135](#ent-135)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_C_NPC_UND_BEZIEHUNGEN.md#13-bestätigte-detailentscheidungen-und-gpt-präzisierungen) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-143"></a>

### ENT-143 · Dauerfeindschaft und tatsächliche Gewaltfreigabe getrennt prüfen

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan C, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan C)
- **Inhalt/Grund:** GPT-C-02: Qualitative soziale Haltung verändert keine Kampfmechanik. Dauerfeindschaft, Drohung, unmittelbare Angriffsabsicht und begonnener Kampf unterscheiden; keine automatische Gewaltfreigabe durch bloße Drohung oder mechanische Schwellenwertänderung. Vorgeschlagene ±40-Werte und alle Verbraucher von opensViolence, sideOf und Envelope erst am Produktpfad gezielt absichern; bestehende legitime Gewalt- und Bündnisfälle erhalten. Beschlossene Zielrichtung, keine Implementierungsfreigabe. Umgesetzt in .281 (Etappe 11: Kampfhaltung nur mit kind und Beleg, genau ±20 bzw. 0; Gegenreview 2 Nr. 13: Envelope; Kanon §3); Dauerfeindschaft nur in Worten als Entscheidungsbedarf. GPT-Diffreview und natürliche Abnahme ausstehend. Bestätigung S11-B (01.12.2026): Soziale Feindschaft und mechanische Kampfhaltung getrennt; nur ausreichend belegte tatsächliche Gewaltbereitschaft bzw. legitime Kampf-/Bündnisautorität. Abneigung oder Drohung allein nie automatische Gewaltfreigabe. GR2 Nr. 13 korrigiert den Wortlaut, GPT-GR2 C.2 bleibt als mechanischer Prüfpunkt offen.
- **Siehe:** [NPC-15](#npc-15), [ENT-88](#ent-88)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_C_NPC_UND_BEZIEHUNGEN.md#13-bestätigte-detailentscheidungen-und-gpt-präzisierungen) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md) · [Bestätigte Nutzerentscheidung S1–S15 (GR1, 01.12.2026)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6fcf20f64b041893060d10f097b3f44f10c5f305/avereth-engine/docs/BUILD_281_ETAPPEN.md#L1323)

<a name="ent-144"></a>

### ENT-144 · Dauerhafte Rolle inhaltlich von Tätigkeit und Erfahrung trennen

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan C, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan C)
- **Inhalt/Grund:** GPT-C-03: Beruf/mehrteilige dauerhafte Rolle schützen, situative Tätigkeit und vergangene Erfahrung getrennt speichern. Keine starre Vier-Wörter-Grenze als alleinige Entscheidungsgrundlage. Belegter Berufswechsel bleibt möglich. Umgesetzt in .278 (Fachplan C Stufe C-0; technisch abgenommen, GPT-Diffreview ausstehend).
- **Siehe:** [NPC-13](#npc-13), [NPC-03](#npc-03), [ENT-89](#ent-89)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_C_NPC_UND_BEZIEHUNGEN.md#13-bestätigte-detailentscheidungen-und-gpt-präzisierungen) · [Abnahme .278](../recherche/AVERETH_278_B1_C0_ABNAHME_UND_INSTALLATION.md)

<a name="ent-145"></a>

### ENT-145 · Haltungsnotizen als datierte Perspektiven mit Geschichte

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan C, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan C)
- **Inhalt/Grund:** GPT-C-04: Ambivalenz erhalten, Notizen chronologisch und nach belegter aktueller Bedeutung darstellen. Explizit überwundene oder durch spätere Ereignisse veränderte Haltung als Historie, nicht als zwingend aktuelle Sicht. Keine automatische Abwertung allein durch Zeitablauf. Beschlossene Zielrichtung, keine Implementierungsfreigabe. Umgesetzt in .281 (Etappe 11: überwundene Notiz als „earlier“; Kanon §3). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [NPC-15](#npc-15), [NPC-12](#npc-12), [ENT-88](#ent-88), [ENT-95](#ent-95), [ENT-96](#ent-96)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_C_NPC_UND_BEZIEHUNGEN.md#13-bestätigte-detailentscheidungen-und-gpt-präzisierungen) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-146"></a>

### ENT-146 · Erneute Einladung nur bei einladungsrelevanter Veränderung

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan C, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan C)
- **Inhalt/Grund:** GPT-C-05: Neue Entscheidung nur bei tatsächlich relevanter Änderung der Bedingungen, des gemeinsamen Ziels, einem belegten Meinungswechsel oder wesentlich veränderter persönlicher Situation. Beliebige neue Kämpfe, Notizen oder Zähleränderungen entsperren identische abgelehnte Einladungen nicht. Keine automatische Zustimmung oder zusätzlicher Modellaufruf. Beschlossene Zielrichtung, keine Implementierungsfreigabe. Umgesetzt in .281 (Etappe 11, C-3 3.2; Gegenreview 2 Nr. 11: Ort, Stufe und fremde Aufträge lösen die Sperre nicht; Kanon §3). GPT-Diffreview und natürliche Abnahme ausstehend. Bestätigung und Präzisierung S9-B (01.12.2026): Neue Entscheidung nur bei tatsächlich relevanter Änderung der Bedingungen, Beziehung, persönlichen Situation oder gemeinsamen Unternehmung. Ort oder Level ohne relevanten Bezug genügt nicht. GR2 Nr. 11 setzt den Orts-/Levelteil bereits um; Nachweis tatsächlicher Meinungsänderung und übrige Restpfade bleiben im Review. Keine neue Modellrunde allein wegen technischer Versionsänderung.
- **Siehe:** [PARTY-06](#party-06), [ENT-98](#ent-98)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_C_NPC_UND_BEZIEHUNGEN.md#13-bestätigte-detailentscheidungen-und-gpt-präzisierungen) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md) · [Bestätigte Nutzerentscheidung S1–S15 (GR1, 01.12.2026)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6fcf20f64b041893060d10f097b3f44f10c5f305/avereth-engine/docs/BUILD_281_ETAPPEN.md#L1323)

<a name="ent-147"></a>

### ENT-147 · Bekannte persönliche Informationen für den Spieler zugänglich halten

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan C, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan C)
- **Inhalt/Grund:** GPT-C-06: Verborgene Deutungen, Gedanken, Notizen und geheime Absichten bleiben geschützt. Tatsächlich wahrgenommene Eigenschaften, ausgesprochene Wünsche, Treffpunkte und persönliche Momente dürfen als belegtes Spielerwissen angezeigt werden, später auch in NPC-Verzeichnis oder Journal. Keine Einsicht in fremde Gedanken oder Beziehungspunkte. Für C-0 umgesetzt in .278: #npc und Personenkarte zeigen die gemeinsame Geschichte aus Alarics Sicht, ohne Wunden, Anker oder Gedanken der Person; gilt weiter für spätere Stufen (Notizen, Absichten). Technisch abgenommen, GPT-Diffreview ausstehend. In .281 (Etappe 11) keine neue Spieleransicht gebaut; die erlaubte Ansicht ausgesprochener Anliegen fehlt noch. GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [NPC-13](#npc-13), [NPC-14](#npc-14), [NPC-16](#npc-16), [NPC-08](#npc-08), [UI-I2](#ui-i2), [UI-I3](#ui-i3), [ENT-95](#ent-95)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_C_NPC_UND_BEZIEHUNGEN.md#13-bestätigte-detailentscheidungen-und-gpt-präzisierungen) · [Abnahme .278](../recherche/AVERETH_278_B1_C0_ABNAHME_UND_INSTALLATION.md) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-148"></a>

### ENT-148 · Weltverankerte mechanisch wertvolle Besonderheiten

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung G, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung G)
- **Inhalt/Grund:** G1-B: Außergewöhnliche mechanisch wertvolle Entdeckungen an stabile Weltidentitäten binden (Seed, Ort/Population/Dungeon). PULSE liefert Hinweise und seltene erzählerische Spielarten, würfelt die Besonderheit nicht neu. Keine Pity-Timer oder neue Farmchance durch Umbenennung/Erfinden von Gebieten. Bestehende zufällige Beute und Bossbelohnungen bleiben. Beschlossene Zielrichtung, keine Implementierungsfreigabe. Teilweise in .281 (Etappe 10: seltene erzählerische Spielart rare_cue, nie Wertvolles); weltverankerte Besonderheiten erst mit G-M1. GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [WELT-24](#welt-24), [MON-07](#mon-07), [ENT-05](#ent-05), [ENT-22](#ent-22), [ENT-68](#ent-68)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung G1](../recherche/AVERETH_276_FORSCHUNG_G_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#g1) · [Forschung G (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-149"></a>

### ENT-149 · Weltanker v1 plus Narratorführung und Inhalt

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung G, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung G)
- **Inhalt/Grund:** G2-B: Erste Engineerweiterung Fundstätten und außergewöhnliche Individuen auf gemeinsam nutzbarer D-Ankergrundlage. Weltanker existieren unabhängig von Gildenaufträgen; keine konkurrierende Datenbank. Hinweise freiwillig; gewöhnliche offen zugängliche Lagerbeute und sichtbare Schätze ohne unnötigen Suchwurf, echte verborgene Funde mit belegter Erkundung/Suche. Keine künstliche Pflichtfolge. Beschlossene Zielrichtung, keine Implementierungsfreigabe.
- **Siehe:** [WELT-24](#welt-24), [MON-07](#mon-07), [WELT-07](#welt-07), [ENT-118](#ent-118), [ENT-119](#ent-119)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung G2](../recherche/AVERETH_276_FORSCHUNG_G_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#g2) · [Forschung G (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md)

<a name="ent-150"></a>

### ENT-150 · Seltene außergewöhnliche Individuen in Populationen

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung G, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung G)
- **Inhalt/Grund:** G3-B: Feste seltene Populationsbesonderheit mit erkennbaren Merkmalen, keine PC-Skalierung und keine Prosa-Designation. Höherrangige Irrläufer später gesondert ausgestalten; glaubwürdige Gefahrenzeichen, Ausweich- und Rückzugsmöglichkeiten. Keine neue Rangfreigabe. Beschlossene Zielrichtung, keine Implementierungsfreigabe.
- **Siehe:** [MON-07](#mon-07), [KAMPF-04](#kampf-04), [ENT-05](#ent-05), [ENT-100](#ent-100)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung G3](../recherche/AVERETH_276_FORSCHUNG_G_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#g3) · [Forschung G (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md)

<a name="ent-151"></a>

### ENT-151 · Individuelle Dungeonmerkmale und neue Dungeons

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung G, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung G)
- **Inhalt/Grund:** G4-B: Gründungsmerkmale und neue echte Dungeons zunächst in neuen Inhalten und anspruchsvolleren Etagen; bestehende Einstiegsdungeons nicht mechanisch umbauen. Zyklusmerkmale später nach natürlicher Bewährung; lineare Abschnittsarchitektur und E-D1/D2 bleiben. Beschlossene Zielrichtung, keine Implementierungsfreigabe.
- **Siehe:** [QUEST-04](#quest-04), [WELT-24](#welt-24), [KAMPF-04](#kampf-04), [ENT-30](#ent-30), [ENT-99](#ent-99), [ENT-100](#ent-100)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung G4](../recherche/AVERETH_276_FORSCHUNG_G_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#g4) · [Forschung G (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md)

<a name="ent-152"></a>

### ENT-152 · Unikatmerkmale unter bestehenden gemeinsamen Effektgrenzen

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung G, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung G)
- **Inhalt/Grund:** G5-B: Für erste F/E-Einführung höchstens ein kleines Merkmal aus bestehendem Effektvokabular, fest bei Entstehung, getragen wirksam; gemeinsame Caps. Keine parallele Bonusengine oder freie Modellwerte. Höhere Ränge später gesondert entscheiden, keine dauerhafte universelle Beschränkung oder D+-Freigabe. Echte Ausrüstungspfade inklusive An-/Ablegen, Tausch, Weitergabe, Kampf und Ressourcen testen; Prototyp G06 allein genügt nicht. Beschlossene Zielrichtung, keine Implementierungsfreigabe.
- **Siehe:** [PROG-15](#prog-15), [PROG-03](#prog-03), [ENT-22](#ent-22), [ENT-115](#ent-115)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung G5](../recherche/AVERETH_276_FORSCHUNG_G_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#g5) · [Forschung G (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md)

<a name="ent-153"></a>

### ENT-153 · Freiwillige Anfertigung durch Handwerker

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung G, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung G)
- **Inhalt/Grund:** G6-B: Material und Trophäen für plausible Anfertigung bei Handwerkern mit echten Angeboten, Profil, Materialverbrauch, Preis, Zeit und Übergabe. Keine Rezeptbuchpflicht, kein Grind, keine Reparatur-/Verschleißschleife. Mengenhypothese zwei bis drei Räumungen nicht als Balancewert beschlossen. Trophäen-Unikate begrenzt durch Weltinhalt. Beschlossene Zielrichtung, keine Implementierungsfreigabe.
- **Siehe:** [HANDEL-08](#handel-08), [PROG-15](#prog-15), [ENT-109](#ent-109)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung G6](../recherche/AVERETH_276_FORSCHUNG_G_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#g6) · [Forschung G (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md)

<a name="ent-154"></a>

### ENT-154 · Meister und besondere Lernquellen

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung G, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung G)
- **Inhalt/Grund:** G7-B: Seltene Lehrpersonen, Lehrstätten und Lehrquellen als Weltanker. Individuelle Bedingungen, nur belegbare Voraussetzungen engineprüfen; nicht jeder Meister braucht Prüfung/Auftrag. NPC-Zustimmung bleibt frei; vorhandene Lernregeln und organische Entwicklung nutzen, keine Lehrerrufpunkte. Beschlossene Zielrichtung, keine Implementierungsfreigabe.
- **Siehe:** [PROG-16](#prog-16), [PROG-04](#prog-04), [NPC-16](#npc-16), [ENT-09](#ent-09)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung G7](../recherche/AVERETH_276_FORSCHUNG_G_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#g7) · [Forschung G (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md)

<a name="ent-155"></a>

### ENT-155 · Siedlungseigenart vor Händlerfahrplänen und Kalender

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung G, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung G)
- **Inhalt/Grund:** G8-B: Feste lokale Eigenart zuerst, reisende Händler danach, begrenzter Kalender später gemeinsam mit B. Stabile Routen und tatsächliche Begegnungen müssen bei neuen Siedlungen und veränderten NPC-Umständen konsistent bleiben; keine Teleportation, keine neue Hintergrundsimulation, keine automatisch gebuchten Waren/Preise. Parameter aus G03 nur Planungswerte. Beschlossene Zielrichtung, keine Implementierungsfreigabe. Umgesetzt in .281 (Etappe 13, G-K2/I-P3 für fünf Inhaltssiedlungen; Kanon §8). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [WELT-25](#welt-25), [WELT-21](#welt-21), [ENT-64](#ent-64), [ENT-380](#ent-380)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung G8](../recherche/AVERETH_276_FORSCHUNG_G_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#g8) · [Forschung G (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-156"></a>

### ENT-156 · Persönliche Vorhaben und sichtbare Lebensbilanz

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung G, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung G)
- **Inhalt/Grund:** G9-B: Frei gesetzte persönliche Ziele auf Weltankern mit Journal/Tatenbuch/Bestiarium aus belegtem Spielerwissen verbinden. Keine automatisch angelegten Startziele, keine Pflicht-Sammellisten, keine Bonus-XP. Langfristige Schüler/Gefährten mit C/E; kein separates Ziel- oder Gedächtnissystem. Beschlossene Zielrichtung, keine Implementierungsfreigabe.
- **Siehe:** [QUEST-12](#quest-12), [UI-I2](#ui-i2), [UI-I4](#ui-i4), [PARTY-06](#party-06), [PROG-08](#prog-08), [ENT-77](#ent-77)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung G9](../recherche/AVERETH_276_FORSCHUNG_G_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#g9) · [Forschung G (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md)

<a name="ent-157"></a>

### ENT-157 · Besondere Taten aus tatsächlichen Leistungen ohne Challenge-Bonus

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung G, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung G)
- **Inhalt/Grund:** G10-B: Freiwillige Erschwernisse als belegte Taten aus tatsächlich vollbrachter Leistung (auch ohne vorherige Erklärung); keine Challenge-Aktivierung, kein Beutebonus oder Belohnungsmultiplikator. Einmaligkeit, Leistungsbezug und zunächst keine Klassenwirkung gemäß D/E. Beschlossene Zielrichtung, keine Implementierungsfreigabe.
- **Siehe:** [PROG-08](#prog-08), [ENT-81](#ent-81), [ENT-104](#ent-104), [ENT-124](#ent-124)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung G10](../recherche/AVERETH_276_FORSCHUNG_G_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#g10) · [Forschung G (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md)

<a name="ent-158"></a>

### ENT-158 · Bossbeute zunächst natürlich beobachten

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung G, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung G)
- **Inhalt/Grund:** G11-A: Bisher nicht angelegte Sonderwaffen und ungenutzter Skill Stone als Beobachtung, nicht als erwiesener Motivations- oder Balancefehler. Kurze Kampagnen und frühere #item-Probleme berücksichtigen. User22 beobachten, kein vorsorglicher UI-/Beutepatch. Beschlossene Zielrichtung, keine Implementierungsfreigabe.
- **Siehe:** [MON-06](#mon-06), [UI-I5](#ui-i5)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung G11](../recherche/AVERETH_276_FORSCHUNG_G_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#g11) · [Forschung G (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md)

<a name="ent-159"></a>

### ENT-159 · Feste Legenden mit historischen Spuren

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung G, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung G)
- **Inhalt/Grund:** G12-B: Wenige feste Legendenanker pro Reich langfristig, mit Überresten, Personen oder Fundstätten; keine Vollsimulation oder generierte Weltgeschichte. Legenden können unvollständig, umstritten oder falsch überliefert sein; Weltwahrheit und Perspektivwissen getrennt, keine Pflichtkette. Beschlossene Zielrichtung, keine Implementierungsfreigabe.
- **Siehe:** [WELT-24](#welt-24), [WELT-05](#welt-05), [ENT-126](#ent-126)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung G12](../recherche/AVERETH_276_FORSCHUNG_G_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#g12) · [Forschung G (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md)

<a name="ent-160"></a>

### ENT-160 · Forschung G vollständig und kollisionsfrei im Register erhalten

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung G, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung G)
- **Inhalt/Grund:** G13-A: Neue Ideen und Beobachtungen aus Forschung G mit Quellen übernehmen, bereits belegte Kennungen neu zuordnen statt überschreiben. Spätere Ideen G-40/G-42/G-43 ausdrücklich erhalten, nicht als freigegeben ausweisen. Reviewer-Vorschläge von Nutzerentscheidungen trennen; keine Produktimplementierung. Beschlossene Zielrichtung, keine Implementierungsfreigabe.
- **Siehe:** [WELT-24](#welt-24), [WELT-25](#welt-25), [MON-07](#mon-07), [PROG-15](#prog-15), [PROG-16](#prog-16), [TECH-18](#tech-18), [PARTY-08](#party-08), [WELT-26](#welt-26), [WELT-27](#welt-27)
- **Belege:** [Nutzerentscheidung und GPT-Präzisierung G13](../recherche/AVERETH_276_FORSCHUNG_G_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md#g13) · [Forschung G (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md)

<a name="ent-161"></a>

### ENT-161 · Seltenheit per Dürreschutz/Pity, Neu-Würfeln, Echtzeit-Events, Belohnungsmultiplikator für freiwillige Erschwernis

- **Art:** verworfen · **Entscheider:** Reviewer (Claude, Forschung G, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 2026-11-30
- **Inhalt/Grund:** Reviewerempfehlung Forschung G, keine Nutzerentscheidung: Dürreschutz hat im Prototyp G02 den höchsten Farmhebel (5,05) und macht Seltenes planbar; Neu-Würfeln (Diablo-IV-Sigille) widerspricht Determinismus und Swipe/Reload-Regel; Echtzeit-Events und Countdowns erzeugen FOMO; Beutebonus für selbstgewählte Erschwernis wird zum Farmhebel und zur Reglerbürokratie. Freiwillige Erschwernis höchstens als Tat (PROG-08). Nutzer bestätigt G1-B und G10-B (siehe separate Entscheidungen); weitere Ablehnungen bleiben als Reviewerempfehlung gekennzeichnet.
- **Wiederaufnahme nur:** nur durch ausdrückliche Nutzerentscheidung
- **Siehe:** [WELT-24](#welt-24), [QUEST-04](#quest-04), [PROG-08](#prog-08), [ENT-22](#ent-22), [ENT-35](#ent-35), [ENT-148](#ent-148), [ENT-157](#ent-157)
- **Belege:** [Forschung G (Abschlussbericht .276)](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md) · [Forschung G Prototyp G02](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN/ausgaben/g02_seltenheitsmodelle.json) · [Forschung G Beleg 03](../recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN/03_EXTERNE_RECHERCHE.md) · [GPT-Gegenreview und Nutzerentscheidungen](../recherche/AVERETH_276_FORSCHUNG_G_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md)

<a name="ent-162"></a>

### ENT-162 · Obere Etagen zunächst in neuen eigenständigen Dungeons

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan E, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan E)
- **Inhalt/Grund:** O-A1-A: Erste Einführung in neuen eigenständigen Dungeons, optional später über Weltanker. Bestehende Einstiegsdungeons bleiben mechanisch unverändert (E-D3, G4-B). Tiefere Erweiterungen bestehender Dungeons später gesondert beurteilen; keine Änderung laufender .277-Spielstände. Beschlossene Planungsrichtung, keine zusätzliche Implementierungsfreigabe.
- **Siehe:** [PROG-11](#prog-11), [QUEST-04](#quest-04), [WELT-24](#welt-24), [ENT-100](#ent-100), [ENT-101](#ent-101), [ENT-151](#ent-151)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT.md#entscheidungen)

<a name="ent-163"></a>

### ENT-163 · Schwere Körperpläne zunächst als Wächter oder Einzelgegner

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan E, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan E)
- **Inhalt/Grund:** O-A2-A: Bei ersten solo-geeigneten oberen F/E-Etagen schwere Körperpläne (z. B. Bär) zunächst als Wächter oder Einzelgegner mit vergleichsweise leichterem Boss. Besonders schwere ausgewiesene Gruppeninhalte bleiben spätere Möglichkeit; tatsächliche Körperpläne und Aktionsökonomie statt Level allein kalibrieren. Beschlossene Planungsrichtung, keine zusätzliche Implementierungsfreigabe.
- **Siehe:** [PROG-11](#prog-11), [MON-01](#mon-01), [KAMPF-04](#kampf-04), [ENT-99](#ent-99), [ENT-100](#ent-100)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT.md#entscheidungen)

<a name="ent-164"></a>

### ENT-164 · Dungeons mit mehreren realistischen Spielweisen kalibrieren

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan E, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan E)
- **Inhalt/Grund:** O-A3-C: Entschlossenes und vorsichtiges Profil als Vergleichsband, ergänzt um situationsabhängige klassengerechte Strategien, Zielpriorisierung, Beweglichkeit, Reichweite, defensive Vorbereitung, Ressourcen und Rückzug. GPT-E-01–05: tatsächliche .277+ Eröffnungs-/Initiative-, Ambush-, Mehrbandgruppen-, Haupt-/Nebenaktions- und Heimlichkeitspfade nutzen; individuelle NPC-XP/Level/Attribute statt Kopplung an PC, tatsächliche PP-Berechtigung/Affinität über Produktfunktionen; künstliche L29-Simulationsgrenze ausdrücklich als solche ausweisen; Ergebnisse zu Meisterschaft, Level und Räumquoten neu messen, keine Kampf-/XP-/PP-Änderung. Feste Quoten bleiben Orientierung, keine Freigabewerte. Beschlossene Planungsrichtung, keine zusätzliche Implementierungsfreigabe.
- **Siehe:** [PROG-01](#prog-01), [PROG-04](#prog-04), [PROG-10](#prog-10), [PROG-11](#prog-11), [PARTY-05](#party-05), [KAMPF-09](#kampf-09), [KAMPF-17](#kampf-17), [ENT-99](#ent-99), [ENT-105](#ent-105), [ENT-108](#ent-108), [ENT-116](#ent-116)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT.md#entscheidungen)

<a name="ent-165"></a>

### ENT-165 · Erste obere Etagen überwiegend mit ein bis zwei Gegnern pro Abschnitt

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan E, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan E)
- **Inhalt/Grund:** O-A4-A: Für erste obere F/E-Etagen überwiegend 1–2 gleichzeitig kämpfende Gegner je gewöhnlichem Abschnitt, gemischte Teilgruppen mitzählen. Gelegentlich passende größere Begegnung zulässig; systematisch größere Gruppen eher für schwierigere Inhalte. Keine universelle Gegnerquote, keine PC-Skalierung. Beschlossene Planungsrichtung, keine zusätzliche Implementierungsfreigabe.
- **Siehe:** [PROG-11](#prog-11), [QUEST-04](#quest-04), [KAMPF-17](#kampf-17), [ENT-99](#ent-99)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT.md#entscheidungen)

<a name="ent-166"></a>

### ENT-166 · Kandidatenprofil vor schwierigeren Folgeetagen

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan E, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan E)
- **Inhalt/Grund:** O-A6-C: F_K/E_K als erste Kalibrierkandidaten, F_H/E_H für tiefere oder anspruchsvollere Inhalte. F_K 7–9/9–10/10–11, F_H 8–10/10–11/11–12, E_K 20–22/22–23/23–24, E_H 22–24/24–25/25–26 (Diener/Wächter/Boss) bleiben experimentelle Ausgangswerte, nicht beschlossene Gegnerlevel. Erst nach produktnaher Offline-Kalibrierung und natürlicher Bewährung weiter freigeben. Beschlossene Planungsrichtung, keine zusätzliche Implementierungsfreigabe.
- **Siehe:** [PROG-11](#prog-11), [QUEST-04](#quest-04), [ENT-100](#ent-100), [ENT-101](#ent-101)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT.md#entscheidungen)

<a name="ent-167"></a>

### ENT-167 · Gelegentlich zunächst passendes Nahkampfgefolge beim Boss

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan E, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan E)
- **Inhalt/Grund:** O-A7-A: Erste Kalibrierstufe überwiegend geeignetes Nahkampfgefolge, nicht bei jedem Boss. Fernkämpfer/Schamanen später bewusst nach Ökologie und Schwierigkeit einsetzen; nicht dauerhaft ausschließen. Tatsächliche gleichzeitige Gegnerzahl und gemeinsame Gruppenbindung berücksichtigen. Beschlossene Planungsrichtung, keine zusätzliche Implementierungsfreigabe.
- **Siehe:** [PROG-11](#prog-11), [KAMPF-04](#kampf-04), [KAMPF-17](#kampf-17), [ENT-99](#ent-99)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT.md#entscheidungen)

<a name="ent-168"></a>

### ENT-168 · Tränke und defensive Fähigkeiten natürlich beobachten

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan E, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan E)
- **Inhalt/Grund:** O-A5-A: E0: Kaufmöglichkeiten, tatsächliche Tranknutzung, Defensivskills und Rast in natürlichen Läufen beobachten. Keine Änderung der Aktionsslots, Heilformeln oder Defensivwerte. Schutz von Verbündeten als spätere mögliche qualitative Erweiterung erhalten, nicht für die erste F/E-Etappe freigegeben. Beschlossene Planungsrichtung, keine zusätzliche Implementierungsfreigabe.
- **Siehe:** [KAMPF-11](#kampf-11), [KAMPF-15](#kampf-15), [PROG-01](#prog-01), [PROG-08](#prog-08), [ENT-105](#ent-105), [ENT-106](#ent-106)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT.md#entscheidungen)

<a name="ent-169"></a>

### ENT-169 · Feste Questreferenz W3-a aus unterer Bossgrenze

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan E, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan E)
- **Inhalt/Grund:** O-D1-A: Bei neu veröffentlichten Räumungsverträgen untere Grenze der festgelegten Boss-Spanne der Etage als Punktspanne, mit fachlich passender fester qtype; nicht die gezogene Bossstufe des Zyklus. Ersatz durch Wächter-/Dienerspanne nur wenn kein Bossprofil existiert. Vorhandene XP-Formel, Vergütungsrichtwerte und bereits gebuchte Verträge unverändert. Kein Spoiler konkreter Gegnerwerte. E1 separat beauftragen. Beschlossene Planungsrichtung, keine zusätzliche Implementierungsfreigabe. Umgesetzt in .281 (Etappe 6, living.js clearReference, Generatorzahl ins audit; Kanon §6); Entscheidungsbedarf: Ebene ohne Bossslot erhält die Bossgrenze. GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [QUEST-14](#quest-14), [QUEST-11](#quest-11), [ENT-111](#ent-111), [ENT-113](#ent-113)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT.md#entscheidungen) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-170"></a>

### ENT-170 · Rangpassende E-NPC-Erstausrüstung mit kalibrierbaren Qualitätsgewichten

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan E, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan E)
- **Inhalt/Grund:** O-D2-A: 10/60/25/5/0 (crude/common/fine/superior/exceptional) als erster kalibrierbarer Ausgangswert für neu materialisierte aktiv kämpfende E-Abenteurer. Etablierte Ausrüstung und glaubwürdige Weltinformationen haben Vorrang; arme, ehemalige und nicht kämpfende Personen nicht pauschal aufwerten, wohlhabende Veteranen mit belegter besserer Ausrüstung möglich. Keine automatische Aufwertung bestehender Begleiter beim Rangaufstieg, kein zweiter Satz bei Rückkehr, kein PC-Scaling. E1 separat beauftragen. Beschlossene Planungsrichtung, keine zusätzliche Implementierungsfreigabe. Umgesetzt in .281 (Etappe 6, E1-N1: Gewichte 10/60/25/5/0 in gear.json, deterministisch je Person und Slot; Kanon §5). GPT-Diffreview und natürliche Abnahme ausstehend. Präzisierung 01.12.2026: S7-B/S8-A (ENT-374/375) erlauben rangpassende Erstausstattung ehemaliger Abenteurer und nicht näher spezifizierter Waffen. Kein automatisches späteres Aufwerten; die E-Qualitätsgewichte bleiben unverändert.
- **Siehe:** [PARTY-07](#party-07), [PROG-03](#prog-03), [ENT-107](#ent-107), [ENT-108](#ent-108), [ENT-374](#ent-374), [ENT-375](#ent-375)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT.md#entscheidungen) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md) · [Bestätigte Nutzerentscheidung S1–S15 (GR1, 01.12.2026)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6fcf20f64b041893060d10f097b3f44f10c5f305/avereth-engine/docs/BUILD_281_ETAPPEN.md#L1323)

<a name="ent-171"></a>

### ENT-171 · Klassenwirkung neuer Taten bleibt offen

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan E, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan E)
- **Inhalt/Grund:** O-B1-offen: Tatsächlich bedeutsame Taten zunächst einmalig im gemeinsamen D/E/G-Tatenbuch erfassen, keine Klassenwirkung oder Rare-Credit aus bloßer Teilnahme. GPT-E-06: Beiträge nachvollziehbar messen; erlittene Treffer allein beweisen keine Schutzleistung, hypothetische gegnerische Zielwahl zählt nur bei tatsächlich gebuchtem Beleg. Besondere Taten aus realen Leistungen auch ohne vorherige Challenge-Aktivierung (G10-B). Klassenwirkung erst nach längerer natürlicher E-Erfahrung gesondert entscheiden. Beschlossene Planungsrichtung, keine zusätzliche Implementierungsfreigabe.
- **Siehe:** [PROG-08](#prog-08), [ENT-104](#ent-104), [ENT-106](#ent-106), [ENT-157](#ent-157), [ENT-124](#ent-124)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT.md#entscheidungen)

<a name="ent-172"></a>

### ENT-172 · Einkommensdelle F→E weiter natürlich beobachten

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan E, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan E)
- **Inhalt/Grund:** O-W1-beobachten: E-W2 bleibt bestätigt: erst tatsächlich gewählte Aufträge, Verkäufe, Kaufkraft und freiwillige Ausgaben nach Beförderung untersuchen. Keine vorsorgliche Änderung von XP, Preisen, Materialwerten oder Löhnen; D+-Tabellen und weitere Ränge nicht freigegeben. Beschlossene Planungsrichtung, keine zusätzliche Implementierungsfreigabe.
- **Siehe:** [PROG-12](#prog-12), [PROG-13](#prog-13), [HANDEL-09](#handel-09), [ENT-110](#ent-110), [ENT-112](#ent-112)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT.md#entscheidungen)

<a name="ent-173"></a>

### ENT-173 · Gemeinsame E/G-Architektur für Wirtschaft, Lernen und besondere Inhalte

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan E, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan E)
- **Inhalt/Grund:** GPT-E-07: Bestätigte G1–G13 und GPT-G-01–07 in E berücksichtigen: gemeinsame Weltankergrundlage D/G, Unikatmerkmale unter bestehenden Caps für erste F/E-Einführung, freiwillige Anfertigung ohne Grind, besondere Lehrquellen mit NPC-Autonomie, lokale Eigenarten und Spezialisten, gemeinsame Taten aus tatsächlich belegter Leistung. E liefert Wirtschafts- und Mechanikrahmen, G besondere Inhalte; keine konkurrierenden Lern-, Ausrüstungs-, Handwerks- oder Tatensysteme. G- und E-Produktumfang separat freigeben. Beschlossene Planungsrichtung, keine zusätzliche Implementierungsfreigabe.
- **Siehe:** [WELT-24](#welt-24), [WELT-25](#welt-25), [PROG-15](#prog-15), [PROG-16](#prog-16), [HANDEL-08](#handel-08), [PROG-08](#prog-08), [ENT-148](#ent-148), [ENT-149](#ent-149), [ENT-152](#ent-152), [ENT-153](#ent-153), [ENT-154](#ent-154), [ENT-155](#ent-155), [ENT-157](#ent-157)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT.md#entscheidungen)

<a name="ent-174"></a>

### ENT-174 · Ein gemeinsamer Ankerbestand für D und G

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan G, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan G)
- **Inhalt/Grund:** O-G1-A: W5a: `s.anchors`, ein Modul `anchors.js`, Engine-Events `anchor.*`; Verträge referenzieren stabile globale Anker-IDs mit vertragsbezogener Offenlegung und Suchberechtigung, ohne Identität oder Bindung zu duplizieren. Weltanker existieren unabhängig von Verträgen. Vorhandene Identität wiederverwenden; kein neuer Fund durch neue Ausschreibung. GPT-FG-01/02: Bericht, eigenständige Lokalisierung, Besuch, konkreter Fund und Materialisierung getrennt belegen; bereits materialisierter Inhalt bleibt einmalig unabhängig vom Besitz, Verkauf, Verbrauch oder Zerstörung. Beschlossene Planungsrichtung, keine zusätzliche Implementierungsfreigabe. Umgesetzt in .281 (Etappe 12, G-M0: anchors.js, s.anchors, Typbezeichnung site; Kanon §6). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [WELT-24](#welt-24), [QUEST-01](#quest-01), [QUEST-09](#quest-09), [ENT-118](#ent-118), [ENT-119](#ent-119), [ENT-149](#ent-149)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_G_SPIELVIELFALT_UND_WELTANKER.md#16-bestätigte-detailentscheidungen-und-gpt-präzisierungen) · [Gemeinsame Ankerschnittstelle Fachplan D](../recherche/AVERETH_FACHPLAN_D_ABENTEUER_UND_QUESTARCHITEKTUR.md#32-anker) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-175"></a>

### ENT-175 · Erste Weltanker handgeschrieben

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan G, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan G)
- **Inhalt/Grund:** O-G2-A: Erste Fundstätten und feste Besonderheiten aus handgeschriebenem Inhalt; Vorlagen-/Reichsgenerator erst nach natürlicher Bewährung. GPT-FG-03: gewöhnliche organisch entstehende Orte, Lager, Personen, Konflikte und Abenteuer bleiben frei; nur außergewöhnlicher mechanischer Wert wird verankert. Beschlossene Planungsrichtung, keine zusätzliche Implementierungsfreigabe.
- **Siehe:** [WELT-24](#welt-24), [WELT-07](#welt-07), [ENT-148](#ent-148), [ENT-149](#ent-149)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_G_SPIELVIELFALT_UND_WELTANKER.md#16-bestätigte-detailentscheidungen-und-gpt-präzisierungen)

<a name="ent-176"></a>

### ENT-176 · Begrenzter erster Inhaltsumfang als Orientierung

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan G, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan G)
- **Inhalt/Grund:** O-G3-A: Je Startreich als erster Ausgangspunkt zwei bis vier Fundstätten, zwei bis drei besondere F-Populationsindividuen, ein Meister und null bis ein reisender Händler in den jeweils vorgesehenen Etappen. Keine dauerhaften Obergrenzen, keine gleichzeitige Produktfreigabe und keine endgültigen Seltenheitswerte. Beschlossene Planungsrichtung, keine zusätzliche Implementierungsfreigabe.
- **Siehe:** [WELT-24](#welt-24), [MON-07](#mon-07), [PROG-16](#prog-16), [WELT-21](#welt-21)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_G_SPIELVIELFALT_UND_WELTANKER.md#16-bestätigte-detailentscheidungen-und-gpt-präzisierungen)

<a name="ent-177"></a>

### ENT-177 · Aktive, räumlich passende Umlandsuche

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan G, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan G)
- **Inhalt/Grund:** O-G4-A: Vorhandene Suchmechanik zur eigenständigen Lokalisierung geeigneter Anker nutzen; tatsächlich passender Suchort und Fokus, nicht bloß irgendeine Suche in der Siedlung. Sucherfolg meldet Lage, betritt Ort nicht und materialisiert keine Beute. Geheime Quellen und Zugangsbedingungen wahren; keine zusätzliche Würfelmechanik oder Pflichtspur. Beschlossene Planungsrichtung, keine zusätzliche Implementierungsfreigabe.
- **Siehe:** [WELT-24](#welt-24), [WELT-07](#welt-07), [ENT-149](#ent-149), [ENT-119](#ent-119)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_G_SPIELVIELFALT_UND_WELTANKER.md#16-bestätigte-detailentscheidungen-und-gpt-präzisierungen)

<a name="ent-178"></a>

### ENT-178 · Erste besondere Fundstätten bis superior

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan G, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan G)
- **Inhalt/Grund:** O-G5-A: Erste F/E-Fundstätten höchstens superior; Skill Stones und Unikatmerkmale nur in ausgewiesenem Inhalt, Rang und Herkunft plausibel. Keine automatische Aufwertung oder D+-Freigabe. Höherwertige außergewöhnliche Ausnahmen später gesondert entscheiden; bestehende Bossbeute, gewöhnliche Funde und Gildenbelohnungsgrenzen bleiben getrennt. Beschlossene Planungsrichtung, keine zusätzliche Implementierungsfreigabe.
- **Siehe:** [WELT-24](#welt-24), [PROG-15](#prog-15), [MON-06](#mon-06), [ENT-115](#ent-115), [ENT-152](#ent-152)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_G_SPIELVIELFALT_UND_WELTANKER.md#16-bestätigte-detailentscheidungen-und-gpt-präzisierungen)

<a name="ent-179"></a>

### ENT-179 · Unikatmerkmalsbudget nach tatsächlicher Herkunft

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan G, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan G)
- **Inhalt/Grund:** O-G6-A: Erste F/E-Unikate höchstens ein Effekt, gewöhnlich ordinary, rare nur in ausdrücklich ausgewiesenem Inhalt; Boss-Trophäe allein reicht nicht. GPT-FG-06: vollständigen Ausrüstungs-/Handels-/Beute-/Party- und Ressourcenpfad unter gemeinsamen Caps prüfen; wiederholtes An-/Ablegen darf keine kostenlose HP-/MP-Heilung erzeugen. Keine parallele Bonusengine. Beschlossene Planungsrichtung, keine zusätzliche Implementierungsfreigabe.
- **Siehe:** [PROG-15](#prog-15), [PROG-03](#prog-03), [ENT-152](#ent-152), [ENT-153](#ent-153)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_G_SPIELVIELFALT_UND_WELTANKER.md#16-bestätigte-detailentscheidungen-und-gpt-präzisierungen)

<a name="ent-180"></a>

### ENT-180 · Wertabhängiger Unikat-Wertrahmen statt fixer Aufschläge

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan G, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan G)
- **Inhalt/Grund:** O-G7-C: Richtwert nach tatsächlichem Merkmal, Herkunft und Vergleichbarkeit mit bestehender Ausrüstung; +25/+50 Prozent lediglich experimentelle Kalibrierungsannahmen. Preis weiter ausgehandelt, kein fixer Zuschlag nach Klasse des Käufers, keine Preisdeckel oder neue Marktmechanik. Beschlossene Planungsrichtung, keine zusätzliche Implementierungsfreigabe.
- **Siehe:** [PROG-15](#prog-15), [HANDEL-09](#handel-09), [ENT-152](#ent-152), [ENT-173](#ent-173)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_G_SPIELVIELFALT_UND_WELTANKER.md#16-bestätigte-detailentscheidungen-und-gpt-präzisierungen)

<a name="ent-181"></a>

### ENT-181 · Anfertigung mit belegtem Auftragszustand und tatsächlichem Ausfall

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan G, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan G)
- **Inhalt/Grund:** O-G8-C: Angebot, Annahme mit Materialübergabe und Zahlung, in Arbeit, fertig, übergeben, belegter Ausfall unterscheiden (GPT-FG-04). Keine Hintergrund-Handwerkssimulation; relevante Lage bei Kontakt aus vereinbarter Dauer und gebuchten Umständen ableiten. Kein fertiges Stück allein wegen Tod vor Fertigstellung, keine automatische Rückzahlung oder Verlust aller Investition. Je nach Lage fertiges Stück, Rückgabe verbleibender Materialien, Teilstück oder freiwillig vereinbarte Fortsetzung durch anderen Handwerker möglich; keine Doppelbuchung. Beschlossene Planungsrichtung, keine zusätzliche Implementierungsfreigabe.
- **Siehe:** [HANDEL-08](#handel-08), [PROG-15](#prog-15), [ENT-153](#ent-153), [ENT-173](#ent-173)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_G_SPIELVIELFALT_UND_WELTANKER.md#16-bestätigte-detailentscheidungen-und-gpt-präzisierungen)

<a name="ent-182"></a>

### ENT-182 · Individuelle Meisterbedingungen und freie Zustimmung

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan G, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan G)
- **Inhalt/Grund:** O-G9-A: Belegbare Taten, Proficiency, Rang und Gebühr als erste mögliche Bedingungen; Empfehlung später mit C. GPT-FG-05: erfüllte Voraussetzung erzwingt keine Zusage; glaubwürdig erzählte und gebuchte Ausnahme von persönlicher Bedingung möglich, nie Umgehung unveränderlicher mechanischer Lernvoraussetzungen. Nicht jeder Meister verlangt eine Prüfung. Beschlossene Planungsrichtung, keine zusätzliche Implementierungsfreigabe.
- **Siehe:** [PROG-16](#prog-16), [PROG-04](#prog-04), [NPC-16](#npc-16), [ENT-154](#ent-154)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_G_SPIELVIELFALT_UND_WELTANKER.md#16-bestätigte-detailentscheidungen-und-gpt-präzisierungen)

<a name="ent-183"></a>

### ENT-183 · Stabile Händlerfahrpläne mit tatsächlich gebuchten Abweichungen

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan G, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan G)
- **Inhalt/Grund:** O-G10-A: Feste Start-Routenknoten, tatsächliches Weltgeschehen hat Vorrang (Mitreise, Verletzung, Ortswechsel, Tod). Wiederaufnahme ab tatsächlichem Ort mit Reiseetappe; spätere ausdrücklich belegte Routenänderung nur vorwärts, keine rückwirkende Neuberechnung. Keine zusätzliche Eventfamilie ohne nachgewiesenen Bedarf. Beschlossene Planungsrichtung, keine zusätzliche Implementierungsfreigabe.
- **Siehe:** [WELT-21](#welt-21), [WELT-25](#welt-25), [NPC-16](#npc-16), [ENT-155](#ent-155)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_G_SPIELVIELFALT_UND_WELTANKER.md#16-bestätigte-detailentscheidungen-und-gpt-präzisierungen)

<a name="ent-184"></a>

### ENT-184 · Herkunftsbezogene Fundprüfung später statt pauschaler Common-Grenze

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan G, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan G)
- **Inhalt/Grund:** O-G11-C: Bestehendes Verhalten zunächst natürlich beobachten. Keine sofortige G-K3-Qualitätsbegrenzung und kein pauschales Lehrquellenverbot für frei erzählte Funde. Später Herkunft, Situation, Wert und Wiederholbarkeit fachlich prüfen; glaubwürdige gewöhnliche Lagerbeute darf z. B. fine enthalten. Außergewöhnlicher mechanischer Wert darf nicht beliebig ohne Herkunft entstehen. Gesonderte spätere Freigabe. Beschlossene Planungsrichtung, keine zusätzliche Implementierungsfreigabe.
- **Siehe:** [WELT-07](#welt-07), [WELT-24](#welt-24), [MON-06](#mon-06), [ENT-148](#ent-148), [ENT-158](#ent-158)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_G_SPIELVIELFALT_UND_WELTANKER.md#16-bestätigte-detailentscheidungen-und-gpt-präzisierungen)

<a name="ent-185"></a>

### ENT-185 · Stabile Eigenarten auch für organisch entstandene Siedlungen

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan G, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan G)
- **Inhalt/Grund:** O-G12-A: Kleiner deterministischer Katalog für neue Siedlungen, feste Identität und Erzählmerkmale; belegte spätere Entwicklung kann ergänzen, kein Neuwürfeln pro Besuch. Keine automatische Sonderware, NPC-Erzeugung oder Preisbuchung. Beschlossene Planungsrichtung, keine zusätzliche Implementierungsfreigabe.
- **Siehe:** [WELT-25](#welt-25), [WELT-13](#welt-13), [ENT-155](#ent-155)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_G_SPIELVIELFALT_UND_WELTANKER.md#16-bestätigte-detailentscheidungen-und-gpt-präzisierungen)

<a name="ent-186"></a>

### ENT-186 · Hybride Zuordnung außergewöhnlicher Populationsindividuen

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan G, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Fachplan G)
- **Inhalt/Grund:** O-G13-C: Feste Inhaltshabitate bevorzugen und übrige Einträge deterministisch geeigneten Populationen innerhalb desselben begrenzten Reichsvorrats zuordnen. Nicht automatisch der ersten passenden Population bzw. zuerst gelesenen Gildenausschreibung zuweisen; Zuordnungsregel vor Implementierung kalibrieren. Keine zusätzliche Chance durch Boardlesen, neue Namen, Gebietsteilung oder PC-Level; keine Doppelidentität, glaubwürdige Gefahrenzeichen. GPT-FG-07: Taten nach gesamter tatsächlicher Leistung beurteilen, etwa Rastfreiheit über die maßgebliche Expedition statt nur seit letztem Eintritt; keine Challenge-Verwaltung oder Doppelcredit. Beschlossene Planungsrichtung, keine zusätzliche Implementierungsfreigabe.
- **Siehe:** [MON-07](#mon-07), [WELT-24](#welt-24), [PROG-08](#prog-08), [TECH-18](#tech-18), [ENT-150](#ent-150), [ENT-157](#ent-157), [ENT-171](#ent-171)
- **Belege:** [Bestätigte Detailentscheidung und GPT-Präzisierungen](../recherche/AVERETH_FACHPLAN_G_SPIELVIELFALT_UND_WELTANKER.md#16-bestätigte-detailentscheidungen-und-gpt-präzisierungen)

<a name="ent-187"></a>

### ENT-187 · Bestehende Machtrangprogression erhalten, obere E-Inhalte zurückstellen

- **Art:** festgelegt · **Entscheider:** Nutzer (E-Kalibrierung V2, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (E-Kalibrierung V2)
- **Inhalt/Grund:** O-V2-1-A+C: Kein künstlicher Levelcap bei L29, keine XP-Kürzung oder aufgeschobene XP: vorhandene Level-/Machtrangprogression bleibt auch bei L30 erhalten. Keine Freigabe von D-Skills, D-Ausrüstung, D-Aufträgen, D-Dungeons oder weiteren D+-Mechaniken. E2 zunächst mit neuen oberen F-Dungeons; obere E-Dungeons bleiben experimentell und werden erst nach Vorbereitung der anschließenden Progressionsetappe und gesonderter Nutzerfreigabe regulär eingeführt. Untere/mittlere E-Inhalte können getrennt geprüft werden. Machtrang und Gildenrang getrennt. Beschlossene Planungsrichtung, keine zusätzliche Implementierungsfreigabe.
- **Siehe:** [PROG-01](#prog-01), [PROG-02](#prog-02), [PROG-11](#prog-11), [PROG-13](#prog-13), [ENT-100](#ent-100), [ENT-102](#ent-102), [ENT-110](#ent-110), [ENT-166](#ent-166)
- **Belege:** [Bestätigte V2-Entscheidung und GPT-Gegenreview](../recherche/AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG.md#nutzerentscheidungen) · [Fachplan E, Kalibrierung V2](../recherche/AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT.md#a6)

<a name="ent-188"></a>

### ENT-188 · Rastfreiheit zunächst als freiwillige besondere Leistung

- **Art:** festgelegt · **Entscheider:** Nutzer (E-Kalibrierung V2, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (E-Kalibrierung V2)
- **Inhalt/Grund:** O-V2-2-C: Keine erzwungene rastlose Abschnittskette als Designregel der ersten neuen Dungeons. Freiwillig ohne Rast erbrachte bedeutsame Leistung im gemeinsamen D/E/G-Tatenbuch erfassen, auch ohne vorherige Erklärung; maßgeblich gesamte Expedition, einschließlich vorübergehender Ausreise. Tatsächliche Gefahren oder glaubwürdige räumliche Umstände können Rast erschweren, nicht eine unsichtbare Sperre. Gezielte rastlose Strecken erst nach natürlichen Belegen und gesonderter Entscheidung; kein Bonus oder Klassenwirkung. Beschlossene Planungsrichtung, keine zusätzliche Implementierungsfreigabe.
- **Siehe:** [PROG-08](#prog-08), [PROG-11](#prog-11), [ENT-99](#ent-99), [ENT-157](#ent-157), [ENT-168](#ent-168), [ENT-171](#ent-171), [ENT-186](#ent-186)
- **Belege:** [Bestätigte V2-Entscheidung und GPT-Gegenreview](../recherche/AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG.md#nutzerentscheidungen) · [Fachplan E, Kalibrierung V2](../recherche/AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT.md#a6)

<a name="ent-189"></a>

### ENT-189 · Gegnerpositionen aus Szene und tatsächlicher Annäherung

- **Art:** festgelegt · **Entscheider:** Nutzer (E-Kalibrierung V2, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (E-Kalibrierung V2)
- **Inhalt/Grund:** O-V2-3-C: Startbänder je Individuum/Teilgruppe aus Raum, Gegnern und tatsächlicher Annäherung; SHORT für Nahkämpfer und MEDIUM/LONG für Fernkämpfer nur typische Orientierung, keine universelle Regel. Keine automatische Positionierung anhand von PC-Klasse, Level oder Stärke. E2-Content mit festen plausiblen Aufstellungen und echter Ankunft/Annäherung prüfen; R2-06 gemeinsame Gruppe über mehrere Bänder bleibt. Beschlossene Planungsrichtung, keine zusätzliche Implementierungsfreigabe.
- **Siehe:** [KAMPF-17](#kampf-17), [PROG-11](#prog-11), [QUEST-04](#quest-04), [ENT-99](#ent-99), [ENT-165](#ent-165)
- **Belege:** [Bestätigte V2-Entscheidung und GPT-Gegenreview](../recherche/AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG.md#nutzerentscheidungen) · [Fachplan E, Kalibrierung V2](../recherche/AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT.md#a6)

<a name="ent-190"></a>

### ENT-190 · Fernkampfgefolge nach tatsächlicher Schwierigkeit und Ökologie

- **Art:** festgelegt · **Entscheider:** Nutzer (E-Kalibrierung V2, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (E-Kalibrierung V2)
- **Inhalt/Grund:** O-V2-4-C: Erste Einführung weiterhin gelegentlich passendes Nahkampfgefolge (O-A7-A); Fernkampfgefolge später bei anspruchsvolleren Varianten abhängig von Dungeon, Bosskörperplan, Gesamtschwierigkeit, Zahl gleichzeitiger Gegner und natürlichen Belegen. Keine universelle Etagen- oder Ranggrenze; passende Goblin-/Schamanenkombination auch im F-Rang später möglich. Keine obligatorischen Gefolgsleute oder PC-Skalierung. Beschlossene Planungsrichtung, keine zusätzliche Implementierungsfreigabe.
- **Siehe:** [PROG-11](#prog-11), [KAMPF-04](#kampf-04), [KAMPF-17](#kampf-17), [ENT-99](#ent-99), [ENT-163](#ent-163), [ENT-167](#ent-167)
- **Belege:** [Bestätigte V2-Entscheidung und GPT-Gegenreview](../recherche/AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG.md#nutzerentscheidungen) · [Fachplan E, Kalibrierung V2](../recherche/AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT.md#a6)

<a name="ent-191"></a>

### ENT-191 · Startbandannahmen der Simulation von Produktregeln trennen

- **Art:** festgelegt · **Entscheider:** Nutzer (E-Kalibrierung V2, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (E-Kalibrierung V2)
- **Inhalt/Grund:** GPT-EV2-01: V2 setzt in startBand v1 gewöhnliche Gegner für Warrior/Rogue auf SHORT und für Mage auf MEDIUM. Das ist eine experimentelle Annäherungsannahme, keine klassenabhängige Weltregel. Bei E2 tatsächliche szenenabhängige Startbänder/Annäherung verwenden; gezielte Vergleiche bei gleicher Ausgangslage zwischen Klassen. Kein erneutes großes Simulationsraster erforderlich. Beschlossene Planungsrichtung, keine zusätzliche Implementierungsfreigabe.
- **Siehe:** [KAMPF-17](#kampf-17), [PROG-11](#prog-11), [ENT-164](#ent-164)
- **Belege:** [Bestätigte V2-Entscheidung und GPT-Gegenreview](../recherche/AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG.md#nutzerentscheidungen) · [Fachplan E, Kalibrierung V2](../recherche/AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT.md#a6)

<a name="ent-192"></a>

### ENT-192 · Individuelles Begleiterwachstum getrennt von Gruppensummen ausweisen

- **Art:** festgelegt · **Entscheider:** Nutzer (E-Kalibrierung V2, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (E-Kalibrierung V2)
- **Inhalt/Grund:** GPT-EV2-02: V2 companionLevelGain und ppByCompanion summieren die Aufstiege bzw. PP aller Begleiter. Gesamtwerte, individuelle Werte und Mittel je Begleiter getrennt ausweisen, Nenner/Teilnehmer und Umgang mit Gefallenen/Abwesenden transparent machen. Individuelle Produktbuchungen unverändert, keine aus Summen abgeleitete individuelle Wachstumsbehauptung. Beschlossene Planungsrichtung, keine zusätzliche Implementierungsfreigabe.
- **Siehe:** [PARTY-05](#party-05), [PROG-10](#prog-10), [ENT-108](#ent-108), [ENT-164](#ent-164)
- **Belege:** [Bestätigte V2-Entscheidung und GPT-Gegenreview](../recherche/AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG.md#nutzerentscheidungen) · [Fachplan E, Kalibrierung V2](../recherche/AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT.md#a6)

<a name="ent-193"></a>

### ENT-193 · Rangübertritte aus Kampf- und Quest-XP getrennt vollständig erfassen

- **Art:** festgelegt · **Entscheider:** Nutzer (E-Kalibrierung V2, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (E-Kalibrierung V2)
- **Inhalt/Grund:** GPT-EV2-03: V2 dCross erfasst bislang Kampf-Level-ups, nicht alle Übertritte bei anschließender Quest-XP. Bei E1/E2-Abnahme Übergänge durch Kampf und tatsächliche Vertragsabrechnung getrennt erfassen (F→E und E→D), tatsächliche Questteilnahme, Berechtigung und Teilung über Produktpfad statt vereinfachter Liste handelnder Begleiter. Nach E→D keine Balanceaussage über nicht freigegebene D-Inhalte; kein XP-Eingriff. Beschlossene Planungsrichtung, keine zusätzliche Implementierungsfreigabe.
- **Siehe:** [PROG-01](#prog-01), [PROG-02](#prog-02), [QUEST-14](#quest-14), [PARTY-01](#party-01), [ENT-169](#ent-169), [ENT-114](#ent-114)
- **Belege:** [Bestätigte V2-Entscheidung und GPT-Gegenreview](../recherche/AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG.md#nutzerentscheidungen) · [Fachplan E, Kalibrierung V2](../recherche/AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT.md#a6)

<a name="ent-194"></a>

### ENT-194 · Gemischte Dungeonbegegnungen am echten Slotpfad abnehmen

- **Art:** festgelegt · **Entscheider:** Nutzer (E-Kalibrierung V2, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (E-Kalibrierung V2)
- **Inhalt/Grund:** GPT-EV2-04: V2 verbindet verschiedene Arten teilweise durch synthetisches entity.updated group; dies ist ein Strukturvorgriff und kein Beweis der E2-Produktintegration. Bei E2 echte Slot-, Gruppen- und Encounterpfade inklusive Level/Typ/Band je Mitglied, Ankerarten, Gefolge, Auflösung, Räumung und Wanderbindung prüfen; wichtigste V2-Kalibrierfälle auf technisch abgenommenem Zielstand wiederholen. Bestehende Einstiegsetagen unverändert; kein weiteres umfassendes Forschungsraster. Beschlossene Planungsrichtung, keine zusätzliche Implementierungsfreigabe.
- **Siehe:** [PROG-11](#prog-11), [QUEST-04](#quest-04), [QUEST-11](#quest-11), [KAMPF-17](#kampf-17), [ENT-99](#ent-99), [ENT-101](#ent-101), [ENT-164](#ent-164)
- **Belege:** [Bestätigte V2-Entscheidung und GPT-Gegenreview](../recherche/AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG.md#nutzerentscheidungen) · [Fachplan E, Kalibrierung V2](../recherche/AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT.md#a6)

<a name="ent-195"></a>

### ENT-195 · Geografiemodell Gerüst und Wachstum

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung I, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung I)
- **Inhalt/Grund:** I-G1: A – Wenige feste Landschaften, Hauptwege und Beziehungen; lokale Orte wachsen organisch hinein. Keine vollständig handgeschriebene Weltkarte. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [WELT-28](#welt-28)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md#bestaetigte-nutzerentscheidungen-forschung-i)

<a name="ent-196"></a>

### ENT-196 · Organische Kenntnis der Startlandschaft

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung I, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung I)
- **Inhalt/Grund:** I-G2: A – Startlandschaft zunächst unbekannt; beim ersten natürlichen Anlass bekannt. Startwissen gemäß ENT-69; kein Pflichtzug. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [WELT-28](#welt-28), [WELT-23](#welt-23), [ENT-69](#ent-69)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md#bestaetigte-nutzerentscheidungen-forschung-i)

<a name="ent-197"></a>

### ENT-197 · Nord- und Südrand offenlassen

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung I, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung I)
- **Inhalt/Grund:** I-G3: A – Nord- und Südrand bewusst offen lassen. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [WELT-28](#welt-28)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md#bestaetigte-nutzerentscheidungen-forschung-i)

<a name="ent-198"></a>

### ENT-198 · Lokale Gewässer

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung I, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung I)
- **Inhalt/Grund:** I-G4: A – Lokale Flüsse bei Ashbridge und Alderwatch sowie Glassmere-See festlegen; kontinentales Flusssystem offen. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [WELT-28](#welt-28)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md#bestaetigte-nutzerentscheidungen-forschung-i)

<a name="ent-199"></a>

### ENT-199 · Wegstufen W0–W5

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung I, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung I)
- **Inhalt/Grund:** I-G5: A – Wegstufen statt Kilometer; konsistente Hin- und Rückwege mit flexibler tatsächlicher Reisedauer bei belegter Ursache. W0 keine zusätzliche Zeit für gewöhnliche Szenenbewegung; W5 mit Reisegrenzen und PULSE abstimmen. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [WELT-28](#welt-28), [WELT-17](#welt-17)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md#bestaetigte-nutzerentscheidungen-forschung-i)

<a name="ent-200"></a>

### ENT-200 · Eigenart aller acht Inhaltssiedlungen

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung I, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung I)
- **Inhalt/Grund:** I-S1: A – Vorschläge für Alderwatch, Glassmere, Ashbridge, Crownheart, Asterhall, Blackgate, Cinder Throne und Thornheart übernehmen und im Detail ausarbeiten; praktische Einführung zuerst in den Startstädten. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe. Teilweise umgesetzt in .281 (Etappe 13: fünf von acht; Crownheart, Cinder Throne und Thornheart wegen offener Voraussetzungen weggelassen; Kanon §8). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [WELT-25](#welt-25), [ENT-155](#ent-155), [ENT-380](#ent-380)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md#bestaetigte-nutzerentscheidungen-forschung-i) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-201"></a>

### ENT-201 · Katalog organischer Siedlungen

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung I, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung I)
- **Inhalt/Grund:** I-S2: A – Beleg 03 §8 als Startkatalog gemeinsam mit G-K2/O-G12-A nutzen. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [WELT-25](#welt-25), [ENT-185](#ent-185)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md#bestaetigte-nutzerentscheidungen-forschung-i)

<a name="ent-202"></a>

### ENT-202 · Einzeln bestätigte natürliche Kanonkandidaten

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung I, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung I)
- **Inhalt/Grund:** I-S3: A – Ashbridge als Flussstadt mit Gerbereien; Aalfischerei ohne dominierendes Motiv; alter Steinbruch als Vorgeschichte von Mossback ohne Dungeonmechanikänderung; graue Tempelwächterkleidung; blaue Akademiekleidung; wiederkehrende Gasthausnamen als Namensvorrat, nicht automatisch feste Orte; Kronstraßenamt und Kronobstgärten als regionale Eigenart. Andere zufällig entstandene Details bleiben kampagnengebunden. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [WELT-25](#welt-25), [WELT-29](#welt-29), [ENT-101](#ent-101)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md#bestaetigte-nutzerentscheidungen-forschung-i)

<a name="ent-203"></a>

### ENT-203 · Kulturelle Reichsrichtungen

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung I, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung I)
- **Inhalt/Grund:** I-K1: A – Valedorn V-A Grundton, V-B Hauptstadt/Adel, V-C Flussstädte; Caelreth C-A+C-B, C-C im Westen, ländlich bäuerlich-skeptisch; Duskreach D-A, D-B Blackgate/Ostforts, D-C Moor und Hügel; Dominion A-A, A-C Konfliktquelle, A-B gedämpft; Court F-A, F-C für Menschen, F-B selten/später. Teilkulturen statt Monokulturen. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [WELT-29](#welt-29)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md#bestaetigte-nutzerentscheidungen-forschung-i)

<a name="ent-204"></a>

### ENT-204 · Kulturkarten im Lorebook

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung I, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung I)
- **Inhalt/Grund:** I-K2: A – Schlüsselwortgetriggerte Kulturkarten nach Tokenmessung, keine Ruf- oder Haltungszahl. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [WELT-29](#welt-29), [TECH-05](#tech-05)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md#bestaetigte-nutzerentscheidungen-forschung-i)

<a name="ent-205"></a>

### ENT-205 · Kleinere Herrschaften offenlassen

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung I, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung I)
- **Inhalt/Grund:** I-K3: A – Kleinere Herrschaften nicht vorab füllen. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [WELT-29](#welt-29)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md#bestaetigte-nutzerentscheidungen-forschung-i)

<a name="ent-206"></a>

### ENT-206 · Stadttext zu anderen Völkern

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung I, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung I)
- **Inhalt/Grund:** I-K4: A – Menschen anderer Reiche und passende sapiente Monster an Grenzmärkten; keine automatische Einführung klassischer Fantasyvölker. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [WELT-29](#welt-29), [WELT-08](#welt-08)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md#bestaetigte-nutzerentscheidungen-forschung-i)

<a name="ent-207"></a>

### ENT-207 · Einheitliche Gildensymbole

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung I, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung I)
- **Inhalt/Grund:** I-K5: A – Einheitliches Gildenwappen und einheitliche Plakette festlegen; konkreter Entwurf noch offen. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [WELT-29](#welt-29)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md#bestaetigte-nutzerentscheidungen-forschung-i)

<a name="ent-208"></a>

### ENT-208 · Eigene Wochentagsnamen

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung I, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung I)
- **Inhalt/Grund:** I-K6: A – Eigene Wochentagsnamen mit Kalenderpaket WELT-21; konkrete Namen und Kalenderparameter noch offen. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [WELT-21](#welt-21), [WELT-29](#welt-29)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md#bestaetigte-nutzerentscheidungen-forschung-i)

<a name="ent-209"></a>

### ENT-209 · Intelligente Monster: Lore zuerst

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung I, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung I)
- **Inhalt/Grund:** I-M1: A – Narratorführung und Artkarten zuerst; mechanische Sapienz und Verhandlung M-S1/M-S2 bei natürlichem Bedarf. Keine sofortige Hybrid-NPC-Architektur oder Kampfwertänderung. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [MON-09](#mon-09), [WELT-08](#welt-08)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md#bestaetigte-nutzerentscheidungen-forschung-i)

<a name="ent-210"></a>

### ENT-210 · Sapienzformen der Monsterreiche

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung I, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung I)
- **Inhalt/Grund:** I-M2: A – Gemäß Beleg 04 §5–6, mit individuellen Abweichungen; keine automatische Eigenschaft aus Reichszugehörigkeit. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [MON-09](#mon-09), [WELT-08](#welt-08)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md#bestaetigte-nutzerentscheidungen-forschung-i)

<a name="ent-211"></a>

### ENT-211 · Kobolde als eigenes Volk im Dominion

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung I, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung I)
- **Inhalt/Grund:** I-M3: A – Eigenes Volk des Ashen Scale Dominion mit Eidtradition; Art und Körperplan getrennt, kein Automatismus für individuelle Loyalität oder Feindschaft. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [MON-09](#mon-09), [WELT-08](#welt-08)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md#bestaetigte-nutzerentscheidungen-forschung-i)

<a name="ent-212"></a>

### ENT-212 · Gildenaufträge gegen Angehörige von Monsterreichen

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung I, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung I)
- **Inhalt/Grund:** I-M4: A – Aufträge gegen konkrete Taten auf menschlichem Gebiet, nicht gegen Arten: nur ohne wirksamen Eid-/Paktschutz (z. B. Gesetzlose/Eidbrecher); keine Gildenaufträge innerhalb anerkannter Monsterreiche. Zugehörigkeit allein bewirkt weder Immunität noch Feindschaft; konkrete Tat, Zuständigkeit und Schutzabrede prüfen. Unabhängige Goblinpopulationen bleiben unberührt. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [MON-09](#mon-09), [WELT-08](#welt-08), [QUEST-01](#quest-01)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md#bestaetigte-nutzerentscheidungen-forschung-i)

<a name="ent-213"></a>

### ENT-213 · Erste neue obere F-Dungeons

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung I, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung I)
- **Inhalt/Grund:** I-D1: A – D1 Howling Cleft und D2 Scarp Hold zuerst, D3 Bellwater Crypt/D4 Singing Seam danach. Profile und gemischte Slots nach aktueller Kampfkorrektur gezielt kalibrieren; experimentelle Werte nicht als Produktregel übernehmen. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [PROG-11](#prog-11), [ENT-162](#ent-162), [ENT-194](#ent-194)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md#bestaetigte-nutzerentscheidungen-forschung-i)

<a name="ent-214"></a>

### ENT-214 · Dauerhaftes gewaltfreies Dungeonende zurückstellen

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung I, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung I)
- **Inhalt/Grund:** I-D2: A – Für erste neue Dungeons kein dauerhafter gewaltfreier Endstatus; später gesondert entscheiden, gewaltfreie Begegnungen bleiben zulässig. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [PROG-11](#prog-11), [QUEST-04](#quest-04)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md#bestaetigte-nutzerentscheidungen-forschung-i)

<a name="ent-215"></a>

### ENT-215 · Einstiegsdungeons unverändert

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung I, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung I)
- **Inhalt/Grund:** I-D3: A – Bestehende Einstiegsdungeons vorerst auch in ihrer Lore nicht umbauen; spätere Lore-Vertiefung gesondert entscheiden. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [PROG-11](#prog-11), [ENT-101](#ent-101)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md#bestaetigte-nutzerentscheidungen-forschung-i)

<a name="ent-216"></a>

### ENT-216 · Legenden zuerst als Überlieferungen

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung I, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung I)
- **Inhalt/Grund:** I-L1: A – Überlieferungs-Lore ohne offenbartes Weltwissen; tatsächliche Weltwahrheit und einmalige Funde später über G-L2/D3. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [WELT-30](#welt-30), [WELT-24](#welt-24)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md#bestaetigte-nutzerentscheidungen-forschung-i)

<a name="ent-217"></a>

### ENT-217 · Erste Legenden L0–L3

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung I, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung I)
- **Inhalt/Grund:** I-L2: A – Der Hohle König, Die Asche der Brücke, Die Kompanie vom Grauen Furt und Die Schule ohne Dach zuerst; L4–L6 bleiben Vorrat. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [WELT-30](#welt-30)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md#bestaetigte-nutzerentscheidungen-forschung-i)

<a name="ent-218"></a>

### ENT-218 · Registervorschlag Forschung I übernehmen

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung I, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung I)
- **Inhalt/Grund:** I-R1: A – Vier neue Ideen, zehn Belegergänzungen, Entscheidungen und GPT-I-01–09 übernehmen. MON-08 für separaten J-Vorschlag freihalten; keine Produktimplementierung. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [WELT-28](#welt-28), [WELT-29](#welt-29), [WELT-30](#welt-30), [MON-09](#mon-09)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md#bestaetigte-nutzerentscheidungen-forschung-i)

<a name="ent-219"></a>

### ENT-219 · Weltgerüst und Wissensgrenzen

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung I, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung I)
- **Inhalt/Grund:** GPT-I-01: Weltgerüst, Spielerwissen, Narratorwissen und Erreichbarkeit getrennt. Geografische Daten dürfen keine unbekannten Ziele offenbaren. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [WELT-28](#welt-28), [WELT-23](#welt-23), [ENT-69](#ent-69)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md#bestaetigte-nutzerentscheidungen-forschung-i)

<a name="ent-220"></a>

### ENT-220 · Flexible Wegstufen ohne Pflichtzüge

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung I, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung I)
- **Inhalt/Grund:** GPT-I-02: Wegstufen als konsistente Reisegrößen, keine universellen Reisezeiten. Keine neuen Pflichtzüge, zusätzliche PULSE-Lotterie oder künstliche Verlängerung gewöhnlicher Szenenbewegung. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [WELT-28](#welt-28), [WELT-17](#welt-17), [WELT-01](#welt-01)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md#bestaetigte-nutzerentscheidungen-forschung-i)

<a name="ent-221"></a>

### ENT-221 · Eine Siedlungsarchitektur G-K2

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung I, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung I)
- **Inhalt/Grund:** GPT-I-03: Siedlungseigenart ausschließlich über G-K2; keine zweite Siedlungsdatenbank, automatische NPC-Erzeugung oder simulierten Warenbestände. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe. Umgesetzt in .281 (Etappe 13: settlementCharacter als einziger Lesepunkt, keine zweite Datenbank; Kanon §8). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [WELT-25](#welt-25), [ENT-155](#ent-155), [ENT-185](#ent-185), [ENT-380](#ent-380)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md#bestaetigte-nutzerentscheidungen-forschung-i) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-222"></a>

### ENT-222 · Sapienz und mechanische Autorität

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung I, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung I)
- **Inhalt/Grund:** GPT-I-04: Sapienz, Spezies, Körperplan, Rang, Zugehörigkeit und tatsächliche Feindschaft getrennt; Artkarte allein erzeugt keine mechanische Verhandlungsberechtigung. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [MON-09](#mon-09), [WELT-08](#welt-08)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md#bestaetigte-nutzerentscheidungen-forschung-i)

<a name="ent-223"></a>

### ENT-223 · Drei Zugänge als Gestaltungsheuristik

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung I, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung I)
- **Inhalt/Grund:** GPT-I-05: Drei-Zugänge-Regel nur als Gestaltungs-/Prüfheuristik für bedeutsame verborgene Inhalte, nicht Pflicht für jeden Weltanker. Keine drei verpflichtenden Hinweise oder Suchhandlungen. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [WELT-24](#welt-24), [WELT-30](#welt-30)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md#bestaetigte-nutzerentscheidungen-forschung-i)

<a name="ent-224"></a>

### ENT-224 · Legendenwahrheit und einmalige Funde verankern

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung I, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung I)
- **Inhalt/Grund:** GPT-I-06: Falsche, widersprüchliche und unvollständige Überlieferungen erlaubt; einzigartige tatsächliche Belohnungen und Weltwahrheiten benötigen D/G-Ankergrundlage. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [WELT-30](#welt-30), [WELT-24](#welt-24)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md#bestaetigte-nutzerentscheidungen-forschung-i)

<a name="ent-225"></a>

### ENT-225 · E-Kalibrierung und Slotarchitektur

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung I, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung I)
- **Inhalt/Grund:** GPT-I-07: Neue Dungeons über bestehende E-Kalibrierung und tatsächliche Slotarchitektur. Keine parallele Balanceentwicklung oder Änderung der Einstiegsdungeons. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [PROG-11](#prog-11), [ENT-101](#ent-101), [ENT-194](#ent-194)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md#bestaetigte-nutzerentscheidungen-forschung-i)

<a name="ent-226"></a>

### ENT-226 · Lore und Kontext gegen Forschung F prüfen

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung I, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung I)
- **Inhalt/Grund:** GPT-I-08: Zusätzliche Lore und Kontextzeilen gegen Forschung F prüfen. Keine Verdrängung relevanter Begleiter-, Quest-, Szenen- oder Autoritätsinformationen. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [TECH-05](#tech-05), [WELT-29](#welt-29), [TECH-24](#tech-24), [TECH-23](#tech-23), [ENT-270](#ent-270)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md#bestaetigte-nutzerentscheidungen-forschung-i) · [Forschung F, Abnahmekriterien §9.5/9.7](../recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md)

<a name="ent-227"></a>

### ENT-227 · Prompt-Hygiene ohne Vertragsverlust

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung I, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung I)
- **Inhalt/Grund:** GPT-I-09: Promptbeispiele neutralisieren, ohne Planner-/Extractor-Verträge oder ihre Schutzfälle abzuschwächen. Keine pauschale Entfernung nützlicher Beispiele; I-P0 eigener Produktauftrag. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe. Umgesetzt in .281 (Etappe 12, I-P0: vier Pflicht- und zwei Wahlstellen, Formwörter und Schutzregeln unverändert). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [TECH-05](#tech-05), [PLAN-06](#plan-06)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md#bestaetigte-nutzerentscheidungen-forschung-i) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-228"></a>

### ENT-228 · Drei-Achsen-Rangarchitektur

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung J, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung J)
- **Inhalt/Grund:** J-O1: A – R2 als Zugang zu Merkmalsfamilien, Vertiefung eigener Techniken und Wirkungsgrad; Erwerb nur aus belegtem Spiel, legitimer Quelle und Entscheidung. Keine festen Freischaltlisten oder geometrische Rangmacht. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder D+-Freigabe.
- **Siehe:** [PROG-02](#prog-02), [PROG-14](#prog-14), [ENT-102](#ent-102)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j)

<a name="ent-229"></a>

### ENT-229 · Erste qualitative D-Familien

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung J, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung J)
- **Inhalt/Grund:** J-O2: A – Schutz, Reaktion, Abfangen und Grundkontrolle mit wirkungsspezifischer Schwelle als erste D-Familien; Gegnersignaturen parallel vorbereiten. Allgemeine niedrigrangige Taktik separat prüfen; keine neue F/E- oder D-Freigabe. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder D+-Freigabe.
- **Siehe:** [KAMPF-18](#kampf-18), [KAMPF-19](#kampf-19), [KAMPF-20](#kampf-20), [KAMPF-04](#kampf-04), [ENT-168](#ent-168)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j)

<a name="ent-230"></a>

### ENT-230 · Eigenrang von Hindernissen und Proben

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung J, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung J)
- **Inhalt/Grund:** J-O3: A – Weltgegenstände tragen ihren eigenen Rang und tatsächliche Schwierigkeit (B-13), nicht vom PC abgeleitet. Vor D-Inhalten vorbereiten; alte einfache Herausforderungen dürfen leichter werden. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder D+-Freigabe.
- **Siehe:** [PROG-17](#prog-17), [PROG-05](#prog-05), [ENT-05](#ent-05)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j)

<a name="ent-231"></a>

### ENT-231 · Kreaturenwahrnehmung nach Profil und Rang

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung J, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung J)
- **Inhalt/Grund:** J-O4: A – Wahrnehmungswert aus Art/Körperplan, Individuum und Rang, B als besondere Ergänzung: Wahrnehmungssignaturen bei passenden Arten. Keine PC-Skalierung und kein Automatismus allein aus Rang. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder D+-Freigabe.
- **Siehe:** [MON-08](#mon-08), [KAMPF-04](#kampf-04)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j)

<a name="ent-232"></a>

### ENT-232 · Affordanzmatrix für Nichtkampf

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung J, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung J)
- **Inhalt/Grund:** J-O5: A – N-B+N-D+N-E: vorhandenen ability_world-Pfad mit geschlossenen Welteffektarten, geeigneten Affordanzen und explizit kalibrierten Skill-Tags/Funktionen ausbauen. Kein zweites Skillsystem und keine Wirkung aus bloßem Namen oder Prosa. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder D+-Freigabe.
- **Siehe:** [PROG-05](#prog-05), [PROG-17](#prog-17)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j)

<a name="ent-233"></a>

### ENT-233 · Wirkungsspezifische Kontrollschwellen

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung J, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung J)
- **Inhalt/Grund:** J-O6: A – Kontrolle mit Schwelle je Wirkung (B-19), nicht globaler Rangregel oder pauschaler Immunität. Konkrete Werte erst kalibrieren. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder D+-Freigabe.
- **Siehe:** [KAMPF-20](#kampf-20), [PROG-14](#prog-14)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j)

<a name="ent-234"></a>

### ENT-234 · Domain als Gesetzesfeld ohne Rangunterdrückung

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung J, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung J)
- **Inhalt/Grund:** J-O7: A – Angekündigtes, räumlich begrenztes Gesetzesfeld ohne universelle numerische Rangunterdrückung; Kosten und Gegenmöglichkeiten. R3 bleibt nach B-Daten gesondert ergebnisoffen (ENT-102), keine Domain-Freigabe. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder D+-Freigabe.
- **Siehe:** [PROG-18](#prog-18), [PROG-14](#prog-14), [ENT-102](#ent-102)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j)

<a name="ent-235"></a>

### ENT-235 · Domain und Klassenmerkmal koexistieren

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung J, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung J)
- **Inhalt/Grund:** J-O8: A – Domain neben Klassenmerkmal, Gesetz aus tatsächlicher Klassen-/Entwicklungsrichtung abgeleitet; gemeinsame Caps und Budgets später kalibrieren. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder D+-Freigabe.
- **Siehe:** [PROG-18](#prog-18), [PROG-02](#prog-02)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j)

<a name="ent-236"></a>

### ENT-236 · Organische D-Klassenentwicklung

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung J, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung J)
- **Inhalt/Grund:** J-O9: A – Vertiefung, Nachbarrichtung, Hybrid (K-A/B/C) mit mehreren belegten Quellen, Lehrtradition als zusätzliche, nie einzige Quelle. Spieler wählt, schiebt auf oder bleibt Generalist; kein fester Baum. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder D+-Freigabe.
- **Siehe:** [PROG-02](#prog-02), [PROG-14](#prog-14)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j)

<a name="ent-237"></a>

### ENT-237 · Taten als mögliche spätere Entwicklungsbelege

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung J, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung J)
- **Inhalt/Grund:** J-O10: A als langfristige Zielrichtung – T-B Zugang und T-C Lehrbedingung; T-D Titel als Weltwahrnehmung, T-A unverändert. O-B1 ausdrücklich weiterhin offen: Taten zunächst ohne Klassenwirkung, erst nach natürlicher E-Erfahrung gesondert entscheiden. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder D+-Freigabe.
- **Siehe:** [PROG-08](#prog-08), [ENT-171](#ent-171)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j)

<a name="ent-238"></a>

### ENT-238 · Erste Gegnersignaturen

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung J, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung J)
- **Inhalt/Grund:** J-O11: A – Ansturm oder Rudeltaktik zuerst als Kandidaten mit vorhandenen Gegenmitteln; Ankündigungen und Weitschlag nach echten Encounter-Gegenproben, nicht pauschal erst D. Separater Auftrag und Kalibrierung, auch für F/E. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder D+-Freigabe.
- **Siehe:** [KAMPF-04](#kampf-04), [KAMPF-12](#kampf-12)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j)

<a name="ent-239"></a>

### ENT-239 · Tiergefährten und Beschwörungen zurückstellen

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung J, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung J)
- **Inhalt/Grund:** J-O12: C – Beide bis zur späteren C-Planung zurückstellen; dann A: Tiergefährte im bestehenden Partysystem (B-20) vor Rufen (B-07), nach Bedarf und gesonderter Freigabe. Kein aktuelles Tier-/Beschwörungspaket. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder D+-Freigabe.
- **Siehe:** [KAMPF-05](#kampf-05), [PARTY-08](#party-08)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j)

<a name="ent-240"></a>

### ENT-240 · Unikatbudget nach Herkunft und Rang

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung J, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung J)
- **Inhalt/Grund:** J-O13: A – Festes Merkmalbudget nach Herkunft und Rang; kein wachsendes Erbstück, Umarbeitung als neue Entstehung. Keine neuen D+-Werte. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder D+-Freigabe.
- **Siehe:** [PROG-15](#prog-15), [ENT-152](#ent-152)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j)

<a name="ent-241"></a>

### ENT-241 · Historischen Domain-Regeltext kennzeichnen

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung J, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung J)
- **Inhalt/Grund:** J-O14: A – core.19 bei späterer beauftragter Wartung als historisch kennzeichnen oder im Regelabruf ausblenden; kein aktueller Produktpatch. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder D+-Freigabe.
- **Siehe:** [TECH-19](#tech-19), [PROG-18](#prog-18)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j)

<a name="ent-242"></a>

### ENT-242 · Vier Passive auch ab B als Planungsrichtung

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung J, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung J)
- **Inhalt/Grund:** J-O15: A – Vier Passive bleiben auch ab B, Domain als mögliche zusätzliche qualitative Ebene; anhand späterer B-Erfahrung überprüfbar. Kein Slot- oder Domainpatch. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder D+-Freigabe.
- **Siehe:** [PROG-02](#prog-02), [PROG-18](#prog-18)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j)

<a name="ent-243"></a>

### ENT-243 · S-Rang zunächst Welt-NPC-Ebene

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung J, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung J)
- **Inhalt/Grund:** J-O16: B – S zunächst nur als außergewöhnliche Welt-NPC-Ebene ausgestalten, Alarics Inhalte bis A planen. Kein endgültiger Ausschluss späterer S-Entwicklung, kein Levelcap, keine aktuelle A-/S-Freigabe. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder D+-Freigabe.
- **Siehe:** [PROG-02](#prog-02), [PROG-14](#prog-14), [ENT-187](#ent-187)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j)

<a name="ent-244"></a>

### ENT-244 · Rangprofile als Leitbilder

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung J, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung J)
- **Inhalt/Grund:** GPT-J-01: Rangprofile sind Leitbilder, keine festen Freischaltlisten. Zugang, tatsächlicher Erwerb und individueller Wirkungsgrad bleiben getrennt. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder D+-Freigabe.
- **Siehe:** [PROG-14](#prog-14), [ENT-102](#ent-102)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j)

<a name="ent-245"></a>

### ENT-245 · Weltproben ohne PC-Skalierung

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung J, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung J)
- **Inhalt/Grund:** GPT-J-02: Weltproben und Wahrnehmung folgen tatsächlichen Eigenschaften von Objekt, Art, Individuum und Rang. Keine PC-Skalierung und keine universelle Rangbarriere. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder D+-Freigabe.
- **Siehe:** [PROG-17](#prog-17), [MON-08](#mon-08), [ENT-05](#ent-05)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j)

<a name="ent-246"></a>

### ENT-246 · Allgemeine Kampfbausteine nicht künstlich an D binden

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung J, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung J)
- **Inhalt/Grund:** GPT-J-03: Niederrangige Anwendungen separat entscheiden und kalibrieren. Bestehende F/E-Freigaben bleiben unverändert, insbesondere ENT-168; keine automatische Einführung neuer Schutz-/Kontrollmechaniken. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder D+-Freigabe.
- **Siehe:** [KAMPF-18](#kampf-18), [KAMPF-19](#kampf-19), [KAMPF-20](#kampf-20), [ENT-168](#ent-168)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j)

<a name="ent-247"></a>

### ENT-247 · Echte Encounterpfade vor Balanceentscheidungen

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung J, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung J)
- **Inhalt/Grund:** GPT-J-04: J02 und J04 sind vereinfachte Rechnungen, keine vollständigen Kampfsimulationen. Initiative, Positionen, Gruppen, Ressourcen und erreichbare Gegenmittel im tatsächlichen Encounterpfad prüfen; kein allgemeines Verbot angekündigter Nahkampfangriffe. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder D+-Freigabe.
- **Siehe:** [KAMPF-04](#kampf-04), [PROG-14](#prog-14), [PROG-11](#prog-11)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j)

<a name="ent-248"></a>

### ENT-248 · Schutz und Ressourcen ohne kostenlose Zyklen

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung J, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung J)
- **Inhalt/Grund:** GPT-J-05: Verbündetenheilung, Ressourcentransfer und Schutz benötigen gemeinsame Caps und geschlossene Aktionsökonomie. Keine unendlichen Ressourcenzyklen oder kostenlosen Zusatzhandlungen. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder D+-Freigabe.
- **Siehe:** [KAMPF-18](#kampf-18), [KAMPF-19](#kampf-19), [KAMPF-15](#kampf-15)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j)

<a name="ent-249"></a>

### ENT-249 · Wirkungsschwellen statt Rangimmunität

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung J, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung J)
- **Inhalt/Grund:** GPT-J-06: Kontrolle nutzt wirkungsspezifische Schwellen, nicht pauschale Rangimmunität. Körperplan und tatsächlich vorhandene Eigenschaften bleiben relevant. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder D+-Freigabe.
- **Siehe:** [KAMPF-20](#kampf-20), [MON-08](#mon-08)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j)

<a name="ent-250"></a>

### ENT-250 · Domains erhalten Handlungsmöglichkeiten

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung J, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung J)
- **Inhalt/Grund:** GPT-J-07: Domains dürfen gewöhnliche Handlungsmöglichkeiten nicht vollständig beseitigen. Regelstellen, Unterhalt, räumliche Grenzen, Zusammenstoß und Gegenmöglichkeiten explizit prüfen; konkrete Prototypgesetze sind keine beschlossenen Regeln. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder D+-Freigabe.
- **Siehe:** [PROG-18](#prog-18), [KAMPF-15](#kampf-15)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j)

<a name="ent-251"></a>

### ENT-251 · Tatenbuch und Klassenwirkung trennen

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung J, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung J)
- **Inhalt/Grund:** GPT-J-08: O-B1 bleibt offen; J-O10 nur langfristige Planung. Keine rückwirkenden Klassenboni, Tatensammellisten oder Rare-Credit aus bloßer Teilnahme. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder D+-Freigabe.
- **Siehe:** [PROG-08](#prog-08), [ENT-171](#ent-171)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j)

<a name="ent-252"></a>

### ENT-252 · Kontextkosten nach Forschung F

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung J, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung J)
- **Inhalt/Grund:** GPT-J-09: Fähigkeiten, Gegnerzustände und Domaininformationen dürfen den Kontext nicht überfrachten. Forschungsbefunde F sind verbindliche Abnahmegrundlage für spätere Erweiterungen. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder D+-Freigabe.
- **Siehe:** [TECH-05](#tech-05), [TECH-16](#tech-16), [TECH-24](#tech-24), [TECH-23](#tech-23), [ENT-270](#ent-270)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j) · [Forschung F, Abnahmekriterien §9.5/9.7](../recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md)

<a name="ent-253"></a>

### ENT-253 · Sapienz und Kampfprofil nach Forschung I trennen

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung J, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung J)
- **Inhalt/Grund:** GPT-J-10: Sapienz, Reichszugehörigkeit, tatsächliche Feindschaft, Rang und Kampfprofil gemäß Forschung I getrennt. Keine automatisch feindlichen hochrangigen Monster. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder D+-Freigabe.
- **Siehe:** [MON-08](#mon-08), [MON-09](#mon-09), [WELT-08](#welt-08), [ENT-222](#ent-222)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j)

<a name="ent-254"></a>

### ENT-254 · S-Entwicklung bleibt grundsätzlich offen

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung J, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung J)
- **Inhalt/Grund:** GPT-J-11: S zunächst nicht mechanisch ausarbeiten; keine dauerhafte Spieler-Levelgrenze oder grundsätzlicher Ausschluss späterer S-Entwicklung. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder D+-Freigabe.
- **Siehe:** [PROG-02](#prog-02), [PROG-14](#prog-14), [ENT-187](#ent-187)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j)

<a name="ent-255"></a>

### ENT-255 · Universelle numerische Rangunterdrückung in Domains (core.19) und feste Freischaltleiter je Rang

- **Art:** verworfen · **Entscheider:** Reviewer (Claude, Forschung J, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung J, Reviewer)
- **Inhalt/Grund:** Reviewerempfehlung, keine Nutzerentscheidung: J02 zeigt, dass ×0,65 vor subtraktiver Verteidigung 39–83 % mindert und niedrigere Ränge aus B-Kämpfen nimmt (E-Beitrag gegen B 28 % → 11 %); feste Freischaltleiter widerspricht ENT-102/PROG-14 (keine Freischaltlisten). J-O1-A und J-O7-A bestätigen die alternative Planungsrichtung; R3 bleibt ergebnisoffen gemäß ENT-102. Dieser Beleg bleibt als Reviewerempfehlung gekennzeichnet.
- **Wiederaufnahme nur:** nur durch ausdrückliche Nutzerentscheidung
- **Siehe:** [PROG-02](#prog-02), [PROG-14](#prog-14), [ENT-102](#ent-102), [ENT-228](#ent-228), [ENT-234](#ent-234)
- **Belege:** [Historischer Registervorschlag – Reviewerempfehlung](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/11_REGISTERVORSCHLAG.md) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S.md#bestaetigte-nutzerentscheidungen-forschung-j)

<a name="ent-256"></a>

### ENT-256 · Narrator-Streaming als persönliche Einstellung

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung F, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung F)
- **Inhalt/Grund:** F-N1: A – Narrator-Streaming einschalten; unvollständiges P/X-JSON ist keine gültige Buchung, sichere Folgeeingabe erst nach vollständiger Verarbeitung. Persönliches ST-Profil nicht durch diesen Dokumentationsauftrag ändern. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe.
- **Siehe:** [TECH-01](#tech-01), [TECH-09](#tech-09)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-forschung-f)

<a name="ent-257"></a>

### ENT-257 · Cachefähige Providerroute kontrolliert vergleichen

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung F, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung F)
- **Inhalt/Grund:** F-N2: B – Cachefähige Providerroute/Tarif kontrolliert gegen bisherige Route vergleichen; tatsächliche Kosten, Latenz, Cache-Treffer und semantische Qualität messen. Bezahlte Messungen nur nach gesonderter Budgetfreigabe; kein automatischer Providerwechsel. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe.
- **Siehe:** [TECH-07](#tech-07), [TECH-01](#tech-01), [TECH-11](#tech-11)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-forschung-f)

<a name="ent-258"></a>

### ENT-258 · 5.000 Nachrichten als technische Zielgröße

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung F, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung F)
- **Inhalt/Grund:** F-N3: C – Kampagnen deutlich über 1.000 Nachrichten; 5.000 Nachrichten als technische Zielgröße, kein Kampagnenlimit und keine erzwungenen Neustarts. Getrennte persistente Ablage nur bei nachgewiesenem verbleibendem Bedarf und gesonderter Architekturentscheidung. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe.
- **Siehe:** [TECH-16](#tech-16), [TECH-20](#tech-20), [TECH-21](#tech-21), [TECH-25](#tech-25)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-forschung-f)

<a name="ent-259"></a>

### ENT-259 · Historische Anzeigen kompakt speichern und rekonstruieren

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung F, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung F)
- **Inhalt/Grund:** F-N4: C – Alte abgeleitete Anzeigen kompakt speichern und bei Bedarf aus dem damaligen Zustand rekonstruieren. Originalprosa, Events, Swipes, notwendige Diagnose- und Quelleninformationen erhalten; keine Änderung des persönlichen Profils oder heutiger UI durch diesen Auftrag. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe.
- **Siehe:** [TECH-16](#tech-16), [TECH-21](#tech-21)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-forschung-f)

<a name="ent-260"></a>

### ENT-260 · Extractor-A/B nach gesonderter Budgetfreigabe

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung F, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung F)
- **Inhalt/Grund:** F-N5: A – Später kontrollierter semantischer A/B-Vergleich für Extractor-Kürzungen auf aktuellem Produktstand; bezahlte Messungen erst nach ausdrücklicher gesonderter Budgetfreigabe. Kein X-Skip bei erzählten Zügen, keine Firewall-Abschwächung. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe.
- **Siehe:** [TECH-06](#tech-06), [TECH-11](#tech-11), [TECH-22](#tech-22)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-forschung-f)

<a name="ent-261"></a>

### ENT-261 · Situatives Kontextbudget und feste Anweisungen trennen

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung F, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung F)
- **Inhalt/Grund:** F-N6: D – A und C kombinieren: relevante Begleiter und aktuelle Szene priorisieren, feste Anweisungstexte vom dynamischen Budget trennen; mechanische Pflichtangaben schützen, situationsrelevante Quest-/Populationsfakten erhalten. Kein pauschaler Vorrang aller Erinnerungen. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe.
- **Siehe:** [TECH-05](#tech-05), [TECH-24](#tech-24)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-forschung-f)

<a name="ent-262"></a>

### ENT-262 · Eventlog und Fold als einzige mechanische Wahrheit

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung F, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung F)
- **Inhalt/Grund:** GPT-F-01: Eventlog und deterministischer Fold bleiben die einzige mechanische Wahrheit. Kein Rewrite, keine zweite unabhängig veränderbare Zustandsbank. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe.
- **Siehe:** [TECH-14](#tech-14), [TECH-20](#tech-20), [TECH-21](#tech-21), [TECH-25](#tech-25)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-forschung-f)

<a name="ent-263"></a>

### ENT-263 · Offline-CPU und tatsächliche Hostwartezeit trennen

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung F, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung F)
- **Inhalt/Grund:** GPT-F-02: Offline-CPU-Messungen und tatsächlich erlebte Hostwartezeit getrennt ausweisen. Speicheranzahl, Hintergrundverarbeitung und sichere Folgeeingabe im realen ST-Host messen. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe.
- **Siehe:** [TECH-01](#tech-01), [TECH-09](#tech-09), [TECH-21](#tech-21)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-forschung-f)

<a name="ent-264"></a>

### ENT-264 · Revisions- und Persistenzschutz vollständig erhalten

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung F, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung F)
- **Inhalt/Grund:** GPT-F-03: Revisionsdienst und Persistenz müssen alle bestehenden Schutzfälle erhalten. Revisionsnummer und Dateigröße allein genügen nicht als Integritätsnachweis. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe.
- **Siehe:** [TECH-14](#tech-14), [TECH-20](#tech-20), [TECH-21](#tech-21), [TECH-25](#tech-25)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-forschung-f)

<a name="ent-265"></a>

### ENT-265 · Historische Anzeigen bei Bedarf rekonstruieren

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung F, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung F)
- **Inhalt/Grund:** GPT-F-04: Alte abgeleitete Anzeigen nach Möglichkeit bei Bedarf rekonstruieren. Events, Originalprosa, Swipe-Varianten und erforderliche Belege bleiben erhalten. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe.
- **Siehe:** [TECH-16](#tech-16), [TECH-21](#tech-21)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-forschung-f)

<a name="ent-266"></a>

### ENT-266 · Situationsabhängige Kontextpriorisierung

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung F, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung F)
- **Inhalt/Grund:** GPT-F-05: Kontextbudget situationsabhängig organisieren. Mechanische Pflichtangaben und relevante anwesende Personen schützen. Keine pauschale Vorrangregel für alle Erinnerungen. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe.
- **Siehe:** [TECH-05](#tech-05), [TECH-24](#tech-24)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-forschung-f)

<a name="ent-267"></a>

### ENT-267 · Katalogauswahl ohne Wissens- oder Handlungsverlust

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung F, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung F)
- **Inhalt/Grund:** GPT-F-06: Katalogauswahl darf bekannte Ziele und Gegenstände nicht unerreichbar machen, unbekannte Inhalte nicht offenbaren und keine zusätzlichen Pflichtzüge erzeugen. Eindeutige Referenzen weiterhin über den bestehenden Gesamtzustand auflösen. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe. Umgesetzt in .281 (Etappe 9, F5b: jede ID bleibt gültige Referenz; Gegenreview 1: eindeutige Ortsnamenswörter geschützt; Kanon §2). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [TECH-05](#tech-05), [ENT-69](#ent-69), [TECH-24](#tech-24)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-forschung-f) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-268"></a>

### ENT-268 · Extractor-Kürzungen gegen aktuellen Produktstand prüfen

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung F, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung F)
- **Inhalt/Grund:** GPT-F-07: Historisch abgelehnte Deltas nicht als grundsätzlich nutzlos behandeln. Keine Abschwächung der Firewall; Extractor-Kürzungen auf dem tatsächlich aktuellen Produktstand prüfen. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe.
- **Siehe:** [TECH-06](#tech-06), [TECH-22](#tech-22)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-forschung-f)

<a name="ent-269"></a>

### ENT-269 · Gestaffelte Invariantenprüfung

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung F, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung F)
- **Inhalt/Grund:** GPT-F-08: Invariantenprüfer mit gestaffeltem Aufwand einsetzen. Mutationstests und echte Revisionsschutzfälle ergänzen; keine vollständige Langzeitprüfung pro Spielzug. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe. Umgesetzt in .281 (Etappe 1, F4a Stufen 1 und 2: linearer Prüfer, Logscan, validateState-Regionen, Mutationen und Revisionsmetamorphosen). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [TECH-16](#tech-16), [TECH-23](#tech-23)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-forschung-f) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-270"></a>

### ENT-270 · Relevante Langzeitabnahme neuer Inhalte

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung F, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung F)
- **Inhalt/Grund:** GPT-F-09: Für neue Inhalte aus B–J die relevanten Langzeitmessungen berücksichtigen, nicht jedes Mal sämtliche 41 Messmomentaufnahmen wiederholen. Bereits bestätigte Kontextabnahmen I/J bleiben verbindlich. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe.
- **Siehe:** [ENT-226](#ent-226), [ENT-252](#ent-252), [TECH-05](#tech-05), [TECH-23](#tech-23), [TECH-24](#tech-24)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-forschung-f)

<a name="ent-271"></a>

### ENT-271 · Langzeitfähigkeit ohne Kampagnenlimit

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung F, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung F)
- **Inhalt/Grund:** GPT-F-10: 5.000 Nachrichten als technische Zielgröße, nicht als Kampagnenlimit. Getrennte persistente Ablage nur bei nachgewiesenem verbleibendem Bedarf und gesonderter Architekturentscheidung. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe.
- **Siehe:** [TECH-16](#tech-16), [TECH-12](#tech-12), [TECH-21](#tech-21), [TECH-25](#tech-25)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-forschung-f)

<a name="ent-272"></a>

### ENT-272 · Gemessene Kosten und semantische Qualität

- **Art:** festgelegt · **Entscheider:** Nutzer (Forschung F, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (Forschung F)
- **Inhalt/Grund:** GPT-F-11: Caching, Modellwechsel und Formatänderungen nach tatsächlichen Kosten, Zeitmessungen und semantischer Qualität beurteilen. Keine Hochrechnung als erwiesene Einsparung behandeln. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe.
- **Siehe:** [TECH-01](#tech-01), [TECH-07](#tech-07), [TECH-11](#tech-11), [TECH-22](#tech-22)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_277_FORSCHUNG_F_LANGZEITSTABILITAET_UND_LLM_ARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-forschung-f)

<a name="ent-273"></a>

### ENT-273 · Zielwahl nach tatsächlicher Reichweite statt Verfolgung eines unerreichbaren letzten Angreifers

- **Art:** festgelegt · **Entscheider:** Nutzer (.279-Auftrag K3, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (.279)
- **Inhalt/Grund:** User22 R5 und Gegenreview §4: Der Chief verließ jede Runde den angrenzenden Dole, um dem Mage nachzugehen, und griff nicht an. Mindestkorrektur reach mit der Legalität des Produkts (Trockenlauf ohne Würfel und Ressourcen); Vergeltung in Reichweite, erklärte Ziele, Schutz, instinktive Ausnahme, neutrale Beziehungen, Flucht, Deckung, Initiative und Aktionsökonomie unverändert. Keine Aggrotabelle, kein Pflicht-Tank. Sprint, Nahkampfbindung, Gelegenheitsangriffe und Abfangen sind nicht Teil davon und bleiben Nutzerentscheidungen (U2/U3). Präzisierung 01.12.2026: S1-B/S2-C sind jetzt entschieden (ENT-369/370), S3-A/S4-A erhalten die übrigen Regeln (ENT-371/372). Der ursprüngliche .279-Besitzstand ist nicht der noch ausstehende neue Kampfauftrag.
- **Wiederaufnahme nur:** Sprint, Bindung oder Abfangen nur nach eigener Nutzerentscheidung (U2/U3)
- **Siehe:** [KAMPF-09](#kampf-09), [KAMPF-17](#kampf-17), [PARTY-01](#party-01), [ENT-369](#ent-369), [ENT-370](#ent-370), [ENT-371](#ent-371), [ENT-372](#ent-372), [ENT-382](#ent-382)
- **Belege:** [Abnahme .279 (K3)](../recherche/AVERETH_279_USER22_278_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md#k3) · [User22 Gegenreview §4](../testrun_10b/user-20261130-195255-277/CODEX_GEGENREVIEW.md) · [Bestätigte Nutzerentscheidung S1–S15 (GR1, 01.12.2026)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6fcf20f64b041893060d10f097b3f44f10c5f305/avereth-engine/docs/BUILD_281_ETAPPEN.md#L1323)

<a name="ent-274"></a>

### ENT-274 · Nicht buchbare Partyanteile bleiben Gespräch; keine Prozentvergütungsarchitektur

- **Art:** festgelegt · **Entscheider:** Nutzer (.279-Auftrag K2, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (.279)
- **Inhalt/Grund:** User22 R3 (M16–M19): Ein korrekt zugeordnetes 60:40 wurde bis .278 mit seinem Text gespeichert und als gewöhnlicher Anteil ausgezahlt. Ab .279 wird ein solcher Anteil weder gespeichert noch umgedeutet; die Engine sagt es als Gespräch, das Gespräch bleibt offen. Gleicher Anteil, halbe Auszahlung und feste Gebühr bleiben die buchbaren Formen. Sein Gegenvorschlag des gleichen Anteils ist eine gewöhnliche Einladung.
- **Wiederaufnahme nur:** Prozent- oder Quotenanteile nur als eigene künftige Architektur nach Nutzerentscheidung
- **Siehe:** [PARTY-01](#party-01)
- **Belege:** [Abnahme .279 (K2)](../recherche/AVERETH_279_USER22_278_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md#k2) · [User22 Gegenreview §3](../testrun_10b/user-20261130-195255-277/CODEX_GEGENREVIEW.md)

<a name="ent-275"></a>

### ENT-275 · Kampflinie im HUD (B breit, D schmal, C Markierung) und Taktik im Aktionsentwurf

- **Art:** festgelegt · **Entscheider:** Nutzer (.279-Auftrag K4, U4, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (.279)
- **Inhalt/Grund:** User22 R4/R5 und Gegenreview §5/§8: Die Linie aus enc.line.x macht Lage, Stapel und Bewegung sichtbar, ohne zweite Geometrie (alle Bänder aus lineBand). Die Taktikanfrage des Party-Reiters erscheint dort, wo der Spieler handelt; sie ist im Kampf sein Zug, eine entworfene Attacke wird nicht ausgeführt, die Person entscheidet selbst, erst die gebuchte Antwort gilt. „Person schützen“ heißt angreifen, wer die Person trifft, kein Abfangen. Präzisierung 01.12.2026: Die bisherige Darstellungsvariante ist historischer Produktstand; FV6 (ENT-310) ersetzt sie durch eine passive Übersicht als künftige Planungsrichtung. FV2 (ENT-306) unterscheidet vereinbarte Führung von einer neuen Anfrage. Eigener Zug und autonome Entscheidung bleiben für neue Anfragen außerhalb der Führung bestehen. Keine Produktänderung durch diese Festlegung.
- **Siehe:** [UI-01](#ui-01), [KAMPF-09](#kampf-09), [ENT-306](#ent-306), [ENT-310](#ent-310)
- **Belege:** [Abnahme .279 (K4)](../recherche/AVERETH_279_USER22_278_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md#k4) · [User22 Gegenreview §8](../testrun_10b/user-20261130-195255-277/CODEX_GEGENREVIEW.md) · [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_279_FABLE_CODE_REVIEW.md#bestaetigte-nutzerentscheidungen-fable-code-review)

<a name="ent-276"></a>

### ENT-276 · Namenswissen aus einem Quellenmodell ohne Stellvertreterbelege

- **Art:** festgelegt · **Entscheider:** Nutzer (.279-Auftrag K1, 30.11.2026) · **Gültigkeit:** gilt · **Seit:** 30.11.2026 (.279)
- **Inhalt/Grund:** User22 R2 (M8/M10/M12/M24/M52): Eigene Worte, Rede eines anwesenden Kenners, gelesenes Dokument und bestehendes Wissen gehen über eine gemeinsame Prüfung. Ein schweigend anwesender Kenner, eine nur erwähnte Plakette oder ein nicht gelesenes Dokument sind keine Quelle. Eine harmlose Vertauschung im Extractor wird eng als gemeint gelesen; keine erfundene Quelle, keine allgemeine Lockerung, kein Reparaturaufruf.
- **Siehe:** [NPC-02](#npc-02)
- **Belege:** [Abnahme .279 (K1)](../recherche/AVERETH_279_USER22_278_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md#k1) · [User22 Gegenreview §2](../testrun_10b/user-20261130-195255-277/CODEX_GEGENREVIEW.md)

<a name="ent-277"></a>

### ENT-277 · Größere reichsbezogene Namenspools

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan I, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan I)
- **Inhalt/Grund:** I-N1: B – Anführer- und Gesellschaftsnamen als größere reichsgebundene Pools ausarbeiten; eigener kleiner Schritt nach I-P0, Auswahländerung und Fixture-/Replayfolgen prüfen. Keine laufende neue Namensgenerator-Architektur. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [WELT-29](#welt-29), [TECH-18](#tech-18)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview](../recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-i)

<a name="ent-278"></a>

### ENT-278 · Einheitliches Gildenwappen und Plakette

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan I, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan I)
- **Inhalt/Grund:** I-N2: A – Schwert und Stab gekreuzt hinter rundem Schild, Bronze auf Dunkelgrün; dunkle Stahlplakette mit Name, Halle, Registernummer und Kerben je Gildenrang über Novice. Kein Machtrang auf der Plakette. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [WELT-29](#welt-29), [ENT-207](#ent-207)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview](../recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-i)

<a name="ent-279"></a>

### ENT-279 · Eigene Wochentage mit Engine-Zeile

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan I, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan I)
- **Inhalt/Grund:** I-N3: A – Hearthday, Ploughday, Millday, Forgeday, Marketday, Lampday, Restday; Wochentag als reine Funktion des Spieltags. Keine automatische Schließung von Händlern an anderen Tagen und kein neues Pflichtkalendersystem. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [WELT-21](#welt-21), [ENT-208](#ent-208)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview](../recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-i)

<a name="ent-280"></a>

### ENT-280 · Regionen als echte Elternorte

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan I, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan I)
- **Inhalt/Grund:** I-N4: A – Regionen als Elternorte im Ortsbaum neuer Kampagnen, bestehende Ortsidentitäten und Mechanik erhalten; Wissensgrenzen und Erreichbarkeit auch in indirekten Elternpfaden schützen. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [WELT-28](#welt-28), [ENT-195](#ent-195), [ENT-219](#ent-219)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview](../recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-i)

<a name="ent-281"></a>

### ENT-281 · Bestehende Sieben-Tage-Kappe

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan I, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan I)
- **Inhalt/Grund:** I-N5: A – Bestehende 7-Tage-Antwortkappe auch bei W5 beibehalten; längere Reisen können mehrere Nachrichten benötigen, je vorhandenes zulässiges PULSE-Fenster, keine künstlichen Pflichtzüge oder zusätzlichen Fenster allein aus Wegstufe. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [WELT-28](#welt-28), [WELT-17](#welt-17), [ENT-199](#ent-199), [ENT-220](#ent-220)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview](../recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-i)

<a name="ent-282"></a>

### ENT-282 · Kurze Reichskultur und gezielte Teilkulturen

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan I, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan I)
- **Inhalt/Grund:** I-N6: A – Kurzer Reichszusatz (Planungswert ca. 110 Tokens), enge Schlüssel für Teilkulturen; tatsächliche World-Info- und Gesamtkontextkosten prüfen. Kultur als Tendenz, nicht Szenenpflicht. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [WELT-29](#welt-29), [TECH-24](#tech-24), [ENT-203](#ent-203), [ENT-204](#ent-204)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview](../recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-i)

<a name="ent-283"></a>

### ENT-283 · Region beim natürlichen Anlass kennenlernen

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan I, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan I)
- **Inhalt/Grund:** I-N7: A – Bei erster bestätigter Etappe ins Freie innerhalb der Region oder legitimer Quelle (Bericht, Brett, Karte) bekanntmachen; Quellenbeleg erforderlich, kein zusätzlich erzwungener Zug, kein automatisches Wissen beim Stadtbesuch. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [WELT-28](#welt-28), [ENT-196](#ent-196), [ENT-219](#ent-219)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview](../recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-i)

<a name="ent-284"></a>

### ENT-284 · Gemischte deterministische Auswahl neuer Dungeoninhalte

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan I, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan I)
- **Inhalt/Grund:** I-N8: A – Neue Dungeons mit E2-Spans, gemischten Slots und Gefolge nutzen gemischte deterministische Ziehungen; bestehende Einstiegsdungeons bleiben bitgleich. Kalibrierung verwendet den tatsächlichen Produktpfad, keine globalen Hash-/RNG-Änderungen. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [PROG-11](#prog-11), [TECH-18](#tech-18), [ENT-194](#ent-194), [ENT-225](#ent-225)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview](../recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-i)

<a name="ent-285"></a>

### ENT-285 · Starterdungeons mechanisch unverändert bei späterer Sapienzarbeit

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan I, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan I)
- **Inhalt/Grund:** I-N9: A mit GPT-FI-06 – M-S1/M-S2 bei tatsächlichem Bedarf; bisherige Kampfmechanik der Einstiegsdungeons erhalten, Sapienz nicht durch einen falschen Weltfakt verneinen. Sapienz, Körperplan und Kampfverhalten getrennt; spätere Mechanikänderung gesondert entscheiden. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [MON-09](#mon-09), [WELT-08](#welt-08), [PROG-11](#prog-11), [ENT-215](#ent-215), [ENT-222](#ent-222)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview](../recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-i)

<a name="ent-286"></a>

### ENT-286 · Stadttext anderer Völker

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan I, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan I)
- **Inhalt/Grund:** I-N10: A – Stadttext mit „travellers from other realms in their own dress“ präzisieren; sapiente Monster über passende Grenzmarkt-Karten, nicht automatisch in jeder Stadt. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe. Umgesetzt in .281 (Etappe 12, I-P0: Stadttext bei Tag). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [WELT-29](#welt-29), [MON-09](#mon-09), [ENT-206](#ent-206)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview](../recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-i) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-287"></a>

### ENT-287 · Alte Lieferbeispiele gemeinsam mit I-P0 bereinigen

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan I, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan I)
- **Inhalt/Grund:** I-N11: A – Derzeit im Produkt unerreichbare Lieferbeispiele schon mit I-P0 neutralisieren, bevor D2a sie erneut erreichbar macht. Format- und Schutzvertrag erhalten. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe. Umgesetzt in .281 (Etappe 12, I-P0: Lieferbeispiele mit Platzhaltern). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [TECH-05](#tech-05), [ENT-227](#ent-227)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview](../recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-i) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-288"></a>

### ENT-288 · Gewässernamen der Startregionen

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan I, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan I)
- **Inhalt/Grund:** I-N12: A – the Greywater bei Ashbridge, the Alder bei Alderwatch, the Glassmere als See bestätigen. Kontinentales Gewässersystem bleibt offen. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [WELT-28](#welt-28), [ENT-198](#ent-198)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview](../recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-i)

<a name="ent-289"></a>

### ENT-289 · Startregionen und sechs Inhaltskanten als Grundlage

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan I, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan I)
- **Inhalt/Grund:** I-N13: A – Ashbridge March, Thornfell, Alder Vale, Westmoor, Glassmere Lakelands und Spring Hills samt sechs Inhaltskanten aus §6.6 als Inhaltsbasis für I-P4/I-P5 übernehmen; konkrete Geometrie, offene Ränder und weitere Regionen nicht festschreiben. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [WELT-28](#welt-28), [ENT-197](#ent-197), [ENT-199](#ent-199)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview](../recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-i)

<a name="ent-290"></a>

### ENT-290 · Acht Siedlungsentwürfe als G-K2-Grundlage

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan I, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan I)
- **Inhalt/Grund:** I-N14: A – Beleg 04 §4 als Basis für I-P3/G-K2 übernehmen, zuerst die drei Startstädte. Stabile Eigenart und veränderliche Lage trennen; keine zweite Datenbank, automatische NPC- oder Warenanlage. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe. Umgesetzt in .281 für die drei Startstädte sowie Asterhall und Blackgate (Etappe 13; Kanon §8). GPT-Diffreview und natürliche Abnahme ausstehend. E3-C/ENT-380: einmalige kompakte Startvorstellung im ersten Story-Zug, widersprechende Lorebookstellen #47–49 gezielt angleichen, keine weitere Inhaltsstufe.
- **Siehe:** [WELT-25](#welt-25), [ENT-200](#ent-200), [ENT-201](#ent-201), [ENT-202](#ent-202), [ENT-221](#ent-221), [ENT-380](#ent-380)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview](../recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-i) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md) · [Bestätigte Nutzerentscheidungen E1–E3 und GPT-282-01–04 (01.12.2026)](../recherche/AVERETH_282_KONSOLIDIERTER_RESTABGLEICH_UND_PATCHPLAN.md#bestaetigte-nutzerentscheidungen-282)

<a name="ent-291"></a>

### ENT-291 · Legenden L1/L2 zuerst als Überlieferung

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan I, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan I)
- **Inhalt/Grund:** I-N15: A – L1 Die Asche der Brücke und L2 Die Kompanie vom Grauen Furt früh als Überlieferungen; L0 Der Hohle König und L3 Die Schule ohne Dach mit I-P6. Wahrheit und einzigartige Belohnungen erst über legitime D/G-Anker. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [WELT-30](#welt-30), [WELT-24](#welt-24), [ENT-216](#ent-216), [ENT-217](#ent-217), [ENT-224](#ent-224)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview](../recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-i)

<a name="ent-292"></a>

### ENT-292 · Organische Wegkanten zunächst aus direkten Reisen

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan I, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan I)
- **Inhalt/Grund:** I-N16: A – Organische Kanten zunächst aus eindeutig belegten direkten Reisen ohne Halt in einem erzählten Zug projizieren; Rast, Kampf, Umweg und Dungeonzeit nicht als Wegmaß übernehmen. Mehrzügige Ableitung erst bei natürlichem Bedarf. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [WELT-28](#welt-28), [WELT-17](#welt-17), [ENT-199](#ent-199)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview](../recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-i)

<a name="ent-293"></a>

### ENT-293 · Eng begrenzter vorläufiger Board-Schutz

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan I, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan I)
- **Inhalt/Grund:** I-N17: A mit GPT-FI-07 – I-M4 Stufe 1 mit I-P1/I-P0 vorbereiten: gewöhnliche Artenjagden auf anerkannte Völker verhindern; keine pauschale Speziesimmunität oder breite Wortfilter. Spätere Tataufträge nach Tat, Zuständigkeit und wirksamem Schutz gemäß ENT-212. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [MON-09](#mon-09), [WELT-08](#welt-08), [QUEST-01](#quest-01), [ENT-212](#ent-212)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview](../recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-i)

<a name="ent-294"></a>

### ENT-294 · Wildnis-Reiseuntergrenze mit Wegnetz klären

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan I, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan I)
- **Inhalt/Grund:** I-N18: B – Untergrenze zwischen verschiedenen Wildnisorten zusammen mit I-P5 korrigieren; tatsächliche Ortsbeziehung, Wegstufe und Reiseursache berücksichtigen. Keine isolierte Zeitregel oder zusätzliche Pflichtzüge. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [WELT-28](#welt-28), [WELT-17](#welt-17), [ENT-199](#ent-199)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview](../recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-i)

<a name="ent-295"></a>

### ENT-295 · Gemeinsame gemischte Contentauswahl

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan I, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan I)
- **Inhalt/Grund:** GPT-FI-01: Neue deterministische Contentziehungen nutzen eine gemeinsame gemischte Auswahlfunktion. Keine globale Änderung von hash32, RNG oder bestehenden Revisionsprüfungen. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe. Umgesetzt in .281 (Etappe 12, G-K4: rng.js mixed* mit Gleichverteilungstest; erster Nutzer Etappe 13). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [TECH-18](#tech-18), [PROG-11](#prog-11), [WELT-25](#welt-25)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview](../recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-i) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-296"></a>

### ENT-296 · Regionshierarchie wahrt Wissen und Erreichbarkeit

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan I, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan I)
- **Inhalt/Grund:** GPT-FI-02: Regionen als Elternorte dürfen weder unbekannte Namen offenlegen noch bestehende Erreichbarkeit, Ortsidentität oder Reiseautorität verändern. Auch Elternpfade, Dungeonausgänge und Kataloge prüfen. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [WELT-28](#welt-28), [TECH-24](#tech-24), [ENT-219](#ent-219)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview](../recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-i)

<a name="ent-297"></a>

### ENT-297 · Wegwissen braucht legitime Quelle

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan I, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan I)
- **Inhalt/Grund:** GPT-FI-03: Bekannte Endpunkte allein beweisen nicht, dass der Spieler die konkrete Verbindung kennt. Wegwissen benötigt eine legitime Quelle; keine unbekannten Wege oder Wegmarken durch Katalog oder Karte offenlegen. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [WELT-28](#welt-28), [ENT-219](#ent-219)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview](../recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-i)

<a name="ent-298"></a>

### ENT-298 · Flexible Wegstufen ohne Pflichtzüge

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan I, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan I)
- **Inhalt/Grund:** GPT-FI-04: Wegstufen bleiben Größenordnungen. Organische Kanten nur aus geeigneten Reisezeiten ableiten; keine zusätzlichen Pflichtzüge, keine starren Zeitkappen je Strecke und keine zusätzliche PULSE-Lotterie. Bestehende 7-Tage-Antwortkappe bleibt. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [WELT-28](#welt-28), [WELT-17](#welt-17), [ENT-220](#ent-220)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview](../recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-i)

<a name="ent-299"></a>

### ENT-299 · Kulturkarten als Tendenzen

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan I, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan I)
- **Inhalt/Grund:** GPT-FI-05: Lorebook-Kulturkarten sind Tendenzen, keine verbindlichen Verhaltensvorschriften. Keine künstlich erzwungenen Kulturmerkmale oder Gegenbeispiele in jeder Szene. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [WELT-29](#welt-29), [ENT-203](#ent-203)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview](../recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-i)

<a name="ent-300"></a>

### ENT-300 · Sapienz und Kampfverhalten getrennt

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan I, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan I)
- **Inhalt/Grund:** GPT-FI-06: Sapienz, Körperplan und Kampfverhalten getrennt behandeln. Starterdungeons mechanisch unverändert lassen, ohne sapienten Bewohnern ihre Intelligenz abzusprechen. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [MON-09](#mon-09), [WELT-08](#welt-08), [PROG-11](#prog-11), [ENT-222](#ent-222), [ENT-382](#ent-382)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview](../recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-i)

<a name="ent-301"></a>

### ENT-301 · Board-Schutz ohne Speziesimmunität

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan I, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan I)
- **Inhalt/Grund:** GPT-FI-07: Früher Board-Schutz verhindert gewöhnliche Artenjagden auf anerkannte Völker. Keine pauschale Speziesimmunität oder breite Wortfilter; spätere Tataufträge folgen ENT-212. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [MON-09](#mon-09), [WELT-08](#welt-08), [QUEST-01](#quest-01), [ENT-212](#ent-212)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview](../recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-i)

<a name="ent-302"></a>

### ENT-302 · Kontextkosten einschließlich World Info

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan I, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan I)
- **Inhalt/Grund:** GPT-FI-08: Kontextkosten einschließlich World Info messen. Auch außerhalb des Enginebudgets liegende Lore kann relevante Informationen verdrängen oder Modellkosten erhöhen. F5 und bestätigte F-Abnahmeregeln berücksichtigen. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [TECH-05](#tech-05), [TECH-24](#tech-24), [WELT-29](#welt-29), [ENT-226](#ent-226), [ENT-270](#ent-270)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview](../recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-i)

<a name="ent-303"></a>

### ENT-303 · Besondere Anker und gewöhnliche Funde unterscheiden

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan I, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan I)
- **Inhalt/Grund:** GPT-FI-09: Besondere Fundstätten und einzigartige Belohnungen benötigen D/G-Anker. Gewöhnliche organische Orte und legitime gewöhnliche Funde bleiben möglich. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe.
- **Siehe:** [WELT-24](#welt-24), [WELT-30](#welt-30), [ENT-224](#ent-224)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview](../recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-i)

<a name="ent-304"></a>

### ENT-304 · Risikoangemessene Contentabnahme

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan I, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan I)
- **Inhalt/Grund:** GPT-FI-10: Contentänderungen erhalten gezielte Schema-, Identitäts- und Schutzprüfungen. Keine vollständige neue Mock-Kampagne für jedes kleine Lorepaket ohne entsprechenden Bedarf. Gesamtpakete und sicherheitskritische Änderungen weiterhin angemessen prüfen. Beschlossene Planungsrichtung, keine Produktimplementierungsfreigabe. Befolgt in .281 (Etappe 13: Schema- und Inhaltsprüfung mit Ablehnungsprobe, keine Mock-Kampagne nur für Lore). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [TECH-23](#tech-23), [TECH-24](#tech-24), [ENT-270](#ent-270)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview](../recherche/AVERETH_FACHPLAN_I_WELTGESTALTUNG_UND_CONTENTARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-i) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-305"></a>

### ENT-305 · Erworbene Questvergütung unabhängig vom Austritt erhalten

- **Art:** festgelegt · **Entscheider:** Nutzer (Fable-Code-Review, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fable-Code-Review)
- **Inhalt/Grund:** FV1: C – Tatsächlich erworbene Ansprüche bleiben bei gewöhnlicher Gleichteilung, halber Auszahlung, fester Gebühr und Rate auch nach Austritt erhalten. Maßgeblich sind geleistete auftragsbezogene Arbeit und die angenommene Abrede einschließlich ihrer Erfüllungsbedingungen. Kein automatischer voller Sonderanspruch bei nicht erfüllter Bedingung, keine doppelte Zahlung; Abwesenheit lässt Auszahlung offen, Tod sperrt Auszahlung gemäß bisherigem Kanon. Erzählter Abschied und Entfernen im HUD führen zu derselben Anspruchsbehandlung. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe durch diesen Dokumentationscommit. Nachgezogen in .281 (Etappe 4, GPT-280-07/W3: eine Einordnung der Anteilswörter). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [PARTY-01](#party-01), [ENT-274](#ent-274)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_279_FABLE_CODE_REVIEW.md#bestaetigte-nutzerentscheidungen-fable-code-review) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-306"></a>

### ENT-306 · Vereinbarte taktische Führung mit eigener Kampfhandlung kombinierbar

- **Art:** festgelegt · **Entscheider:** Nutzer (Fable-Code-Review, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fable-Code-Review)
- **Inhalt/Grund:** FV2: C – Innerhalb einer wirksam angenommenen taktischen Führungsabrede gewöhnliche taktische Anweisungen ohne erneute Zustimmung und ohne zusätzlichen eigenen Turn zusammen mit der eigenen Kampfhandlung erlauben. Die tatsächliche Aktion des Begleiters bleibt in seiner Initiative und Aktionsökonomie. Neue Verpflichtungen oder Anfragen außerhalb der Abrede benötigen weiterhin dessen autonome Entscheidung; eigenständige Anfrage im Kampf bleibt nach ENT-275 ein eigener Zug. Keine zusätzliche Attacke, kein Abfangen oder Zwang außerhalb der Abrede. Konkrete Umsetzung des HUD-Pfads gesondert beauftragen. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe durch diesen Dokumentationscommit. Nachgezogen in .281 (Etappe 4, GPT-280-06: Führung je gewähltem Begleiter; Entwurf nur nach gebuchter Anweisung derselben Revision neu gebunden). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [PARTY-01](#party-01), [KAMPF-01](#kampf-01), [ENT-275](#ent-275)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_279_FABLE_CODE_REVIEW.md#bestaetigte-nutzerentscheidungen-fable-code-review) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-307"></a>

### ENT-307 · Gemeinsame Kampfgeometrie erst nach Klärung der Bewegungsregeln

- **Art:** festgelegt · **Entscheider:** Nutzer (Fable-Code-Review, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fable-Code-Review)
- **Inhalt/Grund:** FV3: C – Solo- und Gruppenkampfgeometrie später vereinheitlichen, erst nach fachlicher Klärung der Bewegung und Grenzen. Keine sofortige Übertragung der Partyliniengrenzen auf Solokämpfe, kein neuer Sprint, Bindung oder Abfangen. Eine passive Solo-Übersicht darf schon vorher relative Bänder zeigen, ohne unbekannte paarweise Positionen vorzutäuschen. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe durch diesen Dokumentationscommit. Präzisierung 01.12.2026: S2-C erlaubt einen allgemeinen Sprint in der bestehenden Geometrie; die größere Geometrievereinheitlichung bleibt zurückgestellt. S3-A lässt Bindung/Abfangen/Gelegenheitsangriffe vorerst aus.
- **Siehe:** [KAMPF-06](#kampf-06), [KAMPF-09](#kampf-09), [KAMPF-12](#kampf-12), [UI-01](#ui-01), [ENT-273](#ent-273), [ENT-275](#ent-275), [ENT-370](#ent-370), [ENT-371](#ent-371), [ENT-381](#ent-381), [ENT-382](#ent-382)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_279_FABLE_CODE_REVIEW.md#bestaetigte-nutzerentscheidungen-fable-code-review) · [Bestätigte Nutzerentscheidung S1–S15 (GR1, 01.12.2026)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6fcf20f64b041893060d10f097b3f44f10c5f305/avereth-engine/docs/BUILD_281_ETAPPEN.md#L1323)

<a name="ent-308"></a>

### ENT-308 · Flächenangriff: Gegnerziel und räumliches Band unterscheiden

- **Art:** festgelegt · **Entscheider:** Nutzer (Fable-Code-Review, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fable-Code-Review)
- **Inhalt/Grund:** FV4: C – Ein ausdrücklich gewählter Gegner als Ziel eines Flächenangriffs darf bei geänderter Lage vor der eigenen Initiative weiterhin als Ziel gelten, sofern die Handlung dann legal ist. Ein ausdrücklich gewähltes räumliches Band bleibt die Wahl des Spielers und wird nicht still auf ein anderes Band umgelenkt. Vorschau weist auf voraussichtlich früher handelnde Gegner hin; keine Garantie bei unbekannter Initiative, keine Wiederbelebung von First Strike, kein stiller Zielersatz. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe durch diesen Dokumentationscommit. Nachgezogen in .281 (Etappe 4, GPT-280-05: Ziel- oder Bandbindung auch beim Einzelangriff; Entwurfsetikett Ziel/Band). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [KAMPF-01](#kampf-01), [KAMPF-06](#kampf-06), [KAMPF-09](#kampf-09), [UI-07](#ui-07), [ENT-116](#ent-116)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_279_FABLE_CODE_REVIEW.md#bestaetigte-nutzerentscheidungen-fable-code-review) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-309"></a>

### ENT-309 · Typisierte Bedeutung und belegte Autorität statt wachsender Wortlisten

- **Art:** festgelegt · **Entscheider:** Nutzer (Fable-Code-Review, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fable-Code-Review)
- **Inhalt/Grund:** FV5: C – Typisierte Meldungen aus vorhandenem Planner/Extractor mit konkreter Quelle und deterministischer Prüfung von Identität, Autorität, Legalität und Chronologie bevorzugen. Wörtliches Zitat allein beweist weder Sprecher noch Zustimmung. Bestehende sinnvolle Schutzprüfungen erhalten; keine pauschale semantische Freigabe und keine zusätzlichen regulären Modellaufrufe. Keine flächendeckende Neuarchitektur, sondern dort konsolidieren, wo konkrete Fehler belegt sind. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe durch diesen Dokumentationscommit. Angewandt in .281 (typisierte Felder activity.watch/shelter, Treffpunktänderung changed, Zahlungsevidenz; keine neue Wortliste). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [PLAN-05](#plan-05), [PLAN-06](#plan-06), [TECH-14](#tech-14), [NPC-02](#npc-02), [ENT-276](#ent-276)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_279_FABLE_CODE_REVIEW.md#bestaetigte-nutzerentscheidungen-fable-code-review) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-310"></a>

### ENT-310 · Kompakte passive Kampfpositionsübersicht

- **Art:** festgelegt · **Entscheider:** Nutzer (Fable-Code-Review, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fable-Code-Review)
- **Inhalt/Grund:** FV6: B – Interaktive zweite Kampflinien-Bedienfläche durch kompakte passive Übersicht ersetzen. Keine zusätzlichen Zielbuttons, keine HP-Dopplung; bestehende Auswahl und Datenmodell erhalten, Zielmarkierung dezent. Bewegung nur bei belegter Positionsänderung; schmale Ansichten berücksichtigen. Keine mechanische Änderung der Geometrie, auch nicht im Solokampf. Ersetzt nur den Darstellungsanteil von ENT-275, mit FV2 gesonderter Präzisierung der Taktik. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe durch diesen Dokumentationscommit.
- **Siehe:** [UI-01](#ui-01), [UI-04](#ui-04), [ENT-275](#ent-275)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_279_FABLE_CODE_REVIEW.md#bestaetigte-nutzerentscheidungen-fable-code-review)

<a name="ent-311"></a>

### ENT-311 · Ein autoritativer Reiseschritt für Halt und Fortsetzung

- **Art:** festgelegt · **Entscheider:** Nutzer (Fable-Code-Review, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fable-Code-Review)
- **Inhalt/Grund:** GPT-FABLE-01: Reisehalt, Haltepunkt und Fortsetzung aus derselben autoritativen Etappe ableiten. Vorherige lokale Schritte, echter Halt/Unterwegs-Ereignis, Gefahrengruppe, ursprüngliches Ziel und Folgeaktionen konsistent behandeln; kein Ziel hinter dem Halt buchen, keine Zusatzfenster oder Pflichtzüge. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe durch diesen Dokumentationscommit. Nachgezogen in .281 (Etappe 2: ein je Antwort einmal gebildeter Etappenwert für Gruppe, Halt, Unterwegs-Punkt, Ankunft und Fortsetzung; benannter Halt bestätigt nur sich; Gegenreview 1: auth.pulse.leg). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [WELT-02](#welt-02), [WELT-09](#welt-09), [PLAN-01](#plan-01)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_279_FABLE_CODE_REVIEW.md#bestaetigte-nutzerentscheidungen-fable-code-review) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-312"></a>

### ENT-312 · Temporäre PULSE-Verborgenheit getrennt von tatsächlicher Verborgenheit

- **Art:** festgelegt · **Entscheider:** Nutzer (Fable-Code-Review, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fable-Code-Review)
- **Inhalt/Grund:** GPT-FABLE-02: Temporäre PULSE-Verborgenheit von tatsächlich fortbestehender Verborgenheit unterscheiden. Nur die vom konkreten Fenster verliehene Eigenschaft darf nicht unbegrenzt fortwirken; echte weiterhin verborgene Gegner und legitime Hinterhalte bleiben möglich. Wach-Gegenwert und bisherige Balance bleiben Beobachtungspunkte. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe durch diesen Dokumentationscommit.
- **Siehe:** [WELT-01](#welt-01), [WELT-11](#welt-11), [KAMPF-08](#kampf-08)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_279_FABLE_CODE_REVIEW.md#bestaetigte-nutzerentscheidungen-fable-code-review)

<a name="ent-313"></a>

### ENT-313 · Konsistente Mitreise und Eintrittsgruppe

- **Art:** festgelegt · **Entscheider:** Nutzer (Fable-Code-Review, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fable-Code-Review)
- **Inhalt/Grund:** GPT-FABLE-03: Mitreise, Begleiterstatus und Eintrittsgruppe aus einem konsistenten Modell ableiten; ausdrückliches Alleingehen, Warten und echte Abwesenheit bleiben möglich. Ein tatsächlich folgender anwesender Begleiter wird nicht durch fehlendes Extractor-with zurückgelassen. Keine neue Begleiterverpflichtung. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe durch diesen Dokumentationscommit. Nachgezogen in .281 (Etappe 2: Mitreise auf GO, Rückweg, Fortsetzung und Torgang, „allein weiter“ ohne Folgende; Etappe 3: Tor zählt beim Alleingehen nur Alaric). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [PARTY-01](#party-01), [WELT-09](#welt-09), [KAMPF-16](#kampf-16)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_279_FABLE_CODE_REVIEW.md#bestaetigte-nutzerentscheidungen-fable-code-review) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-314"></a>

### ENT-314 · Gemeinsames Namens- und Sprecherevidenzmodell

- **Art:** festgelegt · **Entscheider:** Nutzer (Fable-Code-Review, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fable-Code-Review)
- **Inhalt/Grund:** GPT-FABLE-04: Gemeinsames Namens- und Sprecherevidenzmodell; ein vorhandenes Zitat allein beweist keine Sprecherautorität. Gesprochene Selbstvorstellung, legitime Zuhörer, tatsächlich passende gelesene Dokumente, Namensprädikate, konkrete Aussage vor Abschied und perspektivische Erinnerungen zusammenhängend absichern. Keine neue Wortlistenarchitektur. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe durch diesen Dokumentationscommit. Nachgezogen in .281 (Etappe 4, GPT-280-03/04: eine Empfängerfunktion für Engine und Lernpfad; ein wörtliches said bindet Sprecher und Zeit, nicht den Inhalt). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [NPC-02](#npc-02), [NPC-13](#npc-13), [PARTY-01](#party-01), [PLAN-06](#plan-06), [ENT-276](#ent-276), [ENT-378](#ent-378)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_279_FABLE_CODE_REVIEW.md#bestaetigte-nutzerentscheidungen-fable-code-review) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-315"></a>

### ENT-315 · Questarbeit, Anspruch und Auszahlung austrittspfadunabhängig

- **Art:** festgelegt · **Entscheider:** Nutzer (Fable-Code-Review, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fable-Code-Review)
- **Inhalt/Grund:** GPT-FABLE-05: Questarbeit, erworbene Ansprüche und tatsächliche Auszahlung unabhängig vom Austrittspfad konsistent behandeln. Tatsächliche Bedingungen, idempotente Vestierung, gleiche Regel für gewöhnlichen und Sonderanteil, bestehende Zahlungen und Abwesenheit/Tod berücksichtigen. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe durch diesen Dokumentationscommit. Nachgezogen in .281 (Etappe 4, GPT-280-07/W3; Gegenreview 1: Partyarbeit erst nach der Annahme). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [PARTY-01](#party-01), [ENT-274](#ent-274)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_279_FABLE_CODE_REVIEW.md#bestaetigte-nutzerentscheidungen-fable-code-review) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-316"></a>

### ENT-316 · Gute Produktpfade erhalten

- **Art:** festgelegt · **Entscheider:** Nutzer (Fable-Code-Review, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fable-Code-Review)
- **Inhalt/Grund:** GPT-FABLE-06: Bestehende gute Produktpfade erhalten; keine flächendeckenden Refactorings ohne konkreten Nutzen. Insbesondere deterministische Event-/Fold-Wahrheit, tatsächliche Angriffslegalität, eine Linienberechnung, gemeinsame Geschichte als Projektion, Klickschutz und Modell-/Ansichtstrennung beibehalten. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe durch diesen Dokumentationscommit.
- **Siehe:** [TECH-14](#tech-14), [KAMPF-09](#kampf-09), [UI-07](#ui-07), [NPC-14](#npc-14), [ENT-273](#ent-273)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_279_FABLE_CODE_REVIEW.md#bestaetigte-nutzerentscheidungen-fable-code-review)

<a name="ent-317"></a>

### ENT-317 · Geometrieentscheidung getrennt von UI-Projektion

- **Art:** festgelegt · **Entscheider:** Nutzer (Fable-Code-Review, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fable-Code-Review)
- **Inhalt/Grund:** GPT-FABLE-07: Solo- und Gruppengeometrie erst nach fachlicher Klärung vereinheitlichen; UI-Projektion unabhängig davon. Keine erfundene absolute Geometrie aus relativen Solobändern. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe durch diesen Dokumentationscommit.
- **Siehe:** [KAMPF-06](#kampf-06), [KAMPF-12](#kampf-12), [UI-01](#ui-01)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_279_FABLE_CODE_REVIEW.md#bestaetigte-nutzerentscheidungen-fable-code-review)

<a name="ent-318"></a>

### ENT-318 · Strukturelle Fehler vor Content-Ausbau, Wartung gebündelt

- **Art:** festgelegt · **Entscheider:** Nutzer (Fable-Code-Review, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fable-Code-Review)
- **Inhalt/Grund:** GPT-FABLE-08: Bestätigte strukturelle Fehler vor weiteren Content-Erweiterungen beheben; reine Wartungsarbeiten mit passenden Paketen bündeln. Laufendes GPT-279-01–06-Korrekturpaket zuerst abgleichen, nur verbleibende Befunde beauftragen. Risikoangemessene Prüfungen statt Wiederholung aller Serien; kein Budget oder persönlicher Test durch Registerpflege freigegeben. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe durch diesen Dokumentationscommit.
- **Siehe:** [TECH-03](#tech-03), [TECH-23](#tech-23), [PLAN-05](#plan-05), [ENT-304](#ent-304)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_279_FABLE_CODE_REVIEW.md#bestaetigte-nutzerentscheidungen-fable-code-review)

<a name="ent-319"></a>

### ENT-319 · Kontextarchitektur vor großer Persistenzoptimierung

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan F)
- **Inhalt/Grund:** F-P1: A – Nach .280 und natürlicher Abnahme F-M0, F0 und geeignete F4a-Prüfungen, dann F5a/F5b; F12 modular anschließend, Priorität nach tatsächlicher Hostmessung. Unabhängige kleine Contentpflege nicht künstlich blockieren. Keine zusätzliche Produktfreigabe. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe.
- **Siehe:** [TECH-20](#tech-20), [TECH-21](#tech-21), [TECH-23](#tech-23), [TECH-24](#tech-24)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview und Featherless-Recherche](../recherche/AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-f)

<a name="ent-320"></a>

### ENT-320 · Historische Anzeigen nach Bedarf rekonstruieren

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan F)
- **Inhalt/Grund:** F-P2: A – Letzte 20 Antworten mit gespeicherten Anzeigen als Ausgangswert, ältere abgeleitete Anzeigen bei Bedarf rekonstruieren. Diagnose- und Originaldaten, Events, Revisions- und Swipe-Records zunächst erhalten; keine ungeprüfte Kürzung älterer Telemetrie/Modellantworten. Messung mit tatsächlich gewähltem K; Forschungsprobe behielt 20 Nachrichten, nicht 20 Antworten. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe.
- **Siehe:** [TECH-21](#tech-21), [ENT-259](#ent-259)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview und Featherless-Recherche](../recherche/AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-f)

<a name="ent-321"></a>

### ENT-321 · Speicheranzahl nur mit gleichwertigem Integritätsnachweis senken

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan F)
- **Inhalt/Grund:** F-P3: A – 5 auf 3 Speicherungen als Prüfziel, nicht garantierter Wert. Native Snapshots nur bei nachweislich identischem aktuellem Plattenstand quittieren, mit gleichwertigem Schutz vor fremden und parallelen Schreibern; Weltjob an verlässliches Host-Ende koppeln, sichere Folgeeingabe und Fehlerfortsetzung erhalten. Bei fehlendem Beweis bisheriger Speicherpfad. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe.
- **Siehe:** [TECH-20](#tech-20), [TECH-21](#tech-21), [ENT-264](#ent-264)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview und Featherless-Recherche](../recherche/AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-f)

<a name="ent-322"></a>

### ENT-322 · Kontextarchitektur mit messbarem zusätzlichem Budgetspielraum

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan F)
- **Inhalt/Grund:** F-P4: A+ – Pflichtfelder und Regelkontingent vom flexiblen Budget trennen; Pflichtfelder nie abschneiden. 1.400 flexible Tokens als Vergleichsbasis, 2.400 als erster F5a-Planungskandidat, 3.200 bei belegtem Relevanzbedarf und ausreichender Gesamtkapazität. Keine pauschale Maximalauslastung des Providers und keine künstliche Kürzung nur zum Erhalt der alten 1.400. Tatsächliche Gesamtprompts je Rolle, Ausgabelimit, Reasoning, World Info und Reserve berücksichtigen; siehe Fachplan §11a. Persönliches ST-Profil unverändert. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe. Umgesetzt in .281 (Etappe 8, F5a: Kontextplan v2 mit flexiblem Standardbudget 2.400, Regelkontingent 800, Pflichtfelder separat; 3.200 ohne belegten Zusatzbedarf nicht gewählt; Schalter contextPlan; Kanon §2). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [TECH-24](#tech-24), [TECH-05](#tech-05), [ENT-261](#ent-261), [ENT-266](#ent-266)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview und Featherless-Recherche](../recherche/AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-f) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-323"></a>

### ENT-323 · Bekannte Personen mit legitimer Identitätsbindung auflösen

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan F)
- **Inhalt/Grund:** F-P5: A mit GPT-FF-03 – Eindeutige Kurz-/Rufnamen als Kandidaten einer belegten Rückkehr oder Referenz auflösen; nicht allein wegen Namensgleichheit verbinden. Mehrdeutigkeit angemessen klären, distinct_from und legitime neue gleichnamige Individuen erhalten. Keine Namenskenntnis allein aus Identitätsauflösung. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe. Umgesetzt in .281 (Etappe 9, Gegenreview 1: Kurzname nur mit Beleg, Mehrdeutigkeit ohne neue Person, kein Namenswissen aus der Auflösung; Kanon §3); Belegbegriff als Entscheidungsbedarf. GPT-Diffreview und natürliche Abnahme ausstehend. E1-B ist mit ENT-378 entschieden: mehrere belegte Ausschluss-IDs, keine neue Person bei verbleibender Mehrdeutigkeit.
- **Siehe:** [TECH-24](#tech-24), [NPC-02](#npc-02), [ENT-276](#ent-276), [ENT-314](#ent-314), [ENT-378](#ent-378)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview und Featherless-Recherche](../recherche/AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-f) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md) · [Bestätigte Nutzerentscheidungen E1–E3 und GPT-282-01–04 (01.12.2026)](../recherche/AVERETH_282_KONSOLIDIERTER_RESTABGLEICH_UND_PATCHPLAN.md#bestaetigte-nutzerentscheidungen-282)

<a name="ent-324"></a>

### ENT-324 · Anlass- und Hinweiszeilen situativ priorisieren

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan F)
- **Inhalt/Grund:** F-P6: A – Gebuchte PULSE-Tatsache dieses Zuges Pflichtinformation, sonst relevante Kontinuität; G-Anlasszeilen Kontinuität. Höchstens zwei optionale Anlasszeilen als anfänglicher Richtwert, keine Kürzung zwingender Fakten. Relevanz vor bloßer Menge. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe. Umgesetzt in .281 (Etappen 8/10: PULSE-Tatsache Pflichtangabe, Quelle occasions als Kontinuität; Gegenreview 2 Nr. 15: höchstens zwei Anlasszeilen; Kanon §8). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [TECH-24](#tech-24), [WELT-01](#welt-01), [NPC-16](#npc-16), [ENT-261](#ent-261)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview und Featherless-Recherche](../recherche/AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-f) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-325"></a>

### ENT-325 · Ausrüstungsmarkt situationsabhängig statt pauschal

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan F)
- **Inhalt/Grund:** F-P7: A – Vollständigen GEAR MARKET bei Handel oder tatsächlichem Bezug einblenden (auch Kaufabsicht, Ausrüstungsauskunft und mehrteilige Handlung); sonst kompakter Hinweis. Vorab Referenzauflösung und Schutzfälle prüfen. Bei ausreichender Kapazität notwendige Daten nicht nur zur Tokenersparnis entfernen. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe. Umgesetzt in .281 (Etappe 9: GEAR MARKET voll bei Handel oder Ausrüstungshandel des Zuges, sonst kompakt); Auskunft ohne Händler bleibt kompakt, Entscheidungsbedarf. GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [TECH-24](#tech-24), [TECH-05](#tech-05), [ENT-267](#ent-267)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview und Featherless-Recherche](../recherche/AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-f) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-326"></a>

### ENT-326 · Bezahlten Extractor-A/B-Vergleich zurückstellen

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan F)
- **Inhalt/Grund:** F-P8: B – Nach korrigiertem physischem Nullfeldanteil (3,8–4,1 %) und theoretisch ca. 0,4 s Ersparnis reine Formatoptimierung zurückstellen. Wenn später sinnvoll, zunächst kleiner repräsentativer A/B, nur bei aussichtsreichem Ergebnis erweitern; keine Freigabe der 160 Aufrufe. F0-Parserrobustheit unabhängig. ENT-260 bleibt als bedingte spätere Möglichkeit gültig. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe.
- **Siehe:** [TECH-22](#tech-22), [TECH-11](#tech-11), [ENT-260](#ent-260)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview und Featherless-Recherche](../recherche/AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-f)

<a name="ent-327"></a>

### ENT-327 · Fold-Optimierung erst nach gemessenem Restbedarf

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan F)
- **Inhalt/Grund:** F-P9: A mit GPT-FF-12 – Nach F12 absolute und relative verbleibende Zeitersparnis im Host messen. Vorgeschlagene 25-%-Schwelle Engineanteil bei 2.500 Nachrichten Orientierung, kein Automatismus. F6 nur bei tatsächlich lohnendem Nutzen und separater Umsetzung. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe.
- **Siehe:** [TECH-25](#tech-25), [TECH-20](#tech-20), [ENT-271](#ent-271)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview und Featherless-Recherche](../recherche/AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-f)

<a name="ent-328"></a>

### ENT-328 · Optionaler Audit und gestaffelte Regressionen

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan F)
- **Inhalt/Grund:** F-P10: A – Optionales #audit mit validateState und Logscan; keine automatische Langzeitprüfung pro Spielzug, keine obligatorische neue CI. Schnelle Regressionen und gezielte paketbezogene Schutzprüfungen, Langläufe nach Risiko und Meilenstein. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe. Umgesetzt in .281 (Etappe 1: #audit mit validateState, Hinweisen und Logscan, nur auf Befehl; schnelle Prüfer in npm test). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [TECH-23](#tech-23), [ENT-269](#ent-269), [ENT-304](#ent-304)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview und Featherless-Recherche](../recherche/AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-f) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-329"></a>

### ENT-329 · Mechanischen actionPrefix mit Speicherform abstimmen

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan F)
- **Inhalt/Grund:** F-P11: A – An neuer Buildgrenze Anzeige- und reine Telemetriefelder aus actionPrefix ausnehmen, bereits mit F12-1 koordinieren. Eingabe- und Autoritätsbindung, Identitäts-/ID-Saat sowie Swipe/Edit/Regenerate und laufende Entwürfe im Build schützen; keine Migrationspflicht über Builds. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe.
- **Siehe:** [TECH-20](#tech-20), [TECH-21](#tech-21), [ENT-264](#ent-264)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview und Featherless-Recherche](../recherche/AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-f)

<a name="ent-330"></a>

### ENT-330 · Geeignete Fallbacks ohne sicheren Browserkontext

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan F)
- **Inhalt/Grund:** F-P12: A – ID-Erzeugung mit geeignetem Fallback für HTTP-LAN; transparent machen, dass Web Locks HTTPS/localhost benötigen. Fallback darf keinen gleichwertigen tabübergreifenden Speicherschutz vortäuschen; ohne sicheren Nachweis konfliktträchtige Schreibvorgänge absichern oder verweigern. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe. Umgesetzt in .281 (Etappe 1: randomId mit Fallback und ehrlichem Hinweis ohne Web Locks). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [TECH-21](#tech-21), [UI-07](#ui-07), [TECH-14](#tech-14)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview und Featherless-Recherche](../recherche/AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-f) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-331"></a>

### ENT-331 · Pflichtbudget ist Richtwert, kein Kürzungslimit

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan F)
- **Inhalt/Grund:** GPT-FF-01: Pflichtfelder dürfen auch bei Budgetüberschreitung nicht entfallen. Pflichtbudget ist Richtwert und Diagnose, keine harte Kürzungsgrenze. Provider-Gesamtlimit bleibt eine reale Grenze; bei drohendem Überlauf zunächst optionale Daten verdichten, niemals Autoritätsfakten still auslassen. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe. Umgesetzt in .281 (Etappe 8: Pflichtfelder nie verdrängt, Richtwert 900 nur Diagnose; Kanon §2). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [TECH-24](#tech-24), [ENT-266](#ent-266)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview und Featherless-Recherche](../recherche/AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-f) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-332"></a>

### ENT-332 · Semantisch relevante Kontextinhalte prüfen

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan F)
- **Inhalt/Grund:** GPT-FF-02: Kontextabnahme prüft tatsächlich benötigte Fakten, Personen und Erinnerungen, nicht bloß das Vorhandensein eines Abschnitts. Relevante Perspektive, Aktualität und Zuordnung prüfen; keine bloße Trefferquote irgendeiner Erinnerung. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe. Umgesetzt in .281 (Etappe 8: M-Sem 22 Lagen, 86/86 Fakten). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [TECH-24](#tech-24), [TECH-23](#tech-23), [ENT-270](#ent-270)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview und Featherless-Recherche](../recherche/AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-f) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-333"></a>

### ENT-333 · Identität statt Namensgleichheit

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan F)
- **Inhalt/Grund:** GPT-FF-03: Personen- und Gegenstandsauflösung benötigt legitime Identitätsbindung. Namensgleichheit allein genügt nicht; verschiedene gleichnamige Personen und Gegenstände bleiben möglich. Perspektivfilter vor Auswahl. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe. Umgesetzt in .281 (Etappe 9, Gegenreview 1: Namensvettern über distinct_from, zweites gleichnamiges Stück mit eigener Quelle; Kanon §3); GPT-Gegenreview 1 C.2 bewertet die Objektlockerung einschränkend. GPT-Diffreview und natürliche Abnahme ausstehend. E1-B und E2-A sind mit ENT-378/379 entschieden: explizite Kandidatenausschlüsse für Personen, belegte getrennte Quellen/Identität oder tatsächliche Mehrmenge für Gegenstände; unabhängige freiwillige Geschenke auch im TAKE-Zug schützen.
- **Siehe:** [TECH-24](#tech-24), [NPC-02](#npc-02), [ENT-267](#ent-267), [ENT-378](#ent-378), [ENT-379](#ent-379)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview und Featherless-Recherche](../recherche/AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-f) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md) · [Bestätigte Nutzerentscheidungen E1–E3 und GPT-282-01–04 (01.12.2026)](../recherche/AVERETH_282_KONSOLIDIERTER_RESTABGLEICH_UND_PATCHPLAN.md#bestaetigte-nutzerentscheidungen-282)

<a name="ent-334"></a>

### ENT-334 · Erreichbarkeit und Wachstum aller Katalogstufen

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan F)
- **Inhalt/Grund:** GPT-FF-04: Katalogkappen dürfen referenzierte, erreichbare und mechanisch benötigte Inhalte nicht unzugänglich machen. Auch Kurzlisten und geschützte Stufen auf Wachstum prüfen. Dynamische Kappen sind Relevanzwerkzeuge, keine unnötigen mechanischen Grenzen. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe. Umgesetzt in .281 (Etappe 9: gestufte Verzeichnisse mit geschützter Stufe, Schalter catalogCaps; Kanon §2). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [TECH-24](#tech-24), [ENT-267](#ent-267), [ENT-296](#ent-296)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview und Featherless-Recherche](../recherche/AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-f) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-335"></a>

### ENT-335 · Diagnose- und Originaldaten zunächst erhalten

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan F)
- **Inhalt/Grund:** GPT-FF-05: Historische abgeleitete Anzeigen dürfen entfallen, notwendige Diagnose- und Originaldaten bleiben zunächst erhalten. Keine ungeprüfte Löschung älterer Telemetrie, Kontextkopien oder Modellantworten; gesonderte Entscheidung bei tatsächlich relevantem Größenbedarf. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe.
- **Siehe:** [TECH-21](#tech-21), [ENT-259](#ent-259), [ENT-265](#ent-265)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview und Featherless-Recherche](../recherche/AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-f)

<a name="ent-336"></a>

### ENT-336 · Historische Rekonstruktion im aktuellen Build absichern

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan F)
- **Inhalt/Grund:** GPT-FF-06: Rekonstruktionsabnahme berücksichtigt aktuelle Renderer, historische Zustände, Swipe-Alternativen und Edit-Archive. Sichere Wiederherstellung innerhalb eines Builds bleibt verpflichtend; die 143/143 .277-Proben allein sind kein Nachweis für .279+-Kampflinie und alle Revisionen. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe.
- **Siehe:** [TECH-21](#tech-21), [TECH-23](#tech-23), [ENT-265](#ent-265)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview und Featherless-Recherche](../recherche/AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-f)

<a name="ent-337"></a>

### ENT-337 · Aktualitätsnachweis vor autoritativer Buchung

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan F)
- **Inhalt/Grund:** GPT-FF-07: Inkrementelle Revisionscaches dürfen keine veralteten autoritativen Buchungen ermöglichen. Verlässlicher Aktualitätsnachweis vor dem Commit; Vollabgleich, solange fremde In-place-Änderungen nicht zuverlässig erkannt werden. Cache für unverbindliche UI-Abfragen zulässig, Schattenmodus zum Nachweis. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe.
- **Siehe:** [TECH-20](#tech-20), [TECH-25](#tech-25), [ENT-264](#ent-264)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview und Featherless-Recherche](../recherche/AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-f)

<a name="ent-338"></a>

### ENT-338 · Gleichwertiger vollständiger Persistenzbeweis

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan F)
- **Inhalt/Grund:** GPT-FF-08: Vollständiger Persistenzbeweis bleibt dem bisherigen Integritätsniveau gleichwertig. Keine bloße Quittierung oder schwächere Prüfung anhand von Revision, Größe oder ungeprüftem Cache. 53-/64-Bit-Digest allein ist kein kollisionsfreier Ersatz des vollständigen Inhaltsvergleichs; geeignetes überprüfbares Verfahren und Rückfall vorsehen. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe.
- **Siehe:** [TECH-20](#tech-20), [TECH-21](#tech-21), [ENT-264](#ent-264)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview und Featherless-Recherche](../recherche/AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-f)

<a name="ent-339"></a>

### ENT-339 · Speicherform und actionPrefix gemeinsam planen

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan F)
- **Inhalt/Grund:** GPT-FF-09: Verengung von actionPrefix und neue Speicherform gemeinsam abstimmen. Entfallene Anzeigen dürfen keine mechanischen Revisionen, Identitäten oder laufenden HUD-Eingaben verfälschen; Änderung schon mit F12-1 an Buildgrenze, nicht erst am Ende von F12-3. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe.
- **Siehe:** [TECH-20](#tech-20), [TECH-21](#tech-21)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview und Featherless-Recherche](../recherche/AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-f)

<a name="ent-340"></a>

### ENT-340 · Kleine Bestandskorrekturen ohne Schutzabschwächung

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan F)
- **Inhalt/Grund:** GPT-FF-10: F0 korrigiert nur tatsächlich erlaubte Nullfeld-Auslassungen; doppelte Vertragsanlagen möglichst vor der Buchung verhindern. Bestehende idempotente Schutzmechanismen erhalten, unerwartete Wiederholung diagnostizieren statt jeden wirkungslosen Fall zur Fold-Sperre zu machen. branch_register und UUID-Fallback gezielt. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe. Umgesetzt in .281 (Etappe 1, F0: Nullfelder, Diagnose doppelter Vertragsanlage ohne Fold-Stopp, branch_register, ID-Fallback); GPT-Gegenreview 1 E1-01 offen. GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [TECH-22](#tech-22), [TECH-23](#tech-23), [QUEST-08](#quest-08), [UI-07](#ui-07)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview und Featherless-Recherche](../recherche/AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-f) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-341"></a>

### ENT-341 · Risikoangemessene Host- und Kontextmessung

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan F)
- **Inhalt/Grund:** GPT-FF-11: Hostmessung anhand vorhandener Zustände und weniger repräsentativer Züge. Umfangreiche Wiederholungen nur bei Sicherheitsfragen oder unklaren Ergebnissen. Pro Rolle tatsächliche Gesamttokens inklusive World Info, Geschichte, Output-/Reasoningreserve und p95 erfassen; keine unbelegten Maximalwerte aus Mittelwerten ableiten. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe. Befolgt in .281 (Etappen 0, 8 und 9: vorhandene Messwerkzeuge, keine Langläufe); Host- und Gesamtpromptmessung je Rolle offen. GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [TECH-01](#tech-01), [TECH-21](#tech-21), [TECH-23](#tech-23), [TECH-24](#tech-24), [ENT-263](#ent-263), [ENT-302](#ent-302)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview und Featherless-Recherche](../recherche/AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-f) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-342"></a>

### ENT-342 · Kleine A/B-Messung und absoluter Foldnutzen

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan F)
- **Inhalt/Grund:** GPT-FF-12: Extractor-A/B zunächst klein und ergebnisabhängig gestalten. Bezahlte Messungen weiterhin gesondert freigeben. F6 nach absolutem und relativem gemessenem Nutzen beurteilen. Persönliches Featherless Chat-Abo ist für menschlich gesteuertes Rollenspiel, automatisierte Messungen offline oder gesondert freigegebene geeignete Route. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe.
- **Siehe:** [TECH-22](#tech-22), [TECH-25](#tech-25), [TECH-11](#tech-11), [ENT-260](#ent-260), [ENT-272](#ent-272)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview und Featherless-Recherche](../recherche/AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-f)

<a name="ent-343"></a>

### ENT-343 · Provider-Gesamtfenster und Engine-Teilbudget trennen

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan F, 01.12.2026; Empfehlungen einschließlich Anpassung an Featherless) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Fachplan F)
- **Inhalt/Grund:** GPT-FF-13: Ergänzung nach Nutzerauftrag zur Featherless-Recherche: reguläres Chat-Fenster konservativ 32.768 als Planungsannahme, tatsächliches Kontolimit über /v1/plan und Modellgrenze separat verifizieren (offizielles Beispiel 49.152 widerspricht allgemeiner 32K-Angabe). Bei bisheriger Narrator-Ausgabekappe 4.096 als vorsichtiger erster Richtwert Gesamteingabe ca. 24.000 Tokens; tatsächliche Ausgabe-/Reasoningreserve und jeweilige Rolle berücksichtigen. Keine Provider- oder Profiländerung, keine automatische kostenpflichtige Route; 1.400/2.400/3.200 sind flexible Engine-Teilbudgets, nicht Providerlimits. Persönliche Route ist nicht tokenbepreist; Qualität vor marginaler Tokenersparnis, Geschwindigkeit und reale Kontextgrenze weiterhin messen. Keine künstliche Aufblähung des Verlaufs oder Pflichtfelderverlust. Beschlossene Planungsrichtung, keine Produktimplementierungs- oder Budgetfreigabe. Berücksichtigt in .281 (Etappe 8: Narratorinput im Mittel ca. 12.200 Tokens geschätzt; keine Provider- oder /v1/plan-Anfrage; Grenze weiter unverifiziert). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [TECH-24](#tech-24), [TECH-05](#tech-05), [TECH-07](#tech-07), [TECH-01](#tech-01), [ENT-257](#ent-257), [ENT-261](#ent-261)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Fachgegenreview und Featherless-Recherche](../recherche/AVERETH_FACHPLAN_F_PERFORMANCE_UND_LANGZEITARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-fachplan-f) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-344"></a>

### ENT-344 · Stabile Räumungsaufträge trotz fremder Räumung

- **Art:** festgelegt · **Entscheider:** Nutzer (Dungeon-/Quest-Gegenreview, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Dungeon-/Quest-Gegenreview)
- **Inhalt/Grund:** DQ1-B: Gelistete Tagesangebote bleiben bis zum regulären Tagesablauf verfügbar, angenommene gewöhnliche Räumungsaufträge über Resets hinweg aktiv. Fremde Gruppen räumen weiterhin tatsächlich, öffnen gegebenenfalls Siegel und erhalten ihren eigenen Credit; Alaric bekommt keinen fremden Sieg. Bei fremder Räumung verständlicher Zustand und Möglichkeit eigener Räumung nach Erneuerung. Keine künstliche Reservierung für Alaric, kein automatisches Scheitern oder Entfernen wegen fremder Räumung; bereits erworbene Gutschrift bleibt. Explizit zyklusgebundene Sonderverträge erst nach gesonderter Entscheidung. Bestätigte Zielrichtung; keine zusätzliche Produktimplementierung durch GPT, kein automatischer Erweiterungsauftrag für die laufende .280-Arbeit. Umgesetzt in .281 (Etappe 3: Räumungsauftrag bleibt über Resets aktiv, listingsGone mit Grund, withdrawnEvents entfernt; Kanon §6). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [QUEST-08](#quest-08), [QUEST-11](#quest-11), [QUEST-13](#quest-13), [QUEST-05](#quest-05)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FABLE_REVIEW_DUNGEONS_QUESTS_EREIGNISARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-dungeon-quest-review) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-345"></a>

### ENT-345 · Return Stone bleibt persönlich

- **Art:** festgelegt · **Entscheider:** Nutzer (Dungeon-/Quest-Gegenreview, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Dungeon-/Quest-Gegenreview)
- **Inhalt/Grund:** DQ2-A: Ein Return Stone transportiert nur den Anwender Alaric; keine automatische Teleportation der Party. Vor der Verwendung muss verständlich sein, dass Begleiter zurückbleiben. Zurückbleibende Begleiter behalten Identität, tatsächlichen Ort, korrekten Anwesenheits-/Partystatus und Kapazitätswirkung. Keine stillschweigende Auflösung, keine ungefragte Mitreise, keine neue Gruppenökonomie. Gemeinsame Nutzung mehrerer Stones bleibt spätere Idee, keine Freigabe. Bestätigte Zielrichtung; keine zusätzliche Produktimplementierung durch GPT, kein automatischer Erweiterungsauftrag für die laufende .280-Arbeit. Umgesetzt in .281 (Etappe 3: nur Alaric, Hinweis vorab in Optionszeile, Inventar und USES-Zeile; Kanon §7). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [QUEST-11](#quest-11), [PARTY-01](#party-01)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FABLE_REVIEW_DUNGEONS_QUESTS_EREIGNISARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-dungeon-quest-review) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-346"></a>

### ENT-346 · Bestehende Dungeonbegegnung erneut erreichbar halten

- **Art:** festgelegt · **Entscheider:** Nutzer (Dungeon-/Quest-Gegenreview, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Dungeon-/Quest-Gegenreview)
- **Inhalt/Grund:** GPT-DQ-01: Nach eigener Flucht oder sonstiger Trennung die bestehende unaufgelöste Begegnung am tatsächlichen Ort mit denselben Individuen, verbleibenden HP und Status wieder zugänglich machen; bekannte Referenzen in DUNGEON AHEAD und Extractor bedarfsgerecht bereitstellen. Rückkehr in denselben Raum, Rückweg und wandernde Minions schützen. Keine Artgleichheits-Neuerzeugung, keine Wiederbelebung, kein zusätzlicher XP-/Lootcredit. Bestätigte Zielrichtung; keine zusätzliche Produktimplementierung durch GPT, kein automatischer Erweiterungsauftrag für die laufende .280-Arbeit. Umgesetzt in .281 (Etappe 3: openEncountersAt/standsAt, Roster in DUNGEON AHEAD und Extractor-Katalog; Kanon §7); GPT-Gegenreview 1 E8-04 (lokales Roster im Text) offen. GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [QUEST-11](#quest-11), [QUEST-04](#quest-04), [QUEST-07](#quest-07), [TECH-24](#tech-24)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FABLE_REVIEW_DUNGEONS_QUESTS_EREIGNISARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-dungeon-quest-review) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-347"></a>

### ENT-347 · Abgelaufene Dungeonbegegnungen von Siegen trennen

- **Art:** festgelegt · **Entscheider:** Nutzer (Dungeon-/Quest-Gegenreview, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Dungeon-/Quest-Gegenreview)
- **Inhalt/Grund:** GPT-DQ-02: Reset beendet ausschließlich die erneuerten Etageninstanzen und ihre alten aktiven Encounterbezüge; historische Individuen und Belege bleiben. Ablauf nicht als Tod, Flucht, Kapitulation, Sieg, Loot oder Questcredit ausgeben. Alte Gegner nicht mehr als aktuelle Gefahr, Gegnerreferenz oder aktive Szene behandeln; erzwungenen Reset bei Anwesenheit und wartende Begleiter als Schutzfälle prüfen. Keine Änderung von Resetdauer oder Kampf-/XP-Regeln. Bestätigte Zielrichtung; keine zusätzliche Produktimplementierung durch GPT, kein automatischer Erweiterungsauftrag für die laufende .280-Arbeit. Umgesetzt in .281 (Etappe 3: genau ein Vermerk entity.expired; Gegenreview 1: auch per enter abgewiesen; Kanon §7). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [QUEST-11](#quest-11), [QUEST-07](#quest-07), [MON-03](#mon-03), [TECH-23](#tech-23)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FABLE_REVIEW_DUNGEONS_QUESTS_EREIGNISARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-dungeon-quest-review) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-348"></a>

### ENT-348 · Stabile Identität der tatsächlich gültigen Etageninstanz

- **Art:** festgelegt · **Entscheider:** Nutzer (Dungeon-/Quest-Gegenreview, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Dungeon-/Quest-Gegenreview)
- **Inhalt/Grund:** GPT-DQ-03: Globalen Resetkalender, feste Etage/Slotdefinition und konkrete Etageninstanz unterscheiden. Eine zurückgestellte Etage behält ihre Instanz bis zum tatsächlichen Reset. Begegnungs-, Räumungs-, Sonderbelohnungs-, Questarbeits- und spätere Leistungsschlüssel konsistent auf tatsächliche Instanz bzw. konkretes Belegevent beziehen; Erstbelohnungsschlüssel nach Dungeon/Etage/Rolle bleibt ein davon getrennter einmaliger Anspruch. Keine doppelten Credits bei wiederholter Auswertung; strukturelle Grundlage mit B1–B3/B5, D/E/G-Ausbau später. Bestätigte Zielrichtung; keine zusätzliche Produktimplementierung durch GPT, kein automatischer Erweiterungsauftrag für die laufende .280-Arbeit. Umgesetzt in .281 (Etappe 3: run.floors[n].instance l<n>c<cycle>, Schlüssel an der Instanz, roleKey getrennt; Kanon §7). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [QUEST-11](#quest-11), [QUEST-03](#quest-03), [QUEST-09](#quest-09), [PARTY-01](#party-01), [PROG-08](#prog-08), [MON-02](#mon-02)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FABLE_REVIEW_DUNGEONS_QUESTS_EREIGNISARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-dungeon-quest-review) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-349"></a>

### ENT-349 · Dungeonreise in tatsächlicher Wegreihenfolge

- **Art:** festgelegt · **Entscheider:** Nutzer (Dungeon-/Quest-Gegenreview, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Dungeon-/Quest-Gegenreview)
- **Inhalt/Grund:** GPT-DQ-04: Eine autorisierte Etappe verarbeitet bekannte Abschnitte, tatsächliche Hindernisse, Begegnungen und Fallen in ihrer Wegreihenfolge. Der erste reale Halt begrenzt Ankunft, Zeit, Folgeaktionen und weitere Würfe/Reservierungen. Sichere Abschnitte kompakt durchlaufen; keine Pflichtnachricht je Raum, keine automatische Attacke oder Preisgabe verborgener Gegner. Bestehende Wanderbegegnung, Heimlichkeit, Tor, Siegel und PULSE-Schutz erhalten; gemeinsame autoritative Etappe nach ENT-311 nutzen. Bestätigte Zielrichtung; keine zusätzliche Produktimplementierung durch GPT, kein automatischer Erweiterungsauftrag für die laufende .280-Arbeit. Umgesetzt in .281 (Etappe 3: encounterOnWay, erster Abschnitt mit Begegnung als echter Halt, auch auf dem Rückweg; Kanon §7); GPT-Gegenreview 1 B.2 (E3-03) offen. GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [QUEST-11](#quest-11), [WELT-02](#welt-02), [ENT-311](#ent-311)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FABLE_REVIEW_DUNGEONS_QUESTS_EREIGNISARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-dungeon-quest-review) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-350"></a>

### ENT-350 · Dauerhafte verdiente Räumungsgutschrift

- **Art:** festgelegt · **Entscheider:** Nutzer (Dungeon-/Quest-Gegenreview, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Dungeon-/Quest-Gegenreview)
- **Inhalt/Grund:** GPT-DQ-05: Erworbene Gutschrift unabhängig von gekürzter Anzeigehistorie und späterer Fremdräumung aus konkreten Events bzw. auftragsbezogenem Fold-Zustand erhalten. READY-Siegel, Abgabeberechtigung, Partyarbeit und Auszahlung konsistent; nur tatsächliche Leistung seit Annahme in Eventreihenfolge. Keine doppelte Zahlung, XP oder Tat. Revision entfernt die jeweilige Leistung. B4 spätestens D1a, bei B6-Änderung den Schutz bereits erworbener Ansprüche unmittelbar nachweisen. Bestätigte Zielrichtung; keine zusätzliche Produktimplementierung durch GPT, kein automatischer Erweiterungsauftrag für die laufende .280-Arbeit. Umgesetzt in .281 (Etappe 3: quest.clear_credit im Reducer, clears nur Anzeige; Gegenreview 1: Partyarbeit erst nach der Annahme; Kanon §6); GPT-Gegenreview 1 C.1 (gleicher Zug) offen. GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [QUEST-08](#quest-08), [QUEST-09](#quest-09), [QUEST-03](#quest-03), [PARTY-01](#party-01), [PROG-08](#prog-08), [ENT-123](#ent-123)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FABLE_REVIEW_DUNGEONS_QUESTS_EREIGNISARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-dungeon-quest-review) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-351"></a>

### ENT-351 · Weltbestand, Questveröffentlichung und Spielerwissen trennen

- **Art:** festgelegt · **Entscheider:** Nutzer (Dungeon-/Quest-Gegenreview, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Dungeon-/Quest-Gegenreview)
- **Inhalt/Grund:** GPT-DQ-06: D1a: vorbereitete oder im Weltbestand existierende Angebote und Jagdorte verleihen kein Spielerwissen vor bestätigtem Lesen/legitimem Bericht; Ankunft, Publikation/Anzeige und Offenlegung in Eventreihenfolge. Kombinierte Ankunft und Lesen ohne Zusatzpflichtzug; kein Board-/Wissensverlust durch ausbleibende Ankunft, kein zweiter Generatoraufruf als Selbstzweck. Gemeinsame D/G-Anker und organisches Ortswissen schützen. Bestätigte Zielrichtung; keine zusätzliche Produktimplementierung durch GPT, kein automatischer Erweiterungsauftrag für die laufende .280-Arbeit. Umgesetzt in .281 (Etappe 12, R1; Gegenreview 2 Nr. 7: Annahme eines ungelesenen Angebots bucht Lesen und Ort). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [QUEST-05](#quest-05), [QUEST-06](#quest-06), [QUEST-08](#quest-08), [QUEST-09](#quest-09), [WELT-24](#welt-24)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FABLE_REVIEW_DUNGEONS_QUESTS_EREIGNISARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-dungeon-quest-review) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-352"></a>

### ENT-352 · Mechanisch notwendige Begegnungsreferenzen in F5 schützen

- **Art:** festgelegt · **Entscheider:** Nutzer (Dungeon-/Quest-Gegenreview, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Dungeon-/Quest-Gegenreview)
- **Inhalt/Grund:** GPT-DQ-07: F5a/F5b: tatsächlich relevante aktuelle Begegnungs-, Etagen-, Weg- und Gegnerreferenzen einschließlich verbliebener Individuen vor optionaler Katalogkürzung schützen. Perspektivfilter und wirkliche Erreichbarkeit berücksichtigen; unbekannte Gegner und verdeckte Merkmale nicht als Spielerwissen ausgeben. Historische/abgelaufene Roster nicht in aktive Pflichtdaten aufnehmen; keine zusätzlichen Modellaufrufe und keine pauschale Budgetanhebung. Bestätigte Zielrichtung; keine zusätzliche Produktimplementierung durch GPT, kein automatischer Erweiterungsauftrag für die laufende .280-Arbeit. Umgesetzt in .281 (Etappen 8/9: ENCOUNTER STANDING HERE, LEVEL-Zyklus, Weg- und Gegnerreferenzen geschützt, Dungeon- und Rosterzeilen nie gekappt; Kanon §2); GPT-Gegenreview 1 E8-04 offen. GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [TECH-24](#tech-24), [QUEST-11](#quest-11), [ENT-331](#ent-331), [ENT-334](#ent-334)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FABLE_REVIEW_DUNGEONS_QUESTS_EREIGNISARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-dungeon-quest-review) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-353"></a>

### ENT-353 · Mechanische Historie bewahren und Wartung bündeln

- **Art:** festgelegt · **Entscheider:** Nutzer (Dungeon-/Quest-Gegenreview, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Dungeon-/Quest-Gegenreview)
- **Inhalt/Grund:** GPT-DQ-08: Historische Kampf-, Loot-, Questarbeits- und Tatenbelege nicht ungeprüft entfernen, insbesondere bei Reset und F-Persistenz/Fold. Eindeutige Altpfade nur mit passendem Paket bereinigen; ENT-80/128 (Delivery/Escort erst nach D2a-Bewährung und gesonderter Entscheidung) sowie gemeinsame Mechanismen und sinnvolle Regressionen erhalten. V2/V5 mit Dungeonfix, V3/V4 mit zuständigem Questpaket; keine flächendeckende Legacy-Bereinigung. Fable-R4/R9 und Balance weiter beobachten; keine neue Mechanik-/Budget-/Spielfreigabe. Bestätigte Zielrichtung; keine zusätzliche Produktimplementierung durch GPT, kein automatischer Erweiterungsauftrag für die laufende .280-Arbeit. Befolgt in .281 (Etappe 3: Ablauf nur Vermerk, historische Individuen bleiben; withdrawnEvents als toter Altpfad entfernt). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [TECH-21](#tech-21), [TECH-23](#tech-23), [QUEST-02](#quest-02), [QUEST-11](#quest-11), [MON-02](#mon-02), [PROG-08](#prog-08), [ENT-80](#ent-80), [ENT-128](#ent-128), [ENT-318](#ent-318)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FABLE_REVIEW_DUNGEONS_QUESTS_EREIGNISARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-dungeon-quest-review) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-354"></a>

### ENT-354 · Unabhängige Handelspositionen und ausdrücklich vereinbarte Pakete

- **Art:** festgelegt · **Entscheider:** Nutzer (Wirtschaft-/Gegenstands-/Progressionsgegenreview, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Wirtschaftsgegenreview)
- **Inhalt/Grund:** WP1-B: Einzelangebote bzw. Alternativen einzeln auswählen und buchen; nur ein tatsächlich als Einheit vereinbartes Paket mit eindeutiger Gesamtpreisbindung darf durch eindeutige Paketannahme gemeinsam gekauft/verkauft werden. Unbestimmte Zustimmung zu einer Preisliste ohne eindeutige Auswahl klären, niemals als Kauf aller Positionen. Teilkauf und Neubepreisung lassen nicht betroffene Positionen und tatsächlich verbleibenden Bestand bestehen. Ein ausdrücklich gewähltes vollständiges Paket bleibt atomar; keine stillen Teilkäufe. Kein Engine-Shop. Bestätigte Zielrichtung; keine zusätzliche Produktimplementierung durch GPT, kein automatischer Erweiterungsauftrag für die laufende .280-Arbeit. Umgesetzt in .281 (Etappe 5: Zeilenstatus, Klärung statt Kauf aller Positionen, atomares Paket; Gegenreview 1: Gebot je Zeile; Kanon §2). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [HANDEL-05](#handel-05), [HANDEL-07](#handel-07), [HANDEL-04](#handel-04), [ENT-376](#ent-376)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-355"></a>

### ENT-355 · Handel mit Begleitern aus tatsächlich persönlichem Besitz

- **Art:** festgelegt · **Entscheider:** Nutzer (Wirtschaft-/Gegenstands-/Progressionsgegenreview, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Wirtschaftsgegenreview)
- **Inhalt/Grund:** WP2-A: Freiwillig vereinbarter Handel mit Begleitern muss aus deren tatsächlicher persönlicher Börse und konkretem Besitz genauso wie aus Alarics gebuchten Mitteln erfolgen. Beide Seiten, Bestand, Preis, Einwilligung und Ortsanwesenheit vor Buchung prüfen; kein Münzerzeugen, keine verschwundenen Zahlungen oder erfundene Ware, kein Überziehen. Dies korrigiert I2 kurzfristig; autonomes Einkaufen, NPC-Wachstum und Ausrüstungsausbau E7 bleiben gesondert. Bereits erworbene Partyansprüche und NPC-Autonomie unverändert. Bestätigte Zielrichtung; keine zusätzliche Produktimplementierung durch GPT, kein automatischer Erweiterungsauftrag für die laufende .280-Arbeit. Umgesetzt in .281 (Etappe 5: beide Börsen mit Deckung, Ware nur aus konkretem Besitz; Gegenreview 1: fehlende Börse vor jedem Event abgelehnt; Kanon §2); GPT-Gegenreview 1 E5-04 offen. GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [PARTY-01](#party-01), [PARTY-05](#party-05), [HANDEL-05](#handel-05), [ENT-305](#ent-305), [ENT-315](#ent-315)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-356"></a>

### ENT-356 · Lernziele aufgeben und gleichwertige Quellen anerkennen

- **Art:** festgelegt · **Entscheider:** Nutzer (Wirtschaft-/Gegenstands-/Progressionsgegenreview, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Wirtschaftsgegenreview)
- **Inhalt/Grund:** WP3-B: Der Spieler kann ein aktives oder bereites Lernziel ausdrücklich aufgeben, den Platz freigeben und die historische Lernarbeit behalten, ohne automatischen Skillgewinn oder doppelte Wiederverwertung angesammelter Lernpunkte. Eine legitime tatsächlich gleichwertige Lernquelle kann die Bindung ersetzen: konkretes gehaltenes Handbuch mit gleicher Technik, Rang und erforderlichen Eigenschaften oder qualifizierter zustimmender Lehrer mit tatsächlicher Ausbildung. Namensgleichheit/Anwesenheit allein genügt nicht. Erneute Bindung und Abschluss in Events, normale Lernzeit, Voraussetzungen, Rang, LP-Grenzen, maximal drei aktive Ziele und Revisionsschutz erhalten. Bestätigte Zielrichtung; keine zusätzliche Produktimplementierung durch GPT, kein automatischer Erweiterungsauftrag für die laufende .280-Arbeit. Umgesetzt in .281 (Etappe 7: growth.bound für gleichwertiges Handbuch oder Lehrer mit gebuchter Lektion, #abandon und HUD-Knopf; Kanon §8); GPT-Gegenreview 1 B.7 offen. GPT-Diffreview und natürliche Abnahme ausstehend. Präzisierungen S12-A und S15-A (01.12.2026): Lernzielaufgabe ausdrücklich auch im Kampf zulässig; ausschließlich über HUD und Systembefehl #abandon, kein zusätzlicher Freitext-/Planner-Pfad und keine automatische Aufgabe. Attributverteilung im Kampf bleibt gesperrt (ENT-357). Bestehende Umsetzung erhalten; keine neue Sperre und kein Ausbau.
- **Siehe:** [PROG-04](#prog-04), [PROG-16](#prog-16)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md) · [Bestätigte Nutzerentscheidung S1–S15 (GR1, 01.12.2026)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6fcf20f64b041893060d10f097b3f44f10c5f305/avereth-engine/docs/BUILD_281_ETAPPEN.md#L1323)

<a name="ent-357"></a>

### ENT-357 · Attributpunkte nur außerhalb aktiven Kampfes verteilen

- **Art:** festgelegt · **Entscheider:** Nutzer (Wirtschaft-/Gegenstands-/Progressionsgegenreview, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Wirtschaftsgegenreview)
- **Inhalt/Grund:** WP4-A: Keine Attributverteilung im laufenden Kampf. #assign und gleichwertige UI-/Freitextwege lassen Punkte und aktuelle Werte bei Ablehnung unverändert und erklären, dass die Verteilung danach möglich ist. Außerhalb des Kampfes bestehende freie fünf Punkte pro Level, normale Verteilung und kein Ressourcenrefill; keine Änderung von Initiative, Kampfgeometrie oder Attributwerten. Pending-combat/Übergang gezielt prüfen, kein neues Pflichtturn-System. Bestätigte Zielrichtung; keine zusätzliche Produktimplementierung durch GPT, kein automatischer Erweiterungsauftrag für die laufende .280-Arbeit. Umgesetzt in .281 (Etappe 7: #assign, Freitext- und HUD-Hinweis bei encounter und pending_combat; Kanon §5). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [PROG-01](#prog-01), [PROG-04](#prog-04), [UI-01](#ui-01)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-358"></a>

### ENT-358 · Bedingte Gegenstandsbenutzung an tatsächlichen Erwerb binden

- **Art:** festgelegt · **Entscheider:** Nutzer (Wirtschaft-/Gegenstands-/Progressionsgegenreview, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Wirtschaftsgegenreview)
- **Inhalt/Grund:** GPT-WP-01: B1/B15: konkreten vorausgehenden autorisierten TAKE-Schritt, bestätigte Gegenstands-ID und zulässige Menge statt Namensähnlichkeit binden. Wirkung und Verbrauch gemeinsam über vorhandene Fachhandler absichern; gewöhnliche Verbrauchsmittel, volle Ressourcen, Werkzeug, Skill Stone und Return Stone mit jeweiliger Autorität, Finalisierung und Reihenfolge. Keine Verwendung nach gescheitertem TAKE, hinter Halt oder als freie Kampfaktion. Keine automatische neue Modellabfrage. Bestätigte Zielrichtung; keine zusätzliche Produktimplementierung durch GPT, kein automatischer Erweiterungsauftrag für die laufende .280-Arbeit. Umgesetzt in .281 (Etappe 5: useItem als ein Rumpf, Bindung an TAKE-Schritt, Objekt und Menge; Gegenreview 1: Kaufware ist keine TAKE-Ankunft; Kanon §4); GPT-Gegenreview 1 E5-01/02 offen. GPT-Diffreview und natürliche Abnahme ausstehend. E2-A/ENT-379: eigenständig belegtes Geschenk ist auch während eines anderen TAKE zulässig, wird aber nicht als TAKE- oder USE-Autorisierung dieses Schritts behandelt.
- **Siehe:** [TECH-17](#tech-17), [PROG-04](#prog-04), [QUEST-11](#quest-11), [ENT-345](#ent-345), [ENT-349](#ent-349), [ENT-379](#ent-379)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md) · [Bestätigte Nutzerentscheidungen E1–E3 und GPT-282-01–04 (01.12.2026)](../recherche/AVERETH_282_KONSOLIDIERTER_RESTABGLEICH_UND_PATCHPLAN.md#bestaetigte-nutzerentscheidungen-282)

<a name="ent-359"></a>

### ENT-359 · Eindeutige Geldbeträge korrekt in ganze Kupfermünzen umrechnen

- **Art:** festgelegt · **Entscheider:** Nutzer (Wirtschaft-/Gegenstands-/Progressionsgegenreview, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Wirtschaftsgegenreview)
- **Inhalt/Grund:** GPT-WP-02: B2/S5: gemeinsamer Zahlen-/Münzleser für Angebot, Gebot, Geschenk und Spielerzahlung. Eindeutige exakt ganzzahlige Umrechnung (half a silver = 5 cp, half a gold = 50 cp, 1,200 copper = 1200 cp, 2.5 silver = 25 cp) unterstützen; unklare, unvollständige oder nicht exakt darstellbare Beträge nicht buchen. Keine Rundung, neue Währungsuntereinheit oder ungeprüfte Übernahme einer Modellzahl. Bestehende Gesamtpreis- und Quellenprüfung erhalten. Bestätigte Zielrichtung; keine zusätzliche Produktimplementierung durch GPT, kein automatischer Erweiterungsauftrag für die laufende .280-Arbeit. Umgesetzt in .281 (Etappe 5: exakter Münzleser mit Brüchen; Gegenreview 1: Bruch nur am Ende der Münzphrase; Kanon §2); GPT-Gegenreview 1 E5-05 offen. GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [HANDEL-04](#handel-04), [HANDEL-07](#handel-07), [HANDEL-03](#handel-03)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-360"></a>

### ENT-360 · Gemeinsame Handelsgrenze für Auswahl, Paket, Menge und Bestand

- **Art:** festgelegt · **Entscheider:** Nutzer (Wirtschaft-/Gegenstands-/Progressionsgegenreview, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Wirtschaftsgegenreview)
- **Inhalt/Grund:** GPT-WP-03: B3–B5/B16: tatsächliche Auswahl, ausdrückliche Mengen, unabhängige Positionen vs. Gesamtpaket, gültige Gegenpartei, Ort, konkrete Ware, gebundener Preis, Bestand und Einwilligung für Text/HUD/Vorabzustimmung an einer abschließenden Buchungsgrenze prüfen. Pronomen darf ausdrückliche Teilmenge nicht überschreiben; echtes Gesamtgebot ohne Einzelpreise nicht willkürlich teilen. Einzelpositionen/Restbestände und gezielte Neubepreisung konsistent; Extraction-Gruppierung darf Ergebnis nicht ändern. Kein Erwerb über bestätigten Vorrat, kein stiller Teilkauf bei unteilbarem Paket. Bestätigte Zielrichtung; keine zusätzliche Produktimplementierung durch GPT, kein automatischer Erweiterungsauftrag für die laufende .280-Arbeit. Umgesetzt in .281 (Etappe 5: tradeTarget als eine Zuordnung, Menge vor Muster, Vorrat an der Buchungsgrenze; Gegenreview 1: Kauf am Reiseziel mit denselben Prüfungen; Kanon §2); GPT-Gegenreview 1 E5-03/07/08 offen. GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [HANDEL-05](#handel-05), [HANDEL-07](#handel-07), [HANDEL-04](#handel-04), [ENT-376](#ent-376)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-361"></a>

### ENT-361 · Ausdrückliche Preisgrenzen niemals still verlieren

- **Art:** festgelegt · **Entscheider:** Nutzer (Wirtschaft-/Gegenstands-/Progressionsgegenreview, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Wirtschaftsgegenreview)
- **Inhalt/Grund:** GPT-WP-04: U4: belegte Preisgrenzen auch bei wiederholtem Betrag im Satzkontext eindeutig binden. Ungeklärte oder widersprüchliche Evidenz zu ausdrücklich gesetzter Preisgrenze bedeutet keine unbeschränkte Zustimmung; wenn nicht bestimmbar, gezielt klären oder nicht buchen. Explizites max_cp/min_cp bleibt auch neben any_price bindend. Kein ungefragter Preiswechsel, keine automatische Wiederholung. Bestätigte Zielrichtung; keine zusätzliche Produktimplementierung durch GPT, kein automatischer Erweiterungsauftrag für die laufende .280-Arbeit. Umgesetzt in .281 (Etappe 5: dreiwertige Preisgrenzenevidenz, unbelegte Grenze keine Vorabzustimmung und nie any_price, Untergrenze beim Verkauf; Kanon §2). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [HANDEL-07](#handel-07), [HANDEL-05](#handel-05), [HANDEL-03](#handel-03), [ENT-309](#ent-309), [ENT-376](#ent-376)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-362"></a>

### ENT-362 · Munition pro tatsächlichem Besitzer einheitlich zählen und verbrauchen

- **Art:** festgelegt · **Entscheider:** Nutzer (Wirtschaft-/Gegenstands-/Progressionsgegenreview, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Wirtschaftsgegenreview)
- **Inhalt/Grund:** GPT-WP-05: B6: Vorlagenmunition und tatsächliche Weltobjektstapel gemeinsam korrekt abfragen, nicht doppelt zählen; tatsächlichen Besitzer (PC/NPC/Begleiter), Profil und verfügbare Menge prüfen. Kampf, Welt-Skillnutzung, HUD und Trockenlauf der Angriffslegalität müssen dieselbe Quelle lesen. Nur gültige Attacke verbraucht richtige Munition genau einmal; kein Verbrauch bei Ablehnung, kein doppelter Abzug aus Inventarspiegel und Objekt. Bestätigte Zielrichtung; keine zusätzliche Produktimplementierung durch GPT, kein automatischer Erweiterungsauftrag für die laufende .280-Arbeit. Umgesetzt in .281 (Etappe 5: heldAmmo/ammoSpent je Besitzer, genau ein Verbrauch; Kanon §4). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [PROG-04](#prog-04), [PARTY-01](#party-01), [TECH-14](#tech-14), [MON-01](#mon-01)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-363"></a>

### ENT-363 · Gegenstände auf erreichbaren Leichen regulär aufnehmen

- **Art:** festgelegt · **Entscheider:** Nutzer (Wirtschaft-/Gegenstands-/Progressionsgegenreview, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Wirtschaftsgegenreview)
- **Inhalt/Grund:** GPT-WP-06: B8: bestehende konkrete Gegenstände auf einer tatsächlich zugänglichen Leiche im belegten Ort über regulären TAKE zugänglich machen. Entfernung, Hindernis/Behälter, Questbindung, bereits erfolgte Plünderung und Besitz-/Objektidentität schützen; Tod allein macht fernes Objekt nicht frei erreichbar. Kein automatischer Zusatzloot, keine Neugenerierung oder zweite Gutschrift, keine Freigabe fremder lebender Besitzer. Bestätigte Zielrichtung; keine zusätzliche Produktimplementierung durch GPT, kein automatischer Erweiterungsauftrag für die laufende .280-Arbeit. Umgesetzt in .281 (Etappe 5: TAKE von einer Leiche in der Szene, ferne Leiche und lebende Halter gesperrt; Kanon §4); Bandgrenze für Leichen als Entscheidungsbedarf. GPT-Diffreview und natürliche Abnahme ausstehend. Präzisierung S5-A (01.12.2026): Außerhalb des Kampfes genügt für bewusstes Aufheben von Gegenständen getöteter Gegner der tatsächlich zugängliche gemeinsame Ort. Kein zusätzlicher Annäherungszug und kein Autoloot. Besitz-, Hindernis- und Kampfgrenzen bleiben geschützt. Bandgrenze damit fachlich entschieden; .281-Endcode prüfen und nur bei Abweichung korrigieren.
- **Siehe:** [MON-03](#mon-03), [QUEST-09](#quest-09), [TECH-17](#tech-17), [ENT-347](#ent-347), [ENT-379](#ent-379)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md) · [Bestätigte Nutzerentscheidung S1–S15 (GR1, 01.12.2026)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6fcf20f64b041893060d10f097b3f44f10c5f305/avereth-engine/docs/BUILD_281_ETAPPEN.md#L1323)

<a name="ent-364"></a>

### ENT-364 · Ausrüstungsprofil über alle tatsächlichen Besitzpfade erhalten

- **Art:** festgelegt · **Entscheider:** Nutzer (Wirtschaft-/Gegenstands-/Progressionsgegenreview, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Wirtschaftsgegenreview)
- **Inhalt/Grund:** GPT-WP-07: B7/I1/I3/I5/S3: gemeinsames Profil für konkretes getragenes Stück und Rücküberführung; Rang, Qualität, Werte, Identität, Herkunft und besondere Eigenschaften bei Materialisierung, An-/Ablegen, Tausch, Übergabe, Loot und Reload/Revision erhalten. Rang des Trägers nie als Ersatz für Gegenstandsrang; kein automatisches Aufwerten beim Aufstieg, keine Neuvergabe bei Wiederkehr. Mit E1/ENT-107/170 und vor G §5, I1-Tabellenwahl als gesonderte Balancefrage, keine pauschale NPC-Waffenanhebung; D+ bleibt unfreigegeben. Bestätigte Zielrichtung; keine zusätzliche Produktimplementierung durch GPT, kein automatischer Erweiterungsauftrag für die laufende .280-Arbeit. Umgesetzt in .281 (Etappe 6: ein Profilpfad für alle sechs Stellen, Beute im Rang des Stücks; I1 nur protokolliert; Kanon „Gemischte Rangwelt“); GPT-Gegenreview 1 B.6 offen. GPT-Diffreview und natürliche Abnahme ausstehend. Präzisierung S6-B: dieselbe Waffenwertetabelle bei gleichem Rang, Qualität und Typ (ENT-373); die historische offene Tabellenfrage ist damit entschieden.
- **Siehe:** [PROG-03](#prog-03), [PARTY-07](#party-07), [PROG-15](#prog-15), [MON-03](#mon-03), [ENT-107](#ent-107), [ENT-170](#ent-170), [ENT-373](#ent-373), [ENT-374](#ent-374)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md) · [Bestätigte Nutzerentscheidung S1–S15 (GR1, 01.12.2026)](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6fcf20f64b041893060d10f097b3f44f10c5f305/avereth-engine/docs/BUILD_281_ETAPPEN.md#L1323)

<a name="ent-365"></a>

### ENT-365 · Typisierte Zahlungsevidenz und tatsächliche Quelle verbinden

- **Art:** festgelegt · **Entscheider:** Nutzer (Wirtschaft-/Gegenstands-/Progressionsgegenreview, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Wirtschaftsgegenreview)
- **Inhalt/Grund:** GPT-WP-08: U1/U2/T1/S6: konkrete zeitliche Übergabeevidenz und typisierte Meldung für Zahlung, Lohn, Geschenk und Handel gemeinsam prüfen. Satzwörter zu früheren Versprechen oder Gegenstandsnamen allein bestimmen keine Ablehnung; ebenso beweist ein Feld allein keine legitime Buchung. Echte Zahlung von Versprechen, Erinnerung, Verkaufserlös, bereits gebuchtem Gildenlohn und fremder Börse unterscheiden. Kein doppelter oder erfundener Zahlungseingang, keine zusätzlichen regulären Modellaufrufe und keine neuen pauschalen Wortlisten. ENT-309/314 erhalten. Bestätigte Zielrichtung; keine zusätzliche Produktimplementierung durch GPT, kein automatischer Erweiterungsauftrag für die laufende .280-Arbeit. Umgesetzt in .281 (Etappe 5: Typfelder und Worte an der Übergabestelle selbst; Verkaufserlös-Schutz nur mit erfasstem Verkauf; Kanon §2); GPT-Gegenreview 1 E5-06 offen. GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [HANDEL-07](#handel-07), [HANDEL-03](#handel-03), [QUEST-08](#quest-08), [ENT-309](#ent-309), [ENT-314](#ent-314), [ENT-379](#ent-379)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-366"></a>

### ENT-366 · Stapelanzeige und Zusammenführung nur bei mechanischer Gleichwertigkeit

- **Art:** festgelegt · **Entscheider:** Nutzer (Wirtschaft-/Gegenstands-/Progressionsgegenreview, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Wirtschaftsgegenreview)
- **Inhalt/Grund:** GPT-WP-09: B14: zuerst gleichwertige Stapel in Inventar/Handelsentwurf übersichtlich darstellen, einzelne IDs und tatsächliche Mengen auswählbar halten. Physisches Zusammenführen nur bei nachweislich übereinstimmenden mechanisch relevanten Eigenschaften einschließlich Rang, Profil, Herkunft soweit relevant, Questbindung, Erlösanspruch und Besitzer; keine Wert-/Mengenvermehrung, keine verlorene Herkunft oder Referenz. Komfort später, nicht als Voraussetzung für dringende Handelskorrektur. Bestätigte Zielrichtung; keine zusätzliche Produktimplementierung durch GPT, kein automatischer Erweiterungsauftrag für die laufende .280-Arbeit.
- **Siehe:** [HANDEL-05](#handel-05), [MON-03](#mon-03), [UI-I8](#ui-i8), [PROG-15](#prog-15)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression)

<a name="ent-367"></a>

### ENT-367 · Aktuellen Revisionspfad auf stille Absolutwertfehler prüfen

- **Art:** festgelegt · **Entscheider:** Nutzer (Wirtschaft-/Gegenstands-/Progressionsgegenreview, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Wirtschaftsgegenreview)
- **Inhalt/Grund:** GPT-WP-10: T6: gezielte aktuelle Build-Gegenprobe über reale Host-/ST-Revisionswege mit Entfernen/Ändern früherer mechanischer Buchung und späteren abhängigen Buchungen; F0/F4a. Vor autoritativem Weiterbuchen inkonsistenten Verlauf zuverlässig erkennen. Keine blinde Umstellung absoluter Werte auf Deltas, keine stille Neubuchung oder Reinterpretation späterer abhängiger Handlungen. Bei bestätigtem Fehler eng begrenzten Integritätsschutz mit Revision/Reload und legitimen Folgeaktionen prüfen; F12/F6 nicht als Umgehung. Historische .277-Fixtureprobe ist Hinweis, kein vollständiger aktueller Hostnachweis. Bestätigte Zielrichtung; keine zusätzliche Produktimplementierung durch GPT, kein automatischer Erweiterungsauftrag für die laufende .280-Arbeit. Umgesetzt in .281 (Etappe 1: Geld- und XP-Buchungen gegen Vorwert und Änderung gefaltet, eine entfernte frühere Buchung sperrt vor dem nächsten Commit; offen: guild.promoted, GPT-Gegenreview 1 E1-03). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [TECH-14](#tech-14), [TECH-20](#tech-20), [TECH-23](#tech-23), [TECH-21](#tech-21), [ENT-337](#ent-337), [ENT-353](#ent-353)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-368"></a>

### ENT-368 · Bestehende Systemaktionsgrenzen, Legacy-Schutz und Balance erhalten

- **Art:** festgelegt · **Entscheider:** Nutzer (Wirtschaft-/Gegenstands-/Progressionsgegenreview, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (Wirtschaftsgegenreview)
- **Inhalt/Grund:** GPT-WP-11: U7: bewusst strengere System-TAKE-Grenzen .276 bleiben; Freitext kann Weltreaktion ermöglichen, keine Lockerung von Eigentum, Bedrohung oder Anwesenheit; ggf. klare Bedienhinweise. Reste nur paketbezogen vereinfachen, gemeinsame Mechanismen und sinnvolle Regressionen schützen, ENT-80/128 und Beta-Save-Regel erhalten. T5/T8 mit F nach gemessenem Bedarf und Erhalt mechanischer Historie; S1/S2/S3/S4/S5/S6/S7/S8/S9/S10 nicht als Großumbau. Keine unfreigegebene Balance, Engine-Shop, zweite Inventar-/Wirtschafts-Wahrheit, Kosten oder persönliche Freigabe. Bestätigte Zielrichtung; keine zusätzliche Produktimplementierung durch GPT, kein automatischer Erweiterungsauftrag für die laufende .280-Arbeit. Befolgt in .281 (System-TAKE U7 unverändert, kein Engine-Shop, keine Balanceänderung). GPT-Diffreview und natürliche Abnahme ausstehend.
- **Siehe:** [TECH-14](#tech-14), [TECH-23](#tech-23), [TECH-24](#tech-24), [HANDEL-01](#handel-01), [QUEST-02](#quest-02), [ENT-128](#ent-128), [ENT-318](#ent-318), [ENT-353](#ent-353)
- **Belege:** [Bestätigte Nutzerentscheidung nach GPT-Gegenreview](../recherche/AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression) · [Abnahme .281 (konsolidierte Implementierung)](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md)

<a name="ent-369"></a>

### ENT-369 · Intelligente Gegner dürfen gefährliche Fernkämpfer gezielt verfolgen

- **Art:** festgelegt · **Entscheider:** Nutzer (gemeinsamer Gegenreview 1 zu .281, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (GR1, S1-B)
- **Inhalt/Grund:** S1-B: Intelligente Gegner dürfen einen gefährlichen Fernkämpfer gezielt verfolgen, auch wenn ein anderes Ziel erreichbar ist. Instinktive Tiere bevorzugen erreichbare Ziele. Keine Pflichtverfolgung aller Magier, kein Aggrosystem; bestehende legitime taktische Prioritäten, Legalität und Flucht erhalten. Präzisiert die Mindestkorrektur reach aus .279 (ENT-273) für intelligente Gegner. Bestätigte Entscheidung für den Korrekturpatch nach .281; keine Produkt-, Budget- oder Spielfreigabe. In .282 umgesetzt und technisch abgenommen (Produkt c31c7847, Abnahme .282); natürliche Abnahme und GPT-Diffreview ausstehend. GPT-282-02/ENT-382: vorhandenes fixed.sapient allein ist für intelligente Kreaturen nicht ausreichend; tatsächlichen Goblin-Chief-Pfad berücksichtigen, spätere Sapienzarchitektur unberührt.
- **Siehe:** [KAMPF-09](#kampf-09), [KAMPF-10](#kampf-10), [ENT-273](#ent-273), [ENT-370](#ent-370), [ENT-382](#ent-382)
- **Belege:** [Bestätigte Nutzerentscheidung S1-B](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6fcf20f64b041893060d10f097b3f44f10c5f305/avereth-engine/docs/BUILD_281_ETAPPEN.md#L1323) · [Abnahme .281 – Entscheidungsbedarf](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md#9-entscheidungsbedarf) · [Bestätigte Nutzerentscheidungen E1–E3 und GPT-282-01–04 (01.12.2026)](../recherche/AVERETH_282_KONSOLIDIERTER_RESTABGLEICH_UND_PATCHPLAN.md#bestaetigte-nutzerentscheidungen-282) · [Abnahme .282 §3 (Stand der Nutzerentscheidungen)](../recherche/AVERETH_282_KONSOLIDIERTE_KORREKTUREN_ABNAHME_UND_INSTALLATION.md#3-stand-der-nutzerentscheidungen)

<a name="ent-370"></a>

### ENT-370 · Sprint als allgemeine Ganzzugaktion über zwei legale Distanzbänder

- **Art:** festgelegt · **Entscheider:** Nutzer (gemeinsamer Gegenreview 1 zu .281, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (GR1, S2-C)
- **Inhalt/Grund:** S2-C: Spieler, Begleiter und Gegner können zwei legale Distanzbandschritte als Ganzzugaktion ausführen, ohne Angriff oder weitere Aktion. Keine freie Zusatzbewegung; bestehende Geometrie und Grenzen erhalten. Gemeinsam mit S1 gegen dominante Kiting-Strategien prüfen. Falls größere Aktions-/Geometriearchitektur nötig, Umfang gesondert entscheiden. Bestätigte Entscheidung für den Korrekturpatch nach .281; keine Produkt-, Budget- oder Spielfreigabe. In .282 umgesetzt und technisch abgenommen (Produkt c31c7847, Abnahme .282); natürliche Abnahme und GPT-Diffreview ausstehend. GPT-282-01/ENT-381: auch relativer Solokampf ohne enc.line; zwei legale Schritte als Ganzzug, keine Teilbuchung oder Flucht.
- **Siehe:** [KAMPF-09](#kampf-09), [KAMPF-10](#kampf-10), [KAMPF-01](#kampf-01), [ENT-307](#ent-307), [ENT-369](#ent-369), [ENT-371](#ent-371), [ENT-372](#ent-372), [ENT-381](#ent-381)
- **Belege:** [Bestätigte Nutzerentscheidung S2-C](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6fcf20f64b041893060d10f097b3f44f10c5f305/avereth-engine/docs/BUILD_281_ETAPPEN.md#L1323) · [Abnahme .281 – Entscheidungsbedarf](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md#9-entscheidungsbedarf) · [Bestätigte Nutzerentscheidungen E1–E3 und GPT-282-01–04 (01.12.2026)](../recherche/AVERETH_282_KONSOLIDIERTER_RESTABGLEICH_UND_PATCHPLAN.md#bestaetigte-nutzerentscheidungen-282) · [Abnahme .282 §3 (Stand der Nutzerentscheidungen)](../recherche/AVERETH_282_KONSOLIDIERTE_KORREKTUREN_ABNAHME_UND_INSTALLATION.md#3-stand-der-nutzerentscheidungen)

<a name="ent-371"></a>

### ENT-371 · Nahkampfbindung, Abfangen und Gelegenheitsangriffe vorerst nicht einführen

- **Art:** festgelegt · **Entscheider:** Nutzer (gemeinsamer Gegenreview 1 zu .281, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (GR1, S3-A)
- **Inhalt/Grund:** S3-A: Zunächst S1/S2 beobachten; keine Nahkampfbindung, kein Abfangen und keine Gelegenheitsangriffe im Korrekturpatch. Spätere gesondert entschiedene Schutzrollen bleiben erhalten; keine dauerhafte Verwerfung dieser Forschung. Bestätigte Entscheidung für den Korrekturpatch nach .281; keine Produkt-, Budget- oder Spielfreigabe. In .282 als Erhalt geprüft (Produkt c31c7847, Abnahme .282); natürliche Abnahme und GPT-Diffreview ausstehend.
- **Siehe:** [KAMPF-09](#kampf-09), [KAMPF-19](#kampf-19), [PARTY-05](#party-05), [ENT-307](#ent-307), [ENT-370](#ent-370)
- **Belege:** [Bestätigte Nutzerentscheidung S3-A](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6fcf20f64b041893060d10f097b3f44f10c5f305/avereth-engine/docs/BUILD_281_ETAPPEN.md#L1323) · [Abnahme .281 – Entscheidungsbedarf](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md#9-entscheidungsbedarf) · [Abnahme .282 §3 (Stand der Nutzerentscheidungen)](../recherche/AVERETH_282_KONSOLIDIERTE_KORREKTUREN_ABNAHME_UND_INSTALLATION.md#3-stand-der-nutzerentscheidungen)

<a name="ent-372"></a>

### ENT-372 · Bestehende Fluchtregel und Fluchtmalus unverändert lassen

- **Art:** festgelegt · **Entscheider:** Nutzer (gemeinsamer Gegenreview 1 zu .281, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (GR1, S4-A)
- **Inhalt/Grund:** S4-A: Fluchtregel und Fluchtmalus aus dem bestehenden Produkt unverändert; keine gleichzeitige Balanceänderung im Sprint-/Zielwahlpaket. Historische Alternativen sind kein aktueller Auftrag. Bestätigte Entscheidung für den Korrekturpatch nach .281; keine Produkt-, Budget- oder Spielfreigabe. In .282 als Erhalt geprüft (Produkt c31c7847, Abnahme .282); natürliche Abnahme und GPT-Diffreview ausstehend.
- **Siehe:** [KAMPF-02](#kampf-02), [KAMPF-13](#kampf-13), [KAMPF-09](#kampf-09), [ENT-370](#ent-370), [ENT-381](#ent-381)
- **Belege:** [Bestätigte Nutzerentscheidung S4-A](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6fcf20f64b041893060d10f097b3f44f10c5f305/avereth-engine/docs/BUILD_281_ETAPPEN.md#L1323) · [Abnahme .281 – Entscheidungsbedarf](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md#9-entscheidungsbedarf) · [Abnahme .282 §3 (Stand der Nutzerentscheidungen)](../recherche/AVERETH_282_KONSOLIDIERTE_KORREKTUREN_ABNAHME_UND_INSTALLATION.md#3-stand-der-nutzerentscheidungen)

<a name="ent-373"></a>

### ENT-373 · Gleiche Waffenwertetabelle für Spieler und NPCs

- **Art:** festgelegt · **Entscheider:** Nutzer (gemeinsamer Gegenreview 1 zu .281, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (GR1, S6-B)
- **Inhalt/Grund:** S6-B: Bei gleichem Rang, gleicher Qualität und gleichem Waffentyp gilt dieselbe Waffenwertetabelle. Kein künstlich schwächeres Profil nur aufgrund des Trägers. Konkrete bestehende Profilidentität erhalten; gezielte Balancegegenprobe, keine pauschale Neubalance. Bestätigte Entscheidung für den Korrekturpatch nach .281; keine Produkt-, Budget- oder Spielfreigabe. In .282 umgesetzt und technisch abgenommen (Produkt c31c7847, Abnahme .282); natürliche Abnahme und GPT-Diffreview ausstehend.
- **Siehe:** [PROG-03](#prog-03), [PARTY-07](#party-07), [ENT-364](#ent-364)
- **Belege:** [Bestätigte Nutzerentscheidung S6-B](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6fcf20f64b041893060d10f097b3f44f10c5f305/avereth-engine/docs/BUILD_281_ETAPPEN.md#L1323) · [Abnahme .281 – Entscheidungsbedarf](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md#9-entscheidungsbedarf) · [Abnahme .282 §3 (Stand der Nutzerentscheidungen)](../recherche/AVERETH_282_KONSOLIDIERTE_KORREKTUREN_ABNAHME_UND_INSTALLATION.md#3-stand-der-nutzerentscheidungen)

<a name="ent-374"></a>

### ENT-374 · Unspezifizierte Erstwaffe eines Abenteurers rangpassend ausstatten

- **Art:** festgelegt · **Entscheider:** Nutzer (gemeinsamer Gegenreview 1 zu .281, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (GR1, S7-B)
- **Inhalt/Grund:** S7-B: Bei erster Ausstattung gilt eine nicht näher spezifizierte Waffe als rangpassende Standardausrüstung, sofern die Geschichte keine andere tatsächliche Ausrüstung etabliert. Kein Aufwerten bestehender Stücke bei Levelaufstieg, Wiederkehr oder Besitzwechsel. Nur vorhandene freigegebene Ränge. Bestätigte Entscheidung für den Korrekturpatch nach .281; keine Produkt-, Budget- oder Spielfreigabe. In .282 umgesetzt und technisch abgenommen (Produkt c31c7847, Abnahme .282); natürliche Abnahme und GPT-Diffreview ausstehend.
- **Siehe:** [PARTY-07](#party-07), [PROG-03](#prog-03), [ENT-107](#ent-107), [ENT-170](#ent-170), [ENT-364](#ent-364), [ENT-375](#ent-375)
- **Belege:** [Bestätigte Nutzerentscheidung S7-B](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6fcf20f64b041893060d10f097b3f44f10c5f305/avereth-engine/docs/BUILD_281_ETAPPEN.md#L1323) · [Abnahme .281 – Entscheidungsbedarf](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md#9-entscheidungsbedarf) · [Abnahme .282 §3 (Stand der Nutzerentscheidungen)](../recherche/AVERETH_282_KONSOLIDIERTE_KORREKTUREN_ABNAHME_UND_INSTALLATION.md#3-stand-der-nutzerentscheidungen)

<a name="ent-375"></a>

### ENT-375 · Auch ehemalige Abenteurer bei Erstausstattung rangpassend ausstatten

- **Art:** festgelegt · **Entscheider:** Nutzer (gemeinsamer Gegenreview 1 zu .281, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (GR1, S8-A)
- **Inhalt/Grund:** S8-A: Kein Ausschluss von rangpassender Erstausstattung allein wegen ehemaligen Berufs. Konkret etablierte abweichende Ausrüstung bleibt maßgeblich; kein automatisches späteres Aufwerten und keine neue D+-Freigabe. Präzisiert ENT-107/170, ohne diese für konkrete arme oder anders ausgestattete Personen aufzuheben. Bestätigte Entscheidung für den Korrekturpatch nach .281; keine Produkt-, Budget- oder Spielfreigabe. In .282 umgesetzt und technisch abgenommen (Produkt c31c7847, Abnahme .282); natürliche Abnahme und GPT-Diffreview ausstehend.
- **Siehe:** [PARTY-07](#party-07), [ENT-107](#ent-107), [ENT-170](#ent-170), [ENT-374](#ent-374)
- **Belege:** [Bestätigte Nutzerentscheidung S8-A](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6fcf20f64b041893060d10f097b3f44f10c5f305/avereth-engine/docs/BUILD_281_ETAPPEN.md#L1323) · [Abnahme .281 – Entscheidungsbedarf](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md#9-entscheidungsbedarf) · [Abnahme .282 §3 (Stand der Nutzerentscheidungen)](../recherche/AVERETH_282_KONSOLIDIERTE_KORREKTUREN_ABNAHME_UND_INSTALLATION.md#3-stand-der-nutzerentscheidungen)

<a name="ent-376"></a>

### ENT-376 · Händlerangebote je Begegnung verbindlich halten

- **Art:** festgelegt · **Entscheider:** Nutzer (gemeinsamer Gegenreview 1 zu .281, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (GR1, S13-B)
- **Inhalt/Grund:** S13-B: Während derselben Begegnung verbindliches Angebot; bei späterer Begegnung darf der Händler einen neuen Preis anbieten. Kein willkürlicher Preiswechsel im laufenden Gespräch, kein festes Zeitlimit, keine automatische Preis-/Lagerwirtschaft. Konkrete Annahmen, Restmengen und ausdrückliche Preisgrenzen schützen. Keine weitergehende Preistransparenz- oder Engine-Shop-Entscheidung. Bestätigte Entscheidung für den Korrekturpatch nach .281; keine Produkt-, Budget- oder Spielfreigabe. In .282 umgesetzt und technisch abgenommen (Produkt c31c7847, Abnahme .282); natürliche Abnahme und GPT-Diffreview ausstehend. GPT-282-03/ENT-383: Persönlichkeitsentwicklung oder eine dadurch neu nutzbare soziale Spanne ist keine neue Händlerbegegnung. S13 und echte ausgehandelte Preisänderungen erhalten. Fortschreibung 11.12.2026: Im Experimentstand (`experiment/287-architecture-simplification` ab `f15fd527`, empfohlener Stand N8 `b7dc9559`) durch ENT-429 (D2) ersetzt: Händler dürfen Angebot und Preis ändern, geschützt ist nur der angenommene Kauf; „PRICE STANDS“ ist dort entfernt. Im regulären Stand A0 `851f6278` gilt S13-B unverändert.
- **Siehe:** [HANDEL-04](#handel-04), [HANDEL-05](#handel-05), [ENT-354](#ent-354), [ENT-360](#ent-360), [ENT-361](#ent-361), [ENT-383](#ent-383), [ENT-429](#ent-429)
- **Belege:** [Bestätigte Nutzerentscheidung S13-B](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6fcf20f64b041893060d10f097b3f44f10c5f305/avereth-engine/docs/BUILD_281_ETAPPEN.md#L1323) · [Abnahme .281 – Entscheidungsbedarf](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md#9-entscheidungsbedarf) · [Bestätigte Nutzerentscheidungen E1–E3 und GPT-282-01–04 (01.12.2026)](../recherche/AVERETH_282_KONSOLIDIERTER_RESTABGLEICH_UND_PATCHPLAN.md#bestaetigte-nutzerentscheidungen-282) · [Abnahme .282 §3 (Stand der Nutzerentscheidungen)](../recherche/AVERETH_282_KONSOLIDIERTE_KORREKTUREN_ABNAHME_UND_INSTALLATION.md#3-stand-der-nutzerentscheidungen) · [Nutzerentscheidungen D1–D7](../recherche/AVERETH_NUTZERTEST_D1_D7_ENTSCHEIDUNGEN.md)

<a name="ent-377"></a>

### ENT-377 · Geeigneten Anfängerauftrag nur auf dem Startbrett garantieren

- **Art:** festgelegt · **Entscheider:** Nutzer (gemeinsamer Gegenreview 1 zu .281, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (GR1, S14-B)
- **Inhalt/Grund:** S14-B: Auf dem Startbrett einer neuen Kampagne einen geeigneten Anfängerauftrag garantieren; spätere Bretter spiegeln die regionale Auftragslage ohne erzwungenen L1-Auftrag oder PC-Skalierung. D1a, vorhandene Brettregeln und Einstiegsschutz gemeinsam prüfen; keine zusätzliche Modellanfrage oder Dauerquote. Bestätigte Entscheidung für den Korrekturpatch nach .281; keine Produkt-, Budget- oder Spielfreigabe. In .282 umgesetzt und technisch abgenommen (Produkt c31c7847, Abnahme .282); natürliche Abnahme und GPT-Diffreview ausstehend. GPT-282-04/ENT-384: tatsächliches gültiges Einsteigerangebot auch bei ungeeigneter Generatorantwort sicherstellen; bloße Ablehnung ist keine Garantie.
- **Siehe:** [QUEST-05](#quest-05), [QUEST-08](#quest-08), [ENT-73](#ent-73), [ENT-117](#ent-117), [ENT-384](#ent-384)
- **Belege:** [Bestätigte Nutzerentscheidung S14-B](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/6fcf20f64b041893060d10f097b3f44f10c5f305/avereth-engine/docs/BUILD_281_ETAPPEN.md#L1323) · [Abnahme .281 – Entscheidungsbedarf](../recherche/AVERETH_281_KONSOLIDIERUNG_ABNAHME_UND_INSTALLATION.md#9-entscheidungsbedarf) · [Bestätigte Nutzerentscheidungen E1–E3 und GPT-282-01–04 (01.12.2026)](../recherche/AVERETH_282_KONSOLIDIERTER_RESTABGLEICH_UND_PATCHPLAN.md#bestaetigte-nutzerentscheidungen-282) · [Abnahme .282 §3 (Stand der Nutzerentscheidungen)](../recherche/AVERETH_282_KONSOLIDIERTE_KORREKTUREN_ABNAHME_UND_INSTALLATION.md#3-stand-der-nutzerentscheidungen)

<a name="ent-378"></a>

### ENT-378 · Mehrere Namensvettern explizit durch distinct_from ausschließen

- **Art:** festgelegt · **Entscheider:** Nutzer (Gegenreview des .282-Patchplans, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (E1-B)
- **Inhalt/Grund:** E1-B: `distinct_from` darf mehrere konkrete IDs tragen. Eine wirklich neue gleichnamige Person wird nur angelegt, wenn alle plausiblen gleichnamigen bekannten Kandidaten durch belegte Abgrenzung ausgeschlossen sind; sonst Mehrdeutigkeit erhalten und alle Kandidaten in der Korrektur benennen. Einzel-ID bleibt für einen Treffer geeignet; keine allgemeine Neulingserklärung, keine automatische dritte Person und kein Namenswissen aus Identitätsauflösung. Verbindliche Präzisierung für .282; In .282 umgesetzt und technisch abgenommen (Produkt c31c7847, Abnahme .282); natürliche Abnahme und GPT-Diffreview ausstehend. Die Dokumentationsentscheidung ist keine Spiel- oder Budgetfreigabe.
- **Siehe:** [NPC-02](#npc-02), [TECH-24](#tech-24), [ENT-323](#ent-323), [ENT-333](#ent-333), [ENT-314](#ent-314)
- **Belege:** [Bestätigte Nutzerentscheidung E1-B](../recherche/AVERETH_282_KONSOLIDIERTER_RESTABGLEICH_UND_PATCHPLAN.md#bestaetigte-nutzerentscheidungen-282) · [Ursprünglicher Restabgleich und Entscheidungsvorlage](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/aa6f262419f7b5e0e2b759e746b1cf06260190af/recherche/AVERETH_282_KONSOLIDIERTER_RESTABGLEICH_UND_PATCHPLAN.md#5-noch-erforderliche-nutzerentscheidungen) · [Abnahme .282 §3 (Stand der Nutzerentscheidungen)](../recherche/AVERETH_282_KONSOLIDIERTE_KORREKTUREN_ABNAHME_UND_INSTALLATION.md#3-stand-der-nutzerentscheidungen)

<a name="ent-379"></a>

### ENT-379 · Gleichnamige Gegenstände und Geschenke anhand vorhandener Belege unterscheiden

- **Art:** festgelegt · **Entscheider:** Nutzer (Gegenreview des .282-Patchplans, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (E2-A mit GPT-Präzisierung)
- **Inhalt/Grund:** E2-A mit GPT-Präzisierung: Kein neues Herkunftsfeld. Bei Personen und Orten braucht ein weiteres gleichnamiges Stück eine tatsächlich getrennte belegte Quelle/Identität oder tatsächlich zusätzlich erworbene/gezeigte Mehrmenge; unterschiedliche Behälterworte, bloßes Wiederbeschreiben, fehlender object.move oder eine erhöhte gemeldete Menge allein beweisen keinen neuen Bestand. Vorhandene konkrete Stücke, gültige Mehrmengen und getrennte Herkunft erhalten. Eine freiwillige eigenständig belegte Geschenkübergabe bleibt auch während eines unabhängigen TAKE möglich; sie wird nicht als dessen Erwerb oder bedingte USE-Ermächtigung behandelt. TAKE, Fund, Bindung und GIVE anhand tatsächlicher Autorität und Quelle trennen; keine zweite Gegenstandsbank und kein pauschales Namensverbot. Verbindliche Präzisierung für .282; In .282 umgesetzt und technisch abgenommen (Produkt c31c7847, Abnahme .282); natürliche Abnahme und GPT-Diffreview ausstehend. Die Dokumentationsentscheidung ist keine Spiel- oder Budgetfreigabe.
- **Siehe:** [TECH-24](#tech-24), [MON-03](#mon-03), [ENT-333](#ent-333), [ENT-358](#ent-358), [ENT-363](#ent-363), [ENT-365](#ent-365)
- **Belege:** [Bestätigte Nutzerentscheidung E2-A mit GPT-Präzisierung](../recherche/AVERETH_282_KONSOLIDIERTER_RESTABGLEICH_UND_PATCHPLAN.md#bestaetigte-nutzerentscheidungen-282) · [Ursprünglicher Restabgleich und Entscheidungsvorlage](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/aa6f262419f7b5e0e2b759e746b1cf06260190af/recherche/AVERETH_282_KONSOLIDIERTER_RESTABGLEICH_UND_PATCHPLAN.md#5-noch-erforderliche-nutzerentscheidungen) · [Abnahme .282 §3 (Stand der Nutzerentscheidungen)](../recherche/AVERETH_282_KONSOLIDIERTE_KORREKTUREN_ABNAHME_UND_INSTALLATION.md#3-stand-der-nutzerentscheidungen)

<a name="ent-380"></a>

### ENT-380 · Startstadt einmalig kompakt vorstellen

- **Art:** festgelegt · **Entscheider:** Nutzer (Gegenreview des .282-Patchplans, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (E3-C)
- **Inhalt/Grund:** E3-C: Im ersten erzählenden Zug einer neuen Kampagne die Eigenart der Startstadt kompakt mit Spezialität, Wahrzeichen und Brauch zeigen, ohne falsche Erstbesuchsbehauptung und ohne neuen Besuchszähler; danach reguläre Kurzform bei Wiederkehr von außen. Lorebook #47–49 nur bei direktem Widerspruch angleichen. Keine zusätzlichen Pflichtfelder oder NPC-/Waren-/Questbuchungen, keine weiteren Siedlungsinhalte beauftragt. Verbindliche Präzisierung für .282; In .282 umgesetzt und technisch abgenommen (Produkt c31c7847, Abnahme .282); natürliche Abnahme und GPT-Diffreview ausstehend. Die Dokumentationsentscheidung ist keine Spiel- oder Budgetfreigabe.
- **Siehe:** [WELT-25](#welt-25), [ENT-155](#ent-155), [ENT-200](#ent-200), [ENT-221](#ent-221), [ENT-290](#ent-290)
- **Belege:** [Bestätigte Nutzerentscheidung E3-C](../recherche/AVERETH_282_KONSOLIDIERTER_RESTABGLEICH_UND_PATCHPLAN.md#bestaetigte-nutzerentscheidungen-282) · [Ursprünglicher Restabgleich und Entscheidungsvorlage](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/aa6f262419f7b5e0e2b759e746b1cf06260190af/recherche/AVERETH_282_KONSOLIDIERTER_RESTABGLEICH_UND_PATCHPLAN.md#5-noch-erforderliche-nutzerentscheidungen) · [Abnahme .282 §3 (Stand der Nutzerentscheidungen)](../recherche/AVERETH_282_KONSOLIDIERTE_KORREKTUREN_ABNAHME_UND_INSTALLATION.md#3-stand-der-nutzerentscheidungen)

<a name="ent-381"></a>

### ENT-381 · Sprint in vorhandener Solo- und Gruppenkampfgeometrie

- **Art:** festgelegt · **Entscheider:** Nutzer (Gegenreview des .282-Patchplans, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (GPT-282-01)
- **Inhalt/Grund:** GPT-282-01: S2-C gilt auch im Solokampf. Sowohl die bestehenden relativen Distanzbänder als auch die Partylinie unterstützen zwei legale Bandschritte als ausschließliche Ganzzugaktion; Legalität beider Schritte vor Buchung sicherstellen, keine ungewollte Teilbewegung oder Flucht, keine Angriffe oder weiteren Aktionen. Keine vorgezogene Vereinheitlichung der Geometrie; falls der vorhandene Rahmen nicht ausreicht, Umfang gesondert klären. Verbindliche Präzisierung für .282; In .282 umgesetzt und technisch abgenommen (Produkt c31c7847, Abnahme .282); natürliche Abnahme und GPT-Diffreview ausstehend. Die Dokumentationsentscheidung ist keine Spiel- oder Budgetfreigabe.
- **Siehe:** [KAMPF-01](#kampf-01), [KAMPF-09](#kampf-09), [KAMPF-10](#kampf-10), [ENT-370](#ent-370), [ENT-307](#ent-307), [ENT-372](#ent-372)
- **Belege:** [Bestätigte Nutzerentscheidung GPT-282-01](../recherche/AVERETH_282_KONSOLIDIERTER_RESTABGLEICH_UND_PATCHPLAN.md#bestaetigte-nutzerentscheidungen-282) · [Ursprünglicher Restabgleich und Entscheidungsvorlage](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/aa6f262419f7b5e0e2b759e746b1cf06260190af/recherche/AVERETH_282_KONSOLIDIERTER_RESTABGLEICH_UND_PATCHPLAN.md#5-noch-erforderliche-nutzerentscheidungen) · [Abnahme .282 §3 (Stand der Nutzerentscheidungen)](../recherche/AVERETH_282_KONSOLIDIERTE_KORREKTUREN_ABNAHME_UND_INSTALLATION.md#3-stand-der-nutzerentscheidungen)

<a name="ent-382"></a>

### ENT-382 · Taktisch intelligente Kreaturen in der Zielwahl berücksichtigen

- **Art:** festgelegt · **Entscheider:** Nutzer (Gegenreview des .282-Patchplans, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (GPT-282-02)
- **Inhalt/Grund:** GPT-282-02: S1-B darf nicht allein von fixed.sapient abhängen, da es bei Kreaturen in .281 pauschal false ist. Geeignete bestehende Kampf-/Profilmerkmale müssen auch taktisch intelligente Kreaturen wie den Goblin Chief erfassen, während instinktive Tiere erreichbare Ziele bevorzugen. Kein verpflichtendes Verfolgen jedes Fernkämpfers, keine neue Aggrotabelle, keine Vorwegnahme der späteren Sapienz-/Lore- oder Gewaltarchitektur; taktische Entscheidung getrennt von Volk/Sapienz und Gewaltberechtigung. Verbindliche Präzisierung für .282; In .282 umgesetzt und technisch abgenommen (Produkt c31c7847, Abnahme .282); natürliche Abnahme und GPT-Diffreview ausstehend. Die Dokumentationsentscheidung ist keine Spiel- oder Budgetfreigabe.
- **Siehe:** [KAMPF-09](#kampf-09), [KAMPF-10](#kampf-10), [MON-01](#mon-01), [ENT-369](#ent-369), [ENT-273](#ent-273), [ENT-300](#ent-300), [ENT-307](#ent-307)
- **Belege:** [Bestätigte Nutzerentscheidung GPT-282-02](../recherche/AVERETH_282_KONSOLIDIERTER_RESTABGLEICH_UND_PATCHPLAN.md#bestaetigte-nutzerentscheidungen-282) · [Ursprünglicher Restabgleich und Entscheidungsvorlage](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/aa6f262419f7b5e0e2b759e746b1cf06260190af/recherche/AVERETH_282_KONSOLIDIERTER_RESTABGLEICH_UND_PATCHPLAN.md#5-noch-erforderliche-nutzerentscheidungen) · [Abnahme .282 §3 (Stand der Nutzerentscheidungen)](../recherche/AVERETH_282_KONSOLIDIERTE_KORREKTUREN_ABNAHME_UND_INSTALLATION.md#3-stand-der-nutzerentscheidungen)

<a name="ent-383"></a>

### ENT-383 · Persönlichkeitsentwicklung von Händlerbegegnung trennen

- **Art:** festgelegt · **Entscheider:** Nutzer (Gegenreview des .282-Patchplans, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (GPT-282-03)
- **Inhalt/Grund:** GPT-282-03: Eine bedeutsame spätere gemeinsame Erfahrung kann bei durchgehender Anwesenheit gemäß S10 einen Persönlichkeitsanker ermöglichen, aber ein gewöhnlicher Routinekampf, Zeitablauf oder bloßer Ereignistyp garantiert keinen dauerhaften Anker. D3/D13 und tatsächlicher Gewohnheitsbeleg bleiben. Eine neue Entwicklungsmöglichkeit darf nicht zugleich eine neue Händlerbegegnung oder willkürliche Neubepreisung gemäß S13 auslösen. Vorhandene Daten und klare getrennte fachliche Lesarten nutzen; keine zweite Gedächtnis- oder Händlerzeitbank. Verbindliche Präzisierung für .282; In .282 umgesetzt und technisch abgenommen (Produkt c31c7847, Abnahme .282); natürliche Abnahme und GPT-Diffreview ausstehend. Die Dokumentationsentscheidung ist keine Spiel- oder Budgetfreigabe. Fortschreibung 11.12.2026: Der Teil „keine willkürliche Neubepreisung gemäß S13“ ist im Experimentstand durch ENT-429 (D2) geändert; eine Neubepreisung ist dort erlaubt. Der Persönlichkeitsteil bleibt: Eine Entwicklungsmöglichkeit löst keine neue Händlerbegegnung aus. Im regulären Stand A0 `851f6278` unverändert.
- **Siehe:** [NPC-03](#npc-03), [NPC-15](#npc-15), [HANDEL-04](#handel-04), [HANDEL-05](#handel-05), [ENT-89](#ent-89), [ENT-136](#ent-136), [ENT-376](#ent-376), [ENT-429](#ent-429)
- **Belege:** [Bestätigte Nutzerentscheidung GPT-282-03](../recherche/AVERETH_282_KONSOLIDIERTER_RESTABGLEICH_UND_PATCHPLAN.md#bestaetigte-nutzerentscheidungen-282) · [Ursprünglicher Restabgleich und Entscheidungsvorlage](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/aa6f262419f7b5e0e2b759e746b1cf06260190af/recherche/AVERETH_282_KONSOLIDIERTER_RESTABGLEICH_UND_PATCHPLAN.md#5-noch-erforderliche-nutzerentscheidungen) · [Abnahme .282 §3 (Stand der Nutzerentscheidungen)](../recherche/AVERETH_282_KONSOLIDIERTE_KORREKTUREN_ABNAHME_UND_INSTALLATION.md#3-stand-der-nutzerentscheidungen) · [Nutzerentscheidungen D1–D7](../recherche/AVERETH_NUTZERTEST_D1_D7_ENTSCHEIDUNGEN.md)

<a name="ent-384"></a>

### ENT-384 · Startbrettgarantie durch tatsächlich gültigen Ersatzpfad absichern

- **Art:** festgelegt · **Entscheider:** Nutzer (Gegenreview des .282-Patchplans, 01.12.2026) · **Gültigkeit:** gilt · **Seit:** 01.12.2026 (GPT-282-04)
- **Inhalt/Grund:** GPT-282-04: S14-B verlangt einen tatsächlich geeigneten Anfängerauftrag auf dem ersten Brett einer neuen Kampagne, nicht bloß die Ablehnung eines ungeeigneten Bretts. Fehlendes oder ungültiges Einsteigerangebot über gültige vorhandene Ersatzmöglichkeiten bzw. einen eng begrenzten, regelkonformen Ersatzpfad absichern; auch wenn Generatorantwort und fallback_hunt keinen geeigneten Anfängerauftrag enthalten. Bestehende Habitat-, Konflikt-, Brett- und Wissensprüfung erhalten, keine zusätzlichen regulären Modellaufrufe und keine Änderung späterer Bretter. Kann die Garantie mit dem vorhandenen Rahmen nicht erfüllt werden, die konkrete Grenze statt fingierter Erfüllung offenlegen und vor größerer Architekturänderung gesondert entscheiden. Verbindliche Präzisierung für .282; In .282 umgesetzt und technisch abgenommen (Produkt c31c7847, Abnahme .282); natürliche Abnahme und GPT-Diffreview ausstehend. Die Dokumentationsentscheidung ist keine Spiel- oder Budgetfreigabe.
- **Siehe:** [QUEST-05](#quest-05), [QUEST-08](#quest-08), [ENT-73](#ent-73), [ENT-117](#ent-117), [ENT-377](#ent-377)
- **Belege:** [Bestätigte Nutzerentscheidung GPT-282-04](../recherche/AVERETH_282_KONSOLIDIERTER_RESTABGLEICH_UND_PATCHPLAN.md#bestaetigte-nutzerentscheidungen-282) · [Ursprünglicher Restabgleich und Entscheidungsvorlage](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/aa6f262419f7b5e0e2b759e746b1cf06260190af/recherche/AVERETH_282_KONSOLIDIERTER_RESTABGLEICH_UND_PATCHPLAN.md#5-noch-erforderliche-nutzerentscheidungen) · [Abnahme .282 §3 (Stand der Nutzerentscheidungen)](../recherche/AVERETH_282_KONSOLIDIERTE_KORREKTUREN_ABNAHME_UND_INSTALLATION.md#3-stand-der-nutzerentscheidungen)

<a name="ent-385"></a>

### ENT-385 · Generische Nebenorte auch bei erneuter Ankunft rotieren

- **Art:** festgelegt · **Entscheider:** Nutzer (Gegenreview des Fachplans IMM, 02.12.2026) · **Gültigkeit:** gilt · **Seit:** 02.12.2026 (IMM, O1-B)
- **Inhalt/Grund:** O1-B: Generische Motive für Wege, Wälder, Dörfer, Tavernen, Läden und weitere Nebenorte dürfen auch beim Wiederbesuch desselben Ortes wechseln; Rotation nur bei tatsächlich bestätigter neuer Ankunft/Szene, nicht je Nachricht oder HUD-Aktualisierung. Tageszeitvariante derselben Motivfamilie, stabile individuelle Zuordnungen, feste Lore-Städte, stabile Fallbacks bekannter Hauptorte und feste bzw. wurzelgebundene Dungeonbilder bleiben erhalten. Keine neue Weltwahrheit. Bestätigte Planungsrichtung für IMM nach .282; keine Produktimplementierung, technische Abnahme oder Spiel-/Budgetfreigabe durch diesen Dokumentationsstand.
- **Siehe:** [UI-19](#ui-19), [UI-I7](#ui-i7), [ENT-386](#ent-386), [ENT-389](#ent-389), [ENT-390](#ent-390)
- **Belege:** [Bestätigte Nutzerentscheidung O1-B](../recherche/AVERETH_FACHPLAN_IMM_AUDIOVISUELLE_ATMOSPHAERE.md#bestaetigte-nutzerentscheidungen-imm) · [Ursprünglicher Fachplan und Entscheidungsvorlage](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/a4134364e176664670a3f7067dd0b35b0adedb54/recherche/AVERETH_FACHPLAN_IMM_AUDIOVISUELLE_ATMOSPHAERE.md#12-offene-nutzerentscheidungen)

<a name="ent-386"></a>

### ENT-386 · Erzählte Siedlungen aus Dorf- und Kleinstadtmotiven darstellen

- **Art:** festgelegt · **Entscheider:** Nutzer (Gegenreview des Fachplans IMM, 02.12.2026) · **Gültigkeit:** gilt · **Seit:** 02.12.2026 (IMM, O2-B)
- **Inhalt/Grund:** O2-B: Erzählte Siedlungen nutzen gemeinsam die generischen village- und town-Pools (drei Familien im IST). Auswahl nach O1-B. Rein kosmetisch, keine Änderung der tatsächlichen Größe, Weltmechanik oder festen Lore-Städte; keine Ableitung einer mechanischen Siedlungsgröße aus dem Namen. Bestätigte Planungsrichtung für IMM nach .282; keine Produktimplementierung, technische Abnahme oder Spiel-/Budgetfreigabe durch diesen Dokumentationsstand.
- **Siehe:** [UI-19](#ui-19), [ENT-385](#ent-385)
- **Belege:** [Bestätigte Nutzerentscheidung O2-B](../recherche/AVERETH_FACHPLAN_IMM_AUDIOVISUELLE_ATMOSPHAERE.md#bestaetigte-nutzerentscheidungen-imm) · [Ursprünglicher Fachplan und Entscheidungsvorlage](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/a4134364e176664670a3f7067dd0b35b0adedb54/recherche/AVERETH_FACHPLAN_IMM_AUDIOVISUELLE_ATMOSPHAERE.md#12-offene-nutzerentscheidungen)

<a name="ent-387"></a>

### ENT-387 · Kompakte aufklappbare schwarz-goldene Audioleiste unter der Statusleiste

- **Art:** festgelegt · **Entscheider:** Nutzer (Gegenreview des Fachplans IMM, 02.12.2026) · **Gültigkeit:** gilt · **Seit:** 02.12.2026 (IMM, O3-A)
- **Inhalt/Grund:** O3-A: Eine eigenständige einzeilige, aufklappbare Leiste als Geschwister unter der Avereth-Statusleiste, nach Vorlage IMM10 und vorhandenen UI-Tokens. Ausgeklappt beide Kanäle mit unabhängigen Lautstärken, Stummschaltung, Sperren, Titelwahl/Titelwechsel und Automatik. Vollständig abschaltbar; keine Verdrängung der Eingabe oder neue TTS-Funktion. Persönliche Einstellungen lokal. Bestätigte Planungsrichtung für IMM nach .282; keine Produktimplementierung, technische Abnahme oder Spiel-/Budgetfreigabe durch diesen Dokumentationsstand.
- **Siehe:** [UI-I7](#ui-i7), [UI-19](#ui-19), [ENT-391](#ent-391)
- **Belege:** [Bestätigte Nutzerentscheidung O3-A](../recherche/AVERETH_FACHPLAN_IMM_AUDIOVISUELLE_ATMOSPHAERE.md#bestaetigte-nutzerentscheidungen-imm) · [Ursprünglicher Fachplan und Entscheidungsvorlage](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/a4134364e176664670a3f7067dd0b35b0adedb54/recherche/AVERETH_FACHPLAN_IMM_AUDIOVISUELLE_ATMOSPHAERE.md#12-offene-nutzerentscheidungen)

<a name="ent-388"></a>

### ENT-388 · Lagerfeuer und Regen bei tatsächlich belegter Situation automatisch hören

- **Art:** festgelegt · **Entscheider:** Nutzer (Gegenreview des Fachplans IMM, 02.12.2026) · **Gültigkeit:** gilt · **Seit:** 02.12.2026 (IMM, O4-B)
- **Inhalt/Grund:** O4-B: Automatik für Lagerfeuer und Regen nur aus sichtbarem, aktuellem und hinreichend belegtem Ortsmerkmal bzw. Wetterfakt; eine Rast allein, verborgenes/erloschenes Feuer oder negiertes/veraltetes Wetter genügen nicht. Eng begrenzte kosmetische Zuordnung vorhandener strukturierter Daten erlaubt, keine Suche in Erzählprosa, kein neues Wetter-/Lagersystem. Ohne Beleg normale Umgebung, manuelle Wahl bleibt. Bestätigte Planungsrichtung für IMM nach .282; keine Produktimplementierung, technische Abnahme oder Spiel-/Budgetfreigabe durch diesen Dokumentationsstand.
- **Siehe:** [UI-I7](#ui-i7)
- **Belege:** [Bestätigte Nutzerentscheidung O4-B](../recherche/AVERETH_FACHPLAN_IMM_AUDIOVISUELLE_ATMOSPHAERE.md#bestaetigte-nutzerentscheidungen-imm) · [Ursprünglicher Fachplan und Entscheidungsvorlage](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/a4134364e176664670a3f7067dd0b35b0adedb54/recherche/AVERETH_FACHPLAN_IMM_AUDIOVISUELLE_ATMOSPHAERE.md#12-offene-nutzerentscheidungen)

<a name="ent-389"></a>

### ENT-389 · Revisionsstabile Motivrotation aus bestätigten Szenen und Reiseabschnitten

- **Art:** festgelegt · **Entscheider:** Nutzer (Gegenreview des Fachplans IMM, 02.12.2026) · **Gültigkeit:** gilt · **Seit:** 02.12.2026 (IMM, GPT-IMM-01)
- **Inhalt/Grund:** GPT-IMM-01: Rotation auf tatsächliche bestätigte neue Ankunft oder Reiseetappe gründen, auch bei gleicher Reichs-ID und gleicher Ortsbezeichnung, sofern der gebuchte Etappenwechsel unterscheidbar ist. Kein künstliches Zwischenbild bei vollständig in einem Zug abgeschlossener Reise. Fortschaltung je wirksamem Pool statt globaler Ortswechselzahl; mit mindestens zwei verfügbaren verschiedenen Motiven keine Wiederholung beim nächsten Auftreten desselben Pools, auch nach einer Zwischenkategorie. Tageszeit, Reload und Revisionen derselben Szene reproduzierbar; nur kosmetische Ableitung/Memo, keine neuen Events oder Zustandsdaten. Bestätigte Planungsrichtung für IMM nach .282; keine Produktimplementierung, technische Abnahme oder Spiel-/Budgetfreigabe durch diesen Dokumentationsstand.
- **Siehe:** [UI-19](#ui-19), [ENT-385](#ent-385)
- **Belege:** [Bestätigte Nutzerentscheidung GPT-IMM-01](../recherche/AVERETH_FACHPLAN_IMM_AUDIOVISUELLE_ATMOSPHAERE.md#bestaetigte-nutzerentscheidungen-imm) · [Ursprünglicher Fachplan und Entscheidungsvorlage](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/a4134364e176664670a3f7067dd0b35b0adedb54/recherche/AVERETH_FACHPLAN_IMM_AUDIOVISUELLE_ATMOSPHAERE.md#12-offene-nutzerentscheidungen)

<a name="ent-390"></a>

### ENT-390 · Bücherladen-, Friedhofs- und Moormotive kosmetisch automatisch erschließen

- **Art:** festgelegt · **Entscheider:** Nutzer (Gegenreview des Fachplans IMM, 02.12.2026) · **Gültigkeit:** gilt · **Seit:** 02.12.2026 (IMM, GPT-IMM-02)
- **Inhalt/Grund:** GPT-IMM-02: Die vorhandenen Bildpools für Bücherläden, Friedhöfe und Moore bei hinreichend eindeutigem bestätigtem Ort automatisch erreichbar machen. Vorrang für vorhandene Ortsart, Tags, Gewerbe und Kopfnomen; nur eng begrenzte eindeutige kosmetische Namen/Begriffe ergänzen, nicht die Erzählprosa durchsuchen. Keine Änderung der Weltklassifikation, mechanischen Regeln oder PULSE; bei Mehrdeutigkeit bestehender Fallback/manuelle Zuordnung. Bestätigte Planungsrichtung für IMM nach .282; keine Produktimplementierung, technische Abnahme oder Spiel-/Budgetfreigabe durch diesen Dokumentationsstand.
- **Siehe:** [UI-19](#ui-19), [ENT-385](#ent-385)
- **Belege:** [Bestätigte Nutzerentscheidung GPT-IMM-02](../recherche/AVERETH_FACHPLAN_IMM_AUDIOVISUELLE_ATMOSPHAERE.md#bestaetigte-nutzerentscheidungen-imm) · [Ursprünglicher Fachplan und Entscheidungsvorlage](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/a4134364e176664670a3f7067dd0b35b0adedb54/recherche/AVERETH_FACHPLAN_IMM_AUDIOVISUELLE_ATMOSPHAERE.md#12-offene-nutzerentscheidungen)

<a name="ent-391"></a>

### ENT-391 · Veraltete Medienladevorgänge und Audiowechsel sicher entwerten

- **Art:** festgelegt · **Entscheider:** Nutzer (Gegenreview des Fachplans IMM, 02.12.2026) · **Gültigkeit:** gilt · **Seit:** 02.12.2026 (IMM, GPT-IMM-03)
- **Inhalt/Grund:** GPT-IMM-03: Asynchrone Medienoperationen pro aktiver Kampagne, Chat, Auswahl und Audiokanal gegen aktuelle Gültigkeit absichern. Bei Chatwechsel, Swipe, Revision, neuer Auswahl, Sperre/Stumm oder Abschalten veraltete Ladevorgänge, play()-Fortsetzungen, Timer und Überblendungen wirksam entwerten. Kein verspäteter Titel im falschen Chat, keine Reaktivierung abgeschalteter Kanäle und keine Beeinträchtigung aktueller Wiedergabe durch alte Operationen. Fehler bleiben kosmetisch. Bestätigte Planungsrichtung für IMM nach .282; keine Produktimplementierung, technische Abnahme oder Spiel-/Budgetfreigabe durch diesen Dokumentationsstand.
- **Siehe:** [UI-I7](#ui-i7), [ENT-387](#ent-387), [ENT-392](#ent-392)
- **Belege:** [Bestätigte Nutzerentscheidung GPT-IMM-03](../recherche/AVERETH_FACHPLAN_IMM_AUDIOVISUELLE_ATMOSPHAERE.md#bestaetigte-nutzerentscheidungen-imm) · [Ursprünglicher Fachplan und Entscheidungsvorlage](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/a4134364e176664670a3f7067dd0b35b0adedb54/recherche/AVERETH_FACHPLAN_IMM_AUDIOVISUELLE_ATMOSPHAERE.md#12-offene-nutzerentscheidungen)

<a name="ent-392"></a>

### ENT-392 · Dynamic-Audio-Konflikte auch während laufender Wiedergabe erkennen

- **Art:** festgelegt · **Entscheider:** Nutzer (Gegenreview des Fachplans IMM, 02.12.2026) · **Gültigkeit:** gilt · **Seit:** 02.12.2026 (IMM, GPT-IMM-04)
- **Inhalt/Grund:** GPT-IMM-04: SillyTavern Dynamic Audio nicht nur beim Start, Chatwechsel oder Titelwechsel, sondern auch bei Aktivierung/Deaktivierung während laufender eigener Wiedergabe erkennen; vorhandene Ereignisse nutzen, sonst schlanke lokale Prüfung ohne zusätzliche Modell-/Netzanfragen. Eigene Wiedergabe bei erkanntem Konflikt pausieren und veraltete Startoperationen entwerten; nach Ende des Konflikts aktuelle Automatik/Benutzereinstellungen beachten. Fremde Erweiterungseinstellungen nicht ändern. Kein Nachweis absoluter Nullüberlappung allein durch statische Planung. Bestätigte Planungsrichtung für IMM nach .282; keine Produktimplementierung, technische Abnahme oder Spiel-/Budgetfreigabe durch diesen Dokumentationsstand.
- **Siehe:** [UI-I7](#ui-i7), [ENT-391](#ent-391)
- **Belege:** [Bestätigte Nutzerentscheidung GPT-IMM-04](../recherche/AVERETH_FACHPLAN_IMM_AUDIOVISUELLE_ATMOSPHAERE.md#bestaetigte-nutzerentscheidungen-imm) · [Ursprünglicher Fachplan und Entscheidungsvorlage](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/a4134364e176664670a3f7067dd0b35b0adedb54/recherche/AVERETH_FACHPLAN_IMM_AUDIOVISUELLE_ATMOSPHAERE.md#12-offene-nutzerentscheidungen)

<a name="ent-393"></a>

### ENT-393 · Lokale Medieninstallation und Entfernung mit Besitznachweis absichern

- **Art:** festgelegt · **Entscheider:** Nutzer (Gegenreview des Fachplans IMM, 02.12.2026) · **Gültigkeit:** gilt · **Seit:** 02.12.2026 (IMM, GPT-IMM-05)
- **Inhalt/Grund:** GPT-IMM-05: Installer kopiert lokale Medien außerhalb des ersetzten Engine-Ordners und führt einen lokalen Installationsnachweis mit tatsächlichem Zielpfad und SHA256 der von ihm angelegten bzw. ausdrücklich ersetzten Dateien, einschließlich OGG-Kopien. Bereits vorhandene identische Dateien werden nicht als eigene Installation vereinnahmt. Bei Konflikten standardmäßig nicht überschreiben; ausdrücklicher Ersatz nur mit Schutz der vorherigen Datei. Entfernen nur nach Vorschau/Bestätigung bei nachweislich eigener unveränderter Datei im richtigen Benutzerordner. Bei geänderten Dateien, fehlendem Nachweis oder unklarem Pfad nichts löschen. Kein Medienupload, keine persönlichen Berichte in Git. Bestätigte Planungsrichtung für IMM nach .282; keine Produktimplementierung, technische Abnahme oder Spiel-/Budgetfreigabe durch diesen Dokumentationsstand.
- **Siehe:** [UI-19](#ui-19), [UI-I7](#ui-i7)
- **Belege:** [Bestätigte Nutzerentscheidung GPT-IMM-05](../recherche/AVERETH_FACHPLAN_IMM_AUDIOVISUELLE_ATMOSPHAERE.md#bestaetigte-nutzerentscheidungen-imm) · [Ursprünglicher Fachplan und Entscheidungsvorlage](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/a4134364e176664670a3f7067dd0b35b0adedb54/recherche/AVERETH_FACHPLAN_IMM_AUDIOVISUELLE_ATMOSPHAERE.md#12-offene-nutzerentscheidungen)

<a name="ent-394"></a>

### ENT-394 · Abnahmestrategie nach Änderungsart mit Testprofilen

- **Art:** festgelegt · **Entscheider:** Nutzer (Auftrag Repository-Konsolidierung, 02.12.2026; technische Ausgestaltung an Claude delegiert) · **Gültigkeit:** gilt · **Seit:** 02.12.2026 (Repository-Konsolidierung)
- **Inhalt/Grund:** Prüfumfang richtet sich nach der Art der Änderung (Dokumentation: Register/Links/Diff; kosmetisch: gezielte UI-Tests; einzelner Fehler: Rot/Grün und betroffene Schutzfälle; größere Mechanik: Core und nötige Integration; Modellvertrag: Vertragsprüfungen und moderne Replays; Fold/Save/Host: Core, Replays, gezielter Host; großer Patch: eine Release-Abnahme am Abschlussstand; Beta: Release plus gesondert freigegebene natürliche Abnahme). Keine Vollsuite nach jeder Korrektur, keine zusätzlichen Vollkampagnen/Replays/Simulationen allein wegen eines neuen Builds, keine umfangreichen Tests nur wegen Versions- oder Dokumentationsänderung. Umgesetzt als Profile quick/current/core/ui/replay/host/release/tools/legacy/all (tools/test_profile.mjs); npm test = aktueller Produktbestand. Reviews risikoorientiert ohne automatische Kaskade. Die Spielstandregel ENT-54 bleibt.
- **Siehe:** [PROZ-02](#proz-02), [ENT-54](#ent-54), [ENT-340](#ent-340)
- **Belege:** [Arbeitsweise, Abnahmestrategie](../01_ARBEITSWEISE_GPT_CODEX.md#abnahmestrategie) · [Konsolidierungsbericht](../recherche/AVERETH_REPOSITORY_KONSOLIDIERUNG_UND_TESTSTRATEGIE.md)

<a name="ent-395"></a>

### ENT-395 · Rollierende aktive Replay-Referenz statt wachsender Abnahmekette

- **Art:** festgelegt · **Entscheider:** Nutzer (Auftrag Repository-Konsolidierung, 02.12.2026; technische Ausgestaltung an Claude delegiert) · **Gültigkeit:** gilt · **Seit:** 02.12.2026 (Repository-Konsolidierung)
- **Inhalt/Grund:** Replays vergleichen gegen eine aktive Referenz (zuerst Produkt .282, 920d1d7b), geschrieben nur aus einem vollständig abgenommenen Stand (--rebase verweigert bei offenen Einträgen). Offene Abweichungen werden am echten Vorzustand eingeordnet (state:mechanical, state:narrative, diagnostic, protocol, structure); zustandswirksame einzeln mit exaktem Fingerabdruck, Protokoll- und Diagnoseabweichungen per begründeter Regel. Die .126-Baseline mit 52 Abnahmelisten und die Modern-Prüfkette bleiben am Commit 920d1d7b für konkreten Bedarf. 293 Modern-Fälle sind als Beobachtungsstand gekennzeichnet, nicht abgenommen.
- **Siehe:** [PROZ-02](#proz-02), [ENT-394](#ent-394)
- **Belege:** [Konsolidierungsbericht](../recherche/AVERETH_REPOSITORY_KONSOLIDIERUNG_UND_TESTSTRATEGIE.md) · [Referenz und Ablauf](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/375a9c03530f62fe013950ba4bcfdc968c41169d/avereth-engine/tests/replay/reference/README.md)

<a name="ent-396"></a>

### ENT-396 · Eine fortlaufend gepflegte Standardkampagne statt neuer Vollkampagne je Build

- **Art:** festgelegt · **Entscheider:** Nutzer (Auftrag Repository-Konsolidierung, 02.12.2026; technische Ausgestaltung an Claude delegiert) · **Gültigkeit:** gilt · **Seit:** 02.12.2026 (Repository-Konsolidierung)
- **Inhalt/Grund:** Der isolierte SillyTavern-Smoke spielt standardmäßig campaign_current (Kampagnenstart, Charakter, Spielzüge, Buchungen, Speichern, Neuladen, Fortsetzung, Edit, Swipe, Regenerate, HUD/Host); Node-Gegenstück tests/v4/campaign_current.test.js. Neue Hostfunktionen erhalten einen kurzen Haken oder einen gezielten Modus. Die 22 historischen Modul-Smokes (standard/failsoft) und die Vollkampagnen 276–278 nur auf ausdrückliche Anforderung. Sandboxschutz unverändert, nie persönliche Daten.
- **Siehe:** [PROZ-02](#proz-02), [ENT-54](#ent-54), [ENT-394](#ent-394)
- **Belege:** [Konsolidierungsbericht](../recherche/AVERETH_REPOSITORY_KONSOLIDIERUNG_UND_TESTSTRATEGIE.md) · [Arbeitsweise, Abnahmestrategie](../01_ARBEITSWEISE_GPT_CODEX.md#abnahmestrategie)

<a name="ent-397"></a>

### ENT-397 · Genau drei dauerhafte Branches; Archiv-Tag vor jeder Branchlöschung

- **Art:** festgelegt · **Entscheider:** Nutzer (Auftrag Repository-Konsolidierung, 02.12.2026; technische Ausgestaltung an Claude delegiert) · **Gültigkeit:** gilt · **Seit:** 02.12.2026 (Repository-Konsolidierung)
- **Inhalt/Grund:** Dauerhaft main, experiment/211-openrouter-helper-single-runner und experiment/211-scene-continuity. Historische Branches werden nach verifiziertem Archiv-Tag archive/heads/<branch> gelöscht, .200 zusätzlich als archive/product-200-frozen; bestehende Tags nie überschreiben, veränderte Branchspitzen nicht löschen, keine Force-Pushes oder Historienumschreibung, keine dauerhaften neuen Entwicklungsbranches. Stand 02.12.2026: lokaler Apply-Lauf erfolgreich abgeschlossen (03:38 MEZ); sieben historische Branches gelöscht, zehn Archiv- und Sicherungstags angelegt. GPT hat alle drei verbleibenden Branches und alle zehn Tag-Ziele direkt auf GitHub bestätigt. Keine weitere Bereinigung beauftragt.
- **Siehe:** [ENT-394](#ent-394)
- **Belege:** [Konsolidierungsbericht](../recherche/AVERETH_REPOSITORY_KONSOLIDIERUNG_UND_TESTSTRATEGIE.md) · [Branchstrategie](../05_BRANCH_HISTORIE_UND_ARCHIVBEWERTUNG.md)

<a name="ent-398"></a>

### ENT-398 · Keine GitHub Actions für Routineprüfungen

- **Art:** festgelegt · **Entscheider:** Nutzer (Auftrag Repository-Konsolidierung, 02.12.2026; technische Ausgestaltung an Claude delegiert) · **Gültigkeit:** gilt · **Seit:** 02.12.2026 (Repository-Konsolidierung)
- **Inhalt/Grund:** Routineprüfungen laufen lokal oder in der Arbeitsumgebung mit den Testprofilen; keine CI-Kapazität für regelmäßige Läufe verbrauchen.
- **Siehe:** [ENT-394](#ent-394)
- **Belege:** [Konsolidierungsbericht](../recherche/AVERETH_REPOSITORY_KONSOLIDIERUNG_UND_TESTSTRATEGIE.md) · [Arbeitsweise, Abnahmestrategie](../01_ARBEITSWEISE_GPT_CODEX.md#abnahmestrategie)

<a name="ent-399"></a>

### ENT-399 · Gasthaus über belegten Wirt nur kosmetisch erkennen

- **Art:** festgelegt · **Entscheider:** Nutzer (Restkorrekturauftrag IMM .283 nach dem GPT-Diffreview, 02.12.2026) · **Gültigkeit:** gilt · **Seit:** 02.12.2026 (IMM-Restkorrektur K3)
- **Inhalt/Grund:** Ein Ort, an dem eine lebende Person mit bestätigter Tätigkeit innkeeper (bzw. innkeep, tavernkeeper, tavernkeep) ist, erhält auch ohne Gasthauswort im Namen die Tavernenatmosphäre (Bild, Musik). Die Erkennung liegt rein kosmetisch im lesenden UI-Pfad (src/ui/model/atmosphere.js, Wortliste im Medienkatalog). Mechanische Gewerbeerkennung (placeTrade), Händlersuche und gemeinsame Content-Wortlisten bleiben unverändert; eine bestätigte andere Funktion des Orts geht vor. Umgesetzt in .283 (e2f1db16); GPT-Gegenreview und manuelle Prüfung A3 offen.
- **Siehe:** [UI-19](#ui-19), [UI-I7](#ui-i7)
- **Belege:** [Abnahmebericht .283, Befund §8.1 und Restkorrektur §12](../recherche/AVERETH_283_IMM_ABNAHME_UND_INSTALLATION.md) · [GPT-Diffreview .283 §4 (Empfehlung)](../recherche/AVERETH_283_IMM_GPT_DIFFREVIEW.md)

<a name="ent-400"></a>

### ENT-400 · Offene Händlersuche erlaubt einen passenden erzählten Ladeneintritt

- **Art:** festgelegt · **Entscheider:** Nutzer (Klarstellung nach dem User24-Gegenreview, 03.12.2026) · **Gültigkeit:** gilt · **Seit:** 03.12.2026 (User24, M61/M62)
- **Inhalt/Grund:** Wer wie in M61 ein Gebäude verlässt und einen Laden zum Verkaufen sucht, bekommt bevorzugt passende Geschäfte beschrieben und kann selbst wählen. Der Narrator darf ihn bei dieser offenen Formulierung auch direkt in einen passenden Laden führen. Der gespeicherte Standort soll zum tatsächlich erzählten Weg passen. Ein Verkauf erfordert eine eigene Handlung.
- **Siehe:** [WELT-09](#welt-09)
- **Belege:** [User24: Klarstellung des Spielers nach dem Gegenreview](../testrun_10b/user-20261202-204327-283/USER_FEEDBACK_REVIEW.md#haendlerwahl)

<a name="ent-401"></a>

### ENT-401 · Ausdrücklich begrenzten Weg bei lokaler Händlersuche vorerst beobachten

- **Art:** festgelegt · **Entscheider:** Nutzer (nach dem User24-Fixreview, 03.12.2026) · **Gültigkeit:** gilt · **Seit:** 03.12.2026 (User24, nach dem Fixreview)
- **Inhalt/Grund:** Wenn Alaric nur bis zum Distrikt oder auf die Straße gehen soll, ist dem Spieler eine Präzisierung im nächsten Zug zumutbar. Die nachgestellte Buchung eines Ladens bei ausdrücklich engerem Weg bleibt ein Beobachtungspunkt für natürliche Spielzüge. Der Spieler stellt den vorgeschlagenen Pflichtpatch zurück.
- **Siehe:** [WELT-09](#welt-09), [ENT-400](#ent-400)
- **Belege:** [User24: Spielerentscheidung nach dem technischen Fixreview](../testrun_10b/user-20261202-204327-283/USER_FEEDBACK_REVIEW.md#weggrenze)

<a name="ent-402"></a>

### ENT-402 · Offene Bewegungsautorität mit verbindlichen Ausnahmen als Produktregel

- **Art:** festgelegt · **Entscheider:** Nutzer (Auftrag .286 nach dem GPT-Gegenreview OPT §15, 05.12.2026) · **Gültigkeit:** gilt · **Seit:** 05.12.2026 (.286)
- **Inhalt/Grund:** Ein berichtetes Ende seines eigenen Schritts steht dort, wo die Geschichte ihn hinstellt. Die Endprüfungen von .285 bleiben als Diagnose (c_open). Verbindlich bleiben Ortsidentität, ein neuer Ort je Schritt (unterwegs passierte Orte entstehen nicht), sein eigenes Limit (vom Planner gewähltes approach), eine bekannte dritte Siedlung, Hindernisse (blocked), jedes Ende in oder aus einem Dungeon, PULSE-Halt, Kampf, Bedingungen und no_go. Grundlage: C-offen2 als bestbelegte Variante der ABC2- und OPT-Läufe; .285 verwarf strittige richtige Ankünfte deutlich häufiger. Umgesetzt in .286 (851cb84a).
- **Siehe:** [WELT-09](#welt-09), [ENT-400](#ent-400), [ENT-401](#ent-401), [ENT-403](#ent-403)
- **Belege:** [Abnahme .286 §3](../recherche/AVERETH_286_REISEKONSOLIDIERUNG_ABNAHME.md) · [GPT-Gegenreview OPT §15.2](../recherche/AVERETH_OPT_REISEKONTINUITAET.md) · [Langlaufvergleich ABC2](../recherche/AVERETH_ABC2_OPENROUTER_LANGLAUF.md)

<a name="ent-403"></a>

### ENT-403 · Kontinuitätsregeln der Reise ohne Schalter: A1 eng, A3, A4, G1, B3, Q1, „let's“, JSON-Ausgleich, D1, D2

- **Art:** festgelegt · **Entscheider:** Implementierer im Nutzerauftrag .286 (übertragene fachliche Entscheidung, 05.12.2026); GPT-Gegenreview .286 einschließlich Restprüfung abgeschlossen · **Gültigkeit:** gilt · **Seit:** 05.12.2026 (.286)
- **Inhalt/Grund:** Bekannte Person am selben Ort kehrt zurück statt doppelt zu entstehen (A1 eng). Wer mit ihm am Ziel ankommt, ist nur am tatsächlich erreichten Ort da (A3). Zum PULSE-Halt geht nur mit, wer nach den Partyregeln folgt (A4). Gelände an einem Ort der Siedlung bleibt dort (G1). Ein voller Name mit Ortsangabe trifft nur einen eindeutigen Ort derselben Klasse (B3). Eine spätere Frage hebt nur einen Weg nicht auf, nicht Abwägen oder Bedingung (Q1). Rast nach gewährten Wegen in der Siedlung im selben Zug mit allen tatsächlichen Voraussetzungen (D1). Suche am nahen Ziel wird gewürfelt, Fund und Aufzeichnung aber erst bei bestätigter Ankunft gebucht (D2). Keine Schalter, keine neuen Wortlisten, keine zusätzlichen Modellaufrufe. D1-Restkorrektur GPT-286-01: Ein bereits erfasster versperrter Zugang hält Rast bis zur Ankunft zurück; dieselbe Schwellenregel wie bei der Ankunftsauswertung. Produkt bcfd7a58, GPT-GO für User26.
- **Siehe:** [WELT-09](#welt-09), [NPC-02](#npc-02), [ENT-323](#ent-323), [ENT-402](#ent-402), [ENT-404](#ent-404)
- **Belege:** [Abnahme .286 §4–§6](../recherche/AVERETH_286_REISEKONSOLIDIERUNG_ABNAHME.md) · [Kandidat K2 und Schutzprüfungen, OPT §4](../recherche/AVERETH_OPT_REISEKONTINUITAET.md) · [Restkorrektur und GPT-Abschlussreview .286](../recherche/AVERETH_286_REISEKONSOLIDIERUNG_ABNAHME.md#15-abschließender-gpt-gegenreview-und-vorbereitung-user26-06122026)

<a name="ent-404"></a>

### ENT-404 · Kein Raumwechsel ohne seinen Schritt (W1) und kein Ortsname aus dem Berichtskopf (B2)

- **Art:** verworfen · **Entscheider:** Implementierer im Nutzerauftrag .286 (W1 nach GPT §15.2, B2 nach unabhängiger Codeprüfung, 05.12.2026) · **Gültigkeit:** gilt · **Seit:** 05.12.2026 (.286)
- **Inhalt/Grund:** W1 bewegte ihn auch gegen seine Worte („I only want to pay. I stay here.“); Spielerhoheit geht vor. B2: Wegbeschreibungen beginnen oft mit Straße oder Tor, der führende Eigenname ist nicht verlässlich der Ortsname. Der Katalog besuchter Orte (B1) bleibt zurückgestellt, bis ein eigenständiger Nutzen belegt ist.
- **Wiederaufnahme nur:** B1 nur mit eigenständig belegtem Nutzen ohne Verdrängung relevanter Katalogeinträge.
- **Siehe:** [WELT-09](#welt-09), [ENT-403](#ent-403)
- **Belege:** [Abnahme .286 §4](../recherche/AVERETH_286_REISEKONSOLIDIERUNG_ABNAHME.md) · [OPT §4.1](../recherche/AVERETH_OPT_REISEKONTINUITAET.md)

<a name="ent-405"></a>

### ENT-405 · Inventartor am aufgelösten Objekt; Wahrnehmung als Engine-Schritt

- **Art:** festgelegt · **Entscheider:** Implementierer im Nutzerauftrag .286 (GPT-OPT-05, 05.12.2026) · **Gültigkeit:** gilt · **Seit:** 05.12.2026 (.286)
- **Inhalt/Grund:** Was er hält, verlässt ihn nur durch seine eigene Tat. Das gilt auch, wenn ein Bericht den Gegenstand über einen neuen Namen verschiebt (C2-s285b T60/T85); sonst Ablehnung und eine Korrektur für den nächsten Erzähler. Eigene Übergabe, Geschenk an ihn und eigene Aufnahme bleiben. Wahrnehmung und Episodenerinnerung am Zugende sind Engine-Aufzeichnungen (C2-s286 T132); keine Schutzregel abgeschaltet.
- **Siehe:** [ENT-403](#ent-403)
- **Belege:** [Abnahme .286 §5](../recherche/AVERETH_286_REISEKONSOLIDIERUNG_ABNAHME.md) · [GPT-Gegenreview OPT §15.4](../recherche/AVERETH_OPT_REISEKONTINUITAET.md)

<a name="ent-406"></a>

### ENT-406 · Gildenbrett beim gewährten Weg zur Halle als Weltbestand; ehrlicher Brettzustand für den Erzähler (QUEST-06)

- **Art:** festgelegt · **Entscheider:** Nutzer (Auftrag .287 nach User26-Review, Claude-Gegenreview §8.5 Fragen 1–3 und GPT-Gegenreview GPT-U26-01–04, 07.12.2026; GPT-Restreview GPT-287-01) · **Gültigkeit:** gilt · **Seit:** 07.12.2026 (.287)
- **Inhalt/Grund:** Fehlt das Tagesbrett seines Rangs, erzeugt der in diesem Zug gewährte Weg zur Gildenhalle es vor der Ankunftserzählung, seriell und auf jedem Ankunftspfad (Freitext, HUD, #go, Ziel). Gebucht wird nur der Weltbestand: kein Lesen, keine Annahme, unbekannte Jagdorte bleiben unbekannt (ENT-351). Der Erzähler kennt Zielgilde, Zahl und allgemeine Arten der Aushänge, nie Titel, Auftraggeber, Ziel, Ort oder Belohnung; ohne bestätigtes Brett „not confirmed“, nie leer. Lesen macht bereits veröffentlichte Aushänge bekannt, nicht verfügbar. Kein Aufruf bei stehendem Brett, für einen unaufgelösten Gildenkandidaten oder bei weiteren Gildenzügen. Kann das Zeitlimit des Zugs Mitternacht überschreiten oder steht die Halle erst bei der Ankunft fest, entscheidet die bestätigte Ankunft: das Brett dieses Tages entsteht vor der nächsten Erzählung in der Halle, ohne Lesung; ebenso nach einem Tageswechsel in der Halle (GPT-287-01). „Zur Gilde reisen und das Brett lesen“ über Mitternacht zeigt keine Aushänge des Abreisetags. Gescheiterte Erzeugung: board.failed, Swipe/Regenerate ohne neuen Aufruf, der eigene Versuch der Engine einmal je Halle, Rang und Tag (guild.tried), die Lesung fragt erneut. Habitatkopien kosten keine Reparatur, gezählte Bretter fragen task/desired_end_state nicht ab (board-5.8), Edit liest das gespeicherte Brett bei gleicher Anfrage. Umgesetzt in .287 (0f3ef322; GPT-287-01 in b4abc8ab).
- **Wiederaufnahme nur:** Parallele Erzeugung zur Erzählung nur mit eigener Nutzerentscheidung.
- **Siehe:** [QUEST-06](#quest-06), [QUEST-10](#quest-10), [ENT-351](#ent-351)
- **Belege:** [Abnahme .287 §3–§5](../recherche/AVERETH_287_USER26_KORREKTUREN_ABNAHME.md) · [Claude-Gegenreview User26 §3, §8](../testrun_10b/user-20261207-020724-286/CLAUDE_GEGENREVIEW.md) · [Abnahme .287 §17 (GPT-287-01)](../recherche/AVERETH_287_USER26_KORREKTUREN_ABNAHME.md#17-gpt-restkorrekturen-gpt-287-0104)

<a name="ent-407"></a>

### ENT-407 · Eine Ortsbeziehung „wo er ist“: offener Grund um ihn ist seine Szene; Weg zu einem Zeichen der eigenen Szene ohne arrive

- **Art:** festgelegt · **Entscheider:** Nutzer (Auftrag .287, Claude-Gegenreview §8.5 Fragen 4 und 6, GPT-Gegenreview GPT-U26-05/07, 07.12.2026) · **Gültigkeit:** gilt · **Seit:** 07.12.2026 (.287)
- **Inhalt/Grund:** movement.js sceneRelation trägt nearHere und die Szenenprüfung: der offene Grund um seinen Standort ist seine Szene, wenn kein Innenraum, Viertel, keine Siedlung, Region, kein Reich und kein wahrer Dungeon dazwischen liegt; nie Geschwister, Ort unter ihm, ferne Sichtung und nie nach einer unbestätigten Ankunft derselben Antwort (dann exakt wie bisher). sceneMatches und seine übrigen Verbraucher bleiben exakt. Ein lokaler reach zu einem Zeichen dieser Szene braucht kein arrive (standsAtMark); Zeichen anderswo, enter und echte Wege verlangen es weiter. Keine Ankunft aus expected.arrived, keine neue Bewegungsautorität, keine Ortsgleichsetzung; Innenräume bleiben getrennt (ENT-404). Umgesetzt in .287 (0f3ef322, extract-5.33).
- **Siehe:** [WELT-09](#welt-09), [ENT-402](#ent-402), [ENT-403](#ent-403), [ENT-404](#ent-404)
- **Belege:** [Abnahme .287 §6](../recherche/AVERETH_287_USER26_KORREKTUREN_ABNAHME.md) · [Claude-Gegenreview User26 §4, §8 (S1)](../testrun_10b/user-20261207-020724-286/CLAUDE_GEGENREVIEW.md)

<a name="ent-408"></a>

### ENT-408 · Jagdsuche: ab dem ersten Versuch nur das Gesuchte, mit eigener Zeit, nach vergangener Zeit wiederholbar; statische Suche bleibt gesperrt (Patch 6)

- **Art:** festgelegt · **Entscheider:** Nutzer (Auftrag .287, GPT-Gegenreview GPT-U26-06 statt Claude-Vorschlag S2, 07.12.2026; GPT-Restreview GPT-287-02/03) · **Gültigkeit:** gilt · **Seit:** 07.12.2026 (.287)
- **Inhalt/Grund:** Dieselbe Suche am unveränderten Ort würfelt erneut, wenn sie lebende Wesen sucht (eine Population des Orts oder darüber, die die vorhandene Artlesung searchSought im Wortlaut erkennt, oder ein Vertragsziel) und seither Spielzeit vergangen ist; nie in einem wahren Dungeon. Eine Jagdsuche findet ab dem ersten Versuch nur, was sie sucht: kein verborgenes Merkmal, keine Falle, keinen verborgenen Weg und kein Vertragsding, das ihre übrigen Worte nicht nennen; eine kombinierte Suche findet, was sie daneben nennt (GPT-287-03). Eine ausgeführte Jagdsuche kostet Zeit: ohne gemeldete Minuten das bestehende Mindestmaß (15 min, im Zeitlimit), nichts zusätzlich bei korrekter Zeit, nichts für eine nicht ausgeführte Suche (GPT-287-02). Eine Wiederholung nach vergangener Zeit findet keines davon. Ein behaupteter, nicht gebuchter Fund verbraucht die Jagd nicht. Statische Suchen (Merkmale, Fallen, Wege), Suchen ohne Population und Wiederholungen ohne Zeit bleiben gesperrt. Verworfen: alle anwesenden Wesen in die Ortssignatur. Keine Wortliste, kein Habitatverbrauch. Umgesetzt in .287 (0f3ef322; GPT-287-02/03 in b4abc8ab). Seit N10 (ENT-443, nur Experiment): eine gewöhnliche Jagd außerhalb von Dungeons würfelt nicht mehr; Fundbegrenzung und Zeitkosten bleiben. Seit N10.1 (ENT-446, nur Experiment): keine Suche würfelt mehr, außer für ein verborgenes Ding; Wiederholungssperre, Fundbegrenzung und Zeitkosten bleiben.
- **Siehe:** [WELT-09](#welt-09), [ENT-403](#ent-403), [ENT-443](#ent-443), [ENT-446](#ent-446)
- **Belege:** [Abnahme .287 §7](../recherche/AVERETH_287_USER26_KORREKTUREN_ABNAHME.md) · [Claude-Gegenreview User26 §4.4, §8 (S2)](../testrun_10b/user-20261207-020724-286/CLAUDE_GEGENREVIEW.md) · [Abnahme .287 §17 (GPT-287-02/03)](../recherche/AVERETH_287_USER26_KORREKTUREN_ABNAHME.md#17-gpt-restkorrekturen-gpt-287-0104)

<a name="ent-409"></a>

### ENT-409 · Neue Architektur: Engine für Mechanik, Narrator für Szenen; Weltgedächtnis und fehlertoleranter Spielfluss

- **Art:** festgelegt · **Entscheider:** Nutzer (Architekturdiskussion und ausdrückliche Dokumentationsentscheidung, 08.12.2026) · **Gültigkeit:** gilt · **Seit:** 08.12.2026 (Entwicklungsrichtung, nicht Produktstand)
- **Inhalt/Grund:** Verbindliche Entwicklungsrichtung, noch nicht implementiert: Engine besitzt Rechenmechanik, Regeln, geschützte Spielerentscheidungen und dauerhafte mechanische Folgen (Zeit, Kampf, Ressourcen, Geld, Besitz, XP, Progression, Queststatus, relevante Dungeon-/Zugangsregeln). Narrator gestaltet die Details und gewöhnlichen Weltfolgen, Szenen, Begegnungen und NPC-Initiative frei; die Engine übernimmt plausible Narration als Weltgedächtnis, speichert und ruft relevante Identitäten und Tatsachen wieder ab. Kein Ziel vollständiger narrativer Simulation oder perfekter Rekonstruktion jeder Bewegung. Günstige Spielmodelle, hohe praktische Erfolgsquote, gelegentliche zusätzliche Nachricht oder Reswipe akzeptabel; wiederkehrende Blockadeketten und produktbedingte Kampagnenabbrüche sind nicht akzeptabel. Technische Umsetzung, Modellvertrag, Wiederherstellung und Abnahmeschwellen bleiben zu planen. A0 .287 unverändert, K0–K3/B3 Forschungsreferenzen, keine Gesamtübernahme oder Implementierungsfreigabe. Frühere technische Reise- und Belegregeln gelten für den vorhandenen Build, sind für die neue Architektur nicht unverändert vorgeschrieben.
- **Siehe:** [PLAN-06](#plan-06), [WELT-09](#welt-09), [NPC-02](#npc-02), [ENT-410](#ent-410), [ENT-402](#ent-402), [ENT-403](#ent-403), [ENT-404](#ent-404), [ENT-405](#ent-405), [ENT-407](#ent-407), [ENT-408](#ent-408)
- **Belege:** [Kanon – neue Architekturrichtung](../02_DESIGN_KANON.md#neue-architekturrichtung--mechanik-und-weltgedächtnis) · [Architekturuntersuchung Claude (Planungsgrundlage, technische Vorschläge nicht beschlossen)](../recherche/AVERETH_ARCHITEKTUR_VEREINFACHUNG_UND_NARRATIONSUEBERNAHME.md) · [Konsolidierungsbericht und unabhängige Gegenreviews](../recherche/AVERETH_CODEX_REGULAERE_ARCHITEKTUR_KONSOLIDIERUNG.md)

<a name="ent-410"></a>

### ENT-410 · Dauerhafte Orte und etablierte NPCs; gewöhnliche lokale Standpunkte bleiben Narration

- **Art:** festgelegt · **Entscheider:** Nutzer (Konkretisierung des Weltgedächtnisses und gewöhnlicher Jagd, 08.12.2026) · **Gültigkeit:** gilt · **Seit:** 08.12.2026 (Entwicklungsrichtung, nicht Produktstand)
- **Inhalt/Grund:** Wiedererkennbare Welt: relevante feste oder vom Narrator eingeführte Orte dauerhaft speichern, erneut auffindbar machen und bei Rückkehr mit den etablierten NPCs, ihrer Identität, Zugehörigkeit, Eigenschaften und relevanten Erinnerungen in den Kontext holen. Zugehörigkeit ist keine garantierte aktuelle Anwesenheit; NPC-Autonomie bleibt. Gewöhnliche Unterräume, Tische, Tresen, Wegbiegungen, Felsen, Lichtungen und Tierbauten benötigen grundsätzlich keine eigene mechanische Orts-ID, Elternbeziehung oder Ankunftsbuchung. Bei lokaler Jagd ist unerheblich, ob sie am Weg oder am Bau stattfindet; vergangene Zeit und tatsächliche mechanische Folgen bleiben gebucht. Benannte wiederbesuchbare Orte und wirklich relevante Ausnahmen (z. B. Dungeons, mechanisch wirksame Hindernisse) behalten ihre Funktion. Ziel ist Rückbau statt immer neuer Micro-Ort-Validatoren. Größerer fest definierter Weltbestand oder Hybrid mit dynamischen Ergänzungen ist zu untersuchen; Umfang, Geografie-/Populationsmodell, Kontextbudget und Implementierung sind nicht entschieden. Weltbestand, Spielerwissen, Modellkontext und Erreichbarkeit weiterhin sinnvoll trennen; relevante Informationen selektiv bereitstellen.
- **Siehe:** [ENT-409](#ent-409), [WELT-09](#welt-09), [WELT-13](#welt-13), [WELT-23](#welt-23), [WELT-25](#welt-25), [WELT-28](#welt-28), [NPC-02](#npc-02), [NPC-03](#npc-03), [ENT-407](#ent-407), [ENT-408](#ent-408)
- **Belege:** [Kanon – neue Architekturrichtung](../02_DESIGN_KANON.md#neue-architekturrichtung--mechanik-und-weltgedächtnis) · [Architekturuntersuchung Claude](../recherche/AVERETH_ARCHITEKTUR_VEREINFACHUNG_UND_NARRATIONSUEBERNAHME.md)

<a name="ent-411"></a>

### ENT-411 · Architekturfachplan §13 als Grundlage der Umstrukturierung freigegeben

- **Art:** festgelegt · **Entscheider:** Nutzer (Entscheidungen zum Architekturfachplan §13, 08.12.2026) · **Gültigkeit:** gilt · **Seit:** 08.12.2026 (Fachplan, noch nicht implementiert)
- **Inhalt/Grund:** Wahl 1 A: §13 in c9733165 mit §14 und GPT-Abschlussleitplanken ist allein maßgeblich; ältere Planfassungen historische Begründung. P/D/V/S, flaches Ortsmodell, NPC-Heimat, Gebietsjagd, vereinfachter Extractor, Wiederherstellung und fünf Arbeitspakete beschlossen. Ausgangsreferenz A0 851f6278; K3/B3 keine Gesamtübernahme. Keine weitere allgemeine Architekturforschung, keine Implementierungs-, Branch-, Merge- oder Testfreigabe. Fortschreibung 10.12.2026: §13.4.5 „gleiche Art“ und „Gebiet“ für allgemeine Jagden durch ENT-418/ENT-420 ersetzt; §13.4.4 durch ENT-424 bestätigt; neue gezielte Mechanikrunde ENT-427.
- **Siehe:** [ENT-409](#ent-409), [ENT-410](#ent-410), [PLAN-06](#plan-06), [ENT-412](#ent-412), [ENT-413](#ent-413), [ENT-414](#ent-414), [ENT-415](#ent-415), [ENT-416](#ent-416), [ENT-418](#ent-418), [ENT-420](#ent-420), [ENT-424](#ent-424), [ENT-427](#ent-427)
- **Belege:** [Nutzerentscheidungen §14](../recherche/AVERETH_ARCHITEKTUR_VEREINFACHUNG_UND_NARRATIONSUEBERNAHME.md#14--nutzerentscheidungen-zur-abschlussfassung) · [Fachplan Mechanikverbesserungen §12](../recherche/AVERETH_FACHPLAN_NATURTEST_MECHANIKVERBESSERUNGEN.md#12-nutzerentscheidungen-und-gpt-präzisierungen)

<a name="ent-412"></a>

### ENT-412 · Offene und gekoppelte Reisen im Hybridmodell

- **Art:** festgelegt · **Entscheider:** Nutzer (Entscheidungen zum Architekturfachplan §13, 08.12.2026) · **Gültigkeit:** gilt · **Seit:** 08.12.2026 (Fachplan, noch nicht implementiert)
- **Inhalt/Grund:** Wahl 2 B: offene Reise mit Standardankunft und erzähltem Halt; gekoppelte ausdrücklich gewählte Handlungsfolge mechanisch vorab, PULSE kann unterbrechen. Tatsächliche Voraussetzungen, NPC-Zustimmung, Begleitung, Zugang, Spielerhoheit und Reihenfolge bleiben geschützt; keine doppelte Reise-/Erzählzeit. Keine neue allgemeine Ankunftsbeweisführung. Noch nicht umgesetzt. Fortschreibung 10.12.2026: Standardankunft auch an neuen autorisierten GO-Zielen (ENT-423).
- **Siehe:** [ENT-411](#ent-411), [ENT-402](#ent-402), [ENT-410](#ent-410), [WELT-09](#welt-09), [ENT-423](#ent-423)
- **Belege:** [Nutzerentscheidungen §14](../recherche/AVERETH_ARCHITEKTUR_VEREINFACHUNG_UND_NARRATIONSUEBERNAHME.md#14--nutzerentscheidungen-zur-abschlussfassung) · [Fachplan Mechanikverbesserungen §12](../recherche/AVERETH_FACHPLAN_NATURTEST_MECHANIKVERBESSERUNGEN.md#12-nutzerentscheidungen-und-gpt-präzisierungen)

<a name="ent-413"></a>

### ENT-413 · Gegenangebot bei nicht darstellbarem Gebot; institutionelle Gebühren vereinfachen

- **Art:** festgelegt · **Entscheider:** Nutzer (Entscheidungen zum Architekturfachplan §13, 08.12.2026) · **Gültigkeit:** gilt · **Seit:** 08.12.2026 (Fachplan, noch nicht implementiert)
- **Inhalt/Grund:** Wahlen 3 A und 4 A: im bisherigen Geldsystem Gegenangebot statt Rundung oder Buchung bei nicht darstellbarem Gebot, Planner-Reparatur erweitert nie den Preiswillen. Institutionelle Gebühren als Leistungen der Einrichtung; persönliche Zahlungen und ausdrücklich gewählte Empfängerbedingungen bleiben bindend. Die zunächst offene Währungsdiskussion wurde durch ENT-417 abgeschlossen; Gegenangebotsschutz und institutionelle Gebühren bleiben fachlich gültig. Keine Produktimplementierung freigegeben.
- **Siehe:** [ENT-411](#ent-411), [HANDEL-01](#handel-01), [HANDEL-03](#handel-03), [HANDEL-04](#handel-04), [HANDEL-05](#handel-05), [HANDEL-07](#handel-07), [ENT-417](#ent-417)
- **Belege:** [Nutzerentscheidungen §14](../recherche/AVERETH_ARCHITEKTUR_VEREINFACHUNG_UND_NARRATIONSUEBERNAHME.md#14--nutzerentscheidungen-zur-abschlussfassung)

<a name="ent-414"></a>

### ENT-414 · Kreaturen standardmäßig ausgewachsen; ausdrücklich erzählte Jungtiere erhalten

- **Art:** festgelegt · **Entscheider:** Nutzer (Entscheidungen zum Architekturfachplan §13, 08.12.2026) · **Gültigkeit:** gilt · **Seit:** 08.12.2026 (Fachplan, noch nicht implementiert)
- **Inhalt/Grund:** Wahl 5 A: Bei fehlender Lebensphasenangabe adult als Standard. Ausdrücklich erzählte Jungtiere entsprechend behandeln. Questart, Lebensphase, Stufenfenster, Gebiet, tatsächliche anrechenbare Kampfleistung und Schutz vor Doppelzählung erhalten; bloßer Todesstatus ist kein Killcredit. Kein Pflichtfeld für jede gewöhnliche Kreatur. Fortschreibung 10.12.2026: Lebensphase gemäß Extractorangabe, ohne Angabe adult, ohne Namensprüfung (ENT-418); Stufenfenster bei allgemeinen Jagden nach oben offen (ENT-419); Questart als Kreaturenfamilie (ENT-418), Gebiet allgemeiner Säuberungen als Umland bzw. Wildgebiet (ENT-420).
- **Siehe:** [ENT-411](#ent-411), [ENT-408](#ent-408), [WELT-08](#welt-08), [ENT-418](#ent-418), [ENT-419](#ent-419), [ENT-420](#ent-420)
- **Belege:** [Nutzerentscheidungen §14](../recherche/AVERETH_ARCHITEKTUR_VEREINFACHUNG_UND_NARRATIONSUEBERNAHME.md#14--nutzerentscheidungen-zur-abschlussfassung) · [Fachplan Mechanikverbesserungen §12](../recherche/AVERETH_FACHPLAN_NATURTEST_MECHANIKVERBESSERUNGEN.md#12-nutzerentscheidungen-und-gpt-präzisierungen)

<a name="ent-415"></a>

### ENT-415 · Gezielter Test-Rückbau und Kanonbereinigung erst nach erfolgreicher Umsetzung

- **Art:** festgelegt · **Entscheider:** Nutzer (Entscheidungen zum Architekturfachplan §13, 08.12.2026) · **Gültigkeit:** gilt · **Seit:** 08.12.2026 (Fachplan, noch nicht implementiert)
- **Inhalt/Grund:** Wahlen 6 A und 9 B: Tests für bewusst aufgegebene technische Restriktionen gezielt entfernen/ersetzen; fachliche Schutztests beibehalten, erwartete D/V/S-Replayabweichungen begründet kategorienweise, geschützte mechanische Abweichungen einzeln. Eine zusammenhängende technische Abnahme und maximal zwei Korrekturrunden nach §13.10. Kanon erst nach erfolgreicher Annahme konsolidieren; historische Entscheidungen und Belege erhalten. Fortschreibung 10.12.2026: Beide Korrekturrunden ausgeschöpft; der Nutzer hat danach ausdrücklich eine gezielte Mechanikrunde freigegeben (ENT-427), keine dritte stille Runde.
- **Siehe:** [ENT-411](#ent-411), [ENT-409](#ent-409), [ENT-410](#ent-410), [ENT-427](#ent-427)
- **Belege:** [Nutzerentscheidungen §14](../recherche/AVERETH_ARCHITEKTUR_VEREINFACHUNG_UND_NARRATIONSUEBERNAHME.md#14--nutzerentscheidungen-zur-abschlussfassung) · [Fachplan Mechanikverbesserungen §12](../recherche/AVERETH_FACHPLAN_NATURTEST_MECHANIKVERBESSERUNGEN.md#12-nutzerentscheidungen-und-gpt-präzisierungen)

<a name="ent-416"></a>

### ENT-416 · Testmodell und Budget später; großer Atlas nach Architekturabnahme

- **Art:** festgelegt · **Entscheider:** Nutzer (Entscheidungen zum Architekturfachplan §13, 08.12.2026) · **Gültigkeit:** gilt · **Seit:** 08.12.2026 (Fachplan, noch nicht implementiert)
- **Inhalt/Grund:** Wahlen 7 C, 8 B und 10 B: Featherless-Spielmodell erst vor natürlicher Abnahme festlegen; Budget nach bestandener technischer Abnahme ausdrücklich entscheiden (1 USD Empfehlung, nicht freigegeben). Schlankes hybrides Gerüst im Umbau, großer Atlas/Namensindex und umfangreiche Welterweiterung erst nach Architekturabnahme gesondert entscheiden. Keine Providerkosten oder Contentarbeit autorisiert.
- **Siehe:** [ENT-411](#ent-411), [ENT-410](#ent-410), [WELT-13](#welt-13), [WELT-23](#welt-23), [WELT-28](#welt-28)
- **Belege:** [Nutzerentscheidungen §14](../recherche/AVERETH_ARCHITEKTUR_VEREINFACHUNG_UND_NARRATIONSUEBERNAHME.md#14--nutzerentscheidungen-zur-abschlussfassung)

<a name="ent-417"></a>

### ENT-417 · Einheitswährung Gold und kreative Angebote im gemeinsamen Handels-HUD

- **Art:** festgelegt · **Entscheider:** Nutzer (Wirtschaftsdiskussion zum Architekturfachplan, 08.12.2026) · **Gültigkeit:** gilt · **Seit:** 08.12.2026 (Fachplan, noch nicht implementiert)
- **Inhalt/Grund:** Eine einzige erzählte Münzsorte Gold mit abstraktem ganzzahligem Guthaben, keine Stückelung, Umrechnung oder Wechselgeld. Vorhandene Werte wertgleich auf die kleinste bisherige Einheit abbilden, keine Neubalance. Standardwaren mit vorhandenen Engineprofilen/-preisen; kreative Waren und Dienstleistungen frei vom Narrator, einmal durch Extractor als konkretes Angebot erfassen, Engine speichert Identität, Preis, Menge und bucht bei eindeutiger Zustimmung. Gemeinsames Handels-HUD und Freitext; keine erneute Preisinterpretation beim Kauf, Feilschen bleibt. Geschützte Mechanik, Preisgrenzen, Empfänger, atomarer Besitz-/Geldwechsel und Schutz vor Doppelzahlung bleiben; Leistungserbringung nicht mit Zahlung gleichsetzen. Keine separate Shop-/Lagerwirtschaft; HANDEL-01/06 bleiben zurückgestellt. Nutzerpräzisierung nach GPT-Gegenreview: Gold als einzige Währung konsistent in Weltlore, Lorebook und regulären Modellkontexten (auch ohne Wirtschafts-Trigger); keine stillen Buchungen aus anderen Münzeinheiten. Gegenstandswerte unabhängig vom Handelspreis, verbindlicher Enginepreis nur mit gedeckter Spielerzustimmung. Bestehende Balanceregeln und Preisrichtwerte unverändert. In Paket 1 mit Vertrags-/HUD-Anbindung in Paket 4 geplant, nicht implementiert oder beauftragt.
- **Siehe:** [ENT-411](#ent-411), [ENT-413](#ent-413), [HANDEL-01](#handel-01), [HANDEL-03](#handel-03), [HANDEL-04](#handel-04), [HANDEL-06](#handel-06), [HANDEL-07](#handel-07)
- **Belege:** [Fachplan §13.2.3](../recherche/AVERETH_ARCHITEKTUR_VEREINFACHUNG_UND_NARRATIONSUEBERNAHME.md#1323--einheitswährung-und-kreative-handelsangebote) · [Nutzerentscheidungen §14](../recherche/AVERETH_ARCHITEKTUR_VEREINFACHUNG_UND_NARRATIONSUEBERNAHME.md#14--nutzerentscheidungen-zur-abschlussfassung)

<a name="ent-418"></a>

### ENT-418 · Jagd: Kreaturenfamilie statt wortgleicher Art; Lebensphase gemäß Extractorangabe (N1 B, N2 A, T10)

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan Mechanikverbesserungen nach dem Naturtest, endgültige Auswahl 10.12.2026, mit GPT-Präzisierungen) · **Gültigkeit:** gilt · **Seit:** 10.12.2026 (Fachplan; im Experiment umgesetzt und technisch abgenommen bis `a989a370`; Mechanik-Naturtest bis K17 `3eb7dc23`, natürliche Abnahme §13.10.2 nicht bestanden)
- **Inhalt/Grund:** N1 B: Ein allgemeiner Jagdauftrag zählt die Kreaturenfamilie, bestimmt aus den vorhandenen Mechanismen (Kopfnomen, kind_words-Artgruppen, namesKind/kindOf; Körperbau-Anker nur als Zusatzhilfe, nie allein). Adder und Large Adder, Grey Wolf und Grey She-Wolf zählen jeweils zur selben Familie; Wolf und Wild Dog nicht allein wegen gleichen Körperbaus, Schlange und Aal bleiben verschieden. Familie, lokale Population, individuelle Entität, individuelles Kampfprofil und erzählerischer Name bleiben getrennt; die Familienzuordnung scheitert nicht an mehreren oder fehlenden lokalen Populationen, keine willkürliche Populationswahl, keine Verschmelzung, kein Neuwürfeln, keine neue Taxonomie. Ersetzt in §13.4.5 die wortgleiche Art (sameSpecies) für die Zählung. N2 A mit T10-Entscheidung: Lebensphase gemäß Vertrag, standardmäßig zählen ausgewachsene Tiere; maßgeblich ist die Extractorangabe (young/adult, ohne Angabe adult), auch wenn der Name anderes nahelegt; keine Namensprüfung, keine Jungtierwortliste, keine Reparaturrunde; engine-erzeugte Tiere behalten ihre Lebensphase. Weiter geschützt: Engine-Kampftod bzw. erlaubte Vertreibung, eigene Beteiligung, nach Vertragsannahme, je Entität einmal, einmalige Auszahlung; Leiche, Fremdtötung, erzählter Tod zählen nie. Verworfen: Option A (nur wortgleich) und C (Körperbau allein). T10 in der vorgeschlagenen Form entfällt. Umsetzung 10.12.2026 (P1 `e1d55e96`): Familie über Kopfnomen und `kind_words` (`sameFamily`), Anker nur als Zusatzprüfung, wenn beide bekannt; ein Tier gehört zur eindeutigen Familienpopulation seines Gebiets, sein Name bleibt; Lebensphase gemäß Extractorangabe. Mechanik-Naturtest 10.12.2026: Weltjagden nennen ihre Zählregel (Art, Gebiet) in Brett, Schreibergespräch und HUD (MECH-01, X-03 `af18150d`); in Phase 3 37 Jagden versucht, 24 erfüllt; ein Jungtier wurde mit genanntem Grund nicht gezählt (M3-W-32063). Rest: eine Gruppenzeile „young“ des Extraktors machte ein ganzes Rudel unzählbar (M3-R-32061, K12).
- **Siehe:** [ENT-411](#ent-411), [ENT-414](#ent-414), [ENT-419](#ent-419), [ENT-420](#ent-420), [WELT-08](#welt-08), [QUEST-03](#quest-03), [QUEST-08](#quest-08)
- **Belege:** [Fachplan Mechanikverbesserungen §12](../recherche/AVERETH_FACHPLAN_NATURTEST_MECHANIKVERBESSERUNGEN.md#12-nutzerentscheidungen-und-gpt-präzisierungen) · [Umsetzungsbericht Mechanikverbesserungen](../recherche/AVERETH_MECHANIKVERBESSERUNGEN_UMSETZUNG.md) · [Mechanik-Naturtest, Abschlussbericht](../recherche/AVERETH_MECHANIK_NATURTEST_UND_OPTIMIERUNG.md)

<a name="ent-419"></a>

### ENT-419 · Jagd: stärkere Tiere oberhalb des Stufenfensters zählen bei allgemeinen Aufträgen (N3 B)

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan Mechanikverbesserungen nach dem Naturtest, endgültige Auswahl 10.12.2026, mit GPT-Präzisierungen) · **Gültigkeit:** gilt · **Seit:** 10.12.2026 (Fachplan; im Experiment umgesetzt und technisch abgenommen bis `a989a370`; Mechanik-Naturtest bis K17 `3eb7dc23`, natürliche Abnahme §13.10.2 nicht bestanden)
- **Inhalt/Grund:** Bei allgemeinen Jagdaufträgen zählen Tiere im vorgesehenen Stufenfenster und stärkere darüber; schwächere unterhalb der Mindeststufe zählen nicht. Besondere Aufträge dürfen weiterhin konkrete Stufe, Rang, Lebensphase oder Identität verlangen. XP und Beute nach dem tatsächlichen Kampfprofil; kein Absenken, keine Kampfneubalance. Ändert ENT-414 („Stufenfenster erhalten“) nur an der oberen Grenze allgemeiner Jagden. Verworfen: A (Fenster unverändert) und C (kein Fenster). Umsetzung 10.12.2026 (P1 `e1d55e96`): Für allgemeine Jagden gilt nur die Untergrenze des Stufenfensters; Jungtierjagden behalten das Fenster. Mechanik-Naturtest 10.12.2026: nicht gesondert ausgewertet; keine Fehlbuchung aus dem Stufenfenster gemeldet.
- **Siehe:** [ENT-414](#ent-414), [ENT-418](#ent-418), [ENT-420](#ent-420)
- **Belege:** [Fachplan Mechanikverbesserungen §12](../recherche/AVERETH_FACHPLAN_NATURTEST_MECHANIKVERBESSERUNGEN.md#12-nutzerentscheidungen-und-gpt-präzisierungen) · [Umsetzungsbericht Mechanikverbesserungen](../recherche/AVERETH_MECHANIKVERBESSERUNGEN_UMSETZUNG.md) · [Mechanik-Naturtest, Abschlussbericht](../recherche/AVERETH_MECHANIK_NATURTEST_UND_OPTIMIERUNG.md)

<a name="ent-420"></a>

### ENT-420 · Jagd: allgemeine Säuberung im ganzen Umland bzw. Wildgebiet, besondere Aufträge am bezeichneten Ziel (N4 B)

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan Mechanikverbesserungen nach dem Naturtest, endgültige Auswahl 10.12.2026, mit GPT-Präzisierungen) · **Gültigkeit:** gilt · **Seit:** 10.12.2026 (Fachplan; im Experiment umgesetzt und technisch abgenommen bis `a989a370`; Mechanik-Naturtest bis K17 `3eb7dc23`, natürliche Abnahme §13.10.2 nicht bestanden)
- **Inhalt/Grund:** Allgemeine Säuberungsaufträge zählen die passende Familie im gesamten vorgesehenen Umland bzw. Wildgebiet; besondere Aufträge (bestimmter Hof, Bau, Rudelführer, einzigartige Kreatur, Dungeonabschnitt) behalten ihre konkrete Bedingung. Vorhandene Vertragsfelder nutzen, keine neuen Vertragstypen oder Gebietshierarchien. Jagdziele sind auffindbar und als bekannte Ziele im Planerkatalog; ausdrücklich genannte andere Landschaften oder Elternsiedlungen bleiben respektiert, nicht jedes Ziel ins Umland der Aushangsiedlung. Überschneidende aktive Verträge ohne Mehrfachgutschrift oder doppelte Auszahlung; größere Fundfläche beobachten, keine vorsorgliche Wirtschaftsneubalance. Ändert §13.4.5 „Gebiet: habitat = Jagdgebiet“ für allgemeine Säuberungen. Verworfen: C (Gebiet egal); A ist in B enthalten. Umsetzung 10.12.2026 (P1 `e1d55e96`): Säuberung zählt im ganzen Umland der Siedlung, ausdrücklich genannte andere Landschaften bleiben getrennt, Jagdgründe werden dort angelegt; bei überlappenden Verträgen zählt ein Kill für einen Vertrag, eine Auszahlung. Mechanik-Naturtest 10.12.2026: das Gebiet der Zählung steht mit der Zählregel im Vertrag (MECH-01, X-03).
- **Siehe:** [ENT-411](#ent-411), [ENT-418](#ent-418), [ENT-419](#ent-419), [QUEST-03](#quest-03), [QUEST-07](#quest-07)
- **Belege:** [Fachplan Mechanikverbesserungen §12](../recherche/AVERETH_FACHPLAN_NATURTEST_MECHANIKVERBESSERUNGEN.md#12-nutzerentscheidungen-und-gpt-präzisierungen) · [Umsetzungsbericht Mechanikverbesserungen](../recherche/AVERETH_MECHANIKVERBESSERUNGEN_UMSETZUNG.md) · [Mechanik-Naturtest, Abschlussbericht](../recherche/AVERETH_MECHANIK_NATURTEST_UND_OPTIMIERUNG.md)

<a name="ent-421"></a>

### ENT-421 · Kampf: ausdrücklich gewählte zulässige Annäherung ausführen, unerreichbaren Angriff zurückstellen; Annäherung auch vor Kampfbeginn im HUD (N5 B)

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan Mechanikverbesserungen nach dem Naturtest, endgültige Auswahl 10.12.2026, mit GPT-Präzisierungen) · **Gültigkeit:** gilt · **Seit:** 10.12.2026 (Fachplan; im Experiment umgesetzt und technisch abgenommen bis `a989a370`; Mechanik-Naturtest bis K17 `3eb7dc23`, natürliche Abnahme §13.10.2 nicht bestanden)
- **Inhalt/Grund:** Wählt der Spieler Annäherung und Angriff und liegt das Ziel nach der zulässigen Bewegung weiter außer Reichweite, führt die Engine die Annäherung aus, bucht den Angriff nicht, nennt Ausgangsband, Ergebnis und verbleibende Reichweite (T1) und ermöglicht den nächsten gültigen Schritt. Gezielt nur für diese Kombination, nicht pauschal für beliebige ungültige zweite Aktionen. Vor Kampfbeginn ist eine mechanische Annäherung auch über den HUD möglich, mit tatsächlicher Wahrnehmung und Reaktion. Initiative, Ausdauer, Aktionsbudget, Ein-Band-Regel, Sprint als Sprint, Reichweite, Hinterhalt, Wahrnehmung und Gegnerreaktionen bleiben; keine kostenlose Attacke, keine automatische Annäherung ohne Spielerwahl, keine kostenlose Wiederholung vor aufmerksamen aggressiven Gegnern; ungültiger Angriff kostet nichts, ausgeführte Bewegung nur ihre regulären Kosten. HUD und Freitext nutzen dieselbe Regel. Verworfen: A (nur Meldung) und C (Kampf beginnt automatisch). Umsetzung 10.12.2026 (P2 `2a4ce04c`, P6 `a989a370`): erklärte Annäherung vor dem Kampf je nach Wahrnehmung als Szenenschritt, Kampfbeginn mit dem Schritt als Zug oder verdeckte Annäherung im Hinterhalt; im Kampf als Zug; T1–T3; eigene Annäherungsworte bei einem Einzelangriff sind der Schritt. HUD und Freitext in 58 Matrixfällen gleich. Rest: Ein Flächenangriff, der nach dem Schritt kein Ziel ENGAGED hat, wird weiter ganz abgelehnt. Mechanik-Naturtest 10.12.2026: Der genannte Rest ist behoben: Eine erklärte Annäherung bringt im selben Zug auch für Flächenangriffe in Reichweite (MECH-02, X-01 `4268586d`), natürlich nie ausgelöst. Ein Wort, das die eigene Technik nennt, ist Technik und Annäherung zugleich (MECH-03, X-08). Kampfeinstiege mit Annäherung gelangen in Phase 1 1 von 8, auf K1–K6 37 von 60, auf K8–K15 25 von 33 (dazu HUD-01/05/06/10).
- **Siehe:** [KAMPF-01](#kampf-01), [KAMPF-09](#kampf-09), [ENT-411](#ent-411)
- **Belege:** [Fachplan Mechanikverbesserungen §12](../recherche/AVERETH_FACHPLAN_NATURTEST_MECHANIKVERBESSERUNGEN.md#12-nutzerentscheidungen-und-gpt-präzisierungen) · [Umsetzungsbericht Mechanikverbesserungen](../recherche/AVERETH_MECHANIKVERBESSERUNGEN_UMSETZUNG.md) · [Mechanik-Naturtest, Abschlussbericht](../recherche/AVERETH_MECHANIK_NATURTEST_UND_OPTIMIERUNG.md)

<a name="ent-422"></a>

### ENT-422 · Besitz: Gebrauch an Ort und Stelle ohne Besitzwechsel; Werkzeug wird nicht verbraucht (N6 A, T8)

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan Mechanikverbesserungen nach dem Naturtest, endgültige Auswahl 10.12.2026, mit GPT-Präzisierungen) · **Gültigkeit:** gilt · **Seit:** 10.12.2026 (Fachplan; im Experiment umgesetzt und technisch abgenommen bis `a989a370`; Mechanik-Naturtest bis K17 `3eb7dc23`, natürliche Abnahme §13.10.2 nicht bestanden)
- **Inhalt/Grund:** Ein anwesender Gegenstand darf benutzt werden, ohne ins Inventar überzugehen: Berühren, kurzfristiges Halten, gewöhnliches Benutzen und Ortsveränderung sind kein Erwerb (Krug bleibt beim Wirt, Seil wechselt nicht den Besitzer, Messstein ohne Inventarbuchung, gezogene Schlange kein Gegenstand). Bestehender use-Pfad, keine Besitz- oder Leihsimulation, keine Verbliste als Hauptlösung. Anwesenheit berechtigt nicht zum mechanischen Verbrauch fremder Güter; Verfügbarkeit, Berechtigung, Menge und Wirkung bleiben geschützt. T8: Werkzeuge werden durch Gebrauch nicht verbraucht, Verbrauch nur über einen zulässigen Verbrauchspfad. Erwerb, Geschenk, Kauf, Beute, Herstellung, Weitergabe und reservierte Questobjekte unverändert. Verworfen: B (nur Planeranweisung) und C (Verbliste). Umsetzung 10.12.2026 (P3 `d77dbe8e`): Gebrauch an Ort und Stelle („USES HERE“) in Ruleset 2 ohne Besitzwechsel, Verbrauch oder Wirkung; T8 Werkzeuge werden nicht verbraucht. Mechanik-Naturtest 10.12.2026: nicht gesondert ausgewertet.
- **Siehe:** [ENT-411](#ent-411), [ENT-417](#ent-417)
- **Belege:** [Fachplan Mechanikverbesserungen §12](../recherche/AVERETH_FACHPLAN_NATURTEST_MECHANIKVERBESSERUNGEN.md#12-nutzerentscheidungen-und-gpt-präzisierungen) · [Umsetzungsbericht Mechanikverbesserungen](../recherche/AVERETH_MECHANIKVERBESSERUNGEN_UMSETZUNG.md) · [Mechanik-Naturtest, Abschlussbericht](../recherche/AVERETH_MECHANIK_NATURTEST_UND_OPTIMIERUNG.md)

<a name="ent-423"></a>

### ENT-423 · Reise: Standardankunft der Engine auch an neuen GO-Zielen (N7 A, ursprüngliche Claude-Variante)

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan Mechanikverbesserungen nach dem Naturtest, endgültige Auswahl 10.12.2026, mit GPT-Präzisierungen) · **Gültigkeit:** gilt · **Seit:** 10.12.2026 (Fachplan; im Experiment umgesetzt und technisch abgenommen bis `a989a370`; Mechanik-Naturtest bis K17 `3eb7dc23`, natürliche Abnahme §13.10.2 nicht bestanden)
- **Inhalt/Grund:** Beim autorisierten GO zu einem neuen Ziel legt die Engine den gewöhnlichen Zielort an (im Gebiet des Startorts bzw. des genannten Elternorts; aus einer Siedlung hinaus im passenden Umland, nicht künstlich in der Stadt), bucht Standardankunft und Reisezeit; ein gemeldeter Halt unterbricht. Bekannte Orte nach sinnvoller Identitätsauflösung wiederverwenden. Der Narrator darf gewöhnliche neue Orte einfach finden lassen; keine Unterscheidung zwischen bestimmtem Ziel und ergebnisoffener Ortssuche, keine Ankunftsnachweise. Geschützt bleiben autorisierte Bewegung und Gebietsrahmen, PULSE, Halt, gekoppelte Reise, offene bedingte Reise mit Nicht-Party-NPC, Dungeonzugang und Fundbedingungen geschützter Questobjekte; die Ortsübernahme erzeugt keinen geschützten Questgegenstand oder gesperrten Zugang. KR2-10/14 werden nach Abdeckung ihrer Originalfälle zurückgebaut. Erweitert ENT-412 auf neue Ziele. Zurückgestellt: GPT-Variante A* (gesonderte Behandlung ergebnisoffener Ortssuche) nur auf ausdrücklichen späteren Auftrag. Verworfen: B (auf Ortszeile warten), C (Spieler fragen). Umsetzung 10.12.2026 (P4 `c47409f2`, P6 `a989a370`): Standardankunft an neuen autorisierten Zielen mit Ortsanlage im Gebiet des Startorts; KR2-10/14 und `nearbyOnTheLand` zurückgebaut. Vergleich an den Originalen: neue Ziele 25 → 53 von 58 angekommen. Rest: Beinahe-Dubletten, wenn der Planner den Standort anders benennt. Mechanik-Naturtest 10.12.2026: Ein neuer Ort auf einem Weg aus der Siedlung hinaus liegt im Umland (MECH-04, X-04 `38e63059`); das Gebiet neuer Orte ist überwiegend richtig. Rest: Gasthauszimmer, Hütten und Höfe werden als eigene Orte angelegt.
- **Siehe:** [ENT-412](#ent-412), [ENT-410](#ent-410), [ENT-411](#ent-411), [WELT-09](#welt-09)
- **Belege:** [Fachplan Mechanikverbesserungen §12](../recherche/AVERETH_FACHPLAN_NATURTEST_MECHANIKVERBESSERUNGEN.md#12-nutzerentscheidungen-und-gpt-präzisierungen) · [Umsetzungsbericht Mechanikverbesserungen](../recherche/AVERETH_MECHANIKVERBESSERUNGEN_UMSETZUNG.md) · [Mechanik-Naturtest, Abschlussbericht](../recherche/AVERETH_MECHANIK_NATURTEST_UND_OPTIMIERUNG.md)

<a name="ent-424"></a>

### ENT-424 · Reise: flache Reisezeit 15/60 Minuten und feste Routenzeiten bleiben (N8 A); Gebietsvergleich korrigieren

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan Mechanikverbesserungen nach dem Naturtest, endgültige Auswahl 10.12.2026, mit GPT-Präzisierungen) · **Gültigkeit:** gilt · **Seit:** 10.12.2026 (Fachplan; im Experiment umgesetzt und technisch abgenommen bis `a989a370`; Mechanik-Naturtest bis K17 `3eb7dc23`, natürliche Abnahme §13.10.2 nicht bestanden)
- **Inhalt/Grund:** Bestehende Pauschalen (15 Minuten in derselben Siedlung bzw. demselben Gebiet oder Dungeon, 60 sonst) und vorhandene feste Routenzeiten bleiben; keine neuen Entfernungsklassen, keine Atlasarbeit. T4: verschiedene Gebiete sind nicht lokal, nur weil beide ein Habitat haben. T5: kein Aufbruch = 0 Minuten am Ausgangsort (K1-04), Halt unterwegs = anteilige autorisierte Wegzeit, reguläre Ankunft = volle Wegzeit; PULSE-Halt von erzähltem Halt unterscheiden; keine doppelte Wegzeit. Bestätigt §13.4.4 unverändert. Verworfen: Claude-Empfehlung B (Klassen 15/60/240) und C. Umsetzung 10.12.2026 (P4 `c47409f2`): T4 15 Minuten nur in derselben Siedlung, demselben Gebiet oder Dungeon, sonst 60; T5 PULSE-Halt mit halbem Weg im Aufbruchsgebiet, K1-04 erhalten; Routen unverändert. Mechanik-Naturtest 10.12.2026: Der Erzähler erfährt die gebuchte Reisezeit (B-01, X-10); erzählte gegen gebuchte Reisezeit seltener (5 Fälle in Phase 1, 3 in Phase 3). Erzählte Entfernungen wie „half a day“ werden weiter mit 60 Minuten gebucht (gewollt).
- **Siehe:** [ENT-411](#ent-411), [ENT-412](#ent-412), [ENT-423](#ent-423)
- **Belege:** [Fachplan Mechanikverbesserungen §12](../recherche/AVERETH_FACHPLAN_NATURTEST_MECHANIKVERBESSERUNGEN.md#12-nutzerentscheidungen-und-gpt-präzisierungen) · [Umsetzungsbericht Mechanikverbesserungen](../recherche/AVERETH_MECHANIKVERBESSERUNGEN_UMSETZUNG.md) · [Mechanik-Naturtest, Abschlussbericht](../recherche/AVERETH_MECHANIK_NATURTEST_UND_OPTIMIERUNG.md)

<a name="ent-425"></a>

### ENT-425 · Geld: strukturierte Bestätigung statt weiterer Phrasenregeln bei tatsächlich offener Zustimmung (N9 B)

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan Mechanikverbesserungen nach dem Naturtest, endgültige Auswahl 10.12.2026, mit GPT-Präzisierungen) · **Gültigkeit:** gilt · **Seit:** 10.12.2026 (Fachplan; im Experiment umgesetzt und technisch abgenommen bis `a989a370`; Mechanik-Naturtest bis K17 `3eb7dc23`, natürliche Abnahme §13.10.2 nicht bestanden)
- **Inhalt/Grund:** Die Goldwirtschaft bleibt (ENT-417 unverändert). Eindeutige autorisierte Zahlungen und Verkäufe laufen direkt. Nur bei tatsächlich offener Zustimmung eine strukturierte Bestätigung mit Empfänger, Leistung oder Ware, Menge, Gesamtbetrag, Bestätigen/Ablehnen, über bestehende Angebots-, Zahlungs- und Kartenmechanismen. Vor Bestätigung keine Abbuchung; bei Bestätigung Angebot, Betrag, Menge, Empfänger, Anwesenheit, Guthaben/Bestand und Gültigkeit erneut prüfen; ein altes oder mehrdeutiges „ja“ löst keine andere Zahlung aus; keine Doppelbuchung; keine neue Handelsarchitektur, keine weitere Sammlung englischer Zahlungsformulierungen als Strategie. Verworfen: A (Sprachregeln nachziehen) und C (Planerbetrag genügt). Umsetzung 10.12.2026 (P5 `9f80f1bd`): Karten für Kauf, Verkauf und Übergabe; bestätigt nur durch `#pay <id>` mit erneuter Prüfung, keine Doppelbuchung; Finanzleser eingefroren. Mechanik-Naturtest 10.12.2026: Finanzleser weiter eingefroren (SHA-Test). In Phase 3 liefen 86 von 102 Zahlungen ohne Karte; die Zahlungskarte wurde 10-mal gezeigt und 6-mal bestätigt. Offen: Die Zusage zur Gildengebühr („Here's twenty gold“, „Yes … twenty gold“) wird nicht gelesen (HANDEL-10); eine Gebührenkarte wäre eine strukturierte Bestätigung im Sinn dieser Entscheidung. Fortschreibung 11.12.2026: Im Experimentstand durch ENT-428 (D1) und ENT-430 (D3) geändert. Der Kern bleibt: Karte nur bei tatsächlich offener Zustimmung, erneute Prüfung, keine Doppelbuchung. Geändert sind: gemeldeter Preis durch eigene Worte (`reportedPrice`), klare Zahlung als Zustimmung (`plainPay`), Gildengebühr nach klarer Zustimmung (`feeConsent`) mit Registrierungskarte; danach ist der Finanzleser auf neuem SHA-Stand wieder eingefroren. Die offene Gebührenzusage (HANDEL-10) ist dort gelöst. COND-01 ist nicht übernommen, weil es den eingefrorenen Leser ändert (HANDEL-12). Der reguläre Stand A0 `851f6278` enthält N9 B nicht und bleibt unverändert.
- **Siehe:** [ENT-417](#ent-417), [ENT-413](#ent-413), [HANDEL-03](#handel-03), [ENT-428](#ent-428), [ENT-430](#ent-430), [HANDEL-10](#handel-10), [HANDEL-12](#handel-12)
- **Belege:** [Fachplan Mechanikverbesserungen §12](../recherche/AVERETH_FACHPLAN_NATURTEST_MECHANIKVERBESSERUNGEN.md#12-nutzerentscheidungen-und-gpt-präzisierungen) · [Umsetzungsbericht Mechanikverbesserungen](../recherche/AVERETH_MECHANIKVERBESSERUNGEN_UMSETZUNG.md) · [Mechanik-Naturtest, Abschlussbericht](../recherche/AVERETH_MECHANIK_NATURTEST_UND_OPTIMIERUNG.md) · [Nutzerentscheidungen D1–D7](../recherche/AVERETH_NUTZERTEST_D1_D7_ENTSCHEIDUNGEN.md)

<a name="ent-426"></a>

### ENT-426 · Test: tatsächliche HUD-Nutzung in kostenlosen Browserproben und künftigen natürlichen Läufen (N10 B)

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan Mechanikverbesserungen nach dem Naturtest, endgültige Auswahl 10.12.2026, mit GPT-Präzisierungen) · **Gültigkeit:** gilt · **Seit:** 10.12.2026 (Fachplan; im Experiment umgesetzt und technisch abgenommen bis `a989a370`; Mechanik-Naturtest bis K17 `3eb7dc23`, natürliche Abnahme §13.10.2 nicht bestanden)
- **Inhalt/Grund:** Kostenlose Originalnachstellung und echte Browser-HUD-Proben (Klick, Composer, Senden; Warrior/Rogue/Mage, Abstand, Wahrnehmung, vor/im Kampf, Freitext/HUD/gemischt, rund 50–60 deterministische Fälle); ein nativer Befehl als Freitext gilt nicht als HUD-Test. Die Runner-Infrastruktur wird so erweitert, dass künftige automatisierte Testspieler zwischen Freitext und verfügbaren HUD-Aktionen über die tatsächliche Oberfläche wählen; Nachweis zunächst mit Skript-Provider. Isolierte Hostprofile, getrennte schreibgeschützte Importquelle, keine persönlichen SillyTavern-Daten. Bezahlte natürliche Läufe nur nach gesonderter Freigabe; Featherless ausschließlich persönlich. Verworfen: A (nur Freitextläufe) und C (nur natürliche Läufe). Umsetzung 10.12.2026 (P6 `a989a370`): HUD-Matrix mit 58 Fällen im echten Browser grün; HUD-fähiger Runner mit Stub- und Skript-Provider nachgewiesen. Mechanik-Naturtest 10.12.2026: Jede Eingabe lief über den echten Browserweg, der Bedienweg ist je Eingabe verzeichnet. HUD-Anteil (nur HUD oder gemischt) 7,4 % in Phase 1, 18,7 % in Phase 3, 23,4 % auf dem Endstand. Acht Runnerkorrekturen (HUD-02/03/04/07/08/09/11/12), kein Produktpfad.
- **Siehe:** [ENT-415](#ent-415), [PROZ-01](#proz-01)
- **Belege:** [Fachplan Mechanikverbesserungen §12](../recherche/AVERETH_FACHPLAN_NATURTEST_MECHANIKVERBESSERUNGEN.md#12-nutzerentscheidungen-und-gpt-präzisierungen) · [Umsetzungsbericht Mechanikverbesserungen](../recherche/AVERETH_MECHANIKVERBESSERUNGEN_UMSETZUNG.md) · [Mechanik-Naturtest, Abschlussbericht](../recherche/AVERETH_MECHANIK_NATURTEST_UND_OPTIMIERUNG.md)

<a name="ent-427"></a>

### ENT-427 · Gezielte Mechanikentwicklungsrunde nach dem Naturtest auf K14 freigegeben

- **Art:** festgelegt · **Entscheider:** Nutzer (Fachplan Mechanikverbesserungen nach dem Naturtest, endgültige Auswahl 10.12.2026, mit GPT-Präzisierungen) · **Gültigkeit:** gilt · **Seit:** 10.12.2026 (Fachplan; im Experiment umgesetzt und technisch abgenommen bis `a989a370`; Mechanik-Naturtest bis K17 `3eb7dc23`, natürliche Abnahme §13.10.2 nicht bestanden)
- **Inhalt/Grund:** Der Nutzer gibt nach Abschluss beider Korrekturrunden (§13.10.4, ENT-415) ausdrücklich eine neue gezielte Produktrunde frei: Umsetzung von N1–N10 (ENT-418–426) und T1–T9 mit technischer Abnahme auf experiment/287-architecture-simplification ab K14 11d7ab1b. Keine Wiedereröffnung der Architekturtransformation, keine allgemeine Architekturforschung, keine reguläre Versionsanhebung, keine Produktübernahme, keine Umstellung des geltenden Designkanons (nur Kanonentwurf), Providerbudget 0 USD, keine natürlichen oder persönlichen Tests in dieser Runde; nach technischer Abnahme stoppen. Kategorie-4-Befunde bleiben zurückgestellt. Pragmatik: ein funktionierendes, verständliches Grundsystem; kleine erzählerische Ungenauigkeiten sind hinnehmbar, wenn ihre Absicherung mehr Komplexität als Nutzen kostet. Umsetzung und technische Abnahme abgeschlossen 10.12.2026 (P0–P6 bis `a989a370`), Runde beendet. Empfehlung GO für einen gesondert zu beauftragenden natürlichen OpenRouter-Test; der persönliche Featherless-Test bleibt NO-GO. Mechanik-Naturtest 10.12.2026 (gesondert beauftragt, OpenRouter, 2,861 USD): 41 Experimente, 33 Produktänderungen bis K17 `3eb7dc23`; Zielwerte §13.10.2 nicht erreicht, NO-GO für den persönlichen Test bleibt (Empfehlung).
- **Siehe:** [ENT-415](#ent-415), [ENT-411](#ent-411), [ENT-418](#ent-418), [ENT-419](#ent-419), [ENT-420](#ent-420), [ENT-421](#ent-421), [ENT-422](#ent-422), [ENT-423](#ent-423), [ENT-424](#ent-424), [ENT-425](#ent-425), [ENT-426](#ent-426)
- **Belege:** [Fachplan Mechanikverbesserungen §12](../recherche/AVERETH_FACHPLAN_NATURTEST_MECHANIKVERBESSERUNGEN.md#12-nutzerentscheidungen-und-gpt-präzisierungen) · [Umsetzungsbericht Mechanikverbesserungen](../recherche/AVERETH_MECHANIKVERBESSERUNGEN_UMSETZUNG.md) · [Mechanik-Naturtest, Abschlussbericht](../recherche/AVERETH_MECHANIK_NATURTEST_UND_OPTIMIERUNG.md)

<a name="ent-428"></a>

### ENT-428 · Gildenregistrierung: klare Zustimmung zur bekannten Gebühr meldet an, sonst Registrierungskarte (D1 C)

- **Art:** festgelegt · **Entscheider:** Nutzer (Auftrag „Designvereinfachungen, nutzerorientierter OpenRouter-Naturtest und experimentelle Weiterentwicklung“, 10.12.2026) · **Gültigkeit:** gilt · **Seit:** 10.12.2026 (Nutzerauftrag; im Experiment umgesetzt ab `f15fd527`, empfohlener Experimentstand N8 `b7dc9559`, keine Produktübernahme)
- **Inhalt/Grund:** D1 Variante C: Eine eindeutige Zustimmung zur kanonischen Gildengebühr meldet direkt an. Nur bei tatsächlich unklarer Zustimmung gibt es eine Bestätigungskarte. Der gewohnte Ablauf des Spielers bleibt: beim Schreiber nach der Registrierung fragen, die Gebühr erfahren, mit einer kurzen Handlung wie „*i pay and finish the registration*“ bezahlen. Die Gebühr wird nie als Wissen unterstellt; sobald sie im Spiel genannt wurde, ist das kanonische Angebot mechanisch verfügbar. Mitgliedschaft, einmalige Gebühr, Guthaben und Plakette bleiben geschützt. Umsetzung im Experiment (`f15fd527`): Zahlung der bekannten Gebühr ohne Frage, Zweifel, Ablehnung, Bedingung oder Aufschub ist Zustimmung (`feeConsent`, Planerpfad); alles andere am Schalter wird zur Registrierungskarte (`#pay <id>`); eine von der Firewall verworfene erzählte Gebühr öffnet das Kanonangebot zum Kanonpreis; Plakette und Rang vergibt weiter allein `registerEvents`. Nachkorrektur REG-01 (N3 `a8fe547c`): eigene Zahlworte bei offener Registrierungskarte. Ersetzt im Experiment die englischen Lesarten der Gebührenzusage im Planerpfad (KR2-02 `agreesToAmount`, P1-HAN-02 `feeStated`, `payArgument will`) und die Planerregel „information question, not registration consent“; setzt HANDEL-10 um. Natürliches Ergebnis: angemeldet in Phase 1 in 10 von 11, in Phase 2 in 12 von 12 und auf N8 in 9 von 9 Läufen, jeweils genau einmal 20 Gold, ohne Fehlbuchung. Keine Produktübernahme: A0 `851f6278` bleibt der reguläre Stand; empfohlener Experimentstand N8 `b7dc9559`.
- **Siehe:** [HANDEL-10](#handel-10), [ENT-425](#ent-425), [ENT-413](#ent-413), [ENT-429](#ent-429), [ENT-430](#ent-430), [ENT-431](#ent-431), [ENT-432](#ent-432), [ENT-433](#ent-433), [ENT-434](#ent-434)
- **Belege:** [Nutzerentscheidungen D1–D7](../recherche/AVERETH_NUTZERTEST_D1_D7_ENTSCHEIDUNGEN.md) · [Nutzertest, Abschlussbericht](../recherche/AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md) · [Nutzertest, Änderungsindex](../recherche/AVERETH_NUTZERTEST_AENDERUNGSINDEX.md) · [Archiv Nutzertest](../testrun_10b/openrouter-20261211-nutzertest/README.md)

<a name="ent-429"></a>

### ENT-429 · Händlerpreise: Händler dürfen Angebot und Preis ändern, geschützt ist der angenommene Kauf (D2 B)

- **Art:** festgelegt · **Entscheider:** Nutzer (Auftrag „Designvereinfachungen, nutzerorientierter OpenRouter-Naturtest und experimentelle Weiterentwicklung“, 10.12.2026) · **Gültigkeit:** gilt · **Seit:** 10.12.2026 (Nutzerauftrag; im Experiment umgesetzt ab `f15fd527`, empfohlener Experimentstand N8 `b7dc9559`, keine Produktübernahme)
- **Inhalt/Grund:** D2 Variante B: Händler dürfen Angebote und Preise ändern. Geschützt ist der Preis einer konkreten, vom Spieler bereits angenommenen Kaufentscheidung, nicht jeder irgendwann genannte Preis. Keine ungefragte höhere Abbuchung; ein abweichendes Angebot ist eine neue Entscheidung des Spielers. PRICE-01/02/03 werden nicht durch weitere Wortähnlichkeitsheuristiken fortgeführt. Umsetzung im Experiment (`f15fd527`): Block „PRICE STANDS“ (`.282 K6 S13`), PRICE-01 `listsMore`, PRICE-02 `closest` und Hinweis HAN-05 entfernt; ein neues Angebot ersetzt das alte (`repriced`); gebucht wird nur, was er annimmt. Ersetzt im Experiment ENT-376 (S13-B) und den S13-Teil von ENT-383; HANDEL-11 ist damit gegenstandslos. Natürliches Ergebnis: Neu genannte Preise wurden zum neuen Preis gekauft (N2-M-42003 #28, N4-M-42009 #37, auf N8 P3-W-43001-N8 #23), keine höhere Abbuchung als angenommen, kein Preiswächter mehr nötig. Offen bleibt der Listenpreis gewöhnlicher F-Ausrüstung (HANDEL-14). Keine Produktübernahme: A0 `851f6278` bleibt der reguläre Stand; empfohlener Experimentstand N8 `b7dc9559`.
- **Siehe:** [ENT-376](#ent-376), [ENT-383](#ent-383), [HANDEL-11](#handel-11), [HANDEL-04](#handel-04), [HANDEL-14](#handel-14), [ENT-428](#ent-428), [ENT-430](#ent-430), [ENT-431](#ent-431), [ENT-432](#ent-432), [ENT-433](#ent-433), [ENT-434](#ent-434)
- **Belege:** [Nutzerentscheidungen D1–D7](../recherche/AVERETH_NUTZERTEST_D1_D7_ENTSCHEIDUNGEN.md) · [Nutzertest, Abschlussbericht](../recherche/AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md) · [Nutzertest, Änderungsindex](../recherche/AVERETH_NUTZERTEST_AENDERUNGSINDEX.md) · [Archiv Nutzertest](../testrun_10b/openrouter-20261211-nutzertest/README.md)

<a name="ent-430"></a>

### ENT-430 · Allgemeiner Handel: Planer und Extraktor vertrauen, Karten nur bei Unklarem (D3 B)

- **Art:** festgelegt · **Entscheider:** Nutzer (Auftrag „Designvereinfachungen, nutzerorientierter OpenRouter-Naturtest und experimentelle Weiterentwicklung“, 10.12.2026) · **Gültigkeit:** gilt · **Seit:** 10.12.2026 (Nutzerauftrag; im Experiment umgesetzt ab `694ec6fc`, empfohlener Experimentstand N8 `b7dc9559`, keine Produktübernahme)
- **Inhalt/Grund:** D3 Variante B: Planer und Extraktor bei natürlichen Handelsgesprächen stärker vertrauen und unnötige sprachliche Beweisanforderungen abbauen. Eindeutige Geschäfte gehen direkt, mehrdeutige über die vorhandenen Bestätigungskarten. Die Engine bleibt verantwortlich für Geldbewegungen, Mengen, Besitz, Guthaben, verfügbare Waren, autorisierte Zustimmung und Doppelbuchungsschutz. Keine neue Handelsarchitektur. Umsetzung im Experiment (`694ec6fc`, Nachtrag `a4f346c6`, N2-02 und N2-10 in `65d26460`; später TAKE-01, RCPT-01, SHOWN-01): Ein gemeldeter Preis bindet, wenn die eigenen Worte ihn nennen (`reportedPrice`); eine klare Zahlung genau in Höhe offener Zeilen kauft diese Zeilen (`exactPicks`, mit Mengenprüfung); klare Zahlung mit eigenem Zahlwort ist Zustimmung (`plainPay`); Kauf mit Obergrenze bei teilweise festen Preisen; eine Verkaufskarte für die Partie an denselben Käufer; das Nehmen angebotener Ware ergibt „NOT TAKEN“ und die Kaufkarte. Der eingefrorene Finanzleser (ENT-425) wurde dafür einmal geöffnet und ist auf neuem SHA-Stand wieder eingefroren. Nicht in D3: Anzahlungen (HANDEL-15). Natürliches Ergebnis: auf N8 8 Käufe und 1 Verkauf direkt und mit richtigem Betrag gebucht, in Phase 2 15 von 16 Handelsbuchungen mit richtigem Betrag, Geld nie doppelt gebucht; bedingte Formulierungen bleiben eine Schwäche (HANDEL-12). Keine Produktübernahme: A0 `851f6278` bleibt der reguläre Stand; empfohlener Experimentstand N8 `b7dc9559`.
- **Siehe:** [ENT-425](#ent-425), [ENT-417](#ent-417), [ENT-360](#ent-360), [HANDEL-12](#handel-12), [HANDEL-13](#handel-13), [HANDEL-15](#handel-15), [HANDEL-16](#handel-16), [HANDEL-17](#handel-17), [ENT-428](#ent-428), [ENT-429](#ent-429), [ENT-431](#ent-431), [ENT-432](#ent-432), [ENT-433](#ent-433), [ENT-434](#ent-434)
- **Belege:** [Nutzerentscheidungen D1–D7](../recherche/AVERETH_NUTZERTEST_D1_D7_ENTSCHEIDUNGEN.md) · [Nutzertest, Abschlussbericht](../recherche/AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md) · [Nutzertest, Änderungsindex](../recherche/AVERETH_NUTZERTEST_AENDERUNGSINDEX.md) · [Archiv Nutzertest](../testrun_10b/openrouter-20261211-nutzertest/README.md)

<a name="ent-431"></a>

### ENT-431 · Bergungsaufträge: der Gegenstand zählt, nicht der Ort (D4 C mit Nutzerpräzisierung)

- **Art:** festgelegt · **Entscheider:** Nutzer (Auftrag „Designvereinfachungen, nutzerorientierter OpenRouter-Naturtest und experimentelle Weiterentwicklung“, 10.12.2026) · **Gültigkeit:** gilt · **Seit:** 10.12.2026 (Nutzerauftrag; im Experiment umgesetzt ab `74c12d66`, empfohlener Experimentstand N8 `b7dc9559`, keine Produktübernahme)
- **Inhalt/Grund:** D4 Variante C mit Nutzerpräzisierung: Bei gewöhnlichen Bergungsaufträgen steht der gesuchte Gegenstand im Mittelpunkt, nicht der Ort. Ein genannter Fund- oder Suchort ist ein erzählerischer Hinweis, keine mechanische Voraussetzung. Lässt der Narrator den Gegenstand glaubwürdig anderswo finden und meldet der Extraktor den Fund, ist der Auftrag erfüllbar. Präzisierungen: Eine bloße Erwähnung ist kein Fund; der Gegenstand wird eindeutig gespeichert, ohne unnötige Kopien; keine doppelte Abgabe oder Auszahlung; tatsächliche Hindernisse (geschlossene Behälter, erforderliche Zugänge, ausdrücklich verlangte Suchproben) bleiben; andere Questtypen behalten ihre Voraussetzungen; REACH-Pflichten, die nur den vermuteten Fundort erzwingen, entfallen; keine Mikrogeografie und kein Nähesystem. Der Nutzer will die großzügigere Regel zunächst praktisch ausprobieren. Umsetzung im Experiment (`74c12d66`, Merge `7d7046c7`; N2-06 in `65d26460`): Story-Funde eines Quest-Ankers ohne Suchgebietsprüfung, die eigene Engine-Suche bleibt an das Gebiet gebunden; Bindeweg `held` (`recovery.js`); `object.new` mit `for_quest` bindet die reservierte Identität statt einer Kopie; REACH fällt aus dem vollen Ziel eines Bergungsauftrags; Anzeige „verloren bei: X; ein Fund anderswo zählt auch“. Ersetzt im Experiment für gewöhnliche Bergung die Suchgebietsprüfung `inScope` und das Pflicht-REACH; setzt QUEST-15 um; ENT-119 ist dort überholt und bleibt Zielrichtung für Aufträge mit echter Ortspflicht. Natürliches Ergebnis: Fund anderswo gebunden (N3-W-42004 #78/#79), Funde am Verlustort ohne REACH-Pflicht abgegeben (P3-R-43002-N8-T3 #74–#77, 60 Gold einmal); keine bloße Erwähnung als Fund, keine Kopie, keine doppelte Auszahlung. Offen: Übergabe am Schalter (QUEST-16), gekaufte Gegenstände (QUEST-17), Bindung eines aufgehobenen Gegenstands (QUEST-18). Keine Produktübernahme: A0 `851f6278` bleibt der reguläre Stand; empfohlener Experimentstand N8 `b7dc9559`.
- **Siehe:** [QUEST-15](#quest-15), [ENT-119](#ent-119), [ENT-409](#ent-409), [QUEST-16](#quest-16), [QUEST-17](#quest-17), [QUEST-18](#quest-18), [ENT-428](#ent-428), [ENT-429](#ent-429), [ENT-430](#ent-430), [ENT-432](#ent-432), [ENT-433](#ent-433), [ENT-434](#ent-434)
- **Belege:** [Nutzerentscheidungen D1–D7](../recherche/AVERETH_NUTZERTEST_D1_D7_ENTSCHEIDUNGEN.md) · [Nutzertest, Abschlussbericht](../recherche/AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md) · [Nutzertest, Änderungsindex](../recherche/AVERETH_NUTZERTEST_AENDERUNGSINDEX.md) · [Archiv Nutzertest](../testrun_10b/openrouter-20261211-nutzertest/README.md)

<a name="ent-432"></a>

### ENT-432 · Weltidentitäten: vorhandene IDs nutzen, keine neue Identitätsarchitektur, harmlose Dubletten hinnehmen (D5 B)

- **Art:** festgelegt · **Entscheider:** Nutzer (Auftrag „Designvereinfachungen, nutzerorientierter OpenRouter-Naturtest und experimentelle Weiterentwicklung“, 10.12.2026) · **Gültigkeit:** gilt · **Seit:** 10.12.2026 (Nutzerauftrag; im Experiment ohne eigenen Commit, Einzelfälle bis N4 `2dc1cfc3`, empfohlener Experimentstand N8 `b7dc9559`, keine Produktübernahme)
- **Inhalt/Grund:** D5 Variante B: Wiederverwendung etablierter NPCs, Orte und Gegenstände bei tatsächlichem Bedarf über vorhandene IDs, Namen und Kontext verbessern. Gelegentliche harmlose Dubletten und erzählerische Ungenauigkeiten sind akzeptabel. Keine neue Identitätsarchitektur, keine vorsorglichen Ablehnungsregeln; Vorrang haben Fälle mit Spielproblemen, falschen mechanischen Folgen oder wiederkehrenden Blockaden. Umsetzung im Experiment ohne eigenen Commit, nur Fälle mit mechanischer Folge: N2-06 und N2-08 (`65d26460`), `for_quest` bindet die reservierte Identität (D4), BACK-01 und KIND-01 (N4 `2dc1cfc3`). BACK-01 ersetzt die vorsorgliche Ablehnung „welches ist unklar“ bei der Rückkehr zu zurückgelassenen Tieren (Patch 5): zeigt die Erzählung weniger Tiere, sind es welche von ihnen. Harmlose NPC-Dubletten sind Befundklasse 3, keine Fehlbuchung. Natürliches Ergebnis: NPC-Wiederverwendung Phase 1 51/52, Phase 2 273/278, N8 115/118 ohne neue Architektur; Orte bleiben schwächer (Ortskontinuität auf N8 11/20, WELT-32). Keine Produktübernahme: A0 `851f6278` bleibt der reguläre Stand; empfohlener Experimentstand N8 `b7dc9559`.
- **Siehe:** [NPC-02](#npc-02), [WELT-31](#welt-31), [WELT-32](#welt-32), [ENT-428](#ent-428), [ENT-429](#ent-429), [ENT-430](#ent-430), [ENT-431](#ent-431), [ENT-433](#ent-433), [ENT-434](#ent-434)
- **Belege:** [Nutzerentscheidungen D1–D7](../recherche/AVERETH_NUTZERTEST_D1_D7_ENTSCHEIDUNGEN.md) · [Nutzertest, Abschlussbericht](../recherche/AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md) · [Nutzertest, Änderungsindex](../recherche/AVERETH_NUTZERTEST_AENDERUNGSINDEX.md) · [Archiv Nutzertest](../testrun_10b/openrouter-20261211-nutzertest/README.md)

<a name="ent-433"></a>

### ENT-433 · HUD und Freitext: Widerspruch erklären statt selbst entscheiden, Planerrauschen blockiert nicht (D6 C)

- **Art:** festgelegt · **Entscheider:** Nutzer (Auftrag „Designvereinfachungen, nutzerorientierter OpenRouter-Naturtest und experimentelle Weiterentwicklung“, 10.12.2026) · **Gültigkeit:** gilt · **Seit:** 10.12.2026 (Nutzerauftrag; im Experiment umgesetzt ab `f28ad574`, empfohlener Experimentstand N8 `b7dc9559`, keine Produktübernahme)
- **Inhalt/Grund:** D6 Variante C: Bei einem tatsächlichen Widerspruch zwischen ausgewählter HUD-Aktion und getipptem Text entscheidet die Engine nicht eigenmächtig. Die Rückmeldung nennt die ausgewählte Aktion, den Widerspruch und einen einfachen Korrekturweg; interne Fehlermeldungen allein reichen nicht. Rollenspieltext neben HUD-Aktionen bleibt erlaubt. Umsetzung im Experiment (`f28ad574`, Merge `315f6773`; HUD-15/HUD-16 in N3 `a8fe547c`, HUD-18 in N5 `4f58f7d3`, HUD-19 in N6 `adb2d3ca`, HUD-20 in N7 `d676a605`): Meldung „Nicht ausgeführt – HUD-Auswahl und Text widersprechen sich …“ mit Auswahl, Textzitat, Widerspruch und Korrekturwegen, interne Ursache als `code`; leere Zusatzfelder, ein offener Kapitulationsadressat und ein leerer Plan mit vollständiger Bindung blockieren nicht mehr; eine weitere Kampfhandlung neben der Auswahl wird vor der Ausführung erkannt. Vereinfacht im Experiment den HUD-Abgleich, nach dem jedes Zusatzfeld, ein abweichender Kapitulationsadressat oder ein leerer Plan mit Bindung zur Ablehnung mit internem Text führte; setzt UI-29 um. Offene Grundregeln: UI-30. Natürliches Ergebnis: Echte Widersprüche wurden mit Auswahl, Textzitat und Ausweg abgelehnt, die Engine wählte nie selbst, 0 Fehlbuchungen; Planerrauschen blockierte nicht mehr. Keine Produktübernahme: A0 `851f6278` bleibt der reguläre Stand; empfohlener Experimentstand N8 `b7dc9559`.
- **Siehe:** [UI-29](#ui-29), [ENT-426](#ent-426), [UI-30](#ui-30), [ENT-428](#ent-428), [ENT-429](#ent-429), [ENT-430](#ent-430), [ENT-431](#ent-431), [ENT-432](#ent-432), [ENT-434](#ent-434)
- **Belege:** [Nutzerentscheidungen D1–D7](../recherche/AVERETH_NUTZERTEST_D1_D7_ENTSCHEIDUNGEN.md) · [Nutzertest, Abschlussbericht](../recherche/AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md) · [Nutzertest, Änderungsindex](../recherche/AVERETH_NUTZERTEST_AENDERUNGSINDEX.md) · [Archiv Nutzertest](../testrun_10b/openrouter-20261211-nutzertest/README.md)

<a name="ent-434"></a>

### ENT-434 · Abnahmestufen: persönlicher Entwicklungsspieltest getrennt von Produkt- und Beta-Abnahme (D7 B)

- **Art:** festgelegt · **Entscheider:** Nutzer (Auftrag „Designvereinfachungen, nutzerorientierter OpenRouter-Naturtest und experimentelle Weiterentwicklung“, 10.12.2026) · **Gültigkeit:** gilt · **Seit:** 10.12.2026 (Nutzerauftrag; Bewertungsverfahren des Nutzertests, keine Produktänderung)
- **Inhalt/Grund:** D7 Variante B: Künftig wird zwischen der Eignung für einen persönlichen Entwicklungsspieltest und der abschließenden Produkt- bzw. späteren Beta-Abnahme unterschieden. Die Zielwerte nach §13.10.2 (≥ 95 % unmittelbarer Erfolg, ≥ 99 % Wiederherstellung, keine wiederkehrenden längeren Blockaden, keine geschützten Fehlbuchungen, ≥ 90 % NPC-Wiederverwendung, vollständige technische Integrität) bleiben langfristige Qualitätsziele, sind aber nicht mehr sämtlich Voraussetzung für einen persönlichen Entwicklungsspieltest. Vorläufige Kriterien dafür: ≥ 85 % unmittelbar erfolgreiche legitime Handlungen; Wiederherstellungsquote gemessen, ohne starre Grenze; mindestens eine freie Langkampagne je Klasse auf demselben Abschlussprodukt; keine wiederkehrenden schwerwiegenden Blockaden; keine produktbedingten Kampagnenabbrüche; keine relevanten geschützten Fehlbuchungen in der abschließenden natürlichen Stichprobe; alle messbaren technischen Speicher- und Revisionsprüfungen bestanden; harmlose NPC-Dubletten und Erzählfehler tolerierbar, solange sie die Spielbarkeit nicht wesentlich beeinträchtigen. Die 85 % allein sind kein ausreichender Nachweis. Umsetzung: nur Bewertungsverfahren (Raster `RUBRIC.md`, Aggregation `nu_aggregate.py`) und Abschlussurteil mit getrennten Stufen, keine Produktänderung. Natürliches Ergebnis auf N8: sechs von acht Kriterien erfüllt, Langkampagne Mage mit Einschränkung (64 Eingaben), Blockaden weitgehend; danach für einen persönlichen Entwicklungsspieltest geeignet, mit bekannten Fehlern (Einschätzung, keine Freigabe; die Entscheidung liegt beim Nutzer). Die Produktziele sind nicht erreicht (89,2 % sofort, 57,5 % Wiederherstellung). Keine Produktübernahme: A0 `851f6278` bleibt der reguläre Stand; empfohlener Experimentstand N8 `b7dc9559`.
- **Siehe:** [ENT-427](#ent-427), [ENT-415](#ent-415), [ENT-411](#ent-411), [ENT-428](#ent-428), [ENT-429](#ent-429), [ENT-430](#ent-430), [ENT-431](#ent-431), [ENT-432](#ent-432), [ENT-433](#ent-433)
- **Belege:** [Nutzerentscheidungen D1–D7](../recherche/AVERETH_NUTZERTEST_D1_D7_ENTSCHEIDUNGEN.md) · [Nutzertest, Abschlussbericht](../recherche/AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md) · [Nutzertest, Änderungsindex](../recherche/AVERETH_NUTZERTEST_AENDERUNGSINDEX.md) · [Archiv Nutzertest](../testrun_10b/openrouter-20261211-nutzertest/README.md) · [Nutzertest, Testspielerprofil](../recherche/AVERETH_NUTZERTEST_SPIELERPROFIL.md)

<a name="ent-435"></a>

### ENT-435 · Finanzleser für gezielte Vereinfachungen freigegeben (E1 C)

- **Art:** festgelegt · **Entscheider:** Nutzer (Nutzerentscheidungen E1–E6 nach dem GPT-Gegenreview, 11.12.2026) · **Gültigkeit:** gilt · **Seit:** 11.12.2026 (Nutzerentscheidung nach GPT-Gegenreview)
- **Inhalt/Grund:** E1 Variante C: Der Finanzleser darf gezielt vereinfacht werden. Echte offene Bedingungen sind von bereits erfüllten Bedingungen und bloßen sprachlichen Wendungen zu unterscheiden; D3 (direkte klare Geschäfte, Karte bei echter Unklarheit) wird umgesetzt. Keine Pflicht, den alten Stand des Finanzlesers technisch festzuhalten. Umsetzungsstand: beschlossen, nicht implementiert; Umsetzung bewusst zurückgestellt (ENT-441, Auftrag N9): nicht Voraussetzung für den persönlichen Usertest.
- **Siehe:** [ENT-430](#ent-430), [ENT-441](#ent-441), [HANDEL-12](#handel-12)
- **Belege:** [Nutzertest, GPT-Gegenreview und E1–E6 (§17)](../recherche/AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md) · [N9 Abschlusskorrektur](../recherche/AVERETH_N9_ABSCHLUSSKORREKTUR.md)

<a name="ent-436"></a>

### ENT-436 · Übergabe des Questgegenstands an den Gildenschreiber ist Abgabe (E2 A)

- **Art:** festgelegt · **Entscheider:** Nutzer (Nutzerentscheidungen E1–E6 nach dem GPT-Gegenreview, 11.12.2026) · **Gültigkeit:** gilt · **Seit:** 11.12.2026 (Nutzerentscheidung nach GPT-Gegenreview)
- **Inhalt/Grund:** E2 Variante A: Eine eindeutige Übergabe des zugehörigen aktiven Questgegenstands an den zuständigen Gildenschreiber gilt als Abgabe, sofern nicht ausdrücklich anders beabsichtigt. Normale mechanische Abgabe- und Auszahlungsprüfung und Einmaligkeit bleiben. Grundlage einer späteren Wiederaufnahme der Bergungsaufträge (ENT-442). Umsetzungsstand: beschlossen, nicht implementiert; Umsetzung bewusst zurückgestellt (ENT-441, Auftrag N9): nicht Voraussetzung für den persönlichen Usertest.
- **Siehe:** [ENT-431](#ent-431), [ENT-441](#ent-441), [ENT-442](#ent-442), [QUEST-16](#quest-16)
- **Belege:** [Nutzertest, GPT-Gegenreview und E1–E6 (§17)](../recherche/AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md) · [N9 Abschlusskorrektur](../recherche/AVERETH_N9_ABSCHLUSSKORREKTUR.md)

<a name="ent-437"></a>

### ENT-437 · Kampfbalance beibehalten (E3 A)

- **Art:** festgelegt · **Entscheider:** Nutzer (Nutzerentscheidungen E1–E6 nach dem GPT-Gegenreview, 11.12.2026) · **Gültigkeit:** gilt · **Seit:** 11.12.2026 (Nutzerentscheidung nach GPT-Gegenreview)
- **Inhalt/Grund:** E3 Variante A: Die bisherige Schwierigkeit bleibt; keine Absenkung der Gegnerstärke und keine neue Balanceüberarbeitung allein aufgrund der LLM-Läufe. Tatsächliche Kampf- und Fluchtfehler bleiben korrigierbar. Umsetzungsstand: erfüllt, indem nichts geändert wird; N9 ändert keine Balance.
- **Siehe:** [ENT-441](#ent-441), [KAMPF-21](#kampf-21)
- **Belege:** [Nutzertest, GPT-Gegenreview und E1–E6 (§17)](../recherche/AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md) · [N9 Abschlusskorrektur](../recherche/AVERETH_N9_ABSCHLUSSKORREKTUR.md)

<a name="ent-438"></a>

### ENT-438 · Gewöhnliche Stückwaren ausreichend verfügbar (E4 B)

- **Art:** festgelegt · **Entscheider:** Nutzer (Nutzerentscheidungen E1–E6 nach dem GPT-Gegenreview, 11.12.2026) · **Gültigkeit:** gilt · **Seit:** 11.12.2026 (Nutzerentscheidung nach GPT-Gegenreview)
- **Inhalt/Grund:** E4 Variante B: Gewöhnliche Stückwaren ohne ausdrückliche Mengenbeschränkung gelten als ausreichend verfügbar. Einzelstücke und ausdrücklich begrenzter Vorrat bleiben begrenzt. Wegen geringer praktischer Relevanz kein eigenes Warenwirtschaftssystem und nur eine kleine Änderung. Umsetzungsstand: beschlossen, nicht implementiert; Umsetzung bewusst zurückgestellt (ENT-441, Auftrag N9): nicht Voraussetzung für den persönlichen Usertest.
- **Siehe:** [ENT-430](#ent-430), [ENT-441](#ent-441), [HANDEL-13](#handel-13)
- **Belege:** [Nutzertest, GPT-Gegenreview und E1–E6 (§17)](../recherche/AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md) · [N9 Abschlusskorrektur](../recherche/AVERETH_N9_ABSCHLUSSKORREKTUR.md)

<a name="ent-439"></a>

### ENT-439 · Listenpreis gewöhnlicher Ausrüstung ist Orientierung (E5 B)

- **Art:** festgelegt · **Entscheider:** Nutzer (Nutzerentscheidungen E1–E6 nach dem GPT-Gegenreview, 11.12.2026) · **Gültigkeit:** gilt · **Seit:** 11.12.2026 (Nutzerentscheidung nach GPT-Gegenreview)
- **Inhalt/Grund:** E5 Variante B: Der Listenpreis ist Orientierung und ersetzt einen glaubwürdigen konkreten Händlerpreis nicht zwingend. D2 und der Schutz des akzeptierten Preises gelten; keine allgemeine Ökonomie-Neubalance. Umsetzungsstand: beschlossen, nicht implementiert; Umsetzung bewusst zurückgestellt (ENT-441, Auftrag N9): nicht Voraussetzung für den persönlichen Usertest.
- **Siehe:** [ENT-429](#ent-429), [ENT-441](#ent-441), [HANDEL-14](#handel-14)
- **Belege:** [Nutzertest, GPT-Gegenreview und E1–E6 (§17)](../recherche/AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md) · [N9 Abschlusskorrektur](../recherche/AVERETH_N9_ABSCHLUSSKORREKTUR.md)

<a name="ent-440"></a>

### ENT-440 · Kauf des tatsächlichen Questgegenstands erlaubt (E6 B)

- **Art:** festgelegt · **Entscheider:** Nutzer (Nutzerentscheidungen E1–E6 nach dem GPT-Gegenreview, 11.12.2026) · **Gültigkeit:** gilt · **Seit:** 11.12.2026 (Nutzerentscheidung nach GPT-Gegenreview)
- **Inhalt/Grund:** E6 Variante B: Der tatsächliche zugehörige Questgegenstand darf rechtmäßig gekauft oder zurückgekauft werden; nicht irgendein ähnlich benannter Gegenstand. Eindeutige Questidentität, tatsächlicher Besitz und einmalige Abgabe und Auszahlung bleiben. Grundlage einer späteren Wiederaufnahme der Bergungsaufträge (ENT-442). Umsetzungsstand: beschlossen, nicht implementiert; Umsetzung bewusst zurückgestellt (ENT-441, Auftrag N9): nicht Voraussetzung für den persönlichen Usertest.
- **Siehe:** [ENT-431](#ent-431), [ENT-441](#ent-441), [ENT-442](#ent-442), [QUEST-17](#quest-17)
- **Belege:** [Nutzertest, GPT-Gegenreview und E1–E6 (§17)](../recherche/AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md) · [N9 Abschlusskorrektur](../recherche/AVERETH_N9_ABSCHLUSSKORREKTUR.md)

<a name="ent-441"></a>

### ENT-441 · Abschlusskorrektur N9: Priorisierung vor dem persönlichen Usertest

- **Art:** festgelegt · **Entscheider:** Nutzer (Auftrag „Gezielter Abschlusskorrekturpatch N9 vor persönlichem Usertest“, 11.12.2026) · **Gültigkeit:** gilt · **Seit:** 11.12.2026 (Nutzerauftrag; im Experiment umgesetzt bis `62ab7868`)
- **Inhalt/Grund:** Verbindlicher Umfang: N9-01 RETURN-01 (WELT-31), N9-02 HUD-Annäherung vor einem aktiven Kampf (KAMPF-23, nur dieser Teil), N9-03 Wiederverwendung bekannter Orte (WELT-32, ohne neue Geografie- oder Namensarchitektur), N9-04 Bergungsaufträge vorübergehend pausieren (ENT-442). Bewusst zurückgestellt: Finanzleser/COND-01 (ENT-435), Zahlungsformulierungen und Kartenverfall (HANDEL-17), WAGE-01 und OFFER-PAID (HANDEL-16), Stückwaren (ENT-438) und Anzahlungen (HANDEL-15), Listenpreise (ENT-439), Bindung aufgehobener Auftragsgegenstände (QUEST-18), GIVE-DESK (ENT-436), Kauf von Questgegenständen (ENT-440), kleine Besitzdubletten, rein erzählerische Kampfmeldungen, Kampfbalance (ENT-437), Schleichen/Überfall (KAMPF-22), HUD-Grundregeln (UI-30), Spielerprofil v4 und Runneroptimierungen. E1–E6 bleiben dokumentiert, ihre Umsetzung ist keine Voraussetzung für den persönlichen Usertest. Ziel: stabile spielbare Grundlage, keine weitere Optimierungsschleife. Umsetzung auf dem Experimentbranch (`8a34bd0b`–`62ab7868`), keine Produktübernahme, keine Versionsanhebung, keine Installation.
- **Siehe:** [ENT-434](#ent-434), [ENT-435](#ent-435), [ENT-436](#ent-436), [ENT-437](#ent-437), [ENT-438](#ent-438), [ENT-439](#ent-439), [ENT-440](#ent-440), [ENT-442](#ent-442), [WELT-31](#welt-31), [WELT-32](#welt-32), [KAMPF-23](#kampf-23)
- **Belege:** [N9 Abschlusskorrektur](../recherche/AVERETH_N9_ABSCHLUSSKORREKTUR.md) · [Nutzertest, GPT-Gegenreview und E1–E6 (§17)](../recherche/AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md)

<a name="ent-442"></a>

### ENT-442 · Bergungsaufträge auf neuen Gildenbrettern vorübergehend pausiert (N9-04)

- **Art:** festgelegt · **Entscheider:** Nutzer (Auftrag „Gezielter Abschlusskorrekturpatch N9 vor persönlichem Usertest“, 11.12.2026) · **Gültigkeit:** gilt · **Seit:** 11.12.2026 (Nutzerauftrag; im Experiment umgesetzt in `670d8bfb`)
- **Inhalt/Grund:** Neue Gildenbretter bieten keine gewöhnlichen Bergungsaufträge (RECOVER) mehr an; der variable Platz bietet nur „reach“ (Prompt, Form und Prüfung), eine Bergungsantwort gibt ihren Platz der Ersatzjagd. Ein Schalter in `content/rules.json` (`guild.board.variable.families.recover.paused`), ausgewertet in `guild.js` offeredFamilies; alle Generierungspfade (Brettprofil, Brettprompt, Prüfung beim Buchen) lesen ihn. Produktcode, Mechanik und Tests bleiben (die Mechaniktests bieten die Bergung ausdrücklich an); keine Migration oder Löschung bestehender Aufträge; Loot, Gegenstände, Truhen, Handel und andere Auftragsarten unverändert. Umsetzungsstand: implementiert im Experiment (`670d8bfb`), nicht im regulären Stand A0.
- **Wiederaufnahme nur:** Nach einer Überarbeitung auf Grundlage von D4 (ENT-431), E2 (ENT-436) und E6 (ENT-440): `paused` entfernen.
- **Siehe:** [ENT-431](#ent-431), [ENT-436](#ent-436), [ENT-440](#ent-440), [ENT-441](#ent-441), [QUEST-15](#quest-15)
- **Belege:** [N9 Abschlusskorrektur](../recherche/AVERETH_N9_ABSCHLUSSKORREKTUR.md) · [Nutzertest, GPT-Gegenreview und E1–E6 (§17)](../recherche/AVERETH_NUTZERTEST_UND_SPIELERPROFIL.md)

<a name="ent-443"></a>

### ENT-443 · Gewöhnliche Jagdsuche ohne PER-Probe; sichtbare Spuren ohne Probe verfolgen, fortgesetzte Jagd erreicht das Tier (N10-01)

- **Art:** festgelegt · **Entscheider:** Nutzer (Auftrag „Avereth – N10: Vereinfachung der Jagdsuche und Aufwertung von PER“ nach Nutzertest 27, 11.12.2026) · **Gültigkeit:** gilt · **Seit:** 11.12.2026 (Nutzerauftrag N10; im Experiment umgesetzt in `7d692727`)
- **Inhalt/Grund:** Nutzertest 27 (N9): eine Wolfsjagd der Stufe 1 brauchte sieben PER-Suchwürfe und ergab trotz Erfolg keine Begegnung; das Verfolgen der Spuren verlangte weitere Entdeckungswürfe. Entscheidung: Eine gewöhnliche Jagd auf Monster oder Tiere außerhalb von Dungeons würfelt nicht. Der Erzähler zeigt Fund, Spur oder Begegnung; sichtbare Spuren werden ohne Probe verfolgt; eine ausdrücklich fortgesetzte Jagd führt rasch zu einer konkreten spielbaren Situation (mehr Videospiel, weniger Jagdsimulation). Kein neues Spuren-, Fortschritts-, Spawn- oder Würfelsystem. Die Engine behält Identitäten und Werte, Anwesenheit, Kampfbeginn und -auflösung, Auftragsfortschritt, XP, Beute und Belohnungen; Jagdziel, Art, Level, Lebensstadium und Anrechnung bleiben. Kein Auto-Sieg, kein erzwungener Angriff, keine garantiert sichere Begegnung. Proben bleiben für wirklich Verborgenes (Geheimgänge, Fallen, versteckte Gegenstände, unsichere Gefahrenerkennung, Schleichen, Wache); eine kombinierte Suche (Jagd plus ausdrücklich genanntes Verborgenes) würfelt nur für das Verborgene und blockiert die Jagd nicht. In einem wahren Dungeon (Living Dungeon) bleibt die Suche eine Probe. Konsistent mit dem Check Gate (core.7: automatische Auflösung ohne echte Unsicherheit). Ersetzt die Würfelpflicht von ENT-408 für die gewöhnliche Jagd; ENT-408s Fundbegrenzung (nur das Gesuchte) und Zeitkosten bleiben. Umsetzungsstand: implementiert im Experiment (`7d692727`), nicht im regulären Stand A0. Seit N10.1 (ENT-446): Würfelfreiheit gilt für jede gewöhnliche Suche, nicht nur für die Jagd; die Spurwortliste ist entfernt; in wahren Dungeons würfelt eine Suche ohne Verborgenes ebenfalls nicht (sie bringt keinen Gegner).
- **Siehe:** [ENT-408](#ent-408), [WELT-09](#welt-09), [ENT-444](#ent-444), [ENT-445](#ent-445), [ENT-446](#ent-446)
- **Belege:** [N10 Jagdsuche und PER](../recherche/AVERETH_N10_JAGDSUCHE_UND_PER.md)

<a name="ent-444"></a>

### ENT-444 · Initiative = floor(AGI + PER × 0,5) für Kämpfer mit Kernwerten (N10-02)

- **Art:** festgelegt · **Entscheider:** Nutzer (Auftrag „Avereth – N10: Vereinfachung der Jagdsuche und Aufwertung von PER“ nach Nutzertest 27, 11.12.2026) · **Gültigkeit:** gilt · **Seit:** 11.12.2026 (Nutzerauftrag N10; im Experiment umgesetzt in `fe8ee839`)
- **Inhalt/Grund:** Bisher floor(1,5 × AGI). Gilt für Alaric, menschliche NPCs und Begleiter aus den effektiven Werten einschließlich passiver Boni, in Einzel- und Gruppenkämpfen, im HUD (#status, Charakter) und in den gespeicherten Encounterwerten. Monster mit direkter Initiative bleiben unverändert; Reihenfolge- und Gleichstandsregeln unverändert. Bei AGI = PER gleich der alten Formel: die drei Startklassen behalten 7 (Warrior, Mage) bzw. 9 (Rogue). Eine Formel (`derived.js` initiativeOf, Faktoren in `content/rules.json` derived.init). Umsetzungsstand: implementiert im Experiment (`fe8ee839`), nicht im regulären Stand A0.
- **Siehe:** [KAMPF-09](#kampf-09), [ENT-116](#ent-116), [ENT-445](#ent-445)
- **Belege:** [N10 Jagdsuche und PER](../recherche/AVERETH_N10_JAGDSUCHE_UND_PER.md)

<a name="ent-445"></a>

### ENT-445 · PER skaliert präzise und Fernkampfangriffe: Piercing Thrust, Bow Shot und dynamische Fertigkeiten im selben Budget (N10-03)

- **Art:** festgelegt · **Entscheider:** Nutzer (Auftrag „Avereth – N10: Vereinfachung der Jagdsuche und Aufwertung von PER“ nach Nutzertest 27, 11.12.2026) · **Gültigkeit:** gilt · **Seit:** 11.12.2026 (Nutzerauftrag N10; im Experiment umgesetzt in `fe8ee839`)
- **Inhalt/Grund:** Piercing Thrust AGI × 1,75 → AGI × 0,75 + PER × 1,00; Bow Shot AGI × 1,25 → AGI × 0,50 + PER × 0,75 (gleiche Koeffizientensumme, bei AGI = PER gleiche Stärke); alles andere an beiden Fertigkeiten unverändert. Basisangriffe der drei Klassen, schnelle Nahkampf-, schwere und offensive Magieangriffe bleiben ohne PER. Dynamische Fertigkeiten dürfen PER als Skalierungsattribut eines physischen Angriffs nutzen (Bogen- und physische Fernangriffe, gezielte Stöße, Schwachstellenangriffe); der Validator lehnt PER an magischen Angriffen ab, die Gesamtkoeffizienten-Budgets bleiben (PER ist kein Bonus obendrauf); der Composer teilt den Koeffizienten eines Präzisionsschlags auf AGI und PER, die Entwicklung behält das Verhältnis. Nicht jede Rogue- oder Präzisionsfertigkeit nutzt PER; keine Klassifikationslogik; keine Überarbeitung der historischen Fünfklassen-Fertigkeiten. Damit gilt die Aussage „PER fließt nicht in Schadensformeln ein“ nicht mehr. Umsetzungsstand: implementiert im Experiment (`fe8ee839`), nicht im regulären Stand A0.
- **Siehe:** [ENT-444](#ent-444), [ENT-443](#ent-443)
- **Belege:** [N10 Jagdsuche und PER](../recherche/AVERETH_N10_JAGDSUCHE_UND_PER.md)

<a name="ent-446"></a>

### ENT-446 · Suche ohne Würfel; PER-Probe nur für die gezielte Entdeckung wirklich verborgener Dinge (N10.1)

- **Art:** festgelegt · **Entscheider:** Nutzer (Auftrag „Avereth – N10.1: Abschließende Vereinfachung der Suchmechanik“, 12.12.2026) · **Gültigkeit:** gilt · **Seit:** 12.12.2026 (Nutzerauftrag N10.1; im Experiment umgesetzt in `d257bf64`)
- **Inhalt/Grund:** Die Unterscheidung zwischen gewöhnlicher Suche und Jagdsuche wird vereinfacht: Eine Suche hat standardmäßig keine mechanische Würfelprobe. Gewöhnliche Suchen, Jagden, Erkundung und Fährtenverfolgung gehören dem Erzähler, unabhängig von bekannten Populationen, aktiven Aufträgen und konkreten Suchformulierungen; keine Schlüsselwortliste erkennt gewöhnliche Jagden. Eine PER-Probe gibt es nur, wenn die Suche ein von der Engine verborgenes Ding finden würde (hiddenAtStake): ein verborgenes Merkmal des Orts (versteckte Beute, Schatz, Falle), einen verborgenen Weg (Geheimgang) oder das Ding eines Auftrags (am Ort seines Suchgebiets oder ausdrücklich gesucht anderswo). Der Wurf entscheidet nur dieses Ding; die Suche selbst gelingt immer (success = die Suche, hidden_success = der Wurf). Ein misslungener Wurf zählt weiterhin als gescheiterte Suche für den Auftragsschutz (Nutzertest D4, ENT-431). Weggefallen: die allgemeine PER-Pflicht jeder Suche (Patch 6, Kanon „Search mit PER“), die Beschränkung der Würfelfreiheit auf Jagden (ENT-443), die Spurwortliste TRAIL_WORDS samt ihrer Erweiterung von searchSought und ihrem Filter in besidesSought (N10), die Probe für Suchen in wahren Dungeons (ENT-443; eine Suche dort bringt weiterhin keinen Gegner) und die FAILURE-Zeile gewöhnlicher Suchen. Geblieben: die Wiederholungssperre derselben Suche am unveränderten Ort (Patch 6 (32): kein zweiter Fund, keine zweite Beute), die fortgesetzte Jagd nach vergangener Zeit (searchGoesOn) und ihre Mindestzeit (huntOwed), die Fundbegrenzung einer Jagd auf das, was sie nennt (ENT-408), die Engine-Beute der Jagd (chosenQuarry/findIndividual), Engine-Hoheit über Gegnerwerte und -identitäten, Dungeonpopulationen, Kampf, Besitz, Auftragsfortschritt und Belohnungen; Schleichen, Wache und Hindernisproben unverändert; N10-Initiative und PER-Schaden unverändert. Kein neues Suchsubsystem, kein Fortschrittszähler, kein Ersatzwurf. Bekanntes Restrisiko: Weil nur noch gewürfelt wird, wenn etwas Verborgenes da ist, verrät eine sichtbare Probe dem Spieler, dass es hier etwas zu finden gibt. Ersetzt ENT-443s Beschränkung auf die Jagd und die Würfelpflicht aus ENT-408/Patch 6 für die gewöhnliche Suche. Umsetzungsstand: implementiert im Experiment (`d257bf64`), nicht im regulären Stand A0.
- **Siehe:** [ENT-443](#ent-443), [ENT-408](#ent-408), [ENT-431](#ent-431), [WELT-09](#welt-09)
- **Belege:** [N10 Jagdsuche und PER, §9 N10.1](../recherche/AVERETH_N10_JAGDSUCHE_UND_PER.md#9-n101-abschließende-vereinfachung-der-suchmechanik-ent-446)

<a name="ent-447"></a>

### ENT-447 · User28: fünf gezielte Korrekturen – Handels-ID-Zuordnung über offene Verkäufe, Standardband MEDIUM, ACTIVE SCENE vorab eingesetzter Kreaturen, Band/Gegner-Anker im HUD, Mengenwahl im Handel (U28-15/03/17/02/08/24)

- **Art:** festgelegt · **Entscheider:** Nutzer (Auftrag „Avereth – Gezielte User28-Korrekturen“, 12.12.2026) · **Gültigkeit:** gilt · **Seit:** 12.12.2026 (Nutzerauftrag nach User28; im Experiment umgesetzt bis `e8f4cf8c`)
- **Inhalt/Grund:** U28-15: Der Extraktor sieht offene Verkaufsentscheidungen mit Menge, exakter Objekt-ID und Käufer (dieselbe Katalogzeile sieht der Planer). Eine Gebotszeile wird nur dann auf die tatsächlich ausgewählte Ware umgelegt, wenn genau eine offene Verkaufsentscheidung desselben Käufers am selben Ort mit derselben Stückzahl und demselben Beutestapel sie belegt und Alaric die Ware hält; keine Zuordnung allein anhand gleicher Namen, keine zusätzlichen Modell-Reparaturaufrufe. Bleibt eine Ablehnung, wird sie verständlich gemeldet (System, Korrektur, HUD-Notiz). Besitzschutz, Preisprüfung und Zustimmung bleiben vollständig. U28-03: Eine neue, tatsächlich anwesende und gesehene Kreatur ohne Distanz steht auf MEDIUM; ausdrückliche Distanzen haben Vorrang; abwesende, nur gehörte oder jenseits einer Schwelle gesichtete Kreaturen werden keine Kampfziele. U28-17: ACTIVE SCENE nennt auch Kreaturen, die die Engine in diesem Zug vor der Narration eingesetzt hat, ohne Wiederankündigung in späteren Zügen. U28-02: Die bestehende Wahl zwischen festem Band und Gegner-Anker wird im HUD nebeneinander, beschriftet und mit Warnung gezeigt, wenn Gegner vorher handeln können; keine Änderung an Kampfmechanik oder Initiative. U28-08/24: Einzelstücke ohne Mengenwahl per Knopf, Mengenfeld je Warenzeile auch bei langen Namen, „Alles“ bei Stapeln, Bestandsgrenze bleibt. Umsetzungsstand: implementiert im Experiment (`61bd3dc0`, `052de44b`, `26b01f10`, `1537d5ca`, `b9cde171`; Replay-Annahme `e8f4cf8c`), nicht im regulären Stand A0; unabhängiger GPT-Gegenreview offen.
- **Siehe:** [ENT-308](#ent-308), [ENT-360](#ent-360), [ENT-189](#ent-189), [ENT-430](#ent-430)
- **Belege:** [User28 – gezielte Korrekturen: Umsetzung und Abnahme](../testrun_10b/user-20261212-025145-287/UMSETZUNG_KORREKTUREN.md)
