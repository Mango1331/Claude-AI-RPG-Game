// Bündelt Kern, Planer, Weltauszug, Abenteuerbibliothek und Oberfläche zu einer einzigen, offline lauffähigen HTML-Datei.
// Aufruf: node tools/baue_html.mjs <ziel.html>
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'

const P = new URL('../', import.meta.url)
const lies = p => readFileSync(new URL(p, P), 'utf8')
const entExport = code => code
  .replace(/^import[^\n]*\n/gm, '')
  .replace(/^export (const|function|let|class|async function) /gm, '$1 ')
  .replace(/^export \{[^}]*\};?\n/gm, '')

const welt = JSON.parse(lies('data/welt.json'))
const klein = {
  reiche: welt.reiche, landschaften: welt.landschaften.map(({ id, name, reich, bio, leitfauna }) => ({ id, name, reich, bio, leitfauna })),
  gebiete: welt.gebiete.map(({ id, name, reich, landschaft, habitat, gefahr, eindruck, familie, wege }) => ({ id, name, reich, landschaft, habitat, gefahr, eindruck, familie, wege })),
  siedlungen: welt.siedlungen.map(({ id, name, reich, art, typ, gebiet, zeile, halle, anker }) => ({ id, name, reich, art, typ, gebiet, zeile, halle, anker: halle ? anker : undefined })),
  orte: welt.orte.map(({ id, name, gebiet, art }) => ({ id, name, gebiet, art })), dungeons: welt.dungeons.map(({ id, name, gebiet, inEngine }) => ({ id, name, gebiet, inEngine })),
  wege: welt.wege, monster: welt.monster
}
const module = readdirSync(new URL('abenteuer/', P)).filter(f => f.endsWith('.mjs') && !f.includes('.test.')).sort()
const exporte = code => [...code.matchAll(/^export (?:const|function|let|class|async function) (\w+)/gm)].map(m => m[1])
const bib = module.map(f => { const q = lies('abenteuer/' + f); return `BIB.push((() => {\n${entExport(q)}\nreturn { ${exporte(q).join(', ')} }\n})())` }).join('\n')
const code = [
  `const WELT = ${JSON.stringify(klein)};`, 'const BIB = [];',
  entExport(lies('kern/kern.mjs')), entExport(lies('brett/lagen.mjs')), entExport(lies('brett/planer.mjs')), bib, lies('brett/ui.js')
].join('\n;\n')

const html = `<!doctype html><html lang="de"><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data:">
<title>Avereth · Gildenbrett (Forschungsprototyp)</title>
<style>
:root{color-scheme:dark;--panel:#172020;--gold:#ecc382;--ink:#f6efdb;--dim:#babfb6;--edge:rgba(209,171,106,.28);--jade:#9adebb;--warn:#ffba97;--erz:#b9c8ff}
*{box-sizing:border-box}
body{margin:0;background:radial-gradient(ellipse at 60% 0,#22312f,#090f11 95%);color:var(--ink);font:15px/1.45 system-ui;min-height:100dvh}
header{display:flex;flex-wrap:wrap;align-items:center;gap:10px;padding:12px 18px;border-bottom:1px solid #4d3e28}
header b{font:normal 21px Georgia;color:#f5d399;letter-spacing:.14em;margin-right:auto}
header label{color:var(--dim);font-size:13px}
button,select,input{font:inherit;background:#182120;border:1px solid #836846;color:#ffdd9e;border-radius:5px;padding:6px 10px}
button{cursor:pointer}button:disabled{opacity:.45;cursor:not-allowed}
button.go{background:#2c3a26;border-color:#9fbf7c;color:#e8ffd0}button.warn{border-color:#8a5a45;color:var(--warn)}button.erz{border-color:#5b6a9c;color:var(--erz)}
#status{display:flex;gap:16px;flex-wrap:wrap;padding:6px 18px;color:var(--dim);font-size:13px;font-variant-numeric:tabular-nums}
#meldung{padding:0 18px;min-height:22px;color:var(--jade);font-size:14px}#meldung.warn{color:var(--warn)}
main{display:grid;grid-template-columns:minmax(0,1.35fr) minmax(320px,1fr);gap:16px;padding:10px 18px 24px}
@media(max-width:980px){main{grid-template-columns:1fr}}
section{background:var(--panel);border:1px solid var(--edge);border-radius:10px;padding:14px;box-shadow:0 10px 30px #0a0a0a6b}
#brett{background:linear-gradient(115deg,rgba(103,125,94,.08),transparent 49%),#1a2321}
.brettkopf h2{margin:0;font:normal 22px Georgia;color:#f5d399}.unter{color:var(--dim);font-size:13px}
.hinweis{margin-top:6px;color:var(--warn);font-size:13px}.lage{margin-top:6px;padding:6px 9px;border-left:3px solid var(--gold);background:rgba(246,198,117,.07);font-size:14px}
.karten{display:grid;grid-template-columns:repeat(auto-fill,minmax(205px,1fr));gap:12px;margin:14px 0}
.karte{text-align:left;display:flex;flex-direction:column;gap:3px;background:linear-gradient(180deg,#f3e6c7,#e4d2a8);color:#2b2216;border:0;border-radius:3px;padding:10px 11px 9px;box-shadow:0 6px 14px #00000066;transform:rotate(-.4deg);min-height:168px}
.karte:nth-child(2n){transform:rotate(.5deg)}.karte:hover,.karte.an{outline:3px solid var(--gold);transform:none}
.karte.rar{background:linear-gradient(180deg,#efe2ff,#d9c8ef)}
.kopfzeile{display:flex;gap:6px;align-items:center;font-size:11px;text-transform:uppercase;letter-spacing:.06em}
.slot{background:#5b3d1e;color:#ffe9c4;border-radius:3px;padding:1px 6px}.slot-E .slot{background:#2f5a3a}.slot-R .slot{background:#6b2a22}.slot-K .slot{background:#7a4a14}.slot-S .slot{background:#5a3a7a}
.art{color:#6b5536}.rarzeichen{color:#5a3a7a;font-weight:600}
.titel{font:600 16px Georgia;line-height:1.2}.ort{font-size:12.5px;color:#5c4a32}
.werte{font-size:13px}.stufe{font-weight:700;padding:0 5px;border-radius:3px;background:#d9c49a}.stufe.g3{background:#e0a77a}.stufe.g4{background:#d27b62;color:#fff}
.lohn{font-size:13px;font-variant-numeric:tabular-nums}.dauer{margin-top:auto;font-size:12px;color:#7a6446;font-style:italic}
.fuss{display:grid;gap:4px;font-size:13px;color:var(--dim)}.fuss .ab{color:var(--warn)}
.leer{color:var(--dim)}
#seite{display:grid;gap:16px;align-content:start}
#buch{display:grid;gap:6px}#buch h3{margin:0 0 4px;font:normal 18px Georgia;color:#f5d399}
.eintrag{text-align:left}.eintrag.an{outline:2px solid var(--gold)}
.siegel{font-size:11px;text-transform:uppercase;letter-spacing:.06em;border:1px solid currentColor;border-radius:3px;padding:0 5px}
.s-bereit,.s-erledigt{color:var(--jade)}.s-unerfüllbar,.s-aufgegeben{color:var(--warn)}.s-teilstufe,.s-nur-teilstufe{color:#ffd98a}.s-offen,.s-gelistet{color:var(--dim)}
.dkopf{display:flex;gap:8px;align-items:center}.dkopf h3{margin:0;font:normal 19px Georgia;color:#f5d399}
blockquote{margin:10px 0;padding:8px 11px;border-left:3px solid var(--gold);background:rgba(246,198,117,.06);font-style:italic}
h4{margin:12px 0 5px;color:var(--gold);font-weight:600;font-size:14px}
ul{margin:0;padding-left:0;list-style:none;display:grid;gap:3px}li.ok{color:var(--jade)}li.nein{color:var(--warn)}li small{color:var(--dim)}
.mark{display:inline-block;width:1em}
.klein{font-size:13px;color:var(--dim)}.karte .paar{color:#7a4b12;font-size:12.5px;margin-top:2px}.ergebnis{color:var(--jade)}
.knoepfe{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:10px}
.gruppe{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px}.gruppe h4{width:100%;margin:6px 0 2px}
#protokoll{font-size:13px;max-height:330px;overflow:auto}.msg{padding:3px 0;border-bottom:1px solid #ffffff0d}.msg.antwort{color:#d9dccf}.msg.nein{color:var(--warn)}.msg small{color:var(--dim)}
footer{padding:0 18px 18px;color:var(--dim);font-size:12.5px}
@media(prefers-reduced-motion:reduce){.karte{transform:none}}
</style>
<header><b>AVERETH · GILDENBRETT</b><span id="steuer"></span></header>
<div id="status"></div><div id="meldung" role="status"></div>
<main><section id="brett"></section><div id="seite"><section id="detail"></section><section id="pult"></section><section id="buch"></section><section id="protokoll"></section></div></main>
<footer>Forschungsprototyp, kein Produktcode. Deterministisches Brett ohne Modellaufruf aus Atlasauszug, Engine-Zustand und ${module.length} Abenteuermodulen; Erfüllung über vier Prüffragen (ORT, AUSGANG, SACHE, WAHL) und das Bühnengesetz. Alle Daten lokal, keine Netzwerkzugriffe.</footer>
<script type="module">
${code}
</script>
</html>`
const ziel = process.argv[2] ?? new URL('Gildenbrett.html', P).pathname
writeFileSync(ziel, html)
console.log(`geschrieben: ${ziel} (${(html.length / 1024).toFixed(0)} KB, ${module.length} Module)`)
