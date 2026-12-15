"""Optionaler Offline-Smoke-Test. Playwright mit lokalem Chromium."""
from pathlib import Path
from playwright.sync_api import sync_playwright
app=(Path(__file__).resolve().parents[1]/'Kartentisch.html').read_text()
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True)
    page=browser.new_page(viewport={'width':1360,'height':905},offline=True)
    errors=[]
    page.on('pageerror',lambda e:errors.append(str(e)))
    page.on('request',lambda r:errors.append(r.url[:70]) if r.url.startswith('http') else None)
    page.set_content(app)
    def loaded():
        page.wait_for_selector('#map:not(.loading) svg')
        page.wait_for_function('document.querySelector("aside img").naturalWidth === 900')
        assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    loaded()
    page.screenshot(path='/tmp/ash-start.png')
    page.locator('#more').click()
    assert page.locator('#ratio').inner_text()=='133 %'
    vb=page.locator('#map svg').get_attribute('viewBox')
    page.mouse.move(489,365)
    page.mouse.down()
    page.mouse.move(660,500,steps=6)
    page.mouse.up()
    assert vb!=page.locator('#map svg').get_attribute('viewBox')
    page.keyboard.press('Escape')
    page.keyboard.press('l')
    assert page.locator('aside').is_hidden()
    page.locator('#legend').click()
    assert page.locator('aside').is_visible()
    for i,group in enumerate([['stadt_bild','stadt_plan','stadt_frueh','stadt_spaet'],['umland_bild','umland_plan','umland_frueh','umland_spaet'],['riss_kern','riss_teil','stadt_plan']]):
        page.locator('#collections button').nth(i).click()
        loaded()
        for j,key in enumerate(group):
            page.locator('#pages button').nth(j).click()
            loaded()
            assert page.locator('#download').get_attribute('download')==key+'.svg'
            assert page.locator('#map svg').count()==1
            if key=='umland_spaet':
                assert 'Scarp Hold' not in page.locator('#map').text_content()
                assert 'Low Choir' in page.locator('#map').text_content()
    page.set_viewport_size({'width':390,'height':800})
    page.goto('about:blank')
    page.set_content(app)
    loaded()
    assert page.locator('aside').is_hidden()
    page.locator('#more').click()
    page.locator('#legend').click()
    assert page.locator('aside').is_visible()
    page.screenshot(path='/tmp/ash-schmal.png')
    assert not errors,errors
    print('Kartentisch OK · 11 Ansichten · Zoom, Verschieben, Legende, 390 px, offline')
    browser.close()
