;(()=>{
 const state=document.getElementById('offline-state')
 if(!('serviceWorker' in navigator)){state.textContent='Cần mạng để mở ứng dụng';return}
 let pending=false,reloading=false,checking=false,last=0
 const sw=navigator.serviceWorker
 function apply(){
  if(!pending||reloading||document.hidden||campus.academy.progress.busy)return
  if(!document.querySelector('#campus[open] .tab-screen')||document.querySelectorAll('dialog[open]').length!==0)return
  if(document.activeElement?.matches('input, textarea, [contenteditable]'))return
  reloading=true
  try{sessionStorage.setItem('update-tab',document.querySelector('.campus-body').dataset.view)}catch{}
  location.reload()
 }
 let tab
 try{tab=sessionStorage.getItem('update-tab');sessionStorage.removeItem('update-tab')}catch{}
 if(tab&&campus.box.open){
  const button=[...document.querySelectorAll('#academy-tabs button')].find(b=>b.textContent===tab)
  button?.click()
 }
 window.webUpdate15=()=>setTimeout(apply,100)
 const installed=!!sw.controller
 let controlled=installed
 sw.addEventListener('controllerchange',()=>{
  if(controlled){
   pending=true
   state.textContent='Đã tải bản mới. Tự cập nhật khi về tab chính.'
   apply()
  }
  controlled=true
 })
 sw.register('./sw.js',{updateViaCache:'none'}).then(reg=>{
  sw.ready.then(()=>{if(!pending)state.textContent='Sẵn sàng học ngoại tuyến · Tự động cập nhật'})
  function watch(){
   const worker=reg.installing
   if(!worker)return
   state.textContent=reg.active?'Đang tải phiên bản mới…':'Đang lưu bài học ngoại tuyến…'
   worker.addEventListener('statechange',()=>{
    if(worker.state==='redundant')state.textContent=reg.active?'Giữ bản hiện tại. Sẽ thử cập nhật lại.':'Chưa lưu được. Hãy mở lại khi có mạng.'
   })
  }
  reg.addEventListener('updatefound',watch);watch()
  async function check(){
   if(pending){apply();return}
   if(checking||!navigator.onLine||document.hidden||Date.now()-last<60000)return
   checking=true;last=Date.now()
   try{await reg.update()}catch{state.textContent='Chưa kiểm tra được phiên bản. Sẽ tự thử lại.'}
   finally{checking=false}
  }
  addEventListener('online',()=>{last=0;check()})
  document.addEventListener('visibilitychange',check)
  setInterval(check,15*60000)
 }).catch(()=>state.textContent='Chưa thể lưu bài học ngoại tuyến')
 function notify(){
  const time=records.get('remind15'),now=new Date(),day=now.toDateString()
  if(!time||!('Notification' in window)||Notification.permission!=='granted'||!learning.due().length||
   now.getHours()*60+now.getMinutes()<Number(time)||records.get('notified15')===day)return
  sw.ready.then(reg=>reg.showNotification('Hiragana · Đến giờ ôn',{body:learning.due().length+' mục đến hạn. Chạm để học.',icon:'./icon192.png',tag:'due15'}))
   .then(()=>records.put('notified15',day)).catch(()=>{})
 }
 window.remind15=async time=>{
  const out=document.getElementById('remind15')
  if(time===null){out.textContent='Chọn giờ nhắc trước khi bật.';return}
  if(!time){records.put('remind15',null);out.textContent='Đã tắt nhắc ôn trên Web.';return}
  try{
   if(!('Notification' in window)||await Notification.requestPermission()!=='granted')throw Error()
   const [h,m]=time.split(':').map(Number)
   records.put('remind15',String(h*60+m))
   out.textContent='Đã bật nhắc ôn lúc '+time+' khi có bài đến hạn.'
   notify()
  }catch{out.textContent='Chưa có quyền thông báo. Bạn có thể dùng Thêm vào lịch.'}
 }
 setInterval(notify,60000)
 document.addEventListener('visibilitychange',notify)
 notify()
})()
