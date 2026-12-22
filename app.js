'use strict'
let language='zh'
try{if(localStorage.ep133Language==='en')language='en'}catch{}
const t=(zh,en)=>language==='en'?en:zh
let lessons=t(zhLessons,englishLessons)
const enSounds=['Kick','Sub kick','Snare','Clap','Closed hi-hat','Open hi-hat','Low tom','High tom','Rim','Shaker','Cowbell','Crash','Bass','Synth bass','Electric piano','Pluck','Chord']
const $=id=>document.getElementById(id)
const icon=k=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+icons[k]+'</svg>'
document.querySelectorAll('[data-icon]').forEach(el=>el.innerHTML=icon(el.dataset.icon))
const bankNames='ABCD', pads=['.','0','ENTER','1','2','3','4','5','6','7','8','9']
const clamp=(value,min=0,max=1)=>Math.max(min,Math.min(max,value))
const two=n=>String(n).padStart(2,'0')
let toastTimer
function toast(msg,duration=1800){
  clearTimeout(toastTimer)
  $('toast').textContent=msg
  $('toast').classList.add('show')
  toastTimer=setTimeout(()=>$('toast').classList.remove('show'),duration)
}
const dialog=document.querySelector('dialog')
function modal(title,html){
  dialog.querySelector('h2').textContent=title
  $('content').innerHTML=html
  dialog.showModal()
}
dialog.querySelector('button').onclick=()=>dialog.close()
dialog.onclick=e=>{if(e.target===dialog&&!e.target.matches(':hover'))dialog.close()}
const labels={plus:'＋',minus:'−',SOUND:'编辑音色',MAIN:'主界面',TEMPO:'速度',FADER:'推子',KEYS:'键盘模式',TIMING:'步进间隔',SAMPLE:'导入本地音频',ERASE:'擦除',FX:'效果',SHIFT:'组合键',PLAY:'播放或停止',RECORD:'录音'}
// Transparent controls use the guide drawing's original 442 × 608 coordinates.
const art=$('art').firstElementChild
art.setAttribute('viewBox','0 0 442 608')
const paths=[...art.children]
const faderHandle=paths[43]
function place(el,x,y,w,h){
  Object.assign(el.style,{left:x/442*100+'%',top:y/608*100+'%',width:w/442*100+'%',height:h/608*100+'%'})
  $('controls').append(el)
  return el
}
function indicator(id,x,y,w=5.6,h=w){
  const el=document.createElement('i')
  el.id=id;el.className='led'
  return place(el,x-w/2,y-h/2,w,h)
}
function cap(id,x,y,h=40){
  const pad=pads.includes(id),bank=bankNames.includes(id)
  const b=document.createElement('button')
  b.className='cap';b.id=id
  place(b,x,y,40,h)
  if(bank||pad)indicator('led'+id,x+10,y-10)
  b.onpointerdown=e=>{if(!e.button){e.preventDefault();action(id)}}
  b.onclick=e=>{if(e.detail===0)action(id)}
}
for(const [id,x,y] of [
  ['SOUND',80.8,287],['MAIN',140.7,287],['TEMPO',200.7,287],
  ['KEYS',20.9,347],['FADER',20.9,386.9],['SHIFT',20.9,546.7],
  ['SAMPLE',320.4,347],['TIMING',380.4,347],['FX',320.4,406.9],['ERASE',380.4,406.9]
]) cap(id,x,y,20)
cap('minus',320.4,466.8);cap('plus',380.4,466.8)
cap('RECORD',320.4,526.7);cap('PLAY',380.4,526.7)
indicator('ledRECORD',330.47,516.69)
indicator('ledPLAY',350.38,516.69)
for(let i=0;i<4;i++)cap(bankNames[i],80.8,347+i*59.92)
pads.forEach((p,i)=>cap(p,140.7+59.91*(i%3),526.7-59.92*Math.floor(i/3)))
const slider=document.createElement('input')
slider.type='range';slider.id='slider';slider.min=0;slider.max=100
place(slider,20.9,420.65,40,112)
for(const [id,x,label] of [['volume',20.9,'VOLUME'],['X',320.4,'BPM'],['Y',380.4,'METRONOME']]){
  const b=place(document.createElement('button'),x,286.9,40,40)
  b.id=id;b.className='knob';b.setAttribute('role','slider');b.setAttribute('aria-label',label)
  b.onpointerdown=e=>{
    e.preventDefault(); b.setPointerCapture(e.pointerId);audio.start()
    const startY=e.clientY,startX=e.clientX,base=knobValue(id)
    b.onpointermove=ev=>turn(id,base+(startY-ev.clientY+ev.clientX-startX)/145)
  }
  b.onlostpointercapture=()=>b.onpointermove=null
  b.onwheel=e=>{e.preventDefault();turn(id,knobValue(id)-Math.sign(e.deltaY)*.025)}
  b.onkeydown=e=>{
    if(e.key.startsWith('Arrow')){e.stopPropagation();e.preventDefault();turn(id,knobValue(id)+(['ArrowUp','ArrowRight'].includes(e.key)?.025:-.025))}
  }
}
// The original illustration shows 1.1.1. Use its own vertical strokes and
// horizontal facets as the illuminated segments, keeping all unlit artwork.
const segments=['123456','23','12457','12347','2367','13467','134567','123','1234567','123467']
const faces=paths[68].getAttribute('d').split(/(?=M)/)
const digits=Array.from({length:3},(_,i)=>{
  paths[65+4*i].setAttribute('fill','#000')
  return [faces[3],65,65,faces[4],64,64,faces[3]].map((source,j)=>{
    const part=paths[typeof source==='number'?source:68].cloneNode()
    if(typeof source==='string')part.setAttribute('d',source)
    else part.style.clipPath='inset('+(j===1||j===5?'0 0 50%':'50% 0 0')+') fill-box'
    part.setAttribute('transform','translate('+i*23.194+' '+(j===6?14.66:0)+')')
    part.setAttribute('fill','#F1F2F2')
    art.append(part)
    return part
  })
})
// The guide SVG combines several icons in a single path. Mask only the icon
// layer, leaving the glass, seven-segment digits and case untouched.
const lamps=[
 ['A',61,168],['B',61,188],['C',61,208],['D',61,228],
 ['KEYS',21,208],['FADER',21,228],['MIDI',101,168],['SHIFT',81,188],
 ['SAVE',121,188],['BAR',141,168],['TIC',141,188],['SOUND',81,228,38],
 ['MAIN',141,228,38],['TEMPO',201,228,38],['BPM',241,168],['ERASE',241,228,38],
 ['RECORD',161,208],['PLAY',181,208],['LOOP',201,208],['SAMPLE',261,168],['TIMING',381,208],
 ['FX',241,208,58],['METRO',241,188],['NOTE',81,208],['MUTE',21,188],
 ['LEVEL',321,168,38,38],['BEAT0',381,168],['BEAT1',400,168],['BEAT2',400,187],['BEAT3',381,187]
]
function createDisplay(){
  const make=tag=>document.createElementNS(art.namespaceURI,tag)
  const mask=make('mask'),icons=make('g')
  mask.id='displayLights'
  mask.setAttribute('maskUnits','userSpaceOnUse')
  function rect(x,y,width=19,height=19,fill='black'){
    const r=make('rect')
    for(const [key,value] of Object.entries({x,y,width,height,fill}))r.setAttribute(key,value)
    mask.append(r)
    return r
  }
  rect(0,0,442,608,'#242424')
  const windows=new Map(lamps.map(([name,x,y,w,h])=>[name,rect(x,y,w,h,'#242424')]))
  art.insertBefore(mask,paths[78])
  art.insertBefore(icons,paths[78])
  icons.setAttribute('mask','url(#displayLights)')
  icons.append(...paths.slice(78,188))
  const pulses=new Map()
  let active=new Set()
  function sync(){
    const next=new Set([bankNames[group],mode,...pulses.keys()])
    if(mode==='TEMPO')next.add('BPM')
    if(mode==='MAIN'&&!count)next.add('BAR')
    if(mode==='TIMING')next.add('TIC')
    if(keys)next.add('KEYS')
    if(erase)next.add('ERASE')
    if(shift)next.add('SHIFT')
    if(midiPort)next.add('MIDI')
    if(rec)next.add('RECORD')
    if(!volume||!song.level[group])next.add('MUTE')
    if(playing){
      next.add('PLAY')
      if(!count)next.add('LOOP')
      next.add('BEAT'+(count?count-1:Math.floor(cursor/4)))
      if(count||(rec&&song.metro&&cursor%4===0))next.add('METRO')
    }
    for(const [name,r] of windows){
      if(active.has(name)!==next.has(name))r.setAttribute('fill',next.has(name)?'white':'#242424')
    }
    active=next
  }
  function pulse(name,ms=180){
    clearTimeout(pulses.get(name))
    pulses.set(name,setTimeout(()=>{pulses.delete(name);sync()},ms))
    sync()
  }
  return {sync,pulse}
}
const display=createDisplay()

const stepKeys=Array.from({length:16},(_,i)=>{
  const b=document.createElement('button')
  b.onclick=()=>{if(!inspecting&&allowed('seek')){stop();cursor=i;render()}}
  $('steps').append(b);return b
})
function fresh(){
  const banks=Array.from({length:4},(_,g)=>Object.fromEntries(pads.map((p,i)=>[p,{
    voice:g===0?[9,10,11,0,2,4,3,6,5,7,8,1][i]:g===1?12+i%2:g===2?14+i%3:-1,
    amp:.86,pitch:g===1||g===2?i-3:0
  }])))
  return {banks,delay:.5,input:.5,bpm:96,level:[.84,.75,.76,.8],send:[0,0,0,0],seq:emptySeq(),metro:.55,interval:1}
}
function emptySeq(){return Array.from({length:16},()=>[])}
function demo(bass){
  song.seq=emptySeq()
  for(let i=0;i<16;i++){
    if(!(i%4))write(i,0,'1')
    if(i%8===4)write(i,0,'2')
    if(i%2===0)write(i,0,'3',0,i%4?.75:.38)
    if(bass&&[0,3,6,10,12].includes(i))write(i,1,'1',({0:0,3:7,6:10,10:3,12:5})[i])
  }
}
let inspecting=false
let song=fresh(),volume=.65,group=0,pad='1',mode='MAIN',keys=false,shift=false,erase=false
let lesson=0,stage=0,guided=true,completed=[],jamSong=null,lessonSong=null
try{completed=JSON.parse(localStorage.ep133Completed||'[]')}catch{}
let cursor=0,playing=false,rec=false,count=0,timer,nextAt,nextStep,lastAt,run=0
const selected=()=>song.banks[group][pad]
const step=()=>guided?lessons[lesson].steps[stage]:null
const unitTime=()=>15/song.bpm
const labelFor=v=>v.clip?v.name:v.voice<0?t('空白 · 可导入采样','Empty · Import a sample'):t(sounds[v.voice][1],enSounds[v.voice])
const activeNote=(n,g,p,o)=>n.g===g&&n.p===p&&n.o===o
function write(i,g,p,o=0,v=1){
  const row=song.seq[i]
  const index=row.findIndex(n=>activeNote(n,g,p,o))
  const event={g,p,o,v}
  if(index>=0)row[index]=event
  else row.push(event)
}
function flash(id){
  const b=$(id)
  b.classList.add('pressed')
  clearTimeout(b.timeout)
  b.timeout=setTimeout(()=>b.classList.remove('pressed'),110)
}
function hit(p,v=1){
  display.pulse('NOTE',110)
  const led=$('led'+p)
  led.classList.add('lit')
  clearTimeout(led.timer)
  led.timer=setTimeout(()=>led.classList.remove('lit'),120)
}
function stop(){
  clearInterval(timer);run++;playing=rec=false;count=0;cursor=0
}
function schedule(){
  const c=audio.ctx,session=run
  if(nextAt<c.currentTime-.2)nextAt=c.currentTime
  while(nextAt<c.currentTime+.032){
    const pos=nextStep,when=nextAt
    const row=pos<0?[]:song.seq[pos].slice()
    if(pos<0||(rec&&!(pos%4)))audio.play(0,'1',0,pos<0?1:song.metro,when,pos%16===0?1340:900)
    row.forEach(n=>audio.play(n.g,n.p,n.o,n.v,when))
    setTimeout(()=>{
      if(session!==run)return
      count=pos<0?5+pos/4:0;cursor=Math.max(0,pos);lastAt=when
      row.forEach(n=>{if(n.g===group)hit(n.p,n.v)})
      updateTime()
      if(pos===0&&rec&&step())mark()
    },Math.max(0,(when-c.currentTime)*1000))
    nextStep=(pos+(pos<0?4:1))%16
    nextAt+=unitTime()*(pos<0?4:1)
  }
}
function play(){
  if(playing){stop();return}
  playing=true;count=rec?1:0
  nextStep=rec?-16:0;nextAt=audio.ctx.currentTime+.012
  schedule();timer=setInterval(schedule,15)
}
function updateTime(){
  display.sync()
  let unit='BAR',value='1'+(1+Math.floor(cursor/4))+(1+cursor%4)
  if(mode==='TEMPO'){unit='BPM';value=song.bpm}
  if(mode==='SOUND'){unit='SND';value=selected().clip?999:sounds[selected().voice]?.[0]||0}
  if(mode==='FX'){unit='DLY';value=Math.round(song.send[group]*100)}
  if(mode==='TIMING'){unit='DIV';value=16/song.interval}
  if(count){unit='IN';value=count}
  const str=String(value).padStart(3,'0')
  digits.forEach((parts,i)=>parts.forEach((part,j)=>{
    part.style.display=segments[str[i]].includes(j+1)?'':'none'
  }))
  paths[76].style.display=unit==='BAR'?'':'none'
  const status=unit==='BAR' ? (keys?'KEYS':bankNames[group]+'·'+(pad==='ENTER'?'↵':pad)) : unit
  $('readout').textContent=(rec?'● ':'')+status
  $('readout').style.color=rec?'#c73808':''
  $('readout').setAttribute('aria-label',status+' '+(unit==='BAR'?[...str].join('.'):str))
  stepKeys.forEach((b,i)=>{b.className=(song.seq[i].length?'used ':'')+(i===cursor&&!count?'now':'')})
  if($('grid'))[...$('grid').children].forEach((b,i)=>{
    b.classList.toggle('now',i===cursor&&!count)
    b.classList.toggle('used',song.seq[i].some(n=>n.g===group&&n.p===pad))
  })
  $('ledRECORD').classList.toggle('lit',rec)
  $('ledPLAY').classList.toggle('lit',playing)
}
function render(){
  updateTime()
  ;[...bankNames].forEach((n,i)=>$('led'+n).classList.toggle('lit',group===i))
  $('bpm').innerHTML=song.bpm+' <small>BPM</small>'
  $('slider').value=100*(mode==='FX'?song.send:song.level)[group]
  faderHandle.setAttribute('transform','translate(0 '+(66-.92*slider.value)+')')
  for(const id of ['volume','X','Y']){
    $(id).style.setProperty('--angle',(knobValue(id)*280-140)+'deg')
    $(id).setAttribute('aria-valuenow',Math.round(knobValue(id)*100))
    $(id).setAttribute('aria-label',knobTitle(id))
    $(id).title=knobTitle(id)+t(' · 上下拖动',' · Drag up or down')
  }
  $('toggle').innerHTML=icon(playing?'Square':'Play')
  if(!guided&&!inspecting)updateJam()
  mark()
}
function knobValue(id){
  if(id==='volume')return volume
  if(mode==='SOUND')return id==='X'?selected().amp:(selected().pitch+12)/24
  if(mode==='FX'&&id==='X')return song.delay
  if(mode==='MAIN')return id==='X'?song.input:song.send[group]
  if(mode==='TIMING'&&id==='X')return song.interval===1?1:0
  return id==='X'?(song.bpm-60)/120:song.metro
}
function knobTitle(id){
  if(id==='volume')return t('总音量','Master volume')
  if(mode==='FX'&&id==='X')return t('延迟时间','Delay time')
  if(mode==='MAIN')return id==='X'?t('导入采样增益','Imported sample gain'):t('组延迟发送','Group delay send')
  if(mode==='SOUND')return id==='X'?t('音量','Volume'):t('音高','Pitch')
  if(mode==='TIMING'&&id==='X')return t('步进间隔','Step interval')
  return id==='X'?t('速度','Tempo'):t('录音节拍器','Recording metronome')
}
function turn(id,value){
  if(!allowed(id))return
  audio.start()
  let v=clamp(value),read=Math.round(v*100)+'%'
  const knobLights={MAIN:['SAMPLE','FX'],SOUND:['LEVEL','NOTE'],FX:['FX','METRO'],TIMING:['TIC','METRO'],TEMPO:['BPM','METRO']}
  display.pulse(id==='volume'?'LEVEL':knobLights[mode][id==='X'?0:1],350)
  if(id==='volume')volume=v
  else if(mode==='FX'&&id==='X'){song.delay=v;read=Math.round(30+450*v)+' ms'}
  else if(mode==='MAIN'){
    if(id==='X')song.input=v
    else song.send[group]=v
  }else if(mode==='SOUND'){
    if(id==='X')selected().amp=v
    else read=(selected().pitch=Math.round(v*24-12)) + t(' 半音',' semitones')

  }else if(mode==='TIMING'&&id==='X'){
    song.interval=v<.5?2:1;read='1/'+(16/song.interval)
  }else if(id==='X')read=(song.bpm=Math.round(v*120+60))+' BPM'
  else song.metro=v
  audio.sync()
  toast(knobTitle(id)+'  '+read,800)
  advance(id);render()
}
$('slider').oninput=e=>{
  if(!allowed('slider')){render();return}
  display.pulse('FADER',350)
  const level=+e.target.value
  ;(mode==='FX'?song.send:song.level)[group]=level/100
  audio.sync()
  toast(bankNames[group]+(mode==='FX'?t(' 组延迟 ',' delay '):t(' 组音量 ',' level '))+level+'%',800)
  advance('slider');render()
}
$('toggle').onclick=()=>action('PLAY')
function strike(p,v){
  const o=keys?pads.indexOf(p)-3:0
  if(!keys)pad=p
  if(erase){
    snapshot()
    song.seq=song.seq.map(row=>row.filter(n=>n.g!==group||n.p!==pad))
    erase=false;toast(t('已擦除当前垫的循环音符','Cleared this pad’s notes'));return
  }
  if(selected().voice===-1&&!selected().clip){toast(t('空白垫 · 按 SAMPLE 导入本地声音','Empty pad · Press SAMPLE to import audio'));return}
  audio.play(group,pad,o,v);hit(p,v)
  if(rec&&!count){
    const pos=playing?(cursor+Number(audio.ctx.currentTime-lastAt>=unitTime()/2))%16:cursor
    write(pos,group,pad,o,v)
    if(!playing&&!heldR)rec=false

    if(guided&&lesson===3&&step()?.[0]===p&&!step()[3]())toast(t('已经录入，下一轮再试试目标拍','Recorded. Aim for the target beat on the next pass.'),1000)
  }
}
function action(id,v=1){
  if(inspecting){showControl(id);return}
  audio.start()
  if(!allowed(id))return
  flash(id)
  let event=id
  if(shift&&id!=='SHIFT'){
    shift=false
    if(id==='minus'||id==='plus'){cursor=0;toast(t('回到第 1 步','Back to step 1'))}
    else if(id==='MAIN'){display.pulse('SAVE',550);snapshot();toast(t('已备份当前循环，可在自由演奏中恢复','Loop backed up. Restore it in Free play.'))}
    else toast(t('此组合未模拟，按 ? 查看练习范围','This shortcut is unavailable. Press ? for help.'))
    render();return
  }
  if(bankNames.includes(id)){group=bankNames.indexOf(id);keys=false;pad='1';erase=false}
  else if(pads.includes(id))strike(id,v)
  else switch(id){
    case 'SOUND':case 'MAIN':case 'TEMPO':case 'TIMING':case 'FX':
      mode=id;erase=false
      if(id==='FX')toast(t('练习效果 · 拖动推子加入延迟','Move the fader to add delay'))
      if(id==='TIMING')toast(t('转动 X 在 1/8 与 1/16 步进间切换','Turn X to switch between 1/8 and 1/16 steps'))
      break
    case 'plus':case 'minus':{
      const d=id==='plus'?1:-1
      if(mode==='SOUND'){
        const s=selected()
        s.voice=(s.voice+d+sounds.length)%sounds.length;s.clip=null
        audio.play(group,pad);hit(pad);toast(labelFor(s))

      }else if(mode==='TEMPO'){
        song.bpm=clamp(song.bpm+d,60,180);event='X'
      }else if(mode==='MAIN'){cursor=(cursor+16+song.interval*d)%16;display.pulse('TIC')}
      else toast(t('按 MAIN 移动步进，或用 X 旋钮调整参数','Press MAIN to move between steps or turn X to adjust'))
      break
    }
    case 'KEYS':keys=!keys;toast(keys?t('KEYS · 半音阶','KEYS · Chromatic'):t('已回到打击垫','Back to pads'));break
    case 'RECORD':rec=!rec;if(count)stop();break
    case 'PLAY':play();break
    case 'FADER':display.pulse('FADER',450);mode='MAIN';toast(t('LEVEL · 拖动推子调节本组音量','LEVEL · Move the fader to adjust group volume'));break
    case 'ERASE':erase=!erase;toast(erase?t('点一个垫，擦除它的循环音符。再按 ERASE 取消','Tap a pad to erase its notes. Press ERASE again to cancel.'):t('取消擦除','Erase canceled'));break
    case 'SHIFT':shift=!shift;toast(shift?t('再点 MAIN 备份循环，或点 − 回到开头','Press MAIN to back up the loop or − to return to the start'):t('取消组合键','SHIFT canceled'));break
    case 'SAMPLE':display.pulse('SAMPLE',600);$('file').click();break
  }
  advance(event);render()
}
function allowed(id){
  const s=step()
  if(!s||id==='volume')return true
  if(count){toast(t('听完四拍再开始','Wait for all four clicks'),600);return false}
  if(id===s[0]||(s[0]==='X'&&['plus','minus'].includes(id)))return true
  if(['1','2','3','5'].includes(s[0])&&pads.includes(id)&&!rec&&mode==='MAIN'&&lesson!==5)return true
  toast(t('跟练中 · '+s[1]+'，也可切到自由演奏',s[1]+' or switch to Free play.'))
  return false
}
function mark(){
  if(inspecting)return
  document.querySelectorAll('.target').forEach(el=>el.classList.remove('target'))
  const s=step()
  if(s&&!count)$(s[0]).classList.add('target')
}
function advance(id){
  const s=step()
  if(!s||s[0]!==id||(s[3]&&!s[3]()))return
  stage++
  if(!step()&&!completed.includes(lesson)){
    completed.push(lesson)
    try{localStorage.ep133Completed=JSON.stringify(completed)}catch{}
  }
  if(!step()&&rFromKeyboard)rec=false
  showLesson()
}
function resetControls(){
  stop();mode='MAIN';pad='1';group=0;keys=shift=erase=false
  $('guide').classList.toggle('active',guided);$('jam').classList.toggle('active',!guided)
  audio.sync()
}
function loadLesson(i){
  lesson=i;stage=0;guided=true
  song=lessonSong=fresh()
  if(lessons[i].beat)demo(lessons[i].bass)
  resetControls();showLesson();render()
}
function showLesson(){
  const l=lessons[lesson],done=!step()
  const tasks=l.steps.map((s,i)=>'<div class="task '+(i<stage?'ok':i===stage?'current':'')+'"><i>'+(i<stage?icon('Check'):i+1)+'</i><div><b>'+s[1]+'</b>'+(i===stage?'<p>'+s[2]+'</p>':'')+'</div></div>').join('')
  $('panel').innerHTML=
    '<div class="between"><div class="eyebrow">LESSON '+two(lesson+1)+' / '+two(lessons.length)+'</div><button id="physical">'+t('真机对照','On device')+'</button><button id="catalog">'+icon('List')+t('课程目录','Lessons')+'</button></div>'+
    '<div class="intro"><h1>'+l.title+'</h1><p>'+l.intro+'</p><div class="progress">'+l.steps.map((s,i)=>'<b class="'+(i<=stage?'done':'')+'"></b>').join('')+'</div></div>'+
    '<div class="tasks" aria-live="polite">'+tasks+'</div>'+
    '<div class="hint">'+icon(done?'CircleCheck':'Lightbulb')+'<div>'+(done?t('本课已完成。可以继续试奏，或进入下一项练习。','Lesson complete. Keep playing or move on.'):l.hint)+'</div></div>'+
    '<div class="actions"><button class="mini" id="restart">'+icon('RotateCcw')+t('重新练习','Restart')+'</button><button class="primary '+(done?'complete':'')+'" id="next">'+(lesson===lessons.length-1?t('自由演奏','Free play'):t('下一课','Next lesson'))+icon('ArrowRight')+'</button></div>'
  $('physical').onclick=()=>modal(t('真机练习 · ','On your EP-133 · ')+l.title,
    t(zhHardware[lesson],l.hardware).map((p,i)=>'<div class="hardware"><i>'+two(i+1)+'</i><p>'+p+'</p></div>').join('')+docs())
  $('catalog').onclick=catalog
  $('restart').onclick=()=>loadLesson(lesson)
  $('next').onclick=()=>lesson===lessons.length-1?openJam():loadLesson(lesson+1)
}
function catalog(){
  modal(t('跟练课程','Lessons'),lessons.map((l,i)=>'<button class="'+(i===lesson?'selected':'')+'">'+two(i+1)+'　'+l.title+icon(completed.includes(i)?'CircleCheck':'ChevronRight')+'</button>').join('')+'<p>'+t('每课使用独立练习预设。切换课程会重置当前课堂循环，已完成记录保留在本机。','Each lesson has its own preset. Switching lessons resets the lesson loop. Completed lessons are saved on this device.')+'</p>')
  ;[...$('content').querySelectorAll('button')].forEach((b,i)=>b.onclick=()=>{dialog.close();if(i!==lesson)loadLesson(i)})
}
function cloneSong(src){
  const banks=src.banks.map(bank=>Object.fromEntries(Object.entries(bank).map(([k,v])=>[k,{...v}])))
  return {...structuredClone({...src,banks:[]}),banks}
}
let backups=new WeakMap()
function snapshot(){backups.set(song,cloneSong(song))}
function openJam(){
  if(!guided)return
  if(!jamSong)jamSong=cloneSong(song)
  song=jamSong;guided=false;resetControls()
  showJam()
}
function showJam(){
  $('panel').innerHTML=
    '<div class="between"><div class="eyebrow">'+icon('AudioLines')+' LIVE</div><button id="preset">'+icon('Play')+t('示范节奏','Play demo')+'</button></div>'+
    '<div><h1>'+t('自由演奏','Free play')+'</h1><p>'+t('选择一个打击垫，点下方格子写入或移除音符。每行两拍，按空格播放。','Select a pad, then click cells to add or remove notes. Each row spans two beats. Press Space to play.')+'</p></div>'+
    '<div><div id="context"></div><div id="grid"></div></div>'+
    '<div class="row"><button id="upload">'+icon('FileAudio')+t('导入声音','Import audio')+'</button><button id="clear">'+icon('Trash2')+t('清空循环','Clear loop')+'</button></div>'+
    '<div class="hint">'+icon('Lightbulb')+'<div>'+t('点 SOUND 后用 − / ＋ 切换音色。按 TEMPO 后上下拖动橙色旋钮调速。练习循环和本地音频只在本次页面中保留。','Press SOUND and use − or + to change sounds. Press TEMPO and drag the orange knob to change speed. Reloading clears loops and imported audio.')+'</div></div>'+
    '<div class="actions"><button class="mini" id="undo">'+icon('Undo2')+t('恢复备份','Restore')+'</button><button class="primary" id="copy">'+t('载入课堂循环','Load lesson loop')+'</button></div>'
  for(let i=0;i<16;i++){
    const b=document.createElement('button');b.textContent=i+1
    b.setAttribute('aria-label',stepKeys[i].title)
    b.onclick=()=>{
      audio.start()
      if(selected().voice<0&&!selected().clip){toast(t('这个垫还没有声音，请先导入','Import a sound for this pad first'));return}
      const row=song.seq[i],filtered=row.filter(n=>n.g!==group||n.p!==pad)
      if(row.length===filtered.length){write(i,group,pad);audio.play(group,pad);hit(pad)}
      else song.seq[i]=filtered
      if(!playing)cursor=i
      updateTime()
    }
    $('grid').append(b)
  }
  $('upload').onclick=()=>action('SAMPLE')
  $('clear').onclick=()=>{if(!song.seq.some(row=>row.length))return; snapshot();stop();song.seq=emptySeq();render();toast(t('已清空 · 可恢复备份','Loop cleared · Use Restore to bring it back'))}
  $('preset').onclick=()=>{
    audio.start();snapshot();Object.assign(song,fresh());resetControls();demo(true);play();render()
  }
  $('copy').onclick=()=>{snapshot();Object.assign(song,cloneSong(lessonSong));resetControls();render();toast(t('已载入课堂循环','Lesson loop loaded'))}
  $('undo').onclick=()=>{
    const old=backups.get(song)
    if(!old)return toast(t('还没有备份','No backup yet'))
    snapshot();Object.assign(song,old);resetControls();render()
  }
  render()
}
function updateJam(){
  $('context').textContent=bankNames[group]+' · '+pad+'  /  '+labelFor(selected())
  $('undo').disabled=!backups.has(song)
}
$('jam').onclick=()=>{leaveComposer();openJam()}
$('guide').onclick=()=>{
  if(leaveComposer()&&guided)return
  if(guided)return catalog()
  guided=true;song=lessonSong
  // Restart an unfinished exercise so mode and transport match its first task.
  if(step()&&stage){loadLesson(lesson);toast(t('已回到本课开头','Back to the start of the lesson'));return}
  resetControls();showLesson();render()
}
$('file').onchange=async e=>{
  const file=e.target.files[0];e.target.value=''
  if(!file)return
  const target=selected(),before=song
  if(file.size>20*1024*1024)return toast(t('请选择 20 MB 以内的音频文件','Choose an audio file up to 20 MB'))
  try{
    const clip=await audio.ctx.decodeAudioData(await file.arrayBuffer())
    if(clip.duration>15)return toast(t('请使用 15 秒以内的短采样','Choose a sample up to 15 seconds long'))
    if(before!==song)return
    Object.assign(target,{clip,name:file.name.slice(0,20),pitch:0})
    display.pulse('SAMPLE',600);render();toast(t('已载入，敲击当前垫试听','Sample loaded. Tap the pad to listen.'))
  }catch{toast(t('无法解码，请试试 WAV 或 MP3','Couldn’t decode the file. Try WAV or MP3.'))}
}
$('shortcuts').onclick=()=>modal(t('键盘与鼠标','Keyboard and mouse'),
  '<p>'+t('数字键 <kbd>0</kbd> 至 <kbd>9</kbd>、<kbd>.</kbd> 和 <kbd>Return</kbd> 对应十二个打击垫。按 <kbd>A</kbd> 至 <kbd>D</kbd> 切换组。','Play the 12 pads with <kbd>0</kbd> to <kbd>9</kbd>, <kbd>.</kbd> and <kbd>Return</kbd>. Use <kbd>A</kbd> to <kbd>D</kbd> to switch groups.')+'</p>'+
  '<p>'+t('<kbd>空格</kbd> 播放或停止　<kbd>R</kbd> 录音<br><kbd>S</kbd> 声音　<kbd>M</kbd> 主界面　<kbd>T</kbd> 速度<br><kbd>K</kbd> 琴键　<kbd>−</kbd> <kbd>+</kbd> 前后调整','<kbd>Space</kbd> Play or stop　<kbd>R</kbd> Record<br><kbd>S</kbd> Sound　<kbd>M</kbd> Main　<kbd>T</kbd> Tempo<br><kbd>K</kbd> Keys　<kbd>−</kbd> <kbd>+</kbd> Adjust or step')+'</p>'+
  '<p>'+t('上下拖动旋钮或滚动鼠标滚轮调节。按 Esc 停止播放并重置未完成的跟练。逐步录音时按住 R 再敲垫，或依次点击 RECORD 和打击垫。','Drag a knob vertically or use the mouse wheel. Esc stops playback and resets an unfinished exercise. To record a step, hold R and tap a pad, or click RECORD followed by a pad.')+'</p>')
const docs=()=>'<a href="https://teenage.engineering/guides/ep-133/get-started" target="_blank" rel="noreferrer">'+t('打开官方入门指南','Official getting started guide')+' '+icon('ExternalLink')+'</a>'
$('help').onclick=()=>modal('TE Simulator · EP-133',
  '<p>'+t('按橙色光圈提示练习，选「课程目录」可以跳课。点「自由演奏」试试自己做一段，或载入刚录好的课堂循环。','Follow the orange outline. Choose Lessons to jump to a different exercise. In Free play you can make your own beat or load your lesson loop.')+'</p>'+
  '<p>'+t('面板图来自 ','Panel illustration from the ')+'<a href="https://teenage.engineering/guides/ep-133" target="_blank" rel="noreferrer">'+t('teenage engineering 官方指南','teenage engineering guide')+'</a>'+t('。','.')+'</p>'+
  '<p>'+t('这是非官方教学模拟器。音色由浏览器合成，界面、音色编号和声音可能与真机不同。模拟单小节 4/4 循环，实时录音按十六分音符量化。','This unofficial simulator synthesizes sounds in your browser. Controls, sample numbers and sounds can differ from the EP-133. The loop is one bar of 4/4. Live notes snap to sixteenth notes.')+'</p>'+
  '<p>'+t('简化功能包括 SAMPLE 本地导入、FX 延迟、SHIFT + MAIN 临时备份、ERASE 按垫清除和 TIMING 步进间隔。未模拟固件、项目管理、切片、麦克风录音或完整组合键。','SAMPLE imports audio, FX adds delay, SHIFT + MAIN backs up the loop, ERASE clears a pad’s notes and TIMING changes step size. Firmware, project management, slicing, mic recording and some shortcuts are outside the simulator’s scope.')+'</p>'+
  '<p>'+t('连接 MIDI 只接收音符。请先调低音量，再试音。刷新页面会清除练习循环。','MIDI input only receives notes. Lower the volume before playing. Reloading the page clears your loops.')+'</p>'+docs()+
  '<div><a href="https://github.com/paulzheng116/TE-Simulator" target="_blank" rel="noreferrer">'+t('GitHub 项目源码','Source on GitHub')+' '+icon('ExternalLink')+'</a></div>')
let heldR=false,rFromKeyboard=false
const shortcuts={' ':'PLAY',r:'RECORD',s:'SOUND',t:'TEMPO',m:'MAIN',k:'KEYS','=':'plus','+':'plus','-':'minus',enter:'ENTER',arrowright:'plus',arrowleft:'minus'}
window.addEventListener('keydown',e=>{
  if(inspecting&&e.key==='Escape'&&!dialog.open){setInspect(false);return}
  if(usingProducts(e)||e.target.id==='github'||!$('arranger').hidden||dialog.open||e.metaKey||e.ctrlKey||e.altKey||e.isComposing)return
  if(e.target.tagName==='INPUT'&&e.key.startsWith('Arrow'))return
  if(e.key==='Escape'){
    if(playing||rec){
      if(step())loadLesson(lesson)
      else {stop();render()}
    }
    return
  }
  if(e.key==='?')return $('shortcuts').click()
  if(e.key===' '&&e.target.closest('#languages,#quick,#keyIndex')&&e.target.matches(':focus-visible'))return
  if(e.key==='Enter'&&e.target.tagName==='BUTTON'&&e.target.matches(':focus-visible'))return
  const key=e.key.toLowerCase(),id=shortcuts[key]||(/^[a-d0-9.]$/.test(key)?key.toUpperCase():null)
  if(!id)return
  e.preventDefault()
  if(e.repeat&&!['minus','plus'].includes(id))return
  if(id==='RECORD'&&!inspecting)heldR=true
  if(heldR&&pads.includes(id)&&!playing&&rec)rFromKeyboard=true
  action(id)
})
function releaseR(){
  if(heldR&&rFromKeyboard&&!playing){rec=false;render()}
  heldR=rFromKeyboard=false
}
window.addEventListener('keyup',e=>{if(e.key.toLowerCase()==='r')releaseR()})
window.addEventListener('blur',releaseR)
let midiPort,access
function detach(){
  if(midiPort)midiPort.onmidimessage=null
  midiPort=null
  $('midi').classList.remove('live')
  updateMidiLabel()
}
function onMidi({data:[status,note,velocity]}){
  if(inspecting||!$('arranger').hidden||dialog.open||(status&240)!==144||!velocity)return
  if(note<36||note>83){toast(t('收到音符 '+note+' · 练习映射为 36–83','Note '+note+' is outside the 36–83 range.'));return}
  const g=Math.floor((note-36)/12)
  if(g!==group&&!keys){
    action(bankNames[g]);if(group!==g)return
  }
  action(pads[(note-36)%12],velocity/127)
}
$('midi').onclick=async()=>{
  if(midiPort){detach();toast(t('已停止监听 MIDI','MIDI input disconnected'));return}
  audio.start()
  if(!navigator.requestMIDIAccess)return modal(t('此浏览器没有 MIDI 接口','MIDI unavailable in this browser'),'<p>'+t('请用桌面版 Chrome 打开模拟器，或继续用鼠标和电脑键盘练习。','Open the simulator in desktop Chrome or keep playing with your mouse and keyboard.')+'</p>')
  try{
    access=await navigator.requestMIDIAccess({sysex:false})
    const input=[...access.inputs.values()].find(p=>/ep.?133|k\.o\.\s*ii/i.test(p.name))
    if(!input)return modal(t('未找到 EP-133','EP-133 not found'),'<p>'+t('检查 USB 数据线和电源，确认 macOS 的 MIDI 设备列表里能看到 EP-133，再点连接。','Check the USB cable and power. Make sure the EP-133 appears in the macOS MIDI device list, then reconnect.')+'</p>')
    await input.open()
    midiPort=input;input.onmidimessage=onMidi
    access.onstatechange=()=>{if(input.state==='disconnected'&&midiPort===input){detach();toast(t('EP-133 已断开','EP-133 disconnected'))}}
    $('midi').classList.add('live')
    updateMidiLabel()
    modal(t('已监听 EP-133 输入','Listening to your EP-133'),'<p>'+t('仅接收 Note On，不向真机发指令。这里把 36–83 号音符按官方触发音符表分配给四组。真机需要配置为发出相应音符，功能键仍在网页上操作。','The simulator receives Note On messages only. It sends nothing to the device. Notes 36–83 map to the four groups. Configure the EP-133 to send these notes. Use the on-screen controls for function buttons.')+'</p><p>'+t('如果按垫没有响应，请检查真机的 MIDI 输出分配。网页不会自动读取它的项目或声音。','If the pads don’t respond, check your MIDI output assignments. The simulator can’t read your projects or sounds.')+'</p><a href="https://teenage.engineering/guides/ep-133/system" target="_blank" rel="noreferrer">'+t('查看官方 MIDI 音符表','Official MIDI note map')+' '+icon('ExternalLink')+'</a>')
  }catch{detach();modal(t('MIDI 未连接','MIDI connection failed'),'<p>'+t('请在 Chrome 的网站设置中允许 MIDI 访问，然后重试。鼠标和键盘仍然可用。','Allow MIDI access in Chrome site settings and try again. You can still use your mouse and keyboard.')+'</p>')}
}
// Repaint text only. Keep the active transport, song and lesson cursor intact.
function updateMidiLabel(){
  display.sync()
  const message=midiPort?t('EP-133 · 断开','Disconnect'):t('连接 MIDI','Connect MIDI')
  describe($('midi'),message)
  $('midi').querySelector('span').textContent=message
}
function describe(el,text){
  el.title=text
  el.setAttribute('aria-label',text)
}
function localize(){
  lessons=t(zhLessons,englishLessons)
  document.documentElement.lang=t('zh-CN','en')
  document.title='TE Simulator · EP-133 K.O. II'
  showProduct('EP-133',t('切换产品','Switch product'))
  $('guide').lastChild.textContent=t('跟练课程','Lessons')
  $('jam').lastChild.textContent=t('自由演奏','Free play')
  $('languages').setAttribute('aria-label',t('语言','Language'))
  for(const code of ['zh','en'])$(code).setAttribute('aria-pressed',code===language)
  describe($('shortcuts'),t('键盘快捷键','Keyboard shortcuts'))
  describe($('github'),t('GitHub 项目源码','Source on GitHub'))
  describe($('help'),t('使用帮助','Help'))
  describe($('toggle'),t('播放或停止','Play or stop'))
  $('panel').setAttribute('aria-label',t('练习指导','Practice instructions'))
  $('machine').setAttribute('aria-label',t('EP-133 K.O. II 模拟面板','EP-133 K.O. II simulator'))
  dialog.querySelector('button').setAttribute('aria-label',t('关闭','Close'))
  slider.setAttribute('aria-label',t('组推子','Group fader'))
  const englishLabels={plus:'Plus',minus:'Minus',SOUND:'Edit sound',MAIN:'Main',TEMPO:'Tempo',FADER:'Fader',KEYS:'Keys mode',TIMING:'Step interval',SAMPLE:'Import local audio',ERASE:'Erase',FX:'Effects',SHIFT:'Shift',PLAY:'Play or stop',RECORD:'Record'}
  for(const [id,label] of Object.entries(labels))describe($(id),t(label,englishLabels[id]))
  for(const id of bankNames)describe($(id),t(id+' 组','Group '+id))
  for(const id of pads)describe($(id),t('打击垫 ','Pad ')+id)
  stepKeys.forEach((el,i)=>describe(el,t('第 '+(i+1)+' 步','Step '+(i+1))))
  updateMidiLabel()
}
for(const code of ['zh','en'])$(code).onclick=()=>{
  if(language===code)return
  language=code
  try{localStorage.ep133Language=code}catch{}
  $('toast').classList.remove('show')
  $('toast').textContent=''
  localize()
  toolsText()
  if(inspecting)showControl(focusControl)
  else if(guided){showLesson();render()}
  else showJam()
  if(!$('arranger').hidden)showComposer()
}
localize()
loadLesson(0)
