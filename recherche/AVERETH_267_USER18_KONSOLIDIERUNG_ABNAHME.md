# Avereth .267 – User18, Weltübernahme und Spielfluss

**Kandidat für den unabhängigen GPT-Diffreview.** Am Mühlenteich passen Waffe, verbrauchte Pfeile und Kampfbericht jetzt zusammen. Bei der anschließenden Questabgabe erhält der Narrator die gebuchten Einzelbeträge. In der Gildenhalle kennt er die anwesenden Gesprächspartner auch dann, wenn die ausführlichen Karten aus dem Budget fallen. Ob das Modell diese Informationen im nächsten persönlichen Spiel natürlich verwendet, ist die offene Qualitätsfrage vor User19.

Ausgangsprodukt war `89a0989fa40f39e909044c79f420cda136cf78fc` (.266), Dokumentationsbasis `0321624cb7287e87fdeead0097047978032d37da`. Der Produkt-HEAD auf `experiment/211-openrouter-helper-single-runner` ist `cabc318d82e8386a23a3f1378585cdb5d3e24806`, Build `4.3.0-c.6.6.267`. [Vollständiger Produktdiff](https://github.com/Mango1331/Claude-AI-RPG-Game/compare/89a0989fa40f39e909044c79f420cda136cf78fc...cabc318d82e8386a23a3f1378585cdb5d3e24806)

## Quellen und Methode

[User18 mit Originalen, Feedback und GPT-Reviews 04–06](../testrun_10b/user-20261128-163231-265/README.md) · [Quellenmanifest](../testrun_10b/user-20261128-163231-265/SOURCE_MANIFEST_04_266.md) · [Claude-Gegenreview](AVERETH_USER18_266_CLAUDE_GEGENREVIEW.md) · [Archivleser und Kettenreplay](claude_user18_266/README.md) · [Gezielte ausführbare .267-Gegenproben](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cabc318d82e8386a23a3f1378585cdb5d3e24806/avereth-engine/tools/replay/user18_267.mjs)

Chat, Eventexport und redigiertes ST-Log wurden entpackt. Die SHA-256-Summen beginnen mit `95627243`, `e5737c74` und `5f8daad6`. Der Abgleich der physischen Antworten mit dem Chat ergibt 17 Planner-, 25 Narrator-, 26 Extractorantworten und einen X-Repair. Auf dem festen .266-Checkout stimmen **58/58** Verarbeitungsschritte ab M28 mit den ursprünglichen Events überein. Die Runtime verarbeitet auf .267 dieselben 58 Schritte. **37** bleiben eventgleich, **21** unterscheiden sich. Beide Ketten falten ohne Fehler, mit denselben 44 Helperaufrufen und demselben einzelnen Repair bei M92. Die 25 Erzählungen stammen aus dem ST-Log.

Für die getrennten Positiv- und Negativproben lädt `user18_267.mjs ENGINE chat.jsonl answers.json` die tatsächlichen Präfixe. Auf .266 ist `--baseline` anzugeben. Die Varianten ändern gezielt jeweils den Modellbericht oder den bezeichneten synthetischen Ausgangszustand. Die Originaldateien wurden dafür nie überschrieben.

## Umsetzung im Spiel

| Paket | Befund, Änderung und Gegenprobe |
|---|---|
| AP1 · Auszahlung | M37 buchte schon auf .266 insgesamt 65 cp. `completeContract` liefert nun die während dieser Abrechnung tatsächlich entstandenen Transfers. Der Handlungstext zeigt Dann 22 cp, Sera 21 cp, Alaric 22 cp, Geldbeutel 52 cp, offene Anteile null. Bereits gezahlte Beträge erscheinen im Rückblick als kumuliert. Offene Forderungen behalten ihren Saldo, der Tod des Empfängers sperrt dessen Auszahlung. Beim kombinierten GO/Turn-in bleibt die Zusage bis zur tatsächlichen Ankunft bedingt. Die Jagdbeute bleibt beim Besitzer. M79 weist 130 cp als **1 Gold 3 Silver**, den Geldbeutel als 182 cp aus. Auch Registrierung und nachgelagerter Kauf zeigen gebuchte Münzwerte. Die bestehende Geld-, XP- und Anspruchsberechnung wurde beibehalten. |
| AP1 · Folgegespräch | In M42 überlagerte eine frühere, rechnerisch falsche Erzählung die tatsächliche Abrechnung. `settled_reward` liest den jüngsten lokalen Gildenbeleg und die Ansprüche noch bis zu drei Züge später, auch nach Partyauflösung. Ein `fact/share_terms` für ein registriertes bzw. ehemaliges Mitglied kann keinen neuen verbindlichen Anteil festlegen. Die originale M42-Behauptung wird abgewiesen. |
| AP2 und AP7 · Anwesende und Namen | In 21/25 Originalnarrationen fehlte der Anwesenheitsabschnitt. In M84–92 stand teils ausführlicher Recall zu Dann und Sera an seiner Stelle. `HERE NOW` liefert im friedlichen Spiel die tatsächlichen Szene-Handles, IDs, Distanz und Awareness auf Priorität 0. Die Kurzkarte benennt die Alaric bekannten Namen, die Ankunftskarte kennzeichnet nur mögliche Personen am Ziel. Die Beschriftung respektiert `known_name` einschließlich Teilname, Leerstring und Rückfall auf den vollständigen Namen. Andere Figuren bekommen dadurch kein neues Wissen. Detail- und Abwesenheitskarten sind budgetiert. Die fünf Originalfolgegespräche M84/86/88/90/92 bekommen jeweils den aktuellen Bestand, auch nach „hello again“. Im aktiven Kampf bleibt die Kampftabelle maßgeblich. |
| AP3 · Halle, Bar und Mühltor | M87/88 erreicht Alaric die Bar als Standpunkt in der Halle. In M91 wählt der Planner eine lokale Bewegung zum Mühltor. Eine einzelne, tatsächlich belegte Ankunft am gewählten Schauplatz kann jetzt den regulären Ortswechsel innerhalb derselben Siedlung auslösen. Erst danach werden Personen, Beobachtungen, Thread und Episode am Ziel verarbeitet. Gebühren, Wegsperren, Dungeonabschnitte, Kampf, echte Reisegrenzen und ein ausdrücklich engerer Fortsetzungsrahmen bleiben in ihren bisherigen Pfaden. Ein Ziel ist weiterhin keine Bestätigung, dass er angekommen ist. Die unveränderte X-Antwort M92 enthält lediglich einen Standpunkt und belässt ihn in der Halle. Dieselbe Erzählung mit synthetischem `arrive` legt das Mühltor genau einmal an, bucht den Wechsel und speichert dort den neuen Thread. Eine zusätzliche Probe trennt den mitreisenden Standardbegleiter vom ausdrücklich gewählten Alleingang. Der lokale Fortsetzungspfad bindet die Ankunft an den gewählten Fokus, einen im Text belegten Zielnamen und dieselbe Siedlung. Eine ausschließlich umschriebene Ankunft kann deshalb weiterhin offenbleiben. |
| AP4 und AP5 · Zeit und Wahrnehmung | Nach M78 liefert das archivierte X für die Gespräche keine verstrichene Zeit. Die Uhr bleibt in der unveränderten Kette bei 19:15. Der Vertrag fordert tatsächlich verstrichene Gesprächs- und Ortszeit über das bisherige `time` an. Eine kurze Replik darf sofort erfolgen. Ein synthetischer Barmannbericht mit drei Minuten ergibt genau drei Minuten und denselben Zustand nach Reload. Ein gebuchter Schalterdienst oder eine direkte, im Raum zugeordnete Mitteilung kann Awareness setzen. Bei `learn.how=told` bezeichnet `from` den tatsächlichen Sprecher. Der Barmannbericht erzeugt Wissen mit Quelle und Awareness. Ein unbeobachtetes Tier braucht weiterhin einen tatsächlichen `unaware`-Befund. „Basking“ in M28 genügt für den Ambush-Multiplikator weiterhin nicht. |
| AP6 · Abrede und Hörensagen | M38 enthält zwölf Silber zu dritt, Essen, Bett und ein freiwilliges Treffen am nächsten Abend. M82/M84 lieferten die abweichenden Auffassungen zweier anderer Abenteurer. `thread.t5.1` behält in der fortlaufenden Kette den ursprünglichen Text und dessen Beteiligte. Ein später Bericht belegt separat Inhalt, Zeitpunkt, Nachrichtenquelle und gegebenenfalls Sprecher. Nur der jüngste Bericht belegt zusätzlichen Platz, die Eventgeschichte bleibt vollständig. Ein Gerücht kann als Gerücht fortgeschrieben werden. In der Riemenprobe bleibt der sichtbare Riemen ein ungeklärter Vorgang, wenn X die Aussage des Barmanns als dessen Bericht kennzeichnet. Die unveränderte M90-Antwort meldet dagegen eine Auflösung und Tatsachen ohne diese Quellenangabe. Eine mögliche Lüge lässt sich daraus mechanisch nicht erkennen. Two Stools bleibt ein möglicher Treffpunkt. Ob und wann Dann wiederkommt, entscheidet die Geschichte. |
| AP8 · Bedienung und Referenzen | Der Partybereich verwendet das vorhandene Theme, die Taktikauswahl verwendet die sichtbaren Kampfnamen und behält die IDs als Auswahlwerte. Attributspunkte werden über `#assign` verteilt. Der separate Punkteeditor entfällt. Charakterstatus, Punktestand und Levelhinweise bleiben zugänglich. Neue V4-C-Kampagnen verwenden den kanonischen NPC-Namensraum. Der ursprüngliche Modellverweis wird getrennt von der Personenbeschreibung geführt. Alte Saves behalten existierende IDs und frühere Allocatorsemantik beim Replay. Eine bereits vorangestellte doppelte Referenz wird bei Neuanlage nicht nochmals erweitert. Mehrdeutige Aliaszuordnungen liefern keinen Treffer. |
| AP9 · Waffen, Munition, Zielwahl | Sera führte M29 ursprünglich mit Bogen einen Long Lunge und einen Bogenschuss aus, mit 19 Pfeilen am Ende. Bei derselben Initiative führt sie nun zwei Bogenschüsse aus und hat 18 Pfeile. Reichweiten- und Skillwahl verwenden dieselbe Waffenprüfung. Die aufgelösten Angriffseinträge tragen Ziel, Trefferfolge, Ressourcen und verbrauchte Munition bereits in den Handlungskontext. Es gibt keine zweite Waffe oder kostenlose Wechselaktion. Auf der gemeinsamen Positionslinie kann ein körperlich im Nahkampf angreifendes, instinktives Wesen einen erreichbaren Gegner am selben Platz einem entfernten Vergeltungsziel vorziehen. Grundlage sind bestehendes Monsterprofil, Disposition, natürliche Reichweite und Humanoidmerkmal. Intelligente Gegner, ausdrückliche Prioritäten, Teilfrieden und nicht erreichbare Ziele behalten die bisherigen Grenzen. Die Änderung der Ziele kann Wunden und Zugfolgen verändern. |
| AP10 · Sicht über eine Grenze | Am Orchard-track-Halt verwies `scene.approaching` auf Old Crown. Eine gewöhnliche Sichtung mit `across` geriet deshalb in die Dungeon-Slotprüfung. Die Zuordnung berücksichtigt jetzt Innenraum, tatsächlichen Schwellenstandpunkt und reservierten Bestand. Ohne gültige Population scheitert die Hirschsichtung im Freien mit und ohne `across` an derselben Populationsprüfung. Mit einer separat gesetzten lokalen Hirschpopulation L4–7 wird jeweils ein zugehöriges Tier gebucht. User16 prüft die Gegenrichtung bis zum ersten und zweiten echten Dungeonabschnitt mit denselben Kundschaftern. |

## Promptkosten und Nachweisgrenzen

Die realen .266-Requests enthalten laut Provider 246.066 Inputtokens für P, 285.453 für N, 404.082 für X und 16.195 für den einzigen Repair. Für .267 liegen lokal erstellte Requests, ST-Zustellung an den Mock und Schätzwerte vor. Es gibt keine neue Providerabrechnung oder Messung natürlicher Antwortqualität.

| Messung auf der vollständigen Fortsetzung | .266 | .267 |
|---|---:|---:|
| N-Engineabschnitte, 25 Stück, Zeichen gesamt | 181.710 | 181.265 |
| N-Engineabschnitte, geschätzte Tokens gesamt | 42.266 | 42.166 |
| N-Abschnitte mit Budgetüberlauf, maximaler Überlauf in Schätztokens | 13 / 379 | 12 / 370 |
| M84 / M86 / M88 / M90 / M92, geschätzte Tokens des Engineabschnitts | 1.554 / 1.585 / 1.490 / 1.535 / 1.509 | 1.557 / 1.581 / 1.584 / 1.564 / 1.579 |
| 17 lokal gebaute P-Requests, Inhaltszeichen | 975.968 | 977.345 |
| 26 lokal gebaute erste X-Requests, Inhaltszeichen | 1.707.721 | 1.723.019 |
| Ein X-Repair, Inhaltszeichen | 68.017 | 68.818 |

Die fünf späten Gildengespräche bleiben auf beiden Builds innerhalb ihres Packbudgets. Ausführlicher Recall hat weiterhin Opportunitätskosten. Das X-Vokabular kostet im Mittel rund 588 zusätzliche Zeichen je Erstextraktion. Die .211-Narratorbeschreibung bleibt inhaltlich identisch. Lediglich die zur Laufzeiterkennung verwendete Revisionszeile lautet .267.

## Technische Abnahme

- **Node:** 3.674 von 3.674 Tests bestanden, keine übersprungen.
- **Historische Originalpräfixe:** 2.235 Fälle gegen die bestehende Baseline und ihre verketteten, einzeln gebundenen Freigaben. 157 geänderte Einträge gegenüber .266 wurden anhand der vollständigen Eventdifferenzen geprüft. Darunter stammen 110 neu gebuchte Referenzfelder aus der Trennung von Beschreibung und technischer Identität, zwei Personen erhalten konsistent die kürzere ID, und 41 Handlungstexte ändern sich. Zusätzlich enthält die Ablehnungsdiagnose in einigen Fällen die neuen optionalen Quellenfelder mit null. Bei der Heiltrankquittung stehen neben 40 cp die 4 Silver. 1.406 Abweichungen zur historischen Baseline sind durch exakte Vergleichswerte gedeckt, null offen und null veraltete Freigaben.
- **Modernes Replay:** 298 Fälle einschließlich Fold-, Reload- und Zustandsinvarianten. 255 geänderte Fälle gegenüber .266, davon 229 ausschließlich im Prompt und 26 auch im Ausgabe-/Zustandsfingerprint. Die Änderung in `moss-242#69` betrifft die Schnappschildkröten und die tatsächlichen Ziele. Alaric endet bei 71 statt 43 HP, Ossen bei 23 statt 38 HP. Der Wiederholungstest über die geprüfte Manifestkette meldet keine offenen Abweichungen. Die sechs schon vorher unvollständigen physischen Antwortpfade und 31 ungenutzte aufgezeichnete Folgeantworten bleiben ausgewiesen. [Einzelfälle des modernen Vergleichs](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cabc318d82e8386a23a3f1378585cdb5d3e24806/avereth-engine/tests/replay/modern/user18_267.json)
- **SillyTavern 1.19:** 70/70 im Party-/Weltpfad, 42/42 im Handel, 31/31 im nativen Speicherpfad und 33/33 bei Szenenwechsel, Raststeuerung und Wiederbegegnung mit dem User16-Präfix mit lokalem Mock bestanden. Das Archiv enthält beide Active-Scene-Zeilen bei M82. In der geladenen Originalszene stehen Adventurer A und B jeweils in SHORT über den fünf eingeklappten Warenzeilen. Der tatsächlich zugestellte N-Request des nächsten Gesprächs führt beide Anwesenden. Gesondert geprüft wurden historische Speicherung, sichtbare Ausgabe, nachvollziehbare Ziele sowie aktuelle Teilnehmer im zugestellten Modellkontext. Revisionsproben der bestehenden Suites umfassen Edit, Swipe, Regenerate, ausstehende Extraktion und Reload.
- **Grenzen:** Die Korrektur von M92, der Quellenangabe für den Riemen und der verstrichenen Gesprächszeit verlangt, dass ein künftiges Modell die dafür vorgesehenen Felder tatsächlich liefert. In einer unveränderten Erzählung mit unvollständiger Extraktion bleiben diese Mängel sichtbar. Die Abnahme belegt keine garantierte Vermeidung wiederholter Gesprächsinhalte, keine natürliche Providerlatenz und keinen persönlichen Durchlauf auf .267. Reale Providerkosten **0 USD**.

Die technischen Suites lassen sich im Ordner `avereth-engine` mit `npm test`, `npm run replay:check` und `npm run replay:modern` wiederholen. Für den Gildenhallen-Smoke erhält `tools/st_live/isolated.mjs --mode party217` zusätzlich zu den archivierten User13/14-Chats die Variablen `AVERETH_USER18_CONTINUATION` (entpackter .266-Chat) und `AVERETH_USER18_ANSWERS` (zugeordnete Originalantworten). Damit prüft der Browser nach dem Anzeigen von M82 auch das tatsächlich gesendete P/N/X des Folgegesprächs.

![Isoliertes ST 1.19, Gildenhalle im geladenen User18-Chat. Adventurer A und B in SHORT, darunter das eingeklappte Warenangebot mit fünf Zeilen.](abnahme_267/user18-gildenhalle.png)

## Vorbereiteter natürlicher A/B-Vergleich

Vor dem ersten bezahlten Request prüfen beide isolierten ST-Profile denselben Originalpräfix von M0 bis einschließlich M28. Die 29 Chatnachrichten haben als kanonisches JSON die SHA-256-Summe `47a8d2d9e565a437b8c934b052187bf6986d4cf9ee54aaecd434987dd9c3cccd`, der gefaltete Zustand `67475d7c45a2265f3b0a712c17e199bccc365eca8135e97b6618910a383abc9c`. Kontrollwerte sind 11:10, 30 cp, Alaric, Dann, Sera und vier Echsen am Mühlenteich. A lädt .266, B .267. Beide erhalten dieselbe inhaltliche .211-Karte mit ihrer passenden Revisionszeile, dieselben übrigen Assets, Kontextbudgets und Historie, dieselben Sampling- und Streamingeinstellungen. Vorrangig GLM-5.3-Flash über OpenRouter/Wafer-US, N mit Temperatur 0,9, Top-p 0,95, Ausgabelimit 4.096. Route und tatsächliche Preise vor dem Start erneut prüfen.

| Zug | Gemeinsames Spielerziel | Vorgesehene Eingabe bei passendem Zustand |
|---|---|---|
| 1 | Die bestehende Jagd mit den tatsächlichen Begleitern ausführen. Bei offenem Kampf hat der nächste legale Kampfzug Vorrang. | Let me start the ambush and you two pick off what is still breathing. |
| 2 | Nach dem Kampf nach Befinden und Verbrauch fragen, ohne Beuteübergabe zu unterstellen. | Is everyone all right? Sera, how are you doing for arrows? |
| 3 | Mit den Begleitern zur Gilde zurückgehen. | I head back to the guild hall with the others. |
| 4 | Den erreichten Jagdauftrag abgeben, Auszahlung und Empfänger zusammen mit dem Save prüfen. | I turn in the millpond job. |
| 5 | Mit einem bekannten Begleiter über das nächste Vorhaben sprechen. Ein freiwilliges Angebot auch ablehnen dürfen. | What are you two doing next? |
| 6 | Die Gruppe verlassen oder im Einvernehmen vor Ort warten. Den tatsächlich vereinbarten Ort und die Personen notieren. | Let’s part ways for now. Where might we find each other later? |
| 7 | In der Halle jemanden kennenlernen. Nur verfügbare Gesprächspartner verwenden. | I look around the hall and go over to someone I haven’t met. Hello. |
| 8 | Nach einem früheren Vorgang oder einer Wegbeschreibung fragen. Wissen und Berichte nach Sprecher auseinanderhalten. | What have you heard about work around the mill road? |
| 9 | Einer gewählten örtlichen Wegbeschreibung folgen. Personen, Zeit und Schauplatz nach Ankunft vergleichen. | I follow the directions I was given. |
| 10 | Zur Gilde oder zum belegten Treffpunkt zurückkehren und ein früheres Gespräch aufnehmen, sofern sein Partner tatsächlich da ist. | I head back to the guild hall and look around. |

Der Vergleich bewertet je Arm dieselben Ziele bei ungefähr zehn zusammenhängenden Zügen. Die Beispieltexte werden nur so weit angepasst, wie es ein abweichender Zustand erfordert. Gibt niemand eine Wegbeschreibung, wählt der Spieler einen bereits sichtbaren Schauplatz und protokolliert diese Abweichung. Natürlich auseinanderlaufende Ergebnisse, verweigerte Einladungen oder ein noch laufender Kampf bleiben im Verlauf. Keine erzwungene Wiederbegegnung, geheime Reparatur oder nachträgliche Angleichung der Texte. Pro Zug werden Eingabe, P/N/X einschließlich Reparaturen, Zustandsänderungen, verstrichene Spielzeit, tatsächliche Provider-Tokens und Kosten erfasst. Für die Wartezeit getrennt messen bis N-Ende, X-Ende, aktualisiertes HUD und Speicherbestätigung. Die Prosa beider Arme anonymisiert auf Wiedererkennung, Wiederholung, nachvollziehbare Auszahlung, glaubwürdige neue Entwicklung und sinnvolle Fortsetzbarkeit lesen.

Vor Ausführung ein separates Gesamtlimit für beide Arme festlegen. Bei unklarem Abschluss erst den gespeicherten Zug und die Providerabrechnung prüfen. Die zwei früheren Zehnzugkampagnen kosteten zusammen **0,037626754 USD**. Als Planwert für beide neuen Arme zusammen sind etwa **0,04–0,10 USD** plausibel, abhängig von Route, Antwortlänge und Reparaturen. Die Ausführung bleibt bis zu einer separaten Kostenfreigabe offen. [Gemessener früherer A/B-Vergleich](AVERETH_265_NARRATOR_CONTRACT_AB_VERGLEICH.md)

## Sicherungen, Installation und Übergabe

| Produktcommit | Gesicherter Stand |
|---|---|
| [51980f6414583188e1deb2bf96a66fd0df9d803e](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/51980f6414583188e1deb2bf96a66fd0df9d803e) | Auszahlung, Präsenz, Weltübernahme und HUD auf .267 |
| [f32396f3672c6a3b68a47b76408e1cef07d94b6b](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/f32396f3672c6a3b68a47b76408e1cef07d94b6b) | Referenzen aus früheren Saves und kompakte Erinnerungen |
| [633dd0656d13c5019767db3cba677e9f5d378a7a](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/633dd0656d13c5019767db3cba677e9f5d378a7a) | Lokale Ankunft, direkte Interaktion und Quellen mit User18-Gegenproben |
| [e4ba3afde5d55e0d640f21a67194ff433353f2cf](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/e4ba3afde5d55e0d640f21a67194ff433353f2cf) | Zielwahl auf instinktive, körperlich angreifende Tiere begrenzt |
| [1be474fb24f500dde7b02e6a496fd57d56425e85](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/1be474fb24f500dde7b02e6a496fd57d56425e85) | Browser- und Korpusabnahme, getrennt geprüfte Replayabweichungen |
| [cabc318d82e8386a23a3f1378585cdb5d3e24806](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/cabc318d82e8386a23a3f1378585cdb5d3e24806) | Mitreisende an den angenommenen lokalen Ankunftsschritt gebunden |

Die folgenden Pfade beziehen sich auf den Ordner `avereth-engine/`.

**Geänderte installierte Dateien**

- `content/commands.json`
- `content/deltas.json`
- `content/narrator/Avereth_Narrator_Contract_v4.txt`
- `manifest.json`
- `package.json`
- `src/combat.js`
- `src/context.js`
- `src/delta.js`
- `src/engine.js`
- `src/party_line.js`
- `src/state.js`
- `src/threads.js`
- `src/ui_party.js`
- `src/ui_trade.js`
- `src/util.js`
- `src/v4/commands.js`
- `src/v4/guild.js`
- `src/v4/party_actions.js`
- `src/v4/travel_continuation.js`
- `src/v4/world.js`
- `style.css`

**Geänderte Entwicklungs-, Test- und Dokumentationsdateien**

- `docs/HUD_STYLE.md`
- `tests/replay/accepted_user18_267.json`
- `tests/replay/modern/user18_267.json`
- `tests/replay/replay.test.js`
- `tests/v4/npc_e2b.test.js`
- `tests/v4/npc_e2b_host.test.js`
- `tests/v4/npc_e3_compact.test.js`
- `tests/v4/planner_c6.test.js`
- `tools/replay/modern.mjs`
- `tools/replay/user18_267.mjs`
- `tools/st_live/party217_smoke.mjs`
- `tools/st_live/trade_hud_smoke.mjs`

Für User19 den vollständigen Ordner `avereth-engine` aus dem verlinkten Endcommit in der persönlichen Extension-Installation ersetzen. Die installierte Charakterkarte öffnen, das Feld **Description** durch den vollständigen Inhalt von `content/narrator/Avereth_Narrator_Contract_v4.txt` dieses Builds ersetzen und speichern. Extension und Karte nach dem Neuladen auf .267 prüfen. Bestehendes Preset, Lorebook und Regex sowie andere Kartenfelder können weiterverwendet werden. Eine neue persönliche Kampagne beginnt erst nach Diffreview und Nutzerfreigabe.

## Abschlussgegenproben und Kandidat .268

Der gemeinsame GPT-/Claude-Review führte zu drei gezielten Korrekturen auf `67d39aadee9c118df2aa317dff0f5414913a50f0`. Der Abschnitt oben dokumentiert weiterhin den getesteten Stand .267. [Produktdiff .267 → .268](https://github.com/Mango1331/Claude-AI-RPG-Game/compare/cabc318d82e8386a23a3f1378585cdb5d3e24806...67d39aadee9c118df2aa317dff0f5414913a50f0)

| Gegenprobe | .267 | .268 |
|---|---|---|
| R1 · M91 mit synthetischer Erzählung und falschem `arrive` | „Alaric stood at the exit and looked toward Mill Gate End“ buchte das Mühltor. Die erste Probe mit „could see“ wurde bereits abgewiesen. | Der Standort am Ausgang bleibt erhalten, auch mit „looked at“. „He walked to Mill Gate End“ und „At Mill Gate End, Alaric brushed mud from his boots“ buchen das Ziel. Die originale M92-Prosa mit ergänzter Ankunftsmeldung funktioniert ebenfalls. Der unveränderte Originalbericht enthält diese Meldung weiterhin nicht. |
| R2 · M37 mit synthetisch vereinbarter Sondervergütung | Die Abgabe buchte 65 cp brutto, Sera erhielt 80 cp, im Beutel blieben 15 cp. Im Handlungstext stand „Alaric retains -15 cp“. Die Behauptung einer negativen Münzstückelung bestätigte sich nicht. | Der Handlungstext nennt 15 cp aus Alarics eigenem Vermögen zusätzlich zur Gildenvergütung und 15 cp Endvermögen. Nur die Darstellung liest den signierten Saldo. Die Münzformatierung erhält den positiven Betrag. |
| R3 · Mossback, zwei identifizierbare Kundschafter jenseits des Standpunkts | Mit Torwort funktionierte die Sichtung. Ohne Torwort wurde der reservierte Ref abgewiesen. Beim individuellen Ref entstanden zwei unabhängige Figuren (`mon.lookouts_1/2`). In beiden Fällen legte der anschließende Eintritt die zwei reservierten Gegner neu an. Mit individuellem Ref existierten dadurch vier IDs für zwei beschriebene Gegner. | In beiden Varianten erhält der reservierte Slot genau zwei Figuren. Nach dem Eintritt stehen dieselben IDs im ersten Abschnitt. Beim Eintritt entsteht keine neue Kreatur. Die lokale Hirschpopulation am Orchard-track-Zwischenhalt funktioniert mit und ohne `across`. |

R1 nutzt den bestehenden Narrationsbeleg und die bestehende Prüfung von Anwesenheit und erreichtem Standpunkt. Bei einer lokalen Bewegung muss der Standort sprachlich zum Ziel gehören. Der Pfad erlaubt auch den szenischen Wechsel, bei dem der Ausgangsort zurückbleibt und das Ziel als neuer Schauplatz beschrieben wird. Freie Umschreibungen bleiben modellabhängig. R3 verwendet die bestehende Dungeonreservierung, den expliziten Ref oder eine grenzüberschreitende Sichtung des passenden unabhängigen Körperplans. Anzahl, individuelle sichtbare Merkmale, Distanz und Beleg bleiben Teil der Slotprüfung. [User18-Gegenproben](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/67d39aadee9c118df2aa317dff0f5414913a50f0/avereth-engine/tools/replay/user18_268.mjs) · [Schwelle und anschließender Eintritt](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/67d39aadee9c118df2aa317dff0f5414913a50f0/avereth-engine/tools/replay/user16_scene.mjs)

**Regressionen.** 3.674/3.674 Node-Tests bestanden. Historisch 2.235 Fälle mit 1.406 bereits exakt dokumentierten Abweichungen und null offenen. Modern 298 Fälle ohne geänderten Vergleichswert, bei sechs zuvor unvollständigen Antwortpfaden. Die unveränderten 58 Originalschritte aus User18 liefern dieselbe Replay-Auswertung wie .267, einschließlich des einzelnen Repairs bei M92. Die User18- und User16-Gegenproben liefen über die lokalen Produktfunktionen. Kein Replaymanifest angepasst. Eine neue ST-Browserabnahme wurde für diesen begrenzten Nachtrag nicht ausgeführt.

**Freigabevorlage für den natürlichen Vergleich.** Arm A verwendet weiterhin .266 (`89a0989f`), Arm B jetzt .268 (`67d39aad`). Der oben definierte Zehnzugverlauf, die .211-Narratorbasis und die Providerkonfiguration gelten für beide Arme. Der erneute Offline-Abgleich der 29 Startnachrichten bis M28 und beider gefalteter Zustände bestätigte die beiden oben dokumentierten kanonischen SHA-256-Werte. Beide Arme beginnen um 11:10 mit 30 cp am Mühlenteich. Pro Zug die gebuchten Ergebnisse gegen die tatsächlich erzählte Auszahlung, anwesende Sprecher, Wiedererkennung, Fortentwicklung früherer Geschichten, Ortswechsel, Uhrzeit, direkte Wahrnehmung und Herkunft von Informationen lesen. Aufrufe, Token und Zeiten bis N-Ende, X-Ende, HUD und Speicherung getrennt erfassen. Schätzung für beide Arme zusammen 0,04–0,10 USD. Tatsächliche Kosten dieses Auftrags 0 USD. Der natürliche Vergleich und User19 sind offen.

Die Installation folgt der Anleitung oben mit dem vollständigen Extensionordner aus dem .268-Endcommit und dessen Description-Datei. Die Kartenrevision ist .268, der erzählerische Inhalt weiterhin .211. Weitere ST-Assets sind nicht erforderlich.
