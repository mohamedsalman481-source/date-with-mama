export const BREAKFASTS = [
 {name:'صباح الفول والطعميّة',short:'فطار مصري',sub:'العيش سخن… وأسماء أسرع!',color:'#ff974b',accent:'#e44a7c',foods:['foul','falafel','bread','cheese','egg','tomato'],target:28,time:55,stay:1.65,gap:1.05,max:1,burstEvery:0,burstSize:1,challenge:'تسخين',music:'نطّة بلدي',line:'أسماء: حتة طعميّة بس والله!'},
 {name:'بيض وجبنة وحكايات',short:'بيض وجبنة',sub:'شيل عينك من الجبنة؟ راحت!',color:'#ffc84c',accent:'#ab5de1',foods:['egg','cheese','toast','tomato','bread','egg'],target:42,time:60,stay:1.40,gap:.90,max:2,burstEvery:0,burstSize:1,challenge:'ركّز معانا',music:'جاز على الهادي',line:'ماما: حتى الجبنة يا أسماء؟!'},
 {name:'فطير بالعسل يا عسل',short:'فطير وعسل',sub:'اللي يقرب للعسل… يتقفش!',color:'#ef9f3c',accent:'#dc5c91',foods:['feteer','honey','cheese','feteer','bread','honey'],target:60,time:65,stay:1.20,gap:.76,max:2,burstEvery:8,burstSize:2,challenge:'قفشة مزدوجة',music:'فالس الفطير',line:'ليلى: دي مش بتفطر… دي بتلمّ السفرة!'},
 {name:'كرواسون على الرايق',short:'فطار كافيه',sub:'Date لطيف… لحد ما أسماء توصل.',color:'#e48a54',accent:'#7d62d4',foods:['croissant','jam','toast','cheese','croissant','fruit'],target:84,time:70,stay:1.05,gap:.64,max:3,burstEvery:6,burstSize:2,challenge:'أسرع وأسرع',music:'سوينج الكافيه',line:'أسماء: أنا جاية أشمّ الكرواسون بس!'},
 {name:'بان كيك ومقالب',short:'بان كيك',sub:'برج البان كيك في خطر!',color:'#ec80b2',accent:'#5865da',foods:['pancake','fruit','honey','pancake','jam','fruit'],target:112,time:75,stay:.92,gap:.54,max:3,burstEvery:5,burstSize:2,challenge:'مقالب سريعة',music:'علبة لعب سكّري',line:'ليالي: يا ماما… البان كيك بيختفي!'},
 {name:'عزومة ماما الكبيرة',short:'عزومة ماما',sub:'كل الفطار هنا… وكل المقالب كمان!',color:'#f59343',accent:'#c74488',foods:['foul','egg','feteer','croissant','pancake','fruit'],target:144,time:80,stay:.82,gap:.45,max:3,burstEvery:4,burstSize:3,challenge:'جنون العزومة',music:'فرحة السفرة',line:'ماما: النسكافيه بتاعي خط أحمر!'}
];
export const FOOD_NAMES={foul:'الفول',falafel:'الطعميّة',bread:'العيش',cheese:'الجبنة',egg:'البيض',tomato:'الطماطم',toast:'التوست',feteer:'الفطير',honey:'العسل',croissant:'الكرواسون',jam:'المربّى',fruit:'الفاكهة',pancake:'البان كيك'};

export class BreakfastGame {
 constructor({random=Math.random}={}){this.random=random;this.state='idle';this.events=[];this.slots=Array.from({length:6},()=>({status:'empty',time:0,life:0}));}
 start(stage=0,easy=false){
  this.stage=Math.max(0,Math.min(5,Math.trunc(stage)||0));
  const base=BREAKFASTS[this.stage];
  this.config={...base,target:easy?Math.ceil(base.target*.8):base.target};
  this.easy=easy;this.state='playing';this.won=false;this.stars=0;this.elapsed=0;this.hits=0;this.misses=0;this.stolen=0;this.counters=0;this.score=0;this.combo=0;this.bestCombo=0;this.counterTime=0;this.spawnIn=.5;this.serial=0;this.wave=0;this.inputLock=0;this.rushed=false;this.events=[];
  this.slots=this.slots.map(()=>({status:'empty',time:0,life:0}));this.emit('start');
 }
 emit(type,data={}){this.events.push({type,...data});}
 drain(){return this.events.splice(0);}
 get remaining(){return Math.max(0,(this.config?.time||0)-this.elapsed);}
 get pressure(){return Math.min(1,this.hits/Math.max(1,this.config?.target||1));}
 get responseTime(){return this.config.stay*(this.easy?1.3:1)*(1-.12*this.pressure);}
 spawn(){
  const live=this.slots.filter(s=>s.status==='up').length;
  if(live>=this.config.max)return false;
  const free=this.slots.map((s,i)=>s.status==='empty'?i:-1).filter(i=>i>=0);
  if(!free.length)return false;
  const idx=free[Math.floor(Math.min(.999999,Math.max(0,this.random()))*free.length)];
  const life=this.responseTime;
  this.slots[idx]={status:'up',time:life,life,id:++this.serial};this.emit('pop',{slot:idx});return true;
 }
 hit(idx){
  if(this.state!=='playing'||this.inputLock>0||!Number.isInteger(idx)||idx<0||idx>5)return false;
  const s=this.slots[idx];
  // A duplicate tap on the just-hit target is harmless, including two fingers.
  if(s.status==='hit')return false;
  if(s.status!=='up'){this.combo=0;this.inputLock=.28;this.emit('empty',{slot:idx});return false;}
  s.status='hit';s.time=.36;this.hits++;this.combo++;this.bestCombo=Math.max(this.combo,this.bestCombo);
  const points=10+Math.min(this.combo-1,5)*2;this.score+=points;this.emit('hit',{slot:idx,points,combo:this.combo});
  if(this.combo%5===0)this.emit('combo',{combo:this.combo,slot:idx});
  if(!this.rushed&&this.pressure>=.55){this.rushed=true;this.emit('rush');}
  if(this.hits>=this.config.target)this.finish(true);return true;
 }
 miss(idx){
  const s=this.slots[idx];if(this.state!=='playing'||s.status!=='up')return;
  s.status='stolen';s.time=.45;this.misses++;this.stolen++;this.combo=0;this.emit('miss',{slot:idx,stolen:this.stolen});
  if(this.stolen===3){this.counters++;this.state='counter';this.counterTime=2.7;this.slots=this.slots.map(()=>({status:'empty',time:0,life:0}));this.emit('counter',{count:this.counters});}
 }
 step(dt){
  if(!Number.isFinite(dt)||dt<=0||!['playing','counter'].includes(this.state))return;
  dt=Math.min(dt,.1);
  if(this.state==='counter'){this.counterTime-=dt;if(this.counterTime<=0){this.stolen=0;this.state='playing';this.spawnIn=.65;this.inputLock=0;this.emit('counterEnd');}return;}
  this.elapsed+=dt;this.inputLock=Math.max(0,this.inputLock-dt);
  for(let i=0;i<6;i++){
   const s=this.slots[i];if(s.status==='empty')continue;s.time-=dt;
   if(s.time<=0){if(s.status==='up')this.miss(i);else this.slots[i]={status:'empty',time:0,life:0};}
   if(this.state==='counter')return;
  }
  if(this.remaining<=0){this.finish(false);return;}
  this.spawnIn-=dt;
  if(this.spawnIn<=0){
   this.wave++;
   const size=this.config.burstEvery&&this.wave%this.config.burstEvery===0?this.config.burstSize:1;
   let appeared=0;for(let i=0;i<size;i++)if(this.spawn())appeared++;
   if(appeared>1)this.emit('burst',{count:appeared});
   // A multi-target wave is followed by a longer gap so it is still tappable.
   this.spawnIn=this.config.gap*(1-.10*this.pressure)*(0.90+this.random()*.20)*(appeared>1?1+.75*(appeared-1):appeared===0?.6:1);
  }
 }
 finish(won){if(this.state==='ended')return;this.state='ended';this.won=won;this.stars=won?(this.misses<=2?3:this.misses<=6?2:1):0;this.slots=this.slots.map(()=>({status:'empty',time:0,life:0}));this.emit('end',{won,stars:this.stars,score:this.score,hits:this.hits,misses:this.misses});}
}
export function cleanSave(value){
 const x=value&&typeof value==='object'?value:{};
 return {version:2,difficultyRevision:2,
  stars:Array.from({length:6},(_,i)=>Math.min(3,Math.max(0,Math.floor(Number(x.stars?.[i])||0)))),
  scores:Array.from({length:6},(_,i)=>Math.min(99999,Math.max(0,Math.floor(Number(x.scores?.[i])||0)))),
  sound:x.sound!==false,easy:x.difficultyRevision===2&&x.easy===true,motion:x.motion!==false};
}
export function unlocked(save,index){return index===0||save.stars.slice(0,index).every(s=>s>0);}
export function award(save,game){if(game.won){save.stars[game.stage]=Math.max(save.stars[game.stage],game.stars);save.scores[game.stage]=Math.max(save.scores[game.stage],game.score);}return save;}
