# Vom Hinweis zur spielbaren Begegnung

Stand 21.12.2026 · [Arbeitszweig](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/experiment/avereth-open-world-gameplay) · [Produktdiff seit A0](https://github.com/Mango1331/Claude-AI-RPG-Game/compare/af46ae90d007f8c9f2d65d8cf49f69744f0efb4c...0a7a7dac270bbda863cd9c6cc88c7d8a0336babe)

Die Produktstände sind über Commit und Quellhash unterscheidbar. Sie tragen alle die Versionsbezeichnung der Basis. Hier geht es um einen Versuch mit anderen Spielregeln. Der [Kanon](../../02_DESIGN_KANON.md), A0 und die Freigabelage bleiben unverändert.

## Ausgangsfrage

[U40-05](../user-20261220-191349-333/REVIEW.md) beschreibt den Bruch gerade nach vier erfolgreichen Aufträgen. Im Meridian Fields waren zwei Populationen mit Stufe 4–7 und Gruppen von 1–3 vorhanden. Drei freie Suchen lieferten keinen gebuchten Jagdfund. [GPT, Ergänzung 21.12. §5](../openrouter-20261220-world-explorer-334/GPT_GEGENREVIEW.md) fand bei den früheren drei Expeditionen auf .334 unter 60 Suchprüfungen kein einziges `hunt`, `quarry` oder strukturiertes `result`. 441 Eingaben führten zu 13 Kampferöffnungen, zwölf Kämpfe endeten, elf davon gegen je einen Gegner. Beide bekämpften Gruppen entstanden bei offenem PULSE mit Gefahr. Die erzählten Ruinen trugen Geschichten, aber keine strukturierte Dungeon-Etage.

Die Hürde liegt zwischen *ich weiß, wo etwas leben könnte* und *ich kann dort eine gefährliche Jagd planen*. Die [Weltforschung](../../recherche/AVERETH_LEBENDIGE_WELT/06_UMSETZUNG.md), [Jagdgründe](../../recherche/AVERETH_LEBENDIGE_WELT/07_JAGDGRUENDE.md), [Dungeons](../../recherche/AVERETH_LEBENDIGE_WELT/08_DUNGEONS.md), [Reviere](../../recherche/AVERETH_GAME_DESIGN_EXPERIMENT/GD5_B_REVIER.md) und das [Kampflabor](../../recherche/AVERETH_KAMPFLABOR/UMSETZUNG.md) liefern dafür bereits große Teile.

- Gewöhnliches Umschauen darf gelingen, ohne einen Gegner zu erzeugen. Das passt zu ENT-446. `chosenQuarry` bedient Vertragsziele. Für benannte Fährten gibt es eigene Regeln. Ein Ortsprofil allein hat keinen solchen Auftrag und zählt auch nicht wie eine real gebuchte Population als zusätzliche Bedrohung.
- Die Autorisierung einer Suche gibt der Erzählung genügend Spielraum für *eine Spur*. Sie bindet keine Zahl lebender Ziele, keine Entfernung, keinen nächsten Zugriff und keinen Ertrag. Ein offener Gefahrenanlass schafft dafür einen konkreteren Rahmen. Unterwegs gelten zusätzlich die berechtigten Einschränkungen gegen ungebetene Überfälle. Bei einer Erzählung müssen Kreaturen anschließend noch als gültige Figuren erkannt werden.
- Ein geschlossenes Zufallsereignis ist kein generelles Verbot lokaler Gegner. Zehn einzelne Gegner der früheren Kampfstarts und das neue Beispiel Basalt belegen es. Aus einer Korrelation zwischen Gefahr und den zwei früheren Mehrgegnerkämpfen lässt sich keine Programmsperre ableiten.

## Versuchsfolge

Die kurzen ST-Partien und die Arbeit an den nächsten Varianten überlappten teilweise. Die Feststellungen aus den früheren 441 Eingaben, die laufenden Spielerbeobachtungen und die Offline-Prüfungen flossen gemeinsam ein. Verschiedene Charaktere, Orte, Längen und Seeds bedeuten, dass diese Spiele keine kontrollierte Messung der Effektgröße liefern.

### A0 · [af46ae90](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/af46ae90d007f8c9f2d65d8cf49f69744f0efb4c)

[Basalt](kampagnen/Basalt/Spielbericht.md) fand über die Schaltfläche Spuren und über einen eigenen Satz fünf Wain Wolves auf Stufe 4–6. M10, PULSE ohne Wurf. Der Krieger ließ das Rudel stehen. Den Räuber nahe Ashbridge erzeugte ein offenes Gefahrenereignis in M14. Nach einem Trefferwechsel blieb die Flucht. Das ist gutes Risikospiel, der erste Versuch, von der Jagd zu leben, blieb allerdings ertraglos. Beim nächsten Menü gab ich dem Testwerkzeug einen ungültig typisierten Auswahlindex. Die gewünschte Rast zählt nicht. Für die folgenden Spiele prüft die Bedienhilfe den Index vorab.

### P · [dd45bf3d](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/dd45bf3d139fcb21f3ade91e713fc76ed17aba3d)

Nur `src/context.js` und `src/v4/local_context.js`. Die kompakte Erzählhilfe **WILD COUNTRY** ergänzt freie, erfolgreiche Suchen draußen und geeignete Ankünfte bei geschlossenem gewürfeltem PULSE. Sie nutzt einen freien Anlassplatz. Beispiele richten sich nach dem Gelände, etwa ein besetzter Steinbruch, jagende Konkurrenten am Schilf oder eine Wache am Holzplatz. Bei Jagd werden lebende Ziele in Reichweite mit Zahl und Deckung nahegelegt. Die Straße, sichere Ränder, bekannte Überlebende, laufende Kämpfe, Entscheidungshoheit und bereits gebuchte Ergebnisse haben Vorrang. Die Hilfe erzeugt selbst keine Figur und keinen Kartenpunkt.

Bei [Lore](kampagnen/Lore/Spielbericht.md) stand der Zusatz tatsächlich zweimal im gesendeten Narrator-Kontext. S18 brachte fünf Riesenratten in verschiedenen Rollen, eine gute Hinterhaltsentscheidung und für einen einzigen Zauber 300 XP. S54 brachte einen erzählerisch stimmigen Tunnel. Die Erzählung erinnerte sich an den Markierungsast, Felle und Fallensteller. Zwei Felle wurden für 2 G verkauft. Es gab keinen mechanischen Dungeon und keine verlässliche zweite Jagd. Die Übernahme mancher Erzählangaben scheiterte. Auch beim Wunsch, nach einer Meute zu suchen, konnte der Spieler beim Schneider landen.

**Behalten** als lokale Inspiration mit wenig zusätzlichem Kontext. Eine [Offline-Gegenrechnung](diagnostik/ow-brief-historical) an den früheren Aufzeichnungen fand 38 Einfügungen bei 100 betrachteten Situationen, Ivo 18/41, Mara 8/23, Linn 12/36. Zusammen geschätzt 2.892 zusätzliche Tokens, im Mittel rund 76 pro Einfügung, maximal 84. Das ist eine Längenschätzung ohne Modellantworten. Die Begegnung mit den Ratten beweist weder einen kausalen Prompterfolg noch eine zuverlässige Jagdfunktion. Eine weitere Erhöhung des Zufallsdrucks hätte noch immer nicht die vom Spieler gewählte Beute an die Wildnis gebunden.

### W1 · [b253cea9](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/b253cea9d075011cde40af24650ba6f4e1c99440)

Der Spieler kann am tatsächlichen Ort über **Hunt & scout** eine Suche entwerfen, ergänzen, zurücknehmen und senden. Der Atlas nutzt dasselbe Angebot. Die vorhandene Aktion `activity/search` erhält eine eng begrenzte Variante. Ein gebundener UI-Entwurf wird am aktuellen Ort erneut geprüft. Der Planner kann eine dedizierte Suche mit der gerade angebotenen Bezeichnung wählen. Zusammengesetzte Reisen, eigene Zeitvorgaben und bloßes Spurenlesen bleiben getrennt. Es gibt keine Liste spezieller Spielersätze. Die Stufen, Gruppengrößen und Ziele stammen aus dem Weltzustand. Die erfolgreiche Suche liefert vor der Narration normale Ereignisse, Ziele und Zeitkosten. Sie ist kein Angriff.

| Entscheidung | Aufwand | Mechanische Folge |
|---|---:|---|
| Regionale Art jagen | 45 min | Vorhandene Population und Gruppenregel, erneuter Kontakt mit noch lebender Beute oder eine neue Gruppe. Kein Heraufsetzen auf Spielerlevel. |
| Waffenlärm folgen | 15 min | Ein Abenteurer in Bedrängnis und ein passendes Monsteraufgebot. Die bestehende Helferregel bindet die Unterstützung an diese Gegner. Keine automatische Gruppenmitgliedschaft. |
| Rauch auskundschaften | 30 min | Ein Ort und seine Besatzung werden gespeichert. Erst ein eigener Reiseentschluss bringt den Spieler hinein. Tote bleiben aus der Wache ausgeschieden. |
| Altes Mauerwerk untersuchen | 45 min | Ein eigener, gespeicherter Dungeon mit zunächst nur bekanntem Eingang. Die Expedition bezahlt weder Kampf noch Eintritt noch Sieg im Voraus. |

[Scout](kampagnen/Scout/Spielbericht.md) wählte drei Jagden nacheinander. Das funktionierte auch nach einem Sieg. Zwei einzelne Flussschleime hintereinander trotz möglicher Gruppe und dann eine Schlange, insgesamt vier Angriffe, 660 XP, kein HP-Verlust. Diese Jagd war verlässlich, der interessanteste Wunsch blieb Zufall. Außerdem musste ich auf der Karte Revier um Revier durchsehen.

### W2 · [a1ae950a](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/a1ae950aff57da9b4c3c61443318ced1afd8e4e2)

- **Hunting grounds** durchsucht öffentliche Reviere eines bereits betretenen Landes. Filter für Anfänger, F, E und für Rudel, Rauch, Mauerwerk und andere Jäger. Anfänger begrenzt das obere Ende der Schätzung auf Stufe 3 und die Gefahr auf höchstens 2. Die Karte nennt Hinweise, keine versteckten Namen oder Innenräume. Die Auswahl öffnet die Planung. Sie umgeht weder Reisezeit noch Gefahr.
- **Track a group of …** kostet 90 Minuten. Draußen bei geeigneten Arten mit möglichem Einzel- und Gruppenfund wartet man gezielt auf mindestens zwei Tiere. Früher überlebende Beute kann man damit nicht wegwürfeln. Friedliche Tiere bleiben friedlich. Eine Gruppe vor Augen ist also keine Garantie für einen Kampf gegen alle.
- [2c762db8](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/2c762db86d4995f9071c1116576f62fdcc8cc374) korrigiert im Zustandsprüfer die Zuordnung eines reinen Helfersiegs ohne Spieler-XP. [345ac1e7](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/345ac1e79e1719646b7b54726cecc5db4484c7d0) erhält den bisherigen Schlüssel beim Abbau älterer Dungeon-Ressourcen. W1 hatte dadurch zwei rote Tests. Der letzte W2-Schritt schützt ferner vor doppelten Besatzungen beim Auskundschaften. Ein Test mit einem unabhängigen Wolfsfund sichert ab, dass eine echte weitere Begegnung erlaubt bleibt.

### W3 · [0a7a7dac](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/0a7a7dac270bbda863cd9c6cc88c7d8a0336babe)

Kites Eingriff in The Waterglass lieferte eine Gegenprobe zu den vollständig grünen synthetischen Kontakten. Die Begegnung erzeugte in M59 die Schwertkämpferin Melusine und einen Scree Sentinel auf Stufe 15. Ihre Hilfe gegen genau diesen Gegner war gebucht. M60 erkannte korrekt, dass sie den schleichenden Spieler noch nicht bemerkt hatte. Die bisherige Helferprüfung ließ sie deshalb in M61 aus dem Kampf heraus. Ihr eigener Kampf gegen das Monster hätte weitergehen müssen. Der Schurke traf den Sentinel dreimal, erlitt selbst 48 Schaden und entkam mit 62 von 110 HP.

W3 lässt einen bereits kämpfenden Jäger gegen **seine eigenen Ziele** weiterkämpfen, auch wenn er den Spieler noch nicht gesehen hat. Die Korrektur gilt nur für die entsprechende Engine-Begegnung mit belegter Handlung, örtlicher Zusage und passendem Gegner. Die Bitte um Hilfe, unbeteiligte Personen, verdeckte Figuren, andere Gegner und die übrigen Ablehnungsgründe bleiben geschützt.

Die [Offline-Gegenprobe](diagnostik/kite-helper.mjs) faltet in beiden Versionen Kites Original bis einschließlich M60 und gibt genau die gespeicherte UI-Auswahl M61 in die Aktionsprüfung und Kampferöffnung. [Protokoll](diagnostik/kite-helper.log), erster Eintrag W2, zweiter W3. Melusine bleibt in beiden Fällen ahnungslos und nicht ansprechbar. In W3 steht sie als Verbündete in der Initiative. Das ist kein nachträglicher Sieg. Für die Spielerfahrung zählt der tatsächliche Fluchtverlauf in W2.

Die zweite Änderung stammt aus der Auswahl der ersten Jagdgebiete. In W2 musste man jedes Ziel öffnen, um seine Reisezeit zu sehen. W3 zeigt die Minuten direkt an den sichtbaren Treffern, sofern bereits eine gültige Route vorliegt. Es gelten dieselben Reiseoptionen bzw. dieselbe Kartenvorschau wie im Detail. Das Blättern reist nicht und enthüllt keine Bewohner. Der Browser-Test vergleicht Treffer und tatsächliche Reiseplanung. [16 gezielte Tests](diagnostik/w3-targeted.log).

Im anschließenden natürlichen W3-Spiel trat dieser Sonderfall tatsächlich wieder ein. Ash M7 meldet Anstice als Verbündete gegen drei Flussschleime, M8 setzt ihre Aufmerksamkeit gegenüber Alaric auf `unaware`. M9 nimmt sie trotzdem in die Initiative auf. Einer der drei Siege gehört ihr allein, der Spieler erhält 180 XP für seinen Anteil. M17–18 tritt sie erst auf spätere Einladung der Gruppe bei. Dieses Mal passten die beobachtete Notlage und die Kampfbesetzung zusammen.

## Wie viel Welt steckt darin?

[Auslesung aller Reviere](diagnostik/ranges.json) mit [Skript](diagnostik/ranges.mjs). Die 880 Zuordnungen nutzen 126 verschiedene Artbezeichnungen und die bestehenden Körpermodelle. Die größte Änderung ist die Spielbarkeit der vorhandenen Verteilung. 880 neu geschriebene Monster wären eine falsche Zählung. F und E können sich im selben Gelände überschneiden. „E-Gruppe“ bedeutet mindestens ein E-Profil mit möglicher Mehrzahl. „Ruhig“ bedeutet ohne zusätzliches Lager, Ruinenzeichen oder Jägermarker, Jagd bleibt möglich.

| Kartenbereich | Gebiete | Profile | F | E | E-Gruppe | Lager | Ruinenspur | Jäger | Ruhig |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Valedorn Crown | 86 | 157 | 79 | 15 | 12 | 6 | 15 | 28 | 54 |
| Caelreth | 77 | 139 | 77 | 14 | 4 | 6 | 12 | 26 | 49 |
| Duskreach | 64 | 115 | 61 | 17 | 10 | 6 | 8 | 17 | 43 |
| Ashen Scale Dominion | 89 | 163 | 81 | 39 | 36 | 6 | 12 | 27 | 58 |
| Verdant Fang Court | 65 | 116 | 60 | 21 | 7 | 6 | 7 | 19 | 42 |
| Nordrand | 57 | 101 | 36 | 35 | 24 | 6 | 10 | 20 | 34 |
| Südrand | 52 | 89 | 51 | 7 | 6 | 6 | 3 | 7 | 40 |
| **Summe** | **490** | **880** | **445** | **148** | **99** | **42** | **67** | **144** | **320** |

- 460 Gelände tragen Rudelzeichen. Bei so hoher Verbreitung trennt dieser Filter schwach. Auf der Karte wird kein Bestand erzeugt. Am Ort gelten gebuchte Populationen, die von der öffentlichen Schätzung abweichen können. Das gilt auch für das Risiko einer Landreise. Der erstmalige Grenzübertritt bleibt ein eigenes Problem.
- Stufe 1–14 entspricht F, ab 15 beginnt E. Bei passenden Arten ab Untergrenze 4 kann das erste Tier als Elite am oberen Ende des Fensters auftreten, 6 % im F- und 9 % im E-Fenster nach Seed und Begegnungsschlüssel. Das ist kein garantierter Rhythmus. Benannte Fährten und ihre Rückkehrregeln bleiben eigenständig. Wiederholte vollständige Jagden verbrauchen Zeit, simulieren aber keine Erschöpfung des gesamten Bestandes.
- Die 42 konkret platzierten Lager haben individuelle Zeichen und benannte Anführer. Pro Kartenbereich je zwei Banditen-, Goblin- und Orklager. Banditen bleiben menschliche NPCs, Goblins haben je nach Gruppe auch Schamanen, Orks verwenden das schwere Ogre-Körpermodell. Ein banditischer Anführer ist kein Dungeonboss. Die Verteilung ist bewusst noch schematisch. Es gibt keine dauerhaft über die Karte ziehende Patrouillensimulation.
- 67 geeignete Spuren liegen abseits der Siedlungen und vorhandener Dungeonstandorte. Erst die Untersuchung erzeugt den Ort. Gelände und Kampagnenseed bestimmen das Motiv. Ein oder zwei Etagen, Vorhut, mögliche weitere Wache, gegebenenfalls Zwischensiegel und benannter Meister nutzen die vorhandene Living-Dungeon-Logik. Der versiegelte Behälter ist optional. Eine von acht Inschriften, drei Antworten, ein Versuch für fünf Minuten und bei Erfolg zwei Kristalle. Ein Fehler versperrt den Hauptweg nicht. Bossbeute, Rückkehr und Zyklus bleiben an die vorhandenen Regeln gebunden. Frei erzählte Höhlen werden nicht automatisch umgedeutet.
- Wer einer anderen Jagdgesellschaft begegnet, trifft konkret einen Helfer. Seine Geschichte vor dem Eintreffen wird inszeniert. Unabhängige Kämpfe in Abwesenheit des Spielers werden nicht simuliert. Die Karte kann regionale Zeichen auch nach Erledigung anzeigen. Für den nächsten Entwurf ist es sinnvoll, örtliche Kenntnis von allgemeinen Gerüchten deutlicher abzuheben.

## Technische Beleggrenzen

[Begegnungsproben](diagnostik/contacts.md) · [W1](diagnostik/release-w1.log) · [W2](diagnostik/release-w2.log) · [W3](diagnostik/release-w3.log) · [Dungeoneingänge](diagnostik/ow-dmap2.log) · [Wirtschaft](diagnostik/economy.md)

W1 hatte 1.460/1.462 bestandene Release-Tests, W2 1.466/1.466 und W3 1.467/1.467. 850 Kampferöffnungen und 886 Gegenproben auf doppelte Besetzung in einem separaten Offline-Durchgang. In einer zweiten technischen Stichprobe mit Seed 7 waren 67 von 67 Eingängen anlegbar und erreichbar, davon 47 F, 20 E und 21 zweistöckig. 20 Glockengießereien, 20 Pressen, 9 Öfen, 5 Münzstätten und 13 Aquädukte. Diese Fälle setzen die Anreise technisch her. Sie zählen weder als natürliche Reisen noch als abgeschlossene Abenteuer. Auch der isolierte Test eines Bossabschlusses mit passend vorbereitetem Charakter bleibt außerhalb der Spielberichte.

Die [Preisrechnung](diagnostik/economy.md) spricht gegen pauschal höhere Auszahlungen vor einem Blick auf das tatsächlich erzielte Einkommen. Es gibt keine neuen Händlerwährungen, Levelboni oder kostenlosen Belohnungen. Gerade dadurch sind schnelle Stufenaufstiege bei zugleich kaum bezahlbarer Ausrüstung ein wichtiger Befund.

Die zusätzliche [isolierte SillyTavern-Kampagne](diagnostik/w3-st-report.json) auf dem sauberen W3-Checkout bestand **82 von 82 Prüfungen** ohne Seitenfehler. [Ablauf](diagnostik/w3-st-run.log) · [Aufrufprotokoll](diagnostik/w3-st.log). Das ist die vorhandene technische Hostprobe `npm run smoke:st:isolated` mit einem lokalen Testanbieter und vorgegebenen Eingaben einschließlich Vertragsfunktionen. Sie ist von den neun frei gespielten Abenteuern vollständig getrennt und verwendet keinen OpenRouter-Schlüssel.
