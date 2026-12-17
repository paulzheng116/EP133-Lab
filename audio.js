// All sounds are synthesized locally, except clips imported by the player.
const sounds = [
  [1,'底鼓 Kick'],[2,'深底鼓 Sub'],[100,'军鼓 Snare'],[101,'拍手 Clap'],
  [200,'闭镲 Hi-hat'],[201,'开镲 Open hat'],[300,'低嗵鼓 Tom'],[301,'高嗵鼓 Tom'],
  [302,'响木 Rim'],[303,'沙锤 Shaker'],[304,'牛铃 Bell'],[305,'碰镲 Crash'],
  [400,'贝斯 Bass'],[401,'合成贝斯 Synth'],[500,'电钢琴 Keys'],[501,'拨弦 Pluck'],[502,'和弦 Chord']
]
const audio = {
  start(context){
    if(!this.ctx){
      const c = this.ctx = context || new AudioContext()
      const master = this.master = c.createGain()
      const compressor = c.createDynamicsCompressor()
      master.connect(compressor).connect(c.destination)
      this.groups = Array.from({length:4},()=>c.createGain())
      this.delay=c.createDelay(1)
      const feedback=c.createGain()
      feedback.gain.value=.3
      this.delay.delayTime.value=.255
      this.delay.connect(feedback).connect(this.delay)
      this.delay.connect(master)
      this.groups.forEach(output=>{
        output.connect(master)
        output.send=c.createGain()
        output.connect(output.send).connect(this.delay)
      })
      this.noise=c.createBuffer(1,c.sampleRate,c.sampleRate)
      const samples=this.noise.getChannelData(0)
      for(let i=0;i<samples.length;i++) samples[i]=Math.random()*2-1
      this.sync()
    }
    if(!context&&this.ctx.state==='suspended') this.ctx.resume()
  },
  sync(){
    if(!this.ctx) return
    const mix=this.mix||song
    const set=(param,value)=>{
      if(this.mix)param.value=value
      else param.setTargetAtTime(value,this.ctx.currentTime,.01)
    }
    set(this.delay.delayTime,.03+.45*mix.delay)
    set(this.master.gain,this.mix ? .8 : volume*.8)
    this.groups.forEach((g,i)=>{
      set(g.gain,mix.level[i])
      set(g.send.gain,mix.send[i])
    })
  },
  play(group,pad,offset=0,velocity=1,when,click=0){
    const c=this.ctx
    if(!c)return
    const t=when??c.currentTime
    const mix=this.mix||song
    const noiseBuffer=this.noise
    const {voice,amp,pitch,clip}=mix.banks[group][pad]
    const ratio=2**((pitch+offset)/12)
    const dest=click?this.master:this.groups[group]
    function envelope(source,start,level,len,attack=.002){
      const e=c.createGain(),g=e.gain
      g.setValueAtTime(0,start)
      g.linearRampToValueAtTime(Math.max(.0001,level*velocity*(click?1:amp)),start+attack)
      g.exponentialRampToValueAtTime(.0001,start+len)
      source.connect(e).connect(dest)
      return e
    }
    function tone(freq,len,level,wave='sine',end=0,delay=0){
      const src=c.createOscillator(),start=t+delay
      src.type=wave
      src.frequency.value=freq*(click?1:ratio)
      if(end){
        src.frequency.setValueAtTime(freq*ratio,start)
        src.frequency.exponentialRampToValueAtTime(end*ratio,start+Math.min(.075,len*.4))
      }
      envelope(src,start,level,len)
      src.start(start);src.stop(start+len+.01)
    }
    function noise(freq,len,level,delay=0,type='highpass'){
      const n=c.createBufferSource(),f=c.createBiquadFilter()
      n.buffer=noiseBuffer
      f.type=type; f.frequency.value=Math.min(17000,freq*ratio)
      n.connect(f)
      envelope(f,t+delay,level,len)
      n.start(t+delay);n.stop(t+delay+len)
    }
    if(click) return tone(click,.08,.32)
    if(clip){
      const n=c.createBufferSource(),g=c.createGain()
      n.buffer=clip;n.playbackRate.value=ratio;g.gain.value=amp*velocity*mix.input*2
      n.connect(g).connect(dest);n.start(t)
      return
    }
    if(voice<0) return
    switch(voice){
      case 0:case 1:tone(163,voice?.96:.59,1.2,'sine',voice?39:52);noise(900,.034,.24);break
      case 2:tone(245,.23,.55,'triangle',163);noise(1350,.36,.8);break
      case 3:for(let i=0;i<3;i++)noise(1450,i===2?.42:.043,1,i*.017,'bandpass');break
      case 4:case 5:noise(6800,voice===4?.115:.58,.55);noise(9000,.06,.38);break
      case 6:case 7:tone(255,.51,.85,'sine',voice===6?91:141);break
      case 8:tone(507,.103,.53,'triangle');tone(1130,.063,.22);break
      case 9:noise(4600,.18,.55,.01,'bandpass');break
      case 10:tone(540,.24,.19,'square');tone(800,.19,.15,'square');break
      case 11:noise(3600,.99,.42);noise(8400,.87,.37);break
      default:{
        const base=voice<14?65.406:261.626
        const intervals=voice===16?[0,3,7,10]:[0]
        for(const semi of intervals){
          const f=base*2**(semi/12), level=1/Math.sqrt(intervals.length)
          tone(f,voice===15?.48:1.25,.56*level,voice===13?'triangle':'sine')
          tone(f*2.005,.71,.18*level,voice===15?'triangle':'sine')
          tone(f*3,.31,.085*level)
        }
      }
    }
  }
}
