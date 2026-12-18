# Auswertung im Adventure Simulation Lab

[Bericht](README.md) · [Produktentscheidung im Experiment](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/75747b71492bfbd195a2fca62bbd13ec470df666/avereth-engine/src/v4/pulse.js) · [Reisepfad des Labors](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/ba467ed47b737aa06d9a3db2dbd858ce295c1d4d/avereth-engine/tools/sim/travel/journey.mjs)

## Gemeinsamer Einstieg

Der Laborbranch hat sich während des Experiments weiterentwickelt. Geprüft wurde die Reiseschnittstelle bis `ba467ed47` einschließlich der getrennten Reisekennungen, Fristen und Kampfaufzeichnungen. Bis `82e40f87e` blieb der Reiseordner anschließend unverändert. Am Labor wurde nichts geschrieben. Es importiert bereits `roadPulse` aus seinem jeweiligen Produktstand. Derzeit wählt es für Gefahr anschließend selbst eine Gruppe über `dangerSituation` und die Annahme `road-foes`. Die neue Auswahl ist dort noch nicht aktiv.

Im Experiment liefert derselbe Aufruf die Gruppe direkt. Das Beispiel zeigt die Leseseite innerhalb von `journey` nach dessen Routenplanung.

```js
const d = roadPulse(adv.s, adv.c, {
    type: 'travel', seq: 0,
    leg: {seq: 1, go: {to: dest}, minute: adv.minute}
}, plan);
const decision = d?.encounter;
const foes = d?.kind === 'danger' ? decision?.group : null;
const minutes = d?.halt ? d.road.site.after : plan.minutes;
```

Der Aufruf ist eine Prognose. Wie bisher anschließend genau einmal über das Journal buchen. Ohne Kandidaten im Intervall ist der Rückgabewert leer. Bei Kandidaten ohne Öffnung gibt es Prüfungen und kein `encounter`. Für Orte und Pausen gilt der bisherige Pfad über die Befehlsauflösung. Das Auswahlmodul selbst öffnet kein Fenster.

## Daten des Ereignisses pulse.rolled

| Pfad in d | Bedeutung |
|---|---|
| `frame, phase, base, p, roll, misses_before, kind, open` | Primäre Prüfung mit unveränderter Wahrscheinlichkeitsrechnung. `region` bleibt der Zählerbereich wie outdoor. |
| `encounter.land` | Landesblatt vale, cael, dusk, ash, fang, nord oder sued. Bei fehlender belastbarer Zuordnung other. Das Grundprofil steht in `lands[land].culture`. |
| `encounter.family, variant, tone` | Stabiler Familienschlüssel, nullbasierter Variantenindex, friedlich / neutral / feindlich als peaceful / neutral / hostile. Ein neutraler blockierter Weg kann anhalten. |
| `encounter.terrain` | Nur bei einer Geländespur der Schlüssel zur örtlichen Textvariante. Für die geografische Schichtung sonst den Streckenabschnitt aus `roadSection(plan,after)` oder den tatsächlichen Ort lesen. |
| `encounter.group` | Optional. Bei lebender Fauna count, anchor, species, population und ggf. levels. Für eine Spur nur der Populationsbezug, die Art und ggf. das Zeichen. Bei Banditen npc und count. Keine individuellen IDs, keine erzeugten Kampfteilnehmer. |
| `encounter.group.anonymous` | Auf unbesuchten Abschnitten und Schätzwegen sind `anchor` und `count` verbindlich für Körperbau und Höchstzahl. Keine benannte Population oder Stufen. Die Welt prüft den Körperbau auch nach dem Neuladen. Der Erzähler erhält eine sichtbare Beschreibung. |
| `encounter.superior` | Optionaler Warnhinweis bei höherem Mindestrang einer gebundenen Population. Kein Kampfmodifikator. Die Gruppe steht vor diesem Vergleich fest. |
| `halt, passing, cue, interrupt` | Bestehende Entscheidung über Halt, Vorbeigehen, Hindernis und Rastabbruch. Die alte cue für freie Motive bleibt als Diagnose erhalten. Für die konkrete Situation gilt encounter, falls vorhanden. |
| `road.checks` | Unveränderte Paare [Minute ab Etappenstart, Grobart oder null]. Auch geschlossene Fenster zählen zum Nenner. |
| `road.encounters[after]` | Eine Familie je offenem Fenster. Die primäre Familie in d.encounter ist darin bereits enthalten. Keine doppelte Zählung. |
| `road.stages[]` | Bei gekoppelten Wegen jede Etappe mit seq, minutes, checks, encounters und ggf. booked. Die Minuten beginnen je Etappe neu. Ausschließlich die Etappen oder bei einem Einzelschritt die Wurzeldaten lesen. |
| `road.site, road.before` | Primärer Zeitpunkt und bis zu drei kurze frühere Eindrücke für den Erzähler. Kein vollständiges Journal. |

`auth.pulse` ist die eingeschränkte Sicht des Zugs. Sie trägt weder die gesamte Prognose noch die internen Stufenfenster. `s.pulse.recent` merkt sich bis zu vier wirklich verbuchte Öffnungen einschließlich family. Die eigentliche Begegnung, ein Kampf und dessen Ergebnis sind verschiedene Tatsachen. Eine Spur ist kein Kampfteilnehmer, eine Forderung kein Abzug und das heuristische Feld `pulse.outcome.narrated` kein Beweis einer ausgeführten Handlung.

## Spätere Auswertung

1. **Nenner festlegen.** Identischer Startzustand, Seed, Uhrzeit, Wissensstand, Strecke und Fortsetzungsentscheidung je Paar. Für Raten alle erreichten Prüfungen nach Land, Wegart und Tagesphase zählen. `roadSection` bestimmt bei geschlossenen Fenstern das Straßenland. Bei Schätzwegen liefert `roadEvidence(s,plan)(after).land` die gleiche grobe Zuordnung wie bei der Familienwahl. Fälle mit `other` getrennt ausweisen. Die Randzone von höchstens 45 Minuten ist eine Annahme und begründet keinen Ortsbesuch. Nie aus der Hauptbegegnung auf eine ganze Grenzreise schließen.
2. **Nur bezahlte Zeit zählen.** Pro Etappe die tatsächlich gebuchten Reiseminuten aus Journal und Passage verwenden. Alle Prüfungen nach dieser Grenze verwerfen. Ein früher erzählter Halt kann eine Prognose abschneiden. Bei Fortsetzung neu planen, keine zweite Buchung am alten Rand. Für die Spielauswertung zusätzlich `pulse.outcome`, Ankunft und `time.advanced` lesen.
3. **Gefahr auswerten.** Nur bei danger die Auswahl mit `group.npc` bzw. `group.anchor`, Anzahl und ggf. Populationsfenster an den bestehenden Situationsaufbau übergeben. Die Stufen aus der bisherigen Gebietsauswahl bzw. dem gebundenen Fenster ableiten. Kein Skalieren am Spieler. Die Laborannahmen für die konkrete Eröffnung, Distanz, Einzellevel und Verzögerung bleiben als solche kenntlich. Falls die Annahme „jede Gefahr wird ausgefochten“ verwendet wird, gesondert kennzeichnen. Gefahrenquote, Haltquote und Kampfquote getrennt ausweisen.
4. **Folgen dem Spielzustand entnehmen.** Geplante und verbuchte Wegminuten, Kampf, Rast und Hindernisse nach `minutes_by_cause` auseinanderhalten. Bei Ankunft die verstrichene Gesamtzeit mit der Planzeit vergleichen. Umkehr, Abbruch, Tod und verspätete Ankunft separat erfassen. Gold, Tränke, HP, MP, STA, XP, Gruppenanteile und Fristfolgen aus den bestehenden Zuständen vor und nach dem Abschnitt vergleichen. Der Familienwurf selbst kostet nichts.
5. **Paarung und Revision.** Kampagnenlauf, Reisenummer, Etappe, Zeitfenster und Variante protokollieren. Beim Replay denselben Experimentcommit und Contentstand verwenden. Für andere Gruppen und Builds die bestehenden Laborprofile variieren. Keine eigene Gegnerziehung neben der Produktentscheidung.

## Erweiterung

Eine neue lokale Variante ergänzt den jeweiligen Landeseintrag in `pulse_families.js`. Eine neue Familie erhält eine zulässige Grobart, ein Gewichtungsthema und bei Bedarf Ort, Verhaltensbedingung, kurze Reiseansicht und Varianten. Die erlaubten Verhaltensweisen für einen Körperbau und die Gewichtung stehen in `pulse_encounter.js`. Eine neue Art gehört primär in die vorhandenen Habitat- und Contentdaten. Eine reine Motivänderung braucht weder einen neuen Ereignistyp noch eine neue Würfelquelle.
