"""Offline component test. Run in avereth-engine after probe.mjs."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import json,sys,html
views=json.loads(Path(sys.argv[1]).read_text())
rows=[]
for row in views:
    cast=''.join('<div>'+html.escape(label)+eye+'</div>' for label,eye in row['cast'])
    rows.append('<section><b>'+row['name']+'</b><div class="roster">'+cast+'</div><div class="av-turncard av-ui" role="note">'+row['card']+'</div></section>')
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True,args=['--disable-background-networking'])
    page=browser.new_page(viewport={'width':454,'height':630},offline=True)
    page.route('http*://**',lambda route:route.abort())
    import base64,re
    frame=Path("src/ui/stage/frame.css").read_text()
    frame=re.sub(r"url\('\./fonts/(.*?)[']\)",lambda m:"url(data:font/woff2;base64,"+base64.b64encode((Path("src/ui/stage/fonts")/m.group(1)).read_bytes()).decode()+")",frame)
    core="\n".join(line for line in Path('style.css').read_text().splitlines() if not line.startswith('@import'))
    page.set_content('<!DOCTYPE html><meta charset="utf-8"><style>'+frame+core+'</style><style>body{margin:0;background:#071219}#avs-stage{position:static;padding:18px}b{color:#f1d09a}.roster{display:flex;justify-content:space-evenly;text-align:center;padding:13px 0;gap:15px}.roster>div{flex:1}section{margin-bottom:20px}#chat .av-turncard{margin-right:0}</style><body class="avs-active"><main id="avs-stage"><article id="chat" style="position:static!important;overflow:visible!important;background:transparent!important;border:0!important">'+''.join(rows)+'</article></main>')
    page.evaluate('() => document.fonts.ready')
    print('Chromium',browser.version)
    for width in [345,454]:
        page.set_viewport_size({'width':width,'height':680})
        print(width,page.locator('.av-chip').all_text_contents())
        assert page.locator('.av-chip-good').filter(has_text='Nine Keys').is_visible()
        assert page.locator('.av-chip-bad').filter(has_text='Boss Plumb').is_visible()
        assert page.locator('[data-awareness=aware]').count()==1
        assert page.locator('[data-awareness=suspicious]').count()==2
        assert page.locator('[data-awareness=unaware]').count()==1
        assert page.locator('article').evaluate('(e)=>e.scrollWidth<=e.clientWidth')
        assert page.locator('.av-chip').evaluate_all('xs=>xs.every(e=>e.scrollWidth<=e.clientWidth)')
    page.locator('main').screenshot(path=str(Path(__file__).with_name('komponenten.png')))
    browser.close()
