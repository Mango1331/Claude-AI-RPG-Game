# Forschung I · Beleg 09a – Externe Recherche: Spiele, Tabletop, Progression Fantasy und Romane

[Hauptbericht](../AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md) · [Synthese Beleg 09](09_EXTERNE_INSPIRATION_UND_QUELLEN.md) · [Belegordner](README.md)

**Herkunft und Prüfgrad.** Webrecherche eines Claude-Unteragenten am 30.11.2026: 48 Suchen, rund 100 Abrufe, 73 verwertbare Quellen. Die Prüfgrade [P], [P\*], [S] und [U] stehen im Text. Das Repository wurde dabei nur gelesen. Die Zitate stammen überwiegend aus einem zusammenfassenden Abrufwerkzeug; wörtlich geprüft hat der Unteragent nur das SWN-PDF.

**Gegenprüfung durch den Hauptautor** (eigener Abruf am 30.11.2026, Wortlaut verglichen):
- **Q21, Three Clue Rule:** „For any conclusion you want the PCs to make, include at least three clues.“ Ebenso die Begründung: drei Hinweise ergeben einen Plan und zwei Ausweichpläne, weil „your plans never survive contact with the players“. Bestätigt.
- **Q34, Bastionland „Omens“ (2022):** Die Würfel hängen von der Entfernung ab: im Feld des Mythos der höhere von 2W6, im Nachbarfeld 1W6, sonst der niedrigere von 2W6. Belegt sind auch „So you encounter the lower results before the high.“ und „If the rolled Omen has already been encountered, take the next result.“ Bestätigt.
  - **Korrigiert:** „magnet“ bezieht sich im Text auf die reisenden Ritter („Knights are a magnet for this sort of thing“), nicht auf die Mythen. Über einen Mythos heißt es, er habe „a way of bringing you to it“.
  - Laut einem Kommentar des Autors vom 11.07.2022 hat sich die Mechanik seither deutlich geändert. Q34 beschreibt also den Entwurf von 2022.
- Alle übrigen Angaben sind übernommen und nicht einzeln erneut geprüft. [S]- und [U]-Angaben bleiben unbestätigt.

**Abgleich mit dem Produktstand durch den Hauptautor**
1. **Lore-Grundlage:** Der Unteragent hat die **historische** `avereth-engine/content/lore.json` (Lore v0.8) und `monsters.json` (15 Anker) auf `main` gelesen. Maßgeblich ist die Fassung des Produkts .277: „Lore v0.8, revised with Lorebook v0.14 (five great powers …)“ mit 19 Körperbauankern. Die Lore-Aussagen, auf die sich die IX-Vorschläge stützen, stehen auch in .277:
   - Lebensspanne und soziale Stellung je Rang (`lore.lifespan_power`);
   - Caelreths geschütztes Evolutionswissen und alte Magierfamilien;
   - Duskreachs Kontrakte, Söldnerkompanien und Bündnisse;
   - der verhandelte Status des Verdant Fang Court;
   - Eid und Blutlinie im Ashen Scale Dominion;
   - der begrenzte formale Kontakt der Gilde zu Monsterreichen;
   - seltene, extrem teure Wiederbelebung.

   Die Monsteranker `goblin` und `spirit` gibt es in .277 ebenfalls.
2. **Ausnahme:** Das Zitat „persistent supernatural ecosystems … shaped by concentrated mana“ (T13) steht nur in der historischen Fassung. In .277 heißt es: „Dungeons are physical, persistent places in Avereth, arising from concentrated mana, natural phenomena, ancient civilizations or other traceable causes.“ Die Aussage von T13 trägt trotzdem.
3. **Die gemeldete Abweichung „sechs statt drei Königreiche“ ist keine offene Frage.** Die drei zusätzlichen Reiche Veyrhold, Solmere und Ilyrion gehören zum historischen Stand ([Beleg 11](11_HISTORISCHE_ENTWUERFE.md), HE-08 bis HE-11 und HE-19). In .277 steht: „The Dominion is Duskreach's most dangerous neighbor“, und Duskreachs „eastern marches face the Ashen Scale Dominion“. Frage 1 in §7 ist damit beantwortet und kommt nicht in die Entscheidungsliste des Hauptberichts.
4. **Korrigierte Verweise:**
   - Das „Sortiment nach Ort“ ist in Forschung E die Option **W2**. Ihre Richtung ist über **E-W1** bereits bestätigt („A – W1/W2/W4/W5/W6 kombinieren“). Die Entscheidung E-W2 betrifft dagegen die Einkommensdelle von F nach E. Im Text steht deshalb „W2 über E-W1“.
   - Alarics irdische Herkunft steht nicht im Designkanon, sondern im Produktinhalt: `campaign_start.json`, „Earth (transmigrated; memories intact)“, Sichtbarkeit `secret`.
5. **Vereinheitlichte Kennungen:**
   - „U9“ meint im Teilbericht die Nutzerentscheidung **U9-B** aus Forschung B („Gerüchte zuerst, Weltentwicklung schrittweise“, im Register ENT-65). Sie ist hier so ausgeschrieben.
   - Die Prinzipien heißen **PX-01 bis PX-16**; der Teilbericht hatte sie mit P, Bindestrich, I und Ziffer benannt. So lassen sie sich nicht mit den Paketen I-P0 bis I-P10 des Hauptberichts verwechseln.
   - Die Vorschläge IX-01 bis IX-29 behalten ihre Kennung. Wie sie sich in die Umsetzungsarten des Hauptberichts (L, N, C, E0, EP, EN) einordnen und wo sie sich mit dessen Vorschlägen decken, steht in [Beleg 09](09_EXTERNE_INSPIRATION_UND_QUELLEN.md).

**Keine Übernahme geschützter Inhalte.** Der Bericht analysiert Prinzipien. Zitate sind kurz und haben eine Quelle. Die Beispiele benutzen Avereths eigene Namen oder sind frei erfunden.

---

**Ergänzt:** `recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN/03_EXTERNE_RECHERCHE.md` (54 Konzepte) und `recherche/AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE/quellen_extern.md`.

**Prüfgrad**
- **[P]** Seite in dieser Sitzung aufgerufen und gelesen.
- **[P\*]** aufgerufen, aber nur teilweise lesbar (Seite gekürzt, Auszug, Syndikatskopie).
- **[S]** nur Zusammenfassung eines Suchergebnisses, Seite nicht aufgerufen. Solche Aussagen sind **unbestätigt** und stehen nicht in der Quellenliste.
- **[U]** unbestätigt, aus Gattungs- oder Allgemeinwissen. Gilt als Hypothese.

Zitate sind kurz und bleiben im englischen Original. Sie stammen aus dem Abrufwerkzeug, das Seiten über ein Hilfsmodell zusammenfasst. Der Wortlaut wurde nur beim SWN-PDF direkt geprüft (Text lokal mit `pdftotext` extrahiert). Quellennummern `Q1` bis `Q73` verweisen auf §8.

**Urteil:** **Ü** übernehmen · **A** anpassen · **V** vermeiden.
**Vorschlagsart:** **N** Narratorführung oder Kontextzeile · **K** Inhalt, Kanon, Lore oder Katalog · **E** Engine (klein = statisches Feld oder reine Funktion; mittel = neue Ableitung).
Vorschläge heißen **IX-01 bis IX-29** (I = Forschung I, X = extern). Sie kollidieren nicht mit G- oder B-Kennungen.

**Bereits in G oder B abgedeckt, hier nur referenziert:**
- **G, Beleg 03:** Caves of Qud (K13), Elden-Ring-Feldbosse (K7) und Remembrances (K36), BotW-Dreiecke und Gravitation (K8), Outer Wilds (K9), Tunic (K10), Jaquaying (K11), Gygaxian Naturalism (K12), Gerüchtetabellen (K15), Schatzkarten (K16), DCSS-Vaults (K23), Gothic-Lehrer (K29), Meister in Oblivion und KCD (K30), Monster Hunter (K3, K32), Valheim (K33), Hades (K20), Terraria und Stardew (K27, K47), Cradle-Stufen (K37), DCC-Boxen (K38), Wildermyth-Legacy (K41), Pendragon-Winterphase und Ars-Magica-Jahreszeiten (K42), Bannerlord-Einstieg (K44), AD&D Appendix A (K54).
- **B, quellen_extern:** Hexcrawl-Begegnungen und Wachen (§4.3), Overloaded Encounter Die und Hazard System (§4.4), AI Director, RimWorld, Storylets, Story Sifting, Talk of the Town, BitD-Uhren und Fraktionsspiel (§4.1), Fronts (§4.2), WWN-Fraktionszüge (§4.5), Ironsworn/Starforged mit Schwüren und Orakeln (§4.6), Mythic GME, Mount & Blade und Kenshi als Simulation [U] (§5.1), Shadows of Doubt, Radiant AI und Radiant Story, Wildermyth-Ereignisse, Crusader Kings, Generative Agents, AI Dungeon, PRD.

---

## 0. Kurzfassung

1. **Regionale Identität entsteht aus wenigen klar lesbaren Merkmalen, nicht aus Menge.**
   - SWN verlangt genau zwei Tags je Welt. Einer wirke „flat“, drei und mehr „muddying“ [P, Q26].
   - Skyrim wollte jede Hold „topographically unique“ machen [P, Q1].
   - McDowall gibt jedem Viertel einen Leitbegriff, eine Macht und drei Hindernisse [P, Q31].
   - → **IX-01** (Regionsblatt) und **IX-03** (Viertel).
2. **Glaubwürdige Siedlungen haben einen Grund, dort zu sein.**
   - Warhorse: Siedlungen wuchsen um Ressourcen und Klöster. Ein Stadtgesetz verrät ein Alltagsproblem [P, Q5].
   - Dungeon-World-Steadings kennen Bedarf, Überfluss, Eid, Handel und Fehde [P, Q29].
   - Bannerlord gibt Dörfern je einen Rohstoff [P, Q18].
   - → **IX-02** (Siedlungsprofil). Es bleibt statisch, ohne Preise und ohne Simulation (ENT-23, ENT-155).
3. **Kultur ist die Haltung zum gemeinsamen System, nicht ein neues Volk.**
   - In Earthsea ist Magie zentral, „but it is forbidden in the Kargish lands“ [P, Q60].
   - Bei Hobb gehört der Skill zum Königshaus, während der Wit verfolgt wird [P, Q65].
   - Pendragon kennt Tugenden, die vom Glauben abhängen [P, Q44].
   - Avereths Kanon (Menschen ohne klassische Fantasyvölker, gemeinsames Rangsystem) passt dazu besonders gut. → **IX-10**
4. **Keine Monokultur.** Brennan nennt es monolithisch, wenn etwas „exactly the same for every single person“ ist [P\*, Q64]. Elliott fragt „Who is visible?“ [P, Q63]. → **IX-11**
5. **Ökologie prägt Sitte, und das Übernatürliche hat eine Geografie.**
   - Die Fremen bauen ihre Gesellschaft um Feuchtigkeit [P, Q73].
   - In Pathologic ist Graben verboten [P, Q16].
   - Ars-Magica-Auren haben Stärkestufen von 1 bis 10 [P, Q45].
   - → **IX-12** (Knappheit prägt Sitte) und **IX-14** (statische Manadichte).
6. **Wissen braucht Redundanz und Ordnung.**
   - Three-Clue-Rule und ihre Umkehrung [P, Q21, Q22] dienen als Inhaltsprüfung für Weltanker. → **IX-05**, verschärft G-07 (Wege zum Anker) und G-37 (Spurenketten).
   - Secrets & Clues [P, Q25] werden zu ortsunabhängigen, aber kanalgebundenen Wissensposten. → **IX-06**, konform mit U9-B.
   - Mythic Bastionland eskaliert Omen **durch Annäherung statt durch Zeit** [P, Q34]. Das passt genau zum Verbot der Hintergrundsimulation. → **IX-07**
7. **Überlieferung hat Perspektive und Lücken; die Weltwahrheit bleibt eine.**
   - TES: „We don't settle those questions“ [P, Q12].
   - Tolkiens Rotes Buch hat Abschriften und Verluste, Widersprüche erklärt er als „Bilbo's lies“ [P, Q69].
   - Wolfe zeigt Lücken offen [P, Q71]. Miyazaki lässt Lücken absichtlich [P, Q13].
   - → **IX-08** (Fassungen), **IX-09** (Herkunftszeile). Beide verfeinern ENT-159.
8. **Dungeons**
   - Die Minor Dungeons in Elden Ring sind Gattungen mit lesbarem Ertrag, etwa Mines mit Smithing Stones [P, Q10].
   - Skyrim: Spieler stören sich mehr an wiederholten Details als an wiederholter Architektur [P, Q2].
   - Philotomy: Der Dungeon folgt „its own ecological and physical rules“ und unterscheidet sich von der unterirdischen Wildnis [P, Q39]. Das ist genau Kanon §7 („gewöhnliche Höhle ist kein System-Dungeon“).
   - In Made in Abyss und Solo Leveling ist der Zusammenhang von Rang und Tiefe sozial geregelt [P, Q51, Q52, Q49, Q50].
   - → **IX-21 bis IX-24**
9. **Monster brauchen Kontext und Antrieb.**
   - „What's a Dragon without a hoard“ [P, Q36]. Antriebe nach Kate Plays [P, Q38]. Feindschaft entsteht erst im Spiel [P, Q37].
   - Avereth darf solche Folgen nur erzählend oder verzögert abgeleitet zeigen (ENT-08, ENT-65, ENT-66).
   - The Wandering Inn zeigt intelligente Monstergesellschaften mit Vertrag und Vorurteil [P, Q54, Q55]. → **IX-15 bis IX-20**
10. **Content-Vielfalt**
    - Compton: „a smaller number of distinct items“ [P, Q19].
    - Die Welt von Witcher 3 wirkte nach dem ersten Durchspielen „empty“ [P, Q3].
    - Morrowind wurde von Hand gebaut statt generiert [P\*, Q11].
    - Dragon's Dogma 2 macht die Reise selbst zum Inhalt [P, Q7, Q8].
    - → **IX-27 bis IX-29**

**Vermeiden** (§6): Zeitlimits wie in DCC, Dungeon Breaks als Countdown, Dungeon Core als planender Akteur, der Aufstiegsfluch aus Made in Abyss, der Zeitdruck aus Pathologic, Wirtschaftssimulation wie in Bannerlord, Points of Light als Weltprämisse, Fraktionszüge und Konfliktwürfe (ENT-66), Zahlenwerk für Tugenden (ENT-09, ENT-22).

**Empfohlene Reihenfolge** (§5):
1. **Reiner Inhalt und Narrator, günstig:** IX-01, IX-02, IX-10, IX-11, IX-22.
2. **Inhaltsregeln:** IX-05, IX-21, IX-27, IX-28.
3. **Kleine Engine-Ableitung auf Weltanker v1:** IX-07.

---

## 1. Methode, Abdeckung, Grenzen

- **Vorgehen:** 48 Websuchen, alle im Modus „standard“; „extended“ war nicht nötig. Rund 100 Seitenabrufe, davon 73 verwertbar (§8.1). Ein Abruf war ein frei verteiltes PDF (SWN Free Edition), dessen Text lokal extrahiert wurde.
- **Interne Grundlage, gelesen, nicht verändert:**
  - Kanon `02_DESIGN_KANON.md`: §7, §8 und Ortskenntnis ab .277.
  - `avereth-engine/content/lore.json` (Lore v0.8) und `monsters.json` auf `main`, also die historische Fassung (Abgleich mit .277 im Kopf).
  - Forschung G: Hauptbericht, Beleg 03, Nutzerentscheidungen.
  - Forschung B: §8 und `quellen_extern.md`.
  - `ideenregister/REGISTER.md`.
- **Gesperrte oder unergiebige Quellen** (§8.2):
  - Gesperrt: UESP (403), TV Tropes (403), Fandom (402), The Guardian (nicht abrufbar, gelesen über eine Syndikatskopie), SAPIENS und Social Science Space (403), OSE-SRD (500).
  - Nur die Kopfzeile geliefert: PC Gamer und GamesRadar.
  - Ersatz für Skyrim, Witcher 3 und Morrowind war deshalb Wikipedia. Das ist eine Sekundärquelle, enthält aber Entwicklerzitate.
- **Nicht geprüft, daher keine Aussage:**
  - Delve und He Who Fights With Monsters (keine abrufbare Quelle).
  - Knave-Städte.
  - B/X-Schatztypen im Originaltext (nur [S]).
  - Region-, Court- und Ruin-Tags aus WWN im Original (nur über eine Sekundärquelle).
  - Hollow Knight: Dass Räume auf Nachbargebiete vorausdeuten, ist nur [S] (GMTK-Transkript gesperrt) und wird nicht als Beleg geführt.
- **Beobachtung im Repository, ohne Bewertung:**
  - `lore.json` v0.8 führt **sechs** menschliche Königreiche (zusätzlich Veyrhold, Solmere, Ilyrion). Danach ist Veyrhold der gefährlichste Nachbar des Ashen Scale Dominion.
  - Kanon §8 und dieser Auftrag nennen **drei** menschliche Großmächte.
  - Die Vorschläge folgen dem Auftrag. Bei einer Umsetzung müssen Nachbarschaften und Lore angeglichen werden (siehe §7, Frage 1). **[Hauptautor: erledigt. Die Zahl sechs stammt aus der historischen Fassung auf `main`; .277 führt drei menschliche Reiche, siehe Kopf.]**
- **Urheberrecht:** Die Vorschläge benutzen Avereths eigene Namen (Alderwatch, Glassmere, Ashbridge, Crownheart, Asterhall, Blackgate, Cinder Throne, Thornheart) oder frei erfundene Beispiele. Geschützte Welten, Figuren oder Loretexte werden nur analysiert, nicht übernommen.

---

## 2. Destillierte Gestaltungsprinzipien

| Nr. | Prinzip | Belege | Leitsatz für Avereth |
|---|---|---|---|
| PX-01 | Zwei klare Merkmale statt Vollmodell | SWN (Q26), McDowall (Q31), Skyrim (Q1) | Jede Region hat zwei Leitmerkmale und eine Geländesignatur |
| PX-02 | Jeder Ort hat einen Grund | KCD (Q5), Dungeon World (Q29), Bannerlord (Q18), Pathologic (Q16) | Gründungsgrund, Erzeugnis und Ortsrecht erklären die Eigenart |
| PX-03 | Kultur ist Haltung zum gemeinsamen System | Earthsea (Q60), Hobb (Q65), Pendragon (Q42, Q44) | Rang, Mana, Tod und Gilde werden je Reich anders bewertet |
| PX-04 | Keine Monolithen; Alltag sichtbar machen | Brennan (Q64), Elliott (Q62, Q63), Pratchett (Q67) | Zwei Bruchlinien je Reich, drei sichtbare Alltagsrollen je Ort |
| PX-05 | Knappheit formt Sitte, Recht und Ritual | Dune (Q72, Q73), Pathologic (Q16) | Eine knappe und eine reichliche Ressource je Reich |
| PX-06 | Das Übernatürliche hat eine Landkarte | Ars Magica (Q45) | Statische Manadichte erklärt Dungeons und Evolutionsorte |
| PX-07 | Redundante Wege zum Wissen; jedes Ziel zeigt weiter | Alexandrian (Q21, Q22), Sly Flourish (Q25) | Drei Zugänge je Anker und ein Weiterverweis |
| PX-08 | Eskalation durch Annäherung, nicht durch Zeit | Mythic Bastionland (Q34, Q35) | Die Zeichenleiter rückt nur bei Nähe vor |
| PX-09 | Überlieferung hat Perspektive und Lücken, die Weltwahrheit bleibt eine | TES (Q11, Q12), Tolkien (Q69), Wolfe (Q70, Q71), Miyazaki (Q13, Q14) | Fassungen mit gleichem harten Kern |
| PX-10 | Gattung als Versprechen; Architektur wiederholbar, Details nicht | Elden Ring (Q10), Skyrim-Bausätze (Q2) | Dungeongattungen mit lesbarer Gefahren- und Materialklasse |
| PX-11 | Der Dungeon folgt eigenen Gesetzen; Tiefe heißt Gefahr | Philotomy (Q39), Made in Abyss (Q51, Q52) | Diegetische Resetlogik; Gildenhinweis je Etage |
| PX-12 | Monster brauchen Kontext und Antrieb; Feindschaft entsteht im Spiel | Monster Overhaul (Q36), Necropraxis (Q37), Kate Plays (Q38) | Population mit Antrieb, ohne laufende Simulation |
| PX-13 | Rang ist eine soziale Tatsache | TWI (Q53), Solo Leveling (Q49, Q50), Lore | Narratorleitlinie je Rang, Folgen der Lebensspanne |
| PX-14 | Dichte vor Größe; Leere fällt auf | Disco Elysium (Q17), Witcher 3 (Q3), Gothic (Q6) | Dichter Startknoten, Dichte im Spieltest messen |
| PX-15 | Wenige unterscheidbare Dinge statt vieler gleicher | Compton (Q19), Rabii & Cook (Q20), Morrowind (Q11) | Kuratierte kleine Kataloge, „Fanfic-Test“ |
| PX-16 | Die Reise ist Inhalt; Abkürzungen haben einen Preis | DD2 (Q7, Q8), Pointcrawl (Q23) | Kanten als Inhalt, Erscheinungsweisen, keine Schnellreise |

---

## 3. Fallstudien

Jeder Eintrag hat dieselben Teile: *Kurz*, *Prinzip*, *Avereth* (Urteil mit Begründung) und *Übertragung* (Verweis auf §4).

### 3.1 Open-World- und Fantasy-RPGs

**F1 · Skyrim – Holds und Landschaft** · **Ü** auf Reichsebene, **A** für Unterregionen · → IX-01, IX-28
- *Kurz:*
  - Skyrim ist in neun Holds mit je einem Jarl geteilt.
  - Ziel war, „make each hold feel topographically unique from one another“.
  - Manche Orte sind wohlhabend und aufwendig gebaut, andere ärmer und technisch einfacher, je nach sozioökonomischem Hintergrund der Bewohner.
  - Generierte Landschaften wie in Oblivion wurden aufgegeben [P\*, Q1].
- *Prinzip:* Unterscheidbarkeit entsteht zuerst über das Gelände, dann über sichtbares Wohlstandsgefälle, schließlich über die Herrschaft.
- *Avereth:*
  - Die fünf Mächte sind topografisch schon getrennt: Zentrum und Handel; Westen an alten Wäldern; südöstliche Grenzmark; vulkanisches Hochland; alte Wälder.
  - Für Reiche übernehmen. Unterregionen nur dort ausarbeiten, wo gespielt wird; SWN dazu: „Only detail worlds that you're going to need“ [P, Q26].
- *Übertragung:*
  - Felder „Geländesignatur“ und „Wohlstandslage“ im Regionsblatt.
  - Beim ersten Betreten einer Region erhält der Narrator genau diese Zeile.
  - Beispiel: „Duskreach: Hügelland mit Wallketten und Wachtürmen; Dörfer hinter Palisaden, die Städte steinern und eng.“

**F2 · Skyrim – modulare Dungeonbausätze (Burgess)** · **Ü** · → IX-21, IX-28
- *Kurz:*
  - Sieben Bausätze trugen weit über 400 Innenräume.
  - Spieler reagierten „quicker to react negatively to repeated detail elements, as opposed to broad architectural repetition“.
  - Ein Bausatz ist „the architectural identity of the space“.
  - Oblivions Dungeons galten als „cookie-cutter“ [P, Q2].
- *Prinzip:* Wiederholte Architektur ist tragbar, wiederholte Details sind es nicht.
- *Avereth:* Abschnitte von Living Dungeons beschreibt der Narrator frei. Das Prinzip als Erzählregel und als Bausatzvokabular übernehmen.
- *Übertragung:*
  - Je Dungeongattung ein festes Vokabular aus 6–8 Bauelementen.
  - Narratorregel „Bauform wiederkehrend, Einzelheit nie doppelt“.

**F3 · The Witcher 3 – Regionen, Leere, Nebenaufgaben** · **A** · → IX-01, IX-27
- *Kurz:*
  - Regionen unterscheiden sich durch ihre Lage: das „war-ravaged“ Velen, die „free city“ Novigrad, die Clans auf Skellige, das „untouched by war“ Toussaint.
  - Nach dem ersten Durchspielen wirkte die Welt „despite its content … seemed empty“. Darauf kamen weitere Orte von Interesse hinzu.
  - Figuren erhielten eigene Persönlichkeiten „to contrast the fetch-quest system“. Dialoge in Nebenquests waren anfangs auf 15 Zeilen begrenzt [P\*, Q3].
  - Tomaszkiewicz: Botengänge nur, wenn sie zu „an interesting conversation, a choice that feels impactful“ führen.
  - Sasko: „supporting more paths than blocking them“ [P, Q4].
- *Prinzip:*
  - Die aktuelle Lage einer Region stiftet Identität.
  - Leere zeigt sich erst im Spieltest.
  - Kürze ist Disziplin.
- *Avereth:*
  - Die Lage wird angepasst: fest bei Kampagnenbeginn, Änderung nur durch gebuchte Ereignisse, keine Kriegssimulation.
  - Die Dichte wird gemessen.
  - Die Qualität von Aufträgen gehört zu Forschung D.
- *Übertragung:*
  - Feld „Lage“ im Regionsblatt.
  - Kennzahl im Spieltest: bemerkbare Merkmale je Reiseetappe und je Erstbesuch.
  - Beispiel: „Caelreth: Zwei Kollegien streiten um das Lehrrecht für eine seltene Evolutionsbedingung; Proben vom Waldsaum sind gefragt.“

**F4 · Kingdom Come: Deliverance (II) – Dörfer, Gewerbe, Alltagsrealismus** · **Ü** · → IX-02
- *Kurz:*
  - Warhorses Historiker rekonstruieren den Alltag aus indirekten Quellen: Lieder, Bilddetails, Stadtrecht, Fundobjekte.
  - „Societies formed near any kind of monastery, because they were always rich“.
  - „If there's a town law for something, you can be pretty sure it's happening!“
  - „If I see something repeated a hundred times, there's a big probability that it really happened.“ [P, Q5]
  - Ein Kodex mit über hundert Alltagsthemen [S].
- *Prinzip:*
  - Jeder Ort hat einen Gründungsgrund.
  - Ein Gesetz verrät ein Alltagsproblem.
  - Glaubwürdigkeit entsteht aus wiederkehrenden Kleinigkeiten.
- *Avereth:* Übernehmen. Das passt zur Lore-Basis „Western-fantasy medieval“ und zur Siedlungseigenart (G-32, ENT-155).
- *Übertragung:*
  - Siedlungsprofil mit „Gründungsgrund“ und „Ortsrecht“.
  - Beispiel, frei erfunden: Ein Dorf am Tempelgut in Valedorn kennt die Regel „Wer im Tempelwald Holz schlägt, entrichtet den Zehnten in Kerzenwachs“. Sie verrät Holzknappheit, Grundherrschaft des Tempels und Imkerei.

**F5 · Gothic – kompakte Lager, soziales Wegwissen, warnende Tiere** · **Ü**/**A** · → IX-04, IX-19
- *Kurz:*
  - Drei aufeinander angewiesene, weitgehend selbstversorgende Lager mit Gefälligkeitsökonomie.
  - Ruf „isn't a number or a slider“, sondern die Bürgschaft Einzelner.
  - „Farmers work within the camps, merchants don't travel, migration is rare“.
  - Karten sind Gegenstände; Wege muss man erfragen.
  - Tiere zeigen meist eine Drohgebärde und lassen Zeit zum Rückzug [P, Q6].
  - Die Wahl eines Lagers ist eine frühe Entscheidung [S].
- *Prinzip:*
  - Kompaktheit; Berufe sind ortsgebunden.
  - Orientierung ist soziales Wissen.
  - Tiergefahr wird vorher angezeigt.
- *Avereth:*
  - Wegwissen übernehmen. Seit .277 werden Orte durch Bericht, Gildenbrett oder Ankunft bekannt.
  - Bürgschaft nur als erzählte und gebuchte Zusage (Forschung C), nie als Zahl (ENT-09).
  - Drohgebärde anpassen: Monsteranker tragen schon `temperament` (`skittish`, `defensive`, `aggressive`, `cautious`); den Kampfbeginn bestimmt weiter die Engine.
- *Übertragung:*
  - Eine Wegbeschreibung durch eine Person bucht `reported`.
  - Drohstufe territorialer Fauna.

**F6 · Dragon's Dogma 2 – Reise als Inhalt** · **Ü** · → IX-29
- *Kurz:*
  - Itsuno: „Travel is boring? That's not true. It's only an issue because your game is boring.“
  - Mittel dafür:
    - Entdeckungen „in the right location“.
    - „enemy appearance methods that create different experiences each time“.
    - Ungewissheit, ob es „ten meters in front“ sicher ist [P, Q7].
  - Ochsenkarren fahren feste Routen und können von Goblins blockiert oder von einem Greif zerstört werden. Laut Itsuno ist das nicht gescriptet, sondern folgt aus den Systemen.
  - Kinoshita: „we wanted there to be a cost to shortening a long distance“.
  - Teleport gibt es nur mit seltenen Ferrystones [P, Q7, Q8].
- *Prinzip:*
  - Keine Bequemlichkeit ohne Preis.
  - Transport schützt nicht vor der Welt.
  - Vielfalt entsteht durch die Art des Auftretens, nicht durch mehr Ereignisse.
- *Avereth:* Übernehmen. Der Kanon kennt keine universellen Teleports. PULSE hat schon Rahmen für Reise und Wildnis sowie einen Nachtzuschlag.
- *Übertragung:*
  - Deterministische „Erscheinungsweise“ für offene Fenster, nur als Erzählhinweis.
  - Bezahlte Mitfahrt ohne Schutz vor PULSE.

**F7 · Elden Ring – Legacy- und Minor-Dungeons** · **A** · → IX-21 (Feldbosse bereits G K7)
- *Kurz:*
  - Legacy Dungeons sind „special fortresses and areas with significant challenge and exploration rewards“, der Sitz der Lords [P\*, Q9].
  - Minor Dungeons haben eigenen Gnadenort und meist einen Endboss [P, Q10]. Ihre Gattungen sind lesbar:

    | Gattung | Kennzeichen | typischer Ertrag |
    |---|---|---|
    | Mines | Bergleute | Smithing Stones |
    | Catacombs | „white walls“, Imps oder Skelette | Grave Gloveworts |
    | Hero's Graves | „lots of traps“, Streitwagen | Ghost Gloveworts |
    | Caves | oft dunkel | keine gattungstypische Beute |

  - Kritiker nennen die kleinen Dungeons repetitiv [S].
- *Prinzip:*
  - Zwei Größenklassen.
  - Die Gattung kündigt Gefahr und Ertrag an; Wissen lenkt so die Wahl.
- *Avereth:*
  - Anpassen. Living Dungeons bleiben lineare Abschnittsfolgen (ENT-30).
  - Die Gattung prägt Vokabular sowie Gefahren- und Materialklasse, nicht die Topologie.
  - Das Gründungsmerkmal (G-10, G §6.3, ENT-151) individualisiert innerhalb der Gattung.
- *Übertragung:* Kleiner geschlossener Gattungskatalog, an Regionen gebunden.

**F8 · Morrowind und The Elder Scrolls – fremde Kultur, Bücher als Stimmen** · **A** · → IX-08, IX-09
- *Kurz:*
  - Morrowind wählte „a more eclectic route“ statt typisch mittelalterlich-europäischer Fantasy.
  - Howard: Das Setting „opened huge new avenues for creating cultures and sites that are not traditionally seen“.
  - Jede Gegend wurde von Hand gebaut, statt wie in Arena und Daggerfall generiert zu werden.
  - Über 300 Bücher, viele mit Hinweisen auf Hintergrund und Geschichte [P\*, Q11].
  - Schick (ESO):
    - „the world can be not just really rich and diverse but even contradictory“
    - „We don't settle those questions“
    - „We let those questions be voiced by the characters in the game“ [P, Q12]
- *Prinzip:*
  - In-World-Texte sind Stimmen mit Agenda.
  - Widerspruch ist gewollt.
  - Fremdheit entsteht aus anderen Institutionen, nicht nur aus Kulissen.
- *Avereth:*
  - Anpassen. ENT-159 trennt schon Weltwahrheit und Perspektivwissen. Offen bleiben dürfen nur Deutungen ohne mechanische Folge.
  - Starke Fremdheit gehört bei Avereth vor allem den Monsterreichen (Eid und Blutlinie; verhandelter Rang). Menschen bleiben eine „normale menschliche Zivilisation“.
- *Übertragung:*
  - Legenden in Fassungen.
  - Lesbare Schriften als Wissenskanal; `place.reported how: written` gibt es schon (G).

**F9 · Dark Souls – Lücken und Umgebungserzählung** · **A** · → IX-09
- *Kurz:*
  - Miyazaki las als Kind Texte über seinem Niveau und ließ „his imagination fill in the blanks“. Er fühlte sich dabei als „co-writing the fiction alongside its original author“ [P\*, Q14].
  - Design Works: „There are a huge number of things, that, while present in the game, we make no attempt to explain to the player“.
  - Abgetretene Stufen bemerke man vielleicht erst beim zweiten Mal.
  - Ausrüstung soll „evoke some kind of feeling“ [P, Q13].
- *Prinzip:*
  - Absichtliche Lücken machen den Spieler zum Mitautor.
  - Gegenstände und Orte tragen Geschichte.
  - Wiederkehr belohnt Aufmerksamkeit.
- *Avereth:*
  - Anpassen. LLM-Erzähler neigen zum Erklären; Lücken müssen daher ausdrücklich vorgegeben werden.
  - Wissen mit Wert muss buchbar bleiben. Lücken gelten nur für Deutung, nie für mechanische Tatsachen.
- *Übertragung:* Herkunftszeile und Zweitbesuchsdetail; Narratorregel „eine Andeutung, keine Erklärung“.

**F10 · Pathologic – Sitte aus Ortsgeschichte, Zeitdruck** · **Ü** für die Sitte, **V** für den Zeitdruck · → IX-12, IX-02
- *Kurz:*
  - Die Steppenstadt wuchs aus einem Fleischbetrieb. Flussarme teilen sie in drei Quartiere.
  - Sitten: scharfe Gegenstände meiden, Graben ist verboten, Körper öffnen nur bestimmte Personen.
  - Niemand trinkt aus dem Fluss, obwohl er sauber ist [P, Q16].
  - Der Essay betont zwölf Tage, Hunger selbst im Schlaf, Knappheit und „Every mistake … can be potentially game-ending“ [P, Q15].
- *Prinzip:*
  - Landschaft und Gründungsbetrieb erzeugen Tabus.
  - Kultur verdichtet sich an einem Ort.
  - Zeitdruck ist dort Kernmechanik.
- *Avereth:*
  - Die Sitte übernehmen.
  - Zeitdruck und Knappheitsspirale vermeiden: ENT-01, keine Echtzeit, kein FOMO, Lore „not uniformly grim“.
- *Übertragung:*
  - Siedlungsprofil „Gründungsgrund führt zu Sitte“.
  - Beispiel: „In einer Stollensiedlung pfeift niemand unter Tage; seit dem großen Einsturz gilt Pfeifen als Ruf an den Berg.“

**F11 · Disco Elysium – Dichte statt Fläche** · **A** · → IX-27
- *Kurz:*
  - Kurvitz: Das Setting sei „in work for like 15 years“.
  - Man beginnt einen Hauptfall, „and you can start about five others, and some of them are as big as the main one“. Nebenfälle können „start merging“.
  - Ziel war, „go down every rabbit hole there is“ [P, Q17].
  - Gespielt wird in einem einzelnen Stadtbezirk [S].
- *Prinzip:*
  - Auf kleinem Raum laufen mehrere lokale Fäden, die sich verbinden können.
  - Hinter dem kleinen Spielfeld steht eine tiefe Vorgeschichte.
- *Avereth:* Anpassen. Es gibt keine Hauptquest. Die Startstadt wird ein dichter Knoten mit festen lokalen Vorgängen als Weltlage, nicht als Aufträge (ENT-156: keine automatisch angelegten Ziele).
- *Übertragung:* Dichter Startknoten.

**F12 · Mount & Blade II: Bannerlord – Siedlungsökonomie** · **A** statisch, **V** als Simulation · → IX-02
- *Kurz:*
  - Dörfer haben je einen Rohstoff, etwa „Grain“ oder „Iron Ore“, und sind teils Städten zugeordnet.
  - Danach richtet sich, welche Werkstatt wo lohnt. Nicht jedes Dorf ist einer Stadt zugeordnet [P, Q18].
  - Karawanen und Preisdynamik sind [U]. B führt Mount & Blade als Simulationsbeispiel [U].
- *Prinzip:*
  - Das Umland versorgt die Stadt.
  - Spezialisierung macht Orte unterscheidbar und erklärt Handelswege.
- *Avereth:*
  - Haupterzeugnis und Bindung als statische Felder übernehmen.
  - Simulation von Preisen, Lagern und Karawanen vermeiden (ENT-23; ENT-155: keine automatisch gebuchten Waren oder Preise).
- *Übertragung:*
  - Siedlungsprofil mit „Haupterzeugnis“ und „Bindung“.
  - Ein späteres Sortiment nach Ort (W2 über E-W1, Richtung bestätigt) braucht für die Ausgestaltung eine eigene Entscheidung.

**F13 · Breath of the Wild und Tears of the Kingdom:** bereits G K8 (Dreiecke und Gravitation, als Narratorregel angepasst). Kein neuer Abruf.

### 3.2 Tabletop

**T1 · Pointcrawl (im Vergleich zum Hexcrawl)** · **Ü** · → IX-04 (Hexcrawl-Begegnungen: B §4.3)
- *Kurz:*
  - Eine Knotenkarte aus Punkten und Pfaden: „each 'point' can be literally any point of interest“.
  - Pfade sind wörtlich, also Wege und Straßen, „almost always a player-known structure“.
  - Oder sie sind abstrakt, etwa in der Stadt „the way we think about traveling through a city“.
  - Reisezeit je Pfad in Intervallen.
  - Ablauf: Pfad folgen, Begegnung prüfen, ankommen.
  - Erkundung, wenn die Punkte unbekannt sind; Routenplanung, wenn Karten oder Wissen vorliegen.
  - Formalisiert 2014 im Blog Hill Cantons [P, Q23].
- *Prinzip:*
  - Bewegung über benannte Knoten.
  - Die Kante ist selbst Inhalt.
  - Kartenwissen bestimmt den Modus.
- *Avereth:*
  - Übernehmen. Avereth ist strukturell schon ein Pointcrawl: Orte mit fester Identität, Wege, Reisezeit, ein PULSE-Fenster je Zug, Ortskenntnis seit .277.
  - Neu ist nur, die Kante als Inhalt zu behandeln.
- *Übertragung:* Wegcharakter.

**T2 · Three-Clue-Rule und knotenbasiertes Design** · **Ü** · → IX-05
- *Kurz:*
  - „For any conclusion you want the PCs to make, include at least three clues.“
  - Drei Hinweise ergeben einen Plan und zwei Ausweichpläne, denn „your plans never survive contact with the players“.
  - Mehr Hinweise schaden nicht; subtile belohnen. Für Engpässe braucht es drei Lösungen [P, Q21].
  - Umkehrung: „If the PCs have access to ANY three clues, they will reach at least ONE conclusion.“
  - Knotenbasiertes Design sei „richer, more flexible, and leaves the PCs in the driver's seat“ [P, Q22].
  - Ähnliche Hinweise zählen nur als einer; bei vernünftigem Nachforschen dürfen Hinweise improvisiert werden [S].
- *Prinzip:* Mehrere Zugänge statt Pflichtpfad; ein Netz statt einer Kette.
- *Avereth:*
  - Als Inhaltsregel übernehmen. G-07 nennt schon vier Kanäle zum Anker.
  - Neu sind die Mindestzahl, die Umkehrung (jeder Anker verweist weiter) und eine Prüfung beim Inhaltsbau.
  - „Keine Pflichtsuche“ (.277) bleibt.

**T3 · Secrets and Clues (Lazy GM)** · **A** · → IX-06
- *Kurz:*
  - Kurze Geheimnisse in einem Satz.
  - „keep these secrets and clues abstract from their place of discovery“.
  - Etwa zehn je Vorbereitung. Das Dokument steht unter CC BY 4.0 [P, Q25].
- *Prinzip:* Wissen vom Fundort lösen, damit es dort auftauchen kann, wo der Spieler gerade ist.
- *Avereth:* Anpassen. U9-B und ENT-65 schließen Geheimnisse in Gerüchten und allwissende NPCs aus. Die Lösung vom Ort darf daher nur zwischen mehreren plausiblen Kanälen wählen.

**T4 · Stars Without Number – World Tags** · **Ü** für die Struktur · → IX-01
- *Kurz:*
  - Zwei Tags je Welt: „Using a single tag can leave a planet feeling somewhat flat …, while using three or more can end up muddying the feel“.
  - Ziel sind „clear, bright elements to relate to the PCs“, kein „intricately sophisticated world model“.
  - Jeder Tag liefert Enemies, Friends, Complications, Things und Places. Daraus verschmilzt man Figuren, denn „not every Enemy will be intrinsically hostile …, nor every Friend necessarily a sympathetic figure“.
  - Grundfragen je Welt: Was interessiert Abenteurer? Größter Konflikt? Haltung zu Fremden? Rechtsdurchsetzung? Wo landet man?
  - Ein kultureller Grundton für Namen, Speisen und Architektur.
  - „Two or three Factions are plenty“; „Only detail worlds that you're going to need for the next session“ [P, Q26].
- *Prinzip:* Zwei Merkmale, ausgedrückt in fünf Arten von Aufhängern, machen Orte mit wenig Text unterscheidbar.
- *Avereth:* Übernehmen. Das Format passt gut in eine knappe Narratorzeile. Die Inhalte sind eigene.

**T5 · Worlds Without Number – Regionen und Fraktionszüge** · **Ü** regionsweise, **V** für Fraktionszüge (B §4.5)
- *Kurz:*
  - WWN baut die Welt „region by region“, mit sechs Schritten je Region (Sekundärbericht) [P, Q27].
  - Court-, Ruin- und Community-Tags [S].
- *Avereth:*
  - Regionsweise nur bauen, was gespielt wird.
  - Fraktionszüge vermeiden (B; ENT-66: echte Fraktionsuhren zurückgestellt).

**T6 · Blades in the Dark – Bezirkswerte** · **A** · → IX-02 (Fraktionsspiel und Uhren: B §4.1)
- *Kurz:*
  - Jeder Bezirk von Doskvol hat Stufen für Wealth, Security & Safety, Criminal Influence und Occult Influence.
  - Spielleiter nutzen sie für Fortune-Würfe, für Komplikationen und dafür, wie die Crew behandelt wird.
  - John Harper verweist auf die Regeln auf S. 34–35. Ein Spieler nennt die Werte „a gm tool rather than a hard and fast rule“ [P, Q28].
- *Prinzip:* Wenige Ortswerte ersetzen Fraktionssimulation; der Ort bestimmt die Lesart, nicht die Figur.
- *Avereth:*
  - Anpassen. Die PULSE-Chancen bleiben unverändert (ENT-35).
  - Ortswerte färben nur die Lesart einer bereits gewürfelten Art.
  - `trouble` in einer Stadt mit Wache heißt eher Streit oder Betrug als Raub. In einem Weiler ohne Wehr heißt es eher Diebstahl.

**T7 · Dungeon World – Steadings, dazu The Perilous Wilds** · **Ü** für die Felder, **V** für Änderungen zwischen den Sitzungen · → IX-02
- *Kurz:*
  - Typen: Village, Town, Keep, City.
  - Grundwerte: Prosperity, Population, Defenses.
  - Tags, unter anderem: Safe, Religion, Exotic, Resource, Need, Oath, Trade, Market, Enmity, History, Arcane, Divine, Guild, Personage, Craft, Lawless, Blight, Power.
  - „Creating a steading provides a snapshot of what that place looks like right now“.
  - Zwischen den Sitzungen prüft die Spielleitung Bedingungen wie Growth, Collapse oder Want.
  - Fronten werden nicht eingezeichnet, sondern erscheinen als sichtbare Kartenmerkmale, etwa als brennendes Dorf [P, Q29].
  - The Perilous Wilds, eine DW-Ergänzung, ist ein Werkzeug „to populate wilderness hexes“, mit Namenslisten mehrerer Kulturen [P, Q30].
- *Prinzip:* Eine Siedlung ist eine Momentaufnahme mit Beziehungen (Oath, Trade, Enmity) sowie Bedarf und Überfluss.
- *Avereth:*
  - Die Felder übernehmen.
  - Die Prüfung zwischen den Sitzungen wäre Hintergrundsimulation und wird vermieden. Änderungen kommen nur durch gebuchte Ereignisse.

**T8 · Into the Odd und Electric Bastionland – Viertel und Boroughs** · **A** · → IX-03
- *Kurz:*
  - McDowalls Prinzipien: „Mysteries sit in plain sight“, „Nobody knows who's in charge“, „Everything is complicated“.
  - Methode für ein Viertel [P, Q31]:
    - mindestens drei Köder, nämlich ein einprägsamer Leitbegriff und zwei damit verbundene;
    - eine Macht mit Mitteln, die die Köder ausnutzt;
    - drei Hindernisse, die an die Macht gebunden sind;
    - ein Name aus einem Wort.
  - Boroughs haben umstrittene, überlappende Grenzen („Boundaries shift and overlap“), eine Leitzeile je Gebiet und Points of Interest mit je drei Möglichkeiten [P, Q32].
- *Prinzip:* Ein Viertel besteht aus Köder, Macht und Reibung; Grenzen dürfen unscharf sein.
- *Avereth:*
  - Nur für die wenigen großen Städte anpassen.
  - Die Macht ist eine Institution; es gibt keine Fraktionszüge.

**T9 · Maze Rats und ähnliche Stichwortgeneratoren** · **V** zur Laufzeit, **A** als Autorenwerkzeug (wie G K54)
- *Kurz:*
  - Tabellen für Städte, Wildnis und Dungeons.
  - Die Rezension kritisiert, dass gemeinsame Zaubertabellen „all magic-using characters functionally identical“ machen [P, Q33].
  - Städte in Knave: nicht geprüft.
- *Prinzip:* Stichwortlisten geben Anstöße. Ziehen alle aus derselben Liste, entsteht Gleichförmigkeit.
- *Avereth:* Generatoren zur Laufzeit vermeiden (Haferbrei-Problem, Q19). Höchstens beim Inhaltsbau und nur kuratiert (IX-28).

**T10 · Mythic Bastionland – Mythen, Omen, Landmarken** · **A** · → IX-07
- *Kurz, Fassung „Primeval“ (2022):*
  - Eine Domäne von 12×12 Feldern trägt sechs Mythen an entlegenen Orten; jeder Mythos hat eine nummerierte Omentabelle.
  - Bei einer Zufallsbegegnung würfelt man auf die Omen des nächsten Mythos. Die Würfel hängen von der Entfernung ab:
    - gleiches Feld: der höhere von 2W6;
    - Nachbarfeld: 1W6;
    - sonst: der niedrigere von 2W6.
  - So gilt „you encounter the lower results before the high“. Ist ein Omen schon eingetreten, folgt das nächste.
  - Zweck: statische Mythentexte zum Werkzeug machen. Die reisenden Ritter seien „a magnet for this sort of thing“, und ein Mythos habe „a way of bringing you to it“ [P, Q34; Wortlaut vom Hauptautor geprüft]. Laut Autorkommentar hat sich die Mechanik seit 2022 geändert.
- *Kurz, 2025:*
  - Ein Einzelabend-Reich misst 6×6 Felder, mit einer Holding und je einer Landmarke.
  - „Any time you would encounter an Omen, go to this Myth“.
  - Träume deuten das letzte Omen an [P, Q35].
  - Landmarkenarten (Dwellings, Sanctums, Monuments, Hazards, Curses, Ruins), sechs Omen je Mythos und der Vorrang von Spielerhandlungen sind nur [S].
- *Prinzip:* Geordnete Enthüllung, deren Tempo von der Nähe abhängt. Eskalation durch Annäherung statt durch Zeit.
- *Avereth:*
  - Anpassen. Das passt fast genau zu „keine Hintergrundsimulation“: Die Leiter rückt nur vor, wenn der Spieler in der Nähe ist und ein passendes Fenster öffnet.
  - Den Würfel durch eine deterministische Regel ersetzen.
  - Nicht für Fronten mit Zeitfortschritt verwenden (ENT-66).

**T11 · OSR – Monster als Fraktionen, Antriebe, Monster Overhaul** · **A** · → IX-15, IX-16
- *Kurz:*
  - **Alexandrian** (Keep on the Borderlands):
    - Fraktionen erleichtern die Neubesiedlung.
    - „a general sense of who controls which area is enough“.
    - Nach jedem Besuch eine Konfliktprüfung: 1W6, bei einer 6 geraten zwei Fraktionen aneinander, der Ausgang kommt aus einer Tabelle [P, Q24].
  - **Necropraxis:**
    - „I wanted to play to find out who would become the antagonists.“
    - „Any potent inimical force can become a tool.“
    - Ein Reaktionswurf statt Feindschaft im Voraus [P, Q37].
  - **Kate Plays:**
    - Antriebe sind „physical needs“, „material greed“ und „ideological zeal“.
    - „An ecosystem only functions because the organisms within it are driven by needs.“
    - Nach dem Sturz einer Macht entsteht ein Machtvakuum [P, Q38].
  - **Monster Overhaul:**
    - Spielleiter brauchen „interesting prompts that are difficult to invent under pressure“.
    - „What's a Dragon without a hoard, or a Peasant without a grievance?“ [P, Q36]
- *Prinzip:*
  - Monster brauchen Kontext (Hort, Revier, Groll) und Antrieb.
  - Feindschaft entsteht erst im Spiel.
  - Die Vorbereitung liefert, was schwer zu improvisieren ist: Namen, Motive, Geheimnisse.
- *Avereth:*
  - Antrieb und Kontext übernehmen; laut Kanon sind Monster Populationen und nicht automatisch feindlich.
  - Laufende Konfliktprüfungen vermeiden (ENT-08, ENT-22, ENT-66).
  - Die Arbeitsteilung übernehmen: Inhalt und Engine liefern Namen, Motive und Geheimnisse, der Narrator die Beschreibung.

**T12 · Hortlogik (B/X-Schatztypen)** · **A** · → IX-17
- *Kurz:*
  - B/X unterscheidet Horte im Lager, also gemeinsamen Besitz, von Schätzen, die Einzelne tragen [S].
  - Ein B/X-Blog hält die Tabellen für „eyeballed“, ohne erweiterbare Logik [P, Q40].
- *Prinzip:* Beute folgt der Lebensweise. Gemeinsamer Besitz liegt im Lager, nicht beim Einzelnen.
- *Avereth:* Als Prüfregel anpassen, ohne Tabellen zu übernehmen.

**T13 · Philotomy – der Dungeon als mythische Unterwelt** · **Ü** · → IX-22
- *Kurz:*
  - „It is inimical to men“.
  - „a place where the normal laws of reality may not apply“.
  - „It follows its own ecological and physical rules“.
  - „It is not static“.
  - „Deeper or farther levels are more dangerous“.
  - Abgrenzung zur „underdark“ als unterirdischer Wildnis [P, Q39].
- *Prinzip:* Ein Dungeon darf eigenen Gesetzen folgen. Das begründet Neubesiedlung und Staffelung nach Tiefe.
- *Avereth:*
  - Übernehmen. Deckt sich mit Kanon §7 (Etagen, Reset, „Gewöhnliche Höhlen sind nicht automatisch System-Dungeons“).
  - Deckt sich auch mit der Lore. Die historische Fassung sagt „persistent supernatural ecosystems … shaped by concentrated mana“. In .277 heißt es: „physical, persistent places … arising from concentrated mana, natural phenomena, ancient civilizations or other traceable causes“.

**T14 · Points of Light (D&D 4E)** · **V** als Weltprämisse, **A** regional · → IX-01
- *Kurz:*
  - Zivilisation besteht aus verstreuten sicheren Inseln in einer gefährlichen, monsterreichen Wildnis. Die Orte wissen wenig voneinander.
  - Abenteurer ersetzen fehlende Polizei und Armee. Ruinen gefallener Reiche liegen verstreut.
  - Kritik: zu viel Eigenarbeit für neue Spielleitungen [P, Q41].
- *Prinzip:* Abenteurer werden mit schwacher Staatlichkeit begründet.
- *Avereth:*
  - Als Gesamtprämisse vermeiden. Die Lore nennt sichere Städte, Handel, Familien und Feste und ist „not uniformly grim“. Die Gilde ersetzt weder Wachen noch Gerichte.
  - Regional anpassen: Die Grenzmark Duskreach und die Säume zu den Monsterreichen dürfen dünn besiedelt sein.

**T15 · Pendragon – Kultur bestimmt Tugend** · **A** · → IX-13
- *Kurz:*
  - 13 gegensätzliche Eigenschaftspaare.
  - Religiöse Tugenden hängen vom Glauben ab: christlich, pagan, „Heathen“, „Wotanic“.
  - Passionen wie Loyalty, Hospitality und Honor sollen Konflikt erzeugen, etwa „a loyal knight serving a cruel lord“.
  - Generationenspiel mit Erben [P, Q44].
  - Die Religion wirkt auf die Eigenschaften [P, Q42].
  - Passionen sind „strongly-held beliefs and emotional triggers“ [P, Q43].
  - Die Winterphase: G K42.
- *Prinzip:* Die Kultur legt fest, was als ehrbar gilt. Loyalitäten erzeugen Zwickmühlen.
- *Avereth:*
  - Das Zahlenwerk vermeiden (ENT-09; ENT-22: keine Moral- oder Temperamentzahl).
  - Als reines Erzählprofil anpassen.

**T16 · Ars Magica – Auren als Geografie des Übernatürlichen** · **A** · → IX-14
- *Kurz:*
  - Auren der vier Reiche haben Stärken von 1 bis 10.
  - Die göttliche „Dominion“ wächst mit der Besiedlung: Felder 1, Dorf 2, Stadt 3, Kirche 4, Kathedrale oder großes Kloster 5.
  - Magie-Auren liegen an besonderen Naturorten („perfect mountains and ancient forests“).
  - Feen-Auren liegen in der Wildnis und werden gespeist von „stories told about a place“.
  - Überschneiden sich Auren, gilt die stärkere. Das kann wechseln: In einem Dorf überwiegt nachts das Feenreich [P, Q45].
- *Prinzip:*
  - Das Übernatürliche hat eine Landkarte mit Stufen.
  - Auch Zivilisation hat eine eigene „Aura“.
- *Avereth:* Als statische Manadichte anpassen. Ohne Entscheidung keine Würfelmodifikatoren.

**T17 · Ironsworn und Starforged – Orakel:** bereits B §4.6. Hier nur: Orakel höchstens als Autorenwerkzeug beim Inhaltsbau, nie zur Laufzeit für Weltwahrheiten.

### 3.3 Progression Fantasy und LitRPG

**L1 · Gattungsrahmen** [P, Q46]
- LitRPG macht Spielmechanik zum Teil der Erzählung.
- Progression Fantasy betont anhaltendes Machtwachstum und braucht dafür keine Spieloberfläche.
- Manche Werke behandeln „levels, classes and abilities as established features of a fictional society“.
- Avereth gehört in diese Gruppe; laut Lore kennt die Gesellschaft Level, Rang und Klasse. Die sozialen Folgen des Rangs sind deshalb Weltgestaltung, nicht nur Mechanik.

**L2 · Dungeon Cores** · **V** als Akteur, **A** als Lore · → IX-22
- *Kurz:*
  - Ein empfindungsfähiger Dungeon ist der Protagonist. Er entwirft Etagen und erschafft Monster.
  - Er bezahlt mit Mana und gewinnt aus dem, was Abenteurer hereinbringen: „you need adventurers to grow, but if they clear you completely, you die“.
  - „Balancing lethality against sustainability“ [P, Q47; Sekundärquelle, informell].
- *Prinzip:* Der Dungeon ist eine Ökonomie, Abenteurer sind Ressource.
- *Avereth:*
  - Als planenden Akteur vermeiden. Das wäre ein Akteur im Hintergrund und widerspricht der festen Engine-Struktur aus Tor, Etagen und Reset.
  - Als Gelehrtenstreit in der Lore anpassen: „Zehren Dungeons von Kampf und Mana?“ Das ist Perspektivwissen, keine Mechanik.

**L3 · Dungeon Crawler Carl – jede Etage ein anderes Prinzip** · **A** eng, **V** für Zeitlimit und Show · → IX-24
- *Kurz:*
  - 18 Etagen. Jede ändert das Spielprinzip: U-Bahn-Labyrinth, Blasenwelten, Jagdgründe, Fraktionskriege, Rennen und mehr.
  - Bis zur Treppe gilt ein Zeitlimit, sonst bricht die Etage zusammen.
  - Rahmen ist eine intergalaktische Fernsehshow mit Sponsoren und Lootboxen [P, Q48].
- *Prinzip:* Vielfalt in linearer Abfolge durch eine neue Regel je Ebene.
- *Avereth:*
  - Eine lesbare Eigenschaft je Ebene passt zur linearen Abschnittsfolge; ENT-30 bleibt.
  - Zeitlimit und Kollaps (FOMO, Druck), Show-Ton und Boxen (ENT-22) vermeiden.

**L4 · Solo Leveling – Tore, Behörde, Spitzenränge** · **A**/**V** · → IX-23, IX-25
- *Kurz:*
  - Monster kamen durch Tore. Jäger haben Ränge von E bis S.
  - Die „Korean Hunters Association“ ist „the government agency responsible for overseeing all the hunters, gates, and guilds“, mit einem Überwachungsteam [P\*, Q49].
  - National-Level-Jäger „surpass a country's whole military“ und werden wie Könige behandelt.
  - Gilden werben Hochrangige an und werden nach der Zahl ihrer Spitzenjäger eingestuft [P, Q50].
  - Ein Dungeon Break folgt, wenn ein Tor nicht rechtzeitig geräumt wird [S].
- *Prinzip:*
  - Das Rangsystem ist eine öffentliche Institution.
  - Spitzenränge sind ein Machtfaktor des Staates.
  - Tore erzeugen Dringlichkeit.
- *Avereth:*
  - Das Behördenmodell vermeiden; die Gilde ist kein Staat und ersetzt keine Obrigkeit.
  - S als Abschreckung steht schon in der Lore.
  - Dungeon Breaks als Zeitgeber vermeiden (Hintergrundsimulation, FOMO). Höchstens als fester Zustand, in dem ein Anker entdeckt wird („übergelaufenes Tor“), nie als Countdown.

**L5 · Made in Abyss – Schichten, Fluch, Pfeifen** · **Ü** für Torstadt und Schichtökologie, **A** für Rang und Tiefe, **V** für den Aufstiegsfluch · → IX-02, IX-23, IX-24
- *Kurz:*
  - Die Stadt Orth umgibt „a strange, giant hole“. Relikte verlorener Zivilisationen ziehen die Höhlenforscher an.
  - Beim Aufstieg droht ein „potentially fatal“ Fluch, der stärker wird, je tiefer man war [P, Q51].
  - Jede Schicht hat eine eigene Ökologie (Wald, Verwerfung, Riesenkelche, gefrorene Öde) und eine eigene Fluchstufe. Unerfahrene dürfen nicht über Schicht 2 hinaus [P, Q52; Sekundärquelle].
  - Pfeifenränge mit Tiefengrenzen [S].
- *Prinzip:*
  - Tiefe bedeutet eigene Ökologie und mehr Gefahr.
  - Der Rang regelt sozial, wie tief man darf.
  - Eine ganze Stadtkultur lebt vom Loch.
- *Avereth:*
  - Torstadt-Kultur und Schichtökologie übernehmen.
  - Rang und Tiefe als Information anpassen. Die Spielerhoheit bleibt; es gibt keine Sperre.
  - Den Aufstiegsfluch vermeiden. Eine Strafe für den Rückweg widerspricht den kompakten sicheren Rückwegen aus Kanon §7.

**L6 · The Wandering Inn – Abenteurer, Goblins, Antinium** · **Ü**/**A** · → IX-18, IX-25
- *Abenteurer:*
  - Ränge: Bronze, Silver („largely considered the norm“), Gold, Named.
  - „Nations can be considered world powers purely based on having a Named Adventurer on retainer“.
  - Teams aus vier bis fünf Personen; der Teamrang folgt der Gesamtwirkung; nur wenige werden alt [P, Q53].
- *Goblins:*
  - Trotz Levelfähigkeit „viewed as a monstrous species“.
  - Gilden zahlten kleine Prämien je Ohr; Liscor schaffte die Prämie ab.
  - Eigene Ordnung mit Häuptlingen, Schamanen mit Ahnenerinnerung, Lords und Kings [P, Q54].
  - Die Herberge ist ein „safe haven for adventurers and outcasts“, mit dem Schild „No Killing Goblins“ [P, Q56].
- *Antinium:*
  - Eine Kastengesellschaft.
  - Ein Hive in Liscor ist Teil eines Friedensvertrags; die Furcht der Nachbarn bleibt [P, Q55].
- *Prinzip:*
  - Intelligente Monstergesellschaften haben eine eigene Ordnung.
  - Ihr Status ist verhandelt und von Ort zu Ort verschieden.
  - Vorurteile sind institutionell (Prämien) und lokal änderbar.
- *Avereth:*
  - Übernehmen. Laut Kanon sind Monster nicht automatisch feindlich; der Verdant Fang Court hat einen ausgehandelten Status.
  - Die Gilde hat laut Lore nur „limited formal contact with monster realms“.

**L7 · Goblin Slayer** · **A** · → IX-26
- *Kurz:*
  - Die Rangleiter reicht von Porzellan, dem niedrigsten Rang, bis unter anderem Silber und Gold.
  - Abenteurer schließen Verträge „to earn gold and glory“; die Gilde vergibt eine Spezialisten-Einstufung [P\*, Q57].
  - Goblinaufträge als schlecht bezahlte, gefährliche Anfängerarbeit [U].
- *Prinzip:* Der unterste Rang ist Verschleiß; die Gilde ist ein Arbeitsmarkt.
- *Avereth:* Als sozialen Realismus der F-Ränge anpassen, ohne neue Kosten (ENT-01).

**L8 · Cradle – Hinterland mit niedriger Machtdecke** · **Ü** für das Prinzip · → IX-01 (qualitative Stufen: G K37)
- *Kurz:*
  - Die Rezension beschreibt die „brutal culture of the Sacred Valley“ und „glimpses of expansive worldbuilding beyond“ [P, Q58].
  - Das Tal sei abgeschottetes Hinterland, dessen Stärkste draußen wenig gelten [S].
- *Prinzip:* Eine regionale Machtdecke; was hier Spitze ist, ist anderswo Durchschnitt.
- *Avereth:* Übernehmen. Laut Kanon hat Duskreach keinen S-Rang, Stärke folgt dem Ort, und die meisten Menschen sind F oder E.

**L9 · Monsterevolution (So I'm a Spider, So What?)** · **A** · → IX-20
- *Kurz:*
  - Monster sammeln Erfahrung und entwickeln sich an der Levelgrenze zu neuen, sichtbar anderen Formen. Skillwahl und Umstände prägen die Form.
  - Das Labyrinth hat Schichten: oben sicherer, in der Mitte Lava, unten weit Stärkere.
  - Monster haben Familien, üben Rache und kennen Hierarchie [P\*, Q59].
- *Prinzip:*
  - Evolution hängt an Erfahrung und Lebensraum und ist sichtbar.
  - Schichten sortieren Stärke.
- *Avereth:*
  - Die Lore erlaubt Evolution durch Ränge.
  - Evolution während des Spiels über bloße Zeit vermeiden; G verwirft solches Wachstum, siehe auch ENT-65.
  - Als festen Befund der Welt an manareichen Orten anpassen.

**L10 · Nicht geprüft:** Delve und He Who Fights With Monsters. Es gab keine abrufbare Quelle, und die Wikipedia-Seite zu HWFWM existiert nicht. Daher keine Aussagen.

### 3.4 Fantasyromane (nur Prinzipien)

**R1 · Ursula K. Le Guin – Earthsea** · **Ü** · → IX-10
- *Kurz:*
  - Ein Archipel ohne Kontinente.
  - Magie ist „central to life in most of Earthsea, but it is forbidden in the Kargish lands“.
  - Die meisten gehen nach dem Tod ins Trockene Land, „except the Kargs“.
  - Le Guin kritisierte die Annahme, Gesellschaften müssten dem mittelalterlichen Europa ähneln [P, Q60].
  - Vom Vater lernte sie die „delight in the idiosyncrasies of various cultures“. Ihre Protagonisten sind oft Anthropologen, die eine fremde Gesellschaft verstehen wollen [P, Q61].
- *Prinzip:* Nachbarkulturen unterscheiden sich in ihren Grundannahmen über das gemeinsame Übernatürliche (Magie, Tod). Sie werden von innen heraus verstanden.
- *Avereth:* Übernehmen. Das passt genau, weil Avereth keine neuen Völker einführt, aber ein gemeinsames System hat: Rang, Mana, Seelenrückführung, Gilde.

**R2 · Kate Elliott – Standards und Sichtbarkeit** · **Ü** · → IX-11
- *Kurz:*
  - „the status quo does not need to be described by those who live at the center of a dominant culture“.
  - Ihr Schluss: „the world can and will speak for itself, in a multiplicity of voices, not just in one“ [P, Q62].
  - Methode „Who is visible?“: Wer gilt als wichtig genug, um gesehen zu werden? Dazu Geschlecht, Alter, Stand, Sprache, Religion. Sie warnt vor dem unbewussten englisch-mittelalterlichen Standard [P, Q63].
- *Prinzip:* Unausgesprochene Standards prüfen und Sichtbarkeit bewusst verteilen.
- *Avereth:* Als Narratorleitlinie übernehmen. Sie passt zur Lore („families and festivals“) und mindert die Neigung des LLM zum generischen Mittelalter.

**R3 · Marie Brennan – gegen Monolithen** · **Ü** · → IX-11
- *Kurz:* Monolithisch sind „fictional societies where something (religion, fashion, sports, whatever), is exactly the same for every single person“, „with no regional, historical, class, or other variations“ [P\*, Q64].

**R4 · Robin Hobb – Standesrang von Fähigkeiten, Umweltmonopole** · **A** · → IX-10, IX-12
- *Kurz:*
  - Die Six Duchies sind feudal; Gemeine haben Grundrechte.
  - Zwei Magien: Der Skill geht über die königliche Blutlinie. Der Wit ist eine Bindung an Tiere; seine Anwender sind „persecuted“ und „relegated to lower classes“ [P, Q65].
  - Bingtown-Händler; Händler aus den Rain Wilds verkaufen Waren aus Elderling-Ruinen.
  - Den gefährlichen Fluss befahren nur lebende Schiffe.
  - Der Sklavenhandel ist „despised but highly profitable“ [P, Q66].
- *Prinzip:*
  - Fähigkeiten tragen Prestige oder Stigma eines Standes.
  - Die Umwelt erzeugt Handelsmonopole.
- *Avereth:*
  - Prestige und Stigma von Fähigkeiten je Reich als Erzählprofil anpassen, ohne Mechanik.
  - Zugangsmonopole durch die Umwelt als Inhalt anpassen, etwa Pässe durch das Aschehochland nur mit Eidgeleit.

**R5 · Terry Pratchett – Realismus der Institutionen** · **A** · → IX-26
- *Kurz:*
  - Hunderte Gilden treiben die Wirtschaft und übernehmen staatliche Aufgaben.
  - Die Assassinengilde gilt der Elite als beste Allgemeinbildung.
  - Ein neuer Patrizier braucht die Zustimmung aller Gilden.
  - Die Stadt ist in Arm und Reich geteilt [P, Q67].
  - Die „Boots theory“: Arme zahlen auf Dauer mehr, weil billige Stiefel schneller verschleißen [P, Q68].
- *Prinzip:* Institutionen sind pragmatisch und haben Folgen im Alltag. Armut kostet.
- *Avereth:* Anpassen: Gilde mit Alltag (Arbeitsmarkt, Vermittlung, Zeugnisse), ohne Verschleiß- oder Kostenmechanik (ENT-01).

**R6 · Tolkien – Kette der Überlieferung** · **Ü** für das Prinzip · → IX-08
- *Kurz:*
  - Das Rote Buch ist eine gefundene, mehrfach abgeschriebene Quelle.
  - Die erste Abschrift „contained much that was later omitted or lost“. In Gondor wurde sie annotiert und korrigiert.
  - Widersprüche zwischen den Büchern erklärt Tolkien als „Bilbo's lies“ [P, Q69].
- *Prinzip:* Abschrift, Auslassung, Korrektur und Eigennutz erklären Widersprüche innerhalb der Welt.

**R7 · Gene Wolfe – begrenzte Perspektive, tiefe Zeit** · **A** · → IX-08, IX-09
- *Kurz:*
  - Ich-Erzählung, angeblich übersetzt, in der fernen Zukunft einer sterbenden Erde.
  - Archaische Wörter stehen für die „closest twentieth-century equivalents“ [P, Q70].
  - Der Essay: „There are deliberate gaps in his narrative, but he does little to hide these gaps“ [P, Q71].
- *Prinzip:*
  - Die Welt erscheint nur durch eine begrenzte Stimme.
  - Lücken bleiben sichtbar.
  - Die Vergangenheit liegt in Schichten.
- *Avereth:*
  - Anpassen. Der Narrator bleibt bei Alarics Wahrnehmung; Lücken gelten nur für Deutungen.
  - Laut Produktinhalt .277 stammt Alaric von der Erde (`campaign_start.json`, Sichtbarkeit `secret`). Er hat deshalb von selbst eine „Übersetzer“-Perspektive. Die Herkunft bleibt geheim; der Hinweis wirkt nur in seiner Wahrnehmung und Wortwahl.
  - Optionaler Narratorhinweis: Alaric benennt Fremdes mit irdischen Näherungen, die Einheimische korrigieren.

**R8 · Frank Herbert – Dune** · **Ü** · → IX-12
- *Kurz:*
  - Die Wasserknappheit ist auch eine Metapher. Der Roman gilt als „first planetary ecology novel on a grand scale“ [P\*, Q72].
  - Die Fremen leben in einer Gesellschaft „around the collection, storage, and conservative use of all moisture“:
    - Spucken ist ein Ehrerweis, Tränen werden verehrt.
    - Das Wasser der Toten wird destilliert.
    - Wasserringe dienen als Währung.
    - Anführer werden durch Zweikampf bestimmt.
    - Schilde meidet man wegen der Würmer.
    - Es gibt einen Langzeitplan zur Umgestaltung des Planeten [P, Q73].
- *Prinzip:* Eine einzige Knappheit durchdringt Recht, Ritual, Währung, Technik und Bewegung.

### 3.5 Content-Vielfalt allgemein

**C1 · Kate Compton – zehntausend Schalen Haferbrei** · **Ü** · → IX-28
- *Kurz:*
  - „It's more important to have a smaller number of distinct items than a nonillion items that most players can't tell apart“.
  - Test: „Would you write fanfic about this generated object?“
  - „barnacling“: Mittelgroßes neben Großes setzen.
  - Kuratieren, also gute Seeds behalten [P, Q19].
  - Rabii & Cook: Ein großer Möglichkeitsraum kann „a bland space of very similar outputs“ sein; Vielfalt kostet kodiertes Designwissen [P, Q20].

**C2 · Handarbeit statt Generator für Wichtiges** · **Ü** · → IX-28
- *Kurz:*
  - Morrowind wurde von Hand gebaut statt wie Daggerfall generiert [P\*, Q11].
  - Skyrim gab generierte Landschaften auf [P\*, Q1].
  - Daggerfall hatte rund 15 000 Orte [S].

---

## 4. Eigenständige Avereth-Vorschläge

Alle Vorschläge beachten die Leitplanken: keine Hintergrundsimulation, keine zweite Zustandsbank, keine Skalierung nach Spielerlevel, keine geskriptete Hauptquest. Weltanker werden entdeckt, nicht gewürfelt. Wissen ist Belohnung. Nur die Engine bucht Wert. Abweichungen sind je Vorschlag benannt.

### 4.1 Regionen, Siedlungen, Wege

**IX-01 · Regionsblatt mit zwei Leitmerkmalen und fünf Grundfragen**
- *Art:* K + N · *Priorität:* hoch
- *Herkunft:* SWN (Q26), Skyrim (Q1), Witcher 3 (Q3), Cradle (Q58), Points of Light (Q41).
- *Inhalt:* Ein festes Blatt im Weltbestand für jedes der fünf Reiche und für jede bespielte Unterregion. Felder:
  1. **Geländesignatur** in einem Satz.
  2. **Zwei Leitmerkmale.** Jedes hat 2–3 Aufhänger in fünf Fächern:
     - *Reibung* – nicht automatisch feindlich;
     - *Rückhalt* – nicht automatisch sympathisch;
     - *Verwicklung*;
     - *Ding* – nur erzählt oder als Verweis auf einen Katalog;
     - *Ort* – Kandidat für einen Weltanker.
  3. **Lage** bei Kampagnenbeginn.
  4. **Machtdecke:** öffentlich bekannter Spitzenrang und die Ränge im Alltag.
  5. **Dichtemodell:** dicht, Grenzmark mit dünner Besiedlung, oder fremde Ordnung.
  6. **Fünf Grundfragen:**
     - Was zieht Abenteurer an?
     - Was ist der größte Konflikt?
     - Wie steht man zu Fremden, Abenteurern und Monstern?
     - Wer setzt Recht durch?
     - Wo kommt man an?
- *Nutzung:*
  - Beim Betreten einer Region erhält der Narrator Geländesignatur und Leitmerkmale, etwa 1–2 Zeilen.
  - Die Aufhänger speisen die Erzählung, Gerüchte (nur konform mit U9-B) und den Bau von Weltankern.
  - Die Engine bucht daraus nichts.
- *Beispiel:* eigene Formulierung, Rangangaben aus der Lore.

| Reich | Leitmerkmal 1 | Leitmerkmal 2 | Dichtemodell | Machtdecke (öffentlich) |
|---|---|---|---|---|
| Valedorn Crown | Kronmarkt: alles ist zu haben, gegen Siegel und Gebühr | Tempelgnade: Weihe, Heilung, seltene Seelenrückführung als Privileg | dicht | S (3) |
| Caelreth | Gehütetes Wissen: Evolutionswissen als Familiengut (Lore) | Waldsaum: Handel, Forschung und Grenzstreit mit dem Fang Court (Lore) | dichter Kern, offener Saum | S (2) |
| Duskreach | Wall ohne Schild: kein S-Rang, Festungen, Bündnisse (Lore) | Kontraktland: Gildenaufträge, Söldnerdienst (Lore) | dünn besiedelte Grenzmark | A (kein S) |
| Ashen Scale Dominion | Eid und Blut (Lore) | Glut und Asche: Hitze, Pässe, Obsidian | fremde Ordnung | S (3) |
| Verdant Fang Court | Verhandelter Rang: Gefälligkeit, Herausforderung, alte Pakte (Lore) | Der alte Wald: Bestienlinien, Waldgeister (Lore) | fremde Ordnung | S (2) |

- *Leitplanken:* Das Blatt ist statisch; die Lage ändert sich nur durch gebuchte Ereignisse (ENT-65). Keine Fraktionswerte, keine Skalierung.
- *Bezug:* verfeinert G-35 (Reichskultur); Stufe 1 von B (Narratorinformation).
- *Aufwand:* gering, nur Inhalt.
- *Risiko:* Klischees. IX-11 wirkt dagegen.

**IX-02 · Siedlungsprofil: Grund, Erzeugnis, Recht, Sitte**
- *Art:* K, dazu E klein · *Priorität:* hoch
- *Herkunft:* KCD (Q5), Dungeon World (Q29), Bannerlord (Q18), Pathologic (Q16), BitD (Q28), Made in Abyss (Q51).
- *Inhalt:* Feste Felder, bei Entstehung gesetzt:
  - Größe;
  - Gründungsgrund: Furt, Pass, Erz, Tempelgut oder Kloster, Feste, Markt, Dungeontor, Außenposten einer Akademie;
  - Haupterzeugnis;
  - Bindung zu einer anderen Siedlung: liefert an, schwört Treue, Fehde;
  - Bedarf und Überfluss, je eines, nur erzählt;
  - Wehr und Wohlstand, je drei Stufen;
  - Ortsrecht: eine Regel, die ein Alltagsproblem verrät;
  - eine Sitte aus Gründungsgrund oder Landschaft.
  Die sichtbare Eigenart (G-32) bleibt das eine Merkmal beim Erstbesuch; das Profil liefert ihren Grund.
- *Nutzung:*
  - Beim Erstbesuch 1–2 Narratorzeilen.
  - Lesehilfe für PULSE: Wehr und Wohlstand färben `trouble` und `life`.
  - Händler dürfen das Haupterzeugnis erwähnen, buchen aber nicht automatisch Ware oder Preis.
- *Beispiel, frei erfunden:* „Kettfurt, Dorf in Valedorn.“
  - Gründung an einer Furt der Handelsstraße; Seile und Fährdienst; liefert an Alderwatch.
  - Bedarf Eisen, Überfluss Hanf; Bürgerwehr.
  - Ortsrecht: „Nach dem Abendläuten setzt keine Fähre über“. Es verrät nächtliche Strömung und Schmuggel.
  - Sitte: Fährleute legen vor der ersten Fahrt ein Hanfband ins Wasser.
- *Erzeugte Siedlungen:* aus kleinen kuratierten Katalogen (IX-28), mit Seed und Siedlung als Schlüssel.
- *Leitplanken:*
  - ENT-155: keine automatisch gebuchten Waren oder Preise.
  - ENT-23: keine Marktsimulation.
  - Keine Änderung zwischen den Sitzungen wie bei Dungeon World.
- *Bezug:* G-32, ENT-155. Ein Sortiment nach Ort (W2 über E-W1) bleibt in der Ausgestaltung eine eigene Entscheidung.

**IX-03 · Viertel aus Köder, Macht und Reibung (nur Großstädte)**
- *Art:* K · *Priorität:* mittel
- *Herkunft:* McDowall (Q31, Q32), Pointcrawl in der Stadt (Q23).
- *Inhalt:* Für die Hauptstädte (Crownheart, Asterhall, Blackgate) und die Startstädte (Alderwatch, Glassmere, Ashbridge) je 3–5 Viertel. Jedes Viertel hat:
  - einen Namen aus einem Wort;
  - drei Köder, nämlich einen Leitbegriff und zwei verbundene Orte oder Dinge;
  - eine Macht, also eine Institution mit Mitteln;
  - drei Reibungen, die an diese Macht gebunden sind.
  Grenzen dürfen umstritten sein. Viertel sind Orte im bestehenden Ortsmodell; die Wege dazwischen sind abstrakt.
- *Beispiel, frei erfunden:* „Ashbridge, Viertel ‚Wallgrund‘.“
  - Köder: alte Ausfallpforte, Söldnermarkt, Archiv der Grenzverträge in der Gildenhalle.
  - Macht: Kommandantur der Mauer.
  - Reibungen: Torsperre nach dem Abendhorn; Werber, die Neulinge in Kompanien drängen; Streit um Beuteanteile zwischen Kommandantur und Gilde.
- *Leitplanken:*
  - Mächte handeln nicht im Hintergrund (ENT-08, ENT-66).
  - Reibungen sind Weltlage, keine Aufträge.

**IX-04 · Wegcharakter: Kanten als Inhalt**
- *Art:* K + E klein · *Priorität:* mittel
- *Herkunft:* Pointcrawl (Q23), DD2 (Q7, Q8), Gothic (Q6).
- *Inhalt:*
  - Jeder Wegabschnitt im Weltbestand erhält eine Art: Königsstraße, Karrenweg, Pfad, Pass, Furt, Schneise.
  - Dazu kommen 1–2 feste Merkmale: Zollbrücke, Wegschrein, Rasthof, Grenzpfähle.
  - Wegkenntnis folgt .277: Ein Bericht oder eine Beschreibung bucht `reported`.
  - Der Wegcharakter färbt nur die Lesart offener PULSE-Fenster: An der Furt heißt `obstacle` Hochwasser, an der Zollbrücke heißt `trouble` Zöllner.
- *Beispiel:* „Harzweg (Glassmere zum Waldsaum): Karrenweg, Merkmal ‚Bannpfähle‘ (Grenzpfähle eines alten Pakts), eine Etappe.“
- *Leitplanken:* keine Änderung der Chancen (ENT-35), keine Wegsimulation.

### 4.2 Wissen, Entdeckung, Überlieferung

**IX-05 · Drei-Wege-Regel mit Weiterverweis (Prüfung beim Inhaltsbau)**
- *Art:* K + E klein (Prüfskript) · *Priorität:* hoch
- *Herkunft:* Three-Clue-Rule (Q21), Umkehrung und knotenbasiertes Design (Q22).
- *Inhalt:*
  - Jeder Weltanker mit mechanischem Wert (Fundstätte G-06, Meister G-19, Wunder G-34, Legende G-36) braucht im Weltbestand mindestens drei unabhängige Zugänge aus verschiedenen Kanalarten:
    - öffentliches Ereignis oder Gerücht nach U9-B;
    - Schrift oder Karte;
    - Fachperson mit plausibler Quelle;
    - sichtbare Anlagerung oder Spur nach WELT-19;
    - Gildenarchiv.
  - Jeder Anker enthält selbst mindestens einen Verweis auf einen anderen Anker.
  - Gleichartige Zugänge zählen als einer.
  - Ein Prüfskript beim Inhaltsbau meldet Anker mit weniger als drei Zugängen oder ohne Weiterverweis.
- *Wirkung:* Ein Netz statt einer Kette. Wissen bleibt Belohnung, kein Anker ist Pflicht (.277: keine Pflichtsuche).
- *Bezug:* verschärft G-07 (Wege zum Anker) und G-37 (Spurenketten: ein Anker verweist auf einen weiteren) zu einer prüfbaren Mindestregel.

**IX-06 · Wissensposten: ortsunabhängig, an Kanäle gebunden**
- *Art:* K + E klein · *Priorität:* mittel
- *Herkunft:* Secrets & Clues (Q25), Monster Overhaul (Q36).
- *Inhalt:*
  - Je Region 6–10 kurze Fakten im Weltbestand, je ein Satz. Beispiel: „Die Köhler am Waldsaum zahlen dem Fang Court einen Holzzehnt in Harz.“
  - Öffnet eine Szene einen passenden Kanal, bietet die Engine höchstens einen noch unbekannten Posten als Erzählangebot an. Passende Kanäle sind eine Fachperson mit plausiblem Wissensweg, eine Schrift oder ein Ort mit sichtbarem Beleg.
  - Gebucht wird der Posten erst, wenn die Erzählung ihn tatsächlich weitergibt, mit Quelle und Zeit.
- *Leitplanken:*
  - U9-B und ENT-65: keine Geheimnisse über Gerüchte, keine allwissenden NPCs, gebucht wird erst die erzählte Weitergabe.
  - Geheime Posten nur über Schrift oder Ort.
- *Bezug:* G-08 (Geheimnis mit Antwort), Wissen mit Quelle in `knowledge.js`.

**IX-07 · Zeichenleiter: Eskalation durch Annäherung**
- *Art:* E klein · *Priorität:* hoch
- *Herkunft:* Mythic Bastionland (Q34, Q35); Vorschattung aus B (A1).
- *Inhalt:*
  - Große Anker und Legenden tragen eine geordnete Leiter aus 3–6 Zeichen, von fern nach nah.
  - Öffnet PULSE in derselben oder einer Nachbarregion ein Fenster der Art `trace` oder `strange`, wählt die Engine statt einer freien Spur das nächste noch nicht gezeigte Zeichen des nächstgelegenen Ankers.
  - In derselben Region geht das bis zum letzten Zeichen, in einer Nachbarregion nur bis zum zweiten.
  - Gezeigte Zeichen stehen als Ereignisse im Protokoll; der Fortschritt wird daraus abgeleitet. Es entsteht keine zweite Bank.
  - Die Leiter endet, sobald der Anker gefunden ist. Zeit allein rückt nichts vor.
- *Beispiel, frei erfunden:* Legendenanker „Der Eidstein unter dem Harzhügel“.
  1. Händler erwähnen warmen Nebel im Winter.
  2. Eine Ascheschicht liegt im Bachbett.
  3. Ein drakonisches Eidzeichen steht auf einem Grenzpfahl.
  4. Hirten meiden den Hügel nachts.
  5. Der Hügel selbst: der Anker, Fund nach G-06.
- *Leitplanken:*
  - Keine Änderung der Chancen (ENT-35).
  - Keine Fronten oder Uhren (ENT-66).
  - Deterministisch aus Seed, Anker und Protokoll.
- *Bezug:* WELT-19 (Spur), G-07, G-36. Ein gezeigtes Zeichen zählt als Zugang nach IX-05.

**IX-08 · Überlieferung in Fassungen**
- *Art:* K + E klein · *Priorität:* mittel
- *Herkunft:* TES (Q11, Q12), Tolkien (Q69), Wolfe (Q70, Q71).
- *Inhalt:*
  - Legendenanker (ENT-159) speichern 2–3 Fassungen mit Herkunft. Mögliche Herkünfte: Tempelchronik aus Valedorn, Akademieschrift aus Caelreth, Wachlied aus Duskreach, Eidgesang aus dem Aschehochland, Waldrede des Fang Court.
  - Harte, mechanisch relevante Fakten wie Ort oder Existenz eines Fundes stimmen in allen Fassungen überein oder fehlen. Sie sind nie falsch.
  - Deutung, Schuld, Motiv und Bewertung dürfen abweichen und bleiben offen („We don't settle those questions“).
  - Wissensereignisse tragen die Fassung als Perspektive. Der Narrator spricht mit der Stimme der Quelle und erfindet keine neue Fassung.
- *Variante nach Tolkien:* eine spätere Abschrift mit fester Lücke. Unvollständigkeit ist dann Inhalt, kein Zufall.
- *Leitplanken:* ENT-20 (keine Verfälschung, kein Stufenabstieg), ENT-159.

**IX-09 · Herkunftszeile und Zweitbesuchsdetail**
- *Art:* K + N · *Priorität:* mittel
- *Herkunft:* Dark Souls (Q13, Q14), Bücher in Morrowind (Q11).
- *Inhalt:*
  - Unikate, Trophäen und seltene Materialien (G-25, G-36) tragen eine feste Herkunft in einem Satz. Sie stammt aus dem Inhalt des Ankers, nicht vom Narrator, und kann ein Zugang nach IX-05 zu einem anderen Anker sein.
  - Orte mit Anker erhalten ein festes Detail, das erst beim zweiten Besuch genannt wird.
  - Narratorregel für Lore ohne Mechanik: „eine Andeutung, keine Erklärung“.
- *Beispiel:* „Klinge mit Harzrinne; im Griff eingeritzt das Zeichen der Wachkompanie, die am Harzhügel verschwand.“

### 4.3 Kulturen und Gesellschaft

**IX-10 · Kultur als Haltung zum gemeinsamen System**
- *Art:* K + N · *Priorität:* hoch
- *Herkunft:* Earthsea (Q60, Q61), Hobb (Q65), Pendragon (Q42–Q44).
- *Inhalt:* Avereth führt keine klassischen Fantasyvölker ein. Kulturelle Verschiedenheit entsteht deshalb aus der Haltung zu dem, was alle teilen: Rang und Evolution, Mana und Lernen, Tod und Seelenrückführung, die Gilde, die Monster. Die Tabelle ist ein Vorschlag; wo die Lore etwas belegt, ist das vermerkt.

| Reich | Rang bedeutet … | Wissen und Lernen | Tod und Rückführung | Gilde | Monster |
|---|---|---|---|---|---|
| Valedorn | Amt und Pflicht vor Krone und Tempel | Akademien, Hofgelehrte | seltene Tempelleistung mit Vorrangfolge (Lore: extrem teuer) | stolzer Partner im Zentrum | Handel unter Siegel |
| Caelreth | Forschungsertrag, Familienehre | Evolutionswissen als gehütetes Familiengut (Lore) | Gegenstand der Forschung | Lieferant von Proben, Geldgeber für Expeditionen | Studienobjekt und Handelspartner (Lore) |
| Duskreach | Schild für die anderen | Drill, Praxis, Söldnerlehre | fern und unbezahlbar | Lebensader (Lore: Kontrakte) | Grenzgefahr, gelegentlich Handel |
| Ashen Scale | Blut, Eid, persönliche Autorität (Lore) | Wissen der Linien | offen | begrenzter formaler Kontakt (Lore) | Menschen werden nach ihrer Fähigkeit zum Eid beurteilt |
| Verdant Fang | verhandelter Status (Lore) | Paktwissen, Waldkunde | offen | über Pakte geduldet (Vorschlag) | Menschen werden nach ihrem Jagdverhalten beurteilt |

- *Prestige und Stigma von Fähigkeiten nach Hobb:* Bindung an Tiere ist etwa am Waldsaum geachtet und im Kronland beargwöhnt. Nur Erzählung.
- *Leitplanken:* keine Zahlen (ENT-09, ENT-22); keine neuen Völker; die Autonomie der NPCs bleibt (C).
- *Bezug:* G-35, G-41.

**IX-11 · Innere Vielfalt und sichtbarer Alltag**
- *Art:* K + N · *Priorität:* hoch
- *Herkunft:* Brennan (Q64), Elliott (Q62, Q63), Pratchett (Q67).
- *Inhalt:*
  - **Zwei Bruchlinien je Reich**, entlang von Region, Stand, Generation oder Glauben:
    - Valedorn: Kronstadt gegen Provinzadel, Tempel gegen Handelshäuser.
    - Caelreth: alte Magierfamilien gegen Stipendiaten.
    - Duskreach: Garnison gegen Söldnerkompanien.
    - Ashen Scale: drakonische Blutlinien gegen andere feuerangepasste Arten (Lore).
    - Verdant Fang: Bestienlinien gegen Waldgeister (Lore).
  - **Drei sichtbare Alltagsrollen je Siedlung**, etwa Fuhrleute, Wäscherinnen, Schreiber, Gerber, Köhler, Ammen, Torwächter.
  - **Narratorregel:** Es gibt keine Einheitsmeinung. Wenigstens eine Figur widerspricht dem Klischee ihres Reiches.
- *Leitplanken:* keine Fraktionswerte; nur Inhalt und Narrator.

**IX-12 · Knappheit prägt Sitte**
- *Art:* K + N · *Priorität:* mittel
- *Herkunft:* Dune (Q72, Q73), Pathologic (Q16), Hobb (Q66), KCD (Q5).
- *Inhalt:* Je Reich, auf Wunsch auch je Siedlung, eine knappe und eine reichliche Ressource. Daraus folgen 2–3 Sitten, ein Rechtssatz und ein Gruß oder Tabu. Vorschläge, frei erfunden und mit der Lore vereinbar:

| Reich | knapp | reichlich | daraus folgt |
|---|---|---|---|
| Aschehochland (Ashen Scale) | kühles Wasser, Schatten | Wärme, Obsidian | Gästen wird zuerst Wasser gereicht; wer es annimmt, steht unter Gastrecht und Eid. Ein fremdes Herdfeuer zu löschen ist eine Kränkung. |
| Verdant Fang | die Erlaubnis (Revierrecht) | Holz, Wild | Jagd nur mit „Revierwort“; einen alten Baum fällt niemand ohne Pakt. |
| Duskreach | sichere Nächte | Waffen | Das Abendhorn gilt; wer Wache stand, isst zuerst. |
| Valedorn | Zugang zu Hof und Tempel | Waren | Fürsprache und Siegel gelten mehr als Geld. |
| Caelreth | freies Wissen | Magier | Lehrlingsgelübde; unter Gelehrten muss man zitieren. |

- *Leitplanken:* keine Überlebensmechanik (ENT-01); keine Knappheitsspirale wie in Pathologic.

**IX-13 · Ehr- und Bindungsprofil je Kultur**
- *Art:* N · *Priorität:* mittel
- *Herkunft:* Pendragon (Q42–Q44), Lore (Eid, Gefälligkeit), Dune (Wasserringe, Q73).
- *Inhalt:* Je Kultur kurz festhalten, was bindet, was als ehrbar und was als schändlich gilt:

| Kultur | was bindet |
|---|---|
| Ashen Scale | gesprochener Eid vor Zeugen |
| Verdant Fang | Gefälligkeit und Gegengabe, angenommene Herausforderung |
| Valedorn | gesiegelter Vertrag, Tempel als Zeuge |
| Caelreth | Lehrvertrag, Urheberschaft |
| Duskreach | geteilte Wache, Blutschuld |
| Gilde | Kontrakt mit Hinterlegung (Lore) |

  Der Narrator begründet damit die Urteile der NPCs. Zusagen und Anliegen bleiben bei den bestehenden Mitteln aus Forschung C.
- *Leitplanken:* keine Ruf- oder Moralzahl (ENT-09, ENT-20, ENT-22).

### 4.4 Ökologie und Monster

**IX-14 · Manadichte als statische Ortsgröße**
- *Art:* K, dazu E beim Inhaltsbau · *Priorität:* mittel
- *Herkunft:* Ars Magica (Q45); Lore: Dungeons entstehen durch konzentriertes Mana.
- *Inhalt:*
  - Jede Region und jeder Ankerort trägt im Weltbestand eine Manadichte von 0 bis 5.
  - Siedlungen und Tempel haben eine eigene, „geordnete“ Prägung. Alte Wälder, Vulkane und Tiefen sind dicht.
  - Nutzung:
    - Platzierung von Dungeons und außergewöhnlichen Individuen beim Weltbau (G-02, G-03, IX-20);
    - Erklärung, warum Akademien am Waldsaum stehen;
    - Textur für den Narrator: Luft, Licht, Geräusche.
  - Überlagerungen nur erzählt, etwa am Waldrand nachts dichter.
- *Leitplanken:* statisch, kein Wachstum, ohne Entscheidung keine Würfelmodifikatoren, keine Abhängigkeit vom Spieler.

**IX-15 · Population mit Antrieb und Beziehung**
- *Art:* K + N · *Priorität:* hoch
- *Herkunft:* Monster Overhaul (Q36), Necropraxis (Q37), Kate Plays (Q38), Alexandrian (Q24), Gothic (Q6).
- *Inhalt:*
  - Ein kurzer Eintrag je **Monsterfamilie**, nicht je Art (ENT-22). Felder:
    - Lebensweise: Revier, Rudel, Hort, Wanderung;
    - Antrieb: Nahrung, Revier, Hort, Eid oder Glaube;
    - typische Spur (WELT-19);
    - Drohverhalten;
    - Beziehung zu Menschen: gejagt, gezähmt, gemieden, verhandelt;
    - ein Wissensfakt als Belohnung.
  - Je Region höchstens eine Beziehung zwischen zwei Populationen: Rivalität, Beute oder Duldung.
  - Feindschaft wird nicht im Voraus festgelegt.
- *Nutzung:* Narratorkontext bei Begegnungen. Die Spieleransicht (UI-I4) zeigt nur erworbenes Wissen.
- *Leitplanken:* kein Arten-Bestiarium als Datenbank, keine Ökosimulation (ENT-22).

**IX-16 · Nachwirkung beim Wiederbesuch (eng gefasst)**
- *Art:* N, E später · *Priorität:* niedrig
- *Herkunft:* Konfliktprüfung bei Alexandrian (Q24), Machtvakuum bei Kate Plays (Q38).
- *Inhalt:*
  - Nach einem gebuchten Ereignis wie „Lager einer Population geräumt“ darf die Engine beim nächsten Besuch höchstens einen Erzählhinweis auf mögliche Folgen anbieten, etwa Spuren eines Nachbarn, der das Revier prüft.
  - Eine neue Tatsache entsteht nur durch einen erzählten und gebuchten Vorgang (ENT-65).
- *Urteil:* zurückhaltend. Keine Konfliktwürfe, keine Uhren (ENT-66).

**IX-17 · Beute folgt Lebensweise**
- *Art:* E (Prüfung) · *Priorität:* mittel
- *Herkunft:* Hortlogik aus B/X [S], Monster Overhaul (Q36), Spriggan's Den (Q40).
- *Inhalt:* Prüfregel für Beutekataloge:

| Gruppe | was es zu holen gibt |
|---|---|
| nicht-sapiente Fauna | nur Körpermaterial (heute: Autoloot nach Anatomie, G) |
| werkzeugnutzende oder soziale Monster, etwa der Monsteranker `goblin` | Gebrauchsgut, wenig Münze; der Gemeinschaftsvorrat liegt im Lager |
| hortende Linien | der Hort liegt im Lager, nicht beim Einzelnen |
| Menschen | Münze und Ausrüstung |

- *Wirkung:* Beute wird erklärbar, Lager werden zu Zielen, und Wissen über die Lebensweise lohnt sich.
- *Leitplanken:* keine neuen Zufallsquellen; Werte nur aus der Engine.

**IX-18 · Vertragsorte und Statusgefälle intelligenter Monster**
- *Art:* K + N · *Priorität:* mittel
- *Herkunft:* The Wandering Inn mit Antinium und Goblins (Q54–Q56); Lore zum Verdant Fang Court, zu den Beziehungen Caelreths und zum begrenzten Kontakt der Gilde.
- *Inhalt:*
  - **Vertragsort als Weltanker:** eine anerkannte Gesandtschaft des Fang Court in einer Grenzstadt Caelreths, unter einem alten Pakt, mit eigenen Regeln, Nutzen und Misstrauen.
  - **Regionales Statusgefälle:** Wie werden intelligente Monster behandelt?
    - Valedorn: Handel unter Siegel.
    - Caelreth: verhandelnde Partei.
    - Duskreach: Misstrauen, oft als Plünderer behandelt.
    - Ashen Scale und Verdant Fang: Hier haben Menschen den Fremdenstatus.
  - Lokale Änderungen nur durch gebuchte Ereignisse.
- *Offene Frage:* §7, Frage 6.
- *Bezug:* G-41; MON-05 (von G als Mechanikbezug genannt).

**IX-19 · Drohstufe territorialer Fauna**
- *Art:* N + E (Prüfung) · *Priorität:* mittel
- *Herkunft:* Gothic (Q6); Monsteranker mit `temperament`.
- *Inhalt:*
  - Territoriale Fauna (`defensive` und Teile von `aggressive`) zeigt vor dem Angriff eine Drohgebärde.
  - Der Spieler kann ohne Kampf zurückweichen.
  - Zu prüfen: Kann der bestehende Zustand vor Kampfbeginn (`pending_combat`) als Drohstufe dienen? Raubtiere aus dem Hinterhalt bleiben ausgenommen.
- *Wirkung:* Monster erscheinen als Populationen statt als Gegner. Die Gefahr wird angekündigt (Kanon: nachvollziehbar).

**IX-20 · Evolution als Befund am Ort**
- *Art:* K · *Priorität:* mittel
- *Herkunft:* So I'm a Spider, So What? (Q59), Lore (Evolution durch Ränge), Ars Magica (Q45).
- *Inhalt:*
  - Weiterentwickelte Individuen existieren ab der Entstehung der Welt an manareichen Orten (IX-14), als Besonderheit einer Population (G-02, G-03, ENT-150).
  - Sichtbare Merkmale zeigen die Entwicklung: Färbung, Wuchs, Glut.
  - Während des Spiels entwickelt sich nichts über bloße Zeit.
- *Leitplanken:* G verwirft Wachstum über Zeit; ENT-65; keine Skalierung nach Spielerlevel.

### 4.5 Dungeons

**IX-21 · Dungeongattungen als lesbare Versprechen**
- *Art:* K + E klein · *Priorität:* hoch
- *Herkunft:* Elden Ring (Q9, Q10), Bausätze aus Skyrim (Q2), Compton (Q19).
- *Inhalt:*
  - Ein kleiner geschlossener Katalog aus 5–7 Gattungen, an Regionen gebunden.
  - Jede Gattung hat Bausatzvokabular, Gefahrenklasse, Materialklasse und ein Zeichen am Tor.
  - Das Gründungsmerkmal (G-10, G §6.3, ENT-151) individualisiert innerhalb der Gattung.
  - Neue kleine Dungeons aus Weltankern (G-12) erhalten ihre Gattung aus der Region.

| Gattung (Vorschlag) | Regionen | Bausatz (Auswahl) | Gefahrenklasse | Materialklasse |
|---|---|---|---|---|
| Stollen | Duskreach, Vorgebirge | Stützbalken, Erzadern, Förderhaspel | Einsturz, schlechte Luft | Erz, Kristall |
| Grabgewölbe | Valedorn, Caelreth | Nischen, Totenlampen, Siegeltüren | Fallen, Geister (Monsteranker `spirit`) | alte Münzen, Weihegaben, Schriften |
| Wurzelhöhle | Waldsaum, Verdant Fang | Wurzeldecken, Pilzbänke, Harztropfen | Sporen, Ranken, Rudel | Harz, Pilze, Bestienteile |
| Glutkammer | Grenze zum Aschehochland | Basaltsäulen, Ascheböden, Glutspalten | Hitze, Ascheschwaden | Obsidian, Glutstein |
| Flutgang | Flussland Valedorns | Schleusen, Schlick, Opferringe | Wasser, Strömung | Funde aus dem Schlick, Votivgaben |

- *Narratorregel nach Skyrim:* Bauform wiederkehrend, Einzelheit nie doppelt.
- *Leitplanken:*
  - Die lineare Abschnittsfolge bleibt (ENT-30).
  - Keine universelle Raumstruktur (Kanon §7).
  - Materialien nur aus dem geschlossenen Katalog (G-25).

**IX-22 · Eigengesetz des Dungeons: diegetische Resetlogik**
- *Art:* K + N · *Priorität:* hoch, weil billig
- *Herkunft:* Philotomy (Q39), Gattung Dungeon Core (Q47).
- *Inhalt:*
  - Lorezeile für Living Dungeons: Sie folgen eigenen Gesetzen, atmen in Zyklen und formen ihre Bewohner neu. Je tiefer, desto gefährlicher.
  - Gewöhnliche Höhlen sind unterirdische Wildnis: natürliche Ökologie, kein Reset, Getötetes bleibt tot.
  - Die Gelehrtenfrage, ob Dungeons von Mana und Kampf „zehren“, existiert als Perspektivwissen in Fassungen (IX-08). Ein handelnder Dungeon kommt nicht vor.
- *Wirkung:* Reset und geteilte Welt werden innerhalb der Welt verständlich; der Narrator muss nichts erfinden.

**IX-23 · Gildenhinweis je Etage**
- *Art:* E klein · *Priorität:* mittel
- *Herkunft:* Made in Abyss (Q51, Q52), Solo Leveling (Q49, Q50), Philotomy (Q39).
- *Inhalt:*
  - Die Torkarte zeigt je Etage den Hinweis der Gilde „empfohlen ab Rang …“.
  - Er leitet sich aus der Stärke der Etage ab: Stärke folgt Etage, nicht dem Spielerlevel.
  - Reine Information, keine Sperre; die Spielerhoheit bleibt.
  - Optional, als Entscheidung: Die Rückkehr aus einer Etage über der Empfehlung wird als Tat gebucht (Entscheidung G10 bzw. ENT-157: Taten aus tatsächlicher Leistung), ohne Beutebonus.
- *Leitplanken:* keine Skalierung, kein Verbot, keine Bürokratie.

**IX-24 · Eine Eigenschaft je Ebene**
- *Art:* K, dazu E nur über vorhandene Gefahren · *Priorität:* niedrig
- *Herkunft:* DCC (Q48), Made in Abyss (Q52).
- *Inhalt:*
  - Jede Ebene darf genau eine lesbare Umgebungseigenschaft tragen: Dunkelheit, Hitze, Nässe, Stille oder Enge.
  - Sie wird beim Betreten angekündigt.
  - Mechanisch wirkt sie nur über bestehende Gefahren und Effekte.
  - Kein Zeitlimit, kein Kollaps, kein Aufstiegsfluch.

### 4.6 Rang, Gilde, Dichte, Vielfalt, Reise

**IX-25 · Rang als soziale Tatsache und Lebenslauf**
- *Art:* N + K · *Priorität:* mittel
- *Herkunft:* Abenteurer in The Wandering Inn (Q53), Solo Leveling (Q49, Q50), Goblin Slayer (Q57); Lore zu Lebensspannen und sozialer Macht.
- *Inhalt:*
  - **Narratorleitlinie je Rang** nach der Lore:

    | Rang | soziale Stellung |
    |---|---|
    | F, E | die Mehrheit |
    | D | lokale Elite |
    | C | regionale Größe |
    | B | Institution |
    | A | strategische Figur |
    | S | Abschreckung |

  - **Folgen der Lebensspanne:**
    - Ein Wirt mit D-Rang hat zwei Generationen begraben.
    - Familien haben gemischte Ränge.
    - Langlebige sind ein Gedächtnis und damit ein Wissenskanal für IX-06 und IX-08. Beispiel: Eine alte Grenzerin mit D-Rang erinnert sich an den Pakt von vor 200 Jahren.
  - **Duskreach:** A-Ränge sind Volkshelden, weil der Schild fehlt.
- *Leitplanken:* kein globaler Ruf (ENT-20), keine Ruhmeszahl.

**IX-26 · Gilde mit Folgen im Alltag**
- *Art:* N + K · *Priorität:* mittel
- *Herkunft:* Pratchett (Q67, Q68), Goblin Slayer (Q57), Lore zur Gilde.
- *Inhalt:*
  - Die Gilde ist Arbeitsmarkt und Vermittler, kein Gericht. Laut Lore leistet sie Zertifizierung, Information, Materialvermittlung und Unterstützung an der Grenze.
  - Sozialer Realismus der F-Ränge, nur erzählt (ENT-01: keine Pflicht zu Verschleiß oder Kosten):
    - Gemeinschaftsquartiere;
    - geliehene Ausrüstung;
    - Aufträge, die niemand will.
  - Gildenkultur je Reich (IX-10): Lebensader in Duskreach, Prestige im Zentrum, Probenmarkt in Caelreth.

**IX-27 · Dichter Startknoten**
- *Art:* K · *Priorität:* hoch
- *Herkunft:* Disco Elysium (Q17), Witcher 3 (Q3), Gothic (Q6).
- *Inhalt:*
  - Jede Startstadt (Alderwatch, Glassmere, Ashbridge) erhält etwa fünf feste lokale Vorgänge als Weltlage. Es sind keine Aufträge und keine automatisch angelegten Ziele (ENT-156). Beispiele:
    - Streit zweier Zünfte;
    - ein vermisster Lehrling;
    - ein Fremder mit Monsterware;
    - eine Baustelle am Tor;
    - ein Hinweis auf einen Anker.
  - Jeder Vorgang ist ein Knoten mit Zugängen nach IX-05 und kann sich mit anderen verbinden.
  - Kennzahl im Spieltest: bemerkbare Merkmale je Erstbesuch und je Reiseetappe. Das ist die Lehre aus Witcher 3 („seemed empty“).

**IX-28 · Kuratierte Kataloge gegen Haferbrei**
- *Art:* K · *Priorität:* hoch
- *Herkunft:* Compton (Q19), Rabii & Cook (Q20), Skyrim (Q1, Q2), Morrowind (Q11), Maze Rats (Q33).
- *Inhalt:* Regeln für alle Kataloge, also Siedlungseigenart, Sitten, Wegmerkmale, Dungeongattungen und Erscheinungsweisen:
  - Wenige Einträge, die sich wahrnehmbar unterscheiden.
  - Der „Fanfic-Test“ ist Aufnahmekriterium; Beinahe-Dubletten werden gestrichen.
  - Wichtige Orte werden von Hand gebaut. Nur kleine Siedlungen kommen aus einem kuratierten Katalog; gute Seeds bleiben erhalten.
  - **Anlagerung:** Jeder Anker erhält 1–2 kleine Begleitmerkmale, etwa eine Hirtenhütte am Hügelgrab oder einen Wegschrein am Pass. Sie machen ihn auffindbar und zählen als Zugang nach IX-05.

**IX-29 · Reise als Inhalt**
- *Art:* N + E klein · *Priorität:* mittel
- *Herkunft:* DD2 (Q7, Q8), Pointcrawl (Q23).
- *Inhalt:*
  1. **Erscheinungsweise je offenem PULSE-Fenster**, deterministisch aus einem kleinen Katalog: von vorn, von hinten, am Lager, an Brücke oder Furt, aus Nebel oder Wetter, beim Abstieg. Nur ein Erzählhinweis.
  2. **Bezahlte Mitfahrt** bei Fuhrmann oder Karawane als Reiseoption. Sie kostet Zeit und Geld und schützt nicht vor PULSE.
  3. **Keine Schnellreise** (Kanon).
- *Leitplanken:* keine Änderung der Chancen (ENT-35).

---

## 5. Priorisierung und Abgleich mit den Leitplanken

| Vorschlag | Art | Aufwand | Abhängigkeit | Priorität | Risiko für die Leitplanken |
|---|---|---|---|---|---|
| IX-01 Regionsblatt | K + N | gering | G-35 | hoch | gering, wenn statisch |
| IX-02 Siedlungsprofil | K + E klein | gering bis mittel | G-32, ENT-155 | hoch | Preise und Waren nur nach Entscheidung |
| IX-10 Haltung zum System | K + N | gering | G-35, C | hoch | gering; keine Zahlen |
| IX-11 Innere Vielfalt | K + N | gering | – | hoch | gering |
| IX-22 Eigengesetz des Dungeons | K + N | sehr gering | Kanon §7 | hoch | keines |
| IX-05 Drei-Wege-Prüfung | K + E klein | gering | G-06, G-07 | hoch | keines; nur beim Bau |
| IX-21 Dungeongattungen | K + E klein | mittel | G §6.3, G-25, ENT-151 | hoch | ENT-30 beachten |
| IX-27 Dichter Startknoten | K | mittel | ENT-156 | hoch | keine automatischen Ziele |
| IX-28 Kuratierte Kataloge | K | gering | – | hoch | keines |
| IX-07 Zeichenleiter | E klein | mittel | Weltanker v1, WELT-19 | hoch | nur durch Nähe, nie durch Zeit |
| IX-15 Population mit Antrieb | K + N | mittel | ENT-22, UI-I4 | hoch | keine Datenbank, keine Simulation |
| IX-04 Wegcharakter | K + E klein | mittel | .277, PULSE | mittel | ENT-35 |
| IX-06 Wissensposten | K + E klein | mittel | U9-B, ENT-65 | mittel | Kanalbindung zwingend |
| IX-08 Fassungen | K + E klein | mittel | ENT-159 | mittel | harte Fakten nie falsch |
| IX-09 Herkunftszeile | K + N | gering | G-25, G-36 | mittel | Text kommt aus Ankerdaten |
| IX-12 Knappheit prägt Sitte | K + N | gering | – | mittel | ENT-01 |
| IX-13 Bindungsprofil | N | gering | C | mittel | ENT-09, ENT-20 |
| IX-14 Manadichte | K | gering bis mittel | Weltbau | mittel | statisch |
| IX-17 Beute folgt Lebensweise | E (Prüfung) | gering | Bossloot V1 | mittel | keine neuen Zufallsquellen |
| IX-18 Vertragsorte | K + N | mittel | G-41, MON-05 | mittel | Entscheidung zu Gildenaufträgen |
| IX-19 Drohstufe | N + E (Prüfung) | gering bis mittel | `pending_combat` | mittel | der Kampfbeginn bleibt Sache der Engine |
| IX-20 Evolution als Befund | K | gering | G-02, G-03, ENT-150 | mittel | kein Wachstum über Zeit |
| IX-23 Gildenhinweis je Etage | E klein | gering | Torkarte | mittel | keine Sperre |
| IX-25 Rang als soziale Tatsache | N + K | gering | Lore | mittel | ENT-20 |
| IX-26 Gilde im Alltag | N + K | gering | Lore | mittel | ENT-01 |
| IX-29 Reise als Inhalt | N + E klein | mittel | PULSE, Reiseoptionen | mittel | ENT-35 |
| IX-03 Viertel | K | mittel bis hoch | Ortsmodell | später | keine Fraktionszüge |
| IX-24 Eigenschaft je Ebene | K | gering | ENT-30 | später | kein Zeitlimit |
| IX-16 Nachwirkung | N | gering | ENT-65, ENT-66 | später | nur Hinweis, keine Buchung |

**Empfohlene Reihenfolge**
1. **Narrator und Inhalt ohne Engine:** IX-01, IX-10, IX-11, IX-22, IX-28. Das wirkt sofort beim Erstbesuch und kostet nur Tokens in der Kontextzeile (geschätzt 1–2 Zeilen je Region oder Ort; nicht gemessen).
2. **Inhaltsregeln vor neuen Ankern:** IX-02, IX-05, IX-21, IX-27.
3. **Kleine Engine-Ableitung auf Weltanker v1 (Fachplan D):** IX-07, danach IX-06 und IX-08.
4. **Später:** IX-03, IX-16, IX-24; dazu die Vorschläge, die offene Entscheidungen brauchen (IX-18, IX-23 mit Tat).

---

## 6. Vermeiden

| Muster | Quelle | Grund |
|---|---|---|
| Zeitlimit oder Kollaps je Etage, Show-Rahmen, Sponsoren, Boxen | DCC (Q48) | FOMO, Druck, ENT-22 |
| Dungeon Break als Countdown; Hunter Association als Behörde | Solo Leveling (Q49, Q50) [Break: S] | Hintergrundsimulation; die Gilde ist kein Staat (Lore) |
| Dungeon Core als planender Akteur | Dungeon-Core-Gattung (Q47) | Akteur im Hintergrund; widerspricht der festen Engine-Struktur |
| Aufstiegsfluch, also Strafe für den Rückweg | Made in Abyss (Q51, Q52) | Kanon §7: sichere Rückwege kompakt erzählt |
| Zeitdruck, Hunger, Knappheitsspirale | Pathologic (Q15) | ENT-01, kein FOMO, Ton der Lore |
| Karawanen, Preise, Marktsimulation | Bannerlord [U] | ENT-23, ENT-155 |
| Bedingungen für Änderungen zwischen den Sitzungen | Dungeon World (Q29) | Hintergrundsimulation |
| Konfliktwürfe nach Besuchen, Fraktionszüge | Alexandrian (Q24), WWN (B) | ENT-66, ENT-08 |
| Points of Light als Prämisse der ganzen Welt | 4E (Q41) | Lore: sichere Städte, Handel, „not uniformly grim“ |
| Zahlenwerk für Tugenden und Passionen | Pendragon (Q44) | ENT-09, ENT-22 |
| Stichwortgeneratoren und Orakel zur Laufzeit | Maze Rats (Q33), Ironsworn (B) | Haferbrei; die Wahrheit gehört der Engine |
| Widersprüche, die mechanische Fakten betreffen | TES (Q12) | ENT-20, ENT-159 |
| Neue „klassische“ Fantasyvölker als Kulturträger | Gattungskonvention [U] | Kanon §8 |
| Evolution während des Spiels über bloße Zeit | So I'm a Spider (Q59) | G verwirft das; ENT-65 |

---

## 7. Offene Fragen für Nutzerentscheidungen

1. **Zahl der Reiche:** Lore v0.8 hat sechs menschliche Königreiche, Kanon §8 und dieser Auftrag drei. Wer grenzt jetzt an das Ashen Scale Dominion? Laut Lore war es Veyrhold. Soll die Lore angeglichen werden? **[Hauptautor: durch .277 beantwortet: „The Dominion is Duskreach's most dangerous neighbor“. Nicht in die Entscheidungsliste übernommen.]**
2. **Siedlungsprofil (IX-02):** Bleiben Haupterzeugnis, Bedarf und Überfluss rein erzählerisch, oder dürfen sie später das Sortiment nach Ort (W2 über E-W1) speisen (ENT-155, ENT-23)?
3. **Zeichenleiter (IX-07):** Nur über offene PULSE-Fenster (`trace`, `strange`) oder auch über Gerüchte nach U9-B?
4. **Fassungen (IX-08):** Darf es Legenden geben, deren Deutung die Engine bewusst nicht entscheidet, solange es keine mechanische Folge gibt?
5. **Gildenhinweis je Etage (IX-23):** Nur Information, oder zusätzlich eine Tat bei Rückkehr aus einer Etage über der Empfehlung (ohne Beutebonus)?
6. **Intelligente Monster und Gildenaufträge (IX-18):** Sind Aufträge gegen Angehörige anerkannter Monsterreiche zulässig, regional verschieden oder ausgeschlossen? Die Lore spricht nur von begrenztem formalem Kontakt.
7. **Manadichte (IX-14):** Nur Lore und Erzählung, oder auch ein Parameter für die Platzierung beim Weltbau?
8. **Drohstufe (IX-19):** Bekommt territoriale Fauna einen festen Moment zum Rückzug vor dem Kampf, als Spielerentscheidung, oder bleibt es bei Erzählung?

---

## 8. Quellen

Alle Quellen wurden am **30.11.2026** abgerufen.

### 8.1 Aufgerufen und verwendet

| Nr. | Titel | URL | Abruf | Prüfgrad |
|---|---|---|---|---|
| Q1 | Wikipedia: The Elder Scrolls V: Skyrim | https://en.wikipedia.org/wiki/The_Elder_Scrolls_V:_Skyrim | 30.11.2026 | P\* (erste 100 000 Zeichen) |
| Q2 | Game Developer: Skyrim's Modular Approach to Level Design (J. Burgess) | https://gamedeveloper.com/design/skyrim-s-modular-approach-to-level-design | 30.11.2026 | P |
| Q3 | Wikipedia: The Witcher 3: Wild Hunt | https://en.wikipedia.org/wiki/The_Witcher_3:_Wild_Hunt | 30.11.2026 | P\* |
| Q4 | MCV/Develop: The Witcher 3 quest designers talk balancing story with gameplay and declaring war on fetch quests | https://mcvuk.com/the-witcher-3-quest-designers-talk-balancing-story-with-gameplay-and-declaring-war-on-fetch-quests/ | 30.11.2026 | P |
| Q5 | Deep Silver: Exploring Bohemia: Is this the real life? Is this just fantasy? (KCD II) | https://www.deepsilver.com/games/kingdom-come-deliverance-ii/news/exploring-bohemia-is-this-the-real-life-is-this-just-fantasy | 30.11.2026 | P |
| Q6 | GameBanshee: Why Gothic is More Believable Than Modern RPGs | https://www.gamebanshee.com/kud4f | 30.11.2026 | P (Sekundärquelle) |
| Q7 | VGC: Dragon's Dogma 2 director says he doesn't like fast travel because it can mean a game is boring | https://videogameschronicle.com/news/dragons-dogma-2-director-says-he-doesnt-like-fast-travel-because-it-can-mean-a-game-is-boring | 30.11.2026 | P |
| Q8 | GamingBolt: Dragon's Dogma 2's Developers Explain Restricted Fast Travel Options | https://gamingbolt.com/dragons-dogma-2s-developers-explain-restricted-fast-travel-options | 30.11.2026 | P |
| Q9 | Fextralife Elden Ring Wiki: Legacy Dungeons | https://eldenring.wiki.fextralife.com/Legacy+Dungeons | 30.11.2026 | P\* (Fan-Wiki) |
| Q10 | Fextralife Elden Ring Wiki: Minor Dungeons | https://eldenring.wiki.fextralife.com/Minor+Dungeons | 30.11.2026 | P (Fan-Wiki) |
| Q11 | Wikipedia: The Elder Scrolls III: Morrowind | https://en.wikipedia.org/wiki/The_Elder_Scrolls_III:_Morrowind | 30.11.2026 | P\* |
| Q12 | Shacknews: Elder Scrolls Online's Lead Lorekeeper on Story, Collaboration, and History | https://shacknews.com/article/100159/elder-scrolls-onlines-lead-lorekeeper-on-story-collaboration-and-history | 30.11.2026 | P |
| Q13 | Fextralife Dark Souls Wiki: Dark Souls 1 – Design Works Interview | https://darksouls.wiki.fextralife.com/Dark+Souls+1+-+Design+Works+Interview | 30.11.2026 | P (Übersetzung eines Interviews) |
| Q14 | Pipedot, Syndikatskopie von The Guardian: Bloodborne creator Hidetaka Miyazaki: 'I didn't have a dream. I wasn't ambitious' | https://pipedot.org/65C7 | 30.11.2026 | P\* (Auszug) |
| Q15 | Strange Horizons: Between Prose and Play: Words on Ice-Pick Lodge | https://strangehorizons.com/wordpress/non-fiction/columns/between-prose-and-play-words-on-ice-pick-lodge/ | 30.11.2026 | P |
| Q16 | Pathologic Wiki (wiki.gg): Town | https://pathologic.wiki.gg/wiki/Town | 30.11.2026 | P (Fan-Wiki) |
| Q17 | GameAnalytics: Disco Elysium Rezzed 2018 interview | https://www.gameanalytics.com/blog/disco-elysium-rezzed-2018-interview | 30.11.2026 | P |
| Q18 | gameplay.tips: Mount & Blade II: Bannerlord – Settlement Production and Resources | https://gameplay.tips/guides/7287-mount-blade-ii-bannerlord.html | 30.11.2026 | P (Spielerleitfaden) |
| Q19 | Game Developer: Practical Procedural Generation for Everyone (K. Compton) | https://gamedeveloper.com/design/practical-procedural-generation-for-everyone- | 30.11.2026 | P |
| Q20 | Rabii & Cook: Why Oatmeal is Cheap: Kolmogorov Complexity and Procedural Generation (FDG 2023, arXiv 2305.02131) | https://ar5iv.labs.arxiv.org/html/2305.02131 | 30.11.2026 | P |
| Q21 | The Alexandrian: Three Clue Rule – Part 3: The Three Clue Rule | https://thealexandrian.net/wordpress/1101/roleplaying-games/three-clue-rule-part-3-the-three-clue-rule | 30.11.2026 | P |
| Q22 | The Alexandrian: Node-Based Scenario Design, Part 2 | https://thealexandrian.net/creations/misc/node-design/node-design2.html | 30.11.2026 | P |
| Q23 | The Alexandrian: Pointcrawls | https://thealexandrian.net/wordpress/48666/roleplaying-games/pointcrawls | 30.11.2026 | P |
| Q24 | The Alexandrian: Keep on the Borderlands: Factions in the Dungeon | https://thealexandrian.net/wordpress/1686/roleplaying-games/keep-on-the-borderlands-factions-in-the-dungeon | 30.11.2026 | P |
| Q25 | Sly Flourish: The Lazy GM's Resource Document (CC BY 4.0) | https://slyflourish.com/lazy_gm_resource_document.html | 30.11.2026 | P |
| Q26 | Sine Nomine: Stars Without Number Revised, Free Edition (PDF-Spiegel; Weltbau S. 130–133) | https://worknate.github.io/galactic-encyclopedia/assets/StarsWithoutNumberRevised-FreeEdition-122917.pdf | 30.11.2026 | P (Text lokal extrahiert) |
| Q27 | Martin Ralya: Blogbeitrag zu Worlds Without Number, Weltbau Region für Region (Titel nicht erfasst) | https://www.martinralya.com/?p=9458 | 30.11.2026 | P (Sekundärquelle) |
| Q28 | Blades-in-the-Dark-Archiv (Google+): Frage zu den Bezirkswerten von Doskvol, mit Antwort J. Harper | https://bitd.gplusarchive.online/?p=162062 | 30.11.2026 | P (Community) |
| Q29 | Roll20 Compendium: Dungeon World – The World (Steadings) | https://roll20.net/compendium/dw/Rules:The%20World | 30.11.2026 | P |
| Q30 | Seed of Worlds: Review: Perilous Wilds (2022) | https://seedofworlds.blogspot.com/2022/09/review-perilous-wilds.html | 30.11.2026 | P |
| Q31 | Bastionland (C. McDowall): Building a District of Bastion (2015) | https://www.bastionland.com/2015/03/building-district-of-bastion.html | 30.11.2026 | P |
| Q32 | Bastionland: A Borough, District and Quarter (2016) | https://www.bastionland.com/2016/03/a-borough-district-and-quarter.html | 30.11.2026 | P |
| Q33 | Necropraxis: Maze Rats review (2017) | https://necropraxis.com/2017/01/02/maze-rats-review/ | 30.11.2026 | P |
| Q34 | Bastionland: Omens (2022) | https://www.bastionland.com/2022/07/omens.html | 30.11.2026 | P |
| Q35 | Bastionland: Archiv Mai 2025 (u. a. „Mythic One-Shots“) | https://www.bastionland.com/2025/05/ | 30.11.2026 | P |
| Q36 | Coins and Scrolls (Skerples): OSR: The Monster Overhaul Megapost | https://coinsandscrolls.blogspot.com/2023/02/osr-monster-overhaul-megapost.html | 30.11.2026 | P |
| Q37 | Necropraxis: Adventurers are the Measure (2019) | https://necropraxis.com/2019/07/17/adventurers-are-the-measure/ | 30.11.2026 | P |
| Q38 | Kate Plays: The Living Dungeon | https://kateplays.substack.com/p/the-living-dungeon | 30.11.2026 | P |
| Q39 | save.vs.totalpartykill: Philotomy's Musings (The Dungeon as a Mythic Underworld) | https://save.vs.totalpartykill.ca/grab-bag/philotomy/ | 30.11.2026 | P (erste 100 000 Zeichen) |
| Q40 | Spriggan's Den: Balancing of Treasures in B/X | https://spriggans-den.com/2021/03/18/balancing-of-treasures-in-b-x/ | 30.11.2026 | P |
| Q41 | Dungeon Mister: Points of Light: D&D 4th Edition's forgotten setting | https://dungeonmister.com/lore/locations/points-of-light-setting/ | 30.11.2026 | P (Sekundärquelle) |
| Q42 | Pendragon Wiki (Chaosium): Culture and Religion | https://pendragonwiki.chaosium.com/knights/culture-and-religion.html | 30.11.2026 | P |
| Q43 | Chaosium: Pendragon Design Journal #4: Refining Traits and Passions | https://www.chaosium.com/blogpendragon-design-journal-4-refining-traits-and-passions | 30.11.2026 | P |
| Q44 | Wikipedia: Pendragon (role-playing game) | https://en.wikipedia.org/wiki/Pendragon_(role-playing_game) | 30.11.2026 | P |
| Q45 | Project Redcap: Ars Magica Definitive Edition, Chapter Twelve: Realms | https://redcap.org/page/Ars_Magica_Definitive_Edition,_Chapter_Twelve:_Realms | 30.11.2026 | P |
| Q46 | Wikipedia: LitRPG | https://en.wikipedia.org/wiki/LitRPG | 30.11.2026 | P |
| Q47 | LitRPG Critic: What is Dungeon Core? | https://litrpgcritic.pages.dev/blog/what-is-dungeon-core/ | 30.11.2026 | P (Sekundärquelle, informell) |
| Q48 | Wikipedia: Dungeon Crawler Carl | https://en.wikipedia.org/wiki/Dungeon_Crawler_Carl | 30.11.2026 | P |
| Q49 | Wikipedia: Solo Leveling | https://en.wikipedia.org/wiki/Solo_Leveling | 30.11.2026 | P\* |
| Q50 | Beebom: Solo Leveling: Hunters and Guilds Explained | https://beebom.com/solo-leveling-hunters-guilds-explained | 30.11.2026 | P (Sekundärquelle) |
| Q51 | Wikipedia: Made in Abyss | https://en.wikipedia.org/wiki/Made_in_Abyss | 30.11.2026 | P |
| Q52 | The Cinemaholic: Made in Abyss Map, Explained | https://thecinemaholic.com/made-in-abyss-map-explained | 30.11.2026 | P (Sekundärquelle) |
| Q53 | The Wandering Inn Wiki: Adventurers | https://wiki.wanderinginn.com/Adventurers | 30.11.2026 | P (Fan-Wiki) |
| Q54 | The Wandering Inn Wiki: Goblins | https://wiki.wanderinginn.com/Goblins | 30.11.2026 | P (Fan-Wiki) |
| Q55 | The Wandering Inn Wiki: Antinium | https://wiki.wanderinginn.com/Antinium | 30.11.2026 | P (Fan-Wiki) |
| Q56 | Wikipedia: The Wandering Inn | https://en.wikipedia.org/wiki/The_Wandering_Inn | 30.11.2026 | P |
| Q57 | Wikipedia: Goblin Slayer | https://en.wikipedia.org/wiki/Goblin_Slayer | 30.11.2026 | P\* |
| Q58 | The Book Physician: 'Unsouled' (Cradle #1) by Will Wight – Book Review | https://thebookphysician.substack.com/p/unsouled-cradle-1-by-will-wight-book | 30.11.2026 | P |
| Q59 | Wikipedia: So I'm a Spider, So What? | https://en.wikipedia.org/wiki/So_I%27m_a_Spider,_So_What%3F | 30.11.2026 | P\* |
| Q60 | Wikipedia: Earthsea | https://en.wikipedia.org/wiki/Earthsea | 30.11.2026 | P |
| Q61 | NEH: Ursula K. Le Guin Was a Creator of Worlds | https://neh.gov/article/ursula-k-le-guin-was-creator-worlds | 30.11.2026 | P |
| Q62 | Reactor: The Status Quo Does Not Need World Building (K. Elliott) | https://reactormag.com/the-status-quo-does-not-need-world-building/ | 30.11.2026 | P |
| Q63 | Goodreads, Blog von K. Elliott: World-building: To start, I ask myself: Who is visible? | https://www.goodreads.com/author_blog_posts/2197613-world-building-to-start-i-ask-myself-who-is-visible | 30.11.2026 | P |
| Q64 | Goodreads, Blog von M. Brennan: New Worlds Theory Post: Against Monoliths (2018) | https://www.goodreads.com/author_blog_posts/17257823-new-worlds-theory-post-against-monoliths | 30.11.2026 | P\* (Anriss; Volltext bei Book View Café) |
| Q65 | Wikipedia: Farseer trilogy | https://en.wikipedia.org/wiki/Farseer_trilogy | 30.11.2026 | P |
| Q66 | Wikipedia: The Liveship Traders Trilogy | https://en.wikipedia.org/wiki/The_Liveship_Traders_Trilogy | 30.11.2026 | P |
| Q67 | Wikipedia: Ankh-Morpork | https://en.wikipedia.org/wiki/Ankh-Morpork | 30.11.2026 | P |
| Q68 | Wikipedia: Boots theory | https://en.wikipedia.org/wiki/Boots_theory | 30.11.2026 | P |
| Q69 | Wikipedia: Red Book of Westmarch | https://en.wikipedia.org/wiki/Red_Book_of_Westmarch | 30.11.2026 | P |
| Q70 | Wikipedia: The Book of the New Sun | https://en.wikipedia.org/wiki/The_Book_of_the_New_Sun | 30.11.2026 | P |
| Q71 | Reactor: What Makes an Unreliable Narrator? Severian's Voice in Gene Wolfe's The Book of the New Sun | https://reactormag.com/what-makes-an-unreliable-narrator-severians-voice-in-gene-wolfes-the-book-of-the-new-sun/ | 30.11.2026 | P |
| Q72 | Wikipedia: Dune (novel) | https://en.wikipedia.org/wiki/Dune_(novel) | 30.11.2026 | P\* |
| Q73 | Wikipedia: Fremen | https://en.wikipedia.org/wiki/Fremen | 30.11.2026 | P |

### 8.2 Aufgerufen, aber ohne verwertbaren Inhalt (nicht als Beleg verwendet)

| Quelle | Ergebnis |
|---|---|
| save.vs.totalpartykill: Making a Mythic Bastionland Realm | keine Regelangaben |
| Glyph & Grok: Review: Mythic Bastionland | keine Strukturangaben |
| Wikipedia: Realm of the Elderlings | nur Bibliografie |
| PC Gamer: Artikel zu DD2 und Shadow of the Erdtree, Dungeon-Leitfaden zu Elden Ring | nur Kopfzeile |
| GamesRadar: „The making of Disco Elysium“, „Why Skyrim's most barren environment …“ | nur Kopfzeile |
| The Guardian: Miyazaki-Interview | nicht abrufbar; gelesen über die Syndikatskopie Q14 |
| SCMP: Artikel zu Miyazaki | HTTP 403 |
| UESP: Skyrim:Holds, Lore:Hold, Skyrim Cities' Design Excerpts, Lore Inconsistencies | HTTP 403, auch über die Spiegel app. und content1. |
| TV Tropes: Seiten zu Made in Abyss und Solo Leveling | HTTP 403 |
| Fandom: Elder Scrolls Wiki, Holds | HTTP 402 |
| SAPIENS und Social Science Space (zu Le Guin) | HTTP 403 |
| OSE SRD: Treasure Types | HTTP 500, zweimal |
| GameSpot: Artikel zu CD Projekt Red und Witcher 3 | HTTP 403 |
| TaleWorlds: Dev Blog 06/12/18 | HTTP 403 |
| Amara: GMTK-Transkript „The World Design of Hollow Knight“ | HTTP 403 |
| University of Tulsa: Analyse zu Hollow Knight | HTTP 404 |
| Wikipedia: He Who Fights with Monsters | HTTP 404 |
| blog.gnomestones.com (Mythic Bastionland) | Weiterleitung, nicht verfolgt |

### 8.3 Interne Grundlagen (gelesen, nicht verändert)

| Datei | gelesen wurde |
|---|---|
| `02_DESIGN_KANON.md` | §7 Dungeons, §8 Welt und PULSE, Ortswahl ab .245, Organische Ortskenntnis ab .277 |
| `avereth-engine/content/lore.json` (historisch, `main`) | Lore v0.8: Reiche, Gilde, Monsterökologie, Lebensspannen, Dungeons, Tod und Rückführung |
| `avereth-engine/content/monsters.json` (historisch, `main`) | 15 Monsteranker mit `temperament`; `level_selection` nach Kontext |
| `recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md` | Hauptbericht |
| `recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN/03_EXTERNE_RECHERCHE.md` | Beleg 03 |
| `recherche/AVERETH_276_FORSCHUNG_G_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md` | Entscheidungen G1–G12 |
| `recherche/AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE.md` | §8 |
| `recherche/AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE/quellen_extern.md` | Quellen von B |
| `ideenregister/REGISTER.md` | ENT-01, -05, -08, -09, -20, -22, -23, -30, -65 |
