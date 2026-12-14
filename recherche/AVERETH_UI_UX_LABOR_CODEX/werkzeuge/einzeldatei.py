"""Bündelt die drei Seiten des Labors für den Start ohne Server."""
import base64, json, re, sys
from pathlib import Path
src=Path(__file__).resolve().parents[1]/'prototypen'
def uri(name,typ):
    data=(src/name).read_bytes()
    if name=='js/erstellung.js':
        # Der Wechsel in die Gilde entsteht erst beim Erstellen des Charakters.
        data=data.replace(b'href="spielflaeche.html?',b'href="?seite=spielflaeche&amp;')
    return 'data:'+typ+';base64,'+base64.b64encode(data).decode('ascii')
def resource(name):
    if name.startswith('css/'):
        css=(src/name).read_text().replace('../kulissen.png',uri('kulissen.png','image/png'))
        css=re.sub(r'\.\./(fonts/[\w.-]+\.woff2)',lambda m:uri(m[1],'font/woff2'),css)
        return '<style>'+css+'</style>'
    return '<script src="'+uri(name,'text/javascript')+'"></script>'
files={}
for name in ['index','spielflaeche','charaktererstellung']:
    html=(src/(name+'.html')).read_text()
    html=re.sub(r'href="(index|spielflaeche|charaktererstellung)\.html(\?)?',lambda m:'href="?seite='+m[1]+('&amp;' if m[2] else ''),html)
    def slot(m):
        key=m[1] or m[2]
        if key not in files: files[key]=resource(key)
        return '@@'+key+'@@'
    files[name]=re.sub(r'<link rel="stylesheet" href="(css/[^"]+)">|<script src="([^"]+)"></script>',slot,html)
licenses='\n'.join(f.read_text() for f in sorted((src/'fonts').glob('LICENSE*')))
packed=json.dumps(files,ensure_ascii=False).replace('<','\\u003c')
Path(sys.argv[1]).write_text('''<!doctype html><meta charset="utf-8"><!--
'''+licenses+'''
--><script>
const files='''+packed+''';
const page=new URLSearchParams(location.search).get('seite') || (location.search.includes('szene=')?'spielflaeche':'index');
const html=files[['spielflaeche','charaktererstellung'].includes(page)?page:'index'];
document.write(html.replace(/@@([^@]+)@@/g,(_,name)=>files[name]));
</script>''')
