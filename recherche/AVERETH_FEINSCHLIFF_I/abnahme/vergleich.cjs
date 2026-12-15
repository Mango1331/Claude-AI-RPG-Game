const {chromium}=require('playwright'),fs=require('fs'),path=require('path');
// Aus dem jeweiligen avereth-engine-Verzeichnis starten. Benötigt Playwright und Chromium.
const dest=process.env.AVERETH_COMPARISON_DIR||process.cwd();
if(!['vor','nach'].includes(process.argv[2]))throw Error('Aufruf mit vor oder nach');
(async()=>{
const browser=await chromium.launch({executablePath:process.env.AVERETH_CHROMIUM_EXECUTABLE||'/usr/bin/chromium'});
try {
const p=await browser.newPage({viewport:{width:1152,height:428}});
p.on('pageerror',console.error)
await p.route('http://localhost/**',r=>{const key=new URL(r.request().url()).pathname;r.fulfill(key==='/'?{contentType:'text/html',body:'<!doctype html><body></body>'}:{path:path.join(process.cwd(),key)})})
await p.goto('http://localhost/');
await p.evaluate(async()=>{
const {heroHead}=await import('/src/ui/stage/rig-face.js'),{options,paintLook}=await import('/src/ui/stage/look.js')
let html='<style>body{background:#0b1720;color:#ffe1a3;font:17px Georgia;margin:0;padding:16px;text-align:center}section{display:flex;gap:4px}div{flex:1;background:radial-gradient(ellipse at center,#405559,#1b2931);max-width:221px;min-width:0;padding-bottom:8px}h2{font-size:20px;letter-spacing:4px;font-weight:400}</style><h2>AVERETH　◇　'+options.hair.length+' FRISUREN</h2>'
for (let [role,hairColor] of [['mage','chestnut'],['rogue','silver']]){
html+='<section>'+options.hair.map(({id,label})=>'<div><svg viewBox="-61 -54 98 72" stroke-linecap="round" stroke-linejoin="round">'+heroHead(role,(_,x,y,art)=>'<g transform="translate('+x+' '+y+')">'+art+'</g>',paintLook(role,{hair:id,hairColor}))+'</svg>'+label+'</div>').join('')+'</section>'
}
document.body.innerHTML=html})
await p.screenshot({path:path.join(dest,'hair-')+process.argv[2]+'.jpg',type:'jpeg',quality:94,fullPage:true})
await p.evaluate(async()=>{
const {sweep}=await import('/src/ui/stage/combat-fx-ribbon.js')
document.body.innerHTML='<canvas width="1120" height="375"></canvas>';const c=document.querySelector('canvas').getContext('2d')
for(let i=0;i<6;i++){
c.save(); c.translate((i%3)*374,Math.floor(i/3)*188); c.beginPath();c.rect(1,1,370,184);c.clip();c.fillStyle='#192734';c.fillRect(0,0,372,186)
let flight=[.65,.85,1,1,1,1][i],age=[0,0,0,.065,.16,.28][i],r=65,grip={x:83,y:96},tip={x:130+i*1.5,y:[46,72,109,128,134,115][i]};
let targets=[{x:162,y:108},{x:216,y:105},{x:272,y:108}];for (let t of targets){c.beginPath();c.arc(t.x,t.y,23,0,Math.PI*2);c.fillStyle='#46515e';c.fill()}
c.strokeStyle='#fc9';c.lineWidth=3;c.beginPath();c.moveTo(grip.x,grip.y);c.lineTo(tip.x,tip.y);c.stroke()
sweep(c,{fx:'cleave',variant:'falling',parts:{steel:'prism'},colors:['#df5424','#ffad31','#fff6bd'],source:{grip,tip,facing:1},targets,age,flight,r});c.restore()}
})
await p.screenshot({path:path.join(dest,'cleave-')+process.argv[2]+'.jpg',type:'jpeg',quality:92})
}finally{await browser.close()}})().catch(e=>{console.error(e);process.exit(1)})
