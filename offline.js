const offlineState=document.getElementById('offline-state')
if('serviceWorker' in navigator){
 navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).then(reg=>{
  navigator.serviceWorker.ready.then(()=>offlineState.textContent='Sẵn sàng học ngoại tuyến')
  const worker=reg.installing
  if(worker)worker.addEventListener('statechange',()=>{
   if(worker.state==='redundant'&&!reg.active)offlineState.textContent='Chưa lưu được bộ thẻ. Hãy mở lại khi có mạng.'
  })
 }).catch(()=>offlineState.textContent='Chưa thể lưu bộ thẻ ngoại tuyến')
}else offlineState.textContent='Cần mạng để mở ứng dụng'
