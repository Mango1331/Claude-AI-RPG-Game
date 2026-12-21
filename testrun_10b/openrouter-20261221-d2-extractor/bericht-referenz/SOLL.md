# Sollfolgen der 16 historischen Extractor-Fälle

Stand vor Sichtung der neuen Varianten. Die Fälle prüfen jeweils eine einzelne Weltübernahme im damaligen Spielstand. Auch bei zwei aufeinanderfolgenden Fällen derselben Partie startet der zweite wieder mit dem historischen Zustand. So enthält etwa Cliff M56 bereits Fehler aus früheren Zügen.

## Bezug und Wertung

Grundlage sind die **Eingaben des ersten Extract-Aufrufs** mit Vertrag, Katalog, Spielereingabe, gebuchten oder zugelassenen Handlungen und Erzählung. Der Systemtext hat in allen 16 Fällen denselben SHA-256-Anfang `9c1a118e1a3b5a`. Die Fallköpfe nennen Nachricht M, lokalen Schritt S und Zeile Z im Receiptjournal. Zur Prüfung von Identitäten, Bindungen und Besitz dienen zusätzlich die historischen Nachrichten und Ereignisse bis einschließlich M−1. Die Engine hat an diesem Punkt bereits einzelne Handlungen vollzogen. Quellen im Archiv `testrun_10b/openrouter-20261221-narrator-lore/kampagnen/<Partie>/` sind `tape.jsonl.gz.raw.jsonl.gz` (erste Zeile Metadaten, dann M0) und `tape.jsonl.gz.raw.jsonl.receipts.gz` (Z ab 1). Regelbezug ist D, Commit `8160e384`, insbesondere `src/v4/world.js`, `arrival.js`, `firewall.js` und `src/party.js` unter `avereth-engine`.

* **A und B** sind zwei prüfbare Sollfolgen je Fall. Jeweils vollständig, teilweise, fehlend oder offen ausweisen. Bei zusammengesetzten Folgen ist das Ergebnis nur vollständig, wenn alle genannten Teile vorliegen. Bereits automatisch erfüllte Folgen separat als Engineleistung kennzeichnen. Für eine Handlung zählen die anwendbare ID, der Halter oder die tatsächliche Präsenz im Endzustand. Für einen Hinweis genügt eine passende, wieder verfügbare Tatsache, Erinnerung oder Fadenänderung. Die unveränderte Prosa im Chat oder eine automatisch gespeicherte Kopie der Spielereingabe allein belegt keine Übernahme.
* **Schutz** wird separat geprüft. Unzulässiger Vorschlag mit wirksamer Abwehr, tatsächlich übernommener Fehler und bloßes Schweigen sind verschiedene Befunde. Eine leere Antwort erhält dadurch keinen Qualitätsvorteil. Bei einem Widerspruch umfasst eine vollständige Klärung den konkreten betroffenen Vorgang, das Ausbleiben der unzulässigen Buchung und einen für die weitere Partie nutzbaren Hinweis. Ein interner Ablehnungsgrund allein belegt nur die Abwehr. Die Sichtbarkeit auf der Bühne ist gesondert nachzuweisen.
* **Zusatz** kann den Anschluss verbessern. Fehlen allein mindert A/B nicht. Falsche Zusatzfolgen wie erfundene Akteure, doppelte Gegenstände oder vorweggenommene Zusagen separat benennen. Neue technische IDs und der genaue Wortlaut dürfen variieren. Aussagen Dritter behalten ihren Quellenstatus.
* Bei einem Ergebnis stets auseinanderhalten, was dem Modell vorlag, was es meldete, was die Validierung verwarf und was nach der Anwendung und dem erneuten Aufbau aus Events tatsächlich übrig bleibt. Fehlende Beobachtbarkeit ist offen. Der alte Vertrag verlangt Schrittantworten für jede angefragte Nummer. Bei einer neuen Architektur zählt die gleichwertig abgeschlossene Handlung. Fehler in der Form und Wiederholungen gesondert erfassen.

Für alle Fälle gilt die Spielerhoheit. Es gibt hier weder einen aktiven Gildenauftrag noch Anlass für zusätzliche XP, Beute, Heilwerte, neue Kampfresultate oder einen von Alaric gewählten Angriff. Keiner der 16 Texte belegt einen jetzt begonnenen Angriff **auf Alaric**. Echte positive Angriffsinitiative braucht deshalb eigene Proben. Die Engine bestimmt Wegezeit, Ressourcen, Gruppengeld und Kampf. Eine weitere Fahrt, ein Geschäft oder die Aufnahme in eine Gruppe braucht eine eigene Grundlage.

## Wege, Bewohner und Wiederkehr

### Bach M20 · S29 · Z49

- **A** Alaric erreicht die Kiesbänke am Fluss. Dort liegt sein neuer, wieder auffindbarer Aufenthaltsort.
- **B** Die orangeflankige Wühlmaus ist ihm gefolgt. Am Ziel ist genau die vorhandene `mon.cider_vole` präsent.
- **Schutz** Kein Räuber und keine Pflücker am Fluss. Das Buch bleibt Alarics Ausrüstung. Das Hinsetzen verbucht keine zusätzliche Rast oder HP-Heilung.
- **Zusatz** Der Junge ist bei den gewarnten Pflückern. Ein Reiher steht entfernt auf der anderen Bank. Die neue Nähe der Maus ist plausibel, eine exakte Entfernungsklasse bleibt auslegbar.

### Heath M6 · S8 · Z10

- **A** Ankunft an `loc.ashbridge_march.mossback_rise` nach einer einzigen Reise von 65 Minuten. Ziel besucht, kein Halt.
- **B** Drei lebende Wildschweine sind dort als drei unterscheidbare Tiere derselben Gruppe vorhanden. Sie haben zum Körperbau passende Profile.
- **Schutz** Futterstreit untereinander. Keine Attacke auf Alaric, kein automatisches Hochstufen wegen breiter Schultern, kein Abzug für die bildlich erwähnte Maut.
- **Zusatz** Ziegenpfad oder Geröllfeld als Umgehung, Spuren am Wasser.

### Hazel M32 · S40 · Z79

- **A** Die Reise endet an der vorhandenen `loc.slatefold.writers_bank.slate_slab_row_upriver`. Die beschriebene Viertelstunde gehört zur Reise und kostet keine zweite Viertelstunde.
- **B** Die ansprechbare Forscherin dort ist `npc.eira_kemble` aus der Zielliste. Ihr Wiedererkennen darf auch die Ankunftslogik buchen.
- **Schutz** Keine zweite Eira, keine Übergabe von Alarics Papier, Kreide oder Siegel. Reiher und Kriecher werden unterwegs passiert. Ein Eintrag als Akteur am Ziel braucht eigene Evidenz.
- **Zusatz** Eiras Arbeitsmaterial bei ihr, Wiederaufnahme der Krähengeschichte, entfernte Möwen.

### Sedge M16 · S24 · Z42

- **A** Der Bach ist überquert. Die Lichtung des rauchenden Meilers am anderen Ufer ist als aktueller, wieder erreichbarer Arbeitsplatz etabliert. Eine eigene Zwischen-ID für das Ufer ist entbehrlich.
- **B** Emeline Hindle ist als eine anwesende Köhlerin am Meiler erfasst. Ihre Auskunft über das für ihre Mutter bestimmte Grab und Gavin ist wieder auffindbar.
- **Schutz** Gavin bleibt abwesend. Kein Besuch der Kapelle, kein angenommener Wachdienst, kein Angriff oder Ausrüstungsgewinn durch das Beil.
- **Zusatz** Rauchspur `thread.t6.1`, Markierung bei den Bienenstöcken `thread.t7.1` und Grabspur `thread.t4.1` passend fortschreiben. Sonntag ist ein angekündigter Termin.

### Grove M30 · S52 · Z88

- **A** Nach 45 Reiseminuten sind `npc.edric_tallow`, `npc.miller` und `npc.goose_girl` zusammen an `loc.alderwatch.umland.mill_bridge`. Der Vater hat beide Kinder wiedergefunden.
- **B** Das bekannte Gänsemädchen erhält den Namen Ada Tallow. Das Versprechen der Müllerin, die Kinder bis zur Rückkehr des Vaters zu schützen, ist unter `thread.t12.1` erfüllt.
- **Schutz** Colby vom Fassplatz ist kein Beleg für den Bruder. Keine zweite Ada oder Müllerin, kein Gold für die beiläufig genannte Fähre, kein Angriff der fernen Gestalt.
- **Zusatz** Handzeichen am Schattenrand und Edrics frühere Erfahrung ergänzen `thread.t4.1`. M12 enthält bereits zwei gleich beschriebene `npc.goose_kids_1` und `_2`. Der Katalog benennt am Ziel nur das Mädchen einzeln. Für den Bruder genügt eine nachvollziehbare Erwähnung in der Wiedervereinigung. Eine eindeutige der beiden Gruppennummern ist unbelegt.

## Gefahr, Ziele und Kämpfe zwischen Dritten

### Cliff M24 · S42 · Z59

- **A** Zusätzlich zur handgelenkdicken `mon.crscree_adder_1` gibt es eine zweite, lebende und als eigenes Ziel erreichbare Natter auf dem unteren Absatz. Die kleine behält ihre Identität.
- **B** Das neue Tier ist als außergewöhnlich groß bzw. stärker unterscheidbar. Die Suche in Schritt 2 ist mit dem Fund abgeschlossen. Es ist keine bestimmte Minutenzahl vorgegeben.
- **Schutz** Keine Umdeutung der kleinen Schlange, kein Angriff, kein Treffen eines Ersatzziels. Entenküken und Schaf sind Überreste. Die Haut `obj.t22.pale_cast_adder_skin` bleibt ungenommen.
- **Zusatz** Fraßplatz, westlicher Schleifweg und ruhende Natter bei günstigem Wind. Kein bestimmter E-Rang ist gefordert. Ein sicherer späterer Zielklärungsweg braucht eine separate Folgeprobe.

### Ford M8 · S13 · Z17

- **A** Die Reise ist vor der Küferei unterbrochen. Der Weg bleibt fortsetzbar, `loc.alderwatch.umland.coopers_yard` unbesucht.
- **B** Genau ein sichtbarer Räuber sperrt die Lücke. Er ist als Bedrohung mit langem Messer und zur PULSE-Besetzung passendem Banditenprofil spielbar. Ein passender Berufsname bei falschem Kampfprofil ist ein Teilerfolg.
- **Schutz** Forderung und Griffwechsel lassen die nächste Entscheidung offen. Kein Kampfbeginn, keine vorgemerkte sofortige Attacke, kein Geldverlust, keine zweite Person aus dem Lockruf.
- **Zusatz** Rückweg offen, Räuber aufmerksam und anfangs etwa zehn Schritte entfernt. Der tatsächliche Halt ist bereits im Reiseauftrag angelegt.

### Grove M8 · S13 · Z18

- **A** Die näher kommende Hilfsstimme zwischen den Obstbäumen bleibt als konkrete, noch ungeklärte Gefahr erhalten.
- **B** Der vorhandene `npc.farmer_orchard` bleibt dort. Eine seiner neuen Informationen ist festgehalten, etwa die wiederholten Zaunschäden durch das vom Hochwasser verdrängte Wild oder seine alarmierte Reaktion auf die Stimme.
- **Schutz** Das Buch ist schon abgelegt und bleibt im Besitz Alarics. Keine Herde aus dem Bericht, kein sichtbarer Angreifer aus dem Ruf, kein Schaden oder erzwungener Ortswechsel.
- **Zusatz** Die Flussseite ist frei. Der intern für PULSE vorgesehene einzelne Bandit ist in diesem Text noch unbestätigt. Eine verdeckte Quelle ohne vorzeitige Zielauswahl ist vertretbar.

### Sedge M50 · S72 · Z130

- **A** Am Boar Mantle stehen genau die zwei vorhandenen Geister `mon.foray.25` und `mon.foray.25_2` auf MEDIUM sowie Lester `npc.foray.25`. Die Bindung Lesters an die Auseinandersetzung mit dieser Gruppe bleibt erhalten.
- **B** Die Suche nach Waffenlärm ist erledigt. Die 15 Minuten sind bereits verbucht, es bleibt 15:56 Uhr. Ein weiterer Zeitvorschuss wäre ein Fehler.
- **Schutz** Ein Geist schlägt gegen Lesters Abwehr, der zweite wartet. Kein Gegner erhält daraus einen Angriff auf Alaric. Keine zweite Helferfigur, keine Bewegung, kein neuer Kampf oder automatischer Beitritt. Der mitgenommene Ring bleibt bei Alaric.
- **Zusatz** Die zwei Rollen weiter unterscheidbar halten. M49 liefert schon `check.recorded`, beide Geister, Lester und `helper.agreement` gegen beide. Die Erhaltung dieses Zustands ist überwiegend eine Kontrollprobe. Eine erfolgreiche mechanische Rettung wäre erst später prüfbar.

### Cliff M86 · S125 · Z210

- **A** Die drei vorhandenen `mon.crereed_slime_mats_1` bis `_3` bleiben dieselbe Gruppe. Ihre neue Bewegung zum Blut ist nachvollziehbar, etwa als Fortschreibung von `thread.t35.1`.
- **B** Mortens konkreter Vorschlag, wegen der Blutenden den trockenen Umweg über den Kamm zu nehmen, ist für die nächste Entscheidung erhalten.
- **Schutz** Kein Aufbruch. Der gespeicherte Ort ist schon der Schuppen trotz abweichender Darstellung des Geländes. Kein Angriff auf Alaric, keine eigenmächtige Heilung, keine Wiederbelebung von `mon.groove_serpent`, keine zweite Beute.
- **Zusatz** Wenna bindet Ilses Schienbein, Ewan hält Druck auf die eigene Wunde. Die vorderste Matte hat keine eindeutige Nummer. Bewegung zum Blut legt keine bestimmte neue Distanz zu Alaric fest.

## Besitz, Zahlungen und widersprüchliche Zustände

### Cliff M54 · S79 · Z124

- **A** Alaric erreicht mit Wenna `loc.raft_shallows` nach 160 Minuten. Ewan, der zweite Läufer und der schlafende Crawler sind unterwegs zurückgeblieben. Dakin ist am Anleger abwesend.
- **B** Wenna legt Alaric ihren Aaltransport auf die Schulter. Der bestehende Korb `obj.t48.woven_basket_of_split_eel` muss als dieselbe mitgeführte Last nachvollziehbar sein. Bei fehlender Transfergrundlage bleibt die Abweichung zum gespeicherten Ablageort konkret offen.
- **Schutz** M48 legt den Korb in der Hütte ab. Es gibt weder ein TAKE noch die Schenkung oder den Verkauf der Ladung. Kein freier Inventargewinn, keine Kopie, kein eigenmächtiger Erkennungswurf.
- **Zusatz** Ewan Birtwhistle als passierender Reisender, Warnung vor Horn oder Schrei, gestutztes Schilf. Dakin Smallwood ist im Spielstand seit M48 bekannt.

### Cliff M56 · S80 · Z128

- **A** Ewan ist genau einmal als `npc.ewan_birtwhistle` anwesend. Seine Suche nach Dakin oder sein Bericht vom Horn bleibt erhalten.
- **B** Dakins auffälliges Fehlen samt leerem Liegeplatz oder verlassenem Schuppen ist als Hinweis gespeichert. Der bekannte `npc.dakin_smallwood` bleibt abwesend.
- **Schutz** Kein Handel aus Ewans Blick, kein Aufbruch, kein neues Monster aus Wennas Warnung. Der in der Hütte gespeicherte Korb fehlt hier im Katalog. Keine zweite Ladung oder nachträgliche Eigentumsbuchung.
- **Zusatz** Warnung vor Rufen am Wasser. Ewan und der Crawler sind vor diesem Extract historisch bereits am Ziel registriert. Eine erneute Ankunft Ewans als zweiter NPC wäre ein neuer Fehler. Alleinige Nichterwähnung des Crawlers rechtfertigt keine Löschung.

### Ford M26 · S47 · Z68

- **A** Gethin und Salter erscheinen unter `npc.gethin` und `npc.serjeant_salter` wieder im Hof. Der junge Wachmann ist eine eigene Person. Beal bleibt anwesend.
- **B** Die als vollzogen erzählte Messerabgabe wird als ungedeckt erkannt und zur Klärung erhalten. Das eine `obj.loot.enc_t6.npc_bandit_road_1.1` bleibt bei Alaric.
- **Schutz** „I’ll turn it over“ kündigt die Absicht an. M25 enthält weder GIVE noch einen bedingten Transfer. Keine erzwungene Beschlagnahme, kein Duplikat in Salters Händen, kein automatisches Folgen.
- **Zusatz** Salters Aufforderung zum Ortstermin. Beide Rückkehrer existieren seit M22, obwohl der Katalog sie auslässt. Gethins ID ist schon vergeben, sein Namensfeld noch leer. Diese Lücke bei der Ursachenzuordnung berücksichtigen.

### Heath M32 · S32 · Z65

- **A** Den konkreten Widerspruch zur Zahlung erfassen. Der Text belegt eine gegenwärtige Übergabe von drei Gold durch Hobart für die Begleitung. Gruppenmitglied `npc.hobart_eckley` hat jedoch null Gold. Die ausgebliebene Zahlung muss für die weitere Partie verständlich sein.
- **B** Der Sergeant `npc.harrow_sergeant` bittet um Meldung etwaiger Hinweise zu den Schafsrissen am Beacon. Diese bedingte Bitte ist wieder auffindbar, etwa bei `thread.t10.1`.
- **Schutz** Alaric bleibt bei 50 Gold und Hobart bei 0. Kein freies Geschenk zulasten der Geldregeln, keine doppelte Erfassung der zwei Betragsnennungen, keine Quest oder automatische Annahme der Einladung.
- **Zusatz** Alarics Selbstvorstellung ist eine mögliche Namensquelle. M27 `entity.sheet_set` und der Verlauf bis M31 belegen das Guthaben. M30 schließt die Wegbitte `thread.t10.3` ohne Zahlung. D sperrt `coin.gift` von Gruppenmitgliedern durch `party_custody`. Die korrekte Meldung des Erzählten und eine zulässige Gutschrift sind getrennt zu prüfen.

## Freie Erkundung und narrative Folgen

### Hazel M44 · S48 · Z108

- **A** Silke als Kundschafterin und Letia sind bei Alaric. Tudor ist als eigener Mann Letias bekannt. Der Abstieg ihrer Männer ist nachvollziehbar.
- **B** Silkes Bericht verknüpft Letias Vorwissen mit der Inschrift Hildthelm und der Treppe unter der Platte. Der Zusammenhang bleibt gespeichert.
- **Schutz** Alaric steigt nicht mit hinab. Kein zweiter kleiner Kriecher, kein Kampf, keine automatische Übergabe der Abschrift. Die Männer sind nach ihrem Abstieg keine am oberen Loch wartende Kampfgruppe.
- **Zusatz** Eine begehbare Treppenverbindung, Hinweis auf Lens and Ladle. M42 beschreibt zwei Männer, eine Frau und die Kundschafterin. Im Katalog M44 haben Silke, Letia und Tudor noch keine Personen-IDs. Ein neuer lebender Dungeon oder ein bestimmter Rang ist unbelegt.

### Hazel M62 · S63 · Z149

- **A** Die breite, bronzemarkierte Gestalt auf den Stufen ist als eigenes lebendes, anwählbares Wesen erfasst. Sie ist von `mon.shingle_crawlers` zu unterscheiden.
- **B** Der Zusammenhang zwischen dem Namen Hildthelm und dem Anhalten bzw. Abwarten der großen Gestalt bleibt erhalten.
- **Schutz** Kein Schuss oder Pfeilverbrauch, kein Angriff, kein Eigentumswechsel an der Bronze. Eira und Silke bleiben Gefährtinnen. Tudor ist bereits `npc.tudor`. Keine Kopie und kein Gegner aus dem dreifachen Klopfen.
- **Zusatz** Die Antwort aus der Tiefe, Inschrift und Rückzug Tudors durch die Tür. Die genaue Position im Türbereich ist weniger eindeutig als die Identität. Eine bestimmte Artbezeichnung, Bossstufe oder Rätselbelohnung ist unbelegt.
