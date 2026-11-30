# Forschung D · Beleg 05 · Beispielabenteuer zur Machbarkeitsprüfung

Diese Beispiele prüfen, ob die vorgeschlagenen Zielbausteine reichen. Sie sind **keine** vorgefertigten Kampagneninhalte. Namen, Orte und Zahlen sind frei erfunden. Beträge und XP sind Platzhalter; die Balance gehört zu Forschung E.

**Bausteine** (Spezifikation im Bericht, §8):

| Baustein | Bedeutung |
|---|---|
| `DEFEAT` | Populationsjagd (vorhanden) |
| `DEFEAT_ONE` | Einzelziel |
| `CLEAR` | Ebenenräumung (vorhanden) |
| `REACH` | Ort erreicht |
| `FIND` | Person lebend angetroffen |
| `BRING` | Person lebend mit Alaric am Zielort |
| `RECOVER` | genau dieser Gegenstand bei Alaric |
| `HANDOVER` | genau dieser Gegenstand bei genau dieser Person |
| `GUARD` | Geschützte leben, Alaric ist beim Fristablauf am Ort |
| `LEARN` | Alaric kennt eine verankerte geheime Tatsache |

Jedes Beispiel nennt, welche Prototypszenarien seine Mechanik prüfen (S1–S9, [Ausgabe](prototyp/ausgabe.txt)).

---

## B1 · Was liegt im Kalkstollen? (Erkundung/Aufklärung · F · Phase 1)

- **Ausgangslage:** Seit einem Erdrutsch meiden die Köhler von Glassmere den alten Kalkstollen. Der Steinbruchmeister will wissen, ob es sich lohnt, ihn wieder zu öffnen.
- **Bei Veröffentlichung gebunden:** Ort `…kalkstollen` mit `known: reported`, Quelle Gilde. Das ist dasselbe Muster wie ein Jagdort heute (`guild.js:1271–1285`). Am Ort liegt keine vorbestimmte Antwort.
- **Ziele:**
  - `o1 REACH kalkstollen`, voll.
  - Keine Teilstufe.
- **Entscheidungen des Spielers:**
  - Allein oder mit Party gehen.
  - Bei Nacht oder am Tag gehen.
  - Nur bis zum Eingang oder hinein. Der Eingang ist ein eigener Ort, „Tor ist nicht innen“. Erreicht ist erst der Stollen selbst.
  - Bei Gefahr umkehren.
- **Engine-Fakten:**
  - Ankunft über den bestehenden Bewegungsnachweis.
  - Das Einrasten von `o1` erfolgt am Ende der Weltanwendung, an derselben Stelle wie heute `slipMarks`.
  - Befunde vor Ort bucht der Extractor wie bisher als `fact`, `feature`, `creature.new`.
- **Lösungswege:** Hingehen, umsehen und zurückkehren. Ob dort Gefahr liegt (PULSE, Population, Hindernis), entscheidet die Welt.
- **Abschluss:**
  - `quest.turn_in` an einer Halle; `contractReady` liest `o1`.
  - Die Abgabe ist zugleich der Bericht: Die anwesende Schreibkraft erwirbt das Wissen über vorhandenes `knowledge.gained` mit der Quelle `told:pc`. Es gibt keinen Beweisgegenstand.
- **Erzählfolgen:**
  - Der Stollen ist eingestürzt und leer: Die Gilde zahlt, die Welt bleibt ruhig.
  - Eine Gefahr zeigt sich: Möglich ist ein späterer Jagd- oder Räumungsauftrag als kausaler Folgeauftrag (§10 des Berichts).
- **Belohnung:**
  - Gildenlohn und Quest-XP nach vorhandener Formel.
  - Der Ort bleibt als besuchter Ort bekannt.
  - Wissen als echter Gewinn.
- **Fehlschlag, Abbruch, Revision:**
  - Alaric kommt nicht an: kein READY. Abbruch nach den Regeln von heute.
  - Ein Swipe der Ankunftsantwort verwirft das eingerastete Ziel mit (Prototyp S5).
- **Prüfung:** S3, S5.

## B2 · Die verschwundene Landvermesserin (Suche/Rettung · F oben bis E · Phase 1/2)

- **Ausgangslage:** Ilsa Fenn, Vermesserin der Krone, ist seit drei Tagen von den alten Tagebauen nicht zurück. Ihr Kollege hat die Gilde beauftragt.
- **Bei Veröffentlichung gebunden:**
  - Ort `…alte_tagebaue` (`reported`).
  - Person `npc.ilsa_fenn`, lebend, `at` dort, für Alaric nicht anwesend.
  - Was ihr geschehen ist, legt der Vertrag **nicht** fest.
- **Ziele:**
  - `o1 FIND ilsa`.
  - `o2 BRING ilsa → Glassmere`.
  - Voll: `o2`. Teilstufe „gefunden“: `o1`. Beispiel: 40 % Lohn, Wert offen (E).
- **Entscheidungen:**
  - Selbst suchen oder vor Ort Hinweise sammeln (Hirten, Spuren).
  - Ilsa verletzt tragen oder zuerst versorgen.
  - Sie gegen ihren Willen überreden.
  - Allein zurückkehren.
- **NPC-Autonomie:**
  - Ilsa kann bleiben wollen, etwa weil sie eine Entdeckung bewacht.
  - Der Baustein liest nur, ob sie mit Alaric am Zielort ankommt. Mitkommen ist ihre Entscheidung, gebucht über Party, Einladung oder Mitreise mit `with` (vorhanden seit .220/.245).
- **Engine-Fakten:**
  - `scene.entered npc.ilsa_fenn`: Der Extractor nennt die verankerte ID, weil der Katalog sie am Ort als erwartbar führt.
  - Status-Fakten, Ankunft mit Begleitern.
- **Lösungswege:**
  - Kampf: Ein Raubtier hält sie fest.
  - Heimlichkeit: Banditen haben sie, Alaric holt sie nachts heraus.
  - Verhandlung: Sie wird gegen Lösegeld freigelassen. Das Geld fließt über die bestehenden Zahlungsregeln.
  - Erkundung: Sie ist in einen Schacht gestürzt; Seil und Suche.
- **Abschluss:**
  - Voll bei `o2`.
  - Will Ilsa nicht mitkommen, bleibt der Vertrag offen. Gibt Alaric ihn an der Theke auf, zahlt die Gilde die erreichte Teilstufe (Prototyp S2-B).
- **Fehlschlag:**
  - Ilsa stirbt, bevor sie gefunden wird: `o1` und `o2` sind unmöglich. Der Vertrag ist gescheitert; es gibt keine Zahlung und keinen Rangabzug.
  - Ilsa stirbt nach dem Fund: Die Teilstufe bleibt erhalten (Prototyp S2-C).
- **Erzählfolgen:**
  - Die Krone erinnert sich an Alaric. Das ist eine Erinnerung oder ein `attitude`-Wert, keine Rufmechanik.
  - Ilsas Entdeckung kann ein gemeldeter Ort werden.
- **Belohnung:** Lohn, Quest-XP, Kontakt zu Ilsa als echte Person mit Erinnerung, Tatenbuch „Rettung“ (Phase 2).
- **Revision:** Ein verworfener Rückweg entfernt das eingerastete `o2` (S5).
- **Prüfung:** S2 A–D, S5.

## B3 · Das Siegel der Vermesser (Bergung · F · Phase 1)

- **Ausgangslage:** Das Amtssiegel der Vermessung liegt in der eingestürzten Hütte am Tagebau. Ohne Siegel sind die Grenzsteine ungültig.
- **Bei Veröffentlichung gebunden:**
  - Gegenstand `obj.quest.siegel`, Halter `{loc: …huette}`, `for_quests: [q]`.
  - Ort `reported`.
- **Ziel:** `o1 RECOVER obj.quest.siegel`. Es wird bei der Abgabe gelesen und **nicht** eingerastet, weil Besitz sich ändern kann.
- **Entscheidungen:**
  - Das Siegel holen und abgeben.
  - Es behalten oder einem Rivalen verkaufen. Das bleibt Spielerhoheit, der Vertrag ist dann nicht erfüllbar.
- **Engine-Fakten:**
  - Aufnahme über den vorhandenen TAKE- und `object.move`-Weg.
  - Identität über die Objekt-ID statt über den Namen. Ein gleichnamiges Siegel vom Markt zählt nicht (S6).
- **Abschluss:**
  - Bei der Abgabe übernimmt die Gilde das Siegel, sichtbar angekündigt in der ACCEPTS-Zeile.
  - Das entspricht dem heutigen Warenpfad (`consume` an der Halle); es gibt keine stille Eigentumsübertragung.
- **Fehlschlag:** Das Siegel wird vernichtet: Der Vertrag ist gescheitert (S6).
- **Belohnung:** Lohn und XP; denkbar ist eine Empfehlung als Kontakt.
- **Prüfung:** S6.

## B4 · Arzneikiste für die Furtwache (Lieferung · E · Phase 2, Wiederaufnahme als Baustein)

- **Ausgangslage:** Die Wache an der Ostfurt hat Fieber. Der Apotheker gibt eine versiegelte Kiste mit.
- **Bei Veröffentlichung oder Annahme gebunden:**
  - Bei der Annahme gibt die Gilde die Fracht als eigenes Objekt aus (`obj.quest.kiste`, Halter Alaric, Provenienz).
  - Empfängerin ist **die Person** `npc.hauptfrau_rell`. Gebunden wird ihre Entitäts-ID, kein Name und keine Rolle. Ist sie unbekannt, wird sie bei der Veröffentlichung an der Furtwache verankert.
  - Ort `…furtwache` (`reported`).
- **Ziel:** `o1 HANDOVER kiste → npc.hauptfrau_rell`. Gebucht wird die vorhandene `quest.delivered`-Quittung. Sie entsteht nur aus Alarics eigenem GIVE, nie aus einem Extractor-`object.move`.
- **Entscheidungen:**
  - Die Route wählen.
  - Bei Überfall: die Kiste verteidigen, verstecken oder aufgeben.
  - Die Kiste öffnen und Arznei selbst nutzen. Das ist Spielerhoheit; die Fracht ist dann verbraucht und der Vertrag gescheitert.
- **Was die Wiederaufnahme heute leichter macht:**
  - Ortsidentität .190/.264.
  - Provenienz.
  - Bindung von Partyarbeit.
  - Fallenhalt D9.
  - Übergabe nur durch eigenen Befehl.
- **Was bleibt:**
  - Die verankerte Empfängerin muss vom Erzähler als **diese** Person eingeführt werden. Dafür braucht es einen Katalogeintrag „erwartbar hier“ und `enter` mit ID.
  - Ist sie tot oder abwesend: offene Lieferung, bei Tod unmöglich.
- **Fehlschlag:** Fracht verloren, vernichtet oder verkauft, oder die Empfängerin ist tot: gescheitert, keine Zahlung. Eine Pfandregel ist bewusst **nicht** vorgeschlagen (Nutzerentscheidung).
- **Prüfung:** Die Übergabeidentität entspricht S4 (Objektschlüssel). Die Quittungslogik ist im Produkt bereits getestet (`patch10b_board_delivery`).

## B5 · Die Pilgerin über den Pass (Eskorte · E · Phase 2)

- **Ausgangslage:** Schwester Maren will zum Kloster jenseits des Passes und bezahlt die Gilde für Geleit.
- **Bindung:** Person `npc.maren` als Auftraggeberin am Hallenort, Ziel `…kloster`.
- **Ziel:** `o1 BRING maren → kloster`. Das ist derselbe Baustein wie die Rettung in B2. **Eskorte ist Rettung ohne Suche.**
- **NPC-Autonomie:**
  - Maren kann umkehren wollen oder unterwegs bleiben; dann ist der Vertrag offen oder aufgegeben.
  - Sie ist kein Kampfpartner. Sie erhält **keinen** Anteil am Gildenlohn, weil sie die Auftraggeberin ist (Regel I11 im Bericht).
- **Engine-Fakten:**
  - Gemeinsamer Aufbruch über Einladung oder Folgemodus.
  - Ankunft mit `with`.
  - PULSE auf dem Weg nach bestehenden Regeln.
- **Abschluss:** Maren kommt lebend mit Alaric am Kloster an: eingerastet; Abgabe an einer Halle.
- **Fehlschlag:** Maren stirbt unterwegs: gescheitert, ohne Rang- oder Geldstrafe.
- **Prüfung:** S2 (Baustein `BRING`).

## B6 · Greymane (Einzelziel neben Rudeljagd · E · Phase 2)

- **Ausgangslage:** Ein Wolfsrudel reißt Schafe. Ein Bauer zahlt für zwei Wölfe; der Vogt setzt zusätzlich einen Preis auf den Leitwolf Greymane aus.
- **Bindung:** Population `…wolfsbau` (vorhanden) und das Individuum `mon.greymane`. Bei der Veröffentlichung wird es als außergewöhnliches E-Individuum der Population verankert, vergleichbar mit `individual_rank` heute.
- **Ziele:**
  - Vertrag A: `DEFEAT population qty 2`.
  - Vertrag B: `DEFEAT_ONE greymane`.
  - Beide Verträge sind gleichzeitig annehmbar, weil sich ihre Zielschlüssel unterscheiden.
- **Regel „spezifisch vor allgemein“ (Katalog 7e):**
  - Ein Kill gehört zum Einzelvertrag, wenn dieser zum Todeszeitpunkt aktiv war, und zählt dann nicht zur Rudeljagd.
  - Ein späterer Abbruch verteilt nichts neu.
  - Es gibt keine Verbrauchsbuchhaltung, entschieden wird allein nach Annahme- und Todeszug (S9).
- **Belohnung:** zwei getrennte Auftraggeber und Löhne, Tatenbuch „Leitwolf erlegt“.
- **Prüfung:** S9.

## B7 · Die Mühle bis zum Morgengrauen (Schutz · E · Phase 3)

- **Ausgangslage:** Wegelagerer haben dem Müller gedroht, die Mühle in der Neumondnacht anzuzünden.
- **Bindung:** Person `npc.mueller`, Ort `…muehle`, Frist Sonnenaufgang. Die Frist wird bei der Veröffentlichung fest gebucht.
- **Ziel:** `o1 GUARD [mueller] @ muehle bis Frist`. Erfüllt nur in dem Zug, in dem die Frist überschritten wird und Alaric dort ist.
- **Befund aus dem Prototyp:** Eine naive Zustandsprüfung („Uhr nach Frist und Alaric am Ort“) würde eine späte Rückkehr gutschreiben. Nötig ist der Zugkontext: Uhr zu Zugbeginn und danach (S7).
- **Abhängigkeit:**
  - Ob tatsächlich jemand angreift, ist eine Weltfrage, PULSE/Forschung B.
  - Ein Schutzauftrag ohne Ereignis ist realistisch, aber spielerisch schwach.
  - Vorschlag für B: An die Frist gebundene bekannte Bedrohung (Population oder Gruppe) als PULSE-Gefahrenfenster in dieser Nacht.
- **Lösungswege:**
  - Kampf.
  - Vorkehrungen ohne eigene Mechanik, also Erzählung.
  - Den Müller in Sicherheit bringen. Das wäre eine Alternative `BRING mueller → Stadt`, wenn der Auftraggeber sie zulässt.
- **Fehlschlag:** Der Müller stirbt: gescheitert. Alaric verlässt die Mühle vor der Frist: verfallen (S7).
- **Prüfung:** S7.

## B8 · Zoll an der Furt (Konflikt ohne zwingendes Töten · E · Phase 3, Nutzerentscheidung)

- **Ausgangslage:** Bewaffnete Deserteure erheben an der Furt einen „Zoll“. Die Händlergilde will die Furt wieder frei haben.
- **Bindung:** Gruppe `…deserteure` mit Anführer `npc.korrin` (verankert), Ort `…furt`.
- **Ziele (Alternativen, je eine genügt):**
  - `A: DEFEAT_ONE korrin`.
  - `B: alle Mitglieder der Gruppe tot, geflohen (Engine) oder kapituliert (Engine)`.
- **Konflikt mit dem Kanon:** Alternative B setzt eine Änderung der .214-Regel für **diese** Vertragsart voraus. Bisher gilt: kein Questabschluss durch friedliches Ausscheiden. Das ist eine Nutzerentscheidung (N6).
- **Lösungswege:**
  - Kampf.
  - Einschüchterung bis zur Kapitulation.
  - Verhandlung, wenn Korrin abzieht. Das ist eine NPC-Entscheidung; gebucht wird sie über das Fluchtereignis aus dem Kampf oder einen Rückzug als `leave`.
- **Risiko:** Ein „Abzug“ außerhalb eines Kampfes ist heute nur eine erzählte Bewegung (`leave`). Ohne engine-eigenes Kriterium ist B nur mit Kampfbeteiligung prüfbar.
- **Prüfung:** Für die Gruppenvariante gibt es noch keinen Prototyp. Die Fluchtzählung existiert in `defeatTally` für Altverträge.

## B9 · Wer vergiftet den Brunnen? (Ermittlung · E · Phase 3)

- **Ausgangslage:** In Ashbridge erkranken Leute am Marktbrunnen.
- **Bindung bei der Veröffentlichung:**
  - Eine **geheime** Tatsache `f.secret.brunnen` (Sichtbarkeit `secret`, vorhanden), etwa „der Gerber Holm entsorgt Lauge im Zulauf“.
  - Täter ist eine **vorhandene** Person der Siedlung.
  - Die Wahrheit liegt fest, ihr Weg ins Spiel nicht.
- **Ziel:**
  - `o1 LEARN f.secret.brunnen`, Haltung `knows`.
  - Erfüllt nur, wenn Alaric die verankerte Tatsache aus eigener Anschauung oder durch glaubhafte Auskunft kennt.
  - Ein Gerücht als `claim` genügt nicht (S3).
- **Gestaltung:** Der Erzähler erhält die Drei-Hinweis-Regel als Leitlinie (Alexandrian). Die Engine prüft nur das Wissen, nicht die Hinweise.
- **Abschluss:** Die Abgabe ist der Bericht an die Gilde. Was mit Holm geschieht, entscheidet die Welt: Vogt, Holm selbst, Alaric.
- **Risiken:**
  - Der Erzähler muss Hinweise zu einer ihm bekannten geheimen Wahrheit legen, ohne sie zu früh preiszugeben.
  - Die Zuordnung `learn` zur exakten Fakt-ID ist bisher nur für vorhandene Fakten erprobt (`delta.js:580–612`).
- **Prüfung:** S3 prüft Wissen statt Gerücht, S8 die eigene Erkenntnis ohne Abgabe.

## B10 · Bren und die Hütte am Kapellenweg (organisch, Stufen 1 → 4)

Nach dem tatsächlichen Fall aus User11 (Beleg 03, Zeile 33).

| Stufe | Was geschieht | Was gebucht wird |
|---|---|---|
| 1 · Erzählanlass | PULSE-Begegnung: Bren mit Hund am Weg bittet um Hilfe für seine Familie | `person.new`, `thread {kind: request, who: [bren]}`; **kein** Questdatensatz |
| 2 · Absprache | Alaric sagt zu; Bren verspricht, ihm den Weg zur Kapelle zu zeigen | `thread {kind: promise, who: [pc, bren]}`, später `resolved`. Geld nur über `coin.gift`. Keine Engineprüfung der Hilfe. |
| 3 · Persönliches Vorhaben (optional, N5) | Alaric beschließt ausdrücklich: „Ich will herausfinden, wer die Hütte überfallen hat.“ | Planner-Befehl mit Spielerzitat; `LEARN` oder `FIND` auf **vorhandene** IDs; kein Lohn; Tatenbuch bei Erfolg. Niemals vom NPC oder Erzähler angelegt. |
| 4 · Gildenauftrag (Folgeauftrag) | Bren meldet den Überfall in der Halle (belegt als Fakt oder Thread mit Ort). Das nächste Board kann daraus einen Vertrag machen. | Der Board-Generator erhält „örtliche Anliegen“ mit IDs; der Vertrag bindet die vorhandene Hütte und vorhandene Personen. |

Die Gilde sieht nur, was ihr belegt gemeldet wurde, nicht jeden Thread. Ein ignorierter Anlass bleibt ein Thread und verblasst nach den bestehenden Regeln oder bleibt offen. Es gibt keinen Fehlschlag und keine Strafe.
