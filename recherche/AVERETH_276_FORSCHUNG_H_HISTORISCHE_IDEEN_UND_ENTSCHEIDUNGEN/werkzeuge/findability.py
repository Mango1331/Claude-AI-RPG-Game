#!/usr/bin/env python3
"""Wiederauffindbarkeit offener historischer Ideen in den aktuellen Steuerdateien (Forschung H).

Fuer jede Idee: Suchmuster (regulaere Ausdruecke, case-insensitive) gegen 02/03/04/07 des Arbeitsstands.
Ergebnis je Idee: Dateien mit Treffer bzw. 'KEIN TREFFER'. Ein Treffer belegt nur Auffindbarkeit eines
Stichworts, nicht dass die Idee vollstaendig oder richtig beschrieben ist.
Aufruf: python3 findability.py <repo>
"""
import re
import sys
from pathlib import Path

FILES = ["02_DESIGN_KANON.md", "03_AKTUELLER_PROJEKTSTAND.md", "04_IDEENKATALOG_REVIEWS_UND_PATCHPLAN.md", "07_ROADMAP_NACH_10B_ENTWURF.md"]

IDEAS = [
    ("W3 Tagesroutinen", r"tagesroutin"),
    ("W4/E5 NPC-Eigeninitiative/Agenden", r"eigeninitiative|agend"),
    ("W8 NPC-/Fraktionsuhren", r"uhren"),
    ("W9 Geruechte/Wissensverbreitung", r"gerücht"),
    ("W10 Story Sifting", r"story sifting|anschlussgeschicht"),
    ("Bogen-Gedaechtnis (Ebene 4)", r"bogen-ged|ebene 4|arc memory"),
    ("E4 NPC-Salienz/Pins", r"salienz|favorit|pin\b"),
    ("PULSE Paket D", r"paket d|pulse d"),
    ("Q1 Engine-Shops", r"engine-shop|standard-engine-shop"),
    ("Q2 Board/Offerten ohne Erzaehlung", r"board und handel|offerten|gildenboard"),
    ("Q3 Warten/Schnellreise", r"schnellreise|fast travel|warten"),
    ("Q4/Chase natuerliche Abnahme", r"chase|verfolgung"),
    ("Q6 hoehere Questziele/Meilensteine", r"meilenstein|mehrstufige auftr"),
    ("Q7 Delivery/Escort Reaktivierung", r"delivery|lieferung"),
    ("Q8 Ueberlappende Jagden", r"überlappende jagd"),
    ("Q9 Dungeonvielfalt", r"dungeonvariant|dungeonvielfalt"),
    ("K3 Monster-Sapienz/Kulturen", r"sapienz|monsterkultur"),
    ("K4 Bossphasen/Resistenzen/Signaturen", r"bossphase|resistenz|signatur"),
    ("K5 World-Skills", r"world-skill|kreative world|weltoperation"),
    ("K6 Summons", r"summon"),
    ("K7 erweiterte AoE-Geometrie", r"aoe-geometrie|aoe"),
    ("T2 Gegner-Lebenszyklus/Verdichtung", r"lebenszyklus"),
    ("T3 Legacy-Bereinigung B2/E/V3/Pfad A", r"legacy|altpfad|pfad a\b|b2/e"),
    ("T5 Gen4/Resolver-/KI-Alternativen", r"gen4|resolver"),
    ("K18 Combat-Extractor-lite", r"extractor-lite|combat_lite"),
    ("Kampf-Annaeherung/Teilbewegung/Konter (.192)", r"annäherung|teilbewegung|konter"),
    ("Stealth S2 (heimliche Suche/TAKE)", r"stealth s2|heimliche suche"),
    ("Monster A2-4 / Loadout-Restpunkt", r"a2-4|loadout"),
    ("Ausruestungs-Rang-/Qualitaetskalibrierung (.195)", r"qualitätskalibrier|ausrüstungs.*kalibr|kalibrierung"),
    ("Campfunde L2 / Explorationsbeute", r"erkundung und beute|explorationsfund|campfund|l2\b"),
    ("Zusatzwurf Kapitulation", r"zusatzwurf"),
    ("Preis-/Planner-Belege P1a-P1e", r"p1a|preisbeleg"),
    ("Batch28 Objektidentitaet Rueckgabe (Hessa)", r"hessa|objektidentit"),
    ("NPC-Wachstum Rare+/NPC-Angleichung", r"rare\+|npc-angleich"),
    ("Spielgefuehl messen T4 / unsichtbare Waende", r"unsichtbare w|spielgefühl"),
    ("Kontextverdichtung / Tokenverbrauch T7", r"kontextverdicht|tokenverbrauch|t7\b"),
    ("Sichere Fastpaths", r"fastpath"),
    ("Spielerentscheidung statt Repair ('So uebernehmen')", r"so übernehmen|reparaturanfrag|repairrunde"),
    ("Tolerantere Reise/Weltfolgen ohne perfekten Beleg", r"toleran"),
    ("E11 grafische Charaktererstellung", r"e11"),
    ("G1 Planner-Einordnung", r"\bg1\b"),
    ("R3a echte Narrationsprobe", r"r3a"),
    ("UI-I1..I8", r"ui-i1"),
    ("Kausale Folgeauftraege", r"folgeauftr|kausale"),
    ("Wiederkehrende Abenteurer/fremde Gruppen", r"wiederkehrende abenteurer|andere abenteurer"),
    ("Persoenliche Langzeitziele (G)", r"langzeitziel"),
    ("Besondere Haendler/Lehrer (G)", r"händler/lehrer|besondere händler"),
    ("Startklassen-Umbau #71 (verworfen)", r"#71|startklasse"),
]


def main():
    repo = Path(sys.argv[1])
    texts = {f: (repo / f).read_text(encoding="utf-8").lower() for f in FILES}
    for label, pat in IDEAS:
        rx = re.compile(pat, re.I)
        hits = [f.split("_")[0] for f, t in texts.items() if rx.search(t)]
        print(f"{label}\t{' '.join(hits) if hits else 'KEIN TREFFER'}")


if __name__ == "__main__":
    main()
