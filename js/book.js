// Книга: шесть готовых разворотов из Blender, а лист между ними гнётся по-настоящему, сеткой в видеокарте.
// Лист берёт картинку с тех же разворотов, поэтому в начале и в конце он совпадает с ними точка в точку.
const BK={W:2560,H:1646,N:6,VP:[2.499999761581421,0,0,0,0,3.046935558319092,2.416534662246704,-.12082590162754059,0,.6215189099311829,-.7836543917655945,3.5412535667419434,0,.621394693851471,-.7834977507591248,3.740525960922241]};
const BK_BEND=`const float PI=3.14159265;
vec3 bend(vec2 g,float pr,float j){float u=g.x,v=g.y,r=.003+.996*u,ph=clamp(pr+.16*sin(pr*PI)*(v-.5+u*.45),0.,1.);float a=PI*ph*ph*(3.-2.*ph)-.5*sin(PI*ph)*u;
 float curl=.038*sin(u*PI)+.042*sin(ph*PI)*sin(6.*u+v*4.);return vec3(r*cos(a),-(v-.5)*1.333333,.122+.002*mix(5.-j,j+1.,pr)+r*sin(a)+curl);}
uniform mat4 vp;vec2 scr(vec3 p){vec4 q=vec4(p,1)*vp;return vec2(q.x/q.w*.5+.5,.5-q.y/q.w*.5);}`;
const BK_V=`#version 300 es
precision highp float;uniform float pr,j,leaf;uniform vec4 rc;uniform vec2 cv;${BK_BEND}
out vec2 fa,fb,pp;out vec3 wp;
void main(){vec2 s;if(leaf<.5){s=vec2(gl_VertexID&1,gl_VertexID>>1)*2.;pp=s;fa=fb=s;wp=vec3(0);gl_Position=vec4((rc.x+s.x*rc.z)/cv.x*2.-1.,1.-(rc.y+s.y*rc.w)/cv.y*2.,.999,1);return;}
 int q=gl_VertexID/6,k=gl_VertexID%6,nx=64;int cx=q%nx,cy=q/nx;ivec2 o=k==0?ivec2(0,0):k==1||k==3?ivec2(1,0):k==2||k==5?ivec2(0,1):ivec2(1,1);if(k==3)o=ivec2(1,0);
 vec2 g=vec2(cx+o.x,cy+o.y)/vec2(64.,20.);wp=bend(g,pr,j);vec4 c=vec4(wp,1)*vp;vec2 p=scr(wp);pp=g;fa=scr(bend(g,0.,j));fb=scr(bend(g,1.,j));
 float d=(c.w-2.2)/3.;gl_Position=vec4(((rc.x+p.x*rc.z)/cv.x*2.-1.)*c.w,(1.-(rc.y+p.y*rc.w)/cv.y*2.)*c.w,clamp(d,0.,.99)*c.w,c.w);}`;
const BK_F=`#version 300 es
precision highp float;uniform sampler2D A,B;uniform float pr,leaf,flick,edge;uniform vec2 cv;uniform mat3 hp;in vec2 fa,fb,pp;in vec3 wp;out vec4 o;
const float PI=3.14159265;
void main(){vec3 c;
 if(leaf<.5){if(pp.x>1.||pp.y>1.)discard;vec3 q=hp*vec3(pp,1);vec2 w=q.xy/q.z;float right=smoothstep(-.0015,.0015,w.x);
  // правая страница уже следующая, левая ещё прежняя
  c=mix(texture(A,pp).rgb,texture(B,pp).rgb,right);
  float k=sin(PI*pr);if(k>.001){float a=PI*pr*pr*(3.-2.*pr),t=cos(a),in_y=smoothstep(.76,.6,abs(w.y));
   float s=smoothstep(t+.05+.32*k,t-.12,w.x)*step(0.,w.x)*step(0.,t)+smoothstep(t-.05-.32*k,t+.12,w.x)*step(w.x,0.)*step(t,0.);
   float near=exp(-abs(w.x)*2.2)*.3*k;c*=1.-in_y*step(abs(w.x),1.02)*min(.62,s*(.2+.42*k)+near);}
 }else{
  vec3 n=normalize(cross(dFdx(wp),dFdy(wp)));vec3 L=normalize(vec3(.25,-.35,1.));if(n.z<0.)n=-n;
  bool f=!gl_FrontFacing;vec2 u=f?fa:fb;c=f?texture(A,u).rgb:texture(B,u).rgb;float k=sin(PI*pr);
  float lit=dot(n,L)/.92;lit=mix(1.,clamp(.34+.72*lit,.3,1.12),smoothstep(0.,.12,k));
  // бумага чуть просвечивает, когда стоит против света
  c=c*lit+vec3(.10,.045,.02)*k*(1.-n.z)*.7;c*=1.-.18*k*smoothstep(.12,0.,pp.x);c+=vec3(.05,.045,.04)*k*smoothstep(.992,1.,pp.x);}
 // живой свет свечей по углам стола
 vec2 s=leaf<.5?pp:(gl_FrontFacing?fb:fa);float l=exp(-distance(s*vec2(1.5,1.),vec2(-.05,.25))*2.2),r=exp(-distance(s*vec2(1.5,1.),vec2(1.55,.2))*2.2);c*=1.+flick*(l+r)*1.3;
 float fx=smoothstep(0.,.14,s.x)*smoothstep(1.,.86,s.x),fy=smoothstep(0.,.09,s.y)*smoothstep(1.,.91,s.y);if(leaf<.5)c*=mix(1.,fx,edge)*fy;o=vec4(c,1);}`;
class Leaf{
 constructor(cv){const g=this.g=cv.getContext('webgl2',{...WARP_GL,antialias:true,depth:true,alpha:false});if(!g)throw 0;this.cv=cv;this.im=[];this.tx=[];
  const s=(k,x)=>{const h=g.createShader(k);g.shaderSource(h,x);g.compileShader(h);if(!g.getShaderParameter(h,g.COMPILE_STATUS)&&!g.isContextLost())throw Error(g.getShaderInfoLog(h));return h},P=g.createProgram();g.attachShader(P,s(g.VERTEX_SHADER,BK_V));g.attachShader(P,s(g.FRAGMENT_SHADER,BK_F));g.linkProgram(P);g.useProgram(P);g.bindVertexArray(g.createVertexArray());
  this.u={};for(const n of['pr','j','leaf','rc','cv','vp','hp','A','B','flick','edge'])this.u[n]=g.getUniformLocation(P,n);g.uniform1i(this.u.A,0);g.uniform1i(this.u.B,1);
  g.uniformMatrix4fv(this.u.vp,false,BK.VP);
  // экран в плоскость страницы z=0.13
  const m=BK.VP,z=.13,a=[[m[0],m[1],m[2]*z+m[3]],[m[4],m[5],m[6]*z+m[7]],[m[12],m[13],m[14]*z+m[15]]],S=[[.5*a[0][0]+.5*a[2][0],.5*a[0][1]+.5*a[2][1],.5*a[0][2]+.5*a[2][2]],[-.5*a[1][0]+.5*a[2][0],-.5*a[1][1]+.5*a[2][1],-.5*a[1][2]+.5*a[2][2]],a[2]];
  const[[A,B,C],[D,E,F],[G,H,I]]=S,d=A*(E*I-F*H)-B*(D*I-F*G)+C*(D*H-E*G),q=[[E*I-F*H,C*H-B*I,B*F-C*E],[F*G-D*I,A*I-C*G,C*D-A*F],[D*H-E*G,B*G-A*H,A*E-B*D]].map(r=>r.map(x=>x/d));g.uniformMatrix3fv(this.u.hp,false,[q[0][0],q[1][0],q[2][0],q[0][1],q[1][1],q[2][1],q[0][2],q[1][2],q[2][2]]);g.enable(g.DEPTH_TEST);g.depthFunc(g.LEQUAL)}
 async load(i){if(this.tx[i]||this.im[i])return;this.im[i]=1;try{const r=await fetch(`media/bk-${i}.webp`);const b=await createImageBitmap(await r.blob());if(this.dead)return b.close();const g=this.g,t=g.createTexture();g.activeTexture(g.TEXTURE2);g.bindTexture(g.TEXTURE_2D,t);g.texStorage2D(g.TEXTURE_2D,Math.floor(Math.log2(b.width))+1,g.RGBA8,b.width,b.height);g.texSubImage2D(g.TEXTURE_2D,0,0,0,g.RGBA,g.UNSIGNED_BYTE,b);g.generateMipmap(g.TEXTURE_2D);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR);const e=g.getExtension('EXT_texture_filter_anisotropic');if(e)g.texParameteri(g.TEXTURE_2D,e.TEXTURE_MAX_ANISOTROPY_EXT,4);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);b.close();this.tx[i]=t;kick()}catch{this.im[i]=0}}
 // a и b: левый и правый развороты по порядку, pr: насколько лист перевёрнут
 draw(a,b,pr,rect,flick){const g=this.g,u=this.u,A=this.tx[a],B=this.tx[b]||A;if(!A)return false;g.viewport(0,0,this.cv.width,this.cv.height);g.clearColor(0,0,0,1);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);
  const bind=(k,t)=>{g.activeTexture(g.TEXTURE0+k);g.bindTexture(g.TEXTURE_2D,t)};if(pr>=1){bind(0,B);bind(1,B)}else if(pr<=0){bind(0,A);bind(1,A)}else{bind(0,A);bind(1,B)}
  g.uniform4f(u.rc,...rect);g.uniform2f(u.cv,this.cv.width,this.cv.height);g.uniform1f(u.pr,pr);g.uniform1f(u.j,Math.min(4,a));g.uniform1f(u.flick,flick);g.uniform1f(u.edge,rect[0]>1?1:0);g.uniform1f(u.leaf,0);g.drawArrays(g.TRIANGLES,0,3);
  if(pr>0&&pr<1){g.uniform1f(u.leaf,1);g.drawArrays(g.TRIANGLES,0,64*20*6)}return true}
 end(){this.dead=true;this.g.getExtension('WEBGL_lose_context')?.loseContext()}
}
function runBook(){const S=$('.bookS'),c=$('#bk'),T0=$('.bookT h1');let G=null,img=null,ch=0,an=null,drag=null,vis=false,size=0,cw=0,cH=0,ft=0;
 // st: развороты a<b и поворот листа между ними
 const st={a:0,b:0,p:0};const last=BK.N-1;
 try{G=new Leaf(c)}catch(e){console.warn(e);c.hidden=true;img=document.createElement('img');img.className='bkI';img.alt='';img.src='media/bk-0.webp';S.prepend(img)}
 const mark=i=>{if(i!==ch){ch=i;$$('#chap button').forEach((b,j)=>b.setAttribute('aria-pressed',i===j));if(img)img.src=`media/bk-${i}.webp`}G?.load(clamp(i+1,0,last));G?.load(clamp(i-1,0,last))};
 const to=(i,v=0)=>{i=clamp(i,0,last);if(!G)return mark(i);if(an||drag)settle();if(i===ch&&!st.p)return;G.load(i);const back=i<ch;if(i!==ch){st.a=Math.min(i,ch);st.b=Math.max(i,ch);st.p=back?1:0}Snd.hit('page');an={from:st.p,to:back?0:1,t:0,d:1.15,end:i};mark(i);kick()};
 const settle=()=>{if(an){st.p=0;st.a=st.b=an.end;an=null}drag=null};
 const rect=()=>{const w=cw,h=cH,port=w<h,s=port?1.06:.92,W=w*s,H=W*BK.H/BK.W;return[(w-W)/2,h*(port?.5:.53)-H/2,W,H]};
 const fit=()=>{if(size===Lay.v)return;size=Lay.v;const r=c.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,small()?2:1.75);cw=r.width;cH=r.height;const w=Math.round(cw*d),h=Math.round(cH*d);if(c.width!==w||c.height!==h){c.width=w;c.height=h}c._d=w/cw};
 const f=()=>{const r=Lay.get(S);vis=r.top<innerHeight&&r.bottom>0};scenes.push(f);
 const l=(dt,t)=>{if(!vis||!G)return false;fit();if(an&&G.tx[st.a]&&G.tx[st.b]){an.t=Math.min(1,an.t+dt/an.d);const x=an.t,e=x*x*x*(x*(6*x-15)+10);st.p=mix(an.from,an.to,e);if(an.t>=1){st.a=st.b=an.end;st.p=0;an=null}}
  ft+=dt;const k=calm?0:.05*(Math.sin(ft*9.1)*.4+Math.sin(ft*13.7+1)*.3+Math.sin(ft*3.3)*.5),D=c._d;if(G.draw(st.a,st.b,st.p,rect().map(x=>x*D),k))c.dataset.ready=1;const h=T0.style,o=1-.9*Math.sin(Math.PI*st.p);if(h.opacity!=o)h.opacity=o;return !calm||!!an||!!drag||!c.dataset.ready};
 live.add(l);stop.push(()=>{live.delete(l);scenes.splice(scenes.indexOf(f),1);G?.end()});G?.load(0);G?.load(1);f();kick();
 $$('#chap button').forEach((b,i)=>b.onclick=()=>to(i));$('.turn.l').onclick=()=>to(ch-1);$('.turn.r').onclick=()=>to(ch+1);onEl(window,'keydown',e=>{if(document.querySelector('dialog[open]'))return;if(e.key==='ArrowRight')to(ch+1);if(e.key==='ArrowLeft')to(ch-1)});
 const E=img||c;E.onpointerdown=e=>{if(an)settle();drag={x:e.clientX,px:e.clientX,t:e.timeStamp,v:0,dir:0};E.setPointerCapture(e.pointerId)};
 E.onpointermove=e=>{if(!drag||!G)return;const dx=e.clientX-drag.x,w=innerWidth*(small()?.8:.5);drag.v=(e.clientX-drag.px)/Math.max(8,e.timeStamp-drag.t);drag.px=e.clientX;drag.t=e.timeStamp;if(!drag.dir&&Math.abs(dx)>6){const q=dx<0?1:-1,n=ch+q;if(n<0||n>last)return;drag.dir=q;st.a=Math.min(ch,n);st.b=Math.max(ch,n);G.load(n)}if(drag.dir)st.p=drag.dir>0?clamp(-dx/w,.001,.999):1-clamp(dx/w,.001,.999);kick()};
 const up=e=>{if(!drag)return;const d=drag;drag=null;if(!d.dir){if(Math.abs(e.clientX-d.x)<6)to(ch+(e.clientX>innerWidth/2?1:-1));return}
  const done=d.dir>0?st.p:1-st.p,go=d.v*d.dir<-.3||(done>.42&&d.v*d.dir<.3),end=go?ch+d.dir:ch,goal=end===st.b?1:0;an={from:st.p,to:goal,t:0,d:.35+.6*Math.abs(goal-st.p),end};if(go)Snd.hit('page');mark(end);kick()};E.onpointerup=up;E.onpointercancel=up}
