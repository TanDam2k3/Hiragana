// Short, local sound cues. A single source keeps fast swipes from layering.
let soundEnabled=records.get('soundEnabled')!=='off'
let effectsContext=null, playingCue=null
const cues=new Map()
function makeCue(ctx,name){
 const duration={flip:.105,left:.21,right:.26,correct:.48,wrong:.34}[name]
 const buffer=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*duration),ctx.sampleRate)
 const samples=buffer.getChannelData(0)
 function note(start,hz,length,volume,endHz=hz){
  let phase=0
  for(let i=Math.round(start*ctx.sampleRate),j=0;i<samples.length;i++,j++){
   const t=j/ctx.sampleRate,u=t/length
   if(u>=1)break
   phase+=2*Math.PI*(hz+(endHz-hz)*u)/ctx.sampleRate
   const env=Math.min(1,t/.006)*Math.exp(-4*u)*(1-u*u)
   samples[i]+=volume*env*(Math.sin(phase)+.16*Math.sin(phase*2)+.06*Math.sin(phase*3))
  }
 }
 if(name==='flip'||name==='left'||name==='right'){
  const flip=name==='flip'
  let low=0,high=0
  for(let i=0;i<samples.length;i++){
   const t=i/ctx.sampleRate,u=t/(flip ? 0.095:.16)
   if(u>1)break
   const noise=Math.random()*2-1
   low+=.06*(noise-low)
   high+=(flip ? 0.52:.12+.25*(name==='right'?u:1-u))*(noise-high)
   samples[i]=(high-low)*Math.sin(Math.PI*u)**2*(flip ? 0.25:.38)
  }
  if(flip)note(.036,360,.066,.065,145)
  if(name==='left')note(.055,410,.15,.105,218)
  if(name==='right')note(.06,659,.19,.115,880)
 }else if(name==='correct'){
  note(0,659.25,.23,.14)
  note(.085,830.61,.24,.13)
  note(.17,987.77,.31,.14)
 }else{
  note(0,330,.16,.14,300)
  note(.13,246.94,.21,.125,220)
 }
 return buffer
}
function stopCue(){
 if(playingCue){playingCue.stop();playingCue=null}
}
function cue(name){
 if(!soundEnabled||!preferences.effects||!window.AudioContext)return
 try{
  stopCue()
  if(!effectsContext)effectsContext=new AudioContext()
  const ctx=effectsContext
  if(ctx.state==='suspended')ctx.resume().catch(()=>stopCue())
  if(!cues.has(name))cues.set(name,makeCue(ctx,name))
  const node=ctx.createBufferSource()
  node.buffer=cues.get(name)
  node.connect(ctx.destination)
  node.onended=()=>{node.disconnect();if(playingCue===node)playingCue=null}
  playingCue=node
  node.start()
 }catch(error){console.warn('Audio effect unavailable',error)}
}
function syncSoundControls(){
 main.classList.toggle('muted',!soundEnabled)
 main.querySelectorAll('.listen').forEach(button=>button.disabled=!soundEnabled)
}
function toggleSound(){
 soundEnabled=!soundEnabled
 records.put('soundEnabled',soundEnabled?'on':'off')
 if(!soundEnabled){stopCue();stopSound()}
 syncSoundControls()
 if(soundEnabled&&main.classList.contains('listening'))playQuestion()
 if(settingsBox.open)syncSettings()
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopCue()})
window.addEventListener('pagehide',stopCue)
