# Avereth .276 – Forschung B: Nutzerentscheidungen nach unabhängigem GPT-Gegenreview

**30.11.2026 · bestätigt durch den Nutzer · fachliche Zielentscheidungen, kein Produktauftrag, keine Produktfreigabe.** Produktbasis `d2a4ba58`, Test-HEAD `572fc297`. Der laufende persönliche Test User21 bleibt auf .276. Die geltenden Produktregeln in 02 ändern sich erst nach Umsetzung/Abnahme der betroffenen Etappe. Dies ist der Quellenbeleg der Entscheidung; laufender Status ausschließlich im [zentralen Register](../ideenregister/REGISTER.md).

[Forschung B: Abschlussbericht](AVERETH_276_FORSCHUNG_B_LEBENDIGE_WELT_UND_PULSE.md) · [Kanon](../02_DESIGN_KANON.md) · [Arbeitsweise](../01_ARBEITSWEISE_GPT_CODEX.md).

## Bestätigung des Nutzers (Wortlaut)

> Meine Designentscheidungen zu Forschung B:
> U1: B – Gefahr und Hindernisse
> U2: B – Hin- und Rückweg
> U3: A – Unverändert
> U4: B – Plausible Präferenz
> U5: B – Weicher Schutz
> U6: B – Gefahrenfolgen ändern
> U7: B – Korrigieren
> U8: B – Begrenzt, später
> U9: B – Schrittweise
> U10: A – Zurückstellen
> U11: A – Übernehmen
> U12: B – Wenn passend
> Übernehme bei den bestätigten Empfehlungen auch die jeweiligen GPT-Präzisierungen aus deinem Gegenreview. Noch keine Produktimplementierung.

## Evidenz und Bewertung

GPT las den vollständigen Forschungsbericht, den Anknüpfungsprototyp `proto_seeds.mjs` und die relevanten Produktpfade `pulse.js`, `world.js`, `commands.js`, `threads.js` und `settlement.js` statisch. Die Offline-Proben und Simulationen stammen von Claude; GPT führte sie nicht erneut aus. Die natürlichen .269+-Belege sind kurz (User20 und erster User21-Abschnitt zusammen 13 Würfe, zwei offene Fenster); eine endgültig optimale Häufigkeit ist nicht belegt. Der Prototyp fand 8/18 Kandidaten, darunter eine unplausible Person auf der Landstraße. Eine gespeicherte Spur ist noch kein interessantes Abenteuer. Dungeonprofile sind wegen vieler ausgeschlossener Vorstöße eine Obergrenze.

Die Stärke des Vorschlags liegt in Bedeutung statt Menge: tatsächliche lokale Weltbezüge, neue Ereignisse und gewöhnliches Weltleben ohne Aufgabenpflicht. Der Prototyp reicht für Forschung, nicht unverändert als Produktregel (zu breite Reichsnähe, zeitliche Gültigkeit lokaler Bedrohungen, Informationsgrenzen). Ein harter Motivwiederholungsschutz wäre falsch, wenn die Wiederholung Teil derselben Geschichte ist.

## Verbindliche Auslegung für eine spätere Fachplanung

<a name="u1"></a>

### U1-B – Reisefenster: Halt nur bei Gefahr und tatsächlichem Hindernis

Gefahr und ein tatsächlich den Weg blockierendes Hindernis halten an; harmlose Begegnungen, Funde und Seltsames werden unterwegs bemerkt. Gewählte Reise läuft ohne zusätzliche Pflichtnachricht bis zum zulässigen Ziel weiter. Kein automatischer Handel, Betreten, Folgen oder Umweg. Die Engine unterscheidet offenes Fenster und angeordneten Halt (auch world.js/roadStop), keine bloße Promptänderung.

Register: [ENT-57](../ideenregister/REGISTER.md#ent-57) · [WELT-02](../ideenregister/REGISTER.md#welt-02) · [WELT-01](../ideenregister/REGISTER.md#welt-01).

<a name="u2"></a>

### U2-B – PULSE auf dem Überlandweg zum Dungeon und zurück

Der gewöhnliche Überlandteil würfelt in beiden Richtungen. Zusammen mit U1: nur ein tatsächlicher Halt unterbricht, harmlose Fenster verhindern den gewählten zulässigen Dungeoneintritt nicht. Chronologische Reihenfolge von Weg, D9-Fallen, Ankunft und Dungeonreservierung erhalten; bei Halt keine spätere Etappe, Abgabe oder Zahlung buchen und keine Dungeonreferenz vorzeitig verbrauchen. Kein zweiter PULSE-Wurf, keine neue Eintrittsentscheidung und keine zusätzlichen Pflichtnachrichten. Ersetzt F1-a für einen künftigen Build, nicht den Besitzstand .276.

Register: [ENT-58](../ideenregister/REGISTER.md#ent-58) · [WELT-02](../ideenregister/REGISTER.md#welt-02) · [WELT-15](../ideenregister/REGISTER.md#welt-15) · [QUEST-11](../ideenregister/REGISTER.md#quest-11) · [ENT-14](../ideenregister/REGISTER.md#ent-14).

<a name="u3"></a>

### U3-A – Dungeon-PULSE-Chance unverändert

Bisherige Dungeonformel (Basis 15 %, relative gedeckelte Serie) und Ausschlüsse für DUNGEON AHEAD bleiben. Auch die sonstige .269-Chance und Artenschutz bleiben zunächst unverändert; keine pauschale Dungeongefahr-/Frequenzänderung aus Simulationen. Dungeonbalance gesondert an Population, Begegnungsverteilung und Ressourcen beobachten.

Register: [ENT-59](../ideenregister/REGISTER.md#ent-59) · [WELT-15](../ideenregister/REGISTER.md#welt-15) · [WELT-01](../ideenregister/REGISTER.md#welt-01).

<a name="u4"></a>

### U4-B – Plausible Wiederbegegnung bekannter NPCs

Sparsame optionale Präferenz in geeigneten Fenstern; plausibler Ort/Zeitraum, gemeinsame Erinnerung, tatsächliche Verfügbarkeit und bestehende Identität, Verletzungen, Persönlichkeit und Beziehungen beachten. Keine Quote, kein Teleport, keine automatische Anwesenheit oder Quest; neue Personen ausdrücklich möglich.

Register: [ENT-60](../ideenregister/REGISTER.md#ent-60) · [WELT-12](../ideenregister/REGISTER.md#welt-12) · [WELT-16](../ideenregister/REGISTER.md#welt-16).

<a name="u5"></a>

### U5-B – Weicher Schutz laufender Gespräche

Gewöhnliche Ereignisse respektieren den Gesprächsfluss, können am Rand geschehen oder unaufdringlich erwähnt werden. Begründete tatsächliche Gefahr kann unterbrechen. Kein genereller PULSE-Ausschluss, kein neuer Gesprächsmodus-Zustand.

Register: [ENT-61](../ideenregister/REGISTER.md#ent-61) · [WELT-12](../ideenregister/REGISTER.md#welt-12).

<a name="u6"></a>

### U6-B – Wache und geschütztes Lager beeinflussen Gefahrenfolgen

Wache erhält einen mechanisch wirksamen Vorteil für rechtzeitige Wahrnehmung und Vorbereitung, nicht für die PULSE-Chance. Keine Garantie, jeden Gegner zu entdecken oder alle sofort kampfbereit zu machen; vorhandene Kampf-/Wahrnehmungsmechanik, tatsächlicher Wachposten und geopferte Regeneration müssen zusammenpassen. Geschütztes Lager schützt plausibel vor Wetter, nicht automatisch vor Monstern. Kein Dauerschleichen, zweiter PULSE-Wurf oder komplexes Lagersystem.

Register: [ENT-62](../ideenregister/REGISTER.md#ent-62) · [WELT-11](../ideenregister/REGISTER.md#welt-11) · [WELT-03](../ideenregister/REGISTER.md#welt-03) · [ENT-39](../ideenregister/REGISTER.md#ent-39).

<a name="u7"></a>

### U7-B – Offene Stadtorte korrekt klassifizieren

Tatsächlich offene Marktplätze, Stadttore, Brücken, Häfen und Stadtrand innerhalb der Siedlung werden als Außenbereiche behandelt; keine pauschale sichere Unterkunft. Außerhalb der Siedlung gelten passende Wildnis-/Reiseregeln; echte Innenräume behalten Schutz. Vorhandene Ortsarten und belegte Merkmale vor neuer Wortliste/Ortsdatenbank; shared outdoorsInTown-Verbraucher (u. a. Zuschauer im Kampf) und Nebenwirkungen gezielt prüfen.

Register: [ENT-63](../ideenregister/REGISTER.md#ent-63) · [WELT-03](../ideenregister/REGISTER.md#welt-03) · [WELT-01](../ideenregister/REGISTER.md#welt-01) · [WELT-13](../ideenregister/REGISTER.md#welt-13).

<a name="u8"></a>

### U8-B – Begrenzter Siedlungskalender, später

Wenige deterministisch aus Kampagnen-Seed, Siedlung und Spieltag ableitbare Markttage, Feste und Händlerzüge, gemeinsam mit Forschung G/Stadtgrundgerüst, nicht erster PULSE-Patch. Keine permanente Simulation oder automatische Erzeugung konkreter NPCs, Waren, Preise oder Aufträge; tatsächliche Weltfolgen nur glaubwürdig erzählt und gebucht.

Register: [ENT-64](../ideenregister/REGISTER.md#ent-64) · [WELT-21](../ideenregister/REGISTER.md#welt-21) · [WELT-13](../ideenregister/REGISTER.md#welt-13).

<a name="u9"></a>

### U9-B – Gerüchte zuerst, Weltentwicklung schrittweise

Zunächst sparsame Gerüchte beim plausiblen Kontakt aus belegten öffentlichen lokalen Ereignissen mit Zeit und möglichem Informationsweg; keine Geheimnisse, kein Privatwissen, keine Engine-Verfälschungen, keine allwissenden NPCs; bestehende Quellen/Haltungen nutzen, erst erzählte Weitergabe buchen. Danach bei natürlichem Bedarf abgeleitete Entwicklungsstände aus vorhandenen Threads und Zeitstempeln. Alter allein beweist weder Verschlimmerung noch Tod, Stärke, Ausgang oder andere Tatsachen. Neues Geschehen braucht plausiblen erzählten und gebuchten Vorgang. Keine Pflichtquest; Forschung D kann belegte Anliegen später nutzen.

Register: [ENT-65](../ideenregister/REGISTER.md#ent-65) · [WELT-05](../ideenregister/REGISTER.md#welt-05) · [WELT-22](../ideenregister/REGISTER.md#welt-22) · [WELT-04](../ideenregister/REGISTER.md#welt-04) · [QUEST-10](../ideenregister/REGISTER.md#quest-10) · [ENT-20](../ideenregister/REGISTER.md#ent-20).

<a name="u10"></a>

### U10-A – Echte Fraktions- und NPC-Uhren zurückgestellt

Kein neues Uhrensystem und keine autonome Fraktionssimulation jetzt. Erst bei belegtem Bedarf nach kleineren Weltentwicklungsmaßnahmen neu entscheiden; kein Drehbuch, keine laufenden Agenten, keine zweite Zustandsbank.

Register: [ENT-66](../ideenregister/REGISTER.md#ent-66) · [WELT-04](../ideenregister/REGISTER.md#welt-04) · [NPC-06](../ideenregister/REGISTER.md#npc-06) · [ENT-08](../ideenregister/REGISTER.md#ent-08) · [ENT-56](../ideenregister/REGISTER.md#ent-56).

<a name="u11"></a>

### U11-A – Forschung B in das zentrale Register übernehmen

Neue Befunde, Vorschläge, beschlossene und zurückgestellte Ansätze mit Quellen und getrenntem Umsetzungs-/Entscheidungsstand im einzigen Register pflegen; historische Belege und Kennungen erhalten. Kein Implementierungsauftrag durch einen Eintrag.

Register: [ENT-67](../ideenregister/REGISTER.md#ent-67).

<a name="u12"></a>

### U12-B – Weltverankerung passend und freiwillig

Weltbelege, passende optionale Anknüpfungen, vielfältige Motive und kleines abgeleitetes Motivgedächtnis: Fortsetzung, Neues und gewöhnliches Weltleben sind gleichberechtigt ohne feste Quote. Höchstens ein passender Anschlusshinweis, räumlich/zeitlich und hinsichtlich Wissensquelle plausibel, keine erzwungene Wiederkehr oder neue Wahrheit. Spuren können auf Population/Slot, vergangenes Geschehen, harmlose Kreatur, Entdeckung oder Atmosphäre verweisen; keine verborgenen Gegner/Boss-/Raumspoiler. Zusammenhängende Wiederholung ist erwünscht, nur unabhängige Motivdopplung vermeiden; Hinweise auf die letzten zwei tatsächlichen Vorfälle weich und nur bei geeigneten offenen Fenstern. Keine zusätzlichen Modellaufrufe, keine zweite Zustandsbank; Diagnose zu Auswertung, nicht Autorität.

Register: [ENT-68](../ideenregister/REGISTER.md#ent-68) · [WELT-06](../ideenregister/REGISTER.md#welt-06) · [WELT-12](../ideenregister/REGISTER.md#welt-12) · [WELT-19](../ideenregister/REGISTER.md#welt-19) · [WELT-20](../ideenregister/REGISTER.md#welt-20) · [WELT-07](../ideenregister/REGISTER.md#welt-07) · [ENT-20](../ideenregister/REGISTER.md#ent-20).

## Empfohlene Arbeitspakete (Reihenfolge, noch nicht beauftragt)

- Paket 1 – PULSE-Korrekturen und Spielfluss: U1, U2, U6, U7. U1/U2 gemeinsam fachlich prüfen; ein offenes harmloses Reisefenster darf die anschließende Dungeonankunft nicht blockieren. Ein tatsächlicher Halt und D9 sperren spätere Schritte. Wache muss mechanisch wirksam sein, nicht nur im Prompt.
- Paket 2 – Lebendigere Ereignisse: U4, U5, U12. Weltbelege, optionale Anknüpfungen, Motivvielfalt, weiche Erinnerung an die letzten zwei tatsächlichen Vorfälle. Diagnose ohne neue Autoritätsquelle; kein zusätzlicher Modellaufruf. Paket 1/2 können bei überschaubarem Umfang gemeinsam abgenommen werden; keine feste Buildzahl beschlossen.
- Paket 3 – Organische Weltentwicklung: U8/U9, zuerst lokale Gerüchte, dann bei natürlichem Bedarf abgeleitete Entwicklungsstände, Kalender später mit Forschung G. Abstimmung mit D; neue Questfamilien nicht durch diesen Beschluss freigegeben.

U3 bleibt unverändert; U10 zurückgestellt. Der User21-Gegenreview und die zugehörige Patchentscheidung sind separat. Keine Produktimplementierung, kein Produktmerge, kein Providerbudget oder weiterer Testauftrag mit dieser Nutzerbestätigung. Bei späterer Umsetzung gelten 01, gepinnter Produktstand, Rot-/Grün-Tests, gezielte Hostprüfung, innerhalb desselben Builds neue Kampagne/Revision und unabhängiger Diffreview.
