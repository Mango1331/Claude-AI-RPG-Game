// One compact record per phase. Preserve individual failures and skip reasons.
// Testarchitektur 2.0 (GPT-Gegenreview TA2-01): each failure carries a structured signature without absolute paths –
// error name and code, assertion operator, actual and expected value, and the line of the test file where it failed –
// so that a known failure (tests/suite.json "bekannte_fehler") is recognised only as exactly that failure.
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const value = (v) => {
    if (v === undefined) return '(undefined)';
    try { const s = JSON.stringify(v); return s !== undefined && s.length <= 500 ? JSON.parse(s) : String(s ?? v).slice(0, 200); }
    catch { return String(v).slice(0, 200); }
};
const escape = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** The signature of one failure: what failed and where in the test file, never an absolute path. */
export function signature(err, file, rel) {
    const e = err?.cause ?? err;
    if (!e || typeof e !== 'object') return { error: typeof e, message: String(e).slice(0, 200) };
    const sig = { error: e.name ?? null, code: e.code ?? null };
    if (e.code === 'ERR_ASSERTION') Object.assign(sig, { operator: e.operator ?? null, actual: value(e.actual), expected: value(e.expected) });
    else sig.message = String(e.message ?? '').slice(0, 200);
    if (file) {
        const at = new RegExp(`(?:${escape(pathToFileURL(file).href)}|${escape(file)}):(\\d+):\\d+`).exec(String(e.stack ?? ''));
        sig.at = at ? `${rel}:${at[1]}` : null;
    }
    return sig;
}

export default async function* report(source) {
    const files = new Set(), problems = [];
    let counts;
    for await (const { type, data } of source) {
        if (type === 'test:summary' && !data.file) counts = data.counts;
        if (!['test:pass', 'test:fail'].includes(type)) continue;
        const file = path.relative(process.cwd(), data.file || '').replaceAll('\\', '/');
        files.add(file);
        if (type === 'test:pass' && !data.skip && !data.todo) continue;
        const err = data.details?.error;
        const status = data.skip ? 'skip' : data.todo ? 'todo' :
            ['cancelledByParent', 'aborted', 'testTimeoutFailure'].includes(err?.failureType) ? 'cancelled' : 'failed';
        problems.push({
            file, line: data.line, name: data.name, status,
            ...(status === 'failed' ? { signature: signature(err, data.file, file) } : {}),
            reason: String(data.skip || data.todo || err?.cause?.stack || err?.stack || 'no diagnostic').slice(0, 1800),
        });
    }
    yield JSON.stringify({ files: [...files], counts, problems });
}
