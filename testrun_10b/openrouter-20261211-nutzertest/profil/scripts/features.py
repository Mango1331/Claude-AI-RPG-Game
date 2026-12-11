"""Automatisch berechnete Text-/Stilmerkmale einer Spielernachricht.
Gleiche Funktionen fuer menschliche Tests und LLM-Laeufe (Vergleichbarkeit)."""
import re

def player_written(hud_mode):
    """Hat der Spieler den Text selbst geschrieben? True/False/None(unklar)."""
    if hud_mode in ('typed', 'typed_command', 'hud_with_text', 'hud_free_text', 'typed_creation'):
        return True
    if hud_mode in ('hud_button', 'hud_generated_command'):
        return False
    return None  # unknown (#rest N / #party disband: Button oder getippt)

def words(t):
    return len(re.findall(r'\S+', t))

def sentences(t):
    """Satzzahl: Einheiten, getrennt durch . ! ? (Folgen/Ellipse zaehlen einmal)
    UND durch jeden Wechsel zwischen *Handlung* und Rede (Sternchengrenze).
    Einheiten ohne Buchstaben zaehlen nicht."""
    if not re.search(r'[A-Za-zÄÖÜäöüß]', t):
        return 0
    n = 0
    for part in t.split('*'):
        segs = re.split(r'(?:\.{2,}|…|[.!?])+(?=\s|$|["“”])', part)
        n += sum(1 for s in segs if re.search(r'[A-Za-zÄÖÜäöüß]', s))
    return n

GER = {'ich', 'und', 'nicht', 'wenn', 'du', 'sie', 'von', 'mir', 'erledige', 'hinten', 'das', 'der', 'ist', 'ein', 'eine', 'mit', 'auf', 'weghältst'}
ENG = {'i', 'the', 'and', 'to', 'my', 'a', 'of', 'you', 'is', 'im', 'it', 'go', 'look', 'at', 'in', 'on', 'with', 'for', 'me', 'we', 'lets', 'your', 'say', 'walk', 'then'}

def language(t, hud_mode):
    if hud_mode in ('hud_button', 'hud_generated_command'):
        return 'hud_label'
    s = t.strip()
    if s.startswith('#'):
        return 'command'
    toks = re.findall(r"[A-Za-zÄÖÜäöüß']+", s.lower())
    g = sum(1 for w in toks if w in GER)
    e = sum(1 for w in toks if w in ENG)
    if g >= 2 and g > e: return 'de'
    if g >= 2 and e >= 2: return 'mixed'
    return 'en'

QUOTE_RE = re.compile(r'["“”„]')

def speech_parts(t):
    """Text ausserhalb von *...* (Rede/Erzaehltext ohne Sternchen)."""
    parts = t.split('*')
    return ' '.join(parts[0::2])

def style(t, hud_mode):
    s = t
    star = s.count('*')
    outside = speech_parts(s)
    has_letters_outside = bool(re.search(r'[A-Za-z]', outside))
    quoted = bool(QUOTE_RE.search(s))
    if hud_mode in ('hud_button', 'hud_generated_command') or s.strip().startswith('#'):
        sp = 'n/a'
    elif star == 0 and not quoted:
        sp = 'nur_text_ohne_sternchen'
    elif quoted and star:
        sp = 'gemischt_sternchen_und_anfuehrung'
    elif quoted:
        sp = 'anfuehrungszeichen'
    elif has_letters_outside:
        sp = 'rede_ungequotet_neben_sternchen'
    else:
        sp = 'nur_sternchen_handlung'
    first = re.search(r'[A-Za-z]', s)
    return dict(
        asterisk_count=star,
        asterisk_action=star >= 1,
        asterisk_unclosed=(star % 2 == 1),
        quoted_dialogue=quoted,
        speech_style=sp,
        starts_lowercase=bool(first and first.group(0).islower()),
        pronoun_i_lower=len(re.findall(r'(?<![A-Za-z\'])i(?![A-Za-z\'])', s)),
        pronoun_I_upper=len(re.findall(r'(?<![A-Za-z\'])I(?![A-Za-z\'])', s)),
        apostrophe_dropped=len(re.findall(r"\b(im|ill|dont|wont|didnt|cant|whats|thats|lets|ive|youre|isnt|doesnt|theres)\b", s, re.I)),
        apostrophe_used=len(re.findall(r"\b\w+'(m|ll|t|s|re|ve|d)\b", s)),
        i_verb_start=bool(re.match(r"^\s*\*?\s*i\s+[a-z]+", s, re.I)),
    )

# bestaetigte Tippfehler (Kandidaten per Abgleich mit dem Erzaehlvokabular gefunden, manuell geprueft)
TYPOS = [
    (r'\bteh\b', 'teh->the'), (r'\binsepct\b', 'insepct->inspect'), (r'\bdistric\b', 'distric->district'),
    (r'\bbesieds\b', 'besieds->besides'), (r'\baswell\b', 'aswell->as well'), (r'\batleast\b', 'atleast->at least'),
    (r'\bweapong\b', 'weapong->weapon'), (r'\badventureres\b', 'adventureres->adventurers'), (r'\bdeail\b', 'deail->deal'),
    (r'\babck\b', 'abck->back'), (r'\btorwards\b', 'torwards->towards'), (r'\bmutch\b', 'mutch->much'),
    (r'\bquestbaord\b', 'questbaord->questboard'), (r'\ballright\b', 'allright->all right'), (r'\bDoll\b', 'Doll->Dole (NPC-Name)'),
    (r'\blook a the\b', 'a->at'), (r'\+(?=\s|$)', 'Streuzeichen +'), (r'^#assugn\b', '#assugn->#assign'),
    (r'^#int\b', '#assign vergessen (#int ...)'),
]
CAPS = [(r'my Name is', 'Name gross'), (r'to Register', 'Register gross'), (r'\balaric Red\b', 'eigener Name klein')]

def typos(t):
    out = []
    for rx, lab in TYPOS:
        out += [lab] * len(re.findall(rx, t))
    return out

def caps_irregular(t):
    return [lab for rx, lab in CAPS if re.search(rx, t)]
