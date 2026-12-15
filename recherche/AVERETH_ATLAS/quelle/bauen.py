"""Bündelt die lokale Forschungsansicht als einzelne HTML-Datei."""
from pathlib import Path
import sys
HERE=Path(__file__).resolve().parent
def read(n):return (HERE/n).read_text().strip()
def bundle(data):
    src=read('rahmen.html').replace('__STYLE__',read('atlas.css'))
    js='\n'.join(read(n+'.js') for n in ('zeichen','probe','zeichnung','pult'))
    src=src.replace('__JS__',js).replace('__DATA__',data)
    (HERE.parent/'Kartentisch.html').write_text(src+'\n')
    print(len(src.encode()),'Byte')
if __name__=='__main__':
    if len(sys.argv)>1:bundle(Path(sys.argv[1]).read_text())
    else:
        import binden as b
        b.build()
        b.check()
        bundle(b.markup())
