// Reviewer's loader hooks. (1) SillyTavern's own modules (index.js imports '/script.js' and '/scripts/sse-stream.js') are
// stand-ins. (2) Mutation probes without touching a checkout: AV_MUTATE=<name> changes one module's source as it is loaded.
export async function resolve(specifier, context, nextResolve) {
    if (specifier === '/script.js') return { url: new URL('./st_script.mjs', import.meta.url).href, shortCircuit: true };
    if (specifier === '/scripts/sse-stream.js') return { url: new URL('./st_sse.mjs', import.meta.url).href, shortCircuit: true };
    return nextResolve(specifier, context);
}

const MUTATIONS = {
    // a display model that throws for some state (switched on by the probe through globalThis.__avThrow)
    status_throws: [['/src/ui/model/status.js', 'export function statusModel(s, content) {', 'export function statusModel(s, content) { if (globalThis.__avThrow) throw new Error("injected: status model failed");']],
    // the same in a model only the open pane uses
    quests_throws: [['/src/ui/model/panes.js', 'export function questsModel(s, content) {', 'export function questsModel(s, content) { if (globalThis.__avThrow) throw new Error("injected: quests model failed");']],
    // the rest line of the composer's status update
    // r2-page: a model only the OPEN "Anwesende" pane uses (person cards, E10)
    people_throws: [['/src/ui/model/people.js', 'export function peopleModel(s, content) {', 'export function peopleModel(s, content) { if (globalThis.__avThrow) throw new Error("injected: people model failed");']],
    // r2-page: the turn card's change model (its caller is guarded: the control)
    turncard_throws: [['/src/ui/model/turn_changes.js', 'export function turnChanges(before, after, player, answer, content) {', 'export function turnChanges(before, after, player, answer, content) { if (globalThis.__avThrow) throw new Error("injected: turn card model failed");']],
    // r2-page-verify: a display-only model that tabStates() runs on EVERY hub refresh (panes.js; imported only by hub.js/panes.js)
    inventory_throws: [['/src/ui/model/panes.js', 'export function inventoryModel(s, content, { usable = [] } = {}) {', 'export function inventoryModel(s, content, { usable = [] } = {}) { if (globalThis.__avThrow) throw new Error("injected: inventory model failed");']],
    rest_throws: [['/src/ui/model/rest.js', 'export function restPlaceLine(s, content) {', 'export function restPlaceLine(s, content) { if (globalThis.__avThrow) throw new Error("injected: rest line failed");']],
};
export async function load(url, context, nextLoad) {
    const r = await nextLoad(url, context);
    const list = MUTATIONS[process.env.AV_MUTATE || ''] || [];
    for (const [suffix, from, to] of list) {
        if (!url.endsWith(suffix)) continue;
        const src = String(r.source);
        if (!src.includes(from)) throw new Error(`mutation ${process.env.AV_MUTATE}: anchor not found in ${url}`);
        r.source = src.replace(from, to);
    }
    return r;
}
