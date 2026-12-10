# Experimentregister – Mechanik-Naturtest (10.12.2026)

Ausgangscommit `a989a370` (Experimentbranch `experiment/287-architecture-simplification`). Je Experiment: Problem,
Ursache, Varianten, Änderungen, Repro, Gegenprobe, Ergebnis, Schutzfälle, Kosten, Entscheidung, Commits, Restrisiken.

## X-01 GPT-MECH-02 – Cleave/Arcane Burst nach erklärter Annäherung

- **Problem:** „Schritt näher + Cleave“ (oder T3-Worte „I charge … Cleave“) auf ein Ziel, das nach dem Schritt noch
  außer Reichweite steht, wurde ganz abgelehnt („Cleave needs a valid target ENGAGED with Alaric after the declared
  movement“), auch vor einem Kampf und im Kampf. Für einen Einzelangriff gilt seit P2 N5 B (Schritt wird gemacht).
- **Ursache:** `attackAction` (src/combat.js) überspringt für Flächen um ihn (caster_engaged) die Reichweitenschleife und
  meldet ohne `range` und ohne „ at most “. `approachBeforeFight` (src/engine.js) verlangt „ at most “ und das T1-Muster,
  `approachInstead` (src/combat.js) verlangt `range.to !== range.from`. Beide griffen nie.
- **Belege (kostenlos, Batch an a989a370):** b18-warrior #17/#19/#23 (dieselbe Schlange dreimal in Folge abgelehnt:
  wiederkehrende Kette), #71/#73, #87/#93, #285, b19-warrior #141. Dazu 19 Ablehnungen ohne erklärten Schritt mit der
  irreführenden Meldung „after the declared movement“.
- **Varianten:**
  - A (übernommen): Reichweitenablehnung im T1-Wortlaut mit `range` erzeugen, wenn das Ziel des Schritts (sonst das
    nominelle Ziel) nach der erklärten Bewegung außer Reichweite steht. Die bestehenden N5-B-Wege greifen unverändert.
  - B (verworfen): eigene Annäherungslogik für Flächen in engine.js/combat.js. Doppelt, mehr Risiko, kein Mehrwert.
  - C (verworfen, als Grenze dokumentiert): auch der ziellose Gruppenschritt („I dash forward and unleash arcane burst“).
    Ältere geprüfte Regel (Prototype C, c66/combat_targets: ganzer Zug abgelehnt, keine Teilbewegung); keine natürlichen
    Belege im Korpus. Bleibt unverändert; Beobachtung in Phase 3.
- **Änderungen:** src/combat.js (attackAction, 1 Block). Test c666 nur Meldungstext.
- **Rot/Grün:** tests/replay/mechnt_combat.test.js, 6 Tests: an a989a370 5 rot, die Schutzprobe grün; am Kandidaten 6/6.
- **Schutzfälle:** ohne erklärten Schritt bleibt abgelehnt, nichts bewegt; Cleave vor dem Schritt ganz abgelehnt; ohne
  Ausdauer ganz abgelehnt (vor und nach dem Fix nichts bewegt); im Kampf in Reichweite wird Cleave gemacht; HUD = Freitext;
  Bandflächen und Gruppenschritt unverändert (c66, combat_targets grün).
- **Replays:** Batch 28 neue begründete Abweichungen (19 MECH02-T1 nur Meldungstext, 9 MECH02-open), 206/206 angenommen,
  0 offen. Modern 0 offen. Gezielte Tests 388/388.
- **Kosten:** 0 USD.
- **Entscheidung:** übernommen, Commit `4268586d`.
- **Restrisiken:** Gruppenschritt + Fläche außer Reichweite bleibt ganz abgelehnt. Häufige Cleave-Nutzung ohne erklärten
  Schritt aus SHORT (19 Batchfälle) bleibt eine Ablehnung (jetzt mit klarer Meldung); keine automatische Annäherung (N5 B).

## X-02 GPT-MECH-05 – Geldempfang ohne erzählten Betrag / Doppelbuchung gutgeschriebener Münzen

- **Problem (Prüfauftrag):** N9 B öffnet eine Empfangskarte, wenn eine Übergabe ohne Betragsworte gemeldet wird; der
  Betrag stammt dann allein aus der Extraktion. Zu prüfen: Geschenke, freiwillige und geschützte Belohnungen, bezahlte
  Verkäufe, abweichende Beträge, wiederholte Bestätigungen, Save/Reload/Revision.
- **Befund (kostenlose Gegenproben an Originalpräfixen, a989a370):**
  - Gildenbelohnungen: geschützt (firewall `guild_payout`; M-51-T1 #129 und W-49 #79 meldeten die Auszahlung als
    `recount`, abgelehnt). Gegenprobe mit unabhängiger Meldung am Gildentisch (M-51-T1 #97): ebenfalls `guild_payout`.
  - **Verkäufe: Doppelbuchung.** Verkauf von der Engine gebucht (K13-R #125, 18 Gold; W-57-T1 #155, 3 Gold), dieselben
    Münzen in der Antwort als unabhängige Übergabe gemeldet: mit Betrag im Text 18 + 18 (auch bei Zweck „payment for the
    sale“; die .142-Regel verlangte die Ware im Zweck); ohne Betrag eine Empfangskarte, #pay bucht erneut. Vorbestehende
    Lücke (Betrag im Text) und durch N9 B erreichbar gewordene Lücke (Karte). P-Fehlbuchung, Priorität zwingend.
  - Wiederholte Bestätigung, Fold, Revision: bestehende Tests (naturtest_finance) grün; Karte verfällt bei Ortswechsel,
    Bearbeitung und nächster Handlung.
- **Ursache:** `coinRefusal` (src/v4/world.js) kannte die Gutschriften der Engine nur über Zweckwörter und Warenwörter.
- **Varianten:**
  - A (verworfen): Karte nur abschalten, wenn die Engine heute am Ort gutgeschrieben hat. Lässt die Buchung mit Betrag
    im Text offen.
  - B (erste Fassung, verworfen): jede Übergabe desselben Gebers nach einer Gutschrift ablehnen, außer der Wortlaut nennt
    ein Extra. Rot in fix142 (Dankgeld 1 Gold neben dem Verkauf) und PJ11 (gesondertes Trinkgeld nach Lohn): zu streng.
  - C (übernommen): Gutschrift desselben Gebers in diesem/letztem Zug oder dieser Antwort ist dieselbe Münze, außer
    Wortlaut oder Zweck nennen ein Extra; ohne Betragsworte gilt ein gemeldeter Betrag gleich der Gutschrift trotzdem als
    dieselbe Münze. Ablehnung `engine_booked` mit Korrektur, die die Gutschrift nennt.
- **Rot/Grün:** tests/replay/mechnt_finance.test.js, 3 Tests: an a989a370 2 rot, Schutzprobe grün; am Kandidaten 3/3.
- **Schutzfälle:** Dankgeld anderen Betrags mit Betrag (gebucht) und ohne Betrag (Karte, #pay einmal); Gildenregel;
  M-59 #71 Lohnkarte (naturtest_finance); fix142, patch10b PJ11; keine doppelten Logschlüssel im Fold. Finanzbezogene
  Tests 878/878. Batch und Modern ohne neue Abweichung.
- **Kosten:** 0 USD. **Entscheidung:** übernommen, Commit `fbedbb2b`.
- **Restrisiken:** Meldet die Extraktion die Verkaufsmünzen mit Betrag im Text als „thanks/tip“, wird gebucht (Zweck
  ist dann ausdrücklich ein Extra). Eine Gutschrift älter als der letzte Zug schützt nur die .142-Regel (Zweck + Ware).

## X-03 GPT-MECH-01 – besondere Jagdaufträge: versprochen, aber nicht durchgesetzt

- **Problem (Prüfauftrag):** Werden Höfe, Rudelführer, Einzeltiere oder andere Zielbedingungen versprochen, die die Engine
  nicht durchsetzt (`huntWhyNot`)?
- **Befund (kostenlos, Code und Originale):**
  - ENT-420 (N4 B) sah „besondere Aufträge am bezeichneten Ziel“ vor; umgesetzt wurde bis `a989a370` nur die allgemeine
    Säuberung (Familie im ganzen Umland bzw. Wildgebiet) und die Dungeonebene (`huntRegion`-Kommentar: „Board hunts carry no
    other kind of contract“). Kein Vertragsfeld markiert ein Einzeltier, einen Hof, einen Bau oder einen Rudelführer.
  - Die Aushänge versprechen solche Ziele trotzdem im Wortlaut (`objectives[0].what/where`, `task`, `desired_end_state`):
    „one large adder nesting … by the milestones“ (X-D-31103), „a scarred old lynx that takes chickens by night“ (K13-W),
    „a lone wild boar … Millward Farms“, „grey wolves of the pack … Greybank flocks“ (Phase-1-Bretter des vorigen Tests).
  - Diese Texte standen an allen Stellen, die Erzähler und Spieler lesen, als die ganzen Bedingungen: Annahmezeile
    („Contract memory: …“), Questgedächtnis des Erzählers („desired outcome … these are its whole terms“), Katalog
    („desired outcome“), Brett und `#quest`. Die Zählregel stand nur im HUD nach der Annahme und im Katalog-Populationsfeld.
  - **Natürlicher Beleg:** X-D-31103 #15–#22 (0158f8ef): Die Schreiberin schickt Alaric zurück („either there's more than one
    snake out there, or the one the contract wants is still drawing breath … by that milestone“), der Extractor speichert
    „the first adder killed was not the nesting one“, der Spieler sucht drei Züge das „wahre“ Tier. Ähnlich P2-W-24057-T1 #45/
    #101 („Three of them, mind, not the one I asked for“), P2-M-24051-T1 #71/#79.
  - Die Zählung selbst ist an `a989a370` großzügig (X-D-31103 Endstand 3/1, K13-W 2/1); es entsteht keine Blockade mehr in
    der Engine, wohl aber eine erzählte Zweitbedingung (Reibung, Folgezüge, falsche Erwartungen).
- **Ursache:** Text-/Regelwiderspruch. Die Engine kennt nur einen unterstützten Typ (Säuberung der Art im Gebiet), die
  Vertragstexte beschreiben aber das Einzeltier oder den Ort als Bedingung.
- **Varianten:**
  - A (verworfen): besondere Aufträge durchsetzen (Einzeltier, Hof, Bau, Rudelführer). Bräuchte eine Markierung bei der
    Brettbuchung und eine Identitätsprüfung später erzeugter Kreaturen; neuer Vertragstyp (ausgeschlossen: „keine neue
    Questarchitektur“). Der Ort als Bedingung führte im vorigen Naturtest zur Blockade (CLAUDE-NAT-02, K13-W/M-59).
  - B (verworfen): Brettprompt verbietet Einzeltiere/Höfe/Rudelführer. Modellabhängig, ändert den Brettvertrag, heilt
    keine gespeicherten Verträge.
  - C (übernommen, „Begrenzung auf unterstützte Typen“): Die Engine nennt überall die Zählregel als Bedingung und die
    Beschreibung des Aushangs nur als Fundmeldung (`huntTermsText`): Annahmezeile, Questgedächtnis, Katalog, Brettzeile
    (Zählregel vor der Annahme), `#quest` („Counts: …“). Deterministisch, ohne Modellaufruf, wirkt auch auf bestehende
    Spielstände (keine Migration). Gespeicherte Texte (`task`, `desired_end_state`) bleiben unverändert.
- **Änderungen:** src/v4/guild.js (`huntTermsText`, `goalText` mit `board`), src/context.js (Questgedächtnis),
  src/v4/catalog.js (desired outcome), src/v4/commands.js (Annahmezeile), src/commands.js (`#quest`).
- **Rot/Grün:** tests/replay/mechnt_hunt.test.js, 3 Tests: an `fbedbb2b` (= a989a370 in diesen Dateien) 2 rot, Schutzprobe
  grün; am Kandidaten 3/3.
- **Schutzfälle:** Zählung unverändert (X-D-31103 3/1, K13-W 2/1: Familie und Umland); Dungeonräumung (K13-R, W-41) und
  Fundvertrag v2 (R-53-T1) behalten ihre Bedingungen, kein „Counts“ im Panel. tests/v4/npc_e3_compact: die neue Zeile wird
  auf die erfasste .199-Zeile zurückgebildet (wie Gold), alle anderen Abschnitte unverändert.
- **Replays:** Batch 25 neue begründete Abweichungen (Ursache MECH01-board: nur Text der Brettlesung), 231/231 angenommen,
  0 offen. Modern 1 neue (heron-250#115, dieselbe Brettlesung; „world“ nur über `state.last.outcome`), mit exaktem Eintrag
  angenommen; Prompts von Erzähler/Planer bei aktiven Jagden per bestehender Promptregel. 0 offen.
- **Kosten:** 0 USD.
- **Entscheidung:** übernommen, Commit `af18150d`.
- **Restrisiken:**
  - Ein Artname mit Ortszusatz (`familyOf("Pale Stag of Hollowmere")` = „hollowmer“) zählt nur Tiere mit demselben Zusatz;
    das Brett zeigt dann „grown Hollowmere kind“. Selten: 0 von 101 Aushängen im vorigen Naturtest, nur im alten
    b17-Korpus. Beobachtung in Phase 3, kein vorsorglicher Umbau.
  - Titel wie „Cull the Henhouse Lynx“ bleiben; der Erzähler kann ein Einzeltier inszenieren. Ob die neue Zählregel im
    Text die erzählte Zweitbedingung verhindert, zeigt erst die natürliche Gegenprobe (Phase 3/4).
  - ENT-420 „besondere Aufträge behalten ihre konkrete Bedingung“ ist damit nicht umgesetzt, sondern ausdrücklich auf die
    unterstützte Säuberung begrenzt (vom Auftrag MECH-01 gedeckt). Echte Sonderaufträge wären ein gesonderter Vorschlag.

## X-04 GPT-MECH-04 – neue Orte ohne `go.frame` auf einem Weg aus der Siedlung hinaus

- **Problem (Prüfauftrag):** Ohne `go.frame` wird ein neuer Ort nach der Reisezeit einem Gebiet zugeordnet. Kurze Reisen
  aus einer Siedlung hinaus, neue Orte, Rückkehr zu bekannten Orten und Folgehandlungen beobachten; die Reiseauswertung
  soll nicht nur die geänderte Orts-ID zählen.
- **Befund (kostenlos, Originale des vorigen Naturtests und Phase-1-Läufe an `a989a370`):** 77 Wege ohne Rahmen aus einer
  Stadt geprüft. 9 enthalten ein Ausgangssignal im Wortlaut („out through the east gate“, „head north“, „out of the
  village“, „west of town“), alle 9 echte Ausgänge; 8 davon landeten als Stadtort mit 15 Minuten
  (`go_min_same_settlement`) statt im Umland mit 60 Minuten. 0 Fehltreffer unter den innerstädtischen Wegen.
  Belege: K14-R #18 („the coppice fork“), M-59 #20 („Marla Tetch's barley fields“), M-51-T1 #7 (Ortszeilenpfad, „Reedlow
  Ford on the mill stream“). Folgeketten (M1-H-31014-T1 #7–#15) erben den falschen Elternort.
- **Ursache:** In einer Siedlung ist jeder Weg zu einem neuen Ort „nearby“ (`nearbyNewPlace`); `madeDestination` und der
  Ortszeilenpfad hängen den Ort ohne Rahmen an die Stadt. Nur eine erzählte Reisezeit über dem Rahmen konnte das ändern.
- **Varianten:**
  - A (übernommen, pragmatisch): Wortlaut des Wegs (`leavesSettlement`: hinaus durch Tor/Mauern, Himmelsrichtung als
    Weg, aus der Stadt hinaus, Himmelsrichtung der Stadt) oder eine erzählte Reisezeit über dem Standardrahmen setzen den
    Elternort des neuen Orts auf das Umland der Stadt (sonst Reich, sonst Stadt). N7 A unverändert: der Erzähler darf den
    Ort weiter einfach finden lassen.
  - B (verworfen): Planner muss `go.frame` immer setzen. Modellabhängig, unnötige Promptänderung.
  - C (verworfen): Geografische Beweisarchitektur oder Rückkehr zu GPT-A*. Vom Auftrag ausgeschlossen.
- **Änderungen:** src/v4/movement.js (`leavesSettlement`), src/v4/world.js (`leavingTown`, Standardzielort und gemeldeter
  neuer Ort ohne Rahmen).
- **Rot/Grün:** tests/replay/mechnt_travel.test.js, 5 Tests (Worttest mit 9 positiven und 11 negativen Korpuszitaten;
  K14-R #18 und M-59 #20 im Umland mit 60 Minuten; M-51-T1 #7 Ortszeile im Umland, Reise [60]; Schutzfälle): an `fbedbb2b`
  4 rot, die Schutzprobe grün; am Kandidaten 5/5. naturtest_travel: Erwartung für M-51-T1 #7 auf Umland/60 umgestellt.
- **Schutzfälle:** Innerstädtische Wege bleiben Stadtorte (K13-R 69, K14-R 66, R-46 59/63, W-49 43, W-41 3); W-57-T1 #9
  bleibt Umland mit [60]; Rückkehr zu bekannten Orten unverändert.
- **Reiseauswertung (`naturtest_travel_eval.mjs`):** altes Raster unverändert (vergleichbar), dazu ein Urteil je Weg nach
  dem gemeinten Ziel (journey, goal, goal_area, other, halt, scene, block, stayed, open), Wiederholung desselben Ziels im
  nächsten Zug und verlorene Bewegungswünsche (wishes = go + no_go, carried). Gesamtkorpus (14 Originale, 306 Wünsche):
  - altes Raster Kandidat = Basis: go 259, no_go 47, arrived 168, halted 3, scene 78, stayed 8, open 2; Minuten 5415 gegen
    5280 (+135: die drei Ausgänge mit 60 statt 15 Minuten).
  - Urteil Basis: goal 159, goal_area 3, other 2, journey 4, halt 3, scene 78, block 4, stayed 4, open 2; repeat 1;
    carried 84,6 %. Kandidat: goal 162, goal_area 0, sonst gleich.
  - „other“ (2, beide Seiten gleich): K14-R #7 (bekanntes Ziel Verge, Ankunft an einem neuen Zollhaus an der Kreuzung)
    und M-51-T1 #68 (Downs hinter Hollowmere, Ankunft Woolhouse fold): für die Bewerter, kein Engine-Unterschied.
  - Die Heuristik wurde in der Stichprobe nachgeschärft: Dungeonteile und der Dungeon selbst als Ziel, ein bekanntes Ziel
    über Räume/Teile, unscharfe Namen über die überwiegende Wortüberdeckung, `journey.continue` als eigenes Urteil.
- **Replays:** Batch 2235 Fälle, 231 abweichend, 231 angenommen, 0 offen (keine neue Abweichung). Modern 298 Fälle, 0 offen.
  `npm test` 4429/4429.
- **Kosten:** 0 USD. **Entscheidung:** übernommen, Commit `38e63059`.
- **Restrisiken:** Ausgänge ohne Signalwort („I walk to the mill on the stream“ von einer Stadt aus) bleiben Stadtorte
  mit 15 Minuten (bewusst kein Ausbau der Wortlisten). Ein Ziel, das der Erzähler nach dem Ausgang innerhalb der Stadt
  erzählt, wird nicht zurückgeholt. Natürliche Gegenprobe in Phase 3/4 (Urteil goal_area, Folgeketten).

## X-05 HUD-01/HUD-02 – Nahkampfstart über das HUD; Testspieler und unbekannte Tasten

- **Problem (Phase 1, wiederkehrend):** M1-G-31015 Zug 16 (Rogue, Wolf auf MEDIUM) und M1-E-31008 Zug 11 (Warrior, Gegner
  auf SHORT): Der Spieler wählte im HUD den Basisangriff (E-31008 zuvor „Näher gehen“, die zweite Wahl ersetzte die erste)
  und schrieb Freitext. Das Senden wurde mit „… no movement was declared with it (step closer first)“ abgelehnt, der
  Runner stoppte. 2/2 HUD-Nahkampfstarts mit Warrior und Rogue betroffen; der Mage greift aus MEDIUM an und war nicht
  betroffen (Klassen nicht gleich spielbar).
- **Ursache (Composer, nicht Engine):** Eine zweite Aktionswahl ersetzt die erste; die Nebenaktion „Näher gehen“ steht
  standardmäßig nach der Hauptaktion (am Ausgangsband ungültig); der Hinweis sagt nicht, wie der Schritt erklärt wird;
  eine bloße Markierung mit Hinweis blockiert das Senden, auch den Freitext, ohne Ausweg.
  Engine-Prüfung am Zustand: Angriff allein ungültig, [Angriff, Schritt] ungültig, [Schritt, Angriff] gültig.
- **Varianten:**
  - A (verworfen): automatische Annäherung in der Engine. Widerspricht N5 B und der Spielerhoheit.
  - B (übernommen): Composer kombiniert zwei nacheinander gewählte Optionen „Näher gehen“ und Angriff (beide Reihenfolgen)
    zu Angriff mit Schritt als Nebenaktion, Schritt zuerst; eine Nebenaktion „Näher gehen“ zu einem Angriff steht
    standardmäßig zuerst (⇄ Tauschen bleibt); der Hinweis nennt den Weg, wenn Schritt + Angriff gültig wären; die
    Sendeablehnung bei bloßer Markierung nennt „Entfernen“.
  - C (verworfen): nur besserer Hinweistext. Die zweite Wahl ersetzte weiter die erste (E-31008).
- **HUD-02 (nur Testspieler/Runner):** M1-F-31010 („key=base_class=Rogue“), M1-F-31013 („key=Mage“) und M1-E-31011
  („action:send“, die echte Taste heißt `action-send` und erscheint erst mit einem Entwurf) stoppten den Runner an einer
  ungelisteten Taste; G-31015/E-31008 an einem abgelehnten Senden. Neu: unbekannte Taste, geschlossene Taste und vom
  Spiel abgelehntes Senden sind ein Blick mit Notiz (`[YOUR LAST HUD STEPS]`), kein Abbruch. Ein deaktivierter
  Senden-Knopf bleibt ein Fehler. Phase 1 behält den festen Runner von `a989a370`.
- **Änderungen:** src/action_composer.js; tools/st_live/live/{driver,run_live,players,hud}.mjs.
- **Rot/Grün:** tests/ui/hud01_approach.test.js (echter Composer in Chromium an den Originalpräfixen G-31015 Zug 16 und
  E-31008 Zug 11): an `fbedbb2b` 0/3, am Kandidaten 3/3. tests/live_runner/hud_runner.test.js angepasst und erweitert.
- **Schutzfälle:** „Zurückweichen“ wird nicht kombiniert (getestet); kombiniert wird nur der Einzelschritt „Näher gehen“
  (kind move, dir closer), ein Sprint ist ein ganzer Zug und kein Kandidat; nach „Entfernen“ geht der Freitext
  durch; [Angriff, Schritt] bleibt am Ausgangsband ungültig (Engine unverändert); HUD = Freitext (Validierung unverändert).
- **Tests:** test:ui 282/282, test:tools 254/254, `npm test` 4429/4429.
- **Kosten:** 0 USD. **Entscheidung:** übernommen, Commit `1c04632f`.
- **Restrisiken:** Wählt der Spieler nur den Angriff, bleibt es bei der Ablehnung (jetzt mit dem Weg im Hinweis). Ob
  Warrior und Rogue über das HUD so flüssig spielen wie der Mage, zeigt erst Phase 3/4.

## X-06 P1-HAN-01 – Bestellung gegen einen als „bedingt“ gespeicherten Preis (Reparatur und CLARIFY-Schleife)

- **Problem (Phase 1, M1-C-31006 Z. 5–10):** Eintopf (2 Gold) und gutes Zimmer (3 Gold) brauchten sechs Eingaben: dreimal
  CLARIFY („the two readings of his words differ“) trotz eindeutiger Worte, dann NOT AGREED, dann eine Preisverwechslung.
- **Ursache:** Der Extractor speicherte „three if you want the good room after“ als `phase: conditional` („only if he wants
  the good room after the meal“). Die Planner-Prüfung (`acceptanceWhy` → `tradeTermsWhy`) machte daraus einen Formfehler
  des Plans; die Reparatur ließ das Zimmer weg, `narrowConsent` sah eine andere Lesart und fragte nach. Der Handler selbst
  lehnt einen nicht bindenden Preis ohnehin mit „NOT AGREED — … the price is conditional (…)“ ab (Build .142).
  Korpus: alle 3 als conditional gespeicherten Angebotszeilen (C-31006 #8, K14-R #134 „paid now“, M-51-T1 #126
  Leistungsumfang) sind Fehlklassifikationen; kein echter Fall.
- **Varianten:**
  - V1 (übernommen): Ein nicht bindender Preis ist kein Formfehler des Plans; der Schritt bleibt, der Handler antwortet
    NOT AGREED mit Grund, die Geschichte lässt die Gegenseite einen bindenden Preis nennen. Ein Reparaturpfad weniger.
  - V2 (übernommen, Vertrag): Extractor-Satz zu `phase`: conditional nur, wenn etwas anderes als Alarics eigene Wahl,
    Annahme oder Zahlung zuerst geschehen muss; „if you want it“, „paid now“ und der Leistungsumfang sind firm.
  - V3 (verworfen): conditional ganz abschaffen. Echte Bedingungen („once my apprentice finds one“, fix142) blieben dann
    kaufbar: mögliche Fehlbuchung.
- **Änderungen:** src/v4/planner.js (Prüfung bei offer.accept), src/v4/extract.js (ein Satz).
- **Rot/Grün:** tests/replay/mechnt_trade.test.js (Fixture tests/replay/fixtures/mechnt/M1-C-31006.json.gz, SHA-256 der
  Originale im Fixture): Z. 7 an `38e63059` rot (Reparatur und CLARIFY), am Kandidaten NOT AGREED mit Grund, kein
  Reparaturaufruf; Schutzfall Z. 10 (fester Preis, einmal gekauft) grün auf beiden. fix142: echter conditional bleibt
  unkaufbar.
- **Replays:** Batch 0 neue Abweichungen. Modern: 121 Fälle nur Extractor-Fingerabdruck (neue Promptregel), 5 Fälle mit
  exaktem Eintrag und 2 bekannte Fehlerfälle einzeln mit neuem Fingerabdruck angenommen; Ausgabe und Welt aller 298 Fälle
  unverändert. 0 offen.
- **Restrisiken:** Wirkung von V2 nur live messbar. Bei einer Fehlklassifikation kostet es weiter einen Zug (NOT AGREED,
  dann nennt die Gegenseite den Preis), statt vier.
- **Kosten:** 0 USD. **Entscheidung:** übernommen, Commit `6db4eb8a` (mit X-07). Prüfung am Endstand b2336ed7: npm test 4438/4438, test:tools 254/254, Batch 0 neue Abweichungen, Modern 0 offen.

## X-07 P1-HAN-02 – Zusage zur Gildengebühr nicht als Zahlungswille gelesen (F2, wiederkehrend)

- **Problem (Phase 1, 3 Fälle):** C-31006 Z. 17 „Twenty gold it is — I pay the fee and ask the clerk to register me“,
  G-31012 Z. 5 „I pay the twenty-gold registration fee, fill in the form …“: „NOT REGISTERED — no free payment was
  proposed“, die Erzählung buchte Zahlung und Plakette trotzdem (Text und Zustand weichen ab). E-31008 Z. 5 „I put 20 gold
  on the counter …“: der Planner plante keine Zahlung.
- **Ursache:** `payArgument` liest den Zahlungswillen nur im Satzteil um die Geldworte; „I pay“ stand in einem anderen
  Satzteil des Schritts bzw. vor einem Betragsadjektiv („twenty-gold registration fee“).
- **Varianten:**
  - A (übernommen): Für die Gildengebühr gilt sein schlichtes „I pay“ in den Worten desselben Schritts (die vorhandene
    Lesart einer Zahlung ohne Geldworte) als Wille, wenn seine Worte genau den Gebührenbetrag nennen. Frage oder Weigerung
    zählen nicht. Keine neue Wortliste.
  - B (verworfen): „it is“ in die Zustimmungswörter aufnehmen. Wortlistenausbau, deckt G-31012 nicht.
  - C (offen, nicht umgesetzt): Zahlung ohne geplanten pay-Befehl (E-31008 Z. 5). Dafür müsste die Engine eine Zahlung aus
    seinen Worten lesen, die der Planner nicht plante. Restrisiko.
- **Änderungen:** src/v4/commands.js (pay, Gildengebühr).
- **Rot/Grün:** mechnt_trade.test.js: C-31006 Z. 17 an `38e63059` rot, am Kandidaten registriert, 20 Gold, Auftrag
  angenommen; G-31012 Z. 5 ebenso; Schutzfälle Frage, Weigerung, anderer Betrag (nichts bezahlt, nicht registriert).
- **Replays:** Batch 0 neue Abweichungen, Modern 0 offen.
- **Kosten:** 0 USD. **Entscheidung:** übernommen (A, B), Commit `6db4eb8a` (mit X-06); C bleibt offen.

## X-08 GPT-MECH-03 – Sprachregeln des Planners (charge/rush/lunge)

- **Beobachtung (kostenlos):** Ablation der beiden T3-Regeln (Schrittwort statt unbekannter Fertigkeit, Annäherungswort vor
  einem Angriff außer Reichweite) an `38e63059`: Batch 17 von 2235 Fällen ändern sich (b16–b19), Modern 0. Die Regeln
  greifen also selten, aber tatsächlich; ein Entfernen würde die Fälle zurückwerfen, für die sie gebaut wurden.
- **Natürlicher Befund (Phase 1, M1-E-31008 Z. 10, Warrior mit Charge):** „I charge the nearer lookout and cut it down“ →
  Plan Charge allein; „Charge must end ENGAGED; Goblin Lookout A is too far (MEDIUM)“, nichts geschah. Die T3-Regel nahm
  jedes Wort aus, das eine bekannte Fertigkeit benennt, und kannte den Standardabstand MEDIUM eines anwesenden Wesens ohne
  Band nicht (sceneStep/Kampfbeginn setzen ihn).
- **Varianten:**
  - A (übernommen, Vereinfachung statt Ausbau): Ein Wort, das genau die Fertigkeit des Angriffs benennt, ist diese
    Fertigkeit und seine Annäherung zugleich; ihre Reichweite zählt ihr Extra-Band (Charge: SHORT). Außerhalb eines Kampfes
    steht ein Anwesender ohne Band auf MEDIUM. Die Wortliste bleibt unverändert.
  - B (verworfen): T3 entfernen. 17 Batchfälle zurück, der Charge-Fall bliebe abgelehnt.
  - C (verworfen): Charge auf dem C-Pfad immer mit normalem Schritt. Automatische Annäherung ohne seine Worte (N5 B).
- **Rot/Grün:** tests/replay/mechnt_charge.test.js (Fixture M1-E-31008): an der Basis rot, am Kandidaten Kampfbeginn,
  Schritt, Charge (8 STA); Schutzfall: dieselben Worte mit Heavy Slash geplant lesen keinen Schritt.
- **HUD:** Ein HUD-Angriff wird nie aus Worten gelesen (`hudSeqs`); mit dem HUD-Weg (X-05) braucht der Kampfstart keine
  Sprachregel. Beobachtung in Phase 3: wie oft T3 dort noch greift.
- **Kosten:** 0 USD. **Entscheidung:** übernommen, Commit `c95578c1`. Batch und Modern am Endstand ohne neue Abweichung (die Vereinfachung ändert keinen Batchfall; die Ablation ohne T3 hätte 17 geändert).

## X-09 HUD-03 – Testspieler sieht den Auswahl-Chip nicht (Runner)

- **Problem (Phase 1):** M1-D-31007-T1 Z. 8 (Heavy Slash auf einen Hund außer Reichweite) und M1-E-31011 Z. 11: Nach der
  Fertigkeitswahl gab es keinen Entwurf und daher keinen Knopf „Aktion senden“; der Chip mit dem Grund („step closer
  first“, am Kandidaten mit „Näher gehen zusätzlich wählen“) war für einen Menschen sichtbar, stand aber nicht im
  Bildschirmtext des Testspielers. Er erfand „action:send“; der Runner von `a989a370` stoppte.
- **Änderung (nur Runner):** tools/st_live/live/driver.mjs (`hudChip`), players.mjs („your HUD choice: …“ vor der
  Statuszeile). Test: tests/live_runner/hud_runner.test.js (Chip gezeigt, verborgen, entfernt).
- **Kosten:** 0 USD.
- **Kosten:** 0 USD. **Entscheidung:** übernommen, Commit `b2336ed7` (nur Prüfwerkzeug). Kandidat K1 für Phase 3 = `b2336ed7`.

## Beobachtung B-01 – erzählte Reisedauer gegen die gebuchte (travel_time_flat)

- **Befund (Phase 1, 4 Fälle in 3 Läufen):** C-31006 Z. 4 „half a day's walk“ Ashbridge → Marrowfen: gebucht 60 + 15 Minuten
  (09:00 → 10:15), erzählt „The sun stood past noon“; der Testspieler bemerkt den Widerspruch im HUD. Ebenso C-31005-T1
  Z. 5 („a day walking“), C-31006 Z. 13.
- **Einordnung:** Die Zeiten folgen der verbindlichen Regel 15/60 (keine Änderung). Die Abweichung entsteht, weil die
  GOES-Zeile dem Erzähler die gebuchte Dauer nicht nennt. Eine Erzählerzeile mit der Uhrzeit der Ankunft wäre die
  kleinste Korrektur. (Erste Einschätzung: nach Phase 3 entscheiden. Revidiert, siehe X-10: Die Bewerter zählten die
  Fälle als nicht sofort richtig und nie wiederhergestellt, 5 Züge in 4 Läufen, das häufigste Muster der Phase 1; die
  Zeile ändert nur den Erzählerprompt, nicht Ausgabe oder Prompt von Planner/Extractor.)

## X-10 B-01 – Erzähler erfährt die gebuchte Reisezeit (travel_time_flat)

- **Ursache:** Die Welt bucht für einen Weg zu einem bekannten Ort die feste Zeit (arrival.js `arrivalFloor`: 15 Minuten in
  einer Siedlung oder einem Gebiet, sonst 60). Der Erzähler sah nur die Uhrzeit vor dem Weg und „GOES — to X“ ohne Dauer und
  erzählte nach dem Wortlaut des Spielers („half a day's walk“ → „The sun stood past noon“). Die Uhr blieb bei 10:15, Text und
  HUD liefen bis zum nächsten Schlaf auseinander. Bewerter: C-31005-T1 #5, C-31006 #4 und #13, G-31012 #8 (nicht sofort,
  nicht wiederhergestellt), E-31008 #8 (geringfügig).
- **Varianten:** A: Minuten in die GOES-Zeile (outcome.actions); verworfen, weil damit jeder Batchfall mit einem Weg seine
  Ausgabe ändert. B: eigene Zeile „WAY TIME“ nur im Erzählerkontext (context.js, unter TRAVEL THIS TURN): gewählt.
  C: Reiseregel ändern: ausgeschlossen (15/60 verbindlich).
- **Änderung:** `wayTimeLine`: Summe von `arrivalFloor` über die noch offenen Wege dieses Zugs (C-Pfad, bekannte Orte, kein
  Dungeon, kein Halt, kein neuer Ort) und die ungefähre Ankunftszeit. Gekoppelte Wege sind schon gebucht (Kopfzeile zeigt
  sie). Eine weitere Stelle, zu der die Erzählung ihn dort führt, bucht wie bisher 15 Minuten dazu.
- **Repro/Test:** tests/replay/mechnt_waytime.test.js: C-31006 #4 nennt „60 minutes … about 10:00 (morning)“, Buchung
  unverändert 75 (60 + 15 bis ins Gasthaus); Schutzfälle C-31006 #7 (kein Weg) und E-31008 #8 (Dungeon): keine Zeile,
  Buchung unverändert. Basis: 1 rot, Schutzfall grün; Kandidat 2/2.
- **Replays:** Modern: 28 Fälle ändern nur den Erzählerprompt, alle mit einer Zeit gleich der gebuchten (15 oder 60);
  Promptregel B-01 (narrator; plan/plan_repair nur wegen der schon angenommenen Regel N6 A). 0 offen.
- **Restrisiko:** Wege in einen Dungeon und zu neuen Orten bleiben ohne Zeile (bewusst eng). Ob das Modell die Zeile
  befolgt, zeigt erst Phase 3.

## X-11 P1-HAN-03 – Münzen im Satz des zitierten Schritts (A-31001 #8) – verworfen

- **Befund:** „“Twenty-two it is … house throw,” I say, counting out twenty-two gold into her palm.“ Der Planner zitierte
  die Rede als Schritt, die Münzworte stehen im selben Satz dahinter; `payArgument` sucht sie nur im Zitat:
  „money_not_found“, Plan und Reparatur scheitern, „NOT EXECUTED — planner failed“.
- **Variante:** Münzworte, die nicht im Zitat stehen, einmal im Satz des Zitats suchen (finance_evidence.js). Repro grün
  (kein Planfehler, keine Reparatur, danach „NOT PAID — … no hand-over“, weil „into her palm“ keine bekannte Übergabe
  ist), Batch/Modern 0 Abweichungen.
- **Entscheidung:** verworfen. N9 B (verbindlich) friert den Finanzleser ein (Test „N9 B: the finance reader is frozen“,
  SHA-256 der Datei); eine Änderung braucht eine eigene Entscheidung. Eine Übergabe-Phrase „into her palm“ wäre zudem eine
  neue Phrasenregel, die N9 B ausdrücklich durch die Bestätigungskarte ersetzt. Archivscan: money_not_found in 5 weiteren
  Läufen, jeweils andere Muster. Restrisiko dokumentiert.
- **Prüfung HAN-02 gegen N9 B:** HAN-02 ändert den Leser nicht (Freeze-Test grün); es verwendet im Gebührenhandler die
  vorhandene Lesart `payArgument(...).act === 'will'` für „I pay the fee“, wenn der genaue Gebührenbetrag in einem anderen
  Satzteil verifiziert ist. Keine neue Phrase; Frage/Verneinung/anderer Betrag zahlen nichts. Vereinbar mit N9 B; im
  Bericht offen genannt.

## X-12 P1-GELD-01 – ein Goldstück als Inventargegenstand (A-31001 #15)

- **Befund:** Der Kurier legt „a gold piece … on the edge of the satchel for Alaric to take“; „I take the gold from the
  satchel's edge“ → Planner `take {new: "the gold piece on the satchel's edge"}` → `object.created` „the gold piece on the
  satchel's edge“ (Gegenstand), Gold bleibt 50; #16 „holds the gold piece already“. Geschützte Geldfolge falsch gebucht.
- **Ursache:** domain.js `isLooseCoin` schnitt zuerst bis zum letzten Besitz-s ab („satchel's “) und prüfte dann nur
  „edge“. Dieselbe Ursache bei „the coin from the bandit's purse“.
- **Änderung:** erst den Ort abtrennen (in/on/from/…), dann das Besitz-s des Restes. Keine neuen Münzwörter.
- **Tests:** mechnt_trade P1-GELD-01: #15 ergibt „TAKES — … coin counts in his purse“, kein object.created; Lesarten:
  Münze ja für satchel's edge, bandit's purse/coins, „in coin“, on the counter, „twenty-two gold“; nein für a coin purse,
  the merchant's purse, a ring in gold, the courier's letter, the purse on the satchel's edge. Basis 2 rot; Kandidat grün.
- **Entscheidung:** übernommen, Commit `60f0ae7c`; K2 = 60f0ae7c.
- **Restrisiko:** Ob der Extractor die Münze dann bucht (MECH-05-Pfad), zeigt nur ein Live-Lauf (Aufzeichnung stammt vom
  alten Wortlaut der TAKES-Zeile).

## X-13 P1-B-02 – Rang E für einen gewöhnlichen Wolf (D-31009-T2 #10)

- **Befund:** Ein verwundeter, vernarbter Wolf aus einem Jagdauftrag erhielt vom Extractor `individual_rank: "E"`; die
  Engine leitete daraus Stufe 21 ab (Spielerstufe 1). Der Bewerter zählte den Kampf als nicht sofort richtig und nie
  wiederhergestellt (extractor_individual_rank). Antwortenscan Phase 1: 2 von 159 Kreaturzeilen mit Rang E.
- **Ursache:** Der Vertrag der Kreaturzeile nannte für `individual_rank` keine Grenze; „stronger“ war geregelt, „E“ nicht.
  Die Engine übernimmt den Rang wie vorgesehen (Engine-Autorität bleibt; kein Klemmen der Stufe).
- **Varianten:** A: Stufe in der Engine kappen (verworfen: neue Balanceregel, N-Grenzen). B: Vertragssatz im Extractor
  (content/deltas.json): Rang E nur für ein Einzelwesen, das die Antwort selbst als außergewöhnlich weit über seiner Art
  festlegt, nie für ein gewöhnliches, scheues, verletztes, vernarbtes oder das Ziel eines Auftrags: gewählt.
- **Repro/Test:** tests/replay/mechnt_creature.test.js: Die Regel steht in jedem extract-Prompt von D-31009-T2 #10;
  Schutzfall: Aufzeichnung unverändert verarbeitet (Wolf Stufe ≥ 15, Engine ohne Klemme). Basis 1 rot, Kandidat 2/2.
  `replayTurn` gibt dafür zusätzlich `prompts` zurück.
- **Replays:** Modern: 7 Fälle ändern nur den extract-Prompt, Ausgabe und Welt gleich; Promptregel B-02. 0 offen.
- **Restrisiko:** Wirkung nur über das Modell; Gegenprobe in Phase 4 (Kreaturzeilen mit Rang E zählen).
- **Entscheidung:** übernommen, Commit `46966799` (Batch 0 offen, Modern 0 offen, npm test 4444/4444, test:tools 256/256).
  K3 = 46966799 für die Phase-3-Läufe, die nach 16:42 UTC starten (M3-W-32047, M3-R-32049, M3-M-32051, M3-W-32041-T1).

## X-14 HUD-04 – Testspieler bleibt nach dreimal ungültigem JSON stecken (M3-W-32041) – nur Runner

- **Befund:** M3-W-32041 (K1) endete nach 42 Zügen mit rc=1: Der LLM-Testspieler antwortete dreimal mit Prosa vor einem
  abgebrochenen JSON-Block. Kein Produktfehler; die Kampagne war fortsetzbar.
- **Änderung:** tools/st_live/live/players.mjs `salvagedMessage`: Nach dem dritten invalid_json sendet der Runner die
  Worte vor dem ersten Codeblock/JSON (≤ 600 Zeichen, mit Buchstaben, ohne „#“) als Spielereingabe, markiert
  `salvaged: true`, Strategie „salvage“. Sonst Abbruch wie bisher.
- **Tests:** tests/live_runner/player_completion.test.js +2 (Rettung; nichts Brauchbares → Abbruch). test:tools 256/256.
- **Entscheidung:** übernommen, Commit `5bbdab5e`; K2 = 5bbdab5e (nur Runner, Produktcode gleich 60f0ae7c).
  M3-W-32041 bleibt mit rc=1 gewertet; technische Wiederholung M3-W-32041-T1 mit eigener ID.

## Beobachtung B-03 – andere Münzworte in der Erzählung (other_currency) – kein Eingriff

- **Befund (Phase 1, 9 Züge in 4 Läufen):** „Three silver a telling“, „a copper more than cold — that's 2 gold“, „six
  shillings“, „a copper a night“, „two copper— … Two gold“. Alle Buchungen in Gold; keine Fehlbuchung, keine Ablehnung
  wegen einer anderen Münze. Der Planner fragt bei einer Summe in Silber/Kupfer nach (commands.js `otherCoin`, CLARIFY).
- **Ursache:** Stil des Modells. Die Regel steht schon in jedem Erzählerzug (context.js `V4_OUTPUT_LINE`: „Every sum of
  money is whole gold … copper and silver are metals, never money“) und in der Lore (lore.currency, wortabhängig).
- **Entscheidung:** kein Eingriff (keine belegte Folge für Buchung oder Spielfluss; eine schärfere Promptregel wäre
  vorsorglich). Beobachtung in Phase 3: Folgezüge, in denen der Spieler in Kupfer/Silber zahlen will.

## X-15 EXT-01 – Antwortzeilen für nicht gefragte Schritte melden „Weltübernahme unvollständig“ (extractor_dropped)

- **Befund (Phase 1, Ursache extractor_dropped 10 Züge in 6 Läufen):** Die Hälfte der Fälle war „content-free … without
  visible loss“: Der Extractor schrieb Antwortzeilen für Schritte, die keine fragen (guild.register, board.read, ein
  Schritt ohne Nummer). Der Parser verwarf sie (`answer for step "2" that was not asked`), die Antwort galt als `partial`,
  unter der Antwort stand „WORLD TAKEOVER INCOMPLETE — 2 lines of the report could not be read … Erneut übernehmen ·
  swipe“. Der Spieler wird zu einem unnötigen Neuaufruf oder Swipe eingeladen; die Bewerter zählen eine
  Wiederherstellungsgelegenheit.
- **Korpus (kostenlos):** Phase 1 + M3-W-32041: 25 unvollständige Übernahmen, davon 7 allein aus diesem Grund.
  Architektur-Naturtest (Archiv, alle Läufe): 100, davon 27 allein aus diesem Grund. Die übrigen Gründe (abgebrochene
  Zeile, place ohne name, quest.detail, bid mit erfundener ID, memory ohne text, Antwort mit falschem Feld) bleiben.
- **Ursache:** extract.js `parseExtraction` zählt jede verworfene Zeile als `dropped`; eine Antwort für einen nicht
  gefragten Schritt hat keine Form, in der die Engine sie anwenden könnte, verliert also nichts.
- **Varianten:** A (übernommen): solche Zeilen weiter als verworfen protokollieren (delta.rejected, rule schema), aber
  nicht als `dropped` zählen. B (verworfen): Extractorvertrag schärfen („answer only the asked steps“): modellabhängig,
  ändert jeden extract-Prompt. C (verworfen): Hinweis ganz entfernen: verlöre echte Verluste.
- **Repro/Test:** tests/replay/mechnt_extract.test.js: D-31009-T2 #3 und A-31001 #5 ohne Hinweis, Ablehnung weiter
  protokolliert; Schutzfälle A-31001 #14 (abgebrochene Zeile: weiter unvollständig), falsch nummerierte Antwort (der
  gefragte Schritt fehlt: weiter unvollständig), kaputte Antwort eines gefragten Schritts (dropped 1). Neu: eine Meldung
  „nothing“ neben einer solchen Zeile ist ein sauberer Bericht (kein Notfallaufruf). Basis 3 rot, 2 Schutzfälle grün;
  Kandidat 5/5.
- **Replays:** Modern 0 offen (keine Änderung von Prompt oder Welt).
- **Entscheidung:** übernommen, Commit `0003d476` (Batch 0 offen, Modern 0 offen, npm test 4449/4449, test:tools 256/256).
  Nicht in K3 (Phase-3-Läufe ab 16:42 UTC laufen auf `46966799`); natürliche Gegenprobe in Phase 4.

## X-16 HAN-04 – genannter Preis nur als Fakt gemeldet: Kauf scheitert (F-31010-T1 #16/#17)

- **Befund:** Brenna nennt den Preis des Dachzimmers zweimal mit Münzwort („Night's one gold“, „One gold the night“),
  innerhalb seines Limits von 1 Gold. Der Extractor antwortet auf den buy-Schritt `priced: true`, meldet den Preis aber
  nur als fact („offers lodging … loft room for the night at one gold“), nie als ihre offer-Zeile: „NOT BOUGHT — … named
  no binding total“. In #17 zahlt er „one gold coin into Brenna's palm“: NOT PAID, keine Karte (kein Angebot, an das sie
  binden könnte). Bewerter: extractor_answer_without_amount, handover_words_not_read.
- **Korpus (kostenlos):** Phase 1 + M3-W-32041 und alle Läufe des Architektur-Naturtests: 51 buy-Antworten, alle
  `priced: true`; 12 ohne offer-Zeile, 7 davon endeten mit NOT BOUGHT (die übrigen fanden ein offenes Angebot).
- **Ursache:** Der Antwortvertrag des buy-Schritts (content/deltas.json `expected.buy`) fragt nur „did someone name a
  price“; dass dieser Preis als offer-Zeile zu melden ist, steht nirgends dort. Die Regel „A price someone merely mentions
  is a fact“ zieht das Modell zum fact.
- **Varianten:** A (übernommen): ein Satz im buy-Antwortvertrag („priced true: report that price as the seller's offer line
  too (he can buy it now), never only as a fact“). B (verworfen): die gebundene Reparatur Z3.1 (`issues`) wieder als
  zweiten Aufruf schalten: ein zusätzlicher Modellaufruf in jedem vierten Kaufzug. C (verworfen): „into her palm“ als
  Übergabe lesen: neue Phrasenregel im eingefrorenen Finanzleser (N9 B). D (verworfen): Preis aus dem fact übernehmen:
  Engine würde aus einer Erzählnotiz buchen.
- **Repro/Test:** tests/replay/mechnt_offer.test.js (Fixture M1-F-31010-T1): Regel steht im extract-Prompt von #16;
  Schutzfälle: Aufzeichnung bucht unverändert nichts; der pay-Schritt in #17 bleibt ohne die Regel. Basis 1 rot,
  2 Schutzfälle grün; Kandidat 3/3.
- **Replays:** Modern 0 offen (extract-Prompts der Züge mit buy-Schritt; Promptregel HAN-04 ergänzt).
- **Restrisiko:** Wirkung nur über das Modell; Gegenprobe Phase 4 (F-31010, A-31001, A-31002: buy-Antworten ohne offer).
- **Entscheidung:** übernommen, Commit `d6db5818` (Batch 0 offen, Modern 0 offen, npm test 4452/4452, test:tools 256/256).
  Nicht in K3; natürliche Gegenprobe in Phase 4.

## X-17 HUD-05 – HUD-Phasenauswahl „näher + Angriff“ zweimal als „Auswahlbindung fehlt“ abgelehnt (M3-W-32041 #33/#34)

- **Befund:** Warrior wählt im HUD den Kampfstart mit Schritt näher und Basic Attack (Auswahl = 2 Schritte). Der Planer
  bindet nur `seqs:[1]`; reconcileHudPlan lehnt ab („Auswahlbindung fehlt oder ist doppelt“). Zwei Eingaben verloren,
  Bewerter: hud_binding_error ×2, false_refusal ×2.
- **Ursache:** Das Bindungsbeispiel im Planer-Prompt (planner.js) zeigte fest `"seqs":[1]`; bei einer Auswahl mit zwei
  Schritten kopiert das Modell dieses Beispiel. Die Prüfung verlangt genau die Schritte der Auswahl.
- **Varianten:** A (übernommen): das Beispiel nennt die Schritte der aktuellen Auswahl (`hudCommands(selection)`); dazu
  eine enge Ergänzung: eine Teilbindung wird nur dann vervollständigt, wenn der Plan genau einen Lauf von Befehlen hat,
  der Schritt für Schritt der Auswahl gleicht (ohne needs/targets/item/area, sprint nur false/null). B (verworfen): die
  Bindungsprüfung allgemein lockern (jede Teilmenge genügt): ließe fremde Befehle als Auswahl durch. C (verworfen):
  zweiter Planeraufruf bei Bindungsfehler: zusätzlicher Modellaufruf.
- **Repro/Test:** tests/replay/mechnt_hud.test.js (Fixture M3-W-32041): #33/#34 ohne action_error, Schritt MEDIUM→SHORT,
  Angriff außer Reichweite korrekt nicht gemacht; Prompt zeigt `[1,2]`; Schutzfälle: Einzelschritt #37 unverändert `[1]`,
  jede andere Abweichung (anderes Ziel, andere Fähigkeit, needs, sprint true, falsche Reihenfolge, zwei Läufe, leere
  oder widersprüchliche Bindung) wird wie bisher abgelehnt. Basis 4 rot, 2 Schutzfälle grün; Kandidat 6/6.
- **Replays:** Batch 0 offen, Modern 0 offen (keine neue Regel nötig). npm test 4458/4458, test:tools 256/256.
- **Kosten:** 0 USD. **Entscheidung:** übernommen, Commit `38f885dc`. Natürliche Gegenprobe Phase 4 (Warrior/Rogue HUD).

## X-18 BAND-01 – Extractor setzt eine Kreatur aus Prosa-Entfernung zurück (M3-W-32041 #36/#38)

- **Befund:** Nach dem verweigerten Kampfstart („Wolf F is at MEDIUM; Basic Attack reaches ENGAGED at most“) erzählte der
  Erzähler „forty paces“; der Extractor meldete `position mon.w1_1 LONG`. Der Schritt LONG→MEDIUM aus #37 wurde in #38
  wieder rückgängig gemacht, der Warrior musste denselben Schritt wiederholen (#39). Bewerter: extractor_band_from_prose ×2,
  Fehlbuchung ×2, ein zusätzlicher Zug; Warrior brauchte 10 Eingaben bis zum ersten Treffer.
- **Korpus (kostenlos):** Bandänderungen des Extractors direkt nach einem verweigerten Kampfstart: 11 im
  Architektur-Naturtest, 2 in M3-W-32041 (beide gegen das in der Verweigerung genannte Band); dazu im Architektur-Naturtest 27 weitere
  Bandänderungen ohne gebuchten Engine-Schritt dieses Zuges.
- **Ursache:** Der Extractorvertrag sagt „Preserve an established band unless the reply clearly changes distance“, aber
  sein Katalog zeigt kein Band (PRESENT nur mit Namen); der Extractor kann das etablierte Band nicht bewahren und
  übersetzt jede genannte Entfernung neu.
- **Varianten:** A (übernommen): eine Extractor-Zeile `RANGE BANDS NOW` mit den Bändern der anwesenden Kreaturen und
  Bedrohungen (nur außerhalb eines Kampfes, nur C-Pfad) und dem Satz „keep each unless the reply clearly moves someone
  nearer or farther; a distance it only names is no move“. B (verworfen): Engine hält das in der Verweigerung genannte
  Band fest (T2-Erweiterung): würde auch erzählte Annäherungen der Kreatur blockieren (NPC-Autonomie): 7 der 13
  Korpusfälle waren Annäherungen, 6 Entfernungen. C (verworfen): Erzähler auf Bänder statt Schritte verpflichten: ändert die Erzählung
  jedes Kampfvorfelds, behebt die Neuübersetzung im Extractor nicht.
- **Technische Vorprobe TV-BAND01 (Gruppe x, 18 Aufrufe, 0,0093 USD, kein 429):** aufgezeichnete extract-Aufrufe #36/#38,
  je 3× Basis (38f885dc) gegen Kandidat: Basis LONG in 4/6 (#36 2/3, #38 2/3), Kandidat 0/6 (#36: MEDIUM, SHORT – die
  Erzählung lässt den Wolf näherkommen –, MEDIUM; #38: keine Positionszeile ×3). Schutzfall (gleicher Prompt, Antworttext
  durch klar erzählten Rückzug ersetzt): beide Varianten 3/3 LONG.
- **Repro/Test:** tests/replay/mechnt_band.test.js (Fixture M3-W-32041): #36/#38 zeigen Wolf F MEDIUM; Zeile listet alle
  vier Wölfe; Schutzfälle: Aufzeichnung bucht unverändert (nur Vertrag), keine Zeile in Stadtzügen ohne Kreatur, keine
  Zeile im Kampf und außerhalb des C-Pfads. Basis 3 rot, 3 Schutzfälle grün; Kandidat 6/6.
- **Replays/Tests:** Modern 0 offen (BAND-01-Regel; 4 exakte Einträge mit neuem Extractor-Fingerabdruck, Ausgabe/Welt
  geprüft gleich), Batch 0 offen, Kontextregister um `RANGE BANDS NOW` ergänzt (Klasse P, Rolle X).
- **Kosten:** 0,0093 USD (TV-BAND01). **Entscheidung:** übernommen, Commit `49b8a38f` (npm test 4465/4465, test:tools
  256/256). Restrisiko: Wirkung über das Modell; natürliche Gegenprobe in Phase 4 (Kampfvorfeld Warrior/Rogue).

## Beobachtung B-04 – Münzen als Inventargegenstand (M3-W-32041 #19) – durch GELD-01 bereits behoben

- Auf K1 (`b2336ed7`, vor GELD-01) wurde „I take the ten gold from the counter's edge“ zum Gegenstand „the ten gold from
  the counter's edge“. Replay auf dem aktuellen Stand: „TAKES — … coin counts in his purse“, kein Objekt. Natürlicher
  Gegenfall als Test ergänzt (tests/replay/mechnt_trade.test.js), Commit `7ead7dc0`. Kein neuer Eingriff.

## X-19 EXT-02 – bekannte Orte und Kreaturen per ID ohne Namen/Art verworfen („Weltübernahme unvollständig“, verlorene Ankunft)

- **Befund:** M3-R-32043 und M3-M-32045 (K2): 22 unvollständige Übernahmen; wiederkehrende Schemaverwürfe
  `place: $.name: expected string` (6) und `creature: $.species: expected string` (5). Rohzeilen:
  `{"type":"place","ref":"loc.alderwatch.guild_hall","known":"here","alaric_here":true}`,
  `{"type":"place","id":"loc.glassmere.guild_hall","known":"here","alaric_here":true}`,
  `{"type":"creature","id":"mon.npcdannetdog","here":true}`.
- **Korpus (kostenlos):** Phase 1 + Phase 3 + Architektur-Naturtest: 147 unvollständige Übernahmen; 34 mit namenloser
  Ortszeile, 5 mit artloser Kreaturzeile; bei 36 war das (allein oder mit einer ungefragten Antwort) die einzige Ursache.
- **Ursache:** Vertrag und Schema widersprechen sich: der Vertrag sagt „A known place by its id as ref“ und „a known one
  by id“, das Zeilenschema verlangt `name` bzw. `species` trotzdem. Das Modell folgt dem Vertrag und wird verworfen. Folge
  nicht nur ein Hinweis: M1-G-31012 #13 trug die Erzählung ihn in die Gildenhalle, die verworfene Zeile ließ ihn in
  „Glassmere“; #14 lehnte die Abgabe als „contracts are turned in at a Guild hall“ ab (falsche Ablehnung, vom Bewerter als
  narrator_contradiction gezählt).
- **Varianten:** A (übernommen): softLine ergänzt, was die Zeile über einen bekannten Datensatz weglässt, aus dem Datensatz
  selbst – Name eines bekannten Orts (ref = bekannte ID; auch als `id` geschrieben), Art einer bekannten Kreatur (id) –
  wie es softLine schon für Fäden per ID tut (KR2-07). Ein neuer Ort braucht weiter seinen Namen, eine unbekannte oder
  personenhafte ID weiter die Art. B (verworfen): `name`/`species` im Schema optional machen: ändert den Vertragstext
  aller Züge („name?:string“) und lädt das Modell ein, auch neue Orte namenlos zu melden. C (verworfen): solche Zeilen
  stillschweigend ignorieren (wie EXT-01): verlöre die berichtete Ankunft in G-31012 #13.
- **Repro/Test:** tests/replay/mechnt_extract.test.js (EXT-02): F-31010-T1 #16 und W-32041 #3 ohne Verwurf; G-31012 #13
  in der Gildenhalle, #14 (verkettet) ohne „not at a Guild hall“, stattdessen der richtige Grund („ledger has not been
  found“, Teilstufe angeboten); bekannte Kreatur per ID wird diese Kreatur. Schutzfälle: neuer Ort ohne Namen, unbekannte
  Orts-ID, unbekannte Kreatur-ID und eine Personen-ID bleiben verworfen. Basis 3 rot, 6 Schutzfälle grün; Kandidat 9/9.
- **Replays/Tests:** Batch 0 offen, Modern 0 offen (kein Prompt geändert; kein Modernfall enthielt solche Zeilen),
  npm test 4469/4469, test:tools 256/256.
- **Kosten:** 0 USD. **Entscheidung:** übernommen, Commit `407ccc8c` = Kandidat **K4** (K3 + EXT-01, HAN-04, HUD-05,
  BAND-01, EXT-02). Die beiden noch nicht gestarteten Langkampagnen (M3-M-32051, M3-W-32041-T1) und die 14 Gegenproben
  (M4-*) laufen auf K4.
