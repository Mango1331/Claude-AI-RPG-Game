import {content as c} from './tests/v4/chain_lib.js';
import {stage} from './tests/helpers/stage_browser.js';
import {recruit,train} from './tools/sim/k5/fixtures.mjs';
const m=recruit(c,false);
const cases={zero:{chat:[],state:structuredClone(m.s)}};
for (let i=1;i<=3;i++){train(c,m,i);cases['at'+i]={chat:[],state:structuredClone(m.s)}}
const after=[];
const {page,open}=await stage({after:f=>after.push(f)},cases);
const click=selector=>page.locator(selector).filter({visible:true}).first().click({timeout:2000});
try{
 page.setDefaultTimeout(2500);await page.setViewportSize({width:1024,height:900});
 for (const k of ['zero','at1','at3']){await open(k);await click('[data-avs-open="growth"]');const opts=page.locator('[data-a="offers"]').filter({visible:true}).first();await opts.waitFor();console.log(k,await opts.innerText());await opts.click();await page.waitForTimeout(300);const b=page.getByRole('button',{name:/^Link /});console.log('choices',await b.allTextContents());console.log((await page.locator('.bb-scroll').allTextContents()).join(' ').slice(0,480));await page.screenshot({path:'/tmp/333-'+k+'.png'});}
}finally{for(const f of after)await f()}
