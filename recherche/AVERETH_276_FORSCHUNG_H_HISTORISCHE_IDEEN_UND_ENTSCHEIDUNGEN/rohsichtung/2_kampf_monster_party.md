# Forschungsauftrag H · Themenblock 2: Kampf, Aktionsökonomie, Monster, Beute, Schleichen, Party

Stand der Auswertung: 30.11.2026, Repo-Checkout `main` (reine Leseprüfung, nichts geändert). Code-Stichproben nur per grep im read-only Produktstand .276 (`scratchpad/prod276/avereth-engine`, im Folgenden `prod276/`).

## Quellen und Kürzel

| Kürzel | Datei | Datum / Build laut Kopf (git-Datum letzte Änderung) |
|---|---|---|
| F208 | patch_plans_10b/FACHPLAN_208_TAGESBOARD_UND_KAMPFAKTIONEN.md | Plan 23.11.2026, Basis .207 (`609380b`); Kopfzeile verweist auf Umsetzung .208 (git 2026-11-23) |
| R208 | patch_plans_10b/REVIEW_208_FACHPLAN_GPT_2026-11-23.md | 23.11.2026, Basis .200/.207 (git 2026-11-23) |
| V208 | recherche/AVERETH_208_MAJOR_MINOR_RPG_VERGLEICH_BALANCE_2026-11-24.md | 24.11.2026, Build .208 (git 2026-11-24) |
| MM | patch_plans_10b/PATCH_COMBAT_MAIN_MINOR_ACTIONS.md | Planbasis 28.10.2026/.104, Statusabgleich 30.10.2026 „nicht implementiert“ (git 2026-10-30) |
| K192 | patch_plans_10b/FACHPLAN_KAMPF_BEWEGUNG_ANGRIFF_192.md | 15.11.2026, .191/.192 (git 2026-11-22) |
| KW | patch_plans_10b/PATCH_KAMPFWERTE_GRUPPEN_FLUCHT.md | historischer Kandidat Basis .71/.72 (git 2026-10-30) |
| ST | patch_plans_10b/PATCH_STEALTH_ACTION_MANNER.md | 05.11.2026, Basis .155; Nachtrag S1 = .156 (git 2026-11-22) |
| BL | patch_plans_10b/FACHPLAN_BOSSLOOT_BESONDERE_BELOHNUNGEN.md | 15.11.2026, Basis .192 (git 2026-11-22) |
| GBL | patch_plans_10b/GEGENREVIEW_BOSSLOOT_GPT_ENTSCHEIDUNGEN_2026-11-15.md | 15.11.2026, Basis .192 (git 2026-11-15) |
| MA | patch_plans_10b/FACHPLAN_MONSTER_ANATOMIE_LOOT_A1_A2.md | 12.11.2026, Basis .179 (git 2026-11-12) |
| RA1 | patch_plans_10b/REVIEW_MONSTER_A1_184_PRODUKTDIFF_GPT.md | 13.11.2026, Build .184 (git 2026-11-13) |
| RA2 | patch_plans_10b/REVIEW_PAID_HERE_MONSTER_A2_186_PRODUKTDIFF_GPT.md | 13.11.2026, Build .186 (git 2026-11-13) |
| PF | patch_plans_10b/FACHPLAN_PARTY_SYSTEM.md | 26.11.2026, Basis .216; Kopf „Umsetzungsstand .217“ (git 2026-11-26) |
| MD | recherche/MONSTERDESIGN_ANALYSE_20261028.md | 28.10.2026, Build .109; §10 GPT-Gegenreview 28.10.2026 (git 2026-11-22) |
| AB | recherche/AUSRUESTUNG_KAMPFBALANCE_ANALYSE_195_2026-11-15.md | 15.11.2026, Build .195 (git 2026-11-22) |
| SU | recherche/AVERETH_214_SURRENDER_COMBAT_NEGOTIATION.md | Stand .214 (Kandidat, Freigabe ausstehend) (git 2026-11-26) |
| P235 | recherche/AVERETH_235_PARTY_GEGENREVIEW_UND_ENTSCHEIDUNGSVORLAGE.md | Stand .235 (git 2026-11-27) |

**Lesehinweise.**
- „Z.“ = Zeilennummer in der Datei auf `main`. Zitate wörtlich, nur Markdown-Fettung entfernt; höchstens 20 Wörter.
- **Status** = bester belegter Stand. Was die Quelle selbst sagt, steht zuerst; spätere Ablösungen aus anderen Dokumenten oder dem Code stehen in der Spalte „Spätere Ablösung“ bzw. „Code-Stichprobe“. Eigene Einschätzungen sind als **(Einschätzung)** markiert.
- Code-Stichproben sind grep-Treffer, keine Funktionsprüfung. „kein Treffer“ heißt nur: das gesuchte Symbol fehlt.
- Chase C0–C3 kommt in den Dateien dieses Blocks **nicht** als eigener Plan vor, nur als Abhängigkeit (MD Z.88, Z.446, Z.576, Z.580). Dazu habe ich hier keine Einträge.

## 1. Inventartabelle

### 1a · Tagesboard und Kampfphase .208 (F208, R208, V208)

| Nr | Idee/Variante/Entscheidung (kurz) | Quelle | Datum/Build | Status | Beleg-Zitat | Spätere Ablösung | Code-Stichprobe |
|---|---|---|---|---|---|---|---|
| 1 | Tagesboard Variante C: fünf anstreben, höchstens zwei automatische Requests, vier erst als Fallback nach dem 2. Request | F208 Z.15, Z.81; R208 Z.16 | 23.11.2026 / .207 | ersetzt durch Sofort-Vierer (Kopfzeile derselben Quelle) | „Nutzerentscheidung: Variante C. Eine neue Novice-Tafel im getesteten Profil `count_hunt_clear` strebt fünf Angebote an“ | F208 Z.3: „Der anschließende Nutzerauftrag hat die sofortige Veröffentlichung von vier konfliktfreien Quests verbindlich festgelegt.“ | – |
| 2 | Codex-Performancevorschlag: vier gültige Quests schon nach dem 1. Request veröffentlichen | F208 Z.15, Z.81; R208 Z.16 | 23.11.2026 | im Text offen („gesonderte Zustimmung“), laut Kopfzeile entschieden; umgesetzt .208 | „Abweichender Codex-Vorschlag, noch nicht als Nutzerentscheidung übernommen: vier gültige Quests bereits nach dem ersten Request sofort veröffentlichen“ | recherche/ABNAHME_208_… Z.7: „Vier unabhängig gültige und gemeinsam konfliktfreie Verträge genügen schon beim ersten Aufruf.“ | nicht geprüft |
| 3 | Folgetag: Legacy-`boardNeed` füllt nur eine Lücke nach → stattdessen neue Fünfertafel am nächsten Spieltag | F208 Z.29; R208 Z.17 | 23.11.2026 | ersetzt (Korrektur nach Nutzerfeedback); Umsetzung .208 nicht einzeln geprüft | „Am nächsten Spieltag wird nach der bisherigen `.207`-C-Regel bei bewusstem Boardlesen eine neue Fünfertafel generiert“ | – | nicht geprüft |
| 4 | Naturgefahren und große Stürze: faire, vorher erkennbare Risiken, Alternativen, kein Tod ohne Entscheidung; tödliche Sturzsimulation | F208 Z.35, Z.82; R208 Z.21 | 23.11.2026 | zurückgestellt | „Offen für später, nicht Teil dieses Patches: faire, vorher erkennbare Risiken bei großen Stürzen und Naturgefahren“ | – | nicht geprüft |
| 5 | Sammelzeile Patch 1: Hindernisschaden direkt in der Systemkarte, Fail-forward-Wortlaut, „a second look costs nothing“ | F208 Z.35–43 | 23.11.2026 | umgesetzt .208 | „Hindernis · −14 HP · 80 → 66“ | ABNAHME_208 Z.11 bestätigt „−14 HP · 80 → 66“ | – |
| 6 | Allgemeiner Major/Minor-Zug statt bloßer Checkbox „Näher gehen“; Checkbox kein freier dritter Schritt | F208 Z.58; R208 Z.9 | 23.11.2026 | umgesetzt .208 (Kanon); Checkbox-Ansatz ersetzt | „Der Spieler hat ausdrücklich nicht nur eine Checkbox „Näher gehen“ gewünscht, sondern einen allgemeinen Major-/Minor-Zug“ | – | prod276/src/action_composer.js:42–43 (Minor-Auswahl, Umkehr-Button) |
| 7 | Flucht als frei kombinierbarer Major (Codex-Fassung) | R208 Z.19; F208 Z.52 | 23.11.2026 | ersetzt durch „Flucht = ganzer Turn“ | „behandelt Flucht als ganzen Turn; keine Minor-Kombination ohne neue Nutzerentscheidung“ | siehe Nr. 28 | – |
| 8 | „Abstrakte“ Teildeckung ohne Geländequelle (Codex) | R208 Z.18; F208 Z.54 | 23.11.2026 | ersetzt (echte Deckung nur bei vorhandenem, erreichbarem Schutz) | „Optional „abstrakte“ Teildeckung ohne klare Geländequelle“ | – | – |
| 9 | Seitwärtsschritt/Ausweichen als Minor: 25 % gegen Distanzangriffe, kein Bandwechsel, keine persistente Deckung, keine Doppelanrechnung | F208 Z.53–54, Z.81; R208 Z.18, Z.24 | 23.11.2026 | umgesetzt .208 | „Neu vom Nutzer zugelassene Alternative: Wenn reale Deckung technisch zu aufwendig wird, vorerst Seitwärtsschritt/Ausweichen als Minor“ | Balancefrage in V208 (Nr. 17) | prod276/src/combat.js:363, 397, 948 (Sidestep, „expires on the next turn“) |
| 10 | Echte ortsgebundene Deckung als PC-Minor, wenn die Szene sie ausweist und erreichbar ist | F208 Z.53–54 | 23.11.2026 | ungeklärt: Quelle gibt „vorerst“ den Seitwärtsschritt als Ersatz; ob echte Deckung später PC-Minor wurde, steht in den Quellen nicht | „Echte Deckung als Minor nur, wenn der aktuelle Szenenzustand sie wirklich ausweist und Alaric sie mit einem Minor erreichen kann“ | – | prod276/src/combat.js:950 `canSeekCover` (NPC-Pfad; PC nicht geprüft) |
| 11 | HUD + Freitext kompatibel kombinieren; abgewiesene Aktion darf nicht in die Narratorhistorie | F208 Z.64; R208 Z.20 | 23.11.2026 | umgesetzt .208 (laut Kopfverweis/Kanon, nicht einzeln geprüft) | „Ein `action_error` mit null Events ist kein wirksamer Zug.“ | – | – |
| 12 | Zurückgestellt: Schwarm-/Schadensnerfs, neue Loot-/Preisregeln, flächendeckende Promptoptimierung, zusätzliche Extractorrepairs, allgemeine taktische Geländesimulation | F208 Z.82 | 23.11.2026 | zurückgestellt | „Zurückstellen: Schwarm-/Schadensnerfs, tödliche Sturzsimulation, neue Loot-/Preisregeln, flächendeckende Promptoptimierung, zusätzliche Extractorrepairs“ | V208 Z.51: Geländesystem „nicht begründet“ | – |
| 13 | Beobachtungspunkte: unklare Questfakt-Ablehnungen, Sichtbarkeit des Stealth-Ergebnisses | F208 Z.82; R208 Z.26 | 23.11.2026 | offen (Beobachtung) | „Unklare Questfakt-Ablehnungen und die Sichtbarkeit des Stealth-Ergebnisses beim nächsten persönlichen Test gezielt beobachten.“ | – | – |
| 14 | Kein Monsternerf und kein starres Level-1-Quota trotz User10-Befund | R208 Z.26 | 23.11.2026 | zurückgestellt (bewusst kein Pflichtpatch, Designfrage) | „das Nutzerfeedback fordert hier keinen unmittelbaren Monsternerf und kein starres neues Level-1-Quota“ | – | – |
| 15 | Handels-HUD .207: echte Shop-/Mengen-/Verhandlungsbewertung | R208 Z.26 | 23.11.2026 | offen | „Echte Shop-/Mengen-/Verhandlungsbewertung bleibt offen.“ | – | – |
| 16 | Regeln für offenen First Strike/echten Ambush ändern | F208 Z.81 | 23.11.2026 | offen (gesondert zu entscheiden) | „Einen Wechsel dieser Regeln gesondert entscheiden.“ | siehe Nr. 29 | – |
| 17 | Ressourcenloser Sidestep als mögliche Standardwahl (Dominanz) | V208 Z.19–21, Z.51 | 24.11.2026 / .208 | offen (vor Zahländerung messen) | „immer Ausweichen wäre dann eine dominante Wahl“ | – | nicht geprüft |
| 18 | HUD-Hinweis „nur gegen Distanzangriffe“ bzw. Lagevorschau | V208 Z.23–25 | 24.11.2026 | teilweise (Einschätzung: kurzes Label ja, Lagevorschau nicht geprüft) | „Im HUD daher entweder „Ausweichschritt – nur gegen Distanzangriffe“ mit knapper erklärender Zeile“ | – | prod276/src/action_composer.js:380 Label `Ausweichen · Distanzschutz` |
| 19 | Aktionsverhältnis im Solospiel: eigene Balanceprobe; keine Nerfs oder Extra-Aktionen aus einem einzelnen Tod | V208 Z.27–29 | 24.11.2026 | offen | „weder Schadensnerfs noch Extra-Spieleraktionen aus genau einem Todesfall ableiten“ | – | – |
| 20 | Kompaktes Kampf-HUD: Minor eingeklappt, Reihenfolge nur bei zwei Schritten, ein Umkehr-Klick | V208 Z.35–43 | 24.11.2026 | teilweise (Stichprobe) | „Reihenfolge nur bei zwei echten Schritten: statt dauerhafter Dropdown `Hauptaktion → Nebenaktion` als eine klickbare Umkehren-Aktion“ | recherche/USER11_208_ENTSCHEIDUNG.md Z.33 (Empfehlung für .209) | prod276/src/action_composer.js:43, 382 (`⇄ Tauschen` nur mit gewählter Minor); Minor bleibt ein Select, kein „＋ Nebenaktion“ |
| 21 | UX-Test mit drei HUD-Varianten A/B/C in derselben Szene | V208 Z.45 | 24.11.2026 | offen (in diesen Quellen nicht durchgeführt) | „Für einen späteren UX-Test drei Varianten getrennt mit derselben ursprünglichen Szene prüfen“ | – | – |
| 22 | AP-Pool nach DOS2, neue Reaktionen, allgemeines Geländesystem | V208 Z.13, Z.51 | 24.11.2026 | verworfen (nicht begründet) | „Eine AP-Architektur, neue Reaktionen oder allgemeines Geländesystem aus dieser Recherche sind nicht begründet.“ | – | – |
| 23 | Deterministischer Balance-Prüfplan (1v1/1v3, Major+Sidestep, Guard+Schritt …) | V208 Z.49 | 24.11.2026 | offen | „Den Test nicht anhand eines einzigen Todesfalls oder nur des besten Charakters optimieren.“ | – | – |

### 1b · Haupt-/Nebenaktion (MM) und Annäherung (K192)

| Nr | Idee/Variante/Entscheidung (kurz) | Quelle | Datum/Build | Status | Beleg-Zitat | Spätere Ablösung | Code-Stichprobe |
|---|---|---|---|---|---|---|---|
| 24 | Sammelzeile Main/Minor: ein Main + ein Minor; normaler Schritt = Minor; `activation:'minor_action'` für blink/evasive_step/quickstep; Encounter-Marker; NPC-Parität | MM Z.28–38, Z.63–77, §7 | 28.10.2026 / .104 | Quelle: beschlossen, nicht implementiert → umgesetzt .208 (Kanon) | „Pro eigenem normalen Turn, nicht pro globaler Runde: höchstens eine Hauptaktion + eine Nebenaktion.“ | F208 baut darauf auf | prod276/src/action_composer.js:57 `combatSlot(...)==='minor'` |
| 25 | Früherer Entwurf „Main + Minor + zusätzlicher normaler Schritt“ (an den Angriff gekoppelte Gratisbewegung) | MM Z.28 | 28.10.2026 | verworfen/ersetzt | „Der frühere Entwurf mit „Main + Minor + zusätzlichem normalen Schritt“ war insoweit falsch und ist durch diese Regel ersetzt“ | – | – |
| 26 | Ungenutzten Main gegen zweite Minor tauschen; Budget über mehrere Eingaben (`minor_remaining`) | MM Z.32, Z.77; V208 Z.9 | 28.10.2026 | verworfen | „Kein Tausch einer ungenutzten Hauptaktion gegen eine zweite Nebenaktion.“ | – | – |
| 27 | Aktionsart aus Tags, Name oder LLM ableiten; dynamische Skills automatisch zu Minors umstufen | MM Z.13, Z.19, Z.70 | 28.10.2026 | verworfen | „Keine Ableitung aus `Utility`, `Defensive`, Name oder LLM-Einschätzung.“ | – | – |
| 28 | Flucht plus defensive Nebenaktion | MM Z.36; R208 Z.19; KW Z.23 | 28.10.2026 | zurückgestellt (nicht im Erstumfang; braucht neue Nutzerentscheidung) | „Keine zusätzliche defensive Nebenaktion zur Flucht in diesem Patch.“ | R208 Z.19 bestätigt Flucht als ganzen Turn | – |
| 29 | True Ambush: Kombination bzw. volle Main+Minor-Phase in Runde 0 | MM Z.174, Z.182, Z.281 | 28.10.2026 | zurückgestellt | „Falls später auch Runde 0 eine volle Phase erlauben soll, ist das eine zusätzliche Balanceentscheidung“ | F208 Z.81 (Nr. 16) | – |
| 30 | Spätere Minor-Erwerbe/-Evolutionen, Mobility-Composer, dynamisch erworbene Minor-Skills | MM Z.70, Z.281 | 28.10.2026 | zurückgestellt | „Spätere Minor-Erwerbe/Evolutionen und eine volle Ambush-Kombinationsphase gehören ausdrücklich nicht zum Erstumfang.“ | – | nicht geprüft |
| 31 | Blink ohne Mehrwert gegenüber dem normalen Minor-Schritt (Designfolge); Zwei-Band- oder Teleport-Buff | MM Z.268 | 28.10.2026 | offen (Messfrage); ein Buff ist ausdrücklich ausgeschlossen | „keinen heimlichen Zwei-Band-Buff oder neue Teleport-/Hindernisregeln hinzufügen“ | – | – |
| 32 | Obergrenze für gestapelte defensive Effekte (Deflect + Evasive = 43,75 %) | MM Z.270 | 28.10.2026 | offen (nur bei Messbefund) | „Kein neues Stacking-Cap ohne Messergebnis.“ | – | – |
| 33 | Zahlenfreigabe Evasive 25 %, Quickstep 20 %, Blink 8 MP (Simulatorvergleich) | MM Z.273, Z.281 | 28.10.2026 | offen | „Offen bleibt die zahlenmäßige Balancefreigabe nach dem beschriebenen Vergleich“ | V208 §4 wiederholt den Prüfplan | – |
| 34 | Bei Reichweitenfehler nur den Bewegungsteil buchen | K192 Z.32–37 | 15.11.2026 / .192 | verworfen (ohne Main/Minor) | „Ohne Main/Minor würde eine Teilbuchung dem Spieler einen Zug nehmen, den er vielleicht anders genutzt hätte“ | – | – |
| 35 | Variante A: OPEN-DECISION-Karte; Meldung unterscheidet „keine Bewegung angesagt“ von „reicht nicht“ | K192 Z.41–45, Z.55 | 15.11.2026 | offen (Empfehlung „zuerst A“) | „Die Meldung unterscheidet „keine Bewegung angesagt“ von „angesagte Bewegung reicht nicht“.“ | – | prod276/src/combat.js:563 – Meldung „no declared movement brings it into range“ unverändert → nicht erkennbar umgesetzt |
| 36 | Variante B: Teilbewegung außerhalb des Kampfes, nur ohne bedingte Formulierung; Entdeckung beim Annähern | K192 Z.46–49 | 15.11.2026 | offen | „Offene Frage: ob das Annähern selbst entdeckt wird.“ | teilweise berührt durch Stealth S1, lokaler Schritt .156 (Einschätzung) | nicht geprüft |
| 37 | Variante C: Konter- und Lauerangriff („readied action“) | K192 Z.50–52 | 15.11.2026 | zurückgestellt | „Das braucht die Initiative-/Reaktionsregeln des Kampfs und gehört zu Main/Minor. Nicht vorziehen.“ | MM und F208 sehen keine Readied Action vor | prod276: kein Treffer für readied/ready action in src/combat.js, src/v4/planner.js, src/engine.js |
| 38 | Variante D: Teilbewegung im Kampf erst mit Main/Minor | K192 Z.53 | 15.11.2026 | ersetzt durch Main/Minor .208 (Einschätzung: normale Bewegung als Minor deckt D ab) | „Teilbewegung erst mit Main/Minor (normale Ein-Band-Bewegung als Nebenaktion). Bis dahin nur A.“ | MM Z.28, F208 | – |

### 1c · Kampfwerte und Flucht (KW)

| Nr | Idee/Variante/Entscheidung (kurz) | Quelle | Datum/Build | Status | Beleg-Zitat | Spätere Ablösung | Code-Stichprobe |
|---|---|---|---|---|---|---|---|
| 39 | Fluchtmalus des PC je weiterem ENGAGED-Verfolger von −10 auf −5 Prozentpunkte senken | KW Z.20 | .71/.72 (git 30.10.2026) | offen (historischer Kandidat); nicht umgesetzt | „Kandidat nur für PC-Flucht unter mehreren ENGAGED-Verfolgern“ | – | prod276/src/combat.js:1350 – weiterhin `- 10 * (from.length - 1)` |
| 40 | Alternative: Fluchtwurf belassen, wenn Range-/Startbedingungen die Ursache sind | KW Z.20 | .71/.72 | offen (Variante) | „Alternative: ursprünglichen Wurf belassen, wenn die Simulation vorrangig Range-/Encounter-Startbedingungen als eigentliche Ursache zeigt.“ | – | – |
| 41 | Globale Monster-HP/ATK/DEF- oder Mage-HP-Buffs; Herunterskalieren auf PC-Level | KW Z.21 | .71/.72 | verworfen | „Vermeide globale Monster-HP-/ATK-/DEF- oder Mage-HP-Buffs, nur weil fünf Wespen einen Mage töten.“ | AB Z.488 bestätigt | – |
| 42 | Gezielte Kalibrierung eines ursächlichen Parameters bei Novice-Gruppenburst (Anker, Startband) | KW Z.21 | .71/.72 | offen | „eng einen ursächlichen Parameter kalibrieren“ | – | – |
| 43 | Gefahr vor Kampfbindung erkennbar machen; Abdrehen ohne künstlichen Kampfstart | KW Z.22 | .71/.72 | teilweise (Einschätzung) | „darf er ohne künstlichen Kampfstart abdrehen“ | SU Z.15 (Paket G .214): PULSE-Gefahrenhinweis vor der Entscheidung | – |
| 44 | Simulator-Policies mit Flucht, First Strike und frühem Ausweichen; ≥500 Läufe je Zelle (KB1–KB7) | KW Z.10, Z.19, Z.32 | .71/.72 | offen | „Die ursprüngliche Simulator-Auswahl ohne Flee nicht als repräsentative Mage-/Rogue-Spielintelligenz verwenden.“ | AB Z.361: auch .195 ohne „Flucht-/Kiting-/Deckungsoptimierung“ | – |

### 1d · Stealth (ST)

| Nr | Idee/Variante/Entscheidung (kurz) | Quelle | Datum/Build | Status | Beleg-Zitat | Spätere Ablösung | Code-Stichprobe |
|---|---|---|---|---|---|---|---|
| 45 | Sammelzeile S1: optionales `manner` (stealth, scope action/destination) an GO, journey.continue, lokalem Move | ST §4–5, Z.154 | 05.11.2026 / .155 | umgesetzt .156 | „S1 ist nach dem angenommenen Gegenfeedback vom 04.11.2026 als .156 umgesetzt“ | – | prod276/src/v4/planner.js:86, 562–569 |
| 46 | Das `.155`-If auf Continue und weitere Kommandonamen ausweiten | ST Z.65 | 05.11.2026 | verworfen | „Search/Take verdrängen später wieder ihr Hauptvorhaben. Als Gesamtplan nicht empfohlen.“ | – | – |
| 47 | Stealth nur über `needs` verknüpfen | ST Z.66 | 05.11.2026 | verworfen (höchstens als Übergang) | „Nur als Übergang für eindeutig gebundene `.155`-Pläne sinnvoll.“ | – | – |
| 48 | S2: lokaler Search und TAKE eines bekannten freien Objekts mit Stealth-Zusatz | ST Z.98–104, Z.144, Z.154 | 05.11.2026 | zurückgestellt (bis nach dem persönlichen Test) | „S2 wartet wie empfohlen auf den persönlichen Spieltest der Grundlage.“ | – | prod276/src/v4/planner.js:86 „Do not put manner on searches, takes, skills or other actions yet“ → nicht umgesetzt |
| 49 | S2-Regel: erlaubte Aufnahme/Suche bleibt bestehen, auch wenn sie bemerkt wird; kein Rollback | ST Z.145 | 05.11.2026 | zurückgestellt (fachlich entschieden, nicht umgesetzt) | „Für S2 fachlich übernommen, noch nicht umgesetzt: Zulässige Aufnahme/Suche kann erfolgt sein und dennoch bemerkt werden.“ | – | wie Nr. 48 |
| 50 | „Nur nehmen, wenn unbemerkt“; Diebstahl-/Rollback- und Abbruchbedingungen | ST Z.59, Z.103 | 05.11.2026 | zurückgestellt (Clarify oder gesonderte Freigabe) | „Clarify bzw. gesonderte Freigabe statt einer versteckten Diebstahl-/Rollbackmechanik“ | – | – |
| 51 | Unbekannte Objekte heimlich finden/nehmen (`take {new}`), NPC-verwahrte Questware | ST Z.47 | 05.11.2026 | zurückgestellt | „Besondere Grenze, vorerst nicht pauschal S2“ | – | – |
| 52 | Hindernis leise öffnen/passieren (`attempt`) mit zweiter Detection-Probe | ST Z.48 | 05.11.2026 | offen | „Zweite Detection-Probe erst unterstützen, wenn Durchführung und mögliche auffällige Wirkung eindeutig abgegrenzt sind“ | – | – |
| 53 | Heimliches drop/give/use/equip/unequip | ST Z.49 | 05.11.2026 | zurückgestellt | „Später einzeln nach Wirkung prüfen“ | – | – |
| 54 | Stealth für gather/work/craft/errand; `manner` auf other, Craft, Fähigkeiten, Feature-Attempts | ST Z.50, Z.107 | 05.11.2026 | verworfen (pauschal) | „Kein allgemeines `manner` auf `other`, Craft, Fähigkeiten oder Feature-Attempts freischalten.“ | – | – |
| 55 | Dauerstealth bzw. versteckt rasten (ganze Nacht unbemerkt) | ST Z.51 | 05.11.2026 | verworfen | „Keine neue Dauerstealth-/Rastmechanik.“ | – | – |
| 56 | Alle Gegenstands-/Suchaktionen bis nach der Erzählung vorbuchen | ST Z.106 | 05.11.2026 | verworfen | „wäre ein größerer Architekturumbau und ist nicht empfohlen“ | – | – |
| 57 | Stealth-Ressource, Schleichtempo, Geräuschtabelle, Beobachter-KI, dauerhafte Stealthhaltung | ST Z.120 | 05.11.2026 | verworfen | „Keine neue Stealth-Ressource, Schleichen-Geschwindigkeit, Geräuschtabelle, Observer-KI oder permanente Stealthhaltung.“ | – | – |
| 58 | Mehrere Stealth-Reiseetappen in einem Plan | ST Z.154, Z.83 | 05.11.2026 | teilweise (werden nur geklärt, nicht ausgeführt) | „Mehrere Stealth-Reiseetappen werden zunächst geklärt“ | – | – |

### 1e · Bossloot (BL, GBL)

| Nr | Idee/Variante/Entscheidung (kurz) | Quelle | Datum/Build | Status | Beleg-Zitat | Spätere Ablösung | Code-Stichprobe |
|---|---|---|---|---|---|---|---|
| 59 | Sammelzeile Bossloot V1 Variante A: sofort gebucht, SPECIAL REWARD, deterministisch, U1–U11 nach GBL | BL §2–5; GBL §2–3 | 15.11.2026 / .192 | Quelle: noch nicht implementiert → umgesetzt .193 (Code) | „GO für einen kleinen eigenständigen Bossloot-V1-Patch mit folgenden verbindlichen Abweichungen von Claudes Empfehlung.“ | – | prod276/src/v4/special_rewards.js:1 „Bossloot V1 (.193)“ |
| 60 | Variante B: physische Lootbox, die geöffnet werden muss | BL Z.102; GBL Z.25 (U9) | 15.11.2026 | verworfen als Mechanik (nur als Darstellung) | „als Darstellung möglich, nicht als Mechanik“ | – | – |
| 61 | Variante C: Schatzkammer-Abschnitt (B5) nach dem Boss; Explorationsloot/Hort-Abschnitte | BL Z.18, Z.103, Z.380 | 15.11.2026 | zurückgestellt | „später, nicht V1“ | – | nicht geprüft |
| 62 | Variante D: Belohnung nur über die Gilde | BL Z.104 | 15.11.2026 | verworfen (Urteil „nein“) | „Nicht das gewünschte Fundgefühl; Gildengeld existiert schon“ | – | – |
| 63 | Variante E: benannte Unikate mit Sondereffekten | BL Z.105, Z.378 | 15.11.2026 | zurückgestellt (braucht Effektsystem für Ausrüstung) | „Benannte Unikate mit Effekten, sobald Ausrüstung Effekte tragen kann (eigener Fachplan).“ | – | – |
| 64 | U1: Gildenjagdziele `qtype major/dangerous` als Elite werten | BL Z.390; GBL Z.17 | 15.11.2026 | verworfen | „Ein gewöhnliches hochstufiges oder `qtype:major`-Jagdmonster wird nicht allein dadurch Elite.“ | – | – |
| 65 | U1-Rest: menschliche NPCs als Elite-Kategorie | GBL Z.17 | 15.11.2026 | zurückgestellt | „Menschliche NPCs ohne entsprechende explizite Engine-Kategorie sind nicht still als Elite zu behandeln; Erweiterung später separat.“ | – | – |
| 66 | U3-Alternative: jeder Zyklus gleich, ohne Erstbezwingungsgarantie | BL Z.392; GBL Z.19 | 15.11.2026 | ersetzt (Erstsieg garantiert, Wiederholung 35/60 %) | „Erste eigenhändige bezwungene Dungeonrollen-Begegnung garantiert“ | – | – |
| 67 | U4: rein klassengewichteter Pool mit 15 % Fremdware (Claude-Vorschlag) | BL Z.393; GBL Z.20 | 15.11.2026 | ersetzt durch Hybrid 70 % Klasse / 30 % Gegner-/Dungeonthema | „Hybrid, nicht rein klassenoptimiert“ | – | nicht geprüft |
| 68 | U5: ursprüngliche Exceptional-Raten (Endboss erst 25 %, Guardian 7 %, Elite 2 %) | BL Z.159–169, Z.394; GBL Z.21 | 15.11.2026 | ersetzt (10 % / 2 % / 0 %) | „Exceptional zulassen, aber deutlich seltener: Elite 0 %, Guardian erster Sieg 2 %“ | – | – |
| 69 | U6: seltene Gegenstände eines höheren Power Ranks | BL Z.395, Z.382; GBL Z.22 | 15.11.2026 | zurückgestellt | „Kein Gegenstand eines höheren Power Ranks in V1.“ | – | – |
| 70 | U8: Passive Stone als Bossbeute (ab E-Endbossen, mit Effektkatalog) | BL Z.377, Z.397; GBL Z.24 | 15.11.2026 | zurückgestellt (eigener E+-Fachplan) | „Passive Stones nein in V1.“ | – | prod276/src/v4/commands.js:1285–1286 – Passive Stone wird weiterhin verweigert |
| 71 | U10/Tatenbuch: `solo`, Stufenabstand und Erstbezwingung als Belege für die Klassenentwicklung | BL Z.379; GBL Z.26 | 15.11.2026 | zurückgestellt | „`solo` nur als historischer Tatbeleg, kein Extra-Loot und kein Tatenbuch in V1“ | – | nicht geprüft |
| 72 | U11: Trophäe bei jedem Endbosssieg, auch bei Wiederholung (Claude: „immer“) | BL Z.144, Z.400; GBL Z.27 | 15.11.2026 | ersetzt (nur beim ersten Endbosssieg garantiert) | „Nicht bei jeder Reset-Wiederholung garantiert“ | – | prod276/src/v4/special_rewards.js:85 `tier === 'boss' && first` |
| 73 | Handwerk mit Trophäen und Organen | BL Z.213, Z.381 | 15.11.2026 | zurückgestellt | „Handwerk mit Trophäen und Organen.“ | – | – |
| 74 | Rang-/Qualitätskalibrierung: F-exceptional 22 liegt über E-exceptional 20 | GBL Z.71; BL Z.91 | 15.11.2026 | offen (als eigener Punkt) | „F-exceptional-Waffe mit 22 > E-exceptional mit 20 ist ein echter Progressionskonflikt.“ | AB §7, siehe Nr. 117–119 | siehe Nr. 117 |
| 75 | Bossstärke („Floorboss mindestens L10“, „Ebene 2 erst nach dem Floorboss“), Boss-Bodyplan, Bossfähigkeiten; Belohnung wächst nicht automatisch mit | BL Z.329–330; GBL Z.84 | 15.11.2026 | offen (außerhalb des Plans) | „Werden Bosse stärker, steigen die Belohnungen nicht automatisch mit“ | AB Z.488: kein Nutzen pauschal höherer Bosswerte | – |
| 76 | Statprogression PC: Favoritenwachstum +7 → +5 | GBL Z.7, Z.84 | 15.11.2026 | umgesetzt .195 (laut AB) | „Statprogression 7→5 ist ein gesonderter Patch“ | AB Z.11–22 (Patchnote STAT_GROWTH_195) | – |

### 1f · Monster A1/A2 (MA, RA1, RA2)

| Nr | Idee/Variante/Entscheidung (kurz) | Quelle | Datum/Build | Status | Beleg-Zitat | Spätere Ablösung | Code-Stichprobe |
|---|---|---|---|---|---|---|---|
| 77 | Sammelzeile A1-α: `only_if`/`unless`, Horn, `traits` bis 240 Zeichen, Aliase, Ankerangriff kein Beleg (D6, D9, K1, K2) | MA §2.1, §9; RA1 | 12.–13.11.2026 / .179→.184 | umgesetzt .184 | „A1-Fachumfang weitgehend korrekt umgesetzt“ | – | – |
| 78 | A1-β: Extractor meldet `features` aus festem Vokabular | MA Z.105, Z.306 | 12.11.2026 | zurückgestellt (erst weitere Daten nötig) | „erst wenn A1-α viele Fehlnegative zeigt“ | – | – |
| 79 | A1-γ / M-E: Artkarte je Kampagne (`species.established`) | MA Z.106, Z.307; MD Z.348, Z.475 | 12.11.2026 / 28.10.2026 | zurückgestellt (MA: jetzt NO-GO; MD: offene Nutzerentscheidung) | „Sinnvoll erst, wenn Paket B Signaturen braucht, die je Art und nicht je Exemplar gelten“ | – | prod276: kein `species.established`; `speciesAnchor` (src/content.js:245) arbeitet ohne Kampagnenzustand |
| 80 | A2-A: Waffe beim Tod aus der Beschreibung lesen (`weaponFamily(desc)`, auch MD-Pfad „M-D+“) | MA Z.122, Z.310; MD Z.346 | 12.11.2026 | verworfen | „rückwirkend; Beschreibung kann Alarics Schwert oder eine Wandwaffe nennen“ | ersetzt durch A2-B (.186) | – |
| 81 | A2-C: Personenblatt für humanoide Kreaturen | MA Z.124 | 12.11.2026 | verworfen | „Größenordnung von C1 (Sapienz); Kampfwerte ändern sich; überdimensioniert“ | – | – |
| 82 | A2-D: nur die Beute an den Besitz koppeln, Angriff bleibt unverändert | MA Z.125 | 12.11.2026 | verworfen | „„unarmed strike“ und erbeuteter Speer passen nicht zusammen“ | – | – |
| 83 | Sammelzeile A2-B: Ausrüstung im Profil, Loadout, `armed`, Kampfzeile (A2-1 bis A2-3; D1, D3, D4, D5; K3, K5–K7) | MA §2.3, §9.5; RA2 §3 | 12.–13.11.2026 / .186 | umgesetzt .186 | „Fachlicher GO für beide Pakete“ | – | prod276/src/engine.js:557 |
| 84 | A2-4 / D8: Ausrüstung in DUNGEON AHEAD vorab ankündigen (verbindliche Slot-Ausrüstung) | MA Z.300, Z.387, Z.428, Z.441, Z.460 | 12.11.2026 | zurückgestellt | „A2-4 nur nach eigener Entscheidung zur Verbindlichkeit von Slots“ | RA2 Z.5: „A2-4/D8 zurückgestellt“ | prod276/src/v4/living.js:277–297 – `say()`/DUNGEON AHEAD ohne Ausrüstung → nicht umgesetzt |
| 85 | D2: echter Fernkampf (MEDIUM) für Kreaturen mit Bogen, Goblin-Späher mit Bogenangriff | MA Z.294; MD Z.556 (§10.2), Z.607 | 12.11.2026 | zurückgestellt (eigener Kampf- und Balanceauftrag) | „Eine echte Reichweite MEDIUM wäre ein Kampf- und Balanceschritt (eigener Auftrag)“ | – | prod276/src/engine.js:557 „a focus or a bow changes no attack (D2)“ |
| 86 | D5-Alternative: Altprofile ohne `gear` bekommen keine Waffenbeute | MA Z.297, Z.448 | 12.11.2026 | ersetzt durch Legacy-Quote | „alte Zufallsquote behalten (Replay- und Bestandsschutz); alternativ keine Waffe“ | RA2 Z.35: alte `spec.gear`-Quote bleibt | – |
| 87 | D4-Alternative: erbeutete Waffen immer verwertbar | MA Z.296 | 12.11.2026 | ersetzt durch Verwertbarkeitswerte 0,55 / 0,4 / 0,7 | „alternativ immer verwertbar (mehr Beute)“ | RA2 Z.29 | – |
| 88 | Gemischte Gruppen: Bewaffnung je Mitglied verteilen oder als Liste melden | MA Z.345, Z.427, Z.450 | 12.11.2026 | verworfen (Regel „gilt für alle oder null“, Restwiderspruch hingenommen) | „Es gibt keine Verteilung und keine Liste je Mitglied.“ | – | – |
| 89 | Getrennter Art-Identitäts- und Anzeigeschlüssel für Beutestapel (GPT A1-b) | MA Z.335, Z.403 | 12.11.2026 | verworfen | „Ein getrennter Art- und Anzeigeschlüssel ist überdimensioniert“ | Altstapel nicht migriert (RA1 Z.24) | – |
| 90 | Waffe vor dem Tod übertragen (Entwaffnen, take/give von `profile.gear`); später aufgehobene Waffe ändert das Profil | MA Z.169, Z.429; RA2 Z.39 | 12.–13.11.2026 | zurückgestellt (bewusste Grenze) | „keine heimliche Freigabe von Waffenübertragungen“ | – | – |
| 91 | R1: lange Kreatur-`traits` öffnen über Rollenwörter eine Geldautorität (Strafe/Raub) | RA1 Z.11–13 | 13.11.2026 / .184 | behoben .185 (Code) | „uneingeschränkte technische Freigabe bis R1-Gegenprobe/ggf. kleinem Schutzpatch zurückgestellt“ | – | prod276/src/v4/envelope.js:83–86 („.185 (Monster A1 review R1)“, Rollentext nur bei `kind === 'npc'`) |
| 92 | Restrisiko der Wortlisten (z. B. „legs like a spider's“) | RA1 Z.25 | 13.11.2026 | offen (akzeptiertes Restrisiko) | „Verneinung und anatomische Belege bleiben Wortlisten.“ | – | – |
| 93 | Natürliche Abnahme A1/A2 (`armed`-Meldungen, Gruppensemantik, Passung von Waffe und Beute) | RA1 Z.13; RA2 Z.13, Z.39 | 13.11.2026 | offen (in diesen Quellen) | „Monster A2 ist technisch prüfbereit; eine natürliche Spieler- und Modellfreigabe liegt noch nicht vor.“ | – | – |
| 94 | PAID HERE: eindeutige Zuordnung über eine explizite Original-Event-ID | RA2 Z.23 | 13.11.2026 / .186 | offen (kein Pflichtfix) | „Eindeutigkeit wird aus dem beim Fold vorhandenen offenen Angebot hergeleitet, nicht aus einer neuen expliziten Original-Event-ID.“ | – | nicht geprüft |

### 1g · Monsterdesign-Analyse (MD)

| Nr | Idee/Variante/Entscheidung (kurz) | Quelle | Datum/Build | Status | Beleg-Zitat | Spätere Ablösung | Code-Stichprobe |
|---|---|---|---|---|---|---|---|
| 95 | M-A großes Bestiarium / M-B weniger Anker | MD Z.350 | 28.10.2026 / .109 | verworfen | „weiterhin abzulehnen“ | – | – |
| 96 | M-F: LLM-Statblock je Art | MD Z.36, Z.349 | 28.10.2026 | verworfen | „abzulehnen. Balance je Art und zweite Wahrheit“ | – | – |
| 97 | Ökosystem-/Agentensimulation (UO, Dwarf Fortress), Gewebeschichten, eigene Speziesdatenbank | MD Z.34, Z.183, Z.357–360 | 28.10.2026 | verworfen | „Simulation: abzulehnen.“ | – | – |
| 98 | Moral- oder Temperamentzahl als Verhaltensskript | MD Z.35, §3.6 | 28.10.2026 | verworfen | „Eine feste Moralzahl je Art wäre ein verkapptes Temperament.“ | stattdessen C2 (Nr. 103) | – |
| 99 | Nachbau des Nemesis-Systems (Hierarchie, Aufstieg) | MD Z.37, Z.193 | 28.10.2026 | verworfen | „Keine Nachbildung des Hierarchie- und Aufstiegssystems.“ | C4 über NPC-Erinnerung (Nr. 105) | – |
| 100 | A3: Artkonsistenz je Kampagne (Anker des ersten Exemplars) | MD Z.381, Z.569; MA Z.20 | 28.10.2026 | offen; GPT lehnt die starre Form ab | „Kein globales „erstes Exemplar fixiert für immer den einzigen Anker““ | MA Z.20: A3 nur, wo A1/A2 sie brauchen | prod276/src/content.js:245 `speciesAnchor(content, text, supplied)` ohne Kampagnenzustand → nicht umgesetzt (Einschätzung) |
| 101 | A4: Content-Ehrlichkeit Core #7/#8 (versprochene Elite/Boss-Traits angleichen oder kennzeichnen) | MD Z.92, Z.382, Z.545 | 28.10.2026 | offen | „Core-#7/#8-Texte, die nicht ausgeführte Elite/Boss-Traits versprechen, angleichen oder als „nicht ausgeführt“ kennzeichnen.“ | MA Z.189 passt nur `loot._rule` an | prod276/content/monsters.json:546 `elite_boss_text` verspricht weiter „An Elite may gain one explicit defining species-fitting Trait“; kein Verweis in src/ |
| 102 | C1: `sapient` an `creature.new`, nur mit Beleg (Sprache, Werkzeug, Organisation) | MD Z.397, §10.3; MA Z.20 | 28.10.2026 | offen | „Optionales `sapient` an `creature.new`, nur mit Beleg (Sprache, Werkzeug, Organisation).“ | SU nutzt Sapienz nur bei NPCs (Nr. 126) | prod276/src/combat.js:88 Kreaturen `sapient: false`; src/v4/envelope.js:37 → nicht umgesetzt |
| 103 | C2: Lageanlässe (Verluste, Anführer gefallen, Brut bedroht, Fluchtweg frei) als Hinweis an den Narrator | MD Z.403, §10.3 | 28.10.2026 | offen | „Lageanlässe statt Moralzahl.“ | – | nicht geprüft |
| 104 | C3: Populationen an Wildnis- und Höhlenorten ohne Simulation | MD Z.404, §10.3 | 28.10.2026 | offen (GPT: eigenes, größeres Feature) | „Regionale Populationen (C3) sind ein eigenständiges, größeres Feature“ | – | prod276/src/v4/population.js:1–3 (Architektur C .132: Populationszugehörigkeit); ob C3 damit erfüllt ist: ungeklärt |
| 105 | C4: sapiente Anführer als wiederkehrende Personen | MD Z.407 | 28.10.2026 | offen | „Sapiente Anführer als wiederkehrende Personen über die vorhandene NPC-Erinnerung (§3b). Kein Nemesis-Nachbau.“ | – | – |
| 106 | B1: Signaturbaukasten für Kreaturen (Gift/Blutung über Zeit, angekündigter Signaturangriff, Resistenz/Schwäche, Flug, Rudeltaktik) | MD Z.428–433, Z.258, §10.4 | 28.10.2026 | offen (Priorität 3; GPT: zuerst nur ein Signaturtyp) | „Kleiner, geschlossener Baukasten für Kreatursignaturen, fixiert im Profil bei der Materialisierung.“ | – | prod276/src/combat.js:413 Resistenz nur aus Passives; kein Treffer für poison/bleed/breath in combat.js → nicht umgesetzt |
| 107 | B2: „Was als Beute existiert, existiert auch im Kampf“ | MD Z.434, Z.585 | 28.10.2026 | ersetzt (GPT: als Gesetz zu stark; Beute und Fähigkeit getrennt belegen) | „als generelles Gesetz zu stark“ | – | – |
| 108 | B3: Bossphasen an HP-Schwellen (Ruf nach Artgenossen, Umgebungsgefahr, Schwachpunkt, Rückzug in den Hort) | MD Z.435–438, Z.587 | 28.10.2026 | offen | „Bosse als Ablauf statt Zahl.“ | – | prod276: kein Bossphasen-Symbol in src/ → nicht umgesetzt |
| 109 | Bosse mit Zusatzaktionen außerhalb des eigenen Zuges | MD Z.211, Z.472, Z.587 | 28.10.2026 | offen (Nutzerentscheidung) | „Zusatzaktionen erfordern eine eigene ausdrückliche Designentscheidung.“ | – | – |
| 110 | B4: Gefahr über Artwissen erkennen; Rang (nicht Level) im HUD zeigen | MD Z.439, Z.474 | 28.10.2026 | offen (Nutzerentscheidung) | „Rang im HUD zeigen oder Gefahr nur über Wissen und Erzählung vermitteln?“ | – | nicht geprüft |
| 111 | Paket B vorziehen: erster Schnitt (Gift + Atem) direkt nach Main/Minor | MD Z.460, Z.473 | 28.10.2026 | offen (Nutzerentscheidung) | „Wer Kampfvielfalt vor Glaubwürdigkeit stellt, kann aus B einen ersten Schnitt (Gift plus angekündigter Atem) direkt nach Main/Minor vorziehen.“ | – | – |
| 112 | Unbekannte Anatomie: Grundertrag ja, Spezialbeute nein (oder gar keine Beute) | MD Z.362, Z.468 | 28.10.2026 | in MD offen; mit A1 entschieden → umgesetzt .184 | „„Grundertrag ja, Spezialbeute nein“ (Empfehlung) oder „gar keine Beute ohne Beleg“?“ | RA1 Z.25: „Ein fehlendes echtes Artwort ergibt bewusst nur Grundbeute.“ | – |
| 113 | Hase und Kleintiere: Alias `rat` oder neuer Kleinwild-Anker | MD Z.469 | 28.10.2026 | in MD offen; Alias umgesetzt .184 | „dem nächstkleinen Anker zuordnen (Empfehlung `rat`) oder einen neuen Kleinwild-Anker schaffen?“ | RA1 Z.23 | – |
| 114 | Sapiente Monster: Ankerwerte + `sapient` oder eigene nicht menschliche Personvorlagen je Monsterkultur | MD Z.470 | 28.10.2026 | offen (Nutzerentscheidung) | „Ankerwerte plus `sapient` (Empfehlung) oder eigene, nicht menschliche Personvorlagen je Monsterkultur?“ | – | – |
| 115 | Lageanlässe: nur Hinweis an den Narrator oder deterministische Engine-Entscheidung | MD Z.471 | 28.10.2026 | offen (Nutzerentscheidung) | „reiner Hinweis an den Narrator (Empfehlung) oder eine deterministische Engine-Entscheidung bei bestimmten Lagen?“ | – | – |
| 116 | §10.6-Restfragen: Population anlegen, erste konterbare Signatur, Risiko-/Wirtschaftsvergleich, Artkonsistenz nach Fehlzuordnung | MD Z.603–618 | 28.10.2026 | offen | „keine acht bisherigen offenen Entscheidungen aus §7 beantwortet, keine neuen Regeln beschlossen“ | Fragen 1–4 und 6 teilweise durch A1/A2 beantwortet (Einschätzung) | – |

### 1h · Ausrüstung und Kampfbalance .195 (AB)

| Nr | Idee/Variante/Entscheidung (kurz) | Quelle | Datum/Build | Status | Beleg-Zitat | Spätere Ablösung | Code-Stichprobe |
|---|---|---|---|---|---|---|---|
| 117 | Variante „Minimal“: E-fine/superior/exceptional bei Waffen und Foki auf 15/19/23 | AB Z.430, Z.484 | 15.11.2026 / .195 | offen (Empfehlung, unbeschlossen) | „Empfehlung zunächst Minimal 15/19/23 für E-fine/superior/exceptional“ | – | prod276/src/v4/items.js:287 – Sonderwerte nur für `r === 'F'`, E per Formel; keine E-Korrektur erkennbar (Zahlen nicht nachgerechnet) |
| 118 | Variante „Moderat“: E-Waffen ×1,25 (18/23/28) plus NPC-Favoriten einmalig +1 | AB Z.432, Z.484 | 15.11.2026 | offen (Alternative) | „die 25-%-Variante 18/23/28 nur wählen, wenn ein deutlich stärkerer Rangschritt gewünscht wird“ | – | – |
| 119 | Variante „Umfassend“: alle Ränge 1+0,5R für Waffen und Rüstung, neue Preisformel | AB Z.434 | 15.11.2026 | zurückgestellt (langfristige Hypothese) | „keine Empfehlung zur sofortigen Umstellung von D–S“ | – | – |
| 120 | Statbudget menschlicher NPCs (32+7×(L−1)) auf das 5er-Budget des PC angleichen | AB Z.422, Z.485 | 15.11.2026 | Quelle: Empfehlung → später umgesetzt (Code, Build unbekannt) | „Menschliches NPC-Statbudget bewusst auf dieselben fünf Punkte angleichen.“ | – | prod276/src/npcgen.js:161 „one-time start bonus; later levels receive only the distributed free points“ |
| 121 | F-fine-Schild 4/3 → 5/3, Richtwert 56 → 64 cp | AB Z.430, Z.486 | 15.11.2026 | offen (Empfehlung) | „F-fine-Schild 4/3→5/3, Richtwert 56→64 cp.“ | – | nicht geprüft |
| 122 | Pauschal höhere Bosswerte, größere F-Waffen, Rüstungsgewichtssystematik, D–S-Neukalibrierung, allgemeiner Rüstungsnerf | AB Z.11, Z.488 | 15.11.2026 | verworfen (keine Datengrundlage) | „Dagegen haben die Daten keinen klaren Nutzen für pauschal höhere Bosswerte, größere F-Waffen“ | – | – |
| 123 | Bossloot-Dropraten ändern, um Rangbruch und Schildplateau zu beheben | AB Z.140 | 15.11.2026 | verworfen | „Keine Änderung der Dropraten erforderlich, um den belegten Rangbruch und das Schildplateau zu beheben.“ | – | – |

### 1i · Kapitulation und Verhandlung .214 (SU)

| Nr | Idee/Variante/Entscheidung (kurz) | Quelle | Datum/Build | Status | Beleg-Zitat | Spätere Ablösung | Code-Stichprobe |
|---|---|---|---|---|---|---|---|
| 124 | Sammelzeile: Kapitulation/Verhandlung als Major, Narratorentscheidung mit strukturierter Extraktion, Übergabe, Teilfrieden, PULSE-Gefahrenhinweis (Pakete A–G) | SU Z.5–15 | .214 | umgesetzt .214 als Kandidat (Produktfreigabe ausstehend); laut Kanon .214/.215 | „Die Produktfreigabe steht aus.“ | – | prod276/src/v4/surrender.js:8 |
| 125 | Verhandlungswurf durch die Engine (Zufallswert) | SU Z.17 | .214 | zurückgestellt (Designoption) | „Ein späterer Verhandlungswurf bleibt eine Designoption, falls im natürlichen Spiel ein konkreter Nutzen erkennbar wird.“ | – | prod276/src/v4/surrender.js: kein Treffer für roll/persuade → nicht umgesetzt |
| 126 | Verhandlung mit Monstern bzw. gewöhnlichen Kreaturen | SU Z.40, Z.94 | .214 | zurückgestellt (vorerst nur intelligente NPC-Gegner) | „Verhandlungsfähig sind zunächst intelligente NPC-Gegner.“ | hängt an C1 (Nr. 102) | prod276/src/v4/surrender.js:8 (`kind === 'npc'`) |
| 127 | Weitergehende Versprechen, mehrstufige Verhandlung | SU Z.94 | .214 | offen (bleibt erzählerisch) | „Weitergehende Versprechen bleiben erzählerisch.“ | – | – |
| 128 | Natürlicher Usertest, wie verlässlich der Narrator Interessen und Einzelzustimmung ausdrückt | SU Z.94 | .214 | offen | „Ein natürlicher Usertest muss noch zeigen, wie zuverlässig der reale Narrator Interessen, Zustimmung einzelner Gegner“ | – | – |

### 1j · Party (PF, P235)

| Nr | Idee/Variante/Entscheidung (kurz) | Quelle | Datum/Build | Status | Beleg-Zitat | Spätere Ablösung | Code-Stichprobe |
|---|---|---|---|---|---|---|---|
| 129 | Sammelzeile Party-System: Pakete 1–4, D1–D12 (Mitgliedschaft, Positionslinie, autonome Züge, XP-Pools, Questarbeit, Ansprüche) | PF Z.3, §8, Z.241 | 26.11.2026 / .216 | umgesetzt .217 | „Umsetzungsstand .217. Die vier Pakete und D10–D12 sind technisch abgenommen.“ | Vertrags-Eintritt vereinfacht nach P235 (Nr. 136, 141) | – |
| 130 | Obergrenze für die Gruppengröße | PF Z.5, Z.212 | 26.11.2026 | umgesetzt .217 als Entscheidung: keine Obergrenze | „PC plus ein oder zwei NPCs sind die Abnahmegrößen. Daraus folgt keine Kaderobergrenze.“ | – | – |
| 131 | Eigene Lernvorhaben der NPCs; NPCs nehmen spätere Klassen-/Passive-Angebote an | PF Z.138, Z.212 | 26.11.2026 | zurückgestellt (Folgearbeit) | „Selbstständige neue NPC-Lernvorhaben und die Annahme späterer Klassen-/Passive-Angebote sind Folgearbeit.“ | – | nicht geprüft (grep ohne Treffer, nicht aussagekräftig) |
| 132 | Was mit einem getrennten Verbündeten nach Sichtverlust geschieht | PF Z.116 | 26.11.2026 | offen | „Sein weiteres Schicksal nach Sichtverlust bleibt offen.“ | – | – |
| 133 | Variante A: freie Verträge reparieren (größeres Sprecherfenster, mehr Zustimmungsmuster) | P235 Z.64, Z.69 | .235 | verworfen (nicht empfohlen) | „für die Standardaufnahme nach H, AI, AJ und AK geringe Aussicht auf dauerhafte Entlastung“ | – | – |
| 134 | Variante B: strukturiertes Ja/Nein ohne gemeinsame Quelle für Karte, Prosa und Buchung | P235 Z.65 | .235 | ersetzt (in Variante D aufgegangen) | „Falls X das Ergebnis weiterhin aus beliebiger N-Prosa erraten muss, wandert das Problem nur von der Regex zur Modellinterpretation.“ | – | – |
| 135 | Variante C: rein algorithmisches Rekrutierungsmenü mit pauschalem Ja oder Nein | P235 Z.66 | .235 | verworfen (als alleinige Lösung) | „Ein pauschales Default-Ja würde Eigenständigkeit verschenken, ein Default-Nein den Sandboxzugang verengen.“ | – | – |
| 136 | Variante D: eigene Gruppe, eine strukturierte Beitrittsentscheidung des NPC, lokale Organisation (Warten, Folgen, Auflösen) | P235 Z.3, Z.67, Z.69 | .235 | Quelle: Empfehlung → später umgesetzt (Code; laut Auftrag .236–.244) | „Ich empfehle D.“ | – | prod276/src/v4/party_actions.js:58–59, 127, 145 (`invite`, `wait`, `follow`) |
| 137 | XP-Berechtigung für den ganzen Kader | P235 Z.86 | .235 | verworfen (Urteil „Verwerfen.“) | „Ein seit Tagen in der Gilde wartender NPC gewinnt EP beim Boss“ | – | – |
| 138 | XP-Berechtigung für alle bei der Auszahlung Anwesenden | P235 Z.87 | .235 | verworfen | „Verwerfen. Anwesenheit bleibt relevant für physische Zahlung.“ | – | – |
| 139 | Vergütung: Lohn nur für den Auftragnehmer | P235 Z.93 | .235 | verworfen (nicht empfohlen) | „Die erste macht gleichwertige Arbeit für Begleiter finanziell bedeutungslos.“ | – | – |
| 140 | Vergütung: eigener Vertrag je Mitglied und Auftrag (auch fiktiv) | P235 Z.93, Z.107 | .235 | verworfen | „Die zweite zwingt selbst Freunde bei jedem Folgeauftrag zum Verhandeln.“ | – | – |
| 141 | Standardteilung: gleiche Anteile am Gildenlohn, auch nach belegter Teilarbeit und Trennung (neue Aufträge) | P235 Z.93, Z.158 | .235 | Quelle: offene Nutzerentscheidung (Empfehlung) → später umgesetzt (Code) | „Soll das ausgeschiedene Mitglied auch nach Teilarbeit bei späterem Erfolg einen gleichen Anteil erhalten?“ | – | prod276/src/party_rewards.js:14, 81 (`standard`, `standard_workers`) |
| 142 | Alternative: Geldanteil nur bei Mitwirkung bis zur Zielerfüllung | P235 Z.93 | .235 | ersetzt durch Standardteilung (nicht empfohlen) | „Alternativ könnte der Geldanteil grundsätzlich weiteres Mitwirken bis zur Zielerfüllung voraussetzen.“ | – | – |
| 143 | Party ohne Pflichtquest; Standardorganisation wird beim freiwilligen Beitritt delegiert | P235 Z.158 | .235 | ungeklärt: in der Quelle offene Nutzerentscheidung; `wait`/`follow` existieren, „ohne Pflichtquest“ nicht geprüft | „Ich würde die Standardorganisation beim freiwilligen Eintritt delegieren und eine Party ohne Pflichtquest wählen.“ | wie Nr. 136 | prod276/src/v4/party_actions.js:127 (`wait`/`follow`) |
| 144 | Gemeinsames Gruppeninventar, automatischer Verkauf, Zugriff auf fremde Ausrüstung | P235 Z.99 | .235 | verworfen | „Gemeinsames Inventar würde Reichweite, Träger, Flucht und Besitzübergabe mehrdeutig machen.“ | – | – |
| 145 | Loyalitätszahl bzw. eigene Datenbank für Rekruten und Loyalität | P235 Z.67, Z.103 | .235 | verworfen | „Keine zusätzliche Datenbank für Rekruten, Loyalität oder Gruppeninventar anlegen.“ | – | – |
| 146 | Agency-Prüfung global lockern | P235 Z.119 | .235 | verworfen | „Ihre Entfernung aus dem normalen Partyweg rechtfertigt keine globale Lockerung der Agency-Prüfung.“ | – | – |
| 147 | Persönlicher Usertest 17 | P235 Z.3, Z.158 | .235 | zurückgestellt | „NO-GO für Usertest 17 bleibt bestehen.“ | – | – |
| 148 | R3 Dungeon-Eintritt als GO-Ziel (Eingang oder Eintritt); R4 Widerspruch im Narratorprompt | P235 Z.29–51 | .235 | offen (vor dem nächsten Spieltest zu korrigieren) | „Eigenständig vor dem nächsten Spieltest korrigieren.“ | – | nicht geprüft |

### Zählung nach Status (148 Einträge)

| Status | Anzahl | Nummern |
|---|---:|---|
| umgesetzt (.156/.184/.185/.186/.193/.195/.208/.214/.217 oder per Code) | 20 | 2, 5, 6, 9, 11, 24, 45, 59, 76, 77, 83, 91, 112, 113, 120, 124, 129, 130, 136, 141 |
| teilweise | 4 | 18, 20, 43, 58 |
| offen (davon als Nutzer-/Designentscheidung markiert: 109, 110, 111, 114, 115) | 43 | 13, 15, 16, 17, 19, 21, 23, 31, 32, 33, 35, 36, 39, 40, 42, 44, 52, 74, 75, 92, 93, 94, 100–106, 108–111, 114–118, 121, 127, 128, 132, 148 |
| zurückgestellt | 29 | 4, 12, 14, 28, 29, 30, 37, 48, 49, 50, 51, 53, 61, 63, 65, 69, 70, 71, 73, 78, 79, 84, 85, 90, 119, 125, 126, 131, 147 |
| verworfen | 36 | 22, 25, 26, 27, 34, 41, 46, 47, 54, 55, 56, 57, 60, 62, 64, 80, 81, 82, 88, 89, 95–99, 122, 123, 133, 135, 137–140, 144, 145, 146 |
| ersetzt durch … | 14 | 1, 3, 7, 8, 38, 66, 67, 68, 72, 86, 87, 107, 134, 142 |
| ungeklärt | 2 | 10, 143 |

Fünf Einträge sind nur durch den Code als umgesetzt belegt (59, 91, 120, 136, 141). Ihre Quellen nennen keinen Build. Die Builds .193 und .185 stehen im Codekommentar, die Angabe .236–.244 stammt aus dem Auftrag.

## 2. Ausdrücklich verworfene Ansätze (nur mit wörtlichem Beleg)

**Kampf und Aktionsökonomie**
- Main + Minor + zusätzlicher Gratisschritt (MM Z.28): „war insoweit falsch und ist durch diese Regel ersetzt“.
- Ungenutzten Main gegen eine zweite Minor tauschen (MM Z.32): „Kein Tausch einer ungenutzten Hauptaktion gegen eine zweite Nebenaktion.“
- Aktionsart aus Tags, Name oder LLM ableiten (MM Z.13): „Keine Ableitung aus `Utility`, `Defensive`, Name oder LLM-Einschätzung.“
- AP-Architektur, neue Reaktionen, allgemeines Geländesystem (V208 Z.51): „sind nicht begründet“. Zum AP-Pool (V208 Z.13): „Ein Pool wäre für Avereth jedoch ein unnötiger Architekturwechsel.“
- Bei unzulässigem Angriff nur die Bewegung buchen (K192 Z.32–37): „Ohne Main/Minor würde eine Teilbuchung dem Spieler einen Zug nehmen“.
- Globale Monster- und Mage-Buffs (KW Z.21): „Vermeide globale Monster-HP-/ATK-/DEF- oder Mage-HP-Buffs“.
- Pauschale Bossbuffs, größere F-Waffen, D–S-Neukalibrierung (AB Z.488): „keinen klaren Nutzen“. Dropratenänderung (AB Z.140): „Keine Änderung der Dropraten erforderlich“.

**Stealth**
- `.155`-If ausweiten (ST Z.65): „Als Gesamtplan nicht empfohlen.“
- Verknüpfung nur über `needs` (ST Z.66): „Nur als Übergang … sinnvoll.“
- `manner` für other, Craft, Fähigkeiten, Feature-Attempts (ST Z.107): „Kein allgemeines `manner` … freischalten.“
- Dauerstealth und Rastmechanik (ST Z.51): „Keine neue Dauerstealth-/Rastmechanik.“
- Vorbuchung aller Gegenstandsaktionen (ST Z.106): „ist nicht empfohlen“.
- Stealth-Ressource, Geräuschtabelle, Beobachter-KI (ST Z.120): „Keine neue Stealth-Ressource, … Observer-KI oder permanente Stealthhaltung.“

**Beute und Monster**
- Lootbox als Mechanik (BL Z.102): „nicht als Mechanik“.
- Belohnung nur über die Gilde (BL Z.104): Urteil „nein“.
- `qtype:major` als Elite (GBL Z.17): „wird nicht allein dadurch Elite“.
- A2-A, A2-C, A2-D (MA Z.310): „NO-GO“.
- Gruppenbewaffnung verteilen (MA Z.427): „keine Verteilung und keine Liste je Mitglied“.
- Getrennter Artschlüssel (MA Z.403): „überdimensioniert“.
- M-A und M-B (MD Z.350): „weiterhin abzulehnen“.
- M-F LLM-Statblock (MD Z.349): „abzulehnen“.
- Ökosimulation (MD Z.183): „Simulation: abzulehnen.“
- Moralzahl (MD Z.35/§3.6): „verkapptes Temperament“.
- Nemesis-System (MD Z.193): „Keine Nachbildung“.

**Party**
- Freie Verträge reparieren (P235 Z.64): „geringe Aussicht auf dauerhafte Entlastung“.
- Default-Ja/Nein-Menü (P235 Z.66): „würde Eigenständigkeit verschenken“.
- XP für den ganzen Kader und für alle Anwesenden (P235 Z.86–87): „Verwerfen.“
- Lohn nur für den Auftragnehmer und Einzelverträge (P235 Z.93): „finanziell bedeutungslos“ bzw. „zwingt selbst Freunde … zum Verhandeln“.
- Gruppeninventar (P235 Z.99): „mehrdeutig machen“.
- Rekruten- und Loyalitätsdatenbank (P235 Z.103): „Keine zusätzliche Datenbank“.
- Globale Lockerung der Agency-Prüfung (P235 Z.119): „rechtfertigt keine globale Lockerung“.

## 3. In der Quelle als offene Nutzer-/Designentscheidung markiert

| Quelle | Entscheidung | Stand nach späteren Quellen bzw. Code |
|---|---|---|
| F208 Z.15, Z.81 | Sofort-Vierer nach dem 1. Request (Codex-Vorschlag) | entschieden, umgesetzt .208 (F208 Z.3, ABNAHME_208 Z.7) |
| F208 Z.81 | Wechsel der First-Strike-/Ambush-Regeln | offen |
| R208 Z.19; MM Z.36 | Flucht + Minor nur nach neuer Nutzerentscheidung | offen |
| MM Z.182 | Volle Phase in Ambush-Runde 0 („zusätzliche Balanceentscheidung“) | offen |
| K192 §4 | Annäherungsvarianten A–D „zur Entscheidung“ | A, B, C offen; D in Main/Minor aufgegangen (Einschätzung) |
| KW Z.20 | Fluchtmalus −5 oder Wurf belassen, „aus der Messung begründen“ | offen; Code unverändert −10 |
| BL §9 U1–U11 | Bossloot-Fragen | durch GBL entschieden, umgesetzt .193; Rest: U1 menschliche Elites, U6, U8, U10/Tatenbuch zurückgestellt |
| MA §7 D1–D9; §9.4 Nr. 1–4 | Loadout, Altprofile, Schleimkern, gemischte Gruppen | in .184/.186 entschieden; D8/A2-4 bleibt offen (eigene Entscheidung zur Verbindlichkeit von Slots) |
| MD §7 Nr. 1–8 | unbekannte Anatomie, Kleintiere, sapiente Monster, Lageanlässe, Boss-Zusatzaktionen, Paket B früher, Gefahrenanzeige, Artkarte M-E | Nr. 1 und 2 durch A1 .184 erledigt; Nr. 3–8 offen (MD Z.618: „keine acht bisherigen offenen Entscheidungen aus §7 beantwortet“) |
| MD Z.460 | Gegenposition: Paket B vor Paket C | offen |
| MD §10.6 Nr. 1–10 | Entscheidungs- und Abnahmefragen zu Loadout, Rolle, Bogen, Drop, Artkonsistenz, Anatomie, Sapienz, Population, erster Signatur, Wirtschaft | Nr. 1–4 und 6 weitgehend durch A1/A2 beantwortet; Nr. 5 und 7–10 offen (Einschätzung) |
| AB §7.4 | Wahl Minimal, Moderat oder Umfassend; NPC-Budget; Schildfix | NPC-Budget im Code umgesetzt; E-Waffen und Schild ohne Beleg einer Umsetzung |
| SU Z.17 | Verhandlungswurf als Designoption | offen; Code ohne Wurf |
| P235 Z.158 | Party ohne Pflichtquest mit delegierter Standardorganisation; Standardteilung des Geldes auch nach Teilarbeit | Standardteilung im Code vorhanden; „ohne Pflichtquest“ ungeklärt |
| V208 Z.45, Z.51 | UX-Varianten A/B/C; Balance erst nach Messung („Kein Vorgriff auf die Nutzerentscheidung über die Balance“) | offen |

## 4. Dubletten und Überschneidungen

1. **Flucht = ganzer Turn:** MM Z.36 · R208 Z.19 · F208 Z.52 · KW Z.23 (Ward + Flucht ist „keine zweite freie Hauptaktion“).
2. **Deckung, Seitwärtsschritt und seine Balance:** F208 Z.53–54 · R208 Z.18, Z.24 · V208 §2A/§2B · MM Z.270 (gestapelte 25-%-Effekte).
3. **Annäherung + Angriff ohne Gratisschritt:** K192 Variante D · MM Z.28 („dash“ = Minor) · F208 Z.55 („Kein Freischritt durch die Angriffsoption „annähern““).
4. **Ambush/First Strike mit voller Phase:** MM Z.172–182 · F208 Z.56, Z.81.
5. **Simulator mit Flucht- und Taktikpolicies:** KW Z.27/Z.32 (KB1/KB2, KB7) · MM §11 · V208 §4 · AB Z.361 (ohne Flucht-/Kiting-Optimierung). Alle vier fordern Messungen; eine gemeinsame Umsetzung ist in diesem Block nicht belegt.
6. **Rangbruch F-exceptional 22 gegen E-exceptional 20:** BL §1.4 Z.91 · GBL §4 Z.71 · AB §3.3, §5.6, §7.
7. **Statbudget 7 → 5:** GBL Z.7, Z.84 (PC, .195) · AB §6 (NPC-Asymmetrie, im Code inzwischen angeglichen). Gleiches Thema, verschiedene Akteure.
8. **Passive Stone:** BL §1.3, Z.377, U8 · GBL U8 · Code commands.js:1285.
9. **Tatenbuch / `solo`:** BL §6, Z.379, U10 · GBL U10, Z.70.
10. **Explorationsloot und Hort:** BL Z.18, Z.103 (Variante C), Z.380 · F208 Z.82 („neue Loot-/Preisregeln“ zurückgestellt; nur lose verwandt).
11. **Waffenbeute aus der Beschreibung (`weaponFamily(desc)`):** MD §5 Z.346 (als M-D+ empfohlen) · MD §10.2 (GPT: „reicht nicht als Besitzerkennung“) · MA A2-A Z.122 (NO-GO).
12. **Artkarte M-E / A1-γ:** MD Z.348, Z.475 · MA Z.106, Z.307.
13. **Artkonsistenz A3:** MD Z.381, Z.569 · MA Z.20, Z.185.
14. **Sapienz C1 und Verhandlungsfähigkeit:** MD Z.397, §10.3, §7 Nr. 3 · SU Z.9, Z.94 (nur NPCs) · MA Z.20 (ausdrücklich nicht Teil).
15. **Bossphasen, Zusatzaktionen und Bossstärke:** MD §3.7, B3, §7 Nr. 5, §10.4 · BL Z.329–330 · GBL Z.84 · AB Z.488.
16. **Fernkampf für Kreaturen:** MA D2 Z.294 · MD §10.2 (Goblin-Späher), §10.6 Nr. 3 · AB §5.5 (nur PC-Bogen).
17. **Gefahr vor Kampfbeginn erkennbar:** KW Z.22 · SU Paket G Z.15 · MD B4/§7 Nr. 7 (Rang im HUD).
18. **Stealth-Sichtbarkeit und Awareness:** F208 Z.82 · R208 Z.26 · ST §9 (UI-Plan darf Awareness zeigen).
19. **Party-Vertrag gegen Standardteilung:** PF §6 (D5/D11, vertragsgebundene Vergütung) · P235 §5, §7 (Standardteilung; D11 „unnötig kompliziert im Standardfall“).
20. **Teilfrieden und Kapitulation in der Gruppe:** SU Paket D · PF §5 (Z.98–120) · P235 D8.
