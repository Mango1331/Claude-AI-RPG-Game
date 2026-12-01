# Avereth – Forschung J: Langzeitprogression, qualitative Rangentwicklung und außergewöhnliche Fähigkeiten D–S

**30.11.2026 · Claude · eigenständige Design- und Grundlagenforschung.** Keine Produktimplementierung, keine D+-Freigabe, keine neuen verbindlichen Balancewerte, keine Providerrequests, keine Änderung des Design-Kanons, keine neuen Remote-Branches. **Nach GPT-Gegenreview: Nutzerentscheidungen und Registerübernahme bestätigt (§22/24).**
- **Dokumentationsbasis:** `main` = [`ca01c709`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/ca01c7093eb0f2f4787fb535830758ceadcbf58b).
- **Produkt:** .277 [`cd5a9536`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/cd5a9536642524b8cb8e47140aae1e6258445928), nur gelesen in einem isolierten Worktree.
- **Prototypen:** offline gegen diesen Stand.
- **Nachtrag .278:** Während der Arbeit wurde .278 [`208b9b1d`](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/208b9b1d2b1fe22f77fd5f4bc64cab9770dda0c9) technisch abgenommen (Fachplan B Paket 1, Fachplan C Stufe C-0; keine persönliche Spielfreigabe). Die hier untersuchte Skill-, Kampf-, Proben-, Passiv-, Klassen- und Monsterlogik ist unverändert. Neu relevant sind die Wache (prüft PER gegen die feste Schwierigkeit „moderate“, ein weiterer J01-Fall) und die gemeinsame Geschichte als Projektion. Einzelheiten: [Beleg 01 §5](AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/01_IST_ZUSTAND_UND_KANONMATRIX.md#nachtrag-278).

Vertieft die bestätigte Rangrichtung R2 aus Forschung E (ENT-102), ohne sie zu wiederholen.

**Belege:** [Ordner](AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/README.md) · [01 Ist und Kanon](AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/01_IST_ZUSTAND_UND_KANONMATRIX.md) · [02 Rangmodelle](AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/02_RANGMODELLE_UND_RANGPROFILE.md) · [03 Klassenentwicklung](AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/03_KLASSENENTWICKLUNG.md) · [04 Fähigkeitskatalog](AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/04_FAEHIGKEITSKATALOG.md) · [05 Nichtkampf](AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/05_NICHTKAMPF_WELTEFFEKTE.md) · [06 Domains](AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/06_DOMAINARCHITEKTUREN.md) · [07 Gegner](AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/07_GEGNERMECHANIKEN.md) · [08 Ausrüstung, Wirtschaft, Motivation](AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/08_AUSRUESTUNG_WIRTSCHAFT_MOTIVATION.md) · [09 Externe Forschung](AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/09_EXTERNE_FORSCHUNG.md) · [10 Prototypen](AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/10_PROTOTYPEN.md) · [11 Registervorschlag](AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/11_REGISTERVORSCHLAG.md)

## Kennzeichnung

Der Auftrag verlangt fünf getrennte Kategorien. Jede Aussage dieses Berichts trägt eine davon.

| Marke | Bedeutung | Verbindlichkeit |
|---|---|---|
| **[K]** | **Bereits geltender Kanon** oder belegtes Produkt-Ist .277 | gilt |
| **[Z]** | **Bestätigte langfristige Richtung** (Nutzerentscheidung mit ENT-Nummer) | Richtung verbindlich, keine Umsetzung ohne Auftrag |
| **[V]** | **Neuer Forschungsvorschlag** dieser Forschung | Empfehlung, braucht Nutzerentscheidung |
| **[T]** | **Spätere technische Voraussetzung** (Enginebaustein, Datenfeld, Prüfpfad) | erst mit beauftragter Planung |
| **[X]** | **Nicht empfehlenswerter Ansatz** | mit Begründung abgeraten |

Evidenzmarken: **IST** Code/Content .277 · **NAT** natürliche Spielbelege · **PROTO** Offline-Prototyp J01–J06 · **RECH** Rechnung mit Produktformeln · **EXT** externe Quelle · **HIST** historischer Text ohne Geltung.

<a name="kurzfassung"></a>

## 0. Kurzfassung

1. **R2 bleibt die Richtung [Z]. Diese Forschung macht sie zu einem Drei-Achsen-Modell [V]:**
   - **Zugang:** Der Machtrang öffnet Familien neuer Merkmalsarten.
   - **Vertiefung:** Vorhandene Techniken entwickeln sich weiter.
   - **Wirkungsgrad:** Der Rang bestimmt die Größenordnung von Welt- und Kontrollwirkungen.

   Erworben wird nichts durch Levelaufstieg allein. Dazu braucht es Belege aus tatsächlichem Spiel und einen gebuchten Lernmoment (Fachplan E B2). Gesellschaftliche Stellung folgt nur aus gebuchten Ereignissen.
2. **Die linearen Zahlen trennen die Ränge bereits deutlich (PROTO J02).**
   - Ein S-Kämpfer verursacht an einem F-Bären je Treffer 323 % von dessen LP, ein E-Kämpfer an einem B-Bären 9 %. Vier E-Kämpfer erreichen rechnerisch bei linear addierten Trefferschäden ungefähr den Schaden eines B-Kämpfers; keine Aussage über tatsächliche Rundenschäden oder Kampfergebnisse (GPT-J-04).
   - Die qualitative Ebene muss deshalb **neue Entscheidungen** schaffen, keinen größeren Abstand.
3. **Größte Lücke im Ist (IST): Alles, was nicht angreift, wirkt auf den Handelnden selbst.**
   - Es gibt keine Wirkung auf Verbündete, keine Kontrolle, keine Zustände am Gegner und keine Reaktionen.
   - Aspekte (Feuer, Eis …) sind reine Metadaten. Gegner haben keine Signaturen.
   - Das D-Leitbild „Vertiefung, außergewöhnliche Kompetenz“ hat heute keinen mechanischen Träger.
4. **Feste Probenwiderstände verlieren bei höheren Attributen ihre Schwierigkeit (PROTO J01).**
   - Feste „very hard“-Proben gelingen bei F (L7) zu 55–62 %, bei D zu 84–88 %, bei S zu 93–95 %.
   - Heimlichkeit gegen Kreaturen (fester Vorschlagswert 5) gelingt ab D zu 94 %. Weil dieser Wert nicht vom Rang abhängt, gilt das auch gegen einen B-Wyrm.
   - Gegen gleichstufige Menschen bleibt sie stabil bei ≈ 65 %.
   - Folge [V/T]: **Hindernisse, Proben und Kreaturenwahrnehmung brauchen einen eigenen Rang** (der Weltgegenstand trägt ihn, nie der PC).
5. **Rangprofile [V]:**
   - **D:** Schutz und Heilung anderer, Reaktion (Lauern, Riposte, Parade), Abfangen und Linie halten, Grundkontrolle mit Wirkungsschwelle, Zustände und Elemente, Ankündigung, Gegneranalyse, Weltwirkungen der Größe Gruppe/Raum.
   - **C:** Signaturtechnik, Lehren, Felder, Rufe, Formen, Täuschung.
   - **B:** Domain als Gesetzesfeld.
   - **A/S:** Weltrolle, Ortsgesetze, Legenden. S wird für Alaric nicht vorgeplant.
6. **Modularer Katalog (Beleg 04):**
   - Umfang: 86 Module in 20 Kategorien, davon 74 Vorschläge, 8 vorhandene, 4 abgeratene, sowie 22 neue Enginebausteine.
   - Jedes Modul nennt Nutzen, Rang, Grundlage, mindestens zwei Gegenmittel, Ressourcen, Aktionsart, Dominanzrisiko, NPC-Nutzung, bestehende Bausteine und wirklich neue Mechanik.
   - **J03:** Das **Verbündetenziel (B-01)** schaltet die meisten Vorschläge frei, danach Affordanzen (B-09), Hindernisrang (B-13), Zustände (B-02) und Wirkungsschwellen (B-19).
7. **Klassenentwicklung [V]:**
   - Belege aus mehreren Quellen, darunter erklärte Absicht und Lehrtradition, nicht nur häufig genutzte Skills.
   - Höchstens drei Richtungen; der Spieler wählt oder bleibt Generalist.
   - Keine Umschulung per Knopf. Begleiter folgen denselben Regeln mit eigener Entscheidung.
8. **Nichtkampf [V]:**
   - Eine **Affordanzmatrix** aus `ability_world`, Affordanzen an Merkmalen und Aspekt-Tags statt eines zweiten Skillsystems.
   - J06 ordnet 24 Absichten eindeutig ein: Triviales bleibt Erzählung, Folgenreiches bucht die Engine, Teleport, Wiederbelebung, Gedankenlesen und Regionswetter sind ausgeschlossen.
9. **Domains [V]:**
   - Ein angekündigtes, kostenpflichtiges **Gesetzesfeld** mit genau einer Regelstelle aus einer geschlossenen Liste, ohne numerische Rangunterdrückung.
   - J02: Die historische Unterdrückung (core.19, HIST) senkt den Beitrag von E-Kämpfern gegen B-Ziele von 28 % auf 11 % des gleichrangigen.
   - J05: Speicherung, Kollaps, Zusammenstoß, Replay und Swipe funktionieren deterministisch (13/13).
10. **Gegner [V]:**
    - Signaturen am festen Profil mit mindestens zwei Gegenmitteln.
    - J04: Im vereinfachten Zweizugmodell ist eine reine ENGAGED-Ankündigung ohne Zusatzbedingungen kostenlos vermeidbar. Das ist kein Beweis gegen angekündigte Nahkampfangriffe allgemein; echte Encounterpfade und erreichbare Gegenmittel prüfen (GPT-J-04).
    - Erste Signatur besser Ansturm oder Rudeltaktik; Kreaturenwahrnehmung mit Rang.
11. **Ausrüstung und Wirtschaft:**
    - ×1,4 und ×2,5 bleiben Unterbau [Z]. Spitzenstücke tragen eher ein Merkmal als größere Zahlen [V]; Zugang über Welt statt nur Preis [V]; freiwillige Investitionen statt Pflichtausgaben [V].
    - Ein „wachsendes Erbstück“ widerspricht G5-B [X]. Die Alternative ist eine Umarbeitung als neue Entstehung.
12. **Taten [V]:** Für die offene Entscheidung O-B1 eignen sich später „Tat als Zugangsbeleg“ und „Tat als Lehrbedingung“, ohne Punkte, Listen oder Zähler.
13. **Keine Freigabe.** 16 bestätigte Nutzerentscheidungen (J-O1–J-O16) und elf bestätigte GPT-Präzisierungen; eine modulare Reihenfolge J0–J6 mit Toren. Natürliche E-Erfahrung und eine gesonderte D-Freigabe bleiben Voraussetzung [Z].

<a name="auftrag"></a>

## 1. Auftrag, Basis und Abgrenzung

**Gelesen:**
- 01, 02, 03, 07 und das Register: PROG-02/04/05/07/08/10/13–16, KAMPF-04/05/06/14/15, ENT-187–194 und alle für J relevanten ENT.
- Forschung E mit Belegen 03/04/07 und Nutzerentscheidungen, Fachplan E (Teile A7, B, C, D, §3–§6), E-Kalibrierung V2 mit O-V2 und GPT-EV2.
- Fachplan C (§0, §1, §4.8–4.9, §7.4), Fachplan D (§1.3, §12, §13.8–13.9), Forschung G (externe Konzepte) und Fachplan G (§4–§6, §8).
- Fachplan B (Kurzfassung), die historische Rangforschung .261/.262 und die Monsteranalyse (Paket B, GPT-Gegenreview).

**Produktcode .277 (IST):**
- `skills.js`, `passives.js`, `skill_composer.js`, `v4/skill_growth.js`, `v4/class_growth.js`, `v4/feats.js`.
- `combat.js` (Aktionsplätze, Treffer, NPC-Entscheidung, `worldAction`), `party_line.js`, `checks.js`, `engine.js` (`worldUse`), `v4/features.js`, `context.js`.
- `content/rules.json`, `classes.json`, `monsters.json`, `lore.json`, `rules_text.json`.

**Externe Forschung:** ein beauftragter Hilfsagent, gegen frühere E- und G-Quellen abgegrenzt, von Claude gelesen und eingeordnet (Beleg 09).

**Nicht Gegenstand:** D+-Freigabe, Werte für D–S, Produktänderungen, Register- oder Kanonänderungen, umfassende numerische D–S-Kalibrierung. User22 und laufende Etappen wurden nicht berührt.

<a name="ausgangslage"></a>

## 2. Ausgangslage: Kanon, Entscheidungen und Ist

Ausführlich in [Beleg 01](AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/01_IST_ZUSTAND_UND_KANONMATRIX.md).

| Was gilt | Kategorie |
|---|---|
| gemischte Rangwelt; Stärke folgt Ort, Population, Rang und Profil, nie dem PC-Level | [K] Kanon §5, ENT-05 |
| Rangbänder F 1–14 … S 90–104; Machtrang = Level; Gildenrang getrennt; kein Levelcap bei L29 | [K], [Z] ENT-187 |
| R2: moderate Zahlen + qualitative Schwellen; Leitbilder F–S; keine Freischaltlisten, Bäume, geometrische Rangmacht; R3 ab B offen | [Z] ENT-102, PROG-14 |
| keine D+-Inhalte; D-Tabelle vor D; ×1,4 Waffen / ×2,5 Wirtschaft als Orientierung | [Z] ENT-187, PROG-13, ENT-103, ENT-112 |
| organische Klassen, E-Klasse aus Belegen, vier Passive unter B, B+-Kapazität offen | [K] Kanon §8 |
| Taten aufzeichnen ohne Klassenwirkung; Gruppenbeiträge später; Klassenwirkung offen | [Z] ENT-81/104/106/157/171 |
| Weltanker, Populationsbesonderheiten, Unikate unter Caps, Meister, Anfertigung | [Z] ENT-148–154, 174–186 |
| Lore: Rang = Evolutionsstufe; B Half-Divine; S Full-Divine; Lebensdauer; soziale Macht | [K] `lore.json` |
| Domain-Regeltext core.19 mit universeller Rangunterdrückung | [HIST] ohne Geltung |

| Was fehlt (IST) | Folge |
|---|---|
| Nicht-Angriffswirkungen nur auf sich selbst | keine Schutz-, Heil- oder Stärkungsrolle für andere |
| keine Zustände, keine Kontrolle | Control-Affinität ohne Wirkung; Gegner nur über Zahlen unterscheidbar |
| keine Reaktionen | Konter/Lauer (KAMPF-12) in keinem Build |
| Aspekte ohne Wirkung | Elemente nur Namen |
| keine Gegnersignaturen | KAMPF-04 offen |
| feste Schwierigkeiten, feste Kreaturenwahrnehmung | Proben und Heimlichkeit ab D fast sicher (J01); seit .278 gilt dasselbe für die Wache (PER gegen „moderate“, unabhängig davon, wer sich anschleicht) |
| `ability_world` nur auf vorhandene Merkmale | kreative Nutzung ohne gebuchte Weltfolge |
| keine Felder, Rufe, Formen, Täuschung, Domainzustand | C/B-Leitbilder ohne Träger |

<a name="problem"></a>

## 3. Problemanalyse: Wie hohe Ränge Spiel und Welt trivialisieren könnten

1. **Rangkompression ohne neue Entscheidungen (Forschung E Beleg 03, RECH).** Ab E ist jeder gleichstufige Kampf derselbe Kampf. Die Abstände benachbarter Ränge schrumpfen relativ (A→S ×1,2).
2. **Absolute Distanz zu niedrigeren Rängen (J02).** Ohne Abwehr schwächerer Gegner ist der Kampf gegen sie kurz. Das ist erwünscht: Es bildet Rang ab, ohne die Welt neu zu skalieren.
3. **Welt ohne Rang (J01).** Feste Schwierigkeiten und feste Kreaturenwahrnehmung verlieren mit wachsenden Werten ihre Wirkung. Opposed checks gegen gleichrangige Gegengrößen bleiben stabil.
4. **Story-Breaker (EXT):** Teleportreise, Fernsicht, Wiederbelebung und Gedankenlesen entwerten Erkundung, Wissensgrenzen und Gefahr („linear warriors, quadratic wizards“, D&D-Hochstufenzauber, Beleg 09).
5. **Machtinflation durch „qualitative“ Zahlen (HIST, J02):** Eine universelle Rangunterdrückung macht aus einer qualitativen Idee einen versteckten Multiplikator und nimmt niedrigeren Rängen jede Bedeutung.
6. **Fähigkeitswucher (EXT):** Immer neue Techniken ohne Ersatz überfrachten Entscheidungen (MMO-Pruning). Avereth schützt sich heute schon durch Evolution, die den Vorgänger ersetzt, durch die Budgetregel und durch höchstens drei offene Angebote [K].
7. **Spielerzentrierte Welt [X]:** Gegner, Hindernisse oder Institutionen, die sich nach Alaric richten, sind ausgeschlossen (ENT-05).

<a name="modelle"></a>

## 4. Qualitative Rangmodelle

| Modell | Kern | Urteil |
|---|---|---|
| Q0 Nur Zahlen (R0/R1) | lineare oder geometrische Werte | [Z] als alleiniges Modell verworfen |
| Q1 Feste Freischaltleiter | je Rang dieselben neuen Handlungsarten für alle | [X] als Pflicht (Freischaltliste, faktischer Baum) |
| **Q2 Vertiefung vor Erweiterung** | jeder Rang vertieft eigene Techniken über neue Entwicklungsschritte | [V] Kern |
| **Q3 Wirkungsgrad** | Rang bestimmt Größenordnung von Welt- und Kontrollwirkung | [V] Kern |
| **Q4 Zugang statt Freischaltung** | Rang öffnet Merkmalsfamilien, Belege und Lernmoment entscheiden | [V] Kern |
| Q5 Weltbezug | Zugänge, Erwartungen, Folgen in Gesellschaft | [V] nur als Folge gebuchter Ereignisse |

Bewertung und Rangprofile im Detail: [Beleg 02](AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/02_RANGMODELLE_UND_RANGPROFILE.md).

<a name="architektur"></a>

## 5. Empfohlene Rangarchitektur: Drei Achsen [V]

```
Machtrang (Level, [K]) ──► öffnet ZUGANG zu Merkmalsfamilien
                                 │
Belege aus Spiel (Skills, Stil, Taten, Lehrer, erklärte Absicht)  ─┤
                                 ▼
Lernmoment (Lehrer, Meister, Durchbruch, Prüfung)  ─► gebuchte Technik / Entwicklungsschritt (VERTIEFUNG)
                                 │
Rang des Handelnden und des Weltgegenstands ─► WIRKUNGSGRAD (Größenstufe, Wirkungsschwelle)
                                 │
gebuchte Ereignisse (Taten, Gerüchte, Aufträge, Beziehungen) ─► WELTBEZUG (keine Zahl)
```

### 5.1 Rangprofile in Kürze

| Rang | Neu (Zugang) | Anders als Zahlen | Herausforderung bleibt | Niedrigere Ränge relevant | Gesellschaft (nur über Ereignisse) | Schutz vor Trivialisierung |
|---|---|---|---|---|---|---|
| **D** | Schutz/Heilung anderer, Reaktion, Abfangen, Linie halten, Stoß/Binden, Zustände, Elemente, Ankündigung/Parade, Gegneranalyse, Mehrband; Welt Gruppe/Raum | Gruppen gestalten statt nur Schaden machen | Signaturgegner, Expeditionen, Welt mit Rang | E-Begleiter je Treffer ≈ 61 % eines D-Kämpfers gegen D-Ziele; Linien, Öffnungen | lokale Elite, Spezialaufträge, Meisterbedingungen | Hindernis-/Probenrang, Wahrnehmung mit Rang, Wirkungsschwellen |
| **C** | Signaturtechnik, Lehren, Felder/Wände, Schutzwall, Rufe, Formen, Täuschung, Verzögern/Schweigen, Weitschuss; Welt Gebäude/Flussarm | Räume und Menschen formen | regionale Gegner mit Gefolge und Formation, Institutionen | Schüler, Gefährten, begrenzte Anwesenheit | regionale Figur: Einladungen, Rivalität | Unterhalt, Schwellen, Gegenfelder |
| **B** | Domain (Gesetzesfeld), Elementarleib, Betäuben, Kuppel, Schadensteilung; Welt Landschaftsteil | Regeln an einem Ort ändern | B-Wesen mit Domains, Horte, Politik | keine Rangunterdrückung; Beitrag bleibt (D gegen B 50 %) | hohe Ämter nur, wenn angenommen | Whitelist, Unterhalt, Kollaps, Zusammenstoß |
| **A** | Domainreife (gewähltes Band), Ortsgesetz an Anker, Titel aus Legenden, Lehrtradition | strategischer Faktor | gewaltfreie Probleme, wenige Ebenbürtige | Welt bleibt F/E-geprägt | wird umworben, beobachtet, gefürchtet | Weltwirkung nur als Ereignis |
| **S** | Autorität als Weltrolle | Gleichgewicht der S-Mächte | Folgen jedes Einsatzes | – | Abschreckung auf Reichsebene | **nicht vorplanen** (J-O16) |

### 5.2 Die Leitfragen

- **Was kann eine höhere Figur Neues?** Neue Merkmalsfamilien, tiefere Formen eigener Techniken und größere Wirkungsgrößen, jeweils nur, was sie geübt, gelernt oder durch Taten belegt hat. Zwei D-Figuren unterscheiden sich wie ein Wächter und ein Späher.
- **Was unterscheidet sie von besseren Zahlen?**
  - Andere Entscheidungen im selben Zug: schützen statt schlagen, binden statt verfolgen, parieren statt heilen.
  - Andere Lösungen in der Welt: Eis statt Umweg.
  - Andere Gegner, die anders gelesen werden.
- **Welche Herausforderungen bleiben interessant?** Signaturen mit Gegenmitteln, Expeditionen und Ressourcen, gemischte Gruppen und Formationen, Weltgegenstände mit Rang, soziale und politische Folgen, andere hohe Wesen.
- **Wie bleiben niedrigere Ränge relevant?**
  - Lineare Zahlen und die 10-%-Untergrenze halten ihre Beiträge (J02).
  - Gruppenrollen geben ihnen Aufgaben (geschützt werden, Linie halten, Öffnungen nutzen).
  - Es gibt keine Rangimmunität, und die Welt bleibt mehrheitlich F/E.
- **Wie ändert sich das Verhältnis zu Gesellschaft, Institutionen, Abenteurern?** Nur über gebuchte Ereignisse: Gerüchte (B), Aufträge (D), Meisterbedingungen (G), gemeinsame Geschichte (C). Keine Rufzahl, keine automatische Autorität. Institutionen fragen an, nie befehlen sie.
- **Wie lange bleiben bisherige Fähigkeiten sinnvoll?** Evolution ersetzt den Vorgänger und behält die Meisterschaft. D-Schritte bauen auf F/E-Techniken auf. Die Budgetregel begrenzt Anhäufung, und Basic Attack bleibt [K].
- **Wie verhindert man Trivialisierung von Welt und Geschichte?**
  - Welt mit Rang (B-13, Wahrnehmungsprofil).
  - Größenstufen und Wirkungsschwellen.
  - Ausgeschlossene Story-Breaker.
  - Knappe Zeit, Anwesenheit und Information.
  - Andere hohe Wesen.
  - Dauerhafte, gebuchte Folgen.

<a name="beispiele"></a>

## 6. Konkrete Spielbeispiele [V]

Die Beispiele zeigen den Ablauf mit vorgeschlagenen Bausteinen (Katalogkennungen). Personen und Orte stammen aus User21 und Fachplan E/G, Zahlen sind Prototypwerte.

**6.1 D · Die tiefere Ebene der Wolfsklamm: Ankündigung, Parade und Begleiter.**
- **Aufstellung:** Alaric (D, L33, Warrior, Schutzrichtung) und Doran (E, L24, Mage) treffen auf einen Bären als Wächter mit Signatur „Weitschlag“ (GM-01): Der Schlag trifft ENGAGED und SHORT. Doran steht auf SHORT.
- **Zug 1, Bär:** Er hebt die Pranken. Der Engineblock nennt die Ankündigung, der Erzähler beschreibt sie.
- **Zug 1, Alaric:** Hauptaktion Parade (J-KON-03, vorbereitete Reaktion bis zu seinem nächsten Zug).
- **Zug 1, Doran:** Er wählt selbst. Nebenaktion Bandschritt nach MEDIUM, Hauptaktion Flame Lance.
- **Zug 2, Bär:** Der Schlag löst aus. Die Parade hebt ihn für Alaric auf, Doran steht außerhalb.
- **Ergebnis:** Kein Schaden. Der Kampf hat zwei echte Entscheidungen erzeugt, ohne dass der Bär mehr LP brauchte.
- **Ohne D-Antwort** (heute) bliebe nur Flucht oder hinnehmen (J04: 44–46 % der LP).

**6.2 D · Goblinfeste: Linie, Stoß und die Bedeutung niedrigerer Ränge.**
- **Aufstellung:** Krieger halten die Linie vor dem Schamanen (GM-11). Alaric (D, Kontrollrichtung) mit Brenna (E, Warrior) und Tam (E, Rogue).
- **Brenna:** bindet zwei Krieger im Nahkampf mit vorhandenen Techniken. Gegen gleichrangige D-Ziele erreicht eine E-Kämpferin je Treffer ≈ 61 % des Schadens eines D-Kämpfers (J02, Referenz Bär).
- **Alaric:** stößt den Linienhalter ein Band zurück (J-KTR-01).
- **Tam:** erreicht im selben Durchgang mit Long Lunge (`extra_band`, vorhanden) den Schamanen.
- **Tatenbuch:** Die Engine misst Beiträge (Stoß, Lunge, Schaden); eine Tat entsteht nur bei außergewöhnlicher, belegter Leistung (ENT-171).

**6.3 E/D · Nichtkampf: der Bach am Nordpfad.**
- „Ich friere den Bach ein, damit Brenna und ich hinüberkommen“:
  - **als E:** erschwerte Probe (Größe Gruppe/Raum liegt eine Stufe über E); bei Erfolg trägt das Eis kurz, einer nach dem anderen.
  - **als D:** normale Probe; gebucht wird ein befristetes Merkmal „Eisdecke“.
- „Das Signalfeuer entzünden“: automatisch gebucht, Folgen als Weltereignis.
- „Die Papiere des Schreibers verwehen“: Erzählung ohne Kosten.
- Kein zusätzlicher Modellaufruf (J06).

**6.4 C · Signaturtechnik und Schüler.**
- **Ausgangslage:** Alaric (C, L47) beherrscht seine Signaturtechnik (Binden mit Elementzustand „unterkühlt“; zwei qualitative Merkmale aus Meisterprüfung und Durchbruch). Tam (D) hat das gebuchte Anliegen „Kontrolle lernen“ (Fachplan C `agenda`).
- **Angebot:** Alaric bietet Unterricht an (J-UNT-04, eigene Lehrquelle B-22).
- **Rangsperre bleibt wirksam:** Die C-Signatur ist für Tam gesperrt. Er lernt die D-Vorstufe über LP, Tage und seine Affinität und stimmt selbst zu.
- **Später:** Erreicht Tam C, entsteht eine eigene Weiterentwicklung aus seinen Belegen, keine Kopie.

**6.5 C · Ruf und Gesellschaft ohne Autorität.**
- **Ausgangslage:** Alaric bezwingt öffentlich eine Populationsbesonderheit am Dorfrand (MON-07; Tat `foe:…:exceptional`).
- **Gerüchte (B 3A):** tragen nur das öffentlich Wahrnehmbare in den Marktort.
- **Anfrage des Rats:** Der Rat bittet um Hilfe gegen Wegelagerer. Das ist freie Hilfe mit möglicher Bezahlung, keine formale Quest (Kanon §6).
- **Ablehnung und Folge:** Alaric lehnt ab, der Rat heuert eine andere Abenteurergruppe an. Gebucht wird nur, was geschieht.

**6.6 B · Der Frostwyrm im Hort.**
- **Ausgangslage:** Der Hort ist ein Weltanker mit Ortsgesetz `band_step_cost` (GM-17). Zeichen vorab: Gerüchte, Frostspuren, Gegneranalyse.
- **Zusammenstoß:** Alaric (B) errichtet nach einem Ankündigungszug sein Gesetzesfeld. Im gemeinsamen Band gilt keines der beiden Gesetze (J05).
- **Begleiter:** Brenna und Doran (D) handeln ohne Unterdrückung weiter. Ein D-Kämpfer erreicht gegen ein B-Ziel je Treffer ≈ 50 % des Schadens eines B-Kämpfers (J02, Referenz Bär).
- **Elementatem:** Der Wyrm kündigt ihn an (GM-09). Die Gruppe verlässt das Band. Wer bleiben muss, wird von Doran mit einer Schutzhaltung gedeckt (J-SCH-01, D).
- **Ende des Felds:** Alarics Unterhalt reicht für wenige Runden, dann kollabiert sein Feld. Der Kampf wird über Position und Timing entschieden, nicht über Faktoren.

**6.7 A · Begegnung mit einer Abschreckungsmacht.**
- **Ausgangslage:** Alaric (A) begegnet in Crownheart einer der öffentlich bekannten S-Ränge Valedorns (Lore) in einer politischen Sache.
- **Kein Kampfinhalt:** Kein Farmziel, kein Kampf als Standard.
- **Wirkung:** Ihre Gegenwart verändert, wie anwesende NPCs handeln (Fachplan C). Alarics Entscheidung hat Folgen in mehreren Regionen, als gebuchte Weltereignisse.
- **Weltstellung:** Die S-Figur folgt nicht Alarics Level und löst nicht jedes Problem (Kanon §8).

**6.8 C · Trophäe wird Meisterwerk.**
- **Auftrag:** Alaric bringt die Schuppe der Populationsbesonderheit zu Meisterschmied Harl (Weltanker).
- **Bedingung:** Harls Bedingung „eine Bezwingung, die man bezeugen kann“ prüft die Engine am Tatenbuch (ENT-182). Harl darf trotzdem ablehnen.
- **Ablauf:** Anfertigung mit Material, Honorar, Zeit und belegtem Auftragszustand (ENT-181).
- **Ergebnis:** Das Stück trägt ein Merkmal aus dem Vokabular, fest bei Entstehung, mit Herkunft (ENT-152/179).

<a name="klassen"></a>

## 7. Organische Klassenentwicklung

Ausführlich mit zehn Pfaden in [Beleg 03](AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/03_KLASSENENTWICKLUNG.md).

- **Grundsatz [Z]:** Rangzugang, Belege, Lernmoment; keine höhere Fähigkeit durch Level allein (Fachplan E B2).
- **Belegquellen [V]:**
  - Skillfamilien und Meisterschaft, Spielweise (`career.style`, IST), Taten (feats IST, deeds geplant), Lehrer und Meister.
  - **erklärte Absicht** (Trainingsziel, IST; persönliches Vorhaben, geplant), gemeinsame Geschichte (C).
  - Mindestens zwei unabhängige Quellen je Richtung; eine Absicht ohne Übung öffnet nichts.
- **Varianten:**
  - K-A Vertiefung, K-B Nachbarrichtung, K-C Hybrid [V] als Angebotslogik.
  - K-D Lehrtradition [V] als zusätzliche, nie einzige Quelle.
  - K-E Wendepunkt aus Tat [V] erst nach O-B1.
  - Feste Klassenliste [X] (ENT-03); freie Wahl ohne Belege [X].
- **Spielerentscheidung [V]:**
  - Höchstens drei Angebote; wählen, aufschieben oder Generalist bleiben.
  - Umorientierung über neue Belege und einen Lehrer, nicht per Knopf.
  - Qualitative Fähigkeiten kommen als Techniken und Entwicklungsschritte, nicht als weiteres Dauermerkmal (Caps und vier Passivplätze bleiben).
- **Pfade (Beispiele):**

  | Pfad | Fähigkeiten |
  |---|---|
  | Schutz-Warrior | Schutzhaltung, Dazwischentreten, Herausforderung, Parade → Schutzwall, Linie halten |
  | Duellant | Riposte, Zweibandschritt |
  | Frontkämpfer | Stoß, Ladeschlag |
  | Elementar-Mage | Elementzustand, Kettenschlag, Weltwirkungen |
  | Kontrollmagier | Binden, Stoß → Verzögern, Schweigen |
  | Heil-/Schutzmagier | Heilung anderer, Zustand heilen |
  | Präzisions-Rogue | Gegneranalyse, Durchschlag, Lauern |
  | Schattenkämpfer | Ablenkung → Schattenwechsel ohne Hinterhaltkrit |
  | Späher | Gefahrensinn, Fallen, Vertrauter |
  | Hybride | aus tatsächlicher Doppelnutzung (Zauberklinge, Feldheiler) |

<a name="bibliothek"></a>

## 8. Modulare Skill- und Effektbibliothek

[Beleg 04](AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/04_FAEHIGKEITSKATALOG.md) (aus `daten/faehigkeiten_katalog.json` erzeugt): 86 Module in 20 Kategorien, die der Auftrag nennt.
- Kategorien: Bewegung, Schutz anderer, Abfangen, Kontrolle, Konter, Vorbereitung/Reaktion, Flächen, Mehrband, Barrieren, Beschwörungen, Begleiterwesen, Täuschung, magische Wahrnehmung, Transformation, Illusionen, Unterstützung, Heilung, Teamkombinationen, Elemente, Nichtkampf.
- Jedes Modul nennt Nutzen, Rangzugang, mechanische Grundlage, Gegenmöglichkeiten, Ressourcen, Haupt-/Nebenaktion, Dominanzrisiko, NPC-Nutzbarkeit, bestehende Bausteine und wirklich neue Mechanik.

**Gestaltungsregeln für jedes Modul [V]:**
1. Geschlossenes Schema wie heute (`skillDefErrors`). Name, Beschreibung und Aspekt tragen keine Zusatzwirkung (Kanon §8). Keine frei generierten Werte.
2. Budgetregel bleibt: neue Merkmale verbrauchen Budget je Complexity.
3. Mindestens zwei Gegenmittel, davon eines mit Mitteln desselben Rangzugangs.
4. Kosten oder Opportunitätskosten (meist die Hauptaktion); keine Zusatzaktion ohne eigene Entscheidung (KAMPF-15).
5. NPC-Parität: Was Alaric kann, können trainierte NPCs und Gegner nach denselben Regeln.
6. Zustände nicht stapelnd, Dauer ab Quellenzug (Leitlinie aus `rules_text` STATUS EFFECTS).
7. Kontrolle mit Wirkungsschwelle je Wirkung (B-19), kein globales Resistenzsystem.
8. Höchstens eine vorbereitete Reaktion je Figur und Runde; eine Zone je Band, ein Feld je Anwender, ein Ruf je Rufer (EXT: FFT-Slotprinzip, GW1 „spirit spam“).

**Ergebnis J03 (PROTO):**
- 0 Fehler, 6 Hinweise: hohes Risiko vor B bei Durchgang, Schattenwechsel und Verkleidung; Entwaffnen braucht eine Kanonentscheidung zu Monster A2; zwei Module ohne Ressourcenkosten.
- 9 Vorschläge kommen allein mit bestehenden Bausteinen aus: Zweibandschritt, Eilmarsch, Kapitulationsangebot, Kettenschlag, Durchschlag, Zweibandwelle, Weitschuss, Gefahrensinn, Formationsbefehl.
- Gierige Bausteinreihenfolge: **B-01 Verbündetenziel** (7 Module) → B-09 Affordanzen → B-13 Hindernisrang → B-02 Zustände → B-19 Schwellen → B-18 Elemente → B-04 Reaktion → …
- Diese Reihenfolge ist strukturell begründet; sie gibt keine Nutzerpriorität vor.

**Nicht empfehlenswert [X]:**
- Teleportreise, Fernsicht an beliebige Orte, Wiederbelebung.
- Totenerweckung als Diener: nur als ausdrückliche Lore-Entscheidung.
- Hinterhaltkrit aus wiederholtem Verschwinden.
- unangreifbare Rufe ohne Befehlskosten.

<a name="nichtkampf"></a>

## 9. Nichtkämpferische Skillanwendungen (PROG-05)

[Beleg 05](AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/05_NICHTKAMPF_WELTEFFEKTE.md) · PROTO J06.

| Variante | Urteil |
|---|---|
| N-A reine Erzählung | [V] nur für Triviales (kein Einsatz, keine Unsicherheit; Core #7) |
| N-B `ability_world` | [K] bleibt Buchungsweg |
| N-C typisierte Welteffekte | [V] nur zusammen mit N-D |
| **N-D Check- und Hindernisbausteine (Affordanzen)** | [V] Kern |
| **N-E begrenzte Skill-Tags (Aspekte, Funktionen) mit Enginewirkung** | [V] Kern |
| Freier Effektcode, zweites Skillsystem | [X] |

**Affordanzmatrix [V]:**
- Ein Skill trägt eine Welteffektart nur, wenn Aspekt, Tag oder Funktion sie stützen.
- Die Wirkung tritt nur auf ein Ziel mit passender Affordanz ein.
- Größe und Schwierigkeit folgen dem Rang des Handelnden und des Weltgegenstands.

**Ergebnisse J06:**
- Alle Beispiele des Auftrags sind eindeutig eingeordnet: Feuer, Eis, Wind, Barriere, Heilung, Wahrnehmung, Hindernisse, Schatten, Bewegung, Untersuchung.
- Heute vollständig erreichbar sind nur `aufbrechen` und `überwinden`.
- Kein zusätzlicher Modellaufruf: Der Planner ergänzt `ability_world` höchstens um eine Welteffektart aus der geschlossenen Liste [T].

<a name="domains"></a>

## 10. Domains und höhere qualitative Fähigkeiten

**[Beleg 06](AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/06_DOMAINARCHITEKTUREN.md) · PROTO J02, J05. Domains bleiben nicht implementiert und nicht freigegeben [K/Z].**

| Variante | Urteil |
|---|---|
| D0 historischer core.19-Entwurf (HIST) | [X] als Ganzes: universelle Rangunterdrückung, kein Anfechten durch niedrigere Ränge |
| D1 persönlicher Wirkungsbereich | [V] Basis |
| D2 gesetztes Feld (veränderte Kampfbedingungen) | [V] Reife ab A |
| D3 qualitative Regeländerung (Gesetz aus geschlossener Liste) | [V] Kern |
| D4 Stärkung eigener Fähigkeiten | [V] nur als Gesetzesart mit Budgetmerkmal |
| D5 situationsgebundene Weltwirkung (Ortsgesetz an Anker) | [V] später (A, Monsterhorte) |
| D6 Zusammenwirken (Bühne für Kombinationen) | [V] optional |
| D7 numerische Rangunterdrückung | [X] (J02) |

**Antworten auf die Fragen des Auftrags:**
1. **Warum interessant?** Qualitativer B-Sprung ohne Zahleninflation, Raumtaktik, Identität aus der eigenen Geschichte, lesbare Gegenmittel, spielbare Horte.
2. **Unterschied zur Passive:**

   | Merkmal | Domain |
   |---|---|
   | Aktivierung | aktiv und angekündigt |
   | Wirkungsbereich | räumlich (Band) |
   | Wirkungsart | Regelstelle statt Zahl |
   | Kosten | Ankündigungszug, Unterhalt |
   | Gegenmittel | ja |
   | Sichtbarkeit | sichtbar |
3. **Gegenmöglichkeiten:**
   - Band verlassen; aus Distanz angreifen.
   - Unterhalt erschöpfen; Inhaber kampfunfähig machen.
   - Gegenfeld oder Ankerartefakt (Zusammenstoß); Ankündigung unterbrechen.
   - Vorbereitung durch Analyse und Gerüchte.
4. **Handlungsfähigkeit anderer:**
   - Ein Gesetz ändert Kosten oder Bedingungen, nimmt aber keine Aktionsart weg (J05).
   - Keine Rangimmunität, keine Unterdrückung.
5. **Gruppen:**
   - Verbündete des Inhabers sind unberührt.
   - Gegner müssen über Positionen entscheiden; verteilte Gruppen (R2-06) sind im Vorteil.
6. **Speichern und Auflösen [T]:**
   - Encounter-Ereignisse `domain.prepared/raised/upkept/dropped/contested` werden gefaltet; keine zweite Zustandsbank.
   - Wirkung über Haken genau an den Whitelist-Stellen.
   - Reload, Replay und Swipe lesen dieselben Ereignisse (J05).
7. **Kein Umgehen gewöhnlicher Mechanik:**
   - Geschlossene Regelstellenliste; gesperrt sind Zeit, Besitz, Zustimmung, Quest, XP, Beute, Tod, Spielerentscheidung, NPC-Haltung, Wissen, Aktionszahl, Pauschalimmunität und unbegrenzte Faktoren.
   - Ein Gesetz je Domain; Zahlen nur als Budgetmerkmal; gemeinsame Caps.

**Befund J02:**
- Ein Faktor ×0,65 vor subtraktiver Verteidigung mindert den Schaden um 39–83 %.
- core.19 senkt den Beitrag von E-Kämpfern gegen B von 28 % auf 11 % (10 statt 4 E für denselben Rundenschaden).
- Der Inhaber würde einen E-Warrior mit einem Schlag fällen (110 % statt 75 % der LP).

**Empfehlung:** Gesetzesfeld ohne numerische Unterdrückung (J-O7). Ob das Domaingesetz neben dem Klassenmerkmal besteht oder es ersetzt, bleibt offen (J-O8).

<a name="gegner"></a>

## 11. Qualitative Gegnermechaniken

[Beleg 07](AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/07_GEGNERMECHANIKEN.md) · PROTO J04, J01.

19 Mechaniken mit Ökologiebezug, Rang, Gegenmitteln und Baustein (GM-01–GM-19):
- Ankündigung und Weitschlag, Ansturm, Rudeltaktik, Gefolgsruf.
- Gift, Netz, Panzerung, situative Verteidigung, Elementatem.
- Gruppenunterstützung, Formation, wechselnde Ziele, Flucht und Verhandlung.
- regionale Besonderheit, Wahrnehmungssignatur, situative Verwundbarkeit, Ortsgesetz, optionaler Zustandswechsel, bewegliche verwundbare Gegner (KAMPF-10).

**Regeln [V]:**
- Eine bis zwei Signaturen je Gegner, mindestens zwei Gegenmittel.
- Ankündigung vor großer Wirkung (ENT-19).
- Keine Zusatzaktionen, keine Pflichtphasen, keine universelle Resistenz.
- Beute und Kampf aus derselben Evidenz; NPC-Parität.

**Befunde J04 (PROTO):**
- Eine Ankündigung nur auf ENGAGED ist wertlos, weil die Nebenaktion frei kombinierbar ist.
- Ein Weitschlag ohne Antwort ist reine Strafe (44–46 % der LP bei ×2 gegen 38–40 % Referenz).
- Guard und Deflect sind gegen große Einzeltreffer im Nettowert schlechter als Ignorieren.
- Subtraktive Verteidigung bevorzugt große Einzeltreffer.

**Erste Signatur [V]:** Ansturm oder Rudeltaktik, deren Gegenmittel es heute schon gibt. Ankündigungen erst mit D-Antworten (Parade, Zweibandschritt, Stoß).

**Wahrnehmung [V/T]:** Kreaturen höheren Rangs erhalten einen Wahrnehmungswert aus Profil und Rang oder eine Wahrnehmungssignatur mit eigenem Gegenmittel (J-O4).

**Gewöhnliche Gegner bleiben stark [K/Z]:** Überzahl, Verteidigungsuntergrenze, verteilte Begegnungen (ENT-99) und Ökologie bleiben. Signaturen ersetzen HP-Aufblähung.

<a name="ausruestung"></a>

## 12. Ausrüstung und Wirtschaft auf höheren Rängen

[Beleg 08 A/B](AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/08_AUSRUESTUNG_WIRTSCHAFT_MOTIVATION.md).

| Modell | Urteil |
|---|---|
| Ö-A Zahlenleiter ×1,4 / D-Tabelle | [Z] Unterbau |
| Ö-B Zugang statt Preis (Kontakt, Zeit, Mitgliedschaft) | [V] für Einzelstücke, nie Pflichtschleife |
| Ö-C qualitative Ausrüstung (Merkmal statt Zahl, Budget nach Herkunft und Rang) | [V] |
| Ö-D wachsendes Erbstück | [X] widerspricht G5-B („fest bei Entstehung“); Alternative Umarbeitung = neue Entstehung |
| Ö-E freiwillige Investitionen (Anfertigung, Lehrer, Expedition, Unterstützung mit Zustimmung) | [V] |

**Seltenheit entsteht über die Welt.** Ursachen sind Material, Hersteller, Institutionen, Herkunft und geringe Nachfrage, ohne Formel und ohne Verbot (ENT-109).

**Wirtschaft bleibt interessant ohne Pflichtausgaben:**
- Geld kauft Zugang und Zeit (W5) und Anfertigung aus eigenem Material (W6).
- Es eröffnet seltene Gelegenheiten (W4) und freiwillige Verantwortung.

**Abgeraten [X]:** Unterhalt und Verschleiß als Pflicht, Rang-Gildensteuer, Lootboxen, Vermögensskalierung. Keine Tabellen in dieser Forschung.

<a name="motivation"></a>

## 13. Langfristige Motivation und Taten

[Beleg 08 C/D](AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/08_AUSRUESTUNG_WIRTSCHAFT_MOTIVATION.md).

- **Formen der Entwicklung jenseits des Levels:**
  - Lebensgeschichte (Journal), Taten (gemeinsames Tatenbuch D/E/G), Meisterschaft (P5, Evolution, Signaturtechnik), Schüler und Gefährten (Lehren, E7).
  - Ruf aus realen Ereignissen (Gerüchte, ENT-132; keine Rufzahl), persönliche Ziele (QUEST-12), seltene Entdeckungen (G), Spezialisierung, Beziehungen (C), Einfluss auf die Welt (gebuchte Folgen).
- **Spätere Klassenwirkung von Taten (O-B1 offen):**

  | Modell | Inhalt | Kategorie |
  |---|---|---|
  | T-0 | keine Wirkung | [Z] heute |
  | T-A | Qualitätsschalter | [K] besteht |
  | T-B | Tat als Zugangsbeleg | [V] |
  | T-C | Tat als Lehrbedingung | [Z]/[V] |
  | T-D | Titel ohne Mechanik | [V] |
  | T-E | Wendepunkt | [V] später |
  | T-F | Legacy-Budget | [V] für B+ |
  | T-X | Punkte, Listen | [X] |

  **Empfehlung für später:** T-B + T-C, T-D als Weltwahrnehmung, T-A unverändert.
- **Keine Checkliste:** keine sichtbare Liste möglicher Taten, Erkennen nach der Leistung (G10-B), jeder Schlüssel einmal, keine Zähler.

<a name="extern"></a>

## 14. Externe Forschung

[Beleg 09](AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/09_EXTERNE_FORSCHUNG.md) mit der unveränderten [Rohfassung des Hilfsagenten](AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/quellen/EXTERNE_RECHERCHE_HILFSAGENT.md).
- **Umfang:** 70 Vergleichskonzepte (X01–X70) aus Tabletop, Action-RPG, Taktik, MMO, Progression Fantasy/LitRPG, Magiesystemen und Sandbox, 15 Fallgruben, 114 Quellenzeilen; abgegrenzt gegen Forschung E (Beleg 07) und G (Beleg 03).
- **Gegenprüfung:** Zwölf Kernzitate hat ein zweiter Abrufagent an der Quelle geprüft. Elf sind bestätigt; eine Seite war nicht abrufbar.

| Lehre (EXT, Quelle) | Folge für Avereth |
|---|---|
| Power Creep entsteht vor allem aus Optionen, die Welt und Rollen umgehen: Scry and Die als „one of the most powerful pace-control combinations“ (The Alexandrian); 3.x-Zauberer | Story-Breaker ausgeschlossen [X]; Gegenmittel je Modul [V] |
| Horizontale Progression: neue Anwendungen statt Boni (PF2e Legendary Skill Feats), neue Waffe und Mechanik (GW2 Elite), Fähigkeiten „without invalidating your past achievements“ (GW2 Masteries) | Q4 Zugang zu Familien bei moderaten Zahlen [V] |
| Kontrolle nach oben abgeschwächt, Regel am Effekt (PF2e Incapacitation) | B-19 Schwelle je Wirkung statt globaler Resistenz [V] |
| „Impact and counterplay should often be proportional“ (Riot); telegraphierte Angriffe machen Kämpfe zum Puzzle (Into the Breach) | Signaturen mit ≥ 2 Gegenmitteln; Ankündigung nur bei starken Angriffen und mit D-Antworten (J04) [V] |
| „Limitations > Powers“; „Expand what you already have before you add something new“ (Sanderson) | Grenzen und Kosten vor Kräften; Q2 Vertiefung vor Erweiterung [V] |
| Domains: Regel- statt Zahlenwirkung, Kosten, Konterkette, Zusammenstoß (Jujutsu Kaisen); Wirkung auf beide Seiten als Preis (GW1, Dota) | Gesetzesfeld mit Unterhalt, Kollaps, Zusammenstoß; „beide Seiten“ als Variante [V] |
| Befehl kostet eine Aktion (PF2e Minion); feste Statblöcke (D&D 2024); ortsgebundene Rufe (Elden Ring) | B-07 mit Befehl als Nebenaktion, Ruf an Tiere nur bei vorhandener Population [V] |
| Alltagseffekte mit Volumen, Dauer, Gleichzeitigkeitsgrenze, Schadensverbot (5e-Cantrips); improvisiert schwächer (Ars Magica); wenige Regeln, viele Kombinationen (BotW) | Affordanzmatrix mit Größenstufen, „erschwert“, Schadensverbot und Grenze befristeter Merkmale [V] |
| Titel aus Taten, nicht selbst gewählt (Draw Steel) | T-D Titel ohne Mechanik; Taten bleiben Fakten [V] |
| Fallgruben: überzogenes Pruning und Borrowed Power (WoW), spirit spam (GW1), zu starkes Pair Up (Fire Emblem), Weapons of Legacy, Stun gegen Solos (4e) | keine Streichung, keine temporären Systeme, Anzahlgrenzen, begrenzte Kombinationen, keine wachsenden Artefakte, Kontrollschwelle |

**Nicht übernommen [X]**, obwohl der Hilfsagent sie empfahl:
- Ruhm- und Berüchtigtheitszähler: ENT-20.
- Pflichten und Einberufung hoher Ränge: Spielerhoheit.
- Klassenverlust bei Rollenbruch: Spielerhoheit, organische Entwicklung.
- Wachsende Erbstücke: G5-B.
- Universelle Bruchleiste für Bosse: keine universellen Resistenz- oder Bossphasensysteme.
- Escalation Die: NPC-Parität.
- Abstrakte Renown/Wealth: konkretes Geld.

<a name="prototypen"></a>

## 15. Offline-Prototypen

[Beleg 10](AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/10_PROTOTYPEN.md) · Skripte und Ausgaben im Belegordner.

| Prototyp | Kernergebnis |
|---|---|
| J01 Weltproben | Feste Schwierigkeiten und Kreaturenwahrnehmung verlieren ab D ihre Wirkung; gleiche F-Chance verlangt Schwierigkeit ×4,3–4,8 (D) bis ×11–12,3 (S) |
| J02 Rangabstand/Unterdrückung | lineare Zahlen trennen Ränge stark; niedrigere Ränge tragen bei; core.19 nimmt ihnen den Beitrag |
| J03 Katalog | 86 Module ohne Fehler; Bausteinreihenfolge B-01, B-09, B-13, B-02, B-19 … |
| J04 Ankündigung | Band-Ankündigung dominiert vermeidbar; heutige Defensive zu schwach; qualitative Antworten nötig |
| J05 Domainzustand | 13/13: deterministisch, begrenzt, handlungsfähig, revisionsfest |
| J06 Nichtkampf | 24 Absichten eindeutig, ohne zweites Skillsystem |

<a name="schutzfaelle"></a>

## 16. Schutzfälle

**Fortschritt und Entwicklung**
1. Levelaufstieg allein bucht keine Fähigkeit, kein Merkmal und keine Domain.
2. Kein Modul aus Name, Beschreibung, Aspekt oder Prosa; keine frei generierten Werte.
3. Kein Angebot ohne zwei unabhängige Belegquellen; kein Neuwürfeln durch Aufschub.
4. Taten zählen einmal; kein Rare-Credit aus bloßer Teilnahme oder gemeinsamem Bosssieg.

**Kampf**
5. Verbündetenwirkungen nur auf die eigene Seite; Heilung nicht über das Maximum; Tod bleibt endgültig.
6. Reaktionen lösen höchstens einmal aus und verfallen am eigenen Zugbeginn; sie kosten eine eigene Aktion.
7. Abfangen nur benachbart und nie gegen Flächen; Schadensteilung höchstens einmal je Person.
8. Zustände stapeln nicht; Dauer ab Quellenzug; Revision entfernt sie mit dem Zug.
9. Kontrolle gegen höhere Ränge nur abgeschwächt (Schwelle je Wirkung); keine Dauerkontrolle.
10. Rufe geben keine XP, Beute oder Taten, zählen nicht als Partymitglied und enden mit der Kampfunfähigkeit des Rufers.
11. Kein Hinterhaltkrit außer echtem Hinterhalt; Schattenwechsel gibt Position, nicht Krit.
12. Keine Zusatzaktion ohne eigene Nutzerentscheidung (KAMPF-15).
13. Fluchtregeln bleiben (Weitschuss trifft einen Fliehenden einmal, verhindert die Flucht nicht).

**Welt und Wissen**
14. Täuschung und Illusion buchen keine falschen Tatsachen als wahr; Scheinmerkmale werden nie Weltbestand.
15. Offenbaren und Untersuchen erfinden nichts; leer ist ehrlich.
16. Triviale Nichtkampfnutzung kostet nichts und bringt keine PP.
17. Befristete Merkmale verfallen; Sperren schließen Weltorte nicht dauerhaft.
18. Keine Teleportreise, Fernsicht an beliebige Orte, Wiederbelebung, Gedankenlesen oder Regionswetter als Skill.
19. Dungeonabschnittsfolge, Tore, Reise und Ankunft bleiben Enginefolge; keine Eisbrücke in einen Abschnitt.
20. Hindernisrang, Wahrnehmung und Signaturen gehören dem Weltgegenstand, nie dem PC-Level.

**Domains**
21. Domain nur ab B, angekündigt, eine je Inhaber, mit Unterhalt, Kollaps und Zusammenstoß.
22. Domaingesetz nur an Whitelist-Stellen; keine Rangimmunität, keine Unterdrückung (Empfehlung).

**Gegner**
23. Signaturen nur am festen Profil; keine Pflichtphasen, keine universelle Resistenz, keine Nemesis (ENT-22).

**Gesellschaft, Begleiter und Ausrüstung**
24. Keine automatische Autorität; Anfragen sind Weltangebote; Ablehnung hat nur gebuchte Folgen.
25. Begleiter entscheiden selbst über Lernen, Klassen und Teilnahme; nie ungefragt Alarics Geld.
26. Lehren respektiert Rang, LP, Zeit, Affinität und Zustimmung.
27. Unikatmerkmal fest bei Entstehung; gemeinsame Caps; keine Erweckung bestehender Stücke.

**Technik**
28. Alle neuen Zustände sind Ereignisse im Encounter- oder Weltlog; Reload, Replay, Swipe und Revision ergeben denselben Stand.
29. Keine zusätzlichen Modellaufrufe; Engineblock nennt nur gebuchte Signaturen, Zustände und Felder.
30. Historische Regeltexte (core.19) gelten nicht als Regel.

<a name="risiken"></a>

## 17. Risiken für Balance, Spielerhoheit und Weltkontinuität

| Risiko | Wo | Wirkung | Gegenmittel |
|---|---|---|---|
| Kontrolle + Kiten wird dominant | Stoß, Binden, Zweibandschritt mit Fernkampf | Nahkampfgegner wertlos | Körperplanschwelle, Kosten, Gegner mit Ansturm/Fernkampf, Linie halten |
| Heilung in Gruppen | Heilung anderer | Gruppen ohnehin stark (V2) | Caps, Hauptaktion, Rast bleibt Hauptressource |
| Heimlichkeit ab D trivial | Wahrnehmung fest 5 | Rogue-Dominanz (V2 B-8) | Wahrnehmungsprofil (J-O4) |
| Welt trivial | feste Schwierigkeiten | keine Spannung außerhalb des Kampfes | Hindernisrang (J-O3) |
| Zusatzaktionen | Rufe, Domainreaktionen | Aktionsökonomie bricht | Befehl als Nebenaktion, keine Gratisreaktion |
| Domain als Multiplikator | core.19 | niedrigere Ränge wertlos | Gesetzesfeld ohne Unterdrückung (J-O7) |
| Story-Breaker | Teleport, Fernsicht, Wiederbelebung | Erkundung, Wissen, Tod entwertet | [X] |
| Spielerhoheit der Begleiter | Lehren, Formationen, Abfangen | Spieler steuert NPCs | Absprachen statt Befehle; NPC entscheidet |
| Weltkontinuität | Illusion, Verkleidung, Eisbrücke | erzählte Dinge ohne Buchung | nur Enginemerkmale, befristet; Täuschung als Annahme |
| Historische Texte | core.19 im Regelabruf | Spieler liest falsche Regeln | Kennzeichnung (J-O14) |
| Komplexität/Kontext | viele Zustände und Felder | mehr Tokens, Bedienlast | kompakte Engineblockzeilen, Aktionsreiter |
| Kalibrierung | alle D+-Werte | keine Daten | natürliche E-Erfahrung zuerst [Z] |
| Checklisten | Taten, Meisterbedingungen | Sammelzwang | keine Listen, Erkennen nach Leistung |

<a name="npcs"></a>

## 18. Auswirkungen auf NPCs und Begleiter

- **Parität [K→V]:** Neue Bausteine gelten für alle Kampfteilnehmer. Begleiter brauchen dafür einfache Entscheidungsregeln, etwa:
  - Priorität `protect` → Schutzhaltung oder Dazwischentreten;
  - ein Verbündeter unter einer LP-Schwelle → Heilung anderer;
  - eine Kombinationsmarke liegt bereit → Öffnung nutzen.
  Kein Spieler steuert Begleiterzüge.
- **Begleiterentwicklung (ENT-108):** Nach natürlicher C-/E-Erfahrung entwickeln sich Begleiter über dieselben Belegregeln. Alaric als Lehrer (C) ist eine neue Quelle; das Anliegen (`agenda`) ist der natürliche Auslöser.
- **Höhere NPCs:** Trainierte NPCs ab D tragen passende Familien zu Beruf und Rang (Wachen Abfangen, Priester Heilung anderer, Gegenmagier Zauberbruch). Gewöhnliche NPCs erhalten keine Gratisfähigkeiten [K].
- **Gegner:** Signaturen gehören zu Art, Population, Besonderheit oder Boss; B-Wesen tragen Domains als Profilsignatur.
- **Welt-NPCs hoher Ränge:** wenige, bekannt, unabhängig von Alaric (Lore); sie haben eigene Ziele und können Lehrer, Rivalen oder Abschreckung sein.
- **Erzähler:** Er kennt nur gebuchte Module, Zustände und Felder und beschreibt sie, ohne neue zu erfinden.

<a name="bausteine"></a>

## 19. Wiederverwendbare Enginebausteine [T]

Vollständige Liste mit Verbrauchern in [`daten/enginebausteine.json`](AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/daten/enginebausteine.json) und Beleg 04.

| Baustein | Kern | erste Nutzung | Vorschläge (J03) |
|---|---|---|---|
| B-01 Verbündetenziel | bestehende Wirkungen auf die eigene Seite | D | 9 |
| B-02 Zustandsliste | geschlossene Zustände mit Quelle, Dauer, Entfernen | D | 13 |
| B-03 Erzwungene Bewegung | Stoßen/Ziehen auf der Partylinie | D | 3 |
| B-04 Vorbereitete Reaktion | Auslöser aus geschlossener Liste, kostet eigene Aktion | D | 6 |
| B-05 Abfangen/Umleiten | Ziel vor der Trefferauflösung ändern | D | 3 |
| B-06 Zone/Feld | Band-/Personenzustand mit Regelhaken | C | 4 |
| B-07 Gerufene Kampfeinheit | feste Vorlage, Befehl als Nebenaktion | C | 3 |
| B-08 Offenbaren | Wissen nur aus Weltbestand | D | 4 |
| B-09 Affordanzen/Merkmalszustände | Welteffektarten, befristete Merkmale | E/D | 11 |
| B-10 Ankündigung/Ladung | sichtbare Vorbereitung, Abbruch | D | 2 |
| B-11 Kombinationsmarke | Vorbereiten und Verbrauchen | D | 2 |
| B-12 Form | befristete Profilüberlagerung | C | 3 |
| B-13 Hindernis-/Probenrang | Schwierigkeit relativ zum Rang | D | 5 |
| B-14 Domainzustand | Gesetzesfeld (J05) | B | – |
| B-15 Täuschung | Annahme mit Quelle „getäuscht“ | C | 4 |
| B-16 Reservierung/Unterhalt | gebundene oder laufende Kosten | C | 7 |
| B-17 Gegnersignatur | geschlossene Liste am Profil | D | 1 (+ Gegnerkatalog) |
| B-18 Elementzustand | Aspekte mit Matrix | D | 5 |
| B-19 Wirkungsschwelle | Höchstrang je Kontrollwirkung | D | 9 |
| B-20 Nicht sprechender Gefährte | Tier/Vertrauter im Partysystem | E/C | 3 |
| B-21 Linie halten | Zonenkontrolle auf der Partylinie | D | 1 |
| B-22 Eigene Lehrquelle | eine Figur lehrt eigene Technik | C | 1 |

Alle Bausteine verwenden die vorhandene Ereignis- und Faltungsarchitektur und brauchen keinen zusätzlichen Modellaufruf. Zustände und Felder erweitern den Engineblock um kompakte Zeilen.

<a name="abhaengigkeiten"></a>

## 20. Abhängigkeiten zu Fachplan B–E und G

| Fachplan | Bezug | Richtung |
|---|---|---|
| **B** Welt/PULSE | Gerüchte über reale Taten (3A) als Ruf; Wache (D2-A, seit .278 umgesetzt, feste Schwierigkeit) und Fallen auf dem Weg (D9) für Gefahrensinn; Reisechronologie für Eilmarsch/Reittier; Wetter (ENT-131) für Feuer/Eis; Hindernisse als Affordanzträger | J nutzt B, ändert PULSE nicht (ENT-59) |
| **C** NPC/Beziehungen | Begleiter-KI für neue Module; gemeinsame Geschichte für Schutz und Rettung (C-F3-B; C-0 seit .278); `agenda` für Lernen; Haltungsnotizen zu sichtbarer Macht; Empfehlungen für Meister (C-1/C-2) | J braucht C für Begleiterentwicklung |
| **D** Abenteuer | Tatenbuch §12; Familien RECOVER/FIND/REACH/GUARD/LEARN mit kreativen Lösungen; R-C-Belohnungen (Lehrerzugang); Weltangebote höherer Ränge | J nutzt D-Strukturen |
| **E** Progression | D-Tabellen (PROG-13); E2 mit Signaturen und Gefolge; E4 Beitragsmessung (Schutz, Abfangen, Rettung erzeugen Belege); E5 Wirtschaft; E6 D-Vorbereitung; E7 Begleiter; E8 B+-Leitplanken | J ist inhaltliche Grundlage für E6/E8 |
| **G** Weltanker | Meister (Lehrtradition, Bedingungen), Horte (Ortsgesetz), Legenden (historische Stücke), Unikate (Merkmalsbudget), Populationsbesonderheiten (Signaturträger), Gründungsmerkmale | J nutzt G-Anker, keine konkurrierenden Systeme (ENT-173) |
| F Performance | Engineblock- und Tokenkosten neuer Zeilen | bei Umsetzung messen |

<a name="reihenfolge"></a>

## 21. Langfristige modulare Entwicklungsreihenfolge [V]

| Stufe | Inhalt | Tor (Voraussetzung) | Abnahme |
|---|---|---|---|
| **J0 jetzt** | keine Produktarbeit; E0-Beobachtung; Entscheidungen J-O1–J-O16 bei Bedarf | – | – |
| **J1 D-Vorbereitung** | D-Tabellen (PROG-13); Hindernis-/Probenrang (B-13); Wahrnehmungsprofil der Kreaturen; Verbündetenziel (B-01); Zustandsgrundmenge (B-02) mit Schwellen (B-19) | natürliche E-Erfahrung, D-Freigabe, Fachplan E6 | Offline-Prüfung je Baustein, neue Kampagne, Revision |
| **J2 D-Kampf** | Reaktion (B-04), Abfangen (B-05), Ankündigung (B-10) mit erster D-Signatur (B-17), Stoß (B-03), Linie halten (B-21); D-Klassenentwicklung (K-A/B/C) | J1, E4 Beitragsmessung | V2-Simulator mit echten Pfaden, natürlicher D-Lauf |
| **J3 D-Welt** | Affordanzen und befristete Merkmale (B-09), Offenbaren (B-08), Elemente (B-18); Planner-Feld `effect` | J1 | J06-Fälle als Regression |
| **J4 C** | Felder (B-06), Rufe (B-07), Kombination (B-11), Form (B-12), Täuschung (B-15), Lehren (B-22), Signaturtechnik, Unterhalt (B-16) | natürliche D-Erfahrung, C-Freigabe | – |
| **J5 B** | Domainzustand (B-14), Half-Divine-Evolution, Passive-Kapazität B+, R3-Prüfung | natürliche C-Erfahrung, B-Freigabe | J05 als Regression |
| **J6 A/S** | Ortsgesetze an Ankern, Legenden/Titel, Weltereignisse | eigene Entscheidung (J-O16) | – |

Unabhängig von J1 und früher möglich, falls der Nutzer KAMPF-04 für F/E freigibt: eine erste Signatur mit vorhandenen Gegenmitteln (Ansturm oder Rudeltaktik, GM-02/GM-03) als E2-Inhalt.

<a name="entscheidungen"></a>

## 22. Offene Nutzerentscheidungen

Historische Auswahlvarianten der ursprünglichen Forschung. Die bestätigte Planungsrichtung folgt unter der Tabelle; kein aktueller Produktauftrag.

| ID | Frage | A | B | C | Empfehlung |
|---|---|---|---|---|---|
| **J-O1** | Rangarchitektur | Drei-Achsen-Modell (Zugang, Vertiefung, Wirkungsgrad) | feste Zugangsstufen je Rang für alle | nur Vertiefung bestehender Techniken | **A** |
| **J-O2** | erste qualitative D-Familien | Schutz/Reaktion/Abfangen + Grundkontrolle mit Schwelle | zuerst Elemente/Nichtkampf | zuerst Gegnersignaturen | **A**, Gegner parallel |
| **J-O3** | Rang von Hindernissen und Proben | Weltgegenstände tragen Rang (B-13) | feste Schwierigkeiten, nur höhere Stufen ergänzen | beobachten | **A** vor D-Inhalten |
| **J-O4** | Kreaturenwahrnehmung | Profilwert aus Körperplan und Rang | Wahrnehmungssignatur nur bei bestimmten Arten | unverändert 5 | **A**, B ergänzend |
| **J-O5** | Nichtkampf-Architektur | Affordanzmatrix (N-B+N-D+N-E) | Status quo (`ability_world` + Erzählung) | Welteffekte ohne Affordanzen | **A** |
| **J-O6** | Kontrolle gegen höhere Ränge | Schwelle je Wirkung (B-19) | globale Rangregel | keine Schwelle, nur Kosten | **A** |
| **J-O7** | Domain-Grundarchitektur | Gesetzesfeld ohne numerische Unterdrückung | historischer core.19-Entwurf | Gesetzesfeld + begrenzter R3-Druck | **A**, C erst nach B-Daten |
| **J-O8** | Domaingesetz und Klassenmerkmal | koexistieren, Gesetz aus Klassenrichtung abgeleitet | Gesetz ersetzt Klassenmerkmal (core.19-Prinzip) | freie Wahl ohne Bezug | **A** |
| **J-O9** | D-Klassenentwicklung | Belegrichtungen (Vertiefung/Nachbar/Hybrid) + Lehrtradition als Zusatzquelle | nur Belege wie bei E | freie Wahl mit Lehrer | **A** |
| **J-O10** | Taten-Wirkung (Vorbereitung für O-B1) | Zugangsbeleg + Lehrbedingung (T-B/T-C) | Qualitätsstufe erweitern (T-A) | Titel ohne Mechanik (T-D) | **A** mit D als Weltwahrnehmung, Entscheidung erst nach natürlicher E-Erfahrung |
| **J-O11** | erste Gegnersignatur (KAMPF-04) | Ansturm oder Rudeltaktik (Gegenmittel heute) | Ankündigung/Weitschlag (erst mit D-Antworten) | beide später | **A** |
| **J-O12** | Rufe und Begleiterwesen | zuerst Tiergefährte im Partysystem (B-20) | zuerst Rufe (B-07) | beide zurückstellen | **C** bis C-Rang; dann **A** |
| **J-O13** | Unikate höherer Ränge | Budget nach Herkunft und Rang | wachsendes Erbstück (widerspricht G5-B) | zurückstellen | **A**, B nicht empfohlen |
| **J-O14** | historischer Text core.19 im Regelabruf | in späterer Wartung als historisch kennzeichnen/ausblenden | belassen | – | **A** (kein Patch jetzt) |
| **J-O15** | Passive-Kapazität ab B | vier bleiben, Domain ist die neue Ebene | ein Platz mehr ab B | Plätze je Rang | **A** |
| **J-O16** | S-Rang für Alaric | erreichbar, als extrem seltener Zustand mit Weltfolgen | zunächst Welt-NPC-Ebene, Alaric bis A planen | offen lassen | **B** |

Weitere Einzelfragen in den Belegen:
- Entwaffnen und Monster A2 (Beleg 04).
- Totenerweckung als Lore-Entscheidung (Beleg 04).
- Größenstufen und Schwellenwerte, erst bei Kalibrierung (Belege 05, 07).

<a name="bestaetigte-nutzerentscheidungen-forschung-j"></a>

### Bestätigte Nutzerentscheidungen Forschung J (30.11.2026)

J-O1–11 und J-O13–15 mit A, J-O12 mit C (später A), J-O16 mit B bestätigt. Alle GPT-J-01–11 übernommen. O-B1 bleibt ausdrücklich offen, bestehende F/E-Regeln und die fehlende D+-Freigabe bleiben unverändert. Konkrete Modulwerte, Domaingesetze und nicht bestätigte Beispiele bleiben Entwürfe.

| Kennung | Bestätigter Inhalt | Register |
|---|---|---|
| J-O1 | A – R2 als Zugang zu Merkmalsfamilien, Vertiefung eigener Techniken und Wirkungsgrad; Erwerb nur aus belegtem Spiel, legitimer Quelle und Entscheidung. Keine festen Freischaltlisten oder geometrische Rangmacht. | [ENT-228](../ideenregister/REGISTER.md#ent-228) |
| J-O2 | A – Schutz, Reaktion, Abfangen und Grundkontrolle mit wirkungsspezifischer Schwelle als erste D-Familien; Gegnersignaturen parallel vorbereiten. Allgemeine niedrigrangige Taktik separat prüfen; keine neue F/E- oder D-Freigabe. | [ENT-229](../ideenregister/REGISTER.md#ent-229) |
| J-O3 | A – Weltgegenstände tragen ihren eigenen Rang und tatsächliche Schwierigkeit (B-13), nicht vom PC abgeleitet. Vor D-Inhalten vorbereiten; alte einfache Herausforderungen dürfen leichter werden. | [ENT-230](../ideenregister/REGISTER.md#ent-230) |
| J-O4 | A – Wahrnehmungswert aus Art/Körperplan, Individuum und Rang, B als besondere Ergänzung: Wahrnehmungssignaturen bei passenden Arten. Keine PC-Skalierung und kein Automatismus allein aus Rang. | [ENT-231](../ideenregister/REGISTER.md#ent-231) |
| J-O5 | A – N-B+N-D+N-E: vorhandenen ability_world-Pfad mit geschlossenen Welteffektarten, geeigneten Affordanzen und explizit kalibrierten Skill-Tags/Funktionen ausbauen. Kein zweites Skillsystem und keine Wirkung aus bloßem Namen oder Prosa. | [ENT-232](../ideenregister/REGISTER.md#ent-232) |
| J-O6 | A – Kontrolle mit Schwelle je Wirkung (B-19), nicht globaler Rangregel oder pauschaler Immunität. Konkrete Werte erst kalibrieren. | [ENT-233](../ideenregister/REGISTER.md#ent-233) |
| J-O7 | A – Angekündigtes, räumlich begrenztes Gesetzesfeld ohne universelle numerische Rangunterdrückung; Kosten und Gegenmöglichkeiten. R3 bleibt nach B-Daten gesondert ergebnisoffen (ENT-102), keine Domain-Freigabe. | [ENT-234](../ideenregister/REGISTER.md#ent-234) |
| J-O8 | A – Domain neben Klassenmerkmal, Gesetz aus tatsächlicher Klassen-/Entwicklungsrichtung abgeleitet; gemeinsame Caps und Budgets später kalibrieren. | [ENT-235](../ideenregister/REGISTER.md#ent-235) |
| J-O9 | A – Vertiefung, Nachbarrichtung, Hybrid (K-A/B/C) mit mehreren belegten Quellen, Lehrtradition als zusätzliche, nie einzige Quelle. Spieler wählt, schiebt auf oder bleibt Generalist; kein fester Baum. | [ENT-236](../ideenregister/REGISTER.md#ent-236) |
| J-O10 | A als langfristige Zielrichtung – T-B Zugang und T-C Lehrbedingung; T-D Titel als Weltwahrnehmung, T-A unverändert. O-B1 ausdrücklich weiterhin offen: Taten zunächst ohne Klassenwirkung, erst nach natürlicher E-Erfahrung gesondert entscheiden. | [ENT-237](../ideenregister/REGISTER.md#ent-237) |
| J-O11 | A – Ansturm oder Rudeltaktik zuerst als Kandidaten mit vorhandenen Gegenmitteln; Ankündigungen und Weitschlag nach echten Encounter-Gegenproben, nicht pauschal erst D. Separater Auftrag und Kalibrierung, auch für F/E. | [ENT-238](../ideenregister/REGISTER.md#ent-238) |
| J-O12 | C – Beide bis zur späteren C-Planung zurückstellen; dann A: Tiergefährte im bestehenden Partysystem (B-20) vor Rufen (B-07), nach Bedarf und gesonderter Freigabe. Kein aktuelles Tier-/Beschwörungspaket. | [ENT-239](../ideenregister/REGISTER.md#ent-239) |
| J-O13 | A – Festes Merkmalbudget nach Herkunft und Rang; kein wachsendes Erbstück, Umarbeitung als neue Entstehung. Keine neuen D+-Werte. | [ENT-240](../ideenregister/REGISTER.md#ent-240) |
| J-O14 | A – core.19 bei späterer beauftragter Wartung als historisch kennzeichnen oder im Regelabruf ausblenden; kein aktueller Produktpatch. | [ENT-241](../ideenregister/REGISTER.md#ent-241) |
| J-O15 | A – Vier Passive bleiben auch ab B, Domain als mögliche zusätzliche qualitative Ebene; anhand späterer B-Erfahrung überprüfbar. Kein Slot- oder Domainpatch. | [ENT-242](../ideenregister/REGISTER.md#ent-242) |
| J-O16 | B – S zunächst nur als außergewöhnliche Welt-NPC-Ebene ausgestalten, Alarics Inhalte bis A planen. Kein endgültiger Ausschluss späterer S-Entwicklung, kein Levelcap, keine aktuelle A-/S-Freigabe. | [ENT-243](../ideenregister/REGISTER.md#ent-243) |
| GPT-J-01 | Rangprofile sind Leitbilder, keine festen Freischaltlisten. Zugang, tatsächlicher Erwerb und individueller Wirkungsgrad bleiben getrennt. | [ENT-244](../ideenregister/REGISTER.md#ent-244) |
| GPT-J-02 | Weltproben und Wahrnehmung folgen tatsächlichen Eigenschaften von Objekt, Art, Individuum und Rang. Keine PC-Skalierung und keine universelle Rangbarriere. | [ENT-245](../ideenregister/REGISTER.md#ent-245) |
| GPT-J-03 | Niederrangige Anwendungen separat entscheiden und kalibrieren. Bestehende F/E-Freigaben bleiben unverändert, insbesondere ENT-168; keine automatische Einführung neuer Schutz-/Kontrollmechaniken. | [ENT-246](../ideenregister/REGISTER.md#ent-246) |
| GPT-J-04 | J02 und J04 sind vereinfachte Rechnungen, keine vollständigen Kampfsimulationen. Initiative, Positionen, Gruppen, Ressourcen und erreichbare Gegenmittel im tatsächlichen Encounterpfad prüfen; kein allgemeines Verbot angekündigter Nahkampfangriffe. | [ENT-247](../ideenregister/REGISTER.md#ent-247) |
| GPT-J-05 | Verbündetenheilung, Ressourcentransfer und Schutz benötigen gemeinsame Caps und geschlossene Aktionsökonomie. Keine unendlichen Ressourcenzyklen oder kostenlosen Zusatzhandlungen. | [ENT-248](../ideenregister/REGISTER.md#ent-248) |
| GPT-J-06 | Kontrolle nutzt wirkungsspezifische Schwellen, nicht pauschale Rangimmunität. Körperplan und tatsächlich vorhandene Eigenschaften bleiben relevant. | [ENT-249](../ideenregister/REGISTER.md#ent-249) |
| GPT-J-07 | Domains dürfen gewöhnliche Handlungsmöglichkeiten nicht vollständig beseitigen. Regelstellen, Unterhalt, räumliche Grenzen, Zusammenstoß und Gegenmöglichkeiten explizit prüfen; konkrete Prototypgesetze sind keine beschlossenen Regeln. | [ENT-250](../ideenregister/REGISTER.md#ent-250) |
| GPT-J-08 | O-B1 bleibt offen; J-O10 nur langfristige Planung. Keine rückwirkenden Klassenboni, Tatensammellisten oder Rare-Credit aus bloßer Teilnahme. | [ENT-251](../ideenregister/REGISTER.md#ent-251) |
| GPT-J-09 | Fähigkeiten, Gegnerzustände und Domaininformationen dürfen den Kontext nicht überfrachten. Forschungsbefunde F sind verbindliche Abnahmegrundlage für spätere Erweiterungen. | [ENT-252](../ideenregister/REGISTER.md#ent-252) |
| GPT-J-10 | Sapienz, Reichszugehörigkeit, tatsächliche Feindschaft, Rang und Kampfprofil gemäß Forschung I getrennt. Keine automatisch feindlichen hochrangigen Monster. | [ENT-253](../ideenregister/REGISTER.md#ent-253) |
| GPT-J-11 | S zunächst nicht mechanisch ausarbeiten; keine dauerhafte Spieler-Levelgrenze oder grundsätzlicher Ausschluss späterer S-Entwicklung. | [ENT-254](../ideenregister/REGISTER.md#ent-254) |

Die vorherigen Forschungsaussagen sind im Licht dieser Präzisierungen zu lesen: J02/J04 sind vereinfachte Rechnungen, nicht Produktabnahmen; allgemeine taktische Möglichkeiten können separat für F/E geprüft werden; der gewöhnliche Weltwiderstand darf bei höherem Machtrang leichter werden. Die S-Entwicklung bleibt grundsätzlich offen.

<a name="kategorien"></a>

## 23. Abgrenzung nach den fünf Kategorien

| Kategorie | Inhalte dieses Berichts |
|---|---|
| **[K] Bereits geltender Kanon** | gemischte Rangwelt; keine PC-Skalierung; Rangbänder; organische Klassen ohne Bäume; E-Klasse; vier Passive unter B; Lernregeln; Evolution; Haupt-/Nebenaktion; First Strike abgeschafft; `ability_world` auf Merkmale; geschlossenes Effektvokabular nur für sich selbst; Lore der Ränge; Tod bei 0 LP; keine universellen Teleports |
| **[Z] Bestätigte langfristige Richtung** | R2 (ENT-102); ×1,4/×2,5 als Orientierung; D-Tabelle vor D; keine D+-Freigabe (ENT-187); Taten ohne Klassenwirkung, später Gruppenleistungen (ENT-104/106/171); Weltanker, Meister, Unikate, Anfertigung (ENT-148–186); Wirtschaftsrahmen W1/W2/W4/W5/W6; Begleiterentwicklung nach C-/E-Erfahrung |
| **[V] Neuer Forschungsvorschlag** | Drei-Achsen-Modell; Rangprofile D–S; Merkmalsfamilien je Rang; Katalog mit 74 Vorschlägen; Klassenvarianten K-A–K-E; Affordanzmatrix; Gesetzesfeld-Domain; Gegnerkatalog GM-01–19 und Gestaltungsregeln; Ö-B/Ö-C/Ö-E; Tatenmodelle T-B/T-C/T-D; Rangübergang als Erlebnis; Entwicklungsreihenfolge J0–J6 |
| **[T] Spätere technische Voraussetzung** | Bausteine B-01–B-22; Hindernis-/Probenrang; Wahrnehmungsprofil; Planner-Feld `effect`; Domainereignisse; Begleiter-Entscheidungsregeln; Engineblockzeilen; D-Tabellen |
| **[X] Nicht empfehlenswert** | feste Freischaltleiter je Rang; geometrische Rangmacht; universelle numerische Rangunterdrückung (core.19); Teleportreise; Fernsicht; Wiederbelebung; Gedankenlesen; Regionswetter als Skill; freier Effektcode; zweites Skillsystem; wachsendes Erbstück; Hinterhaltkrit aus wiederholtem Verschwinden; unangreifbare Rufe ohne Befehlskosten; Respec per Knopf; Tatenpunkte und Sammellisten; Pflichtausgaben und Verschleiß; Pflichtphasen; universelle Resistenzen; PC-Skalierung |

<a name="register"></a>

## 24. Registerbezug und Pflege

**Registerübernahme bestätigt.** Forschungsbereich J, sieben neue Sachideen (alle nicht umgesetzt), 13 vorgeschlagene Beobachtungs-/Belegergänzungen, ENT-228–ENT-254 für 16 Nutzerentscheidungen und elf GPT-Präzisierungen. Die ursprüngliche Reviewerempfehlung zu Rangunterdrückung und Freischaltleiter ist separat als ENT-255 dokumentiert, nicht als weitere Nutzerentscheidung. ENT-195 ist bereits durch Forschung I vergeben. [Beleg 11](AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/11_REGISTERVORSCHLAG.md) enthält den ursprünglichen, unverändert aufbewahrten Vorschlag:
- Forschungsbereich J.
- Ergänzungen bei PROG-02/05/07/08/10/14/15, KAMPF-04/05/06/12/15, MON-07.
- Mögliche neue Sachideen PROG-17, PROG-18, MON-08, KAMPF-18–20, TECH-19.
- Eine als Reviewerempfehlung gekennzeichnete Ablehnung (universelle Rangunterdrückung, feste Freischaltleiter).

Die ursprüngliche Prüfung des unveränderten Registers bleibt historischer Beleg; der neue Stand ist in `ideenregister/register.json` und den erzeugten Ansichten dokumentiert.

## Anhang · Dateien und Reproduktion

| Ordner/Datei | Inhalt |
|---|---|
| [`daten/faehigkeiten_katalog.json`](AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/daten/faehigkeiten_katalog.json) | Quelle des Katalogs (86 Module) |
| [`daten/enginebausteine.json`](AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/daten/enginebausteine.json) | bestehende und neue Bausteine |
| [`daten/nichtkampf_affordanzen.json`](AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/daten/nichtkampf_affordanzen.json) | Welteffektarten, Affordanzen, Größenstufen |
| [`prototypen/`](AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/prototypen) | J01–J06 und gemeinsame Hilfsfunktionen |
| [`ausgaben/`](AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/ausgaben) | Ergebnisse als Markdown und JSON |

Reproduktion: [Beleg 10](AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/10_PROTOTYPEN.md#reproduktion).

---

<a name="wirtschaft-gegenstaende-progression-gegenreview-schnittstelle"></a>

## Ergänzung 01.12.2026 – bestätigter Wirtschafts-, Gegenstands- und Progressionsgegenreview

[Maßgeblicher Gegenreview und Nutzerentscheidungen](AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression) · [ENT-354](../ideenregister/REGISTER.md#ent-354)–[ENT-368](../ideenregister/REGISTER.md#ent-368). Die folgenden Schutzfälle und Paketzuordnungen sind bestätigte Planungspräzisierungen, keine zusätzliche Produktfreigabe. Die laufende .280-Arbeit zunächst am tatsächlichen Stand abgleichen; keine parallelen Produktwrites, keine Wiederholung bereits behobener Fälle. Vorherige Dungeon-/Quest-Präzisierungen ENT-344–353 gelten unverändert.

**Planungsvoraussetzung für J0–J6, kein neuer Fachplan oder D+-Auftrag:** Fables B9 belegt, dass die im ursprünglichen Bericht als IST bezeichnete Auswertung von Training für `career.style` im .279-Pfad `growth.session` nicht wirksam ist (Feld `parts` statt `minutes/day`). Kampfstilbelege sind davon zu unterscheiden. E-Lernpaket vor E4/E6 muss die tatsächlich gebuchten Trainingsabschnitte mit bisheriger Gewichtung und Einmaligkeit reparieren. WP3-B: legitime gleichwertige Lernquelle und ausdrückliche Aufgabe, kein Skillgewinn aus Quelle allein oder wiederverwendeten LP; WP4-A: Attributverteilung außerhalb laufender Kämpfe. J übernimmt diese Grenzen, keine neue qualitative Rangentwicklung oder Klassenbedingung daraus ableiten. O-B1 und spätere Tatenwirkung bleiben ausdrücklich offen.

**Technische Voraussetzungen:** E1/G §5 gemeinsamer vollständiger Ausrüstungsprofilpfad (B7/I1/I3/I5/S3) vor neuen Rang-/Unikatmerkmalen; Gegenstandsrang nicht Trägerlevel. Unterschiedliche vorhandene F-Waffentabellen I1 nicht ungefragt angleichen, keine Werteänderung an F/E; D-Tabelle gemäß PROG-13 vor D-Freigabe. I4 gewachsene NPC-Signaturen mit E7 und tatsächlicher Entwicklung, keine automatische Skillvergabe. S8 Progressionshelfer nur paketbezogen vereinheitlichen; vorhandene reine XP-/Teilungs-/Proficiency- und Lernbuchungsmechanik als Besitzstand erhalten. F4a/F12/F6 schützen `pp_keys`, `career.seen`, konkrete Trainings-/Leistungs-/Lootbelege und deren Einmaligkeit bei Revision. Höhere Ränge erst gemäß bisherigen Nutzerentscheidungen und natürlicher E-Bewährung. Keine zusätzlichen Provideraufrufe oder Wiederholung alter Simulationsserien, wenn Mechanik unverändert bleibt.
