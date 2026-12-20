// Codex/agent-side helper for the private local player mailbox.
// Usage: node choose.mjs DIR read  OR  node choose.mjs DIR EXACT_VIEW_ID 'JSON_DECISION'
import fs from 'node:fs';
import path from 'node:path';
const [dir,id,raw,...rest]=process.argv.slice(2);
if (!dir || !id || rest.length) throw Error('usage: choose.mjs DIR read|VIEW_ID [JSON_DECISION]');
const view=JSON.parse(fs.readFileSync(path.join(dir,'view.json'),'utf8'));
if (id==='read' && raw===undefined) {
    console.log(JSON.stringify(view,null,2));
} else {
    if (view.id!==id || raw===undefined) throw Error('missing or stale view id');
    const decision=JSON.parse(raw);
    if (!decision || typeof decision!=='object' || Array.isArray(decision) ||
        [decision.stop===true,decision.text!==undefined,decision.key!==undefined].filter(Boolean).length!==1)
        throw Error('one player action required');
    const file=path.join(dir,'choice.json'),temp=file+'.writing';
    if (fs.existsSync(file)) throw Error('a choice already exists');
    fs.writeFileSync(temp,JSON.stringify({id,decision})+'\n',{flag:'wx',mode:0o600});
    // Link fails rather than overwriting when another actor already published a choice.
    fs.linkSync(temp,file);
    fs.unlinkSync(temp);
}
