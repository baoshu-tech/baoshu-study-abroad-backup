(() => {
 const page=document.querySelector('#page-stories');
 const gallery=page.querySelector('[data-voices]');
 const voices=JSON.parse(gallery.dataset.voices);
 const photo=gallery.querySelector('.voice-photo');
 const image=photo.querySelector('img');
 const story=gallery.querySelector('.voice-story');
 const quote=story.querySelector('blockquote');
 const heading=gallery.querySelector('h2');
 const strip=gallery.querySelector('.voice-thumbs');
 const thumbs=[...strip.querySelectorAll('button')];
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const phone=matchMedia('(max-width:760px)');
 let index=0,typingFrame=0,quoteObserver,photoAnimation,headingAnimation;
 let imageRequest=0;

 const wrap=i=>(i%voices.length+voices.length)%voices.length;
 const number=i=>String(i+1).padStart(2,'0');
 const asset=(item,suffix='')=>'assets/academy-feedback/'+item.key+suffix+'.webp?v=2';
 const caption=item=>(item.kind||'家长反馈')+' · '+item.label;
 gallery.querySelector('.voice-total').textContent=String(voices.length).padStart(2,'0');

 function stopTyping(){
  cancelAnimationFrame(typingFrame);
  quoteObserver?.disconnect();
 }
 function typeQuote(text){
  stopTyping();
  if(reduced.matches){
   quote.textContent=text;
   quote.dataset.typing='complete';
   return;
  }
  const accessible=document.createElement('span');
  accessible.className='voice-accessible';
  accessible.textContent=text;
  const visual=document.createElement('span');
  visual.className='voice-visual';
  visual.setAttribute('aria-hidden','true');
  const chars=Array.from(text,char=>{
   const span=document.createElement('span');
   span.className='voice-char';
   span.textContent=char;
   return span;
  });
  visual.append(...chars);
  quote.replaceChildren(accessible,visual);
  quote.dataset.typing='pending';
  const interval=Math.min(48,5200/chars.length);
  function start(){
   quoteObserver?.disconnect();
   quote.dataset.typing='running';
   let elapsed=0,previous,count=0;
   function tick(now){
    if(previous!==undefined)elapsed+=Math.min(now-previous,100);
    previous=now;
    const next=Math.min(chars.length,Math.floor(elapsed/interval)+1);
    if(next>count){
     chars[count-1]?.classList.remove('typing-current');
     for(;count<next;count++)chars[count].classList.add('typed');
     if(count<chars.length)chars[count-1].classList.add('typing-current');
    }
    if(count<chars.length)typingFrame=requestAnimationFrame(tick);
    else quote.dataset.typing='complete';
   }
   typingFrame=requestAnimationFrame(tick);
  }
  if('IntersectionObserver' in window){
   quoteObserver=new IntersectionObserver(entries=>{
    if(entries.some(entry=>entry.isIntersecting))start();
   },{threshold:.2});
   quoteObserver.observe(quote);
  }else start();
 }
 function sharpen(target,src,isCurrent){
  const ready=new Image();
  ready.src=src;
  ready.decode().then(()=>{if(isCurrent())target.src=src;}).catch(()=>{});
 }
 function loadPreview(item){
  const request=++imageRequest;
  image.src=asset(item,'-thumb');
  image.width=item.width;
  image.height=item.height;
  sharpen(image,asset(item,phone.matches?'-mobile':''),()=>request===imageRequest);
 }
 function showVoice(i){
  index=wrap(i);
  const item=voices[index];
  gallery.dataset.currentVoice=number(index);
  story.querySelector('.voice-topic').textContent=item.label;
  typeQuote(item.quote);
  loadPreview(item);
  image.alt=caption(item);
  photo.setAttribute('aria-label','放大查看：'+image.alt);
  gallery.querySelector('.voice-counter').textContent=number(index);
  thumbs.forEach((button,j)=>button.setAttribute('aria-pressed',String(j===index)));
  const thumb=thumbs[index];
  const left=thumb.getBoundingClientRect().left-strip.getBoundingClientRect().left;
  if(left<0||left+thumb.offsetWidth>strip.clientWidth)strip.scrollLeft+=left-(strip.clientWidth-thumb.offsetWidth)/2;
  photoAnimation?.cancel();
  if(!reduced.matches)photoAnimation=photo.animate([{opacity:.3,transform:'translateY(5px)'},{opacity:1,transform:'none'}],350);
 }
 function arrowStep(event){
  return event.key==='ArrowRight'?1:event.key==='ArrowLeft'?-1:0;
 }
 function swipeStep(start,end){
  const dx=end.clientX-start.clientX,dy=end.clientY-start.clientY;
  return Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy)*1.3?Math.sign(-dx):0;
 }
 function enableSwipe(element,onStep,ignore){
  let start,suppressUntil=0;
  element.addEventListener('touchstart',event=>{
   start=ignore&&event.target.closest(ignore)?null:event.touches[0];
  },{passive:true});
  element.addEventListener('touchend',event=>{
   const step=start&&swipeStep(start,event.changedTouches[0]);
   start=null;
   if(!step)return;
   suppressUntil=performance.now()+450;
   onStep(step);
  },{passive:true});
  element.addEventListener('touchcancel',()=>{start=null;},{passive:true});
  element.addEventListener('click',event=>{
   if(event.isTrusted&&performance.now()<suppressUntil){event.preventDefault();event.stopPropagation();}
  },true);
 }

 gallery.addEventListener('click',event=>{
  const button=event.target.closest('button');
  if(!button)return;
  if(button===photo)showPhoto(asset(voices[index]),caption(voices[index]),photo);
  else if(button.hasAttribute('data-voice-index'))showVoice(Number(button.dataset.voiceIndex));
  else if(button.matches('[data-voice-prev],[data-voice-next]')){
   showVoice(index+(button.hasAttribute('data-voice-next')?1:-1));
  }
 });
 gallery.addEventListener('keydown',event=>{
  const step=arrowStep(event);
  if(step){event.preventDefault();showVoice(index+step);}
 });
 enableSwipe(gallery,step=>showVoice(index+step),'.voice-thumbs');

 let pointer,blockClickUntil=0;
 image.draggable=false;
 photo.addEventListener('dragstart',event=>event.preventDefault());
 photo.addEventListener('pointerdown',event=>{
  if(event.pointerType==='touch'||event.button!==0)return;
  pointer=event;
  photo.setPointerCapture(event.pointerId);
  photo.classList.add('is-dragging');
 });
 photo.addEventListener('pointerup',event=>{
  if(pointer?.pointerId!==event.pointerId)return;
  if(Math.hypot(event.clientX-pointer.clientX,event.clientY-pointer.clientY)>8)blockClickUntil=performance.now()+450;
  const step=swipeStep(pointer,event);
  if(step)showVoice(index+step);
 });
 photo.addEventListener('lostpointercapture',()=>{
  pointer=null;
  photo.classList.remove('is-dragging');
 });
 photo.addEventListener('click',event=>{
  if(event.detail&&performance.now()<blockClickUntil){event.preventDefault();event.stopPropagation();}
 },true);
 let wheelDistance=0,lastWheel=0,wheelLock=0;
 photo.addEventListener('wheel',event=>{
  if(Math.abs(event.deltaX)<=Math.abs(event.deltaY)||Math.abs(event.deltaX)<2)return;
  event.preventDefault();
  const now=performance.now();
  if(now-lastWheel>160)wheelDistance=0;
  lastWheel=now;
  if(now<wheelLock)return;
  wheelDistance+=event.deltaX*(event.deltaMode===1?16:event.deltaMode===2?photo.clientWidth:1);
  if(Math.abs(wheelDistance)>60){
   showVoice(index+Math.sign(wheelDistance));
   wheelDistance=0;
   wheelLock=now+600;
  }
 },{passive:false});

 function syncPage(){
  stopTyping();
  photoAnimation?.cancel();
  headingAnimation?.cancel();
  if(page.hidden)return;
  showVoice(0);
  if(!reduced.matches){
   const entrances=[
    [{opacity:0},{opacity:1}],
    [{opacity:0,transform:'translateY(12px)'},{opacity:1,transform:'none'}],
    [{opacity:0,transform:'translateX(-10px)'},{opacity:1,transform:'none'}],
    [{opacity:0,filter:'blur(3px)',transform:'translateY(5px)'},{opacity:1,filter:'none',transform:'none'}]
   ];
   headingAnimation=heading.animate(entrances[Math.floor(Math.random()*entrances.length)],{
    duration:700,delay:60,easing:'cubic-bezier(.2,.65,.3,1)',fill:'backwards'
   });
  }
 }
 reduced.addEventListener('change',()=>{if(!page.hidden)typeQuote(voices[index].quote);});
 phone.addEventListener('change',()=>{if(!page.hidden)loadPreview(voices[index]);});
 window.addEventListener('hashchange',syncPage);
 syncPage();
})();
