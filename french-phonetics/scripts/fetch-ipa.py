"""Restore reviewed IPA samples using audio/ipa/credits.json. Python 3 + curl."""
import json, pathlib, subprocess
ROOT = pathlib.Path(__file__).resolve().parents[1]
for item in json.loads((ROOT / 'audio/ipa/credits.json').read_text()):
    dest = ROOT / item['local']
    if dest.exists() and dest.stat().st_size > 1000:
        continue
    dest.parent.mkdir(parents=True, exist_ok=True)
    source = item['url']
    if item['id'] in (33, 35):
        prefix, name = source.rsplit('/', 1)
        source = prefix.replace('/commons/', '/commons/transcoded/', 1) + '/' + name + '/' + name + '.mp3'
    subprocess.run(['curl', '--fail', '-sS', '--retry', '2', '--retry-delay', '3', '--connect-timeout', '15', '--max-time', '45', source, '-o', str(dest)], check=True)
    print(dest.name, flush=True)
