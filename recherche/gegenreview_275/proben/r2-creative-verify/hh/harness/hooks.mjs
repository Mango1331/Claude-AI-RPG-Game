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
    rest_throws: [['/src/ui/model/rest.js', 'export function restPlaceLine(s, content) {', 'export function restPlaceLine(s, content) { if (globalThis.__avThrow) throw new Error("injected: rest line failed");']],
    sanity_missing: [['/src/ui/view/turncard.js', 'THIS_ANCHOR_DOES_NOT_EXIST', '']],
    // r2-creative-verify F2 counter-probe: turnPairs ignores inactive (archived-branch) player messages between a turn and its answer
    turnpairs_inactive: [['/src/ui/view/turncard.js', 'chat.slice(u + 1, r).some((x) => x.is_user)', 'chat.slice(u + 1, r).some((x) => x.is_user && !x.avereth_inactive)']],
    // r2-creative-verify F3 counter-probe: the arrival grounding looks past System lines (is_system) between the reply and the new message
    grounding_skip_system: [['/src/v4/runtime.js', 'if (p >= 0 && !chat.slice(p + 1,u).some(m => activeMessage(m) && !m.avereth_unplayed))', 'if (p >= 0 && !chat.slice(p + 1,u).some(m => activeMessage(m) && !m.avereth_unplayed && !m.is_system))']],
    // r2-creative-verify F1 counter-probe (crude stand-in for the guard of "Ansprechen…"): a draft click is refused while the
    // composer's chip (a waiting typed choice) is shown
    draft_guard: [['/src/ui_actions.js', "if (!field || field.disabled || field.readOnly || !draft) return;", "if (!field || field.disabled || field.readOnly || !draft) return; { const chip = doc.getElementById('avereth-action-chip'); if (chip && !chip.hidden) { event.preventDefault(); const st = doc.getElementById('avereth-action-status'); if (st) st.textContent = 'Vorhandene Eingabe oder Auswahl zuerst abschließen.'; return; } }"]],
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
