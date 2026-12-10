// TEMPORÄRE GEGENPROBE (Claude-Gegenreview, kein Produktcode): HUD-Auswahl "Näher + Angriff" vor Kampfbeginn am Originalzustand.
import fs from 'node:fs';
const R = process.env.ROOT;
const { foldChat } = await import(R + '/src/host.js');
const { loadProductContent } = await import(R + '/tests/helpers.js');
const { validateActionSelection, availableActions } = await import(R + '/src/action_input.js');
const content = await loadProductContent();
const chat = fs.readFileSync(process.argv[2],'utf8').trim().split('\n').map(l => JSON.parse(l)).slice(1);
const s = foldChat(chat, Number(process.argv[3])).state;
const t = process.argv[4], skill = process.argv[5];
const av = availableActions(s, content);
console.log('tactical', av.tactical, 'targets', JSON.stringify(av.targets), 'actions', av.actions.map(a=>a.key).join(' '));
for (const band of [null,'SHORT','MEDIUM','LONG']) {
  const st = structuredClone(s);
  if (band) st.scene.positions[t] = {...(st.scene.positions[t]||{}), band};
  const sels = {
    attack: {id:'a',kind:'attack',skill,target:t},
    approach: {id:'b',kind:'attack',skill,target:t,approach:true},
    phase_move_first: {id:'c',kind:'phase',steps:[{kind:'move',id:'m',dir:'closer',target:t},{id:'x',kind:'attack',skill,target:t}]},
    phase_attack_first: {id:'d',kind:'phase',steps:[{id:'x',kind:'attack',skill,target:t},{kind:'move',id:'m',dir:'closer',target:t}]},
  };
  for (const [k,sel] of Object.entries(sels)) {
    let v; try { v = validateActionSelection(sel, st, content); } catch(e) { v = {ok:false, reason:'ERR '+e.message.slice(0,160)}; }
    console.log(band||'(folded)', k, v.ok ? 'OK band='+(v.preview?.band||'') : 'REFUSED: '+v.reason);
  }
}
