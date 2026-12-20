# Kampfforschung II · Neue Vorbilder und prüfbare Entscheidungen

Ausgangspunkt ist der [GPT-Gegenreview zu Labor I](https://github.com/Mango1331/Claude-AI-RPG-Game/blob/0284681df53ecf9e6f835315a79af66b1a190b90/recherche/AVERETH_KAMPFLABOR/GPT_GEGENREVIEW.md). Die sieben Primärquellen wurden direkt geprüft. Die daraus abgeleiteten Beispiele für Avereth sind Hypothesen.

## Muss ich meine Waffe wechseln oder nur den Augenblick abpassen?

[**Guild Wars 2** · ArenaNet, Kampfsystem](https://www.guildwars2.com/de/the-game/combat/) beschreibt den Wechsel vom Dolch zum Kurzbogen gegen einen fliehenden Gegner und das Zusammenspiel mit der Feuerwand eines Verbündeten. [**Divinity: Original Sin** · Larian, Schlüsselfeatures](https://store.steampowered.com/app/230230/Divinity_Original_Sin_Classic/?l=german) verbindet Regen und einen späteren Blitz über den veränderten Zustand der Umgebung.

Avereth hat dafür bereits die nötigen Bausteine. Ein Frostpfeil senkt die physische Verteidigung, ein Barbed-Pfeil erhöht den eingehenden Schaden. Beides gilt bis zum Ende des nächsten eigenen Zugs, sogar ein zweiter Treffer desselben Schusses kann profitieren (GD5, `src/combat.js`, `attackAction`). Den heranrückenden Gegner markieren und anschließend die Klinge ziehen, auf Abstand bleiben oder den nächsten Treffer einem Gefährten überlassen? Den Waffenwechsel als Nebenaktion bezahlen. Mit Standardpfeil und erneutem Schuss vergleichen, Mehrfachtreffer, tatsächlich verbrauchte und geborgene Pfeile sowie vorzeitig verlorene Ziele mitzählen. Ein teurer Auftakt kann sich schon vor dem Waffenwechsel ausgezahlt haben.

## Wem hilft die Mauer?

[**Dungeons & Dragons** · Basic Rules 2024, Cover](https://www.dndbeyond.com/sources/dnd/br-2024/playing-the-game#Cover) prüft, von welcher Seite der Angriff kommt. Mehrere Deckungen ergeben nur den stärksten Schutz. Eine einzelne Mauer zwischen zwei Stellen der Avereth-Linie genügt als Probe. Hinter ihr steht der Schütze sicherer gegen den frontal angreifenden Bogenschützen. Der Wolf in seinem Rücken hat freie Bahn. Ein Schritt um die Mauerkante kann plötzlich dem anderen helfen.

Eine solche Grenze könnte die bestehende Teildeckung auslösen. Kontakt, deckungsignorierende Techniken und Sidestep müssen in Vorschau und Auflösung gleich behandelt werden. Gegenversuch mit unveränderter Gegnerzahl auf nur einer Seite. Verlängert die Mauer dann lediglich den Beschuss, gehört sie in ausgewählte Situationen.

## Wann lohnt es sich, einen Gegner nur zu verwunden?

[**Fire Emblem Engage** · Nintendo, „Kenne deinen Feind“](https://www.nintendo.com/de-de/Spiele/Nintendo-Switch-Spiele/Fire-Emblem-Engage-2267157.html) lässt einen Waffenvorteil für einen Zug den Konter verhindern. [**Battle for Wesnoth** · Handbuch 1.18, „Unit Specialties / Swarm“ und „Fighting“](https://raw.githubusercontent.com/wesnoth/wesnoth/1.18/doc/manual/manual.txt) koppelt die Zahl der Schwarmtreffer an die verbleibenden Lebenspunkte und bindet Gegenangriffe an eine passende Nah- oder Fernwaffe.

Beide Beispiele verändern die Antwort des Gegners. Ein sichtbarer Schwarm in Avereth könnte nach deutlichen Verlusten einen Teilangriff einbüßen. Einen Gegner ganz ausschalten oder zwei Schwärme schwächen, bevor beide angreifen? Als Gegenprobe unter gleichen Startbedingungen beide Schwärme bis zum Ende mit voller Schlagzahl angreifen lassen. Falls Flächenschaden gleichzeitig den sichersten und schnellsten Weg liefert, braucht das Experiment einen Gegenfall mit auseinandergezogenen Gegnern. Ein allgemeines Waffendreieck oder zusätzliche Gratisangriffe wären dafür unnötig.

## Was ist am Ende noch zu retten?

[**Cogmind** · Handbuch Beta 17.1, „Explosive“](https://www.gridsagegames.com/cogmind/manual.txt) beschreibt, dass Explosionen die verwertbaren Überreste schmälern können. [**Desktop Dungeons: Rewind** · „Heal by exploring“](https://store.steampowered.com/app/1976950/Desktop_Dungeons_Rewind/) bindet Erholung an das Aufdecken unbekannter Flächen. Wer diesen Vorrat früh nutzt, hat später weniger davon.

Zwei voneinander unabhängige Versuche bieten sich an.

- Eine freiwillige Sonderbestellung nennt vor der Jagd die empfindliche Drüse und die schädliche Wirkung. Ein Sprengsatz kann dem Spieler das Leben retten. Der Jagderfolg bleibt bestehen, die Zusatzlieferung kann ausfallen. Auch eine Beschädigung vor dem letzten Schlag berücksichtigen, sonst genügt ein schwacher Abschlusstreffer. Keine stillen Abzüge von bestehender Beute.
- Ein einmal nutzbarer sicherer Rastort liegt vor einer Verzweigung. Jetzt kurz rasten oder den Ort für den Rückweg freihalten? Gegen dieselbe Route mit gleich viel fest zugeteilter Erholung prüfen. Rückzug, verstrichene Zeit, tatsächliche Rückkehr und Auftragserfüllung getrennt erfassen. Wiederholtes Betreten darf den Vorrat nicht erneuern.
