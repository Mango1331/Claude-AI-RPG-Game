"""Quellen der Spielerprofil-Analyse (nur lesend).

Zwei Tests liegen nur gepackt vor; sie werden bei Bedarf in ein Staging-Verzeichnis
entpackt (Standard: ein neues tempfile-Verzeichnis; per Umgebungsvariable
PROFIL_STAGING ueberschreibbar). Die Quellordner selbst werden nie veraendert.
  User12: originals/User12_211_Quellenarchiv.zip -> phase-b/chat.jsonl
          (phase-a ist ein Praefix von phase-b: 60 von 61 Nachrichten gleich, M60 per Edit/Swipe ersetzt)
  User18: originals_266/chat.jsonl.gz (Endstand .266) und originals/chat.jsonl.gz
          (Upload 3, .265; daraus nur der spaeter verworfene Zweig M29-M35)
"""
import gzip, json, os, shutil, tempfile, zipfile

T = '/home/user/lab/wt-main/testrun_10b/'
U12_ZIP = T + 'user-20261125-005145-211/originals/User12_211_Quellenarchiv.zip'
U18_GZ_265 = T + 'user-20261128-163231-265/originals/chat.jsonl.gz'
U18_GZ_266 = T + 'user-20261128-163231-265/originals_266/chat.jsonl.gz'

_STAGE = None
def stage():
    """Entpackt User12-Zip und User18-gz einmalig; gibt das Staging-Verzeichnis zurueck."""
    global _STAGE
    if _STAGE: return _STAGE
    d = os.environ.get('PROFIL_STAGING') or tempfile.mkdtemp(prefix='profil_src_')
    os.makedirs(d, exist_ok=True)
    u12 = os.path.join(d, 'u12', 'phase-b', 'chat.jsonl')
    if not os.path.exists(u12):
        with zipfile.ZipFile(U12_ZIP) as z:
            os.makedirs(os.path.dirname(u12), exist_ok=True)
            with z.open('phase-b/chat.jsonl') as src, open(u12, 'wb') as dst:
                shutil.copyfileobj(src, dst)
    for gz, sub in ((U18_GZ_265, 'u18a'), (U18_GZ_266, 'u18b')):
        out = os.path.join(d, sub, 'chat.jsonl')
        if not os.path.exists(out):
            os.makedirs(os.path.dirname(out), exist_ok=True)
            with gzip.open(gz, 'rb') as src, open(out, 'wb') as dst:
                shutil.copyfileobj(src, dst)
    _STAGE = d
    return d

def S(rel):
    return os.path.join(stage(), rel)

# (test, build, ordner, [chat-dateien], beschreibung der benutzten quelle)
TESTS = [
 ('User08', '.205', 'user-20261122-161817-205', [T+'user-20261122-161817-205/originals/chat.jsonl'], None),
 ('User09', '.207', 'user-20261123-042623-207', [T+'user-20261123-042623-207/originals/chat.jsonl'], None),
 ('User10', '.207', 'user-20261123-075443-207', [T+'user-20261123-075443-207/originals/chat.jsonl'], None),
 ('User11', '.208', 'user-20261124-014928-208', [T+'user-20261124-014928-208/originals/chat.jsonl'], None),
 ('User12', '.211', 'user-20261125-005145-211', [lambda: S('u12/phase-b/chat.jsonl')], U12_ZIP + ' :: phase-b/chat.jsonl'),
 ('User13', '.213', 'user-20261125-212154-213', [T+'user-20261125-212154-213/originals/chat.jsonl'], None),
 ('User14', '.215', 'user-20261126-010332-215', [T+'user-20261126-010332-215/originals/chat.jsonl'], None),
 ('User15', '.218', 'user-20261126-085419-218', [T+'user-20261126-085419-218/originals/chat.jsonl'], None),
 ('User16', '.220', 'user-20261126-233937-220', [T+'user-20261126-233937-220/originals/chat.jsonl'], None),
 ('User17', '.263', 'user-20261128-051828-263', [T+'user-20261128-051828-263/originals/chat.jsonl'], None),
 ('User18', '.265/.266', 'user-20261128-163231-265', [lambda: S('u18b/chat.jsonl')], U18_GZ_266),
 ('User19', '.268', 'user-20261129-004725-268', [T+'user-20261129-004725-268/originals/chat.jsonl'], None),
 ('User20', '.270', 'user-20261129-173129-270', [T+'user-20261129-173129-270/originals/chat.jsonl'], None),
 ('User21', '.276', 'user-20261130-143042-276', [T+'user-20261130-143042-276/originals/chat.jsonl',
                                                 T+'user-20261130-143042-276/fortsetzung_2/originals/chat_M49_M78.jsonl'], None),
 ('User22', '.277', 'user-20261130-195255-277', [T+'user-20261130-195255-277/originals/chat.jsonl'], None),
 ('User23', '.283', 'user-20261202-141141-283', [T+'user-20261202-141141-283/originals/chat.jsonl'], None),
 ('User24', '.283', 'user-20261202-204327-283', [T+'user-20261202-204327-283/originals/chat.jsonl'], None),
 ('User25', '.284', 'user-20261203-033638-284', [T+'user-20261203-033638-284/originals/chat.jsonl'], None),
 ('User26', '.286', 'user-20261207-020724-286', [T+'user-20261207-020724-286/originals/chat.jsonl'], None),
]
HUD_ERA = {'User21', 'User22', 'User23', 'User24', 'User25', 'User26'}

def resolve(p):
    return p() if callable(p) else p

def load(paths):
    out = []
    for p in paths:
        for l in open(resolve(p), encoding='utf-8'):
            l = l.strip()
            if not l: continue
            d = json.loads(l)
            if 'chat_metadata' in d: continue
            out.append(d)
    return out
