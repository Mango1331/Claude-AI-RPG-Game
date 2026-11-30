# Avereth .276 – Forschung D: Nutzerentscheidungen nach unabhängigem GPT-Gegenreview

**30.11.2026 · bestätigt durch den Nutzer · fachliche Zielentscheidungen, keine Produktimplementierung und kein Implementierungsauftrag.** Grundlage des Forschungsberichts und statischen Gegenreviews ist `.276` (`d2a4ba58`). Der separat beauftragte .277-Korrekturstand ist davon unberührt. Die geltenden Produktregeln in 02 werden erst bei Umsetzung und Abnahme der betroffenen Etappe nachgezogen. Dieser Beleg hält die Entscheidungen fest; laufender Status ausschließlich im [zentralen Register](../ideenregister/REGISTER.md).

[Forschung D: Abschlussbericht](AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR.md) · [Belege 01–06 und Prototyp](AVERETH_276_FORSCHUNG_D_ABENTEUERFAMILIEN_UND_QUESTARCHITEKTUR/README.md) · [Bestätigte Forschung B](AVERETH_276_FORSCHUNG_B_NUTZERENTSCHEIDUNGEN_GPT_GEGENREVIEW.md) · [Kanon](../02_DESIGN_KANON.md).

## Bestätigung des Nutzers (Wortlaut)

> Meine Designentscheidungen zu Forschung D:
> N1: B – Ein variabler Platz
> N2: B – Identitäten vorab binden
> N3: B – Vordefiniert, wenn sinnvoll
> N4: B – Abgabe ist Bericht
> N5: B – Optional, später
> N6: B – Vertragsspezifisch, später
> N7: B – Spezifisch vor allgemein
> N8: B – Neue Bausteine in Phase 2
> N9: B – Aufzeichnen ohne Klassenwirkung
> N10: B – Aus belegtem Gildenwissen
> N11: B – Später mit Forschung E
> N12: B – Natürliche Weltfolgen
> N13: B – Zielabhängige Anforderungen
> N14: B – Nur vollständige Erfüllung zählt
> Übernehme auch die zugehörigen GPT-Präzisierungen, dokumentiere die Entscheidungen im zentralen Register auf main. Noch keine Produktimplementierung.

## Evidenz und Bewertung

GPT unterstützt die Architektur mechanisch prüfbarer Nachbedingungen statt Ablaufscripten. Gelesen: vollständiger Hauptbericht, `prototyp/zielbausteine.mjs`, `prototyp/pruefe_zielbausteine.mjs` in den relevanten Ausschnitten, veröffentlichte Ausgabe 38/38, Beleg 01 und Registervorschlag 06, ausgewählte Produktmodule (`guild.js`, `feats.js`, `known.js`). Die Offline-Prüfungen wurden im GPT-Gegenreview nicht erneut ausgeführt und externe Forschungsquellen nicht vollständig unabhängig nachgeprüft. 38/38 sind ein Machbarkeitsbeleg des isolierten Prototyps mit getrenntem Ledger und direkt erzeugten Events, keine Produktabnahme; natürliche Generator-/Narrator-/Extractor-/Firewall-Integration und echte Tokenkosten unbewiesen.

Der Gegenreview präzisiert fünf fachliche Grenzen: REACH beweist keine Erkenntnis; Questanker dürfen keine Begegnung oder sichtbare Beute vorwegnehmen; zeit- und ursachenbezogene Ziele brauchen echte Ereignisbelege; spezifische Kill-Exklusion nur auf tatsächlich anrechenbaren Individuen; Teilabschluss und neue Taten dürfen nicht implizit Gildenbeförderung bzw. Klassenqualität ändern.

<a name="architektur"></a>

## Zielarchitektur und fachliche Leitplanken

- Ein Vertrag beschreibt Anlass, Auftraggeber, Lage und gewünschtes Ergebnis, keine vorgeschriebene Schrittfolge. Geschlossene Bibliothek mit 1–3 überprüfbaren Zielen, höchstens zwei alternativen Vollbedingungen und höchstens einer optionalen Teilstufe. DEFEAT/CLEAR bleiben bestehende Mechanik; REACH/FIND/RECOVER zuerst, BRING/HANDOVER/DEFEAT_ONE danach, GUARD/LEARN später. Keine starre Familien-Rangzuordnung oder universelle Questskriptsprache.
- Generator schlägt vor, Engine prüft Erfüllbarkeit und bindet stabile Identitäten und Konditionen. Ziel, Ankeridentität und Frist nach Veröffentlichung unveränderlich; konkrete Weltzustände können sich durch gültige Vorgänge ändern. Nur ausdrücklich gewählte Annahme verpflichtet den Spieler. Keine neuen Monster, Bewegungen, sichtbaren Beutegegenstände oder automatisch anwesenden NPCs beim Boardlesen.
- Nachbedingungen lesen autoritative Weltfakten. Bei vorübergehenden Lagen darf die Engine einen nach Annahme belegten Erfolg im selben Ereignisstrom festhalten. Keine neue Zustandsbank. Handlungen und Zeitgrenzen sind an die tatsächliche Eventreihenfolge gebunden: GUARD muss bei Fristüberschreitung am richtigen Ort erfüllt sein, nicht nur am Ende eines Zugs, der auch spätere Ankunft enthält. HANDOVER verlangt die autorisierte Übergabe, BRING tatsächliche Mitreise/Ankunft, FIND belegte Identifikation und Begegnung. Keine Prosa oder Extractor-Erfolgsmeldung allein als mechanischer Erfolg. Revision muss verworfene Erfüllung, Ankerkenntnis und Gutschrift entfernen.
- Vorhandene freie Begegnungen und Absprachen bleiben frei. Persönliche Vorhaben sind optional und selbst gewählt, nicht automatisch Privatquests. Keine künstlichen Nachweise oder Pflichtberichte; die Gildenabgabe übernimmt den Bericht. Geld, Besitz, XP, Taten, Rangcredit und Klassenqualität sind getrennte Größen; bestehende Regeln bleiben bis zu ausdrücklich freigegebener Änderung.
- Abhängigkeiten: .277 organische Ortsentdeckung/Identität und Partyvergütung (ENT-69/70), Forschung B Reisehalt, Wiederbegegnung und Gerüchte (ENT-57–68), C NPC-Autonomie/Kontinuität, E Wirtschaft/Progression, F echte Modellkosten. Ein PULSE-/Fallenhalt sperrt spätere Schritte. Kein zusätzlicher Modellaufruf oder zweites Vollboard allein wegen neuer Familien.

## Verbindliche Auslegung der Entscheidungen

<a name="n1"></a>

### N1-B – Ein variabler Platz im Gildenboard

Zunächst ein variabler Platz für neue geeignete Abenteuerfamilien statt reiner Jagdbelegung (z. B. drei Jagden, eine geeignete Räumung, ein variables Angebot); bestehender sinnvoller F-Einstieg bleibt. Wenn kein sinnvoller neuer Auftrag vorliegt, Jagd als Ersatz, kein zusätzlicher Modellaufruf allein für die Quote. Kein dauerhafter Zwang zur Quote oder zur Füllung mit unplausiblen Aufgaben. Langfristig freiere ortsabhängige Zusammensetzung nur nach Bewährung und neuer Entscheidung. Board bei Ankunft und L1-Pflicht sind nicht mitentschieden.

Register: [ENT-73](../ideenregister/REGISTER.md#ent-73) · [QUEST-05](../ideenregister/REGISTER.md#quest-05) · [QUEST-01](../ideenregister/REGISTER.md#quest-01).

<a name="n2"></a>

### N2-B – Stabile Questidentitäten bei Veröffentlichung binden

Ziele mit stabilen Orts-, Personen- und Objekt-IDs bereits bei Veröffentlichung fixieren; vorhandene Identitäten wiederverwenden. Bei fehlendem Bezug darf ein Anker die Identität und plausible Ausgangslage festhalten, nicht die tatsächliche Begegnung vorwegnehmen. Bei Vermissten nur belegte letzte bekannte Umgebung offenlegen; genauer Aufenthaltsort, Lage, Verletzungen und Bereitschaft bleiben offen, sofern nicht bereits belegt. Personen/Objekte erst durch gültige Weltvorgänge antreffen/entdecken; kein automatisches Erscheinen, kein sofort sicht- oder aufhebbares Objekt, kein Erzeugen von Questmonstern, keine Veränderung etablierter Weltfakten, Eigentümer oder Ortswechsel durch Boardlesen. Weltbestand, Narratorwissen und Spielerwissen gemäß ENT-69 trennen. Keine zweite Zustandsbank; Annahme durch Spieler.

Register: [ENT-74](../ideenregister/REGISTER.md#ent-74) · [QUEST-01](../ideenregister/REGISTER.md#quest-01) · [QUEST-09](../ideenregister/REGISTER.md#quest-09) · [WELT-23](../ideenregister/REGISTER.md#welt-23) · [ENT-69](../ideenregister/REGISTER.md#ent-69).

<a name="n3"></a>

### N3-B – Optionale vordefinierte Teilstufe für geeignete Verträge

Höchstens eine klar vor Annahme veröffentlichte Teilstufe, nur wenn fachlich sinnvoll. Bei voller Möglichkeit bleibt der Auftrag offen; nur ausdrücklich gewählte Abrechnung/Aufgabe an der Gilde beendet ihn als Teilerfolg. Ist voller Erfolg unmöglich, bleibt eine erreichte Teilstufe einlösbar. Keine nachträgliche erzählte Teilvergütung, keine automatische Beendigung oder Zahlung. Geld- und XP-Anteile erst mit Forschung E festlegen, keine Beispielwerte als Balance übernehmen. N14: kein voller Beförderungscredit.

Register: [ENT-75](../ideenregister/REGISTER.md#ent-75) · [QUEST-09](../ideenregister/REGISTER.md#quest-09) · [QUEST-13](../ideenregister/REGISTER.md#quest-13).

<a name="n4"></a>

### N4-B – Erkundungsabgabe ist zugleich der Bericht

Gewöhnliche autorisierte Abgabe des Gildenauftrags an zuständiger Gilde umfasst den natürlichen Bericht ohne separates Schriftstück, Berichtobjekt, zusätzliche Pflichtaktion oder Beweistrophäe. Wissen des Empfängers nur aus tatsächlich belegtem und auftragsbezogen mitgeteiltem Inhalt, kein Privat-/Geheimwissen und keine automatischen erfundenen Erkenntnisse. Erkundung nur gemäß N13 erfüllen. Freie Vorhaben benötigen keinen Turn-in.

Register: [ENT-76](../ideenregister/REGISTER.md#ent-76) · [QUEST-01](../ideenregister/REGISTER.md#quest-01) · [QUEST-09](../ideenregister/REGISTER.md#quest-09) · [WELT-05](../ideenregister/REGISTER.md#welt-05) · [ENT-06](../ideenregister/REGISTER.md#ent-06).

<a name="n5"></a>

### N5-B – Optionale persönliche Vorhaben später

Nur ausdrücklich vom Spieler gesetztes optionales Vorhaben mit einem überprüfbaren Ziel auf bestehender Identität, als Orientierung und ggf. Tatenbuch, ohne automatischen Lohn, XP, Rangcredit, formalen Auftrag oder Turn-in. Nicht aus beiläufigem Wunsch, NPC-Bitte, Erzähler oder Extractor automatisch erzeugen. Vorhandene freie Absprachen, Threads und Reiseabsichten bleiben. Später, erst nach Bewährung der Zielbausteine und ohne neues Privatquestsystem.

Register: [ENT-77](../ideenregister/REGISTER.md#ent-77) · [QUEST-12](../ideenregister/REGISTER.md#quest-12) · [UI-I2](../ideenregister/REGISTER.md#ui-i2) · [ENT-06](../ideenregister/REGISTER.md#ent-06).

<a name="n6"></a>

### N6-B – Vertragsspezifische gewaltfreie Lösungen später

Eigene klar ausgeschriebene und überprüfbare Endbedingungen für dafür geeignete Aufträge in Phase 3. Z. B. tatsächlicher dauerhafter Rückzug, belegte Kapitulation, Rettung durch Heimlichkeit/Verhandlung; bloße Flucht aus einem Kampf oder erzählter Abzug belegt keine dauerhafte Sicherheit. Bisherige Tötungsaufträge, Dungeon-Clear-Regeln und Kampf-XP unverändert; Kapitulation gibt weiterhin kein Kill-/Defeat-XP. Keine allgemeine Umdeutung von Flucht, keine Freigabe des zurückgestellten Verhandlungszusatzwurfs. Konkrete Abschlussbedingungen später fachlich präzisieren.

Register: [ENT-78](../ideenregister/REGISTER.md#ent-78) · [QUEST-01](../ideenregister/REGISTER.md#quest-01) · [QUEST-09](../ideenregister/REGISTER.md#quest-09) · [KAMPF-07](../ideenregister/REGISTER.md#kampf-07).

<a name="n7"></a>

### N7-B – Spezifisches Einzelziel vor allgemeiner Jagd; Tat einmal

Phase 2: jeder individuelle Kill höchstens einem aktiven Jagdvertrag zuordnen, Einzelziel vor Populationsjagd. Nur tatsächlich für die konkrete allgemeine Jagd anrechenbare Individuen (Population, Alter, Level, Zeitraum, Mitwirkung und weitere bestehende Voraussetzungen) aus deren Menge ausschließen; nicht pauschal einen Zähler subtrahieren. Annahme-/Todes-/Endereignisse in tatsächlicher Reihenfolge beachten; späterer Abbruch verteilt nichts neu. Keine Doppelgutschrift oder nachträgliche Killverschiebung. Unabhängige Auftraggeber dürfen ausgewählte nichtexklusive Ziele (z. B. Erkundung) parallel vergüten; dieselbe tatsächliche Leistung darf dabei nicht mehrfach Abenteuer-XP oder Tatenbuchfortschritt erzeugen. Kampf-XP des Encounters und reguläre vorhandene Kampfregeln unverändert. Kein globaler XP-Nerf; eindeutiger Tatschlüssel und tatsächlicher neuer Beleg erforderlich.

Register: [ENT-79](../ideenregister/REGISTER.md#ent-79) · [QUEST-03](../ideenregister/REGISTER.md#quest-03) · [QUEST-09](../ideenregister/REGISTER.md#quest-09) · [PROG-08](../ideenregister/REGISTER.md#prog-08).

<a name="n8"></a>

### N8-B – Lieferung und Eskorte als neue Bausteine in Phase 2

HANDOVER mit tatsächlicher autorisierter Übergabe genau der Gildenfracht an die richtige Empfänger-ID; Besitz beim Empfänger allein genügt nicht. BRING mit tatsächlicher gemeinsamer Ankunft der identifizierten Person, ihre Autonomie und Mitreise erhalten. Keine Wiederaktivierung alter Profile, deren Code bis zu gesonderter Stilllegungsentscheidung erhalten bleibt. Kein zusätzliches Pfand. Verkauf, Zerstörung oder Öffnen bei ausdrücklich versiegelter Fracht kann den Auftrag unerfüllbar machen; keine automatische Geldstrafe oder neues Schuldensystem. Auftraggeber, Schützling oder Empfänger erhält keinen Anteil allein wegen seiner Rolle/Anwesenheit; tatsächliche freiwillige Mitwirkung folgt den bestehenden Partyregeln, keine pauschale Rollensperre. U1/U2-PULSE-Halte und D9 beachten, keine Übergabe hinter einem Halt.

Register: [ENT-80](../ideenregister/REGISTER.md#ent-80) · [QUEST-02](../ideenregister/REGISTER.md#quest-02) · [PARTY-01](../ideenregister/REGISTER.md#party-01) · [ENT-58](../ideenregister/REGISTER.md#ent-58) · [ENT-70](../ideenregister/REGISTER.md#ent-70).

<a name="n9"></a>

### N9-B – Neue bedeutsame Abenteuerleistungen ohne Klassenwirkung aufzeichnen

Phase 2: tatsächliche besondere Abenteuerleistungen mit stabilem Tatschlüssel einmal im bestehenden Tatenbuch/Karrierebestand aufzeichnen (nicht jeden Botengang/gewöhnliche Ortsentdeckung als außergewöhnlich zählen). Aufzeichnung darf classQuality() oder Rare-/Legendary-Freigaben nicht nebenbei ändern; vorhandene Feat-Wirkungen unverändert, geeignete neutrale Daten oder explizite Abgrenzung nutzen. Spätere Wirkung auf Klassenqualität, Solo-Bosstaten und Ranggrenzen in E gesondert entscheiden.

Register: [ENT-81](../ideenregister/REGISTER.md#ent-81) · [PROG-08](../ideenregister/REGISTER.md#prog-08) · [PROG-04](../ideenregister/REGISTER.md#prog-04) · [QUEST-03](../ideenregister/REGISTER.md#quest-03).

<a name="n10"></a>

### N10-B – Kausale Folgeaufträge aus belegtem Gildenwissen

Phase 2: örtliche Anliegen, die der Gilde nachvollziehbar bekannt geworden sind, optional als kurze ID-gebundene Grundlage für höchstens einen Folgeauftrag je Board. Quellen können Alaric, andere Einwohner oder plausibel weitergegebene öffentliche Gerüchte sein; Gilde nicht allwissend, keine ungeklärten privaten Threads oder geheimen Fakten ohne Quelle. Kein Pflichtauftrag/keine Pflichtquote, keine erneute Boardgenerierung bloß wegen eines neuen Gerüchts, veröffentlichte Ziele bleiben unverändert. Falls beide Regeln greifen, ein solcher Auftrag innerhalb des variablen Platzes statt zusätzliche Pflichtstelle. U9-Gerüchte/Weltentwicklung und N2-Anker beachten.

Register: [ENT-82](../ideenregister/REGISTER.md#ent-82) · [QUEST-10](../ideenregister/REGISTER.md#quest-10) · [QUEST-06](../ideenregister/REGISTER.md#quest-06) · [WELT-05](../ideenregister/REGISTER.md#welt-05) · [WELT-22](../ideenregister/REGISTER.md#welt-22) · [ENT-65](../ideenregister/REGISTER.md#ent-65).

<a name="n11"></a>

### N11-B – Weitere Belohnungsarten später mit Forschung E

Vertraglich zugesicherte mechanische Belohnungen (z. B. Gegenstand, Lehrerzugang, besondere Kontakte/Ortskenntnis) getrennt von natürlichen Weltfolgen behandeln. Konkrete Vergütung, Rang, XP, Werte, Herkunft und Freigabe mit E abstimmen; keine freie mechanische Belohnungserfindung durch Narrator. Eine gerettete Person darf aus Dankbarkeit später freiwillig helfen, ohne neues Belohnungssystem. Kein Belohnungs- oder Wirtschaftsumbau jetzt.

Register: [ENT-83](../ideenregister/REGISTER.md#ent-83) · [QUEST-01](../ideenregister/REGISTER.md#quest-01) · [PROG-01](../ideenregister/REGISTER.md#prog-01) · [PROG-08](../ideenregister/REGISTER.md#prog-08).

<a name="n12"></a>

### N12-B – Fehlschlag: natürliche Weltfolgen statt künstlicher Strafen

Tatsächlich unmöglich gewordener Auftrag kann endgültig scheitern, ohne automatische Geld-/Rang-/Rufstrafe; belegte Weltfolgen, Verlust und NPC-Reaktion bleiben. Bereits vereinbarte und erreichte Teilstufe bleibt einlösbar, sonst keine Questvergütung. Neue Ausschreibung einer weiterhin bestehenden Lage möglich, ohne Wiedervergütung bereits abgegoltener Leistungen und ohne automatische Übertragung alter Einrastungen. Freiwilliger Abbruch und Scheitern klar auseinanderhalten.

Register: [ENT-84](../ideenregister/REGISTER.md#ent-84) · [QUEST-13](../ideenregister/REGISTER.md#quest-13) · [QUEST-10](../ideenregister/REGISTER.md#quest-10).

<a name="n13"></a>

### N13-B – Erkundung, Entdeckung und Aufklärung nach tatsächlichem Ziel unterscheiden

Phase 1 nur Aufträge zulassen, deren ausgeschriebener Zweck durch REACH, FIND, RECOVER bzw. die bestehenden Zielbausteine tatsächlich geprüft werden kann. Ankunft genügt für bewusstes Aufsuchen, Lokalisierung braucht belegte Entdeckung, Aufklärung einer Ursache braucht wirkliche Erkenntnis (später LEARN); bloßer Ortsbesuch oder Gerücht genügt dafür nicht. FIND verlangt belegte Begegnung und Identifikation, nicht nur Anwesenheit unbekannter Person. Keine obligatorischen Such-/Beweis-/Hinweisfolgen. Schwierigkeit, Gefahrenlage und Aufwand bestimmen F/E, keine starre Familien-Rangzuordnung. Methoden offen; keine falsche Versprechung einer komplexen Untersuchung durch bloßen REACH-Vertrag.

Register: [ENT-85](../ideenregister/REGISTER.md#ent-85) · [QUEST-01](../ideenregister/REGISTER.md#quest-01) · [QUEST-09](../ideenregister/REGISTER.md#quest-09) · [WELT-07](../ideenregister/REGISTER.md#welt-07).

<a name="n14"></a>

### N14-B – Nur vollständige Vertragserfüllung zählt zur Gildenbeförderung

Erfüllung, Geld, Quest-XP, Gildenbeförderung und Tatenbuch getrennt behandeln. Ein abgerechneter Teilerfolg kann vorher vereinbarte Teilvergütung und anteilige Quest-XP erhalten, aber keinen vollständigen oder anteiligen regulären Beförderungscredit. promotion() darf nicht allein jeden completed-Status zählen, wenn result/tier eine Teilstufe ausweist. Machtrang und Gildenrang, bisherige volle Vertragsgutschriften und bestehende Beförderungsanforderungen bleiben. Kein neues Beförderungspunktesystem.

Register: [ENT-86](../ideenregister/REGISTER.md#ent-86) · [QUEST-13](../ideenregister/REGISTER.md#quest-13) · [QUEST-08](../ideenregister/REGISTER.md#quest-08) · [PROG-01](../ideenregister/REGISTER.md#prog-01).

## Empfohlene Entwicklungsfolge (nicht beauftragt)

1. .277 als separate laufende User21-Korrekturetappe; danach PULSE-/Weltleben-Erweiterungen aus Forschung B, soweit für die folgende Phase erforderlich. Keine feste Buildnummer oder paralleler Produktauftrag aus dieser Entscheidung.
2. D Phase 1: Zielbausteine REACH/FIND/RECOVER plus bestehende DEFEAT/CLEAR, ein variabler Boardplatz, Anker, optionaler Teilerfolg bei geeigneten Verträgen, tatsächlicher Zielbeleg, Abgabe als Bericht, korrekte Beförderungsabgrenzung. Nur geeignete Aufträge, keine Aufklärung versprechen, die mit diesen Bausteinen nicht erfüllbar geprüft werden kann.
3. D Phase 2 nach natürlicher Bewährung: BRING/HANDOVER/DEFEAT_ONE, Rettung, Eskorte, Lieferung, Einzelziele, Kollisionen und einmalige Gutschrift, organische Folgeaufträge, Tatenaufzeichnung ohne Klassenwirkung. Altprofile nicht eigenmächtig entfernen.
4. D Phase 3: GUARD/LEARN, Fristen, echte Ermittlungen, ausgewiesene gewaltfreie Ziele, optional persönliche Vorhaben. Abhängigkeiten zu B/C/E beachten.

**Offen und ausdrücklich nicht festgelegt:** Konkrete Geld- und XP-Spannen, Typfaktoren, Teilstufenanteile und Gegenstandsränge, Kaufkraft, spätere Klassenwirkung, detaillierte gewaltfreie Endbedingungen, endgültige Boardverteilung nach natürlicher Bewährung, frühere Boardgenerierung, Pflicht-L1-Frage, Altprofil-Stilllegung. Keine Beispielbeträge als Balancebeschluss. Kein Produktmerge, Providerbudget, Installations- oder Implementierungsauftrag.

**Spätere Abnahme:** Forschungsbericht §18 ergänzen um negative Gegenproben für Vorwissen/fehlende Identifikation, nur Ankunft statt Erkenntnis, Anker ohne Sichtbarkeit, unveränderte Zielidentität, gültige Übergabe statt bloßem Besitz, Fristüberschreitung mitten im Mehrschrittzug, Alpha außerhalb der anrechenbaren Alters-/Levelspanne und Abbruch im selben Zug, unabhängige nicht exklusive Aufträge ohne Doppel-XP, Teilabschluss ohne Beförderung, neutrale Taten ohne Änderung von classQuality(), echte Party-Mitwirkung statt Rollensperre. Revisions- und Reload-Sicherheit in einer neuen Kampagne desselben Builds, reguläre Node-Suite, gezielte Host-Smokes und unabhängiger Diffreview. Natürliche Einführung gebundener Identitäten und tatsächliche Kosten bleiben gesonderte spätere Spielbeobachtung.
