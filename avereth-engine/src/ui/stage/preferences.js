// Browser preferences only. The save, chat, identity, draft and action selection never pass through here.
const prefix = 'avereth.stage.2.';
export function preference(key, fallback, allowed) {
    try {
        const value = JSON.parse(globalThis.localStorage.getItem(prefix + key));
        if (value == null || typeof value !== typeof fallback || (allowed && !allowed.includes(value))) return fallback;
        return value;
    } catch { return fallback; }
}
export function remember(key, value) {
    try { globalThis.localStorage.setItem(prefix + key, JSON.stringify(value)); }
    catch { /* Private or quota-limited storage. The current view still works. */ }
}
