# Der Pegel von Spill House

| Halle | Ort | Stufe · Typ | Lohn | Am Brett | Seltenheit |
|---|---|---|---|---|---|
| Glassmere | Singing Banks (Gefahr 3): Spill House („Blaue Mäntel am Pegel“), False Moon („Schleime in Spiegelpfützen“), Singing Lip unter dem Singing Seam | L5 · standard | Ursache abgestellt 150 G · Begründete Antwort mit Beleg 110 G · 750 XP | 5 Tage | gewöhnlich (Folge von „Kristallbrut“, Weg „ausgedünnt“) |

**Aushang.** *Der Pegel am Spill House steht eine Elle unter dem Sommerstrich, und den Fischern der Singing Banks fehlt das
Wasser. Die Akademie spricht von Schleimen in den Spiegelpfützen, die Fischer von Studenten, die nachts graben. Seit am
Moult Shelf wieder geschürft wird, hat jeder einen Verdacht. Die Gilde will eine begründete Antwort, keinen Verdacht.
— Anfragen aus den Hügeln, Halle von Glassmere*

## Worum es geht

Die Akademie vergibt Schürftage nach Quellhöhe, also nach dem Pegel am Spill House. Fällt der Pegel, verschiebt sich, wer
wo graben darf, und den Fischern fehlt das Wasser. Warum er fällt, entscheidet die **Fassung** dieser Kampagne, gezogen beim
Aushang:

- **Grabung:** Studenten der Blue Academy graben nachts einen Abzugsgraben vom Ufer zum Singing Seam, dem gesperrten
  Akademie-Aufschluss. Das Wasser läuft in den Fels.
- **Brut:** Eine Schleimbrut verstopft bei False Moon den Zulauf; aus den Quellen kommt kaum noch etwas im See an.
- **Pegel:** Odo Fenn, der Pegelwart der Blauen Mäntel, öffnet nachts den Überlauf und versetzt die Latte, damit eine
  Kristallbank am Ufer trockenfällt, auf die ein Linsenhändler wartet.

Es gibt kein Menü „Ursache: Grabung, Brut oder Pegel“. Die Wahrheit zeigt sich an den drei Orten als Bühnenbefund, und
bezahlt wird nur, was Alaric am wahren Ort findet und tut.

## So spielt es sich (Fassung „Grabung“)

1. Alaric nimmt den Aushang an. Auf der Karte stehen drei Orte: Spill House, False Moon, Singing Lip.
2. **Spill House.** Die Engine bringt den Pegelwart auf die Bühne. Befund: Die Nullmarke ist sauber, das Wasser „geht
   nachts, und zwar auf der Seite zum Singing Seam hin“.
3. **False Moon.** Befund: Die Spiegelpfützen haben verkrustete Ränder, der Zulauf ist frei. Die Schleime sind es nicht.
4. **Singing Lip.** Befund: ein frischer, abgestützter Graben zum Singing Seam. Daneben schläft Lio Marsh, Studentin der
   Blue Academy, mit einem Schürfbrief, der das Siegel des Blue Rod in Spillwell trägt, aber falsch ist. Jetzt erscheinen
   auf der Karte die beiden Wege.
5. „Komm mit, du erklärst das dem Proktor.“ → Lio folgt (Engine-Entscheid, nur am Singing Lip, wo sie steht). Sie reist im
   Gefolge mit; Ankunft an der Blue Academy mit ihr.
6. Abgabe in Glassmere: „Ursache abgestellt“, 150 G und 750 XP.

In der Fassung **Brut** steht am wahren Ort (False Moon) die Brutmutter der Spiegelpfützen (Schleim, L6) im Zulauf. In der
Fassung **Pegel** zeigt das Spill House frische Kerben unter der Nullmarke, und aus Fenns Manteltasche ragt ein zweites
Pegelbuch; am Singing Lip wartet ein Linsenhändler über der Kristallbank.

## Andere Lösungen

- **Begründete Antwort mit Beleg (110 G):** nur das Beweisstück an den Schalter bringen: den gefälschten Schürfbrief, einen
  Ballen Brutgallert aus dem Zulauf oder das zweite Pegelbuch. Schneller, aber die Ursache bleibt.
- **Ursache abgestellt (150 G):** die Studentin oder den Pegelwart vor den Proktor der Blue Academy bringen, oder die
  Brutmutter vertreiben oder erlegen. Nur in der Fassung „Brut“ braucht es einen Kampf.
- **Gezielt suchen:** Wer ahnt, wo es liegt, darf direkt zum wahren Ort. Die anderen Orte zahlen nichts, sie helfen nur.

## Wenn etwas schiefgeht

| Fall | Antwort der Engine |
|---|---|
| Der Erzähler „löst den Fall“: „Kein Zweifel, es waren die Studenten!“ | Behauptung ohne Mechanik. Befunde gibt es nur als Bühnenzeilen. |
| Alaric bringt den falschen Verdächtigen vor den Proktor (in „Grabung“ den Pegelwart, im Spill House mitgenommen) | Zahlt nichts, ohne Strafe; der Weg bleibt offen. |
| Erzählte Studentin (eigene ID) wird zur Akademie gebracht | Bindet nicht; eine `q.`-ID in der Antwortphase wird als `reservierte_identitaet` abgelehnt. |
| Lio folgt, der Erzähler „bringt sie zum Proktor“ und Alaric zurück zur Halle | Eine erzählte Reise ist nur Anzeige (Kern v2.2 R18): Sie nimmt niemanden mit und bewegt Alaric nicht. Kein Gang vor den Proktor, keine Halle (`keine_halle`). Erst die Reise als Befehl zählt. |
| Der Erzähler lässt Alaric bei False Moon ankommen | Kein Fundort (R18): kein Befund, kein Brutgallert. |
| Lio am Singing Lip gesehen, von der Akademie aus „mitgenommen“; Schürfbrief oder Brutgallert aus der Ferne „genommen“; die Brutmutter von woanders „vertrieben“ | Abgelehnt (`nicht_vor_ort`, R19/R20): Personen, Wesen und Dinge stehen am Ort ihres Auftritts. Mitnehmen, Nehmen und Kämpfen nur dort. Wer im Gefolge ist, reist mit. |
| Swipe, Reload | Befunde und Personen bleiben. |
| Edit der Reise vor dem Befund | Der Auftritt verschwindet; die Fassung bleibt dieselbe, beim Wiederkommen erscheinen dieselben IDs. |
| Fremde vertreiben die Brutmutter | „Ursache abgestellt“ ist unmöglich, der Beleg zahlt noch. Ein späterer eigener Angriff auf die Vertriebene wird abgelehnt (`schon_beendet`). |
| Alaric vertreibt die Brutmutter und erlegt sie später doch | **Offen im Kern** (siehe unten): „Ursache abgestellt“ wird unmöglich, der Beleg zahlt noch. |
| Beleg verloren und Abhilfe unmöglich | Karte UNERFÜLLBAR, keine Zahlung. |
| Die Studentin stirbt | Proktorweg unmöglich („… ist tot“), der Schürfbrief zahlt noch. |
| Abgabe am Ufer, doppelte Abgabe | `keine_halle` bzw. genau eine Auszahlung. |
| Niemand nimmt den Aushang | Die Akademie setzt eine Kommission ein; die Fischer legen ihre Reusen weiter draußen aus. |

## Was es mechanisch braucht

ORT (drei Fundorte; Blue Academy mit Person; alles nur als Engine-Reise), SACHE (Beleg je Fassung), AUSGANG (Brutmutter,
nur Fassung „Brut“). Bühne je Ort und Fassung; nur der wahre Ort bringt Täter und Beleg, und zwar an diesen Ort (Engine-Ort,
Kern v2.2 R19): Mitnehmen, Nehmen und Kämpfen gehen nur dort, das Gefolge reist mit. Lio und der Pegelwart sind Zeugen, keine
Gegner; ihren Beleg geben sie heraus (R20 prüft nur lebende Gegner). Gleiche Wegnamen und Löhne in jeder Fassung, damit die
Karte die Wahrheit nicht verrät. Neu für die Produkt-Engine: Befundbuch aus Bühnenzeilen, Person vor eine Instanz bringen
(folgt als Engine-Entscheid), Fassungsziehung beim Aushang. Kanonfrage (ENT-212): Die Ermittlung selbst braucht keine
Person als Ziel, der Weg „Ursache abgestellt“ aber schon: In den Fassungen „Grabung“ und „Pegel“ wird eine überführte Person
(Lio Marsh, Odo Fenn) für eine konkrete Tat vor den Proktor gebracht, ohne Kampf. Das braucht die Öffnung für Personen als
Ziel und den Proktor als Instanz, die sie übernimmt.

**Offen im Kern:** Der Wortbruch nach eigenem Abzug (Kern v2.2 R22) trifft auch die Brutmutter. Vertreibt Alaric sie aus dem
Zulauf und erlegt sie später doch, gilt sie als „nach dem Abzug getötet“; der schon erfüllte Schritt „vertreiben oder erlegen“
wird rückwirkend unmöglich, es bleibt der Beleg (110 G). Ein Schleim gibt kein Wort. Der Kernbefund steht als todo-Test
„Wortbruch an Tieren“ in `start_glassmere.angriff`.

## Warum es Spaß macht

Drei Orte, drei Verdachte, und die Welt antwortet nur mit dem, was dort wirklich liegt. Man liest Spuren statt zu raten:
eine saubere Nullmarke, verkrustete Pfützen, ein frischer Graben. Am Ende steht keine Prüfungsfrage, sondern eine Wahl, die
sich nach Glassmere anfühlt: einen Beleg auf den Tisch legen oder eine junge Studentin vor ihren Proktor führen.
