// Loopback only. No campaign, provider, ST server or writable routes.
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {gunzipSync} from 'node:zlib';
import {extname,resolve} from 'node:path';
import {fileURLToPath} from 'node:url';
import {foldChat} from '../../src/host.js';
import {loadProductContent} from '../../tests/helpers.js';
import {duel} from '../stage_gallery/duels.mjs';

const root=new URL('../../',import.meta.url);
const {scenarios}=JSON.parse(gunzipSync(await readFile(new URL('tests/ui/fixtures/scenarios.json.gz',root))));
const scenes={guild:'s02_gildenbrett',lane:'s01_stadt',gate:'s09_party',watch:'s10_charakter',
    cave:'s06_dungeon',market:'s08_handel',company:'s07_kampf',road:'s05_pulse_halt'};
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.json':'application/json',
    '.png':'image/png','.webp':'image/webp','.jpg':'image/jpeg','.svg':'image/svg+xml','.wav':'audio/wav','.woff2':'font/woff2'};
export async function lab(port=0,product=root,transform){
    const c=await loadProductContent();
    const server=createServer(async(req,res)=>{
        try{
            const host='127.0.0.1:'+server.address().port;
            if(req.headers.host!==host || req.method!=='GET')throw Error();
            let {pathname:path}=new URL(req.url,'http://'+host);
            if(path==='/')path='/tools/living_stage/index.html';
            if(path.startsWith('/sample/')){
                const id=path.slice(8);
                let sample;
                if(id==='duel' || id==='steel'){
                    const {api:{state,receipt}}=id==='duel'?duel(c,'mage.flame_lance',{scene:'forest'}):
                        duel(c,'warrior.basic_attack',{scene:'road'});
                    sample={chat:[],state,receipt};
                }else if(id==='seal' || id==='trade' || id==='contract'){
                    const [key,i]=id==='trade'?['s08_handel',23]:id==='seal'?['s02_gildenbrett',9]:['s01_stadt',13];
                    const {chat}=scenarios[key];
                    sample={chat:chat.slice(0,i),state:foldChat(chat,i+1).state,
                        receipt:{before:foldChat(chat,i).state,events:chat[i].extra.avereth.events}};
                }else if(Object.hasOwn(scenes,id)){
                    const {chat}=scenarios[scenes[id]];
                    sample={chat,state:foldChat(chat).state};
                }else throw Error();
                res.writeHead(200,{'Content-Type':'application/json'}).end(JSON.stringify(sample));
                return;
            }
            const mime=types[extname(path)];
            if(!mime || !/^\/(?:src\/|content\/|tools\/living_stage\/|style\.css$)/.test(path))throw Error();
            const files=path.startsWith('/src/') || path==='/style.css' ? product : root;
            const file=new URL('.'+path,files);
            if(!file.href.startsWith(files.href))throw Error();
            const data=await readFile(file);
            res.writeHead(200,{'Content-Type':mime}).end(transform?transform(path,data):data);
        }catch{res.writeHead(404).end();}
    });
    await new Promise((ok,fail)=>server.once('error',fail).listen(port,'127.0.0.1',ok));
    return {url:'http://127.0.0.1:'+server.address().port,close(){server.close();server.closeAllConnections();}};
}
if(process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url))console.log((await lab(39299)).url);
