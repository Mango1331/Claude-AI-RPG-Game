# Fachplan D · Die Klasse, die ich mir erspiele

> **Prüfstand 20.12.2026 · [ENT-524](../../ideenregister/REGISTER.md#ent-524)** · D1 B und D2 B. Wirkung und zwei qualifizierte Kampfquellen je Weg als Probe. Wunschplatz nur nach Verdienst. Long Lunge erhält bei entsprechender Entwicklung eine schützende Wahl. [Integration und Nachweise](GD5_INTEGRATION.md). Die folgenden Alternativen dokumentieren den ursprünglichen Plan. Neue Detailwerte sind vorläufig.

**Ziel.** Der Spieler kann schon vor dem Rangwechsel erklären, warum er eine Richtung einschlägt, welchen eigenen Versuch er als Nächstes unternehmen kann und was sich im Kampf tatsächlich ändert. Eine Absicht im Kopf darf die Wahl leiten. Das Spiel prüft, welche Erfahrung er wirklich gemacht hat.

[U37 und Paarversuche](GD3_ENTWICKLUNG.md) · [Laufbahn](GD3_LAUFBAHN.md) · [Gegenprobe mit Magie](GD4_GEGENPROBE_AD.md) · [Klassenforschung](../AVERETH_KLASSEN_UND_FAEHIGKEITSFORSCHUNG/03_ENTWICKLUNG.md) · [Progression B2/B3](../AVERETH_FACHPLAN_E_PROGRESSION_UND_WIRTSCHAFT.md) · [PROG-04](../../ideenregister/REGISTER.md#prog-04) · [ENT-251](../../ideenregister/REGISTER.md#ent-251)

## Ein sichtbarer Lernmoment

> **Long Lunge · du kämpfst präzise und beweglich.** In acht Kämpfen hast du gezielt getroffen, in sieben deine Beweglichkeit gezeigt. Für Eisen fehlt mir ein kraftgetriebener Treffer. Ein Langschwert würde dafür taugen, solange du es tatsächlich führst.
>
> **Heute** kannst du diese Technik noch üben. **Für die Entwicklung** fehlen dir noch die angezeigten PP bis P5. Die beiden Einsatzbelege liegen bereits vor.

Der erste Absatz verdichtet den U37-Befund vor i169, der zweite ist eine bedingte Musteranzeige. Die Anzeige nennt nur für den Spieler belegte Waffen und Techniken, andernfalls die **Art** der passenden Handlung. Keine angenommene Verfügbarkeit. Bei einem neuen Angebot zeigt sie den konkreten eigenen Unterschied etwa „Long Lunge P2 kostet 6 statt 7 STA, Maximum 120 statt 100, DEF unverändert“. Genau das leistet normales Swift im Test. Es gewann dort trotzdem kein zusätzliches der acht Duelle. Kosten und Reichweite müssen vor der Wahl erkennbar sein.

## D0 · Anzeige ohne Regeländerung

**Ist .326.** `src/v4/feats.js:noteContribution` kennt die tatsächlich geführte Waffenfamilie im Moment der Wirkung, `fightFeats` schreibt daneben für aktive Angriffstechniken (außer reinen Waffen- und Gegenstandsaktionen) die Rolle `offense`. `class_growth.js:directions` wertet diese Rolle mit Faktor vier für Iron, zählt auch bekannte Tags, Attribute und Taten, schneidet auf drei zu und kann für Hybrid die letzte Richtung ersetzen. So stützt ein magischer Angriff derzeit Iron. Eine andere Überschrift korrigiert die Auswahl nicht.

Im ersten Lieferteil `ui/model/growth.js:growthModel, growthOffers` um eine **rein lesende** Sicht aus `growthEvidence, directionReason, classDrafts` und `skill_growth.js:skillEvidence, skillDrafts, lineageText` ergänzen. Die echte Auswahl bleibt unverändert. Fehlt bei der bisherigen Iron-Wertung ein STR-Beleg, „allgemeine Angriffe mitgezählt“ zeigen. Keine erfundene Waffenpraxis. Bereits angenommenes Merkmal und neu mögliche Lernwege trennen. Keine Anfrage an ein Modell, kein versteckter Zug, keine Punkte aus der Vorschau.

- **Nach dem Kampf** höchstens eine veränderliche Zeile pro tatsächlich genutzter Technik. Etwa „Getroffen, Gegner für diese Technik zu schwach. Keine PP. Heute noch 60 Minuten Praxis möglich.“ Grund aus `skills.js:ppMissed`, Meisterschaft und Waffenangriff separat. Niemals unbekannte Gegnerstufen ausgeben.
- **Im Entwicklungsfenster** die stärksten aktuell belegten Wege, ihre letzten eigenen Belege und den nächsten fehlenden Schritt. Darunter alle erreichbaren Richtungen als bedingte Wege, keine zweite Angebotsliste. Eingeklappte Details mit Skalierung, Affinität, Kosten heute, Änderung nach Wahl, noch benötigten Belegen, realen Waffenanforderungen und Quellen. „Im Blick behalten“ sortiert zunächst nur die Ansicht.
- **Zum nächsten Einsatz** über vorhandene bekannte Reviere aus B mit belegtem Stufenband, Art und sichtbarer Gruppengefahr. F-Offensive braucht ein tatsächlich getroffenes Ziel ab eigenem Level minus vier und einen erfolgreichen überlebten Kampf. Bei überlappendem Band „kann passen“. Für E und spätere Regeln echte Prüffunktion auswerten. Kein Versprechen über Spawn, geheime Stufe oder künftige PP. Wer beim Hecht bleibt, behält die Beuteoption. Wer weiterzieht, kann einen wirksameren Lerngegner finden.
- **Aufwand** je Technik aus `promotionPp, affinityFor, ppAward, advancePp, practiceProgress` und `v4/growth.js:learningActivity` berechnen. Minuten bis zur nächsten Tagesgutschrift aus den bereits gebuchten `growth.session`-Teilen und `train_pp.min_minutes`. Weitere Tage als Minimum bei gleichbleibenden Bedingungen, keine garantierte Ankunftszeit. Der [Mitternachtsfall](GD5_R_BELEGE.md#anschlussprobe-mit-ankunft-und-praxis) zeigt, warum 60 Minuten über eine Tagesgrenze nicht zwingend eine Gutschrift ergeben. Die reine Abfrage darf den Handler nur auf einer Kopie ohne Commit als Prognose verwenden. Heute erschöpft, P5 erreicht und Waffe fehlt sind verschiedene Antworten.

## D1 · Fachkorrektur der Belege

**Regeländerung zur Entscheidung.** Für neue Kampagnen eine gemeinsame Auswertung je anerkannter Handlung. Den bisherigen Summenzähler für allgemeine Angriffe aus der Iron-Begründung entfernen. Die Klassifikation liest die im Kampf benutzte Definition einschließlich des **damaligen** Waffenkontexts. Körperlicher Schaden ist kein Beweis für STR. Das Anlegen im Atelier ist keine Anwendung.

1. `skills.js:noteUse, skillFightQualifies, fightProgress` und `feats.js:noteContribution` liefern Erfolg, Ziel, Wirksamkeit und tatsächlich benutzte Technik. Klassenpraxis bleibt grundsätzlich von der Vergabe neuer PP getrennt. Auch beherrschte Techniken können bei qualifizierter Nutzung Stil belegen. Reine Waffenaktionen behalten ihren bestehenden eigenen Erfolgsnachweis über `personalDefeats`, Waffenpraxis und Durchbruch. Keine neuen PP für sie.
2. `fightFeats → career.recorded → applyCareerEvent` um verdichtete Merkmale zu genau dieser Kampfquelle ergänzen. Beispiel `{source,actor,skill,weaponFamily,offhand,uses,positiveScaling,tags,effectKind,qualified,roles}`. Positive Koeffizienten aus tatsächlich wirksamer Definition, Ressourcenbezug und physische/magische Schadensart getrennt. Je `(actor,fight,role)` ein Beitrag, auch bei Mehrfachtreffer, Flächenangriff, Gegenangriff und zwei Skills. Rollen dürfen nebeneinander zählen. Vorhandenes `career.seen` für Idempotenz nutzen. Nur Zähler und erste/letzte belegbare Referenz pro Rolle und nötige Herkunft halten. Kein zweites vollständiges Kampftagebuch.
3. `class_growth.js:directions, growthEvidence, directionReason` verwenden dieselbe Belegliste wie die Vorschau. Konfigurierbare Rollen über validierte Prädikate auf Tags, benutzter Kraftquelle, Skalierung, tatsächlich ausgelöster Wirkung und Waffenfamilie. Keine Klassennamen im Filter, kein Nachtragen neuer Skilltags nur für die Oberfläche. Unbekannte oder widersprüchliche Rolle fällt aus und erscheint in der Inhaltsprüfung. Regeln und Merkmale auf passende tatsächlich nutzbare Effekte prüfen.
4. Vorhandene erarbeitete `career.feats` erklären Qualität mit `classQuality`. Gebuchte einschlägige Attributstaten und tatsächliche Punkteverteilung können passende belegte Wege priorisieren. Ein Startbonus ist keine investierte freie Wahl. Neue Taten aus E, rastloses Spiel oder bloßer Besitz einer Trophäe erscheinen allenfalls in der Chronik. Keine automatische neue Klassenqualität. Begleiter verdienen ihre eigene Entwicklung.

| Richtung | Praktisch erreichbar über | Was allein nicht genügt |
|---|---|---|
| Iron · martialisch | wirksamer STR-getragener Nahkampf mit realem Schwertschlag oder Martial-Technik mit STR-Anteil, auch als Rogue oder Mage | offensives Zaubern, bloß STR vergeben, leeres Ausrüstungsfeld |
| Swift · beweglich | tatsächliche Mobility-Anwendung oder wiederholt wirksame agile Martial-Technik mit positiver AGI-Skalierung und AGI über 5, etwa Quick Slash | ein angelegter leichter Gegenstand |
| Keen · präzise | wirksame Precision-Technik, belegter Schuss oder Präzisionswaffentreffer, geeignete rein agile Zieltechnik | jeder beliebige AGI-Anteil eines breiten Schlages |
| Arcane · magisch | eingesetzte Arcane-Technik mit MATK, auch physischer Thunderstone. Wirksame arkane Schutzpraxis separat kennzeichnen. | magische Waffe als Schmuck oder INT allein |
| Steadfast / Kontrolle | tatsächlich wirksamer Schutz, bewährte schwere Rüstung gemäß vorhandener Praxis bzw. konkret wirkende Control-Technik | Treffer eines Verbündeten oder bloße Kosten |
| Spellbound · gemischt | eigenständige belegte Waffen- und Zauberhandlungen, etwa Schwert und Arcane Bolt. Ein Hybridtreffer darf nicht beide Seiten allein freischalten. | Besitz beider Werkzeuge |
| Enduring · allgemein | bestehende allgemeine VIT-Option ab 5 mit wirklichem Nutzen | keine Behauptung über eine heroische Tat |

**Vorgeschlagene Auswahlregel zum Testen.** Zwei verschiedene passende Kampfquellen je spezialisierter Richtung wie im Versuch, Hybrid zwei je Seite. Ein Kampf darf beiden Seiten dienen, wenn darin getrennte qualifizierte Handlungen belegt sind. Für schwere Rüstung das vorhandene Kriterium wahren. Unterstützende Attribute, bekannte Techniken, Übung und passende Taten zeigen Potenzial und ordnen Gleichstände, sie ersetzen keinen fehlenden Einsatz. Reihenfolge nach Zahl eigener passender Kämpfe, passender belegter Tat, passender Investition, stabiler Richtungs-ID. Verteidigung und Kontrolle gegen eigene Fixtures prüfen, weil der Versuchsfilter allein nicht alle zulässigen Quellen abbildet. Für die spätere D-Vertiefung gilt die gesonderte Vorgabe unabhängiger Quellen, keine Vorwegnahme dieses Inhalts.

**Erst alle prüfen, dann höchstens drei anbieten.** `classDrafts → traitFor → classDefErrors → passiveGain` für jeden Kandidaten vor Auswahl. Kein abgeschnittener erster Dreierblock, dessen leere Option die passende vierte verdeckt. Wenn mehr als drei wirklich belegt sind, darf eine vom Spieler vorher markierte qualifizierte Richtung einen Platz unter den dreien beanspruchen. Das ist eine eigene Änderung der Auswahl, kein kostenloses Durchrollen am offenen Angebot. Ohne Markierung die obige Reihenfolge. Hybrid wie in A0 berücksichtigen, bei Bedarf letzten freien Platz nutzen. Sind weniger als zwei spezialisierte Wege tragfähig, die echte allgemeine Alternative prüfen. INT-Rogue ohne Anwendung kann nur Enduring sehen und aufschieben. Nie zwei Optionen versprechen oder Ersatzbelege erzeugen.

`offerClass` friert Belege, Werte und Auswahlgrund beim regulären sicheren L15-Angebot ein. `classRenewal` weiter nur bei einer neuen Richtung und ausreichendem Zuwachs (gegenwärtig Stil +3, eine neue Technik oder Attribute +3). Markierung allein erneuert nichts. `classSelection, acceptClass` prüfen die wirkliche Option, dann `class.evolved` und `decision.closed`. Neue Höchstwerte füllen verbrauchte Punkte nicht auf. Bei einer Altentscheidung gespeicherte Gründe zeigen. Keine Neubewertung aus heute umgebauter Ausrüstung, keine stillen Änderungen offener Karten.

## D2 · Eine andere Handlung als Spezialisierung

Die **Klassenwahl** verändert das persönliche Merkmal. Die **Skillentwicklung** verändert eine konkrete Technik. Die folgenden Beispiele beziehen sich auf letztere, der erste Lieferumfang D0/D1 erzeugt keine neuen Skills.

| Situation | Standard | Gezielt andere Spielweise |
|---|---|---|
| Der Gegner hält Abstand | Ascendant als reguläre Rangentwicklung bei gleicher Komplexität | Rushing Quick Slash, wenn zusätzlicher Anschluss mit dem erlaubten Bewegungseffekt einen Angriff ermöglicht. Preis in STA und tatsächlichem Endband vorab nennen. |
| Der Rogue muss einen Gegenschlag aushalten | günstigerer regulärer Angriff | Guarded Long Lunge verbindet den Vorstoß mit konkretem physischem Schutz. Der Zeitpunkt des Gegenschlags entscheidet. |
| Schamane statt Bär | Ascendant Thunderstone spart MP | Guarded Thunderstone schützt körperlich. Im Magieduell kann der Schutz wirkungslos bleiben. |
| Bogen | Rangentwicklung für den vorhandenen Einsatz | Far Reedline Shot für Distanz, niemals ohne passenden Bogen und Geschoss |

Im Versuch gegen den Elitebären ergaben bevorzugte Stiltechniken bei 80 Paaren elf zusätzliche Siege auf L15, zwölf auf L26. Bei anderer Taktik kam die abweichende Technik je 16-mal gar nicht zum Einsatz. Gegen Geist und Schamanen gewannen beide Thunderstone-Varianten 32/32, der Rangschritt sparte in allen Paaren MP. Kein Grund, Swift global zu erhöhen oder einen Stil aufzuzwingen.

**Mechanik bei späterer Freigabe.** `v4/skill_growth.js:skillEvidence, skillDrafts, offerSkills, acceptSkill` prüfen vorhandene Evolutions-, Kombinations- und Durchbruchsbedingungen. Einen geprüften alternativen Entwurf innerhalb derselben Entscheidung für den Vorgänger anbieten, nie zwei gleichzeitig einlösbare Nachfolger. Wirksame Differenz in Reichweite, Bewegung oder Schutz und sichtbarer Preis im bestehenden Wirkungsbudget. Unwirksame, waffenwidrige oder identische Entwürfe entfallen. Kein Bonus allein aufgrund der Klassenbezeichnung. Eine echte spätere Signaturtechnik bleibt an Quelle/Lehrer, Meisterschaft und Tat der höheren Stufe gebunden. Keine zusätzliche passive Gratisaktion oder feste Klassenliste.

[Proficiency und Entwicklung im Kanon](../../02_DESIGN_KANON.md) bleiben erhalten. P5 und zwei passende verschiedene Einsätze für den entsprechenden Evolutionsweg, Machtrang für Rangentwicklung, bestehende Belegbindung und ausdrückliche Annahme. Nachfolger mit übernommener Proficiency und 0 PP, Basic Attack bleibt. Waffenpfad über seine eigenen Belege, im Versuch drei passende Kämpfe bis Guarded Iron Strike. Erwerb einer neuen Technik weiterhin über legitime Quellen. Maximal drei offene Entwicklungsangebote, je Technik eines. Kein Verlust einer alten Option durch eine ungefragte Neuauslosung.

## Zeit, Oberfläche und Abnahme

Die breite PP-Variante erreichte nach zwölf L1-Ratten auf L13 **216 PP und P5** statt P1. Sie entfällt. Zwölf Übungstage allein erzeugten ebenfalls keine zwei Kampfbelege. U37 erreichte mit neun Stunden Praxis über fünf Tage beide Entwicklungen. Von 5820 Minuten waren 5280 ungestörte Ruhe. Diese Zeit nach R als konkreten Ort und Preis neu durchspielen. Ein Sieg gegen die passende normale Beute zählt wie bisher. Keine Pflichtelite oder Pflichtübung.

`#practice` und Freitext über denselben `selfPractice → learningActivity`-Pfad, `derived.js:weaponNeed` mit tatsächlicher Nebenhand, `pulseClaimPause` vor Buchung, Tagesaufteilung erst mit gebuchten Minuten. Vorschau ohne Wurf. Erzähler bekommt nur wirksame Wahl und Gründe, Extractor keine Klassen-, PP- oder Belegautorität. Angezeigte Änderung aus der realen Vergleichsableitung mit ausgerüstetem Stück, Effekten, Caps und Rundung. Keine neue Startwahl, Waffensperre, Handelsbedingung oder eigene Uhr.

| Paket | Verbindlicher Test für eine spätere Umsetzung |
|---|---|
| D0 | U37 vor i169 und zehn bestehende Stile. Null Event-, RNG-, Angebots- oder Wertänderung durch Anzeige. Vorhersage des nächsten ungestörten Übungsertrags deckt sich punktgenau mit Buchung. P5, Tageslimit und zu schwaches Ziel unterscheidbar. |
| D1 | Reiner INT-Mage ohne Iron, physischer MATK-Stein mit Arcane, STR-Rogue und Schwert-Mage mit Iron, agiler Warrior mit Swift, Bogen-Keen, beide Hybridquellen, Schutz und Kontrolle. Null Fremdbelege, Trefferduplikate oder Verdrängung durch ungültige Top-3-Kandidaten. Mehr als drei gültige Wege und markierter vierter explizit testen. |
| D1 über Systeme | Start → Waffenwechsel → echter Treffer → andere Waffe vor Kampfende → Lager und unterbrochene Übung über Mitternacht → Angebot aufschieben → neue Richtung → Annahme → nächster Kampf → Refold. Nur Wirkungswaffe zählt. Keine PP nach Ablehnung, kein doppelter Tag. Altlog ohne Herkunft bleibt unbekannt. |
| D2 separat | Beide Nachfolger vom identischen Save gegen Nah- und Fernbedrohung einsetzen. Mindestens ein reproduzierbarer Unterschied in legaler Handlung oder Wirkung und ein echter Vorteil der Standardwahl. Preis, Effektzeit, Anzeige und Belegverbrauch stimmen. Kein Siegerquotenziel. |

**Offene Wahl D1.** A nur falsche Iron-Zuordnung entfernen und bisherige Wertung sonst erhalten. B belastbare Praxis je Richtung und maximal ein gezielt priorisierter, bereits belegter Weg. C zusätzlich früh eine bindende Spezialisierung wählen. **B** macht Wechsel planbar. Die Zwei-Kämpfe-Schwelle und der priorisierte Platz sind neue Regeln. Ohne Zustimmung bleibt D0 rein erklärend.

**Offene Wahl D2.** A dauerhaft nur vorhandene Standardentwicklungen anzeigen. B nach D1 ein Paar im vorhandenen Evolutionssystem prüfen. C daneben ein eigenes Signatursystem vorziehen. **B**, zuerst die Distanz- oder Schutzentscheidung, mit echtem Gegenspiel aus A. C würde den höheren Rängen vorgreifen.
