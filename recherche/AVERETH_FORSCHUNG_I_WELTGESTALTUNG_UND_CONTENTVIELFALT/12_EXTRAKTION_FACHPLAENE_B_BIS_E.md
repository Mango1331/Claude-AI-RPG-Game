# Forschung I · Beleg 12 – Weltrelevante Extraktion der Fachpläne B, C, D, E und der E-Kalibrierung V2

[Hauptbericht](../AVERETH_FORSCHUNG_I_WELTGESTALTUNG_UND_CONTENTVIELFALT.md) · [Belegordner](README.md)

**Herkunft und Prüfgrad.** Delegierte, rein lesende Extraktion eines Claude-Unteragenten (30.11.2026); alle neun Dokumente laut Agent vollständig gelesen, dazu `beispieletagen.json` und `floors_v2.json`. Vom Hauptautor stichprobenhaft gegen die Originale geprüft: Kalenderparameter 3C (Fachplan B Z. 460–462), Tabelle der empfohlenen oberen F-Dungeons (V2 Z. 316–328), Beispielnamen Ilsa Fenn, Rell, Maren, Greymane (Fachplan D Z. 262, 698–714). Zeilenangaben „Z.“ beziehen sich auf `main` `ca01c709`. Fachplan G und Forschung G sind hier bewusst nicht extrahiert (vom Hauptautor selbst gelesen).

**Kein Kanon, keine Implementierungsfreigabe.** Die Extraktion gibt die Pläne wieder; Zahlen mit [X] sind experimentelle Werte der Pläne.

**Zeitstand:** Die Extraktion entstand vor der Abnahme von .278. Seit `main` `a5a03aff` ist .278 technisch abgenommen; Fachplan B Paket 1 und C-0 sind im Kanon verbindlich. Die Angabe „nicht abgenommen“ weiter unten gibt den Stand zur Zeit der Extraktion wieder.

---

**Zweck:** Arbeitsgrundlage für „Avereth – Forschung I: Weltgestaltung, Geografie, Kulturen, Ökologie und nachhaltige Content-Vielfalt“. Es handelt sich um eine reine Lese- und Extraktionsarbeit. Keine Repository-Datei wurde geändert. Fachplan G und Forschung G wurden bewusst nicht erneut extrahiert; sie erscheinen nur dort, wo B–E auf sie verweisen.

## Quellen, Kürzel, Marker

| Kürzel | Datei (alle unter `recherche/`) | Zeilen | gelesen |
|---|---|---:|---|
| **FB** | `AVERETH_FACHPLAN_B_WELT_UND_PULSE.md` | 636 | vollständig |
| **NB** | `AVERETH_276_FORSCHUNG_B_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md` | 134 | vollständig |
| **FC** | `AVERETH_FACHPLAN_C_NPC_UND_BEZIEHUNGEN.md` | 827 | vollständig |
| **NC** | `AVERETH_276_FORSCHUNG_C_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md` | 155 | vollständig |
| **FD** | `AVERETH_FACHPLAN_D_ABENTEUER_UND_QUESTARCHITEKTUR.md` | 898 | vollständig |
| **ND** | `AVERETH_276_FORSCHUNG_D_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md` | 165 | vollständig |
| **FE** | `AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT.md` | 734 | vollständig |
| **NE** | `AVERETH_276_FORSCHUNG_E_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md` | 194 | vollständig |
| **V2** | `AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG.md` | 470 | vollständig |
| **BT1** | `AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT/sim/beispieletagen.json` (V1-Prüfetagen) | 178 | vollständig |
| **BT2** | `AVERETH_277_FACHPLAN_E_SIMULATOR_V2_KALIBRIERUNG/sim/floors_v2.json` (V2-Kandidaten) | 354 | vollständig |

Zusätzlich wurden gesichtet: die READMEs der Belegordner B, C, E und V2, die Namen in den B-Proben `u1_passing.json`/`u2_order.json` sowie die Überschriften von `TABELLEN_FACHPLAN_E.md` und `TABELLEN_V2.md`. Die Tabellen enthalten nur Zahlen und keine weiteren Namen.

„Z.“ bezeichnet Zeilennummern im Arbeitsbaum (Branch `claude/compassionate-darwin-xc5bsc`, HEAD `ca01c709`).

**Marker aus den Plänen:**
- FB: [C] Code gelesen · [P] Offline-Probe · [E] Entwurf.
- FE/V2: [K] Kanon/Ist · [Z] bestätigte Zielrichtung · [X] experimentelle Zahl bzw. Beispielwert · [N] nicht freigegebene Mechanik.

**Statusmarker dieser Extraktion:**
- **IMPL** = im Produkt .277 (`cd5a9536`) vorhanden: entweder neu in .277 oder älterer Bestand.
- **.278** = laut V2 Z. 5/53 und Fachplan G Z. 3 in paralleler Entwicklung („B Paket 1 + C-0“), nicht abgenommen und keine Planungsbasis.
- **BEST** = vom Nutzer bestätigt, aber nicht implementiert.
- **OFFEN** = nicht entschieden, zurückgestellt oder nur zu beobachten.

**Grundregel aller vier Pläne:** Kein Plan ist ein Implementierungsauftrag (FB Z. 3, FC Z. 3, FD Z. 3, FE Z. 3, V2 Z. 3). Alle Zahlen in FE/V2 sind experimentell [X] und keine Produktwerte (FE Z. 3, V2 Z. 3, FE Z. 278: „Keine Zahl dieses Abschnitts ist Produktwert.“).

---

## 0. Kernaussagen für Forschung I

1. **Kein Entfernungs- oder Reisezeitmodell.** Keiner der Pläne B–E legt Entfernungen, Reisezeiten je Strecke, ein Wegenetz, Straßenklassen oder eine Karte fest. Für Reisen verbindlich (BEST) ist nur die Chronologie eines Reisezugs:
   - Halt nur bei echter Gefahr oder tatsächlicher Blockade.
   - Harmlose Ereignisse werden am Durchgangspunkt gebucht.
   - Der Überlandteil zum Dungeon würfelt hin und zurück.
   - Auf dem Rückweg gilt: erst der Dungeonweg, dann die Straße.
   - Raumbegriffe sind Reichsstraße, Gebiet (`areaOf`), Elterngebiet, Reich der Gildenhalle und Teilbaum eines Ortes.
   - „Entfernung“ kommt nur negativ vor: Schwierigkeit richtet sich nach „Gebiet, Ökologie und Individuen …, nicht PC-Level, Party oder Entfernung“ (NE Z. 56).
2. **Ortswissen ist organisch (IMPL .277 K3).** Orte durchlaufen `unknown` → `reported` → `visited`. Neue Wege, Orte zu kennen, sind geplant: Gerücht über `reportPlace`, offengelegter Auftragsanker, Bericht an die Gilde. Gildenverträge dürfen neue Ankerorte im Weltbestand anlegen (`place.created`, `known: 'unknown'`, „Elternort im Reich der Halle“; FD Z. 209, 335).
3. **Siedlungsidentität, was geplant ist (alles BEST, nichts IMPL außer Bestand):**
   - offene vs. innere Stadtorte nach Merkmalen (`townExposure`, Merkmal `open`);
   - Zuschauer nur auf tatsächlich belebten Plätzen;
   - Ortsmotive (`pulse.place_motifs`: Furt/Fluss, Wald, Straße bei der Stadt, Dorf, Hafen, Markt, Hügel, Ruine);
   - Spielarten des Stadtlebens;
   - lokale Gerüchte aus öffentlichen Vorgängen (`publicMatters`), Gildenwissen (`localMatters`, Abgabe = Bericht);
   - begrenzter Siedlungskalender 3C (Markttag, Fest, Händlerzug; reine Funktion aus Seed, Siedlung und Tag; Parameter „mit Forschung G“);
   - Sortimente nach Anbieterart und Ortsgröße (village/town/city);
   - Lehrer, Spezialisten und Anfertigung.
   - Ausdrücklich ausgeschlossen sind Hintergrundsimulation, automatische NPCs, Waren, Preise oder Aufträge.
4. **Monsterökologie, verbindliche Leitsätze:**
   - Draußen verweisen Spuren nur auf **etablierte Populationen** des Gebiets („erfundene Arten“ ausgeschlossen; „Stufen bleiben Gebietswerte“; FB Z. 327).
   - Harmlose Lebewesen sind Populationen mit `threat: false` (FB Z. 329).
   - Questkreaturen entstehen nur „im Habitat der Population“ (FD Z. 212).
   - Kreaturen gehören in E2 zu vorhandenen Körperplänen, „ökologisch passend (Schamane bei Goblins, Geist in der Gruft); keine neuen Körperpläne in E2“ (FE Z. 126).
   - Fernkampfgefolge wird „nach Ökologie und Schwierigkeit“ eingesetzt (FE Z. 666, V2 Z. 401).
   - „artgerechte, sinnvoll über Abschnitte verteilte Begegnungen“ (NE Z. 48).
   - Höhere Ränge erscheinen als „seltene Individuen und kleine Gruppen“ (FE Z. 335).
5. **Neue Dungeons, verbindliche Vorgaben (BEST, ENT-162–170, ENT-187–194):**
   - obere Etagen zunächst in **neuen eigenständigen Dungeons**; Einstiegsdungeons bleiben unverändert;
   - schwere Körperpläne (Bär) als **Wächter oder Einzelgegner**, nicht als Boss;
   - **überwiegend 1–2 gleichzeitig kämpfende Gegner** je gewöhnlichem Abschnitt, Teilgruppen mitgezählt;
   - **gelegentlich passendes Nahkampfgefolge** beim Boss; Fernkampfgefolge später;
   - Startbänder aus Raum und tatsächlicher Annäherung;
   - keine erzwungenen rastlosen Ketten;
   - Questreferenz W3-a aus der unteren Bossgrenze;
   - zuerst obere F-Dungeons; obere E-Inhalte zurückgestellt; keine D+-Inhalte.
6. **Empfohlene erste obere F-Dungeons [X]:** Wolfsklamm, Goblinfeste K2 und Gruft K2, je mit drei Ebenen F_K/F_H/F_HH (V2 Z. 318–326). Sie sind ausdrücklich „V2-Prüfkandidaten, keine fertig freigegebenen Produktinhalte“ (FE Z. 295).
7. **Abenteuer (BEST, gestaffelt D1a → D3):** Vertrag v2 mit 1–3 Zielbausteinen auf stabilen Ankern.
   - D1a: REACH, RECOVER.
   - D1b: FIND und verborgene Orte.
   - D2: BRING, HANDOVER, DEFEAT_ONE, Folgeaufträge, Taten.
   - D3: GUARD, LEARN, gewaltfreie Bedingungen, persönliche Vorhaben.
   - Anker sind Weltbestand; Spielerwissen und Begegnung sind getrennt; keine Questmonster und keine Anwesenheit durch Boardlesen.

---

## (a) Geografie und Reise

### a1 Begriffe (FB §2.1, Z. 73–82)

| Begriff | Bedeutung (Wortlaut FB) | Feld (geplant) |
|---|---|---|
| Fenster | „das eine PULSE-Ergebnis des Zugs: offen oder geschlossen, mit grober Art“ | `pulse.rolled` (Bestand) |
| **Halt** | „ein offenes Fenster, das die Reise oder Rast **anhält**: Reise bei echter `danger` oder tatsächlich blockierendem `obstacle`, Rast wie Paket C“ | neu `pulse.rolled.halt`, `auth.pulse.halt` |
| **Unterwegs-Ereignis** | „offenes Reisefenster ohne Halt (`meeting`, `trace`, `strange`)“ | neu `pulse.rolled.passing` |
| Weltbeleg | „worauf ein Ereignis zeigt: Population, Slot, früheres Geschehen, Fund, Atmosphäre“ | neu `pulse.rolled.anchor` (nur Diagnose) |
| Hinweis | „höchstens eine optionale Anknüpfung je Zug (B oder C)“ | neu `auth.hint` |
| Motiv | „kurze Beschreibung eines tatsächlich gebuchten Vorfalls“ | neu `pulse.outcome.motif` |

### a2 Verbindliche Leitregeln (Nutzerentscheidungen B)

- **U1-B** (NB Z. 36, ENT-57): „Gefahr und ein tatsächlich den Weg blockierendes Hindernis halten an; harmlose Begegnungen, Funde und Seltsames werden unterwegs bemerkt. Gewählte Reise läuft ohne zusätzliche Pflichtnachricht bis zum zulässigen Ziel weiter. Kein automatischer Handel, Betreten, Folgen oder Umweg. Die Engine unterscheidet offenes Fenster und angeordneten Halt (auch world.js/roadStop), keine bloße Promptänderung.“
- **U2-B** (NB Z. 44, ENT-58): „Der gewöhnliche Überlandteil würfelt in beiden Richtungen. […] Chronologische Reihenfolge von Weg, D9-Fallen, Ankunft und Dungeonreservierung erhalten; bei Halt keine spätere Etappe, Abgabe oder Zahlung buchen und keine Dungeonreferenz vorzeitig verbrauchen. Kein zweiter PULSE-Wurf, keine neue Eintrittsentscheidung und keine zusätzlichen Pflichtnachrichten. Ersetzt F1-a für einen künftigen Build, nicht den Besitzstand .276.“
- **U3-A** (NB Z. 52, ENT-59): Die Dungeonformel bleibt unverändert („Basis 15 %, relative gedeckelte Serie“), ebenso die Ausschlüsse für DUNGEON AHEAD, die .269-Chance und der Artenschutz.
- **GPT-B-02** (FB Z. 620): „Nur tatsächliche Blockade bzw. echte Gefahr hält an; passierbare Schwierigkeiten nicht. Engine entscheidet vor abhängigen Buchungen.“ Dazu FB Z. 190: „bloßes Wetter oder passierbare Schwierigkeiten sind kein Halt“.
- **D6-A** (FB Z. 611, ENT-134): „Durchgangsort nur bei belegter Unterwegs-Situation, Abschied am Start bleibt dort; belegte Weiterreise ohne künstlichen Pflichtzug, keine erfundene Ankunft. Halt nur bei echter Gefahr oder tatsächlicher Blockade mit neuer Spielerentscheidung, vor späteren Buchungen.“

### a3 Kanonische Chronologie eines Reisezugs (FB §2.3, Z. 94–109; Ziel [E])

| # | Schritt | Ziel (Paket 1) |
|---|---|---|
| 1 | Planreihenfolge, statische Ausschlüsse (`pulseBegin`) | unverändert |
| 2 | erste Exposition beansprucht das Fenster | Rast: Bestand. Reise: `pulseClaimLeg` „am Übergang in den Überlandteil (Hinweg: vor `livingGo`; Rückweg: nach den Fallen des Dungeonwegs; sonst bei Etappenautorisierung)“ |
| 3 | bei **Halt** endet die Reise unterwegs | „nur bei `halt`; Tor, Gebühr, Reservierung, Fallen und alle späteren Schritte entfallen (`NOT DONE — road halted`)“ |
| 4 | Tor, Gebühr, Kapazität (`livingGo` → `gateCheck`) | unverändert, nur ohne Halt |
| 5 | Dungeonreservierung (DUNGEON AHEAD) | unverändert, nur ohne Halt; „schließt das Reisefenster nicht mehr aus“ |
| 6 | Fallen des Weges (D9) in Wegreihenfolge | unverändert; „auf dem Hinweg hinter dem Überlandteil“ |
| 7 | spätere Schritte | zusätzlich gesperrt durch `ctx.pulse.haltedAt` |
| 8 | Antwort bei Unterwegs-Ereignis | „**Durchgangspunkt** vor der ersten lokalen Meldung unterwegs, danach normale Ankunft“ |
| 9 | Ankunft, Fallenfolgen, Slotverbrauch | unverändert |
| 10 | Diagnose `pulse.outcome` | plus `motif` |

Probe [P] (FB Z. 109): Bei „I head into the Old Crown Catacombs“ bucht der Spielerzug schon `dungeon.established` und `dungeon.ahead`. Selbst ein erzwungenes Gefahrenfenster wird danach nicht gewürfelt. „Schritt 2 muss deshalb vor Schritt 5 liegen.“

### a4 Halt (FB §3.1, Z. 186–197; AE-1 Z. 525)

- Formel (Z. 190): `halt = open && (exposure === 'travel' ? dangerOrBlockingObstacle : !!interrupt)`; `passing = open && exposure === 'travel' && !halt`.
- Haltezeile nur bei `halt`. Bei einem Hindernis heißt es ausdrücklich „the way is blocked“ (Z. 191).
- Spätere Schritte nach `ctx.pulse.haltedAt` werden abgelehnt: „NOT DONE — … stopped on the road in step N“ (Z. 193).
- **Neu:** Ankünfte hinter dem Halt sind unzulässig, analog D9 `go.stop`. Heute lässt .181 ein trotzdem gemeldetes `arrive` gewinnen (Z. 194).
- Bei einem Halt entfallen Ankunftskarte und Abschnittsvorschau des Dungeons (Z. 196–197; K-4 Z. 510).
- Abenteuerschnittstelle (FB Z. 479; FD §8.1 Z. 464): Hinter einem PULSE- oder Fallenhalt gibt es keine Übergabe, Abgabe oder Einrastung.

### a5 Durchreise, Unterwegs-Ereignis, Durchgangspunkt (FB §3.1 Z. 175–210; AE-2 Z. 526)

**Befund [P]** (`u1_passing.json`, Z. 175–184): ein offenes `meeting` auf dem Weg zu den Mossback Warrens; ein Händler erzählt unterwegs, danach folgt die Ankunft.

| Extraktionsvariante | heute |
|---|---|
| A Person ohne Ortsangabe, dann `arrive` | Händler und Gerücht landen „in der Gildenhalle (Startort)“ |
| B Person mit Straßenort als Szene | beides „als `scene_context` verworfen“ |
| C `arrive` am Straßenort, Person, `arrive` am Ziel | „korrekt: Händler und Gerücht an der Kreuzung, Alaric am Ziel“ |
| D Person `present: false` | Person ohne Ort, Gerücht in der Gildenhalle |

**Regeln (Ziel):**
- `bookPassingPoint` (Z. 195): „vor der ersten lokalen Meldung, die nicht ausdrücklich am Startort spielt, wird der Durchgangspunkt gebucht (Ortsauflösung wie `stopPlaceFor`, .270 G2: genannter Straßenort, sonst Reichsstraße). Anders als `bookRoadStop` bleibt eine spätere `arrive` am Ziel zulässig. Fehlt ein `arrive`, muss der bestehende Ankunftspfad eine eindeutig erzählte Weiterreise möglichst zuverlässig erfassen; nur bei tatsächlich fehlendem Ankunftsbeleg bleibt Alaric unterwegs. Kein Pflicht-Continue, keine erfundene Ankunft (GPT-B-01)“.
- **Unterwegs-Zeile** (Wortlaut, Z. 202): „THE ROAD — PULSE (the engine's; day): on this leg toward X he notices ONE thing in passing: <Arttext>. It does not stop the journey: carry it on to X in this reply. Tell where on the way it happens. He does not trade, follow, enter or turn aside for it unless he chose that himself; what he makes of it later is his decision.“
- **Schutzfall** (Z. 208): „Ein tatsächlicher Abschied am Startort bleibt dort; nicht allein die Position einer Meldung in der Antwort als Beleg für den Durchgangspunkt verwenden. Bei unklarer Szenenbindung keine erfundene Ortsverlagerung.“
- **Zeit** (Z. 210): „am Durchgangspunkt keine Reisezeit-Untergrenze. Die Untergrenze gilt wie heute bei der Ankunft am Ziel; erzählte Zeit wird nicht doppelt gebucht.“
- Ein Unterwegs-Ereignis ist keine Begegnungsreferenz. Es kann mit der Dungeonbegegnung in derselben Antwort stehen (Z. 231).
- „ein Durchgangspunkt, der selbst Ankerort ist, darf einrasten“ (FB Z. 479).
- „ein Hinweis wird nie von selbst Auftrag“ (FB Z. 480).

### a6 Kombinierte Dungeonreise hin und zurück (FB §3.2, Z. 212–239; AE-3/AE-4 Z. 527–528)

- Gewählt ist Variante **V-a „Früher Etappenanspruch“**. Verworfen sind V-b (Reservierung verschieben; Regressionsrisiko) und V-c (Reservierung bei Halt verwerfen: „verworfenes Muster (ENT-44: buchen und zurücknehmen)“) (Z. 220–224).
- **Hinweg (Stadt → erster Abschnitt):**
  1. `pulseClaimLeg` vor `livingGo`.
  2. Bei Halt wird `livingGo` nicht aufgerufen: keine Etablierung, kein Gate-Angebot, keine Reservierung, keine Fallen; `go.halt = 'road'`.
  3. Ohne Halt läuft `livingGo` wie heute: Tor, Gebühr, Kapazität mit .277 `entryGroup`, DUNGEON AHEAD; danach Fallen in Wegreihenfolge (Z. 226–231).
- **Rückweg (Abschnitt → Stadt):**
  1. „Fallen des bekannten Weges hinaus in Wegreihenfolge (D9, Bestand). Ein fangender Fallenhalt beendet den Weg im Dungeon; es gibt kein Reisefenster“.
  2. Sonst `pulseClaimLeg` für den Überlandteil mit Zählbereich `outdoor`.
  3. Bei Halt: „Stopp an der Straße außerhalb des Tors (Ortsauflösung wie .270 G2, nie im Dungeon)“ (Z. 233–237).
  4. Für die Reiseexposition gilt die PULSE-Firewall außerhalb des Dungeons, innerhalb weiter die Dungeon-Firewall (Z. 236).
- AE-4 (Z. 528): „Chronologie des Weges: erst der Dungeonweg, dann die Straße“.
- Kanonänderung erst nach der Abnahme (Z. 576): „§2 Ausnahme .181 → Halt nur Gefahr/Hindernis plus Unterwegs-Ereignis; §7/§8 F1-a → U2; §8 Rastsicherheit (`street`, `sheltered`, Wache)“.

### a7 Räumliche Bezugsgrößen in den Plänen (Gebiet, Reich, Teilbaum)

| Größe | Regel | Quelle |
|---|---|---|
| **Gebiet** `areaOf` | „Siedlung oder äußerer Wildnisort“; Thread-Kandidaten nur aus dem „gleichen Gebiet …, **nicht Reichsnähe**“ | FB §4.4 Z. 362 |
| Reichsnähe | Im Forschungsprototyp „zu breite Reichsnähe“, deshalb verworfen | NB Z. 28 |
| **Reichsstraße** | Rückfallort für Halt und Durchgangspunkt, wenn kein Straßenort genannt ist | FB Z. 195, 237 |
| Siedlung und „nahe Wege“ | Gerüchtequelle: „Thread mit `at` im Gebiet der Siedlung oder ihrer nahen Wege“ | FB Z. 422 |
| **Reich der Halle** | Neuer Ankerort nur „mit gültigem Elternort im Reich der Halle“ | FD §5.3 Z. 335 |
| **Elterngebiet** | Bei `disclose: 'area'` wird nur der Elternort `reported`; verborgene Ankerorte sieht der Erzähler „nur als HIDDEN, wenn Alaric im Elterngebiet ist“ | FD Z. 209, 375, 411 |
| **Teilbaum** | REACH gilt bei Ankunft am „Ankerort oder dessen Teilbaum“; Suchbereich = „Ankerorte des Vertrags und deren Teilbaum“ (+ belegte Spurenkette ab D1b, O3-B) | FD Z. 230, 216–218 |
| Stadtgrenze | „„erreicht“ an anderem Ort derselben Stadt“ erfüllt REACH nicht (Abnahme R) | FD T06 Z. 778 |
| **Gebietsfenster** `area` | Questlevel „aus der etablierten Gefahrenspanne des Ankergebiets: Populationsspanne am oder über dem Ankerort, Gebietsfenster (`area`) oder bei Dungeons das Etagenprofil“ | FD §5.4 Z. 346 |
| Gefahrenspanne als Tat | „erste Lokalisierung eines verborgenen Ortes in einem Gebiet, dessen belegte Gefahrenspanne über Alarics Level liegt“ | FD §12.3 Z. 634 |
| Entfernung | Schwierigkeit: „Gebiet, Ökologie und Individuen bestimmen Schwierigkeit, nicht PC-Level, Party oder Entfernung“ | NE E-D2-A Z. 56 |
| Reisende Rollen | Wiederbegegnung auf Reisen „nur am Reiseziel oder bei Rollen, die reisen (Fuhrmann, Händler, Abenteurer)“ | FB Z. 369 |

### a8 Ortswissen, bekannte Wege, verborgene Orte

- **IMPL .277 K3/ENT-69** (FB Z. 61; FD Z. 78): „Weltorte sind `known: 'unknown'`, bis ein Bericht, das Board oder die Ankunft sie bekannt macht“.
  - Funktionen: `known.js` `boardPlaceEvents`, `visitEvents`, `reportPlace`; `domain.js` `seedPlaces` organisch.
  - Hinweiskandidaten gibt es „nur aus Orten, die Alaric kennt“.
- **Gerücht über einen Weltort** läuft über `reportPlace` (`unknown` → `reported`) (FB Z. 61, 440).
- **Gildenanker-Orte** (FD §3.2 Z. 209, §6.2 Z. 373–378):
  - `disclose: 'name'` → Ankerort `reported` beim Lesen.
  - `disclose: 'area'` → nur der Elternort `reported`; der Ankerort bleibt `unknown` (Lokalisierung).
  - Die Offenlegung gehört zum Record des Lesens; ein verworfenes Lesen entfernt sie.
- **Reisen zu Ankerorten** „über das normale `go` auf bekannte Orte (.277). Verborgene Orte sind nicht wählbar, Suche und Erkundung im Gebiet schon.“ (FD §7.1 Z. 420)
- **Bericht an die Gilde** (FD §8.5 Z. 519): „Ein von Alaric besuchter, zuvor nur der Gilde unbekannter Ankerort wird als `guild`-Record des Ortes vermerkt. Das ist die Quelle für N10“.
- **Verborgene Durchgänge**:
  - „Suche findet verborgenen Durchgang (vorhanden: hidden links)“ (FD §13.2 Z. 666).
  - Die Suchprüfung `searchFinds`/`features.js` findet heute „verborgene Features und Wege“ und soll um Objektanker erweitert werden (FD Z. 388).
- **Bekannte Wege im Dungeon:** „Fallen des Weges (D9) in Wegreihenfolge“; „Fallen des bekannten Weges hinaus“ (FB Z. 103, 234). Kombinierte Wege „Ebene 1, Abschnitt 4 in die Stadt“ sind ein Zug (FB E5 Z. 492).
- **Treffpunkte:** Das Feld `recall_at` einer NPC-Absicht muss eine „vorhandene Orts-ID“ sein, „sonst kein `plan`“ (FC Z. 324).

### a9 Rast, Lager, Wache in der Wildnis (FB §3.4 Z. 280–310; NB U6-B Z. 76; D2-A/D3-B Z. 593–599)

- **Wache W-b (empfohlen; Z. 292):** Meldet die Antwort eine verborgene oder schleichende Gruppe, prüft „die vorhandene Erkennung des wachen Wächters (PER-basiert, `checkChance` …)“ gegen die Verborgenheit.
  - Erfolg: „rechtzeitige Entdeckung, Vorbereitung und ggf. Wegfall der Verborgenheit; Entfernung nach belegter räumlicher Lage, keine garantierte Mindestdistanz und kein First Strike“.
  - Verworfen: W-a (Garantie) und W-c (Chance senken, durch U6 ausgeschlossen).
- **Wer wacht** (Z. 296–297): ein Begleiter mit Taktik `watch` (follow, lebend) oder Alaric selbst „bei ausdrücklich gewähltem Wachbleiben“. „Gewöhnliches Warten zählt nicht automatisch.“ Wächter verzichten auf Erholung. „Keine Schichten, kein Lagersystem.“ (Z. 301)
- **Geschütztes Lager `sheltered`** (Z. 306–310):
  - Schutzwörter `rules.json pulse.pause.shelter_words`: „overhang, lee, hollow, cave mouth, thicket, lean-to“, oder ein tatsächlich verwendetes Zelt bzw. eine Plane („Besitz allein genügt nicht“).
  - „Natürlicher Schutz muss zur tatsächlichen Lage passen.“
  - Wirkung: abgefangenes Wetter (`obstacle`) „geschieht, **unterbricht aber nicht**“; `danger`/`strange` unterbrechen weiter.
  - „Ein Dach in der Wildnis (`roofed`, Paket C) bleibt Kanon und `safe`.“
- **NB U6-B:** „Geschütztes Lager schützt plausibel vor Wetter, nicht automatisch vor Monstern. Kein Dauerschleichen, zweiter PULSE-Wurf oder komplexes Lagersystem.“
- **Außerhalb der Siedlung:** „Wildnis- und Reiseregeln wie heute“ (FB Z. 276; NB U7-B Z. 84).

### a10 Ortsmotive und landschaftliche Spielarten (FB §4.2 Z. 335–346; BEST, Paket 2)

- `pulse.place_motifs` je Ortsmerkmal „aus Ortsnamen oder Ortsart: Furt/Fluss, Wald, Straße bei der Stadt, Dorf, Hafen, Markt, Hügel, Ruine“ (Z. 342).
- Seltene Spielart (Z. 346): „etwas Bemerkenswertes“ für `trace` und `strange` in Wildnis und Dungeon, „deterministisch etwa 1 von 20 offenen Fenstern. Gemeint ist ein Ort, Wunder oder Zeichen, keine freie Beute (Abgrenzung G, WELT-07).“
- Die Spielarten im Einzelnen stehen unter b7.

### a11 Alle Zeit- und Mengenangaben mit Raum- oder Reisebezug in B–E

| Angabe | Wert / Regel | Quelle |
|---|---|---|
| Reisezeit-Untergrenze | gilt bei Ankunft am Ziel (Bestand); keine am Durchgangspunkt | FB Z. 210 |
| Gerüchte-Mindestalter | `rumor_min_age` Vorschlag 6 Spielstunden | FB Z. 422 |
| Entwicklungsstand | Beispiel „seit 3 Tagen offen; soweit Alaric weiß, unverändert“; Bedarfsbeleg „über einen Spieltag hinweg unerwähnt“ | FB Z. 448, 452 |
| Kalender | Markttag Stadt täglich / Kleinstadt feste Wochentage / Dorf ~10 Tage; Fest 1 je ~30 Tage; Händlerzug alle ~12–20 Tage für 2 Tage | FB Z. 460–462 |
| NPC-Absicht | `window.day` (0 = heute, 1 = morgen …), `part` (morning, midday, afternoon, evening, night); Gewohnheit „most weeks“ | FC Z. 325–326, 482 |
| soziale Spanne | „120 Spielminuten Abwesenheit oder eine zwischenzeitliche Rast/Nacht“; „sechs Stunden“ (nur Orientierung, C-F1-C) | FC Z. 270, 275, 770 |
| gewaltfreie Lösung | Beleg „durch Ortsfakt nach 24 h ohne Rückkehr“ | FD Z. 721 |
| GUARD-Frist | Beispiel „Frist Sonnenaufgang“ | FD Z. 700 |
| Board | 1 Aufruf je Halle/Rang/Tag; Folgeauftrag „nächster Boardtag“ | FD Z. 892, 729 |
| Dungeonzeit (Simulation) | 15 Minuten je Abschnitt; Räumung 3,6–14,2 h (überwiegend Rast); Rast höchstens 8 h | V2 Z. 80, 209; FE Z. 172 |
| Ressourcenreset | „Knoten erschöpft bis Reset“ | FD Z. 692 |

**Feststellung:** Darüber hinaus gibt es in B–E **keine** Angaben zu Entfernungen, Reisedauer je Strecke, Wegegüte, Reisemitteln, Hin- und Rückwegdauer oder Kartenstruktur. Der Rückweg zur Stadt und die Wiederkehr werden in der Simulation nicht modelliert (FE Z. 174; V2 Z. 431–432).

Produktseitige Reiseregeln von .277 stehen in Anhang A (nicht Teil der Pläne).

### a12 Spielbeispiele mit Geografiegehalt (FB §7, Z. 486–499; Planbeispiele)

| # | Situation | Ergebnis |
|---|---|---|
| E1 | „Ich gehe zur Mühle“ (andere Siedlung), offenes `meeting` | „Köhler am Wegrand erzählt von einem Wolfsriss. Durchgangspunkt „Charcoal track“, Köhler und `rumor`-Thread dort, Ankunft an der Mühle in derselben Antwort“ |
| E2 | „zu den Warrens und zahle dort die Gebühr“, offenes `danger` | „Fünf Bewaffnete versperren die Straße. Stopp auf der Duskreach-Straße.“; kein Gate-Angebot, keine Reservierung |
| E3/E4 | „I head into the Catacombs“; geschlossenes bzw. offenes `strange` | „Ein Irrlicht über dem Friedhofsweg. Durchgangspunkt, dann erster Abschnitt mit der reservierten Begegnung“ |
| E5 | Rückweg aus Ebene 1, Abschnitt 4; Falle vermieden; `obstacle` | „Ein Sturzbach hat die Brücke vor dem Tor fortgerissen. Stopp draußen vor dem Tor, nicht im Dungeon“ |
| E6 | Rast am Stadtrand bei Nacht, `trouble` | Sicherheit `street`; Bündel; Rast unterbrochen, kein Diebstahl in dieser Antwort |
| E8 | Lager unter einem Felsüberhang, `obstacle` | `sheltered`: „Der Sturm zieht über den Überhang; die Rast läuft voll“ |
| E10 | Zurück an den Reusen, `trace` | Hinweis auf Thread „Tomas vermisst“: „ein Korb am Ufer. Oder etwas Neues“ |
| E11 | Ashbridge-Straße, `meeting` | Personenkandidat Wirt der Copper Kettle, „NOT YET SHOWN“ |

### a13 Abnahmefälle mit Raumbezug (FB §10, Z. 546–553, 625)

- Ankunft hinter einem Halt wird abgelehnt.
- Variante A der Probe: „Händler nicht mehr in der Gildenhalle“.
- Halt draußen vor dem Tor, nie im Dungeon.
- Zusatzfälle: „Startabschied und belegte Zielankunft“; passierbares vs. blockierendes Hindernis; unbelebter Platz.

---

## (b) Siedlungen

### b1 Klassifikation offener und innerer Stadtorte (FB §3.3, Z. 241–278; NB U7-B Z. 84; D1-A, D5-A Z. 589–607)

**Befund [C/Z/P]** (Z. 243–245):
- `outdoorsInTown` kennt nur die Ortsarten `settlement`/`district`.
- Die Ortsart `site` umfasst Gebäude (Gildenhalle, Gasthaus) **und** offene Plätze (Marktplatz, Tor, Stadtrand).
- „45 von 234 historischen „inside“-Würfen lagen an offenen Orten. Eine Rast am Stadtrand gilt als sichere Unterkunft.“

**Verbraucher** (Z. 249–255):

| Verbraucher | Wirkung |
|---|---|
| `sceneFrame` | Chance 3 → 5 %; Arten `trouble` und `trace` möglich |
| `pauseSafety` | Rast dort `street`: trouble kann unterbrechen, danger/obstacle bleiben ausgeschlossen |
| `crowdCount` | Zuschauer im Kampf (Flächenangriff unter Leuten) |
| `settlementLife` | Straßenbeschreibung, Gewerbeliste |
| UI `rest.js`, `action_composer.js` | Rastzeile |

**Gewählt ist K-b `townExposure(s, at) → 'street' | 'open' | 'inside'`.** Verworfen sind K-a (neue Ortsart `square`, zu breit) und K-c (reine Wortliste). Feste Reihenfolge (Z. 265–270):
1. Ortsart `settlement`/`district` → `street`; `interior` → `inside`.
2. Tags: `guild_hall` → `inside`; **neu** `open` → `open`.
3. gewährtes Quartier (`services` lodging, 24 h) → `inside`.
4. **D5-A beschlossen:** Extraktionsmerkmal `open: true|false` für neue Orte der Art `site` in einer Siedlung (Muster `equipment` .269).
5. letzte Stufe Namenswörter `rules.json settlement.open_words`: „square, market, marketplace, gate, bridge, quay, dock, harbour, wharf, ferry, verge, green, yard, crossroads, street, lane, row“, nur ganze Wörter.
   - „**Gebäudewörter haben Vorrang** (shop, store, smithy, forge, workshop, inn, tavern, alehouse, house, hall, chapel, temple, warehouse, office)“.
   - „weapon shop on the market square“ bleibt ein Innenraum; „Ein Marktstand (stall) zählt als offen.“

Weitere Regeln:
- **Saat** (Z. 272): `seedPlaces` setzt beim Stadtrand (`verge`) künftig `tags: ['open']`, nur für neue Kampagnen.
- **NB U7-B:** „Tatsächlich offene Marktplätze, Stadttore, Brücken, Häfen und Stadtrand innerhalb der Siedlung werden als Außenbereiche behandelt; keine pauschale sichere Unterkunft.“
- **D5-A** (Z. 607): „Fehlende Angabe ist nicht automatisch ein sicherer Innenraum; gesicherte Innenräume behalten Schutz.“ „Echte Innenräume: unverändert geschützt.“ (Z. 278)

### b2 Zuschauer und Belebung (FB Z. 253, 274; D1-A Z. 591, ENT-129)

- „Offene Stadtplätze wie Straßen behandeln, Zuschauer aber nur bei plausibel tatsächlicher Belebung; kein automatischer Menschenandrang am verlassenen Platz. Gezielter Kampf unverändert, Flächenwirkung nach bestehender Mechanik.“
- FB Z. 274: Zuschauer gelten „auf tatsächlich belebten offenen Plätzen, nicht automatisch eine Menschenmenge an jedem offenen Ort“.

### b3 Gewerbe und Anbieter

- [K] Bestand (FE §C2 Z. 452): „Anbieterarten mit Mindestgröße des Orts in `rules.json` (z. B. Apotheker ab `town`); Angebote entstehen erzählt und werden über Profile validiert; kein Pflicht-Engine-Shop.“ `settlementLife` liefert eine „Gewerbeliste“ (FB Z. 254).
- Vorschlag Sortimentsprofile je Anbieterart und Ortsgröße village/town/city als Plausibilitätsgrenze: siehe e4.
- Spezialisten, Lehrer und Anfertigung: siehe c8, e6, e7.

### b4 Gerüchte- und Wissenswege

**Grundsatz U9-B** (NB Z. 100, ENT-65): „Zunächst sparsame Gerüchte beim plausiblen Kontakt aus belegten öffentlichen lokalen Ereignissen mit Zeit und möglichem Informationsweg; keine Geheimnisse, kein Privatwissen, keine Engine-Verfälschungen, keine allwissenden NPCs; bestehende Quellen/Haltungen nutzen, erst erzählte Weitergabe buchen.“ Weiter: „Alter allein beweist weder Verschlimmerung noch Tod, Stärke, Ausgang oder andere Tatsachen.“ „Keine Pflichtquest; Forschung D kann belegte Anliegen später nutzen.“

**Varianten** (FB §5.1 Z. 412–416):
- G-a Ausbreitungssimulation ist ausgeschlossen (U9/U10, ENT-08).
- **G-b Ableitung beim Kontakt** ist empfohlen.
- G-c „Engine-Gerüchte mit gewürfelter Wahrheit (Ironsworn-Leiter)“ ist „nicht vorgesehen (ENT-20)“.

**`publicMatters(s, settlementId, now)`** (FB Z. 418–425) [E]:

| Quelle | Bedingung |
|---|---|
| Thread mit `at` im Gebiet der Siedlung oder ihrer nahen Wege | Art `threat`/`mystery`/`rumor`/`request`; älter als `rumor_min_age` (Vorschlag 6 Spielstunden); nicht `secret` |
| Erinnerung oder Kampf mit Zeugen | mindestens ein **ortsansässiger** Zeuge (Wohn- oder Arbeitsort in der Siedlung) oder ein öffentlicher Ort (Straße bzw. offener Platz nach 1C) |
| Bericht an der Gilde | eine Abgabe enthält den Bericht (N4) → Gildenpersonal kennt den berichteten Inhalt |
| Ortsbericht | Ort `reported`/`visited` mit Bericht im Gebiet |

**Ausschlüsse und Grenzen:**
- Ausgeschlossen sind „Privatwissen Alarics, Gedanken, Geheimes, Inhalte ohne Zeugen“.
- GPT-B-05: „Nur der tatsächlich öffentlich wahrnehmbare Teil eines Ereignisses ist Kandidat, nicht der gesamte Engine-Record“.
- Alarics Name erscheint nur, wenn eine Quelle ihn kannte (.277 K1.2) (Z. 427).

**Kontakt** (Z. 429–432; D4-C Z. 603, ENT-132):
- Gerüchte kommen im Gespräch mit einer Person mit plausiblem Informationszugang.
- „Rollen wie Wirt, Händler, Gildenpersonal, Fährmann und Torwache sind Relevanzsignale. Andere Personen zählen bei nachvollziehbarem Erlebnis oder Informationsweg; keine abschließende Berufsliste.“
- Je Gespräch und Siedlung gibt es höchstens ein Gerücht; die Sperre läuft über `s.hint_recent` mit dem Schlüssel `rumor:<quelle>@<turn>`.

**Zeile** (Z. 436): „LOCAL TALK (hearsay, not engine truth; she may mention it if it fits): folk here say <kurzer Satz aus der Quelle>.“ Sie kostet etwa 30–45 Tokens, „nur im Gespräch mit kontaktreicher Person“ (Z. 165).

**Buchung** (Z. 438–441):
- Erzähltes wird als `learn` mit `how: rumor` gebucht und wird zu `suspects`.
- Ein genannter Weltort läuft über `reportPlace`.
- „Die Engine verändert den Inhalt nie. Falsche Versionen entstehen nur aus erzählten Behauptungen.“

**Gildenwissen `localMatters(s, branch)`** (FD §11.2 Z. 606–617; N10-B ND Z. 120, ENT-82): höchstens fünf kurze, ID-gebundene Einträge.
- Zulässige Quellen sind ausschließlich:
  - Wissen der Thekenpersonen dieser Halle mit Quelle, einschließlich Alarics Berichten und Meldungen anderer Einwohner, gebucht als `learn`/`told`;
  - „öffentliche lokale Gerüchte nach U9, sobald B sie bucht“;
  - Gildenrecords von Orten und Dungeons;
  - abgeschlossene Verträge der Halle mit belegter offener Folge, „etwa ein geflohenes gebundenes Individuum“.
- Ausgeschlossen sind private Threads, geheime Fakten und Wissen ohne Quelle.
- Der Generator darf daraus „höchstens **einen** Vertrag im variablen Platz bilden“.
- „Ein neues Gerücht löst keine Neugenerierung aus, und veröffentlichte Verträge bleiben unverändert.“
- ND N10: „Gilde nicht allwissend“.

**D7-C** (FB Z. 615, ENT-135): „Direkte belegte Berichte und plausibel verbreitete öffentliche Ereignisse der eigenen Siedlung können Folgeaufträge begründen; Öffentlichkeit, Informationsweg, verstrichene Zeit und Zuständigkeit beachten. Kandidat mit Herkunft, keine automatische Kenntnisbuchung der Thekenperson, keine geheimen Details.“

**Abgabe = Bericht** (N4-B ND Z. 72; FD §8.5 Z. 513–519):
- Anwesende, wahrnehmende Thekenpersonen erhalten `knowledge.gained` mit `source: 'told:pc'`. Das umfasst vertragsbezogene Fakten, die Alaric mit Haltung `knows` kennt, und den Status gebundener Anker.
- „Es gibt kein Schriftstück und keinen zusätzlichen Zug.“

**Gemeinsamer Hinweisplatz B/C** (FB §2.4 Z. 111–140; FC §4.7; C-F7-B, GPT-B-04):
- „höchstens **eine** zusätzliche optionale Engine-Hinweiszeile je geeignetem Zug. Gewöhnliche NPC-Reaktionen, Dialog und autonome Handlungen sind dadurch nicht beschränkt“.
- Reihenfolge:
  1. Halt: kein Hinweis.
  2. Sonstiges offenes Fenster: zuerst ein B-Kandidat, sonst ein C-Kandidat einer anwesenden Figur.
  3. Kein Fenster: nur ein C-Kandidat.
- Anlassschlüssel: `thread:<id>@<updated.turn>`, `person:<id>@<…>`, `agreement:<id>@<status>`, `intent:<id>@<turn>`, `anchor:<slot|population|place>:<id>` (Z. 120–128).
- Sperre: Ein unveränderter Anlass wird nicht erneut angeboten, auch nicht nach acht anderen Hinweisen. „Ein Raumwechsel oder `scene.since` allein erzeugt keinen neuen Schlüssel“ (Z. 130).

**Beispiel E12** (FB Z. 499): „Zwei Tage nach dem Wolfskampf, Gespräch mit dem Wirt“. Die Quelle ist öffentlich (Fischer als Zeugen): „LOCAL TALK: man sagt, ein vernarbter Wolf so groß wie ein Ochse streife noch durch das Schilf“. Erzählt wird daraus `suspects`.

### b5 Abgeleitete Entwicklungsstände 3B (FB §5.2, Z. 445–452; BEST als Richtung, Umsetzung erst nach Bedarfsbeleg)

- Ableitung ohne Uhr aus `thread.since/updated` und der Spielzeit.
- Erlaubnis: „eine plausible örtliche Reaktion darf gezeigt werden (Suche, Gespräch, Vorsicht), wenn sie passt“.
- Grenze: „Das Alter allein bestimmt keinen Ausgang, keine Verschlimmerung und keine neuen Tatsachen.“
- Ausgabe nur innerhalb der Gerüchte- oder Hinweiszeile, „nie als eigener P0-Abschnitt“.

### b6 Siedlungskalender 3C (FB §5.3, Z. 454–466; NB U8-B Z. 92, ENT-64)

- `settlementCalendar(seed, settlementId, day, size)`: eine reine Funktion ohne Speicher, „widerspruchsfrei bei jedem Aufruf“.

| Element | Vorschlag |
|---|---|
| Markttag | „Stadt täglich, Kleinstadt an festen Wochentagen, Dorf alle ~10 Tage; Verschiebung aus Seed und Siedlung“ |
| Fest | „1 je ~30 Tage, ein Tag“ |
| Händlerzug | „Stadt/Kleinstadt alle ~12–20 Tage für 2 Tage“ |

- Ausgabe: eine Zeile in `SETTLEMENT LIFE`; `life`-Spielarten bevorzugen den Kalender. „Es entstehen keine NPCs, Waren, Preise oder Aufträge automatisch.“
- Parameter werden „mit dem Stadtgrundgerüst (WELT-13, Forschung G)“ festgelegt.
- „3C übernimmt dessen Funktion und Parameter nach dem Abschluss von G, statt eine zweite Kalenderlogik zu bauen“ (Verweis auf `g03_kalender_wanderhaendler.mjs`).
- NB U8-B: „nicht erster PULSE-Patch. Keine permanente Simulation oder automatische Erzeugung konkreter NPCs, Waren, Preise oder Aufträge; tatsächliche Weltfolgen nur glaubwürdig erzählt und gebucht.“
- Offen (FB Z. 625): „Kalenderparameter mit G und gemeinsame Implementierungsreihenfolge bleiben gesondert zu klären.“

### b7 Siedlungsleben: Spielarten und Gesprächsschutz (FB §4.2, §4.5)

- `rules.json pulse.cues[kind]` mit 6–10 Spielarten je Art (Z. 337–340):
  - meeting: „Bitte, Warnung, Angebot, Irrtum, Durchreisende, Handwerk“;
  - life: „Ausrufer, Markt, Prozession, Streit zweier Händler“;
  - strange: „Licht, Klang, Zeichen“.
- Haltung: Jede Spielart nennt „ignore / observe / follow up“ (Z. 344).
- Auswahl über den vorhandenen Wurfwert, „kein Kartenstapel-Gedächtnis“ (Z. 345).
- Motivgedächtnis 2C (Z. 350–353): „Recent incidents (do not repeat an unrelated motif): …“, nur die letzten zwei tatsächlichen Vorfälle. Zusammenhängende Wiederholung ist erwünscht.
- Gesprächsschutz 2E (Z. 383–395): „Keep the conversation first: this happens at the edge of the scene or is noticed in passing; it does not take the conversation over.“ `danger` darf unterbrechen.
- Beispiel E9: „Ein Ausrufer verkündet draußen eine Ratsversammlung; das Gespräch läuft weiter“.

### b8 Haken für Siedlungseigenart in B–E (Zusammenstellung; G-K2 ausdrücklich nicht hier)

| Haken | Inhalt | Quelle | Status |
|---|---|---|---|
| Ortsmotive | `place_motifs` aus Ortsname/-art (Furt/Fluss, Wald, Straße bei der Stadt, Dorf, Hafen, Markt, Hügel, Ruine) | FB Z. 342 | BEST (Paket 2) |
| Stadtleben-Spielarten | Ausrufer, Markt, Prozession, Händlerstreit; Kalender bevorzugt | FB Z. 339, 464 | BEST |
| Kalender | Markt-, Fest-, Händlerzugrhythmus je Größe und Seed | FB §5.3 | BEST, Parameter OFFEN (mit G) |
| offene Orte | Markt, Tor, Brücke, Kai, Dock, Hafen, Fähre, Stadtrand, Grün, Hof, Kreuzung, Gasse, Zeile | FB Z. 270 | BEST (.278 K-1) |
| Belebung, Zuschauer | nur wo plausibel belebt | D1-A | BEST |
| Gerüchte | öffentliche lokale Vorgänge, ortsansässige Zeugen, kontaktreiche Rollen | FB §5.1 | BEST (nach Paket 2) |
| örtliche Reaktion | „Suche, Gespräch, Vorsicht“ auf offene Lagen | FB Z. 449 | BEST, erst bei Bedarf |
| Gildenhalle | Board-Zusammensetzung je Halle („passender bekannter Dungeon“ oder nicht), `localMatters`, Gildenrecords von Orten | FD §5.1, §11.2 | BEST (D1a/D2b) |
| ortsansässige NPCs | `residence`-Fakt, `entity.at` in der Siedlung, „Ort mit eigener Rolle“ als Wiederbegegnungskandidaten | FB Z. 369 | BEST (Paket 2) |
| Treffpunkte, Gewohnheiten | `plan` mit `recall_at` (z. B. Wirtshaus), `habit` („most weeks“) | FC §4.6 | BEST (C-2) |
| Auftraggeber-Institutionen | Auftraggeber des Vertrags (`client`); „Gegenstand aus Bestand des Auftraggebers“ | FD §3.1, §8.6 | BEST (D2) |
| Sortimente | Anbieterart × Ortsgröße, spezialisierte Händler | FE §C2 | Rahmen BEST, Werte [X] |
| Dienste | Heilung/Information „Richtwert je Ort“ | FE §C4 | [X] |
| Lehrer, Meister, Spezialisten | Honorare; „lokale Eigenarten und Spezialisten ohne Lager-/Marktsimulation“ | FE §C4, GPT-E-07 Z. 696 | Rahmen BEST |
| Anfertigung | Schmied, Gerber, Alchemist; Qualität ≤ Handwerker | FE §C5 | [N] |

---

## (c) NPCs

### c1 Rollen und Berufe

- Funktionale Fakten [C] (FC Z. 63): `occupation`, `agenda`, `voice`, `manner`, `interest`.
- **Rollenschutz** (FC §4.4 Z. 277; GPT-C-03 Z. 802, ENT-144):
  - „`occupation` beschreibt dauerhafte Rollen, auch mehrteilige oder längere Berufsangaben.“
  - Situative Tätigkeit wird als `doing` gespeichert, vergangene Erfahrung als `experience`.
  - „Keine starre Vier-Wörter-Grenze“.
  - Ein echter Berufswechsel bleibt möglich („now works the ferry“).
  - Abnahme K-04: „`occupation: has been caught under a mineral slime before`“ → die Rolle bleibt „adventurer“.
- **Kontaktreiche Rollen als Gerüchtequellen:** Wirt, Händler, Gildenpersonal, Fährmann, Torwache, ohne abschließende Liste (FB Z. 431, D4-C).
- **Reisende Rollen:** Fuhrmann, Händler, Abenteurer (FB Z. 369).
- **Rollen in Beispielen:**
  - Gilden-Schreiber/Clerk als „Berufsfigur über viele Wochen“ (FC §7.2);
  - Köhler, Hirten, Fährmann, Müller, Gerber, Vogt/Sekretär, Hauptfrau der Furtwache, Pilgerin/Schwester, Händlerin, Banditen(führer), Wegelagerer (FD §13; FC §7.3).

### c2 Persönlichkeit und Anker (C3-A NC Z. 62, ENT-89; FC §4.4)

- D2/D3/D13 bleiben: dauerhafte Anker nicht aus der ersten Reaktion, höchstens eine Änderung je Merkmal und Spanne.
- „Keine automatisch gewürfelte Persönlichkeit, kein vorläufiges Pflichtprofil, keine Interessen aus bloßer Wortwiederholung.“
- Soziale Spanne `social.since[id]` beginnt bei „tatsächlicher sozialer Trennung und Wiederbegegnung“; ein Raumwechsel ist keine neue Begegnung (FC Z. 268–273).
- Wendepunkte werden als Erinnerung ≥ 8 gebucht statt als Persönlichkeitswechsel (Z. 279).

### c3 Absichten (`plan`) (C5-B NC Z. 78, ENT-91; FC §4.6 Z. 309–341; C-F4-A ENT-139)

- Neue Thread-Art `plan` mit den Feldern `who`, `recall_at` (vorhandene Orts-ID), `window {day, part}`, `mode` (`concrete` / `habit` „most weeks“ / `possibility` „might“, Letzteres nur mit Ortsbindung) und `quote` (eigene Worte).
- Status `open` → `resolved` mit `fulfilled | cancelled | changed`.
- „Ablauf ist **kein** Event“; abgelaufene Absichten sind nur Historie.
- „Eine Absicht ist keine Zusage an Alaric und kein Auftrag.“
- Verwendung: Ankunftskarte und KNOWN PEOPLE („NOT YET SHOWN“); `plansAt(state, place, minute)` „erhöht … die Präferenz, nie die Anwesenheit“; Hinweisquelle `intent`.
- „**Nie** automatische Anwesenheit, Bewegung, Teleport oder Tagesplan.“
- Thread-Erhalt (Z. 331): Updates übernehmen fehlende `recall_at`, `window` und Bedingungen. Nur ein belegter Widerruf ersetzt Ort oder Zeit.

### c4 Eigene Anliegen (`agenda`) (C11-B NC Z. 126, ENT-97; FC §4.8 Z. 371–375)

- Funktionaler Fakt `agenda`; `o:"none"` beendet ihn.
- Typisch für Begleiter: „Ausbildung, Ausrüstung, Erkundung, Heilung, persönliche Sache“.
- „**Nie** Spielerauftrag, Privatquest, Turn-in, Belohnung, Ausgabe von Alarics Geld oder mechanische Änderung von Besitz und Skills. Mechanische Entwicklung (eigene Käufe, Lernen) bleibt Forschung E (ENT-108).“
- Im Spielerpanel darf ein tatsächlich ausgesprochenes Anliegen sichtbar sein, eine geheime Absicht nicht (FC §6 Z. 464).

### c5 Gemeinsame Geschichte, Haltung, Salienz (Kurzfassung)

- `sharedHistory(state, id, {viewer})` (FC §4.2):
  - Projektion aus gebuchten Erlebnissen: erste Begegnung, Partyzeit, Kämpfe mit echter Seite, Verträge, eigene Zahlung, eigene Wunden, Wendepunkte, Absprachen.
  - Perspektivgebunden; „Boss nur aus `fixed.type`, nie aus Namen“; Routine wird verdichtet (C10).
- Kampfhaltung (mechanisch) und soziale Haltung sind getrennt (FC §4.1).
- Qualitative Haltungsnotizen `regard` an der Erinnerung (FC §4.3), Facetten (Z. 229): „trust, distrust, respect, contempt, gratitude, resentment, warmth, coolness, attraction, rivalry, fear, obligation“, ohne Zahlen.
- Salienzstufen 0–4 (Hintergrund, Kontakt, Bekannt, Wichtig, Begleiter) nur als Kontextpriorität (FC §4.5).

### c6 Wiederbegegnung (B) und Initiativanlässe (C)

**Personenkandidaten B** (FB §4.4 Z. 367–376; U4-B NB Z. 60, ENT-60):
- lebend und abwesend, nicht in Alarics Party;
- „Wohn- oder Arbeitsbezug zu diesem Ort“;
- gemeinsame bedeutsame Erinnerung; kein jüngerer Beleg eines anderen Aufenthalts;
- tot oder gefangen schließt aus;
- Formulierung „NOT YET SHOWN — if a person fits, it may be <Name>, <Rolle>, last known at <Ort>; only if the story shows them here.“
- U4-B: „Keine Quote, kein Teleport, keine automatische Anwesenheit oder Quest; neue Personen ausdrücklich möglich.“

**C-Kandidaten** (FC §4.7 Z. 349–360), Rangfolge ohne Fenster `agreement` → `intent` → `person` → `regard` → `warned` → `agenda`:
- `warned` verlangt einen „gebuchten Bezug (Ort tatsächlich betreten, Auftrag tatsächlich abgegeben)“.
- `regard` setzt die Facette `gratitude`/`obligation` voraus.
- Nach D (FD §11.1 Z. 598–602): Eine gerettete Ankerperson ist danach „eine gewöhnliche NPC-Identität mit Erinnerung“ und kann sparsam wiederkehren, ohne Quest- oder Belohnungsanspruch.

### c7 Begleiter (FC §4.9; C11/C12; C-F5-C)

- Ein kompakter Begleiterblock ersetzt Kopfeintrag und Roster.
- Abwesende oder wartende Begleiter erscheinen „mit letztem bekannten Standort und NOT PRESENT“.
- Der Einladungsaufruf enthält zusätzlich `history`, `regard`, `anchors`, `concern`, `last_invitation`.
- Einen Austritt gibt es nur über eine eigene eindeutige Erklärung; „Kein Schwellenwert erzeugt einen Austritt“ (Z. 408).
- Ehemalige Begleiter kehren über U4, Absichten und Ankunftskarten zurück.

### c8 NPC-Haken, die Weltinhalte speisen können

| Haken | Was geplant ist | Quelle | Status |
|---|---|---|---|
| **Lehrer** | Lernmoment („Lehrer, Quelle, Durchbruch im Kampf, Prüfung“) als Voraussetzung jeder qualitativen Entwicklung | FE §B2 Z. 351 | [Z] Grundsatz, Mechanik [N] |
| | Lehrer „mit Rang und Honorar je Technik: F 40–120, E 150–500 je Lerneinheit; Zugang über Ruf/Kontakt/Auftrag (R-C)“ | FE §C4 Z. 489 | [X] |
| | Belohnung `reward.access = {kind: 'teacher'|'place'|'contact', ref, from}` ab D Phase 2 | FE §D4 Z. 572 | [N] |
| | „Meister über bestehende Lernregeln und NPC-Zustimmung“; „besondere Lehrquellen mit NPC-Autonomie“ | FE Z. 592, 696 | [Z] |
| | Rang C: „Lehrerrolle“, „eigene Technik lehren“ | FE §B1 Z. 331 | [N] |
| | Beispielquelle `{kind: "teacher", ref: "npc.brenna", skill: "warrior.deflect"}` | FE Z. 359 | Beispiel |
| **Spezialisten, Handwerker** | Anfertigung bei „Schmied, Gerber, Alchemist“; „Qualität höchstens die des Handwerkers“ | FE §C5 Z. 499 | [N] |
| | „lokale Eigenarten und Spezialisten ohne Lager-/Marktsimulation“ | GPT-E-07 FE Z. 592, 696 | [Z] |
| | „tatsächlich etablierter spezialisierter Händler“ darf über dem Sortimentsprofil liegen | FE §C2 Z. 465 | [Z] |
| **Händler** | reisende Rolle für Wiederbegegnung; Händlerzug im Kalender | FB Z. 369, 462 | BEST |
| | meeting-Spielarten „Angebot, Durchreisende, Handwerk“ | FB Z. 338 | BEST |
| | Händler als Auftraggebergruppe („Händler wollen wissen, ob die Ostfurt passierbar ist“) | FD Z. 657 | Beispiel |
| | gerettete Händlerin bietet „Lagerplatz“ über bestehende Handels- und Dienstwege | FC Z. 509 | Beispiel |
| | Herkunft `trader` für Einzelstücke | FE Z. 475 | [Z] |
| **Auftraggeber** | `client` des Vertrags; Gegenstandsbelohnung „aus dem plausiblen Bestand des Auftraggebers“; „berechtigter Auftraggeber“ | FD Z. 171, 523; NE Z. 176 | BEST |
| **Gesellschaften, Gruppen** | Abenteurergruppen als Begleiter oder Rivalen (Doran/Brenna/Sera/Tam; Dann & Sera; Rivale Kell); Gilde mit Thekenpersonal | FC §7; FD §8.5 | Beispiele, Mechanik C |
| **Gerettete** | dürfen „aus Dankbarkeit später freiwillig helfen, ohne neues Belohnungssystem“ | ND N11 Z. 128 | BEST |
| **E-NPC-Ausrüstung** | neu materialisierte, aktiv kämpfende E-Abenteurer (L15–29, Vorlage `adventurer`) erhalten E-Ausrüstung ihrer Klasse; Qualitätsgewichte crude/common/fine/superior/exceptional = 10/60/25/5/0 | FE §B4 Z. 410–423; O-D2-A Z. 678 | BEST (E1) |
| | „arme, ehemalige und nicht kämpfende Personen nicht pauschal aufwerten, wohlhabende Veteranen mit belegter besserer Ausrüstung möglich“; Wörter „retired“, „former“, „destitute“ | O-D2-A; FE Z. 421 | BEST |
| **Begleiterentwicklung E7** | Lernen bei Lehrern aus eigenen Mitteln und eigenem Anliegen; Kauf aus eigenem Geld; Rank-Evolution wie beim PC; Rare+ zurückgestellt | FE Z. 425 | [N] (E-N2-A) |

### c9 Grenzen (FC §1 Z. 51; NC; U10-A)

- Ausgeschlossen sind:
  - Beziehungspunkte, Balken und Zuneigungswährung (ENT-09); Romanzenpfade;
  - automatische Freundschaft;
  - „keine autonomen Agenten, Tagespläne oder Uhren (ENT-08, ENT-56, ENT-66)“;
  - eine zweite Gedächtnisdatenbank; zusätzliche Modellaufrufe;
  - Privatquests (ENT-77).
- NC Z. 145: „Autonome Agenten, Tagesroutinen und Fraktionsuhren nicht freigegeben.“

---

## (d) Abenteuer

### d1 Vertragsmodell v2 (FD §3.1 Z. 160–197; Zielarchitektur ND Z. 36)

- Aufbau: Anlass, Auftraggeber (`client`), Lage, Ergebnis (`task`, `desired_end_state`) und „1–3 Ziele aus einer geschlossenen Bausteinliste“. Dazu kommen höchstens zwei alternative Vollbedingungen, höchstens eine Teilstufe, Anker mit Offenlegungsstufe und ganzzahlig festgelegte Abrechnung.
- „Ziele, Anker-Spezifikation, Beträge und Fristen sind ab Veröffentlichung unveränderlich (N2).“
- Beispiel-JSON „The Lost Survey Seal“:
  - Familie `recover`, Auftraggeber „Glassmere Survey Office“, Rang Novice, L6 standard, 140 cp;
  - `task` „Recover the brass survey seal lost in the collapsed tally hut at the old workings.“;
  - `source.board` `loc.glassmere.guild_hall`; Profil `count_hunt_clear_v`.
- Verworfene Architekturen: generischer Quest-Zustandsautomat (V3: „Kanon §10, ENT-02, Katalog 7e „kein neues allgemeines Questframework““) und getrenntes Ziel-Ledger (V4: „zweite Zustandsbank“) (FD Z. 136–137).

### d2 Anker und drei Wissensschichten (FD §2.2, §3.2, §6; O2-B ENT-118; O-G1-A ENT-174)

| Schicht | Inhalt | Sicht |
|---|---|---|
| **Weltbestand** | Orte inklusive `known: 'unknown'`, Anker-Spezifikationen und reservierte IDs im gemeinsamen `s.anchors`, geheime Fakten (D3) | Engine; Erzähler und Extractor nur gefiltert |
| **Spielerwissen** | Ortswissen `reported`/`visited`, offengelegter Aushang (`disclose`), Alarics Fakten und Claims, gebundene und getroffene Personen/Objekte | Spieler-UI, `#go`, Planner, Erzähler |
| **Begegnung** | Bindung (`anchor.bound`), Anwesenheit (`scene.entered`), Besitz, Ankunft | Engine-Zustand nach Ereignis |

**Ankerarten** (FD Z. 207–213; Variante A3 Hybrid):

| Art | ref | Entsteht im Weltbestand | Offenlegung | Bindung durch |
|---|---|---|---|---|
| `place` | vorhandene Orts-ID oder bei Veröffentlichung angelegter Ort (`place.created`, `known: 'unknown'`, `by: 'guild'`) | bei Veröffentlichung | `name` → `reported`; `area` → nur Elternort | – (Orte sind Weltbestand) |
| `person` | reservierte ID `npc.q.<quest>.<key>` oder vorhandene NPC | erst bei Bindung | `spec`: Name, Rolle, Kurzbeschreibung; „**keine** genaue Lage“ | `enter`/`person.new` mit `anchor` und Identifikationsbeleg im Suchbereich |
| `object` | `obj.q.<quest>.<key>` oder vorhandenes Objekt | erst bei Bindung (`for_quests`, Eigentümer Auftraggeber) | `spec` | `object.new` mit `anchor` oder Suchfund |
| `creature` | `mon.q.<quest>.<key>` oder vorhandenes Individuum | erst bei Bindung (`entity.created`, Population, `individual_rank`) | `spec`: Art, Merkmal, Population | `creature.new` mit `anchor` „im Habitat der Population“ |
| `fact` (D3) | geheimer Fakt | bei Veröffentlichung (nur L-1) | nie | – |

- **Gemeinsamer D/G-Ankerkern:** „ein `src/v4/anchors.js`, ein gefalteter Bestand `s.anchors`, Engine-Events `anchor.established`, `anchor.bound`, `anchor.found` und später `anchor.assigned`“. D1a und G-M0 sind „derselbe Ankerkern“ (FD Z. 201).
- „Ein vorhandener Weltanker kann mehreren sachlich zulässigen Verträgen dienen, ohne kopiert oder neu gebunden zu werden.“ (Z. 203)
- GPT-FG-01/02 (Z. 205): „Bericht, eigenständige Lokalisierung, Besuch, Inhaltsfund und Materialisierung sind unterschiedliche Belege. Dauerhafte Materialisierung bleibt einmalig auch nach Verkauf, Weitergabe, Verbrauch oder Zerstörung.“
- „Vorhandene Identitäten haben Vorrang (N2)“; Duplikate werden abgelehnt (Z. 220–222).
- **Bindungsregeln** (FD §6.3 Z. 382–403):
  - Vertragsanker binden erst nach Annahme; unabhängige Weltanker sind auch ohne Vertrag auffindbar.
  - Alarics Ort muss im Suchbereich liegen; die Bindung braucht ein zulässiges Weltereignis.
  - Davor darf kein PULSE- oder Fallenhalt liegen.
  - Eine Person braucht ein wörtliches Identifikationszitat.
  - „Tod vor dem Fund“ bindet an eine tote Entität; `FIND` wird damit unmöglich.
  - O6-B (ENT-122): Gesucht werden darf auch nach „belegter Beschreibung, Rolle oder eindeutiger Merkmale … keine erfundene Namenskenntnis“.

### d3 Zielbausteine (FD §3.3 Z. 224–240) und Etappe

| Baustein | Etappe | Erfüllungsnachweis (Kurzform) | Einrasten | Unmöglich wenn |
|---|---|---|---|---|
| `DEFEAT` | vorhanden | Enginezählung seit Annahme, N7-Ausschluss | nein | – |
| `CLEAR` | vorhanden | `clearDone` mit Gutschrift nach Annahme | nein | – |
| `REACH` | **D1a** | Ankunft am Ankerort/Teilbaum nach Annahme („Umfang ist kein Ziel“) | ja | Ankerort als falsch gemeldet |
| `RECOVER` | **D1a** | gebundenes Ankerobjekt bei Abgabe in Alarics Besitz, nicht verbraucht | nein (bei Abgabe) | verbraucht, zerstört, unauffindbar festgestellt (Verkauf allein nicht, GPT-D-02) |
| `FIND` | **D1b** | Ankerperson lebend, gemeinsam anwesend, **identifiziert** | ja | Person tot vor Bindung |
| `REACH` verborgen (Lokalisierung) | **D1b** | wie REACH, Ziel nur als Gebiet offengelegt | ja | wie REACH |
| `BRING` | **D2** | Person lebend **gemeinsam** mit Alaric am Zielort (`with`/folgendes Mitglied) | ja | Person tot |
| `HANDOVER` | **D2** | Gildenfracht durch autorisierte Übergabe an Empfänger-ID | ja (Quittung) | Fracht endgültig verloren/zerstört/verbraucht, Siegel unwiderruflich verletzt, Empfänger tot |
| `DEFEAT_ONE` | **D2** | gebundenes Individuum nach Annahme tot | nein | durch andere getötet |
| `GUARD` | **D3** | Geschützte leben, Alaric im Fristmoment am Ort | ja | Geschützter tot; Frist ohne Anwesenheit verstrichen |
| `LEARN` | **D3** | Alaric kennt den verankerten Fakt mit `knows` aus zulässiger Quelle | nein | – |

### d4 Abenteuerfamilien mit Beispielen (FD §13 Z. 645–733; N13-B ND Z. 144)

Grundsatz N13: „Ankunft genügt für bewusstes Aufsuchen, Lokalisierung braucht belegte Entdeckung, Aufklärung einer Ursache braucht wirkliche Erkenntnis (später LEARN)“. Weiter: „Schwierigkeit, Gefahrenlage und Aufwand bestimmen F/E, keine starre Familien-Rangzuordnung.“ Alle Beispiele sind Planbeispiele.

| Familie | Bausteine | Etappe | Beispiele (Rang, Typ) mit weltrelevanten Details |
|---|---|---|---|
| Aufsuchen/Erkundung | REACH | D1a | **Der Grenzstein am Hohlweg** (F, minor): Weg über Straße oder durch den Wald; Stein umgestürzt → Fakt geht in den Bericht. **Die Hütte des Köhlers** (F, standard): „Population Wölfe im Gebiet belegt → standard“; Köhler lebt und will nicht gestört werden. **Die Furt nach dem Hochwasser** (E, standard): Händler fragen nach der Ostfurt; Umweg, Fährmann fragen; Fallenhalt am Weg |
| Lokalisierung/Entdeckung | verborgener Ort + REACH | D1b | **Der Bau des Rudels** (F): Gebiet „Nördlicher Wald“ `reported`, Bau `unknown`; „Spuren lesen (Suche), Hirten fragen, Wölfen folgen“; Bau in einer Höhle „mit eigener Population; Kampf freiwillig“. **Die verschüttete Quelle** (E): Hügel, Quelle hinter Geröll (verborgener Durchgang) |
| Aufklärung | LEARN (L-1) | D3 | **Der kranke Brunnen** (E): geheim „Gerber leitet Lauge ein“; Wasser untersuchen, Nachbarn befragen, nachts beobachten. **Die toten Schafe** (F): geheim „krankes Futter, kein Monster“; „Alaric jagt zuerst einen unschuldigen Fuchs“ → „Unschuldige Tötung ist Weltfolge, kein Vertragsscheitern“ |
| Beschaffung/Bergung | RECOVER (+REACH) | D1a; Material D2 | **Das Vermessungssiegel** (F, standard): eingestürzte Hütte, Suchbereich Tagebau; ein gleichnamiges Händlersiegel zählt nicht. **Das Familienschwert** (E, standard): Erbstück eines gefallenen Wächters bei den Ruinen; Banditenführer trägt es. **Kristalle aus Glimmerdeep** (F, Material, D2): Ressourcenknoten, „Knoten erschöpft bis Reset“ |
| Rettung/Schutz | FIND (D1b), BRING (D2), GUARD (D3) | D1b–D3 | **Die verschwundene Vermesserin** (F oben/E): Ilsa, Gebiet Tagebau; „Ilsa will ihren Fund bewachen und bleibt“. **Der eingeklemmte Fuhrmann** (organisch → Vertrag, U07): „freie Rettung, kein Vertrag; meldet die Witwe später einen Vermissten, kann ein Vertrag entstehen“. **Die Mühle bis zum Morgen** (E, GUARD): Frist Sonnenaufgang, Bedrohung als belegte Gruppe in der Nähe |
| Lieferung/Eskorte | HANDOVER/BRING | D2 | **Arzneikiste für die Furtwache** (E): versiegelte Gildenfracht, Empfängerin Hauptfrau Rell, Überfall möglich. **Die Pilgerin über den Pass** (E): Schwester Maren, Ziel Kloster, Lawinenhalt, Teilstufe „bis zur Passhütte“ nur wenn ausgeschrieben. **Brief an den Vogt** (F, minor): Sekretär ≠ Empfänger-ID |
| Einzelziele | DEFEAT_ONE | D2 | **Greymane neben der Rudeljagd**: Kreaturanker in Population, parallele Jagd auf 2 Wölfe (N7); „Greymane flieht verletzt → kein Kill; später Folgeauftrag möglich“. **Der Bandit mit der Narbe** (E): Personenanker `individual_rank: E`; Kapitulation nur wenn ausgeschrieben; „Banditen verraten ihn“ |
| Mehrstufig/alternativ | ≤ 3 Ziele, ≤ 2 Vollbedingungen | D3 (gewaltfrei) | **Zoll an der Furt**: `[DEFEAT_ONE Anführer]` oder eine ausgeschriebene gewaltfreie Bedingung („Anführer kapituliert gebucht **und** Gruppe verlässt die Furt dauerhaft, belegt durch Ortsfakt nach 24 h ohne Rückkehr“); „Bloße Flucht genügt nicht (N6)“ |
| Organische Folgeaufträge | aus Gildenwissen (N10) | D2 | **Tomas (U15)** → „Search for Tomas“ (FIND, vorhandene ID). **Geflohener Alpha** → DEFEAT_ONE Greymane. **Gerücht über Leichenfledderer** (B U9) → REACH/Lokalisierung im Friedhofsgebiet. „Bren (U11) bleibt freie Hilfe, solange niemand die Gilde informiert.“ |

### d5 Board, variabler Platz, Level, Typ, Lohn (FD §5; N1-B; O1-B ENT-117; E-W3; E-B1)

| Lage der Halle | Zusammensetzung |
|---|---|
| passender bekannter Dungeon | 3 Jagden + 1 Räumung + **1 variabel** (die Einstiegsjagd bleibt) |
| kein passender Dungeon | 4 Jagden + **1 variabel** |
| variabler Platz ungültig | Ersatzjagd aus derselben Antwort, sonst Board mit vier Angeboten (.208) |

- Generator-Prüfung (Z. 334–341): Familie passt zur Etappe (D1a nur `reach`, `recover`); Anker sind auflösbar („neuer Ort mit gültigem Elternort im Reich der Halle“); „Keine Monster, keine sofort sichtbaren Gegenstände, keine anwesenden NPCs, keine Änderung etablierter Fakten (N2)“.
- Der Generator schreibt keine IDs, Teilbeträge, XP oder Lagebeschreibungen der Person (Z. 329).
- **Level** aus der etablierten Gefahrenspanne des Ankergebiets; außerhalb der Spanne gilt der nächste Randwert mit `audit` (Z. 345–348). Ohne etablierte Spanne gilt die Spanne der Boardstufe mit Typ höchstens `standard`.
- **Typ** nach belegter Gefahr; „Ein `dangerous` ohne belegte Gefahr wird auf `standard` gesetzt.“
- **Lohn:** R-A mit Faktor 0,5–1,4. „Kein Zuschlag je zusätzlichem Baustein. Nichtkampf ist nicht automatisch geringer.“

### d6 Teilstufe, Unmöglichkeit, Bericht, Gegenstand, Beförderung

- **T1** (FD §3.4; E-B2-A): `floor(payout × 50/100)` cp und `floor(questXp × 50/100)` XP, fixiert bei Veröffentlichung.
  - „Nur zulässig, wenn die Teilbedingung eine eigenständig wertvolle Leistung ist“.
  - „Eine Teilstufe, die nur einen ersten Weg belohnt, ist unzulässig.“
  - O9-C: keine Pflichtteilstufe, keine „bloße Wegstrecke als Belohnungsgrund“.
- **Abrechnung nur auf ausdrückliche Wahl** (O4-C) oder bei unmöglichem Vollziel. Kein Beförderungscredit (N14).
- **Unmöglichkeit** (N12): `quest.impossible` mit Weltbeleg. Ohne Teilstufe folgt sofort `failed`; „keine Strafe“.
  - Eine Neuausschreibung derselben Lage referenziert dieselbe globale Anker-ID.
- **Gegenstandsbelohnung** (E-B3-A, FD §8.6): `reward.item {base, quality ≤ fine, rank: Vertragsrang}` „aus dem plausiblen Bestand des Auftraggebers“. Sie wird nur bei voller Abrechnung übergeben (O8-A).

### d7 Folgeaufträge

Folgeaufträge entstehen über N10-B, `localMatters` (b4) und FD §13.9. FB §6 Z. 478: „keine allwissende Gilde: nur Lagen der eigenen Siedlung mit Zeugen oder öffentlichem Ort und Mindestalter; höchstens ein Folgeauftrag je Board; veröffentlichte Ziele bleiben unverändert“.

### d8 Tatenbuch (N9-B; E-K1-A; E-K3-B; FD §12; FE §B3; G10-B/ENT-157)

- Ablage `career.recorded.deeds[]` → `career.deeds[key]`, getrennt von `career.feats`. „`classQuality()` liest nur `career.feats` und bleibt unverändert.“
- **Vertragstaten** (FD Z. 632–638):
  - „Rettung einer gebundenen Person unter belegter Gefahr“;
  - „erste Lokalisierung eines verborgenen Ortes in einem Gebiet, dessen belegte Gefahrenspanne über Alarics Level liegt“;
  - „Erlegen eines gebundenen E-Einzelziels“;
  - „Schutz bis zur Frist bei tatsächlichem Angriff (D3)“.
  - Ausdrücklich keine Taten: „gewöhnliche Botengänge, Ortsbesuche und Abgaben“.
- **Kampf- und Dungeontaten E4** (FE Z. 393–402): Erstbezwingung eines benannten Wächters oder Bosses; Solo-Räumung einer Etage; Sieg über deutlich Stärkere (≥ +5 Level oder höherer Rang); Überlebensleistung [X]; Gruppenschutz nur messen; Rettung; Erkenntnis/Erkundung. Kill-, Auftrags- und Tageszähler sind ausgeschlossen.
  - Schlüsselformate `dungeon:<id>:<ebene>:<art>` und `foe:<entität>:<art>`.
- **O-V2-2-C** (ENT-188): „Freiwillig ohne Rast erbrachte bedeutsame Leistung im gemeinsamen D/E/G-Tatenbuch erfassen, auch ohne vorherige Erklärung“.
- **Offen** (O-B1, ENT-171): Klassenwirkung von Taten.

### d9 Gewaltfreie Lösungen, Ermittlungen, persönliche Vorhaben

- **N6-B / O11-B** (ND Z. 88; FD Z. 860): „Vorab ausgeschriebene überprüfbare Endbedingungen pro geeigneter Vertragsart; keine Umdeutung gewöhnlicher Tötungsaufträge.“
  - Beispiele: „tatsächlicher dauerhafter Rückzug, belegte Kapitulation, Rettung durch Heimlichkeit/Verhandlung; bloße Flucht aus einem Kampf oder erzählter Abzug belegt keine dauerhafte Sicherheit“.
  - „Kapitulation gibt weiterhin kein Kill-/Defeat-XP. Keine allgemeine Umdeutung von Flucht, keine Freigabe des zurückgestellten Verhandlungszusatzwurfs.“
- **Ermittlungen O10-C** (ENT-126):
  - Zuerst L-1: „Die Engine verankert bei der Veröffentlichung die Wahrheit als geheimen Fakt. Der Erzähler legt Hinweise; die Drei-Hinweis-Regel gilt als Leitlinie.“
  - L-2 (offene Ursache `cause_of`) ist nur für persönliche Vorhaben gedacht.
  - Langfristig sind hybride oder offene Ursachen möglich: „gesondert planen und freigeben, kein vorab festgeschriebenes Weltdrehbuch“.
- **Persönliche Vorhaben N5-B** (D3): `goal.set` nur mit wörtlichem Spielerzitat; kein Lohn, kein XP, kein Rangcredit, kein Turn-in.

### d10 Etappenplan (FD §14 Z. 735–763; ND Z. 156–162)

| Etappe | Umfang | Voraussetzung |
|---|---|---|
| **D1a** | Vertrag v2, REACH, RECOVER, Adapter DEFEAT/CLEAR, D/G-Ankerkern (G-M0) für Orte und Objekte, variabler Platz mit Ersatzjagd, Einrastprüfer, T1, Bericht, N14 | .277 nach GPT-Diffreview (K3, K1.1) |
| **D1b** | Personenanker, Identifikation, FIND, verborgene Ankerorte mit HIDDEN | D1a natürlich bewährt |
| **D2a** | BRING, HANDOVER, Ankerpersonen ohne Rollenanteil | D1b |
| **D2b** | DEFEAT_ONE + N7-Mengenfilter, `localMatters` (N10), `career.deeds`, Gegenstandsbelohnung `fine` | D2a |
| **D3** | GUARD, LEARN (L-1), vertragsspezifische gewaltfreie Bedingungen, persönliche Vorhaben | D2, B-Gefahrenfenster, C-Absichten |

- Nicht enthalten in D3: „Fraktionsuhren, Verhandlungszusatzwurf“.
- Warum D1a wertvoll ist (Z. 746): „eine echte Reise zu einem benannten Ort, mit PULSE, Population und Gelände unterwegs, oder die Suche nach einem bestimmten Gegenstand“.

### d11 Erzähler- und Extractor-Leitplanken (FD §7.2–7.3)

- Zeile im Suchbereich: „SEARCH AREA here: the brass survey seal may be found here; where and in what state is open. It is not found until Alaric's own search or actions find it; never place it in plain sight unasked.“
- Für Personen: „whether she is here, alive, hurt or willing is open“.
- Verbote: „Anker nie ohne Alarics Handlung erscheinen lassen. Keine Questmonster. Kein „Auftrag erfüllt“ ohne Engine-Zeile. Keine Belohnungen erfinden (N11).“

---

## (e) Wirtschaft und Progression

### e1 Qualitative Rangleitbilder F–S (FE §B1 Z. 320–335; E-R1-A NE Z. 72, ENT-102)

| Rang (Level) | Leitbild [Z] | mögliche neue Handlungsarten [N] |
|---|---|---|
| F (1–14) | „Grundlagen, erste Taten“ | – |
| E (15–29) | „erste Spezialisierung“ (E-Klasse ab L15, Passive 4 Plätze, Rank-Evolution F→E [K]) | – |
| D (30–44) | „Vertiefung: zweite Klassenentwicklung, erste Signaturgegner, Expeditionen“ | „Reaktionen, Schutz anderer, Wirkung gegen deutlich Schwächere“ |
| C (45–59) | „regionale Bedeutung, Lehrerrolle, Signaturtechnik“ | „eigene Technik lehren; benannte Spitzenstücke“ |
| B (60–74) | „Half-Divine-Entwicklung, Domänen“ (Lore: Half-Divine) | „Domänenwirkung, mehr Passive-Plätze“; begrenzter Zahlensprung erst hier prüfen (R3) |
| A/S (75–104) | „außergewöhnliche Seltenheit, Weltwirkung“ | „Titel, Weltfolgen“ |

- **Leitplanken [Z]** (Z. 335): „Höhere Ränge erscheinen in der Welt als **seltene Individuen und kleine Gruppen**, niedrige Gebiete bleiben bei linearen Formeln zahlenmäßig relevant; Seltenheit mächtiger Personen und Gegenstände entsteht über Welt und Herkunft, nicht über Formeln.“
- NE E-R1-A: Die Leitbilder sind „keine festen Freischaltlisten oder Klassenbäume“; „keine universelle geometrische Rangmacht“.

### e2 Organische Klassenentwicklung, Lehrer, E-Techniken (FE §B2 Z. 337–371)

- Grundsatz [Z] (Z. 351): „Keine höhere Fähigkeit allein durch Levelaufstieg. Jede qualitative Entwicklung braucht (1) einen **Rangzugang** (Machtrang erreicht), (2) **Belege** aus tatsächlichem Spiel und (3) einen **Lernmoment** (Lehrer, Quelle, Durchbruch im Kampf, Prüfung), den die Engine bucht.“
- Entwicklungsbelege-Index [N]: `development.skills/deeds/sources/families`.
  - Richtungen brauchen „mindestens **zwei unabhängige Quellen**“.
  - Beim Rangaufstieg bietet die Engine „höchstens drei belegte Richtungen“ an.
- Außergewöhnliche Techniken (E→D, Signatur C) setzen „Lehrer/Quelle + Meisterschaft P5 + Tatbeleg“ voraus.
- [K] Bestand:
  - Lernquellen: Gildenprimer 80 cp, E-Manual 240, E-Stein 800 (FE Z. 444, 489).
  - Techniken aus Quellen (`composeSkill`), Rank-Evolution (`developSkill`).
  - Starkes E-Profil der Simulation: „eine E-Technik aus Quelle (P3)“ (FE Z. 79).

### e3 Rangtabelle (FE §C1 Z. 431–446; E-W1-A, E-R2-A, E-W4-A)

| Größe | F [K] | E [K] | D-Beispiel [X] (Richtung, nicht freigegeben) |
|---|---|---|---|
| Waffe ATK crude/common/fine/superior/exceptional | 6/10/14/18/22 | 8/14/20/25/31 | 11/20/28/35/43 (×1,4) |
| Waffenpreis common/fine/superior/exceptional | 80/140/260/480 | 200/350/650/1.200 | 500/875/1.625/3.000 (×2,5) |
| Lohnrichtwert (Bandviertel) | 30–80 · 90–180 · 200–350 · 350–600 | 100–200 · 200–350 · 350–550 · 550–800 | offen bis E-W2 |
| Material (Bär, Mittel) | 24 | 72 (×3 [K]) | 180 |
| Heiltrank | 30 LP · 24 cp | 53 LP · 74 cp | [N] |
| Lernquelle | Primer 80 | Manual 240, Stein 800 | [N] |

- Datenstruktur [N]: `content/economy.json → rank_table[rank]`.
  - Fehlt eine Ranktabelle (heute D+), „**verweigert** die Profilauflösung statt generisch abzuleiten“.
  - Gespeicherte Einzelstücke und Angebote behalten ihren Snapshot.
- E-W2-C: Einkommensdelle F L12–14 (350–600 cp) gegenüber E L15–17 (100–200 cp) ist belegte Richtwertdifferenz; Entscheidung erst nach natürlichem E-Spiel (OFFEN).

### e4 Sortimente nach Ort und Anbieterprofil (FE §C2 Z. 448–465)

```json
"assortment": {
  "smith":      { "village": { "ranks": ["F"], "max_quality": { "F": "fine" } },
                  "town":    { "ranks": ["F", "E"], "max_quality": { "F": "superior", "E": "fine" } },
                  "city":    { "ranks": ["F", "E"], "max_quality": { "F": "exceptional", "E": "superior" } } },
  "apothecary": { "town": { "restoratives": ["F", "E"] } }
}
```

- Das Profil ist eine Plausibilitätsgrenze der Angebotsvalidierung, „kein Pflichtladen“.
- „Höhere Ware ist nicht verboten: ein **tatsächlich etablierter** spezialisierter Händler oder ein Einzelstück mit Herkunft (C3) kann darüber liegen. Keine Bestandsführung, keine Nachfrage-Simulation, keine Preisdeckel.“
- E-W1-A (NE Z. 128): „Höherwertige Ware nicht grundsätzlich unverkäuflich: tatsächlich etablierte spezialisierte Händler und glaubwürdige Einzelstücke möglich, keine beliebige Verfügbarkeit.“
- A7-Option ① (FE Z. 314): „rangpassende Heiltränke als regulär erhältliche Ware in E-Orten sichtbar machen“ [N], erst nach Beobachtung.

### e5 Herkunft von Einzelstücken (FE §C3 Z. 467–479; E-W1-A W4)

- „Spitzenstücke (D+ und E-exceptional) entstehen vorrangig aus Bossbeute, Erbstücken, Aufträgen und Anfertigung.“
- `provenance.origin`: `loot | heirloom | commission | reward | trader`, dazu `from`, `place`, `turn`, `unique: true`.
- „Herkunft immer gebucht; … ein Einzelstück wird nie durch Board, Lesen oder Erzählung allein erzeugt.“
- G-Bezug (FE Z. 590): „G1 „weltverankert statt gewürfelt“ | deckungsgleich mit W4“.

### e6 Freiwillige Ausgaben, Dienste, Lehrer (FE §C4 Z. 481–493)

| Ausgabe | heute | Planung [X] |
|---|---|---|
| Lernquellen | Primer 80, E-Manual 240, E-Stein 800 [K] | Lehrer mit Rang und Honorar je Technik: F 40–120, E 150–500 je Lerneinheit; Zugang über Ruf/Kontakt/Auftrag |
| Gate-Gebühr | vorhanden [K] | unverändert |
| Heilung/Information | erzählt | Richtwert je Ort: 5–30 cp (F), 20–90 cp (E) |
| Gildenbeiträge höherer Ränge | – | erst ab D [N] |

Grundsatz: „freiwillige Senken; keine Unterhaltspflicht, kein Verschleiß ohne Entscheidung“.

### e7 Anfertigung (FE §C5 Z. 495–499) [N]

- Auftragsarbeit bei Schmied, Gerber, Alchemist: Material/Trophäen (gebuchte Objekte) + Honorar + Zeit.
- Ausgabe im Rang des Materials, „Qualität höchstens die des Handwerkers (Anbieterprofil)“.
- „Kein Spieler-Crafting-Minispiel. Honorar-Richtwert [X]: 40–60 % des Zielpreises“.
- Voraussetzung: natürliche Belege, dass Material sonst nur verkauft wird.
- GPT-E-07: „freiwillige Anfertigung ohne Grind“.

### e8 Belohnungswerte (FE §D1–D4)

- **Questreferenz W3-a (O-D1-A, ENT-169):**
  - `clearSpan(floor) = [ref, ref]` mit `ref = (floor.spans.boss || floor.spans.guard || floor.spans.minion)[0]`.
  - `qtype = floor.reference?.qtype || 'standard'`.
  - Die gezogene Bossstufe des Zyklus „geht nie ein“.
  - XP-Formel [K]: `questXp(level, qtype) = roundHalfUp(level × 15 × Typ) × 5`. Standard: F_K L10 → 1.500 XP, E_K L23 → 3.450 XP; `dangerous` ×1,5.
- **R-A-Faktoren [X]** (FE Z. 540–547):

| Familie | Faktor | Typ |
|---|---|---|
| Erkundung (REACH) | 0,6–0,8 | minor |
| Suche/Bergung | 0,7–1,0 | standard |
| Lieferung | 0,5–1,0 | minor/standard |
| Eskorte | 0,9–1,2 | standard/dangerous |
| Rettung, Schutz | 1,0–1,4 | dangerous |
| Räumung | Board frei im Band | aus Etagenprofil |

- **Gegenstandsrichtwert** [X]: „Lohn + Gegenstandsrichtwert etwa bis zur oberen Grenze des Lohnbands × 1,2“. Höherwertige Ausnahmen gibt es nur gesondert begründet (C3).
  - E-B3-A: „nicht aus gewöhnlichem Board würfeln“.
- **R-C** (FE §D4): Geld × 0,5–0,7 [X] plus gebuchte Lernquelle, belegte Ortskenntnis oder realer Kontakt; ab D Phase 2 [N]. „Keine frei erfundenen mechanischen Belohnungen.“

### e9 Wirtschafts-Nichtziele (FE §C6 Z. 505)

„Globale Angebot-/Nachfrage-Simulation, Pflicht-Engine-Shops, Preisdeckel, Zwangssenken, Unterhaltspflicht, Skalierung nach PC-Level oder Vermögen, pauschale XP-/Beute-Kürzung, rückwirkende Preisänderung.“

---

## (f) Dungeons

### f1 Bestehende Struktur [K] (FE §A2 Z. 99)

- `content/lore.json → dungeons[].living.floors[n] = { slots[], manifest, sealed, pace }`.
- Ein Slot hat `id, role (minion|guard|boss), anchor, species, count, name, type`.
- `establishEvents` schreibt je Ebene `spans: spansFor(content, rank)` aus `rules.living.role_spans` = 0–30/25–50/35–60 % des Rangbands. F1 ergibt damit Diener 1–5, Wächter 4–8, Boss 5–9; E ergibt 15–19/18–22/20–24 (FE Z. 150–151).
- `floorRun` zieht Anzahl und Level deterministisch aus `hash32(seed|root|cycle|level|slot)`. „Der PC-Level geht nirgends ein.“
- Besitzstand (FE Z. 130): „`dungeon.established` ist ein gebuchtes Ereignis. Bereits etablierte Dungeons laufender Kampagnen ändern sich durch neuen Content nicht.“
  - Empfehlung: „obere Etagen als **eigene neue Dungeons**“.
  - Eine tiefere Ebene unter einem bestehenden Dungeon wirkt nur in neuen Kampagnen.

### f2 Etagendatenstruktur E2 (FE §A2 Z. 101–128) – [Z] Struktur, [X] Werte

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
| `spans` | **feste Rollenspannen** je Ebene, optional; fehlen sie, gilt `spansFor(rank)` („bestehende Etagen bit-identisch“). Validierung: im Rangband, `minion.lo ≤ guard.lo ≤ boss.lo`, `boss.hi ≤ Bandende` |
| `with[]` | **gemischte Begegnungen**: weitere Mitglieder derselben Begegnung. O-A4-A: „Gesamtzahl gleichzeitig kämpfender Gegner einschließlich `with` und Gefolge berücksichtigen; in ersten gewöhnlichen Abschnitten überwiegend 1–2“ |
| `retinue[]` | **Bossgefolge**, nur an guard/boss, Level aus der Dienerspanne; „zunächst **höchstens ein Gefolgsmann** je Etage“; „Ein Gefolgsmann wandert nie (kein `wanderSlot`)“ |
| `band` | **Startband** der Teilgruppe; „die Begegnung bleibt eine Gruppe (R2-06 …)“ |
| `reference` | optional veröffentlichbarer Questtyp einer Räumung; „Level wird nie frei gesetzt, sondern abgeleitet“ |
| Anker | „nur vorhandene `monsters.json`-Anker, ökologisch passend (Schamane bei Goblins, Geist in der Gruft); keine neuen Körperpläne in E2“ |

- Der Etagentitel (`title`) gehört zum vorgeschlagenen Format, ebenso benannte Wächter und Bosse über `name`.
- Gildentexte `dungeonText` enthalten „nur Rang-/Gefahrenwörter, keine Slots“ (Z. 128). Auch `slotSay`/`encounterRoster` nennen gemischte Begegnungen, „ohne verborgene Mitglieder zu verraten“.
- **Technische Lücke** (V2 §19 Z. 460; GPT-EV2-04):
  - „Die Slotbindung muss **alle Mitglieder** einer Begegnung (Hauptgruppe, `with`, Gefolge) einer Gruppe zuordnen und Level, Typ und Band je Individuum setzen, unabhängig von der Wortwahl des Erzählers.“
  - Heute „erkennt [der Anwender] den Körperplan an der Artbezeichnung (`speciesAnchor`), und eine zweite Art unter fremder Ref wird eine eigene Gruppe“.

### f3 Beispieletagen V1 (FE §A3 Z. 132–153; BT1) – „kein Content, sondern Prüfkörper“

| Etage (BT1-Titel) | Abschnitte (Slots: Anker, Anzahl) | Boss | optionales Gefolge | Prüfzweck |
|---|---|---|---|---|
| **Tierbau** („Klamm mit Rudel, Keiler, Großkatze, Bärenmutter“) | Wolfsrudel (wolf 1–2) · Keiler (boar 1–2) · Großkatze (feline 1–2) · Wolfsrudel (wolf 1–2) | Bärenmutter (bear) | ein Wolf (MEDIUM) | schwerer Körperplan als Boss |
| **Goblinfeste** („Späher, Krieger mit Schamane, Häuptling als Wächter, Kriegsherr“) | Späher (goblin 1–2) · Trupp (goblin 1–2 + goblin_shaman LONG) · Krieger (goblin 1–2) · Häuptling (Wächter) | Kriegsherr (goblin) | ein Schamane (LONG) | gemischte Gruppe, Fernkämpfer im Rücken |
| **Gruft** („Gebeine, Ghule, Totengeist, Gruftherr“) | Gebeine (skeleton 1–2) · Ghule (ghoul 1–2) · Skelett + Totengeist (spirit LONG) · Ghule | Gruftherr (ghoul) | ein Skelett (SHORT) | Untote, Fernwirkung |

Im Raster wurden zusätzlich 2–3 Gegner je Dienerabschnitt geprüft (`count_raster_standard`).

### f4 Empfohlene erste obere F-Dungeons (V2 §11 Z. 316–328; BT2; FE §A6 Z. 295) [X]

Alle drei sind als **neue eigenständige Dungeons** gedacht, „je eine Kandidatenebene und eine tiefere Ebene (O-A6-C), mit überwiegend 1–2 gleichzeitigen Gegnern je Abschnitt (O-A4-A) und gelegentlichem Nahkampfgefolge (O-A7-A)“.

| Dungeon (BT2-Titel) | Ebene 1 / 2 / 3 | Abschnitte (BT2: Anker, Anzahl, `simul` = gleichzeitig) | Boss + Gefolge | Begründung (V2) |
|---|---|---|---|---|
| **Wolfsklamm** („Rudel, Keiler, Großkatze, Bär als Wächter, Leitwolf“) | F_K / F_H / F_HH | Rudel (wolf 1–2, simul 1–2) · Keiler (boar 1) · Großkatze (feline 1) · **Bär als Wächter** (bear) | Leitwolf („the pack leader“, wolf) + ein Wolf (SHORT); simul 2 | „für alle Klassen geeignet; Bär als Einzelgegner statt Boss (Bär-Boss: Warrior 0 %)“ |
| **Goblinfeste K2** („Späher, Trupp mit Schamane, Krieger, Häuptling, Kriegsherr mit Leibwache“) | F_K / F_H / F_HH | Späher (goblin 1–2) · Trupp (goblin 1 + goblin_shaman LONG; simul 2) · Krieger (goblin 1–2) · Häuptling (Wächter) | Kriegsherr (goblin) + Leibwache (goblin, Nahkampf, SHORT); simul 2 | „Ressourcenetage: ohne Rast 0 %, mit Rast 98–100 %; Fernkampf nur im Trupp“ |
| **Gruft K2** („Gebeine, Ghule, Skelett mit Totengeist, Ghul, Gruftherr mit Skelett“) | F_K / F_H / F_HH | Gebeine (skeleton 1–2) · Ghule (ghoul 1–2) · Skelett + Totengeist (spirit LONG; simul 2) · Ghul (1) | Gruftherr (ghoul) + ein Skelett (SHORT); simul 2 | „verlangt vom Warrior mehr; Geist als Fernkämpfer im Abschnitt, nicht beim Boss“ |

- **Zuordnung** (Orientierung, „keine Sperre“): Ebene 1 für angemessen entwickelte L9–11, Ebene 2 für starke L11–13, Ebene 3 für starke L12–14 oder Gruppen.
- **Quest-XP nach W3-a:** Ebene 1 Boss 10 → 1.500 XP, Ebene 2 Boss 11 → 1.650 XP, Ebene 3 Boss 12 → 1.800 XP (standard).
- **Status:** „V2-Prüfkandidaten, keine fertig freigegebenen Produktinhalte. E2 beginnt mit oberen F-Dungeons.“ (FE Z. 295)
- BT2-Varianten (je eine Änderung): ohne Gefolge, Fernkampfgefolge, 2–3 Diener, 6 oder 4 Abschnitte, Bär als Boss, Kette (keine Rast vor Wächter und Boss).

### f5 Spannenprofile [X] (FE §A3/§A6; BT1/BT2; O-A6-C ENT-166)

| Profil | Diener | Wächter | Boss | Verwendung |
|---|---|---|---|---|
| F_L (nur BT2) | 6–8 | 8–9 | 9–10 | leichtere Gegenprobe |
| **F_K** | 7–9 | 9–10 | 10–11 | Einstieg obere F-Hälfte |
| **F_H** | 8–10 | 10–11 | 11–12 | Kern / Standard für starke L11–13 |
| **F_HH** | 9–11 | 11–12 | 12–13 | tiefere, anspruchsvollere Ebene |
| E_L (nur BT2) | 19–21 | 21–22 | 22–23 | Gegenprobe |
| E_K / E_H / E_HH | 20–22/22–23/23–24 · 22–24/24–25/25–26 · 24–26/26–27/27–28 | | | alle experimentell, zurückgestellt |
| Ist F1 (`spansFor`) | 1–5 | 4–8 | 5–9 | bestehende Einstiegsetagen, unverändert |
| Ist E (`spansFor`) | 15–19 | 18–22 | 20–24 | bestehende E2-Etagen, unverändert |

O-A6-C: „bleiben experimentelle Ausgangswerte, nicht beschlossene Gegnerlevel“.

### f6 Kalibrierbefunde, kompakt (FE §A5; V2 §7–§13)

- Regel aus V1: Eine Etage muss für einen starken Solisten der oberen Bandhälfte „**1–5 Level unter ihm** liegen“ (FE Z. 23).
- **Mit Rast** sind F_K und F_H für starke Solisten kaum gefährlich (83–100 %). „Was den Solisten wirklich fordert: nicht die Gegnerzahl, sondern Rastmöglichkeit, schwere Einzelgegner, Fernkämpfer und die Spannen ab F_HH.“ (V2 Z. 328)
- „Länge allein erzeugt keinen Druck“ (6 statt 5 Abschnitte, V2 Z. 219).
- „Bär als Boss“ in der Wolfsklamm: 0/48/48 (W/M/R) → „Bär als Wächter, nicht als Boss“ (V2 Z. 221).
- Fernkampfgefolge in der Gruft: Warrior 13 % (V2 Z. 217).
- Kette (keine Rast vor Wächter und Boss) in der Goblinfeste: 3/33/30 – „stärkster Ressourcenhebel“ (V2 Z. 222).
- Gruppen aus 3–4 räumen alle Kandidaten ohne Rast zu 93–100 %, ohne Begleitertod (V2 Z. 34, §10).
- Angemessen entwickelte L9 schaffen F_K zu 50–100 %, L7 „meist zu schwer“ (V2 §7.3).
- **Klassenprofile** (V2 §9 Z. 288–294):
  - Warrior: schwach gegen schwere Einzelbosse und Fernkämpfer/Magie.
  - Mage: verliert gegen Fernkampfgefolge im echten Pfad.
  - Rogue: Heimlichkeit ~84 % je Begegnung gegen Wahrnehmung 5, danach echter Hinterhalt.
  - „Die Wolfsklamm ist für alle drei geeignet, die Goblinfeste mit Fernkampfgefolge differenziert stärker, die Gruft verlangt vom Warrior mehr.“
- **Fortschritt:**
  - Ein starker L11-Solist steigt je oberer F-Etage um +4–5 Level und überschreitet oft die E-Grenze (V2 §13). Obere Etagen sind „Inhalt für wenige Durchgänge je Charakter“ (FE Z. 254).
  - E-Solist L26 endet „mit L30–32, also im nicht freigegebenen D-Rang“ (V2 Z. 36).
  - Auf Inhalten 2–6 Level unter sich gewinnen E-Solisten 0 PP (V2 Z. 37).
- **Rast** ist die Hauptressource (FE §A7). Ein Notfalltrank als Hauptaktion schadet (V2 §7.4). Daraus folgt keine Änderung (O-A5-A).

### f7 Bestätigte Entscheidungen zu Dungeons

| ID | Entscheidung (Kern, Wortlaut gekürzt) | ENT | Quelle |
|---|---|---|---|
| E-D1-A | „mehr artgerechte, sinnvoll über Abschnitte verteilte Begegnungen, gelegentlich ein passender Gefolgsmann beim Boss … Kein Pflichtgefolge, keine universelle Raum-/Kampffolge … Kein pauschaler Bossbuff, keine PC-/Party-Skalierung und keine Änderung der Dungeon-PULSE-Chance.“ | ENT-99 | NE Z. 48 |
| E-D2-A | „Zusätzliche statische Weltinhalte … eigene fest etablierte Etagen-/Populationsprofile statt globaler Anhebung von role_spans. Neue Etagen oder Dungeons, keine Pflichtfolge. Gebiet, Ökologie und Individuen bestimmen Schwierigkeit, nicht PC-Level, Party oder Entfernung. Kein neuer starrer Levelzugangsriegel; bestehende Gate-/Kapazitäts-/Zugangsregeln und glaubwürdige Gefahrenhinweise bleiben.“ | ENT-100 | NE Z. 56 |
| E-D3-A | bestehende F1/E2-Etagen, Slot-/Zyklusidentitäten und Welthierarchie unverändert | ENT-101 | NE Z. 64 |
| O-A1-A | „Erste Einführung in neuen eigenständigen Dungeons, optional später über Weltanker. Bestehende Einstiegsdungeons bleiben mechanisch unverändert“ | **ENT-162** | FE Z. 646 |
| O-A2-A | „schwere Körperpläne (z. B. Bär) zunächst als Wächter oder Einzelgegner mit vergleichsweise leichterem Boss … tatsächliche Körperpläne und Aktionsökonomie statt Level allein kalibrieren“ | **ENT-163** | FE Z. 650 |
| O-A3-C | mehrere realistische Spielweisen; Quoten „Orientierung, keine Freigabewerte“ | **ENT-164** | FE Z. 654 |
| O-A4-A | „überwiegend 1–2 gleichzeitig kämpfende Gegner je gewöhnlichem Abschnitt, gemischte Teilgruppen mitzählen. Gelegentlich passende größere Begegnung zulässig; systematisch größere Gruppen eher für schwierigere Inhalte. Keine universelle Gegnerquote“ | **ENT-165** | FE Z. 658 |
| O-A6-C | F_K/E_K zuerst, F_H/E_H tiefer; „experimentelle Ausgangswerte“ | **ENT-166** | FE Z. 662 |
| O-A7-A | „überwiegend geeignetes Nahkampfgefolge, nicht bei jedem Boss. Fernkämpfer/Schamanen später bewusst nach Ökologie und Schwierigkeit einsetzen; nicht dauerhaft ausschließen“ | **ENT-167** | FE Z. 666 |
| O-A5-A | Tränke/Defensive natürlich beobachten; „Schutz von Verbündeten als spätere mögliche qualitative Erweiterung“ | **ENT-168** | FE Z. 670 |
| O-D1-A | W3-a: untere Bossgrenze als Punktspanne; „Kein Spoiler konkreter Gegnerwerte“ | **ENT-169** | FE Z. 674 |
| O-D2-A | E-NPC-Erstausrüstung 10/60/25/5/0 | **ENT-170** | FE Z. 678 |
| O-B1 | Klassenwirkung von Taten **offen** | ENT-171 | FE Z. 682 |
| O-W1 | Einkommensdelle beobachten | ENT-172 | FE Z. 686 |
| GPT-E-07 | E liefert den Rahmen, G die besonderen Inhalte; „keine konkurrierenden Lern-, Ausrüstungs-, Handwerks- oder Tatensysteme“ | ENT-173 | FE Z. 696 |
| O-V2-1-A+C | kein L29-Cap, keine XP-Kürzung; „Keine Freigabe von D-Skills, D-Ausrüstung, D-Aufträgen, D-Dungeons“; „E2 zunächst mit neuen oberen F-Dungeons; obere E-Dungeons bleiben experimentell“ | **ENT-187** | V2 Z. 389 |
| O-V2-2-C | „Keine erzwungene rastlose Abschnittskette …; Tatsächliche Gefahren oder glaubwürdige räumliche Umstände können Rast erschweren, nicht eine unsichtbare Sperre. Gezielte rastlose Strecken erst nach natürlichen Belegen“ | **ENT-188** | V2 Z. 393 |
| O-V2-3-C | „Startbänder je Individuum/Teilgruppe aus Raum, Gegnern und tatsächlicher Annäherung; SHORT für Nahkämpfer und MEDIUM/LONG für Fernkämpfer nur typische Orientierung … Keine automatische Positionierung anhand von PC-Klasse, Level oder Stärke. E2-Content mit festen plausiblen Aufstellungen und echter Ankunft/Annäherung prüfen“ | **ENT-189** | V2 Z. 397 |
| O-V2-4-C | Fernkampfgefolge später „abhängig von Dungeon, Bosskörperplan, Gesamtschwierigkeit, Zahl gleichzeitiger Gegner und natürlichen Belegen. Keine universelle Etagen- oder Ranggrenze; passende Goblin-/Schamanenkombination auch im F-Rang später möglich. Keine obligatorischen Gefolgsleute“ | **ENT-190** | V2 Z. 401 |
| GPT-EV2-01 | Startband der Simulation (Warrior/Rogue SHORT, Mage MEDIUM) ist „keine klassenabhängige Weltregel“ | **ENT-191** | V2 Z. 407 |
| GPT-EV2-02 | Begleiterwachstum individuell statt als Summe ausweisen | **ENT-192** | V2 Z. 411 |
| GPT-EV2-03 | Rangübertritte aus Kampf- und Quest-XP getrennt erfassen; „Nach E→D keine Balanceaussage über nicht freigegebene D-Inhalte“ | **ENT-193** | V2 Z. 415 |
| GPT-EV2-04 | gemischte Begegnungen am echten Slotpfad abnehmen; „Bestehende Einstiegsetagen unverändert“ | **ENT-194** | V2 Z. 419 |

### f8 Checkliste: Vorgaben für neue Dungeons (aus f7 und FE/V2 abgeleitet)

1. **Neuer eigenständiger Dungeon**, optional später an einen Weltanker geknüpft. Bestehende Dungeons und Etagen bleiben unverändert (O-A1-A, E-D3-A).
2. **Feste Spannen** je Ebene (`spans`), Ebenenfolge Einstieg F_K → Kern F_H → tiefer F_HH. Keine Abhängigkeit von PC- oder Partylevel (FE §A2; O-A6-C).
3. **Fünf Abschnitte** in den Prüfkörpern: vier Diener-/Wächterbegegnungen und ein Boss. Die Zahl ist kein Muss; 4 oder 6 Abschnitte wirken kaum anders (FE §A3; V2 §7.2). Ruhige Abschnitte vergibt das Produkt über `pace` (Anhang A).
4. **Je gewöhnlichem Abschnitt überwiegend 1–2 gleichzeitig kämpfende Gegner**, gemischte Teilgruppen mitgezählt; gelegentlich eine größere Begegnung (O-A4-A).
5. **Schwere Körperpläne** (Bär) **als Wächter oder Einzelgegner**, nicht als Boss einer Soloetage. Ein Bär als Boss bleibt nur als „ausgewiesene Gruppenetage“ denkbar (O-A2-A; FE §A5.7, §A6 Nr. 4).
6. **Bossgefolge gelegentlich und zuerst im Nahkampf**, höchstens ein Gefolgsmann je Etage. Gefolge wandert nie. Fernkampfgefolge (Schamane, Geist) zunächst nur in Diener-Abschnitten bzw. in tieferen Varianten (O-A7-A, O-V2-4-C; FE Z. 123; V2 Z. 324).
7. **Ökologisch passende Zusammensetzung** aus vorhandenen Körperplänen („Schamane bei Goblins, Geist in der Gruft“); keine neuen Körperpläne in E2 (FE Z. 126).
8. **Startbänder** aus Raum und tatsächlicher Annäherung, feste plausible Aufstellungen; nie nach PC-Klasse (O-V2-3-C).
9. **Rast** bleibt möglich; keine unsichtbare Sperre. Erschwernis nur durch tatsächliche Gefahren oder glaubwürdige räumliche Umstände. Rastfreiheit ist eine freiwillige Tat (O-V2-2-C).
10. **Questreferenz** der Räumung W3-a aus der unteren Bossgrenze, `reference.qtype` nach veröffentlichbarer Gefahr. Gildentexte ohne Slot- oder Gegnerspoiler (O-D1-A; FE Z. 128).
11. **Benennung:** Etagentitel (`title`) und benannte Wächter/Bosse (`name`) sind vorgesehen.
12. **G-Anknüpfung:** neue Dungeons als „natürliche Träger eines Gründungsmerkmals (G4-B) oder einer Weltankerverknüpfung (G2-B)“; „E liefert die Spannen-, Gefolge- und Bosskalibrierung, G das Besondere“ (V2 Z. 364).
13. Bosssignaturen kommen „erst mit KAMPF-04“ (FE Z. 587).
14. **Vor breiter Einführung:** mindestens eine obere F-Etage natürlich solo (mindestens zwei Klassen, Rogue mit Hinterhalt) und in Gruppe; Abnahme am echten Slotpfad (FE §6 Z. 721; GPT-EV2-04).
15. **Keine D+-Dungeons**; obere E-Dungeons zurückgestellt (O-V2-1-A+C).

### f9 Dungeon-PULSE, Spuren, Wanderdiener (FB, FE)

- Dungeon-PULSE bleibt unverändert: Basis 15 %, Serie, DUNGEON-AHEAD-Züge ohne Wurf (U3-A; FB Z. 552).
- Dungeon-Spur 2A (FB Z. 326, 557): nennt höchstens „Art des nächsten freien **Minion**-Slots dieser Ebene und dieses Zyklus“; „nie Guard, Boss, Anzahl, Stufen, Räume“.
- Wanderdiener während der Rast: In der Simulation bringt der Gefahrenanteil von 30 % „ein freier Diener kommt“. Unterbrechungen sind selten (höchstens 0,07 je Expedition) (FE Z. 161; V2 Z. 208).

### f10 Offene Punkte und Belege vor Freigabe (FE §6 Z. 715–728; V2 §18 Z. 438–448)

- natürliche obere F-Etage solo und in Gruppe;
- natürlicher E-Charakter L25+ (bisher keiner);
- Tranknutzung in ≥ 3 Dungeonläufen;
- Heranschleichen und Ankunftsband über den GO-Pfad des Erzählers;
- Erzählerextraktion gemischter Begegnungen („Gefolge anderer Art“);
- Rückzug, auch in der Gruppe.

---

## (g) Monster

### g1 Populationen und Habitate

- **Weltbeleg draußen** (FB §4.1 Z. 327): „etablierte Population des Gebiets (`places[].population`, Lebensraum der Abstammungskette)“; ausgeschlossen sind „erfundene Arten; Stufen bleiben Gebietswerte“. Beispiel: „it may point to the reed-flat wolves known in this area“ (Z. 333).
- **Harmlose Lebewesen** (Z. 329): „harmlose Lebewesen einer Population mit `threat: false`“; Angriff ist durch die Firewall ausgeschlossen.
- Abnahme 2A (FB Z. 557): „draußen nur etablierte Populationen; ohne Beleg heutiger Text“.
- **Questkreaturen** (FD Z. 212): Bindung „mit `anchor` im Habitat der Population“; Entstehung mit „Population, `individual_rank`“; offengelegt werden „Art, Merkmal, Population“.
- **Jagdzählung** (FD §9.2): Anrechenbarkeit nach „Population, Alter, Fenster, Tod nach Annahme“; exklusiver Schlüssel `population:<id>`.
- **Population bestimmt den Questtyp:** „Population Wölfe im Gebiet belegt → standard“ (FD Z. 656). Level aus der „Populationsspanne am oder über dem Ankerort“ (FD Z. 346).
- **Eigene Population an Orten:** Ein Bau liegt „in einer Höhle mit eigener Population“ (FD Z. 665).
- **Dungeonpopulation:** Slot-Arten je Ebene und Zyklus; Dungeon-Spur nur auf Minion-Art (f9).
- **E-D2-A:** „eigene fest etablierte Etagen-/Populationsprofile statt globaler Anhebung von role_spans“ (NE Z. 56). Auch obere Bandhälften sollen also über feste Profile erscheinen.

### g2 Körperpläne

- In E2 nur vorhandene Anker, ökologisch passend, keine neuen (FE Z. 126).
- In den Plänen verwendet: `wolf`, `boar`, `feline`, `bear`, `goblin`, `goblin_shaman`, `skeleton`, `ghoul`, `spirit` (BT1/BT2). Alle existieren in .277 `monsters.json` (Anhang A).
- „Bosskörperplan und Gefolge sind die stärksten Einzelhebel“ (FE Z. 26, §A5.7).
- O-A2-A: „tatsächliche Körperpläne und Aktionsökonomie statt Level allein kalibrieren“.
- Technik: Der Produktanwender bestimmt den Körperplan aus der **Artbezeichnung** (`speciesAnchor`); „goblin caster“ wurde zu `goblin` (V2 Z. 84, §19).

### g3 Ökologie-Aussagen (Wortlaut)

- „Gebiet, Ökologie und Individuen bestimmen Schwierigkeit, nicht PC-Level, Party oder Entfernung.“ (NE Z. 56)
- „mehr artgerechte, sinnvoll über Abschnitte verteilte Begegnungen“ (NE Z. 48)
- „ökologisch passend (Schamane bei Goblins, Geist in der Gruft)“ (FE Z. 126)
- „Fernkämpfer/Schamanen später bewusst nach Ökologie und Schwierigkeit einsetzen“ (FE Z. 666)
- „Fernkampfgefolge nach tatsächlicher Schwierigkeit und Ökologie“ (V2 Z. 399)
- „Höhere Ränge erscheinen in der Welt als seltene Individuen und kleine Gruppen, niedrige Gebiete bleiben … relevant“ (FE Z. 335)
- U12-B (NB Z. 124): „Spuren können auf Population/Slot, vergangenes Geschehen, harmlose Kreatur, Entdeckung oder Atmosphäre verweisen; keine verborgenen Gegner/Boss-/Raumspoiler.“
- Ressourcen in Dungeons: Ressourcenknoten mit `gatherEvents`, „Knoten erschöpft bis Reset“ (FD Z. 692).

### g4 Individuen, Ränge, Einzelziele

- `individual_rank` an Kreatur- und Personenankern, z. B. „Bandit mit der Narbe … `individual_rank: E`“ (FD Z. 715). Tat: „Erlegen eines gebundenen E-Einzelziels“ (FD Z. 635).
- Alpha bzw. Leitwolf als benanntes Individuum einer Population (Greymane). Ein geflohenes gebundenes Individuum ist eine Quelle für einen Folgeauftrag (FD Z. 610, 730).
- Seltene Individuen (G3-B) verändern einzelne Begegnungen (V2 Z. 364; G-Inhalt, nicht hier).
- Taten (FE §B3): Erstbezwingung eines benannten Wächters oder Bosses „erstes Mal in dieser Welt“.

### g5 Sapiente Gegner

- Für Goblins, Banditen und andere vernunftbegabte Gegner gibt es in B–E **keine eigene Regel**.
- Goblins erscheinen als Körperplan mit sozialer Gliederung: Späher, Trupp, Krieger, Häuptling (Wächter), Kriegsherr (Boss), Schamane, Leibwache (BT1/BT2).
- Banditen und Wegelagerer sind **Personen** (Personenanker, NPC-Regeln), keine Kreaturen. Beispiele:
  - „Banditen verraten ihn“ (FD Z. 715);
  - „Fünf Bewaffnete versperren die Straße“ (FB E2);
  - „Alaric rettet Marta vor Wegelagerern“ (FC Z. 508).

### g6 Kapitulation, Verhandlung, Flucht

- **Kapitulation:**
  - als gewaltfreie Bedingung nur vertragsspezifisch ausgeschrieben: „Anführer kapituliert gebucht und Gruppe verlässt die Furt dauerhaft“ (FD Z. 721);
  - „Kapitulation gibt weiterhin kein Kill-/Defeat-XP“ (ND N6 Z. 88);
  - Schicksal `surrendered` in der gemeinsamen Kampfgeschichte; „Flucht, Kapitulation, Tod und unklarer Ausgang nicht gleichsetzen“ (FC Z. 155, 179).
- **Verhandlung:**
  - „keine Freigabe des zurückgestellten Verhandlungszusatzwurfs“ (ND Z. 88);
  - D3 enthält ihn nicht (FD Z. 743);
  - „Rettung durch Heimlichkeit/Verhandlung“ ist eine mögliche ausgeschriebene Endbedingung (ND Z. 88);
  - in der Simulation nicht abgebildet (FE Z. 174).
- **Flucht von Kreaturen:**
  - „Greymane flieht verletzt → kein Kill; später Folgeauftrag möglich“ (FD Z. 714);
  - „bloße Flucht aus einem Kampf oder erzählter Abzug belegt keine dauerhafte Sicherheit“ (ND N6).
- **Flucht Alarics** (V2 §3 Z. 108, §7.5): Die Produktflucht gelingt, wenn sie rechtzeitig versucht wird. XP gibt es nur für vorher besiegte Gegner, keine PP. „der Begleiter entkommt nicht mit, er bleibt im Modus „wait“ am Ort zurück“.

### g7 Beobachtung, Spuren, Heimlichkeit

- Spielarten-Haltung „ignore / observe / follow up“ (FB Z. 344).
- Wache mit Erkennungsprüfung gegen Verborgenheit: Wölfe „auf MEDIUM gesehen, kein Hinterhalt“ (FB E7 Z. 494).
- Spuren lesen und Tieren folgen: „Spuren lesen (Suche), Hirten fragen, Wölfen folgen“ (FD Z. 665). Ermittlung durch „nachts beobachten“ (FD Z. 681).
- Rogue-Heimlichkeit über die Produktprobe (AGI/(AGI+5) gegen Wahrnehmung): etwa 84 % gegen Wahrnehmung 5 (V2 Z. 292; FE Z. 159).
- Heranschleichen außerhalb eines Kampfes „läuft im Produkt über einen erzählergestützten GO-Pfad mit Detection nach bestätigter Ankunft“ (V2 Z. 139).
- Schutz anderer und Kontrolle gibt es als Mechanik nicht: „alle Defensivwirkungen wirken auf den Handelnden“ (FE Z. 379; V2 Z. 362).

---

## (h) Verbote und Leitplanken, die Weltinhalte begrenzen

| Thema | Leitplanke (Wortlaut bzw. Kern) | Quelle |
|---|---|---|
| Simulation | „Keine autonome Vollsimulation, keine Uhren (U10), keine zweite Zustandsbank (ENT-08), keine Pflichtquest (ENT-06)“ | FB Z. 50 |
| | „Kein neues Uhrensystem und keine autonome Fraktionssimulation jetzt … kein Drehbuch, keine laufenden Agenten, keine zweite Zustandsbank“ | NB U10-A Z. 108 |
| | „keine zusätzlichen Modellaufrufe, kein zweiter Würfel, keine Hintergrundprozesse“ | FB Z. 41 |
| | Ausbreitungssimulation von Wissen ausgeschlossen | FB Z. 414 |
| | „Keine permanente Simulation oder automatische Erzeugung konkreter NPCs, Waren, Preise oder Aufträge“ | NB U8-B |
| | „Autonome Agenten, Tagesroutinen und Fraktionsuhren nicht freigegeben“ | NC Z. 145; FC Z. 640 |
| Weltwahrheit | Gerüchte „nie Privat- oder Geheimwissen, keine Engine-Verfälschung“; keine Engine-Gerüchte mit gewürfelter Wahrheit (ENT-20) | FB Z. 52, 416 |
| | „Das Alter allein bestimmt keinen Ausgang, keine Verschlimmerung und keine neuen Tatsachen.“ | FB Z. 450 |
| | Weltbeleg: keine erfundenen Arten; keine Guard-, Boss-, Anzahl-, Stufen- oder Raumspoiler | FB Z. 326–327; NB U12-B |
| | seltene Spielart: „keine freie Beute (Abgrenzung G, WELT-07)“ | FB Z. 346 |
| Spielerhoheit | „kein automatischer Handel, kein Betreten, Folgen oder Umweg (U1); ein ignorierter Hinweis ist keine Handlung (C6)“ | FB Z. 51 |
| | Hinweis ist „nie Anwesenheit“; Hinweise nur aus Alaric bekanntem Wissen; NPCs brauchen einen plausiblen Erwerbsweg | FB Z. 145–146 |
| NPC | „Keine Quote, kein Teleport, keine automatische Anwesenheit oder Quest“ | NB U4-B |
| | Absicht: „Nie automatische Anwesenheit, Bewegung, Teleport oder Tagesplan“ | FC Z. 333 |
| | keine Beziehungspunkte, Romanzenpfade, automatischen Freundschaften, Privatquests | FC Z. 51 |
| Quests | verboten: „formale Privatquests (ENT-06); künstliche Beweisobjekte, Pflichtgespräche und Pflichtberichte; starre Questabläufe (ENT-02); „Engine bucht zuerst“ (ENT-24); eine zweite Zustandsbank; Questmonster beim Boardlesen; automatische Anwesenheit von NPCs; Prosa als Erfüllung“ | FD Z. 110–118 |
| | unverändert bleiben: Kampf-XP, Jagdzählung, Räumung, Bossloot, Lohnrichtwerte, Beförderungsanforderung 5 Verträge | FD Z. 120–126 |
| | Boardlesen: „kein Erzeugen von Questmonstern, keine Veränderung etablierter Weltfakten, Eigentümer oder Ortswechsel“ | ND N2 Z. 56 |
| | „Kein Pflichtauftrag/keine Pflichtquote“; „Gilde nicht allwissend“ | ND N10 Z. 120 |
| | keine automatische Geld-, Rang- oder Rufstrafe | ND N12 Z. 136 |
| | kein allgemeines Questframework bzw. keine Skriptsprache | FD Z. 136; ND Z. 36 |
| Dungeon/Balance | „Keine Änderung bestehender Etagen, Gegnerprofile, XP-/PP-Regeln, Preise, Lohnrichtwerte oder der Dungeon-PULSE-Chance; keine D–S-Werte als Produktwerte; keine PC-/Party-Skalierung; keine Pflichtausgaben, Preisdeckel oder Engine-Pflichtshops.“ | FE Z. 45 |
| | „Kein Bossbuff, keine Skalierung nach PC oder Gruppe, keine PULSE-Änderung.“ | FE Z. 73 |
| | „Kein neuer starrer Levelzugangsriegel“ | NE E-D2-A |
| | keine Freigabe von D-Skills, D-Ausrüstung, D-Aufträgen, D-Dungeons; keine erzwungenen rastlosen Ketten; keine Klassenautomatik bei Positionen; keine Pflichtgefolgsleute | O-V2-1…4 |
| Progression | „Keine höhere Fähigkeit allein durch Levelaufstieg“; keine geometrische Rangmacht, keine Klassenbäume | FE Z. 351; NE E-R1-A |
| | E-NPC: „kein PC-Scaling“, keine Beute- oder Wertvermehrung, keine automatische Aufwertung bestehender Begleiter | FE Z. 418–423; O-D2-A |
| Wirtschaft | Nichtziele siehe e9; Einzelstück nie aus Board, Lesen oder Erzählung allein; „Keine frei erfundenen mechanischen Belohnungen“ | FE Z. 505, 479, 572 |
| | keine konkurrierenden Lern-, Ausrüstungs-, Handwerks- oder Tatensysteme zwischen E und G | GPT-E-07 |
| Budget | je offenem Fenster höchstens „PULSE-Zeile plus höchstens zwei kurze Zusatzzeilen“ | FB Z. 167 |
| | soziale Inhalte „ersetzen vorhandene Pflichtzeilen … nie als weiterer ungedeckelter Pflichtabschnitt“; der Dungeon-Pflichtteil liegt schon heute bei 2059–2174 Tokens gegen ein Budget von 1400 | FC Z. 29, 80 |
| | Board-Systemprompt +500–800 Tokens (D1a) | FD Z. 69, 893 |

---

## (i) Status je Punkt

| Bereich | Punkt | Status | Beleg |
|---|---|---|---|
| Reise | ein PULSE-Fenster je Zug; .269-Chance außerhalb von Dungeons; Dungeon 15 % + Serie | IMPL (Bestand), bleibt (U3-A) | FB §1.1; NB U3 |
| | .181 Reisestopp bei **jedem** offenen Reisefenster; .270 G2 Stoppauflösung (Straßenort/Reichsstraße) | IMPL (Bestand), soll durch 1A ersetzt werden | FB Z. 33, 184, 195 |
| | F1-a: Dungeonwege ohne Reisefenster | IMPL (Bestand), soll durch U2 ersetzt werden | FB Z. 215–216; NB U2 |
| | D9-Fallen in Wegreihenfolge, Fallenhalt | IMPL (Bestand) | FB Z. 103, 234 |
| | K3 organisches Ortswissen; K1.4/R2-04 Eintrittsgruppe | IMPL (.277) | FB Z. 60–61; FD Z. 78, 83 |
| | 1A Halt/Durchgangspunkt, 1B kombinierte Dungeonreise, 1C Stadtorte, 1D Wache/Lager, 1E Diagnose | BEST; laut V2/G in paralleler Entwicklung .278 (nicht abgenommen) | FB §3; V2 Z. 5, 53 |
| | Entfernungs-, Reisezeit- oder Wegenetzmodell | nicht Gegenstand von B–E (OFFEN) | – |
| Siedlung | `outdoorsInTown`, `crowdCount`, `settlementLife`, Anbieterarten mit Mindestgröße | IMPL (Bestand) | FB Z. 244–255; FE Z. 452 |
| | Paket 2 (Weltbeleg, Spielarten, Ortsmotive, Motivgedächtnis, Wiederbegegnung, Gesprächsschutz, Hinweisplatz) | BEST, nicht implementiert (nach K-3 und C-0) | FB §4, §8 G-4 |
| | 3A Gerüchte `publicMatters` | BEST, nach Paket 2 (B3a) | FB §5.1, §11 |
| | 3B Entwicklungsstände | Richtung BEST, Umsetzung nur nach Bedarfsbeleg | FB §5.2 |
| | 3C Kalender | BEST (U8-B), „später mit G“; Parameter OFFEN | FB §5.3, Z. 625 |
| NPC | K1.2 Namenswissen, R2-07 `momentsWith`, R2-03 `companionsHere` | IMPL (.277) | FC Z. 12 |
| | C-0 Karten, `sharedHistory`, Begleiterblock, Salienz, Rollen- und Treffpunktschutz | BEST; .278 (nicht abgenommen) | FC §9.1; V2 Z. 5 |
| | C-1 Haltungsnotizen, `attitude kind/evidence`, soziale Spanne | BEST, nicht implementiert | FC §9.2 |
| | C-2 `plan`, `cHints` (mit B2) | BEST | FC §9.3 |
| | C-3 Einladung mit Geschichte, `agenda`-Zeile | BEST | FC §9.4 |
| | C-4 Erinnerungskorrektur, `#npc pin`, Bogengedächtnis NPC-10, Notizen zwischen Begleitern | OFFEN (nur bei Bedarf, eigene Entscheidung) | FC §9.5; C-F6-B |
| | Uhren, Agenten, Tagespläne | abgelehnt bzw. zurückgestellt | U10-A |
| | E-NPC-Erstausrüstung (E1) | BEST (O-D2-A), separat zu beauftragen | FE Z. 678 |
| | Begleiterentwicklung E7 | OFFEN [N] (E-N2-A) | FE Z. 425 |
| Abenteuer | Jagden, Räumungen, Board .208, Beförderung 5 Verträge, ruhende Liefer-/Eskorte-Altprofile | IMPL (Bestand) | FD §1.3; O12-B |
| | D1a, D1b, D2a, D2b, D3 (Vertrag v2, Anker, Bausteine, T1, Bericht, N10, Taten, GUARD/LEARN) | BEST (N1–N14, O1–O12), nicht implementiert | FD §14, §17 |
| | gemeinsamer D/G-Ankerkern (O-G1-A) | BEST | FD Z. 12, 201 |
| | Gegenstand bei Teilabschluss; Zuordnung überlappender Mehrzielverträge (GPT-D-04); hybride/offene Ermittlungen; Detailbedingungen gewaltfrei | OFFEN | O8-A; FD Z. 871; O10-C; O11-B |
| | konkrete Geld-/XP-Spannen, Typfaktoren, Gegenstandsränge, Boardverteilung, frühere Boardgenerierung, Pflicht-L1-Frage, Altprofil-Stilllegung | OFFEN | ND Z. 163 |
| Wirtschaft/Progr. | F/E-Tabellen, Preise, Löhne, `questXp`, P1–P5, E-Klasse L15, Rank-Evolution, Primer/Manual/Stein | IMPL (Bestand) | FE §C1, §B2 |
| | W3-a Questreferenz (E1) | BEST, separat zu beauftragen | O-D1-A |
| | R-A, T1, Gegenstand ≤ fine (E3) | BEST (mit D1a/D2) | E-B1–B3; FE §D2 |
| | Rangleitbilder D–S | Richtung BEST, keine Mechanik; D+ nicht freigegeben | E-R1-A |
| | Rangtabelle `economy.json`, Entwicklungsbelege-Index, R-C, Anfertigung | [N] | FE §C1, §B2, §D4, §C5 |
| | Sortimente, Einzelstücke mit Herkunft, Lehrerhonorare, Dienste | Rahmen BEST (E-W1-A), Werte [X] | FE §C2–C4 |
| | Taten aufzeichnen | BEST (D2b/E4); Klassenwirkung OFFEN (O-B1) | FE §B3 |
| | Einkommensdelle, Meisterschaftstempo, Tränke | OFFEN, beobachten (E-W2, E-K2, O-A5) | FE §5–6 |
| Dungeons | living dungeons (Slots, `role_spans`, `floorRun`, `wanderSlot`, Zyklen) | IMPL (Bestand) | FE §A2 |
| | E2-Datenstruktur (`spans`, `with`, `retinue`, `band`, `reference`) | Richtung BEST, nicht implementiert | FE §A2; V2 §19 |
| | Wolfsklamm, Goblinfeste K2, Gruft K2 | empfohlene Prüfkandidaten [X], **nicht freigegeben** | FE Z. 295; V2 §11 |
| | obere E-Dungeons | zurückgestellt (O-V2-1) | V2 Z. 389 |
| | Fernkampfgefolge, gezielte rastlose Strecken, Bär-Boss als Gruppeninhalt | später, nach Belegen und Entscheidung | O-V2-2/-4; O-A2-A |
| Monster | Populationen mit Gebiet/Habitat, `threat`-Flag (laut FB) | IMPL (Bestand) | FB Z. 327–329 |
| | Weltbeleg 2A (Population, Slot) | BEST (Paket 2) | FB §4.1 |
| | Kreaturanker (`creature`, DEFEAT_ONE) | BEST (D2) | FD §3.2 |
| | Verhandlungszusatzwurf | zurückgestellt | ND N6; FD Z. 743 |
| | Schutz anderer, Kontrolle | nicht vorhanden; spätere Option | FE Z. 379; O-A5-A |

**Hinweis zum .277-Stand:**
- C, D, E und V2 nennen .277 „technisch abgenommen“ mit „GPT-Diffreview: GO mit Beobachtungsvorbehalten“ (FC Z. 12; FD Z. 16; FE Z. 28).
- `03_AKTUELLER_PROJEKTSTAND.md` (Kopf) sagt noch „Unabhängiger GPT-Diffreview steht aus“.
- `testrun_10b/README.md` meldet User22 auf .277 mit einem natürlichen Zwischenstand. Status 03 hinkt also nach.

---

## (j) Beispielnamen in B–E

> **Alle Namen sind Beispiele aus den Plänen und kein Kanon für Forschung I.** Die Spalte „Herkunft“ unterscheidet:
> - **P277**: Name existiert im .277-Produktcontent (`content/lore.json`, `monsters.json`), wird in den Plänen aber nur als Kulisse benutzt.
> - **NAT**: Name stammt aus natürlichen Testläufen bzw. Fixtures und wurde vom Modell im Spiel erzeugt; kein Content.
> - **PLAN**: reines Planbeispiel bzw. synthetisch.
> - **SIM**: Prüfkörper der Simulation.
>
> Die Herkunft wurde lesend gegengeprüft (Content per `git show cd5a9536:…`, Testläufe per `grep`).

### j1 Orte, Gebiete, Dungeons

| Name | Fundstelle(n) | Herkunft |
|---|---|---|
| Ashbridge (+ Gildenhalle `loc.ashbridge.guild_hall`, „Ashbridge-Straße“) | FB E11, Probe u1; FC Z. 351 | P277 (Stadt im Reich Duskreach) |
| Duskreach („Duskreach-Straße“) | FB E2 Z. 489 | P277 (Reich) |
| Mossback Warrens („Warrens“) | FB Z. 175, E2 | P277 (Goblin-Dungeon bei Ashbridge) |
| Old Crown Catacombs („Catacombs“, „Friedhofsweg“) | FB Z. 109, E3/E4 | P277 (Untoten-Dungeon bei Alderwatch); „Friedhofsweg“ PLAN |
| Alderwatch (`loc.alderwatch.two_stools`) | FC Z. 315 | P277 (Stadt, Valedorn Crown) |
| Glassmere (Gildenhalle, „comes through Glassmere most weeks“) | FC Z. 367, 482; FD §3.1 | P277 (Stadt, Caelreth) |
| Caelreth (`loc.caelreth.old_workings.shaft`) | FD Z. 262–263 | P277 (Reich); „old workings“ PLAN |
| Glimmerdeep Grotto (F1, „Kristalle aus Glimmerdeep“) | FC §4.2/§4.9/§7; FD Z. 692; FE Z. 242 | P277 (Kristallhöhlen-Dungeon bei Glassmere) |
| Bricklane Crossroads (`loc.bricklane_crossroads`, „Kreuzung“) | B-Probe u1 / FB Z. 181 | Probekulisse (Name aus Testarchiv) |
| Two Stools | FC §4.6, K-05, P-01 | NAT (User18) |
| Copper Kettle (Wirt) | FB E11/E12 | NAT (User15/Forschung B) |
| Millpond („Millpond Gnashers“, „millpond sluice“, „mill-road sheep job“) | FC Z. 339–340 | NAT (User18) |
| „Thin the Barrow Ghouls“ (Vertrag) | FC Z. 210 | NAT (User21) |
| Mühle, „Charcoal track“, Reusen/Ufer, Schilf/„reed-flat“, Sturzbach/Brücke vor dem Tor, Felsüberhang, Stadtrand | FB §7 | PLAN |
| the old workings/Tagebau, Schacht, „collapsed tally hut“ | FD §3.1, §13.4–13.5 | PLAN (Forschung D) |
| Grenzstein am Hohlweg, Hütte des Köhlers, Ostfurt, „Nördlicher Wald“, Bau des Rudels (Höhle), verschüttete Quelle (Hügel), kranker Brunnen, Ruinen, Furt/Furtwache, Pass/Passhütte/Kloster, Friedhofsgebiet, „Zoll an der Furt“, Mühle | FD §13 | PLAN |
| „the ford“ („ford rescue“, Tam an der Furt) | FC Z. 354, 485 | PLAN (synthetische Fortsetzung) |
| Tierbau (Klamm), Goblinfeste („untere Gänge“/„lower galleries“, `loc.goblinfeste.l3`), Gruft | FE §A2–A3, §B3, §C3; BT1 | SIM |
| Wolfsklamm, Goblinfeste K2, Gruft K2 | FE Z. 295; V2 §11; BT2 | SIM (empfohlene Kandidaten) |

### j2 Personen (NPCs)

| Name | Rolle im Plan | Fundstelle | Herkunft |
|---|---|---|---|
| Alaric | Spielercharakter | überall | Produktprotagonist |
| Doran | Begleiter, mage; Wache in E7; Lehrer-/Taten-Beispiel-ID | FB E7; FC §4.2/§4.9; FE Z. 386; V2 Z. 109 | NAT (User21) |
| Brenna | Begleiterin, warrior; Fallbeispiel 7.1 Zweifel → Respekt; Lehrerin `warrior.deflect` | FC §4.3, §7.1; FE Z. 359 | NAT (User21), Fortsetzung 7.1 synthetisch |
| Sera | rogue („maps and locks“); in User18 mit Dann | FC §4.2, §4.6, §4.9 | NAT (User21/User18) |
| Tam | rogue, „bitten on arm“; wird in 7.1 zurückgelassen und gerettet | FC §4.9, §7.1 | NAT; 7.1 synthetisch |
| Dann Weaver (`npc.npcwiry_adventurer`) | Abenteurer, Absicht „Two Stools by evening“ | FC Z. 338–339 | NAT (User18) |
| Schreiber/Clerk der Gilde | Berufsfigur über Wochen; warnt vor Glimmerdeep | FC §7.2; FB E9 | NAT (User21) |
| Wat | „Wat's free ride to Ashbridge“ (Absprache) | FC Z. 351 | im Plan ohne Herkunftsangabe |
| Harl (`npc.harl`) | Beispiel für eine feindliche Kampfhaltung | FC Z. 122 | PLAN (Produkt-`living.leader_names` enthält „Old Harl“) |
| Marta | gerettete Händlerin (Dankbarkeit, Anziehung) | FC §7.3 | PLAN |
| Kell | Rivale | FC §7.3 | PLAN |
| Tomas | vermisst (Thread, Folgeauftrag „Search for Tomas“) | FB E10; FD Z. 729 | NAT (Testfall U15) |
| Bren | freie Hilfe ohne Vertrag | FD Z. 733 | NAT (Testfall U11) |
| eingeklemmter Fuhrmann, Witwe | organische Rettung → möglicher Vertrag | FD Z. 699 | NAT (Testfall U07) |
| Wirt der Copper Kettle | Wiederbegegnung, Gerüchtequelle | FB E11/E12 | NAT |
| Köhler | Gerüchtegeber (E1), Ziel (13.1) | FB E1; FD Z. 656 | PLAN |
| Ilsa Fenn (`npc.q.missing_surveyor.a2`) | verschwundene Vermesserin | FD Z. 262, 397, 698 | PLAN (Forschung D) |
| Hauptfrau Rell | Empfängerin, Furtwache | FD Z. 706 | PLAN |
| Schwester Maren | Pilgerin, Auftraggeberin = Ankerperson | FD Z. 707 | PLAN |
| Vogt, Sekretär | Empfänger bzw. Nicht-Empfänger | FD Z. 708 | PLAN |
| Gerber, Müller, Hirten, Fährmann, Händler, Nachbarn | Rollen in Abenteuern | FD §13 | PLAN |
| Banditenführer; Bandit mit der Narbe; Wegelagerer; „Fünf Bewaffnete“ | Gegner-Personen | FD §13.4, §13.7; FC Z. 508; FB E2 | PLAN |
| `npc.peddler` | Händler unterwegs (Probe) | B-Probe u1 | Probe |
| „the chieftain“, „the warlord“ (`npc.warlord`), „the pack leader“ | benannte Wächter/Bosse | FE Z. 113–114, 386; BT2 | SIM/PLAN |

### j3 Kreaturen

| Name | Fundstelle | Herkunft |
|---|---|---|
| Glimmer Queen („the Queen“) | FC Z. 366, 387 | P277 (Boss Glimmerdeep F1, crystal beetle queen) |
| Greymane (Alpha/Leitwolf) | FD §13.7, §13.9 | PLAN (Forschung D) |
| „reed-flat wolves“; vernarbter Wolf „so groß wie ein Ochse“ im Schilf; schleichende Wölfe; Wolfsriss | FB Z. 333, E12, E7, E1 | PLAN |
| Irrlicht über dem Friedhofsweg | FB E4 | PLAN |
| Millpond Gnashers | FC Z. 340 | NAT (User18) |
| Barrow Ghouls | FC Z. 210 | NAT (User21) |
| unschuldiger Fuchs | FD Z. 682 | PLAN |
| Bärenmutter, Wolfsrudel, Keiler, Großkatze; Bär als Wächter, Leitwolf; Späher, Trupp, Krieger, Häuptling, Kriegsherr, Schamane, Leibwache; Gebeine, Ghule, Skelett, Totengeist, Gruftherr | FE §A3; V2 §11; BT1/BT2 | SIM |
| Körperpläne `wolf`, `boar`, `feline`, `bear`, `goblin`, `goblin_shaman`, `skeleton`, `ghoul`, `spirit` | BT1/BT2 | P277 (`monsters.json`) |

### j4 Gesellschaften, Organisationen, Gruppen

| Name | Fundstelle | Herkunft |
|---|---|---|
| Adventurers' Guild / Gildenhalle, Thekenpersonal | überall | P277 (`fac.adventurers_guild`) |
| Glassmere Survey Office / „die Vermessung“ | FD §3.1, §13.1 | PLAN |
| Furtwache | FD §13.6 | PLAN |
| Kloster | FD §13.6 | PLAN |
| Händler (als Auftraggebergruppe) | FD §13.1 | PLAN |
| Banditen | FD §13.4, §13.7 | PLAN |
| Abenteurergruppe Doran/Brenna/Sera/Tam („matching boiled-leather vests“) | FC Z. 204–207 | NAT (User21) |
| Dann & Sera | FC §4.6 | NAT (User18) |
| Fischer (öffentliche Zeugen) | FB E12 | PLAN |

---

## Anhang A – Produktkontext .277 (NICHT Teil der Pläne; nur zur Einordnung der Planverweise)

Die folgenden Angaben stammen aus `git show cd5a9536:avereth-engine/content/…` bzw. `…/src/v4/world.js`. Vor einer Verwendung im Bericht bitte selbst prüfen.

**Weltbestand in `lore.json`:**
- **8 Orte:**
  - Alderwatch (city, Valedorn Crown), Glassmere (city, Caelreth), Ashbridge (city, Duskreach), jeweils mit dem Fakt „… is a walled city in <realm>; the campaign may start on the public roadside verge outside it“;
  - Hauptstädte Crownheart, Asterhall, Blackgate;
  - Sitze Cinder Throne (Ashen Scale Dominion) und Thornheart (Verdant Fang Court).
- **6 Fraktionen:** Adventurers' Guild und 5 Reiche.
- **3 Dungeons, mit Entfernungsangaben im Feld `where`:**

| Dungeon | `where` | Thema | Ebenen und Slots |
|---|---|---|---|
| Mossback Warrens | „a moss-grown hill half a day's walk east of Ashbridge, off the old quarry track“ | goblin warrens | L1 F: scouts, warband, Wächter „the Palisade Chief“; L2 E: guards, Boss „the Moss Shaman“ (goblin_shaman) |
| Glimmerdeep Grotto | „a cleft in the hills a morning's walk north of Glassmere, where the stream runs out of the rock“ | crystal caverns | L1 F: beetles, slimes, Boss „the Glimmer Queen“; Ressource „glimmer crystal vein“ auf **floor 1** |
| Old Crown Catacombs | „beneath a ruined chapel an hour's ride west of Alderwatch“ | undead catacombs | L1 F (sealed): bones, gallery, Wächter „the Gallery Warden“; L2 E: ghouls, Boss „the Ossuary Lord“ |

- `control`: Gilde von Ashbridge unter Charta der Duskreach-Krone; eine Glassmere-Magierakademie; die Tempelwächter von Alderwatch.

**`rules.json`:**
- `settlements`: `size_of` (capital/seat/city → city; town; village/hamlet → village); von der Erzählung erzeugte Siedlungen sind `village`.
- Gewerbe mit Mindestgröße: monster_parts town, smith village, general village, apothecary town, arcane city, leather town, inn village, stables town, market village. „The trades are functions, not a fixed list of named shops“.
- Ambient-Menge `crowd` und `bystanders` je Größe und Tageszeit.
- `living`:
  - `role_spans` 0–0,3/0,25–0,5/0,35–0,6;
  - `capacity_by_rank` F 8; `reset_days_by_rank` F 3, E 4;
  - andere Abenteurergruppen: `parties` 2, `visit_pct` 35, `party_names` (z. B. „the Grey Pennants“, „Kettle's Company“, „the Lantern Five“) und `leader_names` (z. B. „Brannoc“, „Old Harl“, „Tamsin Reed“);
  - `return_stone`; `pace` (ruhige Abschnitte 0–1 vor jeder Begegnung).
- `time`:
  - `engine_clock` (Quelle „Prototype C only … Provisional“): `go_min_same_settlement` 15, `go_min_elsewhere` 60;
  - `travel_cap_min` 10080; `unknown_place_cap_min` 720.
- `travel.leg_event_pct` 35 (Patch 5, nur ältere Kampagnen).

**`monsters.json`:**
- 19 Anker: rat, wolf, boar, deer, horse, bear, feline, serpent, raptor, arthropod, aquatic, goblin, ogre, armored_beast, spirit, skeleton, ghoul, slime, goblin_shaman.
- `outdoor.F`: „OUTDOOR DANGER — Ecology sets typical local danger, never PC level: managed L1, wild L1–3, remote L4–7, deep L8–11, perilous F L12–14. Preserve established populations; no forced encounter.“
- `outdoor.E`: Fenster 15/15–17/18–21/22–25/26–29, „Rarer E habitats and exceptional individuals coexist with F. Show observable danger and group size; **distance implies no rank**.“
- Das ist das in FD §5.4 genannte „Gebietsfenster (`area`)“.

**`world.js` (.181/.270):**
- Der Halt bucht „On the way to <Ziel>“: „Never his destination: no arrival, no travel time, no goal, delivery or turn-in at the stop (transit).“
- Rückfallort ist die **Reichsstraße**, also der Ort der Art `realm`, in dem Alaric aufbrach. „a local lane never becomes the realm road“.
- Ein genannter Straßenort zählt nur, wenn er „out on the land of the road“ liegt (site oder Wildnisort in diesem Reich).
- „A continued journey can advance along the same realm road without crossing a node.“

---

## Anhang B – Auffälligkeiten und Widersprüche

1. **Glimmerdeep-Ressourcenknoten:** FD Z. 692 nennt „Ressourcenknoten der Ebene 2 (vorhanden, `gatherEvents`)“. Im .277-Content liegt der Knoten auf **floor 1**, und Glimmerdeep hat nur Ebene 1 (Rang F–F).
2. **Statusdokument 03 veraltet:** siehe Hinweis am Ende von (i).
3. **Zeilenbasis von FB:** Die Zeilenangaben in FB beziehen sich auf .276. FB Z. 67 warnt, dass .277-Änderungen genau an den Stellen liegen, die 1B berührt (`commands.js` `go`-Handler, `livingGo`, `living.js`).
4. **V1 und V2 bei schwerem Boss:** Der V1-Tierbau (Bär als Boss) ist durch V2 überholt; daraus wurde die Wolfsklamm mit Bär als Wächter. V1-Zahlen bleiben „historische Belege“ (FE Z. 284).
5. **Stärkster Hebel nicht zulässig:** Die rastlose „Kette“ war im Experiment der stärkste Hebel (V2 Z. 222, 328). Als Designregel ist sie durch O-V2-2-C ausgeschlossen.
6. **Größenbegriffe:** FB 3C spricht von Stadt/Kleinstadt/Dorf, FE C2 und das Produkt von city/town/village. Die Zuordnung (Kleinstadt = town?) ist nirgends ausdrücklich festgelegt.
7. **Kein Entfernungsmodell:** Kein Plan B–E definiert Entfernungen oder Reisezeiten. Die einzigen Entfernungsangaben im Produkt sind die Freitexte in `lore.json`-`where` (Anhang A).

---

## Anhang C – Vielfaltsmechanismen in B–E (Querschnitt für „nachhaltige Content-Vielfalt“)

| Mechanismus | Wirkung auf Vielfalt | Quelle | Status |
|---|---|---|---|
| 6–10 Spielarten je PULSE-Art, Auswahl über den vorhandenen Wurf | Variation ohne neuen Würfel | FB §4.2 | BEST |
| Ortsmotive je Ortsmerkmal | ortsgebundene Färbung | FB Z. 342 | BEST |
| seltene Spielart „etwas Bemerkenswertes“ (~1/20) | Orte, Wunder, Zeichen | FB Z. 346 | BEST |
| Motivgedächtnis (letzte zwei Vorfälle, weich) | vermeidet unabhängige Dopplungen, erlaubt zusammenhängende Wiederkehr | FB §4.3 | BEST |
| Weltbeleg (Population, Slot, Vergangenes, Fund, Atmosphäre gleichberechtigt) | Verankerung statt Erfindung | FB §4.1 | BEST |
| Hinweisplatz B/C mit Sperre nach Belegversion | Fortsetzung ohne Wiederholungsschleife | FB §2.4; FC §4.7 | BEST |
| Gerüchte aus öffentlichen Vorgängen | Welt reagiert auf Taten | FB §5.1 | BEST |
| Kalender (Markt, Fest, Händlerzug) | zeitliche Abwechslung je Siedlung | FB §5.3 | BEST, Parameter mit G |
| variabler Boardplatz mit Abenteuerfamilien | Aufträge jenseits des Tötens | FD §5 | BEST (D1a) |
| organische Folgeaufträge aus Gildenwissen | kausale Ketten | FD §11.2, §13.9 | BEST (D2b) |
| gemischte Begegnungen, gelegentliches Gefolge, drei Ebenen je Dungeon | Dungeon-Variation | FE §A2; V2 §11 | BEST (Richtung), Werte [X] |
| Einzelstücke mit Herkunft, Lehrer, Spezialisten, Anfertigung | wirtschaftliche Vielfalt ohne Marktsimulation | FE §C2–C5 | Rahmen BEST |
| Tatenbuch (inklusive freiwilliger Erschwernis) | Anerkennung besonderer Leistungen | FD §12; FE §B3; O-V2-2-C | BEST, Wirkung OFFEN |
