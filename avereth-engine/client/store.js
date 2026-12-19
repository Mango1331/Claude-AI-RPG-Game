// Campaign saves of the standalone client.
//
// With client/serve.mjs running, saves are files on this computer (saves/<id>.json, one atomic write per settled step).
// Opened without the server (a static host), the browser's IndexedDB keeps them. Either way the client also exports and
// imports files (session saves and SillyTavern chat files, src/session/transcript.js).
const HEADERS = { 'X-Avereth-Client': '1', 'Content-Type': 'application/json' };

export function serverStore(base = '') {
    let pending = null, queued = null;
    // writes are serialized and coalesced: while one save is in flight only the newest snapshot waits behind it
    async function flush() {
        while (queued) {
            const snap = queued; queued = null;
            const res = await fetch(`${base}/api/saves/${encodeURIComponent(snap.meta.id)}`, { method: 'PUT', headers: HEADERS, body: JSON.stringify(snap) });
            if (!res.ok) throw new Error(`save refused (HTTP ${res.status})`);
        }
    }
    return {
        kind: 'files',
        async list() { const r = await fetch(`${base}/api/saves`, { headers: HEADERS }); return r.ok ? r.json() : []; },
        async get(id) { const r = await fetch(`${base}/api/saves/${encodeURIComponent(id)}`, { headers: HEADERS }); if (!r.ok) throw new Error('save not found'); return r.json(); },
        async remove(id) { await fetch(`${base}/api/saves/${encodeURIComponent(id)}`, { method: 'DELETE', headers: HEADERS }); },
        save(snap) {
            queued = snap;
            if (!pending) pending = flush().finally(() => { pending = null; });
            return pending;
        },
    };
}

export function browserStore(name = 'avereth-client') {
    const open = () => new Promise((resolve, reject) => {
        const req = indexedDB.open(name, 1);
        req.onupgradeneeded = () => req.result.createObjectStore('saves', { keyPath: 'meta.id' });
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
    });
    const tx = async (mode, fn) => {
        const db = await open();
        return new Promise((resolve, reject) => {
            const t = db.transaction('saves', mode);
            const out = fn(t.objectStore('saves'));
            t.oncomplete = () => resolve(out?.result ?? out);
            t.onerror = () => reject(t.error);
        });
    };
    return {
        kind: 'browser',
        async list() {
            const all = await tx('readonly', (s) => s.getAll());
            return all.map((x) => ({ id: x.meta.id, title: x.meta.title, updated: x.meta.updated, turns: x.chat.filter((m) => m.is_user).length, bytes: JSON.stringify(x).length }))
                .sort((a, b) => String(b.updated).localeCompare(String(a.updated)));
        },
        async get(id) { return tx('readonly', (s) => s.get(id)); },
        async remove(id) { return tx('readwrite', (s) => s.delete(id)); },
        async save(snap) { return tx('readwrite', (s) => s.put(snap)); },
    };
}

export function download(name, text, type = 'application/json') {
    const url = URL.createObjectURL(new Blob([text], { type }));
    const a = Object.assign(document.createElement('a'), { href: url, download: name });
    document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function pickFile(accept = '.json,.jsonl') {
    return new Promise((resolve) => {
        const input = Object.assign(document.createElement('input'), { type: 'file', accept });
        input.onchange = () => { const f = input.files?.[0]; if (!f) return resolve(null); f.text().then((text) => resolve({ name: f.name, text })); };
        input.click();
    });
}
