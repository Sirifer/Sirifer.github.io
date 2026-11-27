// Traditional 36-phoneme teaching inventory. Transcriptions use broad IPA.
window.PHONEMES = [
['i','oral','闭前不圆唇元音','嘴角向两侧展开，舌位高，保持音质稳定，不要滑向其他元音。','i, î, y',[['lit','li','床'],['ami','ami','朋友']]],
['e','oral','半闭前不圆唇元音','嘴微张，嘴角展开，保持一个音，不滑向 /i/。','é, -er, -ez',[['été','ete','夏天'],['café','kafe','咖啡']]],
['ɛ','oral','半开前不圆唇元音','比 /e/ 张口更大，舌位稍低。','è, ê, ai, ei',[['mère','mɛʁ','母亲'],['neige','nɛʒ','雪']]],
['a','oral','开前不圆唇元音','自然张口，舌头平放，嘴唇不收圆。','a, à',[['chat','ʃa','猫'],['table','tabl','桌子']]],
['ɑ','oral','开后不圆唇元音','张口，舌位比 /a/ 靠后；不少现代口音与 /a/ 合并。','â, 部分 a',[['pâte','pɑt','面糊；意大利面'],['âme','ɑm','灵魂']]],
['ɔ','oral','半开后圆唇元音','嘴唇收圆，但比 /o/ 张得更开。','o（常见于闭音节）',[['porte','pɔʁt','门'],['pomme','pɔm','苹果']]],
['o','oral','半闭后圆唇元音','嘴唇收圆向前，保持口型，不拖成双元音。','eau, au, ô',[['eau','o','水'],['vélo','velo','自行车']]],
['u','oral','闭后圆唇元音','嘴唇收圆前突，舌位高而靠后。','ou, où, oû',[['loup','lu','狼'],['roue','ʁu','轮子']]],
['y','oral','闭前圆唇元音','先摆 /i/ 的舌位，再收圆嘴唇，舌头不后退。','u, û',[['lune','lyn','月亮'],['rue','ʁy','街道']]],
['ø','oral','半闭前圆唇元音','保持 /e/ 的舌位，将嘴唇收圆。','eu, œu',[['feu','fø','火'],['deux','dø','二']]],
['œ','oral','半开前圆唇元音','保持 /ɛ/ 的舌位，将嘴唇收圆；比 /ø/ 更开。','eu, œu',[['fleur','flœʁ','花'],['sœur','sœʁ','姐妹']]],
['ə','oral','法语弱读 e（schwa）','嘴唇略收圆，舌位居中偏前；常接近 /ø/ 或 /œ/，随口音而变，在语流中有时省略。','e（非重读）',[['le','lə','定冠词'],['demain','dəmɛ̃','明天']]],
['ɑ̃','nasal','开后鼻化元音','口腔与鼻腔同时出气，不在结尾加 /n/。','an, am, en, em',[['sans','sɑ̃','没有'],['enfant','ɑ̃fɑ̃','孩子']]],
['ɛ̃','nasal','前部鼻化元音','口型较开，气流经过鼻腔，结尾不收成 /n/。','in, im, ain, ein',[['pain','pɛ̃','面包'],['matin','matɛ̃','早晨']]],
['ɔ̃','nasal','后部圆唇鼻化元音','嘴唇收圆，声音带鼻腔共鸣。','on, om',[['nom','nɔ̃','名字'],['bon','bɔ̃','好的']]],
['œ̃','nasal','前部圆唇鼻化元音','圆唇并鼻化；不少法国本土口音与 /ɛ̃/ 合并。','un, um',[['un','œ̃','一；一个'],['parfum','paʁfœ̃','香水']]],
['p','consonant','清双唇塞音','双唇闭合再放开，送气较轻，声带不振动。','p, pp',[['papa','papa','爸爸'],['poupée','pupe','玩偶']]],
['b','consonant','浊双唇塞音','双唇闭合再放开，声带振动。','b, bb',[['bébé','bebe','婴儿'],['robe','ʁɔb','连衣裙']]],
['t','consonant','清齿音（齿—齿龈塞音）','舌尖或舌叶接触上门齿背面及其附近，再放开；送气较轻，不要读成字母名称 té。','t, tt, th',[['tête','tɛt','头'],['tasse','tas','杯子']]],
['d','consonant','浊齿音（齿—齿龈塞音）','舌尖或舌叶接触上门齿背面及其附近，再放开，声带振动；不要读成字母名称 dé。','d, dd',[['dos','do','背'],['date','dat','日期']]],
['k','consonant','清软腭塞音','舌后部抬起阻住气流，再放开，送气较轻。','c, qu, k',[['cou','ku','脖子'],['carte','kaʁt','卡片；地图']]],
['ɡ','consonant','浊软腭塞音','舌后部抬起再放开，声带振动。','g, gu',[['gare','ɡaʁ','车站'],['guitare','ɡitaʁ','吉他']]],
['f','consonant','清唇齿擦音','上齿轻触下唇，让气流擦过，声带不振动。','f, ff, ph',[['fille','fij','女孩'],['photo','foto','照片']]],
['v','consonant','浊唇齿擦音','口型同 /f/，同时让声带振动。','v, w（部分词）',[['vie','vi','生活；生命'],['livre','livʁ','书']]],
['s','consonant','清齿龈擦音','舌头靠近齿龈，气流从中间擦过，不振动声带。','s, ss, c, ç',[['sac','sak','包'],['poisson','pwasɔ̃','鱼']]],
['z','consonant','浊齿龈擦音','口型同 /s/，同时让声带振动。','z, 元音间的 s',[['zéro','zeʁo','零'],['maison','mɛzɔ̃','房子']]],
['ʃ','consonant','清龈后擦音','嘴唇略前突，舌头稍后缩，声带不振动。','ch, sh',[['chou','ʃu','卷心菜'],['chaud','ʃo','热的']]],
['ʒ','consonant','浊龈后擦音','口型同 /ʃ/，同时让声带振动。','j, g + e/i/y',[['jour','ʒuʁ','天；日'],['rouge','ʁuʒ','红色的']]],
['m','consonant','双唇鼻音','闭上双唇，声带振动，让气流从鼻腔出来。','m, mm',[['mot','mo','词'],['maman','mamɑ̃','妈妈']]],
['n','consonant','齿龈鼻音','舌尖抵住上齿附近，气流从鼻腔出来。','n, nn',[['nez','ne','鼻子'],['banane','banan','香蕉']]],
['ɲ','consonant','硬腭鼻音','舌面前部贴近硬腭，鼻腔出气，读成一个音。','gn',[['agneau','aɲo','羔羊'],['montagne','mɔ̃taɲ','山']]],
['l','consonant','齿龈边音','舌尖抵住上齿龈，气流从舌头两侧通过。','l, ll',[['lait','lɛ','牛奶'],['balle','bal','球']]],
['ʁ','consonant','小舌音（法语 r）','舌根靠近小舌，气流可有轻微摩擦；摩擦强弱随语境变化，不必用力挤喉，也不要求每次都颤动小舌。','r, rr',[['rat','ʁa','老鼠'],['Paris','paʁi','巴黎']]],
['j','glide','硬腭半元音','从 /i/ 的舌位快速滑向后面的元音，不单独成音节。','y, i, ill',[['yeux','jø','眼睛'],['pied','pje','脚']]],
['ɥ','glide','唇硬腭半元音','从 /y/ 的圆唇舌位快速滑向后面的元音。','u + 元音',[['nuit','nɥi','夜晚'],['huit','ɥit','八']]],
['w','glide','唇软腭半元音','从 /u/ 的圆唇舌位快速滑向后面的元音。','ou + 元音, oi',[['oui','wi','是；对'],['oiseau','wazo','鸟']]]
].map(([ipa, group, name, tip, spelling, words], i) => ({id: i + 1, ipa, group, name, tip, spelling, sound: `audio/ipa/${String(i + 1).padStart(2,'0')}.${[14,33,35].includes(i+1)?'mp3':i===15?'wav':'ogg'}`, words: words.map(([word, phonetic, meaning], j) => ({word, phonetic, meaning, audio: `audio/${String(i + 1).padStart(2,'0')}-${j + 1}.mp3`}))}));

// Contextual realizations: these notes distinguish French phonemes from generic IPA sounds.
const SOUND_REVIEW = {
  5: {note: '传统 /ɑ/；部分现代口音中，pâte、âme 的元音与 /a/ 合并。'},
  12: {file: '12-fr.ogg', note: '圆唇示范 [ø̞~œ̝]，表示法语 /ə/ 的一种音质，并非唯一读法。'},
  14: {file: '14-human.wav', note: '真人鼻元音示范；气流通过鼻腔，结尾不加 n 或 ng。'},
  16: {note: '传统 /œ̃/；部分现代口音中，un、parfum 的元音与 /ɛ̃/ 合并。'},
  19: {file: '19-dental.ogg', note: '采用齿音示范 [t̪]；留意舌头与上门齿附近的接触。'},
  20: {file: '20-dental.ogg', note: '采用齿音示范 [d̪]；接触位置同 /t/，声带振动。'},
  33: {note: '这是小舌擦音示范；实际法语 r 也可更柔和，不用模仿夸张的摩擦。'}
};
for (const p of window.PHONEMES) {
  const review = SOUND_REVIEW[p.id];
  p.soundNote = review?.note || '';
  if (review?.file) p.sound = `audio/ipa/${review.file}`;
}
