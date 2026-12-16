const A = '/home/user/a0/avereth-engine';
const { BLOCKS } = await import(A + '/src/v4/quests/blocks.js');
const keys = ['book','keys','evaluate','line','result','finish','why','acceptWhy','check','latch','observe','allocate','handover','progress','desk','label','combat','dungeon','single','field','anchor'];
const use = Object.fromEntries(keys.map(k=>[k,[]]));
for (const [id,b] of BLOCKS) for (const k of keys) if (b[k] !== undefined) use[k].push(id);
console.log('blocks', [...BLOCKS.keys()].join(' '));
for (const k of keys) console.log(k.padEnd(10), String(use[k].length).padStart(2), use[k].join(' '));
for (const [id,b] of BLOCKS) console.log(id.padEnd(8), Object.keys(b).filter(k=>k!=='id').length, 'keys');
