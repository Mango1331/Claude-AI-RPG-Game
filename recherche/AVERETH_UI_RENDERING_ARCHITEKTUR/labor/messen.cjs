// Run in this directory with Playwright available to Node. No SillyTavern, game or network needed.
const { chromium } = require('playwright');
const { readFileSync, writeFileSync } = require('node:fs');
const { cpus } = require('node:os');
const url = 'http://localhost/index.html';
const { resolve } = require('node:path');
const executablePath = process.env.AVERETH_CHROMIUM_EXECUTABLE || '/usr/bin/chromium';
const cpuOnly = process.argv.includes('--cpu');
const args = cpuOnly ? ['--disable-gpu', '--disable-software-rasterizer'] : ['--enable-unsafe-swiftshader', '--use-gl=angle', '--use-angle=swiftshader'];
const round = value => Math.round(value * 100) / 100;
const maybe = path => { try {return readFileSync(path,'utf8').trim();} catch {return null;} };
function summary(values) {
    const ordered = values.toSorted((a,b) => a-b);
    const p = q => round(ordered[Math.ceil(q * ordered.length)-1]);
    return {p50:p(.5), p95:p(.95), max:p(1)};
}
async function processes(cdp) {
    const {processInfo} = await cdp.send('SystemInfo.getProcessInfo');
    const result = {};
    for (const {type,cpuTime,id} of processInfo) {
        const rss = Number(maybe('/proc/'+id+'/status')?.match(/VmRSS:\s+(\d+)/)?.[1]);
        result[id] = {type,cpuTime,rss};
    }
    return result;
}
async function measure(page, cdp, tab, n, zoom) {
    const setup = await page.evaluate(async ({n,zoom}) => {
        const frame = () => new Promise(requestAnimationFrame);
        await frame();
        const t = performance.now();
        probe.select(n);
        if (zoom !== 1) probe.magnify(zoom);
        const mounted = performance.now();
        await frame(); await frame();
        const painted = performance.now();
        let now = painted;
        while (now - painted < 320) {
            probe.sample(now - painted);
            now = await frame();
        }
        return {mountMs:mounted-t,twoFramesMs:painted-t};
    }, {n,zoom});
    const before = await processes(cdp);
    const start = performance.now();
    const sample = await page.evaluate(async () => {
        const frame = () => new Promise(requestAnimationFrame);
        const begin = await frame();
        let now = begin, maxDraws = 0, minDraws = Infinity;
        const deltas = [], js = [];
        do {
            const t = performance.now();
            probe.sample(now - begin);
            js.push(performance.now()-t);
            const {draws} = probe.stats();
            maxDraws = Math.max(draws, maxDraws);
            minDraws = Math.min(draws, minDraws);
            const next = await frame();
            deltas.push(next - now);
            now = next;
        } while (now - begin < 1600);
        return {deltas,js,maxDraws,minDraws,visible:probe.stats().visible,elapsed:now-begin};
    });
    const elapsed = (performance.now() - start) / 1000;
    const after = await processes(cdp);
    const cpu = {}, rss = {};
    for (const [id, info] of Object.entries(after)) {
        const {type, cpuTime} = info;
        cpu[type] = round((cpu[type] ?? 0) + 100 * (cpuTime - (before[id]?.cpuTime ?? 0)) / elapsed);
        if (info.rss) rss[type] = round((rss[type] ?? 0) + info.rss/1024);
    }
    const {metrics} = await tab.send('Performance.getMetrics');
    const stat = Object.fromEntries(metrics.map(m => [m.name,m.value]));
    const {deltas, js, maxDraws, minDraws, visible} = sample;
    return {
        n, zoom, visible, minDraws, maxDraws,
        frames:deltas.length, elapsedMs:round(sample.elapsed), fps:round(1000*deltas.length/sample.elapsed),
        over34:deltas.filter(v => v > 34).length, deltaMs:summary(deltas), jsMs:summary(js),
        mountMs:round(setup.mountMs), twoFramesMs:round(setup.twoFramesMs),
        cpuPctOfOneCore:cpu, rssMiB:rss, heapMiB:round(stat.JSHeapUsedSize/1048576), nodes:stat.Nodes
    };
}
async function run() {
    const browser = await chromium.launch({executablePath, args});
    try {
        const cdp = await browser.newBrowserCDPSession();
        const {gpu} = await cdp.send('SystemInfo.getInfo');
        const result = {
            date:new Date().toISOString(), chromium:browser.version(), playwright:require('playwright/package.json').version,
            node:process.version, executablePath, args,
            renderer:gpu.auxAttributes.glRenderer, features:gpu.featureStatus, cpu:cpus()[0].model,
            quota:maybe('/sys/fs/cgroup/cpu.max'), memory:maybe('/sys/fs/cgroup/memory.max'), runs:[]
        };
        const target = process.argv.slice(2).find(arg => !arg.startsWith('-')) || (cpuOnly ? 'cpu.json' : 'messwerte.json');
        const drivers = cpuOnly ? ['canvas','svg','lod'] : ['canvas','gl','svg','pixi','lod'];
        for (let pass = 1; pass <= (cpuOnly ? 1 : 2); pass++) {
            for (const driver of (pass === 1 ? drivers : drivers.toReversed())) {
                const page = await browser.newPage({viewport:{width:1120,height:840},deviceScaleFactor:1});
                await page.route('**/*', route => {
                    const path = new URL(route.request().url()).pathname.slice(1);
                    const allow = ['index.html','figuren.js','labor.js','renderer.js','wiese.webp','.local/package/dist/pixi.min.js'];
                    return allow.includes(path) ? route.fulfill({path:resolve(path)}) : route.abort();
                });
                const tab = await page.context().newCDPSession(page);
                await tab.send('Performance.enable');
                let error;
                page.on('pageerror', e => error = e);
                page.on('console', m => { if (m.type() === 'error') error = Error(m.text()); });
                await page.goto(url + '?probe&n=2&driver=' + driver);
                const readyMs = await page.evaluate(async () => {
                    await probe.ready;
                    await new Promise(requestAnimationFrame); await new Promise(requestAnimationFrame);
                    return performance.now();
                });
                const run = {driver, pass, readyMs:round(readyMs), scenes:[]};
                result.runs.push(run);
                for (const [n, zoom] of [[2,1],[10,1],[30,1],[100,1],[300,1],[600,1],[600,2]]) {
                    const scene = await measure(page, cdp, tab, n, zoom);
                    if (error) throw error;
                    run.scenes.push(scene);
                    console.log(pass, driver, n, zoom, scene.fps, scene.deltaMs.p95, scene.jsMs.p95, scene.maxDraws);
                    writeFileSync(target, JSON.stringify(result,null,2) + '\n');
                }
                await page.close();
            }
        }
    } finally { await browser.close(); }
}
run().catch(e => { console.error(e); process.exitCode = 1; });
