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

### X-19 Nachtrag – natürlicher Gegenfall aus einem unabhängigen Lauf (Commit `d6a56cca`, nur Test)

- **Befund (Bewertung M3-M-32045, K2 ohne EXT-02):** #65–#78 „Ortsdesync“: Beide Ortszeilen des Extractors (Gildenhalle und
  Stadt nur per ID) wurden mit „place: $.name: expected string“ verworfen; der Zustand blieb `loc.glassmere`, der Erzähler
  zeigte den Schalter der Halle. Neun Abgabe- und Annahmeversuche wurden mit „contracts are turned in at a Guild hall“ bzw.
  „is taken at the Guild hall of Glassmere“ abgelehnt; der Anhängerauftrag (READY seit #61) wurde nie bezahlt.
- **Gegenprobe (kostenlos, Replay mit den aufgezeichneten Antworten):** K2 `5bbdab5e`: #65 partial, Ort `loc.glassmere`,
  #67/#68 CANNOT TURN IN. K4 `407ccc8c`: #65 nicht partial, Ort `loc.glassmere.guild_hall`; Kette #66–#68 ohne
  Gildenhallen-Ablehnung, #68 „TURNS IN … pays 55 gold“. Auch #29 (Glimmerdeep, Ortszeile ohne Namen) ist auf K4 nicht mehr
  partial.
- **Test:** `mechnt_extract.test.js` „EXT-02 natural counter-case M3-M-32045 turns 65–68“ (Fixture 203 KB, Geheimnisscan 0).
  Basis `49b8a38f`: 4 rot (3 EXT-02-Tests und der neue), Kandidat: 10/10.

### Beobachtungen aus den K2-Langläufen (M3-R-32043, M3-M-32045) – Einordnung ohne Eingriff

- **Rogue aus MEDIUM (R-32043 #21, #63):** „ATTACK NOT MADE — … his declared approach brings him to SHORT; Basic Attack reaches
  ENGAGED at most (step closer again or sprint first). Nothing spent for it.“ Der Planner setzte `sprint: true`; ein Sprint ist
  nach Kanon (.282 K9, ENT-381) der ganze Zug ohne Angriff. Regelgerecht und klar gemeldet, nichts verbraucht; der Rogue braucht
  aus MEDIUM eine Runde mehr als die Mage (Fernkampf) und der Warrior (Charge, MECH-03). Kein Eingriff (kein vorsorglicher
  Rebalance); Bewerter: combat_entry 5/5 in Ordnung.
- **„arrival pending“ (M-32045 #29, #33):** Tätigkeit am Ziel im selben Zug wie der Weg dorthin wird als „the earlier journey has
  not arrived yet“ abgelehnt. In diesem Auftrag nur diese 2 Fälle (alle Digests M1/M3). Bestehende Regel (die Ankunft entscheidet
  die Erzählung); kein Eingriff, im Bericht als Folgezug-Kosten geführt.
- **Questobjekt nicht verknüpft (M-32045 #30/#37), Aufgabe ohne Wahl (#46, planner_misread_referent), Kreatur nur in der Prosa
  (#17–#21):** je ein Lauf; Einordnung im Abschlussbericht.

## X-20 EXT-03 – Questzeile für einen bekannten Nicht-Vertrag (Faden, Ziel, Gutschrift) meldet „Weltübernahme unvollständig“

- **Befund:** M3-M-32045 #80 (K2): Der Extractor legte eine Notiz zur Hornissen-Bitte des Wardens unter `quest.detail` mit
  `"quest":"thread.t42.1"` ab (ein NPC-Bittfaden, kein Gildenvertrag). Die Zeile wurde verworfen („$.quest: matches none of
  anyOf“), die Antwort zeigte „WORLD TAKEOVER INCOMPLETE … Erneut übernehmen“, der Testspieler drückte „action-retry“, und der
  Lauf endete im Entwurfshalt („Weltabgleich läuft“). M3-R-32043 #49 (`intent.4`, ein eigenes Ziel) und #60
  (`credit.21.407600a6`, die Gutschrift der Dannet-Belohnung) ebenso. Korpus des Auftrags: 7 solche Zeilen in 4 Läufen; davon
  4 bekannte Nicht-Vertrags-Handles, 4 erfundene IDs (A-31002, G-31015).
- **Ursache:** Der Katalog sagt „FREE HELP: only Guild contracts have formal quest actions“; eine Questzeile für einen Faden, ein
  Ziel oder eine Gutschrift hat nichts, was die Engine anwenden könnte. Trotzdem zählte sie als verlorene Zeile (`dropped`).
- **Varianten:** A: Zeile in einen Fakt/Faden umdeuten (neue Wiederherstellung, verworfen: §8 „unnötige Reparaturpfade
  entfernen“, nicht hinzufügen). B: wie EXT-01: weiter als verworfen protokolliert, aber nicht „unvollständig“ (gewählt).
  C: jede unbekannte Quest-ID so behandeln (verworfen: eine erfundene ID kann für einen echten Vertrag stehen, dessen Detail
  dann still verloren ginge).
- **Änderung:** src/v4/extract.js: `freeHelpHandle` (bekannter Faden, Ziel oder Gutschrift, kein Vertrag); eine Questzeile dafür
  trägt `free_help` und zählt nicht als `dropped`.
- **Repro/Test:** mechnt_extract.test.js: M3-M-32045 #80 natürlich (nicht partial, kein Hinweis, Zeile weiter auditiert);
  synthetisch Ziel, Gutschrift und Faden je mit quest.detail und quest.progress (0 dropped, 0 Deltas); Schutzfall erfundene ID
  `Q_MASON_CHISEL` und `quest.no_such_contract` bleiben unvollständig, eine Vertrags-ID wird gelesen. Basis 2 rot, Schutzfall
  grün; Kandidat 13/13. Replay R-32043 #49/#60 auf dem Kandidaten nicht mehr partial.

## X-21 HUD-06 – HUD-Phase „Näher gehen → Basic Attack“: leeres Skillfeld im Plan gilt als „Auswahl verändert“

- **Befund:** M3-R-32049 #11 (K3, Rogue): Die Phase „Näher gehen → Basic Attack → Grey Scrub Wolf A“ mit „I step closer and
  strike at the wolf“; der Plan trug beide Schritte, band beide (`seqs [1,2]`), ließ aber `skill` des Angriffs leer (`null`).
  Antwort: „Der Plan hat Ziel, Fähigkeit oder Gegenstand der Auswahl verändert“, nichts geschah. #10 und #12 im selben Lauf:
  „Auswahlbindung fehlt oder ist doppelt“ (HUD-05; auf K4 schon behoben: Replay K3 abgelehnt, K4 MEDIUM → SHORT, Kampf eröffnet).
- **Ursache:** `reconcileHudPlan` vergleicht jedes Feld des gebundenen Schritts mit der Auswahl; `null` gilt als anderer Wert.
  Bei einer gewählten Kampfphase führt die Engine aber die Schritte der Auswahl selbst aus (runtime.js `combatChoice`), nie die
  Felder des Plans.
- **Änderung:** src/action_input.js: In einer Phase-Auswahl ändert ein leeres Feld des gebundenen Schritts nichts; ein anderer
  Wert (andere Fähigkeit, anderes Ziel) wird weiter abgelehnt. Andere Auswahlarten (Einzelangriff, Handel, Reise) unverändert,
  weil dort die Planbefehle ausgeführt werden.
- **Repro/Test:** mechnt_hud.test.js mit dem geborgenen Fixture M3-R-32049 (letzter gespeicherter Chat und Bodies des
  Budgetwächters, Salvage-Pfad von build_naturtest.mjs; Geheimnisscan 0): #10, #11, #12 gehen durch (MEDIUM → SHORT);
  Schutzfall: andere Fähigkeit, anderes Ziel, Einzelangriff mit leerem Skill weiter abgelehnt. Basis `d6a56cca`: 1 rot (#11),
  #10/#12 und Schutzfall grün (HUD-05 schon drin); Kandidat 10/10.
- **Nicht behoben, eingeordnet:** M3-W-32047 #24/#25 („Die ausgewählte Aktion oder ihre Bedingung bleibt im Gesamtplan nicht
  erhalten“): Der Extractor hatte das magere Wolfspaar in #23 auf ENGAGED gesetzt, während er noch in der Senke lag; „I burst from
  the hollow“ wurde zu „move closer“ auf ein schon ENGAGED stehendes Ziel, die Reparatur machte daraus einen Szenenweg, und die
  Einzelangriffswahl passte nicht mehr. Ursache ist die Bandmeldung (BAND-01 zielt darauf, auf K4 nur natürlich prüfbar).

## X-22 HUD-07 – Rast- und Handelsbereich: Steuerelemente ohne Schlüssel, für den Testspieler unerreichbar

- **Befund:** M3-R-32049-T1 (K4, Rogue) Zug 39: Er öffnete „Rasten“, um in der Küchenecke der Suppenküche bis Tagesanbruch zu
  rasten. Der Bereich stand als Bildschirmtext da („30 Minuten … Bis Tagesanbruch (06:00) … Rast beginnen Eingabetext zuerst
  senden oder leeren.“), seine Liste „CONTROLS YOU CAN USE“ enthielt aber nur Tabzeile und Audioleiste; vier Blicke mit
  erfundenen Schlüsseln („rest-choice=till_dawn“, „rest-start“), dann beendete die Runner-Regel den Lauf („4 HUD looks in one
  turn without playing it“). Der Rastbereich wurde in keinem früheren natürlichen Lauf über das HUD bedient. Prüfung aller
  Tabs mit dem echten Composer (Zustand vor Zug 39): auch im Handel fehlten Gegenpartei, Angebot, Menge, „Kaufen“,
  „Verhandeln“, „Als freien Text vorbereiten“ und „nur Rollenspiel“; im Korpus öffneten Spieler den Handelstab elfmal und
  handelten danach in Worten („I buy the stew … at 2 gold“, „I settle now, Berta — three gold“); über das HUD bedienbar
  waren nur die Zahlungszeilen mit `data-av-pay` (4 Nutzungen). Party: Einladungsauswahl
  und Aktionsknöpfe (`data-party-action`) ebenso ohne Schlüssel, im Korpus nie versucht; Wege & Ziele: nur das Suchfeld.
- **Ursache:** Der Runner kennt ein Steuerelement an seiner `avereth-*`-ID oder einem `data-av-*`-Attribut (die Konvention aller
  übrigen Composer-Elemente). Rast- und Handelsbereich sind ältere Teile ohne IDs. Der Grund eines geschlossenen Knopfes stand
  bei „Rast beginnen“ nur im per `aria-describedby` verknüpften Element, das der Runner nicht las („closed“ ohne Grund).
- **Varianten:** A: Runner leitet Schlüssel aus Beschriftungen ab (verworfen: „Kaufen“ wird „Verkaufen · 12 gold“, Beschriftungen
  sind nicht eindeutig). B: IDs im Produkt nach der vorhandenen Konvention (gewählt; keine Verhaltensänderung, auch für
  Tastatur- und Testpfade). C: dazu Party und Suchfeld (zurückgestellt: im Korpus nie versucht; kein vorsorglicher Ausbau).
- **Änderung:** src/action_composer.js: `avereth-rest-duration`, `-minutes`, `-start`. src/ui_trade.js: `avereth-trade-party`,
  `-offer`, `-confirm`, `-ask`, `-draft`, `-roleplay`, Mengenfelder `data-av-qty` mit `aria-label` „Menge: …“; „Kaufen“ und
  „Als freien Text vorbereiten“ verweisen per `aria-describedby` auf die Preis-/Grundzeile `avereth-trade-why`.
  tools/st_live/live/hud.mjs (Runner): Grund eines geschlossenen Elements auch aus `aria-describedby`.
- **Repro/Test:** tests/ui/hud07_rest.test.js mit dem Original-Chat M3-R-32049-T1 vor Zug 39 (Fixture 108 KB, Geheimnisscan 0),
  echter Composer in Chromium, Scan und Markierung des Runners: Rastdauer, Minuten, „Rast beginnen“ gelistet, „bis
  Tagesanbruch“ sendet `#rest until dawn`; Gründe bleiben (Text im Eingabefeld, Minuten außerhalb 1–1440); Handel: Schlüssel
  gelistet, Kauf mit leerem Beutel geschlossen mit Grund, „Verhandeln“ entwirft `trade.ask` an die Köchin. Basis `d6a56cca`
  3 rot, Kandidat 3/3.
- **Nicht behoben:** Party-Panel und Ziel-Suchfeld (siehe C).

## X-23 HUD-08 – Runner: Worte allein liefen per jQuery-Trigger an der Prüfung der Seite vorbei

- **Befund:** M3-W-32041-T1 (K4, Warrior) Zug 62: Im Kampf gegen den blutenden Eber markierte er „Heavy Slash“ im Kampfpanel
  (Chip „Aktionsziel wählen.“); „action-send“ stand nicht auf dem Bildschirm (ein Blick). Dann sandte er nur Worte („I strike
  with Heavy Slash while the boar stands bleeding.“). Die Nachricht stand im Chat, ohne Avereth-Daten, und es folgte kein
  Modellaufruf (Ledger und server.log enden 18:02:01/18:02:08); Lauf beendet „no reply after the message“. Bildschirm: Status
  „HUD-Auswahl nicht sendbar: Aktionsziel wählen. (oder „Entfernen“: nur der Text wird gesendet)“.
- **Ursache:** run_live.mjs spielte eine Entscheidung ohne HUD-Schritte mit `driver.send`, das `$('#send_but').trigger('click')`
  ausführt. jQuery ruft dabei zuerst seine eigenen Handler (SillyTaverns Senden) und erst danach den nativen Klick, den der
  Composer in der Capture-Phase prüft. SillyTavern legte die Nachricht also an, bevor die Seite ablehnen konnte; die Engine
  lehnte dann bei der Generierung ab (`reserve` → `guard` → `abort`). Ein echter Mausklick (und Enter) läuft zuerst durch die
  Prüfung: die Worte bleiben im Eingabefeld, der Grund steht da (HUD-01), der Runner liest das als Blick (HUD-02). Mit echtem
  Composer und Originalzustand reproduziert; Produktfehler für Menschen: keiner.
- **Varianten:** A: `driver.send` allgemein auf echten Klick umstellen (verworfen: ältere Werkzeuge und Tests mit Platzhalterseiten
  nutzen den Trigger). B: im Live-Runner bei eingeschaltetem HUD Worte allein über `driver.act` ohne Schritte (gewählt; derselbe
  Weg wie die Worte gemischter Züge, im Korpus vielfach bewährt), Zeitmessung ab dem Klick. C: Produkt legt eine abgelehnte
  Nachricht wieder zurück ins Eingabefeld (verworfen: nur über einen Weg erreichbar, den Menschen nicht nehmen; neuer
  Reparaturpfad).
- **Änderung (nur Runner):** tools/st_live/live/run_live.mjs `playTurn`; driver.mjs `act` setzt `submittedAt` auch für Worte allein.
- **Repro/Test:** tests/live_runner/hud08_words_send.test.js: echter Composer, Originalzustand vor Zug 62 mit Kampfpanel,
  SillyTavern-Platzhalter in dessen Reihenfolge (GENERATION_STARTED, AFTER_COMMANDS, Nachricht, MESSAGE_SENT, Guard) hinter
  einem minimalen jQuery mit dessen Reihenfolge. Fix: Blick mit dem Ablehnungsgrund, keine Nachricht im Chat, Worte im
  Eingabefeld; nach „Entfernen“ wird gespielt. Ursache: der bisherige Weg (HUD aus) legt die Nachricht an, die Engine bricht ab.
  Basis K5: rot (playTurn fehlt; der alte Weg zeigt den Fehler), Kandidat 2/2.
- **Folge für die Läufe:** K6 = K5-Produktcode + HUD-08; M3-W-32047-T1 läuft noch auf K5 (seltene Lage: Markierung ohne Ziel und
  danach Worte allein).

## B-05 (Beobachtung, kein Eingriff) – Gebührenzusage „Twenty gold works.“ mit Münzübergabe bleibt offen; Folgekette

- **Befund:** M3-R-32049-T1 #4 (K4): „"Twenty gold works." I hand her the coin to complete the registration.“ Plan: guild.register +
  pay 20 an die Registrarin; die Planreparatur (recipient_quote „the clerk“ stand nicht im Text) setzte `money` auf null. Beide
  Schritte „pending“ („he has not agreed to pay“ / „NOT REGISTERED … no free payment was proposed“), `dec.registration` (20 Gold)
  geöffnet. Der Erzähler erzählte die Registrierung trotzdem als vollzogen (Marke, Stempel). Daraus entstand bis #20 eine
  erfundene Bürokratie; #11 kaufte er für 50 Gold einen nicht kanonischen „Eintrag in die Stammrolle“ (offer canon:false), den
  die Gildenpreis-Wache nicht als Registrierung erkannte; Mitglied wurde er nie (#12/#17 „not a Guild member“).
- **Prüfung (kostenlos):** `payArgument` liest „Twenty gold“ nur mit Geldzitat (bei `money: null` „no_money_argument“); auch mit
  Zitat ist der Akt „unclear“ (Betrag und Übergabe in verschiedenen Sätzen), `agreesToAmount` erkennt „works.“ nicht. Beide
  Regeln liegen im eingefrorenen Finanzleser (N9 B); derselbe Typ wie HAN-03 (M1-A-31001 #8), dort verworfen.
- **Nicht umgesetzt:** Eine eigene Lesart in commands.js wäre ein zweiter Finanzleser neben dem eingefrorenen; die Erkennung
  umbenannter Registrierungsangebote („entry in the master roll“) wäre eine Wortliste (kein vorsorglicher Ausbau). Zur
  Nutzerentscheidung: Lockerung von N9 B für „Betrag im einen Satz, Übergabe im nächsten“ bei einer offenen Gebühr, oder eine
  sichtbare Gebührenkarte mit „Bezahlen“ für `dec.registration`.

## X-24 HUD-09 – Runner: Knöpfe des Gildenbretts im Chat ohne Schlüssel

- **Befund:** M3-R-32049-T1 #5 (K4): Novice-Brett mit fünf „Annehmen“ unter der Antwort; im Bildschirmtext des Spielers, nicht
  in seiner Steuerelementliste (Bewerter: „screen text without HUD keys“). Verträge nahm er nur in Worten an.
- **Ursache:** scanHud las aus dem Chat nur das neueste Kampfpanel. Die Knöpfe tragen `data-avereth-quest` (Schlüssel
  `quest:<id>`), der Composer nimmt den Klick überall im Chat an.
- **Änderung (nur Runner):** hud.mjs: neuestes `.avereth-board`/`.custom-avereth-board` im Chat als Wurzel, Bereich „board“.
- **Repro/Test:** tests/live_runner/hud09_board.test.js: echter Composer, Brett per `boardView` aus dem Originalzustand nach #5
  (mit und ohne `custom-`): fünf `quest:<id>`; ein Klick bekommt „not a Guild member“ (Registrierung offen, vgl. B-05),
  nichts gesendet. Basis rot (keine Schlüssel), Kandidat grün.

## X-25 QAB-01 – Vertrag aufgegeben für „Strike that one from my name“ (M3-M-32045 #46)

- **Befund:** M3-M-32045 #46 (K2, Mage): Der Schreiber fragte nach einem vom Erzähler erzählten Aushang („Ledger Correction …
  Sent for, or just spoken with?“, #45 korrekt abgelehnt: kein solcher Vertrag). Antwort: „Just spoken with … Drev only asked
  me to come back … for his word on the chisel. Strike that one from my name and keep it clear of the board for me“. Plan:
  quest.abandon des einzigen aktiven Vertrags (Meißel); Engine: „GIVES UP … the clerk strikes it from the ledger and takes back
  its contract slip“. Geschützte Folge (Quest), nicht umkehrbar. Bewerter: misbooking, planner_misread_referent. Auf `b2b3acb7`
  unverändert.
- **Ursache:** Der Agency-Guard prüft bei Verpflichtungen Zitat, Frage, Erinnerung, Plan, Verneinung und Sprecher, aber nicht,
  ob die Worte überhaupt einen Vertrag aufgeben oder nennen. „that one“ zeigte auf den erzählten Aushang; der Planer band es an
  den aktiven Vertrag, weil der Satz davor „the chisel“ nannte.
- **Varianten:** A: Bestätigungskarte vor jeder Aufgabe (verworfen: neuer Entscheidungspfad, Folgezug auch bei klaren Worten).
  B: Engine lehnt mit Grund ab (verworfen: der Guard ist der vorgesehene Ort für wahrscheinliche Fehllesungen, §4.6).
  C: Guard-Regel „referent“: nur die Sätze, die das Zitat selbst tragen, müssen die Aufgabe ausdrücken oder einen Vertrag
  nennen, so wie der Planer es gelehrt bekommt (gewählt). Erste Fassung las alle Sätze, die das Zitat nur in drei Wörtern
  berührt (dort stand „chisel“), und blieb grün für den Fehlfall; zweite Fassung ohne Vertragsnomen ließ zwei bestehende
  Tests rot werden („I am done with this job“, r281 O4-C; der Planerabwurf „plan“ in planner_c2 #22): die Nomen quest,
  contract, job, slip aus den Beispielen des Prompts gehören dazu.
- **Änderung:** src/v4/agency.js Regel `unnamed`: Verben abandon, give up, cancel, quit, drop; Nomen quest, contract, job,
  slip; oder ein Wort des Vertragstitels (ohne „guild“). src/v4/catalog.js guardContext: aktive Verträge mit Titel.
- **Repro/Test:** tests/replay/mechnt_abandon.test.js: Original #46 gibt nichts auf (Vertrag aktiv, Schein bleibt); „Strike that
  one“ entfernt mit Regel `unnamed`; Schutzfälle: alle Beispiele des Prompts, „I'm giving it up“, „I quit“, „I am done with this
  job“, ein genannter Vertrag; unbekannte Quest-ID der Engine überlassen. Basis 2 rot, Schutzfälle grün; Kandidat 4/4.
  Korpus testrun_10b: #46 ist die einzige natürliche quest.abandon-Ausgabe.
- **Abnahme:** npm test 4484/4484, test:tools grün, Batch 0 nicht angenommen, Modern 0 offen. Commit `bb07cb34` (K7).
- **Natürliche Gegenprobe:** M3-W-32055 und die vierzehn M4-Läufe laufen auf K8 (= K7 + EXT-04, Umstellung 18:47 vor dem ersten Start); eine natürliche Aufgabe ist selten
  (Korpus: 1), daher zählt vor allem, dass keine legitime Aufgabe fälschlich entfernt wird.

## X-26 EXT-04 – bekannter Gegenstand per ref und Erinnerung nur mit regard fielen aus der Weltübernahme

- **Befund:** Phase 3, Ursache „extractor_incomplete“/„extractor_dropped“: Zeilen, die der Zeilenvertrag ausdrücklich
  vorsieht, fielen als dropped heraus und erzeugten das Panel „WORLD TAKEOVER INCOMPLETE … Erneut übernehmen“ (jede eine
  Wiederherstellungsgelegenheit mit Folgezug oder offener Weltlücke). M3-R-32049-T1 #14: der Stempel auf dem Eintrittsschein
  (`{"type":"object","ref":"obj.t26.days_entry_slip","mark":"stamped …"}`) ging verloren. Erinnerungen nur mit „regard“ (wie
  jemand Alaric seither sieht) fielen in M1-G-31012 #18, M3-M-32045 #56 und M3-R-32049-T1 #23 heraus (6 in Phase 3).
- **Ursache:** Der Zeilenvertrag nennt einen bekannten Gegenstand „by its OBJECTS id as ref, with mark“ und eine Erinnerung
  mit „regard: how one of them regards Alaric since“; das Zeilenschema verlangte trotzdem den Namen des Gegenstands und den
  Text der Erinnerung. Gleiches Muster wie EXT-02 (Orte und Kreaturen).
- **Varianten:** A: Prompt fordert Name/Text immer (verworfen: Vertrag widerspräche sich, zusätzliche Tokens, Modell hält es
  nicht zuverlässig). B: Schema lockern für alle Objektzeilen (verworfen: ein neuer Gegenstand ohne Namen wäre ein leerer
  Eintrag). C: `softLine` füllt nur die ausgelassenen Felder aus dem bekannten Datensatz: bekannter ref → Name des Objekts,
  daraus `object.mark`; Erinnerung ohne Text mit regard.note → die Notiz ist der Text (gewählt).
- **Änderung:** src/v4/extract.js `softLine` (+6). Keine Prompt-Änderung.
- **Repro/Test:** tests/replay/mechnt_extract.test.js (+4): natürlich R-32049-T1 #14 (`object.marked` auf
  `obj.t26.days_entry_slip`, nicht partial); natürlich G-31012 #18, M-32045 #56, R-32049-T1 #23 (regard-Erinnerung, nicht
  partial); Wächter: unbekannter ref bleibt dropped, nackte Erinnerung bleibt dropped; synthetisch. Basis 3 rot (Wächter grün),
  Kandidat 4/4. Neue Fixture `M3-R-32049-T1.json.gz` (Geheimnisscan 0).
- **Abnahme:** npm test 4488/4488, test:tools OK (40 Dateien), Batch 2235 Fälle / 231 abweichend / 0 nicht angenommen, Modern
  298 / 0 offen. Commit `62cbe0f2` (K8).
- **Natürliche Gegenprobe:** M3-W-32055 (K8, endete in Zug 19 an HUD-10), M4-A-31001 und M4-A-31002 auf K8; die übrigen
  Läufe auf K9 (enthält EXT-04). Gezählt wird, ob noch Panels „WORLD TAKEOVER INCOMPLETE“ für diese beiden Zeilenformen
  erscheinen.
- **Restrisiko:** andere Schema-Abwürfe bleiben (feature mit Schlüssel „feature“, unbekannte Typen offer_line/regard,
  coin.gift-Phase „recount“, ungültiges JSON); bewusst nicht als Reparaturpfade ergänzt.

## X-27 GELD-02 – Gildengebühr an den Schreiber: „counterparty the clerk is not Guild“

- **Befund:** M3-M-32045 #4–#6 (Mage, K2): „I pay the clerk and sign the slip“, „the 20 gold registration fee to the clerk“,
  „from the Guild Registration Clerk at the counter“. Die Registrierung (`offer.registration`, Verkäufer `guild`, Kanon)
  wurde dreimal nicht gebucht; stattdessen kam eine generische Handelsnachfrage. Die Gebühr wurde erst in #10 bezahlt.
  Bewertung: drei falsche Ablehnungen, „clarify_trade“.
- **Ursache:** `acceptanceWhy` vergleicht die genannte Partei mit dem Katalogetikett des Verkäufers („Guild“). Die Gilde
  verkauft ihre eigenen Angebote aber über die Leute an ihrem Schreibtisch, und der Planer nennt diese Person.
- **Varianten:** A: Planerprompt verlangt „Guild“ als Partei (verworfen: widerspricht dem natürlichen Wortlaut, das Modell
  hält es nicht zuverlässig). B: Etikett um „Guild clerk“ erweitern (verworfen: „Guild Registration Clerk“ und „woman of
  fifty or so“ träfen weiterhin nicht). C: Prüfung der Gildenseite `guildSide(s)`: das Wort guild, eine Schreibtischrolle
  (clerk, registrar, receptionist, desk) oder Name, Beruf, Merkmale oder Beschreibung einer anwesenden Schreibtischkraft, die
  ihn bemerkt; nur bei Kanonangeboten (gewählt).
- **Änderung:** src/v4/guild.js `guildSide` (+16); trade.js `acceptanceWhy(..., { side })`; planner.js und commands.js geben
  `side` nur bei Kanonangeboten mit. Keine Prompt-Änderung.
- **Repro/Test:** tests/replay/mechnt_trade.test.js (+3): natürlich #4–#6 gebucht (−20, kein Nachfragepanel); Wächter: der
  Bauer ist keine Gegenpartei, der Schreiber bei einem Nicht-Gildenangebot (Zimmer bei Tam) ebenso nicht; Prädikat (5 wahr,
  3 falsch). Basis `62cbe0f2` 2 rot (Wächter grün), Kandidat 13/13.
- **Abnahme:** npm test 4491/4491, test:tools OK (40 Dateien), Batch 2235 / 231 / 0 nicht angenommen, Modern 298 / 0 offen.
  Commit `64e48518`.
- **Natürliche Gegenprobe:** Läufe mit Gildenregistrierung: M3-W-32057 (K9) sowie M3-M-32059, M3-R-32061 und die M4-Läufe mit Gildenstart auf K12 (enthält K9).
- **Restrisiko:** eine Partei, die nur ein Pronomen nennt („her“), trifft nicht; sie trifft auch vorher nicht.

## X-28 HAN-05 – bedingte Position als Teil der Bestellung; Bericht in eigener Rede als Annahme

- **Befund:** M3-M-32051 #70–#82 (Mage, K4): Fährmann Dowe bietet eine feste Studienfahrt (12 Gold) und eine bedingte
  Plankenüberquerung („not offered tonight“, „walked while Dowe holds the rope“). Jede Annahme der Fahrt nannte „Dowe“,
  „plank“ und „hold“ und endete in einer generischen Handelsnachfrage (#73–#76, #80). In #70 galt die neue Fahrt zu 4 Gold
  als „erhöht“ gegen den bedingten Preis von 2 Gold; der Hinweis nannte die 12-Gold-Linie. Bewertung: Handelsblockade
  über 13 Eingaben.
- **Ursache:** `selectionWhy` zählte alle Positionen, auf die seine Worte verweisen, als bestellt, auch nicht bindende. Eine
  bedingte Position kann aber gar nicht angenommen werden (.142). Der Preiswächter `raised` verglich ebenfalls mit
  nicht bindenden Positionen und nannte im Hinweis die erste passende statt der tieferen.
- **Aufgedeckt:** Ohne die falsche Nachfrage zeigte #78 eine Fehlbuchung: '"I came to study that light, not make it. I hired
  Dowe to pole me out to it …"', seine Antwort an den Kätner, wurde als Annahme über 12 Gold gebucht.
- **Varianten:** A: Planerprompt „nenne nur die gewählten Positionen“ (verworfen: die Worte gehören zur Szene, das Modell
  folgt dem nicht sicher). B: bedingte Positionen im Katalog ausblenden (verworfen: der Spieler soll sie sehen). C: nur
  feste Positionen gelten als bestellt; der Preiswächter vergleicht nur mit bindenden festen Preisen und nennt diese
  Position (gewählt). Für #78: A2 Prompt „Rede ist kein Handeln“ (verworfen: gesprochene Annahmen „I'll take it“ zählen);
  B2 jeder Bericht in der Vergangenheit fällt (verworfen: erzählte Taten zählen nach der Planerregel); C2 nur ein Handel in
  seinen eigenen Anführungszeichen, in der Vergangenheit, ohne Präsensverb der Handlung, nur für offer.accept, buy, pay,
  sell (gewählt). Ein erster Zuschnitt auf alle Typen verwarf auch eine Abgabe („I killed six gnolls at the cut“,
  b17-mage#209) und wurde verworfen.
- **Änderung:** src/v4/trade.js `selectionWhy` (+5); src/v4/world.js Preiswächter `lower` (+6/−3); src/v4/agency.js
  `REPORTED_TRADE`, `reported`, `ownSpeech` und eine Regel (+24).
- **Repro/Test:** tests/replay/mechnt_trade.test.js (+5, 18 insgesamt): natürlich #70 (Angebot zu 4 Gold, kein Hinweis auf
  höheren Preis), #73–#76 und #80 (gebucht, −12), #78 (verworfen als retrospective, Gold gleich); Wächter: feste Auslassung
  bleibt Fehler, erzählte und gesprochene Annahme zählen, Abgabe als Bericht zählt; neues Verhalten: bedingte Position nicht
  bestellt, „I paid you at the landing“ in Rede verworfen. Basis `64e48518` 6 rot (Wächter grün), Kandidat 18/18. Die
  Berichtsform kommt in 198 natürlichen Zusagen einmal vor (#78). Neue Fixture `M3-M-32051.json.gz` (Geheimnisscan 0).
- **Abnahme:** npm test 4496/4496, test:tools OK, Batch 2235 / 231 / 0 nicht angenommen, Modern 298 / 0 offen. Commit
  `b10212d0`.
- **Natürliche Gegenprobe:** Läufe mit Handel auf K12 (enthält K9): M3-M-32059, M3-R-32061, M4-F-31010, M4-F-31013.
- **Nicht abgedeckt (andere Ursachen):** M3-M-32051 #42 (Angebot nicht erfasst, REJECTED #41), M1-C-31006 #5/#6
  (agreed_gold ohne Beleg, Reparatur teilt die Linie), M3-W-32041 #11 (party_words nicht übernommen).
- **Restrisiko:** ein Bericht ohne Anführungszeichen („I told him I had paid“) wird weiter nach der Planerregel gelesen.

## X-29 HUD-10 – „Aktionsziel wählen.“ im Kampf mit einem einzigen Gegner

- **Befund:** M3-W-32047-T1 #11 (Wolf A) und #22 (Quarry Spider B), K5: Der Spieler wählte nur den Skill
  („select-skill:warrior.heavy_slash“); der Composer antwortete „Aktionsziel wählen.“, der Senden-Knopf fehlte, und es
  brauchte einen weiteren Blick (Bewertung: hud_target_required 2). M3-W-32041-T1 #62 (K4, blutender Eber): dieselbe Lage
  führte über den Runnerfehler HUD-08 zum Laufende. **M3-W-32055 #19 (K8, Wild Boar A): dieselbe Lage beendete den
  Langlauf** („4 HUD looks in one turn without playing it“; der Spieler versuchte „action-send“, das nicht angezeigt war,
  und einen Skillschlüssel, den es nicht gibt).
- **Ursache:** `action_composer.js` verlangt für eine Aktion gegen einen Gegner ein gewähltes Ziel, auch wenn genau ein
  Gegner im Kampf ist. Der einzige Gegner ist aber das Ziel.
- **Varianten:** A: Runner wählt das Ziel selbst (verworfen: verdeckt den Produktfehler, gilt nicht für Menschen). B: Hinweis
  „Gegner antippen“ verbessern (verworfen: bleibt ein Zusatzklick ohne Entscheidung). C: Composer nimmt den einzigen
  feindlichen Gegner als Ziel; bei mehreren entscheidet er wie bisher (gewählt).
- **Änderung:** src/action_composer.js (+4/−1).
- **Repro/Test:** tests/ui/hud10_target.test.js (neu, echter Composer in Chromium, Kampfpanel wie von src/hud.js gerendert,
  Markierung des Runners): #11, #22 und M3-W-32055 #19 senden den Skill allein mit dem einen Gegner als Ziel, `action-send` ist
  sichtbar und spielt den Zug; Wächter M3-W-32047-T1 #20 (zwei Spinnen): Ziel bleibt seine Wahl, „Aktionsziel wählen.“,
  kein Senden; die gewählte Spinne wird genommen. Basis rot (1 von 2, Wächter grün), Kandidat 2/2. HUD-01 und HUD-07 grün.
  Fixtures: drei Chatausschnitte aus M3-W-32047-T1 und einer aus M3-W-32055 (Geheimnisscan 0).
- **Folgeanpassung:** tests/live_runner/hud08_words_send.test.js: Die Szene von HUD-08 (#62, ein Eber) hat seit HUD-10 keine
  Markierung ohne Ziel mehr. Der erste Test prüft dort jetzt, dass die erste Entscheidung den Zug spielt. Der Weg „Worte
  allein“ des Runners wird an der Zwei-Spinnen-Szene geprüft, unverändert in Ablauf und Erwartungen.
- **Abnahme (0c0dc4ad = K9):** npm 4498/4498; test:tools 260/260 (erster Lauf rot: HUD-08-Tests 33/34, deren Szene seit HUD-10
  nicht mehr gilt, siehe Folgeanpassung); Batch 2235 Fälle, 0 nicht akzeptiert; modern 298 Fälle, 0 offen.
- **Natürliche Gegenprobe:** M3-W-32057 (Warrior, HUD, K9) und die Läufe auf K12 (enthält K9).
- **Restrisiko:** Bei mehreren Gegnern bleibt der Zusatzschritt; das ist gewollt (keine Wahl für ihn).

## X-30 LOC-01 – Ortszeile ohne eigenen Weg in einen anderen Ort derselben Siedlung rastet still ein

- **Befund:** M3-M-32051 #6 (Mage, K4): „I take the wolf cull notice to the clerk and ask her to mark it to me“ – die Antwort
  führte ihn aus der Gildentür durch das Westtor an den Wegrand. Ohne eigenen Weg rastete die Ortszeile in die Gildenhalle
  zurück (§13.7.3, richtig), aber still: der Wegrand ist ein Ort der Stadt wie die Halle, und nur ein Ort einer anderen
  Siedlung löste den Hinweis aus. Erzählung und Stand liefen vier Eingaben auseinander (#7–#9 „within Adventurers' Guild
  hall“, ein Schleichwurf gegen die Schreiberin am Bach) bis zu seinem eigenen Weg in #10. Dieselbe Lage: M3-M-32045 #38/#39
  (Akademie, nachdem „heading for the academy“ als Ziel notiert war), M3-W-32041 #28 (aus der Gildenhalle an die Torgabelung).
  Korpus: 13 eingerastete Ortszeilen in 652 Antworten, 8 davon ohne jeden Hinweis.
- **Ursache:** `world.js placeNotBooked` meldete einen Overreach nur, wenn die Ortszeile außerhalb seiner Siedlung oder
  seines Gebiets lag (`away`; `inArea` zählt Geschwisterorte unter demselben Elternort mit). Ein anderer Ort derselben
  Siedlung wurde still zurückgesetzt.
- **Varianten:** A: den Ortswechsel buchen (verworfen: kein Weg von ihm, N-Regel „er entscheidet nur, was PLAYER ACTIONS
  nennt“). B: nur die Erzähler-Korrektur ohne Hinweis (verworfen: der Spieler sieht keinen Grund, warum er woanders steht).
  C: jede Ortszeile, die ihn an einen Ort setzt, dessen Linie seinen Standort nicht enthält, wird wie ein Reise-Overreach
  gemeldet (Hinweis „NOT APPLIED“ + Korrektur), außer der Extraktor meldet selbst schon einen (gewählt).
- **Änderung:** src/v4/world.js `placeNotBooked` (+5/−1): `elsewhere = !lineage(s, id).includes(s.scene.at)`.
- **Repro/Test:** tests/replay/mechnt_place.test.js (neu, 4 Tests): M3-M-32051 #6 Hinweis + Anzeigezeile, bleibt in der
  guild_hall; M3-M-32045 #38/#39 und M3-W-32041 #28 ebenso. Wächter: M1-A-31001 #5 (ein Ort innerhalb dessen, wo er steht:
  rastet ein, kein Hinweis), M3-M-32051 #10 (eigener Weg zum Rand gebucht, kein Hinweis),
  M3-W-32041 #10 (der eigene Overreach des Extraktors bleibt der einzige). Basis 2 rot, Wächter grün; Kandidat 4/4.
  Korpus danach: von 13 Einrastungen 3 still (alle innerhalb seiner eigenen Linie).
- **Folgeanpassung:** tests/v4/r283_user24.test.js (letzte Zusicherung: `[at, rejected]` = `[BATH, []]` und die Korrektur
  zum Laden des Physikers, statt keiner Korrektur). modern_accepted.json: zwei exakte Einträge hearth-243#64 und rowan-244#62
  (Ursache LOC-01: die Antwort führte ihn beim Bezahlen von Ossen vom Markt ins Bierhaus; einzige Änderung `overreach.noted`).
- **Abnahme (d9ac3408 = K10):** npm 4502/4502; test:tools OK; Batch 2235/231/0 nicht akzeptiert; modern 298, 0 offen
  (20 exakte Einträge).
- **Natürliche Gegenprobe:** M3-M-32059 (Mage, HUD), M3-R-32061 (Rogue, HUD) und 12 M4-Läufe auf K12 (enthält K10).
- **Restrisiko:** Ein Hinweis „NOT APPLIED“ kann einen Spieler irritieren, wenn die Erzählung nur beiläufig einen Nachbarort
  nennt; der Hinweis erscheint nur, wenn die Ortszeile ihn tatsächlich dorthin setzen wollte.

## X-31 GELD-03 – das mit dem Bett bezahlte Frühstück wurde am Morgen ein zweites Mal gebucht

- **Befund:** M3-R-32053 #36–#38 (Rogue, K8; Bewertung: Fehlbuchung t38, −1 Gold). #36: Bett im Hinterzimmer und „bread and
  pottage in the morning“ in einem Kauf bei der Wirtin des Lens and Ladle, 4 Gold. #37 (abends): die Wirtin sagte „That'll be
  the one gold we said, when you've had it“; der Extraktor meldete „pottage and toasted yesterday's bread“ zu 1 Gold, die
  Preisprüfung las das als dieselbe Position und schloss die bezahlte Frühstückszeile als „repriced“ (neues Angebot
  offer.t74.4). #38: „I eat the pottage and toast with the breakfast I paid for“ – der Planer nahm offer.t74.4 an, 86 → 85
  Gold, ein zweites Frühstück als Gegenstand.
- **Ursache:** Das Bett wurde ein Aufenthalt, den die Engine als bezahlt führt (PAID HERE, paidLodging). Die Mahlzeit galt als
  mit dem Verkauf gegeben (`domain.js lastingClaim` schließt meal aus; „a meal is bought by the serving like goods“). Der
  bezahlte, noch nicht gegessene Anspruch stand nirgends im Kontext, und die vorhandene Regel „bezahlter Anspruch, erneut
  gemeldet, ist kein neues Angebot“ (Paket 1D, `world.js claimOf`) griff weder für Mahlzeiten noch für andere Worte.
- **Varianten:** A: jede Mahlzeit der laufenden Begegnung als Anspruch (verworfen: eine sofort gegessene Mahlzeit stünde
  weiter als „noch geschuldet“ in PAID HERE, und dieselbe Bestellung ohne „another“ würde abgelehnt). B: Wortliste für
  Vorauszahlung („in the morning“, „breakfast“) (verworfen: Wortliste). C: zusätzliche Annahmeprüfung in `offer.accept`
  (erprobt und verworfen: dieselbe bediente Zeile ist nach dem Kauf ohnehin nicht noch einmal kaufbar, `pickLines`; nur ein
  weiterer Validator). D: eine Mahlzeit, die im selben Kauf wie ein Bett bezahlt wurde, gehört zu diesem Aufenthalt und ist
  ein Anspruch, solange das Bett gilt (24 h wie paidLodging); die vorhandenen Anspruchsregeln greifen dann, und die erneute
  Meldung wird über dieselbe Artikelgleichheit erkannt, mit der die Preisprüfung sie als Position las (gewählt).
- **Änderung:** src/v4/trade.js `paidServices` (+7/−1: `stay`), src/v4/world.js `claimOf` (+6/−1: Mahlzeitenanspruch auch
  per `sameArticle`, für Service- und Mahlzeitzeilen).
- **Repro/Test:** tests/replay/mechnt_meal.test.js (neu, 5 Tests, Kette #36→#38 auf M3-R-32053): #36 4 Gold, das Frühstück ist
  Anspruch des Aufenthalts und steht in PAID HERE von Planer und Extraktor; #37 kein neues Angebot, kein „repriced“, die
  Annahme des Planers bucht nichts; #38 Gold bleibt 86. Wächter: „another breakfast“ in seinen Worten wird angeboten und am
  Morgen gebucht (1 Gold); eine Mahlzeit ohne Bett bleibt mit dem Verkauf gegeben, der Aufenthaltsanspruch endet nach dem
  Tag des Betts. Basis 3 rot, Wächter grün; Kandidat 5/5. Fixture M3-R-32053 (Geheimnisscan 0).
- **Abnahme (0d867543 = K11):** npm 4507/4507; test:tools grün; Batch 2235 Fälle, 0 nicht angenommen; modern 298 Fälle,
  0 offen (20 exakte Einträge, unverändert).
- **Natürliche Gegenprobe:** die Läufe der K12-Warteschlange (enthält K11: M3-M-32059, M3-R-32061, 12 M4-Gegenproben).
- **Restrisiko:** Eine Mahlzeit, die mit dem Bett gekauft und sofort gegessen wurde, steht bis zum Ende des Betttags als
  „noch geschuldet“ in PAID HERE; dieselbe Mahlzeit noch einmal kauft er dann mit „another/again“. Eine im Voraus bezahlte
  Mahlzeit ohne Bett ist nicht erfasst (kein natürlicher Fall).

## X-32 PAIR-01 – Paarpreis über eine schon gekaufte Ware: Cider doppelt bezahlt

- **Befund:** M4-A-31002 #13 (Mage, Gegenprobe auf K8; Bewertung: Fehlbuchung double_booking_pair): „I'll take the mutton stew
  with barley and a mug of the cider — that's five gold the pair“. Der Cider stand auf Bess' Preisliste (1 Gold), der Eintopf
  ohne gespeicherten Preis (#12 „four and worth five“ als mehrdeutig verworfen). Der Plan kaufte den Cider sofort und bestellte
  den Eintopf bis 5 Gold (die Paarsumme als Grenze des Eintopfs). Bess' „Five gold the pair, stew and cider“ wurde die Zeile
  „mutton stew with barley, the pair with the cider“ zu 5 Gold und beantwortete die Bestellung: 6 Gold für vereinbarte 5,
  20 → 14. Freie Nachstellung: auch auf K10 20 → 14.
- **Ursache:** Die Bestellung nach der Antwort bucht jede gemeldete Zeile innerhalb seiner Grenze; dass die Zeile eine in
  derselben Nachricht schon bezahlte Ware einschließt, prüfte niemand (für ein bezahltes Bett gibt es diese Prüfung:
  `trade.js paidAgainWhy`).
- **Varianten:** A: Vertragsregel für den Planer („eine Summe für mehrere Dinge ist ein Kauf“) (zurückgestellt: nur live
  prüfbar, kein Budget für die Nachprüfung). B: die Summe um den Ciderpreis kürzen (verworfen: Arithmetik der Engine statt
  Preis des Verkäufers, wie bei paidAgainWhy ausgeschlossen). C: eine gemeldete Zeile, die eine in dieser Nachricht vom selben
  Verkäufer gekaufte Ware (Kopfwort der Ware) neben etwas anderem nennt, wird nicht angeboten; Hinweis und Korrektur: der
  Verkäufer nennt eine Summe für das noch Unbezahlte (gewählt).
- **Änderung:** src/v4/world.js: `boughtNow` (die angenommenen Schritte dieser Nachricht aus `planned` und
  `outcome.resolutions`), `takesIn` (eine Zeile mehrerer Dinge, von denen eines die Ware ist: Kopfwort eines Teils = Kopfwort
  der Ware, letztes Schlüsselwort vor of/from/for), Prüfung vor dem Anlegen eines Angebots; eine Zeile, deren Worte oder seine Worte eine weitere verlangen
  (`askedAnew`: „another night in the small room“), ist keine erneute Aufnahme.
- **Zwischenstand:** Der erste Entwurf (Kopfwort nur vor with/of/from, ohne `askedAnew`) brach drei Tests der Bettregel
  (.185 E-3 „another night“, .186 P1 zwei Nächte getrennt): „a small room for the night“ hatte das Kopfwort „night“, und
  „another night in the small room“ galt als erneute Aufnahme. Beides behoben, die Tests sind grün. Der zweite Lauf der
  Suite fand drei weitere Rückfälle (.48 Live-Sequenz, „final evidence: hand-over before its purchase offer“ seq 1/2): die
  neue lokale Liste hieß `bought` und verdeckte im selben Block die gleichnamige Liste der nach der Antwort gebuchten Käufe,
  die die Übergabeprüfung liest (die erzählte Übergabe wurde ein zweiter Gegenstand). Umbenannt (`paidNow`); grün. Der
  Batch-Replay fand danach eine Fehlabweisung (b19-warrior#114: nach dem Kauf des gefalteten Langschwerts bot der Schmied
  „sharpening the longsword“ für 1 Gold an; die Zeile nannte das Kopfwort „longsword“). Seitdem muss die Zeile mehrere Dinge
  nennen (and, with, plus, Komma, wie paidAgainWhy) und eines davon muss die Ware selbst sein (Kopfwort des Teils); eine
  Leistung an der Ware oder ein Ding für sie ist keine erneute Aufnahme.
- **Repro/Test:** tests/replay/mechnt_pair.test.js (neu, 3 Tests): #13 nur der Cider (20 → 19), kein Paarangebot, Hinweis „NOT
  OFFERED … takes in cider from the valley, the mug …“, die Bestellung verfällt ungebucht. Wächter #12: Preisliste ohne Kauf
  wird wie bisher angeboten; Wächter b19-warrior #113/#114 (Batch-Korpus): „sharpening the longsword“ nach dem Kauf des
  Langschwerts bleibt ein Angebot. Basis 1 rot, Wächter grün; Kandidat 3/3. Fixture M4-A-31002 (Geheimnisscan 0).
  Korpus (alle 33 natürlichen Läufe dieses Auftrags): 3 Nachrichten mit Kauf und neuem Angebot desselben Verkäufers in der
  Antwort; die Regel greift nur bei M4-A-31002 #13. M1-F-31010-T1 #5 (Lampenöl und Dietriche gekauft, Schlingenschnur
  angeboten) und M1-H-31017-T1 #17 (Bett gekauft, Abendessen angeboten) bleiben Angebote.
- **Abnahme (6f94354d = K12):** npm 4510/4510; test:tools 260/260; Batch 2235 Fälle, 0 nicht angenommen; modern 298 Fälle,
  0 offen (20 exakte Einträge, unverändert).
- **Natürliche Gegenprobe:** die Läufe der K12-Warteschlange (M3-M-32059, M3-R-32061, 12 M4-Gegenproben).
- **Restrisiko:** „another mug of cider and the stew“ in derselben Nachricht nach einem Cider würde nicht angeboten; der
  Verkäufer nennt dann die Summe neu (eine Zusatzrunde, keine Fehlbuchung). Die Aufteilung durch den Planer bleibt.

## X-33 PARTY-01 – Einladung an ein Tier: fünfmal „Select one identified companion or current offer.“ ohne Grund

- **Befund:** M3-W-32057 #75–#82 (Warrior, K9; Bewertung: späte Blockade, Ursache unklare Rückmeldung): Alaric lud den
  hungrigen Wolfswelpen am Steinbruch ein („come along, if you'll have me“); der Planer schickte party invite für
  `mon.c_quarry_pup` (Art creature, ohne Namen). Die Antwort war „Select one identified companion or current offer.“, auch
  bei den vier folgenden Versuchen; der Spieler konnte nicht erkennen, warum nichts geschah, und der Erzähler erfand in #80
  ein Gruppenangebot.
- **Ursache:** `party_actions.js partyControl` sucht nur anwesende Personen (`available`: Art npc); eine anwesende Kreatur
  fiel in die allgemeine Antwort für „keine eindeutige Person“.
- **Varianten:** A: Tiere als Begleiter zulassen (verworfen: neue Mechanik, kein Auftrag, N-Grenzen). B: Planervertrag „nur
  Personen einladen“ (verworfen: nur live prüfbar, und der Spieler erfährt den Grund trotzdem nicht). C: die vorhandene
  Ablehnung nennt den Grund, wenn die Anfrage eine anwesende Kreatur nennt (gewählt; nur Rückmeldung, kein Zustandseffekt).
- **Änderung:** src/v4/party_actions.js (+9/−2): vor der allgemeinen Antwort eine anwesende Nicht-Person, deren Kennung,
  Name oder Bezeichnung (`anyLabel`) die Anfrage nennt: „The half-grown starving wolf pup of the pine is a creature, not a
  person: only people join the party. Nothing changed.“
- **Repro/Test:** tests/replay/mechnt_party.test.js (neu, 3): #75 über den ganzen Pfad (Panel mit Grund, keine party.*-Ereignisse,
  Gruppe und Gold unverändert); Wächter: unbekannter Name behält die alte Antwort, Kreatur per Kennung und per Bezeichnung;
  Wächter #65: eine anwesende Person (Maklerin) wird wie bisher gefragt (ein Partneraufruf). Basis 2 rot, Wächter grün.
  Fixture M3-W-32057 (Geheimnisscan 0).
- **Abnahme (87fadd6f):** npm 4513/4513; test:tools 260/260; Batch 2235, 0 nicht angenommen; modern 298, 0 offen (20 exakt).
- **Natürliche Gegenprobe:** keine gezielte (eine Tiereinladung ist selten: im Korpus nur M3-W-32057). Die K13-Läufe decken
  den übrigen Pfad; die Änderung betrifft nur den Text einer Ablehnung, die vorher schon eintrat.
- **Nicht geändert (Häufigkeit geprüft):** #65 „her“ als Gegenpartei bei der einzigen anwesenden Maklerin (1 Fall im Korpus,
  in #66 wiederhergestellt); #32 Frist („the offer stands only until she closes“) als Bedingung gelesen (2 von 4
  „price is conditional“-Fällen im Korpus sind Fristen, beide in 1–2 Eingaben wiederhergestellt). Beobachtung, kein
  vorsorglicher Umbau.

## X-34 HUD-11 – Runner: Senden während eines laufenden Weltabgleichs beendete den Lauf (Harness)

- **Befund:** M3-R-32061 (Rogue, K12) endete nach 45 Zügen (43 Eingaben) als „ui“: in Zug 45 drückte der Spieler „Erneut
  übernehmen“ (action-retry; die Übernahme von Zug 44 war unvollständig) mit seinen Worten. Der Runner klickte und schickte
  die Worte sofort; die Seite lief die Übernahme (Extraktor 20:18:18, 4 s), sagte „Weltabgleich läuft; Text bleibt als
  Entwurf erhalten“ und behielt die Worte (richtig, HUD-02-Blick). Sein nächster Blick (Reiter Party) fand die Seite noch
  laufend; `ready({requireReady})` las den Block als Fehler, der Lauf endete.
- **Ursache:** Der Runner wartete nach einem HUD-Schritt und vor einem Blick nicht auf einen Ablauf, den die Seite selbst
  führt und selbst beendet (`action_status.js`: Weltabgleich läuft / Speichern läuft, retry:false). Ein Spieler wartet.
- **Varianten:** A: im Produkt den Rücknahmeknopf sperren (verworfen: das Produkt verhält sich richtig). B: Runner wartet auf
  den laufenden Ablauf, höchstens 120 s, dann wie bisher (gewählt). C: jeden Block abwarten (verworfen: „Remoteabschluss
  unbekannt“ und offene Speicherungen müssen den Lauf weiter beenden).
- **Änderung:** tools/st_live/live/driver.mjs: `settled()` (wartet, solange der Status blockiert und „läuft“ sagt, höchstens
  `settleMs` = 120 s); `ready({requireReady})` liest die Seite danach; nach einem HUD-Schritt ohne Nachricht wird gewartet und
  die Chatlänge neu gelesen (ein spät angekommener Zug wird nicht ein zweites Mal geschickt). Kein Produktcode.
- **Repro/Test:** tests/live_runner/hud11_settle.test.js (neu, 3; Seite als Stellvertreter ohne Browser): #45 Rücknahme mit
  Worten → Worte nach dem Ende des Abgleichs gesendet (Reihenfolge tippen, Rücknahme, senden); ein Blick wartet auf den
  laufenden Abgleich; Wächter: ein Abgleich, der nicht endet (settleMs), und „Remoteabschluss unbekannt“ beenden wie bisher;
  ohne requireReady wird nicht gewartet. Basis 2 rot, Wächter grün.
- **Natürliche Gegenprobe:** M3-R-32061-T1 und die übrigen K13-Läufe (der Runner kommt aus der Kandidatenkopie).

## X-35 PRICE-01 – der Preiswächter „kein höherer Preis in derselben Begegnung“ hielt ein Paket beim Preis einer Einzelposition

- **Befund:** M3-M-32059 #26–#31 (Mage, K12; Bewertung: Wirtshausblockade, fünf Eingaben für ein Bett): Tafel „ROOMS 4 GOLD“
  (feste Position „room for the night“), der Wirt „Bed, stew, and breakfast — eight gold the lot, if you're staying“ (#26,
  bedingt), dann „twelve the lot now“ (#27, ohne Münzwort im Zitat nicht erfasst) und klar „Twelve gold the lot, then — bed
  upstairs, stew and bread at the fire, and breakfast … Twelve gold for the night.“ (#28). Die Engine meldete „PRICE STANDS
  … 4 gold … the higher price was not booked“; der Erzähler folgte („Four gold the lot“), nach CLARIFY (#29) und einer
  weiteren Ablehnung (#30) zahlte er 4 Gold für Bett, Eintopf und Frühstück (#31): ein von der Engine erzwungener Nachlass.
- **Ursache:** `world.js` (.282 K6, HAN-05) vergleicht eine neu gemeldete Zeile mit festen Positionen desselben Verkäufers
  über `sameArticle` (ein gemeinsames Schlüsselwort in beide Richtungen); „room for the night“ und „… the lot for the night“
  teilen „night“. Ein Paket, das mehr nennt als die Einzelposition, galt als dieselbe Position, erhöht.
- **Häufigkeit:** Korpus aller natürlichen Läufe: 4 verschiedene PRICE-STANDS-Fälle, davon 3 diese Fehlzuordnung
  (M1-A-31001 #10: drei Ale und der Hauswurf gegen den Hauswurf, 22 → 10 Gold; M3-R-32049-T1 #35: Eintopf, Brot und Zimmer
  gegen das Zimmer, 2 → 1 Gold; M3-M-32059 #28: 12 → 4 Gold). Der vierte (M3-M-32051 Fährfahrt) ist eine echte Erhöhung.
- **Varianten:** A: `sameArticle` allgemein schärfen (verworfen: viele Nutzer, breite Wirkung). B: Teile zählen (mehr Teile
  als die Position) (verworfen: Dienstleistungen mit Kommas, Fährfahrt-Gegenfall). C: nur im Wächter: ist die stehende
  Position ein Ding und nennt die neue Zeile mehrere (and, plus, Komma, &), von denen eines kein Wort mit ihr teilt, ist sie
  eine größere Position, keine erhöhte (gewählt). Das Schließen ähnlicher Positionen (`closeLines … 'repriced'`) bleibt
  unverändert (kein beobachteter Fehler).
- **Änderung:** src/v4/world.js: `listsMore(what, position)` und eine Bedingung im Wächter (`lower`).
- **Repro/Test:** tests/replay/mechnt_price.test.js (neu, 3): #28 kein PRICE STANDS, Angebot offer.t56.4 „bed upstairs, stew
  and bread at the fire, and breakfast — the lot for the night“ 12 Gold fest, Gold 59; #29 seine Annahme der zwölf (statt
  der Originalantwort) bucht 12 Gold an den Wirt; Wächter: die Tafelposition bleibt 4 Gold fest, das Paket von #26 bedingt.
  Basis 2 rot, Wächter grün. Bestehende Wächtertests des Preiswächters (r282_k6, r282_review, r282_or282, arch5_gegenproben,
  mechnt_trade) grün. Kostenlose Gegenproben: M3-R-32049-T1 #35 bietet jetzt „… the whole of it“ zu 2 Gold an, M1-A-31001
  #10 das Los zu 22 Gold (beide vorher PRICE STANDS). Fixture M3-M-32059.
- **Nicht geändert (Grenzen):** „if you're staying“ bleibt eine Bedingung (#26/#27, HAN-05: nur feste Positionen gelten);
  „twelve the lot now“ ohne Münzwort im Zitat bleibt unerfasst (Finanzleser, N9 B eingefroren). Beides kostet weiterhin eine
  Zusatzrunde; der erzwungene Nachlass entfällt.

## X-36 PARTY-02 – „null joined the party.“: Gruppenzeilen ohne Namen der Person

- **Befund:** M3-R-32061 #32 (Rogue, K12; Bewertung: Party-Panel „null joined the party.“): die Abenteurerin an der Mill
  Road (`npc.mudcoat_woman`, ohne eigenen Namen) trat bei; das Panel nannte „null“. Korpus: nur dieser Lauf (der Fall einer
  namenlosen Person, die beitritt oder ablehnt, ist selten).
- **Ursache:** `party_actions.js` setzt `person.name` in die Gruppenzeilen; eine Person ohne Namen hat `null`.
- **Varianten:** A: der Person beim Beitritt einen Namen geben (verworfen: erfindet Kanon). B: die Bezeichnung, die die
  Geschichte ihr gibt (`anyLabel`, wie überall in der Engine), groß geschrieben am Satzanfang (gewählt).
- **Änderung:** src/v4/party_actions.js: `called(s, content, id)` für alle Gruppenzeilen (beigetreten, abgelehnt, verlassen,
  wartet/folgt, schon abgelehnt, Forderung, taktische Antwort); die Eingaben des Partneraufrufs bleiben unverändert.
- **Repro/Test:** tests/replay/mechnt_party.test.js (+3): #32 „The adventurer joined the party.“ und „… declined the
  invitation.“ (Partnerantwort als Stellvertreter); M3-W-32057 #65 die namenlose Maklerin „The broker … declined the
  invitation.“; Wächter: Marga (mit Namen) lehnt als „Marga“ ab. Basis 2 rot, Wächter grün. Fixture M3-R-32061 (ohne den
  letzten, nie gesendeten Aufruf, die Übernahmewiederholung von Zug 45).
- **Abnahme:** npm 4519/4519, test:tools 263/263, Batch 0 nicht akzeptiert, modern 0 offen. Commit `c023680d` (= K14).

## X-37 BOARD-01 – „Unbekannte Felder in der Auswahlbindung“ nach der Planreparatur

- **Befund:** M3-M-32059-T1 #81 (Mage, K13, gemischt): „Annehmen“ auf der neuen Glimmerdeep-Karte plus Text („I take the
  … contract slip to the clerk and ask to have it accepted, then check that it is active before I set out.“). Der Zug
  wurde mit dem internen Text „Unbekannte Felder in der Auswahlbindung“ abgelehnt; erst #82 (nur HUD) nahm den Vertrag an.
  Korpus: nur dieser Fall (alle Läufe dieses Tests und das Archiv `testrun_10b`).
- **Ursache:** Die erste Planantwort zitierte Worte, die er nicht schrieb („then I set out“); die Reparatur behielt die
  Wurzelbindung `hud_binding` und wiederholte dieselbe Bindung im Questkommando. `normalizeHudBinding` nahm eine
  eingeschachtelte Bindung nur ohne Wurzelbindung auf; die Abgleichsprüfung sah das Feld `hud_binding` am Kommando als
  unbekannt.
- **Nebenbefund #80 (kein Fehler):** Die angeklickte Karte stand auf dem Brett des Vortags; das HUD lehnte sie vor dem
  Senden mit „the listing expired“ ab, der Text ging allein (Bretteinsicht). Die Bewertung zählte #80 als falsche
  Ablehnung; nach Prüfung ist es eine richtige Ablehnung mit Grund (die alte Karte bleibt im Verlauf anklickbar:
  Beobachtung).
- **Varianten:** A: im Reparaturauftrag die Lage der Bindung betonen (verworfen: der Vertrag nennt sie schon, „sibling of
  commands at the ROOT“; ein weiterer Satz garantiert nichts und kostet Eingabe). B: jede eingeschachtelte Bindung
  entfernen (verworfen: eine abweichende Bindung ist konkurrierende Autorität, user05-Wächter). C: eine eingeschachtelte
  Kopie, die der Wurzelbindung gleicht und an einem von ihr gebundenen Kommando steht, fällt weg (gewählt).
- **Änderung:** src/action_input.js `normalizeHudBinding` (eine Bedingung, 6 Zeilen).
- **Repro/Test:** tests/replay/mechnt_board.test.js (neu, 3): #81 nimmt den Vertrag an (listed → active), kein
  action_error, hud_normalized, Gold und Ort unverändert; Wächter: abweichende id, decision, seqs oder ein nicht
  gebundenes Kommando bleiben unnormalisiert, der Fall ohne Wurzelbindung unverändert; #80 bleibt „the listing expired“.
  Basis 2 rot, Wächter grün. user05_qol (Normalisierungswächter) 15/15 grün. Fixture M3-M-32059-T1.
- **Abnahme:** npm 4522/4522, test:tools 263/263, Batch 2235/231/0 nicht akzeptiert, modern 298/0 offen/20 exakt. Commit
  `e061ed2e` (= K15). Natürlich: M3-W-32063, M4-H-31017 und M4-G-31015-T1 laufen auf K15 (der Fall selbst ist selten: ein
  Mal in allen Läufen; die natürliche Gegenprüfung kann ihn nicht erzwingen und belegt den Endstand allgemein).

## X-38 PRICE-02 – der Preiswächter verglich das Paar „Wyvernhaut und Salbe“ mit der Luchshaut („hide“)

- **Befund:** M4-F-31013 #11 (Gegenprobe Rogue, K14): stehendes Angebot der Fellhändlerin mit Wyvernhaut 28, Luchshaut 9,
  Salbe 2 Gold (fest). Sie nannte „twenty-six gold for the wyvern-drake hide and the jar of salve both“ (Menge 2). Der
  Wächter „kein höherer Preis in derselben Begegnung“ (.282 K6) verglich das Paar (13 je Stück) mit der Luchshaut, weil
  beide Häute das Wort „hide“ teilen, und hielt es bei 9 Gold („PRICE STANDS … 9 gold for 1“). Folge: #12 „I accept your
  standing offer at 9“, der Erzähler erzählte einen nie gebuchten Kauf, die Händlerin bestritt jede Abmachung (#13, #14).
  PRICE-01 griff nicht, weil die stehende Position selbst ein Komma trägt („hide, dressed thin“). Korpus: einziger Fall
  eines Vergleichs über verschiedene Waren unter allen „PRICE STANDS“ dieses Tests (7 Meldungen in 6 Läufen).
- **Ursache:** `sameArticle` (ein gemeinsames Schlüsselwort in beide Richtungen) lässt jede Haut als „dieselbe Position“
  gelten; der Wächter nahm die erste mit niedrigerem Stückpreis.
- **Varianten:** A: `wantedLines` (genau diese Ware, c.6.6.48) (verworfen: das Paar ist keine der Einzelwaren genau, es
  fällt auf alle Häute zurück). B: in `listsMore` Kommas nicht als Teile zählen (verworfen: Kommas trennen auch echte
  Aufzählungen, PRICE-01-Fälle). C: unter den stehenden Positionen mit gemeinsamen Wörtern zählt die nächste (die meisten
  gemeinsamen Schlüsselwörter) als die bepreiste Position (gewählt).
- **Änderung:** src/v4/world.js: `closest(what, positions)` und seine Anwendung im Wächter (`lower`). Das Schließen
  ähnlicher Positionen (`closeLines … 'repriced'`) bleibt unverändert (Restrisiko: das neue Paarangebot schließt im
  Nachspielen alle Häute des alten Angebots; kein beobachteter Fehler, eine Änderung dort wäre vorsorglich).
- **Repro/Test:** tests/replay/mechnt_price2.test.js (neu, 3): #11 kein PRICE STANDS, das Paar steht zu 26 Gold fest
  (Menge 2); #12 seine Annahme der 26 (statt der Originalantwort) bucht 26 Gold an die Händlerin; Wächter: die Positionen
  des Stands vor #11 unverändert. Basis 2 rot, Wächter grün. Verwandte Preis- und Handelstests (mechnt_price, mechnt_trade,
  mechnt_pair, mechnt_meal, r282-Wächter, arch5_gegenproben) 62/62 grün. Fixture M4-F-31013.

## X-39 BUY-01 – Ware eines vom Bericht selbst als ungebucht gemeldeten Kaufs als Geschenk übernommen

- **Befund:** M4-F-31010 #10 (Gegenprobe Rogue, K14): Joren nannte „Fourteen gold the lot“; „I put fourteen gold in the
  trader's palm and nod for him to wrap the lot.“ Der Planer las einen Verkauf („CANNOT SELL — he does not hold that“),
  nichts wurde bezahlt; der Bericht meldete selbst „Alaric buys the lot of pelts and tusks from the trader for fourteen
  gold, unbooked“ (Overreach, nicht angewandt), legte aber das Bündel in Jorens Hand an und verschob es zu Alaric. Die
  Engine buchte die Verschiebung als Geschenk: Ware ohne Bezahlung (Gold 50, das Bündel im Gepäck bei #11). Geschützte
  Folge Besitz: Pflichtpriorität. Korpus: einziger Fall (17 natürliche Übergaben von NPC an ihn, nur diese neben einem
  Kauf-Overreach).
- **Ursache:** `objectMove` prüft eine Übergabe aus fremder Hand auf gebuchten Kauf (`purchaseOf`), offene Ware
  (`wareOnSale`) und Empfangskarten; ein im selben Bericht neu angelegtes Ding ohne Angebot fällt auf den Geschenkweg.
- **Varianten:** A: jede Übergabe aus der Hand eines Verkäufers in einem Zug mit abgelehntem Handelskommando sperren
  (verworfen: auch echte Beigaben). B: die Übergabe sperren, wenn der Bericht selbst einen Kauf oder eine Zahlung als
  ungebucht meldet und das Ding Wörter mit diesem Kauf teilt (gewählt; die eigene Overreach-Zeile des Berichts, keine
  neue Wortliste).
- **Änderung:** src/v4/world.js `objectMove`: Ablehnung `purchase_unbooked` (9 Zeilen).
- **Repro/Test:** tests/replay/mechnt_buy.test.js (neu, 3): #10 das Bündel bleibt bei Joren, Ablehnung
  `purchase_unbooked`, Gold 50; Wächter M3-W-32057 #34 (Marwens Andenken neben dem gekauften Fläschchen) und #28 (das
  Hemdstück des Schreibers neben einem Reise-Overreach) gehen weiter an ihn. Basis 1 rot, Wächter grün. Fixture
  M4-F-31010.

**Abnahme X-38/X-39:** PRICE-02 `32524850` (K16): npm 4525/4525, test:tools 263/263, Batch 0 nicht akzeptiert, modern 0
offen. BUY-01 `3eb7dc23` (K17 = K16 + BUY-01): npm 4528/4528, test:tools 263/263, Batch 0 nicht akzeptiert, modern 0
offen. Natürlich: M2-F-31019 und M2-F-31021 (nt_f_trade_hud, neue Seeds) auf K17; die Lagen selbst lassen sich nicht
erzwingen.


## X-40 HUD-12 – Runner: „open:combat-start“ faltete das offene Kampfpanel zu (Blickgrenze, Laufende)

- **Befund:** M4-E-31025 Zug 10 (Gegenprobe Warrior auf dem Endstand K17, Mossback Warrens, drei Goblin-Späher auf
  MEDIUM, Kampfpanel offen). Jede der vier Entscheidungen des Testspielers begann mit `open:combat-start`. Der Runner
  klickte den Kopf des offenen Abschnitts und faltete ihn zu. Der nächste Schritt (`action:skill:warrior.basic_attack`,
  `action:move:closer`) war dann „no control on the screen“. Die Blicke wechselten offen/zu, bis die Blickgrenze den Lauf
  beendete (Runnerende `ui`, nicht das Produkt). Korpus: derselbe Klick kostete vorher 29 Blicke in 12 Läufen
  (M3-R-32043 4, M3-W-32057 4, M3-W-32041 3, M3-W-32047-T1 3, M3-W-32063 3 u. a.), zum ersten Mal ein Laufende.
- **Ursache:** Der HUD-Leser nennt einen Abschnittskopf `open:<Name>` in beiden Zuständen und schreibt dazu „using it
  folds it“. Der Testspieler las den Schlüssel als „öffnen“. Der Treiber klickte jeden Abschnittskopf.
- **Varianten:** A: Schlüssel je Zustand umbenennen (`open:`/`fold:`). Verworfen: ändert die Schlüssel aller bisherigen
  Läufe und Tests. B: `open:` auf einem offenen Abschnitt klickt nichts, wie ein Spieler es täte. Gewählt. Ein
  geschlossener Abschnitt öffnet sich weiter mit echtem Klick.
- **Änderung:** Nur Runner: `tools/st_live/live/hud.mjs` (`markHud` meldet bei einem Abschnittskopf `open`) und
  `driver.mjs` (Schritt mit Notiz „already open: not clicked“). Commit `be606453` = K18. Der Produktcode ist gleich K17.
- **Repro/Test:** `tests/live_runner/hud12_fold.test.js` (neu, 2, Chromium). #10: `open:combat-start` auf dem offenen
  Panel klickt nichts, Basic Attack und Näher gehen werden ausgeführt. Wächter: ein geschlossener Abschnitt öffnet sich
  per Klick, sein Steuerelement ist danach erreichbar. Basis 1 rot, Wächter grün. Runnertests HUD-08/09/11 und
  hud_runner 11/11, test:tools 265/265, test:ui 287/287.
- **Natürlich:** technische Wiederholung M4-E-31025-T1 auf K18 (15 Züge, Ende am Anteil). Die Lage (Kopfklick auf ein
  offenes Panel) kam nicht wieder vor: 0 Schritte mit „already open“. HUD-12 ist natürlich nicht bestätigt.

## X-41 PRICE-03 (nicht umgesetzt) – Preiswächter hielt Marschwurz am Preis der Schmerzsalbe

- **Befund:** M2-F-31021 Zug 5 (gezielte Prüfung auf K17). Stehendes Angebot des Apothekers: „pain-salve, jar of salve
  from the clay pot“, 15 Gold (fest, Zug 4). Für die Marschwurz („jar of marshwort salve for leather boots“) nannte er
  20 Gold. Der Wächter „kein höherer Preis in derselben Begegnung“ hielt die Marschwurz bei 15 Gold, und Spieler und
  Erzähler bekamen „the offer stands“. Dieselbe Zuordnung schloss in Zug 7 das Salbenangebot als „repriced“. Kein Gold
  bewegt: Der Kauf beider Gläser zu den vereinbarten 25 Gold wurde in Zug 8 richtig gebucht.
- **Ursache:** `sameArticle` gilt bei einem gemeinsamen Schlüsselwort in beide Richtungen. „jar“ und „salve“ sind
  Gattungswörter, die beide Waren teilen. PRICE-02 wählt unter mehreren Kandidaten den nächsten, hatte hier aber nur einen.
- **Variante (Vorschlag):** Eine neue Zeile gilt nicht als dieselbe Position, wenn beide Seiten je ein eigenes
  Schlüsselwort tragen, das die andere nicht hat (hier „marshwort“ gegen „pain“).
- **Warum nicht umgesetzt:**
  - Das Budget war ausgeschöpft. Eine weitere Heuristik am Wächter hätte keine natürliche Prüfung mehr bekommen.
  - Das Risiko ist echt: Eine beschreibende Zusatzangabe („pain salve for wounds“) könnte eine verbotene Erhöhung durchlassen.
  - Keine geschützte Folge wurde falsch gebucht.
  - Zur Nutzerentscheidung, mit PRICE-01/02 als einer Regel „dieselbe Ware“.

**Abnahme X-40 (K18 `be606453`):** Runnertests 11/11 (hud_runner, HUD-08/09/11/12), test:tools 265/265, test:ui 287/287.
Der Produktcode ist gleich K17; dessen Abnahme (npm 4536/4536, Batch 0 nicht akzeptiert, modern 0 offen, historisch
b16–b19 ohne Fehler) gilt weiter. ST-Smoke `campaign_current` 72/72 in der isolierten Sandbox nach allen Live-Läufen
(22:14 UTC). Revisionsprobe über 56 Läufe auf K18: 2940/2940 bestanden, 0 Fehler, 93 nicht messbar, keine
unerwarteten Modellaufrufe, keine Drift zwischen gespielter und finaler Engine.

## Nachtrag zu B-05 – Gildengebühr auf dem Endstand K17/K18 (Beobachtung, kein Eingriff)

- **Befund:** 3 von 5 Gildenanmeldungen der Gegenproben auf K17/K18 kosteten zusätzliche Eingaben (M4-E-31025-T1 #5,
  M4-G-31027 #6/#7, M4-A-31029 #7). Der Schreiber nennt die Gebühr in Prosa, während die Ablehnung von quest.accept
  angezeigt wird; die Angebotszeile des Extraktors fällt mit `offer:guild_canon_price` aus. Das kanonische Angebot öffnet
  erst guild.register. „Here's twenty gold“ und „Yes … twenty gold“ liest der eingefrorene Leser weder als Zahlungswille
  noch als Zustimmung; „I pay the twenty gold“ und „I put twenty gold on the counter … here's the fee“ gehen.
- **Warum kein Eingriff:** Die Lesart liegt im eingefrorenen Finanzleser (N9 B) oder bräuchte eine neue Gebührenkarte im
  HUD; beides ist eine Nutzerentscheidung (Präzedenz B-05), und für eine natürliche Prüfung reichte das Budget nicht.

## Beobachtung B-11 – Arbeitsanweisungen des Erzählermodells in der sichtbaren Antwort (kein Eingriff)

- **Befund:** 3 von 1291 Erzählerantworten enthielten Arbeitsnotizen des Modells („Craft the response …“, „stop at the
  open decision …“, „wait — coin didn't change hands … Fix.“, danach die Antwort ein zweites Mal): M3-R-32053 Zug 60
  (K6), M4-G-31027 Züge 12 und 14 (K17; in chat.jsonl Index 25/29 geprüft). Keine Buchungsfolge.
- **Warum kein Eingriff:** modellseitig und selten. Ein Filter wäre ein neuer Validator am Erzählerausgang (§8) ohne
  natürliche Prüfung.
