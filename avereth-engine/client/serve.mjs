#!/usr/bin/env node
// Avereth standalone server: the game in a browser tab, without SillyTavern. Zero dependencies (Node >= 20).
//
//   node client/serve.mjs [--port 8417] [--host 127.0.0.1] [--saves <dir>] [--no-open]
//
// It serves the client and the engine sources as static files, keeps the campaign saves as files on this computer
// (one atomic write per settled turn) and relays model calls to an OpenAI-compatible endpoint so the API key never
// reaches the browser:
//
//   GET  /                          -> client/index.html
//   GET  /api/status                -> {llm: {configured, endpoint host, models}, saves: dir}
//   GET  /api/saves                 -> [{id, title, updated, turns, bytes}]
//   GET  /api/saves/<id>            -> the save
//   PUT  /api/saves/<id>            -> write (tmp file + rename: a crash never leaves half a save)
//   DELETE /api/saves/<id>          -> moves the save to <dir>/trash
//   POST /api/llm                   -> relayed to the endpoint with the key added (streaming passes through)
//
// Configuration (first found wins): environment variables, then client/local.config.json (git-ignored):
//   AVERETH_LLM_ENDPOINT  default https://openrouter.ai/api/v1/chat/completions
//   AVERETH_LLM_KEY       or OPENROUTER_API_KEY
//   AVERETH_MODEL_NARRATOR / _PLANNER / _EXTRACTOR / _FORGE / _COMMENT   model ids per role
// Without a key the game runs in offline mode: creation, '#' commands and every GUI action resolve in the engine;
// the story is told by the built-in chronicle instead of a language model.
//
// Security: binds to 127.0.0.1; /api/llm and /api/saves require the custom header X-Avereth-Client, which a foreign web
// page cannot send without a CORS preflight this server never answers; a request whose Host or Origin is a DNS name
// other than localhost is refused (a rebound name would be same-origin otherwise); the key file
// (client/local.config.json), hidden files and saves are never served as static files.
import http from 'node:http';
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Readable } from 'node:stream';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC = ['client', 'src', 'content', 'presets', 'lorebook'];
const PUBLIC_FILES = ['style.css'];
const TYPES = {
    '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8',
    '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8', '.txt': 'text/plain; charset=utf-8',
    '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
    '.woff2': 'font/woff2', '.wav': 'audio/wav', '.ogg': 'audio/ogg', '.mp3': 'audio/mpeg', '.ico': 'image/x-icon',
};
const ROLES = ['narrator', 'planner', 'extractor', 'forge', 'comment'];

function args(argv) {
    const o = { port: 8417, host: '127.0.0.1', saves: null, open: true };
    for (let i = 0; i < argv.length; i++) {
        const a = argv[i];
        if (a === '--port') o.port = Number(argv[++i]);
        else if (a === '--host') o.host = argv[++i];
        else if (a === '--saves') o.saves = argv[++i];
        else if (a === '--no-open') o.open = false;
    }
    return o;
}

export function readConfig(env = process.env, root = ROOT) {
    let file = {};
    try { file = JSON.parse(fs.readFileSync(path.join(root, 'client', 'local.config.json'), 'utf8')); } catch { /* optional */ }
    const models = {};
    for (const r of ROLES) {
        const v = env[`AVERETH_MODEL_${r.toUpperCase()}`] || file.models?.[r];
        if (v) models[r] = v;
    }
    return {
        endpoint: env.AVERETH_LLM_ENDPOINT || file.endpoint || 'https://openrouter.ai/api/v1/chat/completions',
        key: env.AVERETH_LLM_KEY || env.OPENROUTER_API_KEY || file.key || '',
        models,
        extraBody: file.extraBody || {},
    };
}

const SAVE_ID = /^[A-Za-z0-9._-]{1,80}$/;

/** A request handler (exported for the tests; `fetchImpl` lets them replace the upstream). */
export function createHandler({ root = ROOT, savesDir, config = readConfig(), fetchImpl = globalThis.fetch } = {}) {
    savesDir = path.resolve(savesDir || path.join(root, 'saves'));
    const send = (res, status, body, type = 'application/json; charset=utf-8') => {
        res.writeHead(status, { 'Content-Type': type, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' });
        res.end(typeof body === 'string' || Buffer.isBuffer(body) ? body : JSON.stringify(body));
    };
    const body = (req, limit = 64 * 1024 * 1024) => new Promise((resolve, reject) => {
        const parts = []; let n = 0;
        req.on('data', (c) => { n += c.length; if (n > limit) { reject(Object.assign(new Error('too large'), { status: 413 })); req.destroy(); } else parts.push(c); });
        req.on('end', () => resolve(Buffer.concat(parts)));
        req.on('error', reject);
    });
    const trusted = (req) => req.headers['x-avereth-client'] === '1';
    // DNS rebinding: a page of another site whose name was rebound to this machine is same-origin to the browser. Its
    // requests carry that name in Host (and Origin), never an IP address or 'localhost': only those are served.
    const local = (host) => {
        const name = String(host || '').replace(/:\d+$/, '').replace(/^\[|\]$/g, '').toLowerCase();
        return name === 'localhost' || /^\d{1,3}(?:\.\d{1,3}){3}$/.test(name) || name.includes(':');
    };
    const ownOrigin = (req) => {
        if (!local(req.headers.host)) return false;
        const o = req.headers.origin;
        if (!o || o === 'null') return true;
        try { return local(new URL(o).host); } catch { return false; }
    };

    async function api(req, res, url) {
        if (!trusted(req)) return send(res, 403, { error: 'missing X-Avereth-Client header' });
        if (url.pathname === '/api/status' && req.method === 'GET') {
            let host = null; try { host = new URL(config.endpoint).host; } catch { /* invalid */ }
            return send(res, 200, { llm: { configured: !!config.key, endpoint: host, models: config.models }, saves: savesDir });
        }
        if (url.pathname === '/api/llm' && req.method === 'POST') {
            if (!config.key) return send(res, 503, { error: { message: 'No API key configured on the server (offline mode).', type: 'offline' } });
            const raw = await body(req, 8 * 1024 * 1024);
            let json;
            try { json = JSON.parse(raw.toString('utf8')); } catch { return send(res, 400, { error: { message: 'invalid JSON' } }); }
            if (!json.model && config.models.narrator) json.model = config.models.narrator;
            const ctl = new AbortController();
            res.on('close', () => { if (!res.writableFinished) ctl.abort(); });
            let up;
            try {
                up = await fetchImpl(config.endpoint, {
                    method: 'POST', signal: ctl.signal,
                    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${config.key}`, 'X-Title': 'Avereth' },
                    body: JSON.stringify({ ...config.extraBody, ...json }),
                });
            } catch (error) {
                return send(res, 502, { error: { message: `upstream unreachable: ${String(error?.message || error).slice(0, 160)}`, type: 'transport' } });
            }
            res.writeHead(up.status, { 'Content-Type': up.headers.get('content-type') || 'application/json', 'Cache-Control': 'no-store' });
            if (!up.body) return res.end();
            Readable.fromWeb(up.body).on('error', () => res.destroy()).pipe(res);
            return;
        }
        if (url.pathname === '/api/saves' && req.method === 'GET') {
            await fsp.mkdir(savesDir, { recursive: true });
            const out = [];
            for (const f of await fsp.readdir(savesDir)) {
                if (!f.endsWith('.json')) continue;
                try {
                    const st = await fsp.stat(path.join(savesDir, f));
                    const head = JSON.parse(await fsp.readFile(path.join(savesDir, f), 'utf8'));
                    out.push({ id: f.slice(0, -5), title: head.meta?.title || f, updated: head.meta?.updated || st.mtime.toISOString(), turns: (head.chat || []).filter((m) => m.is_user).length, bytes: st.size });
                } catch { /* unreadable file: not listed */ }
            }
            out.sort((a, b) => String(b.updated).localeCompare(String(a.updated)));
            return send(res, 200, out);
        }
        const m = url.pathname.match(/^\/api\/saves\/([^/]+)$/);
        if (m) {
            const id = decodeURIComponent(m[1]);
            if (!SAVE_ID.test(id)) return send(res, 400, { error: 'invalid save id' });
            const file = path.join(savesDir, `${id}.json`);
            if (req.method === 'GET') {
                try { return send(res, 200, await fsp.readFile(file)); } catch { return send(res, 404, { error: 'no such save' }); }
            }
            if (req.method === 'PUT') {
                const raw = await body(req);
                let json;
                try { json = JSON.parse(raw.toString('utf8')); } catch { return send(res, 400, { error: 'invalid JSON' }); }
                if (json?.format !== 'avereth-session' || !Array.isArray(json.chat)) return send(res, 400, { error: 'not an Avereth session save' });
                // single writer: a save another window wrote at the same or a later revision is never overwritten
                try {
                    const stored = JSON.parse(await fsp.readFile(file, 'utf8')).meta || {};
                    const incoming = json.meta || {};
                    if (stored.writer && incoming.writer && stored.writer !== incoming.writer && (stored.rev || 0) >= (incoming.rev || 0))
                        return send(res, 409, { error: 'conflict', message: 'This campaign was saved from another window in the meantime.', rev: stored.rev || 0 });
                } catch { /* no save yet, or an unreadable one: written fresh */ }
                await fsp.mkdir(savesDir, { recursive: true });
                const tmp = `${file}.${process.pid}.${Date.now()}.tmp`;
                await fsp.writeFile(tmp, raw);
                await fsp.rename(tmp, file);
                return send(res, 200, { ok: true, bytes: raw.length });
            }
            if (req.method === 'DELETE') {
                await fsp.mkdir(path.join(savesDir, 'trash'), { recursive: true });
                try { await fsp.rename(file, path.join(savesDir, 'trash', `${id}.${Date.now()}.json`)); } catch { return send(res, 404, { error: 'no such save' }); }
                return send(res, 200, { ok: true });
            }
        }
        return send(res, 404, { error: 'unknown endpoint' });
    }

    async function statics(req, res, url) {
        if (req.method !== 'GET' && req.method !== 'HEAD') return send(res, 405, 'method not allowed', 'text/plain');
        let rel = decodeURIComponent(url.pathname);
        if (rel === '/' || rel === '') rel = '/client/index.html';
        const file = path.resolve(root, `.${rel}`);
        const relPath = path.relative(root, file);
        const top = relPath.split(path.sep)[0];
        if (!file.startsWith(root + path.sep) || !(PUBLIC.includes(top) || PUBLIC_FILES.includes(relPath))) return send(res, 404, 'not found', 'text/plain');
        // never the key file (client/local.config.json), a hidden file or a save
        if (path.basename(file) === 'local.config.json' || relPath.split(path.sep).some((p) => p.startsWith('.')) || file.startsWith(savesDir + path.sep)) return send(res, 404, 'not found', 'text/plain');
        try {
            const st = await fsp.stat(file);
            if (!st.isFile()) return send(res, 404, 'not found', 'text/plain');
            res.writeHead(200, { 'Content-Type': TYPES[path.extname(file).toLowerCase()] || 'application/octet-stream', 'Content-Length': st.size, 'Cache-Control': 'no-cache' });
            if (req.method === 'HEAD') return res.end();
            fs.createReadStream(file).pipe(res);
        } catch { send(res, 404, 'not found', 'text/plain'); }
    }

    return async (req, res) => {
        const url = new URL(req.url, 'http://local');
        if (!ownOrigin(req)) return send(res, 403, { error: 'this server answers only to this machine (Host or Origin is a name)' });
        try {
            if (url.pathname.startsWith('/api/')) return await api(req, res, url);
            return await statics(req, res, url);
        } catch (error) {
            if (!res.headersSent) send(res, error.status || 500, { error: String(error?.message || error) });
            else res.destroy();
        }
    };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    const o = args(process.argv.slice(2));
    const config = readConfig();
    const server = http.createServer(createHandler({ savesDir: o.saves, config }));
    server.listen(o.port, o.host, () => {
        const url = `http://${o.host === '0.0.0.0' ? '127.0.0.1' : o.host}:${o.port}/`;
        console.log(`Avereth is running at ${url}`);
        console.log(config.key ? `Language model: ${new URL(config.endpoint).host} (key from the server configuration)` : 'No API key configured: offline mode (engine + chronicle). See client/README.md.');
        if (o.open) {
            const cmd = process.platform === 'win32' ? ['cmd', ['/c', 'start', '', url]] : process.platform === 'darwin' ? ['open', [url]] : ['xdg-open', [url]];
            import('node:child_process').then(({ spawn }) => { try { spawn(cmd[0], cmd[1], { stdio: 'ignore', detached: true }).on('error', () => {}).unref(); } catch { /* no browser opener */ } });
        }
    });
}
