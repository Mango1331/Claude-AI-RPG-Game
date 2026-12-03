/** "4.3.0-c.6.6.130" -> [4, 3, 0, 6, 6, 130], compared numerically; null when unreadable. */
export function parseBuild(version) {
    const m = /^(\d+)\.(\d+)\.(\d+)-c\.(\d+)\.(\d+)\.(\d+)$/.exec(String(version ?? ''));
    return m ? m.slice(1).map(Number) : null;
}

export function compareBuilds(a, b) {
    for (let i = 0; i < Math.max(a.length, b.length); i++) if ((a[i] ?? 0) !== (b[i] ?? 0)) return (a[i] ?? 0) - (b[i] ?? 0);
    return 0;
}

/** The campaign.started record of the chat, read from the stored record itself: an edited greeting (its text no longer
 * matching the record) must not hide which protocol the campaign was started on. */
export function campaignStart(chat) {
    for (const m of chat) {
        const e = (m?.extra?.avereth?.events || []).find((x) => x?.t === 'campaign.started');
        if (e) return e.d || {};
    }
    return null;
}

const COMPACT_SINCE = parseBuild('4.3.0-c.6.6.284');

export function compactCampaign(chat) {
    const start = campaignStart(chat);
    const build = parseBuild(start?.engine_version);
    return start?.runtime === 'v4' && !!build && compareBuilds(build, COMPACT_SINCE) >= 0;
}
