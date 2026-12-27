// Кадры сцены идут через аппаратный видеодекодер прямо в видеокарту. Каждый кадр ключевой, поэтому листать можно в обе стороны
const Stat={late:0,low:0,n:0,mode:''};
const clipOk={};
function clipCfg(C,hw){return{hardwareAcceleration:hw||'no-preference',codec:C.c,codedWidth:C.w,codedHeight:C.h,description:Uint8Array.from(atob(C.d),x=>x.charCodeAt(0)),optimizeForLatency:true}}
async function canClip(dir){const C=typeof CLIP!=='undefined'&&CLIP[dir];if(!C||typeof VideoDecoder==='undefined'||/[?&]clip=0/.test(location.search))return false;return clipOk[dir]??=(async()=>{for(const hw of['prefer-hardware','no-preference'])try{if((await VideoDecoder.isConfigSupported(clipCfg(C,hw))).supported)return hw}catch{}return false})()}
class Clip{
 constructor(seq,gl,hw){this.hw=hw;const C=CLIP[seq.dir];Object.assign(this,{seq,W:gl,C,parts:[],tx:new Map,free:[],wait:new Map,bad:0});this.cap=Math.max(6,Math.min(18,Math.floor((small()?50e6:150e6)/(C.w*C.h*4))))}
 load(j){return fetch(`clip/${this.seq.dir}-${String(j).padStart(2,'0')}.mp4`).then(r=>{if(!r.ok)throw r.status;return r.arrayBuffer()}).then(b=>{this.parts[j]=b})}
 has(i){return this.tx.has(i)}
 ready(i){return !!this.parts[i/CLIP_G|0]}
 open(){const d=this.dec=new VideoDecoder({output:f=>this.got(d,f),error:e=>{if(d!==this.dec)return;console.warn(e);this.dec=null;this.wait.clear();if(++this.bad>2)this.seq.noClip()}});d.configure(clipCfg(this.C,this.hw))}
 got(d,f){const i=Math.round(f.timestamp/1000);if(d!==this.dec||!this.seq.gl){f.close();return}this.wait.delete(i);this.bad=0;if(this.hs?.has(i)&&this.fit){this.tx.set(i,this.shrink(f));f.close();this.want(this.seq.cur,this.dir||1);kick();return}
  let t=this.free.pop();const g=this.W.g;g.activeTexture(g.TEXTURE3);if(!t){t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);this.W.params()}else g.bindTexture(g.TEXTURE_2D,t);
  g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,f);f.close();this.tx.set(i,t);const c=this.seq.cur;if(Math.abs(i-c)<2)this.seq.last=-1;this.want(c,this.dir||1);kick()}
 // окно кадров: что видно сейчас, потом запас по ходу движения, немного позади
 want(cur,dir){this.dir=dir;const n=this.seq.n,a=Math.floor(cur),H=this.hold,win=!H||a<H[0],L=[];if(win){L.push(a,a+1);const up=this.cap-4;for(let k=1;k<=up;k++)L.push(dir>0?a+1+k:a-k);L.push(dir>0?a-1:a+2)}
  const S=new Set(L.filter(i=>i>=0&&i<(H?H[0]:n))),hs=this.hs;let live=0;for(const i of this.tx.keys())if(!hs?.has(i))live++;
  for(const[i,t]of this.tx)if(!S.has(i)&&!hs?.has(i)&&(H?i!==H[0]-1||a>H[0]:1)&&live+this.wait.size>=(win?this.cap:0)){this.tx.delete(i);this.free.push(t);live--}
  let fed=false;const feed=(i,lim)=>{if(this.wait.size>=lim||this.tx.has(i)||this.wait.has(i)||!this.ready(i))return;if(!this.dec||this.dec.state==='closed')this.open();
   const j=i/CLIP_G|0,k=(i%CLIP_G)*2,P=this.C.p[j];this.wait.set(i,1);try{this.dec.decode(new EncodedVideoChunk({type:'key',timestamp:i*1000,duration:33000,data:new Uint8Array(this.parts[j],P[k],P[k+1])}));fed=true}catch(e){this.wait.delete(i);this.dec=null}};
  for(const i of S){if(!hs&&this.tx.size+this.wait.size>=this.cap+2)break;feed(i,6)}
  if(H&&(!win||a>4))for(const i of H)feed(i,win?3:8);
  if(fed)this.dec?.flush().catch(()=>{})}
 // все кадры поворота уже в видеокарте
 get full(){return !this.hold||this.hold.every(i=>this.tx.has(i))}
 shrink(f){const g=this.W.g,[w,h]=this.fit,mk=()=>{const t=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);this.W.params();return t};g.activeTexture(g.TEXTURE3);if(!this.big)this.big=mk();g.bindTexture(g.TEXTURE_2D,this.big);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,f);const t=mk();g.texStorage2D(g.TEXTURE_2D,1,g.RGBA8,w,h);
  const F=this.fb??=[g.createFramebuffer(),g.createFramebuffer()];g.bindFramebuffer(g.READ_FRAMEBUFFER,F[0]);g.framebufferTexture2D(g.READ_FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,this.big,0);g.bindFramebuffer(g.DRAW_FRAMEBUFFER,F[1]);g.framebufferTexture2D(g.DRAW_FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);g.blitFramebuffer(0,0,this.C.w,this.C.h,0,0,w,h,g.COLOR_BUFFER_BIT,g.LINEAR);g.bindFramebuffer(g.FRAMEBUFFER,null);return t}
 // память отдаём в паузе прокрутки и по кускам: закрыть декодер и стереть два десятка кадров разом стоит полсекунды
 rest(){const g=this.W.g,d=this.dec,T=[...this.tx.values(),...this.free];if(this.big)T.push(this.big);this.big=this.dec=null;this.wait.clear();this.tx.clear();this.free=[];
  calmly(9000).then(()=>{if(d)slice(()=>{try{d.close()}catch{}});for(let i=0;i<T.length;i+=2)slice(()=>{if(!g.isContextLost())for(const t of T.slice(i,i+2))g.deleteTexture(t)})})}
}
