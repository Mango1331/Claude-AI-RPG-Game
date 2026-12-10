// Naturtest 10.12.2026, kostenlose Fehlerinjektion: OpenRouter-förmiger Endpunkt vor dem Stub-Provider des Runners.
// Beendet die N-te Extractoranfrage mitten in der Verbindung (socket.destroy, wie der reale Fall P1-D-31007 "terminated")
// und reicht alles andere an den Stub weiter. Kein Netz, keine Kosten.
// Usage: node fault-proxy.mjs <engine root> <port> [n=1]
import http from 'node:http';
import path from 'node:path';
const [engine, port, nth = '1'] = process.argv.slice(2);
const { startStub } = await import(path.join(engine, 'tools/st_live/live/stub_provider.mjs'));
const stub = await startStub({ delayMs: 20 });
const target = new URL(stub.url);
let extracts = 0;
const log = (x) => console.log(JSON.stringify({ at: new Date().toISOString(), ...x }));
http.createServer(async (req, res) => {
    if (req.method === 'GET' && /\/models\/?$/.test(req.url)) {
        res.writeHead(200, { 'content-type': 'application/json' });
        res.end(JSON.stringify({ object: 'list', data: [{ id: 'z-ai/glm-5.3-flash', object: 'model' }, { id: 'stub-model', object: 'model' }] }));
        return;
    }
    let body = '';
    for await (const c of req) body += c;
    if (/You read one reply of a text RPG narrator/.test(body) && ++extracts === Number(nth)) {
        log({ fault: 'terminated', extract: extracts });
        req.socket.destroy();
        return;
    }
    const f = http.request({ host: target.hostname, port: target.port, path: '/v1/chat/completions', method: 'POST', headers: { 'content-type': 'application/json' } }, (r) => {
        res.writeHead(r.statusCode, r.headers); r.pipe(res);
    });
    f.on('error', (e) => { res.writeHead(502); res.end(String(e.message)); });
    f.end(body);
}).listen(Number(port), '127.0.0.1', () => log({ listening: Number(port), stub: stub.url }));
