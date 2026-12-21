# Was der Erzähler tatsächlich erhielt

**Die 155 von 207 Anfragen aus dem [Gegenreview, §6](../openrouter-20261221-open-world-gameplay/GPT_GEGENREVIEW.md) sind reproduzierbar.** In 14 dieser 155 Engine-Blöcke folgt allerdings eine ausdrückliche Ausnahme für die gesuchte Beute. Zwölf dieser 14 Situationen enthalten bereits ein festes Jagdergebnis. Für die Frage, was bei einer gewöhnlichen Wanderung spontan geschehen kann, sind die Reiseanweisungen aussagekräftiger. Auch dort muss man Anmarsch, Ankunft und Erkundung vor Ort auseinanderhalten.

Die Figurenkarte ist ein zweiter Ansatzpunkt. Alle 233 Erzähleranfragen des [Vergleichsarchivs](../openrouter-20261221-open-world-gameplay/README.md) enthalten dieselbe 39.279 Zeichen lange Rollenbeschreibung samt Regelvertrag. Zwei Drittel des beim Erzähler eingehenden Texts entfallen ungefähr auf diesen einen Block. Den größten Anteil an der gemessenen Antwortzeit hat in W3 dagegen die nachgeschaltete Auswertung der Geschichte.

## Grundgesamtheit und Belege

- **Nur W3** umfasst Ash, die Fortsetzung AshB und Briar. Zwei Partien, 53 Erzähleranfragen und 145 abgerechnete Anfragen über alle sechs tatsächlich genutzten Spielrollen.
- **W2 und W3** umfassen zusätzlich Ember, EmberB, Flint, Kite und Reed. Das sind die acht Journale des Gegenreviews mit 207 Erzähleranfragen.
- **Das ganze Archiv** enthält außerdem Basalt (.334), Lore (P) und Scout (W1). Neun Partien, elf [Receiptjournale](../openrouter-20261221-open-world-gameplay/kampagnen/), 617 eindeutige Provider-Generationen und 1.464 lokale Spielerentscheidungen. Die Fortsetzungen sind getrennt ausgewiesen. Menübedienung zählt beim lokalen Spieler mit. Bei den Modellrollen zählt jeder tatsächlich protokollierte Aufruf einschließlich Wiederholungen.

Die Quelle je Zeile ist `kampagnen/<Lauf>/tape.jsonl.gz.raw.jsonl.receipts.gz`. Angaben wie `Briar /69/1` bezeichnen die letzten beiden Teile der Receipt-ID, also Bedienungsschritt und Aufrufindex. Sie unterscheiden sich von Nachrichten- oder Rundennummern. Die Längen sind Unicode-Zeichen der dekodierten Inhalte, die SHA-256-Werte beziehen sich auf deren UTF-8-Bytes. Der [Gateway-Code](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0a7a7dac270bbda863cd9c6cc88c7d8a0336babe/avereth-engine/tools/st_live/live/campaign_calls.mjs#L88-L135) protokolliert die weitergereichten Nachrichten und ausgewählte Generierungsparameter. Modell, Preis- und Providerbindung sowie die Nutzungsauskunft kommen beim Versand hinzu. Ein Receipt belegt den versandten Inhalt, keine internen Verarbeitungsentscheidungen des Modells.

## Vom Preset zur Geschichte

Die [isolierte ST-Instanz](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0a7a7dac270bbda863cd9c6cc88c7d8a0336babe/avereth-engine/tools/st_live/live/desktop.mjs#L14-L51) setzt den Benutzernamen auf Alaric. Sie lädt das [Preset Avereth Narrator V4](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0a7a7dac270bbda863cd9c6cc88c7d8a0336babe/avereth-engine/presets/Avereth%20Narrator%20V4.json), das die Lore vor der Kartenbeschreibung platziert. [seedProfile und cardPng](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0a7a7dac270bbda863cd9c6cc88c7d8a0336babe/avereth-engine/tools/st_live/live/profile.mjs#L54-L122) erzeugen die V2-Karte „Avereth V4“. Die Kartenbeschreibung ist der Inhalt von `Avereth_Narrator_Contract_v4.txt`. Die Felder für Persönlichkeit, Szenario, Dialogbeispiele, separaten Systemprompt und nachgestellte Anweisungen sind leer. Es erscheint kein eigener Autorenhinweis und keine zusätzliche Spielerbiografie in den Requests. Die Testspielerprofile Mara, Linn und Ivo gehören zum lokalen Bediener.

**Erste erzählte Handlung beider Krieger in Ashbridge.** Der direkte Vergleich zwischen [Basalt /9/1, Zeile 10](../openrouter-20261221-open-world-gameplay/kampagnen/Basalt/tape.jsonl.gz.raw.jsonl.receipts.gz) und [Briar /22/1, Zeile 23](../openrouter-20261221-open-world-gameplay/kampagnen/Briar/tape.jsonl.gz.raw.jsonl.receipts.gz) zeigt die tatsächliche Nachrichtenfolge. Die zwölfstelligen Hashpräfixe genügen zum Nachschlagen. Das Werkzeug schreibt die vollständigen Werte.

| Position | Rolle und Inhalt | Zeichen Basalt / Briar | SHA-256-Präfix Basalt / Briar |
|---|---|---:|---|
| 1 | system · Stil aus `main` | 2.235 | `74881e32b974` |
| 2 | system · aktivierte World Info | 3.946 | `42679197226a` |
| 3 | system · Kartenbeschreibung, Vertragsrevision .295 | 39.279 | `56e524753b17` |
| 4 | system · Startmarker | 18 | `cec505a74be2` |
| 5 | assistant · Begrüßung und Klassenauswahl | 170 | `159afc85608b` |
| 6 | user · aktueller Reiseentschluss | 48 / 21 | `84bc4fac6470` / `f0196e3307b5` |
| 7 | system · Engine-Zustand und Handlungen | 6.406 / 5.682 | `3d1458861765` / `86d65bcfb40b` |
| 8 | system · Schlussanweisung aus `jailbreak` | 599 | `fa2e98272ee3` |

Basalt schleicht in Richtung The Stag Roads, Briar geht nach Ashbridge. Der identische Anfang belegt die gemeinsame Konfiguration. Die nächste Situation unterscheidet sich bereits durch die gewählte Route. Vier Systemtexte, Stil, Karte, Startmarker und Schlussanweisung, bleiben in sämtlichen 233 Anfragen identisch. Hinzu kommen 60 verschiedene Loreblöcke und 232 verschiedene Engine-Blöcke. Der doppelte Narrator-Request gehört zum leeren Wiederholungsversuch Reed /177/2 und /177/3.

**Alaric und die Spielerhoheit.** Die Vertragsdatei hat 39.294 Zeichen. Nach sieben Ersetzungen von `{{user}}` durch „Alaric“ und dem Entfernen äußeren Leerraums ergibt sich der versandte Text. Er enthält wörtlich „Alaric controls Alaric exclusively.“ und „Only Alaric decides Alaric's“. Diese Formulierungen vermischen Spieler und Figur. Im nächsten Entwurf kann „the player“ den Menschen eindeutig bezeichnen. Die Hoheit über freiwillige Entscheidungen, die bekannte Vorgeschichte einschließlich der Erde und die Informationsgrenzen gegenüber NPCs bleiben erhalten. Die Engine liefert separat Klasse, Stufe, Werte, Ausrüstung, Zustand, Ort und bekannte Fakten. Die Gratwanderung zwischen selbständigen Weltvorgängen und einer Entscheidung für Alaric lässt sich damit direkt beschreiben.

**Stil und Ausgabe.** `main` verlangt englische Prosa in dritter Person und Vergangenheit, konkrete Sinneseindrücke, unterschiedliche Stimmen und eine der Situation angepasste Länge. Die letzte Nachricht verlangt reine Geschichte, bindet Entscheidungen an PLAYER ACTIONS und fordert einen Stopp bei offenen Entscheidungen. Sowohl die Karte als auch der Engine-Schluss wiederholen Teile dieser Grenzen. Das Preset sieht 131.072 Kontexttokens und Streaming vor. Der Runner deaktiviert Streaming. Alle 233 tatsächlichen Erzähleranfragen haben 4.096 Ausgabetokens als Obergrenze, Temperatur 0,9, top_p 0,95, beide Strafwerte 0 und reasoning_effort low. Die 131.072 sind eine Presetgrenze. In W3 maß der Provider im Median 13.273 Eingabetokens pro Narrator-Aufruf.

**Geschichte und Gedächtnis.** Die [Projektion des Verlaufs](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0a7a7dac270bbda863cd9c6cc88c7d8a0336babe/avereth-engine/index.js#L536-L550) hält die aktuelle Eingabe und bis zu drei frühere erzählte Wechsel. 197 von 233 Anfragen zeigen diese drei Paare plus die aktuelle Eingabe. In 36 früheren Anfragen bleibt die Begrüßung noch enthalten. Die lokale Kampfanzeige läuft getrennt. In 26 Anfragen findet sich `COMBAT SINCE THE LAST REPLY` im Zustand, fünfmal davon in W3.

Ein konkreter Konflikt steht in [Kite /75/1, Zeile 92](../openrouter-20261221-open-world-gameplay/kampagnen/Kite/tape.jsonl.gz.raw.jsonl.receipts.gz). Die jüngste Geschichte endet bei drei lebenden Motten. Der Engine-Block nennt die Todesfälle und fünf Platten. Im selben Block beschreibt ein als erledigt markierter Hinweis noch im Präsens „three are spinning a fresh ladder“. Die Erzählung setzt danach die drei Tiere lebend fort. Das spricht dafür, ältere Hinweise als vergangene Beobachtung zu formulieren und jüngste Zustandsänderungen vor ihnen sichtbar zu machen. Welche Passage die Antwort verursacht hat, bleibt offen.

## Welche Lore aktiviert wurde

Das [verknüpfte Lorebuch](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0a7a7dac270bbda863cd9c6cc88c7d8a0336babe/avereth-engine/lorebook/Avereth_World_Lore_v0.15.json) enthält 75 Einträge. Bei verknüpfter Karte setzt [loreFromWorldInfo](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0a7a7dac270bbda863cd9c6cc88c7d8a0336babe/avereth-engine/index.js#L236-L258) im automatischen Modus auf ST World Info. Alle 233 versandten Loreblöcke lassen sich aus den vollständig enthaltenen Einträgen in der tatsächlich sichtbaren Reihenfolge wieder zusammensetzen. Insgesamt erscheinen 31 unterschiedliche Einträge, unter W3 allein 17 in 16 Kombinationen. Ein aktiver Eintrag belegt seinen Inhalt im Versand. Bei mehreren möglichen Suchschlüsseln lässt sich der auslösende einzelne Treffer aus dem Receipt allein nicht bestimmen.

| Inhalt | Im ganzen Archiv | Nur W3 |
|---|---:|---:|
| Weltidentität und Erfindungsspielraum, UID 0 und 1 | je 233 | je 53 |
| Valedorn Crown / Caelreth / Duskreach, UID 42–44 | 104 / 68 / 61 | 0 / 33 / 20 |
| Alderwatch / Glassmere / Ashbridge, UID 47–49 | 51 / 23 / 31 | 0 / 4 / 5 |
| Klassensystem, UID 13 | 9 | 2 |
| Goblins, UID 65 | 11 | 10 |
| Wölfe / Wildschweine, UID 68–69 | 10 / 17 | 1 / 1 |

Beim Start in Ashbridge stehen UID 13, 49, 44, 1 und 0 in dieser Reihenfolge. Die Begrüßung enthält „Base Class“, einen Schlüssel von UID 13. Der Klassenrahmen erscheint hier ausschließlich im ersten Erzähleraufruf jeder Partie. Die beiden konstanten Blöcke erlauben lokale Erfindungen und beschreiben den Gegensatz zwischen sicheren Städten und gefährlicher Wildnis. Duskreach lebt ausdrücklich von Jagd und Monsterhandel. Ein bloßes Hinzufügen von Monstern zur Weltbeschreibung würde an diesen Beispielen wenig ändern.

## Steuerung von Initiative und Reisen

Die folgenden Zahlen zählen Anfragen mit dem jeweiligen Text **nur in der Engine-Systemnachricht des Erzählers**. Ein zusätzlicher Hinweis innerhalb desselben Blocks erhöht die Anzahl für diesen Marker nicht. Die Ausnahme ist eine Teilmenge von „Nobody new“. GOES markiert eine angeordnete Bewegung, auch innerhalb einer Stadt oder eines Dungeons.

| Journal | Narrator | Nobody new | davon mit Ausnahme | ONE hostile group | WILD COUNTRY | GOES | GOES mit Nobody new |
|---|---:|---:|---:|---:|---:|---:|---:|
| Basalt | 7 | 4 | 1 | 1 | 0 | 2 | 2 |
| Lore | 15 | 14 | 0 | 1 | 2 | 5 | 4 |
| Scout | 4 | 4 | 3 | 0 | 0 | 1 | 1 |
| Ember | 3 | 3 | 2 | 0 | 1 | 1 | 1 |
| EmberB | 31 | 25 | 1 | 2 | 1 | 13 | 11 |
| Flint | 47 | 18 | 2 | 2 | 2 | 21 | 8 |
| Kite | 31 | 27 | 4 | 0 | 1 | 11 | 11 |
| Reed | 42 | 38 | 3 | 0 | 0 | 6 | 6 |
| Ash | 7 | 5 | 1 | 0 | 1 | 1 | 1 |
| AshB | 26 | 23 | 0 | 1 | 0 | 7 | 7 |
| Briar | 20 | 16 | 1 | 1 | 0 | 8 | 7 |
| **Nur W3** | **53** | **44** | **2** | **2** | **1** | **16** | **15** |
| **W2 und W3** | **207** | **155** | **14** | **6** | **6** | **68** | **52** |
| **Gesamtes Archiv** | **233** | **177** | **18** | **8** | **8** | **76** | **59** |

**Was die 155 bedeuten.** Die Formulierung „Nobody new in this reply attacks Alaric or takes his coin or things“ kommt 155-mal vor, darunter 141-mal ohne den Nachsatz „Exception he sought himself“. Sechs weitere Blöcke beschränken Angreifer auf die eine PULSE-Gruppe. Bei 46 fehlt beides. Alle 207 enden zugleich mit der allgemeinen Erlaubnis „Real NPC attacks and ambushes remain possible“. Der [spezifische Rahmen](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0a7a7dac270bbda863cd9c6cc88c7d8a0336babe/avereth-engine/src/v4/envelope.js#L132-L188) entscheidet, welche dieser Möglichkeiten hier bestehen. [world.js](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0a7a7dac270bbda863cd9c6cc88c7d8a0336babe/avereth-engine/src/v4/world.js#L891-L925) prüft neue Angreifer, passende gesuchte Kontakte, den Gefahrentyp und die Gruppe und kennt zusätzlich die ältere ruhige Reise. Drohungen, Sichtungen und Konflikte anderer Figuren sind weiterhin möglich. Der Satz allein liefert keine Aussage über die Zahl entgangener Angriffe.

**Bei den 68 GOES-Anfragen in W2/W3** stehen 52 unter „Nobody new“, alle ohne Suchausnahme. Fünf erlauben die genannte Gefahrengruppe. Die elf übrigen betreffen Flints Blackroot Press. Der Hinweis, eine folgenlose Spur in einem Nebensatz zu passieren, erscheint in 50 dieser Reiseblöcke. In 19 steht außerdem „No visits or discoveries en route“. Das gilt für die Strecke. Ob am Ziel etwas lebt, bleibt eine andere Entscheidung. Ein Nenner für freie Waldwanderungen müsste aus den konkreten Eingaben und Aufenthaltsorten abgeleitet werden.

**Warum freie Erkundung so selten einen ausdrücklichen Anstoß bekommt.** Der [Kartenvertrag](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0a7a7dac270bbda863cd9c6cc88c7d8a0336babe/avereth-engine/content/narrator/Avereth_Narrator_Contract_v4.txt#L151-L214) erlaubt unabhängige NPCs, ruhige Reisen und alltägliche Arbeit. Erfolgreiche Suche und angenommene Abenteuerquests bekommen konkrete positive Anforderungen. In W3 liefern 53 Anfragen regionale Populationen mit „No mandatory presence or attack“, 46 den Hinweis „no forced encounter“. Nur eine enthält WILD COUNTRY. Der [Hinweisplatz](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0a7a7dac270bbda863cd9c6cc88c7d8a0336babe/avereth-engine/src/context.js#L1568-L1579) muss frei sein. [wildBrief](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0a7a7dac270bbda863cd9c6cc88c7d8a0336babe/avereth-engine/src/v4/local_context.js#L107-L137) verlangt unter anderem ein geregeltes, gewürfeltes und geschlossenes PULSE-Fenster, eine passende Ankunft oder erfolgreiche offene Suche im Freien und keine laufende Auseinandersetzung. Im Gesamtarchiv erscheinen fünf Ankunftshinweise und drei Suchhinweise in Ash /18/1, Ember /21/1, EmberB /153/1, Flint /22/1 und /48/2, Kite /123/1 sowie Lore /18/1 und /54/2.

Drei W3-Situationen zeigen die Grenzen.

- [Ash /18/1, Zeile 19](../openrouter-20261221-open-world-gameplay/kampagnen/Ash/tape.jsonl.gz.raw.jsonl.receipts.gz) geht nach Readers’ Bend. Die 145 Minuten sollen ohne Unterbrechung vergehen. WILD COUNTRY schlägt erst bei Ankunft eine Sichtung vor. Die Geschichte endet bei benagtem Holz und einem verschlossenen Kanal.
- [Briar /37/1, Zeile 51](../openrouter-20261221-open-world-gameplay/kampagnen/Briar/tape.jsonl.gz.raw.jsonl.receipts.gz) sucht gezielt Schleime. Die Suchausnahme steht unmittelbar hinter dem Angriffsverbot. Die [bereits gebuchte Handlung](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0a7a7dac270bbda863cd9c6cc88c7d8a0336babe/avereth-engine/src/v4/commands.js#L1924) zeigt zwei Tiere und verlangt „No extra arrivals, movement, rewards or attacks“. Diese Kombination betrifft zwölf der 14 Ausnahmen. Die anderen beiden stehen in Reed /19/2 und /30/2.
- Briar /69/1, Zeile 86 geht nach Kiln Banks. PULSE unterbricht bei Minute 14 von 240 die Reise und verlangt eine örtlich plausible feindliche Gruppe. Die Ankunft entfällt. Die Reaktion bleibt beim Spieler.

## Rollen, Ausgabelimits und Wartezeiten

Alle Providerbelege nennen `z-ai/glm-5.3-flash` über Wafer. Die Zeiten stammen aus `response.ms` vom Absenden bis zur gelesenen JSON-Antwort. Der Median ist der mittlere Messwert beziehungsweise das Mittel der beiden mittleren Werte. P90 ist der aufgerundete 90-Prozent-Rang. Zeiten für die Bedienung, das Rendern und andere Rollen fehlen in diesen Einzelzeiten.

| Rolle | Aufrufe gesamt / W3 | Eingabe- / Ausgabetokens W3 | Median / P90 W3 in ms | Ende wegen Länge gesamt / W3 |
|---|---:|---:|---:|---:|
| narrator | 233 / 53 | 702.777 / 51.617 | 11.003 / 19.857 | 3 / 0 |
| plan | 110 / 25 | 360.177 / 12.536 | 2.350 / 9.882 | 3 / 2 |
| extract | 251 / 61 | 658.089 / 146.792 | 23.943 / 37.000 | 27 / 11 |
| party_decision | 9 / 3 | 705 / 296 | 1.706 / 3.275 | 1 / 0 |
| forge | 6 / 1 | 294 / 72 | 2.055 / 2.055 | 0 / 0 |
| comment | 8 / 2 | 820 / 254 | 2.010 / 2.760 | 0 / 0 |

Nur W3 summiert sich auf 1.934.429 Tokens und 0,110159060 USD. Für alle elf Journale sind es 8.265.034 Tokens und 0,460899614 USD, entsprechend der [historischen Abrechnung](../openrouter-20261221-open-world-gameplay/kosten/settlement.json). In W3 beansprucht extract 1.536.892 der 2.272.241 summierten Provider-Millisekunden, rund 68 Prozent. Ein kürzerer Erzählvertrag könnte die Eingabemenge senken. Ein Zeitgewinn für eine vollständige Entscheidung muss einschließlich der Auswertung gemessen werden.

**Welche Rolle wann erscheint.** Im W3-Ausschnitt stehen 344 lokale player-Entscheidungen. Davon führen 53 Schritte zu einer Erzählung. 28 kommen ohne vorgeschaltete Spielrolle aus, 24 enthalten zuvor mindestens einen plan-Aufruf und einer enthält forge. Nach jeder dieser Geschichten folgt mindestens ein extract. Die anderen Rollen haben eigene Prompts.

| Rolle | Tatsächliche Steuerung im Gesamtarchiv |
|---|---|
| plan | 2.000 Ausgabetokens, Temperatur 0,1. Katalog, Handlungsabsicht und gegebenenfalls gebundene Auswahl. 40-mal 51.299 Zeichen Systemtext (`5d5bdae7fd86`), 69-mal 51.798 mit [Bewegungsoptionen](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0a7a7dac270bbda863cd9c6cc88c7d8a0336babe/avereth-engine/src/v4/planner.js#L503-L513) (`4120d84022b3`), einmal der kürzere Intent-Planer mit 21.792 (`ec3d5120e87d`). Zwei Aufrufe haben zusätzlich 552 Zeichen Kampfregeln. |
| extract | 231-mal 39.030 Zeichen (`9c1a118e1a3b`) mit 4.000 Ausgabetokens und Temperatur 0,1. 20-mal [verkürzter Notfallvertrag](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0a7a7dac270bbda863cd9c6cc88c7d8a0336babe/avereth-engine/src/v4/extract.js#L22-L30) mit 11.384 Zeichen (`1460273ada43`). Dieser beschränkt die Auswertung auf Personen, Wesen, Dinge, Orte, Wegstopp und Tote. Nach 19 leeren Antworten steigt die Obergrenze auf 6.000. Bei Briar /170/4 bleibt sie nach einem abgebrochenen Fragment bei 4.000. Die [Wiederholung](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0a7a7dac270bbda863cd9c6cc88c7d8a0336babe/avereth-engine/src/v4/runtime.js#L1398-L1416) liefert daher keine Garantie für eine vollständige Übernahme aller ursprünglich möglichen Vorgänge. |
| party_decision | 200 Ausgabetokens, Temperatur 0,3. Acht Entscheidungen über Einladungen mit 569 Zeichen (`81c22067ec8f`) und eine taktische Bitte mit 152 Zeichen (`3f3b8ccd89f7`). Der jeweilige NPC entscheidet. |
| forge | 1.500 Ausgabetokens, Temperatur 0,6. Sechs Benennungen bereits mechanisch bestimmter passiver Fähigkeiten mit 798 Zeichen (`a6f05d632352`). |
| comment | 220 Ausgabetokens, Temperatur 0,8. Acht kurze Kommentare zu bereits entschiedenen Kampfrunden mit 640 Zeichen (`be455d48b61c`). |
| player | Lokaler Bedienkanal `local/codex`. In den 1.464 Belegen stehen je null abgerechnete Tokens und Kosten. Der Bildschirm und die Spielerrolle gehen darüber an die Bedienung. Die 344 lokalen W3-Einträge sind in den 145 Provider-Aufrufen nicht enthalten. |
| interpret, forge_repair, board | Keine entsprechenden Receipts in diesen Journalen. |

## Was ich im Vergleich verändern würde

1. **Behalten.** Der Spieler entscheidet, ob er eingreift. Ortsnamen, bekannte Individuen, Besitz, mechanische Ergebnisse und Wissensgrenzen bleiben bindend. Auch eine größere Gruppe darf ihren eigenen Geschäften nachgehen.
2. **Verdichten.** Die Karte sollte die Zuständigkeit für Regeln und Zahlen einmal erklären. Beispiele für Buchungen und seltene Grenzfälle gehören in die jeweils zuständige Engine-Situation. Konkrete aktuelle Ergebnisse, offene Entscheidungen und Ausgabevertrag bleiben sichtbar.
3. **Kontextualisieren.** Angriffsrechte klar je Ankunft, laufender Reise, echter Gefahr und bereits gebuchtem Fund formulieren. Die allgemeine Erlaubnis für Überfälle darf die konkrete Einschränkung nicht im letzten Absatz verwischen. Soll eine neue Figur selbständig angreifen dürfen, müssen Erzählauftrag und tatsächliche Zulassung dieselbe Grenze verwenden.
4. **Positiv formulieren.** Ein Ort kann eigene laufende Vorgänge besitzen. Ein konkretes Verhalten, eine sichtbare Folge oder eine erreichbare Gelegenheit gibt dem Spieler eine Wahl. Ob das beim gewöhnlichen Wandern häufiger gelingt, muss der Vergleich mit freien Handlungen zeigen. Eine ausdrücklich gewählte Jagd, ein PULSE-Überfall und eine spontane Beobachtung sind verschiedene Fälle.

## Offline nachrechnen

Aus dem Verzeichnis dieses Berichts, nach Bereitstellung des [W3-Quellstands](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/0a7a7dac270bbda863cd9c6cc88c7d8a0336babe/avereth-engine) unter dem angegebenen Pfad, genügen diese Befehle mit Python 3 und Standardbibliothek.

```bash
alt=../openrouter-20261221-open-world-gameplay/kampagnen
engine=/workspace/oww3/avereth-engine
python3 werkzeuge/versand.py "$alt" --engine "$engine" --out /tmp/versand-archiv
python3 werkzeuge/versand.py "$alt" --runs Ember,EmberB,Flint,Kite,Reed,Ash,AshB,Briar --out /tmp/versand-w23
python3 werkzeuge/versand.py "$alt" --runs Ash,AshB,Briar --engine "$engine" --out /tmp/versand-w3
```

[versand.py](werkzeuge/versand.py) akzeptiert einzelne JSONL-Dateien oder Verzeichnisse mit Receiptjournalen, jeweils unkomprimiert oder gzip. Ohne `--engine` genügen die Belege für Rollen, Blocküberschriften, Hashes, Größen, Auslöser und Laufzeiten. Mit `--engine` vergleicht es zusätzlich Preset, Kartenvertrag und Lorebuch. Ein abweichendes Lorebuch lässt sich mit `--lorebook` angeben. Unbekannte Systemtexte bleiben samt Kopfzeile und Hash erhalten. Bei neuem Wortlaut lassen sich Blockerkennung und zusätzliche Systemtreffer mit wiederholbaren Optionen wie `--block 'engine=^NEW STATE'` und `--cue 'initiative=^LOCAL INITIATIVE'` ergänzen. Benutzerdefinierte Muster prüfen alle Systemtexte. Die eingebauten Hinweise zählen nur im erkannten Narrator-Engine-Block. Fehlende oder mehrdeutige Engine-Zuordnungen werden gemeldet.

- `versand.json` enthält Kennzahlen nach Journal und Rolle, die Suchmuster, die Verteilung der Nachrichtenfolgen, die Blockstatistik und Prüfsummen der Eingaben.
- `anfragen.tsv` enthält je Receipt die Fundstelle, die Aufrufkette desselben Schritts, Längen und Hashes aller Nachrichten in Reihenfolge, Messwerte, Trigger und die vorherige Abschlussart bei wiederholter Rolle. Der Request-Hash nutzt sortierte JSON-Schlüssel. Die Nachrichten-Hashes gelten einzeln für den Text.
- `bloecke.tsv` zeigt alle Systemnachrichten einzeln in ursprünglicher Position. `reference` kennzeichnet einen erfolgreichen Textvergleich nach Ersetzung von `{{user}}` und Entfernen äußeren Leerraums. `marker` bezeichnet eine erkannte Überschrift. Ein Wechsel des Texts ist weiterhin am Hash erkennbar.
- `lore.tsv` enthält bei mitgegebenem Lorebuch alle Einträge mit UID, Schlüsselwörtern und Häufigkeiten, auch solche mit null Aktivierungen.

Das Werkzeug führt kein Spiel aus und benötigt keinen API-Schlüssel. Die Zuordnung nach Journalnamen folgt den übergeordneten Verzeichnissen. Einzelne Providerantworten zu wiederholten Anfragen bleiben erhalten. Dieselbe Receipt-ID zweimal einzulesen bricht die Auswertung ab.
