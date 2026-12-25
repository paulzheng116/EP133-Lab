# TE Simulator

**简体中文** · [English](README.en.md)　|　[▶ 在线体验](https://paulzheng116.github.io/TE-Simulator/)

## EP-133 K.O. II

在浏览器里跟着橙色提示敲出第一段节奏，再把循环编成一首短曲，导出 WAV。无需连接 EP–133。

[![跟练课程，认识打击垫](preview.png)](https://paulzheng116.github.io/TE-Simulator/)

## PO 系列

[PO 系列练习模拟器](https://paulzheng116.github.io/TE-Simulator/PO.html) · PO-33 K.O!、PO-12 rhythm、PO-32 tonic。下载 PO.html 即可离线跟练。先点 SOUND 再点数字，按 WRITE 写入，空格播放。PO-33 可导入本地音频。音色和部分效果为网页近似模拟，刷新会清空练习。

| PO-33 K.O! | PO-12 rhythm | PO-32 tonic |
| :---: | :---: | :---: |
| <a href="https://paulzheng116.github.io/TE-Simulator/PO.html#33"><img src="po-33.png" width="220" alt="PO-33 K.O!"></a> | <a href="https://paulzheng116.github.io/TE-Simulator/PO.html#12"><img src="po-12.png" width="220" alt="PO-12 rhythm"></a> | <a href="https://paulzheng116.github.io/TE-Simulator/PO.html#32"><img src="po-32.png" width="220" alt="PO-32 tonic"></a> |

## 快速开始

打开[在线模拟器](https://paulzheng116.github.io/TE-Simulator/)，或[下载项目](https://github.com/paulzheng116/TE-Simulator/archive/refs/heads/main.zip)解压后双击 `EP133.html` 离线使用。首次点击按键后浏览器才会发声。建议用桌面版 Chrome。进入「跟练课程」，按橙色提示操作。点「真机对照」查看本课在硬件上的操作方法。

右上角选择「中文」或「EN」。切换语言保留当前练习、循环和播放状态。浏览器允许本地存储时会记住语言。

## 练习方式

- A–D 切换组。数字键、句点和 Return 对应十二个垫。空格播放或停止，R 录音，K 切换 KEYS。
- 鼠标依次点 RECORD、PLAY 进入四拍预备。逐步写入时，停播后先点 RECORD 再点垫，也可以在键盘上按住 R 敲垫。
- 旋钮可上下拖动或使用滚轮。自由演奏右侧的十六格用于编辑所选垫，底部的十六格显示整段循环。
- 自由演奏首次打开时带入当前课堂循环。之后可以用「载入课堂循环」重新载入。清空、载入示范或课堂循环前会自动保留一份临时备份。切换课程会重置课堂循环，刷新会丢失所有音频和循环。课程完成标记尝试存储在当前浏览器中。
- MIDI 为可选的只读输入。点击「连接 MIDI」后才请求浏览器权限。只处理 EP-133 的 Note On，按 36–83 映射四组。真机音符输出需要另行配置。不会读取设备的音色、项目、模式或功能键，也不会发送 MIDI。无需连接即可练习。

## 按键说明与重置

- 「按键说明 / Controls」进入只读模式。面板和索引里的 34 个控件都能点。按 Esc 或退出说明回到之前的练习。
- 「重置节奏 / Reset beat」选择当前垫、当前组或全部组，立即清除该范围的网页循环音符。用同一菜单恢复最近一次备份。跟练和自由演奏的循环彼此独立。重置课堂音符会让本课提示回到第一步。

## 编曲与导出

![编曲实例，Window Seat 的分段与分组设置](compose.png)

- 「编曲实例 / Compose」提供 Lo-fi、House、Breakbeat、Trap、Dub、Synthwave、Drum & Bass、Boom Bap、Phonk、UK Garage、Reggaeton、Bossa Nova、Techno、Dubstep、Electro、Footwork、Jungle、Rumba、New Wave、Jersey Club、Drill、Amapiano、Afrobeats、Disco 和当前节奏。二十四个示例均为本地合成，每首 40 秒以上，试听时首尾相接循环播放。打开「查看 16 步谱例」可以跟着重建。切换到「当前节奏」时以切入顶部编曲标签时的网页循环为准。
- 选择有使用权的 Mac 音频（最多 50 MB），按秒设置起点和长度（最多 15 秒）。可以试听、保存采样 WAV，或放到编曲副本的 D1。更换 D1 不会改动原循环。每段分别开关组并选小节数。导出立体声 44.1 kHz / 16-bit PCM WAV，末尾留出 1.5 秒淡出。刷新页面前请先保存。
- 点击「真机教程」查看 USB、3.5 mm 和文件传样路线，以及场景编排和 QuickTime 录音方法。网页不会自动抓取系统声音、读取真机项目或替你清空 EP-133。

[编曲参考库](docs/ep133-arrangement-examples.md)收录官方教程、演奏视频和鼓谱。Dust Jacket 与 Night Shift 的鼓点改编自 [DannyDesert/EP133-skill](https://github.com/DannyDesert/EP133-skill/blob/main/references/sample-beats.md)（[MIT](beats-license.txt)）。UK Garage、Reggaeton、Bossa Nova、Techno、Dubstep、Electro、Footwork、Jungle、Rumba、New Wave，以及 PO 系列的十三个示例，鼓点改编自 Paul Wenzel 的 [Pocket Operations](https://www.lulu.com/shop/paul-wenzel/pocket-operations/paperback/product-1p7rp7wy.html)（[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)）。速度、配器和分段由模拟器补充。

## 模拟范围

非官方教学工具。浏览器合成音色，A 组 1、2、3 预设底鼓、军鼓、闭镲。以单小节 4/4、16 步为基础，实时录音自动对齐。KEYS 采用半音阶，SAMPLE 可导入本地短音频（20 MB、15 秒以内），FX 简化为延迟，SHIFT 与 MAIN 组合进行临时循环备份。未仿真完整固件、速度感应、场景、项目存储、麦克风采样和全部组合键。

参考 [入门](https://teenage.engineering/guides/ep-133/get-started)、[模式](https://teenage.engineering/guides/ep-133/modes)、[按键组合](https://teenage.engineering/guides/ep-133/buttons-and-combos)、[MIDI 音符表](https://teenage.engineering/guides/ep-133/system)。图标来自 Lucide，许可见 icons-license.txt。

## 面板来源

机身使用 [teenage engineering EP–133 官方指南](https://teenage.engineering/guides/ep-133) 的[面板 SVG](https://assets.teenage.engineering/_img/69846a42a435315f2920cfd2_opt.svg)，原图归 teenage engineering 所有。透明按键与练习提示叠在原图上，运行时移动原图推子并点亮屏幕数字。屏幕按组别、模式、录放和 MIDI 连接状态点灯，敲垫时音符短闪，播放时右侧圆环按拍推进。灯号为模拟器映射，未覆盖真机全部状态。

## 修改

界面采用 [Astryx](https://github.com/meta/astryx) 浅色设计规范。共享样式在 `theme.css`，产品切换菜单在 `products.js`，EP-133 布局在 `style.css`。修改后运行 `node build.mjs`，重新生成 `EP133.html` 并同步 `PO.html` 内嵌的主题和切换菜单。

真机参考 · [清除音符](https://teenage.engineering/guides/ep-133/play-and-record) / [USB 采样](https://teenage.engineering/guides/ep-133/how-to) / [EP Sample Tool](https://teenage.engineering/apps/ep-sample-tool) / [歌曲模式](https://teenage.engineering/guides/ep-133/modes) / [QuickTime](https://support.apple.com/guide/quicktime-player/record-audio-qtpf25d6f827/mac).

## 开源许可 / License

原创代码采用 [MIT 许可证](LICENSE)。本项目为非官方、非商业练习工具，与 teenage engineering 无隶属关系。

- MIT 许可不涵盖 teenage engineering 的面板图，包括 `panel.svg`、HTML 内嵌副本和截图中的面板。根据[官方条款](https://teenage.engineering/terms-of-service)，商业使用官方素材须取得书面授权。
- PO 系列机身是参照实物重绘的 SVG。MIT 许可不涵盖 teenage engineering 的产品名称、标志和外观设计。
- Lucide 图标遵循[原许可](icons-license.txt)。
