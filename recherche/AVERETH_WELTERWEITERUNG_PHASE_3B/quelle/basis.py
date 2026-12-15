"""Nachträge zur Zeichenwerkstatt aus Phase 3. Nur Forschung."""
import sys
from pathlib import Path
BASE=Path(__file__).resolve().parents[1]
ALT=BASE.with_name('AVERETH_WELTERWEITERUNG_PHASE_3')
sys.path.insert(0,str(ALT/'quelle'))
import werk, stadt, umland
from werk import *
from stadt import roof,tower,near,inside,dist,landmark,at
import raum
werk.ROOT=BASE
