// Nur in einem temporären Export der angegebenen Produktbasis und einer markierten isolierten ST-Installation.
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { pathToFileURL } from 'node:url';
import { variantSource } from './persistenzvariante.mjs';

const [engineArg, campaignArg] = process.argv.slice(2);
const engine = fs.realpathSync(engineArg), campaign = fs.realpathSync(campaignArg);
const src = fs.readFileSync(path.join(engine, 'tools/st_live/run_c.mjs'), 'utf8');
if (createHash('sha256').update(src).digest('hex') !== 'ee0debe40ccc3acefd5da205dbdcfd4f25f95fbd3dd020c614e3ed6369562c9d') throw Error('Andere Host-Vorlage');
const {assertSandbox, acquireLock, PORTS} = await import(pathToFileURL(path.join(engine, 'tools/st_live/sandbox.mjs')));
const {root} = assertSandbox(process.env.AVERETH_ST_DIR);
const release = acquireLock(root);
const dst = path.join(engine, 'tools/st_live', '.perf-gpt-' + process.pid + '.mjs');
try {
    for (const port of Object.values(PORTS)) {
        const { createServer } = await import('node:net');
        const server = createServer();
        await new Promise((ok, fail) => server.once('error', fail).listen(port, '127.0.0.1', ok));
        await new Promise(ok => server.close(ok));
    }
    const harness = src.slice(0, src.indexOf('    const afterCreation ='))
        .replace(/\/\/ PULSE package A \(\.162\):[\s\S]*?(?=const settingsFile)/, '')
        .replace('const page = await browser.newPage();', 'const page = await browser.newPage();\nawait page.route(url => !["127.0.0.1","localhost","[::1]"].includes(url.hostname) && ["http:","https:"].includes(url.protocol),route=>route.abort());');
    const instrumented = harness.replace("const pageErrors = [];", `let probeStage='start';const httpErrors=[];page.on('response', r=>{if(r.status()>=400) httpErrors.push({stage:probeStage,path:new URL(r.url()).pathname,status:r.status()});});const pageErrors=[];`);
    const cleanup = src.slice(src.indexOf('} finally {\n    await browser.close();'), src.indexOf('// ------------------------------------------------------------------------------------------------ checks'));
    const tests = await fs.promises.readFile(new URL('./st_proben.txt', import.meta.url), 'utf8');
    fs.writeFileSync(dst, instrumented + '\n' + tests + '\n' + cleanup, {flag: 'wx'});
    const child = spawnSync(process.execPath,[dst],{stdio:'inherit',env:{...process.env,
        AVERETH_GPT_CAMPAIGN:campaign, AVERETH_GPT_VARIANT:Buffer.from(variantSource(engine)).toString('base64'),
        AVERETH_GPT_CPU:os.cpus()[0].model}});
    if (child.status !== 0) throw Error('Isolierte Hostprobe fehlgeschlagen: '+child.status);
} finally {
    fs.rmSync(dst, {force:true});
    release();
}
