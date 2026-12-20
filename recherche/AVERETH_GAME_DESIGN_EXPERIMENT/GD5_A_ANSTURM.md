# Fachplan A · Den Anlauf sehen und darauf reagieren

> **Prüfstand 20.12.2026 · [ENT-525](../../ideenregister/REGISTER.md#ent-525)** · A1 B. Split Tusk kann einmal im Duell anlaufen. Regie, Bewegung und echter Antwortzug sind gekoppelt. Eine natürliche Lesbarkeitsprobe steht noch aus. [Integration und Nachweise](GD5_INTEGRATION.md). Die folgenden Alternativen dokumentieren den ursprünglichen Plan. Neue Detailwerte sind vorläufig.

**Ziel.** Einen besonderen Gegner an seiner Bewegung wiedererkennen. Nach dem Kampf soll der Spieler sagen können, weshalb der Hauer ihn erreicht oder verfehlt hat. Ein guter Schuss darf die Begegnung beenden, bevor die Fähigkeit überhaupt auftritt.

[Vergleich mit A0](GD3_KAMPF.md) · [Gegenprüfung](GD4_GEGENPROBE_AD.md) · [Gegnermechaniken GM-02](../AVERETH_FORSCHUNG_J_LANGZEITPROGRESSION_D_BIS_S/07_GEGNERMECHANIKEN.md) · [Geometrie](../AVERETH_P03_KAMPFGEOMETRIE_FACHPLAN.md) · [Kampfregie](../AVERETH_HYBRIDE_KAMPFARCHITEKTUR/05_ZIELARCHITEKTUR.md) · [KAMPF-04](../../ideenregister/REGISTER.md#kampf-04) · [ENT-238](../../ideenregister/REGISTER.md#ent-238)

## Ein sichtbarer Zug

Die Bestie steht zwei Schritte entfernt. Sie setzt einen Schritt vor, senkt den Kopf und pflügt mit dem Hinterlauf eine Rille in den Boden.

> **Anlauf auf dich.** Nächster Zug geradeaus, ein Schritt und Stoß. Du kannst den Anlauf im Nahkontakt blockieren oder außer Reichweite gehen.

Wer in Kontakt geht, steht danach neben dem Tier. Wer zurückweicht, hält Distanz, gibt dafür ggf. seinen Angriff auf. Wer bleibt, kann schützen, eine Technik einsetzen oder darauf setzen, dass der eigene Schlag zuerst entscheidet. Der Hinweis beschreibt die aktuelle Szene, nennt keine garantierte Schadenszahl und verschwindet mit der Auflösung. Keine zusätzliche Bestätigung.

**Warum ein anderer Versuch nötig war.** GD3-V1 kostete mit doppelter ATK 74 zuvor gewonnene Kämpfe, sämtlich gegen Bären. In V2 konzentrierten sich 32 Siegerwechsel auf neun von 48 Zellen, davon 19 beim Langschwert. Eine feste Konterpolitik gewann 668/768, die Vorausschau 660/768. Twin Fang profitierte mit beiden Schlägen. Weder der universelle Konterbonus noch ein kurzfristiges Überschreiben des Gegnerwerts aus `signature.mjs` gehört ins Produkt. Der dortige Auslöser über die HP-Schwelle ist ebenfalls keine Voraussetzung.

## Kleine Gegenprobe zur tatsächlichen Bewegung

[18 gesetzte Aktionsfolgen](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/2151ee1e6e7d0ab88848dcedeba4dce2a7463e45/avereth-engine/tools/gd/rest/rush.json) · [Programm](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/2151ee1e6e7d0ab88848dcedeba4dce2a7463e45/avereth-engine/tools/gd/rest/rush.mjs). L12, ausgewogene Punkte, L11-Elitekeiler, Seed 3, Linie 0 gegen 2. `moveAction` setzt den ersten Schritt. Dazwischen liegt eine über `orderedPhase` geprüfte Spielerphase, danach im passenden Fall Bewegung und normaler Angriff des Gegners. Die Verzweigung ist eine Laborregel. Initiative, Zugrandeffekte, freie KI, Animation und vollständiger Kampfausgang waren nicht Gegenstand. Die Beispielverluste dienen nur als Auflösungsbelege.

| Startausrüstung | In den Anlauf | Distanz gewinnen | In SHORT bleiben, Auswahl der Probe |
|---|---|---|---|
| Schild | Schritt und Heavy Slash | nur weg | Guard, 12 HP Verlust |
| Langschwert | Schritt und Wake Cut | Wake Cut, dann weg | Wake Cut, 26 HP |
| Dolche | Schritt und Twin Fang | nur weg | kein stationärer Angriff im geprüften Ausschnitt |
| Bogen | Schritt und Reedline Shot | weg, dann Reedline Shot | Schuss, 30 HP |
| Runenbuch | Schritt und Flame Lance | weg, dann Flame Lance | Feuerlanze, 30 HP |
| Stab | Schritt und Thunderstone | Thunderstone, dann weg | Thunderstone, 30 HP |

Alle sechs konnten im Versuch aufschließen und angreifen, alle sechs konnten ausweichen. Nur vier kombinierten Rückzug und Angriff. Beim Stab entscheidet die **Reihenfolge**. Der zwischenzeitliche Treffer in SHORT legt die Endposition nicht fest. Die Probe widerlegt die Vermutung, es brauche dafür eine neue Spieleraktion. Sie legt zugleich eine Gefahr offen. Hineingehen plus Angriff könnte im Duell fast immer attraktiv sein. Die spätere Prüfung muss dafür den ganzen Folgezug einschließlich Position und Kosten messen. Kein Nachweis tieferer Taktik oder einer ausgewogenen Siegquote.

## A1 · Kleine Profilbibliothek

Anschluss in der vorhandenen Monsterdefinition neben Körperplan und Eliteprofil. `src/npcgen.js:scaleCreature` und `src/combat.js:creatureCombatant` übernehmen nur geprüfte IDs ins feste Kampfprofil. Für B bleibt die einmal ermittelte Zuweisung beim Wiederfund erhalten. Eine gewöhnliche Art erhält keine automatische Änderung.

| Feld des neuen Profils | erster Inhalt | Validierung |
|---|---|---|
| `id, version, roles, anatomy` | `straight_rush`, Elite, Bodentier mit geeignetem Antritt | existierendes Profil, unterstützte Rolle und Bewegungsart |
| `trigger, target, limit` | sichtbares Duell, normaler offensiver Zug aus genau zwei Schritten, aktuelles Ziel, einmal pro Encounter | keine Eröffnung, kein versteckter Angriff, keine ausgelöste Reaktion und kein gleichzeitiger zweiter Plan |
| `prepare, response, commit` | normaler Schritt, ein freier Spielentscheid, gebundene Richtung und höchstens ein weiterer normaler Schritt mit vorhandener Attacke | jeder Schritt durch reale Geometrie, höchstens das vorhandene Aktionsbudget |
| `interrupt, miss, expiry` | Nahkontakt stoppt, außer Reichweite kurzer Lauf, Ablauf am nächsten eigenen Handlungsplatz | keine Endlosschleife, kein Ersatzziel oder Nachholen |
| `cue, pose, motion, fallback` | Senken, Hinterlauf spannt, Vorstoß, Text | verständlicher Grund und Ausgang auch ohne Spezialanimation |

Überschaubare Liste zulässiger Auslöser, Bewegungen, vorhandener Angriffstypen, Abbruchgründe und visueller Rezepte. Keine frei ausführbaren Content-Skripte, keine zentrale Kette mit Art- und Levelnamen. Als zweites **späteres** Profil wäre ein schwerer Standhieb eines Wächters denkbar. Der Wächter stemmt sich am Ort ab und schlägt ausschließlich in seiner gebundenen Nahposition. Ein Schritt heraus genügt, falls legal. Erst nach belastbarer Bewegungsprobe separat entscheiden. Kein Bosszyklus für C/D, keine allgemeine Absichtsanzeige ([ENT-19](../../ideenregister/REGISTER.md#ent-19)).

### Ablauf und Zuständigkeit auf .326

1. **Auslösung allein im echten Gegnerzug.** `combat.js:runCombat → npcTurn → npcAct`. `npcDecide` und bestehende Regeln zu Flucht, Kapitulation, Kontrolle und Zielwahl bleiben vorrangig. Zum ersten geeigneten offensiven Zug aus MEDIUM prüfen, ob eine echte Antwortmöglichkeit vor dem nächsten eigenen Handlungsplatz besteht. Keine Ambush- oder Triggerhandlung, kein absehbar übersprungener PC-Zug. Im Pilot genau ein sichtbarer Gegner und ein Held, echte Linie, keine Helfer. Sonst A0 einschließlich der normalen Sprintregel. Kein erzwungenes Herstellen der Distanz.
2. **Anlauf.** Ein regulärer legaler Schritt aus MEDIUM nach SHORT verbraucht für diesen Entschluss den ersten Gegnerzug. Kein zusätzlicher Treffer, Sprint oder Rüstungsbonus. Erst nach vollzogenem Schritt in `enc` pro Gegner `{profileVersion,serial,actor,target,originX,heading,preparedAt,responseSeen:false,spent:true}` speichern. Aktionsrecord enthält `intent:{id,stage:'prepare',target,heading,reach:1}`. Bestehende `encounter.updated`-Snapshots und Kampflog tragen das Ergebnis. Keine Rekonstruktion aus Erzähltext oder verkürztem Log.
3. **Antwort.** Nur an einem echten `pc_turn` mit freier Eingabe anzeigen. Eine bereits bei Kampferöffnung vorgegebene Handlung ist keine Antwort. Erst nach legal aufgelöstem, vom Spieler bestimmtem Zug `responseSeen` setzen. Abgelehnte Bewegung, Vorschau, Reload und Waffenmenü verbrauchen keine Gelegenheit. Bleibt die Gelegenheit aus, entfällt der Stoß ohne Ersatzangriff. Bei terminalem Kampf sofort verwerfen.
4. **Auflösung in derselben Akteursreihenfolge.** Vor dem nächsten Angriff Zustand, Ziel, Feindlichkeit, tatsächliche Linie, Beweglichkeit und tatsächliche Endposition nach allen Schritten neu prüfen. Beendigung, Aufgabe, erfolgreiche Flucht, unfähiger Angreifer oder Zielwechsel brechen die Ansage ab. Geänderte Flucht- oder Friedensentscheidung des Tiers bleibt zulässig. Keine zweite offensive Entscheidung. Verbrauchten Eintrag markieren, auch wenn der Stoß scheitert.
5. **Konsequenz.** Bei Distanz null fehlt Anlauf, das Tier hält an. Bei genau einem legalen Schritt in ursprünglicher Richtung `orderedPhase(ctx,[move,attack],{actor})` mit regulärem `attackAction`, Treffer-, Krit-, Schutz- und Schadenslogik. Bei größerer Entfernung höchstens ein legaler Schritt in ursprünglicher Richtung, kein Treffer. Bei blockierter Linie oder Seitenwechsel kein Durchlaufen, kein blindes Umdrehen. Alle Ausgänge als `resolved / jammed / short / cancelled` im Record desselben Vorgangs. Anschließend normaler Zugabschluss. Niemals nach einem fehlgeschlagenen Staging nochmals würfeln.
6. **Klarer Verzicht.** Vorbereitung und Stoß ersetzen reguläre Züge. Kein Sprint plus Gratisangriff. Kein pauschales ATK-Plus, keine Belohnung fürs bloße Stehenbleiben, keine Extraaktion nach dem Stoß. Ein leichterer Einzelfall ist akzeptabel, falls die Identität erkennbar ist. Wenn das Hineingehen für jedes relevante Profil die eindeutig beste Folge ergibt, erst Anlaufsituation oder Häufigkeit überdenken und ggf. das Profil verwerfen.

## A2 · Dieselbe Linie auf der Bühne

- `ui/model/combat_view.js:combatView, preview, resultView` und `ui/model/combat_line.js` behalten den gemeinsamen Sichtfilter. Vorschau mit `orderedPhase(...,{preview:true})` auf isoliertem Zustand, keine echten Würfel. Angriffspunkt `impact` und letzter legaler Pfad einschließlich `after_move` sind verschieden. Aus derselben reinen Distanzprüfung „im Anlauf / zu nah / außer Reichweite“ ableiten. Können Tod, Kontrolle oder Abbruch den letzten Schritt verhindern, Anzeige bedingt formulieren. Niemals unbekannte Figuren oder verdeckte Positionen enthüllen.
- `ui/stage/combat.js:renderCombat` zeigt die Haltung an der Figur und ein knappes Textsignal am bestehenden Zug. `combat-timeline.js:combatResult, battleScore` lesen nur aufgelöste Schritte. `combat-recipes.js:recipeFor` wählt das Rezept aus Körperplan und Phase. `combat-motion.js:playSequence` und `combat-scene.js` führen es aus. Schwerpunkt zuerst zurück, Vorderläufe nehmen Last auf, dann kurzer gerader Abdruck entlang des gebuchten Wegs. Aufprall nur zum wirklichen Schlag, Schildreaktion nur bei belegtem Schutz. Kein Blut-, Treffer- oder Schadenseffekt bei auslaufendem Schritt. Bei Blockade abfangen, bei früher Niederlage geordnet in vorhandene Endpose wechseln. Unabhängige Bewegung und Angriff nicht als kostenloses gemeinsames Ereignis verrechnen.
- Statischer und reduzierter Modus, Tastatur, schmale Bühne und Textmodus brauchen dieselbe Warnung und den Auflösungsgrund. Farbe allein genügt nicht. Bei fehlender Spezialpose normales Bewegungsrezept und Text. Überspringen, Änderung des Tempos oder Laden verändert keine Buchung.
- `v4/combat_director.js:combatBeats, combatCue` dürfen das sichtbare Motiv in den ohnehin fälligen Bericht aufnehmen. Keine zusätzliche Anfrage. Erzähler bekommt Resultat und gebundene Bedrohung. Extractor erfindet keine Angriffe, Schritte oder Wunden. `combatClock` bleibt Zeitautorität. Keine PULSE-Pause im Kampf. Anschließende Verwundung und Flucht an B, tatsächliche Nutzung an D. C-Ausrüstung wirkt nur durch vorhandene Effekte. Keine Zusatz-PP, XP, Gegenstände oder Änderungen an Start und Handel.

## Freigabeschritte und Grenzen

**A1 allein** ist mit einem ausdrücklich ausgewählten Testprofil prüfbar, auch vor B. **A2 gehört zur spielbaren Abnahme.** Die echte Integration übernimmt keine Laborhooks. Neue Profile versionieren. Fehlt bei einem Altencounter ein Motiv, bis zum Ende gewöhnlich spielen. Bei unbekannter aktiver Version sicher verfallen lassen, nie einen stillen Schlag ergänzen.

| Prüfung | Bestehensgrenze |
|---|---|
| Beide Initiativefolgen, Ambush, bereits erklärte Eröffnung, ein Schlag tödlich, verhandeln, Flucht, Zielwechsel | Kein ausgeführter Stoß ohne mindestens eine echte eigene Antwortmöglichkeit. Keine neue Eröffnungsaktion. Pro Gegner höchstens eine Vorbereitung und eine Auflösung. |
| Sechs Startstile, links und rechts, Kontakt/SHORT/MEDIUM/LONG, verbotene Bewegung, Munitionsmangel, Angriff vor und nach Schritt | Je Stil mindestens zwei erreichbare Antworten im offenen Prüffall, mindestens einmal eine andere tatsächliche Folge. Keine garantierte Antwort bei erschöpften Mitteln. Keine versteckte Bindung an Guard oder eine Waffe. |
| Identischer Save vor Signal → HUD bzw. Freitext → Gegnerphase → Tod/Flucht → Refold | Position, Kosten, Pfeile, Treffer, HP, Würfelcursor, Zeit und Belohnung identisch. 0 Trefferbilder bei 0 Angriffen. Eingeschaltete/ausgeschaltete Animation und reduzierte Bewegung deckungsgleich mit Log. |
| Signal im Gruppenkampf, Helfer tritt bei, altes Save, Profil aus | Im Pilot keine Aktivierung oder sichere Aufhebung. Unbeteiligte A0-Fälle ohne zusätzlich verbrauchte Würfel oder andere Aktion. |
| Spielprobe | Spieler erkennt Ziel und Ablauf vor Auswahl, kann danach seine Entscheidung erklären. Dominanz derselben Antwort über Stile und zwei Folgerunden sowie ausgeschaltete Gegnerzüge gesondert beurteilen. |

Später Gruppen nur mit echter Reihenfolge aller Beteiligten, sichtbar blockierender Linie, unveränderlicher Ziel-ID und begrenzter Zahl gleichzeitiger Signale erproben. Bossrollen dürfen eigene Bewegungsbedingungen tragen. Keine Vorwegnahme neuer Ränge.

**Offene Wahl A1.** A reine Haltungsanzeige für eine bereits vorhandene Aktion, geringster Aufwand und kaum neue Wirkung. B genau ein solcher gebundener Anlauf mit Gelegenheit zur Reaktion. C zusätzlich Standhieb und Gruppenprofil. **B** als separate Probe nach B und D. Der Gegner verzichtet dabei unter Umständen auf einen schnelleren regulären Zug. Erst testen, ob die erkennbare Eigenart diesen Preis im Spiel rechtfertigt.
