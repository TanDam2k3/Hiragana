// Only durable progress crosses devices. A live quiz, pen strokes and interface
// preferences belong to their own window. Keep the last common state for edits.
function mergeProgress(here,there,base,deckKeys){
 const pack=JSON.stringify,read=JSON.parse
 const result=mergeEight(here,there)
 const union=(a,b,old=[])=>{
  const x=new Map(a.map(v=>[pack(v),v])),y=new Map(b.map(v=>[pack(v),v]))
  const both=new Map([...x,...y])
  for(const item of old)if(!x.has(pack(item))||!y.has(pack(item)))both.delete(pack(item))
  return [...both.values()]
 }
 function counts(a,b,c){
  for(const [k,row] of Object.entries(b)){
   if(['__proto__','constructor','prototype'].includes(k))throw Error('file')
   if(!Object.hasOwn(a,k)){Object.defineProperty(a,k,{value:row,enumerable:true,writable:true});continue}
   for(const [field,n] of Object.entries(row)){
    const m=a[k][field]||0,p=c?.[k]?.[field]||0
    a[k][field]=c&&Math.min(n,m)>=p?n+m-p:Math.max(n,m)
   }
  }
 }
 const original=read(here.study4),study=read(result.study4),other=read(there.study4),previous=base&&read(base.study4)
 for(const k of ['days','skills']){
  study[k]=read(here.study4)[k]
  counts(study[k],other[k],previous?.[k])
 }
 for(const [id,card] of Object.entries(other.cards)){
  const own=original.cards[id]
  if(!own)continue
  for(const [skill,p] of Object.entries(card.practice||{})){
   const q=own.practice?.[skill],old=previous?.cards[id]?.practice?.[skill]
   if(!q||!previous)continue
   const merged=study.cards[id].practice[skill]
   for(const field of ['tries','hits','hints','miss'])merged[field]=Math.max(p[field],q[field],p[field]+q[field]-(old?.[field]||0))
  }
 }
 for(const [key,error] of Object.entries(other.errors)){
  const own=original.errors[key],old=previous?.errors[key]
  if(!own||error.when>own.when)study.errors[key]={...error}
  if(previous&&own&&study.errors[key])study.errors[key].count=Math.max(error.count,own.count,error.count+own.count-(old?.count||0))
 }
 result.study4=pack(study)
 const x=read(result.academy5),y=read(there.academy5),a=read(here.academy5),c=base&&read(base.academy5)
 if(x&&a&&y){
  counts(x.days,y.days,c?.days)
  for(const [k,n] of Object.entries(y.mistakes)){
   const m=a.mistakes[k]||0
   x.mistakes[k]=c?Math.max(n,m,n+m-(c.mistakes[k]||0)):Math.max(n,m)
  }
  x.history=union(a.history,y.history).slice(0,30)
  x.saved=Object.fromEntries(union(Object.keys(a.saved),Object.keys(y.saved),Object.keys(c?.saved||{})).map(k=>[k,true]))
  if(a.seven&&y.seven){
   const used=new Map()
   for(const event of (c?.seven?.events||a.seven.events))used.set(pack(event),(used.get(pack(event))||0)+1)
   const additional=y.seven.events.filter(event=>{
    const k=pack(event),n=used.get(k)||0
    if(!n)return true
    used.set(k,n-1);return false
   })
   x.seven.events=[...a.seven.events,...additional].sort((a,b)=>a[0]-b[0]).slice(-3000)
   x.seven.stage=Math.max(a.seven.stage,y.seven.stage)
   x.seven.stars=union(a.seven.stars,y.seven.stars,c?.seven?.stars)
  }
  if(a.sets6||y.sets6)x.sets6=union(a.sets6||[],y.sets6||[],c?.sets6)
  if(a.eight&&y.eight){
   for(const k of ['entries','cards','results'])x.eight[k]=union(a.eight[k],y.eight[k],c?.eight?.[k])
   x.eight.results=x.eight.results.sort((a,b)=>b[0]-a[0]).slice(0,100)
   x.eight.entries=x.eight.entries.sort((a,b)=>b[0]-a[0]).slice(0,180)
   const kept=new Set(x.eight.cards.map(pack))
   if(x.nine)x.nine.reviews=x.nine.reviews.filter(r=>kept.has(r[0]))
  }
  if(a.nine&&y.nine)x.nine.at=Math.max(x.nine.at,y.nine.at)
  if(a.ten&&y.ten)x.ten.notes=union(a.ten.notes,y.ten.notes,c?.ten?.notes)
  if(a.eleven&&y.eleven)x.eleven.star=union(a.eleven.star,y.eleven.star,c?.eleven?.star)
  result.academy5=pack(x)
 }
 for(const k of deckKeys){
  if(!here[k]){result[k]=there[k];continue}
  if(!there[k])continue
  const l=read(here[k]),r=read(there[k]),p=base&&read(base[k])
  const current=l.deck[l.pos]
  for(const field of ['known','stars'])l[field]=union(l[field],r[field],p?.[field])
  const known=new Set(l.known)
  l.deck=[...new Set([...l.deck,...r.deck])].filter(i=>!known.has(i))
  l.pos=Math.max(0,l.deck.indexOf(current))
  result[k]=pack(l)
 }
 const log=read(here.theoryReview)||{}
 for(const [k,v] of Object.entries(read(there.theoryReview)||{})){
  const old=log[k]
  if(!old||v.day>old.day||v.day===old.day&&v.level>old.level)log[k]=v
 }
 if(Object.keys(log).length)result.theoryReview=pack(log)
 const d=read(here.practiceDay),e=read(there.practiceDay)
 if(e&&(!d||e.date===new Date().toDateString()||d.date===e.date)){
  if(d?.date===e.date)e.cards=union(d.cards,e.cards)
  result.practiceDay=pack(e)
 }
 return result
}

// The only network destination for automatic sync is a dedicated private repo.
// The file revision is checked again by GitHub on write. Never force a conflict.
async function progressFile(config,signal){
 const {repo,token}=config
 if(!/^[\w-]+\/[\w.-]+$/.test(repo)||repo.endsWith('/..')||repo.endsWith('/.'))throw Error('repo')
 async function api(path,options={}){
  const res=await fetch('https://api.github.com/repos/'+repo+path,{
   cache:'no-store',credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',signal,
   ...options,headers:{Authorization:'Bearer '+token,Accept:'application/vnd.github+json',...options.headers}
  })
  if(res.status===409||res.status===422)throw Error('race')
  if(!res.ok&&!(path.startsWith('/contents/')&&!options.method&&res.status===404))throw Error('access')
  return res
 }
 const meta=await (await api('')).json()
 if(meta.visibility!=='private'||!meta.private||!meta.permissions?.push)throw Error('private')
 const path='/contents/hiragana-progress.enc'
 const res=await api(path)
 const file=res.ok?await res.json():null
 if(file&&(!/^[a-f0-9]{40}$/.test(file.sha)||file.type!=='file'||file.size>16000000))throw Error('file')
 return {
  sha:file?.sha,
  async read(){
   const blob=file.content?file:await (await api('/git/blobs/'+file.sha)).json()
   if(blob.encoding!=='base64'||!blob.content||blob.content.length>23000000)throw Error('file')
   return atob(blob.content)
  },
  async write(text){
   const r=await api(path,{method:'PUT',headers:{'Content-Type':'application/json'},body:JSON.stringify({message:'Hiragana progress',content:btoa(text),sha:file?.sha})})
   return (await r.json()).content.sha
  }
 }
}
function progressSync({area,box,page,personal,wide,mainBtn,note,esc,exportText,parseBackup,refresh}){
 const deckKeys=[...registeredDecks.map(d=>d.key),'words1']
 const keys=['study4','academy5','theoryReview','practiceDay',...deckKeys]
 const pack=JSON.stringify
 const labels={private:'Cần kho riêng tư và quyền ghi Contents.',access:'Kiểm tra tên kho, quyền và hạn dùng của mã truy cập.',race:'Máy khác vừa lưu. Đang thử lại…',file:'Bản đồng bộ không hợp lệ hoặc quá lớn.',password:'Không giải mã được. Kiểm tra mật khẩu hoặc tệp trên kho.',missing:'Tệp đã bị xóa hoặc không thể đọc. Đã dừng ghi.',space:'Không đủ dung lượng lưu. Dữ liệu cũ vẫn còn.',repo:'Nhập đúng tên chủ kho/tên kho.',changed:'Có thay đổi mới. Đang thử lại…',later:'Đã tìm thấy tiến độ mới. Về một tab chính để ghép.'}
 let busy=false,ready=false,connected=false,message='Chưa kết nối',timer,db
 const open=()=>new Promise((resolve,reject)=>{
  const req=indexedDB.open('hiragana-progress',1)
  req.onupgradeneeded=()=>req.result.createObjectStore('device')
  req.onsuccess=()=>resolve(req.result)
  req.onerror=()=>reject(req.error)
 })
 // Credentials stay in this browser profile, outside every export.
 // Non-exportable device key. This protects storage at rest, not scripts
 // running on this origin. Only authorize a single dedicated repository.
 async function device(value){
  if(value===null)return transaction(null)
  if(value===undefined){
   const row=await transaction()
   if(!row)return
   const bytes=await crypto.subtle.decrypt({name:'AES-GCM',iv:row.iv},row.key,row.bytes)
   return JSON.parse(new TextDecoder().decode(bytes))
  }
  const key=await crypto.subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt'])
  const iv=crypto.getRandomValues(new Uint8Array(12))
  const bytes=await crypto.subtle.encrypt({name:'AES-GCM',iv},key,new TextEncoder().encode(pack(value)))
  await transaction({iv,key,bytes})
 }
 function transaction(value){
  return new Promise((resolve,reject)=>{
   const tx=db.transaction('device',value===undefined?'readonly':'readwrite'),store=tx.objectStore('device')
   const r=value===undefined?store.get('link'):value===null?store.delete('link'):store.put(value,'link')
   tx.oncomplete=()=>resolve(r.result)
   tx.onabort=()=>reject(Error('space'))
  })
 }
 function show(text){
  message=text
  for(const el of area.querySelectorAll('[data-progress-status]'))el.textContent=text
 }
 const status=()=>'<small role="status" data-progress-status>'+esc(message)+'</small>'
 function settings(){
  page('Đồng bộ tiến độ',personal,()=>'<section class="hub-panel link15">'+status()+
   (connected?mainBtn('Đồng bộ ngay',()=>run())+wide('Ngắt kết nối máy này',async()=>{
    if(busy||!confirm('Gỡ thông tin kết nối trên máy này? Tiến độ trên máy và trong kho vẫn được giữ.'))return
    busy=true
    try{
     const forget=()=>device(null)
     if(navigator.locks)await navigator.locks.request('hiragana-progress',forget)
     else await forget()
     connected=false;show('Đã ngắt kết nối');settings()
    }catch{show('Chưa thể ngắt kết nối.')}finally{busy=false}
   }):ready?
    note('Trên cả hai máy, dùng cùng kho GitHub riêng và mật khẩu. Lần đầu sẽ ghép dữ liệu đang có trên hai máy.')+
    '<details class="fold"><summary>Thiết lập lần đầu</summary><ol><li>Tạo kho Private riêng trên GitHub, thêm README.</li><li>Trong Developer settings → Personal access tokens → Fine-grained tokens, chỉ chọn kho này. Đặt Contents thành Read and write.</li><li>Nhập thông tin bên dưới. Giữ mật khẩu ở nơi an toàn để mở bản sao trên máy khác.</li></ol></details>'+
    '<label>Chủ kho/tên kho<input class="entry" placeholder="tenban/hiragana-data" autocomplete="off"></label><label>Mã truy cập GitHub<input type="password" autocomplete="off" class="entry"></label><label>Mật khẩu mã hóa · tối thiểu 12 ký tự<input type="password" autocomplete="new-password" class="entry" maxlength="250"></label>'+
    note('Chỉ kết nối trên máy riêng. Trình duyệt lưu mã truy cập và mật khẩu trên máy để tự chạy. Kho lưu cả lịch sử bản sao đã mã hóa, gồm nhật ký và thẻ cá nhân.')+
    mainBtn('Kết nối và ghép tiến độ',()=>{
     const [repo,token,password]=[...area.querySelectorAll('input')].map(i=>i.value.trim())
     if(!token||password.length<12){show('Điền mã truy cập và mật khẩu từ 12 ký tự.');return}
     run({repo,token,password})
    }):note('Trình duyệt cần hỗ trợ lưu trữ và mã hóa. Bạn vẫn có thể chuyển tệp trong Sao lưu và khôi phục.'))+
    note('Tự ghép khi mở ứng dụng, khi có mạng và sau khi học. Bài đang làm, bản thu và giao diện ở riêng từng máy.')+'</section>')
 }
 function schedule(ms=12000){
  clearTimeout(timer)
  if(connected)timer=setTimeout(()=>run(),ms)
 }
 // Keep preferences, unfinished activities and self-introduction private.
 function localFields(a,own={}){
  for(const [section,defaults] of Object.entries({
   root:{profile:null,exam:null,run6:null,dark:false,large:false,romaji:'auto',goal:0,minutes6:15},
   seven:{size:100,hide:2,ruby:true},eight:{simple:false,exam:undefined},
   nine:{hand:false,focus:false},eleven:{contrast:false,eco:false,until:0,timer:0,active:false}
  })){
   const obj=section==='root'?a:a[section],source=section==='root'?own:own[section]
   if(obj)for(const [k,v] of Object.entries(defaults))obj[k]=source?.[k]??v
  }
 }
 function snapshot(){
  const data=parseBackup(exportText())
  const pick=Object.fromEntries(keys.map(k=>[k,data[k]]))
  for(const k of keys)if(localStorage.getItem(k)!==pick[k])throw Error('space')
  const a=JSON.parse(pick.academy5)
  if(a){
   localFields(a)
   pick.academy5=pack(a)
  }
  const s=JSON.parse(pick.study4);s.sessions={};pick.study4=pack(s)
  return pick
 }
 function check(data){
  if(!data||Object.keys(data).length!==keys.length||!keys.every(k=>Object.hasOwn(data,k)))throw Error('file')
  parseBackup(pack({app:'Hiragana',version:1,data:{...JSON.parse(exportText()).data,...Object.fromEntries(keys.map(k=>[k,data[k]]))}}))
 }
 function apply(merged,local){
  if(!box.open||(!area.classList.contains('tab-screen')&&area.dataset.view!=='Đồng bộ tiến độ')||document.querySelectorAll('dialog[open]').length>0)throw Error('later')
  const now=JSON.parse(exportText()).data,changes=[],next={...now}
  for(const k of keys){
   if(merged[k]===local[k])continue
   let value=merged[k]
   if(k==='study4')value=pack({...JSON.parse(value),sessions:JSON.parse(now[k]).sessions})
   if(k==='academy5'&&value){
    const a=JSON.parse(value),own=JSON.parse(now[k])||{}
    localFields(a,own)
    value=pack(a)
   }
   next[k]=value
   for(const name of [k,k+'.backup'])changes.push([name,value,localStorage.getItem(name)])
  }
  parseBackup(pack({app:'Hiragana',version:1,data:next}))
  const put=(k,v)=>v===null?localStorage.removeItem(k):localStorage.setItem(k,v)
  try{for(const [k,v] of changes)put(k,v)}
  catch{for(const [k] of changes)localStorage.removeItem(k);for(const [k,,v] of changes)put(k,v);throw Error('space')}
  refresh()
 }
 async function sync(input){
  const saved=await device()
  if(input&&saved){connected=true;throw Error('changed')}
  const cfg=input||saved
  if(!cfg){connected=false;show('Chưa kết nối');return}
  const ctrl=new AbortController(),timeout=setTimeout(()=>ctrl.abort(),40000)
  try{
   const remote=await progressFile(cfg,ctrl.signal)
   if(!remote.sha&&cfg.sha)throw Error('missing')
   let cloud=cfg.base,receipts=cfg.receipts||{}
   if(remote.sha&&remote.sha!==cfg.sha){
    const ciphertext=await remote.read()
    let obj
    try{obj=JSON.parse(await vault10(ciphertext,cfg.password,true))}catch{throw Error('password')}
    if(obj.v!==1||!obj.receipts||typeof obj.receipts!=='object')throw Error('file')
    cloud=obj.data;receipts=obj.receipts;check(cloud)
   }
   const local=snapshot()
   const acknowledged=cfg.pending&&receipts[cfg.id]===cfg.pending.id
   const base=acknowledged?cfg.pending.data:cfg.base
   let merged=local
   if(cloud&&pack(cloud)!==pack(base)){
    merged=pack(local)===pack(base)?cloud:mergeProgress(local,cloud,base,deckKeys)
   }
   check(merged)
   const changed=pack(merged)!==pack(local)
   if(changed)apply(merged,local)
   cfg.id??=Array.from(crypto.getRandomValues(new Uint32Array(4))).join('-')
   cfg.base=cloud;cfg.sha=remote.sha;cfg.receipts=receipts;delete cfg.pending
   if(pack(merged)!==pack(cloud)){
    // A receipt distinguishes a lost PUT response from an uncommitted attempt.
    const id=crypto.getRandomValues(new Uint32Array(2)).join('-')
    const next={...receipts,[cfg.id]:id}
    const ciphertext=await vault10(pack({v:1,data:merged,receipts:next}),cfg.password)
    cfg.pending={id,data:merged}
    await device(cfg)
    connected=true
    cfg.sha=await remote.write(ciphertext)
    cfg.base=merged;cfg.receipts=next;delete cfg.pending
   }
   cfg.time=Date.now()
   await device(cfg);connected=true
   show('Đã đồng bộ · '+new Date(cfg.time).toLocaleString('vi-VN'))
  }finally{clearTimeout(timeout)}
 }
 async function run(input){
  if(busy||!ready||(!input&&!connected))return
  if(!navigator.onLine){show('Ngoại tuyến · Tự ghép khi có mạng');return}
  busy=true;show('Đang đồng bộ…')
  const before=connected
  try{
   if(navigator.locks)await navigator.locks.request('hiragana-progress',()=>sync(input))
   else await sync(input)
  }catch(e){
   show(labels[e.message]||'Chưa đồng bộ được. Kiểm tra mạng và dung lượng. Tiến độ vẫn ở trên máy.')
   if(['changed','race'].includes(e.message))schedule(4000)
  }finally{
   busy=false
   window.webUpdate15?.()
   if(before!==connected&&area.dataset.view==='Đồng bộ tiến độ')settings()
  }
 }
 ;(async()=>{
  try{
   if(!crypto.subtle)return
   db=await open()
   const cfg=await device()
   ready=true;connected=!!cfg
   if(connected){show('Đã kết nối · '+cfg.repo);schedule(900)}
   if(area.dataset.view==='Đồng bộ tiến độ')settings()
  }catch{show('Không mở được bộ nhớ đồng bộ')}
 })()
 addEventListener('online',()=>schedule(500))
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)schedule(700)})
 addEventListener('study-saved',e=>{if(keys.includes(e.detail))schedule()})
 setInterval(()=>{if(!document.hidden&&connected&&navigator.onLine)run()},120000)
 return {settings,status,get busy(){return busy},onTab(){if(message===labels.later)schedule(200)}}
}
