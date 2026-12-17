# Avereth .287 · Konsolidierung der regulären Architektur

**Gesicherter Zwischenstand vom 7. Dezember 2026.** Die technische Entwicklung des Experimentkandidaten K0 ist abgeschlossen. Die vollständige Release-Abnahme, die beiden Replay-Korpora, die isolierte Standardkampagne und zusätzliche Browserproben sind bestanden. Die natürliche Untersuchung wurde auf Nutzerwunsch nach vier begonnenen Kampagnen und 29 Eingaben beendet. Für jeden Seed liegt nur der zuerst gestartete Arm vor. Eine Aussage über die natürliche Überlegenheit von K0 gegenüber A0 bleibt offen. Der reguläre Produktstand bleibt A0.

| Rolle | Verbindlicher Commit | Verwendung |
|---|---|---|
| A0 | `851f6278268222d7be73aa454c069f900884486c` | Regulärer Produktstand und geplante natürliche Kontrolle |
| A1 | `b304f65135f09e7747810c76310e4570aa976042` | Geprüfte Entwicklungsbasis |
| B0 | `e195a1cf73070fa38433683a8bc0754a00ff9c6f` | Früher Versuch mit Schrittbindung und deterministischer Jagd |
| B1 | `9655e563c743f4185a2954562779dfbcb18b99fa` | Erweiterte Besuchsreferenz |
| B2 | `92021bc4b313edcaba9fbe4de204bdaa53d262ca` | Reduzierte Besuchsreferenz |
| B3 | `e4215721b0c457828044623c79dde3a5bed3a8cc` | Unveränderter historischer Abschluss und deterministische Gegenreferenz |
| K0 | `2d12cdd2ed881e8cdfc7302d11ee7d04f7e22a75` | Technisch abgenommener Abschluss auf `experiment/287-codex-ab-control-optimisation` |
| main vor der Veröffentlichung | `8d8850478c3bac90ea9d35d492e18706099b96d8` | Früherer Abschlussbericht und Originalarchive |

[Geprüfter K0-Commit](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/2d12cdd2ed881e8cdfc7302d11ee7d04f7e22a75) · [Neue Originalarchive](../testrun_10b/openrouter-20261207-codex-konsolidierung/) · [Übergabe für den nächsten Chat](../testrun_10b/openrouter-20261207-codex-konsolidierung/auswertung/abschluss/UEBERGABE.md)

## Von der Eingabe zum spielbaren Anschluss

Die Untersuchung beginnt beim Unterschied zwischen einer erzählten und einer verfügbaren Handlung. Bei der Dungeonrückkehr waren Instanz, Individuen, gebuchter Raum, Tod und verbleibende HP längst gespeichert. Die Schilderung war glaubwürdig, der nächste Angriff fand trotzdem kein Ziel. Bei der Gildenregistrierung hatte der Spieler Ziel, Zustimmung und zwei Silber angegeben. Der zusätzlich vom Planner gelieferte Zahlenwert blockierte schon den Eintritt in die Spielverarbeitung. Beim Sextanten oder der Tasche stellte sich eine andere Frage. Ein anderer Gegenstand desselben Namens kann existieren, während das Vertragsobjekt an eine eigene Quelle, Verwahrung und Suchbedingung gebunden ist. Eine Namensgleichheit würde die Sicherheit der Questgutschrift schwächen.

K setzt an der Stelle an, an der der jeweilige Sachverhalt verbindlich wird. Die zitierte Spielerhandlung erteilt die Autorität für Zahlung, Bewegung oder Suche. Danach gelten die vorhandenen Regeln für Weg, Kosten, Schwellen und Wurf. Der Narrator erhält die bereits bestimmten Folgen. Der Extractor liefert neue beobachtete Tatsachen und Beziehungen. Der Weltpfad löst deren Subjekte, Orte und berechtigte Übertragungen auf und erzeugt die Ereignisse. Fold, HUD und Folgeturn beziehen sich auf dieselbe Identität und denselben gebuchten Zustand. Ein Heiler kann ablehnen, ein Jäger kann nur eine Spur finden und ein Kauf kann am Preis scheitern. Spielbar ist eine solche Grenze, wenn die nächste Entscheidung zur tatsächlich entstandenen Lage passt.

Das frühere B verlangte für lokale Folgen optional eine Besuchsnummer. In den ursprünglichen B0-Kampagnen kam sie kein einziges Mal vor, später ließ sie sogar legitime Wirte und Gegner verschwinden. Die früheren ABC-, ABC2- und OPT-Versuche hatten bereits gezeigt, wie zusätzliche allgemeine Ankunftsbelege die freie Bewegung und die Suche nach unbekannten Zielen behindern können. Die Konsolidierung behält den regulären Bewegungsvertrag bei. Ihre Quellen sind der Designkanon, die dokumentierten Entscheidungen zur offenen Reise, die Konsolidierung .286, die .287-Korrekturen und die gespeicherten Gegenbeispiele. [Designkanon](../02_DESIGN_KANON.md) · [Register](../ideenregister/REGISTER.md) · [Quellenindex der Reiseforschung](archiv/README.md) · [Architekturvertiefung](AVERETH_REISE_ORT_SZENE_ARCHITEKTUR_CODEX_VERTIEFUNG.md) · [B-Abschluss](AVERETH_REISE_SZENE_CODEX_EXPERIMENT_ABSCHLUSS.md) · [Vorheriger natürlicher Vergleich](AVERETH_CODEX_AB_ARCHITEKTURVERGLEICH.md)

## Was sich am Spiel ändert

| Bereich | Entscheidung der Engine und beobachtbarer Anschluss | Reichweite des Nachweises |
|---|---|---|
| A · Vertragsobjekte | Die Reservierung verbindet Auftrag, kanonisches Objekt und physische Quelle. Eine tragbare Neuschöpfung aus einer nackten TAKE-Quittung scheitert. An der belegten Quelle kann dieselbe reservierte ID hinter einem tatsächlich erzählten Hindernis entstehen. Ein erfolgreicher Suchwurf öffnet dieses Hindernis noch nicht. | In fünf alten Kampagnen wurden neun Eingaben mit den Originalantworten erneut gespielt. In B1 · 19018 E74–76 gibt es eine Tasche. Der alte Planner zeigt in E76 auf die verschwundene Kopie. Nach alleiniger Auswahl der jetzt sichtbaren ID führt der bestandene Hinderniswurf zu tatsächlichem PC-Besitz und erfülltem Rückholziel. Gewöhnliche bekannte Objekte behalten ihre eigene ID. [Originale und Grenzen](../testrun_10b/openrouter-20261207-codex-konsolidierung/technik/identity/) |
| B · Rückkehr | Nach einer bestätigten Ankunft in genau dem bereits besuchten Dungeonabschnitt werden die dort bezeugten lebenden Individuen aus der bekannten Belegung angeboten. Der Fold enthält bereits Identität, HP und den Tod des vierten Gegners. Für Händler, Begleiter und frei wandernde NPCs gelten ihre jeweiligen Gegenwarts- und Zustimmungsregeln. | A0 · 19014 E60 zeigt drei erreichbare Zielkarten mit 34, 29 und 24 HP. Der spätere freie Text „nearest“ entscheidet zwischen den gleich weit entfernten Gegnern keinen bestimmten aus. Im getrennten Anschlussversuch gelangt ein ausdrücklich gewähltes Tier in Reichweite, die HUD-Handlung eröffnet tatsächlich einen Kampf mit den drei Überlebenden. [Original und Anschluss](../testrun_10b/openrouter-20261207-codex-konsolidierung/technik/presence/) |
| C · Lebenszustand | Eine neue lokale Person oder Kreatur kann mit einer überprüfbaren Beobachtung als bereits tot entdeckt werden. Sie hat eine Ortskarte ohne Handlungsangebote. Eine lebende bekannte Entität kann damit weder getötet noch an einen anderen Ort versetzt werden. Entdeckte Körper zählen weder als besiegte Gegner noch für eine Tötungsquest. | Der Originalerzähler beschreibt am Fingerpfosten fehlenden Atem, kalte Haut und Fliegen. Das alte X meldet den Tod als Fakt, liefert aber keinen der Person eindeutig zugeordneten zitierbaren Todesbefund. A1 erzeugt eine ansprechbare lebende Person, K verwirft diese Einführung. Ankunft und Spur bleiben erhalten, die Leiche und der davon abhängige Questschritt fehlen im historischen Fall. Ein ergänzter eindeutiger Satz bei sonst gleichem X genügt zur toten Karte. Weitere Beispiele trennen Drittleiche, Verwundung, Schlaf, falschen Ort und einen bereits lebenden Gegner. Ein „unconscious“-Fakt allein lässt bei Nichtkämpfern Talk und Angriff weiterhin zu. [Reproduktion und Zustände](../testrun_10b/openrouter-20261207-codex-konsolidierung/technik/presence/life/) |
| D · Suche | Der bereits bezahlte PER-Wurf kann einen örtlich bekannten Populationstyp, eine verfolgte Spur oder das genau gewählte reservierte Objekt auflösen. Bei einem bedingten Zielweg muss das Ziel erreicht sein. Beim Rückholobjekt müssen Spielerzitat und Suchfokus denselben Kandidaten bestimmen. Bei der Jagd können die vorhandenen Individuen, das bejagte Gebiet und die örtlich bekannte Beute eine konkrete Sichtung tragen. Ein offener lebender Kontakt, eine belegte Spur und ein gescheiterter Wurf haben unterschiedliche spielbare Folgen. | User26 erreicht mit fehlendem Fund in X ein angreifbares Individuum bei unverändertem Abschussstand 1/3. B0 · 19015 E59 bucht bei Wurf 15 den tatsächlich verfolgbaren Spurfaden. B1 · 19018 E48/E53 scheitern mit unveränderten Würfen 64/57. „The next ditch serpent.“ kann als vollständige Wahl unmittelbar nach dem lokalen Abschuss genügen. Beim Warten auf das Verschwinden desselben Tieres begründet auch ein irrtümlicher SEARCH-Plan keinen Fund. Ankunft ohne weitere Suchaktivität behält die bedingte freie Erzählmöglichkeit. Einfache und zweideutige Suchziele wurden auch mit zwei Schatullen und identischem Wurf geprüft. [Suchproben](../testrun_10b/openrouter-20261207-codex-konsolidierung/technik/search/) · [Gemeinsame Identitätsprüfung](../testrun_10b/openrouter-20261207-codex-konsolidierung/technik/integration/a1-audit.md) |
| E · örtliche Folgen | Die reguläre Reise kann am gewählten Ziel, einem tatsächlichen Zwischenhalt oder an einer belegten Unterbrechung enden. Eine Ortsangabe und die Einführung eines konkreten Subjekts können eine Folge dem richtigen Schritt zuordnen. Bei einem abgelehnten Eintritt scheitern die davon abhängigen Behauptungen gemeinsam. Eine abgewiesene ortsgebundene Ware kann über eine spätere freie Besitzquittung am selben Besuch keine Kopie liefern. | Zwei originale Reiseunterbrechungen stellen vier beziehungsweise drei Gegner bereit. Die Schutzproben umfassen Ursprung, zwei Wege, fehlende Ankunft, Schwellenbeobachtung, unsichtbare Personen, Begleiter und Rückkehr. In zwei Fällen mit gewöhnlicher Ankunft und Begleitung genügte schon der reguläre Pfad. [Halte und Gegenproben](../testrun_10b/openrouter-20261207-codex-konsolidierung/technik/scene/) |
| F · Handel und Zahlung | Spielerwortlaut, Anbieter, Ware, gewählte Menge und Bedingungen begrenzen die Annahme. Eine vollständig bezahlte, gleiche Leistung kann kein zweites Mal belastet werden, eine weitere gewählte Sitzung hat einen eigenen Preis. Bei einer aktiven eindeutigen Zahlung stammt der Betrag aus der vorhandenen Geldgrammatik, der bestehende Geldpfad prüft Zustimmung und Empfänger. | Brissa E37 lässt die 30 Kupfer für die falsche Ware unangetastet. Die Fähre E26 kostet einmal 2 Kupfer, E27 kostet 0. Die Registrierung E6 bucht 50→30, registriert die Figur und benötigt die zweite archivierte Plannerantwort nicht. Eine Frage mit anschließender Anapher in E7 und eine Annahme ohne örtliche berechenbare Leistung in E8 bleiben als eigenständige Eingaben offen. Weitere Warenkörbe, Gravur, zweite Sitzung, andere Anbieter und frei vereinbarte Leistungen sind einzeln belegt. [Finanzprüfung](../testrun_10b/openrouter-20261207-codex-konsolidierung/technik/money/F1-F3.md) |
| G · freiwillige Übergabe | Der Empfänger muss das Annehmen gewählt haben. Die direkte Schilderung der tatsächlichen Übergabe muss Münzart und Zahl stützen, der Geber muss verfügbar sein. Zusagen, konkurrierende Beträge und die bloße Verfügbarkeit einer Mahlzeit lassen den Geldbeutel unberührt. Es genügt die vorhandene Besitz- und Geldbuchung. | A1 · 19015 E54, E59 und E60 trennen den abwesenden Geber, hingehaltene Münzen und die tatsächliche Lohnübergabe. Erst E60 bucht 0→2. E49, E58 und E59 bilden getrennt die erhaltene, bereitgestellte und gegessene Suppe ab. Die Währungsproben umfassen Kupfer, Silber und Gold. [Originalantworten und Zustand](../testrun_10b/openrouter-20261207-codex-konsolidierung/technik/scene/) |

Die Gildenwahl nutzt die im Spielertext eindeutig gewählte ausgeschriebene Karte. So kann eine falsche, aber gültige Planner-ID korrigiert werden. Bei zwei gewählten Aushängen bleibt jede Annahme an ihren Satzteil gebunden. Eine spätere Frage, ein bloßer Vergleich oder der Ausschluss einer zweiten Ware beziehungsweise eines zweiten Vertrags ändert die erste positive Wahl nicht. Die 14 ursprünglich verlorenen Archivannahmen erreichen wieder aktiven Vertrag, einen eigenen Schein, freigegebenen Erzählerkontext und identischen Zustand nach dem Laden. Die hilfreichen A1-Hinweise für bekannte Gilden-, Dungeon- und Brettzustände bleiben erhalten. [Brett- und Gildenprüfung](../testrun_10b/openrouter-20261207-codex-konsolidierung/technik/integration/a1-audit.md)

Bei der Jagd bleibt ein konkretes Tier über seine individuelle Referenz im Suchergebnis erreichbar. Die regulären Entwicklungsbelege für damit verbundene Attributprüfungen folgen weiterhin dem bestehenden Feature- oder Fundnachweis. Eine reine Jagdsichtung erzeugt keinen zusätzlichen passiven PER-Beleg. Die gesonderte Körper-/Jagdprobe zeigt außerdem, dass auch eine spätere unzutreffende Todesmeldung über das bereits gefundene Tier weder den Abschussstand erhöht noch einen zweiten Körper anlegt. [Suchprüfung](../testrun_10b/openrouter-20261207-codex-konsolidierung/technik/search/) · [Gemeinsame Körper- und Jagdprobe](../testrun_10b/openrouter-20261207-codex-konsolidierung/technik/presence/life/)

Als zusätzliche Quellen bleiben der Fachplan, seine Gegenprüfung und die beiden unmittelbar vorausgehenden Produktabnahmen maßgeblich. Sie erläutern insbesondere die offene Reise, die Bindung von Wissen an tatsächliche Wahrnehmung und die bisherigen Such- und Dungeonkorrekturen. [Fachplan](AVERETH_FACHPLAN_EINHEITLICHE_REISE_ORT_SZENE.md) · [GPT-Abschlussreview](AVERETH_FACHPLAN_EINHEITLICHE_REISE_ORT_SZENE_GPT_ABSCHLUSSREVIEW.md) · [Abnahme .286](AVERETH_286_REISEKONSOLIDIERUNG_ABNAHME.md) · [User26 und .287](AVERETH_287_USER26_KORREKTUREN_ABNAHME.md)

## Nachweise und Grenzen der Messung

Jede geprüfte ursprüngliche Modelleingabe wird von ihrem gespeicherten Stand aus ausgeführt. Eine geänderte Auswahl, eine ergänzte eindeutige Beobachtung oder ein Folgezug auf dem neu berechneten Stand erscheinen gesondert. Manche historischen B-Nachrichten enthalten Ereignisse oder Modellfelder, die der reguläre Vertrag nie kannte. Ein fehlender passender Antworttyp nach einer erfolgreichen Reparatur ist als Lücke dokumentiert. Ein grüner Modelltest allein sagt wenig darüber aus, ob der nächste Angriff auswählbar ist, ein Vertrag erfüllt werden kann oder ein Empfänger wirklich Geld besitzt. Dafür wurden die gespeicherten Zustände, HUD-Angebote und tatsächlichen Folgeaktionen geprüft.

Die Browser-Nachweise laufen in der markierten isolierten SillyTavern-Installation auf 1.19.1. Die erweiterte Prüfung spielt drei Fälle aus den früheren Kampagnen und drei Lohn- beziehungsweise Übergabeszenen über die normale Eingabe. Eine gesonderte Kontrollvariante ergänzt für denselben erstmals entdeckten Körper genau einen bejahenden Erzählsatz und das dafür vorgesehene X-Feld. Beim Registrierungsoriginal hatte der abgebrochene A1-Pfad keine spätere Erzählung. Der Host bekommt dort eine neutrale Fortsetzung. Die abgebuchten 20 Kupfer müssen schon aus dem ursprünglichen Spielertext und dem Plannerpaket folgen. Jede Szene wird gespeichert und neu geladen. [Browser-Proben und Ausgaben](../testrun_10b/openrouter-20261207-codex-konsolidierung/technik/host/)

Die getrennte 39-Punkte-Browserprobe spielt den erfolgreichen User26-Suchturn mit vollständiger Antwort und mit einer auf Zeit beschränkten Extraktion. In beiden Fällen bietet das Personenpanel „Ditch Serpent B · Angreifen…“ an, während der Vertrag 1/3 besiegte Tiere zeigt. Nur die vollständige Extraktion rechtfertigt die zusätzliche Wahrnehmungsangabe. Bei der Ankunft an Hornbeck Ledge enthält der Ort genau die eine kanonische Tasche im gesperrten Behälter. Die Screenshots und Prüfdaten zeigen auch den Zustand nach Reload. [Zielkarte, Queststand und Bodenobjekt](../testrun_10b/openrouter-20261207-codex-konsolidierung/technik/host/hunt-identity/)

Im ersten vollständigen Lauf bestanden 4.249 von 4.265 Tests. Die nachfolgenden Eingriffe betrafen bestätigte Fehler im Umgang mit nachgestellten Fragen und Kommentaren, Einzel- und Gesamtpreisen, dem Lebendstatus eines Gebers sowie die explizite Zuständigkeit für den gespeicherten Suchfund. Bestehende Tests mit bewusst geänderten Voraussetzungen wurden einzeln korrigiert. Darunter sind ein Verbrauchstest, dessen Spielertext ursprünglich zwei Flaschen bestellte, während das Angebot und die geplante Auswahl nur eine Flasche vorsahen, sowie die Trennung eines lokal bereits vor der Erzählung gebuchten Jagdtieres von einer ausdrücklich abgewiesenen fernen Sichtung. Die negative Schutzprobe bleibt jeweils separat erhalten. [Erste vollständige Ausführung](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cedc7aef047655cba55b608a4596893874ba9ac7/testrun_10b/openrouter-20261207-codex-konsolidierung/technik/integration/release-first.log.xz) · [Unveränderte Originale auf vier Bauten](../testrun_10b/openrouter-20261207-codex-konsolidierung/technik/integration/originals/leseschluessel.md)

## Technisch abgenommener Vergleichsstand

**K0 ist `2d12cdd2ed881e8cdfc7302d11ee7d04f7e22a75`.** Der Stand verwendet den regulären Bewegungs- und Besuchsvertrag. Die einzige Änderung unter `avereth-engine/content/` betrifft das Modellvokabular in `deltas.json`. Die normale Produktversion bleibt .287. Gegen A0 ändern sich 29 Quelldateien mit 1.126 hinzugefügten und 171 entfernten Zeilen. Drei Module sind neu. Der Modellvertrag und die fachlichen Schutzregeln sind Teil dieser Mehrkosten. [Umfang nach Bau](../testrun_10b/openrouter-20261207-codex-konsolidierung/technik/integration/architecture.json) · [Produktpfade und Commitfolge](../testrun_10b/openrouter-20261207-codex-konsolidierung/technik/integration/scope.json)

| Prüfung | Ergebnis am Abschlussstand |
|---|---|
| Gesamtes Release-Profil | 4.268 von 4.268 Tests bestanden, ausgelassen 0. Anschließend bestanden beide Replay-Prüfungen im selben Aufruf. |
| Batch | 2.235 alte Eingaben, 2.158 exakt gleich, 77 Abweichungen mit exakter Einzelbindung. 65 ändern ausschließlich Diagnose, elf den lokalen PULSE, eine die Anwesenheit einer weitergegangenen Frau. Ihre hörbaren Worte bleiben als anonymes Gerücht greifbar. Keine offene oder veraltete Freigabe. |
| Modern | 298 Einzelvergleiche, 166 unverändert, 121 nur mit anderen Prompts, elf mit Änderungen jenseits der Prompts. 130 reguläre Einzelbindungen und zwei einzeln fortgeführte bekannte Fehlerfälle. Alle 118 Erzähleranfragen und die Zwecke aller 406 Aufrufe stimmen mit der Referenz überein. 128 Extraktor-Erstprompts wuchsen in Summe um 39.310 UTF-16-Codeeinheiten, zehn Repair-Prompts um 3.060. Das sind Zeichenmessungen. Die tatsächlichen Token stehen beim natürlichen Vergleich. Historisch fehlen elf Antwortpfade und 31 gespeicherte Folgeantworten werden nicht angefordert. |
| Standardkampagne im echten Host | SillyTavern 1.19.1 und Chromium 156 in der isolierten Testinstallation, 72/72. Enthalten sind Reise, Gilde, Kampfpaneel, Besitz, Speichern, Neuladen, Edit, Swipe und Regenerate. |
| Weitere Browserproben | 40/40 für Rückkehr, Körper, Registrierung und Lohn. 39/39 für das normale Hostgerüst und die zusätzlichen User26-/Taschen-Prüfungen. Diese auf eigenen Produkt-SHAs belegten Proben wurden durch die Endabnahme und gezielte Folgetests für die nachträglichen Änderungen ergänzt. |

[Release-Protokoll](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cedc7aef047655cba55b608a4596893874ba9ac7/testrun_10b/openrouter-20261207-codex-konsolidierung/technik/integration/release-final.log.xz) · [Batch-Einzelfreigaben](../testrun_10b/openrouter-20261207-codex-konsolidierung/technik/integration/K-batch-accepted.json) · [Modern-Einzelfallprüfung](../testrun_10b/openrouter-20261207-codex-konsolidierung/technik/modern/) · [Standard-Host](../testrun_10b/openrouter-20261207-codex-konsolidierung/technik/host/standard-host.json)

## Was in den vier begonnenen Kampagnen tatsächlich geschah

Die vier Kampagnen wurden auf der festen Route `z-ai/glm-5.3-flash` über `wafer/us` gespielt. Spielmodell und Testspieler nutzten Reasoning low, Fallback war aus. Vorab festgelegt waren maximal 80 Eingaben je Lauf und wechselnde Startarme. Die beiden Erstlesungen trennen Erzählung und Absicht von Zustand, HUD und Folgezug. Die Zuordnung wurde erst nach Festschreibung der Urteile geöffnet. Die Gutachter kennen die Architektur aus der Entwicklung. Das sind vier kurze Kampagnen mit unterschiedlichen Weltsamen und unterschiedlichen Geschichten.

| Begonnener Arm | Eingaben inkl. Erschaffung | Voll / teilweise / verloren / offen, ohne Erschaffung | Beobachteter Anschluss und Grenze |
|---|---:|---|---|
| A0 · 24041 · Warrior | 7 | 3 / 2 / 0 / 0 | Die Teppichfrau weist den Weg, die Schreiberin und fünf Aushänge sind erreichbar. E7 bucht 20 Kupfer und die Platte. Der zweimal verlangte Wolfvertrag bleibt ausgeschrieben. Ein weiterer Korrekturzug wurde vor dem Stopp nicht gespielt. |
| A0 · 24046 · Rogue | 7 | 5 / 0 / 0 / 0 | Zwei gewählte Verträge ergeben zwei Scheine. Am Wegstein liegt die gesuchte Tasche tatsächlich mit Aufhebeaktion am Boden. Aufheben, Abgabe und Schlangenjagd sind nicht mehr gespielt worden. |
| K0 · 24042 · Mage | 8 | 3 / 1 / 1 / 1 | In E4 erzählt die Szene eine bezahlte Mitgliedschaft mit Platte. Der Zustand bleibt bei 50 Kupfern ohne Platte. E5 scheitert die Unterzeichnung. Nach den Korrekturzügen E6 und E7 stimmen Gebühr, eine Platte und der aktive Adder-Auftrag. Für E8 beim Aufbruch zum Müller fehlt infolge des Stopps die Erzählung. |
| K0 · 24049 · Warrior | 7 | 5 / 0 / 0 / 0 | Stadt und Halle, fünf Aufträge, nachvollziehbare Ablehnung vor der Anmeldung, einmal 20 Kupfer samt Platte, dann der gewählte Katzenauftrag mit eigenem Schein. E7 erhielt noch die Erzählung und die mechanische Annahme aus dem Spielerzug. Die nachgelagerte Extraktion konnte keine weiteren Weltfolgen buchen. |

Als gelungene Erzählanschlüsse sind Wegbeschreibungen, unterscheidbare Aufträge und der Streit über die Gildengebühr belegt. Bei K0 · 24042 zeigt dieselbe Gilde, wie schnell die Kontinuität bricht, wenn die Erzählung einen noch ausstehenden Buchungsschritt vorwegnimmt. Bei A0 · 24041 buchstabiert die Szene den sechs Buchstaben langen Namen Alaric und bezeichnet ihn zugleich als fünfstellig. Solche Befunde beziehen sich auf die gespielte Szene und ihren mechanischen Anschluss. Die technische Endmarke des Runners fiel bei zwei Kampagnen vor die nächste Testspielerentscheidung. Sie nimmt einem zuvor vollständig erreichten Ziel seine Spielbarkeit nicht.

Die vier Präfixe erreichen weder eine gespielte Dungeonrückkehr noch die fortgesetzte Jagd nach einem weiteren lokalen Populationsindividuum. Ein angenommener Jagdvertrag ist dafür keine Gelegenheit. Auch der natürliche Nachweis für Leichen, bezahlte Wiederholungsdienste, Lohnübergaben und die spätere Rückgabe der Tasche bleibt aus. Die vier fehlenden Partner verhindern jeden gleich langen A/K-Paarausschnitt. Gesonderte technische Originalnachbauten können diese Lücken untersuchen, aber keine natürliche Häufigkeit schätzen.

[Urteile je Eingabe](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cedc7aef047655cba55b608a4596893874ba9ac7/testrun_10b/openrouter-20261207-codex-konsolidierung/auswertung/results-blind-main/opportunities.jsonl.xz) · [Fachliche Gelegenheiten](../testrun_10b/openrouter-20261207-codex-konsolidierung/auswertung/tables/fachgelegenheiten.tsv) · [Originalantworten und Nachprüfungen](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/cedc7aef047655cba55b608a4596893874ba9ac7/testrun_10b/openrouter-20261207-codex-konsolidierung/auswertung/abschluss/fallreplays)

Fünf dieser Eingaben wurden nach der Sperre ohne Provider auf beiden Bauten mit unveränderten Antworten nachgespielt. Für A0 · 24041 E7 und K0 · 24042 E4–7 reproduzieren beide Bauten jeweils die geprüfte ursprüngliche Projektion einschließlich Geld, Vertragsstatus und Ausführung. In diesen konkreten Antwortfolgen zeigt sich somit kein Unterschied zwischen den beiden Engineversionen. Die Fehlbuchung im Mage-Verlauf bleibt ein echter Spielbefund. Die Gegenprobe rechtfertigt keine Zuschreibung an K0 allein. Der Mitgliedschaftsschutz bei A0 · 24041 E5 ist eine wirksame Sperre und keine Verletzung des Eigentums- oder Zustimmungsprinzips.

## Modellaufwand und Kosten

| Stand | Planner | Narrator | Extractor | Brett | Forge | Testspieler | Vorprüfung | Repair | Recovery | Transportfehler |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A0 | 12 | 9 | 9 | 3 | 0 | 15 | 2 | 5 | 0 | 0 |
| K0 | 11 | 10 | 9 | 3 | 0 | 15 | 2 | 2 | 0 | 0 |

| Stand | Input | Output | Cache | Reasoning | n sichtbar | Sichtbar Median / p90 (s) | n bedienbar | Bedienbar Median / p90 (s) | Kosten laut Laufprotokoll (USD) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A0 | 485644 | 17379 | 207104 | 4227 | 9 | 11,45 / 41,58 | 14 | 15,16 / 36,92 | 0,023387680 |
| K0 | 481387 | 14812 | 241536 | 4688 | 10 | 9,72 / 49,15 | 13 | 13,00 / 56,85 | 0,022702126 |

Für A0 liegen 8 vollständige und 2 teilweise spielbare Ergebnisse bei 10 normalen Spielgelegenheiten vor. K0 hat 8 vollständige, ein teilweises, ein verlorenes und ein offenes Ergebnis bei 11 Gelegenheiten. Die 8 Erschaffungseingaben zählen separat. Die beiden Korrekturzüge gehören zum selben Registrierungsproblem. Die Zeiten sind Browserzeiten einschließlich Transport und lokaler Verarbeitung. [Einzelmessungen und Abbruchstellen](../testrun_10b/openrouter-20261207-codex-konsolidierung/auswertung/tables/kampagnen.tsv) · [Aufschlüsselung nach Rolle](../testrun_10b/openrouter-20261207-codex-konsolidierung/auswertung/tables/aufrufe.tsv).

## Kritische Prüfung der Zuständigkeiten

- **Absicht und Folgen.** Ein lesbarer Preis, eine gespeicherte Identität oder ein bezeugter Aufenthaltsort kann eine modellseitige Fehlwahl berichtigen. Wenn der PC lediglich nach dem Preis fragt, das Ziel nicht erreicht oder ein zweiter Anbieter denselben Artikel führt, fehlen diese Voraussetzungen. Wer jede übereinstimmende Zeichenfolge als Wahl behandelt, kann dem Spieler eine unbestellte Ware oder einen unerwünschten Vertrag zuweisen. Wer für jede korrekte Wahl das gesamte Satzmuster verlangt, verliert zusammengesetzte Bestellungen. Die Replay-Kontrollen untersuchen beide Richtungen.
- **Was das Modell weiterhin leisten muss.** Die Modelle erkennen freie Spielerabsichten und berichten neu entstandene Tatsachen. Eine abwesende Person kann über Gespräch oder Auftrag bekannt sein, ohne dass darum vor Ort Gespräch oder Handel möglich wären. Freie Zusagen und angedeutete Zahlungsbedingungen sind weiterhin schwierig. Ein erstmals gefundener Leichnam verlangt einen örtlich und sprachlich belastbaren Beleg. Das neue optionale Feld verlängert den Extraktorvertrag. Bereits bekannte überlebende Individuen, allein vom Preis her eindeutige Umrechnungen und aufgelöste Suchergebnisse werden dem Modell jetzt vorgegeben.
- **Einfachheit.** K erspart dem Extractor eine zusätzliche Besuchsnummer für jedes ortsbezogene Ergebnis. Der Code für Zuordnung, Negativbelege, Besitz, Lebenszustand und Suchfortsetzung erhöht dennoch den Implementierungs- und Prüfaufwand. Es gibt eine neue Fallunterscheidung im Ereignisfold für eine nach der Erzählung aufgelöste Population. Erneute Faltung und Revision rekonstruieren sie aus der Nachricht. Ein zweites dauerhaftes Weltmodell wäre für diese Entscheidungen zusätzlicher Aufwand ohne eigene Wahrheitsquelle.
- **Was die Alternativen leisten.** Nur die Prompts für Planner und Narrator zu präzisieren hatte im Vorgängerversuch die echte Rückkehr und den eindeutigen Betrag nicht zuverlässig wiederhergestellt. Den vollständigen B-Vertrag zu übernehmen hätte eine im natürlichen Spiel unzuverlässige zusätzliche Besuchszuordnung wieder eingeführt. Eine globale Lockerung des Ankunfts- oder Besitzschutzes würde gerade die belegten Fehlbuchungen am falschen Ort wieder zulassen. Fachlich getrennte Teilpakete machen später auch eine schmalere Übernahme möglich.

## Entscheidung und Übergabe

**K0 bleibt Experimentkandidat.** Ich empfehle keine Produktübernahme anhand dieses Zwischenstands. Die technische Verbesserung ist für konkret nachgewiesene Anschlussprobleme belastbar, darunter Dungeonüberlebende, eindeutige Gegenstandsidentität und bestimmte Geldübergaben. Der Nutzen der Gesamtlösung im natürlichen Spiel bleibt mangels gepaarter Verläufe unentschieden. Bei vier kurzen Starts sind Unterschiede zwischen Klassen, Orten, Auftragswahl und Kampagnenverlauf bereits größer als manche gesuchte Fehlerklasse.

Am ehesten rechtfertigen die vorhandenen Nachweise eine spätere getrennte Überprüfung der eng begründeten Teilverbesserungen für Rückkehr, Objektquellen und eindeutige Geldbeträge. Die nächste fachliche Frage ist, ob der reguläre freie Spielverlauf sie oft genug erreicht und ob die zusätzlichen Zuordnungsregeln dort genügend falsche und verlorene Handlungsmöglichkeiten vermeiden. Die beiden Gebühren- und Vertragsfolgen aus den neuen Präfixen sind bereits für eine kostenlose Reproduktion gesichert. Eine neue Implementierung oder bezahlte Serie wurde beim Abschluss nicht begonnen.

Die vorherige Studie mit 2,011231564 USD ist separat abgerechnet. Für diese Untersuchung wurden 100 Provideranfragen mit 0,046089806 USD bezahlt. Der offizielle Zuwachs des Schlüssels stimmt auf neun Nachkommastellen überein. Vier weitere lokale Ablehnungen erreichten den Provider nicht. Die 2,953910194 USD zum neuen Limit sind rechnerisch übrig und für diesen Abschluss gesperrt. Es bestehen keine offenen Reservierungen oder laufenden Anfragen. [Schlussabrechnung](../testrun_10b/openrouter-20261207-codex-konsolidierung/auswertung/schlussabrechnung.json)

Alle abgeschlossenen Produktpakete stehen auf dem Experimentbranch. Die ursprünglichen isolierten Zwischencommits sind zusätzlich als kleines, geprüftes Git-Bundle zusammen mit der Zuordnung zu den integrierten SHAs archiviert. Der reguläre Entwicklungsbranch und B3 behalten ihre bisherigen Referenzen. Auf main umfasst diese Veröffentlichung Dokumentation, Werkzeuge, Originale und Nachweise. [Übergabe, Wiederherstellung und noch fehlende Paarpartner](../testrun_10b/openrouter-20261207-codex-konsolidierung/auswertung/abschluss/UEBERGABE.md) · [Isolierte Entwicklungsstände](../testrun_10b/openrouter-20261207-codex-konsolidierung/technik/integration/entwicklungsstaende/)

## GPT-Gegenreview zur Konsolidierung und Übergabe an Claude (07.12.2026)

**Urteil: K0 ist eine ernsthafte, technisch belegte Weiterentwicklung der regulären Architektur, aber noch kein freigegebener Produktstand.** Die Codex-Arbeit wird nicht verworfen. Die natürliche Überlegenheit ist offen; eine Fortsetzung auf dem Kontroll-Experimentbranch ist sinnvoll. GPT empfiehlt weder einen Rücksprung zu A1 noch eine vollständige Übernahme von B3.

### Geprüfte Grundlage und Abnahmegrenze

Remote-Abgleich: main vor diesem Gegenreview `b66d3318c2e760cda355da684459b1f6e7953c05`; regulärer Branch A0 `851f6278268222d7be73aa454c069f900884486c`; Kontroll-Experimentbranch K0 `2d12cdd2ed881e8cdfc7302d11ee7d04f7e22a75`; B3 unverändert `e4215721b0c457828044623c79dde3a5bed3a8cc`.

GPT hat den vollständigen Konsolidierungsbericht, Übergabe, Vergleichsplan, Schlussabrechnung, Umfangs- und Architekturprotokoll, Integrationsaudit sowie die relevanten tatsächlich veröffentlichten Quellpfade (u. a. quarry, body_discovery, scene_effects, world, commands, state, living, anchors, finance_evidence, interpret, planner, trade, runtime) statisch gegengeprüft. Keine eigene erneute dynamische Testausführung, keine vollständige Entpackung/Neubewertung sämtlicher komprimierter Originale. Die folgenden Prüfbefunde unterscheiden entsprechend nachgewiesene Codepfade, bereits von Codex belegte Spielfehler und noch auszuführende Gegenproben.

Die dokumentierten 4.268/4.268 Release-Tests, 2.235 Batch- und 298 Modern-Replays ohne offene Abweichungen sowie 72/72 Standard-Hostprüfungen sind substantielle technische Evidenz. Die Zusatz-Hostprüfungen 40/40 und 39/39 beziehen sich auf die dokumentierten Zwischen-SHAs; nicht als unabhängige erneute Endprüfung aller Fälle ausgeben. Die vorhandenen Einzel-Freigaben beibehalten, nicht pauschal neue Referenzen erzeugen.

### Bewertung der Entwicklungsbereiche

| Bereich | GPT-Bewertung |
|---|---|
| A · Identität | Richtige Richtung: reservierte ID, physische Quelle, Verwahrung und Suchbedingungen statt Namensgleichheit. Hindernisse bleiben wirksam. Originalreplays und unterschiedliche Schatullen belegen Fortschritt; natürliche vollständige Aufnahme/Abgabe noch offen. |
| B · Präsenz | Besonders aussichtsreich: `witnessedOccupants` nutzt exakt belegte Dungeonbelegung, frühere Anwesenheit und verbliebene Individuen; keine globale Präsenz aller NPC. Bestehende HP, Tod und Trennung schützen. |
| C · Lebenszustand | Echter neuer Modellvertrag und eigener Entdeckungspfad ohne Killcredit. Konservatives Verwerfen eines unbelegten Leichnams verhindert die falsche lebende Person, löst aber die verlorene Originalbegegnung nicht. Bewusstlosigkeit weiterhin offen. |
| D · Suche | `quarry` ist wesentlich allgemeiner als der alte enge B-Hunt-Pfad; mechanische Population statt langer Vertragsprosa, Kontakt oder Spur, keine passive PER-Tat durch bloße Jagdsichtung. Noch kein Nachweis natürlicher Aktivierungsquote; allgemeine freie Suchausgänge bleiben eine Lücke. |
| E · örtliche Folgen | Sinnvolle Übernahme interner Zuordnung ohne verpflichtendes `stop`; Reihenfolge, eindeutige Ankunft und Subject-Bindung statt zusätzlicher Modellnummer. Schutz vor falschem zweitem Laden und erhaltener legitimer Halt weiter prüfen. |
| F · Handel/Geld | Eindeutige Spielerangabe und tatsächlicher Angebotsposten sind bessere Autoritätsquellen. A1-Korrekturen vertieft, keine Freigabe ungeprüfter Anaphern oder mehrdeutiger Angaben. |
| G · Übergaben | Tatsächlich belegter Transfer statt bloßer Zusage und erreichbarer Geber; sinnvoller allgemeiner Pfad. Keine automatische Vergütung für bloße Arbeitserzählung. |

### GPT-K-01 · Wiederaufnahme der Wahrnehmungsschutzprüfung (Pflicht vor bezahlter Serie)

Im K0-Code `world.js` um L947–951 baut `seeing()` wieder eine globale Vorausmenge aus sämtlichen vorläufig akzeptierten `aware: unaware`-Deltas; `perceive()` um L417 und `leave` um L2524 verwenden sie. Das ist der gleiche wesentliche Mechanismus, der in GPT-CX-04 auf B durch Rot-/Grün-Proben als Ursache einer unterdrückten früheren Erstsichtung bestätigt worden war. K ist absichtlich nicht von B abgeleitet; trotzdem ist die Erkenntnis fachlich übertragbar. Nicht behaupten, dass alle alten B-`stop`-Tests unverändert auf K ausführbar sind. Reproduziere den Fehler auf K mit dessen regulärem Modellvertrag (spätere falsche Szene/abgelehnte Ankunft, korrekt lokalisierte aber durch Wary-Regel abgewiesene Unaufmerksamkeitsmeldung, unabhängiger NPC-Abgang). Bei Bestätigung allgemeine Korrektur nach tatsächlich gebuchtem Besuch und akzeptierter Wahrnehmung. Echte Ziel-Schleichprüfung und legitime später im selben Besuch gemeldete Unaufmerksamkeit erhalten. Keine neue Modellreferenz einführen. Referenz: B-Commit [96fb35aa](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/96fb35aa6cfadc12c35ea4ec1b1f482fca49ef12).

### GPT-K-02 · Sucherfolg, Ausfall und Anschluss (Pflichtprüfung)

`commands.js` um L1627–1631 verwendet weiterhin die reguläre Sperre `before && !huntOn` und sagt bei einem früheren erfolgreichen Wurf „found what there was to find“. Anders als das frühere B-`search.outcome` hält K nur `search.quarry` für den besonderen Populationspfad. `runtime.js` L1429ff bucht bei vollständigem X-Ausfall Mindestzeit nur für einen gespeicherten `quarry`-Eintrag ohne GO/weitere lokale Aktion; der erfolgreiche World-Pfad klassifiziert dagegen mit `huntSearch` (L3297ff). Daraus ergibt sich ein konkreter Unterschied der Ausfallpfade. Prüfe mit tatsächlich ausgeführter freier Jagd ohne `chosenQuarry`, fehlendem Fund, komplettem X-Ausfall und erneutem Spieleranschluss; ebenso allgemeine erfolgreiche statische Suche ohne akzeptierten Fund. Ziel: kein irreführendes „gefunden“, kein kostenloses Würfeln, keine grundlose dauerhafte Sackgasse, kein Fund hinter verfehlter Ankunft, Zeitbudget und Revision erhalten. Die früher in GPT-CX-03 bestätigte einmalige unmittelbare Fortsetzung ist ein verfügbarer Lösungsansatz, keine zwingend zu kopierende B-Implementierung. Keine automatische Begegnung aus beliebigem Erfolg. Prüfe auch die reale spielbare Fortsetzung bei generierter Spur und mehrere lebende Tiere; keine Ausweitung allein per Wortliste. Die engere Eingabeerkennung in `quarry.js` (for/direct object, nominale Fortsetzung, aktiver Erwachsenenvertrag, lokale Population) zunächst anhand geeigneter natürlicher Gelegenheiten beurteilen.

### GPT-K-03 · Lebenszustand und tatsächliche Wahrnehmung (gezielt)

Codex weist selbst nach, dass der indirekt beschriebene ursprüngliche Leichnam nicht als Körper gebucht wird und ein bewusstloser Nichtkämpfer noch Talk/Angriff anbietet. Das sind keine gelösten Fehlerklassen. Trenne bereits tot aufgefundene Entität, vorhandene lebende Entität, schlafend/bewusstlos, verletzte und nicht anwesende Entität. Prüfe insbesondere korrekte semantische Zuordnung zum Subjekt, verneinte oder nur berichtete Todesbeobachtung, Namen/Rollen mit mehreren Trägern, nicht belegte Lebenszustandsänderung und lebenden bereits kanonischen Gegner. Kein Killcredit, XP, Beuteanspruch oder Questfortschritt aus bloßer Leichenentdeckung. Nutze eine gemeinsame Zuständigkeit für Lebenszustand/Handlungsmöglichkeiten, keine Liste literarischer Todesumschreibungen. Ist eine sichere allgemeine Lösung nicht angemessen möglich, Grenze offen dokumentieren, statt die Schutzprüfung zu lockern.

### GPT-K-04 · Finanz-/Questautorität im natürlichen neuen Original (Pflichtanalyse)

Die fünf Replay-Fälle A0/24041 E7 und K0/24042 E4–7 reproduzieren auf A0 und K0 dieselben geprüften Projektionen. Es ist daher kein K-spezifischer Rückschritt nachgewiesen. Dennoch zeigen die beiden Korrekturzüge, erzählte aber ungebuchte Mitgliedschaft und nicht akzeptierte Vertragssignatur eine weiterhin relevante gemeinsame Anschlusslücke. Reproduziere den vollständigen Zusammenhang, unterscheide gewählte Registrierung, eindeutig bestimmte Gebühr, bereits verbuchte Mitgliedschaft, explizite spätere Annahme eines gelesenen Aushangs sowie nur erzählte Behauptung. Korrigiere nur nachgewiesene allgemeine Ursachen; keine automatische Registrierung, Annahme oder Zahlung, wenn die Spielerentscheidung fehlt. Bestehende Regeln der Geldgrammatik, Preisgrenzen, kombinierte Bestellungen, abgelehnte zweite Ware und zweiter tatsächlich gewählter Dienst bleiben verbindlich. Die A0/Rogue-Tasche am Boden ist ein positiver Vergleichsbeleg; noch kein Nachweis einer vollständigen Abgabe.

### GPT-K-05 · Vertragskennzeichnung und Integrationsgrenze

Der tatsächlich geänderte Extractorvertrag enthält u. a. `found_dead`, obwohl `EXTRACTOR_VERSION` in K0 weiterhin `extract-5.33` lautet; auch der Planner bleibt `plan-c0.6` trotz geänderter Instruktionen/Normalisierung. Für den nächsten Experimentkandidaten die tatsächlich benutzten Vertragsrevisionen nach den Projektregeln eindeutig dokumentieren und bei erforderlicher Versionsänderung experimentell kennzeichnen. Keine eigenmächtige reguläre Produktversion. K0 hat gegenüber A0 29 geänderte Quelldateien, +1126/-171 Zeilen, drei neue Module und einen neuen Fold-Fall. Das ist nicht per se ein Einwand, aber kein Nachweis geringerer Komplexität. Bei weiterer Optimierung gemeinsame fachliche Verantwortung, bestehende Resolver, entfernbare Doppelarbeit und Regressionen ausweisen. Keine große Neuimplementierung allein wegen dieser Zahlen.

### GPT-K-06 · Natürlicher Abschluss und Budget

Vier begonnene Starts (29 gesendete Eingaben, davon acht Erstellungseingaben), kein vollständiges Seedpaar, kein natürlicher Dungeonrückkehr-/Folgejagd-Nachweis. Aus 8/10 vollen A0- und 8/11 vollen K0-Anschlüssen ist keine Rangfolge ableitbar. Der vierfache Operatorstopp (einschließlich äußerem Wrapper-127) ist kein Produktfehler. Auch eine abgeschnittene Extraktion ist kein natürlicher Beleg gegen K. Die ursprünglichen vier Präfixe und Bewertungen unverändert archiviert lassen. GPT empfiehlt nach den gezielten kostenlosen Prüfungen und erforderlichen allgemeinen Korrekturen einen frisch gestarteten, sauber gepaarten Vergleich A0 gegen den festen neuen K-Kandidaten (K1 bei Produktänderung, sonst K0), auf den bereits vorab festgelegten Seeds 24041/24042/24046/24049 mit denselben Klassen und wechselnder Armreihenfolge. Keine Wiederaufnahme alter 7–8-Zug-Präfixe als ununterbrochene Kampagne; keine Vermischung von K0/K1. Das hält die Methodik vergleichbar, ohne die kurzen historischen Starts als längere Beobachtung auszugeben. Zusätzliche gezielte Originalreplays/Extractorpaare separat ausweisen. Weitere Optimierung zwischen abgeschlossenen Paaren ist erlaubt, mit neuer SHA und Kandidatenkennung; ursprüngliche Serie bleibt separat.

Verifiziert laut Schlussabrechnung: 0,046089806 USD von den neuen 3,00 USD verbraucht, 2,953910194 USD verbleibend, 100 Providerantworten, null offene Reservierungen, null Differenz zum Schlüsselverbrauch. Der separate frühere A/B-Versuch zählt nicht hierzu. Der neue Nutzerauftrag erlaubt Claude die Fortsetzung mit diesem Restbudget; operational höchstens 2,95 USD neu reservieren/abrechnen, darin mindestens die bisherige Sicherheitsreserve von 0,03 USD. Frische Abrechnungsbasis, getrenntes Ledger, Route/Preise bestätigen, kein Rückgriff auf den abgeschlossenen Vorgängertopf, keine automatische Erhöhung. Ausschließlich isolierte ST-Profile. Keine Produktänderung am regulären Branch.

**Abschlusskriterium:** nach zielgerichteter Korrektur/Prüfung angemessene integrierte Abnahme einmal am festen neuen Kandidaten (Release inklusive Replays, isolierter ST-Standard sowie sachlich erforderliche gezielte Hostproben), anschließend natürliche Paare und belegte Bewertung. Erkenntnisse aus neuen Fehlerklassen eigenständig und allgemein verarbeiten, nicht für jeden Modellfehler einen Mini-Fix bauen. Bei schwerer Schutzverletzung Lauf stoppen und kostenlos reproduzieren. Abschlussbericht mit Vergleich und eigenem Claude-Urteil, Originale, tatsächliche SHAs und Schlussabrechnung veröffentlichen; keine Produktübernahme oder persönliche Freigabe ohne nachfolgenden GPT-Gegenreview und Nutzerentscheidung.

## Claude-Fortsetzung: K1–K3, technische Abnahme und natürlicher Abschlussvergleich

**Urteil vorab:** K1 bis K3 lösen GPT-K-01, -02, -04 und -05 sowie zwei weitere vorbestehende Klassen (Gildenniederlassung, Brett-Ortsidentität) allgemein, ohne neuen Modellaufruf; GPT-K-03 bleibt begründet ohne Produktänderung. Die technische Abnahme ist bestanden: Release 4.299/4.299, beide Replaykorpora unverändert, ST isoliert 72/72. Der natürliche Vergleich mit 22 Läufen auf vier Seedpaaren zeigt keinen belastbaren Vorteil eines Kandidaten gegenüber A0. Die großen Verluste stammen in allen Armen aus vorbestehenden Klassen, und die einzige natürliche Auslösung der K1-Präsenzregel war falsch. K2 und K3 empfehle ich für eine spätere reguläre Prüfung, die K1-Präsenzregel erst nach einer Verfeinerung. Dies ist keine Produktübernahme und keine Spielfreigabe.

| Rolle | Commit | Verwendung |
|---|---|---|
| A0 | `851f6278268222d7be73aa454c069f900884486c` | Regulärer Produktstand, natürliche Kontrolle |
| K0 | `2d12cdd2ed881e8cdfc7302d11ee7d04f7e22a75` | Unveränderte historische Referenz der Codex-Konsolidierung |
| B3 | `e4215721b0c457828044623c79dde3a5bed3a8cc` | Unveränderte historische Referenz |
| K1 | `3eed710d039b9adddc82376a7119b63bbcebdf73` | Claude-Kandidat: GPT-K-01, -02, -04, -05 |
| K2 | `561deb9ab65e6032297bc26a31c1f6c6af36fb3b` | K1 + Gildenniederlassung über erzählt anwesendes Personal (aus K1-24049) |
| K3 | `ac67d8aa3677483713edea3df1743ed9fc51f615` | K2 + Brett-Ortsidentität (aus K1-24046); integrierter Endstand |
| main vor diesem Abschnitt | `bb0ccc678c340bc1137e112df1cc02908a449672` | Codex-Bericht und GPT-Gegenreview, unverändert |

Alle K-Stände liegen auf `experiment/287-codex-ab-control-optimisation`; der reguläre Entwicklungsbranch ist unverändert.

[K1](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/3eed710d039b9adddc82376a7119b63bbcebdf73) · [K2](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/561deb9ab65e6032297bc26a31c1f6c6af36fb3b) · [K3](https://github.com/Mango1331/Claude-AI-RPG-Game/commit/ac67d8aa3677483713edea3df1743ed9fc51f615) · [Originalarchive des Abschlussvergleichs](../testrun_10b/openrouter-20261207-claude-k1-abschluss/)

### 1 · Eigenständige Bewertung von K0

K0 verlagert Entscheidungen an die Stelle, an der ein Sachverhalt verbindlich wird, statt dem Modell zusätzliche Nummern oder Belege abzuverlangen. Diese Richtung trägt. Die reservierte Objekt-ID mit physischer Quelle, die Populationssuche (`quarry`), die interne Schrittzuordnung ohne Pflicht-`stop` (`scene_effects.js`) und die auf belegte Übergaben gestützten Zahlungen sind allgemeine Mechanismen und keine Satzfilter. Die Codex-Entscheidungen bleiben deshalb weitgehend erhalten.

Vier Stellen hielten der unabhängigen Prüfung nicht stand. Jede ist eine Fehlerklasse und kein Einzelfall:

1. **Wahrnehmung nach Aufenthalt statt nach Antwort.** `seeing()` sammelte alle angenommenen `aware: unaware` einer Antwort und wendete sie an jedem Szenenwechsel an. Ein späteres „bemerkte ihn nicht“ löschte so die frühere, tatsächliche Erstsichtung am verlassenen Ort (GPT-K-01). Auf K0 mit regulärem Vertrag reproduziert, ohne `stop`.
2. **Anwesenheit aus bloßer Beobachtung.** `admitPresence` holte eine bekannte Person über eine `aware`- oder `position`-Zeile an den neuen Ort, auch wenn Alaric sie in derselben Antwort zurückgelassen hatte oder sie gegangen war. Nur der Sonderfall Zielort-Schleichen war geschützt.
3. **Zwei Zeitregeln für dieselbe Jagd.** Die angewandte Antwort buchte nach einer Jagdsuche die Mindestzeit über `huntSearch`, der vollständige Extraktorausfall nur für einen gespeicherten `quarry`-Eintrag. Die Sperre `searchedBefore` meldete zugleich „found what there was to find“, auch wenn nie etwas gebucht wurde. Außerdem ging ein erfolgreicher Wurf verloren, dessen Antwort die Welt nie erreichte (GPT-K-02, auf K0 und A0).
4. **Zahlungsempfänger nur über die Engine-Bezeichnung.** `payArgument` erkannte den Empfänger nur an `entityLabel`, `name` und `known_name`. Der Gildenschreiber in K0-24042 trug durch die Extractor-Rolle die Bezeichnung „the guard“. „I pay the clerk two silver“ galt daher als Zahlung an jemand anderen. Registrierung und Gebühr verweigerten einander (GPT-K-04).

Die Vertragskennzeichnung von K0 war ungenau (GPT-K-05, Abschnitt 2). Der Umfang von K0 (29 Quelldateien, +1126/−171) ist für einen Kontrollkandidaten groß, aber kohärent. Einen Mechanismus musste ich nicht entfernen.

### 2 · Bearbeitung GPT-K-01 bis GPT-K-06

| Punkt | Befund auf K0 | K1-Lösung | Nachweis |
|---|---|---|---|
| GPT-K-01 Wahrnehmung | Bestätigt: frühere Erstsichtung durch späteres `unaware` gelöscht; Rückkehr eines Zurückgelassenen durch Beobachtung | Wahrnehmung schließt den tatsächlichen Besuch eines Beobachters ab. Ein Gehender zählt nur für den eigenen Besuch, ein Zurückgelassener kommt nur durch eine gemeldete Ankunft zurück | `k1_perception_visits.test.js` 11 Tests, 5 auf K0 rot |
| GPT-K-02 Suche | Bestätigt auf K0 und A0: Ausfallpfad ohne Jagdzeit, falsches „found“, verlorener Erfolg | Eine Regel `huntOwed` für beide Pfade; einmalige Übernahme eines nie empfangenen Erfolgs ohne neuen Wurf; Sperrzeile nennt das gebuchte Ergebnis | `k1_search_results.test.js` 4 Tests, 3 auf K0 rot |
| GPT-K-03 Lebenszustand | Konservative Leichenregel trägt; indirekter Altbeleg und Bewusstlosigkeit offen | Keine Änderung, keine Todeswörterliste; Schutzproben für Träger gleicher Namen/Rollen | `k1_life_state.test.js` 2 Schutzproben, auf K0 und K1 grün |
| GPT-K-04 Mitgliedschaft/Zahlung | K0-24042 E4: gemeinsame Ursache Empfängeridentität. A0-24041 E7: andere Ursache (Planner ließ `quest.accept` aus) | Empfänger auch über eigene Rollen- und Erscheinungswörter (`personWords`), nur wenn kein anderer Anwesender sie teilt | `k1_money_identity.test.js` 4 Tests, Original E4 auf K0 rot |
| GPT-K-05 Kennzeichnung | Extractorvertrag geändert unter `extract-5.33` | `extract-5.33-k1` (experimentell); Planner unverändert `plan-c0.6` | Anfragevergleich A0/K1 auf derselben Runde |
| GPT-K-06 Natürlicher Vergleich | 29 Eingaben, kein Seedpaar | Neuer, getrennter Vergleich A0/K1 auf vier Seedpaaren | Abschnitt 8 |

**Zu GPT-K-03.** Eine eigene Prüfung bestätigt die Grenze, die Codex beschrieben hat. Die Engine kennt nur `alive` und `dead`. Ein bewusstloser Nichtkämpfer bleibt ansprechbar und angreifbar, die Erstsichtung wird trotzdem gebucht. Eine allgemeine Lösung wäre ein getypter Zustand im Extractorvertrag mit eigener Fold-Regel. Das ist ein neuer Modellvertrag, für den es keinen natürlichen Bedarfsnachweis gibt. Ich habe ihn deshalb nicht eingeführt. Die Schutzproben zeigen zweierlei. Ein Leichnam unter dem Namen einer anwesenden lebenden Person tötet niemanden und erzeugt keinen Namensvetter. Ein toter Träger derselben Rolle ist ein anderes Individuum, und die lebende Wache behält alle Aktionen.

**Zu GPT-K-04, A0-24041 E7.** Die Registrierung war bezahlt. „That wolf paper stamped“ ist eine anaphorische Annahme eines gelesenen Aushangs, für die der Planner kein `quest.accept` lieferte. Eine Engine-Ergänzung wäre eine automatische Vertragsannahme und ist ausgeschlossen. Der Fall bleibt eine dokumentierte Plannergrenze.

**Zu GPT-K-05.** Gegenüber A0 hat K0 im Extractorvertrag Folgendes geändert:

- das Feld `found_dead` an `person.new` und `creature.new` (Deltaschema);
- einen Regelsatz zum aufgefundenen Körper;
- den Satz in ANCHORS HERE (Fund über `anchor` oder `for_quest`);
- die Suchzeile der Umschlagsprosa.

Das Label blieb dabei `extract-5.33`. K1 trägt `extract-5.33-k1`. Das Engine-Build bleibt `.287`: `parseBuild` liest nur `N.N.N-c.N.N.N`, und mit einem Suffix würde jede neue Kampagne als unlesbar abgewiesen. Auch das Deltavokabular bleibt `delta-1.22`, weil `tools/p0/s2_deltas.mjs` nur `delta-1.N` liest. Die Kennzeichnung trägt also allein das Extractorlabel und die Commit-SHA in jedem Laufmanifest. Ich habe die Planner- und Extractoranfragen derselben Runde (K0-24042 M7) in A0 und K1 vollständig verglichen. Die Planneranfrage ist bytegleich, `plan-c0.6` ist also korrekt. Die geänderte Zahlungsnormalisierung (`resolvePayment`) läuft nach dem Modell in der Engine.

### 3 · Weitere Erkenntnisse und Optimierungen

- **Hin und zurück innerhalb einer Antwort.** Die erste Fassung der Präsenzregel hätte eine Person abgewiesen, die Alaric an einem Ort zurückließ und zu der er in derselben Antwort zurückkehrte. Die Regel merkt sich nun den Ort der Trennung. Am selben Ort steht die Person wieder vor ihm. Wer selbst gegangen ist, wartet dort nicht. Beides ist als eigene Rot/Grün-Probe festgehalten.
- **Gemeinsame Wörter benennen niemanden.** Ein Rollenwort, das zwei Anwesende teilen (zwei Schreiber), bindet keine Zahlung. Teilwörter zählen nicht („man“ ist kein Wort von „woman“). Eine Frage nach dem Bezahlen bezahlt über den vollständigen Pfad weiterhin nichts.
- **K2: Gildenniederlassung durch erzählt anwesendes Personal (aus K1-24049, Eingaben 12–21).**
  - **Befund.** Alaric betritt die erzählte Gildenhalle in Brenholt, die noch keine Niederlassung ist. Die Antwort zeigt „a woman behind a counter … sorting contract slips“, und der Extractor führt sie als Schreiberin (`clerk`, anwesend) ein.
  - Die Niederlassung verlangte aber zwei Dinge:
    - das Titelwort clerk/registrar/receptionist im Beleg;
    - einen ganzen Satz mit diesem Wort, der die Ganzsatz-Ereignisprüfung besteht.
  - Die Prüfung las beide Kandidatensätze falsch:
    - „The clerk watched the count without pretense that she wasn't“ als verneint (Nebensatzverneinung);
    - eine Rede als gesprochen.
  - Die Niederlassung entstand erst vier Eingaben später, zufällig aus „older ones above in a clerk's cramped hand“. Bis dahin wurden Registrierung, Gebühr und Vertragsannahme als „not at a Guild hall“ verweigert.
  - **Klasse.** Der Personalnachweis hing an Wörtern statt am Weltzustand. Dieselbe Lexik trug auch zwei bestehende Schutzaussagen nur zufällig:
    - In Run19 M75 (Ersatzhalle Marrowbridge) hätte „a broad clerk“ statt „a broad woman“ eine Niederlassung gegründet.
    - Test 117 verweigerte nur wegen „as promised“ im selben Satz.
  - **Lösung.**
    - **Personal.** Personal sind die anwesenden, lebenden Personen mit Gildenschalter-Rolle. Sie gelten nur, wenn die Antwort sie zeigt: `narratedPresence` (Build .107) auf den kurzen Teilsätzen ab ihrer Nennung mit Name, Rolle oder Aussehen (`namingClauses`), nicht auf dem ganzen Satz.
    - **Unbesetzter Schalter.** Erzählt die Antwort ausdrücklich „no clerk“, entsteht keine Niederlassung.
    - **Expliziter Beleg.** Ein `guild.branch` ohne Personal im Beleg wartet auf die Personen der Antwort, statt sofort verworfen zu werden.
    - **Ersatzhalle.** Strukturell geschützt: Zielte der eigene GO dieser Antwort auf eine bestehende Halle einer anderen Siedlung, wird der erreichte Ort nicht zur Niederlassung.
    - **Fremde Gilde.** Ein Besitzer vor „guild“ (`otherGuildPlace`: Fullers', Weavers'; nicht Adventurers' und nicht der Siedlungsname) gilt in beiden Pfaden als fremde Gilde.
  - **Zwischenstand.** Der erste Entwurf (nur Rolle und Präsenz) verletzte zwei bestehende Schutztests: Eine nur erwähnte oder angekündigte Schreiberin, die der Extractor fälschlich als anwesend meldete, hätte genügt. Deshalb verlangt die Endfassung den erzählten Nachweis. Release Entwurf 1: 4.292 bestanden, 2 rot. Endfassung: 4.295/4.295.
- **K3: Brett-Ortsidentität (aus K1-24046, R01).** Die einzige große Verlustkette von K1 stammt nicht aus K1.
  - **Befund.** Das Startbrett nennt den Jagdort „the roadside verge outside Glassmere“. Der Startort heißt „public roadside verge outside Glassmere“. `habitatPlace` verglich exakt und legte einen zweiten Ort mit der Hundepopulation im Reich an.
  - **Folge.** Die Geschichte jagte am Startort und an seinen Unterorten (Weidenbiegung, Köhlerhütte). Jeder Hund wurde als „no population of the willow bend“ verworfen: 16 `population`- und 23 `creature_continuity`-Ablehnungen von Eingabe 23 bis 79.
  - **Nicht K1-bedingt.** Die freie Wiedergabe der Antworten M46, M48 und M50 auf A0 verwirft identisch; nur der Begründungstext der Folgeablehnungen weicht ab. `population.js` ist zwischen A0 und K1 unverändert. A0-24042 hat denselben zweiten Ort angelegt, dort aber nicht gejagt. In 147 archivierten natürlichen Chats trat die Klasse fünfmal auf, zweimal mit verworfenen Kreaturen.
  - **Klasse.** Die beiden Ortsauflösungen des Bretts, der Jagdort (`habitatPlace`) und der Vertragsort (`placesNamed`/`siteOf`), vergleichen exakt. Der Generator kürzt oder erweitert Namen um führende Attribute.
  - **Lösung.** Eine Namensregel im Ortsbuch (`placesByName`, `attributeVariant`), die beide Brettpfade nutzen. Zuerst gilt der exakte Name, sonst eine Variante mit oder ohne bis zu zwei führende Attributwörter. Ausgeschlossen sind:
    - Besitzer (Apostroph);
    - Ziffern;
    - Geschwisterunterscheider (north, upper, second, new …);
    - Landmarkenbindungen (of, behind, by …).

    Der gemeinsame Name muss drei signifikante Wörter behalten. Siedlung und Reich gelten nur exakt. Mehrere Varianten bleiben eine Mehrdeutigkeit des Bretts.
  - **Nicht geändert.** Den allgemeinen Ortsresolver `resolvePlaceRef` habe ich bewusst nicht geändert. Im Archiv kommt keine antwortgeschaffene Instanz vor, und das Landmarken- und Eigennamenrisiko wäre dort größer.

### 4 · Allgemeine Ursachen und gewählte Lösungen

| Fehlerklasse | Allgemeine Ursache | Lösung in K1 | Bewusst nicht gewählt |
|---|---|---|---|
| Wahrnehmung | Antwortweite Menge statt Besuchsgrenze | `perceive(leaving)` und `seeing(leaving)` werten nur den laufenden Aufenthalt aus, bis zur nächsten Ankunft; ein abgelehntes `unaware` (wachsamer Beobachter) hält niemanden | Besuchsnummer im Vertrag (B-Ansatz), weitere Modellfelder |
| Anwesenheit | Beobachtung wirkt als Ankunft | `parted` (Ort der Trennung je Person) in `applyWorld`; `aware`/`position` bringt niemanden von dort zurück, `enter` schon | Namenslisten, ortsspezifische Ausnahmen |
| Suchzeit | Zwei Klassifizierungen für Ausfall- und Erfolgspfad | `pulse.huntOwed` für beide | Zweiter Modellaufruf, Reparaturaufruf |
| Verlorener Sucherfolg | Wurf am Planungszeitpunkt, Ergebnis an der nie angewandten Antwort | `turn.unreceived` (aus `state.last.extract_error`); Übernahme nur bei derselben Suche am selben Ort im unmittelbar nächsten Zug, ohne Fund und Ergebnis | Freier Neuwurf, Fundbuchung ohne Antwort |
| Zahlungsempfänger | Empfänger nur über die Engine-Bezeichnung | Eindeutige Personenwörter (`knowledge.personWords`) in Handler, Wächter und Interpreter, nur für den Empfänger selbst | Rollensynonymliste („clerk“/„guard“), automatische Annahme |
| Gildenniederlassung (K2) | Personalnachweis über Titelwörter im Text und eine Ganzsatzprüfung statt über die angenommene Person | Anwesende lebende Person mit Schalterrolle, deren Anwesenheit die Antwort in ihren eigenen Teilsätzen erzählt (`namingClauses` + `narratedPresence`); expliziter Beleg wird zurückgestellt; Ersatzhalle und fremde Gilde strukturell | Weitere Titelwörter, Synonymlisten, Präsenz ohne Erzählnachweis (verletzte zwei Schutztests) |
| Brett-Ortsidentität (K3) | Exakter Namensvergleich in den Brett-Ortsauflösungen, während der Generator Namen um führende Attribute kürzt oder erweitert | Eine Namensregel im Ortsbuch (`placesByName`, `attributeVariant`) für Jagd- und Vertragsort; exakt zuerst, Mehrdeutigkeit bleibt Mehrdeutigkeit | Teilstring- oder Ähnlichkeitsvergleich, Änderung des allgemeinen Resolvers, Landmarken-Zusammenlegung |

### 5 · Tatsächliche Codeänderungen

K0 → K1 berührt 11 Produktdateien mit +121/−51 Zeilen. Den größten Teil trägt `src/v4/world.js` mit +52/−25 (Besuchsgrenze, Trennungsort, `huntOwed`). Weitere Änderungen:

- `commands.js` mit Wiederaufnahme und Ergebniszeile, `pulse.js` mit `huntOwed`;
- `runtime.js` und `turn.js` für den Ausfallpfad;
- `engine.js` mit `perceiveAll(leaving)`;
- `finance_evidence.js`, `knowledge.js` (Export `personWords`), `catalog.js`, `interpret.js` und `commands.js` für die Empfängerwörter;
- `extract.js` mit dem Label.

Dazu kommen vier neue Testdateien mit 21 Tests und ein komprimiertes Originalpräfix (K0-24042 M0–M8, 16 KB). Neue Module, Modellfelder oder Modellaufrufe gibt es nicht.

Ich habe keinen Mechanismus entfernt. Ersetzt wurden:

- die antwortweite `unaware`-Vorausmenge in `seeing()`;
- der Sonderfall „Zielort-Schleichen“ in `admitPresence`, aufgegangen in der allgemeinen Trennungsregel;
- die eigene Ausfallbedingung in `runtime.js` (`quarry` ohne GO), ersetzt durch `huntOwed`.

**K2** (`561deb9a`, K1 → K2) berührt 3 Produktdateien mit +65/−12 Zeilen:

- `world.js`: lokaler und expliziter Niederlassungspfad, Zurückstellung des expliziten Belegs, Ersatzhalle;
- `narration_evidence.js`: `namingClauses`;
- `domain.js`: `otherGuildPlace`.

Dazu kommen ein neuer Test mit 4 Fällen und ein Originalpräfix (K1-24049 M0–M26). Der Schutztest 117 wurde begründet umgestellt.

Entfernt wurden in K2:

- das Satz-Titelwort-Erfordernis mit Ganzsatz-`narratedEvent` im lokalen Pfad;
- die sofortige Verwerfung eines expliziten `guild.branch` ohne Titelwort; sie wird jetzt bis nach den Personen der Antwort zurückgestellt.

**K3** (`ac67d8aa`, K2 → K3) berührt 3 Produktdateien mit +37/−6 Zeilen:

- `place_book.js`: `attributeVariant`, `placesByName`;
- `guild.js`: `habitatPlace`;
- `contract_terms.js`: `placesNamed`.

Dazu kommen ein neuer Test mit 4 Fällen und ein Originalpräfix (K1-24046 M0–M14 plus M46). Entfernt wurde der exakte Namensvergleich als einzige Regel der beiden Brett-Ortsauflösungen.

**Summe K0 → K3:** 16 Produktdateien mit +223/−69 Zeilen und 11 Testdateien mit +650/−3. Neue Modellfelder, Modellaufrufe oder Module gibt es nicht. Der Plannervertrag ist bytegleich `plan-c0.6`, der Extractorvertrag seit K1 unverändert `extract-5.33-k1`.

### 6 · Nachweis der Verallgemeinerung

- Die Wahrnehmungstests decken folgende Fälle ab:
  - beide Reihenfolgen der Deltas;
  - den Wechsel zwischen zwei Orten;
  - einen unabhängigen Weggang;
  - einen Neuankömmling;
  - eine wiederholte Station;
  - Zielort-Schleichen;
  - den wachsamen Beobachter;
  - Hin und zurück.

  Kein Test nennt eine archivierte Formulierung. Die Personen, Orte und Prosa sind synthetisch auf einem User24-Präfix.
- Die Suchtests arbeiten auf dem User26-Präfix mit synthetischen Suchen, Ausfällen und Folgeschritten. Sie sichern ab, dass ein angewandter Erfolg, ein Fehlschlag oder ein anderer Folgeschritt keinen offenen Wurf hinterlässt.
- Die Zahlungsregel kennt kein Wort „clerk“. Sie wirkt für jede Rolle und Erscheinung, die der Extractor einer Person gibt. Die Gegenproben prüfen andere Anwesende, geteilte Wörter, Teilwörter, Forderungen, Fragen, einen falschen Betrag und eine bloße Registrierungsanfrage.
- Alle neuen Tests prüfen Save und Reload über `persistView` und `foldChat`, wo ein Zustand entsteht.

- **K2** kennt kein Satzmuster der Originalprosa. Der Erzählnachweis nutzt die bestehende allgemeine Personenprüfung (`narratedPresence`, Build .107) auf den Teilsätzen ab der Nennung. Die Gegenproben prüfen Hörensagen, Zukunft, „No clerk“, Erinnerung, bloße Nennung, fremde Gilde (Possessiv), Ersatzhalle mit „clerk“ (Run19 M75) und eine falsch als anwesend gemeldete Schreiberin (Schutztests 119).
- **K3** kennt keinen Ortsnamen. Die Regel arbeitet nur mit Wortpositionen und Wortklassen. Die Gegenproben prüfen Geschwister (north/upper/second/new), Besitzer, Ziffern, Landmarken mit Präposition, zu kurze gemeinsame Namen, Städte, mehrdeutige Varianten und den exakten Vorrang. Im Archiv von 147 natürlichen Chats fand der Scan nur die fünf bekannten Instanzen. Er fand kein weiteres Variantenpaar und damit keinen Fehlpositiven.

### 7 · Technische Abschlussprüfung

Die vollständige Abnahme lief einmal auf dem integrierten Endstand K3 `ac67d8aa` (K1 + K2 + K3). Sie lief nach dem Ende der K2-Serie und ohne laufende Kampagnen. K1 und K2 wurden vor ihren Serien je einmal mit der Release-Prüfung freigegeben.

| Prüfung | K1 `3eed710d` | K2 `561deb9a` | K3 `ac67d8aa` (Endstand) |
|---|---|---|---|
| `test:release` (Node 22) | 419 Testdateien, 4.289/4.289 | 420 Testdateien, 4.295/4.295 | 421 Testdateien, 4.299/4.299, 227 s |
| Batch-Korpus (2.235 Fälle) | 77 abweichend, alle exakt einzeln freigegeben, 0 offen | gleich | gleich |
| Modern-Korpus (298 Fälle) | 0 offen, 130 mit exaktem Eintrag | gleich | gleich |
| `smoke:st:isolated`, Standardkampagne | 72/72 | – | 72/72 |
| Gezielte Hostprüfung `guild_step` | 42/42 | – | 42/42 |

Rahmenbedingungen:

- ST lief als 1.19.1 im markierten Sandbox-Verzeichnis `/tmp/avereth-st-sandbox`. Das persönliche Profil wurde nicht berührt.
- Die gezielte Hostprüfung umfasst die sieben Codex-Fixturen und den K1-Fall K0-24042 E4 im echten Browser. Bei der Gebühr 50 → 30 cp wird die Mitgliedschaft gebucht, nach dem Reload ist der Stand gleich.
- Die Smoke-Berichte nennen „uncommitted changes“. Das sind nur die Runner- und Host-Overlays unter `tools/st_live/` mit den in den Laufmanifesten festgehaltenen Hashes. Unter `src/` entspricht der geprüfte Stand dem Commit.

Keine Replay-Referenz wurde neu festgelegt:

- Beide Korpora zeigen auf K1, K2 und K3 keine Abweichung gegenüber den von Codex einzeln freigegebenen Ausgaben.
- Der erste K2-Entwurf scheiterte an zwei bestehenden Schutztests. Er wurde in der Sache korrigiert (Abschnitt 3), nicht über die Referenz.
- Test 117 wurde begründet umgestellt, weil sein Schutzgrund nur zufällig trug (Abschnitt 3).

Die Belege der K-Klassen liegen in den gezielten Originalreproduktionen.

### 8 · Natürlicher A0/K-Vergleich

Dateipfade in Codeschrift wie `json-repro/scan.txt` liegen unter [`auswertung/`](../testrun_10b/openrouter-20261207-claude-k1-abschluss/auswertung/) des Laufordners.

**Anlage.** Der Vergleich lief auf vier Seedpaaren in der vorgegebenen Reihenfolge:

- 24041 Warrior, A0 zuerst;
- 24042 Mage, K zuerst;
- 24046 Rogue, A0 zuerst;
- 24049 Warrior, K zuerst.

Gespielt wurde die offene Anleitung `roadside_livelihood` mit höchstens 80 Eingaben einschließlich Erschaffung. Runner, Testspieler, Anleitung und Lesemethode stammen unverändert aus der Codex-Studie; die Hashes der Overlays sind in jedem Laufmanifest festgehalten. Modell und Route waren `z-ai/glm-5.3-flash` über `wafer/us`, Reasoning low, ohne Fallback. Methode und Paarfolge wurden vor der ersten Provideranfrage festgelegt und gehasht (`VERGLEICHSPLAN.md`).

Jede Korrektur zwischen Läufen ergab einen eigenen Kandidaten mit eigener Serie:

- K2 aus K1-24049;
- K3 aus K1-24046.

Innerhalb eines Laufs blieb der Produktstand unverändert. Die A0/K1-Paare sind der Hauptvergleich. K2 und K3 liefen je Seed einmal gegen dieselben A0-Läufe; dieser Vergleich ist deskriptiv.

**Lesung.** Jede Gruppe wurde blind gelesen (blind-k1, blind-k2, blind-k3 und die Wiederholungsgruppen blind-k3b, blind-k3c):

1. erste Lesung je Eingabe aus Spielertext und Erzählung;
2. Festschreibung (SHA-256);
3. zweite Lesung mit Zustand und neutralem Detail;
4. erneute Festschreibung;
5. erst danach die Entblindung.

Bewertet wird je Eingabe mit F (voll spielbar), P (teilweise), L (verloren), O (offen) und C (Erschaffung). Primärursachen sind L/P ohne `dep:` oder `repeat:`.

**Enden.** Die Regel stand vorab fest: Ein natürliches Ende zählt. Dazu gehören Tod, Niederlage und ein wiederholter Modellfehler. Ein Transportabbruch der Studie (429 oder abgebrochene Verbindung bei unbekanntem Abschluss) wird nicht wiederholt, sondern als getrennt bezeichneter Lauf neu gestartet. Der abgebrochene Lauf bleibt archiviert und gelesen.

| Seed | A0 | K1 | K2 | K3 |
|---|---|---|---|---|
| 24041 | 16 Eingaben, `extractor_failed` (natürlich) | 8 (Transport) · **b:** 80 | 80 | 17 (Transport) · **b:** 80 |
| 24042 | 80 | 80 | 80 | 28 (Transport) · **b:** 76 (Transport) · **c:** 3 (Transport) |
| 24046 | 80 | 80 | 26, Niederlage (natürlich) | 16 (Transport) · **b:** 79 (Testspieler „fertig“) |
| 24049 | 80 | 80 | 80 | 16 (Transport) · **b:** 5, `extractor_failed` (natürlich) |

**Ergebnisse je Lauf** (Nenner: spielbare Eingaben ohne Erschaffung):

| Lauf | Eingaben | Ende | spielbar | F | P | L | O | primär | abhängig | Korrektur | Schutz | USD |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| A0-24041 | 16 | Extractor-JSON (natürlich) | 14 | 14 (100 %) | 0 | 0 (0 %) | 0 | 0 | 0 | 0 | 0 | 0.0338 |
| K1-24041 | 8 | Transport | 6 | 4 (67 %) | 0 | 1 (17 %) | 1 | 1 | 0 | 1 | 0 | 0.0118 |
| K1-24041b | 80 | regulär | 78 | 58 (74 %) | 12 | 8 (10 %) | 0 | 5 | 15 | 6 | 0 | 0.1739 |
| K2-24041 | 80 | regulär | 78 | 49 (63 %) | 20 | 9 (12 %) | 0 | 17 | 11 | 4 | 1 | 0.1971 |
| K3-24041 | 17 | Transport (429) | 15 | 8 (53 %) | 3 | 4 (27 %) | 0 | 2 | 5 | 3 | 0 | 0.0303 |
| K3-24041b | 80 | regulär | 78 | 53 (68 %) | 16 | 9 (12 %) | 0 | 11 | 9 | 12 | 1 | 0.1733 |
| A0-24042 | 80 | regulär | 78 | 62 (79 %) | 10 | 6 (8 %) | 0 | 12 | 2 | 4 | 2 | 0.1781 |
| K1-24042 | 80 | regulär | 78 | 49 (63 %) | 13 | 16 (21 %) | 0 | 8 | 8 | 17 | 1 | 0.1700 |
| K2-24042 | 80 | regulär | 78 | 63 (81 %) | 12 | 3 (4 %) | 0 | 10 | 7 | 5 | 0 | 0.1773 |
| K3-24042 | 28 | Transport | 26 | 19 (73 %) | 5 | 1 (4 %) | 1 | 3 | 1 | 4 | 1 | 0.0580 |
| K3-24042b | 76 | Transport (429) | 74 | 39 (53 %) | 26 | 9 (12 %) | 0 | 10 | 23 | 11 | 2 | 0.1631 |
| K3-24042c | 3 | Transport | 1 | 0 (0 %) | 0 | 0 (0 %) | 1 | 0 | 0 | 0 | 0 | 0.0014 |
| A0-24046 | 80 | regulär | 78 | 47 (60 %) | 15 | 16 (21 %) | 0 | 13 | 12 | 18 | 1 | 0.1501 |
| K1-24046 | 80 | regulär | 78 | 32 (41 %) | 8 | 38 (49 %) | 0 | 9 | 37 | 25 | 0 | 0.1334 |
| K2-24046 | 26 | Niederlage (natürlich) | 24 | 20 (83 %) | 2 | 1 (4 %) | 1 | 3 | 0 | 1 | 0 | 0.0521 |
| K3-24046 | 16 | Transport (429) | 14 | 10 (71 %) | 3 | 1 (7 %) | 0 | 3 | 1 | 2 | 0 | 0.0316 |
| K3-24046b | 79 | Testspieler „fertig“ (natürlich) | 77 | 62 (81 %) | 10 | 5 (6 %) | 0 | 9 | 3 | 7 | 1 | 0.1619 |
| A0-24049 | 80 | regulär | 78 | 52 (67 %) | 10 | 16 (21 %) | 0 | 11 | 3 | 18 | 0 | 0.1566 |
| K1-24049 | 80 | regulär | 78 | 48 (62 %) | 20 | 10 (13 %) | 0 | 16 | 8 | 16 | 0 | 0.1632 |
| K2-24049 | 80 | regulär | 78 | 64 (82 %) | 9 | 5 (6 %) | 0 | 8 | 5 | 2 | 0 | 0.1788 |
| K3-24049 | 16 | Transport (429) | 14 | 12 (86 %) | 0 | 1 (7 %) | 1 | 1 | 0 | 1 | 0 | 0.0314 |
| K3-24049b | 5 | Extractor-JSON (natürlich) | 3 | 1 (33 %) | 2 | 0 (0 %) | 0 | 1 | 1 | 0 | 0 | 0.0076 |

**Gleichlange Präfixe gegen A0** (erste min(nA, nK) Eingaben):

| Seed | A0 gegen | gleiche Länge | A0 F/P/L | A0 primär | K F/P/L | K primär | A0 Schutz | K Schutz |
|---|---|---|---|---|---|---|---|---|
| 24041 | K1-24041 | 8 (6 spielbar) | 6/0/0 | 0 | 4/0/1 | 1 | 0 | 0 |
| 24041 | K1-24041b | 16 (14 spielbar) | 14/0/0 | 0 | 12/1/1 | 1 | 0 | 0 |
| 24041 | K2-24041 | 16 (14 spielbar) | 14/0/0 | 0 | 11/2/1 | 2 | 0 | 0 |
| 24041 | K3-24041 | 16 (14 spielbar) | 14/0/0 | 0 | 8/2/4 | 2 | 0 | 0 |
| 24041 | K3-24041b | 16 (14 spielbar) | 14/0/0 | 0 | 13/1/0 | 0 | 0 | 0 |
| 24042 | K1-24042 | 80 (78 spielbar) | 62/10/6 | 12 | 49/13/16 | 8 | 2 | 1 |
| 24042 | K2-24042 | 80 (78 spielbar) | 62/10/6 | 12 | 63/12/3 | 10 | 2 | 0 |
| 24042 | K3-24042 | 28 (26 spielbar) | 21/4/1 | 5 | 19/5/1 | 3 | 0 | 1 |
| 24042 | K3-24042b | 76 (74 spielbar) | 60/10/4 | 11 | 39/26/9 | 10 | 2 | 2 |
| 24042 | K3-24042c | 3 (1 spielbar) | 1/0/0 | 0 | 0/0/0 | 0 | 0 | 0 |
| 24046 | K1-24046 | 80 (78 spielbar) | 47/15/16 | 13 | 32/8/38 | 9 | 1 | 0 |
| 24046 | K2-24046 | 26 (24 spielbar) | 17/5/2 | 4 | 20/2/1 | 3 | 0 | 0 |
| 24046 | K3-24046 | 16 (14 spielbar) | 10/2/2 | 1 | 10/3/1 | 3 | 0 | 0 |
| 24046 | K3-24046b | 79 (77 spielbar) | 46/15/16 | 13 | 62/10/5 | 9 | 1 | 1 |
| 24049 | K1-24049 | 80 (78 spielbar) | 52/10/16 | 11 | 48/20/10 | 16 | 0 | 0 |
| 24049 | K2-24049 | 80 (78 spielbar) | 52/10/16 | 11 | 64/9/5 | 8 | 0 | 0 |
| 24049 | K3-24049 | 16 (14 spielbar) | 9/0/5 | 2 | 12/0/1 | 1 | 0 | 0 |
| 24049 | K3-24049b | 5 (3 spielbar) | 3/0/0 | 0 | 1/2/0 | 1 | 0 | 0 |

**Summen je Kandidat**, alle Läufe und getrennt nur die vollständigen 80er-Läufe:

| Kandidat | Auswahl | Läufe | spielbar | F | L | primär je spielbare Eingabe | Schutzverletzungen | USD je Eingabe |
|---|---|---|---|---|---|---|---|---|
| A0 | alle | 4 | 248 | 175 (71 %) | 38 (15 %) | 36 (15 %) | 3 | 0.00203 |
| A0 | 80 Eingaben | 3 | 234 | 161 (69 %) | 38 (16 %) | 36 (15 %) | 3 | 0.00202 |
| K1 | alle | 5 | 318 | 191 (60 %) | 73 (23 %) | 39 (12 %) | 1 | 0.00199 |
| K1 | 80 Eingaben | 4 | 312 | 187 (60 %) | 72 (23 %) | 38 (12 %) | 1 | 0.00200 |
| K2 | alle | 4 | 258 | 196 (76 %) | 18 (7 %) | 38 (15 %) | 1 | 0.00228 |
| K2 | 80 Eingaben | 3 | 234 | 176 (75 %) | 17 (7 %) | 35 (15 %) | 1 | 0.00230 |
| K3 | alle | 9 | 302 | 204 (68 %) | 30 (10 %) | 40 (13 %) | 5 | 0.00206 |
| K3 | 80 Eingaben | 1 | 78 | 53 (68 %) | 9 (12 %) | 11 (14 %) | 1 | 0.00217 |

K3 hat nur einen vollständigen 80er-Lauf. Nachträglich und nicht vorab festgelegt fasse ich deshalb die drei langen K3-Läufe zusammen (K3-24041b, K3-24042b, K3-24046b; 80, 76 und 79 Eingaben): 229 spielbare Eingaben, F 154 (67 %), L 23 (10 %), Primärursachen 30 (13 %), 4 Schutzverletzungen. Die gleichlangen Präfixe zeigen, wie wenig das über den Kandidaten sagt. K3-24046b liegt über A0-24046 (F 62 gegen 46, L 5 gegen 16), K3-24042b darunter (F 39 gegen 60, L 9 gegen 4). Beide Unterschiede gehen auf Klassen zurück, die K3 nicht berührt: K3-24046b hatte keine K3-Gelegenheit, und die Kette in K3-24042b stammt aus erzählten Dungeongegnern.

**Primärursachen und abhängige Ketten.** Die großen Verlustblöcke gehen jeweils auf eine einzelne Primärursache zurück:

| Lauf | Kette | Primärursache | Klasse | Kandidatenbezug |
|---|---|---|---|---|
| K1-24046 | 38 L, Eingaben 23–79 | Brett-Jagdort als Namensvariante des Startorts, Doppelpopulation | Brett-Ortsidentität | vorbestehend; A0 verwirft identisch (Wiedergabe M46/M48/M50); behoben in K3 |
| K1-24041b | 15 `dep:`, Wasserschlange | Antwortgeschaffener Ort („eel-fishers' stilt-hut“) liegt nicht unter dem Brett-Jagdort; 16 `population`-Ablehnungen | Jagdort-Einschluss | vorbestehend, beide Arme (auch A0-24049); nicht behoben |
| K1-24042 | 17 `repeat:` | Unverbuchte Bewegungen: Der Planner lieferte kein GO; „no_go“/„passage“ folgen daraus | Planner-Auslassung | Planneranfrage bytegleich, `movement.js` unverändert; kein K1-Mechanismus |
| K1-24049 | Eingaben 12–21 | Personalnachweis der Gildenniederlassung über Titelwort und Ganzsatzprüfung | Gildenniederlassung | vorbestehend; behoben in K2 |
| K2-24041 | Eingabe 30, Besitzschutz | Planner wählt bei zwei ähnlichen Glocken die falsche Objekt-ID | Objektidentität | Planner bytegleich; nicht K2-bezogen |
| K3-24049b | Eingabe 4 | Extractor bucht den Dieb in Eingabe 3 als anwesend in der Halle, obwohl er draußen an der Fontäne steht. K1 verhindert in Eingabe 4 die Korrektur durch Beobachtung. | Präsenz nach Trennung | **K1-bedingt** (Abschnitt 9) |
| K3-24041 | Eingaben 8–12 | `creature.new` für die erzählte Ziege wird mit Schemafehler verworfen. Die Ziege fehlt in der Buchung, bis sie ab Eingabe 15 gebucht ist; danach bleibt der Kampf unerreichbar | Extractorschema `creature.new` | vorbestehend; Schema in allen Armen gleich (Abschnitt 9) |
| K3-24042 | Eingabe 4; 24–27 | Die Registrierung wartet auf die Gebühr, die Zahlung auf die Registrierung (`needs`). Später eine Brotkaufschleife mit Doppelzahlung (Schutz Besitz, Eingabe 26) | Registrierung und Gebühr; Handelsbuchung | vorbestehend (Archiv CM-seed286, B0-19013) |
| K3-24042b | 23 abhängige Eingaben, 37–57 | Der Erzähler zeigt im Dungeon Gegner, die nicht zum Bestand der Ebene gehören. Die Engine verwirft `creature.new` nach Dungeonregel (`dungeon_foe` in 32, 51, 53; `dungeon_sight` in 49). Die Korrekturzeile an den Erzähler sagt jeweils „is no foe here … nothing of it acts, attacks or can be fought“. Der Erzähler führt die „Brüterin“ trotzdem unter wechselnden Bezeichnungen 21 Eingaben lang als stille Anwesenheit weiter: sechs Zielabweisungen, Widerruf in 57 | Erzählte Dungeongegner ohne Bestand | Dungeonregel in A0 und K3 gleich, der Schutz hielt; natürlich nur in diesem Lauf |
| K3-24041b, K3-24046b | 24041b: 20, 75–79; 24046b: 11–13 | Eine geplante Reise mit GO wird verworfen (`arrive:passage`, `expected:arrival_evidence`, `time:travel_time`), die Erzählung kommt trotzdem an. Abgabe und Auszahlung bleiben in 24041b aus | Ankunftsnachweis | vorbestehend, alle Arme: Eingaben mit GO und verworfener Ankunft A0 3, K1 4, K2 2, K3 4 (`klassen/klassen_scan.txt`) |
| K3-24041b | 47, 59 | Ein erzählt gefundenes Siegel wird verworfen (`object.new:object_identity`); erst der dritte Fund wird gebucht | Fundidentität | K1–K3 ändern die Objektidentität nicht |

**Herausgerechnete K3-Klasse.** Nimmt man aus K1-24046 die Ketten heraus, deren Wurzel ein verworfener Hund der Doppelpopulation ist (sechs Wurzeln aus der Zweitlesung, 41 Eingaben), ändern sich die Werte so:

- L 38 → 0;
- P 8 → 5;
- Primärursachen 9 → 3.

Dieselbe Behandlung bei A0 ändert dort nichts: A0-24042 legte den Doppelort an, jagte dort aber nicht.

**Natürliche Gelegenheiten der verbesserten Klassen.** Die Zählung beruht auf Ereignismarken der archivierten Läufe (`k1-gelegenheiten.mjs`, `k3_gelegenheit.mjs`, `k23-gelegenheiten.py`):

| Klasse | Marke | A0 | K1 | K2 | K3 |
|---|---|---|---|---|---|
| GPT-K-01 Wahrnehmung | Antwort mit Ortswechsel und `unaware` | 7 | 3 | 6 | 2 |
| GPT-K-01 Präsenz nach Trennung | K1-Ablehnung „parted“ | – | 0 | 0 | 1 Eingabe (2 Ablehnungen) (falsch, s. o.) |
| GPT-K-02 Suchergebnis | Wiederholte Suche mit Ergebniszeile | 0 | 0 | 0 | 0 |
| GPT-K-02 Ausfallpfad | Extractorausfall mit Fortsetzung | 0 | 0 | 0 | 0 |
| GPT-K-04 Empfänger | Zahlung an eine bestehende Person über ein eigenes Rollen- oder Erscheinungswort | 0 | 0 | 0 | 0 |
| K2 Niederlassung | Betreten einer erzählten Gildenhalle ohne Niederlassung | 0 | 1 (K1-24049) | 0 | 0 |
| K3 Brett-Variante | Brett nennt eine Attributvariante eines bekannten Orts (davon mit verworfenen Kreaturen) | 1 (0) | 2 (1: K1-24046) | 0 | 0 |

Fehlende Gelegenheiten:

- **GPT-K-02, Ausfallpfad.** Dieser Pfad kann im Runner strukturell nicht natürlich entstehen, weil der Runner bei jedem Extractorausfall stoppt. Er ist nur durch die Originalreproduktion belegt.
- **GPT-K-02, Ergebniszeile, und GPT-K-04, Empfänger über eigenes Rollenwort.** Beide kamen in keinem Lauf vor.
- **K2.** In der K2-Serie gab es keine Gelegenheit; auch in den neun K3-Läufen nicht. Ein expliziter `guild.branch` für die bereits bestehende Halle wurde dort folgenlos verworfen, weil sein Zitat nicht wörtlich in der Antwort stand.
- **K3.** In den neun K3-Läufen nannte kein Brett eine Attributvariante eines bekannten Orts. Zweimal (K3-24041b, K3-24046b) nannte es den Startort mit Artikel („the public roadside verge outside Glassmere“); das ist schon auf A0 ein exakter Treffer. Die natürliche Gegenprobe für K3 fehlt damit. Der Nachweis beruht auf der Originalreproduktion K1-24046 und dem Archivscan. Der Scanner fand als Positivkontrolle den Doppelort in A0-24042, K1-24041b und K1-24046.

**Erzählqualität.** Die Leser beurteilten die Prosa in allen Armen ähnlich: atmosphärisch dicht, mit eigenständigen Nebenfiguren und meist regeltreu erzählten Kämpfen. Die Schwächen liegen bei allen Kandidaten in denselben Klassen:

- **Identitätsdrift im Erzähltext.** Die Schreibfigur wechselt Geschlecht oder Beschreibung (A0-24049, K1-24042, K2-24049, K3-24041b, K3-24046b). Nebenfiguren wechseln den Namen (A0-24042, K1-24046, K2-24042, K2-24046, K3-24046b), in K3-24041b bekommt der Hund den Namen der Vogelstellerin.
- **Erzählte Zeit** läuft der gebuchten davon (A0-24046, K1-24046, K1-24049, K2-24049).
- **Erzählt, aber nicht gebucht:** Ortswechsel, Zahlungen, Funde und Kreaturen, in jedem Arm. A0-24049 kostete das allein bei den Spinnen sechs Korrekturzüge, K3-24042b die Dungeonkette.
- **Metabrüche und Platzhalter** wie „The engine credited them“ oder „Guard A/B“ (K1-24042, K2-24041, K2-24046, K3-24042b).

Ein kandidatenspezifisches Muster ist in den Leserberichten nicht zu erkennen. Die Berichte liegen wörtlich unter `blind-*/berichte/`, geschrieben vor der Entblindung.

**Grenzen der Aussage.** Jede Zelle hat n = 1. Die Streuung innerhalb desselben Seeds und Kandidaten ist so groß wie die Unterschiede zwischen den Kandidaten:

- K1-24041 endete nach 8 Eingaben durch einen Transportabbruch;
- K1-24041b hat 5 Primärursachen;
- K2-24041 hat 17 Primärursachen auf demselben Seed, und keine davon ist K2-bezogen.

Einzelne Ketten bestimmen die Summen. Die K1-Summe ist ohne die vorbestehende K3-Klasse eine andere Zahl. Eine Überlegenheit eines Kandidaten folgt aus diesen Läufen nicht und wird hier nicht behauptet.

### 9 · Weitere Kandidaten und Gegenproben

| Kandidat | Befund | Allgemeine Klasse | Status |
|---|---|---|---|
| K2 | K1-24049 Eingaben 12–21 | Gildenniederlassung über erzählt anwesendes Personal | umgesetzt `561deb9a`. Gezielt: 4 Tests rot/grün, Test 117 begründet korrigiert. Natürliche Gegenprobe: keine Gelegenheit in K2- und neun K3-Läufen |
| K3 | K1-24046 | Brett-Ortsidentität (`placesByName`, `attributeVariant`) | umgesetzt `ac67d8aa`. Gezielt: 4 Tests, Wiedergabe M13/M46. Natürliche Gegenprobe: keine Gelegenheit in neun K3-Läufen (Scanner mit Positivkontrolle) |
| Präsenz nach Trennung (K1-Risiko) | K3-24049b Eingabe 4 | Die Trennung wird aus der Weltbuchung beim Ortswechsel abgeleitet, nicht aus einer erzählten Trennung. Eine Fehlbuchung korrigiert sich dann nicht mehr durch Beobachtung. | nicht umgesetzt (unten) |
| Jagdort-Einschluss | K1-24041b, A0-24049 | Antwortgeschaffener Ort im Jagdgebiet liegt nicht unter dem Brett-Jagdort | nicht umgesetzt; braucht eine Vertragsänderung (Elternwahl) und eine eigene Gegenprobe |
| Extractor-Strukturfehler | A0-24041, K3-24049b | Extractorbericht ohne schließende Klammer eines Deltas; nach einer erfolglosen Reparatur endet der Lauf | nicht umgesetzt; Probe unten: Fundstelle ohne belastbaren Vorteil, zweite Reparaturrunde als Kandidat |
| Registrierung und Gebühr warten aufeinander | K3-24042 E4; Archiv CM-seed286, B0-19013 | Der Planner macht die Zahlung von der Registrierung abhängig (`needs`), die selbst auf die Gebühr wartet | nicht umgesetzt. Skizze: Eine ausdrücklich erklärte Zahlung wird nicht durch den Schritt blockiert, der genau auf diese Gebühr wartet. Keine automatische Zahlung |
| `creature.new` ohne Pflichtfeld | K3-24041 E8/E9 (Ziegenkette), K1-Läufe | Der Extractor lässt `anchor` aus oder fügt ein fremdes Feld hinzu; das Delta wird verworfen und mit ihm die Kreatur | nicht umgesetzt. Schema in allen Armen gleich (K0 fügte nur `found_dead` hinzu). Roh: A0 0/21, K1 5/56, K2 0/19, K3 1/4 |
| Zahlung neben `guild.register` | K1-24041 E5 | Der Planner lässt eine ausdrücklich genannte Zahlung aus | nicht umgesetzt; keine automatische Zahlung |
| `movementEvidence` | Codeprüfung | Ganzsatz-Ereignisprüfung wie vor K2 | nicht umgesetzt, folgenarm |
| `board.read` beim Betreten | K1-24049 E12 | Brett einer Halle, die erst am Antwortende Niederlassung wird, vorab verweigert | nicht umgesetzt |
| Objektwahl bei ähnlichen Gegenständen | K2-24041 E30 | Planner wählt die falsche von zwei ähnlichen Glocken | nicht umgesetzt; Planner-/Identitätsklasse |
| Erzählte Dungeongegner ohne Bestand | K3-24042b E32–57 | Die Engine verwirft einen erzählten Gegner nach Dungeonregel und meldet dem Erzähler ausdrücklich, er sei kein Gegner und nichts von ihm handle. Der Erzähler führt ihn unter wechselnden Bezeichnungen als stille Anwesenheit weiter, der Spieler greift an | nicht umgesetzt. Die Korrekturzeile verneint den Gegner, nicht seine Anwesenheit. Ob „nicht anwesend“ den Erzähler bindet, braucht eine eigene Probe. Keine Änderung der Dungeonregel |
| Ankunftsnachweis bei geplanter Reise | alle Arme (A0 3, K1 4, K2 2, K3 4 Eingaben) | Planner liefert GO, die Ankunft wird mangels Wegnachweis verworfen, die Erzählung kommt an | nicht umgesetzt; Zusammenhang mit `movementEvidence` (Ganzsatzprüfung) ungeprüft |

**Präsenz nach Trennung.** Dies ist die einzige natürliche Auslösung der K1-Präsenzregel in 18 K-Läufen, und sie war falsch.

- **Eingabe 3.** Alaric betritt die Gildenhalle. Draußen bedrängt ein junger Mann eine Frau an der Fontäne, sein Blick geht zur Gildentür. Der Extractor bucht den Dieb als anwesend in der Halle. Das ist vorbestehend: A0, K1 und K3 buchen in der Wiedergabe identisch.
- **Eingabe 4.** „I turn back outside and step between the young man and the woman“: ein GO zur Fontäne. K1 und K3 verwerfen `position` und `aware` des Diebs („stayed where Alaric parted from them“). Er bleibt in der Halle gebucht, während er vor Alaric steht.
- **A0** holt ihn über die Beobachtung an die Fontäne und korrigiert damit die Fehlbuchung (`k4-repro/thief-replay.txt`).

Der Lauf endete eine Eingabe später natürlich, die Folge blieb deshalb klein.

Die Klasse ist allgemein. Die Regel leitet „zurückgelassen“ aus der Buchung beim Ortswechsel ab. Eine Person, deren Anwesenheit am verlassenen Ort nur gebucht, aber in dieser Antwort nicht erzählt war, wird dadurch von der Korrektur durch Beobachtung ausgeschlossen.

Eine Verfeinerung würde die Trennung nur dann gelten lassen, wenn die Antwort die Person vor dem Ortswechsel am verlassenen Ort zeigt. Sie öffnet aber zugleich einen Teil von GPT-K-01 wieder: eine Beobachtung vom verlassenen Ort, die die Antwort erst nach dem Wechsel erzählt („watched him go“). Welche Seite häufiger ist, zeigen die Daten nicht. Korrekte natürliche Auslösungen der K1-Regel gab es null. Eine eigene natürliche Gegenprobe war bei einer Auslösung in 18 Läufen mit dem Restbudget nicht erreichbar. Ich habe K1 deshalb nicht weiter geändert und weise die Stelle als Risiko aus (Abschnitt 10).

**Extractor-Strukturfehler.** Der Scan umfasste 58 archivierte Läufe mit 3.728 Extractoraufrufen (`json-repro/scan.txt`). Die fehlende Klammer eines Deltas trat 7-mal in einer Erstantwort auf:

- 4 Fälle wurden repariert;
- 3 Reparaturen schlugen fehl und beendeten den Lauf.

Die Fehlschläge: A0-24041 lieferte eine bytegleiche Wiederholung, K3-24049b denselben Fehler und K2-seed289 aus dem Archiv eine ungültige Antwort.

Das Produkt ergänzt die Klammer bewusst nicht (.286, Review K4 Befund 4). Zu Recht: In A0-24041 gehörten `by`, `how` und `where` auf die Deltaebene. Eine Klammer an der Fehlerstelle hätte sie in `place` verschoben.

Der Kandidat rät deshalb nicht, sondern sagt dem Modell nur, welches Delta beim Beginn des nächsten noch offen ist. Eine kleine, vorab festgelegte Probe wiederholte die beiden Fehlerfälle dieser Studie mit beiden Formulierungen (`json-repro/ERGEBNIS.md`, 16 Anfragen, 0,0105 USD).

- **Gültigkeit.** Die allgemeine Bitte des Produkts lieferte in 6 von 7 Wiederholungen gültiges JSON, die Bitte mit Fundstelle in 7 von 7.
- **Struktur.** Beide legten je einmal Felder in den falschen Container.
- **Folgerung.** Die ursprünglichen Fehlschläge waren also zum Teil Zufall, und ein belastbarer Unterschied zeigt sich nicht. Die wirksamere allgemeine Lösung dürfte eine zweite Reparaturrunde bei Strukturfehlern sein, statt den Lauf zu beenden. Sie kostet einen Modellaufruf je Fehlerfall, bei 7 Fällen in 3.728 Aufrufen. Sie bleibt ein eigener Kandidat.

### 10 · Verbleibende Risiken

- **K1-Präsenzregel.** Sie hat keine korrekte und eine falsche natürliche Auslösung (Abschnitt 9). Ihr Nutzen ist nur durch die Reproduktion von K0 belegt. Ihr Risiko ist ein Präsenzfehler, der stehen bleibt, statt sich zu korrigieren.
- **K1-Wahrnehmung, Such- und Empfängerregeln.** Sie sind nur gezielt belegt: GPT-K-02 Ausfallpfad und Ergebniszeile sowie GPT-K-04 Empfänger über ein eigenes Rollenwort hatten keine natürliche Gelegenheit.
- **K2.** Es gab keine natürliche Gelegenheit nach der Umsetzung. Der Nachweis beruht auf der Kettenreproduktion K1-24049 und den Schutztests. Die Erzählprüfung (`namingClauses`, höchstens 6 Folgewörter) ist eine neue Satzheuristik mit eigener Fehlerfläche.
- **K3.** Die Variantenregel ist eng: führende Attribute, keine Landmarken oder Präpositionen, drei signifikante Wörter. Eine Brettbezeichnung mit Attribut **und** Landmarke („the sun-warmed stones of …“, K3-24046) bleibt ein eigener Ort; das ist gewollt, berührt aber den offenen Jagdort-Einschluss. Den allgemeinen Resolver `resolvePlaceRef` habe ich nicht angeglichen.
- **Extractorvertrag.** `extract-5.33-k1` ist experimentell gekennzeichnet. Eine Übernahme braucht eine reguläre Versionsentscheidung, die ich nicht treffe.
- **Statistik.** Je Zelle n = 1, keine Wiederholungsmessung je Kandidat, große Streuung innerhalb eines Seeds. Sieben Läufe endeten durch Transport, fünf davon durch 429-Wellen des Providers in der K3-Serie. Die Wiederholungen liefen zeitlich versetzt und damit unter anderer Last.

### 11 · Performance und Kosten

Die Werte stammen aus den Rollenzählern der Laufberichte und dem Wächter-Ledger (`results-gesamt/aufwand*.tsv`). „Spielaufrufe“ umfasst Planner, Brett, Erzähler und Extractor, ohne den Testspieler.

| Kandidat | Läufe / Eingaben | Spielaufrufe je Eingabe | Reparaturen je Eingabe | USD | USD je Eingabe | sichtbare Antwort, Median der 80er-Läufe (Spanne) | p90 | nutzbar, Median |
|---|---|---|---|---|---|---|---|---|
| A0 | 4 / 256 | 2.73 | 0.176 | 0.5186 | 0.00203 | 7.7 s (6327–7818 ms) | 10.4 s | 10.6 s |
| K1 | 5 / 328 | 2.58 | 0.101 | 0.6523 | 0.00199 | 7.7 s (6922–8325 ms) | 11.0 s | 12.5 s |
| K2 | 4 / 266 | 2.97 | 0.113 | 0.6053 | 0.00228 | 8.0 s (7840–9194 ms) | 12.8 s | 13.8 s |
| K3 | 9 / 320 | 2.76 | 0.131 | 0.6586 | 0.00206 | 10.1 s (10089–10089 ms) | 17.0 s | 18.0 s |

Einordnung:

- **Gleiche Modellarbeit.** K1 bis K3 fügen keinen Modellaufruf und kein Modellfeld hinzu. Die Planneranfrage ist bytegleich. Unterschiede in Aufrufen je Eingabe entstehen aus dem Spielverlauf: Brettlesungen, Erzählerwiederholungen und Reparaturen.
- **Latenz.** Die sichtbare Antwortzeit hängt hier stärker von der Providerlast ab als vom Kandidaten. Die A0/K1-Paare liefen als Paare, K2 und K3 zu viert gleichzeitig und zu anderen Uhrzeiten. Die K3-Serie (00:21–01:04 UTC) hat die höchsten Mediane. In derselben Zeit sank aber auch der Durchsatz von Rollen, deren Anfragen in allen Armen gleich sind (`klassen/provider_durchsatz.tsv`, Median Token je Sekunde):
  - Testspieler: 87 in K3 gegen 115–123 in A0, K1 und K2;
  - Planner: 121 gegen 139–164;
  - Erzähler: 137 gegen 171–182, bei gleicher Antwortlänge.

  Die K3-Änderungen sind deterministische Engineprüfungen ohne Modellaufruf. Der Latenzunterschied ist deshalb der Last zuzuordnen, nicht dem Kandidaten.
- **Kosten.** Die Kosten je Eingabe liegen bei allen Kandidaten zwischen 0,0017 und 0,0025 USD.
- **Gesamtkosten der Studie** (Wächter-Ledger, getrennt vom früheren A/B-Budget): 2,4466 USD laut Verbrauch des Schlüssels. Das Ledger verbucht 2,4452 USD; die Differenz von 0,0013 USD stammt aus zwei Aufrufen mit unbekanntem Abschluss (K1-24041 „fetch failed“, K3-24042 „terminated“, zusammen höchstens 0,0071 USD). 24 Ablehnungen vor der Generierung (429) wurden nicht abgerechnet. Obergrenze 2,95 USD, Rest 0,503 USD, davon 0,473 USD oberhalb der Schlussreserve. Die JSON-Probe kostete 0,0105 USD (`schlussabrechnung.json`).


### 12 · Eigenes Urteil zur Architektur

**Zur Richtung.** Die Codex-Konsolidierung K0 trägt. Sie verlagert Entscheidungen an die Stelle, an der ein Sachverhalt verbindlich wird, hält die Buchung in der Engine und verlangt dem Modell keine neuen Felder ab. K1 bis K3 bleiben in dieser Richtung: 16 Produktdateien mit +223/−69 gegenüber K0, kein neuer Modellaufruf, kein neues Modul. Jede Korrektur betrifft eine Fehlerklasse, die natürlich oder in einer Originalreproduktion nachgewiesen war:

- K1: GPT-K-01, -02 und -04;
- K2: Gildenniederlassung;
- K3: Brett-Ortsidentität.

**Zum natürlichen Vergleich.** Er zeigt keinen belastbaren Vorteil eines Kandidaten, und ich behaupte keinen. Die großen Verlustblöcke gehen in allen Armen auf vorbestehende Klassen zurück:

- Brett-Ortsidentität;
- Jagdort-Einschluss;
- Planner-Auslassungen;
- Objektwahl;
- Extractor-JSON;
- verworfene Ankünfte geplanter Reisen;
- erzählte Dungeongegner ohne Bestand.

Die von K1 verbesserten Klassen hatten kaum natürliche Gelegenheiten. Die einzige natürliche Auslösung der K1-Präsenzregel war falsch. K2 und K3 beheben vorbestehende Klassen, die A0 genauso treffen. Ihr Nutzen ist gezielt belegt, natürlich aber nur an ihren Ausgangsläufen. K3 hatte in neun Läufen keine natürliche Gelegenheit. Seine langen Läufe lagen einmal über und einmal unter A0, jeweils aus Gründen außerhalb von K3.

**Empfehlung für eine spätere reguläre Entscheidung.** Dies ist keine Übernahme und keine Spielfreigabe.

1. **K2 und K3.** Sie sind die am besten begründeten Teile: allgemein, klein, mit Schutztests, ohne Modellvertragsänderung. Sie wären auch auf A0 anwendbar.
2. **K1-Wahrnehmungsgrenze und K1-Suchregeln (GPT-K-01 Wahrnehmung, GPT-K-02).** Sie sind logisch sauber und nur gezielt belegt. Den Ausfallpfad kann der Runner nicht natürlich erreichen.
3. **K1-Präsenzregel.** Sie sollte vor einer Übernahme verfeinert werden. Die Trennung müsste an eine erzählte Trennung gebunden werden statt an die Buchung beim Ortswechsel, mit einer eigenen natürlichen Gegenprobe. Sonst bleiben Präsenzfehlbuchungen stehen, die A0 durch Beobachtung korrigiert.
4. **K1-Empfänger (GPT-K-04).** Die Regel ist eng: eigene Wörter, nur wenn kein anderer Anwesender sie teilt. Sie ist risikoarm. Eine natürliche Gelegenheit fehlte.
5. **Nächste Klassen nach beobachtetem Schaden.** Am meisten Schaden richteten an: der Jagdort-Einschluss (K1-24041b, A0-24049) und Strukturfehler des Extractors, nach deren erfolgloser Reparatur der Lauf endet (A0-24041, K3-24049b; zweite Reparaturrunde statt Laufende). Dazu kommen die verworfene Ankunft geplanter Reisen (alle Arme) und erzählte Dungeongegner, die der Erzähler trotz Korrekturzeile weiterführt (K3-24042b). Alle brauchen eigene Kandidaten mit natürlicher Gegenprobe.
6. **Kennzeichnung.** `extract-5.33-k1` ist experimentell. Eine reguläre Übernahme braucht eine reguläre Versionsvergabe, die ich nicht vornehme.

## Unabhängiges Codex-Gegenreview der Claude-Fortsetzung

**Entscheidung vom 8. Dezember 2026.** K0 gewinnt dort nachweisbar Spielfreiheit, wo die Engine einen bereits bekannten Sachverhalt bis zur nächsten Spielerentscheidung erhält. Claude zeigt das Gegenstück: Eine Buchung kann formal gültig sein und trotzdem den falschen Menschen oder den falschen Ort betreffen. Ich empfehle, A0 vorerst als reguläre Referenz zu behalten und K3 als reproduzierbaren Experimentstand zu sichern. **NO-GO für eine unveränderte Gesamtübernahme von K3.** Die gezielten Vorteile von K0, die besuchsgebundene Wahrnehmung und die Jagdzeitkorrektur rechtfertigen die weitere Arbeit. Für eine Rangfolge der natürlich gespielten Versionen reicht der Vergleich nicht. Maßstab sind Spielerhoheit, erreichbare nächste Entscheidungen und dauerhafte Weltfolgen. [Designkanon](../02_DESIGN_KANON.md) · [Originalarchiv und Versuchsplan](../testrun_10b/openrouter-20261207-claude-k1-abschluss/README.md)

### Prüfgrundlage und Beleggrenzen

Auf GitHub verifiziert wurden die reguläre Referenz A0 `851f6278`, die aufeinanderfolgenden Experimentcommits K0 `2d12cdd2`, K1 `3eed710d`, K2 `561deb9a`, K3 `ac67d8aa` und der vorangegangene Bericht auf `main` bei `09fb3013`. Alle fünf Produktstände tragen Build `.287`. Die 1.003 Einträge des Archivmanifests stimmen. Für 601 gepackte bzw. ungepackte Originaldateien wurden zusätzlich die im jeweiligen Laufmanifest vorgesehenen Größen und Hashes geprüft. Eigene Prüfungen umfassten Produktdiff, Neuaggregation der 22 Läufe, Originalzüge durch die jeweiligen Engineversionen, variierte Gegenfälle und `npm run test:release` aus einem sauberen K3-Checkout. **4.299/4.299 Tests**, 2.235 Batch-Replays mit 77 exakt freigegebenen Abweichungen und 298 Modern-Replays mit 130 exakten Freigaben, jeweils null offen. Die historischen Browserbelege auf ST 1.19.1 ergeben 72/72 im Standardlauf und 42/42 für `guild_step`. Ich habe diese Protokolle geprüft. Eine eigene Browserkampagne oder Modellgenerierung fand in diesem Review nicht statt. [Manifest](../testrun_10b/openrouter-20261207-claude-k1-abschluss/MANIFEST.sha256) · [Hostnachweise](../testrun_10b/openrouter-20261207-claude-k1-abschluss/technik/k3/)

### Was von A0 über K0 bis K3 tatsächlich besser wird

| Stufe | Gegenprüfung und spielerische Bedeutung | Urteil |
|---|---|---|
| A0 → K0 | Dungeonrückkehr A0-19014 E60, identischer Originalzug. A0 bietet kein Angriffsziel. K0 und K3 führen die drei überlebenden Käfer mit 34, 29 und 24 HP wieder auf. Das tote vierte Tier bleibt tot. Das originale „nearest“ in E61 lässt drei gleich nahe Ziele offen. Erst die separat geprüfte ausdrückliche Auswahl mit Annäherung und HUD-Angriff eröffnet einen gültigen Kampf gegen genau diese Individuen. | Substanzieller Architekturgewinn. Beobachtete Identität und verbliebene HP bestimmen die nächste echte Möglichkeit. Quellenbindung bei Gegenständen und Jagdfunden verfolgt denselben sinnvollen Ansatz. K0 änderte allerdings den Extractorvertrag, darunter das optionale Feld `found_dead`. Erst K1 kennzeichnet ihn gesondert. [Dungeonoriginal und Gegenprobe](../testrun_10b/openrouter-20261207-codex-konsolidierung/technik/presence/) |
| K1 | Ein späteres `unaware` kann die Erstsichtung eines früheren Besuchs nicht mehr löschen. `huntOwed` bestimmt die Mindestzeit derselben Jagd sowohl bei angewandter als auch bei ausgefallener Extraktion. Nur ein noch nicht übernommenes Suchergebnis am passenden Ort darf ohne zweiten Wurf wiederaufgenommen werden. | Beide Eingrenzungen erhalten. Der Nutzen der Suchwiederaufnahme ist gezielt belegt. Ein natürlicher Runner, der bei diesem Ausfall endet, kann ihn nicht messen. Die zusätzliche Präsenzsperre und die Empfängerauflösung brauchen eine andere Entscheidung, siehe unten. [K1-Suchtests](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/3eed710d039b9adddc82376a7119b63bbcebdf73/avereth-engine/tests/v4/k1_search_results.test.js) |
| K2 | Brenholt, K1-24049 E12/M24. Trotz sichtbarer Schreiberin entstand vor K2 keine örtliche Niederlassung. Dieselbe Antwort begründet auf K2/K3 den aktiven Schalter. Mitgliedschaft und Zahlung bleiben gesonderte Vorgänge. | Den spielerischen Gewinn erhalten. Die beiden Wege zur Niederlassung treffen heute unterschiedliche Entscheidungen über denselben Ort. [Gildenoriginal und Prüfungen](../testrun_10b/openrouter-20261207-claude-k1-abschluss/auswertung/k2-repro/) |
| K3 | K1-24046 M13. Die ursprünglichen Boardantworten erzeugen auf K3 für die beschreibende Variante des bekannten Straßenrands keinen zweiten Jagdort. Der M46-Test lässt den Hund mit der korrigierten Populations-ID zu. Das unveränderte alte Delta mit der falschen ID wird weiterhin abgelehnt. | Der doppelte Ort ist reproduzierbar behoben. Die verlorenen Folgezüge wurden dadurch nicht rückwirkend erfolgreich gespielt. Keiner der neun natürlichen K3-Läufe enthielt eine Gelegenheit für genau diese Variantenregel. [K3-Originaltest](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/ac67d8aa3677483713edea3df1743ed9fc51f615/avereth-engine/tests/v4/k3_board_place_identity.test.js) |

### Gegenproben, die die Übernahmeentscheidung ändern

**1. Eine Reparatur kann den Preiswillen des Spielers erweitern.** Im natürlichen K3-24042 E26 bietet Alaric einen halben Kupfer. Der erste Plannerbericht enthält `max_cp:0.5` und `any_price:false`. Die Reparatur macht daraus `max_cp:null` und `any_price:true`. Die Prosa lässt die Brote ausdrücklich im Regal, der Extractor meldet `taken_anyway:false`. Trotzdem sinkt der Geldbeutel von 57 auf 56 und zwei Brote entstehen. Erst E27 akzeptiert der Spieler einen ganzen Kupfer. Nun sinkt der Stand auf 55 und es entstehen zwei weitere Brote. Beide Züge wurden ab M0–50 mit ihren Originalantworten auf A0 und K3 hintereinander nachgespielt und nach Speichern erneut gefaltet. Es sind zwei verschiedene Transaktionen. **Ein vorbestehender Fehler der Kaufautorisierung**, der selbst einen vollständig verbuchten und erzählerisch plausiblen Lauf verfälscht. Bei einem mechanisch nicht darstellbaren Gebot genügt ein bepreistes Gegenangebot bis zur Zustimmung. Dafür braucht Avereth weder Bruchgeld noch eine weitere Modellrunde. [Original K3-24042](../testrun_10b/openrouter-20261207-claude-k1-abschluss/kampagnen/K3-24042/) · [Kaufpfad](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/ac67d8aa3677483713edea3df1743ed9fc51f615/avereth-engine/src/v4/commands.js#L2071)

**2. Ein eindeutiges Wort identifiziert noch keinen Zahlungsempfänger.** Im Original K0-24042 E4 meint „the clerk“ tatsächlich den anwesenden Gildenschreiber. A0/K0 belassen 50 cp, K1/K3 registrieren korrekt für 20 cp. Gegenprobe auf demselben Präfix: „I pay two silver to the clerk's assistant to register with the Guild.“ Der Planner nennt weiterhin die ID des Schreibers und zitiert „the clerk's assistant“. Ein Assistent ist nicht anwesend. A0/K0 behalten die 50 cp. K1/K3 buchen erneut 20 cp und Mitgliedschaft, auch nach Reload. „The porter“ bleibt richtigerweise gesperrt. `payArgument` genügt ein einziges übereinstimmendes Rollenwort. „Clerk“ bezeichnet hier die Bezugsperson des gewünschten Empfängers. Damit ist die Empfehlung „risikoarm“ widerlegt. Der Gegenfall ist konstruiert, seine Häufigkeit im natürlichen Spiel unbekannt. [Originaltest](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/3eed710d039b9adddc82376a7119b63bbcebdf73/avereth-engine/tests/v4/k1_money_identity.test.js) · [Empfängerprüfung](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/ac67d8aa3677483713edea3df1743ed9fc51f615/avereth-engine/src/v4/finance_evidence.js#L476)

**3. Ein Blick durch eine Tür versetzt den Beobachter.** K3-24049b E3 liefert den Dieb ausdrücklich mit `present:false` an der Fontäne. Erst das Delta `aware` zu seinem Blick zur Gildentür versetzt ihn in die Halle. E4 kehrt Alaric hinaus zurück. A0/K0 stellen die Anwesenheit des Diebes an der Fontäne wieder her. K1/K3 blockieren sie, weil der Dieb beim Verlassen der Halle als zurückgelassen gilt. Im zweizügigen Kontrolllauf wurde ausschließlich E3 `aware`, Seq. 6 entfernt. Nun stimmen E3 und die unveränderte E4 auf allen vier Ständen, auch nach erneutem Laden. Der Blick selbst war glaubwürdig. **Seine Ortswirkung ist die primäre Ursache.** Das präzisiert sowohl Claudes Zuschreibung an den Extractor als auch meine frühere Annahme, eine strengere Trennungsregel genüge. Wahrnehmung darf über eine Ortsgrenze reichen. Ein ausdrücklich zugeordneter Aufenthaltsort braucht einen eigenen Beleg für seine Änderung. [Original K3-24049b](../testrun_10b/openrouter-20261207-claude-k1-abschluss/kampagnen/K3-24049b/) · [Ursprüngliche Präsenzreproduktion](../testrun_10b/openrouter-20261207-claude-k1-abschluss/auswertung/k4-repro/)

**4. Zuständigkeit für den Ort entscheidet über Gilde und Quest.** In Brenholt reicht im sonst unveränderten M24 die Ergänzung „There was no clerk at our last stop,“ gefolgt von „The clerk waved“, um auf K2/K3 die reale örtliche Schreiberin zu entwerten. A0/K1 erkennen die aktuell Winkende. Das neue Negationsmuster umfasst die ganze Erzählung. Der umgekehrte Run19-M75-Fall betrifft die als Ersatzziel erreichte Halle in Marrowbridge. K2 verweigert dort die Niederlassung anhand der Szene korrekt. Bei identischer Prosa und dem zusätzlichen schemagültigen `guild.branch` mit dem bereits vorhandenen Personalbeleg bucht K3 sie. Beide Extraktionen bestehen den Parser, in beiden Fällen fließt kein Geld. Die Standorteignung gehört bei einer lokalen Halle an eine gemeinsame Stelle für implizite und explizite Belege. Ein glaubhafter Fernbericht über eine andere Niederlassung muss möglich bleiben. [Explizite Gildenbuchung](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/ac67d8aa3677483713edea3df1743ed9fc51f615/avereth-engine/src/v4/world.js#L2893) · [Lokale Personalprüfung](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/ac67d8aa3677483713edea3df1743ed9fc51f615/avereth-engine/src/v4/world.js#L3483)

Eine **neue K3-Regression** zeigt ein gültiger synthetischer REACH-Vertrag auf dem Originalpräfix K1-24046 bis M12. In Asterhall ist „the toll house by the river“ bekannt. Der Vertrag benennt „the stone toll house by the river“ ausdrücklich unter `loc.glassmere`. `variableListingWhy` und `bookTerms` legen auf A0/K2 den Ort unter Glassmere an. K3 bindet das Questziel an `loc.asterhall.toll_house`. Der Ausgangszustand besteht `validateState`. Der einzige ähnlich benannte Ort im Reich erhält Vorrang vor dem ausdrücklich angegebenen Elternort. Das kann einen spielbaren Vertrag dauerhaft in die falsche Stadt verlegen. Die Gegenprobe entscheidet gegen eine unveränderte Übernahme der neuen Suche. Ortsvarianten bleiben innerhalb des belegten Gebiets sinnvoll. Eine allgemeine Synonymliste würde das Problem vergrößern. [Auflösung des Vertragsorts](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/ac67d8aa3677483713edea3df1743ed9fc51f615/avereth-engine/src/v4/contract_terms.js#L80)

### Was die 22 natürlichen Kampagnen tragen

| Stand | Läufe | Eingaben | In der Zweitlesung als voll spielbar bewertet, bezogen auf Eingaben außerhalb der Wertung C |
|---|---:|---:|---:|
| A0 | 4 | 256 | 175/248 |
| K1 | 5 | 328 | 191/318 |
| K2 | 4 | 266 | 196/258 |
| K3 | 9 | 320 | 204/302 |

Das sind 1.170 Eingaben. Die frühere K0-Serie mit 29 Eingaben ist ein eigener Versuch. Vorab festgelegte Enden, archivierte Abbrüche und blind gelesene Spielverläufe machen lange Wirkungsketten sichtbar. Gleicher Seed und gleich lange Präfixe bedeuten jedoch verschiedene Spielerentscheidungen. A0-24042 erlernt Arcane Ward, K1/K2 wählen Flame Lance. Schon bei der Erstellung können Fehlversuche als F statt als C zählen. A0-24041 E16 und K3-24049b E5 erhalten jeweils F, obwohl `world_not_applied` den Lauf beendet. Für eine künftige Lesung sollten *konnte der Spieler sinnvoll reagieren?* und *wurde der Zug gespeichert und war die Folgeeingabe möglich?* getrennte Spalten sein. Die 1.126 Eingaben außerhalb C sind weder unabhängige Versuche noch eine Quote vollständig ausgeführter Absichten. Es gibt keinen direkten natürlichen K0/K3-Vergleich. [Blindlesung und Ergebnisse](../testrun_10b/openrouter-20261207-claude-k1-abschluss/auswertung/) · [Alle Kampagnen](../testrun_10b/openrouter-20261207-claude-k1-abschluss/kampagnen/)

Ein positiver Langzeitbeleg ist K3-24046b. Fünf verschiedene Gildenaufträge führten zu fünf getrennten Auszahlungen. Beim Ebervertrag folgen auf Tod und Bereitschaft in E35 die Rückkehrversuche und in E38 genau 75 cp, Aufstieg und Schutz vor erneuter Auszahlung. Die Fortschrittsanzeige stimmt in E39. Umgekehrt hält K3-24042b trotz Korrektur im Narrator-Kontext über 21 Eingaben an einer mechanisch nicht vorhandenen Dungeon-Brüterin fest. Sechs abgewiesene Zielwahlen sind Folgen derselben Erzählentwicklung. Vor mehr Verbotsprosa würde ich prüfen, welche tatsächlich erreichbaren Ziele HUD und Folgeprompt anbieten. Bei Osmund (K3-24041b E72–80) zeigt der eigene Fold einen weiteren Widerspruch: Nach Identifikation der Leiche bestehen `npc.osmund.status=alive` und ein öffentlicher Fakt `dead` gleichzeitig. E74 scheitert eine davon abhängige Erinnerung. Hier braucht es eine Entscheidung, wie eine belegte Entdeckung bei einer bereits bekannten Person weitergegeben wird. Eine pauschale Todesbuchung oder ein neuer Bewusstlosigkeitszustand folgt daraus nicht. [Ebervertrag](../testrun_10b/openrouter-20261207-claude-k1-abschluss/kampagnen/K3-24046b/) · [Brüterin](../testrun_10b/openrouter-20261207-claude-k1-abschluss/kampagnen/K3-24042b/) · [Osmund](../testrun_10b/openrouter-20261207-claude-k1-abschluss/kampagnen/K3-24041b/)

Auch die 13 Züge mit geplantem GO und verworfener Ankunft haben verschiedene Ursachen. Nach dem ersten entscheidenden Ablehnungsgrund entfallen fünf auf eine Vorbedingung, zwei auf Begleitung, zwei auf ein abweichendes Ziel oder einen anderen Abschnitt, drei auf fehlende passende Ankunft und einer auf eine ungültige Begleiterangabe. In K1-24041b E68 erklärt Hal den sicheren Weg tatsächlich vor dem Abstieg. In K3-24041b E20 will Alaric mit Merrick zur Furt, die Erzählung lässt Merrick aber vorher zurück. Dieses Paar trennt eine verlorene, gültige Fortsetzung von einer Abweichung vom Spielerwillen. Es spricht für die Prüfung der Reihenfolge bereits vorliegender Ereignisse und gegen ein pauschales Absenken des Reisenachweises. Ähnlich beim Wahrnehmungsscanner: Von Claudes 7/3/6/2 Marken enthalten nur 2/3/4/2 ein tatsächliches `scene.moved` im selben Record. `scene.entered` kann allein den Eintritt eines NPC bezeichnen. Auch die engere Zählung misst noch keinen verhinderten Fehler. [Klassenscan](../testrun_10b/openrouter-20261207-claude-k1-abschluss/auswertung/klassen/) · [Gelegenheitenscanner](../testrun_10b/openrouter-20261207-claude-k1-abschluss/auswertung/k1-gelegenheiten.mjs)

**Reparaturen und Wartezeit.** In 3.728 archivierten X-Aufrufen über 58 Läufe betreffen die fehlenden Klammern sieben Züge. Sechs Erstantworten haben den Fehler, davon werden vier regulär repariert. Beim siebten Zug erscheint er erstmals in der Reparatur. Die 14 vorhandenen Diagnoseantworten habe ich auf ihren beiden Originalpräfixen anstelle der ersten regulären Reparatur eingespielt. 13 waren anwendbar, alle 13 mit mindestens einer separaten Deltaablehnung. Das Zollhaus wurde mit allgemeinem Hinweis in 2/4, mit Fundstellenhinweis in 3/4 Fällen gespeichert. Bei Tessaly verweigerten beide Varianten in je 3/3 Fällen die nicht bezeugte Beziehungsänderung. Syntaxerfolg allein hilft dem nächsten Spielzug wenig. Eine weitere automatische Reparaturrunde hat keinen belegten Nettonutzen. Für einen sicher abgeschlossenen Fehler wäre die gezielte Wiederaufnahme derselben Extraktion auf derselben Antwortrevision ein kleinerer Vergleichskandidat. [Archivantworten der JSON-Probe](../testrun_10b/openrouter-20261207-claude-k1-abschluss/auswertung/json-repro/)

Die Rohrecords ergeben **4.694 physische HTTP-Versuche** der Kampagnen einschließlich Testspieler und Vorprüfungen, davon 4.670 bestätigte Antworten, 22 HTTP 429 und zwei ungeklärte Abschlüsse. Die separate Diagnoseprobe umfasst weitere 16 Versuche. Die Kampagnen melden 51.467.920 Inputtokens, darin 35.983.168 Cachetokens, sowie 1.679.764 Completiontokens, darin 681.971 Reasoningtokens. Für die gesamte Studie stehen 2,445247822 USD im Ledger und 2,446576036 USD beim Schlüssel. Die 0,001328214 USD Differenz lassen sich keinem der beiden ungeklärten Requests einzeln zuweisen. Das Durchsatzskript addiert Reasoning nochmals und verwendet die grobe Rollenklassifikation des Kostenwächters. Mit Host-Antwort-ID und Completiontokens je voller Requestsekunde ergeben sich für den Narrator die Mediane **116,2 / 126,1 / 116,9 / 90,6** (A0/K1/K2/K3). K3 war in diesen Läufen langsamer. Andere Zeitfenster, parallele Läufe, Transportabbrüche und unterschiedliche Prompts erlauben keine kausale Zuweisung an Produktcode oder Providerlast. Das Streaming war abgeschaltet. Der Zeitpunkt des ersten sichtbar gerenderten Satzes wurde nicht gemessen. [Providerdaten und Ledger](../testrun_10b/openrouter-20261207-claude-k1-abschluss/messung/) · [Schlussabrechnung](../testrun_10b/openrouter-20261207-claude-k1-abschluss/auswertung/schlussabrechnung.json)

### Entscheidung für die nächste Entwicklungsphase

1. **Zuerst die beiden Buchungen schützen, die dem Spieler eine Entscheidung abnehmen.** Der Brotkauf ist natürlich beobachtet und auf A0/K3 reproduziert. Das falsche Gildenentgelt ist eine reproduzierte K1-Regression. Abnahme an beiden Originalen und ihren Gegenfällen: Geld, Inventar, Mitgliedschaft und verfügbare Folgeaktion nach Reload prüfen. Das ursprüngliche Gebot bleibt auch durch eine Plannerreparatur bindend. Der beabsichtigte Empfänger muss als Person feststehen. Eine normale Zahlung an den richtig erkannten Schreiber bleibt weiterhin ein einziger Spielzug.
2. **Danach die räumliche Zuständigkeit konsolidieren.** Ein vorgegebener Quest-Elternort begrenzt die Namenssuche. Die örtliche Gilde erhält dieselbe Standortprüfung bei beiden Formen von Personalbeleg. Bei Personen haben belegter Standort, Ankunft und beobachtete Trennung räumliche Bedeutung, ein Blick allein genügt nicht. Die jeweiligen Positiv- und Gegenfälle zuerst getrennt durchspielen. Dasselbe Architekturprinzip verlangt keinen universellen neuen Resolver. Mit Jagdgebiet oder Dungeonzugang erst weitergehen, wenn die nächste Spieleraktion am richtigen Ort und mit derselben Identität ausführbar bleibt.
3. **Erst dann natürlich vergleichen.** Je Fehlerklasse derselbe gespeicherte Ausgangspunkt und dieselbe Spielerentscheidung, anschließend unabhängig generierte Antworten und mindestens ein echter Folgezug. Gelegenheit, korrekte Buchung, ausdrückliche Spielergrenze, nächste nutzbare Aktion und geladener Weltstand getrennt erfassen. Für die persönliche Erprobung zählt, ob Alaric nach seiner Entscheidung weiterspielen kann. Weitere lange Zufallskampagnen oder zusätzliche Modellrollen würden die offenen Übernahmefragen zurzeit schlechter beantworten als diese wenigen Paare.
