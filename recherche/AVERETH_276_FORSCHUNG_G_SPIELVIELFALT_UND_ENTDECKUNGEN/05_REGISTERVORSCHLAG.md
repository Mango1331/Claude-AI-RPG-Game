# Forschung G · Beleg 05 – Registervorschlag (nicht angewendet)

[Hauptbericht §15](../AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md#15-registerabgleich-vorschlag-nicht-angewendet) · [Register](../../ideenregister/REGISTER.md) · Daten: [`register_vorschlag.json`](register_vorschlag.json) · Anwendung: [`register_vorschlag_anwenden.py`](register_vorschlag_anwenden.py)

**Status:** Vorschlag. Das zentrale Register bleibt unverändert, bis der Nutzer entscheidet (Hauptbericht §13, G13). Alle neuen Einträge tragen `entscheidung.stand: "vorgeschlagen"` und `durch: "Reviewer (Claude, Forschung G, 30.11.2026)"` – Reviewerempfehlungen, keine Nutzerentscheidungen.

**Prüfung:** In einer Wegwerfkopie (`git worktree` von `main` `263f7b95` + Forschung G) angewendet; `python3 -I ideenregister/register.py --schreiben` endet mit **OK** (nur die bekannten Warnungen zu historischen Quellcommits im flachen Klon). Ergebnis: 6 neue Einträge, 1 neue Entscheidung, 19 ergänzte Beobachtungen/Verweise; 04/REGISTER.md/register.json würden um ≈ 625 Zeilen wachsen. Die Kopie wurde verworfen.

## Abgleich der G-Ideen mit dem Register

| G-Idee (Hauptbericht) | Registerzuordnung | Art der Zuordnung |
|---|---|---|
| G-01 seltene erzählerische Spielarten | WELT-20 (beschlossen, U12) | Beobachtung ergänzen; keine neue Idee |
| G-02 Populationsbesonderheit, G-03 Rang-Irrläufer | **MON-07 (neu)**, Bezug WELT-08, KAMPF-04 | neuer Eintrag |
| G-04 Gesellschaften unterwegs, G-38 gefallene Gesellschaft | WELT-16 | Beobachtung |
| G-05 flüchtige Gelegenheit | WELT-20 (Spielart) | im Bericht, keine Registeränderung |
| G-06 Fundstätte, G-07 Wege, G-12 Dungeons aus Ankern, G-34 Wunder, G-36/37 Legenden | **WELT-24 (neu)**, Bezug WELT-07, WELT-19, WELT-23, QUEST-04 | neuer Eintrag; WELT-07 (L2) als Vorläufer |
| G-08 Geheimnis mit Antwort | QUEST-01/Fachplan D Phase 3 (LEARN, geheime Fakten) | bestehend, keine Änderung |
| G-09 Kuriosität | PROG-05 | Beobachtung |
| G-10 Gründungsmerkmal, G-11 Zyklusmerkmal | QUEST-04 (Dungeonvielfalt), MON-06 (Hort) | Beobachtung |
| G-13 freiwillige Erschwernis, G-27/G-39 Taten | PROG-08 | Beobachtung; Lootbonus in ENT-129 verworfen |
| G-14 benannte Individuen | MON-07, QUEST-10 (Folgeaufträge) | über MON-07 |
| G-15 Bosssignatur | KAMPF-04 | Beobachtung |
| G-16/G-22 Trophäen-Unikat, G-23 Unikatmerkmal | **PROG-15 (neu)**, Bezug MON-06, HANDEL-08 | neuer Eintrag |
| G-17 Spezialist, G-25 seltene Materialklassen | HANDEL-09 (W2/W4) | Beobachtung |
| G-18 reisender Händler, G-33 Kalender | WELT-21 (beschlossen, U8) | Beobachtung mit G03-Befund |
| G-19 Meister, G-20 Lehrstätte, G-26 Lehrquelle als Fund | **PROG-16 (neu)**, Bezug PROG-04 | neuer Eintrag |
| G-21 Anfertigung | HANDEL-08 (zurückgestellt; durch E-W1/W6 als Richtung bestätigt) | Beobachtung mit G05-Befund |
| G-24 Sammler/Gelehrte | HANDEL-09, ENT-83 (R-C) | im Bericht |
| G-28 Vorhaben auf Ankern, G-31 Startvorhaben | QUEST-12 (beschlossen, N5) | Beobachtung; G-31 zur Nutzerentscheidung |
| G-29 Lebensbilanz (Journal/Bestiarium) | UI-I2, UI-I4, MON-05 | Beobachtung |
| G-30 Schüler/Gefährten | PARTY-06, PROG-10 (C/E) | keine Änderung |
| G-32 Siedlungseigenart, G-35 Reichskultur | **WELT-25 (neu)**, Bezug WELT-13, WELT-21 | neuer Eintrag |
| G-40 Reit-/Begleittiere | – | nur im Bericht (langfristig, kein Beleg) |
| G-41 sapiente Monstergesellschaften | WELT-08 | Beobachtung |
| G-42 Zwischenzeit, G-43 Regionaleffekt | – | nur im Bericht (langfristig) |
| G-44 Hash-Lesart | **TECH-18 (neu)** | neuer Eintrag |
| Bossbeute ungenutzt (Beobachtung) | UI-I5 | Beobachtung |
| Pity/Neu-Würfeln/Echtzeit/Erschwernisbonus | **ENT-129 (neu, Reviewer)** | neue Entscheidung (Empfehlung) |

## Neue Einträge (Kurzfassung; vollständige Felder in der JSON)

| ID | Titel | Leitplanke (Kern) |
|---|---|---|
| WELT-24 | Weltanker: verborgene Fundstätten, Besonderheiten und Legenden als Weltbestand | kein zweiter PULSE-Wurf, kein Fund ohne Anwesenheit/Suche, keine Spoiler, keine Raumgenerierung außerhalb echter Dungeons |
| WELT-25 | Siedlungseigenart: feste lokale Identität jeder Siedlung | keine automatisch gebuchten NPCs/Waren/Preise/Aufträge |
| MON-07 | Außergewöhnliche Individuen in Populationen (Populationsbesonderheit, Rang-Irrläufer) | kein Nemesis, kein Wachstum über Zeit, keine PC-Skalierung, Designation Lock |
| PROG-15 | Unikatmerkmal im gemeinsamen Effektvokabular | keine parallele Bonusengine, Merkmal bei Entstehung fest, kein Neu-Würfeln |
| PROG-16 | Meister und besondere Lehrquellen als Weltanker | NPC darf ablehnen, keine Skriptquest, keine Punkte, Lernregeln unverändert |
| TECH-18 | Lesart seltener Hashziehungen absichern | bestehende Ziehungen unverändert |

## Neue Entscheidung (Reviewerempfehlung)

| ID | Titel | Art | Entscheider |
|---|---|---|---|
| ENT-129 | Seltenheit per Dürreschutz/Pity, Neu-Würfeln, Echtzeit-Events, Belohnungsmultiplikator für freiwillige Erschwernis | verworfen | Reviewer (Claude, Forschung G) – keine Nutzerentscheidung; Reaktivierung nur durch ausdrückliche Nutzerentscheidung |

## Keine Wiederaufnahme verworfener Ansätze

Geprüft gegen ENT-01, 05, 06, 08, 09, 14, 20, 22, 23, 30, 35, 44, 56, 64, 65, 66: keine G-Idee setzt einen verworfenen Ansatz wieder ein. HANDEL-08 war zurückgestellt (nicht verworfen) und ist durch ENT-109 (E-W1, W6) als Richtung bestätigt.

## Anwendung nach Nutzerentscheidung

```bash
python3 -I recherche/AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN/register_vorschlag_anwenden.py
```

```bash
python3 -I ideenregister/register.py --schreiben
```

Bereits vorhandene Kennungen brechen die Anwendung ab (kein Überschreiben). Sollten bis dahin andere Forschungen WELT-24/25, MON-07, PROG-15/16, TECH-18 oder ENT-129 belegt haben, sind die Kennungen vor der Anwendung auf die nächsten freien Nummern zu ändern.
