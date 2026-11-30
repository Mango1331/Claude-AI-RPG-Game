import { load, scenarios, user20, renderPure, fmtErr } from './lib.mjs';
const L = await load();
const SC = scenarios();
console.log(Object.entries(SC).map(([k, v]) => `${k}:${v.chat.length}`).join(' '));
const U = user20();
console.log('user20', U.chat.length, Object.keys(U.answers).length);
for (const [k, v] of [...Object.entries(SC), ['user20', U]]) {
    const s = L.host.foldChat(v.chat).state;
    const out = renderPure(L, s);
    const errs = out.filter((x) => x.error);
    console.log(k, 'at', s.scene?.at, 'mode', s.mode, 'enc', !!s.encounter, 'producers', out.length, 'html bytes', out.reduce((a, x) => a + (x.html?.length || 0), 0), 'errors', errs.length);
    for (const e of errs) console.log('   ', e.name, fmtErr(e.error));
}
