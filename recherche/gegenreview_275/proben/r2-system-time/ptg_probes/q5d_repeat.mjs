import { SC, U20, foldChat, content, clone, system, planned, typed, reply, rec, evs, outcomeOf, ROOT, ENGINE } from './lib.mjs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const pulseStr = (p) => !p ? 'none' : p.rolled ? `rolled p=${p.p} roll=${p.roll} open=${p.open}${p.kind ? ' ' + p.kind : ''} (${p.exposure}/${p.frame})` : `no draw: ${p.reason} (${p.exposure})`;
console.log('ENGINE', ENGINE);
const base = () => clone(SC.s01_stadt.chat.slice(0, 17));   // at the gate of the Mossback Warrens, Ashbridge is the town he came from
let routes = [];
try { const kr = await import(pathToFileURL(path.join(ROOT, 'src/v4/known_routes.js')).href); routes = kr.knownRoutes(foldChat(base()).state); } catch (e) { routes = ['?' + e.message]; }
console.log('knownRoutes at the gate:', JSON.stringify(routes));
const NOARRIVE = ['He sets off down the track, then stops to retie a boot strap by a milestone, still within sight of the Warrens.', { scene: 'here', expected: { 1: { arrived: false, at: null, with: null } }, deltas: [], memory: null }];
for (const id of ['loc.ashbridge.guild_hall', 'loc.ashbridge']) {
    const c = base();
    await system(c, `#go ${id}`); const e1 = rec(c.at(-1))?.action_error, p1 = outcomeOf(c)?.auth;
    if (e1) { console.log(`#go ${id}: ${e1}`); continue; }
    await reply(c, ...NOARRIVE);
    await system(c, `#go ${id}`); const p2 = outcomeOf(c)?.auth;
    console.log(`#go ${id} twice: 1st ${pulseStr(p1.pulse)} road ${p1.road} | 2nd ${pulseStr(p2?.pulse)} road ${p2?.road}`);
}
{
    const c = base(), cmd = { type: 'go', to: 'loc.ashbridge.guild_hall' }, text = 'I walk back to the guild hall in Ashbridge.';
    await planned(c, cmd, text); const p1 = outcomeOf(c)?.auth;
    await reply(c, ...NOARRIVE);
    await planned(c, cmd, text); const p2 = outcomeOf(c)?.auth;
    console.log(`free text, the same sentence twice: 1st ${pulseStr(p1.pulse)} road ${p1.road} | 2nd ${pulseStr(p2?.pulse)} road ${p2?.road}`);
    const d = base();
    await planned(d, cmd, text); await reply(d, ...NOARRIVE);
    await planned(d, cmd, 'I go on to the guild hall in Ashbridge.'); const q2 = outcomeOf(d)?.auth;
    console.log(`free text, other words the second time: 2nd ${pulseStr(q2?.pulse)} road ${q2?.road}`);
}
