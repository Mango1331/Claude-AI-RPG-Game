# Befundprüfung · Kampfforschung I und II

[Integrationsplan](README.md) · [Entscheidungsvorlage](ENTSCHEIDUNGEN.md) · [Gegenreview I](GPT_GEGENREVIEW.md) · [Gegenreview II](GPT_GEGENREVIEW_II.md)

**Prüfstand 20.12.2026.** Die beiden Gutachten sind Ausgangspunkte. Die Zahlen unten stammen aus den jeweiligen Archiven, soweit keine neue Gegenrechnung ausgewiesen ist. Abnahme der Forschung lässt Mechanik, Tuning und Einbau offen.

## Was miteinander verglichen werden kann

- [A0 .326](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/0f4fcb4c42590e5da72e155bc881ac9ca50f0f91/avereth-engine) ist der reguläre Code. [GD5 .326](https://github.com/Mango1331/Claude-AI-RPG-Game/tree/418d98af5fbfe6df99265c36a1729395a3241df7/avereth-engine) ist der korrigierte, technisch geprüfte Kandidat. Identische Nummer, 53 geänderte Dateien unter `avereth-engine/src`. [GD5-Abnahme](../AVERETH_GAME_DESIGN_EXPERIMENT/GD5_INTEGRATION.md) und ENT-522 bis ENT-529 bleiben vorgelagert. A0 besitzt bereits Linie, Aktionsfolge, Waffenwechsel, Munition, Helfer und Karriere. Besonders Anlauf, Revierakte, neue E-Auswahl, Variantenanspruch, alternative Vollziele und korrigierte Rastgrenzen verlangen den GD5-Abgleich.
- [Bericht I](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cdd567b39101d8f4ccbfb368f71b42d01890ca17/avereth-engine/tools/kampflabor/BERICHT.md) mit [Methode](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cdd567b39101d8f4ccbfb368f71b42d01890ca17/avereth-engine/tools/kampflabor/METHODE.md) und [GD5-Befunden](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cdd567b39101d8f4ccbfb368f71b42d01890ca17/avereth-engine/tools/kampflabor/GD5.md) umfasst 591.744 Kämpfe und 242 skriptgesteuerte Spielbögen. GPT reproduzierte 80.544. [Bericht II](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/8fe3d41d0cd743bf90ee8a8c9943b109b6f64fae/avereth-engine/tools/kampflabor/II/BERICHT.md) mit [Proben](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/8fe3d41d0cd743bf90ee8a8c9943b109b6f64fae/avereth-engine/tools/kampflabor/II/PROBEN.md) umfasst 281.784 Vergleiche einschließlich Vorversuchen, 223 Abenteuerläufe mit 673 Begegnungen. GPT reproduzierte 28.928 Vergleiche. Die Archive enthalten Varianten, gemeinsame Starts, Auswahlen und Kontrollfelder. Die Summen sind keine Zahl unabhängiger Spieler.
- `git diff 418d98af 8fe3d41d -- avereth-engine/src avereth-engine/content` zeigt nur die vier optionalen Eingriffspunkte in [combat.js](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/8fe3d41d0cd743bf90ee8a8c9943b109b6f64fae/avereth-engine/src/combat.js). `afterPcAction`, `committedAttack`, `fieldCover` und `flightContest` liefern keine vollständige Aktions-, UI-, Event- oder Speicherintegration. Laborskripte versetzen Effekte, ersetzen Aktionen und führen eigene Zähler. Keinen dieser Hooks als Produktionsschnittstelle voraussetzen.
- [Quellen I](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cdd567b39101d8f4ccbfb368f71b42d01890ca17/avereth-engine/tools/kampflabor/QUELLEN.md) und [II](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/8fe3d41d0cd743bf90ee8a8c9943b109b6f64fae/avereth-engine/tools/kampflabor/II/QUELLEN.md) liefern Motive. [Probe I](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cdd567b39101d8f4ccbfb368f71b42d01890ca17/avereth-engine/tools/kampflabor/Spielprobe.html) zeigt vorberechnete Äste. [Probe II](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/8fe3d41d0cd743bf90ee8a8c9943b109b6f64fae/avereth-engine/tools/kampflabor/II/Spielprobe.html) und [Reise](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/8fe3d41d0cd743bf90ee8a8c9943b109b6f64fae/avereth-engine/tools/kampflabor/II/Reise.html) zeigen spielbare Ausschnitte bzw. aufgezeichnete Verläufe. Keine dieser Proben demonstriert die spätere gemeinsame Hostreise. Botregeln belegen mögliche Entscheidungen. Verständlichkeit, Freude und Wiederholungsreiz bleiben Gegenstand des Spieltests.

## Teil I bleibt prüfbar

| Befund und Rohspur | Kritischer Schluss und Einbau |
|---|---|
| KFL-01 · [Paare](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cdd567b39101d8f4ccbfb368f71b42d01890ca17/avereth-engine/tools/kampflabor/results/pairs.csv), [Wechsel](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cdd567b39101d8f4ccbfb368f71b42d01890ca17/avereth-engine/tools/kampflabor/results/switch.csv), [Streifer](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cdd567b39101d8f4ccbfb368f71b42d01890ca17/avereth-engine/tools/kampflabor/graze.csv) | Unter gleichen neuen Regeln 17.471 gegen 16.708 Siege in 23.040 Starts, 881 exklusive gegen 118. Reaktion +3,31 Prozentpunkte. Der Abstand zu GD5 (67,59 %) enthält den geänderten Gegner. Streifer 67,55 → 69,14 %. Von 588 strengen Umkehrungen in 11.520 Starts liegen 446 in nur drei Szenen. `gate` bringt netto 300, aber nur drei Umkehrungen. `den` −94, Messer insgesamt −19. **K3** trennt Population, Schadensregel und Informationswert. Kein allgemeines Warnsystem mit vorgegebener Antwort. |
| KFL-02 · [Verläufe](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cdd567b39101d8f4ccbfb368f71b42d01890ca17/avereth-engine/tools/kampflabor/verlauf/README.md) | 87 Rückschritte in 32 Paaren ändern dort keinen Endwert. Seed 3 spart die Lanze für den Wächter und endet bei 23 statt 5 HP. Bei 26 verliert Sparen mit 24 MP, bei 52 hilft erst sparen, dann ausgeben. Die Reserveheuristik trägt auf anderen Brettern nicht verlässlich. **K1** erklärt Reichweite, Reihenfolge und die nächste bezahlbare Anwendung. Keine automatische Schwelle oder pauschale Aufwertung des Grundschlags. |
| KFL-03 · [Geleit](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cdd567b39101d8f4ccbfb368f71b42d01890ca17/avereth-engine/tools/kampflabor/geleit/README.md) | Gemeinsamer Erfolg Warrior 368 → 465/960 bei 960 eigenen Siegen, Mage 637 → 804/960 bei acht persönlichen Siegen weniger. Dauer-Ward erkauft vier weitere gemeinsame Erfolge mit 4.710 MP und 475 Runden. Automatisches Nachrücken 728 → 736 gemeinsam, 878 → 814 persönlich. **K4** erhält die freie Zielwahl. Ria ist aktive Partnerin. Gegenkopie und erster Treffer im Labor reichen als Nachweis nicht aus. |
| KFL-04 · [Angebot](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cdd567b39101d8f4ccbfb368f71b42d01890ca17/avereth-engine/tools/kampflabor/ENTWICKLUNG.md), [Entwicklungsdaten](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cdd567b39101d8f4ccbfb368f71b42d01890ca17/avereth-engine/tools/kampflabor/evolution.csv) | Long Lunge Guarded 20 + 2×AGI gegen Ascendant 12 + 1,5×AGI und Schutz dazu, P5 8 gegen 6 STA. Je 384 Starts 345:234 bzw. knapp 269:197, kein Exklusivsieg der einfachen Variante. Nur Angriff angeglichen 289:234 bzw. 194:197. Das ist ein Befund über die Erzeugung des Angebots. **K5** prüft auch andere zulässige Techniken, echte Freischaltung und den Wert von Schutz gegen Magie. |
| KFL-05 · [Schichten](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cdd567b39101d8f4ccbfb368f71b42d01890ca17/avereth-engine/tools/kampflabor/layer.csv), [Versuchsbericht](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/cdd567b39101d8f4ccbfb368f71b42d01890ca17/avereth-engine/tools/kampflabor/BERICHT.md) | Keine universelle Bindung per Grundtreffer, kein Konterbonus, kein automatischer Austausch gegen Evasive Step (+41/−42 bei höherem Verbrauch), Nachrücken oder Zielwechsel. Manche Nebentabellen verwenden Rest-HP, Geleit fehlende aktive Feinde. Für die damalige Hauptmatrix ist kein Zählfehler belegt. Künftig getrennte Endzustände im Masterplan, auch bei Kapitulation, Flucht und Verhandlung. |

## Teil II ergänzt und begrenzt Teil I

| Befund und Rohspur | Konsequenz |
|---|---|
| II-01 · [Ufer](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/8fe3d41d0cd743bf90ee8a8c9943b109b6f64fae/avereth-engine/tools/kampflabor/II/UFER.md), [Zellen](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/8fe3d41d0cd743bf90ee8a8c9943b109b6f64fae/avereth-engine/tools/kampflabor/II/ufer.csv), [AGI](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/8fe3d41d0cd743bf90ee8a8c9943b109b6f64fae/avereth-engine/tools/kampflabor/II/agil.csv), [PER](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/8fe3d41d0cd743bf90ee8a8c9943b109b6f64fae/avereth-engine/tools/kampflabor/II/per.csv) | `wait` gegen `hunter` je 1.152 Starts, offen 888:845, Stein 844:947. Nur 10 von 72 Zellen kehren die Reihenfolge streng um. Drei Dosen ergeben Siege/Lieferungen 854/322 normal, 881/881 sofort querend, 992/851 verzögert. Bogenroutine 177/0, Dolch 179/179. Beim AGI-Vergleich hinten Power Shot 188/0, bedingt Reedline 183/183, vorn 175/175. Das zeigt Rollenpotenzial und eine mögliche neue Standardroutine. **K2** braucht auch ohne erlernte Durchdringung einen fairen Weg. |
| II-02 · [Raub](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/8fe3d41d0cd743bf90ee8a8c9943b109b6f64fae/avereth-engine/tools/kampflabor/II/boss.mjs), [Feld](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/8fe3d41d0cd743bf90ee8a8c9943b109b6f64fae/avereth-engine/tools/kampflabor/II/feld.mjs), [Schwarm](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/8fe3d41d0cd743bf90ee8a8c9943b109b6f64fae/avereth-engine/tools/kampflabor/II/schwarm/README.md) | Gegenprobe unten. Zange ließ in 896/1.152 Starts Angriffe aus. Spätere kleine Nettogewinne und die Häufung bei Nebel begründen kein Rudel-Upgrade. Schwarm, Seed 97207, zwei getrennte Verwundungen vor Wave lassen 39 HP, sofortige Wave endet tödlich. Mage Teilfeld 32:27 von 32, Rogue 6:32, breiter +9/−46. **K3** prüft einzelne Rollen und den echten Mehrfachtrefferkern. Kein allgemeiner Flächenmalus. |
| II-03 · [Rettung](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/8fe3d41d0cd743bf90ee8a8c9943b109b6f64fae/avereth-engine/tools/kampflabor/II/rettung/README.md) | Pünktlich gemeinsam bei angeschlagenem Warrior 110 → 202/320, voll 239 → 232, Mage 36 → 145. Wiederholte Ward kann dem Angriff unterliegen. Die vereinbarte Ise ist weder Ria noch neutrale Zuschauerin. Ausbruch allein beweist weder Ankunft noch persönliche Tötung. **K4** schließt Reise und Abrechnung an. Keine allgemeine Verfolgerbindung durch Treffer. |
| II-04 · [Arsenal](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/8fe3d41d0cd743bf90ee8a8c9943b109b6f64fae/avereth-engine/tools/kampflabor/II/arsenal/README.md), [Schamane](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/8fe3d41d0cd743bf90ee8a8c9943b109b6f64fae/avereth-engine/tools/kampflabor/II/arsenal/shaman.csv) | Früher Wechsel +451/−153 exklusive Siege in 10.560 Paaren, 17.045 gegen 54.232 Pfeile. Beim Schamanen 352 gegen 240/480, ohne unnötiges Herantreten 240:240. **K1** korrigiert zuerst den Einstieg. Kein Bonus auf Wechsel oder doppelter Frostabzug. Schwere Rüstung 13.439:12.726 in 21.120, exklusiv 725:12, alle zwölf beim Schamanen. **K5** isoliert Belastung und Mobilität. |
| II-05 · [Wolfstest](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/8fe3d41d0cd743bf90ee8a8c9943b109b6f64fae/avereth-engine/tools/kampflabor/II/arsenal/duel.test.mjs), [Abenteuer](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/8fe3d41d0cd743bf90ee8a8c9943b109b6f64fae/avereth-engine/tools/kampflabor/II/abenteuer/README.md) | L14, 120 XP vor E, zweimal ein HP Verlust gegen L1-Wölfe genügt schwer gerüstet für Steadfast. Neun beidseitig bezahlte Paare mit je 45 Kills liefern offen/schleichend 27/40 Präzisionsbelege und 486/720 PP. Nach gruppierter Kontrollzählung 27/27. Erfolgreiches Aufteilen ist kein doppelter Kill. **K1** trennt Übung, Leistung und Identität, **K4** prüft auch 480 geteilte XP nach Helfertötung. |
| II-06 · [Synergie](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/8fe3d41d0cd743bf90ee8a8c9943b109b6f64fae/avereth-engine/tools/kampflabor/II/synergie/README.md), [Reserve](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/8fe3d41d0cd743bf90ee8a8c9943b109b6f64fae/avereth-engine/tools/kampflabor/II/synergie/reserve.csv) | Feste starke Barriere 2.078 gegen 2.023 Siege in 2.880, mit Rückschau 2.086. Nur acht zusätzlich zur stärkeren Routine. Klein 1.285 gegen 1.289/1.920. Der Ausdruck „konkurriert kaum“ ist als Aussage zur Siegeszahl zu stark. Die kleine Version ist nahezu gleichauf, unterscheidet den Sieger aber nur in 46 Paaren. Ob man diese vor dem Klick erkennt, bleibt offen. **K5** trennt Effektbudget und tatsächlich rabattierte Kosten. Die kostenlose Kette gewinnt gegenüber einfachem Wechsel 104 Starts exklusiv und verliert keinen. Gegen die vorab kalibrierte starke Kontrolle liegen die exklusiven Siege bei 63 zu 83. Den schwachen Vergleich allein zu verwenden würde den Nutzen überschätzen. |
| II-07 · [Hostpfad](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/8fe3d41d0cd743bf90ee8a8c9943b109b6f64fae/avereth-engine/tools/kampflabor/II/abenteuer/run.test.mjs) | Ein Rogue-Kopfgeld, 18 ausgewählte Bretter, bezahlt offen/schleichend/Gürtel/zwischen Räumen 10/12/16/14. Nach elf gelungenen Fluchten sofort/warten/rasten 8/8/10 bezahlt. 30 tatsächliche Rückkehren mit Wunden, Konkurrenz kann sperren. **K4** zeigt Kosten und Zeitfolgen. Kein Beleg für neue Rastwerte oder eine Pflicht zur Gilde. |

## Neue, eng begrenzte Kontrollen

Aus `avereth-engine/tools/kampflabor/II` auf `8fe3d41d`. `node --test feld.test.mjs */*.test.mjs` ergab hier 46/46, einschließlich Zweitgruppe, Helfer, Wolf, Kostenrabatt und Schwarm. `node bilanz.mjs` bestätigt die Archivzählung. Der frühere Reviewumfang umfasst zusätzliche Prüfungen. Keine neue Gesamtmatrix und kein Hostlauf des künftigen Konzepts.

**Raub nach Profil.** [boss.csv](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/8fe3d41d0cd743bf90ee8a8c9943b109b6f64fae/avereth-engine/tools/kampflabor/II/boss.csv) und [bossfolge.csv](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/8fe3d41d0cd743bf90ee8a8c9943b109b6f64fae/avereth-engine/tools/kampflabor/II/bossfolge.csv), jeweils `theft/spare`, pro identischem Ort, Profil und Qualität dieselben 32 Seeds 64200–64231. Beide Regeln wechseln erst bei ein bis zwei Dosen zur Querung. Die zweite sucht zusätzlich Kontakt auf Warnung und behält bei bestehendem Kontakt eine haltende Folge. Die erste Version `deny` hat eine andere Grundroutine. Der Vergleich isoliert weder den Warntext noch eine universelle Abwehr.

| Wechsel | Buch | Bogen | Messer | Schild | Stab | Wall | Summe |
|---|---:|---:|---:|---:|---:|---:|---:|
| Sieg ohne Fracht → Sieg mit Fracht | 51 | 0 | 32 | 0 | 4 | 0 | 87 |
| Tod → Sieg mit Fracht | 2 | 0 | 22 | 0 | 7 | 0 | 31 |
| Sieg ohne Fracht → Tod | 8 | 102 | 21 | 0 | 13 | 0 | 144 |

Alle übrigen bleiben gleich. 231 → 349 Erfolge mit Fracht stehen 462 → 349 Siegen gegenüber. Der Bogen verliert alle 102 Siege dieser Ausgangsregel. Deshalb fordert K3 eine zweite Antwort aus der Distanz und einen Vergleich gegen Weiterspielen ohne Unterbrechung. `S` bedeutet im Skript nur Sieg mit Restbestand. Eine reale Übergabe wurde hier nie simuliert.

**Regel oder Routine.** Auch die [3.456 Wegpaare](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/8fe3d41d0cd743bf90ee8a8c9943b109b6f64fae/avereth-engine/tools/kampflabor/II/weiche.csv) lassen sich über die Spalten `before_win/after_win` nach Modus und Folgeregel (vierter und fünfter Teil des Schlüssels) trennen. Im Freien ergeben beide Reihenfolgen 478/576 Siege ohne exklusiven Ausgang je Folgeregel. Beim Wagen mit Routine gewinnt „erst Schritt“ 18 Paare allein und verliert neun, darunter `furt/book/common/load/routine/33105`. Mit verzögertem Schutz steht es 152 zu null. Der scheinbar zwingende erste Schritt hängt also von der Folgeregel ab. Genau dieses Gegenbeispiel gehört in die K2-Prüfung. Bei der [Schamanenserie](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/8fe3d41d0cd743bf90ee8a8c9943b109b6f64fae/avereth-engine/tools/kampflabor/II/arsenal/shaman.csv) ergeben positionsweise Paare aus `approach_draw` und `hold_draw` 240 gemeinsame Siege, 128 gemeinsame Tode und 112 Übergänge vom Sieg zum Tod. Die beiden Nachladevarianten bleiben paarweise gleich.

**Nachrechnung** mit Python 3.11 oder neuer. Die Zellenauswertung vergleicht Siegzahlen und sagt nichts über die Identität einzelner Siege innerhalb einer Zelle.

```bash
python3 - <<'PY'
import csv,collections
def table(file):return list(csv.DictReader(open(file+'.csv')))
u={(r['site'],r['hero'],r['quality'],r['mode'],r['policy']):int(r['win']) for r in table('ufer')}
print(collections.Counter(tuple((d>0)-(d<0) for d in (u[*k,m,'wait']-u[*k,m,'hunter'] for m in ['plain','stone'])) for k in set(i[:3] for i in u)))
def byHero(f):return {tuple(r[k] for k in ('site','hero','quality')):r['results'] for r in table(f) if r['policy']=='spare' and r['mode']=='theft'}
x,y=map(byHero,['boss','bossfolge'])
print(len(x),x.keys()==y.keys())
for h in sorted(set(k[1] for k in x)):
 print(h,collections.Counter(a+b for k in x if k[1]==h for a,b in zip(x[k],y[k])))
for p in ['cut','light','ward','mix']:
 print(p,[sum(int(r[col]) for r in table('synergie/reserve') if r['policy']==p) for col in ['n','win','vsCut','vsCutLost']])
s=table('../results/switch')
print(collections.Counter({h:sum(int(r['bothWays']) for r in s if r['scene']==h) for h in set(r['scene'] for r in s)}))
PY
```

Die `wait/hunter`-Vorzeichen offen/Stein waren 10 × (+,−), 0 × (−,+), 7 × (−,−), 6 × (+,+) und 49 mit mindestens einem Gleichstand. Die kleine Barriere hat 21 exklusive Siege gegen 25, die starke 88 gegen fünf. `rear/lair/bear` tragen 163/146/137 strenge Wechsel in Teil I.

**Leicht gegen schwer an der Kostengrenze.** Vier echte Initialisierungen, identische Stellung 0/2/2 am Spielerhalt. Die isolierte Vorschau lässt leicht bei 4 und 5 STA sprinten, schwer erst bei 5. Alle vier Schleichproben liefern AGI 28 gegen PER 5, Chance 84,85 %, Wurf 52. [Ausrüstung](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/418d98af5fbfe6df99265c36a1729395a3241df7/avereth-engine/src/derived.js) und [Probe](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/418d98af5fbfe6df99265c36a1729395a3241df7/avereth-engine/src/checks.js) erklären den Unterschied. Kein unmittelbarer Heimlichkeitsmalus durch die Kategorie in diesem Fall. Eine Ausrüstungsänderung kann effektive Attribute ändern. Aus dieser Prüfung folgen weder ein Reiseeffekt noch ein Vorteil im gesamten Kampf.

```bash
node --input-type=module <<'JS'
import {kit,start} from './arsenal/duel.mjs'
import {load} from '../../sim/combat.mjs'
import {stealthEvents} from '../../../src/checks.js'
import {Dice} from '../../../src/rng.js'
import {runCombat,orderedPhase} from '../../../src/combat.js'
const c=await load()
for(const armor of ['light_armor','heavy_armor'])for(const sta of [4,5]){
 const k=kit(c,{scene:'ford',build:'swift',armor,sort:'frost',opening:'open',sta})
 const check=stealthEvents(k.s,c,new Dice(7101)).check
 const {ctx}=start(k,7101,'reload')
 ctx.enc.trigger_done=true
 runCombat(ctx,null)
 const phase=[{kind:'sprint',dir:'closer',target:'foe0'}]
 const r=orderedPhase(ctx,phase,{preview:true})
 console.log(armor,sta,check,ctx.enc.line,ctx.enc.combatants.pc.current.sta,r.illegal??'ok')
 const result=runCombat(ctx,{phase})
 console.log(result.stopped,result.illegal,result.records.filter(r=>r.actor==='pc').slice(0,1))
}
JS
```

Die vier Zustände umgehen bewusst den auslösenden Spielerangriff. Die tatsächliche Ausführung bestätigt alle vier Vorschauen. Leicht zweimal 0 → 1 → 2 ohne Sprintpreis. Schwer mit 4 STA abgelehnt, kein PC-Record. Schwer mit 5 STA derselbe Weg, im Aktionsrecord 5 → 0. Der Sprint besetzt in allen drei erfolgreichen Fällen den ganzen Zug. Hin- und Rückweg und Wert einer eingesparten Anwendung bleiben K5-Abnahmen.
