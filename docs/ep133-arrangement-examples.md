# EP-133 K.O. II 编曲实例参考

> 搜集日期：2026-12-20（新加坡时间）
> 用途：给 EP-133 模拟器的「编曲实例」和真机练习提供可拆解的编曲参考。
> 原则：只收录能打开、能核对的来源；来源里没有写的 BPM、分组或 Pattern 一律不补。凡是本文作者根据来源整理出的练习步骤，都标注「整理建议」。
> [打开模拟器](https://paulzheng116.github.io/TE-Simulator/) → 编曲实例。12 首原创示例和 12 首鼓谱改编示例均在 `composer.js` 的 `examples` 数组中。

## 目录

1. [先记住 EP-133 的编曲结构（官网）](#1-先记住-ep-133-的编曲结构官网)
2. [官网编曲实例](#2-官网编曲实例)
3. [X 上的编曲 / 演奏实例](#3-x-上的编曲--演奏实例)
4. [GitHub 开源项目里的鼓点与编曲模板](#4-github-开源项目里的鼓点与编曲模板)
5. [和模拟器现有编曲实例对照](#5-和模拟器现有编曲实例对照)
6. [在模拟器和真机上拆解练习的通用步骤](#6-在模拟器和真机上拆解练习的通用步骤)
7. [模拟器接入说明](#7-模拟器接入说明)
8. [链接核验记录](#8-链接核验记录)

---

## 1. 先记住 EP-133 的编曲结构（官网）

来源：[Workflow](https://teenage.engineering/guides/ep-133/workflow)

- **Project（项目）**：正在做的一首曲子。机器里有 9 个项目。
- **Group（组）**：一组采样，每组 12 个垫。每个项目有 A、B、C、D 四组。
- **Pattern（模式）**：每组最多 99 个 Pattern，每个最长 99 小节。
- **Scene（场景）**：四个组各自选一个 Pattern 组合起来，就是一个场景，相当于歌曲的一段（前奏、主段……）。每个项目最多 99 个场景。
- **Song position（歌曲位置）**：把场景按顺序排进 1–99 个位置，就是整首歌。

**Commit（提交）**：按 SHIFT + MAIN，把当前场景保存下来，并复制出下一个场景。官网说它适合「先存下喜欢的版本，再去做变化」，也可以在叠加新声音前先 commit，一层层搭出歌曲结构。见 [Commit](https://teenage.engineering/guides/ep-133/workflow#6.1-commit)。

**Song mode（歌曲模式）**：按住 MAIN 再按 ENTER 进入歌曲列表。SHIFT + A 添加位置，SHIFT + − / + 改这个位置播放的场景，SHIFT + PLAY 从头播放。见 [Song mode](https://teenage.engineering/guides/ep-133/modes#8.3.1-song-mode)。

**官方推荐的四组分工**：[Get started](https://teenage.engineering/guides/ep-133/get-started) 建议 A 组放鼓，B 组放贝斯，C 组放旋律，D 组放 loop 和采样（先空着，后面再录）。官网也说明这个分工可以随意改。

---

## 2. 官网编曲实例

### 2.1 官方「从零做一首 beat」流程（实时录音版）

来源：[Get started · 7.1 Make a beat from scratch](https://teenage.engineering/guides/ep-133/get-started#7.1-make-a-beat-from-scratch)

官方把一首曲子拆成下面几层，每加一层就 commit 一次：

| 步骤 | 官方做法 | 对应组 |
| --- | --- | --- |
| 1 | 按住 MAIN + 1–9 选一个空项目。出厂时项目 1–5 已经装了音色，6–9 是空的。 | — |
| 2–3 | 在 SOUND 模式用 − / + 给垫分配音色，按上面的 A 鼓 / B 贝斯 / C 旋律 / D 采样分工。 | A–D |
| 4 | 按 MAIN 回到主界面。 | — |
| 5 | RECORD → PLAY，听四拍预备拍后敲鼓。录完按 SHIFT + MAIN commit。 | A |
| 6 | Pattern 默认 1 小节，按住 RECORD 再按 + 可以加长。 | — |
| 7–8 | 选 B 组，按 KEYS 把垫变成琴键，先跟着鼓练贝斯，再录进去，然后 commit。 | B |
| 9–10 | C 组同样用 KEYS 录旋律，然后 commit。 | C |
| 11–13 | D 组按 SAMPLE，用内置麦克风或线路输入录一段采样，再加进节奏。 | D |
| 14 | 按 FX，推子调各组送到主效果的量，− / + 切换效果。 | — |
| 15 | 播放时按住 FX 再按垫，加入 Punch-in FX 做现场变化。 | — |
| 16 | SHIFT + MAIN commit，复制场景后继续做下一段。 | — |

- BPM / 风格：官方没有指定。
- 编曲要点：每一层（鼓 → 贝斯 → 旋律 → 采样）录完都 commit 一次，于是每个场景都比上一个多一层。这正好对应模拟器「编曲实例」里逐段打开 A/B/C/D 组的做法。
- 整理建议：在真机上照这个顺序做一遍，记下每次 commit 后的场景号，再进歌曲模式把场景按顺序排好，就能得到「逐层叠加」的完整结构。

### 2.2 官方「逐步写入」版：四拍底鼓 + 反拍军鼓

来源：[Get started · 7.2 Sequencing a beat from scratch](https://teenage.engineering/guides/ep-133/get-started#7.2-sequencing-a-beat-from-scratch)

官方在这一节直接给出了两个最基础的鼓型名称和位置：

- **Four on the floor（四拍底鼓）**：底鼓放在 1.1.1 / 1.2.1 / 1.3.1 / 1.4.1，也就是 16 步里的第 **1、5、9、13** 步。
- **Back beat（反拍军鼓）**：军鼓放在 1.2.1 和 1.4.1，也就是第 **5、13** 步。

```
步   1  2  3  4  5  6  7  8  9 10 11 12 13 14 15 16
底鼓 x  .  .  .  x  .  .  .  x  .  .  .  x  .  .  .
军鼓 .  .  .  .  x  .  .  .  .  .  .  .  x  .  .  .
```

同一节还讲了：

- 写入方法：按住 SHIFT + − 回到 1.1.1，按住 RECORD 再按垫写入当前步，用 − / + 前后移动。
- **步进单位**：按 TIMING 转 X，默认 1/16，可选 1/8、1/8T、1/16、1/16T、1/32 等。
- **Swing**：按 TIMING 转 Y。官网注明步进单位和 swing 只对之后录的音生效，不会改变已经录好的音。
- **Note repeat**：按住 TIMING 再按垫，按当前步进单位连续重复，适合快速录镲。

### 2.3 速度、效果与 Punch-in FX

- **速度**：[Tempo](https://teenage.engineering/guides/ep-133/modes#8.4-tempo)。按 TEMPO 转 X 调 BPM，旋钮范围 60–180，直接输入数字可以到 40–399。连按 TEMPO 可以打拍测速。按住 SAMPLE + TEMPO 可以从线路输入或麦克风听出外部音乐的速度并跟上。
- **Punch-in FX 2.0**：[Effects · 11.7](https://teenage.engineering/guides/ep-133/effects#11.7-punch-in-fx)。按住 FX 时，垫就变成 Punch-in 效果，用来快速给节奏做变化；效果对按压力度有反应，也可以叠加。

### 2.4 出厂工程、音色包与 EP Sample Tool

- 官方指南只说明出厂时**项目 1–5 装有音色、6–9 为空**（见 2.1），**没有公开这些出厂项目的 Pattern、BPM 或场景编排**，所以本文不列出任何出厂工程的鼓点。
- [EP Sample Tool](https://teenage.engineering/apps/ep-sample-tool)：官方网页工具，用来上传、下载、删除采样，也可以恢复出厂音色。它是网页应用，需要浏览器运行。
- [Downloads · EP–133](https://teenage.engineering/downloads/ep-133)：目前只提供系统更新（最新 2.6，2026-12-04）。官方下载页上的音色包是给 EP–2350、OP–XY、OP–1、PO-33、PO-32 的，**没有 EP-133 专用的官方音色包**。
- 「Champions」在官网指的是 2025-04-09 发布的 OS 2.0「champions update」，不是艺术家工程包。见 [What's new](https://teenage.engineering/guides/ep-133/whats-new)。

---

## 3. X 上的编曲 / 演奏实例

说明：X 上能搜到的 EP-133 内容大多是**演奏视频**，帖子文字只写了风格，没有写出 BPM、分组或 Pattern。下面只记录帖子原文里写明的信息，没有看视频去推断参数。日期按帖子发布时间换算成新加坡时间。

### 3.1 @vjekoslav182 的 KO2 beat 系列

这位作者持续发布 EP-133 KO II 的 beat 视频，并在标题里标明风格，适合当作「同一种机器能做出哪些风格」的听感参考。

| 帖子 | 日期（SGT） | 原文风格 | 备注 |
| --- | --- | --- | --- |
| [beat 150](https://x.com/vjekoslav182/status/2133706845965394075) | 2026-12-18 | indie rock | |
| [beat 149](https://x.com/vjekoslav182/status/2132619828401787145) | 2026-12-15 | hyper pop | |
| [beat 148](https://x.com/vjekoslav182/status/2131532423745675325) | 2026-12-12 | eurobeat | |
| [beat 147](https://x.com/vjekoslav182/status/2130446240273899830) | 2026-12-09 | weird | |
| [beat 146](https://x.com/vjekoslav182/status/2129358195386675294) | 2026-12-06 | electro | |
| [beat 145](https://x.com/vjekoslav182/status/2128271082947850561) | 2026-12-03 | electro | |
| [beat 144](https://x.com/vjekoslav182/status/2127188234178265378) | 2026-11-30 | electro | 这一系列里点赞最多 |
| [FX 演奏](https://x.com/vjekoslav182/status/2126065252865614064) | 2026-11-27 | — | 原文：playing with the FX on the EP-133 KO II |
| [Draft techno](https://x.com/vjekoslav182/status/2119918957050368048) | 2026-11-10 | techno | |
| [DnB 加长版](https://x.com/vjekoslav182/status/2119558602805608675) | 2026-11-09 | dnb | |
| [earth 2026 (dnb)](https://x.com/vjekoslav182/status/2117072308460552635) | 2026-11-02 | dnb | |
| [dnb on the KO2](https://x.com/vjekoslav182/status/2104775836490764676) | 2026-09-29 | dnb | |
| [Amen breaking](https://x.com/vjekoslav182/status/2101785722466230424) | 2026-09-21 | Amen break | 碎拍类参考 |
| [Glitchy electro，出厂音色](https://x.com/vjekoslav182/status/2101174449542443157) | 2026-09-19 | glitchy electro | 原文说明用的是 factory sounds |
| [Jungle](https://x.com/vjekoslav182/status/2100441248775712910) | 2026-09-17 | jungle | |
| [Glitchy breakbeat，出厂音色](https://x.com/vjekoslav182/status/2099722446756790492) | 2026-09-15 | glitchy breakbeat | 原文说明用的是 factory sounds |
| [FX + 出厂音色](https://x.com/vjekoslav182/status/2099360135990878580) | 2026-09-14 | — | 原文：Playing around with the fx + factory sounds |

### 3.2 其他作者

| 帖子 | 作者 | 日期（SGT） | 内容 |
| --- | --- | --- | --- |
| [#ep133 beat I made at 5am](https://x.com/fuzzytincan/status/2129670143261216861) | @fuzzytincan | 2026-12-07 | 一段 EP-133 beat 视频 |
| [New Beats（EP-133 + SP-303）](https://x.com/electric_EK/status/2126628217243242972) | @electric_EK | 2026-11-28 | EP-133 搭配 Roland SP-303 |
| [New Beats（EP-133 + MS-1）](https://x.com/electric_EK/status/2124088292228682015) | @electric_EK | 2026-11-21 | EP-133 搭配 Roland MS-1 |
| [EP-133 + SP-404MKII · Sunday Lo-Fi Beats](https://x.com/nikon_fm2/status/2124530122741227968) | @nikon_fm2 | 2026-11-22 | Lo-fi 方向，两台机器搭配 |
| [EP-133 + SP-404 MKII · Saturday Chill Beats](https://x.com/nikon_fm2/status/2131776356677742916) | @nikon_fm2 | 2026-12-12 | Chill 方向 |
| [用 KO2 Jam](https://x.com/ashuinyak/status/2126131527084081342) | @ashuinyak | 2026-11-27 | 日文，KO2 即兴 Jam 视频 |
| [EP133 驱动 FM-1](https://x.com/ryuki_kyoto/status/2132849946667954546) | @ryuki_kyoto | 2026-12-15 | 用 EP-133 通过 MIDI 带动 FM-1 合成器 |

- 整理建议：听这些视频时，先只跟着数底鼓和军鼓落在哪几步，再对照第 4 节的开源鼓点模板，判断它接近哪一种风格。

---

## 4. GitHub 开源项目里的鼓点与编曲模板

### 4.1 DannyDesert/EP133-skill：按风格写好的鼓点模板

- 仓库：[DannyDesert/EP133-skill](https://github.com/DannyDesert/EP133-skill)（MIT）
- 鼓点文件：[references/sample-beats.md](https://github.com/DannyDesert/EP133-skill/blob/main/references/sample-beats.md)
- 这是一个给 Claude Code 用的技能，用来生成 EP-133 的 `.ppak` 工程文件。鼓点文件里用代码写出了各风格的鼓点，时间单位是 tick：一小节 384 tick，一个十六分音符 24 tick。
- 下面的 16 步谱是**按 tick ÷ 24 + 1 换算**出来的。文件没有给 BPM。

**Lo-Fi Hip Hop**（原文说明：带 swing 的慵懒律动和轻击）

```
步     1  2  3  4  5  6  7  8  9 10 11 12 13 14 15 16
底鼓   x  .  .  .  .  .  .  x  x  .  .  .  .  .  .  .
军鼓   .  .  .  .  x  .  .  .  .  .  .  .  x  .  .  .
闭镲   x  .  x  .  x  .  x  .  x  .  x  .  x  .  x  .
```
第 8 步的底鼓是力度较轻的「ghost kick」。镲的奇数八分音符往后偏 4 tick，形成 swing。

**Boom Bap**

```
步     1  2  3  4  5  6  7  8  9 10 11 12 13 14 15 16
底鼓   x  .  .  .  .  .  x  .  x  .  .  .  .  .  x  .
军鼓   .  .  .  .  x  .  .  .  .  .  .  .  x  .  .  .
闭镲   x  .  x  .  x  .  x  .  x  .  .  .  x  .  x  .
开镲   .  .  .  .  .  .  .  .  .  .  x  .  .  .  .  .
```
第 7 步是轻力度底鼓，第 15 步是进入下一小节前的底鼓；第 11 步换成开镲做重音。

**House（四拍底鼓）**

```
步     1  2  3  4  5  6  7  8  9 10 11 12 13 14 15 16
底鼓   x  .  .  .  x  .  .  .  x  .  .  .  x  .  .  .
拍手   .  .  .  .  x  .  .  .  .  .  .  .  x  .  .  .
开镲   .  .  x  .  .  .  x  .  .  .  x  .  .  .  x  .
闭镲   x  x  .  x  x  x  .  x  x  x  .  x  x  x  .  x
```
开镲落在每拍之间的反拍（第 3、7、11、15 步），其余十六分音符用轻力度闭镲补满。

**Trap**

```
步     1  2  3  4  5  6  7  8  9 10 11 12 13 14 15 16
底鼓   x  .  .  .  .  .  .  x  .  .  .  .  x  .  .  .
军鼓   .  .  .  .  x  .  .  .  .  .  .  .  x  .  .  .
拍手   .  .  .  .  x  .  .  .  .  .  .  .  x  .  .  .
闭镲   32 分音符连打，共 32 下，力度逐级递减
```
注意：这个模板的军鼓在第 2、4 拍，和模拟器 Low Orbit 把军鼓放在第 3 拍的半速做法不同，两种都可以试。32 分镲需要在真机上把步进单位改成 1/32，或者用 Note repeat。

**Phonk / Memphis**

```
步     1  2  3  4  5  6  7  8  9 10 11 12 13 14 15 16
底鼓   x  .  .  x  .  .  x  .  x  .  .  x  .  .  x  .
军鼓   .  .  .  .  x  .  .  .  .  .  .  .  x  .  .  .
闭镲   x  x  x  x  x  x  x  x  x  x  x  x  x  x  x  x
牛铃   x  .  .  .  x  .  .  .  x  .  .  .  x  .  .  .
```

**Jungle / Drum & Bass**（原文注明适合 160 BPM 以上，模仿 Amen break 式碎拍）。这里按 32 分音符列出：

```
32分  1  2  3  4  5  6  7  8  9 10 11 12 13 14 15 16 17 18 19 20 21 22 23 24 25 26 27 28 29 30 31 32
底鼓  x  .  .  .  .  .  .  x  x  .  .  .  .  x  .  x  .  .  x  .  .  x  .  .  x  .  .  .  x  .  .  x
军鼓  .  .  .  .  x  .  .  .  .  .  x  .  x  .  .  .  x  .  .  .  x  .  .  x  .  .  x  .  .  x  .  .
闭镲  .  .  x  .  .  .  x  .  .  x  .  x  .  .  x  .  .  x  .  x  .  .  x  .  .  x  .  x  .  .  x  .
```

文件里还有 5 对 4、7 对 4 的复节奏，以及军鼓滚奏、嗵鼓过门的写法，可以在做段落过渡时参考。

### 4.2 kip666/ep133-jam-generator：按风格随机生成节奏

- 仓库：[kip666/ep133-jam-generator](https://github.com/kip666/ep133-jam-generator)（未声明许可证）
- 一个 Python 小程序，通过 USB MIDI 直接驱动 EP-133，按风格随机生成节奏，可导出 .mid。
- 风格：Hard Techno / Industrial、Acid Techno / 303、Nu-Disco / House、Hip-Hop / Boom-Bap、Funk / Breakbeat、Rock / Indie、Odd-Meter / Prog、Chill / Ambient、Wild Random。
- 可调：拍号 4/4、3/4、6/8、5/8、7/8、5/4；长度 1、2、4、8 小节；swing 50%–75%；节奏密度 0.4x–1.5x。
- 它把鼓分配在 MIDI 音符 36 起的 A 组范围（例如 36 底鼓、39 军鼓、38 拍手），贝斯放 48。
- 整理建议：适合听「同一风格每次生成有什么不同」，但生成结果是随机的，不能当作固定谱例。

### 4.3 Choom-engineering/sequenceur-libre-ep133：场景 + 歌曲模式的网页音序器

- 仓库：[Choom-engineering/sequenceur-libre-ep133](https://github.com/Choom-engineering/sequenceur-libre-ep133)（MIT）；在线版：[KO II CHOOM-133](https://choom-engineering.github.io/sequenceur-libre-ep133/)
- 社区做的 Web MIDI 音序器：4 组 × 12 垫，每组 8 个 16 步 Pattern；一个场景给每组各选一个 Pattern，歌曲再把场景按重复次数串起来。这和官网的 Scene / Song 结构一致，可以不用真机先理解场景编排。
- 带 28 个风格配方，会生成完整的四组 Pattern、8 个场景和歌曲，并带上该风格的速度和 swing 范围。部分例子：

| 风格 | BPM 范围 | swing 范围 |
| --- | --- | --- |
| Detroit techno | 124–134 | 0.06–0.16 |
| Acid house | 120–128 | 0.08–0.18 |
| Piano house | 120–126 | 0.04–0.12 |
| Italo disco | 112–124 | 0.04–0.12 |
| Eurobeat | 148–160 | 0 |
| Rolling breaks | 160–172 | 0 |
| Retrowave / punk | 110–165 | 0–0.06 |
| Ambient (airports) | 60–78 | 0–0.06 |

（以上数值直接取自仓库 `js/styles.js`。）

### 4.4 Pocket Operations：按风格分类的 16 步鼓谱集

- 作者 Paul Wenzel，口袋书，[出版页](https://www.lulu.com/shop/paul-wenzel/pocket-operations/paperback/product-1p7rp7wy.html)标注 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)，署名后可以改编。
- 收录两百多个 16 步鼓谱，按风格分章：Electro、House、Miami Bass、Hip Hop、Afro-Cuban、Drum and Bass、EDM、Dub、Reggaeton 等。书里没有 BPM、贝斯和旋律。
- 鼓点数据核对自社区转录的 [dnvsfn/ableton-pocket-operations](https://github.com/dnvsfn/ableton-pocket-operations)，未逐页对照原书。
- 模拟器只取通用风格型，没有采用书中以具体歌曲命名的鼓点。

| 风格 | 底鼓 | 军鼓 / 拍手 | 镲 | 其他 |
| --- | --- | --- | --- | --- |
| UK Garage | 1、11 | 5、13 | 闭镲 3、7、11、15 | 响木 2、8、14 |
| Reggaeton | 1、5、9、13 | 4、7、12、15 | 闭镲为八分音符 | — |
| Bossa Nova | 1、4、5、8、9、12、13、16 | — | 十六分音符 | 响木 1、4、7、11、14 |
| Techno | 1、5、9、13、15 | 5、13 | 闭镲 10，开镲 3、7、11、15 | — |
| Dubstep | 1、4、7、11 | 9 | 闭镲 2、3、7、12、15，开镲 5、14 | — |
| Electro | 1、7、12、14 | 5、13 | —（八分闭镲为本站补充） | — |
| Footwork | 1、4、7、9、12、15 | 13 | 闭镲 3、7、8、11、15 | 响木铺满十六分 |
| Jungle | 1、3、11 | 5、8、10、15 | 闭镲为八分音符，开镲 1 | — |
| Rumba | 1、4、5、8、9、12、13、16 | — | 十六分音符 | 响木 1、4、8、11、13 |
| New Wave | 1、7、9、10 | 5、13 | 闭镲为十六分音符，开镲 3 | — |

### 4.5 风格教程：Jersey Club、Drill、Amapiano、Afrobeats、Disco

这五首是本站原创编排，只参考教程里的常见节奏特征，不是任何一篇教程的完整转录。

| 风格 | 来源里写明的 | 本站自行决定的 |
| --- | --- | --- |
| Jersey Club | [Native Instruments](https://blog.native-instruments.com/jersey-club/)：130–140 BPM；底鼓为两个四分、两个附点八分、一个八分，即第 1、5、9、12、15 步；军鼓 9、12 | 闭镲、贝斯、旋律 |
| Drill | [Native Instruments](https://blog.native-instruments.com/drill)：146 BPM；镲从第 1、4、7 步起按 3、3、2 分组；军鼓第一小节在第 3 拍，第二小节在第 4 拍 | 底鼓 1、8、11，142 BPM |
| Amapiano | [Beats To Rap On](https://beatstorapon.com/blog/how-to-make-amapiano-beat/)：108–115 BPM；收敛的四拍底鼓；十六分沙锤；反拍开镲 | 响木和切分贝斯的步位 |
| Afrobeats | [Audeobox](https://www.audeobox.com/learn/fl-studio/how-to-make-afrobeats-in-fl-studio/)：底鼓落在第 1 拍、第 2 拍后半拍，并以 clave 作主线 | 响木用传统 3-2 son clave（1、4、7、11、13），底鼓 1、7、11 |
| Disco | [Soundbrenner](https://www.soundbrenner.com/blogs/articles/disco-beat)：四拍底鼓；军鼓第 2、4 拍；反拍开镲 | 八度贝斯、短和弦 |

各家教程的步位并不统一，例如 Audeobox 写的 clave 位置就和传统 son clave 不同。

### 4.6 速查与音色参考

- [EP-133 K.O. II Cheat Sheet](https://ep133.joeyh.org/) / [GitHub](https://github.com/josephharrington/ep133-cheatsheet)：非官方速查表，覆盖固件 2.5 的组合键、模式、效果、采样和编曲流程，可搜索、可打印，适合放在机器旁边查。
- [ep133-sounds 在线页](https://codejunkee1.github.io/ep133-sounds/) / [GitHub](https://github.com/codejunkee1/ep133-sounds)：一页列出全部出厂音色，方便给 A、B、C、D 组挑声音。
- [awesome-te](https://github.com/bnjreece/awesome-te)：Teenage Engineering 设备相关工具的汇总目录，里面列了多个 K.O. II 的采样管理和 MCP 工具。
- 工程文件工具：[phones24/ep133-export-to-daw](https://github.com/phones24/ep133-export-to-daw)（把 EP-133 工程导出到 DAW）、[ZacharySBrown/ep133-ppak](https://github.com/ZacharySBrown/ep133-ppak)（用程序生成并载入完整项目）、[garrettjwilke/ep_133_sample_tool](https://github.com/garrettjwilke/ep_133_sample_tool)。这些是工具，不含编曲谱例。

---

## 5. 和模拟器现有编曲实例对照

模拟器「编曲实例」里已有 12 首原创示例和 12 首鼓谱改编示例（`composer.js`）。下面把外部模板和它们放在一起，方便比较同风格的不同写法：

| 风格 | 模拟器示例（BPM） | 模拟器鼓点（步） | 可对照的外部模板 |
| --- | --- | --- | --- |
| Lo-fi | Window Seat（84） | 底鼓 1、7、11；军鼓 5、13；镲 3、7、11、15 | 4.1 Lo-Fi Hip Hop：底鼓 1、8、9 |
| House | Night Bus（124） | 底鼓 1、5、9、13；军鼓 5、13；镲 3、7、11、15 | 2.2 官方四拍底鼓；4.1 House |
| Breakbeat | Paper Planes（104） | 底鼓 1、4、8、11、15；军鼓 5、13 | 3.1 Amen breaking、Glitchy breakbeat 视频 |
| Trap | Low Orbit（144） | 底鼓 1、7、12、15；军鼓 9 | 4.1 Trap：军鼓 5、13 |
| Dub | Palm Shade（76） | 底鼓 9；军鼓 9 | — |
| Synthwave | Afterglow（108） | 底鼓 1、9；军鼓 5、13 | 4.3 Retrowave 配方 |
| Drum & Bass | Switchback（172） | 底鼓 1、11；军鼓 5、13 | 4.1 Jungle / DnB；3.1 DnB 视频 |
| Boom Bap | Dust Jacket（92） | 底鼓 1、7（轻）、9、15；开镲 11 | 4.1 Boom Bap |
| Phonk | Night Shift（132） | 底鼓 1、4、7、9、12、15；牛铃 1、5、9、13 | 4.1 Phonk / Memphis |
| UK Garage | Last Train（132） | 底鼓 1、11；军鼓 5、13；响木 2、8、14；带 swing | 4.4 UK Garage |
| Reggaeton | Side Street（94） | 底鼓 1、5、9、13；军鼓 4、7、12、15 | 4.4 Reggaeton |
| Bossa Nova | Slow Ferry（72） | 响木 1、4、7、11、14；无军鼓 | 4.4 Bossa Nova |
| Techno | Concrete Hall（130） | 底鼓 1、5、9、13、15；开镲 3、7、11、15 | 4.4 Techno |
| Dubstep | Underpass（140） | 底鼓 1、4、7、11；军鼓 9 | 4.4 Dubstep |
| Electro | Arcade Row（116） | 底鼓 1、7、12、14；军鼓 5、13 | 4.4 Electro；3.1 electro 视频 |
| Footwork | Quick Feet（160） | 底鼓 1、4、7、9、12、15；军鼓 13 | 4.4 Footwork |
| Jungle | Green Line（165） | 底鼓 1、3、11；军鼓 5、8（轻）、10（轻）、15 | 4.4 Jungle；4.1 Jungle / DnB |
| Rumba | Corner Table（98） | 响木 1、4、8、11、13；无军鼓 | 4.4 Rumba |
| New Wave | Neon Exit（126） | 底鼓 1、7、9、10；军鼓 5、13 | 4.4 New Wave |
| Jersey Club | Rooftop Gate（136） | 底鼓 1、5、9、12、15；军鼓 9、12 | 4.5 Jersey Club |
| Drill | Grey Morning（142） | 底鼓 1、8、11；军鼓 9 与 13 逐小节交替 | 4.5 Drill |
| Amapiano | Sunday Yard（112） | 轻底鼓 1、5、9、13；响木 4、7、12、15；无军鼓 | 4.5 Amapiano |
| Afrobeats | Market Day（104） | 底鼓 1、7、11；响木 1、4、7、11、13；无军鼓 | 4.5 Afrobeats |
| Disco | Mirror Ball（118） | 底鼓 1、5、9、13；军鼓 5、13；开镲 3、7、11、15 | 4.5 Disco |

---

## 6. 在模拟器和真机上拆解练习的通用步骤

整理建议，按初学者顺序：

1. **先只做鼓**：在模拟器「自由演奏」或真机 A 组，照第 2.2 节先摆好四拍底鼓和反拍军鼓，再换成 4.1 里某个风格的底鼓位置。
2. **加镲**：镲先用八分音符（第 1、3、5……步），再试十六分音符。Lo-fi 和 Boom Bap 可以在真机上加一点 swing。
3. **分组**：按官方分工，B 组贝斯、C 组旋律、D 组采样。在模拟器「编曲实例」里打开「查看 16 步谱例」，对照现有示例的写法。
4. **分段**：模拟器里给前奏、主段、高潮、尾奏分别勾选组。真机上用 SHIFT + MAIN 逐段 commit，再在新场景里按住组键用 − / + 换 Pattern 或空 Pattern。
5. **串成歌**：真机按住 MAIN + ENTER 进入歌曲列表，把场景排进歌曲位置。
6. **加变化**：段落交接处按住 FX + 垫加 Punch-in FX。

---

## 7. 模拟器接入说明

- 如果要把外部模板加进模拟器，`composer.js` 的 `examples` 每一项需要 `title`、`style`、`bpm`、`kick`、`snare`、`hat`、`bass`、`lead`、`sample`、`roots`、`parts` 和中英 `tip`。外部鼓点模板只给了鼓，没有贝斯、旋律和分段，BPM 也没写，直接接入需要自己补这些字段。
- **Boom Bap** 和 **Phonk** 的鼓点按 4.1 接入（[原模板许可](../beats-license.txt)）。92 和 132 BPM、贝斯、旋律、采样位置和分段均为本站试听编排，不代表来源给出的参数。
- **UK Garage、Reggaeton、Bossa Nova、Techno、Dubstep、Electro、Footwork、Jungle、Rumba、New Wave** 的鼓点按 4.4 接入，其余部分同样是本站试听编排。
- 试听会循环播放，尾音叠进下一遍开头。新增示例时，让尾奏和前奏至少共用一组，接回开头才不突兀。
- 切到「编曲实例」，只保留主段的 A 组即可单听鼓点。再打开 B、C、D 组对照完整编排。

---

## 8. 链接核验记录

2026-12-20 用 curl 检查，下列链接均返回 HTTP 200：

- 官网：guides/ep-133 及其 get-started、workflow、modes、buttons-and-combos、effects、play-and-record、functions、how-to、whats-new 页面；apps/ep-sample-tool；products/ep-133；downloads/ep-133。
- GitHub / 项目页：DannyDesert/EP133-skill 及其 sample-beats.md；kip666/ep133-jam-generator；Choom-engineering/sequenceur-libre-ep133 及在线版；josephharrington/ep133-cheatsheet 及 ep133.joeyh.org；codejunkee1/ep133-sounds 及在线页；bnjreece/awesome-te；phones24/ep133-export-to-daw；ZacharySBrown/ep133-ppak；garrettjwilke/ep_133_sample_tool。
- X：第 3 节全部 24 条帖子都通过 X 接口按 ID 读取确认存在，作者和原文一致。

2026-12-23 补充第 4.5 节的 5 个教程链接，均读取过正文。当天复查时 Beats To Rap On 和 Audeobox 返回 200，Native Instruments 和 Soundbrenner 改为拒绝 curl（403），请用浏览器打开。

已排除：`guides/ep-133/sounds`、`guides/ep-133/factory-projects` 返回 404，不存在。
