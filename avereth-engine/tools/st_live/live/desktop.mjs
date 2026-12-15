// A disposable default profile, never an import from the user's SillyTavern.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { assertSandbox, acquireLock, ST_COMMIT, ST_VERSION, PORTS } from '../sandbox.mjs';
import { ENGINE } from './lib.mjs';
import { loadPlaywright, launchBrowser, Driver } from './driver.mjs';
import { startServer, freePort } from './server.mjs';
import { createInstance, writeConfig, seedProfile, removeInstance } from './profile.mjs';
import { PRESET_TO_SETTINGS } from './import_profile.mjs';
import { STUB_KEY, pairedOpening } from './run_live.mjs';
import { loadContentPack } from '../../../src/content.js';

export const preset = path.join(ENGINE,'presets','Avereth Narrator V4.json');

function profile(url) {
    const text = fs.readFileSync(preset,'utf8');
    return {
        username: 'Alaric', preset: {name:'Avereth Narrator V4', text},
        generation: Object.fromEntries(Object.entries(JSON.parse(text)).map(([k,v])=>[PRESET_TO_SETTINGS[k] || k,v])),
        connection: {chat_completion_source:'custom', custom_url:url, custom_model:'stub-model',
            custom_include_headers:'', custom_include_body:'', reverse_proxy:'', bypass_status_check:false},
        engineSettings: {enabled:true, runtime:'v4', planner:true, hud:'closed', historyTurns:4},
    };
}

export async function desktop(url, campaign, play, fixture) {
    if (!/^http:\/\/127\.0\.0\.1:\d+\/[a-f0-9-]+\/v1$/.test(url)) throw Error('local gateway required');
    const {st,root} = assertSandbox(process.env.AVERETH_ST_DIR);
    const git = (...args) => execFileSync('git',args,{cwd:st, encoding:'utf8'}).trim();
    if (git('rev-parse','HEAD') !== ST_COMMIT || git('status','--porcelain','--untracked-files=no'))
        throw Error('expected clean sandbox ST ' + ST_VERSION);
    const unlock = acquireLock(root);
    let inst, server, br;
    try {
        inst = createInstance({runId:'campaign', protect:[st]});
        const port = await freePort(PORTS.st);
        writeConfig(inst,port);
        server = await startServer({stDir:st, inst, port, logFile:path.join(inst.root,'server.log'), timedFile:path.join(inst.root,'timed.log')});
        const setup = seedProfile(inst,profile(url),{key:STUB_KEY});
        br = await launchBrowser(loadPlaywright());
        const driver = await Driver.create(br.browser,{turnTimeoutMs:120000});
        const conn = await driver.open(server.url);
        if (!conn.connected || conn.source !== 'custom' || conn.stream) throw Error('unexpected provider connection');
        await driver.openCard(setup.card,{chatName:'Avereth '+campaign.id});
        const content = await loadContentPack(async name=>JSON.parse(fs.readFileSync(path.join(ENGINE,'content',name),'utf8')));
        await driver.installFixture(fixture || pairedOpening(await driver.chat(),content,campaign.seed,campaign.city));
        if ((await driver.identity()).route[2] !== url) throw Error('incorrect sandbox route');
        return await play(driver,br.version);
    } finally {
        await br?.browser.close().catch(()=>{});
        try { await server?.stop(); }
        finally { try { if (inst) removeInstance(inst); } finally { unlock(); } }
    }
}
