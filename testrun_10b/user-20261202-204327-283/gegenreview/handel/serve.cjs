// Counter-review helper: the same isolated local test host as GPT's handel_browser.py (empty <main>, /fixture = chat,
// /src and /content from the product folder), ported to Node because only Node Playwright is installed here.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');

function serve(engine, chatfile) {
    engine = path.resolve(engine);
    const server = http.createServer((req, res) => {
        let body, mime;
        const url = req.url.split('?')[0];
        if (url === '/') { body = Buffer.from('<!doctype html><meta charset=utf-8><main></main>'); mime = 'text/html'; }
        else if (url === '/fixture') { body = fs.readFileSync(chatfile); mime = 'text/plain'; }
        else {
            const p = path.resolve(engine, '.' + decodeURIComponent(url));
            const ok = ['src', 'content'].some(s => p.startsWith(path.join(engine, s) + path.sep)) && fs.existsSync(p) && fs.statSync(p).isFile();
            if (!ok) { res.writeHead(404); res.end(); return; }
            body = fs.readFileSync(p); mime = p.endsWith('.js') ? 'text/javascript' : 'application/json';
        }
        res.writeHead(200, { 'Content-Type': mime + '; charset=utf-8' }); res.end(body);
    });
    return new Promise(r => server.listen(0, '127.0.0.1', () => r(server)));
}
module.exports = { serve };
