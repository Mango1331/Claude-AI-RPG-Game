// Exakt gepinnte Quellen in ein neues temporäres Verzeichnis exportieren.
// Nur das Testprogramm wird dort ergänzt. Keine Änderung des Produkt-Checkouts.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {execFileSync} from 'node:child_process';
import {fileURLToPath,pathToFileURL} from 'node:url';
import assert from 'node:assert/strict';
const here=path.dirname(fileURLToPath(import.meta.url));
const root=fs.mkdtempSync(path.join(os.tmpdir(),'av-st-lab-'));
const ref='9bef629d216704946edf94c91f113906797ae87b';
const archive=path.join(root,'ref.tar');
execFileSync('git',['archive','-o',archive,ref],{cwd:path.resolve(here,'../../..')});
execFileSync('tar',['xf',archive,'-C',root]);fs.unlinkSync(archive);
const dir=path.join(root,'avereth-engine/tools/st_live');
const {assertSandbox,sandboxRoot,acquireLock,ST_COMMIT}=await import(pathToFileURL(path.join(dir,'sandbox.mjs')));
const box=assertSandbox(process.env.AVERETH_ST_DIR);
sandboxRoot(box.root);
assert.equal(execFileSync('git',['rev-parse','HEAD'],{cwd:box.st,encoding:'utf8'}).trim(),ST_COMMIT);
assert.equal(box.marker.st_version,'1.19.1');
const release=acquireLock(box.root);
for(const k of Object.keys(process.env))if(/^(OPENROUTER_|FEATHERLESS_|AVERETH_SMOKE_)/.test(k))delete process.env[k];
const body=fs.readFileSync(path.join(dir,'run_c.mjs'),'utf8');
const src=body.slice(0,body.indexOf('    const afterCreation ='))
  .replace('const page = await browser.newPage();',"const page = await browser.newPage();page.on('response',r=>{if(r.status()>=400)console.log(r.status(),new URL(r.url()).pathname)});")
  .replace("text = t ? (n > 1","if(t?.key==='hudH') t.swipe='Another echo rolls through the burrow.'; text = t ? (n > 1")
  .replace('const mock =','let hold=null; const mock =')
  .replace('calls.push(physical);',`calls.push(physical);
    if(hold===purpose)await new Promise(resolve=>{const t=setInterval(()=>{if(!hold||res.destroyed){clearInterval(t);resolve()}},20)});`)
  + `
    await (await import('${pathToFileURL(path.join(here,'probe.mjs'))}')).probe({
      page, calls, idle, out:HERE, hold:p=>{hold=p}, turns:TURNS, hud:actionHudTurns[0], pageErrors,
      media:()=>atmosphereSmoke({page,idle,calls,out:HERE,user:USER,onReload:()=>{driver=new Driver(page,{turnTimeoutMs:60000})}})
    });\n`
  + body.slice(body.indexOf('} catch (error) {\n    const screen'),body.indexOf('// ------------------------',body.indexOf("if (secretsBefore === null) fs.rmSync")));
assert.ok(src.includes('await browser.close()') && src.includes('mock.close('));
const runner=path.join(dir,'frame.mjs');
fs.writeFileSync(runner,src);
try {await import(pathToFileURL(runner));} finally {release();}
