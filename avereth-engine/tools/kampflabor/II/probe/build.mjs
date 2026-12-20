// Build-only dependency webpack 5.105.4. No fetch, remote scripts or runtime dependencies.
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {readFileSync,writeFileSync,mkdtempSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {resolve} from 'node:path';
import {gzipSync} from 'node:zlib';
import {load,ROOT} from '../../../sim/combat.mjs';
import {fighters,sample,sites} from './aufbau.mjs';

const webpack=createRequire(import.meta.url)('webpack');
const dir=fileURLToPath(new URL('.',import.meta.url));
const dest=mkdtempSync(resolve(tmpdir(),'avereth-ufer-'));
const read=name=>readFileSync(name,'utf8');
const readData=n=>JSON.parse(read(resolve(ROOT,'content',n)));
const pack={manifest:readData('manifest.json')};
for (const [k,v] of Object.entries(pack.manifest.files)) pack[k]=readData(v);
const c=await load(),data={pack,sites,fighters,samples:{}};
for (const scene in sites) for (const hero in fighters) for (const q of !['barbed','frost'].includes(hero)?['common','fine']:['common']) {
    data.samples[[scene,hero,q]]=sample(c,scene,hero,q);
}
const compiler=webpack({context:dir,mode:'production',devtool:false,entry:'./app.mjs',target:'web',
    optimization:{minimize:false},performance:{hints:false},output:{path:dest,filename:'app.js'},
    plugins:[new webpack.optimize.LimitChunkCountPlugin({maxChunks:1})]});
await new Promise((ok,fail)=>compiler.run((err,stats)=>{
    compiler.close(()=>{});
    if (err || stats.hasErrors()) return fail(err||Error(stats.toString({all:false,errors:true})));
    ok();
}));
const code='window.labor='+JSON.stringify(data)+';\n'+read(resolve(dest,'app.js'));
const bundle=gzipSync(code,{level:9}).toString('base64');
writeFileSync(resolve(dir,'../Spielprobe.html'),read(resolve(dir,'rahmen.html')).replace('BUNDLE_GZIP',bundle));
console.log('Spielprobe.html',bundle.length,'bytes base64');
