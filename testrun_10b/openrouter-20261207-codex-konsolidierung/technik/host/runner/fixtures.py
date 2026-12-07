"""Build browser fixtures from the archived pre-input chat and recorded physical replies."""
import json, lzma, sys
from pathlib import Path
src, dest=map(Path,sys.argv[1:3])
def fixture(name,rid,n):
 run,=(src/rid).glob('20*')
 rows=lambda name:[json.loads(s) for s in (run/name).read_text().splitlines() if s]
 chat=[m for m in rows('chat.jsonl') if not m.get('chat_metadata')]
 idx=[i for i,m in enumerate(chat) if m.get('is_user')][n-1]
 replies=[{'role':c['role'],'text':c['response']['choices'][0]['message']['content']} for c in rows('chat-completions.jsonl') if c['turn']==n and c.get('response',{}).get('choices')]
 data={'run':rid,'turn':n,'prefix':chat[:idx],'input':chat[idx]['mes'],'answers':replies}
 (dest/(name+'.json.xz')).write_bytes(lzma.compress(json.dumps(data,ensure_ascii=False).encode(),preset=2))
for name,rid,n in [('wage','A1-19015',60),('prewage','A1-19015',59),('absent','A1-19015',54)]:fixture(name,rid,n)
