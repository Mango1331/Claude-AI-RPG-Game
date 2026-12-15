# Weiden für die Laternenboote

| Halle | Ort | Stufe · Typ | Lohn | Am Brett | Seltenheit |
|---|---|---|---|---|---|
| Glassmere | Lantern Edge (Gefahr 1), Weidenwerder am Seeufer (organischer Ort) · Lantern Steps („Boote für die Ertrunkenen“) | L2 · standard (Start) | Ruten geliefert 65 G · Werder frei 50 G · Nur die Ruten 25 G · 300 XP (Teil 150) | 5 Tage | gewöhnlich (Startbrett) |

**Aushang.** *Am Weidenwerder vor Lantern Edge schneiden die Bootsbauer der Lantern Steps die Ruten für die Laternenboote,
die nach dem Vollmond für die Ertrunkenen auf den See gehen. Zwei Dornläufer haben sich in den geschnittenen Weiden
eingegraben und lassen niemanden an die Garben. Die Lantern Steps zahlen für einen freien Werder, und mehr, wenn jemand
gleich ein Bündel Ruten mitbringt. — Wenna Callow, Bootsbauerin, Lantern Steps, Glassmere*

## Worum es geht

In Glassmere setzt man in der Nacht nach dem Vollmond Laternen auf das Wasser, für die, die der See genommen hat. Die
kleinen Boote dafür flechten die Bootsbauer der Lantern Steps aus Weidenruten vom Werder vor der Stadt. Dort haben sich zwei
**Dornläufer** eingegraben, die 3C-Familie von Lantern Edge (Anker arthropod): eine ausgewachsene Dornläuferin (L2) und ein
Junges (L1). Das ist der **Startauftrag** von Glassmere: zwei Gegner, skaliert höchstens 28,8 HP und 9,8 ATK, nur Nahkampf.
Keine Fassungen.

## So spielt es sich

1. Erstes Brett in Glassmere. Alaric nimmt den Aushang an und geht am Seeufer entlang hinaus zum Weidenwerder.
2. Am Weidenwerder bringt die Engine die beiden Dornläufer und ein schon gebundenes Bündel Ruten auf die Bühne. Die größere
   zischt, sobald jemand eine Garbe anfasst. Auf der Karte erscheinen die Ziele.
3. Alaric kämpft; die Engine löst den Kampf. Das Junge flieht ins Schilf, das zählt wie ein Sieg.
4. „Ich nehme das Bündel mit.“ → Alaric trägt die Ruten zurück in die Stadt und legt sie bei den Lantern Steps ab.
5. Abgabe in der Halle: „Werder frei, Ruten geliefert“, 65 G und 300 XP.

## Andere Lösungen

- **Werder frei (50 G):** nur die beiden Dornläufer vertreiben oder erlegen; die Bootsbauer holen die Ruten selbst.
- **Vertreiben statt töten:** Fackel, Lärm, Rauch; jede Flucht, die die Engine bucht, zählt.
- **Nur die Ruten (Teilstufe, 25 G):** das Bündel leise holen, ohne die Dornläufer anzurühren, und ausdrücklich als Teil
  abgeben. Erschlagen Fischer die Dornläuferin, sind die Vollwege verbaut, und die Ruten zahlen ohne Nachfrage.

## Wenn etwas schiefgeht

| Fall | Antwort der Engine |
|---|---|
| „Alaric verjagt beide mit einer Fackel“ (nur erzählt) | Behauptung ohne Mechanik; ein Ausgang aus der Antwortphase wird abgelehnt (`nur_befehlsphase`). |
| Der Erzähler lässt Alaric zum Werder gehen (erzählte Reise, auch wenn die Antwort stehen bleibt) | Zählt nicht (Kern v2.2 R18): Die Reise steht nur zur Anzeige im Protokoll, Alaric bleibt in Glassmere, es gibt keinen Auftritt. Kampfbefehle gegen die Dornläufer gehen ins Leere (`kein_engine_wesen`). Erst die Reise als Befehl bringt sie auf die Bühne. |
| Der Erzähler erfindet einen dritten Dornläufer, Alaric erschlägt ihn | Zählt nicht; nur die beiden Bühnenwesen binden. |
| Der Erzähler macht die Lantern Steps oder „die Gilde“ zu einer Figur, die die Ruten nimmt | Abgelehnt (`reservierte_identitaet`, R21): Orts-, Hallen- und Halter-IDs sind keine Figuren. Das Bündel an die Steps bleibt ein Ablegen am Ort, nur dort und aus der Hand. |
| Ruten vom Markt an die Lantern Steps | Binden nicht; nur das Bündel vom Werder zählt. |
| Fischer erschlagen die Dornläuferin | Vollwege unmöglich („von anderen bezwungen“). Die Karte zeigt NUR TEILSTUFE, solange das Bündel noch am Ufer liegt; mit den Ruten TEILSTUFE (25 G ohne Nachfrage). Erst wenn auch das Bündel verloren ist, UNERFÜLLBAR. |
| Die Dornläuferin stirbt ohne Kampf (Engine-Ereignis „stirbt“, etwa durch Fischer) | Wie oben: getötet von anderen, Vollwege unmöglich, Karte NUR TEILSTUFE (R22). Stirbt sie durch Alaric, zählt es als seine Tat. Jeder weitere Kampfbefehl gegen sie: `schon_tot`. |
| Die Dornläufer am Werder gesehen, dann aus Glassmere „erschlagen“ | Abgelehnt (`nicht_vor_ort`, R19): Bühnenwesen stehen am Ort ihres Auftritts. |
| Das Bündel aus der Ferne „aufgehoben“ | Abgelehnt (`nicht_vor_ort`, R20): Was am Werder liegt, nimmt nur, wer dort steht. Ohne Bündel keine Teilstufe. |
| Das Bündel „an die Lantern Steps gegeben“, während Alaric noch am Werder steht | Abgelehnt: Ablegen an einem Ort geht nur vor Ort und aus der eigenen Hand (`nicht_vor_ort`, `nicht_in_der_hand`). Es bleibt „Werder frei“. |
| Das Junge flieht vor Alaric, kommt zurück und fällt durch ihn | **Offen im Kern** (siehe unten): Der Kern wertet das als Wortbruch, beide Vollwege werden unmöglich. |
| Swipe nach dem Auftritt („Der Werder ist leer“), Reload | Die Dornläufer bleiben. |
| Edit der Reise vor der Ankunft | Auftritt verschwindet; beim nächsten Erreichen dieselben IDs. |
| Abgabe am Werder, doppelte Abgabe | `keine_halle` bzw. genau eine Auszahlung. |
| Abgabe am Schalter einer anderen Gildenhalle (Blackgate) | Standard wie im Produkt: Jede Gildenhalle zahlt. Verlangt die Kampagne die aushängende Halle, lehnt Blackgate mit `falsche_halle` ab und Glassmere zahlt. Welche Regel gilt, ist eine offene Entscheidung. |
| Niemand nimmt den Aushang | Die Bootsbauer schneiden weiter draußen; die Boote werden kleiner, aber sie schwimmen. |

## Was es mechanisch braucht

ORT (Werder, nur als Engine-Reise), AUSGANG (zwei Einzelziele, getötet oder geflohen, als wirksamer Ausgang: auch ein Tod ohne
Kampf zählt mit seinem Urheber), SACHE (Bündel an die Lantern Steps, einen Stadtanker). Kern v2.2: Die Dornläufer und das Bündel
stehen am Werder (Engine-Ort); Kampf, Aufnehmen und Ablegen gehen nur vor Ort und aus der Hand. Startgarantie: höchstens zwei
Gegner, Stufe 1–4, skaliert HP ≤ 45 und ATK ≤ 15, Nahkampf; der Test rechnet das gegen `welt.monster` nach und prüft, dass der
Planer ein Glassmere-Startmodul als erstes Brett aushängt. Neu für die Produkt-Engine: Startvorlage aus Einzelankern statt
Population, Ablieferung an einem Stadtanker. Keine Kanonfrage.

**Offen im Kern:** Der Wortbruch nach eigenem Abzug (Kern v2.2 R22) trifft auch Tiere. Flieht das Junge vor Alaric ins Schilf und
fällt später doch durch ihn, gilt es als „nach dem Abzug getötet“; der schon erfüllte Schritt („vertreiben oder erlegen“) wird
rückwirkend unmöglich, beide Vollwege des Startauftrags sind verbaut, es bleibt die Teilstufe. Ein Dornläufer gibt kein Wort, und
`wortbruch: true` kann den Fall am Schritt nur verlangen, nicht zulassen. Festgehalten als todo-Test „Wortbruch an Tieren“
(`start_glassmere.angriff`).

## Warum es Spaß macht

Ein erster Auftrag, der nach Glassmere riecht: Schilf, Weiden und ein Brauch für die Ertrunkenen. Kurz, gut zu schaffen,
mit einem kleinen Extra für alle, die den Weg zurück zu den Booten gehen. Wer dann in der Laternennacht am Ufer steht, weiß,
woraus die Boote geflochten sind.
