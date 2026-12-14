# Registerneubewertung – Details: HANDEL, QUEST, PROG

> Nicht angewendet. Das kanonische Register ist unverändert. Übersicht: [`../REGISTER_NEUBEWERTUNG.md`](../REGISTER_NEUBEWERTUNG.md)

## HANDEL-01 – Engine-Shops mit Katalog als Alternativentwurf; Standardsortiment

*Register:* nicht umgesetzt · Entscheidung: zurückgestellt (Kanon; Kanon §2: separat zu entscheidender Alternativentwurf) · Rest: Designfragen D1–D6 des Fachplans; Alternativentwurf mit sechs offenen Designentscheidungen; Lootankauf, endliche Lager  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* mittel · *GPT/Phase 1:* außerhalb UI · *Phase-1-Ideen:* UX-72

Ob es einen Engine-Shop mit Katalog gibt, entscheidet der Kanon (§2: „Engine-Shop ist separat zu entscheidender Alternativentwurf“; ENT-36: Engine-Shop als Rückfallebene verworfen). Die Oberfläche kann das nicht lösen und darf es auch nicht vorwegnehmen. Der Eintrag gewinnt trotzdem an Gewicht: Eine große Handelsbühne (UX-72) mit Inventarraster sieht schnell wie ein Ladenregal aus und würde ein Sortiment vortäuschen, das mechanisch nicht existiert. Die Bühne darf deshalb nur genannte Positionen aus Angeboten zeigen. Die vorhandene Option „Sortiment erfragen“ (ui_trade.js, catalog löst trade.ask per Erzählung aus) ist die heutige Antwort ohne Shop und sollte als Bühnenaktion bleiben. Lootankauf und endliche Lager sind reine Mechanik.

**Neues Bedienkonzept:** Die Handelsbühne zeigt Händlerporträt, Ablage „Er bietet“ (nur genannte Positionen mit Herkunft „genannt Tag X“) und den Knopf „Fragen, was er führt“ als Erzählauslöser. Kein Raster mit vorbefüllten Preisschildern aus content.

**Im Prototyp:** Der Spieler betritt eine Schmiede, die ihm noch kein Angebot gemacht hat. Die Bühne ist leer bis auf „Fragen, was er führt“. Erst nach der Erzählung erscheinen Positionen.

**Architektur:** Die UI darf kein Sortiment aus content/rules.json oder Preislisten ableiten (Kanon §9: „kein … Spoiler“, „Boardkarten schaffen keine neuen Quests“; Masterplan §4: UI darf keine „verborgenen Daten lesen“; GPT FP-01). Falls der Kanon später einen Engine-Shop beschließt, liest die Bühne nur dessen Engine-Daten.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *fragwuerdig* (architektur_hinweis): (Kanon §9: „kein … Spoiler“, „Boardkarten schaffen keine neuen Quests“; Masterplan §4: UI darf keine „verborgenen Daten lesen“; GPT FP-01) — *Grund:* Kanon §10 zählt unerwünschte Auswüchse auf (Beweistrophäen, zweite Zustandsbank …) und sagt nichts zu verborgenem Wissen. Die Regel steht in §9 und im Masterplan §4.

<sub>Belege: register.json HANDEL-01 (status, entscheidung, rest); 02_DESIGN_KANON.md §2; ENT-36; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md UX-72 und Mockup d4 („Nicht bindend: Stückpreis nur genannt“); Engine .289 src/ui_trade.js (catalog-Option, trade.ask)</sub>

## HANDEL-02 – Bekannte Boards und Angebote ohne erneute Erzählung

*Register:* teilweise · Entscheidung: beschlossen (Nutzer; Dopplung tolerieren (ENT-50)) · Rest: erneutes Lesen ohne Erzählung; shop.read (Paket B)  
*Kategorie:* **wird einfacher** · *UI-Bezug:* kern · *GPT/Phase 1:* im GPT-Review/Phase 1 schon enthalten · *Phase-1-Ideen:* UX-73, UX-72

Der Rest „erneutes Lesen ohne Erzählung“ ist für das Brett im Kern ein Darstellungsproblem. Heute wird das Brett nur in der Antwortnachricht gerendert (src/hud.js:68-83 renderBoardCards/boardView, Aufruf runtime.js:1193); es wieder anzusehen braucht einen erzählten Lesezug. Die Engine merkt sich schon, welcher Aushang gelesen wurde (src/v4/domain.js:505-510, board.shown setzt q.shown={turn,minute}). Ein Pinnwand-Panel, das genau diese Aushänge aus dem Zustand liest, erfüllt den Wunsch ohne Modellaufruf. Bedingung nach GPT FP-01, denn die Projektion ist kein Spielerwissen: Ein Aushang kann seither vergeben oder abgelaufen sein (listingsGone taken_by_other/expired, src/v4/guild.js:2258). Die Pinnwand zeigt deshalb den Stand zum Lesezeitpunkt mit Lesestempel und keinen Live-Status. Für Angebote gibt es dieses Muster schon (P09 remoteOffers: „früheres Angebot, kann sich geändert haben“). Nicht automatisch erfüllt ist shop.read (Paket B), also ein echtes Neulesen von Angeboten ohne Erzählung; das bleibt Engine-Thema. Die Dopplung aus ENT-50 (Brett in der Nachricht und im Panel) wird mit einem Buch-Panel ohnehin harmlos.

**Neues Bedienkonzept:** Gildenbrett als Pinnwand-Bühne bzw. Buchseite: nur gelesene Aushänge, jeweils mit Stempel „gelesen Tag X, Uhrzeit“. Angebote im Handelsbuch mit „genannt Tag X von Y“. Öffnen ändert nichts am Spiel.

**Im Prototyp:** Zwei Tage nach dem Lesen öffnet der Spieler im Wald das Gildenbuch. Es zeigt die vier Aushänge mit „gelesen vor 2 Tagen“ ohne Hinweis darauf, ob sie noch frei sind. „Annehmen“ ist nur in der Gildenhalle aktiv (boardHere, src/ui/model/panes.js:87).

**Alte Einschränkung:** Brett nur als Rendering in der Antwortnachricht (hud.js:68-83); erneutes Ansehen nur über einen erzählten Lesezug; ST-Swipe oder -Edit kann die Nachricht samt Brett ersetzen.

**Architektur:** Reiner Leser auf q.shown plus den Aushangdaten zum Lesezeitpunkt. Das Öffnen darf keinen Generator starten. Masterplan E6 (erster Blick ruft den Generator) mit QUEST-06 (Erzeugung beim gewährten Weg, ENT-406) und Leitregel §4 abgleichen.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *faktisch_falsch* (belege): src/v4/runtime.js:1193 — *Grund:* src/runtime.js existiert in .289 nicht. Den Aufruf boardView(...) gibt es nur in src/v4/runtime.js:1193.
- [im Text korrigiert] *fragwuerdig* (kategorie / nebenkategorien): einfacher_mit_neuer_ui, neben ausserhalb_ui — *Grund:* Der Rest hat zwei Teile. shop.read (Paket B) ist reine Engine-Arbeit, das räumt die Analyse selbst ein. Für das Brett muss eine Pinnwand-Komponente eigens gebaut werden (Leser auf q.shown). Heute ist „Brett lesen“ im Hub ein typisierter Zug (Kommentar zu boardHere, src/ui/model/panes.js:86-87), und questsModel zeigt nur active und offered, nicht listed. Erfüllt ist also nichts von selbst. „automatisch_erfuellt“ ist zu optimistisch.

<sub>Belege: register.json HANDEL-02 (rest „erneutes Lesen ohne Erzählung; shop.read (Paket B)“), ENT-50; Engine .289 src/hud.js:68-83, src/v4/runtime.js:1193, src/v4/domain.js:505-510, src/v4/guild.js:2258, src/ui/model/panes.js:87; GPT-Review FP-01; recherche/AVERETH_USER29_VERBESSERUNGSPATCH_FACHPLAN.md P09; Masterplan E6, §4</sub>

## HANDEL-03 – Kleinzahlungen ohne zweite Bestätigung, Ausgabengrenze, Standardtavernen

*Register:* teilweise · Entscheidung: gewünscht (Nutzer; Richtung bestätigt (Analyse .200 §9); Grenzen offen) · Rest: Kleinzahlung ohne Kartenbestätigung, #buy  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* stark · *GPT/Phase 1:* neue Studie nötig · *Phase-1-Ideen:* UX-72, UX-13

Ob eine Kleinzahlung ohne Karte gebucht wird, entscheidet die Engine. Im Experimentstand gilt ENT-430 (D3 B: Planer und Extraktor vertrauen, Karten nur bei Unklarem; 86 von 102 Zahlungen ohne Karte), das deckt einen Großteil ab. Die zweite Bestätigung ist aber zum Teil eine Formfrage des alten HUD: In src/ui/view/hub.js:44-58 (paymentsHtml) wird eine Karte per Zweiklick in derselben Statuszeile bestätigt, sonst per Systemzeile „#pay id“ (src/display.js:247-260). Eine neue UI kann nach Masterplan D3 (Sofortaktion oder Entwurf) die Karte als einen eindeutig beschrifteten Klick im Kontext anbieten. Eine Ausgabengrenze wäre eine ausdrückliche Spielervorgabe, etwa eine Einstellung. Prüfen muss sie die Engine, nicht die UI, sonst entsteht eine zweite Mechanik. #buy als typisierte Aktion aus der Handelsbühne hängt an UI-24 (zurückgestellt). Standardtavernen sind Inhalt und liegen außerhalb der UI.

**Neues Bedienkonzept:** Zahlungskarte als Hauptbuchzeile direkt unter der Erzählung: Betrag, Empfänger, ein Knopf „Bezahlen“. Die Einstellung „Kleinbeträge bis X ohne Rückfrage“ erscheint nur, wenn die Engine diese Grenze führt. Danach eine Quittungszeile mit Betrag.

**Im Prototyp:** Ein Zimmer in der Taverne für 5 gold. Die Erzählung nennt den Preis. Bei Unklarheit erscheint eine Karte mit einem Klick, sonst bucht die Engine direkt und die UI zeigt nur die Quittung.

**Alte Einschränkung:** Zweiklick-Bestätigung in der permanenten Statuszeile (hub.js:44-58); Karte als Systemzeile mit #pay (display.js:247-260).

**Architektur:** Die Kartenlogik bleibt in src/v4/native_pay.js. Die UI sendet nur #pay id oder eine typisierte Aktion; eine Ausgabengrenze ist ein Engine-Feld, keine UI-Regel.

**Prüfvermerke der adversarialen Prüfung:**

- *faktisch_falsch* (begruendung): Die Zahl 86 von 102 stammt aus ENT-425 (Mechanik-Naturtest Phase 3 zu N9 B, vor D3). ENT-430 nennt andere Werte: auf N8 8 Käufe und 1 Verkauf direkt gebucht, in Phase 2 15 von 16 Handelsbuchungen mit richtigem Betrag. — *Grund:* In register.json, entscheidungen, steht die Zahl unter ENT-425 („In Phase 3 liefen 86 von 102 Zahlungen ohne Karte“). Der grund-Text von ENT-430 enthält sie nicht.
- [im Text korrigiert] *faktisch_falsch* (prototyp_situation): Ein Zimmer in der Taverne für 5 gold. — *Grund:* ENT-417: eine Münzsorte Gold, keine Stückelung. Kupfer (cp) kommt nur noch in historischen Registertexten vor.
- [im Text korrigiert] *fragwuerdig* (kategorie / nebenkategorien): ausserhalb_ui, neben einfacher_mit_neuer_ui — *Grund:* Der Rest „Kleinzahlung ohne Kartenbestätigung, #buy“ liegt in der Engine. Kanon §2 verlangt für freie ausgehende Zahlungen „nur über sichtbare Karte und eigenständiges natives #pay“. Die Registerbeobachtung sagt: „Keine Kleinzahlungsausnahme neu beschlossen.“ Allein die Formfrage des Hub-Zweiklicks liegt bei der UI.

<sub>Belege: register.json HANDEL-03 (entscheidung „Richtung bestätigt (Analyse .200 §9); Grenzen offen“, rest); ENT-430, ENT-425; UI-24; Engine .289 src/ui/view/hub.js:44-58, src/display.js:247-260; Masterplan D3</sub>

## HANDEL-04 – Erstgebot direkt verbindlich; eine Preisquelle und Preistransparenz

*Register:* teilweise · Entscheidung: gewünscht (Nutzer (Spielerfeedback)) · Rest: Erstgebot als einzige Preisquelle über Begegnungen hinweg und Preistransparenz nicht gebaut; ein Paket ohne vorherige Bestellung fällt unter den Preis der stehenden Position (OR282-C01-Grenze)  
*Kategorie:* **wird einfacher** · *UI-Bezug:* stark · *GPT/Phase 1:* neue Studie nötig · *Phase-1-Ideen:* UX-72

„Erstgebot direkt verbindlich“ und „einzige Preisquelle“ sind Engine-Regeln. Die Preistransparenz ist dagegen zur Hälfte eine UI-Aufgabe: Eine Handelsbühne kann je Position zeigen, woher der Preis stammt (genannt in Zug X, angenommen, verfallen) und was zuletzt genannt wurde. Achtung: Im Experimentstand gilt ENT-429 (D2 B: Händler dürfen Preise ändern, geschützt ist nur der angenommene Kauf). Das steht in Spannung zu „Erstgebot als einzige Preisquelle über Begegnungen hinweg“. Die UI darf deshalb keine Preisbindung andeuten, die die Engine nicht führt; ein früherer Preis ist immer „früher genannt“. Die OR282-C01-Grenze (Paket ohne Bestellung) ist reine Buchungsmechanik.

**Neues Bedienkonzept:** Preisverlauf je Position im Handelsfenster: Beträge in gold, z. B. „früher genannt 14 gold – kann sich geändert haben“, „jetzt 16 gold“.“, „angenommen 14 gold“. Neue Gebote ersetzen alte sichtbar und nachvollziehbar.

**Im Prototyp:** Zweiter Besuch beim Waffenschmied. Die Position zeigt „früher genannt 14 gold – kann sich geändert haben“. Nennt er jetzt 16 gold, sieht der Spieler beides und entscheidet selbst.

**Alte Einschränkung:** Ein-Angebot-Auswahl ohne Verlauf (ui_trade.js drawSources:142); frühere Angebote nur als Info-Zeile (P09 drawElsewhere:159).

**Architektur:** Die Herkunft der Preise kommt aus Angebots- und Transaktionsereignissen. Die UI berechnet keinen Preis selbst; Spannung zu ENT-429 vor einer Produktübernahme klären.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *faktisch_falsch* (neues_bedienkonzept / prototyp_situation): Beträge in gold, z. B. „früher genannt 14 gold – kann sich geändert haben“, „jetzt 16 gold“. — *Grund:* ENT-417 legt eine Einheitswährung Gold fest, ohne Stückelung oder Umrechnung. src/economy.js:6 formatiert mit formatGold = `${n} gold`. Silber und Kupfer gibt es in der Engine nicht. Prototypdaten dürfen nach GPT FP-05 keine Pseudofakten enthalten.
- [im Text korrigiert] *fragwuerdig* (phase1_ux): ["UX-72"] — *Grund:* UX-71 ist der Ausrüstungsvergleich („grüne und rote Differenzen gegen das Angelegte“, Phase-1-Bericht Abschnitt C). Mit Preisherkunft oder Preisverlauf hat er nichts zu tun. Den Verlauf deckt UX-72 ab („mit Waage, Verlauf …“).
- [im Text korrigiert] *Währung* (neues_bedienkonzept): Beträge in Silber oder Kupfer auf Gold vereinheitlicht. — *Grund:* ENT-417, nur Gold, keine Stückelung.
- [im Text korrigiert] *Währung* (prototyp_situation): Beträge in Silber oder Kupfer auf Gold vereinheitlicht. — *Grund:* ENT-417, nur Gold, keine Stückelung.

<sub>Belege: register.json HANDEL-04 (rest); ENT-429; Engine .289 src/ui_trade.js:142,159; recherche/AVERETH_USER29_VERBESSERUNGSPATCH_FACHPLAN.md P09</sub>

## HANDEL-05 – Mengenwahl: frei gemischte Mengen, Stapel, Teilmengen, Rest eines Angebots, Warenkorb über Angebote

*Register:* teilweise · Entscheidung: vorgeschlagen (Fachplan Handels-HUD .207; P2-UX) · Rest: Verhandeln übernimmt HUD-Teilmengen nicht; Warenkorb über mehrere Angebote; Stapelanzeige (B14, ENT-366).  
*Kategorie:* **wird einfacher** · *UI-Bezug:* kern · *GPT/Phase 1:* im GPT-Review/Phase 1 schon enthalten · *Phase-1-Ideen:* UX-72, UX-70

Alle drei Restpunkte sind vor allem Bedienungsfragen. (1) Stapelanzeige: reine Darstellung, ENT-366 erlaubt sie ausdrücklich (Stapel ja, IDs bleiben); mit einem Inventarraster (UX-70) ist sie trivial. (2) Verhandeln mit Teilmengen: src/ui_trade.js:83 choice(renegotiate) gibt {kind:'trade.ask',party,offer} ohne rows zurück, die Teilmenge geht verloren. Die UI kann die gewählten rows mitgeben; ob trade.ask sie verwertet, muss die Engine leisten (prüfen). (3) Warenkorb über mehrere Angebote: Heute ist nur ein Angebot per Select wählbar (drawSources, ui_trade.js:142). GPT FP-06 verlangt für mehrere Angebote eine klare Auswahl und Summe ohne automatische Verpflichtung. Nach Kanon §2 (Positionen je Angebot) und ENT-376 (Angebote je Begegnung) bleibt jede Bindung eine einzelne Annahme je Angebot. Der Warenkorb ist also nur ein Entwurf (UX-72: Sammelangebot als Entwurf), der in einzelne Annahmen zerfällt. Der Eintrag gewinnt an Gewicht, weil ein großes Handelsfenster genau diese Lücken sichtbar macht (GPT P4: mehrere Angebote, Teilmengen).

**Neues Bedienkonzept:** Handelsfenster mit zwei Ablagen (seine, meine), Stapel mit Mengenregler (Obergrenze aus offerRows) und Positionen nach Angebot gruppiert (Farbleiste je Angebot). Entwurfssumme je Angebot und gesamt; „Annehmen“ je Angebot; „Verhandeln“ übernimmt die gewählten Teilmengen.

**Im Prototyp:** 3 von 5 Fellen aus Angebot A und 2 Tränke aus Angebot B im Entwurf. Die Bühne zeigt Summe A, Summe B und Gesamt. „Angebot A annehmen“ bindet nur A; B bleibt Entwurf.

**Alte Einschränkung:** Handelspanel mit Single-Select (ui_trade.js:142); Verhandeln ohne rows (ui_trade.js:83); ein offenes Pane bei Zielbreite 760 px (hub.js:1-5, Masterplan F11).

**Architektur:** Anzeigestapel über erhaltene IDs; jede Bindung als einzelne typisierte Aktion je Angebot, keine Sammelbuchung, die die Engine nicht kennt. Für Teilmengen beim Verhandeln braucht trade.ask ein rows-Feld in der Engine.

**Prüfvermerke der adversarialen Prüfung:**

- *faktisch_falsch* (begruendung (2) / architektur_hinweis): trade.ask hat schon ein rows-Feld, es ist für Gebote auf eigenes Inventar gedacht. Die gemeinsame Entwurfs- und Sendeprüfung lehnt Angebot und rows zusammen aber ab: tradeDraft in src/trade_input.js gibt „Gebot oder neue Inventarauswahl wählen.“ zurück. Der Verhandlungssatz („I ask … for better terms on …“) nennt keine Mengen. Teilmengen beim Verhandeln brauchen deshalb eine Änderung an tradeDraft und am Satz, nicht nur an der UI. — *Grund:* In src/trade_input.js (tradeDraft, Zweig kind === 'trade.ask') steht: if (offer && rows.length) return fail(…). Die UI kann die Zeilen also nicht einfach mitgeben.
- [im Text korrigiert] *fragwuerdig* (phase1_ux): ["UX-72","UX-70"] — *Grund:* UX-74 ist die „Am Boden“-Liste nach dem Kampf (#take). Mit Mengenwahl, Stapeln im Handel oder dem Warenkorb hat sie nichts zu tun.
- *fragwuerdig* (begruendung (1)): Die Anzeige ist machbar, aber nicht trivial. Gruppiert werden darf nur nach mechanischer Gleichwertigkeit (Rang, Profil, Herkunft, Questbindung, Erlösanspruch, Besitzer), nicht nach gleichem Namen. Darunter bleiben exakte IDs und Mengen wählbar. — *Grund:* GPT FP-06: „gleiche Anzeigenamen können verschiedene Objekte, Qualitäten, Herkunft und Questbindung haben“. ENT-366 nennt genau diese Merkmale.

<sub>Belege: register.json HANDEL-05 (entscheidung P2-UX, rest), ENT-366, ENT-376; 02_DESIGN_KANON.md §2; GPT-Review FP-06, P4; Engine .289 src/ui_trade.js:83,142; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md UX-70, UX-72, UX-74</sub>

## HANDEL-06 – Engine-Ankauf für Standardloot; native Kaufkarte

*Register:* nicht umgesetzt · Entscheidung: zurückgestellt (Fachplan (Finanz); „später gesondert“) · Rest: –  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* mittel · *GPT/Phase 1:* außerhalb UI · *Phase-1-Ideen:* UX-72, UX-23

Ein Engine-Ankauf ist Wirtschaftsmechanik („später gesondert“). Die native Kaufkarte ist eine Kartenform; der Experimentstand hat mit ENT-425 schon strukturierte Bestätigungen über Karten (bestätigt nur durch #pay, Finanzleser eingefroren). Mit einem Inventar- und Handelsfenster wäre Verkaufen per Ziehen in die eigene Ablage (UX-72) bzw. Kontextmenü „Anbieten…“ (UX-23) die naheliegende Form. Die Aktion bleibt aber ein Entwurf an den Erzähler, solange es keinen Engine-Ankauf gibt; UI-24 (typisierter Verkauf) ist zurückgestellt.

**Neues Bedienkonzept:** Gegenstand in die eigene Handelsablage ziehen erzeugt einen Verkaufsentwurf; die Buchung erst über die Engine-Karte.

**Architektur:** Kein Ankaufspreis in der UI berechnen; erst nach einer Engine-Entscheidung typisieren.

**Prüfvermerke der adversarialen Prüfung:**

- *fragwuerdig* (begruendung / phase1_ux): UX-23 enthält kein „Anbieten…“. Es bietet „Ansprechen ✎, Untersuchen ✎, Geben…, Angreifen ✎, Hingehen“, und „Geben…“ bucht sofort als Übergabe (Masterplan M9). Ein Verkauf darf nie über „Geben…“ laufen. „✎ anbieten“ steht in Mockup d4, das ist ein UX-72-Detail. Ergänzung: Ein Verkauf an ein bestehendes Händlergebot ist schon heute ein typisierter Zug (ui_trade.js, Knopf „Verkaufen“ bei o.bid führt zu trade.accept), kein bloßer Entwurf. — *Grund:* Phase-1-Bericht Abschnitt C, Zeile UX-23. Die Zuordnung zu UX-23 würde genau die Verwechslung von Geschenk und Abgabe bzw. Verkauf begünstigen, die QUEST-16 beschreibt.

<sub>Belege: register.json HANDEL-06 (entscheidung „später gesondert“); ENT-425; UI-24; UX-23, UX-72</sub>

## HANDEL-07 – Preis-/Planner-Belegpaket P1a–e/P1g, Rabattsperre mit geprüftem Betrag, pay ohne Verbliste (E-2), Schlaf nur mit Buchung (E-4)

*Register:* teilweise · Entscheidung: zurückgestellt (Nutzer; Stabilisierung .185: Z4/Z5 bewusst zurückgestellt; E-2 „nur bedingt ja“) · Rest: Belegpaket; Rabattsperre fällt heute durch übereinstimmendes agreed_cp; Status P1a–e/P1g und P9 nach .183 nicht dokumentiert  
*Kategorie:* **nicht UI-relevant** · *UI-Bezug:* keiner · *GPT/Phase 1:* außerhalb UI

Beleg- und Leserlogik von Planer und Finanzleser; keine Bedienfrage. Schlaf nur mit Buchung (E-4) wirkt höchstens indirekt auf eine spätere Rast-Aktion.

<sub>Belege: register.json HANDEL-07 (titel, rest)</sub>

## HANDEL-08 – Handwerk/Crafting aus Trophäen und Materialien

*Register:* nicht umgesetzt · Entscheidung: beschlossen (Nutzer (Forschung G, 30.11.2026); G6-B Zielrichtung, konkrete Mechanik nicht freigegeben) · Rest: nur als spätere Erweiterung erwähnt, kein Fachplan W6 als langfristige Wirtschaftsrichtung: Materialien/Trophäen später für glaubwürdige freiwillige Anfertigung/Dienste. Keine konkrete Craftingmechanik freigegeben. Freiwillige Anfertigung mit …  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI

Mechanik ist nicht freigegeben. Als Leitplanke für die neue UI zählt: keine Crafting- oder Rezeptoberfläche, denn der Rest verlangt „freiwillige Anfertigung“ und „keine Grindvorgabe“ (ENT-153: Anfertigung beim Handwerker, keine Rezeptbuchpflicht). Kommt die Mechanik, ist die Form eine Bestellung in der Handelsbühne plus eine offene Bestellung im Inventarbuch.

**Architektur:** Kein UI-seitiges Rezeptwissen und keine Materialrechnung.

<sub>Belege: register.json HANDEL-08 (rest), ENT-153</sub>

## HANDEL-09 – Wirtschaftsrahmen D+: einheitlicher Rangfaktor, Sortiment nach Ort, seltene Spitzenstücke, freiwillige Senken

*Register:* nicht umgesetzt · Entscheidung: beschlossen (Nutzer (Forschung E, 30.11.2026); E-W1/E-W4; Zielrichtung, keine Implementierungsfreigabe) · Rest: W1/W2/W4/W5/W6: konsistente Rangrichtwerte, ortsabhängiges Sortiment, glaubwürdig seltene Spitzenware, freiwillige Dienste/Lernen/Anfertigung/Zugang und Materialverwendung; etwa ×2,5 als Orientierung bis B.  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI

Wirtschaftskalibrierung. UI-Folge nur: Ortsabhängiges Sortiment darf im Atlas als Spielerwissen erscheinen („hier gibt es Schmiede“), nie als vollständige Marktübersicht aus Daten.

<sub>Belege: register.json HANDEL-09 (rest), ENT-109</sub>

## HANDEL-10 – Zusage zur Gildengebühr: Gebührenkarte im HUD oder Lesart von Zustimmung und Übergabe mit genau dem Gebührenbetrag

*Register:* teilweise · Entscheidung: beschlossen (Nutzer (Auftrag „Designvereinfachungen, nutzerorientierter OpenRouter-Naturtest und experimentelle Weiterentwicklung“, 10.12.2026; D1); ENT-428 (D1, Variante C); umgesetzt nur im Experimentstand, keine Produktübernahme. Zuvor Reviewer-Vorschlag aus dem Mechanik-Naturtest.) · Rest: Übernahme in einen regulären Stand (nicht beschlossen; A0 `851f6278` …  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* mittel · *GPT/Phase 1:* außerhalb UI · *Phase-1-Ideen:* UX-73, UX-13

Offen ist nur die Produktübernahme, eine Freigabefrage. Die Gebührenkarte ist aber ein typischer Fall für eine Gildenschalter-Bühne: Registrierung mit genau dem Gebührenbetrag als eine Zeile mit einem Knopf statt einer Karte in der Statusleiste. UI-24 (typisierte Registrierung) ist zurückgestellt.

**Neues Bedienkonzept:** Gildenschalter-Bühne: „Registrieren – Gebühr X“ als Hauptbuchzeile; Bestätigung über die Engine-Karte.

**Architektur:** Die Gebühr kommt aus der Engine (ENT-428); die UI zeigt sie nur.

**Prüfvermerke der adversarialen Prüfung:**

- *fragwuerdig* (architektur_hinweis / neues_bedienkonzept): Den Betrag erst zeigen, wenn die Gebühr im Spiel genannt wurde, also wenn das kanonische Angebot oder die Registrierungskarte besteht. Nie aus content/rules.json (registration_fee_gold) lesen. Vorher höchstens „Am Schalter nach der Registrierung fragen ✎“ als Entwurf, denn eine typisierte Registrierung gibt es nicht (UI-24 zurückgestellt). — *Grund:* ENT-428: „Die Gebühr wird nie als Wissen unterstellt; sobald sie im Spiel genannt wurde, ist das kanonische Angebot mechanisch verfügbar.“ Eine Schalterbühne mit festem Betrag verriete sonst Wissen, das der Spieler nicht hat (FP-01). Nebenbei deckt UX-73 (Pinnwand) den Schalter nicht ab.

<sub>Belege: register.json HANDEL-10 (entscheidung ENT-428, rest A0 851f6278); UI-24</sub>

## HANDEL-11 – Preiswächter „kein höherer Preis in derselben Begegnung“: eine Regel „dieselbe Ware“

*Register:* nicht umgesetzt · Entscheidung: abgelehnt (Nutzer (Auftrag „Designvereinfachungen, nutzerorientierter OpenRouter-Naturtest und experimentelle Weiterentwicklung“, 10.12.2026; D2); Gegenstandslos durch ENT-429 (D2): PRICE-01/02/03 werden nicht durch weitere Wortähnlichkeitsheuristiken fortgeführt; im Experimentstand gibt es keinen Wächter „kein höherer Preis in derselben Begegnung“ mehr. Im …  
*Kategorie:* **nicht UI-relevant** · *UI-Bezug:* keiner · *GPT/Phase 1:* bewusst nicht verfolgen

Abgelehnt und durch ENT-429 gegenstandslos. Für die UI folgt nur: keinen Preisschutz andeuten (siehe HANDEL-04).

**Prüfvermerke der adversarialen Prüfung:**

- *ergaenzung* (begruendung): Keinen Preisschutz andeuten, den der jeweils laufende Stand nicht führt. Im regulären Stand A0 gilt S13 „PRICE STANDS“ weiter (Kanon §2 VERBINDLICH ab .282, ENT-376). Gegenstandslos ist er nur im Experimentstand (ENT-429). — *Grund:* register.json HANDEL-11, entscheidung.hinweis: „Im regulären Stand A0 851f6278 besteht der Preiswächter unverändert.“

<sub>Belege: register.json HANDEL-11 (entscheidung abgelehnt, ENT-429)</sub>

## HANDEL-12 – Bedingte Formulierungen im Handel machen ein klares Geschäft unverbindlich (COND-01/FIN-UNV)

*Register:* teilweise · Entscheidung: beschlossen (Nutzer (Nutzerentscheidungen E1–E6 nach dem GPT-Gegenreview, 11.12.2026); ENT-435 (E1 C); beschlossen, nicht implementiert. Umgesetzt im User29-Patch (Experiment .288, 13.12.2026), keine Produktübernahme.) · Rest: Übernahme in einen regulären Stand (nicht beschlossen); unabhängige Abnahme (GPT-Diffreview) und natürliche Prüfung stehen aus. Vorheriger Rest: …  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI · *Phase-1-Ideen:* UX-72

Die Einstufung als verbindlich oder bedingt liest die Engine. Die UI zeigt das heute schon ehrlich: Bedingte Angebote sind im Handelspanel nicht wählbar und tragen den Bedingungstext oder „Kein verbindliches Gebot“ (src/ui_trade.js:135). Die neue Bühne muss das beibehalten: Bedingung als Text, kein Annehmen-Knopf.

**Prüfvermerke der adversarialen Prüfung:**

- *ergaenzung* (belege): src/ui_trade.js:135 (nur Händlergebote, o.bid); für Verkaufsangebote: src/trade_input.js selectableLine (terms ≠ firm ist nicht wählbar) und src/v4/items.js offerCard („NOT BINDING … conditional … cannot be bought yet“) — *Grund:* Zeile 135 greift nur bei o.bid. Bedingte Verkaufsangebote werden über selectableLine und offerCard gesperrt und beschriftet.

<sub>Belege: register.json HANDEL-12 (entscheidung ENT-435, rest); Engine .289 src/ui_trade.js:135</sub>

## HANDEL-13 – Stückwaren: Stückpreis ohne Vorratsgrenze statt Vorrat 1

*Register:* nicht umgesetzt · Entscheidung: beschlossen (Nutzer (Nutzerentscheidungen E1–E6 nach dem GPT-Gegenreview, 11.12.2026); ENT-438 (E4 B); beschlossen, nicht implementiert.) · Rest: Variante: qty 1 ohne verknüpftes Objekt ist ein Stückpreis ohne Vorratsgrenze.  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI · *Phase-1-Ideen:* UX-72

Engine-Lesart von qty. Folge für die UI: Der Mengenregler bezieht seine Obergrenze aus den Angebotszeilen der Engine und darf sie nicht selbst auf 1 festlegen; „nicht bindend: Stückpreis nur genannt“ (Mockup d4) passt dazu.

<sub>Belege: register.json HANDEL-13 (entscheidung ENT-438, rest); Engine .289 src/ui_trade.js numberField(maximum) Zeile 15</sub>

## HANDEL-14 – Listenpreis gewöhnlicher F-Ausrüstung ersetzt den erzählten Preis

*Register:* nicht umgesetzt · Entscheidung: beschlossen (Nutzer (Nutzerentscheidungen E1–E6 nach dem GPT-Gegenreview, 11.12.2026); ENT-439 (E5 B); beschlossen, nicht implementiert.) · Rest: Frage: Bleibt der Enginepreis gewöhnlicher F-Ausrüstung bindend, wenn der Händler einen anderen Preis nennt?  
*Kategorie:* **gewinnt an Bedeutung** · *UI-Bezug:* stark · *GPT/Phase 1:* neue Studie nötig · *Phase-1-Ideen:* UX-72

ENT-439 (E5 B) macht den Listenpreis zur Orientierung, die Mechanik ist nicht gebaut. Der Kanon §2 nennt dagegen noch einen bindenden Enginepreis; diese Spannung muss vor einer Übernahme geklärt werden. Die Bedeutung für die UI steigt: Eine Orientierung, die der Spieler nirgends sieht, orientiert nicht. Die Handelsbühne bräuchte neben „er verlangt Y“ einen „üblich etwa X“-Hinweis. Ob der Listenpreis Spielerwissen ist, muss die Engine festlegen (FP-01), sonst zeigt die UI verborgenes Wissen. Deshalb eine neue Studie.

**Neues Bedienkonzept:** Positionszeile mit genanntem Preis und daneben einem gedämpften Richtwert („Gildenrichtwert ~15 gold“), nur wenn die Engine den Richtwert als öffentliches Wissen ausweist.

**Im Prototyp:** Der Händler verlangt 18 gold für ein gewöhnliches Kurzschwert. Die Zeile zeigt „üblich ~15 gold“; der Spieler entscheidet, ob er verhandelt.

**Architektur:** Der Richtwert stammt aus Engine-Daten mit Wissenskennzeichnung; die Anzeige ändert nie die Buchung.

**Prüfvermerke der adversarialen Prüfung:**

- *faktisch_falsch* (neues_bedienkonzept / prototyp_situation): Beträge in gold. Dazu ein neutrales Label wie „Listenpreis (Orientierung)“, und zwar nur, wenn die Engine den Wert als Spielerwissen ausweist. — *Grund:* ENT-417 (nur Gold) und src/economy.js:6. Das Label „Gildenrichtwert“ steht weder in ENT-439 noch im Kanon. ENT-439 spricht von „Listenpreis … ist Orientierung“.
- [im Text korrigiert] *fragwuerdig* (phase1_ux): ["UX-72"] — *Grund:* UX-71 vergleicht Kampfwerte mit dem Angelegten, nicht Preise mit einem Listenpreis. Einen Richtwert-Baustein hat Phase 1 nicht, deshalb bleibt die Einstufung als neue Studie berechtigt.
- [im Text korrigiert] *Währung* (neues_bedienkonzept): Beträge in Silber oder Kupfer auf Gold vereinheitlicht. — *Grund:* ENT-417, nur Gold, keine Stückelung.
- [im Text korrigiert] *Währung* (prototyp_situation): Beträge in Silber oder Kupfer auf Gold vereinheitlicht. — *Grund:* ENT-417, nur Gold, keine Stückelung.

<sub>Belege: register.json HANDEL-14 (entscheidung ENT-439, rest-Frage); 02_DESIGN_KANON.md §2; GPT-Review FP-01</sub>

## HANDEL-15 – Anzahlungen auf Bestellungen

*Register:* nicht umgesetzt · Entscheidung: zurückgestellt (Nutzer (Auftrag „Gezielter Abschlusskorrekturpatch N9 vor persönlichem Usertest“, 11.12.2026); ENT-441: nicht Teil der Abschlusskorrektur N9.) · Rest: Frage: Soll eine Anzahlung auf eine Bestellung buchbar sein?  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI

Buchungsfrage. Würde sie bejaht, bräuchte die UI eine Liste offener Bestellungen mit geleisteter Anzahlung (siehe fehlende Idee „Offene Bestellungen“).

<sub>Belege: register.json HANDEL-15 (rest), ENT-441</sub>

## HANDEL-16 – Handelsbuchung: Lohn neben einem Verkauf (WAGE-01) und Annahme eines schon bezahlten Angebots (OFFER-PAID)

*Register:* nicht umgesetzt · Entscheidung: zurückgestellt (Nutzer (Auftrag „Gezielter Abschlusskorrekturpatch N9 vor persönlichem Usertest“, 11.12.2026); ENT-441: nicht Teil der Abschlusskorrektur N9.) · Rest: WAGE-01: `coinRefusal` vergleicht die Beträge nicht. OFFER-PAID: `offer.accept` ohne Prüfung „schon bezahlt“.  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI

Buchungsfehler in der Engine. Ein Kassenbuch bzw. Handelsverlauf in der neuen UI würde solche Doppel- oder Fehlbuchungen für Spieler und Tester sichtbar machen; korrigieren muss sie die Engine.

<sub>Belege: register.json HANDEL-16 (rest WAGE-01, OFFER-PAID), ENT-441</sub>

## HANDEL-17 – Verfall von Zahlungs- und Quittungskarten bei Bestätigung mit Worten

*Register:* nicht umgesetzt · Entscheidung: zurückgestellt (Nutzer (Auftrag „Gezielter Abschlusskorrekturpatch N9 vor persönlichem Usertest“, 11.12.2026); ENT-441: nicht Teil der Abschlusskorrektur N9.) · Rest: Karten verfallen, wenn der Spieler mit Worten statt über die Karte bestätigt; die Quittungskarte zeigt keinen Betrag.  
*Kategorie:* **wird einfacher** · *UI-Bezug:* stark · *GPT/Phase 1:* neue Studie nötig · *Phase-1-Ideen:* UX-13, UX-72

Der Verfall selbst ist Engine-Regel und bleibt: Laut src/v4/native_pay.js:53-59 verfällt eine Karte mit der nächsten Handlung (Zeile 58, d.turn !== s.turn, „lapsed with his next action“) und bei Ortswechsel. Das Hub-Modell zeigt Karten nur in diesem Zug und an diesem Ort (src/ui/model/panes.js:73-84). Das Problem entsteht durch Platzierung: Die Karte steht in der Statuszeile (hub.js:44-58) bzw. als Systemzeile mit „send on its own: #pay id“ (display.js:247-260), der Spieler übersieht sie und antwortet in Worten. Eine neue UI kann die Karte direkt im Erzählfluss bzw. auf der Hauptbühne zeigen, mit dem Hinweis „verfällt mit deiner nächsten Handlung“, und das Eingabefeld markieren, solange eine Karte offen ist. Ob eine wörtliche Zustimmung die Karte bestätigen soll, ist eine Engine-Entscheidung; die UI darf Wortantworten nicht selbst umdeuten. Zum Betrag: Im Stand .289 zeigen hub.js:50 (amountText) und display.js:258 („RECEIPT CARD — NOT BOOKED: ${d.amount_gold} gold“) einen Betrag. Ob der Rest veraltet ist oder einen anderen Pfad meint, muss geprüft werden.

**Neues Bedienkonzept:** Offene Zahlungs- oder Quittungskarte als hervorgehobene Zeile direkt über dem Eingabefeld: Betrag, Gegenpartei, „Bestätigen“, Ablaufhinweis. Das Eingabefeld trägt einen Hinweis „Offene Karte – Bestätigen oder Ablehnen?“.

**Im Prototyp:** Der Händler fordert 40 gold. Der Spieler tippt „ok, deal“. Vor dem Senden weist die UI auf die offene Karte hin; sendet er trotzdem, verfällt die Karte nach Engine-Regel und die Quittung zeigt „verfallen“.

**Alte Einschränkung:** Karte als Zweiklick in der Statuszeile (hub.js:44-58) bzw. als Systemzeile mit #pay (display.js:247-260); in ST leicht überlesbar.

**Architektur:** Keine UI-Logik, die Worte in Bestätigungen umwandelt (keine zweite Mechanik). Die UI verbessert nur Sichtbarkeit und Platzierung.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *faktisch_falsch* (prototyp_situation): Der Händler fordert 40 gold. — *Grund:* ENT-417, src/economy.js:6. Die Engine-Karte selbst zeigt „… gold“ (src/display.js, paymentCardLines).
- [im Text korrigiert] *fragwuerdig* (phase1_ux): ["UX-13","UX-72"] — *Grund:* UX-90 ist die Phasenanzeige (Engine ✓ · Erzählung ◐ · Welt nachtragen ○) für Wartezeiten. Mit Sichtbarkeit oder Verfall einer Zahlungskarte hat sie nichts zu tun.
- *ergaenzung* (begruendung): Ergänzung: Für die Registrierungskarte gibt es im Experimentstand schon einen Präzedenzfall. REG-01 lässt „eigene Zahlworte bei offener Registrierungskarte“ gelten (ENT-428, HANDEL-10 besitzstand). Der Restfall betrifft Kauf-, Zahlungs- und Quittungskarten. — *Grund:* register.json ENT-428 („Nachkorrektur REG-01 (N3 a8fe547c): eigene Zahlworte bei offener Registrierungskarte“).

<sub>Belege: register.json HANDEL-17 (rest), ENT-441, ENT-425; Engine .289 src/v4/native_pay.js:53-59, src/ui/model/panes.js:73-84, src/ui/view/hub.js:44-58, src/display.js:247-260</sub>

## HANDEL-18 – Deterministische bezahlte Heilung (einmalig 30 % MaxHP je Leistung)

*Register:* teilweise · Entscheidung: beschlossen (Nutzer (Auftrag „Avereth – Fachplan großer User29-Verbesserungspatch“, 12.12.2026) – E3 = B, ENT-450; Beschlossen als Planungsrichtung des User29-Patches (P11), keine Implementierungsfreigabe. Umgesetzt im User29-Patch (Experiment .288, 13.12.2026), keine Produktübernahme.) · Rest: Übernahme in einen regulären Stand (nicht beschlossen); unabhängige Abnahme …  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* mittel · *GPT/Phase 1:* außerhalb UI

Die Heilung ist eine Engine-Buchung (ENT-450). Für die UI gewinnt der Eintrag an Bedeutung: Bezahlte Leistungen werden zu einem Zustand (state.services mit Ansprüchen und lastingClaim, state.lodging; src/v4/domain.js:281-310, service.granted, service.fulfilled). Ein Charakter- oder Inventarbuch kann „bezahlt, noch offen“ und „erfüllt: +30 % MaxHP“ anzeigen, ohne die Erzählung zu fragen.

**Neues Bedienkonzept:** Abschnitt „Bezahlte Leistungen“ im Charakterbuch: Anspruch, Anbieter, Zustand (offen, erfüllt); HP-Änderung als Quittungszeile.

**Architektur:** Reiner Leser auf state.services und state.lodging.

<sub>Belege: register.json HANDEL-18 (entscheidung ENT-450, rest); Engine .289 src/v4/domain.js:281-310</sub>

## QUEST-01 – Neue Abenteuer- und Questfamilien (Aufklärung, Schutz, Rettung, Beschaffung/Bergung, organische Abenteuer)

*Register:* teilweise · Entscheidung: beschlossen (Nutzer (Forschung D, 30.11.2026); N1/N2/N4/N13: Zielbausteine und neue Familien gestaffelt; kein Implementierungsauftrag) · Rest: Phase 1 FIND (Suche, D1b); Phase 2 BRING/HANDOVER/DEFEAT_ONE (Rettung, Eskorte, Lieferung, Einzelziel), Folgeaufträge und Tatenbuch; Phase 3 GUARD/LEARN und gewaltfreie Lösungen; weitere Belohnungen mit E (N11).  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* mittel · *GPT/Phase 1:* außerhalb UI · *Phase-1-Ideen:* UX-73

Neue Familien sind Engine-Inhalt. Für die neue UI wichtig: Die Auftragsdarstellung muss ein generischer Renderer für Zielbausteine sein. Heute erzeugt questsModel (src/ui/model/panes.js:31-68) Zielzeilen, ein Häkchen nur aus dem Engine-Zielzustand, Teilstufe, readyText, turnIn und „Zum Ziel“. Weitgehend generisch, aber mit kleinen Lücken. questsModel beschriftet nur REACH („Aufsuchen“) und RECOVER („Bergen“). Andere Bausteine zeigen ihren rohen Code (`${o.block}: …`). Die Hinweislogik note() kennt nur RECOVER und REACH. „eines von“-Alternativen (QUEST-09) bildet das Modell nicht ab. Bedingungen müssen vor der Annahme sichtbar sein.

**Architektur:** Je Zielbaustein nur Bezeichnung und Zustand aus der Engine; keine Fortschrittsberechnung in der UI.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *fragwuerdig* (begruendung): Weitgehend generisch, aber mit kleinen Lücken. questsModel beschriftet nur REACH („Aufsuchen“) und RECOVER („Bergen“). Andere Bausteine zeigen ihren rohen Code (`${o.block}: …`). Die Hinweislogik note() kennt nur RECOVER und REACH. „eines von“-Alternativen (QUEST-09) bildet das Modell nicht ab. — *Grund:* src/ui/model/panes.js:31-67 (goals-Abbildung und note()).

<sub>Belege: register.json QUEST-01 (rest Phase 1–3); Engine .289 src/ui/model/panes.js:31-68</sub>

## QUEST-02 – Delivery/Escort-Angebote gezielt reaktivieren

*Register:* teilweise · Entscheidung: beschlossen (Nutzer (Forschung D, 30.11.2026); N8-B: Rückkehr als neue Bausteine, Phase 2; kein Implementierungsauftrag) · Rest: HANDOVER: Empfänger-ID, Gildenfracht mit Provenienz, autorisierte Übergabe als Quittung; BRING: Personen-ID, freiwillige/legitim gebuchte Mitreise und tatsächliche Ankunft. Keine Altprofil-Reaktivierung. Engine-Unmöglichkeit bei nicht mehr …  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI

Mechanik der Phase 2. Prototyp-Hinweis: Mockup d4 zeigt „Escort to the Watchtower“, obwohl Delivery und Escort ruhen (Kanon §6) und die Rückkehr erst als Phase-2-Baustein beschlossen ist. Die Mockdaten sind zu korrigieren (GPT FP-05: Mockdaten sind kein Nachweis).

<sub>Belege: register.json QUEST-02 (entscheidung N8-B); 02_DESIGN_KANON.md §6; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md Mockup d4; GPT-Review FP-05</sub>

## QUEST-03 – Überlappende Jagden und Spezialziele ohne Doppelcredit

*Register:* nicht umgesetzt · Entscheidung: beschlossen (Nutzer (Forschung D, 30.11.2026); N7-B: spezifisch vor allgemein in Phase 2; kein Implementierungsauftrag) · Rest: Einzelziel und Populationsjagd parallel, jeder Kill nur einmal. Nur zuvor tatsächlich anrechenbare Einzelziele aus der allgemeinen Zählmenge entfernen (Alter/Level/Population/Zeit/Mitwirkung); Annahme, Tod und Ende in Ereignisreihenfolge, …  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI

Zählregeln der Engine. Die UI sollte bei parallelen Aufträgen zeigen, welchem Vertrag ein Kill angerechnet wurde, aber nur, wenn die Engine diese Zuordnung liefert.

<sub>Belege: register.json QUEST-03 (rest)</sub>

## QUEST-04 – Dungeonvielfalt (Varianten, seltene Ereignisse, Resetvarianten)

*Register:* teilweise · Entscheidung: vorgeschlagen (Roadmap) · Rest: Varianten, Hort-Abschnitt, natürliche Ebenen-/Bossbelege E-D1/D2/D3: zusätzliche anspruchsvollere obere F-/E-Etagen mit verteilten Begegnungen und optionalem artgerechtem Gefolge in PROG-11; bestehende Etagenprofile unverändert. Andere Varianten und Hort eigene offene Themen.  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI

Inhalt und Mechanik. Für die UI gilt: Die schematische Dungeonkarte (Masterplan F8) zeigt Varianten und seltene Ereignisse erst, wenn sie erlebt wurden, nie vorab.

<sub>Belege: register.json QUEST-04 (rest); Masterplan F8</sub>

## QUEST-05 – Boardzusammensetzung, Qualitätsfilter, Folgetag

*Register:* teilweise · Entscheidung: beschlossen (Nutzer (Forschung D, 30.11.2026); N1-B: ein variabler Platz als Einführungsregel; kein Implementierungsauftrag) · Rest: Tageswechsel und Folgetag; Startbrettlänge in der natürlichen Abnahme beobachten.  
*Kategorie:* **nicht UI-relevant** · *UI-Bezug:* keiner · *GPT/Phase 1:* außerhalb UI

Generatorregeln für das Brett; keine Bedienfrage.

<sub>Belege: register.json QUEST-05</sub>

## QUEST-06 – Board bei Ankunft erzeugen; Gerüchte als Auftragsinspiration

*Register:* teilweise · Entscheidung: beschlossen (Nutzer (Auftrag .287 nach User26-Review und GPT-Gegenreview GPT-U26-01–04, 07.12.2026; GPT-Restreview GPT-287-01); Tagesbrett beim gewährten Weg zur Gildenhalle vor der Ankunftserzählung, als Weltbestand ohne Wissen und ohne Annahme; wo Ziel oder Tag vorher nicht feststehen, vor der nächsten Erzählung in der Halle nach der bestätigten Ankunft (GPT-287-01). …  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* mittel · *GPT/Phase 1:* außerhalb UI · *Phase-1-Ideen:* UX-73, UX-90, UX-91

Die Erzeugung ist Engine (ENT-406). Für die neue UI ist der Eintrag eine harte Leitplanke: Das Tagesbrett existiert im Zustand „als Weltbestand ohne Wissen“, bevor der Spieler es liest. Eine Pinnwand oder Ortsansicht darf ungelesene Aushänge nie rendern, auch nicht als Anzahl oder Platzhalter (FP-01: Projektion ist kein Spielerwissen). „Lesen macht bekannt“ ist der einzige Freigabeweg. Die serielle Erzeugung verursacht Wartezeit; die Phasenanzeige (UX-90, UX-91) macht sie sichtbar, ohne Pflichtwartezeit (FP-07). Es gibt keinen Widerspruch. E6 Zeile 6 beschreibt das Risiko des typisierten Zugs board.read, eines Spielzugs, nicht das Öffnen eines Panels. Leitregel §4 Regel 4 deckt das Öffnen bereits ab. Seit ENT-406 entsteht das Brett meist schon beim gewährten Weg zur Halle, die E6-Notiz ist also nur veraltet. Gleiches gilt für den Hinweis bei HANDEL-02.

**Architektur:** Filter in der UI-Projektion: nur Aushänge mit q.shown (src/v4/domain.js:505-510).

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *fragwuerdig* (begruendung / belege (Masterplan E6)): Es gibt keinen Widerspruch. E6 Zeile 6 beschreibt das Risiko des typisierten Zugs board.read, eines Spielzugs, nicht das Öffnen eines Panels. Leitregel §4 Regel 4 deckt das Öffnen bereits ab. Seit ENT-406 entsteht das Brett meist schon beim gewährten Weg zur Halle, die E6-Notiz ist also nur veraltet. Gleiches gilt für den Hinweis bei HANDEL-02. — *Grund:* Masterplan §8.2 E6 Zeile 1/3: „Brett lesen … board.read“. §4 Leitregel 4: „Öffnen, Lesen, Wählen und Abbrechen ändern nie das Spiel und lösen nie einen Aufruf aus.“ Kanon §6 und ENT-406 regeln das Brett bei Ankunft.

<sub>Belege: register.json QUEST-06 (entscheidung ENT-406, „Lesen macht bekannt“); GPT-Review FP-01, FP-07; Masterplan E6, §4; Engine .289 src/v4/domain.js:505-510</sub>

## QUEST-07 – Dungeon-Cull-Credit mit Ortsbezug

*Register:* umgesetzt · Entscheidung: beschlossen (Nutzer; Patch 8.3) · Rest: –  
*Kategorie:* **nicht UI-relevant** · *UI-Bezug:* keiner · *GPT/Phase 1:* außerhalb UI

Umgesetzte Anrechnungsregel; die UI zeigt nur den Fortschritt aus der Engine.

<sub>Belege: register.json QUEST-07</sub>

## QUEST-08 – Gildenboard-Grundsystem (Erfüllbarkeit, Fortschritt, READY/Abgabe, keine Trophäen, Tagesboard)

*Register:* umgesetzt · Entscheidung: beschlossen (Nutzer) · Rest: –  
*Kategorie:* **gewinnt an Bedeutung** · *UI-Bezug:* kern · *GPT/Phase 1:* im GPT-Review/Phase 1 schon enthalten · *Phase-1-Ideen:* UX-73, UX-65, UX-05

Umgesetzt; alle Daten liegen in der Engine. Heute verteilen sie sich auf das Brett als Nachrichtenrendering (src/hud.js:68-83, mit Annehmen-Knopf und „quest level“) und den Aufträge-Tab im Hub (questsModel, src/ui/model/panes.js:31-68: Zielzeilen, Häkchen, Teilstufe, readyText, turnIn, „Zum Ziel“, D4-Hinweise „verloren bei … ein Fund anderswo zählt auch“). In der neuen UI wird daraus ein zentrales Bedienfeld: Gildenbrett als Pinnwand-Bühne (UX-73), Aufträge im Chronikbuch, READY als Hinweisglocke (UX-05) und Gildenfortschritt (UX-65). Abweichungen der Phase-1-Entwürfe vom Register: (1) d4 zeigt einen Aushang „D Something in Glimmerdeep, Rang D, über deinem Rang“. Das Brett gilt je Rang (Kanon §6), outdoor_boards gibt es nur für Novice und Proven (content/rules.json guild), D+ ist zurückgestellt (PROG-02). UX-73 „über dem eigenen Rang gedimmt“ passt daher nicht. (2) v2 „Ebene 1 räumen (2 von 3 Abschnitten bekannt)“ verrät die Ebenenlänge (Masterplan E9 Punkt 6). (3) Lohn 60 gold in v2 gegenüber 130 gold in d4 (FP-05). (4) „Punkt streichen. „frisch bis Tag 11“ steht in Mockup d4 am Inventarstück „Dock-Bear Pelt“, nicht an einem Aushang. Die Angabe ist durch das Engine-Feld fresh_until gedeckt (Phase-1-Bericht, A-Tabelle: „fresh_until … src/ui/model/panes.js:127“).. Keine Trophäen (Kanon §10) heißt: keine Beweistrophäen-Slots in der Abgabe.

**Neues Bedienkonzept:** Pinnwand mit gelesenen Aushängen (Lesestempel, Bedingungen und Lohn sichtbar); angeheftete Aufträge als Kapitel im Chronikbuch mit Zielzeilen aus dem Engine-Zielzustand. READY erscheint als Glocke und als Markierung am Schalter; die Abgabe ist eine Schalteraktion mit Vorschau „voll“ oder „Teilstufe“.

**Im Prototyp:** Ankunft in der Gildenhalle, das Brett wurde in der Erzählung gelesen. Die Pinnwand zeigt vier Aushänge „gelesen heute“. Anheften ist eine typisierte Annahme mit sichtbaren Bedingungen. Nach der Jagd zeigt die Glocke „Auftrag bereit – Abgabe am Schalter“.

**Alte Einschränkung:** Brett nur in der Antwortnachricht (hud.js:68-83); ein offenes Pane (hub.js:1-5); Zielbreite 760 px (F11).

**Architektur:** Reiner Leser; Annahme und Abgabe als typisierte Engine-Aktionen; keine Erfüllbarkeitsrechnung und keine Rangfilter-Logik in der UI.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *faktisch_falsch* (begruendung (Abweichung 4)): Punkt streichen. „frisch bis Tag 11“ steht in Mockup d4 am Inventarstück „Dock-Bear Pelt“, nicht an einem Aushang. Die Angabe ist durch das Engine-Feld fresh_until gedeckt (Phase-1-Bericht, A-Tabelle: „fresh_until … src/ui/model/panes.js:127“). — *Grund:* In recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE/mockups/d4_handel_gildenbrett.html:53 steht der Text nur in der Inventarzeile. Kein Aushang in d4 oder v2 trägt eine Frischeangabe.

<sub>Belege: register.json QUEST-08; 02_DESIGN_KANON.md §6, §10; content/rules.json guild.outdoor_boards, supported_ranks; Engine .289 src/hud.js:68-83, src/ui/model/panes.js:31-68; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md UX-05, UX-65, UX-73, Mockups d4 und v2; Masterplan E9; GPT-Review FP-05</sub>

## QUEST-09 – Höhere Aufträge: Pflicht-/optionale/alternative Meilensteine, alternative Lösungswege

*Register:* teilweise · Entscheidung: beschlossen (Nutzer (Forschung D, 30.11.2026); N2/N3/N4/N7/N13: feste Zielbedingungen statt Schrittketten; kein Implementierungsauftrag) · Rest: FIND (Phase 1, D1b); BRING/HANDOVER/DEFEAT_ONE Phase 2; GUARD/LEARN und spezifische gewaltfreie Ergebnisse Phase 3; alternative Vollbedingungen; begrenzte Gegenstandsbelohnungen (QUEST-13/QUEST-01).  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* mittel · *GPT/Phase 1:* außerhalb UI · *Phase-1-Ideen:* UX-73

Mechanik. Der Zielrenderer muss aber Pflicht-, optionale und alternative Bedingungen („eines von“) unterscheiden können, ohne eine Schrittkette vorzutäuschen (Entscheidung: feste Zielbedingungen statt Schrittketten). Häkchen nur aus der Engine.

<sub>Belege: register.json QUEST-09 (entscheidung, rest)</sub>

## QUEST-10 – Board mit Weltbezug: kausale Folgeaufträge, regionale Identität

*Register:* nicht umgesetzt · Entscheidung: beschlossen (Nutzer (Forschung D, 30.11.2026); N10-B: örtliche Anliegen als optionale Folgeaufträge; kein Implementierungsauftrag) · Rest: ID-gebundene kurze lokale Anliegen aus belegtem Wissen der zuständigen Gilde (auch glaubwürdig weitergegebene öffentliche Gerüchte) als optionale Eingabe für höchstens einen Folgeauftrag je Board; regionale Identität …  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* mittel · *GPT/Phase 1:* außerhalb UI · *Phase-1-Ideen:* UX-122, UX-73

Mechanik. Eine Gerüchtewand (UX-122) und eine Pinnwand mit regionalem Erscheinungsbild machen Folgeaufträge sichtbar. Ein Herkunftshinweis („weil das Rudel am Nordtor gemeldet wurde“) ist nur zulässig, wenn er aus ID-gebundenem, belegtem Gildenwissen stammt.

<sub>Belege: register.json QUEST-10 (rest); UX-122</sub>

## QUEST-11 – Living-Dungeon-Grundstruktur (System-Dungeon, Gate, Ebenen, Rangwarnung, sichere Rückwege)

*Register:* umgesetzt · Entscheidung: beschlossen (Nutzer (User21/.277, 30.11.2026); R2-04; umgesetzt in .277 (technisch abgenommen; GPT-Diffreview ausstehend)) · Rest: –  
*Kategorie:* **gewinnt an Bedeutung** · *UI-Bezug:* stark · *GPT/Phase 1:* im GPT-Review/Phase 1 schon enthalten · *Phase-1-Ideen:* UX-40, UX-47

Umgesetzt. Heute erscheint das Tor als einmalige System-Karte in der Ankunftsantwort (src/display.js:345, Patch 8.1), die Dungeonkarte nur als Hub-Tab „Karte“ (Masterplan E9). In einer dynamischen Hauptbühne mit Hintergrundbildern und Musik ist das Tor ein natürlicher eigener Bühnenzustand: Eintrittsgruppe, Tor offen oder voll, Gebühr, Rangwarnung, Hinweis auf den Return Stone (Kanon §7). Dazu kommt eine schematische Ebenenkarte (Masterplan F8, UX-47 mit Räumungen). Die Mechanik bleibt unverändert: keine Seitenkammern (Kanon §7), keine Ebenenlänge und keine unbetretenen Abschnitte zeigen (Mockup v2 zeigt fälschlich „2 von 3 Abschnitten“).

**Neues Bedienkonzept:** Torbühne mit Bild und Ambiente; Infotafel aus Engine-Daten; Aktionen „Eintreten“ und „Umkehren“; im Dungeon eine schematische Karte nur mit betretenen Abschnitten und Räumungsmarken; „Sicherer Rückweg“ als sichtbare Aktion, wo die Engine ihn anbietet.

**Im Prototyp:** Ein Spieler auf Stufe F steht vor einem E-Tor. Die Bühne zeigt eine deutliche Rangwarnung, die Gebühr und „Return Stone im Gepäck: ja/nein“. Nach dem Eintreten wechseln Bild und Musik; die Karte zeigt nur Abschnitt 1.

**Alte Einschränkung:** Die Torkarte erscheint bei Ankunft (src/display.js:345) und erneut beim Torblick, also wenn eine Handlung das Tor nennt (src/v4/commands.js, Handler activity: „looking over a Living Dungeon's gate shows its System card“). Sie bleibt dabei eine Systemzeile in der Antwort.; Dungeonkarte nur als Hub-Tab (Masterplan E9), ein Pane gleichzeitig.

**Architektur:** Leser auf Dungeon- und Torzustand; Eintritt und Rückweg als typisierte Aktionen; Bild- und Musikwahl nach Ortsart, ohne Inhaltsspoiler.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *fragwuerdig* (begruendung / alte_einschraenkung): Die Torkarte erscheint bei Ankunft (src/display.js:345) und erneut beim Torblick, also wenn eine Handlung das Tor nennt (src/v4/commands.js, Handler activity: „looking over a Living Dungeon's gate shows its System card“). Sie bleibt dabei eine Systemzeile in der Antwort. — *Grund:* Engine .289 commands.js activity. Der Besitzstand von QUEST-11 nennt „Torkarte, Torblick“ ausdrücklich.

<sub>Belege: register.json QUEST-11 (entscheidung R2-04, .277); 02_DESIGN_KANON.md §7; Engine .289 src/display.js:345; Masterplan F8, E9; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md UX-40, UX-47, Mockup v2</sub>

## QUEST-12 – Persönliche Vorhaben: ausdrücklich gesetzte Ziele ohne Privatquest

*Register:* nicht umgesetzt · Entscheidung: beschlossen (Nutzer (Forschung D, 30.11.2026); N5; Zielrichtung, keine Implementierungsfreigabe) · Rest: Optional ein selbst gewähltes Ziel auf vorhandenen IDs/Mechanik, als Orientierung und ggf. Tatenbuch; Erkenntnis oder erreichte Lage ist Abschluss ohne Gildenabgabe.  
*Kategorie:* **wird einfacher** · *UI-Bezug:* stark · *GPT/Phase 1:* neue Studie nötig · *Phase-1-Ideen:* UX-40

„Ausdrücklich gesetzt“ (ENT-77: nur ausdrücklich, nicht aus dem Extraktor oder einem beiläufigen Wunsch) ist mit grafischer Oberfläche viel leichter als im Text: Der Spieler markiert im Atlas einen Ort oder im Personenbuch eine Person mit „Als Vorhaben merken“. Das Ziel hängt dann an einer vorhandenen ID, wie der Rest verlangt. Die Engine hat mit src/v4/intents.js schon eine Basis für Orts- und Suchziele aus seinen Befehlen (GO, intent.set, intent.drop); der Extraktor erzeugt dafür kein Delta. Mockup d3 („Einen besseren Stab finden“) ist ein freies Textziel ohne ID und passt weder zum Rest noch zu intents.js. Das Journal (UI-I2) verweist auf diesen Eintrag. Eine neue Studie ist nötig, weil Phase 1 keinen eigenen UX-Baustein dafür hat.

**Neues Bedienkonzept:** Kontextaktion „Als Vorhaben merken“ an Atlasorten, Personen und bekannten Gegenständen; Liste der Vorhaben im Chronikbuch mit „erreicht“ aus Engine-Zustand; Entfernen per Klick (intent.drop).

**Im Prototyp:** Der Spieler hat vom Turm im Norden gehört. Im Atlas klickt er den Turm an und wählt „Als Vorhaben merken“. Die Chronik zeigt „Vorhaben: den Turm erreichen“; bei Ankunft markiert die Engine es als erreicht, ohne Gildenabgabe.

**Alte Einschränkung:** Journal, Laufbahn und Aufträge nur als Textpanels per #journal und #quests (Phase 1 A.2); Ziele nur per Befehl.

**Architektur:** Auf intents.js aufbauen; kein Freitextziel ohne ID; der Abschluss kommt aus Engine-Zustand, nie aus Extraktor-Vermutung.

**Prüfvermerke der adversarialen Prüfung:**

- *faktisch_falsch* (begruendung (d3/intents.js) und architektur_hinweis): d3 zeigt unter „Absichten“ die bestehenden Engine-Ziele aus intents.js, nicht ein QUEST-12-Vorhaben. intent.set nimmt ausdrücklich auch Ziele ohne Ort an („a name the record does not know stays the goal's words: his goal makes no place“, src/v4/commands.js ca. 1770–1783). Dazu kommen Suchziele (seek) aus Patch 5. Die ID-Pflicht gilt für das künftige Vorhaben nach QUEST-12 und ENT-77. Bestehende Absichten muss die UI dagegen so anzeigen, wie die Engine sie führt. Personen und Gegenstände als Ziel kennt intents.js nicht (nur place oder seek); dafür braucht es eine Engine-Erweiterung. — *Grund:* src/v4/intents.js:1-9 und der Handler intent.set in src/v4/commands.js widersprechen der Aussage „passt nicht zu intents.js“. Das Konzept „Als Vorhaben merken“ an Personen und Gegenständen hat in intents.js keine Grundlage.
- [im Text korrigiert] *fragwuerdig* (kategorie / nebenkategorien / phase1_ux): nebenkategorien um ausserhalb_ui ergänzen; phase1_ux nur UX-40 — *Grund:* Das Vorhaben ist „nicht umgesetzt“. Die Bedingung lautet „Später in Phase 3, nach Bewährung der Zielbausteine“, die Entscheidung „keine Implementierungsfreigabe“. Abschluss durch „Erkenntnis oder erreichte Lage“ und Ziele an Personen oder Dingen brauchen Engine-Mechanik. UX-123 („Was bisher geschah“, Rückblick beim Laden) deckt das Setzen eines Vorhabens nicht ab.

<sub>Belege: register.json QUEST-12 (rest), ENT-77, UI-I2; Engine .289 src/v4/intents.js; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md Mockup d3</sub>

## QUEST-13 – Vordefinierter Teilerfolg, Fehlschlag und Gildenbeförderung

*Register:* umgesetzt · Entscheidung: beschlossen (Nutzer (Forschung D, 30.11.2026); N3/N12/N14; Zielrichtung, keine Implementierungsfreigabe) · Rest: –  
*Kategorie:* **unverändert relevant** · *UI-Bezug:* stark · *GPT/Phase 1:* im GPT-Review/Phase 1 schon enthalten · *Phase-1-Ideen:* UX-65, UX-73

Umgesetzt (Kanon §6: Vertrag v2 mit REACH und RECOVER, Teilstufe T1 mit 50 %, Beförderung nur bei vollem Ergebnis; promotion mit promotion_contracts 5 in src/v4/guild.js:2292). questsModel zeigt Teilstufe und readyText schon heute. Die Mechanik bleibt; die neue UI kann die Folge einer Abgabe klarer machen. Eine Abgabevorschau (Masterplan E6) als Entwurf zeigt „volles Ergebnis: Lohn X, zählt für Beförderung“ bzw. „Teilstufe: 50 %, zählt nicht für Beförderung“. Abgegeben wird erst per Klick, ohne Pflichtwartezeit (FP-07). Die Beförderung verdient einen eigenen Moment (UX-65), getrennt vom Machtrang.

**Neues Bedienkonzept:** Abgabedialog am Schalter: Ergebnisstufe, Lohn, Beförderungszähler „3 von 5 vollen Aufträgen“ aus der Engine.

**Im Prototyp:** Der Spieler bringt den Gegenstand, hat aber nur REACH erfüllt. Die Vorschau zeigt Teilstufe 50 % und „zählt nicht zur Beförderung“; er kann abgeben oder weiter suchen.

**Alte Einschränkung:** Folgen der Abgabe nur als Textzeile im Aufträge-Tab bei geöffnetem Pane.

**Architektur:** Vorschau nur aus Engine-Ergebnis, keine UI-Berechnung des Lohns.

<sub>Belege: register.json QUEST-13; 02_DESIGN_KANON.md §6; Engine .289 src/v4/guild.js:2292, src/ui/model/panes.js:31-68; Masterplan E6; GPT-Review FP-07; UX-65</sub>

## QUEST-14 – Questlevel einer Etagenräumung aus der Etage ableiten

*Register:* teilweise · Entscheidung: beschlossen (Nutzer (Forschung E, 30.11.2026); E-W3; Zielrichtung, keine Implementierungsfreigabe) · Rest: Questtyp je Ebene aus belegter Schwierigkeit: das Feld floors[n].reference.qtype fehlt in Inhalt und establishEvents (E2), daher derzeit immer standard.  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI

Daten und Mechanik. Für die UI nur: Das angezeigte „quest level“ am Aushang (hud.js boardView) darf über das hinaus, was der Aushang sagt, nichts über die Etagenschwierigkeit verraten.

<sub>Belege: register.json QUEST-14 (rest); Engine .289 src/hud.js:68-83</sub>

## QUEST-15 – Bergungsverträge: erzählter Fund außerhalb des Suchgebiets oder als Kopie des reservierten Gegenstands

*Register:* teilweise · Entscheidung: beschlossen (Nutzer (Auftrag „Designvereinfachungen, nutzerorientierter OpenRouter-Naturtest und experimentelle Weiterentwicklung“, 10.12.2026; D4); ENT-431 (D4, Variante C mit Nutzerpräzisierung); umgesetzt nur im Experimentstand, keine Produktübernahme. Zuvor Reviewer-Vorschlag aus dem Mechanik-Naturtest.) · Rest: Übernahme in einen regulären Stand (nicht beschlossen; …  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* mittel · *GPT/Phase 1:* außerhalb UI · *Phase-1-Ideen:* UX-70, UX-73

Mechanik; Bergungsaufträge sind auf neuen Brettern pausiert (ENT-442). Für die UI gewinnt der Eintrag an Bedeutung: Ein Inventarraster (UX-70) muss auftragsgebundene Gegenstände kennzeichnen (GPT P4: „questgebundene Beute“). Sonst sieht der Spieler nicht, ob der gefundene Gegenstand der Auftragsgegenstand ist. questsModel enthält bereits D4-Hinweise („verloren bei … ein Fund anderswo zählt auch“).

**Architektur:** Die Bindung kommt nur aus der Engine; die UI vergleicht keine Namen.

**Prüfvermerke der adversarialen Prüfung:**

- *ergaenzung* (begruendung): Die Kennzeichnung gibt es schon. inventoryModel setzt quest = !!o.for_quests?.length (src/ui/model/panes.js), der Hub zeigt das Etikett „Auftrag“ (src/ui/view/hub.js:197), und saleStock schließt gebundene Stücke vom Verkauf aus (src/trade_input.js). Die neue UI muss das beibehalten, nicht neu erfinden. — *Grund:* Engine .289, die genannten Stellen.

<sub>Belege: register.json QUEST-15 (entscheidung ENT-431, rest ENT-442); GPT-Review P4; Engine .289 src/ui/model/panes.js:31-68</sub>

## QUEST-16 – Übergabe des Auftragsgegenstands an den Schreiber am Schalter (GIVE-DESK)

*Register:* nicht umgesetzt · Entscheidung: beschlossen (Nutzer (Nutzerentscheidungen E1–E6 nach dem GPT-Gegenreview, 11.12.2026); ENT-436 (E2 A); beschlossen, nicht implementiert.) · Rest: Varianten: (A) Die Übergabe an den Schreiber am Schalter ist die Abgabe. (B) Die Engine bucht sie nicht als Geschenk und nennt den Weg zur Abgabe. (C) Die Abgabe zählt auch einen Gegenstand, den der Schreiber von ihm …  
*Kategorie:* **wird einfacher** · *UI-Bezug:* stark · *GPT/Phase 1:* neue Studie nötig · *Phase-1-Ideen:* UX-23, UX-73

Beschlossen ist Variante A (ENT-436): Die Übergabe am Schalter ist die Abgabe. Buchen muss das die Engine. Die UI kann den Fehlerfall aber an der Quelle verhindern: Das Kontextmenü „Geben…“ (UX-23) am Schreiber beschriftet einen Auftragsgegenstand als „Abgeben (Auftrag X)“ und zeigt die Folgen (Lohn, Beförderung). Masterplan M9 verlangt für „Geben“ ohnehin eine Bestätigung, weil es sofort bucht; diese Bestätigung wird so zur Abgabevorschau. Eine neue Studie, weil Phase 1 Geben und Abgabe nicht verbindet.

**Neues Bedienkonzept:** Gegenstand auf den Schreiber ziehen oder „Geben…“ wählen. Ist er an einen Auftrag gebunden, erscheint „Abgeben: Auftrag X – Lohn Y“ statt „Schenken“.

**Im Prototyp:** Der Spieler zieht das gefundene Amulett auf den Schreiber. Die Vorschau zeigt Abgabe statt Geschenk; nach Bestätigung bucht die Engine die Abgabe.

**Alte Einschränkung:** Geben nur per Text oder Erzählung; kein Bezug zwischen Gegenstand und Auftrag in der Bedienung.

**Architektur:** Eine typisierte Aktion an die Engine; die UI entscheidet nicht, ob es eine Abgabe ist, sondern zeigt die Engine-Einstufung.

<sub>Belege: register.json QUEST-16 (entscheidung ENT-436, rest Varianten A–C); Masterplan M9; UX-23</sub>

## QUEST-17 – Gekaufter Bergungsgegenstand (Rückkauf beim Hehler) als Fund über Besitz

*Register:* nicht umgesetzt · Entscheidung: beschlossen (Nutzer (Nutzerentscheidungen E1–E6 nach dem GPT-Gegenreview, 11.12.2026); ENT-440 (E6 B); beschlossen, nicht implementiert.) · Rest: Frage: Bindet ein gekaufter Gegenstand mit dem Namen des Auftragsgegenstands über Besitz an den Auftrag?  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI

Bindungsregel der Engine. Die UI zeigt nach dem Kauf nur die Bindung, die die Engine meldet (siehe Bindungsanzeige unter den fehlenden Ideen).

<sub>Belege: register.json QUEST-17 (entscheidung ENT-440, rest)</sub>

## QUEST-18 – Bindung eines aufgehobenen Auftragsgegenstands (Variante von N2-06)

*Register:* nicht umgesetzt · Entscheidung: zurückgestellt (Nutzer (Auftrag „Gezielter Abschlusskorrekturpatch N9 vor persönlichem Usertest“, 11.12.2026); ENT-441: nicht Teil der Abschlusskorrektur N9.) · Rest: Ursache laut Bericht: Die Firewall verwarf den Extraktorbericht als `pc_inventory`; `foundInTake` verlangt `for_quest`, der Bericht trug `anchor`; `namesThing` verlangt das Wort im Namen.  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* mittel · *GPT/Phase 1:* außerhalb UI · *Phase-1-Ideen:* UX-70

Die Ursache liegt im Extraktor- und Firewallpfad. Eine sichtbare Bindungsmarke im Inventar würde den Fehler aber für Spieler und Tester sofort erkennbar machen (aufgehoben, aber nicht gebunden). Lösen kann die UI ihn nicht.

**Prüfvermerke der adversarialen Prüfung:**

- *ergaenzung* (begruendung): Die Marke existiert bereits (Etikett „Auftrag“, hub.js:197, aus o.for_quests). Beim Fehlerfall fehlt sie einfach. Die neue UI kann das Fehlen deutlicher machen, etwa mit „aufgehoben, nicht an Auftrag X gebunden“, aber nur, wenn die Engine diesen Zustand meldet. — *Grund:* src/ui/model/panes.js inventoryModel; src/ui/view/hub.js:197.

<sub>Belege: register.json QUEST-18 (rest), ENT-441</sub>

## PROG-01 – F→E-Balance, XP und Startwerte

*Register:* teilweise · Entscheidung: beschlossen (Nutzer; E-Fachentscheidungen .263; XP nicht zu wenig (ENT-48)) · Rest: natürliche Beobachtung in User21; Kaufkraft beobachten, Materialwert-Drift vor D, F-fine-Schild E-Beobachtung in längerer natürlicher Kampagne: Klassen, PP/Evolution, XP-Teilung, Eröffnung/Hinterhalt, Solo/Party, Rast/Verbrauchsmittel und tatsächliche Kaufkraft. F-fine-Schild ist bereits …  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI · *Phase-1-Ideen:* UX-66

Balance und Beobachtung. UI-Bezug nur indirekt: Der Test-XP-Faktor ist bereits eine Erweiterungseinstellung. ENT-462 schließt ausdrücklich „kein HUD, kein Konfigurationsumbau“ ein, er gehört also nicht in die Spieloberfläche., und eine Lebens- bzw. Kassenbilanz (UX-66) wäre ein Beobachtungsinstrument für Kaufkraft und XP.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *fragwuerdig* (begruendung): Der Test-XP-Faktor ist bereits eine Erweiterungseinstellung. ENT-462 schließt ausdrücklich „kein HUD, kein Konfigurationsumbau“ ein, er gehört also nicht in die Spieloberfläche. — *Grund:* register.json ENT-462, grund: „Erweiterungseinstellung … kein HUD, kein Konfigurationsumbau; laufende Kampagnen unberührt“.

<sub>Belege: register.json PROG-01 (rest), ENT-462</sub>

## PROG-02 – Ränge D–S, B+-Passivkapazität, Wirtschaft vor D

*Register:* nicht umgesetzt · Entscheidung: zurückgestellt (Nutzer; D+ weiterhin zurückgestellt; E-R1/R2/W1/W4 nur langfristige Zielrichtung, keine Produktfreigabe) · Rest: Qualitative Rangrichtung und D-Waffen-/Preistabelle beschlossen, konkrete D–S-Mechanik nicht freigegeben (PROG-13/14). Wirtschaftsrahmen HANDEL-09; offene Materialkalibrierung, Skill-Ranggrenzen D–S, B+-Passivkapazität, Rare Defense und …  
*Kategorie:* **nicht UI-relevant** · *UI-Bezug:* keiner · *GPT/Phase 1:* außerhalb UI

Zurückgestellte Mechanik. Leitplanke für Prototypen: keine D+-Inhalte zeigen (Mockup d4 mit D-Aushang widerspricht).

<sub>Belege: register.json PROG-02 (entscheidung „D+ weiterhin zurückgestellt“); Mockup d4</sub>

## PROG-03 – Rang-/Qualitätskalibrierung der Ausrüstung (F/E)

*Register:* umgesetzt · Entscheidung: beschlossen (Nutzer; F-fine-Schild .198; E-Waffenwerte .263) · Rest: –  
*Kategorie:* **nicht UI-relevant** · *UI-Bezug:* keiner · *GPT/Phase 1:* außerhalb UI

Umgesetzte Daten; nur Datenquelle für Inventarraster und Vergleich (UX-70, UX-71).

<sub>Belege: register.json PROG-03</sub>

## PROG-04 – Organische Skills, Klassen, Passive und Evolution

*Register:* umgesetzt · Entscheidung: beschlossen (Nutzer; Patch 9, .263) · Rest: –  
*Kategorie:* **gewinnt an Bedeutung** · *UI-Bezug:* kern · *GPT/Phase 1:* im GPT-Review/Phase 1 schon enthalten · *Phase-1-Ideen:* UX-60, UX-61, UX-62, UX-63, UX-64

Die Mechanik ist umgesetzt (src/ui/model/growth.js: Angebote für Skill, Passive und Klasse, „Ablehnen verschiebt die Wahl nur“; Lernziele mit LP; Lehrer mit Zusage). Im neuen Rahmen wird das zum Herz des Charakterbuchs und der Zeremonien (UX-60, UX-61). Leitplanken und Korrekturen an Phase 1: (1) Kanon §8, keine festen Skill- oder Klassenbäume: keine Baumansicht und keine vorgezeichneten Pfade (GPT §6: „keine erfundenen garantierten Entwicklungspfade“). (2) UX-62 Attribut-Stepper widerspricht ENT-40: Die Verteilfläche wurde in .277 entfernt (E4-C), „erneute Einführung nur nach ausdrücklicher Nutzerentscheidung“. Phase 1 markiert UX-62 „✓ (F2)“, diese Zuordnung passt nicht. (3) UX-63 bzw. Mockup d2 „P3 → P4 noch 6 Einsätze“: Die Engine führt PP mit base_pp 12 × Affinität je qualifizierendem Kampf und Kosten 75/100/150 je Complexity (content/rules.json proficiency). Zulässig ist höchstens eine gekennzeichnete Schätzung „etwa N qualifizierende Kämpfe“. (4) #abandon nur über UI oder Systembefehl (ENT-356). (5) Die Forge-Benennung läuft erst nach der Annahme als Modellaufruf (Masterplan E8), nie beim Öffnen. Die Klassenwahl mit „Später entscheiden“ (d1) passt zu growth.js.

**Neues Bedienkonzept:** Charakterbuch mit Kapitel „Entwicklung“: offene Angebote als Karten mit Annehmen, Ablehnen (verschiebt nur) und „Später“; Fertigkeiten mit P-Stufe und gekennzeichneter Schätzung; Lernziele mit LP und Lehrerzusage; Laufbahn als Zeitstrahl nur aus gebuchten Ereignissen.

**Im Prototyp:** Nach einem Kampf bietet die Engine eine Passive an. Eine Zeremonie zeigt sie mit Herkunft („aus 12 Kämpfen mit Schild“). Der Spieler nimmt an; erst dann erzeugt die Forge den Namen.

**Alte Einschränkung:** Attribut-Verteilfläche entfernt (ENT-40, E4-C); ein offenes Pane; Entwicklung nur als Hub-Tab.

**Architektur:** Angebote nur aus Engine-Ereignissen; Annahme und Ablehnung als typisierte Aktionen; kein PP-Rechner in der UI außer einer gekennzeichneten Schätzung aus Engine-Werten.

**Prüfvermerke der adversarialen Prüfung:**

- *faktisch_falsch* (neues_bedienkonzept / begruendung): Nur die Klassenwahl lässt sich verschieben: Ablehnen ist dort ein Aufschub, Annehmen ist endgültig. Bei Skill- und Passiv-Angeboten sind Annehmen und Ablehnen endgültig, die Karte braucht deshalb eine Bestätigung. „Später“ heißt nur: das Angebot offen lassen. — *Grund:* Der Satz „Ablehnen verschiebt die Wahl nur“ steht in src/ui/model/growth.js:50 ausschließlich beim Klassenangebot. Für Skills gilt src/v4/skill_growth.js:311 („this development is decided for good“), für Passive src/v4/passive_growth.js:375 („diese Entwicklung kommt nicht wieder“). Masterplan E8 Zeile 6 sagt: „Annehmen und Ablehnen sind endgültig“. Das vorgeschlagene Konzept würde Spieler zu einem unumkehrbaren Ablehnen verleiten.

<sub>Belege: register.json PROG-04; ENT-40, ENT-356; 02_DESIGN_KANON.md §8; Engine .289 src/ui/model/growth.js, src/proficiency_display.js, content/rules.json proficiency; recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md UX-60–UX-64, Mockups d1 und d2; Masterplan E8; GPT-Review §6</sub>

## PROG-05 – Eigene Welteffektarten für Skills (über ability_world hinaus)

*Register:* teilweise · Entscheidung: vorgeschlagen (Reviewer (Recherche 28.10.); „später eigenständig designen“) · Rest: typisierte kreative Welteffektarten (Licht, Barriere, Objekte bewegen, Wege öffnen); Aspekte ohne Enginewirkung; Effekt-Tags (Licht, Barriere, Aufdecken) auf vorhandene Delta-Typen über Hindernisse hinaus  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* mittel · *GPT/Phase 1:* außerhalb UI · *Phase-1-Ideen:* UX-24

Welteffektarten sind Engine-Design. Phase 1 UX-24 dimmt Skills außerhalb des Kampfes in der Schnellleiste. Das widerspricht ability_world: Skills wirken schon heute in der Welt, etwa auf Hindernisse. Die Schnellleiste darf Weltskills außerhalb des Kampfes nicht deaktivieren. Mit Hintergrundbildern wären später Hotspots denkbar (Ziel im Bild wählen), aber erst nach typisierten Effektarten der Engine.

**Architektur:** Verfügbarkeit eines Skills außerhalb des Kampfes nur aus der Engine; die UI dimmt nicht nach eigener Regel.

<sub>Belege: register.json PROG-05 (rest); recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md UX-24</sub>

## PROG-07 – Skill-Synergien und Elitefähigkeiten

*Register:* teilweise · Entscheidung: vorgeschlagen (Katalog (141er); nur Blockebene überliefert) · Rest: Allgemeine Skill-Synergien/Elitefähigkeiten über diesen Durchbruch hinaus nicht spezifiziert oder beschlossen. Kein separates Synergiesystem beauftragt.  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI

Nicht spezifiziert. Die UI darf keine Synergieanzeige erfinden.

<sub>Belege: register.json PROG-07 (rest)</sub>

## PROG-08 – Tatenbuch: bedeutsame Taten als Entwicklungsbeleg

*Register:* teilweise · Entscheidung: beschlossen (Nutzer (Forschung D, 30.11.2026); N9-B: bedeutsame Abenteuerleistungen zunächst ohne Klassenwirkung; kein Implementierungsauftrag) · Rest: bedeutsame Taten als Entwicklungsbeleg (solo, Erstbezwingung, Stufenabstand); Tatenbuchstufen für Siege über Höherstufige Phase 2: echte bedeutsame Abenteuerleistungen mit stabilen Tatschlüsseln einmal aufzeichnen; nicht …  
*Kategorie:* **gewinnt an Bedeutung** · *UI-Bezug:* stark · *GPT/Phase 1:* im GPT-Review/Phase 1 schon enthalten · *Phase-1-Ideen:* UX-64, UX-66

Heute gibt es das Tatenbuch nur als Textausgabe per #feats (src/v4/feats.js:123 featLines). Mit großen Büchern wird es ein natürliches Kapitel des Chronik- bzw. Charakterbuchs (Laufbahn UX-64, Lebensbilanz UX-66). Leitplanken aus dem Rest: nur echte Taten mit stabilen Schlüsseln, „nicht jeden Botengang“, keine Wirkung auf classQuality anzeigen, wo keine ist. Keine Achievement-Optik mit Sammelanreiz und keine leeren Slots für noch nicht erreichte Taten (verborgenes Wissen über mögliche Taten).

**Neues Bedienkonzept:** Kapitel „Taten“ im Chronikbuch: chronologisch, mit Ort, Gegner und Tag, nur gebuchte Einträge; keine Vorschau künftiger Taten.

**Im Prototyp:** Nach einem Kampf, in dem die Engine eine Tat bucht, erscheint eine kurze Zeremonie. Beispiel Giant Slayer: career.recorded nach Sieg mit ≥ 50 % persönlichem Schadensanteil und Stufenabstand ≥ 5 (rules.json class_growth). Das Buch zeigt den Eintrag mit Tag (minute) und Ort (context). Ein Sieg über einen 1–4 Stufen höheren Gegner zählt nur in stronger_defeated und erzeugt keine Tat.

**Alte Einschränkung:** Nur Textpanel per #feats (Phase 1 A.2).

**Architektur:** Die Ansicht liest nur die strukturierten Laufbahndaten careerOf(s).feats/stats (key, kind, title, context, source, turn, minute, facts) bzw. die career.recorded-Ereignisse. featLines (src/v4/feats.js:123) ist ein englischer Textformatierer für #feats und darf nicht geparst werden. Achtung: feats hält je Art und Kontext nur den besten Eintrag (applyCareerEvent).

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *fragwuerdig* (architektur_hinweis): Die Ansicht liest nur die strukturierten Laufbahndaten careerOf(s).feats/stats (key, kind, title, context, source, turn, minute, facts) bzw. die career.recorded-Ereignisse. featLines (src/v4/feats.js:123) ist ein englischer Textformatierer für #feats und darf nicht geparst werden. Achtung: feats hält je Art und Kontext nur den besten Eintrag (applyCareerEvent). — *Grund:* featLines liefert Zeichenketten samt classQuality-Zeile. Eine grafische Ansicht auf dieser Basis müsste Text parsen. Genau das verbietet dieselbe Analyse bei UI-I5 („Die UI darf die Zeichenkette nicht parsen“). Die strukturierten Daten liegen in s.career (feats.js:84 ff.) bereit.
- [im Text korrigiert] *fragwuerdig* (prototyp_situation): Nach einem Kampf, in dem die Engine eine Tat bucht, erscheint eine kurze Zeremonie. Beispiel Giant Slayer: career.recorded nach Sieg mit ≥ 50 % persönlichem Schadensanteil und Stufenabstand ≥ 5 (rules.json class_growth). Das Buch zeigt den Eintrag mit Tag (minute) und Ort (context). Ein Sieg über einen 1–4 Stufen höheren Gegner zählt nur in stronger_defeated und erzeugt keine Tat. — *Grund:* fightFeats kennt kein Kriterium „solo“. giant setzt gap ≥ giant_gap = 5 und personal_share 0,5 voraus. „Tatenbuchstufen für Siege über Höherstufige“ steht laut PROG-08.rest noch offen. Wie beschrieben würde die UI eine Tat feiern, die die Engine nicht gebucht hat, also eine zweite Wahrheit.

<sub>Belege: register.json PROG-08 (rest); Engine .289 src/v4/feats.js:123; UX-64, UX-66</sub>

## PROG-09 – E-Einstiege je Startstadt (Glassmere, Alderwatch, Ashbridge)

*Register:* nicht umgesetzt · Entscheidung: zur Entscheidung (Nutzer; Kanonorte offen) · Rest: –  
*Kategorie:* **nicht UI-relevant** · *UI-Bezug:* keiner · *GPT/Phase 1:* außerhalb UI

Inhalts- und Kanonfrage. Nur mittelbar relevant für eine spätere, optionale Charaktererstellung mit Startstadtwahl (F10, UI-18).

<sub>Belege: register.json PROG-09; Masterplan F10; UI-18</sub>

## PROG-10 – NPC-Wachstum: Statangleichung und Rare+

*Register:* teilweise · Entscheidung: vorgeschlagen (Roadmap 21.11.; Rare+-Wachstum offen) · Rest: Rare+-Wachstum, NPC-Lernvorhaben, Annahme von Klassen-/Passive-Angeboten; Rare+-Statwachstum: .195 „keine neue Regel“, späterer Wunsch ungeklärt NPC-Signatur-Evolutionen, weitere Lern-/Kauf- und Rare+-Entwicklung gesondert nach C-/E-Daten; keine Stat-/Levelangleichung am PC.  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI

Mechanik. Eine Begleiteransicht im Personenbuch würde Begleiterwachstum zeigen; UI-26 (Begleiterrang) ist nicht belegt. Nur Spielerwissen anzeigen (F9).

<sub>Belege: register.json PROG-10 (rest); UI-26; Masterplan F9</sub>

## PROG-11 – Dungeonetagen für die obere Bandhälfte (F L10–14, E L25–29)

*Register:* nicht umgesetzt · Entscheidung: beschlossen (Nutzer (Forschung E, 30.11.2026); E-D1/E-D2/E-D3; Zielrichtung, keine Implementierungsfreigabe) · Rest: Zusätzliche statisch etablierte anspruchsvollere F-/E-Etagen oder Dungeons; M1 als Grundrichtung, optional artgerechtes einzelnes Bossgefolge, kein starres Fünf-Kämpfe-Profil. Bestehende Etagen behalten ihre Profile.  
*Kategorie:* **nicht UI-relevant** · *UI-Bezug:* keiner · *GPT/Phase 1:* außerhalb UI

⚠ *Die folgende Begründung enthält einen als faktisch falsch gemeldeten Punkt – siehe Prüfvermerk am Ende des Eintrags.*

Inhalt und Balance.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *faktisch_falsch* (status_register): Bestehende Etagen behalten ihre Profile. — *Grund:* Der Rest ist nicht wörtlich übernommen. register.json PROG-11.rest endet mit „kein starres Fünf-Kämpfe-Profil. Bestehende Etagen behalten ihre Profile.“ Ein maschineller Abgleich (rest in status_register) schlägt nur bei diesem Eintrag fehl.

<sub>Belege: register.json PROG-11</sub>

## PROG-12 – Einkommensdelle am F→E-Übergang (Proven L15–17 unter Novice L12–14)

*Register:* nicht umgesetzt · Entscheidung: zurückgestellt (Nutzer (Forschung E, 30.11.2026); E-W2; Zielrichtung, keine Implementierungsfreigabe) · Rest: Richtwertdifferenz beobachten; weder Proven-Lohn jetzt anheben noch Delle endgültig festschreiben. Alternative 300–450 cp bleibt Vorschlag.  
*Kategorie:* **nicht UI-relevant** · *UI-Bezug:* keiner · *GPT/Phase 1:* außerhalb UI

Wirtschaftsbalance; ein Kassenbuch könnte bei der Beobachtung helfen.

<sub>Belege: register.json PROG-12</sub>

## PROG-13 – D-Waffen- und Preistabelle vor jeder D-Freigabe

*Register:* nicht umgesetzt · Entscheidung: beschlossen (Nutzer (Forschung E, 30.11.2026); E-R2/E-W4; Zielrichtung, keine Implementierungsfreigabe) · Rest: Explizite vollständige D-Waffentabelle je Qualität und Familie, D-Preistabelle, Prüfung von Rüstung, Schild, Beuteprofilen, Profilauflösung und Handel. Waffen etwa ×1,4, Wirtschaft etwa ×2,5 als Orientierung.  
*Kategorie:* **nicht UI-relevant** · *UI-Bezug:* keiner · *GPT/Phase 1:* außerhalb UI

Datentabellen vor einer D-Freigabe.

<sub>Belege: register.json PROG-13</sub>

## PROG-14 – Qualitative Rangschwellen D–S statt linearer Fortschreibung (Modell R2)

*Register:* nicht umgesetzt · Entscheidung: beschlossen (Nutzer (Forschung E, 30.11.2026); E-R1; Zielrichtung, keine Implementierungsfreigabe) · Rest: Moderate Zahlen mit qualitativen Unterschieden; D mögliche Vertiefung, C außergewöhnliche Technik/regionale Bedeutung, B Half-Divine und mögliche neue Mechanik, A/S Seltenheit/Weltwirkung als Leitbilder.  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI

Langfristige Mechanik. Leitplanke für das Charakterbuch: keine Rangleiter oder Fortschrittsachse über E hinaus anzeigen, solange D+ zurückgestellt ist.

<sub>Belege: register.json PROG-14; PROG-02</sub>

## PROG-15 – Unikatmerkmal im gemeinsamen Effektvokabular (einzigartige Ausrüstung)

*Register:* nicht umgesetzt · Entscheidung: beschlossen (Nutzer (Forschung G, 30.11.2026); G5-B, G6-B; Zielrichtung, keine Implementierungsfreigabe) · Rest: Erste F/E-Einführung: Ein Stück aus außergewöhnlicher Herkunft (Trophäen-Anfertigung, Weltanker, Hort) trägt höchstens ein Merkmal aus dem vorhandenen Effektvokabular (core_stat_bonus nur always, stat_bonus, max_bonus, cost_reduction, resist; …  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* gering · *GPT/Phase 1:* außerhalb UI · *Phase-1-Ideen:* UX-70, UX-71

Mechanik. Kommt sie, braucht das Inventarraster (UX-70) bzw. der Vergleich (UX-71) eine Herkunftszeile und den Hinweis „nur getragen wirksam“, mit Werten aus der Engine.

<sub>Belege: register.json PROG-15 (rest)</sub>

## PROG-16 – Meister und besondere Lehrquellen als Weltanker

*Register:* nicht umgesetzt · Entscheidung: beschlossen (Nutzer (Forschung G, 30.11.2026); G7-B; Zielrichtung, keine Implementierungsfreigabe) · Rest: Wenige feste Lehrpersonen mit besonderer Technik (E-Rang oder seltene Disziplin) an festen Orten, mit eigener im Spiel ausgesprochener Bedingung; die Engine prüft nur Belegbares (Tat, P-Stufe, bezeugte Handlung, Lehrzusage) über bestehende Lehrerprüfung. Dazu …  
*Kategorie:* **außerhalb der UI (Mechanik/Erzählung, UI nur Anzeige)** · *UI-Bezug:* mittel · *GPT/Phase 1:* außerhalb UI · *Phase-1-Ideen:* UX-40, UX-50

Mechanik und Inhalt. Mit Atlas und Personenbuch gewinnt der Eintrag an Gewicht: Meister und Lehrstätten erscheinen dort nur als Spielerwissen (F9). Die im Spiel ausgesprochene Bedingung erscheint als zitierte Notiz, nicht als Fortschrittsbalken; keine Ruf- oder Lehrerpunktebalken (ENT-09, ENT-20). growth.js führt Lehrer mit Zusage bereits als Datenquelle.

**Prüfvermerke der adversarialen Prüfung:**

- [im Text korrigiert] *ergaenzung* (phase1_ux): ["UX-40", "UX-50"] — *Grund:* Die Begründung nennt ausdrücklich „Atlas und Personenbuch“. Das Personenbuch ist UX-50 (Phase 1 C.6, Arch. „R: F9, nie Haltungswerte“) und passt genau zur Leitplanke „nur Spielerwissen (F9)“.

<sub>Belege: register.json PROG-16 (rest); Masterplan F9; Engine .289 src/ui/model/growth.js; ENT-09, ENT-20</sub>

## PROG-17 – Rang von Hindernissen, Fundstätten und Proben statt fester Schwierigkeit

*Register:* nicht umgesetzt · Entscheidung: beschlossen (Nutzer (Forschung J, 30.11.2026); J-O3, GPT-J-02 bestätigt; Planungsrichtung, keine Implementierungs- oder D+-Freigabe.) · Rest: Merkmale und Proben tragen einen Rang; Schwierigkeit relativ zum Rang. J01: feste very_hard-Proben gelingen ab D zu 84–88 %, bei S zu 93–95 %.  
*Kategorie:* **nicht UI-relevant** · *UI-Bezug:* keiner · *GPT/Phase 1:* außerhalb UI

Probenmechanik, D+ nicht freigegeben.

<sub>Belege: register.json PROG-17</sub>

## PROG-18 – Domain als angekündigtes Gesetzesfeld ohne numerische Rangunterdrückung (Architektur)

*Register:* nicht umgesetzt · Entscheidung: beschlossen (Nutzer (Forschung J, 30.11.2026); J-O7, J-O8, J-O15, GPT-J-07 bestätigt; Planungsrichtung, keine Implementierungs- oder D+-Freigabe.) · Rest: B+, Ankündigung, ein Gesetz aus geschlossener Regelstellenliste, Unterhalt, Kollaps, Zusammenstoß; J05 13/13; J02: core.19-Unterdrückung entwertet niedrigere Ränge.  
*Kategorie:* **nicht UI-relevant** · *UI-Bezug:* keiner · *GPT/Phase 1:* außerhalb UI

B+-Architektur, weit außerhalb des heutigen UI-Rahmens.

<sub>Belege: register.json PROG-18</sub>

## Gruppenfazit des Bewertungsagenten

Von den 53 Einträgen (HANDEL-01 bis -18, QUEST-01 bis -18, PROG-01 bis -05 und -07 bis -18; PROG-06 fehlt im Register) sind die meisten Mechanik, Balance oder Freigabefragen; für sie ist eine neue Oberfläche höchstens Anzeigeort. Der UI-Kern liegt in HANDEL-02, -03, -04, -05, -14 und -17, QUEST-08, -11, -12, -13 und -16 sowie PROG-04 und -08. HANDEL-02 ist für das Brett weitgehend automatisch erfüllt, sobald eine Pinnwand aus q.shown liest; HANDEL-05, HANDEL-17, QUEST-12 und QUEST-16 werden mit großer Bühne und Kontextaktionen deutlich einfacher, brauchen aber jeweils kleine Engine-Zusagen (rows in trade.ask, Bindung, Abgabebuchung, Vorhaben auf IDs). Die Phase-1-Zuordnung F.1 ordnet keinen dieser 53 Einträge ausdrücklich zu; nur UX-72 und UX-73 nennen HANDEL bzw. QUEST allgemein. Das bestätigt GPT §5. Mehrere Phase-1-Details widersprechen dem Register: Escort-Aushang in d4 (QUEST-02 ruht), D-Aushang „über deinem Rang“ (Brett je Rang, D+ zurückgestellt, PROG-02), „2 von 3 Abschnitten“ (verrät die Ebenenlänge), Lohninkonsistenz 60 gegenüber 130 gold, freie Textabsicht in d3 (QUEST-12 verlangt IDs), UX-24 dimmt Weltskills (PROG-05, ability_world), UX-62 Attribut-Stepper (ENT-40) und „noch 6 Einsätze“ (PROG-04, PP-Modell erlaubt nur eine Schätzung). Daraus folgen Leitregeln für die neue UI: Wissensstempel statt Live-Projektion (FP-01, QUEST-06); kein Shop-Katalog-Look (HANDEL-01, ENT-36); kein Crafting- oder Rezeptbildschirm (HANDEL-08, ENT-153); keine Skill- oder Klassenbäume und keine Rangleiter über E (Kanon §8, PROG-14); keine Ruf- oder Lehrerbalken (PROG-16); Bindungen nur je Angebot (FP-06, ENT-376); Öffnen erzeugt nichts (Masterplan E6 mit QUEST-06 abgleichen). Die alten Einschränkungen (ein Pane, Single-Select, Brett nur in der Nachricht, Karten in der Statuszeile, Textpanels) fallen mit Overlay oder eigenem Client weg. Der Kartenverfall (native_pay.js:53-59) und die entfernte Verteilfläche (ENT-40) bleiben dagegen bestehen und lassen sich nur durch Engine- bzw. Nutzerentscheidungen ändern; die UI kann hier nur Platzierung und Sichtbarkeit verbessern. Prüfbedarf: Der Rest von HANDEL-17 („Quittungskarte zeigt keinen Betrag“) scheint im Stand .289 nicht mehr zu gelten (hub.js:50, display.js:258); der Kanon §2 (bindender Enginepreis) steht in Spannung zu ENT-439 und ENT-429. Belegbasis: ideenregister/register.json, recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_CLAUDE.md, recherche/AVERETH_UI_UX_DESIGNFORSCHUNG_GPT_REVIEW.md, recherche/AVERETH_UI_MASTERPLAN_UND_IMPLEMENTIERUNGSETAPPEN.md, 02_DESIGN_KANON.md sowie Engine .289 (9bef629d).

