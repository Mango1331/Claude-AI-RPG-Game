# Build .289 (Experiment) · User30-Korrekturpatch A1–A4, B1 und B3–B7, Test-XP-Faktor

Grundlage auf `main`:
- Reviews `testrun_10b/user-20261213-083903-288/` (`ABSCHLUSSREVIEW.md`, `CLAUDE_ABSCHLUSSREVIEW.md`, `GPT_GEGENREVIEW_CLAUDE.md`);
- Nutzerentscheidungen vom 14.12.2026:
  - Handel: vollständige Vereinfachung mit den GPT-Präzisierungen;
  - menschliche Gegnergruppen: einzelne kampffähige Gegner;
  - Jagd: natürliche Einzel- und Gruppenjagd;
  - Umfang A1–A4 plus die einfachen B-Korrekturen;
  - keine XP-Senkung, dafür mehr natürlich stärkere Gegner;
  - Nachtrag: ein temporärer XP-Faktor für den nächsten persönlichen Test.

Umsetzungs- und Abnahmebericht auf `main`: `recherche/AVERETH_USER30_KORREKTURPATCH_289_UMSETZUNG_UND_ABNAHME.md`.

Status: **implementiert und intern technisch geprüft** auf `experiment/287-architecture-simplification`. Noch nicht unabhängig abgenommen und nicht für Spieltests freigegeben. Kein Produktstand.

Ausgangsstand ist `a4274641` (Engine `4.3.0-c.6.6.288`). Endstand: Engine `4.3.0-c.6.6.289`. Der Narratorvertrag bleibt `Contract revision: 4.3.0-c.6.6.288`: .289 ändert keinen Kartentext. Eine Karte mit dem Vertrag von .288 gilt weiter als aktuell.

Weitere Versionen:

| Bereich | Version |
|---|---|
| Extractor | `extract-6.2-exp-u30` |
| Deltas | `delta-2.2-exp-u30` (Personenfeld `count`, `more`) |
| Brett | `board-5.9` (unverändert) |
| Planner | `plan-c0.8-exp-arch4` (unverändert; die neuen Zeilen stehen nur im Regelwerk-2-Prompt) |

P03 (relativer Kampf), TECH-02 und die HUD-Neugestaltung bleiben zurückgestellt.

| Commit | Arbeitspaket | Punkte |
|---|---|---|
| `bd5fe39d` | AP1 | C30-07 PULSE-/Berichtshalt nach echtem Aufbruch bucht einen Wegpunkt (Tote und Ortsfiguren bleiben zurück), C30-09 Halt am Tor der Zielstadt ist die Ankunft in der Stadt, Ziel darin bleibt offen |
| `0f613366` | AP2 | C30-08 eine erzählte, bedrohliche Gruppe sichtbarer Gegner wird zu einzelnen kampffähigen Personen; Gegner einer Antwort bilden eine Gruppe |
| `3af968e0` | AP3 | C30-A3 Handel: konzessive Wörter und Warenabgrenzung sind keine Bedingung, Gebote einer Antwort bestehen nebeneinander, „the whole lot“, Zustimmung ohne gelistetes Angebot, Restgebote schließen nach Verkauf |
| `bee563c9` | AP4 | C30-03/05/25 Sammelnamen, gemischte Altersgruppen, Geflohene werden wiedergefunden; B2 Gruppenjagd; C30-12/19 natürlich stärkere Gegner |
| `4bb1deaf` | AP5 | B1 READY, B3 Einzahl und Buchstaben, B4 HUD-Reisesatz, B5 „Just call me …“, B6 Dungeonzyklus am Brett, B7 Primerzeilen |
| `56033f5e` | AP6 | Test-XP-Faktor neuer Kampagnen (Standard 1) |
| `8166f07d` | Abschluss | Version .289, Replay-Annahmen, ST-Haken |
| `1b63eedf` | Abschluss | B3-Folgen in zwei Replay-Tests (`mechnt_combat`, `naturtest_combat`) |
| `1d47e23a` | Abschluss | Revisionstest der Gruppenjagd, Dokumentation |
| folgend | Restkorrekturen | GPT-U30-01 Handelszustimmung, GPT-U30-02 Einzelreferenzen der Gruppenjagd, GPT-U30-03 getrennte menschliche Gruppen (unabhängiger GPT-Codereview) |

## Was sich im Spiel ändert

- **Reise (AP1):**
  - Wer nach einem Kampf wirklich weiterzieht, lässt Tote, Kreaturen und Ortsfiguren dort zurück, auch im selben groben Gebiet. Lebende Gefährten gehen mit.
  - Ein Halt am Tor der Zielstadt ist die Ankunft in der Stadt (eigene Orts-ID). Die Gildenhalle bleibt das offene Ziel; die Wegzeit wird nicht mehr ohne Bewegung gebucht.
  - Vom Wegpunkt zurück zum Ort selbst ist ein Weg, kein „already here“.
- **Menschliche Gegner (AP2):**
  - „six armed toll-men“ mit Bedrohung sind sechs einzelne Personen mit Kampfwerten, Beute und XP. Eine Bedrohung allein beginnt keinen Kampf.
  - Gegner derselben Antwort stehen ihm als eine Gruppe gegenüber: ein Angriff auf einen bringt alle in den Kampf, Verstärkung tritt der Gruppe bei.
  - Menge oder Kulisse ohne Bedrohung bleibt erzählerisch.
- **Handel (AP3):**
  - „even if …“ und Abgrenzungen wie „not the …“ machen ein Gebot nicht bedingt.
  - Mehrere Gebote einer Antwort sind Alternativen und bleiben nebeneinander bestehen.
  - „the whole lot“ meint alles, was vor dem Käufer liegt.
  - Eine Zustimmung ohne gelistetes Angebot ordnet die Engine nach Gegenüber und Gesamtpreis zu; bei mehreren passenden fragt sie nach.
  - Nach einem Verkauf schließen Gebote auf nicht mehr gehaltene Waren.
- **Tiere und Jagd (AP4):**
  - Sammelnamen (sounder, pack, war band) ergeben die Art der Mitglieder.
  - Jungtiere einer Gruppe kommen aus ihrer Beschreibung.
  - Eine Jagd findet je nach Art ein Einzeltier oder eine ganze Gruppe; die Größe entscheidet die Engine vor der Antwort, unabhängig vom Restbedarf eines Auftrags.
  - Geflohene behalten Identität und Habitat und werden wiedergefunden.
  - Stärkere Einzeltiere kommen natürlich vor; eine gezielte Suche nach Stärkerem erhöht ihren Anteil. Das gilt immer im Populationsfenster, nie nach seiner Stufe und nie garantiert.
- **Anzeige (AP5):**
  - B1: Ein Jagdauftrag mit erfüllter Engine-Zählung ist überall „READY for turn-in“.
  - B3: Ein einzelner Gegner und seine Beute erscheinen im Singular („Boar A“, „F-Rank Boar Hide“). Die Buchstaben beginnen je Begegnung neu und zählen nur, wer im Spiel ist. Ein laufender Kampf behält die Buchstaben, die er vergeben hat. Interne IDs bleiben.
  - B4: Ein Reiseziel aus dem HUD wird ein natürlicher Satz („I head for Adventurers' Guild hall, Alderwatch.“).
  - B5: „Just call me Alaric“ gilt als Vorstellung.
  - B6: Das Brett nennt bei einer in diesem Zyklus schon geräumten Dungeon-Ebene die Erneuerung.
  - B7: Die Primerzeilen des Gildenladens erscheinen beim Öffnen des Bestands oder bei Ankunft, nicht bei jedem Brettlesen.

## Test-XP-Faktor für den persönlichen Test (AP6)

Für den nächsten persönlichen Test kann eine **neue** Kampagne alle regulären XP mit einem Faktor erhalten. Erfasst sind Kampf-XP, Auftrags-XP bei Abgabe und Veröffentlichung sowie Teilerfüllung. Nicht verändert werden:
- Levelschwellen, Gegnerwerte, Gold und Beute;
- PP- und Lernfortschritt, Ränge;
- der Produktwert `rules.xp.reward_multiplier`.

So wird er aktiviert:
1. Diesen Build installieren (Ordner `avereth-engine/` vollständig ersetzen) und SillyTavern neu laden.
2. **Vor** dem Anlegen des neuen Chats unter *Extensions → Avereth Engine* das Feld **„Test: XP-Multiplikator neuer Kampagnen“** auf `1.5` setzen. Ein Komma (`1,5`) wird ebenfalls angenommen. Gültig sind Werte über 0 bis 10; alles andere gilt als 1.
3. Den neuen Chat mit der Avereth-Karte anlegen. Die Kampagne beginnt mit der Begrüßung oder spätestens mit der ersten Generierung und hält den Faktor in ihrem Startdatensatz fest (`campaign.started` mit `xp_multiplier: 1.5`).
4. Prüfen lässt sich das auf zwei Wegen:
   - *Export event log*: der erste Eintrag `campaign.started` enthält `xp_multiplier`;
   - der erste Kampf: die Zeile „Combat XP (… )“ nennt das 1,5-Fache des sonst üblichen Werts. Im Test auf dem User30-Präfix #17 sind es je Wolf 135 statt 90, zusammen 270 statt 180.
5. Danach das Feld wieder auf `1` stellen, damit spätere Kampagnen normal beginnen. Die Testkampagne behält ihren Faktor, auch nach Neuladen, Regenerate, Swipe und Edit.

Laufende Kampagnen ändern sich nie, auch wenn das Feld später umgestellt wird. Eine Kampagne ohne Faktor hat einen byte-gleichen Startdatensatz wie vorher.

## Tests

Neue Testdateien (je Paket, rot gegen den Vorgängerstand):

| Datei | Tests | rot am Vorgänger |
|---|---|---|
| `tests/v4/user30_ap1_pulse_presence.test.js` | 7 | 4 (dazu Gegenproben M16, M24, M118, M120 als Wiederholung der aufgezeichneten Antworten) |
| `tests/v4/user30_ap2_foe_groups.test.js` | 4 | 3 (Schranke grün) |
| `tests/v4/user30_ap3_trade.test.js` | 9 | 8 (Gegenprobe grün auf beiden) |
| `tests/v4/user30_ap4_hunt_groups.test.js` | 8 + 1 | 7 (Einzeltier-Gegenprobe grün); dazu im Abschluss der Revisionstest `B2 revision (M143)` |
| `tests/v4/user30_ap5_b_fixes.test.js` | 10 | 10 |
| `tests/v4/user30_ap6_xp_multiplier.test.js` | 6 | 6 |

Fixture: `tests/v4/fixtures/user30_288.json.gz` (User30-Chat #0–#198, `at(n)` = Nachrichten 0..n-1).

Angepasste Erwartungen, jeweils mit Begründung im Test:
- AP3: Handels- und Planertests;
- AP4: `n10_hunt_search` (neuer Satz), `consolidated_search`;
- AP5: `c666`, `combat_1021`, `npc_e3`, `npc_e3_compact`, `r281_context_register`, `r281_context_semantic`;
- Abschluss: B3-Folgen in Replay-Tests (siehe unten).

Isolierte ST-Haken in `campaign_current`:
- `u30B4TravelSentence`: Die HUD-Reisesätze enthalten kein deutsches Wort.
- `u30Ap6XpSettingDefault`: Das Feld steht auf 1, ohne Faktor im Startdatensatz.

## Abschlussabnahme

- **`npm run test:release`:** **4881/4881** Tests in 535 Dateien (nichts übersprungen, kein `todo`), 320 s, am Abschlussstand mit dem Produkt `8166f07d`.
  - Ein erster Lauf am Produktendstand `8166f07d` hatte 6 rote Erwartungen in `mechnt_combat` und `naturtest_combat`, beabsichtigte B3-Folgen. Sie sind in `1b63eedf` angepasst.
  - Die Korpusvergleiche melden weiter FEHLER, ausschließlich wegen der schon an `a4274641` offenen Fälle (siehe unten).
- **Batch** (Referenz `b7e4dc9a`):
  - 704 abweichend, 447 angenommen, **257 offen** (`state:mechanical` 163, `protocol` 62, `diagnostic` 32): dieselbe ID-Menge wie an `a4274641`.
  - Gegen den Ausgangsstand unterscheiden sich 176 Fälle, alle aus AP5: 164 B3-Buchstaben, 11 B7-Primerzeilen, 1 B6-Zyklus.
  - Davon sind 26 neu angenommen und 67 mit erneuertem Fingerabdruck. 83 schon offene Fälle tragen zusätzlich nur B3-Buchstaben und bleiben offen.
  - AP1–AP4 und AP6 ändern keinen Batchfall.
- **Modern:**
  - 19 offen, dieselben IDs wie an `a4274641`, plus der bekannte Fehlerfall `vale-242#34`.
  - 29 exakte Einträge mit erneuertem extract- (AP2) bzw. plan-Fingerabdruck (AP3); Ausgabe, Welt und Ereignisse sind dabei gleich dem Ausgangsstand.
  - `heron-250#115` (B6) und `rowan-244#69` (B7) sind einzeln angenommen.
  - `heron-250#120` (offen seit .288) ändert durch AP2 zusätzlich die Welt (Gruppe „villager“ der zwei bewaffneten Mühlenmänner).
- **Isolierte ST-Läufe** in der Sandbox (SillyTavern 1.19.1, Mock), danach `smoke:st:clean`, je 0 Seitenfehler:
  - `campaign_current` 77/77, einschließlich Reload, Swipe, Regenerate, Edit und der Haken `u30B4TravelSentence` und `u30Ap6XpSettingDefault`;
  - `trade_hud` 47/47;
  - `hud_matrix` 98/98.
- **In der Abnahme gefunden und behoben:**
  - b16-rogue-sale#63: Ein Kampf behält die Bezeichnungen, die er vergeben hat (Regressionstest in AP5).
  - „Risen Bones“: Die Inhaltsart ist unveränderlich.

## Restkorrekturen nach dem GPT-Codereview (GPT-U30-01 bis -03)

Der unabhängige GPT-Codereview hat AP1–AP6 angenommen und drei gezielte Restbefunde benannt. Alle drei waren reproduzierbar und sind korrigiert. AP1, AP5 und AP6 sind unverändert; die Engineversion bleibt `4.3.0-c.6.6.289`; Prompts, Extractor- und Deltavertrag sind unverändert.

**GPT-U30-01 · Handelszustimmung** (`src/v4/commands.js`, `src/v4/trade.js`, `src/v4/world.js`)
- **Befund:** „Deal, but I keep the bones“ auf ein Gesamtgebot für Felle, Fänge und Knochen verkaufte die Knochen mit, auf 4 von 5 Wegen. Betroffen waren drei Wege:
  - Zustimmung ohne Angebot;
  - Zustimmung ohne Angebot mit gewählten Positionen;
  - Verkauf ohne Ware.

  Dazu kam der schon vor .289 bestehende Weg „Angebot genannt, keine Positionen“. „Only five of the fangs“ verkaufte auf allen drei Wegen alle zehn. Eine gewählte Position eines Verkaufsangebots ging ohne Angebots-ID verloren; die Engine fragte dann nach.
- **Ursachen:**
  - `consentTarget` ersetzte die Positionen des Schritts durch die Zuordnung, der `sell`-Weg setzte Positionen und Zahl auf null.
  - `acceptBid` las Zurückbehaltenes und kleinere Mengen nur mit mitgelieferten Zeilen.
  - `lotOnTable` nahm jedes ältere offene Gebot des Käufers hier und Verkaufsschritte früherer Züge in „the whole lot“ auf.
- **Korrektur:**
  - Die Zuordnung behält Positionen und Zahl des Schritts. Bei einem nur im Ganzen bepreisten Gebot gilt dieselbe Regel wie in `acceptBid`: Seine Worte halten einen Teil zurück, mitkopierte IDs zählen nicht.
  - Neues `bidPart` liest aus seinen Worten Zurückbehaltenes (keep, except, but not, apart from, without, leave out, stay with me), „only/just“ und Stückzahlen vor einer Ware. Eine Zahlwortfolge gilt als eine Zahl: „twenty-seven“ ist 27.
  - `acceptBid` verkauft nie Zurückbehaltenes. Ein Teil eines nur im Ganzen bepreisten Loses ergibt „NOT SOLD“ mit Hinweis auf einen neuen Preis des Käufers. Behält er alles zurück, wird nichts verkauft.
  - `lotOnTable` ergänzt nur mit älteren Geboten für Waren dieses Preises (dasselbe Los neu bepreist, C30-A3 M196 bleibt) und mit Verkaufsschritten dieses Zugs.
- **Unverändert:** „Deal.“ verkauft ein Gesamtlos einmal. Eine mitkopierte Zeilen-ID ist keine Wahl. Zwischen zwei Alternativen wählt der Preis. Ohne Wahl unter mehreren Positionen fragt die Engine nach.

**GPT-U30-02 · Einzelreferenzen der Gruppenjagd** (`src/v4/world.js`, Zweig `creature.new` des Suchfunds)
- **Befund:** Jede Kreaturenzeile der Antwort zur engineerzeugten Dreiergruppe wurde an `found[0]` gebunden, auch eine Zeile mit der konkreten ID des dritten Goblins. Zwei Goblins blieben ohne Position, und Aufmerksamkeit landete beim falschen Individuum.
- **Korrektur:**
  - Eine Zeile mit der ID eines Gruppenmitglieds ist dieses Mitglied, egal an welcher Stelle sie steht; sie wird vorab reserviert.
  - Eine Einzelzeile nimmt das erste noch von keiner Einzelzeile benannte Mitglied.
  - Eine Zeile für mehrere nimmt zuerst die noch nicht benannten.
  - Sind alle schon einzeln benannt, benennt eine weitere Einzelzeile niemanden (`group_unclear`). Es entsteht kein neues Tier und es gibt keine Doppelmaterialisierung.

**GPT-U30-03 · Getrennte menschliche Gruppen** (`src/v4/world.js` `foeGroup`, `groupMember`, `foesTogether`)
- **Befund:** Drei Toll-Men und vier Poachers einer Antwort ergaben 4 Personen statt 7. Die Poachers-Zeile zählte die eben erzeugten Toll-Men mit, und alle bildeten eine Gruppe.
- **Korrektur:**
  - Gruppenzeilen einer Antwort mit verschiedener Art zählen einander nicht mit.
  - Eine Einzelzeile wird bei mehreren noch nicht unterschiedenen Gruppen der Gruppe ihrer Art zugeordnet, sonst `group_unclear` (niemand neu).
  - Eine Verstärkung (`more`) schließt sich bei mehreren Gruppen der Gruppe ihrer Art an.
  - Am Ende der Antwort ist jede Gruppenzeile eine eigene Gruppe: Ein Kampf mit der einen ist kein Kampf mit der anderen.
- **Unverändert:** eine Gruppenzeile, der Anführer, eine erneut genannte Gruppe sowie Verstärkungen bei einer Gruppe (C30-08, AP2-Tests).

**Tests** (rot am Stand `1d47e23a`, grün danach)

| Datei | Tests | rot vorher |
|---|---|---|
| `tests/v4/user30_gpt_rest_trade.test.js` | 6 | 4 (die Gegenprobe ist auf beiden Ständen grün; der Einheitstest gilt dem neuen `bidPart`, das es vorher nicht gab) |
| `tests/v4/user30_gpt_rest_world.test.js` | 6 | 6 |

- **Gezielte Regression:** Handel, Jagd/Kreaturen und Personen/Gruppen, 184 Dateien, **2123/2123**.
- **`npm run test:release`:** **4893/4893** Tests in 537 Dateien.
  - Anlass war ein in der Prüfung gefundener Fehler: Der neue Helfer `kindOf` verdeckte zunächst den gleichnamigen Import in `applyWorld` und brach `soughtHere` (5 rote Tests in `patch_prebatch99` und `r285_planner_contract`). Er heißt jetzt `foeKind`.
- **Replay:**
  - Batch: 704/447/**257** mit denselben IDs und Detailzeilen wie an `1d47e23a`; die Restkorrekturen ändern 0 von 2235 Fällen.
  - Ein Zwischenstand hatte b17-rogue#163 neu geöffnet: „the twenty-seven plates“ las nur „seven“. Behoben, als Einheitstest gesichert.
  - Modern: Ausgabe zeilengleich, Audit 0 von 298 Fällen verschieden.
- **SillyTavern:** nicht erneut. Die Änderungen betreffen weder HUD noch Host; der HUD-Handelsweg (`hudTrade`) ist unverändert.

## Grenzen

- Die natürliche Modellwirkung der neuen Vertragszeilen ist ungeprüft (keine Modellaufrufe). Betroffen sind Extractor `count`/`more` (AP2) und der Planer-Prompt `sell`/`offer.accept` (AP3).
- Aufgezeichnete Waffenprofile behalten ihren Pluralnamen; es gibt keine Migration. Neue Profile sind singular.
- C30-16 (getrennte Stapel mit gleichem Anzeigenamen) gehört zum HUD-Plan.
- Claude-B2 „count > 1 auf bestehender Einzel-ID materialisiert Mitglieder“ ist nach der GPT-Präzisierung bewusst **nicht** umgesetzt. Stattdessen bestimmt die Engine die Gruppengröße vor der Antwort.
- Der XP-Faktor ist eine Testeinstellung ohne HUD-Anzeige und keine Balanceänderung.
