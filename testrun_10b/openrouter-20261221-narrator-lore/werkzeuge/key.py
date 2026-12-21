import os,datetime,urllib.request,json
d=json.load(urllib.request.urlopen(urllib.request.Request('https://openrouter.ai/api/v1/key',headers={'Authorization':'Bearer '+os.environ['OPENROUTER_API_KEY']})))['data']
print(json.dumps(dict(time=datetime.datetime.now(datetime.timezone.utc).isoformat(),usage=d['usage'],limit=d['limit'])))
