# User25 · Spielerfeedback und Einordnung

Das unveränderte [Originalfeedback](originals/feedback.txt) besteht aus drei aufeinanderfolgenden Beobachtungen. Die folgenden Hinweise sind Reviewer-Einordnungen, **keine neuen Nutzerdesignentscheidungen**.

| Spielerfeedback | Beleg / Einordnung | Umgang |
|---|---|---|
| Neue Questfamilien machen Spaß; neue UI, Hintergründe und Musik motivieren wieder zum eigenen Testen statt ausschließlich zu KI-Runs | Das erste Brett hat neben Jagden und Räumung den Bergungsauftrag „The Warden's Missing Census Ledger“. Die Freude an UI und IMM ist ausdrücklich persönlich berichtet; Medienbedienung selbst ist nicht im Log vollständig messbar | Positiven Produktbesitzstand erhalten. Kein weiterer Funktionsauftrag daraus |
| Erneute Szenenfehlbildung; ein Swipe half, danach erneuter Fehler bei frei beschriebenem Eintritt | M18 erste Alternative: gebuchter Wolfsbau, fünf Szenenfolgeablehnungen; aktive Alternative ohne diese Ablehnungen. M22 beide Alternativen: `no_go` beim Eintritt in den Bau; aktive sieben Ablehnungen | Reproduzierbaren Architekturfall festhalten; kein Namens-Sonderpatch |
| Das Problem tritt gefühlt bei ungefähr der Hälfte frei eingetippter, nicht im HUD auswählbarer Orte auf; Abbruch wegen Frustration | Die Quote ist eine **subjektive Schätzung**, aus 11 Spielereingaben dieses Runs nicht statistisch ableitbar. Der neue Beleg und der User24-Endzug zeigen ein wiederkehrendes Problemfeld, nicht zwingend dieselbe Codeursache | Priorität: zusammenhängende technische Architekturprüfung von Spielerabsicht, GO/APPROACH, Ortsidentität, X-Delta, Firewall, Fold, Anwesenheit und Revision; danach Diskussion und Designentscheidung |

**Aktuelle Arbeitsrichtung des Spielers:** Keine weitere Folge von Minifixes. Zuerst über das Gesamtsystem für Bewegung und Orte sprechen und die Codepfade gründlich untersuchen; Konsequenzen für Figurenanwesenheit mitbeurteilen. Diese Anweisung ist ein **Analyse- und Diskussionsziel**, keine Freigabe zur Implementierung, Kanonänderung oder zu einem neuen Validator.

Registerzuordnung bei einer anschließenden beauftragten Architektur-/Entscheidungsrunde: `WELT-09` (Orte/Bewegung), gegebenenfalls `TECH-*` (Autorität/Host) und `UI-I1` nur für den bereits bekannten Reisekartenwunsch; Reviewer-Empfehlungen nicht als Nutzervotum speichern.
