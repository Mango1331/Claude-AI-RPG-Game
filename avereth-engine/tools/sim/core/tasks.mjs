// Task registry of the runner. A task is {run(caseSpec, ctx) → row, summarize?(rows, info), report?(summary, meta)}.
// Every module's task ids are listed here (worker threads import only this file); a config may also name
// "<path relative to tools/sim>#<export>".
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

const SIM = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const TASKS = {
  'core.character': './core/basic_tasks.mjs#character',
  'core.rest': './core/basic_tasks.mjs#rest',
  'tactics.fight': './tactics/tasks.mjs#fightTask',
  'tactics.chain': './tactics/tasks.mjs#chainTask',
  'tactics.crosscheck': './tactics/tasks.mjs#crosscheckTask',
  'travel.journey': './travel/tasks.mjs#journeyTask',
  'econ.career': './econ/tasks.mjs#careerTask',
  'econ.fast': './econ/tasks.mjs#fastTask',
  'progression.build': './progression/tasks.mjs#buildTask',
  'progression.ward': './progression/tasks.mjs#wardTask',
  'adventure.run': './adventure/tasks.mjs#adventureTask',
};

const loaded = new Map();
export async function loadTask(id) {
  if (loaded.has(id)) return loaded.get(id);
  const ref = TASKS[id] || id;
  const [file, name = 'default'] = ref.split('#');
  if (!file.endsWith('.mjs')) throw Error(`unknown task ${id} (known: ${Object.keys(TASKS).join(', ')})`);
  const mod = await import(pathToFileURL(path.resolve(SIM, file)).href);
  const task = mod[name];
  if (!task?.run) throw Error(`task ${id}: ${file} exports no ${name}.run`);
  loaded.set(id, task);
  return task;
}
