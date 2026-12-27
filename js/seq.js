// Плеер готовых кадров: кадры отрендерены заранее в Blender, браузер их только показывает.
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),mix=(a,b,t)=>a+(b-a)*t,smooth=(a,b,x)=>{x=clamp((x-a)/(b-a));return x*x*(3-2*x)};
const small=()=>innerWidth<760;
// Кадры лежат в картинках-раскладках: мелкая со всей сценой приходит первой, крупные по 4 или 9 кадров следом
const Pack={got:{},load(dir,j){const id=dir+'-'+(j<0?'all':String(j).padStart(2,'0'));return this.got[id]??=fetch('frames/'+id+'.webp').then(r=>{if(!r.ok)throw r.status;return r.blob()}).catch(e=>{delete this.got[id];throw e})},
 // раскладку режет отдельный поток; если его нет, режем сами
 jobs:new Map,num:0,worker(){if(this.w===undefined){try{const w=new Worker('js/cut.js');w.onmessage=({data:{id,out,bad}})=>{const j=this.jobs.get(id);this.jobs.delete(id);bad?j?.no(bad):j?.ok(out)};w.onerror=()=>{this.w=null;this.jobs.forEach(j=>j.no('worker'));this.jobs.clear()};this.w=w}catch{this.w=null}}return this.w},
 async cut(blob,S,n){const w=this.worker();if(w)try{return await new Promise((ok,no)=>{const id=++this.num;this.jobs.set(id,{ok,no});w.postMessage({id,blob,n,c:S.c,w:S.w,h:S.h})})}catch(e){if(this.w)throw e}
  const all=await createImageBitmap(blob),out=[];for(let k=0;k<n;k++)out.push(await createImageBitmap(all,k%S.c*S.w,(k/S.c|0)*S.h,S.w,S.h));all.close();return out},
 // большая картинка полосами по rows строк
 async strips(blob,rows=192,raw){const w=this.worker();if(w)try{return await new Promise((ok,no)=>{const id=++this.num;this.jobs.set(id,{ok,no});w.postMessage({id,blob,rows,raw})})}catch{}
  const b=await createImageBitmap(blob,raw?{colorSpaceConversion:'none'}:{});return{w:b.width,h:b.height,rows:b.height,S:[b]}},
 async flow(dir){const r=await fetch('flow/'+dir+'.webp');if(!r.ok)throw r.status;const blob=await r.blob(),w=this.worker();if(w)try{return await new Promise((ok,no)=>{const id=++this.num;this.jobs.set(id,{ok,no});w.postMessage({id,blob,flow:1})})}catch{}
  const b=await createImageBitmap(blob,{colorSpaceConversion:'none',premultiplyAlpha:'none'}),v=document.createElement('canvas');v.width=b.width;v.height=b.height;const x=v.getContext('2d',{willReadFrequently:true});x.drawImage(b,0,0);return{d:readFlow(x.getImageData(0,0,v.width,v.height).data),w:v.width,h:v.height}}};
class Seq{
 constructor(cv,dir,n,o={}){Object.assign(this,{cv,dir,n,cur:0,goal:0,S:SHEET[dir],blobs:[],bits:new Map,busy:new Set,w:1600,h:900,ease:11,view:()=>({s:1,fx:.5,fy:.5,cover:true})},o);
  this.last=-1;this.net=0;this.shown=0}
 start(){if(this.on||this.dead)return;this.on=true;this.open();this.motion();this.pull()}
 // видеокарта рисует движение между кадрами; если её нет, рисуем по-старому
 open(){if(this.gl||this.cx||this.gone||this.dead)return;try{this.gl=new(this.GL||Warp)(this.cv);this.cv.addEventListener('webglcontextlost',this.lost=e=>{e.preventDefault();this.gl=null;this.gone=true});this.cv.addEventListener('webglcontextrestored',()=>{if(this.dead)return;this.gone=false;try{this.gl=new(this.GL||Warp)(this.cv);if(this.clip){this.clip.W=this.gl;this.clip.tx.clear();this.clip.free=[]}this.last=-1;this.motion();kick()}catch{}})}catch(e){this.gl=null;if(e)console.warn(e);this.cx=this.cv.getContext('2d',{alpha:!!this.alpha});if(!this.cx)this.gone=true}}
 async motion(){if(!this.gl)return;try{const f=await Pack.flow(this.dir);if(this.dead||!this.gl)return;this.gl.flow(f.d,f.w,f.h,FW,Math.round(FW*this.S.h/this.S.w));this.moved=true;this.last=-1;kick()}catch{}}
 // сцена ушла далеко: отдаём память
 rest(){if(this.clip){if(this.clip.tx.size||this.clip.dec){this.clip.rest();this.last=-1}return}if(!this.bits.size)return;this.bits.forEach(b=>b.forEach(x=>x.close()));this.bits.clear();this.gl?.free();this.last=-1}
 end(){this.dead=true;this.clip?.rest();this.gl?.end();this.gl=null;this.bits.forEach(b=>b.forEach(x=>x.close()));this.bits.clear();this.pre?.close();this.blobs=[]}
 // видеодекодер сломался: возвращаемся к картинкам
 noClip(){if(!this.clip)return;this.clip.rest();this.clip=null;this.off=true;this.sheets()}
 async pull(){const hw=this.gl&&!this.off&&await canClip(this.dir);if(this.dead)return;if(hw&&this.gl){this.clip=new Clip(this,this.gl,hw);Stat.mode=hw==='prefer-hardware'?'видеокарта':'видео'}else Stat.mode||='картинки';this.sheets()}
 async sheets(){const C=this.clip;const g=C?CLIP_G:this.S.g,left=[...Array(C?C.C.p.length:this.S.m).keys()];
  const pre=async()=>{if(!this.pre)try{const b=await createImageBitmap(await Pack.load(this.dir,-1));if(this.dead)return b.close();this.pre=b;this.net++;this.last=-1;kick()}catch{}};
  // с видеокартой мелкая раскладка нужна, только если первый чёткий кусок задержался в сети
  if(!C)await pre();else{const t=setTimeout(()=>{if(!this.dead&&!C.tx.size)pre()},900);stop.push(()=>clearTimeout(t))}
  // ближние к текущему кадру идут первыми, две загрузки одновременно
  const run=async()=>{while(left.length&&!this.dead&&this.clip==C){let m=0,b=1e9;left.forEach((j,x)=>{const d=Math.abs((j+.5)*g-this.goal);if(d<b){b=d;m=x}});const j=left.splice(m,1)[0];try{if(C){await C.load(j);if(this.dead)return;C.want(this.cur,1);this.last=-1;kick();continue}const o=await Pack.load(this.dir,j);if(this.dead)return;this.blobs[j]=o;this.net++;this.last=-1;kick()}catch{}}};run();run()}
 async decode(j){if(this.dead||!this.blobs[j]||this.bits.has(j)||this.busy.has(j))return;this.busy.add(j);
  try{const b=await Pack.cut(this.blobs[j],this.S,Math.min(this.S.g,this.n-j*this.S.g));if(this.dead)b.forEach(x=>x.close());else{this.bits.set(j,b);this.last=-1;kick()}}catch{}this.busy.delete(j)}
 // где лежит кадр: крупный, если раскладка раскодирована, иначе ближайший из мелкой
 find(i){const V=this.clip;if(V){const at=n=>V.tx.has(n)&&{t:V.tx.get(n),i:n,w:this.S.w,h:this.S.h,a:V.C.a};for(let d=0;d<=(this.on2?14:2);d++){const f=at(i-d)||at(i+d);if(f){this.on2=1;return f}}if(!this.pre){for(const n of V.tx.keys())return at(n);return null}}const S=this.S,at=n=>{const b=this.bits.get(n/S.g|0);return b&&n>=0&&n<this.n&&{b:b[n%S.g],i:n,x:0,y:0,w:S.w,h:S.h}};
  for(let d=0;d<=6;d++){const f=at(i-d)||at(i+d);if(f)return f}if(!this.pre){for(let d=2;d<this.n;d++){const e=at(i-d)||at(i+d);if(e)return e}return null}
  let k=0;S.pre.forEach((n,x)=>{if(Math.abs(n-i)<Math.abs(S.pre[k]-i))k=x});const w=S.w>>2,h=S.h>>2;return{b:this.pre,keep:true,i:S.pre[k],x:k%6*w,y:(k/6|0)*h,w,h}}
 window(){if(this.clip){if(this.cur!==this.pc)this.dr=this.cur>(this.pc??-1)?1:-1;this.pc=this.cur;return this.clip.want(this.cur,this.dr)}const g=this.S.g,m=this.S.m,c=Math.floor(this.cur/g),dir=this.goal>=this.cur?1:-1,near=this.loop?[c,(c+dir+m)%m,(c-dir+m)%m]:[c,c+dir,c+2*dir,c-dir];near.forEach(j=>this.decode(j));
  for(const[j,b]of this.bits)if(!near.includes(j)){b.forEach(x=>x.close());this.bits.delete(j)}}
 size(){if(this.sz===Lay.v&&this.cw)return;this.sz=Lay.v;const r=this.cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,small()?2:this.lim||1.5);const w=Math.round(r.width*d),h=Math.round(r.height*d);if(w&&(this.cv.width!==w||this.cv.height!==h)){this.cv.width=w;this.cv.height=h;this.last=-1}this.cw=r.width;this.ch=r.height;this.d=d}
 rect(f=this.cur){const v=this.view(f,this.cw,this.ch),b=v.cover?Math.max(this.cw/this.w,this.ch/this.h):this.cw/this.w,s=b*(v.s||1),W=this.w*s,H=this.h*s;
  let x=this.cw*(v.px??.5)-W*v.fx,y=this.ch*(v.py??.5)-H*v.fy;if(v.cover){x=clamp(x,this.cw-W,0);y=H<this.ch?(this.ch-H)*.35:clamp(y,this.ch-H,0)}return{x,y,W,H}}
 // следующие по ходу кадры заранее уходят в видеокарту, по одному за такт
 ahead(){if(this.clip)return false;const a=Math.floor(this.cur),k=this.goal>=this.cur?1:-1,L=[];for(const o of[2*k,3*k,-k]){const n=this.loop?(a+o+this.n)%this.n:a+o,b=this.bits.get(n/this.S.g|0);if(b&&n>=0&&n<this.n)L.push(b[n%this.S.g])}return this.gl.warm(L)}
 // true, пока движется
 step(dt){if(this.snap!==false&&!(this.gl&&this.moved))this.goal=Math.round(this.goal);const d=this.goal-this.cur;const was=this.cur;if(Math.abs(d)>.002)this.cur+=d*(1-Math.exp(-dt*this.ease));else this.cur=this.goal;
  // нужный кадр ещё раскрывается: придерживаем движение на последнем готовом, а не прыгаем
  const V=this.clip;if(V&&Math.abs(d)<24&&V.has(Math.floor(was))){const e=this.cur,k=e>was?1:-1;let a=Math.floor(was);while(a!==Math.floor(e)&&V.has(a+k))a+=k;if(a!==Math.floor(e)){this.cur=k>0?Math.max(was,Math.min(e,a)):Math.max(e,a);Stat.late++}else if(k>0&&e>a+.004&&a+1<this.n&&!V.has(a+1)){this.cur=Math.max(was,a);Stat.late++}V.want(this.cur,k)}
  const G=this.gl,K=G&&this.moved?500:20,key=Math.round(this.cur*K)/K,more=Math.abs(d)>.002;if(key===this.last){if(G&&!this.warmed)this.warmed=!this.ahead();return more||(!!G&&!this.warmed)}if(this.gone)return false;this.window();
  const a=Math.floor(this.cur),t=this.cur-a,A=this.find(a);if(!A)return false;this.last=key;Stat.n++;if(A.keep)Stat.low++;const q=this.rect(),D=this.d;
  const B=t>(G?.004:.08)&&A.i===a&&this.find((a+1)%this.n),two=B&&B.w===A.w&&B.i===(a+1)%this.n&&!B.keep;this.shown=two?this.cur:A.i;
  if(G){const al=this.alpha,top=q.y>1,bot=q.y+q.H<this.ch-1,e=al?.12:.09,v=al?[top,bot]:[top||bot,top||bot];
   G.draw({A,B:two&&B,t,i:a,rect:[q.x*D,q.y*D,q.W*D,q.H*D],fade:[!al&&q.x>1?.14:0,v[0]?e:0,v[1]?e:0],solid:al?0:1,w:this.S.w,h:this.S.h});this.warmed=!this.ahead();this.cv.dataset.ready=1;return more||!this.warmed}
  const c=this.cx;c.globalAlpha=1;c.fillStyle='#000';if(this.alpha)c.clearRect(0,0,this.cv.width,this.cv.height);else if(this.S===SHEET.helm||q.x>0||q.y>0||q.x+q.W<this.cw||q.y+q.H<this.ch)c.fillRect(0,0,this.cv.width,this.cv.height);
  c.imageSmoothingQuality=q.W*D<A.w*.7?'high':'low';c.drawImage(A.b,A.x,A.y,A.w,A.h,q.x*D,q.y*D,q.W*D,q.H*D);
  if(two){c.globalAlpha=t;c.drawImage(B.b,B.x,B.y,B.w,B.h,q.x*D,q.y*D,q.W*D,q.H*D);c.globalAlpha=1}
  if(!this.alpha&&(q.y>1||q.y+q.H<this.ch-1)){const e=q.H*.09;for(const[y,k]of[[q.y,1],[q.y+q.H,-1]]){const g=c.createLinearGradient(0,y*D,0,(y+e*k)*D);g.addColorStop(0,'#000');g.addColorStop(1,'#0000');c.fillStyle=g;c.fillRect(0,(k>0?y-1:y-e)*D,this.cv.width,(e+1)*D)}}
  if(!this.alpha&&q.x>1){const e=q.W*.14;for(const[x,k]of[[q.x,1],[q.x+q.W,-1]]){const g=c.createLinearGradient(x*D,0,(x+e*k)*D,0);g.addColorStop(0,'#000');g.addColorStop(1,'#0000');c.fillStyle=g;c.fillRect((k>0?x-1:x-e)*D,0,(e+1)*D,this.cv.height)}}
  if(this.alpha){c.globalCompositeOperation='destination-out';const e=q.H*.12;for(const[y,k]of[[q.y,1],[q.y+q.H,-1]]){if(y<1||y>this.ch-1)continue;const g=c.createLinearGradient(0,y*D,0,(y+e*k)*D);g.addColorStop(0,'#000');g.addColorStop(1,'#0000');c.fillStyle=g;c.fillRect(0,(k>0?y-1:y-e)*D,this.cv.width,(e+1)*D)}c.globalCompositeOperation='source-over'}
  this.cv.dataset.ready=1;return Math.abs(d)>.02}
}
// Положить живой элемент точно на экран внутри кадра
function pin(el,p,w,h){const[a,b,c,d]=p,[x0,y0]=a,[x1,y1]=b,[x3,y3]=c,[x2,y2]=d;
 const dx1=x1-x2,dx2=x3-x2,dy1=y1-y2,dy2=y3-y2,sx=x0-x1+x2-x3,sy=y0-y1+y2-y3,z=dx1*dy2-dx2*dy1||1e-9,g=(sx*dy2-dx2*sy)/z,i=(dx1*sy-sx*dy1)/z;
 const m=[(x1-x0+g*x1)/w,(y1-y0+g*y1)/w,0,g/w,(x3-x0+i*x3)/h,(y3-y0+i*y3)/h,0,i/h,0,0,1,0,x0,y0,0,1];el.style.transform='matrix3d('+m.map(v=>+v.toFixed(9))+')'}
// Размеры страницы читаются один раз и обновляются, только когда страница поменялась
const Lay={v:1,m:new Map,get(el){let e=this.m.get(el);if(!e||e.v!==this.v){const r=el.getBoundingClientRect();e={v:this.v,top:r.top+scrollY,h:r.height};this.m.set(el,e)}const top=e.top-scrollY;return{top,bottom:top+e.h,height:e.h}},stale(){this.v++;this.m.clear()}};
// Один общий цикл: спит, когда ничего не движется
let raf=0,prev=0;const live=new Set,forever=[];
// Холсты и программы видеокарты готовим заранее, по одному в паузах, чтобы сцена не запиналась на входе
const later=[];let lt=0,moveAt=-1e4,moveV=0,moveY=0;addEventListener('scroll',()=>{const t=performance.now(),d=Math.max(8,t-moveAt),y=scrollY;moveV=d>160?0:moveV+(Math.abs(y-moveY)/d-moveV)*Math.min(1,d/120);moveY=y;moveAt=t},{passive:true});
// страница едет; fast: едет быстрее, чем читают
const moving=()=>performance.now()-moveAt<160,fast=()=>moving()&&moveV>.38;
// дождаться паузы в прокрутке, но не дольше max
const calmly=(max=3000,need)=>new Promise(r=>{const t=performance.now(),w=()=>!moving()||performance.now()-t>max||need?.()?r():setTimeout(w,80);w()});
function idle(f){later.push(f);if(!lt){const w=window.requestIdleCallback||(g=>setTimeout(g,60)),run=()=>{if(moving()){lt=setTimeout(()=>{lt=w(run)},120);return}later.shift()?.();lt=later.length?setTimeout(()=>{lt=w(run)},30):0};lt=w(run)}}
// Крупные картинки уходят в видеокарту полосами, одна полоса за такт
const slices=[];let st0=0;function slice(f){slices.push(f);if(!st0){const run=()=>{slices.shift()?.();st0=slices.length?requestAnimationFrame(run):0};st0=requestAnimationFrame(run)}}
// Ролики стартуют по одному и когда страница остановилась: включение видеодекодера само по себе держит видеокарту до трети секунды.
// Пока страница летит, на месте ролика стоит его первый кадр
const Vid={q:[],n:0,at:0,ask(v,src){if(this.q.some(x=>x.v===v)||!v.paused&&v.src)return;this.q.push({v,src,t:performance.now()});this.pump()},drop(v){this.q=this.q.filter(x=>x.v!==v);if(!v.paused)v.pause()},
 pump(){if(this.tm)return;const step=()=>{this.tm=0;this.q=this.q.filter(x=>x.v.isConnected);if(!this.q.length)return;const now=performance.now();if(!document.hidden&&now>=this.at){const x=this.q[0],rest=now-moveAt;if(rest>240||!fast()&&now-x.t>1500){const{v,src}=x;this.q.shift();this.at=now+1200;const free=()=>{this.at=Math.min(this.at,performance.now()+(moving()?450:60))};v.addEventListener('playing',free,{once:true});if(!v.src)v.src=src;v.play().catch(free)}}if(this.q.length)this.tm=setTimeout(step,60)};this.tm=setTimeout(step,30)}};
function kick(){if(!raf){prev=performance.now();raf=requestAnimationFrame(loop)}}
function loop(t){const dt=clamp((t-prev)/1000,.001,.05);prev=t;let go=false;for(const f of forever)try{go=f(dt,t)||go}catch(e){console.error(e.stack)}for(const f of live)try{go=f(dt,t)||go}catch(e){console.error(e.stack)}raf=go?requestAnimationFrame(loop):0}
// Колесо мыши: страница едет мягко и в одном такте со сценами. Тачпад и телефон не трогаем, там инерция своя
function wheelGlide(){if(calm)return;let to=0,pos=0,run=false,nat=0;
 forever.push(dt=>{if(!run)return false;if(Math.abs(scrollY-pos)>3)return run=false;const d=to-pos;if(Math.abs(d)<.4){run=false;scrollTo({top:to,behavior:'instant'});return false}pos+=d*(1-Math.exp(-dt*8.5));scrollTo({top:pos,behavior:'instant'});onScroll();return true});
 addEventListener('wheel',e=>{if(e.ctrlKey||e.shiftKey||e.defaultPrevented||Math.abs(e.deltaX)>Math.abs(e.deltaY)||document.querySelector('dialog[open]')||root.classList.contains('open'))return;
  const now=e.timeStamp,px=e.deltaMode===1?e.deltaY*34:e.deltaMode===2?e.deltaY*innerHeight:e.deltaY;if(e.deltaMode===0&&(Math.abs(px)<50||now-nat<60)){nat=now;run=false;return}
  for(let n=e.target;n&&n!==document.body&&n.nodeType===1;n=n.parentElement)if(n.scrollHeight>n.clientHeight+2&&/auto|scroll/.test(getComputedStyle(n).overflowY)&&n!==root)return;
  e.preventDefault();if(!run){pos=to=scrollY;run=true}to=clamp(to+px,0,root.scrollHeight-innerHeight);kick()},{passive:false});
 for(const k of['pointerdown','keydown','touchstart'])addEventListener(k,()=>{run=false},{passive:true})}
