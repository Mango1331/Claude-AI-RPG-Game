# Forschung E · Wirtschaftsmodell F/E (Produktwerte .276) und D–S-Szenarien. python3 -I econ_model.py <outdir>
# Eingangswerte stammen aus content/ (econ_table.json, dungeon_results.json) und sind unten benannt. Alles RECH, keine
# Spielbeobachtung: Verkaufserlöse von Beute sind ausgehandelt (Kanon Handel), hier als Anteil des Richtwerts angesetzt.
import json, sys, math
out = sys.argv[1]
T = json.load(open(f'{out}/econ_table.json'))
D = json.load(open(f'{out}/dungeon_results.json'))['rows']
mats = T['matsF']  # erwarteter Materialrichtwert je getötetem Tier (F), only_if-Organe halb gewichtet
special = T['special']
# --- erwartete Sonderbeute (MON-02, rules loot.special): Wert in cp nach Richtwert (F superior Waffe 252, exceptional 440, fine 140)
GEAR_F = {'fine': 140, 'superior': 252, 'exceptional': 440}
GEAR_E = {'fine': 350, 'superior': 650, 'exceptional': 1200}
def special_value(tier, first, gear):
    t = special[tier]['first' if first else 'repeat']
    gq = sum(gear[q] * p / 100 for q, p in t['quality'].items())
    potions = 3 * 24  # Trankbündel ~3 Tränke F (Annahme)
    material = 60
    typ = t['types']; tot = sum(typ.values())
    v = (typ.get('gear', 0) * gq + typ.get('potions', 0) * potions + typ.get('material', 0) * material) / tot
    return t['chance'] * v
rows = []
# --- F-Dungeonzyklus (Glimmerdeep F1 als Referenz, Erst- und Wiederholungsräumung)
glim = {'minion_kills': (3 + 1.5), 'boss': 1, 'anchor_min': ('arthropod', 'slime'), }
mat_glim = 3 * mats['arthropod'] + 1.5 * mats['slime'] + mats['arthropod'] * 1.5  # Boss: Chitin etwas mehr
boss_first = special_value('boss', True, GEAR_F) + 60 + 0.6 * 60  # + Trophäe + Return Stone (60 % beim Boss)
boss_repeat = special_value('boss', False, GEAR_F) + 0.6 * 60
pay_low, pay_mid, pay_high = 50, 120, 180  # beobachtet 50 cp (User21); Richtwert für Boss L5–9: 90–180
xp_solo = {k: next(r['xpPc'] for r in D if r['exp'] == 'D' and r['dungeon'] == 'loc.glimmerdeep_grotto' and r['level'] == 6 and r['party'] == k and r['cls'] == 'warrior') for k in [1, 2, 3, 4, 5]}
for sale in [0.5, 1.0]:
    for first in [True, False]:
        for party in [1, 2, 3, 4, 5]:
            loot = mat_glim * sale + (boss_first if first else boss_repeat) * sale
            pay = pay_mid
            per = (pay + loot) / party
            rows.append({'scenario': 'F-Dungeon Glimmerdeep F1', 'first': first, 'sale_share': sale, 'party': party, 'payout': pay, 'loot_value': round(loot), 'per_person_cp': round(per), 'xp_per_person': xp_solo[party]})
# --- F-Jagdvertrag (Novice-Richtwerte), solo/Gruppe, Material je Tier
for band, (lo, hi), kills, anchor in [('L1–3', (30, 80), 1, 'wolf'), ('L4–7', (90, 180), 3, 'wolf'), ('L8–11', (200, 350), 3, 'bear'), ('L12–14', (350, 600), 4, 'bear')]:
    for party in [1, 2, 4]:
        pay = (lo + hi) / 2; loot = kills * mats[anchor] * 0.75
        rows.append({'scenario': f'F-Jagd {band}', 'party': party, 'payout': pay, 'loot_value': round(loot), 'per_person_cp': round((pay + loot) / party)})
# --- E (Proven) – Vergütungsrichtwerte, Material ×3
for band, (lo, hi), kills, anchor in [('L15–17', (100, 200), 1, 'bear'), ('L18–21', (200, 350), 2, 'bear'), ('L22–25', (350, 550), 3, 'bear'), ('L26–29', (550, 800), 3, 'bear')]:
    for party in [1, 2, 4]:
        pay = (lo + hi) / 2; loot = kills * mats[anchor] * 3 * 0.75
        rows.append({'scenario': f'E-Jagd {band}', 'party': party, 'payout': pay, 'loot_value': round(loot), 'per_person_cp': round((pay + loot) / party)})
# --- Kaufziele und Zyklen bis zum Erwerb
targets = {
    'F fine Waffe 140': 140, 'F superior Waffe 260': 260, 'F exceptional Waffe 480': 480, 'F fine Rüstung (Kette) 72': 72,
    'E fine Waffe 350': 350, 'E superior Waffe 650': 650, 'E exceptional Waffe 1200': 1200, 'E fine Rüstung 224': 224,
    'E Manual 240': 240, 'E Skill Stone 800': 800, 'F Gildenprimer 80/120': 100, 'F Heiltrank 24': 24, 'E Heiltrank 74': 74,
}
cycles = []
inc = {r['scenario'] + f"|{r['party']}": r['per_person_cp'] for r in rows if 'first' not in r}
for name, cost in targets.items():
    for sc in ['F-Jagd L4–7', 'F-Jagd L8–11', 'F-Jagd L12–14', 'E-Jagd L15–17', 'E-Jagd L22–25']:
        for party in [1, 2, 4]:
            per = inc.get(f'{sc}|{party}')
            if per: cycles.append({'target': name, 'income': sc, 'party': party, 'contracts_needed': round(cost / per, 2)})
# --- D–S-Szenarien: Vergütung, Material, Ausrüstung je Rang (Index Fine-Waffe)
R = ['F', 'E', 'D', 'C', 'B', 'A', 'S']
scen = []
for i, r in enumerate(R):
    wage_mid = [105, 350][i] if i < 2 else 350 * 2.5 ** (i - 1)
    mat_today = 12 * 3 ** i            # heutiger rank_value_factor 3 (Wolf 12 cp in F)
    mat_25 = 12 * 2.5 ** i
    gear_formula = [140, 350][i] if i < 2 else None   # Produktformel ohne D–S-Waffentabelle: siehe econ_table (D fine 420!)
    gear_25 = 140 * 2.5 ** i
    gear_quadr = round(14 * 8 * 1.25 * (1 + 0.75 * i) ** 2)  # Punktformel mit Qualitätsfaktor, quadratisch
    scen.append({'rank': r, 'wage_mid_x2_5': round(wage_mid), 'material_wolf_today_x3': round(mat_today), 'material_wolf_x2_5': round(mat_25),
                 'fine_weapon_x2_5': round(gear_25), 'fine_weapon_quadratic_formula': gear_quadr,
                 'wolves_per_fine_weapon_today': round(gear_25 / mat_today, 1), 'wolves_per_fine_weapon_x2_5': round(gear_25 / mat_25, 1),
                 'contracts_per_fine_weapon_x2_5': round(gear_25 / wage_mid, 2), 'contracts_per_fine_weapon_quadratic': round(gear_quadr / wage_mid, 2)})
json.dump({'rows': rows, 'cycles': cycles, 'scenarios': scen, 'inputs': {'mats': mats, 'boss_first_value': round(boss_first), 'boss_repeat_value': round(boss_repeat), 'mat_glim': mat_glim}}, open(f'{out}/econ_model.json', 'w'), indent=1)
print('Boss first/repeat expected value (cp, guideline):', round(boss_first), round(boss_repeat), 'materials Glimmerdeep', mat_glim)
for r in rows:
    print(r)
print('--- cycles (contracts per purchase, per person)')
for c in cycles:
    if c['party'] in (1, 4): print(c)
print('--- D–S')
for s in scen: print(s)
