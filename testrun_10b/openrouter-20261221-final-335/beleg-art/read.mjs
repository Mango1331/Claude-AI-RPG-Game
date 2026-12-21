import fs from 'node:fs';
import {gunzipSync} from 'node:zlib';
import path from 'node:path';
import assert from 'node:assert/strict';
export const load = name=>import(path.resolve('src',name+'.js'));
const {loadContentPack}=await load('content');
const {foldChat}=await load('host');
export const content=await loadContentPack(async name=>JSON.parse(fs.readFileSync(path.resolve('content',name),'utf-8')));
export function read(campaign,m){
  const filename=path.resolve(process.env.D2||'/workspace/explorer/testrun_10b/openrouter-20261221-d2-extractor','kampagnen',campaign,'tape.jsonl.gz.raw.jsonl.gz');
  const chat=gunzipSync(fs.readFileSync(filename)).toString().trimEnd().split('\n').slice(1,m+2).map(x=>JSON.parse(x));
  const {state:s,errors}=foldChat(chat);
  assert.deepStrictEqual(errors,[]);
  return {s,chat};
}
