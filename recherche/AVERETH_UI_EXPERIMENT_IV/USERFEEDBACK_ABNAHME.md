# User-GPT – persönliche Sichtprobe IV Plus und Abschlusskorrekturen UI-Phase 1

15.12.2026 · [Paket IV Plus](README.md) · [Gesten](GESTEN.md) · [Baukasten](BAUKASTEN.md) · [Vorheriges Feedback](../AVERETH_UI_EXPERIMENT_III/USERFEEDBACK_PRUEFSTAND/REVIEW.md).

**Referenz:** Installationsstand `217958baa9307ab966ab46e06bf1a64d30eba4bc`, Prüfstand `5a562c0925ca7b43bfbe7464f47bab5a0fa7f00a`. Persönliche Sichtprobe, keine neue natürliche Kampagnenabnahme. Die nachfolgenden ausdrücklich gewählten Standardanimationen geben die Nutzerentscheidung wieder. Technische Empfehlungen sind GPT-Vorschläge für einen späteren Minifix-/Pflegeauftrag, nicht dessen Umsetzung oder automatische Übernahmefreigabe. UI-Phase 1 soll nach den notwendigen Abschlussarbeiten als Grundgerüst stehen bleiben; keine weitere allgemeine UI-Großrunde.

## 1. Nutzerentscheidungen zu den Standardanimationen

**Für jede nicht ausdrücklich erwähnte Fähigkeit bzw. Probe wird die erste in IV gezeigte Variante als Standard verwendet.** Alle nicht gewählten Animationen der festen Skills bleiben für den Baukasten und künftig erstellte/gelernte Fähigkeiten erhalten. Nicht löschen oder nur als historische Filmdatei erhalten; nutzbare Bewegungsbausteine und Regievarianten bewahren. Keine Pflicht, alle Alternativen dauerhaft als normale Spieleinstellungen anzubieten.

| Fähigkeit / Situation | Gewählte Standardvariante | Technische Zuordnung am geprüften Stand |
|---|---|---|
| Mage · Arcane Wave | Bodenentladung (Druckfront visuell am besten, Bodenentladung logisch passender) | `mage.arcane_wave`, `wave: rift` |
| Warrior · Cleave | Fallender Bogen | `cleave: falling` |
| Warrior · Deflect | Anheben | `deflect: high` |
| Rogue · Razor Cut | Quer vor der Brust | `razor: cross` |
| Rogue · Piercing Thrust | Tief angesetzt | `thrust: low` |
| Rogue · Long Lunge mit Annäherung | Sprungausfall | `lunge: spring` |
| Rogue · Long Lunge bereits nah | Weiter Ausfall | `lunge: deep` |
| Aktionen · Allgemeines Ausweichen | Abtauchen | `sidestep: duck` |

Cleave noch nicht perfekt; als Grundgerüst akzeptiert. Spätere Optimierung im gewöhnlichen UI-Pflegezyklus. Blauer Barriereschimmer gefällt, beibehalten. Figuren grundsätzlich gefallen; mehrere Frisuren gefallen nicht (keine konkreten einzelnen Ablehnungen benannt), später gestalterisch verbessern bzw. Alternativen anbieten, ohne den ganzen Charaktereditor neu zu bauen.

**Arcane Wave – Namensidee des Nutzers:** Eine Welle suggeriert Treffer auf ENGAGED, SHORT und MEDIUM entlang ihrer Ausbreitung. Tatsächlich betrifft der Skill nur das ausgewählte Band. Deshalb gegebenenfalls passend zur Bodenentladung umbenennen. GPT-Vorschlag: **Arcane Eruption**. Neuer Name noch nicht festgelegt. Mechanik, Kosten, Reichweite, Trefferlogik und bestehende Skillidentität unverändert; eine spätere reine Namensänderung mit allen Anzeigen, Modellbezeichnungen und vorhandenen Referenzen abgleichen.

**GPT-Präzisierung zur Umsetzung:** Die Gestenbibliothek in `rig-martial.js` enthält die genannten Varianten. `rig-motion.js` nutzt ohne gültige Variantenwahl die erste Variante der jeweiligen Familie. `combat-parts.js` setzt für das bisherige arkanische wave-Rezept die pressure-Form; die neue Wahl gezielt für den festen Starter vornehmen, nicht automatisch jede künftige Wellenfähigkeit auf Bodenentladung umstellen. Gleichermaßen die Nutzerwahl für den konkreten Skill statt pauschal für alle zukünftigen Stiche/Schnitte anwenden. Long Lunge hat mechanisch die gebuchte Annäherung vor dem Angriff, und kann bei ENGAGED ohne Weg ausgeführt werden. Die Variantenwahl soll aus dem zu dieser Ausführung gehörenden tatsächlich gebuchten Annäherungsweg bzw. Ausgangsabstand erfolgen, nicht daraus, dass bei Trefferauflösung ohnehin immer ENGAGED vorliegt. Keine erfundene Zusatzbewegung.

## 2. Ausrüstungswechsel – Nutzerfrage und GPT-Codeprüfung

Nutzer möchte, dass die Figur auch bei neuer Ausrüstung passend dargestellt wird: z.B. Rogue mit Bogen, Warrior mit Dolch, passender Basisangriff. Vorgefertigte Schablonen pro Waffentyp reichen, nicht jede einzelne Waffe benötigt eine eigene Grafik.

**Bereits vorhandener Besitzstand:** `derived.js:weaponOf` liest die tatsächlich ausgerüstete Waffe. `portraits.js:portrait/propType` projiziert die erkennbare Waffe auf eine Zeichnung für Messer/Dolch, Schwert, Axt, Keule, Speer, Bogen, Stab oder Fokus. `rig.js` zeichnet diese Waffe unabhängig von der Grundklasse; `rig-motion.js` enthält waffenspezifische Grundbewegungen. Ruleset 2 bietet über `derived.js:weaponAttackOf/actionsOf` u.a. Bow Shot für ausgerüstete Bögen und Weapon Strike, wenn die Klassen-Basic-Attack die gehaltene Waffenfamilie nicht unterstützt. `combat-recipes.js:design/physical` verwendet bei physischen Basisangriffen und Weapon Strike die erkennbare Waffe, Bow Shot besitzt ein eigenes Rezept. Die bisherigen Starterrezepte und die Mechanik für benötigte Pfeile bleiben. Ein Rogue mit Bogen und Warrior mit Dolch sind daher grundsätzlich bereits vorgesehen; diese konkreten Kombinationen im aktuellen vollständigen ST-Host nach tatsächlichem Equip und Reload nochmals prüfen. Kein Bedarf an einem zweiten Waffensystem.

**Noch zu vervollständigen:** Die Körperrüstung ist derzeit im Wesentlichen klassenabhängig (`rig-drawing.js:person`: Metallplatte für Warrior, sonst Klassenkleidung); die gewählte Farbpalette ändert nicht automatisch die Rüstungsform nach ausgerüstetem Gegenstand. Ein kleines visuelles Schablonensystem für die tatsächlichen Ausrüstungsfamilien (z.B. Robe/leichte Rüstung/schwere Rüstung, Schild falls tatsächlich ausgerüstet) und robuste generische Waffenformen ist ein sinnvoller nächster Pflegepunkt. Haar, Gesicht, gewählte Farben und Grundfigur bei Equipmentwechsel erhalten. Keine visuellen Gegenstände oder Waffenwirkung behaupten, die nicht zur gehaltenen Ausrüstung bzw. tatsächlich gebuchten Aktion passen. Unterschiedliche Qualitäten derselben Waffenkategorie dürfen dieselbe Zeichnung nutzen. Bei fehlender eindeutiger Unterform sinnvolle neutrale, zur Familie passende Darstellung; nicht für jeden Gegenstand neue Assets. Insbesondere namenabhängige Zuordnung für organisch benannte Waffen, echte Waffenlosigkeit, waffenspezifische Griffhaltung, Schuss statt Nahkampfschwung, Wechsel vor/nach Kampf und Speicherwiederaufnahme prüfen. Keine Klassenbeschränkung oder Kampfwerte ändern.

## 3. Awareness vor einem Hinterhalt

Nutzer möchte die Awareness der Gegner beim Hinterhalt irgendwie sichtbar haben.

**Besitzstand:** `src/ui/model/people.js:awarenessOf` gibt für sichtbare Personen/Kreaturen den gespeicherten Zustand `aware`, `unaware`, `suspicious` oder `unknown` aus. Die ältere Ansicht `src/ui/view/hub.js` kennt die Bezeichnungen „bemerkt ihn“, „ahnungslos“, „misstrauisch“. In der neuen normalen Szene zeigt `surface.js:tableau` die Figur und ihren Namen/Rolle, aber nicht diese Awareness. `combat_view.js:combatView` projiziert derzeit keinen Awareness-Wert für die Zielauswahl. Der belegte Hinterhalt ist ein mechanischer Zustand, kein frei berechnetes neues UI-Merkmal (vgl. `action_input.js` und `resultView` mit crit.ambush).

**GPT-Vorschlag:** Kleines Auge/Statussymbol an den sichtbaren Gegnern bereits in normaler Szene und Zielauswahl vor dem Senden (ahnungslos, misstrauisch, bemerkt Alaric). Unbekannt nicht als ahnungslos anzeigen. Kein internes Wahrscheinlichkeitsmodell, keine Offenlegung verborgener Gegner, keine garantierte Hinterhaltswirkung allein aus der Farbe des Symbols. Auf tatsächlichen Sicht-/Wahrnehmungsstand und gebuchte Änderungen reagieren. Beim ausgeführten echten Hinterhalt optional klarer Trefferhinweis aus dem bereits gebuchten Ambush-Beleg. Keine Änderung der Hinterhaltsmechanik.

## 4. GPT-IV-01 aus der technischen Abnahme

Klassenentwicklung: `surface.js:tableau` verwendet `m.cls` als grafische Rolle; `statusModel` setzt diesen Wert aus `className`, das bei Entwicklung den frei benannten Evolutionsnamen liefert. `rigType` erkennt nur bestimmte bekannte Rollennamen. Kampf, Reise und Handel lesen dagegen `sheet.class` (Grundklasse); `frame.js` liest die gespeicherte Optik ebenfalls anhand der Grundklasse. Daher kann beispielsweise ein Mage nach Entwicklung zum Leybound Savant in der normalen Szene auf eine andere/gemalte Figur zurückfallen. Statisch belegt, nicht im eigenen Browser reproduziert. Für alle Figurdarstellungen die Grundklasse als grafischen Archetyp nutzen, tatsächlichen Klassennamen weiterhin anzeigen. Die gewählte Optik bleibt unverändert. Gezielter Regressionstest mit entwickelter Klasse und eigener Optik.

## 5. Fortgang

Die ausgewählten Varianten, Awareness-Anzeige und kleine Kontinuitätskorrekturen als begrenzte Abschluss-/Pflegeaufgaben behandeln. Equipment-Schablonen und Frisuren können abhängig vom Aufwand auch im nächsten gewöhnlichen Pflegepatch verbessert werden. Bewährte Animationen, Effektteile, Reisen, Handel, Funde und Charaktererstellung erhalten. Größere neue UI-Themen nur später bei Bedarf. Der neue inhaltliche Schwerpunkt bleibt [Quests und Weltkarte](../DISKUSSION_USER_GPT_WELTERWEITERUNG_QUESTS_WELTKARTE_20261215.md).

Prüfgrenze: Codeprüfung am tatsächlichen IV-Plus-Paketstand, keine erneute ST-/Browserausführung und keine unabhängige Messung der sichtbaren Equipmentwechsel. Keine Produktänderung, kein Merge, keine abschließende reguläre Übernahme allein durch diesen Dokumentationscommit.
