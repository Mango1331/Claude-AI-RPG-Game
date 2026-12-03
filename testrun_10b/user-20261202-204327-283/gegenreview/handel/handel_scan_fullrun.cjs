// Counter-review User24: render the REAL trade panel (src/ui_trade.js) in Chromium for the folded state after EVERY
// message M0..M62 and walk every partner x every dropdown source. For each offer source it records the line cards,
// quantity fields, the "Kaufen" button, the hint under it, Verhandeln and "Als freien Text vorbereiten", and then
// tries every enabled quantity field at 1 (best case). Nothing is sent anywhere: submit/draftText/notice are captured.
// Usage: NODE_PATH=/opt/node-tools/node_modules node handel_scan_fullrun.cjs <avereth-engine> <chat.jsonl> > out.json
const { chromium } = require('playwright');
const { serve } = require('./serve.cjs');
const [engine, chatfile] = process.argv.slice(2);
(async () => {
    const server = await serve(engine, chatfile);
    try {
        const browser = await chromium.launch();
        const page = await browser.newPage(); await page.goto('http://127.0.0.1:' + server.address().port);
        const out = await page.evaluate(`(async () => {
            const {foldChat}=await import('/src/host.js');
            const {loadContentPack}=await import('/src/content.js');
            const {installTradePanel}=await import('/src/ui_trade.js');
            const {tradePartners,tradePartnerOrder,selectableLine,localOffers}=await import('/src/trade_input.js');
            const {offerLocationWhy,offerAvailability,purchaseQuantityLimit}=await import('/src/v4/trade.js');
            const content=await loadContentPack(n=>fetch('/content/'+n).then(r=>r.json()));
            const chat=(await (await fetch('/fixture')).text()).trim().split(/\\n/).slice(1).map(l=>JSON.parse(l));
            const main=document.querySelector('main');
            const result=[];
            for (let i=0;i<chat.length;i++) {
                const f=foldChat(chat,i+1), s=f.state;
                const rec={i,user:!!chat[i].is_user,errors:f.errors,failures:f.failures,at:s.scene?.at??null,mode:s.mode,
                    coin_cp:s.entities?.pc?.sheet?.coin_cp??null,present:s.scene?.present??[],partners:tradePartners(s),
                    partner_order:tradePartnerOrder(s),offers_in_state:[],panel:null};
                for (const o of Object.values(s.offers||{})) {
                    rec.offers_in_state.push({id:o.id,status:o.status,seller:o.seller,seller_is_partner:rec.partners.includes(o.seller),
                        at:o.at,canon:!!o.canon,stock:o.stock??null,gate:o.gate??null,bid:!!o.bid,
                        location_why:offerLocationWhy(s,o),availability:offerAvailability(s,o),
                        in_panel:o.status==='open'&&rec.partners.includes(o.seller)&&localOffers(s,o.seller).some(x=>x.id===o.id),
                        lines:o.lines.map(l=>({id:l.id,what:l.what,kind:l.kind,service:l.service??null,qty:l.qty??null,price_cp:l.price_cp??null,
                            terms:l.terms??null,condition:l.condition??null,object:l.object??null,selectable:selectableLine(o,l),
                            qty_limit:purchaseQuantityLimit(s,o,l)}))});
                }
                const box=document.createElement('section'); main.replaceChildren(box);
                const notices=[],submits=[],drafts=[];
                const refresh=installTradePanel(box,{revision:()=>1,live:()=>s,submit:r=>submits.push({kind:r.selection.kind,offer:r.selection.offer??null,rows:r.selection.rows,label:r.label}),
                    draftText:t=>drafts.push(t),notice:r=>notices.push(r)});
                refresh(s,content);
                const details=box.querySelector('details');
                const P={hidden:details.hidden,title:details.querySelector('summary').textContent};
                if (!details.hidden) {
                    details.open=true; details.ontoggle();
                    const [party,source]=box.querySelectorAll('select');
                    const [confirm,ask,free]=box.querySelectorAll('button');
                    const read=()=>({source:source.value,
                        cards:[...box.querySelector('.avereth-quantity-list').children].map(el=>el.tagName==='LABEL'
                            ?{field:true,text:el.firstChild.textContent,max:el.querySelector('input').max,disabled:el.querySelector('input').disabled,value:el.querySelector('input').value}
                            :{field:false,text:el.textContent}),
                        confirm:confirm.textContent,confirm_disabled:confirm.disabled,hint:box.querySelector('output').textContent,
                        verhandeln:{hidden:ask.hidden,disabled:ask.disabled},
                        freitext:{hidden:free.hidden,disabled:free.disabled},purse:box.querySelector('span').textContent});
                    P.default_party=party.value; P.default_source=source.value;
                    P.parties=[];
                    for (const po of [...party.options]) {
                        party.value=po.value; party.onchange();
                        const pr={party:po.value,label:po.text,default_source:source.value,sources:[]};
                        for (const so of [...source.options]) {
                            source.value=so.value; source.onchange();
                            const sr={value:so.value,label:so.text,initial:read()};
                            const fields=[...box.querySelectorAll('input[data-row]')].filter(x=>!x.disabled);
                            if (so.value!=='inventory' && so.value!=='catalog') {
                                sr.try_each_field_qty1=[];
                                for (const fld of fields) {
                                    fld.value='1'; fld.dispatchEvent(new Event('input',{bubbles:true}));
                                    const r=read(); sr.try_each_field_qty1.push({row:fld.dataset.row,confirm:r.confirm,confirm_disabled:r.confirm_disabled,hint:r.hint});
                                    fld.value='0'; fld.dispatchEvent(new Event('input',{bubbles:true}));
                                }
                                // what the two other buttons do in the initial (nothing entered) state
                                const n0=notices.length,s0=submits.length,d0=drafts.length;
                                if (!free.hidden && !free.disabled) free.click();
                                sr.freitext_click={clickable:!free.hidden&&!free.disabled,drafts:drafts.slice(d0),notices:notices.slice(n0)};
                                const n1=notices.length;
                                if (!ask.hidden && !ask.disabled) ask.click();
                                sr.verhandeln_click={clickable:!ask.hidden&&!ask.disabled,submits:submits.slice(s0),notices:notices.slice(n1)};
                                // the confirm button, clicked anyway (it is disabled, so a real click does nothing)
                                const n2=notices.length,s2=submits.length; confirm.click();
                                sr.kaufen_click={submits:submits.slice(s2),notices:notices.slice(n2)};
                            }
                            pr.sources.push(sr);
                        }
                        P.parties.push(pr);
                    }
                    // restore the default view the player sees when he opens the tab
                    party.value=P.default_party; party.onchange(); P.default_view=read();
                }
                rec.panel=P; result.push(rec);
            }
            return result;
        })()`);
        console.log(JSON.stringify({ chromium: browser.version(), states: out }, null, 1));
        await browser.close();
    } finally { server.close(); }
})().catch(e => { console.error(e); process.exit(1); });
