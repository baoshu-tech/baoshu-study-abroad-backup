const $=s=>document.querySelector(s);
const routes={welcome:'欢迎',about:'认识暴叔',young:'低龄规划',study:'留学规划',pathways:'马大预科','pathways-my':'中马班','pathways-sim':'中新班',career:'就业规划',stories:'往期反馈'};
const careerOpening=$('#career-opening');
const careerContent=$('#career-content');
const careerReveals=careerContent.querySelectorAll('[data-career-reveal]');
let careerObserver;
function route(){
 const requested=location.hash.slice(1)||'welcome';
 const key=requested==='svip'?'young':requested;
 const active=Object.hasOwn(routes,key)?key:'welcome';
 const inPathways=active==='pathways'||active==='pathways-sim'||active==='pathways-my';
 const activePage=inPathways?'pathways':active;
 const inPlanning=activePage==='study'||inPathways;
 document.querySelectorAll('[data-pathway-panel]').forEach(panel=>{panel.hidden=panel.dataset.pathwayPanel!==active;});
 document.querySelector('#planning-section').hidden=!inPlanning;
 document.querySelectorAll('[data-page]').forEach(page=>{
  page.hidden=page.dataset.page!==activePage;
  page.classList.toggle('is-active',!page.hidden);
 });
 const mainRoute=inPlanning?'study':active;
 careerObserver?.disconnect();
 if(active==='career'){
  careerOpening.hidden=false;
  careerContent.hidden=true;
 }
 document.querySelectorAll('[data-route]').forEach(link=>{
  if(link.dataset.route===mainRoute)link.setAttribute('aria-current','page');
  else link.removeAttribute('aria-current');
 });
 document.querySelectorAll('[data-planning-route]').forEach(link=>{
  if(link.dataset.planningRoute===active)link.setAttribute('aria-current','page');
  else link.removeAttribute('aria-current');
 });
 document.body.classList.toggle('is-welcome',active==='welcome');
 document.body.classList.toggle('is-young-page',active==='young');
 document.title='暴叔讲留学｜'+routes[active];
 window.scrollTo({top:0,behavior:'instant'});
}
window.addEventListener('hashchange',route);route();
$('#career-enter').addEventListener('click',()=>{
 careerReveals.forEach(element=>element.classList.remove('career-revealed'));
 careerOpening.hidden=true;
 careerContent.hidden=false;
 $('#career-resources-title').focus({preventScroll:true});
 window.scrollTo({top:0,behavior:'instant'});
 careerReveals.forEach(element=>careerObserver?.observe(element));
});
if('IntersectionObserver' in window){
 careerContent.classList.add('career-motion');
 careerObserver=new IntersectionObserver(entries=>{
  entries.forEach(({isIntersecting,target})=>{
   if(!isIntersecting||careerContent.hidden||careerContent.closest('[data-page]').hidden)return;
   target.classList.add('career-revealed');
   careerObserver.unobserve(target);
  });
 },{threshold:.15});
}
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>{if(a.hash===location.hash)window.scrollTo({top:0,behavior:'smooth'})}));
$('#back-top')?.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
const offers=[{"region":"hk","short":"HKU","school":"香港大学","name":"董同学","background":"均分 84.4 · 雅思 6.5","program":"佛学硕士","image":"assets/study-service/case-01.jpg"},{"region":"hk","short":"HKUST","school":"香港科技大学","name":"刘同学","background":"GRE 330 · 雅思 6.5","program":"信息系统管理理学硕士","image":"assets/study-service/case-02.jpg"},{"region":"hk","short":"CUHK","school":"香港中文大学","name":"王同学","background":"均分 85.6 · 雅思 7","program":"可持续旅游理学硕士","image":"assets/study-service/case-03.jpg"},{"region":"hk","short":"NTU","school":"南洋理工大学","name":"寇同学","background":"GPA 3.6 · 雅思 7","program":"会计学理学硕士","image":"assets/study-service/case-04.jpg"},{"region":"hk","short":"NUS","school":"新加坡国立大学","name":"李同学","background":"GPA 3.51 · 雅思 7","program":"战略分析与创新理学硕士","image":"assets/study-service/case-05.jpg"},{"region":"us","short":"JHU","school":"约翰霍普金斯大学","name":"应同学","background":"均分 90 · 雅思 7","program":"市场营销理学硕士","image":"assets/study-service/case-06.jpg"},{"region":"us","short":"NEU","school":"东北大学","name":"张同学","background":"GPA 2.52 · 摩根士丹利（中国）实习","program":"分析学专业硕士","image":"assets/study-service/case-07.jpg"},{"region":"us","short":"CU","school":"哥伦比亚大学","name":"严同学","background":"GPA 3.8 · 雅思 8","program":"心理咨询教育学硕士","image":"assets/study-service/case-08.jpg"},{"region":"us","short":"NYU","school":"纽约大学","name":"宋同学","background":"GPA 3.74 · 托福 106","program":"全球体育理学硕士","image":"assets/study-service/case-09.jpg"},{"region":"us","short":"NYU","school":"纽约大学","name":"","background":"","program":"人力资源管理理学硕士","image":"assets/study-service/case-10.jpg"},{"region":"us","short":"BU","school":"波士顿大学","name":"","background":"","program":"应用商业分析理学硕士","image":"assets/study-service/case-11.jpg"},{"region":"uk","short":"UCL","school":"伦敦大学学院","name":"崔同学","background":"均分 60.5 · GRE 339","program":"教育与技术文学硕士","image":"assets/study-service/case-12.jpg"},{"region":"uk","short":"ICL","school":"帝国理工学院","name":"朱同学","background":"均分 60 · 雅思 6","program":"管理学理学硕士","image":"assets/study-service/case-13.jpg"},{"region":"uk","short":"UCL","school":"伦敦大学学院","name":"李同学","background":"GPA 3.5 · 雅思 7","program":"建设经济与管理理学硕士","image":"assets/study-service/case-14.jpg"},{"region":"uk","short":"ICL","school":"帝国理工学院","name":"","background":"","program":"数学本科","image":"assets/study-service/case-15.jpg"},{"region":"uk","short":"UCL","school":"伦敦大学学院","name":"","background":"","program":"本科录取","image":"assets/study-service/case-16.jpg"}];
const labels={hk:'港三新二',us:'美国',uk:'英国G5'};
document.querySelectorAll('[data-case-list]').forEach(list=>{
 const cases=offers.filter(item=>item.region===list.dataset.caseList);
 list.innerHTML=cases.map((item,index)=>{
  const caption=item.program?item.school+' · '+item.program:item.school;
  const contentId=`offer-case-${list.dataset.caseList}-${index}`;
  return `<article class="offer-card service-case">
   <button type="button" class="offer-case-trigger" aria-expanded="false" aria-controls="${contentId}" aria-label="${caption}">
    <span class="offer-rail-label" aria-hidden="true"><span class="offer-rail-short">${item.short}</span><span class="offer-rail-school">${item.school}</span></span>
    <span class="offer-content" aria-hidden="true">
     <span class="offer-medal"><span>OFFER</span></span>
     ${item.name?`<small>${item.name}</small>`:''}
     <span class="offer-school">${item.school}</span>
     ${item.program?`<span class="offer-program">${item.program}</span>`:''}
     ${item.background?`<span class="offer-detail">${item.background}</span>`:''}
    </span>
   </button>
   <div id="${contentId}" class="offer-case-document" inert>
    <button type="button" class="service-case-proof" data-photo="${item.image}" data-caption="${caption}" aria-label="查看${item.school}${item.program}录取通知书">
     <img src="${item.image}" alt="" loading="lazy" decoding="async">
    </button>
   </div>
  </article>`;
 }).join('');
});
function initCaseAccordion(list){
 const cards=[...list.querySelectorAll('.service-case')];
 let expanded,gesture=null,suppressClick=false,wheelTravel=0,lastWheel=0,wheelSwitched=false;
 function expand(card){
  if(card===expanded)return;
  expanded=card;
  cards.forEach(item=>{
   const active=item===card;
   item.classList.toggle('is-expanded',active);
   item.querySelector('.offer-case-trigger').setAttribute('aria-expanded',String(active));
   item.querySelector('.offer-case-document').inert=!active;
  });
 }
 cards.forEach(card=>{
  const trigger=card.querySelector('.offer-case-trigger');
  trigger.addEventListener('click',()=>expand(card));
  trigger.addEventListener('focus',()=>{if(trigger.matches(':focus-visible'))expand(card);});
 });
 function step(direction){
  const next=cards[cards.indexOf(expanded)+direction];
  if(next)expand(next);
 }
 list.addEventListener('pointerdown',event=>{
  if(!event.isPrimary||event.button!==0)return;
  suppressClick=false;
  gesture={id:event.pointerId,x:event.clientX,y:event.clientY,horizontal:false};
 });
 list.addEventListener('pointermove',event=>{
  if(gesture?.id===event.pointerId){
   const dx=Math.abs(event.clientX-gesture.x),dy=Math.abs(event.clientY-gesture.y);
   if(!gesture.horizontal&&dx>=12&&dx>dy*1.25){
    gesture.horizontal=true;
    suppressClick=true;
    list.setPointerCapture(event.pointerId);
   }
   return;
  }
  if(event.pointerType!=='mouse')return;
  const card=event.target.closest('.service-case');
  if(card)expand(card);
 });
 window.addEventListener('pointerup',event=>{
  if(gesture?.id!==event.pointerId)return;
  const dx=event.clientX-gesture.x,dy=event.clientY-gesture.y;
  if(Math.abs(dx)>=36&&Math.abs(dx)>Math.abs(dy)*1.25){
   suppressClick=true;
   step(dx<0?1:-1);
  }
  gesture=null;
 });
 window.addEventListener('pointercancel',event=>{if(gesture?.id===event.pointerId)gesture=null;});
 list.addEventListener('click',event=>{
  if(suppressClick&&event.detail){event.preventDefault();event.stopPropagation();}
 },true);
 list.addEventListener('wheel',event=>{
  if(event.ctrlKey||Math.abs(event.deltaX)<=Math.abs(event.deltaY)*1.25)return;
  event.preventDefault();
  if(event.timeStamp-lastWheel>180){wheelTravel=0;wheelSwitched=false;}
  lastWheel=event.timeStamp;
  wheelTravel+=event.deltaX*(event.deltaMode===1?16:event.deltaMode===2?list.clientWidth:1);
  if(!wheelSwitched&&Math.abs(wheelTravel)>=36){
   wheelSwitched=true;
   step(wheelTravel>0?1:-1);
  }
 },{passive:false});
 expand(cards[0]);
}
document.querySelectorAll('[data-case-list]').forEach(initCaseAccordion);
function renderOffers(key){
 document.querySelectorAll('[data-region]').forEach(tab=>{
  const selected=tab.dataset.region===key;
  tab.setAttribute('aria-selected',String(selected));
  tab.tabIndex=selected?0:-1;
 });
 document.querySelectorAll('[data-offer-region]').forEach(panel=>{
  panel.hidden=panel.dataset.offerRegion!==key;
 });
}

renderOffers('hk');document.querySelectorAll('[data-region]').forEach((b,i,buttons)=>{b.onclick=()=>renderOffers(b.dataset.region);b.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();const n=(i+(e.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length;buttons[n].focus();renderOffers(buttons[n].dataset.region)}}});


// The welcome screen opens the main navigation.
const welcomeScene=document.querySelector('#page-welcome');
const counters=[...welcomeScene.querySelectorAll('[data-counter]')];
const reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)');
let counterRun=0,counterFrame=0,counterTimer=0;
function finishCounters(){counters.forEach(n=>n.textContent=n.dataset.counter);welcomeScene.dataset.counterState='complete';}
function animateWelcome(){
 const run=++counterRun;cancelAnimationFrame(counterFrame);clearTimeout(counterTimer);
 if(welcomeScene.hidden)return;
 counters.forEach(n=>n.textContent=reduceMotion.matches?n.dataset.counter:'0');welcomeScene.dataset.counterState='waiting';
 if(reduceMotion.matches){finishCounters();return;}
 counterTimer=setTimeout(()=>{
  let start;welcomeScene.dataset.counterState='running';
  function tick(time){
   if(run!==counterRun)return;if(start===undefined)start=time;
   const progress=Math.min((time-start)/1900,1),eased=1-Math.pow(1-progress,3);
   counters.forEach(n=>n.textContent=String(Math.floor(Number(n.dataset.counter)*eased)));
   if(progress<1)counterFrame=requestAnimationFrame(tick);else finishCounters();
  }
  counterFrame=requestAnimationFrame(tick);
 },260);
}
window.addEventListener('hashchange',()=>{if(!welcomeScene.hidden)animateWelcome();else{counterRun++;cancelAnimationFrame(counterFrame);clearTimeout(counterTimer);}});
reduceMotion.addEventListener('change',()=>{if(reduceMotion.matches){cancelAnimationFrame(counterFrame);clearTimeout(counterTimer);finishCounters();}});
animateWelcome();

const photoDialog=$('#photo-dialog');
const photoFull=$('#photo-full');
let photoSource=null,photoRequest=0;
function showPhoto(src,alt,trigger){
 const thumbnail=trigger.querySelector('img');
 const preview=thumbnail?.naturalWidth?thumbnail.currentSrc:'';
 const request=++photoRequest;
 const full=new URL(src,document.baseURI).href;
 photoSource=trigger;
 photoFull.alt=alt;
 photoFull.src=preview||full;
 if(!photoDialog.open)photoDialog.showModal();
 if(preview&&preview!==full){
  const image=new Image();
  image.src=full;
  image.decode().then(()=>{
   if(photoDialog.open&&request===photoRequest)photoFull.src=full;
  }).catch(()=>{ /* The loaded thumbnail remains available. */ });
 }
}
document.addEventListener('click',event=>{
 const trigger=event.target.closest?.('[data-photo]');
 if(!trigger)return;
 showPhoto(trigger.dataset.photo,trigger.dataset.caption||trigger.querySelector('img')?.alt||'图片',trigger);
});
// Touch and trackpad scrolling stay native; a mouse can also drag the photo strip.
document.querySelectorAll('.planning-photo-track').forEach(track=>{
 const photos=[...track.querySelectorAll('.planning-photo')];
 let drag=null,suppressClick=false,central=null;
 function markCenter(){
  if(!track.clientWidth)return;
  const mid=track.scrollLeft+track.clientWidth/2;
  let closest=null,distance=Infinity;
  photos.forEach(photo=>{
   const delta=Math.abs(photo.offsetLeft+photo.offsetWidth/2-mid);
   if(delta<distance){closest=photo;distance=delta;}
  });
  if(central===closest)return;
  central?.classList.remove('is-central');
  central=closest;
  central?.classList.add('is-central');
 }
 track.addEventListener('scroll',markCenter,{passive:true});
 if('ResizeObserver' in window)new ResizeObserver(markCenter).observe(track);
 markCenter();
 track.addEventListener('pointerdown',event=>{
  suppressClick=false;
  if(event.pointerType==='mouse'&&event.button===0){
   drag={id:event.pointerId,x:event.clientX,left:track.scrollLeft};
  }
 });
 track.addEventListener('pointermove',event=>{
  if(!drag||drag.id!==event.pointerId)return;
  const dx=event.clientX-drag.x;
  if(!suppressClick&&Math.abs(dx)<6)return;
  if(!suppressClick){suppressClick=true;track.setPointerCapture(event.pointerId);}
  track.scrollLeft=drag.left-dx;
 });
 function release(event){if(drag?.id===event.pointerId)drag=null;}
 window.addEventListener('pointerup',release);
 window.addEventListener('pointercancel',release);
 track.addEventListener('click',event=>{
  if(suppressClick&&event.detail){event.stopPropagation();event.preventDefault();}
 },true);
});
const reportFolders=document.querySelectorAll('.report-folder');
reportFolders.forEach(folder=>folder.addEventListener('click',()=>{
 const opening=folder.getAttribute('aria-expanded')==='false';
 for(const item of reportFolders){
  const active=opening&&item===folder;
  item.setAttribute('aria-expanded',String(active));
  document.getElementById(item.getAttribute('aria-controls')).hidden=!active;
 }
}));
photoDialog.querySelector('button').addEventListener('click',()=>photoDialog.close());
photoDialog.addEventListener('click',event=>{if(event.target===photoDialog)photoDialog.close();});
photoDialog.addEventListener('close',()=>{
 if(photoDialog.open)return;
 photoRequest++;
 photoFull.removeAttribute('src');
 photoSource?.focus({preventScroll:true});
 photoSource=null;
});
window.addEventListener('hashchange',()=>{if(photoDialog.open)photoDialog.close();});

// Swipe, keyboard and button navigation share the same native scroll position.
const forbesFocus=document.querySelector('.forbes-gallery');
if(forbesFocus&&'IntersectionObserver' in window&&!reduceMotion.matches){
 forbesFocus.classList.add('is-awaiting');
 const focusObserver=new IntersectionObserver(entries=>{
  if(entries.some(entry=>entry.isIntersecting)){
   forbesFocus.classList.remove('is-awaiting');forbesFocus.classList.add('is-revealed');focusObserver.unobserve(forbesFocus);
  }
 },{threshold:.22});
 focusObserver.observe(forbesFocus);
}
document.querySelectorAll('[data-carousel]').forEach(carousel=>{
 const track=carousel.querySelector('.journey-track');
 const slides=[...track.querySelectorAll('.journey-slide')];
 const currentLabel=carousel.querySelector('[data-slide-current]');
 // The two repeated cards keep the next photo visible across the loop seam.
 const repeats=slides.slice(0,2).map(slide=>{
  const copy=slide.cloneNode(true);
  copy.setAttribute('aria-hidden','true');
  copy.querySelector('button').tabIndex=-1;
  track.append(copy);
  return copy;
 });
 const cards=[...slides,...repeats];
 let visible=false, dragging=false, timer, settle;
 function update(){
  const nearest=cards.reduce((best,card,i)=>
   Math.abs(card.offsetLeft-track.scrollLeft)<Math.abs(cards[best].offsetLeft-track.scrollLeft)?i:best,0);
  currentLabel.textContent=String(nearest%slides.length+1).padStart(2,'0');
  return nearest;
 }
 function normalize(){
  if(dragging || !track.clientWidth) return;
  const cycle=repeats[0].offsetLeft-slides[0].offsetLeft;
  if(track.scrollLeft>=cycle-1) track.scrollTo({left:Math.max(0,track.scrollLeft-cycle),behavior:'instant'});
 }
 function go(step){
  normalize();
  let index=update();
  if(step<0 && index===0){
   track.scrollTo({left:repeats[0].offsetLeft,behavior:'instant'});
   index=slides.length;
  }
  const target=cards[index+step];
  if(target) track.scrollTo({left:target.offsetLeft,behavior:reduceMotion.matches?'instant':'smooth'});
 }
 function schedule(){
  clearTimeout(timer);
  if(visible && !document.hidden && !dragging && !reduceMotion.matches && !photoDialog.open &&
     !carousel.matches(':focus-within') && !(matchMedia('(hover: hover)').matches && carousel.matches(':hover'))){
   timer=setTimeout(()=>{if(!photoDialog.open) go(1);schedule();},4200);
  }
 }
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;schedule();},{threshold:.25}).observe(track);
 carousel.querySelectorAll('[data-slide-step]').forEach(button=>button.addEventListener('click',()=>go(Number(button.dataset.slideStep))));
 track.addEventListener('scroll',()=>{
  update();clearTimeout(settle);settle=setTimeout(normalize,180);schedule();
 },{passive:true});
 carousel.addEventListener('pointerdown',()=>{dragging=true;schedule();});
 const release=()=>{if(dragging){dragging=false;schedule();}};
 window.addEventListener('pointerup',release);
 window.addEventListener('pointercancel',release);
 for(const event of ['pointerenter','pointerleave','focusin']) carousel.addEventListener(event,schedule);
 carousel.addEventListener('focusout',()=>requestAnimationFrame(schedule));
 document.addEventListener('visibilitychange',schedule);
 photoDialog.addEventListener('close',schedule);
 reduceMotion.addEventListener('change',schedule);
 track.addEventListener('keydown',event=>{
  if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();go(event.key==='ArrowRight'?1:-1);}
 });
 update();
});

// Service-specific navigation and mentor details do not affect the team page.
document.querySelectorAll('[data-service-jump]').forEach(button=>button.addEventListener('click',()=>{
 document.getElementById(button.dataset.serviceJump)?.scrollIntoView({block:'start',behavior:reduceMotion.matches?'instant':'smooth'});
}));
const mentorFan=document.querySelector('#mentor-fan');
const mentorSlots=[...mentorFan.querySelectorAll('.mentor-slot')];
const mentorFaces=mentorSlots.map(slot=>slot.querySelector('.mentor-face'));
const mentorProfile=document.querySelector('#mentor-profile');
let centerIndex=1,stride=0,fanWidth=0,fanFrame=0,fanOrder=-1,previousFanOffset=0;
let autoFrame=0,resumeTimer=0,fanVisible=false,fanTouched=false,fanDirection=1;
const previousFanDistance=[];
function paintFan(targetLeft){
 if(!stride||!mentorSlots.length)return;
 const scrollLeft=mentorFan.scrollLeft;
 const left=targetLeft??scrollLeft;
 // Compensate for browsers that round the scroll position to whole pixels.
 const offset=targetLeft===undefined?0:scrollLeft-left;
 const position=Math.max(0,Math.min(mentorSlots.length-1,left/stride));
 centerIndex=Math.round(position);
 mentorSlots.forEach((slot,i)=>{
  if(fanOrder!==centerIndex)slot.style.zIndex=String(mentorSlots.length-Math.abs(i-centerIndex));
  const distance=Math.max(-3,Math.min(3,i-position));
  if(previousFanDistance[i]===distance&&offset===previousFanOffset)return;
  previousFanDistance[i]=distance;
  const depth=Math.abs(distance),drop=Math.min(55,depth*depth*10);
  mentorFaces[i].style.transform=`translate3d(calc(-50% + ${offset}px), ${drop}px, 0) rotate(${distance*6}deg) scale(${1-depth*.035})`;
 });
 fanOrder=centerIndex;
 previousFanOffset=offset;
}
function queueFanPaint(){
 if(!fanFrame)fanFrame=requestAnimationFrame(()=>{fanFrame=0;paintFan();});
}
function sizeFan(){
 if(!mentorFan.clientWidth||!mentorSlots.length)return;
 fanWidth=mentorFan.clientWidth;
 stride=mentorSlots[0].getBoundingClientRect().width;
 mentorFan.scrollTo({left:centerIndex*stride,behavior:'instant'});
 paintFan();
 if(autoFrame)scheduleFan(450);
}
function goToMentor(i,animate=true){
 const target=Math.max(0,Math.min(mentorSlots.length-1,i));
 scheduleFan(1300);
 mentorFan.scrollTo({left:target*stride,behavior:animate&&!reduceMotion.matches?'smooth':'instant'});
}
mentorFan.addEventListener('scroll',()=>{
 if(autoFrame)return;
 queueFanPaint();
 if(!fanTouched&&fanVisible)scheduleFan(1300);
},{passive:true});
if(window.ResizeObserver)new ResizeObserver(()=>{if(mentorFan.clientWidth!==fanWidth)sizeFan();}).observe(mentorFan);
else window.addEventListener('resize',sizeFan,{passive:true});
mentorFan.addEventListener('keydown',event=>{
 if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
 const i=mentorSlots.indexOf(event.target.closest('.mentor-slot'));
 const target=event.key==='Home'?0:event.key==='End'?mentorSlots.length-1:Math.max(0,Math.min(mentorSlots.length-1,i+(event.key==='ArrowRight'?1:-1)));
 event.preventDefault();mentorSlots[target]?.querySelector('button').focus({preventScroll:true});goToMentor(target);
});
mentorFan.addEventListener('focusin',event=>{
 const i=mentorSlots.indexOf(event.target.closest('.mentor-slot'));
 if(i>=0&&event.target.matches(':focus-visible'))goToMentor(i);
});
sizeFan();

// Touch and trackpads scroll natively. Mouse dragging also works from a card.
let drag=null,suppressClick=false;
mentorFan.addEventListener('pointerdown',event=>{
 suppressClick=false;
 if(event.pointerType==='mouse'&&event.button===0)drag={x:event.clientX,left:mentorFan.scrollLeft,id:event.pointerId};
});
mentorFan.addEventListener('pointermove',event=>{
 if(!drag||event.pointerId!==drag.id)return;
 const dx=event.clientX-drag.x;
 if(!suppressClick&&Math.abs(dx)<5)return;
 if(!suppressClick){suppressClick=true;mentorFan.setPointerCapture(drag.id);mentorFan.classList.add('dragging');}
 mentorFan.scrollLeft=drag.left-dx;
});
function endMentorDrag(event){
 if(!drag||event.pointerId!==drag.id)return;
 drag=null;
 if(suppressClick){
  mentorFan.classList.remove('dragging');
 }
}
window.addEventListener('pointerup',endMentorDrag);
window.addEventListener('pointercancel',endMentorDrag);

// Apply scrolling and card transforms in the same frame during autoplay.
function scheduleFan(delay=0){
 if(autoFrame){
  cancelAnimationFrame(autoFrame);autoFrame=0;queueFanPaint();
 }
 clearTimeout(resumeTimer);
 if(!fanVisible||document.hidden||reduceMotion.matches||mentorProfile.open||photoDialog.open||fanTouched||mentorFan.querySelector(':focus-visible'))return;
 if(delay){resumeTimer=setTimeout(()=>scheduleFan(),delay);return;}
 const limit=mentorFan.scrollWidth-fanWidth;
 if(limit<=0)return;
 cancelAnimationFrame(fanFrame);fanFrame=0;
 let position=mentorFan.scrollLeft,previous=0;
 function advance(now){
  const elapsed=previous?Math.min(now-previous,50):0;
  previous=now;
  position=Math.max(0,Math.min(limit,position+fanDirection*elapsed*.035));
  if(position>=limit)fanDirection=-1;
  else if(position<=0)fanDirection=1;
  mentorFan.scrollLeft=position;
  paintFan(position);
  autoFrame=requestAnimationFrame(advance);
 }
 autoFrame=requestAnimationFrame(advance);
}
new IntersectionObserver(([entry])=>{fanVisible=entry.isIntersecting;scheduleFan(450);},{threshold:.1}).observe(mentorFan);
mentorFan.addEventListener('pointerdown',()=>{fanTouched=true;scheduleFan();});
function releaseFan(){if(fanTouched){fanTouched=false;scheduleFan(1300);}}
window.addEventListener('pointerup',releaseFan);
window.addEventListener('pointercancel',releaseFan);
mentorFan.addEventListener('wheel',()=>scheduleFan(1300),{passive:true});
mentorFan.addEventListener('focusin',()=>scheduleFan(800));
mentorFan.addEventListener('focusout',()=>queueMicrotask(()=>scheduleFan(800)));
document.addEventListener('visibilitychange',()=>scheduleFan());
reduceMotion.addEventListener('change',()=>scheduleFan());
photoDialog.addEventListener('close',()=>scheduleFan(450));

let openedFace=null,profileMotion=null,profileClosing=false;
function fitMentorProfile(){
 if(!mentorProfile.open)return;
 // Try the normal reading size first, reducing only profiles that actually overflow.
 mentorProfile.style.fontSize='16px';
 if(mentorProfile.scrollHeight<=mentorProfile.clientHeight+1)return;
 let low=18,high=31;
 while(low<high){
  const mid=Math.ceil((low+high)/2);
  mentorProfile.style.fontSize=(mid/2)+'px';
  if(mentorProfile.scrollHeight<=mentorProfile.clientHeight+1)low=mid;
  else high=mid-1;
 }
 mentorProfile.style.fontSize=(low/2)+'px';
}
window.addEventListener('resize',fitMentorProfile);
function openMentor(face){
 if(mentorProfile.open)return;
 const slot=face.closest('.mentor-slot');
 openedFace=face;
 mentorProfile.querySelector('h2').textContent=face.querySelector('.mentor-name').textContent;
 mentorProfile.querySelector('.mentor-profile-school').textContent=face.querySelector('.mentor-school').textContent;
 mentorProfile.querySelector('.mentor-profile-copy').replaceChildren(...[...slot.querySelector('.mentor-source').children].map(node=>node.cloneNode(true)));
 document.body.classList.add('mentor-reading');mentorProfile.showModal();fitMentorProfile();scheduleFan();mentorProfile.scrollTop=0;
 if(!reduceMotion.matches&&mentorProfile.animate){
  const paper=face.querySelector('.mentor-insert').getBoundingClientRect();
  const sheet=mentorProfile.getBoundingClientRect();
  const x=paper.left+paper.width/2-sheet.left-sheet.width/2;
  const y=paper.top+paper.height*.35-sheet.top-sheet.height/2;
  profileMotion=mentorProfile.animate([
   {transform:`translate3d(${x}px,${y}px,0) scale(${paper.width/sheet.width})`,opacity:.25},
   {transform:'translate3d(0,0,0) scale(1)',opacity:1}
  ],{duration:300,easing:'cubic-bezier(.2,.75,.25,1)',fill:'both'});
 }
 face.classList.add('is-drawn');
}
function closeMentor(){
 if(!mentorProfile.open||profileClosing)return;
 if(reduceMotion.matches||!profileMotion){finishMentorClose();return;}
 profileClosing=true;
 mentorProfile.scrollTop=0;
 const motion=profileMotion;
 motion.playbackRate=-1.5;
 motion.play();
 const finish=()=>{if(profileMotion===motion&&profileClosing)finishMentorClose();};
 motion.onfinish=finish;
 setTimeout(finish,220);
}
mentorFan.addEventListener('click',event=>{
 const face=event.target.closest('.mentor-face');
 if(face&&(!suppressClick||event.detail===0))openMentor(face);
});
mentorProfile.addEventListener('click',event=>{if(!window.getSelection()?.toString())closeMentor();});
mentorProfile.querySelector('.mentor-close').addEventListener('click',()=>closeMentor());
mentorProfile.addEventListener('cancel',event=>{event.preventDefault();closeMentor();});
function finishMentorClose(){
 if(mentorProfile.open)mentorProfile.close();
 profileMotion?.cancel();profileMotion=null;profileClosing=false;
 openedFace?.classList.remove('is-drawn');
 document.body.classList.remove('mentor-reading');
 if(openedFace?.offsetWidth)openedFace.focus({preventScroll:true});
 openedFace=null; scheduleFan();
}
mentorProfile.addEventListener('close',()=>{if(!mentorProfile.open&&openedFace)finishMentorClose();});
window.addEventListener('hashchange',()=>{if(mentorProfile.open)finishMentorClose();});

// Entering study services replays the six admission figures in reading order.
const studyScene=document.querySelector('#page-study');
const admissionRates=[...studyScene.querySelectorAll('.admission-rate')];
const admissionCounters=[...studyScene.querySelectorAll('[data-admission-counter]')];
const admissionStage=studyScene.querySelector('.admission-stage');
const admissionTitle=studyScene.querySelector('#admission-title');
const studyEnter=studyScene.querySelector('.study-opening-enter');
const studyTeam=studyScene.querySelector('.service-team-photo');
const growthMenu=studyScene.querySelector('.growth-abilities');
let admissionFrame=0,teamEntrance=null,admissionEntrance=[];
const growthObserver='IntersectionObserver' in window?new IntersectionObserver(entries=>{
 if(studyScene.dataset.studyPhase==='settled'&&entries.some(entry=>entry.isIntersecting)){
  growthMenu.closest('.growth-system').classList.add('is-revealed');
  growthObserver.unobserve(growthMenu);
 }
},{threshold:.05}):null;

function sizeStudyOpening(){
 if(studyScene.dataset.studyPhase!=='opening')return;
 const top=admissionStage.getBoundingClientRect().top+window.scrollY;
 const navHeight=window.matchMedia('(max-width:699px)').matches?document.querySelector('.main-nav').offsetHeight:0;
 const dockHeight=document.querySelector('.planning-dock').offsetHeight;
 admissionStage.style.setProperty('--study-opening-height',Math.max(1,window.innerHeight-top-navHeight-dockHeight)+'px');
}
const planningDock=document.querySelector('.planning-dock');
const mainNavigation=document.querySelector('.main-nav');
function sizePlanningDock(){
 const planning=planningDock.closest('.planning-section');
 planning.style.setProperty('--main-nav-height',mainNavigation.offsetHeight+'px');
 planning.style.setProperty('--planning-dock-height',planningDock.offsetHeight+'px');
 sizeStudyOpening();
}
if('ResizeObserver' in window){
 const planningObserver=new ResizeObserver(sizePlanningDock);
 planningObserver.observe(mainNavigation);
 planningObserver.observe(planningDock);
}
window.addEventListener('resize',sizePlanningDock,{passive:true});
sizePlanningDock();
function finishAdmissions(){
 cancelAnimationFrame(admissionFrame);
 admissionRates.forEach(rate=>rate.classList.add('is-visible'));
 admissionCounters.forEach(counter=>counter.textContent=counter.dataset.value);
}
function enterStudy(){
 admissionEntrance.forEach(animation=>animation.cancel());teamEntrance?.cancel();cancelAnimationFrame(admissionFrame);
 if(studyScene.hidden){
  const switchingToPathways=!document.querySelector('#page-pathways').hidden;
  if(!switchingToPathways||studyScene.dataset.studyPhase!=='settled')delete studyScene.dataset.studyPhase;
  studyEnter.hidden=true;
  return;
 }
 if(studyScene.dataset.studyPhase==='settled')return;
 window.scrollTo({top:0,behavior:'instant'});
 studyScene.dataset.studyPhase='opening';studyEnter.hidden=false;sizeStudyOpening();
 growthObserver?.unobserve(growthMenu);
 growthMenu.closest('.growth-system').classList.toggle('is-revealed',reduceMotion.matches||!growthObserver);
 admissionTitle.focus({preventScroll:true});
 if(reduceMotion.matches){finishAdmissions();return;}
 studyScene.classList.add('study-motion-ready');
 admissionRates.forEach(rate=>rate.classList.remove('is-visible'));
 admissionCounters.forEach(counter=>counter.textContent='0.0');
 const firstDelay=800,interval=440,duration=740;
 if(admissionTitle.animate){
  admissionEntrance=[
   admissionTitle.animate([{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:650,easing:'ease-out'}),
   studyEnter.animate([{opacity:0,visibility:'hidden',transform:'translateY(8px)'},{opacity:1,visibility:'visible',transform:'none'}],
    {delay:firstDelay,duration:420,easing:'ease-out',fill:'backwards'})
  ];
 }
 const start=performance.now();
 function tick(time){
  const elapsed=time-start;
  admissionCounters.forEach((counter,i)=>{
   const age=elapsed-firstDelay-i*interval;
   if(age<0)return;
   admissionRates[i].classList.add('is-visible');
   const progress=Math.min(age/duration,1);
   const reading=(Number(counter.dataset.value)*(1-Math.pow(1-progress,3))).toFixed(1);
   if(counter.textContent!==reading)counter.textContent=reading;
  });
  if(elapsed<firstDelay+(admissionRates.length-1)*interval+duration)admissionFrame=requestAnimationFrame(tick);
 }
 admissionFrame=requestAnimationFrame(tick);
}
function settleStudyOpening(){
 if(studyScene.dataset.studyPhase!=='opening')return;
 admissionEntrance.forEach(animation=>animation.cancel());finishAdmissions();
 studyScene.dataset.studyPhase='settled';studyEnter.hidden=true;
 centerIndex=window.innerWidth>=850?2:1;sizeFan();
 window.scrollTo({top:0,behavior:'instant'});studyTeam.focus({preventScroll:true});
 if(!reduceMotion.matches){
  teamEntrance=studyTeam.animate?.([{opacity:0,transform:'translateY(14px)'},{opacity:1,transform:'none'}],{duration:520,easing:'ease-out'});
  growthObserver?.observe(growthMenu);
 }
}
admissionStage.addEventListener('click',settleStudyOpening);
studyEnter.addEventListener('keydown',event=>{if(event.key==='Escape')settleStudyOpening();});
window.addEventListener('resize',sizeStudyOpening,{passive:true});
window.addEventListener('pageshow',event=>{if(event.persisted&&!studyScene.hidden)enterStudy();});
window.addEventListener('hashchange',enterStudy);
reduceMotion.addEventListener('change',()=>{
 if(reduceMotion.matches){admissionEntrance.forEach(animation=>animation.cancel());teamEntrance?.cancel();finishAdmissions();studyScene.querySelectorAll('[data-growth-system],[data-study-reveal]').forEach(n=>n.classList.add('is-revealed'));}
});
if('IntersectionObserver' in window&&!reduceMotion.matches){
 const studyObserver=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-revealed');studyObserver.unobserve(entry.target);}});},{threshold:.12});
 studyScene.querySelectorAll('[data-study-reveal]').forEach(n=>studyObserver.observe(n));
}else{studyScene.querySelectorAll('[data-growth-system],[data-study-reveal]').forEach(n=>n.classList.add('is-revealed'));
}
enterStudy();

// Low-age planning: each tab owns one panel; hidden panels leave the reading flow.
const youngTabs=[...document.querySelectorAll('[data-young-jump]')];
const youngPanels=youngTabs.map(button=>document.getElementById(button.dataset.youngJump));
const youngSubnav=document.querySelector('#page-young>.young-index');
function sizeYoungNavigation(){
 const bottom=window.matchMedia('(max-width:699px)').matches?document.querySelector('.main-nav').getBoundingClientRect().height:0;
 document.querySelector('#page-young').style.setProperty('--young-main-nav-height',bottom+'px');
 document.body.style.setProperty('--young-mobile-nav-space',(bottom+youngSubnav.getBoundingClientRect().height+16)+'px');
}
function selectYoungPanel(index,{scroll=true,focusTab=false}={}){
 if(index<0||index>=youngTabs.length)return;
 youngTabs.forEach((tab,i)=>{tab.setAttribute('aria-selected',String(i===index));tab.tabIndex=i===index?0:-1;youngPanels[i].hidden=i!==index;});
 document.querySelector('#page-young [data-young-entrance]').hidden=index!==0;
 if(focusTab)youngTabs[index].focus({preventScroll:true});
 const panel=youngPanels[index];
 if(panel.id==='young-gatherings')updateYoungGallery();
 if(scroll){
  // A predictable cut keeps the selected content in view on short mobile screens.
  const top=panel.getBoundingClientRect().top+window.scrollY;
  const offset=window.matchMedia('(max-width:699px)').matches?0:document.querySelector('.main-nav').getBoundingClientRect().height+youngSubnav.getBoundingClientRect().height;
  window.scrollTo({top:Math.max(0,top-offset),behavior:'instant'});
 }
}
youngTabs.forEach((button,index)=>{
 button.addEventListener('click',()=>selectYoungPanel(index));
 button.addEventListener('keydown',event=>{
  let next=index;
  if(event.key==='ArrowRight')next=(index+1)%youngTabs.length;
  else if(event.key==='ArrowLeft')next=(index+youngTabs.length-1)%youngTabs.length;
  else if(event.key==='Home')next=0;
  else if(event.key==='End')next=youngTabs.length-1;
  else return;
  event.preventDefault();selectYoungPanel(next,{focusTab:true});
 });
});
let youngNavigationWidth=window.innerWidth;
window.addEventListener('resize',()=>{if(window.innerWidth===youngNavigationWidth)return;youngNavigationWidth=window.innerWidth;sizeYoungNavigation();},{passive:true});
window.addEventListener('hashchange',()=>{if(!document.querySelector('#page-young').hidden)sizeYoungNavigation();});
sizeYoungNavigation();
// Size long guest credits to their card after the panel becomes visible.
const guestLines=[...document.querySelectorAll('.salon-guest')];
function fitGuestLines(){
 const lines=guestLines.filter(line=>line.clientWidth);
 for(const line of lines)line.firstElementChild.style.fontSize='';
 const sizes=lines.map(line=>{
  const natural=line.firstElementChild.getBoundingClientRect().width;
  return natural>line.clientWidth ? Math.floor(parseFloat(getComputedStyle(line).fontSize)*line.clientWidth/natural*10)/10 : null;
 });
 lines.forEach((line,i)=>{if(sizes[i])line.firstElementChild.style.fontSize=sizes[i]+'px';});
}
if(window.ResizeObserver){
 const creditsObserver=new ResizeObserver(fitGuestLines);
 guestLines.forEach(line=>creditsObserver.observe(line.parentElement));
}else{
 window.addEventListener('resize',fitGuestLines);
 document.querySelector('[data-young-jump="young-experts"]')?.addEventListener('click',fitGuestLines);
}
document.fonts?.ready.then(fitGuestLines);
// The tour begins as a photographic ring and unfolds into a wall of real meetings.
document.querySelectorAll('[data-young-tour]').forEach(tour=>{
 const inlineOffer=tour.hasAttribute('data-inline-offer-wall');
 const experience=tour.querySelector('[data-tour-experience]'),stage=tour.querySelector('[data-tour-photos]');
 const cards=[...tour.querySelectorAll('[data-tour-photo]')],toggle=tour.querySelector('[data-tour-toggle]'),copy=tour.querySelector('[data-tour-copy]');
 const shade=tour.querySelector('[data-tour-shade]'),phoneLayout=matchMedia('(max-width:699px)');
 const introLines=[...tour.querySelectorAll('.young-tour-transition > *')],title=copy?.querySelector('[data-tour-title]'),cities=[...(copy?.querySelectorAll('[data-tour-city]')||[])],more=copy?.querySelector('[data-tour-more]'),glow=copy?.querySelector('[data-tour-glow]');
 const photoCount=cards.length;
 // Tour geometry: pure math shared by the mesh, trajectories and pointer hit testing.
 const M=(()=>{
  const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,t)=>a+(b-a)*t,smooth=x=>{x=clamp(x);return x*x*x*(10+x*(-15+6*x));};
  function quat(x,y,z,out=new Float32Array(4)){
   const a=Math.cos(x/2),b=Math.sin(x/2),c=Math.cos(y/2),d=Math.sin(y/2),e=Math.cos(z/2),f=Math.sin(z/2);
   out[0]=b*c*e-a*d*f;out[1]=a*d*e+b*c*f;out[2]=a*c*f-b*d*e;out[3]=a*c*e+b*d*f;return out;
  }
  function mul(a,b,out=new Float32Array(4)){
   const x=a[3]*b[0]+a[0]*b[3]+a[1]*b[2]-a[2]*b[1],y=a[3]*b[1]-a[0]*b[2]+a[1]*b[3]+a[2]*b[0],z=a[3]*b[2]+a[0]*b[1]-a[1]*b[0]+a[2]*b[3],w=a[3]*b[3]-a[0]*b[0]-a[1]*b[1]-a[2]*b[2];out[0]=x;out[1]=y;out[2]=z;out[3]=w;return out;
  }
  function rotate(q,x,y,z,out=new Float32Array(3)){
   const tx=2*(q[1]*z-q[2]*y),ty=2*(q[2]*x-q[0]*z),tz=2*(q[0]*y-q[1]*x);
   out[0]=x+q[3]*tx+q[1]*tz-q[2]*ty;out[1]=y+q[3]*ty+q[2]*tx-q[0]*tz;out[2]=z+q[3]*tz+q[0]*ty-q[1]*tx;return out;
  }
  function slerp(a,b,t,out){
   let dot=a[0]*b[0]+a[1]*b[1]+a[2]*b[2]+a[3]*b[3],sign=dot<0?-1:1;dot=Math.abs(dot);let u=1-t,v=t;
   if(dot<.9995){const angle=Math.acos(clamp(dot,-1,1)),s=Math.sin(angle);u=Math.sin((1-t)*angle)/s;v=Math.sin(t*angle)/s;}
   for(let k=0;k<4;k++)out[k]=u*a[k]+v*b[k]*sign;const l=Math.hypot(...out);for(let k=0;k<4;k++)out[k]/=l;return out;
  }
  const pose=()=>({p:new Float32Array(3),q:new Float32Array([0,0,0,1]),w:100,h:141.4,alpha:1,bend:.62,axis:0,flutter:0,phase:0,bendV:0,last:new Float32Array(3)});
  function snapshot(p){const r=pose();r.p.set(p.p);r.q.set(p.q);for(const k of ['w','h','alpha','bend','axis','flutter','phase','bendV'])r[k]=p[k];r.last.set(p.last);return r;}
  function bezier(a,b,c,d,t){const s=1-t;return s*s*s*a+3*s*s*t*b+3*s*t*t*c+t*t*t*d;}
  function spring(value,velocity,target,dt,out){const w=11,delta=value-target,j=(velocity+w*delta)*dt,e=Math.exp(-w*dt),next=target+(delta+j)*e,speed=(velocity-w*j)*e;if(out){out.bend=next;out.bendV=speed;return out;}return[next,speed];}
  function surface(p,u,v,out){
   const c=Math.cos(p.axis),s=Math.sin(p.axis),x=u*p.w,y=v*p.h,a=x*c+y*s,b=-x*s+y*c,k=p.bend/p.w;
   const angle=a*k,across=Math.abs(k)>.000001?Math.sin(angle)/k:a,z=(Math.abs(k)>.000001?(1-Math.cos(angle))/k:0)+p.flutter*Math.sin(b/p.h*Math.PI+p.phase);
   rotate(p.q,across*c-b*s,across*s+b*c,z,out);for(let j=0;j<3;j++)out[j]+=p.p[j];return out;
  }
  return{clamp,mix,smooth,quat,mul,rotate,slerp,pose,snapshot,bezier,spring,surface};
 })();
 // One instanced GPU draw renders the entire scene; no per-frame DOM transforms or layout reads.
 function createRenderer(canvas,atlas,profile=false){
  const gl=canvas.getContext('webgl',{alpha:true,antialias:false,depth:true,premultipliedAlpha:true,powerPreference:'default'});if(!gl)return null;
  const inst=gl.getExtension('ANGLE_instanced_arrays');if(!inst)return null;
  const derivative=!!gl.getExtension('OES_standard_derivatives'),precision=gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER,gl.HIGH_FLOAT)?.precision?'highp':'mediump';
  const vs=`precision highp float;
attribute vec2 aVertex;attribute vec3 iCenter;attribute vec4 iRotation;attribute vec2 iSize;attribute vec4 iPaper;attribute vec4 iAtlas;attribute vec2 iLook;
uniform vec2 uView;uniform vec2 uOffset;uniform float uFocal;
varying vec2 vUV;varying ${precision} vec2 vTexture;varying vec2 vSize;varying float vLight;varying vec2 vLook;
vec3 turn(vec3 p){return p+2.0*cross(iRotation.xyz,cross(iRotation.xyz,p)+iRotation.w*p);}
void main(){
 vec2 p=aVertex*iSize;float c=cos(iPaper.y),s=sin(iPaper.y),across=p.x*c+p.y*s,along=-p.x*s+p.y*c,k=iPaper.x/iSize.x;
 float a=across*k,b=across,z=0.0;if(abs(k)>0.000001){b=sin(a)/k;z=(1.0-cos(a))/k;}
 float wave=along/iSize.y*3.14159265+iPaper.w;z+=iPaper.z*sin(wave);
 vec3 n=normalize(turn(vec3(-sin(a)*c,-sin(a)*s-iPaper.z/iSize.y*3.14159265*cos(wave),cos(a))));
 vec3 world=turn(vec3(b*c-along*s,b*s+along*c,z))+iCenter;float depth=max(1.01,uFocal-world.z);
 gl_Position=vec4((world.xy*uFocal+uOffset*depth)/(uView*.5),depth*1.0001-2.0,depth);
 vUV=vec2(aVertex.x+.5,.5-aVertex.y);vTexture=iAtlas.xy+vUV*iAtlas.zw;vSize=iSize;
 vLight=.84+.16*abs(dot(n,normalize(vec3(-.25,.5,1.0))));vLook=iLook;
}`;
  const fs=(derivative?'#extension GL_OES_standard_derivatives : enable\n':'')+`precision mediump float;
uniform sampler2D uAtlas;
varying vec2 vUV;varying ${precision} vec2 vTexture;varying vec2 vSize;varying float vLight;varying vec2 vLook;
void main(){
 float r=min(vSize.x,vSize.y)*.043;vec2 q=abs((vUV-.5)*vSize)-(vSize*.5-r);float d=length(max(q,0.0))+min(max(q.x,q.y),0.0)-r;
 float aa=${derivative?'max(.45,fwidth(d))':'1.1'};float alpha=(1.0-smoothstep(-aa,aa,d))*vLook.x;if(alpha<.005)discard;
 vec3 rgb=texture2D(uAtlas,vTexture).rgb*vLight;if(vLook.y>.5&&d>-3.0*aa)rgb=vec3(.506,.008,.122);gl_FragColor=vec4(rgb*alpha,alpha);
}`;
  const shader=(type,source)=>{const s=gl.createShader(type);gl.shaderSource(s,source);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s;};
  const program=gl.createProgram(),vshader=shader(gl.VERTEX_SHADER,vs),fshader=shader(gl.FRAGMENT_SHADER,fs);gl.attachShader(program,vshader);gl.attachShader(program,fshader);gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));gl.useProgram(program);
  const vertex=[],indices=[],nx=20,ny=12;
  for(let y=0;y<=ny;y++)for(let x=0;x<=nx;x++)vertex.push(x/nx-.5,y/ny-.5);
  for(let y=0;y<ny;y++)for(let x=0;x<nx;x++){const n=y*(nx+1)+x;indices.push(n,n+1,n+nx+1,n+1,n+nx+2,n+nx+1);}
  const vertices=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vertices);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(vertex),gl.STATIC_DRAW);
  const location=gl.getAttribLocation(program,'aVertex');gl.enableVertexAttribArray(location);gl.vertexAttribPointer(location,2,gl.FLOAT,false,0,0);
  const index=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,index);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,new Uint16Array(indices),gl.STATIC_DRAW);
  const instances=gl.createBuffer(),data=new Float32Array(54*19);gl.bindBuffer(gl.ARRAY_BUFFER,instances);gl.bufferData(gl.ARRAY_BUFFER,data.byteLength,gl.DYNAMIC_DRAW);
  let offset=0;for(const [name,size] of [['iCenter',3],['iRotation',4],['iSize',2],['iPaper',4],['iAtlas',4],['iLook',2]]){const loc=gl.getAttribLocation(program,name);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,size,gl.FLOAT,false,76,offset*4);inst.vertexAttribDivisorANGLE(loc,1);offset+=size;}
  const texture=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,texture);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,atlas);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
  const anisotropic=gl.getExtension('EXT_texture_filter_anisotropic')||gl.getExtension('WEBKIT_EXT_texture_filter_anisotropic');let anisotropy=1;
  if(anisotropic){anisotropy=Math.min(4,gl.getParameter(anisotropic.MAX_TEXTURE_MAX_ANISOTROPY_EXT));gl.texParameterf(gl.TEXTURE_2D,anisotropic.TEXTURE_MAX_ANISOTROPY_EXT,anisotropy);}
  const view=gl.getUniformLocation(program,'uView'),screenOffset=gl.getUniformLocation(program,'uOffset'),focal=gl.getUniformLocation(program,'uFocal');gl.uniform1i(gl.getUniformLocation(program,'uAtlas'),0);
  gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.clearColor(0,0,0,0);
  const timer=profile?gl.getExtension('EXT_disjoint_timer_query'):null;let query=null,queryTick=0;
  const order=Array.from({length:54},(_,i)=>i),uv=new Float32Array(photoCount*4);let scale=1,renderWidth=1,oldWidth=0,oldHeight=0;
  for(let i=0;i<photoCount;i++){uv[i*4]=(i%10*408+4)/4096;uv[i*4+1]=(Math.floor(i/10)*574+4)/2048;uv[i*4+2]=400/4096;uv[i*4+3]=566/2048;}
  const details={tileWidth:400,tileHeight:566,anisotropy,trianglesPerPhoto:indices.length/3,gpuMs:null,renderWidth:1,visibleInstances:0};
  return{
   details,
   resize(w,h,pixelRatio){scale=pixelRatio;renderWidth=w;details.renderWidth=w;if(oldWidth!==Math.round(w*scale)||oldHeight!==Math.round(h*scale)){canvas.width=oldWidth=Math.round(w*scale);canvas.height=oldHeight=Math.round(h*scale);}gl.viewport(0,0,canvas.width,canvas.height);},
   draw(poses,w,h,f,clip,focus){
    if(query&&timer.getQueryObjectEXT(query,timer.QUERY_RESULT_AVAILABLE_EXT)){if(!gl.getParameter(timer.GPU_DISJOINT_EXT))details.gpuMs=timer.getQueryObjectEXT(query,timer.QUERY_RESULT_EXT)/1e6;timer.deleteQueryEXT(query);query=null;}
    const profiling=timer&&!query&&++queryTick%30===0;if(profiling){query=timer.createQueryEXT();timer.beginQueryEXT(timer.TIME_ELAPSED_EXT,query);}
    gl.disable(gl.SCISSOR_TEST);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.SCISSOR_TEST);gl.scissor(0,0,Math.min(canvas.width,Math.ceil(clip*scale)),canvas.height);
    const fading=poses.some(p=>p.alpha>.004&&p.alpha<.995);order.sort(fading?(a,b)=>poses[a].p[2]-poses[b].p[2]:(a,b)=>poses[b].p[2]-poses[a].p[2]);let count=0;
    for(const i of order){
     const p=poses[i];if(p.alpha<.004)continue;
     const r=Math.hypot(p.w,p.h)*.5+p.w*Math.abs(p.bend)*.15+p.flutter,s=f/Math.max(1,f-p.p[2]),bound=f*r/Math.max(1,f-p.p[2]-r),cx=w*.5+p.p[0]*s,cy=h*.5-p.p[1]*s,rx=bound*(1+Math.abs(p.p[0])/f),ry=bound*(1+Math.abs(p.p[1])/f);
     if(cx+rx<0||cx-rx>Math.min(clip,renderWidth)||cy+ry<0||cy-ry>h)continue;
     const j=count++*19,n=i%photoCount,k=n*4;data.set(p.p,j);data.set(p.q,j+3);data[j+7]=p.w;data[j+8]=p.h;data[j+9]=p.bend;data[j+10]=p.axis;data[j+11]=p.flutter;data[j+12]=p.phase;
     data[j+13]=uv[k];data[j+14]=uv[k+1];data[j+15]=uv[k+2];data[j+16]=uv[k+3];data[j+17]=p.alpha;data[j+18]=focus===n?1:0;
    }
    gl.bindBuffer(gl.ARRAY_BUFFER,instances);gl.bufferSubData(gl.ARRAY_BUFFER,0,data.subarray(0,count*19));gl.uniform2f(view,renderWidth,h);gl.uniform2f(screenOffset,(w-renderWidth)/2,0);gl.uniform1f(focal,f);inst.drawElementsInstancedANGLE(gl.TRIANGLES,indices.length,gl.UNSIGNED_SHORT,0,count);details.visibleInstances=count;
    if(profiling)timer.endQueryEXT(timer.TIME_ELAPSED_EXT);return count;
   },
   dispose(){if(query)timer.deleteQueryEXT(query);gl.deleteTexture(texture);gl.deleteBuffer(vertices);gl.deleteBuffer(index);gl.deleteBuffer(instances);gl.deleteProgram(program);gl.deleteShader(vshader);gl.deleteShader(fshader);}
  };
 }
 // Tour controller: all motion shares a clock and retains the live pose when interrupted.
 const count=54,poses=Array.from({length:count},M.pose),targets=Array.from({length:count},M.pose),from=Array.from({length:count},M.pose);
 const spin=new Float32Array(4),temp=new Float32Array(3),normal=new Float32Array(3),right=new Float32Array(3),up=new Float32Array(3),ringQ=M.quat(-.12,0,0),wallQ=M.mul(M.quat(0,0,-Math.PI/30),M.mul(M.quat(-53*Math.PI/180,0,0),M.quat(0,0,35*Math.PI/180)));
 const slots=[];for(let r=0;r<6;r++)for(let c=0;c<9;c++)slots.push({x:c-4,y:r-2.5,row:r});slots.sort((a,b)=>Math.hypot(a.x*.8,a.y)-Math.hypot(b.x*.8,b.y));
 const canvas=document.createElement('canvas');canvas.className='young-tour-canvas';canvas.setAttribute('aria-hidden','true');experience.prepend(canvas);experience.dataset.renderer='loading';
 let renderer=null,atlasImage=null,loading=null,ready=false,entered=false,expanded=false,visible=false,frame=0,lastStamp=0,clock=0,entryAge=0,transition=null,width=1,height=1,galleryWidth=1,focal=1,clip=1,focus=-1,resizeFrame=0,pointer=null;
 const isMobile=()=>width<700,metricsEnabled=new URLSearchParams(location.search).has('tourPerf');let metricsFrames=[],cpuTimes=[],metricsClock=0,dpr=1;
 const ratio=()=>Math.min(window.devicePixelRatio||1,2);
 let introStarted=false,introDone=false,introRun=0,introAnimations=[],copyVisible=false,copyStarted=false,copyRun=0,copyAnimations=[];
 experience.dataset.copy='waiting';
 function cancelTextAnimations(list){list.forEach(a=>a.cancel());list.length=0;}
 function textAnimation(element,frames,options,list){
  if(!element?.animate)return null;const a=element.animate(frames,{fill:'both',...options});list.push(a);return a;
 }
 function updateToggle(){if(inlineOffer)return;toggle.hidden=expanded||!introDone||experience.dataset.mode!=='clustered'||experience.dataset.motion!=='settled';}
 function completeIntro(run){
  if(run!==introRun)return;introDone=true;tour.dataset.intro='photos';cancelTextAnimations(introAnimations);updateToggle();
  if(!reduceMotion.matches){const appearance=textAnimation(experience,[{opacity:0},{opacity:1}],{duration:480,easing:'ease-out'},introAnimations);appearance?.finished.then(()=>appearance.cancel()).catch(()=>{});}
  if(visible)enter();
 }
 function startIntro(){
  if(introStarted)return;introStarted=true;const run=++introRun;tour.dataset.intro='text';
  if(reduceMotion.matches||introLines.length!==2||!introLines[0].animate){completeIntro(run);return;}
  textAnimation(introLines[0],[{opacity:0},{opacity:1}],{duration:620,easing:'ease-out'},introAnimations);
  const last=textAnimation(introLines[1],[{opacity:0},{opacity:1}],{duration:700,delay:830,easing:'ease-out'},introAnimations);
  last.finished.then(()=>completeIntro(run)).catch(()=>{});
 }
 function playTourCopy(run,phone){
  if(run!==copyRun)return;
  experience.dataset.copy='playing';
  const base=!phone&&transition?Math.max(0,1700-transition.age*1000):0;
  const phoneStep=300;
  textAnimation(title,[{opacity:0},{opacity:1}],{duration:phone?420:700,delay:base,easing:'ease-out'},copyAnimations);
  let delay=base+(phone?phoneStep:880);
  cities.forEach((city,i)=>{
   textAnimation(city,[{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{duration:phone?240:360,delay,easing:'cubic-bezier(.2,.7,.2,1)'},copyAnimations);
   delay+=phone?phoneStep:Math.max(300,650*Math.pow(.94,i));
  });
  const finale=delay+(phone?0:220);
  textAnimation(more,[{opacity:0},{opacity:1}],{duration:520,delay:finale,easing:'ease-out'},copyAnimations);
  textAnimation(glow,[{opacity:0,transform:'scaleX(0)'},{opacity:1,transform:'scaleX(1)'}],{duration:700,delay:finale+(phone?250:480),easing:'cubic-bezier(.16,1,.3,1)'},copyAnimations);
  Promise.allSettled(copyAnimations.map(a=>a.finished)).then(()=>{if(run!==copyRun)return;experience.dataset.copy='shown';cancelTextAnimations(copyAnimations);});
 }
 function revealCopy(){
  if(!copy||!expanded||copyStarted||!copyVisible)return;
  const phone=phoneLayout.matches;
  if(phone&&experience.dataset.motion!=='settled')return;
  copyStarted=true;
  const run=++copyRun;
  cancelTextAnimations(copyAnimations);
  if(reduceMotion.matches||!title?.animate){experience.dataset.copy='shown';return;}
  if(!phone){playTourCopy(run,false);return;}
  experience.dataset.copy='dimming';
  const fade=textAnimation(shade,[{opacity:0},{opacity:1}],{duration:480,easing:'ease-in-out'},copyAnimations);
  if(fade)fade.finished.then(()=>playTourCopy(run,true)).catch(()=>{});
  else playTourCopy(run,true);
 }
 function resetTour(){
  fallbackRun++;cards.forEach(card=>card.getAnimations?.().forEach(a=>a.cancel()));introRun++;copyRun++;cancelTextAnimations(introAnimations);cancelTextAnimations(copyAnimations);cancelAnimationFrame(frame);frame=0;lastStamp=0;
  introStarted=false;introDone=false;copyStarted=false;copyVisible=false;entered=false;transition=null;entryAge=0;clock=0;focus=-1;pointer=null;
  setUI(false);tour.dataset.intro='waiting';experience.dataset.copy='waiting';experience.dataset.mode='waiting';experience.dataset.motion='waiting';
 }

 function renderBounds(cropped=expanded&&!transition){
  const activeWidth=cropped?galleryWidth:width;canvas.style.width=activeWidth+'px';canvas.style.height=height+'px';renderer?.resize(activeWidth,height,dpr);
 }
 function measure(full=false){
  const w=experience.clientWidth,h=stage.clientHeight;if(!w||!h)return false;
  const dy=(h-height)/2;width=w;height=h;galleryWidth=stage.clientWidth;focal=width*(isMobile()?5:3);dpr=ratio();
  experience.style.setProperty('--tour-stage-height',height+'px');renderBounds(!full&&expanded&&!transition);
  if(entered&&transition)for(const p of transition.from)p.p[1]+=dy;
  return true;
 }
 function ringPose(i,time,out){
  const angle=i/photoCount*Math.PI*2+time*.19,radius=Math.min(310,width*(isMobile() ? .43 : .28)),h=isMobile() ? 148 : 268;
  M.rotate(ringQ,Math.sin(angle)*radius,Math.sin(angle*2)*height*.015,Math.cos(angle)*radius*.82,out.p);M.quat(0,angle+Math.PI/2,0,spin);M.mul(ringQ,spin,out.q);out.w=h*600/848;out.h=h;out.alpha=i<photoCount?1:0;
 }
 function wallPose(i,time,out){
  const slot=slots[i],h=Math.max(132,Math.min(220,Math.sqrt(galleryWidth*height)*.35)),w=h*600/848,pitch=w*1.14,period=pitch*9;
  const flow=time*8*(slot.row%2?1:-1),x=((slot.x*pitch+flow+period/2)%period+period)%period-period/2;
  M.rotate(wallQ,x,slot.y*(h+w*.14),0,out.p);out.p[0]+=(galleryWidth-width)/2;out.q.set(wallQ);out.w=w;out.h=h;out.alpha=1;
 }
 function setUI(open){expanded=open;experience.dataset.mode=open?'expanded':'gathering';toggle.setAttribute('aria-expanded',String(open));updateToggle();if(copy)copy.hidden=!open;stage.inert=!open;stage.setAttribute('aria-hidden',String(!open));}
 let fallbackRun=0;
 function enterFallback(){
  if(entered||!introDone||!visible)return;
  entered=true;
  measure();
  experience.dataset.mode='gathering';
  experience.dataset.motion='gathering';
  const run=++fallbackRun;
  const arrivals=[];
  for(const [i,card] of cards.entries()){
   const angle=i*360/cards.length;
   card.style.setProperty('--card-angle',angle+'deg');
   if(reduceMotion.matches||!card.animate)continue;
   const edge=i%4;
   const x=edge===0?-width:edge===1?width:0;
   const y=edge===2?-height:edge===3?height:0;
   arrivals.push(card.animate([
    {opacity:0,transform:`translate(-50%,-50%) translate3d(${x}px,${y}px,-90px) rotateY(${angle+55}deg)`},
    {opacity:1,transform:getComputedStyle(card).transform}
   ],{duration:1150,delay:i%8*65,easing:'cubic-bezier(.18,.66,.25,1)',fill:'backwards'}).finished);
  }
  Promise.allSettled(arrivals).then(()=>{
   if(run!==fallbackRun||!entered||expanded||ready)return;
   experience.dataset.mode='clustered';experience.dataset.motion='settled';updateToggle();
  });
 }
 function fallback(){
  renderer?.dispose();renderer=null;ready=false;cancelAnimationFrame(frame);frame=0;canvas.hidden=true;experience.dataset.renderer='fallback';if(inlineOffer){setUI(!experience.hidden);return;}if(!expanded){entered=false;enterFallback();}else{experience.dataset.motion='settled';revealCopy();}updateToggle();
 }
 // Local file previews cannot upload a file-origin image to a WebGL texture.
 function localAtlas(){
  return new Promise((resolve,reject)=>{
   const script=document.createElement('script');
   script.src=tour.dataset.tourLocalAtlas||'assets/young-tour/local-atlas.js';
   script.onload=()=>{resolve(script.atlasSource);script.remove();};
   script.onerror=()=>{script.remove();reject(new Error('Local photo atlas unavailable'));};
   document.head.append(script);
  });
 }
 async function prepare(){
  if(loading)return loading;
  loading=(async()=>{
   try{
    const image=new Image();image.decoding='async';image.src=!tour.dataset.tourAtlas||location.protocol==='file:'?await localAtlas():tour.dataset.tourAtlas;await image.decode();atlasImage=image;
    renderer=createRenderer(canvas,image,metricsEnabled);if(!renderer){fallback();return;}
    ready=true;canvas.hidden=false;experience.dataset.renderer='webgl';measure();if(visible)enter();
   }catch(error){fallback();}
  })();return loading;
 }
 function schedule(){if(!frame&&ready&&introDone&&entered&&visible&&!document.hidden&&!photoDialog.open)frame=requestAnimationFrame(tick);}
 function enter(){
  if(!introDone||(inlineOffer&&experience.hidden))return;
  if(!ready){if(!inlineOffer&&experience.dataset.renderer==='fallback')enterFallback();return;}
  if(!entered){const requestedOpen=expanded;entered=true;entryAge=0;setUI(inlineOffer);measure();experience.dataset.motion='gathering';
   for(let i=0;i<count;i++){
    const p=poses[i],edge=i%4,offset=(i%7-3)*height*.18;p.p.set([edge===0?-width*.85:edge===1?width*.85:offset,edge===2?height*.9:edge===3?-height*.9:offset,-width*.45]);
    M.quat((i%3-1)*.7,(i%5-2)*.65,(i%7-3)*.25,p.q);p.w=(isMobile() ? 148 : 268)*600/848*.78;p.h=(isMobile() ? 148 : 268)*.78;p.alpha=0;p.last.set(p.p);p.bend=.85;from[i]=M.snapshot(p);
   }
   if(requestedOpen&&!inlineOffer){unfold(true);return;}
  }
  if(reduceMotion.matches){entryAge=10;drawStatic();}else schedule();
 }
 function drawStatic(){
  if(!ready||!entered)return;renderBounds(expanded);for(let i=0;i<count;i++){(expanded?wallPose:ringPose)(i,clock,poses[i]);poses[i].bend=expanded ? .12 : .55;poses[i].flutter=0;poses[i].last.set(poses[i].p);}
  clip=expanded?galleryWidth:width;experience.dataset.mode=expanded?'expanded':'clustered';experience.dataset.motion='settled';renderer.draw(poses,width,height,focal,clip,focus);updateToggle();revealCopy();
 }
 function updatePaper(p,dt,travel){
  const vx=(p.p[0]-p.last[0])/dt,vy=(p.p[1]-p.last[1])/dt,vz=(p.p[2]-p.last[2])/dt,speed=Math.hypot(vx,vy,vz);
  M.rotate(p.q,0,0,1,normal);M.rotate(p.q,1,0,0,right);M.rotate(p.q,0,1,0,up);
  const normalSpeed=vx*normal[0]+vy*normal[1]+vz*normal[2],alongX=vx*right[0]+vy*right[1]+vz*right[2],alongY=vx*up[0]+vy*up[1]+vz*up[2];
  const axis=Math.atan2(alongY,alongX),delta=.5*Math.atan2(Math.sin(2*(axis-p.axis)),Math.cos(2*(axis-p.axis)));p.axis+=delta*(1-Math.exp(-dt*5));
  const target=(expanded ? .06 : .18)+Math.tanh(-normalSpeed/(p.h*4))*1.05+Math.sin(Math.PI*travel)*.72;
  M.spring(p.bend,p.bendV,target,dt,p);p.bend=M.clamp(p.bend,-1.35,1.35);p.flutter=M.mix(p.flutter,Math.min(p.h*.025,speed*.0018),1-Math.exp(-dt*8));p.phase+=dt*(4+Math.min(12,speed*.008));p.last.set(p.p);
 }
 function tick(stamp){
  frame=0;if(!ready||!visible||document.hidden||photoDialog.open){lastStamp=0;return;}
  const start=performance.now(),elapsed=lastStamp?(stamp-lastStamp)/1000:1/60,dt=Math.min(.25,Math.max(.001,elapsed));lastStamp=stamp;
  const moving=focus<0;if(moving){clock+=dt;entryAge+=dt;if(transition)transition.age+=dt;}
  let done=false;
  for(let i=0;i<count;i++){
   const p=poses[i],target=targets[i];(expanded?wallPose:ringPose)(i,clock,target);let travel=1;
   if(transition){
    const delay=i<photoCount?(i%6)*.028:0,t=M.clamp((transition.age-delay)/1.82),s=M.smooth(t),a=transition.from[i];travel=t;
    for(let k=0;k<3;k++){const lift=k===2?Math.sin(i*.9)*70+100:0,c1=a.p[k]+(k===0?(i%2?1:-1)*width*.07:0)+lift,c2=target.p[k]+(k===1?height*.12:0)+lift*.55;p.p[k]=M.bezier(a.p[k],c1,c2,target.p[k],s);}
    M.slerp(a.q,target.q,s,p.q);p.w=M.mix(a.w,target.w,s);p.h=M.mix(a.h,target.h,s);p.alpha=M.mix(a.alpha,target.alpha,s);
   }else if(entryAge<2.95){
    const t=M.clamp((entryAge-(i%photoCount)*.018)/2.35),s=M.smooth(t),a=from[i];travel=t;
    for(let k=0;k<3;k++)p.p[k]=M.bezier(a.p[k],a.p[k]+(k===2?width*.35:0),target.p[k]+(k===1?height*.08:0),target.p[k],s);
    M.slerp(a.q,target.q,s,p.q);p.w=M.mix(a.w,target.w,s);p.h=M.mix(a.h,target.h,s);p.alpha=target.alpha*M.smooth(t*3);
   }else{p.p.set(target.p);p.q.set(target.q);p.w=target.w;p.h=target.h;p.alpha=target.alpha;}
   if(moving)updatePaper(p,dt,travel);
   if(focus>=0&&i%photoCount===focus&&i<photoCount){p.p.set([(galleryWidth-width)/2,0,100]);p.q.set([0,0,0,1]);p.h=height*.68;p.w=p.h*600/848;p.bend=.16;p.alpha=1;}
  }
  if(transition){const t=M.smooth(transition.age/2.05);clip=M.mix(transition.clip,expanded?galleryWidth:width,t);if(transition.age>=2.05){transition=null;done=true;}}
  else clip=expanded?galleryWidth:width;
  if(done)renderBounds(expanded);
  if(done||entryAge>=2.95&&experience.dataset.motion==='gathering'){experience.dataset.mode=expanded?'expanded':'clustered';experience.dataset.motion='settled';updateToggle();}
  const drawn=renderer.draw(poses,width,height,focal,clip,focus);
  if(done)revealCopy();
  if(metricsEnabled){
   cpuTimes.push(performance.now()-start);if(elapsed<.25)metricsFrames.push(elapsed*1000);metricsClock+=dt;
   if(metricsClock>=1){const sorted=metricsFrames.slice().sort((a,b)=>a-b);canvas.dataset.metrics=JSON.stringify({samples:sorted.length,meanMs:+(sorted.reduce((a,b)=>a+b,0)/sorted.length).toFixed(2),p95Ms:+sorted[Math.floor(sorted.length*.95)].toFixed(2),cpuMs:+(cpuTimes.reduce((a,b)=>a+b,0)/cpuTimes.length).toFixed(2),drawCalls:1,instances:drawn,dpr,domStrips:0,gpuMs:renderer.details?.gpuMs??null,textureWidth:400,renderWidth:renderer.details?.renderWidth??width,triangles:drawn*480});metricsClock=0;metricsFrames=[];cpuTimes=[];}
  }
  if(!reduceMotion.matches&&focus<0)schedule();
 }
 function unfold(open){
  if(!ready){
   const origins=open&&!reduceMotion.matches?cards.map(card=>card.getBoundingClientRect()):[];
   experience.dataset.motion='unfolding';
   setUI(open);experience.dataset.mode=open?'expanded':'clustered';
   const targets=origins.length?cards.map(card=>card.getBoundingClientRect()):[];
   const moves=[];
   targets.forEach((box,i)=>{
    if(!box.width||!box.height)return;
    const a=origins[i],dx=a.left-box.left,dy=a.top-box.top;
    const movement=cards[i].animate?.([{transformOrigin:'0 0',transform:`translate(${dx}px,${dy}px) scale(${a.width/box.width},${a.height/box.height})`},{transform:'none'}],{duration:870,easing:'cubic-bezier(.2,.7,.2,1)'});
    if(movement)moves.push(movement.finished);
   });
   const run=++fallbackRun;
   Promise.allSettled(moves).then(()=>{
    if(run!==fallbackRun||ready)return;
    experience.dataset.motion='settled';revealCopy();
   });
   revealCopy();return;
  }
  const saved=poses.map(M.snapshot),oldHeight=height,oldClip=clip;setUI(open);measure(true);const dy=(height-oldHeight)/2;for(let i=0;i<count;i++){saved[i].p[1]+=dy;poses[i].last[1]+=dy;}
  transition={from:saved,age:0,clip:oldClip};experience.dataset.motion='unfolding';
  revealCopy();
  if(reduceMotion.matches){transition=null;drawStatic();}else schedule();
 }
 function hitTest(x,y){
  let selected=-1,near=-Infinity;const pnt=new Float32Array(3);
  for(let i=0;i<count;i++){
   const p=poses[i];if(p.alpha<.4)continue;const polygon=[];
   for(let k=0;k<=8;k++){M.surface(p,-.5+k/8,.5,pnt);const s=focal/(focal-pnt[2]);polygon.push([width/2+pnt[0]*s,height/2-pnt[1]*s]);}
   for(let k=0;k<=8;k++){M.surface(p,.5-k/8,-.5,pnt);const s=focal/(focal-pnt[2]);polygon.push([width/2+pnt[0]*s,height/2-pnt[1]*s]);}
   let inside=false;for(let a=0,b=polygon.length-1;a<polygon.length;b=a++){const u=polygon[a],v=polygon[b];if((u[1]>y)!==(v[1]>y)&&x<(v[0]-u[0])*(y-u[1])/(v[1]-u[1])+u[0])inside=!inside;}
   if(inside&&p.p[2]>near){near=p.p[2];selected=i%photoCount;}
  }return selected;
 }
 toggle.addEventListener('click',()=>{
  if(!inlineOffer){if(!toggle.hidden&&!expanded)unfold(true);return;}
  if(!experience.hidden)return;
  experience.hidden=false;
  toggle.hidden=true;
  setUI(true);
  startIntro();
  prepare();
  if(ready&&visible)enter();
  stage.scrollIntoView({block:'start',behavior:reduceMotion.matches?'instant':'smooth'});
 });
 stage.addEventListener('pointerdown',e=>{pointer={x:e.clientX,y:e.clientY,moved:false};},{passive:true});
 stage.addEventListener('pointermove',e=>{if(pointer&&Math.hypot(e.clientX-pointer.x,e.clientY-pointer.y)>9)pointer.moved=true;},{passive:true});
 stage.addEventListener('pointercancel',()=>{pointer=null;},{passive:true});
 stage.addEventListener('click',e=>{
  if(!ready||!expanded||!pointer||pointer.moved||e.target.closest('[data-tour-photo]'))return;const box=experience.getBoundingClientRect(),index=hitTest(e.clientX-box.left,e.clientY-box.top);pointer=null;if(index>=0)cards[index].click();
 });
 stage.addEventListener('focusin',e=>{const i=cards.indexOf(e.target);if(i>=0&&e.target.matches(':focus-visible')){cancelAnimationFrame(frame);frame=0;lastStamp=0;focus=i;tick(performance.now());}});
 stage.addEventListener('focusout',()=>{focus=-1;poses.forEach(p=>p.last.set(p.p));lastStamp=0;schedule();});
 photoDialog.addEventListener('close',()=>{lastStamp=0;schedule();});
 function visibility(on){visible=on;experience.dataset.visible=String(on);if(on){startIntro();prepare();if(width!==experience.clientWidth)measure();enter();}else{cancelAnimationFrame(frame);frame=0;lastStamp=0;}}
 if('IntersectionObserver' in window){
  if(!inlineOffer){const preload=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting)){preload.disconnect();prepare();}},{rootMargin:'700px'});preload.observe(tour);}
  const observer=new IntersectionObserver(entries=>visibility(entries.some(e=>e.isIntersecting)),{threshold:.02});observer.observe(stage);
  if(!inlineOffer){
 const introObserver=new IntersectionObserver(entries=>{if(entries.some(e=>e.isIntersecting))startIntro();},{threshold:.25,rootMargin:'0px 0px -110px 0px'});introObserver.observe(tour.querySelector('.young-tour-transition'));
  const copyObserver=new IntersectionObserver(entries=>{copyVisible=entries.some(e=>e.isIntersecting);if(copyVisible)revealCopy();},{threshold:0});copyObserver.observe(copy);
 }
 }else{visible=true;if(!inlineOffer){startIntro();copyVisible=true;prepare();}}
 if(!inlineOffer&&'MutationObserver' in window){
  const screens=[document.querySelector('#page-young'),document.querySelector('#young-gatherings')].filter(Boolean);
  const navigationObserver=new MutationObserver(()=>{if(screens.some(screen=>screen.hidden))resetTour();});screens.forEach(screen=>navigationObserver.observe(screen,{attributes:true,attributeFilter:['hidden']}));
 }
 window.addEventListener('resize',()=>{
  if(experience.clientWidth===width)return;cancelAnimationFrame(resizeFrame);resizeFrame=requestAnimationFrame(()=>{measure();poses.forEach(p=>p.last.set(p.p));if(reduceMotion.matches)drawStatic();else schedule();});
 },{passive:true});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(frame);frame=0;lastStamp=0;}else schedule();});
 reduceMotion.addEventListener('change',()=>{cancelAnimationFrame(frame);frame=0;lastStamp=0;transition=null;if(reduceMotion.matches){if(introStarted&&!introDone)completeIntro(introRun);copyRun++;cancelTextAnimations(copyAnimations);if(expanded)experience.dataset.copy='shown';drawStatic();}else schedule();});
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fallback();});
 canvas.addEventListener('webglcontextrestored',()=>{try{renderer=createRenderer(canvas,atlasImage,metricsEnabled);if(renderer){ready=true;canvas.hidden=false;experience.dataset.renderer='webgl';measure();drawStatic();schedule();}}catch{fallback();}});
});

// Keep the spread in place while a flexible sheet bends across its spine.
const youngBook=document.querySelector('[data-young-book]');
const youngBookDeck=youngBook.querySelector('.young-book-deck');
const youngSlides=[...youngBookDeck.querySelectorAll('[data-young-spread]')];
const youngSteps=[...document.querySelectorAll('[data-young-step]')];
const youngBookPosition=document.querySelector('[data-young-position]');
const youngBookMotion=document.createElement('div');
youngBookMotion.className='young-book-motion';
youngBookMotion.inert=true;
youngBookMotion.hidden=true;
youngBookDeck.append(youngBookMotion);
const youngDecodedSpreads=new Map();
let youngPosition=0,youngBookWidth=0,youngBookHeight=0,youngBookFrame=0;
let youngTurn=null,youngPointer=null,youngBookSuppressClickUntil=0;
function prepareYoungSpread(index){
 if(!youngDecodedSpreads.has(index)){
  const state={ready:false};
  state.loaded=Promise.allSettled([...youngSlides[index].querySelectorAll('img')].map(image=>{
   image.loading='eager';
   return image.decode();
  })).then(()=>{state.ready=true;});
  youngDecodedSpreads.set(index,state);
 }
 return youngDecodedSpreads.get(index);
}
function fitYoungBookText(){
 youngSlides.forEach(spread=>{
  const page=spread.querySelector('.young-book-text'),copy=page.querySelector('.young-book-copy');
  const padding=getComputedStyle(page);
  const available=page.clientHeight-parseFloat(padding.paddingTop)-parseFloat(padding.paddingBottom);
  copy.style.setProperty('--young-book-copy-scale','1');
  if(copy.scrollHeight<=available)return;
  let low=.55,high=1;
  for(let i=0;i<9;i++){
   const scale=(low+high)/2;
   copy.style.setProperty('--young-book-copy-scale',String(scale));
   if(copy.scrollHeight<=available)low=scale;else high=scale;
  }
  copy.style.setProperty('--young-book-copy-scale',String(low));
 });
}
function showYoungSpread(index){
 cancelAnimationFrame(youngBookFrame);
 youngTurn=null;
 youngPosition=index;
 youngBook.dataset.position=String(index);
 delete youngBook.dataset.turnDirection;
 youngBook.classList.remove('is-turning','is-dragging');
 youngBook.setAttribute('aria-busy','false');
 youngBookDeck.style.removeProperty('--young-incoming-ink');
 youngSlides.forEach((spread,i)=>{
  spread.classList.toggle('is-current',i===index);
  spread.classList.remove('is-turn-target');
  spread.inert=i!==index;
  if(Math.abs(i-index)<=1&&youngBookWidth)prepareYoungSpread(i);
 });
 youngBookMotion.replaceChildren();
 youngBookMotion.hidden=true;
 youngBookPosition.textContent=(index+1)+' / '+youngSlides.length;
 youngSteps.forEach(button=>button.disabled=Number(button.dataset.youngStep)<0?index===0:index===youngSlides.length-1);
}
function updateYoungGallery(){
 const width=youngBookDeck.getBoundingClientRect().width,height=youngBookDeck.clientHeight;
 if(!width||!height){
  if(youngTurn){
   youngPointer=null;
   showYoungSpread(youngTurn.committed?youngTurn.to:youngPosition);
  }
  return;
 }
 if(width===youngBookWidth&&height===youngBookHeight)return;
 const index=youngTurn?.committed?youngTurn.to:youngPosition;
 youngBookWidth=width;
 youngBookHeight=height;
 youngPointer=null;
 showYoungSpread(index);
 fitYoungBookText();
}
function cloneYoungBookPage(page){
 const clone=page.cloneNode(true);
 clone.querySelectorAll('img').forEach(image=>image.loading='eager');
 return clone;
}
function makeYoungPaperFace(page,offset,back=false){
 const face=document.createElement('div');
 face.className='young-book-paper-face'+(back?' is-back':'');
 face.style.setProperty('--young-paper-offset',-offset+'px');
 face.append(cloneYoungBookPage(page));
 return face;
}
function startYoungTurn(to){
 const from=youngPosition,forward=to>from;
 const turn={to,forward,assets:prepareYoungSpread(to),progress:0,committed:false,pieces:[]};
 youngTurn=turn;
 if(reduceMotion.matches)return turn;
 const fromPages=youngSlides[from].querySelectorAll('.young-book-page');
 const toPages=youngSlides[to].querySelectorAll('.young-book-page');
 const stationary=document.createElement('div');
 stationary.className='young-book-stationary';
 stationary.append(cloneYoungBookPage(fromPages[forward?0:1]));
 const shadow=document.createElement('div');
 shadow.className='young-book-turn-shadow';
 turn.shadow=shadow;
 const count=youngBookWidth<500?8:12;
 const pageWidth=youngBookWidth/2,pieceWidth=pageWidth/count;
 turn.pieceWidth=pieceWidth;
 youngBookMotion.style.setProperty('--young-paper-width',pageWidth+'px');
 youngBookMotion.style.setProperty('--young-piece-width',pieceWidth+'px');
 const fragments=document.createDocumentFragment();
 fragments.append(stationary,shadow);
 for(let i=0;i<count;i++){
  const piece=document.createElement('div');
  piece.className='young-book-paper-piece';
  const frontOffset=pieceWidth*(forward?i:count-1-i);
  const backOffset=pieceWidth*(forward?count-1-i:i);
  piece.append(makeYoungPaperFace(fromPages[forward?1:0],frontOffset),makeYoungPaperFace(toPages[forward?0:1],backOffset,true));
  turn.pieces.push(piece);
  fragments.append(piece);
 }
 youngBookMotion.replaceChildren(fragments);
 youngBook.dataset.turnDirection=forward?'forward':'backward';
 paintYoungTurn(turn,0);
 youngBookMotion.hidden=false;
 youngSlides[to].classList.add('is-turn-target');
 youngBook.classList.add('is-turning');
 youngBook.setAttribute('aria-busy','true');
 return turn;
}
function paintYoungTurn(turn,progress){
 turn.progress=progress;
 if(!turn.pieces.length)return;
 const lift=Math.sin(Math.PI*progress);
 const direction=turn.forward?1:-1;
 let x=0,z=1;
 // Adjacent strips share an edge. The outer edge bends farther than the spine.
 turn.pieces.forEach((piece,i)=>{
  const across=(i+.5)/turn.pieces.length;
  const angle=Math.PI*progress+lift*(across-.36)*1.05;
  piece.style.transform=`translate3d(${x.toFixed(2)}px,0,${z.toFixed(2)}px) rotateY(${(-direction*angle).toFixed(5)}rad)`;
  piece.style.setProperty('--young-paper-shade',(lift*(.035+.15*Math.abs(across-.65))).toFixed(3));
  x+=direction*Math.cos(angle)*turn.pieceWidth;
  z+=Math.sin(angle)*turn.pieceWidth;
 });
 turn.shadow.style.opacity=(lift*.55).toFixed(3);
 const ink=turn.assets.ready?Math.max(0,Math.min(1,(progress-.46)/.20)):0;
 youngBookDeck.style.setProperty('--young-incoming-ink',ink.toFixed(3));
}
async function settleYoungTurn(turn,commit){
 turn.committed=commit;
 youngBook.classList.remove('is-dragging');
 // Hold the current frame until both destination photos can appear with the text.
 if(commit)await turn.assets.loaded;
 if(youngTurn!==turn)return;
 if(reduceMotion.matches){showYoungSpread(commit?turn.to:youngPosition);return;}
 const origin=turn.progress,target=commit?1:0;
 const duration=Math.max(210,Math.abs(target-origin)*(commit?900:620));
 const start=performance.now();
 function animate(now){
  if(youngTurn!==turn)return;
  const time=Math.min(1,(now-start)/duration);
  const eased=.5-Math.cos(Math.PI*time)/2;
  paintYoungTurn(turn,origin+(target-origin)*eased);
  if(time<1)youngBookFrame=requestAnimationFrame(animate);
  else showYoungSpread(commit?turn.to:youngPosition);
 }
 youngBookFrame=requestAnimationFrame(animate);
}
function moveYoungGallery(step){
 const target=youngPosition+step;
 if(youngTurn||target<0||target>=youngSlides.length||!youngBookWidth)return;
 settleYoungTurn(startYoungTurn(target),true);
}
youngSteps.forEach(button=>button.addEventListener('click',()=>moveYoungGallery(Number(button.dataset.youngStep))));
youngBook.addEventListener('keydown',event=>{
 if(event.key!=='ArrowLeft'&&event.key!=='ArrowRight')return;
 event.preventDefault();
 moveYoungGallery(event.key==='ArrowRight'?1:-1);
});
youngBookDeck.addEventListener('pointerdown',event=>{
 if(!event.isPrimary||event.button!==0||youngTurn)return;
 youngPointer={id:event.pointerId,x:event.clientX,y:event.clientY};
});
youngBookDeck.addEventListener('pointermove',event=>{
 const pointer=youngPointer;
 if(!pointer||event.pointerId!==pointer.id)return;
 const dx=event.clientX-pointer.x,dy=event.clientY-pointer.y;
 if(!pointer.turn){
  if(Math.abs(dy)>9&&Math.abs(dy)>Math.abs(dx)){youngPointer=null;return;}
  if(Math.abs(dx)<8||Math.abs(dx)<Math.abs(dy)*1.15)return;
  const target=youngPosition+(dx<0?1:-1);
  if(target<0||target>=youngSlides.length){youngPointer=null;return;}
  youngBookDeck.setPointerCapture(event.pointerId);
  pointer.turn=startYoungTurn(target);
  youngBook.classList.add('is-dragging');
 }
 const distance=dx*(pointer.turn.forward?-1:1);
 paintYoungTurn(pointer.turn,Math.max(0,Math.min(1,distance/(youngBookWidth*.7))));
});
function finishYoungBookPointer(event){
 const pointer=youngPointer;
 if(!pointer||event.pointerId!==pointer.id)return;
 youngPointer=null;
 if(!pointer.turn)return;
 youngBookSuppressClickUntil=performance.now()+320;
 const distance=(event.clientX-pointer.x)*(pointer.turn.forward?-1:1);
 const commit=event.type==='pointerup'&&distance>Math.min(65,youngBookWidth*.17);
 settleYoungTurn(pointer.turn,commit);
}
window.addEventListener('pointerup',finishYoungBookPointer);
window.addEventListener('pointercancel',finishYoungBookPointer);
youngBookDeck.addEventListener('lostpointercapture',event=>{
 if(event.target===youngBookDeck)finishYoungBookPointer(event);
});
let youngWheelDistance=0,youngWheelTime=0;
youngBookDeck.addEventListener('wheel',event=>{
 if(Math.abs(event.deltaX)<=Math.abs(event.deltaY))return;
 const now=performance.now();
 if(now-youngWheelTime>200)youngWheelDistance=0;
 youngWheelTime=now;
 if(youngTurn)return;
 youngWheelDistance+=event.deltaX;
 if(Math.abs(youngWheelDistance)>45){moveYoungGallery(Math.sign(youngWheelDistance));youngWheelDistance=0;}
},{passive:true});
youngBookDeck.addEventListener('dragstart',event=>event.preventDefault());
youngBookDeck.addEventListener('click',event=>{
 if(youngTurn||(event.detail&&performance.now()<youngBookSuppressClickUntil)){event.preventDefault();event.stopPropagation();}
},{capture:true});
if('ResizeObserver' in window)new ResizeObserver(updateYoungGallery).observe(youngBookDeck);
else window.addEventListener('resize',updateYoungGallery,{passive:true});
reduceMotion.addEventListener('change',()=>{
 if(youngTurn){
  youngPointer=null;
  showYoungSpread(youngTurn.committed?youngTurn.to:youngPosition);
 }
});
window.addEventListener('hashchange',updateYoungGallery);
showYoungSpread(0);

const reviewWall=document.querySelector('#young-feedback .review-wall');
const reviewPhotos=reviewWall.querySelector('.review-photos');
const reviewPhotoGrid=reviewPhotos.firstElementChild;
if('ResizeObserver' in window){
 new ResizeObserver(()=>{
  const wallHeight=reviewWall.clientHeight,gridHeight=reviewPhotoGrid.getBoundingClientRect().height;
  if(!wallHeight||!gridHeight)return;
  const gap=parseFloat(getComputedStyle(reviewPhotos).rowGap)||0;
  const copies=Math.ceil((wallHeight+gap)/(gridHeight+gap));
  while(reviewPhotos.childElementCount>copies)reviewPhotos.lastElementChild.remove();
  while(reviewPhotos.childElementCount<copies)reviewPhotos.append(reviewPhotoGrid.cloneNode(true));
 }).observe(reviewWall);
}

// The low-age opening appears on every visit; tapping the scene enters immediately.
const youngEntranceScene=document.querySelector('#page-young');
const youngEntranceHero=youngEntranceScene.querySelector('[data-young-entrance]');
const youngEntranceCopy=[...youngEntranceHero.querySelectorAll('[data-young-copy]')];
const youngEntranceTrigger=youngEntranceHero.querySelector('[data-young-enter]');
const youngEntranceNavigation=youngEntranceScene.querySelector('.young-index');
const youngEntranceSections=[...youngEntranceScene.querySelectorAll('.young-section')];
let youngIntroActive=false,youngEntranceAnimations=[],youngEntranceInert=[],youngOpeningRun=0;
function stopYoungEntranceAnimations(){youngOpeningRun++;youngEntranceAnimations.forEach(animation=>animation.cancel());youngEntranceAnimations=[];document.body.classList.remove('young-opening-transition');}
function sizeYoungOpening(){
 if(!youngIntroActive)return;
 const top=Math.max(0,youngEntranceHero.getBoundingClientRect().top);
 const bottom=window.matchMedia('(max-width:699px)').matches?document.querySelector('.main-nav').getBoundingClientRect().height:0;
 youngEntranceHero.style.setProperty('--young-intro-height',Math.max(1,window.innerHeight-top-bottom)+'px');
}
function releaseYoungSections(){
 youngEntranceInert.forEach(([section,wasInert])=>section.inert=wasInert);youngEntranceInert=[];
}
function settleYoungOpening(){
 if(!youngIntroActive)return;
 const triggerFocused=document.activeElement===youngEntranceTrigger;
 const animate=!reduceMotion.matches&&typeof youngEntranceHero.animate==='function';
 // Read the live positions before cancelling a partly played opening animation.
 const startHeight=animate?youngEntranceHero.getBoundingClientRect().height:0;
 const startCopy=animate?youngEntranceCopy.map(element=>({box:element.getBoundingClientRect(),opacity:getComputedStyle(element).opacity})):[];
 stopYoungEntranceAnimations();youngIntroActive=false;
 if(animate)document.body.classList.add('young-opening-transition');
 youngEntranceHero.dataset.youngPhase='settled';youngEntranceTrigger.hidden=true;
 document.body.classList.remove('young-intro');
 youngEntranceHero.scrollTop=0;window.scrollTo({top:0,behavior:'instant'});
 if(triggerFocused)youngEntranceHero.querySelector('h1').focus({preventScroll:true});
 if(!animate){releaseYoungSections();return;}
 const endHeight=youngEntranceHero.getBoundingClientRect().height;
 const endCopy=youngEntranceCopy.map(element=>element.getBoundingClientRect());
 const options={duration:920,easing:'cubic-bezier(.22,1,.36,1)',fill:'both'};
 const contraction=youngEntranceHero.animate([{height:startHeight+'px'},{height:endHeight+'px'}],options);
 youngEntranceAnimations.push(contraction);
 youngEntranceCopy.forEach((element,index)=>{
  const before=startCopy[index],after=endCopy[index];
  const transform=`translate(${before.box.left-after.left}px,${before.box.top-after.top}px) scale(${before.box.width/Math.max(1,after.width)},${before.box.height/Math.max(1,after.height)})`;
  youngEntranceAnimations.push(element.animate([{transform,opacity:before.opacity},{transform:'none',opacity:1}],options));
 });
 [youngEntranceNavigation,youngEntranceSections.find(section=>!section.hidden)].filter(Boolean).forEach(element=>{
  youngEntranceAnimations.push(element.animate([{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'translateY(0)'}],{duration:700,delay:160,easing:options.easing,fill:'both'}));
 });
 const run=youngOpeningRun;
 contraction.finished.then(()=>{if(run!==youngOpeningRun)return;stopYoungEntranceAnimations();releaseYoungSections();}).catch(()=>{});
}
function enterYoungOpening(){
 stopYoungEntranceAnimations();releaseYoungSections();youngIntroActive=false;
 youngEntranceHero.dataset.youngPhase='settled';youngEntranceTrigger.hidden=true;
 document.body.classList.remove('young-intro');
 if(youngEntranceScene.hidden)return;
 window.scrollTo({top:0,behavior:'instant'});youngEntranceHero.scrollTop=0;
 selectYoungPanel(0,{scroll:false});
 youngIntroActive=true;youngEntranceHero.dataset.youngPhase='intro';
 document.body.classList.add('young-intro');
 youngEntranceTrigger.classList.add('is-waiting');youngEntranceTrigger.hidden=false;sizeYoungOpening();
 youngEntranceInert=[youngEntranceNavigation,...youngEntranceSections].filter(Boolean).map(section=>[section,section.inert]);
 youngEntranceInert.forEach(([section])=>section.inert=true);
 if(!reduceMotion.matches)youngEntranceCopy.forEach((element,index)=>{
  if(!element.animate)return;
  youngEntranceAnimations.push(element.animate([{opacity:0,transform:'translateY(20px)'},{opacity:1,transform:'translateY(0)'}],{duration:760,delay:200+index*240,easing:'cubic-bezier(.2,.75,.2,1)',fill:'backwards'}));
 });
 const run=youngOpeningRun;
 if(youngEntranceAnimations.length){
  Promise.all(youngEntranceAnimations.map(animation=>animation.finished)).then(()=>{
   if(run===youngOpeningRun&&youngIntroActive)youngEntranceTrigger.classList.remove('is-waiting');
  }).catch(()=>{});
 }else youngEntranceTrigger.classList.remove('is-waiting');
 youngEntranceHero.querySelector('h1').focus({preventScroll:true});
}
youngEntranceHero.addEventListener('click',()=>{if(youngIntroActive)settleYoungOpening();});
window.addEventListener('hashchange',enterYoungOpening);
document.querySelector('[data-route="young"]').addEventListener('click',()=>{if(location.hash==='#young')enterYoungOpening();});
window.addEventListener('pageshow',event=>{if(!youngEntranceScene.hidden){if(event.persisted)enterYoungOpening();else sizeYoungOpening();}});
window.addEventListener('resize',sizeYoungOpening,{passive:true});
document.addEventListener('keydown',event=>{if(youngIntroActive&&event.key==='Escape'){event.preventDefault();settleYoungOpening();}});
reduceMotion.addEventListener('change',()=>{
 if(!reduceMotion.matches)return;
 stopYoungEntranceAnimations();
 if(youngIntroActive)youngEntranceTrigger.classList.remove('is-waiting');
 else releaseYoungSections();
 youngEntranceScene.classList.remove('young-motion-ready');
 youngEntranceScene.querySelectorAll('[data-young-reveal]').forEach(element=>element.classList.add('is-revealed'));
});
if('IntersectionObserver' in window&&!reduceMotion.matches){
 youngEntranceScene.classList.add('young-motion-ready');
 const youngRightsObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{
  if(entry.isIntersecting){entry.target.classList.add('is-revealed');youngRightsObserver.unobserve(entry.target);}
 }),{threshold:.12});
 youngEntranceScene.querySelectorAll('[data-young-reveal]').forEach(element=>youngRightsObserver.observe(element));
}else{youngEntranceScene.querySelectorAll('[data-young-reveal]').forEach(element=>element.classList.add('is-revealed'));}
enterYoungOpening();

// The programme galleries scroll continuously, while the pathways retain the original timing.
document.querySelectorAll('.academy-programme').forEach(programme=>{
 const carousel=programme.querySelector('[data-campus-carousel]');
 const items=JSON.parse(carousel.dataset.items);
 const track=carousel.querySelector('.campus-track');
 const slides=[...track.children];
 const caption=carousel.querySelector('.carousel-caption');
 let position=1,index=-1,visible=false;
 let slideFrame=0,previousTime=0,manualMove=null,firstVisible=-1,lastVisible=-1;
 const count=items.length;
 const wrap=i=>((i%count)+count)%count;

 function renderSlide(nextPosition){
  position=1+wrap(nextPosition-1);
  track.style.transform='translate3d('+(-100*position)+'%,0,0)';
  const first=Math.floor(position),last=Math.ceil(position);
  if(first!==firstVisible||last!==lastVisible){
   firstVisible=first;lastVisible=last;
   slides.forEach((slide,i)=>{
    const onscreen=i>=first&&i<=last;
    slide.inert=!onscreen;
    if(onscreen)slide.removeAttribute('aria-hidden');
    else slide.setAttribute('aria-hidden','true');
    if(i<first-1||i>last+1)return;
    loadCarouselImage(i);
   });
   // Decode the matching originals before the loop crosses either duplicate.
   if(first===count)loadCarouselImage(1);
   if(first===1)loadCarouselImage(count);
  }
  const next=wrap(Math.round(position)-1);
  if(next===index)return;
  index=next;
  carousel.dataset.currentSlide=String(index+1).padStart(2,'0');
  caption.querySelector('b').textContent=carousel.dataset.currentSlide+' / '+String(count).padStart(2,'0');
  caption.querySelector('span').textContent=items[index].label;
 }
 function loadCarouselImage(i){
  const img=slides[i].querySelector('img');
  if(img.hasAttribute('src'))return;
  img.loading='eager';
  img.src='assets/pathways/academy/'+items[wrap(i-1)].key+'-thumb.webp';
 }
 function scheduleCarousel(){
  if(!slideFrame&&visible&&!programme.hidden&&!document.hidden&&!photoDialog.open&&(manualMove||!reduceMotion.matches)){
   slideFrame=requestAnimationFrame(advanceCarousel);
  }
 }
 function stopCarousel(){
  cancelAnimationFrame(slideFrame);
  slideFrame=0;
  previousTime=0;
 }
 function advanceCarousel(now){
  slideFrame=0;
  if(!visible||programme.hidden||document.hidden||photoDialog.open){previousTime=0;return;}
  const dt=previousTime?Math.min(now-previousTime,50):0;
  previousTime=now;
  if(manualMove){
   manualMove.elapsed+=dt;
   const t=Math.min(1,manualMove.elapsed/850);
   const eased=1-Math.pow(1-t,3);
   renderSlide(manualMove.from+(manualMove.to-manualMove.from)*eased);
   if(t===1)manualMove=null;
  }else if(!reduceMotion.matches){
   renderSlide(position+dt/5200);
  }
  scheduleCarousel();
 }
 function goToSlide(target){
  if(reduceMotion.matches){manualMove=null;renderSlide(target);return;}
  manualMove={from:position,to:target,elapsed:0};
  scheduleCarousel();
 }
 function move(direction){
  const basis=manualMove?manualMove.to:Math.round(position);
  goToSlide(position+wrap(basis+direction-position+count/2)-count/2);
 }
 carousel.addEventListener('keydown',event=>{
  if(event.key!=='ArrowLeft'&&event.key!=='ArrowRight')return;
  event.preventDefault();
  move(event.key==='ArrowRight'?1:-1);
 });
 let touch=null,swipeAt=0;
 track.addEventListener('touchstart',event=>{
  const point=event.touches[0];
  touch=[point.clientX,point.clientY];
 },{passive:true});
 track.addEventListener('touchend',event=>{
  if(!touch)return;
  const point=event.changedTouches[0],dx=point.clientX-touch[0],dy=point.clientY-touch[1];
  touch=null;
  if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.3){
   swipeAt=performance.now();
   move(dx<0?1:-1);
  }
 },{passive:true});
 track.addEventListener('touchcancel',()=>{touch=null;},{passive:true});
 track.addEventListener('click',event=>{
  if(swipeAt&&performance.now()-swipeAt<400){event.preventDefault();event.stopPropagation();}
 },true);
 document.addEventListener('visibilitychange',()=>{stopCarousel();scheduleCarousel();});
 photoDialog.addEventListener('close',scheduleCarousel);
 reduceMotion.addEventListener('change',()=>{
  if(reduceMotion.matches){manualMove=null;stopCarousel();renderSlide(Math.round(position));}
  scheduleCarousel();
 });
 renderSlide(1);
 const carouselObserver=new IntersectionObserver(([entry])=>{
  visible=entry.isIntersecting;
  if(visible)scheduleCarousel();else stopCarousel();
 },{threshold:.15});
 carouselObserver.observe(carousel);

 const map=programme.querySelector('.curve-map');
 const view=map.closest('.path-view');
 const nodes=[...map.querySelectorAll('[data-curve-step]')];
 const line=map.querySelector('.curve-progress');
 const marker=map.querySelector('.curve-marker');
 const total=line.getTotalLength();
 const stops=[0];
 map.querySelectorAll('[data-curve-guide]').forEach(guide=>stops.push(stops.at(-1)+guide.getTotalLength()));
 const last=nodes.length-1,ratio=total/stops[last];
 stops.forEach((distance,i)=>{stops[i]=distance*ratio;});
 const detail=view.querySelector('.curve-detail');
 let step=0,elapsed=0,lastTime=null,frame=0,mapVisible=false;

 function showStep(i){
  step=i;
  const number=String(i+1).padStart(2,'0');
  map.dataset.currentStep=number;
  nodes.forEach((node,j)=>{
   node.classList.toggle('active',j===i);
   node.classList.toggle('reached',j<=i);
   node.setAttribute('aria-pressed',String(j===i));
  });
  detail.querySelector('.curve-counter').textContent=number;
  detail.querySelector('h3').textContent=nodes[i].querySelector('strong').textContent;
  detail.querySelector('p').textContent=nodes[i].dataset.detail;
 }
 function draw(progress){
  const distance=step===last?total:stops[step]+(stops[step+1]-stops[step])*progress;
  line.style.visibility=distance>.01?'visible':'hidden';
  line.style.strokeDasharray=distance+' '+(total+1);
  const point=line.getPointAtLength(distance);
  marker.setAttribute('cx',point.x);
  marker.setAttribute('cy',point.y);
 }
 function scheduleMap(){
  if(!frame&&mapVisible&&!view.hidden&&!programme.hidden&&!reduceMotion.matches&&!document.hidden){
   frame=requestAnimationFrame(tick);
  }
 }
 function tick(time){
  frame=0;
  if(lastTime!==null)elapsed+=Math.min(time-lastTime,100);
  lastTime=time;
  if(elapsed>=(step===last?2400:3500)){showStep((step+1)%nodes.length);elapsed=0;}
  draw(step===last?1:Math.max(0,Math.min(1,(elapsed-900)/2600)));
  scheduleMap();
 }
 function stopMap(){cancelAnimationFrame(frame);frame=0;lastTime=null;}
 function startStep(i){stopMap();elapsed=0;showStep(i);draw(0);scheduleMap();}
 nodes.forEach((node,i)=>node.addEventListener('click',()=>startStep(i)));
 startStep(0);
 const pathObserver=new IntersectionObserver(([entry])=>{
  mapVisible=entry.isIntersecting;
  if(mapVisible)scheduleMap();else stopMap();
 },{threshold:.12});
 pathObserver.observe(map);
 document.addEventListener('visibilitychange',()=>{stopMap();scheduleMap();});
 reduceMotion.addEventListener('change',()=>{stopMap();scheduleMap();});

 const comparison=programme.querySelector('.path-comparison,.my-comparison');
 const comparisonClass=comparison.classList.contains('my-comparison')?'my-comparison-running':'comparison-running';
 function replay(){
  comparison.classList.remove(comparisonClass);
  void comparison.offsetWidth;
  comparison.classList.add(comparisonClass);
 }
 comparison.querySelector('[data-replay-comparison],[data-replay-my]').addEventListener('click',replay);
 const comparisonObserver=new IntersectionObserver(([entry],observer)=>{
  if(entry.isIntersecting){replay();observer.disconnect();}
 },{threshold:.25});
 comparisonObserver.observe(comparison);

 const tabs=[...programme.querySelectorAll('[data-path-tab]')];
 function selectTab(button){
  tabs.forEach(tab=>{
   const active=tab===button;
   tab.setAttribute('aria-selected',String(active));
   tab.tabIndex=active?0:-1;
   document.getElementById(tab.getAttribute('aria-controls')).hidden=!active;
  });
  if(button.dataset.pathTab==='steps')startStep(0);
  else {stopMap();replay();}
 }
 tabs.forEach((tab,i)=>{
  tab.addEventListener('click',()=>selectTab(tab));
  tab.addEventListener('keydown',event=>{
   if(!['ArrowLeft','ArrowRight','Home','End'].includes(event.key))return;
   event.preventDefault();
   const next=tabs[event.key==='Home'?0:event.key==='End'?tabs.length-1:1-i];
   selectTab(next);
   next.focus();
  });
 });

 // Keep the original headline frames and staggered page turns.
 const titleFrames=[
  [{opacity:0},{opacity:1}],
  [{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'translateY(0)'}],
  [{opacity:0,transform:'translateX(-10px)'},{opacity:1,transform:'translateX(0)'}],
  [{opacity:0,filter:'blur(3px)',transform:'translateY(5px)'},{opacity:1,filter:'blur(0)',transform:'translateY(0)'}]
 ];
 const turnFrames=[
  {opacity:0,transform:'perspective(1200px) rotateX(-18deg) translateY(15px)',transformOrigin:'50% 0%'},
  {opacity:1,transform:'perspective(1200px) rotateX(0deg) translateY(0)',transformOrigin:'50% 0%'}
 ];
 const revealTargets=new Map();
 revealTargets.set(programme.querySelector('.malaya-subtitle'),{frames:titleFrames[0],delay:70,duration:700});
 programme.querySelectorAll('.academy-section > h2,.comparison-head h2,.curve-heading h2,.my-compare-heading h2').forEach((heading,i)=>{
  revealTargets.set(heading,{frames:titleFrames[i%titleFrames.length],delay:60,duration:700});
 });
 programme.querySelectorAll('.academy-facts:not(.academy-partners) article').forEach((card,i)=>{
  revealTargets.set(card,{frames:turnFrames,delay:380+i*140,duration:850});
 });
 if(comparison.classList.contains('path-comparison')){
  revealTargets.set(comparison,{frames:turnFrames,delay:90,duration:850});
 }
 const revealObserver=new IntersectionObserver((entries,observer)=>{
  for(const entry of entries){
   if(!entry.isIntersecting)continue;
   const element=entry.target;
   observer.unobserve(element);
   if(reduceMotion.matches)continue;
   const {frames,delay,duration}=revealTargets.get(element);
   element.animate?.(frames,{duration,delay,easing:'cubic-bezier(.2,.65,.3,1)',fill:'backwards'});
  }
 },{threshold:.08});
 revealTargets.forEach((_,element)=>revealObserver.observe(element));
});
