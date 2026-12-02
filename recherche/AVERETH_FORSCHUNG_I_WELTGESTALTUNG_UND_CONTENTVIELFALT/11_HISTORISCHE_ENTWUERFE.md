# Forschung I · Beleg 11 – Historische Weltentwürfe und Designaussagen (Inventar)

[Hauptbericht](../AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md) · [Belegordner](README.md)

**Herkunft und Prüfgrad.** Delegierte, rein lesende Auswertung eines Claude-Unteragenten (30.11.2026) über die historischen Pakete `Avereth_RPG_v1.24_PERFEKTIONIERT/`, `Avereth_RPG_Test_Baseline_v1.23.zip`, die V3-Engine auf `main`, die beiden Chatexporte im Repository-Wurzelverzeichnis, die Monsteranalyse 28.10.2026 und die Ort-/Reise-Analysen vom November 2026. Vom Hauptautor gegengeprüft: die Ersetzung der Altwelt durch Lorebook v0.14 (`avereth-engine/docs/LOREBOOK.md` §„Änderungen v0.13 → v0.14“ am Produktcommit `cd5a9536`, Z. 119–205 und 274–277), der Stadtmengen-Text „now and then folk of other peoples“ (`content/rules.json` .277, Z. 466), `sapient = e.kind !== 'creature'` (`src/v4/envelope.js` Z. 37) und die Negotiator-Bedingung (`src/v4/surrender.js` Z. 7–9). Übrige Angaben sind übernommen, nicht einzeln erneut geprüft.

**Pfadhinweis.** `p277/…` bezeichnet einen lokalen, nur lesenden Checkout des Produktcommits `cd5a9536` (Entwicklungsbranch `experiment/211-openrouter-helper-single-runner`); die Dateien liegen dort unter `avereth-engine/`. Ein entpacktes `zip_baseline_v123/` bezeichnet den Inhalt von `Avereth_RPG_Test_Baseline_v1.23.zip`.

**Ablage seit 02.12.2026 (Repository-Konsolidierung).** Die genannten Pakete `Avereth_RPG_v1.24_PERFEKTIONIERT/`, `Avereth_RPG_Test_Baseline_v1.23.zip` und die beiden Chatexporte liegen unverändert unter [`archiv/ursprung_v1/`](../../archiv/ursprung_v1/README.md). Die damalige V3-Engine auf `main` ist am Commit [`d5707a88`](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/d5707a88ac8ef0fe29cbc9b34376a0b475171f1c/avereth-engine) erreichbar.

**Kein Kanon.** Alles hier ist historischer Entwurf, Befund oder Registerabgleich; nichts davon wird durch diesen Beleg wieder gültig.

---

**Stand:** 30.11.2026 · **Art:** Zuarbeit, reine Lese- und Auswertungsarbeit. Keine Repository-Datei wurde geändert.
**Kanonbasis:** Produkt .277 (`cd5a9536`, Arbeitskopie `p277/`): `avereth-engine/content/lore.json`, `avereth-engine/lorebook/Avereth_World_Lore_v0.14.json`, dazu `02_DESIGN_KANON.md` (Repo-Stand `ca01c709`).
**Registerbasis:** `ideenregister/register.json` (Stand 30.11.2026) und `ideenregister/ZUORDNUNG.md`.

## Kennzeichnung

| Marke | Bedeutung |
|---|---|
| **H·ersetzt** | historischer Entwurf; eine belegte spätere Fassung oder Entscheidung hat ihn ausdrücklich ersetzt |
| **H·entfernt** | historischer Entwurf, ausdrücklich gestrichen oder verworfen |
| **H·überholt** | weicht vom Kanon ab; eine ausdrückliche Ersetzungsentscheidung wurde nicht gefunden, die Abweichung zeigt nur der Textvergleich |
| **H·Spiel** | nur in historischen Testläufen erzählt, nie Kanon |
| **=K** | historisch und heute gleich (nur zur Abgrenzung genannt) |
| **[Abgleich]** | eigene Auswertung; so steht es in keiner Quelle |
| Register „—“ | nicht im Register gefunden |

Kennungen: **HE-nn** = historischer Weltfakt (Teil 1), **DA-nn** = Designaussage (Teil 2), **MA-nn** = Punkt der Monsteranalyse (Teil 3).

---

## 0. Kurzfazit

1. **Die Altwelt hatte acht Großmächte.** Bis Lore v0.8 bzw. Lorebook v0.13 gab es sechs menschliche Königreiche (zusätzlich **Veyrhold**, **Solmere**, **Ilyrion**) und zwei Monsterreiche. Dazu kamen sechs Startstädte (zusätzlich **Redmarch**, **Tidecross**, **Lumenford**) und ein „immense continent surrounded by ocean“ mit Seehandel.
   - Lorebook v0.14 (Build 4.3.0-c.6.6.8) hat das **ausdrücklich ersetzt** und die Aufgaben der entfernten Reiche auf Valedorn und Duskreach verteilt (`p277/avereth-engine/docs/LOREBOOK.md` §„Änderungen v0.13 → v0.14“).
2. **Kanonsplitter wurden früher bereinigt.** Bis Lore v0.6 standen dort „Moonfen Compact“, „ancient S-rank faiths“ (Ilyrion), „Tier-2 human kingdom“ und „Full-Divine Guardian“ (beide Duskreach). Sie wurden mit Lore v0.7 entfernt bzw. umformuliert; die S-Rang-Lore ließ der Nutzer weg.
3. **Dungeons:** Historisch waren es nur „Natural Dungeons“ als Ökosystem bzw. Ressourcenzone, ohne Rang, Ebene, Tor oder Namen. V3 auf main kennt keinen benannten Dungeon. Der aus der Erzählung entstehende Raumgraph (Patch 7) ist durch die lineare Abschnittsfolge ersetzt (.190, Kanon §7).
4. **Monster:**
   - V3 und das Paket v1.24 haben **15** Körperpläne, die Version v1.16 hatte 9.
   - Davor gab es Familientabellen F1/F14/E15/E29 und Datenbanken höherer Ränge.
   - Heute sind es **19** Körperpläne (zusätzlich Skeleton, Ghoul, Slime, Goblin caster).
   - Bewegungsmeter und Monster-Trefferwert sind überholt.
5. **Was es historisch nie gab:** klassische Fantasyvölker, konkrete Geschichte, ein Pantheon, eine Karte und Entfernungen als Enginedaten. Die Altwelt war in diesen Punkten genauso offen wie der heutige Kanon.
6. **Registerabgleich:**
   - Designaussagen zu Ortsgraph, Reise, Siedlungen, Weltankern und Monstern sind weitgehend im Register (WELT-09/13/17/23/24/25, UI-I1, ENT-13/16/24/30, WELT-08, MON-01/05/07).
   - Die historischen **Weltfakten** selbst (Reiche, Städte, Meer, Moonfen) haben **keinen** Registereintrag. Sie sind Kanongeschichte, keine Idee.
7. **Monsteranalyse (28.10.):** Sie enthält acht offene Nutzerentscheidungen (§7) und zehn Abnahmefragen (§10.6); MON-05 führt beide als unbeantwortet. **[Abgleich]** Mehrere davon sind durch A1 (.184) und A2 (.186) de facto beantwortet. Der Rest von MON-05 ist also teilweise überholt (§4.9).

---

## 1. Quellen und Versionskette (Weltbezug)

| Stand | Fundort | Weltinhalt |
|---|---|---|
| Lore v0.2, WI v1.5 (Ausgangsstand von Chat 1) | `Avereth_RPG_v1.24_PERFEKTIONIERT/ANALYSE_UND_AENDERUNGEN.md` §3.1 | Inhalt nicht im Repo; Vorbilder Aethermere, Lyozes, Obsidian Summoner (OurDream); „World-chan-Datei“ nur erwähnt (`JSON Kontext prüfen.json`, Nachr. 1) |
| Lore v0.4 (Paket v1.16, Lore −42 %) | `JSON Kontext prüfen.json` Nachr. 150 | Lore ohne Mechanik; sechs Menschen- und zwei Monsterreiche |
| Lore ≤ v0.6 | ebd. Nachr. 191 (Befund), 199 (Bereinigung) | enthielt Moonfen Compact, „ancient S-rank faiths“, „Tier-2 human kingdom“, „Full-Divine Guardian“ |
| **Lore v0.7** (Zip v1.23) = **Lore v0.8** (Paket v1.24, Welttext byte-identisch) | `Avereth_RPG_Test_Baseline_v1.23.zip` → `RPG_Lore_v0.7.json`; `Avereth_RPG_v1.24_PERFEKTIONIERT/RPG_Lore_v0.7_PERFEKTIONIERT.json` | 19 Einträge: sechs plus zwei Reiche, Gilde, Währung, Natural Dungeons, Tod, Materialkultur mit Schiffen |
| WorldInfo v1.22 (Zip, 67 Einträge) / v1.23 (Paket, 61 Einträge) | `…WorldInfo_4096_v1.22_PERFEKTIONIERT.json` | Lore-Einträge #30–#44, #57–#60 wortgleich mit Lore v0.8; Kernel-Zeile „SETTING BASELINE“. **DEBUG-Variante: keine weltrelevanten Unterschiede** (nur Rechenaudit in uid 1, 2, 55) |
| First Message v0.4 | Zip → `RPG_First_Message_v0.4.txt` | `{{pick::…}}` über sechs Städte; 5 Silver; „Local Common Language: Integrated“; „Mandatory Quest: NONE“ |
| Character Description v2.2 (Dateiname; Inhalt laut Analyse v2.3) | `…Character_Description_v2.2_PERFEKTIONIERT.txt` | Living World, Causality before Convenience, World Indifference, Canon & Invention |
| Megumin-NPC-Patch v1.3 | Zip → `Avereth_Megumin_NPC_Prompt_Patch_v1.3.txt` | Dossier-Veto für nicht-sapiente Kreaturen |
| V3 auf main: `content/lore.json` (Lore v0.8 + Startorte), `content/monsters.json`, Lorebook v0.12 | `avereth-engine/…` (Branch = main) | 14 Orte, 9 Fraktionen/Reiche, 20 Lore-Texte, **keine** Dungeons; 15 Körperpläne; Lorebook 67 Einträge |
| Lorebook v0.13 (Runtime V4) → **v0.14** (Build 4.3.0-c.6.6.8, 50 Einträge) | `p277/avereth-engine/docs/LOREBOOK.md` | Wechsel zur „kleineren Welt“: fünf Großmächte, Spiel über Land, Dungeons als Orte |
| Altwelt als Testdaten | `p277/avereth-engine/tests/legacy_world.json` | „Test data only, not product content“: Redmarch, Tidecross, Lumenford, Ironward, Goldharbor, Sanctum Vale |

Die beiden Chatexporte (`JSON Kontext prüfen.json` = „Chat 1“, 203 Nachrichten, 21.–22.09.2026; `Kontext Migration Zusammenfassung.json` = „Chat 2“, 12 Nachrichten, 22.–23.09.2026) enthalten **keine neuen Weltfakten**. Sie enthalten aber **Designentscheidungen** zur Lore (§3).

---

## 2. Teil 1 – Historische Weltfakten, die im Kanon fehlen oder abweichen

### 2.1 Kontinent, Meer, Entfernungen

| ID | Historischer Entwurf | Quelle | Kanon heute | Status |
|---|---|---|---|---|
| HE-01 | „The known world is dominated by **one immense continent, Avereth, surrounded by ocean**.“ | Lore v0.7/v0.8 #0; Lorebook v0.12 uid 0; main `lore.json` `lore.world_foundations` | „a settled heartland … **with coasts only at its far edges; play is overland**“ | **H·ersetzt** (LOREBOOK.md v0.14: „Weniger See an fünf Stellen“) |
| HE-02 | „Avereth is **immense**. Long travel between cities and kingdoms matters“ | Lorebook v0.12 uid 2 | „large but not endless“; Nachbarorte ein bis wenige Tage zu Fuß, ein Königreich zu durchqueren dauert Wochen | **H·ersetzt** (v0.14 uid 2) |
| HE-03 | Eigener Eintrag „**Beyond the known continent**“: Ozeane, Inseln, ferne Länder möglich; Einführung über Seeleute, Karten, Handelsgüter, Migranten, Ruinen, Expeditionen | Lorebook v0.12 uid 3 | in „Geography and distance“ aufgegangen: nur wenn Alaric sie sucht oder etablierte Ereignisse es plausibel machen | **H·ersetzt** (Zusammenlegung uid 2+3) |
| HE-04 | Geografiegerüst mit **„coast“, „ports“, „islands“** | Lorebook v0.12 uid 2 | „a coast only where established“; „fords, ferries, passes“ | **H·ersetzt** |
| HE-05 | Materialkultur „sailing ships/vessels“; Reisen „by foot, mount, wagon/carriage **and ship** as geography permits“ | Lore v0.8 #18; Lorebook v0.12 uid 9; WI-Kernel | „river boats“; Reisen über Land, Flussboot oder Fähre; „sea voyages exist only where a coast is established“ | **H·ersetzt** |
| HE-06 | Siedlungsgerüst: Zweck „**port**“, Verbindungen „road/river/**port**“ | Lorebook v0.12 uid 36 | „river crossing“; „roads, rivers or passes“ | **H·ersetzt** |
| HE-07 | Reiseszenen ohne „overland by default“ | Lorebook v0.12 uid 48 | „Travel is overland by default … fords and ferries“ | **H·ersetzt** |
| HE-08 | Implizite Großkarte: Westen Caelreth/Verdant Fang, Mitte Valedorn, **Osten Veyrhold** an den Vulkanhochländern des Dominion, **Südküste Solmere**, **süd-zentrale Flusslande Ilyrion**, Südostmarken Duskreach | Lore v0.8 #7–#14 (Positionsangaben) | nur noch Mitte, Westen, Südosten und Osten belegt. **[Abgleich]** Süden und Südküste sind heute unbesetzt bzw. unetabliert | **H·ersetzt** |

### 2.2 Großmächte der Altwelt

| ID | Reich | Historischer Inhalt (Lore v0.8 #9–#11, Lorebook v0.12 uid 53–55) | Status |
|---|---|---|---|
| HE-09 | **Veyrhold** | Ostavereth, Hauptstadt **Ironward**, „top-tier martial kingdom“, **2** öffentliche S-Ränge; seit Jahrhunderten durch gefährliche Grenzen militarisiert, Offizierskorps, Festungsstädte, Monsterjagdtradition; „most openly tense relationship with the Ashen Scale Dominion“, Grenzgefechte ohne S-Rang-Krieg. Flair: Befestigung, Logistik, Veteranenkultur, Grenzwirtschaft | **H·entfernt** (v0.14) |
| HE-10 | **Solmere** | Südküste, Hauptstadt **Goldharbor**, „major kingdom“, **1** S-Rang; „Avereth's largest maritime trade power“: Häfen, Werften, Handelshäuser, Söldnerverträge, **Dungeon-Importe**, Handel zwischen den Reichen; kauft Expertise und High-Rank-Dienste; „one of the human states most comfortable dealing openly with intelligent monster populations“. Flair: Verträge, Schifffahrt, Lagerhäuser, Kredit-/Vertrauensnetze, Seeleute, fremde Waren, Handelsrecht | **H·entfernt** (v0.14) |
| HE-11 | **Ilyrion** | süd-zentrale Flusslande, Hauptstadt **Sanctum Vale**, „major kingdom“, **1** S-Rang; Tempel, Heiler, Seelenriten, Pilgerrouten, religiöse Gelehrsamkeit; „many of Avereth's best-known resurrection specialists“; keine Theokratie; „several ancient faiths associated with historically famous S-rank figures or traditions maintain important sanctuaries“. Flair: Flussreisen, Pilgerverkehr, Archive, Hospitäler, „faith plural … not one unified church“ | **H·entfernt** (v0.14) |
| HE-12 | Machtbilanz | öffentliche S-Ränge historisch: Menschen 9 (3+2+2+1+1+0), Monster 5. Heute: Menschen 5 (3+2+0), Monster 5. Die S-Ränge der entfernten Reiche gingen an keinen Staat über (LOREBOOK.md v0.14). **[Abgleich]** Damit herrscht heute Parität | **H·ersetzt** |
| HE-13 | Fraktionsindex | main `lore.json`: 9 Fraktionen (Gilde + 8 Reiche) | heute 6 | **H·ersetzt** |
| HE-14 | Großmachtkarte als eigener Eintrag („Great-power map“) | Lorebook v0.12 uid 50 | in den konstanten Kern übernommen | **H·ersetzt** |
| HE-15 | Kleinere Mächte: „Additional states, minor polities, **city-states** … **may** exist“ | Lorebook v0.12 uid 50; Lore v0.8 #6 | „Minor lordships, free towns and independent high-rank actors **exist** between them“ | **H·überholt** (Präzisierung v0.14) |

**Umverteilung laut LOREBOOK.md v0.14:**
- **Veyrhold:** an Duskreach Garnisonen, Söldner, Monsterjagd und Festungen; an Valedorn „old military institutions“.
- **Solmere:** an Valedorn Handel, Handelshäuser, Karawanen und Flusshandel; an Duskreach die Söldner. Der Seehandel entfällt.
- **Ilyrion:** an Valedorn Tempel und Heilerorden; Religion sowie Tod und Auferstehung verweisen jetzt auf Valedorn.

### 2.3 Verschiebungen bei den verbleibenden Mächten

| ID | Historisch (Lore v0.8 / Lorebook v0.12) | Heute (lore.json .277 / Lorebook v0.14) | Status |
|---|---|---|---|
| HE-16 | Valedorn: „political center of human diplomacy“, „**wealthy academies**“, „coalitions of **other kingdoms** can still constrain it“ | „political and commercial heart“, breite Verwaltung, Straßen- und Flusshandel, Handelshäuser, **bekannteste Tempel und Heilerorden**, „coalitions and internal rivalries“ | **H·ersetzt** |
| HE-17 | Caelreth: „the continent's most academically arcane human kingdom“; Verhältnis zum Verdant Fang Court ohne Grenzangabe | „magical research and training center“, Skill-Stone-**Handel**, Archive; „**western reaches border the Verdant Fang Court**“ | **H·ersetzt** |
| HE-18 | Duskreach: „hard frontier realm … alliances, Guild contracts, mercenary service, careful diplomacy with stronger neighbors“, **kein** benannter Monsternachbar | Monster in Wald, Moor und Hügel als Alltag; Monstermaterialhandel; „alliances with stronger neighbors (**Valedorn above all**)“; „**eastern marches face the Ashen Scale Dominion**“ | **H·ersetzt** |
| HE-19 | Ashen Scale Dominion: „**Veyrhold's** most dangerous neighbor“ | „Duskreach's most dangerous neighbor“; Lorebook: „western territories border Duskreach“ | **H·ersetzt** |
| HE-20 | Verdant Fang Court | unverändert | **=K** |

### 2.4 Städte, Hauptstädte, Startorte, Ortsseeds

| ID | Historischer Entwurf | Quelle | Status |
|---|---|---|---|
| HE-21 | **Sechs Startstädte**: Alderwatch, Glassmere, **Redmarch** (Veyrhold), **Tidecross** (Solmere), **Lumenford** (Ilyrion), Ashbridge, jeweils „walled city“ | First Message v0.4 (`{{pick::…}}`); main `content/campaign_start.json` `start_locations`; main `lore.json` `locations` | **H·ersetzt**: drei Startstädte (`campaign_start.json` .277; LOREBOOK.md v0.14 Einrichtung Schritt 5, Ortszeile der Begrüßung gekürzt) |
| HE-22 | Hauptstädte **Ironward**, **Goldharbor**, **Sanctum Vale** | Lore v0.8; main `lore.json` | **H·entfernt** |
| HE-23 | Ortsseeds: **Redmarch** (Befestigung, Militärverkehr, Jagdexpertise, Grenzlogistik, „without turning the whole city into a barracks“); **Tidecross** (See-, Fluss- oder Küstenhandel, Docks, „not every Solmere settlement is Goldharbor“); **Lumenford** (Flusslandreisen, Tempel, Heiler, Pilger, „do not assume every local priest knows resurrection“) | Lorebook v0.12 uid 61–63 | **H·entfernt** (v0.14; Seeds Alderwatch, Glassmere, Ashbridge **=K**) |
| HE-24 | Kein benannter Dungeon. Die drei Einstiegsdungeons (Mossback Warrens, Glimmerdeep Grotto, Old Crown Catacombs) fehlen in V3 | main `lore.json` (ohne `dungeons`) | heutiger Kanon stammt aus dem „Patch 7 review“ (.277 `lore.json` `dungeons[].source`) |

### 2.5 Früh entfernte Kanonsplitter (vor Lore v0.7)

| ID | Splitter | Befund | Status |
|---|---|---|---|
| HE-25 | **Moonfen Compact** – Solmere handelt angeblich damit | „existiert nur einmal … weder Eintrag noch Platz in der Machtkarte … unbeabsichtigter halber Canon-Fact“ (Chat 1, Nachr. 191 §11) | **H·entfernt** in Lore v0.7 (Nachr. 199: „Moonfen Compact ist raus“; Lore-Metadaten v0.8: „Undefined Moonfen Compact reference removed“) |
| HE-26 | **„ancient S-rank faiths“** in Ilyrion | „Haben Religionen Rank?“ | **H·ersetzt** durch „ancient faiths associated with historically famous S-rank figures or traditions“, später mit Ilyrion entfernt |
| HE-27 | **„Tier-2 human kingdom“** (Duskreach) | Tier-System existiert sonst nirgends | **H·ersetzt** durch „regional human kingdom“ |
| HE-28 | **„Full-Divine Guardian“** (Duskreach) | kollidiert mit der Basisklasse Guardian | **H·ersetzt** durch „Full-Divine protector“ |
| HE-29 | **S-Rang-Lore** (Hochrang-Designfragen) | Nutzer: „die S-rank sachen lassen wir mal weg“ (Nachr. 192); verbindliche Nutzerentscheidung 10 „Keine Neubewertung von Balance oder High-Rank-Design“ (ANALYSE §3.3) | **H·entfernt/vertagt**; heute PROG-02/PROG-14 |

### 2.6 Religion, Tod, Geschichte, Völker, Kultur

| ID | Historischer Entwurf | Quelle | Heute | Status |
|---|---|---|---|---|
| HE-30 | Religion „especially visibly **in Ilyrion**“ | Lorebook v0.12 uid 6 | „most visibly in the great temples of Valedorn Crown“ | **H·ersetzt** |
| HE-31 | Auferstehungsspezialisten in Ilyrion | Lore v0.8 #11 | „the best known serve Valedorn Crown's great temples“ | **H·ersetzt** |
| HE-32 | Geschichte: „Recorded history is **extremely deep**: civilizations, dynasties, religions **and peoples** have risen and vanished“; Lore v0.8: „species“ | Lorebook v0.12 uid 0; Lore v0.8 #0 | Lorebook: „Its history is deep“ (ohne Aufzählung); `lore.json` behält „species“ | **H·überholt** (Kürzung). Konkrete Ereignisse gab es nie |
| HE-33 | Völker: Nur Menschen (PC „Race: Human“), keine klassischen Fantasyvölker | First Message v0.4; alle Lore-Fassungen | Kanon §8 identisch | **=K**. **[Abgleich]** Wortgrenzensuche nach elf/dwarf/orc/halfling (dt. und engl.) in Lore v0.7/v0.8, Lorebook v0.12/v0.14, Content v1.12, WorldInfo v1.22 und beiden Chatexporten: kein Treffer |
| HE-34 | Kultur-, Rechts-, Mana-, Organisations-, NPC- und Konfliktgerüste | Lorebook v0.12 | wortgleich in v0.14 | **=K** |

### 2.7 Dungeons

| ID | Historischer Entwurf | Quelle | Heute | Status |
|---|---|---|---|---|
| HE-35 | „Natural Dungeons are persistent **supernatural ecosystems/resource zones** shaped by concentrated mana“; physische Orte, keine Instanzen; Regeln, Layouts und Besitz offen | Lore v0.8 #16; WI #58; Lorebook v0.12 uid 42 | „WORLD — Dungeons“: Rang F–S je Dungeon oder Ebene, Thema und dominante Ökologie, strukturierte Ebenen, Wächter und Bosse, Rückkehr der Monster, Return Stones, Tormanifestation, Besitzer (Häuser, Akademien, Tempel, Gilde) | **H·ersetzt/erweitert** (v0.14 §„Dungeons“) |
| HE-36 | Dungeon-Gerüst mit fünf bzw. sechs Schichten ohne Ebenenlogik | Lorebook v0.12 uid 43 | Ebenen; Weg nach unten „found by reaching it, not through a maze“; „keep an ordinary cave a cave“ | **H·ersetzt** |
| HE-37 | **Raumgraph aus der Erzählung** (Patch 7): „No map is generated: the place is what the story established“; Wege, verborgene Wege, Blocker, Ebene aus Richtung; „zwei betretene Räume einer Stätte machen sie raumweise“ | `recherche/FACHPLAN_B_DUNGEONRAUM_ARCHITEKTUR_2026-11-14.md` §0, §1 | lineare Abschnittsfolge (.190, D1 = B5); keine Raumnavigation außerhalb echter Dungeons (D1b) | **H·ersetzt** (Kanon §7; ENT-30) |

### 2.8 Monster und Körperpläne

| ID | Historischer Entwurf | Quelle | Heute | Status |
|---|---|---|---|---|
| HE-38 | Je Tierfamilie feste Werte **F1, F14, E15, E29**; vorgebaute Skill-, Monster- und Gear-Datenbanken bis B sowie D/C-Evolutionspfade mit Stage-I/II/III-Werten (Beispiel „Sovereign Shot = Base 195, Cost 58 STA, Range 60m“) | Chat 1, Nachr. 147 | ein F1-Anker je Körperplan plus Formeln | **H·entfernt** (Paket v1.16; Nutzer Nachr. 146/148) |
| HE-39 | **9 F1-Anker** (Rat, Wolf, Boar, Deer, Bear, Goblin, Ogre, Armored Beast, Spirit) | Chat 1, Nachr. 150 (v1.16) | 19 | **H·ersetzt** |
| HE-40 | **15 Körperpläne** (zusätzlich Horse, Feline, Serpent, Raptor, Arthropod, Aquatic predator) | Chat 1, Nachr. 167 (v1.18); Content v1.12 #7; WI #25; main `content/monsters.json` | 19: zusätzlich **Skeleton** (c.6.6.24, Livetest 21.10.), **Ghoul**, **Slime**, **Goblin caster** (Patch 8) | **H·überholt** (Untermenge, ergänzt) |
| HE-41 | Bewegung und Reichweite in **Metern** („Move5m“, „Gore 2m“), Monster-Bewegungswert | Chat 1, Nachr. 167 | Reichweitenbänder ENGAGED/SHORT/MEDIUM/LONG, ein Band je Zug | **H·ersetzt** (v1.22; Nutzer Nachr. 196) |
| HE-42 | Monster mit **Trefferwert „Hit“** | Content v1.12 #7; main `monsters.json` `fauna_text` | „a legal attack connects (no Hit roll)“ (.277 `fauna_text`) | **H·überholt** (mechanisch) |
| HE-43 | Hase und Ziege ohne passenden Anker: Hase fiel historisch auf `deer`, das ergab *Hare/Doe/Goat Antler* | main `monsters.json` (Rat-Aliase ohne hare); Monsteranalyse §4.1 | `rat`-Aliase `hare`, `rabbit`; Spezialorgan nur mit Beleg | **H·ersetzt** (A1 .184; MON-01) |
| HE-44 | Nutzeridee: Tiere (Ratten, Wildschweine, Hirsche, Bären) **nur F- und E-Rang**, „alles höher ist dann wieder eins der Monster“ | Chat 1, Nachr. 62 | alle Tiere sind Monster; höhere Ränge sind seltene entwickelte Exemplare | **H·überholt** (Nutzer Nachr. 164, v1.18) |
| HE-45 | Elite- und Boss-Text: „An Elite may gain one explicit defining … Trait“, „A Boss may gain several coherent mechanics“ | Content v1.12 #8; WI #26 | Text in .277 `monsters.json` `elite_boss_text` noch vorhanden, **ohne Engine-Wirkung** | offen: MON-05 (A4 Content-Ehrlichkeit) |

### 2.9 Klassen, Gegenstände, Beute, Währung

| ID | Historischer Entwurf | Quelle | Heute | Status |
|---|---|---|---|---|
| HE-46 | **Fünf Basisklassen** Warrior, Mage, Guardian, Duelist, Ranger; Evolution an jedem Meilenstein mit 2–4 generierten Optionen | Content v1.12 #0/#10; First Message v0.4; Lorebook v0.12 | Ruleset 2: Warrior, Mage, Rogue; nur F→E umgesetzt; Ruleset 1 bleibt für ältere Kampagnen (Lorebook v0.14 uid 13) | **H·ersetzt** (ENT-04) |
| HE-47 | Starter-Kits je Klasse (u. a. Guardian Mace und Schild, Duelist Rapier, Ranger Shortbow mit Köcher und 20 Pfeilen) | Content v1.12 #11 | in .277 `gear.json` als `starter_kits` der Ruleset-1-Klassen erhalten; Rogue-Kit neu | **H·überholt** (Altbestand) |
| HE-48 | Startbesitz: Simple Traveler's Clothes, Small Pouch, **5 Silver** | First Message v0.4; Content #11 | `coin_cp: 50`, unverändert | **=K** |
| HE-49 | Generische Ausrüstung **ohne jede** Material- oder Aussehensangabe („kein boiled leather“) | CD v2.2 „GENERIC GEAR CANON“; Zip-Changelog v1.23 Nr. 7 | Narrator Contract v4: harmlose kosmetische Beschreibung („worn leather“) erlaubt, Herkunft und Wert weiter nicht | **H·überholt** |
| HE-50 | Beute wird **nie automatisch** eingesammelt | Content v1.12 #8; WI #13; Core #20 | Engine-Autoloot nach echtem Sieg (Kanon §4) | **H·ersetzt** (MON-03) |
| HE-51 | Währung 10 Copper = 1 Silver, 10 Silver = 1 Gold, ganze Münzen; Preise kontextabhängig | Lore v0.8 #15 | identisch; neu ist die Registrierungsgebühr von 2 Silver (Lorebook v0.13) | **=K** |

### 2.10 Reste und Spielbelege der Altwelt im heutigen Bestand

- **Testdaten:** `p277/avereth-engine/tests/legacy_world.json` hält die sechs Altstädte und -hauptstädte für Replay-Regressionen. Die Extension kennt sie nicht (LOREBOOK.md v0.14 §„Keine Altwelt-Sonderfälle“).
- **Codekommentare in .277** nennen Altorte als Fallbeispiele, ohne Laufzeitwirkung:
  - `src/v4/domain.js:423, 474`: „Veyrhold › Redmarch …“;
  - `src/content.js:289`;
  - `src/delta.js:87, 305, 345`;
  - `src/host.js:289`;
  - `src/v4/catalog.js:253`;
  - `src/v4/firewall.js:92`: „Lumenford branch“;
  - `content/narrator.json:56`: „a neighbour of Lumenford“.
- **H·Spiel – nur in Testläufen erzählt:**
  - Lumenford-Westtor, Tempel- und Pilgerszene (`avereth-engine/docs/TESTRUN_V4.md`);
  - „Ashbridge Ford“: Der Narrator machte Ashbridge zum Nachbarort von Lumenford, ein dokumentierter Fehler (ebd. Nr. 9; `ABSCHLUSSBERICHT.md:320`);
  - „Blue Ox Tavern cellar (Redmarch, Copperlane)“ (`docs/TESTRUN_V10.md`);
  - „Tidecross south gate“ (ebd.);
  - Tidecross mit Gildenbearbeiterin Vessa und Rattenauftrag „Salty Gull cellar“, Glassmere-Tor mit Wren und ihren Gänsen sowie Weg Richtung Asterhall (`JSON Kontext prüfen.json`, Nachr. 15–110).
- **Generierter Name:** Ein F-Skill **„Ironward Riposte“** entstand im Batch vom 28.10. auf Build .104, also schon in der v0.14-Welt (`testrun_10b/archiv/batch-20261028-022553Z/SOL_COUNTERREVIEW.md:106`). **[Abgleich]** Der Name deckt sich mit der entfernten Hauptstadt; Herkunft unklar (Zufall oder Altkontext).

### 2.11 Unverändert übernommen (nur zur Abgrenzung, alle **=K**)

- Rangbänder F–S, Evolution alle 15 Level, Lebensspannen und soziale Bedeutung der Ränge, S-Rang-Abschreckung.
- Öffentliche S-Ränge der verbliebenen Mächte.
- Gilde: transnational, nur begrenzter Kontakt zu Monsterreichen, keine Staatsgewalt, eine Filiale in jeder menschlichen Stadt und Hauptstadt.
- Mana im Alltag, keine Kultivierungssekten, Domänen ab B.
- Monsterökologie: Fauna ist Monster, Sapienz ist getrennt.
- Ortsseeds Alderwatch, Glassmere, Ashbridge.

---

## 3. Teil 2 – Designaussagen und Ideen mit Registerabgleich

### 3.1 Geografie und Entfernungen

| ID | Aussage | Quelle | Stand | Register |
|---|---|---|---|---|
| DA-01 | **Kausale Geografie:** Landform/Klima → Ressourcen/Gefahren → Bewegung → Siedlung → Politik; plausible Biomübergänge; Wildnis ohne Pflichthaken; Grenzen und Flüsse offen, bis das Spiel sie braucht | Lorebook v0.12 uid 2 → v0.14 uid 2 | **=K** | — |
| DA-02 | **„Avereth ist ein immens großer Kontinent“ reicht dem Modell nicht.** Vorschlag einer Reiseregel: in einer Region Stunden bis Tage, zwischen großen Städten Tage, zwischen Königreichen viele Tage bis Wochen; Schiffe und Straßen verkürzen; nie Sofortteleport | Chat 1, Nachr. 191 §9 | teilweise in v0.14 uid 2 übernommen (ein bis wenige Tage, Wochen); Schiffe entfallen | — (Kanon Lorebook #2) |
| DA-03 | **Keine Kompression** von Städten und Reichen der Erzählung zuliebe | Lore v0.8 #18; v0.12 uid 2/9 | **=K** | — |
| DA-04 | **Kontinentrand:** historisch Kontakt über Seeleute und Expeditionen; heute nur auf Alarics Suche bzw. bei glaubwürdigem Anlass; nie eine neue Übersee-Macht als Erklärung etablierter Geschichte | v0.12 uid 3 → v0.14 uid 2 | **=K** im Kern | — |
| DA-05 | **Gefahr nach Gebiet:** Siedlung/Straße L1, nahe Wildnis F1–3, ferne Wildnis F4–7, Jagdgebiet bis F14, unbekannt F1 | Content v1.12 #7; main `monsters.json` `level_selection` | weiterentwickelt: .277 `monsters.json` `outdoor` (managed L1, wild L1–3, remote L4–7, deep L8–11, perilous L12–14, E-Fenster), Kanon „Gemischte Rangwelt“ | WELT-08 (Besitzstand .261–.263); ENT-05 |
| DA-06 | **Nachbarschaften und Dungeon-Entfernungen** (Mossback ½ Tagesmarsch östlich Ashbridge, Glimmerdeep ein Morgen nördlich Glassmere, Catacombs eine Reitstunde westlich Alderwatch) | .277 `lore.json` | **Kanon neu** (keine Altfassung) | — |
| DA-07 | **Routenbewertung / Gefahrenkarte** (sicher, normal, gefährlich) | Nutzer, PULSE-Designidee User19 | nicht umgesetzt; „braucht kanonische Geografie, Verkehr und Wachen“ | WELT-17 |
| DA-08 | **Regionale Identität** der Gildenaufträge | Katalog 141 | beschlossen, nicht umgesetzt | QUEST-10 |

### 3.2 Reisemodell

| ID | Aussage | Quelle | Stand | Register |
|---|---|---|---|---|
| DA-09 | Reisen zu Fuß, mit Reittier, Wagen (historisch auch Schiff); Teleport nie öffentliches Verkehrsmittel; Fernkommunikation gewöhnlich über Briefe | Lore v0.8 #18; Nutzer Nachr. 192 („die Normalsterblichen nutzen Briefe“) | **=K** ohne Schiff | ENT-16 (Teleport bzw. universelle Schnellreise verworfen) |
| DA-10 | **Reiseetappen mit Eigenwurf** (Patch 5): 35 % der Etappen jenseits einer Siedlung bringen eine konkrete Unterbrechung; ROAD AHEAD als eigener Encounterwurf | .277 `rules.json` `travel.leg_event_pct` (nur noch für alte Kampagnen); `recherche/AI_RPG_RECHERCHE_20261028.md` §3 | **H·ersetzt** durch das eine PULSE-Fenster | ENT-14; WELT-01; WELT-02 |
| DA-11 | **λ-Gefahrenrate je Minute** für Rast, Warten und Reise; sichere Orte λ = 0; Vorsicht senkt λ; Unterbrechungsminute wird mitgezogen | AI_RPG_RECHERCHE §4.1; `patch_plans_10b/FACHPLAN_W5_W6_PULSE.md` Variante B4 | **verworfen** (Nutzer 04.11.); erhalten blieben sichere Unterkunft und Zeitbuchung bis zur Unterbrechung (Paket C) | ENT-13 (`RAIR.4.1`); WELT-03; ENT-62 |
| DA-12 | PULSE-Varianten B1 „Reisegate ausweiten“ und B3 „Die Welt lebt“ als reiner Erzählerhinweis ohne Enginechance | FACHPLAN_W5_W6_PULSE §3 | B2 gewählt (ein Wurf je Zug) | B1: ENT-13; B3: — |
| DA-13 | **Rahmen** Reise, Wildnis, Straße, Innenraum, Dungeon × Tag/Abend/Nacht (`dayPart` 6–19, 19–22, 22–6); der Weg aus der Siedlung zum Dungeon gilt als Reiseabschnitt | `patch_plans_10b/PULSE_W5_W7_TECHNISCHER_UMSETZUNGSPLAN.md` §3; Kanon §8 | umgesetzt | WELT-01; ENT-58 |
| DA-14 | **Reisezeit ohne Entfernungsdaten:** Zeit kommt aus der Erzählung, gedeckelt (120 min lokal, 720 min unbekannter Ort, 10.080 min = 7 Tage Reise); Mindestzeit 15 min in derselben Siedlung, 60 min anderswo; „keine erfundene Distanz“ | .277 `rules.json` `time`; `recherche/ST_UI_HUD_REISEN_ANALYSE_20261129.md` §3.4, §7.1 | Produktbestand; **keine verbindlichen Entfernungen** | — (kein eigener Eintrag; berührt UI-08) |
| DA-15 | **Schnellreise** nur über bekannte sichere Verbindungen, kein Teleport | Katalog 141 (`S141.6.fasttravel`, `141.TRV.09`) | nicht umgesetzt („keine modellfreie Schnellreise“) | UI-08; ENT-16 |
| DA-16 | Reisehalt nur bei Gefahr oder tatsächlichem Hindernis | Forschung B, U1-B | beschlossen | ENT-57; WELT-02 |
| DA-17 | Wetter und Ressourcen als PULSE-Modifikatoren | Katalog | zurückgestellt | WELT-18 |
| DA-18 | Reit- und Begleittiere | Forschung G (G-40) | zurückgestellt | PARTY-08 |

### 3.3 Ortsgraph, Ortswissen, Karten

| ID | Aussage | Quelle | Stand | Register |
|---|---|---|---|---|
| DA-19 | **Struktureller Weltindex** in `lore.json` (Orte und Reiche mit ID, Name, Art, Reich) für Start, Reise, Namensauflösung und Validierung; beschreibende Lore gehört ins Lorebook | main `avereth-engine/docs/LOREBOOK.md` §„Autoritäts-Aufteilung“ | **=K** | — |
| DA-20 | **Lore-Bridge:** Name von Reich und Stadt als nicht eingefügter, nur gescannter Prompt (0 Token) | ebd. §„Was die Engine dafür tut“ | **=K** | — |
| DA-21 | **„Der Extractor ist der Kartograf der Welt“:** fünf Ortsmengen, drei Topologieprüfungen, Duplikate | `recherche/ORT_REISE_UMGEBUNG_ARCHITEKTUR_GRUNDANALYSE_2026-11-14.md` §1 | Befund; abgelöst durch das Ortsbuch | WELT-09 |
| DA-22 | **Ortsbuch:** ein Bestand (`state.places`), vier Sichten (existiert, bekannt, beworben, erreichbar), ein Auflöser mit festen Stufen; nie über Siedlungsgrenzen; Siedlung ≠ eigene Stätte; Mehrdeutigkeit führt zu CLARIFY | `recherche/FACHPLAN_A_ORTSBUCH_BEWEGUNGSPLAN_2026-11-14.md` §4.1; GPT-Gegenreview §3.1 („keine ungefilterte Liste aller Weltorte“) | umgesetzt (.190, .264) | WELT-09 |
| DA-23 | **Ortsbaum und Wegenetz trennen:** Der Elternort sagt, wo etwas liegt, eine Verbindung, wie man hinkommt. Eine Reise zwischen zwei bekannten Orten ist ein Weg, Haltepunkte hängen am Weg, eine Spur ergibt einen Unterort. „Verbindungen zu bekannten Orten gibt es nur, wenn die Engine sie kennt“ | `recherche/DISKUSSION_ORT_REISE_ENGINE_ZUERST_20261129.md` §3, §4, GPT Nr. 4 | Prinzip übernommen; .270 (G2/G3) umgesetzt | teilweise WELT-13 („Offline-Prüfung des Ortsgraphen“); als Wegenetzregel — |
| DA-24 | **„Engine bucht zuerst“:** Vorabbuchung der Ankunft, Platzhalter für neue Personen | ebd. §2 | **verworfen** (Nutzer 29.11.; Architektur A bleibt) | ENT-24 (Reaktivierung erst ab ≥ 3 Verlusten je 100 GO); G1 → PLAN-03 |
| DA-25 | **Organische Ortskenntnis:** Standort, Startstadt mit Halle und Reich bekannt; alle anderen Orte bestehen, werden aber erst durch Bericht, Gildenbrett oder Ankunft bekannt | Kanon (E1-B, .277); Narrator Contract v4 „CANON & INVENTION“ | umgesetzt | WELT-23; ENT-69 |
| DA-26 | **Dungeonraum-Varianten B1–B6** (B2 vollständiges Raumnetz: nein; B6 Hauptgang mit Seitenräumen: empfohlen) | FACHPLAN_B §0 | Nutzer wählte D1 = B5 (Spur ohne Graph), keine Seitenkammern oder Schleifen | Kanon §7; ENT-30 (D1a) |
| DA-27 | **Karten:** schematische Welt- und Reisekarte nur bekannter Orte, ohne erfundene Geometrie; Dungeonkarte aus bekannten Abschnitten; räumliche Dungeonkarte (F8 b) | Katalog; UI-Masterplan | Weltkarte vorgeschlagen; Dungeonkarte umgesetzt; F8 b verworfen | UI-I1; UI-06; ENT-25 |
| DA-28 | „Szene als Standard, Ortsknoten nur bei echter Grenze“ | User16-Vorlage | gewünscht | WELT-13 (`RUSER16.B`) |
| DA-29 | Reisepanel „Wege & Ziele“ zeigt nur Bekanntes und Erreichbares; Ankunft bleibt bestätigte Meldung (Kanon §2) | ST_UI_HUD_REISEN_ANALYSE §3 | umgesetzt | UI-08 |

### 3.4 Siedlungen

| ID | Aussage | Quelle | Stand | Register |
|---|---|---|---|---|
| DA-30 | **Siedlungsgerüst:** Zweck, Lage, Wirtschaft (1–3 Erwerbe), Obrigkeit, Druck, Textur, Verbindungen; nur so viel wie die Szene braucht. Historisch „port“, heute „river crossing“ | Lorebook v0.12 uid 36 → v0.14 uid 29 | **=K** (bis auf HE-06) | — |
| DA-31 | **Seed-Regel:** eine lokale Wirtschaftsfunktion und ein lokaler Druck erst, wenn das Spiel sie braucht; keine plotkritischen Institutionen vorbefüllen | Lorebook v0.12 uid 59–64 | **=K** | — |
| DA-32 | **Siedlungsgrößen** Dorf, Stadt, Großstadt mit Belebung je Tageszeit, Zuschauerzahl und Gewerben als Funktion statt fester Ladenliste; erzählte Siedlungen gelten als Dorf | .277 `rules.json` `settlements` (c.6.6.5, Livetest 15.10.2026) | umgesetzt | WELT-13 (Besitzstand „Gewerbe je Siedlungsgröße“) |
| DA-33 | **Nutzeridee Stadtaufbau:** Eingang mit Mauer und fünf feste Distrikte (Markt, Nobel, Gilde …), der Narrator erfindet Aussehen und Art. Claude: größenabhängiges Grundgerüst (Dorf: Platz + 1–2 Stellen; Kleinstadt: Tor, Markt, Gilde, 2–3 Viertel; Stadt: mehrere Tore, 4–6 Viertel; Viertelarten Markt, **Hafen**, Handwerk, Tempel, Arme, Nobel), Unterorte bei Bedarf. GPT: Größe als Rahmen **ohne feste Viertelzahl**, Viertel passend zur Geografie, Stadtgenerator als späteres Paket | DISKUSSION_ORT_REISE §4 und GPT Nr. 5 | gewünscht, nicht umgesetzt. **[Abgleich]** „Hafen“ setzt eine etablierte Küste oder einen Fluss voraus (HE-01/HE-04) | WELT-13 (`RDISK.stadt`; Leitplanke „keine feste Viertelzahl“) |
| DA-34 | **Siedlungseigenart:** feste lokale Identität ab dem ersten Besuch; Katalog per Seed für organische Siedlungen | Forschung/Fachplan G | beschlossen | WELT-25; ENT-155; ENT-185 |
| DA-35 | Markttage, Feste, Händlerzüge; stabile Händlerfahrpläne | Forschung B/G | beschlossen, später | WELT-21; ENT-64; ENT-183 |
| DA-36 | Offene Stadtorte (Markt, Tor, Brücke, Hafen, Stadtrand) sind Außenbereich, keine sichere Unterkunft | Forschung B U7-B; Fachplan B D5-A/D1-A | beschlossen | WELT-03; ENT-63; ENT-133; ENT-129 |
| DA-37 | **Ankunft:** am öffentlichen Straßenrand vor der Stadt, ohne Zeugen, nicht auf Privatgrund | Nutzer, Chat 1 Nachr. 26; First Message v0.4 | **=K** (`campaign_start.json`) | — |
| DA-38 | E-Einstiege je Startstadt | Claude .261 | zur Entscheidung, „Kanonorte offen“ | PROG-09 |

### 3.5 Kulturen, Religion, Geschichte, Legenden

| ID | Aussage | Quelle | Stand | Register |
|---|---|---|---|---|
| DA-39 | **Kultur aus Lebensbedingungen** statt dekorativer Klischees; ein Reich ist keine Monokultur; Namen gewinnen regionale Konsistenz | Lorebook v0.12 uid 5 = v0.14 uid 4 | **=K** | — |
| DA-40 | **Religion:** kein verbindliches Pantheon; Glaubensbehauptungen sind keine Weltwahrheit; lokale Glaubensform aus Wert, Praxis, Institution, Rolle und internem Streit. Historisch zusätzlich (Ilyrion) „faith plural … not one unified church“ | v0.12 uid 6, 55 → v0.14 uid 5 | Kern **=K**, Ilyrion-Flair **H·entfernt** | — |
| DA-41 | **Geschichte in Schichten:** Ursache → Überrest → wer sich heute kümmert; keine universelle Vorläuferzivilisation; Regionen mit eigener Geschichte, unterschiedlich erinnert | v0.12 uid 4 = v0.14 uid 3 | **=K** | — |
| DA-42 | **Legenden:** wenige feste Legendenanker je Reich mit Überresten, Personen oder Fundstätten; unvollständig, umstritten oder falsch überliefert; Weltwahrheit und Perspektive getrennt | Forschung G (G12-B) | beschlossen, nicht umgesetzt | ENT-159; WELT-24 |
| DA-43 | **Keine klassischen Fantasyvölker** als stillschweigende Voraussetzung; drakonische Linien und Waldgeister bleiben Monsterwelt | `recherche/ANALYSEAUFTRAG_MONSTERDESIGN_20261028.md` §„Verbindlicher Rahmen“; `recherche/MONSTERDESIGN_ANALYSE_20261028.md` §8; Kanon §8 | **=K** | — (nur Kanon) |
| DA-44 | **Wissen hat Herkunft:** Gerüchte sind Behauptungen mit Quelle; seltenes Wissen hat eingeschränkte Herkunft | v0.12 uid 45/49 → v0.14 uid 38 | **=K**; Ausbau beschlossen | WELT-05; ENT-65; ENT-132; ENT-20 |
| DA-45 | **Welt-Invarianten statt Lore-Masse:** „Wir brauchen keine 100k Lore-Datenbank … sechs Königreiche + zwei Monsterreiche + Machtstruktur + Guild + Mana + Dungeonökologie reichen als Makroskelett“. Es fehlten Materialkultur, Reiseregel, Trennung Gilde/Staat und Alltag der domestizierten Fauna; alles danach ergänzt | Chat 1, Nachr. 191 §§8–12; Nutzer Nachr. 192 | umgesetzt (Lore v0.7) | — |
| DA-46 | **„Lore should be slim in mechanical formulas, but not slim in world identity.“** Lore „inhaltlich erhalten, aber stärker triggern und sprachlich verdichten“ | Chat 1, Nachr. 152 bzw. 147 | Grundsatz | — |
| DA-47 | Monsterkulturen | Katalog `04.mem.kulturen` | vorgeschlagen | WELT-08 |
| DA-48 | Fraktions- und NPC-Uhren (etwa 3 je Region, kein Drehbuch) | AI_RPG_RECHERCHE §4.2 | zurückgestellt | WELT-04; ENT-66; ENT-56 |

### 3.6 Monster: Ökologie, Populationen, Sapienz

| ID | Aussage | Quelle | Stand | Register |
|---|---|---|---|---|
| DA-49 | **Alle einheimischen nicht-sapienten Tiere sind mechanisch Monster**; „Tier“ beschreibt Ökologie; Monster heißt nicht feindlich; domestizierte F-Rang-Fauna als Nutz-, Reit- und Haustier | Nutzer, Chat 1 Nachr. 164; v1.18; Lore v0.7 #5 | **=K** (Kanon §8) | — |
| DA-50 | **Sapienz ist von der Monsterklasse getrennt**; manche Monster sprechen, bilden Gesellschaften, beherrschen Gebiete, betreiben Diplomatie | Lore v0.8 #5 | **=K** | WELT-08 |
| DA-51 | **Dossier-Veto für nicht-sapiente Kreaturen:** ein Dossier erst bei etablierter personenhafter Sapienz (bedeutsame Sprache, Diplomatie, soziale Identität) | Zip → `Avereth_Megumin_NPC_Prompt_Patch_v1.3.txt` | Altschicht (Megumin); laut `avereth-engine/docs/WORLDINFO_BEWERTUNG.md` durch NPC-Karten der Engine ersetzt | — |
| DA-52 | **Artgerüst:** Körperplan, Habitat, Nahrung, Verhalten, Druck, 1–2 Anpassungen, Verhältnis zu Menschen | v0.12 uid 40 = v0.14 uid 33 | **=K** | — |
| DA-53 | **Sapiente Gesellschaften:** keine Menschen mit kosmetischen Körpern und nicht automatisch Feinde; Herrschaftsformen aus Artbedürfnissen; Individuen unterschiedlich loyal und temperamentvoll | v0.12 uid 41 = v0.14 uid 34 | **=K** | WELT-08 |
| DA-54 | **Höherrangige Monster:** wenige Regeln, keine Datenbanken (E/D eine Fähigkeit, C/A mehr, B+ Domäne, S außergewöhnlich). Vorschlag Chat 1, Nachr. 191 §4/§5: verbindliches Fähigkeitenschema F…S und Bewegung bzw. Kontrolle statt Zahlenhomogenisierung | Content v1.12 #7 (=K in .277 `fauna_text`); Chat 1, Nachr. 191 | Schema nicht übernommen (Nutzer: S-Rang „weglassen“) | — (verwandt PROG-14, KAMPF-04) |
| DA-55 | **Populationen ohne Simulation;** außergewöhnliche Individuen als feste Populationsbesonderheit | Monsteranalyse Paket C3; Forschung G | Populationen umgesetzt (.132); Individuen beschlossen | WELT-08; MON-07; ENT-150; ENT-186 |
| DA-56 | **Ökosystemsimulation** | Monsteranalyse §3.4 | verworfen | ENT-22; ENT-08; Kanon §10 |
| DA-57 | Solmere als Reich, das offen mit intelligenten Monsterpopulationen umgeht | Lore v0.8 #10 | mit Solmere entfernt (HE-10); allgemeine Regel „keine Artenblöcke“ **=K** | — |

### 3.7 Dungeons

| ID | Aussage | Quelle | Stand | Register |
|---|---|---|---|---|
| DA-58 | Dungeons sind persistente, geteilte Weltorte, keine Instanzen; Stärke folgt Dungeon und Ebene, nicht dem PC-Level | Lore v0.8 #16; Kanon §7 | **=K** | QUEST-11; ENT-05 |
| DA-59 | Kanon v0.14: Rang je Ebene, Thema und dominante Ökologie, Besitzer und Lizenzen, Tormanifestation, Return Stones; „gewöhnliche Höhle bleibt Höhle“ | .277 `lore.json` `lore.dungeons`; Lorebook v0.14 uid 35/36 | **Kanon neu** | QUEST-11 |
| DA-60 | Dungeonvielfalt (Varianten, seltene Ereignisse, Reset-Varianten, Hort) | Katalog 141 | teilweise | QUEST-04; MON-06 (Hort) |
| DA-61 | Neue anspruchsvollere Dungeons bzw. Etagen statt Umbau der Einstiegsdungeons; schwere Körperpläne zunächst als Wächter | Forschung E/G | beschlossen | PROG-11; ENT-100; ENT-101; ENT-151; ENT-162; ENT-163 |
| DA-62 | Fremde Abenteurergruppen (benannte Gesellschaften in Living Dungeons) | Patch 8 (`rules.json` `living.party_names`) | teilweise | WELT-16 |

### 3.8 Weltwissen im Prompt (Lore-Architektur, historische Linie)

- **WorldInfo-Ära (v1.5–v1.23):**
  - Lore-Einträge werden lexikalisch getriggert.
  - „Monster-Eintrag nur bei expliziten Phrasen, nicht bei Tiernamen“ (Nutzerentscheidung v1.20, ANALYSE §3.3 Nr. 7).
  - Lore-Inhalt bleibt erhalten (§3.3 Nr. 8).
- **V3:** Die Lore-Texte liegen in `lore.json`. Der Realm des aktuellen Ortes steht immer im Prompt, die übrigen Texte nur über kuratierte Eigennamen-Phrasen (`WORLDINFO_BEWERTUNG.md` Zeile #30–#44). Danach folgten Lorebook und Bridge (main `docs/LOREBOOK.md`).
- **Chat 2:** „RAG sollte Lore laden, niemals kritische Mechanik“; Reichslore per Schlüsselwort oder RAG, Geschichte per RAG oder Graph (`Kontext Migration Zusammenfassung.json`, Nachr. 9 §2.4). Nicht verfolgt; Vektor-DB als Pflicht ist verworfen (ENT-08).
- **Kanonregel seit v0.12:** „Blank space is intentional … New material becomes persistent canon only once it is established in play.“

---

## 4. Teil 3 – Monsteranalyse (28.10.2026)

### 4.1 Rahmen

`recherche/MONSTERDESIGN_ANALYSE_20261028.md` (Auftrag: `recherche/ANALYSEAUFTRAG_MONSTERDESIGN_20261028.md`):
- Code-Stand .109; „keine Implementierung, keine Freigabe, kein neuer Kanon“.
- Mit GPT-Gegenreview §10, ebenfalls keine Nutzerentscheidung.
- Rahmen:
  - Monster sind weder automatisch feindlich noch unsapient;
  - keine neuen Fantasyvölker;
  - keine Temperamentmaschine, keine zweite Wahrheitsquelle, keine Ökosimulation;
  - 19 heterogene Kampfanker als Fundament.

### 4.2 Pakete (Kurzfassung)

| Paket | Inhalt | Heute | Register |
|---|---|---|---|
| **A „Glaubwürdige Körper“** (Prio 1) | A1 Spezialorgane nur mit Beleg, Hase → `rat`; A2 Waffenbeute nur bei gezeigter Bewaffnung; A3 Artkonsistenz je Kampagne; A4 Content-Ehrlichkeit (Elite/Boss-Text) | A1 (.184) und A2-1–3 (.186) umgesetzt; A3, A4 offen | MON-01; MON-05 |
| **C „Sapienz, Lage, Populationen“** (Prio 2) | C1 optionales `sapient` mit Beleg (Sprache, Werkzeug, Organisation), Ankerwerte statt Menschenvorlage; C2 Lageanlässe statt Moralzahl; C3 Populationen auch in Wildnis und Höhlen (Gruppengröße, Aktivität); C4 sapiente Anführer über NPC-Gedächtnis | Populationen teilweise; C1, C2, C4 offen (Kreaturen im Kampf stets `sapient:false`) | WELT-08 |
| **B „Ausführbare Signaturen und Bosse“** (Prio 3) | B1 Baukasten: Gift/Blutung, angekündigter aufgeladener Angriff, eine Resistenz oder Schwäche (PF2-Budget), Flug als Positionsregel, Rudeltaktik (normal 0, Elite ≤ 1, Boss ≤ 2–3); B2 Beute und Kampf aus derselben Evidenz (von GPT als „zu stark“ korrigiert); B3 Bosse als Ablauf mit 1–2 Phasenereignissen ohne Zusatzaktionen; B4 Gefahrenerkennung über Wissen | offen; Gate „nach Main/Minor und F→E“ seit .208/.263 erfüllt | KAMPF-04 |

### 4.3 Pfade M-A … M-F

| Pfad | Kern | Urteil der Analyse | Heute | Register |
|---|---|---|---|---|
| **M-A** (Archiv) | großes Bestiarium als Inhaltsdatenbank | abzulehnen (Reskin genügt) | verworfen | ENT-22 (`HIS:EV-30`); Abgrenzung UI-I4 (Bestiarium als Spielerwissen) |
| **M-B** (Archiv) | weniger Anker | abzulehnen (verschärft Beutefehler) | nicht verfolgt | — (nur in der Analyse) |
| **M-C** (Archiv) | schlanker Hybrid: wenige optionale Eigenschaften an konkreten Verbrauchern | „richtige Langfristrichtung“, nur feldweise | zerlegt in C und B | WELT-08; KAMPF-04 |
| **M-D** (Archiv) | Minimalfix: Spezialbeute nur mit Beleg, Aliasfehler | „richtig, aber zu eng“ | in A1 aufgegangen | MON-01 |
| **M-D+** | M-D plus Waffenbeute nur bei Bewaffnung, Horn, Artkonsistenz per Abfrage, Content angleichen | empfohlener erster Schritt (= Paket A) | A1/A2 umgesetzt, A3/A4 offen | MON-01; MON-05 |
| **M-E** | **Artkarte** als Event `species.established` (Anker, Körperteile, `sapient`, Signaturen artweit) | „ernsthafte Alternative“, erst bei artweiten Signaturen | offen; im A1/A2-Fachplan als **A1-γ „NO-GO“** (`patch_plans_10b/FACHPLAN_MONSTER_ANATOMIE_LOOT_A1_A2.md` §7) | MON-05 (`RMON.ME`) |
| **M-F** | LLM-Statblock je Art | abzulehnen (zweite Wahrheit, Balance je Art) | verworfen | ENT-22 |

### 4.4 Stufen von Intelligenz und Sapienz

Die Analyse definiert **keine** Skala. Die folgende Stufung ist eine Lesehilfe aus ihren Fallbeispielen, aus der Lore und aus dem .277-Code **[Abgleich]**.

| Stufe | Beschreibung | Belege | Mechanik heute |
|---|---|---|---|
| S0 nicht-sapiente Fauna | Ungeziefer, Herde, Raubtier, Nutztier; Neigung statt Skript | Lore #5; Analyse §4.1; NPC-Patch-Veto | Kreatur, `sapient:false`; scheue Herden als Hintergrundfauna (`threat:false`) |
| S1 sozial komplex, nicht sapient | Familienrudel (Mech 1999), junger Wyrm als Raubtier | Analyse §4.2, §4.4 | wie S0; Lageanlässe (C2) nur vorgeschlagen |
| S2 sapient mit Beleg | spricht, nutzt Werkzeug, ist organisiert; handelt, verhandelt, ergibt sich (Goblin als Standardfall, Schamane, Waldgeist) | Analyse §4.3, §4.5, C1 | **Lücke:** Kreatur im Kampf `sapient:false`; als `person.new` menschliche Vorlage (Analyse §2). Vorschlag C1: Ankerwerte plus `sapient` |
| S3 sapientes Individuum / Anführer | Häuptling, Ältere drakonischer Linien („sapient und politisch“); Tötung mit Fraktionsfolgen | Analyse §4.4, C4 | NPC-Gedächtnis vorhanden; kein Nemesis |
| S4 sapiente Gesellschaft / Reich | Ashen Scale Dominion, Verdant Fang Court, Monstersiedlungen | Lore v0.14 uid 34, 45, 46 | Lore und Narrator; Gilde mit begrenztem formalem Kontakt |

Die Sapienz kann **innerhalb einer Linie** mit Alter oder Rang wechseln: Ältere drakonische Wesen sind sapient, ein junger Wyrm ist ein Raubtier (§4.4).

**Querliegende Dimensionen** (GPT §10.3): Sapienz, Sprachfähigkeit, Ausbildung, Verhandlungsmöglichkeit, Feindseligkeit und Moral sind getrennt. Aus Intelligenz folgt weder ein Klassen-NPC-Blatt noch ein Temperament.

**Pflicht-Negativfälle:**
- gewöhnliches Wildschwein;
- magisch imitierte Stimme;
- bloßer Werkzeugfund.

**Code .277:**
- `src/v4/envelope.js:37`: `sapient = kind !== 'creature'`, also Personen sapient und Kreaturen nicht.
- `src/combat.js:88`: Kreaturen sind fest `sapient:false`.
- `src/party_line.js:61`: Instinktive Nahkampftiere bevorzugen Nahkontakt (.267).

### 4.5 Temperament

- **Anker** (main und .277 `monsters.json`):

  | Temperament | Körperpläne |
  |---|---|
  | `skittish` | rat, deer, horse, raptor |
  | `aggressive` | wolf, boar, bear, feline, arthropod, aquatic, ogre, spirit |
  | `defensive` | serpent, armored_beast |
  | `cautious` | goblin |
  | keins | die vier neuen .277-Anker |

- **Code .277:**
  - Temperament ist eine Neigung, kein Befehl (`src/combat.js:949`; Prototype C 4.3.0-c.4 in `src/v4/envelope.js:64`).
  - Standard ist `cautious` für sapiente, `aggressive` für nicht-sapiente Wesen (`src/policy.js:13`).
  - Auf dem C-Pfad ist das Temperament `null` (`src/combat.js:930`).
- **Analyse:** Kein festes Temperament als Skript (Kanon). Eine Moralzahl je Art wäre ein „verkapptes Temperament“, deshalb Lageanlässe bei Ereignissen (erste Verluste, halbe Gruppe, gefallener Anführer, bedrohte Brut, freier Fluchtweg). Gebucht wird nur ein erzählter Intent.
- **Register:**
  - ENT-28: globale Temperamentmaschine und Fluchtloops verworfen (Kanon);
  - ENT-22: Moral- und Temperamentzahl verworfen;
  - KAMPF-09: „Tier- vs. Intelligenzverhalten“ und einfache Monstertaktik offen;
  - WELT-08 (Besitzstand): Temperament und Kapitulation intelligenter NPC-Gegner.

### 4.6 Acht offene Nutzerentscheidungen (§7) – Stand

MON-05 führt alle acht als offen. Die Spalte „Heute“ ist **[Abgleich]**.

| Nr. | Frage | Empfehlung der Analyse | Heute |
|---|---|---|---|
| MA-01 | Unbekannte Anatomie | Grundertrag ja, Spezialbeute nein | **de facto entschieden:** Kanon §4 (.184): „Ohne passendes Wort gibt es nur den Grundertrag des Körperplans“ |
| MA-02 | Hase und Kleintiere | nächstkleinerer Anker `rat` | **umgesetzt:** `rat`-Aliase `hare`, `rabbit` (.277; A1-α) |
| MA-03 | Sapiente Monster | Ankerwerte plus `sapient` | offen (WELT-08) |
| MA-04 | Lageanlässe | reiner Narratorhinweis | offen (WELT-08) |
| MA-05 | Bosse | Phasenereignisse im eigenen Zug, keine Zusatzaktionen | offen (KAMPF-04) |
| MA-06 | Paket B früher? | Gift und Atem nach Main/Minor oder nach F→E | offen; beide Gates erfüllt (KAMPF-04) |
| MA-07 | Gefahrenanzeige | Rang im HUD oder nur Wissen/Erzählung | **teilweise:** .263-Gefahrenzeile mit Populationsspanne (Kanon §5 „Gefahrenanzeige“; UI-26); individueller Rang nicht |
| MA-08 | M-E Artkarte | offenhalten | offen (MON-05); im A1/A2-Fachplan NO-GO |

### 4.7 Zehn Abnahmefragen (GPT §10.6) – Stand

Auch hier ist die Spalte „Heute“ **[Abgleich]**.

| Nr. | Frage | Heute |
|---|---|---|
| MA-09 | Typische Loadouts: Welche Rollen, wann festgelegt? | **beantwortet** (.186, Kanon §4): einmal beim Festlegen des Profils; gezeigte Waffe, sonst Standard des Körperplans. .277: Goblin-Loadout Messer w6, Speer w3, keine w1 |
| MA-10 | Wie wird die Rolle erkannt? | **beantwortet:** Erzeugungsbeleg; bei Gruppen nur, wenn für alle gezeigt |
| MA-11 | Was heißt „hat einen Bogen“ mechanisch? | **beantwortet:** „Fokus und Bogen ändern keinen Angriff“; Kreatur-Fernkampf offen (MON-01 `FPMON.D2`) |
| MA-12 | Wann droppt Ausrüstung? | **beantwortet:** nach dem Tod Beute, sofern verwertbar (Verwertbarkeit Goblin 0,55) |
| MA-13 | Artkonsistenz | offen (A3; MON-05; kein globaler Art→Anker-Lock) |
| MA-14 | Welche Anatomiebelege gelten? | **beantwortet** (.184): Art, Name oder Beschreibung; die eigene Verneinung überstimmt |
| MA-15 | Sapienz: neues Feld nötig? | offen (WELT-08) |
| MA-16 | Population: Gruppe oder Region; Veränderung ohne Simulation? | teilweise (Populationen, Lebensstadium; MON-07 beschlossen); regionale Bestände offen |
| MA-17 | Erste Signatur und Fairness | offen (KAMPF-04) |
| MA-18 | Risiko- und Wirtschaftsvergleich | offen bzw. teilweise (Bossloot und Wirtschaft separat) |

### 4.8 Verworfenes

- **ENT-22** (Reviewer Monsteranalyse; Kanon für Temperamentloops):
  - großes Arten-Bestiarium als Inhaltsdatenbank (M-A);
  - LLM-Statblock je Art (M-F);
  - Ökosimulation;
  - Moral- bzw. Temperamentzahl;
  - Lootbox-Mechanik (aus dem Bossloot-Kontext: keine Öffnungsaktion);
  - Nemesis.

  Grund: „Ankermodell genügt.“ UI-I4 ist eine Spieleransicht, keine Artendatenbank.
- **In der Analyse zusätzlich abgelehnt** (kein eigener Registereintrag):
  - M-B (weniger Anker);
  - Körperteile als Gewebeschichten nach Dwarf Fortress;
  - eigene Speziesdatenbank neben Entitäten und Events;
  - Temperament-, Ernährungs- oder Ökologiefelder ohne Verbraucher;
  - Legendary Actions (Einzelspieler; Main/Minor);
  - Jahreszeiten und Revierkämpfe (höchstens als Erzählanlass);
  - Nemesis-Hierarchie, auch wegen Patent US 10,926,179.
- **A1/A2-Fachplan (§7):** A1-γ (Artkarte) sowie A2-A, A2-C und A2-D NO-GO.
- **Verwandt:** ENT-28 (Temperamentmaschine), ENT-05 (PC-Level-Skalierung), ENT-08 (NPC-Vollsimulation).

### 4.9 Befund zum Registerstand MON-05

MON-05 hält im Feld „rest“ fest: „acht Entscheidungen plus zehn Fragen unbeantwortet“. Nach dem Abgleich in §4.6 und §4.7 gilt:
- **de facto erledigt:** MA-01, MA-02, MA-09–MA-12 und MA-14;
- **teilweise erledigt:** MA-07, MA-16;
- **wirklich offen:** MA-03–MA-06, MA-08, MA-13, MA-15, MA-17, MA-18.

Das Register wurde **nicht** geändert. Der Hinweis ist für die Registerpflege durch den Hauptbericht gedacht.

---

## 5. Nicht im Register gefunden (Sammelliste)

**Historische Weltfakten:**
- sechs Königreiche und die Altwelt-Karte (HE-08–HE-15);
- Veyrhold, Solmere, Ilyrion mit Städten und Seeds (HE-09–HE-11, HE-21–HE-23);
- Meer, Seehandel und „Beyond Avereth“ (HE-01–HE-07);
- Moonfen Compact und die übrigen Kanonsplitter (HE-25–HE-28);
- „ancient faiths associated with S-rank figures“ (HE-11, HE-26);
- Ilyrions religiöses Flair (DA-40);
- Solmeres Monsteroffenheit (DA-57);
- Machtbilanz und S-Rang-Parität (HE-12).

**Designaussagen ohne Registereintrag** (meist Kanon oder Lorebook):
- kausale Geografie (DA-01);
- Reiseregel mit Entfernungsgrößen (DA-02);
- keine Kompression (DA-03);
- Zeitkappenmodell ohne Entfernungsdaten (DA-14);
- PULSE-Variante B3 (DA-12);
- Wegenetz als eigene Regel (DA-23, nur teilweise WELT-13);
- Siedlungsgerüst und Seed-Regel (DA-30, DA-31);
- Ankunft ohne Zeugen (DA-37);
- Kultur-, Religions- und Geschichtsgerüste (DA-39–DA-41);
- keine Fantasyvölker (DA-43);
- Welt-Invarianten und „Lore schlank in Formeln“ (DA-45, DA-46);
- Fauna = Monster (DA-49);
- Dossier-Veto für Nicht-Sapiente (DA-51);
- Artgerüst (DA-52);
- Fähigkeitenschema für höherrangige Monster (DA-54);
- M-B (§4.3);
- die Sapienz-Stufen als solche (§4.4).

---

## 6. Hinweise für den Hauptbericht

1. **Trennlinie:** Alles aus HE-01–HE-32 gehört in die Rubrik **„historischer Entwurf“** ([H]), nicht in Vorschläge. Eine Wiederaufnahme (etwa einer Seemacht oder eines Pilgerreichs) wäre eine neue Nutzerentscheidung. Die Umverteilung ist in `p277/avereth-engine/docs/LOREBOOK.md` §„Änderungen v0.13 → v0.14“ belegt.
2. **Weiße Flecken der Kanonwelt** **[Abgleich]**:
   - Süden und Südküste (früher Solmere und Ilyrion) sind heute unbesetzt.
   - Für Pilger, Archive und Seelenriten trägt nur noch Valedorn die Funktion.
   - Eine Seehandelsmacht fehlt ganz.
   - Für Kartenentwürfe ist offen, ob dort „minor lordships, free towns“ liegen.
3. **Mögliche Spannungen** **[Abgleich]**, nicht historisch, aber prüfenswert:
   - .277 `rules.json` `settlements.crowd.city.day` sagt „now and then **folk of other peoples**“. Das ist mit „keine automatische Einführung klassischer Fantasyvölker“ abzugrenzen (Fremde anderer Reiche oder sapiente Monster?).
   - Die Viertelart „Hafen“ in DA-33 setzt eine etablierte Küste oder einen Fluss voraus.
4. **Altwelt-Lecks:** Testdaten und Codekommentare sind unkritisch. Der generierte Skillname „Ironward Riposte“ (28.10., v0.14-Welt) zeigt, dass Altnamen auftauchen können; Herkunft unklar.
5. **Entfernungen gab es nie als Daten.** Alle historischen und heutigen Aussagen sind qualitativ (Tage/Wochen) oder Zeitkappen. Die einzigen konkreten Lageangaben sind die drei Dungeon-`where`-Texte (.277).

---

## Anhang: Prüfwege (nur Scratchpad)

- **Dumps:**
  - `scripts/wi_dump.py` für SillyTavern-World-Info (Lore v0.7, Content, Core, System, WorldInfo, Debug, Lorebook v0.12/v0.14, Zip-Dateien);
  - `scripts/lore_dump.py` für `lore.json` (main und .277);
  - `scripts/mon_dump.py` für `monsters.json` (main und .277);
  - `scripts/chat_dump.py` für beide Chatexporte.
- **Vergleiche:**
  - `diff` Lore v0.7 ↔ WorldInfo uid 30–44/57–60: wortgleich;
  - Zip ↔ v1.24-Paket: Welttext und Monstertext wortgleich, nur Trigger-Metadaten verschieden;
  - WorldInfo ↔ DEBUG: nur Rechenaudit;
  - main `lore.json` ↔ .277 `lore.json`;
  - Lorebook v0.12 ↔ v0.14 (`scripts/wi_diff.py`).
- **Register:** `scripts/reg_list.py`, `reg_brief.py`, `reg_show.py` über `ideenregister/register.json`; Kennungen zusätzlich über `ideenregister/ZUORDNUNG.md`.
- **Zip:** entpackt nach `zip_baseline_v123/` (eigener Unterordner); Python stets mit `python3 -I`.
