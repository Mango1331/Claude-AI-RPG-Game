import {execFileSync} from 'node:child_process';
const {E}=process.env;
const {createRequestControl}=await import(E+'/src/v4/request_control.js');
const attempts=Array.from({length:32},(_,i)=>({id:String(i),origin_chat:'fixture',phase:'extract',attempt:i+1,status:'terminal'}));
let raw=JSON.stringify({leases:[],attempts}),reads=0,parses=0;
const storage={getItem(){reads++;return raw}};
const parse=JSON.parse;
try{
 JSON.parse=(v,...a)=>{if(v===raw)parses++;return parse(v,...a)};
 const c=createRequestControl({storage});
 for(let i=0;i<100;i++)if(c.blocked('test'))throw Error('false block');
 const fixed={reads,parses};
 raw=JSON.stringify({leases:[{id:'fresh',status:'unknown'}],attempts});
 if(!c.blocked('test'))throw Error('missed update');
 console.log(JSON.stringify({version:execFileSync('git',['rev-parse','HEAD'],{cwd:E,encoding:'utf8'}).trim(),fixed,update:{reads,parses}}));
}finally{JSON.parse=parse}
