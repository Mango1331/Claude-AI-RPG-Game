# Was Alaric heute tatsächlich trägt

**Die erste interessante Entscheidung liegt schon zwischen F und E.** Wer bei Stufe 15 ein feines E-Schwert findet, hat mit einer außergewöhnlichen F-Klinge noch immer zwei Punkte mehr ATK. Selbst ohne Magie gibt es also Gründe, an einem Stück zu hängen. Mit einer passenden Eigenschaft entsteht eine zweite Frage. Was kann Alaric morgen nicht mehr tun, wenn er heute verkauft?

## Quellen und Reichweite

Statische Sichtung und lokale Funktionsproben, Stand 16.12.2026. Zu Beginn standen [main](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/7f7c2a3d259d42c4447c79e2fa67d34494cade64) und [A0 .302](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/8a79798bb7c0203bcf61bc8af0b1c000827ff5e0/avereth-engine) auf diesen Revisionen. .301 integriert die Bühne mit der Questarbeit aus .300, .302 betrifft Streaming und Erinnerungen. Gegenprüfungen der Integration, installierter Stand, laufende Experimente und spätere Nutzerfreigaben sind davon getrennt. Referenzen aus dem Projektstand wurden remote abgeglichen, darunter Bühne 5f7e3048, Handel 0c17b4f7, UI 52a197ec, Architektur d53ae656 und Questzweig 11075d98.

Maßgeblich sind [01 Arbeitsweise](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/7f7c2a3d/01_ARBEITSWEISE_GPT_CODEX.md), [02 Kanon](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/7f7c2a3d/02_DESIGN_KANON.md), [03 Projektstand](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/7f7c2a3d/03_AKTUELLER_PROJEKTSTAND.md) und die Einträge im [Register](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/7f7c2a3d/ideenregister/register.json). Die Auswertung betrifft die heutige Regelfassung 2. Die Codepfade unten liegen im verlinkten A0 unter avereth-engine.

## Vier Werte, fünf Qualitäten und zwei Arten von Identität

- **Tragen.** src/derived.js addiert ATK, MATK, DEF und MDEF aus getragener Ausrüstung. VIT und WIL tragen zur Grundabwehr bei. rawPower gewichtet die Angriffsanteile je Technik. Drei Punkte ATK entsprechen daher keinem festen Lebenspunktverlust. Das Atelier in src/ui/stage/atelier/model.js zeigt weapon, armor, offhand und clothing. Munition, Behälter und Werkzeuge sind keine weiteren freien Effektplätze. Schmuck wäre eine Erweiterung.
- **Angebote.** content/gear.json enthält 17 feste Einträge und getrennt davon 59 Marktbezeichnungen in fünf Gruppen. Darunter sind Schreibvarianten. 28 Bezeichnungen gehören zur physischen Waffe, sieben zum Fokus, zwölf zur schweren und acht zur leichten Rüstung, vier zum Schild. Das sind keine 59 individuellen Spielweisen. src/v4/items.js trennt Vorlage, erzählte Ware und festes Profil. Ein kreativer magisch klingender Angebotsname allein spendiert keine Sonderwirkung. Auch ein Qualitätswort wie „legendary“ in der Namenserkennung ist keine unabhängige Seltenheitsstufe.
- **Besitz.** Eine Bezeichnung wie Starter Longsword ist nicht eindeutig. Weltvorlage und Startpaket können 6 bzw. 10 ATK tragen. Profil und Instanz bleiben beim Tragen, Ablegen, Handeln, Weitergeben, Plündern und erneuten Laden maßgeblich (ENT-364, 373–375). Das gilt auch für NPCs. Unterschiedliche Geschichten oder Merkmale dürfen beim Stapeln nicht verschwinden. Normale Vorräte bleiben stapelbar.
- **Rang.** rankRefusal prüft den persönlichen Power Rank. Besitz und Verkauf höherer Ware sind vor dem Anlegen möglich. Gildenrang, Klasse, Qualität und Herkunft sind andere Fragen. Reihenfolge und Levelbänder stehen in content/rules.json. Eine Tabelle bis S bedeutet keine ausbalancierte Spielwelt bis S.

| Marktprofil Schwert | crude | common | fine | superior | exceptional |
|---|---:|---:|---:|---:|---:|
| F · Stufe 1–14 | 6 | 10 | 14 | 18 | 22 |
| E · 15–29 | 8 | 14 | 20 | 25 | 31 |
| D · 30–44 | 10 | 15 | 21 | 25 | 29 |
| C · 45–59 | 13 | 20 | 27 | 33 | 37 |
| B · 60–74 | 16 | 24 | 33 | 40 | 46 |
| A · 75–89 | 19 | 29 | 39 | 48 | 55 |
| S · 90–104 | 22 | 34 | 45 | 55 | 63 |

Eigene Auswertung über gearOfferProfile, ATK allein. F und E haben eigene Waffenreihen. D–S sind die heutige Rechenkurve aus F-Referenzspanne, Qualitätsposition und Rangfaktor, ausdrücklich kein Vorschlag. Das Gegenbeispiel E 31 → D 29 ist real reproduzierbar. Auch der Profilrichtwert wechselt hier von 1.200 auf 580. Ein angenommenes Handelsangebot ist davon unabhängig. Vor D braucht es eigene Reihen und eine Entscheidung, welche Überlappungen beabsichtigt sind (PROG-13).

## Was die Figur lernt und was sie nur leiht

Die drei Startwege Warrior, Mage und Rogue bestimmen den Anfang. src/derived.js bietet abhängig von der Waffenfamilie einen einfachen Waffenangriff, wenn die normale Klassenaktion ihn nicht abdeckt. Dieser hat keine eigene dauerhafte Übung. src/skills.js, src/skill_composer.js und src/v4/skill_growth.js behandeln echte Fähigkeiten, Aspekte, Übung und Weiterentwicklung. Ein Fokuseffekt darf kein unbekanntes Arcane Wave lehren. Die Vorschau muss auch „Technik fehlt“ zeigen können.

Erworbene Passive sind bleibende Entwicklungen. Ordinary, Rare und Legendary bemessen diese Entwicklung, unabhängig von F–S. Vier Plätze unter B, keine zusätzliche Kapazität ab B beschlossen. Belegte Zustimmung, Ersetzung und Geschichte bleiben geschützt. Ein getragenes Merkmal würde beim Ablegen enden und keinen dieser Plätze belegen. Heute umfasst effectSources in src/passives.js persönliche Passive und das Klassenmerkmal. Getragene Zusatzeffekte fehlen. Die gemeinsame Berechnung existiert bereits, die sichere Einbindung eines Gegenstands noch nicht.

## Vom ersten Hinweis bis zum Verkauf

| Station | Was heute gesichert ist | Folgerung für Besonderheiten |
|---|---|---|
| Bühne und Atelier | ENT-489/490, atelier/anprobe.js, src/v4/native_actions.js. Vergleich zweier Figuren, Vorschau mehrerer Plätze, gemeinsame Prüfung vor dem Übernehmen. | Auch verlorene Effekte, verdrängte Boni und gesperrte Plätze vorab zeigen. Kein Zug oder Modell durch Anprobe. |
| Handel | ENT-486, src/v4/trade.js, src/ui/stage/counter-fit.js. Bezifferte Routinegeschäfte und Warenkorb, Feilschen im Gespräch. Geeignete Ausrüstung beim automatischen Ankauf normalerweise 50 % abgerundet, mindestens ein Gold, niedrigere Kaufbasis beachten. Standardlose können nach Ausverkauf nach 24 Spielstunden zurückkehren. | Einzelstück aus Nachlieferung herausnehmen. Bindende Zeile samt Profil, Preis, Bedingungen und Verfügbarkeit erneut prüfen. Kein Preis durch Seltenheitsfarbe. |
| Begegnung | src/v4/loot.js. Körpermaterial, teils einfache humanoide Ware, tatsächlicher Besitz von Personen. Sieg, Träger und Beuteberechtigung zählen. | Keine erfundene Schmuckrolle für jedes Tier. Bei Besitzwechsel genau das vorhandene Stück weiterreichen. |
| Sonderbeute | src/v4/special_rewards.js und content/monsters.json. Elite 25 %, Wächter zuerst 100 %, später 35 %, Boss zuerst 100 %, später 60 % Hauptfundchance. Erstsieg bezieht sich auf Dungeon, Ebene und Rolle. | Beim ersten Boss gibt es daneben die separate Trophäe. Vom Hauptfund gehen 6 % zunächst an den Steinpfad. Sonst Ausrüstung mit 90/10 superior/exceptional. Ein hochwertiges Stück ist dadurch häufig genug, um einen Automatismus spürbar zu machen. |
| Auftrag und Versteck | src/v4/quests/index.js trennt Familien, Zielbausteine und Buchung. src/v4/features.js und world.js unterscheiden Entdeckung, Behälterzugang und Besitz. | Ein Questhinweis kann eine belegte Spur anbieten. Weder der Hinweis noch das Öffnen allein bezahlt, verschenkt oder dupliziert etwas. |

## Welche alten Grenzen tragen noch?

Frühe Vereinfachung aus dem Auftrag und heutige Entscheidung sind getrennt zu lesen. Die Projektquellen belegen keinen technischen Zwang, für immer bei reinen Zahlen zu bleiben. Geschlossene Effektprüfung, feste Profile, Vorschau und Wiederherstellung senken heute die Kosten eines kleinen Merkmals. Die frühere G06-Probe mit simulierten Passiven bewies noch keinen echten Gegenstandspfad. Unbenutzte Bossfunde in älteren Beobachtungen belegen für sich keinen Motivationsmangel (ENT-158).

**Weiter sinnvoll** sind die einfache erste Karte, echte Besitzverhältnisse, feste Entstehung, keine heimliche Heilung und die vorhandenen Gesamtgrenzen. **Neu prüfbar** sind ein kleiner getragener Bonus, sichtbare Gründe für einen Wechsel und regional gezielte Einzelstücke. **Neue Entscheidungen** erfordern Schmuckplätze, veränderliche Eigenschaften, aktive Techniken, Sets und alles jenseits der vorhandenen Bedingungen.

PROG-15, ENT-152 und ENT-179 sehen für einen ersten F/E-Schritt höchstens ein festes kleines Merkmal aus dem vorhandenen Wortschatz vor, gewöhnlich mit ordinary-Budget. Rare braucht ausdrücklich ausgewiesenen Inhalt. Eine Trophäe allein genügt nicht. ENT-148 bindet Besonderheiten an die Welt, ENT-153 sieht freiwillige Anfertigung vor. ENT-161 enthält auch Reviewerempfehlungen, keine pauschale Nutzerentscheidung für jede darin genannte Ablehnung. Das hier ist eine erneute Untersuchung, keine Reaktivierung oder Freigabe.
