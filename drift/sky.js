(() => {
 const sign=document.querySelector('#fx-sign');
 if(!sign)return;
 const $=q=>document.querySelector(q), $$=q=>[...document.querySelectorAll(q)];
 const body=document.body, hero=$('.fx-visual'), halo=$('.fx-world .halo'), roads=$('.fx-world .routes');
 if(!hero){
   const home=$('[data-garage-home]');
   if(home)home.href='/'+document.documentElement.lang+'/#garage-features';
   const reduced=matchMedia('(prefers-reduced-motion: reduce)');
   function driftEnabled(){
     try { return !reduced.matches && localStorage.getItem('fx-motion') !== 'off'; }
     catch { return !reduced.matches; }
   }
   let frame=0;
   function renderBackground(){
     frame=0;
     const offset=driftEnabled()?Math.sin(scrollY/420)*24:0;
     sign.style.transform='translate(-50%,calc(-50% + '+offset+'px))';
   }
   function scheduleBackground(){
     if(!frame)frame=requestAnimationFrame(renderBackground);
   }
   window.addEventListener('scroll',scheduleBackground,{passive:true});
   reduced.addEventListener('change',scheduleBackground);
   return;
 }
 const reduced=matchMedia('(prefers-reduced-motion: reduce)'), phone=matchMedia('(max-width: 800px)');
 const toggle=$('.fx-motion'), progress=$('.fx-progress'), cards=$$('.fx-visual .drift'), showcase=$('.showcase');
 const nav=$$('.header-nav a'), points=nav.map(a=>$(a.hash));
 const clamp=t=>Math.max(0,Math.min(1,t)), ease=t=>t*t*(3-2*t);
 const move=(x,y)=>'translate3d('+x.toFixed(2)+'px,'+y.toFixed(2)+'px,0)';
 let X=0,Y=0,x=0,y=0,active=!reduced.matches,frame=0,stage=-2,anchor=null,span=1,win=1,total=1,depth=1,thresholds=[],left=0;
 function prefersMotion(){
   try { return !reduced.matches && localStorage.getItem('fx-motion')!=='off'; }
   catch { return !reduced.matches; }
 }
 active=prefersMotion();
 function measure(){
   let rect=$('.fx-anchor').getBoundingClientRect();
   anchor={cx:rect.left+rect.width/2,cy:rect.top+scrollY+rect.height/2,size:Math.min(rect.width*1.14,rect.height*1.23)};
   win=innerHeight;
   total=Math.max(1,document.documentElement.scrollHeight-win);
   span=sign.offsetWidth||1;depth=halo.offsetWidth/2;
   left=showcase.getBoundingClientRect().top+scrollY;
   thresholds=points.map(t=>t.getBoundingClientRect().top+scrollY);
   request();
 }
 function request(){if(!frame)frame=requestAnimationFrame(render)}
 function render(time){
   frame=0;if(!anchor||document.hidden)return;
   const pos=Math.max(scrollY,0), t=time/1000;
   const dismiss=clamp(pos/Math.max(340,anchor.cy*.99));
   const u=ease(dismiss);
   progress.style.transform='scaleX('+clamp(pos/total)+')';
   let section=thresholds.filter(x=>pos+win*.31>=x).length-1;
   if(section!==stage){nav.forEach((item,i)=>i===section?item.setAttribute('aria-current','location'):item.removeAttribute('aria-current'));stage=section}
   const m=active?1:0;
   x+=(X-x)*.075;y+=(Y-y)*.075;
   const future=pos/Math.max(550,win);
   const baseX=anchor.cx*(1-u)+u*innerWidth*(.5+.275*Math.cos(future*2.36));
   const baseY=anchor.cy*(1-u)+u*win*.5;
   const cx=active?baseX-x*21+Math.sin(t*.55)*5:anchor.cx;
   const cy=active?baseY-((1-u)*pos*.26)-y*15+Math.sin(t*.81)*7:anchor.cy-pos;
   const angle=m*(Math.sin(t*.57)*1.6-x*2+u*13*Math.sin(future*1.9));
   const opacity=active?1-.88*ease(clamp((dismiss-.16)/.78)):1;
   const size=anchor.size/span*(1+m*u*.13);
   sign.style.transform=move(cx,cy)+' translate(-50%,-50%) rotate('+angle+'deg) scale('+size+')';
   sign.style.left='0';sign.style.top='0';sign.style.opacity=String(opacity);
   halo.style.transform=move(cx-depth,cy-depth);
   roads.style.transform=move(-x*9*m,-m*win*.082*Math.sin(future*.79)-y*7*m);
   cards.forEach((card,i)=>{
     const d=Number(card.dataset.depth);
     card.style.transform=move(m*(x*18+Math.sin(t*.68+i)*4)*d,m*(y*13+Math.sin(t*.91+i*2.7)*(phone.matches?4:7)-Math.min(40,pos*.077))*d);
   });
   if(active && left-pos<win*1.2 && left-pos>-win){
     const k=Math.max(-1,Math.min(1,(left-pos)/win-.31));
     showcase.style.setProperty('--shift',k*(phone.matches?12:29)+'px');
   }else showcase.style.setProperty('--shift','0px');
   if(active && pos<win && !document.querySelector('dialog[open]'))request();
 }
 function apply(){
   body.classList.toggle('fx-reduce',!active);
   toggle.setAttribute('aria-checked',String(active));request();
 }
 toggle.addEventListener('click',()=>{active=!active;try{localStorage.setItem('fx-motion',active?'on':'off')}catch{} apply()});
 reduced.addEventListener('change',()=>{active=prefersMotion();apply()});
 window.addEventListener('pointermove',e=>{if(e.pointerType==='mouse' && active && scrollY<win){X=e.clientX/innerWidth*2-1;Y=e.clientY/innerHeight*2-1;request()}},{passive:true});
 document.documentElement.addEventListener('pointerleave',()=>{X=Y=0});
 document.addEventListener('visibilitychange',request);
 window.addEventListener('scroll',request,{passive:true});window.addEventListener('resize',measure);
 document.addEventListener('close',request,true);
 document.addEventListener('DOMContentLoaded',()=>{apply();measure();document.fonts.ready.then(measure);new ResizeObserver(measure).observe($('main'))});
})();
