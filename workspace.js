// Web pages share the app's navigation and study data, without a modal root.
customElements.define('study-workspace',class extends HTMLElement {
 get open(){return this.hasAttribute('open')}
 set open(value){this.toggleAttribute('open',value)}
 close(){
  if(!this.open)return
  this.open=false
  this.dispatchEvent(new Event('close'))
  requestAnimationFrame(()=>{if(!this.open)fitLayout()})
 }
})
function showReadingPage(el){
 // A reference opened from an existing modal must stay above that modal.
 if(document.querySelector('dialog:modal')){el.showModal();return}
 document.querySelectorAll('dialog.reader[open]').forEach(d=>d.close())
 el.classList.add('reader')
 const title=el.querySelector('h2')
 title.tabIndex=-1
 const back=el.querySelector('.row button')
 back.innerHTML=icon('right')
 back.setAttribute('aria-label','Quay lại')
 el.show()
 title.focus({preventScroll:true})
}
;(()=>{
 const hub=document.getElementById('campus'),area=hub.querySelector('.campus-body')
 const tabs=document.getElementById('academy-tabs')
 const desktop=matchMedia('(min-width:960px)')
 const panel=document.createElement('aside')
 panel.className='web-rail'
 panel.innerHTML=`
  <button class="web-brand" aria-label="Hiragana · Hôm nay"><img alt="" src="avatar.png">Hiragana</button>
  <div class="web-nav-slot"></div>
  <div class="web-resources"><h3>Tra cứu nhanh</h3>
   <button>${icon('book')}Lý thuyết</button>
   <button>${icon('spark')}Mẹo học</button>
   <button><b aria-hidden="true">数</b>Số đếm và tuổi</button>
  </div>
  <section class="web-goal"><strong>Mục tiêu hôm nay</strong><span></span><progress aria-label="Phút đã học"></progress></section>`
 document.body.append(panel)
 const readers=['theory','study-tips','numbers'].map(id=>document.getElementById(id))
 const resources=[...panel.querySelectorAll('.web-resources button')]
 const names=['hom-nay','hoc-tap','thuc-hanh','kiem-tra','ca-nhan']
 const reader=()=>document.querySelector('dialog.reader[open]:not(:modal)')
 function dismiss(){reader()?.close()}
 function navigate(index){
  dismiss()
  tabs.children[index].click()
 }
 panel.querySelector('.web-brand').onclick=()=>navigate(0)
 resources.forEach((b,i)=>b.onclick=()=>{
  if(readers[i].open)return
  dismiss()
  if(!hub.open||!area.classList.contains('tab-screen'))navigate(1)
  ;[openTheory,openStudyTips,openNumbers][i]()
 })
 function goal(){
  const total=campus.academy.coach.minutes(),studied=Math.floor(learning.today().seconds/60)
  const bar=panel.querySelector('progress')
  bar.max=total;bar.value=studied
  panel.querySelector('span').textContent=studied+' / '+total+' phút'
 }
 let section=0
 function layout(){
  const current=reader(),root=area.classList.contains('tab-screen')
  const header=hub.querySelector('.hub-header')
  const active=[...tabs.children].findIndex(b=>b.getAttribute('aria-pressed')==='true')
  if(active>=0)section=active
  document.title=(current?.querySelector('h2')?.textContent||(hub.open?area.dataset.view:main.querySelector('h1 strong')?.textContent)||'Học thẻ')+' · Hiragana'
  area.inert=header.inert=main.inert=!!current
  tabs.hidden=!root&&!desktop.matches
  resources.forEach((b,i)=>b.setAttribute('aria-current',readers[i]===current?'page':'false'))
  for(const bar of [tabs,nav])for(const [i,b] of [...bar.children].entries()){
   const selected=bar===tabs?i===section:b.getAttribute('aria-pressed')==='true'
   if(selected&&!current)b.setAttribute('aria-current','page')
   else b.removeAttribute('aria-current')
  }
  goal()
 }
 // Keep reference pages addressable. The preceding tab remains available
 // through browser Back, including when a reference was opened from a deck.
 function readerPath(el){return '#'+names[section]+'/'+el.id}
 let activeReader=null
 const observer=new MutationObserver(()=>{
  layout()
  const current=reader()
  if(current===activeReader)return
  if(current){
   const url=readerPath(current)
   if(location.hash!==url){
    if(!location.hash)history.replaceState(null,'','#'+names[section])
    history.pushState(null,'',url)
   }
  }else if(activeReader&&location.hash.endsWith('/'+activeReader.id)){
   history.replaceState(null,'','#'+names[section])
  }
  activeReader=current
 })
 observer.observe(area,{attributes:true,attributeFilter:['data-view']})
 for(const el of [hub,...readers,settingsBox])observer.observe(el,{attributes:true,attributeFilter:['open']})
 observer.observe(nav,{subtree:true,attributes:true,attributeFilter:['aria-pressed']})
 desktop.addEventListener('change',layout)
 document.addEventListener('click',e=>{
  const tab=e.target.closest('#academy-tabs button,.main-tabs button')
  if(!tab)return
  dismiss()
  const i=[...tab.parentNode.children].indexOf(tab)
  if(routing)return
  const hash='#'+names[i]
  if(location.hash!==hash){
   if(!location.hash)history.replaceState(null,'','#'+names[section])
   history.pushState(null,'',hash)
  }
 },true)
 let routing=false
 function route(){
  const [page,sub]=location.hash.slice(1).split('/')
  const i=names.indexOf(page)
  if(i<0)return
  routing=true
  try{
   document.querySelectorAll('dialog:modal').forEach(d=>d.close())
   navigate(i)
   const j=readers.findIndex(r=>r.id===sub)
   if(j>=0)resources[j].click()
   else if(sub==='settings')openSettings()
  }finally{routing=false}
 }
 addEventListener('popstate',route)
 document.addEventListener('keydown',e=>{
  if(e.defaultPrevented||e.isComposing||document.querySelector('dialog:modal'))return
  if(e.key==='Escape'&&!e.target.matches('input,textarea,select,[contenteditable]')){
   if(reader()===theoryBox)backTheory()
   else if(reader())dismiss()
   else if(hub.open&&!area.classList.contains('tab-screen'))campus.back()
   else if(!hub.open)window.goBack()
   else return
   e.preventDefault()
  }
 })
 document.addEventListener('DOMContentLoaded',()=>{
  const search=hub.querySelector('.hub-search')
  search.insertAdjacentHTML('beforeend','<span>Tìm kiếm</span>')
  // When a reload restores an active test, its saved state takes priority.
  if(mode!==2)route()
  layout()
 })
})()
