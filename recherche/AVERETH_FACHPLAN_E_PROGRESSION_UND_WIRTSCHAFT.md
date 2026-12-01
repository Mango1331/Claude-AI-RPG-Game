# Avereth – Fachplan E: Progression, Dungeonbalance, Klassenentwicklung und Wirtschaft

**30.11.2026 · Claude · modulare Fachplanung. Keine Produktimplementierung, keine D+-Freigabe, keine eigenmächtige Balanceänderung, keine Providerrequests.** Kanon, Roadmap und geltende F/E-Werte bleiben unverändert; die bestätigten Detailentscheidungen und GPT-E-01–07 sowie V2-Entscheidungen und GPT-EV2-01–04 sind im Register dokumentiert (§5); alle Zahlen dieses Plans sind als Kanon, Zielrichtung, Beispielwert oder nicht freigegebene Mechanik gekennzeichnet.

[Forschung E](AVERETH_276_FORSCHUNG_E_PROGRESSION_WIRTSCHAFT_UND_BALANCE.md) · [Nutzerentscheidungen E](AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md) · [Nutzerentscheidungen D](AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md) · [Fachplan D (O1–O12 bestätigt)](AVERETH_FACHPLAN_D_ABENTEUER_UND_QUESTARCHITEKTUR.md) · [Nutzerentscheidungen C](AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md) · [Fachplan C (C-F1–C-F7 bestätigt)](AVERETH_FACHPLAN_C_NPC_UND_BEZIEHUNGEN.md) · [Forschung G](AVERETH_276_FORSCHUNG_G_SPIELVIELFALT_UND_ENTDECKUNGEN.md) · [.277-Abnahme](AVERETH_277_USER21_KORREKTUREN_ABNAHME_UND_INSTALLATION.md) · [Belegordner: Simulator, Rohdaten, Tabellen, Reproduktion](AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT/README.md)

## Kennzeichnung

| Marke | Bedeutung | Verbindlichkeit |
|---|---|---|
| **[K]** | Kanon/Ist: im Produkt .276 (`d2a4ba58`) belegt, bei Abweichung in .277 (Produkt `cd5a9536`, Zweigkopf `27bd6846`) vermerkt | gilt |
| **[Z]** | bestätigte Zielrichtung (Nutzerentscheidung mit ENT-Nummer) | Richtung verbindlich, Umsetzung braucht Auftrag |
| **[X]** | experimentelle Zahl: Beispielwert oder Simulationsergebnis dieses Plans | Kalibrierungsvorschlag, kein Produktwert |
| **[N]** | noch nicht freigegebene Mechanik | braucht eigene Nutzerentscheidung bzw. D-Freigabe |

Evidenzmarken wie in Forschung E: **SIM** Offline-Simulation mit der Produktkampfmechanik, **NAT** natürliche Spielläufe, **IST** Code/Content, **RECH** Rechnung.

<a name="kurzfassung"></a>

## 0. Kurzfassung

1. **Neun Module E0–E8.** Kurzfristig umsetzbar nach dem abgeschlossenen GPT-Diffreview zu .277 und gesondertem Auftrag: **E1** (Questreferenz einer Etagenräumung aus dem Etagenprofil, plausible E-NPC-Erstausrüstung; klein), **E2** (obere F-/E-Etagen als neuer Weltinhalt plus kleine Erweiterung der Etagenstruktur um feste Rollenspannen, gemischte Begegnungen, Bossgefolge und Startbänder), **E3** (Belohnungswerte für die D-Phase-1-Umsetzung nach Fachplan D: R-A-Orientierung, Räumungsreferenz, Gegenstandsränge; T1 und Ablage sind dort bereits festgelegt). Später und eigenständig: E4 Tatenaufzeichnung mit Gruppenbeiträgen, E5 Wirtschaftsrahmen, E6 D-Vorbereitung, E7 Begleiterentwicklung, E8 B+-Leitplanken. E0 (natürliche Beobachtung) läuft vor und neben allen Modulen.
2. **Kalibrierbefund obere Etagen [X, SIM .276]:** Für einen starken Solisten der oberen Bandhälfte muss eine Etage **1–5 Level unter ihm** liegen: F (Spieler L10–14) **Diener 7–9, Wächter 9–10, Boss 10–11**; E (Spieler L25–29) **Diener 20–22, Wächter 22–23, Boss 23–24**, je fünf Abschnitte mit 1–2 Gegnern und höchstens einem Gefolgsmann beim Boss. Eine um 1–2 Level schwerere Variante ist als tiefere Ebene für Gruppen und sehr starke Solisten geeignet.
3. **Spielweise wiegt mehr als die Etagenzahl [X, SIM]:** Wer bei weniger als 40 % LP einen Trank oder Defensivskill als Hauptaktion nutzt (Politik aus Forschung E, hier „vorsichtig“), räumt dieselbe Etage oft 20–75 Punkte seltener als wer weiterkämpft und rechtzeitig rastet („entschlossen“). Tränke vor der Rast sparen nur Zeit und schicken den Solisten mit weniger Reserven in den Bosskampf. Ein F-Heiltrank (30 LP) heilt bei L11 rund 13 % der LP, kostet im Kampf aber die ganze Hauptaktion. Ressourcenmanagement entsteht daher **zwischen** den Kämpfen; das ist der Kern der Kalibrierung, keine Aufforderung zu einem Balancepatch.
4. **Kandidatenprofil trifft das Solo-Ziel für Goblin- und Grufttypen [X, SIM]:** Ein starker F-Solist L11 (Profil „entschlossen“, Rast nach Bedarf) räumt die Kandidatenetage Goblinfeste zu 83/100/55 % (Warrior/Mage/Rogue), die Gruft zu 77/97/68 %, mit Hinterhaltseröffnung zu 97–100 %; ohne Rast zu 0–5 %, mit 2,1–2,2 Rasten je Etage. Gruppen aus 3–4 L10 räumen 71 von 72 Kandidatenzellen ohne Rast zu ≥ 95 %. Angemessen entwickelte, nicht starke Solisten (L7–9) bleiben überwiegend unter 50 %. Im E-Kandidaten räumen Warrior offen 55–80 %, Rogue 40–53 %, mit Hinterhalt 95–100 %.
5. **Bosskörperplan und Gefolge sind die stärksten Einzelhebel [X, SIM]:** Ein Bär als Boss (Tierbau) bleibt für Warrior und Rogue offen bei 32–37 %, mit Gefolgswolf unter 30 %; ein Fernkampfgefolge (Schamane) kostet bis 15 Punkte in F und bis 50 Punkte für den E-Warrior und ist die einzige Ursache von Gruppenfehlschlägen. Erste neue solo-geeignete Etagen wählen Bosse nach Körperplan und zunächst gelegentlich passendes Nahkampfgefolge; spätere andere Gefolgetypen oder ausgewiesene Gruppeninhalte bleiben gesonderte Möglichkeiten.
6. **Fortschritt während der Expedition ist groß [X, SIM]:** Ein starker L11-Solist steigt in einer oberen F-Etage im Mittel auf L14,6 und überschreitet oft die E-Grenze; die Skill-Meisterschaft wächst kaum mit (0,8 Beförderungen). Das ist Folge der geltenden XP-Regeln, kein Anlass für einen Nerf (E-D1); obere Etagen sind deshalb Inhalt für wenige Durchgänge je Charakter.
7. **.277-Vorprobe:** .277 wurde während dieser Arbeit technisch abgenommen (Produkt `cd5a9536`, Zweigkopf `27bd6846`; GPT-Diffreview: GO mit Beobachtungsvorbehalten). Gegen genau diesen Kopf liefert der Simulator in allen 138 Vorprobenzeilen dieselben Räumquoten und Rasten wie gegen .276, weil sein Kampfpfad weder First Strike noch gemeldete Mehrbandgruppen benutzt; die Kampfwerte selbst hat .277 nicht geändert. Die **endgültige Kalibrierung** braucht deshalb die Simulator-Erweiterungen für reguläre Initiative, gemeinsame Gruppenbindung über mehrere Bänder und den Produkthinterhalt sowie individuelle XP-/PP-Entwicklung und realistischere Strategien ([§A6](#a6)).
8. **Klassenentwicklung (Teil B):** qualitative Rangleitbilder F–S; organische Entwicklung über gebuchte **Entwicklungsbelege** (Skillnutzung, Taten, Lernquellen, Evolution) statt Bäumen; keine höheren Fähigkeiten durch Levelaufstieg allein. Schutz- und Kontrollbeiträge sind heute mechanisch kaum vorhanden (alle Defensivwirkungen wirken auf den Handelnden selbst) und werden zunächst nur messbar gemacht und aufgezeichnet.
9. **Wirtschaft (Teil C):** Rangrichtwerte als Tabelle statt Formel, Sortimentsprofile je Anbieter und Ort, Einzelstücke mit Herkunft, freiwillige Dienste und Lehrer, Anfertigung aus Material später. ×1,4 (Waffen) und ×2,5 (Wirtschaft) bleiben Planungsrichtungen; vor D eine explizite D-Tabelle.
10. **Schnittstellen (Teil D):** Fachplan D ist für Vertrag v2, T1, Gegenstandsbelohnung, Leistungsschlüssel und Tatenablage maßgeblich; Fachplan E ergänzt die exakte Räumungsreferenz (W3 als Punktspanne in Ds Klemmregel), R-A-Werte, Kampf-/Dungeontaten und Beitragsmessung. Zu C: Begleiterentwicklung über das `agenda`-Anliegen; zu G: Wertrahmen für Unikate, Meister und Anfertigung, neue Dungeons aus Weltankern als möglicher Ort oberer Etagen.

<a name="grundlagen"></a>

## 1. Grundlagen und Abgrenzung

**Produktstand.** Forschungs- und Simulationsbasis ist .276 (`d2a4ba58`, isolierter Worktree). .277 (K1–K4: Partylohn-Klassifikation, Namenswissen, Heimlichkeit mit eigener Gruppe, eine Eintrittsgruppe je Gate-Pfad, UI-Konsolidierung, Ortskenntnis, User21-Fortsetzung R2-05…R2-08) wurde während dieser Arbeit **technisch abgenommen** (Produkt `cd5a9536`, Zweigkopf `27bd6846`, GPT-Diffreview: GO mit Beobachtungsvorbehalten; persönliche lokale Spielfreigabe/Installation wird hier nicht unabhängig behauptet); der Kopf wurde nur gelesen und für eine markierte Vorprobe benutzt. Für diesen Plan maßgeblich aus .277: **R2-05** First Strike für beide Seiten abgeschafft (ein offener Angriff erfolgt im eigenen Initiativzug; ein echter Hinterhalt behält seine Opening Action), **R2-06** eine Gruppe über mehrere Bänder bleibt eine Gruppe mit individuellen Positionen, **K1.3** keine Heimlichkeitsprobe gegen eigene Begleiter.

**Verwendete Entscheidungen [Z].** Forschung E: E-D1-A … E-B3-A (ENT-99–115). Forschung D: N1-B … N14-B (ENT-73–86) und die Fachplan-D-Detailentscheidungen O1–O12 mit GPT-Präzisierungen (bestätigt 30.11.2026). Forschung C: C1 … C12 (u. a. PARTY-06 soziale Begleiterschicht, ENT-97/98); Fachplan C mit den bestätigten Detailentscheidungen C-F1–C-F7 (u. a. `agenda`-Anliegen, gemeinsame Kampfgeschichte aus tatsächlicher Teilnahme, C-F3-B). Register-Sachideen PROG-11–14, QUEST-14, HANDEL-09, PARTY-07.

**Parallel veröffentlicht und berücksichtigt.** Fachplan B (Welt und PULSE), Fachplan C mit Bestätigung C-F1–C-F7, Fachplan D mit Bestätigung O1–O12, Forschung G (Vielfalt und Entdeckungen; G1–G13 sowie GPT-G-01–07 inzwischen bestätigt, ENT-148–160; [Entscheidungsdokument](AVERETH_276_FORSCHUNG_G_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md)) und die technische .277-Abnahme. Wo Fachplan D bereits technische Regeln festlegt (T1, Gegenstandsbelohnung, Leistungsschlüssel, Tatenablage, Beförderung), verweist dieser Plan darauf und ergänzt nur E-spezifische Werte.

**Natürliche Evidenzlage.** Persönliche Läufe User08–21 ausschließlich Mage; User21 als Gruppe; kein natürlicher E-Lauf, keine natürliche Skill-Evolution, Tränke im natürlichen Dungeonspiel ungenutzt (Forschung E, Beleg 06). Alle Aussagen zu Warrior/Rogue, E-Solisten und oberen Etagen sind daher **SIM** und müssen natürlich bestätigt werden ([§6](#belege-vor-freigabe)).

**Nicht Gegenstand.** Keine Änderung bestehender Etagen, Gegnerprofile, XP-/PP-Regeln, Preise, Lohnrichtwerte oder der Dungeon-PULSE-Chance; keine D–S-Werte als Produktwerte; keine PC-/Party-Skalierung; keine Pflichtausgaben, Preisdeckel oder Engine-Pflichtshops.

<a name="module"></a>

## 2. Modulübersicht

| Modul | Inhalt | Art | Voraussetzung | Umfang | Status |
|---|---|---|---|---|---|
| **E0** | natürliche Beobachtung F→E: Klassen, Rast/Tränke, Skillnutzung, Evolution, E-Einkommen, Begleiter | Messung, keine Änderung | .277 (technisch abgenommen); User22 ff. | laufend | [Z] E-K2, E-W2 |
| **E1** | Questreferenz einer Etagenräumung aus dem Etagenprofil (W3); E-NPC-Erstausrüstung (N1) | Engine klein | .277-Diffreview, Auftrag | klein | [Z] E-W3, E-N1 |
| **E2** | obere F-/E-Etagen: Datenstruktur, Beispieletagen, Kalibrierung | Content + Engine klein | .277-Diffreview; Simulator-Erweiterung und Kalibrierlauf §A6 | mittel | [Z] E-D1, E-D2, E-D3; Zahlen [X] |
| **E3** | Belohnungswerte für D Phase 1 nach Fachplan D: R-A-Orientierung, Räumungsreferenz, Gegenstandsränge | Werte im D-Paket | Auftrag D Phase 1 | klein | [Z] E-B1–B3, E-W3; T1 nach Fachplan D |
| **E4** | Kampf-/Dungeontaten und messbare individuelle Gruppenbeiträge in der Tatenablage von Fachplan D (`career.deeds`) | Engine | D Phase 2 (N9) | mittel | Aufzeichnung [Z] E-K1/E-K3; Wirkung [N] |
| **E5** | Wirtschaftsrahmen: Richtwerttabellen, Sortimente, Einzelstücke, Dienste, Lehrer, später Anfertigung; Wertrahmen für Forschung G (Unikate, Meister) | Content + Engine | natürliche E-Wirtschaft (E-W2); G-Entscheidungen | mittel–groß | Rahmen [Z] E-W1/E-W4; Werte [X] |
| **E6** | D-Vorbereitung: D-Tabellen, zweite Klassenentwicklung, Signaturgegner, D-Etagen | Fachplanung | gesonderte D-Freigabe | groß | [N] |
| **E7** | Begleiterentwicklung über Lernen, Kauf aus eigenen Mitteln, Evolution | Engine | natürliche C-/E-Erfahrung (E-N2) | mittel | [N] |
| **E8** | B+-Leitplanken: Half-Divine, Domänen, Passive-Kapazität, A/S-Seltenheit | Forschung | eigene Forschung | – | [N] |

Abhängigkeiten in [§3](#abhaengigkeiten), Abnahme in [§4](#abnahme), bestätigte Entscheidungen und noch offene Wirkungsfragen in [§5](#entscheidungen), natürliche Belege in [§6](#belege-vor-freigabe). Teil A–D folgen danach.

---

# Teil A – Dungeonbalance der oberen Bandhälften

<a name="a1"></a>

## A1. Zielbild und Kalibrierziele

**[Z] E-D1, E-D2, E-D3:** neue, anspruchsvollere Etagen bzw. Dungeons für die obere Bandhälfte (F L10–14, E L25–29) mit **verteilten Begegnungen** über Abschnitte, unterschiedlichen Zusammensetzungen und **gelegentlich einem passenden Gefolgsmann beim Boss**. Ein starker, angemessen entwickelter Solist soll sie mit Vorbereitung, Rast und Ressourcenmanagement bewältigen; eine geeignete Gruppe aus 3–4 vergleichsweise leicht. Bestehende F1-/E2-Etagen bleiben unverändert. Kein Bossbuff, keine Skalierung nach PC oder Gruppe, keine PULSE-Änderung.

**Profile der Prüfcharaktere [X]** (transparente Annahmen, §A4):

| Profil | F | E |
|---|---|---|
| stark (Ziel des Solo-Kriteriums) | L11 und L13; F-superior-Waffe, F-fine-Rüstung; Startskills P3, zwei gelernte Techniken P2; 3 Heil- und 3 Ressourcentränke | L26 und L28; E-superior-Waffe, E-fine-Rüstung; Klassenrichtung (Evolution), Startskills P4, Hauptskill durch Rank-Evolution E (P5), eine E-Technik aus Quelle (P3); 3 + 3 E-Tränke |
| angemessen entwickelt, nicht stark | L7 und L9; F fine; P2 | – |
| Gruppe | Anführer L10 (fine, P2) + 2 bzw. 3 Begleiter L10 mit Vorlagen- bzw. fine-Ausrüstung | Anführer L25 (E fine) + Begleiter L25 mit E-common |

**Kalibrierziele [X]** (Orientierung, keine festgeschriebenen Quoten; E-D1 verlangt ausdrücklich keine numerische Zielquote):

| Kriterium | Ziel |
|---|---|
| starker Solist, Profil „entschlossen“ mit Rast nach Bedarf (Tränke getragen) | ≥ 70 % für mindestens zwei Klassen; jede Klasse ≥ 50 % mit ihrem natürlichen Mittel (Rogue: Hinterhalt) |
| derselbe ohne Rast | deutlich niedriger (Rast ist echte Ressource), aber nicht null für alle Klassen |
| Durchschnitt Rasten je Räumung | ≥ 1 auf Diener-/Wächteretagen (Ressourcenmanagement findet statt) |
| angemessen entwickelter, nicht starker Solist (F L7–9) | überwiegend unter 50 % (die Etage ist erkennbar „oberes F“) |
| Gruppe 3–4 ohne Rast | ≥ 95 %, Begleitertode selten (< 0,05 je Räumung) |
| schwerere Variante (tiefere Ebene) | Solo 30–70 % (echte Herausforderung), Gruppe ≥ 90 % |
| bestehende Einstiegsetage | unverändert (Kontrollmessung Glimmerdeep F1) |

<a name="a2"></a>

## A2. Datenstruktur der Etage (E2)

**[K] heute:** `content/lore.json` → `dungeons[].living.floors[n] = { slots[], manifest, sealed, pace }`; ein Slot hat `id, role (minion|guard|boss), anchor, species, count, name, type`. Beim ersten Etablieren schreibt `establishEvents` (src/v4/living.js) je Ebene `spans: spansFor(content, rank)` (Rollenfenster aus `rules.living.role_spans` = 0–30/25–50/35–60 % des Rangbands) in `dungeon.established`; `floorRun` zieht je Zyklus Anzahl und Level deterministisch aus `hash32(seed|root|cycle|level|slot)`. Der PC-Level geht nirgends ein.

**Vorschlag [Z] Struktur, [X] Werte** – drei optionale Felder, rückwärtskompatibel:

```json
"living": { "floors": { "3": {
  "title": "Goblinfeste, untere Gänge",
  "spans": { "minion": [7, 9], "guard": [9, 10], "boss": [10, 11] },
  "reference": { "qtype": "dangerous" },
  "slots": [
    { "id": "spaeher",  "role": "minion", "anchor": "goblin", "count": [1, 2] },
    { "id": "trupp",    "role": "minion", "anchor": "goblin", "count": [1, 2],
      "with": [ { "anchor": "goblin_shaman", "count": 1, "band": "LONG" } ] },
    { "id": "krieger",  "role": "minion", "anchor": "goblin", "count": [1, 2] },
    { "id": "haeuptling", "role": "guard", "anchor": "goblin", "name": "the chieftain" },
    { "id": "kriegsherr", "role": "boss",  "anchor": "goblin", "name": "the warlord",
      "retinue": [ { "anchor": "goblin_shaman", "count": 1, "band": "LONG" } ] }
  ] } } }
```

| Feld | Regel |
|---|---|
| `spans` | optional je Ebene; fehlt es, gilt `spansFor(rank)` wie heute → bestehende Etagen bit-identisch. Validierung: jede Spanne im Rangband der Ebene, `minion.lo ≤ guard.lo ≤ boss.lo`, `boss.hi ≤ Bandende`. |
| `with[]` | weitere Mitglieder **derselben** Begegnung (gleicher Slot, gleicher Zyklus). Level aus der Slotspanne oder eigener `span`; `count` Zahl oder `[lo, hi]`; Typ `normal`. O-A4-A: Gesamtzahl gleichzeitig kämpfender Gegner einschließlich `with` und Gefolge berücksichtigen; in ersten gewöhnlichen Abschnitten überwiegend 1–2, nicht je Teilgruppe. |
| `retinue[]` | nur an `guard`/`boss`; Level aus der Dienerspanne; zunächst **höchstens ein Gefolgsmann** je Etage (Validator: Summe der Gefolgs-`count` ≤ 1; E-D1 „gelegentlich“). Ein Gefolgsmann wandert nie (kein `wanderSlot`). |
| `band` | Startband der Individuen dieser Teilgruppe; die Begegnung bleibt eine Gruppe (R2-06, `creature.new` mit Bändern je Individuum). |
| `reference` | optional: veröffentlichbarer Questtyp einer Räumung (§D1); Level wird nie frei gesetzt, sondern abgeleitet. |
| Anker | nur vorhandene `monsters.json`-Anker, ökologisch passend (Schamane bei Goblins, Geist in der Gruft); keine neuen Körperpläne in E2. |

**Eingriffspunkte (Namen geprüft im .277-Kopf):** `establishEvents` (eigene `spans` übernehmen statt `spansFor`), `floorRun` (Mitglieder aus `with`/`retinue` ziehen; Schlüssel `…|slot|with<k>|<j>` bzw. `…|ret<k>|<j>`, damit vorhandene Ziehungen unverändert bleiben), `slotEntityEvents` (Level und Band je Individuum statt Index in `slot.levels`), `slotSay`/`encounterRoster` (gemischte Begegnung nennen, ohne verborgene Mitglieder zu verraten), `resolved`/`clearEvents` (alle Mitglieder einschließlich Gefolge), `wanderSlot` (nur Dienerslots ohne Gefolge), Guild-Texte `dungeonText` (nur Rang-/Gefahrenwörter, keine Slots), Content-Prüfung (Validator oben).

**Besitzstand [K]:** `dungeon.established` ist ein gebuchtes Ereignis. Bereits etablierte Dungeons laufender Kampagnen ändern sich durch neuen Content nicht. Daraus folgt die Empfehlung, obere Etagen als **eigene neue Dungeons** (bzw. Teile neuer Dungeons) anzulegen; eine tiefere Ebene unter einem bestehenden Dungeon wirkt nur in neuen Kampagnen (O-A1-A bestätigt: erste Einführung in neuen Dungeons).

<a name="a3"></a>

## A3. Beispieletagen [X]

Drei Beispieletagen aus vorhandenen Körperplänen, jede mit fünf Abschnitten (vier Diener-/Wächterbegegnungen, ein Boss). Volle Definition: [beispieletagen.json](AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT/sim/beispieletagen.json). Diese Etagen sind **kein Content**, sondern Prüfkörper der Kalibrierung.

| Etage | Abschnitte | Boss | optionales Gefolge | Prüfzweck |
|---|---|---|---|---|
| **Tierbau** | Wolfsrudel · Keiler · Großkatze · Wolfsrudel | Bärenmutter | ein Wolf (MEDIUM) | schwerer Körperplan als Boss |
| **Goblinfeste** | Späher · Trupp mit Schamane (LONG) · Krieger · Häuptling (Wächter) | Kriegsherr | ein Schamane (LONG) | gemischte Gruppe, Fernkämpfer im Rücken |
| **Gruft** | Gebeine · Ghule · Skelett mit Totengeist (LONG) · Ghule | Gruftherr (Ghul) | ein Skelett (SHORT) | Untote, Fernwirkung |

| Spannenprofil | Diener | Wächter | Boss | Verwendung |
|---|---|---|---|---|
| **F_K** (Kandidat F) | 7–9 | 9–10 | 10–11 | obere F-Etage |
| F_H (schwerer) | 8–10 | 10–11 | 11–12 | tiefere Ebene |
| **E_K** (Kandidat E) | 20–22 | 22–23 | 23–24 | obere E-Etage |
| E_H (schwerer) | 22–24 | 24–25 | 25–26 | tiefere Ebene |
| Ist F1 (`spansFor`) | 1–5 | 4–8 | 5–9 | bestehende Einstiegsetagen, unverändert |
| Ist E (`spansFor`) | 15–19 | 18–22 | 20–24 | bestehende E2-Etagen, unverändert |

Je Dienerabschnitt 1–2 Gegner (Kandidat); im Raster wurden zusätzlich 2–3 Gegner für Rudel/Späher/Krieger/Gebeine geprüft.

<a name="a4"></a>

## A4. Simulationsannahmen

**Aus dem Produkt (unverändert benutzt) [K]:** Charaktererzeugung und Level (tools/sim/combat.mjs), Ausrüstungsprofile (itemProfile), Begleiter nach Vorlage `adventurer` (materialise), Gegnerskalierung (scaleCreature), Initiative, Angriffe, Effekte, alle NPC-/Kreaturzüge einschließlich Partylinie (initEncounter/runCombat), Kampf-XP (defeatXp/splitPool), Tränke (itemAction, außerhalb des Kampfes restoreOf/restoreEffect), Erholungsraten (`rules.recovery`), Heimlichkeitsprobe (`checkChance`: AGI/(AGI + 5) gegen Kreaturenwahrnehmung), Rank-Evolution und E-Technik (developSkill/composeSkill/defineSkill/learnSkill).

**Nachgebildet [X, historischer Simulatorstand; nicht als exakte Produktabbildung zu lesen]:** Expeditionsablauf (Abschnitt für Abschnitt), Slotziehung wie `floorRun` (gleiches Hashschema), Rast mit einem PULSE-Fenster je Rast (Dungeonbasis 15 %, Serie, Gefahrenanteil 30 %: ein freier Diener kommt), **Wachstum während der Expedition** (Levelaufstieg aus tatsächlich gewonnener XP ohne Auffüllen; vereinfachte pauschale 18 PP je verwendetem Skill bei angenommenem qualifizierten Kampf; tatsächliche individuelle Affinität, Ziel- und Nutzungsnachweise sowie PP-Berechtigung fehlen teilweise (GPT-E-03), Beförderung nach `f_balance.promotion_progress`), Hinterhalt als **eine** Probe je Kampf (Erfolg: alle Gegner ahnungslos, Eröffnung mit Flächen- oder Einzelskill gegen ein erreichbares Ziel; ist die Eröffnung nicht legal, offener Kampf).

**Spielerprofile [X]:**

| Profil | Kampfverhalten | Tränke | Rohdaten |
|---|---|---|---|
| **V** vorsichtig (= Forschung E) | unter 40 % LP Heiltrank, ohne Trank Defensivskill als Hauptaktion (abwechselnd); Ressourcentrank unter 15 % | im Kampf | P0 ohne Rast, P1 nur Tränke, P2 Rast, P3 Rast + Tränke |
| **A** entschlossen (**Referenz**) | keine Trank-/Defensivhauptaktion | getragen, nicht getrunken | A0 ohne Rast, A2 Rast |
| **A+T** Tränke vor Rast | wie A | außerhalb des Kampfes, bis die Rastschwelle erreicht ist; danach Rast nur, wenn noch nötig | A5 |
| **A+N** Notfalltrank | wie A, Heiltrank erst unter 25 % LP, nie Defensivskill | im Kampf, nur Notfall | A6 |

Rast in allen Profilen „bei Bedarf“: unter 70 % LP oder 50 % Ressource, bis 90 % LP bzw. 80 % Ressource, höchstens 8 Stunden; Begleiter unter 70 % LP lösen ebenfalls eine Rast aus.

**Zusätzliche historische Simulationsgrenzen (GPT-E-02/03/05):** Begleiter steigen im Werkzeug mit dem PC um dieselbe Levelzahl auf statt aus individuellen XP-Konten; PP werden pauschal modelliert; Wachstum wird bei L29 künstlich begrenzt. Keine dieser Annahmen ist eine Produktregel. **Nicht simuliert:** Erzählung, Gelände und Deckung, Verhandlung, Flucht- und Umkehrentscheidungen, Fallen, andere Abenteurergruppen, Rückzug zur Stadt und Wiederkehr, gezielte Gegnerfokussierung über das Produktverhalten hinaus, Heimlichkeit von Gruppen (K1.3), Beutewechsel während der Expedition.

**Umfang:** Raster K: 2 × 576 Zeilen (n = 30); Kandidatenmatrix: 2.100 Zeilen (F n = 60, E n = 40); Vorprobe .277: 138 Zeilen. Alle Zufallsquellen sind Seeds oder deterministische Hashes; gleiche Slotschlüssel in allen Profilen (gepaarter Vergleich).

<a name="a5"></a>

## A5. Ergebnisse

Vollständige Tabellen: [daten/TABELLEN_FACHPLAN_E.md](AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT/daten/TABELLEN_FACHPLAN_E.md). Alle Werte [X, SIM .276], Räumquote in % als **W/M/R** (Warrior/Mage/Rogue als Solist bzw. Anführer).

### A5.1 Kalibrierraster: welche Spanne trägt? (Experiment K, n = 30)

Starker Solist F **L12** bzw. E **L27**, Profil A mit Rast, Dienerabschnitte 1–2 Gegner, ohne Gefolge:

| Spannen (Boss) | Tierbau offen · Hinterhalt | Goblinfeste offen · Hinterhalt | Gruft offen · Hinterhalt | Gruppe 3 (L10/L25) |
|---|---|---|---|---|
| F A 9–13 (12–13) | 0/100/0 · 43/100/53 | 47/100/50 · 73/100/63 | 50/67/50 · 87/93/87 | 77–100 |
| F C 8–12 (11–12) = F_H | 30/100/7 · 63/93/77 | 60/100/47 · 93/100/87 | 67/93/53 · 97/97/87 | 100 |
| **F D 7–11 (10–11) = F_K** | 10/100/47 · 83/100/83 | **97/100/83 · 100/100/100** | **93/100/80 · 100/100/100** | 100 |
| E C 23–27 (26–27) | 3/90/13 · 47/100/83 | 37/100/47 · 87/100/90 | 50/67/50 · 87/83/87 | 100 |
| E D 22–26 (25–26) = E_H | 17/90/13 · 80/87/100 | 37/100/50 · 93/100/100 | 50/90/50 · 87/93/87 | 100 |
| **E G 20–24 (23–24) = E_K** | 57/100/53 · 93/100/100 | **93/100/47 · 100/100/100** | **60/100/63 · 100/100/100** | 100 |

Lesart: Liegt der Boss auf Spielerlevel (F A, E C), scheitern Warrior und Rogue offen meist; 1–2 Level darunter (F_H, E_H) entsteht eine echte Herausforderung; 1–5 Level darunter (F_K, E_K) trifft das Solo-Ziel für Goblin- und Grufttypen. Größere Dienergruppen (2–3) verändern die offenen Solo-Quoten im Kandidatenprofil uneinheitlich (−23 bis +30 Punkte, weil mehr Gegner vor dem Boss auch mehr XP und Level bringen), treffen aber Gruppen aus drei Personen mit schwachen Begleitern bei Fernkämpfern im Rücken (Goblinfeste mit Gefolge 63/100/63) – deshalb Kandidat 1–2 (O-A4).

### A5.2 Kandidatenprofile mit Wachstum (n = 60 F, 40 E)

Starker Solist, **Profil A mit Rast** (Referenz) und mit Hinterhaltseröffnung; zum Vergleich ohne Rast und Profil V:

| Etage · Gefolge | F_K L11 A · Hinterhalt | F_K L13 A · Hinterhalt | F_K L11 ohne Rast | F_K L11 V (Rast + Tränke) | Rasten · Std (L11 A) | E_K L26 A · Hinterhalt | E_K L28 A |
|---|---|---|---|---|---|---|---|
| Tierbau ohne | 32/100/37 · 78/93/77 | 37/100/82 · 98/100/92 | 0/13/0 | 0/37/0 | 1,0 · 2,9 | 60/100/53 · 95/100/95 | 40/100/68 |
| Tierbau mit Wolf | 28/32/17 · 37/53/8 | 18/80/28 · 82/80/23 | 0/0/0 | 0/2/0 | 1,0 · 3,0 | 20/83/33 · 88/90/70 | 13/100/60 |
| **Goblinfeste ohne** | **83/100/55 · 98/100/97** | 100/100/97 · 100/100/100 | 0/5/0 | 40/98/22 | 2,2 · 10,7 | 80/100/40 · 98/100/98 | 98/100/73 |
| Goblinfeste mit Schamane | 68/100/47 · 82/98/82 | 98/100/85 · 90/100/85 | 0/0/0 | 22/98/3 | 2,2 · 10,7 | 30/100/38 · 50/100/85 | 65/100/50 |
| **Gruft ohne** | **77/97/68 · 98/100/97** | 100/100/100 · 100/100/100 | 0/5/0 | 48/67/48 | 2,1 · 10,6 | 55/98/50 · 100/98/100 | 80/100/73 |
| Gruft mit Skelett | 75/97/60 · 98/100/95 | 100/100/100 · 100/100/100 | 0/0/0 | 43/67/43 | 2,2 · 10,8 | 55/98/50 · 100/98/100 | 80/100/73 |

Schwerere Varianten (F_H L11 A: Goblinfeste 53/100/48, Gruft 48/75/48, Tierbau 2/88/2; E_H L26 A: Goblinfeste 35/100/50, Gruft 50/68/50) liegen im Zielband 30–70 % für Solisten und eignen sich als tiefere Ebene.

### A5.3 Spielweise, Tränke und Rast

| Vergleich (F_K L11 ohne Gefolge) | Tierbau | Goblinfeste | Gruft |
|---|---|---|---|
| A Rast (Referenz) | 32/100/37 | 83/100/55 | 77/97/68 |
| V Rast (Defensivskill unter 40 %) | 0/97/0 | 32/100/12 | 48/90/48 |
| V Rast + Tränke (Trank unter 40 %) | 0/37/0 | 40/98/22 | 48/67/48 |
| A+N Notfalltrank unter 25 % | 2/33/0 | 90/100/60 | 67/93/67 |
| A+T Tränke vor Rast | 0/88/3 | 83/100/55 | 77/97/68 |
| A ohne Rast | 0/13/0 | 0/5/0 | 0/5/0 |

1. **Rast entscheidet** (0–13 % ohne, 32–100 % mit Rast). Unterbrechungen durch den Wanderdiener sind selten; rechtzeitiges Rasten ist die wichtigste Ressourcenentscheidung – wie in Forschung E.
2. **Hauptaktionen ohne Schaden kosten mehr, als sie retten,** solange der Solist allein gegen gleichzeitig angreifende Gegner steht. Der Defensivskill im Wechsel unter 40 % LP kostet Warrior und Rogue 20–50 Punkte; ein Heiltrank im Kampf ist gegen schwere Treffer (Bär) ein Verlust, gegen Goblins neutral bis leicht positiv.
3. **Tränke ersetzen keine Rast.** Wer vor der Rastschwelle trinkt, spart Stunden, geht aber mit weniger Reserven in den Bosskampf (Tierbau 0/88/3 statt 32/100/37). In Etagen, in denen jederzeit gerastet werden kann, haben Tränke daher fast nur Zeitwert.
4. **Folge für die Kalibrierung:** Profil A ist die Referenz für „vernünftige Vorbereitung“; Profil V markiert die untere Grenze. Natürliche Spieler liegen dazwischen (Forschung E: Tränke ungenutzt, Rast genutzt).

### A5.4 Gruppen

Ohne Rast räumen Gruppen aus 3–4 Personen **71 von 72** F_K-Zellen und **36 von 36** E_K-Zellen (Profil A) zu mindestens 95 %; die einzige Ausnahme ist eine Dreiergruppe mit Warrior-Anführer und Vorlagenbegleitern in der Goblinfeste **mit Schamanengefolge** (88 % V, 92 % A; Begleitertode 0,04–0,06 je Räumung). Mit Rast 98–100 %. In den schwereren Varianten fällt dieselbe Konstellation ohne Rast auf 48–70 % (F_H) bzw. 55 % (E_H) – Fernkämpfer im Rücken treffen die Dreiergruppe mit schwachen Begleitern; Vierergruppen bleiben bei 100 %. Das Gruppenziel („vergleichsweise leicht“) ist im Kandidatenprofil erfüllt.

### A5.5 Nicht starke Solisten und Referenz

| F_K, Rast | L7 V · A | L9 V · A |
|---|---|---|
| Tierbau | 0/0/0 · 0/0/0 | 0/2/0 · 0/8/0 |
| Goblinfeste | 3/43/3 · 42/60/37 | 30/68/22 · 48/95/48 |
| Gruft | 22/43/12 · 48/48/40 | 43/47/30 · 52/53/50 |

Angemessen entwickelte, aber nicht starke Solisten bleiben überwiegend unter 50 %: Die Etage ist erkennbar „oberes F“, aber kein Riegel. **Referenz Glimmerdeep F1** (unverändert, L1-Solist mit Wachstum): V 35/100/15 %, A 53/100/37 %, A mit Hinterhalt 72/100/63 %; Endlevel ≈ 6 nach einer Räumung. Diese Kontrollmessung läuft über den Produktpfad `spansFor` (kein `spans`-Feld) und bleibt von der neuen Struktur unberührt.

### A5.6 Entwicklung während der Expedition

| Fall (Kandidat, ohne Gefolge) | Start | Ende | Kampf-XP des PC | Skillbeförderungen | getötete Gegner |
|---|---|---|---|---|---|
| F Solo L11, A Rast | 11 | 14,6 | 5.290 | 0,8 | 7,3 |
| F Solo L13, A Rast | 13 | 15,8 | 4.468 | 0,2 | 7,6 |
| F Gruppe 3, L10 | 10 | 11,0 | 1.813 | 0,5 | 7,5 |
| E Solo L26, A Rast | 26 | 29,0 (Grenze) | 13.773 | 0,0 | 7,6 |
| E Gruppe 3, L25 | 25 | 26,0 | 4.559 | 0,0 | 7,5 |

Ein starker F-Solist überschreitet in einer einzigen oberen F-Etage oft die E-Grenze (L15), weil Gegner nahe seinem Level volle Kampf-XP geben und die XP-Schwelle linear wächst [K]. E-Solisten erreichen in der Simulation die Bandgrenze L29 (Wachstum dort gedeckelt, D nicht freigegeben). Proficiency wächst kaum mit: Der Kampf-PP-Anspruch verlangt Gegner ≥ eigenes Level − 4, und das Level steigt in der Etage schneller als die Gegner. **Keine Kürzung** (E-D1); obere Etagen sind Inhalt für wenige Durchgänge je Charakter, und der F→E-Übergang kann mitten in einer Etage geschehen (Messgröße für E0).

### A5.7 Bosskörperplan und Gefolge

- **Bär als Boss** (Tierbau): offen für Warrior/Rogue 32–37 % (F_K L11), mit Gefolgswolf 17–28 %; nur Mage und Hinterhalt tragen. Empfehlung O-A2: als Wächter einer Soloetage oder als ausgewiesene Gruppenetage.
- **Gefolge:** Ein Skelett (SHORT) kostet in der Gruft 0–8 Punkte; ein Schamane (LONG) in der Goblinfeste 8–15 Punkte in F und bis 50 Punkte für den E-Warrior; ein Wolf beim Bären macht die Etage solo unschaffbar. Für erste Etagen je Rang daher **Nahkampfgefolge**, Fernkampfgefolge erst in tieferen Ebenen.
- **Hinterhalt** ist der Hebel des Rogues (F_K L11 offen 37–68 %, mit Hinterhalt 77–97 %); die Annahme „eine Probe je Kampf“ muss auf .277+ mit dem Produkthinterhalt geprüft werden (A6).

### A5.8 .277-Vorprobe

Gegen den technisch abgenommenen .277-Kopf `27bd6846` sind alle **138** Vorprobenzeilen (126 Etagen-, 12 Referenzzeilen; V, A, A+N, Hinterhalt, Gruppen) in Räumquote und Rasten identisch mit .276. Grund: Der Simulator eröffnet offen neutral (kein First Strike), setzt Bänder direkt und führt den Hinterhalt selbst; .277 hat an Kampfwerten nichts geändert. Die Vorprobe belegt damit nur, dass der Kern unverändert rechnet – nicht die Wirkung von R2-05/R2-06.

### A5.9 Bewertung gegen die Kalibrierziele (F_K/E_K)

| Ziel (A1) | F_K | E_K |
|---|---|---|
| starker Solist A ≥ 70 % für ≥ 2 Klassen | erfüllt für Goblinfeste und Gruft; Tierbau nur Mage | Goblinfeste (W/M) erfüllt, sonst nur Mage offen; mit Hinterhalt alle drei Etagen ≥ 95 % |
| jede Klasse ≥ 50 % mit natürlichem Mittel | erfüllt außer Warrior im Tierbau | Rogue offen 40–53 %, mit Hinterhalt 95–100 % |
| ohne Rast deutlich niedriger | erfüllt (0–13 %), bei L13 Mage 25–73 % | erfüllt |
| ≥ 1 Rast je Räumung | 1,0–2,2 | 0,9–2,3 |
| nicht starke L7–9 überwiegend < 50 % | erfüllt | – |
| Gruppe 3–4 ≥ 95 % | 71/72 Zellen | 36/36 Zellen |
| Einstiegsetage unverändert | erfüllt (Referenz identisch) | – |

**Ergebnis:** F_K und E_K sind tragfähige **Kandidaten** für Goblin- und Grufttypen mit Nahkampfgefolge; die E-Werte für Warrior/Rogue im offenen Kampf und der Bär als Boss sind auf .277+ erneut zu prüfen. Keine Zahl dieses Abschnitts ist Produktwert.

<a name="a6"></a>

## A6. Kalibrierverfahren auf .277+

**Aktualisierung V2 (30.11.2026):** Die erneute Offline-Kalibrierung liegt im [V2-Bericht](AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG.md) vor. Der unabhängige GPT-Gegenreview empfiehlt GO für die Vorbereitung der oberen F-Dungeons, nicht für Produktimplementierung. V1-Tabellen und folgende ursprüngliche Anforderungen bleiben historische Belege. Die tatsächlichen Kampfpfade, individuelle Begleiterprogression und Produkt-PP wurden weitgehend übernommen; gemischte E2-Slots sind noch ein Strukturvorgriff. Bei E1/E2 gezielt die vier bestätigten GPT-EV2-Prüfungen nachholen, kein weiteres umfassendes Forschungsraster. V2-Gruppensummen nicht als individuelle Level-/PP-Zuwächse lesen.

| Kandidat [X, V2] | Diener | Wächter | Boss | Richtung |
|---|---|---|---|---|
| F_K | 7–9 | 9–10 | 10–11 | Einstieg |
| F_H | 8–10 | 10–11 | 11–12 | Kern |
| F_HH | 9–11 | 11–12 | 12–13 | anspruchsvollere Folgeetage |
| E_K | 20–22 | 22–23 | 23–24 | experimentell |
| E_H | 22–24 | 24–25 | 25–26 | experimentell |
| E_HH | 24–26 | 26–27 | 27–28 | experimentell |

Wolfsklamm (Bär als Wächter), Goblinfeste K2 (gelegentliche Nahkampf-Leibwache) und Gruft K2 (Skelettgefolge) sind V2-Prüfkandidaten, keine fertig freigegebenen Produktinhalte. E2 beginnt mit oberen F-Dungeons. Obere E-Inhalte bleiben bis zur Vorbereitung der anschließenden Progression und gesonderten Freigabe zurückgestellt; vorhandene XP-/Level-/Machtrangregeln bleiben auch über L29 unverändert. Keine D+-Inhalte. Startbänder folgen Raum und tatsächlicher Annäherung, nicht Klasse/Level. Keine erzwungenen rastlosen Ketten; freiwillige Rastfreiheit als mögliche Tat. Fernkampfgefolge erst nach erster Nahkampfgefolge-Stufe, nach konkreter Schwierigkeit und Ökologie, nicht pauschal ab einem Rang.

1. **Voraussetzung:** .277 ist technisch abgenommen, unabhängiger GPT-Diffreview GO mit Beobachtungsvorbehalten. Feste .277-Produktbasis verwenden; später auf dem technisch abgenommenen Zielbuild gezielt erneut prüfen, ohne laufende .278-Implementierung zu beeinflussen (Bibliothek und Skripte im Belegordner nehmen jeden Produktcheckout als Argument).
2. **Erweiterungen des Simulators vor der Kalibrierung:** (a) offener Angriff im eigenen Initiativzug nach R2-05 statt neutralem Einstieg; (b) Gegner einer Begegnung als **eine** Gruppe über mehrere Bänder per `creature.new` mit Bändern (R2-06) statt direkter Positionierung; (c) Hinterhalt über den Produktpfad (Heimlichkeitsprobe des Engines, `unaware`, Opening Action) statt eigener Probe; (d) Gruppen-Heimlichkeit nach K1.3; (e) tatsächlich gewählte Major-/Minor-Phase und Aktionsreihenfolge (GPT-E-01); (f) individuelle XP, Level, Attribute und Ressourcen jedes Begleiters über reale Produktbuchungen statt PC-Levelkopplung (GPT-E-02); (g) `fightProgress`, `ppAward`, `advancePp` und tatsächliche Qualifikation/Skillziele nutzen (GPT-E-03); (h) klassengerechte situationsabhängige Profile, Zielpriorisierung, defensive Vorbereitung, Bewegung, Reichweite, Tränke, Rückzug und Abbruch (GPT-E-04); (i) L29 als explizite Forschungsgrenze dokumentieren, Überschreiten separat als nicht freigegebenen Rangzugang messen, kein Produktcap ableiten (GPT-E-05).
3. **Lauf:** Raster K und Kandidatenmatrix mit denselben Slotschlüsseln; Abweichung je Zelle gegen .276 ausweisen. Ziele aus A1 prüfen; Spannen, Abschnittszahl, Gesamtzahl gleichzeitiger Gegner, Gefolge und Bosskörperplan variieren – keine Kampf-, XP-, PP- oder PULSE-Werte. Profilvergleiche gepaart und Messunsicherheit/Fehlerfälle offenlegen; alte Rohdaten unverändert bewahren.
4. **Entscheidung:** pro Beispieletage Spannenprofil wählen; Tierbau-Typ mit schwerem Boss nur mit leichterem Boss (Wächterrolle) oder als ausgewiesener Gruppeninhalt (O-A2).
5. **Natürliche Bestätigung:** vor breiter Einführung mindestens eine obere F-Etage natürlich solo und in Gruppe spielen ([§6](#belege-vor-freigabe)).

<a name="a7"></a>

## A7. Rast, Tränke, Verbrauchsgüter und Ausrüstung

**Befunde [SIM, IST]:**

- **Rast ist die Hauptressource.** Unterbrechung nur durch einen Wanderdiener im PULSE-Fenster; die Rastdisziplin (rechtzeitig rasten) entscheidet. Kein Änderungsbedarf an Rast oder PULSE (ENT-59).
- **Tränke als Kampfaktion lohnen sich ab oberem F kaum.** Ein Heiltrank stellt bei L11 30 von 235 LP (13 %), bei L26 53 von 460 LP (12 %) wieder her und kostet die Hauptaktion. Notfalltrank unter 25 % gegenüber keinem Trank: Tierbau F_K L11 2/33/0 statt 32/100/37 %, E_K L26 10/65/8 statt 60/100/53 %; Goblinfeste F_K 90/100/60 statt 83/100/55 % (leicht besser), Gruft 67/93/67 statt 77/97/68 % (A5.3).
- **Defensivskills als Hauptaktion** (Guard, Ward, Evasive Step) wirken nur auf den Handelnden bis zu seinem nächsten Zug; solo kosten sie mehr Schaden als sie verhindern, solange Gegner gleichzeitig zuschlagen.
- **Ausrüstung** ist ein mittlerer Hebel (Waffe ~20–27 % des Rohschadens); der Sprung F → E-Ausrüstung ist für E-Solisten notwendig, für Gruppen nicht.

**Planungsfolgen:** (1) Kalibrierung mit dem Profil A (entschlossen) als Referenz für „vernünftige Vorbereitung“, Profil V als untere Grenze. (2) Tränke, Defensivskills und Rast **nicht** jetzt ändern. (3) Optionen für eine spätere Entscheidung nach natürlichem E-Spiel [N]: ① rangpassende Heiltränke als regulär erhältliche Ware in E-Orten sichtbar machen (E-Trank existiert [K]); ② Trinken als Nebenaktion; ③ prozentuale statt feste Heilwerte; ④ Defensivwirkung auch für benachbarte Verbündete (Schutz als Gruppenrolle, Teil B3). Empfehlung: zuerst natürlich beobachten, ob Spieler Tränke kaufen und wann sie trinken (E0); ② und ③ verändern das Kampfgleichgewicht aller Ränge und sind kein E2-Bestandteil.

---

# Teil B – Rangqualitäten und Klassenentwicklung

<a name="b1"></a>

## B1. Qualitative Leitbilder F–S

**[Z] E-R1-A:** moderater Zahlenunterbau plus qualitative Rangschwellen; keine geometrische Rangmacht, keine festen Freischaltlisten oder Klassenbäume.

| Rang (Level) | Heute [K] | Leitbild [Z] | mögliche neue Handlungsarten [N] | Zahlen |
|---|---|---|---|---|
| **F** (1–14) | Startskills, Attribute, Primer/Lehrer, P1–P5, F-Complexity-Grenzen, F-Ausrüstung | Grundlagen, erste Taten | – | [K] |
| **E** (15–29) | E-Klasse ab L15 aus Belegen (Normal/Rare), Passive (4 Plätze), Rank-Evolution F→E, Kombinationsdurchbruch, E-Ausrüstung | erste Spezialisierung | – | [K] |
| **D** (30–44) | keine Tabellen; generische Ableitung würde D-Waffen unter E setzen | Vertiefung: zweite Klassenentwicklung, erste Signaturgegner, Expeditionen | Reaktionen, Schutz anderer, Wirkung gegen deutlich Schwächere | ×1,4 Waffe, ×2,5 Wirtschaft als Richtung [Z]; Tabellen [N] |
| **C** (45–59) | – | regionale Bedeutung, Lehrerrolle, Signaturtechnik | eigene Technik lehren; benannte Spitzenstücke | [N] |
| **B** (60–74) | Lore: Half-Divine | Half-Divine-Entwicklung, Domänen | Domänenwirkung, mehr Passive-Plätze | begrenzter Zahlensprung erst hier prüfen (R3) [N] |
| **A/S** (75–104) | – | außergewöhnliche Seltenheit, Weltwirkung | Titel, Weltfolgen | [N] |

**Leitplanken [Z]:** Höhere Ränge erscheinen in der Welt als **seltene Individuen und kleine Gruppen**, niedrige Gebiete bleiben bei linearen Formeln zahlenmäßig relevant; Seltenheit mächtiger Personen und Gegenstände entsteht über Welt und Herkunft, nicht über Formeln.

<a name="b2"></a>

## B2. Organische Klassenentwicklung (E4/E6)

**[K] heute:** E-Klasse ab L15 aus belegter Spielweise; `classQuality` Rare über eine Riesentat oder ≥ 3 Punkte in ≥ 2 Kontexten, bei gegnerbezogenen Taten persönlicher Schaden ≥ 50 %; Skill-Proficiency 12 PP × Affinität je qualifiziertem Kampf, Beförderung 50/75/100 PP; Rank-Evolution F→E (developSkill), Techniken aus Quellen (composeSkill), Passive Ordinary/Rare/Legendary.

| Baustein | Heute [K] | Weiterentwicklung |
|---|---|---|
| Aktive Skills | P1–P5 (P5-Power-Faktor insgesamt ×1,2 gegenüber P1, keine ×1,2-Steigerung je Stufe), Complexity-Grenzen je Rang, Rank-Evolution F→E, Kombinationsdurchbruch, Techniken aus Quellen | höhere Form E→D und Signaturtechnik (C) nur aus Lernmoment + Meisterschaft + Beleg [N] |
| Passive | Ordinary/Rare/Legendary, 4 Plätze bis B | Freischaltung weiter über Belege; Plätze ab B offen [N] |
| Klassenmerkmal | E-Klasse ab L15, Normal/Rare (O1 +8/+12) | zweite Klassenentwicklung ab D als Vertiefung/benachbarte Richtung [N]; Rare-Pfade über Taten erst nach O-B1 |
| Entwicklungsrichtung | Evolution/Direction bei der E-Klasse | Grundlage der Richtungen im Entwicklungsindex (unten) |
| Werte | 5 freie Punkte je Level, lineare Ableitungen | unverändert; qualitative Schwellen statt Zahlensprünge bis B [Z] |

**Grundsatz [Z]:** Keine höhere Fähigkeit allein durch Levelaufstieg. Jede qualitative Entwicklung braucht (1) einen **Rangzugang** (Machtrang erreicht), (2) **Belege** aus tatsächlichem Spiel und (3) einen **Lernmoment** (Lehrer, Quelle, Durchbruch im Kampf, Prüfung), den die Engine bucht.

**Datenstruktur Entwicklungsbelege [N]** – ein neutraler, rein lesender Index über bereits gebuchte Ereignisse, keine neue Zustandsbank:

```json
{ "development": {
   "skills":   { "warrior.cleave": { "fights": 23, "pp": 412, "prof": 5, "evolved": "rank" } },
   "deeds":    [ "dungeon:loc.goblinfeste:3:first_clear", "foe:npc.warlord:overcome" ],
   "sources":  [ { "kind": "teacher", "ref": "npc.brenna", "skill": "warrior.deflect", "turn": 812 } ],
   "families": { "offense": 0.62, "protection": 0.21, "mobility": 0.17 } } }
```

| Schritt | Regel |
|---|---|
| Richtungen | aus Skillfamilien-Anteilen (Kämpfe × Beförderungen), Taten und gebuchten Quellen; mindestens **zwei unabhängige Quellen** je Richtung |
| Angebot | bei Erreichen eines neuen Rangs nennt die Engine höchstens drei belegte Richtungen; der Spieler wählt (oder lässt offen); der Erzähler stellt den Lernmoment dar, legt aber nichts fest |
| D-Vertiefung | Vertiefung der E-Richtung oder benachbarte belegte Richtung („zweite Klassenentwicklung“); kein Baum, keine Liste fester Fähigkeiten |
| Außergewöhnliche Techniken | höhere Formen (Rank-Evolution E→D) und Signaturtechniken (C) nur aus Lehrer/Quelle + Meisterschaft P5 + Tatbeleg |
| Zahlen | +5 freie Punkte je Level und lineare Ableitungen bleiben [K]; Passive-Plätze bis B vier [Z]; B+ offen |

**Meisterschaftstempo [Z E-K2]:** beobachten. Simulationsbefund dieses Plans [X]: In einer oberen F-Etage erhält ein starker L11-Solist im Mittel nur 0,8 (L13: 0,2) Skillbeförderungen, weil der Kampf-PP-Anspruch an Gegner ≥ eigenes Level − 4 gebunden ist und das Level in der Etage schneller steigt als die Gegner. Die bisherige Simulation meldet bei diesen E-Profilen keine Skillbeförderungen; daraus folgt nicht, dass keine qualifizierten Kämpfe stattfinden. Die vereinfachte PP-Modellierung muss vor einer Aussage über das tatsächliche Meisterschaftstempo korrigiert werden (GPT-E-03). E0 bleibt Beobachtung, keine Regeländerung.

<a name="b3"></a>

## B3. Bedeutsame Taten und individuelle Gruppenbeiträge (E4)

**[Z] N9-B, E-K1-A, E-K3-B:** einmal aufzeichnen mit stabilem Tatschlüssel und tatsächlichem Beleg, **ohne Wirkung auf `classQuality()`**; später außergewöhnliche individuelle Schutz-, Kontroll-, Rettungs- und taktische Beiträge in Gruppen anerkennen können.

**Ist-Befund [K, .277-Kopf]:** Alle Defensivwirkungen der Skills (`temp_def`, `temp_mdef`, `barrier`, `incoming_damage_reduction`, `damage_reduction_next`, `sidestep`, `reposition`, `heal`/`restore`) wirken auf den Handelnden selbst; Kontrollwirkungen auf Gegner existieren nicht. Schutz entsteht heute nur indirekt über die Partylinie (Zielwahl Priorität → Vergeltung → Nähe; Nahkämpfer schirmen Fernkämpfer ab). Anerkennung von Schutz und Kontrolle setzt daher spätere Mechaniken voraus (KAMPF-04, Teil A7 Option ④).

**Ablage [Z, Fachplan D §12]:** `career.recorded` mit `deeds: [{ key, kind, title, context, source, turn, minute, facts }]`, abgelegt in `career.deeds[key]`, getrennt von `career.feats`; `classQuality()` liest nur `career.feats`. Einmaligkeit über Leistungsschlüssel (Fachplan D §9.3, O7-A). E4 fügt **keine** zweite Ablage hinzu, sondern Kampf- und Dungeontaten sowie Beitragsmessungen in `context`/`facts` [N]:

```json
{ "t": "career.recorded", "d": { "who": "pc", "deeds": [ {
   "key": "dungeon:loc.goblinfeste:3:first_clear", "kind": "first_clear", "title": "first to clear the lower galleries",
   "context": { "group": ["pc", "npc.doran"], "solo": false, "foe_level_gap": 1, "foe_rank_gap": 0 },
   "source": "dungeon.cleared", "turn": 1234, "minute": 88210,
   "facts": { "damage_share": 0.41, "hits_drawn_share": 0.55, "kills": 2, "lowest_hp_pct": 0.31 } } ] } }
```

`context.group` folgt der tatsächlichen Teilnahme und Kampfseite aus den Encounter-Events, nicht den XP-Anteilen (Fachplan C, C-F3-B/GPT-C-01); bloße Zeugen sind keine Mitstreiter. Fachplan D §12.3 nennt die Vertragstaten (Rettung, verborgener Ort über eigenem Level, gebundenes E-Einzelziel, Schutz bis zur Frist). E4 ergänzt:

| Tatart | Mechanischer Beleg | Messgröße | Einordnung |
|---|---|---|---|
| Erstbezwingung eines benannten Wächters/Bosses | `dungeon.cleared` bzw. Tod des benannten Individuums, erstes Mal in dieser Welt | Gruppe, Anteile | Kandidat [Z] |
| Solo-Räumung einer Etage | `dungeon.cleared` mit Credit `pc`, in keiner Begegnung der Etage ein Partymitglied | Rang und Spannenprofil der Etage | Kandidat [Z] |
| Sieg über deutlich Stärkere | Gegner ≥ +5 Level oder höherer Rang, persönlicher Schaden ≥ 50 % [K-Regel] | Level-/Rangabstand | Kandidat [Z] |
| Überlebensleistung | Sieg nach ≤ 10 % LP ohne Trank in diesem Kampf | tiefster LP-Anteil | Kandidat [X] |
| Gruppenschutz (heute indirekt) | Anteil tatsächlich auf ihn gerichteter Treffer, während ein Verbündeter < 25 % LP stand; allein kein Beleg außergewöhnlichen Schutzes | `hits_drawn_share` | messen, nicht werten [N] |
| Rettung | D Phase 2: BRING einer gefährdeten Person oder tatsächlich belegte Rettung im Kampf; ein Kill zählt nicht aufgrund hypothetischer, ungebuchter nächster Zielwahl | Ereignisfolge | Kandidat ab D Phase 2 [N] |
| Erkenntnis/Erkundung | N13: belegte Entdeckung bzw. LEARN | Questbaustein | Kandidat ab D Phase 2/3 [N] |
| **ausgeschlossen** | Kill-, Auftrags-, Tageszähler; bloße Anwesenheit; gemeinsamer Bosssieg; Prosa | – | [Z] |

Abstufungen (bemerkenswert/außergewöhnlich) und jede Wirkung bleiben ungebucht, bis der Nutzer nach natürlicher E-Erfahrung entscheidet (O-B1). G10-B / ENT-157 bestätigt Taten aus tatsächlich vollbrachter besonderer Leistung (auch ohne vorherige Challenge-Erklärung), ohne Lootbonus oder Klassenwirkung. Dieselbe Ablage, keine zweite Tatmechanik.

<a name="b4"></a>

## B4. Rangpassende NPC-Ausrüstung und Begleiterentwicklung

**E1-Teil N1 [Z E-N1-A, O-D2-A], geplante Regel:** In `rulesetTwoPerson` (src/engine.js), Zweig `tpl.gear_from_starter_kit`: Hat die Person Level im freigegebenen E-Band (15–29) und ist ihre Rolle aktiv kämpfend (Vorlage `adventurer`, kein Hinweis auf ehemalig/arm in Beruf oder Worten), werden Waffe und Rüstung **ihrer Klasse** aus der E-Tabelle gewählt statt aus dem F-Starterkit. Qualität deterministisch aus `hash32(key|gear|slot)` mit als Ausgangswert bestätigten, später kalibrierbaren Gewichten [X]; etablierte Ausrüstung und glaubwürdige individuelle Weltinformationen haben Vorrang:

| Qualität | crude | common | fine | superior | exceptional |
|---|---:|---:|---:|---:|---:|
| Gewicht Waffe/Rüstung | 10 | 60 | 25 | 5 | 0 |

| Invariante | Prüfung |
|---|---|
| gilt nur bei erstmaliger Materialisierung (`sheet_set`) | zweite Begegnung, Reload, Revision liefern dasselbe Blatt |
| etablierte Waffe (`armed`-Fakt) hat Vorrang | `heldWeapon` überschreibt wie heute |
| keine Beute-/Wertvermehrung | Partybeitritt, Wiederkehr, Tod/Beute erzeugen keinen zweiten Satz |
| arme, ehemalige, nicht kämpfende E-Personen | behalten F-/gewöhnliche Ausrüstung (Wörter „retired“, „former“, „destitute“ … und Vorlage ≠ `adventurer`) |
| bekannte NPCs | bereits materialisierte Blätter unverändert |
| kein PC-Scaling | Level der Person, nie Alarics |

**Begleiterentwicklung (E7) [Z E-N2-A, Mechanik N]:** Individuelle XP/PP, Attributverteilung, Ausrüstung und Autonomie bleiben [K]. Spätere Pakete nach natürlicher C-/E-Erfahrung: (a) Lernen bei Lehrern aus **eigenen** Mitteln und eigenem Anliegen (C11), (b) Kauf von Ausrüstung aus eigenem Geld (Claims/Anteile), (c) Rank-Evolution und E-Klasse nach denselben Belegregeln wie beim PC, (d) Rare+ für NPCs zurückgestellt. Nie ungefragt Alarics Geld, nie automatische Angleichung an Alaric.

---

# Teil C – Wirtschaft

<a name="c1"></a>

## C1. Rangrichtwerte als Tabelle (W1)

**[Z] E-W1-A, E-W4-A, E-R2-A.** Geltende F/E-Werte bleiben; ×2,5 (Löhne, Material, Preise) und ×1,4 (Waffenwert) sind Planungsrichtungen. Vor D wird je Familie/Qualität eine **explizite Tabelle** gebucht (keine generische Formel, die unter E fallen kann).

| Größe | F [K] | E [K] | D-Beispiel [X] (Richtung, nicht freigegeben) |
|---|---|---|---|
| Waffe ATK crude/common/fine/superior/exceptional | 6/10/14/18/22 | 8/14/20/25/31 | 11/20/28/35/43 (×1,4) |
| Waffenpreis common/fine/superior/exceptional | 80/140/260/480 | 200/350/650/1.200 | 500/875/1.625/3.000 (×2,5) |
| Lohnrichtwert (Bandviertel) | 30–80 · 90–180 · 200–350 · 350–600 | 100–200 · 200–350 · 350–550 · 550–800 | offen bis E-W2 entschieden (Einkommensdelle) |
| Material (Bär, Mittel) | 24 | 72 (×3 [K]) | 180 (×2,5 auf E) |
| Heiltrank | 30 LP · 24 cp | 53 LP · 74 cp | [N] |
| Lernquelle | Primer 80 | Manual 240, Stein 800 | [N] |

**Datenstruktur [N]:** `content/economy.json → rank_table[rank] = { weapon: {quality: {atk, matk, price}}, armor: {...}, material_factor, wage_bands: [[lo,hi],…], restoratives: {...} }`; `itemProfile` liest zuerst die Tabelle des Rangs; fehlt sie (D+ heute), **verweigert** die Profilauflösung statt generisch abzuleiten. Gespeicherte Einzelstücke und Angebote behalten ihren Snapshot [K].

<a name="c2"></a>

## C2. Sortimente nach Ort und Anbieter (W2)

**[K] heute:** Anbieterarten mit Mindestgröße des Orts in `rules.json` (z. B. Apotheker ab `town`); Angebote entstehen erzählt und werden über Profile validiert; kein Pflicht-Engine-Shop.

**Vorschlag [Z Rahmen, X Werte]:** Sortimentsprofil je Anbieterart und Ortsgröße als **Plausibilitätsgrenze** der Angebotsvalidierung, kein Pflichtladen:

```json
"assortment": {
  "smith":      { "village": { "ranks": ["F"], "max_quality": { "F": "fine" } },
                  "town":    { "ranks": ["F", "E"], "max_quality": { "F": "superior", "E": "fine" } },
                  "city":    { "ranks": ["F", "E"], "max_quality": { "F": "exceptional", "E": "superior" } } },
  "apothecary": { "town": { "restoratives": ["F", "E"] } }
}
```

Höhere Ware ist nicht verboten: ein **tatsächlich etablierter** spezialisierter Händler oder ein Einzelstück mit Herkunft (C3) kann darüber liegen. Keine Bestandsführung, keine Nachfrage-Simulation, keine Preisdeckel.

<a name="c3"></a>

## C3. Seltene Einzelstücke mit Herkunft (W4)

**[Z] E-W1-A (W4), E-B3-A (Ausnahmen gesondert):** Spitzenstücke (D+ und E-exceptional) entstehen vorrangig aus Bossbeute, Erbstücken, Aufträgen und Anfertigung.

```json
{ "t": "object.created", "d": { "id": "obj.blade_of_the_warlord", "profile": { "rank": "E", "quality": "exceptional" },
  "provenance": { "origin": "loot|heirloom|commission|reward|trader", "from": "npc.warlord", "place": "loc.goblinfeste.l3", "turn": 1240 },
  "unique": true } }
```

Regeln: Herkunft immer gebucht; Preis beim Verkauf weiterhin ausgehandelt [K]; ein Einzelstück wird nie durch Board, Lesen oder Erzählung allein erzeugt.

<a name="c4"></a>

## C4. Freiwillige Ausgaben, Dienste, Lehrer (W5)

**[Z] E-W1-A (W5):** freiwillige Senken; keine Unterhaltspflicht, kein Verschleiß ohne Entscheidung.

| Ausgabe | heute | Planung [X] |
|---|---|---|
| Lernquellen | Gildenprimer 80, E-Manual 240, E-Stein 800 [K] | Lehrer mit Rang und Honorar je Technik: F 40–120, E 150–500 je Lerneinheit; Zugang über Ruf/Kontakt/Auftrag (R-C) |
| Gate-Gebühr | vorhanden [K] | unverändert |
| Heilung/Information | erzählt | Richtwert je Ort: 5–30 cp (F), 20–90 cp (E) |
| Anfertigung (Auftragsarbeit) | – | C5 |
| Gildenbeiträge höherer Ränge | – | erst ab D erwägen [N] |

<a name="c5"></a>

## C5. Material, Trophäen, Anfertigung (W6) [N]

Spätere Auftragsarbeit bei Schmied, Gerber, Alchemist: Eingaben = Material/Trophäen (gebuchte Objekte) + Honorar + Zeit; Ausgabe = Gegenstand im Rang des Materials, Qualität höchstens die des Handwerkers (Anbieterprofil). Kein Spieler-Crafting-Minispiel. Honorar-Richtwert [X]: 40–60 % des Zielpreises, Material ersetzt den Rest. Voraussetzung: natürliche Belege, dass Material sonst nur verkauft wird.

<a name="c6"></a>

## C6. Was ausdrücklich nicht kommt [Z]

Globale Angebot-/Nachfrage-Simulation, Pflicht-Engine-Shops, Preisdeckel, Zwangssenken, Unterhaltspflicht, Skalierung nach PC-Level oder Vermögen, pauschale XP-/Beute-Kürzung, rückwirkende Preisänderung.

---

# Teil D – Schnittstellen zu Forschung D, C und G

**Maßgeblichkeit.** Fachplan D (Detailentscheidungen O1–O12 bestätigt) legt Vertrag v2, Level-/Typ-/Lohnregel (§5.4), T1-Beträge und Teilung (§3.4, §10.2), Gegenstandsbelohnung (§8.6, O8-A), Beförderung (§8.7), Leistungsschlüssel und Doppelschutz (§9) sowie die Tatenablage (§12) fest. Fachplan E wiederholt diese Regeln nicht, sondern liefert die E-spezifischen Werte und Ergänzungen.

<a name="d1"></a>

## D1. Questlevel und tatsächliche Schwierigkeit (E1, W3)

**[Z] E-W3-A, QUEST-14.** **[K] heute:** Das Board-Modell setzt `level` frei im Rangband des Boards (bei einer Räumung beobachtet 150–900 Quest-XP für dieselbe Etage); `bookBoard` (src/v4/guild.js) bindet eine Räumung über `clearTarget` an `quest.clear = {dungeon, floor}`; `questXp(level, qtype)` = roundHalfUp(level × 15 × Typ) × 5. **Fachplan D §5.4:** Level aus der etablierten Gefahrenspanne, bei Dungeons aus dem Etagenprofil; liegt die Generatorzahl außerhalb, setzt die Engine den nächsten Randwert und vermerkt es im `audit`.

**Ergänzung E [Z Richtung und bestätigte Variante O-D1-A, W3-a]:** Für eine **Räumung** (`quest.clear`) ist die Spanne des Etagenprofils nach E-W3 eine **Punktspanne**, damit dieselbe Etage nicht wegen freier Zahlwahl unterschiedliche Quest-XP erzeugt. Ds Klemmregel bleibt unverändert und setzt so den Referenzwert:

```
clearSpan(floor) = [ref, ref]   mit  ref = (floor.spans.boss || floor.spans.guard || floor.spans.minion)[0]
qtype            = floor.reference?.qtype || 'standard'      // veröffentlichbare, belegte Gefahr der Etage
```

| Variante | Referenz | F1 heute (Boss 5–9) | F_K (10–11) | E_K (23–24) | Urteil |
|---|---|---|---|---|---|
| **W3-a (bestätigt)** untere Bossgrenze | Bandwert, ohne Spoiler | 5 → 750 XP | 10 → 1.500 XP | 23 → 3.450 XP | **empfohlen**: stabil, konservativ, nahe heutiger Boardpraxis |
| W3-b Mitte der Bossspanne | – | 7 → 1.050 | 10 → 1.500 | 23 → 3.450 | höher bei breiten Spannen |
| W3-c obere Wächter-/Bossgrenze | – | 9 → 1.350 | 11 → 1.650 | 24 → 3.600 | verrät den Höchstwert |

(XP für Typ standard; `dangerous` ×1,5.) Jagden in Dungeons (DEFEAT mit Anzahl) behalten Ds Spannenregel mit der Dienerspanne der Etage. Lohn bleibt frei im Richtwertband (R-A, Audit wie heute). Die **gezogene** Bossstufe des Zyklus geht nie ein. Bereits gebuchte Verträge unverändert; Revision/Reload stabil, weil die Spannen im gebuchten `dungeon.established` stehen.

<a name="d2"></a>

## D2. Belohnungswerte für Fachplan D (E3)

**R-A [Z E-B1-A]:** Lohn = Richtwertband des Levels × Familienorientierung; Quest-XP-Typ nach belegter Gefahr (Fachplan D §5.4). Orientierungsfaktoren als Kalibrierungsvorschläge [X]:

| Familie (D-Baustein) | Faktor [X] | Typ | Bemerkung |
|---|---|---|---|
| Erkundung (REACH) | 0,6–0,8 | minor | Ankunft genügt nur für bewusstes Aufsuchen (N13) |
| Suche/Bergung (FIND/RECOVER) | 0,7–1,0 | standard | belegte Begegnung/Identifikation |
| Lieferung (HANDOVER, Phase 2) | 0,5–1,0 | minor/standard | nach Weggefahr |
| Eskorte (BRING, Phase 2) | 0,9–1,2 | standard/dangerous | nach belegter Bedrohung |
| Rettung, Schutz | 1,0–1,4 | dangerous | Nichtkampf nicht automatisch geringer |
| Räumung (CLEAR) | Board frei im Band | aus Etagenprofil (D1) | – |

Kein automatischer Mehrlohn je zusätzlichem Baustein (Fachplan D §5.4).

**T1 [Z E-B2-A] nach Fachplan D §3.4 (bestätigt):** `settle.partial = { pay_cp: floor(payout_cp × 50 / 100), xp: floor(settle.full.xp × 50 / 100) }`, bei Veröffentlichung fixiert, stets abwärts gerundet; Teilung Geld über `settleQuest` mit dem gezahlten Betrag als Pool (Sonderansprüche zuerst, K1.1; Hälfte-Abrede `floor(pool/2)`, O5-C), XP über `splitPool(xp, participants)` in der Reihenfolge der Arbeitsquellen; `promotion: "full_only"` (N14). Rechenbeispiele mit E-Werten [X]: T1 nur bei vorab zulässiger, eigenständig wertvoller ausgeschriebener Teilstufe nach Fachplan D; die Räumungsbeispiele sind reine Rechenbeispiele, keine Freigabe allgemeiner Teilräumung.

| Vertrag | voll | T1 |
|---|---|---|
| Räumung F_K (W3-a: L10 standard), 300 cp | 1.500 XP · 300 cp | 750 XP · 150 cp |
| Räumung F_K mit `dangerous`, 450 cp | 2.250 XP · 450 cp | 1.125 XP · 225 cp |
| Räumung E_K (L23 standard), 500 cp | 3.450 XP · 500 cp | 1.725 XP · 250 cp |
| Bergung E L18 standard, 245 cp | 2.700 XP · 245 cp | 1.350 XP · 122 cp |

**Gegenstandsbelohnung [Z E-B3-A] nach Fachplan D §8.6:** `reward.item: { base, quality ≤ fine, rank: Vertragsrang }`, Profil bei Veröffentlichung, Übergabe nur bei voller Abrechnung (O8-A). **E-Ergänzung [X]:** Der Richtwert des Gegenstands zählt zur Vergütung; als Generatorleitlinie Lohn + Gegenstandsrichtwert etwa bis zur oberen Grenze des Lohnbands × 1,2, damit Gegenstandsverträge kein Umweg zu höherer Kaufkraft werden. Abweichungen nur als `audit` vermerkt, keine automatische Begrenzung. Höherwertige Ausnahmen (exceptional, Einzelstücke) nur gesondert begründet (C3).

<a name="d3"></a>

## D3. Tatenbuch und Einmaligkeit (N7, N9)

Ablage, Neutralität und Einmaligkeit nach Fachplan D §9/§12. E4 ergänzt die Kampf- und Dungeontaten aus §B3 mit Schlüsseln der Form `dungeon:<id>:<ebene>:<art>` bzw. `foe:<entität>:<art>`; Kampf-XP des Encounters bleiben getrennt [K]. Tateinträge haben bis zur Entscheidung O-B1 keine Wirkung.

<a name="d4"></a>

## D4. Lern- und Zugangsbelohnungen (R-C, ab D Phase 2)

[Z E-B1-A] optional: Geld × 0,5–0,7 [X], dafür eine gebuchte Lernquelle des Auftraggebers ohne Gebühr, belegte Ortskenntnis (ENT-69) oder ein realer Kontakt (Beziehungsfolge über C, keine Rufpunkte). Datenform [N]: `reward.access = {kind: 'teacher'|'place'|'contact', ref, from}`, bei Veröffentlichung im Vertrag gebucht wie `reward.item`, beim vollen Abschluss eingelöst. Keine frei erfundenen mechanischen Belohnungen.

<a name="d5"></a>

## D5. Schnittstelle zu Forschung/Fachplan C

Begleiterentwicklung (E7) folgt den sozialen Regeln C3/C4/C11/C12 und Fachplan C: Das gebuchte Anliegen (`fact {s, p: "agenda", o}`, etwa Ausbildung oder Ausrüstung) ist der natürliche Auslöser für E7a/b; Fachplan C hält ausdrücklich fest, dass eigene Käufe und Lernen mechanisch Forschung E bleiben (ENT-108). Autonomie und Einwilligung bleiben; Partyanteile und Claims (.277 K1.1) sind die Geldquelle. Tateinträge eines Begleiters werden wie beim PC aufgezeichnet, ohne Wirkung.

<a name="d6"></a>

## D6. Schnittstelle zu Forschung G (G1–G13 bestätigt)

| G-Idee | Bezug zu Fachplan E |
|---|---|
| G-12 neue Dungeons aus Weltankern, obere Bandhälfte nach E-D2 | möglicher Ort oberer Etagen (O-A1-A „eigene neue Dungeons“); Etagenstruktur und Kalibrierung aus Teil A |
| G-10 Gründungsmerkmal, G-15 Bosssignatur | Bosskörperplan und -signatur sind der stärkste Hebel (A5); Signaturen erst mit KAMPF-04 |
| G-13 freiwillige Erschwernis (G10-B) | Tat aus tatsächlicher Leistung auch ohne vorab aktivierte Challenge; `career.deeds` ohne Lootbonus (B3) |
| G-16 Trophäe mit Geschichte, Unikat, Meister, Anfertigung | Wertrahmen aus C3–C5 (Herkunft, Qualitätsgrenze des Handwerkers, Honorar) |
| G1 „weltverankert statt gewürfelt“ | deckungsgleich mit W4 (Einzelstücke mit gebuchter Herkunft), bestehende zufällige Beute unverändert |

**GPT-E-07:** E liefert Wirtschafts- und Mechanikrahmen, G die besonderen Inhalte. Gemeinsame D/G-Ankergrundlage, ein Effektsystem für F/E-Unikatmerkmale (anfangs ein Merkmal, gemeinsame Caps, tatsächliche Ausrüstungspfade), freiwillige Anfertigung ohne Grind, Meister über bestehende Lernregeln und NPC-Zustimmung; lokale Eigenarten und Spezialisten ohne Lager-/Marktsimulation. Keine konkurrierenden Systeme; G11-A Bossbeute zunächst beobachten. G-Fachplan und Produktumfang gesondert beauftragen.

---

# Querschnitt – Abhängigkeiten, Abnahme, Entscheidungen, Belege

<a name="abhaengigkeiten"></a>

## 3. Abhängigkeiten

```
.277 + GPT-Diffreview ─┬─► E1 (W3, N1) ───────────────────────────┐
                       ├─► E2 Kalibrierung (§A6) ─► E2 Content ─────┤
                       │                                            ├─► E0 natürliche Bestätigung ─► E-W2, E-K2, O-B1
D Phase 1 (Fachplan D) ──► E3 (R-A-Werte, W3, Gegenstandsränge) ───┘
D Phase 2 ─────────────► E4 (Taten, Beiträge) ─► spätere Klassenwirkung [N]
natürliche E-Wirtschaft ─► E5 (Tabellen, Sortimente, Dienste; G-Wertrahmen) ─► E6 (D-Freigabe) ─► E8
C-/E-Erfahrung ─► E7 Begleiter
```

| Modul | hängt ab von | blockiert |
|---|---|---|
| E1 | .277-Diffreview, Auftrag | – (unabhängig klein) |
| E2 | .277-Diffreview, Simulator-Erweiterung §A6, bestätigte O-A1/O-A2; bei Weltankern gemeinsame D/G-Grundlage | natürliche Prüfung oberer Etagen |
| E3 | D Phase 1 nach Fachplan D, E1 (W3 für Räumungen) | D Phase 2 |
| E4 | D Phase 2 (N9), E3 | Klassenwirkung (O-B1) |
| E5 | E0 (E-W2), E1; bestätigte G-Richtungen und späterer G-Fachplan (Unikate, Meister, Anfertigung) | E6, G2/G3 |
| E6 | E5, natürliche E-Erfahrung, D-Freigabe | E8 |
| E7 | E0, C-Bewährung | – |

<a name="abnahme"></a>

## 4. Abnahmematrix

| Modul | Offline-Prüfung | Negativ-/Schutzfälle | Natürliche Prüfung |
|---|---|---|---|
| **E1 W3** | Räumungsvertrag: Punktspanne = untere Bossgrenze, über Ds Klemmregel gesetzt; `qtype` aus Profil; Audit bei Boardabweichung; gleiche Etage → gleiche Quest-XP | alte Verträge unverändert; keine Slot-/Gegnerinformation im Board; Revision/Reload gleich | ein Board mit Räumung; Spieler versteht Gefahr ohne Spoiler |
| **E1 N1** | neue E-Abenteurer: Qualitätsverteilung ±5 Punkte der Gewichte über 1.000 Schlüssel | arme/ehemalige E-Personen, bekannte NPCs, `armed`-Fakt, Reload, Partybeitritt, Tod → kein zweiter Satz | E-Begleiter im Partybereich plausibel ausgestattet |
| **E2** | Kalibrierziele A1 auf .277+ für alle Klassen, V und A, mit/ohne Gefolge; Gruppe 3/4; Glimmerdeep F1 unverändert | bestehende Etagen bit-identisch (`spans` fehlt); keine PC-/Gruppenskalierung; Gefolge wandert nie; Clear erst nach allen Mitgliedern | mindestens eine obere F-Etage solo (je Klasse wünschenswert) und in Gruppe; Rasten, Tränke, Tode, Dauer messen |
| **E3** | Räumung: Punktspanne W3 in Ds Klemmregel, `audit` bei Boardabweichung; R-A-Orientierung im Audit; T1-Rechenbeispiele nur für zulässige vorab ausgeschriebene Teilstufen (D2); Prüfungen aus Fachplan D §3.4/§8/§10 gelten | keine Doppelvergütung, keine nachträgliche Teilstufe, Abbruch ≠ Scheitern (N12); Gegenstand ≤ fine im Vertragsrang | ein Vertrag mit Teilstufe natürlich abgerechnet |
| **E4** | Tatschlüssel einmalig in `career.deeds`; Beitragskennzahlen aus Kampflog reproduzierbar | `classQuality()` unverändert (Regression mit/ohne Taten, Fachplan D §12.2); keine Taten aus Zählern/Prosa | Taten erscheinen plausibel im Karrierebestand |
| **E5** | Tabellen vollständig je Rang/Familie/Qualität; D-Profil verweigert ohne Tabelle | gespeicherte Angebote/Preise unverändert; F-Gearpreis kanonisch | E-Käufe, Lehrer, Dienste natürlich genutzt |
| **E6–E8** | eigene Fachpläne | – | ausreichende natürliche E-Erfahrung |

Zusätzlich je Ausbau: neue Kampagne, reguläre Suite, gezielte Hosttests, unabhängiger Diffreview (wie Forschung E §12).

<a name="entscheidungen"></a>

## 5. Bestätigte Nutzerentscheidungen und GPT-Präzisierungen

**Nutzerentscheidung 30.11.2026:** O-A1-A, O-A2-A, O-A3-C, O-A4-A, O-A6-C, O-A7-A, O-A5-A, O-D1-A, O-D2-A; O-B1 bleibt offen, O-W1 wird weiter beobachtet. GPT-E-01–07 bestätigt. E-D1–E-B3 und G1–G13 gelten weiter. Keine zusätzliche Produktimplementierung aus E. Alle bisherigen Simulationen und Zahlen bleiben als historische experimentelle Belege erhalten.

### O-A1-A – Obere Etagen zunächst in neuen eigenständigen Dungeons

Erste Einführung in neuen eigenständigen Dungeons, optional später über Weltanker. Bestehende Einstiegsdungeons bleiben mechanisch unverändert (E-D3, G4-B). Tiefere Erweiterungen bestehender Dungeons später gesondert beurteilen; keine Änderung laufender .277-Spielstände. [ENT-162](../ideenregister/REGISTER.md#ent-162).

### O-A2-A – Schwere Körperpläne zunächst als Wächter oder Einzelgegner

Bei ersten solo-geeigneten oberen F/E-Etagen schwere Körperpläne (z. B. Bär) zunächst als Wächter oder Einzelgegner mit vergleichsweise leichterem Boss. Besonders schwere ausgewiesene Gruppeninhalte bleiben spätere Möglichkeit; tatsächliche Körperpläne und Aktionsökonomie statt Level allein kalibrieren. [ENT-163](../ideenregister/REGISTER.md#ent-163).

### O-A3-C – Dungeons mit mehreren realistischen Spielweisen kalibrieren

Entschlossenes und vorsichtiges Profil als Vergleichsband, ergänzt um situationsabhängige klassengerechte Strategien, Zielpriorisierung, Beweglichkeit, Reichweite, defensive Vorbereitung, Ressourcen und Rückzug. GPT-E-01–05: tatsächliche .277+ Eröffnungs-/Initiative-, Ambush-, Mehrbandgruppen-, Haupt-/Nebenaktions- und Heimlichkeitspfade nutzen; individuelle NPC-XP/Level/Attribute statt Kopplung an PC, tatsächliche PP-Berechtigung/Affinität über Produktfunktionen; künstliche L29-Simulationsgrenze ausdrücklich als solche ausweisen; Ergebnisse zu Meisterschaft, Level und Räumquoten neu messen, keine Kampf-/XP-/PP-Änderung. Feste Quoten bleiben Orientierung, keine Freigabewerte. [ENT-164](../ideenregister/REGISTER.md#ent-164).

### O-A4-A – Erste obere Etagen überwiegend mit ein bis zwei Gegnern pro Abschnitt

Für erste obere F/E-Etagen überwiegend 1–2 gleichzeitig kämpfende Gegner je gewöhnlichem Abschnitt, gemischte Teilgruppen mitzählen. Gelegentlich passende größere Begegnung zulässig; systematisch größere Gruppen eher für schwierigere Inhalte. Keine universelle Gegnerquote, keine PC-Skalierung. [ENT-165](../ideenregister/REGISTER.md#ent-165).

### O-A6-C – Kandidatenprofil vor schwierigeren Folgeetagen

F_K/E_K als erste Kalibrierkandidaten, F_H/E_H für tiefere oder anspruchsvollere Inhalte. F_K 7–9/9–10/10–11, F_H 8–10/10–11/11–12, E_K 20–22/22–23/23–24, E_H 22–24/24–25/25–26 (Diener/Wächter/Boss) bleiben experimentelle Ausgangswerte, nicht beschlossene Gegnerlevel. Erst nach produktnaher Offline-Kalibrierung und natürlicher Bewährung weiter freigeben. [ENT-166](../ideenregister/REGISTER.md#ent-166).

### O-A7-A – Gelegentlich zunächst passendes Nahkampfgefolge beim Boss

Erste Kalibrierstufe überwiegend geeignetes Nahkampfgefolge, nicht bei jedem Boss. Fernkämpfer/Schamanen später bewusst nach Ökologie und Schwierigkeit einsetzen; nicht dauerhaft ausschließen. Tatsächliche gleichzeitige Gegnerzahl und gemeinsame Gruppenbindung berücksichtigen. [ENT-167](../ideenregister/REGISTER.md#ent-167).

### O-A5-A – Tränke und defensive Fähigkeiten natürlich beobachten

E0: Kaufmöglichkeiten, tatsächliche Tranknutzung, Defensivskills und Rast in natürlichen Läufen beobachten. Keine Änderung der Aktionsslots, Heilformeln oder Defensivwerte. Schutz von Verbündeten als spätere mögliche qualitative Erweiterung erhalten, nicht für die erste F/E-Etappe freigegeben. [ENT-168](../ideenregister/REGISTER.md#ent-168).

### O-D1-A – Feste Questreferenz W3-a aus unterer Bossgrenze

Bei neu veröffentlichten Räumungsverträgen untere Grenze der festgelegten Boss-Spanne der Etage als Punktspanne, mit fachlich passender fester qtype; nicht die gezogene Bossstufe des Zyklus. Ersatz durch Wächter-/Dienerspanne nur wenn kein Bossprofil existiert. Vorhandene XP-Formel, Vergütungsrichtwerte und bereits gebuchte Verträge unverändert. Kein Spoiler konkreter Gegnerwerte. E1 separat beauftragen. [ENT-169](../ideenregister/REGISTER.md#ent-169).

### O-D2-A – Rangpassende E-NPC-Erstausrüstung mit kalibrierbaren Qualitätsgewichten

10/60/25/5/0 (crude/common/fine/superior/exceptional) als erster kalibrierbarer Ausgangswert für neu materialisierte aktiv kämpfende E-Abenteurer. Etablierte Ausrüstung und glaubwürdige Weltinformationen haben Vorrang; arme, ehemalige und nicht kämpfende Personen nicht pauschal aufwerten, wohlhabende Veteranen mit belegter besserer Ausrüstung möglich. Keine automatische Aufwertung bestehender Begleiter beim Rangaufstieg, kein zweiter Satz bei Rückkehr, kein PC-Scaling. E1 separat beauftragen. [ENT-170](../ideenregister/REGISTER.md#ent-170).

### O-B1-offen – Klassenwirkung neuer Taten bleibt offen

Tatsächlich bedeutsame Taten zunächst einmalig im gemeinsamen D/E/G-Tatenbuch erfassen, keine Klassenwirkung oder Rare-Credit aus bloßer Teilnahme. GPT-E-06: Beiträge nachvollziehbar messen; erlittene Treffer allein beweisen keine Schutzleistung, hypothetische gegnerische Zielwahl zählt nur bei tatsächlich gebuchtem Beleg. Besondere Taten aus realen Leistungen auch ohne vorherige Challenge-Aktivierung (G10-B). Klassenwirkung erst nach längerer natürlicher E-Erfahrung gesondert entscheiden. [ENT-171](../ideenregister/REGISTER.md#ent-171).

### O-W1-beobachten – Einkommensdelle F→E weiter natürlich beobachten

E-W2 bleibt bestätigt: erst tatsächlich gewählte Aufträge, Verkäufe, Kaufkraft und freiwillige Ausgaben nach Beförderung untersuchen. Keine vorsorgliche Änderung von XP, Preisen, Materialwerten oder Löhnen; D+-Tabellen und weitere Ränge nicht freigegeben. [ENT-172](../ideenregister/REGISTER.md#ent-172).

### GPT-Präzisierungen

- **GPT-E-01:** Endgültige Kalibrierung über tatsächliche .277+-Eröffnungs-, Initiative-, Ambush-, Mehrbandgruppen-, Haupt-/Nebenaktions- und Gruppenheimlichkeitspfade; 138 identische Vorproben beweisen die geänderten Pfade nicht.
- **GPT-E-02:** Jeder Begleiter erhält seine tatsächlichen individuellen XP-/Level-/Attribut-/Ressourcenbuchungen. Die alte Simulatorkopplung an das PC-Level ist keine Produktregel.
- **GPT-E-03:** Individuelle PP-Berechtigung, Affinität, getroffene Ziele, offensive/defensive Qualifikation und Progression über vorhandene Produktfunktionen; keine pauschalen 18 PP. P5-Power ist insgesamt ×1,2 gegenüber P1.
- **GPT-E-04:** Vergleich mehrerer vernünftiger situations- und klassengerechter Strategien einschließlich Rückzug, statt Schlussfolgerungen aus nur zwei festen HP-Politiken.
- **GPT-E-05:** L29 ist künstliche Forschungsgrenze, kein nachgewiesenes Produktcap; Rangübergang und Level-/Skilltempo getrennt messen. Keine vorsorgliche XP-Änderung.
- **GPT-E-06:** Nur belegte außergewöhnliche Leistungen als Taten; Trefferanteil allein und hypothetische Zielwahl begründen keine Schutz-/Rettungstat; Klassenwirkung offen.
- **GPT-E-07:** Bestätigte G1–G13 und GPT-G-01–07 in E berücksichtigen: gemeinsame Weltankergrundlage D/G, Unikatmerkmale unter bestehenden Caps für erste F/E-Einführung, freiwillige Anfertigung ohne Grind, besondere Lehrquellen mit NPC-Autonomie, lokale Eigenarten und Spezialisten, gemeinsame Taten aus tatsächlich belegter Leistung. E liefert Wirtschafts- und Mechanikrahmen, G besondere Inhalte; keine konkurrierenden Lern-, Ausrüstungs-, Handwerks- oder Tatensysteme. G- und E-Produktumfang separat freigeben. [ENT-173](../ideenregister/REGISTER.md#ent-173).

**Zusätzliche Abnahme der Kalibrierung:** nachweislich verwendete Produktpfade, individuelle NPC-XP/PP (einschließlich unterschiedlicher Ausgangslevel, Tod/Flucht und fehlender Berechtigung), offensive/defensive Skillqualifikation, tatsächliche Ambush-/Initiativephase, gemeinsam gebundene Mehrbandgruppen, gepaarte Strategieprofile und transparente Grenze bei nicht freigegebenen Rängen. Vorläufige Räumquoten und Wachstumszahlen nicht als endgültige Balance verwenden.

Die Offline-Kalibrierung V2 und Fachplan G liegen vor. E1/E2/E3 und jede weitere Produktänderung benötigen einen späteren ausdrücklichen Auftrag.

### Bestätigte V2-Entscheidungen (30.11.2026)

- **O-V2-1-A+C:** Kein künstlicher Levelcap bei L29, keine XP-Kürzung oder aufgeschobene XP: vorhandene Level-/Machtrangprogression bleibt auch bei L30 erhalten. Keine Freigabe von D-Skills, D-Ausrüstung, D-Aufträgen, D-Dungeons oder weiteren D+-Mechaniken. E2 zunächst mit neuen oberen F-Dungeons; obere E-Dungeons bleiben experimentell und werden erst nach Vorbereitung der anschließenden Progressionsetappe und gesonderter Nutzerfreigabe regulär eingeführt. Untere/mittlere E-Inhalte können getrennt geprüft werden. Machtrang und Gildenrang getrennt. [ENT-187](../ideenregister/REGISTER.md#ent-187).
- **O-V2-2-C:** Keine erzwungene rastlose Abschnittskette als Designregel der ersten neuen Dungeons. Freiwillig ohne Rast erbrachte bedeutsame Leistung im gemeinsamen D/E/G-Tatenbuch erfassen, auch ohne vorherige Erklärung; maßgeblich gesamte Expedition, einschließlich vorübergehender Ausreise. Tatsächliche Gefahren oder glaubwürdige räumliche Umstände können Rast erschweren, nicht eine unsichtbare Sperre. Gezielte rastlose Strecken erst nach natürlichen Belegen und gesonderter Entscheidung; kein Bonus oder Klassenwirkung. [ENT-188](../ideenregister/REGISTER.md#ent-188).
- **O-V2-3-C:** Startbänder je Individuum/Teilgruppe aus Raum, Gegnern und tatsächlicher Annäherung; SHORT für Nahkämpfer und MEDIUM/LONG für Fernkämpfer nur typische Orientierung, keine universelle Regel. Keine automatische Positionierung anhand von PC-Klasse, Level oder Stärke. E2-Content mit festen plausiblen Aufstellungen und echter Ankunft/Annäherung prüfen; R2-06 gemeinsame Gruppe über mehrere Bänder bleibt. [ENT-189](../ideenregister/REGISTER.md#ent-189).
- **O-V2-4-C:** Erste Einführung weiterhin gelegentlich passendes Nahkampfgefolge (O-A7-A); Fernkampfgefolge später bei anspruchsvolleren Varianten abhängig von Dungeon, Bosskörperplan, Gesamtschwierigkeit, Zahl gleichzeitiger Gegner und natürlichen Belegen. Keine universelle Etagen- oder Ranggrenze; passende Goblin-/Schamanenkombination auch im F-Rang später möglich. Keine obligatorischen Gefolgsleute oder PC-Skalierung. [ENT-190](../ideenregister/REGISTER.md#ent-190).
- **GPT-EV2-01:** V2 setzt in startBand v1 gewöhnliche Gegner für Warrior/Rogue auf SHORT und für Mage auf MEDIUM. Das ist eine experimentelle Annäherungsannahme, keine klassenabhängige Weltregel. Bei E2 tatsächliche szenenabhängige Startbänder/Annäherung verwenden; gezielte Vergleiche bei gleicher Ausgangslage zwischen Klassen. Kein erneutes großes Simulationsraster erforderlich. [ENT-191](../ideenregister/REGISTER.md#ent-191).
- **GPT-EV2-02:** V2 companionLevelGain und ppByCompanion summieren die Aufstiege bzw. PP aller Begleiter. Gesamtwerte, individuelle Werte und Mittel je Begleiter getrennt ausweisen, Nenner/Teilnehmer und Umgang mit Gefallenen/Abwesenden transparent machen. Individuelle Produktbuchungen unverändert, keine aus Summen abgeleitete individuelle Wachstumsbehauptung. [ENT-192](../ideenregister/REGISTER.md#ent-192).
- **GPT-EV2-03:** V2 dCross erfasst bislang Kampf-Level-ups, nicht alle Übertritte bei anschließender Quest-XP. Bei E1/E2-Abnahme Übergänge durch Kampf und tatsächliche Vertragsabrechnung getrennt erfassen (F→E und E→D), tatsächliche Questteilnahme, Berechtigung und Teilung über Produktpfad statt vereinfachter Liste handelnder Begleiter. Nach E→D keine Balanceaussage über nicht freigegebene D-Inhalte; kein XP-Eingriff. [ENT-193](../ideenregister/REGISTER.md#ent-193).
- **GPT-EV2-04:** V2 verbindet verschiedene Arten teilweise durch synthetisches entity.updated group; dies ist ein Strukturvorgriff und kein Beweis der E2-Produktintegration. Bei E2 echte Slot-, Gruppen- und Encounterpfade inklusive Level/Typ/Band je Mitglied, Ankerarten, Gefolge, Auflösung, Räumung und Wanderbindung prüfen; wichtigste V2-Kalibrierfälle auf technisch abgenommenem Zielstand wiederholen. Bestehende Einstiegsetagen unverändert; kein weiteres umfassendes Forschungsraster. [ENT-194](../ideenregister/REGISTER.md#ent-194).

Maßgeblich für die spätere Abnahme: [V2-Bericht §16](AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG.md#nutzerentscheidungen), tatsächliche Slot-/Encounter- und Vertragswege statt synthetischer Vorgriffe; keine erneute umfassende Forschung. Keine zusätzliche Produktfreigabe.

<a name="belege-vor-freigabe"></a>

## 6. Erforderliche natürliche Spielbelege vor späteren Freigaben

| Vor … | erforderlicher natürlicher Beleg |
|---|---|
| E2-Einführung über Beispieletagen hinaus | ≥ 1 obere F-Etage solo und ≥ 1 in Gruppe auf .277+; mindestens zwei Klassen solo, Rogue mit Hinterhalt; Rasten, Tränke, Tode, Dauer |
| E-Etagen (E_K) | ≥ 1 natürlicher E-Charakter L25+ (bisher keiner) |
| Entscheidung Tränke/Defensivskills (O-A5) | Trank- und Defensivnutzung in ≥ 3 natürlichen Dungeonläufen mit Kaufmöglichkeit |
| Einkommensdelle (E-W2) | tatsächlich gewählte Aufträge, Verkaufserlöse, Ausgaben nach Beförderung zu Proven |
| Meisterschaftstempo (E-K2) | Skillnutzung/PP bis E, erste natürliche Rank-Evolution |
| Klassenwirkung von Taten (O-B1) | aufgezeichnete Taten (E4) aus mehreren natürlichen Kampagnen |
| E5-Werte, E6/D | natürliche E-Kaufkraft und -Ausgaben; gesonderte D-Freigabe |
| E7 Begleiter | natürliche E-Begleiter mit eigenen Anliegen (C11) |

---

## Anhang · Reproduktion und Dateien

Belegordner [AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT/](AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT/README.md): Simulator (`sim/simplanlib.mjs`), Experimente (`run_grid.mjs` Raster K, `run_plan.mjs` Kandidatenmatrix mit allen Spielerprofilen und Vorprobe), Beispieletagen (`sim/beispieletagen.json`), Auswertung (`sim/analyze_plan.py`), Rohdaten und alle Tabellen (`daten/TABELLEN_FACHPLAN_E.md`).

---

<a name="dungeon-quest-gegenreview-schnittstelle"></a>

## Ergänzung 01.12.2026 – bestätigter Dungeon-/Quest-Gegenreview

[Maßgeblicher Gegenreview und Nutzerentscheidungen](AVERETH_FABLE_REVIEW_DUNGEONS_QUESTS_EREIGNISARCHITEKTUR.md#bestaetigte-nutzerentscheidungen-dungeon-quest-review) · [ENT-344](../ideenregister/REGISTER.md#ent-344)–[ENT-353](../ideenregister/REGISTER.md#ent-353). Die folgenden Anforderungen sind für die spätere Umsetzung dieses Plans verbindliche Präzisierungen, keine zusätzliche Produktfreigabe. Die laufende .280-Arbeit nach Nutzerangabe zuerst an ihrem tatsächlichen Stand abgleichen; keine parallelen Produktwrites, keine Wiederholung bereits behobener Fälle.

**E1/W3-a (R3):** feste Questlevelreferenz der Etage und plausible flexible Vergütung gemäß bisherigen Nutzerentscheidungen; Jagdlohn und tatsächliche Schwierigkeit gesondert prüfen, keine neue harte allgemeine Preis- oder XP-Kappe. DQ1-B erhält gewöhnliche Clear-Verträge über Erneuerung, fremde Räumung liefert keine Spielerleistung.

**Vor E2 / neuen oberen F-/E-Etagen:** B1–B3/B5/R8 sind Bestandsvoraussetzungen. Fester Abschnitt/Slotdefinition und tatsächlich gültige Etageninstanz getrennt. Wiederbegegnung der überlebenden individuellen Gegner am tatsächlichen Ort einschließlich Rückweg und wandernder Minions, HP/Status unverändert; Reset beendet abgelaufene aktive Bindung, kein Kill, Loot, XP oder künstlicher Clear. Die bestehende Regel `resolved`/Credit, Boss-/Guardianrollen, Fremdgruppen, Tor, Siegel und PULSE behalten ihren fachlichen Umfang. Gemischte Gruppen/Gefolge müssen individuelle Auflösungsbedingungen korrekt berücksichtigen; keine pauschale neue Balance oder Resetdauer. E2/V2-Kalibrierung erst auf abgenommenem Lebenszyklus, Kandidatenwerte und bereits bestätigte Dungeondesignentscheidungen bleiben unberührt.

**E4/Taten und besondere Belohnungen (B4/B5/R6):** konkrete Instanz-/Leistungsbelege, Partyarbeit und dauerhaftes Erstmerkmal je Dungeon/Etage/Rolle getrennt von Anzeigehistorie. Keine automatische Klassenwirkung, keine doppelte Erst-/Abenteuerbelohnung. R4 (Beute tatsächlich besiegter Gegner vor verhandeltem Ende) und R9 (zyklusübergreifende Jagd) als Beobachtung, nicht als neue Regel.

**Abnahme:** Gefolge/Mehrfachgegner mit Teilverlust, Flucht, Rückkehr, verzögertem und erzwungenem Reset; keine Doppelbeute oder Scheinsiege, kein neuer Credit durch Ablauf. Erst- und Wiederholungsbelohnung nach Revision/Reload konsistent. V2 nur bei geänderter kalibrierungsrelevanter Mechanik gezielt erneut messen.

---

<a name="wirtschaft-gegenstaende-progression-gegenreview-schnittstelle"></a>

## Ergänzung 01.12.2026 – bestätigter Wirtschafts-, Gegenstands- und Progressionsgegenreview

[Maßgeblicher Gegenreview und Nutzerentscheidungen](AVERETH_FABLE_REVIEW_WIRTSCHAFT_GEGENSTAENDE_PROGRESSION.md#bestaetigte-nutzerentscheidungen-wirtschaft-gegenstaende-progression) · [ENT-354](../ideenregister/REGISTER.md#ent-354)–[ENT-368](../ideenregister/REGISTER.md#ent-368). Die folgenden Schutzfälle und Paketzuordnungen sind bestätigte Planungspräzisierungen, keine zusätzliche Produktfreigabe. Die laufende .280-Arbeit zunächst am tatsächlichen Stand abgleichen; keine parallelen Produktwrites, keine Wiederholung bereits behobener Fälle. Vorherige Dungeon-/Quest-Präzisierungen ENT-344–353 gelten unverändert.

**Vor weiterem Ausbau – kurzfristiges Stabilisierungspaket (Wirtschaftsreview B1–B6/B8/B13/B15/B16/U1/U2/U4/I2):** Bestehende Handels- und Benutzungspfade korrigieren, nicht neue Angebote oder Werte einführen. WP1-B: unabhängig kaufbare Positionen vs. ausdrücklich vereinbartes Gesamtpaket, Auswahl/Menge/Restbestand und Preisgrenze für Freitext, HUD und Vorabzustimmung an einer Buchungsgrenze. Ein echtes Paket bleibt atomar; keine stillen Teilkäufe und keine mehrdeutige Gesamtannahme. Exakt darstellbare Bruchteile/Tausender in cp umrechnen; kein Runden, kein Verlust ausdrücklich gesetzter Grenzen. WP2-A: tatsächlicher freiwilliger Begleiterhandel aus beiden Geldbeständen und konkretem Besitz, kein autonomes Einkaufen; Bargeldgeschenke und bereits verdiente Partyansprüche bleiben unter ihrem bestehenden Autoritätsschutz. Mundane oder körperlich gehaltene Gegenstände nicht allein nach Prosa neu erzeugen. Bedingtes TAKE/USE bindet tatsächlichen Schritt, ID und Menge; Wirkung und Verbrauch gemeinsam, einschließlich legaler Munition pro Besitzer aus beiden Inventarformen. Return Stone gemäß ENT-345; zugängliche Leiche statt fernem Besitzzugriff. B13 positive ganzzahlige Objektmenge. Keine Änderung der Kampf-/XP-Werte oder des Marktmodells. U3/U6 bei engem Zusammenhang mit Handel konsolidieren; keine pauschale Ablaufzeit oder neue Wortlisten. U7 ist bewusst bestehender Systemaktionsschutz, nicht zu entfernen.

**E1 (B7/I1/I3/I5/S3, §B4 und §C1–3):** Vor bzw. zusammen mit rangpassender E-NPC-Erstausrüstung vollständige gemeinsame Profilübertragung des konkreten Stücks (Objekt/Vorlage → Ausrüstung → konkretes Objekt). Rang, Qualität, Werte, Herkunft, Besitzer/Identität und künftige Merkmale bei An-/Ablegen, Tausch, Loot, Kapitulation, Verkauf, Reload/Revision bewahren. Keine Rangableitung aus Trägerlevel, kein automatisches Aufwerten bei Wachstum, keine zweite Erstausrüstung bei Wiederkehr. Tatsächlich besessene F-Stücke eines E-NPC bleiben F. Unterschiedliche F-Werttabellen I1 und Namensalias I5 explizit erfassen; die fachliche Wahl von NPC-Werten ist keine stillschweigende Balanceentscheidung. Bestätigte ENT-107/170 und D+-Sperre unverändert. I3: vorhandene typisierte Gegenstandseigenschaften (equipment:false etc.) und echtes Profil vor bloßem Namenswort; Alltagsgegenstand nicht aufgrund eines Namens als Kampfwaffe aufwerten. Keine neue universelle Inventardatenbank. Voraussetzung für G §5/E5; D-Tabellenabweichung bereits PROG-13, vor D separat.

**Eigenes Lernpaket vor E4/E6 (B9–B12/S8, WP3-B/WP4-A):** B9: tatsächliche `growth.session.parts` nach Tag/Ziel korrekt auswerten, vorhandene Einmaligkeit und Gewichtung, kein neuer Rare-/Klassenautomatismus. B10: ausdrücklich aufgegebenes aktives/bereites Ziel gibt Platz frei; historische Arbeit bleibt, keine automatische Skillgewährung oder doppelte LP-Nutzung. Ein gehaltenes konkret gleichwertiges Handbuch (Technik, Rang, Eigenschaften) oder nachweislich qualifizierter zustimmender Lehrer mit tatsächlicher Ausbildung darf Quellenbindung ersetzen. Bestehende Rang-/Zeit-/LP-/Quellenprüfungen, maximal drei aktive Ziele, Eventchronologie und Revision bleiben. B11: eindeutig gemeintes Fortsetzen des einen Lernziels ausführen, bei echter Mehrdeutigkeit vor Zeitbuchung gezielt klären; gewöhnliche nicht als Lernen gemeinte Tätigkeit bleibt möglich. WP4-A: Attributpunkte im aktiven Kampf nicht verteilen; danach unverändert fünf frei verteilbare Punkte je Level, ohne Auffüllen aktueller Ressourcen. Keine separate kostenlose Kampfaktion. S8 nur dort gemeinsame Hilfsfunktionen, wo konkreter Bedarf besteht.

**E7 / Begleiter:** I2 ist Bestandskorrektur vor E7, kein Anlass, autonome Ausgaben oder Wachstum vorzuziehen. I4 (Signatur bei neu erzeugtem, nicht bei gewachsenem NPC) im eigentlichen Wachstumsauftrag prüfen, nicht ungefragt bei Levelaufstieg Fähigkeiten gewähren. I6 Darstellung tatsächlicher Skillname statt Roh-ID als kleiner UI-Rest. B14 zunächst Gruppenanzeige, nur mechanisch gleichwertige Stapel später tatsächlich zusammenführen; Questbindung, Herkunft und Erlösanteile erhalten. R4 des Dungeonreviews, R9 und natürliches Handels-/E-Spielgefühl weiter beobachten. O-B1 und O-W1 bleiben offen/beobachten; kein neues D+-Go.

**Abnahme:** übernommene Fable-Proben gezielt Rot/Grün am tatsächlichen Ausgangscommit, beide Handelsrichtungen mit Begleiter und zu wenig Geld/Besitz, gekaufte/geschenkte/gefundenen Pfeile im Kampf und außerhalb, Teil- und Paketkauf/Neubepreisung, tatsächliches TAKE/USE und gescheitertes TAKE, F-Waffe bei E-NPC erhalten, Unikat-/Profilrückführung und Revision, Lernzielabbruch/gleichwertige und ungleichwertige Quelle/Weitertrainieren, #assign in/außer Kampf. Keine neue volle Simulationsserie, sofern keine kalibrierungsrelevante Mechanik verändert wird; E-V2-Werte und frühere Nutzerentscheidungen behalten.
