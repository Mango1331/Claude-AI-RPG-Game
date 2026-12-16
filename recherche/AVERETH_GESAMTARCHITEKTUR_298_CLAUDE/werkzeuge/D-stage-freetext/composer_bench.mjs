// Measures composer.refresh() in Chromium on archived chats: projection reads per refresh and wall time.
import fs from 'node:fs'; import path from 'node:path'; import { gunzipSync } from 'node:zlib';
const E='/home/user/a0/avereth-engine';
const { loadPlaywright, chromiumPath } = await import(E+'/tools/st_live/live/driver.mjs');
const pw=loadPlaywright(); const browser=await pw.chromium.launch({executablePath:chromiumPath(pw.chromium)});
const PAGE=`<!DOCTYPE html><html><body><div id="chat"></div><form id="send_form"><textarea id="send_textarea"></textarea>
<div id="send_but" role="button">send</div></form><script type="module">
import { installActionComposer } from '/src/action_composer.js';
import { loadContentPack } from '/src/content.js';
import { createProjection } from '/src/ui/projection.js';
window.__install = async (chat) => {
  const content = await loadContentPack((name) => fetch('/content/' + name).then((r) => r.json()));
  const ctx = { chat, chatMetadata: {}, characters: [{ avatar: 'a.png', name: 'A' }], characterId: 0, groupId: null,
    getCurrentChatId: () => 'bench', eventTypes: { GENERATION_ENDED: 'ge', GENERATION_STARTED: 'gs', GENERATION_AFTER_COMMANDS: 'ga', MESSAGE_SENT: 'ms' }, eventSource: { on() {} }, saveSettingsDebounced(){} };
  const projection = createProjection();
  window.__reads=0;
  const state=()=>{window.__reads++;return projection.current(ctx.chat).state;};
  window.__composer = installActionComposer({ context: () => ctx, state, revision:()=>projection.revision(ctx.chat), content: () => content, enabled: () => true,
    settings: () => ({ enabled: true }), blocked: () => null, save: async () => {}, retry: () => {}, status: () => '' });
  window.__composer.refresh();
  return true;
};
window.__bench = (n) => { const t=[]; let reads=0; for(let i=0;i<n;i++){ window.__reads=0; const t0=performance.now(); window.__composer.refresh(); t.push(performance.now()-t0); reads=window.__reads; } t.sort((a,b)=>a-b); return {median:t[Math.floor(n/2)], p90:t[Math.floor(n*0.9)], readsPerRefresh:reads}; };
window.__ready=true;
</script></body></html>`;
const read=(f)=>{let b=fs.readFileSync(f);if(f.endsWith('.gz'))b=gunzipSync(b);const j=JSON.parse(b.toString());return Array.isArray(j)?j:j.chat;};
for (const f of ['user30_288.json.gz','user29_287.json.gz','user20_270.json.gz']) {
  const page=await browser.newPage(); const errors=[]; page.on('pageerror',e=>errors.push(String(e.message||e)));
  await page.route('http://avereth.test/**', (route) => { const rel=decodeURIComponent(new URL(route.request().url()).pathname);
    if (rel==='/page.html') return route.fulfill({status:200,contentType:'text/html',body:PAGE});
    const file=path.join(E,rel); if(!file.startsWith(E)||!fs.existsSync(file)) return route.fulfill({status:404,body:''});
    return route.fulfill({status:200,contentType:file.endsWith('.json')?'application/json':'text/javascript',body:fs.readFileSync(file)}); });
  await page.goto('http://avereth.test/page.html'); await page.waitForFunction(()=>window.__ready===true);
  const chat=read(E+'/tests/v4/fixtures/'+f);
  await page.evaluate(c=>window.__install(c),chat);
  const r=await page.evaluate(()=>window.__bench(41));
  console.log(JSON.stringify({f,msgs:chat.length,...r,errors:errors.slice(0,2)}));
  await page.close();
}
await browser.close();
