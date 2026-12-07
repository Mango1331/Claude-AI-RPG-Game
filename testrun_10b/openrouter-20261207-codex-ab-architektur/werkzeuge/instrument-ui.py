from pathlib import Path
import sys
for name in sys.argv[1:]:
    root=Path(name)/'avereth-engine/tools/st_live/live'
    p=root/'driver.mjs'
    s=p.read_text()
    def change(a,b):
        global s
        assert s.count(a)==1,a
        s=s.replace(a,b)
    change("return { busy, engineBlocked:status?.dataset.blocked", """const el = document.querySelector('#chat .mes[mesid="' + i + '"] .mes_text');
            let visible = el?.getClientRects().length ? el.innerText : '';
            for (const panel of el?.querySelectorAll('details, .avereth-system-panel, .custom-avereth-system-panel, .avereth-board, .custom-avereth-board') || [])
                visible = visible.replace(panel.innerText || '', '');
            const send = document.querySelector('#send_but');
            const input = document.querySelector('#send_textarea');
            return { sampledReply: i, renderedProse: /[\\p{L}\\p{N}]{2}/u.test(visible), sendEnabled: !!(send?.getClientRects().length && getComputedStyle(send).visibility !== 'hidden' && !input?.disabled && !input?.readOnly), busy, engineBlocked:status?.dataset.blocked""")
    change("        const failuresBefore = this.saveFailures.length;", """        this.uiSample = {submittedAt:null, visibleMs:null, usableMs:null};
        const failuresBefore = this.saveFailures.length;""")
    change("        await p.evaluate((t) => { $('#send_textarea').val(t).trigger('input');", """        this.uiSample.submittedAt = Date.now();
        await p.evaluate((t) => { $('#send_textarea').val(t).trigger('input');""")
    change("            if (done) quietSince", """            const elapsed = Date.now() - this.uiSample.submittedAt;
            if (answered && last.lastUser >= before.len && last.sampledReply > last.lastUser && last.renderedProse && this.uiSample.visibleMs === null)
                this.uiSample.visibleMs = elapsed;
            if (answered && last.lastUser >= before.len && done && !last.engineBlocked && last.sendEnabled && !last.dialogs)
                this.uiSample.usableMs ??= elapsed;
            else this.uiSample.usableMs = null;
            if (done) quietSince""")
    p.write_text(s)
    r=root/'run_live.mjs'
    code=r.read_text()
    a='turnsLog.push({ turn, text: d.message, decision: d, decideMs, ...r });'
    assert code.count(a)==1
    r.write_text(code.replace(a,'turnsLog.push({ turn, text: d.message, decision: d, decideMs, ...r, uiSample: driver.uiSample });'))
