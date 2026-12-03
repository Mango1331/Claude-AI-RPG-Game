// The disk projection never changes a live message or a foreign extension's display.
// Only replies carrying the renderer's recipe can give up their derived HTML.
import { compactCampaign } from './campaign_start.js';
import { showPanel } from '../host.js';

function compactRecord(record) {
    if (!record?.reply_view || (!record.panel && !record.hud)) return record;
    const { panel, hud, ...saved } = record;
    return saved;
}

function compactExtra(extra, text) {
    const record = extra?.avereth;
    const saved = compactRecord(record);
    if (record === saved) return extra;
    const result = { ...extra, avereth: saved };
    if (typeof extra.display_text === 'string') {
        const rendered = { mes: text, extra: {} };
        showPanel(rendered, record.panel, record.hud, { playerFacing: true });
        if (extra.display_text === rendered.extra.display_text) delete result.display_text;
    }
    return result;
}

export function persistView(messages) {
    if (!compactCampaign(messages)) return messages;
    let remaining = 20;
    const out = messages.slice();
    for (let index = messages.length - 1; index >= 0; index--) {
        const m = messages[index];
        if (!m || m.is_user || m.is_system) continue;
        const keep = !m.avereth_inactive && !m.avereth_unplayed && remaining > 0;
        if (keep && m.extra?.avereth?.text_hash) remaining--;
        const extra = keep ? m.extra : compactExtra(m.extra, m.mes);
        const swipes = Array.isArray(m.swipe_info) && m.swipe_info.map((swipe, i) => {
            const e = compactExtra(swipe?.extra, m.swipes?.[i]);
            return e === swipe?.extra ? swipe : { ...swipe, extra: e };
        });
        const edits = Array.isArray(m.avereth_edits) && m.avereth_edits.map(edit => {
            const r = compactRecord(edit?.record);
            return r === edit?.record ? edit : { ...edit, record: r };
        });
        if (extra !== m.extra || swipes || edits) out[index] = { ...m, ...(extra !== m.extra && {extra}),
            ...(swipes && {swipe_info: swipes}), ...(edits && {avereth_edits: edits}) };
    }
    return out;
}
