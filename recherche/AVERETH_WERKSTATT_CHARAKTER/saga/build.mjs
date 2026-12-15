import {root,data} from './daten.mjs';
import fs from 'node:fs';
import {resolve} from 'node:path';
import {pathToFileURL} from 'node:url';
const {build}=await import(pathToFileURL(resolve(process.argv[4])));
const out=await build({entryPoints:['saga/app.js'],alias:{engine:root+'/src'},bundle:true,format:'iife',platform:'browser',minify:true,write:false});
const code=out.outputFiles[0].text.replaceAll(/<\/script/gi,'<\\/script');
const stage=root+'/src/ui/stage/';
const asset=(file,mime)=>`url(data:${mime};base64,${fs.readFileSync(stage+file).toString('base64')})`;
const font=['cinzel','inter','alegreya'].map(name=>`@font-face{font-family:${name};src:${asset('fonts/'+name+'-latin-'+(name==='cinzel'?600:400)+'-normal.woff2','font/woff2')}}`).join('\n');
const scenes=['study','temple','forest-night','crystal-hall','river','city','crypt-gate','road','guild','warrens-gate','forest','mountain','road-night'].map(n=>'--'+n+':'+asset('scenery/'+n+'.webp','image/webp')).join(';');
const licenses=['cinzel','inter','alegreya'].map(name=>fs.readFileSync(stage+'fonts/LICENSE-'+name+'.txt','utf8')).join('\n').replaceAll('--','—');
const safe=JSON.stringify(data).replaceAll('<','\\u003c');
fs.writeFileSync('Heldenatelier.html',`<!doctype html>
<html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline';style-src 'unsafe-inline';img-src data:;font-src data:;connect-src 'none';base-uri 'none';form-action 'none'">
<title>Avereth · Heldenatelier</title><style>${font}
:root{${scenes}}
${fs.readFileSync('quelle/stil.css','utf8')}
${fs.readFileSync('saga/stil.css','utf8')}
${fs.readFileSync('saga/anprobe.css','utf8')}</style></head>
<body><main id="lab"></main><dialog id="detail"></dialog><div role="status" id="status"></div>
<script id="data" type="application/json">${safe}</script><script>${code}</script>
<!-- ${licenses} -->
</body></html>`);
console.log('Heldenatelier.html',fs.statSync('Heldenatelier.html').size);
