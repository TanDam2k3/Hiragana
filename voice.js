// A recording belongs to this exercise only. No upload or persistent browser storage.
const voice=(()=>{
 let stream,recorder,url,timer,token=0
 const android=location.href.startsWith('file:///android_asset/')
 function stop(){
  document.querySelector('.voice-box audio')?.pause()
  if(recorder?.state==='recording')recorder.stop()
  clearTimeout(timer)
  stream?.getTracks().forEach(t=>t.stop())
  stream=null
 }
 function reset(){
  token++;stop()
  if(url)URL.revokeObjectURL(url)
  url=null;recorder=null
 }
 function markup(){
  return `<div class="voice-box"><b>Đọc theo mẫu</b><p>Bản thu tối đa 12 giây, chỉ dùng trên máy. Đóng bài để xóa.</p>
   ${android?'<a class="hub-action" href="hiragana://record">Thu & nghe giọng</a>':'<button class="hub-action record">Thu giọng</button><small role="status"></small><audio controls hidden></audio>'}</div>`
 }
 function bind(area){
  const button=area.querySelector('.record')
  if(!button){area.querySelector('.voice-box a').onclick=stopSound;return}
  const output=button.nextElementSibling,player=output.nextElementSibling
  player.onplay=stopSound
  button.onclick=async()=>{
   if(recorder?.state==='recording'){stop();return}
   if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder){
    output.textContent='Cần trình duyệt hỗ trợ thu âm và kết nối HTTPS. Bạn vẫn có thể đọc theo mẫu.';return
   }
   stopSound();player.pause();reset()
   player.hidden=true
   const attempt=token
   button.disabled=true
   output.textContent='Đang chờ quyền dùng micro…'
   try{
    const input=await navigator.mediaDevices.getUserMedia({audio:true})
    if(attempt!==token||document.hidden){input.getTracks().forEach(t=>t.stop());return}
    stream=input
    const chunks=[]
    const r=recorder=new MediaRecorder(input)
    r.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)}
    r.onstop=()=>{
     if(attempt!==token)return
     stop()
     button.textContent='Thu lại'
     if(!chunks.length){output.textContent='Chưa có âm thanh. Thử thu lại.';return}
     url=URL.createObjectURL(new Blob(chunks,{type:r.mimeType}))
     player.src=url;player.hidden=false
     output.textContent='Nghe lại và so với câu mẫu.'
    }
    r.start()
    output.textContent='Đang thu · Tự dừng sau 12 giây'
    button.textContent='Dừng thu'
    timer=setTimeout(stop,12000)
   }catch(error){
    if(attempt!==token)return
    reset()
    output.textContent='Chưa thu được. Hãy kiểm tra quyền micro của trình duyệt rồi thử lại.'
   }finally{button.disabled=false}
  }
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden){stop();document.querySelector('.voice-box audio')?.pause()}})
 window.addEventListener('pagehide',reset)
 return {markup,bind,stop,reset}
})()
