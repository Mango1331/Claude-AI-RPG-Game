# Forschung I · Beleg 03 – Siedlungsbaukasten: Siedlungen mit eigener Identität

[Hauptbericht](../AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md) · [Belegordner](README.md) · [Reiche und Kulturen](04_REICHE_UND_KULTUREN.md) · [Contentbaukasten und Schemata](08_CONTENTBAUKASTEN_UND_SCHEMATA.md)

**Status:** Inhaltsvorschläge **[V]**, kein Kanon. Vertieft den bestätigten Ansatz G-K2/WELT-25 (Siedlungseigenart, ENT-155) und O-G12-A (stabile Eigenarten auch für organisch entstandene Siedlungen, ENT-185). Leitplanke aus beiden Entscheidungen: **keine automatisch gebuchten NPCs, Waren, Preise oder Aufträge** – die Eigenart ist Weltlage und Angebotsrahmen; gebucht wird nur durch tatsächliche Vorgänge (U8-Grundsatz).

---

## 1. Ausgangslage

| Baustein | Stand | Quelle |
|---|---|---|
| Größen `village`/`town`/`city`; erzählte Siedlungen sind Dörfer, bis der Inhalt etwas anderes sagt | **[P]** umgesetzt | `rules.json` `settlements`, `src/v4/settlement.js` |
| Neun Alltagsgewerbe mit Mindestgröße (Monsterteile, Apotheke, Lederer, Stall ab Kleinstadt; Arkanes ab Stadt; Schmied, Krämer, Gasthaus, Markt ab Dorf), ohne Prüfwurf bei Tag auffindbar | **[P]** | ebd. |
| Straßenbelebung nach Größe und Tageszeit; Zuschauer erst als Personen, wenn sie zählen | **[P]**; offene Stadtorte seit .278 **[K]** | ebd.; Fachplan B 1C |
| Narrator: „A town or city is lived in … ordinary trades easy to find by day“ | **[P]** | Narratorvertrag v4 Z. 142 |
| Lorebook-Gerüst „Settlement body“: PURPOSE, SITE, ECONOMY, AUTHORITY, PRESSURE, TEXTURE, CONNECTIONS; „Create only as much as the scene needs“ | **[P]** | Lorebook v0.14 #29 |
| G-K2: `locations[].character = {specialty, custom, landmark, trades, specialists}` für die acht Inhaltssiedlungen; Kontextzeile in `SETTLEMENT LIFE` beim ersten Besuch (25–35 Tokens) | **[Z]** Richtung beschlossen, nicht umgesetzt | Fachplan G §7.1, ENT-155 |
| O-G12-A: kleiner deterministischer Katalog für neue Siedlungen (Seed + ID), nur Erzählmerkmale und Gewerbebetonung, belegte Entwicklung darf ergänzen | **[Z]** | ENT-185 |
| Spielerwunsch: „steht Glassmere als Siedlung drinnen. sollte das nicht eine Großstadt sein?“ | **[W]** User21 | Forschung G Beleg 02 |

**Befund:** Heute unterscheiden sich Siedlungen mechanisch nur nach Größe. Alles Weitere erfindet der Narrator je Szene neu – mit dem Risiko, dass Ashbridge bei jedem Besuch eine andere Stadt ist, und ohne Bezug zur Reichskultur.

---

## 2. Leitprinzipien [V]

1. **Zweck vor Dekor.** Jede Siedlung existiert, weil etwas sie trägt (Furt, Erz, Markt, Tempel, Garnison). Aus dem Zweck folgen Gewerbe, Probleme und Menschen (Lorebook #29).
2. **Ein Druck, eine Eigenart, ein Bild.** Beim ersten Besuch genügen drei Sätze: wofür der Ort lebt, was ihn gerade drückt, woran man ihn erkennt. Mehr nur, wenn das Spiel es verlangt.
3. **Wachsen statt ausfüllen.** Was das Spiel etabliert (ein Laden, eine Wirtin, ein Streit), wird gebucht und bleibt. Keine Pflicht, jede Siedlung vollständig auszugestalten.
4. **Kultur aus Lebensbedingungen.** Bräuche entstehen aus Arbeit, Gefahr, Glauben und Geschichte des Ortes, nicht aus Klischees (Lorebook #4).
5. **Sichtbar ohne neue Mechanik.** Unterschiede zeigen sich in Begrüßung, Preisgespräch, Umgang mit Rang und Gilde, Geräuschen, Speisen, Baustoffen – alles erzählbar.
6. **Mechanik nur über vorhandene Wege.** Spezialisten und Lehrpersonen mit Sonderware oder -technik nur als Weltanker (G-M3, Fachplan E C2); Feste später über den Kalender (WELT-21); keine Preisbuchung durch Eigenart.

---

## 3. Die Siedlungskarte (kombinierbare Module)

| Modul | Frage | Beispielwerte | Umsetzung |
|---|---|---|---|
| **Zweck** | Warum lebt man hier? | Furt, Brückenzoll, Erz, Markt, Tempel, Garnison, Fischerei, Akademie, Pass | C (Lore/`character`) |
| **Lage** | Wasser, Gelände, Schutz | Flussbiegung, Hügelsporn, Seeufer, Waldrand, Passfuß | C |
| **Größe** | Engine-Größe | Weiler/Dorf → `village`, Kleinstadt → `town`, Stadt/Hauptstadt → `city` | E0 (vorhanden) |
| **Herrschaft/Gesellschaft** | Wer entscheidet? | Grundherr, Stadtrat, Krone, Tempel, Akademie, Garnison, Kompanie, Freibauern, Sippen | L/N (§5) |
| **Wirtschaft** | 1–3 Lebensgrundlagen, was muss eingeführt werden? | Korn + Mühle, Erz + Holzkohle, Fisch + Salz | C (`character.trades` betont vorhandene Gewerbe) |
| **Spezialität** (G-K2) | Was kann nur dieser Ort? | Kristallschliff, Grubenlampen, Räucheraal | C (`character.specialty`) |
| **Brauch** (G-K2) | Was tun Einheimische, das Fremde bemerken? | Glockenzeichen, Gästezeichen, Totenwache | C (`character.custom`) |
| **Wahrzeichen** (G-K2) | Woran erkennt man den Ort von weitem? | Brücke, Turm, Kuppel, alte Linde | C (`character.landmark`) |
| **Druck** | Was ist gerade schwierig? | Wölfe am Pferch, Steuerbote, Hochwasser | N (Erzählsaat), später B-Gerüchte |
| **Textur** | Sinneseindrücke | Gerberlohe, Glocken, Kalkstaub | N |
| **Haltung zu Abenteurern** | gebraucht, geduldet, gefürchtet? | Grenzstadt: gebraucht; Akademiestadt: nützlich, aber laut | N |
| **Verbindungen** | Wegkanten, Abhängigkeiten | W2 zum Steinbruch, W4 zur Hauptstadt | C (Wegkante, Beleg 01) |
| **Lehrperson/Spezialist** | Gibt es jemanden Besonderes? | Veteran, Kristallschleiferin | EP (Weltanker `teacher`/`specialist`) |
| **Gerüchtekeime** | Was erzählt man sich? | „Lichter im Moor“ | EP (Fachplan B 3A, Ortskunde `localLore`) |
| **Fest** | Wann feiert man? | Erntedank, Mauerfest | EP später (Kalender WELT-21) |
| **Konflikt** | Wer streitet worum? | Wasserrecht, Steinbruchrecht | N/L |
| **Ortsrecht** (extern, [Beleg 09](09_EXTERNE_INSPIRATION_UND_QUELLEN.md) IX-02) | Welche örtliche Regel verrät ein Alltagsproblem? | „Nach dem Abendläuten setzt keine Fähre über“ (nächtliche Strömung, Schmuggel) | N/L |
| **Abenteuerkeime** | Was könnte jemand brauchen? | Vermisstensuche, Begleitschutz | N (privat) / EP (Fachplan D, Gilde nur in Städten) |

**Mindestumfang beim ersten Besuch [V]:** Zweck + Spezialität + Wahrzeichen (oder Brauch) + ein Druck. Das entspricht der G-K2-Zeile (25–35 Tokens) und lässt alles andere offen.

---

## 4. Siedlungsarten

Jede Art nennt die vom Auftrag geforderten Felder. Gewerbe mit **(P)** existieren als Engine-Gewerbe mit Mindestgröße; andere sind Erzählgewerbe ohne Engine-Funktion. „Private Arbeit“ ist frei vereinbarte Arbeit ohne Gildencredit (Kanon §6); Gildenaufträge gibt es nur, wo eine Gildenhalle ist (jede menschliche Stadt und Hauptstadt, Kanon).

### 4.1 Dorf und Weiler (`village`)

| Feld | Inhalt |
|---|---|
| Gewerbe | Ackerbau, Vieh, Mühle, Schmied (P), Schenke mit Kammern (P), Markt-/Lebensmittelstände (P), Krämerstube (P), Köhler, Imker, Weberin, Kräuterkundige, Fährmann (am Fluss) |
| Alltagsprobleme | Wildschweine im Korn, Fuchs im Hühnerstall, Wolf am Pferch, gesprungener Mühlstein, verdorbener Brunnen, krankes Vieh, verirrtes Kind, Abgabentermin, Hochwasser, Streit um ein Grenzstück |
| Typische NPCs | Dorfälteste oder Schulze, Müllerin, Schmied, Schäfer mit Hunden, Wirtin, Schreinhüter, Kräuterkundige, Förster, Bote des Grundherrn, durchziehender Kesselflicker |
| Architektur | Holz, Lehm, Fachwerk oder Feldstein je nach Landschaft; Strohdach; Dorfplatz mit Baum oder Brunnen; Schrein statt Tempel; Pferche; im Grenzland Palisade und Fluchtturm |
| Lokale Bräuche | Flurbegehung zur Grenzmarkierung; Brot für den ersten Fremden des Jahres; Glocke oder Horn bei Nebel; Opfergabe am Waldrand vor dem Holzschlag |
| Handel | Lebensmittel, Unterkunft, Reparatur, Tausch von Fellen gegen Vorräte; wenig Münze; **kein Monsterteile-Ankauf** (erst ab Kleinstadt, P) |
| Gerüchte | Lichter im Moor; ein Wolf mit Halsband; der alte Stollen „pfeift wie ein Mensch“; ein Händler kam nicht wieder |
| Feste | Saat- und Erntefest, Schlachtfest, Schreinfest, Mittsommerfeuer |
| Regionale Konflikte | Weiderecht mit dem Nachbardorf, Holzrecht gegen den Grundherrn, Wilderei, alte Familienfehde |
| Passende Abenteuer | private Schädlingsjagd, Vermisstensuche, Nachtwache am Pferch, Begleitung zum Markt, Ursache eines verdorbenen Brunnens, Vermittlung im Wasserstreit |
| Lehrpersonen/Spezialisten | alter Veteran (einfache Kampftechnik F), Jägerin (Spuren, Bogen), Kräuterkundige (Heilkunde als Wissen), Schäfer (Tierkunde) |

### 4.2 Kleinstadt und Marktflecken (`town`)

| Feld | Inhalt |
|---|---|
| Gewerbe | Wochenmarkt (P), Monsterteile-Händler (P), Apotheke (P), Lederer/Schneider (P), Stall mit Fuhrwerken (P), Bäcker, Brauer, Böttcher, Gerber, Schreiber, Zöllner, Barbier-Wundarzt |
| Alltagsprobleme | Taschendiebe am Markttag, Feuer in der Gerbergasse, betrügerische Waage, Schuldner, Steuerbote, Zunftstreit, Brückenmaut, ansteckendes Fieber |
| Typische NPCs | Marktvogt, Ratsherrin, Ratsschreiber, Wirt der Poststation, auswärtige Händler, wenige Stadtwachen, Zunftmeister, Pfandleiherin, Wundarzt |
| Architektur | Marktplatz mit Waage und Laube, Rathaus, Tempel oder große Kapelle, Graben oder niedrige Mauer, Ladenfronten im Erdgeschoss |
| Lokale Bräuche | Marktfrieden (Waffen am Markttag verschnürt), Ausrufer, Schandstein, Handschlagkauf vor dem Marktvogt |
| Handel | Wochenmarkt mit Umland-Waren, lokale Spezialität, Ankauf von Fellen und Monsterteilen (P), einfache Ausrüstung |
| Gerüchte | Preise, Ratsgerede, Fremde in der Herberge, ein Bankrott |
| Feste | Jahrmarkt, Zunftfest, Gründungstag |
| Regionale Konflikte | Marktrecht gegen den Grundherrn, Konkurrenz mit dem Nachbarmarkt, Wegezoll |
| Passende Abenteuer | Diebstahl aufklären, Fuhrwerk schützen, Schmuggler stellen, Marktfrieden sichern, Kurierdienst |
| Lehrpersonen/Spezialisten | Fechtmeister der Bürgerwehr, Wundarzt, Fuhrmeister, Schreiber (Lesen, Karten) |

### 4.3 Handelsstadt (`city`)

| Feld | Inhalt |
|---|---|
| Gewerbe | Handelshäuser, Lagerhäuser, Geldwechsel, Karawanserei, Fuhrunternehmen, Kartenzeichner, Auktionshaus, Dolmetscher, Gasthöfe aller Ränge, alle Engine-Gewerbe (P) inklusive Arkanes |
| Alltagsprobleme | Wegelagerer auf den Zufahrten, Fälschungen, Wucher, Speicherbrand, verspätete Karawanen, Schulden ganzer Häuser |
| Typische NPCs | Kaufherrin, Karawanenführer, Agent eines Handelshauses, Zöllner, Wechsler, Hehler, Lagermeister, ausländische Händler (auch aus Monsterreichen, wo Handel kanonisch möglich ist) |
| Architektur | Kontorhäuser mit Hauszeichen, Markthallen, Zolltore, gepflasterte Hauptstraßen, Speicher an Fluss oder Straße |
| Lokale Bräuche | Siegel und Zeugen bei jedem großen Kauf, Messegericht, Hauszeichen statt Hausnummern, Gastgeschenke unter Kaufleuten |
| Handel | breite Auswahl, **Spezialisten mit höherer Rang-/Qualitätsgrenze** (Fachplan E C2, Weltanker `specialist`), Karten (`place.reported how: written`), seltene Materialien |
| Gerüchte | eine Karawane überfällig; ein Haus vor dem Ruin; ein Ruinenfund wird versteigert; Dominion-Obsidian billig wie nie |
| Feste | Messe, Ankunft der großen Karawane, Gildentag der Kaufleute |
| Regionale Konflikte | Handelshäuser gegeneinander, Zollstreit mit dem Nachbarreich, Streit um Handel mit Monsterreichen |
| Passende Abenteuer | Karawanenschutz (Fachplan D Phase 2), Fälschung aufdecken, Beschaffung seltener Materialien, Bergung einer verlorenen Ladung |
| Lehrpersonen/Spezialisten | Kartografin, Gutachter für Funde, Waffenhändler mit E-Ware, Übersetzerin für Sprachen der Monsterreiche |

### 4.4 Grenzstadt (`town`/`city`, typisch Duskreach)

| Feld | Inhalt |
|---|---|
| Gewerbe | Garnison, Waffenschmiede, Monsterteile (P) mit guten Preisen, Söldnerkompanien, Gerber, Feldscher, Spähdienst, Palisadenbau, Pferdezucht |
| Alltagsprobleme | Übergriffe aus Wald, Moor und Hügeln (Kanon „a daily fact“), Personalmangel, Deserteure, Schmuggel, Flüchtlinge, Lösegeldforderungen |
| Typische NPCs | Garnisonshauptmann, Söldnerführerin, Gildenvertreter, Grenzjäger, Feldscher, Waffenschmiedin, Spitzel, Witwen und Waisen |
| Architektur | starke, oft ausgebesserte Mauern (Kanon), Wachtürme, Signalglocken und Feuerbecken, Fluchtburg, Ställe, Gedenksteine |
| Lokale Bräuche | Glockensignale für Gefahr, Gedenksteine mit Namen, Waffenpflicht der Bürger, „wer an der Mauer flickt, isst umsonst“ |
| Handel | Monsterteile, Waffen und Rüstung, Heiltränke, Söldnerdienste, Spähberichte gegen Geld |
| Gerüchte | Bewegungen jenseits der Grenze, ein Gehöft steht leer, ein Tier meidet jede Falle |
| Feste | Mauerfest (Jahrestag einer abgewehrten Belagerung), Totenwacht |
| Regionale Konflikte | Garnison gegen Stadtrat, Söldner gegen Bürger, Grenzrecht gegenüber dem Dominion |
| Passende Abenteuer | Jagdaufträge der Gilde, Patrouille begleiten, Vermisste suchen, Grenzzwischenfall unterhalb eines Krieges klären |
| Lehrpersonen/Spezialisten | Veteran mit E-Technik (Kanon: starke B/A-Militärs; ein E-Lehrer ist plausibel), Grenzjägerin (Monsterwissen), Feldscher |

### 4.5 Bergbausiedlung (`village`/`town`)

| Feld | Inhalt |
|---|---|
| Gewerbe | Bergleute, Feuersetzer (Gestein durch Feuer mürbe machen – ohne Schießpulver), Schmelzhütte, Köhler, Grubenzimmerleute, Schmied (P), Erzprüfer, Salzsieder (bei Salz), Steinmetze (bei Steinbruch) |
| Alltagsprobleme | Einsturz, schlechte Wetter (Grubenluft), Wassereinbruch, Tiere oder Monster in alten Stollen, Lohnstreit, Erzdiebstahl, erschöpfte Ader, bei Mana-Adern seltsame Ausströmungen |
| Typische NPCs | Steiger, Knappe, Grubenwitwe, Erzprüferin, Bergrichter, Kneipenwirt, Glücksritter, Kristallschürfer (Caelreth) |
| Architektur | Stollenmundlöcher, Halden, Wasserräder, Knappenhäuser am Hang, Schmelzhütten, Zechenkapelle |
| Lokale Bräuche | Klopfzeichen vor der Einfahrt, nicht pfeifen unter Tage, Grubenlicht-Segen, eine Lampe brennt für die Verschütteten |
| Handel | Erz, Metall, Werkzeug, Grubenlampen, Kristalle |
| Gerüchte | Klopfen aus verschütteten Strecken, eine neue Ader, ein Stollen „atmet“ |
| Feste | Schichtende vor dem Winter, Erzweihe |
| Regionale Konflikte | Grubenherr gegen Knappen, Krone gegen Privatrecht, Akademie gegen freie Schürfer |
| Passende Abenteuer | Rettung Verschütteter, Ursache in alten Stollen (gewöhnlicher Ort, kein System-Dungeon ohne Etablierung, Kanon §7), Lohnkasse schützen, Sabotage aufklären |
| Lehrpersonen/Spezialisten | Erzprüferin (Materialkenntnis), Feuersetzer, Grubenheiler |

### 4.6 Hafenstadt: Fluss-, See- und (ferne) Meereshäfen

**Kanonische Einschränkung:** Spiel über Land, Küsten nur an fernen Rändern. „Hafenstadt“ heißt deshalb im Spielgebiet **Flusshafen oder Seehafen**; Meereshäfen sind nicht etabliert. .278 kennt bereits *quay, dock, harbour, wharf, ferry, landing* als offene Stadtorte (`rules.json` `open_words`).

| Feld | Inhalt |
|---|---|
| Gewerbe | Fährleute, Flößer, Treidler, Bootsbauer, Fischer, Seiler, Speicher, Zoll, Lotsen, Fischmarkt (P: Markt) |
| Alltagsprobleme | Hoch- und Niedrigwasser, Eisgang, Uferdiebe, Zollbetrug, Wasserräuber (aquatic), Brückenschaden, Fieber am Hafen |
| Typische NPCs | Hafenmeisterin, Fährmann, Flößermeister, Zöllner, Fischhändlerin, Schmuggler, Bootsbauer, Treidler |
| Architektur | Kais, Tretradkran, Pfahlhäuser, Speicher, Brücke mit Zollhaus, Bootsschuppen |
| Lokale Bräuche | erster Fang zurück ins Wasser; Lichter auf dem Wasser (vgl. G-K2-Beispiel); Wettrudern |
| Handel | Fisch, Salz, Holz, Waren von stromauf/stromab, Bootsfahrten (Reisemittel, Beleg 01) |
| Gerüchte | etwas Großes im tiefen Wasser, ein gesunkener Kahn mit Ladung, ein Schmugglerversteck im Schilf |
| Feste | Eisgangfest, Regatta, Flusssegen |
| Regionale Konflikte | Stapelrecht (Waren müssen hier angeboten werden), Fährrecht, Zoll |
| Passende Abenteuer | Bergung, Wasserräuber, Schmuggler, Fähre begleiten |
| Lehrpersonen/Spezialisten | Lotsin (Flusskunde, Wegwissen), Bootsbauer, Kartograf |

### 4.7 Akademiestadt (`city`, typisch Caelreth)

| Feld | Inhalt |
|---|---|
| Gewerbe | Kollegien, Bibliotheken, Schreibstuben, Kristallschleifer, Alchemisten, Instrumentenbauer, Papiermacher, Buchbinder, Arkanes (P), Prüfungsamt, Studentenherbergen, Pfandhäuser |
| Alltagsprobleme | Studentenschulden, Laborunfälle, gestohlene Notizen, Prüfungsbetrug, rivalisierende Schulen, Manaschwankungen nach Experimenten |
| Typische NPCs | Magistra, Bibliothekar, arme und reiche Studenten, Laborgehilfe, Prüfer, Mäzen, Reagenzienhändlerin, Kristallschleiferin |
| Architektur | Kollegienhöfe, Türme, Observatorium, Bibliothek, verstärkte Labormauern, Prüfungssaal |
| Lokale Bräuche | Prüfungsprozession, öffentliche Disputation auf dem Platz, Farben und Siegel der Kollegien, Gebühr fürs Zuhören |
| Handel | Reagenzien, Primer und Manuale, Skill Stones (Studium und Handel kanonisch in Caelreth), Kristalle, Abschriften, Gutachten |
| Gerüchte | ein verbotener Lesesaal, eine verschwundene Studentin, ein Experiment lief schief, eine Gesandte des Fang Court zu Gast |
| Feste | Semesterbeginn, Lichterfest der Kollegien, Disputationstag |
| Regionale Konflikte | Kollegien untereinander, Akademie gegen Stadt (Steuern, Rechte), Akademie gegen Gilde (Dungeonzugang, vgl. Glimmerdeep `control` [P]), Wissen als Eigentum |
| Passende Abenteuer | Proben beschaffen, Forscher schützen, Diebstahl aufklären, Recherche (Fachplan D LEARN) |
| Lehrpersonen/Spezialisten | Magistri mit E-Techniken (Gebühr/Aufnahme), Bibliothekarin (Legenden, Wissen), Kristallschleiferin (Anfertigung G-M4) |

### 4.8 Religiöses Zentrum und Pilgerort (typisch Valedorn)

| Feld | Inhalt |
|---|---|
| Gewerbe | Tempel, Heilerorden, Hospiz, Pilgerherbergen, Devotionalienhändler, Kerzenzieher, Steinmetze, Schreiber, Apotheke (P) |
| Alltagsprobleme | Überfüllung zu Festzeiten, falsche Reliquien, Fieber unter Pilgern, Streit der Orden, politische Einflussnahme, die Kosten einer Seelenrückführung (Kanon: selten und extrem teuer) |
| Typische NPCs | Hohepriesterin, Heilerbruder, Tempelwächter (Kanon: Alderwatch), Pilger, Bettler, Reliquienhändler, Novizin, Stifter |
| Architektur | großer Tempelbezirk mit Säulenhöfen, Heilgärten, Glockentürmen, Prozessionsstraße, Grabfelder |
| Lokale Bräuche | Pilgerzeichen am Hut, Schweigestunden, Glockenzeiten, Waschungen, Totenwache |
| Handel | Heilung als Dienst, Tränke, Pilgerzeichen, Segnungen nur als Erzählung (keine Wirkung ohne Engine) |
| Gerüchte | eine Wunderheilung, eine alte Gruft hat sich geöffnet, ein Orden sammelt Waffen |
| Feste | Prozessionen, Fast- und Festtage, Totengedenken |
| Regionale Konflikte | Orden gegen Orden, Tempel gegen Krone (Kanon: einflussreich, keine Theokratie), Pilgerstrom gegen Stadtverwaltung |
| Passende Abenteuer | Pilger begleiten, Gruft räumen im Auftrag der Wächter (Kontrollmodell wie Old Crown, ohne diesen zu ändern), Reliquie zurückholen, Fälscher entlarven |
| Lehrpersonen/Spezialisten | Heilerin, Tempelwächterin mit Schutztechnik (vgl. Beispiel Schwester Ilse [B]), Archivar |

### 4.9 Landwirtschaftlich geprägte Region (Landschaftstyp, nicht Einzelort)

| Feld | Inhalt |
|---|---|
| Gewerbe | Kornbauern, Winzer, Obstbauern, Viehzüchter, Imker, Mühlen, Märkte, Saisonarbeiter, Viehhändler |
| Alltagsprobleme | Dürre, Hagel, Insektenschwärme (arthropod), Wildschweine, Viehseuche, Abgaben, fehlende Erntehelfer, Viehdiebe |
| Typische NPCs | Großbauer, Gutsverwalter, Saisonarbeiterin, Wanderprediger, Viehhändler, Hirtin, Steuereintreiber |
| Architektur | Höfe, Scheunen, Feldkapellen, Mühlen, Hecken, Bewässerungsgräben, terrassierte Hänge |
| Lokale Bräuche | Erntekrone, Viehsegen beim Austrieb, Feuer in der kürzesten Nacht |
| Handel | Getreide, Wein, Vieh, Wolle, saisonabhängig |
| Gerüchte | ein Feld, das nachts glimmt; verschwundenes Vieh; ein Bauer fand alte Münzen beim Pflügen |
| Feste | Erntefest, Weinlese, Viehmarkt |
| Regionale Konflikte | Grundherr gegen Bauern, Wasser- und Weiderechte, Viehtrieb durch fremde Fluren |
| Passende Abenteuer | Ernteschutz, Viehdiebe, Ursache eines Schwarms (Nest), Viehtrieb begleiten |
| Lehrpersonen/Spezialisten | Viehheilerin, Jäger, Veteran |

### 4.10 Siedlungen der Monsterreiche (Ausblick, siehe Beleg 04)

Vorstellbar, aber in frühen Kampagnen fern (W5+): **Halteplätze des Dominion** (eidgebundene Lager um Schwefel- und Obsidianfelder, Linienherr als Autorität) und **Hof-Haine des Court** (Revier einer Linie, ausgehandelter Zutritt). Menschen erleben sie zuerst an **Grenzmärkten** (§5, Typ 10).

---

## 5. Gesellschaftsstrukturen (Herrschaftsformen)

| # | Form | Wer entscheidet | Recht und Strafe | Haltung zu Gilde/Abenteurern | Spielwirkung für Alaric |
|---|---|---|---|---|---|
| 1 | **Grundherrschaft** | Herr oder Herrin, Vogt | Herrengericht, Bußen, Frondienst | misstrauisch, aber zahlt für Problemlösung | Erlaubnis für Jagd im Herrenwald nötig; Ärger mit dem Vogt hat Folgen |
| 2 | **Freie Stadt (Charta)** | Rat der Zünfte/Patrizier | Stadtrecht, Bürgerrecht, Stadtwache | geduldet, besteuert, vertragsfreundlich | Verträge zählen, Waffen am Markttag verschnürt |
| 3 | **Krondomäne/Königsstadt** | königliche Beamte | Kronrecht, starke Ordnung | große Gildenhalle, formelle Haltung | Papiere und Siegel zählen; Patronage öffnet Türen |
| 4 | **Tempelland** | Kapitel, Hohepriesterin | Kirchenrecht, Asyl im Tempel | Abenteurer als Schützer von Pilgern | Gewalt im Tempelbezirk wiegt schwer; Heilung leicht erreichbar |
| 5 | **Akademieland** | Kollegium, Rektor | Statuten, Disziplinargericht | Abenteurer als bezahlte Sammler und Begleitschutz | Zugang zu Wissen gegen Gebühr/Aufnahme; Dungeonzugang über die Akademie |
| 6 | **Garnisonsort** | Kommandant | Kriegsrecht bei Gefahr | gebraucht, geschätzt | Hilfe ist willkommen; Befehle in Notlagen |
| 7 | **Kompanie-/Zechenort** | Handelshaus, Grubenherr | Vertragsrecht, Hausordnung | Abenteurer als Auftragnehmer | Kompanieladen, eigene Wachen, Lohnstreit |
| 8 | **Freibauern-Genossenschaft** | Versammlung, gewählter Schulze | Gemeinderecht, Ausgleich | pragmatisch, wenig Münze | Bezahlung in Naturalien, Gastrecht |
| 9 | **Sippen und Talschaften** | Älteste, Familienhäupter | Fehde und Sühnegeld | vorsichtig gastfreundlich | Gastrecht bindet beide Seiten; Blutschuld als Konflikt |
| 10 | **Grenzmarkt unter Vertrag** | Marktherr beider Seiten, Eidzeugen | Marktfriede, Vertragsrecht | neutral, Gilde nur Gast | Waffenruhe, Dolmetscher, Handel mit Sapienten |
| 11 | **Linienhalt des Dominion** | Linienherr, Eidhalter | Eid, Stärke, Revierrecht | formell, Rang zählt | Eide sind bindend; Rang wird geprüft |
| 12 | **Hof-Hain des Court** | Revierinhaber einer Linie | Gefallen, Herausforderung, alte Pakte | ausgehandelt | Zutritt erbitten; ein Gefallen bindet |

Formen lassen sich mischen (Freie Stadt mit Tempelbezirk und Akademieviertel). **Keine politische Hintergrundsimulation:** Die Herrschaftsform ist Weltlage; Änderungen nur durch Nutzerentscheidung oder tatsächlich gebuchte Ereignisse (ENT-08, ENT-66).

---

## 6. Reichsfarbe: dieselbe Siedlungsart in drei Reichen [V]

| Merkmal | Valedorn Crown | Caelreth | Duskreach |
|---|---|---|---|
| Baustoff und Bild | Kalkstein, Fachwerk, Ziegeldächer, Wappen über Toren | Schiefer, Glas, Türme, Siegel an Türen | Feldstein aus Steinbrüchen, Palisaden, Wachtürme, ausgebesserte Mauern |
| Geräusche | Tempelglocken, Marktausrufer | Disputationen, Glockenspiele der Kollegien | Signalhörner, Schmiedehämmer |
| Autorität im Alltag | Patron, Siegel, Herkunft | Prüfung, Zeugnis, Kollegium | Waffenruf, Vertrag, Garnison |
| Umgang mit Rang | Rang verschafft Zugang zu Patronage | Rang ohne Wissen zählt wenig | Rang zählt, weil er schützt |
| Umgang mit der Gilde | geordnete Partnerschaft, große Halle | Konkurrenz um Dungeonrechte und Wissen | Lebensader; Gildenhalle als zweite Garnison |
| Begrüßung eines Fremden | „Wessen Mann seid Ihr?“ (Herkunft, Patron) | „Von welchem Haus/Kolleg?“ (Bildung) | „Was kannst du?“ (Nutzen) |
| Typische Speise | Brot, Bier, Flussfisch, Festtagsbraten | Feine Küche der Kollegien, Kräuterwein | Räucherfleisch, Eintopf, Wild aus Jagden |
| Was man fürchtet | Ungnade, Seuche, Missernte | Unfälle, Wissensverlust, Ruin | Übergriffe, Krieg mit dem Dominion |

---

## 7. Differenzhebel ohne neue Mechanik [V, N]

| Hebel | Beispiel A | Beispiel B | Beispiel C |
|---|---|---|---|
| **Klang** | Glocken jede Stunde | Hämmer und Horn | Wasser, Rufe der Fährleute |
| **Geruch** | Gerberlohe | Kalkstaub und Rauch | Fisch und Teer |
| **Licht** | Laternen bis Mitternacht | Fenster früh dunkel | Feuerbecken auf der Mauer |
| **Begrüßung** | Herkunft erfragen | Nutzen erfragen | Gastgeschenk erwarten |
| **Preisgespräch** | fester Preis, Aushang | Feilschen gehört dazu | Tausch statt Münze |
| **Umgang mit Waffen** | verschnürt am Markttag | offen getragen | beim Wirt abgegeben |
| **Umgang mit Rang/Gilde** | Plakette öffnet Türen | Plakette egal, Zeugnis zählt | Plakette weckt Erwartungen |
| **Ortswort** | eigener Gruß/Fluch | eigener Name für die Gilde | Spitzname für Abenteurer |
| **Kleidung** | Farben der Zünfte | Roben und Siegel | Leder und Fellkragen |
| **Zeitrhythmus** | Markttag, Gebetszeiten | Schichtwechsel | Gezeiten des Flusses, Fährzeiten |
| **Tabu** | nicht pfeifen unter Tage | nicht über den Brunnen sprechen | nicht nach Gefallenen fragen |
| **Stolz** | die alte Brücke | die Bibliothek | die Mauer, die nie fiel |

**Regel für den Narrator (Entwurf):** Höchstens zwei Hebel je Szene, konsistent zur gebuchten Eigenart. Ein Hebel, der einmal etabliert ist, bleibt.

---

## 8. Katalogvorschlag für organisch entstandene Siedlungen (O-G12-A)

Deterministische Auswahl aus **Seed + Orts-ID** beim `place.created` einer Siedlung (Fachplan G §7.1), gewichtet nach Reich und Landschaft (Beleg 01 §5). Nur Erzählmerkmale und eine Gewerbebetonung; keine Spezialisten mit Sonderware, keine NPCs, keine Preise. Die Werte sind **englische Narratorzeilen** (Avereth erzählt Englisch), hier als Vorschlag.

### 8.1 Spezialität (`specialty`)

| # | Wert | passt besonders |
|---|---|---|
| 1 | smoked river eel and pike | Fluss, Valedorn |
| 2 | alder-wood mill wheels and water piles | Fluss/Aue |
| 3 | sheep's cheese and coarse wool | Hügel |
| 4 | charcoal for the smithies downriver | Wald |
| 5 | honey and beeswax candles | Feld/Waldrand, Tempelnähe |
| 6 | cut building stone from the hill quarry | Hügel, Duskreach |
| 7 | peat bricks and bog-iron | Moor |
| 8 | cider from the old orchards | Feld, Duskreach |
| 9 | reed thatch and woven baskets | See/Aue |
| 10 | horse-breeding for the garrisons | Ebene, Duskreach |
| 11 | dyed cloth in dark alder-bark colours | Aue, Valedorn |
| 12 | lamp oil pressed from seeds | Feld |
| 13 | glass beads from lakeshore sand | See, Caelreth |
| 14 | herb gathering for the academies' apothecaries | Waldrand, Caelreth |
| 15 | salt from a brine spring | Hügel/Ebene |
| 16 | hides and bone glue from hunters' catches | Grenzland |

### 8.2 Brauch (`custom`)

| # | Wert |
|---|---|
| 1 | a horn is blown at dusk so that herders and hunters come in before dark |
| 2 | every stranger is offered water before they are asked their name |
| 3 | names of the dead are cut into the lintel of the shrine |
| 4 | the first catch or cut of the season is given back to the river or the wood |
| 5 | no one whistles near the old well |
| 6 | weapons are left at the door of the alehouse |
| 7 | children wear a bell on their belts in the fog season |
| 8 | disputes are settled on the bridge, never in a house |
| 9 | a lamp burns in one window all night for travellers still on the road |
| 10 | bread is baked once a week in a shared oven, and the baker hears all the news |
| 11 | a stone is added to the boundary cairn by everyone who comes home from a long journey |
| 12 | hunters hang a feather at the door for each beast they did not kill |
| 13 | guests are seated facing the door, so they may leave freely |
| 14 | newcomers help mend the fence or wall before they are trusted |
| 15 | the village elder reads the weather from the swallows and announces it at noon |
| 16 | coins are never handed over directly, but laid on the table |

### 8.3 Wahrzeichen (`landmark`)

| # | Wert |
|---|---|
| 1 | a lightning-split oak on the green |
| 2 | a squat watchtower older than the houses around it |
| 3 | a mill with three wheels on a fast stream |
| 4 | a stone bridge with a shrine at its middle |
| 5 | a ring of standing stones above the fields |
| 6 | a great barn with a carved gable |
| 7 | a well with a bronze lid chained shut |
| 8 | a gallows hill that no one has used in living memory |
| 9 | a ruined manor house at the end of the lane |
| 10 | a ferry landing with a bell on a post |
| 11 | a hillside covered in old spoil heaps |
| 12 | a shrine of white stones at the crossroads |
| 13 | a palisade with a gate of blackened timber |
| 14 | a pond where the village geese are kept |
| 15 | a tall beacon post on the nearest hill |
| 16 | a meeting tree hung with ribbons |

### 8.4 Regeln [V]

- **Stabil:** dieselbe ID ergibt dieselben Werte (Swipe, Reload, Revision). Kein Neuwürfeln je Besuch (O-G12-A).
- **Ergänzbar:** Was das Spiel später etabliert (ein neuer Brauch, eine Spezialität), wird als Fakt gebucht und ergänzt die Eigenart; die Katalogwerte bleiben erhalten.
- **Widerspruchsregel:** Etabliert die Erzählung **vor** der Katalogauswahl etwas anderes (zum Beispiel weil die Siedlung schon in einer früheren Antwort beschrieben wurde), gilt das Etablierte; die Engine wählt nur für leere Felder.
- **Hash-Lesart:** Ziehung per Modulo bzw. festem Suffix (TECH-18, G-44).

---

## 9. Vorschläge für die acht Inhaltssiedlungen (G-K2-Felder)

Alle Werte **[V]**, als Diskussionsgrundlage; keiner widerspricht einer kanonischen Aussage. Die zwei Sitze der Monsterreiche sind in frühen Kampagnen fern und brauchen ihre Eigenart erst später.

| Ort | `specialty` | `custom` | `landmark` | Betonte Gewerbe | Begründung aus dem Kanon |
|---|---|---|---|---|---|
| **Alderwatch** (Valedorn, Startstadt) | alder-wood joinery for mill wheels and river piles, and the dark cloth dyed with alder bark | at dusk the temple wardens ring the west gate shut; latecomers must name their business at the wardens' lodge | the old west watchtower, older than the walls, facing the road to the ruined chapel | leather, apothecary | Tempelwächter kontrollieren Old Crown [P]; Valedorn: Tempel, Straßen, Flusshandel [K] |
| **Glassmere** (Caelreth, Startstadt) | crystal cutting and lens grinding for the academies | lanterns are set on the mere the night after a full moon for those the water took | the observatory dome above the lake | arcane, leather | G-K2-Beispiel [B] übernommen; Akademie hält Glimmerdeep [P]; Caelreth: Akademien, Kristall, Skill Stones [K] |
| **Ashbridge** (Duskreach, Startstadt) | monster-hide tanning and bone-glue works for the realm's armourers | returning hunters touch the scorched beam set into the bridge parapet for luck | the stone bridge with a blackened old timber beam in its parapet | monster_parts, smith | Duskreach lebt von Monsterjagd und Monstermaterial [K]; Name legt eine Brücke nahe |
| **Crownheart** (Hauptstadt Valedorn) | the royal mint and the great hospices of the healer orders | petitions are read aloud on the court steps every seventh day | the great temple's bell towers above the river harbour | alle | Valedorn: Hof, Tempel, Heiler, Handel [K] |
| **Asterhall** (Hauptstadt Caelreth) | the great archives and the Skill-Stone exchange | a scholar's first treatise is nailed to the hall door for a month of public dispute | the star-roofed college hall | alle | Caelreth: Archive, Skill-Stone-Handel, alte Magierfamilien [K] |
| **Blackgate** (Hauptstadt Duskreach) | armouries and the court for mercenary contracts | the black gate is closed only when the eastern beacons burn | the black-iron gate in the eastern wall | alle | Duskreach: Garnisonen, Söldner, Grenze nach Osten [K] |
| **Cinder Throne** (Sitz Dominion) | obsidian, sulphur and drake-scale trade under oath | visitors swear guest-oath on a warm stone before they pass the outer ring | the throne hall cut into a dormant caldera | – | Dominion: Eide, Blutlinien, vulkanisch [K] |
| **Thornheart** (Sitz Court) | the grove-council where lineages bargain over territory | guests carry a cut thorn as a sign of the Court's peace and give it back when they leave | a living hall of interwoven thorn and ancient trees | – | Court: ausgehandelter Status, alte Pakte, Waldgeister [K] |

**Zum Spielerwunsch User21:** Glassmere ist im Inhalt bereits `city` (größte Engine-Stufe). Die Eigenart (Kuppel, Kristallschliff, Laternenbrauch) macht die Großstadt erkennbar, ohne eine neue Größenstufe einzuführen.

**Abgleich mit natürlichen Läufen ([Beleg 10](10_ZENSUS_NATUERLICHER_WELTINHALTE.md) §5):** Mehrere Vorschläge decken sich mit unabhängig entstandenen Spielinhalten und sind deshalb besonders anschlussfähig: Ashbridge als **Flussstadt mit Gerbereien flussabwärts und Aalfischerei** (User13, 15, 19, 22) und der **aufgegebene Steinbruch** am Quarry Track als Vorgeschichte von Mossback; in Glassmere **Akademie-Blau** und feste Kluftregeln; in Alderwatch die **Tempelwächter in Grau** und Valedorns Kronämter (Kronstraßenamt, Kronobstgärten). Gleichzeitig zeigen die Läufe, warum eine feste Eigenart nötig ist: Ashbridge hatte mal eine, mal drei Brücken und mal Mauern, mal eine Palisade; die Gildenhalle wurde in zehn Läufen zehnmal anders beschrieben.

---

## 10. Beispielorte (organisch denkbar, Arbeitsnamen)

| Ort [V] | Region | Art | Zweck | Spezialität | Druck | Abenteuerkeim | Besonderheit |
|---|---|---|---|---|---|---|---|
| **Hollin's Quarry** | R1 Aschbrückenmark | Steinbruchweiler (village) | Stein für Ashbridges Mauern | gehauene Quader mit Familienzeichen | Goblins stehlen Werkzeug und Vorräte | Woher kommen die Goblins wirklich? (Mossback liegt nah, aber ein zweiter Bau wäre ein gewöhnlicher Ort) | Steinmetzin kennt alte Zeichen auf Ruinensteinen (Legendenspur) |
| **Emberleigh** | R1 | Obstdorf (village) | Cidre aus wieder bepflanzten Brandgärten | Cidre aus den alten Gärten | Wildschweine im Obstgarten (vgl. Old Splittusk [B]) | ein Keiler, den keiner erlegt | Brandmale an alten Stämmen erinnern an den Grenzkrieg |
| **Saltmoor** | R1, abgelegen | Torfstecherdorf (village) | Torf und Raseneisen | Torfziegel | Irrlichter, verschwundene Torfstecher | Wer führt Menschen ins Moor? (Geist oder Mensch?) | misstrauisch, Tausch statt Münze |
| **Alder Mill** | R2 Erlenwachtal | Mühlendorf (village) | Kornmühle am Fluss | Mühlräder aus Erlenholz | Streit um das Wasserrecht mit dem Gut flussauf | Vermittlung statt Kampf | Müllerin ist Ortskundige für die alte Westsstraße |
| **Wade's Ferry** | R2 | Fährweiler (village) | Fähre an der Furt | Fährdienste | Hochwasser, Fährmann verletzt | jemand muss die Fähre führen | Glocke am Anleger |
| **Reedholm** | R3 Glasseeland | Fischer- und Sandweiler (village) | Fisch und Glassand | Glasperlen aus Ufersand | Studenten graben ohne Erlaubnis | eine Studentin bittet um Begleitschutz zu den Quellhügeln | Seeufer-Höhlen mit Kristallkäfern (gewöhnlicher Ort) |
| **Thornward Clearing** | R5 Waldsaum | Rodungsdorf (village) | Holz und Harz | Harz für Fackeln und Siegellack | Grenzhain-Streit mit dem Court | Bote zum Gelehrtenposten | Dorfrecht verbietet das Fällen bestimmter Bäume |
| **Beaconmoot** | R4 Glutmark | Garnisonsdorf (town) | Signalfeuer und Patrouille | Signalfeuer-Holz und Pech | ein gebrochener Eid an der Grenze | Grenzzwischenfall unterhalb eines Krieges | Grenzmarkt an festen Tagen |

---

## 11. Viertel und Stadtgrundgerüst (WELT-13, gewünscht) [V]

Der Nutzerwunsch nach einem Stadtgrundgerüst (Mauer, Tore, Viertel; WELT-13, Diskussion 29.11.2026) und die GPT-Leitplanke **„keine feste Viertelzahl“** lassen sich mit dem Baukasten verbinden:

| Größe | Grundgerüst als Rahmen | Viertelarten, die zum Zweck passen | Hinweis |
|---|---|---|---|
| Dorf (`village`) | Platz, 1–2 benannte Stellen (Brunnen, Schmiede, Schenke) | – | keine Viertel |
| Kleinstadt (`town`) | Tor, Markt, 2–3 Gassen oder Viertel | Markt, Handwerk, Tempelbezirk | Gildenhalle nur, wenn die Kleinstadt Stadtrang hat (Kanon: Gildenhalle in Städten) |
| Stadt (`city`) | mehrere Tore, Markt, Gildenhalle, Viertel nach Bedarf | Markt, Handwerk, Tempel, Arme, Vornehme; **Flusshafen nur am Fluss**, Akademie nur bei Akademiestadt, Garnison nur bei Grenz-/Garnisonsstadt | Viertel entstehen erst, wenn das Spiel sie betritt (`district`), keine Vorabliste |

**Regel:** Ein Viertel ist eine Erzähleinheit mit eigener Belebung (`settlement.js`) und offener/innerer Ortsart (.278 `townExposure`). Ein „Hafen“-Viertel setzt einen etablierten Fluss oder See voraus (Küsten nur am fernen Rand). Die Eigenart (§9) bestimmt, welche Viertel bei einer Stadt zuerst plausibel sind.

---

## 12. Grenzen des Baukastens

- Kein Generator zur Laufzeit für wertvolle Inhalte (G1-B, ENT-148); der Katalog in §8 liefert nur Erzählmerkmale.
- Keine Pflichtfelder für erzählte Siedlungen außer der G-K2-Auswahl; alles andere bleibt leer, bis das Spiel es füllt.
- Keine Wirtschafts- oder Nachfragesimulation (ENT-23), keine Preisbuchung durch Eigenart oder Fest (U8-B aus Forschung B).
- Gildenhallen nur in Städten und Hauptstädten (Kanon; `branch_kinds`). In Dörfern und Kleinstädten gibt es private Arbeit.
