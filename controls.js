// Read-only inspection uses the same control IDs as the official panel overlay.
let focusControl='MAIN'
function toolsText(){
  $('inspect').textContent=inspecting?t('退出说明','Exit guide'):t('按键说明','Controls')
  $('inspect').setAttribute('aria-pressed',inspecting)
  $('resetBeat').textContent=t('重置节奏','Reset beat')
  $('compose').lastChild.textContent=t('编曲实例','Compose')
}
function controlInfo(id){
  if(pads.includes(id)){
    const voice=song.banks[group][keys?pad:id]
    const eventCount=song.seq.flat().filter(n=>n.g===group&&n.p===(keys?pad:id)).length
    const param=['TUNE','VEL','MOD','ATK','REL','PAN','LPF','HPF','→ FX','LEVEL','PITCH','TIME'][pads.indexOf(id)]
    return [
      t('触发当前组分配给这个垫的采样。真机按住 FADER 再按此垫，可把推子分配给 ','Play the sound assigned to this pad. On the EP-133, hold FADER and tap this pad to assign ')+param+t('。','.'),
      id==='ENTER'?t('真机上按住 MAIN 再按 ENTER 可进入歌曲列表。','On the device, hold MAIN and press ENTER for the song list.'):t('KEYS 模式下，所有垫以不同音高演奏同一个声音。','In KEYS mode the pads play one sound at different pitches.'),
      bankNames[group]+' · '+labelFor(voice)+' / '+eventCount+t(' 个音符',' notes')
    ]
  }
  if(bankNames.includes(id)){
    const tracks=['鼓组','贝斯','旋律','采样'],en=['drums','bass','melody','samples']
    return [t('选中这组的 12 个打击垫，其他组继续播放。','Select the 12 pads in this group. The other groups keep playing.'),t('真机按住组键再按 − / + 可换当前组的 Pattern。','On the EP-133, hold the group and press − or + to change its pattern.'),t('练习预设 · ','Practice preset · ')+t(tracks,en)[bankNames.indexOf(id)]]
  }
  return {
    MAIN:[t('返回主界面。数字依次表示小节、拍和步。','Return to the main display. The digits show bar, beat and step.'),t('真机按住 MAIN 加 − / + 选场景，加 ENTER 进入歌曲列表。SHIFT + MAIN 复制场景，网页只做临时备份。','On the device, hold MAIN with − or + to select a scene, or ENTER for the song list. SHIFT + MAIN duplicates a scene. Here it stores a temporary backup.')],
    SOUND:[t('选组和打击垫后，用 − / + 更换声音。X 调音量，Y 调音高。','Select a group and pad, then use − or + to change sounds. X controls level and Y controls pitch.'),t('真机 SHIFT + SOUND 可进入声音编辑，选择 TRIM 修剪采样。','On the device, SHIFT + SOUND opens sound editing. Choose TRIM to trim the sample.')],
    TEMPO:[t('进入速度模式，转 X 调 BPM。Y 控制录音节拍器音量。','Turn X to set BPM and Y to adjust the recording metronome.'),t('在真机上连续轻敲 TEMPO 可以手动定速。','Tap TEMPO repeatedly on the hardware to set the tempo by ear.')],
    RECORD:[t('轻按 RECORD 再按 PLAY，四拍后实时录入。播放时再按 RECORD 结束写入。','Tap RECORD, then PLAY. Start after four clicks. Tap RECORD during playback to stop writing.'),t('逐步录入时，真机按住 RECORD 再敲垫。网页按住 R 或先点 RECORD 再敲垫。','To step record, hold RECORD and tap a pad. Here, hold R or click RECORD and then a pad.')],
    PLAY:[t('播放或停止。网页也可按空格键。','Start or stop playback. Space also works here.'),t('真机在歌曲列表中按 SHIFT + PLAY 从头播放。','In the hardware song list, press SHIFT + PLAY to start from the beginning.')],
    SHIFT:[t('与其他按键组合使用，对应真机上按键下方的第二功能。','Hold with another button for its secondary function on the device.'),t('网页支持先点 SHIFT，再点 MAIN 临时备份，或点 − 回到开头。','Here, click SHIFT, then MAIN to back up or − to return to the start.')],
    KEYS:[t('选中一个打击垫，按 KEYS，用 12 个垫弹不同音高。','Select a pad and press KEYS to play that sound across all 12 pads.'),t('再按一次退出。网页使用半音阶。','Press again to exit. The simulator uses a chromatic scale.')],
    FADER:[t('真机按住此键再点印有参数名的垫，分配左侧推子。','Hold this button on the EP-133 and tap a pad to assign its printed parameter to the fader.'),t('FADER + 7 是 LEVEL。网页点 FADER 直接回到组音量。','FADER + 7 selects LEVEL. Here, FADER returns directly to group level.')],
    slider:[t('上下拖动，默认调节当前组的音量。','Move up or down to adjust the selected group’s volume.'),t('在网页 FX 模式中控制延迟发送量。','In the simulator’s FX mode this sets the delay send.')],
    SAMPLE:[t('真机选空垫所在组，按 SAMPLE，用 + 选 IN 或 USB，按住空垫采样，松开结束。','On the device, choose a group, press SAMPLE, select IN or USB with + and hold an empty pad to sample. Release to finish.'),t('网页在自由演奏中导入文件。要从长曲里截取一段，请点「编曲实例」。','In Free play, import a file. Use Compose to trim a longer recording.')],
    TIMING:[t('调整步进间隔，决定按一次 + 移动多少。','Set the step interval, which determines how far + moves.'),t('网页转 X 选 1/16 或 1/8。网格仍显示 16 格。','Turn X to choose 1/16 or 1/8 here. The grid still shows 16 cells.')],
    FX:[t('真机选择效果，用推子调发送量。按住 FX 敲垫可做即时效果。','Select an effect and use the fader to set its send. On the device, hold FX and tap pads for punch-in effects.'),t('网页模拟延迟，X 调时间，推子调发送量。','The simulator offers delay. X sets time and the fader sets the send.')],
    ERASE:[t('真机停播后，按住 ERASE 和目标打击垫直到 TRK 闪烁，清该垫的音符。','With playback stopped, hold ERASE and a pad until TRK flashes to clear that pad’s notes.'),t('网页依次点 ERASE 和目标垫。整组或整段请用「重置节奏」。ERASE + SOUND 会删除真机采样。','Here, click ERASE then a pad. Use Reset beat for a group or loop. ERASE + SOUND deletes a sample on the device.')],
    volume:[t('调节网页总音量，不改变各组的相对大小。','Adjust overall playback volume while keeping the group balance.'),t('先调低再试听。导出文件独立控制峰值。','Start low before auditioning. Export peaks are set separately.')],
    X:[t('橙色旋钮。TEMPO 调速度，SOUND 调音量，TIMING 调步进。','Orange knob. Set tempo in TEMPO, level in SOUND and step size in TIMING.'),t('真机采样时 X 调输入电平。','During hardware sampling X adjusts input gain.'),knobTitle('X')],
    Y:[t('黑色旋钮。TEMPO 调节拍器音量，SOUND 调音高。','Black knob. Set metronome volume in TEMPO and pitch in SOUND.'),t('真机采样时 Y 调触发阈值。','During hardware sampling Y adjusts the trigger threshold.'),knobTitle('Y')],
    plus:[t('向前一步。SOUND 模式切下一个音色，TEMPO 模式加速。','Move forward one step. In SOUND select the next sample. In TEMPO increase BPM.'),t('真机 SAMPLE 模式可以切换到 USB 输入。','In SAMPLE on the device you can cycle to USB input.')],
    minus:[t('后退一步。SOUND 模式切上一个音色，TEMPO 模式减速。','Move back one step. In SOUND choose the previous sample. In TEMPO reduce BPM.'),t('真机按住 SHIFT 和 − 可回到 1.1.1。','On the device hold SHIFT and − to return to 1.1.1.')]
  }[id]
}
const controlsList=['MAIN','SOUND','TEMPO','SAMPLE','TIMING','FX','ERASE','RECORD','PLAY','minus','plus','SHIFT','KEYS','FADER','slider','volume','X','Y',...bankNames,...pads]
const controlName=id=>({plus:'+',minus:'−',slider:'FADER ↕',volume:'VOLUME'})[id]||id
function showControl(id){
  focusControl=id
  const light={slider:'FADER',volume:'LEVEL',X:'SAMPLE',Y:'FX',plus:'TIC',minus:'TIC'}
  display.pulse(pads.includes(id)?'NOTE':light[id]||id,550)
  document.querySelectorAll('.inspected,.target').forEach(el=>el.classList.remove('inspected','target'))
  $(id).classList.add('inspected')
  const info=controlInfo(id)
  $('panel').innerHTML='<div class="between"><strong class="eyebrow">'+t('按键说明','CONTROL GUIDE')+'</strong><button id="exitGuide">'+t('返回练习','Back to practice')+'</button></div>'+
    '<div><h1></h1><p></p></div><div class="hint">'+icon('Lightbulb')+'<div></div></div><strong id="currentInfo"></strong>'+
    '<div id="keyIndex"></div><p>'+t('点面板任意键、旋钮或推子查看说明。此模式不会触发演奏或擦除。','Select any button, knob or fader to inspect it without playing or erasing notes.')+'</p>'
  const panel=$('panel')
  panel.querySelector('h1').textContent=controlName(id)
  panel.querySelector('p').textContent=info[0]
  panel.querySelector('.hint div').textContent=info[1]
  $('currentInfo').textContent=info[2]||''
  for(const key of controlsList){
    const b=document.createElement('button')
    b.textContent=controlName(key);b.onclick=()=>showControl(key)
    b.setAttribute('aria-pressed',id===key)
    $('keyIndex').append(b)
  }
  $('exitGuide').onclick=()=>setInspect(false)
}
function setInspect(value){
  if(value&&rec){toast(t('请先结束录音再查看说明','Finish recording before opening the control guide'));return}
  inspecting=value
  toolsText()
  if(value)showControl(focusControl)
  else{
    $(focusControl).classList.remove('inspected')
    if(guided){showLesson();render()}else showJam()
  }
}
$('inspect').onclick=()=>setInspect(!inspecting)
for(const event of ['pointerdown','click','keydown','wheel']){
  $('controls').addEventListener(event,e=>{
    if(!inspecting||e.key==='Tab')return
    if(!controlsList.includes(e.target.id))return
    e.preventDefault();e.stopImmediatePropagation()
    if(event!=='wheel')showControl(e.target.id)
  },{capture:true,passive:false})
}
function restoreBeat(){
  const old=backups.get(song)
  if(!old)return
  snapshot();Object.assign(song,old);resetControls()
  if(guided){stage=0;showLesson()}
  render()
  toast(t('已恢复上一次备份','Last backup restored'))
}
function openReset(){
  if(inspecting)setInspect(false)
  const n=song.seq.flat()
  const options=[
    [bankNames[group]+' · '+pad,n.filter(x=>x.g===group&&x.p===pad).length],
    [t('当前组 ','Group ')+bankNames[group],n.filter(x=>x.g===group).length],
    [t('全部组','All groups'),n.length]
  ]
  modal(t('重置节奏','Reset beat'),
    '<p>'+t('仅操作网页当前循环，保留音色、采样和速度。点击下方范围立即清除，保留一份临时备份。','Clear notes in the current browser loop immediately. Sounds, samples and tempo stay. One temporary backup is kept.')+'</p>'+
    (guided?'<p>'+t('只清当前课堂循环，回到本课第一步。要恢复完整的预设，请点「重新练习」。','Only the lesson loop changes. Instructions restart at step one. Use Restart to reload the original preset.')+'</p>':'')+
    options.map(([label,count],i)=>'<button class="resetChoice" data-scope="'+i+'" '+(count?'':'disabled')+'>'+icon('Trash2')+label+' · '+count+t(' 个音符',' notes')+'</button>').join('')+
    (backups.has(song)?'<button id="restoreBeat">'+icon('Undo2')+t('恢复上次备份','Restore backup')+'</button>':'')+
    '<hr><h3>'+t('在 EP-133 真机上','On the EP-133')+'</h3><p>'+t('停播，回 MAIN，选中要清理的组。先备份重要项目。','Stop playback, return to MAIN and select a group. Back up important projects first.')+'</p><p>'+
    t('一个垫：按住 ERASE 和该垫，直到 TRK 闪烁。<br>一组：按住 ERASE 和目标组键，如 A，直到 PTN 闪烁。其他组需要时逐组清理。','One pad — hold ERASE and the pad until TRK flashes.<br>One group — hold ERASE and the group button (e.g. A) until PTN flashes. Repeat only for groups you want to clear.')+'</p><p>'+
    t('不要按 ERASE + SOUND，它会永久删除采样。以上网页按钮不会写入真机。','Avoid ERASE + SOUND. It permanently deletes a sample. The buttons above never write to your EP-133.')+'</p><a href="https://teenage.engineering/guides/ep-133/play-and-record" target="_blank" rel="noreferrer">'+t('官方指南 · 9.6 擦除','Official guide · 9.6 Erase')+'</a>')
  if($('restoreBeat'))$('restoreBeat').onclick=()=>{dialog.close();restoreBeat()}
  document.querySelectorAll('.resetChoice').forEach(b=>b.onclick=()=>{
    const scope=Number(b.dataset.scope),g=group,p=pad
    dialog.close()
    snapshot()
    stop();erase=shift=false
    if(guided){resetControls();stage=0;showLesson()}
    song.seq=song.seq.map(row=>row.filter(n=>scope<2&&(n.g!==g||(scope===0&&n.p!==p))))
    render();toast(t('已清除 · 可恢复备份','Cleared · Restore is available'))
  })
}
$('resetBeat').onclick=openReset

for(const id of ['guide','jam'])$(id).addEventListener('click',()=>{if(inspecting)setInspect(false)},true)
toolsText()
