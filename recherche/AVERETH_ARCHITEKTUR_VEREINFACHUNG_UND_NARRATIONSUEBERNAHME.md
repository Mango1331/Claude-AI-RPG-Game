# Avereth · Architekturvereinfachung und Übernahme der Narration

**Ergebnisoffene Architekturuntersuchung vom 8. Dezember 2026 (Claude).** Das ist eine Empfehlung mit Entwicklungsplan. Ich habe nichts am Produkt implementiert, keine Tests gestartet, keine Provider aufgerufen und keine Kanon- oder Registerentscheidung getroffen. Umgesetzt wird erst nach gesonderter Nutzerfreigabe.

| Rolle | Commit | Verwendung hier |
|---|---|---|
| A0 · reguläre .287 | `851f6278` | statisch gelesener Produktcode (`avereth-engine/src`, `content`) |
| K0 · Codex-Konsolidierung | `2d12cdd2` | aus dem Konsolidierungsbericht |
| K3 · integrierter Experimentstand | `ac67d8aa` | aus dem Konsolidierungsbericht und dem Codex-Gegenreview |
| B3 · schrittgebundene Architektur | `e4215721` | aus dem B-Abschluss und dem A/B-Vergleich |
| main vor diesem Bericht | `0d02f601` | unverändert übernommen, nur diese Datei und eine Indexzeile kommen hinzu |

Wissensgrundlage sind der [Konsolidierungsbericht K0–K3 samt GPT- und Codex-Gegenreview](AVERETH_CODEX_REGULAERE_ARCHITEKTUR_KONSOLIDIERUNG.md), der [natürliche A/B-Vergleich](AVERETH_CODEX_AB_ARCHITEKTURVERGLEICH.md), der [B-Abschluss](AVERETH_REISE_SZENE_CODEX_EXPERIMENT_ABSCHLUSS.md), [ABC](AVERETH_ABC_OPENROUTER_REISEARCHITEKTUR.md), [ABC2](AVERETH_ABC2_OPENROUTER_LANGLAUF.md), [OPT](AVERETH_OPT_REISEKONTINUITAET.md), die Abnahmen [.286](AVERETH_286_REISEKONSOLIDIERUNG_ABNAHME.md) und [.287](AVERETH_287_USER26_KORREKTUREN_ABNAHME.md), die [Analyse .200 „weniger Formalismus, mehr Narratorfreiheit“](ANALYSE_200_VEREINFACHUNG_UND_NARRATORFREIHEIT_2026-11-17.md), das [Archiv der verworfenen Architekturversuche](ARCHITEKTUR_EXPERIMENTE_ARCHIV_2026-11-17.md) und der [Designkanon](../02_DESIGN_KANON.md) §§0–3 und §10. Eine neue historische Vollinventur habe ich bewusst nicht gemacht. Zahlen ohne eigene Quellenangabe stammen aus diesen Berichten. Codeangaben habe ich am A0-Checkout selbst gezählt.

---

## 0 · Kurzfassung

**Antwort auf die Kernfrage: Ja.** Die Entwicklung hat sich vom ursprünglichen Spielziel entfernt. Das Problem ist nicht ein einzelner Mechanismus, sondern eine Grundhaltung: **Eine Narration gilt als unbewiesene Behauptung, die sich vor ihrer Übernahme über immer feinere Belegregeln ausweisen muss.** Diese Haltung ist richtig für Geld, Besitz, Kampf, Fortschritt und Verträge. Für gewöhnliche Weltfolgen ist sie falsch. Dort ist die Ablehnung einer plausiblen Erzählung der teure Fehler: Der abgelehnte Text bleibt im Chatverlauf stehen, und Erzähler wie Spieler spielen mit ihm weiter. So entstehen die langen Fehlerketten.

**Empfehlung: Richtung D, „geschützter Kern, offene Welt“.** Die bestehende Engine bleibt erhalten, mit Eventlog, Fold, Revision, Kampf, Handel, Quests, Gilde, Dungeons und UI. Ihre Zuständigkeit wird aber in zwei Schichten mit entgegengesetzter Beweislast geteilt:

1. **Geschützter Kern (P).** Geld, Besitz, Kampf und Lebenspunkte, Progression, verbindliche Questschritte, Mitgliedschaft, Dungeonstruktur, Spielerhoheit und Zustimmung. Hier ändert nur eine autorisierte Engineaktion den Zustand. Die Strenge bleibt wie heute.
2. **Offene Welt (N).** Wer und was da ist, wohin die gewöhnliche Reise geführt hat, neue Personen, Kreaturen, Gegenstände, Orte, Fakten, Haltungen und Erinnerungen. Was die angenommene Antwort erzählt, wird übernommen, sofern es keine P-Änderung ist. Es wird weder per Satzheuristik belegt noch kaskadierend abgelehnt. Im Konfliktfall wird es auf den nächsten zulässigen Zustand eingerastet statt verworfen.

Drei Mechanismen tragen diese Trennung:

- **Vorab buchen statt nachträglich rekonstruieren.** Was die Engine vor der Erzählung entscheiden kann, bucht sie selbst und gibt es dem Erzähler vor: Ankunft einer gewählten Reise, Begegnungen samt Werten, Suchergebnis, Questobjekt.
- **Materialisieren bei Bedarf.** Will der Spieler im nächsten Zug etwas angreifen, ansprechen, nehmen oder aufsuchen, das die letzte Erzählung zeigt, das aber nicht im Zustand steht, legt die Engine es in diesem Moment an, mit Werten aus Katalog und Rang. Ein Extraktionsfehler kostet dann höchstens einen Zug.
- **Fehler lokal halten.** Der Extractor liefert eine Zeile je Folge. Fehlerhafte Zeilen werden einzeln verworfen, nie die ganze Antwort. Es gibt keine Abhängigkeitskaskaden mehr. Eine erfundene P-Änderung zeigt einen sichtbaren Swipe-Hinweis statt einer stillen Korrekturzeile.

Die Richtung ist kein Neubau. Sie greift die Richtung wieder auf, die die Analyse .200 empfohlen hat („Der Narrator soll alltägliche Szenenwechsel, NPC-Initiative und neue nichtmechanische Weltfakten verbindlich etablieren dürfen“) und die der Kanon mit der Gewichtung ab .265 und der offenen Bewegungsautorität ab .286 teilweise übernommen hat. Dazu kommt die Integritätsregel des Kanons §2 („Mechanisch gültige Handlungen dürfen nicht dauerhaft an falscher Identität, Anwesenheits- oder Inventarauflösung scheitern“). **Neu ist, dass diese Richtung strukturell abgesichert wird.** Eine neue Ablehnungsregel für die offene Welt soll technisch nicht mehr möglich sein. Sonst wird die Richtung erneut durch Einzelkorrekturen ausgehöhlt, wie zwischen .200 und .287 geschehen.

Am Ende steht eine messbare Endbedingung mit festem Abbruchkriterium (§8, §9) und kein weiterer offener Forschungszyklus.

---

## 1 · Was die bisherigen Daten tatsächlich zeigen

### 1.1 Die natürliche Spielbarkeit bewegt sich trotz vieler Korrekturen nicht

| Stand | Natürliche Läufe | Voll spielbar (Zweitlesung, ohne Erschaffung) |
|---|---|---|
| A0 · .287 | 4 | 175/248 = **71 %** |
| K1 | 5 | 191/318 = **60 %** |
| K2 | 4 | 196/258 = **76 %** |
| K3 | 9 | 204/302 = **68 %** |

Die Werte stammen aus dem Konsolidierungsbericht, §8 der Claude-Fortsetzung. Je Lauf streuen sie von 41 % bis 100 %. Der A/B-Vergleich mit B0 sowie ABC, ABC2 und OPT zeigen dasselbe Bild. Jeder Kandidat behebt seine nachgewiesenen Klassen, aber **keiner verschiebt die natürliche Rate messbar**. Die großen Verlustblöcke stammen in allen Armen aus vorbestehenden Klassen, die jeder Stand anders auslöst. Codex und Claude kommen unabhängig zu diesem Urteil.

Hinter diesem Muster steht kein Pech, sondern Struktur. Wenn dreißig gut belegte Einzelkorrekturen die Grundrate nicht bewegen, liegt die Fehlerquelle nicht in den einzelnen Klassen. Sie liegt im Mechanismus, der aus jeder neuen Modellabweichung eine neue Klasse macht.

### 1.2 Die großen Verluste haben eine gemeinsame Form

Laut Konsolidierungsbericht haben die größten natürlichen Schäden diese Ursachen:

| Verlustklasse | Beispiel | Gemeinsame Form |
|---|---|---|
| Jagdort-Einschluss / Brett-Ortsidentität | K1-24046: 16 `population`- und 23 `creature_continuity`-Ablehnungen von E23 bis E79 | Erzählte Kreatur wird abgelehnt und bleibt erzählt |
| Erzählte Dungeongegner ohne Bestand | K3-24042b: 21 Eingaben lang eine nicht vorhandene Brüterin, sechs abgewiesene Zielwahlen | Abgelehnte Erzählung bleibt im Verlauf; die Korrekturzeile verliert gegen die Prosa |
| Verworfene Ankunft geplanter Reisen | 13 Züge mit GO und verworfener Ankunft, alle Arme | Der Spieler wollte reisen, die Prosa ist gereist, der Zustand nicht |
| Gildenniederlassung | K1-24049: Schreiberin sichtbar, Niederlassung erst vier Eingaben später zufällig | Satzheuristik (Verneinung, Titelwort) entscheidet über Weltexistenz |
| Extractor-JSON | A0-24041, K3-24049b: Lauf endet | Ein Syntaxfehler verwirft alle Weltfolgen der Antwort |
| Planner-Auslassung, Objektwahl | A0-24041 E7 Wolfvertrag | Echte Grenze der Absichtserkennung (P-Schicht, bleibt) |

Fünf der sechs Klassen haben dieselbe Form. **Die Engine lehnt eine plausible gewöhnliche Weltfolge ab, und die Erzählung bleibt trotzdem stehen.** Nur die letzte Klasse betrifft geschützte Spielerentscheidungen.

### 1.3 Was gut funktioniert

- Der geschützte Kern hält weitgehend. K3-24046b zeigt fünf Gildenaufträge mit fünf korrekten Auszahlungen, Aufstieg und Schutz vor Doppelzahlung. Die beiden vom Codex-Gegenreview benannten P-Fehler, ein natürlich beobachteter Brotkauf ohne ausreichende Spielerentscheidung und das falsche Gildenentgelt als K1-Regression, liegen im Handels- und Zahlungspfad. Sie bleiben dort einzeln zu korrigieren und sind keine Folge der N-Strenge.
- Eventlog, Fold, Revision, Swipe, Reload und ST-Host tragen: ST-Standard 72/72, beide Replaykorpora ohne offene Abweichung.
- Die K0-Richtung, eine Entscheidung dort zu treffen, wo der Sachverhalt verbindlich wird, und bekannte Tatsachen dem Modell vorzugeben statt sie zurückzufordern (`witnessedOccupants`, reservierte Objekt-ID, `quarry`), ist richtig. Ich übernehme sie verallgemeinert als „vorab buchen“.

---

## 2 · Welche grundlegenden Fehler erkenne ich in der bisherigen Richtung? (Frage 1)

### F1 · Umgekehrte Beweislast für gewöhnliche Welt

Der Extractorvertrag (`content/deltas.json`, 80 KB, **38 Deltatypen, 48 Regeln**) und die Weltverarbeitung (`src/v4/world.js`, 5.629 Zeilen, **199 `reject(`-Stellen**, dazu `firewall.js`) behandeln jede gemeldete Folge als Antrag. Die häufigsten Ablehnungsgründe in `world.js` sind `passage` (13 Stellen), `world_rule` (10), `quest` (8), `offer` (8), `place` (6), `object` (5), `npc_presence`, `population` und `creature_continuity`. Viele davon schützen keine Spielregel aus §6 des Auftrags. Sie schützen eine räumliche oder referenzielle Exaktheit, die das Spiel nicht braucht.

Die Kosten sind ungleich verteilt:

| Fehlerart bei gewöhnlicher Welt | Spielerische Folge | Kosten |
|---|---|---|
| Falsch übernommen (z. B. ein Hund am leicht falschen Ort) | Kaum sichtbar, später korrigierbar | gering, lokal |
| Falsch abgelehnt (der erzählte Hund existiert nicht) | Angriff unmöglich, Erzähler beschreibt ihn weiter, Spieler versucht es erneut | hoch, Kette |

Die bisherige Entwicklung hat diese Asymmetrie für P-Folgen richtig und für N-Folgen umgekehrt gewichtet.

### F2 · Zwei Zustandsbanken, von denen die stärkere nicht kontrolliert wird

Der Kanon verbietet eine „zweite Zustandsbank“. Tatsächlich gibt es sie: **den Chatverlauf**. Der Erzähler liest seine eigene frühere Prosa vollständig. Eine Ablehnung erreicht ihn nur als gekappte Seitennotiz im nächsten Zug (`CORRECTIONS (the previous reply conflicted with the engine; keep the engine's version)`, `context.js` L1374, begrenzt auf `CORRECTION_LINES`). Günstige Modelle gewichten die Prosa stärker als diese Notiz, so wie die Brüterin über 21 Eingaben. Jede Ablehnung einer erzählten Tatsache erzeugt also eine dauerhafte Abweichung zwischen den beiden Banken. Je mehr die Engine ablehnt, desto mehr Abweichungen hält sie offen.

### F3 · Mehrfache Rekonstruktion derselben Information

In einem normalen Zug wird dieselbe Weltinformation bis zu viermal gewonnen:

1. Der **Planner** liest Spielertext und Katalog und bestimmt Absicht und Ziel.
2. Die **Engine** entscheidet Reise, Kosten und Wurf und kennt damit bereits Ziel und Ergebnis.
3. Der **Extractor** liest die Prosa des Erzählers und soll daraus Ankunft, Anwesende, Reihenfolge (`seq`), Orte und Quellen wieder herauslesen, darunter vieles, was die Engine in Schritt 2 selbst entschieden hat.
4. Die **Weltvalidierung** liest dieselbe Prosa ein viertes Mal mit Regex-Heuristiken, um die Meldung des Extractors zu belegen: `namingClauses`, `narratedPresence`, Verneinungserkennung, `personWords`, Todesbefund, Titelwörter.

Jede Stufe hat ihre eigene Fehlerrate, und die Fehler multiplizieren sich. Die vierte Stufe ist dabei besonders problematisch. Sie ist Sprachverständnis per Wortliste, und genau dafür ist ein LLM da. K2 liefert das Beispiel: „The clerk watched the count without pretense that she wasn't“ wurde als verneint gelesen, und die Gilde existierte vier Züge lang nicht.

### F4 · Alles oder nichts bei Modellfehlern

`applyExtraction` (`runtime.js` L1418 ff.) verwirft bei einem ungültigen Extractor-JSON **alle** Weltfolgen der Antwort. Die Folge ist `continuation: world_not_applied`. Ankunft, neue Personen und Gegenstände gehen gemeinsam verloren, die Prosa bleibt. Bei 3.728 archivierten Extraktionsaufrufen ist der Fall selten (sieben Züge). Er beendet aber Läufe. Eine zweite Reparaturrunde hat laut Codex keinen Nettonutzen. Zusätzlich lässt die Weltverarbeitung abhängige Meldungen gemeinsam scheitern („Bei einem abgelehnten Eintritt scheitern die davon abhängigen Behauptungen gemeinsam“; `creature_continuity`: „dependent claim about a creature this reply could not book“). Ein einzelner Fehler wird so absichtlich verbreitert.

### F5 · Korrektur je Beobachtung statt Korrektur der Haltung

Jeder natürliche Fehlschlag führte zu einer neuen, eng begründeten Regel mit Rot/Grün-Test und Schutzprobe. Jede Regel ist für sich vernünftig. In der Summe entstehen aber neue Ablehnungsflächen, die das nächste Modell auf neue Weise verfehlt: K1-Präsenzregel, K2 `namingClauses` und K3 `attributeVariant` tragen jeweils eine eigene neue Fehlerfläche, wie die Berichte selbst festhalten. Inzwischen sichern 4.299 Tests auch viele dieser Ablehnungen ab. Der Kanon ist auf 91 KB gewachsen und besteht zu großen Teilen aus build-datierten Einzelregeln („seit .282 GPT-282-R2: alle Wörter des einen Namens im anderen …“). **Die .200-Richtung zur Lockerung wurde nie ausdrücklich verworfen, aber Fix für Fix überschrieben.**

### F6 · Geografie genauer modelliert, als das Spiel sie braucht

Ortsbuch, Umfang statt Ziel, Tor statt Innenraum, Habitat-Einschluss, Attributvarianten, Besuchsnummern und Wahrnehmung je Aufenthalt sind präzise Antworten auf eine Frage, die der Spieler nie stellt. Das Spiel braucht nur vier Dinge: *Wo bin ich? Wer und was ist hier? Wohin kann ich gehen, und wie lange dauert es ungefähr? Wo ist ein Dungeon und welcher Abschnitt?* Alles darüber hinaus ist nur nötig, weil die Engine erzählte Ortsangaben ablehnen will. Ohne diese Absicht entfällt der Bedarf.

### F7 · Der Modellvertrag setzt Spitzenmodelle voraus

38 Deltatypen, Reihenfolgenummern, Quellenbelege, Überreach-Abgrenzung, Erwartungsschlüssel und Anker bilden einen Vertrag, den ein günstiges Flash-Modell nur teilweise erfüllt. Die B-Besuchsnummer kam in den B0-Kampagnen **kein einziges Mal** vor. Jede zusätzliche Pflichtangabe erhöht die Ausfallrate auf genau den Modellen, die tatsächlich gespielt werden.

### F8 · Ein Untersuchungsverfahren ohne Endbedingung

Seit .285 folgte jeder Architekturfrage ein Experiment, jedem Experiment ein natürlicher Vergleich mit n = 1 je Zelle, darauf ein Gegenreview mit neuen Pflichtprüfungen und dann ein weiterer Kandidat. Es gab nie ein vorher festgelegtes Kriterium, wann eine Richtung angenommen oder verworfen wird. So endet keine Untersuchung.

---

## 3 · Welche Erkenntnisse bleiben wertvoll? (Frage 2)

| Erkenntnis | Quelle | Verwendung in D |
|---|---|---|
| Entscheidung dort treffen, wo sie verbindlich wird; bekannte Tatsachen vorgeben statt zurückfordern | K0 | Grundlage für „vorab buchen“ (§5.2) |
| Bekannte Dungeonbelegung bei Rückkehr wieder anbieten (`witnessedOccupants`) | K0 | bleibt, in die Belegungsliste der Szene integriert |
| Reservierte Quest-Objekt-ID mit Fundort statt Namensgleichheit | K0 A | vereinfacht: Questobjekt wird an der Fundstelle vorab gebucht (§5.2) |
| Zahlungsempfänger als Person feststellen, nicht über Engine-Label | K1 GPT-K-04 | bleibt (P-Schicht), Fallback über die Planner-Ziel-ID |
| Eine Zeitregel für dieselbe Jagd (`huntOwed`); kein Gratiswurf; keine erfundene Fundmeldung | K1 GPT-K-02 | bleibt, wird durch vorab gewürfeltes Suchergebnis einfacher |
| Zusätzliche Modellfelder werden von günstigen Modellen nicht genutzt | B0, B-Besuchsnummer | Leitregel: kein neues Pflichtfeld im Modellvertrag |
| Strenge Referenzprüfung eines Gesamtvorschlags scheitert an neu eingeführten Subjekten („speech speaker not present“) | Dynamischer GM, 17.11. | gleiche Krankheit wie F1 → bestätigt die Diagnose |
| Zusätzliche Ankunftsbelege behindern freie Bewegung und Suche nach unbekannten Zielen | ABC, ABC2, OPT | Ankunft der gewählten Reise wird vorab gebucht, nicht belegt |
| Zweite JSON-Reparaturrunde ohne Nettonutzen | Codex-Gegenreview | keine zusätzliche Reparatur; zeilenweise Teilübernahme |
| Vor mehr Verbotsprosa prüfen, welche Ziele HUD und Folgeprompt tatsächlich anbieten | Codex zu K3-24042b | Grundlage für „materialisieren bei Bedarf“ |
| Geschützte Domänen halten im natürlichen Spiel | alle Läufe | P-Schicht bleibt unverändert streng |
| Revision, Swipe und Reload über Eventlog und Fold | Kanon §0, ST 72/72 | unverändert |

---

## 4 · Lösungsrichtungen im Vergleich

| | A · weiter klassenweise korrigieren (K3-Pfad) | B · schrittgebunden, Engine bestimmt mehr (B3) | C · ein LLM-Spielleiter mit Werkzeugen (archivierte GM-Alpha) | **D · geschützter Kern, offene Welt** | E · ohne Extractor, Inline-Markup des Erzählers |
|---|---|---|---|---|---|
| Kern | Neue Regel je beobachteter Klasse | Besuchsnummer und Schrittzuordnung im Vertrag | Ein Modell schlägt Weltänderungen strukturiert vor | Beweislast je Schicht; vorab buchen, bei Bedarf materialisieren | Erzähler kennzeichnet Folgen selbst |
| Natürlicher Beleg | Rate flach bei 60–76 % | B0 weniger Verluste, Feld nie genutzt | Erster natürlicher Gilden-GO scheiterte an Referenzprüfung | Noch keiner; Ursachenanalyse deckt 5 von 6 Hauptklassen | keiner |
| Günstige Modelle | Vertrag wächst weiter | verlangt mehr Felder | Tool-Calls und Strenge sind fragil | Vertrag schrumpft deutlich | verschlechtert Prosa, Tags unzuverlässig |
| Aufwand | gering je Schritt, unbegrenzt in der Summe | hoch | Neubau, Verlust der UI | mittel, überwiegend Rückbau | hoch, riskant |
| Endet die Entwicklung? | nein | unklar | nein | ja, mit Abbruchkriterium | unklar |

**Empfehlung: D.** A ist durch die eigenen Daten widerlegt. B und C verschärfen F1 und F7. E ist eine spätere Option, falls D den Extractor ohnehin auf eine Restaufgabe reduziert, aber kein jetziger Schritt.

---

## 5 · Die empfohlene Architektur D

### 5.1 Zwei Schichten mit entgegengesetzter Beweislast

**P · geschützter Kern. Änderung nur über eine autorisierte Engineaktion, unverändert streng.**

| Bereich | Wer ändert | Was die Engine selbst bestimmt |
|---|---|---|
| Geld, Preise, Zahlungen | Spieleraktion (Planner/HUD) + Zustimmung des Gegenübers | Betrag, Empfänger, Doppelbuchungsschutz |
| Besitz des PC, Erwerb, Abgabe | Spieleraktion; NPC-Geschenke über die bestehende Geschenkregel | Identität, Menge, Verbrauch |
| Kampf, HP, Tod von Kämpfern, Killcredit, XP, Beute | Kampfengine | alle Zahlen und Ergebnisse |
| Skills, Stats, Klasse, Rang | Engine und Befehle | alles |
| Quest: Annahme, Zählfortschritt, Abgabe, Auszahlung | Spieleraktion + Engine | Status, Zähler, Belohnung |
| Gildenmitgliedschaft, Registrierung | Spieleraktion + Gebühr | Status |
| Dungeon: Etagen, Abschnittsfolge, Hindernisse, Kapazität, Gebühren | Engine | Struktur und Zugang |
| Zeit (Reisedauer, Rast) | Engine | Dauer |
| Freiwillige PC-Entscheidungen (Bewegung, Worte, Zustimmung, Angriff) | nur der Spieler | – |

**N · offene Welt. Übernahme wird vermutet, Einrasten statt Ablehnen.**

| Bereich | Regel |
|---|---|
| Anwesenheit von Personen und Kreaturen in der Szene | Was die Antwort am aktuellen Ort zeigt, ist da. Wer erzählt geht, ist weg. |
| Neue Personen, Kreaturen, Gegenstände (nicht im Besitz des PC) | Werden angelegt. Kreaturen erhalten Werte aus Monsterkatalog und Rang der Region (Engine), nicht aus der Prosa. |
| Neue Orte | Werden als Kind des aktuellen Orts, der Siedlung oder Region angelegt. Keine Ankunftsprüfung für Erwähnungen. |
| Ort des PC nach einer gewählten Bewegung | Vorab gebucht (§5.2). Weicht die Prosa ab, gilt der erzählte Endort, sofern er gewöhnlich erreichbar ist, sonst der nächste zulässige Punkt (§5.4). |
| Fakten, Haltungen, Erinnerungen, Gerüchte, Namenswissen | Werden übernommen. Bei Widerspruch gewinnt die jüngere Erzählung. |
| Tote Nichtkämpfer, gefundene Leichen | Werden als `dead` angelegt bzw. markiert. Daraus folgen nie Killcredit, XP oder Questzählung, denn diese kommen ausschließlich aus Kampfereignissen. Der Konflikt bei Osmund (`alive` und öffentlicher Fakt `dead` zugleich) entfällt. |
| Stimmung, Wetter, Beschreibung | nicht gebucht |

**Die Grenzregel ist einfach und vollständig:** Eine gemeldete Folge, die eine P-Größe ändern würde, wird nicht gebucht. Sie wird als Überreach behandelt (§5.5). Alle anderen Folgen werden übernommen. Für N gibt es nur noch strukturelle Prüfungen, also gültiges Format und auflösbare oder neu anzulegende Referenz. **Belegprüfungen am Prosatext gibt es für N nicht mehr.**

### 5.2 Vorab buchen: Die Engine entscheidet vor der Erzählung, was sie entscheiden kann

| Vorgang | Heute | In D |
|---|---|---|
| Gewählte gewöhnliche Reise (GO) | Extractor muss `arrive` melden, die Welt prüft Endpunkt, Weg, Umfang und Reihenfolge. 13 verworfene Ankünfte | Die Engine bucht die Ankunft am gewählten Ziel beim Autorisieren. Der Erzähler erhält „he arrives at X“. Ausnahmen sind der PULSE-Halt (Kanon .181/.278: der Halt wird gebucht, nicht das Ziel), Dungeoninneres und echte Hindernisse; sie entscheidet ebenfalls die Engine vorab. |
| Begegnung aus PULSE oder Dungeon | teils vorab, teils über `creature.new` | Immer vorab: Individuen mit ID und Werten. Der Erzähler erhält die Liste. |
| Suche und Jagd | Wurf vorab, Fund über Extractor plus Belegregeln (`quarry`, `huntOwed`) | Wurf und Ergebnis vorab: ein Tier mit ID, eine Spur oder nichts. Der Erzähler schildert das Ergebnis. Der Extractor wird dafür nicht gebraucht. |
| Questobjekt | reservierte ID plus Fundbedingung plus Belegsatz | Wird die Fundstelle erreicht oder die Suche dort bestanden, legt die Engine das Objekt mit seiner reservierten ID am Ort ab und meldet es dem Erzähler. Aufheben bleibt eine Spieleraktion (P). |
| Bekannte Anwesende | Erzähler kennt sie aus dem Kontext, Extractor meldet sie zurück | Unverändert vorgegeben; ihre Rückmeldung entfällt. |

So bleibt dem Extractor nur, was wirklich neu aus der Erzählung kommt.

### 5.3 Materialisieren bei Bedarf: das Sicherheitsnetz gegen verpasste Extraktion

Ein Extraktionsfehler schadet dem Spiel nur, wenn der Spieler auf die verpasste Sache zugreift. Genau dieser Zugriff ist der beste Reparaturzeitpunkt.

1. Der Planner liefert wie heute ein Ziel. Findet er im Katalog keine passende ID, gibt er zusätzlich `new_ref: {kind, name}` aus. Das ist eine kleine, optionale Ergänzung und kein Pflichtfeld.
2. Die Engine prüft deterministisch, ob der Name, sein Kopf-Nomen oder eine Rollenbezeichnung in den letzten zwei Erzählerantworten **am aktuellen Ort** vorkommt. Eine Belegsatzprüfung findet nicht statt, nur ein Wortvorkommen.
3. Trifft das zu, legt die Engine das Subjekt im Spielerzug an: eine Kreatur mit Katalogwerten nach Rang und Region (bei mehreren gleichnamigen erzählten Tieren die erzählte Zahl, gedeckelt), eine Person ansprechbar, einen Gegenstand am Boden, einen Ort als Kind der Siedlung. Danach wird die Aktion ausgeführt.
4. Das Anlegeereignis hängt am Spielerzug und ist damit revisions- und swipefest.
5. Trifft es nicht zu, folgt die heutige Rückfrage.

Damit werden die ersten beiden Nutzerbeschwerden („erzählte Gegner nicht angreifbar“, „erzählte Personen nicht ansprechbar“) direkt und allgemein beantwortet, ohne dass der Extractor besser werden muss. P-Schutz bleibt gewahrt, weil eine materialisierte Kreatur nur über den normalen Kampf Beute und XP liefert und ein materialisierter Gegenstand nur über TAKE in den Besitz kommt.

### 5.4 Einrasten statt Ablehnen

Wo eine N-Meldung mit einer P-Struktur kollidiert, wird sie auf den nächsten zulässigen Zustand gesetzt:

- Erzählte Ankunft im Dungeoninneren ohne Zugang → PC am Tor.
- Erzählter Endort hinter einem PULSE-Halt → PC am Halt (heutige Regel).
- Person, die laut Meldung an einem anderen als dem aktuellen Ort ist → an diesen Ort gebucht, nicht verworfen.
- Kreatur am „falschen“ Unterort einer Region → Population der Region zählt, die Kreatur ist am aktuellen Ort.
- Neue Ortsangabe, die nicht auflösbar ist → neuer Ort im aktuellen Umfang.

**Abhängige Meldungen scheitern nie gemeinsam.** Kann ein Ort nicht gebucht werden, hängen die Personen dieses Orts am aktuellen Ort.

### 5.5 Überreach und Divergenz sichtbar machen statt still korrigieren

Erfindet der Erzähler eine P-Änderung (bezahlt, gekauft, angenommen, getötet außerhalb des Kampfes, eigenständige Reise des PC), wird sie wie heute nicht gebucht. Zusätzlich gilt:

- Unter der Antwort erscheint ein kurzer sichtbarer Hinweis, etwa „Nicht gebucht: Zahlung von 2 Silber · Swipe oder weiter“. Der Nutzer akzeptiert gelegentliche Swipes ausdrücklich.
- Optional per Einstellung: einmalige automatische Neuerzeugung mit derselben Engine-Vorgabe, wenn keine Streaming-Ausgabe angezeigt wurde. Das ist ein zusätzlicher Erzähleraufruf, nur im Überreachfall.
- Die Korrekturzeile im nächsten Zug bleibt, ist aber nicht mehr das einzige Mittel.

Weil N-Folgen nicht mehr abgelehnt werden, wird Überreach der einzige regelmäßige Divergenzfall, und der ist selten und für den Spieler sichtbar.

### 5.6 Fehler lokal halten

| Fehler | Heute | In D |
|---|---|---|
| Extractor liefert ungültiges JSON | ganze Antwort verworfen, `world_not_applied`, Lauf endet | **JSON-Zeilen-Format** (eine Folge je Zeile). Ungültige Zeilen entfallen einzeln. Vorab Gebuchtes ist ohnehin gebucht. Bei vollständigem Ausfall fehlen nur N-Neuheiten, und das Materialisieren bei Bedarf fängt den Zugriff darauf ab. |
| Extractor lässt etwas aus | Subjekt fehlt dauerhaft | wird beim ersten Zugriff angelegt |
| Extractor halluziniert eine N-Folge | meist abgelehnt | übernommen; geringe Kosten, mit der nächsten Erzählung korrigierbar |
| Extractor halluziniert eine P-Folge | abgelehnt | abgelehnt (unverändert) |
| Planner verfehlt eine Absicht | Rückfrage oder falsche Aktion | unverändert; das ist eine echte Grenze, und eine zusätzliche Spielernachricht ist akzeptiert |
| Provider- oder Transportfehler | Wiederholung | unverändert |
| Defekter Fold | kein autoritativer Zug | unverändert (Kanon §2) |

Eine Kette wird damit strukturell kurz. Jede N-Abweichung ist entweder übernommen, beim nächsten Zugriff repariert oder sichtbar als Swipe-Hinweis markiert.

### 5.7 Geografie: so wenig wie nötig

- **Ort** ist ein Knoten mit Name, Typ (Region, Siedlung, Stätte, Wildnis, Straße, Dungeon), Elternknoten und optionalen Aliasnamen.
- **Reise** führt zwischen bekannten Knoten. Die Dauer kommt grob aus dem Regionsgraphen, Hindernisse und PULSE wie heute.
- **Population, Jagd und Beute** hängen an der **Region bzw. Wildnisfläche**, nicht am exakten Unterort. Das beseitigt die Klasse „Jagdort-Einschluss“ und den Brett-Ortsabgleich als Fehlerquelle; K3 `attributeVariant` wird dann unnötig.
- **Namensauflösung** löst exakt, als Alias oder als Variante innerhalb des aktuellen Umfangs auf, sonst wird ein neuer Ort angelegt. Doppelte Orte sind tolerierbar und werden beim nächsten Alias zusammengeführt.
- **Dungeons** bleiben voll strukturiert (P).

### 5.8 Kleinerer Extractorvertrag

Ziel ist ein Vertrag mit etwa 10 bis 12 Zeilentypen statt 38, ohne Reihenfolgenummern, Besuchsbindung oder Quellenbelege:

`here` (Person oder Kreatur erscheint am aktuellen Ort) · `gone` (verlässt die Szene) · `dead` (Nichtkämpfer tot oder Leiche gefunden) · `object` (liegt hier oder hält jemand) · `place` (neu erwähnter Ort) · `fact` · `attitude` · `learn` (Name oder Wissen) · `offer` (Angebot oder Preis eines NPC; P-Eingang für den Handel) · `quest_offer` (NPC bietet privaten Auftrag an) · `gift` (NPC übergibt etwas) · `overreach`.

`offer`, `quest_offer` und `gift` speisen weiterhin die P-Pfade, die dort unverändert prüfen. Alles Übrige ist N.

---

## 6 · Erhalten, vereinfachen, ersetzen, entfernen (Frage 4)

Die Pfade beziehen sich auf A0 `851f6278`, `avereth-engine/`.

| Mechanismus / Pfad | Entscheidung | Begründung |
|---|---|---|
| `src/state.js`, Eventlog, Fold, `v4/revisions.js`, `v4/action_persistence.js` | **erhalten** | Kern von Save, Reload und Revision |
| `src/combat.js`, `v4/combat_truth.js`, `v4/group_combat.js`, `v4/growth.js`, `skills.js`, `v4/class_growth.js`, `v4/passive_growth.js` | **erhalten** | P |
| `v4/trade.js`, `v4/native_pay.js`, `v4/finance_evidence.js`, `v4/ownership.js`, `v4/items.js` | **erhalten**, nur die Zahlungsempfänger-Regel aus K1 übernehmen | P; Handel funktioniert natürlich |
| `v4/guild.js`, `v4/objectives.js`, `v4/delivery.js`, `v4/special_rewards.js` | **erhalten**; Gildenniederlassung **vereinfachen**: Halle existiert, wenn Lore oder Erzählung sie an der Siedlung nennt; Personal ist jede anwesende Person mit Schalterrolle | Mitgliedschaft und Auszahlung sind P, die Existenz der Halle ist N |
| `v4/dungeon.js`, `v4/population.js` (Dungeonteil) | **erhalten** | P |
| `v4/planner.js`, `v4/interpret.js`, `v4/intents.js`, `v4/agency.js` | **erhalten**, plus optionales `new_ref` | Absicht und Spielerhoheit |
| `v4/pulse.js` (Halt, Unterwegsereignis, Rast) | **erhalten**, Halt bleibt vorab entschieden | P (Zeit, Hindernis) |
| `v4/movement.js`, `v4/travel_continuation.js`, `v4/known_routes.js`, `v4/travel_options.js` | **vereinfachen**: Ankunft des gewählten GO beim Autorisieren buchen; die Endpunktprüfung gegen Extractormeldungen entfällt | F1, ABC/ABC2/OPT |
| `v4/world.js` (5.629 Zeilen) | **teilen**: P-Annahme (Angebote, Geschenke, Quests, Überreach) bleibt; N-Annahme wird ein neuer, kleiner Übernahmepfad ohne Belegprüfungen. Ablehnungsgründe `passage` (soweit nicht Dungeon/Halt), `place`, `area`, `elsewhere`, `npc_presence`, `population` (außerhalb Dungeon), `creature_continuity`, `identity_subject`, `object_identity` (außer Questobjekt), `scene_context`, `world_canon`, `knowledge_source`, `entity_fact` entfallen oder werden zu Einrasten | F1, F4 |
| `v4/firewall.js` | **verkleinern** auf P-Schutz (offizielle Brettaufträge, Geld, Besitz, Überreach) | F1 |
| `v4/narration_evidence.js`, Satzheuristiken (`namingClauses`, `narratedPresence`, Verneinungs- und Todesbefund, Titelwörter, `run9_evidence.js`) | **für N entfernen**; nur behalten, wo ein P-Pfad sie zwingend braucht, mit Nachweis | F3 |
| `v4/scene_handles.js`, Besuchs- und Wahrnehmungsmengen (`seeing`, `perceive`, `parted`) | **vereinfachen**: anwesend ist, wer hier erzählt wird; Unbemerktheit nur bei einer Stealth-Aktion des Spielers | F6 |
| `v4/place_book.js`, `v4/place_refs.js`, `v4/known.js` | **vereinfachen** nach §5.7 | F6 |
| `v4/extract.js`, `content/deltas.json`, `src/delta.js`, `src/validate.js` | **ersetzen** durch JSON-Zeilen-Vertrag nach §5.8 mit zeilenweiser Teilübernahme | F4, F7 |
| Zweite Reparaturrunde, `narrator_recovery.js` (soweit nur für Extraktion) | **entfernen** | ohne Nettonutzen |
| `src/context.js` Korrekturblock | **erhalten**, plus Belegungs- und Ergebnisliste aus der Vorabbuchung | F2 |
| UI (`src/ui/`, `hud.js`, `action_composer.js`) | **erhalten**, plus sichtbarer Überreach-Hinweis mit Swipe | §5.5 |
| K0/K1-Teile: `witnessedOccupants`, reservierte Objekt-ID, `huntOwed`, Empfänger-Identität | **übernehmen** in vereinfachter Form | §3 |
| K1-Präsenzregel, K2 `namingClauses`, K3 `attributeVariant` | **nicht übernehmen**; durch N-Übernahme und Regionspopulation gegenstandslos | F5 |
| B-Besuchsnummer, `stop` | **nicht übernehmen** | F7 |

Ich schätze den Umfang als **Netto-Rückbau**. Erwartet ist ein deutlich kleinerer `world.js`/`firewall.js` und ein Extractorvertrag unter einem Viertel des heutigen Umfangs. Ich habe das nicht gezählt; Phase 0 misst es.

---

## 7 · Wie verhält sich D mit unseren günstigen Modellen? (Frage 7)

| Rolle | Aufgabe heute | Aufgabe in D | Erwartung bei GLM-Flash-Klasse, Featherless-Modellen |
|---|---|---|---|
| Planner | Absicht, Ziel, Parameter | unverändert, optional `new_ref` | gleich; `new_ref` ist ein Wiedergeben, kein Regelwerk |
| Erzähler | Prosa innerhalb vieler Verbotszeilen | Prosa zu vorgegebenen Ergebnissen und Anwesenden, weniger Verbote | eher besser; Ergebnisse vorgeben ist leichter als Ergebnisse vermeiden |
| Extractor | 38 Typen, 48 Regeln, Reihenfolge, Belege, ein JSON-Objekt | ~12 Zeilentypen, erkennen statt beweisen, eine Zeile je Folge | **deutlich robuster**: weniger Pflicht, Teilfehler lokal, Auslassungen werden beim Zugriff aufgefangen |
| Engine | prüft Prosa per Heuristik | prüft nur P und Struktur | deterministisch, modellunabhängig |

**Modellaufrufe.** Normal bleiben es drei Aufrufe (Planner, Erzähler, Extractor), weniger Reparaturen und optional ein Erzähler-Neuaufruf nur bei Überreach. Kosten und Latenz bleiben im heutigen Bereich (0,002 USD je Eingabe auf GLM-Flash). Der Extractorprompt wird kürzer, was Kosten und Latenz eher senkt.

**Erwartete neue Fehler.** Doppelte Personen oder Orte, gelegentlich ein Tier am leicht falschen Unterort, ein Gerücht als Fakt und Erzählungen, die mehr Gegner einführen als geplant. Gegen letzteres deckelt die Engine Werte und Anzahl über das Begegnungsbudget der Region. Alle diese Fehler sind sichtbar, lokal und ohne Blockade, und sie fallen unter die vom Nutzer akzeptierten Ungenauigkeiten.

**Nicht erwartet** sind zusätzliche Geld-, Besitz-, Kampf-, XP- oder Questfehler, weil die P-Pfade unverändert bleiben und N-Folgen keine P-Größen berühren können. Die bestehenden P-Fehler (Brotkauf, Gildenentgelt) werden unabhängig davon nach Schritt 1 des Codex-Gegenreviews behoben.

---

## 8 · Wie beweisen wir die Verbesserung ohne neue Endlosschleife? (Frage 8)

### 8.1 Messgrößen, festgelegt vor der Umsetzung

| Kennzahl | Definition | Zielwert für D |
|---|---|---|
| **Blockade** | Eingabe, bei der eine plausible, durch die bisherige Erzählung gedeckte Spielerabsicht wegen eines Weltzustands nicht ausführbar ist, der der Erzählung widerspricht | ≤ 50 % von A0 auf denselben Läufen |
| **Kettenlänge** | Folge von Eingaben mit derselben Blockadeursache | max. 3 |
| **Kampagnenabbruch** | Lauf, der wegen des Produkts nicht weitergespielt werden kann (`world_not_applied` und Ähnliches) | 0 |
| **P-Verletzung** | Geld, Besitz, Kampf, XP, Quest, Mitgliedschaft oder Spielerhoheit falsch gebucht | 0 auf dem Schutzkorpus; natürlich höchstens so viele wie A0 |
| Voll spielbar | wie bisherige Zweitlesung | ≥ 85 %, informativ |

Die Blockade ist die Leitgröße, weil sie genau die Nutzerbeschwerde misst. Die bisherige F/P/L/O-Lesung bleibt informativ.

### 8.2 Drei Nachweise, kostenfrei bis auf den letzten

1. **Blockadekorpus (kostenlos).** 30 bis 40 gespeicherte Ausgangspunkte aus vorhandenen Originalen (A0-, B-, K-Läufe, User25/26), je mit Originalantwort und dem tatsächlichen nächsten Spielerzug. Dazu gehören: nicht angreifbare erzählte Gegner, nicht ansprechbare Personen, verworfene Ankunft, Jagdort, Brüterin, Gildenhalle, Questtasche, Extractor-JSON-Fehler und Leiche. Kriterium: Der nächste Zug ist ausführbar, der Zustand nach Reload ist gleich. A0 wird zuerst gemessen.
2. **Schutzkorpus (kostenlos).** Die bestehenden P-Schutztests (Handel, Geld, Besitz, Kampf, Quest, Überreach, Spielerhoheit) bleiben unverändert grün. Ich schätze, dass das die Mehrheit der 4.299 Tests ist; Phase 0 bestimmt die genaue Zahl.
3. **Ein natürlicher Vergleich (bezahlt, ≈ 1 USD).** Vier Seedpaare A0/D auf derselben Route (`z-ai/glm-5.3-flash`), 80 Eingaben, dieselbe Anleitung, abwechselnde Armfolge. Dazu **ein persönlicher Nutzertest** auf D. Gezählt werden die Kennzahlen aus §8.1 nach vorher gehashtem Plan.

### 8.3 Entscheidungsregel, vorab bindend

- **Annahme von D:** Blockadekorpus ≥ 80 % ausführbar (A0-Wert als Vergleich), Schutzkorpus 100 %, natürlich Blockaden ≤ 50 % von A0, kein Kampagnenabbruch, keine neue P-Verletzung, persönlicher Test ohne Kette > 3.
- **Höchstens zwei Korrekturrunden** zwischen Messung und Entscheidung, jede nur für Kennzahlverfehlungen, die in mindestens **zwei unabhängigen Läufen** auftreten. Einzelbeobachtungen werden notiert, aber nicht gepatcht.
- **Verfehlt D nach zwei Runden die Annahme**, bleibt A0 regulär, und die offenen Fragen gehen an den Nutzer. Es gibt keinen dritten Kandidaten ohne neue Nutzerentscheidung.

### 8.4 Testpolitik

Tests werden nach Schicht klassifiziert. **P-Tests bleiben unverändert.** N-Tests, die eine Ablehnung festschreiben (z. B. „Hund am falschen Unterort wird verworfen“), werden **gelöscht oder in Übernahmetests umgeschrieben**. Abweichungen in den Replaykorpora werden für N **je Kategorie** freigegeben, nicht je Fall. Für P bleibt die Einzelbindung. Ohne diese Regel erzeugt der Rückbau Hunderte Einzelfreigaben und damit genau die Schleife, die beendet werden soll.

---

## 9 · Realistische Endbedingung der Entwicklung

Avereth gilt als **architektonisch fertig für die Beta**, wenn auf dem tatsächlich gespielten günstigen Modell gilt:

1. In 80-Eingaben-Kampagnen und im persönlichen Spiel sind **≥ 90 % der Eingaben ohne Blockade**.
2. **Keine Kette ist länger als 3 Eingaben.** Jede Blockade lässt sich mit einem Swipe oder einer zusätzlichen Nachricht lösen.
3. Es gibt **keinen produktbedingten Kampagnenabbruch**.
4. **P-Fehler** (Geld, Besitz, Kampf, XP, Quest, Spielerhoheit) sind praktisch null und werden einzeln behandelt.
5. Save, Reload, Swipe und Regenerate funktionieren innerhalb des Builds.

Danach wird die Architektur eingefroren. Ein Patch braucht entweder eine **P-Verletzung** oder eine **Blockade, die in mindestens zwei unabhängigen Kampagnen wiederkehrt**. N-Ungenauigkeiten werden protokolliert und gesammelt betrachtet, aber nicht einzeln korrigiert. **Neue Ablehnungsregeln für N-Folgen sind ausgeschlossen.** Wer eine neue Ablehnung vorschlägt, muss belegen, dass sie eine P-Größe schützt, und ihren Einrastpunkt angeben.

Fehlerfreiheit ist ausdrücklich kein Ziel. Doppelte Nebenfiguren, ungenaue Unterorte und gelegentlich ein Swipe gehören zum akzeptierten Rest.

---

## 10 · Entwicklungsplan

Basis ist A0 `851f6278` auf einem neuen Experimentbranch, z. B. `experiment/288-offene-welt`. Alles läuft über ein Schalterpaar `worldMode: 'strict' | 'open'`, bis die Annahme entschieden ist. A0 und K3 bleiben unverändert.

| Phase | Inhalt | Ergebnis / Abnahme | Betroffene Pfade |
|---|---|---|---|
| **0 · Vorbereitung** (kostenlos) | Alle 38 Deltatypen und alle `reject`-Gründe in P oder N einordnen; Testsuite nach P/N klassifizieren; Blockadekorpus aus Originalen bauen; A0 darauf messen | Klassifikationstabelle, Korpus mit A0-Wert, Liste der zu löschenden oder umzuschreibenden Tests | `world.js`, `firewall.js`, `deltas.json`, `tests/` |
| **1 · N-Übernahme** | Neuer Übernahmepfad für N ohne Belegprüfung; Einrasten statt Ablehnen; keine Kaskaden | Korpusfälle „Gegner/Person/Brüterin/Jagdort/Gilde“ ausführbar; P-Tests grün | `world.js` (Teilung), `firewall.js`, `scene_handles.js`, `guild.js` (Niederlassung) |
| **2 · Vorab buchen** | Ankunft der gewählten Reise beim Autorisieren; Begegnungs-, Such- und Questobjekt-Ergebnis vorab; Belegungsliste an den Erzähler | Korpusfälle „verworfene Ankunft, Questtasche, Jagd“ ausführbar; PULSE-Halt-Tests grün | `movement.js`, `pulse.js`, `commands.js` (Suche), `objectives.js`, `context.js` |
| **3 · Materialisieren bei Bedarf** | `new_ref` im Planner; Wortvorkommensprüfung in den letzten zwei Antworten; Anlegen im Spielerzug | Korpusfälle mit ausgelassener Extraktion ausführbar; Swipe- und Reload-Test für Anlageereignisse | `planner.js`, `interpret.js`, `commands.js`, `catalog.js`, `revisions.js` |
| **4 · Extractorvertrag** | JSON-Zeilen, ~12 Typen, zeilenweise Teilübernahme; zweite Reparaturrunde entfernen; Vertragsversion neu vergeben | Korpusfall „Extractor-JSON“ ohne Abbruch; Prompt deutlich kürzer | `extract.js`, `deltas.json`, `delta.js`, `validate.js`, `runtime.js` (`applyExtraction`) |
| **5 · Geografie** | Population an Region/Wildnis; Ortsauflösung nach §5.7 | Jagdort- und Brett-Ortsklasse im Korpus gelöst | `place_book.js`, `place_refs.js`, `population.js`, `guild.js` (Brett) |
| **6 · Überreach sichtbar** | Hinweis unter der Antwort mit Swipe; optional einmalige Neuerzeugung | Host-Probe im isolierten ST | `hud.js`, `display.js`, `runtime.js` |
| **7 · Rückbau** | Tote Heuristiken und ihre Tests entfernen; Kanon §§1–2 durch eine kurze P/N-Tabelle ersetzen, ältere Einzelregeln ins Archiv | Release grün, Codeumfang gemessen | `narration_evidence.js`, `run9_evidence.js`, Teile von `world.js`, `02_DESIGN_KANON.md` (nach Nutzerentscheidung) |
| **8 · Abnahme** | §8.2 Nachweis 3 und persönlicher Test; Entscheidung nach §8.3 | Annahme oder Rückfall auf A0 | – |

Die Reihenfolge ist so gewählt, dass jede Phase für sich messbaren Nutzen am Korpus bringt. Phasen 1 bis 3 lösen den größten Teil der Nutzerbeschwerden. Reicht das Kontingent nicht für alles, haben 0, 1, 2 und 3 Vorrang.

### Risiken

| Risiko | Gegenmaßnahme |
|---|---|
| Erzähler überflutet Szenen mit Gegnern | Begegnungsbudget je Region und Rang deckelt Anzahl und Werte; Werte stammen immer aus dem Katalog |
| Falsche Identitätszusammenführung (zwei Schreiber) | Im Zweifel neu anlegen; Dubletten sind N-Fehler und tolerierbar |
| Erzähler versetzt den PC ohne Spielerentscheidung | P-Regel bleibt: kein Ortswechsel ohne eigenen Schritt → Überreach-Hinweis |
| Vorab gebuchte Ankunft, aber die Prosa erzählt einen Halt | PULSE-Halt ist vorab entschieden; ein frei erzählter Halt ohne PULSE wird als Ankunft am Ziel behandelt (Spielfluss vor Exaktheit, Kanon §1 .265) |
| Materialisieren nimmt ein nur erwähntes, abwesendes Subjekt an | Prüfung „am aktuellen Ort in den letzten zwei Antworten“; Fehlgriff ist N und kostet höchstens eine Begegnung |
| Großer Testumbau verdeckt echte P-Regressionen | P-Tests werden zuerst klassifiziert und dürfen sich nicht ändern |
| Rückbau wird wieder zur offenen Schleife | Entscheidungsregel §8.3, höchstens zwei Korrekturrunden, Patchschwelle §9 |
| Kanonkonflikte (.181, .190, .245, .286 Bewegungsregeln) | Kanonänderung erst nach Nutzerentscheidung; bis dahin nur im Experimentmodus `open` |

---

## 11 · Offene Entscheidungen für den Nutzer

1. **Grundsatz:** Soll für gewöhnliche Weltfolgen künftig die Übernahme vermutet werden (P/N-Trennung)? Wenn ja, wird das als verbindlicher Kanongrundsatz aufgenommen, der neuen N-Ablehnungen vorgeht.
2. **Reise:** Darf die Ankunft einer gewählten gewöhnlichen Reise bereits vor der Erzählung gebucht werden, außer bei PULSE-Halt, Hindernis und Dungeon?
3. **Überreach:** Nur Hinweis mit Swipe, oder zusätzlich eine optionale automatische Neuerzeugung (ein zusätzlicher Aufruf)?
4. **Geografie:** Dürfen Jagd und Population an der Region statt am exakten Ort hängen?
5. **Testpolitik:** Sollen N-Ablehnungstests gelöscht bzw. umgeschrieben und Replayabweichungen für N kategorieweise freigegeben werden?
6. **Endbedingung und Abbruchregel** nach §8.3 und §9 bestätigen, insbesondere „höchstens zwei Korrekturrunden“ und „Patch nur bei P-Verletzung oder wiederkehrender Blockade“.
7. **Budget** für den einen natürlichen Vergleich (≈ 1 USD) und den persönlichen Test.

Die Implementierung beginnt erst nach diesen Entscheidungen und einer gesonderten Freigabe.
