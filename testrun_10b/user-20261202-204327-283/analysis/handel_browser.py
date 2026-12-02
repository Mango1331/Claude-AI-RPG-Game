"""Aufruf: python handel_browser.py <Produktordner avereth-engine>. Nur lokaler Modul-/Inhaltstest."""
import http.server
import json
import os
from pathlib import Path
import shutil
import sys
import threading
from playwright.sync_api import sync_playwright
engine=Path(sys.argv[1]).resolve()
chatfile=Path(__file__).resolve().parents[1]/'originals/chat.jsonl'
class Files(http.server.BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path=='/':
            body=b'<!doctype html><meta charset=utf-8><main></main>'; mime='text/html'
        elif self.path=='/fixture':
            body=chatfile.read_bytes();mime='text/plain'
        else:
            p=(engine/self.path.lstrip('/')).resolve()
            if not any(p.is_relative_to(engine/s) for s in ('src','content')) or not p.is_file():
                self.send_error(404);return
            body=p.read_bytes();mime='text/javascript' if p.suffix=='.js' else 'application/json'
        self.send_response(200);self.send_header('Content-Type',mime+'; charset=utf-8');self.end_headers();self.wfile.write(body)
    def log_message(self,*args):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),Files)
threading.Thread(target=server.serve_forever,daemon=True).start()
try:
    with sync_playwright() as pw:
        browser=pw.chromium.launch(executable_path=os.environ.get('CHROMIUM_BIN') or shutil.which('chromium'),args=['--no-sandbox'])
        page=browser.new_page();page.goto('http://127.0.0.1:'+str(server.server_port))
        out=page.evaluate("""async () => {
            const {foldChat}=await import('/src/host.js');
            const {loadContentPack}=await import('/src/content.js');
            const {installTradePanel}=await import('/src/ui_trade.js');
            const content=await loadContentPack(n=>fetch('/content/'+n).then(r=>r.json()));
            const chat=(await (await fetch('/fixture')).text()).trim().split(/\\n/).slice(1).map(l=>JSON.parse(l));
            const state=foldChat(chat,59).state;
            const offer=Object.values(state.offers).find(o=>o.id==='offer.t58.3');
            const panel=document.querySelector('main'), notices=[],submits=[];
            const refresh=installTradePanel(panel,{revision:()=>1,live:()=>state,submit:r=>submits.push(r.selection.kind),draftText:()=>{},notice:r=>notices.push(r)});
            refresh(state,content);const details=panel.querySelector('details');details.open=true;details.ontoggle();
            const party=panel.querySelector('select'),source=panel.querySelectorAll('select')[1];party.value=offer.seller;party.onchange();source.value=offer.id;source.onchange();
            function read(){const buttons=panel.querySelectorAll('button');return {offer:source.value,rows:panel.querySelectorAll('input[data-row]').length,confirm:buttons[0].textContent,disabled:buttons[0].disabled,why:panel.querySelector('output').textContent,ask_enabled:!buttons[1].hidden&&!buttons[1].disabled};}
            const actual=read();panel.querySelectorAll('button')[1].click();
            // Nur ein synthetischer UI-Kontrollarm: Typ einer festen Einzelzeile in der Speicher-Kopie ändern.
            offer.lines[0].service='meal';source.onchange();const row=panel.querySelector('input[data-row]');row.value='1';row.dispatchEvent(new Event('input',{bubbles:true}));
            return {actual,negotiation_callback:submits,synthetic_one_meal_unit:read(),notices};
        }""")
        assert out['actual']['rows']==0 and out['actual']['disabled'] and out['actual']['ask_enabled']
        assert out['negotiation_callback']==['trade.ask'] and not out['synthetic_one_meal_unit']['disabled']
        print(json.dumps({'chromium':browser.version,**out},ensure_ascii=False,indent=2))
        browser.close()
finally:server.shutdown();server.server_close()
