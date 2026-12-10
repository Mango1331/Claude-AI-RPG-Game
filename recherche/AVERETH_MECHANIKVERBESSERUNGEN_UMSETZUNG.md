# Avereth · Umsetzung der Mechanikverbesserungen nach dem Naturtest

**10. Dezember 2026 · Claude · Auftrag „Fachplanabschluss und Implementierung der Mechanikverbesserungen“, Phase 2.**

**Status: Umsetzung und technische Abnahme abgeschlossen. Das ist keine natürliche Spielabnahme.** Alle Änderungen liegen auf `experiment/287-architecture-simplification`, Basis K14 `11d7ab1b`, letzter Produktcommit `a989a370`. A0 (.287, `851f6278`) bleibt regulär. Die Paketversion bleibt `4.3.0-c.6.6.287`. Es gab keine Übernahme des Experimentbranches und keine Umstellung des geltenden Designkanons. Providerkosten: 0 USD (keine OpenRouter-Aufrufe, kein Featherless, keine persönlichen SillyTavern-Daten).

Grundlagen:
- [Fachplan Mechanikverbesserungen](AVERETH_FACHPLAN_NATURTEST_MECHANIKVERBESSERUNGEN.md), maßgeblich §12 mit dem [bereinigten Umsetzungsrahmen §12.6](AVERETH_FACHPLAN_NATURTEST_MECHANIKVERBESSERUNGEN.md#126-bereinigter-umsetzungsrahmen-verbindlich);
- Register ENT-418–427;
- [Kanonentwurf §10](AVERETH_ARCHITEKTUR_KANONENTWURF.md#10-zielregeln-der-mechanikrunde-nach-dem-naturtest-ent-418427).

Testbeschreibung im Code: `avereth-engine/docs/TESTS.md` („Mechanikrunde nach dem Naturtest“) und `docs/LIVE_RUNNER.md` §6 „HUD-Bedienung“ auf dem Experimentbranch.

---

## Kurzfassung

1. **Alle Entscheidungen N1–N10 und die Korrekturen T1–T9 sind umgesetzt**, in sechs Commits ab K14. T10 entfällt wie entschieden.
2. **Originalblockaden (§9.4):**
   - Jagd, Besitz und Reise sind an K14 rot und am Kandidaten grün.
   - Kampf: Die Einstiege aus Distanz sind am Kandidaten grün (Annäherung, Hinterhalt oder Kampfbeginn).
   - Acht Kampforiginale bleiben mit benannter Ursache offen, alle außerhalb der gewählten Regeln: Planner-Lesart, bedingte Angriffe, Schleichen an einen neuen Punkt, eine Rückfrage nach einer nur erwähnten Fähigkeit. Keines bucht falsch.
3. **HUD:**
   - 58 deterministische Fälle (Warrior/Rogue/Mage, vier Bänder, aufmerksam/unaufmerksam, vor/im Kampf; HUD, Freitext und gemischt) laufen im echten Browser über echte Klicks, 96/96 Prüfungen grün, 0 Seitenfehler. HUD und Freitext kommen in jeder Lage zum selben Ergebnis.
   - Drei vorher bestehende Unterschiede zwischen HUD und Freitext sind behoben.
   - Der Testrunner kann den HUD jetzt bedienen; nachgewiesen mit Stub- und Skript-Provider.
4. **Reise (kostenlose Vergleichsauswertung, 259 Bewegungszüge der zwölf Originale):**

   | | K14 | Kandidat |
   |---|---|---|
   | angekommen | 140 | 168 |
   | ohne Bewegung geblieben | 28 | 8 |
   | neue Ziele angekommen | 25 von 58 | 53 von 58 |
   | Blockadeepisoden | 1 | 0 |

   Jeder verbleibende Stillstand hat eine benannte Regelursache.
5. **Technische Abnahme grün:**
   - Release-Profil 4.417/4.417;
   - Batch-Replay 2.235 Fälle, 179 abweichend, alle einzeln begründet und mit exaktem Fingerabdruck angenommen;
   - Modern-Replay 298 Fälle, 0 offen;
   - zwölf gekoppelte Originalketten ohne Fehler;
   - Werkzeugtests 254/254;
   - isolierter Host-Smoke `campaign_current` 72/72.
6. **Empfehlung: GO für einen gesondert zu beauftragenden, kurzen natürlichen OpenRouter-Test** (§17). Für den persönlichen Featherless-Test bleibt es bei NO-GO, bis die natürliche Abnahme bestanden ist.

---

## 1. Verbindliche Nutzerentscheidungen

| Kennung | Wahl | Register | Kern |
|---|---|---|---|
| N1 | B | ENT-418 | Jagd zählt die Kreaturenfamilie aus vorhandenen Mechanismen (Kopfnomen, `kind_words`, `kindOf`/`namesKind`); Körperbau nur als Zusatzhilfe |
| N2 | A | ENT-418 | Es zählen ausgewachsene Tiere; maßgeblich ist die Lebensphasenangabe des Extractors |
| N3 | B | ENT-419 | Bei allgemeinen Aufträgen zählen auch stärkere Tiere oberhalb des Stufenfensters |
| N4 | B | ENT-420 | Allgemeine Säuberung im ganzen Umland bzw. Wildgebiet; besondere Aufträge am bezeichneten Ziel |
| N5 | B | ENT-421 | Erklärte zulässige Annäherung ausführen, unerreichbaren Angriff nicht buchen; Annäherung vor Kampfbeginn auch im HUD |
| N6 | A | ENT-422 | Gebrauch ohne Besitzwechsel |
| N7 | A (ursprüngliche Claude-Variante, nicht GPT A\*) | ENT-423 | Standardankunft der Engine auch an neuen autorisierten GO-Zielen |
| N8 | A | ENT-424 | Reisezeit 15/60 und feste Routen bleiben |
| N9 | B | ENT-425 | Strukturierte Bestätigung, wo die Zustimmung des Spielers offen ist |
| N10 | B | ENT-426 | HUD-Proben über die tatsächliche Oberfläche; HUD-fähiger Testrunner |
| T10 | entfällt | ENT-418 | Lebensphase gemäß Extractorangabe, ohne Angabe adult; keine Namensprüfung |

Freigabe der Runde: ENT-427. Die Wahl wurde nicht verändert: kein N7 A\*, keine 15/60/240-Klassen, keine sprachbasierte Jungtierprüfung.

## 2. Tatsächliche Fachplananpassungen

- **Phase 1 (`d865afbd`, vor der Umsetzung):**
  - Fachplan §§0–10 als entschieden markiert;
  - §12 bestätigt und um den bereinigten Umsetzungsrahmen §12.6 ergänzt;
  - Register ENT-418–427 neu, ENT-411/412/414/415 fortgeschrieben;
  - Kanonentwurf §10 mit den Zielregeln.
- **Nach der Umsetzung (dieser Abschluss):**
  - Kopfzeile und §12.5 des Fachplans nennen den Umsetzungsstand und verweisen auf diesen Bericht;
  - Register ENT-418–427 mit Umsetzungscommits und Beleg;
  - Kanonentwurf §10 mit Umsetzungsstand und den Auslegungen unten.

  Die gewählten Regeln selbst sind unverändert.
- **Auslegungen innerhalb der gewählten Regeln** (zur Bestätigung durch Nutzer und GPT, wie im Kanonentwurf §9 üblich):
  - **N5 B im laufenden Kampf:** Der erklärte Schritt näher ist sein regulärer Zug; der danach unerreichbare Angriff wird nicht gemacht. Der Fachplan nannte vor allem den Kampfbeginn.
  - **N5 B vor Kampfbeginn, nach Wahrnehmung:**
    - an ein unaufmerksames Ziel: verdeckte Annäherung als echter Hinterhalt, der Schritt liegt im Schlag (Hinterhaltregeln unverändert);
    - an ein aufmerksames, bedrohliches Tier: Kampfbeginn ohne Hinterhalt, sein Zug ist der Schritt;
    - an ein harmloses Ziel oder eines, das ihn nicht bemerkt, außer Reichweite: Szenenschritt um ein Band ohne Kampfbeginn.
  - **N5 B gilt für die Reichweite eines Einzelziels.** Bleibt ein Flächenangriff (Cleave) nach dem Schritt ohne Ziel ENGAGED, wird der Zug wie bisher abgelehnt, in HUD und Freitext gleich. Das ist ein Restbefund, §15.
  - **T3, eigene Worte als Annäherung:** „I charge/rush/lunge/dash …“, „I burst from …“, „I close in/with …“ und „I step … to ENGAGED“ gelten als erklärter Schritt, wenn sie in seiner eigenen Handlung stehen und der Angriff allein im Plan steht. Ausgenommen sind:
    - eine bekannte Fähigkeit dieses Namens;
    - ein Ziel, das schon in Reichweite steht;
    - eine HUD-Wahl;
    - Worte der Kreatur („as she charges“).
  - **N7 A, Ortsanlage:**
    - ein gewöhnlicher Ort im Gebiet des Startorts;
    - aus einer Siedlung ins Umland, wenn der erzählte Weg die Zugkappung überschreitet;
    - bekannte Orte über den bestehenden Namensabgleich;
    - ein Innenraum des Ortes, an dem er steht, bleibt dieser Ort (K1-02 `covers`).
  - **N9 B, drei Kartenwege:** Kauf (offenes Angebot), Verkauf (erzählter Verkauf) und Übergabe (fehlender Betrag). Bestätigt wird nur durch seine Nachricht `#pay <id>`.

## 3. Ergebnisse T1–T9

| Kennung | Umsetzung | Beleg |
|---|---|---|
| T1 Reichweitenmeldung | Die Meldung nennt Ausgangsband, wohin sein Schritt ihn bringt, die Reichweite und den nächsten legalen Schritt („… reaches ENGAGED at most (1 more band to close: another step closer or a sprint first)“). Ohne erklärte Bewegung lautet sie „no movement was declared with it (step closer first)“. | `src/combat.js`; 51 Batchfälle nur Meldungstext |
| T2 Positionsdrift | Ein Band, das die Engine in diesem Zug gebucht hat, bleibt. Eine widersprechende Extractorzeile wird zum Snap „booked“. | `src/v4/world.js`; 8 Batch, 1 Modern |
| T3 Plannerbewegungen | `sprint:false` → `null`. Ein Weg in der Szene vor einem Angriff wird zum Schritt. Schleichen vor genau einem Angriff ist die verdeckte Annäherung, keine verbotene Kombination. Seine eigenen Annäherungsworte bei einem Einzelangriff gelten als Schritt (P6). `"targets": null` bei einem Einzelangriff gilt als fehlende Liste (P6). Ein Bewegungswort nennt keine unbekannte Fähigkeit (P6). | `src/v4/planner.js`; Originale K14-R #32/#40/#48/#51/#57/#58, R-46 #68, W-49 #34; 18 Batchfälle |
| T4 arrivalFloor | Lokal (15 min) nur in derselben Siedlung bzw. demselben Gebiet oder Dungeon, sonst 60 min; Routen unverändert. | `src/v4/arrival.js`; 8 Batchfälle |
| T5 Halt-Minuten | Ein PULSE-Halt bucht den halben autorisierten Weg statt der Berichtsminuten. Der Halt liegt im Gebiet des Aufbruchs. K1-04 (Halt vor Aufbruch = 0) bleibt. | `src/v4/world.js`; `naturtest_travel.test.js` |
| T6 Überfahrt | Die Planerzeile `go` nennt die bezahlte Überfahrt (go mit `needs` auf `offer.accept`/`pay`), nur Ruleset 2. | `content/commands.json`; Promptregel Modern |
| T7 Zählgründe | Zählregel und Grund der Nichtanrechnung stehen in Ziel-, Katalog- und HUD-Zeile. | `src/hud.js`, `src/v4/catalog.js` |
| T8 Werkzeuge | Ein `use` verbraucht nur, was als Verbrauchsgut ausgewiesen ist (K13-R #49, Kristallscherbe). | `src/v4/items.js`, `content/rules.json` |
| T9 Kreaturen wieder anbieten | Der Extractor sieht die zuletzt fortgegangenen lebenden Kreaturen des Gebiets (höchstens sechs, Zeile `KNOWN CREATURES OF THIS AREA`). | `src/context_sources.js` |

## 4. Verzicht auf T10

T10 entfällt wie entschieden. Die Lebensphase eines Tieres ist die Angabe des Extractors (`young`/`adult`, ohne Angabe adult), auch wenn der Name anderes nahelegt. Es gibt keine Namensprüfung, keine Jungtierwortliste und keine Reparaturrunde. Engine-erzeugte Tiere behalten ihre Lebensphase. Folge an den Originalen: W-57-T1 #49 zählt erlegte Jungschlangen nicht (Extractor `young`). Ein „reed serpent yearling“ mit Angabe adult zählt als adult.

## 5. Ergebnisse der Arbeitspakete AP-0–6

| Paket | Inhalt | Commit | Ergebnis |
|---|---|---|---|
| 0 | Originalnachstellung, HUD-Testgrundlage | `e1d55e96` (mit P1), Rest in P6 | Zwölf Läufe als gzip-Korpus mit aufgezeichneten Planner- und Extractorantworten (`tests/replay/naturtest/`). K14-R ist aus Chat und Bodies geborgen (P5). Die HUD-Grundlage liegt in P6. |
| 1 | Jagd N1–N4, T7, T9 | `e1d55e96` | Familie, Lebensphase, Stufe nach oben offen, Umland und besonderes Ziel; Überschneidungen ohne Doppelanrechnung; Run21 wie aufgezeichnet wieder grün |
| 2 | Kampfeinstieg N5, T1–T3, HUD-Annäherung | `2a4ce04c` | Annäherung vor und im Kampf; 103 Batchfälle begründet |
| 3 | Besitz N6, T8 | `d77dbe8e` | `useInPlace`: „USES HERE“, kein Besitzwechsel, kein Verbrauch, keine Wirkung |
| 4 | Reise N7 A, T4–T6, Rückbau KR2-10/14 | `c47409f2` | Standardankunft an neuen Zielen; 67 Batchfälle begründet |
| 5 | Finanzleser N9 | `9f80f1bd` | Bestätigungskarten Kauf, Verkauf, Übergabe; `finance_evidence.js` eingefroren |
| 6 | HUD-Matrix, HUD-Runner, Ketten, T3-Vervollständigung, Abnahme | `a989a370` | siehe §§10–14 |

## 6. Tatsächliche Produktänderungen

Codeverweise beziehen sich auf `avereth-engine/` des Experimentbranches.

- **Jagd (P1):**
  - `src/v4/population.js`: `sameFamily`; `populationFor` mit eindeutiger Familienpopulation, deren Name bleibt; `huntRegion`, `huntRuleText`.
  - `src/v4/guild.js`: Zählung nach Familie, Lebensphase, Untergrenze der Stufe und Umland; Zuteilung bei überlappenden Verträgen, je Kill ein Vertrag.
  - `src/v4/world.js`: Übernahme mit Familie.
  - `src/v4/catalog.js`, `src/hud.js`: T7.
  - `src/context_sources.js`: T9.
  - `src/v4/domain.js`.
- **Kampf (P2, P6):**
  - `src/combat.js`: T1, `approachInstead` im Kampf.
  - `src/engine.js`: `approachBeforeFight`.
  - `src/v4/scene_handles.js`: Szenenschritt.
  - `src/v4/world.js`: T2.
  - `src/v4/planner.js`: T3.
  - `src/action_input.js`: HUD-Phase als Annäherung; P6 verdeckte Annäherung und Annäherung im Kampf.
  - `src/action_composer.js`: „Näher gehen“ vor dem Kampf, P6 im Abschnitt „Kampf beginnen“ mit Hinweis.
  - Dazu `src/display.js`, `src/context.js`, `src/v4/commands.js`, `src/v4/runtime.js`, `src/v4/turn.js`.
- **Besitz (P3):**
  - `src/v4/commands.js`: `usableHere`, `useInPlace`.
  - `src/v4/agency.js`: `not_held` nur noch in Ruleset 1.
  - `src/v4/catalog.js`: `guardContext.useInPlace`.
  - `src/v4/items.js`: T8.
  - `content/commands.json`: use-Zeile des Planervertrags, nur Ruleset 2.
  - `content/rules.json`: „broth“ als Nahrung.
- **Reise (P4, P6):**
  - `src/v4/world.js`: `madeDestination`, Standardankunft, Halt im Aufbruchsgebiet; P6: ein Innenraum des Standorts bleibt der Standort.
  - `src/v4/arrival.js`: T4; `nearbyOnTheLand` entfernt.
  - `src/v4/commands.js`: GO-Zeile mit Standardankunft.
  - `src/v4/runtime.js`.
  - `content/commands.json`: T6.
- **Geld (P5):**
  - `src/commands.js`: `purchaseCard`.
  - `src/v4/world.js`: `saleCard`, `receiptCard`.
  - `src/v4/native_pay.js`: Bestätigung über `#pay <id>` mit erneuter Prüfung.
  - `src/ui/model/panes.js`, `src/ui/view/hub.js`, `src/display.js`, `src/host.js`: Kartenzeilen.
  - `src/v4/finance_evidence.js`: nur Kommentar, Code eingefroren und per Digest geprüft.

Keine neue Datenstruktur im Spielstand, keine Save-Migration, keine Versionsanhebung. Die Werkzeuge (Runner, Smokes, Replays) sind keine Produktänderung und stehen in §11 und §14.

## 7. Verwendete und entfernte bestehende Mechanismen

**Verwendet:**
- `kind_words`, `kindOf`, `namesKind`, Inhaltsanker der Kreaturen (N1);
- Populationen am Gebiet, `habitat`, `umland_of` (N4);
- die bestehende Ein-Band-Regel, `orderedPhase`, `sceneStep`, Hinterhaltregeln und Wahrnehmung (N5);
- der bestehende `use`-Pfad und der Agency-Wächter (N6);
- `madeDestination` und der Namensabgleich bekannter Orte, K1-02 `covers`, K1-04, PULSE, Halt, gekoppelte Reise und Dungeonzugang (N7);
- `arrivalFloor` und `engine_clock` (N8);
- offene Angebote, `bookPurchase`/`bookSale`, Gift-Identität, freie Zahlungskarte und ENT-417 (N9);
- der bestehende Action-Composer und `action_hud_smoke.mjs` als Vorbild (N10).

**Entfernt oder ersetzt:**
- `sameSpecies` als alleinige Zählregel der Jagd (§13.4.5, ersetzt durch die Familie);
- die Berichtshinweise KR2-10/14 und `arrival.js nearbyOnTheLand` (Rückbau nach grünem Originalnachweis, ENT-415);
- die Ablehnungen `sale_evidence` und `coin_evidence` in den Fällen, die jetzt eine Karte bekommen;
- der Agency-Abwurf `not_held` für `use` in Ruleset 2.

Der Finanzleser selbst bleibt unverändert (eingefroren, N9 B).

## 8. Experimentierte Alternativen

- **N1:** Körperbau allein als Familie (Option C) und reine Wortgleichheit (Option A) gegengeprüft; beide sind laut Wahl verworfen. Der Körperbau entscheidet nur mit, wenn beide Anker bekannt sind.
- **N1/N4:** Die Familie eines Tieres über die Population allein reichte nicht. Run21 zeigte: Ein „gray wolf“ neben der Gebietspopulation „wolf“ gehörte keiner Population an. Lösung: Mitgliedschaft in der eindeutigen Familienpopulation, der Name bleibt; bei zwei Familienpopulationen keine.
- **N7:** Ein erster Versuch legte das neue Ziel schon bei der Planung an (Befehlszeit). Er wurde vollständig zurückgenommen; die Ortsanlage geschieht jetzt nach dem Bericht. Erst dann ist klar, ob die Antwort einen Ort oder Halt meldet.
- **T3 (P6):**
  - erste Fassung: Annäherungswort irgendwo im Zitat;
  - zweite Fassung: nur seine eigenen Verben, nur bei einem Angriff allein im Plan.

  Siehe §9.
- **T3-Schleichausnahme (P6):** erste Fassung jede Schleichbewegung mit einem Angriff, dann eingeschränkt (siehe §9).
- **N9:** Die Übergabekarte zunächst für jeden nicht belegten Betrag, dann nur für einen fehlenden („missing“), nie für einen unvollständigen oder widersprüchlichen.

## 9. Verworfene oder zurückgenommene Varianten

- **KR2-12 v1** (populationsspezifischer Name) blieb verworfen. Die Schutzzusicherung „Run21 i62/i74“, an der sie scheiterte, war eine Anpassung aus Arch-P3. Unter N1 B ist die Zusicherung „Grey Wolf gehört nicht zur Population Wolf“ als gewählte Regel geändert; alle übrigen Run21-Zusicherungen bleiben.
- **N7 zur Planungszeit** zurückgenommen (§8).
- **T3-Annäherungswort ohne Sprecherprüfung zurückgenommen (P6):** Die erste Fassung las auch Worte der Kreatur als seine Annäherung („as she charges“, „meet its charge“, „as it closes in“). Die Einzelprüfung der Batch-Abweichungen fand das in 15 Fällen, einige mit fälschlich eröffnetem Kampf, gegen ENT-421 „keine automatische Annäherung ohne Spielerwahl“. Eingeschränkt auf „I|then + Verb“ und „I step … to ENGAGED“, und nur bei einem Angriff allein im Plan. Diese 15 Fälle verhalten sich wieder wie in P5 (b19-warrior#121 ist ein eigener, begründeter Fall, §13).
- **T3-Schleichausnahme eingeschränkt (P6):** Die erste Fassung ließ jede Schleichbewegung mit einem Angriff zu. K14-R #30 (warten, schleichen, zuschlagen) wurde dadurch zu „hides, attack and wait not taken“. Jetzt gilt die Ausnahme nur für genau einen Gang mit genau einem Angriff auf eine anwesende Person mit bekannter oder offener Fähigkeit, ohne weitere Befehle.
- **Übergabekarte bei unvollständigem Betrag** zurückgenommen (§8).

## 10. Ergebnisse der Originalgegenproben

Jeder Zug läuft auf seinem Originalpräfix (Zustand und Würfel des Originals) mit den aufgezeichneten Antworten, einmal an K14 und einmal am Kandidaten. Dauerhafte Rot/Grün-Tests stehen in `tests/replay/naturtest_*.test.js`, insgesamt 74 Tests. Jede Zielprobe ist an K14 bzw. am Vorpaket rot und am Kandidaten grün.

**Jagd:**
- W-57-T1 #14/#26/#50, X-D #9/#13/#20, K14-R #60, K14-M #19/#27 und R-46 #53: Der Vertrag wird am Kandidaten bereit (`quest.ready`), an K14 nicht.
- Als ganze Ketten:
  - M-51-T1: Schlangensäuberung bezahlt 30 Gold bei #20 (K14 erst bei #65);
  - M-59: Auszahlung 70 bei #37 (K14 keine);
  - K13-W: Henhouse Lynx mit zwei Kills abgeschlossen, 40 Gold bei #60 (K14 0 von …).
- W-57-T1 #49: Jungtiere zählen nach N2 A nicht; das ist begründet.

**Kampf:**
- K14-R #32/#40/#48/#51/#57/#58 (Annäherung aus dem Hinterhalt an ein unaufmerksames Ziel) und #43/#49–#54: Der Kampf beginnt.
- K14-R #29: Der Schritt MEDIUM → SHORT wird gemacht, der Angriff nicht (N5 B).
- W-49 #34/#36 und W-57-T1 #68/#69: Der Kampf beginnt.
- R-46 #68: Der Schritt wird gebucht; das reparierte Planergebnis verliert den Schuss nicht mehr.
- Begründet weiter abgelehnt: K14-R #33/#39. Dort ist keine Annäherung gesagt; die T1-Meldung „no movement was declared“ ist richtig.

**Reise:**
- R-53-T1 #43/#44/#48/#57/#58/#65/#67, W-41 #3, W-49 #43, W-57-T1 #9/#17, K14-R #18, K13-R #77, K13-W #13/#66 und M-51-T1 #74: Der Kandidat kommt an, legt den Ort an und bucht die Zeit; K14 nicht.
- K14-M #29: Der PULSE-Halt geht der Abgabe vor (T5-Test).

**Besitz:**
- K13-R #49: Die Kristallscherbe wird nicht mehr verbraucht.
- W-57-T1 #6/#30 und K13-R #28: Gebrauch ohne Besitzwechsel (`naturtest_possession.test.js`).

**Geld:**
- K14-R #16 (Verkauf) und M-59 #71 (Übergabe): Statt einer Ablehnung kommt eine Karte; die Bestätigung bucht genau einmal (`naturtest_finance.test.js`).
- K14-R #68: Begründet keine Karte, weil der bindende Preis nicht der gemeldete ist.

**Offen, außerhalb der gewählten Regeln:**

| Original | Ursache |
|---|---|
| K14-R #30 | Warten, Schleichen und Zuschlagen in einer Nachricht; die Engine fragt nach (kein Einzelangriff) |
| W-57-T1 #40/#42, M-59 #28 | Schleichen an einen neuen Punkt (`{new}`) mit Angriff; die Engine fragt nach |
| R-46 #69 | Der Planner liefert nur den Schleichgang, der Schuss fehlt im Plan |
| W-49 #21, K13-W #76 | Bedingter Angriff („the moment it clears the gap“); nach Planerregel 1 leerer Plan, bräuchte eine vorbereitete Aktion |
| M-51-T1 #41 | Schleichen und Schlag gehen jetzt durch. Die Engine fragt aber nach der Fähigkeit, weil die Nachricht „Flame Lance ready if it turns“ nennt, die er nicht kennt. Nichts gebucht. |

**Gekoppelte Ketten (§15):** `naturtest_chains.test.js` prüft sechs zusammenhängende Abläufe mit Speichern/Laden, Swipe und Bearbeitung:
- Jagdvertrag → Kampf → Kill → Abgabe → einmalige Auszahlung (K13-R #1–#20);
- Nahkampf aus MEDIUM (W-49 #33–#34);
- neuer Ort → Ankunft → Folgehandlung (W-49 #10–#12, W-57-T1 #1–#10);
- unterbrochene Reise → Fortsetzung → Zeit (R-53-T1 #79–#81);
- Gebrauch ohne Besitzwechsel (W-57-T1 #6–#8);
- Zahlungskarte → `#pay` → einmalige Buchung (M-59 #71/#72).

Messung aller zwölf Originale als ganze Ketten (`tools/replay/naturtest_chains.mjs`, 755 Züge): 0 Replay-, 0 Fold- und 0 Zustandsfehler, Speichern und Laden gleich. K14-R driftet als geborgene Aufzeichnung an beiden Engines; dort zählen nur die Einzelzüge.

## 11. Ergebnisse der tatsächlichen HUD-Tests

- **HUD-Matrix (N10 B):** `tools/st_live/hud_matrix_cases.mjs` enthält 58 Fälle in 46 Lagen:
  - Warrior 24, Rogue 17, Mage 17;
  - vor dem Kampf 39, im Kampf 19;
  - ENGAGED 5, SHORT 12, MEDIUM 23, LONG 18;
  - aufmerksam 41, unaufmerksam 17;
  - Annäherung 26, Angriff 18, Sprint 8, Schritt 4, getrennte Züge 2;
  - Bedienweg: HUD 32, Freitext 18, gemischt 8.

  Die Erwartung jedes Falls kommt aus der Regel (`judge`), nicht aus dem Ist-Zustand.
  - Engine-Lauf: `naturtest_hud_matrix.test.js` grün.
  - Echter Browser: `node tools/st_live/isolated.mjs --mode hud_matrix` in der Sandbox, mit festem Skript-Provider, echten Klicks und echtem Senden, 96/96 Prüfungen grün, 0 Seitenfehler.

  Zusätzlich geprüft:
  - Alle Wege derselben Lage kommen zum gleichen Ergebnis.
  - Neuladen, Swipe ohne neue Planung, Zurückswipen.
  - Eine Bearbeitung der gebuchten HUD-Nachricht wird abgelehnt; die Wiederherstellung gibt den alten Stand zurück.
  - N9-Zahlungskarte: Ablehnen bucht nichts, Bestätigen verkauft genau einmal, auch nach dem Neuladen.
- **Gefundene und behobene HUD/Freitext-Unterschiede:**
  1. Vor einem Kampf wurde „Näher gehen + Angriff“ auf ein unaufmerksames Ziel im HUD als Kombination im Hinterhalt abgelehnt. Im Freitext war es die verdeckte Annäherung. Jetzt ist es in beiden Wegen dieselbe Annäherung im Schlag.
  2. Im Kampf lehnte der HUD „Näher gehen + Angriff außer Reichweite“ ab, während der Freitext den Schritt buchte. Jetzt bucht auch der HUD den Schritt und meldet den Angriff als nicht gemacht.
  3. „Näher gehen“ fehlte vor einem Kampf im Abschnitt „Kampf beginnen“. Jetzt steht es dort mit dem Hinweis, dass der Schritt allein keinen Kampf beginnt.
- **HUD-fähiger Runner:**
  - Der Testspieler sieht die Bedienelemente der Seite mit stabilen Schlüsseln und kann klicken, wählen, ausfüllen und senden. Ein Blick ohne Zug ist möglich. Jeder Zug wird als `text`, `hud` oder `mixed` protokolliert.
  - Selbsttest mit Stub-Provider: OK, 58/58 Prüfungen, sechster Lauf als HUD-Lauf.
  - `tests/live_runner/hud_runner.test.js` prüft den Treiber in echtem Chromium.
  - Dabei behoben: Der Testspieler sah seit dem UI-Masterplan weder die Statusleiste noch den offenen Reiter (`playerSeesTheHud` war rot).

## 12. Vergleichende Reisebewertung

Werkzeug: `tools/replay/naturtest_travel_eval.mjs`. Jeder Bewegungszug der zwölf Originale läuft auf seinem Originalpräfix, an K14 und am Kandidaten mit denselben Eingaben. Ein Bewegungszug ist ein Plan mit Weg; 47 weitere Züge fragen mit Worten nach einem Weg, haben aber keinen im Plan. Diese werden gezählt, nicht beurteilt (fehlende Plannerbewegungen, für beide Engines gleich, weil die Planerantworten aufgezeichnet sind). Die Bewertung ersetzt keine natürliche Reisestudie; die GO-gefilterten Werte 93/87 % des Naturtests sind damit nicht gleichzusetzen.

| 259 Bewegungszüge | K14 | Kandidat |
|---|---|---|
| angekommen | 140 | **168** |
| Halt (PULSE/Bericht) | 3 | 3 |
| Bewegung in der Szene bzw. schon dort | 85 | 78 |
| ohne Bewegung geblieben | 28 | **8** |
| offen (Zug ohne Ergebnis) | 3 | 2 |
| gebuchte Reiseminuten | 4.665 | 5.280 |
| Blockadeepisoden (≥ 2 Bewegungszüge in Folge ohne Bewegung) | 1 (M-51-T1 #73/#74) | **0** |

- **Nach Ziel:**
  - bekannte Ziele: 109 angekommen, 3 Halte, 1 Szene, 1 geblieben, 1 offen, an beiden Engines gleich;
  - neue Ziele: K14 25 angekommen, 10 Szene, 23 geblieben; Kandidat **53 angekommen**, 3 Szene, 2 geblieben;
  - Szenenwege: 74 an beiden Engines;
  - Fortsetzungen: 4 angekommen an beiden.
- **Nach Spannweite des Ortswechsels:** lokal 81 → 105, Tor Siedlung/Umland 29 → 31, Gebietswechsel 33 → 34.
- **PULSE:** 29 offene PULSE-Fenster auf Bewegungszügen, an beiden Engines gleich. 3 Halte an beiden; Halt-Minuten nach T5.
- **Zeit:** Die 615 zusätzlichen Minuten sind die Ankünfte, die K14 nicht buchte (überwiegend 15 min lokal, Umland 60 min). Es gibt keine doppelte Reise- und Erzählzeit.
- **Folgehandlung nach Ankunft** (Kette aus Ankunft und nächstem Zug): Kandidat 155 ok, 4 NOT DONE; K14 130 ok, 2 NOT DONE.
  - Die zwei zusätzlichen NOT DONE sind Regeln: R-46 #20 schläft erst nach bestätigter Ankunft in der noch nicht bekannten Scheune; W-49 #43 hat das Zimmer nicht bezahlt.
  - An beiden Engines: K13-R #44 und K14-R #66, je ein mehrdeutiger Preis.
- **Die 8 verbleibenden Stillstände am Kandidaten** haben benannte Ursachen:
  - K13-R #17, R-46 #68 und W-49 #34 sind Kampfannäherungen (Schritt oder Kampfbeginn, keine Reise);
  - W-49 #11 will in den Ort, an dem er steht (richtig);
  - M-59 #8 und W-57-T1 #57: Der Weg wurde als Rückblick verworfen;
  - K13-W #68: Der Weg stand in fremder Rede („let's walk Mendel's lane“);
  - R-53-T1 #37: Der gekoppelte Schritt wartet auf die Übergabe (NOT DONE).
- **Offen:**
  - K14-M #13: Die Aufzeichnung endet ohne Ergebnis.
  - M-51-T1 #41: Die Engine fragt nach der Fähigkeit (§10).
- **Wiederkehrende Blockadekette:** An K14 blieb M-51-T1 #73/#74 zweimal in Folge stehen (neues Ziel ohne Ortszeile). Am Kandidaten ist diese Kette behoben.

## 13. Neue Replay-Abweichungen und Begründungen

Die Referenz bleibt `tests/replay/reference/batch.json.gz` an `b7e4dc9a` (.287). Jede Abweichung steht mit exaktem Ausgabefingerabdruck, Kategorie, Ursache und Begründung in `tests/replay/reference/accepted.json`. Der Ursachentext steht einmal unter `causes`.

**Batch, 179 Fälle (alle angenommen, 0 offen):**

| Ursache | Fälle | Paket | Kurzbegründung |
|---|---|---|---|
| T1 | 51 | P2 | nur der Meldungstext der Reichweite; gebucht wird nichts |
| N5-open | 23 | P2 | Annäherung an ein aufmerksames Tier: Kampf ohne Hinterhalt, sein Zug ist der Schritt |
| N5-scene | 7 | P2 | Szenenschritt an ein unaufmerksames oder harmloses Ziel, kein Kampf |
| N5-fight | 2 | P2 | im Kampf: Schritt als Zug, Angriff nicht gemacht |
| T2 | 8 | P2 | gebuchtes Band bleibt, Extractorzeile → Snap „booked“ |
| N7-GO | 50 | P4 | nur der Text der GO-Zeile (Standardankunft) |
| N7-default | 7 | P4 | die Engine legt das neue Ziel an und bucht die Ankunft |
| N7-adapter | 2 | P4 | Artefakt des historischen Antwortadapters (b18-rogue#92, b19-mage#104), begründet |
| T4 | 8 | P4 | verschiedene Gebiete sind nie lokal: 60 statt 15 Minuten |
| N9 | 3 | P5 | Verkaufskarte statt `sale_evidence` |
| **T3-words** | **16** | **P6** | seine eigenen Annäherungsworte bei einem Einzelangriff außer Reichweite sind sein Schritt |
| **T3-hint** | **1** | **P6** | b19-warrior#121: „as the boar coils to charge“ nennt keine Fähigkeit; Grundangriff statt Rückfrage |
| **T3-area** | **1** | **P6** | b19-warrior#141: Cleave bleibt nach dem erklärten Schritt außer Reichweite; abgelehnt wie „Schritt + Cleave“ |

**Neu in P6, einzeln geprüft (18 Fälle):**
- **12 Fälle ersetzen eine P2-Annahme (T1/N5).** Vorher lautete die Antwort „no movement was declared“. Jetzt folgt dem erklärten Schritt Hinterhalt, Kampfbeginn oder Szenenschritt:
  - b16-rogue-sale#17;
  - b17-rogue#111;
  - b17-warrior#285;
  - b18-rogue#43 und #385;
  - b18-warrior#143, #265, #289 und #367;
  - b19-warrior#233, #275 und #277.
- **6 Fälle sind neu:**
  - b17-warrior#327: „I burst from the windlass shadow and use Cleave“ führt zum Kampfbeginn.
  - b18-warrior#263, b19-warrior#59 und #273: vorher eine Rückfrage, jetzt Annäherung, Kampfbeginn oder Hinterhalt.
  - b19-warrior#121 (T3-hint).
  - b19-warrior#141 (T3-area).
- Geprüft:
  - In keinem dieser Fälle kennt die Figur „Charge“ oder „Lunge“ als Fähigkeit.
  - Das Annäherungswort steht jeweils in seiner eigenen Handlung.
  - Es gibt keinen kostenlosen Angriff: Ein unerreichbarer Angriff wird nicht gemacht und kostet nichts.

Der P5-Fall b16-rogue-sale#80 ist in P6 von „diagnostic“ auf „protocol“ eingeordnet. Das ist die Kategorie, die das Format kennt; Fingerabdruck und Begründung sind unverändert.

**Modern, 298 Fälle, 0 offen:**
- 105 Fälle laufen über die begründete Promptregel für `plan`/`plan_repair`: die use-Zeile aus P3 und die go-Zeile für T6 aus P4;
- 17 Fälle mit exaktem Eintrag (T2 aus P2, P4-Einzelfälle);
- P6 ohne neue Modern-Abweichung.

**Referenzentscheidung:** Ein Rebase der Referenzen auf den Kandidaten ist bewusst nicht erfolgt. Der Experimentbranch ist nicht übernommen. Die Liste begründeter Abweichungen gegen .287 hält den Vergleich zu K14 sichtbar. Ein Rebase gehört zu einer späteren Übernahme.

## 14. Abschließende technische Testergebnisse

Alle Läufe fanden am Abschlussstand `a989a370` statt, nach allen Code-, Test- und Referenzänderungen.

| Prüfung | Ergebnis |
|---|---|
| `npm run test:release` (core, ui, replay, host, dann beide Korpusvergleiche) | 444 Dateien, 4.417/4.417 Tests, nichts übersprungen, kein `todo`; Batch und Modern wie unten; EXIT 0 (5:12 min) |
| Batch-Replay (2.235 Fälle) | 179 abweichend, alle mit exaktem Fingerabdruck angenommen, 0 offen |
| Modern-Replay (298 Fälle) | 0 offen, 105 über Promptregel, 17 exakt; unveränderte Liste unvollständiger physischer Pfade (9, wie P5) |
| Gebietsreplayprobe (`area_k_chain`, im Release-Profil) | 4/4 (K1-07: 60 K-Fälle, 37 Paare, Summen wie `ca87eeba`) |
| Naturtest-Tests (`tests/replay/naturtest_*.test.js`) | 74/74 |
| Gezielte Planner-, Annäherungs- und Hinterhalttests (103 Dateien) | 1.452/1.452 |
| `npm run test:tools` | 254/254 |
| Runner-Selbsttest (Stub) | OK, 58/58 Prüfungen |
| HUD-Matrix im echten Browser (Sandbox, Skript-Provider) | 96/96 Prüfungen grün, 0 Seitenfehler |
| Isolierter ST-Host-Smoke `campaign_current` (Sandbox, Mockprovider) | `campaign_current` 72/72 |
| Gekoppelte Originalketten (12 Läufe, 755 Züge) | 0 Replay-, Fold- und Zustandsfehler; Speichern/Laden gleich |
| Persistenz und Revision | Neuladen, Swipe, Zurückswipen und abgelehnte bzw. wiederhergestellte Bearbeitung in HUD-Matrix und Ketten; Speichern/Laden in allen zwölf Ketten; `campaign_current` mit Speichern, Neuladen, Swipe, Regenerate und Edit |

Rot/Grün an P5: Von den vier neuen T3-Tests in `naturtest_combat.test.js` sind am P5-Stand drei rot: die K14-R-Originale, R-46 #68 und die Wortprobe mit ihren Gegenfällen. Die Schutzprobe (Ablehnung und Rückfrage bleiben) ist dort schon grün. Am Kandidaten sind alle vier grün.

### Abnahmekennzahlen (§16)

Die natürlichen Zielwerte aus §13.10.2 und die Endbedingungen §13.10.4 bleiben unverändert verbindlich. Diese technische Abnahme misst sie nicht; dafür braucht es einen natürlichen Lauf. Die ergänzenden Kennzahlen, soweit sie ohne Provider messbar sind:

| Kennzahl | Technische Abnahme (Originale, aufgezeichnete Antworten) | im natürlichen Lauf zu messen |
|---|---|---|
| Erfolgsquote mechanischer Handlungen | Reise: Bewegungszüge mit Ankunft, Halt oder Szenenbewegung 249/259 = 96,1 % (K14 228/259 = 88,0 %); Folgehandlung nach Ankunft 155/159 = 97,5 % (K14 130/132 = 98,5 %; die zwei zusätzlichen NOT DONE sind Regeln). Jagd, Kampf, Besitz, Geld: §9.4-Originale wie in §10. | ja, je Bereich |
| Erfolgsquote gewöhnlicher Spielerhandlungen | **nicht messbar** ohne Beurteilung aller Züge eines natürlichen Laufs | ja |
| Behobene Blockade-Episoden | Reise 1 → 0; Kampf K14-R #49–#54 (sechs Einstiege in Folge ohne Ergebnis) → Kampfbeginn; Jagd: M-59 und K13-W werden bezahlt (an K14 nie), M-51-T1 bei #20 statt #65 | ja, mit Zahl der betroffenen Züge |
| Wiederkehrende Ursachen | behoben: Familienzählung, Stufenfenster, Jagdgebiet, Annäherung aus Distanz, Gebrauch als Besitz, neue Ziele ohne Ankunft, Finanznachweis. Verbleibend: §15 | ja |
| HUD-/Freitext-Unterschiede | 58 Matrixfälle, 0 Unterschiede; drei vorher bestehende behoben | ja, mit `via` je Zug |

Unklare oder nicht messbare Fälle sind als solche ausgewiesen: die offenen Züge in §12, die 47 Wortwünsche ohne Weg und die gewöhnliche Erfolgsquote. Ursachen- und Zugperspektive werden getrennt berichtet: Eine Ursache wie die Annäherung aus Distanz traf an K14-R allein 13 Züge.

**Korrektur der Einordnung (§12.4):** Die sechs Abbrüche in Phase 1 des Naturtests nach `integrity_failed` waren **produktverursachte Fehlalarmabbrüche** (KR2-01), keine nachgewiesene Save-Korruption. Die historischen Originalberichte bleiben unverändert; maßgeblich ist diese Einordnung.

## 15. Verbleibende Risiken

1. **Planner-Lesarten im Kampf:**
   - bedingte Angriffe ergeben einen leeren Plan, eine vorbereitete Aktion gibt es nicht (W-49 #21, K13-W #76);
   - Schleichen an einen neuen Punkt mit Angriff führt zur Rückfrage (W-57-T1 #40/#42, M-59 #28);
   - ein verlorener Schuss im Plan (R-46 #69).

   Nichts wird falsch gebucht, aber der Spieler muss neu entscheiden.
2. **Rückfrage nach einer Fähigkeit,** wenn die Nachricht eine unbekannte Fähigkeit nur als spätere Möglichkeit nennt (M-51-T1 #41, „Flame Lance ready if it turns“).
3. **N5 B und Flächenangriffe:** Bleibt ein Flächenangriff nach dem Schritt ohne Ziel ENGAGED, wird der Zug ganz abgelehnt, statt den Schritt zu machen (b19-warrior#141). HUD und Freitext verhalten sich gleich; vorher bestehend.
4. **T3 aus Worten:** Die Annäherung aus eigenen Worten ist auf wenige Verben und den Einzelangriff begrenzt. Andere Formulierungen bleiben „no movement was declared“; der Spieler sieht dann den nächsten legalen Schritt (T1).
5. **N7 A, Beinahe-Dubletten:** Nennt der Planner den Ort, an dem er steht, oder einen bekannten Ort anders, entsteht ein zweiter Ort mit Weg. Beispiele sind „down to the stair“ (Run18), „Marta's“ und „downstairs to the common room“. Gegenmaßnahmen sind der Namensabgleich und `covers` für „inside X“. Eine breitere Erkennung wäre eine neue Sprachregel und ist nicht gebaut.
6. **N9:**
   - Zwei Zeilen mit demselben gemeldeten Preis ergeben zwei Karten (b16-rogue-sale#80; beide verfallen mit dem Ortswechsel).
   - Ein bindender Preis, der vom gemeldeten abweicht, ergibt keine Karte (K14-R #68).
7. **Vorher bestehend, nicht behoben:**
   - R-53-T1 #81: Der Extractor schreibt `step:"1"` als Zeichenkette, das Schema verwirft die Haltzeile.
   - TECH-17: STs verzögerte Bearbeitungsspeicherung kann einen überholten Schnappschuss senden, die Schutzprüfung weist ihn ab.
8. **Der Korpus ist ein Rückblick:** Batch, Modern und Naturtest-Originale spielen aufgezeichnete Antworten. Wie Planner und Extractor auf die geänderten Zeilen (GO-Standardankunft, T6, use-Zeile, T9-Katalog, Karten) live antworten, zeigt erst ein natürlicher Lauf.
9. **K14-R** ist eine geborgene Aufzeichnung; ihre Kette driftet an beiden Engines. Belege dort sind Einzelzüge.

## 16. Exakte Produkt-, Vertrags- und Referenzcommits

Branch `experiment/287-architecture-simplification`, Basis K14 `11d7ab1b51db4a93e6a4a2c125f46c8a2840fb0b`, Reihenfolge:

| Commit | Inhalt | Produkt | Vertrag (Prompt/Kontext) | Referenz |
|---|---|---|---|---|
| `e1d55e9628cf60a2c0a29c9bcf38b7e82733b5ba` | P0/P1 Naturtest-Nachstellung, Jagd N1–N4, T7, T9 | ja | Extractorkontext `KNOWN CREATURES OF THIS AREA` (T9), Zähl- und Zielzeilen (T7) | – |
| `2a4ce04c391544fa9bb09a62b703d7cc60cefe61` | P2 Kampfeinstieg N5, T1–T3, HUD-Annäherung | ja | Meldungstexte T1 | `accepted.json` (103), `modern_accepted.json` (T2) |
| `d77dbe8e8cc19f507127bfac55bca27e47f34d7e` | P3 Gebrauch N6, T8 | ja | Planervertrag use-Zeile (Ruleset 2) | `modern_accepted.json` (Promptregel) |
| `c47409f2058da0efd366b7de03e89c7521967ec3` | P4 Reise N7 A, T4–T6, Rückbau KR2-10/14 | ja | Planervertrag go-Zeile (T6); GO-Zeile für Erzähler und Extractor (N7) | `accepted.json` (+67), `modern_accepted.json` (16 + Regel) |
| `9f80f1bd84334a234f2e504f75d2fb8ff1be1641` | P5 Finanzbestätigung N9 | ja | Karten- und Systemzeilen | `accepted.json` (+3) |
| `a989a370865fee6b9f0805834ef97769efd47ac9` | P6 HUD-Matrix, HUD-Runner, Ketten, T3-Vervollständigung, Abnahme | ja (`planner.js`, `action_input.js`, `action_composer.js`, `world.js`) | – | `accepted.json` (179, davon 18 neu bzw. ersetzt) |

Auf `main`:
- `d865afbd`: Phase 1, Fachplan verbindlich;
- der Commit dieses Berichts: Bericht, Fachplanstatus, Register mit erzeugten Ansichten, Kanonentwurf, Projektstand und Forschungsindex.

Die Referenzbasis (`batch.json.gz`, Modern-Referenz) ist unverändert `b7e4dc9aa6bda76d23182ee8861adeb8329d24c9`.

## 17. GO oder NO-GO für einen gesonderten natürlichen OpenRouter-Test

**GO** für einen gesondert zu beauftragenden, kurzen natürlichen OpenRouter-Test auf `a989a370`. Voraussetzung ist eine eigene Budgetfreigabe; die frühere Schätzung von 0,6–0,9 USD ist unverbindlich.

Begründung:
- Alle beauftragten Regeln sind umgesetzt.
- Die Originalblockaden der Liste §9.4 sind grün oder begründet offen.
- HUD und Freitext stimmen in der Matrix überein.
- Die vollständige technische Abnahme ist grün.

Die verbleibenden Risiken (§15) buchen nichts falsch. Sie zeigen sich als Rückfrage oder Ablehnung mit Grund.

Empfohlener Zuschnitt des Tests:
- **Bereiche:** Jagdvertrag mit Familie, Stufe und Umland bis zur Auszahlung; Kampfeinstieg aus MEDIUM und LONG mit Warrior oder Rogue, im Freitext und über den HUD; neue Ziele mit Folgehandlung; Gebrauch fremder Dinge; eine Zahlungskarte.
- **Runner:** der HUD-fähige Runner mit LLM-Spieler, mit `via` je Zug; isolierte Hostprofile, keine persönlichen ST-Daten.
- **Messung:** die Zielwerte §13.10.2 und die Kennzahlen §16 getrennt nach Ursache und Zug.

**NO-GO** bleibt für den persönlichen Featherless-Abnahmetest bis zur bestandenen natürlichen Abnahme. Diese technische Abnahme ist keine natürliche Spielabnahme.
