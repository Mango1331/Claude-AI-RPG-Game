# Spielbarer Anschluss · natürlicher Vergleich auf .287

**Vorregistrierter Vorschlag.** Dieser Teil bereitet acht natürliche Kampagnen vor. Der bezahlte Versuch erfordert einen gesonderten Auftrag. Die Vorprüfung bis zur Quellenkontrolle, die Node-Tests und der isolierte ST-Smoke nutzen keinen Live-Provider.

## Kurze Host-Gegenprobe ohne Provider

Der Modus lädt die im Dokumentationscheckout archivierte OPT-Kampagne K1-288 bis unmittelbar vor Eingabe 20 in den isolierten Testchat. ST verarbeitet diese Eingabe mit dem aufgezeichneten Planner sowie der originalen Erzählung und ihrer sechs Extraktordeltas. Bei Ankunft müssen beide Wegabschnitte gebucht sein. Nach Speichern und Laden ist „Ansprechen“ für den Schreiber verfügbar. Der Test sendet mit dieser Zielreferenz eine neue, vorgegebene Selbstvorstellung; nach erneutem Laden muss der Schreiber den Namen von Alaric selbst kennen. Originalreise und synthetischer Folgeturn sind im Export getrennt. Die Erwartung bleibt für beide Architekturvarianten identisch. Der Standardmodus behält seine eigenständige Kampagne.

```sh
AVERETH_RESEARCH_ROOT="$DOCS" AVERETH_ST_SANDBOX="$SANDBOX" \
  node tools/st_live/isolated.mjs --mode guild_step
```

## Vergleich und Rollen

A ist der reguläre .287-Abschluss `851f6278268222d7be73aa454c069f900884486c` mit Produkt `b4abc8ab`. B ist der im Abschlussbericht veröffentlichte und technisch abgenommene Kandidatencommit auf derselben regulären Grundlage. Den genauen B-SHA bei Freigabe aus dem Bericht übernehmen und im Laufmanifest festhalten. Der frühere Pin `0f3ef322` bleibt Referenz der Forschung. Für Messungen an einem neueren A wäre ein eigener kontrollierter Abgleich mit B nötig. Optional lässt sich der im Bericht separat ausgewiesene kleine Suchfix als dritte Vergleichsgruppe verwenden, wenn der isolierte Effekt der Schrittbindung entscheidend wird. Der Hauptvergleich umfasst nur A und B.

Vier Seedpaare mit je höchstens 80 Eingaben einschließlich Charaktererstellung. Beide Welten eines Paars beginnen mit derselben normalen Begrüßung in Glassmere, identischem Kampagnenseed, Level 1, normalem Startvermögen und unveränderten Basisattributen. `--campaign-seed` erzeugt ausschließlich den ungespielten Start mit `ensureCampaign` und speichert/lädt ihn im isolierten ST-Chat. `--seed` steuert separat die Auswahl der Testspielerpersona. Keiner der beiden Werte seedet den Provider. Jede Entscheidung und alle folgenden Modellantworten entstehen pro Lauf neu. Gleiche Anfangswürfe erzwingen keine gleichen Geschichten.

| Spielerseed = Weltseed | Klasse laut Persona | Reihenfolge |
|---:|---|---|
| 19013 | Warrior | A, B |
| 19014 | Rogue | B, A |
| 19015 | Mage | B, A |
| 19018 | Warrior | A, B |

Der Spieler wählt Skills, Handlungen und Gesprächspartner frei. Die Persona nennt nur die Klasse. Die im Fold gebuchte Klasse und die Skills nach der Erschaffung protokollieren. Eine abweichende Klasse als Protokollabweichung beim Paar ausweisen. Keine heimliche Neuerzeugung. Geprüft wird reguläres Spiel mit Arbeit, Gilde, Handel, Jagd, Party und gegebenenfalls Dungeon. Ein ausgelassenes Thema zählt als fehlende Beobachtungsgelegenheit. Kein Teleport und kein zusätzlicher Auftrag an den Modellspieler, um ein fehlendes Thema zu erzwingen.

## Einrichtung

ST 1.19.1, Pin `82b64a45c34facbc98ff4b9f33c067d3ccab6a17`, Node ≥20 (hier 24.22.1), Chromium und Playwright. Pro Lauf eine vom Runner neu erzeugte Instanz. Als Importquelle ausschließlich die markierte ST-Testsandbox mit durch `smoke:st:isolated` vorbereiteter Karte „Avereth V4“. Während der natürlichen Läufe den Standard-Smoke in dieser Quelle pausieren. Produkt-Preset `repo`, dieselbe Karte, Lore, Weltinhalte und Enginebasis. `--guide roadside_livelihood` aktiviert keinen Testbonus des separaten Helper-Profils. Keine Charakterfixtures.

In zwei separaten Checkouts `A` und `B` die exakten SHA aus dem Bericht auschecken. Die drei gemeinsamen Runnerdateien für A aus B übernehmen. Der nachstehende Befehl bearbeitet ausschließlich Laborwerkzeuge im isolierten A-Checkout. Alle drei Dateien anschließend per Hash abgleichen. `DOCS` zeigt auf einen Dokumentationscheckout mit den ursprünglichen Prüftools aus dem Forschungsstand `788b3179`. Für jeden Lauf beide Produkt-SHAs, Runner-/Guidehash, Modellverträge, Karten-/Lore-/Presethash und den Git-Diff der Runnerwerkzeuge archivieren. Im Laufexport steht für A deshalb ein absichtlich geänderter Testcheckout.

```sh
BASE=851f6278268222d7be73aa454c069f900884486c
git -C "$A" rev-parse --verify HEAD
git -C "$B" rev-parse --verify HEAD
test "$(git -C "$A" rev-parse HEAD)" = "$BASE"
test "$(git -C "$B" rev-parse HEAD)" = "$EXPERIMENT_PIN"
for rel in tools/st_live/live/run_live.mjs tools/st_live/live/guides/roadside_livelihood.json tools/st_live/live/blind_playability.mjs
do
  git -C "$A" restore --source="$EXPERIMENT_PIN" --worktree -- "avereth-engine/$rel"
  cmp "$A/avereth-engine/$rel" "$B/avereth-engine/$rel" || exit 1
done
```

Erst nach Kostenfreigabe. Gemeinsame Route `z-ai/glm-5.3-flash`, `wafer/us`, Fallback aus, Reasoning low für Spiel und Testspieler, 2 s Lesepause. Der OPT-Kostenwächter leitet nur diese Route weiter, kontrolliert Gesamtkosten und Anteile. ABC2 lag auf dieser historischen Route bei ca. 0,0022 USD/Eingabe einschließlich Testspieler. 640 Eingaben ergeben rechnerisch ca. 1,41 USD. **Vorgeschlagene Obergrenze 3,00 USD**, je Run 0,36 USD, 0,03 USD Abschlussreserve. Anbieter, Preisannahme des Wächters und Schlüsselbudget vor Freigabe verifizieren. Bei ungeeigneter Route oder geänderten Preisen neu vereinbaren. Ein eigener schlüsselseitiger Kostendeckel ergänzt die Schätzung für laufende Requests. Zwei blockierte oder unvollständige Runs zählen als solche. Budget, Anbieter und Stichprobe während der Serie konstant halten.

In einer Shell den Kostenwächter mit leerem, separatem Ausgabeverzeichnis starten. Der Runner bezieht den Schlüssel über die Umgebung, die historischen Skripte und Protokolle enthalten keine nutzbare Berechtigung. Der Beispielaufruf setzt einen gültigen Schlüssel oder eine zuvor geprüfte Egress-Bindung voraus. Schlüssel nicht in Kommandozeilen, Originale oder öffentliche Artefakte eintragen.

```sh
H="$DOCS/testrun_10b/openrouter-20261205-opt-reise/harness"
mkdir "$METER"
node --input-type=module - "$METER/budget.json" <<'JS'
import fs from 'node:fs';
const shares = {};
for (const seed of [19013,19014,19015,19018]) {
    for (const arm of ['A','B']) shares[arm + seed] = 0.36;
}
fs.writeFileSync(process.argv[2], JSON.stringify({cap:3, hardReserve:0.03, turnReserve:0.03, shares}));
JS
NODE_USE_ENV_PROXY=1 node "$H/budget_guard2.mjs" --port 8791 --dir "$METER"
```

In einer zweiten Shell die folgenden Variablen setzen: `A`, `B` und `DOCS` als absolute Checkoutpfade, `ST` als SillyTavern-Unterverzeichnis der markierten Sandbox, `RUNS` als neues Verzeichnis außerhalb von ST/Repo, `AVERETH_LIVE_API_KEY` als geschützte Umgebungsvariable. Auf dem untersuchten Host ist `ST=/workspace/av287-host/SillyTavern`, `AVERETH_CHROMIUM_EXECUTABLE=/usr/bin/chromium` und `NODE_PATH=/opt/codex/runtimes/codex-primary-runtime/dependencies/node/node_modules`. Die Shell startet jeweils **einen** Lauf. Zwischen Läufen Klassenauswahl, Startrecord, Spend, Ende, Exportvollständigkeit und tatsächlichen Anbieter vermerken. Keine ungeprüfte Wiederholung bei Abbruch. Die beiden Werte für einen Paarpartner austauschen und der Tabelle folgen.

```sh
arm=A
seed=19013
case "$arm" in A) tree="$A";; B) tree="$B";; *) exit 1;; esac
export AVERETH_OPENROUTER_URL="http://127.0.0.1:8791/r/$arm$seed/api/v1"
node "$tree/avereth-engine/tools/st_live/live/run_live.mjs" --openrouter \
  --model z-ai/glm-5.3-flash --st "$ST" --card 'Avereth V4' --preset repo \
  --guide roadside_livelihood --seed "$seed" --campaign-seed "$seed" \
  --read-pause-ms 2000 --port 8123 --runs "$RUNS/$arm$seed"
```

Bei jeder Gruppe im ersten Chatrecord die tatsächlich gespeicherte Welt prüfen. Derselbe Paarstart muss dieselben `campaign.started`-Nutzdaten ergeben, ausgenommen nachweislich rein diagnostische Buildkennungen. `run.json` enthält `setup.pairedStart`, `seed`, Persona und Integrität, `evaluation.json` die im Spiel getroffene Klassenauswahl. Bei Abweichung beide Läufe erhalten und das Paar methodisch kennzeichnen. `calls.json`, `chat-completions.jsonl`, `player.jsonl`, `chat.jsonl`, `avereth-events.json`, Berichte und Guard-Ledger gesondert sichern. Vor Veröffentlichung Zugangsdaten prüfen. Ein Spielzug kann durch HUD ohne Planner oder ganz ohne Modellaufruf enden.

## Verblindung und Entscheidung vor Einsicht in die Engineergebnisse

1. Der Koordinator erstellt mit dem archivierten `digest2.mjs` für jeden Export einen Digest mit **dessen eigener Engine**. Die Ordnerstruktur der Originale und der Schlüssel bleiben beim Koordinator. Die Auswertenden bekommen zunächst nur `story`, später `state`. Die Zufallszuordnung bleibt in `key.private.json`. Sichtbare Verhaltensunterschiede können die Rolle eines Arms verraten. Vermutete Zuordnung vor Entblindung aufschreiben.
2. In einem ersten Durchgang chronologisch pro Eingabe aus Absicht, Geschichte und vorherigem Wissen die belegte Gelegenheit, zulässige nächste Aktion, unzulässige Nachbaraktion, Grenze und nötige Vorbedingungen festhalten, bevor spätere Eingaben gelesen werden. Mehrere plausible Ausgänge zulassen. Jede Eingabe erhält eine Kennzeichnung als relevante Gelegenheit, gewöhnlicher anderer Turn oder unentscheidbarer Fall. Keine Auswahl nach abgelehntem Delta.
3. Im zweiten Durchgang Zustand, Endort, Präsenz und reale Folgeeingabe abgleichen. Der tatsächliche Versuch und seine Buchung sind stärkere Belege als bloße Sichtbarkeit im HUD. Einen gelungenen Halt als vollwertigen Anschluss werten. Bei ungeprüfter Möglichkeit aus dem gespeicherten Präfix offline auf Kopien je die positive und die verbotene Aktion durch Validator und Fold ausführen, sofern passende Testinputs existieren. Annahmen markieren. Anderenfalls **unbeobachtet** werten. Keine providererzeugten Fortsetzungen in ein Gegenreplay hineininterpretieren. Unklarheiten durch einen unabhängigen zweiten Leser mit anonymisiertem vollständigen Ereignisauszug klären, erst danach Originale entblinden.
4. Je Lauf und Seedpaar berichten: vollständig, teilweise oder unspielbar beendete Gelegenheiten, verlorene legitime und fälschlich mögliche Anschlüsse, Ereignisdauer, unnötige Wiederholungszüge, Primärursache und Folgefehler. Nenner separat für eigene Wege, erfolgreiche Suchen und belegte Kontakte. Autoritätsverletzungen, ungewählte Zahlungen, unzulässige Dungeon-, Todes-, Besitz- oder Kampfbuchungen einzeln ausweisen. Ein bestätigter schwerer Schutzverlust sperrt eine positive Übernahmeempfehlung unabhängig von Komfortgewinnen. Für einen Vorteil müssen mehr zulässige echte Fortsetzungen bei gleichbleibendem Schutz erkennbar sein. Bei gemischter Richtung, zu wenigen Gelegenheiten oder strittiger Einordnung Ergebnis offen lassen. Vier Paare erlauben deskriptive Ergebnisse.
5. Naturalrunde, hypothetische Anschlussprobe und deterministische Politikgegenprobe getrennt berichten. Rückfragen und Repair je Rolle, Aufwand des Testspielers separat, Input-, Cached-, Output- und Reasoningtokens, Kosten, Median und p90 Zeit bis sichtbare Prosa und bis bedienbarer Zug getrennt, falls die Originale Letzteres belegen. Keine fehlende Nutzung als Null ansetzen. Provider- und Hostabbrüche, Storylängen, Klassenabweichung und Spielerende sichtbar lassen. Bei ungleichen Längen beide Vollverläufe und Resultate im gemeinsamen Paarhorizont zeigen. Nach Festschreibung der Urteile Schlüssel öffnen.

```sh
# Je Kampagne einmal, $run ist der konkrete Ordner mit chat.jsonl.
node "$H/digest2.mjs" "$run" "$tree/avereth-engine" > "$run/digest.md"
# Nach Abschluss der Serie. Jeder Laufordner liegt eine Ebene unter dem Varianten-/Seedordner.
node "$B/avereth-engine/tools/st_live/live/blind_playability.mjs" \
  "$RUNS/blind" "$RUNS"/[AB]*/20*/digest.json
```

## Jagdsuchen und erzählerische Vielfalt (GPT-CX-02)

**Vor der Entblindung.** Beide Arme erhalten denselben Erhebungsbogen. Pro Spielerentscheidung vergibt die Story-Leserin aus Spielertext und bisheriger Geschichte zuerst `geeignet`, `andere Jagdsuche` oder `unklar`. Geeignet ist die freiwillige Fortsetzung einer noch offenen Jagd auf erwachsene Individuen einer bestimmten bekannten Population im selben Gebiet nach einem örtlichen Abschuss oder einem unmittelbar fortgeführten bezahlten Fehlversuch dieser Serie. Auch eine sinngleiche Umschreibung zählt. Eine Suche nach einem Nest oder nach Spuren hat ein anderes Ziel. Allein die passende Art, der Ort oder der Besitz eines Auftrags belegen keine Fortsetzung. Vor der Prüfung des Würfels und der neuen Prosa das Urteil zur Gelegenheit festschreiben. Mit dem Vorzustand des jeweiligen Zugs anschließend Voraussetzungen prüfen und notwendige Korrekturen am Ersturteil begründen. Liegt der Vorzustand nicht vor, bleibt der Fall unklar. Spielerentscheidungen und gezählte Suchschritte separat ausweisen, falls eine Eingabe mehrere Schritte enthält.

Nach der Erzählung je Gelegenheit das erzählte Ergebnis (direkte Sichtung, Fernsicht, Spur, anderer Fund, kein Fund), Zahl und erkennbare Merkmale der Tiere, Ausgangsdistanz, Verhalten, angebotene Wahl und tatsächliche nächste Spielerhandlung erfassen. Wiederholt sich die Kombination „ein erwachsenes Tier bei MEDIUM“? Variieren trotz gleicher Ausgangslage Beschreibung, Distanzentwicklung, Tierverhalten oder Spielerentscheidung? Pro Seedpaar ähnliche Absichten anhand der einzelnen Züge gegenüberstellen. Vor Kenntnis der technischen Herkunft je ein konkretes Beispiel für erkennbare Wiederholung oder Variation zitieren, sofern vorhanden. Fehlende Gelegenheiten und abgebrochene Erzählungen gesondert kennzeichnen. Dieses Urteil vor Freigabe von IDs aus `state` festschreiben, da sprechende Entitäts-IDs den Arm verraten können.

**Nach der Entblindung.** Der Koordinator prüft den aktiven Spielerrecord und erst danach den zugehörigen Antwortrecord. Als technischer Nachweis zählt der auf diesem Schritt gespeicherte `check.recorded`. In B weist `hunt_population` die erfüllte enge Jagderkennung aus, auch bei einem Fehlwurf. Eine tatsächliche Vorabbuchung erfordert einen erfolgreichen Check mit `contact`, dieselbe neu erzeugte Kreatur mit `source.kind = engine` und `source.why = hunt` sowie deren `scene.entered` im Spielerrecord vor N. Ein von X gemeldetes Tier hat eine andere Herkunft. Der Orts-Digest allein enthält diese Spielerereignisse nicht.

| Je Arm, Lauf und Seedpaar zählen | Auswertung |
|---|---|
| Geeignete Gelegenheiten | Alle fachlich geeigneten Suchschritte sowie unklare Fälle gesondert. Aufschlüsseln in ausgeführte Erfolge, ausgeführte Fehlwürfe und Schritte ohne ausgeführte Prüfung. Ein nur vorbereiteter Wurf hinter einer verfehlten Ankunft ist kein ausgeführter Fund. |
| Erkannter enger Pfad und tatsächliche Aktivierungen | In B erkannte Versuche nach Erfolg/Fehlwurf, anschließend tatsächlich vor N gebuchte Kontakte. Abdeckung als Aktivierungen geteilt durch geeignete ausgeführte Erfolge angeben. Zusätzlich absolute Zahlen nennen. Bei Nenner null bleibt die Quote offen. Eine Aktivierung außerhalb der fachlich geeigneten Fälle einzeln prüfen. Für A ist dieser Pfad bauartbedingt nicht verfügbar. Ob einer A-Suche ein gleichartiger bezahlter Fehlversuch vorausging, anhand des vorhergehenden Spielertexts, Checks und Standorts rekonstruieren. Dafür sind die zusätzlichen B-Felder entbehrlich. |
| Rückfälle in die freie Suche | In B die geeigneten tatsächlich ausgeführten Suchchecks ohne engen Pfad und ohne anderweitig vorbestimmtes Resultat zählen, getrennt nach Erfolg/Fehlwurf. Für A dieselben freien Suchausgänge als Kontrollwert erfassen. Ein Fehlwurf **innerhalb** des erkannten Pfads, ein anderweitiger mechanischer Fund, eine Sperre ohne Wurf und ein unvollständiges Archiv erhalten eigene Kategorien. Ein wiederverwendeter offener Erfolg wird als Fortsetzung markiert und einmal pro neu gewürfeltem Erfolg in der Wurfstatistik gezählt. |
| Erkennbare Ursachen | Pro Rückfall Originalzitat, gewählten Plannerschritt und vorliegende Weltbelege angeben. Mögliche Befunde sind eine enge Sprachform, ein abweichender Plannerfokus, ein zusammengesetzter oder bedingter Schritt sowie eine Zustandsgrenze etwa durch ein noch lebendes Tier, eine Bedrohung oder fehlende unmittelbare Kontinuität. Als Ursache nur werten, was der Fall belegt. Bei mehreren möglichen Gründen diese erhalten, andernfalls „ungeklärt“. |
| Spielbare Fortsetzung und Vielfalt | Bei Aktivierung, freier Suche und in A je festhalten, ob das erzählte Ziel danach vorhanden und die gewählte nächste Handlung zulässig war. Die vorher festgeschriebenen Vielfaltsurteile gegenüberstellen. Ein ausgefallener Extractor kann den vorbereiteten Jagdkontakt bestehen lassen. Ein dadurch geretteter Anschluss und ein wiederholtes Erzählmuster können im selben Fall vorliegen. |

Die folgende lokale Abfrage liefert pro Eingabe die **Spielerrecord-Belege** aus dem unveränderten ST-Export. `eingabe` zählt wie der Digest ab 1. Leere Listen lösen keine fachliche Einstufung aus. Eine am Ziel bedingte Suche zusätzlich im Antwortrecord auf den tatsächlich gebuchten Check prüfen. Das Ergebnis bleibt beim Koordinator bis zum Abschluss der blinden Urteile.

```sh
jq -sc '
  map(select(.is_user == true)) | to_entries[] |
  .value.extra.avereth.events as $ev |
  {eingabe: (.key + 1), spielerrecord: ($ev != null),
   suchchecks: [$ev[]? | select(.t == "check.recorded" and .d.search) | .d |
     {seq, at, what, focus, success, roll, resumed, hunt_population, contact, found}],
   jagdtiere: [$ev[]? | select(.t == "entity.created") | .d.entity |
     select(.source.kind == "engine" and .source.why == "hunt") | .id],
   eingetreten: [$ev[]? | select(.t == "scene.entered") | .d.id]}
' "$run/chat.jsonl"
```

Ein vollständiger Fallbogen enthält Lauf, Eingabe, Schritt, Eignung samt Beleg, tatsächlichen Wurf, mechanischen Pfad und Quelle, Rückfallgrund, Erzählurteil und beobachtete Anschlussaktion. Summen werden mit ihren jeweiligen Nennern und den ungeklärten Fällen veröffentlicht.
