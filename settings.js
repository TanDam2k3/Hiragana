// Global preferences are independent from progress and the current quiz.
const preferences={
 autoRead:records.get('autoRead')!=='off',
 effects:records.get('effects')!=='off',
 motion:records.get('motion')!=='off'
}
const settingsBox=document.getElementById('settings')
function applyMotion(){
 document.documentElement.classList.toggle('no-motion',!preferences.motion)
}
applyMotion()
function settingRow(key,symbol,title,detail=''){
 return `<button type="button" role="switch" data-setting="${key}" aria-label="${title}">
  <span class="pref-icon">${icon(symbol)}</span><span>${title}${detail?`<small>${detail}</small>`:''}</span>
  <i aria-hidden="true"></i></button>`
}
function syncSettings(){
 const values={sound:soundEnabled,...preferences,shuffle:s.random}
 settingsBox.querySelectorAll('[data-setting]').forEach(button=>{
  const key=button.dataset.setting
  button.setAttribute('aria-checked',String(values[key]))
  button.disabled=!soundEnabled&&(key==='effects'||key==='autoRead')
 })
}
function openSettings(){
 const scope=vocab?'Từ vựng · '+wordGroups[group]:(letters.kata?'Katakana':'Hiragana')+' · '+letters.name
 document.getElementById('audio-options').innerHTML=
  settingRow('sound','speaker','Âm thanh ứng dụng','Ưu tiên bản thu người Nhật. Các mục còn lại dùng giọng tổng hợp.')+
  settingRow('autoRead','book','Tự đọc khi lật thẻ')+
  settingRow('effects','wave','Âm thanh hiệu ứng','Lật thẻ, vuốt và trả lời')
 document.getElementById('study-options').innerHTML=
  settingRow('motion','spark','Hiệu ứng chuyển động')+
  (blended()?'':settingRow('shuffle','shuffle','Xáo thẻ',scope)+
  `<button class="start-over" onclick="settingsBox.close();askReset()">
    <span class="pref-icon">${icon('restart')}</span>
    <span>Học lại từ đầu<small>${scope} · ${s.known.length}/${ids.length} đã nhớ</small></span>${icon('right')}</button>`)
 syncSettings()
 showReadingPage(settingsBox)
 settingsBox.querySelector('.settings-content').scrollTop=0
}
settingsBox.onclick=e=>{
 if(e.target===settingsBox){
  const r=settingsBox.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)settingsBox.close()
  return
 }
 const button=e.target.closest('[data-setting]')
 if(!button||button.disabled)return
 const key=button.dataset.setting
 if(key==='sound')toggleSound()
 else if(key==='shuffle')mix()
 else {
  preferences[key]=!preferences[key]
  records.put(key,preferences[key]?'on':'off')
  if(key==='effects'&&!preferences.effects)stopCue()
  if(key==='motion')applyMotion()
 }
 syncSettings()
}
