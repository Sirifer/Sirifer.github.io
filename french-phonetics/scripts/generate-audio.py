"""Generate bundled French example-word audio. Requires edge-tts and Node.js."""
import asyncio, json, pathlib, subprocess, sys
# Optional local dependency directory for the build environment.
import os
if os.environ.get('FRENCH_TTS_DEPS'):
    sys.path.insert(0, os.environ['FRENCH_TTS_DEPS'])
import edge_tts
ROOT = pathlib.Path(__file__).resolve().parents[1]
items=json.loads(subprocess.check_output(['node','-e',"global.window={};require('./data.js');console.log(JSON.stringify(window.PHONEMES))"],cwd=ROOT))
async def main():
    sem=asyncio.Semaphore(4)
    async def generate(word):
        path=ROOT/word['audio']
        if path.exists() and path.stat().st_size>1000:return
        async with sem:
            for attempt in range(3):
                try:
                    await edge_tts.Communicate(word['word'],'fr-FR-DeniseNeural',rate='-10%').save(str(path))
                    print(path.name,flush=True)
                    return
                except Exception:
                    if attempt==2:raise
                    await asyncio.sleep(2)
    await asyncio.gather(*(generate(w) for p in items for w in p['words']))
    await generate({'word':'hein','audio':'audio/ipa/14.mp3'})
asyncio.run(main())
