// Campaign saves of the standalone client.
//
// With client/serve.mjs running, saves are files on this computer (saves/<id>.json, one atomic write per settled step).
// Opened without the server (a static host), the browser's IndexedDB keeps them. Either way the client also exports and
// imports files (session saves and SillyTavern chat files, src/session/transcript.js).
const HEADERS = { 'X-Avereth-Client': '1', 'Content-Type': 'application/json' };

/** One id per page: the writer a save comes from (the server refuses a stale write of another window: 409). */
export const WRITER = `w-${Math.random().toString(36).slice(2, 10)}`;

export function serverStore(base = '') {
    let pending = null, queued = null, conflict = null;
    const listeners = new Set();
    const state = { status: 'saved', error: null };
    const set = (status, error = null) => { state.status = status; state.error = error; for (const fn of listeners) fn({ ...state }); };
    // writes are serialized and coalesced: while one save is in flight only the newest snapshot waits behind it; a
    // failed write keeps the newest snapshot queued and is tried again with the next save
    async function flush() {
        while (queued) {
            const snap = queued;
            set('saving');
            let res;
            try { res = await fetch(`${base}/api/saves/${encodeURIComponent(snap.meta.id)}`, { method: 'PUT', headers: HEADERS, body: JSON.stringify(snap) }); }
            catch (e) { set('failed', e.message); throw new Error(`save failed: ${e.message}`); }
            if (res.status === 409) { conflict = snap.meta.id; queued = null; set('conflict', 'This campaign was saved from another window. Reload it before playing on here.'); throw new Error('This campaign was saved from another window in the meantime. Reload it from the title screen before playing on here.'); }
            if (!res.ok) { set('failed', `HTTP ${res.status}`); throw new Error(`save refused (HTTP ${res.status})`); }
            if (queued === snap) queued = null;
        }
        set('saved');
    }
    return {
        kind: 'files',
        state: () => ({ ...state }),
        onState(fn) { listeners.add(fn); return () => listeners.delete(fn); },
        async list() { const r = await fetch(`${base}/api/saves`, { headers: HEADERS }); return r.ok ? r.json() : []; },
        async get(id) { const r = await fetch(`${base}/api/saves/${encodeURIComponent(id)}`, { headers: HEADERS }); if (!r.ok) throw new Error('save not found'); return r.json(); },
        async remove(id) { await fetch(`${base}/api/saves/${encodeURIComponent(id)}`, { method: 'DELETE', headers: HEADERS }); },
        save(snap) {
            if (conflict === snap.meta.id) return Promise.reject(new Error('Saving is paused: this campaign was saved from another window.'));
            snap.meta.writer = snap.meta.writer && snap.meta.branch_of ? snap.meta.writer : WRITER;
            queued = snap;
            if (!pending) pending = flush().finally(() => { pending = null; });
            return pending;
        },
    };
}

export function browserStore(name = 'avereth-client') {
    let db = null, pending = null, queued = null;
    const open = () => db || (db = new Promise((resolve, reject) => {
        const req = indexedDB.open(name, 2);
        req.onupgradeneeded = () => {
            const d = req.result;
            if (!d.objectStoreNames.contains('saves')) d.createObjectStore('saves', { keyPath: 'meta.id' });
            if (!d.objectStoreNames.contains('index')) d.createObjectStore('index', { keyPath: 'id' });
        };
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => { db = null; reject(req.error); };
    }));
    const tx = async (stores, mode, fn) => {
        const d = await open();
        return new Promise((resolve, reject) => {
            const t = d.transaction(stores, mode);
            const out = fn(...stores.map((s) => t.objectStore(s)));
            t.oncomplete = () => resolve(out?.result ?? out);
            t.onerror = () => reject(t.error);
        });
    };
    async function flush() {
        while (queued) {
            const snap = queued; queued = null;
            const entry = { id: snap.meta.id, title: snap.meta.title, updated: snap.meta.updated, turns: snap.chat.filter((m) => m.is_user).length, bytes: JSON.stringify(snap).length };
            await tx(['saves', 'index'], 'readwrite', (saves, index) => { saves.put(snap); index.put(entry); });
        }
    }
    return {
        kind: 'browser',
        state: () => ({ status: queued || pending ? 'saving' : 'saved' }),
        onState() { return () => {}; },
        // the list reads the small index, never the saves themselves
        async list() { return (await tx(['index'], 'readonly', (s) => s.getAll())).sort((a, b) => String(b.updated).localeCompare(String(a.updated))); },
        async get(id) { return tx(['saves'], 'readonly', (s) => s.get(id)); },
        async remove(id) { return tx(['saves', 'index'], 'readwrite', (s, i) => { s.delete(id); i.delete(id); }); },
        save(snap) {
            queued = snap;
            if (!pending) pending = flush().finally(() => { pending = null; });
            return pending;
        },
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
