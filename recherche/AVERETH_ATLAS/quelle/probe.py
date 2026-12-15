"""Abnahmeprobe mit einem aktuellen Offline-Chromium. Auf Wunsch auch Bildschirmbilder."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import sys
ROOT=Path(__file__).resolve().parents[1]
def main():
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path='/usr/bin/chromium',headless=True)
        p=browser.new_page(viewport=dict(width=1500,height=940),offline=True)
        errors=[]
        p.on('pageerror',lambda e:errors.append(str(e)))
        p.on('request',lambda r:errors.append(r.url[:70]) if r.url.startswith('http') else None)
        p.set_default_timeout(20000)
        p.set_content((ROOT/'Kartentisch.html').read_text())
        q=p.locator
        js=p.evaluate
        def ready(key):
            p.wait_for_function("key=>board.dataset.ready===key&&!board.classList.contains('busy')",arg=key)
            assert q('#drawing').count()==1 and q('#map path').count()>5
            assert js("document.documentElement.scrollWidth<=innerWidth && document.documentElement.scrollHeight<=innerHeight")
            assert not errors,errors
            print(key,flush=True)
        def pic(key):
            if '--bilder' in sys.argv:
                p.mouse.move(1,1)
                p.screenshot(path=str(ROOT/'bilder'/(key+'.jpg')),quality=91)
        def tap(id,key):
            # Klick auf die Zeichnung oder ihr Schild, ohne Ortsliste.
            b=q('#labels [data-id="'+id+'"]')
            if b.count():
                word=b.locator('.word')
                (word if word.count() else b).click()
            else:
                x,y=js("id=>pixel(db[id].p)",id)
                box=q('#board').bounding_box()
                p.mouse.click(box['x']+1+x,box['y']+1+y)
            ready(key)
        ash='town.stadt_bild'
        old=ash+'.2'
        ready('world')
        if '--alle' in sys.argv:
            # Gleiche DOM-Pfade für alle Blätter, Rasterung beim Durchlauf auslassen.
            p.add_style_tag(content='#map{visibility:hidden}')
            print(js("""async()=>{
              const ok=(v,n)=>{if(!v)throw Error(n)}
              let count=0,sheets=new Set()
              const pages=Object.keys(db).filter(isMap)
              ok(pages.length===737,'Kartenzahl '+pages.length)
              for(const trial of ['early','market','hunt','late','author']){
                profile=trial;sample=samples[trial];tracking=quests()[0]||null
                for(const goal of [sample.at,...quests().map(q=>jobs[q].target)]){
                  for(const parent of chain(goal).filter(isMap)){
                    const result=project(goal,parent)
                    ok(result&&(result===parent||targets(parent).includes(result)),goal+' / '+parent)
                  }
                }
              }
              for(const k of pages.sort((a,b)=>baseKey(a).localeCompare(baseKey(b)))){
                await change(k)
                ok(board.dataset.ready===k,k)
                ok(map.querySelectorAll('.hit').length===targets(k).filter(i=>db[i].d).length,'Gebiete '+k)
                ok(el('book').querySelectorAll('button.row').length===targets(k).length,'Register '+k)
                ok(!map.querySelector('parsererror')&&map.querySelector('#drawing').innerHTML.length>1000,'Leeres Bild '+k)
                ok(document.documentElement.scrollWidth<=innerWidth,k)
                sheets.add(cached);count++
                if(['world','realm'].includes(db[k].t)){
                  mode='pol';await paint(false);sheets.add(cached);mode='geo'
                }
              }
              ok(sheets.size===123,'Zeichnungen')
              return [count,sheets.size]
            }"""))
            assert not errors,errors
            browser.close()
            return
        assert q('.hit').count()==7 and q('.tag .player').count()==1
        assert q('.tag .quest').inner_text()=='5'
        pic('kontinent')
        q('[data-mode=pol]').click()
        p.wait_for_function("cached==='world-pol'")
        q('[data-mode=geo]').click()
        p.wait_for_function("cached==='world-geo'")
        tap('dusk','dusk')
        assert q('.hit').count()==13 and q('#roadLine').count()==1
        assert 'Mossback Rise' not in q('#book').inner_text()
        assert q('.tag .player').count()==1
        pic('duskreach')
        q('#save').select_option('early')
        assert q('#roadLine').count()==0 and q('.tag .quest').count()>=1
        q('#save').select_option('market')
        q('#filter').click()
        q('[data-flag=goals]').uncheck()
        assert not q('.tag .quest').count() and not q('#roadLine').count()
        q('[data-flag=goals]').check()
        q('#filter').click()
        tap(ash,ash)
        assert q('.hit').count()==7 and 'Bell Market' not in q('#book').inner_text()
        assert q('.tag .player').count()==1
        pic('stadt')
        tap(old,old)
        tap('stand',old)
        assert 'am Osttor' in q('.detail').inner_text()
        assert q('.tag[data-id=stand] .player').count()==1
        pic('markt')
        q('#dismiss').click()
        sign=q('#labels [data-id="memory.A"]')
        xy=sign.get_attribute('style')
        q('[data-sample=early]').click()
        assert sign.count()==0 and 'Moth & Needle' not in q('#book').inner_text()
        q('[data-sample=market]').click()
        assert xy==sign.get_attribute('style')
        q('#filter').click()
        q('[data-flag=finds]').uncheck()
        q('[data-flag=goals]').uncheck()
        assert not sign.count() and q('.tag .player').count()==1
        q('[data-flag=goals]').check()
        q('[data-flag=finds]').check()
        q('[data-flag=services]').uncheck()
        assert not q('#labels [data-id="'+ash+'.at4"]').count()
        q('[data-flag=services]').check()
        q('#filter').click()
        q('#crumbs [data-id=dusk]').click()
        ready('dusk')
        tap('dusk-04','dusk-04')
        assert q('.hit').count()==4
        assert q('#labels [data-id="dusk.mossback-warrens"]').count()==1
        assert 'Scarp Hold' not in q('#book').inner_text()
        q('[data-mode=risk]').click()
        assert 'unbekannt' in q('#book').inner_text()
        pic('gefahren')
        q('[data-mode=geo]').click()
        tap('dusk-04d','dusk-04d')
        assert q('#labels [data-id="dusk.quarry-hills"]').count()==1
        assert not q('#labels [data-id="dusk.low-choir"]').count()
        pic('jagd')
        q('#quests').click()
        q('[data-toggle=den]').click()
        assert js("tracking==='den'")
        q('#book [data-track=road]').click()
        ready('dusk')
        assert q('#roadLine').count() and q('#labels [data-id="town.blackgate"] .tracked').count()
        q('#locate').click()
        ready(old)
        q('#save').select_option('hunt')
        q('#locate').click()
        ready('dusk-04b')
        assert q('#labels [data-id="dusk.thread-camp"] .player').count()
        q('#save').select_option('late')
        assert js("quests().join(',')==='talk'")
        q('#locate').click()
        ready(ash+'.1')
        q('#crumbs [data-id=world]').click()
        ready('world')
        tap('vale','vale')
        tap('town.pippin','town.pippin')
        assert q('.hit').count()==0 and q('#book .row').count()==4
        pic('dorf')
        q('#plus').click()
        vb=q('#map').get_attribute('viewBox')
        p.mouse.move(457,370)
        p.mouse.down()
        p.mouse.move(550,439,steps=4)
        p.mouse.up()
        p.wait_for_function('v=>map.getAttribute("viewBox")!==v',arg=vb)
        p.keyboard.press('0')
        assert js('z===1')
        p.keyboard.press('l')
        assert q('aside').is_hidden()
        p.keyboard.press('l')
        p.keyboard.press('Escape')
        ready('vale')
        q('#save').select_option('author')
        assert not q('.tag .quest').count()
        q('#back').click();ready('world')
        p.set_viewport_size(dict(width=1280,height=720))
        q('#locate').click();ready(old)
        assert not errors,errors
        print('Desktop-Pfade, Stände, Quests, Wissen, Filter, Standort, Zoom und Rückkehr OK')
        browser.close()
if __name__=='__main__':main()
