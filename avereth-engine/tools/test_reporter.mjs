// One compact record per phase. Preserve individual failures and skip reasons.
import path from 'node:path';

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
        problems.push({
            file, line: data.line, name: data.name,
            status: data.skip ? 'skip' : data.todo ? 'todo' :
                ['cancelledByParent', 'aborted', 'testTimeoutFailure'].includes(err?.failureType) ? 'cancelled' : 'failed',
            reason: String(data.skip || data.todo || err?.cause?.stack || err?.stack || 'no diagnostic').slice(0, 1800),
        });
    }
    yield JSON.stringify({ files: [...files], counts, problems });
}
