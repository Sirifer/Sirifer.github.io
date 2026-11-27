# 法语发音室 · Atelier phonétique

面向中文学习者的法语音标点读网页。纯静态 HTML/CSS/JavaScript，可直接部署到 GitHub Pages，无需构建，也不需要 API 密钥。

- 传统 36 音教学体系，按口元音、鼻元音、辅音、半元音分类
- 72 个例词，含国际音标、中文释义、常见拼写和发音提示
- 法语女声例词音频随网页提供，支持正常/慢速播放
- 音标按钮播放独立的 IPA 单音示范，单词按钮播放例词
- 搜索音标、法语词或中文；听读进度保存在当前浏览器
- 手机和电脑适配，键盘可操作，Esc 停止播放

## 使用与发布

本地预览：在此目录运行 `python3 -m http.server 8765`，然后打开 http://localhost:8765 。

GitHub Pages：上传本目录到仓库，选择 Settings → Pages → Deploy from a branch → main / root。也可将整个目录放入已有 Pages 站点的 `french-phonetics/` 子目录。

音频使用相对路径，适用于个人站点和项目站点。例词音频总大小不足 1 MB，另附独立 IPA 示范音频。音频下载失败时会尝试设备自带法语语音；没有法语语音时显示重试提示。

## 内容与音频

音标体系参考[法国教育部门 36 音教学表](https://prim61.ac-normandie.fr/IMG/pdf/guide_phonologie_1172414.pdf)，发音提示和页面文字为本项目编写。

/ɑ/ 和 /a/、/œ̃/ 和 /ɛ̃/ 在部分现代口音中合并。广式音标保留教学区分；合成例词语音可能体现合并，不应作为这两组对立音的唯一训练材料。/ŋ/ 为外来词补充音，未计入传统 36 音。

独立 IPA 录音来源和开放许可见 credits.html 与 audio/ipa/credits.json；/ɛ̃/ 使用单音感叹词 hein 的合成发音。部分辅音示范带辅助元音。例词音频由 Microsoft Edge 法语声音 fr-FR-DeniseNeural 合成，非真人教学录音。重新生成需 Python 的 `edge-tts` 包和 Node.js：`python3 scripts/generate-audio.py`。生成脚本仅用于维护，访问网页时不会执行。
