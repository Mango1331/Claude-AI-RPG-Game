import {lastDose} from './tests/v4/k_last_dose_lib.js';
import {HALL} from './tests/v4/chain_lib.js';
import {stage} from './tests/helpers/stage_browser.js';
const {g,foe,person}=await lastDose({style:'bow',seed:21});
await g.player('#party help '+person+' -> '+HALL);
const after=[];
const {page,open}=await stage({after:f=>after.push(f)},{first:{chat:g.chat,state:g.state()}});
const show=async(name)=>{await page.waitForTimeout(320);console.log(name,(await page.locator('#avs-stage').innerText()).slice(-895));if(name)await page.screenshot({path:'/tmp/333-'+name+'.png'})};
const click=async selector=>page.locator(selector).filter({visible:true}).first().click({timeout:2000});
try{
 page.setDefaultTimeout(2500);
 await page.setViewportSize({width:760,height:900});
 await open('first');
 for (const width of [760,1440]) { await page.setViewportSize({width,height:900});await open('first');await click('[data-avs-open="fight"]');await click('[data-avs-action*="twin_shot"]');await click('[data-avs-figure="'+foe+'"]');await show('shot'+width);await click('[data-avs-group="steps"]');await click('[data-avs-action="move:closer"]');await show('in'+width);console.log(await page.locator('#send_textarea').inputValue());}
}finally{for(const f of after)await f()}
