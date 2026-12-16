const t=performance.now();
await import('/home/user/a0/avereth-engine/src/v4/runtime.js'); await import('/home/user/a0/avereth-engine/src/host.js');
const t1=performance.now();
const fs=await import('node:fs'); const c=await import('/home/user/a0/avereth-engine/src/content.js');
await c.loadContentPack(async n=>JSON.parse(fs.readFileSync('/home/user/a0/avereth-engine/content/'+n,'utf8')));
console.log(JSON.stringify({import_ms:+(t1-t).toFixed(0),content_ms:+(performance.now()-t1).toFixed(0)}));
