// Write a second copy only for independent, durable study records.
const records=(()=>{
 const transient=new Map()
 let timer
 function notice(text){
  const el=document.getElementById('storage-status')
  el.textContent=text
  clearTimeout(timer)
  timer=setTimeout(()=>el.textContent='',6000)
 }
 function get(key){
  if(transient.has(key))return transient.get(key)
  try{return localStorage.getItem(key)}catch{return null}
 }
 function put(key,value){
  try{
   if(value===null)localStorage.removeItem(key)
   else localStorage.setItem(key,value)
   transient.delete(key)
  }catch{
   transient.set(key,value)
   notice('Không thể lưu trên thiết bị. Thay đổi chỉ có hiệu lực trong phiên này.')
  }
 }
 function write(key,value){
  const raw=JSON.stringify(value)
  if(get(key)!==raw){put(key,raw);window.dispatchEvent(new CustomEvent('study-saved',{detail:key}))}
  if(get(key+'.backup')!==raw)put(key+'.backup',raw)
 }
 function parse(raw){
  try{return JSON.parse(raw)}catch{return null}
 }
 function read(key,valid,repair){
  const raw=get(key)
  if(raw===null&&get(key+'.backup')===null)return null
  const value=parse(raw)
  if(valid(value))return value
  const copy=parse(get(key+'.backup'))
  const restored=valid(copy)?copy:repair(value)
  if(raw!==null)put(key+'.damaged',raw)
  write(key,restored)
  notice(valid(copy)?'Đã khôi phục dữ liệu từ bản dự phòng.':'Dữ liệu lưu bị lỗi. Đã giữ lại phần đọc được.')
  return restored
 }
 function deck(key,size){
  const clean=a=>Array.isArray(a)?[...new Set(a.filter(n=>Number.isInteger(n)&&n>=0&&n<size))]:[]
  const list=a=>Array.isArray(a)&&clean(a).length===a.length
  // Preserve original IDs, order and position when expanding an existing collection.
  const previousSize={allKana1:71,words1:500}[key]
  if(size>previousSize){
   for(const name of [key,key+'.backup']){
    const saved=parse(get(name))
    if(!list(saved?.deck)||!list(saved.known))continue
    const old=new Set([...saved.deck,...saved.known])
    if(old.size!==previousSize||[...old].some(id=>id>=previousSize))continue
    for(let i=previousSize;i<size;i++)saved.deck.push(i)
    put(name,JSON.stringify(saved))
   }
  }
  return read(key,x=>x&&list(x.deck)&&list(x.stars)&&list(x.known)&&
   new Set([...x.deck,...x.known]).size===size&&Number.isInteger(x.pos)&&x.pos>=0&&x.pos<Math.max(1,x.deck.length),
   x=>{
    const known=clean(x?.known),deck=clean(x?.deck)
    const used=new Set([...known,...deck])
    for(let i=0;i<size;i++)if(!used.has(i))deck.push(i)
    return {known,deck,stars:clean(x?.stars),pos:0,random:x?.random===true}
   })
 }
 return {get,put,write,read,deck,parse}
})()
