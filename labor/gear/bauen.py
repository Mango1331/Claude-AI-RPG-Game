"""Offline-Ausgabe. Argument ist der Pfad zum Forschungsordner mit den Lesekapiteln."""
import base64, json, subprocess, sys
from pathlib import Path
src=Path(__file__).resolve().parent
stage=src.parents[1]/'avereth-engine/src/ui/stage'
dest=Path(sys.argv[1]).resolve()
def read(file):
    return (src/file).read_text()
def url(file,mime):
    return 'url(data:'+mime+';base64,'+base64.b64encode((stage/file).read_bytes()).decode()+')'
css=''
license_text=''
for font in ('Alegreya','Cinzel','Inter'):
    weight='600' if font=='Cinzel' else '400'
    css+='@font-face{font-family:'+font+';src:'+url('fonts/'+font.lower()+'-latin-'+weight+'-normal.woff2','font/woff2')+'}'
    license_text+=(stage/('fonts/LICENSE-'+font.lower()+'.txt')).read_text()+'\n'
css+=':root{'+''.join('--'+s+':'+url('scenery/'+s+'.webp','image/webp')+';' for s in ('smith','river','crystal-hall'))+'}\n'
data=json.loads(subprocess.check_output(['node',src/'probe.mjs','--export']))
chapters=[]
for i,label in enumerate(['Bestand','Vorbilder','Entscheidungen','Wege und Builds','Machbarkeit'],1):
    path=next(dest.glob(f'0{i}_*.md'))
    body=subprocess.check_output(['pandoc','-f','gfm','-t','html5','--wrap=none',path],text=True)
    chapters.append([f'0{i} · {label}',body])
def encode(d):
    return json.dumps(d,ensure_ascii=False,separators=(',',':')).replace('<','\\u003c')
head="""<!doctype html><html lang="de"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Avereth · Die Rüstkammer der sieben Gebiete</title><style>"""
body="""</style><body>
<svg style="position:absolute" width="0" height="0" aria-hidden="true"><defs>
<linearGradient id="steel" x2="95%" y2="25%"><stop stop-color="#486681"/><stop offset=".32" stop-color="#d9faf6"/><stop offset=".5" stop-color="#fcf5e1"/><stop offset=".52" stop-color="#607994"/><stop offset="1" stop-color="#a8d7e8"/></linearGradient>
<linearGradient id="gold" x2="80%" y2="60%"><stop stop-color="#865332"/><stop offset=".35" stop-color="#f6c37c"/><stop offset=".52" stop-color="#fff3ba"/><stop offset=".8" stop-color="#b37335"/><stop offset="1" stop-color="#f8d68e"/></linearGradient>
</defs></svg>
<header><div class="bar"><a href="#start" class="brand"><svg viewBox="0 0 42 58" fill="none" stroke="url(#gold)" stroke-width="2"><path d="M21 2 40 29 21 56 2 29Z M9 39 21 11 33 39 21 30Z M8 26H34 M21 31V52"/></svg>Avereth</a><nav id="nav" aria-label="Kapitel"></nav></div></header>
<main id="main"></main><dialog id="detail" aria-label="Gegenstand"></dialog>
<footer>Avereth　 /　 Ausrüstungsforschung · Offline-Sichtung · Alle Gegenstände sind Entwürfe. Änderungen gelten bis zum Neuladen. <a href="#buch">Quellen und Grenzen</a></footer>
<script>"""
js='const data='+encode(data)+';\nconst chapters='+encode(chapters)+';\n'
end='\n'.join(read(f) for f in ('art.js','app.js','pages.js'))+'\n</script></body></html>'
out=head+css+read('layout.css')+body+js
for name,page in [('Sichtung',''),('Anprobe','atelier'),('Ueberfahrt','wege'),('Rangprobe','probe')]:
    target=(dest if not page else src)/(name+'.html')
    target.write_text(out+('if(!location.hash)location.hash="'+page+'";\n' if page else '')+end+'\n<!--\n'+license_text+'-->\n')
effects={e['id']:e for e in data['effects']}
fx='# 60 Wirkungen\n\nA · bestehende Formen als Vorschlag, B · zusätzliche Regeln, C · komplexe Wechselwirkungen. Keine Produktfreigabe. Die Buchstaben bezeichnen hier Aufwand, keinen Power Rank.\n\n| Nr. | Name | Thema | Wirkung | Bedingung oder Grenze | Stück |\n|---|---|---|---|---|---|\n'
for k,e in effects.items():
    refs=', '.join(x['id'] for x in data['items'] if x['e']==k)
    fx+='| '+' | '.join([k,e['name'],e['theme'],e['text'],e['limit'],refs or 'freie Idee'])+' |\n'
(dest/'06_Effekte.md').write_text(fx)
# Deutschsprachige Bezeichner aus der Sichtung, keine weiteren Abhängigkeiten
labels=read('app.js').split('const regions=',1)[1].split('const builds=',1)[0]
names=json.loads(subprocess.check_output(['node','-e',read('art.js')+'\nconst regions='+labels+
    'console.log(JSON.stringify({quality,types,regions,slots}))'],text=True))
book='# 57 Stücke der sieben Gebiete\n\n27 F, 25 E, fünf Zukunftsbilder. Alle Beispiele sind frei erfunden. F/E-Grundwerte nach dem jeweiligen Marktprofil .302, Schmuck und Mantel als Entwürfe. Die Verfügbarkeit ist ein Vorschlag. [Wirkungsregister](06_Effekte.md) · [Kombinationen](04_Wege_und_Builds.md)\n'
for x in data['items']:
    if x['id'] in ['01','28','53']:book+='\n## '+{'01':'F · Erste Spuren','28':'E · Spezialisierung','53':'D bis S · Ausblick'}[x['id']]+'\n'
    p=x.get('profile') or {}
    points=' · '.join(k.upper()+' '+str(p[k]) for k in ['atk','matk','def','mdef'] if p.get(k))
    e=effects.get(x['e'])
    text=(x['e']+' · '+e['name']+'. '+e['text']+' '+e['limit']) if e else 'Ohne zusätzliches Merkmal.'
    book+=f"""
### {x['id']} · {x['name']}

**{x['rank']} · {names['quality'][x['q']]} · {names['types'][x['kind']]} · {names['slots'][x['slot']]} · {points or ('Werte offen' if x['rank'] not in 'FE' else 'Kein Grundbonus')}**
{names['regions'][x['place']][0]} · {x['origin']} · {x['source']}. {x['art']}

{text} *{x['note']}*
"""
(dest/'07_Gegenstaende.md').write_text(book.replace('  \n','\n\n'))
