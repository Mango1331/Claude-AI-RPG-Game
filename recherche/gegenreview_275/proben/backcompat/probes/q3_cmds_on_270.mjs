// What a build answers to the command lines .275 added, typed by hand (story mode, User20 at its end).
import { ROOTS, mod, productContent, fixtures } from './lib.mjs';
const build = process.argv[2], root = ROOTS[build];
const host = await mod(root, 'src/host.js'), runtime = await mod(root, 'src/v4/runtime.js');
const content = await productContent(root);
for (const mes of ['#use obj.t48.antler_handled_knife', '#drop obj.t48.antler_handled_knife', '#take obj.x', '#unequip weapon', '#rest until dawn', '#go loc.alderwatch.guild_hall']) {
    const chat = structuredClone(fixtures().user20.chat); chat.push({ mes, is_user: true, is_system: false, extra: {} });
    let r; try { r = await runtime.prepareGenerationAsync(chat, content, { type: 'normal', settings: { planner: true }, llm: async () => { throw new Error('no llm'); } }); } catch (e) { r = { action: 'THREW', notice: e.message }; }
    console.log(`${build} ${mes.padEnd(36)} → ${r.action}: ${String(r.panels?.join(' ') || r.notice || '').replace(/\s+/g, ' ').slice(0, 150)} · events ${(host.rec(chat.at(-1))?.events || []).length}`);
}
