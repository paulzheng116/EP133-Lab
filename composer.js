// This workspace is separate from both the lesson and Free play loops.
const examples=[
  {title:'Window Seat',clipVoice:16,style:'Lo-fi',bpm:84,kick:[1,7,11],snare:[5,13],hat:[3,7,11,15],bass:[[1,0],[7,7],[11,3]],lead:[[3,12],[6,15],[10,19],[15,10]],sample:[1,9],roots:[0,-2,-5,-2],parts:['CD','ABD','ABCD','CD'],
    tip:['截取一声短钢琴和弦，放在每小节第 1 和第 3 拍。听鼓和贝斯先后进入，尾奏只留旋律和采样。','Trim a short piano chord. Play it on beats 1 and 3. Bring in drums and bass, then leave just the melody and sample for the outro.']},
  {title:'Night Bus',leadVoice:15,clipVoice:15,style:'House',bpm:124,kick:[1,5,9,13],snare:[5,13],hat:[3,7,11,15],bass:[[3,0],[7,0],[11,7],[15,10]],lead:[[1,12],[4,19],[7,15],[11,12],[14,19]],sample:[4,12],roots:[0,0,-5,-2],parts:['A','ABD','ABCD','AD'],
    tip:['从本机音乐里切一小段人声，放在第 4、12 步。四拍底鼓保持不变，让贝斯在底鼓之间出现。','Cut a short vocal from your music and trigger it on steps 4 and 12. Keep a four-on-the-floor kick and let the bass answer between kicks.']},
  {title:'Paper Planes',clipVoice:8,style:'Breakbeat',bpm:104,kick:[1,4,8,11,15],snare:[5,13],hat:[1,3,6,7,9,11,14,16],bass:[[1,0],[4,12],[8,10],[11,7]],lead:[[2,19],[7,15],[10,12],[14,10]],sample:[1,7,15],roots:[0,3,0,-2],parts:['BD','AB','ABCD','D'],
    tip:['录一声拍手或敲杯声，切掉前面的空白。第 1、7、15 步触发，最后把鼓和贝斯抽掉，只留下这段声音。','Trim the silence before a clap or glass tap. Trigger it on steps 1, 7 and 15. Drop the drums and bass at the end to expose the sample.']},
  {title:'Low Orbit',style:'Trap',bpm:144,leadVoice:15,clipVoice:10,kick:[1,7,12,15],snare:[9],hat:[1,3,5,7,8,9,11,13,14,15,16],bass:[[1,0],[7,-5],[12,3],[15,7]],lead:[[1,19],[4,15],[7,12],[14,10]],sample:[4,12],roots:[0,0,-2,-5],parts:['C','ABC','ABCD','BC'],
    tip:['军鼓只打第 3 拍，留出半速感。把镲从八分音符加密到最后四步，再用两声短促的人声回应。','Place the snare on beat 3 for a half-time feel. Double the hats on the last beat and answer with two vocal chops.']},
  {title:'Palm Shade',style:'Dub',bpm:76,leadVoice:16,clipVoice:8,kick:[9],snare:[9],hat:[1,3,5,7,9,11,13,15],bass:[[1,0],[4,7],[7,10],[11,7],[14,5]],lead:[[3,12],[7,12],[11,12],[15,12]],sample:[6,16],roots:[0,0,5,3],parts:['B','ABC','ABCD','BD'],
    tip:['让底鼓和军鼓一起落在第 3 拍，和弦只弹反拍。尾奏撤掉鼓组，用短促的敲击声接住贝斯。','Drop the kick and snare together on beat 3. Play short offbeat chords, then leave the bass and percussion alone in the outro.']},
  {title:'Afterglow',style:'Synthwave',bpm:108,clipVoice:16,kick:[1,9],snare:[5,13],hat:[3,7,11,15],bass:[[1,0],[3,12],[5,0],[7,12],[9,0],[11,12],[13,0],[15,12]],lead:[[1,12],[3,15],[5,19],[7,22],[9,24],[11,22],[13,19],[15,15]],sample:[1],roots:[0,-4,3,-2],parts:['CD','AB','ABCD','C'],
    tip:['贝斯在两个八度间交替，旋律先上行再折返。每小节第一拍铺一层长音，尾奏只留琶音。','Alternate bass octaves under a rising and falling arpeggio. Add a sustained sound on beat 1 and let the arpeggio finish alone.']},
  {title:'Switchback',style:'Drum & Bass',bpm:172,leadVoice:15,clipVoice:9,kick:[1,11],snare:[5,13],hat:[1,3,4,7,9,11,12,15],bass:[[1,0],[6,3],[8,0],[11,-5],[14,7]],lead:[[3,19],[8,22],[12,15],[16,17]],sample:[2,6,10,14],roots:[0,0,3,-2],parts:['AD','AB','ABCD','AC'],
    tip:['把第二声底鼓推迟到第 11 步，军鼓稳在第 5、13 步。加入短沙锤，听它如何填满镲之间的空隙。','Delay the second kick until step 11. Keep the snare on 5 and 13, then add a short shaker between the hats.']},
  // Drum patterns adapted from DannyDesert/EP133-skill (see beats-license.txt).
  {title:'Dust Jacket',style:'Boom Bap',template:'skill',bpm:92,clipVoice:16,kick:[1,7,9,15],ghost:7,snare:[5,13],hat:[1,3,5,7,9,13,15],openHat:[11],bass:[[1,0],[7,3],[9,7],[12,5],[15,-2]],lead:[[3,19],[6,15],[10,12],[14,17]],sample:[1,10],roots:[0,0,-5,-2],parts:['AD','AB','ABCD','CD'],
    tip:['先听第 7 步的轻底鼓和第 11 步的开镲，再加贝斯。第 15 步的底鼓把节奏带回下一小节。','Listen for the ghost kick on step 7 and open hat on 11, then add bass. The kick on 15 leads into the next bar.']},
  {title:'Night Shift',style:'Phonk',template:'skill',bpm:132,clipVoice:8,leadVoice:15,kick:[1,4,7,9,12,15],snare:[5,13],hat:Array.from({length:16},(_,i)=>i+1),bell:[1,5,9,13],bass:[[1,0],[4,0],[7,-2],[9,-5],[12,-2],[15,3]],lead:[[2,12],[5,19],[8,13],[11,12],[14,19],[16,15]],sample:[6,14],roots:[0,0,1,-2],parts:['AC','AB','ABCD','AD'],
    tip:['用每拍一次的牛铃稳住速度，听十六分闭镲下的切分底鼓。高潮加入两声短采样，尾奏撤掉贝斯。','Count each beat with the cowbell. Hear the syncopated kick under steady sixteenth-note hats. Add two chops in the hook and drop the bass in the outro.']},
  // Drum patterns adapted from Pocket Operations by Paul Wenzel, CC BY 4.0. Swing delays even steps by a fraction of a step.
  {title:'Last Train',style:'UK Garage',template:'pocket',swing:.22,bpm:132,clipVoice:16,kick:[1,11],snare:[5,13],hat:[3,7,11,15],rim:[2,8,14],bass:[[1,0],[4,0],[8,12],[11,0],[14,7]],lead:[[3,19],[6,14],[11,19],[14,12]],sample:[1,8,12],roots:[0,0,-4,-2],parts:['AD','ABD','ABCD','CD'],
    tip:['第 9 步故意不放底鼓，推迟到第 11 步，这就是 2-step 的跳感。偶数步稍微延后，真机按 TIMING 转 Y 加 swing。','Leave step 9 empty and push the second kick to 11 for the 2-step skip. Even steps land slightly late. On the device, press TIMING and turn Y for swing.']},
  {title:'Side Street',style:'Reggaeton',template:'pocket',bpm:94,leadVoice:15,clipVoice:16,kick:[1,5,9,13],snare:[4,7,12,15],hat:[1,3,5,7,9,11,13,15],bass:[[1,0],[4,0],[7,7],[9,0],[12,0],[15,12]],lead:[[1,19],[4,14],[7,12],[11,14],[14,19]],sample:[1,9],roots:[0,-4,3,-2],parts:['CD','AB','ABCD','AD'],
    tip:['底鼓踩四拍，军鼓落在第 4、7、12、15 步，合起来就是 dembow。先单听 A 组，再让贝斯跟着军鼓走。','Keep the kick on every beat and the snare on 4, 7, 12 and 15. Together they make the dembow. Solo group A first, then let the bass follow the snare.']},
  {title:'Slow Ferry',style:'Bossa Nova',template:'pocket',bpm:72,leadVoice:15,clipVoice:16,kick:[1,4,5,8,9,12,13,16],ghost:[4,8,12,16],snare:[],hat:Array.from({length:16},(_,i)=>i+1),rim:[1,4,7,11,14],bass:[[1,0],[4,7],[9,0],[12,7]],lead:[[3,19],[6,14],[8,12],[11,14],[14,19]],sample:[1,7,14],roots:[0,5,-2,3],parts:['CD','ACD','ABCD','BC'],
    tip:['全曲没有军鼓，由响木敲第 1、4、7、11、14 步。底鼓一重一轻像心跳，贝斯在根音和五度之间来回。','There is no snare. The rim plays 1, 4, 7, 11 and 14 over a heartbeat kick, while the bass rocks between root and fifth.']},
  {title:'Concrete Hall',style:'Techno',template:'pocket',bpm:130,leadVoice:15,clipVoice:16,kick:[1,5,9,13,15],snare:[5,13],hat:[10],openHat:[3,7,11,15],bass:[[3,0],[7,0],[8,12],[11,0],[15,0],[16,12]],lead:[[1,12],[4,12],[7,15],[10,12],[13,19],[16,10]],sample:[4,14],roots:[0,0,0,-5],parts:['A','ABD','ABCD','AC'],
    tip:['旋律每三步响一次，和四拍底鼓慢慢错开。根音几乎不动，靠开关各组来推进。','The lead repeats every three steps and drifts against the four-on-the-floor kick. The root barely moves, so build by switching groups on and off.']},
  {title:'Underpass',style:'Dubstep',template:'pocket',bpm:140,clipVoice:7,kick:[1,4,7,11],snare:[9],hat:[2,3,7,12,15],openHat:[5,14],bass:[[1,0],[4,12],[6,0],[9,7],[11,0],[14,12]],lead:[[1,19],[8,14],[12,12]],sample:[6,16],roots:[0,0,-4,-2],parts:['CD','AB','ABCD','BD'],
    tip:['军鼓只有第 9 步一下，听起来像 70 BPM。镲故意不均匀，空出来的位置留给贝斯。','A single snare on step 9 makes it feel like 70 BPM. The hats are uneven on purpose, leaving gaps for the bass.']},
  {title:'Arcade Row',style:'Electro',template:'pocket',bpm:116,leadVoice:15,clipVoice:10,kick:[1,7,12,14],snare:[5,13],hat:[1,3,5,7,9,11,13,15],bass:[[1,0],[4,12],[7,0],[10,12],[12,0],[15,7]],lead:[[1,12],[4,19],[7,24],[9,19],[12,14],[15,12]],sample:[3,6,11],roots:[0,0,3,-2],parts:['AD','ABD','ABCD','AB'],
    tip:['第 9 步没有底鼓，第二、三声推到第 7、12 步，听起来像机器在抢拍。D1 是牛铃，专门填底鼓之间的空。','There is no kick on step 9. The next hits land on 7 and 12, so the machine seems to rush. D1 is a cowbell that fills the gaps.']},
  {title:'Quick Feet',style:'Footwork',template:'pocket',bpm:160,clipVoice:15,kick:[1,4,7,9,12,15],snare:[13],hat:[3,7,8,11,15],rim:Array.from({length:16},(_,i)=>i+1),bass:[[1,0],[7,12],[12,0]],lead:[[1,19],[6,14],[11,12]],sample:[2,5,8,14],roots:[0,-4,3,-2],parts:['CD','ACD','ABCD','AD'],
    tip:['底鼓按 3、3、2 分组，每小节走两遍，响木铺满十六分。军鼓只有第 13 步一下，速度很快却显得空。','The kick groups steps as 3, 3, 2 twice per bar while the rim fills every sixteenth. One snare on step 13 keeps it open despite the speed.']},
  {title:'Green Line',style:'Jungle',template:'pocket',bpm:165,leadVoice:15,clipVoice:16,kick:[1,3,11],snare:[5,8,10,15],soft:[8,10],hat:[1,3,5,7,9,11,13,15],openHat:[1],bass:[[1,0],[7,7],[11,0],[14,12]],lead:[[3,19],[8,14],[12,12]],sample:[1],roots:[0,0,-4,-2],parts:['CD','AB','ABCD','AD'],
    tip:['第 8、10 步是轻军鼓，第 15 步是重的，像把一段鼓切碎再拼起来。贝斯只弹四下，速度感全靠鼓。','Snares on 8 and 10 are soft and the one on 15 is loud, like a chopped break. The bass plays only four notes and leaves the speed to the drums.']},
  {title:'Corner Table',style:'Rumba',template:'pocket',bpm:98,clipVoice:7,kick:[1,4,5,8,9,12,13,16],ghost:[4,8,12,16],snare:[],hat:Array.from({length:16},(_,i)=>i+1),rim:[1,4,8,11,13],bass:[[4,7],[7,12],[12,7],[15,12]],lead:[[1,12],[3,19],[4,24],[6,19],[8,17],[11,19],[12,24],[14,19]],sample:[7,8,15,16],roots:[0,5,-5,5],parts:['CD','ACD','ABCD','AD'],
    tip:['响木敲 rumba clave：第 1、4、8、11、13 步。贝斯避开第 1 步，总是提前进来，D1 的高嗵鼓在后面接话。','The rim plays the rumba clave on 1, 4, 8, 11 and 13. The bass avoids step 1 and always comes in early, answered by the high tom on D1.']},
  {title:'Neon Exit',style:'New Wave',template:'pocket',bpm:126,leadVoice:15,clipVoice:16,kick:[1,7,9,10],snare:[5,13],hat:Array.from({length:16},(_,i)=>i+1),openHat:[3],bass:[[1,0],[3,0],[5,0],[7,0],[9,0],[11,0],[13,0],[15,7]],lead:[[1,24],[5,19],[7,14],[11,12],[13,14]],sample:[1,9],roots:[0,-4,3,-2],parts:['BD','AB','ABCD','BC'],
    tip:['贝斯八分音符一路直推，几乎只弹根音。第 9、10 步两声底鼓连打，是整个节奏的记忆点。','The bass drives straight eighths and barely leaves the root. The double kick on 9 and 10 is the hook of the beat.']},
  // Original arrangements on common genre rhythms (see docs/ep133-arrangement-examples.md). snare2 replaces snare in even bars.
  {title:'Rooftop Gate',style:'Jersey Club',fill:false,bpm:136,leadVoice:15,clipVoice:15,kick:[1,5,9,12,15],snare:[9,12],hat:[3,7,11,15],bass:[[1,0],[9,0],[12,7],[15,12]],lead:[[1,19],[4,14],[7,12],[11,14],[15,19]],sample:[2,4,7,10],roots:[0,-4,3,-2],parts:['CD','AD','ABCD','AC'],
    tip:['前半小节底鼓踩正拍，后半突然变成第 9、12、15 步的三连跳。先拍手数准这五下，再打开其他组。','The kick walks on the beat, then skips across 9, 12 and 15. Clap those five hits first, then switch the other groups on.']},
  {title:'Grey Morning',style:'Drill',fill:false,bpm:142,leadVoice:15,clipVoice:16,kick:[1,8,11],snare:[9],snare2:[13],hat:[1,4,7,9,12,15],bass:[[1,0],[7,0],[11,12],[14,7]],lead:[[1,19],[4,15],[7,12],[12,15]],sample:[1],roots:[0,0,-5,-5],parts:['CD','ABC','ABCD','CD'],
    tip:['军鼓两小节一轮：单数小节在第 9 步，双数小节推迟到第 13 步。镲按 3、3、2 走，整体像慢了一半。','The snare takes two bars to repeat: step 9 in odd bars, then late on 13 in even bars. Hats count 3, 3, 2 and the whole beat feels half speed.']},
  {title:'Sunday Yard',style:'Amapiano',fill:false,bpm:112,clipVoice:16,kick:[1,5,9,13],ghost:[1,5,9,13],snare:[],hat:Array.from({length:16},(_,i)=>i+1),openHat:[3,7,11,15],rim:[4,7,12,15],bass:[[1,0],[4,0],[8,7],[11,0],[14,12]],lead:[[3,19],[7,14],[12,12]],sample:[1,7],roots:[0,-4,3,-2],parts:['CD','ACD','ABCD','AD'],
    tip:['底鼓放轻，把低音让给 B 组的切分贝斯，它模仿 log drum。闭镲代替沙锤铺满十六分，前奏和主段都先不放贝斯。','Keep the kick soft and leave the low end to the syncopated bass in group B, which stands in for the log drum. Hats play the shaker part, and the bass waits until the hook.']},
  {title:'Market Day',style:'Afrobeats',fill:false,swing:.12,bpm:104,leadVoice:15,clipVoice:16,kick:[1,7,11],snare:[],hat:[1,3,6,8,11,14],rim:[1,4,7,11,13],bass:[[1,0],[4,0],[7,7],[11,12],[14,7]],lead:[[2,19],[4,14],[7,12],[10,14],[13,19],[15,24]],sample:[5,13],roots:[0,-4,-2,3],parts:['CD','AD','ABCD','AC'],
    tip:['响木敲 3-2 son clave：第 1、4、7、11、13 步，底鼓只在其中三处跟上。偶数步略微延后，别卡得太死。','The rim plays the 3-2 son clave on 1, 4, 7, 11 and 13, and the kick joins three of those hits. Even steps land a touch late to keep it loose.']},
  {title:'Mirror Ball',style:'Disco',bpm:118,clipVoice:16,kick:[1,5,9,13],snare:[5,13],hat:[1,5,9,13],openHat:[3,7,11,15],bass:[[1,0],[3,12],[5,0],[7,12],[9,0],[11,12],[13,7],[15,12]],lead:[[1,19],[4,24],[7,19],[10,14],[13,12]],sample:[4,7,12,15],roots:[0,5,-2,3],parts:['AD','AB','ABCD','AD'],
    tip:['底鼓踩四拍，开镲落在每两拍中间，贝斯在高低八度之间跳。D1 的短和弦模仿节奏吉他。','The kick marks every beat, the open hat lands between them and the bass jumps octaves. Short chords on D1 stand in for a rhythm guitar.']}
]
const credits={
  skill:'<a href="https://github.com/DannyDesert/EP133-skill/blob/main/references/sample-beats.md" target="_blank" rel="noopener">DannyDesert/EP133-skill</a>',
  pocket:'<a href="https://www.lulu.com/shop/paul-wenzel/pocket-operations/paperback/product-1p7rp7wy.html" target="_blank" rel="noopener">Pocket Operations</a> · Paul Wenzel · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener">CC BY 4.0</a>'
}
const guideLinks=[
  ['EP Sample Tool','https://teenage.engineering/apps/ep-sample-tool'],
  ['USB','https://teenage.engineering/guides/ep-133/how-to'],
  ['SAMPLE','https://teenage.engineering/guides/ep-133/functions'],
  ['SONG','https://teenage.engineering/guides/ep-133/modes'],
  ['QuickTime','https://support.apple.com/guide/quicktime-player/record-audio-qtpf25d6f827/mac']
]
function macGuide(){
  const steps=[
    [t('选择 Mac 到 EP-133 的连接方式','Choose a route from your Mac'),
     t('先降低音量。Mac「系统设置 → 声音 → 输出」能看到 EP-133 时，用 USB-C 数据线连接并选它，在真机按 SAMPLE，用 + 选 USB 立体声。仅看到 MIDI 不等于有 USB 音频。','Start with the volume low. Connect via USB-C. If the EP-133 appears under System Settings → Sound → Output, select it. Press SAMPLE on the device and use + to choose stereo USB. MIDI alone carries no audio.'),
     t('没有 USB 音频时，用 3.5 mm 立体声线把 Mac 耳机口接到 EP-133 的 INPUT，Mac 选耳机输出，真机选 IN 立体声。也可在下方截取 WAV，用官方 EP Sample Tool 传到空槽，再用 SOUND 分配。','Without USB audio, run a stereo 3.5 mm cable from the Mac headphone jack to INPUT. Select headphones on the Mac and stereo IN on the device. Or trim a WAV below, transfer it to an empty slot with EP Sample Tool and assign it via SOUND.')],
    [t('采一段，先听再录','Capture one sound'),
     t('用自己有权使用的音乐。先选 D 组，按 SAMPLE，确认上一步的音源。播放 Mac 音乐，X 调输入电平，Y 调触发阈值。在目标声音开始时按住空垫 D1，松开结束。停掉 Mac 音乐，再敲 D1 试听。','Use music you can sample. Select group D, press SAMPLE and verify the input. Play the Mac audio. Set input level with X and trigger threshold with Y. Hold empty pad D1 for the phrase, then release. Stop the Mac and tap D1 to audition.'),
     t('按 SHIFT + SOUND 找到 TRIM，去掉开头空白。先试 0.2–0.5 秒的短音。若采整小节，4/4 下时长为 240 ÷ BPM 秒，只在第 1 步触发，避免叠音。','Open TRIM with SHIFT + SOUND and remove leading silence. Start with a 0.2–0.5 second hit. For a full 4/4 bar use 240 ÷ BPM seconds and trigger only on step 1 to avoid overlap.')],
    [t('按下方谱例录成四组','Record four groups from the recipe'),
     t('按 TEMPO 转 X 到示例速度。A 组 1、2、3 分配底鼓、军鼓、闭镲。B 组放贝斯，C 组放键盘，D 组放采样。MAIN 下按住 SHIFT 和 − 回 1.1.1。每按 + 前进一格，按住 RECORD 敲垫写入。','Set BPM with TEMPO and X. Assign kick, snare and closed hat to A1–3, bass to B, keys to C and the sample to D. In MAIN hold SHIFT and − to reach 1.1.1. Press + to advance a step. Hold RECORD and tap a pad to write.'),
     t('谱例中 7(+3) 指第 7 步弹根音上方 3 个半音。B、C 可先选音色再按 KEYS 弹。先练好一小节，再做变奏。','In the recipe, 7(+3) means play three semitones above the root on step 7. Select a bass or keys sound and press KEYS to play pitches. Get one bar right before adding variations.')],
    [t('从场景排成整首歌','Arrange scenes into a song'),
     t('按下方勾选的组搭第一段。SHIFT + MAIN 复制场景，编辑新场景，按组键与 − / + 选择所需 Pattern 或空 Pattern。逐段复制、增减声部，记下场景号。','Start with the groups checked for the intro. Duplicate the scene with SHIFT + MAIN. In the new scene hold a group and use − or + to select its pattern or an empty pattern. Repeat for each section and note the scene numbers.'),
     t('按住 MAIN 再按 ENTER 进歌曲列表。SHIFT 加 − / + 选场景，SHIFT + A 添加位置，− / + 移动位置。若每个场景只有一小节，四小节段落就连续排四次。SHIFT + PLAY 从头播放。','Hold MAIN and press ENTER for the song list. SHIFT with − or + selects a scene. SHIFT + A adds a position. Move with − or +. Repeat a one-bar scene four times for a four-bar section. SHIFT + PLAY starts from the beginning.')],
    [t('录回 Mac 并保存','Record the finished performance on Mac'),
     t('让 Mac 输出回到内置扬声器或耳机。打开 QuickTime Player → 文件 → 新建音频录制，在录制选项中把麦克风设为 EP-133。若没有该输入，用 EP-133 OUTPUT 接外置声卡的线路输入，选声卡。不要把 Mac 耳机口当立体声线路输入。','Return Mac output to its speakers or headphones. In QuickTime Player choose File → New Audio Recording. Select EP-133 as the microphone. If unavailable, connect OUTPUT to an audio interface’s line inputs and select the interface. The Mac headphone jack is not a stereo line input.'),
     t('把软件监听音量拉低，先试录 5 秒检查电平。电脑先开始录，真机按 SHIFT + PLAY。尾音结束后停录，文件 → 存储。下方 WAV 按钮只导出网页编排，不会录真机。','Turn monitoring down and check levels with a five-second test. Start recording on the Mac, then press SHIFT + PLAY on the device. Let the tail fade, stop and choose File → Save. WAV export below renders the browser arrangement only.')]
  ]
  return '<details class="mac"><summary>'+t('真机教程 · Mac 采样 → 编曲 → 录回电脑','Hardware guide · Mac sampling → song → recording')+'</summary>'+
    steps.map(([name,...lines],i)=>'<h3>'+two(i+1)+'　'+name+'</h3>'+lines.map(line=>'<p>'+line+'</p>').join('')).join('')+
    '<div class="links">'+guideLinks.map(([text,url])=>'<a href="'+url+'" target="_blank" rel="noreferrer">'+text+' ↗</a>').join('')+'</div></details>'
}
const rate=44100
function wav(buffer){
  const channels=buffer.numberOfChannels,frames=buffer.length,size=frames*channels*2
  const out=new ArrayBuffer(size+44),view=new DataView(out)
  const word=(i,n)=>view.setUint16(i,n,true),long=(i,n)=>view.setUint32(i,n,true)
  const tag=(i,s)=>[...s].forEach((ch,k)=>view.setUint8(i+k,ch.charCodeAt(0)))
  tag(0,'RIFF');long(4,36+size);tag(8,'WAVE');tag(12,'fmt ');long(16,16)
  word(20,1);word(22,channels);long(24,buffer.sampleRate);long(28,buffer.sampleRate*channels*2)
  word(32,channels*2);word(34,16);tag(36,'data');long(40,size)
  for(let ch=0;ch<channels;ch++){
    const samples=buffer.getChannelData(ch)
    for(let i=0;i<frames;i++)view.setInt16(44+2*(i*channels+ch),Math.round(clamp(samples[i],-1,1)*32767),true)
  }
  return new Blob([out],{type:'audio/wav'})
}
function downloadWav(blob,name){
  const url=URL.createObjectURL(blob),a=document.createElement('a')
  a.href=url;a.download=name+'.wav';a.click()
  setTimeout(()=>URL.revokeObjectURL(url),30000)
}
function excerpt(buffer,start,length){
  const sr=buffer.sampleRate,offset=Math.min(buffer.length-1,Math.round(start*sr))
  const frames=Math.max(1,Math.min(buffer.length-offset,Math.round(length*sr)))
  const copy=new AudioBuffer({length:frames,sampleRate:sr,numberOfChannels:Math.min(2,buffer.numberOfChannels)})
  for(let i=0;i<copy.numberOfChannels;i++){
    const data=copy.getChannelData(i)
    data.set(buffer.getChannelData(i).subarray(offset,offset+frames))
    const fade=Math.floor(Math.min(frames/2,sr*.005))
    for(let j=0;j<fade;j++){data[j]*=j/fade;data[frames-1-j]*=j/fade}
  }
  return copy
}
// Whole four-bar phrases per section. Faster songs get more so every example runs past 40 seconds.
const lengths=[[4,4,4,4],[4,4,8,4],[4,8,8,4],[8,8,8,4],[8,8,8,8]]
const barsFor=bpm=>lengths.find(x=>x.reduce((a,b)=>a+b)*240/bpm>40)
function project(index){
  const own=index===examples.length
  const ex=own?{title:t('当前节奏','My beat'),bpm:song.bpm,parts:['ABCD','ABCD','ABCD','ABCD'],sample:[1]}:examples[index]
  const mix=own?cloneSong(song):fresh()
  if(!own){
    mix.bpm=ex.bpm;mix.banks[2]['1'].voice=ex.leadVoice??14
    mix.banks[3]['1']={voice:ex.clipVoice,pitch:0,amp:.52}
    mix.level=[.82,.72,.53,.68];mix.send=[0,0,.22,.12]
  }
  return {index,own,ex,mix,parts:ex.parts.map((groups,i)=>({groups,bars:own?1:barsFor(ex.bpm)[i]}))}
}
const hasFill=ex=>!ex.template&&ex.fill!==false
function composeBar(pr,section,bar){
  const {own,ex,mix,parts}=pr
  const active=g=>parts[section].groups.includes(bankNames[g])
  const notes=[]
  const note=(step,g,p,o=0,v=1)=>{if(active(g))notes.push({step:step-1+(step%2?0:ex.swing||0),g,p:String(p),o,v})}
  if(own){
    mix.seq.forEach((row,i)=>row.forEach(n=>{if(active(n.g))notes.push({...n,step:i})}))
    if(pr.clip&&!mix.seq.flat().some(n=>n.g===3&&n.p==='1'))note(1,3,1)
    return notes
  }
  const root=ex.roots[bar%4]
  ex.kick.forEach(s=>note(s,0,1,0,[].concat(ex.ghost).includes(s) ? .42:1))
  ex.openHat?.forEach(s=>note(s,0,6,0,.8))
  ex.bell?.forEach(s=>note(s,0,0,0,.62))
  ex.rim?.forEach(s=>note(s,0,8,0,ex.rim.length>8?.35:.7))
  ;(bar%2&&ex.snare2||ex.snare).forEach(s=>note(s,0,2,0,ex.soft?.includes(s)?.36:.77))
  ex.hat.forEach((s,i)=>note(s,0,3,0,i%2?.45:.68))
  ex.bass.forEach(([s,o])=>note(s,1,1,o+root))
  ex.lead.forEach(([s,o])=>note(s,2,1,o+root-12,.78))
  ex.sample.forEach(s=>note(s,3,1,0,.84))
  if(hasFill(ex)&&bar===parts[section].bars-1&&section<3){note(15,0,2,0,.32);note(16,0,2,0,.5)}
  return notes
}
async function renderSong(pr){
  const seconds=240/pr.mix.bpm
  const bars=pr.parts.reduce((sum,row)=>sum+row.bars,0)
  const frames=Math.round(bars*seconds*rate),length=frames+Math.ceil(1.5*rate)
  const ctx=new OfflineAudioContext(2,length,rate)
  const engine=Object.create(audio)
  engine.ctx=null;engine.mix=cloneSong(pr.mix)
  if(pr.clip)engine.mix.banks[3]['1']={clip:pr.clip,voice:-1,amp:.75,pitch:0}
  engine.start(ctx)
  let at=0,hits=0
  pr.parts.forEach((part,i)=>{
    for(let bar=0;bar<part.bars;bar++){
      const start=at,notes=composeBar(pr,i,bar)
      const add=()=>notes.forEach(n=>engine.play(n.g,n.p,n.o,n.v,start+n.step*seconds/16))
      hits+=notes.length
      // Queue one bar at a time where supported. Rendering slows down with every note waiting.
      if(start&&ctx.suspend)ctx.suspend(start-.05).then(()=>{add();ctx.resume()})
      else add()
      at+=seconds
    }
  })
  if(!hits)throw Error('empty')
  const output=await ctx.startRendering()
  let peak=0
  for(let ch=0;ch<2;ch++){
    const data=output.getChannelData(ch)
    for(let i=0;i<data.length;i++){
      if(i>=data.length-rate)data[i]*=(data.length-i)/rate
      peak=Math.max(peak,Math.abs(data[i]))
    }
  }
  if(peak<.00001)throw Error('empty')
  for(let ch=0;ch<2;ch++){
    const data=output.getChannelData(ch)
    for(let i=0;i<data.length;i++)data[i]*=Math.min(1,.93/peak)
  }
  return {output,frames}
}
// Play the song in a gapless loop. Each ending rings out over the start of the next pass.
let player=null
function startSong(pr,at=0){
  const {output,frames}=track,tail=output.length-frames
  stopSong()
  $('mixPlayer').pause();$('mixPlayer').hidden=true
  audio.start()
  if(!track.loop){
    track.loop=new AudioBuffer({length:output.length,sampleRate:rate,numberOfChannels:2})
    for(let ch=0;ch<2;ch++){
      const data=track.loop.getChannelData(ch)
      data.set(output.getChannelData(ch))
      for(let i=0;i<tail;i++)data[frames+i]+=data[i]
    }
  }
  const ctx=audio.ctx,node=ctx.createBufferSource(),length=frames/rate
  node.buffer=track.loop;node.loop=true
  node.loopStart=tail/rate;node.loopEnd=output.length/rate
  node.connect(ctx.destination);node.start(0,at)
  const names=sectionNames(),clock=s=>Math.floor(s/60)+':'+String(Math.floor(s%60)).padStart(2,'0')
  const began=ctx.currentTime-at
  function show(){
    const now=Math.max(0,ctx.currentTime-began)%length
    let bar=now*pr.mix.bpm/240,part=0
    while(part<3&&bar>=pr.parts[part].bars)bar-=pr.parts[part++].bars
    if(!player.held)$('seek').value=now
    $('clock').textContent=names[part]+' · '+clock(now)+' / '+clock(length)
  }
  player={node,timer:setInterval(show,200)}
  $('seek').max=length;$('player').hidden=false
  $('listen').innerHTML=icon('Square')+t('停止','Stop')
  show()
}
function stopSong(){
  if(!player)return
  clearInterval(player.timer)
  player.node.stop()
  player=null
  $('player').hidden=true
  $('listen').innerHTML=icon('Play')+t('试听成曲','Preview song')
}
const sectionNames=()=>t(['前奏','主段','高潮','尾奏'],['Intro','Verse','Hook','Outro'])
let projects=[],selection=0,sourceFile=null,sourceName='',generation=0,previewUrl,track
function clearPreview(){
  generation++
  if($('mixPlayer')){
    stopSong()
    $('mixPlayer').pause();$('mixPlayer').removeAttribute('src');$('mixPlayer').hidden=true
    $('status').textContent=''
    $('listen').disabled=$('exportWav').disabled=false
  }
  track=null
  if(previewUrl)URL.revokeObjectURL(previewUrl)
  previewUrl=null
}
function playBlob(blob){
  const el=$('mixPlayer')
  stopSong()
  el.pause()
  if(previewUrl)URL.revokeObjectURL(previewUrl)
  previewUrl=URL.createObjectURL(blob);el.src=previewUrl;el.hidden=false
  el.play().catch(()=>{})
}
function recipe(pr){
  const {ex,own}=pr
  if(own)return '<p>'+t('以当前一小节为底，每段独立开关各组。要原样导出一小节，只留第一段 1 小节，其余设为 0。','Each section uses your current bar. For a single pass, set the intro to 1 bar and the rest to 0.')+'</p>'
  const steps=arr=>arr.map(([s,n])=>s+'('+(n>=0?'+':'')+n+')').join(' · ')
  const extra=[]
  if(ex.openHat)extra.push([t('A6 开镲','A6 Open hat'),ex.openHat.join(' · ')])
  if(ex.bell)extra.push([t('A0 牛铃','A0 Cowbell'),ex.bell.join(' · ')])
  if(ex.rim)extra.push([t('A8 响木','A8 Rim'),ex.rim.join(' · ')])
  const credit=ex.template?'<p class="caption">'+t('鼓谱改编自','Drum pattern adapted from')+' '+credits[ex.template]+t('。速度、配器与分段为本站示范。','. Tempo, instrumentation and sections are simulator examples.')+'</p>':''
  return '<p>'+t(...ex.tip)+'</p><details><summary>'+t('查看 16 步谱例','View the 16-step recipe')+'</summary><dl>'+
    [[t('A1 底鼓','A1 Kick'),ex.kick.join(' · ')],[t('A2 军鼓','A2 Snare'),ex.snare.join(' · ')+(ex.snare2?t('（双数小节 ',' (even bars ')+ex.snare2.join(' · ')+t('）',')'):'')],[t('A3 闭镲','A3 Hat'),ex.hat.join(' · ')],...extra,[t('B 贝斯','B Bass'),steps(ex.bass)],[t('C 旋律','C Lead'),steps(ex.lead.map(([s,n])=>[s,n-12]))],[t('D1 采样','D1 Sample'),ex.sample.join(' · ')]].filter(row=>row[1]).map(([name,value])=>'<dt>'+name+'</dt><dd>'+value+'</dd>').join('')+
    '</dl><p>'+t('数字是第几步，括号是相对根音的半音数。B、C 每四小节依次移调 ','Numbers are steps, with pitch in semitones in parentheses. B and C transpose every four bars by ')+ex.roots.join(' / ')+t(' 半音。每段重新计数。',' semitones. Restart the cycle in each section.')+
    (!hasFill(ex)?'':t('前三段的末小节在 15、16 步加轻军鼓。',' The first three sections add soft snares on steps 15 and 16 of the last bar.'))+'</p>'+credit+'</details>'
}
function showComposer(){
  const pr=projects[selection],ex=pr.ex
  const names=sectionNames()
  clearPreview()
  $('arranger').innerHTML='<div class="songTabs">'+projects.map((x,i)=>'<button data-track="'+i+'" aria-pressed="'+(i===selection)+'">'+(x.own?t('当前节奏','My beat'):x.ex.style)+'</button>').join('')+'</div>'+
    '<div class="songName"><h2>'+ (pr.own?t('当前节奏','My beat'):ex.title)+'</h2><strong>'+ex.bpm+' BPM</strong></div>'+recipe(pr)+macGuide()+
    '<a class="references" href="https://github.com/paulzheng116/TE-Simulator/blob/main/docs/ep133-arrangement-examples.md" target="_blank" rel="noopener">'+t('编曲参考库 · 官方教程、演奏视频与鼓谱','Reference library · Guides, performances and drum patterns (Chinese)')+icon('ExternalLink')+'</a>'+
    '<div class="sampleBox"><div class="sampleTop"><strong>'+t('01　截取本机音乐','01　Sample local music')+'</strong><button id="chooseClip">'+t('选音频文件','Choose audio')+'</button></div>'+
    '<input type="file" id="songFile" hidden accept="audio/*"><p id="sampleMsg"></p>'+
    '<div id="trimBox" hidden><div class="crop"><label>'+t('起点 / 秒','Start / s')+' <input id="startSec" type="number" min="0" step="0.01"></label><label>'+t('长度 / 秒','Length / s')+' <input id="lenSec" type="number" min="0.01" max="15" step="0.01"></label></div>'+
    '<div class="clipActions"><button id="audition">'+t('试听截取','Audition')+'</button><button id="saveClip">'+t('存采样 WAV','Save clip WAV')+'</button><button id="useClip">'+t('放到 D1','Use on D1')+'</button></div></div>'+
    '<p id="activeClip"></p><button id="removeClip" hidden>'+t('还原 D1','Restore D1')+'</button></div>'+
    '<div class="songName"><strong>'+t('02　编排歌曲','02　Arrange')+'</strong><output id="length"></output></div>'+
    '<div id="arrange"><span></span>'+t(['A 鼓','B 贝斯','C 旋律','D 采样','小节'],['A Drums','B Bass','C Lead','D Clip','Bars']).map((s,i)=>'<small>'+(pr.own&&i<4?bankNames[i]:s)+'</small>').join('')+
    pr.parts.map(({groups,bars},i)=>'<span>'+names[i]+'</span>'+[...bankNames].map(g=>'<button data-part="'+i+'" data-group="'+g+'" aria-label="'+names[i]+' '+g+'" aria-pressed="'+groups.includes(g)+'">'+g+'</button>').join('')+
    '<select data-bars="'+i+'" aria-label="'+names[i]+t('小节数',' bars')+'">'+[0,1,2,3,4,6,8].map(n=>'<option '+(bars===n?'selected':'')+'>'+n+'</option>').join('')+'</select>').join('')+
    '</div><p class="caption">'+t('点亮的组参与演奏。0 小节跳过该段。内容仅在本页保留，不改动原始循环。','Lit groups play. Set bars to 0 to skip a section. Edits stay on this page and leave your original loop intact.')+'</p>'+
    '<div id="bounce"><button id="listen" class="primary">'+icon('Play')+t('试听成曲','Preview song')+'</button><button id="exportWav" class="primary">'+t('导出 WAV','Export WAV')+'</button></div>'+
    '<div id="player" hidden><input id="seek" type="range" min="0" step="0.01" aria-label="'+t('播放位置','Playback position')+'"><output id="clock"></output></div>'+
    '<div id="status" role="status"></div><audio id="mixPlayer" controls hidden></audio>'
  function changed(){
    clearPreview()
    const bars=pr.parts.reduce((a,b)=>a+b.bars,0)
    $('length').textContent=bars+t(' 小节',' bars')+' · '+(bars*240/ex.bpm).toFixed(1)+' s'
  }
  document.querySelectorAll('[data-track]').forEach(b=>b.onclick=()=>{selection=+b.dataset.track;showComposer()})
  document.querySelectorAll('[data-part]').forEach(b=>b.onclick=()=>{
    const part=pr.parts[b.dataset.part],g=b.dataset.group
    part.groups=part.groups.includes(g)?part.groups.replace(g,''):part.groups+g
    b.setAttribute('aria-pressed',part.groups.includes(g));changed()
  })
  document.querySelectorAll('[data-bars]').forEach(b=>b.onchange=()=>{pr.parts[b.dataset.bars].bars=+b.value;changed()})
  function source(){
    $('trimBox').hidden=!sourceFile
    $('sampleMsg').textContent=sourceFile?sourceName+' · '+sourceFile.duration.toFixed(2)+' s':t('可跳过。选自己有权使用的音频，最大 50 MB，只在本机处理。','Optional. Choose audio you can sample, up to 50 MB. Files stay local.')
    if(sourceFile){
      $('startSec').max=Math.max(0,sourceFile.duration-.01)
      $('startSec').value=pr.start??0
      $('lenSec').value=pr.duration??Math.min(.38,sourceFile.duration)
    }
    $('activeClip').textContent=pr.clip?'D1 · '+pr.clipName+' · '+pr.clip.duration.toFixed(2)+' s':(pr.own?t('D1 沿用当前音色。载入片段只替换编曲副本，若 D1 没有音符则每小节开头触发。','D1 uses your sound. Replacing it affects only this arrangement. An empty D1 track triggers on step 1.'):t('D1 先用合成声音示范，可替换为你截取的片段。','D1 starts with a synth sound. Replace it with your own clip.'))
    $('removeClip').hidden=!pr.clip
  }
  source();changed()
  $('chooseClip').onclick=()=>$('songFile').click()
  $('songFile').onchange=async e=>{
    const file=e.target.files[0];e.target.value=''
    if(!file)return
    if(file.size>50*1024*1024){$('sampleMsg').textContent=t('请选择 50 MB 以内的音频。','Choose audio up to 50 MB.');return}
    audio.start()
    const box=$('sampleMsg')
    box.textContent=t('正在读取…','Decoding…')
    try{
      const decoded=await audio.ctx.decodeAudioData(await file.arrayBuffer())
      if(!box.isConnected)return
      sourceFile=decoded;sourceName=file.name
      for(const x of projects){delete x.start;delete x.duration}
      source()
    }catch{box.textContent=t('无法读取，请试试 WAV 或 MP3。','Could not decode. Try a WAV or MP3.')}
  }
  function slice(){
    pr.start=clamp(+$('startSec').value,0,Math.max(0,sourceFile.duration-.01))
    pr.duration=clamp(+$('lenSec').value,.01,Math.min(15,sourceFile.duration-pr.start))
    $('startSec').value=pr.start.toFixed(2);$('lenSec').value=pr.duration.toFixed(2)
    return excerpt(sourceFile,pr.start,pr.duration)
  }
  $('audition').onclick=()=>playBlob(wav(slice()))
  $('saveClip').onclick=()=>downloadWav(wav(slice()),'EP133-sample')
  $('useClip').onclick=()=>{pr.clip=slice();pr.clipName=sourceName;source();changed()}
  $('removeClip').onclick=()=>{delete pr.clip;source();changed()}
  async function output(save){
    const token=generation
    $('listen').disabled=$('exportWav').disabled=true
    $('status').textContent=t('正在合成…','Rendering…')
    try{
      const result=track||await renderSong(pr)
      if(token!==generation||$('arranger').hidden)return
      track=result
      if(save)downloadWav(wav(track.output),'EP133-'+(pr.own?'My-beat':ex.title)+'-'+ex.bpm)
      else startSong(pr)
      $('status').textContent=!save?'':t('立体声 WAV · 44.1 kHz / 16 位 · 包含 1.5 秒尾音','Stereo WAV · 44.1 kHz / 16-bit · 1.5 s tail')
    }catch(error){
      if(token===generation)$('status').textContent=error.message==='empty'?t('没有可听的音符。请检查组开关、小节数和原循环。','No audible notes. Check groups, bars and the source loop.'):t('无法合成，试试减少小节数。','Could not render. Try fewer bars.')
    }finally{if(token===generation)$('listen').disabled=$('exportWav').disabled=false}
  }
  $('listen').onclick=()=>player?stopSong():output(false)
  $('seek').oninput=()=>{player.held=true}
  $('seek').onchange=e=>startSong(pr,+e.target.value)
  $('exportWav').onclick=()=>output(true)
}
$('compose').onclick=()=>{
  if(!$('arranger').hidden)return
  if(rec){toast(t('请先按 RECORD 结束录音','Press RECORD to finish recording first'));return}
  if(inspecting)setInspect(false)
  if(playing){stop();render()}
  if(!projects.length)projects=Array.from({length:examples.length+1},(_,i)=>project(i))
  else{
    const previous=projects[examples.length]
    const next=project(examples.length)
    // Refresh the source loop but keep the user's section settings and sample.
    Object.assign(previous,{ex:next.ex,mix:next.mix})
  }
  document.querySelector('main').hidden=true
  $('arranger').hidden=false
  $(guided?'guide':'jam').classList.remove('active')
  $('compose').classList.add('active')
  showComposer()
}
function leaveComposer(){
  if($('arranger').hidden)return false
  clearPreview()
  $('arranger').replaceChildren()
  $('arranger').hidden=true
  document.querySelector('main').hidden=false
  $('compose').classList.remove('active')
  $(guided?'guide':'jam').classList.add('active')
  render()
  return true
}
