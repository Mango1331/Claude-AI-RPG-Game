"""Lokale Sichtprüfung. Lädt die fertige Datei aus dem Arbeitsspeicher, ohne Netz oder ST."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import sys, time
start=time.monotonic()
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium')
    p=browser.new_page(viewport={'width':1360,'height':920},offline=True)
    p.set_default_timeout(3000)
    errors=[]
    p.on('pageerror',lambda e: errors.append(str(e)))
    p.on('request',lambda r: errors.append(r.url[:100]) if r.url.startswith('http') else None)
    def mount(file):
        p.set_content(Path(file).read_text())
        p.evaluate("document.fonts.ready")
    def nav(page):
        p.locator('nav a[href="#'+page+'"]').click()
        p.wait_for_selector('nav [aria-current][href="#'+page+'"]')
    def act(key):
        p.locator('[data-a="'+key+'"]').first.click()
    def change(key,value):
        p.locator('[data-k="'+key+'"]').select_option(str(value))
    def count(query):
        return p.locator(query).count()
    def has(txt,selector='main'):
        assert txt in p.locator(selector).inner_text(),(txt,p.locator(selector).inner_text()[:620])
    mount(sys.argv[1])
    nav('kammer')
    assert count('.card')==57 and p.locator('[data-k=q]').input_value()==''
    change('q','0')
    assert count('.card')==1
    act('clear')
    change('rank','E')
    assert count('.card')==25
    change('group','offhand')
    assert count('.card')==2
    act('clear')
    p.fill('#query','Tauglas')
    assert count('.card')==1
    act('show:07')
    has('Gelehrtennaht','dialog')
    act('try:07')
    p.wait_for_selector('.metrics')
    has('Arcane Bolt 10 → 10')
    for n in range(1,11):
        change('build',n)
        assert count('.mirror svg')==2
    change('build',6)
    has('MATK')
    p.locator('[data-k=hp]').press('ArrowRight')
    has('BEDINGUNG FEHLT')
    change('build',0)
    has('20 → 20')
    act('contact')
    has('18 → 20')
    act('contact')
    change('cap','9')
    has('19 → 20')
    change('cap','10')
    has('18 → 20')
    act('undo')
    has('18 → 18')
    change('slot-weapon','03')
    has('18 → 22')
    act('save')
    has('22 → 22')
    assert p.evaluate("""()=>items.filter(x=>'FE'.includes(x.rank)).every(x=>{
      const plan={[x.slot]:x.id};return figure(plan,'').includes('<svg')&&total(plan).t.atk>=0})""")
    nav('wege')
    for i,name in enumerate(['Silt','Nachtfähre','Flutwacht']):
        act('path:'+str(i))
        act('reveal')
        has(name,'.story .card')
        act('again')
    nav('probe')
    for i in [3,0,1,2]:act('model:'+str(i))
    act('test:07')
    for _ in range(5):act('cast:0')
    has('5 von 5')
    has('4 von 5')
    act('resetCast')
    change('supply',165)
    act('craft:1')
    for _ in range(11):act('cast:1')
    has('10 von 11')
    has('11 von 11')
    act('backCast')
    has('10 von 10')
    nav('effekte')
    assert count('.grid .box')==60
    change('tier','A')
    assert count('.grid .box')==16
    nav('buch')
    for i in range(5):
        act('chapter:'+str(i))
        assert count('article h1')==1
        if i==1:assert count('article a')>=18
    for w in [1360,960,600]:
        p.set_viewport_size({'width':w,'height':900})
        for page in ['start','atelier','wege','probe','kammer','effekte','buch']:
            nav(page)
            assert p.evaluate('document.documentElement.scrollWidth<=innerWidth'),(page,w)
    for n,sel in [('Anprobe','.mirror'),('Rangprobe','.table'),('Ueberfahrt','.story')]:
        p.goto('about:blank')
        mount(Path(__file__).parent/(n+'.html'))
        p.wait_for_selector(sel)
    assert not errors,errors[:5]
    print(browser.version,'OK · Offline · 57 Karten, 11 Pläne, 3 Wege, 4 Modelle, MP, HP, Grenzen, Kapitel, 3 Breiten, 3 Einstiege',round(time.monotonic()-start,1),'s')
    browser.close()
