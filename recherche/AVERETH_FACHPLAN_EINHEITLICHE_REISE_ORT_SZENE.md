# Avereth – Fachplan: einheitliche Reise-, Orts- und Szenenbuchung

Claude · 3. Dezember 2026 · Umsetzungsreifer technischer Fachplan zur Freigabe; ein unabhängiger GPT-Fachplanreview folgt.

| | |
|---|---|
| **Quellenstand** | `main` `4e14a7cc`; Entwicklungsbranch `experiment/211-openrouter-helper-single-runner` `0fe1ba53` (= Produktreferenz .284, `4.3.0-c.6.6.284`). Codeangaben beziehen sich darauf, relativ zu `avereth-engine/src/v4/`, sofern nicht anders angegeben. |
| **Fachliche Grundlage** | [Work-Bericht](AVERETH_REISE_ORT_ARCHITEKTUR_WORK.md) · [Claude-Bericht](AVERETH_REISE_ORT_ARCHITEKTUR_CLAUDE.md) · [Work-Gegenreview](AVERETH_REISE_ORT_ARCHITEKTUR_WORK_REVIEW_CLAUDE.md) · [Claude-Gegenreview](AVERETH_REISE_ORT_ARCHITEKTUR_CLAUDE_REVIEW_WORK.md) · [Arbeitsweise](../01_ARBEITSWEISE_GPT_CODEX.md) · [Kanon](../02_DESIGN_KANON.md) |
| **Beschlossene Richtung** | Works Architektur B mit den bestätigten Präzisierungen aus den Gegenreviews |
| **Was dieser Fachplan ist** | Spezifikation, Modulmatrix, Etappenplan, Abnahme. Keine Produktimplementierung, keine Test-, Kanon- oder Registeränderung, keine Provideraufrufe. |

**Kennzeichnung im Text**
- **[IST]** vorhandenes Verhalten, am Pin belegt
- **[PLAN]** geplante Änderung
- **[ANNAHME]** erwartete, aber noch nicht gemessene Wirkung
- **[N1]–[N3]** notwendige Nutzerentscheidung (Abschnitt 11)

---

## 0. Kurzfassung

**Problem [IST].** Ob eine erzählte Ankunft gebucht wird, hängt heute an der technischen Form, in der der Planner die Wahl notiert hat.
- Formen: `go.to {scene}`, `{new}`, `{new}`+`within`, bekannte ID, `roam`, kein Befehl.
- Dazu kommen Sonderwege: Handelsweg (`tradeWalk`), rekonstruierte Fortsetzung (`reportedContinuation`) und Torbindung über Aliasnamen.
- Über denselben Ortswechsel stimmen danach `expected`, `answer.scene`, `arrive.at` und `reportedEndpoints` getrennt ab.
- Folge: Dieselbe Spielerwahl wird je nach Form gebucht, verweigert oder an der falschen Identität gebucht. Gültige Folgen am erreichten Ort gehen verloren (User25 M18/M22).

**Lösung [PLAN].** Vier Teile:
1. **Ein Bewegungsschritt je Entscheidung.** Er wird vor der Erzählung festgelegt und trägt die **gewählte räumliche Beziehung**: Annäherung, Eintritt, Austritt, Aufsuchen, Suche oder Weiterreise. Er trägt außerdem einen Zielbezug: bekannte ID, zuvor gezeigter Anker oder offenes Suchziel.
2. **Die erlaubten Enden** ergeben sich deterministisch aus Beziehung, Ziel und Topologie, nicht aus der Befehlsform. Geografie ist nur Obergrenze.
3. **Ein Auflöser in World** entscheidet nach der Erzählung über jeden Ortswechsel und schreibt ihn als einzige Instanz. Er übernimmt nur die tatsächlich belegte, zulässige Teilstrecke. Folgen werden dem Aufenthalt zugeordnet, an dem sie geschehen.
4. **Modellvertrag:** nur optionale Zusatzfelder.
   - Planner: `relation`, `mark`.
   - Extractor: `realizes`, `at` bei Annäherungen.
   - Keine neuen Pflichtfelder, also keine zusätzlichen Reparaturaufrufe.

**Kernregel für Schwellen.** Ein Eingang hat zwei Seiten. „Annähern“ endet höchstens auf der Außenseite. „Eintreten“ darf auf der Innenseite enden. Wird die Innenseite nicht erreicht, bleibt die tatsächlich erzählte Außenseite gebucht.

Ein Standpunkt am Anker und die Außenseite des Ankerorts sind dieselbe Buchung. Damit sind Baumund, Steinplatte und Passage aus User25 M22 buchbar, auch mit der heutigen, verengten Planner-Deutung. Ein Tresen bleibt ein bloßer Standpunkt.

**Etappen.**

| Etappe | Inhalt |
|---|---|
| E0 | Abnahmegerüst über den vollen Datenpfad |
| E1 | Ein Beleg, ein Auflöser, lokale Bewegung und Szenenbindung |
| E2 | Bekannte Ziele, Tore, Dungeons, Handelsweg |
| E3 | Planner-Vertrag |
| E4 | Rückbau und Abschlussabnahme |

Jede Etappe hinterlässt einen durchgängig funktionierenden Weg. Ein alter und ein neuer Buchungsweg bestehen nur innerhalb der laufenden Etappenserie nebeneinander.

**Nutzerentscheidungen.** Drei Punkte, Abschnitt 11:
- lokale Wegzeit;
- Suche ohne Wegwahl in einer Siedlung;
- redaktionelle Kanonanpassung nach Abnahme.

---

## 1. Grundlagen

### 1.1 Konsolidierte Befunde, auf denen der Plan aufbaut

| Nr. | Befund | Beleg | Folge für den Plan |
|---|---|---|---|
| B1 | Dieselbe Wahl verliert als `{scene}` ihre Ankunftsberechtigung (User25 M21/M22): 7 Ablehnungen, Schwelle, Steinschlag und Passage verloren | alle vier Berichte; [P] in beiden Gegenreviews; `commands.js:930`, `951–965`; `movement.js:35–39` | Berechtigung folgt der Beziehung, nicht der Form |
| B2 | Bloßes Umtypisieren zu `{new}` ist **kein** Fix: 15 statt 3 Minuten, anderes PULSE-Fenster, Original-X für den Parser unvollständig (`arrived` fehlt → Reparaturaufruf) | Work-Gegenreview §3; Claude-Gegenreview P4; `world.js:2757–2767`; `extract.js:132` | Zeit- und PULSE-Klasse hängen am Schritt; neue X-Felder nur optional |
| B3 | Richtige Ankunft, falscher Folgekontext: globales `answer.scene` = Habitat überstimmt die Ankunft im Bau, drei Wölfe verloren (User25 M18, erste Fassung) | `world.js:444–448`, `540–543`; [P] beide Gegenreviews | Die bestätigte Ankunft bestimmt den Aufenthalt; das globale Feld verliert seine Ortsautorität |
| B4 | Ohne Ankunftsautorität entstehen keine Folgen am unerreichten Ort; der Schutz hängt am C-Pfad-Kennzeichen | Claude-Gegenreview P3/P5; `world.js:422`, `1571` | Schutz bleibt; `auth.c` wird Invariante |
| B5 | User17-Doppelidentität ist seit .264 für den Originalwortlaut behoben. Die Torbindung hängt aber an der X-Quittung `arrived` oder, bei „nicht angekommen“, an Aliasnamen plus `passage`. Anders beschrieben entsteht wieder eine zweite Kapelle. | `tests/replay/location264.test.js`; `movement.js:138–183`; Claude-Gegenreview P2 | Torbindung über Tor-ID in der X-Meldung, nicht über Namen |
| B6 | User19: Ein erzählter Seitenzugang in einen Dungeon bleibt abgelehnt, **gewollt** | `tests/replay/user19_269.test.js` (User19 M20, T11) | Dungeonwege bleiben Topologie; kein Eintritt über Zugehörigkeit |
| B7 | User16: Anschleichen ist Annäherung außen, kein Eintritt | `tools/replay/user16_scene.mjs` | Annäherung endet außen; Sichtungen bleiben |
| B8 | User23: Die HUD-Wahl wurde exakt gebucht; die vorzeitige READY-Meldung ist auf .284 bereits abgewiesen. `OUT_OF_TOWN` ist **nicht** der Auslöser (`townSite` bricht ohne Komma vorher ab). | Work-Gegenreview §2; `tests/v4/r283_user23.test.js`; `guild.js:948–954` | Keine Umhängung von Gildenorten; REACH-Strenge bleibt |
| B9 | User24 M61: Originalform auf .284 gelöst. Benachbarte Formen scheitern weiter; der Handelsweg trägt mehr als die Ortswahl (Suchzeit, PULSE einmal, offener passender Betrieb). | `tests/v4/r283_user24.test.js`; Work-Gegenreview §5 | Handelsweg wird Schritt „Austritt + Suche“, Handelsdomäne bleibt |
| B10 | 9 der 34 HUD-Reisen arbeiten mit `{new:"on"}` (Dungeonabschnitt); verlässlich ist die gebundene HUD-Operation, nicht stets eine Orts-ID | Work-Gegenreview §3 | HUD setzt die Beziehung ausdrücklich |
| B11 | Swipes verwenden die Planner-Deutung wieder; sie können Erzählung, Halt und Belege ändern, nicht den Plan | `runtime.js:858–860` | Planner-Fehldeutung braucht einen sicheren Teilerfolg statt Totalablehnung |
| B12 | **Neu [IST]:** Eine Suche (`activity search/gather/errand` → `auth.roam`) erlaubt heute jede erzählte Ankunft. `allowedArrival` prüft ohne GO-Schritt nichts (`movement.js:283`), die Firewall lässt `roam` passieren (`firewall.js:438`). | Code; Erstbericht: 4 von 18 Suchen mit Ortswechsel, Einzelfälle nicht geprüft | Suche wird ein Schritt mit Gebietsgrenze |
| B13 | Eine Bewegung ohne Planner-Befehl bleibt `no_go` (U01, U11, U15). Die Ursache liegt im Planner. | Erstbericht K3; Work-Gegenreview | Schutz bleibt; Abdeckung über den Planner-Vertrag (E3) |

### 1.2 Widerlegte Erstbewertungen, die **nicht** in den Plan eingehen

- „Freier Dungeoneintritt ist auf .284 generell offen“ (Claude K2). Ersetzt durch B5–B7.
- „Dungeonzugehörigkeit identifiziert das Ziel“. Widerspricht B6.
- „Rahmen/Enthaltensein genügt für Zielwahl, Eintritt und Anwesenheit“. Geografie ist nur Obergrenze.
- „Ortlose Folgen nach abgelehnter Ankunft gehören zum gesicherten Standort“. Widerspricht B4.
- „`OUT_OF_TOWN` verursacht die User23-Dublette“ und „Gildenorte umhängen“. Widerspricht B8; eine gemeinsame Abstammung könnte REACH sogar unbeabsichtigt erfüllen (`objectives.js:131–136`).
- Eine Lesart von Works 9/70 als „neun falsche Ankünfte“ (Work schließt sie selbst aus) sowie „Abgabe nach erster Reise möglich“ als User23-Soll.
- „`{scene}` → `{new}` umschreiben“ als Fix (B2).

### 1.3 Verbindlicher Kanon, den der Plan einhält

- **§2 Ankunft:** Nur autorisierte, bestätigte, chronologisch gültige `arrive` bewegen den PC; Ausnahme ist der PULSE-Reisehalt (.181/.278–.281).
- **.190 Bewegungsnachweis:**
  - Der GO-Schritt legt fest, wohin eine Ankunft zulässig ist.
  - „Umfang ist kein Ziel“; „Tor ist nicht innen“.
  - Eine lokale Jagderkundung bleibt im Habitat.
  - Ein gemeldeter Ort entsteht erst mit der zulässigen Ankunft.
  - D3; D2 („Ich folge ihr zur Halle“ ist GO).
- **.221/.245:**
  - Ein Standpunkt in derselben Szene braucht keine Orts-ID.
  - Zimmer und Gaststube sind getrennte Orte.
  - Hindernisse, Dungeonzugang, Reisezeit und Ereignisse gelten auf beiden Eingabewegen.
  - Folgende Standardmitglieder gehen beim bestätigten lokalen Wechsel mit.
- **.277 organische Ortskenntnis:** Weltbestand, Spielerwissen, Narratorwissen und Erreichbarkeit bleiben getrennt; nie ein zweiter Ort gleichen Namens.
- **§1/§4:** Eine gewählte Dungeonreise kann über den Zugang in den ersten Abschnitt führen. Eine bloß sichtbare Höhle bleibt eine eigene Unternehmung. Keine Pflichtbestätigungen.
- **§7:**
  - Living Dungeons: Abschnitte sind Engine-Topologie, erzählte Räume werden abgelehnt.
  - Außerhalb echter Dungeons gibt es keine automatische Raumnavigation; ein versperrter Weg hält Alaric draußen.
  - Eintrittsgruppe (R2-04).
  - D9-Fallen in Wegreihenfolge.
- **ENT-57/58/311/313:** PULSE-Halt und Unterwegs-Ereignis, eine autoritative Etappe, konsistente Mitreise.
- **ENT-400/401:** Offene Händlersuche darf in einen passenden Laden führen; die ausdrücklich engere Weggrenze bleibt Beobachtungspunkt.

Der Plan ändert keine dieser Regeln. Wo der Kanontext eine Wortlautformulierung enthält („Ein Schritt, **dessen Worte** den Eingang eines Dungeons nennen, endet am Tor“), ersetzt der Plan das technische Mittel (gewählte Beziehung statt Wortlaut), nicht die Regel. Abschnitt 11 regelt die redaktionelle Nachführung.

---

## 2. Architekturentscheidung

**Entscheidung:** Architektur B. Vor der Erzählung steht ein begrenzter Bewegungsbeleg je Schritt. Nach der Erzählung bindet ein zentraler World-Auflöser den tatsächlich erreichten Endpunkt. Neue Orte werden nicht vorab gebucht. Ortsbuch und Engine-Autorität bleiben.

**Leitprinzipien**

| Nr. | Prinzip |
|---|---|
| L1 | **Eine Entscheidung, ein Schritt.** Jede räumliche Wahl Alarics in einem Zug ist genau ein Eintrag in `outcome.auth.gos`, egal ob HUD, `go`, Annäherung, Habitat-Erkundung, Suche, Handelsweg oder Weiterreise. |
| L2 | **Beziehung vor Form.** Die gewählte Beziehung (Abschnitt 3.2) bestimmt die erlaubten Enden. Die Befehlsform ist nur Eingabe für einen Adapter. |
| L3 | **Geografie ist Obergrenze, nie Berechtigung.** Ein gemeinsamer Elternort legitimiert keinen Ersatzort, keine fremde Tür und keinen Dungeoneintritt. |
| L4 | **Nur Belegtes zählt.** Gebucht wird die von X tatsächlich gemeldete, zulässige Teilstrecke. Keine erfundene Zwischenankunft, kein umgehängter Fremdort. |
| L5 | **Ein Schreiber.** Nur der Auflöser erzeugt `scene.moved` und bewegungsbedingtes `place.created`. Alle anderen Felder sind seine Eingaben. |
| L6 | **Folgen am richtigen Aufenthalt.** Eine Folge gehört zu dem Aufenthalt, an dem sie in der Erzählfolge geschieht. Nach verweigerter Ankunft entsteht nichts am unerreichten Ort, und Gültiges am bestätigten Ort bleibt. |
| L7 | **Minimaler Modellvertrag.** Bekannte Ziele brauchen keine Zusatzangaben. Neue Felder sind optional. Fehlt ein optionales Feld, greift eine sichere deterministische Rückfallregel, nie ein Reparaturaufruf. |
| L8 | **Bestehende Fachautoritäten bleiben.** Topologie, Tor, Gebühr, Kapazität, Fallen, PULSE, Party, Handel, Quest, Kampf und Fold bleiben unverändert. Der Auflöser ruft sie in fester Reihenfolge auf. |

### 2.1 Bewusste Verhaltensänderungen (abschließende Liste)

Außer diesen Punkten ändert die Neuordnung kein beobachtbares Spielverhalten. Jede weitere Abweichung in der Abnahme ist ein Fehler, keine Nebenwirkung.

| Nr. | Änderung | Bisher [IST] | Grund | Entscheidung |
|---|---|---|---|---|
| V1 | Eine Annäherung kann an der Außenseite eines eindeutig gebundenen Ankers enden (3.2, 3.4) | Annäherung in Dungeon/Populationsland bucht nie einen Ort (`localReach` = null) | User25 M21/M22; Kanon .190 „Jagderkundung bleibt im Habitat“ bleibt gewahrt | Architekturbeschluss B |
| V2 | Globales `answer.scene` ohne Ortsautorität bei Antworten mit Ankunft (5.1) | überstimmt die Ankunft (`world.js:447–448`) | User25 M18 | Architekturbeschluss B |
| V3 | Suche, Sammeln und Erledigung sind auf ihr Gebiet begrenzt (3.2, 3.3) | `roam` erlaubt jede erzählte Ankunft (B12) | Kanon §3: keine neuen freiwilligen Ziele | für Siedlungen [N2] |
| V4 | Lokale Wegzeit ohne Mindestzeit bei Annäherung/Suche (4.5) | Annäherung: Wegminuten abgelehnt; GO: mindestens 15 | User25 M22 (3 Minuten) | [N1] |
| V5 | Halt auf dem Weg innerhalb einer Siedlung nur auf offenem Gelände (3.2 `reach`) | nur ein *anderer Laden* ist ausgeschlossen (`otherShop`) | .181 P2-2 („a lane, a square, the settlement“, `world.js:1792–1794`); ersetzt einen Sonderfall | Architekturbeschluss B |
| V6 | Kürzung auf die belegte Schwelle des eigenen Ziels bzw. auf die gemeldete Außenankunft, wenn danach eine unzulässige Innenankunft folgt (3.5) | nur am Dungeontor (`world.js:1777–1783`) | eine Schwellenregel für alle Eingänge | Architekturbeschluss B |
| V7 | Neue Narratorzeilen je Beziehung (3.7) | formabhängige Zeilen, teils widersprüchlich | User25 ST-Log | Wirkung [ANNAHME], natürliche Probe nach Freigabe |

---

## 3. Begriffe und Datenverträge

### 3.1 Bewegungsschritt (Beleg)

**[IST]** `outcome.auth.gos[]` ist bereits der swipe-stabile Schritt am Spielerzug (`turn.js:32–45`, `130`; `outcome.recorded`). Er trägt `stepFields` (`movement.js:41–56`). Annäherung (`auth.approach`), Handelsweg (`auth.tradeWalk`), Planner-Grenze (`auth.continuation`) und Suche (`auth.roam`) liegen daneben.

**[PLAN]** `auth.gos[]` bleibt der Name und wird die **einzige** Schrittliste. Neue Felder:

```json
{
  "seq": 1,
  "relation": "approach",
  "to": null,
  "newName": null,
  "mark": "thread.t8.1",
  "focus": "the den mouth upslope",
  "search": null,
  "after": null,
  "guide": null,
  "mode": "within",
  "scope": "realm.valedorn_crown.the_wooded_bends_of_the_millbrook_road_east_of_alderwatch",
  "enter": null,
  "section": null,
  "with": [],
  "solo": false
}
```

Die bisherigen Felder (`to`, `name`, `newName`, `hall`, `mode`, `enter`, `scope`, `meant`, `section`, `stop`, `with`, `along`, `solo`, `sneak`, `manner`, `back`, `journey`, `intent`, `guild_candidate`) bleiben unverändert.

`mode` bleibt die topologische Einordnung aus `stepFields`. Für `approach`/`search` im Habitat ist sie `within` wie heute bei der Habitat-Erkundung (`allowedArrival` lässt dann nur Teile des Habitats zu), sonst `local` bzw. `dungeon`. Erst `endsOf` schränkt nach der Beziehung weiter ein, z. B. bei `approach` auf Außenknoten mit Ankerbindung.

| Feld | Bedeutung | Quelle | Pflicht |
|---|---|---|---|
| `relation` | gewählte räumliche Beziehung (3.2) | Planner (E3) oder HUD; sonst Adapter (3.9) | immer gesetzt (Engine) |
| `mark` | ID eines zuvor gezeigten Ankers (3.4), wenn das Ziel noch keine Orts-ID hat | Planner (E3); in E1/E2 aus der Eindeutigkeitsregel | optional |
| `focus` | Spielerworte für einen Standpunkt (ersetzt `auth.approach.focus`) | Planner `to.scene` | optional |
| `search` | Suchzweck `{seq, purpose: "trade"\|"track"\|"look", trades?, open?}`; ersetzt `auth.tradeWalk` und die Ortswirkung von `roam` | Engine aus `activity`-Schritt und Handelssuche | optional |
| `after`, `guide` | bedingte bzw. geführte Bewegung (ersetzt `travel_frame`) | Planner (E3) | optional |
| `scope` | wie heute: Gebiet, in dem ein neuer Ort dieses Schritts liegen darf; jetzt für alle Beziehungen gesetzt (3.3) | Engine | – |

Entfallen nach Übernahme durch den Auflöser:
- `auth.approach`, `auth.tradeWalk`, `auth.continuation`: in E1–E3 überführt, in E4 entfernt.
- die Ortswirkung von `auth.roam`, ab E1.
- `go.within`: durch `relation: search` + `scope`, ab E3.
- `go.way_in` / `gateFirst`: durch `relation: approach` mit Ziel Tor, ab E2.

**Ursprung** eines Schritts ist `scene.at` bei der Autorisierung, bei mehreren Schritten einer Nachricht das Ziel des vorherigen Schritts (heute `startOf`, `world.js:1410`). Begleiter ergeben sich je Schritt aus `stepCompany` (`with`, `along`, `solo`). Eine bedingte Bewegung trägt `after`/`guide`; ihre Ankunft gilt nur mit dem Beleg `arrive.after` (bestehendes Feld).

`auth.c` bleibt am Container `auth`. Die Invariante steht in 4.6.

**Keine gespeicherten Enden.** Die erlaubten Enden werden erst in World aus Schritt und aktuellem Zustand berechnet. Die Prüfung am Übergang liest so den dann gültigen Zustand, und es gibt keine doppelte Zustandsinformation.

### 3.2 Beziehungen und erlaubte Enden

| `relation` | Spielerhandlung | Erlaubte Enden (zusätzlich: am Ursprung bleiben) | Nie | Zeitklasse | PULSE-Klasse |
|---|---|---|---|---|---|
| `approach` | zu einem Standpunkt, Objekt, einer Person-Umgebung oder **bis vor** einen Eingang | (a) Standpunkt am Ursprung; (b) **Außenseite** eines Ankerorts im Gebiet: neuer oder bekannter Ort der Art `site`/`wilderness`, nicht Gebäude-Innen, nicht Siedlung, nicht Dungeonteil; nur bei eindeutiger Ankerbindung (3.4), sonst Rückfall auf (a) | Innenraum, fremdes Gebiet, Dungeonabschnitt, anderes Gebäude | `scene` | wie heute die Annäherung (`scene`) |
| `enter` | einen Zugang **überschreiten**: Gebäude, Raum, Bau, Dungeontor | (a) Innenseite hinter der gewählten Schwelle: Zielinnenraum, Ankerinnenraum über Link/Passage, erster Abschnitt nach Topologie; (b) Außenseite, wenn X sie als Halt davor meldet (Kürzung, 3.5) | anderer Innenraum, Abschnitt außerhalb der Topologie | `local` bzw. `road` wie das Ziel | wie heute GO |
| `exit` | aus dem aktuellen Gebäude, Raum oder Abschnitt **hinaus** | Umgebung: Elternkette bis zur Siedlung, offenes Gelände (`open: true`, Straße, Platz, Distrikt); mit `search.purpose = trade` zusätzlich ein passender offener Betrieb dieser Siedlung, in dem X ihn drinnen meldet (ENT-400) | andere Siedlung, Gebäude außerhalb des Suchzwecks | `local` | wie heute (Handelsweg: Suche einmal) |
| `reach` | einen Ort **aufsuchen**: bekannte ID, neu benanntes Ziel, Abschnitt, Rückweg | wie heute `allowedArrival` (`movement.js:282–322`): Ziel, Halt auf bekanntem Weg, Ort auf dem Weg, gemeldeter Halt kurz davor, bei neuem Ziel der eine neue Ort im Umfang. **Präzisierung [PLAN]:** In einer Siedlung ist ein Halt auf dem Weg nur offenes Gelände, nie ein anderes Gebäude (ersetzt `otherShop`). | Ersatzort gleicher Art, dritte Siedlung | `local`/`road` wie heute | wie heute |
| `search` | **lokale Suche/Spur** ohne festes Ziel: Spur folgen, Habitat erkunden, Händler im Ort suchen | (a) Standpunkt im Gebiet; (b) **genau ein** neuer oder bekannter Unterort des Gebiets, der zum Suchzweck passt: `track` → Habitatteil (`wilderness`/`site`), `trade` → passender offener Betrieb [N2]; `look` → nur (a) | anderes Gebiet, Innenraum fremder Gebäude, Dungeonteil | `scene` | wie heute (`sought` bei Habitatsuche) |
| `continue` | Weiterreise auf gespeicherter Reise, Absicht oder `approaching` | wie heute (Journey-, Intent- und Haltregeln) | – | `road` | wie heute |

**Durchquerung** ist keine eigene Beziehung. Wer einen Ort durchquert, will dahinter ankommen. Die durchquerten Orte sind Route und gehören zur bestehenden Weglogik: `THE WAY`, Fallen in Wegreihenfolge, Abschnittsfolge. Beim Überschreiten einer Schwelle ist es `enter`.

### 3.3 Gebiet (`scope`) – Obergrenze

`scopeOf(state, step)` [PLAN] ersetzt `localReach`/`localRestricted` als Obergrenze und vereinheitlicht `stepFields.scope`:

| Ursprung | `approach`/`search` | `exit` |
|---|---|---|
| in einem echten Dungeon | der aktuelle Abschnitt: nur Standpunkt (Topologie bleibt Weg) | Rückweg nach Topologie |
| in Populationsland (Habitat in der Abstammung) | das Habitat | Habitat → Reich nur als `reach` |
| in einem Gebäude (`site`/`interior` in Siedlung) | das Gebäude: nur Standpunkt | die Siedlung |
| auf offenem Gelände einer Siedlung | die Siedlung (`search trade`) bzw. der Ort (`approach`) | die Siedlung |
| freies Land (`wilderness`/`realm`) | der aktuelle Ort | – |

Für `reach`/`enter`/`continue` gilt `scope` wie heute aus `stepFields`: Habitat bei `within`, Dungeonwurzel von außen, sonst `null`. Die Prüfung erfolgt über `allowedArrival` und die Topologie.

**Begründung.** Die heutigen Schutzwirkungen bleiben vollständig erhalten:
- Dungeon und Populationsland sind Grenzen, kein „Ausbruch“ (Work-Gegenreview §5).
- Sie wirken aber als Gebietsgrenze statt als Totalverbot jeder Ankunft. Genau diese Wirkung zerstört heute User25.

### 3.4 Anker (Code: `mark`)

Ein **Anker** ist ein bereits strukturiert vorhandener Bezug auf etwas, das Alaric gezeigt wurde, das aber noch keinen besuchten Ort hat.

**Quellen [PLAN, nur bestehende Strukturen]**

| Quelle | Bedingung | Beispiel |
|---|---|---|
| offener `thread` der Art `sign` | Fundort im Gebiet (3.3) | `thread.t8.1` „Fresh broad wolf prints lead upslope … toward a shadowed den mouth“ (User25 M20) |
| `link`/Passage vom aktuellen Ort zu einem unbesuchten Ort | – | Passage zum Bauinneren (User25 M22) |
| bekannter, unbesuchter Ort (`known: reported`) im Gebiet | hat bereits eine ID; wird als Ziel-ID genutzt, nicht als Anker | – |

**Fundort eines Hinweises.** **[IST]** `thread.t8.1` trägt kein `recall_at`. **[PLAN]** Beim `thread.set` eines neuen `sign`-Threads speichert die Engine `seen_at = scene.at` im Thread. Das ist ein neues, nicht doppeltes Feld, gefaltet wie der Thread selbst. Ein vorhandenes `recall_at` hat Vorrang.

**Sichtbarkeit für die Modelle [PLAN].** Eine Katalogzeile für P und X, höchstens sechs Einträge, jüngste zuerst:

```
MARKS (shown before, no place yet; a way to one of them names its id): thread.t8.1 (shadowed den mouth of old stone, ~30 paces upslope) · link.4 (low arch into the wolf den, blocked by a fallen slab)
```

**Bindung, genau einmal [PLAN]**
1. Meldet X eine Ankunft an einem **neuen** Ort mit `realizes: <mark>`, und liegt dieser Anker im Gebiet des Schritts:
   - Ist der Anker noch nicht verwirklicht, wird der Ort mit `realizes` angelegt. Er wird Kind des Gebiets (Außenknoten) bzw. Kind des Außenknotens (Innenraum).
   - Ist der Anker bereits durch Ort P verwirklicht, ist der gemeldete Ort **P** (keine Dublette).
2. Meldet X einen neuen Außenknoten **ohne** `realizes`: Er wird nur gebunden, wenn im Gebiet genau ein unverwirklichter Anker existiert und die Antwort genau einen neuen Außenknoten meldet (Eindeutigkeit). Sonst greift die Rückfallregel der jeweiligen Beziehung.
3. Ein Ort verwirklicht höchstens einen Anker, ein Anker höchstens einen Ort. Das Feld `realizes` am Ort ist Teil von `place.created`; eine Revision entfernt Ort und Bindung gemeinsam.

**Prüfungen.** Alle Prüfungen sind deterministisch und ohne Wortlaut:
- **Art:** Außenseite `site`/`wilderness`, Innenseite `interior`/Gebäude.
- **Elternort:** nach 4.3 I5.
- **Gebiet:** `scope` des Schritts.
- **Erreichbarkeit:** Link-Feature, Tor (`wayRefused`).
- **Erzählbeleg:** `arrive.evidence` muss in der Antwort stehen (`narratedEvent`, bestehend).

**Mehrere Kandidaten oder widersprüchliche Angabe:** keine Bindung.
- `approach`/`search`: Rückfall auf den Standpunkt am Ursprung (3.5).
- `enter`/`reach`: letzter bestätigter Punkt.
- Keine Rückfrage an den Spieler.

**Gemeldet, sichtbar und besucht bleiben getrennt [IST, bleibt].**
- Gemeldet: `known: reported`, `place.reported`.
- Sichtbar: Anker, Link, `sight_at` bei Figuren.
- Besucht: `scene.moved`, `visited`.
- Ein über Passage angelegter Innenraum ist bekannt, aber nicht besucht. Ein Anker erzeugt weder Ort noch HUD-Ziel noch NPC.

### 3.5 Schwellen und tatsächliche Ankunft

Die **Seite** einer Schwelle ergibt sich aus der Knotenidentität. Es gibt kein eigenes Feld.

| Lage | Darstellung |
|---|---|
| Außen | der Außenknoten: Baumund-`site`, Dungeonwurzel (= Tor), offener Platz vor einem Gebäude. Ohne eigenen Knoten: Standpunkt (`scene.focus`) am Ursprung. |
| Innen | Innenraum, Gebäude, erster Abschnitt |
| Verbindung | `link` (`a`, `b`, `feature`); ein Hindernis ist ein `feature` am Link oder Ort (`features.js`) |

| Fall | Spielerwahl | Gebucht wird |
|---|---|---|
| nur wahrnehmen | kein Schritt | nichts am Ziel; X darf Anker (`thread sign`), `passage`/`link` und `place.reported` melden |
| sich nähern | `approach` | Standpunkt oder Außenknoten des Ankers |
| Eingang erreichen | `approach` (bis davor) oder `enter` mit Halt | Außenknoten; Folgen am Eingang (Steinschlag, Gefahr, Link) bleiben dort |
| Zugang überschreiten | `enter` | Innenknoten, wenn X die Innenankunft meldet **und** `wayRefused` den Weg frei sieht (Link offen, Tor: Gebühr, Kapazität, Siegel; erster Abschnitt) |
| aufgehalten | `enter`, X meldet Halt | Außenknoten (oder Standpunkt); `expected.arrived = false`; Innenraum nur als Link bekannt |

**Kürzung jenseits der Berechtigung [PLAN].** Meldet X für einen Schritt eine Ankunft jenseits der erlaubten Enden, gilt in dieser Reihenfolge:
1. **Gemeldete Zwischenankunft:** Die letzte erlaubte, tatsächlich gemeldete Ankunft desselben Schritts wird gebucht. Die spätere Ankunft wird mit `passage` („beyond the chosen step“) abgelehnt.
2. **Schwelle des eigenen Ziels:** Fehlt eine solche Zwischenankunft, liegt die gemeldete Innenankunft aber unmittelbar hinter der Schwelle, die der Schritt selbst als Ziel oder Anker hat, ist diese Schwelle durchschritten und damit belegt. Gebucht wird die Schwelle. Als Schwelle zählen ein bekanntes Tor, ein bekannter Außenknoten oder ein in derselben Meldung als Elternort deklarierter Außenknoten. Das verallgemeinert das heutige Torverhalten (`world.js:1777–1783`: „he did reach the gate … he did not go in“).
3. **Sonst keine Zwischenankunft:** Der PC bleibt am letzten bestätigten Punkt. Ein gemeldeter Standpunkt am Ursprung bleibt (L4). Ein Außenknoten wird nie aus einem Anker allein erzeugt.
4. Folgen nach der abgelehnten Ankunft entfallen, außer sie sind ausdrücklich am gebuchten Punkt verortet (5.3).

**Rückfallregel für `approach`/`search` ohne Bindung.** Meldet X einen neuen Außenknoten, der sich nicht eindeutig binden lässt, wird kein Knoten angelegt. Der PC bleibt am Ursprung; der gemeldete Standpunkt bzw. das `arrive.evidence` wird `scene.focus`. Die dort erzählten Folgen gehören zum Ursprung.

Das ist dieselbe Darstellung, die X in User25 M22 Fassung 1 selbst gewählt hat und die heute angenommen wird. Sie gilt nur für Außenknoten im selben Gebiet, nie für Innenräume oder Gebäude. Ein gemeldeter Innenraum ohne Berechtigung wird abgelehnt, seine Folgen entfallen.

**Dungeon [IST, bleibt].**
- Wurzel = Tor. `gateCheck` (`living.js:737`) prüft Gebühr mit Zustimmung, Kapazität und Eintrittsgruppe.
- Abschnitte entstehen nur nach Topologie (`sections.js`, `dungeonGo`/`livingGo`, `commands.js:595`/`651`).
- Erzählte Räume und Nebenzugänge werden abgelehnt; Fallen und Begegnungen in Wegreihenfolge.
- **[PLAN]** Für einen Schritt zu Dungeon D ist die **Tor-ID** der einzige Eingang. X nennt sie für die Ankunft am Zugang; die X-Zeile „Its access (…) is <root>“ besteht bereits (`movement.js:74–100`). Die Aliasbindung (`reportPlaceIdentity`) bleibt bis E4 als Rückfall mit Diagnose.

### 3.6 Extractor-Meldung (minimal)

**[IST]**
- `expected.go = {arrived: bool, at?, with?, met?}` (`extract.js:132–136`); `arrived` ist Pflicht, `at` optional.
- `expected.approach = {standpoint}`.
- `arrive = {at, evidence?, after?, with?, open?, forced_by?}`.
- Globales `scene` ist optional.

**[PLAN]** Nur optionale Ergänzungen:

| Feld | Wo | Bedeutung | Fehlt es |
|---|---|---|---|
| `realizes` | `arrive` | Anker-ID, die der neue Ort verwirklicht | Eindeutigkeitsregel (3.4) |
| `at` | `expected.approach` | erreichter Außenknoten, falls die Antwort ihn als eigenen Ort zeigt | Zuordnung über die `arrive`-Folge |

**Regeltext für X [PLAN]**, ersetzt bzw. ergänzt `extract.js:196`, `202`, `206`:
1. „An arrive at a building, room or interior only when the reply has him inside it. At its door or before it he stays at the surrounding place (his standpoint).“
2. „A new place that is what a MARKS entry showed: `realizes` = that id. The access of a dungeon is the dungeon's own id.“
3. „Report each stop of the way with arrive, in story order. A stop before a threshold is the outside place; an arrive inside only when he crossed.“
4. „Leave the top-level scene null. Use a delta's scene only for a place other than his current stop: the start before he left, or a remote sighting.“

Keine neuen Pflichtfelder. Die Vollständigkeit (`parseExtraction` `complete`, `extract.js:337 ff.`) bleibt auf den bisherigen Schlüsseln. Damit sind Archivantworten weiter vollständig, und es entsteht kein zusätzlicher Reparaturaufruf (B2).

### 3.7 Narratorzeile

**[IST]** Je nach Form gibt es verschiedene Zeilen: `GOES`, `LOCAL APPROACH` (zwei Varianten), `LOCAL HUNT EXPLORATION`, Handelsweg, `NEXT REACHABLE STEP`, `THE WAY`. Die Habitat-Variante verbietet jede Ankunft („no other place is reached“) und widerspricht damit der Spielerwahl (User25 ST-Log).

**[PLAN]** Eine Funktion `moveLine(state, step)` in `commands.js` erzeugt je Schritt genau eine Zeile aus Beziehung und erlaubten Enden. Bestehende Zusätze bleiben: `THE WAY`, PULSE, Tor-, Gebühr- und Fallenzeilen, `KNOWN AT`, `SNEAKING TRAVEL`.

| `relation` | Zeilenkern |
|---|---|
| `approach` ohne Anker | `LOCAL APPROACH — <focus>: his standpoint changes within <here>; no other place, building or room is entered in this reply.` |
| `approach` mit Anker/Gebiet | `LOCAL APPROACH — up to <mark text>: he may reach it and stand at it; going in or through is not this step.` |
| `enter` | `GOES IN — through <threshold> into <inside>: show whether he gets through, or what stops him at it.` |
| `exit` (+trade) | `GOES OUT — out of <here> into <town> …` (Text des heutigen Handelswegs, `commands.js:2588`) |
| `reach` / `continue` | heutige `GOES`/`CONTINUES`-Zeilen unverändert |
| `search` | `SEARCHES — <purpose> within <scope>: it may lead him to one place of it that fits; no other area.` |

Eine Zeile darf nie enger sein als die Enden, die World übernimmt, und nie weiter.

### 3.8 Bindung an Spielerzug und Revision [IST, bleibt]

- Der Schritt ist Teil von `outcome.recorded` am Spielerrecord (`turn.js:130`) und an dessen `input_hash` gebunden.
- Swipe und Regenerate verwenden ihn wieder (`runtime.js:858–860`). Eine Textänderung des Spielers erzeugt einen neuen Plan.
- Die Buchungen der Antwort (`place.created` mit `realizes`, `scene.moved`, Folgen) hängen an der Antwortgeneration (`revisions.js:19`, `56`; `world_jobs.js`). Ein Swipe-Wechsel entfernt Ort und Ankerbindung mit seinen Events.
- `persistView` (`persist_view.js:25`) muss `relation`, `mark`, `focus`, `search`, `after`, `guide`, `realizes` und `seen_at` erhalten. Dafür gibt es einen Test in E1.

### 3.9 Adapter für heutige Formen (E1–E2, entfällt in E4)

| Heutige Form | `relation` | Weitere Felder |
|---|---|---|
| `go.to {scene}` (± `within` der eigenen Linie, `commands.js:930`) | `approach` | `focus`; `mark` nach Eindeutigkeitsregel |
| `go.to {scene}` + `within` fremder Ort | – | bleibt `CANNOT GO` (`commands.js:954`) |
| `go.to {new}` + `within` = Habitat | `search` (`purpose: track`) | `scope` = Habitat |
| `go.to {new}` | `reach` | `newName` |
| `go.to <id>` | `reach`; bei Dungeonwurzel: `enter`, wenn heute `entersThisDungeon` greift, `approach` bei heutigem `way_in` | – |
| `go.to {new:"on"}` im Dungeon | `reach` (Abschnittsvorschau) | `section` |
| `activity search/gather/errand` ohne GO | `search` (`purpose`: `track` in Habitat, `trade` bei Handelssuche, sonst `look`) | `scope` nach 3.3 |
| Annäherung/GO zur Siedlung + Handelssuche (heute `tradeWalk`, `commands.js:2569`) | `exit` | `search: {purpose: trade, …}` |
| `journey.continue`, Absicht, `approaching` | `continue` | – |
| HUD `go`, `gate`, `enter`, `continue`, Abschnitt | `reach`, `approach` (Ziel Tor), `enter`, `continue`, `reach` | ausdrücklich gesetzt (`action_input.js`, `travel_options.js:239`) |

Ein Adapter kann keine Bedeutung zurückgewinnen, die der Planner schon verloren hat. Er macht aus `{scene:"den mouth"}` kein „Hineingehen“. Er sorgt aber dafür, dass die verengte Lesart als **sicherer Teilerfolg** gebucht wird: Außenseite und Folgen bleiben. Abschnitt 7.2 nennt, wann der Planner selbst geändert werden muss.

---

## 4. Der World-Auflöser

### 4.1 Ablauf je Antwort

| Phase | Inhalt | Modul |
|---|---|---|
| 0 Parser | Schema, weiche Referenzen, Namensgleichheit innerhalb der Antwort (`reportPlaceIdentity` ohne Aliasbindung ab E4). **Keine** Ortsentscheidung. | `extract.js:711 ff.` |
| 1 Schrittzuordnung | Jede nicht erzwungene `arrive` wird einem Schritt zugeordnet: (a) `expected[seq].at`, (b) Ziel, Anker oder Abschnitt des Schritts, (c) Erzählfolge (erster offener Schritt, dessen Enden passen, sonst letzter Schritt für die Kürzung). Ersetzt die getrennte Endpunktsuche. | `movement.js` `reportedEndpoints` → `stepEnds` |
| 2 Deltas in Erzählfolge | bestehende Schleife (`world.js:1530 ff.`); `arrive` ruft `resolveArrival`, alle anderen Deltas die Szenenbindung (5) | `world.js` |
| 3 Abschluss | Standpunkt (`scene.focus`) für Schritte ohne Ortswechsel; Zeit je Klasse; Stealth-Detection am erreichten Ort; Quest-Latch in Eventreihenfolge; Korrekturen mit **einer** Primärzeile je gescheitertem Schritt; Diagnose `moves` in `extract.applied` | `world.js`, `objectives.js:120` |

### 4.2 Entscheidung je `arrive` (`resolveArrival`)

| Schritt | Prüfung | Heutige Quelle |
|---|---|---|
| a | Kampf aktiv → `combat` | `world.js:1666` |
| b | PULSE-Halt der Etappe → Halt oder `road_halt` (unverändert) | `world.js:1676–1700` |
| c | **Identität** des gemeldeten Orts (4.3) | `resolvePlace`, `place_book.js:99`, `place_refs.js:18` |
| d | **Erlaubtes Ende** des zugeordneten Schritts (3.2), mit Kürzung oder Rückfall (3.5) | `allowedArrival` (`movement.js:282`), erweitert |
| e | **Topologie und Zugang**: `wayRefused` (Links, Features, Tor, Gebühr, Kapazität, Siegel, Abschnitt), `viaStop` und Fallen-Halt | `world.js:3588`, `3581` |
| f | **Ortsanlage**: erst jetzt `place.created` (+ `realizes`) und die `link.set` dieser Ankunft; bei Ablehnung wird nichts angelegt | `unmake` (`world.js:1704–1711`) |
| g | **Begleiter** des Schritts: `stepCompany`/`companions`; Eintrittsgruppe am Tor | `commands.js:451`, `world.js:3361` |
| h | **Buchung** über `bookArrival` (4.4): `scene.moved`, Anwesenheit, `intent`, `reachedGoals`, `met` | `arriveThrough` (`world.js:3769`) |
| i | **Zeit** der Etappe je Klasse (4.5); Fallen- und Feature-Folgen als bestehende Konditionale | `world.js:2700–2767` |

Ergebnis je Schritt (Diagnose, keine zweite Zustandsquelle): `{seq, result: arrived|outside|standpoint|stopped|refused, at, why}`.

### 4.3 Identitätsregeln

| Regel | Inhalt |
|---|---|
| I1 | Eine bekannte ID (von X genannt oder über Ortsbuch/Namen aufgelöst) ist dieser Ort. Nie ein zweiter Ort gleichen Namens (.277). |
| I2 | Im echten Dungeon nur Topologie: Abschnitt laut Vorschau, nie ein erzählter Raum (§7 D1). |
| I3 | Tor = Dungeonwurzel. `arrive.at = <root>` oder `realizes = <root>` ist das Tor. Die Aliasnamen-Bindung bleibt bis E4 als Rückfall und wird in der Diagnose markiert. |
| I4 | Anker: Anlage oder Wiederverwendung genau einmal (3.4). |
| I5 | **Elternort:** Ein fehlender Elternort wird aus dem gebundenen Ziel, Anker oder `scope` ergänzt, nie aus bloßer Nähe. Ein **ausdrücklich widersprechender** Elternort (fremde Siedlung, fremdes Gebiet, Dungeon) macht die Zuordnung zum Schritt ungültig: kein Umhängen (Work-Gegenreview §4). |
| I6 | Die Art muss zur Seite passen: Außen `site`/`wilderness`/offener Platz, Innen `interior`/Gebäude. Passt sie nicht, wird abgelehnt bzw. gekürzt. |
| I7 | Zwei Kandidaten → letzter sicherer Punkt. Eine Rückfrage gibt es nur vor der Erzählung, für vom Spieler genannte mehrdeutige Ziele (wie heute `CLARIFY`). |

### 4.4 Ein Schreiber: `bookArrival`

**[PLAN]** `bookArrival(step, placeId, {party, why})` in `world.js` ist die einzige Stelle, die für Bewegung `scene.moved` erzeugt. Sie kapselt `arriveThrough` und wird aufgerufen von:
- `resolveArrival` (`why: step`);
- PULSE-Halt und Unterwegspunkt (`bookLegPoint`, `world.js:1477`, `why: halt|passing`);
- belegtem Zwang (`forced_by`, `why: forced`, eigene Autorität wie heute);
- der Kürzung (`why: outside`).

Engine-Befehle außerhalb der Antwort (Return Stone, Lagerwechsel) bleiben in ihren Handlern.

`expected`, `answer.scene`, `arrive.at` und `reportedEndpoints` sind nur noch **Eingaben** in Phase 1 und 4.2c–d. Keines davon entscheidet allein über einen Ortswechsel.

### 4.5 Reihenfolge der Weltfolgen und Zeit

**Reihenfolge innerhalb einer Ankunft:**
1. Halt
2. Identität
3. Ende
4. Zugang
5. Ortsanlage
6. Begleiter
7. `scene.moved`
8. Zeit der Etappe
9. Fallen- und Feature-Folgen
10. danach die Folgen dieses Aufenthalts in Erzählfolge (5)

Figuren entstehen nach der Ankunft an ihrem Aufenthalt; ein Angriff bleibt eigene Autorität (`attack_commitment`).

**Zeitklassen**

| Klasse | Inhalt |
|---|---|
| `road` | unverändert: Etappe, `bookRoadTime`, Untergrenze `go_min_elsewhere` (60), Regeneration nach .219 |
| `local` | unverändert für `reach`/`enter`/`exit` innerhalb einer Siedlung oder eines Dungeons: Untergrenze `go_min_same_settlement` (15) wie `world.js:2757–2767`; Handelsweg wie heute (Suchzeit einmal + Weg) |
| `scene` [PLAN, N1] | `approach`/`search` im selben Gebiet: erzählte Minuten (`time`, auch `during: travel`) bis `go_min_same_settlement` werden angenommen, **keine** Mindestzeit. Heute lehnt `time_authority` die drei Minuten aus User25 M22 ab; die Umtypisierung würde 15 erzwingen. |

**PULSE:** unverändert je Klasse. Für die Adapterformen entsteht dieselbe Expositionsart wie heute. Damit bleiben die RNG-Folgen der heutigen Formen gleich (Abnahme, 10.4). Für User25 M21 bleibt `scene / wild / obstacle`; der erzählte Steinschlag bleibt durch das Fenster gedeckt.

### 4.6 Invariante Schutzpfad

**[IST]** Alle Szenenschutzregeln hängen an `cPath = !!(auth.c || outcome.c)` (`world.js:422`; 53 Bedingungen der Form `cPath && …`).

**[PLAN]**
- `auth.c` bleibt am Container und wird von jedem Schritt-Erzeuger unverändert übernommen.
- Ein Test (E0/E1) prüft für jede Bewegungsform auf Ruleset 2 mit Planner-Pfad, dass `auth.c === true` gespeichert ist. Er prüft außerdem, dass eine Ankunft ohne Berechtigung keine Folge am unerreichten Ort bucht (Claude-Gegenreview P3 Varianten 3/4 als Dauertest).
- `validate.js` meldet in der Diagnose einen Ruleset-2-Zug mit Schritten, aber ohne `c`.

---

## 5. Szenen und Anwesenheit

### 5.1 Standardzuordnung (ein Aufenthalt)

Eine lokale Folge ohne eigenes `scene` gehört zum Aufenthalt, der an ihrer Stelle der Erzählfolge gilt:
- vor der ersten angenommenen Ankunft der Ursprung;
- danach der jeweils zuletzt gebuchte Ort.

Das entspricht der bestehenden X-Regel (`extract.js:196`) und `sceneSteps` (`extract.js:526`). Bei nur einem Aufenthalt sind keine Zusatzfelder nötig.

**[PLAN]** Das **globale** `answer.scene` verliert seine Ortsautorität. Bei Antworten mit angenommener Ankunft wird es ignoriert, denn die bestätigte Ankunft schlägt die globale Angabe. Das behebt B3.

Nur bei Antworten **ohne** jede Ankunft wirkt es wie heute als Szenenangabe der lokalen Folgen (reine Fernbeobachtung). Die Parserdiagnose `extract.js:868–871` bleibt als Hinweis bestehen.

### 5.2 Konkurrierende Aufenthalte

Nur wenn mehrere Aufenthalte konkurrieren, braucht eine Folge ein eigenes `scene`:
- Ursprung vor dem Abgang;
- Zwischenhalt;
- ausdrücklich entfernter Beobachtungsort (`present: false`).

Das ist die bestehende Mehrortregel (`extract.js:206`); es gibt keine neuen Felder.

Beispiel aus dem Work-Gegenreview:
- Die Geberin übergibt Brot am Ursprung → `scene` = Ursprung.
- Ein Fuhrmann wird unterwegs gesehen → `present: false` oder Halt.
- Der Händler spricht am Ziel → ohne `scene`.

Die Geberin reist nicht mit, das Brot schon.

### 5.3 Nach verweigerter oder gekürzter Ankunft

| Folge | Ergebnis |
|---|---|
| hinter der abgelehnten Ankunft, ohne `scene` | abgelehnt (`scene_context`, `world.js:1571`; heutiger Schutz) |
| mit `scene` = bestätigter Aufenthalt (Ursprung, Außenknoten nach Kürzung) | bleibt |
| vor dem Abgang oder unterwegs mit eigenem Beleg (Übergabe, Zeit, Sichtung) | bleibt |
| globales `scene` | rettet keine Folge nach abgelehnter Ankunft |
| Rückfallregel `approach`/`search` (3.5) | Folgen des nicht angelegten Außenknotens gehören zum Ursprung (gleiches Gebiet, nur Außenseite) |

**Primärdiagnose:** genau eine sichtbare Zeile `NOT ARRIVED`/`STOPPED AT` je gescheitertem Schritt. Abhängige Ablehnungen werden nur gezählt (Abnahmegröße, 10.4).

### 5.4 Anwesenheit, NPC-Autonomie, Kampf [IST, bleibt]

- `scene.moved` setzt Anwesenheit zurück; Folgende gehen über `bookArrival` mit.
- `enter`/`leave`/`met`/`KNOWN AT` bleiben die Wege der NPC-Anwesenheit. NPC-Absichten sind nie Anwesenheit (.281).
- Eine Kreatur mit `present: true` ist am Aufenthalt ihrer Stelle anwesend, eine Fernsichtung nicht beim PC.
- Angriff und Feindseligkeit bleiben unabhängig (`attack_commitment`). Die Ortsbindung erzwingt nie einen Kampf.
- **Anwesenheit beim Verlassen eines nie gebuchten Ladens** (User08 M63): Sie wird über die X-Regel 3.6/1 gelöst. Der Laden wird beim Betreten gebucht, das Verlassen ist ein `exit`-Schritt (E3). Mit archivierten Antworten bleibt der Fall ein bekannter Altbefund.

---

## 6. Verantwortungs- und Rückbaumatrix

**Entscheidungsstufen**
- **behalten:** unverändert
- **integrieren:** bleibt, wird vom Auflöser aufgerufen oder erweitert
- **ersetzen:** Verantwortung wandert in Schritt oder Auflöser; die alte Funktion entfällt nach Abnahme
- **entfernen:** nach nachgewiesener Gleichwertigkeit, nur in E4

| Mechanismus (Pin) | Heutige Verantwortung | Entscheidung | Etappe | Übernimmt |
|---|---|---|---|---|
| `stepFields`/`stepOf`/`stepsOf` (`movement.js:41–72`) | Art, Dungeon, Umfang des Schritts | integrieren (+`relation`, `mark`, `focus`, `search`, `scope` für alle) | E1 | Schritt |
| `allowedArrival`/`onTheWay` (`movement.js:282–332`) | erlaubte Ankunft je GO | integrieren als Kern von `endsOf` für `reach`/`enter`/`continue`; `onTheWay` in Siedlungen nur offenes Gelände | E1/E2 | Auflöser 4.2d |
| `localReach`/`localRestricted` (`movement.js:35–40`) | Reichweite der Annäherung; Schutz von Dungeon/Population | ersetzen durch `scopeOf` (Schutz bleibt als Grenze) | E1; entfernen E4 | 3.3 |
| `GATE_WORDS`, `entersThisDungeon` (`movement.js:25`, `commands.js:585`, `937`, `1014`, `1076`, `1121`), `ENTER` (`sections.js:97`) | Wortlaut: Tor gegenüber Eintritt | ersetzen durch `relation` (HUD/P); bis E3 nur im Adapter | E3; entfernen E4 | 3.2 |
| `reportedEndpoints`/`reportsEndpoint`/`journeySection`/`sectionReport` (`movement.js:102–226`) | Endpunkt je GO aus X | integrieren in Schrittzuordnung (Phase 1) | E1 | 4.1 |
| `newPlaceScope` (`movement.js:229–264`; Aufruf `extract.js:715`, `world.js:339`) | Elternort neuer Habitatteile aus `scope` | ersetzen durch I5 im Auflöser | E1; entfernen E4 | 4.3 |
| `reportPlaceIdentity` (`movement.js:138–196`) | Namenskonsistenz; Aliasbindung ans Tor | Namenskonsistenz behalten; Aliasbindung ersetzen durch I3 | E2; Alias entfernen E4 | 4.3 |
| `gateAlias` (`movement.js:266–273`) | Regex „entry tunnel …“ | ersetzen (I3) | E2; entfernen E4 | 4.3 |
| `reportedContinuation` (`travel_continuation.js:80–160`) | Ankunft ohne GO aus Wortlaut rekonstruieren | Annäherungszweig: ersetzen (E1); Handelszweig: ersetzen (E2); übrige Zweige: ersetzen durch Planner-Schritt (E3) | E1–E3; entfernen E4 | Schritt, Auflöser |
| `ordinaryChoice`, `localApproach`, `travelFrame`, `holdPosition`, `assisted`, `follows`, `localMotion`, `lodgingWords` (`travel_continuation.js:10–79`) | Wortlisten für Planner-Lücken (K3, D3-Zimmer, Führung, Bedingung, „ich bleibe“) | ersetzen durch Planner-Vertrag (`relation`, `after`, `guide`, kein Schritt bei „bleiben“) | E3; entfernen E4 nach Messung | 7 |
| Fortsetzungsgrenzen (`world.js:1724–1736`), `localDetail` (`world.js:520`, `1806`) | Grenzen der rekonstruierten Fortsetzung | ersetzen (Enden, Rückfallregel) | E1; entfernen E4 | 3.2, 3.5 |
| `tradeWalk` (`commands.js:2569–2591`) | Austritt + Suche als eine Aufgabe; Zeilen; Suchzeit einmal | integrieren als Schritt `exit` + `search.trade`; FINDS bleibt | E2 | Schritt |
| `tradeWalkEnd`, `otherShop`, `metInside` (`world.js:551–597`) | Ende außen/innen; anderer Laden; Drinnen per Wortlaut | ersetzen: Enden von `exit`/`search`; `otherShop` durch `onTheWay` (offenes Gelände); `metInside` durch X-Regel 3.6/1 + `narratedEvent` | E2; entfernen E4 | 3.2 |
| Firewall `no_go` (`firewall.js:432–443`) | Ankunft nur mit eigener Wahl oder belegtem Zwang | behalten; liest ab E1 „es gibt einen Schritt“ (`gos` einschließlich Annäherung und Suche) statt `go`/`roam`; `continuation` bis E4 | E1 | – |
| Firewall-Auth-Abbildung (`world.js:141`) | `go`/`roam` → Firewall | integrieren (`go: gos.length > 0`; `roam` entfällt aus der Abbildung) | E1 | – |
| `auth.roam` (`commands.js:889`, `919`, `1355`) | Suche, Sammeln, Erledigung und Weiterreise erlauben jede Ankunft (B12) | ersetzen: Suche/Sammeln/Erledigung erzeugen einen Schritt `search` mit `scope`; Weiterreise ist Schritt `continue`; `roam` verliert seine Ortswirkung (Zeit- und Sammelregeln bleiben über `auth.gather`/`timeCap`) | E1 | 3.2 |
| `wayRefused`, `viaStop`, `trapsOnWay`, `encounterOnWay`, `livingGo`, `dungeonGo`, `sectionStep`, `sectionArrival`, `gateCheck`, `entryGroup`, `blockingHere` | Topologie, Zugang, Gebühr, Kapazität, Siegel, Fallen D9, Begegnungshalt, verschlossene Tür | behalten; Aufruf in 4.2e | – | – |
| `stopPlaceFor`/`stopAlias`/`bookLegPoint` (`world.js:1455–1500`) | PULSE-Halt und Unterwegspunkt | behalten; schreibt über `bookArrival` | E1 | 4.4 |
| PULSE (`pulse.js:284`, `316`, `323`; `pulseClaimLeg`, `pulseSought`, `goSought`, `settle`) | Fenster, Halt, Unterwegsereignis, Suche | behalten; Klasse aus dem Schritt, Adapter erhält heutige Art | E1 | – |
| Reisezeit, Untergrenze, `bookRoadTime`, `travel_time` (`world.js:2700–2767`) | Zeit und Regeneration | integrieren: Zeitklassen (4.5) | E1/E2 | 4.5 |
| `stepCompany` (`commands.js:451`), `companions` (`world.js:3361`), `arriveThrough` (`world.js:3769`), `following`, `entryGroup` | Mitreise je Schritt, Eintrittsgruppe | behalten; auch für `approach`/`search`/`exit` (heute `approach.followers`) | E1 | – |
| `travelsAlone` (`commands.js:400`, Regex) | „allein“ | ersetzen durch optionales Planner-Feld `alone` | E3; entfernen E4 | 7 |
| NPC: `admitPresence`, `met`/`knownAt`, `enter`/`leave`, `distinct_from` | Anwesenheit, Wiederbegegnung | behalten | – | – |
| Szenenbindung `sceneOf`/`sceneMatches` (`world.js:444–448`, `540–543`), `scene_context` (`world.js:1571–1583`) | Ort der Folgen | `sceneOf` ersetzen (5.1, globales `scene` ohne Autorität); `scene_context` behalten | E1 | 5 |
| Standpunkt `standpoint_evidence` (`world.js:2965–2990`), `narratedSummary` | Fokus mit Beleg | behalten für Standpunkte; keine Ortsautorität | – | – |
| D3: Firewall `lodgedHere`/`roomOfHere` (`world.js:147–160`, nur Ruleset 1), Planner 7e, `ordinaryChoice` (Zimmer) | Zimmer nur mit eigenem GO | Ruleset-1-Zweig behalten; Zimmerweg über Planner-Schritt (`reach`/`enter`); Wortlistenzweig entfernen nach Messung | E3/E4 | 7 |
| Lager (`camp.js:23`, `camp.approach`) | Lagerinspektion, Nahsicht | behalten; Ankunft am Lager über Schritt `approach` mit Ziel Lager | E2 | – |
| Quest-REACH (`objectives.js:120–140`), READY-Schutz (`r283_user23`) | Ziel rastet bei `scene.moved` ein | behalten unverändert; keine Umhängung von Orten | – | – |
| Gildenorte (`guild.js:947–955`, `habitatPlace`, Realm-Fallback) | Jagdorte | behalten; `anchor_place` ist ein getrennter Designpunkt, nicht Teil dieses Plans | – | – |
| Handelsdomäne (`placeTrade`, Öffnung, FINDS, Angebote je Begegnung) | Inhalt des Handels | behalten | – | – |
| Ortsbuch (`place_book.js:99`, `place_refs.js:18`, `known_routes.js:18`, `knownByName`) | Identität über ID/Namen, Rückfrage | behalten; Auflöser nutzt es (I1) | – | – |
| Features (`features.js`) | Hindernisse, Gefahren an Ort/Link | behalten; Anker können Links mit Feature sein | – | – |
| Fold (`engine.js:1333`), `persistView` (`persist_view.js:25`), Revisionen (`revisions.js:19`, `56`), `world_jobs.js`, `action_persistence.js` | Zustand aus Events, Speichern, Swipe, verspätetes X | behalten; neue Felder laufen über bestehende Events; Tests E1 | – | – |
| Swipe-Wiederverwendung (`runtime.js:858–860`) | gleicher Plan je Swipe | behalten (gewollt) | – | – |
| Extraktionsreparatur (`runtime.js:1255–1300`) | höchstens eine Reparatur bei unvollständig/ungültig | behalten; neue Felder optional | – | – |
| HUD (`travel_options.js:91`, `239`; `action_input.js:133`; `action_composer.js`) | gebundene Reiseoperationen | integrieren: setzt `relation` ausdrücklich; Link vom Außenknoten zum Innenraum erscheint als Option (heute über bekannte Wege) | E1/E2 | – |
| Planner-Regeln 7–7e, `LOCAL REACH`, `CURRENT HABITAT`, `atDungeonGate` (`planner.js:84–91`, `374–392`), `travel_frame` (`planner.js:302`, `745`) | Formwahl | ersetzen durch Beziehungsregeln + `MARKS` | E3 | 7 |
| X-Regeln (`extract.js:129–144`, `196`, `202`, `206`) | Meldung | integrieren (3.6) | E1/E2 | – |
| Narratorzeilen (`commands.js:965`, `1144–1228`, `2588`) | Auftrag an N | ersetzen durch `moveLine` (3.7) | E1/E2 | – |
| `implicitArrivals`/`applyExpected` (`world.js:1310–1342`, nur Nicht-C-Pfad) | historische Antworten | behalten, nicht anfassen (gemeinsam genutzter Code, Kanon §0) | – | – |

**Rückbauregel.** Eine Zeile wird erst in E4 entfernt, wenn zwei Nachweise vorliegen:
1. Ihre Schutzfälle und Positivfälle laufen über den neuen Weg in der Abnahme (10) grün.
2. Eine Suche im Code zeigt keine verbleibenden Aufrufer.

Bis dahin bleibt sie, und zwar ohne eigene Schreibwirkung: Ab E1 schreibt nur `bookArrival`.

---

## 7. Minimaler Modellvertrag

### 7.1 Felder

**Planner `go`** (E3). Alle neuen Felder sind optional; die bisherigen bleiben.

```json
{"seq":1,"type":"go","quote":"i walk into the den",
 "to":"<PLACES id>" | {"new":"<his words>"} | {"scene":"<focus>"} | null,
 "relation":"approach|enter|exit|reach|search|continue" | null,
 "mark":"<MARKS id>" | null,
 "after":"<short literal prerequisite>" | null,
 "guide":"<present guide id>" | null,
 "alone":true | null}
```

**Standard ohne `relation`:**
- `to.scene` → `approach`
- `within` → `search` (nur bis E3; danach entfällt `within`)
- sonst → `reach`

Für bekannte Ziele fordert der Vertrag nichts zusätzlich: Ursprung, Route, Tor, Gebühr, Zeit- und PULSE-Klasse ergänzt die Engine.

**Planner-Katalog:** neue Zeile `MARKS` (3.4). Die Zeilen `LOCAL REACH`, `CURRENT HABITAT` und der Torhinweis (`planner.js:387–392`) gehen in einer Beziehungsregel auf:

> „relation: approach = up to a standpoint or up to an entrance, he stays outside; enter = through an entrance into what lies behind it; exit = out of where he is; reach = to a place; search = follow a track or look around within this area; continue = on along his stored way. A way to something in MARKS names its id in mark.“

**Narrator:** eine Zeile je Schritt (3.7); keine neuen Pflichtangaben.

**Extractor:** `realizes` an `arrive`, `at` an `expected.approach` (3.6), vier Regelsätze. Keine neuen Pflichtfelder, keine neuen `expected`-Schlüssel.

**HUD:** setzt `relation` aus der gebundenen Operation. Kein Modellbezug, keine Bestätigungszüge.

### 7.2 Wann die Planner-Semantik selbst geändert werden muss

Ein Adapter genügt, solange die räumliche Bedeutung im Befehl noch steckt. Der Planner muss geändert werden (E3), wo sie verloren geht oder fehlt:

| Fall | Warum ein Adapter nicht reicht | Feld |
|---|---|---|
| Eintritt gegenüber Annäherung an einen **gezeigten** Eingang (User25 M21: „walk into the den“ → `{scene:"the den mouth upslope"}`) | Die Verengung steht schon im Planner-Output. Der Adapter bucht sicher die Außenseite; das Hineingehen braucht einen neuen Zug. | `relation: enter`, `mark` |
| Bezug auf einen Anker ohne Orts-ID | Fokus-Freitext identifiziert keinen Anker; die Eindeutigkeitsregel versagt bei mehreren Ankern | `mark` |
| Bedingte oder geführte Bewegung („after I get the key …“, „lead me to …“) | heute Wortrekonstruktion (`travelFrame`, `assisted`) | `after`, `guide` |
| Folgen, Zimmerweg, Verlassen (K3: U11 M17, U08 M63; D3) | heute fehlt der Befehl, Wortlisten kompensieren | Planner-Regel: das ist ein Schritt (`reach`/`exit`) |
| „allein“ | heute Regex (`travelsAlone`) | `alone` |
| Tor gegenüber Eintritt bei Dungeon-ID | heute `entersThisDungeon`/`GATE_WORDS` | `relation` |

Alle Felder sind optional, damit eine Planner-Antwort ohne sie gültig bleibt. Es entsteht kein Planner-Wiederholungsaufruf; `travelFrame` hat das schon so gehandhabt.

---

## 8. Umsetzungsplan

Die Etappen bauen aufeinander auf. Jede endet mit einem Commit-/Push-Stand auf dem Entwicklungsbranch, gezielten Tests nach der [Abnahmestrategie](../01_ARBEITSWEISE_GPT_CODEX.md#abnahmestrategie) und einer kurzen Etappennotiz. Die Gesamt-Release-Abnahme folgt einmal am Ende (E4).

### E0 – Abnahmegerüst (kein Produktverhalten geändert)

**Ziel:** Das Soll steht **vor** dem Test fest und ist über den produktiven Datenpfad prüfbar.

**Module und Schnittstellen**
- Neues Testhilfsmodul `tests/helpers/movement_chain.js`. Es verallgemeinert `run()` aus `tests/replay/location264.test.js`. Pro Zug durchläuft es:
  1. `runtime.prepareGenerationAsync` mit Planner-Mock;
  2. `processReplyAny` + `runExtraction` mit Extractor-Mock (Parser und echte World-Buchung);
  3. `host.foldChat`, dann `persistView` → JSON → Fold (Gleichheit);
  4. Vorbereitung des **nächsten** Spielerzugs: Narratorblock `WHERE`, HUD-Optionen aus `travelOptions`, `scene.present`.
- **Fixtures** `tests/replay/movement/*.json.gz` mit Präfixen der Originale U16, U17 (bestehend), U19, U21, U23, U24, U25 und ihren archivierten P-/X-Antworten.
- **Aufbau:** Jede Fixture wird vom Kampagnenanfang über den **aktuellen** Laufzeitweg neu aufgebaut, mit den archivierten Antworten wie in `location264`. Sie wird nicht aus archivierten Events gefaltet; sonst fehlen neue Felder wie `seen_at`, und es gibt ohnehin keine Migrationspflicht (Kanon §0).
- **Vertragsvarianten:** zusätzlich synthetische P-/X-Antworten im neuen Vertrag, als solche gekennzeichnet (`synthetic: true`).

**Verantwortung:** neu ist allein die Abnahmeprüfung; nichts entfällt.

**Tests:** alle Fälle aus 10.2 als Testfälle. Erwartetes Rot auf .284 nur bei A1, A2b, A3a, A14 und A16, mit dokumentiertem Grund. Alle Schutzfälle grün.

**Abschluss:**
- Die Soll-Tabelle ist vom Nutzer bzw. GPT-Review bestätigt.
- Das Gerüst läuft auf .284 mit dem erwarteten Rot/Grün-Muster.

**Risiko:** Fixtures aus archivierten Antworten können fehlende Reparaturantworten enthalten (Work-Gegenreview §3). Gegenmaßnahme: Wo ein Original eine Reparatur hatte, ist sie Teil der Fixture (wie `location264` M20) und markiert.

### E1 – Ein Beleg, ein Auflöser, lokale Bewegung und Szenenbindung

**Ziel:** User25 (M18 beide Fassungen, M21/M22 beide Fassungen), User21 M55, User16 und Tresen laufen über den neuen Weg. Alle anderen Bewegungen laufen **verhaltensgleich** über denselben Auflöser; die einzigen Abweichungen sind V1–V4 (2.1).

**Module und Schnittstellen**

| Modul | Änderung |
|---|---|
| `movement.js` | `stepFields` → +`relation`, `mark`, `focus`, `search`, `scope` für alle; neu `scopeOf(state, step)`, `marksOf(state)`, `endsOf(state, step)`, `allowedEnd(state, step, placeId, {fresh, reported})` → `{ok}` \| `{outside: id}` \| `{standpoint}` \| `{refuse, why}`; `stepEnds(answer, state)` (ersetzt `reportedEndpoints` in der Zuordnung) |
| `commands.js` | ein Erzeuger `moveStep(s, c, ctx)` für `go`, Annäherung, Habitat-Erkundung, `activity search/gather/errand` (Ortswirkung); Adapter 3.9; `moveLine` (3.7) für `approach`/`search`; `auth.approach` nur noch als abgeleitete Leseansicht des Schritts für `tradeWalk` und die Standpunktlogik, bis E2 diese Leser umstellt |
| `world.js` | `resolveArrival` (4.2) und `bookArrival` (4.4) aus dem heutigen `case 'arrive'` herausgelöst; Szenenbindung 5.1 (`sceneOf` ohne globales `scene` bei Ankunft); Zeitklasse `scene`; Firewall-Auth-Abbildung `go: gos.length > 0` |
| `extract.js` | `arrive.realizes`; `expected.approach.at`; Regelsätze 3.6/2–4; `newPlaceScope` aus Parser (`extract.js:715`) und `applyWorld` (`world.js:339`) herausnehmen (I5 im Auflöser) |
| `catalog.js` / `interpret.js` | `MARKS`-Zeile für P und X |
| Fold (`state.js`/Engine-Reducer) | `thread.seen_at`, `place.realizes` |
| `persist_view.js` | neue Felder erhalten |
| `travel_continuation.js` | Annäherungszweig in `reportedContinuation` stillgelegt (der Auflöser übernimmt), **außer** in Verbindung mit `tradeWalk`, der bis E2 unverändert bleibt; übrige Zweige unverändert |

**GO-Annahmen der Konsumenten.** Konsumenten von `auth.gos`, die GO-Semantik annehmen, lesen ab E1 die Beziehung:
- Firewall-Abbildung (`world.js:141`);
- Etappe/`leg` und PULSE-Etappe (`world.js:1410–1450`; Etappen nur aus `reach`/`enter`/`exit`/`continue`);
- Zeituntergrenze (`world.js:2757–2767`; nicht für Zeitklasse `scene`);
- `goStepAt`, `missingArrival` (`world.js:733`; nur Schritte mit `expected`-Typ `go`);
- `expectedKeys` (Annäherungen behalten den Typ `approach`).

Die vollständige Konsumentenliste steht in R12.

**Neue Verantwortung:** Auflöser (Enden, Kürzung, Anker, Rückfall), Szenenbindung, lokale Zeitklasse.

**Entfallende Verantwortung:**
- Annäherungszweig der Fortsetzung, `localDetail`, Fortsetzungsgrenzen für Annäherungen;
- `newPlaceScope` im Parser;
- Ortswirkung von `roam`.

**Abhängigkeit:** E0.

**Tests**
- Gerüstfälle A1–A3, A5 (Tresen), A6, A7, A8, A12, A13.
- Invariantentest 4.6.
- Bestehend: `location264`, `user19_269`, `r277_local_go`, `user16_scene`, `campaign_current`, `continuity211_revisions`, `action_persistence`, `patch10b4c2_world_jobs`, `pulse_*`.
- `npm run test:core`, `npm run test:replay` mit begründeten Einzelabnahmen.

**Messbarer Abschluss**
- A1–A3 grün mit Original-P/X **und** Vertrags-X.
- Kein neuer Reparaturaufruf auf den Originalfixtures (Zahl der `extract_repair` je Zug unverändert).
- RNG-Folge der Adapterformen gleich (10.4).
- Alle E0-Schutzfälle grün.

**Rückfallrisiken**

| Risiko | Gegenmaßnahme |
|---|---|
| Rückfallregel bindet Folgen am falschen Standpunkt | nur Außenknoten, gleiches Gebiet; Test A1c |
| `cPath` geht verloren | Invariante |
| Replay-Abweichungen | Einzelabnahme mit Fingerabdruck |

### E2 – Bekannte Ziele, Tore, Dungeons und Handelsweg auf demselben Auflöser

**Ziel:** Alle `reach`/`enter`/`exit`/`continue`-Schritte nutzen Enden und Identitätsregeln. Die Torbindung erfolgt über die Tor-ID, der Handelsweg ist ein Schritt. Abweichungen: nur V5–V7 (2.1).

**Module und Schnittstellen**

| Modul | Änderung |
|---|---|
| `commands.js` | Go-Handler auf `moveStep`; `way_in`/`gateFirst` → `relation: approach` mit Ziel Tor; `tradeWalk` → Schritt `exit` + `search.trade` (FINDS unverändert); `moveLine` für alle Beziehungen |
| `movement.js` | `onTheWay` in Siedlungen nur offenes Gelände (ersetzt `otherShop`); I3 (Tor-ID/`realizes` = Wurzel), Aliasbindung nur noch Rückfall mit Diagnose |
| `world.js` | `tradeWalkEnd`/`metInside`/`otherShop` stillgelegt (Enden von `exit`/`search`, X-Regel 3.6/1); Zeitklassen `local`/`road` aus dem Schritt; Leser von `auth.approach`/`auth.tradeWalk` auf den Schritt umgestellt |
| `action_input.js` / `travel_options.js` | HUD setzt `relation` ausdrücklich |
| `extract.js` | Regelsatz 3.6/1 („inside only“) und Tor-ID |
| `camp.js` | Lagerankunft über Schritt `approach` |

**Neue Verantwortung:** Torbindung über ID; ein Haltregelwerk für Siedlungen.

**Entfallend:** Handelszweig der Fortsetzung; `tradeWalkEnd`, `otherShop`, `metInside` (stillgelegt, Entfernung in E4).

**Abhängigkeit:** E1.

**Tests**
- Gerüstfälle A4 (U24 alle Varianten), A9 (U17 Kette + P2-Varianten), A10 (U23), A11 (Reisen, Halte, Party, D3, Tore), A14, A15.
- Bestehend: `r283_user24`, `r283_user23`, `user08_entry_board`, `fix181_pulse_road_stop`, `b278_travel`, `r280_travel`, `r281_dungeon_way`, `r277_gate_group`, `k279_party`, `r280_party`, `c6651_lodging`, `location190_*`, `pilot01_k1_dungeon_entry`.
- `npm run test:core`, `npm run test:replay`; bei Hostbezug gezielt `smoke:st:isolated --mode` für HUD-Reise.

**Messbarer Abschluss**
- Positivfälle grün, Schutzfälle grün.
- Zeit für Siedlungs-GO und Handelsweg unverändert (15 bzw. 10 + 15 Minuten).
- HUD-Reisen 100 % unverändert gebucht.

**Rückfallrisiken**

| Risiko | Gegenmaßnahme |
|---|---|
| X nennt die Tor-ID nicht | Aliasrückfall bis E4; Diagnosezähler |
| strengere Haltregel in Siedlungen lehnt einen legitimen Halt in einem Gebäude ab | gilt nur in Siedlungen; Unterwegs-Halte im Land (Schrein, Herberge) bleiben (`location264` Test 5) |

### E3 – Planner-Vertrag

**Ziel:** Der Planner liefert die Beziehung und Anker selbst. Die Wortlistenkompensation wird überflüssig.

**Module und Schnittstellen**
- `content/commands.json` (`go`: `relation`, `mark`, `after`, `guide`, `alone`); `within` entfällt nach Umstellung.
- `planner.js`: Regeln 7–7e (`planner.js:84–91`) neu, `MARKS`-Kontext, Wegfall von `LOCAL REACH`/`CURRENT HABITAT`/Torhinweis und `travel_frame`.
- `interpret.js`/Schema; `commands.js` liest die Planner-Felder vor dem Adapter.

**Neue Verantwortung:** semantische Beziehung im Planner.

**Entfallend:** `travel_frame`-Pfad, `ordinaryChoice`/`localApproach`/`travelFrame`/`holdPosition`-Nutzung (stillgelegt).

**Abhängigkeit:** E1, E2.

**Tests**
- Planner-Vertragstests (Schema, Beispiele je Beziehung).
- Gerüstfälle mit Vertrags-P: A1b, A16 (K3: U01 M73, U11 M17, U15 M125, U08 M63).
- Moderne Replays (`npm run test:replay`).
- Promptlänge P (Token) vor/nach dokumentieren.

**Messbarer Abschluss**
- Alle Gerüstfälle mit Vertrags-P grün.
- Keine Planner-Wiederholungen durch neue Felder.
- Promptzuwachs P ≤ dem Wegfall der ersetzten Zeilen plus `MARKS` (gemessen).

**Rückfallrisiko:** Die Planner-Qualität unter freier Sprache ist offline nicht messbar [ANNAHME]. Eine natürliche Abnahme nur nach gesonderter Freigabe (10.5).

### E4 – Rückbau und Abschlussabnahme

**Ziel:** Keine alten Buchungswege bleiben bestehen.

**Entfernen** (nur nach Nachweis laut Rückbauregel 6):
- `reportedContinuation`, `ordinaryChoice`, `localApproach`, `travelFrame`, `holdPosition`, `assisted`, `follows`, `localMotion`, `lodgingWords`;
- `tradeWalkEnd`, `otherShop`, `metInside`, Fortsetzungsgrenzen, `localDetail`;
- `newPlaceScope`, Aliasbindung in `reportPlaceIdentity`, `gateAlias`;
- `GATE_WORDS`/`entersThisDungeon`/`ENTER` (Bewegung), `travelsAlone`;
- `localReach`/`localRestricted`, `auth.approach`/`auth.tradeWalk`/`auth.continuation`;
- Ortsautorität des globalen `scene`.

**Tests:** einmal `npm run test:release` und `npm run smoke:st:isolated` am Abschlussstand; Replay-Referenz `--rebase` erst, wenn nichts offen ist.

**Abschluss:**
- Die Codesuche findet keine Aufrufer der entfernten Funktionen.
- Die gesamte Abnahme (10) ist grün.
- Die Etappennotiz und der Kanonabgleich [N3] sind vorbereitet.

**Rückfallrisiko:** Eine verdeckte Abhängigkeit (z. B. Narrator-Zeilen, die `auth.approach` lesen, `context.js`) bricht. Gegenmaßnahme: Codesuche nach allen Feldnamen vor dem Entfernen; die Konsumentenliste ist in 9 genannt.

---

## 9. Risiken und Gegenmaßnahmen

| Nr. | Risiko | Wirkung | Gegenmaßnahme | Art |
|---|---|---|---|---|
| R1 | X lässt `realizes` weg | Außenknoten wird nicht angelegt | Eindeutigkeitsregel; sonst Standpunkt mit Folgen am Ursprung (kein Verlust) | [PLAN] |
| R2 | `auth.c` geht beim Umbau verloren | Szenenschutz fällt still aus | Invariante 4.6, Dauertest | [PLAN] |
| R3 | Zeitklasse `scene` ändert bekannte Zeiten | Uhr und Regeneration | nur `approach`/`search`; Siedlungs-GO und Handelsweg unverändert getestet | [PLAN] |
| R4 | PULSE-Klasse weicht ab | andere Zufallsfolge | Adapter erhält heutige Art; RNG-Gleichheitstest | [PLAN] |
| R5 | Replay-Referenz (.282) zeigt Zustandsabweichungen | Abnahmeaufwand | Einzelabnahme mit Fingerabdruck; nur erwartete Fälle | [IST]-Verfahren |
| R6 | Ankerbindung über Swipe/Revision doppelt | Dublette | Bindung als Teil von `place.created`; Revisions-/Swipe-Test A13 | [PLAN] |
| R7 | Neue Narratorzeilen ändern die Erzählung | Modellverhalten | offline nicht prüfbar [ANNAHME]; natürliche Probe nach Freigabe | – |
| R8 | Planner-Vertrag verschlechtert andere Befehle | Fehldeutungen | Vertragstests, moderne Replays, Promptmessung; Felder optional | [PLAN] |
| R9 | Rückbau vor Planner-Abdeckung | K3-Rückfälle | E4 erst nach E3-Nachweis | [PLAN] |
| R10 | Globales `scene` ohne Autorität | Fernbeobachtungen falsch verortet | wirkt nur bei Antworten mit Ankunft; reine Fernbeobachtung wie heute | [PLAN] |
| R11 | Suchgrenze (B12) lehnt bisher gebuchte Suchziele ab | Spielreibung | Gebiet großzügig (Habitat, Siedlung); [N2]; Diagnosezähler | [PLAN] |
| R12 | Verdeckte Konsumenten von `auth.approach`/`tradeWalk`/`roam`/`go` | Brüche | Konsumentenliste [IST] (Suche nach Feldnamen, enthält auch gleichnamige Felder wie `camp.approach`): `action_input.js`, `action_composer.js`, `context.js`, `turn.js`, `commands.js`, `extract.js`, `features.js`, `camp.js`, `planner.js`, `travel_continuation.js`, `world.js`, `settlement.js`, `util.js`, `runtime.js`, `firewall.js`, `state.js`, `living.js`, `known.js`, `private_jobs.js`, `validate.js`, `ui/model/turn_changes.js` | [IST] |

---

## 10. Verbindliche Abnahme

### 10.1 Grundsätze

- **Soll vor Test.** Das Soll steht vor dem Test fest, aus Originalwahl und Kanon (Work-Gegenreview §6).
- **Datenpfad.** Jeder Fall läuft über den produktiven Pfad (E0-Gerüst): Planner-Mock → Commands/PULSE → Narratorblock → Extractor-Mock → Parser → World → Fold → Speichern/Laden → nächster Zug. Isolierte World-Tests sind Zusatzbelege, keine Abnahme.
- **Zwei Antwortsätze je Fall,** wo der Vertrag sich ändert:
  - **Original** (archivierte P-/X-Antworten): muss das Soll oder den dokumentierten sicheren Teilerfolg erreichen.
  - **Vertrag** (synthetisch, gekennzeichnet): muss das volle Soll erreichen.
- **Geprüft wird je Fall:**
  - Orts-ID und Seite;
  - `scene.present` und `focus`;
  - Features/Links;
  - Uhr (Minuten), `rng.n` und `pulse.rolled`;
  - Inventar und Münzen;
  - Quests (inkl. REACH/READY);
  - Ablehnungen (Primär und Abhängige);
  - Narratorblock und HUD des nächsten Zugs;
  - Foldgleichheit nach `persistView`/JSON.

### 10.2 Fallkatalog

| Nr. | Fall (Quelle) | Eingabe | Soll | Schutz / Negativkontrolle |
|---|---|---|---|---|
| **A1a** | User25 M21/M22, gewählte Fassung (`user-20261203-033638-284`, Präfix bis M21) | P `{scene:"the den mouth upslope"}`+`within`; X Original | **Original-X:** `thread.t8.1` ist der einzige offene Anker → Baumund `site` (Kind des Habitats, `realizes: thread.t8.1`) gebucht; `fallen slab` (Hindernis am Link), `cracked overhang` (Gefahr), Link Baumund↔Bauinneres (Innenraum bekannt, nicht besucht), Thread bleibt; Uhr +3 Min. (keine 15, nach [N1]); PULSE `obstacle` wie im Original; 0 Ablehnungen außer unabhängigen; nächster Zug: HUD bietet den Weg ins Innere, blockiert durch die Platte | Bauinneres nicht betreten; keine Wölfe beim PC; kein Kampf |
| **A1b** | wie A1a | P-Vertrag `relation: enter`, `mark: thread.t8.1`; X-Vertrag mit `realizes`, `expected.arrived: false`, `at` = Baumund | gleiches Ergebnis; Narratorzeile `GOES IN` | X-Variante „nur Innenankunft, Baumund nicht gemeldet“ → kein Baumund-Ort erfunden, PC im Habitat (Standpunkt), Innenfolgen verworfen; Variante mit dem Baumund als deklariertem Elternort des Innenraums → Baumund gebucht (Kürzung 3.5/2) |
| **A1c** | wie A1a, Folgezug | „I squeeze past the slab into the den“ | `attempt` auf `fallen slab` (pass); bei Erfolg `enter` → Bauinneres (erster Besuch), Anwesenheit dort nach X; bei Misserfolg außen | Ohne `attempt` erzählte Passage → gekürzt auf Baumund |
| **A2a** | User25 M22, erste Fassung | P Original; X Original (Ankunft = Habitat, Passage, Gefahr, Fakten, Thread-Update) | PC im Habitat mit Standpunkt; Link zum Bau unter dem Stein, Gefahr, Fakten; `thread_change` bleibt unabhängig abgelehnt | kein neuer Außenknoten (X meldet keinen) |
| **A2b** | Swipe-Wechsel M22 gewählt ↔ erste | Revision | je aktive Fassung ihr Zustand; Rückkehr stellt exakt wieder her; Ankerbindung nur in der gewählten Fassung | keine Dublette, kein Restort im HUD |
| **A3a** | User25 M17/M18, erste Fassung | `activity search` (→ `search track`); X Original (Bau `wilderness`, 2 Wölfe + Jungtier, globales `scene` = Habitat) | Bau gebucht; 3 Wölfe anwesend am Bau, `aware`; `hostile` → `attack_commitment` abgelehnt; kein Kampf | Variante ohne Bewegungsberechtigung → keine Wölfe, kein Ort (P3 Variante 3) |
| **A3b** | User25 M18, gewählte Fassung | wie oben | Habitat mit einem Wolf am Rissplatz; M19/M20 Kampf wie Original | – |
| **A4** | User24 M55–M62 (`user-20261202-204327-283`) | M55 `{new:"a public bath"}`; M59 Zahlung; M61 Ausgang + Suche | M55 Bad gebucht; M59 keine Ankunft im Privatraum (kein Schritt); M61 Physiker-Laden drinnen mit Händler (R1), Uhr wie heute; Außenvariante bucht Straße; geschlossener/unpassender Laden → draußen; „nur fragen“ → kein Abmarsch; ausdrückliches Bleiben → kein Schritt | Ausgang ohne Suche erlaubt keine freie Händlerwahl |
| **A5** | User22/User23 M7, Tresen | `{scene:"the counter"}` | Standpunkt, keine Orts-ID; Registrierung läuft | erzählter Gang ins Hinterzimmer → abgelehnt |
| **A6** | User16 M35/M37 (`user-20261126-233937-220`) | Original `{new:"toward the voices"}` / Vertrag `approach` | Original: Ablehnung des Stollenmunds im Dungeon (wie heute, Schutz); Vertrag: Standpunkt außen, zwei Goblins sichtbar (`sight_at`), kein Eintritt (Assertions wie `user16_scene.mjs`) | kein Dungeoneintritt über Zugehörigkeit |
| **A7** | User19 M19–M22 (`user-20261129-004725-268`) | Original | M20: Bau als Umweg, Weg nach Mossback abgelehnt; M22: kein Mossback-Eintritt | Vertragsvariante „Treppe im Bau, unbekanntes Dahinter“ → neuer Innenraum als Kind des Baus, nie Dungeonabschnitt |
| **A8** | User21 M55 | `{scene:"the mound …"}` (`within` eigene Linie) | Standpunkt, kein neuer Ort, Ghul in der Szene (`r277_local_go`) | Fokus in fremdem Ort → `CANNOT GO` |
| **A9** | User17 M15–M22 (Fixture `location264`) | Originalkette (mit markierter M20-Reparatur) | M16 Straßenhalt + `approaching`; M18/M20 Dungeonwurzel, kein Kapellenort; M22 `l1_s1` mit Begegnung | Vertrags-X „anders beschriebene Kapelle“ + `at` = Wurzel → keine Dublette; echter fremder Schrein mit `arrived:false` → echter Halt (Test 5) |
| **A10** | User23 M13–M27 (`user-20261202-141141-283`) | HUD-Reisen | M16 exakt `realm.duskreach.the_plots_…`; `quest.ready` für den Grenzstein abgewiesen; M19 Abgabe verweigert; M22 REACH an `loc.ashbridge.verge`; M27 abgeschlossen | keine Umhängung, keine REACH-Erfüllung über Abstammung |
| **A11** | Reisen und Zugang (bestehende Tests) | – | PULSE-Halt und Unterwegsereignis (`fix181`, `b278`, `r280_travel`); Mitreise, Alleingehen, Zurückbleiben (`k279`, `r280_party`); D3 Zimmer nur mit eigenem Schritt (`c6651_lodging`); Tor geschlossen/Gebühr/voll: Reise bis zum Tor, kein Eintritt (`r277_gate_group`, `pilot01_k1`); D9-Fallen in Wegreihenfolge | – |
| **A12** | Mehrortantwort (synthetisch) | GO mit zwei Etappen | Übergabe am Ursprung bleibt; Sichtung unterwegs nicht beim Händler; Händler am Ziel | Etappe 2 scheitert → Übergabe, Zeit und Sichtung bleiben, Händler und Zielgegenstand nicht |
| **A13** | Revision, Swipe, Speichern | A1a/A3a | `persistView` → JSON → Fold gleich; Swipe-Wechsel M18 und M22 exakt reversibel; verspätete Extraktion einer alten Generation schreibt nicht (`patch10b4c2_world_jobs`) | – |
| **A14** | Suche mit Gebietsgrenze (B12; synthetisch) | `activity search` im Habitat; X meldet Ankunft in einer anderen Siedlung | abgelehnt; Folgen dort verworfen | Suche im Habitat → Bau erlaubt (A3a) |
| **A15** | Siedlungshalt (synthetisch) | GO zu Laden A; X meldet Laden B derselben Stadt | abgelehnt (ersetzt `otherShop`) | Straße/Platz als Halt erlaubt |
| **A16** | K3 (U01 M73, U11 M17, U15 M125, U08 M63) | Original: leere Befehle | Original: weiterhin `no_go` (Schutz); Vertrags-P: Schritt (`reach`/`exit`), Ankunft bzw. Anwesenheitstrennung | eine bloße Frage oder Zustimmung einer NPC → kein Schritt |

### 10.3 Erfolgsmaßstab

| Maßstab | Prüfung |
|---|---|
| Gewählte, zulässige Wege werden gebucht | A1–A4, A6–A10 positiv |
| Verbotene Wege bleiben verboten | alle Negativkontrollen |
| Keine falschen Orts- oder Figurenidentitäten | A3, A9, A10, A13 |
| Keine zusätzlichen normalen Spielerzüge | A1a bucht ohne Folgezug; A4 ohne Zusatzzug |
| Keine neuen Fehler bei funktionierenden HUD-/Freitextwegen | HUD-Reisen der Fixtures und `campaign_current` unverändert |

### 10.4 Messgrößen

- Zusätzliche Provideraufrufe je Bewegungszug (`extract_repair`/`extract_recovery`, Planner-Wiederholungen): Originalfixtures **unverändert**.
- Zusätzliche Spielerzüge bis zum gewählten Endpunkt: für A1a/A3a/A4 **0**.
- Abhängige Ablehnungen: nur Folgen am tatsächlich unerreichten Ort.
- RNG: `rng.n` nach dem Zug für alle Adapterformen gleich wie auf .284, außer in dokumentierten Sollabweichungen.
- Zeit: Minutenbuchung je Fall wie im Soll.
- Rohzahlen grüner Tests sind kein Maßstab.

### 10.5 Natürliche Abnahme

Erst nach E4 und nur nach gesonderter Freigabe:
- persönliche Probe mit getrennt protokollierten freien Wegen und HUD-Wegen;
- Zielgröße: Spielbarkeit, keine Fehlerquote.

---

## 11. Notwendige Nutzerentscheidungen

| Nr. | Frage | Empfehlung | Warum eine Entscheidung nötig ist |
|---|---|---|---|
| **N1** | Lokale Wegzeit bei Annäherung und Suche im selben Gebiet | erzählte Minuten bis 15, keine Mindestzeit | heute bucht eine Annäherung keine Wegzeit, ein GO mindestens 15; Zeit ist Spielregel (.219 Regeneration) |
| **N2** | Suche **ohne** Wegwahl in einer Siedlung (`activity search` nach einem Händler, schon draußen) | wie ENT-400: offenes Gelände der Siedlung oder **ein** passender offener Betrieb; nie außerhalb der Siedlung; bloße Erkundigung ohne Schritt | Kanon D3 sagt „Händlersuche bewegt ihn nie“, ENT-400 erlaubt den passenden Laden für Ausgang + Suche; der Code erlaubt heute jede Ankunft (B12) |
| **N3** | Redaktionelle Kanonnachführung nach Abnahme | .190 „Tor ist nicht innen“: „dessen **gewählte Beziehung** bis zum Eingang reicht“ statt „dessen Worte“; .277 R2-08 um „Standpunkt am Anker = Außenseite“ ergänzen; D3 mit ENT-400/N2 abgleichen | Kanonänderungen nur mit Nutzerbeschluss; inhaltlich keine neue Regel |

Nicht Gegenstand dieses Plans und ohne Entscheidungsbedarf: strukturelle Verknüpfung von Gildenorten (`anchor_place`), D3-Erweiterungen, neue Bestätigungsschritte.

---

## 12. Kennzeichnung offener Annahmen

- **[ANNAHME]** Das Modell nutzt `realizes`, `mark` und `relation` unter freier Sprache verlässlich. Gegenmaßnahme ohne Messung: Rückfallregeln und optionale Felder. Messbar erst mit natürlicher Abnahme.
- **[ANNAHME]** Der Promptzuwachs durch `MARKS` und Beziehungsregeln wird durch den Wegfall von `LOCAL REACH`/`CURRENT HABITAT`/Torhinweis/`travel_frame` ausgeglichen. Messung in E3.
- **[IST, nicht einzeln geprüft]** Die vier gebuchten Ortswechsel unter Suche in der Erhebung (B12) sind nicht einzeln auf Gebietsgrenzen geprüft. E0 prüft sie als Fixtures.
- **[IST, nicht nachgeprüft]** User11 M19 (.208) auf dem aktuellen Stand; Works Revisionsprobe (in A13 enthalten).
- Die vier Forschungsberichte bleiben die Fachquelle. Bei Abweichung gilt die korrigierte Fassung der Gegenreviews (1.2).
