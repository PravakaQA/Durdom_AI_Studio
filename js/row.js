// Ленты вбок: тянем мышкой, листаем стрелками. Палец и тачпад листают сами
(()=>{const S='.slide,.learnG,.ls',max=r=>r.scrollWidth-r.clientWidth;let h=null,mv=null,skip=false;
const glide=(r,to)=>{to=clamp(to,0,max(r));let x=r.scrollLeft;r.classList.add('mv');mv={r,f(dt){const d=to-x;if(Math.abs(d)<.6){r.scrollLeft=to;r.classList.remove('mv');mv=null;return false}x+=d*(1-Math.exp(-dt*7));r.scrollLeft=x;return true}};kick()};
const halt=()=>{if(mv){mv.r.classList.remove('mv');mv=null}};
forever.push(dt=>mv?mv.f(dt):false);
// ближайшая карточка по ходу движения
const near=(r,x)=>{const k=[...r.children].filter(e=>e.offsetWidth),o=k[0]?.offsetLeft||0,a=k.map(e=>e.offsetLeft-o);if(x>=max(r)-40)return max(r);return a.reduce((p,c)=>Math.abs(c-x)<Math.abs(p-x)?c:p,0)};
const step=(r,d)=>{const k=r.children,w=k[1]?k[1].offsetLeft-k[0].offsetLeft:r.clientWidth*.6,n=Math.max(1,Math.floor(r.clientWidth*.6/w));glide(r,near(r,r.scrollLeft+d*n*w))};
addEventListener('pointerdown',e=>{skip=false;if(e.pointerType!=='mouse'||e.button)return;const r=e.target.closest?.(S);if(!r||max(r)<4)return;halt();h={r,x:e.clientX,l:r.scrollLeft,on:false,v:0,px:e.clientX,t:e.timeStamp}},{passive:true});
addEventListener('pointermove',e=>{if(!h)return;if(!(e.buttons&1)){end();return}const d=e.clientX-h.x;if(!h.on){if(Math.abs(d)<6)return;h.on=true;h.r.classList.add('mv','grab')}
 const dt=Math.max(1,e.timeStamp-h.t);h.v=h.v*.6+(e.clientX-h.px)/dt*.4;h.px=e.clientX;h.t=e.timeStamp;h.r.scrollLeft=h.l-d},{passive:true});
function end(e){if(!h)return;const q=h;h=null;q.r.classList.remove('grab');if(!q.on)return;skip=true;setTimeout(()=>skip=false,60);const v=e&&e.timeStamp-q.t>90?0:q.v;glide(q.r,near(q.r,q.r.scrollLeft-v*260))}
addEventListener('pointerup',end);addEventListener('pointercancel',end);addEventListener('blur',()=>end());
addEventListener('click',e=>{if(skip){skip=false;e.preventDefault();e.stopPropagation()}},true);
addEventListener('dragstart',e=>{if(!e.target.closest?.('input,textarea'))e.preventDefault()});
// стрелки появляются, когда мышка над лентой
const mark=r=>{const n=r.nav;if(!n)return;n[0].disabled=r.scrollLeft<4;n[1].disabled=r.scrollLeft>max(r)-4};
const place=r=>{const v=$('video,img,canvas,i',r.children[0])||r,a=r.parentElement.getBoundingClientRect(),b=v.getBoundingClientRect();r.nav.forEach(x=>x.style.top=b.top-a.top+b.height/2+'px')};
addEventListener('pointerover',e=>{if(e.pointerType!=='mouse')return;const r=e.target.closest?.('.slide,.learnG');if(!r||max(r)<4)return;if(!r.nav){r.nav=[-1,1].map(d=>{const b=document.createElement('button');b.type='button';b.className='rowN '+(d<0?'l':'r');b.setAttribute('aria-label',d<0?'Назад':'Дальше');b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';b.onclick=()=>step(r,d);r.after(b);return b});r.addEventListener('scroll',()=>mark(r),{passive:true})}place(r);mark(r)},{passive:true});
addEventListener('keydown',e=>{const r=document.activeElement;if(!r?.matches?.('.slide,.learnG')||!/^Arrow(Left|Right)$/.test(e.key))return;e.preventDefault();step(r,e.key==='ArrowLeft'?-1:1)});
})();
