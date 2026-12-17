// Free key-usage lookup (no model call); appends to logs/balance.log.
import fs from 'node:fs';
const r=await fetch('https://openrouter.ai/api/v1/key',{headers:{authorization:'Bearer proxy-dummy-7f3c9a1e5b2d4c6e8a0b'}});
const d=(await r.json()).data;
const line=JSON.stringify({at:new Date().toISOString().slice(0,19)+'Z',usage:d.usage,remaining:d.limit_remaining});
fs.appendFileSync('/home/user/run305/logs/balance.log',line+'\n'); console.log(line);
