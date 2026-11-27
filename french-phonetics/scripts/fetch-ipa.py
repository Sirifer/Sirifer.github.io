"""Fetch freely licensed IPA samples and preserve per-file attribution."""
import json, pathlib, subprocess, urllib.parse, html, re, concurrent.futures
ROOT=pathlib.Path(__file__).resolve().parents[1]
names=['Close front unrounded vowel','Close-mid front unrounded vowel','Open-mid front unrounded vowel','Open front unrounded vowel','Open back unrounded vowel','Open-mid back rounded vowel','Close-mid back rounded vowel','Close back rounded vowel','Close front rounded vowel','Close-mid front rounded vowel','Open-mid front rounded vowel','Mid-central vowel','Open back unrounded nasal vowel','Open-mid front unrounded nasal vowel','Nasalised open-mid back rounded vowel','Open-mid front rounded nasal vowel','Voiceless bilabial plosive','Voiced bilabial plosive','Voiceless alveolar plosive','Voiced alveolar plosive','Voiceless velar plosive','Voiced velar plosive','Voiceless labiodental fricative','Voiced labiodental fricative','Voiceless alveolar sibilant','Voiced alveolar sibilant','Voiceless palato-alveolar sibilant','Voiced palato-alveolar sibilant','Bilabial nasal','Alveolar nasal','Palatal nasal','Alveolar lateral approximant','Voiced uvular fricative','Palatal approximant','Voiced labial-palatal approximant','Voiced labio-velar approximant']
titles=['File:'+n+'.ogg' for n in names]
titles[13]='File:Fr-hein.ogg'
titles[15]='File:Œ̃ IPA.wav'
titles[34]='File:LL-Q150 (fra)-WikiLucas00-IPA ɥ.wav'
url='https://commons.wikimedia.org/w/api.php?'+urllib.parse.urlencode(dict(action='query',format='json',titles='|'.join(titles),prop='imageinfo',iiprop='url|extmetadata'))
r=json.loads(subprocess.check_output(['curl','-sS','--fail','--retry','2',url]))
pages={p['title']:p for p in r['query']['pages'].values()}
(ROOT/'audio/ipa').mkdir(exist_ok=True)
def clean(s):return html.unescape(re.sub('<[^>]+>','',s))
credits=[]
work=[]
for i,title in enumerate(titles,1):
    p=pages.get(title)
    if not p or 'imageinfo' not in p: print('MISSING',i,title,flush=True);continue
    info=p['imageinfo'][0];meta=info.get('extmetadata',{})
    credit={k:clean(meta.get(k,{}).get('value','')) for k in ['Artist','Credit','LicenseShortName','LicenseUrl','UsageTerms']}
    credit.update(id=i,title=title,source=info['descriptionurl'],url=info['url'].split('?')[0],local=f'audio/ipa/{i:02}'+pathlib.Path(title).suffix,modified=False)
    credits.append(credit);work.append(credit)
def download(c):
    dest=ROOT/c['local']
    if dest.exists() and dest.stat().st_size>1000:return
    subprocess.run(['curl','-sS','--fail','--retry','2','--retry-delay','3','--connect-timeout','15','--max-time','45',c['url'],'-o',str(dest)],check=True)
    print('OK',c['id'],flush=True)
(ROOT/'audio/ipa/credits.json').write_text(json.dumps(credits,ensure_ascii=False,indent=2))
for c in work:
    try:download(c)
    except Exception as e:print('FAILED',c['id'],str(e),flush=True)
