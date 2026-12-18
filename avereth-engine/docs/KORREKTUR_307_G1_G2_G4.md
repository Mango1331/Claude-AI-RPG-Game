# Korrektur auf A0 .307 · G1 Questvergütung, G2 Nahkampfeinstieg, G4 Revisionsstempel

**Anlass:** GPT-Gegenreview des OpenRouter-Naturtests .305 (`main: testrun_10b/openrouter-20261217-naturtest-305/GPT_GEGENREVIEW.md`) und die Nutzerentscheidungen vom 18.12.2026.

**Basis und Stand:**
- Basis ist A0 `ddcf289b` (Engine `4.3.0-c.6.6.307`), also bereits mit Atlas IV (.306) und der Renderingarchitektur (.307).
- Korrekturbranch: `claude/a0-307-korrektur-g1-g2-g4`.
- Auf dem Korrekturbranch blieb die Versionsnummer unverändert.
- **In A0 übernommen als Build .311** (Basis A0 .310 `0c52c0c0`) nach GPT-GO im abschließenden Gegenreview des Naturtests (`main: testrun_10b/openrouter-20261218-naturtest-307k/GPT_GEGENREVIEW.md`). Abnahme der Integration auf `main` (`recherche/AVERETH_TESTARCHITEKTUR_2/06_INTEGRATION_311.md`).

**Commits:**

| Commit | Inhalt |
|---|---|
| `280e736a` | G1 Vergütung nach Auftragsart, Gefahr und Aufwand |
| `5808e857` | G4 Zeitdiagnose aus dem Revisionsstempel |
| `24a190f5` | G2 Annäherung vor dem Kampf im HUD |
| `400ebc58` | G1 Nachtrag: Schema für `guild.reward.work` |

## Nutzerentscheidungen

| Punkt | Entscheidung | Umsetzung hier |
|---|---|---|
| G1 Questbelohnungen | Vergütung nach tatsächlicher Schwierigkeit, Gefahr und Aufwand; Lieferungen und Begleitungen durch gefährliche Gebiete bringen mehr, aber nicht automatisch so viel wie Kampfaufträge; Questarchitektur bleibt | umgesetzt |
| G2 Kampfeinstieg | vollständig mechanische Annäherung und Angriffsvorbereitung über das HUD | umgesetzt |
| G3 Handel | vorläufig keine weitere Umstrukturierung; Zuverlässigkeit bei realistischer, überwiegend UI-basierter Bedienung zuerst beobachten | keine Änderung; Schwerpunkt im nächsten Naturtest |
| G4 Revisionsstempel | zeitabhängige Diagnosedaten von der spielmechanischen Revision trennen | umgesetzt |
| G5, G6 | nur bei klarer, kleiner Korrekturmöglichkeit | geprüft, keine Codeänderung (siehe unten) |
| Ausgeschlossen | keine neue Architekturforschung, keine zusätzliche Dungeonwarnung, keine pauschale Änderung der Kampfschwierigkeit | eingehalten |

## G1 · Questvergütung nach Auftragsart, Gefahr und Aufwand

**Ursache:**
- `quests/families/field.js` setzte für alle lokalen Feldaufträge `level: pop.levels[0]`, also die Stufe der ersten passenden Population am Ort.
- An Orten mit starker Population (Glassmere: Spill House, Last Glimmer, Wasserschatten L12) bekam dadurch auch ein kampffreier Auftrag Stufe 12: Signal unterbrechen, Weg öffnen, Begleitung oder Rettung zahlten 475 Gold und 1800 XP.
- Dasselbe galt für `recover`/`reach` über `dangerAt(site)`, etwa Snow Dial mit L12, 425 Gold und 1350 XP.
- Das passt zu den Originalbelegen bero-c2 S7/S28/S32 und tavi-e S62 (fünf Levelaufstiege durch eine Begleitung).

**Korrektur, innerhalb der bestehenden Architektur:**
- `content/rules.json` hat neu `guild.reward.work`:
  - `danger_share: 0.5`: die Gefahr eines Ortes zählt für kampffreie Arbeit zur Hälfte.
  - `per_ring: 1`: jeder Entfernungsring zählt eine Stufe Aufwand.
  - Das Schema in `schemas/rules.schema.json` wurde ergänzt.
- `quests/core.js` hat neu `workLevel(site)`:
  - Formel: `round(dangerAt · danger_share) + per_ring · ring`.
  - Das Ergebnis wird auf das Stufenband des Rangs begrenzt (Novice 1–14, Proven 15–29).
- `dangerAt` liest das Regionalprofil jetzt über `site.wild?.id || site.atlas`. Das ist für Atlas-IV-Orte nötig.
- Kampffreie Frames melden `fight: false` und nutzen `workLevel`:
  - Feldaufträge: rescue, escort, open, interrupt.
  - Andere Builder: recover, reach.
- Kampfaufträge behalten die Stufe des Gegners: hunt, clear, head, reclaim, guard, drive. Ebenso capture, weil dort das Tier direkt gefangen wird.
- Unverändert sind die Vergütungsformel `contractReward`/`questXp`, die Familien, die Questtexte und die Abgabe.

**Wirkung, Gildenbretter der drei Startstädte (Seed 7, 197 Aufträge, 42 geändert):**

| Auftragsart | vorher Stufe / Gold | nachher Stufe / Gold |
|---|---|---|
| escort | L1–12 / 55–475 | L1–4 / 55–135 |
| open, interrupt | L1–12 / 55–475 | L1–4 / 55–135 |
| rescue | L1–12 / 55–475 | L1–8 / 55–275 |
| recover | L1–12 / 45–425 | L1–8 / 45–245 |
| hunt, reclaim, guard, drive, capture | L1–12 / bis 475–525 | unverändert |

Beispiel Spill House (Glassmere):
- „Before the next convoy“, „Clear the haul road“ und „A guide for the farrier“ zahlen jetzt L4 mit 135 Gold und 600 XP statt L12 mit 475 Gold und 1800 XP.
- Ein Kampfauftrag am selben Ort bleibt bei L12 mit 475 Gold.
- Arbeit in gefährlichem Gebiet zahlt also weiterhin mehr als dieselbe Arbeit in sicherem Gebiet (L1 mit 55 Gold), aber weniger als der Kampf.

Nebenwirkung: Einige kampffreie Aufträge in ruhigen Gebieten sinken um eine Stufe, etwa recover von L4 auf L3 (115 auf 45 Gold). Das ist gewollt, weil dort weder Gefahr noch Kampf anfällt.

**Prüfung:**
- Neuer Test `tests/v4/g1_work_reward.test.js` (Thema `quests`), Rot/Grün:
  - Auf der Basis schlagen 2 von 4 Fällen fehl, mit der Korrektur bestehen 4/4.
  - Geprüft wird derselbe Ort mit unterschiedlichen Aufgaben, ein anspruchsvoller F-Kampfauftrag mit mindestens 350 Gold, recover, und dass das Proven-Brett im Rangband bleibt.
- `npm run test:quick -- quests`: 123/124. Der eine Fehlschlag ist bekannt und registriert (`quest_families` Fußweg 15 Minuten).
- Fünf weitere Dateien mit Vergütungsbezug (kampfregie, campaign_current, arch5_gegenproben, gpt300_review, ap02_supply_goods): 39/39.

## G2 · Mechanische Annäherung vor dem Kampf

**Ursache:**
- `availableActions` (`src/action_input.js`) bot Bewegung nur bei `tactical`, also wenn ein feindlich markiertes Ziel vorhanden war.
- Nichtfeindliche, „außenstehende“ Ziele (`threat:false`) bekamen zwar Angriffe, aber keinen Schritt. Die Bühne zeigte nur den Reiter „Fähigkeiten“.
- Ein Nahkampfangriff auf MEDIUM wurde ehrlich abgelehnt („step closer first“), aber im HUD gab es keinen Weg zur Annäherung.
- Das erklärt die Schleifen in tavi-b S98–113 und bero-c2 S80–102. Die Klicks auf „Kampfplätze“ trafen das aria-label der Kampffläche, keinen Knopf.
- Der Rendererwechsel in .307 hatte daran nichts geändert.

**Korrektur:**
- `availableActions` meldet `approach`, sobald ein Ziel im Raum ist, und bietet dann `move:closer` und `move:away` an (Reiter „Bewegung“).
- Die Engine-Projektion bleibt maßgeblich:
  - keine Reichweitenaufweichung;
  - keine Ausweichschritte vor dem Kampf;
  - keine Modellbeteiligung.
- Der Composer erlaubt die kleine Aktion jetzt auch bei `approach`. Lehnt er einen zu weiten Angriff ab, setzt er `choice.approach` auf einen von zwei Werten:
  - `both`: Schritt und Angriff passen zusammen.
  - `only`: der Schritt reicht nicht für den Angriff.
- Die Bühne (`src/ui/stage/combat.js`) zeigt dann einen Knopf:
  - „Näher gehen + Angriff“ bei `both`;
  - „Näher gehen (Angriff erst danach)“ bei `only`; Plantext „Nur Annäherung · kein Angriff“.
- Der Entwurf bleibt wie bisher änderbar und verwerfbar.
- Eine reine Annäherung wird gemäß ENT-421 als `attack_not_made` gebucht. Es gibt keinen stillen Angriff.

**Prüfung:**
- Neuer Test `tests/v4/g2_approach_entry.test.js` (Thema `kampf`), Rot/Grün:
  - Auf der Basis schlägt Fall 1 fehl, mit der Korrektur bestehen 3/3.
  - Szenario: Krieger vor dem Kampf gegen einen nichtfeindlichen Luchs auf MEDIUM, Seed aus `hud_matrix_cases` K13-W.
  - Geprüft: Schritt wird angeboten, Angriff allein wird abgelehnt, die Phase validiert, die HUD-Buchung läuft ohne Modellaufruf und ändert das Band, keine Ausweichschritte vor Kampfbeginn.
- `npm run test:quick -- kampf spielerhoheit buehne`: 388/388.
- **Browsercheck**, einmalig in der markierten Sandbox: `AVERETH_ST_DIR=/tmp/avereth-st-sandbox/SillyTavern node tools/st_live/stage_g2_approach.mjs`. Ergebnis: Exit 0, alle Prüfungen grün.
  - Ablauf: Bühne → Kampf → Grundangriff → Luchs → „Näher gehen (Angriff erst danach)“ → Aktion senden.
  - Reiter: „Fähigkeiten“, „Bewegung“. Phase `[move closer, attack]`. Gebucht: MEDIUM → SHORT mit `attack_not_made`.
  - 0 Abweichungen im Zustandsvergleich, kein Schlüssel im Browser.
  - Der Browsercheck deckt den Fall „nur Annäherung“ ab. Der kombinierte Schritt+Angriff ist der bestehende HUD-01-Pfad und durch die Kampfsuite abgedeckt.
- Der G6-Klickpfad (P8, Overlay) wurde in diesem Lauf nicht reproduziert.

## G4 · Zeitdiagnose aus dem Revisionsstempel

**Ursache:**
- `revisionRecord` filterte Laufzeitdiagnostik, aber nicht die Zeitfelder lokaler Kampfrunden: `combat_local.ms`, `end_ms`, `comment.ms` und `comment.call`.
- Ebenso fehlte die Filterung der Laufzeitfelder von Gruppenaufrufen (`party_call(s)`: ms, prompt, cached, completion, reasoning).
- Eine HUD-Eingabe vergleicht ihre `base_revision` beim Ausführen (`src/v4/runtime.js`). Nach einer Wiederaufnahme mit abweichenden Zeitwerten wurde der nächste HUD-Zug deshalb mit „Die Welt hat sich seit der Auswahl geändert“ abgelehnt.
- Das passt zu P5 im .305-Lauf (Wiederaufnahme nach Kampf scheitert).

**Korrektur:**
- Im Stempel entfallen nur die nichtautoritativen Zeit- und Abrechnungsfelder.
- Erhalten bleiben Aktionsidentität, Würfe, Zustandsänderungen, Kommentartext und Gründe.

**Prüfung:**
- Neuer Test `tests/v4/g4_revision_timing.test.js` (Thema `save`), Rot/Grün:
  - Auf der Basis schlägt Fall 2 mit exakt dieser Ablehnung fehl, mit der Korrektur bestehen 2/2.
  - Geprüft: gleiche Kampfrunde mit anderen Zeiten ergibt denselben Stempel; anderer Kommentartext oder anderer Grund ergibt einen anderen Stempel; der nächste HUD-Zug nach Wiederaufnahme wird gebucht.
- `npm run test:quick -- save kampf spielerhoheit`: 223/223.

**Wirkung auf bestehende Spielstände:**
- Gebuchte Züge werden nicht erneut geprüft.
- Nur ein noch nicht gesendeter HUD-Entwurf aus der Zeit vor dem Update muss einmal neu gewählt werden.
- Die archivierten .305-Aufnahmen wurden nicht neu abgespielt (Archivaufarbeitung ausgeschlossen).

## G5 und G6 · geprüft, keine Codeänderung

| Befund | Entscheidung |
|---|---|
| P4 verworfene Befehle bei Erzählung in dritter Person | Keine kleine, klare Korrektur ohne neue Pronomen- oder Wortlisten. Wird über den Spielstil des nächsten Naturtests (erste Person) und genau einen gezielten Drittpersonfall beobachtet. |
| P6 Geldgabe an NPC nicht gebucht | Hängt an Handel und Transfers (G3), daher zurückgestellt. |
| P9 einzelner verlorener Würfelversuch | Einzelfall, nur dokumentiert. |
| P8 klickbares Overlay und Zeitüberschreitung | Keine klare kleine Ursache; auf .307 nicht reproduziert. Im Naturtest beobachten. |
| P11 Speicher bei vier parallelen Browsern | Runnerregel: höchstens ein bis zwei Browser parallel. |
| M1 Reasoning-Volumen beim Anbieter | Beobachten; keine Einstellungsänderung. |

## Testlauf und Abweichung

- Gezielte Prüfungen wie oben, jeweils nur die betroffenen Themen.
- Abschließend `npm run test:quick` (22 Dateien): OK. Die 2 registrierten bekannten Fehler (`living_world` Scarp Hold, `quest_families` Fußweg 15 Minuten) gehören nicht zu diesem Auftrag.
- **Abweichung:** `test:quick` lief zweimal. Der erste Lauf meldete in `tests/unit/content.test.js` `$.guild.reward: unexpected property "work"`, weil das Regelschema fehlte. Nach dem Schemanachtrag (`400ebc58`) lief er einmal vollständig grün durch.
- Keine `test:release`, keine Batch- oder Replaykorpora, keine Altfehleraufarbeitung, keine Providerkosten.

## Nachtrag nach GPT-Gegenreview der Korrekturen (18.12.2026)

Grundlage: `main: testrun_10b/openrouter-naturtest-307k-vorbereitung/GPT_GEGENREVIEW.md`. G2 und G4 sind dort angenommen.

**GPT-K307-01 · G1 Rangeignung, korrigiert:**
- Problem: `workLevel` hob jede kampffreie Arbeit auf die Untergrenze des gewählten Rangs. Eine harmlose Suche (Gefahr 1) wurde dadurch auf dem Proven-Brett zum E-Auftrag L15 (380 Gold), statt wie vor G1 als ungeeignet herauszufallen.
- Korrektur: Die Untergrenze greift jetzt nur, wenn das Gebiet selbst so gefährlich ist (`dangerAt ≥` Untergrenze). Sonst behält die Arbeit ihre eigene Stufe, und `offerWhy` hält sie wie zuvor vom höheren Brett fern. Die Obergrenze des Rangs bleibt.
- Wirkung:
  - Auf dem Novice-Brett ändert sich nichts, weil die Untergrenze dort 1 ist.
  - Proven bei Alderwatch (Seed 7): Konvoi-, Weg-, Rettungs- und Suchaufträge in E-Gebieten (Gefahr 15) bleiben L15 mit 380–400 Gold. Die harmlosen Suchen bei der Stadt (L1–8) sind nicht mehr auf dem Proven-Brett, sondern nur noch auf dem Novice-Brett mit F-Vergütung.
  - Glassmere hat bei diesem Seed keine kampffreie E-Arbeit mehr; dort gibt es kein E-Gebiet in Reichweite.
- Test `g1_work_reward.test.js`, Fall 4 neu als F/E-Gegenfall in derselben Region:
  - Rot auf dem vorigen Stand (`400ebc58`), mit der Korrektur 4/4 grün.
  - Wie beauftragt keine weitere Suite.

**G2 Nichtblocker, mitgenommen, da ohne Umbau möglich:**
- `reachHint` gibt die Annäherungsstufe (`both`/`only`) jetzt strukturiert aus der Vorschau `approach_only` zurück, statt den eigenen Hinweistext zu durchsuchen.
- Der Testfall „a person in town“ heißt jetzt ehrlich nach dem, was er prüft: derselbe Luchs, optionales Ziel beim Schritt, keine Kampfhaltung vor dem Kampf. Ein Stadtfall ist damit nicht geprüft.
- `g2_approach_entry.test.js` grün. Die Testdateien mit Bezug auf Annäherungshinweis und Bühnenknopf sind grün bis auf die 2 registrierten Altfehler.
- Kein neuer Browserlauf.

## Nachtrag nach dem Naturtest des Kandidaten `ac125e47` (18.12.2026)

Grundlage: `main: testrun_10b/openrouter-20261218-naturtest-307k/BEFUNDE.md`. Dort sind G1, G2 und G4 bestätigt. Die beiden Befunde N1 und N2 sind hier auf Wunsch des Nutzers behoben.

**N1 · Gerettete Person erhielt Belohnungsanteil, korrigiert:**
- Problem: Beim Bring-Auftrag „Before the fever rises“ (A3, S68/S74) wurde der kranke Sammler per „Einladen“ ein gewöhnliches Gruppenmitglied. Die Ankunft verbuchte ihn als Mitarbeiter (`quest.party_work`). Bei der Abgabe erhielt er 67 von 135 Gold und die Hälfte der Auftrags-XP.
- Nur der Weg über „Mitnehmen“ (Feldaktion mit `duty`) war schon ausgeschlossen.
- Korrektur: `contractWards` in `src/party_rewards.js` liest die Wesen, um die es im Auftrag geht, aus den Ankern des Auftrags (`kind: 'being'`, BRING). Diese Personen sind nie Mitarbeiter:
  - `recordWork` verbucht sie nicht.
  - `settleQuest` und `vestQuest` geben ihnen keinen Anteil.
  - `completeContract` gibt ihnen keine XP.
  - Auch ein älterer Spielstand, der sie schon als Mitarbeiter führt, zahlt beim Abgeben voll an Alaric.
- Gefährten, die mitarbeiten, teilen weiter wie bisher.
- Test `tests/v4/n1_bring_ward.test.js`:
  - Grundlage ist der Originalchat bis zur Abgabe (`tests/v4/fixtures/n1_bring_ward_307k.json.gz`, 68 KB, nur Spielinhalt).
  - Auf dem vorigen Stand rot, mit der Korrektur 2/2 grün.
  - Ergebnis: 135 Gold und die volle XP für Alaric, keine Forderung für den Sammler.

**N2 · Sieg-Fenster verdeckte die Kampffiguren, korrigiert (Ursache von P8/F6 aus .305):**
- Problem: Nach einem lokalen Sieg blieb das Belohnungsfenster mittig über dem Kampfbrett. Es fing jeden Klick auf die dahinterliegenden Figuren ab; im Test führte das zu 3 Runnerabbrüchen.
- Korrektur, nur wenn auf der Bühne die Kampfansicht aktiv ist (`#avs-stage.avs-fighting`):
  - Das Fenster lässt Klicks zum Brett durch; nur × und „Punkte verteilen“ bleiben bedienbar (`rewards.css`).
  - Der nächste Schritt auf dem Brett (Figur, Fähigkeit, Bewegung) schließt das Fenster (`rewards.js playPlate`, Pointerdown in der Capture-Phase). Ein Figurenklick legt ohnehin nur einen Entwurf an.
- Außerhalb des Kampfes bleibt es bei der Entscheidung „Quittungen bis zum Schließen“ (`bccfe467`).
- Prüfung:
  - `stage_rewards.test.js` mit neuem Fall, 14/14 grün.
  - Browserprobe mit dem Produkt-CSS: Im Kampf trifft die Figurmitte die Figur, und ein Playwright-Klick kommt an. Außerhalb des Kampfes fängt das Fenster den Klick wie bisher ab.

**Prüfungen:**
- `npm run test:quick`: OK, 2 bekannte Fehler.
- Thema `quests` mit Gruppen- und Belohnungstests: 151/152; der eine Fehler ist der registrierte Altfehler.
- Thema `buehne`: 231/231.
- Kein Live- oder OpenRouter-Lauf, keine Providerkosten.
