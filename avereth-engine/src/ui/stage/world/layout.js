export const layout = `<style>*{box-sizing:border-box}
:host{display:block;height:100%;color-scheme:dark;--bg:#08191f;--sea:#10282d;--foam:#89cfc4;--ink:#ffebc5;--gold:#e7be78;--line:#876f4c80;--dim:#9db5b0;--serif:Georgia,'Liberation Serif',serif}
[hidden]{display:none!important}
.screen{margin:0;height:100%;min-width:850px;min-height:450px;display:flex;flex-direction:column;background:radial-gradient(ellipse at 38% 30%,#193b41,#09181f 75%);color:var(--ink);font:14px/1.45 system-ui,sans-serif}
button,select{font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer}
button{display:inline-flex;align-items:center;justify-content:center;gap:8px;line-height:1.28}
button:hover,select:hover{color:#ffdc91}
button:focus-visible,select:focus-visible,#board:focus-visible{outline:2px solid #91e9e3;outline-offset:-2px}
button:disabled{opacity:.3;cursor:default}
.icon{display:inline-block;width:19px;height:19px;flex-shrink:0;vertical-align:middle}
small{display:block;color:var(--gold);letter-spacing:2.4px;font:650 10px/1.4 system-ui;text-transform:uppercase}
header,#brand,nav,#tools,#zoom,#modes,footer,#tabs,.row,.pair,.target{display:flex;align-items:center}
header{height:64px;padding:0 24px;gap:16px;background:linear-gradient(180deg,#193038,#0b2028);border-bottom:1px solid #b18f54;box-shadow:0 3px 16px #0113}
#brand{gap:10px;font:24px/1.1 var(--serif);font-variant:small-caps;letter-spacing:3.4px;color:#ffe4a8;padding-right:24px;border-right:1px solid var(--line)}
#brand small{font-size:9px;letter-spacing:4.2px;margin-top:3px}
#back,#expand{width:34px;height:34px;border:1px solid var(--line);border-radius:50%;flex:none}
nav{flex:1;gap:6px;min-width:0}
nav button,nav strong{font:17px/1.1 var(--serif);color:#c6d6c9;min-width:0;display:block;text-overflow:ellipsis;overflow:hidden;white-space:nowrap;padding:9px 3px}
nav strong{font-size:21px;color:#ffe3a3}
nav svg{color:#ae8752;width:12px!important}
#locate{padding:10px 15px;border:1px solid #88cfc1;color:#c2fdf2;border-radius:4px;background:linear-gradient(#215051,#153538);box-shadow:inset 0 0 0 3px #153338;font-weight:600;white-space:nowrap}
#locate:hover{background:#306862}
main{flex:1;display:flex;min-height:0;gap:18px;padding:14px 20px 10px}
#chart,aside{display:flex;flex-direction:column;min-width:0}
#chart{flex:1}
#tools{gap:10px;margin-bottom:12px;min-height:35px}
#tools button:not(#expand),#modes,#zoom,#tabs{border-radius:4px}
#tools button{padding:8px 13px;color:#bad0ce;font-size:13px;font-weight:560}
#tools button:hover{color:#fff3ca}
#tools button[aria-pressed=true],#tools button[aria-expanded=true]{background:linear-gradient(#f2d394,#cca55e);color:#16282a;box-shadow:inset 0 0 0 2px #c59c5e}
#modes,#zoom,#filter{border:1px solid var(--line);background:#091d24}
#zoom button:not(#scale){font-size:20px;line-height:16px}
#scale{border-inline:1px solid var(--line);min-width:68px}
#display{position:relative;margin-left:auto}
#options,#tip,dialog{background:linear-gradient(130deg,#203f43,#0d2329);border:1px solid #bf9c64;box-shadow:0 10px 30px #010a0ea0;border-radius:4px}
#options{position:absolute;top:43px;right:0;width:230px;z-index:20;padding:13px}
#options label{display:flex;gap:8px;align-items:center;padding:8px;cursor:pointer}
#options input{accent-color:var(--gold);height:16px;width:16px}
#options label:hover{background:#fff1}
#board{position:relative;flex:1;overflow:hidden;cursor:grab;user-select:none;touch-action:none;border:1px solid #aa8f5a;box-shadow:0 0 0 3px #08161a,0 0 0 4px #96734266,0 9px 30px #02101661;background:radial-gradient(ellipse at 55% 40%,#275058,#091e2b 82%)}
#board:after{content:"";position:absolute;inset:0;box-shadow:inset 0 0 40px #031218a8;pointer-events:none}
#board.drag{cursor:grabbing}
#board.busy{cursor:wait}
#map,#leaders,#labels,#ornament{position:absolute;inset:0;width:100%;height:100%}
#map *{pointer-events:none}
#board[data-mode=relief]{background:radial-gradient(ellipse at 63% 28%,#354e68,#161b34 70%,#100e20)}
#board[data-mode=relief] #drawing{filter:saturate(1.34) brightness(.77) hue-rotate(7deg)}
#board[data-mode=relief] .hit:not(.over){stroke:#ffe3a1;stroke-opacity:.77;stroke-width:1.35}
#board[data-mode=relief] .sign{background:#12172aef}
#board[data-mode=relief] .tag .word{text-shadow:0 1px 3px #030921,1px 0 4px #030921}
#unfold{position:absolute;inset:0;pointer-events:none;opacity:0;transform-origin:var(--focus);background:radial-gradient(circle at var(--focus),#fff6b8bf,#f1b34d36 13%,transparent 34%,#f8cb7744 35%,transparent 36%)}
#modes{flex-shrink:0}
#modes button{padding-inline:8px}
#book .ap-window{width:100%;display:block;position:relative;margin:8px 0;border-radius:46% 46% 5px 5px / 23% 23% 5px 5px;overflow:hidden;border:1px solid #deb879;background:#0b1528;box-shadow:0 0 0 2px #76482960}
#book .ap-window canvas{display:block;width:100%;max-height:clamp(128px,100cqh - 95px,214px);object-fit:cover;object-position:center 33%}
#book .ap-window span{display:block;background:linear-gradient(transparent,#090c17 85%);position:absolute;inset:auto 0 0;padding:19px 8px 5px;color:#ffdc91;font-size:12px;letter-spacing:1px;text-align:center}
#book button.ap-window:hover{border-color:#fff1b1;box-shadow:0 0 13px #d7995296}
@media(max-width:1250px){#tools{gap:4px}#tools button:not(#expand){padding-inline:6px}#modes .icon{display:none}}
#map .hit{pointer-events:all;cursor:pointer}
#map .hit.over{fill:#fff4af;fill-opacity:.27;stroke:#fff1ad;stroke-width:2.2}
#ornament,#leaders,#labels,#tip{pointer-events:none}
#ornament{width:auto;height:auto;inset:5px;border:1px solid #efd89665;z-index:2;background:linear-gradient(135deg,#d9ba79 7px,transparent 8px) left top,linear-gradient(-135deg,#d9ba79 7px,transparent 8px) right top,linear-gradient(45deg,#d9ba79 7px,transparent 8px) left bottom,linear-gradient(-45deg,#d9ba79 7px,transparent 8px) right bottom;background-size:22px 22px;background-repeat:no-repeat}
#tip{position:absolute;z-index:9;padding:7px 12px;color:var(--ink);font:16px var(--serif);max-width:290px}
#tip span{display:block;font:12px/1.4 system-ui;color:#b1cec4;margin-top:3px}
.tag{position:absolute;transform:translate(-50%,-50%);pointer-events:auto;white-space:nowrap;gap:4px;color:#fff4d2;filter:drop-shadow(0 1px 2px #0715169c);font:600 15px var(--serif)}
.tag .pin,.badge{display:flex;flex:none;align-items:center;justify-content:center;border-radius:50%;background:#14313a;border:1px solid #f1d89d;color:#ffe7b0}
.pin{box-shadow:0 1px 3px #000b,0 0 0 1px #362b20}
.pin .icon{width:70%;height:70%}
.tag .word{position:absolute;white-space:nowrap;line-height:1.1;text-shadow:0 1px 2px #101a18}
.tag .sign{padding:5px 10px;background:#10292eea;border:1px solid #ecd096cc;box-shadow:inset 0 0 0 2px #102229;border-radius:3px}
.tag .bare,.water{color:#242218;letter-spacing:.1px;text-shadow:0 1px 1px #ffefbf,0 -1px 1px #ffefbf,1px 0 1px #ffefbf,-1px 0 1px #ffefbf,0 0 5px #ffe4a4,-1px -1px 2px #fff3cc}
.tag .bare{font-style:italic}
.tag.over .sign,.tag:hover .sign,.tag.chosen .sign,.tag:hover .pin,.tag.chosen .pin{background:#ffe5a7!important;color:#172125;text-shadow:none}
.tag.over,.tag:hover,.tag.chosen{z-index:7!important}
.tag .player{background:#0b686e!important;border:2px solid #d5fff2;box-shadow:0 0 0 3px #1fa7a7,0 0 15px #012929;color:white}
.tag .quest{display:flex;align-items:center;justify-content:center;color:#fff4ce;position:absolute;top:-9px;right:-11px;width:18px;height:18px;background:#814623;transform:rotate(45deg);border:1.5px solid #ffe2a2;box-shadow:0 1px 4px #0009}
.quest b{font:700 12px system-ui;transform:rotate(-45deg)}
.quest.tracked{background:#ffcf61;color:#372512;border-color:#fff8bc;box-shadow:0 0 0 2px #814623,0 0 12px #fff8ac}
.water{position:absolute;font:italic 600 14px var(--serif);color:#0d4356;transform:translate(-50%,-50%);white-space:nowrap}
footer{padding:13px 0 0;color:var(--dim);gap:14px;font-size:12px}
#level{color:#d8b576;letter-spacing:1.5px;text-transform:uppercase;font-size:10px;font-weight:650}
#caption{flex:1;white-space:nowrap;text-overflow:ellipsis;overflow:hidden}
#help{color:var(--gold)}
aside{width:clamp(280px,22vw,355px);background:linear-gradient(155deg,#1d393d,#10262d 36%,#0a1e26);border:1px solid var(--line);box-shadow:inset 0 0 0 3px #0e2328;margin-bottom:3px}
#nearby{margin-top:8px;font-size:13px;color:var(--foam)}
#nearby summary{cursor:pointer}
#nearby[open]{max-height:118px;overflow:auto}
#nearby button{display:block;text-align:left;padding-top:7px;color:var(--gold)}
#title{padding:21px 20px 14px;position:relative}
h1,h2,h3,p{margin:0}
h1,h2,h3{font:normal 29px/1.12 var(--serif);color:#ffe7b3;margin:6px 0}
#title p,dialog p,.detail p,.target p{font-size:13px;color:#b6cac4;margin-top:7px}
#tabs{margin:0 15px;border-bottom:1px solid var(--line)}
#tabs button{padding:10px 4px;flex:1;color:#94aaa9;border-bottom:2px solid transparent;font-size:13px;white-space:nowrap}
#tabs button[aria-pressed=true]{color:var(--gold);border-color:var(--gold)}
#book{container-type:size;flex:1;overflow:auto;scrollbar-color:#826e49 #0c2127;scrollbar-width:thin;padding:8px 14px 14px}
#book small{margin:12px 4px 7px;color:#bb9c6a;letter-spacing:1.8px}
.row{width:100%;justify-content:start;text-align:left;gap:11px;padding:8px 6px;border-bottom:1px solid #87b4a317;color:#f5e8cb}
.row:hover,.row.over,.row.chosen{background:#588a802e;color:#ffe397}
.row .name{flex:1;font:17px/1.12 var(--serif)}
.row em,.target em,#follow em,.detail em{font:12px/1.35 system-ui;color:var(--dim);display:block;margin-top:4px}
.badge{width:31px;height:31px;background:#183338;color:var(--gold);border-color:#b3966266}
.badge .icon{width:16px;height:16px}
.here{color:#76e3d1!important}
.hot{color:#ffd063!important}
.row>.icon{width:14px;color:#809b94}
#follow{border-top:1px solid var(--line);padding:14px 18px;background:#082026b8;line-height:1.25}
#follow button{width:100%;text-align:left;justify-content:flex-start;font:17px var(--serif);gap:12px;color:#f3d9a1}
#follow .icon{color:var(--gold)}
#follow span{flex:1}
#follow small{font-size:9px;letter-spacing:1.6px;margin-bottom:3px}
.target,.detail{display:block;border-bottom:1px solid var(--line);padding:13px 5px}
.target h3,.detail h3{font-size:21px}
.target.focus,.detail{border-left:2px solid #dfb465;padding:12px;background:#21393a}
.waylist{margin-top:10px;font:13px/1.45 system-ui;color:#dbe9df}
.waylist summary{cursor:pointer;color:#a6d9cd}
.waylist summary:hover{color:#fff3cb}
.waylist[open]{max-height:min(235px,26vh);overflow:auto;padding-right:5px}
.waylist div{display:flex;gap:8px;justify-content:space-between;border-top:1px solid var(--line);margin-top:5px;padding-top:4px}
.waylist b{white-space:nowrap;color:var(--gold);font-weight:500}
.pair{gap:8px;flex-wrap:wrap;margin-top:10px}
.pair button{font-size:12px;color:var(--gold);border:1px solid var(--line);padding:6px 9px;border-radius:3px}
.pair button:hover{background:#2b4a49}
#book .empty{color:var(--dim);padding:12px 5px;line-height:1.55}
.waylist svg{display:block;width:100%;margin:7px 0;border:1px solid #977658;border-radius:4px;background:#19374a}
dialog{max-width:560px;padding:30px}
dialog p{font-size:15px;line-height:1.55;margin-top:12px}
dialog form{float:right}
dialog::backdrop{background:#061218c9}
@media(max-height:800px){header{height:65px}#title{padding:14px 16px 9px}#title h1{font-size:25px}#title p{margin-top:5px}#follow{padding:10px 15px}.row{padding-block:6px}}
@media(max-width:1250px){header{gap:8px;padding:0 14px}#brand{font-size:19px;padding-right:12px;gap:4px}#brand svg{width:35px}#brand small{letter-spacing:2px}main{padding-inline:13px;gap:13px}#locate{padding:9px}#tools button{padding-inline:9px}nav button,nav strong{font-size:16px}nav{gap:3px}}
.tag{min-width:2px;min-height:2px}
#options p{color:var(--dim);font-size:12px;padding:8px 8px 4px;margin:6px 0 0;border-top:1px solid var(--line)}


#loose{position:absolute;bottom:10px;left:10px;max-width:90%;display:flex;align-items:center;gap:8px;z-index:5;overflow:auto;background:#10252ad9;border-radius:4px;padding:8px}
#loose:empty{display:none}
#loose .tag{position:relative;transform:none;display:flex;min-width:fit-content;font-size:13px;font-weight:400;padding-right:6px}
#loose .quest{right:-2px;top:-2px}
#loose small{letter-spacing:1px;flex-shrink:0}
#board.busy #map{opacity:.3;pointer-events:none}
#board.busy #map *{pointer-events:none}
#book,.name,#follow,#title{overflow-wrap:anywhere}
/* Atlas IV · the sheet stays mounted while its right margin changes. */
.screen{min-width:0;min-height:0}
header{height:56px;padding-inline:16px;gap:12px}
#back .icon{transform:rotate(90deg)}
#previous,#back{color:var(--gold);flex:none}
#previous:disabled{display:none}
#shortcuts{display:flex;gap:4px;overflow:auto;scrollbar-width:thin}
#shortcuts button{white-space:nowrap;color:var(--gold);padding-inline:9px}
#shortcuts button:hover{background:#173139}
#search{display:block;color:var(--ink);font:14px system-ui;background:#081b22;padding:9px 13px;border:1px solid var(--line);border-radius:4px;min-width:0;margin:9px 13px 0}
#search:focus{outline:1px solid var(--foam)}
#search::placeholder{color:var(--dim)}
aside{width:clamp(314px,24vw,375px)}
#title{padding:15px 16px 10px;max-height:39%;overflow:auto;scrollbar-width:thin;flex:none}
#title h1{font-size:clamp(22px,1.9vw,29px)}
#title p{margin-top:5px}
#tabs{margin-inline:10px}
#tabs button{padding:9px 4px;flex:auto;font-size:12px}
#confirm{border-top:1px solid var(--line);padding:9px 12px;color:var(--dim);font-size:11px;display:flex;align-items:center;gap:13px}
#confirm label{display:flex;align-items:center;gap:4px;color:var(--ink);font-size:13px;cursor:pointer}
#confirm input{accent-color:var(--foam)}
#follow{padding:10px 15px}
#follow span{min-width:0;white-space:nowrap;text-overflow:ellipsis;overflow:hidden}
#book{min-height:65px}
#grounds{margin:5px 13px 0;padding:5px 9px;border-radius:4px;color:var(--gold);font:14px var(--serif);background:#253e3c}
#grounds .icon{width:17px;height:17px}
#grounds[aria-expanded=true]{background:#365653}
.grounds-filter{display:flex;gap:4px;margin-bottom:5px}
.grounds-filter button,#more-grounds{flex:1;padding:6px 2px;background:#1a3539;color:var(--ink);border-radius:4px;font-size:12px}
.grounds-filter button:hover,#more-grounds:hover{background:#315553}
.grounds-filter button[aria-pressed=true]{color:#10262d;background:var(--gold)}
#more-grounds{width:100%;margin-block:7px}
.ground .badge{width:34px;flex:none;font-size:12px}
#book summary,#title summary{color:var(--foam);cursor:pointer;padding:5px 0;font-size:13px}
#book details.branch{padding-left:12px;border-left:1px solid var(--line)}
#book details.branch>summary{color:var(--gold);font:17px/1.3 var(--serif)}
#dismiss,#star,.toQuest{font-size:13px;color:var(--gold);padding:7px}
#star[aria-pressed=true]{color:#ffe28c}
.detail #star{float:right;font-size:22px;border:1px solid var(--line);border-radius:50%;width:34px;height:34px}
.note{font-size:12px;line-height:1.45;color:#afc5bf;margin:5px 0}
#book [data-explore]{padding:7px 9px;margin:2px 6px 3px 0;border:1px solid var(--line);border-radius:4px;font-size:13px}
#book [data-explore]:hover{background:#588a802e}
#book [data-scout] .badge{flex:none}
.trip{margin-top:9px}
.trip button{display:flex;gap:7px;width:100%;padding:10px 12px;text-align:left;justify-content:start;background:linear-gradient(#2b5553,#173638);border-radius:4px;color:#dcfff8;border:1px solid #6f9c8b;font-size:13px}
.trip button:not(:disabled):hover{background:#386b60}
.trip b{margin-left:auto;white-space:nowrap;color:#ffe1a3}
.trip span{min-width:0;overflow-wrap:anywhere}
.trip .note{font-size:11px;margin-bottom:10px}
#map .neighbor{fill:#071a20;fill-opacity:.51;stroke:#c6a566;stroke-width:1.4}
.edge{color:#f9e9c7;padding:6px 9px;border:1px solid #b1b2939c;box-shadow:0 2px 6px #0006;background:#10292fe8;border-radius:20px;z-index:3;font-size:14px}
.edge i{color:#8ed6ca;font:12px system-ui}
.edge span{overflow:hidden;text-overflow:ellipsis}
.edge:hover,.edge.over{border-color:var(--gold);background:#285052}
.inside :is(#labels,#loose,#map,#leaders){visibility:hidden}
#vault{position:absolute;inset:0;overflow:auto;z-index:8;cursor:auto;touch-action:auto;background:radial-gradient(ellipse,#344341,#14252a 75%);scrollbar-width:thin}
#vault svg{position:absolute;inset:0;width:100%;height:100%;stroke:#e2c586;fill:none;stroke-width:2}
#vault .bed{stroke:#05202a;stroke-width:10}
#vault .floor{stroke:#9c8770;stroke-width:4}
#vault .pavers{stroke:#443828;stroke-width:4;stroke-dasharray:3 8}
#vault .trace{stroke:none}
#vault .is-return .trace{stroke:#85efdb;stroke-width:3}
#vault .is-barred path{stroke:#d57353}
#vault button,#vault small{position:absolute}
#vault small{padding:9px 16px;border-top:1px solid var(--line);width:100%;color:#e2bd82}
#vault button{transform:translate(-50%,-50%);border:1px solid #d5b879;border-radius:6px;background:#1a2829;box-shadow:inset 0 0 0 3px #122026,0 6px 18px #041215b8;font:17px var(--serif);width:min(27%,172px);padding:12px}
#vault button.chosen,#vault button:hover{background:#285456;border-color:#fff1b1}
@media(max-width:1100px){
 header{height:47px;gap:6px;padding-inline:10px}
 #brand div,#filter .icon,#locate .icon{display:none}
 #tools{gap:4px}
 #tools button,#shortcuts button{padding-inline:6px;font-size:12px}
 #shortcuts{max-width:39%}
 main{padding:9px;gap:11px}
 aside{width:288px}
 #tools{margin-bottom:8px}
 #tools .icon{width:16px}
 #tabs button{font-size:11px}
}
@media(max-height:650px){
 #title{max-height:35%;padding-block:6px}
 #title h1{font-size:21px}
 #follow{padding:6px 11px}
 #follow small{display:none}
 #search{padding-block:5px}
 #confirm{padding-block:5px}
 header{height:44px}
 #brand svg{height:34px}
}
</style><div class="screen">
<header>
 <div id="brand"><svg viewBox="-35 -35 70 70" width="49" height="49" aria-hidden="true">
 <defs><g id="needle"><path d="M0 -34L6 -6 0 0 -6 -6Z" fill="#ffe59e"/><path d="M0 -34L6 -6 0 0Z" fill="#ac7541"/></g>
 <g id="rose"><circle r="25" fill="#0c2028" stroke="#cfac66"/><circle r="21" fill="none" stroke="#b48149" stroke-dasharray="1 3"/>
 <path d="M-19 -19 0 -8 19 -19 8 0 19 19 0 8 -19 19 -8 0Z" fill="#acdaC9" stroke="#366769"/>
 <use href="#needle"/><use href="#needle" transform="rotate(90)"/><use href="#needle" transform="rotate(180)"/><use href="#needle" transform="rotate(270)"/><circle r="5" fill="#152931" stroke="#e9b869" stroke-width="2"/></g></defs>
 <use href="#rose"/></svg><div>Avereth<small>World atlas</small></div></div>
 <button id="previous" title="Previous view" aria-label="Previous view"></button>
 <button id="back" title="Up one level" aria-label="Back"></button>
 <nav id="crumbs" aria-label="Map path"></nav>
 <button id="locate">My location</button>

</header>
<main>
 <section id="chart">
  <div id="tools">
   <div id="modes"></div><div id="shortcuts"></div>
   <div id="display">
    <button id="filter" aria-expanded="false">Filter</button>
    <div id="options" hidden></div>
   </div>
   <div id="zoom"><button id="minus" aria-label="Zoom out">−</button><button id="scale" title="Full map (0)">100 %</button><button id="plus" aria-label="Zoom in">+</button></div>
   <button id="expand" title="Toggle book (L)" aria-label="Toggle book"></button>
  </div>
  <div id="board" tabindex="0" aria-label="Map. Scroll or press plus and minus to zoom. Drag or use arrow keys to pan.">
   <svg id="map" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" stroke-linecap="round" stroke-linejoin="round"></svg>
   <div id="unfold"></div><svg id="leaders"></svg><div id="labels"></div>
   <div id="vault" hidden></div><div id="loose"></div><div id="ornament"></div><div id="tip" hidden></div>
  </div>
  <footer><span id="level"></span><span id="caption" aria-live="polite"></span><button id="help">Help</button></footer>
 </section>
 <aside>
  <section id="title"></section>
  <div id="tabs"><button id="places">Map</button><button id="tree">Places</button><button id="routes">Routes</button><button id="history">History</button><button id="quests">Objectives</button></div>
  <input id="search" type="search" autocomplete="off" placeholder="Find a place, district or shop…" aria-label="Search atlas">
  <button id="grounds" aria-expanded="false" aria-controls="book" hidden>Hunting grounds</button>
  <section id="book"></section>
  <div id="confirm" hidden><label><input id="quiet" type="checkbox">Stealth</label>Travel starts when you send.</div>
  <div id="follow"></div>
 </aside>
</main>
<dialog id="guide"><form method="dialog"><button>Close</button></form>
<small>At the map table</small><h2>Using the atlas</h2>
<p>Choose a region, symbol or entry. Go back via the path bar. Scroll to zoom, drag to pan, 0 to reset, Esc to close and L to toggle the book.</p>
<p><b>Turquoise</b> marks Alaric’s location. <b>Gold diamonds</b> mark active quests. Numbers group quests by destination. Highlight one under Objectives. A dashed gold line shows an agreed route.</p>
<p>Visit a realm to unlock its map. Symbols at the edge have no exact location. Routes lists travel options. Places includes known dungeon rooms and unmapped addresses. Click a neighboring area to center it.</p>
<p>Browsing costs no time and does not move you.</p></dialog></div>`;
