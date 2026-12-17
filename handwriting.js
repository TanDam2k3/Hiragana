// Each pad contains one kana. Match pen-down segments in writing order.
const handwriting=(()=>{
 const small={'ゃ':'や','ゅ':'ゆ','ょ':'よ','っ':'つ'}
 const marks={'\u3099':['M78 17l8 9','M88 12l8 9'],'\u309a':['M87 12a7 7 0 1 0 .1 0']}
 const cache=new Map()
 const samples=24
 function paths(letter){
  const [base,mark]=(small[letter]||letter).normalize('NFD')
  if(typeof sixPaths!=='undefined'&&sixPaths[letter])return sixPaths[letter]
  if(typeof kanji9!=='undefined'){const found=kanji9.find(x=>x[0]===letter);if(found)return found[6]}
  return kanaPaths[base].concat(marks[mark]||[])
 }
 function model(letter){
  if(cache.has(letter))return cache.get(letter)
  const lines=paths(letter).map(d=>{
   const path=document.createElementNS('http://www.w3.org/2000/svg','path')
   path.setAttribute('d',d)
   const length=path.getTotalLength()
   return Array.from({length:49},(_,i)=>{
    const {x,y}=path.getPointAtLength(length*i/48)
    return [x,y]
   })
  })
  const result=normalize(lines)
  cache.set(letter,result)
  return result
 }
 // Sample by distance so speed and the device's pointer event rate don't matter.
 function sample(line,count=samples){
  const distances=[0]
  for(let i=1;i<line.length;i++){
   distances.push(distances[i-1]+Math.hypot(line[i][0]-line[i-1][0],line[i][1]-line[i-1][1]))
  }
  const length=distances[distances.length-1]
  if(!Number.isFinite(length)||!length)return null
  let j=1
  const points=Array.from({length:count},(_,i)=>{
   const at=length*(i/(count-1))
   while(distances[j]<at||distances[j]===distances[j-1])j++
   const t=(at-distances[j-1])/(distances[j]-distances[j-1])
   return line[j].map((v,k)=>line[j-1][k]+t*(v-line[j-1][k]))
  })
  return {points,length}
 }
 function normalize(lines){
  const strokes=lines.map(line=>sample(line))
  if(strokes.some(s=>!s))return null
  const points=strokes.flatMap(s=>s.points)
  const xs=points.map(p=>p[0]),ys=points.map(p=>p[1])
  const left=Math.min(...xs),right=Math.max(...xs),top=Math.min(...ys),bottom=Math.max(...ys)
  const size=Math.max(right-left,bottom-top)
  for(const stroke of strokes){
   stroke.length/=size
   const coords=stroke.points.map(([x,y])=>[(x-(left+right)/2)/size,(y-(top+bottom)/2)/size])
   stroke.features=features(coords)
  }
  // A small loop can fall between the samples used for stroke alignment.
  const tail=sample(lines[lines.length-1],72).points
  return {strokes,size,ratio:(right-left+size*.08)/(bottom-top+size*.08),loop:tailLoop(tail,size)}
 }
 // Compare local direction as well as position. Allow nearby samples to align
 // when a handwritten bend or loop takes up a different share of the stroke.
 function features(points){
  return points.map(([x,y],i)=>{
   const a=points[Math.max(0,i-1)],b=points[Math.min(samples-1,i+1)]
   const dx=b[0]-a[0],dy=b[1]-a[1],length=Math.hypot(dx,dy)||1
   return [x,y,dx/length,dy/length]
  })
 }
 function align(a,b){
  const prev=new Float64Array(samples+1).fill(Infinity)
  prev[0]=0
  for(let i=1;i<=samples;i++){
   const [x,y,dx,dy]=a[i-1]
   const start=Math.max(1,i-3),end=Math.min(samples,i+3)
   let diagonal=prev[start-1],left=Infinity
   for(let j=start;j<=end;j++){
    const [u,v,du,dv]=b[j-1]
    const cost=Math.hypot(x-u,y-v)+.06*Math.hypot(dx-du,dy-dv)
    const above=prev[j]
    left=cost+Math.min(diagonal,Math.min(left,above)+.025)
    prev[j]=left
    diagonal=above
   }
  }
  return prev[samples]/samples
 }
 // An intersection near the end distinguishes ね from れ and わ. Ignore
 // tiny crossings caused by jitter and the turn on the left of these kana.
 function tailLoop(points,size){
  const cross=([x,y],[u,v],[a,b])=>(u-x)*(b-y)-(v-y)*(a-x)
  for(let i=Math.floor(points.length*.45);i<points.length-3;i++){
   const a=points[i],b=points[i+1]
   let area=0
   for(let j=i+2;j<points.length-1;j++){
    const c=points[j],d=points[j+1]
    area+=cross(a,points[j-1],c)
    if(Math.abs(area)>.005*size*size&&cross(a,b,c)*cross(a,b,d)<=0&&cross(c,d,a)*cross(c,d,b)<=0)return true
   }
  }
  return false
 }
 function distance(input,target){
  let sum=0,worst=0
  for(const [i,a] of input.strokes.entries()){
   const b=target.strokes[i]
   const error=align(a.features,b.features)+.065*Math.abs(Math.log(a.length/b.length))
   sum+=error
   worst=Math.max(worst,error)
  }
  const loopPenalty=input.loop===target.loop?0:.045
  const stretch=Math.abs(Math.log(input.ratio/target.ratio))
  const shapePenalty=input.strokes.length>1?Math.max(0,stretch-.45)*.09:0
  return .65*sum/input.strokes.length+.35*worst+loopPenalty+shapePenalty
 }
 function check(letter,lines){
  if(!lines?.length)return 'Chưa viết'
  const target=model(letter)
  const diff=lines.length-target.strokes.length
  // Some printed forms connect the final two strokes. Split only if both halves
  // fit the corresponding pen models, preserving the user's original ink.
  if(diff===-1&&'きさり'.includes(letter)&&lines.at(-1).length>=8){
   const joined=lines.at(-1)
   for(let n=2;n<=Math.min(18,joined.length-2);n++){
    const i=Math.round(joined.length*n/20)
    const candidate=normalize([...lines.slice(0,-1),joined.slice(0,i+1),joined.slice(i)])
    if(candidate?.size>=110&&distance(candidate,target)<.17)return ''
   }
  }
  if(diff)return (diff>0?'Thừa ':'Thiếu ')+Math.abs(diff)+' nét'
  const input=normalize(lines)
  if(!input||input.size<110)return 'Viết nét rõ hơn'
  const error=distance(input,target)
  if(letter==='ね'&&!input.loop&&error<.25)return 'Khép vòng nhỏ ở đuôi bên phải của ね'
  if(!(error<.215))return 'Xem lại hình và thứ tự nét'
  if(!kanaPaths[letter.normalize('NFD')[0]]||typeof sixPaths!=='undefined'&&sixPaths[letter])return ''
  // Avoid accepting a similar kana (e.g. め for ぬ) just because it is close.
  const [base,mark]=(small[letter]||letter).normalize('NFD')
  for(const other in kanaPaths){
   if(other===base||kanaPaths[other].length!==kanaPaths[base].length)continue
   if(distance(input,model(other+(mark||'')))<error*.88)return 'Xem lại hình chữ'
  }
  return ''
 }
 function feedback(letter,lines){
  const error=check(letter,lines)
  if(!error||!error.startsWith('Xem lại'))return error
  const a=normalize(lines),b=model(letter)
  if(!a||a.strokes.length!==b.strokes.length)return error
  if(a.strokes.length>1&&Math.abs(Math.log(a.ratio/b.ratio))>.75)return a.ratio>b.ratio?'Thân chữ hơi bè ngang. So lại chiều cao với mẫu.':'Thân chữ hơi hẹp. So lại chiều rộng với mẫu.'
  const scores=a.strokes.map((s,i)=>align(s.features,b.strokes[i].features)+.065*Math.abs(Math.log(s.length/b.strokes[i].length)))
  for(const [i,s] of a.strokes.entries()){
   const ref=b.strokes[i].features,pts=s.features
   const delta=(p,q)=>Math.hypot(p[0]-q[0],p[1]-q[1])
   if(delta(pts[0],ref.at(-1))+delta(pts.at(-1),ref[0])+.35<delta(pts[0],ref[0])+delta(pts.at(-1),ref.at(-1)))return 'Nét '+(i+1)+' · Kiểm tra chiều viết, từ chấm xanh đến chấm đỏ.'
  }
  const i=scores.indexOf(Math.max(...scores)),ratio=a.strokes[i].length/b.strokes[i].length
  return 'Nét '+(i+1)+' · '+(ratio<.68?'Hơi ngắn so với thân chữ':ratio>1.5?'Hơi dài so với thân chữ':'So lại hướng đi và đường cong với mẫu')+'. Bạn có thể tự đối chiếu.'
 }
 function inspect(letter,lines){
  const a=normalize(lines),b=model(letter)
  if(!a||a.strokes.length!==b.strokes.length)return null
  const costs=a.strokes.map((s,i)=>align(s.features,b.strokes[i].features))
  const index=costs.indexOf(Math.max(...costs))
  const x=a.strokes[index].features,y=b.strokes[index].features
  const mean=k=>x.reduce((t,p,j)=>t+p[k]-y[j][k],0)/x.length
  const dx=mean(0),dy=mean(1)
  const position=Math.abs(dx)>.14?(dx>0?'lệch phải':'lệch trái'):Math.abs(dy)>.14?(dy>0?'hơi thấp':'hơi cao'):''
  const close=distance(a,b)<.245
  const reordered=b.strokes.findIndex((r,i)=>i!==index&&align(x,r.features)<costs[index]*.45)
  const cross=(p,q,r)=>(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0])
  function geometry(shape){
   let intersections=0,curve=0
   const segments=[]
   for(const [i,s] of shape.strokes.entries()){
    const f=s.features
    for(let j=1;j<f.length;j++){
     const p=f[j-1],q=f[j]
     curve+=Math.acos(Math.max(-1,Math.min(1,p[2]*q[2]+p[3]*q[3])))
     for(const [k,l,r,t] of segments){
      if(k===i&&j-l<=1)continue
      if(cross(p,q,r)*cross(p,q,t)<0&&cross(r,t,p)*cross(r,t,q)<0)intersections++
     }
     segments.push([i,j,p,q])
    }
   }
   return {intersections,curve}
  }
  const g=geometry(a),ref=geometry(b)
  const score=Math.round(Math.max(0,1-distance(a,b))*100)
  const ratio=Math.log(a.ratio/b.ratio)
  return {index,position,close,reordered,score,crossings:g.intersections,expected:ref.intersections,
   proportions:ratio>.35?'Hơi rộng':ratio<-.35?'Hơi hẹp':'Gần mẫu',
   curve:g.curve>ref.curve*1.6+1?'Nét hơi gấp':g.curve<ref.curve*.6-1?'Nét hơi thẳng':'Gần mẫu'}
 }
 function rank(lines){
  if(!lines?.length)return []
  const a=normalize(lines)
  if(!a)return []
  return kanji9.filter(x=>x[6].length===lines.length).map(([c])=>[c,distance(a,model(c))]).sort((a,b)=>a[1]-b[1]).slice(0,8).map(x=>x[0])
 }
 return {check,paths,feedback,inspect,rank}
})()
