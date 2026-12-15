# Die weitergereichte Last

| Halle | Ort | Stufe · Typ | Lohn | Am Brett | Seltenheit |
|---|---|---|---|---|---|
| Alderwatch | Grey Cross (Bell Vale) → Stilt Mill (Pippin Banks, Gefahr 2) → je nach Fassung Pippin, Wachsankauf Grey Scale | L4 · standard | Die Last geht weiter 100 G · Die Lade am Schalter 90 G · Die Lade, aber offen 50 G · 600 XP (Teil 300) | 4 Tage | gewöhnlich |

Eine Bergung (RECOVER) nach dem Bühnengesetz: Die Lade entsteht erst, wenn Alaric sie findet, und sie trägt von da an eine
feste ID. Bergungsaufträge sind im Produkt pausiert (ENT-442). Dieses Abenteuer zeigt, wie sie mit ENT-436 und ENT-440
zurückkommen können.

**Aushang.** *Die Grauen Brüder vom Dusk Bell haben eine versiegelte Lade nach dem Brauch des Grey Cross auf den Weg nach
Abbotshorn gegeben, von Pilger zu Pilger. Zwischen dem Grey Cross und Pippin ist sie verschwunden; ein Heckenkobold soll
sie dem letzten Träger vom Rücken gesungen haben. Bringt sie zurück, so wie sie ist: Das Siegel bleibt zu. Näheres weiß der
Wardein am Grey Cross. — Für die Grauen Brüder, Gilde von Alderwatch*

## Worum es geht

Am Grey Cross („Pilger geben die Last weiter“) gilt ein alter Brauch. Wer nach Abbotshorn pilgert, trägt ein Stück fremder
Last mit und gibt es an der nächsten Raststelle weiter. Dafür bekommt er einen Trägerpfennig. So schicken die Grauen Brüder
vom Dusk Bell jedes Jahr eine versiegelte Lade an die Wachszieher von Tallow Cloister. Was darin ist, geht nur die Brüder
etwas an. Deshalb muss das Siegel zu bleiben.

Der letzte Träger, ein Salzhändler aus Rookfair, kam ohne Lade am Grey Cross an. An der Stilt Mill habe ein Kobold so schön
gesungen, dass sie ihm von den Schultern rutschte. Der Kobold heißt **Nettelruf**, ein Heckenkobold aus Pippin Banks. Wo die
Lade jetzt ist, legt die **Fassung** fest:

- **Nettelruf:** Er sitzt an der Stilt Mill noch auf der Lade. Er tauscht, „was klingt, gegen was klingt“.
- **Grey Scale:** Er hat die Lade beim Wachsankauf Grey Scale in Pippin gegen einen Wachskuchen getauscht. Die
  Ankäuferin Tilde verlangt dreißig Gold oder einen glaubhaften Beweis, wem die Lade gehört.

Dann kommt die eigentliche Entscheidung. Wardein Merek will die Lade zurück an den Grey Cross, damit sie nach Brauch
weitergeht. Dafür zahlt er den Trägerpfennig. Er nimmt aber keine Last an, an der Blut klebt. Die Gilde nimmt die Lade auch
am Schalter an, dann holen die Brüder sie selbst ab.

## So spielt es sich

1. Alaric nimmt den Aushang an und geht zum Grey Cross. Die Engine bringt Wardein Merek auf die Bühne, dazu den Bericht des
   Salzhändlers. Auf der Karte erscheinen „Zur Stilt Mill“ und „Die Lade dem Wardein übergeben“.
2. An der Stilt Mill sitzt Nettelruf auf der Lade und trommelt auf das Messingschloss.
3. Der Spieler: „Ich habe auf dem Apple Ring einen Schellenkranz gekauft. Klingt der gut genug?“ Die Engine verbucht den
   Tausch: Der Schellenkranz geht an Nettelruf, die Lade an Alaric. Das Siegel ist heil.
4. Zurück am Grey Cross: „Hier ist sie, Merek. Sie soll weiter.“ Die Engine übergibt die Lade an den Wardein.
5. Abgabe in Alderwatch: 100 G, 600 XP. Nettelruf lebt und singt weiter an der Mühle.

## Andere Lösungen

- **Kampf:** Nettelruf ist ein Kobold auf dem Goblin-Anker und ergibt sich nicht. Alaric kann ihn vertreiben, dann bleibt
  der Grey Cross offen. Erschlägt er ihn, ist der Weg zum Grey Cross verbaut. Die Lade am Schalter zahlt dann 90 G.
- **Diebstahl:** Nettelruf schläft über seinem Lied ein, und Alaric zieht ihm die Lade weg. Die Engine verbucht eine
  Übergabe ohne Gegenleistung, und nichts ist verbaut.
- **Kauf (Fassung Grey Scale):** Alaric zahlt Tilde dreißig Gold oder überzeugt sie. Danach bringt er die Lade an den Grey Cross
  oder an den Schalter.
- **Am Schalter (90 G):** Alaric gibt die Lade direkt beim Gildenschreiber in Alderwatch ab. Er spart sich den Rückweg zum
  Kreuz und muss nicht ohne Blut auskommen.
- **Teilstufe (50 G):** Das Siegel ist gebrochen, weil Alaric doch nachsehen wollte. Damit sind beide Vollwege verbaut, und
  die offene Lade zahlt von selbst die Hälfte.

## Wenn etwas schiefgeht

| Fall | Antwort der Engine |
|---|---|
| Alaric kauft beim Red Nails eine ähnliche Lade | Bindet nicht (`nicht_bereit`). Nur `q.weitergereichte_last.lade` zählt. |
| Alaric verkauft die echte Lade beim Pear Weight und kauft sie zurück | Dieselbe ID bindet wieder (ENT-440). Bis dahin sagt die Karte „liegt bei haendler.alderwatch.pear-weight“. |
| Alaric legt die Lade beim Gildenschreiber auf den Tisch | Zählt als Übergabe am Schalter (ENT-436). Die Abgabe zahlt genau einmal. |
| Der Erzähler lässt das Siegel beim Sturz brechen | Wird als `nur_befehlsphase` abgelehnt. Nur eine Engine-Handlung bricht das Siegel. |
| Erzählte zweite Lade, erzählter Bruder von Nettelruf | Als `nur_befehlsphase` bzw. `reservierte_identitaet` abgelehnt. |
| Nettelruf erschlagen, die Lade trotzdem dem Wardein gegeben | Der Weg zum Kreuz bleibt verbaut, die Abgabe ist `nicht_bereit`. Gibt Merek die Lade zurück, zahlt der Schalter 90 G. |
| Alaric erschlägt Wardein Merek und „übergibt“ die Lade der Leiche | Abgelehnt (`empfaenger_tot`), die Lade bleibt in Alarics Hand. Tabu: Der Weg zum Kreuz ist verbaut. Gibt Alaric die Lade am Schalter ab, zahlt er 90 G. |
| Alaric übergibt die Lade und erschlägt Merek danach | Die Übergabe stand, das Tabu greift trotzdem; die Abgabe ist `nicht_bereit`. Nimmt Alaric die Lade vom Toten zurück, zahlt der Schalter 90 G. |
| Alaric hebt das Siegel ab, schaut hinein und drückt es wieder auf | Das Siegel gilt als gebrochen, sobald es einmal von der Lade war. Beide Vollwege sind verbaut, die Lade zahlt nur die Teilstufe (50 G). Die Lade samt Siegel zu tragen, zu verkaufen oder zu übergeben bricht es nicht. |
| Alaric geht zur Mühle, bevor er am Grey Cross war | Die Mühle ist verdeckt und leer, kein Kobold, keine Lade (`kein_engine_ding`). Erst nach dem Wardein sitzt Nettelruf dort. |
| Fremde erschlagen Nettelruf | Kein Tabu, denn nur Alarics Ausgang zählt. |
| Merek stirbt durch Fremde, bevor er die Lade hält | Der Weg zum Kreuz ist unmöglich („Empfänger tot“, R28), ein Geben an den Toten wird abgelehnt (`empfaenger_tot`). Kein Tabu; der Schalter zahlt 90 G. |
| Alaric gibt die Lade „an die Gilde“, solange Nettelruf sie hält, oder nimmt sie ihm vom Schalter aus ab | `nicht_in_der_hand` bzw. `nicht_vor_ort` (R20): An die Gilde geht nur, was Alaric in der Hand hat und in einer Halle abgibt; Nettelruf sitzt an der Mühle. |
| Alaric gibt Merek die Lade aus Alderwatch | `nicht_vor_ort` (R19): Merek steht am Grey Cross. |
| Der Erzähler stellt einen „Gildenschreiber“ mit der ID `gilde` auf, oder eine Figur mit Händler- oder Orts-ID | `reservierte_identitaet` (R21). Der Schalter bleibt der Schalter. |
| Alaric erschlägt Nettelruf, gibt den Auftrag auf und nimmt den neu ausgehängten wieder an | Das Blut bleibt an der Last: Ein Ziel-Tabu sieht den Weltzustand, auch vor der neuen Annahme (R29). Der Weg zum Kreuz ist verbaut, der Schalter zahlt 90 G. Ein Neuaushang über dem laufenden Vertrag wird abgelehnt (`schon_ausgehaengt`, R31). |
| Die Lade fällt an der Mühle in den Fluss | Endgültig verloren, der Vertrag ist UNERFÜLLBAR und hat keine Teilstufe. |
| Abgabe am Grey Cross | `keine_halle`. Gezahlt wird nur in Alderwatch. |
| Swipe nach dem Auftritt, Reload | Nettelruf hält die Lade weiter. Die Fassung wird nicht neu gewürfelt. |
| Edit der Reise vor der Mühle | Der Kobold und die Lade verschwinden. Beim nächsten Erreichen kommen sie mit denselben IDs zurück. |

## Was es mechanisch braucht

ORT (Grey Cross, Stilt Mill, Pippin), SACHE (Lade bei Alaric oder der Gilde, Lade an den Wardein, Siegel nie von der Lade
gelöst) und zwei TABU (Nettelruf oder Wardein Merek von Alaric getötet). Die Mühle ist verdeckt und zählt erst nach dem Grey
Cross. Der Prototyp-Kern (v2.2) zählt nur Engine-Ankünfte (R18), bindet Übergaben an den Ort von Geber und Empfänger (R19,
R20; Nettelruf ist Halter, kein Gegner, darum bleibt der Diebstahl erlaubt), macht die Übergabe an einen toten Wardein unmöglich
(R28) und lässt die Ziel-Tabus den Weltzustand sehen (R29).

Neu für die Produkt-Engine:
- Bergung als Bühnen-SACHE
- Händler als Halter eines Bühnendings
- Siegel als zweites Ding mit der Lade als Halter, das nur zählt, solange es nie abgenommen wurde
- Diebstahl und Tausch als Engine-Übergaben derselben ID
- Übergabe am Schalter (ENT-436), Rückkauf (ENT-440)

**Kanonfragen:**
- ENT-211/ENT-212: Gehören Heckenkobolde zum Kobold-Volk, und darf man mit ihnen verhandeln? Die Engine kennt Kobolde als
  Kreaturen ohne Kapitulation.
- ENT-442: Wann werden die Bergungsaufträge wieder aufgenommen?

**Hinweis zum Kauf:** Der Vertrag unterscheidet nicht, *wie* Alaric die Lade bekommt. Kauf, Tausch, Bitte und Diebstahl sind
alle eine Übergabe derselben ID; den Preis beim Grey Scale bucht der Handel, nicht der Vertrag. Eine Wahl mit Preis bräuchte
dieses Abenteuer nicht, denn keine Lösung hängt am bezahlten Betrag.

**Wortbruch (Entscheidung):** Kein Vollweg verlangt einen Ausgang; die Tabus treffen jede Tötung durch Alaric, ein Wortbruch
eingeschlossen (R22). Heckenkobolde kapitulieren im Engine ohnehin nicht (Kanonfrage oben).

**Offen im Kern:** Zwei Befunde, beide nur nach Aufgabe und Neuaushang desselben Auftrags erreichbar (Angriffstests, todo):
- Der Mühlen-Auftritt feuert nach der Neuannahme erneut und setzt die schon vorhandene Lade an ihren Bühnenhalter zurück, auch aus
  Alarics Hand (R27). Die Karte springt von BEREIT auf OFFEN; Alaric muss die Lade beim toten Kobold wieder aufheben.
- Vor der Annahme prüft der Kern SACHE nicht: Ein Neuaushang mit endgültig verlorener Lade hängt annehmbar aus und ist danach
  sofort UNERFÜLLBAR; mit gebrochenem Siegel fehlt am Aushang der Hinweis NUR TEILSTUFE (R29, R30).

## Warum es Spaß macht

Eine Kiste, die nicht geöffnet werden darf, ein Kobold, der Lieder gegen Schellen tauscht, und ein alter Brauch an einem
Wegkreuz. Alaric kann zuschlagen, stehlen, kaufen oder einfach gut zuhören, und jede Art kommt ans Ziel. Am Ende steht die
Frage, ob ihm der Brauch etwas wert ist: zurück zum Kreuz ohne Blut oder schnell zum Schalter. Und gleich daneben die
Versuchung, nur ein einziges Mal unter das Siegel zu schauen.
