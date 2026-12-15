// From avereth-engine: node tools/counter_lab.mjs output.html [path to esbuild's JS entry]
import { readFileSync, writeFileSync } from 'node:fs';
import { loadProductContent } from '../tests/helpers.js';
import { exampleChat } from '../tests/v4/counter_fixture.js';
const {build} = await import(process.argv[3] || 'esbuild');
const result = await build({entryPoints:['tools/counter_player.js'],platform:'browser',format:'esm',bundle:true,
    write:false,supported:{'template-literal':false},minify:true,legalComments:'none',define:{'import.meta.url':'"https://offline.invalid/"'}});
const content = await loadProductContent();
content.rules.pulse.force = {open:false,kind:'life'};
const shops = [
    ['staffmaker','Stäbe','Maren'], ['armorer','Rüstung','Fenn'], ['blacksmith','Schmiede','Thora'],
    ['alchemist','Alchemie','Esme'], ['hide buyer','Aufkäufer','Toren'], ['road','Reisebedarf','Linn'],
    ['ranks','Ränge F–S','Aldis'], ['finds','Fundstücke','Nara'], ['stay','Gasthaus','Elan'],
    ['care','Heilung','Yara'], ['study','Lernstube','Sive']
].map(([role,label,name]) => {
    const chat = exampleChat(content,role);
    const actor = chat.at(-1).extra.avereth.events.find(e => e.d?.entity?.id === 'npc.counter');
    actor.d.entity.name = name;
    return {chat,label};
});
const stage='src/ui/stage/';
const css=readFileSync(stage+'guild.css','utf8')
    .replace('./guild-etching.svg','data:image/svg+xml;base64,'+readFileSync(stage+'guild-etching.svg').toString('base64'))
    .replace(/url\("\.\/(scenery\/[-a-z]+\.webp)"\)/g,
    (_,p)=>'url(data:image/webp;base64,'+readFileSync(stage+p).toString('base64')+')');
const data=JSON.stringify({content,shops},(_,v)=>v instanceof Map?{mapEntries:[...v]}:v).replaceAll('<','\\u003c');
writeFileSync(process.argv[2] || '/tmp/Handel.html',`<!doctype html><html lang="de"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:">
<title>Avereth · Handelsprobe</title><style>
:root{color-scheme:dark;--avs-panel:#172020;--avs-gold:#ecc382;--avs-ink:#f6efdb;--avs-dim:#babfb6}
body{margin:0;display:grid;grid-template-rows:auto minmax(0,1fr) auto;height:100dvh;background:radial-gradient(ellipse at 60% 0,#22312f,#090f11 95%);color:var(--avs-ink);font:16px/1.4 system-ui}
main,header,footer{margin:auto;width:min(1240px,96%);box-sizing:border-box}
main{height:100%;border:1px solid #947245;overflow:hidden;border-radius:10px;box-shadow:0 12px 35px #0a0a0a7d}
header,footer{display:flex;align-items:center;gap:12px;padding:14px 0}
header b{font:normal 23px Georgia;color:#f5d399;letter-spacing:.18em;margin-right:auto}
header select,header button,#text{font:inherit;background:#182120;border:1px solid #836846;color:#ffdd9e;border-radius:5px;padding:7px 10px}
header button{cursor:pointer}footer{font-size:13px;color:#c5c8bb;justify-content:space-between}
#notice{white-space:pre-line}#text{width:100%;box-sizing:border-box}
#notice.done{color:#95f5c0;animation:flash .6s ease-out}
@keyframes flash{from{transform:translateY(-8px);opacity:.2}}
@media(max-width:720px){header,footer{padding:7px 0;gap:4px;font-size:12px}header b{font-size:14px;letter-spacing:.05em}header select,header button{padding:5px 3px}header select{min-width:0}header button{white-space:nowrap}header span,footer span{display:none}}
@media(prefers-reduced-motion:reduce){#notice.done{animation:none}}
${css}</style>
<header><b>AVERETH</b><span>Handelsprobe · Offline</span><select id="example" aria-label="Geschäft"></select>
<button id="day" title="Nur im Testverlauf 24 Spielstunden weiter">+24 h</button><button id="undo">Zurück</button><button id="restart">Neustart</button></header>
<main id="shop"></main>
<footer><div id="notice" role="status"></div><span>Eigener Teststand je Laden · PULSE geschlossen · keine Modelle</span></footer>
<script type="application/json" id="data">${data}</script>
<script type="module">${result.outputFiles[0].text.replace(/<\/script/gi,'<\\/script')}</script></html>`);
