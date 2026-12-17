// Day numbers come from learning.day, independent of hours lost to DST.
// A compact FSRS record avoids duplicating whole Card objects in localStorage.
const schedule9=(()=>{
 let model,rate
 const valid=m=>m===undefined||Array.isArray(m)&&m.length===7&&m.every(Number.isFinite)&&m[0]>0&&m[0]<=36500&&m[1]>=1&&m[1]<=10&&m.slice(2).every(x=>Number.isSafeInteger(x)&&x>=0)&&m[2]<=365&&m[3]<10000000&&m[4]<=m[3]&&m[5]<4&&m[6]<1000000
 function engine(){
  const target=Number(records.get('target9'))
  const r=[80,85,90,95].includes(target)?target:90
  if(rate!==r){rate=r;model=FSRS.fsrs({enable_short_term:false,enable_fuzz:false,maximum_interval:365,request_retention:r/100})}
  return model
 }
 const time=d=>d*86400000+43200000
 function restore(m,d){
  if(!m||!valid(m)||m[6]>d)return FSRS.createEmptyCard(time(d))
  const [stability,difficulty,scheduled_days,reps,lapses,state,last]=m
  return {due:time(last+scheduled_days),stability,difficulty,scheduled_days,reps,lapses,state,last_review:time(last),learning_steps:0}
 }
 function review(m,d,rating){
  const c=engine().next(restore(m,d),time(d),rating).card
  return [c.stability,c.difficulty,c.scheduled_days,c.reps,c.lapses,c.state,d]
 }
 function recall(m,d){return Math.round(engine().retrievability(restore(m,d),time(d))*100)}
 return {valid,review,recall}
})()
