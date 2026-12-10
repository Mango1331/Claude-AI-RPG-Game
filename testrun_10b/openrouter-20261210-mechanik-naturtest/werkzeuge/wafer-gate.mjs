// Mechanik-Naturtest: availability gate before a run starts. One tiny request on the fixed route straight to the guard
// (run "preflight", budget group tech, no queue retries). Exit 0 on HTTP 200, 1 otherwise. A pre-generation Wafer refusal
// is free (guard rule); a 200 costs about 0.000002 USD. Used by plan-queue.sh so that a Wafer overload does not burn run ids.
const body = {model:'z-ai/glm-5.3-flash', provider:{order:['wafer/us'], allow_fallbacks:false}, reasoning_effort:'low',
  max_tokens:16, messages:[{role:'user', content:'Reply with OK.'}]};
const t0 = Date.now();
try {
  const r = await fetch('http://127.0.0.1:8791/r/preflight/api/v1/chat/completions', {method:'POST',
    headers:{'content-type':'application/json'}, body:JSON.stringify(body), signal:AbortSignal.timeout(60000)});
  const txt = await r.text();
  let code = ''; try { code = JSON.parse(txt)?.error?.metadata?.provider_error_code || ''; } catch {}
  console.log(`${new Date().toISOString().slice(11,19)} gate ${r.status} ${code} ${Date.now()-t0} ms`);
  process.exit(r.status === 200 ? 0 : 1);
} catch (e) { console.log(`${new Date().toISOString().slice(11,19)} gate error ${e.message}`); process.exit(1); }
