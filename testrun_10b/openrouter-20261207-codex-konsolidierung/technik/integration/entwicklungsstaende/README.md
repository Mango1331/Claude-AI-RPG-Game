# Historische Entwicklungsstände

Die integrierte Commitfolge liegt auf dem K-Experimentbranch. Dieses geprüfte inkrementelle Git-Bundle bewahrt zusätzlich die exakten isolierten Entwicklungs-SHAs, auf denen die Rot-/Grün-Beilagen entstanden. Für die Wiederherstellung zuerst den veröffentlichten K0-Branch vom Remote holen. Danach im lokalen Checkout mit `git bundle verify <Pfad>/teilpakete.bundle` prüfen und mit `git fetch <Pfad>/teilpakete.bundle "refs/archiv/avereth-k0/*:refs/archiv/avereth-k0/*"` importieren. Die einzelnen Zustände lassen sich anschließend per SHA in eigenen Worktrees öffnen.

[Zuordnung zu den integrierten Änderungen](zuordnung.tsv)
