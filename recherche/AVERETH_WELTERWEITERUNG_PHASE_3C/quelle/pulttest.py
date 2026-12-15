"""Bedienprobe in einem leeren, netzlosen Browserfenster."""
from pathlib import Path
from playwright.sync_api import sync_playwright
app=(Path(__file__).resolve().parents[1]/'Kartentisch.html').read_text()
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True)
    p=browser.new_page(viewport={'width':1360,'height':905},offline=True)
    p.set_default_timeout(10000)
    errors=[]
    p.on('pageerror',lambda e:errors.append(str(e)))
    p.on('request',lambda r:errors.append(r.url[:70]) if r.url.startswith('http') else None)
    p.set_content(app)
    q=p.locator
    def loaded():
        p.wait_for_selector('#map:not(.loading) svg')
        p.wait_for_function('document.querySelector("aside img").naturalWidth === 900')
        assert p.evaluate('document.documentElement.scrollWidth <= innerWidth')
        assert q('#map svg').count()==1
    loaded()
    assert q('#field option').count()>30
    q('[data-mark="01b"]').evaluate("e=>e.scrollIntoView()")
    xy=q('[data-mark="01b"]').bounding_box()
    p.mouse.click(xy['x']+xy['width']/2,xy['y']+xy['height']/2)
    assert q('#field').input_value()=='01b'
    q('#detail').click()
    assert p.evaluate('scale>1')
    q('#pages button').nth(1).click()
    loaded()
    assert q('#field').input_value()=='01b' and q('#stripes').is_visible()
    q('#pages button').nth(2).click()
    loaded()
    assert not q('#tint').count() and not q('#degrees').count()
    assert q('#download').is_hidden() and 'zweiter Hand' in q('#stats').inner_text()
    q('#forward').click()
    assert 'Keine Auskunft' in q('#stats').inner_text()
    q('#shelf').select_option('Letterhaven')
    loaded()
    q('#ledger').click()
    assert 'The Dry Post' in q('#directory').inner_text()
    q('#directory form button').click()
    q('#plan').click()
    loaded()
    q('#stats button').filter(has_text='Letterhaven').click()
    loaded()
    assert q('#shelf').input_value()=='Letterhaven'
    q('#more').click()
    assert q('#ratio').inner_text()=='133 %'
    vb=q('#map svg').get_attribute('viewBox')
    p.mouse.move(489,365)
    p.mouse.down()
    p.mouse.move(660,500,steps=6)
    p.mouse.up()
    assert vb!=q('#map svg').get_attribute('viewBox')
    p.keyboard.press('Escape')
    p.keyboard.press('l')
    assert q('aside').is_hidden()
    q('#legend').click()
    ids=set();wide=[]
    for group,book in p.evaluate('Object.entries(books)'):
        print(group,flush=True)
        p.evaluate("name=>{group=shelf.value=name;index=0;return show(true)}",group)
        loaded()
        if q('#story').is_visible():
            q('#story').click()
            assert q('#tale h2').inner_text()==group
            q('#tale button').click()
        for j,(key,label,note) in enumerate(book):
            if j:p.evaluate("j=>{index=j;return show(false)}",j)
            loaded()
            assert q('#download').get_attribute('download')==key+'.svg'
            assert q('#note').text_content()==note,(key,note,q('#note').text_content())
            ids.add(key)
            if key.startswith("wild-"):
                assert p.evaluate('Object.keys(area).length===field.options.length')
                assert q('#stripes').is_visible()==(j==1)
            elif p.evaluate('!!towns[group]') and j==0:
                assert q('#ledger').is_visible()
                assert p.evaluate('Object.values(zones["wild-"+towns[group].land]).some(p=>p.bezug.includes(group))')
            assert q('#travel').is_visible()==(key in ('heimkehr','feldbuch'))
            for txt in p.evaluate("""[...svg.querySelectorAll('text')].filter(e=>{
                const b=e.getBBox()
                return b.x>=1500 && b.x+b.width>1998
            }).map(t=>t.textContent)"""):wide.append((key,txt))
            if key in ('stadt_frueh','stadt_spaet','heimkehr','riss_kern','feldbuch'):
                assert q('#ledger').is_hidden() and q('#plan').is_hidden()
            if key=='heimkehr':
                assert q('[data-star]:visible').count()==0 and 'Hollow Pier' not in q('#map').text_content()
                q('#mem').click()
                assert q('[data-star]:visible').count()==3
                q('[data-star="5"]').click()
                assert 'Gefährtin' in q('#memory').inner_text() and not q('#draft').input_value()
                q('[data-target="D"]').click()
                assert 'Rain House' in q('#draft').input_value()
                q('#draft').fill('Ich bleibe doch lieber hier.')
                p.keyboard.press('l')
                assert q('aside').is_visible()
                q('#cancel').click()
                assert not q('#draft').input_value()
            if key=='feldbuch':
                assert q('#mem').is_hidden()
                assert not any(t in q('#map').text_content() for t in ('Wölfe','Rotwild','Scarp Hold'))
                q('#dest').select_option('A')
                assert 'Thread Camp' in q('#draft').input_value()
    assert len(ids)==134
    q('#shelf').select_option('Ashbridge')
    loaded()
    q('#pages button').last.click()
    loaded()
    q('#dest').select_option('F')
    assert 'Hof der Färberin' in q('#draft').input_value()
    q('#next').click()
    loaded()
    assert q('#travel').is_hidden() and q('#draft').input_value()==''
    print('Browserfehler, Netzanfragen, mögliche Überbreite',errors,wide)
    assert not errors and not wide
    print(len(ids),'Karten · Auswahl, Legende, Zoom, Verschieben, Geschichten, Erinnerungen, Textprobe am Desktop OK')
    browser.close()
