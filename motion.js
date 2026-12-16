// State and audio change immediately. The outgoing face is only a visual layer.
const motionAllowed=()=>preferences.motion&&!matchMedia('(prefers-reduced-motion: reduce)').matches && !!Element.prototype.animate
function animateUI(element,frames,duration,extra={}){
 if(!element||!motionAllowed())return
 return element.animate(frames,{duration,easing:'cubic-bezier(.2,.75,.3,1)',...extra})
}
function clearEffects(){
 document.querySelectorAll('.leaving,.burst').forEach(el=>el.remove())
}
function deckTransform(amount){
 const rest=1-amount
 return `translate3d(0,${rest*14}px,0) scale(${1-rest*.06})`
}
function cardChange(kind,dir,release){
 const old=main.querySelector('.wrap')
 if(!old||!motionAllowed()){render();return}
 const shift=old.style.transform
 const {left,top,width,height}=old.parentElement.getBoundingClientRect()
 render()
 const incoming=main.querySelector('.wrap,.finish')
 const layer=document.createElement('div')
 layer.className='leaving'+(vocab?' vocab':'')
 layer.setAttribute('aria-hidden','true')
 layer.inert=true
 Object.assign(layer.style,{top:top+'px',left:left+'px',width:width+'px',height:height+'px'})
 layer.append(old)
 document.body.append(layer)
 if(kind==='swipe'){
  const travel=(innerWidth+width)/2+height*.16
  const distance=Math.max(1,travel-Math.abs(release?release.dx:0))
  const speed=release?Math.min(3.5,release.speed):0
  const duration=Math.min(310,Math.max(145,distance/(1.15+speed*.55)))
  const slope=Math.min(.84,.3*speed*duration/distance)
  const exit=animateUI(old,[
   {transform:shift||'translate3d(0,0,0) rotate(0deg)',opacity:1},
   {transform:`translate3d(${dir*travel}px,-32px,0) rotate(${dir*15}deg)`,opacity:.65}
  ],duration,{easing:`cubic-bezier(.3,${slope},.64,1)`,fill:'forwards'})
  exit.onfinish=()=>layer.remove()
  const amount=release?Math.min(1,Math.abs(release.dx)/(width-2)):0
  animateUI(incoming,[{transform:deckTransform(amount),opacity:.74+.26*amount},
   {transform:deckTransform(1),opacity:1}],duration+60,{easing:'cubic-bezier(.22,.65,.25,1)'})
  return
 }
 const flip=kind==='flip'
 const shuffle=kind==='shuffle'
 const rotate=a=>'perspective(1600px) rotateY('+a+'deg) scale('+(a ? .82 : 1)+')'
 const exit=animateUI(old,flip?[
  {transform:rotate(0)},{transform:rotate(90*dir)}
 ]:[
  {transform:shift||'none',opacity:1},
  {transform:shuffle?'translate(-44%, -6%) rotate(-14deg) scale(.87)':`translate(${dir*118}%,-6%) rotate(${dir*17}deg)`,opacity:0}
 ],flip?135:220,{easing:flip?'ease-in':'cubic-bezier(.38,0,.65,.8)',fill:'forwards'})
 exit.onfinish=()=>layer.remove()
 if(flip){
  incoming.classList.add("folding")
  const reveal=animateUI(incoming,[{transform:rotate(-90*dir)},{transform:rotate(0)}],190,{delay:133,fill:'backwards',easing:'ease-out'})
  reveal.onfinish=reveal.oncancel=()=>incoming.classList.remove('folding')
 }else{
  animateUI(incoming,[
   {transform:shuffle?'translate(27%,3%) rotate(9deg) scale(.9)':'translateY(22px) scale(.91)',opacity:.32},
   {transform:'translateY(-3px) scale(1.005)',opacity:1,offset:.77},
   {transform:'none',opacity:1}
  ],320)
 }
}
function celebrate(target,big=false){
 if(!target||!motionAllowed())return
 const box=target.getBoundingClientRect()
 const burst=document.createElement('div')
 burst.className='burst'
 burst.setAttribute('aria-hidden','true')
 burst.style.left=box.left+box.width/2+'px'
 burst.style.top=box.top+box.height/2+'px'
 document.body.append(burst)
 const count=big?24:10
 for(let i=0;i<count;i++){
  const bit=document.createElement('i')
  burst.append(bit)
  const angle=2*Math.PI*i/count
  const radius=(big?100:36)*(1+(i%3)*.4)
  const x=Math.cos(angle)*radius,y=Math.sin(angle)*radius
  const fx=animateUI(bit,[
   {transform:'scale(.15)',opacity:0},
   {transform:`translate(${x*.72}px,${y*.72-24}px) rotate(80deg)`,opacity:1,offset:.36},
   {transform:`translate(${x}px,${y+12}px) rotate(240deg) scale(.5)`,opacity:0}
  ],big?1000:630,{easing:'ease-out',delay:i*5,fill:'both'})
  if(i===count-1)fx.onfinish=()=>burst.remove()
 }
}
function pop(el){
 animateUI(el,[{transform:'scale(.85)'},{transform:'scale(1.15)',offset:.5},{transform:'none'}],310)
}
function enterPage(){
 const surface=main.querySelector('.wrap,.question,.grid,.wordlist,.finish')
 animateUI(surface,[{opacity:.5,transform:'translateY(16px)'},{opacity:1,transform:'none'}],240)
 pop(nav.querySelector('.active span'))
 if(main.querySelector('.finish')&&score>0)celebrate(main.querySelector('.finish h2'),true)
}
