// CPU cost (client side) of one verified save of A0's createChatPersistence on a recorded chat, with an in-memory "server".
// Network/disk of the real ST server are NOT included (see prior ST measurement); server-side JSON work is timed separately and subtracted.
import fs from 'node:fs';
const ROOT=process.env.ROOT||'/home/user/a0/avereth-engine/';
const {createChatPersistence,recordSignature}=await import(ROOT+'src/v4/action_persistence.js');
const {persistView}=await import(ROOT+'src/v4/persist_view.js');
const file=process.argv[2]; const reps=Number(process.argv[3]||5);
const L=fs.readFileSync(file,'utf8').split('\n').filter(Boolean).map(JSON.parse);
const meta=L[0].chat_metadata||{}; const chat=L.slice(1);
let stored=JSON.stringify([{chat_metadata:{...meta,avereth_save_revision:0},user_name:'unused',character_name:'unused'},...persistView(chat)]);
let serverMs=0;
const request=async(url,opts)=>{ const t=performance.now();
  if(url==='/api/chats/get'){ const body=stored; serverMs+=performance.now()-t; return {ok:true,json:async()=>JSON.parse(body)}; }
  if(url==='/api/chats/save'){ const b=JSON.parse(opts.body); stored=JSON.stringify(b.chat); serverMs+=performance.now()-t; return {ok:true,status:200}; }
};
const c={chat,chatMetadata:{...meta,avereth_save_revision:0},characters:{0:{avatar:'a.png',name:'Avereth'}},characterId:0,getCurrentChatId:()=>'f'};
let sigCalls=0;
const p=createChatPersistence({request,headers:()=>({}),active:()=>c,compact:()=>true});
const times=[], serv=[];
for(let r=0;r<reps;r++){ serverMs=0; const t=performance.now(); await p.save(c); const dt=performance.now()-t; times.push(dt-serverMs); serv.push(serverMs); }
const med=a=>[...a].sort((x,y)=>x-y)[Math.floor(a.length/2)];
// components
const tm=(f,n=5)=>{const a=[];for(let i=0;i<n;i++){const t=performance.now();f();a.push(performance.now()-t);}return +med(a).toFixed(1);};
const view=persistView(chat);
const comp={persistView:tm(()=>persistView(chat)),recordSignature:tm(()=>recordSignature(view)),structuredClone:tm(()=>structuredClone(view)),stringify:tm(()=>JSON.stringify(view)),parse:tm(()=>JSON.parse(stored))};
const rawBytes=Buffer.byteLength(JSON.stringify(chat)), viewBytes=Buffer.byteLength(JSON.stringify(view));
console.log(JSON.stringify({file,messages:chat.length,raw_bytes:rawBytes,persisted_bytes:viewBytes,client_ms_per_save_med:+med(times).toFixed(1),server_sim_ms_med:+med(serv).toFixed(1),components_ms:comp}));
