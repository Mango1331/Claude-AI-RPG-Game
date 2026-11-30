import { engine, rootOf, SC, card, panelLines, show } from './lib.mjs';
const E = await engine(rootOf(process.argv[2]));
for (const [id, a] of [['s08_handel', 52], ['s09_party', 16], ['s01_stadt', 110]]) {
    const chat = structuredClone(SC[id].chat);
    let u = a - 1; while (u >= 0 && !chat[u].is_user) u--;
    const o = E.rec(chat[u])?.events?.findLast((e) => e.t === 'outcome.recorded')?.d.outcome;
    show(`${id} user ${u} -> reply ${a}: plan`, (E.rec(chat[u])?.events?.find((e) => e.t === 'cmd.interpreted')?.d?.commands || []).map((c) => JSON.stringify(c).slice(0, 200)));
    show('resolutions', o?.resolutions);
    show('card', card(E, chat.slice(0, a + 1), u, a));
    // the panel as the host shows it now (from the stored record)
    const msg = structuredClone(chat[a]);
    E.showPanel(msg, E.rec(msg).panel, '', { playerFacing: true });
    show('panel shown', String(msg.extra.display_text).replace(/<\/div>/g, '\n').replace(/<[^>]+>/g, '').split('\n').filter((l) => /NOT POSSIBLE|CLARIF|QUESTION/.test(l)));
}
