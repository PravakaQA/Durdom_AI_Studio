// Живой зал: поверх готовых кадров видеокарта считает грозу, дождь на витражах, свечи, движения рыцаря
// и экран ноутбука, где второй рыцарь поворачивается к нам и смотрит за курсором. Данные: js/hallcam.js, media/hall-*.webp, media/kn-*.webp
const HALL_F=`#version 300 es
precision highp float;uniform sampler2D A,B,M,F,K,N,T0,T1,T2;uniform vec4 rc,ua,tile,fade;uniform vec2 px,cv;uniform float t,two,solid,al;
uniform float tm,bolt,candle,on,scr,breath;uniform vec2 kt,ka,kb,look,wy,cell;uniform float vid,pan;uniform sampler2D SK,PA,PB;uniform float sk;uniform mat3 win,sq;uniform vec3 fl[7];out vec4 o;
float h1(float n){return fract(sin(n*127.1)*43758.5453);}float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+vec2(17.3,9.1);a*=.5;}return s;}
vec3 lin(vec3 c){return pow(max(c,0.),vec3(2.2));}
vec2 mo;
vec3 lay(sampler2D s,vec2 p){vec2 q=clamp(p,.004,.996);return mix(texture(s,(ka+clamp(q-t*mo,.004,.996))/cell).rgb,texture(s,(kb+clamp(q+(1.-t)*mo,.004,.996))/cell).rgb,two>.5?t:0.);}
// косые струи: w в метрах на плоскости окна
float rain(vec2 w,float sx,float sp,float sd){w.x+=w.y*.07;float i=floor(w.x*sx),x=fract(w.x*sx)-.5,r=h1(i+sd),y=fract(w.y*(.55+.5*r)+tm*sp*(.8+.5*r)+r*7.);return smoothstep(.28,.0,abs(x+.25*(r-.5)))*smoothstep(0.,.05,y)*smoothstep(.34+.3*r,.03,y);}
vec2 nf(vec2 q,float k){return texture(N,vec2((k+clamp(q.x,.004,.996))/5.,clamp(q.y,.006,.994))).xy/vec2(1600.,900.);}
// кадр без рыцаря сверху, его маска снизу
vec3 pl2(sampler2D S,vec2 q){return texture(S,vec2(q.x,clamp(q.y,.001,.999)*.5)).rgb;}float ma(sampler2D S,vec2 q){return smoothstep(.06,.94,texture(S,vec2(q.x,.5+clamp(q.y,.001,.999)*.5)).g);}
vec3 plate(vec2 p){return two<.5?pl2(PA,p):mix(pl2(PA,p-t*mo),pl2(PB,p+(1.-t)*mo),t);}
float kn(vec2 p,float x){return two<.5?ma(PA,p):mix(ma(PA,p-t*mo),ma(PB,p+(1.-t)*mo),t);}
vec3 knight(vec2 q){
 vec3 c;vec2 mth;float pw=1.;
 if(vid>.5){q=(q-.5)*.985+.5;q.x+=pan;vec2 ex=dFdx(q)*.25,ey=dFdy(q)*.25;c=.25*(texture(T0,q+ex+ey).rgb+texture(T0,q-ex+ey).rgb+texture(T0,q+ex-ey).rgb+texture(T0,q-ex-ey).rgb);c+=(h2(gl_FragCoord.xy+fract(tm*24.)*61.)-.5)*.016;mth=vec2(.5);pw=0.;}
 else{
 q=(q-.5)*.965+.5-look*vec2(.010,.007);q.y+=breath*.0035*smoothstep(.62,1.,q.y);
 vec2 x=q;for(int i=0;i<7;i++)x=q-wy.x*nf(x,kt.x)-wy.y*nf(x,kt.y);
 float s=wy.x+wy.y,m=max(1.,s);c=texture(T0,x).rgb*max(0.,1.-s);if(wy.x>.001)c+=texture(T1,x+nf(x,kt.x)).rgb*wy.x/m;if(wy.y>.001)c+=texture(T2,x+nf(x,kt.y)).rgb*wy.y/m;
 mth=vec2(.5956,.655)+wy.x*nf(vec2(.5956,.655),kt.x)+wy.y*nf(vec2(.5956,.655),kt.y);}
 // молния из арки слева
 c+=c*bolt*1.1*smoothstep(1.,.1,q.x)+vec3(.16,.22,.32)*bolt*smoothstep(.42,.0,q.x);
 // пар из отверстий маски
 float P=0.;vec2 asp=vec2(1.7778,1.);
 for(int i=0;i<2;i++){float sd=i==0?-1.:1.,ph=fract(tm/4.3),k=smoothstep(.02,.12,ph)*pow(1.-smoothstep(.08,.9,ph),1.6);vec2 dir=vec2(look.x*.16+sd*.045-.03,.028-.09*ph);vec2 d=(q-mth-vec2(sd*.028,0.)-dir*sqrt(ph))*asp;float r=.03+.21*sqrt(ph);
  float f=fbm(q*asp*vec2(7.,8.)+vec2(sd*3.-tm*.12,tm*.35)+fbm(q*asp*13.+vec2(0.,tm*.5))*1.4);P+=k*exp(-dot(d,d)/(r*r)*2.6)*smoothstep(.28,.85,f);}
 c+=vec3(.50,.58,.66)*P*pw*.62*(1.+bolt);
 vec2 w=vec2(q.x*3.2,-q.y*1.8+3.);float R=rain(w,16.,2.6,3.)*.5+rain(w*1.5,15.,3.1,9.)*.35;c+=vec3(.42,.52,.62)*R*(.13+.5*bolt)*smoothstep(.95,.1,q.x);
 return c;}
void main(){vec2 p=(vec2(gl_FragCoord.x,cv.y-gl_FragCoord.y)-rc.xy)/rc.zw;if(p.x<0.||p.y<0.||p.x>1.||p.y>1.){o=vec4(0,0,0,1);return;}
 mo=vec2(0);if(two>.5&&tile.z>0.)mo=texture(M,(tile.xy+clamp(p,.5/160.,1.-.5/160.))*tile.zw).xy/px;
 vec3 mk=lay(K,p);float body=smoothstep(.12,.75,mk.r)*on;vec2 as=vec2(1.7778,1.),dp=vec2(0);
 vec3 glow=vec3(0);for(int i=0;i<7;i++){vec2 d=(p-fl[i].xy)*as;float r=fl[i].z;if(dot(d,d)<r*r*60.){vec2 e=d/r;float v=lay(K,fl[i].xy).b,n=sin(tm*9.+float(i)*2.1)+.6*sin(tm*15.7+float(i)*4.);dp.x+=on*v*n*.10*r*smoothstep(.5,-1.3,e.y)*exp(-dot(e,e)*.7)/as.x;glow+=v*vec3(1.,.42,.12)*exp(-dot(e,e)*.16)*(.10+.045*n);}}
 vec2 s=p-dp;vec3 c;if(two<.5)c=texture(A,ua.xy+s*ua.zw).rgb;else{vec2 a=s-t*mo,b=s+(1.-t)*mo;vec3 x=texture(A,a).rgb,y=texture(B,b).rgb,d=abs(x-y);float k=clamp((max(d.r,max(d.g,d.b))-.12)*4.,0.,1.),u=mix(t,smoothstep(.35,.65,t),k);
  vec2 ia=step(vec2(0),a)*step(a,vec2(1)),ib=step(vec2(0),b)*step(b,vec2(1));float wa=(1.-u)*(ia.x*ia.y+.001),wb=u*(ib.x*ib.y+.001);c=(x*wa+y*wb)/(wa+wb);}
 // без сдвига картинка остаётся как есть. mA, mB: рыцарь в кадре рендера, bg: тот же зал без него
 if(sk>0.){vec4 e=texture(SK,vec2(p.x,1.-p.y));vec2 r=p-e.xy;
  float here=kn(p,0.),src=kn(r,1.)*e.b;
  if(here>.004||src>.004){vec3 bg=plate(p),fg=two<.5?texture(A,ua.xy+r*ua.zw).rgb:mix(texture(A,r-t*mo).rgb,texture(B,r+(1.-t)*mo).rgb,t);
   vec3 mvd=mix(bg,fg,src);c=mix(c,mvd,sk);}}
 if(on>.001){vec3 f0=lay(F,p),f=lin(f0),L=lin(c);float g=smoothstep(.25,.75,f0.r)*(1.-smoothstep(.2,.6,mk.r));
  vec3 w3=win*vec3(p,1);vec2 w=w3.xy/w3.z;float R=0.;if(g>.01){R=rain(w,13.,1.5,0.)+.7*rain(w,21.,1.9,5.)+.5*rain(w*vec2(1.,.7),34.,2.4,11.);
   float bead=vn(w*vec2(26.,17.)+vec2(0.,tm*.25));L*=1.+g*on*(.35*bead-.12);L+=g*on*(R*(.045+.55*bolt)*vec3(.55,.75,1.)+bolt*vec3(.30,.42,.62)+L*bolt*5.);}
  L+=on*f.g*bolt*vec3(.62,.80,1.15)*1.15;L=max(L*.35,L+on*f.b*candle*vec3(1.,.5,.18));L+=glow*on;c=pow(L,vec3(1./2.2));}
 if(scr>.001){vec3 q3=sq*vec3(p,1);vec2 q=q3.xy/q3.z;vec2 e=fwidth(q)+1e-5,aa=smoothstep(-e,e,q)*smoothstep(-e,e,1.-q);float m=aa.x*aa.y*step(0.,q3.z)*(1.-smoothstep(.3,.7,mk.r))*scr;if(m>.002){vec3 k=knight(q);c=mix(c,k,m);}}
 float v=1.;if(fade.x>0.)v*=clamp(min(p.x,1.-p.x)/fade.x,0.,1.);if(fade.y>0.)v*=clamp(p.y/fade.y,0.,1.);if(fade.z>0.)v*=clamp((1.-p.y)/fade.z,0.,1.);o=vec4(c*v,1);}`;
const m3inv=m=>{const[a,b,c,d,e,f,g,h,i]=m,D=a*(e*i-f*h)-b*(d*i-f*g)+c*(d*h-e*g);return[e*i-f*h,c*h-b*i,b*f-c*e,f*g-d*i,a*i-c*g,c*d-a*f,d*h-e*g,b*g-a*h,a*e-b*d].map(x=>x/D)};
const m3col=m=>[m[0],m[3],m[6],m[1],m[4],m[7],m[2],m[5],m[8]];
// четырёхугольник экрана в единичный квадрат
function quadInv(P){const[[x0,y0],[x1,y1],[x3,y3],[x2,y2]]=P,a=x1-x2,b=x3-x2,c=y1-y2,d=y3-y2,s=x0-x1+x2-x3,r=y0-y1+y2-y3,z=a*d-b*c||1e-12,g=(s*d-b*r)/z,h=(a*r-s*c)/z;return m3inv([x1-x0+g*x1,x3-x0+h*x3,x0,y1-y0+g*y1,y3-y0+h*y3,y0,g,h,1])}
class HallGL extends Warp{
 // тяжёлая программа собирается в фоне, до этого зал рисует обычная
 constructor(cv){super(cv);const g=this.g,x=this.px,P=this.Q=g.createProgram();for(const[k,t]of[[g.VERTEX_SHADER,WARP_V],[g.FRAGMENT_SHADER,HALL_F]]){const h=g.createShader(k);g.shaderSource(h,t);g.compileShader(h);g.attachShader(P,h)}g.linkProgram(P);this.pic={};this.st=null;this.fetchAll();if(x){const w=()=>{if(this.dead||g.isContextLost())return;g.getProgramParameter(P,x.COMPLETION_STATUS_KHR)?this.swap():setTimeout(w,60)};setTimeout(w,60)}else this.swap()}
 swap(){this.setup();const g=this.g,P=this.Q;if(!g.getProgramParameter(P,g.LINK_STATUS)){console.warn(g.getProgramInfoLog(P));return}g.useProgram(P);this.P=P;for(const n in this.u)this.u[n]=g.getUniformLocation(P,n);g.uniform1i(this.u.A,0);g.uniform1i(this.u.B,1);g.uniform1i(this.u.M,2);
  this.v={};for(const n of['F','K','N','T0','T1','T2','tm','bolt','candle','on','scr','breath','kt','ka','kb','look','wy','cell','win','sq','SK','sk','PA','PB','fl','vid','pan'])this.v[n]=g.getUniformLocation(P,n);['F','K','N','T0','T1','T2'].forEach((n,i)=>g.uniform1i(this.v[n],4+i));g.uniform1i(this.v.SK,10);g.uniform1i(this.v.PA,11);g.uniform1i(this.v.PB,12);this.ok=true;kick()}
 async fetchAll(){const g=this.g,put=(k,b,mip)=>{if(this.dead)return;const t=g.createTexture();g.activeTexture(g.TEXTURE3);g.bindTexture(g.TEXTURE_2D,t);if(b.d){g.texImage2D(g.TEXTURE_2D,0,g.RG16F,b.w,b.h,0,g.RG,g.FLOAT,b.d);this.params()}else{g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,b);this.params();if(mip){g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR)}b.close()}this.pic[k]=t;kick()};
  // картинка едет полосами, по одной за такт; показываем, когда пришла вся
  const im=async(k,u,mip)=>{try{const r=await fetch(u);if(!r.ok)throw r.status;const p=await Pack.strips(await r.blob());if(this.dead)return p.S.forEach(b=>b.close());
   await new Promise(done=>{const lv=mip?1+Math.floor(Math.log2(Math.max(p.w,p.h))):1;let t;const bad=()=>this.dead||g.isContextLost();
    slice(()=>{if(bad())return;t=g.createTexture();g.activeTexture(g.TEXTURE3);g.bindTexture(g.TEXTURE_2D,t);g.texStorage2D(g.TEXTURE_2D,lv,g.RGBA8,p.w,p.h);this.params()});
    p.S.forEach((b,n)=>slice(()=>{if(!bad()){g.activeTexture(g.TEXTURE3);g.bindTexture(g.TEXTURE_2D,t);g.texSubImage2D(g.TEXTURE_2D,0,0,n*p.rows,g.RGBA,g.UNSIGNED_BYTE,b)}b.close()}));
    slice(()=>{if(!bad()){if(mip){g.activeTexture(g.TEXTURE3);g.bindTexture(g.TEXTURE_2D,t);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR)}this.pic[k]=t;kick()}done()})})}catch(e){console.warn(u,e)}};
  await Promise.all([im('S','media/kv-0.webp',1),im('F','media/hall-light.webp'),im('K','media/hall-mask.webp')]);
  await calmly();if(this.dead)return;await this.bones();this.empty();await calmly(1e9,()=>this.dead);if(!this.dead)this.film()}
 // тот же зал без рыцаря: фон, который открывается за рукой
 async empty(){const hw=await canClip('plate');if(!hw||this.dead)return;const W=this,sq={dir:'plate',n:CLIP.plate.n,cur:0,last:0,get gl(){return W.dead?null:W},noClip(){W.pl=null}},L=new Clip(sq,this,hw);L.cap=3;for(let j=0;j<L.C.p.length&&!this.dead;j++)for(let k=0;k<3;k++)try{await L.load(j);break}catch{}if(!this.dead){this.pl=L;kick()}}
 // рыцарь на экране: видео одним куском, дальше туда и обратно без склеек. Второй такой же ролик ждёт на начале петли
 film(){const u=`media/kv${small()?'-s':''}.mp4`,mk=()=>{const e=document.createElement('video');e.muted=e.playsInline=true;e.setAttribute('playsinline','');e.setAttribute('muted','');e.preload='auto';e.src=u;return e};const a=mk();this.vid={v:[a],k:0,tx:null,at:-1,on:false};a.onerror=()=>{this.vid=null};
  // второй нужен только тому, кто остался у экрана
  this.twin=()=>{this.twin=null;const b=mk();b.addEventListener('loadedmetadata',()=>b.currentTime=KV.t0,{once:true});this.vid.v.push(b)}}
 filmStep(run){const V=this.vid,g=this.g;let e=V.v[V.k];if(run&&!V.on&&!fast()){V.on=true;e.play().catch(()=>{V.on=false})}else if(!run&&V.on){V.on=false;for(const x of V.v)x.pause()}
  if(V.on&&this.twin&&(e.currentTime>9||e.currentTime>3&&!moving()))this.twin();
  if(V.on&&(e.ended||e.currentTime>KV.end)){const n=V.v[1-V.k];if(n?.readyState>1){n.play().catch(()=>{});e.pause();e.currentTime=KV.t0;V.k^=1;e=n}}
  if(e.readyState>1&&!e.seeking&&(e.currentTime!==V.at||!V.tx)){V.at=e.currentTime;g.activeTexture(g.TEXTURE3);if(!V.tx){V.tx=g.createTexture();g.bindTexture(g.TEXTURE_2D,V.tx);this.params()}else g.bindTexture(g.TEXTURE_2D,V.tx);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,e)}
  // на телефоне кадр едет за лицом
  const x=V.at*KV.f,i=Math.min(KV.pan.length-1,Math.max(0,x|0)),j=Math.min(KV.pan.length-1,i+1);V.pan=innerWidth<innerHeight?mix(KV.pan[i],KV.pan[j],x-i):0;return V.tx}
 quiet(){this.pl?.rest();const V=this.vid;if(!V)return;V.on=false;for(const x of V.v)x.pause()}
 end(){this.quiet();if(this.vid)for(const x of this.vid.v){x.removeAttribute("src");x.load()}super.end()}
 // скелет: сетка рыцаря рисуется в маленький буфер, цвет в нём это сдвиг каждой точки от позы на рендере
 async bones(){const g=this.g;try{if(!g.getExtension('EXT_color_buffer_float')&&!g.getExtension('EXT_color_buffer_half_float'))return;const b=await(await fetch('media/kn-skel.bin')).arrayBuffer();if(this.dead)return;const n=SKEL.nv,P=this.SP=g.createProgram();
  for(const[k,t]of[[g.VERTEX_SHADER,SKEL_V],[g.FRAGMENT_SHADER,SKEL_F]]){const h=g.createShader(k);g.shaderSource(h,t);g.compileShader(h);g.attachShader(P,h)}g.linkProgram(P);const x=this.px;while(x&&!this.dead&&!g.isContextLost()&&!g.getProgramParameter(P,x.COMPLETION_STATUS_KHR))await new Promise(r=>setTimeout(r,40));if(this.dead)return;if(!g.getProgramParameter(P,g.LINK_STATUS))throw g.getProgramInfoLog(P);
  const o=this.so={};for(const k of['C','M','lo','sz','sh','fall','mesh'])o[k]=g.getUniformLocation(P,k);const A=this.sa=g.createVertexArray(),at=(k,l,t,z,off)=>{const i=g.getAttribLocation(P,k);const f=g.createBuffer();g.bindBuffer(g.ARRAY_BUFFER,f);g.bufferData(g.ARRAY_BUFFER,new Uint8Array(b,off,z),g.STATIC_DRAW);g.enableVertexAttribArray(i);k==='j'?g.vertexAttribIPointer(i,l,t,0,0):g.vertexAttribPointer(i,l,t,true,0,0)};
  g.bindVertexArray(A);at('p',3,g.UNSIGNED_SHORT,n*6,0);at('n',3,g.BYTE,n*3,n*6);at('j',4,g.UNSIGNED_BYTE,n*4,n*9);at('w',4,g.UNSIGNED_BYTE,n*4,n*13);const ib=g.createBuffer(),io=n*17+(n*17&1);g.bindBuffer(g.ELEMENT_ARRAY_BUFFER,ib);g.bufferData(g.ELEMENT_ARRAY_BUFFER,new Uint8Array(b,io,SKEL.nt*6),g.STATIC_DRAW);g.bindVertexArray(null);
  const W=this.sw=small()?480:800,H=this.shh=W*9/16;g.activeTexture(g.TEXTURE10);const t=this.st0=g.createTexture();g.bindTexture(g.TEXTURE_2D,t);g.texStorage2D(g.TEXTURE_2D,1,g.RGBA16F,W,H);this.params();const d=g.createRenderbuffer();g.bindRenderbuffer(g.RENDERBUFFER,d);g.renderbufferStorage(g.RENDERBUFFER,g.DEPTH_COMPONENT16,W,H);
  const F=this.sf=g.createFramebuffer();g.bindFramebuffer(g.FRAMEBUFFER,F);g.framebufferTexture2D(g.FRAMEBUFFER,g.COLOR_ATTACHMENT0,g.TEXTURE_2D,t,0);g.framebufferRenderbuffer(g.FRAMEBUFFER,g.DEPTH_ATTACHMENT,g.RENDERBUFFER,d);const ok=g.checkFramebufferStatus(g.FRAMEBUFFER)===g.FRAMEBUFFER_COMPLETE;g.bindFramebuffer(g.FRAMEBUFFER,null);this.sk=ok;self.__sk=ok;kick()}catch(e){console.warn('skel',e);try{g.bindVertexArray(null);g.bindFramebuffer(g.FRAMEBUFFER,null)}catch{}}}
 skel(C,M,fall){const g=this.g,o=this.so,vp=g.getParameter(g.VIEWPORT),va=g.getParameter(g.VERTEX_ARRAY_BINDING),bl=g.isEnabled(g.BLEND);g.useProgram(this.SP);g.bindVertexArray(this.sa);g.bindFramebuffer(g.FRAMEBUFFER,this.sf);g.viewport(0,0,this.sw,this.shh);g.disable(g.BLEND);g.clearColor(0,0,0,0);g.depthMask(true);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);
  g.uniform4fv(o.C,C);g.uniform4fv(o.M,M);g.uniform3fv(o.lo,SKEL.lo);g.uniform3fv(o.sz,SKEL.hi.map((x,i)=>x-SKEL.lo[i]));
  // чуть раздутый контур под сеткой: край рыцаря даёт чёткая маска, а не грубая сетка
  g.disable(g.DEPTH_TEST);g.uniform1f(o.mesh,1);g.uniform1f(o.fall,fall);for(const r of[.014,.007]){g.uniform1f(o.sh,r);g.drawElements(g.TRIANGLES,SKEL.nt*3,g.UNSIGNED_SHORT,0)}
  g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL);g.uniform1f(o.mesh,1);g.uniform1f(o.sh,0);g.uniform1f(o.fall,fall);g.drawElements(g.TRIANGLES,SKEL.nt*3,g.UNSIGNED_SHORT,0);g.disable(g.DEPTH_TEST);
  g.bindFramebuffer(g.FRAMEBUFFER,null);g.bindVertexArray(va);g.viewport(...vp);if(bl)g.enable(g.BLEND);g.useProgram(this.P)}
 async stills(put,im){Pack.flow('knight').then(f=>put('N',f)).catch(()=>{});for(const[k,n]of[['L','left'],['C','front'],['R','right'],['U','up'],['D','down']])await im(k,`media/kn-${n}.webp`,1)}
 draw(a){const a0=a,g=this.g,v=this.v,s=this.st,X=this.pic;g.useProgram(this.P);if(!s||!this.ok)return super.draw(a);const f=a.i+(a.B?a.t:0),i=Math.min(HN-1,a.i),j=Math.min(HN-1,i+1),u=f-i;
  const C=HALLCAM_AT(f),Kf=.5*Math.hypot(C[0],C[1],C[2]),pr=(x,y,z)=>{const q=[0,1,3].map(r=>C[r*4]*x+C[r*4+1]*y+C[r*4+2]*z+C[r*4+3]);return[q[0]/q[2]*.5+.5,.5-q[1]/q[2]*.5,1/q[2]]};
  const bind=(k,t)=>{g.activeTexture(g.TEXTURE0+k);g.bindTexture(g.TEXTURE_2D,t||null)};
  const fx=X.F&&X.K?s.on:0;bind(4,X.F);bind(5,X.K);bind(6,X.N);g.uniform1f(v.on,fx);g.uniform2f(v.cell,9,8);g.uniform2f(v.ka,i%9,i/9|0);g.uniform2f(v.kb,j%9,j/9|0);
  // плоскость окон
  const Y=6.35,R=r=>[C[r*4],C[r*4+2],C[r*4+1]*Y+C[r*4+3]],r0=R(0),r1=R(1),r3=R(3),m=[...r0.map((x,k)=>.5*x+.5*r3[k]),...r1.map((x,k)=>.5*r3[k]-.5*x),...r3];g.uniformMatrix3fv(v.win,false,m3col(m3inv(m)));
  const q=QUAD.hall,Q=q[i].map((e,k)=>[mix(e[0],q[j][k][0],u),1-mix(e[1],q[j][k][1],u)]);g.uniformMatrix3fv(v.sq,false,m3col(quadInv(Q)));
  let sk=0;const L=this.pl;
  // второй декодер рядом с первым съедает видеокарту, поэтому руки рыцаря оживают, когда прокрутка замедлилась, и плавно замирают, когда страница летит
  const live=!fast();if(!live&&this.amp>0)this.amp=Math.max(0,this.amp-.12);if(L&&s.on>0&&(live||this.amp>0)){const n=L.seq.n,a=Math.min(n-1,i),b=Math.min(n-1,j);L.seq.cur=a;if(f<n)L.want(f,this.pf>f?-1:1);this.pf=f;const x=L.tx.get(a),y=L.tx.get(b)||x;if(live)this.amp=x&&L.tx.has(b)?Math.min(1,(this.amp||0)+.04):this.amp||0;if(this.sk&&s.M&&x&&this.amp>0&&f<n-1){sk=1;this.skel(C,s.M,this.amp*this.amp*(3-2*this.amp));bind(11,x);bind(12,y)}else{bind(11,null);bind(12,null)}}bind(10,this.st0);this.kk=mix(this.kk||0,sk,.12);g.uniform1f(v.sk,sk?1:0);
  g.uniform3fv(v.fl,HALLFL.flatMap(([x,y,z])=>{const e=pr(x,y,z);return[e[0],e[1],.036*e[2]*Kf*1.7778]}));
  g.uniform1f(v.tm,s.tm);g.uniform1f(v.bolt,s.bolt);g.uniform1f(v.candle,s.candle);g.uniform1f(v.breath,s.breath);
  // какой ракурс рыцаря показать: u от -2 (профиль) до 1 (вправо), v вверх и вниз
  // отъехали в начало зала: ролик тихо возвращается на первый кадр
  const V=this.vid;if(V&&f<1.5&&!s.show&&V.at>0){this.filmStep(false);V.k=0;V.v[0].currentTime=0;if(V.v[1])V.v[1].currentTime=KV.t0;V.at=-1;if(V.tx){g.deleteTexture(V.tx);V.tx=null}}
  const t=(V&&f>30?this.filmStep(s.show):V?(V.on&&this.filmStep(false),V.tx):null)||X.S;const pan=innerWidth<innerHeight?(V&&V.tx?V.pan||0:KV.pan[0]):0;
  g.uniform1f(v.vid,1);g.uniform1f(v.scr,t?1:0);g.uniform1f(v.pan,pan*smooth(2,24,f));bind(7,t);bind(8,null);bind(9,null);g.uniform2f(v.wy,0,0);g.uniform2f(v.look,0,0);super.draw(a0)}
}
// Скелет рыцаря: суставы в позе за столом, z вверх, y к экрану
const SKEL={"nv":6740,"nt":12553,"lo":[-0.45813998579978943,-0.5280299782752991,0.25982001423835754],"hi":[0.45840999484062195,0.35899001359939575,2.0076498985290527],"J":[[-0.0,-0.288,0.994],[0.0,-0.288,1.1555],[0.0,-0.287,1.317],[0.0,-0.2816,1.6202],[0.0,-0.2572,1.7259],[-0.249,-0.3182,1.5406],[-0.3824,-0.2533,1.2361],[-0.313,0.0452,1.1862],[-0.2401,0.0801,1.1538],[-0.2685,0.133,1.1534],[-0.2952,0.133,1.1534],[-0.3219,0.133,1.1534],[-0.3486,0.133,1.1534],[0.249,-0.3182,1.5406],[0.3824,-0.2533,1.2361],[0.313,0.0452,1.1862],[0.2401,0.0798,1.1534],[0.2685,0.1326,1.1525],[0.2952,0.1326,1.1525],[0.3219,0.1326,1.1525],[0.3486,0.1326,1.1525],[0.0,-0.4775,1.4989],[-0.0041,-0.4942,1.1771],[-0.0114,-0.4948,0.8372]],"P":[-1,0,1,2,3,2,5,6,7,7,7,7,7,2,13,14,15,15,15,15,15,2,21,22],"N":["hips","spine","chest","neck","head","armL","foreL","handL","thumbL","indexL","middleL","ringL","pinkyL","armR","foreR","handR","thumbR","indexR","middleR","ringR","pinkyR","cape1","cape2","cape3"]};
const SKEL_V=`#version 300 es
precision highp float;in vec3 p,n;in uvec4 j;in vec4 w;uniform vec4 C[4],M[72];uniform vec3 lo,sz;uniform float sh,fall;out vec3 d;
vec3 bone(uint i,vec4 q){int k=int(i)*3;return vec3(dot(M[k],q),dot(M[k+1],q),dot(M[k+2],q));}
vec2 uv(vec4 c){return vec2(.5+.5*c.x/c.w,.5-.5*c.y/c.w);}
void main(){vec4 q=vec4(lo+p*sz,1.);vec3 m=bone(j.x,q)*w.x+bone(j.y,q)*w.y+bone(j.z,q)*w.z+bone(j.w,q)*w.w-q.xyz;q.xyz+=normalize(n+1e-5)*sh;vec4 a=vec4(dot(C[0],q),dot(C[1],q),dot(C[2],q),dot(C[3],q));q.xyz+=m*fall;vec4 b=vec4(dot(C[0],q),dot(C[1],q),dot(C[2],q),dot(C[3],q));d=vec3((uv(b)-uv(a))*b.w,b.w);gl_Position=b;}`;
const SKEL_F=`#version 300 es
precision highp float;in vec3 d;uniform float mesh;out vec4 o;void main(){o=vec4(d.xy/d.z,mesh,1.);}`;
// Живой рыцарь: каждая цель идёт через пружину, поэтому ничего не дёргается
class Rig{
 constructor(){const N=SKEL.N;this.b=Object.fromEntries(N.map((n,i)=>[n,i]));this.s={};this.M=new Float32Array(N.length*12);this.t=0;this.keys=[];this.h={R:{m:0,next:.6,typ:1,to:0,rest:0},L:{m:0,next:.9,typ:1,to:0,rest:0}};this.head=[0,0];this.hn=1.5}
 // пружина без перелёта
 sp(k,g,w,dt){const a=this.s[k]??=[g,0];const n=Math.max(1,Math.ceil(dt*w/.4));for(let i=0,h=dt/n;i<n;i++){a[1]+=((g-a[0])*w*w-2*w*a[1])*h;a[0]+=a[1]*h}return a[0]}
 // один удар по клавише: палец приподнялся, опустился, отпустил
 tap(x){return x<0||x>1?0:x<.55?Math.sin(x/.55*Math.PI/2)**2:x<.8?1-1.18*smooth(.55,.8,x):-.18*(1-smooth(.8,1,x))}
 step(dt){dt=Math.min(dt,.05);const t=this.t+=dt,r=Math.random,F=['index','middle','ring','pinky'],A={},add=(n,x,y,z)=>{const a=A[n]??=[0,0,0];a[0]+=x;a[1]+=y;a[2]+=z};
  for(const S of['R','L']){const h=this.h[S],k=S==='R'?1:-1;
   // руки печатают фразами, между фразами отдыхают
   if(t>h.next){if(h.typ&&r()<.13){h.typ=0;h.next=t+1.1+1.6*r();h.to=.35*(r()-.5);h.rest=r()<.6?1:.3}else{h.typ=1;h.rest=0;const d=.34+.14*r();h.to=(r()-.5)*2;this.keys.push([t+.02,d,S,F[Math.min(3,r()*r()*4.6|0)],.7+.5*r()]);h.next=t+d*.62+(r()<.16?.22+.3*r():.03*r())}}
   const side=this.sp('s'+S,h.to,h.typ?7:3.2,dt),rest=this.sp('r'+S,h.rest,3.4,dt),lift=this.sp('l'+S,h.typ?.5+.5*Math.abs(h.to):0,6,dt),dr=Math.sin(t*.7+k)*.006;
   // кисть ходит вбок от плеча и локтя, а запястье держит её ровно
   add('arm'+S,.010*rest+dr,0,.018*side);add('fore'+S,.030*lift+.016*rest,0,.068*side+dr);add('hand'+S,-.05*lift+.085*rest,.03*side,-.05*side)}
  this.keys=this.keys.filter(([a,d,S,f,p])=>{const x=(t-a)/d;if(x>=1)return false;const y=this.tap(x)*p;add(f+S,.15*y,0,0);add('hand'+S,.050*y,0,0);add('fore'+S,.011*y,0,0);const i=F.indexOf(f);for(const j of[i-1,i+1])if(F[j])add(F[j]+S,.06*y,0,0);return true});
  // голова: смотрит в экран, иногда на клавиши, изредка в сторону
  if(t>this.hn){const q=r();this.head=q<.45?[(r()-.5)*.05,(r()-.5)*.10]:q<.8?[-.10-.05*r(),(r()-.5)*.12]:[.05*r(),(r()<.5?-1:1)*(.10+.08*r())];this.hn=t+1.8+2.8*r()}
  const hp=this.sp('hp',this.head[0],3.6,dt),hy=this.sp('hy',this.head[1],3.6,dt),br=Math.sin(t*Math.PI*2/4.4),b2=Math.sin(t*Math.PI*2/4.4-.9);
  add('neck',hp*.35-.006*br,0,hy*.35);add('head',hp*.65,hy*-.12,hy*.65);add('spine',-.004*br+.004*Math.sin(t*.43),0,.006*Math.sin(t*.31));add('chest',.009*br,0,.004*Math.sin(t*.37+1));
  for(const S of['R','L'])add('arm'+S,-.011*br,0,0);add('cape1',.006*b2,0,.004*Math.sin(t*.52));add('cape2',.012*b2,.006*Math.sin(t*.61),0);add('cape3',.016*Math.sin(t*1.1-.6),.010*Math.sin(t*.61-.7),0);
  this.keysA=A;return this.pose(A)}
 pose(A){const O=[],M=this.M;SKEL.N.forEach((n,i)=>{const a=A[n]||[0,0,0],[jx,jy,jz]=SKEL.J[i],[X,Y,Z]=a,cx=Math.cos(X),sx=Math.sin(X),cy=Math.cos(Y),sy=Math.sin(Y),cz=Math.cos(Z),sz=Math.sin(Z);
   const L=[cz*cy,cz*sy*sx-sz*cx,cz*sy*cx+sz*sx,0,sz*cy,sz*sy*sx+cz*cx,sz*sy*cx-cz*sx,0,-sy,cy*sx,cy*cx,0];L[3]=jx-(L[0]*jx+L[1]*jy+L[2]*jz);L[7]=jy-(L[4]*jx+L[5]*jy+L[6]*jz);L[11]=jz-(L[8]*jx+L[9]*jy+L[10]*jz);
   if(n==='chest')L[11]+=.0035*Math.sin(this.t*Math.PI*2/4.4);const p=SKEL.P[i]<0?null:O[SKEL.P[i]];let R=L;if(p){R=new Array(12);for(let r=0;r<3;r++)for(let c=0;c<4;c++)R[r*4+c]=p[r*4]*L[c]+p[r*4+1]*L[4+c]+p[r*4+2]*L[8+c]+(c===3?p[r*4+3]:0)}O[i]=R;M.set(R,i*12)});return M}
}
// Гроза, свечи, рыцарь: одно состояние на кадр
function hallLife(){const st={on:0,scr:0,tm:0,bolt:0,candle:0,breath:0,u:-2,v:0,show:false,M:null},rig=calm?null:new Rig;let next=2.2,hits=[];
 st.step=dt=>{const t=st.tm+=dt;
  if(!calm&&t>next){const n=2+Math.floor(Math.random()*2),pw=.55+.45*Math.random();let a=t;hits=[];for(let i=0;i<n;i++){hits.push([a,pw*(i?.55+.45*Math.random():.8),.07+.16*Math.random()*(i===n-1?2:1)]);a+=.34+.2*Math.random()}next=t+5.5+6.5*Math.random();if(st.on>.5)Snd.thunder?.(pw,.5+Math.random()*1.1)}
  let b=0;for(const[a,p,d]of hits)if(t>a){const x=t-a;b=Math.max(b,p*Math.min(1,x/.03)*Math.exp(-Math.max(0,x-.03)/d))}st.bolt=b;
  st.candle=calm?0:.32*Math.sin(t*7.3)*Math.sin(t*2.1+1)+.2*Math.sin(t*12.9+2)+.12*Math.sin(t*23.1)-.05;st.breath=Math.sin(t*Math.PI*2/4.4);
  if(rig)st.M=rig.step(dt)};
 hallLife.now=st;hallLife.rig=rig;return st}
