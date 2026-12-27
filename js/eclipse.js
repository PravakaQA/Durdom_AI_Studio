// Версия «Затмение»: один длинный кадр. Ролик с рыцарем сжимается в затмение, перед ним встаёт шлем.
const HV=(shift=0)=>(f,w,h)=>{const port=w<h,k=smooth(0,47,f),q=smooth(48,58,f);if(port)return{s:mix(mix(1.75,1.5,k),1.7,q),fx:mix(mix(.385,.5,k),.69,q),fy:.5,py:mix(mix(.4,.42,k),.36,q),px:.5};
 const c=Math.max(1,(h/900)/(w/1600));return{s:c,fx:.5,fy:.5,px:.5+shift*(1-smooth(2,34,f)),py:.5}};
function verEclipse(){
 const A=1.7,B=8.4,C=2.6,H=1+A+B+C;
 const card=`<button id="card" class="reelC"><span><video src="${big('media/reel.mp4')}" poster="media/reel.webp" muted loop playsinline preload="none"></video><i aria-hidden="true"></i></span><b>Шоурил, 14 секунд</b></button>`;
 const html=`<section class="film ec" id="helm" style="--h:${H}"><div class="pin">
<div class="veil" aria-hidden="true"></div><div class="sky" aria-hidden="true"><i></i><i></i></div>
<div class="disc"><video id="heroV" data-sound muted loop playsinline preload="auto" poster="media/hero-poster.webp"></video></div>
<canvas id="hc"></canvas><canvas id="flyC"></canvas>
<div class="ecT">${card}<h1 class="brand">${BR}</h1><p>AI-продакшн студия полного цикла: 3D, 2D, фото и видео</p><p class="acts"><button class="btn red" id="openH">Разобрать шлем</button><button class="btn ghost" id="heroS">Включить звук</button></p></div>
${D.parts.map(([t,x])=>`<div class="cap"><h2 class="gold">${t}</h2><p>${x}</p></div>`).join('')}</div></section>${hallHtml()}${galHtml()}${splitHtml()}${animeHtml()}${clientsHtml()}<section class="wrap homeK"><h2 class="gold rv">Арсенал</h2><p class="lead rv">Инструменты, на которых работаем сами. Нажми на предмет.</p></section>${kitHtml()}
<section class="wrap srv"><h2 class="gold rv">Услуги и цены</h2><div class="rows">${D.services.map(s=>`<a class="row rv" href="#services"><b>${s.t}</b><span>${s.s}</span><em>${s.p}</em></a>`).join('')}</div></section>${learnHtml()}${drgHtml()}`;
 function run(){
  const sec=$('#helm'),v=$('#heroV'),disc=$('.disc'),veil=$('.veil'),sky=$('.sky'),T=$('.ecT'),card=$('#card'),cv=$('video',card),caps=$$('#helm .cap'),hc=$('#hc'),fc=$('#flyC');
  v.src=HERO_SRC;const snd=$('#heroS'),lab=()=>snd.textContent=Snd.on?'Выключить звук':'Включить звук';lab();snd.onclick=()=>Snd.set(!Snd.on);onEl(window,'sound',lab);
  $('#openH').onclick=()=>scrollTo({top:sec.offsetTop+(A+B*.24)*innerHeight,behavior:calm?'instant':'smooth'});
  card.onclick=()=>{const d=$('#reel');d.innerHTML=`<button class="x" aria-label="Закрыть">×</button><video src="${big('media/reel.mp4')}" controls playsinline autoplay></video>`;d.showModal()};
  // конец ролика несёт свою надпись DURDOM, наша уступает
  onEl(v,'timeupdate',()=>T.classList.toggle('own',!T.dataset.on&&v.currentTime>9.3&&v.currentTime<12.95));
  const V=HV(.27),s=new Seq(hc,'helm',132,{alpha:true,view:V});let last=-1;
  const pinE=$('.pin',sec);let gv=0,gh=0;const geo=()=>{if(gv!==Lay.v){gv=Lay.v;gh=pinE.clientHeight}const w=innerWidth,h=gh,p=w<h;return p?{w,h,x:w*.5,y:h*.36,r:w*.42}:{w,h,x:w*.585,y:h*.49,r:h*.325}};
  scene('#helm',s,P=>{const t=P*(H-1),g=geo(),a=clamp(t/A),k=smooth(0,.62,a),m=clamp((t-A)/B);
   // круг ролика сжимается до размера луны
   const R0=Math.hypot(Math.max(g.x,g.w-g.x),Math.max(g.y,g.h-g.y))+4,R=mix(R0,g.r,1-Math.pow(1-k,2.2));disc.style.clipPath=a<=0?'none':`circle(${R}px at ${g.x}px ${g.y}px)`;
   const X=g.w/2+(g.x-g.w/2)*k,Y=g.h/2+(g.y-g.h/2)*k,z=Math.max(mix(1,g.w<g.h?.78:.72,k),2*Math.max((X-Math.max(0,g.x-R))/g.w,(Math.min(g.w,g.x+R)-X)/g.w,(Y-Math.max(0,g.y-R))/g.h,(Math.min(g.h,g.y+R)-Y)/g.h)+.004);v.style.transform=`translate(${(g.x-g.w/2)*k}px,${(g.y-g.h/2)*k}px) scale(${z})`;
   const off=1-smooth(.6,.86,a);disc.style.opacity=off;disc.style.visibility=off>.01?'visible':'hidden';if(off>.02&&P<.5){if(v.paused&&!document.hidden)v.play().catch(()=>{})}else v.pause();
   const S=g.r/.2022,end=1-smooth(.9,1,m);sky.style.width=sky.style.height=S+'px';sky.style.transform=`translate(${g.x-S/2}px,${g.y-S/2}px) scale(${1+m*.35})`;sky.style.opacity=smooth(.3,.66,a)*mix(1,.5,smooth(.05,.3,m))*end;
   veil.style.opacity=Math.max(1-smooth(.35,.9,a),smooth(.88,.985,m));const on=smooth(.66,1,a);hc.style.opacity=on;hc.style.visibility=on>.01?'visible':'hidden';hc.style.transform=on<1?`translateY(${(1-on)*5}vh) scale(${mix(1.08,1,on)})`:'none';
   // карточка шоурила и кнопка приходят, когда затмение уже встало
   const c=smooth(.55,.85,a),o=1-smooth(.03,.09,m);T.dataset.on=c>.5?1:'';T.style.setProperty('--c',c);T.style.opacity=o;T.style.visibility=o>.01?'visible':'hidden';if(c>.3&&o>.1){if(cv.paused)cv.play().catch(()=>{})}else cv.pause();
   const Q=.2,f=m<Q?m/Q*47:47+(m-Q)/(1-Q)*84.999;s.goal=clamp(f,0,131);const n=(f-47)/12,i=Math.round(n);let cur=-1;
   caps.forEach((e,j)=>{const d=n-(j+1);let q=smooth(-.42,-.12,d)*(j===6?1-smooth(B+A-.02,B+A+.04,t):1-smooth(.12,.42,d));if(q>.5)cur=j;e.style.opacity=q;e.style.visibility=q>.01?'visible':'hidden';e.style.setProperty('--y',(1-q)*18+'px')});if(cur!==last){if(cur>=0)Snd.hit('steel',.6);last=cur}});
  // влёт в прорезь и выход в зал
  const PV=HV(0),y=new Seq(fc,'fly',76,{ease:9,view(f,w,h){if(w>=h)return{cover:true,s:1,fx:.5,fy:.5};const c=(h/900)/(w/1600);if(f<5){const a=PV(131,w,h),b=PV(47,w,h),t=f/5;return{s:mix(a.s,b.s,t),fx:mix(a.fx,b.fx,t),fy:.5,px:.5,py:mix(a.py,b.py,t)}}
   const b=PV(47-47*clamp((f-5)/23),w,h),t=smooth(27,42,f);return{s:mix(b.s,c,t),fx:mix(mix(b.fx,.5,t),.44,smooth(54,68,f)),fy:.5,px:.5,py:mix(b.py,.5,t)}}});let air=false;
  scene('#helm',y,P=>{const t=P*(H-1),q=clamp((t-A-B)/C);y.goal=q*75;fc.style.visibility=q>0?'visible':'hidden';hallSwap(P);if(q>.55&&!air){air=true;Snd.hit('air',1.6)}if(q<.3)air=false});
  runHall();runGal();runCmp();runAnime();runClients();runKit();runDrg()}
 return{html,run}}
